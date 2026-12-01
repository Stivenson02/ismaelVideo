import { useId } from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import type { Size } from './camera';

// Efectos de ambiente comunes a todos los programas (docs/technical/EFECTOS-DE-AMBIENTE.md).
// Todo se deriva del cuadro y de semillas fijas: el render es determinista y no depende del orden.
// Ningún efecto necesita arte: son la tercera cosa que se mueve en el plano (cámara, figura y ambiente).

type Keys = Array<[frame: number, value: number]>;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const at = (frame: number, keys: Keys | number | undefined, fallback: number) => {
  if (keys === undefined) return fallback;
  if (typeof keys === 'number') return keys;
  if (keys.length === 0) return fallback;
  if (keys.length === 1) return keys[0][1];
  return interpolate(frame, keys.map(([f]) => f), keys.map(([, v]) => v), clamp);
};

/** Ruido suave (suma de senos con fases fijas por semilla), en −1…1. Sirve para derivas que no se repiten a la vista. */
export const drift = (seed: string, frame: number, period = 120) => {
  let v = 0;
  const parts = [1, 2.31, 4.17];
  parts.forEach((m, i) => {
    const phase = random(`${seed}-p${i}`) * Math.PI * 2;
    v += Math.sin((2 * Math.PI * frame * m) / period + phase) / (i + 1);
  });
  return v / 1.83;
};

/* ───────────────────────── Partículas ───────────────────────── */

export type ParticleKind = 'dust' | 'sand' | 'embers' | 'rain' | 'snow' | 'sparkle' | 'petals';

export type ParticlesSpec = {
  kind: ParticleKind;
  /** Zona de pantalla donde viven (px de la ventana). Sin zona: toda la ventana. */
  area?: { x: number; y: number; w: number; h: number };
  count?: number;
  seed?: string;
  color?: string;
  /** Opacidad general 0–1, animable. */
  opacity?: Keys | number;
  /** Multiplica la velocidad (1 = la del tipo). Negativo invierte la dirección horizontal (viento contrario). */
  speed?: number;
  /** Multiplica el tamaño (1 = el del tipo). */
  size?: number;
  /** Dibujar detrás de las figuras (entre fondo y personajes). Por defecto van delante. */
  behind?: boolean;
  blend?: 'screen' | 'normal' | 'overlay';
};

type KindDef = { count: number; color: string; size: [number, number]; vx: [number, number]; vy: [number, number]; blur: number; twinkle: boolean; streak: boolean };

const KINDS: Record<ParticleKind, KindDef> = {
  // Motas en un haz de luz: casi quietas, flotan.
  dust: { count: 60, color: 'rgba(255,236,200,0.9)', size: [1.5, 4], vx: [-0.25, 0.25], vy: [-0.3, 0.1], blur: 0.6, twinkle: true, streak: false },
  // Arena a ras del suelo: rápida y horizontal.
  sand: { count: 140, color: 'rgba(226,190,140,0.75)', size: [1, 3], vx: [6, 12], vy: [-0.6, 0.6], blur: 0.8, twinkle: false, streak: true },
  // Chispas de fuego: suben y se apagan.
  embers: { count: 40, color: 'rgba(255,170,80,1)', size: [1.5, 3.5], vx: [-0.6, 0.6], vy: [-2.6, -1.2], blur: 0.4, twinkle: true, streak: false },
  rain: { count: 220, color: 'rgba(190,210,235,0.55)', size: [1, 1.6], vx: [-2, -1], vy: [26, 34], blur: 0, twinkle: false, streak: true },
  snow: { count: 120, color: 'rgba(255,255,255,0.9)', size: [2, 5], vx: [-0.6, 0.6], vy: [1, 2.2], blur: 0.8, twinkle: false, streak: false },
  // Destellos sobre agua o metal: no viajan, se encienden y apagan.
  sparkle: { count: 45, color: 'rgba(255,248,225,1)', size: [2, 5], vx: [0, 0], vy: [0, 0], blur: 0.3, twinkle: true, streak: false },
  // Hojas o pétalos que cruzan con el viento.
  petals: { count: 18, color: 'rgba(214,170,120,0.9)', size: [5, 9], vx: [2, 4], vy: [0.4, 1.4], blur: 0, twinkle: false, streak: false },
};

