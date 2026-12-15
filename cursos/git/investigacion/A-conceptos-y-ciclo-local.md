# Bloque A: conceptos base y ciclo local

Investigación con fuentes primarias (git-scm.com/docs, Pro Git v2, docs.github.com). Consultado: 2026-12-15.
Versión de referencia de la máquina: Git 2.53. Nota: git-scm.com/docs muestra por defecto la última versión publicada (2.55 al consultar). Para fijar una versión se usa `https://git-scm.com/docs/<comando>/<versión>`, y si la página no cambió en esa versión redirige a la última versión en la que cambió (por ejemplo, `git-init/2.53.0` redirige a `2.52.0`).
Las páginas de GitHub existen en español cambiando `/en/` por `/es/` en la URL. Las citas se tomaron de la versión en inglés.

---

## 1. Qué es Git, qué es GitHub, local vs remoto

### Git
- Control de versiones: un sistema que registra cambios en archivos a lo largo del tiempo para poder recuperar versiones específicas.
  Fuente: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control (sección "About Version Control").
  > "Version control is a system that records changes to a file or set of files over time so that you can recall specific versions later."
- Git es **distribuido**: cada cliente no baja solo la última versión, sino que replica el repositorio entero con toda su historia.
  Fuente: misma página, sección "Distributed Version Control Systems".
  > "In a DVCS (such as Git, Mercurial or Darcs), clients don't just check out the latest snapshot of the files; rather, they fully mirror the repository, including its full history."
- GitHub dice lo mismo con otras palabras.
  Fuente: https://docs.github.com/en/get-started/using-git/about-git (sección "About version control and Git").
  > "In a distributed version control system, every developer has a full copy of the project and project history."
- Git guarda **snapshots (instantáneas)**, no listas de diferencias. Si un archivo no cambió, guarda un enlace a la versión idéntica anterior en lugar de copiarlo de nuevo.
  Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "Snapshots, Not Differences").
  > "Git thinks about its data more like a stream of snapshots."
  En español: https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Fundamentos-de-Git (sección "Copias instantáneas, no diferencias"):
  > "Para ser eficiente, si los archivos no se han modificado Git no almacena el archivo de nuevo, sino un enlace al archivo anterior idéntico que ya tiene almacenado."
- Casi todas las operaciones son locales: ver la historia, hacer commits y comparar no necesitan red.
  Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "Nearly Every Operation Is Local").
  > "Because you have the entire history of the project right there on your local disk, most operations seem almost instantaneous."
  En español (misma sección, libro /es/): "puedes confirmar tus cambios felizmente hasta que consigas una conexión de red para subirlos."
- Integridad: todo se identifica por un checksum SHA-1 de 40 caracteres hexadecimales.
  Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "Git Has Integrity").
  > "Everything in Git is checksummed before it is stored and is then referred to by that checksum."
  Matiz moderno: Git también admite repos SHA-256 (`git init --object-format=sha256`), pero `sha1` sigue siendo el valor por defecto. Fuente: https://git-scm.com/docs/git-init (opción `--object-format`): "The valid values are `sha1` and (if enabled) `sha256`. `sha1` is the default."

### GitHub
- GitHub aloja repositorios Git en la nube y agrega herramientas de colaboración.
  Fuente: https://docs.github.com/en/get-started/start-your-journey/about-github-and-git
  > "GitHub builds on Git by hosting your Git projects, called repositories, in the cloud."
  Fuente: https://docs.github.com/en/get-started/using-git/about-git (sección "How GitHub works")
  > "GitHub hosts Git repositories and provides developers with tools to ship better code"
- Los **pull requests** son una función de GitHub, no un comando de Git.
  Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
  > "Pull requests are proposals to merge code changes into a project." / "A pull request is GitHub's key collaboration feature."
