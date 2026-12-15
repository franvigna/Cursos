// Uso: npm run render -- <curso> <NN> [desktop|mobile]
// Valida el capítulo (no renderiza con errores), empaqueta una sola vez y renderiza los dos formatos (o uno) en
// cursos/<curso>/<NN-slug>/output/<curso>-<NN>-<formato>.mp4.
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {spawnSync} from 'child_process';
import {mkdirSync} from 'fs';
import path from 'path';
import {carpetaCapitulo, idComposicion} from '../lib/capitulos.mjs';

const [curso, num, solo] = process.argv.slice(2);
if (!curso || !num) {
  console.error('Uso: npm run render -- <curso> <NN> [desktop|mobile]');
  process.exit(2);
}
const dir = carpetaCapitulo(curso, num);
const v = spawnSync(process.execPath, ['scripts/validar/validar.mjs', curso, num], {stdio: 'inherit'});
if (v.status !== 0) {
  console.error('No se renderiza: el validador tiene errores (docs/validacion.md).');
  process.exit(1);
}
const serveUrl = await bundle({entryPoint: path.resolve('scripts/render/index.ts'), publicDir: path.resolve('cursos')});
mkdirSync(path.join(dir, 'output'), {recursive: true});
for (const formato of solo ? [solo] : ['desktop', 'mobile']) {
  const id = idComposicion(curso, num, formato);
  const composition = await selectComposition({serveUrl, id});
  const outputLocation = path.join(dir, 'output', `${id}.mp4`);
  let ultimo = -1;
  await renderMedia({
    serveUrl,
    composition,
    codec: 'h264',
    pixelFormat: 'yuv420p',
    crf: 18,
    outputLocation,
    onProgress: ({progress}) => {
      const p = Math.floor(progress * 10);
      if (p !== ultimo) process.stdout.write(`${id} ${p * 10}%\r`), (ultimo = p);
    },
  });
  console.log(`\n${outputLocation}`);
}
