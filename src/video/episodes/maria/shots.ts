import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { FigureArt, FigureLayer, Keys, LayeredShot, Light } from '../../stage/layered';
import { flicker, spriteArts, type SpriteSet } from '../../stage/sprites';
import type { ParticlesSpec } from '../../stage/effects';
import { HAND } from './Manuscrito';

// Planos visuales de HIST-014 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/14-maria-preproduccion.md §7) y el plan (docs/plans/HIST-014-plan.md).
// Todos los `frame` internos son relativos al inicio del plano. `zr` = zoom relativo a la cobertura.
// FH (escritorio de hoy) y la calle de HIST-010: placas. FC (casa de María): tres capas con parallax
// (`l0` 0,4 · `l1` 1 · `l2` 1,3; `l2` es el taburete, delante de las figuras), sin `l2` cerca de la puerta (P4b, P6a)
// y placa desenfocada en los primeros planos.
// Figuras: x/y = ancla; k = px de pantalla por px del PNG. Con `space: 'world'`, x/y/k van en px del lienzo.
// La letra manuscrita (Manuscrito.tsx) y la LUZ (Luz.tsx) se dibujan con `underlay` en Composition.tsx.
// Ningún arte se modifica: las bases compartidas (characters/maria, la calle de HIST-010) solo se colocan.

export const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const BG = 'assets/backgrounds';
const FH = { src: `${BG}/hist-014-escritorio-noche/hist-014-escritorio-noche-full-reference.png`, size: { width: 1440, height: 2560 } };
const FC_SIZE: Size = { width: 1680, height: 2240 };
const FC_DIR = `${BG}/nazaret-casa-maria`;
const FC = {
  size: FC_SIZE,
  planes: [
    { src: `${FC_DIR}/nazaret-casa-maria-l0.png`, depth: 0.4 },
    { src: `${FC_DIR}/nazaret-casa-maria-l1.png`, depth: 1 },
    { src: `${FC_DIR}/nazaret-casa-maria-l2.png`, depth: 1.3 },
  ],
};
/** Cerca de la puerta (P4b, P6a): el taburete no sale en el encuadre y su borde se vería. */
const FC_NO_L2 = { size: FC_SIZE, planes: FC.planes.slice(0, 2) };
/** Primeros planos: la placa completa, desenfocada. */
const FC_FULL = { src: `${FC_DIR}/nazaret-casa-maria-full-reference.png`, size: FC_SIZE, blur: [[0, 8]] as Keys };
const STREET = { src: `${BG}/nazaret-taller-jose/nazaret-taller-jose-l0.png`, size: { width: 1620, height: 2160 } };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const N = cam(FH.size);
const C = cam(FC_SIZE);
const S = cam(STREET.size);

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters';
const PR = 'assets/props/hist-014';
const CELL: Size = { width: 512, height: 768 };
const GAB_S1: SpriteSet = { dir: `${CH}/gabriel/s1`, prefix: 's1', size: CELL, anchor: { x: 234, y: 750 }, frames: ['quieto', 'abre', 'extiende', 'extiende-blink'] };
/** Sin `inquieta-blink` (preproducción §4.4). */
const MARIA_S1: SpriteSet = { dir: `${CH}/maria/hist-014/s1`, prefix: 's1', size: CELL, anchor: { x: 268, y: 760 }, frames: ['pano', 'mira', 'inquieta'] };
/** Sin `pecho` (preproducción §4.5). */
const MARIA_S2: SpriteSet = { dir: `${CH}/maria/hist-014/s2`, prefix: 's2', size: CELL, anchor: { x: 267, y: 757 }, frames: ['mira', 'paz', 'paz-blink'] };
const MARIAC_S1: SpriteSet = { dir: `${CH}/maria/primer-plano/s1`, prefix: 's1', size: CELL, anchor: { x: 256, y: 752 }, frames: ['piensa', 'pregunta', 'pregunta-blink', 'escucha'] };
const MARIAC_S2: SpriteSet = { dir: `${CH}/maria/primer-plano/s2`, prefix: 's2', size: CELL, anchor: { x: 258, y: 729 }, frames: ['inclina', 'levanta', 'sonrie', 'sonrie-blink'] };
/** MANO-S1 y MANO-S2: ancla en la punta del lápiz de `escribe` (plan, «ancla en la punta del lápiz y giro»), no la del set. */
const MANO_S1: SpriteSet = { dir: `${PR}/mano-s1`, prefix: 'mano-s1', size: CELL, anchor: { x: 171, y: 421 }, frames: ['escribe', 'detiene', 'duda', 'suelta'] };
const MANO_S2: SpriteSet = { dir: `${PR}/mano-s2`, prefix: 'mano-s2', size: CELL, anchor: { x: 132, y: 455 }, frames: ['toma', 'escribe', 'levanta', 'reposa'] };
/** Gabriel de espaldas: ancla en los pies (bbox del alfa 203–758 × 27–1501). */
const GABE: Record<string, FigureArt> = { a: { src: `${CH}/gabriel/espalda.png`, size: { width: 1024, height: 1536 }, anchor: { x: 480, y: 1501 } } };

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

