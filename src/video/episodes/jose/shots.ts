import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { FigureArt, FigureLayer, Keys, LayeredShot, Tint } from '../../stage/layered';
import { flicker, spriteArts, type SpriteSet } from '../../stage/sprites';

// Planos visuales de HIST-010 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/10-jose-preproduccion.md §7) y el plan (docs/plans/HIST-010-plan.md).
// Todos los `frame` internos son relativos al inicio del plano. `zr` = zoom relativo a la cobertura.
// FM (sala de hoy) y F2 (casa de José): placas fijas `…-full-reference.png`. F1 (taller): tres capas con
// parallax (`l0` 0,4 · `l1` 1 · `l2` 1,3; `l2` es el banco, delante de las figuras).
// Figuras: x/y = ancla (centro inferior); k = px de pantalla por px del PNG. Con `space: 'world'`, x/y/k van
// en px del lienzo y la figura sigue a la cámara. Ningún arte se modifica: las bases compartidas
// (characters/jose, maria, jose-maria-nino) solo se colocan, se escalan o se reflejan al dibujar.

const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const BG = 'assets/backgrounds';
const FM = { src: `${BG}/hist-010-sala-navidad/hist-010-sala-navidad-full-reference.png`, size: { width: 1440, height: 2560 } };
const F2 = { src: `${BG}/nazaret-casa-jose/nazaret-casa-jose-full-reference.png`, size: { width: 1440, height: 2560 } };
const F1_SIZE: Size = { width: 1620, height: 2160 };
const F1_DIR = `${BG}/nazaret-taller-jose`;
/** `l2` se procesó desde `l2-v2.png` (preproducción §4). */
const F1 = {
  size: F1_SIZE,
  planes: [
    { src: `${F1_DIR}/nazaret-taller-jose-l0.png`, depth: 0.4 },
    { src: `${F1_DIR}/nazaret-taller-jose-l1.png`, depth: 1 },
    { src: `${F1_DIR}/nazaret-taller-jose-l2.png`, depth: 1.3 },
  ],
};

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const N = cam(FM.size);
const H = cam(F2.size);
const T = cam(F1_SIZE);

