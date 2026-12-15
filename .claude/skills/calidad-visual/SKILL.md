---
name: calidad-visual
description: Proceso de calidad visual de un capítulo en los dos formatos (desktop y mobile) con la identidad minimalista - planificación de escenas, checklist por escena y revisión de stills antes de renderizar. Usar al armar la animación de un capítulo y antes de renderizar.
---

# Calidad visual

Leer antes `assets/CATALOGO.md`, `docs/estilo-visual.md` y `docs/formatos.md`. La vara es la claridad: en cada
momento se entiende qué se está mirando y por qué.

## Al armar las escenas

- Una escena por fase del guion (objetivo, concepto, demostración, regla, resumen); la demostración puede tener dos.
- Cada escena usa `Layout`: diagrama en `a`, terminal en `b`. Nada en píxeles fijos.
- La terminal solo con `bloque(cmd, desde)` de `verificacion.json`; el comando entra cuando la voz lo nombra.
- El diagrama cambia en el mismo instante que la terminal (mismo evento de `Eventos.ts`).
- Un solo acento por momento: el comando o la flecha que se nombra. Rojo y verde solo para error y correcto.

## Checklist por escena

- [ ] Se entiende sin sonido (subtítulo + diagrama + terminal cuentan lo mismo).
- [ ] Hay un cambio visible cada 4-6 s.
- [ ] Nada tapa ni corta nada, en desktop ni en mobile (C01).
- [ ] En mobile al 40 %, se leen comandos, ramas y cajas (C02).
- [ ] Ningún rótulo contradice lo que dice la voz en ese instante.
- [ ] Colores solo de `theme.ts` (C03).

## Revisión antes de renderizar (obligatoria)

1. `npm run validar -- <curso> <NN>`: 0 errores de reglas.
2. `npm run stills -- <curso> <NN>`: frames sugeridos en los dos formatos (inicio y mitad de cada escena y cada
   evento). Mirar cada uno contra el checklist.
3. Corregir y volver a sacar los stills de lo corregido.
4. `npm run criterios -- <curso> <NN> --plantilla`, marcar C01 y C02 con los frames mirados, `--firmar`.
5. `npm run render -- <curso> <NN>`.
6. Si el usuario marca una falla después del render, convertirla en criterio en esa sesión
   (`docs/criterios-calidad.md`).

## Técnicas que funcionaron (ir sumando)

- Demo: `Repos` con una ficha que pasa de caja en caja (`hasta` de una = `desde` de la siguiente) mientras la flecha
  del comando crece; `GrafoCommits` con `origin/main` como puntero que llega al commit en el push.
