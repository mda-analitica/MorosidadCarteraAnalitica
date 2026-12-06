"""Genera data.json de la maqueta del reporte (cifras agregadas y detalle por crédito).

Uso: python -I datos_maqueta.py <carpeta_entidad> <carpeta_parametros> <salida_json>
Lee pe_credito.csv, pi_credito.csv, vea_credito.csv y fct_credito_ultimo_corte.csv de la
carpeta de la entidad, y los parámetros de dim_cuenta.csv, coeficientes_pi.csv,
cortes_puntaje.csv y pi_tabla.csv. Todo en pesos; la maqueta convierte a millones.
"""
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd

EAS = ["aprox_aportes", "todos_activos", "todos_inactivos"]
S3610 = ["3610_cuenta", "3610_no_cuenta"]
CAL = ["A", "B", "C", "D", "E", "Inc"]
VARS = ["MORA1230", "MORA1260", "MORA2430N", "MORA3660", "SINMORA", "MORA315", "MORTRIM"]
PROV_BINS = [0, 0.5, 1, 2, 5, 10, 20, 50, 100.0001]  # % de provisión; el cero va aparte


def cal(x):
    return "Inc" if x == "Incumplimiento" else x


def rango(d):
    return "0" if d <= 0 else "1-30" if d <= 30 else "31-60" if d <= 60 else "61-90" if d <= 90 else "91-180" if d <= 180 else ">180"


def bin_prov(pct):
    if pct <= 0:
        return 0
    return int(np.digitize(pct, PROV_BINS[1:], right=True)) + 1


