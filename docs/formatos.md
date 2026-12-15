# Formatos: desktop y mobile

Un capítulo = una voz, un guion, unas escenas. Se renderiza dos veces:

| Formato | Tamaño | Composición |
|---|---|---|
| desktop | 1920x1080 (16:9) | `<curso>-<NN>-desktop` |
| mobile | 1080x1920 (9:16) | `<curso>-<NN>-mobile` |

Los componentes saben en qué formato están con `useFormato()` (`assets/ui/formato.ts`) y se acomodan solos. Las
escenas **no ubican nada en píxeles**: usan `Layout` y las zonas de `ZONAS`.

## Zonas

| Zona | Desktop | Mobile |
|---|---|---|
| Encabezado | arriba a la izquierda (y 56) | arriba (y 110) |
| Principal | 1728x700 desde (96, 150) | 936x1260 desde (72, 220) |
| Slot `a` (diagrama) | izquierda, 860x700 | arriba, 936x600 |
| Slot `b` (terminal) | derecha, 824x700 | abajo, 936x620 |
| Subtítulos | banda inferior desde y 900 | desde y 1540 |

Con un solo slot, el contenido ocupa toda la zona principal.

## Reglas

- Los diagramas son SVG con viewBox: escalan dentro del slot. Se diseñan para leerse en el slot mobile.
- La terminal muestra 15 líneas en desktop y 14 en mobile; las viejas se van hacia arriba.
- En mobile, un comando de más de ~45 caracteres se parte en dos líneas: preferir comandos cortos o el prompt corto.
- Subtítulos de 4 a 9 palabras: en mobile entran en dos líneas.
- Todo still se revisa en los dos formatos (criterios C01 y C02).
