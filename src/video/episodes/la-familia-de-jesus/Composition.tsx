import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { LayeredShotView, type LayeredShot } from '../../stage/layered';
import { captions, clips, onScreen, quotes, SCENE_FRAMES } from './story';
import { shots } from './shots';
import { cues, cueVolume } from './sound';
import { ACCENT, InkNames, irisClip, irisFrom, MedallionLights, Phone, ScrollRoller, scrollMask, WarmFlash } from './overlays';

// HIST-009 · animatic (docs/plans/HIST-009-plan.md). Zonas seguras (docs/DIRECCION-VISUAL.md):
// ~250 px arriba, ~670 px abajo y ~120 px a la derecha libres. Los subtítulos no tapan caras:
// cada tramo elige su banda según dónde caen las caras o los medallones (tabla «Colocación» del plan,
// ajustada en la revisión de fotogramas).

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const SHADOW = '0 2px 18px rgba(10, 6, 4, 0.9)';

const fade = (frame: number, from: number, to: number, fadeIn = 6, fadeOut = 6) =>
  Math.min(fadeIn > 0 ? interpolate(frame, [from, from + fadeIn], [0, 1], clamp) : 1, interpolate(frame, [to - fadeOut, to], [1, 0], clamp));

type Band = 'top' | 'gap' | 'bottom';

/** Banda de los subtítulos por tramo (cuadros globales). */
const CAPTION_BANDS: Array<{ from: number; to: number; band: Band }> = [
  { from: 0, to: 140, band: 'gap' }, // G1: entre el título y el celular
  { from: 140, to: 370, band: 'bottom' }, // P2 y principio de P3: árbol completo, sin caras
  { from: 370, to: 433, band: 'gap' }, // final de P3: entre el medallón de Urías y los de la fila 4 (Tamar queda abajo)
  { from: 433, to: 711, band: 'bottom' }, // P4a–P4c: caras en el tercio superior
  { from: 711, to: 829, band: 'top' }, // P5a: encima del medallón vacío; la cita va debajo
  { from: 829, to: 920, band: 'bottom' }, // P5b: David de espaldas
  { from: 920, to: 1042, band: 'gap' }, // P6a: los nombres van sobre los medallones de abajo
  { from: 1042, to: 1093, band: 'bottom' }, // P6a: subida a la copa
];
const bandAt = (frame: number): Band => CAPTION_BANDS.find((b) => frame >= b.from && frame < b.to)?.band ?? 'bottom';

/** Mt 1:6 debajo del medallón vacío; Mt 1:16 arriba, sobre las cabezas. */
const QUOTE_POS: Record<string, React.CSSProperties> = { 'Mt 1:6': { top: 1110 }, 'Mt 1:16': { top: 290 } };

const bandStyle = (band: Band): React.CSSProperties => (band === 'top' ? { top: 290 } : band === 'gap' ? { top: 470 } : { bottom: 680 });

const BAND_SHADE: Record<Band | 'quoteLow', string> = {
  top: 'linear-gradient(180deg, rgba(14, 8, 6, 0.55) 0%, rgba(14, 8, 6, 0.35) 22%, rgba(0,0,0,0) 36%)',
  gap: 'linear-gradient(180deg, rgba(14, 8, 6, 0.5) 0%, rgba(14, 8, 6, 0.4) 26%, rgba(14, 8, 6, 0.3) 33%, rgba(0,0,0,0) 40%)',
  bottom: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(14, 8, 6, 0.55) 62%, rgba(14, 8, 6, 0.25) 100%)',
  quoteLow: 'linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(14, 8, 6, 0.5) 60%, rgba(14, 8, 6, 0.5) 66%, rgba(0,0,0,0) 72%)',
};

