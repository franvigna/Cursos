// Empaqueta con esbuild los módulos de datos de un capítulo (Tiempos, Subtitulos, Eventos) para usarlos fuera de
// Remotion (validador, eventos). No tienen componentes, así que corren en Node.
import {buildSync} from 'esbuild';
import {mkdtempSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import path from 'path';
import {pathToFileURL} from 'url';

export const cargarModulos = async (dir) => {
  const d = path.resolve(dir).replace(/\\/g, '/');
  const entrada = `import * as T from ${JSON.stringify(d + '/Tiempos')};
import * as S from ${JSON.stringify(d + '/Subtitulos')};
import * as E from ${JSON.stringify(d + '/Eventos')};
export {T, S, E};`;
  const salida = buildSync({stdin: {contents: entrada, resolveDir: path.resolve('.'), loader: 'ts'}, bundle: true, platform: 'node', format: 'esm', write: false, loader: {'.json': 'json'}, logLevel: 'error'});
  const archivo = path.join(mkdtempSync(path.join(tmpdir(), 'cursos-')), 'modulos.mjs');
  writeFileSync(archivo, salida.outputFiles[0].text);
  return import(pathToFileURL(archivo).href);
};
