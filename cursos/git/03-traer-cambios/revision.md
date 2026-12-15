# Revisión · git 03

Hallazgos de los tres revisores (skill revisar-capitulo, 2026-12-15) y qué se hizo con cada uno. Técnica = exactitud
técnica, Pedagogía, Consistencia = consistencia y forma. Cada hallazgo se verificó contra el log, las notas o una
prueba local antes de decidir.

| Revisor | Hallazgo | Decisión | Motivo |
|---|---|---|---|
| Técnica | El editor se abre entre `From ...` y `Merge made by`, no después | Aplicado | Verificado con un editor de prueba y `--edit`. Salida en dos tramos con el editor en el medio; regla en guion-framework |
| Técnica + Pedagogía | "En tu terminal se abre el editor": depende de `core.editor`; Vim traba a quien no lo conoce | Aplicado en parte | Voz: "Se abre tu editor". Qué editor usa el equipo queda para el usuario (Notas) |
| Pedagogía | Commit sin `git add` visible contradice el ciclo del 02 | Aplicado | `git add pie.html` pasa a `cmd` y se ve |
| Pedagogía | Diferencia entre `git pull` y `git pull origin <rama>` recién en el resumen | Aplicado | Frase 3 (pull origin y una rama) y frase 10 (git pull trae lo nuevo de tu rama) |
| Técnica + Pedagogía | "Otra máquina" no aplica: PC con GitHub y VDI con Azure DevOps | Aplicado | Se saca la causa de la voz; queda "en el remoto hay commits que vos no tenés" |
| Técnica | Alternativa: commit de un conflicto resuelto en la web del PR | Descartado | Adelanta el capítulo 05 |
| Pedagogía | Regla práctica larga (unos 20 s), al borde de segunda idea | Aplicado | Bajó a 3 frases; el pull del rechazo se muestra sin narrar el editor |
| Pedagogía | Hueco: hacer un commit antes de un pull | Aplicado | Línea en la tarjeta de resumen (fuente C: "always commit or stash your changes before running git merge") |
| Consistencia | Frase 9 de 23 palabras | Aplicado | Partida y acortada |
| Consistencia | "push con force" | Aplicado | "Nunca uses git push force" (convención de flags) |
| Consistencia | "Próximo" sin decir conflicto | Aplicado | "resolver un conflicto, cuando dos cambios tocan la misma línea" |
| Consistencia | Falta el `git push` exitoso en el encabezado | Aplicado | Agregado |
| Técnica | Hashes cambiaron al mostrar `git add` | Aplicado | Storyboard con los hashes del log nuevo (`1a868ed`, `78cc30b..eaf6361`) |
