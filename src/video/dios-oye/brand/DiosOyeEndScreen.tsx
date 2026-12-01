import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { NOCHE, AMBAR, CREMA, Onda, SOMBRA } from './tokens';

/**
 * Pantalla final de Dios oye (15 s a 30 fps), D2 del plan de HIST-013 (2026-11-30). La estructura es fija del programa;
 * el contenido lo pone cada capítulo:
 * - `word` y `meaning`: la palabra del episodio y lo que significa (Cap 1: «El Roi», el Dios que me ve, Gn 16:13);
 * - `reflection`: una reflexión corta, solo escrita (no se dice en voz);
 * - `invite`: la invitación a suscribirse.
 * Empieza donde termina `IsmaelSting wide` (misma capa oscura y el símbolo en el mismo lugar) y pasa al azul noche de la
 * plantilla de portadas (docs/dios-oye/PORTADAS.md), con el haz cálido desde arriba. Todo el texto va en la mitad alta:
 * la mitad baja queda libre para las tarjetas finales de YouTube Studio (suscribirse, siguiente video).
 */
export const DIOS_OYE_END_FRAMES = 450;

const SYMBOL = 'assets/brand/ismael-symbol-light-variant.png';

export type EndScreenProps = { word: string; meaning: string; reflection: string; invite: string };

export const DiosOyeEndScreen: React.FC<EndScreenProps> = ({ word, meaning, reflection, invite }) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const ease = { ...clamp, easing: Easing.out(Easing.cubic) };
  const night = interpolate(frame, [0, 60], [0, 1], ease);
  const symbol = interpolate(frame, [0, 40], [1, 0], ease);
  const appear = (at: number) => ({ opacity: interpolate(frame, [at, at + 36], [0, 1], ease), transform: `translateY(${interpolate(frame, [at, at + 36], [14, 0], ease)}px)` });
  const beam = interpolate(frame, [20, 90], [0, 1], ease) * (0.92 + 0.08 * Math.sin((2 * Math.PI * frame) / 180));

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* El velo del sting (0,55) que se vuelve azul noche. */}
      <AbsoluteFill style={{ opacity: 0.55, background: 'radial-gradient(ellipse 70% 80% at 50% 32%, rgba(34, 21, 15, 0.7) 0%, rgba(14, 9, 7, 0.95) 100%)' }} />
      <AbsoluteFill style={{ opacity: night, backgroundColor: NOCHE }} />
      {/* El haz de luz cálida que cae desde arriba (la plantilla de portadas). */}
      <AbsoluteFill
        style={{
          opacity: beam * 0.9,
          background: 'radial-gradient(ellipse 34% 70% at 50% -10%, rgba(242, 184, 102, 0.42) 0%, rgba(242, 184, 102, 0.12) 45%, rgba(242, 184, 102, 0) 75%)',
        }}
      />
      <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', top: 230, left: '50%', width: 220, marginLeft: -110, opacity: symbol }} />

      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ ...appear(24), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ font: '700 30px Arial, sans-serif', letterSpacing: 9, color: AMBAR }}>DIOS OYE</div>
          <div style={{ marginTop: 18 }}><Onda width={220} frame={frame} height={36} /></div>
        </div>
        <div style={{ ...appear(40), marginTop: 22, font: 'italic 700 116px/1 Georgia, serif', color: CREMA, textShadow: SOMBRA }}>{word}</div>
        <div style={{ ...appear(56), marginTop: 12, font: 'italic 400 46px/1.2 Georgia, serif', color: 'rgba(255, 244, 230, 0.88)' }}>{meaning}</div>
        <div style={{ ...appear(90), marginTop: 28, font: '400 36px/1.3 Georgia, serif', color: 'rgba(255, 244, 230, 0.78)' }}>{reflection}</div>
        <div style={{ ...appear(130), marginTop: 30, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 30px', borderRadius: 99, border: `2px solid ${AMBAR}`, font: '700 28px Arial, sans-serif', letterSpacing: 2, color: AMBAR }}>
          {invite}
        </div>
      </div>
      <Img src={staticFile(SYMBOL)} style={{ position: 'absolute', bottom: 46, right: 60, width: 70, opacity: interpolate(frame, [40, 80], [0, 0.85], clamp) }} />
    </AbsoluteFill>
  );
};
