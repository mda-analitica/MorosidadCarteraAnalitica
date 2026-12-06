# Pérdida esperada (PE) en cooperativas de ahorro y crédito: metodología y fuentes de datos

Estudio de la metodología de la Supersolidaria y del origen de los datos que reportan las cooperativas, para definir qué información necesita un informe de Power BI sobre pérdida esperada.
Fecha del estudio: 2026-12-05. Todo lo que sigue sale de textos oficiales leídos directamente; lo que **no se pudo verificar** está marcado como tal.

## 1. Qué dice la norma (Circular Básica Contable y Financiera, Título IV, Capítulo II, numeral 5.3 y Anexos 1 y 2)

### 1.1 Fórmula
`PÉRDIDA ESPERADA = PI × VEA × PDI`

| Componente | Definición oficial |
|---|---|
| **PI** (probabilidad de incumplimiento) | Probabilidad de que en 12 meses el deudor incumpla. Depende de la **modalidad**, la **calificación** del modelo y el **tipo de organización**. |
| **VEA** (valor expuesto del activo) | Saldo de capital + intereses + pagos por cuenta de asociados, **menos aportes sociales y ahorro permanente a prorrata** (Anexo 1, num. 5.1). |
| **PDI** (pérdida dado el incumplimiento) | % que no se recupera tras ejecutar la garantía. Depende de la **clase de garantía** y de los **días transcurridos desde el incumplimiento**. |

**Incumplimiento:** consumo con mora > 90 días; comercial con mora > 120 días; créditos a una sola cuota con mora > 7 días (excepto tarjetas y cupos rotativos a una cuota). Los incumplidos tienen PI = 100 %.

### 1.2 A qué carteras aplica
- **Modelo de referencia (PE):** consumo con libranza, consumo sin libranza y comercial persona natural.
- **Altura de mora (Anexo 1, % fijos por categoría):** vivienda, microcrédito. Vivienda: A 0, B 1, C 10, D 20, E 30, E1 60, E2 100 %. Microcrédito: A 0, B 1, C 20, D 50, E 100 % (los "nuevos" 4/30/50/90/100 % quedan sujetos a cronograma).
- **Comercial persona jurídica:** calificación por mora o evaluación, y luego la PI del Anexo 2 (num. 4.1 del Anexo 1). Las tablas de PI del Anexo 2 que leí no traen columna para persona jurídica; **queda por aclarar**.
- **Créditos a empleados:** se califican y deterioran por Anexo 1 y **no entran** en la PE.
- La calificación final de cada deudor es la **más alta** entre: modelo de referencia, altura de mora, evaluación de cartera, arrastre (alineamiento por modalidad) y reestructuración.

### 1.3 Calificación por el modelo (Anexo 2, num. 3)
Puntaje = 1 / (1 + e^(−Z)). Variables en 0/1. Coeficientes:

| Modalidad | Z |
|---|---|
| Consumo con libranza (descuento por nómina activo; si no, se trata como sin libranza) | −1.523 −2.081·EA −0.916·FE −0.165·VALCUOTA −0.632·FONDPLAZO +2.495·MORA1230 +3.062·MORA1260 −0.575·SINMORA +0.319·MORA2430N +1.615·MORA3660 |
| Consumo sin libranza | −2.189 −1.186·EA +1.999·MORA1230 +2.906·MORA1260 −0.35·SINMORA +0.18·MORA2430N +0.624·MORA315 |
| Comercial persona natural | −3.133 −0.752·EA +2.347·MORA1230 +3.722·MORA1260 −0.234·SINMORA +0.449·MORTRIM +0.881·MORA2430N |

Variables: `EA` = asociado activo (formato 9999); `FE` = es fondo de empleados; `VALCUOTA`/`FONDPLAZO` solo fondos de empleados; `MORA1230` = mora máxima 12 m entre 31 y 60; `MORA1260` = > 60 en 12 m; `MORA2430N` = mora 31–60 en 24 m y MORA1230 = 0; `MORA3660` = mora > 60 en 36 m sin mora > 60 en los últimos 24; `SINMORA` = sin mora > 30 en 36 m; `MORA315` = mora 16–30 en los últimos 3 m; `MORTRIM` = mora 31–60 en los últimos 3 m.
**Consecuencia de datos:** el modelo exige **historia mensual de mora por deudor de hasta 36 meses**.

Puntos de corte (límite superior del puntaje):

| Cal. | Libranza | Sin libranza | Comercial PN |
|---|---|---|---|
| A | 0,1648 | 0,0732 | 0,0208 |
| B | 0,2481 | 0,2017 | 0,1768 |
| C | 0,3677 | 0,3849 | 0,5441 |
| D | 0,5230 | 0,5931 | 0,7626 |
| E | 1 | 1 | 1 |

En consumo, antes de asignar la PI se **alinean** las obligaciones con y sin libranza del mismo deudor tomando la peor calificación.

### 1.4 PI para cooperativas de ahorro y crédito (Anexo 2, num. 4.1, versión CE 68 de julio de 2024)
| Cal. | Consumo con libranza · Esp. A&C | Consumo con libranza · Multiactiva con A&C | Consumo sin libranza · Esp. A&C | Consumo sin libranza · Multiactiva con A&C | Comercial PN · Esp. A&C | Comercial PN · Multiactiva A&C |
|---|---|---|---|---|---|---|
| A | 0,50 % | 0,40 % | 1,50 % | 1,86 % | 1,11 % | 1,51 % |
| B | 0,60 % | 2,17 % | 5,95 % | 7,89 % | 4,99 % | 4,42 % |
| C | 4,41 % | 4,06 % | 13,82 % | 20,29 % | 16,59 % | 17,65 % |
| D | 4,48 % | 10,27 % | 32,77 % | 40,52 % | 41,43 % | 27,87 % |
| E | 22,73 % | 22,63 % | 41,71 % | 44,51 % | 52,81 % | 60,50 % |
| Incumplimiento | 100 % | 100 % | 100 % | 100 % | 100 % | 100 % |

