import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { FilmGrain, KineticText } from '../../stage/effects';
import { LayeredShotView, valueAt, type LayeredShot } from '../../stage/layered';
import { Luz } from './Luz';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { LUZ_KEYS, shots } from './shots';
import { cues, cueVolume } from './sound';

// HIST-015 · animatic (docs/plans/HIST-015-plan.md). Misma estructura que HIST-010 (jose/) y HIST-014 (maria/).
// Zonas seguras (docs/DIRECCION-VISUAL.md): ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres.
// Los subtítulos no tapan caras: cada tramo elige banda alta, media o baja según dónde caen las caras
// (tabla «Colocación» del plan, ajustada en la revisión de fotogramas).
// Nadie habla en cuadro: las dos citas las dice el narrador; no se anima ninguna boca.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';
/** Sombra más fuerte para las citas que van sobre la luz del ángel o de las huestes. */
const SHADOW_STRONG = '0 2px 10px rgba(10, 6, 4, 0.95), 0 0 28px rgba(10, 6, 4, 0.85)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'mid' | 'bottom';

/** Banda de subtítulos y citas por tramo de la composición (cuadros globales). */
const BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 72, band: 'mid' }, // M1: bajo el título, sobre la ventana; la cara del vigilante está más abajo
  { from: 72, to: 138, band: 'top' }, // M1: con el push-in la cara sube
  { from: 138, to: 229, band: 'mid' }, // P2: las cabezas empiezan en y ≈ 800; «Lucas 2» arriba
  { from: 229, to: 331, band: 'top' }, // P3: cielo arriba
  { from: 331, to: 490, band: 'mid' }, // P4 y P5a: caras abajo, el ángel arriba
  { from: 490, to: 1143, band: 'top' }, // P5b (cita), P6, P7 (cita), P8, P9 y P10
  { from: 1143, to: 1212, band: 'bottom' }, // P11: cayados y puños arriba
  { from: 1212, to: SCENE_FRAMES, band: 'top' }, // M2 (frase remate)
];
const bandAt = (frame: number): Band => BANDS.find((b) => frame >= b.from && frame < b.to)?.band ?? 'bottom';

const bandStyle = (band: Band): React.CSSProperties =>
  band === 'top' ? { top: 290 } : band === 'mid' ? { top: 560 } : { bottom: 680 };

const BAND_SHADE: Record<Band, string> = {
  top: 'linear-gradient(180deg, rgba(14, 8, 6, 0.55) 0%, rgba(14, 8, 6, 0.35) 22%, rgba(0,0,0,0) 38%)',
  mid: 'linear-gradient(180deg, rgba(14, 8, 6, 0.45) 0%, rgba(14, 8, 6, 0.55) 26%, rgba(14, 8, 6, 0.4) 38%, rgba(0,0,0,0) 46%)',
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
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW_STRONG, opacity: fade(frame, quote.from, quote.to, 1, 6) }}>
          <p style={{ margin: '0 0 16px', font: '700 28px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <KineticText words={quote.words} frame={frame} enter={8} style={{ margin: 0, font: 'italic 400 60px/1.18 Georgia, serif' }} />
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 300, left: 110, right: 140, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from - 1, closing.to, 1, 8) }}>
          <KineticText words={closing.words} frame={frame} enter={8} style={{ font: '400 68px/1.2 Georgia, serif' }} />
        </div>
      ) : null}

      {caption ? (
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 120, textAlign: 'center', font: '400 56px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: caption.from === 0 ? fade(frame, -1, caption.to, 1, 4) : fade(frame, caption.from, caption.to, 5, 4) }}>
          {caption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ el ángel y las huestes (underlay)
const luz = (id: string): LayeredShot['underlay'] => (f, camera, viewport) => {
  const k = LUZ_KEYS[id];
  return <Luz camera={camera} viewport={viewport} angel={valueAt(f, k.angel)} host={valueAt(f, k.host)} />;
};

const allShots: LayeredShot[] = shots.map((s) => (LUZ_KEYS[s.id] ? { ...s, underlay: luz(s.id) } : s));

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`PastoresPublicacion`) va sin ella. */
export const Pastores: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {allShots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`shot:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}

    <FilmGrain opacity={0.06} />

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
