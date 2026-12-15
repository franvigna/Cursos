# Revisión · git 04

Hallazgos de los tres revisores (skill revisar-capitulo, 2026-12-15) y qué se hizo con cada uno. Técnica = exactitud
técnica, Pedagogía, Consistencia = consistencia y forma. Cada hallazgo se verificó contra el log, las notas o una
prueba local antes de decidir.

| Revisor | Hallazgo | Decisión | Motivo |
|---|---|---|---|
| Técnica | "merge abort deja todo como estaba" repite una trampa (con cambios sin commitear puede no recuperarlos) | Aplicado | "cancela el merge y deja tu rama como estaba antes"; tarjeta: hacer un commit antes de un pull |
| Técnica + Pedagogía | Después del push no hay merge para abortar: el salto atrás parece un error | Aplicado | Verificado (`There is no merge to abort`). Tarjeta + terminal nueva con el conflicto; regla en guion-framework |
| Pedagogía | La edición no se ve y "la versión que va" sugiere elegir una sola | Aplicado | Recuadro de editor con tachado; "una versión, la otra o las dos combinadas" |
| Técnica | "Abrís el archivo" mientras se ve `cat` | Aplicado | "Mirás el archivo" |
| Pedagogía | HEAD sin presentar | Aplicado | "Arriba, donde dice HEAD, lo de tu rama" + glosario |
| Pedagogía | Resumen sin push | Aplicado | "add, commit y push" |
| Consistencia | "marcas" contra "marcadores" | Aplicado | "marcadores" en todo el capítulo y en el glosario |
| Consistencia | "CONFLICT" en la voz | Aplicado | "Git avisa que hay un conflicto" |
| Consistencia | Facundo en tercera persona | Aplicado | "Vos y Martina..." |
| Consistencia | "lo hacés de nuevo" ambiguo | Aplicado | "repetís el pull" |
| Técnica | El rojo de CONFLICT no lo pone Git | Aplicado | Nota (es del diseño, `tonoDe`) |
