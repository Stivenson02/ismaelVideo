import type React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import type { Guide, Passage } from './content';
import { AppScreen, GuideScreen, PhoneFrame, ReadingScreen } from './IsmaelApp';
import { SCREEN_H, SCREEN_W } from './theme';

/**
 * Inserto de la app de Ismael para los testimonios (HIST-007 «leo en mis mañanas»; HIST-006 lo usa solo con la lectura).
 * Un «pum» lleva del celular que la persona tiene en la mano a la pantalla: primero la lectura del Día, con el
 * versículo resaltado, y después, con un desplazamiento como en la app, la guía de Ismael. Al final el celular
 * vuelve a la mano. Va dentro de una <Sequence> que empieza en el «pum»; todos los cuadros son relativos a ella.
 * Reglas: docs/testimonios/README.md (la app solo en el presente de quien narra; letrero «Pantallas de la app de Ismael»).
 */
export type AppInsertProps = {
  passage: Passage;
  /** Guía de Ismael tras la lectura (HIST-007). Sin ella (HIST-006) el celular se queda en la lectura. */
  guide?: Guide;
  fecha: string;
  hora: string;
  /** Punto de pantalla donde está el celular en la mano (de ahí crece y ahí vuelve). */
  from: { x: number; y: number };
  /** Ancho de la pantalla del celular, en px del video. */
  width: number;
  /** Borde superior del celular ya abierto, en px del video. */
  top: number;
  /** Cuadros: fin del «pum», inicio y fin del paso a la guía, inicio del regreso y fin. */
  timing: { open: number; toGuide: number; guideIn: number; close: number; end: number };
  /** Desplazamiento de la lectura (inicio → fin) y posición de la guía, en px lógicos de la app (390 × 844). */
  scroll: { read: [number, number]; guide: number; guideDrift: number };
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const easeOut = Easing.out(Easing.cubic);
const pop = Easing.out(Easing.back(1.3));
const smooth = Easing.inOut(Easing.cubic);

export const AppInsert: React.FC<AppInsertProps> = ({ passage, guide, fecha, hora, from, width, top, timing, scroll }) => {
  const frame = useCurrentFrame();
  const { open, toGuide, guideIn, close, end } = timing;
  const scale = width / SCREEN_W;
  const bezel = Math.round(width * 0.035);
  const phoneW = width + bezel * 2;
  const phoneH = SCREEN_H * scale + bezel * 2;
  const centerOpen = { x: 540, y: top + phoneH / 2 };

  // 0 = en la mano (pequeño), 1 = abierto
  const t =
    frame < close
      ? interpolate(frame, [0, open], [0, 1], { ...clamp, easing: pop })
      : interpolate(frame, [close, end], [1, 0], { ...clamp, easing: easeOut });
  const s = 0.22 + 0.78 * t;
  const cx = from.x + (centerOpen.x - from.x) * Math.min(t, 1);
  const cy = from.y + (centerOpen.y - from.y) * Math.min(t, 1);
  const opacity = Math.min(interpolate(frame, [0, 3], [0, 1], clamp), interpolate(frame, [end - 3, end], [1, 0], clamp));

  // Sin guía (HIST-006) la lectura se desplaza suavemente hasta el regreso del celular a la mano.
  const scrollY = !guide
    ? interpolate(frame, [open, close], scroll.read, clamp)
    : frame < toGuide
      ? interpolate(frame, [open, toGuide], scroll.read, clamp)
      : frame < guideIn
        ? interpolate(frame, [toGuide, guideIn], [scroll.read[1], scroll.guide], { ...clamp, easing: smooth })
        : interpolate(frame, [guideIn, close], [scroll.guide, scroll.guide + scroll.guideDrift], clamp);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: cx - phoneW / 2,
          top: cy - phoneH / 2,
          transform: `scale(${s})`,
          transformOrigin: '50% 50%',
          opacity,
        }}
      >
        <PhoneFrame width={width}>
          <AppScreen hora={hora} scrollY={scrollY}>
            <ReadingScreen fecha={fecha} passage={passage} />
            {guide ? (
              <>
                <div style={{ height: 24 }} />
                <GuideScreen guide={guide} />
              </>
            ) : null}
          </AppScreen>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