Tras la CE 100 de 2026 el anexo conserva además columnas para asociaciones mutuales y fondos de empleados, y una tabla voluntaria para no obligadas (numeral 4.1.4). Las columnas de cooperativas de trabajo asociado y de organizaciones sin sección de ahorro se eliminaron.

### 1.5 PDI por garantía (Anexo 2, num. 4.3; leída de la imagen de la página 8)
Formato: PDI inicial → a los X días pasa a PDI 2 → a los Y días pasa a 100 %.

| Garantía | PDI | Días | PDI 2 | Días | PDI 3 |
|---|---|---|---|---|---|
| Prendarias (vehículos, maquinaria) | 50 % | 270 | 70 % | 540 | 100 % |
| Contratos de fiducia | 50 % | 270 | 70 % | 540 | 100 % |
| Pignoración de rentas / depósitos de dinero / cartas stand by / garantía soberana | 0 % | | | | |
| Títulos endosados en garantía (instituciones financieras) / fondos de garantías públicos (FAG, FNG) | 12 % | | | | |
| Derechos de cobro | 45 % | 360 | 80 % | 720 | 100 % |
| Otras garantías idóneas | 50 % | 270 | 70 % | 540 | 100 % |
| Hipoteca | 40 % | 360 | 70 % | 720 | 100 % |
| Fiducia sobre inmuebles | 50 % | 360 | 70 % | 720 | 100 % |
| Garantía no idónea (avalistas, codeudores) | 60 % | 210 | 70 % | 420 | 100 % |
| Sin garantía (firma personal) | 75 % | 30 | 85 % | 90 | 100 % |

Excepciones: consumo con libranza, no idónea o sin garantía y mora ≤ 90 días: PDI 45 %. Consumo sin libranza y comercial PN al día (mora ≤ 30): no idónea 45 %, sin garantía 50 %. Los aportes **no** cuentan en la PDI (ya descuentan el VEA). Si la garantía cubre solo parte del VEA, se reparte el VEA por porcentaje cubierto y se aplica a cada tramo su PDI (el "sin garantía" cubre el resto).

### 1.6 Aportes y ahorro permanente (Anexo 1, num. 5.1)
Se restan al 100 % del VEA, a prorrata entre los créditos del deudor, **solo si** la entidad no tiene pérdidas acumuladas ni del ejercicio al corte anterior. En CAC, además, solo si la solvencia no está respaldada en más del 80 % por capital mínimo no reducible. El ahorro permanente solo se resta si los estatutos no permiten retiro parcial.

### 1.7 Homologación (Anexo 2, num. 5)
Para estados financieros y reportes, la calificación del modelo se **homologa** a la escala contable:
- Consumo: A→A; B con mora 0–30→A; B con mora >30→B; C con mora 0–30→B; C con mora >30→C; D→C; E→C; incumplimiento 91–180 días→D; >180→E.
- Comercial PN: igual, con incumplimiento 121–150→D y >150→E.

**Implicación:** la calificación que aparece en las cuentas contables de cartera (A–E) es la **homologada**, no la calificación del modelo. Por eso no se puede reconstruir la PE exacta solo con los saldos por categoría.

