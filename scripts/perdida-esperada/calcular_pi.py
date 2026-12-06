"""Calcula la probabilidad de incumplimiento (PI) por crédito con los modelos de referencia
del Anexo 2, Capítulo II, Título IV de la CBCF (texto de enero de 2025, tablas de PI de la
CE 100 de 2026).

Uso:
    python -I calcular_pi.py <carpeta_entidad> <carpeta_parametros> <entidad>

Lee de <carpeta_entidad>: fct_credito_ultimo_corte.csv y fct_mora_historia.csv (salida de
anonimizar_cartera.py). Lee de <carpeta_parametros>: dim_cuenta.csv, dim_entidad.csv,
coeficientes_pi.csv, cortes_puntaje.csv y pi_tabla.csv.
Escribe <carpeta_entidad>/pi_credito.csv.

Criterios adoptados (ver docs/perdida-esperada-metodologia-y-fuentes.md, sección 10):
- Variables de mora por deudor y modalidad (consumo o comercial), con la mora máxima de todos
  sus créditos de la modalidad en cada corte.
- Ventanas de 3, 12, 24 y 36 cortes contados hasta el corte de cálculo, inclusive.
  Deudores con menos historia: se usa la que tengan.
- Modelo según la línea de la tabla de cuentas (dim_cuenta.csv): consumo con libranza,
  consumo sin libranza y comercial persona natural. Empleados (1469) fuera de la PE (5.4.2).
- EA en tres escenarios: aproximación (aportes > 0), todos activos, todos inactivos.
- Calificación final = máximo entre modelo y altura de mora; después arrastre por deudor y
  modalidad (incluye la alineación entre consumo con y sin libranza).
- Reestructurados (numeral 5.2.3.1, literales c a f): la calificación no puede ser mejor que la
  que tenía el crédito antes de reestructurarse. Mejora una categoría por cada dos pagos
  consecutivos (aquí, dos cortes seguidos sin mora, supuesto de cuotas mensuales). Si el crédito
  está en mora vuelve a la calificación que tenía al reestructurarse. La calificación al
  reestructurar es la categoría contable (sufijo de la cuenta) del corte anterior al inicio de la
  condición; si la condición ya existía al comienzo de la historia, la del primer corte.
"""
import csv, math, sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ORDEN = ["A", "B", "C", "D", "E", "Incumplimiento"]
RANGO = {c: i for i, c in enumerate(ORDEN)}
ESCENARIOS_EA = ["aprox_aportes", "todos_activos", "todos_inactivos"]


