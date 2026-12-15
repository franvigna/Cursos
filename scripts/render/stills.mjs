// Uso: npm run stills -- <curso> <NN> [frame ...]
// Saca stills de revisión de los DOS formatos con un solo empaquetado, en cursos/<curso>/<NN-slug>/output/stills/.
// Sin frames, usa los sugeridos por eventos.mjs (inicio y mitad de cada escena y cada evento).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'child_process';
import {mkdirSync} from 'fs';
import path from 'path';
import {carpetaCapitulo, idComposicion} from '../lib/capitulos.mjs';

const [curso, num, ...dados] = process.argv.slice(2);
if (!curso || !num) {
  console.error('Uso: npm run stills -- <curso> <NN> [frame ...]');
  process.exit(2);
}
const dir = carpetaCapitulo(curso, num);
let frames = dados.map(Number);
if (frames.length === 0) {
  const sal = execFileSync(process.execPath, ['scripts/render/eventos.mjs', curso, num, '--stills'], {encoding: 'utf8'});
  frames = sal.trim().split('\n').pop().split(' ').map(Number);
}
const salida = path.join(dir, 'output', 'stills');
mkdirSync(salida, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('scripts/render/index.ts'), publicDir: path.resolve('cursos')});
for (const formato of ['desktop', 'mobile']) {
  const id = idComposicion(curso, num, formato);
  const composition = await selectComposition({serveUrl, id});
  for (const f of frames) {
    const destino = path.join(salida, `${formato}-${String(f).padStart(4, '0')}.png`);
    await renderStill({serveUrl, composition, frame: f, output: destino, overwrite: true});
    console.log(destino);
  }
}
