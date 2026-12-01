import { AbsoluteFill, interpolate } from 'remotion';
import { AMBAR, CREMA, Onda, SOMBRA, fadeSpan } from './tokens';

// Textos en pantalla de Dios oye en 16:9 (1920 × 1080), fijos del programa. Zonas seguras de YouTube: ~96 px a los lados
// y ~60 px arriba y abajo; los subtítulos van centrados en una franja de 1400 px con su borde inferior en y ≈ 960,
// o arriba (y ≈ 110) cuando el plano tiene la cara abajo (regla de subtítulos sin tapar caras, HIST-007).

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Subtítulo de la narración. `top`: arriba en vez de abajo. Presencia 0–1 del degradado la decide quien lo usa. */
export const Subtitulo: React.FC<{ text: string; opacity: number; top?: boolean }> = ({ text, opacity, top }) => (
  <div
    style={{
      position: 'absolute', left: 260, right: 260, display: 'flex', justifyContent: 'center',
      ...(top ? { top: 96 } : { bottom: 120 }), opacity,
    }}
  >
    <div style={{ textAlign: 'center', font: '400 50px/1.22 Georgia, serif', color: '#fff8ec', textShadow: SOMBRA }}>{text}</div>
  </div>
);

/** Degradado detrás del subtítulo (abajo o arriba), con opacidad continua para que no destelle entre frases. */
export const Banda: React.FC<{ presence: number; top?: boolean }> = ({ presence, top }) =>
  presence > 0 ? (
    <AbsoluteFill
      style={{
        opacity: presence,
        background: top
          ? 'linear-gradient(180deg, rgba(8, 8, 18, 0.62) 0%, rgba(8, 8, 18, 0.3) 18%, rgba(0,0,0,0) 30%)'
          : 'linear-gradient(0deg, rgba(8, 8, 18, 0.66) 0%, rgba(8, 8, 18, 0.32) 20%, rgba(0,0,0,0) 34%)',
      }}
    />
  ) : null;

/**
 * Cita bíblica en tarjeta: el texto en serif cursiva y la referencia en ámbar debajo, con una raya fina.
 * `big`: la cita central del episodio, más grande. `side`: 'left' | 'right' | 'center' (dónde no hay cara).
 */
export const CitaCard: React.FC<{ frame: number; from: number; to: number; text: string; refText: string; big?: boolean; side?: 'left' | 'right' | 'center'; y?: number }> = ({
  frame, from, to, text, refText, big, side = 'center', y,
}) => {
  const o = fadeSpan(frame, from, to, 12, 10);
  if (o <= 0) return null;
  const rise = interpolate(frame, [from, from + 16], [12, 0], clamp);
  const width = big ? (side === 'center' ? 1500 : 1100) : 860;
  const left = side === 'left' ? 140 : side === 'right' ? 1920 - 140 - width : (1920 - width) / 2;
  return (
    <div style={{ position: 'absolute', isolation: 'isolate', left, width, top: y ?? (big ? 330 : 140), opacity: o, transform: `translateY(${rise}px)`, textAlign: side === 'center' ? 'center' : 'left' }}>
      {/* Sombra difusa detrás del texto: se lee igual sobre la arena clara de Beerseba que sobre el cielo de Shur. */}
      <div style={{ position: 'absolute', inset: '-40px -60px', borderRadius: 60, background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(10, 10, 24, 0.55) 0%, rgba(10, 10, 24, 0.3) 55%, rgba(10, 10, 24, 0) 100%)', zIndex: -1 }} />
      <div style={{ font: `italic 400 ${big ? 84 : 54}px/1.2 Georgia, serif`, color: CREMA, textShadow: SOMBRA }}>{text}</div>
      <div style={{ marginTop: big ? 24 : 16, display: 'flex', alignItems: 'center', gap: 16, justifyContent: side === 'center' ? 'center' : 'flex-start' }}>
        <div style={{ width: 60, height: 2, background: AMBAR, opacity: 0.8 }} />
        <div style={{ font: '700 30px Arial, sans-serif', letterSpacing: 4, color: AMBAR, textShadow: SOMBRA }}>{refText.toUpperCase()}</div>
      </div>
    </div>
  );
};

/** Título del episodio con su antetítulo y la onda (el dolor entre comillas, como en la miniatura). */
export const Titulo: React.FC<{ frame: number; from: number; to: number; kicker: string; text: string }> = ({ frame, from, to, kicker, text }) => {
  const o = fadeSpan(frame, from, to, 14, 12);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: o }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(8, 8, 18, 0.55) 0%, rgba(8, 8, 18, 0) 100%)' }} />
      <div style={{ textAlign: 'center', transform: `translateY(${interpolate(frame, [from, from + 20], [10, 0], clamp)}px)` }}>
        <div style={{ font: '700 34px Arial, sans-serif', letterSpacing: 9, color: AMBAR, textShadow: SOMBRA }}>{kicker}</div>
        <div style={{ marginTop: 22, font: 'italic 700 104px/1.05 Georgia, serif', color: CREMA, textShadow: SOMBRA }}>«{text}»</div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 30 }}>
          <Onda width={300} frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Texto suelto (palabras frías, «Ismael = Dios oye», referencias, «Para estos días»). */
export const Rotulo: React.FC<{ opacity: number; x: number; y: number; size: number; italic?: boolean; color?: string; align?: 'left' | 'center' | 'right'; children: React.ReactNode; spacing?: number; font?: 'serif' | 'sans' }> = ({
  opacity, x, y, size, italic, color = CREMA, align = 'center', children, spacing = 0, font = 'serif',
}) =>
  opacity > 0 ? (
    <div
      style={{
        position: 'absolute', top: y, left: align === 'center' ? x - 900 : align === 'left' ? x : undefined, right: align === 'right' ? 1920 - x : undefined,
        width: align === 'center' ? 1800 : undefined, textAlign: align, opacity,
        font: `${italic ? 'italic ' : ''}${font === 'sans' ? 700 : 400} ${size}px/1.15 ${font === 'sans' ? 'Arial, sans-serif' : 'Georgia, serif'}`,
        letterSpacing: spacing, color, textShadow: SOMBRA,
      }}
    >
      {children}
    </div>
  ) : null;
