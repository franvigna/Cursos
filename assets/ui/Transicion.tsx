import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {colors} from './theme';

/** Fundido al fondo y vuelta, centrado en el corte de escena. Ubicarlo en un Sequence que arranca `dur/2` antes. */
export const Transicion: React.FC<{dur?: number}> = ({dur = 12}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, dur / 2, dur], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: colors.fondo, opacity: o, pointerEvents: 'none'}} />;
};
