// Uso: npm run eventos -- <curso> <NN> [--stills]
// Imprime el frame GLOBAL de cada escena y de cada evento de EVENTOS (Eventos.ts). Con --stills, la última línea es
// una lista de frames sugeridos para revisar (inicio y mitad de cada escena, y cada evento, sin repetir cercanos).
import {cargarModulos} from '../lib/cargar.mjs';
import {carpetaCapitulo} from '../lib/capitulos.mjs';

const [curso, num] = process.argv.slice(2);
if (!curso || !num) {
  console.error('Uso: npm run eventos -- <curso> <NN> [--stills]');
  process.exit(2);
}
const {T, E} = await cargarModulos(carpetaCapitulo(curso, num));
const lista = [];
console.log(`Duración: ${T.DURACION_FRAMES} frames (${(T.DURACION_FRAMES / T.FPS).toFixed(1)} s)\n`);
for (const [esc, ini] of Object.entries(T.ESC)) {
  const dur = T.DUR[esc];
  console.log(`${esc}: ${ini} - ${ini + dur} (${(dur / T.FPS).toFixed(1)} s)`);
  lista.push(ini + 8, ini + Math.round(dur / 2));
  for (const [nombre, v] of Object.entries(E.EVENTOS[esc] ?? {})) {
    const vals = (Array.isArray(v) ? v : [v]).filter((x) => typeof x === 'number').map((x) => x + ini);
    console.log(`  ${nombre}: ${vals.join(', ')}`);
    lista.push(...vals.map((x) => x + 10));
  }
}
if (process.argv.includes('--stills')) {
  const orden = [...new Set(lista)].filter((f) => f >= 0 && f < T.DURACION_FRAMES).sort((a, b) => a - b);
  const sin = orden.filter((f, i) => i === 0 || f - orden[i - 1] >= 12);
  console.log(`\nFrames sugeridos (${sin.length}):\n${sin.join(' ')}`);
}
