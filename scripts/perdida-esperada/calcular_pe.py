"""PDI y pérdida esperada (PE = PI x VEA x PDI) por crédito.

Uso: python -I calcular_pe.py <carpeta_entidad> <carpeta_parametros>
Lee de <carpeta_entidad>: fct_credito_ultimo_corte.csv, pi_credito.csv, vea_credito.csv.
Lee de <carpeta_parametros>: dim_clase_garantia.csv, pdi_al_dia.csv.
Escribe <carpeta_entidad>/pe_credito.csv (solo créditos con modelo de referencia).

PDI (Anexo 2, numeral 4.3):
- La garantía se toma al 100 % de su valor. La parte del VEA cubierta (min(VEA, valor de la
  garantía)) usa la PDI de la clase de garantía y el resto usa "sin garantía".
- Clase 1 (no idónea) y 15 (sin garantía) no traen valor en el 9027: toda la exposición va a esa clase.
  Una garantía idónea con valor 0 se trata como sin garantía.
- Días después del incumplimiento = mora - 90 (consumo), - 7 (una sola cuota) o - 120 (comercial).
  Si es <= 0 se usa la PDI inicial; si alcanza el tramo 1 o 2, la PDI de ese tramo.
- Créditos al día (consumo con libranza <= 90 días; sin libranza y comercial PN <= 30 días) con
  garantía no idónea o sin garantía: PDI de pdi_al_dia.csv.
- Una garantía idónea cubre sin necesidad de que el crédito esté al día: la PDI al día solo
  reemplaza la inicial de "no idónea" y "sin garantía".
"""
import csv
import sys
from pathlib import Path

EA = ["aprox_aportes", "todos_activos", "todos_inactivos"]
VEA = ["3610_cuenta", "3610_no_cuenta"]


def leer(p):
    with open(p, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


def pdi_clase(g, dias_post, al_dia_pdi):
    """PDI de una clase de garantía para los días posteriores al incumplimiento."""
    if al_dia_pdi is not None and dias_post <= 0:
        return al_dia_pdi
    p = num(g["pdi_inicial"])
    d1, d2 = g["dias_tramo_1"], g["dias_tramo_2"]
    if d2 and dias_post >= num(d2):
        p = num(g["pdi_tramo_2"])
    elif d1 and dias_post >= num(d1):
        p = num(g["pdi_tramo_1"])
    return p


def main(dir_ent, dir_par):
    dir_ent, dir_par = Path(dir_ent), Path(dir_par)
    clases = {r["codigo_clase_garantia"]: r for r in leer(dir_par / "dim_clase_garantia.csv")}
    al_dia = {(r["modalidad_modelo"], r["tipo_garantia_pdi"]): (num(r["mora_maxima_dias"]), num(r["pdi"]))
              for r in leer(dir_par / "pdi_al_dia.csv")}
    cred = {r["credito_id"]: r for r in leer(dir_ent / "fct_credito_ultimo_corte.csv")}
    vea = {r["credito_id"]: r for r in leer(dir_ent / "vea_credito.csv")}
    sin_gar, no_idonea = clases["15"], clases["1"]

    def pdi_de(modelo, mora, incumplido, una_cuota, v, clase, valor_gar):
        if modelo == "Comercial persona natural":
            umbral = 120
        else:
            umbral = 90
        if una_cuota:
            umbral = 7
        dias_post = mora - umbral if incumplido else 0
        if v <= 0:
            return 0.0, dias_post

        def p_de(g):
            ad = al_dia.get((modelo, g["tipo_garantia_pdi"]))
            ap = ad[1] if ad and mora <= ad[0] else None
            return pdi_clase(g, dias_post, ap)

        if clase in ("1", "15") or valor_gar <= 0:
            return p_de(no_idonea if clase == "1" else sin_gar), dias_post
        cub = min(v, valor_gar)
        return (cub * pdi_clase(clases[clase], dias_post, None) + (v - cub) * p_de(sin_gar)) / v, dias_post

    filas = []
    for r in leer(dir_ent / "pi_credito.csv"):
        if not r["modelo"]:
            continue
        c, ve = cred[r["credito_id"]], vea[r["credito_id"]]
        inc = r["incumplido"] in ("True", "1", "Sí")
        una = r["una_sola_cuota"] in ("True", "1", "Sí")
        mora = num(r["dias_mora"])
        f = {"deudor_id": r["deudor_id"], "credito_id": r["credito_id"], "corte": r["corte"],
             "codigo_contable": r["codigo_contable"], "modelo": r["modelo"], "dias_mora": int(mora),
             "incumplido": "Sí" if inc else "No", "clasegarantia": c["clasegarantia"],
             "valor_garantia": c["Garantia"], "saldo_capital": r["saldo_capital"],
             "deterioro_entidad_capital": c["Deterioro"], "deterioro_entidad_intereses": c["DeterioroInteres"]}
        for s in VEA:
            v = num(ve["vea_" + s])
            p, dp = pdi_de(r["modelo"], mora, inc, una, v, c["clasegarantia"], num(c["Garantia"]))
            f["vea_" + s] = f"{v:.2f}"
            f["pdi_" + s] = f"{p:.4f}"
            f["dias_post_incumplimiento"] = int(dp)
            for e in EA:
                f[f"pe_{e}_{s}"] = f"{num(r['pi_' + e]) * v * p:.2f}"
        for e in EA:
            f["calif_final_" + e] = r["calif_final_" + e]
            f["pi_" + e] = r["pi_" + e]
        filas.append(f)
    with open(dir_ent / "pe_credito.csv", "w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(filas[0]))
        w.writeheader()
        w.writerows(filas)
    print(f"{len(filas)} créditos con PE")


if __name__ == "__main__":
    main(*sys.argv[1:3])
