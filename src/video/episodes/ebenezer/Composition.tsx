import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import type { Camera } from '../../stage/camera';
import { LayeredShotView, type LayeredShot } from '../../stage/layered';
import { grow, quadMatrix, type Pt } from './perspective';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { MAN_S1_AT, PIE_AT, PIEDRA, shots, toScreen } from './shots';
import { cues, cueVolume } from './sound';

// HIST-011 · animatic (docs/plans/HIST-011-plan.md). Desde review-02 con CANT (E3b, en shots.ts) y FOTOS (galería). Misma estructura que HIST-008 (zaqueo/Composition.tsx).
// Zonas seguras (docs/DIRECCION-VISUAL.md): ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres.
// Los subtítulos no tapan caras: cada tramo elige banda alta, media o baja según dónde caen las caras
// (tabla «Colocación» del plan, ajustada en la revisión de fotogramas).
// Un solo destello en todo el video (718, en shots.ts); los barridos de luz son cálidos y no son destellos.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ACCENT = '#e6c58c';
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(interpolate(frame, [from, from + fadeIn], [0, 1], clamp), interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'mid' | 'bottom';

/** Banda de subtítulos y cita por tramo de la composición (cuadros globales). */
const BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 164, band: 'mid' }, // E1: entre el título y la cabeza del avaro; abajo taparía la llama y las monedas
  { from: 164, to: 301, band: 'bottom' }, // E2: la hierba; los títulos van arriba
  { from: 301, to: 501, band: 'top' }, // E3a–E3c: caras en el tercio medio e inferior
  { from: 501, to: 605, band: 'bottom' }, // E4a: horizonte, sin caras
  { from: 605, to: 660, band: 'top' }, // E4b: caras en el centro
  { from: 660, to: 730, band: 'bottom' }, // E5a: Samuel desde abajo, la cara arriba; el texto sobre la túnica
  { from: 730, to: 776, band: 'top' }, // E5b: caras abajo
  { from: 776, to: 851, band: 'bottom' }, // E5c: horizonte, sin caras
  { from: 851, to: 1086, band: 'top' }, // E6: la cara de Samuel ocupa el centro (abajo la taparía); la cita, sobre el cielo
  { from: 1086, to: SCENE_FRAMES, band: 'top' }, // E7–E8: manos y mesa abajo
];
const bandAt = (frame: number): Band => BANDS.find((b) => frame >= b.from && frame < b.to)?.band ?? 'bottom';

const bandStyle = (band: Band): React.CSSProperties =>
  band === 'top' ? { top: 290 } : band === 'mid' ? { top: 540 } : { bottom: 680 };

const BAND_SHADE: Record<Band, string> = {
  top: 'linear-gradient(180deg, rgba(14, 8, 6, 0.55) 0%, rgba(14, 8, 6, 0.35) 22%, rgba(0,0,0,0) 38%)',
  mid: 'linear-gradient(180deg, rgba(14, 8, 6, 0.45) 0%, rgba(14, 8, 6, 0.5) 24%, rgba(14, 8, 6, 0.4) 36%, rgba(0,0,0,0) 44%)',
  bottom: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(14, 8, 6, 0.55) 60%, rgba(14, 8, 6, 0.25) 100%)',
};

