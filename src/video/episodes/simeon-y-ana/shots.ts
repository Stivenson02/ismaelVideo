import { cameraAt, clampToCover, coverZoom, type CameraKey, type Size } from '../../stage/camera';
import { planeCamera, type FigureArt, type FigureLayer, type Keys, type LayeredShot, type Light } from '../../stage/layered';
import { bob, flicker, spriteArts, sway, type SpriteSet } from '../../stage/sprites';
import type { ParticlesSpec } from '../../stage/effects';

// Planos visuales de HIST-016 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/16-simeon-y-ana-preproduccion.md §7) y el plan (docs/plans/HIST-016-plan.md).
// Todos los `frame` internos son relativos al inicio del plano. `zr` = zoom relativo a la cobertura.
// FM (casa de hoy): placa con tinte frío en M1; dos capas (`l0` 0,6 · `l1` 1,0) en M2, con el calendario (CAL)
// pegado a `l0` con `onPlane()` (copiado de ebenezer/shots.ts).
// FT (atrio del templo): dos capas (`l0` 0,4 · `l1` 1,0) en todos sus planos; los bustos (cortados en recto) se anclan
// bajo el borde inferior del lienzo (2880) para que el corte nunca entre en cuadro.
// Figuras: x/y = ancla; k = px de pantalla por px del PNG. Con `space: 'world'`, x/y/k van en px del lienzo.
// Las luces (`lights`) van en px de pantalla. La luz del Espíritu Santo es solo luz cálida que baja: sin forma ni paloma.
// Ningún arte se modifica (JMN es de HIST-010 y solo se coloca).

export const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const BG = 'assets/backgrounds';
const FT_SIZE: Size = { width: 1620, height: 2880 };
const FT_DIR = `${BG}/hist-016-templo`;
const FT = {
  size: FT_SIZE,
  planes: [
    { src: `${FT_DIR}/hist-016-templo-l0.png`, depth: 0.4 },
    { src: `${FT_DIR}/hist-016-templo-l1.png`, depth: 1 },
  ],
};
const FM_SIZE: Size = { width: 1440, height: 2560 };
const FM_DIR = `${BG}/hist-016-casa-enero`;
const FM_PLACA = `${FM_DIR}/hist-016-casa-enero-full-reference.png`;
const FM_PLANES = [
  { src: `${FM_DIR}/hist-016-casa-enero-l0.png`, depth: 0.6 },
  { src: `${FM_DIR}/hist-016-casa-enero-l1.png`, depth: 1 },
];

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const T = cam(FT_SIZE);
const M = cam(FM_SIZE);

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters/hist-016';
const PR = 'assets/props/hist-016';
const TALL: Size = { width: 512, height: 768 };
const SQ: Size = { width: 627, height: 627 };
const SIM_S1: SpriteSet = { dir: `${CH}/simeon/s1`, prefix: 's1', size: TALL, anchor: { x: 258, y: 751 }, frames: ['mira', 'mira-blink', 'escucha', 'esperanza'] };
const SIM_S2: SpriteSet = { dir: `${CH}/simeon/s2`, prefix: 's2', size: TALL, anchor: { x: 254, y: 752 }, frames: ['frente', 've', 'reconoce', 'extiende'] };
const SIMB_S1: SpriteSet = { dir: `${CH}/simeon-nino/s1`, prefix: 's1', size: TALL, anchor: { x: 262, y: 757 }, frames: ['mira', 'alza', 'paz', 'vuelve'] };
/** Sin `sonrien` ni su parpadeo (en P5 basta `miran` → `se-miran`, 2:33). */
const SIMN_S1: SpriteSet = { dir: `${CH}/simeon-familia/s1`, prefix: 's1', size: SQ, anchor: { x: 316, y: 619 }, frames: ['miran', 'se-miran'] };
const ANA_S1: SpriteSet = { dir: `${CH}/ana/s1`, prefix: 's1', size: TALL, anchor: { x: 252, y: 760 }, frames: ['llega', 'asombro', 'gracias', 'sonrie'] };
/** Sin `sonrie` ni su parpadeo (P8b termina en «todos»). */
const ANA_S2: SpriteSet = { dir: `${CH}/ana/s2`, prefix: 's2', size: TALL, anchor: { x: 246, y: 748 }, frames: ['vuelve', 'senala'] };
/** Sin `se-miran` (preproducción §3: dos giros seguidos en 2 s se verían como tirones). */
const GENTE_S1: SpriteSet = { dir: `${CH}/gente/s1`, prefix: 's1', size: SQ, anchor: { x: 314, y: 615 }, frames: ['escuchan', 'sonrien', 'sonrien-blink'] };
/** Sin `sale` (casi igual a `suelta`; solo sumaría un salto de 6 px). Se refleja con `flip`, alrededor de su ancla. */
const MANO_S1: SpriteSet = { dir: `${PR}/mano-s1`, prefix: 'mano-s1', size: TALL, anchor: { x: 300, y: 727 }, frames: ['sostiene', 'engancha', 'suelta'] };
const MANO_S2: SpriteSet = { dir: `${PR}/mano-s2`, prefix: 'mano-s2', size: TALL, anchor: { x: 254, y: 765 }, frames: ['abre', 'apoya', 'junta', 'sostiene'] };
/** José, María y el niño de HIST-010 (base aprobada; no se toca). */
const JMN: Record<string, FigureArt> = { a: { src: 'assets/characters/jose-maria-nino/base.png', size: { width: 1254, height: 1254 }, anchor: { x: 627, y: 1253 } } };
/** Calendario suelto; ancla = el clavo, así el reflejo gira sobre él y conserva su sitio. */
const CAL: Record<string, FigureArt> = { a: { src: `${PR}/calendario.png`, size: { width: 1024, height: 1536 }, anchor: { x: 511, y: 84 } } };

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });
/** Claves escritas en cuadros globales, pasadas a relativas de un plano que empieza en `from`. */
const rel = (keys: Keys, from: number): Keys => keys.map(([f, v]): [number, number] => [f - from, v]);

