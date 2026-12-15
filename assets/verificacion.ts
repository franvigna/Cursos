import {duracionTipeo, LineaTerminal} from './ui/Terminal';

// La terminal de un capítulo muestra salidas REALES: las que guardó `npm run verificar -- <curso> <NN>` en
// verificacion.json al correr verificacion.sh (docs/investigacion.md, "Verificación"). Nada se escribe a mano.

export type PasoVerif = {seccion: string; cmd: string; salida: string[]; rc: number};

type Tono = 'error' | 'ok' | 'apagado' | 'acento' | undefined;

/** Las líneas de error de Git (rechazos, conflictos, fatal) se ven en rojo; el resto, en el gris de la salida. */
const tonoDe = (l: string): Tono =>
  /^(error|fatal|CONFLICT|Automatic merge failed| ! \[rejected\]|hint: Updates were rejected)/.test(l.trim()) || /^ ! /.test(l) ? 'error' : undefined;

/**
 * @param pasos contenido de verificacion.json del capítulo
 * @returns `paso(cmd, n)` busca la n-ésima ejecución de ese comando; `bloque(cmd, desde, opciones)` arma las líneas
 *          de la Terminal: el comando se tipea desde `desde` y su salida aparece apenas termina de tiparse.
 */
export const crearSalidas = (pasos: PasoVerif[]) => {
  const paso = (cmd: string, n = 0): PasoVerif => {
    const hallados = pasos.filter((p) => p.cmd === cmd);
    if (!hallados[n]) throw new Error(`verificacion.json: no está "${cmd}" (#${n}). ¿Falta en verificacion.sh o hay que correr npm run verificar?`);
    return hallados[n];
  };
  const bloque = (
    cmd: string,
    desde: number,
    {n = 0, lineas, pausa = 6, sinSalida = false}: {n?: number; /** [desde, hasta) de la salida a mostrar */ lineas?: [number, number]; pausa?: number; sinSalida?: boolean} = {},
  ): LineaTerminal[] => {
    const p = paso(cmd, n);
    const fin = desde + duracionTipeo(cmd) + pausa;
    const salida = sinSalida ? [] : lineas ? p.salida.slice(lineas[0], lineas[1]) : p.salida;
    return [{cmd, desde}, ...salida.map((texto) => ({texto, desde: fin, tono: tonoDe(texto)}))];
  };
  return {paso, bloque};
};
