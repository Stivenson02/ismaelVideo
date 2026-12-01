import { cameraAt, clampToCover, coverZoom, type CameraKey, type Size } from '../../stage/camera';
import { planeCamera, type FigureArt, type FigureLayer, type Keys, type LayeredShot } from '../../stage/layered';
import { flicker, spriteArts, type SpriteSet } from '../../stage/sprites';
import { AVARO } from './avaro';

// Planos visuales de HIST-011 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/11-ebenezer-preproduccion.md §7) y el plan (docs/plans/HIST-011-plan.md).
// Todos los `frame` internos son relativos al inicio del plano.
// Fondos con capas (`*.layers.json`) y parallax; `zr` = zoom relativo a la cobertura (`zoom = zr · cover`).
// Figuras: x/y = ancla del set (centro inferior de la figura); k = px de pantalla por px del PNG.
// Con `space: 'world'`, x/y/k van en px del lienzo y la figura sigue a la cámara (paneos, push-in y sacudida).
// Los medios cuerpos llevan el ancla 40–90 px por debajo del borde inferior para no mostrar el corte.
// La galería del celular y la sombra de la piedra se dibujan con `underlay` en Composition.tsx.

export const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos (capas y tamaños de los *.layers.json)
const BG = 'assets/backgrounds';
const layer = (set: string, n: number) => `${BG}/${set}/${set}-l${n}.png`;
const F1 = { set: 'hist-011-avaro', size: { width: 1584, height: 2240 } };
const F2 = { set: 'hist-011-mizpa', size: { width: 1840, height: 2300 } };
const F3 = { set: 'hist-011-campo-piedra', size: { width: 1500, height: 2250 } };
export const F4 = { set: 'hist-011-mesa-hoy', size: { width: 1224, height: 2176 } };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const C1 = cam(F1.size);
const C2 = cam(F2.size);
const C3 = cam(F3.size);
const C4 = cam(F4.size);

/**
 * Coloca una figura en el lienzo a partir de dónde se quiere en pantalla con una cámara de referencia
 * (sx, sy: ancla en pantalla; sk: px de pantalla por px del PNG). Devuelve x, y y k en px del lienzo.
 */
const world = (ref: CameraKey, sx: number, sy: number, sk: number) => ({
  x: (sx - VIEW.width / 2) / ref.zoom + ref.x,
  y: (sy - VIEW.height / 2) / ref.zoom + ref.y,
  k: sk / ref.zoom,
});

/**
 * Profundidad emulada (plan, «Profundidad de figuras»): una figura que vive en una capa de profundidad `depth`
 * se pasa a pantalla con `planeCamera()` cuadro a cuadro (muestras cada 3 cuadros), con la misma cámara del plano.
 * (wx, wy, wk): ancla y escala en px del lienzo de esa capa. `mod` suma desplazamiento y escala propios.
 */
const onPlane = (
  keys: CameraKey[],
  size: Size,
  depth: number,
  p: { x: number; y: number; k: number },
  to: number,
  mod: (f: number) => { dy?: number; dk?: number } = () => ({}),
) => {
  const x: Keys = [];
  const y: Keys = [];
  const k: Keys = [];
  for (let f = 0; f <= to + 2; f += 3) {
    const c = planeCamera(clampToCover(cameraAt(f, keys), size, VIEW), depth, size, VIEW);
    const m = mod(f);
    const kk = p.k * (m.dk ?? 1);
    x.push([f, (p.x - c.x) * c.zoom + VIEW.width / 2]);
    y.push([f, (p.y + (m.dy ?? 0) - c.y) * c.zoom + VIEW.height / 2]);
    k.push([f, kk * c.zoom]);
  }
  return { x, y, k };
};

/** Pantalla a partir del lienzo con la cámara de un cuadro (para `underlay`). */
export const toScreen = (c: { x: number; y: number; zoom: number }, wx: number, wy: number) => ({
  x: (wx - c.x) * c.zoom + VIEW.width / 2,
  y: (wy - c.y) * c.zoom + VIEW.height / 2,
});

