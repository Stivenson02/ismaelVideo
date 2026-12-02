import { loadFont } from '@remotion/google-fonts/Caveat';
import type { Camera, Size } from '../../stage/camera';

// HIST-014 · letra manuscrita del cuaderno (plan, «Letra manuscrita»). Se dibuja con el `underlay` del plano (M1 y M9):
// va entre el fondo FH y la mano, recibe la cámara y pasa coordenadas del lienzo de FH a pantalla, así que sigue
// el push-in y el pull-out. Fuente Caveat (OFL, Google Fonts) en grafito. Cada renglón se descubre de izquierda
// a derecha con `clipPath: inset(0 X% 0 0)`; el avance lo da la punta del lápiz (shots.ts), con los mismos números.

const { fontFamily } = loadFont('normal', { weights: ['500'], subsets: ['latin', 'latin-ext'] });

/** Geometría en px del lienzo de FH (1440 × 2560). Página derecha del cuaderno (ver el registro de ejecución del plan). */
export const HAND = {
  /** Borde izquierdo del texto. */
  x0: 790,
  /** Línea base de cada renglón y del «Sí.». */
  lines: [1330, 1420],
  yesY: 1515,
  yesX: 985,
  fontSize: 80,
  /** Ancho escrito de cada renglón y del «Sí.» (medido en el render de control). */
  widths: [425, 377],
  yesW: 85,
};

const INK = 'rgba(59, 52, 48, 0.85)';

type Line = { text: string; x: number; y: number; width: number; reveal: number };

/** `reveal` de 0 a 1 por renglón. */
export const Manuscrito: React.FC<{ camera: Camera; viewport: Size; lines: Line[] }> = ({ camera, viewport, lines }) => {
  const k = camera.zoom;
  const toX = (x: number) => (x - camera.x) * k + viewport.width / 2;
  const toY = (y: number) => (y - camera.y) * k + viewport.height / 2;
  const fs = HAND.fontSize * k;
  return (
    <>
      {lines.map((l) =>
        l.reveal <= 0 ? null : (
          <div
            key={l.text}
            style={{
              position: 'absolute',
              left: toX(l.x),
              // La línea base cae en `y`: con line-height 1 la base de Caveat queda a ~0,78 del alto.
              top: toY(l.y) - fs * 0.8,
              width: (l.width + HAND.fontSize * 0.4) * k,
              font: `500 ${fs}px/1 ${fontFamily}`,
              color: INK,
              whiteSpace: 'pre',
              transform: 'rotate(-1.5deg)',
              transformOrigin: '0 80%',
              clipPath: `inset(-20% ${(1 - Math.min(1, l.reveal)) * 100}% -30% -5%)`,
            }}
          >
            {l.text}
          </div>
        ),
      )}
    </>
  );
};
