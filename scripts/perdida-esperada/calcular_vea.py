"""Valor expuesto del activo (VEA) por crédito, en dos escenarios de aportes.

Uso: python -I calcular_vea.py <carpeta_entidad> <carpeta_parametros> <entidad>
Lee <carpeta_entidad>/fct_credito_ultimo_corte.csv y <carpeta_parametros>/dim_entidad.csv.
Escribe <carpeta_entidad>/vea_credito.csv.

VEA = saldo de capital + intereses + otros saldos - aportes prorrateados - ahorro permanente
(Anexo 1 numeral 5.1 y documento técnico, numeral 3.2, puntos 2, 9, 15, 16 y 17).

- Intereses: no entran los causados y provisionados al 100 % por alivios (punto 17).
- Aportes: el aporte total del deudor se reparte entre todos sus créditos en proporción al
  saldo de capital (el campo AportesSociales del 9027 ya viene así; aquí se recalcula).
  Nunca se resta más que la exposición del crédito (VEA >= 0, punto 16).
- Escenarios de la cuenta 3610 (pérdidas por adopción NIIF):
    * 3610_cuenta     (lectura literal): hay pérdidas acumuladas, no se restan aportes.
    * 3610_no_cuenta  (lectura económica): sí se restan aportes.
  Si la entidad es CAC/multiactiva/fondo pleno y el capital mínimo no reducible respalda más
  del 80 % de la solvencia (dim_entidad.capital_minimo_no_reducible_supera_80 = Sí), no se
  restan aportes en ningún escenario. Si la entidad tiene pérdidas en 3510 o 3910, tampoco.
- Ahorro permanente: parámetro por entidad (0 en Cooprudea); aquí no se resta.
"""
import csv
import sys
from collections import defaultdict
from pathlib import Path


def leer(p):
    with open(p, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


def main(dir_ent, dir_par, entidad):
    dir_ent, dir_par = Path(dir_ent), Path(dir_par)
    ent = next(r for r in leer(dir_par / "dim_entidad.csv") if r["entidad"] == entidad)
    cuentas = {r["codigo_contable"]: r for r in leer(dir_par / "dim_cuenta.csv")}
    creditos = leer(dir_ent / "fct_credito_ultimo_corte.csv")

    perd_otras = num(ent["saldo_351000_perdidas_ejercicio"]) > 0 or num(ent["saldo_391000_perdidas_ejercicios_anteriores"]) > 0
    tope_80 = ent.get("capital_minimo_no_reducible_supera_80", "No") == "Sí"
    aportes_permitidos = not perd_otras and not tope_80

    aportes = defaultdict(float)
    saldo_deudor = defaultdict(float)
    for r in creditos:
        aportes[r["deudor_id"]] += num(r["AportesSociales"])
        saldo_deudor[r["deudor_id"]] += num(r["SaldoCapital"])

    filas = []
    for r in creditos:
        cap, intr, otros = num(r["SaldoCapital"]), num(r["SaldoIntereses"]), num(r["OtrosSaldos"])
        alivio_prov = r["ModificacionesAlCredito"] == "5" and num(r["DeterioroInteres"]) >= intr > 0
        if alivio_prov:
            intr = 0.0
        bruta = cap + intr + otros
        sd = saldo_deudor[r["deudor_id"]]
        ap = aportes[r["deudor_id"]] * cap / sd if sd > 0 else 0.0
        ap_usado = min(ap, bruta) if aportes_permitidos else 0.0
        c = cuentas.get(r["CodigoContable"], {})
        filas.append({
            "corte": r["corte"], "deudor_id": r["deudor_id"], "credito_id": r["credito_id"],
            "codigo_contable": r["CodigoContable"], "linea": c.get("linea", ""),
            "es_empleado": c.get("es_empleado", ""),
            "saldo_capital": f"{cap:.2f}", "intereses_vea": f"{intr:.2f}", "otros_saldos": f"{otros:.2f}",
            "intereses_alivio_excluidos": "Sí" if alivio_prov else "No",
            "exposicion_bruta": f"{bruta:.2f}", "aportes_prorrateados": f"{ap:.2f}",
            "vea_3610_cuenta": f"{bruta:.2f}",
            "vea_3610_no_cuenta": f"{bruta - ap_usado:.2f}",
        })
    # si hay pérdidas en 3510/3910 o aportes sin derecho, ambos escenarios coinciden (ap_usado = 0)
    with open(dir_ent / "vea_credito.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0]))
        w.writeheader()
        w.writerows(filas)
    print(f"{len(filas)} créditos; aportes permitidos fuera del escenario 3610: {aportes_permitidos}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
