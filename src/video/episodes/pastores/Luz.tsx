import { Img, staticFile } from 'remotion';
import type { Camera, Size } from '../../stage/camera';

// HIST-015 · el ángel (ANG) y las huestes (HUESTES) como luz (plan, «Ángel y huestes»): PNG RGB sobre negro en
// `mix-blend-mode: screen`, en coordenadas del lienzo de FC (1680 × 2520). Van con el `underlay` del plano:
// delante del cielo y del campo, detrás de los pastores. Sin alas ni aro: el núcleo de la cabeza del ángel
// se suaviza con `blur` para que no se lea como halo (preproducción §3).

type Piece = { src: string; size: Size; at: { x: number; y: number }; k: number; blur: number };

export const ANG: Piece = { src: 'assets/characters/angel/angel-luz-hist-015.png', size: { width: 1024, height: 1536 }, at: { x: 560, y: 560 }, k: 0.35, blur: 2.5 };
export const HUESTES: Piece = { src: 'assets/characters/angel/huestes-luz-hist-015.png', size: { width: 941, height: 1672 }, at: { x: 840, y: 1000 }, k: 1.5, blur: 0 };

const LightPiece: React.FC<{ piece: Piece; camera: Camera; viewport: Size; opacity: number; scale?: number }> = ({ piece, camera, viewport, opacity, scale = 1 }) => {
  if (opacity <= 0.001) return null;
  const k = piece.k * scale * camera.zoom;
  const w = piece.size.width * k;
  const h = piece.size.height * k;
  const cx = (piece.at.x - camera.x) * camera.zoom + viewport.width / 2;
  const cy = (piece.at.y - camera.y) * camera.zoom + viewport.height / 2;
  return (
    <Img
      src={staticFile(piece.src)}
      style={{
        position: 'absolute',
        left: cx - w / 2,
        top: cy - h / 2,
        width: w,
        height: h,
        opacity: Math.min(1, opacity),
        mixBlendMode: 'screen',
        filter: piece.blur > 0 ? `blur(${piece.blur}px)` : undefined,
      }}
    />
  );
};

/** El ángel y las huestes de un plano, con su opacidad en el cuadro. */
export const Luz: React.FC<{ camera: Camera; viewport: Size; angel: number; host: number }> = ({ camera, viewport, angel, host }) => (
  <>
    <LightPiece piece={HUESTES} camera={camera} viewport={viewport} opacity={host} />
    <LightPiece piece={ANG} camera={camera} viewport={viewport} opacity={angel} />
  </>
);
