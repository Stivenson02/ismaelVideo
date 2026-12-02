import { Img, staticFile } from 'remotion';
import type { Camera, Size } from '../../stage/camera';

// HIST-014 · LUZ de Gabriel (plan, «LUZ detrás de Gabriel»): `characters/gabriel/luz-hist-014.png` (RGB sobre negro)
// en `mix-blend-mode: screen`, en coordenadas del lienzo de FC. Va con el `underlay` del plano: detrás de Gabriel
// (que se dibuja después, delante de `l1`) y delante de la pared. Vertical y detrás del cuerpo: nada sobre la cabeza.

const SRC = 'assets/characters/gabriel/luz-hist-014.png';
const SIZE = { width: 1024, height: 1536 };

/** Centro de la luz en el lienzo de FC (1680 × 2240) y escala en px de lienzo por px del PNG. */
export const LUZ_AT = { x: 370, y: 950, k: 0.85 };

export const Luz: React.FC<{ camera: Camera; viewport: Size; opacity: number; scale?: number }> = ({ camera, viewport, opacity, scale = LUZ_AT.k }) => {
  if (opacity <= 0.001) return null;
  const k = scale * camera.zoom;
  const w = SIZE.width * k;
  const h = SIZE.height * k;
  const cx = (LUZ_AT.x - camera.x) * camera.zoom + viewport.width / 2;
  const cy = (LUZ_AT.y - camera.y) * camera.zoom + viewport.height / 2;
  return <Img src={staticFile(SRC)} style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity, mixBlendMode: 'screen' }} />;
};