// ------------------------------------------------------------------ sets (copiados de los *.set.json)
const CH = 'assets/characters/hist-011';
const PR = 'assets/props/hist-011';
const CELL = { width: 512, height: 768 };
const SAM_S1: SpriteSet = { dir: `${CH}/samuel/s1`, prefix: 's1', size: CELL, anchor: { x: 257, y: 747 }, frames: ['ora', 'alza', 'clama', 'parpadeo'] };
const SAM_S2: SpriteSet = { dir: `${CH}/samuel/s2`, prefix: 's2', size: CELL, anchor: { x: 261, y: 757 }, frames: ['empuja', 'endereza', 'apoya', 'cielo'] };
const PUEC_S1: SpriteSet = { dir: `${CH}/pueblo-cerca/s1`, prefix: 's1', size: CELL, anchor: { x: 256, y: 758 }, frames: ['cabizbajos', 'levantan', 'miedo', 'asombro'] };
/** MAN-S1: la pantalla del celular está recortada (hueco x 135–378, y 105–592 de la celda): la galería va detrás. */
export const MAN_S1: SpriteSet = { dir: `${PR}/manos-celular`, prefix: 'manos-celular', size: CELL, anchor: { x: 256, y: 768 }, frames: ['sostiene', 'toca', 'desliza', 'suelta'] };
/** MAN-S2: el ancla del código es la base de la piedra en `piedra` (222, 706), no la del set (296, 565). */
const MAN_S2: SpriteSet = { dir: `${PR}/mano-piedra`, prefix: 'mano-piedra', size: CELL, anchor: { x: 222, y: 706 }, frames: ['trae', 'apoya', 'suelta', 'piedra'] };
/** CANT (1 S 7:6): la manga entra por el borde izquierdo de la celda (x 0), así que la celda se pega al borde del cuadro. */
const CANT: SpriteSet = { dir: `${PR}/cantaro`, prefix: 'cantaro', size: CELL, anchor: { x: 209, y: 678 }, frames: ['recto', 'inclina', 'chorro', 'gotas'] };

const single = (src: string, size: Size, anchor: { x: number; y: number }): Record<string, FigureArt> => ({ a: { src, size, anchor } });
const LLAMA = single(`${PR}/llama.png`, { width: 1024, height: 1536 }, { x: 510, y: 1373 });
export const PIEDRA = { src: `${PR}/piedra.png`, size: { width: 1024, height: 1536 }, anchor: { x: 500, y: 1480 } };
const PIE = single(PIEDRA.src, PIEDRA.size, PIEDRA.anchor);
const PUEL = single(`${CH}/pueblo-lejos/multitud.png`, { width: 1254, height: 1254 }, { x: 627, y: 1004 });
const FIL = single(`${PR}/filisteos.png`, { width: 1254, height: 1254 }, { x: 627, y: 702 });

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

// ------------------------------------------------------------------ E1 · el avaro y la vela
/** Borde superior del escritorio en F1 `l1` (medido en el alfa: y ≈ 1700; 1363 es la punta de la mecha). */
const DESK_Y = 1700;
/** Alto del avaro en px del lienzo (de la cabeza al borde inferior del bbox): k sale de aquí, sea cual sea la versión. */
const AV_HEIGHT = 1290;
const AV_K = AV_HEIGHT / AVARO.figureHeight;
const AV_AT = { x: 900, y: DESK_Y + (AVARO.anchor.y - AVARO.deskRow) * AV_K, k: AV_K };
/** Mecha de la vela en F1 `l1` (≈ (1407, 1372)); la base de la llama la tapa un poco. */
export const WICK = { x: 1407, y: 1382 };
const E1_CAM = [C1(0, 954, 1120, 1.0), C1(150, 980, 1100, 1.12)];

