import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-016 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// Sigue la guía `concepts/episodes/simeon-y-ana/instagram-cover-guide.png` con piezas aprobadas para el animatic:
// el atrio del templo (FT, placa completa, desenfocada como en P6) y Simeón con el niño en brazos (SIMB-S1 «paz»,
// ojos y boca cerrados, la pose de «despides a tu siervo en paz»). La luz cálida es la del Espíritu en P6: solo luz.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/hist-016-templo/hist-016-templo-full-reference.png';
const SIMB = 'assets/characters/hist-016/simeon-nino/s1/s1-paz.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(30, 16, 6, 0.85)';

/** FT (1620 × 2880) a 0,8: el santuario y la columnata detrás del título. */
const BG_K = 0.8;
/** Celda 512 × 768 con el ancla (262, 757) bajo el borde inferior, para que el corte recto nunca entre en cuadro. */
const SIM_K = 1.95;
const SIM_ANCHOR = { x: 540, y: 2045 };

export const SimeonYAnaCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#3a2614' }}>
    <Img
      src={staticFile(BG)}
      style={{ position: 'absolute', left: (1080 - 1620 * BG_K) / 2, top: -150, width: 1620 * BG_K, height: 2880 * BG_K, filter: 'blur(6px)' }}
    />
    {/* Luz cálida sobre Simeón (como la del Espíritu en P6). */}
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 540px 1035px, rgba(255, 228, 170, 0.45) 0px, rgba(255, 228, 170, 0) 720px)', mixBlendMode: 'screen' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(40, 22, 8, 0.6) 0%, rgba(40, 22, 8, 0.3) 28%, rgba(0,0,0,0) 40%)' }} />
    <Img
      src={staticFile(SIMB)}
      style={{ position: 'absolute', width: 512 * SIM_K, height: 768 * SIM_K, left: SIM_ANCHOR.x - 262 * SIM_K, top: SIM_ANCHOR.y - 757 * SIM_K }}
    />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      LUCAS 2 · SIMEÓN Y ANA
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 92px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      ¿Todavía esperando?
    </div>
  </AbsoluteFill>
);
