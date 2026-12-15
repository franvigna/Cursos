# Guion · git 03 · Traer cambios

**Idea única:** `git pull` trae cambios del remoto y los integra en la rama en la que estás: la de un compañero con
`git pull origin <rama>`, la tuya con `git pull`.
**Objetivo (lo que se dice en la apertura):** En este capítulo vas a traer a tu rama los cambios de un compañero.
**Viene de:** 02 (tu rama `Develop-FV`, add, commit y push). Usa `pull.rebase false` del 01.
**Comandos que se muestran:** `git pull origin Develop-MP`, `git log --oneline -4`, `git push`, `git add`,
`git commit -m`, `git push` (rechazado), `git pull`, `git push` (después del pull) (todos en verificacion.sh).
**Fuentes:**
- `git pull` integra en la rama actual; `git pull origin next` = fetch + merge de `origin/next`: B (git-pull
  DESCRIPTION y EXAMPLES).
- El merge abre el editor con el mensaje ya escrito, antes de `Merge made by`: E (git-merge / git-pull `--edit`) y
  prueba local con un editor de prueba (revision.md).
- Push rechazado `(fetch first)`, solución pull + push: B y log.
- Nunca `--force`: B ("`git push --force` is a method reserved for a case where you do mean to lose history").
- Antes de un pull, commit de lo tuyo (tarjeta): C ("always commit or stash your changes before running `git merge`").
**Regla práctica:** si te rechazan el push, `git pull` y después `git push`. Nunca `--force`.
**Próximo capítulo:** Resolver un conflicto.
**Duración estimada:** 180 palabras / 2,7 = ~67 s.

## Guion con storyboard

Prompt de la terminal: `web (Develop-FV) $` todo el capítulo.

| # | Fase | Voz | Qué se ve (diagrama · terminal) | Texto en pantalla |
|---|---|---|---|---|
| 1 | Objetivo | En este capítulo vas a traer a tu rama los cambios de un compañero. | `TituloCapitulo`: "03 · Traer cambios". | Traer cambios |
| 2 | Concepto | Martina subió el pie de página a su rama, Develop-MP. Vos no lo tenés. | `GrafoCommits`: base `e5fa6aa`; `Develop-FV` con `507da5d` (contacto), `Develop-MP` con `27654a5` (pie), en carriles separados. | — |
| 3 | Concepto | git pull origin y una rama trae esa rama del remoto y la integra en la tuya. | `HEAD` resaltado en `Develop-FV`; flecha punteada de `Develop-MP` hacia `Develop-FV`. | integra en la rama donde estás |
| 4 | Demostración | Parado en Develop-FV: git pull origin Develop-MP. | Terminal: `git pull origin Develop-MP`, solo las 3 primeras líneas (`From https://github.com/equipo/web` / `* branch ...` / `e5fa6aa..27654a5 ...`). | — |
| 5 | Demostración | Se abre tu editor con el mensaje del merge ya escrito. Lo guardás y lo cerrás. | Recuadro de editor sobre la terminal: `Merge branch 'Develop-MP' of https://github.com/equipo/web into Develop-FV`. Se cierra. | tu editor: guardar y cerrar |
| 6 | Demostración | Git termina el merge. El pie de Martina ya está en tu rama. | Terminal: resto de la salida (`Merge made by the 'ort' strategy.` / `pie.html | 1 +` ...). Grafo: arista de `27654a5` a un commit nuevo `1a868ed` en `Develop-FV`; `Develop-FV` y `HEAD` avanzan. | merge |
| 7 | Demostración | En git log oneline: el commit de Martina, el tuyo, y arriba el merge que los junta. | Terminal: `git log --oneline -4` (4 líneas); resaltado `1a868ed Merge branch ...`. | — |
| 8 | Demostración | Con git push, tu rama en el remoto queda con todo. | Terminal: `git push` → `507da5d..1a868ed  Develop-FV -> Develop-FV`. | — |
| 9 | Regla práctica | Si te rechazan un push, es que en el remoto hay commits que vos no tenés. | Terminal: `git add pie.html`, `git commit -m "Agrega el año al pie"` y `git push` → `! [rejected] Develop-FV -> Develop-FV (fetch first)` en rojo (tramo hasta `hint: 'git pull' before pushing again.`). | rejected |
| 10 | Regla práctica | Hacés git pull, que trae lo nuevo de tu rama, y después git push. | Terminal: `git pull` (recuadro de editor un instante) → `Merge made by the 'ort' strategy.`; `git push` → `78cc30b..eaf6361`. | pull, después push |
| 11 | Regla práctica | Nunca uses git push force: pisás commits que están en el remoto. | Tarjeta (no terminal) con `git push --force` tachado en rojo. | nunca --force |
| 12 | Resumen | git pull origin y una rama, para traer la de un compañero. git pull, para la tuya. | `TarjetaResumen`. | — |
| 13 | Resumen | Próximo capítulo: resolver un conflicto, cuando dos cambios tocan la misma línea. | Pie de la tarjeta. | Próximo: Resolver un conflicto |

## Resumen en pantalla

| Comando | Qué hace (una línea) |
|---|---|
| `git pull origin Develop-MP` | Trae la rama de un compañero y hace merge en la tuya |
| `git pull` | Trae e integra lo nuevo de tu propia rama |
| `git log --oneline` | La historia, un commit por línea |
| push rechazado | `git pull` y después `git push`. Nunca `--force` |
| antes de un pull | Commit de lo tuyo |

## Notas

- La verificación acepta el mensaje del merge sin abrir el editor (`GIT_EDITOR=true`); en una terminal real el
  editor se abre entre las líneas `From ...` y `Merge made by ...` (probado con un editor de prueba). Por eso la
  salida del pull se muestra en dos tramos (`lineas`) con el recuadro del editor en el medio.
- **A confirmar con el usuario:** qué editor tiene configurado el equipo. Si es Vim (lo que suele dejar el instalador
  de Git for Windows, sin fuente), conviene configurar uno conocido en el capítulo 01
  (`git config --global core.editor "code --wait"`, Pro Git 1.6 "Your Editor") o explicar cómo salir.
- El rechazo se prepara con un segundo clon de la misma persona (`fvotra`); no se muestra ni se nombra la causa
  (la PC usa GitHub y la VDI Azure DevOps, así que "otra máquina" no aplica al equipo).
- `git push --force` no se ejecuta en la terminal: se muestra como tarjeta tachada (E08 no aplica porque no está en
  `COMANDOS`).

## Checklist

- [x] Una sola idea, y es la del título
- [x] Solo usa conceptos de capítulos anteriores o del glosario
- [x] Cada comando mostrado está en verificacion.sh y la salida que se ve es la del log
- [x] Cada afirmación tiene fuente en investigacion/
- [x] Se entiende sin sonido (subtítulos + diagrama + terminal)
- [x] Alrededor de 60 s (hasta 75 s no es problema)
- [x] Revisión de los tres revisores aplicada (revision.md)