- **Permisos**: GitHub controla quién accede y qué puede hacer mediante roles. Un repo personal tiene dueño y colaboradores. En organizaciones hay roles más finos, detallados en "Repository roles for an organization".
  Fuente: https://docs.github.com/en/get-started/learning-about-github/access-permissions-on-github
  > "With roles, you can control who has access to your accounts and resources and the level of access each person has."
  > "A repository owned by a personal account has two permission levels: the repository owner and collaborators."

### Local vs remoto
- Un remoto es otra copia del proyecto alojada "en otro lado", normalmente en un servidor como GitHub.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes
  > "Remote repositories are versions of your project that are hosted on the Internet or network somewhere."
  > "The word 'remote' does not necessarily imply that the repository is somewhere else on the network or Internet, only that it is elsewhere."
- `commit` guarda en el repo **local**. `push` y `pull` sincronizan con el remoto.
  Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "The Three States"): "Committed means that the data is safely stored in your local database."
  Fuente: https://docs.github.com/en/get-started/using-git/about-git (sección "Basic Git commands"):
  > "git push updates the remote repository with any commits made locally to a branch."
  > "git pull updates the local line of development with updates from its remote counterpart."

---

## 2. `git clone <url>`

- **Qué hace** (manual oficial):
  Fuente: https://git-scm.com/docs/git-clone (DESCRIPTION)
  > "Clones a repository into a newly created directory, creates remote-tracking branches for each branch in the cloned repository (visible using `git branch --remotes`), and creates and checks out an initial branch that is forked from the cloned repository's currently active branch."
- **Crea una carpeta** con la parte "humana" del nombre del repo, salvo que le pases otro nombre. Solo puede clonar en una carpeta existente si está vacía.
  Fuente: https://git-scm.com/docs/git-clone (argumento `<directory>`)
  > "The 'humanish' part of the source repository is used if no <directory> is explicitly given (`repo` for `/path/to/repo.git` ...). Cloning into an existing directory is only allowed if the directory is empty."
  Ejemplo con otro nombre: `git clone https://github.com/libgit2/libgit2 mylibgit` (https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository, sección "Cloning an Existing Repository").
- **Crea `.git` y baja toda la historia** (por defecto, todas las versiones de todos los archivos).
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository (sección "Cloning an Existing Repository")
  > "Every version of every file for the history of the project is pulled down by default when you run `git clone`."
  > "That creates a directory named `libgit2`, initializes a `.git` directory inside it, pulls down all the data for that repository, and checks out a working copy of the latest version."
  GitHub dice lo mismo: https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository: "Cloning a repository pulls down a full copy of all the repository data that GitHub.com has at that point in time".
- **Remoto `origin`**: es solo el nombre por defecto y se puede cambiar con `-o <nombre>` o con `clone.defaultRemoteName`.
  Fuente: https://git-scm.com/docs/git-clone (opción `-o`, y CONFIGURATION `clone.defaultRemoteName`: "Defaults to `origin`.")
  Fuente: https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches
  > "Just like the branch name 'master' does not have any special meaning in Git, neither does 'origin'."
  Para verificarlo: `git remote -v` muestra `origin <url> (fetch)` y `(push)` (https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes, sección "Showing Your Remotes").
- **Ramas de seguimiento remotas `origin/*`**: Git las mueve solo cuando se comunica con el remoto (fetch, pull, push). Funcionan como marcadores de "dónde estaba el remoto la última vez que hablé con él".
  Fuente: https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches
  > "Remote-tracking branches are references to the state of remote branches. They're local references that you can't move; Git moves them for you whenever you do any network communication"
  > "as long as you stay out of contact with your `origin` server, your `origin/master` pointer doesn't move."
- **Rama local checkouteada**: solo se crea UNA rama local, la del HEAD del remoto (en GitHub, la rama por defecto), y queda siguiendo a su par remota.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes
  > "by default, the `git clone` command automatically sets up your local `master` branch to track the remote `master` branch (or whatever the default branch is called) on the server you cloned from."
  Fuente (GitHub): https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches (sección "About the default branch")
  > "By default, GitHub names the default branch `main` in any new repository."
  > "[the default branch is] the initial branch that Git checks out locally when someone clones the repository."
