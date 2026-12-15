# Cursos · orquestador del proyecto

Este repo produce **cursos cortos de programación por capítulos de ~1 minuto**, para capacitación interna de
equipos. Cada curso (Git, Docker, testing...) es una serie de capítulos; cada capítulo explica **una sola idea**
con un diagrama, una terminal con comandos reales y la voz del autor. Cada capítulo se renderiza en **dos formatos**
con la misma voz y las mismas escenas: desktop (1920x1080) y mobile (1080x1920).

Este archivo es lo primero que lee Claude Code. Orquesta el proceso completo, del tema al MP4.

**Origen:** la lógica (voz primero, guion con storyboard, verificación, validador, criterios de calidad, skills)
viene del repo `videosProgramacion`. La identidad es nueva: minimalista, 2D, profesional. No se usan personajes,
escenarios 3D ni recursos de retención de redes.

## Reglas que no se negocian

1. **Todo comando que se muestra corrió de verdad.** Cada capítulo tiene `verificacion.sh`, que corre los comandos en
   un sandbox (con "GitHub" simulado por un repo bare local) y guarda la salida real. La terminal del video muestra esa
   salida (`assets/verificacion.ts`), nunca una escrita a mano. El validador (E08) lo exige.
2. **Toda afirmación tiene fuente primaria** (documentación oficial). La investigación se guarda en
   `cursos/<curso>/investigacion/`, con URL y cita. Lo que no tiene fuente no entra al guion.
3. **Una idea por capítulo, en el orden del temario.** Un capítulo usa solo lo que se vio antes o lo que está en el
   glosario de `curso.md`. Si necesita dos ideas, son dos capítulos.
4. **Se muestra, no se explica de memoria.** Cada frase del guion tiene su imagen: el diagrama cambia o la terminal
   ejecuta algo mientras se dice.
5. **Alrededor de 60 s.** Hasta 75 s no es problema; no se acelera la voz ni se recorta contenido solo por el reloj.
6. **Voz primero.** Claude entrega guion y guion de grabación; el usuario lo reescribe a su forma de hablar y lo graba.
   Recién ahí se anima, con cada evento anclado a una palabra de la grabación. No hay voz sintética.
7. **Tono rioplatense profesional.** Voseo ("clonás", "fijate"), frases cortas, sin jerga ni chistes, sin "seguime"
   ni desafíos para comentar. Los términos técnicos van en inglés (branch, merge, pull request) y se nombran siempre
   igual (glosario del curso).

## Cómo está organizado

```
CLAUDE.md                  este archivo
docs/
  pipeline.md              el proceso completo, paso a paso
  investigacion.md         investigación con fuentes y verificación de comandos
  guion-framework.md       estructura de un capítulo (objetivo, concepto, demo, regla, resumen)
  estilo-visual.md         identidad visual: paleta, tipografía, movimiento
  formatos.md              desktop y mobile: zonas y layout
  audio.md                 grabar, transcribir, cortar
  validacion.md            errores que revisa el validador (E01...)
  criterios-calidad.md     criterios de aceptación (C01...) que salen de fallas marcadas por el usuario
  automatizacion.md        qué está automatizado y qué falta
  pendientes.md            dónde quedamos: leer al empezar una sesión
.claude/skills/            investigar-tema · crear-guion · revisar-capitulo · calidad-visual · produccion-en-tanda
assets/                    componentes reutilizables (leer assets/CATALOGO.md primero)
scripts/                   andamiaje, verificación, audio, validador, render
cursos/
  registro.ts              capítulos que se pueden renderizar
  _template-curso/         plantilla de curso.md
  _template-capitulo/      previo/ (antes de grabar) y animacion/ (después)
  _demo/01-demo/           capítulo de prueba de la base
  <curso>/                 curso.md, investigacion/, NN-slug/
```

## Flujo de un curso nuevo

1. El usuario trae el tema y el público. **El temario lo aprueba el usuario**; Claude propone.
2. `python scripts/nuevo_curso.py <curso> "Nombre"`.
3. **Investigación** con la skill `investigar-tema`: subagentes en paralelo, solo fuentes primarias, notas en
   `investigacion/`. Claude contrasta y arma `fuentes.md`, el glosario y las decisiones del curso.
