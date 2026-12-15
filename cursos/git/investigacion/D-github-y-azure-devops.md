# Bloque D: interfaces web de GitHub y Azure DevOps (Azure Repos)

Investigación con fuentes primarias (learn.microsoft.com/azure/devops/repos y docs.github.com). Consultado: 2026-12-15.
Alcance: solo lo que el curso dice de las interfaces web (clonar, pull requests, ramas protegidas, lock). Los comandos de Git están en los bloques A a C.
Las citas se tomaron de las versiones en inglés. Las páginas de Microsoft Learn existen en español cambiando `/en-us/` por `/es-es/`; las de GitHub cambiando `/en/` por `/es/`. Los nombres de botones se citan en inglés porque así aparecen en la UI si el idioma está en inglés.

---

## 1. Clonar desde Azure Repos

- **Dónde está el botón:** en el navegador, abrir el proyecto, ir a **Repos > Files** y elegir **Clone**. Se abre el popup **Clone Repository**, desde donde se copia la URL.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/clone (sección "Get the clone URL of an Azure Repos Git repo").
  > "choose **Repos** > **Files** to open the **Files** view."
  > "In the **Files** view, choose **Clone** to launch the **Clone Repository** popup."
  > "Copy the clone URL from the **Clone Repository** popup."
- **Formato de la URL:** la doc da el formato del proyecto y un ejemplo de clone URL. El ejemplo trae el nombre de la organización **antes de la arroba** (`{org}@dev.azure.com`).
  Fuente: misma página, nota de la sección anterior:
  > "the format for the project URL is `dev.azure.com/{your organization}/{your project}`."
  Fuente: misma página, sección "Clone any Git repo", pestaña "Git Command Line":
  > `git clone https://fiber-teams@dev.azure.com/fiber-teams/FiberTests/_git/FiberTests C:\Repos\FiberTests`
  Es decir: `https://{org}@dev.azure.com/{org}/{proyecto}/_git/{repo}`. La forma sin `{org}@` (`https://dev.azure.com/{org}/{proyecto}/_git/{repo}`) no aparece escrita textualmente en esta página. SIN FUENTE explícita para la forma sin arroba (en la práctica es la misma URL sin el nombre de usuario, pero la doc no lo dice).
- **`git clone` funciona igual:** la doc usa el `git clone <clone URL>` normal, el mismo que para cualquier repo, y aclara que el remoto queda como `origin`.
  Fuente: misma página, sección "Clone any Git repo", pestaña "Git Command Line":
  > "At the command prompt, run the Git clone command with the clone URL of the remote repo."
  > "When you clone a remote repository, Git assigns the alias `origin` as shorthand for the URL of the remote repo you cloned."
  La misma página dice que el remoto puede ser Azure Repos, GitHub u otro: "The remote repo can be an **Azure Repos** Git repo, a **GitHub** repo, or other hosted Git repo."
- **Autenticación por HTTPS (una línea):** Git Credential Manager viene con Git for Windows; la primera vez que te conectás te pide iniciar sesión con tu cuenta Microsoft o Microsoft Entra y después guarda un token. Los PAT siguen existiendo, pero Microsoft recomienda los tokens de Microsoft Entra.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/set-up-credential-managers (secciones "Install Git Credential Manager > Windows" y "Using the Git Credential Manager").
  > "Download and run the latest Git for Windows installer, which includes Git Credential Manager."
  > "When you connect to a Git repository from your Git client for the first time, the credential manager prompts for credentials. Provide your Microsoft account or Microsoft Entra credentials."
  > "Once authenticated, the credential manager creates and caches a token for future connections to the repo."
  Sección "Authentication options": "**Personal access tokens** - Available as an alternative. Use Microsoft Entra ID tokens when possible."
- **Dato a tener en cuenta:** el botón "Generate Git Credentials" del popup de clonado **ya no existe**.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/clone (Tip en "Get the clone URL of a GitHub repo"):
  > "The "Generate Git Credentials" button was removed in January 2025 to encourage the use of more secure authentication methods."

## 2. Clonar desde GitHub

