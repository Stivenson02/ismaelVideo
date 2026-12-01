import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { LayeredShotView } from '../../stage/layered';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { shots } from './shots';
import { cues, cueVolume } from './sound';

// HIST-010 · animatic (docs/plans/HIST-010-plan.md). Misma estructura que HIST-008 (zaqueo/Composition.tsx).
// Zonas seguras (docs/DIRECCION-VISUAL.md): ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres.
// Los subtítulos no tapan caras: cada tramo elige banda alta, media o baja según dónde caen las caras
// (tabla «Colocación» del plan, ajustada en la revisión de fotogramas).

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'mid' | 'bottom';

/** Banda de subtítulos y citas por tramo de la composición (cuadros globales). */
const BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 122, band: 'mid' }, // M1: bajo el título; pared y ventana, las figuras en la mesa
  { from: 122, to: 184, band: 'top' }, // M1 push-in: la caja sube al centro del cuadro
  { from: 184, to: 458, band: 'bottom' }, // P2–P3b: caras de José y María en el tercio superior; el banco abajo
  { from: 458, to: 538, band: 'top' }, // P4a: las caras del pueblo en la mitad baja
  { from: 538, to: 770, band: 'top' }, // P4b: la cara de José en el centro; la cita larga no cabe abajo sin taparla
  { from: 770, to: 1063, band: 'top' }, // P5–P6a: José en la mitad baja
  { from: 1063, to: 1144, band: 'bottom' }, // P6b: caras en el tercio medio-alto
  { from: 1144, to: SCENE_FRAMES, band: 'top' }, // P6c: las caras de JMN llegan al centro; M2: frase remate arriba
];
const bandAt = (frame: number): Band => BANDS.find((b) => frame >= b.from && frame < b.to)?.band ?? 'bottom';

const bandStyle = (band: Band): React.CSSProperties =>
  band === 'top' ? { top: 290 } : band === 'mid' ? { top: 560 } : { bottom: 680 };

const BAND_SHADE: Record<Band, string> = {
  top: 'linear-gradient(180deg, rgba(14, 8, 6, 0.55) 0%, rgba(14, 8, 6, 0.35) 22%, rgba(0,0,0,0) 38%)',
  mid: 'linear-gradient(180deg, rgba(14, 8, 6, 0.45) 0%, rgba(14, 8, 6, 0.55) 26%, rgba(14, 8, 6, 0.5) 38%, rgba(0,0,0,0) 50%)',
  bottom: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(14, 8, 6, 0.55) 60%, rgba(14, 8, 6, 0.25) 100%)',
};

const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const quote = quotes.find((q) => frame >= q.from && frame < q.to);
  const label = onScreen.labels.find((l) => frame >= l.from && frame < l.to);
  const { title, closing } = onScreen;
  const showTitle = frame >= title.from && frame < title.to;
  const showClosing = frame >= closing.from && frame < closing.to;
  const band = bandAt(frame);
  const shades = new Set<Band>();
  if (caption || quote) shades.add(band);
  if (showClosing || label || showTitle) shades.add('top');

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {[...shades].map((b) => (
        <AbsoluteFill key={b} style={{ background: BAND_SHADE[b] }} />
      ))}

      {showTitle ? (
        <div style={{ position: 'absolute', top: 280, left: 90, right: 120, textAlign: 'center', font: '700 80px/1.1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: interpolate(frame, [title.to - 8, title.to], [1, 0], clamp) }}>
          {title.text}
        </div>
      ) : null}

      {label ? (
        <div style={{ position: 'absolute', top: 300, left: 90, right: 120, textAlign: 'center', font: '700 46px Arial, sans-serif', letterSpacing: 10, textTransform: 'uppercase', color: ACCENT, textShadow: SHADOW, opacity: fade(frame, label.from, label.to, 8, 8) }}>
          {label.text}
        </div>
      ) : null}

      {quote ? (
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, quote.from, quote.to, 8, 6) }}>
          <p style={{ margin: '0 0 16px', font: '700 26px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <p style={{ margin: 0, font: 'italic 400 56px/1.18 Georgia, serif' }}>«{quote.text}»</p>
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 300, left: 110, right: 140, textAlign: 'center', font: '400 66px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from, closing.to, 10, 8) }}>
          {closing.text}
        </div>
      ) : null}

      {caption ? (
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 120, textAlign: 'center', font: '400 54px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, caption.from, caption.to, 5, 4) }}>
          {caption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Barrido de luz P5 → P6a (947–980): la luz del sueño llena el cuadro, cubre el corte de 965 y baja sobre la mañana.
 * Pico 0,8 y centrado en la ventana, para no lavar la cara de José (abajo a la izquierda).
 */
const LightSweep: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 15, 20, 33], [0, 0.8, 0.8, 0], clamp);
  return (
    <AbsoluteFill
      style={{ opacity: o, mixBlendMode: 'screen', background: 'radial-gradient(ellipse 80% 62% at 55% 42%, rgba(255, 238, 205, 0.95) 0%, rgba(255, 205, 140, 0.55) 55%, rgba(255, 180, 110, 0.12) 100%)' }}
    />
  );
};

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`JosePublicacion`) va sin ella. */
export const Jose: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {shots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`shot:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}
    <Sequence name="barrido de luz" from={947} durationInFrames={34}>
      <LightSweep />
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
    {review ? <AnimaticLabel /> : null}
  </AbsoluteFill>
);