### 1.8 Reconocimiento y cronograma
- El deterioro por PE se compara contra lo ya constituido; la diferencia se difiere en **alícuotas mensuales iguales hasta 36 meses**.
- **Cronograma para CAC** (anexo de la CE 93 de 2025, que repite el de 2024): CAC con cartera ≥ $470.000 millones (oct. 2022): reporte pedagógico jun–dic 2022 y **reconocimiento desde 1-ene-2023**. Demás CAC: pedagógico hasta jun-2024 y **reconocimiento desde 1-jul-2024**.
- **CE 93 (18-nov-2025)** amplió plazos solo para organizaciones de primer nivel **excepto CAC y fondos de empleados**. Las CAC no recibieron prórroga.
- **CE 100 (12-may-2026), verificada en el [texto oficial](https://www.supersolidaria.gov.co/sites/default/files/data/20260513_circular_externa_100.pdf):**
  - Mantiene el modelo obligatorio para CAC, multiactivas e integrales con sección de ahorro y crédito, fondos de empleados plenos y mutuales con ahorro y crédito. Las demás de nivel 1 y 2 vuelven a altura de mora, con opción de aplicar el modelo de forma voluntaria (aprobación del órgano de administración y aviso a la Supersolidaria 15 días antes).
  - **No cambia ninguna PI de las CAC.** Retira las columnas de PI de cooperativas de trabajo asociado y de organizaciones sin sección de ahorro (especializada, integral y multiactiva) en consumo, y de las tres sin sección de ahorro en comercial PN. Mutuales y fondos de empleados conservan sus columnas.
  - Agrega el numeral 4.1.4, con una tabla de PI para quienes aplican el modelo voluntariamente: consumo con libranza A 0,95 / B 2,02 / C 4,07 / D 4,50 / E 22,89 %; consumo sin libranza 2,78 / 8,10 / 13,50 / 19,08 / 40,50 %; comercial PN 3,00 / 7,06 / 21,59 / 20,50 / 60,70 %.
  - Lo que no pude revisar: sus anexos (hojas modificadas y Anexo 2 consolidado) no están en el PDF de la circular, y el sitio solo muestra el Anexo 2 de enero de 2025, cuyas tablas de PI son idénticas a las de julio de 2024.

## 2. De dónde sale la información que reportan las cooperativas

Las cooperativas reportan a través de **SICSES** (Sistema Integral de Captura de la Supersolidaria), con el "Formulario Oficial de Rendición de Cuentas". Hay dos niveles de información:

### 2.1 Información agregada (pública, mensual)
Supersolidaria publica los estados financieros en https://www.supersolidaria.gov.co/es/content/entidades-vigiladas-que-reportan-informacion (pestañas "Estados financieros" y "Estados financieros 6 dígitos"), más el listado de entidades vigiladas. Es la fuente que **ya usa este repo** (cuentas 14 y 84, modelo semántico `tb_Balance`).
Contiene, por entidad y corte mensual, los saldos del **Catálogo Único de Información Financiera** a 6 dígitos:
- Cartera por modalidad y **calificación homologada** (14xx).
- Deterioro individual por modalidad y categoría, y deterioro general.
- Cartera por altura de mora (cuenta 84).
- Aportes sociales y demás cuentas de balance y resultados (no verifiqué el código exacto de aportes en el archivo).

### 2.2 Información individual por deudor (reservada; **no hallé publicación**)
| Formato SICSES | Qué trae | Para qué sirve en PE |
|---|---|---|
| **9027** Informe individual de cartera de crédito (49 campos) | Por crédito: identificación del deudor, código contable (modalidad, garantía, libranza, calificación), reestructurado/novado, número de crédito, estado (vigente, cobro jurídico, insolvente), **aportes a prorrata**, fechas de desembolso y vencimiento, **días de mora**, tipo y valor de cuota, plazo, **saldo de capital, intereses, pagos por cuenta de asociados**, **valor y clase de garantía**, deterioro de capital e intereses, contingencia de intereses, fecha del último pago, tipo de cuota, destino, moneda | Insumo principal: VEA, mora, garantía, modalidad |
| **9083** Informe individual de cálculo de deterioro de cartera (24 campos en el instructivo de 2022) | Por crédito: saldo capital/intereses/pagos, aportes y **ahorro permanente** a prorrata, **VEA**, valor de garantía, clase de garantía, % cubierto, **modelo aplicado** (referencia, interno, no aplica), **PI, PDI, PE**, saldo pendiente por deteriorar, plazo y valor de la alícuota, deterioro acumulado | Es el reporte oficial de la PE. Su suma debe cuadrar con las cuentas de deterioro del catálogo |
| **9999** Asociados, empleados y deudores | Identificación, rol (asociado/exasociado/empleado), **activo sí/no** (variable `EA`), fecha de ingreso, ubicación, género | Variables `EA` del modelo y segmentación |
| **9998** Identificación | Datos de la entidad, incluido el **tipo de organización** | Selecciona la columna de PI |
| Catálogo Único (CUC) | Estados financieros mensuales | Validación cruzada: la suma de 9027/9083 debe igualar la cuenta 140000 y las de deterioro |

Fuentes de apoyo: [instructivo SICSES IN-GSTI-003](https://www.supersolidaria.gov.co/sites/default/files/public/in-gsti-003_reporte_formulario_oficial_de_rendicion_de_cuentas_v3.pdf) (agosto 2022) y [documento técnico de los modelos de referencia](https://www.supersolidaria.gov.co/sites/default/files/public/data/documento_tecnico.pdf) (junio 2022). **Ojo:** sus ejemplos resueltos usan un modelo anterior, más largo y con otros puntos de corte, que el Anexo 2 de la CE 68 de 2024 reemplazó. No sirven para validar el cálculo vigente; para eso hay que pedir ejemplos o una base de prueba a la Supersolidaria.

Advertencia: el instructivo que leí es de 2022. La Supersolidaria modificó los campos 15 a 20 del 9083 y lo ajustó con la CE 68 de 2024 (aplicable desde agosto de 2024). **Hay que bajar la versión vigente del formato** antes de diseñar el modelo.

## 3. Qué informe se puede construir según la fuente

| Alcance | Datos | Qué se puede calcular | Limitación |
|---|---|---|---|
| **A. Sector (datos públicos)** | Estados financieros 6 dígitos | PE **contabilizada** (deterioro individual + general) por entidad, modalidad y categoría; cobertura; deterioro / cartera; PE **estimada de referencia** = saldo por categoría × PI × PDI supuesta | Es una estimación: las categorías son las homologadas, el VEA no descuenta aportes por deudor y la garantía por crédito no se conoce. No reproduce el cálculo oficial |
| **B. Una cooperativa (datos propios)** | 9027 + 9999 + 9083 + historia de mora a 36 meses + garantías | Calificación por modelo, PI, VEA, PDI y **PE exacta por crédito**, conciliada contra el catálogo | Requiere acceso a datos con información personal de asociados y su tratamiento conforme a la Ley 1581 |
| **C. Mixto** | A como benchmark + B de la cooperativa | PE propia frente al sector | Mismo requisito que B |

## 4. Tablas que necesitaría el modelo semántico
- **Hechos (A):** `tb_Balance` existente, más las cuentas de deterioro ya catalogadas.
- **Hechos (B):** `fct_Credito` (una fila por crédito y corte, del 9027), `fct_HistoriaMora` (36 meses por deudor), `dim_Asociado` (del 9999).
- **Parámetros del modelo (constantes de la norma):** `dim_PI` (tipo de organización × modalidad × calificación), `dim_PDI` (garantía × tramo de días), `dim_Coeficientes` (coeficientes Z y puntos de corte), `dim_Homologacion`.
- **Dimensiones:** `dm_Entidades` (con tipo de organización), `dm_Cuentas`, `Calendario`, y `dim_ClaseGarantia` (códigos 1 a 15 del 9027).
- **Control de versión de norma:** una fecha de vigencia en las tablas de parámetros, porque PI y PDI cambiaron con CE 68 (2024) y la CE 100 de 2026 retiró columnas de PI para otros tipos de organización.

## 5. Pendientes por verificar
1. Anexos de la CE 100 de 2026 (hojas modificadas y Anexo 2 consolidado): el texto de la circular no cambia PI ni PDI de las CAC, pero conviene confirmar que sus anexos tampoco cambian coeficientes o PDI. El Anexo 2 de enero de 2025 redefine `MORA3660` como mora de 60 días o más sin mora en los últimos 24 meses (antes: mayor a 60 y sin mora mayor a 60).
2. Versión vigente de los formatos 9027 y 9083 (campos y validaciones).
3. Si existe alguna publicación pública del 9083 o de la PE por entidad (no la encontré).
4. PI aplicable a comercial persona jurídica.
5. Código de aportes sociales y de ahorro permanente en el catálogo a 6 dígitos del archivo público.
6. Decidir el alcance (A, B o C), porque determina las fuentes.

## Fuentes consultadas
- [Capítulo II SARC, texto con CE 35 de 2021](https://www.supersolidaria.gov.co/sites/default/files/data/capitulo_ii_sistema_de_administracion_del_riesgo_de_credito_-_sarc_0_0.pdf) y [versión CE 54 de 2023](https://www.supersolidaria.gov.co/sites/default/files/data/20230817_capitulo_ii.pdf)
- [Anexo 1: calificación y deterioro](https://www.supersolidaria.gov.co/sites/default/files/data/sarc_anexo_1_consideraciones_para_la_calificacion_y_deterioro_de_la_cartera_de_creditos_2.pdf)
- [Anexo 2: modelos de referencia (CE 68, 26-jul-2024)](https://www.supersolidaria.gov.co/sites/default/files/data/20240726_anexo_2.pdf) y [hojas modificadas](https://www.supersolidaria.gov.co/sites/default/files/data/20240726_hojas_modificadas.pdf)
- [Circular Externa 93 de 2025](https://www.supersolidaria.gov.co/sites/default/files/data/20251118_circ_ext_93.pdf)
- [Cronograma de implementación 2024](https://www.supersolidaria.gov.co/sites/default/files/data/20240312_cronograma_implementacion_sistemas_admon_riesgos_2024.pdf)
- [Instructivo SICSES](https://www.supersolidaria.gov.co/sites/default/files/public/in-gsti-003_reporte_formulario_oficial_de_rendicion_de_cuentas_v3.pdf) y [documento técnico de modelos](https://www.supersolidaria.gov.co/sites/default/files/public/data/documento_tecnico.pdf)
- [Estados financieros publicados por la Supersolidaria](https://www.supersolidaria.gov.co/es/content/entidades-vigiladas-que-reportan-informacion)
- [Circular Externa 100 de 2026](https://www.supersolidaria.gov.co/sites/default/files/data/20260513_circular_externa_100.pdf) y [Anexo 2, versión de enero de 2025](https://www.supersolidaria.gov.co/sites/default/files/data/20250131_anexo_2_cap_2_tit_4.pdf)

---

## 9. Datos individuales reales (Cooprudea) y modelo semántico propuesto

Sección basada en los archivos individuales de Cooprudea (OneDrive `Documentos de trabajo/IndCartera`, `IndAportes`, `IndDepositos`). Los datos se suben al repositorio **anonimizados** (ver 9.7).

### 9.1 Decisiones de alcance
- El informe muestra **siempre el último corte disponible**. La historia se usa solo para calcular las variables de mora de la PI.
- Producto para **varias cooperativas**: lo propio de cada cooperativa (tipo de organización, ahorro permanente, pérdidas acumuladas) va en parámetros, no en el código.
- Último corte disponible de Cooprudea: **31‑ago‑2022**.

### 9.2 Meses necesarios (Anexo 2, numerales 3.1–3.3, y documento técnico, numeral 3.2)
Las variables de mora miran máximo **36 meses** (`SINMORA`, `MORA3660`), 24 (`MORA2430N`), 12 (`MORA1230`, `MORA1260`) y 3 (`MORA315`, `MORTRIM`).
- Para el corte ago‑2022 se usan **36 cortes de cartera: sep‑2019 a ago‑2022**. No se usan los cortes de 2017 a ago‑2019.
- De cada corte histórico solo se toman deudor, crédito, cuenta contable y días de mora.
- La mora se mide al cierre de cada mes; se pierde la mora intra‑mes (aproximación a documentar en el informe).
- **Deudores nuevos** (menos de 36 meses de historia; 1.324 de 4.272 en ago‑2022): el documento técnico, numeral 3.2 punto 3, ordena calcular las variables **desde la fecha de desembolso hasta la fecha de evaluación** y calcular todas las ventanas que alcance la historia. Por eso no se excluyen: se calculan con la historia que tengan.
- **Créditos desembolsados, novados o reestructurados en el mes del corte** (numeral 3.2, puntos 5 a 7): su calificación es la asignada por la cooperativa al otorgarlos; el modelo se aplica desde el segundo mes. Como esa calificación no está en el 9027, se usa la categoría contable de la cuenta (`CodigoContable`) como aproximación.
- Prueba con el corte ago‑2022: `MORA1230`=126, `MORA1260`=169, `MORA2430N`=55, `MORA3660`=3, `SINMORA`=3.810, `MORA315`=221.

### 9.3 Diccionario del formato 9027 vigente para el último corte
**Fuente principal:** instructivo SICSES **IN‑GSTI‑003 v3, revisión mayo de 2022**, numeral 6.10 (49 campos): <https://www.supersolidaria.gov.co/sites/default/files/public/in-gsti-003_reporte_formulario_oficial_de_rendicion_de_cuentas_v3.pdf>. Es la versión que aplica al corte ago‑2022. La versión anterior (D‑GEIN‑010 v12, sept‑2020) tenía otra codificación de garantías, válida hasta mayo de 2022 según el documento técnico (numeral 3.2, punto 12).

- **`clasegarantia` (campo 36, "Clase de garantía 1"):** 1 garantía no idónea, 2 hipotecaria, 3 prendaria (vehículos y maquinaria), 6 contratos de fiducia, 8 pignoración de rentas, 9 otras garantías idóneas, 10 depósitos de dinero en garantía, 11 garantía soberana de la nación, 12 garantías de fondos que administran recursos públicos (FNG, FAG), 13 derechos de cobro, 14 fiducia sobre inmuebles, **15 sin garantía**. Los códigos de Cooprudea en ago‑2022 (1, 2, 3, 10, 15) están todos definidos.
- **`ModificacionesAlCredito` (campo 6):** 2 reestructurado, 3 novado, 4 ninguna, 5 alivio, 6 otras modificaciones. Cooprudea ago‑2022: 4=6.393, 3=436, 5=403, 2=28.
- `TARJCREDCUPROT` (campo 8): 1 no, 2 cupo rotativo, 3 tarjeta. `ENTOTORGARANT` (campo 9): 1 Bancóldex, 2 Finagro, 3 Findeter, 4 Fogacoop, 5 establecimiento, 6 otro, 7 ninguno. `Estadocredito` (campo 13): 0 vigente, 1 prejurídico, 2 jurídico, 3 insolvente. `TipoCuota` (campo 18): 1 fija, 2 variable, 3 otra. `Modalidad` (campo 21) es la modalidad de amortización (1 anticipada, 2 vencida), **no** el tipo de crédito.
- `AportesSociales` (campo 14): la norma exige el prorrateo por saldo entre los créditos del deudor, así que `IndAportes` no es necesario para el cálculo. Verificado en Cooprudea (3.861 de 4.057 deudores cuadran con el archivo de aportes). El documento técnico (punto 9) añade: **si la cooperativa tiene pérdidas acumuladas o del ejercicio al corte del mes anterior, los aportes no se descuentan del VEA** (parámetro por entidad).
- **`CodigoContable` (campo 5)** define modalidad, libranza, garantía admisible y categoría contable: 1404/1405 vivienda con/sin libranza; 1411/1412 consumo garantía admisible con/sin libranza; 1441/1442 consumo otras garantías con/sin libranza; 1461/1462 comercial admisible/otras; **1469 créditos a empleados** (excluidos del modelo). Catálogo SICSES (<https://www.supersolidaria.gov.co/sites/default/files/public/sicses/catalogo.pdf>, de 2015) contrastado con `docs/referencia/catalogo-cuentas-modelo.csv`, que usa el modelo en producción con datos hasta 2026: coinciden.

### 9.4 PDI por clase de garantía (Anexo 2, enero de 2025, numeral 4.3, página 7)
Tabla verificada sobre la imagen del Anexo 2 y guardada en `datos/perdida-esperada/parametros/dim_clase_garantia.csv`:

| Código 9027 | Tipo de garantía | PDI | Días → PDI | Días → PDI |
|---|---|---|---|---|
| 2 | Hipotecaria | 40 % | 360 → 70 % | 720 → 100 % |
| 3, 6, 9, 14 | Prendaria, fiducia, otras idóneas, fiducia inmuebles | 50 % | 270 → 70 % | 540 → 100 % |
| 13 | Derechos de cobro | 45 % | 360 → 80 % | 720 → 100 % |
| 12 | Fondos de garantías (FNG, FAG) | 12 % | | |
| 8, 10, 11 | Pignoración de rentas, depósitos de dinero, garantía soberana | 0 % | | |
| 1 | Garantía no idónea | 60 % | 210 → 70 % | 420 → 100 % |
| 15 | Sin garantía | 75 % | 30 → 85 % | 90 → 100 % |

PDI reducida para créditos al día con garantía no idónea o sin garantía (`pdi_al_dia.csv`): consumo con libranza con mora ≤ 90 días, 45 % y 45 %; consumo sin libranza y comercial persona natural con mora ≤ 30 días, 45 % y 50 %.

Si un crédito tiene varias garantías, se toma primero la de menor PDI (documento técnico, punto 12). El 9027 de mayo de 2022 solo trae una (`Garantía 1`).

### 9.5 Variables de la PE y su fuente

| Variable del modelo | Fuente | Estado |
|---|---|---|
| Modalidad, libranza, empleados | `CodigoContable` → `dim_cuenta.csv` (tabla de cuentas del usuario: tipo riesgo/mora/deterioro, línea, modalidad, producto, altura) | Resuelto |
| Mora actual e historia | `fct_mora_historia.csv` (36 cortes) | Resuelto |
| `EA` asociado activo | Formato 9999 (no disponible) | **Aproximación**: `AportesSociales` > 0 |
| `FE`, `VALCUOTA`, `FONDPLAZO` | Solo fondos de empleados | No aplica a CAC |
| VEA | `SaldoCapital` + `SaldoIntereses` + `OtrosSaldos` − `AportesSociales` − ahorro permanente | Resuelto. Cooprudea no tiene ahorro permanente; queda como parámetro para otras cooperativas (formato 9026) |
| PDI | `clasegarantia`, días de mora → `dim_clase_garantia.csv`, `pdi_al_dia.csv` | Resuelto |
| Reestructurados | `ModificacionesAlCredito`, `NumModificaciones` | Resuelto con la historia: la columna `modificacion` de `fct_mora_historia.csv` da el inicio de la condición y la categoría contable previa |
| Calificación por evaluación | No existe | Se omite del máximo |
| Deterioro contable | `Deterioro`, `DeterioroInteres` | Para comparar PE con lo registrado |

### 9.6 Cambios de layout
El número de columnas varía entre cortes (47, 48, 55 y 56). En los 36 cortes necesarios están todas las columnas que usa el cálculo. La carga lee **por nombre de columna**, nunca por posición.

### 9.7 Datos anonimizados en el repositorio
- Script: `scripts/perdida-esperada/anonimizar_cartera.py`. Reemplaza documento del deudor y número de crédito por un identificador HMAC‑SHA256 (12 caracteres) con una **sal secreta que no está en el repositorio**. Con la misma sal, cargas futuras producen los mismos identificadores.
- `datos/perdida-esperada/cooprudea/fct_credito_ultimo_corte.csv`: 7.260 créditos al 31‑ago‑2022, columnas del 9027 que usa el cálculo.
- `datos/perdida-esperada/cooprudea/fct_mora_historia.csv`: crédito × corte (sep‑2019 a ago‑2022) con cuenta contable y días de mora.
- `datos/perdida-esperada/parametros/`: `dim_cuenta.csv`, `dim_clase_garantia.csv`, `pdi_al_dia.csv`.
- Se verificó que ningún documento ni número de crédito original aparece en los archivos publicados. Se conservan el NIT y el nombre de la deudora patronal (son empresas, no personas).

### 9.8 Modelo semántico propuesto (multi‑cooperativa)

| Tabla | Tipo | Contenido |
|---|---|---|
| `dim_Entidad` | Dimensión | Cooperativa, tipo de organización, pérdidas acumuladas (sí/no), cuentas de ahorro permanente |
| `dim_Deudor` | Dimensión | `deudor_id` anonimizado |
| `dim_Cuenta` | Dimensión | `dim_cuenta.csv` |
| `dim_ClaseGarantia` | Dimensión | `dim_clase_garantia.csv` |
| `fct_Credito` | Hechos | `fct_credito_ultimo_corte.csv` |
| `fct_MoraHistoria` | Hechos | `fct_mora_historia.csv`; de aquí salen las variables de la PI por deudor |
| `dim_PI`, `dim_Coeficientes`, `pdi_al_dia` | Parámetros | Tablas de la norma, versionadas por circular |
| `calc_PE` | Cálculo | PI × VEA × PDI por crédito |

### 9.9 CE 100 de 2026: verificación de anexos
Anexos oficiales descargados de <https://supersolidaria.gov.co/es/content/circulares-externas-2026>:
- `20260513_circ_100_anexo_1.pdf` (2 páginas): numeral 2 del Capítulo II, ámbito de aplicación del SARC.
- `20260513_circ_100_anexo_2.pdf` (2 páginas): **solo** las tablas de PI de los numerales 4.1.1 a 4.1.3 (elimina columnas de tipos de organización sin sección de ahorro) y el nuevo 4.1.4 (PI voluntaria).
- `20260513_circ_100_anexo_3.pdf` (3 páginas): cronograma de implementación.

**Conclusión:** la CE 100 no modifica los coeficientes de los modelos (numeral 3 del Anexo 2) ni la PDI (numeral 4.3). Las PI de las columnas que siguen vigentes (mutuales, especializada de ahorro y crédito, fondos de categoría plena y multiactiva con ahorro y crédito) son idénticas a las del Anexo 2 de enero de 2025.

### 9.10 Tipo de organización de Cooprudea
El archivo público de la Supersolidaria (hoja `Entidades` del balance PUC de julio de 2022) clasifica a Cooprudea (código 1477, NIT 890‑985‑032‑1) como **Multiactiva con ahorro y crédito**. Su PI se toma de esa columna, no de la de especializada. Parámetro en `datos/perdida-esperada/parametros/dim_entidad.csv`.

### 9.11 Pérdidas acumuladas y descuento de aportes en el VEA
Regla (Anexo 1, numeral 5.1, y documento técnico, numeral 3.2, punto 9): los aportes se restan del VEA **siempre que la organización no registre pérdidas acumuladas, ni en el ejercicio en curso, al corte del mes inmediatamente anterior**.

Cuentas del catálogo vigente (balance PUC público, grupo 3):

| Cuenta | Nombre | Qué indica |
|---|---|---|
| 3510 | Pérdidas del ejercicio (DB) | Pérdida del ejercicio en curso |
| 3910 | Resultados de ejercicios anteriores – pérdidas (DB) | Pérdidas acumuladas de años anteriores |
| 3610 | Resultados acumulados por adopción por primera vez – pérdidas (DB) | Pérdida reconocida al pasar a NIIF (2015‑2016) |

Se usan las subcuentas de pérdidas y no el neto de cada grupo porque la norma habla de "registrar pérdidas", no de resultado neto. Las cuentas de excedentes (3505, 3905, 3605) y de pérdidas son excluyentes en la práctica para el ejercicio, pero no necesariamente entre grupos.

Cooprudea al 31‑jul‑2022 (mes anterior al corte): 3510 = 0 (excedentes del ejercicio por $1.687 millones), 3910 = 0, **3610 = $248 millones**.

Decisión de interpretación (parámetro por entidad):
- **Lectura literal:** 3610 es un resultado acumulado con pérdida, así que hay pérdidas acumuladas y los aportes **no** se descuentan.
- **Lectura económica:** 3610 es un ajuste contable de transición a NIIF, no una pérdida de operación, así que solo cuentan 3510 y 3910 y los aportes **sí** se descuentan.

Impacto en Cooprudea (ago‑2022, sin empleados): saldo expuesto bruto $181.623 millones; aportes descontables $25.804 millones (14 %). La interpretación cambia el VEA en ese monto.

### 9.12 Pendientes
1. Elegir la interpretación de la cuenta 3610 o consultarla a la Supersolidaria.
2. `EA` real con el formato 9999 y validación del cálculo con el formato 9083 cuando haya un cliente de backtesting.

---

## 10. Cálculo de la PI de Cooprudea al 31‑ago‑2022

Script: `scripts/perdida-esperada/calcular_pi.py`. Resultado por crédito: `datos/perdida-esperada/cooprudea/pi_credito.csv`. Parámetros de la norma en `datos/perdida-esperada/parametros/`: `coeficientes_pi.csv`, `cortes_puntaje.csv` y `pi_tabla.csv` (tablas de la CE 100 de 2026, cuatro tipos de organización).

### 10.1 Criterios acordados
| Tema | Criterio | Nota |
|---|---|---|
| Ventanas de mora | 3, 12, 24 y 36 cortes contados hasta el corte de cálculo, inclusive | El documento técnico suma el mes de evaluación (4/13/25/37 meses). Se deja en 36 porque es como lo aplica la mayoría de cooperativas; revisar más adelante |
| `MORA3660` | Mora ≥ 60 en 36 meses y mora = 0 en los últimos 24 | Texto del Anexo 2 de enero de 2025 |
| Unidad del puntaje | Deudor y modalidad (consumo o comercial), con la mora máxima de sus créditos en cada corte | Anexo 2: "características particulares de cada deudor" |
| Deudores nuevos | Ventanas con la historia disponible | Documento técnico, numeral 3.2, punto 3 |
| Modelo por cuenta | Columna `linea` de la tabla de cuentas (`dim_cuenta.csv`, 152 renglones entregados por el usuario: riesgo, mora 84xx y deterioro) | 1411/1441 consumo con libranza; 1412/1442 sin libranza. Los créditos a empleados (1469) quedan fuera aunque la tabla los ubique en la línea consumo con libranza |
| `EA` | Tres escenarios: aportes > 0, todos activos, todos inactivos | Sin formato 9999 |
| `FE`, `VALCUOTA`, `FONDPLAZO` | 0 | Solo fondos de empleados |
| Una sola cuota | Periodicidad de capital ≥ plazo, o periodicidad reportada = 1 (convención de Cooprudea para "Pago único"); se excluyen cupos rotativos y tarjetas | Heurística a validar con cada cooperativa |
| Incumplimiento | Consumo > 90 días, comercial PN > 120, una sola cuota > 7 | PI = 100 % |
| Calificación final | Máximo entre modelo y altura de mora (Anexo 1, numeral 1); luego arrastre por deudor y modalidad, que incluye la alineación entre consumo con y sin libranza | Sin calificación por evaluación. Sin la excepción de arrastre por aportes (depende de la decisión de la cuenta 3610) |
| Reestructurados | Escalonamiento del numeral 5.2.3.1 (24 créditos): la calificación no baja de la que tenía el crédito antes de reestructurarse; mejora una categoría por cada dos cortes seguidos sin mora, y con mora vuelve a la original | Calificación previa = categoría contable (sufijo de la cuenta) del corte anterior al inicio de la condición, tomada de `fct_mora_historia.csv` (columna `modificacion`). Si la condición ya existía al comienzo de la historia (sep‑2019), se usa el primer corte. Supone cuotas mensuales; es una aproximación a los "dos pagos consecutivos". Cambia 4 créditos |
| Tabla de PI | Multiactiva con ahorro y crédito | Tipo de entidad según Supersolidaria |
| Fuera del modelo | Empleados (1469, 105 créditos), vivienda, comercial persona jurídica, microcrédito | Se tratan con el Anexo 1. Empleados: CBCF Tít. IV Cap. II, numeral 5.4.2, último párrafo: se califican y deterioran por el Anexo 1, numerales 1 y 4, "sin incluir esta cartera en el cálculo de la pérdida esperada". Un empleado con crédito en otra cuenta no se identifica sin una lista de empleados |

### 10.2 Resultados (6.665 créditos con modelo de 7.260)
Consumo sin libranza 5.303, consumo con libranza 1.360, comercial persona natural 2. Incumplidos: 143 (154 con arrastre). Historia menor a 36 meses: 1.679 créditos.

PI ponderada por saldo de capital, por escenario de `EA`:

| Modelo | Aportes > 0 | Todos activos | Todos inactivos |
|---|---|---|---|
| Consumo con libranza | 0,62 % | 0,59 % | 1,12 % |
| Consumo sin libranza | 4,64 % | 4,55 % | 6,17 % |
| Comercial persona natural (2 créditos, incumplidos) | 100 % | 100 % | 100 % |

Calificación final, escenario aportes > 0 (créditos, A/B/C/D/E/Incumplimiento): consumo con libranza 1.330/14/10/1/3/2; consumo sin libranza 4.861/139/107/24/22/150.

### 10.3 Revisión de coherencia
- El modelo empeora la calificación por mora en 296 créditos de asociados: es el efecto esperado de la historia de mora.
- Contra la categoría contable que reportó Cooprudea (sufijo de la cuenta): de los 6.381 créditos que reportó en A, 6.173 siguen en A; 208 suben, sobre todo por arrastre o historia de mora. 20 créditos reportados en B o C quedan en A (la cooperativa pudo aplicar evaluación o arrastre propio). 9 créditos reportados en D o E quedan en C con mora ≤ 90 días (posible una sola cuota o reestructuración no detectada).
- `EA` mueve la PI de consumo sin libranza entre 4,5 % y 6,2 %: **el formato 9999 (asociados activos e inactivos) debe pedirse a cada cliente**.

### 10.4 Datos que se deben pedir a cada cooperativa
1. Formato 9027 mensual de los últimos 36 meses.
2. **Formato 9999 o una tabla con los asociados activos e inactivos al corte** (variable `EA`).
3. Confirmación de que su plan de cuentas sigue la tabla de cuentas estándar (`dim_cuenta.csv`); si usa cuentas propias, su equivalencia.
   Además, una lista de los empleados con crédito, para identificar los que no estén en la cuenta 1469 (quedan fuera de la PE).
4. Balance del mes anterior al corte (cuentas 3510, 3610 y 3910) para la regla de aportes.
5. Cuentas de ahorro permanente, si las tiene.

---

## 11. Decisiones pendientes para clientes finales

### 11.1 Anonimización (aplazada)
- **Decisión (dic‑2026):** en este primer trabajo con Cooprudea no se anonimizan más datos. Queda anotado para retomarlo antes de trabajar con clientes finales, donde sí será necesario.
- **Estado actual:** los archivos de `datos/perdida-esperada/cooprudea/` ya subidos están anonimizados con `anonimizar_cartera.py` (HMAC‑SHA256, 12 caracteres, sal fuera del repositorio). La sal no quedó guardada: para reproducir los mismos códigos habría que re‑anonimizar todo desde los originales.
- **Por qué no afecta el cálculo:** PI, VEA, PDI y PE no usan la identidad, solo el vínculo entre créditos y cortes.
- **Por definir con cada cliente:** mecanismo de anonimización, dónde se guarda la sal y quién la custodia.

### 11.2 Cuenta 3610
Criterio por entidad (parámetro en `dim_entidad.csv`) y cálculo de los dos escenarios. Ver 9.11.

---

## 12. Cálculo del VEA de Cooprudea al 31‑ago‑2022

Script: `scripts/perdida-esperada/calcular_vea.py`. Resultado por crédito: `datos/perdida-esperada/cooprudea/vea_credito.csv`.

### 12.1 Fórmula
`VEA = capital + intereses + otros saldos − aportes prorrateados − ahorro permanente`, con un tope mínimo de 0 por crédito.
- **Intereses:** no entran los causados y provisionados al 100 % por alivios (documento técnico, punto 17). Se detectan con `ModificacionesAlCredito = 5` y `DeterioroInteres ≥ SaldoIntereses`: 59 créditos.
- **Aportes:** el aporte total del deudor se reparte entre todos sus créditos según el saldo de capital. El campo `AportesSociales` del 9027 ya viene así (diferencia con el recálculo: ~0 %).
- **Tope:** si los aportes cubren el 100 % o más de la exposición, el VEA es 0 y el deterioro es 0 (punto 16). Pasa en 772 créditos.
- **Ahorro permanente:** parámetro por entidad; Cooprudea no tiene.

### 12.2 Condiciones para restar aportes
1. No registrar pérdidas del ejercicio (3510) ni acumuladas (3910) al corte del mes anterior.
2. Cuenta 3610 (decisión pendiente): dos escenarios.
3. En CAC, multiactivas con sección de ahorro y crédito y fondos plenos: la solvencia no debe estar respaldada en más del 80 % por capital mínimo no reducible (Anexo 1, numeral 5.1). **Supuesto actual: no supera el 80 %** (`dim_entidad.capital_minimo_no_reducible_supera_80 = No`). Hay que confirmarlo con Cooprudea.

### 12.3 Escenarios de la cuenta 3610 (31‑ago‑2022, millones de pesos)
| Escenario | Aportes se restan | VEA total |
|---|---|---|
| `3610_cuenta` (lectura literal) | No | 186.216 |
| `3610_no_cuenta` (lectura económica) | Sí | 160.403 |

Los aportes prorrateados suman 29.575; solo se restan 25.813, porque en 771 créditos los aportes superan la exposición y se topan en 0. El criterio queda en `dim_entidad.criterio_3610` (hoy `pendiente`).

---

## 13. PDI y pérdida esperada de Cooprudea al 31‑ago‑2022

Script: `scripts/perdida-esperada/calcular_pe.py`. Resultado por crédito: `datos/perdida-esperada/cooprudea/pe_credito.csv` (6.665 créditos con modelo de referencia; empleados, vivienda, comercial persona jurídica y microcrédito quedan por fuera).

### 13.1 Criterios de la PDI
- Garantía al 100 % de su valor: la parte del VEA cubierta (mínimo entre VEA y valor de la garantía) usa la PDI de su clase; el resto usa "sin garantía".
- Clases 1 (no idónea) y 15 (sin garantía) no traen valor en el 9027: toda la exposición va a esa clase. Una garantía idónea con valor 0 se trata como sin garantía.
- Días después del incumplimiento = mora − 90 (consumo), − 7 (una sola cuota) o − 120 (comercial). Si es ≤ 0 aplica la PDI inicial; al llegar a un tramo, la PDI de ese tramo (se usa "≥"; confirmar si la norma exige ">").
- Créditos al día con garantía no idónea o sin garantía usan `pdi_al_dia.csv`.
- Cada crédito usa su propia mora y su propia garantía. El 9027 de mayo de 2022 trae una sola garantía por crédito.

### 13.2 Resultados (millones de pesos)
| VEA | PE con `EA` aportes > 0 | PE todos activos | PE todos inactivos |
|---|---|---|---|
| `3610_cuenta` (VEA 130.985) | 3.047 | 3.001 | 3.855 |
| `3610_no_cuenta` (VEA 108.113) | 2.743 | 2.697 | 3.433 |

PDI ponderada por VEA: 45,7 % en ambos escenarios.

Por calificación final (escenario aportes > 0, `3610_cuenta`):

| Calificación | Créditos | VEA | PE | Deterioro de capital registrado por Cooprudea |
|---|---|---|---|---|
| A | 6.191 | 122.999 | 840 | 25 |
| B | 153 | 2.593 | 90 | 49 |
| C | 117 | 2.290 | 196 | 98 |
| D | 25 | 203 | 36 | 2 |
| E | 25 | 346 | 66 | 22 |
| Incumplimiento | 154 | 2.553 | 1.819 | 1.649 |

### 13.3 Lectura
- En incumplimiento la PE (1.819) y el deterioro registrado (1.649 de capital, más 622 de intereses en toda la cartera modelada) son del mismo orden: el modelo coincide con lo que Cooprudea provisiona sobre la cartera mala.
- La diferencia grande está en la cartera A: PE de 844 frente a 26 provisionados. Es el componente de pérdida esperada de la cartera sana, cercano al 0,7 % del VEA.
- El deterioro registrado incluye el deterioro individual de la norma anterior (porcentajes por categoría), no una PE; la comparación es referencial.

---

## 14. Maqueta del reporte

Carpeta `reportes/perdida-esperada/maqueta/`. `datos_maqueta.py` genera `data.json` (agregados y detalle por crédito) desde los CSV de Cooprudea; `index.html` lo lee; `empaquetar_maqueta.py` los une en `maqueta_unica.html`, un solo archivo que se abre sin conexión. Páginas: Resumen, Cartera, Calificación (Cooprudea, altura de mora, modelo y final), PI, VEA y PDI, PE vs deterioro, Decisiones (costo de que un asociado pase a inactivo), Sensibilidad, Detalle (ficha por crédito con VEA, PI y PDI paso a paso) y Notas. El histograma de % de provisión usa PE sobre el valor de la cartera del crédito (capital + intereses + otros saldos).
