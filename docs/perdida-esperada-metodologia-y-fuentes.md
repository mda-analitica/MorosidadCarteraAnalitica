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

Sección añadida tras revisar los archivos individuales de Cooprudea (OneDrive `Documentos de trabajo/IndCartera`, `IndAportes`, `IndDepositos`). Los archivos traen documento de identidad de deudores: **no se versionan en el repo**; solo se conservan agregados y esquemas.

### 9.1 Decisiones de alcance
- El informe muestra **siempre el último corte disponible**. La historia se usa solo para calcular las variables de mora de la PI.
- Producto para **varias cooperativas**: todo parámetro propio de una cooperativa (homologación de cuentas, tipo de organización, libranza) va en tablas editables, no en el código.
- Último corte disponible de Cooprudea: **31‑ago‑2022**.

### 9.2 Meses necesarios (validado contra el Anexo 2, numerales 3.1–3.3)
Las variables de mora miran máximo **36 meses** (`SINMORA`, `MORA3660`), 24 (`MORA2430N`), 12 (`MORA1230`, `MORA1260`) y 3 (`MORA315`, `MORTRIM`).
- Para el corte ago‑2022 se necesitan **36 cortes mensuales de cartera: sep‑2019 a ago‑2022**. Los 36 están descargados y tienen las columnas requeridas.
- **No se necesitan** los cortes de 2017 a ago‑2019.
- De cada corte histórico solo se usa: `NIT` y `Morosidad` (mora máxima por deudor y mes). Solo el último corte usa el resto de columnas.
- Aportes y captaciones: solo el corte final, y solo si se usan (ver 9.4).
- La mora se mide al cierre de cada mes. La norma habla de "mora máxima en los últimos N meses"; con cortes mensuales se pierde la mora intra-mes (aproximación a documentar).
- Prueba con el corte ago‑2022 (4.272 deudores): `MORA1230`=126, `MORA1260`=169, `MORA2430N`=55, `MORA3660`=3, `SINMORA`=3.810, `MORA315`=221. 1.324 deudores no tienen 36 meses de historia (tratamiento de deudores nuevos: pendiente de definir, ver 9.6).

### 9.3 Diccionario del formato 9027 (instructivo D‑GEIN‑010 v12, sept‑2020)
Fuente: <https://www.supersolidaria.gov.co/sites/default/files/public/d-gein_010_instructivo_reporte_formulario_oficial_de_rendicion_de_cuentas-sicses_v12_septiembre_2020.pdf>, numeral 6.9. Catálogo de cuentas: <https://www.supersolidaria.gov.co/sites/default/files/public/sicses/catalogo.pdf>.

- **`CodigoContable` define modalidad, garantía, libranza y calificación contable.** 1404/1405 vivienda con/sin libranza; 1411/1412 consumo garantía admisible con/sin libranza; 1441/1442 consumo otras garantías con/sin libranza; 1461/1462 comercial admisible/otras; **1469 créditos a empleados**; sufijo 05 a 25 = categoría A a E. Esto permite derivar modalidad, libranza y empleados **sin tablas manuales** (corrige una lectura previa que ubicaba vivienda en 1411/1412).
- `Modalidad` (campo 29) es la modalidad del plan de amortización (1 anticipada, 2 vencida), **no** el tipo de crédito.
- `AportesSociales` (campo 22): **la norma exige el prorrateo por saldo entre los créditos del deudor**, por lo que `IndAportes` no es necesario para el cálculo de ninguna cooperativa. Verificado en Cooprudea: la suma por deudor coincide con el saldo del archivo de aportes en 3.861 de 4.057 deudores.
- `clasegarantia` (campo 45): 1 otras (no admisible), 2 hipotecaria, 3 prendaria, 4 aportes, 5 avales, 6 fiduciaria, 7 pignoración, 8 rentas nación, 9 otra admisible. **Cooprudea usa además 15 y 10, no documentados** en esta versión: el 15 (2.194 créditos, sin valor de garantía) y el 1 (4.134, sin valor de garantía) se comportan igual. Pendiente confirmar con la cooperativa.
- `TipoCuota`: 1 fija, 2 variable, 3 otra. `TARJCREDCUPROT`: 1 no, 2 cupo rotativo, 3 tarjeta. `Estadocredito`: 0 vigente, 1 cobro prejurídico, 2 cobro jurídico, 3 insolvente. `ModificacionesAlCredito`: 2 reestructurado, 3 novado, 4 ninguna. `TipoVivienda`: 1 nueva, 2 usada, 3 mejoramiento, 4 lote, 5 construcción.
- `destinocredito` en este archivo trae letras (O, L, G), no CIIU; no afecta la PE.