- Moderno: si hacés `git switch otra-rama` y `otra-rama` existe solo como `origin/otra-rama`, Git crea la rama local con seguimiento automáticamente (`--guess`, activo por defecto).
  Fuente: https://git-scm.com/docs/git-switch (opción `--guess`)
  > "If <branch> is not found but there does exist a tracking branch in exactly one remote ... treat as equivalent to `git switch -c <branch> --track <remote>/<branch>`"

### HTTPS vs SSH (mínimo)
- La URL se obtiene en GitHub con el botón **Code**, que ofrece pestañas HTTPS, SSH y GitHub CLI.
  Fuente: https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository (pasos: ir a la página principal del repo, clic en **Code**, copiar la URL, `git clone` + pegar).
- **HTTPS** (`https://github.com/usuario/repo.git`) funciona incluso detrás de firewalls o proxies. Cuando Git pide contraseña hay que usar un **personal access token** o un credential helper (por ejemplo, Git Credential Manager), porque la autenticación con contraseña fue eliminada.
  Fuente: https://docs.github.com/en/get-started/git-basics/about-remote-repositories (sección "Cloning with HTTPS URLs")
  > "When Git prompts you for your password, enter your personal access token."
  > "Password-based authentication for Git has been removed in favor of more secure authentication methods."
- **SSH** (`git@github.com:usuario/repo.git`) requiere generar un par de claves y subir la clave pública a la cuenta de GitHub.
  Fuente: misma página, sección "Cloning with SSH URLs".
- La sintaxis `usuario@host:ruta` es la forma "tipo scp" del protocolo SSH.
  Fuente: https://git-scm.com/docs/git-clone (sección GIT URLS): "The scp-like syntax, used with the ssh protocol: `[<user>@]<host>:/<path-to-git-repo>`"
- Git for Windows trae el credential manager `wincred`, que guarda las credenciales cifradas.
  Fuente: https://git-scm.com/docs/gitfaq ("How do I specify my credentials when pushing over HTTP?").

---

## 3. Las tres áreas, los estados de archivo y el ciclo `status`/`add`/`commit`

### Las tres áreas
- Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "The Three States")
  > "the three main sections of a Git project: the working tree, the staging area, and the Git directory."
  > "The working tree is a single checkout of one version of the project."
  > "The staging area is a file, generally contained in your Git directory, that stores information about what will go into your next commit."
  > "The Git directory is where Git stores the metadata and object database for your project."
- En español (https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Fundamentos-de-Git, sección "Los Tres Estados"): directorio de trabajo, **área de preparación** y directorio de Git.
  > "A veces se le denomina índice ('index'), pero se está convirtiendo en estándar el referirse a ella como el área de preparación."
- Staging area e index son lo mismo.
  Fuente: https://git-scm.com/docs/git-add (DESCRIPTION)
  > "The 'index' (also known as the 'staging area') is what you use to prepare the contents of the next commit."
- Glosario oficial, https://git-scm.com/docs/gitglossary:
  - working tree: "The tree of actual checked out files. The working tree normally contains the contents of the HEAD commit's tree, plus any local changes that you have made but not yet committed."
  - index: "The index is a stored version of your working tree."

### Estados de archivo
- **Tracked/untracked**. Fuente: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository (sección "Recording Changes to the Repository")
  > "Tracked files are files that were in the last snapshot, as well as any newly staged files; they can be unmodified, modified, or staged. In short, tracked files are files that Git knows about."
  > "Untracked files are everything else"
- **Modified / staged / committed**. Fuente: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F (sección "The Three States")
  > "Modified means that you have changed the file but have not committed it to your database yet."
  > "Staged means that you have marked a modified file in its current version to go into your next commit snapshot."
  > "Committed means that the data is safely stored in your local database."
  En español: confirmado, modificado y preparado (libro /es/, misma sección).
