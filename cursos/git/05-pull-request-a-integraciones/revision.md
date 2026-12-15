# Revisión · git 05

Hallazgos de los tres revisores (skill revisar-capitulo, 2026-12-15) y qué se hizo con cada uno. Técnica = exactitud
técnica, Pedagogía, Consistencia = consistencia y forma. Cada hallazgo se verificó contra el log, las notas o una
prueba local antes de decidir.

| Revisor | Hallazgo | Decisión | Motivo |
|---|---|---|---|
| Técnica + Pedagogía | La base de un PR nuevo es la rama por defecto: hay que cambiarla a integraciones | Aplicado | Fuente C (about-branches). Frase 7 "la cambiás a integraciones" y regla práctica nueva |
| Técnica | El equivalente en Azure del banner es Create a pull request | Aplicado | Fuente D §3; frase 8 |
| Técnica | "Merge pull request #N from ..." sin fuente | Aplicado | Mensajes del sandbox cambiados a texto propio del ejemplo; `git log` sale del video |
| Técnica + Pedagogía | Fast-forward sin explicar después de ver "Merge made by" | Aplicado | Frase 13 + glosario (fuente C2) |
| Técnica + Pedagogía | Continuidad: el pie de página ya estaba en tu rama desde el 03; mismo commit con otro hash | Aplicado | El 05 usa archivos nuevos (formulario, servicios). Decisión 8: cada capítulo es un ejemplo independiente |
| Técnica | "al día" ambiguo | Aplicado | "al día con la del remoto" |
| Pedagogía | Pasajes a dev, test y prod contradicen la decisión 3 | Aplicado | Sale de la voz; quedan como chips |
| Consistencia | "mergear" | Aplicado | "hace el merge"; regla de verbos |
| Consistencia + Pedagogía | El curso no cierra | Aplicado | Frase 16 de cierre con todo el recorrido |
| Consistencia | "llevá los commits de mi rama" cambia de persona | Aplicado | "un pedido para llevar los commits de tu rama" |
| Consistencia | Falta "botón" | Aplicado | "aparece el botón Compare and pull request" |
| Consistencia | "rama protegida" dicho de dos formas | Aplicado | "no acepta push directo", como el glosario |
| Pedagogía | Regla preventiva: traer integraciones antes del PR | Descartado | Con la regla de la base y la de conflictos ya hay dos; queda cubierta por la frase 15 |
| Pedagogía | Opción de Azure que borra la rama de origen al completar | Pendiente | Sin fuente verificada; nota para revisar con el líder técnico |
| Pedagogía | Rama por defecto del repo real | Pendiente del usuario | Se pregunta al entregar |
