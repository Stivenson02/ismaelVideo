import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-014 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía: se compone con piezas aprobadas para el animatic, la casa de María en Nazaret (FC, placa
// completa y desenfocada como en los primeros planos) y María en primer plano (MARIAC-S2 «sonrie», el «sí» de P7).
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/nazaret-casa-maria/nazaret-casa-maria-full-reference.png';
const MARIA = 'assets/characters/maria/primer-plano/s2/s2-sonrie.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(6, 8, 20, 0.85)';

export const MariaCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#1a1020' }}>
    <Img
      src={staticFile(BG)}
      style={{ position: 'absolute', inset: -20, width: 'calc(100% + 40px)', height: 'calc(100% + 40px)', objectFit: 'cover', filter: 'blur(8px)' }}
    />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(14, 8, 24, 0.7) 0%, rgba(14, 8, 24, 0.4) 30%, rgba(0,0,0,0) 46%)' }} />
    {/* Celda 512 × 768 a 2,1 (como en el animatic), con el ancla (258, 729) bajo el borde inferior. */}
    <Img src={staticFile(MARIA)} style={{ position: 'absolute', width: 1075, height: 1613, left: 600 - 258 * 2.1, top: 2250 - 729 * 2.1 }} />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      LUCAS 1 · MARÍA
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 92px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      ¿Se vale preguntarle a Dios?
    </div>
  </AbsoluteFill>
);