const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const quote = quotes.find((q) => frame >= q.from && frame < q.to);
  const label = onScreen.labels.find((l) => frame >= l.from && frame < l.to);
  const name = onScreen.names.find((n) => frame >= n.from && frame < n.to);
  const { title, closing } = onScreen;
  const showTitle = frame >= title.from && frame < title.to;
  const showClosing = frame >= closing.from && frame < closing.to;
  const capBand = bandAt(frame);
  const shades = new Set<keyof typeof BAND_SHADE>();
  if (caption) shades.add(capBand);
  if (quote) shades.add(quote.reference === 'Mt 1:6' ? 'quoteLow' : 'top');
  if (showClosing || showTitle || label) shades.add('top');

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {[...shades].map((band) => (
        <AbsoluteFill key={band} style={{ background: BAND_SHADE[band] }} />
      ))}

      {showTitle ? (
        <div style={{ position: 'absolute', top: 290, left: 90, right: 120, textAlign: 'center', font: '700 78px/1.1 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: interpolate(frame, [title.to - 8, title.to], [1, 0], clamp) }}>
          {title.text}
        </div>
      ) : null}

      {label ? (
        <div style={{ position: 'absolute', top: 300, left: 90, right: 120, textAlign: 'center', font: '700 50px Arial, sans-serif', letterSpacing: 10, textTransform: 'uppercase', color: ACCENT, textShadow: SHADOW, opacity: fade(frame, label.from, label.to, 8, 8) }}>
          {label.text}
        </div>
      ) : null}

      {name ? (
        <div style={{ position: 'absolute', top: 1060, left: 90, right: 120, textAlign: 'center', font: 'italic 700 88px/1 Georgia, serif', color: ACCENT, textShadow: SHADOW, opacity: fade(frame, name.from, name.to, 6, 6) }}>
          {name.text}
        </div>
      ) : null}

      {quote ? (
        <div style={{ position: 'absolute', ...QUOTE_POS[quote.reference], left: 90, right: 130, textAlign: 'center', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, quote.from, quote.to, 8, 6) }}>
          <p style={{ margin: '0 0 14px', font: '700 26px Arial, sans-serif', letterSpacing: 4, textTransform: 'uppercase', color: ACCENT }}>{quote.reference}</p>
          <p style={{ margin: 0, font: 'italic 400 60px/1.18 Georgia, serif' }}>«{quote.text}»</p>
        </div>
      ) : null}

      {showClosing ? (
        <div style={{ position: 'absolute', top: 280, left: 100, right: 130, textAlign: 'center', font: '400 60px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW }}>
          {closing.lines.map((line) => (
            <p key={line.text} style={{ margin: '0 0 10px', opacity: fade(frame, line.from, closing.to, 10, 1) }}>
              {line.text}
            </p>
          ))}
        </div>
      ) : null}

      {caption ? (
        <div style={{ position: 'absolute', ...bandStyle(capBand), left: 90, right: 120, textAlign: 'center', font: '400 54px/1.2 Georgia, serif', color: '#fff8ec', textShadow: SHADOW, opacity: fade(frame, caption.from, caption.to, caption.from === 0 ? 0 : 5, 4) }}>
          {caption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const shot = (id: string): LayeredShot => {
  const s = shots.find((x) => x.id === id);
  if (!s) throw new Error(`Plano desconocido: ${id}`);
  return s;
};

/** Cuadro global dentro de una Sequence que empieza en `from`. */
const useGlobal = (from: number) => useCurrentFrame() + from;

const Hook: React.FC = () => {
  const f = useGlobal(0);
  return (
    <AbsoluteFill>
      <LayeredShotView shot={shot('hook')} />
      <Phone frame={f} />
    </AbsoluteFill>
  );
};

/** P2: el árbol aparece bajo la máscara del pergamino, que nace del marco de recorte (match cut). */
const Bridge: React.FC = () => {
  const f = useGlobal(140);
  return (
    <AbsoluteFill style={{ backgroundColor: '#1c110a' }}>
      <AbsoluteFill style={{ clipPath: scrollMask(f).clip }}>
        <LayeredShotView shot={shot('bridge')} />
        <MedallionLights shot="bridge" frame={f} />
      </AbsoluteFill>
      <ScrollRoller frame={f} />
    </AbsoluteFill>
  );
};

const Tree: React.FC<{ id: 'conflict' | 'unnamed' | 'written'; from: number }> = ({ id, from }) => {
  const f = useGlobal(from);
  return (
    <AbsoluteFill>
      <LayeredShotView shot={shot(id)} />
      <MedallionLights shot={id} frame={f} />
      {id === 'written' ? <InkNames frame={f} /> : null}
    </AbsoluteFill>
  );
};

/** Plano que entra con un iris desde un medallón (P3 → P4a, P6a → P6b), sin negro. */
const Iris: React.FC<{ id: string; frames: number; origin: { x: number; y: number; r: number } }> = ({ id, frames, origin }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ clipPath: irisClip(f, frames, origin) }}>
      <LayeredShotView shot={shot(id)} frameOffset={frames} />
    </AbsoluteFill>
  );
};

/** P7: entra con la disolvencia luminosa y sigue bajo el sting. */
const Closing: React.FC = () => {
  const s = shot('closing');
  const t = s.crossfadeIn ?? 0;
  const local = useCurrentFrame();
  const f = local + s.from - t;
  return (
    <AbsoluteFill style={{ opacity: interpolate(local, [0, t], [0, 1], clamp) }}>
      <LayeredShotView shot={s} frameOffset={t} />
      <Phone frame={f} />
    </AbsoluteFill>
  );
};

const IRIS_TAMAR = { frames: 8, origin: irisFrom('conflict', 425) };
const IRIS_FAMILY = { frames: 16, origin: irisFrom('written', 1077) };

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.55)' }}>
    ANIMATIC DE REVISIÓN
  </div>
);

const Plain: React.FC<{ id: string }> = ({ id }) => <LayeredShotView shot={shot(id)} />;

/** `review`: muestra la etiqueta de animatic. La versión de publicación (`LaFamiliaDeJesusPublicacion`) va sin ella. */
export const LaFamiliaDeJesus: React.FC<{ review?: boolean }> = ({ review = true }) => {
  const seq = (id: string, from: number, to: number, node: React.ReactNode) => (
    <Sequence key={id} name={`shot:${id}`} from={from} durationInFrames={to - from}>
      {node}
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {seq('hook', 0, 140, <Hook />)}
      {seq('bridge', 140, 325, <Bridge />)}
      {seq('conflict', 325, 433, <Tree id="conflict" from={325} />)}
      {seq('tamar', 433 - IRIS_TAMAR.frames, 503, <Iris id="tamar" {...IRIS_TAMAR} />)}
      {seq('rahab', 503, 622, <Plain id="rahab" />)}
      {seq('ruth', 622, 711, <Plain id="ruth" />)}
      {seq('unnamed', 711, 829, <Tree id="unnamed" from={711} />)}
      {seq('david', 829, 920, <Plain id="david" />)}
      {seq('written', 920, 1093, <Tree id="written" from={920} />)}
      {seq('family', 1093 - IRIS_FAMILY.frames, 1187, <Iris id="family" {...IRIS_FAMILY} />)}
      {seq('closing', 1187 - (shot('closing').crossfadeIn ?? 0), 1390, <Closing />)}
      <Sequence name="disolvencia luminosa" from={1174} durationInFrames={20}>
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
};
