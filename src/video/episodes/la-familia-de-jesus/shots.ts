import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { FigureArt, FigureLayer, Keys, LayeredShot } from '../../stage/layered';
import { spriteArts, type SpriteSet } from '../../stage/sprites';

// Planos visuales de HIST-009 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/09-la-familia-de-jesus-preproduccion.md §7) y el plan (docs/plans/HIST-009-plan.md).
// Todos los `frame` internos son relativos al inicio del plano.
// Fondos: placas `…-full-reference.png` (FN, ARBOL, FNAC) o capas `l0`/`l1` con parallax (F2, FJ, FC, FA).
// `zr` = zoom relativo a la cobertura (1 = encuadre más abierto posible).
// Figuras: x/y = ancla del set (centro inferior de la figura); k = px de pantalla por px del PNG.
// Con `space: 'world'`, x/y/k van en px del lienzo y la figura sigue a la cámara (tilt y paneo).
// El celular, la foto y la interfaz de recorte de G1 y P7 se dibujan en overlays.tsx (PHONE, abajo).

export const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const BG = 'assets/backgrounds';
const plate = (name: string, size: Size) => ({ src: `${BG}/${name}/${name}-full-reference.png`, size });
const layered = (name: string, size: Size, depths: [number, number]) => ({
  planes: [
    { src: `${BG}/${name}/${name}-l0.png`, depth: depths[0] },
    { src: `${BG}/${name}/${name}-l1.png`, depth: depths[1] },
  ],
  size,
});
const FN = plate('hist-009-sala-navidad', { width: 1224, height: 2176 });
export const ARBOL = plate('hist-009-arbol', { width: 1530, height: 2720 });
const FNAC = plate('hist-009-belen-noche', { width: 1224, height: 2176 });
/** F2 de HIST-004, reutilizado sin tocarlo. */
const F2 = layered('tamar-father-house', { width: 1400, height: 2100 }, [0.5, 1]);
const FJ = layered('hist-009-jerico', { width: 1368, height: 2432 }, [0.3, 1]);
const FC = layered('hist-009-campo-cebada', { width: 1512, height: 2016 }, [0.3, 1]);
const FA = layered('hist-009-azotea', { width: 1224, height: 2176 }, [0.3, 1]);

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const N = cam(FN.size);
const A = cam(ARBOL.size);
const B = cam(FNAC.size);
const H = cam(F2.size);
const J = cam(FJ.size);
const C = cam(FC.size);
const Z = cam(FA.size);

/**
 * Coloca una figura en el lienzo a partir de dónde se quiere en pantalla con una cámara de referencia
 * (sx, sy: ancla en pantalla; sk: px de pantalla por px del PNG). Devuelve x, y y k en px del lienzo.
 */
const world = (ref: CameraKey, sx: number, sy: number, sk: number) => ({
  x: (sx - VIEW.width / 2) / ref.zoom + ref.x,
  y: (sy - VIEW.height / 2) / ref.zoom + ref.y,
  k: sk / ref.zoom,
});

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters/hist-009';
export const MANOS_S1: SpriteSet = { dir: `${CH}/manos/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 256, y: 768 }, frames: ['reposo', 'toca-esquina', 'arrastra', 'pulgar-arriba'] };
const RAHAB_S1: SpriteSet = { dir: `${CH}/rahab/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 260, y: 750 }, frames: ['lejos', 'lejos-blink', 'camara', 'camara-blink'] };
const RUT_S1: SpriteSet = { dir: `${CH}/rut/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 266, y: 736 }, frames: ['espigas', 'sube', 'camara', 'camara-blink'] };
const JM_S1: SpriteSet = { dir: `${CH}/jose-maria/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 256, y: 741 }, frames: ['miran-nino', 'parpadeo', 'se-miran', 'sonrien'] };

