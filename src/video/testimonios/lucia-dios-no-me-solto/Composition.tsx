import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { HilosEndScreen } from '../../brand/HilosEndScreen';
import { AppInsert } from '../../brand/app/AppInsert';
import { EZEQUIEL_36_25_27 } from '../../brand/app/content';
import { LayeredShotView } from '../../stage/layered';
import { captionAt, PHONE_POINT, shots } from './shots';
import { cues, cueVolume } from './sound';
import { captions, clips, END_FRAMES, onScreen, SCENE_FRAMES } from './story';

// HIST-006 · Testimonio — Lucía: Dios no me soltó · animatic de la versión larga (docs/plans/HIST-006-plan.md).
// Zonas seguras (docs/DIRECCION-VISUAL.md): ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres;
// subtítulos por encima de y ≈ 1250. Misma arquitectura que HIST-007.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

/** Inserto de la app (P11): del «pum» en 4756 al regreso en 4867. Solo la lectura de Ezequiel 36:25-27. */
const APP = { from: 4756, frames: 111 };
const inApp = (frame: number) => frame >= APP.from && frame < APP.from + APP.frames;

/**
 * Presencia suave (0–1) de un grupo de textos: sube y baja en `ramp` cuadros, así que entre dos frases
 * seguidas (separadas por 2 cuadros) el degradado de fondo no parpadea. Una sola línea de iluminación.
 */
const presence = (frame: number, spans: Array<[number, number]>, ramp = 12) =>
  spans.reduce((m, [a, b]) => Math.max(m, Math.min(interpolate(frame, [a - ramp, a], [0, 1], clamp), interpolate(frame, [b, b + ramp], [1, 0], clamp))), 0);

/** Une los tramos separados por menos de dos rampas: entre frases seguidas el degradado se queda al 100 %. */
const merge = (spans: Array<[number, number]>, gap = 24): Array<[number, number]> =>
  [...spans]
    .sort((x, y) => x[0] - y[0])
    .reduce<Array<[number, number]>>((acc, [a, b]) => {
      const last = acc[acc.length - 1];
      if (last && a - last[1] <= gap) last[1] = Math.max(last[1], b);
      else acc.push([a, b]);
      return acc;
    }, []);

/** Dónde va el subtítulo en este cuadro: arriba, sin tapar caras (posición `top`), o abajo. */
const captionPlace = (frame: number): { top: number } | 'bottom' => {
  if (inApp(frame)) return 'bottom';
  const p = captionAt.find(([a, b]) => frame >= a && frame < b);
  return p ? p[2] : { top: 300 };
};

const TOP_SPANS = merge([
  [onScreen.title.from, onScreen.title.to],
  [onScreen.closing.from, onScreen.closing.to],
  ...captions.filter((c) => captionPlace(c.from) !== 'bottom').map((c) => [c.from, c.to] as [number, number]),
]);
const BOTTOM_SPANS = merge(captions.filter((c) => captionPlace(c.from) === 'bottom').map((c) => [c.from, c.to] as [number, number]));

