// Uso: npm run validar -- <curso> <NN>
// Corre las reglas de scripts/validar/nucleo.ts sobre los datos del capítulo (Tiempos, Subtitulos, Eventos y
// verificacion.json) y los criterios de calidad (criterios.mjs). Sale con código 1 si hay errores: no se renderiza.
import {buildSync} from 'esbuild';
import {existsSync, mkdtempSync, readFileSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import path from 'path';
import {pathToFileURL} from 'url';
import {cargarModulos} from '../lib/cargar.mjs';
import {carpetaCapitulo} from '../lib/capitulos.mjs';
import {revisarCriterios} from './criterios.mjs';

const [curso, num] = process.argv.slice(2);
if (!curso || !num) {
  console.error('Uso: npm run validar -- <curso> <NN>');
  process.exit(2);
}
const dir = path.resolve(carpetaCapitulo(curso, num));
const {T, S, E} = await cargarModulos(dir);
const nucleo = buildSync({entryPoints: [path.resolve('scripts/validar/nucleo.ts')], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'error'});
const archivo = path.join(mkdtempSync(path.join(tmpdir(), 'nucleo-')), 'nucleo.mjs');
writeFileSync(archivo, nucleo.outputFiles[0].text);
const {validar} = await import(pathToFileURL(archivo).href);

const jsonVerif = path.join(dir, 'verificacion.json');
const VERIF = existsSync(jsonVerif) ? JSON.parse(readFileSync(jsonVerif, 'utf8')) : null;
const ok = validar({dir, T, CAPS: S.CAPS, COMANDOS: E.COMANDOS ?? [], VERIF});

const crit = revisarCriterios(dir);
for (const a of crit.avisos) console.log(`AVISO criterios: ${a}`);
for (const e of crit.errores) console.log(`ERROR criterios: ${e}`);
console.log(crit.errores.length ? `Criterios de calidad: ${crit.errores.length} sin cumplir` : 'Criterios de calidad: OK');
process.exit(ok && crit.errores.length === 0 ? 0 : 1);
