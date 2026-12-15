# Fuentes del curso de Git y contradicciones resueltas

Notas completas, con cita por afirmación: `A-conceptos-y-ciclo-local.md`, `B-remotos-push-pull.md`,
`C-ramas-merge-conflictos-pr.md` (investigación del 2026-12-15, Git 2.53.0.windows.2).

## Fuentes primarias usadas

**Manual de Git** (https://git-scm.com/docs): git-clone, git-add, git-status, git-commit, git-diff, git-log, git-push,
git-pull, git-fetch, git-remote, git-branch, git-switch (2.23, 2.50, 2.51), git-checkout, git-merge, git-init (2.52),
git-restore, gitglossary, gitfaq, gitignore.

**Pro Git, 2.ª edición** (https://git-scm.com/book/en/v2 y /es/v2): 1.3 Qué es Git · 1.6 Configuración inicial ·
2.1 Obtener un repositorio · 2.2 Guardar cambios · 2.3 Historial · 2.4 Deshacer · 2.5 Remotos · 3.1-3.2 Ramas y
fusión · 3.4 Flujos de trabajo ramificados · 3.5 Ramas remotas.

**GitHub Docs** (https://docs.github.com): About GitHub and Git · About Git · About remote repositories · Cloning a
repository · Setting your commit email address · GitHub flow · About branches · About pull requests · Creating a pull
request · Keeping your pull request in sync with the base branch · Resolving a merge conflict on GitHub · About
protected branches.

**Notas de versión y código de Git** (https://github.com/git/git): RelNotes 2.0.0, 2.27.0, 2.29.0, 2.31.0, 2.33.1,
2.35.0; `builtin/push.c`, `builtin/pull.c`, `remote.c` y `transport.c` en v2.53.0 (textos exactos de los mensajes).

## Contradicciones y cómo se resolvieron

| Tema | Qué dicen las fuentes | Decisión para el curso |
|---|---|---|
| `git pull` con historias divergentes | Pro Git: pull = fetch + merge. Desde Git 2.33.1, sin configuración, **falla** ("Need to specify how to reconcile divergent branches"). El manual de git-pull se contradice sobre cuál es el default. Git for Windows trae `pull.rebase=false` a nivel sistema (eso último SIN FUENTE primaria). | **Configurar una vez `git config --global pull.rebase false`** (capítulo 02). Así todos los del equipo tienen el mismo comportamiento: pull = fetch + merge. La verificación usa esa configuración. |
| Rama por defecto | GitHub crea `main` en repos nuevos; `git init` sigue creando `master` hasta Git 3.0 salvo `init.defaultBranch`. Pro Git muestra `master`. | El curso usa `main` (los repos del equipo están en GitHub). No se muestra `git init`. |
| `git switch` | Experimental en 2.23; desde la 2.51 el manual ya no lo marca así. | Se usa `git switch` y `git switch -c`. Se menciona una vez que `git checkout -b` hace lo mismo. |
| Flujo con rama de integración | Pro Git 3.4: ramas largas (`develop`/`next`) que se fusionan a `master` cuando están estables. GitHub flow: una sola rama larga más ramas de tema con PR. Ninguna describe las tres ramas con PR. | Combinación explícita: `feature/*` → PR a la rama de integración → PR a `main`. Se presenta como **la convención del equipo**, no como "el" flujo de Git. |
| Botón "Merge pull request" | Usa `--no-ff`: siempre crea commit de merge, aunque se pudiera hacer fast-forward. | Se dice en el capítulo de PR para que el grafo no sorprenda. |
| Mensajes de push rechazado | Git 2.53 muestra `(fetch first)` o `(non-fast-forward)` según se haya hecho fetch; GitHub Docs muestra un texto más viejo y un comando dudoso (`git merge origin BRANCH`). | Se muestra la salida real de 2.53 del log. La solución es la misma: `git pull` y después `git push`. Nunca `--force`. |
| "Pull antes de empezar a trabajar" | No está como regla textual en las fuentes. "Pull antes de push" sí (mensaje de Git y Pro Git). | Se presenta como regla del equipo. |
| Marcadores de conflicto | Arriba de `=======` está HEAD (la rama en la que estás), abajo lo que entra. "Lo mío / lo del otro" es una simplificación que falla en rebase. | Se dice "arriba, lo de tu rama (HEAD); abajo, lo que estás trayendo". No se menciona rebase. |
