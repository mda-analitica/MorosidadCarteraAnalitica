---
name: video-anotaciones
description: Crea videos cortos del informe de Power BI (LinkedIn, Reels, YouTube) con voz grabada, música, subtítulos y anotaciones animadas - flechas que se alargan, flechas 3D que se acercan y se alejan, círculos, foco, zoom y toques. Usar cuando se pida un video, animar una pantalla o señalar elementos de una grabación.
---

# Video con anotaciones

Una página HTML define `render(t)`; se captura cuadro a cuadro y ffmpeg une imagen y sonido.
Todo movimiento debe depender solo de `t` (nada de transiciones CSS ni temporizadores).

## Archivos
- `anotaciones.js`: `Anota.flecha`, `flechaZoom`, `circulo`, `subrayado`, `foco`, `toque`, `etiqueta`, `camara`, `subtitulos`.
- `ejemplo/demo_apple.html`: estilo limpio 3D (teléfono en perspectiva, tarjetas que flotan, flecha 3D).
- `ejemplo/demo.html`: estilo verde del informe, con los seis elementos planos.
- `capturar.js`, `musica.py`, `transcribir.py`.

## Pasos
1. Limpiar la voz: `ffmpeg -i voz.m4a -ac 1 -ar 48000 -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-16:TP=-1.5" voz.wav`
2. Tiempos: `python transcribir.py voz.wav > palabras.json` y corregir a mano nombres y siglas. Sumar a cada `t` el segundo en que entra la voz.
3. Armar la página y colocar cada anotación en el instante en que se dice la palabra.
4. Cuadros: `node capturar.js pagina.html cuadros <segundos> 1080 1350`
5. Sonido: `python musica.py mezcla.wav <segundos> voz.wav <inicio>`
6. Unir: `ffmpeg -framerate 30 -i cuadros/%05d.jpg -i mezcla.wav -af loudnorm=I=-16:TP=-1.5,aresample=48000 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart video.mp4`
7. Revisar una hoja de contactos: que ninguna flecha tape el dato y que los textos se lean en un celular.

Python necesita: numpy, scipy, soundfile, faster-whisper.

## Reglas de estilo
- Una sola anotación a la vez; un color de acento (azul del logo `#1f7ad1`).
- Primer segundo: la pregunta o el hallazgo, nunca el logo. El logo va al final.
- Cierre de todos los videos: unos 3 segundos con la frase "Información comparable para decidir mejor. En línea con el CONPES 4051 de 2021." y después solo el logo. No decir "respaldado por" ni "cumple" el CONPES: es una política pública (2021 a 2025) dirigida a entidades del Estado.
- Títulos de dos líneas como máximo. Subtítulos siempre, porque muchos ven sin sonido.
- No inventar cifras: usar la grabación real o barras sin números.

## Videos de la app publicada
- La app (dirección reservada: pedirla al usuario) incrusta el informe publicado de Power BI; se puede abrir con Playwright (450 px de ancho, deviceScaleFactor 3) y capturar pantallas reales.
- Instalar la fuente Selawik como sustituta de Segoe UI antes de capturar; sin ella los textos se cortan.
- Revisar siempre "Filtros aplicados" en Por sector y usar "Limpiar filtros" antes de citar cifras nacionales.
- No mostrar la dirección de la app en ningún video hasta que el usuario lo autorice.
- Nombres de cooperativas: aprobados por el usuario para la serie (son datos públicos). Mostrar solo cifra y fecha, sin calificar a ninguna.
- `app/idea1_recorrido.html`: recorrido con pregunta (29,5 s), cifras de septiembre de 2026.
- `cine/`: recorrido cinematográfico (34,8 s) con Remotion y tomas de `video-shotcraft` (foco sobre una tarjeta, página inclinada, foto de grupo). Copiar la carpeta fuera del repositorio, `npm install`, crear el sonido (`python src/musica_base.py m.wav 34.8 && python src/efectos.py m.wav public/rec/sonido.wav`) y `npx remotion render src/index.ts Recorrido salida.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell`. El video completo tarda unos 8 minutos; para corregir una escena, usar `--frames` y empalmar.
- `cine/src/Consejo.tsx`: video 1 de la serie, "Tu consejo te va a preguntar por la mora" (41,2 s, composición `Consejo`). Sonido: `python src/musica_base.py m.wav 41.2 && python src/efectos_consejo.py m.wav public/rec/sonido1.wav`. `puestos.ts` trae los puestos de las 169 cooperativas a septiembre de 2026, sin nombres.
- `cine/src/ConsejoV2.tsx`: video 1 (40,2 s; `reloj()` frena 1,7 veces la parte de la app; composición `ConsejoV2`): abre y cierra con un chat del consejo. Sonido: `musica_base.py` con `2<=i<15` en vez de `3<=i<13`, 40.2 s, y `efectos_consejo2.py` hacia `public/rec/sonido2.wav`.

