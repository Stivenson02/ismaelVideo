import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

/**
 * Pantalla final de Los Hilos de Dios (12 s a 30 fps), decisión del 2026-11-27 (HIST-006).
 * YouTube clasifica como Short todo video vertical de hasta 3 minutos; los Hilos son videos largos,
 * así que cada capítulo debe durar MÁS de 3:00 (docs/hilos/README.md). Esta pantalla sirve además de
 * «pantalla final» de YouTube: el centro y la parte baja quedan libres para los elementos que la persona
 * pone en YouTube Studio (siguiente video, suscribirse).
 *
 * Empieza exactamente donde termina IsmaelSting (misma capa oscura, mismo resplandor, mismo símbolo en
 * la misma posición), para que no haya salto entre el sting y la pantalla final. Colocarla en una
 * <Sequence> de HILOS_END_FRAMES cuadros justo después del sting, sobre el último plano de la escena.
 */
export const HILOS_END_FRAMES = 360;

const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';
const ACCENT = '#e8b670';

export const HilosEndScreen: React.FC<{ title: string; chapter: string }> = ({ title, chapter }) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const ease = { ...clamp, easing: Easing.out(Easing.cubic) };

  // Cuadro 0 = último cuadro del sting (veil 0,55; resplandor 0,85; símbolo a escala 1).
  const veil = interpolate(frame, [0, 70], [0.55, 0.96], ease);
  const text = interpolate(frame, [26, 66], [0, 1], ease);
  const textShift = interpolate(frame, [26, 66], [14, 0], ease);
  const drift = interpolate(frame, [0, 360], [1, 1.025], clamp);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{ opacity: veil, background: 'radial-gradient(ellipse 80% 55% at 50% 30%, rgba(34, 21, 15, 0.7) 0%, rgba(14, 9, 7, 0.95) 100%)' }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.85,
          background: 'radial-gradient(circle 360px at 50% 22%, rgba(232, 182, 112, 0.34) 0%, rgba(232, 182, 112, 0.08) 55%, rgba(232, 182, 112, 0) 100%)',
        }}
      />
      <Img
        src={staticFile(SYMBOL)}
        style={{ position: 'absolute', top: 290, left: '50%', width: 280, height: 'auto', marginLeft: -140, transform: `scale(${drift})` }}
      />
      <div style={{ position: 'absolute', top: 640, left: 110, right: 110, textAlign: 'center', opacity: text, transform: `translateY(${textShift}px)` }}>
        <div style={{ font: '700 32px Arial, sans-serif', letterSpacing: 9, color: ACCENT }}>LOS HILOS DE DIOS</div>
        <div style={{ marginTop: 26, font: '400 76px/1.1 Georgia, serif', color: '#fff8ec' }}>{title}</div>
        <div style={{ marginTop: 26, font: 'italic 400 44px/1.2 Georgia, serif', color: 'rgba(255, 248, 236, 0.82)' }}>{chapter}</div>
      </div>
    </AbsoluteFill>
  );
};
