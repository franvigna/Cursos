---
name: investigar-tema
description: Investigación rigurosa con fuentes primarias para un curso o un bloque de capítulos, orquestando subagentes en paralelo. Usar al empezar un curso nuevo, al armar o cambiar el temario, o cuando un guion necesita una afirmación sin fuente.
---

# Investigar un tema

Leer antes `docs/investigacion.md`. La meta es que cada frase de los guiones tenga una fuente primaria y que los
comandos se comporten en la máquina real como dice la fuente.

## Pasos

1. **Partir el tema en bloques** de 3 a 6 capítulos posibles (ej. Git: conceptos y ciclo local · remotos · ramas,
   conflictos y pull requests). Por bloque, escribir las preguntas concretas que el curso tiene que poder contestar.
2. **Lanzar un subagente por bloque, en paralelo** (`general-purpose`, en segundo plano). Brief completo, porque no
   ve esta conversación:
   - público y formato (capítulos de 1 minuto, una idea cada uno);
   - las preguntas del bloque;
   - **solo fuentes primarias**, con la lista de dominios permitidos; leer las páginas con WebFetch, no responder de
     memoria; marcar SIN FUENTE lo que no encuentre;
   - versión de la herramienta en la máquina (ej. `git --version`) y pedido de reproducir los mensajes de error en un
     directorio temporal si hace falta el texto exacto;
   - archivo de salida en `cursos/<curso>/investigacion/<bloque>.md` con: afirmaciones con URL y sección, citas
     cortas, "Simplificaciones seguras", "Trampas" y contradicciones entre fuentes;
   - que devuelva un resumen de 10 líneas y no escriba otros archivos.
3. **Contrastar** (hilo principal): leer las notas, resolver contradicciones (manda la máquina real: verificar con
   `lib.sh`) y escribir `investigacion/fuentes.md` (URL usadas, contradicciones y decisión).
4. **Volcar al curso:** glosario, decisiones del curso (configuraciones que se asumen) y temario en `curso.md`.
5. Mostrar al usuario el temario y las decisiones que dependen de él (ej. la configuración del equipo), y esperar su
   OK antes de escribir guiones.

## Reglas

- No delegar la síntesis: los subagentes buscan y citan, Claude decide qué entra.
- Un dato de un solo subagente que contradice a otro se verifica en la máquina antes de usarlo.
- Lo que es convención del equipo (no de la herramienta) se dice como tal en el guion.
