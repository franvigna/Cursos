# Guion · git 04 · Resolver un conflicto

**Idea única:** cuando dos cambios tocan las mismas líneas, Git no elige: editás el archivo, `git add` y `git commit`.
**Objetivo (lo que se dice en la apertura):** En este capítulo vas a resolver un conflicto sin perder el trabajo de nadie.
**Viene de:** 03 (`git pull origin Develop-MP` hace merge en tu rama; `git push`).
**Comandos que se muestran:** `git pull origin Develop-MP` (con conflicto), `git status`, `cat index.html`,
`git add index.html`, `git commit -m`, `git push`, `git merge --abort` (todos en verificacion.sh).
**Fuentes:**
- Conflicto, `CONFLICT (content)`, `both modified`: C (Pro Git 3.2; git-status) y log.
- Marcadores: arriba de `=======` lo de tu rama (HEAD), abajo lo que entra: E (git-merge "HOW CONFLICTS ARE
  PRESENTED") y `fuentes.md` (contradicción "Marcadores de conflicto").
- `git add` marca el archivo como resuelto: A (git-add: "marking merge-conflicted files as resolved").
- `git merge --abort` cancela el merge y trata de volver al estado anterior: E (git-merge DESCRIPTION); con cambios
  sin commitear puede no recuperarlos: C ("Cómo abortar"). `git status` lo sugiere (log).
- Antes de un pull, commit de lo tuyo (tarjeta): C ("always commit or stash your changes before running `git merge`").
**Regla práctica:** si no sabés qué dejar, `git merge --abort`, lo hablás con tu compañero y repetís el pull.
**Próximo capítulo:** Pull request a integraciones.
**Duración estimada:** 199 palabras / 2,7 = ~74 s.

## Guion con storyboard

Prompt de la terminal: `web (Develop-FV) $`; durante el conflicto, `web (Develop-FV|MERGING) $` (verificado con el
`git-prompt.sh` de Git for Windows).

| # | Fase | Voz | Qué se ve (diagrama · terminal) | Texto en pantalla |
|---|---|---|---|---|
| 1 | Objetivo | En este capítulo vas a resolver un conflicto sin perder el trabajo de nadie. | `TituloCapitulo`: "04 · Resolver un conflicto". | Resolver un conflicto |
| 2 | Concepto | Vos y Martina cambiaron la misma línea, el título de index.html, cada uno en su rama. | `GrafoCommits`: `Develop-FV` "Cambia el título a Inicio", `Develop-MP` "Cambia el título a Bienvenidos". Debajo, las dos versiones de la línea `<h1>` lado a lado. | misma línea |
| 3 | Concepto | Git no puede elegir cuál queda. Eso es un conflicto, y lo decidís vos. | Las dos líneas `<h1>` se marcan en rojo apagado. | conflicto |
| 4 | Demostración | git pull origin Develop-MP. Git avisa que hay un conflicto en index.html. | Terminal: `git pull origin Develop-MP` → `CONFLICT (content): Merge conflict in index.html` / `Automatic merge failed; ...` (rojo por diseño). Prompt pasa a `web (Develop-FV|MERGING) $`. | — |
| 5 | Demostración | El merge quedó a medias. git status lo confirma: both modified. | Terminal: `git status` (tramo `You have unmerged paths.` ... `both modified:   index.html`). | both modified = los dos lo cambiaron |
| 6 | Demostración | Mirás el archivo: Git marcó las dos versiones. | Terminal: `cat index.html` con los marcadores; `<<<<<<< HEAD`, `=======`, `>>>>>>> f1ac463...` en ámbar. | — |
| 7 | Demostración | Arriba, donde dice HEAD, lo de tu rama. Abajo de los iguales, lo que estás trayendo. | Resaltado arriba: "tu rama (HEAD)"; abajo: "lo que traés (Develop-MP)". | arriba: HEAD · abajo: lo que traés |
| 8 | Demostración | En tu editor dejás lo que tiene que quedar: una versión, la otra o las dos combinadas. | Recuadro de editor con el archivo: se tacha el bloque de HEAD. | puede ser una mezcla |
| 9 | Demostración | Y borrás las tres líneas de marcadores. | Recuadro: se tachan `<<<<<<<`, `=======`, `>>>>>>>`. Terminal: `cat index.html` (segunda vez) → `<h1>Bienvenidos al equipo</h1>` / `<p>Sitio del equipo.</p>`. | sin marcadores |
| 10 | Demostración | git add index.html le avisa a Git que el conflicto está resuelto. | Terminal: `git add index.html`. | resuelto |
| 11 | Demostración | git commit cierra el merge, y git push lo sube a tu rama. | Terminal: `git commit -m "Resuelve conflicto con Develop-MP"` → `[Develop-FV f2acf8d] ...`; `git push` → `c8b6e9e..f2acf8d`. Grafo: commit de merge que une los dos carriles. | — |
| 12 | Regla práctica | Si en el momento del conflicto no sabés qué dejar, no adivines. | Tarjeta "Si no sabés qué dejar…"; terminal nueva con el conflicto otra vez (bloque del segundo `git pull origin Develop-MP`), prompt `(Develop-FV|MERGING)`. | no adivines |
| 13 | Regla práctica | git merge abort cancela el merge y deja tu rama como estaba antes. | Terminal: `git merge --abort` y `git status` → `nothing to commit, working tree clean`. | git merge --abort |
| 14 | Regla práctica | Lo hablás con tu compañero y repetís el pull. | Chip `git pull origin Develop-MP`. | — |
| 15 | Resumen | Editás, sacás los marcadores, add, commit y push. Y si dudás, git merge abort. | `TarjetaResumen`. | — |
| 16 | Resumen | Próximo capítulo: llevar tu trabajo a integraciones con un pull request. | Pie de la tarjeta. | Próximo: Pull request a integraciones |

## Resumen en pantalla

| Comando | Qué hace (una línea) |
|---|---|
| `git status` | Muestra qué archivos tienen conflicto |
| editar el archivo | Dejar lo que va y borrar `<<<<<<<`, `=======`, `>>>>>>>` |
| `git add <archivo>` | Marca el conflicto como resuelto |
| `git commit -m "..."` · `git push` | Cierra el merge y lo sube |
| `git merge --abort` | Cancela el merge |
| antes de un pull | Commit de lo tuyo (así el abort no pierde nada) |

## Notas

- En el log, `git merge --abort` va antes de la resolución. En el video la resolución va primero y el abort en la
  regla práctica, en una terminal nueva que vuelve a mostrar el conflicto (después del push no hay merge para
  abortar: `fatal: There is no merge to abort`). La salida de los dos `git pull origin Develop-MP` es idéntica.
- El marcador de abajo muestra el hash completo del commit que entra (`>>>>>>> f1ac4639...`), no el nombre de la
  rama: por eso la voz dice "lo que estás trayendo" y el rótulo en pantalla lo nombra.
- El rojo de `CONFLICT` es del diseño del video (`tonoDe`), no un color que ponga Git.
- En el editor (VS Code) aparecen botones para elegir versión; no se muestran (no hay fuente y depende del editor).

## Checklist

- [x] Una sola idea, y es la del título
- [x] Solo usa conceptos de capítulos anteriores o del glosario
- [x] Cada comando mostrado está en verificacion.sh y la salida que se ve es la del log
- [x] Cada afirmación tiene fuente en investigacion/
- [x] Se entiende sin sonido (subtítulos + diagrama + terminal)
- [x] Alrededor de 60 s (hasta 75 s no es problema)
- [x] Revisión de los tres revisores aplicada (revision.md)