// ------------------------------------------------------------------ E2 / E6 · el campo de la piedra
const E2_CAM = [C3(0, 750, 1125, 1.0), C3(136, 750, 1180, 1.08)];
/** PIE de pie en el centro, un poco por debajo de la mitad (~600 px de alto en el primer cuadro). */
export const PIE_AT = world(E2_CAM[0], 540, 1200, 0.4175);
const E6_CAM = [C3(0, 633, 1125, 1.0), C3(149, 900, 1150, 1.075), C3(234, 900, 1160, 1.1)];

// ------------------------------------------------------------------ Mizpa
const F2_PLANES = [
  { src: layer(F2.set, 0), depth: 0.1 },
  { src: layer(F2.set, 1), depth: 0.3 },
  { src: layer(F2.set, 2), depth: 1 },
];
const E3A_CAM = [C2(0, 1190, 1150, 1.02), C2(55, 1190, 1150, 1.05), C2(75, 1190, 1190, 1.06), C2(140, 1190, 1190, 1.08)];
const E3C_CAM = [C2(0, 1190, 1150, 1.0), C2(36, 1190, 1150, 1.04)];
const E4A_CAM = [C2(0, 1190, 1150, 1.0), C2(59, 647, 1150, 1.0)];
/**
 * FIL en el valle de la izquierda, sobre `l1` (p 0,3) y detrás del terreno cercano (`l2`), que le tapa el borde inferior:
 * base del polvo en (790, 1258) del lienzo, que cae en y ≈ 1050 de pantalla al final del paneo.
 */
const FIL_AT = { x: 790, y: 1258, k: 0.9 };
const E4B_CAM = [C2(0, 1190, 1150, 1.0), C2(21, 1190, 1150, 1.0), C2(35, 1250, 1200, 1.1)];
const SKY = 1060;
const E5_CAM = (shake: boolean) =>
  shake
    ? [C2(0, 1190, SKY, 1.1), C2(57, 1190, SKY, 1.1), C2(58, 1196.5, SKY - 6.5, 1.1), C2(60, 1183.5, SKY + 6.5, 1.1), C2(62, 1195, SKY - 5, 1.1), C2(64, 1186, SKY + 4, 1.1), C2(66, 1190, SKY, 1.1)]
    : [C2(0, 1190, SKY, 1.1)];
const E5C_CAM = [C2(0, 647, 1150, 1.0), C2(75, 660, 1150, 1.03)];

// ------------------------------------------------------------------ hoy
const E7_CAM = [C4(0, 602, 1080, 1.04), C4(101, 622, 1096, 1.04)];
export const E8_CAM = [C4(0, 612, 1088, 1.0), C4(143, 657, 1169, 1.08)];
/** MAN-S1 en pantalla (E7): centrado, con las mangas cortadas por el borde inferior. */
export const MAN_S1_AT = { x: 540, y: 2000, k: 2.1 };
/** Hueco libre a la derecha del celular en F4 (x ≈ 760–1100, y ≈ 1500–1750): ahí queda la piedra pequeña. */
const STONE_AT = { x: 880, y: 1700, k: 1.36 };

// ------------------------------------------------------------------ E3b · el agua
/**
 * CANT en pantalla: celda pegada al borde izquierdo (la manga sale de cuadro) y el cántaro debajo del subtítulo
 * (banda alta, hasta y ≈ 430); el chorro y su salpicadura bajan hasta y ≈ 1860.
 */
const CANT_K = 2.05;
const CANT_AT = { x: 209 * CANT_K - 12, y: 1700 };
/** Push-in leve del 4 % en los 24 cuadros, desde el ancla (abajo): el cántaro crece hacia arriba y a la derecha. */
const cantPos = { x: still(CANT_AT.x), y: still(CANT_AT.y), k: [[0, CANT_K], [24, CANT_K * 1.04]] as Keys };

