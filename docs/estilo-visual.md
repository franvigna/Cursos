# Identidad visual

Minimalista, 2D, profesional. Lo que se reconoce no es una escena sino la calma: fondo grafito, mucho espacio, un
solo color de acento que marca lo que se mira y movimientos cortos. Todo color sale de `assets/ui/theme.ts`
(criterio C03: un capítulo no usa hex sueltos).

## Paleta

| Rol | Color | Uso |
|---|---|---|
| Fondo | `#111418` grafito | Todo el fondo, liso, sin texturas |
| Superficie | `#1A1F26` | Terminal, cajas de diagramas |
| Borde | `#2A313B` | Bordes de 1-2 px, separadores |
| Texto | `#E8E6E1` | Texto principal |
| Secundario | `#8A919C` | Salidas de terminal, rótulos, encabezado |
| Apagado | `#4A525E` | Lo inactivo, separadores de texto |
| **Acento** | `#F2B544` ámbar | **Lo que se mira ahora.** Un solo elemento por momento: el comando que se nombra, la flecha que se mueve, la palabra clave del subtítulo |
| Error | `#E5675C` | Solo errores reales: push rechazado, conflicto, `fatal:` |
| Correcto | `#5DBB8A` | Solo resultados correctos: commit creado, integrado, al día |

**Ramas** (en `GrafoCommits`): `main` en blanco cálido `#D9D6CF`; las demás, siempre en el mismo orden,
`#7FA7D9`, `#B58FD1` y `#6FC2C0`. Una rama conserva su color en todos los capítulos del curso.

## Tipografía

- **Inter** (600-700) para títulos, subtítulos y rótulos; 400 para texto secundario.
- **JetBrains Mono** para terminal, comandos y hashes.
- Tamaños por formato en `tipo` de `theme.ts`. No se inventan tamaños en un capítulo.

## Movimiento

- Entradas con fundido y desplazamiento corto (8-30 px) en 6-14 frames, con `Easing.out(cubic)`
  (`entrada`/`salida` de `assets/animacion.ts`). Nada de rebotes, resortes exagerados ni zoom.
- Los cortes entre escenas son un fundido al fondo de 12 frames (`Transicion`).
- Las líneas de los diagramas crecen (no aparecen de golpe); las etiquetas de rama se deslizan.
- Un cambio visible cada 4-6 s: un comando, una flecha, una ficha que se mueve. No hace falta más.

## Elementos fijos

- **Encabezado** arriba a la izquierda: curso en ámbar, capítulo en gris.
- **Línea de progreso** de 4 px arriba, en ámbar.
- **Subtítulos** abajo, centrados, Inter 600, palabras clave en ámbar.
- Sin logo, sin marcas de agua, sin música por defecto.

## Lo que no se hace

- Personajes, escenarios, 3D, texturas, degradés llamativos, sombras fuertes.
- Más de un acento a la vez, o el rojo y el verde como decoración.
- Texto que se mueve mientras se tiene que leer.
