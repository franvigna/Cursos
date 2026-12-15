# Bloque E: complementos para los guiones (switch --guess, editor del merge, conflictos)

Citas tomadas al escribir los guiones de los 5 capítulos. Consultado: 2026-12-15, Git 2.53.0.windows.2.

## `git switch <rama>` cuando la rama existe solo en el remoto (capítulo 02)

Fuente: https://git-scm.com/docs/git-switch (OPTIONS, `--guess` / `--no-guess`)
> "If <branch> is not found but there does exist a tracking branch in exactly one remote (call it <remote>) with a
> matching name, treat as equivalent to"
> `$ git switch -c <branch> --track <remote>/<branch>`
> "`--guess` is the default behavior. Use `--no-guess` to disable it."

Verificado: `02-tu-rama-y-tus-commits/verificacion.log` (`Switched to a new branch 'Develop-FV'` +
`branch 'Develop-FV' set up to track 'origin/Develop-FV'.`).

## El merge abre el editor con un mensaje ya escrito (capítulos 03 y 04)

Fuente: https://git-scm.com/docs/git-merge (OPTIONS, `--edit, -e, --no-edit`); el mismo texto está en
https://git-scm.com/docs/git-pull (OPTIONS, "Options related to merging").
> "Invoke an editor before committing successful mechanical merge to further edit the auto-generated merge message,
> so that the user can explain and justify the merge."
> "The `--no-edit` option can be used to accept the auto-generated message (this is generally discouraged)."
> "Older scripts may depend on the historical behaviour of not allowing the user to edit the merge log message.
> They will see an editor opened when they run `git merge`."

Consecuencia para el guion: cuando `git pull` hace un merge con commit nuevo, en la terminal real se abre el editor con
el mensaje `Merge branch 'Develop-MP' of ...` ya escrito; se guarda y se cierra. La verificación corre con
`GIT_EDITOR=true` (acepta el mensaje sin abrir nada), así que el log no lo muestra: el guion lo dice con la voz.
El editor que se abre depende de la instalación (`core.editor`; Pro Git 1.6 "Your Editor").

**Cuándo se abre (prueba local, Git 2.53):** con un editor de prueba y `git pull --edit origin B`, el editor se abre
después de las líneas `From ...` / `* branch ...` y antes de `Merge made by the 'ort' strategy.` y el diffstat. Sin
terminal interactiva (como en la verificación) no se abre: `--edit` es el default solo con terminal.

## `git merge --abort` (capítulo 04)

Fuente: https://git-scm.com/docs/git-merge (DESCRIPTION)
> "`git merge --abort` will abort the merge process and try to reconstruct the pre-merge state."

Verificado: después de `git merge --abort`, `git status` da `nothing to commit, working tree clean`
(`04-resolver-un-conflicto/verificacion.log`). `git status` en pleno conflicto lo sugiere él mismo:
`(use "git merge --abort" to abort the merge)`.

## Cómo se ven los marcadores (capítulo 04)

Fuente: https://git-scm.com/docs/git-merge (HOW CONFLICTS ARE PRESENTED)
> "The area where a pair of conflicting changes happened is marked with markers <<<<<<<, =======, and >>>>>>>."
> "The part before the ======= is typically your side, and the part afterwards is typically their side."

Verificado: con `git pull origin Develop-MP` el marcador de abajo muestra el hash completo del commit que entra
(`>>>>>>> f1ac4639...`), no el nombre de la rama. El de arriba dice `HEAD`.