- Ciclo completo: untracked, luego (add) staged, luego (commit) unmodified, luego (editar) modified, luego (add) staged, y se repite. Fuente: Pro Git 2.2, figura "The lifecycle of the status of your files" (https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository).

### `git status`
- Muestra tres grupos: lo staged (diferencias entre el index y HEAD), lo modificado sin stagear (diferencias entre working tree e index) y lo untracked.
  Fuente: https://git-scm.com/docs/git-status (DESCRIPTION)
  > "The first are what you would commit by running `git commit`; the second and third are what you could commit by running `git add` before running `git commit`."
- `git status -s`: `??` = untracked, `A` = agregado al index, `M` = modificado. La columna izquierda es el index y la derecha el working tree.
  Fuente: https://git-scm.com/docs/git-status (sección "Short Format"). También en Pro Git 2.2, sección "Short Status".
- `git status` también indica cómo deshacer: `(use "git restore --staged <file>..." to unstage)` y `(use "git restore <file>..." to discard changes in working directory)`.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things (secciones "Unstaging a Staged File with git restore" y "Unmodifying a Modified File with git restore").

### `git add`
- Sirve para varias cosas: empezar a seguir archivos nuevos, stagear cambios y marcar conflictos como resueltos.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository (sección "Staging Modified Files")
  > "`git add` is a multipurpose command — you use it to begin tracking new files, to stage files, and to do other things like marking merge-conflicted files as resolved."
- Stagea el contenido **en el momento** en que lo ejecutás. Si después editás el archivo, tenés que volver a hacer `add`.
  Fuente: https://git-scm.com/docs/git-add (DESCRIPTION)
  > "It only adds the content of the specified file(s) at the time the add command is run; if you want subsequent changes included in the next commit, then you must run `git add` again"
- `git add <dir>` (incluido `git add .`) y `git add -A` también registran archivos **borrados** (Git 2.x). Las versiones viejas los ignoraban.
  Fuente: https://git-scm.com/docs/git-add (DESCRIPTION de `<pathspec>` y opción `-A`): "Note that older versions of Git used to ignore removed files".
- Por defecto no agrega archivos ignorados.
  Fuente: https://git-scm.com/docs/git-add: "The `git add` command will not add ignored files by default."

### `git commit -m`
- Crea un commit con el **contenido del index** (no del working tree) y el mensaje.
  Fuente: https://git-scm.com/docs/git-commit (DESCRIPTION)
  > "Create a new commit containing the current contents of the index and the given log message describing the changes."
  > "(Note: even modified files must be "added")"
- Sin `-m` abre el editor configurado (`core.editor` o `EDITOR`; suele ser vim).
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository (sección "Committing Your Changes"): "Doing so launches your editor of choice."
- Lo que no stageaste queda como modificado.
  Fuente: misma sección:
  > "Remember that the commit records the snapshot you set up in your staging area. Anything you didn't stage is still sitting there modified"
- `git commit -a` stagea automáticamente los archivos **ya rastreados** (modificados y borrados), pero **no** los nuevos.
  Fuente: https://git-scm.com/docs/git-commit (opción `-a`)
  > "Automatically stage files that have been modified and deleted, but new files you have not told Git about are not affected."
- Buena práctica para el mensaje: una primera línea corta de 50 caracteres o menos, una línea en blanco y después el detalle.
  Fuente: https://git-scm.com/docs/git-commit (sección DISCUSSION)
  > "it's a good idea to begin the commit message with a single short (no more than 50 characters) line summarizing the change, followed by a blank line and then a more thorough description."

### Qué es un commit
- Fuente: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell (sección "Branches in a Nutshell")
  > "When you make a commit, Git stores a commit object that contains a pointer to the snapshot of the content you staged. This object also contains the author's name and email address, the message that you typed, and pointers to the commit or commits that directly came before this commit (its parent or parents): zero parents for the initial commit, one parent for a normal commit, and multiple parents for a commit that results from a merge of two or more branches."
