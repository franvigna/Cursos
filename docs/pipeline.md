# Pipeline: del tema al MP4

```
Curso:     tema -> investigación (subagentes) -> temario + glosario -> OK del usuario
Capítulo:  verificacion.sh -> guion + storyboard -> revisión (3 revisores) -> [el usuario graba]
           -> transcribir + cortar -> animar sobre la voz -> validar -> stills (x2 formatos) -> render x2
```

## Fase 1 · Curso

1. **Tema y público.** Qué sabe ya el equipo y qué tiene que poder hacer al final.
2. **Investigación** (skill `investigar-tema`, `docs/investigacion.md`): notas con fuente primaria por bloque.
3. **Temario** en `curso.md`: capítulos en orden, una idea cada uno, con los comandos o conceptos de cada uno.
   **Glosario** con los términos fijos y **decisiones** del curso (configuraciones que se asumen, con fuente).
4. **OK del usuario** al temario antes de escribir guiones.

## Fase 2 · Capítulo, antes de grabar

1. `python scripts/nuevo_capitulo.py <curso> <NN-slug> "Título"`.
2. **Verificación:** `verificacion.sh` con cada comando que se va a ver, en el orden en que se ve, más la
   preparación que no se ve (`prep`). `npm run verificar -- <curso> <NN>` genera `verificacion.log` y
   `verificacion.json`.
3. **Guion** (skill `crear-guion`, `docs/guion-framework.md`): `guion.md` con storyboard por frase y
   `audio/guion-grabacion.md` solo con las frases.
4. **Revisión** (skill `revisar-capitulo`): exactitud técnica, pedagogía y consistencia, en `revision.md`.
5. Entregar al usuario el guion de grabación. Se puede producir por tandas (skill `produccion-en-tanda`).

## Fase 3 · Capítulo, después de grabar

1. **Audio** (`docs/audio.md`): transcribir, ubicar pausas, escribir `cortes.json`, cortar y verificar clips. Sale
   `audio/voz-NN.wav` por frase y `audio/voz-tiempos.json` con el segundo de cada palabra. Lo que dijo el usuario
   manda: si cambió el texto, se actualizan guion y subtítulos.
2. `python scripts/animar_capitulo.py <curso> <NN> "Curso"`: crea los archivos de animación y registra el capítulo.
3. **Tiempos.ts:** cuándo arranca cada escena (6 frames antes de su primer clip).
   **Subtitulos.ts:** desde la transcripción, no desde el guion. **Eventos.ts:** cada evento anclado a una palabra
   (`rel(ESC.escena, clip, palabra)`) y la lista `COMANDOS`.
4. **Escenas.tsx** con `Layout`, `Repos`, `GrafoCommits`, `Terminal`, `TituloCapitulo` y `TarjetaResumen`
   (`assets/CATALOGO.md`). La terminal solo usa `bloque(cmd, desde)` de `verificacion.json`.
5. `npm run validar -- <curso> <NN>`: 0 errores.
6. `npm run stills -- <curso> <NN>`: stills de desktop y mobile en los frames sugeridos. Revisar contra la skill
   `calidad-visual` y los criterios; `npm run criterios -- <curso> <NN> --plantilla`, marcar y `--firmar`.
7. `npm run render -- <curso> <NN>`: valida y renderiza `output/<curso>-<NN>-desktop.mp4` y `-mobile.mp4`.

## Formato de salida

MP4 H.264 (yuv420p), 30 fps, AAC. Desktop 1920x1080 y mobile 1080x1920, misma duración y mismo audio.
