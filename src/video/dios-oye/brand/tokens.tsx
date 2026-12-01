import { interpolate } from 'remotion';

// Colores y piezas fijas de Dios oye (docs/dios-oye/PORTADAS.md): azul noche, ámbar y crema, y la onda de sonido
// que termina en un punto de luz («alguien oyó»). Las usan la pantalla final, las tarjetas de cita y la firma.

export const NOCHE = '#0d1024';
export const AMBAR = '#f2b866';
export const CREMA = '#fff4e6';
export const SOMBRA = '0 2px 18px rgba(6, 8, 20, 0.9)';

const BARS = [0.35, 0.6, 0.45, 0.85, 0.55, 1, 0.7, 0.4, 0.25];

/** Nueve barras finas de alturas distintas que terminan en un punto de luz; con `frame`, respiran apenas. */
export const Onda: React.FC<{ width: number; frame?: number; height?: number }> = ({ width, frame = 0, height = 44 }) => {
  const gap = width / (BARS.length + 1.6);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
      {BARS.map((b, i) => {
        const wobble = 0.85 + 0.15 * Math.sin(frame / 9 + i * 1.3);
        const hh = Math.max(4, b * height * wobble);
        return <rect key={i} x={i * gap} y={(height - hh) / 2} width={gap * 0.32} height={hh} rx={gap * 0.16} fill={AMBAR} />;
      })}
      <circle cx={BARS.length * gap + gap * 0.5} cy={height / 2} r={gap * 0.32} fill="#ffe3b0" />
      <circle cx={BARS.length * gap + gap * 0.5} cy={height / 2} r={gap * 0.9} fill="#ffd38a" opacity={0.25 + 0.1 * Math.sin(frame / 12)} />
    </svg>
  );
};

/** Aparece y se va en `fadeIn`/`fadeOut` cuadros entre `from` y `to` (cuadros globales). */
export const fadeSpan = (frame: number, from: number, to: number, fadeIn = 8, fadeOut = 8) => {
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  return Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));
};
