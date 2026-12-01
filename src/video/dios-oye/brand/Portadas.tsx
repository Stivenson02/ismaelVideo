import { AbsoluteFill, Img, staticFile } from 'remotion';
import { AMBAR, CREMA, NOCHE, Onda, SOMBRA } from './tokens';

/**
 * Portadas fijas de Dios oye (docs/dios-oye/PORTADAS.md), creadas con el Cap 1 (HIST-013, 2026-12-01) y reutilizables:
 * - `DiosOyeMiniatura`: miniatura de YouTube en lienzo 1920 × 1080 (se exporta a 1280 × 720). El arte a la izquierda, el
 *   texto a la derecha desde x 1120, la onda y el símbolo debajo; abajo a la derecha queda libre para la duración.
 * - `DiosOyePortadaApp`: portada de la app, 1920 × 1080 con lo importante en la zona central 3:4 (x 555–1365): el arte
 *   centrado, el antetítulo y la onda arriba; sin título ni símbolo (la app los pone).
 * El arte se genera sin texto, 16:9, con la figura en el centro y la penumbra azul noche a los lados.
 */

export type PortadaProps = {
  /** Ruta en public/ del arte de portada (16:9, sin texto). */
  art: string;
  /** Número de capítulo. */
  cap: number;
  /** El dolor, sin comillas (se ponen solas). */
  dolor: string;
  /** El relato y su referencia, por ejemplo «Agar · Génesis 16 y 21». */
  respuesta: string;
  /** Centro horizontal de la figura en el arte, en fracción del ancho (0–1). */
  centerX?: number;
};

const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';

/** Arte a lo alto del lienzo (1080 px), con su figura en `x`. */
const Arte: React.FC<{ art: string; x: number; centerX: number; top?: number }> = ({ art, x, centerX, top = 0 }) => {
  const w = 1920;
  // Si el arte baja, su borde de arriba se funde con el azul noche (sin línea de corte).
  const mask = top > 0 ? 'linear-gradient(180deg, rgba(0,0,0,0) 0px, #000 220px)' : undefined;
  return <Img src={staticFile(art)} style={{ position: 'absolute', top, height: 1080, width: w, left: x - centerX * w, maskImage: mask, WebkitMaskImage: mask }} />;
};

export const DiosOyeMiniatura: React.FC<PortadaProps> = ({ art, cap, dolor, respuesta, centerX = 0.5 }) => (
  <AbsoluteFill style={{ backgroundColor: NOCHE, overflow: 'hidden' }}>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 45% 70% at 32% 45%, rgba(40, 46, 86, 0.7) 0%, rgba(13, 16, 36, 0) 100%)' }} />
    <Arte art={art} x={620} centerX={centerX} />
    {/* El lado derecho del arte se funde con el azul noche entre x 900 y 1150. */}
    <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(13,16,36,0) 0%, rgba(13,16,36,0) 46.9%, rgba(13,16,36,0.85) 56%, ${NOCHE} 60%)` }} />
    <AbsoluteFill style={{ background: `linear-gradient(270deg, rgba(13,16,36,0) 75%, rgba(13,16,36,0.6) 100%)` }} />
    {/* El bloque de texto en una columna centrada en el alto: se acomoda solo a títulos de 2 o 3 líneas. */}
    <div style={{ position: 'absolute', left: 1120, top: 0, bottom: 0, width: 770, display: 'flex', flexDirection: 'column', justifyContent: 'center', textShadow: SOMBRA }}>
      <div style={{ font: '700 36px Arial, sans-serif', letterSpacing: 9, color: AMBAR }}>DIOS OYE · CAP {cap}</div>
      <div style={{ marginTop: 22, marginLeft: -16, font: 'italic 700 108px/1.05 Georgia, serif', color: CREMA }}>«{dolor}»</div>
      <div style={{ marginTop: 34, font: '700 28px Arial, sans-serif', letterSpacing: 6, color: 'rgba(255, 244, 230, 0.85)' }}>{respuesta.toUpperCase()}</div>
      <div style={{ marginTop: 44 }}><Onda width={360} height={44} /></div>
      <Img src={staticFile(SYMBOL)} style={{ marginTop: 50, width: 84 }} />
    </div>
  </AbsoluteFill>
);

export const DiosOyePortadaApp: React.FC<PortadaProps> = ({ art }) => (
  <AbsoluteFill style={{ backgroundColor: NOCHE, overflow: 'hidden' }}>
    {/* El arte centrado y bajado 130 px: la cabeza queda en la luz, debajo del antetítulo y la onda (no los tapa). */}
    <Arte art={art} x={960} centerX={0.5} top={130} />
    {/* Penumbra arriba para que se lea el antetítulo, y abajo donde la app pone su degradado y el título. */}
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(13,16,36,1) 10%, rgba(13,16,36,0) 26%, rgba(13,16,36,0) 70%, rgba(13,16,36,0.5) 100%)' }} />
    <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', font: '700 34px Arial, sans-serif', letterSpacing: 9, color: AMBAR, textShadow: SOMBRA }}>
      DIOS OYE
    </div>
    <div style={{ position: 'absolute', top: 125, left: 860, width: 200 }}><Onda width={200} height={32} /></div>
  </AbsoluteFill>
);
