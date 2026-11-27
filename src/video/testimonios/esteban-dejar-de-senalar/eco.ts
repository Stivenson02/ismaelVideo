// HIST-007 · Eco A (Reel + Short), ~64 s. Plan: docs/plans/HIST-007-eco-plan.md (plan-approved 2026-11-25).
// Guion: docs/hilos/esteban-dejar-de-senalar-ecos.md, propuesta A. Diez fragmentos exactos de la larga, en su orden.
//
// Cada fragmento es una ventana de la larga: `video` (lo que se ve, en cuadros de la larga) y `audio` (lo que suena,
// dentro de `video`). Se ve y se oye la larga tal cual en esa ventana, así que planos, gestos, boca sincronizada
// (bocas.json), parpadeos, título, aviso y remate escrito conservan sus tiempos aprobados. Los cortes de audio salen de
// los `.words.json` (última palabra + ~6 cuadros, sin tocar la palabra siguiente). Las pausas entre fragmentos son
// el margen de `video` fuera de `audio`.

import { valueAt, type Keys } from '../../stage/layered';
import { captions, clips, SCENE_FRAMES } from './story';

export type EcoSegment = {
  id: string;
  /** Audio de la larga (E01…E24). */
  clip: string;
  video: [number, number];
  audio: [number, number];
};

export const SEGMENTS: EcoSegment[] = [
  { id: '1 gancho', clip: '07-esteban-E01-gancho.mp3', video: [0, 153], audio: [6, 143] },
  { id: '2 condené', clip: '07-esteban-E04-condenaba.mp3', video: [1033, 1145], audio: [1037, 1133] },
  { id: '3 cara apagada', clip: '07-esteban-E08-rostro-apagado.mp3', video: [2820, 2950], audio: [2824, 2941] },
  { id: '4 maltrato', clip: '07-esteban-E08-rostro-apagado.mp3', video: [3118, 3322], audio: [3124, 3315] },
  { id: '5 llanto', clip: '07-esteban-E09-llanto.mp3', video: [3326, 3590], audio: [3330, 3577] },
  { id: '6 la comprendí', clip: '07-esteban-E09-llanto.mp3', video: [3652, 3884], audio: [3662, 3872] },
  { id: '7 desacuerdo', clip: '07-esteban-E11-tape.mp3', video: [4079, 4160], audio: [4083, 4151] },
  { id: '8 alfombra', clip: '07-esteban-E11-tape.mp3', video: [4375, 4563], audio: [4381, 4553] },
  { id: '9 me abrió los ojos', clip: '07-esteban-E19-ojos.mp3', video: [7904, 8288], audio: [7908, 8262] },
  // Incluye el sting de la larga (SCENE_FRAMES … +30) sobre el remate.
  { id: '10 remate', clip: '07-esteban-E24-remate.mp3', video: [10367, 10534], audio: [10371, 10474] },
];

/** Inicio de cada fragmento en el Eco. */
export const ECO_STARTS = SEGMENTS.reduce<number[]>((acc, s, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + (SEGMENTS[i - 1].video[1] - SEGMENTS[i - 1].video[0]));
  return acc;
}, []);

export const ECO_FRAMES = ECO_STARTS[ECO_STARTS.length - 1] + (SEGMENTS[SEGMENTS.length - 1].video[1] - SEGMENTS[SEGMENTS.length - 1].video[0]);

/** Cuadro del Eco donde cae un cuadro de la larga dentro del fragmento `i`. */
export const toEco = (i: number, longFrame: number) => ECO_STARTS[i] + (longFrame - SEGMENTS[i].video[0]);

/** Inicio del sting en el Eco (mismo punto que en la larga: SCENE_FRAMES dentro del remate). */
export const ECO_STING_FROM = toEco(SEGMENTS.length - 1, SCENE_FRAMES);

/** Recorte de cada audio: cuadros del MP3 que se saltan. */
export const trimOf = (s: EcoSegment) => {
  const clip = clips.find((c) => c.file === s.clip);
  if (!clip) throw new Error(`Audio desconocido: ${s.clip}`);
  return s.audio[0] - clip.from;
};

/** Subtítulos de la larga que caen en los fragmentos, recortados al audio (cuadros de la larga). */
export const ecoCaptions = captions
  .filter((c) => SEGMENTS.some((s) => c.from < s.audio[1] && c.to > s.audio[0]))
  .map((c) => {
    const s = SEGMENTS.find((seg) => c.from < seg.audio[1] && c.to > seg.audio[0])!;
    return { ...c, from: Math.max(c.from, s.audio[0]), to: Math.min(c.to, s.audio[1]) };
  });

// Música en cuadros del Eco (plan: el gancho solo con voz; M10 en 2–8; M06 desde «me abrió los ojos» hasta el sting).
const MUSIC = 'assets/audio/music';
export type EcoCue = { id: string; file: string; from: number; to: number; trimBefore?: number; level: Keys };

const m10From = ECO_STARTS[1] - 6;
const m06From = ECO_STARTS[8];
const remateVoice = toEco(9, SEGMENTS[9].audio[0]);

export const ECO_CUES: EcoCue[] = [
  {
    id: 'M10 tristeza',
    file: `${MUSIC}/m10-tristeza-bible-soundtrack-17.mp3`,
    from: m10From,
    to: m06From + 12,
    level: [[m10From, 0], [m10From + 20, 0.24], [m06From - 20, 0.2], [m06From + 12, 0]],
  },
  {
    // Igual que la larga: M06 desde su segundo 12,4; se calla antes del remate y vuelve con la frase.
    id: 'M06 esperanza',
    file: `${MUSIC}/m06-esperanza-melodic-piano.mp3`,
    from: m06From,
    to: ECO_FRAMES,
    trimBefore: 372,
    level: [
      [m06From, 0], [m06From + 30, 0.24], [remateVoice - 28, 0.22], [remateVoice - 18, 0.02], [remateVoice - 2, 0.02],
      [remateVoice + 10, 0.26], [ECO_STING_FROM - 6, 0.26], [ECO_FRAMES - 1, 0],
    ],
  },
];

const VOICE = SEGMENTS.map((s, i) => [toEco(i, s.audio[0]), toEco(i, s.audio[1])] as const);
const DUCK = 0.45;

/** Misma bajada que la larga (−7 dB), con rampas de 8 cuadros al entrar y 12 al salir. */
const duckAt = (frame: number) => {
  let presence = 0;
  for (const [a, b] of VOICE) {
    if (frame < a - 8 || frame > b + 12) continue;
    presence = Math.max(presence, frame < a ? (frame - (a - 8)) / 8 : frame > b ? 1 - (frame - b) / 12 : 1);
  }
  return 1 - (1 - DUCK) * presence;
};

export const ecoCueVolume = (cue: EcoCue, frame: number) => valueAt(frame, cue.level) * duckAt(frame);