- **Pasos y texto de la UI:** en la página principal del repo, botón **Code** (arriba de la lista de archivos). En el menú, debajo de **HTTPS**, se hace clic en el ícono de copiar que está al lado de la URL.
  Fuente: https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository (sección "Cloning a repository", pestaña web).
  > "Above the list of files, click **Code**."
  > "To clone the repository using HTTPS, under "HTTPS", click" (el ícono de copiar).
- **Comando:** `git clone` + la URL pegada.
  Fuente: misma página:
  > `git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY`
- Microsoft Learn describe lo mismo: "On the **GitHub** repository page, choose **Code** to launch the **Clone** popup. Copy the clone URL from the **Clone** popup."
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/clone (sección "Get the clone URL of a GitHub repo").
- Nota: la doc de GitHub dice "click the copy icon"; no le da nombre de texto al botón de copiar. No hay que decir "botón Copy" en el video, sino "el ícono de copiar".

## 3. Pull requests en Azure Repos

### Crear
- **Botón:** **Repos > Pull requests**, botón **New pull request** arriba a la derecha.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/pull-requests (sección "Create a PR from the Pull requests page").
  > "On the **Repos** > **Pull requests** page, select **New pull request** at upper right."
- **Rama origen y destino:** la doc las llama **source** y **target**. El paso de la UI dice "la rama con los cambios" y "la rama a la que querés integrar los cambios".
  Fuente: misma sección:
  > "Select the branch with the changes and the branch you want to merge the changes into, such as the main branch."
  Texto alternativo de la captura: "Screenshot of source and target branches for a P R in Azure Repos."
  Sección "Switch source and target branches of your pull request": ícono **Switch source and target branches**. Sección "Change the target branch of an active pull request": opción **Change target branch**.
  La UI muestra las dos ramas unidas por la palabra "into" (rama-origen **into** rama-destino), pero eso solo se ve en la captura; no está en el texto de la doc. SIN FUENTE textual para "into".
- **Atajo después de un push:** Azure Repos muestra un aviso con **Create a pull request** después de subir una rama.
  Fuente: misma página, sección "Create a PR from a pushed branch":
  > "After you push or update a feature branch, Azure Repos displays a prompt to create a PR."
  > "Select **Create a pull request** to go to a page where you can enter your PR details and create the PR."
- **Confirmar la creación:** botón **Create** (o **Create as draft** desde la flecha).
  Fuente: misma página, sección "Add or edit pull request title and description":
  > "When you're ready to have your changes reviewed, select **Create** to create the PR."
  Sección "Create draft PRs": "select the arrow next to **Create** and select **Create as draft**".

### Revisores
- Se agregan en la sección **Reviewers** (opcionales o requeridos).
  Fuente: misma página, sección "Add reviewers to a pull request":
  > "You can add reviewers in the **Reviewers** section of a new or existing PR."
  > "On the **New pull request** page, under **Reviewers**, select **Search users and groups to add as reviewers**."

### Aprobar
- Cada revisor vota desde un menú desplegable. Opciones: **Approve**, **Approve with suggestions**, **Wait for author**, **Reject**, **Reset feedback**. Aprobar **no** completa el PR.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/review-pull-requests (sección "Vote on PR changes").
  > "**Approve**: Approves the proposed changes in the PR. This option is a vote and doesn't complete the PR."
  > "**Wait for author**: ... If a required reviewer sets this option, the vote blocks PR approval."
  > "**Reject**: Indicates that the changes aren't acceptable. ... If a required reviewer sets this option, the vote blocks PR approval."

### Completar y tipos de merge
- **Botón:** **Complete** arriba a la derecha. Su menú también tiene **Set auto-complete**, **Mark as draft** y **Abandon**. Después se confirma con **Complete merge**.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/complete-pull-requests (sección "Complete a pull request", pestaña Browser).
  > "Select **Complete** at upper right to complete the PR."
  > "**Complete**: Complete the PR now, and merge the changes to the target branch."
  > "Select **Complete merge**."
- **Tipos de merge** (en el panel **Complete pull request**, debajo de **Merge type**):
  > "**Merge (no fast forward)**: Merge with a non-linear history that preserves all commits."
  > "**Squash commit**: Merge with a linear history that combines all source commits into a single commit on the target"
  > "**Rebase and fast-forward**: Rebase the source commits onto the target and fast-forward."
  > "**Semi-linear merge**: Rebase source commits onto the target and create a two-parent merge."
  Las branch policies pueden limitar qué tipos se permiten ("Limit merge types"): https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies (sección "Limit merge types").
