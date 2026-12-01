import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { FilmGrain } from '../../stage/effects';
import { LayeredShotView } from '../../stage/layered';
import { DiosOyeEndScreen } from '../brand/DiosOyeEndScreen';
import { Banda, CitaCard, Rotulo, Subtitulo, Titulo } from '../brand/Textos';
import { AMBAR, CREMA, NOCHE, Onda, SOMBRA, fadeSpan } from '../brand/tokens';
import { CHAT, MENSAJES, MIO } from './chat';
import { captionTop, shots } from './shots';
import { cues, cueVolume } from './sound';
import { captions, citas, clips, END_FRAMES, onScreen, SCENE_FRAMES } from './story';

// HIST-013 · Dios oye Cap 1 — «Siento que nadie me ve» · animatic 16:9 (docs/plans/HIST-013-plan.md).
// Zonas seguras de YouTube: ~96 px a los lados, ~60 px arriba y abajo. Una sola voz (la de la persona usuaria).

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Presencia suave (0–1) de un grupo de textos, para que el degradado no destelle entre frases seguidas. */
const presence = (frame: number, spans: Array<[number, number]>, ramp = 12) =>
  spans.reduce((m, [a, b]) => Math.max(m, Math.min(interpolate(frame, [a - ramp, a], [0, 1], clamp), interpolate(frame, [b, b + ramp], [1, 0], clamp))), 0);
const merge = (spans: Array<[number, number]>, gap = 24): Array<[number, number]> =>
  [...spans]
    .sort((x, y) => x[0] - y[0])
    .reduce<Array<[number, number]>>((acc, [a, b]) => {
      const last = acc[acc.length - 1];
      if (last && a - last[1] <= gap) last[1] = Math.max(last[1], b);
      else acc.push([a, b]);
      return acc;
    }, []);
const isTop = (f: number) => captionTop.some(([a, b]) => f >= a && f < b);
const BOTTOM_SPANS = merge(captions.filter((c) => !isTop(c.from)).map((c) => [c.from, c.to] as [number, number]));
const TOP_SPANS = merge(captions.filter((c) => isTop(c.from)).map((c) => [c.from, c.to] as [number, number]));

/** Dónde va cada cita (donde no hay cara) y si es la grande. */
const citaPlace = (from: number): { side: 'left' | 'right' | 'center'; big?: boolean; y?: number } => {
  if (from >= 8100) return { side: 'center', big: true, y: 300 }; // T1: las dos citas otra vez, al centro
  if (from >= 4300 && from < 4700) return { side: 'left', big: true, y: 260 }; // B10: «Tú eres Dios que ve»
  if (from >= 6500 && from < 6980) return { side: 'right' }; // C7: Ismael a la izquierda
  if (from >= 3600 && from < 3780) return { side: 'center', y: 110 }; // B8: el ángel a la izquierda, Agar a la derecha
  return { side: 'left' };
};

