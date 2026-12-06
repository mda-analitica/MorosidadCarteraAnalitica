"""Anonimiza los informes individuales de cartera (formato SICSES 9027) y genera
las dos tablas que usa el cálculo de pérdida esperada.

Uso:
    PE_SAL=<secreto> python -I anonimizar_cartera.py <carpeta_csv> <carpeta_salida> <entidad>

- <carpeta_csv>: archivos IndividualCarteraCredito_AAAA_MM_DD.csv (o cartera_AAAA_MM_DD.csv)
  tal como los exporta SICSES (separador ';', latin-1, 3 líneas de título).
- Toma el último corte como corte de cálculo y los 35 cortes anteriores como historia
  (36 meses, Anexo 2 del Cap. II, Título IV de la CBCF).
- Reemplaza el documento del deudor y el número de crédito por un identificador
  HMAC-SHA256 con la sal PE_SAL. La misma sal produce los mismos identificadores
  en cargas futuras: guárdela fuera del repositorio.
- Lee las columnas por nombre, porque el layout cambia entre versiones del formato.
"""
import csv, hashlib, hmac, os, re, sys
from pathlib import Path

MESES_HISTORIA = 36
# Columnas del último corte que se conservan (las que existan en el archivo).
COLS_CORTE = [
    "TipoIden", "CodigoContable", "ModificacionesAlCredito", "FechaDesembolsoInicial",
    "FechaVencimiento", "Morosidad", "TipoCuota", "AlturaCuota", "Amortizacion", "Modalidad",
    "TasaInteresEfectiva", "ValorPrestamo", "ValorCuotaFija", "SaldoCapital", "SaldoIntereses",
    "OtrosSaldos", "Garantia", "FechaAvaluo", "Deterioro", "DeterioroInteres", "Contingencia",
    "fechaultimopago", "clasegarantia", "destinocredito", "CodOficina", "AmortiCapital",
    "ValorMora", "TipoVivienda", "AportesSociales", "LineaCredEntidad", "NumModificaciones",
    "Estadocredito", "NITPatronal", "NombrePatronal", "TARJCREDCUPROT", "ENTOTORGARANT",
]


def leer(path):
    with open(path, encoding="latin-1", newline="") as f:
        filas = list(csv.reader(f, delimiter=";"))
    i = next(k for k, r in enumerate(filas) if r and r[0] == "TipoIden")
    enc = [c.strip() for c in filas[i]]
    while enc and enc[-1] == "":
        enc.pop()
    datos = [dict(zip(enc, r)) for r in filas[i + 1:] if len(r) >= len(enc) and r[0]]
    return enc, datos


def corte_de(nombre):
    m = re.search(r"(\d{4})_(\d{2})_(\d{2})", nombre)
    return f"{m[1]}-{m[2]}-{m[3]}" if m else None


def main(origen, destino, entidad):
    sal = os.environ.get("PE_SAL", "").encode()
    if len(sal) < 16:
        sys.exit("Defina PE_SAL (mínimo 16 caracteres).")

    def anon(prefijo, valor):
        return hmac.new(sal, f"{entidad}|{prefijo}|{valor.strip()}".encode(), hashlib.sha256).hexdigest()[:12]

    archivos = sorted((corte_de(p.name), p) for p in Path(origen).glob("*.csv") if corte_de(p.name))
    archivos = archivos[-MESES_HISTORIA:]
    destino = Path(destino); destino.mkdir(parents=True, exist_ok=True)

    # Historia de mora por crédito y corte (36 meses)
    with open(destino / "fct_mora_historia.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["corte", "deudor_id", "credito_id", "codigo_contable", "dias_mora", "modificacion"])
        for corte, p in archivos:
            _, datos = leer(p)
            for r in datos:
                w.writerow([corte, anon("deudor", r["TipoIden"] + r["NIT"]), anon("credito", r["NroCredito"]),
                            r.get("CodigoContable", ""), int(float(r.get("Morosidad") or 0)),
                            r.get("ModificacionesAlCredito", "").strip()])

    # Último corte: detalle de créditos
    corte, p = archivos[-1]
    enc, datos = leer(p)
    cols = [c for c in COLS_CORTE if c in enc]
    with open(destino / "fct_credito_ultimo_corte.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["corte", "deudor_id", "credito_id"] + cols)
        for r in datos:
            w.writerow([corte, anon("deudor", r["TipoIden"] + r["NIT"]), anon("credito", r["NroCredito"])]
                       + [r[c].strip() for c in cols])
    print(f"{len(archivos)} cortes: {archivos[0][0]} a {corte}; {len(datos)} créditos en el último corte")


if __name__ == "__main__":
    main(*sys.argv[1:4])