const WARM = 'rgba(255, 196, 120, 1)';
const BULB = 'rgba(255, 190, 110, 1)';

// ------------------------------------------------------------------ posiciones
/** Gabriel en el vano (x 177–560 del lienzo de FC), un paso dentro del umbral; delante de `l1`, sin reflejar. */
const GAB_AT = { x: 370, y: 1560, k: 1.37 };
/** María en primer término a la derecha (medio cuerpo; el ancla cae bajo el borde inferior). Mira a la izquierda en el arte. */
const MARIA_AT = { x: 1200, y: 2270, k: 2.2 };
/** Primeros planos (MARIAC) en pantalla, a la derecha del centro, con el ancla bajo el borde. */
const MARIAC_AT = { x: still(600), y: still(1950), k: still(2.1) };

// ------------------------------------------------------------------ la mano y el cuaderno (FH)
/** Escala de la mano en px del lienzo de FH por px de celda y giro alrededor de la punta del lápiz. */
const HAND_K = 2.0;
const HAND_ROT = -28;
/** Quita el filo verde del croma en el borde de las manos (filtro SVG `maria-defringe`, definido en Composition.tsx). */
export const DEFRINGE_ID = 'maria-defringe';
const DEFRINGE = `url(#${DEFRINGE_ID})`;
const rotate = (x: number, y: number, deg = HAND_ROT) => {
  const r = (deg * Math.PI) / 180;
  return { x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r) };
};
const [L1, L2] = HAND.lines;
const [W1, W2] = HAND.widths;
/** Dónde queda la punta del lápiz al terminar de escribir (fin del renglón 2) y, con ella, el ancla de `suelta`. */
const END = { x: HAND.x0 + W2, y: L2 };
/**
 * M9 · `toma` se ancla para que su lápiz suelto (87, 287) caiga donde quedó el de `suelta` de M1 (100, 288):
 * ancla S2 = ancla S1 + R·((100 − 171) − (87 − 132), (288 − 421) − (287 − 455))·k.
 */
const TOMA_D = rotate((100 - 171 - (87 - 132)) * HAND_K, (288 - 421 - (287 - 455)) * HAND_K);
const TOMA_AT = { x: END.x + TOMA_D.x, y: END.y + TOMA_D.y };

/** Cuadros (relativos a M1, que empieza en 0) en que se escribe cada renglón. */
export const WRITE = { line1: [4, 28] as const, line2: [30, 46] as const };
/** Cuadros globales en que se escribe el «Sí.» (M9). */
export const WRITE_YES = [1270, 1292] as const;

const handM1: FigureLayer = fig(spriteArts(MANO_S1), [[0, 'escribe'], [48, 'detiene'], [86, 'duda'], [140, 'suelta']], {
  x: [[0, HAND.x0], [WRITE.line1[0], HAND.x0], [WRITE.line1[1], HAND.x0 + W1], [WRITE.line2[0], HAND.x0], [WRITE.line2[1], HAND.x0 + W2]],
  y: [[WRITE.line1[1], L1], [WRITE.line2[0], L2]],
  k: still(HAND_K),
  rot: still(HAND_ROT),
  space: 'world',
  filter: DEFRINGE,
});

