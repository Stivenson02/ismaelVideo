import { AbsoluteFill, Img, staticFile } from 'remotion';

// Portada vertical de HIST-011 (Instagram Reels; sirve como miniatura de Shorts si se puede subir). PROPUESTA.
// No hay imagen guía (COVER, prioridad C, no se generó): se compone con piezas aprobadas para el animatic,
// el campo de la piedra al atardecer (F3, capas l0 y l1) y Samuel junto a la piedra mirando al cielo (SAM-S2 «cielo»),
// con el encuadre y la escala del plano E6 («Hasta aquí nos ayudó Jehová»). El avaro queda fuera: es solo el guiño.
// La celda de Samuel viene cortada a la derecha y abajo: esos bordes quedan fuera del cuadro.
// El texto queda en el tercio superior, dentro del recorte 3:4 de la cuadrícula de Instagram (y 240–1680).

const BG_DIR = 'assets/backgrounds/hist-011-campo-piedra';
const SAMUEL = 'assets/characters/hist-011/samuel/s2/s2-cielo.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 3px 22px rgba(6, 8, 20, 0.85)';
// F3 (1500 × 2250) a la cobertura del plano E6 (zoom 0,8533, centro x 633): 1280 × 1920 pegado a la izquierda.
const plane = (n: number) => (
  <Img src={staticFile(`${BG_DIR}/hist-011-campo-piedra-l${n}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 1920 }} />
);
// Samuel a la escala de E6 (k 1,95, ancla (261, 757) en y 1975), pero 148 px más a la izquierda que en el video
// (x 620, no 768) para que la cara entre entera; el borde derecho de la celda sigue fuera (620 + 251 × 1,95 = 1109).
const K = 1.95;
const SAM_X = 620;

export const EbenezerCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b1030' }}>
    {plane(0)}
    {plane(1)}
    <Img src={staticFile(SAMUEL)} style={{ position: 'absolute', width: 512 * K, height: 768 * K, left: SAM_X - 261 * K, top: 1975 - 757 * K }} />
    <AbsoluteFill style={{ backgroundColor: 'rgb(255, 196, 140)', mixBlendMode: 'multiply', opacity: 0.3 }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6, 8, 24, 0.6) 0%, rgba(6, 8, 24, 0.3) 30%, rgba(0,0,0,0) 42%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(6, 8, 24, 0.35) 0%, rgba(0,0,0,0) 14%)' }} />
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 232, left: 495, width: 90, height: 'auto' }} />
    <div style={{ position: 'absolute', top: 345, left: 60, right: 60, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 8, color: '#e6c58c', textShadow: SHADOW }}>
      1 SAMUEL 7 · SAMUEL
    </div>
    <div style={{ position: 'absolute', top: 392, left: 60, right: 60, textAlign: 'center', font: '700 104px/1.04 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      ¿Ebenezer?
    </div>
  </AbsoluteFill>
);
