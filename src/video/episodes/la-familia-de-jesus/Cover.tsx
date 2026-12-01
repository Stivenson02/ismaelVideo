import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-009 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía (COVER, prioridad C, no se generó): se compone con piezas aprobadas para el animatic,
// la noche de Belén (FNAC) y la base de José y María con el niño (JM), como en el plano de Mt 1:16.
// La base de JM viene cortada a los lados y abajo: se dibuja más ancha que el cuadro y con el borde inferior fuera.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/hist-009-belen-noche/hist-009-belen-noche-full-reference.png';
const JM = 'assets/characters/hist-009/jose-maria/base.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(6, 8, 20, 0.85)';

export const LaFamiliaDeJesusCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b1030' }}>
    <Img src={staticFile(BG)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6, 8, 24, 0.7) 0%, rgba(6, 8, 24, 0.4) 30%, rgba(0,0,0,0) 44%)' }} />
    {/* 1024 × 1536 a 1,25: 1280 × 1920, 100 px fuera por cada lado; el corte inferior queda bajo el cuadro. */}
    <Img src={staticFile(JM)} style={{ position: 'absolute', width: 1280, height: 1920, left: -100, top: 560 }} />
    <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(6, 8, 24, 0.35) 0%, rgba(0,0,0,0) 14%)' }} />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      MATEO 1 · LA FAMILIA DE JESÚS
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 92px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      ¿A quién recortaste?
    </div>
  </AbsoluteFill>
);
