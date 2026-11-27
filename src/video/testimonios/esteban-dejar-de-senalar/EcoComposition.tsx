import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from 'remotion';
import { IsmaelSting, ISMAEL_STING_FRAMES } from '../../brand/IsmaelSting';
import { AnimaticLabel, shadeSpans, ShotsLayer, TextLayer } from './Composition';
import { ECO_CUES, ECO_STARTS, ECO_STING_FROM, ecoCaptions, ecoCueVolume, SEGMENTS, trimOf } from './eco';

// HIST-007 · Eco A (Reel + Short). Plan: docs/plans/HIST-007-eco-plan.md. Reutiliza la larga sin cambiarla:
// cada fragmento muestra sus planos y sus textos en los cuadros de origen, desplazados al tiempo del Eco.

const ECO_SPANS = shadeSpans(ecoCaptions);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export const EstebanEco: React.FC<{ review?: boolean }> = ({ review = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {SEGMENTS.map((s, i) => {
      const len = s.video[1] - s.video[0];
      const audioFrom = s.audio[0] - s.video[0];
      const audioLen = s.audio[1] - s.audio[0];
      return (
        <Sequence key={s.id} name={`fragmento ${s.id}`} from={ECO_STARTS[i]} durationInFrames={len}>
          <Sequence from={-s.video[0]} name="larga (planos y textos)">
            <ShotsLayer />
            <TextLayer list={ecoCaptions} spans={ECO_SPANS} />
          </Sequence>
          <Sequence from={audioFrom} durationInFrames={audioLen} name={`voz ${s.clip}`}>
            {/* Fundido de 3 cuadros al cortar dentro de un audio, para que no chasquee. */}
            <Audio src={staticFile(`assets/audio/narration/${s.clip}`)} trimBefore={trimOf(s)} volume={(f) => interpolate(f, [audioLen - 3, audioLen], [1, 0], clamp)} />
          </Sequence>
        </Sequence>
      );
    })}

    {ECO_CUES.map((cue) => (
      <Sequence key={cue.id} name={`audio:${cue.id}`} from={cue.from} durationInFrames={cue.to - cue.from}>
        <Audio src={staticFile(cue.file)} trimBefore={cue.trimBefore} volume={(f) => ecoCueVolume(cue, cue.from + f)} />
      </Sequence>
    ))}

    <Sequence name="sting de marca" from={ECO_STING_FROM} durationInFrames={ISMAEL_STING_FRAMES}>
      <IsmaelSting />
    </Sequence>
    {review ? <AnimaticLabel /> : null}
  </AbsoluteFill>
);
