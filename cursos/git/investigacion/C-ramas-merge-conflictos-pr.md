# Bloque C: ramas, integración, conflictos y pull requests

Investigación hecha el 2026-12-15. Todas las páginas se leyeron con WebFetch en esa fecha.

- **Versión de Git:** la máquina del curso tiene `git version 2.53.0.windows.2`. Las páginas de git-scm.com/docs muestran la última versión del manual. Los manuales que se usan acá no cambiaron en nada relevante para este bloque desde la 2.53, salvo la excepción de `git switch` que se explica en C1.
- **Verificación local:** algunas salidas de consola se reprodujeron en Git 2.53 en un repo de prueba. Esas aparecen marcadas como **[verificado local 2.53]**. No son una fuente primaria, solo confirman lo que dicen las fuentes.

---

## C1. Qué es una rama, qué es HEAD, crear, cambiar y publicar

### Rama = puntero móvil a un commit
- Una rama es solo un puntero que se mueve. Cada commit nuevo hace avanzar la rama en la que estás.
  - Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-%C2%BFQu%C3%A9-es-una-rama%3F (3.1)
  - Cita: *"Una rama Git es simplemente un apuntador móvil apuntando a una de esas confirmaciones."* … *"En cada confirmación de cambios que realicemos, la rama irá avanzando automáticamente."*
- `master` no tiene nada de especial. Es solo el nombre que pone `git init` por defecto.
  - Fuente: la misma 3.1. Cita: *"La rama “master” en Git, no es una rama especial. Es como cualquier otra rama."*
  - **[verificado local 2.53]** `git init` muestra este aviso: *"Using 'master' as the name for the initial branch. This default branch name will change to "main" in Git 3.0."*
  - Que GitHub use `main` por defecto en los repos nuevos: **SIN FUENTE**. Las páginas de docs.github.com que revisé solo dicen que ese nombre se puede configurar.

### HEAD
- HEAD es el puntero a la rama local en la que estás parado.
  - Fuente: 3.1. Cita: *"En Git, es simplemente el apuntador a la rama local en la que tú estés en ese momento"*.
- Cambiar de rama mueve HEAD y deja los archivos de trabajo como están en esa rama.
  - Fuente: 3.1. Cita: *"Mueve el apuntador HEAD de nuevo a la rama `master`, y revierte los archivos de tu directorio de trabajo"*.

### `git branch`: listar y crear sin cambiarte de rama
- Sin argumentos, lista las ramas y marca la actual con `*`.
  - Fuente: https://git-scm.com/docs/git-branch (DESCRIPTION). Cita: *"the current branch will be highlighted in green and marked with an asterisk."*
- `git branch <nombre>` crea la rama, pero te deja donde estabas.
  - Fuente: git-branch (DESCRIPTION). Cita: *"Note that this will create the new branch, but it will not switch the working tree to it; use `git switch <new-branch>` to switch to the new branch."*
- `git branch -d <rama>` borra una rama que ya está fusionada. `-D` la borra a la fuerza.
  - Fuente: git-branch (OPTIONS). Cita: *"The branch must be fully merged in its upstream branch, or in HEAD if no upstream was set"*. Y `-D` es *"Shortcut for --delete --force."*

### `git switch` y `git switch -c`
- `git switch <rama>` te cambia de rama y actualiza los archivos y el índice.
  - Fuente: https://git-scm.com/docs/git-switch (DESCRIPTION). Cita: *"Switch to a specified branch. The working tree and the index are updated to match the branch. All new commits will be added to the tip of this branch."*
- `git switch -c <nueva>` crea la rama y te cambia a ella en un solo paso.
  - Fuente: git-switch (OPTIONS, `-c`). Cita: *"Create a new branch named <new-branch> starting at <start-point> before switching to the branch. This is the transactional equivalent of `git branch <new-branch>` + `git switch <new-branch>`"*.
- `git switch -` vuelve a la rama anterior.
  - Fuente: git-switch (EXAMPLES / OPTIONS). Cita: *"You may also specify `-` which is synonymous to `@{-1}`."*
