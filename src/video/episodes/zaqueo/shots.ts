import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { FigureArt, FigureLayer, Keys, LayeredShot, PropLayer } from '../../stage/layered';
import { spriteArts, type SpriteSet } from '../../stage/sprites';

// Planos visuales de HIST-008 (animatic). Los tiempos del relato viven en story.ts; la fuente es la hoja
// de animación (docs/episodes/08-zaqueo-preproduccion.md §7) y el plan (docs/plans/HIST-008-plan.md).
// Todos los `frame` internos son relativos al inicio del plano.
// Fondos: placas fijas `…-full-reference.png` (sin parallax en el animatic). `zr` = zoom relativo a la cobertura.
// Figuras: x/y = ancla del set (centro inferior de la figura); k = px de pantalla por px del PNG.
// Con `space: 'world'`, x/y/k van en px del lienzo y la figura sigue a la cámara (paneos y push-in).
// Los medios cuerpos llevan el ancla 40–90 px por debajo del borde inferior para no mostrar el corte.

const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos (un solo plano)
const BG = 'assets/backgrounds';
const plate = (name: string, size: Size) => ({ src: `${BG}/${name}/${name}-full-reference.png`, size });
const FN = plate('hist-008-mesa-navidad', { width: 1440, height: 2560 });
const FJ = plate('hist-008-calle-jerico', { width: 1600, height: 2400 });
const FS = plate('hist-008-sicomoro', { width: 1440, height: 2560 });
const FP = plate('hist-008-desde-el-arbol', { width: 1440, height: 2560 });
const FC = plate('hist-008-casa-zaqueo', { width: 1440, height: 2560 });

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = encuadre más abierto posible). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const N = cam(FN.size);
const J = cam(FJ.size);
const S = cam(FS.size);
const P = cam(FP.size);
const C = cam(FC.size);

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
const CH = 'assets/characters/hist-008';
const ZQ_S1: SpriteSet = { dir: `${CH}/zaqueo/s1`, prefix: 's1', size: { width: 512, height: 768 }, anchor: { x: 256, y: 753 }, frames: ['ansioso', 'parpadeo', 'empina', 'frustrado'] };
const ZQ_S2: SpriteSet = { dir: `${CH}/zaqueo/s2`, prefix: 's2', size: { width: 512, height: 768 }, anchor: { x: 258, y: 734 }, frames: ['cuelga', 'rodilla', 'impulsa', 'sentado'] };
const ZQ_S3: SpriteSet = { dir: `${CH}/zaqueo/s3`, prefix: 's3', size: { width: 512, height: 768 }, anchor: { x: 256, y: 740 }, frames: ['mira', 'sorpresa', 'yo', 'alegria'] };
const ZQ_S4: SpriteSet = { dir: `${CH}/zaqueo/s4`, prefix: 's4', size: { width: 512, height: 768 }, anchor: { x: 261, y: 766 }, frames: ['pecho', 'parpadeo', 'abre', 'da'] };
const JE_S1: SpriteSet = { dir: `${CH}/jesus/s1`, prefix: 's1', size: { width: 418, height: 627 }, anchor: { x: 208, y: 568 }, frames: ['camina', 'levanta', 'mira', 'parpadeo', 'llama', 'sostiene'] };
const MUL_S1: SpriteSet = { dir: `${CH}/multitud/s1`, prefix: 's1', size: { width: 627, height: 627 }, anchor: { x: 311, y: 621 }, frames: ['reojo', 'cuchichean', 'senalan', 'niegan'] };
/** MANO: el ancla es el centro del plato en `plato` (no el del set), para apoyarlo sobre el hueco frente a la silla. */
const MANO: SpriteSet = { dir: 'assets/props/hist-008/mano-plato', prefix: 'mano-plato', size: { width: 512, height: 768 }, anchor: { x: 237, y: 548 }, frames: ['entra', 'baja', 'apoya', 'plato'] };

/**
 * ZQ-S2 con la rama quieta (preproducción §3 y §4): en `impulsa` y `sentado` la rama del dibujo baja dentro
 * de la celda, así que su ancla baja 179 y 190 px de celda (la figura sube). El s2.set.json no se toca.
 */
