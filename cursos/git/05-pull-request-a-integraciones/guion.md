# Guion · git 05 · Pull request a integraciones

**Idea única:** tu trabajo entra a `integraciones` con un pull request: lo pedís vos, el líder técnico revisa y hace el merge.
**Objetivo (lo que se dice en la apertura):** En este capítulo vas a llevar tu trabajo a integraciones con un pull request.
**Viene de:** 02 (tu rama, push), 03 (`git pull origin <rama>`), 04 (resolver conflictos).
**Comandos que se muestran:** `git push`, `git status`, `git pull origin integraciones` (todos en verificacion.sh).
El pull request se muestra como pantalla esquemática, no como comando.
**Fuentes:**
- Rama protegida = no acepta push directo, se entra por pull request: D §5 y glosario. `integraciones` protegida:
  convención del equipo (curso.md).
- Botones y nombres: Compare & pull request, base/compare (GitHub); Create a pull request, source/target (Azure): D §3
  y §4.
- La base de un PR nuevo es la rama por defecto del repo: C ("the default branch in a repository is the base branch
  for new pull requests"). En Azure, igual: D §3.
- Aprobar no es hacer el merge (dos pasos): D ("Simplificaciones" y "Trampas").
- Fast-forward: C2 (git-merge FAST-FORWARD MERGE).
- Conflictos en un PR se resuelven en tu clon y se suben a tu rama: C ("More complex conflicts must be resolved in a
  local clone and pushed back to the pull request branch").
**Regla práctica:** antes de crear el pull request, fijate que la base diga `integraciones`.
**Próximo capítulo:** ninguno (cierre del curso).
**Duración estimada:** 202 palabras / 2,7 = ~75 s.

## Guion con storyboard

Prompt de la terminal: `web (Develop-FV) $`.

| # | Fase | Voz | Qué se ve (diagrama · terminal) | Texto en pantalla |
|---|---|---|---|---|
| 1 | Objetivo | En este capítulo vas a llevar tu trabajo a integraciones con un pull request. | `TituloCapitulo`: "05 · Pull request a integraciones". | Pull request a integraciones |
| 2 | Concepto | integraciones está protegida: no acepta push directo. Se entra con un pull request. | `GrafoCommits`: carriles `Develop-FV`, `Develop-MP` e `integraciones` (con candado). Flecha punteada de `Develop-FV` a `integraciones` con rótulo "PR". | rama protegida |
| 3 | Concepto | Un pull request es un pedido para llevar los commits de tu rama a integraciones, con revisión. | La flecha "PR" se completa; aparece un ícono de revisión sobre ella. | pedido + revisión |
| 4 | Demostración | Primero, tu rama arriba: git push. | Terminal: `git push` → `e5fa6aa..b55e18e  Develop-FV -> Develop-FV`. | — |
| 5 | Demostración | git status confirma que tu rama está al día con la del remoto. | Terminal: `git status` → `Your branch is up to date with 'origin/Develop-FV'.` | — |
| 6 | Demostración | En GitHub aparece el botón Compare and pull request. | Pantalla esquemática (componente nuevo, sin capturas ni logos): banner con botón "Compare & pull request". | Compare & pull request |
| 7 | Demostración | Base es el destino: la cambiás a integraciones. Compare es tu rama, Develop-FV. | Dos selectores: `base: main` cambia a `base: integraciones` ← `compare: Develop-FV`. | base ← compare |
| 8 | Demostración | En Azure DevOps aparece Create a pull request, y las ramas se llaman target y source. | Debajo, la misma fila con rótulos `target: integraciones` ← `source: Develop-FV` y botón "Create a pull request". | target ← source |
| 9 | Demostración | Ponés un título claro y creás el pull request. | Campo título "Agrega el formulario de contacto" y botón "Create pull request". | — |
| 10 | Demostración | El líder técnico lo revisa, lo aprueba y hace el merge. | Estado del PR: "Approve" → "Merge pull request" (en Azure, "Complete"). Grafo: commit de merge en `integraciones`; a la derecha, chips `dev → test → prod` con candado (sin voz). | revisa · aprueba · merge |
| 11 | Demostración | Hasta ese merge, tu trabajo no está en integraciones. | Resaltado el commit de merge en `integraciones`. | aprobar no es el merge |
| 12 | Demostración | Para tener lo que entró de todos: git pull origin integraciones. | Terminal: `git pull origin integraciones` → `Updating b55e18e..91c4a8e` / `Fast-forward` / `servicios.html | 1 +`. | — |
| 13 | Demostración | integraciones ya tenía todo lo tuyo, así que Git solo adelanta tu rama: fast-forward. | Grafo: el puntero `Develop-FV` se corre hasta el commit de `integraciones`, sin commit nuevo. | fast-forward = sin commit nuevo |
| 14 | Regla práctica | Antes de crear, fijate la base. Viene con la rama por defecto, y tiene que decir integraciones. | Vuelve el selector `base`, con borde ámbar en `integraciones`. | base: integraciones |
| 15 | Regla práctica | Si el pull request avisa conflictos, los resolvés en tu rama y hacés push. | Chips: `git pull origin integraciones` → resolver → `git push`; la flecha "PR" vuelve a verde. | — |
| 16 | Resumen | Clonar, tu rama, traer cambios, resolver conflictos y pull request: así trabajás en equipo sin pisarte. | `TarjetaResumen` del curso completo. | — |

## Resumen en pantalla

| Paso | Qué hace (una línea) |
|---|---|
| `git push` | Tu rama arriba antes del PR |
| Pull request | base `integraciones` ← compare `Develop-FV` (Azure: target ← source) |
| Revisión y merge | Los hace el líder técnico |
| `git pull origin integraciones` | Trae a tu rama lo que entró de todos |

## Notas

- No se muestra ningún error de push a una rama protegida (sin fuente para el texto de Azure; ver `fuentes.md`).
- Las pantallas de GitHub y Azure DevOps son **esquemáticas** (componente nuevo, por ejemplo `TarjetaPR`): botones y
  rótulos con los nombres de la documentación, sin capturas ni logos.
- El banner Compare & pull request (y Create a pull request en Azure) aparece después de subir la rama (D §3 y §4).
- El merge del líder en el sandbox se hace con `git merge --no-ff` (lo que hace el botón Merge pull request). Los
  mensajes de esos merges son del ejemplo (`Integra Develop-FV (pull request 2)`): el texto exacto que ponen GitHub o
  Azure no tiene fuente, por eso no se muestra `git log` en el video.
- **A confirmar con el usuario:** cuál es la rama por defecto del repo real (la que aparece como base al abrir un PR).
- Los pasajes a `dev`, `test` y `prod` no se explican (decisión 3 del curso): solo se ven como chips.
- **A revisar con el líder técnico:** en Azure, al hacer Complete hay una opción para borrar la rama de origen. Si
  queda marcada, borra `Develop-FV` del remoto.

## Checklist

- [x] Una sola idea, y es la del título
- [x] Solo usa conceptos de capítulos anteriores o del glosario
- [x] Cada comando mostrado está en verificacion.sh y la salida que se ve es la del log
- [x] Cada afirmación tiene fuente en investigacion/
- [x] Se entiende sin sonido (subtítulos + diagrama + terminal)
- [x] Alrededor de 60 s (hasta 75 s no es problema)
- [x] Revisión de los tres revisores aplicada (revision.md)
