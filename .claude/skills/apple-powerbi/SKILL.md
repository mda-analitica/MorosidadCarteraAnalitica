---
name: apple-powerbi
description: Aplica el estilo Apple (Human Interface Guidelines) al diseño visual de informes de Power BI - tema JSON, fondos, rejilla, tarjetas, segmentadores, botones, tooltips y marcadores. Usar cuando se pida estilo Apple, HIG o Liquid Glass en un informe de Power BI o .pbip de este proyecto.
---

# Estilo Apple en Power BI

Esta guía traduce dos skills instaladas en el proyecto. No genera React, TypeScript ni Tailwind, y no instala paquetes de Node sin consultar.

| Skill | Para qué se usa aquí |
| --- | --- |
| `apple-design-skill` (dickwu, commit 1a49b22) | Principal: jerarquía, tipografía, color, espaciado, contraste y materiales |
| `apple-design` (emilkowalski, commit 82d613b) | Secundaria: respuesta al toque, estados, coherencia espacial y sobriedad |

Las dos se publican con el nombre `apple-design`. La principal se renombró para que una no borre a la otra. Las páginas de Apple (`apple-design-skill/references/hig/`) no se suben al repositorio, que es público, porque su texto no tiene licencia libre. Para recuperarlas en una copia nueva, desde la raíz del proyecto:

```bash
git clone --depth 1 https://github.com/dickwu/apple-design-skill tmp-hig
cp -r tmp-hig/references/hig .claude/skills/apple-design-skill/references/
rm -rf tmp-hig
```

## Antes de cambiar el informe

1. Leer de `apple-design-skill/references/`: `tokens.md` y, en `hig/`, `accessibility.md`, `layout.md`, `typography.md`, `color.md`, `charts.md`; sumar `segmented-controls.md`, `buttons.md` o `materials.md` si aplica.
2. Mostrar un boceto y esperar aprobación.
3. Una página por vez. Conservar CRLF, nombres de visuales, interacciones y grupos de sincronización.

## Traducción

| Principio | En Power BI |
| --- | --- |
| Tamaño mínimo 11 pt en iPhone | 10 pt. La página de 450 px se ve a 390 px en un teléfono: 9 pt queda en 10,4 px y 10 pt en 11,6 px |
| Zona táctil 44 × 44 pt, mínimo 28 × 28 | Botones y segmentadores de 51 px de alto; mínimo 33 px |
| Contraste 4,5:1 en texto | Calcularlo con los valores hexadecimales. En gráficos, 3:1 en las marcas |
| Un color, un significado | Verde azulado solo para lo que se toca. Mora y riesgo tienen cada uno su color en todas las páginas |
| SF Pro | Segoe UI. SF Pro no está en Power BI y su licencia no permite usarla así |
| Control segmentado | `advancedSlicerVisual`: pista gris, opción elegida blanca, segmentos iguales |
| Márgenes generosos | Rejilla: margen 16, separación 12, entre secciones 28, interior de tarjeta 16 |
| Radios concéntricos | Tarjeta 18, control interior 10, pastilla 22 |
| Liquid Glass | Solo en navegación y controles, nunca en tarjetas ni gráficos. Power BI no desenfoca el fondo: imitarlo con blanco semitransparente, borde claro y sombra suave |
| Respuesta al toque | Estados nativos del botón: predeterminado, al pasar, presionado, deshabilitado. En celular no existe "al pasar" |
| Entrar y salir por el mismo camino | "Volver" siempre en el mismo lugar; marcadores para abrir y cerrar paneles |
| Resortes, inercia, gestos | No existen de forma nativa: se omiten |

## Límites que hay que decir

- El tema JSON solo cambia lo que no tiene formato propio. Casi todos los visuales de este informe lo tienen, así que hay que quitar ese formato para que el tema mande.
- No hay barra flotante: con ajuste al ancho, todo se desplaza con la página.
- No hay transiciones entre páginas ni modo oscuro automático.
- La tarjeta clásica (`card`) solo centra. Para alinear a la izquierda usar `cardVisual`.
- Un visual HTML es de terceros. Consultar antes de agregarlo.
- Estos archivos no se pueden ver aquí en Power BI Desktop: decirlo siempre al entregar.
