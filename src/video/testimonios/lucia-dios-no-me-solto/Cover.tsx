import { AbsoluteFill, Img, staticFile } from 'remotion';

// Miniatura 16:9 del video largo de HIST-006 en YouTube (1920 × 1080). Propuesta, pendiente de aprobación.
// Usa la portada aprobada en la Fase 4 (Lucía de hoy mirando una puerta abierta con luz cálida; el arte no lleva texto) con el
// título, el nombre del programa y el símbolo oficial. En el inicio, explorar y suscripciones del celular, YouTube cambia la
// miniatura 16:9 de un video vertical por un cuadro 4:5 que elige solo; esta se ve en la página del video, el historial y la computadora.

const ART = 'assets/concepts/episodes/hist-006-lucia-dios-no-me-solto/cover-guia.png'; // 941 × 1672
const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const SHADOW = '0 4px 26px rgba(4, 10, 26, 0.85)';
const BLUE = '#0b2a56';

export const LuciaMiniatura: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BLUE, overflow: 'hidden' }}>
    {/* La portada a la derecha, encuadrada en Lucía y la puerta (se corta a la altura del pecho). */}
    <Img src={staticFile(ART)} style={{ position: 'absolute', left: 820, top: -520, width: 1100, height: 1955 }} />
    {/* El borde izquierdo de la portada se funde con el azul del texto. */}
    <AbsoluteFill style={{ background: `linear-gradient(90deg, ${BLUE} 0%, ${BLUE} 40%, rgba(11, 42, 86, 0.85) 46%, rgba(11, 42, 86, 0) 64%)` }} />
    {/* Luz cálida de la puerta. */}
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 88% 56%, rgba(255, 190, 90, 0.22) 0%, rgba(255, 190, 90, 0) 38%)' }} />
    <div style={{ position: 'absolute', left: 112, top: 150, font: '700 38px Arial, sans-serif', letterSpacing: 9, color: '#e6c58c', textShadow: SHADOW }}>
      LOS HILOS DE DIOS · CAP 2
    </div>
    <div style={{ position: 'absolute', left: 104, top: 236, width: 830, font: '700 128px/1.05 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
      Una puerta
      <br />
      que se abrió
    </div>
    <div style={{ position: 'absolute', left: 112, top: 560, font: '700 30px Arial, sans-serif', letterSpacing: 6, color: 'rgba(255, 248, 236, 0.9)', textShadow: SHADOW }}>
      INSPIRADO EN HISTORIAS REALES
    </div>
    <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', left: 124, top: 820, width: 92, height: 'auto' }} />
  </AbsoluteFill>
);
