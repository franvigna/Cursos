// Criterios de calidad: cada falla que el usuario encuentra en un render se vuelve un criterio con ID, que se
// valida en todos los capítulos siguientes. Ver docs/criterios-calidad.md (mismo listado, con el origen de cada uno).
//
// Uso:
//   npm run criterios -- <curso> <NN>               revisa (también lo llama validar.mjs)
//   npm run criterios -- <curso> <NN> --plantilla   crea revision-criterios.json sin marcar
//   npm run criterios -- <curso> <NN> --firmar      firma la revisión con el estado actual del código
//
// Tipos:
//   auto  → lo revisa este script en el código. ERROR si no se cumple.
//   still → se mira en los stills de LOS DOS formatos. Se marca en revision-criterios.json
//           ({"C01": {"ok": true, "frames": [120, 900], "nota": "..."}}) y se firma con --firmar. La firma es un hash
//           del código del capítulo: si la animación cambia después, la revisión vence y hay que volver a mirar.
import {createHash} from 'crypto';
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';
import {carpetaCapitulo} from '../lib/capitulos.mjs';

/** Saca comentarios para que una regla no salte por una nota que nombra lo prohibido. */
const sinComentarios = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
const codigo = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => /\.(tsx?|json)$/.test(f) && f !== 'revision-criterios.json').sort().map((f) => path.join(dir, f)) : []);

export const CRITERIOS = [
  {
    id: 'C01',
    tipo: 'still',
    titulo: 'Ningún texto cortado en un borde ni tapado por otro elemento, en desktop y en mobile',
    origen: 'Heredado de videosProgramacion (C07: carteles tapados por postes y contadores). Acá se revisa en los dos formatos.',
    como: 'Frame final de cada escena y cada cambio de escena, en desktop-* y en mobile-*: subtítulos, terminal, diagrama y encabezado no se pisan ni se salen.',
  },
  {
    id: 'C02',
    tipo: 'still',
    titulo: 'Terminal y diagramas se leen en el celular',
    origen: 'Heredado de videosProgramacion (C03: números chicos sobre objetos).',
    como: 'Stills mobile-* achicados al 40 %: cada comando, rótulo de rama y nombre de caja se lee sin esfuerzo.',
  },
  {
    id: 'C03',
    tipo: 'auto',
    titulo: 'Sin colores sueltos: todo color sale de assets/ui/theme.ts',
    origen: 'Identidad visual (docs/estilo-visual.md): un solo acento; nada de colores inventados por capítulo.',
    revisar: ({dir}) =>
      codigo(dir)
        .filter((f) => /\.tsx?$/.test(f))
        .flatMap((f) => [...sinComentarios(readFileSync(f, 'utf8')).matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(/g)].map((m) => `${path.basename(f)}: color "${m[0]}" (usar colors de theme.ts)`)),
  },
];

/** Hash del código y los datos del capítulo: si cambian, la revisión en stills vence. */
export const hashCodigo = (dir) => {
  const h = createHash('sha256');
  for (const f of codigo(dir)) h.update(path.basename(f)).update(readFileSync(f, 'utf8').replace(/\r\n/g, '\n'));
  return h.digest('hex').slice(0, 12);
};

/** Corre los criterios. Devuelve {errores, avisos} como listas de strings. */
export const revisarCriterios = (dirArg) => {
  const dir = path.resolve(dirArg);
  const errores = [];
  const avisos = [];
  for (const c of CRITERIOS.filter((c) => c.tipo === 'auto')) for (const m of c.revisar({dir})) errores.push(`${c.id} ${c.titulo}: ${m}`);
  const archivo = path.join(dir, 'revision-criterios.json');
  if (!existsSync(archivo)) {
    errores.push(`falta revision-criterios.json (revisión en stills de ${CRITERIOS.filter((c) => c.tipo === 'still').map((c) => c.id).join(', ')}). Crear con --plantilla`);
  } else {
    const rev = JSON.parse(readFileSync(archivo, 'utf8'));
    for (const c of CRITERIOS.filter((c) => c.tipo === 'still')) {
      const r = rev[c.id];
      if (!r || r.ok !== true) errores.push(`${c.id} sin revisar en stills: ${c.titulo}. ${c.como}`);
      else if (!Array.isArray(r.frames) || r.frames.length === 0) errores.push(`${c.id} marcado ok sin frames revisados`);
    }
    if (rev._firma !== hashCodigo(dir)) errores.push('la revisión en stills es de otra versión del código: volver a sacar stills, revisar y firmar con --firmar');
  }
  return {errores, avisos};
};

// ---------- línea de comandos ----------
const esMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (esMain) {
  const [curso, num] = process.argv.slice(2);
  if (!curso || !num) {
    console.error('Uso: npm run criterios -- <curso> <NN> [--plantilla|--firmar]');
    process.exit(2);
  }
  const dir = path.resolve(carpetaCapitulo(curso, num));
  const archivo = path.join(dir, 'revision-criterios.json');
  if (process.argv.includes('--plantilla')) {
    const previo = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : {};
    const rev = {_firma: previo._firma ?? null};
    for (const c of CRITERIOS.filter((c) => c.tipo === 'still')) rev[c.id] = previo[c.id] ?? {ok: false, frames: [], nota: c.como};
    writeFileSync(archivo, JSON.stringify(rev, null, 2) + '\n');
    console.log(`Plantilla en ${archivo}`);
    process.exit(0);
  }
  if (process.argv.includes('--firmar')) {
    const rev = JSON.parse(readFileSync(archivo, 'utf8'));
    const pendientes = CRITERIOS.filter((c) => c.tipo === 'still' && rev[c.id]?.ok !== true).map((c) => c.id);
    if (pendientes.length) {
      console.error(`No se firma: faltan ${pendientes.join(', ')}`);
      process.exit(1);
    }
    rev._firma = hashCodigo(dir);
    writeFileSync(archivo, JSON.stringify(rev, null, 2) + '\n');
    console.log(`Revisión firmada (${rev._firma})`);
    process.exit(0);
  }
  const {errores, avisos} = revisarCriterios(dir);
  for (const a of avisos) console.log(`AVISO criterios: ${a}`);
  for (const e of errores) console.log(`ERROR criterios: ${e}`);
  console.log(errores.length ? `Criterios de calidad: ${errores.length} sin cumplir` : 'Criterios de calidad: OK');
  process.exit(errores.length ? 1 : 0);
}