/**
 * Una figura pegada a una capa de profundidad `depth` (el stage solo da profundidad al fondo): posición y escala
 * de pantalla calculadas cada 3 cuadros con la cámara de esa capa. Copia local del ayudante de ebenezer/shots.ts.
 */
const onPlane = (keys: CameraKey[], size: Size, depth: number, p: { x: number; y: number; k: number }, to: number) => {
  const x: Keys = [];
  const y: Keys = [];
  const k: Keys = [];
  for (let f = 0; f <= to + 2; f += 3) {
    const c = planeCamera(clampToCover(cameraAt(f, keys), size, VIEW), depth, size, VIEW);
    x.push([f, (p.x - c.x) * c.zoom + VIEW.width / 2]);
    y.push([f, (p.y - c.y) * c.zoom + VIEW.height / 2]);
    k.push([f, p.k * c.zoom]);
  }
  return { x, y, k };
};

const WARM = 'rgba(255, 200, 130, 1)';
const SPIRIT = 'rgba(255, 228, 170, 1)';
const GOLD_DUST = 'rgba(255, 222, 160, 0.9)';
const SWEEP = 'rgba(255, 238, 200, 1)';

// ------------------------------------------------------------------ posiciones (hoja §7)
const SIM_AT = { x: 600, y: 2900, k: 2.3 };
const SIM2_AT = { x: 620, y: 2900, k: 2.2 };
const SIMN_AT = { x: 810, y: 2950, k: 2.68 };
/** 10 px a la derecha de la hoja (830): la manta del niño toca el borde de la celda y quedaba a x ≈ 1083 de pantalla. */
const SIMB_AT = { x: 840, y: 2950, k: 2.25 };
const ANA_X: Keys = [[0, 520], [56, 640]];
const ANA_AT = { x: 640, y: 2900, k: 2.33 };
const GENTE_AT = { x: 810, y: 2950, k: 3.25 };
/** MANO-S1 reflejada: el clavo de la hoja cae sobre el clavo pintado (430, 430) de FM; el puño, en x < 0 del lienzo. */
const MANO1_AT = { x: 343, y: 1504, k: 1.7 };
const MANO2_AT = { x: 630, y: 2640, k: 1.55 };
/** CAL en px de `l0` (mismo tamaño de lienzo que la placa): clavo sobre el clavo pintado, mismo ancho de papel que en M1. */
const CAL_AT = { x: 430, y: 430, k: 0.63 };

