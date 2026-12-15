# Revisión · git 01

Hallazgos de los tres revisores (skill revisar-capitulo, 2026-12-15) y qué se hizo con cada uno. Técnica = exactitud
técnica, Pedagogía, Consistencia = consistencia y forma. Cada hallazgo se verificó contra el log, las notas o una
prueba local antes de decidir.

| Revisor | Hallazgo | Decisión | Motivo |
|---|---|---|---|
| Técnica + Pedagogía | Falta `cd web`: `git remote -v` fuera de la carpeta da `fatal: not a git repository` | Aplicado | Verificado. `cd web` pasa a `cmd` en la verificación y se muestra (frase 11) |
| Pedagogía | La regla práctica (pull.rebase) repetía la demo y no era accionable | Aplicado | Regla nueva: entrar a la carpeta del repo; se muestra el `fatal` real (`cmd_falla git status`) |
| Pedagogía | pull.rebase adelanta merge, que se ve en el 03 | Aplicado | Frase 8: "para cuando traigas cambios de otros", sin explicar merge |
| Pedagogía | "commit" sin definir en la frase de la firma | Aplicado | Texto en pantalla "commit = una foto del proyecto" |
| Pedagogía | Dos comandos en una frase (user.name y user.email) | Aplicado | Separados en las frases 5 y 6 |
| Técnica | Prompt `web $` no es el de Git Bash | Aplicado | `web (main) $` después del `cd` (verificado con git-prompt.sh) |
| Técnica | La terminal real muestra progreso, columnas y avisos CRLF | Aplicado | Nota en guion y sección nueva en curso.md; no cambia la voz |
| Técnica | "Sin pull.rebase Git puede frenar": el instalador ya lo trae a nivel sistema | Sin cambio | La frase salió con la regla nueva; la decisión 1 del curso se mantiene |
| Consistencia | Flags dichos de forma distinta ("-v") | Aplicado | Convención en guion-framework: "git remote guion v" |
| Consistencia | "compu", "PC" y "máquina" mezclados | Aplicado | "compu" para la máquina local, "PC" solo contra la VDI; al glosario |
| Consistencia | Frase de origin larga y sin sujeto claro | Aplicado | "git remote guion v muestra el remoto de tu repo. Se llama origin." |
| Consistencia | Guía de pronunciación para grabar | Aplicado | Línea fija en el guion de grabación |
