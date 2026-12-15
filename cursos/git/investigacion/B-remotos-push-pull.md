# B - Trabajar con el remoto (investigación con fuentes)

Versión de referencia: **Git 2.53** (en la máquina: `git version 2.53.0.windows.2`).
Fuentes: manuales de git-scm.com/docs, Pro Git (es/v2), docs.github.com, release notes de Git y, cuando hizo falta el texto exacto de un mensaje, el código fuente de Git en el tag `v2.53.0` (github.com/git/git). Además se reprodujeron los casos en un laboratorio local con Git 2.53 (repositorio bare + dos clones). Esas salidas se marcan como **[LAB 2.53]**.

---

## 1. Qué es un remoto, `origin` y `git remote -v`

- Un remoto es otra copia del repositorio, hospedada en Internet o en otra red.
  - Fuente: https://git-scm.com/book/es/v2/Fundamentos-de-Git-Trabajar-con-Remotos (intro de "Trabajar con Remotos")
  - Cita: *"Los repositorios remotos son versiones de tu proyecto que están hospedadas en Internet o en cualquier otra red."*
- `git remote` administra el conjunto de repositorios ("remotes") cuyas ramas seguís.
  - Fuente: https://git-scm.com/docs/git-remote (DESCRIPTION)
  - Cita: *"Manage the set of repositories ("remotes") whose branches you track."*