- **Opción de borrar la rama:** "**Delete <branch name> after merging**: Delete the PR's source branch after merging." (misma página).
- **Cuál es el default:** SIN FUENTE explícita. La doc no dice "default" en la lista de tipos. **Merge (no fast forward)** aparece primero, y otra sección de la misma página describe el merge commit como lo que pasa al completar: "When you complete a PR, Git adds a new *merge commit* to the end of the main branch." (sección "Check merge changes"). La preselección real puede cambiar según las policies de la rama.

## 4. Pull requests en GitHub

### Crear
- **Botón:** el banner amarillo **Compare & pull request** que aparece arriba de la lista de archivos después de subir una rama.
  Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request (sección "Creating the pull request", pestaña web).
  > "Above the list of files, in the yellow banner, click **Compare & pull request** to create a pull request for the associated branch."
  El botón **New pull request** de la pestaña Pull requests no se menciona en esta página. SIN FUENTE en esa página.
- **base y compare** (nombres confirmados):
  > "Use the *base* branch dropdown menu to select the branch where you want to merge your changes"
  > "then, use the *compare* branch dropdown menu to choose the topic branch where you made your changes."
  En otras palabras: **base** = destino (por ejemplo `main`), **compare** = tu rama con cambios.
- **Confirmar la creación:**
  > "To create a pull request that is ready for review, click **Create Pull Request**."
  > "To create a draft pull request, use the drop-down and select **Create Draft Pull Request**, then click **Draft Pull Request**."
  (La doc escribe "Create Pull Request" con mayúsculas; en la UI el botón suele leerse "Create pull request".)

### Revisores
- En la barra lateral derecha, **Reviewers**; para un revisor sugerido, **Request** al lado de su nombre.
  Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/requesting-a-pull-request-review (sección "Requesting reviews from collaborators and organization members").
  > "To request a review from a suggested person under **Reviewers**, next to their username, click **Request**."
  > "Optionally, to request a review from someone other than a suggested person, click **Reviewers**."

### Aprobar
- En la pestaña **Files changed**, **Review changes**, se elige **Comment**, **Approve** o **Request changes**, y después **Submit review**.
  Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request (sección "Submitting your review").
  > "Select **Approve** to submit your feedback and approve merging the changes proposed in the pull request."
  > "Select **Request changes** to submit feedback that must be addressed before the pull request can be merged."

### Mergear
- **Botón:** **Merge pull request**, que se confirma con **Confirm merge**. El menú desplegable tiene **Create a merge commit**, **Squash and merge** y **Rebase and merge** (cada uno con su botón de confirmación: "Confirm squash and merge", "Confirm rebase and merge"). Al final se puede borrar la rama ("Optionally, delete the branch").
  Fuente: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/merging-a-pull-request (sección "Merging a pull request").
- **Default:** merge commit.
  Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github
  > "The default merge method creates a merge commit."
  El dueño del repo puede desactivar métodos, así que el botón puede decir otra cosa en un repo dado.

## 5. Ramas bloqueadas (protección)

### Azure Repos: branch policies
- **Dónde:** **Repos > Branches**, el ícono **More options** al lado de la rama y **Branch policies**.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies (sección "Open branch policy settings").
  > "Select the **More options** icon next to the branch, and then select **Branch policies**."
- **Efecto general (requerir PR):**
  Fuente: misma página, introducción:
  > "You can't delete a branch with required policies configured, and all changes must go through pull requests (PRs)."
- **Mínimo de revisores:** **Require a minimum number of reviewers**, en **On**, con el número requerido. Opciones: **Allow requestors to approve their own changes**, **Prohibit the most recent pusher from approving their own changes**, **Allow completion even if some reviewers vote to wait or reject**.
  Fuente: misma página, sección "Set a minimum reviewer policy".
  > "Require approval from a minimum number of reviewers before a pull request can complete."
  > "Select **Allow requestors to approve their own changes** to allow a PR's creator to vote on its approval. Otherwise, the creator can still vote **Approve** on the PR, but their vote doesn't count toward the minimum number of reviewers."