- El glosario agrega **committer** y **fecha**.
  Fuente: https://git-scm.com/docs/gitglossary ("commit object")
  > "An object which contains the information about a particular revision, such as parents, committer, author, date and the tree object which corresponds to the top directory of the stored revision."
- Se identifica por su hash (object name), "usually represented by a 40 character hexadecimal string. Also colloquially called SHA-1." (https://git-scm.com/docs/gitglossary, "object name").
- Author vs committer: el autor escribió el cambio y el committer lo aplicó.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History
  > "The author is the person who originally wrote the work, whereas the committer is the person who last applied the work."

### Moderno: `git restore` y `git switch` (Git 2.23+)
- Fuente: https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things (sección "Undoing things with git restore")
  > "Git version 2.23.0 introduced a new command: `git restore`. ... From Git version 2.23.0 onwards, Git will use `git restore` instead of `git reset` for many undo operations."
- `git restore --staged <archivo>` saca el archivo del staging y no toca el working tree. `git restore <archivo>` descarta los cambios del working tree.
  Fuente: https://git-scm.com/docs/git-restore (DESCRIPTION y `-S/--staged`): "By default, if `--staged` is given, the contents are restored from `HEAD`, otherwise from the index."
  Advertencia en https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things:
  > "It's important to understand that `git restore <file>` is a dangerous command. Any local changes you made to that file are gone"
- `git switch` cambia de rama y actualiza working tree e index. `git switch -c <nueva>` crea la rama y cambia a ella.
  Fuente: https://git-scm.com/docs/git-switch (DESCRIPTION y `-c`).
- En 2.23.0 el manual de `git switch` decía "THIS COMMAND IS EXPERIMENTAL. THE BEHAVIOR MAY CHANGE." (https://git-scm.com/docs/git-switch/2.23.0). En la versión 2.51.0 de la doc, que es la que aplica a 2.53, esa leyenda ya no figura (https://git-scm.com/docs/git-switch/2.51.0). La página actual de `git restore` tampoco la tiene. No identifiqué la versión exacta en que se quitó (SIN FUENTE sobre la versión exacta).

---

## 4. `git log` y `git diff`

### `git log`
- Lista los commits alcanzables siguiendo los enlaces a los padres, del más nuevo al más viejo.
  Fuente: https://git-scm.com/docs/git-log (DESCRIPTION)
  > "List commits that are reachable by following the `parent` links from the given commit(s) ... The output is given in reverse chronological order by default."
- La salida por defecto muestra hash, autor (nombre y email), fecha y mensaje.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History
  > "this command lists each commit with its SHA-1 checksum, the author's name and email, the date written, and the commit message."
- `--oneline`: Fuente: https://git-scm.com/docs/git-log
  > "This is a shorthand for `--pretty=oneline --abbrev-commit` used together."
- `--graph`: Fuente: https://git-scm.com/docs/git-log
  > "Draw a text-based graphical representation of the commit history on the left hand side of the output."
- `--all` incluye todas las refs (todas las ramas, también las `origin/*`) además de HEAD. Fuente: https://git-scm.com/docs/git-log (`--all`). Combinación habitual: `git log --oneline --graph --all`.
- Las decoraciones (nombres de rama junto a los commits) salen por defecto **solo si la salida es una terminal** (`log.decorate` = `auto`).
  Fuente: https://git-scm.com/docs/git-log (`--decorate`): "Default to configuration value of `log.decorate` if configured, otherwise, `auto`."
- `-p` muestra el diff de cada commit y `-<n>` limita la cantidad.
  Fuente: https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History.

### `git diff`
- `git diff` sin argumentos compara el **working tree con el index**, es decir, lo que todavía no stageaste.
  Fuente: https://git-scm.com/docs/git-diff (DESCRIPTION)
  > "This form is to view the changes you made relative to the index (staging area for the next commit). In other words, the differences are what you could tell Git to further add to the index but you still haven't."
- `git diff --staged` (sinónimo de `--cached`) compara el **index con el último commit (HEAD)**.
  Fuente: https://git-scm.com/docs/git-diff
  > "This form is to view the changes you staged for the next commit relative to the named <commit>. ... if you do not give <commit>, it defaults to `HEAD`. ... `--staged` is a synonym of `--cached`."
- `git diff HEAD` compara el working tree con el último commit, o sea, todo lo que cambió desde el último commit, esté stageado o no.
  Fuente: https://git-scm.com/docs/git-diff (EXAMPLES): "`git diff HEAD` # Changes in the working tree since your last commit."
- Fuente en español: https://git-scm.com/book/es/v2/Fundamentos-de-Git-Guardando-cambios-en-el-Repositorio
  > "Es importante resaltar que al llamar a `git diff` sin parámetros no verás los cambios desde tu última confirmación - solo verás los cambios que aun no están preparados. Esto puede ser confuso porque si preparas todos tus cambios, `git diff` no te devolverá ninguna salida."

---

## 5. Configuración inicial mínima

- Comandos. Fuente: https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup (sección "Your Identity")
  ```
  git config --global user.name "Nombre Apellido"
  git config --global user.email tu@email.com
  ```
  > "This is important because every Git commit uses this information, and it's immutably baked into the commits you start creating"
- Niveles: `--system` (todo el equipo), `--global` (tu usuario: `~/.gitconfig`) y `--local` (`.git/config`, el valor por defecto). El nivel más específico tiene prioridad.
  Fuente: misma página, sección "First-Time Git Setup": "Each level overrides values in the previous level, so values in `.git/config` trump those in `[path]/etc/gitconfig`."
- Para verificar: `git config user.name` o `git config --list --show-origin` (misma página, "Checking Your Settings").
- `user.name` **no** es tu usuario de GitHub ni sirve para autenticarte: es el nombre que queda grabado en cada commit.
  Fuente: https://git-scm.com/docs/gitfaq ("What should I put in user.name?")
  > "This configuration doesn't have any effect on authenticating to remote services; for that, see `credential.username`"
- Si no configurás nada, Git intenta deducir la identidad de la variable `EMAIL` o del usuario y host del sistema.
  Fuente: https://git-scm.com/docs/git-commit (sección COMMIT INFORMATION): "or, if not present, the environment variable `EMAIL`, or, if that is not set, system user name and the hostname".
- GitHub asocia los commits a tu cuenta **por el email**. Ese email tiene que estar agregado en tu cuenta (o podés usar la dirección `noreply` que da GitHub). Cambiarlo no afecta a los commits anteriores.
  Fuente: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address
  > "Any commits you made prior to changing your commit email address are still associated with your previous email address."
- Opcional moderno: rama inicial `main` para repos nuevos con `git init`.
  - Fuente: https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup (sección "Your default branch name"): "From Git version 2.28 onwards, you can set a different name for the initial branch." → `git config --global init.defaultBranch main`
  - O por repo: `git init -b main`. Fuente: https://git-scm.com/docs/git-init/2.52.0 (aplica a 2.53), opción `-b/--initial-branch`:
    > "If not specified, fall back to the default name (currently `master`, but this will change to `main` when Git 3.0 is released)."

---

## 6. Errores típicos de principiantes en este bloque

1. **Creer que `commit` sube a GitHub.** El commit es local y hace falta `push`. Fuentes: Pro Git 1.3 ("Committed means that the data is safely stored in your local database"), https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F; GitHub "git push updates the remote repository with any commits made locally", https://docs.github.com/en/get-started/using-git/about-git.
2. **Editar un archivo después de `git add` y commitear pensando que entra la última versión.** Entra la versión del momento del `add`. Fuente: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository ("Git stages a file exactly as it is when you run the `git add` command.").
3. **Usar `git commit -a` esperando que incluya archivos nuevos.** No los incluye. Fuente: https://git-scm.com/docs/git-commit (`-a`). Pro Git además advierte que `-a` puede meter cambios no deseados ("sometimes this flag will cause you to include unwanted changes"), https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository (sección "Skipping the Staging Area").
4. **Correr `git diff`, no ver nada y concluir que "no hay cambios"**, cuando en realidad está todo stageado. Fuente: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository ("If you've staged all of your changes, `git diff` will give you no output.").
5. **Agregar al `.gitignore` un archivo que ya estaba commiteado** y esperar que Git lo deje de seguir. Hay que hacer `git rm --cached <archivo>`. Fuente: https://git-scm.com/docs/gitignore ("Files already tracked by Git are not affected" y NOTES: "To stop tracking a file that is currently tracked, use git rm --cached").
6. **Usar la contraseña de GitHub al clonar o pushear por HTTPS.** No funciona: se usa un token o un credential manager. Fuente: https://docs.github.com/en/get-started/git-basics/about-remote-repositories.
7. **No configurar `user.email`, o usar uno que no está en la cuenta de GitHub.** Los commits no aparecen asociados al perfil, y corregirlo no cambia los commits viejos. Fuente: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address.
8. **`git commit` sin `-m` abre vim y el usuario "queda atrapado".** Que abre el editor está documentado (Pro Git 2.2, "Committing Your Changes"), igual que se puede configurar `core.editor` (Pro Git 1.6, "Your Editor"). Que sea un error frecuente de principiantes: SIN FUENTE.
9. **Usar `git restore <archivo>` para "sacar del staging"** y terminar perdiendo cambios. Sin `--staged`, descarta los cambios del working tree. Fuente: https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things (advertencia "dangerous command").
10. **Creer que `origin/main` es el estado actual del servidor.** Es el estado de la última vez que te comunicaste con el remoto, así que "Your branch is up to date with 'origin/main'" puede estar desactualizado si no hiciste fetch. Fuente: https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches ("as long as you stay out of contact with your origin server, your origin/master pointer doesn't move"). El caso concreto del mensaje de `git status` como error típico: SIN FUENTE explícita.
11. **Clonar dentro de una carpeta existente con contenido.** Falla, porque la carpeta tiene que estar vacía. Fuente: https://git-scm.com/docs/git-clone (`<directory>`). Que sea un error frecuente: SIN FUENTE.
12. **Esperar que Git guarde una carpeta vacía.** SIN FUENTE en las fuentes primarias consultadas (gitfaq y gitignore no lo mencionan). No usar en el video, o buscar otra fuente.

---

## Simplificaciones seguras para un video de 1 minuto

- "Git guarda fotos (snapshots) de tu proyecto, y cada foto es un commit." Es seguro. Pro Git lo describe exactamente así. No hace falta mencionar que reusa archivos sin cambios.
- "Un commit tiene: la foto, quién lo hizo, el mensaje y cuál es el commit anterior. Se identifica con un código (hash)." Es seguro. Se omiten el committer y la fecha, pero no es falso.
- "Git trabaja en tu máquina, GitHub es donde se guarda la copia compartida y donde el equipo revisa cambios con pull requests." Es seguro.
- "Clonar baja TODO el repo con toda su historia y deja configurado el remoto `origin`." Es seguro en clones normales; `--depth` es la excepción.
- "El staging area es la 'sala de espera' de lo que va a entrar en el próximo commit." Es seguro: es la definición de Pro Git y de git-add.
- "`git diff` muestra lo que todavía no agregaste; `git diff --staged` muestra lo que va a entrar en el commit." Es seguro.
- "`git log --oneline --graph` te muestra la historia compacta y con las ramas dibujadas." Es seguro.
- "`user.name` y `user.email` son la firma que queda en cada commit." Es seguro, y conviene aclarar que no es login.
- "En GitHub la rama principal se llama `main`." Es seguro para repos nuevos de GitHub. Para `git init` local hay que aclarar que el default sigue siendo `master` hasta Git 3.0, salvo `-b main` o `init.defaultBranch`.
- "Para sacar algo del staging: `git restore --staged archivo`." Es seguro y es lo que sugiere el propio `git status` en Git moderno.

## Trampas (cosas que se suelen decir y son incorrectas o imprecisas)

- **"Git y GitHub son lo mismo."** Falso. GitHub aloja repos Git y agrega PRs, permisos, etc. Los PR no existen en Git.
- **"Git guarda diferencias (diffs) entre versiones."** Impreciso: conceptualmente guarda snapshots (Pro Git, "Snapshots, Not Differences"). Internamente comprime con packfiles/deltas, pero no conviene meterse en eso.
- **"Clonar baja solo la rama main."** Falso. Baja todas las ramas como `origin/*`, pero crea una sola rama local (git-clone DESCRIPTION).
- **"`origin` es un nombre especial o es GitHub."** Falso. Es solo el nombre por defecto del remoto (Pro Git 3.5).
- **"`master`/`main` es una rama especial."** Falso. Es una rama como cualquier otra (Pro Git 3.1).
- **"`git init` ya crea `main`."** Falso en Git 2.53 sin configuración: el fallback sigue siendo `master` hasta Git 3.0 (git-init 2.52.0). GitHub sí crea `main` en repos nuevos.
- **"`git diff` muestra todo lo que cambié desde el último commit."** Falso. Solo muestra lo no stageado; lo completo es `git diff HEAD`.
- **"`git commit` guarda los archivos como están en el disco."** Falso. Guarda el index. La excepción es `git commit <archivos>` o `-a`.
- **"`git commit -a` es lo mismo que `git add . && git commit`."** Falso. `-a` ignora los archivos nuevos (untracked).
- **"`user.name` tiene que ser tu usuario de GitHub" o "sirve para loguearte".** Falso (gitfaq).
- **"El hash es siempre SHA-1."** Impreciso. Es el default, pero Git soporta repos SHA-256 (`--object-format`). Para el video alcanza con "un código único (hash)".
- **"`git switch`/`git restore` son experimentales."** Fue cierto en 2.23. En la doc de 2.51+ (la que aplica a 2.53) ya no tienen esa leyenda.
- **"Con HTTPS ponés tu contraseña de GitHub."** Falso. Se usa un token o un credential manager (GitHub docs).
- **"`.gitignore` hace que Git deje de seguir un archivo."** Solo aplica a archivos no rastreados (gitignore docs).

## Diferencias entre fuentes (para tener en cuenta)

- **Rama por defecto:** Pro Git (1.6 y 3.1) dice que la rama por defecto es `master`. GitHub dice `main` para repos nuevos en GitHub. git-init dice "currently `master`, but this will change to `main` when Git 3.0 is released". No se contradicen porque hablan de cosas distintas (Git local vs GitHub), pero los ejemplos de Pro Git muestran `master` y conviene aclararlo en el video.
- **Definición de Git en GitHub:** "About GitHub and Git" (https://docs.github.com/en/get-started/start-your-journey/about-github-and-git) define Git solo como "a version control system that tracks changes to files", sin decir "distribuido". "About Git" (https://docs.github.com/en/get-started/using-git/about-git) sí lo dice. No es una contradicción, solo distinto nivel de detalle.
- **Traducción de "tracked":** la traducción al español de Pro Git define "rastreados" como los archivos "que estaban en la última instantánea" y omite "as well as any newly staged files", que sí está en la versión en inglés. Para esta definición conviene usar la versión en inglés.
- **Nombre de las áreas:** Pro Git en inglés dice "working tree" y en español "directorio de trabajo". Los manuales usan "working tree" e "index". La traducción al español del libro dice que se está volviendo estándar llamarlo "área de preparación", mientras que los mensajes de Git siguen diciendo "staged"/"index". Conviene mostrar ambos términos.
