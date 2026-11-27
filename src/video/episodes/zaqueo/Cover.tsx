import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-008 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía (COVER, prioridad C, no se generó): se compone con piezas aprobadas para el animatic,
// el sicómoro (FS) y Zaqueo asombrado mirando hacia abajo (ZQ-S3 «sorpresa»), como pedía el prompt de COVER.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/hist-008-sicomoro/hist-008-sicomoro-full-reference.png';
const ZAQUEO = 'assets/characters/hist-008/zaqueo/s3/s3-sorpresa.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(6, 8, 20, 0.85)';

export const ZaqueoCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b1030' }}>
    <Img src={staticFile(BG)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6, 8, 24, 0.6) 0%, rgba(6, 8, 24, 0.3) 32%, rgba(0,0,0,0) 44%)' }} />
    {/* Zaqueo de medio cuerpo, más ancho que el cuadro para que no se vea el corte lateral de la celda del sprite. */}
    <Img src={staticFile(ZAQUEO)} style={{ position: 'absolute', width: 1180, height: 1770, left: -50, top: 560 }} />
    <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(6, 8, 24, 0.35) 0%, rgba(0,0,0,0) 14%)' }} />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 80, right: 80, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      LUCAS 19 · ZAQUEO
    </div>
    <div style={{ position: 'absolute', top: 392, left: 70, right: 70, textAlign: 'center', font: '700 96px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      La silla vacía
    </div>
  </AbsoluteFill>
);