const lerp = (r: number, [a, b]: [number, number]) => a + (b - a) * r;
const wrap = (v: number, min: number, len: number) => min + ((((v - min) % len) + len) % len);

export const Particles: React.FC<{ spec: ParticlesSpec; frame: number; viewport: Size }> = ({ spec, frame, viewport }) => {
  const def = KINDS[spec.kind];
  const area = spec.area ?? { x: 0, y: 0, w: viewport.width, h: viewport.height };
  const seed = spec.seed ?? spec.kind;
  const count = spec.count ?? def.count;
  const speed = spec.speed ?? 1;
  const scale = spec.size ?? 1;
  const opacity = at(frame, spec.opacity, 1);
  if (opacity <= 0) return null;
  const color = spec.color ?? def.color;
  const dots = [];
  for (let i = 0; i < count; i++) {
    const r = (k: string) => random(`${seed}-${i}-${k}`);
    const vx = lerp(r('vx'), def.vx) * speed;
    const vy = lerp(r('vy'), def.vy) * Math.abs(speed);
    const s = lerp(r('s'), def.size) * scale;
    // Deriva lateral lenta para que las motas no vayan en línea recta.
    const sway = spec.kind === 'dust' || spec.kind === 'snow' || spec.kind === 'petals' ? drift(`${seed}-${i}`, frame, 160 + r('p') * 120) * 14 : 0;
    const x = wrap(r('x') * area.w + vx * frame + sway, 0, area.w) + area.x;
    const y = wrap(r('y') * area.h + vy * frame, 0, area.h) + area.y;
    let a = 0.35 + r('a') * 0.65;
    if (def.twinkle) a *= 0.5 + 0.5 * Math.sin((2 * Math.PI * frame) / (40 + r('t') * 60) + r('tp') * 6.28);
    // Las chispas nacen abajo y se apagan al subir.
    if (spec.kind === 'embers') a *= (y - area.y) / area.h;
    if (a <= 0.02) continue;
    const streak = def.streak ? Math.min(40, Math.hypot(vx, vy) * 1.4) : 0;
    const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
    dots.push(
      <div
        key={i}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: streak > 0 ? streak : s,
          height: s,
          borderRadius: spec.kind === 'petals' ? '60% 10% 60% 10%' : s,
          background: color,
          opacity: a,
          filter: def.blur ? `blur(${def.blur * scale}px)` : undefined,
          transform: streak > 0 ? `rotate(${angle}deg)` : spec.kind === 'petals' ? `rotate(${frame * 3 + r('rot') * 360}deg)` : undefined,
          boxShadow: spec.kind === 'embers' || spec.kind === 'sparkle' ? `0 0 ${s * 2}px ${color}` : undefined,
        }}
      />,
    );
  }
  return <AbsoluteFill style={{ opacity, mixBlendMode: spec.blend ?? (spec.kind === 'rain' || spec.kind === 'petals' ? 'normal' : 'screen'), pointerEvents: 'none' }}>{dots}</AbsoluteFill>;
};

/* ───────────────────────── Distorsión del aire (calor, agua) ───────────────────────── */

export type HazeSpec = {
  /** Franja de pantalla afectada (px de la ventana); los bordes se funden. */
  y0: number;
  y1: number;
  /** Desplazamiento máximo en px (calor ≈ 4–8, agua ≈ 8–14). */
  strength?: number;
  /** 'heat' ondula en vertical con vetas horizontales; 'water' ondula en ondas anchas. */
  kind?: 'heat' | 'water';
  speed?: number;
};