export const shots: LayeredShot[] = [
  // E1 · gancho (0–163): el avaro cuenta monedas a la luz de la vela; push-in hacia su cara; la vela se apaga 146–152.
  {
    id: 'hook',
    from: 0,
    to: 164,
    bg: { planes: [{ src: layer(F1.set, 0), depth: 0.6 }, { src: layer(F1.set, 1), depth: 1 }], size: F1.size, camera: E1_CAM },
    layers: [
      // Sentado detrás del escritorio: se dibuja entre la pared (l0) y el escritorio (l1), que le tapa la cintura.
      fig(spriteArts(AVARO), [[0, 'cuenta'], [52, 'mira'], [64, 'levanta'], [112, 'parpadeo'], [115, 'levanta']], { ...at(AV_AT), between: true, breathe: true }),
      // La llama sobre la mecha: parpadeo ±3 % y se encoge a 0 en 146–152.
      fig(LLAMA, [[0, 'a']], { x: still(WICK.x), y: still(WICK.y), k: [...flicker('llama-e1', 0, 144, 0.095, 0.003), [146, 0.095], [152, 0]], space: 'world' }),
    ],
    lights: [
      { x: 925, y: 1170, radius: 560, color: 'rgba(255, 168, 78, 0.6)', opacity: [...flicker('vela-e1', 0, 144, 0.8, 0.08), [146, 0.8], [152, 0]] },
    ],
    tints: [{ color: '#050302', opacity: [[0, 0], [146, 0], [156, 0.92], [163, 0.95]] }],
  },

  // E2 · puente (164–300): empieza a oscuras; la luz cálida barre desde la izquierda y revela la piedra (Sweep en Composition).
  {
    id: 'bridge',
    from: 164,
    to: 301,
    bg: { planes: [{ src: layer(F3.set, 0), depth: 0.3 }, { src: layer(F3.set, 1), depth: 1 }], size: F3.size, camera: E2_CAM },
    layers: [fig(PIE, [[0, 'a']], at(PIE_AT))],
  },

  // E3a · conflicto (301–440): Mizpa; la multitud detrás (p 0,7 emulada), Samuel `ora` y el grupo cabizbajo delante a la derecha.
  {
    id: 'conflict',
    from: 301,
    to: 441,
    bg: { planes: F2_PLANES, size: F2.size, camera: E3A_CAM },
    layers: [
      fig(PUEL, [[0, 'a']], { ...onPlane(E3A_CAM, F2.size, 0.7, (() => {
        const c = planeCamera(clampToCover(E3A_CAM[0], F2.size, VIEW), 0.7, F2.size, VIEW);
        return { x: (330 - 540) / c.zoom + c.x, y: (1075 - 960) / c.zoom + c.y, k: 0.4 / c.zoom };
      })(), 140), between: true, breathe: true }),
      fig(spriteArts(SAM_S1), [[0, 'ora']], { ...at(world(E3A_CAM[0], 330, 1990, 1.7)), breathe: true }),
      fig(spriteArts(PUEC_S1), [[0, 'cabizbajos']], { ...at(world(E3A_CAM[0], 900, 2090, 1.6)), breathe: true }),
    ],
  },

  // E3b · inserto, el agua (441–464): CANT sobre Mizpa (F2) muy desenfocada y oscurecida, con luz cálida;
  // `recto` 441 · `inclina` 447 · `chorro` 453 · `gotas` 461 (hoja §7). Corte por acción en 465.
  {
    id: 'water',
    from: 441,
    to: 465,
    bg: { planes: F2_PLANES, size: F2.size, camera: E3C_CAM, blur: still(22), dim: still(0.5) },
    layers: [
      fig(spriteArts(CANT), [[0, 'recto'], [6, 'inclina'], [12, 'chorro'], [20, 'gotas']], cantPos),
      // Solo el último paso se funde: el chorro se apaga en 4 cuadros sobre `gotas`. Los otros dos van al corte
      // (un fundido ahí duplicaba el cántaro y las manos, que no se registraron entre celdas).
      fig(spriteArts(CANT), [[0, ''], [20, 'chorro']], { ...cantPos, opacity: [[20, 1], [24, 0]] }),
    ],
    // Luz cálida suave detrás del cántaro (encima de todo, en `screen`: sin teñir el agua de otro color).
    lights: [{ x: 460, y: 950, radius: 700, color: 'rgba(255, 186, 110, 0.45)', opacity: still(0.35) }],
  },

  // E3c · levantan el rostro (465–500): el grupo en primer plano; `levantan` antes de «corazón».
  {
    id: 'faces',
    from: 465,
    to: 501,
    bg: { planes: F2_PLANES, size: F2.size, camera: E3C_CAM },
    layers: [fig(spriteArts(PUEC_S1), [[0, 'cabizbajos'], [5, 'levantan']], { ...at(world(E3C_CAM[0], 600, 2010, 2.0)), breathe: true })],
  },

  // E4a · giro 1 (501–604): paneo hacia el horizonte de la izquierda; el polvo de los filisteos aparece y avanza un poco.
  {
    id: 'threat',
    from: 501,
    to: 605,
    bg: { planes: F2_PLANES, size: F2.size, camera: E4A_CAM },
    layers: [
      fig(FIL, [[0, 'a']], {
        ...onPlane(E4A_CAM, F2.size, 0.3, FIL_AT, 104, (f) => ({ dy: f < 48 ? 0 : (6 * (f - 48)) / 56, dk: f < 48 ? 1 : 1 + (0.04 * (f - 48)) / 56 })),
        between: true,
        opacity: [[10, 0], [50, 1]],
      }),
    ],
  },

  // E4b · miedo (605–659): el grupo en primer plano, fondo desenfocado; push-in rápido a la mujer del centro (626–640).
  {
    id: 'fear',
    from: 605,
    to: 660,
    bg: { planes: F2_PLANES, size: F2.size, camera: E4B_CAM, blur: still(8) },
    layers: [fig(spriteArts(PUEC_S1), [[0, 'levantan'], [21, 'miedo']], { ...at(world(E4B_CAM[0], 640, 2000, 2.0)), breathe: true })],
  },

  // E5a · Samuel clama (660–729): desde abajo, el cielo se oscurece; un solo relámpago en «tronó» (718) con sacudida.
  {
    id: 'cry',
    from: 660,
    to: 730,
    bg: { planes: F2_PLANES.slice(0, 2), size: F2.size, camera: E5_CAM(true), dim: [[10, 0], [56, 0.45]] },
    layers: [
      fig(spriteArts(SAM_S1), [[0, 'ora'], [10, 'alza'], [18, 'clama'], [40, 'parpadeo'], [43, 'clama']], { ...at(world(E5_CAM(false)[0], 540, 2000, 2.0)), breathe: true }),
    ],
    // El destello: blanco al 85 % en 2 cuadros (718–720) y baja hasta 0,3 en el corte; la cola sigue en E5b.
    tints: [{ color: '#ffffff', blend: 'screen', opacity: [[57, 0], [58, 0.45], [60, 0.85], [69, 0.3]] }],
  },

  // E5b · asombro (730–775): el grupo mira arriba; cielo oscuro; termina la cola del destello (730–736).
  {
    id: 'awe',
    from: 730,
    to: 776,
    bg: { planes: F2_PLANES.slice(0, 2), size: F2.size, camera: E5_CAM(false), dim: still(0.45) },
    layers: [fig(spriteArts(PUEC_S1), [[0, 'asombro']], { ...at(world(E5_CAM(false)[0], 600, 2000, 2.0)), breathe: true })],
    tints: [{ color: '#ffffff', blend: 'screen', opacity: [[0, 0.3], [6, 0]] }],
  },

  // E5c · el enemigo vencido (776–850): el polvo se dispersa (791–830) y el cielo recupera la luz.
  {
    id: 'defeat',
    from: 776,
    to: 851,
    bg: { planes: F2_PLANES, size: F2.size, camera: E5C_CAM, dim: [[0, 0.45], [15, 0.45], [69, 0]] },
    // Tres copias con desenfoque 0, 6 y 12 px y opacidades cruzadas: desenfoque progresivo y desaparición.
    layers: (
      [
        [0, [[15, 1], [30, 0]]],
        [6, [[15, 0], [28, 0.9], [44, 0]]],
        [12, [[28, 0], [42, 0.7], [54, 0]]],
      ] as Array<[number, Keys]>
    ).map(([blur, opacity]) =>
      fig(FIL, [[0, 'a']], { ...onPlane(E5C_CAM, F2.size, 0.3, FIL_AT, 75, () => ({ dy: 6, dk: 1.04 })), between: true, opacity, filter: blur ? `blur(${blur}px)` : undefined }),
    ),
  },

  // E6 · revelación (851–1085): Samuel y la piedra al atardecer; push-in y paneo corto; disolvencia a E7.
  {
    id: 'reveal',
    from: 851,
    to: 1086,
    bg: { planes: [{ src: layer(F3.set, 0), depth: 0.3 }, { src: layer(F3.set, 1), depth: 1 }], size: F3.size, camera: E6_CAM },
    layers: [
      fig(PUEL, [[0, 'a']], {
        ...onPlane(E6_CAM, F3.size, 0.7, (() => {
          const c = planeCamera(clampToCover(E6_CAM[0], F3.size, VIEW), 0.7, F3.size, VIEW);
          return { x: (300 - 540) / c.zoom + c.x, y: (1078 - 960) / c.zoom + c.y, k: 0.28 / c.zoom };
        })(), 234),
        filter: 'sepia(0.35) saturate(1.1) brightness(0.92)',
        breathe: true,
      }),
      fig(spriteArts(SAM_S2), [[0, 'empuja'], [43, 'endereza'], [77, 'apoya'], [161, 'cielo']], { ...at(world(E6_CAM[0], 768, 1975, 1.95)), breathe: true }),
    ],
    tints: [{ color: 'rgb(255, 196, 140)', blend: 'multiply', opacity: still(0.3) }],
  },

  // E7 · puente al presente (1086–1186): las manos pasan fotos; la galería va detrás, vista por el hueco de la pantalla.
  {
    id: 'present',
    from: 1086,
    to: 1187,
    crossfadeIn: 10,
    bg: { planes: [{ src: layer(F4.set, 0), depth: 0.4 }], size: F4.size, camera: E7_CAM, blur: still(10) },
    layers: [
      fig(spriteArts(MAN_S1), [[0, 'sostiene'], [14, 'toca'], [18, 'desliza'], [22, 'suelta'], [40, 'sostiene'], [70, 'toca'], [74, 'desliza'], [78, 'suelta']], {
        x: still(MAN_S1_AT.x), y: still(MAN_S1_AT.y), k: still(MAN_S1_AT.k),
      }),
    ],
  },

  // E8 · remate (1187–1364): la galería sobre la pantalla del celular; la mano deja la piedra pequeña a su derecha.
  // Sigue bajo el sting (1335–1364): el símbolo entra sobre el plano, sin negro.
  {
    id: 'closing',
    from: 1187,
    to: 1365,
    bg: { planes: [{ src: layer(F4.set, 0), depth: 0.4 }, { src: layer(F4.set, 1), depth: 1 }], size: F4.size, camera: E8_CAM },
    layers: [
      // Inclinada 14° para que la manga salga por el borde derecho y su corte no se vea (la piedra queda apenas ladeada).
      fig(spriteArts(MAN_S2), [[0, 'trae'], [20, 'apoya'], [32, 'suelta'], [42, 'piedra']], { ...at(STONE_AT), rot: still(14), dissolve: 4 }),
    ],
    // El brillo del celular sube desde «trajo» (1300) y rima con la llama de E1 en el bucle.
    lights: [{ x: 430, y: 1360, radius: 380, color: 'rgba(255, 196, 120, 0.7)', opacity: [[113, 0], [148, 0.35], [178, 0.55]] }],
  },
];