### 9.4 Variables de la PE y su fuente

| Variable del modelo | Fuente | Estado |
|---|---|---|
| Modalidad y libranza | `CodigoContable` (+ `NombrePatronal`) | Resuelto |
| Empleados (excluidos) | `CodigoContable` 1469 | Resuelto |
| Mora actual, historia 36 m | `Morosidad` + `NIT` en 36 cortes | Resuelto |
| `EA` asociado activo | Formato 9999 (no disponible) | **Aproximación**: `AportesSociales`>0. Documentar |
| `FE`, `VALCUOTA`, `FONDPLAZO` | No aplican a cooperativas de ahorro y crédito | n/a |
| VEA | `SaldoCapital` + `SaldoIntereses` + `OtrosSaldos` − `AportesSociales` (+ ahorro permanente si aplica) | Falta definir cuenta de ahorro permanente |
| PDI | `clasegarantia`, `Garantia`, `FechaAvaluo`, días de mora | Falta mapear 1, 15 y 10 |
| Reestructurados | `ModificacionesAlCredito`, `NumModificaciones` | Parcial |
| Calificación por evaluación | No existe | Se omite del máximo |
| Deterioro contable | `Deterioro`, `DeterioroInteres` | Para comparar PE vs registrado |

### 9.5 Cambios de layout entre versiones del archivo
El número de columnas varía entre cortes (47, 48, 55 y 56). Entre ene‑2017 y ago‑2022: `Provision`/`ProvisionInteres` pasan a `Deterioro`/`DeterioroInteres`; desaparecen `TasaIntereNominal`, `FechaReestructuracion`, `CategoriaReestr`, `T_MODIFICACION_CREDITO`; aparecen `ModificacionesAlCredito`, `TARJCREDCUPROT`, `ENTOTORGARANT`. Para los 36 cortes necesarios, **todas las columnas que usa el cálculo están presentes** (`NIT`, `NroCredito`, `Morosidad`, `SaldoCapital`, `CodigoContable`, `AportesSociales`, `Garantia`, `clasegarantia`). La carga debe leer por **nombre de columna**, nunca por posición.

### 9.6 Modelo semántico propuesto (multi‑cooperativa)

| Tabla | Tipo | Contenido |
|---|---|---|
| `dim_Entidad` | Dimensión | Cooperativa, tipo de organización, vigente desde |
| `dim_Corte` | Dimensión | Fechas de corte; marca del último corte |
| `dim_Deudor` | Dimensión | Id seudonimizado (hash con sal por entidad), no el documento |
| `dim_Cuenta` | Dimensión | `CodigoContable` → modalidad, libranza, garantía admisible, categoría, **empleado (sí/no)** |
| `dim_ClaseGarantia` | Dimensión | Código → tipo de garantía para PDI (editable por entidad) |
| `fct_Credito` | Hechos | Un registro por crédito en el último corte: saldos, aportes, garantía, mora, deterioro |
| `fct_MoraDeudor` | Hechos | Deudor × mes × mora máxima (36 meses); de aquí salen las variables de la PI |
| `dim_PI`, `dim_PDI`, `dim_Coeficientes` | Parámetros | Tablas de la norma, versionadas por circular |
| `calc_PE` | Cálculo | PI × VEA × PDI por crédito; en DAX o en la capa de carga |

La seudonimización se hace en la carga, antes de llegar a Power BI.

### 9.7 Pendientes
1. Confirmar con Cooprudea el significado de `clasegarantia` 15 y 10, y qué parte del saldo es ahorro permanente.
2. Definir el tratamiento de deudores con menos de 36 meses de historia (la norma no lo precisa en el texto revisado).
3. Validar el diccionario con la versión vigente del instructivo (el revisado es de sept‑2020; hay un instructivo de 2024 del nuevo cargador sin los códigos de garantía localizados).
4. `EA` real con el formato 9999 cuando haya un cliente de backtesting; formato 9083 para validar el cálculo.
