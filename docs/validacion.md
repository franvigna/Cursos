# Validación antes de renderizar

```
npm run validar -- <curso> <NN>
```

Sale con código 1 si hay errores, y `npm run render` no renderiza. Cada regla viene de un error que ya pasó
(heredado de `videosProgramacion`) o que en un curso no puede pasar.

| ID | Qué revisa | Cómo se evita |
|---|---|---|
| E01 | Cada subtítulo encuentra su palabra en `voz-tiempos.json` y entra en orden dentro de su clip | Si la palabra se repite en el clip, indicar `n` (0 = primera) |
| E02 | El subtítulo dice lo que se dice en ese momento (error < 50 % de coincidencia, aviso < 75 %) | Escribir los subtítulos desde la transcripción. Comandos y términos en inglés: `sinVerificar: true` y revisar el clip a mano |
| E03 | Dos subtítulos no están en pantalla a la vez (más de 3 frames) | Un subtítulo termina cuando entra el siguiente de su clip |
| E07 | Duración: aviso por encima de 75 s, error por encima de 100 s (o de `TOPE_SEGUNDOS` en `Tiempos.ts`, solo por decisión del usuario) | Si pasa de 75 s, ¿son dos capítulos? |
| E08 | Todo comando de `COMANDOS` (`Eventos.ts`) está en `verificacion.json` | Agregarlo a `verificacion.sh` y correr `npm run verificar`. Además, `bloque()` falla en el render si el comando no está |

`validar` corre también los criterios de calidad (`docs/criterios-calidad.md`).

## Lo que se revisa en stills (no lo ve el script)

`npm run stills -- <curso> <NN> [frames]` saca cada frame en desktop y mobile (`output/stills/`). Sin frames, usa
los sugeridos por `npm run eventos -- <curso> <NN> --stills`. Mirar:

1. Cada cambio de escena y el frame final de cada escena, en los dos formatos.
2. La terminal con más líneas: nada se sale ni se corta.
3. Los diagramas en mobile, achicados al 40 %: ¿se leen las ramas, las cajas, los rótulos?
4. Los subtítulos más largos: entran en dos líneas en mobile.

## Si aparece un error nuevo

Fila nueva en esta tabla con el capítulo donde pasó, la regla en `scripts/validar/nucleo.ts` y una nota en
`docs/automatizacion.md`.
