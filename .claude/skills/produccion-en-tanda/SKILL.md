---
name: produccion-en-tanda
description: Producción de varios capítulos de un curso en tandas - guiones y verificación juntos, una sola sesión de grabación, animación escalonada con un solo proceso pesado a la vez. Usar cuando hay que producir varios capítulos de un curso.
---

# Producción en tanda

Cada capítulo pasa por las mismas etapas de `CLAUDE.md`; los de una tanda (3 a 5 capítulos seguidos del temario) se
escalonan para no tener esperas vacías.

## Fase 1 · Sin voz (Claude, la tanda junta)

1. `nuevo_capitulo.py` para cada uno.
2. `verificacion.sh` de cada uno (se puede delegar un subagente por capítulo con brief completo; Claude vuelve a
   correr `npm run verificar` antes de usar la salida).
3. Guiones con `crear-guion`, en orden, en el hilo principal.
4. Revisión de la tanda entera con `revisar-capitulo` (los revisores ven la continuidad entre capítulos).
5. Un solo mensaje al usuario con todos los guiones de grabación, en orden, y dónde va cada audio.

## Fase 2 · Grabación (usuario, una sesión)

Mientras graba, Claude prepara lo que no depende de la voz: piezas nuevas de `assets/` (mirando el catálogo) y los
datos de los diagramas de cada capítulo.

## Fase 3 · Animación escalonada

| Paso | Capítulo A | Capítulo B | Capítulo C |
|---|---|---|---|
| 1 | Cortes, `animar_capitulo.py`, Tiempos, Subtitulos, Eventos, Escenas | Transcribir y cortar | |
| 2 | Stills y correcciones, validar | Escenas | Transcribir y cortar |
| 3 | **Render en segundo plano** | Stills y correcciones | Escenas |
| 4 | | **Render en segundo plano** | Stills y correcciones |
| 5 | | | **Render en segundo plano** |

- **Un solo proceso pesado a la vez** (render, stills y Whisper compiten por la CPU). Mientras renderiza, escribir
  código o guiones.
- El render va con `run_in_background`; no hacer polling.
- La calidad no se negocia por la tanda: validar con 0 errores y stills revisados en los dos formatos.

## Fase 4 · Cierre

Estado en `curso.md` y en `docs/pendientes.md`; avisar qué capítulos están listos con sus rutas. Lo que se repitió
entre capítulos se convierte en pieza o script (`docs/automatizacion.md`). Commit solo si el usuario lo pide.
