"""Une index.html y data.json de la maqueta en un solo archivo HTML sin dependencias.

Uso: python -I empaquetar_maqueta.py <carpeta_maqueta> <archivo_salida>
"""
import sys
from pathlib import Path

carpeta, salida = Path(sys.argv[1]), Path(sys.argv[2])
html = (carpeta / "index.html").read_text(encoding="utf-8")
datos = (carpeta / "data.json").read_text(encoding="utf-8")
ini, fin = html.index("/*DATOS_EN_LINEA*/"), html.index("/*FIN_DATOS*/") + len("/*FIN_DATOS*/")
salida.write_text(html[:ini] + f"iniciar({datos});" + html[fin:], encoding="utf-8")
print(f"{salida} ({salida.stat().st_size / 1e6:.2f} MB)")
