import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { LayeredShotView } from '../../stage/layered';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { shots } from './shots';
import { cues, cueVolume } from './sound';

// HIST-008 · animatic (docs/plans/HIST-008-plan.md). Zonas seguras (docs/DIRECCION-VISUAL.md):
// ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres. Los subtítulos no tapan caras:
// cada plano elige banda alta, media o baja según dónde caen las caras (tabla «Colocación» del plan,
// ajustada en la revisión de fotogramas).

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'mid' | 'bottom';

/** Banda de los subtítulos por tramo de la composición (cuadros globales). */
const CAPTION_BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 160, band: 'mid' }, // M1: la silla y la mesa van abajo; no hay caras
  { from: 160, to: 235, band: 'bottom' }, // P2: gente de espaldas
  { from: 235, to: 851, band: 'top' }, // P3a–P5a: caras en el tercio medio
  { from: 851, to: 938, band: 'top' }, // P6a–P6b: caras de la multitud y de Zaqueo en el tercio medio
  { from: 938, to: 1216, band: 'bottom' }, // P7–P8: caras en el tercio superior
];
const bandAt = (frame: number): Band => CAPTION_BANDS.find((b) => frame >= b.from && frame < b.to)?.band ?? 'bottom';

/** Las citas: Lc 19:5 arriba (Jesús en el claro, abajo); Lc 19:8 y 19:9 abajo (caras arriba). */
const QUOTE_BANDS: Record<string, Band> = { 'Lc 19:5': 'top', 'Lc 19:8': 'bottom', 'Lc 19:9': 'bottom' };

const bandStyle = (band: Band): React.CSSProperties =>
  band === 'top' ? { top: 290 } : band === 'mid' ? { top: 560 } : { bottom: 680 };

const BAND_SHADE: Record<Band, string> = {
  top: 'linear-gradient(180deg, rgba(14, 8, 6, 0.55) 0%, rgba(14, 8, 6, 0.35) 22%, rgba(0,0,0,0) 38%)',
  mid: 'linear-gradient(180deg, rgba(14, 8, 6, 0.45) 0%, rgba(14, 8, 6, 0.55) 26%, rgba(14, 8, 6, 0.5) 38%, rgba(0,0,0,0) 50%)',
  bottom: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(14, 8, 6, 0.55) 60%, rgba(14, 8, 6, 0.25) 100%)',
};

/** Burbujas de un chat familiar, sin nombres ni fotos (copiado y adaptado del gancho de HIST-004). */
const Bubbles: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= onScreen.bubblesTo) return null;
  const visible = onScreen.bubbles.filter((b) => frame >= b.from);
  if (visible.length === 0) return null;
  // Debajo del título mientras se ve; después la pila sube.
  const top = interpolate(frame, [82, 94], [400, 290], clamp);
  const out = interpolate(frame, [onScreen.bubblesTo - 6, onScreen.bubblesTo], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 110, right: 140, top, display: 'flex', flexDirection: 'column', gap: 14, opacity: out }}>
      {visible.map((b, i) => {
        const pop = interpolate(frame, [b.from, b.from + 5], [0.7, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
        return (
          <div
            key={i}
            style={{
              alignSelf: b.mine ? 'flex-end' : 'flex-start',
              transform: `scale(${pop})`,
              transformOrigin: b.mine ? '100% 100%' : '0% 100%',
              opacity: interpolate(frame, [b.from, b.from + 3], [0, 1], clamp),
              maxWidth: 640,
              padding: '16px 28px 18px',
              borderRadius: b.mine ? '30px 30px 8px 30px' : '30px 30px 30px 8px',
              background: b.mine ? 'rgba(246, 244, 240, 0.95)' : 'rgba(255, 234, 228, 0.97)',
              color: b.mine ? '#1d1d1f' : '#7a1d12',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
              font: `${b.mine ? 500 : 700} 40px/1.25 Arial, sans-serif`,
            }}
          >
            {b.text}
          </div>
        );
      })}
    </div>
  );
};

const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const quote = quotes.find((q) => frame >= q.from && frame < q.to);
  const label = onScreen.labels.find((l) => frame >= l.from && frame < l.to);
  const { title, closing } = onScreen;
  const showTitle = frame >= title.from && frame < title.to;
  const showClosing = frame >= closing.from && frame < closing.to;
  const capBand = bandAt(frame);
  const quoteBand = quote ? QUOTE_BANDS[quote.reference] ?? 'top' : 'top';
  const shades = new Set<Band>();
  if (caption) shades.add(capBand);
  if (quote) shades.add(quoteBand);
  if (showClosing) shades.add('mid');
  if (label) shades.add('top');

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {[...shades].map((band) => (
        <AbsoluteFill key={band} style={{ background: BAND_SHADE[band] }} />
      ))}

      {showTitle ? (
        <div style={{ position: 'absolute', top: 280, left: 90, right: 120, textAlign: 'center', font: '700 80px/1.1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: interpolate(frame, [title.to - 8, title.to], [1, 0], clamp) }}>
          {title.text}
        </div>
      ) : null}

      <Bubbles frame={frame} />

      {label ? (
        <div style={{ position: 'absolute', top: 300, left: 90, right: 120, textAlign: 'center', font: '700 46px Arial, sans-serif', letterSpacing: 10, textTransform: 'uppercase', color: ACCENT, textShadow: SHADOW, opacity: fade(frame, label.from, label.to, 8, 8) }}>
          {label.text}
        </div>
      ) : null}

      {quote ? (
        <div style={{ position: 'absolute', ...bandStyle(quoteBand), left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, quote.from, quote.to, 8, 6) }}>
          <p style={{ margin: '0 0 16px', font: '700 26px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <p style={{ margin: 0, font: 'italic 400 60px/1.18 Georgia, serif' }}>«{quote.text}»</p>
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 560, left: 110, right: 140, textAlign: 'center', font: '400 66px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from, closing.to, 10, 8) }}>
          {closing.text}
        </div>
      ) : null}

      {caption ? (
        <div style={{ position: 'absolute', ...bandStyle(capBand), left: 90, right: 120, textAlign: 'center', font: '400 54px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, caption.from, caption.to, 5, 4) }}>
          {caption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Disolvencia luminosa P8 → M9 (1206–1215): un destello cálido sube y baja mientras M9 entra. */
const WarmFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6, 10, 18], [0, 0.85, 0.85, 0], clamp);
  return (
    <AbsoluteFill
      style={{ opacity: o, mixBlendMode: 'screen', background: 'radial-gradient(ellipse 75% 60% at 50% 55%, rgba(255, 214, 150, 0.95) 0%, rgba(255, 170, 90, 0.5) 55%, rgba(255, 150, 70, 0.15) 100%)' }}
    />
  );
};

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`ZaqueoPublicacion`) va sin ella. */
export const Zaqueo: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {shots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`shot:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}
    <Sequence name="disolvencia luminosa" from={1203} durationInFrames={20}>
      <WarmFlash />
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