// ------------------------------------------------------------------ luz y ambiente
/** Luz del Espíritu Santo (cuadros globales): crece 220–270 sobre Simeón y baja a 0,3 en 300–329. */
const SPIRIT_RADIUS: Keys = [[220, 0], [270, 420]];
const SPIRIT_OPACITY: Keys = [[220, 0], [270, 0.55], [300, 0.55], [329, 0.3]];
const spirit = (from: number): Light => ({ x: 560, y: 700, radius: rel(SPIRIT_RADIUS, from), color: SPIRIT, opacity: rel(SPIRIT_OPACITY, from) });

/** Polvo en los haces de sol del atrio, detrás de las figuras. */
const templeDust = (seed: string, area = { x: 0, y: 200, w: 1080, h: 1300 }, count = 35): ParticlesSpec => ({ kind: 'dust', area, count, opacity: 0.5, speed: 0.5, behind: true, seed });
/** Polvo dorado y lento dentro de una luz, delante. */
const goldDust = (seed: string, area: { x: number; y: number; w: number; h: number }, count = 40, opacity: Keys | number = 0.6): ParticlesSpec => ({
  kind: 'dust', area, count, opacity, speed: 0.5, color: GOLD_DUST, seed,
});
/** Haz de sol entre las columnas (la dirección fija del stage coincide con las sombras pintadas de FT). */
const SHAFT = 0.3;
/** Polvo en el haz de la ventana de la casa (px de pantalla de M1). */
const windowDust = (seed: string): ParticlesSpec => ({ kind: 'dust', area: { x: 450, y: 250, w: 630, h: 850 }, count: 40, opacity: 0.55, speed: 0.4, seed });

const M1_CAM = [M(0, 720, 1280, 1.0), M(16, 720, 1280, 1.0), M(22, 720, 1280, 1.02), M(58, 720, 1280, 1.02), M(159, 576, 1024, 1.25)];
const M2_CAM = [M(0, 620, 985, 1.3), M(40, 640, 1500, 1.3), M(54, 640, 1505, 1.31), M(57, 640, 1508, 1.335), M(63, 640, 1510, 1.325), M(139, 640, 1520, 1.35)];

