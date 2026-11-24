import { AbsoluteFill, Img, staticFile } from 'remotion';

// Miniatura 16:9 del video largo de HIST-007 en YouTube (1920 × 1080). Propuesta, pendiente de aprobación.
// Compone artes aprobados (el despacho y Esteban señalando, del gancho) con el título y el símbolo oficial;
// los artes no llevan texto propio. Él señala hacia el título: «Dejé de señalar».
// En el inicio, explorar y suscripciones del celular, YouTube cambia la miniatura 16:9 de un video vertical por un
// cuadro 4:5 que elige solo; esta se ve en la página del video, el historial y la computadora.

const BG = 'assets/backgrounds/hist-007-despacho/hist-007-despacho-full-reference.png';
const ESTEBAN = 'assets/characters/hist-007/esteban/s1/esteban-s1-senala.png';
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 4px 26px rgba(6, 8, 20, 0.85)';

export const EstebanMiniatura: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#141a2e', overflow: 'hidden' }}>
    {/* El fondo (1440 × 2560) a lo ancho, mostrando el librero, la cruz y la ventana. */}
    <Img
      src={staticFile(BG)}
      style={{ position: 'absolute', left: -40, top: -330, width: 2000, height: 3556, filter: 'blur(7px) brightness(0.62) saturate(0.85)' }}
    />
    <AbsoluteFill
      style={{ background: 'linear-gradient(90deg, rgba(10, 14, 32, 0.92) 0%, rgba(10, 14, 32, 0.72) 38%, rgba(10, 14, 32, 0.1) 62%, rgba(0, 0, 0, 0) 100%)' }}
    />
    {/* Luz cálida de la lámpara detrás de él. */}
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 74% 38%, rgba(255, 190, 120, 0.28) 0%, rgba(255, 190, 120, 0) 42%)' }} />
    <Img
      src={staticFile(ESTEBAN)}
      style={{ position: 'absolute', left: 1050, top: 34, width: 802, height: 1203, filter: 'drop-shadow(0 18px 40px rgba(0, 0, 0, 0.55))' }}
    />
    <div style={{ position: 'absolute', left: 120, top: 268, font: '700 40px Arial, sans-serif', letterSpacing: 10, color: '#e6c58c', textShadow: SHADOW }}>
      TESTIMONIO REAL
    </div>
    <div style={{ position: 'absolute', left: 112, top: 330, width: 900, font: '700 168px/1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      Dejé de
      <br />
      señalar
    </div>
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', left: 124, top: 820, width: 92, height: 'auto' }} />
  </AbsoluteFill>
);