## Revisión comercial antes de entregar
- El primer cuadro ya muestra la pregunta y algo que mirar (es la portada).
- Si el video hace una pregunta, la responde.
- Producto en pantalla antes de 5 s; un dato que signifique algo, no solo un número.
- Termina con una pregunta o invitación para el espectador, y luego el cierre.
- La parte donde se manipula la app va despacio: el usuario pidió frenarla. Cada paso se debe alcanzar a leer.

## Introducciones de la serie (una distinta por video)
`cine/src/Intros.tsx`, composiciones `Intro2` a `Intro6`, 6 s cada una; sonido con `efectos_intros.py base.wav public/rec/introN.wav N`.
1 chat del consejo · 2 chat grupal (sector) · 3 cien monedas (línea de crédito) · 4 pronóstico del clima (Medellín) · 5 iceberg (informe por entidad) · 6 dominó (cobertura).
Si una producción larga va lenta, repartirla en tramos con `--frames=a-b --muted --concurrency=1` y unirlos con ffmpeg.
- Video 2, `Sector.tsx` (40,8 s): guion aprobado. Imágenes `xm*`, `xr*` (reales) y `xm0*`, `xr0*` (sin la línea, para dibujarla) hechas con `preparar_sector.py`. Sonido: `efectos_sector.py` hacia `sonido_sector.wav`.
- Video 3, `Linea.tsx` (41,4 s): guion aprobado. Imágenes `xl0*` (sin elegir línea) y `xl1*` (consumo sin libranza elegida). `Cierre` es el final común de la serie. Sonido: `efectos_linea.py` hacia `sonido_linea.wav`.
- Al salir un teléfono, el fondo claro del título (`Velo`) debe durar hasta que haya salido del todo.
- Video 3 definitivo: `Historia.tsx` (43,7 s), reemplaza a `Linea.tsx`, que queda porque aporta `App` y `Cierre`. Sonido: `efectos_historia.py` hacia `sonido_historia.wav`.

## Cómo contar (pedido del usuario)
- Contar una historia: un hecho, una pregunta, la búsqueda en la app, la respuesta y qué significa. No una lista de cifras.
- El público son gerentes, no expertos en matemáticas: una sola cifra por escena, frases completas que se entiendan leídas de corrido y ninguna cuenta mental.
- Antes de producir, leer solo los textos en orden: si no se entienden sin las imágenes, reescribirlos.
- Video 4, `Busca.tsx` (46,8 s): busca tu cooperativa, ejemplo CODEMA. Imágenes `xb0`-`xb8` (búsqueda letra por letra) y `xe*` (informe) hechas con `preparar_busca.py`. Sonido: `efectos_busca.py` hacia `sonido_busca.wav`.

## Orden aprobado de la serie (cada video termina con la pregunta que abre el siguiente)
1 El consejo · 2 El sector · 3 Dónde está la mora · 4 Busca la tuya · 5 Cobertura ("Y si no te pagan, ¿estás preparado?") · 6 Medellín (empieza con "¿Y cómo están las cooperativas de tu ciudad?") · 7 Por qué existe, CONPES 4051.
- Video 5, `Cobertura.tsx` (52,8 s): cobertura, ejemplo CIDESA. Termina en "¿Y en tu cooperativa, cuál está mejor cubierto?". Imágenes `xc*` hechas con `preparar_cobertura.py`; sonido `efectos_cobertura.py` hacia `sonido_cobertura.wav`. La cobertura total incluye la provisión general; la de cada línea solo su propia provisión.
- Video 6, `Ciudad.tsx` (61,4 s): el clima de tu ciudad, ejemplo Medellín, con las cinco cooperativas más grandes. Termina en "¿Y por qué es importante poder comparar?". Imágenes `xd*` (filtro por municipio y resultado) hechas con `preparar_ciudad.py`; sonido `efectos_ciudad.py` hacia `sonido_ciudad.wav`.
- Video 7, `Porque.tsx` (46,8 s): por qué existe; cierra la serie e invita con "Escríbenos" (la página web sigue reservada). Ciudad de 169 ventanas, una por cooperativa. La cita "se encuentra dispersa y no es comparable" es textual: CONPES 4051 de 2021, pág. 33, verificada en el PDF del DNP. Sonido: `efectos_porque.py` hacia `sonido_porque.wav`.
