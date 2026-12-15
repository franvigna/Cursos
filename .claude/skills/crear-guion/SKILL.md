---
name: crear-guion
description: Escribe el guion de un capítulo de ~1 minuto (objetivo, concepto, demostración, regla práctica, resumen) con storyboard por frase y guion de grabación, apoyado en la verificación de comandos y las fuentes. Usar al escribir o reescribir el guion de un capítulo.
---

# Crear el guion de un capítulo

Metodología voz primero: Claude entrega un guion base, el usuario lo reescribe a su forma de hablar y lo graba; la
animación se ajusta después a su voz.

## Antes de escribir

Leer `cursos/<curso>/curso.md` (temario, glosario, decisiones), `docs/guion-framework.md`, las notas de
`investigacion/` del tema y los guiones del capítulo anterior y del siguiente (para no repetir ni anticipar).

## Pasos

1. **Verificación primero.** Escribir `verificacion.sh` con los comandos en el orden en que se ven y correr
   `npm run verificar -- <curso> <NN>`. Leer el log: el guion describe lo que de verdad sale (mensajes, hashes, ramas).
2. **Idea única y objetivo** en una frase cada uno. Si no entran en una frase, el capítulo tiene dos ideas.
3. **Storyboard por frase** en `guion.md` (plantilla en `cursos/_template-capitulo/previo/guion.md`): fase, voz, qué
   se ve (diagrama y terminal) y texto en pantalla. Cada frase dispara algo visible.
4. **Resumen en pantalla:** comandos del capítulo con una línea de qué hace cada uno, y el próximo capítulo.
5. **`audio/guion-grabacion.md`:** solo las frases, numeradas, con duración orientativa (2,7 palabras/s), por bloque.
6. **Checklist** del final de `guion.md`. Duración estimada alrededor de 60 s (hasta 75 s está bien).
7. Pasar el capítulo por la skill `revisar-capitulo` antes de entregarlo.

## Reglas del texto

- Rioplatense profesional: voseo, frases cortas, una idea por frase, sin chistes ni muletillas de redes.
- Términos técnicos en inglés, como figuran en el glosario. Comandos dichos como se escriben.
- Cada afirmación con fuente; las convenciones del equipo se dicen como tales ("en el equipo...").
- Nada que el capítulo no haya mostrado o que no esté en un capítulo anterior.
- Sin em-dashes ni símbolos raros en lo que se dice.