const TAMAR_DIR = 'assets/characters/tamar/tamar-portrait';
const TAMAR_SIZE = { width: 1024, height: 1536 };
const TAMAR_ANCHOR = { x: 517, y: 1529 };
const TAMAR: Record<string, FigureArt> = { base: { src: `${TAMAR_DIR}/tamar-portrait-base.png`, size: TAMAR_SIZE, anchor: TAMAR_ANCHOR } };
/** Parche de parpadeo: lienzo completo, solo los ojos opacos; mismo ancla y `k` que la base. */
const TAMAR_BLINK: Record<string, FigureArt> = { blink: { src: `${TAMAR_DIR}/tamar-portrait-blink.png`, size: TAMAR_SIZE, anchor: TAMAR_ANCHOR } };
/** DAVID: base suelta de 1024 × 1536 (pose sostenida); ancla en el centro inferior de su caja (12–993, hasta 1536). */
const DAVID: Record<string, FigureArt> = { a: { src: `${CH}/david/base.png`, size: { width: 1024, height: 1536 }, anchor: { x: 502, y: 1536 } } };

// ------------------------------------------------------------------ celular y foto (G1, P7)
/**
 * Celular en pantalla: MANOS-S1 con su ancla en (x, y) y `k`. El hueco de la pantalla de `s1-reposo` es
 * x 135, y 113, 241 × 452 de la celda; la FOTO (1254 × 1254) ocupa el ancho del hueco, centrada en alto,
 * con bandas oscuras arriba y abajo. El ancla queda 70 px bajo el borde para no mostrar el corte de las mangas.
 * Desvío del plan: `k` 2,0 (no 1,8) para que el corte de las mangas quede fuera de cuadro sin bajar la foto
 * a la franja de subtítulos; la foto mide 482 px de ancho.
 */
export const PHONE = { x: 540, y: 1990, k: 2.0 };
export const PHONE_SCREEN = (() => {
  const left = PHONE.x + (135 - MANOS_S1.anchor.x) * PHONE.k;
  const top = PHONE.y + (113 - MANOS_S1.anchor.y) * PHONE.k;
  const width = 241 * PHONE.k;
  const height = 452 * PHONE.k;
  const photo = width; // la foto es cuadrada
  return { left, top, width, height, photo: { left, top: top + (height - photo) / 2, size: photo } };
})();
export const FOTO = { src: 'assets/props/hist-009/foto-familiar.png', size: 1254, cropX: 980 };
export const ROLLO = { src: 'assets/props/hist-009/rollo.png', size: { width: 1672, height: 941 }, roller: { y: 330, h: 276 } };

// ------------------------------------------------------------------ medallones del árbol
/**
 * Centros y radios en px del lienzo de ARBOL (preproducción §3, comprobados sobre la placa en la ejecución).
 * `order`: orden de encendido de abajo arriba (P2 y P6a); la copa al final.
 */
export type Medallion = { id: string; x: number; y: number; r: number };
export const MEDALLIONS: Medallion[] = [
  { id: 'f7l', x: 210, y: 2182, r: 140 },
  { id: 'f7r', x: 1308, y: 2182, r: 140 },
  { id: 'tamar', x: 400, y: 1904, r: 140 },
  { id: 'f6r', x: 1120, y: 1904, r: 140 },
  { id: 'f5l', x: 200, y: 1634, r: 140 },
  { id: 'f5r', x: 1316, y: 1634, r: 140 },
  { id: 'rut', x: 398, y: 1366, r: 140 },
  { id: 'rahab', x: 1120, y: 1366, r: 140 },
  { id: 'f3l', x: 216, y: 1098, r: 140 },
  { id: 'f3r', x: 1310, y: 1098, r: 140 },
  { id: 'f2l', x: 436, y: 834, r: 136 },
  { id: 'urias', x: 1096, y: 834, r: 136 },
  { id: 'f1l', x: 240, y: 564, r: 140 },
  { id: 'f1r', x: 1282, y: 564, r: 140 },
  { id: 'copa', x: 752, y: 330, r: 255 },
];

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

