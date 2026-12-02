import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { FilmGrain, KineticText } from '../../stage/effects';
import { LayeredShotView, valueAt, type LayeredShot } from '../../stage/layered';
import { Luz } from './Luz';
import { HAND, Manuscrito } from './Manuscrito';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { DEFRINGE_ID, LUZ_KEYS, shots, WRITE, WRITE_YES } from './shots';
import { cues, cueVolume } from './sound';

// HIST-014 · animatic (docs/plans/HIST-014-plan.md). Misma estructura que HIST-010 (jose/Composition.tsx).
// Zonas seguras (docs/DIRECCION-VISUAL.md): ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres.
// Los subtítulos no tapan caras: cada tramo elige banda alta, media o baja según dónde caen las caras
// (tabla «Colocación» del plan, ajustada en la revisión de fotogramas).
// Nadie habla en cuadro: las tres citas las dice el narrador; no se anima ninguna boca.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'mid' | 'bottom';

/** Banda de subtítulos y citas por tramo de la composición (cuadros globales). */
const BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 170, band: 'mid' }, // M1: bajo el título, sobre la Biblia y la taza; la página y la letra quedan abajo
  { from: 170, to: 305, band: 'top' }, // P2 (primer plano, cara en el centro) y P3a (cielo arriba)
  { from: 305, to: 580, band: 'bottom' }, // P3b–P4b: caras en el tercio medio-alto
  { from: 580, to: 722, band: 'top' }, // P5: primer plano
  { from: 722, to: 824, band: 'bottom' }, // P6a: la cara de Gabriel arriba
  { from: 824, to: SCENE_FRAMES, band: 'top' }, // P6b, P6c (cita sobre la pared), P7 (primer plano) y M9 (frase remate)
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
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, quote.from, quote.to, 1, 6) }}>
          <p style={{ margin: '0 0 16px', font: '700 26px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <KineticText words={quote.words} frame={frame} enter={8} style={{ margin: 0, font: 'italic 400 56px/1.18 Georgia, serif' }} />
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 300, left: 110, right: 140, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from - 1, closing.to, 1, 8) }}>
          <KineticText words={closing.words} frame={frame} enter={8} style={{ font: '400 66px/1.2 Georgia, serif' }} />
        </div>
      ) : null}

      {caption ? (
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 120, textAlign: 'center', font: '400 54px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: caption.from === 0 ? fade(frame, -1, caption.to, 1, 4) : fade(frame, caption.from, caption.to, 5, 4) }}>
          {caption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Disolvencia por luz (M1 → P2 y P8 → M9): un resplandor cálido en `screen` sube, cubre el cruce y baja.
 * Pico ≤ 0,8 para no lavar la cara de María en P2.
 */
const LightDissolve: React.FC<{ duration: number; peakAt: number; peak?: number }> = ({ duration, peakAt, peak = 0.75 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, peakAt, peakAt + 4, duration], [0, peak, peak, 0], clamp);
  return (
    <AbsoluteFill
      style={{ opacity: o, mixBlendMode: 'screen', background: 'radial-gradient(ellipse 85% 65% at 50% 48%, rgba(255, 236, 200, 0.95) 0%, rgba(255, 200, 130, 0.55) 55%, rgba(255, 170, 100, 0.15) 100%)' }}
    />
  );
};

// ------------------------------------------------------------------ dibujos del plano (underlay)
const reveal = (f: number, [a, b]: readonly [number, number]) => interpolate(f, [a, b], [0, 1], clamp);
const question = (r1: number, r2: number) => [
  { text: onScreen.handwriting.lines[0], x: HAND.x0, y: HAND.lines[0], width: HAND.widths[0], reveal: r1 },
  { text: onScreen.handwriting.lines[1], x: HAND.x0, y: HAND.lines[1], width: HAND.widths[1], reveal: r2 },
];

const luz = (id: string): LayeredShot['underlay'] => (f, camera, viewport) => {
  const k = LUZ_KEYS[id];
  return <Luz camera={camera} viewport={viewport} opacity={valueAt(f, k.opacity)} scale={k.scale ? valueAt(f, k.scale) : undefined} />;
};

const UNDERLAYS: Record<string, LayeredShot['underlay']> = {
  hook: (f, camera, viewport) => <Manuscrito camera={camera} viewport={viewport} lines={question(reveal(f, WRITE.line1), reveal(f, WRITE.line2))} />,
  closing: (f, camera, viewport) => (
    <Manuscrito
      camera={camera}
      viewport={viewport}
      lines={[
        ...question(1, 1),
        { text: onScreen.handwriting.yes.text, x: HAND.yesX, y: HAND.yesY, width: HAND.yesW, reveal: reveal(f + 1182, WRITE_YES) },
      ]}
    />
  ),
  light: luz('light'),
  fearnot: luz('fearnot'),
  answer: luz('answer'),
  impossible: luz('impossible'),
  departed: luz('departed'),
};

const allShots: LayeredShot[] = shots.map((s) => (UNDERLAYS[s.id] ? { ...s, underlay: UNDERLAYS[s.id] } : s));

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`MariaPublicacion`) va sin ella. */
export const Maria: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {/* Erosiona 1,5 px el alfa de las manos: quita el filo verde que dejó el recorte del croma (sin tocar el arte). */}
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <filter id={DEFRINGE_ID} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius={1.5} result="core" />
        <feComposite in="SourceGraphic" in2="core" operator="in" />
      </filter>
    </svg>
    {allShots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`shot:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}
    <Sequence name="disolvencia por luz M1 → P2" from={150} durationInFrames={27}>
      <LightDissolve duration={26} peakAt={12} />
    </Sequence>
    <Sequence name="disolvencia por luz P8 → M9" from={1170} durationInFrames={23}>
      <LightDissolve duration={22} peakAt={8} />
    </Sequence>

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
