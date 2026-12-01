import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-010 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía (COVER, prioridad C, no se generó): se compone con piezas aprobadas para el animatic,
// el taller de Nazaret al atardecer (F1) y José que se detiene con el cepillo en la mano (JOSE-S1 «detiene»).
// La figura va más ancha que el cuadro para que no se vea el corte lateral de la celda del sprite; el corte
// inferior de la celda queda bajo el cuadro.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/nazaret-taller-jose/nazaret-taller-jose-full-reference.png';
const JOSE = 'assets/characters/jose/s1/s1-detiene.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(6, 8, 20, 0.85)';

export const JoseCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b1030' }}>
    <Img src={staticFile(BG)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6, 8, 24, 0.65) 0%, rgba(6, 8, 24, 0.35) 30%, rgba(0,0,0,0) 44%)' }} />
    {/* Celda 512 × 768 a 2,3: 1178 × 1766, 49 px fuera por cada lado. */}
    <Img src={staticFile(JOSE)} style={{ position: 'absolute', width: 1178, height: 1766, left: -49, top: 560 }} />
    <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(6, 8, 24, 0.35) 0%, rgba(0,0,0,0) 14%)' }} />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      MATEO 1 · JOSÉ
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 92px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      El que siempre olvidamos
    </div>
  </AbsoluteFill>
);