// Cámaras de los planos del árbol (las usan también las luces, los nombres y el iris de overlays.tsx).
// ARBOL es 9:16: a `zr` 1 no hay holgura; los centros se limitan con clampToCover (desvíos del plan).
export const TREE_CAMERAS: Record<'bridge' | 'conflict' | 'unnamed' | 'written', CameraKey[]> = {
  // P2: fija hasta 196 y push-in 1,00 → 1,04 (196–324).
  bridge: [A(0, 765, 1360, 1.0), A(56, 765, 1360, 1.0), A(184, 765, 1360, 1.04)],
  // P3: push-in 1,04 → 1,25 y tilt 1360 → 1550 (325–395); quieta; push-in rápido a Tamar 416–425 (z 2,0, centrada).
  conflict: [A(0, 765, 1360, 1.04), A(70, 765, 1550, 1.25), A(91, 765, 1550, 1.25), A(100, 400, 1904, 2.0)],
  // P5a: medallón de la mujer de Urías; el clamp lo deja en ~(1052, 850).
  unnamed: [A(0, 1096, 834, 1.6), A(117, 1096, 834, 1.7)],
  // P6a: el encuadre final de P3 hasta 1041; tilt y push-in a la copa 1042–1077 (centro limitado a y 680).
  written: [A(0, 765, 1550, 1.25), A(121, 765, 1550, 1.25), A(157, 752, 680, 2.0)],
};

// Cámaras de referencia para colocar figuras en el lienzo.
const P4B_END = J(118, 798, 1413, 1.24);
const P4C_MID = C(44, 856, 1008, 1.03);
const P5B_END = Z(90, 612, 1176, 1.12);

