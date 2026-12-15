---
name: revisar-capitulo
description: Revisión de calidad de uno o varios guiones de capítulo con tres revisores independientes (exactitud técnica, pedagogía, consistencia) en subagentes paralelos, y aplicación verificada de sus hallazgos. Usar después de escribir guiones y antes de entregarlos para grabar.
---

# Revisar capítulos

Los revisores reciben el material, no las conclusiones de Claude: así su lectura no queda anclada a la propia.

## Revisores (un subagente cada uno, en paralelo)

Brief común: rutas de `curso.md`, de los `guion.md` y `guion-grabacion.md` a revisar, de `verificacion.log` y de
las notas de `investigacion/`; que devuelvan una lista de hallazgos `{capítulo, frase #, problema, por qué, propuesta,
severidad (error | mejora)}` y no editen archivos.

1. **Exactitud técnica.** Cada afirmación contra las fuentes; cada comando y cada salida descrita contra
   `verificacion.log`; versiones y configuraciones asumidas; trampas de las notas que el guion repite.
2. **Pedagogía.** Una idea por capítulo; nada que no se haya visto antes (orden del temario); cada frase con su imagen;
   se entiende sin sonido; el objetivo se cumple; la regla práctica es accionable.
3. **Consistencia y forma.** Glosario (mismos términos en todos los capítulos), tono rioplatense profesional,
   duración estimada (palabras / 2,7), que `guion-grabacion.md` diga lo mismo que `guion.md`, transiciones entre
   capítulos ("Próximo capítulo" que coincide con el siguiente).

## Aplicar

1. Verificar cada hallazgo antes de aceptarlo (releer la fuente, mirar el log, correr el comando si hace falta).
2. Aplicar o descartar, y anotar cada uno en `revision.md` del capítulo con su motivo.
3. Si cambió un comando, volver a correr `npm run verificar`.
4. Si un hallazgo se repite en varios capítulos, convertirlo en regla: en `docs/guion-framework.md` o en el glosario.
