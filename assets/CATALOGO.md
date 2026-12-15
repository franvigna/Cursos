# Catálogo de componentes

Inventario de todo lo reutilizable. **Consultar antes de construir algo.** Se actualiza en el mismo momento en que se
crea o se cambia un componente. Estilo en `docs/estilo-visual.md`; zonas en `docs/formatos.md`.

## Estructura del capítulo

- `CapituloBase` (`assets/CapituloBase.tsx`): marco, escenas en `Sequence` con fundido en cada corte, voz, subtítulos
  y SFX. Props: `curso`, `capitulo`, `carpeta`, `escenas[{id, desde, dur, el}]`, `caps`, `linea{CLIP, fr, finClip}`,
  `duracion`, `encabezadoDesde`, `sfx[{nombre, en, volumen}]`.
- `Marco` (`ui/Marco.tsx`): fondo, encabezado (curso / capítulo) desde `encabezadoDesde` y línea de progreso.
- `Layout` (`ui/Layout.tsx`): slots `a` (diagrama) y `b` (terminal). Desktop lado a lado; mobile apilados; con un
  solo slot ocupa toda la zona principal.
- `Transicion` (`ui/Transicion.tsx`): fundido al fondo, centrado en el corte.

## Texto y terminal

- `TituloCapitulo` (`ui/TituloCapitulo.tsx`): `curso`, `numero`, `titulo`, `objetivo`, `objetivoDesde`.
- `TarjetaResumen` (`ui/TarjetaResumen.tsx`): `items[{cmd, desc, desde}]`, `proximo{texto, desde}`, `titulo`.
- `Terminal` (`ui/Terminal.tsx`): `lineas` (`{cmd, desde}` se tipea; `{texto, desde, tono}` aparece), `prompt`,
  `titulo`, `velocidad`, `maxLineas`. `duracionTipeo(cmd)`.
- `crearSalidas(verif)` (`verificacion.ts`): `paso(cmd, n)` y `bloque(cmd, desde, {n, lineas, pausa, sinSalida})`,
  que arma las líneas de la `Terminal` con la salida real. Colorea en rojo `error:`, `fatal:`, `CONFLICT`, `! [rejected]`.
- `SubtitulosVoz`, `Cap` (`ui/SubtitulosVoz.tsx`): subtítulos anclados a palabras; `hl` resalta en ámbar.

## Diagramas

- `Repos` (`diagramas/Repos.tsx`): carpeta de trabajo, staging, repositorio local (dentro de "Tu computadora") y
  remoto. Props: `visibles`, `nombres`, `flechas[{de, a, texto, desde, hasta, tono}]` (si hay ida y vuelta se separan
  solas), `fichas[{caja, texto, desde, hasta, tono}]`, `foco[{caja, desde, hasta}]`. El viewBox se ajusta a lo visible.
- `GrafoCommits` (`diagramas/GrafoCommits.tsx`): `ramas[{nombre, carril, color}]`, `commits[{id, rama, padres,
  desde, texto, tono}]` (columna = orden en el arreglo), `punteros[{rama, pasos[{f, commit}]}]` (para fast-forward
  u `origin/main`), `head[{f, rama}]`, `foco[{commit, desde, hasta}]`. Etiquetas en el mismo commit se apilan.

## Utilidades

- `crearLinea` (`tiempos.ts`): línea de tiempo desde `voz-tiempos.json`; `fr`, `rel`, `finClip`, `seg`.
- `entrada`, `salida`, `mover`, `pasoActual` (`animacion.ts`).
- `colors`, `ramas`, `tipo` (`ui/theme.ts`); `sans`, `mono` (`ui/fonts.ts`); `useFormato`, `ZONAS`, `FORMATOS`
  (`ui/formato.ts`).
- `Voz`, `Sfx` (`audio/Sonido.tsx`). SFX disponibles: `tecla`, `click`, `paso`.
