// Uso: npm run verificar -- <curso> [NN]
// Corre verificacion.sh de un capítulo (o de todos los del curso) con Git Bash y convierte verificacion.log en
// verificacion.json ([{seccion, cmd, salida[], rc}]), que es lo que leen la Terminal (assets/verificacion.ts) y el
// validador (E08). Sale con código 1 si algún script falla. Ver docs/investigacion.md.
import {execFileSync, spawnSync} from 'child_process';
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'fs';
import path from 'path';
import {carpetaCapitulo} from './lib/capitulos.mjs';

const [curso, num] = process.argv.slice(2);
if (!curso) {
  console.error('Uso: npm run verificar -- <curso> [NN]');
  process.exit(2);
}

/** Git Bash (no el bash de WSL): está dos niveles arriba del exec-path de Git. */
const bash = () => {
  if (process.platform !== 'win32') return 'bash';
  const exec = execFileSync('git', ['--exec-path'], {encoding: 'utf8'}).trim();
  const candidatos = [path.resolve(exec, '..', '..', '..', 'bin', 'bash.exe'), 'C:/Program Files/Git/bin/bash.exe'];
  const hallado = candidatos.find((c) => existsSync(c));
  if (!hallado) throw new Error('No encuentro Git Bash');
  return hallado;
};

export const parsearLog = (texto) => {
  const pasos = [];
  let seccion = '';
  let actual = null;
  for (const linea of texto.replace(/\r/g, '').split('\n')) {
    if (linea.startsWith('## ')) {
      seccion = linea.slice(3);
      actual = null;
    } else if (linea.startsWith('$ ')) {
      actual = {seccion, cmd: linea.slice(2), salida: [], rc: 0};
      pasos.push(actual);
    } else if (/^\[exit \d+\]$/.test(linea) && actual) {
      actual.rc = Number(linea.match(/\d+/)[0]);
    } else if (linea.startsWith('# ')) {
      actual = null;
    } else if (actual) {
      actual.salida.push(linea);
    }
  }
  for (const p of pasos) while (p.salida.length && p.salida[p.salida.length - 1] === '') p.salida.pop();
  return pasos;
};

const dirs = num ? [carpetaCapitulo(curso, num)] : readdirSync(path.join('cursos', curso)).filter((d) => /^\d\d-/.test(d)).map((d) => path.join('cursos', curso, d));
let fallas = 0;
for (const dir of dirs) {
  const script = path.join(dir, 'verificacion.sh');
  if (!existsSync(script)) {
    console.log(`-- ${dir}: sin verificacion.sh`);
    continue;
  }
  const r = spawnSync(bash(), [script], {encoding: 'utf8'});
  process.stdout.write(`${path.basename(dir)}: ${r.stdout}`);
  if (r.status !== 0) {
    fallas++;
    console.error(r.stderr);
    continue;
  }
  const pasos = parsearLog(readFileSync(path.join(dir, 'verificacion.log'), 'utf8'));
  writeFileSync(path.join(dir, 'verificacion.json'), JSON.stringify(pasos, null, 1) + '\n');
}
process.exit(fallas ? 1 : 0);
