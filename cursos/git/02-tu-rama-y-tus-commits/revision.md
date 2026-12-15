# Revisión · git 02

Hallazgos de los tres revisores (skill revisar-capitulo, 2026-12-15) y qué se hizo con cada uno. Técnica = exactitud
técnica, Pedagogía, Consistencia = consistencia y forma. Cada hallazgo se verificó contra el log, las notas o una
prueba local antes de decidir.

| Revisor | Hallazgo | Decisión | Motivo |
|---|---|---|---|
| Pedagogía | `main` aparece en pantalla y nadie lo nombra; no se dice que al clonar quedás en main | Aplicado | Frase 4 nueva; `main` al glosario (fuente A, rama por defecto) |
| Pedagogía | HEAD se usa en diagramas y en los marcadores del 04 sin presentarse | Aplicado | Marcador "HEAD = donde estás parado" en la frase 4; HEAD al glosario; el 04 lo explica con la voz |
| Pedagogía | Capítulo cargado; ramas protegidas se repiten en el 05 | Aplicado | Sale la frase de ramas protegidas (queda en el 05, donde importa) |
| Pedagogía + Consistencia | "untracked" y "ahead" sin glosario | Aplicado | untracked al glosario; los dos traducidos en pantalla |
| Pedagogía | Regla práctica sin acción si estás en otra rama | Aplicado | Frase 12: "Si no es la tuya, git switch Develop-FV." |
| Pedagogía | "guarda la foto" con artículo definido | Aplicado | "guarda una foto del proyecto" |
| Pedagogía | Supuesto de ramas Develop-XX existentes sin confirmar (bloqueante) | Pendiente del usuario | Se pregunta al entregar; queda en Notas con el plan B verificable |
| Técnica | `--guess` necesita que `origin/Develop-FV` ya esté en tu repo local | Aplicado | Nota: si la rama se crea después del clone, `git fetch` antes |
| Técnica | `git branch -r` del sandbox no tenía dev, test, prod | Aplicado | `_base.sh` crea dev, test y prod; log regenerado |
| Técnica | Prompt antes del switch | Aplicado | `web (main) $` |
| Consistencia | Facundo en tercera persona contra "vos" | Aplicado | "En el ejemplo, la tuya es Develop-FV." |
| Consistencia | "commitear" no es la forma del glosario | Aplicado | "hacer un commit"; regla de verbos en curso.md |
| Consistencia | "conectada a esa" vago | Aplicado | "Git la crea conectada a la del remoto." |
| Pedagogía | Sacar `git branch -r` para aliviar carga | Descartado | Es la prueba visible de que tu rama existe en el remoto; se sacó la frase de protegidas en su lugar |