/** Coloca en el lienzo una figura que se quiere en (sx, sy) de pantalla con escala sk bajo la cámara `ref`. */
const world = (ref: CameraKey, sx: number, sy: number, sk: number) => ({
  x: (sx - VIEW.width / 2) / ref.zoom + ref.x,
  y: (sy - VIEW.height / 2) / ref.zoom + ref.y,
  k: sk / ref.zoom,
});

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters';
const PR = 'assets/props/hist-010';
const JOSE_S1: SpriteSet = { dir: `${CH}/jose/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 250, y: 764 }, frames: ['trabaja', 'detiene', 'dolido', 'dolido-blink'] };
const JOSE_S2: SpriteSet = { dir: `${CH}/jose/s2`, prefix: 's2', size: { width: 512, height: 768 }, anchor: { x: 251, y: 760 }, frames: ['frente', 'barba', 'decide', 'decide-blink'] };
const JOSED_S3: SpriteSet = { dir: `${CH}/jose/dormido/s3`, prefix: 's3', size: { width: 627, height: 627 }, anchor: { x: 314, y: 543 }, frames: ['dormido', 'abre', 'incorpora', 'sentado'] };
const LAMP: SpriteSet = { dir: 'assets/props/hist-004/oil-lamp', prefix: 'oil-lamp', size: { width: 1254, height: 1254 }, anchor: { x: 612, y: 879 }, frames: ['base', 'flame'] };

/**
 * MANO-S1 (pone a María) y MANO-S3 (pone a José). Plan, «Piezas que necesitan un ajuste en código»:
 * - el ancla es la línea de apoyo de la figura (S1 y = 638, S3 y = 657), no la del set (que es la de la mano en `sostiene`);
 * - `baja` lleva el ancla 14 px (S1) y 22 px (S3) más abajo: la figura sube y queda 6 px sobre la mesa, sin hundirse;
 * - `sale` se recorta arriba (S1 y = 225, S3 y = 234) para quitar el fantasma de la mano;
 * - la mano es `suelta` recortado abajo en esa misma línea: sube y sale de cuadro aparte.
 * Los `*.set.json` no se tocan.
 */
const MANO_SIZE: Size = { width: 512, height: 768 };
const mano = (set: 'mano-s1' | 'mano-s3', ax: number, ay: number, bajaShift: number, cut: number) => {
  const src = (name: string) => `${PR}/${set}/${set}-${name}.png`;
  const a = { x: ax, y: ay };
  return {
    sostiene: { sostiene: { src: src('sostiene'), anchor: a, size: MANO_SIZE } },
    figure: {
      baja: { src: src('baja'), anchor: { x: ax, y: ay + bajaShift }, size: MANO_SIZE },
      suelta: { src: src('suelta'), anchor: a, size: MANO_SIZE },
      sale: { src: src('sale'), anchor: a, size: MANO_SIZE, clip: { top: cut } },
    } satisfies Record<string, FigureArt>,
    hand: { hand: { src: src('suelta'), anchor: a, size: MANO_SIZE, clip: { bottom: cut } } },
  };
};
const MANO_S1 = mano('mano-s1', 236, 638, 14, 225);
const MANO_S3 = mano('mano-s3', 253, 657, 22, 234);
/** Base de la figura en `sostiene` respecto de la línea de apoyo (px de celda): 551 → 632 (S1) y 595 → 651 (S3). */
const SLIDE_S1 = 81;
const SLIDE_S3 = 56;

const single = (src: string, size: Size, anchor: { x: number; y: number }): Record<string, FigureArt> => ({ a: { src, size, anchor } });
const JOSE = single(`${CH}/jose/base.png`, { width: 1024, height: 1536 }, { x: 512, y: 1536 });
const MARIA = single(`${CH}/maria/base.png`, { width: 1024, height: 1536 }, { x: 512, y: 1536 });
const JMN = single(`${CH}/jose-maria-nino/base.png`, { width: 1254, height: 1254 }, { x: 627, y: 1254 });
const PUEBLO = single(`${CH}/hist-010/pueblo/base.png`, { width: 1254, height: 1254 }, { x: 627, y: 1254 });
const FIG_SIZE: Size = { width: 439, height: 740 };
const NINO = single(`${PR}/figuras/figuras-nino.png`, FIG_SIZE, { x: 219, y: 724 });
const PASTOR = single(`${PR}/figuras/figuras-pastor.png`, FIG_SIZE, { x: 219, y: 724 });
const CAJA = single(`${PR}/caja.png`, { width: 1254, height: 1254 }, { x: 627, y: 1233 });

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

const WARM = 'rgba(255, 158, 78, 1)';
const FLAME = 'rgba(255, 222, 150, 1)';
const NIGHT = 'rgb(14, 20, 56)';
const DARK = 'rgb(4, 4, 10)';
const nightTint = (o: number): Tint => ({ color: NIGHT, opacity: still(o), blend: 'multiply' });

// ------------------------------------------------------------------ la mesa de hoy (FM, M1 y M2)
// Escala de la mesa: FIG a k 0,42 px de lienzo por px de celda; MANO-S1 a ×1,40 y MANO-S3 a ×1,55 (preproducción §3).
// Las figuras apoyan en y = 1740 del lienzo, delante del establo. La caja va reflejada (José queda a su izquierda)
// con el borde izquierdo en x = 860: así entra en el push-in de M1 y sale de cuadro en el barrido de M2 (`zr` 1,7).
const TABLE_Y = 1740;
const FIG_K = 0.42;
const K_S1 = FIG_K * 1.4;
const K_S3 = FIG_K * 1.55;
const X = { pastor: 260, nino: 430, maria: 590, jose: 740 };
const BOX = { x: 1075, y: 1720, k: 0.35 };

const tableFigures = (): FigureLayer[] => [
  fig(PASTOR, [[0, 'a']], { x: still(X.pastor), y: still(TABLE_Y), k: still(FIG_K), space: 'world' }),
  fig(NINO, [[0, 'a']], { x: still(X.nino), y: still(TABLE_Y), k: still(FIG_K), space: 'world' }),
];
const box = (opacity?: Keys): FigureLayer => fig(CAJA, [[0, 'a']], { ...at(BOX), flip: true, opacity });

/** La mano pone una figura: entra desde arriba, se desliza, la apoya, la suelta y sale hacia arriba (cuadros relativos al plano). */
const placeFigure = (
  m: typeof MANO_S1,
  x: number,
  k: number,
  slide: number,
  t: { enter: number; land: number; slideFrom: number; baja: number; suelta: number; sale: number },
): FigureLayer[] => [
  fig(m.sostiene, [[-30, ''], [t.enter, 'sostiene'], [t.baja, '']], {
    x: still(x),
    // Baja deslizándose hasta la base de `baja` antes del cambio, para que el gesto se lea continuo.
    y: [[t.enter, -400], [t.land, TABLE_Y], ...(t.slideFrom > t.land ? ([[t.slideFrom, TABLE_Y]] as Keys) : []), [t.baja - 1, TABLE_Y + slide * k]],
    k: still(k),
    space: 'world',
    ease: true,
  }),
  fig(m.figure, [[-30, ''], [t.baja, 'baja'], [t.suelta, 'suelta'], [t.sale, 'sale']], { x: still(x), y: still(TABLE_Y), k: still(k), space: 'world' }),
  fig(m.hand, [[-30, ''], [t.sale, 'hand']], {
    x: still(x),
    y: [[t.sale, TABLE_Y], [t.sale + 12, TABLE_Y - 1500]],
    k: still(k),
    space: 'world',
    ease: true,
    // Fundido temprano: el recorte deja la punta de los dedos plana; se va antes de que se lea.
    opacity: [[t.sale + 2, 1], [t.sale + 8, 0]],
  }),
];

// ------------------------------------------------------------------ el taller (F1)
// José detrás del banco: el cepillo de su sprite (y = 640 de celda) cae sobre la tabla del banco (y ≈ 1527 del lienzo).
// La cabeza queda en (650, 750) de pantalla al abrir P2, el mismo punto que la cabeza de la figura de la caja al final de M1.
const JOSE_TALLER = { x: 743, y: 1700, k: 1.395 };
/** María en el vano de la puerta (x 1057–1485), entre `l0` y `l1`; el banco tapa la cintura. Reflejada: mira a la izquierda. */
const MARIA_PUERTA = { x: 1240, y: 1600, k: 0.6 };

// ------------------------------------------------------------------ la casa (F2)
const P4B_REF = H(0, 720, 1280, 1.0);
const JOSE_CASA = world(P4B_REF, 380, 1990, 1.65);
/** Lámpara de HIST-004 sobre la mesa, a la derecha de José. */
const LAMP_AT = { x: 1000, y: 1430, k: 0.3 };
/** José dormido con su propia estera bajo la ventana, a la izquierda de la mesa (encuadre cerrado, opción A del plan). */
const JOSED_AT = { x: 330, y: 1545, k: 0.95 };

const flameKeys = (seed: string, base: number, amp: number, outFrom: number, outTo: number): Keys => [
  ...flicker(seed, 0, outFrom, base, amp, 3),
  [outTo, 0],
];

/** Cámara del sueño y del despertar: encuadre cerrado arriba a la izquierda; el borde inferior queda en y ≤ 1560 (sin la estera pintada). */
const P5_END = H(0, 455, 840, 1.8);

export const shots: LayeredShot[] = [
  // M1 · gancho (0–183): la mesa con el pesebre; la mano pone a María; push-in a la caja. Match cut en 184.
  {
    id: 'hook',
    from: 0,
    to: 184,
    bg: { src: FM.src, size: FM.size, camera: [N(0, 720, 1280, 1.0), N(104, 720, 1280, 1.0), N(178, 926, 1583, 1.4)] },
    layers: [
      box(),
      ...tableFigures(),
      ...placeFigure(MANO_S1, X.maria, K_S1, SLIDE_S1, { enter: 26, land: 40, slideFrom: 44, baja: 50, suelta: 58, sale: 68 }),
    ],
  },

  // P2 · puente (184–283): José trabaja detrás del banco; push-in con deriva para que se note el parallax.
  {
    id: 'bridge',
    from: 184,
    to: 284,
    bg: { ...F1, camera: [T(0, 656, 1080, 1.0), T(32, 668, 1080, 1.03), T(36, 670, 1080, 1.045), T(99, 696, 1080, 1.1)] },
    layers: [fig(spriteArts(JOSE_S1), [[0, 'trabaja']], { ...at(JOSE_TALLER), breathe: true })],
  },

  // P3a · María en la puerta (284–339): paneo hacia la puerta; José sigue trabajando a la izquierda.
  {
    id: 'betrothed',
    from: 284,
    to: 340,
    // Paneo +240 (no +300): el banco (p 1,3) no deja ver su borde (plan, «Desvíos»).
    bg: { ...F1, camera: [T(0, 760, 1080, 1.0), T(36, 1000, 1000, 1.2)] },
    layers: [
      fig(MARIA, [[0, 'a']], { ...at(MARIA_PUERTA), flip: true, between: true, breathe: true }),
      fig(spriteArts(JOSE_S1), [[0, 'trabaja']], { ...at(JOSE_TALLER), breathe: true }),
    ],
  },

  // P3b · la noticia (340–457): trabaja → detiene («antes») → dolido («hijo») → parpadeo.
  {
    id: 'news',
    from: 340,
    to: 458,
    bg: { ...F1, camera: [T(0, 758, 982, 1.1), T(64, 758, 982, 1.1), T(117, 758, 982, 1.14)] },
    layers: [
      fig(spriteArts(JOSE_S1), [[0, 'trabaja'], [12, 'detiene'], [64, 'dolido'], [84, 'dolido-blink'], [87, 'dolido']], { ...at(JOSE_TALLER), breathe: true }),
    ],
  },

  // P4a · el pueblo (458–537): la calle sola, de noche; el grupo a la izquierda, mirando de reojo a la derecha.
  {
    id: 'town',
    from: 458,
    to: 538,
    bg: {
      src: `${F1_DIR}/nazaret-taller-jose-l0.png`,
      size: F1_SIZE,
      camera: [T(0, 710, 1080, 1.0), T(61, 868, 1080, 1.0), T(65, 875, 1075, 1.03), T(79, 910, 1075, 1.03)],
      dim: still(0.25),
    },
    layers: [fig(PUEBLO, [[0, 'a']], { x: [[0, 540], [79, 470]], y: still(1990), k: [[0, 0.85], [79, 0.87]], grade: still(0.2), breathe: true })],
    tints: [nightTint(0.55)],
  },

  // P4b · la decisión (538–769): José junto a la mesa y la lámpara; fundido motivado por la lámpara (750–769).
  {
    id: 'decision',
    from: 538,
    to: 770,
    bg: { src: F2.src, size: F2.size, camera: [P4B_REF, H(180, 720, 1340, 1.1), H(185, 720, 1345, 1.115), H(212, 720, 1350, 1.12)] },
    layers: [
      fig(spriteArts(JOSE_S2), [[0, 'frente'], [68, 'barba'], [134, 'decide'], [162, 'decide-blink'], [165, 'decide']], { ...at(JOSE_CASA), breathe: true }),
      fig(spriteArts(LAMP), [[0, 'base']], { ...at(LAMP_AT) }),
      fig(spriteArts(LAMP), [[0, 'flame']], { ...at(LAMP_AT), opacity: flameKeys('p4b-flame', 0.9, 0.1, 210, 224) }),
    ],
    tints: [nightTint(0.45), { color: DARK, opacity: [[212, 0], [231, 0.85]] }],
    lights: [
      { x: 830, y: 950, radius: 560, color: WARM, opacity: flameKeys('p4b-light', 0.34, 0.05, 210, 226) },
      { x: 840, y: 945, radius: 110, color: FLAME, opacity: [[0, 0.6], [210, 0.6], [224, 0]] },
    ],
  },

  // P5 · el sueño (770–964): José dormido; la luz entra por la ventana («sueños»), se condensa («ángel»), late («María»).
  // El ángel es solo luz: sin figura, sin alas ni halo.
  {
    id: 'dream',
    from: 770,
    to: 965,
    bg: {
      src: F2.src,
      size: F2.size,
      camera: [H(0, 439, 780, 1.64), H(58, 445, 790, 1.7), H(90, 470, 722, 1.74), H(110, 470, 722, 1.75), H(130, 455, 830, 1.77), { ...P5_END, frame: 177 }],
    },
    layers: [fig(spriteArts(JOSED_S3), [[0, 'dormido']], { ...at(JOSED_AT), breathe: true })],
    // Entra desde la penumbra del fundido de la lámpara (no desde negro).
    tints: [nightTint(0.6), { color: DARK, opacity: [[0, 0.85], [14, 0]] }],
    shaft: [[27, 0], [50, 0.28], [177, 0.3]],
    lights: [
      { x: 600, y: 960, radius: [[27, 300], [50, 620]], color: 'rgba(255, 236, 200, 1)', opacity: [[27, 0], [50, 0.42], [177, 0.5]] },
      { x: 600, y: 930, radius: 640, color: 'rgba(255, 200, 120, 1)', opacity: [[58, 0], [80, 0.32], [136, 0.32], [140, 0.5], [152, 0.32]] },
      { x: 600, y: 930, radius: [[58, 120], [80, 300]], color: 'rgba(255, 246, 225, 1)', opacity: [[58, 0], [76, 0.8], [136, 0.8], [140, 0.98], [152, 0.8]] },
    ],
  },

  // P6a · despierta (965–1062): mismo encuadre, de mañana; abre («despertó») → incorpora («e hizo») → sentado («ángel»).
  {
    id: 'wake',
    from: 965,
    to: 1063,
    bg: { src: F2.src, size: F2.size, camera: [{ ...P5_END, frame: 0 }, { ...P5_END, frame: 51 }, { ...P5_END, frame: 65, y: 800 }] },
    layers: [fig(spriteArts(JOSED_S3), [[0, 'dormido'], [5, 'abre'], [27, 'incorpora'], [51, 'sentado']], { ...at(JOSED_AT), breathe: true })],
    tints: [nightTint(0.22), { color: 'rgb(255, 190, 120)', opacity: still(0.16), blend: 'screen' }],
    lights: [{ x: 600, y: 960, radius: 720, color: 'rgba(255, 214, 160, 1)', opacity: still(0.42) }],
  },

  // P6b · la recibe (1063–1143): José y María enfrentados (sin JM: sin la mano en el hombro). María reflejada: mira a la izquierda.
  {
    id: 'receives',
    from: 1063,
    to: 1144,
    bg: { src: F2.src, size: F2.size, camera: [H(0, 720, 1280, 1.08), H(39, 720, 1280, 1.035), H(43, 720, 1280, 1.04), H(80, 720, 1280, 1.0)] },
    layers: [
      fig(JOSE, [[0, 'a']], { x: still(270), y: still(1990), k: [[0, 0.83], [80, 0.8]], breathe: true }),
      fig(MARIA, [[0, 'a']], { x: still(830), y: still(1990), k: [[0, 0.83], [80, 0.8]], flip: true, breathe: true }),
    ],
    tints: [{ color: 'rgb(255, 196, 130)', opacity: still(0.14), blend: 'screen' }],
    lights: [{ x: 450, y: 800, radius: 520, color: 'rgba(255, 230, 190, 1)', opacity: still(0.32) }],
  },

  // P6c · le puso por nombre Jesús (1144–1247): JMN reflejado (José a la izquierda y María a la derecha, como en P6b).
  // El niño termina en (≈ 360, 1380) de pantalla: el mismo punto donde entra el niño de la mesa en M2 (disolvencia).
  {
    id: 'name',
    from: 1144,
    to: 1248,
    bg: { src: F2.src, size: F2.size, camera: [H(0, 720, 1280, 1.0), H(93, 720, 1300, 1.08)] },
    layers: [fig(JMN, [[0, 'a']], { x: still(600), y: still(1980), k: [[0, 0.94], [93, 1.0]], flip: true, breathe: true })],
    tints: [{ color: 'rgb(255, 190, 120)', opacity: still(0.16), blend: 'screen' }],
    lights: [{ x: 420, y: 1250, radius: 720, color: WARM, opacity: [[0, 0.2], [70, 0.22], [80, 0.4]] }],
  },

  // M2 · remate y bucle (1248–1415): la caja con José; barrido a la izquierda (la caja sale y deja de dibujarse);
  // la mano pone a José junto a María; pull-out leve. Sigue bajo el sting (1386–1415): sin negro.
  {
    id: 'closing',
    from: 1248,
    to: 1416,
    crossfadeIn: 10,
    bg: { src: FM.src, size: FM.size, camera: [N(0, 626, 1113, 1.15), N(17, 626, 1113, 1.15), N(34, 424, 1450, 1.7), N(42, 424, 1450, 1.7), N(137, 450, 1450, 1.6)] },
    layers: [
      box([[34, 1], [35, 0]]),
      ...tableFigures(),
      fig(MANO_S1.figure, [[0, 'sale']], { x: still(X.maria), y: still(TABLE_Y), k: still(K_S1), space: 'world' }),
      ...placeFigure(MANO_S3, X.jose, K_S3, SLIDE_S3, { enter: 22, land: 36, slideFrom: 36, baja: 42, suelta: 54, sale: 72 }),
    ],
  },
];