export const shots: LayeredShot[] = [
  // M1 · gancho (0–159): la casa en enero; la mano cuelga el calendario en el clavo pintado. `sostiene` 0 ·
  // `engancha` 16 («calendario») · `suelta` 40. Acento de cámara 16–22; push-in 58–159. Barrido de luz 146–175.
  {
    id: 'hook',
    from: 0,
    to: 160,
    bg: { src: FM_PLACA, size: FM_SIZE, camera: M1_CAM },
    layers: [fig(spriteArts(MANO_S1), [[0, 'sostiene'], [16, 'engancha'], [40, 'suelta']], { ...at(MANO1_AT), flip: true })],
    tints: [{ color: '#6f86a8', opacity: [[0, 0.25], [146, 0.25], [159, 0]], blend: 'multiply' }],
    lights: [
      // La ventana late muy poco.
      { x: 990, y: 735, radius: 620, color: WARM, opacity: flicker('m1-ventana', 0, 160, 0.16, 0.03, 4) },
      // Barrido de luz: crece desde el borde derecho a blanco dorado (0,8 en 160) y sigue en P2.
      { x: 1080, y: 700, radius: [[146, 600], [159, 1500]], color: SWEEP, opacity: [[146, 0], [159, 0.8]] },
    ],
    particles: [windowDust('m1-polvo')],
    handheld: { amp: 2, seed: 'm1' },
  },

  // P2 · puente (160–231): el atrio; Simeón bajo la columnata mira hacia la puerta; parpadeo 196–198.
  // La luz del barrido baja (0–15) y la del Espíritu empieza en 220. Sigue en P3 sin corte.
  {
    id: 'bridge',
    from: 160,
    to: 232,
    bg: { ...FT, camera: [T(0, 810, 1440, 1.0), T(71, 790, 1480, 1.05)] },
    layers: [fig(spriteArts(SIM_S1), [[0, 'mira'], [36, 'mira-blink'], [38, 'mira']], { ...at(SIM_AT), breathe: true })],
    shaft: still(SHAFT),
    lights: [{ x: 1080, y: 700, radius: 1500, color: SWEEP, opacity: [[0, 0.8], [15, 0]] }, spirit(160)],
    particles: [templeDust('p2-polvo')],
  },

  // P3 · la promesa (232–329): `escucha` 238 («Espíritu»: cierra los ojos) · `esperanza` 290 («vería»).
  {
    id: 'promise',
    from: 232,
    to: 330,
    bg: { ...FT, camera: [T(0, 790, 1480, 1.05), T(97, 760, 1540, 1.15)] },
    layers: [fig(spriteArts(SIM_S1), [[0, 'mira'], [6, 'escucha'], [58, 'esperanza']], { ...at(SIM_AT), breathe: true })],
    shaft: still(SHAFT),
    lights: [spirit(232)],
    particles: [templeDust('p3-polvo'), goldDust('p3-oro', { x: 260, y: 300, w: 600, h: 800 }, 50, [[0, 0.3], [38, 0.7]])],
  },

  // P4a · fue al templo (330–413): gran plano sin figura animada (la gente está pintada); tilt del santuario al patio.
  {
    id: 'temple',
    from: 330,
    to: 414,
    bg: { ...FT, camera: [T(0, 840, 1200, 1.2), T(83, 945, 1640, 1.2)] },
    layers: [],
    shaft: still(SHAFT),
    particles: [
      templeDust('p4a-polvo', { x: 0, y: 300, w: 1080, h: 1400 }),
      // Destellos escasos en los remates dorados del santuario mientras están en cuadro (viven en pantalla).
      { kind: 'sparkle', area: { x: 330, y: 180, w: 630, h: 130 }, count: 10, size: 0.6, opacity: [[0, 0.8], [20, 0.5], [36, 0]], seed: 'p4a-remates' },
    ],
  },

  // P4b · llegaban con el niño (414–471): JMN entra desde la derecha (con `bob`) y tapa la pareja pintada.
  // La cámara sigue el tilt sin corte, cierra a 1,35 y panea.
  {
    id: 'arrive',
    from: 414,
    to: 472,
    bg: { ...FT, camera: [T(0, 945, 1640, 1.2), T(16, 960, 1560, 1.35), T(57, 1020, 1500, 1.35)] },
    layers: [
      fig(JMN, [[0, 'a']], {
        // Entra desde fuera del cuadro (x 2350) y frena en 1250; ancla en y 2830 (no 2700): con la cámara de la costura
        // (zr 1,20) el corte recto de la base quedaba a la vista unos cuadros.
        x: [[0, 2350], [30, 1450], [51, 1250]],
        y: bob(2830, 0, 51, 6, 24),
        k: still(1.15),
        space: 'world',
        breathe: true,
      }),
    ],
    shaft: still(SHAFT),
    particles: [templeDust('p4b-polvo', { x: 400, y: 300, w: 680, h: 1000 })],
  },

  // P4c · Simeón los ve (472–531): `frente` 472 · `ve` 478 («niño») · `reconoce` 494 · `extiende` 516 («brazos»).
  // Acentos de 6 cuadros en 494 y 516 (cambios de pose con registro fallido).
  {
    id: 'sees',
    from: 472,
    to: 532,
    bg: {
      ...FT,
      camera: [T(0, 704, 1540, 1.15), T(21, 704, 1540, 1.15), T(24, 704, 1540, 1.17), T(27, 704, 1540, 1.15), T(43, 704, 1540, 1.15), T(46, 704, 1540, 1.17), T(49, 704, 1540, 1.15)],
    },
    layers: [fig(spriteArts(SIM_S2), [[0, 'frente'], [6, 've'], [22, 'reconoce'], [44, 'extiende']], { ...at(SIM2_AT), breathe: true })],
    shaft: still(SHAFT),
    lights: [{ x: 520, y: 900, radius: 520, color: SPIRIT, opacity: still(0.15) }],
    particles: [templeDust('p4c-polvo')],
  },

  // P5 · lo tomó en brazos (532–567): Simeón con el niño, José y María; `se-miran` 547 («Dios»: se maravillan, 2:33).
  {
    id: 'arms',
    from: 532,
    to: 568,
    bg: { ...FT, camera: [T(0, 810, 1680, 1.2), T(35, 810, 1620, 1.15)] },
    layers: [fig(spriteArts(SIMN_S1), [[0, 'miran'], [15, 'se-miran']], { ...at(SIMN_AT), breathe: true })],
    lights: [{ x: 560, y: 1150, radius: 560, color: SPIRIT, opacity: [[0, 0.2], [35, 0.35]] }],
    particles: [templeDust('p5-polvo')],
  },

  // P6 · la cita (568–783): Simeón alza el rostro con el niño. `mira` 568 · `alza` 605 («despides») · `paz` 637 ·
  // `vuelve` 709 («porque»). La luz late en «paz» (637) y «salvación» (747). Silencio 769–790.
  {
    id: 'nunc-dimittis',
    from: 568,
    to: 784,
    bg: { ...FT, camera: [T(0, 760, 1772, 1.3), T(215, 800, 1790, 1.38)], blur: still(6) },
    layers: [fig(spriteArts(SIMB_S1), [[0, 'mira'], [37, 'alza'], [69, 'paz'], [141, 'vuelve']], { ...at(SIMB_AT), breathe: true })],
    lights: [
      { x: 640, y: 900, radius: 720, color: SPIRIT, opacity: [[0, 0.25], [66, 0.25], [72, 0.42], [96, 0.28], [176, 0.28], [182, 0.45], [215, 0.32]] },
    ],
    particles: [
      goldDust('p6-oro', { x: 200, y: 500, w: 800, h: 900 }, 45),
      { kind: 'sparkle', area: { x: 300, y: 550, w: 700, h: 700 }, count: 12, size: 0.5, speed: 0.3, opacity: 0.45, seed: 'p6-destellos' },
    ],
  },

  // P7 · llegó Ana (784–933): Ana llega por la columnata (x 520 → 640, con `bob`) · `asombro` 816 («Ana») ·
  // `sonrie` 876 («que no se apartaba»). Paneo que la acompaña.
  {
    id: 'anna',
    from: 784,
    to: 934,
    bg: { ...FT, camera: [T(0, 740, 1600, 1.15), T(56, 880, 1600, 1.15)] },
    layers: [
      fig(spriteArts(ANA_S1), [[0, 'llega'], [32, 'asombro'], [92, 'sonrie']], {
        x: ANA_X,
        y: [...bob(2900, 0, 56, 5, 24), [57, 2900]],
        k: still(ANA_AT.k),
        space: 'world',
        ease: true,
        breathe: true,
      }),
    ],
    shaft: still(SHAFT),
    particles: [templeDust('p7-polvo')],
    handheld: { amp: 2, seed: 'p7' },
  },

  // P8a · daba gracias (934–970): `gracias` (rostro alzado, manos abiertas); la luz sube sobre su cara.
  {
    id: 'thanks',
    from: 934,
    to: 971,
    bg: { ...FT, camera: [T(0, 880, 1600, 1.15), T(36, 850, 1560, 1.1)] },
    layers: [fig(spriteArts(ANA_S1), [[0, 'gracias']], { ...at(ANA_AT), breathe: true })],
    lights: [{ x: 460, y: 820, radius: 520, color: SPIRIT, opacity: [[0, 0.1], [36, 0.35]] }],
    particles: [templeDust('p8a-polvo')],
  },

  // P8b · hablaba del niño (971–999): `vuelve` 971 · `senala` 987 («niño»). Corte en «todos».
  {
    id: 'speaks',
    from: 971,
    to: 1000,
    bg: { ...FT, camera: [T(0, 850, 1560, 1.1), T(28, 830, 1560, 1.12)] },
    layers: [fig(spriteArts(ANA_S2), [[0, 'vuelve'], [16, 'senala']], { ...at(ANA_AT), breathe: true })],
    particles: [templeDust('p8b-polvo')],
    handheld: { amp: 2, seed: 'p8b' },
  },

  // P8c · a todos los que esperaban (1000–1059): la gente del templo; `sonrien` 1016 («esperaban») · parpadeo 1040–1042.
  // Disolvencia de luz 1050–1062: tinte cálido en `screen` que sube a 0,6 en 1056.
  {
    id: 'all',
    from: 1000,
    to: 1060,
    bg: { ...FT, camera: [T(0, 810, 1571, 1.1), T(59, 810, 1600, 1.15)], blur: still(3) },
    layers: [fig(spriteArts(GENTE_S1), [[0, 'escuchan'], [16, 'sonrien'], [40, 'sonrien-blink'], [42, 'sonrien']], { ...at(GENTE_AT), breathe: true })],
    tints: [{ color: 'rgba(255, 226, 180, 1)', opacity: [[0, 0], [50, 0], [56, 0.6]], blend: 'screen' }],
    lights: [{ x: 540, y: 950, radius: 720, color: SPIRIT, opacity: [[0, 0.1], [59, 0.35]] }],
    particles: [goldDust('p8c-oro', { x: 0, y: 500, w: 1080, h: 900 }, 40, 0.5)],
  },

  // M2 · remate y bucle (1060–1199): la casa con la luz cálida pintada; CAL colgado en la pared (`l0`);
  // las manos abren la Biblia: `abre` 1060 · `apoya` 1094 («cerca») · `junta` 1114 («nunca») · `sostiene` 1144 («perdido»).
  // Tilt del calendario a la mesa (1060–1100), push-in con acento en 1114. Sigue bajo el sting.
  {
    id: 'closing',
    from: 1060,
    to: 1200,
    bg: { planes: FM_PLANES, size: FM_SIZE, camera: M2_CAM },
    layers: [
      // Pegado a la pared (`l0`, p 0,6): se dibuja antes de la mesa (`l1`).
      fig(CAL, [[0, 'a']], { ...onPlane(M2_CAM, FM_SIZE, 0.6, CAL_AT, 139), flip: true, rot: sway(0, 139, 0.5, 120), between: true }),
      fig(spriteArts(MANO_S2), [[0, 'abre'], [34, 'apoya'], [54, 'junta'], [84, 'sostiene']], at(MANO2_AT)),
    ],
    tints: [{ color: 'rgba(255, 226, 180, 1)', opacity: [[0, 0.6], [12, 0]], blend: 'screen' }],
    lights: [{ x: 1000, y: 700, radius: 640, color: WARM, opacity: flicker('m2-ventana', 0, 140, 0.16, 0.03, 4) }],
    particles: [{ kind: 'dust', area: { x: 400, y: 150, w: 680, h: 1000 }, count: 40, opacity: 0.5, speed: 0.4, seed: 'm2-polvo' }],
    handheld: { amp: 2, seed: 'm2' },
  },
];