/** M9: el lápiz suelto (parte alta de `toma`) y la mano que entra (parte baja), separados con `clip` en y = 424 de celda. */
const TOMA_SPLIT = 424;
const tomaSrc = `${PR}/mano-s2/mano-s2-toma.png`;
const M9_OFF = 1182;
const handM9: FigureLayer[] = [
  fig({ pencil: { src: tomaSrc, size: CELL, anchor: MANO_S2.anchor, clip: { bottom: TOMA_SPLIT } } }, [[0, 'pencil'], [22, '']], {
    x: still(TOMA_AT.x), y: still(TOMA_AT.y), k: still(HAND_K), rot: still(HAND_ROT), space: 'world', filter: DEFRINGE,
  }),
  // Entra deslizándose desde abajo a la derecha (1186–1204).
  fig({ hand: { src: tomaSrc, size: CELL, anchor: MANO_S2.anchor, clip: { top: TOMA_SPLIT } } }, [[0, ''], [4, 'hand'], [22, '']], {
    x: [[4, TOMA_AT.x + 520], [22, TOMA_AT.x]],
    y: [[4, TOMA_AT.y + 640], [22, TOMA_AT.y]],
    k: still(HAND_K), rot: still(HAND_ROT), space: 'world', filter: DEFRINGE, ease: true,
  }),
  fig(spriteArts(MANO_S2), [[0, ''], [22, 'toma'], [1256 - M9_OFF, 'escribe'], [1296 - M9_OFF, 'levanta'], [1310 - M9_OFF, 'reposa']], {
    x: [
      [22, TOMA_AT.x], [1255 - M9_OFF, TOMA_AT.x], [1256 - M9_OFF, HAND.yesX],
      [WRITE_YES[0] - M9_OFF, HAND.yesX], [WRITE_YES[1] - M9_OFF, HAND.yesX + HAND.yesW],
    ],
    y: [[22, TOMA_AT.y], [1255 - M9_OFF, TOMA_AT.y], [1256 - M9_OFF, HAND.yesY]],
    k: still(HAND_K), rot: still(HAND_ROT), space: 'world', filter: DEFRINGE,
  }),
];

/** Luces de Navidad del escritorio (bordes izquierdo y superior), con parpadeo suave. */
const bulbs = (seed: string, to: number): Light[] =>
  [
    { x: 40, y: 320 }, { x: 30, y: 760 }, { x: 40, y: 1180 }, { x: 300, y: 36 }, { x: 760, y: 30 },
  ].map((p, i) => ({ ...p, radius: 170, color: BULB, opacity: flicker(`${seed}-${i}`, 0, to, 0.55, 0.15, 4) }));

const deskDust: ParticlesSpec = { kind: 'dust', area: { x: 120, y: 180, w: 760, h: 900 }, count: 25, opacity: 0.3, seed: 'escritorio' };

// ------------------------------------------------------------------ la LUZ de Gabriel (Luz.tsx, por plano)
/** Opacidad y escala de la LUZ en cuadros relativos al plano. */
export const LUZ_KEYS: Record<string, { opacity: Keys; scale?: Keys }> = {
  light: { opacity: [[0, 0], [20, 0.9]] },
  fearnot: { opacity: [[0, 0.9], [106, 0.9], [111, 1.0], [122, 0.9]] },
  answer: { opacity: [[0, 0.9], [58, 0.9], [101, 1.0]], scale: [[58, 0.85], [101, 0.95]] },
  impossible: { opacity: still(1.0), scale: still(0.95) },
  departed: { opacity: [[0, 0.9], [33, 0]], scale: still(0.95) },
};

const windowDust = (seed: string, opacity: Keys | number = 0.45): ParticlesSpec => ({ kind: 'dust', area: { x: 520, y: 260, w: 560, h: 820 }, count: 30, opacity, seed, behind: true });