4. **Temario** en `curso.md`: una idea por capítulo, en orden. Se muestra al usuario y se espera su OK.

## Flujo de un capítulo

1. `python scripts/nuevo_capitulo.py <curso> <NN-slug> "Título"` (solo lo previo a grabar).
2. **Verificación:** escribir `verificacion.sh` y correr `npm run verificar -- <curso> <NN>`. El log y el json quedan
   en la carpeta del capítulo.
3. **Guion** con la skill `crear-guion`: `guion.md` (storyboard por frase) y `audio/guion-grabacion.md`.
4. **Revisión** con la skill `revisar-capitulo`: tres revisores independientes (técnica, pedagogía, consistencia).
   Se aplica o descarta cada hallazgo con su motivo en `revision.md`.
5. **El usuario reescribe y graba.** Copia el audio a `audio/` del capítulo.
6. **Transcribir y cortar** (`docs/audio.md`): `transcribir.py`, `pausas.py`, `cortes.json`,
   `cortar_voz_grabada.py`, `verificar_clips.py`.
7. **Animar:** `python scripts/animar_capitulo.py <curso> <NN> "Curso"` crea Tiempos, Subtitulos, Eventos, Escenas y
   Capitulo y lo registra. Armar las escenas con `assets/` (skill `calidad-visual`), con los eventos anclados a palabras.
8. **Validar y revisar:** `npm run validar -- <curso> <NN>` (0 errores), `npm run stills -- <curso> <NN>`
   (desktop y mobile), revisar contra los criterios, `npm run criterios -- <curso> <NN> --firmar`.
9. **Render:** `npm run render -- <curso> <NN>` (valida antes y renderiza los dos formatos en `output/`).

## Norma: proyecto iterativo

- **Lo mecánico va en código, lo creativo en la IA.** Scripts, plantillas y componentes para lo repetible y
  verificable; la IA para el temario, el guion y la imagen que explica la idea.
- **Antes de construir, mirar `assets/CATALOGO.md`.** Reutilizar y parametrizar antes que crear. Lo específico de un
  capítulo vive en su carpeta; se promueve a `assets/` recién cuando otro capítulo lo necesita, y se anota en el
  catálogo en el mismo momento.
- **Cada falla que marca el usuario se vuelve un criterio** (`docs/criterios-calidad.md`) o una regla del validador
  (`docs/validacion.md`) en la misma sesión.
- Registrar lo automatizado y lo pendiente en `docs/automatizacion.md`; el estado, en `docs/pendientes.md`.
- Leer archivos solo cuando haga falta; preferir un script que imprima un resumen.

## Orquestación de subagentes

- **Investigación:** un subagente por bloque del temario, en paralelo, con brief completo (tema, preguntas, fuentes
  permitidas, archivo de salida). Claude lee y contrasta las notas; no copia conclusiones sin mirar la fuente.
- **Verificación:** se puede delegar un `verificacion.sh` por capítulo, pero Claude lo vuelve a correr antes de usar
  su salida.
- **Guion:** lo escribe Claude en el hilo principal (necesita el contexto del curso entero).
- **Revisión:** tres revisores independientes por capítulo o por tanda. Reciben el guion, el log y las fuentes, no las
  conclusiones de Claude. Sus hallazgos se verifican antes de aplicarlos.

## Commits

Solo cuando el usuario lo pide. Sin líneas `Co-Authored-By` ni otra atribución a Claude en commits ni PRs (misma
regla que en `videosProgramacion`).

## Antes de escribir un guion, SIEMPRE leer

- `cursos/<curso>/curso.md` (temario, glosario, decisiones)
- `docs/guion-framework.md`
- las notas de `investigacion/` del tema

## Antes de tocar animación, SIEMPRE leer

- `assets/CATALOGO.md`
- `docs/estilo-visual.md` y `docs/formatos.md`
- `docs/criterios-calidad.md`
