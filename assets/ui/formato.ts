import {useVideoConfig} from 'remotion';

// Un capítulo se renderiza en dos formatos con la misma voz y las mismas escenas (docs/formatos.md).
export type Formato = 'desktop' | 'mobile';

export const FORMATOS: Record<Formato, {width: number; height: number}> = {
  desktop: {width: 1920, height: 1080},
  mobile: {width: 1080, height: 1920},
};
export const FPS = 30;

export type Caja = {x: number; y: number; w: number; h: number};

/**
 * Zonas de cada formato (px). Las escenas no ubican nada a mano: usan estas zonas a través de `Layout`.
 * - encabezado: curso y capítulo, arriba.
 * - principal: el contenido de la escena. Con dos slots se parte en `a` y `b`.
 * - subtitulos: banda inferior; nada importante debajo de su borde superior.
 */
export const ZONAS: Record<Formato, {encabezado: Caja; principal: Caja; a: Caja; b: Caja; subtitulos: Caja}> = {
  desktop: {
    encabezado: {x: 96, y: 56, w: 1728, h: 48},
    principal: {x: 96, y: 150, w: 1728, h: 700},
    a: {x: 96, y: 150, w: 860, h: 700},
    b: {x: 1000, y: 150, w: 824, h: 700},
    subtitulos: {x: 160, y: 900, w: 1600, h: 140},
  },
  mobile: {
    encabezado: {x: 72, y: 110, w: 936, h: 56},
    principal: {x: 72, y: 220, w: 936, h: 1260},
    a: {x: 72, y: 220, w: 936, h: 600},
    b: {x: 72, y: 860, w: 936, h: 620},
    subtitulos: {x: 72, y: 1540, w: 936, h: 240},
  },
};

export const useFormato = (): Formato => {
  const {width, height} = useVideoConfig();
  return width >= height ? 'desktop' : 'mobile';
};