def leer(p):
    with open(p, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


def fecha(v):
    try:
        return datetime.strptime(v.strip(), "%d/%m/%Y")
    except (AttributeError, ValueError):
        return None


def modelo_de(cuenta, tipo_iden):
    """Modelo de referencia que aplica a una cuenta; None si la cuenta no usa modelo."""
    if not cuenta or cuenta["tipo"] != "Riesgo":
        return None
    # Créditos a empleados (1469): se califican por altura de mora y no entran a la PE
    # (CBCF Tít. IV Cap. II, numeral 5.4.2, último párrafo).
    if cuenta["es_empleado"] == "Sí":
        return None
    # La línea de la tabla de cuentas define el modelo.
    if cuenta["linea"] in ("Consumo con libranza", "Consumo sin libranza"):
        return cuenta["linea"]
    if cuenta["linea"] == "Comercial" and tipo_iden != "N":
        return "Comercial persona natural"
    return None


def grupo_de(modelo):
    return "Comercial" if modelo == "Comercial persona natural" else "Consumo"


def una_sola_cuota(r):
    """Crédito pactado a una sola cuota (los cupos rotativos y tarjetas no cuentan).
    Se considera una sola cuota si la periodicidad de capital cubre todo el plazo, o si la
    entidad reporta periodicidad 1 (convención observada en Cooprudea para 'Pago único')."""
    if r.get("TARJCREDCUPROT") in ("2", "3"):
        return False
    am = num(r.get("AmortiCapital"))
    d0, d1 = fecha(r.get("FechaDesembolsoInicial")), fecha(r.get("FechaVencimiento"))
    plazo = (d1 - d0).days if d0 and d1 else None
    return am == 1 or (plazo is not None and am >= plazo - 5)


def calif_por_mora(grupo, dias, una_cuota):
    """Anexo 1, numeral 1: calificación por altura de mora."""
    if grupo == "Consumo":
        topes = [(30, "A"), (60, "B"), (90, "C"), (180, "D")]
    else:
        topes = [(30, "A"), (90, "B"), (120, "C"), (150, "D")]
    cal = next((c for t, c in topes if dias <= t), "E")
    if una_cuota and dias > 90:
        cal = "E"
    elif una_cuota and dias > 7:
        cal = max(cal, "D", key=RANGO.get)
    return cal


def incumplido(grupo, dias, una_cuota):
    """Numeral 5.3 del Cap. II: consumo > 90 días, comercial PN > 120, una sola cuota > 7."""
    return dias > (90 if grupo == "Consumo" else 120) or (una_cuota and dias > 7)


def piso_reestructurado(serie, cat_de):
    """serie: lista de (corte, mora, modificacion, codigo_contable) ordenada por corte.
    Devuelve (calificación al reestructurar, piso vigente, cortes sin mora seguidos) o None si
    el crédito no está reestructurado en el último corte."""
    if not serie or serie[-1][2] != "2":
        return None
    i = len(serie) - 1
    while i > 0 and serie[i - 1][2] == "2":
        i -= 1                                  # inicio de la racha vigente de reestructurado
    ref = serie[i - 1] if i > 0 else serie[0]   # corte anterior al inicio (o el primero)
    base = cat_de(ref[3])
    if base is None:
        return None
    seguidos = 0
    for _, mora, _, _ in reversed(serie[i:]):
        if mora > 0:
            break
        seguidos += 1
    if serie[-1][1] > 0:
        return base, base, 0                    # en mora: vuelve a la calificación original
    mejora = seguidos // 2
    piso = ORDEN[max(0, RANGO[base] - mejora)]
    return base, piso, seguidos


def main(dir_ent, dir_par, entidad):
    dir_ent, dir_par = Path(dir_ent), Path(dir_par)
    cuentas = {r["codigo_contable"]: r for r in leer(dir_par / "dim_cuenta.csv")}
    ent = next(r for r in leer(dir_par / "dim_entidad.csv") if r["entidad"] == entidad)
    org = ent["tipo_organizacion_pi"]
    coef = defaultdict(dict)
    for r in leer(dir_par / "coeficientes_pi.csv"):
        coef[r["modelo"]][r["variable"]] = float(r["coeficiente"])
    cortes = defaultdict(list)
    for r in leer(dir_par / "cortes_puntaje.csv"):
        cortes[r["modelo"]].append((float(r["limite_superior"]), r["calificacion"]))
    pi_tab = {(r["modelo"], r["calificacion"]): float(r["pi"])
              for r in leer(dir_par / "pi_tabla.csv") if r["tipo_organizacion"] == org}

    creditos = leer(dir_ent / "fct_credito_ultimo_corte.csv")

    # Historia: mora máxima por deudor, grupo de modalidad y corte
    hist = defaultdict(dict)
    cred_hist = defaultdict(list)
    for r in leer(dir_ent / "fct_mora_historia.csv"):
        cred_hist[r["credito_id"]].append((r["corte"], int(r["dias_mora"]), r.get("modificacion", ""), r["codigo_contable"]))
        m = modelo_de(cuentas.get(r["codigo_contable"]), "C")
        if m is None:
            continue
        k = (r["deudor_id"], grupo_de(m))
        d = int(r["dias_mora"])
        hist[k][r["corte"]] = max(hist[k].get(r["corte"], 0), d)
    meses = sorted({c for h in hist.values() for c in h})[-36:]

    def cat_de(cod):
        c = cuentas.get(cod, {}).get("categoria_contable")
        return c if c in ORDEN else None

    def variables(deudor, grupo):
        h = hist.get((deudor, grupo), {})
        serie = [h.get(c) for c in meses]           # None = sin crédito en ese corte

        def mx(n):
            vals = [v for v in serie[-n:] if v is not None]
            return max(vals) if vals else 0
        m3, m12, m24, m36 = mx(3), mx(12), mx(24), mx(36)
        v = {
            "MORA1230": int(31 <= m12 <= 60),
            "MORA1260": int(m12 > 60),
            "MORA315": int(16 <= m3 <= 30),
            "MORTRIM": int(any(v is not None and 31 <= v <= 60 for v in serie[-3:])),
            "SINMORA": int(m36 <= 30),
            "MORA3660": int(m36 >= 60 and m24 == 0),
            "meses_historia": sum(v is not None for v in serie),
        }
        v["MORA2430N"] = int(31 <= m24 <= 60 and v["MORA1230"] == 0)
        return v

    # EA aproximado: el deudor tiene aportes > 0 en el último corte
    aportes = defaultdict(float)
    for r in creditos:
        aportes[r["deudor_id"]] += num(r["AportesSociales"])

    filas = []
    for r in creditos:
        cta = cuentas.get(r["CodigoContable"])
        m = modelo_de(cta, r["TipoIden"])
        f = {"deudor_id": r["deudor_id"], "credito_id": r["credito_id"], "corte": r["corte"],
             "codigo_contable": r["CodigoContable"], "modalidad": cta["modalidad"] if cta else "",
             "modelo": m or "", "dias_mora": int(num(r["Morosidad"])),
             "saldo_capital": num(r["SaldoCapital"]), "reestructurado": int(r.get("ModificacionesAlCredito") == "2")}
        if m:
            g = grupo_de(m)
            uc = una_sola_cuota(r)
            f.update(variables(r["deudor_id"], g))
            f["una_sola_cuota"] = int(uc)
            f["incumplido"] = int(incumplido(g, f["dias_mora"], uc))
            f["calif_mora"] = calif_por_mora(g, f["dias_mora"], uc)
            rs = piso_reestructurado(sorted(cred_hist.get(r["credito_id"], [])), cat_de) if f["reestructurado"] else None
            f["calif_reest"], f["piso_reest"], f["pagos_seguidos_reest"] = rs if rs else ("", "", "")
            for esc in ESCENARIOS_EA:
                ea = {"aprox_aportes": int(aportes[r["deudor_id"]] > 0), "todos_activos": 1, "todos_inactivos": 0}[esc]
                c = coef[m]
                z = c["INTERCEPTO"] + c.get("EA", 0) * ea + sum(c.get(k, 0) * f[k] for k in
                    ("MORA1230", "MORA1260", "MORA315", "MORTRIM", "SINMORA", "MORA3660", "MORA2430N"))
                p = round(1 / (1 + math.exp(-z)), 4)
                cal = next(cl for lim, cl in cortes[m] if p <= lim)
                f[f"ea_{esc}"], f[f"puntaje_{esc}"], f[f"calif_modelo_{esc}"] = ea, p, cal
                f[f"calif_previa_{esc}"] = "Incumplimiento" if f["incumplido"] else max(cal, f["calif_mora"], f["piso_reest"] or "A", key=RANGO.get)
        filas.append(f)

    # Arrastre por deudor y grupo de modalidad (alineación consumo con/sin libranza incluida)
    for esc in ESCENARIOS_EA:
        peor = defaultdict(lambda: "A")
        for f in filas:
            if f["modelo"]:
                k = (f["deudor_id"], grupo_de(f["modelo"]))
                peor[k] = max(peor[k], f[f"calif_previa_{esc}"], key=RANGO.get)
        for f in filas:
            if f["modelo"]:
                cf = peor[(f["deudor_id"], grupo_de(f["modelo"]))]
                f[f"calif_final_{esc}"] = cf
                f[f"pi_{esc}"] = pi_tab[(f["modelo"], cf)]

    cols = list(dict.fromkeys(k for f in filas for k in f))
    with open(dir_ent / "pi_credito.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=cols)
        w.writeheader()
        w.writerows(filas)
    print(f"{len(filas)} créditos; {sum(1 for f in filas if f['modelo'])} con modelo; "
          f"historia {meses[0]} a {meses[-1]} ({len(meses)} cortes); organización: {org}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
