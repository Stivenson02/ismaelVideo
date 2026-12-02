import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-015 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía: se compone con piezas aprobadas para el animatic, el campo de Belén de noche (FC, placa
// completa), la luz de las huestes (HUESTES, en `screen` como en P7) y los pastores asombrados (PAST-S2 «asombro»,
// con la misma posición y escala que en el animatic). FC a cobertura: escala 1920 / 2520, 100 px fuera por lado.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG = 'assets/backgrounds/hist-015-campo-pastores/hist-015-campo-pastores-full-reference.png';
const HOST = 'assets/characters/angel/huestes-luz-hist-015.png';
const PASTORES = 'assets/characters/hist-015/pastores/s2/s2-asombro.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(4, 8, 24, 0.9)';

const Z = 1920 / 2520;
const OX = (1680 * Z - 1080) / 2;
/** Lienzo de FC → pantalla. */
const sx = (x: number) => x * Z - OX;
const sy = (y: number) => y * Z;

const HOST_W = 941 * 1.5 * Z;
const HOST_H = 1672 * 1.5 * Z;
const PAST_K = 1.35 * Z;

export const PastoresCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070b20' }}>
    <Img src={staticFile(BG)} style={{ position: 'absolute', left: -OX, top: 0, width: 1680 * Z, height: 1920 }} />
    <Img
      src={staticFile(HOST)}
      style={{ position: 'absolute', left: sx(840) - HOST_W / 2, top: sy(1000) - HOST_H / 2, width: HOST_W, height: HOST_H, mixBlendMode: 'screen', opacity: 0.75 }}
    />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4, 8, 24, 0.6) 0%, rgba(4, 8, 24, 0.3) 30%, rgba(0,0,0,0) 44%)' }} />
    {/* Celda 1254 × 1254 con el ancla (625, 1192) en (840, 2530) del lienzo, como en el animatic. */}
    <Img
      src={staticFile(PASTORES)}
      style={{ position: 'absolute', width: 1254 * PAST_K, height: 1254 * PAST_K, left: sx(840) - 625 * PAST_K, top: sy(2530) - 1192 * PAST_K }}
    />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      LUCAS 2 · LOS PASTORES
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 92px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      Navidad en turno de noche
    </div>
  </AbsoluteFill>
);