export const shots: LayeredShot[] = [
  // G1 · gancho (0–139): FN desenfocada detrás del celular; push-in del fondo 1,00 → 1,12 (0–130).
  // Celular, foto e interfaz de recorte en overlays.tsx (no siguen a la cámara). Match cut en 140.
  {
    id: 'hook',
    from: 0,
    to: 140,
    bg: { src: FN.src, size: FN.size, camera: [N(0, 612, 1088, 1.0), N(130, 612, 1088, 1.12)], blur: still(10), dim: still(0.15) },
    layers: [],
  },

  // P2 · puente (140–324): ARBOL completo, descubierto por la máscara del pergamino (overlays.tsx).
  { id: 'bridge', from: 140, to: 325, bg: { src: ARBOL.src, size: ARBOL.size, camera: TREE_CAMERAS.bridge }, layers: [] },

  // P3 · conflicto (325–432): recorrido por la lista; los cuatro medallones en acento; push-in a Tamar e iris 425–433.
  { id: 'conflict', from: 325, to: 433, bg: { src: ARBOL.src, size: ARBOL.size, camera: TREE_CAMERAS.conflict }, layers: [] },

  // P4a · Tamar (433–502): F2 con capas, calentada; `tamar-portrait` a medio cuerpo; parpadeo 470–472.
  {
    id: 'tamar',
    from: 433,
    to: 503,
    bg: { ...F2, camera: [H(0, 700, 1050, 1.0), H(70, 700, 1050, 1.08)] },
    layers: [
      fig(TAMAR, [[0, 'base']], { x: still(560), y: still(1990), k: [[0, 1.2], [70, 1.24]], breathe: true }),
      fig(TAMAR_BLINK, [[0, ''], [37, 'blink'], [40, '']], { x: still(560), y: still(1990), k: [[0, 1.2], [70, 1.24]], breathe: true }),
    ],
    tints: [{ color: '#ffb46a', opacity: still(0.1), blend: 'screen' }],
  },

  // P4b · Rahab (503–621): tilt de la ventana a Rahab (~400 px, 503–545) con `zr` 1,20 y parallax; push-in 1,20 → 1,24.
  {
    id: 'rahab',
    from: 503,
    to: 622,
    bg: { ...FJ, camera: [J(0, 798, 1013, 1.2), J(42, 798, 1413, 1.2), P4B_END] },
    layers: [
      fig(spriteArts(RAHAB_S1), [[0, 'lejos'], [27, 'lejos-blink'], [30, 'lejos'], [76, 'camara'], [101, 'camara-blink'], [104, 'camara']], {
        ...at(world(P4B_END, 540, 1985, 2.2)),
        breathe: true,
      }),
    ],
  },

  // P4c · Rut (622–710): paneo x +0 → +200 con `zr` 1,03 y parallax; `sube` en 646 y `camara` en 656.
  {
    id: 'ruth',
    from: 622,
    to: 711,
    bg: { ...FC, camera: [C(0, 756, 1008, 1.03), C(88, 956, 1008, 1.03)] },
    layers: [
      fig(spriteArts(RUT_S1), [[0, 'espigas'], [24, 'sube'], [34, 'camara'], [68, 'camara-blink'], [71, 'camara']], {
        ...at(world(P4C_MID, 540, 1980, 2.2)),
        breathe: true,
      }),
    ],
  },

  // P5a · el nombre que falta (711–828): el medallón de la mujer de Urías se apaga hasta quedar vacío (overlays.tsx).
  { id: 'unnamed', from: 711, to: 829, bg: { src: ARBOL.src, size: ARBOL.size, camera: TREE_CAMERAS.unnamed }, layers: [] },

  // P5b · David (829–919): FA con capas, sin paneo en X; tilt abajo ~150 px y push-in 1,06 → 1,12.
  // El atardecer se apaga 870–905 (multiply) y la sombra se cierra en «David» (894).
  {
    id: 'david',
    from: 829,
    to: 920,
    bg: { ...FA, camera: [Z(0, 612, 1026, 1.06), Z(51, 612, 1170, 1.093), P5B_END] },
    layers: [fig(DAVID, [[0, 'a']], { ...at(world(P5B_END, 600, 1990, 1.05)), breathe: true })],
    tints: [{ color: '#2a1840', opacity: [[41, 0], [76, 0.45]], blend: 'multiply' }],
    shade: [[55, 0], [65, 0.12], [91, 0.18]],
  },

  // P6a · las escribió (920–1092): ola de luz, nombres con tinta en 1015, tilt y push-in a la copa; iris 1077–1093.
  { id: 'written', from: 920, to: 1093, bg: { src: ARBOL.src, size: ARBOL.size, camera: TREE_CAMERAS.written }, layers: [] },

  // P6b · la familia de Jesús (1093–1186): FNAC; JM-S1 con las caras en el tercio medio; luz cálida que crece.
  {
    id: 'family',
    from: 1093,
    to: 1187,
    bg: { src: FNAC.src, size: FNAC.size, camera: [B(0, 612, 1088, 1.0), B(94, 612, 1088, 1.06)] },
    layers: [
      fig(spriteArts(JM_S1), [[0, 'miran-nino'], [23, 'parpadeo'], [26, 'miran-nino'], [47, 'se-miran'], [65, 'sonrien']], {
        x: still(540), y: still(1990), k: [[0, 2.1], [94, 2.16]], breathe: true,
      }),
    ],
    lights: [
      { x: 250, y: 560, radius: 520, color: 'rgba(255, 190, 110, 0.55)', opacity: [[0, 0.2], [67, 0.75]] },
      { x: 540, y: 1150, radius: 700, color: 'rgba(255, 214, 150, 0.4)', opacity: [[0, 0], [67, 0.6]] },
    ],
  },

  // P7 · remate (1187–1389): FN, el celular con la foto recortada; deshacer 1271–1287 (overlays.tsx).
  // Entra con disolvencia luminosa (1177–1186) y sigue bajo el sting (1360–1389), sin negro.
  {
    id: 'closing',
    from: 1187,
    to: 1390,
    crossfadeIn: 10,
    bg: { src: FN.src, size: FN.size, camera: [N(0, 612, 1088, 1.12), N(153, 612, 1088, 1.04)], blur: still(10), dim: still(0.15) },
    layers: [],
  },
];
