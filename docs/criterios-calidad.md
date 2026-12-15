# Criterios de calidad

Cada falla que el usuario encuentra al ver un render se convierte en un **criterio con ID** que se valida en todos
los capítulos siguientes. La lista vive en `scripts/validar/criterios.mjs`; esta tabla la repite con el origen.

- **auto:** el script lo revisa en el código.
- **still:** se mira en los stills de los dos formatos y se marca en `revision-criterios.json`:
  1. `npm run criterios -- <curso> <NN> --plantilla`
  2. sacar stills, mirar cada criterio y marcar `ok: true` con los frames revisados y una nota;
  3. `npm run criterios -- <curso> <NN> --firmar` guarda un hash del código y los datos del capítulo.
  Si después cambia cualquier `.ts`, `.tsx` o `.json` del capítulo, la firma vence y hay que volver a mirar.

| ID | Tipo | Criterio | Origen |
|---|---|---|---|
| C01 | still | Ningún texto cortado en un borde ni tapado por otro elemento, en desktop y en mobile | Heredado (videosProgramacion C07) |
| C02 | still | Terminal y diagramas se leen en el celular (still mobile al 40 %) | Heredado (videosProgramacion C03) |
| C03 | auto | Sin colores sueltos en el capítulo: todo color sale de `theme.ts` | Identidad visual |

## Cómo se agrega uno (cada vez que el usuario marca una falla)

En la misma sesión en que se corrige:

1. Agregar el criterio a `CRITERIOS` en `scripts/validar/criterios.mjs` con el ID siguiente (`auto` con su función
   `revisar` si se puede comprobar en código; si no, `still` con `como`).
2. Agregar la fila a la tabla de arriba, con la queja del usuario casi textual.
3. Anotar abajo el pedido, la causa y el cambio.

Los ajustes que pide el usuario son chicos y exactos: si dice "un 10 % más chico", se aplica eso y nada más.

## Historial

(vacío)