- `origin` es el nombre que Git le pone **por defecto** al remoto cuando hacés `git clone`. Es solo una convención, sin significado especial, igual que `master`.
  - Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas
  - Cita: *"Así como la rama “master” no tiene ningún significado especial en Git, tampoco lo tiene “origin”. [...] “origin” es el nombre por defecto que Git le da a un remoto cuando ejecutas `git clone`."*
  - También: https://git-scm.com/book/es/v2/Fundamentos-de-Git-Trabajar-con-Remotos ("Ver Tus Remotos"): *"origin [...] este es el nombre que por defecto Git le da al servidor del que has clonado"*.
  - GitHub tampoco lo llama "el default". Lo presenta como un nombre habitual: *"For example, `origin` or `upstream` are two common choices."* (https://docs.github.com/en/get-started/git-basics/managing-remote-repositories, "Adding a remote repository")
- `git remote -v` muestra, además del nombre, la URL de cada remoto. Aparece dos veces, una para `(fetch)` y otra para `(push)`.
  - Fuente: https://git-scm.com/docs/git-remote (OPTIONS, `-v`): *"Be a little more verbose and show remote url after name."*
  - Ejemplo de salida (Pro Git, "Ver Tus Remotos"):
    ```
    $ git remote -v
    origin	https://github.com/schacon/ticgit (fetch)
    origin	https://github.com/schacon/ticgit (push)
    ```
  - El manual de git-remote no trae un ejemplo de salida de `-v`. El que está arriba sale de Pro Git, y GitHub muestra uno equivalente en la página citada.

---

## 2. `git push`, `-u` / `--set-upstream`, `push.default`, `push.autoSetupRemote`

### `git push origin main`
- Envía tu rama local `main` a la rama `main` del remoto llamado `origin`.
  - Fuente: https://git-scm.com/docs/git-push (DESCRIPTION)
  - Cita: *"The simplest way to push is `git push <remote> <branch>`. `git push origin main` will push the local `main` branch to the `main` branch on the remote named `origin`."*
- Si la rama no existe en el remoto, se crea.
  - Fuente: https://git-scm.com/docs/git-push (EXAMPLES, `git push origin master`): *"If `master` did not exist remotely, it would be created."*

### `-u` / `--set-upstream`
- Además de enviar la rama, guarda la relación de seguimiento (upstream) entre tu rama local y la remota. Después, `git pull` y otros comandos sin argumentos usan esa relación.
  - Fuente: https://git-scm.com/docs/git-push (OPTIONS, `-u`, `--set-upstream`)
  - Cita: *"For every branch that is up to date or successfully pushed, add upstream (tracking) reference, used by argument-less git-pull(1) and other commands. For more information, see `branch.<name>.merge` in git-config(1)."*
- Una rama de seguimiento (tracking branch) es una rama local con relación directa con una rama remota. Estando en ella, `git pull` ya sabe de qué servidor y de qué rama traer.
  - Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas ("Ramas de Seguimiento")
  - Cita: *"Las ramas de seguimiento son ramas locales que tienen una relación directa con alguna rama remota. Si estás en una rama de seguimiento y tecleas el comando `git pull`, Git sabe de cuál servidor recuperar (fetch) y fusionar (merge) datos."*
  - Pro Git muestra cómo crear esa relación con `git checkout --track` y con `git branch -u`. **No** menciona `git push -u` en esa sección. El origen de `push -u` es el manual de git-push.
- Por qué después alcanza con `git push` a secas: sin argumentos, el repositorio destino es el upstream de la rama actual (o `origin` si no hay). Lo que se envía lo decide `push.default`, que por defecto es `simple`.
  - Fuente: https://git-scm.com/docs/git-push (DESCRIPTION)
  - Citas: *"The <repository> argument defaults to the upstream for the current branch, or `origin` if there's no configured upstream."* / *"The default is `push.default=simple`, which will push to a branch with the same name as the current branch."*
  - Y en "UPSTREAM BRANCHES": *"It's the default for `git push` with no arguments, with some exceptions."*

### `push.default` (por defecto: `simple`)
- `simple` envía solo la rama actual a la rama remota del mismo nombre. Si el push va al mismo remoto del que hacés pull, la rama además tiene que tener un upstream con ese mismo nombre. Es el default **desde Git 2.0**.
  - Fuente: https://git-scm.com/docs/git-push (CONFIGURATION, `push.default` → `simple`)
  - Cita: *"push the current branch with the same name on the remote. [...] When pushing back to the same remote you pull from, the current branch must also have an upstream tracking branch with the same name. This mode is the default since Git 2.0, and is the safest option suited for beginners."*
  - Release notes: https://github.com/git/git/blob/master/Documentation/RelNotes/2.0.0.adoc: *"The "simple" mode is the default for "git push"."* (antes era `matching`, que enviaba todas las ramas con nombre coincidente)
- `git push` puede fallar si la rama actual no tiene upstream.
  - Fuente: https://git-scm.com/docs/git-push (DESCRIPTION): *"`git push` may fail if you haven't set an upstream for the current branch, depending on what `push.default` is set to."*
  - **[LAB 2.53]** Salida real de `git push` en una rama nueva `feature` sin upstream:
    ```
    fatal: The current branch feature has no upstream branch.
    To push the current branch and set the remote as upstream, use

        git push --set-upstream origin feature

    To have this happen automatically for branches without a tracking
    upstream, see 'push.autoSetupRemote' in 'git help config'.
    ```
  - **[LAB 2.53]** Con `git push -u origin main`, Git confirma la relación con el mensaje `branch 'main' set up to track 'origin/main'.`

### `push.autoSetupRemote`
- Con valor `true`, el primer `git push` de una rama sin upstream se comporta como si llevara `--set-upstream`.
  - Fuente: https://git-scm.com/docs/git-push (CONFIGURATION, `push.autoSetupRemote`)
  - Cita: *"If set to `true` assume `--set-upstream` on default push when no upstream tracking exists for the current branch; this option takes effect with `push.default` options `simple`, `upstream`, and `current`."*
  - También en "UPSTREAM BRANCHES": *"If you have the `push.autoSetupRemote` configuration option set, `git push` will automatically set the upstream the first time you push a branch."*
- **Desde qué versión: Git 2.37.0.** Los release notes **no lo mencionan** (SIN FUENTE en RelNotes). Lo verifiqué en el código fuente: `Documentation/config/push.txt` en el tag `v2.36.0` no contiene `push.autoSetupRemote` y en el tag `v2.37.0` sí.
  - https://raw.githubusercontent.com/git/git/v2.36.0/Documentation/config/push.txt
  - https://raw.githubusercontent.com/git/git/v2.37.0/Documentation/config/push.txt
  - Comando para activarlo: `git config --global push.autoSetupRemote true` (la clave es la documentada arriba; el comando `git config` es la sintaxis estándar).

---

## 3. Push rechazado: "(fetch first)" / "(non-fast-forward)"

### Por qué pasa
- Git solo acepta por defecto actualizaciones **fast-forward**, es decir, cuando el commit nuevo desciende del que ya está en el remoto. Si alguien subió algo que vos no tenés, tu push borraría su trabajo, así que se rechaza.
  - Fuente: https://git-scm.com/docs/git-push (sección "NOTE ABOUT FAST-FORWARDS")
  - Citas: *"a non-fast-forward update will lose history."* / *"The command by default does not allow an update that is not a fast-forward to prevent such loss of history."*
- Pro Git, en español: https://git-scm.com/book/es/v2/Fundamentos-de-Git-Trabajar-con-Remotos ("Enviar a Tus Remotos")
  - Cita: *"Si alguien más clona el mismo repositorio que tú y envía información antes que tú, tu envío será rechazado. Tendrás que traerte su trabajo y combinarlo con el tuyo antes de que puedas enviar datos al servidor."*
- GitHub: https://docs.github.com/en/get-started/using-git/dealing-with-non-fast-forward-errors
  - Cita: *"Sometimes, Git can't make your change to a remote repository without losing commits. When this happens, your push is refused."*

### Diferencia entre "fetch first" y "non-fast-forward" (las dos son el mismo problema)
- `(fetch first)`: el remoto tiene commits que **tu repo local todavía no conoce**, porque no hiciste fetch.
- `(non-fast-forward)`: ya tenés esos commits (por ejemplo, hiciste `git fetch`), pero tu rama no desciende de la remota, porque las historias divergieron.
- Fuente: código de Git v2.53.0, `remote.c`. Si el objeto remoto no existe localmente, el motivo es `REF_STATUS_REJECT_FETCH_FIRST`. Si existe pero no es ancestro, es `REF_STATUS_REJECT_NONFASTFORWARD`. https://github.com/git/git/blob/v2.53.0/remote.c (≈ líneas 1716-1725). Los textos `"fetch first"` y `"non-fast-forward"` están en https://github.com/git/git/blob/v2.53.0/transport.c (≈ líneas 749-763).
- La doc de git-push resume ambos casos como "rejected": *"Git did not try to send the ref at all, typically because it is not a fast-forward and you did not force the update."* (https://git-scm.com/docs/git-push, OUTPUT). El manual **no** trae un ejemplo de salida con estos textos.

### Texto real del error
- **[LAB 2.53]** Caso `fetch first` (otra persona subió y yo no hice fetch):
  ```
  To <url-del-remoto>
   ! [rejected]        main -> main (fetch first)
  error: failed to push some refs to '<url-del-remoto>'
  hint: Updates were rejected because the remote contains work that you do not
  hint: have locally. This is usually caused by another repository pushing to
  hint: the same ref. If you want to integrate the remote changes, use
  hint: 'git pull' before pushing again.
  hint: See the 'Note about fast-forwards' in 'git push --help' for details.
  ```
- **[LAB 2.53]** Caso `non-fast-forward` (hice `git fetch`, pero no integré):
  ```
   ! [rejected]        main -> main (non-fast-forward)
  error: failed to push some refs to '<url-del-remoto>'
  hint: Updates were rejected because the tip of your current branch is behind
  hint: its remote counterpart. If you want to integrate the remote changes,
  hint: use 'git pull' before pushing again.
  hint: See the 'Note about fast-forwards' in 'git push --help' for details.
  ```
  (Estos textos coinciden con `builtin/push.c` de v2.53.0: https://github.com/git/git/blob/v2.53.0/builtin/push.c, ≈ líneas 287-304.)
- GitHub Docs muestra una versión **más vieja** del mensaje ("To prevent you from losing history, non-fast-forward updates were rejected / Merge the remote changes (e.g. 'git pull') before pushing again."). Git 2.53 ya no imprime esas líneas.

### Cómo se resuelve
- Traer el trabajo remoto, integrarlo con el tuyo y volver a hacer push.
  - Fuente: https://git-scm.com/docs/git-push ("NOTE ABOUT FAST-FORWARDS")
  - Citas: *"you would need to first fetch the history from the repository, create a history that contains changes done by both parties, and push the result back."* / *"You can perform "git pull", resolve potential conflicts, and "git push" the result."* / *"Alternatively, you can rebase your change [...] with `git pull --rebase`, and push the result back."*
- **No** usar `--force` para "arreglarlo": *"`git push --force` is a method reserved for a case where you do mean to lose history."* (misma sección)

---

## 4. `git fetch` vs `git pull`, `origin/main`, `git pull origin main`, ramas divergentes

### `git fetch`
- Descarga commits y referencias del remoto y **actualiza las ramas de seguimiento remoto** (`origin/main`, etc.).
  - Fuente: https://git-scm.com/docs/git-fetch (DESCRIPTION): *"Fetch branches and/or tags (collectively, "refs") from one or more other repositories [...]. Remote-tracking branches are updated"*
  - EXAMPLES: `git fetch origin` *"copies all branches from the remote `refs/heads/` namespace and stores them to the local `refs/remotes/origin/` namespace"*.
- **No toca tu trabajo**:
  - Fuente: https://git-scm.com/book/es/v2/Fundamentos-de-Git-Trabajar-con-Remotos ("Traer y Combinar Remotos")
  - Cita: *"el comando `git fetch` solo trae datos a tu repositorio local - ni lo combina automáticamente con tu trabajo ni modifica el trabajo que llevas hecho."*
  - El manual de git-fetch no dice esto con estas palabras. La afirmación sale de Pro Git (y también de la sección 3.5: *"este no modifica tu directorio de trabajo"*).

### `origin/main`: rama de seguimiento remoto
- Fuente: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas
- Cita: *"Las ramas remotas son referencias al estado de las ramas en tus repositorios remotos. Son ramas locales que no puedes mover; se mueven automáticamente cuando estableces comunicaciones en la red."*
- Cita: *"`git fetch origin` [...] actualiza tu base de datos local, moviendo tu rama `origin/master` para que apunte a la posición más reciente."*
- Idea clave para el video: `origin/main` es tu **foto local** de cómo estaba `main` en el servidor la última vez que hiciste fetch. No se actualiza sola.

### `git pull` = fetch + integrar en la rama ACTUAL
- Fuente: https://git-scm.com/docs/git-pull (DESCRIPTION; texto igual en 2.53.0 y en la última versión, 2.55/2.56)
- Cita: *"Integrate changes from a remote repository into the current branch. First, `git pull` runs `git fetch` with the same arguments [...]. Then it decides which remote branch to integrate: if you run `git pull` with no arguments this defaults to the upstream for the current branch. Then it integrates that branch into the current branch."*
- Las 4 formas de integrar, según el manual:
  1. `--ff-only`: solo fast-forward; falla si divergieron. *"This is the default."*
  2. `--rebase`: ejecuta `git rebase`.
  3. `--no-rebase`: ejecuta `git merge`.
  4. `--squash`: ejecuta `git merge --squash`.
  - Configurables con `pull.rebase`, `pull.ff`, `pull.squash`.
- Pro Git: *"`git pull`, el cuál básicamente hace `git fetch` seguido por `git merge` en la mayoría de los casos."* (https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas). Ojo: Pro Git es anterior al cambio de default de 2.33.1 (ver abajo).

### Qué significa exactamente `git pull origin main`
- Trae la rama `main` de `origin` y **la integra en la rama en la que estás parado**. **No cambia de rama.**
  - Fuente: https://git-scm.com/docs/git-pull (EXAMPLES)
  - Cita: *"Merge into the current branch the remote branch `next`: `$ git pull origin next` [...] The same can be done by invoking fetch and merge: `$ git fetch origin` / `$ git merge origin/next`"*
- **[LAB 2.53]** Parado en `feature`, `git pull origin main` creó el commit `Merge branch 'main' of <remoto> into feature`. Antes y después, la rama actual siguió siendo `feature`.

### Historias divergentes sin configuración: qué hace hoy Git
- Cronología según los release notes:
  - **2.27.0**: `git pull` empieza a **avisar** (warning) si no configuraste `pull.rebase` y no pasaste `--[no-]rebase` ni `--ff-only`, **pero igual hace merge**. https://github.com/git/git/blob/master/Documentation/RelNotes/2.27.0.adoc: *""git pull" learned to warn when no pull.rebase configuration exists, and neither --[no-]rebase nor --ff-only is given (which would result a merge)."*
  - **2.29.0**: el aviso deja de salir si configuraste `pull.ff`. https://github.com/git/git/blob/master/Documentation/RelNotes/2.29.0.adoc
  - **2.31.0**: el aviso deja de salir cuando el pull es un fast-forward. https://github.com/git/git/blob/master/Documentation/RelNotes/2.31.0.adoc: *"there is no reason to stop or force the user to choose between rebase or merge if the history fast-forwards."*
  - **2.33.1**: `git pull` **aborta** si las historias divergieron y no elegiste estrategia. Las notas lo describen solo de forma indirecta (*""git pull" had various corner cases [...]. The series tries to fix them up."*, https://github.com/git/git/blob/master/Documentation/RelNotes/2.33.1.adoc). Lo verifiqué en el código: el texto `Need to specify how to reconcile divergent branches` no está en `builtin/pull.c` de `v2.33.0` y sí está en `v2.33.1` y `v2.34.0`.
  - **2.35.0** lo confirma de forma explícita: *"The advice message given by "git pull" when the user hasn't made a choice between merge and rebase still said that the merge is the default, which no longer is the case."* (https://github.com/git/git/blob/master/Documentation/RelNotes/2.35.0.adoc)
- **Comportamiento en 2.53, sin `pull.rebase` ni `pull.ff` configurados:**
  - Si se puede hacer fast-forward (vos no tenés commits nuevos), lo hace y no pregunta nada.
  - Si las historias divergieron, **no hace nada y falla** (código de salida 128) con este mensaje. **[LAB 2.53]** (sin config de sistema ni global), y coincide con https://github.com/git/git/blob/v2.53.0/builtin/pull.c, ≈ líneas 840-853 y 1144-1146:
    ```
    hint: You have divergent branches and need to specify how to reconcile them.
    hint: You can do so by running one of the following commands sometime before
    hint: your next pull:
    hint:
    hint:   git config pull.rebase false  # merge
    hint:   git config pull.rebase true   # rebase
    hint:   git config pull.ff only       # fast-forward only
    hint:
    hint: You can replace "git config" with "git config --global" to set a default
    hint: preference for all repositories. You can also pass --rebase, --no-rebase,
    hint: or --ff-only on the command line to override the configured default per
    hint: invocation.
    fatal: Need to specify how to reconcile divergent branches.
    ```
  - Las opciones: `--no-rebase` (merge, crea un commit de merge), `--rebase` (reaplica tus commits encima de los remotos) y `--ff-only` (solo acepta fast-forward; si divergieron, falla). Fuente: https://git-scm.com/docs/git-pull (DESCRIPTION y OPTIONS).
- **IMPORTANTE para esta máquina (Git for Windows):** acá `git pull` **sí hace merge** sin preguntar, porque el instalador de Git for Windows dejó `pull.rebase=false` en la configuración de **sistema**. Verificado con `git config --show-origin --show-scope --get-regexp "^pull\."`:
  ```
  system	file:C:/Program Files/Git/etc/gitconfig	pull.rebase false
  ```
  **[LAB 2.53]** Con esa config, el pull divergente terminó en `Merge made by the 'ort' strategy.` Que esto sea el default del instalador de Git for Windows: **SIN FUENTE** en las fuentes permitidas (gitforwindows.org no está en la lista). Lo observado en esta máquina es un hecho. Que se repita en todas las instalaciones de Windows del equipo no está verificado. Sugerencia: pedir a cada uno que corra el comando de arriba.

---

## 5. Buenas prácticas: pull antes de empezar y antes de push

- **Antes de push, integrar lo remoto.** Los propios mensajes de Git 2.53 lo piden: *"If you want to integrate the remote changes, use 'git pull' before pushing again."* (salida real; https://github.com/git/git/blob/v2.53.0/builtin/push.c). Pro Git lo dice así: *"Tendrás que traerte su trabajo y combinarlo con el tuyo antes de que puedas enviar datos al servidor."*
- **Pull antes de empezar a trabajar**: no encontré una recomendación textual en las fuentes primarias (**SIN FUENTE** como regla explícita). Es una inferencia razonable: si arrancás desde la última versión, la historia diverge menos y es menos probable el rechazo del push o el error de ramas divergentes (ver secciones 3 y 4).
- **Revisar antes de integrar** (opcional, para quien quiera más control): Pro Git recomienda *"Normalmente es mejor usar los comandos `fetch` y `merge` de manera explícita pues la magia de `git pull` puede resultar confusa."* (https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Ramas-Remotas)
- **`git status` avisa** cuando tu rama y su upstream divergieron (en base al último fetch): *"Your branch and 'origin/main' have diverged, and have 1 and 1 different commits each, respectively. (use "git pull" if you want to integrate the remote branch with yours)"* **[LAB 2.53]**. El manual de git-pull menciona el mismo mensaje en "UPSTREAM BRANCHES".
- **Nunca resolver un rechazo con `--force`** en ramas compartidas (ver sección 3).

---

## Simplificaciones seguras para un video de 1 minuto

1. "Un remoto es otra copia del repo, normalmente en GitHub. `origin` es el nombre que Git le pone por defecto al clonar. `git remote -v` te muestra a dónde apunta."
2. "`git push -u origin mi-rama` la primera vez, y después alcanza con `git push`." (El `-u` guarda la relación rama local ↔ rama remota.)
3. "Si el push es rechazado, es porque alguien subió algo que vos no tenés. Hacé `git pull`, resolvé los conflictos si hay, y volvé a hacer `git push`."
4. "`git fetch` solo descarga y actualiza `origin/main`. `git pull` descarga **y** lo mete en tu rama actual."
5. "`git pull origin main` trae `main` del servidor **a la rama en la que estás**. No te cambia de rama."
6. "Si `git pull` te dice *divergent branches*, Git te pide que elijas: merge (`--no-rebase`) o rebase (`--rebase`). Para empezar, configurá una opción una vez con `git config --global pull.rebase false` (o `true` si el equipo usa rebase)." Elegir una y usarla todo el curso.
7. "Hacé pull al empezar el día y antes de cada push." (Regla práctica, no es texto de la doc.)

## Trampas (cosas que se suelen decir y son incorrectas o imprecisas)

- **"`git pull` = `git fetch` + `git merge`."** Era cierto hasta Git 2.33.0. Desde 2.33.1, si las historias divergieron y no configuraste nada, **falla** en vez de hacer merge (RelNotes 2.35.0: *"the merge is the default, which no longer is the case"*). Pro Git y mucho material viejo todavía lo dicen así. Más exacto: "pull = fetch + integrar (merge, rebase o solo fast-forward, según config)".
- **"En Git moderno el pull divergente siempre falla."** No en esta máquina: Git for Windows tiene `pull.rebase=false` en la config de sistema, así que hace merge. Puede variar entre los integrantes del equipo según cómo instalaron Git.
- **"`git pull origin main` me lleva a main / actualiza mi main local."** Falso. Integra `origin/main` en la rama **actual**. Si estás en `feature`, tu `main` local no se toca.
- **"`git fetch` actualiza mi código."** Falso. Solo actualiza `origin/*`. Tus archivos y tus ramas locales quedan igual.
- **"`origin/main` es el main del servidor."** Impreciso. Es tu copia local del último estado conocido. Puede estar desactualizada hasta el próximo fetch o pull.
- **"`origin` es un nombre especial / obligatorio."** No. Es solo el nombre por defecto que pone `git clone` (Pro Git 3.5).
- **"El push fue rechazado: usá `--force`."** Peligroso. Borra el trabajo de otros (*"reserved for a case where you do mean to lose history"*).
- **"`-u` hay que ponerlo siempre."** No. Solo hace falta la primera vez por rama, o nunca si está activado `push.autoSetupRemote=true` (Git ≥ 2.37).
- **"El mensaje dice `non-fast-forward`" vs. "`fetch first`".** Las dos aparecen en 2.53 y tienen la misma solución (`git pull` y después `git push`). Cuál ves depende de si ya hiciste fetch o no. El ejemplo de GitHub Docs muestra un texto de hint más viejo que el de 2.53.
- **GitHub Docs (non-fast-forward errors) propone `git merge origin YOUR_BRANCH_NAME`.** Probablemente un error de la doc; la forma correcta es `git merge origin/YOUR_BRANCH_NAME`. No copiarla tal cual.

## Contradicciones / matices entre fuentes

- **Manual de git-pull (2.53 y última):** la DESCRIPTION y `--ff-only` dicen que `--ff-only` es el default. La entrada de `--rebase` dice que `true` *"is the default"*, pero eso se refiere al valor de `--rebase` cuando se usa sin argumento. Además, el comportamiento real sin configuración **no es idéntico** a `--ff-only`. Las dos fallan si las historias divergieron, pero sin config sale el mensaje "You have divergent branches... / fatal: Need to specify how to reconcile divergent branches", y con `--ff-only` explícito sale otro ("Diverging branches can't be fast-forwarded..."; `advice.c` v2.53.0).
- **Pro Git (es/v2)** describe pull como fetch + merge. Está desactualizado frente al comportamiento posterior a 2.33.1.
- **GitHub Docs** muestra un texto de rechazo más viejo y un comando `git merge origin BRANCH` dudoso.
- **`push.autoSetupRemote`** no figura en ningún release note (2.27–2.56). La versión 2.37.0 se dedujo comparando la documentación del código fuente entre tags.