- **Ya no es experimental:** el manual 2.50.0 decía *"THIS COMMAND IS EXPERIMENTAL. THE BEHAVIOR MAY CHANGE."* (https://git-scm.com/docs/git-switch/2.50.0). Desde la 2.51.0 ese texto ya no está (https://git-scm.com/docs/git-switch/2.51.0), así que en la 2.53 tampoco.

### `git checkout -b`: también es válido
- `git checkout -b <nueva>` crea la rama y la saca (checkout), igual que `switch -c`.
  - Fuente: https://git-scm.com/docs/git-checkout (DESCRIPTION). Cita: *"Create a new branch named <new-branch>, start it at <start-point> (defaults to the current commit), and check out the new branch."*
  - El propio manual pone los dos comandos como equivalentes. Cita del ejemplo DETACHED HEAD: *"$ git checkout -b foo  # or "git switch -c foo""*.
- Pro Git (es/v2) todavía usa `git checkout` para cambiar de rama.
  - Fuente: 3.1. Cita: *"Para saltar de una rama a otra, tienes que utilizar el comando `git checkout`."*
  - Esto no contradice al manual. El libro es anterior a la existencia de `git switch`.

### Publicar una rama nueva: `git push -u origin <rama>`
- Las ramas no se suben solas: hay que hacer push de cada una.
  - Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas (3.5). Cita: *"Tus ramas locales no se sincronizan automáticamente con los remotos en los que escribes, sino que tienes que enviar (push) expresamente las ramas que desees compartir."* El ejemplo es `git push origin serverfix`.
- `-u` / `--set-upstream` deja configurado el seguimiento. Después de eso alcanza con `git pull` o `git push` sin argumentos.
  - Fuente: https://git-scm.com/docs/git-push (OPTIONS `-u`). Cita: *"For every branch that is up to date or successfully pushed, add upstream (tracking) reference, used by argument-less git-pull[1] and other commands."*
  - **[verificado local 2.53]** La salida es `* [new branch] feature/y -> feature/y` y después `branch 'feature/y' set up to track 'origin/feature/y'.`
- Pro Git 3.5 no muestra `git push -u`. El libro configura el seguimiento con `git branch -u origin/serverfix` y con `git checkout --track`.
- Todo lo que hacés con ramas pasa solo en tu repo local hasta que hacés push.
  - Fuente: https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows (3.4). Cita: *"these branches are completely local. When you're branching and merging, everything is being done only in your Git repository — there is no communication with the server."*

---

## C2. `git merge`: fast-forward vs merge commit

### Dónde se ejecuta
- Te parás en la rama que **recibe** los cambios y le pasás a `git merge` la rama que querés traer.
  - Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Procedimientos-B%C3%A1sicos-para-Ramificar-y-Fusionar (3.2). Cita: *"Simplemente, activa (checkout) la rama donde deseas fusionar y lanza el comando `git merge`"*. El ejemplo es `git checkout master` y después `git merge iss53`.
  - Fuente: https://git-scm.com/docs/git-merge (DESCRIPTION). Cita: *"Incorporates changes from the named commits (since the time their histories diverged from the current branch) into the current branch."*

### Fast-forward
- Hay fast-forward cuando la rama actual no avanzó desde que se separaron. En ese caso Git solo corre el puntero hacia adelante y no crea ningún commit nuevo.
  - Fuente: git-merge (FAST-FORWARD MERGE). Cita: *"the HEAD (along with the index) is updated to point at the named commit, without creating an extra merge commit."*
  - Fuente: Pro Git 3.2. Cita: *"Git ha movido el apuntador hacia adelante, ya que la confirmación apuntada en la rama donde has fusionado estaba directamente arriba respecto a la confirmación actual."*
  - **[verificado local 2.53]** La salida muestra `Updating 29f309d..89b31b8` y después `Fast-forward`.
- `--no-ff` crea un merge commit siempre. `--ff-only` se niega a fusionar si no se puede hacer fast-forward.
  - Fuente: git-merge (OPTIONS `--ff`). Citas: *"With --no-ff, create a merge commit in all cases"* y *"With --ff-only … When not possible, refuse to merge and exit with a non-zero status."*

### Merge a tres bandas (three-way) y merge commit
- Si las dos ramas avanzaron, Git compara tres versiones: las dos puntas y el ancestro común. Con eso crea un commit nuevo que tiene dos padres.
  - Fuente: Pro Git 3.2. Citas: *"Git realizará una fusión a tres bandas, utilizando las dos instantáneas apuntadas por el extremo de cada una de las ramas y por el ancestro común a ambas."* y *"…crea automáticamente una nueva confirmación de cambios (commit) que apunta a ella. Nos referimos a este proceso como "fusión confirmada" y su particularidad es que tiene más de un padre."*
  - Fuente: git-merge (TRUE MERGE). Cita: *"the branches to be merged must be tied together by a merge commit that has both of them as its parents."*
- Conviene empezar el merge con el directorio de trabajo limpio.
  - Fuente: git-merge (DESCRIPTION / `--abort`). Citas: *"Running `git merge` with non-trivial uncommitted changes is discouraged"* y *"It is therefore recommended to always commit or stash your changes before running `git merge`."*

---

## C3. Trabajo en paralelo: feature branches y rama de integración

### Qué dice Pro Git 3.4 (ramas de larga duración)
- Hay proyectos que dejan en `master` solo el código estable y trabajan en una rama paralela (`develop`/`next`). Esa rama se fusiona a `master` cuando queda estable.
  - Fuente: https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows ("Long-Running Branches"). Cita: *"They have another parallel branch named `develop` or `next` that they work from or use to test stability — it isn't necessarily always stable, but whenever it gets to a stable state, it can be merged into `master`."*
  - Versión en español: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Flujos-de-Trabajo-Ramificados ("Ramas de Largo Recorrido"). Ahí las ramas se llaman `desarrollo` o `siguiente`. Cita: *"Estas ramas paralelas no suelen estar siempre en un estado estable; pero cada vez que sí lo están, pueden ser fusionadas con la rama `master`."*
- La imagen que usa el libro es la de silos de estabilidad: los commits van "subiendo" a ramas más estables a medida que se prueban.
  - Fuente (es): *"…grupos de confirmaciones de cambio (commits) van siendo promocionados hacia silos más estables a medida que son probados y depurados."*
  - Fuente (es): *"cuando alguna alcanza un estado más estable, la fusionamos con la rama inmediatamente superior a ella."*
- El libro aclara que las ramas largas son opcionales.
  - Fuente (es). Cita: *"Aunque no es obligatorio el trabajar con ramas de larga duración, realmente es práctico y útil, sobre todo en proyectos largos o complejos."*

### Ramas de tema (topic / feature branches)
- Fuente (en, "Topic Branches"). Cita: *"A topic branch is a short-lived branch that you create and use for a single particular feature or related work."*
- Fuente (es, "Ramas Puntuales"). Cita: *"Las ramas puntuales, en cambio, son útiles en proyectos de cualquier tamaño."*

### Qué dice GitHub flow
- Fuente: https://docs.github.com/en/get-started/using-github/github-flow
  - *"GitHub flow is a lightweight, branch-based workflow."*
  - Crear la rama: *"By creating a branch, you create a space to work without affecting the default branch."* y *"Make a separate branch for each set of unrelated changes."*
  - Hacer cambios: *"Commit and push your changes to your branch."* y *"Your changes will not end up on the default branch until you merge your branch."*
  - Abrir el PR: *"Create a pull request to ask collaborators for feedback on your changes."*
  - Atender la revisión: *"You can continue to commit and push changes in response to the reviews. Your pull request will update automatically."*
  - Hacer el merge: *"Once your pull request is approved, merge your pull request."*
  - Borrar la rama: *"After you merge your pull request, delete your branch."*
- GitHub flow tiene **una sola** rama larga, la rama por defecto. No menciona ninguna rama de integración intermedia. Ver Trampas.

### Cómo se justifica el flujo `feature/x → integración → main`
1. Cada persona trabaja en su propia rama de tema (Pro Git 3.4 "Topic Branches"; GitHub flow "Create a branch").
2. La feature entra a la rama de integración por PR o por merge. En el PR, la **base** es `integracion` y la **compare** es `feature/x` (ver C5).
3. Cuando `integracion` está estable, se fusiona a `main`. Esto es exactamente el patrón `develop`/`next` → `master` de Pro Git 3.4 "Long-Running Branches".
4. Esto es una **combinación** de las dos fuentes: las ramas largas de Pro Git más los PR de GitHub flow. Ninguna de las dos lo describe tal cual con PRs entre las tres ramas.

### Mantener la feature al día con la rama de integración
- GitHub recomienda traer seguido la rama base a tu rama de tema.
  - Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches ("Merging often"). Cita: *"To avoid confusion, merge the base branch (for example, `main`) into your topic branch frequently."*
- En la línea de comandos (se deduce de git-merge, que fusiona en la rama actual):
  ```
  git switch feature/x
  git pull                  # actualiza tu feature si la compartís
  git fetch origin
  git merge origin/integracion   # trae lo nuevo de integracion a tu feature
  ```
  El orden exacto de estos comandos es elaboración propia a partir de git-merge y git-pull. **No hay una receta textual** en las fuentes.
- En GitHub web existe el botón **Update branch**. Hace un merge tradicional de la base en la rama del PR. También ofrece la opción "Update with rebase".
  - Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/keeping-your-pull-request-in-sync-with-the-base-branch. Según la página, la rama se actualiza *"by merging the base branch into your head branch or by rebasing your changes onto the latest base branch."* El objetivo es *"catch conflicts or test failures early."*

---

## C4. Conflictos de merge

### Cuándo aparecen
- Aparecen cuando las dos ramas cambiaron la misma parte del mismo archivo.
  - Fuente: Pro Git 3.2. Cita: *"Si hay modificaciones dispares en una misma porción de un mismo archivo en las dos ramas distintas que pretendes fusionar, Git no será capaz de fusionarlas directamente."*
- También aparecen cuando una rama borra un archivo y la otra lo modifica.
  - Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts. Cita: *"Merge conflicts often happen when people make different changes to the same line of the same file, or when one person edits a file and another person deletes the same file."*
- Los cambios que no se pisan se fusionan solos.
  - Fuente: git-merge (TRUE MERGE). Cita: *"Paths that merged cleanly are updated both in the index file and in your working tree."*

### Qué muestra la consola **[verificado local 2.53]**
```
Auto-merging a.txt
CONFLICT (content): Merge conflict in a.txt
CONFLICT (modify/delete): b.txt deleted in feature/x and modified in HEAD.  Version HEAD of b.txt left in tree.
Automatic merge failed; fix conflicts and then commit the result.
```
`git status`:
```
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add/rm <file>..." as appropriate to mark resolution)
	both modified:   a.txt
	deleted by them: b.txt
```
- Pro Git 3.2 muestra la misma estructura: *"Unmerged paths: (use "git add <file>..." to mark resolution) both modified: index.html"*. Cita: *"Todo aquello que sea conflictivo y no se haya podido resolver, se marca como "sin fusionar" (unmerged)."*
- En formato corto (`git status -s`), `UU` significa "both modified", `UD` "deleted by them" y `DU` "deleted by us".
  - Fuente: https://git-scm.com/docs/git-status (Short Format): *"U U unmerged, both modified"*, *"U D unmerged, deleted by them"*, *"D U unmerged, deleted by us"*.
- GitHub muestra los mismos ejemplos: `both modified: styleguide.md` y `deleted by us: README.md`.
  - Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line

### Los marcadores
**[verificado local 2.53]**
```
<<<<<<< HEAD
linea1 MAIN
=======
linea1 FEATURE
>>>>>>> feature/x
```
- Entre `<<<<<<< HEAD` y `=======` está la versión de **HEAD**, o sea la rama en la que estás parado. Entre `=======` y `>>>>>>> otra-rama` está la versión de la rama que estás trayendo.
  - Fuente: Pro Git 3.2. Cita: *"la versión en HEAD (la rama `master`, la que habías activado antes de lanzar el comando de fusión) contiene lo indicado en la parte superior del bloque (todo lo que está encima de `=======`) y que la versión en `iss53` contiene el resto"*.
  - Fuente: git-merge (HOW CONFLICTS ARE PRESENTED). Cita: *"The part before the `=======` is typically your side, and the part afterwards is typically their side."*
  - Fuente: GitHub (línea de comandos). Cita: *"The changes from the HEAD or base branch appear after `<<<<<<< HEAD`"*, seguido de `=======` y de *"the changes from the other branch and `>>>>>>> BRANCH-NAME`"*.
- Por defecto no se ve cómo era el texto original. Con `merge.conflictStyle=diff3` (o `zdiff3`) aparece además una sección `|||||||` con esa versión original.
  - Fuente: git-merge (HOW CONFLICTS ARE PRESENTED).

### Cómo resolver (línea de comandos)
1. Editar el archivo, decidir qué contenido queda y **borrar las tres líneas de marcadores**.
   - Fuente: Pro Git 3.2. Cita: *"se han eliminado completamente las líneas `<<<<<<<`, `=======` y `>>>>>>>`."*
2. Correr `git add <archivo>` para marcarlo como resuelto. Si el conflicto era de borrado, se usa `git rm <archivo>` para aceptar el borrado.
   - Fuente: Pro Git 3.2. Cita: *"Marcar archivos como preparados (staged) indica a Git que sus conflictos han sido resueltos."*
   - Para el caso de borrado: GitHub (línea de comandos, "Removed file merge conflicts"), con `git add README.md` para conservar el archivo o `git rm README.md` para borrarlo.
3. Cerrar con `git commit` o con `git merge --continue`.
   - Fuente: git-merge (HOW TO RESOLVE CONFLICTS). Cita: *"Edit the files into shape and `git add` them to the index. Use `git commit` or `git merge --continue` to seal the deal."*
- Hay una alternativa gráfica, `git mergetool`. Fuente: Pro Git 3.2.

### Cómo abortar
- `git merge --abort` intenta volver al estado anterior al merge.
  - Fuente: git-merge (OPTIONS `--abort`). Cita: *"Abort the current conflict resolution process, and try to reconstruct the pre-merge state."*
  - El mismo manual avisa: *"If there were uncommitted worktree changes present when the merge started, `git merge --abort` will in some cases be unable to reconstruct these changes."*

### Conflictos al hacer `git pull`
- `git pull` es `git fetch` seguido de una integración. Fuente: https://git-scm.com/docs/git-pull/2.53.0 (DESCRIPTION). Las opciones son:
  - `--ff-only`: es el default si no configuraste nada. Falla cuando las historias divergieron.
  - `--no-rebase`: hace merge.
  - `--rebase`: hace rebase.
  - Cita: *"If there's a merge conflict during the merge or rebase that you don't want to handle, you can safely abort it with `git merge --abort` or `git rebase --abort`."*
- Pro Git 3.5 lo resume así: *"git pull, el cuál básicamente hace git fetch seguido por git merge en la mayoría de los casos."*
- **[verificado local 2.53] Qué pasa en Windows depende de la instalación:**
  - Sin configuración, un pull con historias divergentes **no hace nada** y responde `fatal: Need to specify how to reconcile divergent branches.`, junto con hints para configurar `pull.rebase false`, `pull.rebase true` o `pull.ff only`.
  - Git for Windows en esta máquina trae `pull.rebase=false` en `C:/Program Files/Git/etc/gitconfig` (scope *system*). Por eso acá `git pull` **hace merge** y, si hay choque, aparece el mismo conflicto de siempre (`CONFLICT (content)` … `both modified`).
  - Recomendación: verificar en cada máquina con `git config --show-origin --get pull.rebase`.
- Si querés hacer push y el remoto tiene commits que vos no tenés, el push se rechaza. Hay que hacer pull primero. **[verificado local 2.53]** El mensaje es `! [rejected] main -> main (fetch first)`, con el hint *"use 'git pull' before pushing again."*

### Resolver conflictos en GitHub web
- Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github
  - En la web solo se pueden resolver conflictos simples de líneas. Cita: *"You can resolve simple competing line change conflicts on GitHub."* El resto se resuelve por línea de comandos.
  - Los pasos son: botón **Resolve conflicts** → editar y borrar los marcadores → **Mark as resolved** (archivo por archivo) → **Commit merge** → **Merge pull request**.
  - **Ojo**, la página dice: *"Resolving conflicts on GitHub merges the entire base branch into the head branch."* Es decir, el commit de resolución queda en la rama del PR. Si esa rama está protegida, GitHub te pide crear una rama nueva.
- Fuente: about-merge-conflicts. Citas: *"More complex conflicts must be resolved in a local clone and pushed back to the pull request branch."* y *"You must resolve all merge conflicts before you can merge a pull request"*.

---

## C5. Pull requests en GitHub y protección de `main`

### Qué es un PR
- Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
  - *"Pull requests are proposals to merge code changes into a project."*
  - *"A pull request is GitHub's key collaboration feature, letting you discuss and review changes before merging them."*
  - Es una función de GitHub, no un comando de Git. Esto es inferencia, consistente con la cita anterior.
- Los PR en borrador (draft) no se pueden fusionar. Cita: *"Draft pull requests cannot be merged"*.

### Abrir un PR: base y compare
- Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request
  - Base: *"Use the base branch dropdown menu to select the branch where you want to merge your changes."*
  - Compare: *"use the compare branch dropdown menu to choose the topic branch where you made your changes."*
  - Después de un push aparece el banner amarillo **Compare & pull request**. Se completan título y descripción y se aprieta **Create Pull Request**, o **Create Draft Pull Request** si querés un borrador.
  - Cita: *"Pull requests can only be opened between two different branches."*
  - Desde la CLI: `gh pr create --base integracion --head feature/x`.
- Si no elegís nada, la base es la rama por defecto.
  - Fuente: about-branches. Cita: *"the default branch in a repository is the base branch for new pull requests"*.
  - En el flujo con rama de integración **hay que cambiar la base a mano** a `integracion`.

### Revisión
- Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
  - Hay tres tipos de revisión. **Comment**: *"Leaves general feedback without explicitly approving or requesting changes."* **Approve**: *"Signals that the changes are ready to merge."* **Request changes**: *"Flags feedback that the author should address before merging."*
  - *"Anyone with read access can review and comment on proposed changes."*

### Merge del PR
- Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/merging-a-pull-request
  - Hay tres métodos: **Create a merge commit**, **Squash and merge** y **Rebase and merge**. Después se confirma, y opcionalmente se borra la rama.
  - Cita: *"Pull requests use the --no-ff option, except squashed or rebased pull requests, which use fast-forward merging."* O sea que el botón por defecto **siempre crea un merge commit**, aunque se pudiera hacer fast-forward.
  - Cita: *"Repository rules or branch protection may require reviews, status checks, or an up-to-date branch before merging."*

### Branch protection rules (lo mínimo)
- Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule
  - Pasos: **Settings → Branches → Add classic branch protection rule**. En "Branch name pattern" se pone `main`. Se tilda **Require a pull request before merging** y, si querés, **Require approvals** con la cantidad de aprobaciones. Se termina con **Create**.
- Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
  - Con revisiones requeridas, solo se puede subir a la rama protegida *"via a pull request that is approved"*.
  - *"By default, each branch protection rule disables force pushes to the matching branches and prevents the matching branches from being deleted."*
  - **Los admins quedan exentos por defecto:** *"By default, the restrictions of a branch protection rule don't apply to people with admin permissions to the repository"*. Para que también se apliquen a ellos hay que activar "Do not allow bypassing the above settings".
- Existe una alternativa más nueva, los **rulesets**, que se nombran en las mismas páginas. Para el curso alcanza con la regla clásica.
- **Disponibilidad por plan:** https://docs.github.com/en/get-started/learning-about-github/githubs-plans lista "Protected branches" para repos **privados** en GitHub Pro y GitHub Team. En las páginas que revisé no hay una frase explícita sobre repos públicos con Free. Eso queda **SIN FUENTE** textual.

---

## Simplificaciones seguras para un video de 1 minuto
- "Una rama es una etiqueta que apunta a un commit y avanza sola cuando commiteás." (3.1)
- "HEAD = dónde estás parado." (3.1)
- "`git switch -c nombre` crea la rama y te mueve a ella. `git checkout -b nombre` hace lo mismo." (git-switch, git-checkout)
- "La primera vez que subís una rama: `git push -u origin nombre`. Después alcanza con `git push`." (git-push `-u`)
- "Para fusionar, parate en la rama que recibe y hacé `git merge otra`." (3.2)
- "Si tu rama no avanzó, Git solo corre el puntero (fast-forward). Si las dos avanzaron, crea un commit de merge con dos padres." (git-merge, 3.2)
- "Hay conflicto cuando los dos tocaron las mismas líneas, o cuando uno borró un archivo que el otro editó." (3.2, GitHub)
- "Arriba del `=======` está lo tuyo (HEAD). Abajo está lo que viene de la otra rama." (3.2, git-merge)
- "Para resolver: editás, borrás los marcadores, `git add` y `git commit`. Si te arrepentís, `git merge --abort`." (git-merge)
- "Un PR es pedir permiso para fusionar: base = adónde va, compare = de dónde viene." (GitHub creating-a-pull-request)
- "Protegé `main` para que solo se pueda cambiar con un PR aprobado." (GitHub protected branches)

## Trampas (cosas que se suelen decir y son incorrectas o imprecisas)
1. **"Una rama es una copia del código."** Falso. Es un puntero a un commit, y crearla es casi instantáneo (3.1).
2. **"`git branch x` te cambia a la rama x."** No, solo la crea (git-branch).
3. **"`git switch` es experimental."** Eso era cierto hasta la 2.50. Desde la 2.51 ya no figura así.
4. **"`git merge feature` mete mis cambios en feature."** Es al revés: trae `feature` a la rama **actual** (git-merge).
5. **"Todo merge crea un commit de merge."** No. Con fast-forward no se crea ninguno. *En cambio* el botón de GitHub usa `--no-ff`, así que ahí sí lo crea siempre.
6. **"Arriba del `=======` está lo mío y abajo lo del otro."** Es impreciso. Arriba está **HEAD**, la rama donde estás parado. En un `git pull`, HEAD es tu rama local y abajo viene lo del remoto. Durante un **rebase** los lados se invierten respecto de esta intuición: eso **SIN FUENTE** en lo que leí para este bloque, y no conviene mencionarlo en el video. git-merge mismo dice "typically".
7. **"Después de editar el conflicto hago `git commit` y listo."** Primero hay que hacer `git add`, porque es lo que marca el archivo como resuelto. Y hay que borrar los marcadores: Git no te impide commitear con `<<<<<<<` dentro del archivo si ya hiciste `git add` (inferencia; **SIN FUENTE** textual).
8. **"`git merge --continue -m ...`".** No acepta argumentos. **[verificado local 2.53]** Responde `fatal: --continue expects no arguments`.
9. **"`git pull` siempre hace merge."** Depende de la configuración. Con Git puro y sin config, si las historias divergieron falla con `fatal: Need to specify how to reconcile divergent branches.` Git for Windows suele traer `pull.rebase=false`, que hace merge. Ver C4.
10. **"`git merge --abort` siempre te devuelve todo como estaba."** No es así si tenías cambios sin commitear antes de empezar (git-merge `--abort`).
11. **"Resolver el conflicto en GitHub toca `main`."** Lo que hace es fusionar la base **en la rama del PR** (la head). El merge a la base recién ocurre cuando apretás "Merge pull request".
12. **"GitHub flow usa `develop`."** No. GitHub flow tiene una sola rama larga, la rama por defecto. `develop`/`next` como rama de integración viene de Pro Git 3.4 ("Long-Running Branches"), y el libro aclara que no es obligatorio.
13. **"Proteger `main` impide que cualquiera haga push directo."** Los admins quedan exentos por defecto, salvo que actives "Do not allow bypassing the above settings".
14. **"El PR va siempre a main."** La base por defecto es la rama por defecto, pero se puede elegir otra. En el flujo con integración hay que cambiar la base a `integracion`.
15. **"Pull request es un comando de Git."** No. Es una función de GitHub. Git tiene un `git request-pull`, que es otra cosa y no es parte de este bloque (**SIN FUENTE** leída acá).

## Contradicciones o tensiones entre fuentes
- **Pro Git vs manual actual:** Pro Git (es/en v2) usa `git checkout` y `master`. El manual actual promueve `git switch`, y Git 2.53 avisa que el default pasará a ser `main` en Git 3.0. No es una contradicción real: el libro es anterior.
- **git-pull 2.53, dentro del mismo manual:** la DESCRIPTION dice que `--ff-only` "is the default", pero la opción `--rebase` marca `true` como "This is the default". En la práctica, y verificado localmente, sin configuración un pull con historias divergentes falla.
- **Configuración de Windows:** el `pull.rebase=false` a nivel system que trae Git for Windows hace que el comportamiento en la máquina difiera del default documentado.
- **Pro Git 3.4 vs GitHub flow:** Pro Git propone varias ramas largas por nivel de estabilidad. GitHub flow propone una sola rama por defecto más ramas de tema. El flujo del curso combina las dos ideas.