export const shots: LayeredShot[] = [
  // M1 · gancho (0–169): la mano escribe la pregunta en la página derecha, se detiene, duda y suelta el lápiz.
  {
    id: 'hook',
    from: 0,
    to: 170,
    bg: { src: FH.src, size: FH.size, camera: [N(0, 720, 1280, 1.0), N(20, 720, 1280, 1.0), N(160, 797, 1250, 1.12)] },
    layers: [handM1],
    lights: bulbs('m1', 170),
    particles: [deskDust],
    handheld: { amp: 2, seed: 'm1' },
  },

  // P2 · puente (170–223): María pensativa, primer plano.
  {
    id: 'bridge',
    from: 170,
    to: 224,
    crossfadeIn: 10,
    bg: { ...FC_FULL, camera: [C(0, 1080, 1000, 1.15), C(53, 1100, 1000, 1.2)] },
    layers: [fig(spriteArts(MARIAC_S1), [[0, 'piensa']], { ...MARIAC_AT, breathe: true })],
    particles: [{ kind: 'dust', area: { x: 700, y: 200, w: 380, h: 1000 }, count: 25, opacity: 0.4, behind: true, seed: 'p2' }],
  },

  // P3a · Gabriel va a Nazaret (224–304): de espaldas, camina hacia la puerta de la derecha y se aleja.
  {
    id: 'sent',
    from: 224,
    to: 305,
    bg: { src: STREET.src, size: STREET.size, camera: [S(0, 760, 1080, 1.0), S(80, 960, 1060, 1.05)] },
    layers: [
      fig(GABE, [[0, 'a']], {
        x: [[0, 900], [80, 1180]],
        // Se aleja (y 1900 → 1640) con el rebote del paso (6 px, ciclo de 16 cuadros).
        y: Array.from({ length: 41 }, (_, i): [number, number] => [i * 2, 1900 - (260 * i * 2) / 80 - Math.abs(Math.sin((2 * Math.PI * i * 2) / 16)) * 6]),
        k: [[0, 0.62], [80, 0.48]],
        space: 'world',
      }),
    ],
    particles: [
      { kind: 'petals', count: 12, speed: 0.6, seed: 'p3a-hojas' },
      { kind: 'dust', area: { x: 540, y: 120, w: 540, h: 700 }, count: 25, opacity: 0.4, seed: 'p3a-sol' },
    ],
  },

  // P3b · María en su casa (305–389): medio cuerpo con el paño; acento leve en «María» (371).
  {
    id: 'virgin',
    from: 305,
    to: 390,
    bg: { ...FC, camera: [C(0, 1000, 1180, 1.1), C(64, 1008, 1188, 1.13), C(70, 1012, 1192, 1.15), C(84, 1020, 1200, 1.16)] },
    layers: [fig(spriteArts(MARIA_S1), [[0, 'pano']], { ...at(MARIA_AT), breathe: true })],
    particles: [windowDust('p3b')],
    handheld: { amp: 2, seed: 'p3b' },
  },

  // P4a · llega la luz (390–444): Gabriel aparece en el vano con la LUZ; María mira y se inquieta («inquietó», 418).
  {
    id: 'light',
    from: 390,
    to: 445,
    bg: { ...FC, camera: [C(0, 740, 1120, 1.0), C(55, 760, 1100, 1.04)] },
    layers: [
      fig(spriteArts(GAB_S1), [[0, 'quieto']], { ...at(GAB_AT), breathe: true, opacity: [[0, 0], [16, 1]] }),
      fig(spriteArts(MARIA_S1), [[0, 'pano'], [10, 'mira'], [28, 'inquieta']], { ...at(MARIA_AT), breathe: true }),
    ],
    lights: [{ x: 260, y: 1440, radius: 360, color: WARM, opacity: [[0, 0], [20, 0.35]] }],
    particles: [{ kind: 'dust', area: { x: 60, y: 400, w: 380, h: 900 }, count: 25, opacity: [[0, 0], [20, 0.5]], seed: 'p4a-puerta' }],
  },

  // P4b · «no temas» (445–579): Gabriel abre («dijo», 460) y extiende la mano («no temiera», 474); la LUZ late en «Jesús».
  {
    id: 'fearnot',
    from: 445,
    to: 580,
    bg: { ...FC_NO_L2, camera: [C(0, 440, 900, 1.5), C(135, 440, 880, 1.62)] },
    layers: [
      fig(spriteArts(GAB_S1), [[0, 'quieto'], [15, 'abre'], [29, 'extiende'], [75, 'extiende-blink'], [77, 'extiende']], { ...at(GAB_AT), breathe: true }),
    ],
    particles: [{ kind: 'dust', area: { x: 100, y: 300, w: 760, h: 1200 }, count: 30, opacity: 0.4, speed: 0.5, seed: 'p4b' }],
  },

  // P5 · la pregunta (580–721): piensa → pregunta («y preguntó», 634) → parpadeo → escucha (708).
  {
    id: 'question',
    from: 580,
    to: 722,
    bg: { ...FC_FULL, camera: [C(0, 1080, 1000, 1.15), C(141, 1080, 1000, 1.22)] },
    layers: [
      fig(spriteArts(MARIAC_S1), [[0, 'piensa'], [54, 'pregunta'], [68, 'pregunta-blink'], [70, 'pregunta'], [128, 'escucha']], { ...MARIAC_AT, breathe: true }),
    ],
    particles: [{ kind: 'dust', area: { x: 700, y: 200, w: 380, h: 1000 }, count: 15, opacity: 0.2, behind: true, seed: 'p5' }],
  },

  // P6a · el ángel no la regañó (722–823): Gabriel sostenido, parpadeo; la LUZ crece desde «explicó» (780).
  {
    id: 'answer',
    from: 722,
    to: 824,
    bg: { ...FC_NO_L2, camera: [C(0, 440, 880, 1.62), C(101, 440, 870, 1.7)] },
    layers: [fig(spriteArts(GAB_S1), [[0, 'extiende'], [42, 'extiende-blink'], [44, 'extiende']], { ...at(GAB_AT), breathe: true })],
    particles: [
      { kind: 'dust', area: { x: 100, y: 300, w: 760, h: 1200 }, count: 30, opacity: 0.4, speed: 0.5, seed: 'p6a' },
      // Destellos escasos detrás, en la luz del vano y lejos de la cabeza (nada que se lea como halo).
      { kind: 'sparkle', area: { x: 180, y: 1050, w: 520, h: 650 }, count: 8, opacity: 0.6, behind: true, seed: 'p6a-brillo' },
    ],
  },

  // P6b · sobre ella (824–897): reacción de María; una luz cálida crece sobre ella desde «sobre ella» (840).
  {
    id: 'upon',
    from: 824,
    to: 898,
    bg: { ...FC_FULL, camera: [C(0, 1080, 1000, 1.18), C(73, 1080, 1000, 1.22)] },
    layers: [fig(spriteArts(MARIAC_S1), [[0, 'escucha'], [38, 'pregunta-blink'], [40, 'escucha']], { ...MARIAC_AT, breathe: true })],
    lights: [{ x: 520, y: 880, radius: [[16, 220], [73, 560]], color: WARM, opacity: [[0, 0], [16, 0.12], [73, 0.4]] }],
    particles: [{ kind: 'dust', area: { x: 700, y: 200, w: 380, h: 1000 }, count: 15, opacity: 0.3, speed: 0.5, behind: true, seed: 'p6b' }],
  },

  // P6c · nada hay imposible (898–956): plano amplio; Gabriel con la LUZ plena y María con el paño.
  {
    id: 'impossible',
    from: 898,
    to: 957,
    bg: { ...FC, camera: [C(0, 760, 1120, 1.08), C(58, 760, 1120, 1.0)] },
    layers: [
      fig(spriteArts(GAB_S1), [[0, 'extiende']], { ...at(GAB_AT), breathe: true }),
      fig(spriteArts(MARIA_S1), [[0, 'mira']], { ...at(MARIA_AT), breathe: true }),
    ],
    lights: [{ x: 260, y: 1440, radius: 380, color: WARM, opacity: still(0.38) }],
    particles: [{ kind: 'dust', area: { x: 60, y: 400, w: 400, h: 900 }, count: 25, opacity: 0.5, seed: 'p6c' }],
  },

  // P7 · el sí (957–1131): inclina → levanta («He aquí», 1006, con acento de cámara) → sonríe («Hágase», 1064).
  {
    id: 'yes',
    from: 957,
    to: 1132,
    bg: { ...FC_FULL, camera: [C(0, 1080, 1000, 1.18), C(49, 1080, 1000, 1.18), C(59, 1080, 1000, 1.2), C(174, 1080, 995, 1.215)] },
    layers: [
      fig(spriteArts(MARIAC_S2), [[0, 'inclina'], [49, 'levanta'], [107, 'sonrie'], [143, 'sonrie-blink'], [145, 'sonrie']], { ...MARIAC_AT, breathe: true }),
    ],
    lights: [{ x: 520, y: 880, radius: 560, color: WARM, opacity: still(0.4) }],
    particles: [{ kind: 'dust', area: { x: 700, y: 200, w: 380, h: 1000 }, count: 15, opacity: 0.15, behind: true, seed: 'p7' }],
  },

  // P8 · el ángel se fue (1132–1181): la puerta vacía, la LUZ se retira; María mira y queda en paz. Sin voz.
  {
    id: 'departed',
    from: 1132,
    to: 1182,
    bg: { ...FC, camera: [C(0, 760, 1120, 1.0), C(49, 820, 1100, 1.05)] },
    layers: [fig(spriteArts(MARIA_S2), [[0, 'mira'], [24, 'paz'], [38, 'paz-blink'], [40, 'paz']], { ...at(MARIA_AT), breathe: true })],
    lights: [{ x: 260, y: 1440, radius: 380, color: WARM, opacity: [[0, 0.38], [33, 0]] }],
    particles: [
      { kind: 'dust', area: { x: 60, y: 400, w: 400, h: 900 }, count: 25, opacity: [[0, 0.5], [33, 0]], seed: 'p8-puerta' },
      windowDust('p8', 0.35),
    ],
  },

  // M9 · remate y bucle (1182–1349): la pregunta ya escrita; la mano toma el lápiz y escribe «Sí.». Sigue bajo el sting.
  {
    id: 'closing',
    from: 1182,
    to: 1350,
    crossfadeIn: 10,
    bg: { src: FH.src, size: FH.size, camera: [N(0, 797, 1250, 1.2), N(168, 748, 1280, 1.04)] },
    layers: handM9,
    lights: bulbs('m9', 168),
    particles: [{ ...deskDust, seed: 'escritorio-m9' }],
    handheld: { amp: 2, seed: 'm9' },
  },
];
