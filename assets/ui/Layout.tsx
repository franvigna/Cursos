import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Caja, useFormato, ZONAS} from './formato';

type Props = {
  /** Primer slot: el diagrama (izquierda en desktop, arriba en mobile). */
  a?: React.ReactNode;
  /** Segundo slot: la terminal o el código (derecha en desktop, abajo en mobile). */
  b?: React.ReactNode;
};

const Slot: React.FC<{caja: Caja; children: React.ReactNode}> = ({caja, children}) => (
  <div style={{position: 'absolute', left: caja.x, top: caja.y, width: caja.w, height: caja.h, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    {children}
  </div>
);

/**
 * Reparte la zona principal según el formato (docs/formatos.md). Con un solo slot ocupa toda la zona principal;
 * con dos, desktop los pone lado a lado y mobile los apila. Cada slot recibe una caja de tamaño fijo: los
 * componentes de adentro ocupan el 100 % (los diagramas son SVG con viewBox y escalan solos).
 */
export const Layout: React.FC<Props> = ({a, b}) => {
  const z = ZONAS[useFormato()];
  const solo = a && b ? null : (a ?? b);
  return (
    <AbsoluteFill>
      {solo ? (
        <Slot caja={z.principal}>{solo}</Slot>
      ) : (
        <>
          <Slot caja={z.a}>{a}</Slot>
          <Slot caja={z.b}>{b}</Slot>
        </>
      )}
    </AbsoluteFill>
  );
};
