# Guion · git 02 · Tu rama y tus commits

**Idea única:** trabajás solo en tu rama: guardás el cambio con commit y lo subís con push.
**Objetivo (lo que se dice en la apertura):** En este capítulo vas a guardar un cambio en tu rama y subirlo al remoto.
**Viene de:** 01 (repo clonado en `web`, `origin`, configuración hecha).
**Comandos que se muestran:** `git branch -r`, `git switch Develop-FV`, `git status`, `git add`, `git commit -m`,
`git push` (todos en verificacion.sh).
**Fuentes:**
- Ramas personales `Develop-XX`: convención del equipo (curso.md).
- Al clonar quedás en la rama por defecto (`main`): A (Pro Git 3.5 y GitHub "About the default branch": "the initial
  branch that Git checks out locally when someone clones the repository").
- `git branch -r` lista las ramas del remoto: A (git-clone, "visible using `git branch --remotes`").
- `git switch` con rama que existe solo en el remoto: E (`--guess`, default).
- Staging, `git add`, commit como foto con hash: A (Pro Git 2.2; git-add).
- `Your branch is ahead of ... by 1 commit` y push: log + B (push, tracking).
**Regla práctica:** antes de hacer un commit, la primera línea de `git status` te dice en qué rama estás; si no es la
tuya, `git switch Develop-FV`.
**Próximo capítulo:** Traer cambios.
**Duración estimada:** 189 palabras / 2,7 = ~70 s.

## Guion con storyboard

Prompt de la terminal: `web (main) $` hasta el switch; `web (Develop-FV) $` después.

| # | Fase | Voz | Qué se ve (diagrama · terminal) | Texto en pantalla |
|---|---|---|---|---|
| 1 | Objetivo | En este capítulo vas a guardar un cambio en tu rama y subirlo al remoto. | `TituloCapitulo`: "02 · Tu rama y tus commits". | Tu rama y tus commits |
| 2 | Concepto | En el equipo, cada uno trabaja en su rama personal. En el ejemplo, la tuya es Develop-FV. | `GrafoCommits`: `main` con un commit; punteros al mismo commit: `Develop-FV` (resaltada), `Develop-MP`, `integraciones`. | rama personal: Develop-<iniciales> |
| 3 | Demostración | git branch guion r lista las ramas del remoto. Ahí está la tuya. | Terminal: `git branch -r` (8 líneas); resaltada `origin/Develop-FV`. | — |
| 4 | Demostración | Al clonar quedaste en main, la rama por defecto. Tu trabajo no va ahí. | Prompt `web (main) $` resaltado. Grafo: marcador `HEAD` ("estás acá") sobre `main`. | HEAD = donde estás parado |
| 5 | Demostración | git switch Develop-FV te cambia a tu rama. Git la crea conectada a la del remoto. | Terminal: `git switch Develop-FV` → `Switched to a new branch 'Develop-FV'` / `branch 'Develop-FV' set up to track 'origin/Develop-FV'.` Prompt pasa a `web (Develop-FV) $`. Grafo: `HEAD` pasa a `Develop-FV`. | — |
| 6 | Demostración | Creás una página nueva. git status la muestra como untracked: Git todavía no la sigue. | `Repos` (sin remoto): ficha `contacto.html` en la carpeta de trabajo. Terminal: `git status` (tramo `Untracked files` + `contacto.html`). | untracked = Git no lo sigue |
| 7 | Demostración | git add la pasa al staging: lo que va a entrar en el próximo commit. | Terminal: `git add contacto.html`. `Repos`: la ficha viaja de carpeta de trabajo a staging, flecha `git add` ámbar. | staging |
| 8 | Demostración | git commit con un mensaje guarda una foto del proyecto. Ese código es su hash. | Terminal: `git commit -m "Agrega la página de contacto"` → `[Develop-FV 507da5d] ...`; resaltado `507da5d`. `Repos`: la ficha pasa al repo local. Grafo: `Develop-FV` avanza un commit. | 507da5d = hash |
| 9 | Demostración | git status avisa que estás un commit adelante: el cambio está solo en tu compu. | Terminal: `git status` → `Your branch is ahead of 'origin/Develop-FV' by 1 commit.` | ahead = adelante del remoto |
| 10 | Demostración | git push lo sube. Tu rama local y la del remoto quedan iguales. | Terminal: `git push` → `e5fa6aa..507da5d  Develop-FV -> Develop-FV`. `Repos`: aparece el remoto, flecha `git push` ámbar del repo local al remoto. | — |
| 11 | Regla práctica | Antes de hacer un commit, mirá git status. La primera línea te dice en qué rama estás. | Terminal: `git status` → `On branch Develop-FV` con borde ámbar en esa línea. | On branch Develop-FV |
| 12 | Regla práctica | Si no es la tuya, git switch Develop-FV. | Chip `git switch Develop-FV` (ya visto en la frase 5). | — |
| 13 | Resumen | Switch a tu rama, add, commit y push. | `TarjetaResumen`. | — |
| 14 | Resumen | Próximo capítulo: traer los cambios de un compañero. | Pie de la tarjeta. | Próximo: Traer cambios |

## Resumen en pantalla

| Comando | Qué hace (una línea) |
|---|---|
| `git switch Develop-FV` | Te pasa a tu rama (la crea conectada al remoto la primera vez) |
| `git status` | En qué rama estás y qué cambió |
| `git add <archivo>` | Pasa el cambio al staging |
| `git commit -m "..."` | Guarda una foto en tu repo local |
| `git push` | Sube tus commits a tu rama en el remoto |

## Notas

- **Supuesto a confirmar con el usuario:** que las ramas `Develop-XX` ya existen en el remoto cuando clonás (las crea
  el líder técnico). Si la rama se crea después del clone, `git switch Develop-FV` da
  `fatal: invalid reference: Develop-FV` hasta hacer `git fetch`. Si cada uno la crea, la frase 5 cambia a
  `git switch -c Develop-FV` y el primer push es `git push -u origin Develop-FV` (fuente: C, git-push `-u`); hay que
  reverificar.
- `git branch -r` muestra `main`, `integraciones`, `dev`, `test` y `prod`, como en el repo del equipo (a confirmar
  que el repo real tiene `main` y cuál es la rama por defecto).
- El `git status` de la frase 11 es el de la sección "Subir" del log (después del push).
- Las ramas protegidas se presentan en el capítulo 05, donde importan.

## Checklist

- [x] Una sola idea, y es la del título
- [x] Solo usa conceptos de capítulos anteriores o del glosario
- [x] Cada comando mostrado está en verificacion.sh y la salida que se ve es la del log
- [x] Cada afirmación tiene fuente en investigacion/
- [x] Se entiende sin sonido (subtítulos + diagrama + terminal)
- [x] Alrededor de 60 s (hasta 75 s no es problema)
- [x] Revisión de los tres revisores aplicada (revision.md)