/** Filtro SVG animado; se aplica con `filter: url(#id)` a una copia del fondo recortada a la franja. */
export const HazeFilter: React.FC<{ id: string; spec: HazeSpec; frame: number }> = ({ id, spec, frame }) => {
  const speed = spec.speed ?? 1;
  const water = spec.kind === 'water';
  const t = (frame * speed) / 30;
  const fx = water ? 0.006 : 0.002;
  const fy = (water ? 0.03 : 0.07) * (1 + 0.12 * Math.sin(t * 1.7));
  const strength = (spec.strength ?? (water ? 10 : 6)) * (1 + 0.25 * Math.sin(t * 2.3));
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <defs>
        <filter id={id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency={`${fx} ${fy}`} numOctaves={2} seed={3} stitchTiles="stitch" result="noise" />
          {/* Vaivén acotado del ruido (sin saltos): la franja se funde en los bordes, así que el hueco no se ve. */}
          <feOffset in="noise" dx={Math.sin(t * (water ? 0.9 : 0.5)) * (water ? 24 : 8)} dy={Math.sin(t * (water ? 0.6 : 1.4)) * (water ? 10 : 22)} result="moved" />
          <feDisplacementMap in="SourceGraphic" in2="moved" scale={strength} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
};

/** Id seguro para `url(#…)` a partir de useId (React pone dos puntos). */
export const useSvgId = (prefix: string) => `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

/* ───────────────────────── Cámara en mano ───────────────────────── */

export type HandheldSpec = {
  /** Amplitud en px de pantalla (sutil: 3–6; inquieto: 10–16). */
  amp: number;
  /** Cuadros de un vaivén completo (más alto = más lento). */
  period?: number;
  /** Giro máximo en grados (0,1–0,3). */
  roll?: number;
  seed?: string;
};

/** Transformación de todo el plano (fondo y figuras juntos), con sobreescala para no mostrar bordes. */
export const handheldTransform = (spec: HandheldSpec, frame: number, viewport: Size) => {
  const seed = spec.seed ?? 'hand';
  const period = spec.period ?? 150;
  const dx = drift(`${seed}-x`, frame, period) * spec.amp;
  const dy = drift(`${seed}-y`, frame, period * 1.3) * spec.amp * 0.7;
  const roll = drift(`${seed}-r`, frame, period * 1.7) * (spec.roll ?? 0.12);
  const over = 1 + (2 * spec.amp * 1.2) / Math.min(viewport.width, viewport.height);
  return `translate(${dx}px, ${dy}px) rotate(${roll}deg) scale(${over})`;
};

/* ───────────────────────── Grano y textura de película ───────────────────────── */

/**
 * Grano animado sobre todo el video. Se pone una vez, encima de las secuencias de la composición.
 * Unifica artes de generaciones distintas y disimula hojas ampliadas.
 */
export const FilmGrain: React.FC<{ opacity?: number; hold?: number; vignette?: number }> = ({ opacity = 0.07, hold = 2, vignette = 0 }) => {
  const frame = useCurrentFrame();
  const id = useSvgId('grain');
  const seed = Math.floor(frame / hold) % 97;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity, mixBlendMode: 'overlay' }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
      {vignette > 0 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 48%, rgba(0,0,0,0) 55%, rgba(8,5,4,${vignette}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────────────────────── Texto que entra palabra por palabra ───────────────────────── */

export type KineticWord = { text: string; at: number };

/**
 * Versículo o frase que aparece palabra por palabra (sube y se aclara).
 * `words` puede venir del guion con tiempos de `*.words.json` (cuadro de cada palabra) o repartirse con `spreadWords`.
 */
export const KineticText: React.FC<{
  words: KineticWord[];
  frame: number;
  style?: React.CSSProperties;
  /** Cuadros de entrada de cada palabra. */
  enter?: number;
  /** Cuadro en que todo se desvanece (opcional) y duración del fundido. */
  out?: number;
  outFrames?: number;
  rise?: number;
}> = ({ words, frame, style, enter = 9, out, outFrames = 12, rise = 18 }) => {
  const fadeOut = out === undefined ? 1 : interpolate(frame, [out, out + outFrames], [1, 0], clamp);
  return (
    <div style={{ ...style, opacity: fadeOut }}>
      {words.map((w, i) => {
        const p = interpolate(frame, [w.at, w.at + enter], [0, 1], clamp);
        return (
          <span
            key={i}
            style={{ display: 'inline-block', whiteSpace: 'pre', opacity: p, transform: `translateY(${(1 - p) * rise}px)`, filter: p < 1 ? `blur(${(1 - p) * 4}px)` : undefined }}
          >
            {w.text}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};

/** Reparte las palabras de un texto entre `start` y `end` (cuando no hay tiempos de voz). */
export const spreadWords = (text: string, start: number, end: number): KineticWord[] => {
  const parts = text.split(/\s+/).filter(Boolean);
  const step = parts.length > 1 ? (end - start) / (parts.length - 1) : 0;
  return parts.map((t, i) => ({ text: t, at: Math.round(start + i * step) }));
};
