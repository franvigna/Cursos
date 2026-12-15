# Estructura de un capítulo

Un capítulo enseña **una idea** en alrededor de 60 s, a alguien del equipo que sabe programar. No compite por
atención en un feed: no hay gancho de scroll, "seguime" ni desafío para comentar. Lo que retiene es la claridad.

## Las 5 fases

| Tiempo | Fase | Qué pasa | Imagen |
|---|---|---|---|
| 0-5 s | **Objetivo** | "En este capítulo vas a..." Qué vas a poder hacer al terminar. | `TituloCapitulo` |
| 5-15 s | **Concepto** | La idea en una o dos frases, con el diagrama. | `Repos` o `GrafoCommits` |
| 15-45 s | **Demostración** | Los comandos, en orden, y qué cambia con cada uno. | `Terminal` + diagrama que cambia en vivo |
| 45-55 s | **Regla práctica** | El error típico o la regla del equipo, y qué hacer. | Diagrama con el error en rojo, o la línea de la terminal |
| 55-60 s | **Resumen** | Los comandos del capítulo y el próximo capítulo. | `TarjetaResumen` |

Lo que nunca se salta: el objetivo al principio, al menos un comando o diagrama que cambia mientras se habla, y el
resumen con los comandos al final.

## Reglas del texto hablado

- Rioplatense profesional: voseo ("clonás", "fijate", "tenés"), una idea por frase, frases de 6 a 14 palabras,
  escritas para decirse en voz alta.
- Sin muletillas de redes ("no te lo pierdas", "quedate hasta el final"), sin chistes, sin exageraciones.
- Términos técnicos en inglés y como están en el glosario del curso: "branch", "merge", "pull request". Los comandos
  se dicen como se escriben: "git pull origin main". Si un término no está en el glosario, se agrega primero.
- Los flags se escriben en la voz como se dicen: cortos con "guion" y la letra ("git remote guion v"), largos solo por
  el nombre ("git merge abort", "git log oneline"). La terminal los muestra como se tipean.
- Unas 2,7 palabras por segundo para estimar la duración. Escribir con margen; la grabación manda.
- Cada afirmación tiene fuente en `investigacion/`. Si es una convención del equipo (no de Git), decirlo así:
  "en el equipo hacemos...".

## Storyboard por frase

Cada frase tiene su imagen: qué cambia en el diagrama o qué se ejecuta en la terminal mientras se dice.

| # | Fase | Voz | Qué se ve | Texto en pantalla |
|---|---|---|---|---|
| 4 | Demostración | Con git add lo pasás al staging. | Terminal: `git add index.html`. Diagrama: la ficha `index.html` pasa de la carpeta de trabajo al staging, flecha `git add` en ámbar. | — |

Si una frase no dispara nada visible, se recorta o se le busca imagen.

## La terminal

- Muestra solo bloques de `verificacion.json`: comando tipeado y su salida real. Si la salida es larga, se muestra un
  tramo (`lineas: [desde, hasta]`), nunca se reescribe.
- Un comando por frase. Si una frase nombra dos (por ejemplo "git commit cierra el merge, y git push lo sube"), cada
  uno entra anclado a su propia palabra, nunca juntos.
- El orden de la terminal es el de la terminal real: si un comando abre algo en el medio (el editor del merge), la
  salida se parte en tramos (`lineas`) y lo que se abre va entre los tramos.
- Si el video vuelve a un estado anterior (por ejemplo, el conflicto para mostrar `git merge --abort`), se marca con
  una tarjeta y una terminal nueva: sin sonido no tiene que parecer un error.
- El prompt dice dónde se está parado: `web (main) $` cuando importa la rama.

## Conexión entre capítulos

- El objetivo de un capítulo puede apoyarse en el anterior ("ya sabés hacer commit; ahora...").
- El resumen cierra con "Próximo capítulo: ..." (una línea).
- Nunca se anticipa un tema posterior para explicar el actual. Si hace falta, el temario está mal ordenado.

## Guion de grabación

`audio/guion-grabacion.md` tiene solo las frases a grabar, numeradas, con duración orientativa, agrupadas por
bloque. Sin fases ni storyboard: al grabar no suman.