const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const { title, notice, appLabel, closing } = onScreen;
  const showTitle = frame >= title.from && frame < title.to;
  const noticeSpan = notice.spans.find(([a, b]) => frame >= a && frame < b);
  const showApp = frame >= appLabel.from && frame < appLabel.to;
  const showClosing = frame >= closing.from && frame < closing.to;
  const atEnd = noticeSpan !== undefined && noticeSpan[0] > SCENE_FRAMES / 2;
  const place = caption ? captionPlace(caption.from) : 'bottom';
  const topShade = presence(frame, TOP_SPANS);
  const bottomShade = presence(frame, BOTTOM_SPANS);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {bottomShade > 0 ? (
        <AbsoluteFill style={{ opacity: bottomShade, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(14, 8, 6, 0.55) 63%, rgba(14, 8, 6, 0.25) 100%)' }} />
      ) : null}
      {topShade > 0 ? (
        <AbsoluteFill style={{ opacity: topShade, background: 'linear-gradient(180deg, rgba(14, 8, 6, 0.6) 0%, rgba(14, 8, 6, 0.42) 22%, rgba(14, 8, 6, 0.12) 32%, rgba(0,0,0,0) 40%)' }} />
      ) : null}

      {showTitle ? (
        <div style={{ position: 'absolute', top: 280, left: 90, right: 120, textAlign: 'center', font: '700 62px/1.1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: interpolate(frame, [title.to - 10, title.to], [1, 0], clamp) }}>
          {title.text}
        </div>
      ) : null}

      {noticeSpan ? (
        <div
          style={{
            position: 'absolute', top: atEnd ? 610 : 372, left: 90, right: 120, textAlign: 'center', whiteSpace: 'pre-line',
            font: '600 26px/1.3 Arial, sans-serif', letterSpacing: 2, color: 'rgba(255, 248, 236, 0.88)', textShadow: SHADOW,
            opacity: fade(frame, noticeSpan[0], noticeSpan[1], 8, 8),
          }}
        >
          {notice.text}
        </div>
      ) : null}

      {showApp ? (
        <div style={{ position: 'absolute', top: 258, left: 90, right: 120, textAlign: 'center', font: '600 26px Arial, sans-serif', letterSpacing: 2, color: 'rgba(255, 248, 236, 0.9)', textShadow: SHADOW, opacity: fade(frame, appLabel.from, appLabel.to, 6, 6) }}>
          {appLabel.text}
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 320, left: 110, right: 130, textAlign: 'center', font: '400 64px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from, closing.to, 10, 4) }}>
          {closing.text}
        </div>
      ) : null}

      {caption ? (
        <div
          style={{
            position: 'absolute', left: 90, right: 120, display: 'flex', justifyContent: 'center',
            ...(place === 'bottom' ? { bottom: 680 } : { top: place.top }),
            opacity: fade(frame, caption.from, caption.to, 5, 4),
          }}
        >
          <div
            style={{
              textAlign: 'center', font: `${caption.italic ? 'italic ' : ''}400 52px/1.2 Georgia, serif`, color: caption.italic ? ACCENT : '#fff8ec', textShadow: SHADOW,
              // Sobre la pantalla clara de la app el subtítulo va en una caja oscura para que se lea.
              ...(inApp(frame) ? { background: 'rgba(20, 14, 10, 0.72)', borderRadius: 18, padding: '10px 22px' } : {}),
            }}
          >
            {caption.text}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. */
export const LuciaDiosNoMeSolto: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {shots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`plano:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}

    <Sequence name="inserto de la app" from={APP.from} durationInFrames={APP.frames}>
      {/* Solo la lectura (sin guía): el celular crece en el «pum», se sostiene y vuelve a la mano. */}
      <AppInsert
        passage={EZEQUIEL_36_25_27}
        fecha="Lunes, 23 de noviembre"
        hora="7:05"
        from={PHONE_POINT}
        width={760}
        top={310}
        timing={{ open: 8, toGuide: 101, guideIn: 101, close: 101, end: 111 }}
        scroll={{ read: [262, 300], guide: 0, guideDrift: 0 }}
      />
    </Sequence>

    {clips.map((clip) => (
      <Sequence key={clip.file} name={clip.file} from={clip.from} durationInFrames={clip.frames}>
        <Audio src={staticFile(`assets/audio/narration/${clip.file}`)} />
      </Sequence>
    ))}

    {cues.map((cue) => (
      <Sequence key={cue.id} name={`audio:${cue.id}`} from={cue.from} durationInFrames={cue.to - cue.from}>
        <Audio src={staticFile(cue.file)} trimBefore={cue.trimBefore} volume={(f) => cueVolume(cue, cue.from + f)} />
      </Sequence>
    ))}

    <Sequence name="textos" durationInFrames={SCENE_FRAMES}>
      <TextLayer />
    </Sequence>
    <Sequence name="sting de marca" from={SCENE_FRAMES} durationInFrames={ISMAEL_STING_FRAMES}>
      <IsmaelSting />
    </Sequence>
    {/* Pantalla final (12 s): el video debe durar más de 3:00 o YouTube lo carga como Short. Centro libre para los elementos de YouTube Studio. */}
    <Sequence name="pantalla final" from={SCENE_FRAMES + ISMAEL_STING_FRAMES} durationInFrames={END_FRAMES}>
      <HilosEndScreen title="Una puerta que se abrió" chapter="Capítulo 2 · Lucía" />
    </Sequence>
    {review ? <AnimaticLabel /> : null}
  </AbsoluteFill>
);
