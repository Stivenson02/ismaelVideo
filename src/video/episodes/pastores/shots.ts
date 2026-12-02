import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { FigureArt, FigureLayer, Keys, LayeredShot, Light, Tint } from '../../stage/layered';
import { flicker, loopCuts, spriteArts, strideKeys, type SpriteSet } from '../../stage/sprites';
import type { ParticlesSpec } from '../../stage/effects';

// Planos visuales de HIST-015 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/15-pastores-preproduccion.md §7) y el plan (docs/plans/HIST-015-plan.md).
// Todos los `frame` internos son relativos al inicio del plano. `zr` = zoom relativo a la cobertura.
// FV (portería): tres capas (`l0` 0,4 · `l1` 0,95 · `l2` 1,0); el vigilante va `between` (entre la caseta y el
// escritorio, que tapa el corte recto del torso) y el pastorcito encima del escritorio.
// FC (campo): dos capas (`l0` 0,3 · `l1` 1,0) en todos sus planos; los grupos de pastores (bustos cortados en recto)
// se anclan bajo el borde inferior del lienzo para que el corte nunca entre en cuadro.
// BELEN-N y la calle (HIST-010): placas.
// Figuras: x/y = ancla; k = px de pantalla por px del PNG. Con `space: 'world'`, x/y/k van en px del lienzo.
// Las luces (`lights`) van en px de pantalla. El ángel y las huestes (Luz.tsx) se dibujan con `underlay` en Composition.tsx.
// Ningún arte se modifica: el pastorcito y la calle de HIST-010 solo se colocan.

export const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const BG = 'assets/backgrounds';
const FV_SIZE: Size = { width: 1440, height: 2560 };
const FV_DIR = `${BG}/hist-015-porteria`;
const FV = {
  size: FV_SIZE,
  planes: [
    { src: `${FV_DIR}/hist-015-porteria-l0.png`, depth: 0.4 },
    { src: `${FV_DIR}/hist-015-porteria-l1.png`, depth: 0.95 },
    // Única capa con p 1: el vigilante (`between`) se dibuja justo antes de ella.
    { src: `${FV_DIR}/hist-015-porteria-l2.png`, depth: 1 },
  ],
};
const FC_SIZE: Size = { width: 1680, height: 2520 };
const FC_DIR = `${BG}/hist-015-campo-pastores`;
const FC = {
  size: FC_SIZE,
  planes: [
    { src: `${FC_DIR}/hist-015-campo-pastores-l0.png`, depth: 0.3 },
    { src: `${FC_DIR}/hist-015-campo-pastores-l1.png`, depth: 1 },
  ],
};
const BELEN = { src: `${BG}/hist-015-belen-pesebre/hist-015-belen-pesebre-full-reference.png`, size: { width: 1224, height: 2176 } };
const CALLE = { src: `${BG}/hist-015-calle-amanecer/hist-015-calle-amanecer-full-reference.png`, size: { width: 1620, height: 2160 } };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const V = cam(FV_SIZE);
const C = cam(FC_SIZE);
const B = cam(BELEN.size);
const S = cam(CALLE.size);

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters/hist-015';
const SQ: Size = { width: 1254, height: 1254 };
const TALL: Size = { width: 1024, height: 1536 };
const VIG_S1: SpriteSet = { dir: `${CH}/vigilante/s1`, prefix: 's1', size: TALL, anchor: { x: 512, y: 1462 }, frames: ['reloj', 'afuera', 'cansado', 'cansado-blink'] };
const VIG_S2: SpriteSet = { dir: `${CH}/vigilante/s2`, prefix: 's2', size: TALL, anchor: { x: 514, y: 1407 }, frames: ['mira-figura', 'sonrie', 'ventana', 'ventana-blink'] };
const PAST_S1: SpriteSet = { dir: `${CH}/pastores/s1`, prefix: 's1', size: SQ, anchor: { x: 626, y: 1224 }, frames: ['velan', 'velan-blink', 'alzan', 'temor'] };
const PAST_S2: SpriteSet = { dir: `${CH}/pastores/s2`, prefix: 's2', size: SQ, anchor: { x: 625, y: 1192 }, frames: ['escuchan', 'asombro', 'alegria', 'alegria-blink'] };
/** Sin `alaban` ni su parpadeo (preproducción §4.7). */
const PAST_S3: SpriteSet = { dir: `${CH}/pastores/s3`, prefix: 's3', size: SQ, anchor: { x: 636, y: 1236 }, frames: ['alegres', 'alzan'] };
const PASTL_S1: SpriteSet = { dir: `${CH}/pastores/camino/s1`, prefix: 's1', size: SQ, anchor: { x: 634, y: 1114 }, frames: ['paso1', 'alto1', 'paso2', 'alto2'] };
/** Sin `se-miran` ni su parpadeo (preproducción §4.9). */
const PUEBLO_M: SpriteSet = {
  dir: `${CH}/pueblo-maravillado`,
  prefix: 'pueblo-maravillado',
  size: SQ,
  anchor: { x: 622, y: 1248 },
  frames: ['escuchan', 'maravillan'],
};
const JMP_S1: SpriteSet = { dir: `${CH}/jose-maria-pesebre/s1`, prefix: 's1', size: SQ, anchor: { x: 564, y: 1232 }, frames: ['miran', 'maria-levanta', 'maria-guarda', 'maria-guarda-blink'] };
const PASTA: Record<string, FigureArt> = { a: { src: `${CH}/pastores/pastores-arrodillados-base-v2.png`, size: SQ, anchor: { x: 590, y: 1206 } } };
/** El pastorcito de mesa de HIST-010 (ya procesado; no se toca). */
const PASTORCITO: Record<string, FigureArt> = {
  a: { src: 'assets/props/hist-010/figuras/figuras-pastor.png', size: { width: 439, height: 740 }, anchor: { x: 219, y: 724 } },
};

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