const ZQ_S2_ARTS: Record<string, FigureArt> = (() => {
  const arts = spriteArts(ZQ_S2);
  arts.impulsa = { ...arts.impulsa, anchor: { x: ZQ_S2.anchor.x, y: ZQ_S2.anchor.y + 179 } };
  arts.sentado = { ...arts.sentado, anchor: { x: ZQ_S2.anchor.x, y: ZQ_S2.anchor.y + 190 } };
  return arts;
})();

const single = (src: string, size: Size, anchor: { x: number; y: number }): Record<string, FigureArt> => ({ a: { src, size, anchor } });
const ZQE = single(`${CH}/zaqueo/espalda.png`, { width: 1024, height: 1536 }, { x: 505, y: 1536 });
const MUL = single(`${CH}/multitud/base.png`, { width: 1254, height: 1254 }, { x: 627, y: 1254 });
const PAR = single(`${CH}/jesus-zaqueo/base.png`, { width: 1024, height: 1536 }, { x: 512, y: 1536 });
const MULE = { src: `${CH}/multitud/espalda.png`, size: { width: 1254, height: 1254 } };

// ------------------------------------------------------------------ ayudantes
const fig = (arts: Record<string, FigureArt>, cuts: Array<[number, string]>, p: { x: Keys; y: Keys; k: Keys } & Partial<FigureLayer>): FigureLayer => ({
  kind: 'figure', arts, cuts, ...p,
});
const still = (v: number): Keys => [[0, v]];
const at = (w: { x: number; y: number; k: number }) => ({ x: still(w.x), y: still(w.y), k: still(w.k), space: 'world' as const });

// MULE partida en x = 608 (el viejo y la mujer / el joven y la mujer mayor) y separada ~200 px: abre el hueco
// del match cut. k 1,1; el corte recto de la imagen (bajo la cadera) queda 70 px por debajo de la pantalla.
const MULE_K = 1.1;
const MULE_BOTTOM = 1990;
const MULE_GAP = { left: 440, right: 640 };
const muleHalf = (x0: number, w: number, screenX: number): PropLayer => ({
  kind: 'prop',
  src: MULE.src,
  size: MULE.size,
  crop: { x: x0, y: 400, w, h: 854 },
  x: still(screenX),
  y: still(MULE_BOTTOM - (854 * MULE_K) / 2),
  k: still(MULE_K),
});

// Cámaras de referencia para colocar figuras en el lienzo.
const P3A_REF = J(0, 800, 1250, 1.05);
const P4_REF = S(0, 720, 1490, 1.2);
const P5_REF = P(0, 720, 1280, 1.0);
const P6A_REF = J(0, 800, 1300, 1.3);
const P7_REF = C(0, 720, 1280, 1.0);
const P8_REF = C(0, 700, 1200, 1.3);
const M9_PLATE = { x: 720, y: 1640, k: 0.85 };

// Jesús en el claro de FP (P5a y P5c): mismo lugar del lienzo en los dos planos.
const JE_AT = world(P5_REF, 540, 2000, 2.2);
// Zaqueo sentado en lo alto del sicómoro (P5b y P6b), cámara fija.
const P5B_CAM = [S(0, 720, 1067, 1.2)];