- **Push directo bloqueado:**
  Fuente: misma página, sección "Troubleshoot branch policies > Can I push changes directly to branches that have branch policies?":
  > "You can't push changes directly to branches with *required* branch policies unless you have permissions to bypass branch policies. You can only make changes to these branches through pull requests. You can push changes directly to branches that have *optional* branch policies, if they have no required branch policies."
- **Quién puede saltear la policy:** el permiso **Bypass policies when pushing**.
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-permissions (tabla de permisos):
  > "**Bypass policies when pushing**: Users with this permission can push to a branch that has branch policies enabled. When a user with this permission makes a push that would override branch policy, the push automatically bypasses branch policy with no opt-in step or warning."
- **Mensaje de error de `git push` (TF402455):** SIN FUENTE. No aparece en la documentación de Azure Repos consultada (branch-policies, branch-permissions, lock-branches, pull-requests, complete-pull-requests). Una búsqueda en learn.microsoft.com solo devolvió hilos de Q&A y sitios de terceros, que no son fuentes válidas para este curso. El texto "TF402455: Pushes to this branch are not permitted; you must use a pull request to update this branch." es el que circula, pero **no está documentado** en una fuente primaria. Si se muestra en el video, que sea capturado de una prueba real en la VDI, no citado de la doc.

### GitHub: branch protection rules y rulesets
- **Qué hacen:**
  Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
  > "You can protect important branches by setting branch protection rules, which define whether collaborators can delete or force push to the branch"
  Sección "Require pull request reviews before merging":
  > "If you enable required reviews, collaborators can only push changes to a protected branch via a pull request that is approved by the required number of reviewers with write permissions."
- **Dónde se configura (nombres de la UI):** **Settings > Branches** (sección "Code, planning, and automation" de la barra lateral), **Add classic branch protection rule**, **Branch name pattern**, **Require a pull request before merging**, **Require approvals**, **Required number of approvals before merging**, **Do not allow bypassing the above settings**, **Create**.
  Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule (sección "Creating a branch protection rule").
- **Admins:** por defecto la regla no aplica a quien tiene permisos de admin, salvo que se marque "Do not allow bypassing the above settings".
  Fuente: about-protected-branches, sección "Do not allow bypassing the above settings":
  > "By default, the restrictions of a branch protection rule do not apply to people with admin permissions to the repository"
- **Rulesets:** son la alternativa más nueva y conviven con las branch protection rules.
  Fuente: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
  > "Rulesets help you to control how people can interact with branches and tags in a repository."
  > "Multiple rulesets can apply to the same branch at the same time, while only one branch protection rule applies."
  Si hay conflicto, "the most restrictive version of the rule applies."
- **Mensaje de error al pushear a una rama protegida (documentado):** prefijo `GH006: Protected branch update failed`.
  Fuente: https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks
  > "If required status checks have not passed, pushing to a protected branch returns an error similar to this."
  ```
  remote: error: GH006: Protected branch update failed for refs/heads/main.
  remote: error: Required status check "ci-build" is failing
  ```
  Fuente: about-protected-branches (ejemplo para un merge con revisiones pendientes o rechazadas):
  ```
  remote: error: GH006: Protected branch update failed for refs/heads/main.
  remote: error: Changes have been requested.
  ```
  La segunda línea cambia según la regla que falla. La línea `! [remote rejected] main -> main (protected branch hook declined)` **no aparece** en docs.github.com: SIN FUENTE. El texto "pre-receive hook declined" de la doc de GitHub Enterprise Server corresponde a otra cosa (hooks del administrador del servidor), así que no hay que mezclarlo.

## 6. Lock branch en Azure Repos

- **Qué es:** pone la rama en solo lectura para los demás. Bloquea commits nuevos de otros usuarios y cambios en la historia, pero no impide clonar ni hacer fetch. Se hace desde **Repos > Branches**, con **...** al lado de la rama y **Lock** (o **Unlock**).
  Fuente: https://learn.microsoft.com/en-us/azure/devops/repos/git/lock-branches
  > "Locking a branch prevents other users from changing the existing commit history. Locking also blocks any new commits from being added to the branch by others."
  > "Locking is ideal for preventing new changes that might conflict with an important merge or to place a branch into a read-only state."
  > "Locking doesn't prevent cloning of a repo or fetching updates made in the branch into your local repo."