def main(dir_ent, dir_par, salida):
    dir_ent, dir_par = Path(dir_ent), Path(dir_par)
    ks = {"dtype": {"codigo_contable": str, "clasegarantia": str}}
    pe = pd.read_csv(dir_ent / "pe_credito.csv", **ks)
    pi = pd.read_csv(dir_ent / "pi_credito.csv", dtype={"codigo_contable": str})
    ve = pd.read_csv(dir_ent / "vea_credito.csv", dtype={"codigo_contable": str})
    fct = pd.read_csv(dir_ent / "fct_credito_ultimo_corte.csv", dtype={"CodigoContable": str})
    cu = pd.read_csv(dir_par / "dim_cuenta.csv", dtype=str)

    cols_pi = [f"{p}_{e}" for e in EAS for p in ("ea", "puntaje", "calif_modelo", "calif_previa")]
    pe = (pe.merge(ve[["credito_id", "intereses_vea", "otros_saldos", "exposicion_bruta", "aportes_prorrateados"]], on="credito_id")
            .merge(pi[["credito_id", "calif_mora", "meses_historia", "una_sola_cuota", "reestructurado", "calif_reest", "piso_reest", "pagos_seguidos_reest"] + VARS + cols_pi], on="credito_id")
            .merge(cu[["codigo_contable", "categoria_contable"]], on="codigo_contable", how="left"))
    pe["aport_usado"] = pe.exposicion_bruta - pe["vea_3610_no_cuenta"]
    pe["rango"] = pe.dias_mora.apply(rango)

    # --- cubo agregado
    rows = []
    for e in EAS:
        t = pe.copy()
        t["calif"] = t["calif_final_" + e].map(cal)
        for k, x in t.groupby(["modelo", "calif", "rango", "clasegarantia"]):
            r = dict(ea=e, modelo=k[0], calif=k[1], rango=k[2], gar=k[3], n=len(x), saldo=x.saldo_capital.sum(),
                     bruta=x.exposicion_bruta.sum(), aportes=x.aportes_prorrateados.sum(), aport_usado=x.aport_usado.sum(),
                     det_cap=x.deterioro_entidad_capital.sum(), det_int=x.deterioro_entidad_intereses.sum())
            for s in S3610:
                r["vea_" + s] = x["vea_" + s].sum()
                r["pdivea_" + s] = (x["pdi_" + s] * x["vea_" + s]).sum()
                r["pe_" + s] = x[f"pe_{e}_{s}"].sum()
                r["pivea_" + s] = (x["pi_" + e] * x["vea_" + s]).sum()
            rows.append(r)
    cube = pd.DataFrame(rows)
    num = cube.select_dtypes("number").columns
    cube[num] = cube[num].round(0).astype(np.int64)

    # --- puntaje, variables, historia
    bins = [0, .02, .05, .1, .15, .2, .3, .5, 1.0001]
    hist = {f"{e}|{m}": np.histogram(g["puntaje_" + e].astype(float), bins=bins)[0].tolist()
            for e in EAS for m, g in pe.groupby("modelo")}
    varc = {m: {v: int((g[v] == 1).sum()) for v in VARS} for m, g in pe.groupby("modelo")}
    varc["__n"] = {m: int(len(g)) for m, g in pe.groupby("modelo")}
    meses = {m: int((g.meses_historia < 36).sum()) for m, g in pe.groupby("modelo")}

    # --- calificación: Cooprudea -> mora -> modelo sin arrastre -> final con arrastre
    ix = list("ABCDE")
    steps = {}
    for e in EAS:
        t = pe[pe.categoria_contable.notna()].copy()
        t["mora"] = t.calif_mora
        t["previa"] = t["calif_previa_" + e].map(cal)
        t["final"] = t["calif_final_" + e].map(cal)
        d = {}
        for paso in ("mora", "previa", "final"):
            c = pd.crosstab(t.categoria_contable, t[paso]).reindex(index=ix, columns=CAL, fill_value=0)
            d[paso] = c.values.tolist()
            orden = {c: i for i, c in enumerate(CAL)}
            dif = t[paso].map(orden) - t.categoria_contable.map(orden)
            d[paso + "_mov"] = {"peor": [int((dif > 0).sum()), int(t.saldo_capital[dif > 0].sum())],
                                "igual": [int((dif == 0).sum()), int(t.saldo_capital[dif == 0].sum())],
                                "mejor": [int((dif < 0).sum()), int(t.saldo_capital[dif < 0].sum())]}
        d["mora_final"] = pd.crosstab(t.mora, t.final).reindex(index=ix, columns=CAL, fill_value=0).values.tolist()
        steps[e] = d

    # --- % de provisión por crédito (PE / cartera del crédito) frente al deterioro registrado
    pe["cartera"] = pe.exposicion_bruta
    prov = {}
    nb = len(PROV_BINS) + 1
    for e in EAS:
        for s in S3610:
            pct = (pe[f"pe_{e}_{s}"] / pe.cartera.where(pe.cartera > 0) * 100).fillna(0)
            b = pct.apply(bin_prov)
            pdet = (pe.deterioro_entidad_capital / pe.saldo_capital.where(pe.saldo_capital > 0) * 100).fillna(0)
            bd = pdet.apply(bin_prov)
            for m in ["todos"] + sorted(pe.modelo.unique()):
                msk = np.ones(len(pe), bool) if m == "todos" else (pe.modelo == m).values
                prov[f"{e}|{s}|{m}"] = dict(
                    n=np.bincount(b[msk], minlength=nb)[:nb].tolist(),
                    saldo=[int(v) for v in np.bincount(b[msk], weights=pe.cartera[msk], minlength=nb)[:nb]],
                    det_n=np.bincount(bd[msk], minlength=nb)[:nb].tolist(),
                    det_saldo=[int(v) for v in np.bincount(bd[msk], weights=pe.saldo_capital[msk], minlength=nb)[:nb]])

    # --- decisiones: costo de que el asociado pase a inactivo (por deudor)
    dec = {}
    for s in S3610:
        d = (pe[f"pe_todos_inactivos_{s}"] - pe[f"pe_todos_activos_{s}"])
        g = d.groupby(pe.deudor_id).sum()
        af = g[g > 0]
        por_m = {}
        for m, x in pe.groupby("modelo"):
            gm = (x[f"pe_todos_inactivos_{s}"] - x[f"pe_todos_activos_{s}"]).groupby(x.deudor_id).sum()
            a = gm[gm > 0]
            por_m[m] = dict(total=round(gm.sum()), afectados=int(len(a)), deudores=int(len(gm)), promedio=round(a.mean()) if len(a) else 0)
        top = af.sort_values(ascending=False).head(10)
        tops = []
        for did, v in top.items():
            x = pe[pe.deudor_id == did]
            tops.append(dict(id=did, delta=round(v), creditos=int(len(x)), vea=round(x["vea_" + s].sum()),
                             act=cal(x.calif_final_todos_activos.iloc[0]), ina=cal(x.calif_final_todos_inactivos.iloc[0])))
        trans = pd.crosstab(pe.drop_duplicates("deudor_id").calif_final_todos_activos.map(cal),
                            pe.drop_duplicates("deudor_id").calif_final_todos_inactivos.map(cal)).reindex(index=CAL, columns=CAL, fill_value=0)
        dec[s] = dict(total=round(g.sum()), deudores=int(len(g)), afectados=int(len(af)), promedio=round(af.mean()),
                      mediana=round(af.median()), p90=round(af.quantile(.9)), max=round(af.max()),
                      por_modelo=por_m, top=tops, trans=trans.values.tolist())

    # --- créditos fuera del modelo
    fm = fct.merge(ve[["credito_id", "exposicion_bruta"]], on="credito_id").merge(
        cu[["codigo_contable", "categoria_contable", "linea", "es_empleado", "modalidad"]],
        left_on="CodigoContable", right_on="codigo_contable", how="left")
    fm = fm[~fm.credito_id.isin(pe.credito_id)].copy()
    fm["grupo"] = np.where(fm.es_empleado == "Sí", "Empleados (numeral 5.4.2)",
                           np.where(fm.modalidad == "Vivienda", "Vivienda", np.where(fm.modalidad == "Comercial", "Comercial persona jurídica", "Otros")))
    fuera = []
    for gname, x in fm.groupby("grupo"):
        fuera.append(dict(grupo=gname, n=int(len(x)), saldo=round(x.SaldoCapital.sum()), det=round(x.Deterioro.sum()),
                          cat={c: int((x.categoria_contable == c).sum()) for c in ix}))

    # --- parámetros del modelo para la ficha del crédito
    coef = {}
    for r in pd.read_csv(dir_par / "coeficientes_pi.csv").itertuples():
        coef.setdefault(r.modelo, {})[r.variable] = r.coeficiente
    cortes = {}
    for r in pd.read_csv(dir_par / "cortes_puntaje.csv").itertuples():
        cortes.setdefault(r.modelo, []).append([r.calificacion, r.limite_superior])
    org = pd.read_csv(dir_par / "dim_entidad.csv").iloc[0].tipo_organizacion_pi
    pit = pd.read_csv(dir_par / "pi_tabla.csv")
    pit = pit[pit.tipo_organizacion == org]
    pitab = {}
    for r in pit.itertuples():
        pitab.setdefault(r.modelo, {})[cal(r.calificacion)] = r.pi

    # --- detalle por crédito (filas como listas, para que pese poco)
    campos = ["id", "modelo", "cuenta", "cat", "mora", "gar", "valgar", "cap", "int", "otros", "aport", "aport_usado",
              "vea_c", "vea_nc", "pdi_c", "pdi_nc", "dias_post", "incump", "una", "reest", "meses", "calif_mora", "cal_reest", "piso_reest", "pagos_reest"] + VARS
    for e in EAS:
        campos += [f"ea_{e}", f"punt_{e}", f"cmod_{e}", f"cprev_{e}", f"cfin_{e}", f"pi_{e}"]
    for s in S3610:
        for e in EAS:
            campos.append(f"pe_{e}_{s}")
    campos += ["det_cap", "det_int"]
    det = []
    for r in pe.itertuples(index=False):
        d = r._asdict()
        fila = [d["credito_id"], d["modelo"], d["codigo_contable"], d["categoria_contable"], int(d["dias_mora"]), d["clasegarantia"],
                round(float(d["valor_garantia"])), round(d["saldo_capital"]), round(d["intereses_vea"]), round(d["otros_saldos"]),
                round(d["aportes_prorrateados"]), round(d["aport_usado"]), round(d["vea_3610_cuenta"]), round(d["vea_3610_no_cuenta"]),
                round(d["pdi_3610_cuenta"], 4), round(d["pdi_3610_no_cuenta"], 4), int(d["dias_post_incumplimiento"]),
                int(d["incumplido"] == "Sí"), int(d["una_sola_cuota"]), int(d["reestructurado"]), int(d["meses_historia"]), d["calif_mora"],
                "" if pd.isna(d["calif_reest"]) else d["calif_reest"], "" if pd.isna(d["piso_reest"]) else d["piso_reest"],
                0 if pd.isna(d["pagos_seguidos_reest"]) else int(d["pagos_seguidos_reest"])]
        fila += [int(d[v]) for v in VARS]
        for e in EAS:
            fila += [int(d["ea_" + e]), float(d["puntaje_" + e]), d["calif_modelo_" + e], cal(d["calif_previa_" + e]),
                     cal(d["calif_final_" + e]), float(d["pi_" + e])]
        for s in S3610:
            for e in EAS:
                fila.append(round(d[f"pe_{e}_{s}"]))
        fila += [round(d["deterioro_entidad_capital"]), round(d["deterioro_entidad_intereses"])]
        det.append(fila)

    out = dict(corte=str(pe.corte.iloc[0]), total_modelo=int(len(pe)), cube=cube.to_dict("records"), hist=hist, bins=bins,
               vars=varc, meses=meses, steps=steps, prov=prov, prov_bins=PROV_BINS, dec=dec, fuera=fuera,
               coef=coef, cortes=cortes, pitab=pitab, campos=campos, det=det)
    Path(salida).write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"{len(det)} créditos; {Path(salida).stat().st_size / 1e6:.2f} MB")


if __name__ == "__main__":
    main(*sys.argv[1:4])