export const shots: LayeredShot[] = [
  // M1 · gancho (0–159): la mesa de Navidad y la silla vacía; push-in hacia la silla. Match cut en 160.
  {
    id: 'hook',
    from: 0,
    to: 160,
    bg: { src: FN.src, size: FN.size, camera: [N(0, 720, 1280, 1.0), N(150, 720, 1300, 1.15)] },
    layers: [],
  },

  // P2 · puente (160–234): la gente de espaldas con el hueco al centro, en el sitio del hueco frente a la silla.
  {
    id: 'bridge',
    from: 160,
    to: 235,
    bg: { src: FJ.src, size: FJ.size, camera: [J(0, 800, 1200, 1.0), J(75, 800, 1200, 1.05)] },
    layers: [
      muleHalf(0, 608, MULE_GAP.left - (608 * MULE_K) / 2),
      muleHalf(608, 646, MULE_GAP.right + (646 * MULE_K) / 2),
      // Zaqueo de espaldas, delante y en el borde derecho, algo más pequeño que el grupo.
      fig(ZQE, [[0, 'a']], { x: still(1060), y: still(1990), k: still(0.56), breathe: true }),
    ],
  },

  // P3a · conflicto (235–377): Zaqueo a la izquierda; el grupo lo mira de reojo desde la derecha, en primer término.
  {
    id: 'conflict',
    from: 235,
    to: 378,
    bg: {
      src: FJ.src,
      size: FJ.size,
      camera: [P3A_REF, J(93, 830, 1250, 1.05), J(105, 710, 1250, 1.05), J(143, 700, 1250, 1.05)],
    },
    layers: [
      fig(spriteArts(ZQ_S1), [[0, 'ansioso'], [65, 'parpadeo'], [68, 'ansioso']], { ...at(world(P3A_REF, 330, 2000, 2.0)), breathe: true }),
      fig(spriteArts(MUL_S1), [[0, 'reojo']], { ...at(world(P3A_REF, 1010, 2010, 1.7)), breathe: true }),
    ],
  },

  // P3b · no puede ver (378–494): la multitud tapa; Zaqueo se empina en «Jesús» (394) y se frustra en «no» (458).
  {
    id: 'crowd',
    from: 378,
    to: 495,
    bg: {
      src: FJ.src,
      size: FJ.size,
      // Empujón de 4 cuadros en 394 (disimula el cambio de escala de `empina`) y tilt arriba 394–410, vuelta 458–470.
      camera: [J(0, 800, 1150, 1.2), J(16, 800, 1150, 1.2), J(18, 800, 1144, 1.224), J(20, 800, 1138, 1.2), J(32, 800, 1100, 1.2), J(80, 800, 1100, 1.2), J(92, 800, 1150, 1.2)],
    },
    layers: [
      fig(spriteArts(ZQ_S1), [[0, 'ansioso'], [16, 'empina'], [80, 'frustrado']], {
        x: still(560),
        y: [[0, 1710], [16, 1710], [22, 1680], [32, 1700], [80, 1700], [86, 1740], [92, 1710]],
        k: [[16, 1.5], [18, 1.53], [20, 1.5]],
        breathe: true,
      }),
      // La misma gente duplicada y volteada, a distinta escala, para que parezca más.
      fig(MUL, [[0, 'a']], { x: still(850), y: [[16, 2200], [32, 2225], [80, 2225], [92, 2200]], k: [[16, 0.9], [18, 0.918], [20, 0.9]], flip: true, breathe: true }),
      fig(MUL, [[0, 'a']], { x: still(300), y: [[16, 2250], [32, 2280], [80, 2280], [92, 2250]], k: [[16, 1.0], [18, 1.02], [20, 1.0]], breathe: true }),
    ],
  },

  // P4 · trepa (495–558): cuelga → rodilla («corrió») → impulsa («se subió») → sentado («a un árbol»).
  // La rama del dibujo se alinea con la rama horizontal de FS (y ≈ 1320 del lienzo) y la cámara sube con él.
  {
    id: 'climb',
    from: 495,
    to: 559,
    bg: { src: FS.src, size: FS.size, camera: [P4_REF, S(45, 720, 1190, 1.2)] },
    layers: [
      fig(ZQ_S2_ARTS, [[0, 'cuelga'], [13, 'rodilla'], [26, 'impulsa'], [38, 'sentado']], { x: still(720), y: still(2320), k: still(1.6), space: 'world' }),
    ],
  },

  // P5a · Jesús se detiene (559–705): camina hacia arriba, se detiene en «ahí» (596), levanta la vista en «miró» (619).
  {
    id: 'call',
    from: 559,
    to: 706,
    bg: { src: FP.src, size: FP.size, camera: [P5_REF, P(81, 720, 1280, 1.0), P(146, 720, 1396, 1.1)] },
    layers: [
      fig(spriteArts(JE_S1), [[0, 'camina'], [60, 'levanta'], [74, 'mira'], [91, 'parpadeo'], [94, 'mira']], {
        x: still(JE_AT.x), y: [[0, JE_AT.y + 99], [37, JE_AT.y]], k: still(JE_AT.k), space: 'world', breathe: true,
      }),
    ],
  },

  // P5b · oye su nombre (706–733): contraplano de Zaqueo en lo alto.
  {
    id: 'name',
    from: 706,
    to: 734,
    bg: { src: FS.src, size: FS.size, camera: P5B_CAM },
    layers: [fig(spriteArts(ZQ_S3), [[0, 'mira'], [6, 'sorpresa'], [16, 'yo']], { x: still(540), y: still(2060), k: still(2.0), breathe: true })],
  },

  // P5c · Jesús lo llama (734–850): `llama` antes de «desciende» (747); push-in muy lento con acento en «pose» (804).
  {
    id: 'quote519',
    from: 734,
    to: 851,
    bg: { src: FP.src, size: FP.size, camera: [P(0, 720, 1396, 1.1), P(66, 720, 1405, 1.125), P(72, 720, 1420, 1.145), P(117, 720, 1430, 1.16)] },
    layers: [fig(spriteArts(JE_S1), [[0, 'mira'], [7, 'llama'], [26, 'sostiene']], { ...at(JE_AT), breathe: true })],
  },

  // P6a · todos murmuraban (851–892): paneo a lo largo del grupo.
  {
    id: 'murmur',
    from: 851,
    to: 893,
    bg: { src: FJ.src, size: FJ.size, camera: [J(0, 600, 1300, 1.3), J(42, 1000, 1300, 1.3)] },
    layers: [fig(spriteArts(MUL_S1), [[0, 'cuchichean'], [13, 'senalan'], [27, 'niegan']], { ...at(world(P6A_REF, 540, 2000, 2.0)), breathe: true })],
  },

  // P6b · bajó feliz (893–937): `alegria` antes de «bajó» (911); desde 925 se desliza hacia abajo.
  {
    id: 'down',
    from: 893,
    to: 938,
    bg: { src: FS.src, size: FS.size, camera: P5B_CAM },
    layers: [fig(spriteArts(ZQ_S3), [[0, 'yo'], [16, 'alegria']], { x: still(540), y: [[0, 2060], [32, 2060], [45, 2120]], k: still(2.0), breathe: true })],
  },

  // P7 · la mitad de sus bienes (938–1098): de pie en su casa; el cofre detrás, a la derecha.
  {
    id: 'give',
    from: 938,
    to: 1099,
    bg: {
      src: FC.src,
      size: FC.size,
      // El paneo hacia el cofre se limita a lo que cubre la placa (1440 px de ancho): +77 px con zr 1,12.
      camera: [P7_REF, C(42, 720, 1280, 1.06), C(120, 720, 1280, 1.06), C(152, 797, 1280, 1.12)],
    },
    layers: [
      fig(spriteArts(ZQ_S4), [[0, 'pecho'], [38, 'parpadeo'], [41, 'pecho'], [84, 'abre'], [120, 'da']], { ...at(world(P7_REF, 400, 1990, 1.9)), breathe: true }),
    ],
  },

  // P8 · revelación (1099–1215): la pareja en encuadre cerrado; su mesa en el borde inferior.
  // La lámpara de FC queda detrás de la pareja: se omite el brillo opcional (plan, «Lámpara de P8»).
  {
    id: 'reveal',
    from: 1099,
    to: 1216,
    bg: { src: FC.src, size: FC.size, camera: [P8_REF, C(66, 700, 1200, 1.33), C(74, 700, 1200, 1.35), C(117, 700, 1200, 1.365)] },
    layers: [fig(PAR, [[0, 'a']], { ...at(world(P8_REF, 540, 1990, 1.06)), breathe: true })],
  },

  // M9 · remate (1216–1379): una mano pone el plato frente a la silla vacía; entra con disolvencia luminosa.
  {
    id: 'closing',
    from: 1216,
    // Sigue bajo el sting (1350–1379): el símbolo entra sobre el último cuadro de M9, sin negro.
    to: 1380,
    crossfadeIn: 10,
    bg: { src: FN.src, size: FN.size, camera: [N(0, 720, 1300, 1.15), N(124, 720, 1500, 1.25)] },
    layers: [
      // Sombra del plato: el mismo dibujo, negro y difuso, desde que se apoya (1234).
      fig(spriteArts(MANO), [[0, 'plato']], {
        x: still(M9_PLATE.x), y: still(M9_PLATE.y + 14), k: still(M9_PLATE.k * 1.04), space: 'world',
        filter: 'brightness(0) blur(14px)', opacity: [[16, 0], [20, 0.45]],
      }),
      fig(spriteArts(MANO), [[0, 'entra'], [8, 'baja'], [16, 'apoya'], [34, 'plato']], { ...at(M9_PLATE), dissolve: 4 }),
    ],
  },
];