const WARM = 'rgba(255, 196, 120, 1)';
const FIRE = 'rgba(255, 150, 70, 1)';
const HEAVEN = 'rgba(255, 236, 200, 1)';
const BULB = 'rgba(255, 190, 110, 1)';
const DAWN = 'rgba(255, 170, 150, 1)';

// ------------------------------------------------------------------ posiciones
/** Vigilante sentado en la silla de `l1`, detrás del canto del escritorio (fila 1846 de `l2`, opaca en todo el ancho). */
const VIG_AT = { x: 810, y: 1850, k: 0.65 };
/** Pastorcito sobre el escritorio, a la derecha (encima de `l2`). */
const PASTORCITO_AT = { x: 1120, y: 1960, k: 0.5 };
/** Grupos de pastores: ancla bajo el borde del lienzo de FC (2520), así el corte recto nunca entra en cuadro. */
const PAST_AT = { x: 840, y: 2530, k: 1.35 };
/** José y María a la izquierda del pesebre de BELEN-N (miran abajo a la derecha). */
const JMP_AT = { x: 680, y: 1400, k: 0.4 };
/** Pastores arrodillados, de espaldas, en primer término abajo a la izquierda. */
const PASTA_AT = { x: 520, y: 2100, k: 0.85 };

// ------------------------------------------------------------------ ambiente
/** Guirnaldas de la portería (px de pantalla), con parpadeo suave. */
const garlands = (seed: string, pts: Array<{ x: number; y: number }>, to: number, base = 0.45, fadeOut?: [number, number]): Light[] =>
  pts.map((p, i) => ({
    ...p,
    radius: 150,
    color: BULB,
    opacity: fadeOut
      ? flicker(`${seed}-${i}`, 0, to, base, 0.12, 4).map(([f, v]): [number, number] => [f, f <= fadeOut[0] ? v : f >= fadeOut[1] ? 0 : (v * (fadeOut[1] - f)) / (fadeOut[1] - fadeOut[0])])
      : flicker(`${seed}-${i}`, 0, to, base, 0.12, 4),
  }));