- **Diferencia con las policies (una línea):** el lock congela la rama (nadie más puede subir nada, ni siquiera por PR), mientras que las policies dejan entrar cambios pero solo a través de un PR que cumpla las reglas. La doc recomienda usar policies y PRs para revisar cambios: "Use branch policies and pull requests with locking to ensure that changes in a branch get reviewed before they get merged".
  Nota: que el lock bloquee también el completado de PRs no lo dice la doc textualmente. "Blocks any new commits from being added to the branch by others" lo implica, pero hay que tomarlo como inferencia.

---

## Simplificaciones seguras para un video de 1 minuto

- **Clonar es igual en los dos:** "Botón (Clone en Azure, Code en GitHub), copiás la URL HTTPS y hacés `git clone <URL>`". El comando es el mismo y el remoto queda como `origin` (fuente: learn clone, "Clone any Git repo").
- **La primera vez te pide iniciar sesión** y después Git lo recuerda (Git Credential Manager, que viene con Git for Windows). Vale para los dos.
- **PR = "quiero llevar mi rama a main".** Azure: source → target. GitHub: compare → base. Se puede decir "rama de origen y rama de destino" y mostrar en pantalla los nombres de cada plataforma.
- **Flujo común:** crear PR → revisores → **Approve** → mergear (**Complete** en Azure, **Merge pull request** en GitHub). Aprobar no mergea: son dos pasos.
- **Los dos ofrecen las mismas tres ideas de merge:** merge commit, squash y rebase (Azure suma "Semi-linear merge"). En los dos el merge commit es lo esperable por defecto (en GitHub está documentado; en Azure se deduce de la doc).
- **Rama protegida:** "En main no se puede hacer push directo: tenés que pasar por un PR". Vale para Azure (branch policy requerida) y GitHub (protección con PR requerido), con la salvedad de los permisos de bypass y de admin.
- **Lock (solo Azure):** "candado temporal, la rama queda de solo lectura".

## Trampas

- **URL de Azure con `{org}@`:** la URL que copia el popup puede venir como `https://{org}@dev.azure.com/{org}/{proyecto}/_git/{repo}`. Si el video muestra la forma sin arroba, conviene aclarar que "puede verse un poco distinta". La forma sin arroba no está textual en la doc.
- **"Generate Git Credentials" ya no existe** (se quitó en enero de 2025). No hay que mostrarlo ni nombrarlo.
- **PAT:** no conviene presentarlo como el camino principal. Microsoft recomienda tokens de Microsoft Entra y GCM; el PAT es una "alternativa".
- **TF402455 y "protected branch hook declined" no están documentados** en las fuentes primarias. Si el video los muestra, que sea una captura real, no algo inventado. El único mensaje documentado es el de GitHub: `remote: error: GH006: Protected branch update failed for refs/heads/main.`
- **El error de GitHub tiene una segunda línea que cambia** ("Changes have been requested", "Required status check ... is failing"). No hay que decir que siempre es igual.
- **Policies opcionales no bloquean el push** en Azure: solo las *required*. Y quien tiene "Bypass policies when pushing" puede pushear igual, **sin aviso**.
- **En GitHub, los admins saltean la protección por defecto,** salvo "Do not allow bypassing the above settings". Si el instructor es admin y prueba el push, puede que no vea el error.
- **"Approve" no mergea** en ninguna de las dos plataformas.
- **Nombres al revés:** en GitHub "base" es el destino y "compare" es tu rama. Es fácil confundirse porque "base" suena a "de donde parto".
- **"Into" en Azure** se ve en la UI pero no figura en el texto de la doc. Si se menciona, que sea mostrando la pantalla.
- **Default de merge en Azure:** no lo afirmes como dato documentado. Además, las policies ("Limit merge types") pueden cambiar qué opciones aparecen.
- **Lock ≠ policy:** el lock no es una forma de "requerir PR". Si se lockea main, tampoco entran PRs de otros (inferencia, ver sección 6). No hay que presentarlo como mecanismo de revisión.
- **Branch protection rules vs rulesets:** la UI nueva de GitHub empuja los rulesets, y el botón clásico ahora se llama "Add classic branch protection rule". Si se muestra la UI, puede no coincidir con tutoriales viejos ("Add rule").