// ------------------------------------------------------------------ H1 · el chat
const ChatInsert: React.FC = () => {
  const frame = useCurrentFrame();
  const o = fadeSpan(frame, CHAT.from + 2, CHAT.to, 10, 14);
  const arrived = MENSAJES.filter((m) => frame >= m.at);
  const visible = arrived.slice(-5);
  return (
    <div style={{ position: 'absolute', right: 150, top: 110, width: 560, height: 820, borderRadius: 42, background: 'rgba(14, 18, 34, 0.9)', boxShadow: '0 20px 70px rgba(0,0,0,0.6)', border: '2px solid rgba(255,255,255,0.08)', overflow: 'hidden', opacity: o }}>
      <div style={{ padding: '26px 30px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ font: '700 30px Arial, sans-serif', color: '#f1f3fa' }}>{CHAT.group}</div>
        <div style={{ font: '700 22px Arial, sans-serif', color: '#0d1024', background: '#8fd18b', borderRadius: 99, padding: '4px 14px' }}>{CHAT.unread} nuevos</div>
      </div>
      {/* Su mensaje, de hace dos horas, sin respuesta. */}
      <div style={{ padding: '22px 26px 6px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <div style={{ maxWidth: 420, background: '#2f5d8a', color: '#f4f8ff', font: '400 27px/1.3 Arial, sans-serif', padding: '14px 18px', borderRadius: '22px 22px 6px 22px' }}>{MIO.text}</div>
        <div style={{ marginTop: 8, font: '400 20px Arial, sans-serif', color: 'rgba(230,235,250,0.6)' }}>{MIO.time} · {MIO.seen}</div>
      </div>
      <div style={{ margin: '8px 26px', height: 1, background: 'rgba(255,255,255,0.08)' }} />
      <div style={{ padding: '6px 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.map((m) => {
          const pop = interpolate(frame, [m.at, m.at + 8], [0, 1], clamp);
          return (
            <div key={m.at} style={{ alignSelf: 'flex-start', maxWidth: 440, opacity: pop, transform: `translateY(${(1 - pop) * 16}px)` }}>
              <div style={{ font: '700 19px Arial, sans-serif', color: '#f2b866', marginBottom: 4 }}>{m.who}</div>
              <div style={{ background: 'rgba(255,255,255,0.1)', color: '#eef1fb', font: '400 26px/1.3 Arial, sans-serif', padding: '12px 16px', borderRadius: '6px 20px 20px 20px' }}>{m.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ A1 · para estos días
const Lectura: React.FC = () => {
  const frame = useCurrentFrame();
  const { from, to, kicker, text } = onScreen.reading;
  const o = fadeSpan(frame, from, to, 16, 14);
  if (o <= 0) return null;
  const rise = interpolate(frame, [from, from + 24], [30, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: 'absolute', left: 330, top: 110 + rise, width: 380, height: 822, borderRadius: 54, padding: 12, background: '#0b0d18', boxShadow: '0 30px 80px rgba(0,0,0,0.6)' }}>
        <Img src={staticFile('assets/brand/app-screens/lectura-genesis-16.png')} style={{ width: '100%', height: '100%', borderRadius: 44, objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'absolute', left: 860, top: 330, width: 900, transform: `translateY(${rise * 0.5}px)` }}>
        <div style={{ font: '700 34px Arial, sans-serif', letterSpacing: 8, color: AMBAR, textShadow: SOMBRA }}>{kicker.toUpperCase()}</div>
        <div style={{ marginTop: 20, font: 'italic 700 92px/1.08 Georgia, serif', color: CREMA, textShadow: SOMBRA }}>{text}</div>
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 18 }}>
          <Onda width={220} frame={frame} />
          <div style={{ font: '400 32px Georgia, serif', color: 'rgba(255,244,230,0.85)', textShadow: SOMBRA }}>en la app de Ismael</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 330, top: 950, width: 380, textAlign: 'center', font: '600 20px Arial, sans-serif', letterSpacing: 2, color: 'rgba(255,244,230,0.7)' }}>Pantalla de la app de Ismael</div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ textos
const TextLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = captions.find((c) => frame >= c.from && frame < c.to);
  const top = caption ? isTop(caption.from) : false;
  const { title, cold, coldTo, ismael, refs, closing, signature } = onScreen;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <Banda presence={presence(frame, BOTTOM_SPANS)} />
      <Banda presence={presence(frame, TOP_SPANS)} top />

      <Titulo frame={frame} from={title.from} to={title.to} kicker={title.kicker} text={title.text} />

      {cold.map((w, i) => (
        <Rotulo key={w.text} opacity={fadeSpan(frame, w.from, coldTo, 10, 12) * 0.85} x={i === 0 ? 160 : 300} y={i === 0 ? 220 : 340} size={70} italic color="rgba(214, 224, 240, 0.9)" align="left">
          {w.text}
        </Rotulo>
      ))}

      {citas.map((c) => {
        const p = citaPlace(c.from);
        return <CitaCard key={c.from} frame={frame} from={c.from} to={c.to} text={c.text} refText={c.ref} big={p.big} side={p.side} y={p.y} />;
      })}

      <Rotulo opacity={fadeSpan(frame, ismael.from, ismael.to, 12, 10)} x={600} y={560} size={68} italic>
        {ismael.text}
      </Rotulo>

      {refs.items.map((r, i) => (
        <Rotulo key={r.text} opacity={fadeSpan(frame, r.from, refs.to, 12, 14)} x={140} y={760 + i * 56} size={34} font="sans" color={AMBAR} align="left" spacing={4}>
          {r.text.toUpperCase()}
        </Rotulo>
      ))}

      {/* R1: la frase remate, dicha y escrita; después la firma con la onda. */}
      <Rotulo opacity={fadeSpan(frame, closing.from, SCENE_FRAMES + 4, 14, 10)} x={960} y={120} size={64} italic>
        {closing.text}
      </Rotulo>
      {fadeSpan(frame, signature.from - 14, SCENE_FRAMES + 4, 12, 10) > 0 ? (
        <div style={{ position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: fadeSpan(frame, signature.from - 14, SCENE_FRAMES + 4, 12, 10) }}>
          <div style={{ font: '700 40px Arial, sans-serif', letterSpacing: 10, color: AMBAR, textShadow: SOMBRA }}>{signature.text.toUpperCase()}</div>
          <div style={{ marginTop: 18 }}><Onda width={240} frame={frame} /></div>
        </div>
      ) : null}

      {caption ? <Subtitulo text={caption.text} top={top} opacity={fadeSpan(frame, caption.from, caption.to, 5, 4)} /> : null}
    </AbsoluteFill>
  );
};

const AnimaticLabel: React.FC = () => (
  <div style={{ position: 'absolute', top: 30, left: 40, font: '700 20px Arial, sans-serif', letterSpacing: 3, color: 'rgba(255, 248, 236, 0.5)' }}>ANIMATIC DE REVISIÓN</div>
);

/** `review`: muestra la etiqueta de animatic. */
export const DiosOyeNadieMeVe: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: NOCHE }}>
    {shots.map((shot) => {
      const t = shot.crossfadeIn ?? 0;
      return (
        <Sequence key={shot.id} name={`plano:${shot.id}`} from={shot.from - t} durationInFrames={shot.to - shot.from + t}>
          <LayeredShotView shot={shot} frameOffset={t} transitionFrames={t} />
        </Sequence>
      );
    })}

    <Sequence name="H1 · chat" from={CHAT.from} durationInFrames={CHAT.to - CHAT.from}>
      <ChatInsert />
    </Sequence>

    <FilmGrain opacity={0.07} />

    <Sequence name="A1 · lectura" durationInFrames={SCENE_FRAMES}>
      <Lectura />
    </Sequence>

    {clips.map((clip, i) => (
      <Sequence key={`${clip.file}-${i}`} name={clip.line} from={clip.from} durationInFrames={clip.frames}>
        <Audio src={staticFile(`assets/audio/narration/${clip.file}`)} />
      </Sequence>
    ))}

    {cues.map((cue) => (
      <Sequence key={cue.id} name={`audio:${cue.id}`} from={cue.from} durationInFrames={cue.to - cue.from}>
        <Audio src={staticFile(cue.file)} trimBefore={cue.trimBefore} volume={(f) => cueVolume(cue, cue.from + f)} />
      </Sequence>
    ))}

    <Sequence name="textos" durationInFrames={SCENE_FRAMES + ISMAEL_STING_FRAMES}>
      <TextLayer />
    </Sequence>
    <Sequence name="sting de marca" from={SCENE_FRAMES} durationInFrames={ISMAEL_STING_FRAMES}>
      <IsmaelSting wide />
    </Sequence>
    <Sequence name="pantalla final" from={SCENE_FRAMES + ISMAEL_STING_FRAMES} durationInFrames={END_FRAMES}>
      <DiosOyeEndScreen
        word="El Roi"
        meaning="el Dios que me ve"
        reflection="Nadie es invisible para Él."
        invite="Suscríbete y acompáñanos en el próximo Dios oye"
      />
    </Sequence>
    {review ? <AnimaticLabel /> : null}
  </AbsoluteFill>
);