const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const quote = quotes.find((q) => frame >= q.from && frame < q.to);
  const label = onScreen.labels.find((l) => frame >= l.from && frame < l.to);
  const { title, closing, meaning } = onScreen;
  const showTitle = frame >= title.from && frame < title.to;
  const showMeaning = frame >= meaning.from && frame < meaning.to;
  const showClosing = frame >= closing.from && frame < closing.to;
  const band = bandAt(frame);
  // Durante el relámpago (718–736) el degradado de la banda se retira: si no, deja una franja oscura sobre el blanco.
  const flash = interpolate(frame, [717, 718, 720, 729, 736], [0, 0.5, 1, 0.35, 0], clamp);
  const shades = new Set<Band>();
  if (caption || quote) shades.add(band);
  if (showClosing || label || showTitle || showMeaning) shades.add('top');

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {[...shades].map((b) => (
        <AbsoluteFill key={b} style={{ background: BAND_SHADE[b], opacity: 1 - flash }} />
      ))}

      {showTitle ? (
        <div style={{ position: 'absolute', top: 290, left: 90, right: 120, textAlign: 'center', font: '700 92px/1.1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: interpolate(frame, [title.to - 8, title.to], [1, 0], clamp) }}>
          {title.text}
        </div>
      ) : null}

      {showMeaning ? (
        <div style={{ position: 'absolute', top: 300, left: 90, right: 120, textAlign: 'center', font: '700 68px/1.15 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, meaning.from, meaning.to, 8, 6) }}>
          {meaning.text}
        </div>
      ) : null}

      {label ? (
        <div style={{ position: 'absolute', top: 310, left: 90, right: 120, textAlign: 'center', font: '700 52px Arial, sans-serif', letterSpacing: 10, textTransform: 'uppercase', color: ACCENT, textShadow: SHADOW, opacity: fade(frame, label.from, label.to, 6, 6) }}>
          {label.text}
        </div>
      ) : null}

      {quote ? (
        <div style={{ position: 'absolute', ...bandStyle(band), left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, quote.from, quote.to, 8, 6) }}>
          <p style={{ margin: '0 0 16px', font: '700 28px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <p style={{ margin: 0, font: 'italic 400 64px/1.18 Georgia, serif' }}>«{quote.text}»</p>
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 300, left: 110, right: 140, textAlign: 'center', font: '400 66px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, closing.from, closing.to, 10, 8) }}>
          {closing.text}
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
 * Barrido de luz cálida de izquierda a derecha (plan, «Barrido de luz»).
 * `reveal`: un velo oscuro se retira detrás del frente de luz (E2, la piedra aparece). Sin velo: una banda cálida
 * cruza el cuadro y cubre el corte E5c → E6 (no es un destello: sube despacio y es ámbar).
 */
const Sweep: React.FC<{ duration: number; reveal?: boolean; peak?: number }> = ({ duration, reveal = false, peak = 0.6 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, duration], [-0.3, 1.3], clamp);
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  const glow = reveal ? interpolate(frame, [0, duration * 0.4, duration], [0.9, 0.8, 0], clamp) : interpolate(frame, [0, duration / 2, duration], [0, peak, 0], clamp);
  return (
    <AbsoluteFill>
      {reveal ? (
        <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(5,3,2,0) ${pct(p - 0.3)}, rgba(5,3,2,0.96) ${pct(p)})` }} />
      ) : null}
      <AbsoluteFill
        style={{
          opacity: glow,
          mixBlendMode: 'screen',
          background: `linear-gradient(100deg, rgba(255,190,110,0) ${pct(p - 0.45)}, rgba(255,196,120,0.85) ${pct(p - 0.12)}, rgba(255,214,150,0.6) ${pct(p)}, rgba(255,190,110,0) ${pct(p + 0.15)})`,
        }}
      />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ galería del celular (FOTOS)
/** FOTOS en el orden de la hoja (prompts §FOTOS); cada PNG mide 503 × 500 con la ilustración en x 16–487, y 16–484. */
const PHOTOS = ['cena', 'lluvia', 'abrazo', 'cafe', 'carretera', 'cumple'].map((n) => `assets/props/hist-011/fotos/fotos-${n}.png`);
/** Recorte dentro de la ilustración (2 px más adentro del borde del alfa, para no ver un filo transparente). */
const PHOTO_CROP = { x: 18, y: 18, w: 467, h: 464 };
const PHOTO_SIZE = { width: 503, height: 500 };
/** Cuadros globales en que pasa una foto (10 cuadros cada uno): dos en E7 y una en E8 («trajo»). */
const SWIPES = [1102, 1160, 1290];

/** Galería sin marca ni interfaz de ninguna app: una foto a la vez, a lo ancho y centrada, que pasa deslizando a la izquierda. */
const Gallery: React.FC<{ frame: number; width: number; height: number }> = ({ frame, width, height }) => {
  const done = SWIPES.filter((s) => frame >= s + 10).length;
  const active = SWIPES.find((s) => frame >= s && frame < s + 10);
  const t = active === undefined ? 0 : interpolate(frame, [active, active + 10], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const w = width * 0.96;
  const k = w / PHOTO_CROP.w;
  const h = PHOTO_CROP.h * k;
  const photo = (i: number, dx: number) => (
    <div
      key={i}
      style={{ position: 'absolute', left: dx + (width - w) / 2, top: (height - h) / 2, width: w, height: h, overflow: 'hidden', borderRadius: width * 0.02 }}
    >
      <Img
        src={staticFile(PHOTOS[i % PHOTOS.length])}
        style={{ position: 'absolute', left: -PHOTO_CROP.x * k, top: -PHOTO_CROP.y * k, width: PHOTO_SIZE.width * k, height: PHOTO_SIZE.height * k, maxWidth: 'none' }}
      />
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#16140f' }}>
      {photo(done, -t * width)}
      {active !== undefined ? photo(done + 1, (1 - t) * width) : null}
    </div>
  );
};

/** E7: la galería en el hueco de la pantalla de MAN-S1 (x 135–378, y 105–592 de la celda), agrandada 4 px. */
const E7_HOLE = {
  left: MAN_S1_AT.x + (135 - 256) * MAN_S1_AT.k - 4,
  top: MAN_S1_AT.y - (768 - 105) * MAN_S1_AT.k - 4,
  width: (378 - 135) * MAN_S1_AT.k + 8,
  height: (592 - 105) * MAN_S1_AT.k + 8,
};

/** E8: esquinas de la pantalla del celular en F4 `l1` (arriba, derecha, abajo, izquierda), agrandadas un 6 %. */
const PHONE: [Pt, Pt, Pt, Pt] = grow([{ x: 565, y: 1455 }, { x: 720, y: 1473 }, { x: 553, y: 1760 }, { x: 296, y: 1712 }], 1.06);
const GW = 300;
const GH = 600;

/** Sombra larga de la piedra (E2): el mismo PNG en negro, aplastado y girado hacia la derecha sobre su base. */
const stoneShadow = (camera: Camera) => {
  const base = toScreen(camera, PIE_AT.x, PIE_AT.y);
  const k = PIE_AT.k * camera.zoom;
  const { width, height } = PIEDRA.size;
  const ox = PIEDRA.anchor.x * k;
  const oy = PIEDRA.anchor.y * k;
  return (
    <Img
      src={staticFile(PIEDRA.src)}
      style={{
        position: 'absolute',
        left: base.x - ox,
        top: base.y - oy,
        width: width * k,
        height: height * k,
        transformOrigin: `${ox}px ${oy}px`,
        transform: 'rotate(78deg) scale(0.4, 1.15)',
        filter: 'brightness(0) blur(14px)',
        opacity: 0.6,
      }}
    />
  );
};

const UNDERLAYS: Record<string, LayeredShot['underlay']> = {
  bridge: (_f, camera) => stoneShadow(camera),
  present: (f) => (
    <div style={{ position: 'absolute', ...E7_HOLE, overflow: 'hidden' }}>
      <Gallery frame={1086 + f} width={E7_HOLE.width} height={E7_HOLE.height} />
    </div>
  ),
  closing: (f, camera) => {
    const q = PHONE.map((p) => toScreen(camera, p.x, p.y)) as [Pt, Pt, Pt, Pt];
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, width: GW, height: GH, transformOrigin: '0 0', transform: quadMatrix(GW, GH, q), overflow: 'hidden', borderRadius: 14 }}>
        <Gallery frame={1187 + f} width={GW} height={GH} />
      </div>
    );
  },
};

const allShots: LayeredShot[] = shots.map((s) => (UNDERLAYS[s.id] ? { ...s, underlay: UNDERLAYS[s.id] } : s));

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`EbenezerPublicacion`) va sin ella. */
export const Ebenezer: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {allShots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`shot:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}
    <Sequence name="barrido: revela la piedra" from={164} durationInFrames={37}>
      <Sweep duration={36} reveal />
    </Sequence>
    <Sequence name="barrido cálido E5c → E6" from={838} durationInFrames={24}>
      <Sweep duration={23} peak={0.75} />
    </Sequence>

    {clips.map((clip) => (
      <Sequence key={clip.file} name={clip.file} from={clip.from} durationInFrames={clip.frames}>
        <Audio src={staticFile(`assets/audio/narration/${clip.file}`)} />
      </Sequence>
    ))}

    {cues.map((cue) => (
      <Sequence key={cue.id} name={`audio:${cue.id}`} from={cue.from} durationInFrames={cue.to - cue.from}>
        <Audio src={staticFile(cue.file)} trimBefore={cue.trimBefore} loop={cue.loop} volume={(f) => cueVolume(cue, cue.from + f)} />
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