/** Estrellas: destellos pequeños y lentos en el cielo, detrás de las figuras. */
const stars = (seed: string, opacity: Keys | number = 0.55, h = 700): ParticlesSpec => ({ kind: 'sparkle', area: { x: 0, y: 0, w: 1080, h }, count: 25, size: 0.5, opacity, behind: true, seed });
/** Chispas de la fogata, tapada por el grupo (abajo a la izquierda). */
const embers = (seed: string, opacity: Keys | number = 0.8): ParticlesSpec => ({ kind: 'embers', area: { x: 0, y: 900, w: 420, h: 1000 }, count: 30, opacity, behind: true, seed });
/** Luz que titila desde la fogata. */
const fireLight = (seed: string, to: number, scale = 1): Light => ({ x: 120, y: 1700, radius: 620, color: FIRE, opacity: flicker(seed, 0, to, 0.32 * scale, 0.08 * scale, 3) });

// ------------------------------------------------------------------ el ángel y las huestes (Luz.tsx, por plano)
/** Opacidad de ANG y HUESTES en cuadros relativos al plano. */
export const LUZ_KEYS: Record<string, { angel: Keys; host: Keys }> = {
  angel: { angel: [[0, 0], [29, 0], [79, 0.9]], host: still(0) },
  spoke: { angel: still(0.9), host: still(0) },
  fearnot: { angel: still(0.5), host: still(0) },
  // Huestes 0 → 1 entre «multitud» y «¡Gloria» (768–832), latido en «Dios» (849), se apagan 884–911 (2:15).
  host: { angel: [[0, 0.7], [132, 0.7], [159, 0]], host: [[0, 0], [16, 0], [50, 0.85], [80, 0.95], [97, 1], [110, 0.95], [132, 0.95], [159, 0]] },
};
const HOST_SPARKLE: Keys = [[0, 0], [16, 0], [50, 0.8], [132, 0.85], [159, 0]];

// ------------------------------------------------------------------ el corte por luz (P3 → P4) y el `temor`
const flash = (opacity: Keys): Tint => ({ color: 'rgba(255, 236, 200, 1)', opacity, blend: 'screen' });

/** Planos M1 y M2: el vigilante y el pastorcito. */
const pastorcito = fig(PASTORCITO, [[0, 'a']], at(PASTORCITO_AT));

export const shots: LayeredShot[] = [
  // M1 · gancho (0–137): portería en Nochebuena; reloj → afuera («Todos», 32) → cansado («él», 76) → parpadeo.
  // Push-in hacia el pastorcito para el match cut.
  {
    id: 'hook',
    from: 0,
    to: 138,
    bg: {
      ...FV,
      camera: [V(0, 720, 1280, 1.0), V(20, 720, 1280, 1.0), V(32, 740, 1310, 1.04), V(38, 760, 1340, 1.08), V(118, 880, 1540, 1.3), V(137, 940, 1670, 1.45)],
    },
    layers: [
      fig(spriteArts(VIG_S1), [[0, 'reloj'], [32, 'afuera'], [76, 'cansado'], [112, 'cansado-blink'], [114, 'cansado']], { ...at(VIG_AT), between: true, breathe: true }),
      pastorcito,
    ],
    lights: garlands('m1', [{ x: 202, y: 322 }, { x: 202, y: 614 }, { x: 288, y: 787 }, { x: 1008, y: 787 }], 138, 0.45, [40, 90]),
    particles: [{ kind: 'sparkle', area: { x: 520, y: 300, w: 380, h: 360 }, count: 30, opacity: [[0, 0.9], [60, 0.9], [90, 0]], seed: 'm1-fuegos' }],
    handheld: { amp: 2, seed: 'm1' },
  },

  // P2 · puente (138–228): match cut (la cabeza del pastor principal donde estaba la del pastorcito); pull-out al cielo y a Belén.
  {
    id: 'bridge',
    from: 138,
    to: 229,
    bg: { ...FC, camera: [C(0, 645, 1332, 1.1), C(90, 760, 1260, 1.0)] },
    layers: [fig(spriteArts(PAST_S1), [[0, 'velan'], [52, 'velan-blink'], [54, 'velan']], { ...at(PAST_AT), breathe: true })],
    lights: [fireLight('p2-fogata', 91)],
    particles: [embers('p2-chispas'), stars('p2-estrellas')],
  },

  // P3 · velaban su rebaño (229–330): push-in; al final, el tinte cálido sube (corte por luz, 325–330).
  {
    id: 'watch',
    from: 229,
    to: 331,
    bg: { ...FC, camera: [C(0, 760, 1480, 1.25), C(101, 760, 1500, 1.3)] },
    layers: [fig(spriteArts(PAST_S1), [[0, 'velan'], [71, 'velan-blink'], [73, 'velan']], { ...at(PAST_AT), breathe: true })],
    tints: [flash([[0, 0], [96, 0], [101, 0.55]])],
    lights: [fireLight('p3-fogata', 102)],
    particles: [embers('p3-chispas'), stars('p3-estrellas', 0.5, 400)],
    handheld: { amp: 2, seed: 'p3' },
  },

  // P4 · un ángel y una luz (331–444): velan → alzan («pronto», 342) → temor («luz», 398, bajo el destello 396–402).
  // El ángel sube 360–410; tilt al cielo 418–444.
  {
    id: 'angel',
    from: 331,
    to: 445,
    bg: { ...FC, camera: [C(0, 760, 1480, 1.25), C(87, 760, 1480, 1.25), C(113, 760, 1040, 1.25)] },
    layers: [fig(spriteArts(PAST_S1), [[0, 'velan'], [11, 'alzan'], [67, 'temor']], { ...at(PAST_AT), breathe: true })],
    tints: [flash([[0, 0.55], [15, 0.06], [65, 0.06], [67, 0.5], [71, 0.1], [113, 0.06]])],
    lights: [
      { x: 540, y: 0, radius: 1100, color: HEAVEN, opacity: [[6, 0], [89, 0.3]] },
      fireLight('p4-fogata', 114, 0.6),
    ],
    particles: [embers('p4-chispas', [[0, 0.8], [30, 0.8], [70, 0]]), stars('p4-estrellas', [[0, 0.5], [60, 0]], 400)],
  },

  // P5a · el ángel habló (445–489): plano amplio; el ángel arriba a la izquierda, los pastores escuchan.
  {
    id: 'spoke',
    from: 445,
    to: 490,
    bg: { ...FC, camera: [C(0, 840, 1260, 1.0), C(44, 840, 1260, 1.03)] },
    layers: [fig(spriteArts(PAST_S2), [[0, 'escuchan']], { ...at(PAST_AT), breathe: true })],
    tints: [flash(still(0.1))],
    lights: [{ x: 330, y: 430, radius: 900, color: HEAVEN, opacity: still(0.32) }],
    particles: [
      { kind: 'dust', area: { x: 100, y: 300, w: 800, h: 900 }, count: 30, opacity: 0.45, speed: 0.5, seed: 'p5a' },
      stars('p5a-estrellas', 0.4, 500),
    ],
  },

  // P5b · os ha nacido hoy (490–655): cita Lc 2:10-11 sobre los pastores bañados en luz; asombro en «Salvador» (572).
  {
    id: 'fearnot',
    from: 490,
    to: 656,
    bg: { ...FC, camera: [C(0, 840, 1470, 1.2), C(165, 840, 1480, 1.26)] },
    layers: [fig(spriteArts(PAST_S2), [[0, 'escuchan'], [82, 'asombro']], { ...at(PAST_AT), breathe: true })],
    tints: [flash(still(0.08))],
    lights: [
      // Late en «hoy» (544) y en «Señor» (635).
      { x: 400, y: 0, radius: 1200, color: HEAVEN, opacity: [[0, 0.34], [50, 0.34], [56, 0.5], [70, 0.36], [141, 0.36], [147, 0.52], [165, 0.4]] },
    ],
    particles: [{ kind: 'dust', area: { x: 0, y: 200, w: 1080, h: 1100 }, count: 35, opacity: 0.45, speed: 0.5, seed: 'p5b' }],
  },

  // P6 · la señal (656–751): BELEN-N; push-in lento al pesebre (el niño está pintado). La lámpara titila mientras está en cuadro.
  {
    id: 'sign',
    from: 656,
    to: 752,
    bg: { src: BELEN.src, size: BELEN.size, camera: [B(0, 612, 1088, 1.0), B(89, 750, 1150, 1.3)] },
    layers: [],
    lights: [
      { x: 168, y: 609, radius: 260, color: WARM, opacity: flicker('p6-lampara', 0, 95, 0.4, 0.1, 3).map(([f, v]): [number, number] => [f, f < 30 ? v : Math.max(0, (v * (65 - f)) / 35)]) },
      { x: 850, y: 920, radius: 420, color: WARM, opacity: [[0, 0.1], [89, 0.24]] },
    ],
    particles: [{ kind: 'dust', area: { x: 60, y: 420, w: 520, h: 700 }, count: 25, opacity: 0.45, behind: true, seed: 'p6' }],
  },

  // P7 · la multitud del cielo (752–911): las huestes llenan el cielo (768–832); tilt a los pastores (790–830);
  // asombro → alegría («¡Gloria», 832) → parpadeo; todo se apaga 884–911.
  {
    id: 'host',
    from: 752,
    to: 912,
    bg: { ...FC, camera: [C(0, 840, 1010, 1.25), C(38, 840, 1010, 1.25), C(78, 840, 1330, 1.25)] },
    layers: [fig(spriteArts(PAST_S2), [[0, 'asombro'], [80, 'alegria'], [118, 'alegria-blink'], [120, 'alegria']], { ...at(PAST_AT), breathe: true })],
    lights: [{ x: 540, y: 600, radius: 1000, color: HEAVEN, opacity: [[0, 0.1], [80, 0.32], [132, 0.32], [159, 0]] }],
    particles: [
      { kind: 'sparkle', area: { x: 0, y: 0, w: 1080, h: 1200 }, count: 60, opacity: HOST_SPARKLE, seed: 'p7-huestes' },
      stars('p7-estrellas', [[0, 0.3], [16, 0], [132, 0], [159, 0.45]], 600),
    ],
  },

  // P8 · no lo dejaron para mañana (912–1001): caminata en ciclo (12 fps), de rodillas arriba, hacia Belén; paneo con prisa.
  {
    id: 'hurried',
    from: 912,
    to: 1002,
    bg: { ...FC, camera: [C(0, 640, 1400, 1.25), C(89, 1060, 1400, 1.25)] },
    layers: [
      fig(spriteArts(PASTL_S1), loopCuts(PASTL_S1.frames, 0, 90, { hold: 2 }), {
        // El avance no casa con la zancada (los pies no se ven): 840 px de lienzo en 90 cuadros, la cámara recorre 420.
        x: strideKeys(420, 0, 90, (840 * 8) / 90, 8),
        y: still(2480),
        k: still(1.1),
        space: 'world',
      }),
    ],
    lights: [0, 1, 2].map((i) => ({ x: 760 + i * 70, y: 740 + (i % 2) * 14, radius: 60, color: WARM, opacity: flicker(`p8-belen-${i}`, 0, 90, 0.4, 0.15, 3) })),
    particles: [stars('p8-estrellas', 0.5, 600)],
    handheld: { amp: 4, seed: 'p8' },
  },

  // P9 · hallaron a María, a José y al niño (1002–1090): miran → María levanta («María», 1015) → guarda («niño», 1064) → parpadeo.
  {
    id: 'found',
    from: 1002,
    to: 1091,
    bg: { src: BELEN.src, size: BELEN.size, camera: [B(0, 640, 1100, 1.08), B(88, 612, 1088, 1.0)] },
    layers: [
      fig(spriteArts(JMP_S1), [[0, 'miran'], [13, 'maria-levanta'], [62, 'maria-guarda'], [78, 'maria-guarda-blink'], [80, 'maria-guarda']], { ...at(JMP_AT), breathe: true }),
      fig(PASTA, [[0, 'a']], { ...at(PASTA_AT), breathe: true }),
    ],
    lights: [
      { x: 111, y: 569, radius: 260, color: WARM, opacity: flicker('p9-lampara', 0, 89, 0.4, 0.1, 3) },
      { x: 880, y: 960, radius: 380, color: WARM, opacity: still(0.18) },
    ],
    particles: [{ kind: 'dust', area: { x: 40, y: 380, w: 600, h: 800 }, count: 25, opacity: 0.4, speed: 0.5, seed: 'p9' }],
  },

  // P10 · lo contaron a todos (1091–1142): la calle al amanecer, desenfocada; vecinos escuchan → se maravillan («todos», 1118).
  {
    id: 'told',
    from: 1091,
    to: 1143,
    bg: { src: CALLE.src, size: CALLE.size, camera: [S(0, 700, 1080, 1.0), S(51, 900, 1060, 1.05)], blur: still(4) },
    layers: [fig(spriteArts(PUEBLO_M), [[0, 'escuchan'], [27, 'maravillan']], { x: still(540), y: still(1965), k: still(1.35), breathe: true })],
    tints: [
      { color: 'rgb(190, 170, 230)', opacity: still(0.15), blend: 'multiply' },
      { color: 'rgb(255, 180, 190)', opacity: still(0.1), blend: 'screen' },
    ],
    particles: [
      { kind: 'dust', area: { x: 540, y: 100, w: 540, h: 700 }, count: 25, opacity: 0.45, behind: true, seed: 'p10-sol' },
      { kind: 'petals', count: 5, speed: 0.6, seed: 'p10-hojas' },
    ],
    handheld: { amp: 2, seed: 'p10' },
  },

  // P11 · volvieron glorificando a Dios (1143–1211): el campo al amanecer; alegres → alzan («glorificando», 1157), sostenido.
  {
    id: 'returned',
    from: 1143,
    to: 1212,
    bg: { ...FC, camera: [C(0, 840, 1400, 1.15), C(68, 840, 1430, 1.2)] },
    layers: [fig(spriteArts(PAST_S3), [[0, 'alegres'], [14, 'alzan']], { ...at(PAST_AT), breathe: true })],
    tints: [
      { color: 'rgb(150, 110, 170)', opacity: still(0.12), blend: 'multiply' },
      { color: 'rgb(255, 180, 140)', opacity: still(0.24), blend: 'screen' },
    ],
    lights: [{ x: 1080, y: 560, radius: 1100, color: DAWN, opacity: [[0, 0.4], [68, 0.55]] }],
    particles: [
      { kind: 'dust', area: { x: 300, y: 300, w: 780, h: 900 }, count: 30, opacity: 0.5, speed: 0.5, seed: 'p11' },
      stars('p11-estrellas', [[0, 0.3], [40, 0]], 400),
    ],
  },

  // M2 · remate y bucle (1212–1347): la portería de madrugada; mira el pastorcito → sonríe («noticia», 1238) →
  // ventana («turno», 1291) → parpadeo. Sigue bajo el sting.
  {
    id: 'closing',
    from: 1212,
    to: 1348,
    bg: { ...FV, camera: [V(0, 860, 1500, 1.25), V(135, 780, 1380, 1.1)] },
    layers: [
      fig(spriteArts(VIG_S2), [[0, 'mira-figura'], [26, 'sonrie'], [79, 'ventana'], [94, 'ventana-blink'], [96, 'ventana']], { ...at(VIG_AT), between: true, breathe: true }),
      pastorcito,
    ],
    tints: [{ color: 'rgb(150, 160, 210)', opacity: still(0.08), blend: 'multiply' }],
    lights: [
      { x: 620, y: 420, radius: 700, color: DAWN, opacity: [[0, 0.22], [135, 0.32]] },
      ...garlands('m2', [{ x: 56, y: 415 }, { x: 157, y: 618 }, { x: 1000, y: 618 }], 136, 0.3),
    ],
    particles: [{ kind: 'dust', area: { x: 0, y: 700, w: 500, h: 800 }, count: 25, opacity: 0.35, speed: 0.5, seed: 'm2' }],
    handheld: { amp: 2, seed: 'm2' },
  },
];
