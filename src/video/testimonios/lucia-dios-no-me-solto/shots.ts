import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { BgPlane, FigureArt, FigureLayer, Keys, LayeredShot, Light, PropLayer, Tint } from '../../stage/layered';
import { random } from 'remotion';
import { spriteArts, type SpriteSet } from '../../stage/sprites';
import bocas from './bocas.json';
import { clips, TOTAL_FRAMES } from './story';

// Planos visuales de HIST-006 (animatic por capas). La fuente es la hoja de animación
// (docs/hilos/lucia-dios-no-me-solto-preproduccion.md §6) y el plan (docs/plans/HIST-006-plan.md).
// AQUÍ TODOS LOS CUADROS SON GLOBALES, como en la hoja; `localize` los pasa a relativos al plano.
// Figuras en pantalla: x/y = ancla del set (centro inferior, el corte de medio cuerpo queda bajo el borde);
// `h` = alto en pantalla de la figura (se convierte a k con el alto del bbox de cada set, así que Lucía tiene la
// misma escala en todos sus sets).
// Lucía narra en off; solo en los tramos «a cámara» (N1–N5) la Lucía de hoy habla mirándonos, con la boca
// sincronizada a su voz (bocas.json, de `ismv_prep.py boca`). El señor del carrito no se dibuja.

const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos
const LIENZO: Size = { width: 1440, height: 2560 }; // F3 a F7
const L1: Size = { width: 1590, height: 2120 }; // F1 cuadra (3:4)
const L2: Size = { width: 1254, height: 3135 }; // F2 iglesia muy grande (2:5)
const fondo = (name: string, size: Size, depths: number[]): { size: Size; planes: BgPlane[] } => ({
  size,
  planes: depths.map((depth, i) => ({ src: `assets/backgrounds/hist-006-${name}/hist-006-${name}-l${i}.png`, depth })),
});
const F1 = fondo('ciudad', L1, [0.3, 1, 1.3]);
// F2 va sin su tercera capa (la escalera aislada, p 1,3): al ir delante de las figuras taparía a Lucía de pie en la plaza.
const F2 = fondo('iglesia-grande', L2, [0.3, 1]);
const F3 = fondo('cuarto', LIENZO, [0.4, 1]);
const F4 = fondo('fiesta', LIENZO, [0.3, 1]);
const F5 = fondo('hogar', LIENZO, [0.4, 1]);
const F6 = fondo('pueblo', LIENZO, [0.3, 1]);
const F7 = fondo('misa', LIENZO, [0.5, 1]);
// Fondos nuevos del review-02 (Fase 8 de docs/hilos/lucia-dios-no-me-solto-prompts-ajustes.md): la calle del pueblo vacía
// (P2) y un espacio distinto por cada iglesia de «y a otra, y a otra»: la mega iglesia por dentro (F8), el salón de barrio
// (F9), la capilla (F10) y la iglesia de Esteban (F11). F7 (la misa) queda solo para la tía y la rebeldía (P4, P5).
const F6V = fondo('pueblo-vacio', LIENZO, [0.3, 1]);
const F8 = fondo('mega-interior', LIENZO, [0.5, 1]);
const F9 = fondo('iglesia-barrio', LIENZO, [0.5, 1]);
const F10 = fondo('capilla', LIENZO, [0.5, 1]);
const F11 = fondo('iglesia-esteban', LIENZO, [0.5, 1]);
// La fachada de la iglesia pequeña de Esteban (HIST-007 / Cap 1) se reutiliza tal cual, solo como cuadro de reconocimiento.
const F7E = {
  size: LIENZO,
  planes: [0.3, 1].map((depth, i): BgPlane => ({ src: `assets/backgrounds/hist-007-iglesia-pequena/hist-007-iglesia-pequena-l${i}.png`, depth })),
};
const BODA_SIZE: Size = { width: 941, height: 1672 };
const BODA = { size: BODA_SIZE, src: 'assets/props/hist-006/boda.png' };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = el encuadre más abierto: con 1440 × 2560 no deja holgura). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const C = cam(LIENZO);
const C1 = cam(L1);
const C2 = cam(L2);
const CB = (frame: number, zr: number): CameraKey => ({ frame, x: BODA_SIZE.width / 2, y: BODA_SIZE.height / 2, zoom: coverZoom(BODA_SIZE, VIEW) * zr });

// ------------------------------------------------------------------ sets (de los *.set.json; `h` = alto del bbox)
type Pose = SpriteSet & { h: number };
type Solo = { arts: Record<string, FigureArt>; h: number };
const CH = 'assets/characters/hist-006';
const set = (dir: string, prefix: string, w: number, hh: number, ax: number, ay: number, frames: string[], h: number): Pose => ({
  dir: `${CH}/${dir}`, prefix, size: { width: w, height: hh }, anchor: { x: ax, y: ay }, frames, h,
});
const LJ1 = set('lucia-joven/s1', 'lucia-joven-s1', 512, 768, 256, 760, ['mira', 'parpadeo', 'baja', 'triste'], 744);
const LJ2 = set('lucia-joven/s2', 'lucia-joven-s2', 512, 768, 259, 760, ['escucha', 'ojos', 'brazos', 'sonrisa'], 736);
const LJ3 = set('lucia-joven/s3', 'lucia-joven-s3', 512, 768, 254, 751, ['fuerza', 'mira', 'apaga', 'vacia'], 733);
const LJ4 = set('lucia-joven/s4', 'lucia-joven-s4', 512, 768, 236, 761, ['maleta', 'mira', 'aprieta', 'respira'], 741);
const LJ5 = set('lucia-joven/s5', 'lucia-joven-s5', 512, 768, 252, 759, ['camina', 'extiende', 'guarda', 'sigue'], 742);
const LJ6 = set('lucia-joven/s6', 'lucia-joven-s6', 418, 627, 205, 621, ['abre', 'lee', 'humedece', 'llora', 'cabeza', 'cierra'], 607);
const LJK = set('lucia-joven-k/s1', 'lucia-joven-k-s1', 512, 768, 256, 740, ['ruega', 'llora', 'mira', 'paz'], 718);
const LA1 = set('lucia-adulta/s1', 'lucia-adulta-s1', 512, 768, 256, 761, ['serena', 'parpadeo', 'asiente', 'abierta'], 743);
const LA2 = set('lucia-adulta/s2', 'lucia-adulta-s2', 512, 768, 256, 767, ['pensativa', 'parpadeo', 'pecho', 'calma'], 751);
const LA3 = set('lucia-adulta/s3', 'lucia-adulta-s3', 512, 768, 256, 756, ['lee', 'parpadeo', 'sonrie', 'ajusta'], 738);
const PUERTA: Pose = {
  dir: 'assets/props/hist-006/puerta', prefix: 'puerta', size: { width: 512, height: 768 }, anchor: { x: 256, y: 698 },
  frames: ['cerrada', 'rendija', 'medio', 'abierta'], h: 630,
};
// P2 (review-02): ciclos de caminata de 6 cuadros, crudos de la hoja (`sprites --no-align`: pies y rebote como los dibujó el generador).
// Los tres grupos (TN niña, TA adolescente, PA solo los padres) comparten lienzo, ancla y alto, así que los padres caen en el mismo
// sitio y los fundidos entre ellos solo cambian a la hija. LJE y LJF son Lucía joven de espaldas y de frente (jean, bolso ocre).
const PASOS = ['paso1', 'paso2', 'paso3', 'paso4', 'paso5', 'paso6'];
const TN = set('p2/trio-nina', 'trio-nina', 627, 418, 321, 394, PASOS, 372);
const TA = set('p2/trio-adolescente', 'trio-adolescente', 627, 418, 321, 394, PASOS, 372);
const PA = set('p2/padres', 'padres', 627, 418, 321, 394, PASOS, 372);
const LJE = set('p2/lj-espaldas', 'lj-espaldas', 418, 627, 214, 587, PASOS, 558);
const LJF = set('p2/lj-frente', 'lj-frente', 418, 627, 206, 601, PASOS, 578);
// Esteban predicando tras el atril (el atril va dentro del dibujo): hojas nuevas, no reutilizadas de HIST-007.
const EP1 = set('esteban-predica/pr1', 'esteban-pr1', 418, 627, 208, 619, ['atiende', 'palma', 'brazos', 'indice', 'pecho', 'abarca'], 605);
const EP2 = set('esteban-predica/pr2', 'esteban-pr2', 418, 627, 216, 618, ['siente', 'biblia', 'punio', 'brazos', 'inclina', 'sonrie'], 603);
// Lucía de hoy a cámara (plano medio corto, 1024 × 1536): la base con la boca cerrada y sus parches.
const LAH: Pose = {
  dir: `${CH}/lucia-narradora`, prefix: 'lucia-narradora', size: { width: 1024, height: 1536 }, anchor: { x: 512, y: 1536 },
  frames: ['base', 'blink', 'face-sereno', 'mouth-entre', 'mouth-a', 'mouth-e', 'mouth-o', 'mouth-f'], h: 1392,
};
// Piezas de un solo cuadro (1024 × 1536 con alfa): el ancla es el centro inferior del bbox.
const solo = (file: string, ax: number, ay: number, h: number): Solo => ({
  arts: { solo: { src: `assets/props/hist-006/${file}`, anchor: { x: ax, y: ay }, size: { width: 1024, height: 1536 } } }, h,
});
const TIA = solo('tia.png', 512, 1536, 1524);
// El novio y el esposo (el-j.png, el-m.png): arte nuevo del review-02 (rostro redondo, rizado castaño, complexión fuerte), distinto de Esteban joven.
const ELJ = solo('el-j.png', 512, 1536, 1521);
const ELM = solo('el-m.png', 509, 1536, 1520);
const CART = solo('cart.png', 528, 1464, 1390);
const LJK_BASE: Solo = {
  arts: { solo: { src: `${CH}/lucia-joven-k/lucia-joven-k-base.png`, anchor: { x: 487, y: 1526 }, size: { width: 1024, height: 1536 } } },
  h: 1495,
};

// ------------------------------------------------------------------ ayudantes
type Cuts = Array<[number, string]>;
const still = (v: number): Keys => [[0, v]];
const BOTTOM = 1960; // ancla 40 px bajo el borde: el corte de medio cuerpo no se ve

/** Figura de medio cuerpo; `h` en px de pantalla (o de lienzo con `space: 'world'`). */
const fig = (p: Pose | Solo, cuts: Cuts, o: { x: Keys; h: Keys; y?: Keys } & Partial<Omit<FigureLayer, 'x' | 'y' | 'k'>>): FigureLayer => {
  const { x, h, y, ...rest } = o;
  const arts = 'arts' in p ? p.arts : spriteArts(p);
  return { kind: 'figure', arts, cuts, breathe: true, x, y: y ?? still(BOTTOM), k: h.map(([f, v]) => [f, v / p.h]), ...rest };
};
/** Parpadeos de 3 cuadros sobre un cuadro base. */
const blinks = (base: string, ...at: number[]): Cuts => at.flatMap((f) => [[f, 'parpadeo'], [f + 3, base]] as Cuts);
const sorted = (...cuts: Cuts[]): Cuts => cuts.flat().sort((a, b) => a[0] - b[0]);
const one = (f: number): Cuts => [[f, 'solo']];
/** Ciclo de caminata: un dibujo cada `hold` cuadros sobre un reloj común (`clock0`), para que los sets del grupo caigan en la misma fase. */
const walkCuts = (frames: readonly string[], clock0: number, from: number, to: number, hold = 5): Cuts => {
  const cuts: Cuts = [];
  for (let f = from; f < to; f += hold) cuts.push([f, frames[Math.floor((f - clock0) / hold) % frames.length]]);
  return cuts;
};
const mul = (keys: Keys, m: number): Keys => keys.map(([f, v]) => [f, v * m] as [number, number]);

const prop = (src: string, crop: PropLayer['crop'], x: Keys, y: Keys, k: Keys, extra: Partial<PropLayer> = {}): PropLayer => ({
  kind: 'prop', src: `assets/props/hist-006/${src}`, size: { width: 1024, height: 1536 }, crop, x, y, k, ...extra,
});
const CARTILLA = { x: 120, y: 233, w: 754, h: 1046 };
const BOLSO = { x: 117, y: 39, w: 759, h: 1449 };

// Luz y color (efectos de Remotion, no arte)
const tint = (color: string, opacity: Keys, blend: Tint['blend'] = 'normal'): Tint => ({ color, opacity, blend });
const WARM = 'rgb(255, 176, 96)';
const GOLD = 'rgb(255, 204, 120)';
const COLD = 'rgb(28, 44, 96)';
const NIGHT = 'rgb(14, 20, 56)';
const MORNING: Tint[] = [tint('rgb(255, 200, 130)', still(0.12), 'screen')];
const DUSK: Tint[] = [tint('rgb(255, 150, 100)', still(0.1), 'screen')];
const WINDOW: Light = { x: 880, y: 520, radius: 760, color: WARM, opacity: still(0.2) };

// ------------------------------------------------------------------ a cámara (N1–N5)
type Boca = '' | 'entre' | 'a' | 'e' | 'o' | 'f';
const BOCAS = bocas.clips as unknown as Record<string, { frames: number; cuts: Array<[number, string]> }>;

/** Cortes de boca (cuadros globales) entre `from` y `to`, de los audios que suenan en ese tramo. */
const mouthCuts = (from: number, to: number): Cuts => {
  const all: Cuts = [];
  for (const clip of clips) {
    const data = BOCAS[clip.file.replace(/\.mp3$/, '')];
    if (!data || clip.from >= to || clip.from + clip.frames <= from) continue;
    for (const [f, b] of data.cuts) if (f < clip.frames) all.push([clip.from + f, b ? `mouth-${b as Boca}` : '']);
    all.push([clip.from + clip.frames, '']);
  }
  all.sort((a, b) => a[0] - b[0]);
  const before = all.filter(([f]) => f <= from).pop();
  return [[from, before ? before[1] : ''], ...all.filter(([f]) => f > from && f < to)];
};

/** Parpadeos de 3 cuadros cada 3–5 s, deterministas por tramo. */
const blinkCuts = (seed: string, from: number, to: number): Cuts => {
  const cuts: Cuts = [[from, '']];
  for (let f = from + 30 + Math.round(random(`${seed}-0`) * 40), i = 1; f < to - 6; f += 90 + Math.round(random(`${seed}-${i++}`) * 60)) {
    cuts.push([f, 'blink'], [f + 3, '']);
  }
  return cuts;
};

/**
 * Lucía de hoy hablando a cámara: cuerpo (base), sonrisa serena opcional, boca y parpadeo, todos con el mismo
 * ancla y la misma escala, así que los parches caen exactos. El set de Lucía es un busto más cerrado que el de HIST-007:
 * con h ≈ 1350 y el ancla en y ≈ 1950 la cabeza queda bajo y ≈ 570 y deja arriba el subtítulo (y 300) y el texto del cierre.
 */
const aCamara = (seed: string, from: number, to: number, o: { y: number; h: Keys; sereno?: number }): FigureLayer[] => {
  const place = { x: still(540), y: still(o.y), h: o.h };
  return [
    fig(LAH, [[from, 'base']], place),
    ...(o.sereno ? [fig(LAH, [[from, 'face-sereno']], { ...place, opacity: [[o.sereno, 0], [o.sereno + 10, 1]] })] : []),
    fig(LAH, mouthCuts(from, to), place),
    fig(LAH, blinkCuts(seed, from, o.sereno ?? to), place),
  ];
};
/** Fondo de los tramos a cámara: el hogar de la mañana, un poco desenfocado (como una entrevista). */
const camaraBg = (from: number, to: number, z0 = 1.05, z1 = 1.08, o: { blur?: number; dim?: Keys } = {}) => ({
  ...F5, camera: [C(from, 720, 1150, z0), C(to, 720, 1150, z1)], blur: still(o.blur ?? 4), ...(o.dim ? { dim: o.dim } : {}),
});
const CAMARA_Y = 1950;
/** P11: el hogar oscurecido, sin sol directo. */
const OSCURO: Tint[] = [tint('rgb(24, 16, 38)', still(0.3))];

// ------------------------------------------------------------------ P2 (cuadros globales)
// Posición (pies), escala (k = px de pantalla por px del dibujo) y fase del grupo; todos los sets del grupo usan las mismas claves.
const G_K: Keys = [[205, 1.62], [240, 1.42], [330, 1.25], [405, 1.0], [425, 0.95], [467, 0.84]];
const G_X: Keys = [[205, 555], [260, 560], [330, 572], [405, 590], [467, 640]];
const G_Y: Keys = [[205, 1990], [240, 1690], [330, 1540], [405, 1380], [425, 1345], [467, 1270]];
const LUCIA_RATIO = 0.6; // la joven adulta mide como la mamá: 0,6 de escala respecto de los padres (558 px de dibujo frente a 372)
const p2 = (): LayeredShot => {
  const walk = (frames: readonly string[], hold = 5) => walkCuts(frames, 205, 205, 468, hold);
  const group = (p: Pose, opacity: Keys): FigureLayer => fig(p, walk(PASOS), { x: G_X, y: G_Y, h: mul(G_K, p.h), breathe: false, dissolve: 2, opacity });
  return {
    id: 'p02-pueblo', from: 143, to: 468,
    bg: { ...F6V, camera: [C(143, 720, 1280, 1.0), C(205, 735, 1240, 1.06), C(330, 790, 1160, 1.2), C(405, 800, 1100, 1.3), C(467, 800, 1090, 1.34)] },
    layers: [
      // abajo: los padres solos (sin hueco que llenar) y la adolescente; arriba la niña, que se desvanece encima de ella
      group(PA, [[384, 0], [392, 1]]),
      group(TA, [[330, 0], [331, 1], [385, 1], [402, 0]]),
      group(TN, [[205, 0], [209, 1], [331, 1], [348, 0]]),
      // Lucía joven de espaldas ocupa el hueco; luego se da la vuelta (LJF) y crece hasta el tamaño de P3 (cabeza en y ≈ 850) y se corre a la izquierda para dejar ver a los padres
      fig(LJE, walkCuts(PASOS, 205, 385, 435, 4), { x: G_X, y: G_Y, h: mul(G_K, LUCIA_RATIO * LJE.h), breathe: false, dissolve: 2, opacity: [[385, 0], [402, 1], [432, 1], [434, 0]] }),
      fig(LJF, walkCuts(PASOS, 205, 418, 468, 4), {
        x: [[418, 592], [440, 540], [455, 440], [467, 340]],
        y: [[418, 1345], [440, 1450], [455, 1700], [467, 2060]],
        h: [[418, 0.57 * LJF.h], [440, 0.85 * LJF.h], [455, 1.4 * LJF.h], [467, 2.1 * LJF.h]],
        breathe: false, dissolve: 2, opacity: [[418, 0], [432, 1]],
      }),
    ],
    tints: [tint(WARM, [[143, 0], [173, 0], [203, 0.14]], 'screen')],
    grade: [[343, 0], [355, 0.1]],
  };
};

// ------------------------------------------------------------------ planos (cuadros globales)
const raw: LayeredShot[] = [
  // P1 · gancho (0–142): Lucía joven ante la iglesia inmensa; tilt hacia arriba; título y aviso en pantalla.
  {
    id: 'p01-gancho', from: 0, to: 143,
    bg: { ...F2, camera: [C2(0, 627, 1600, 1.0), C2(142, 627, 1370, 1.06)] },
    layers: [fig(LJ1, sorted([[0, 'mira'], [92, 'baja'], [107, 'triste']], blinks('mira', 46)), { x: still(540), h: [[0, 1150], [142, 1200]], dissolve: 3 })],
  },
  // P2 · el pueblo (143–467), review-02: la calle vacía («Yo nací… en un pueblo»), y la familia camina hacia la iglesia con
  // la cámara siguiéndola de espaldas (el empedrado se acerca, la iglesia crece). La hija pasa de niña (TN) a adolescente (TA) en
  // «llegué a la adolescencia» y a joven adulta (LJE) en «esas cosas de Dios»: se detiene, se da la vuelta (LJF) y camina hacia
  // la cámara mientras los padres siguen de espaldas hasta la iglesia. Los tres grupos comparten x, y y k, así que los padres no se mueven.
  p2(),
  // P3 · la ciudad (468–803): la maleta solo en el primer cuadro; reencuadres en «prima» y «condición».
  {
    id: 'p03-ciudad', from: 468, to: 804,
    bg: { ...F1, camera: [C1(468, 700, 1060, 1.0), C1(598, 740, 1060, 1.0), C1(612, 750, 1060, 1.05), C1(705, 800, 1060, 1.05), C1(719, 805, 1060, 1.08), C1(803, 830, 1060, 1.08)] },
    layers: [fig(LJ4, [[468, 'maleta'], [500, 'mira'], [536, 'aprieta'], [670, 'respira']], { x: still(580), h: [[468, 1180], [803, 1230]], dissolve: 3 })],
    tints: [tint('rgb(255, 200, 130)', still(0.08), 'screen')],
  },
  // P4 · vacíos y rebeldía (804–1079): el plano se desatura en «vacíos» y vuelve en «yo escogía negro».
  {
    id: 'p04-vacios', from: 804, to: 1080,
    bg: { ...F7, camera: [C(804, 720, 1150, 1.0), C(1079, 720, 1150, 1.1)] },
    layers: [fig(LJ2, [[804, 'escucha'], [971, 'ojos'], [994, 'brazos'], [1036, 'sonrisa']], { x: still(540), h: [[804, 1180], [1079, 1200]], dissolve: 3 })],
    tints: MORNING,
    grade: [[899, 0], [925, 0.3], [965, 0.3], [1036, 0]],
  },
  // P5 · la tía (1080–1183): reencuadre en «novio».
  {
    id: 'p05a-tia', from: 1080, to: 1184,
    bg: { ...F7, camera: [C(1080, 720, 1150, 1.0), C(1124, 720, 1150, 1.0), C(1136, 740, 1180, 1.05), C(1183, 745, 1180, 1.06)] },
    layers: [fig(TIA, one(1080), { x: still(540), h: still(1250) })],
    tints: MORNING,
  },
  // P5 · la respuesta (1184–1322).
  {
    id: 'p05b-respuesta', from: 1184, to: 1323,
    bg: { ...F7, camera: [C(1184, 740, 1150, 1.05), C(1322, 745, 1150, 1.07)] },
    layers: [fig(LJ2, [[1184, 'brazos'], [1211, 'sonrisa'], [1262, 'brazos']], { x: still(540), h: still(1200), dissolve: 3 })],
    tints: MORNING,
  },
  // P6 · la fiesta (1323–1768): pulsos de luz; el novio entra en 1343; las luces se apagan en «dejé de sentir» (1698).
  {
    id: 'p06a-fiesta', from: 1323, to: 1769,
    bg: { ...F4, camera: [C(1323, 670, 1150, 1.08), C(1768, 770, 1150, 1.08)] },
    layers: [
      fig(LJ3, [[1323, 'fuerza'], [1481, 'mira'], [1698, 'apaga'], [1727, 'vacia']], { x: still(330), h: still(1150), dissolve: 3 }),
      fig(ELJ, one(1343), { x: still(760), h: still(980), opacity: [[1343, 0], [1355, 1]] }),
    ],
    tints: [
      tint('rgb(255, 60, 170)', [[1323, 0.06], [1400, 0.06], [1408, 0.26], [1424, 0.06], [1480, 0.06], [1488, 0.26], [1504, 0.06], [1690, 0.06], [1710, 0]], 'screen'),
      tint(NIGHT, [[1690, 0], [1712, 0.38]]),
    ],
    grade: [[1690, 0], [1727, 0.4]],
  },
  // N1 · a cámara (1769–1970): «Cuando uno crece en un hogar cristiano…»
  {
    id: 'p06b-n1', from: 1769, to: 1971,
    bg: camaraBg(1769, 1971),
    layers: aCamara('n1', 1769, 1971, { y: CAMARA_Y, h: [[1769, 1350], [1970, 1390]] }),
    tints: MORNING, lights: [WINDOW],
  },
  // P7 · hambre de Dios (1971–2195): cortes rápidos entre puertas y tres iglesias distintas (salón de barrio, capilla y la de Esteban).
  {
    id: 'p07a-puertas', from: 1971, to: 2059,
    bg: { ...F2, camera: [C2(1971, 627, 1450, 1.0), C2(2058, 627, 1450, 1.05)] },
    layers: [fig(LJ1, [[1971, 'mira'], [2011, 'parpadeo'], [2014, 'mira']], { x: still(540), h: still(1150) })],
  },
  // «Fui a una iglesia»: el salón de barrio.
  {
    id: 'p07b-puertas', from: 2059, to: 2102,
    bg: { ...F9, camera: [C(2059, 720, 1150, 1.0), C(2101, 720, 1150, 1.03)] },
    layers: [fig(LJ1, [[2059, 'mira']], { x: still(540), h: still(1150) })],
  },
  // «y a otra»: la capilla tradicional.
  {
    id: 'p07c-puertas', from: 2102, to: 2121,
    bg: { ...F10, camera: [C(2102, 720, 1150, 1.0), C(2120, 720, 1150, 1.03)] },
    layers: [fig(LJ1, [[2102, 'parpadeo'], [2105, 'mira']], { x: still(540), h: still(1150) })],
  },
  // «y a otra…»: destello de la iglesia de Esteban (Cap 1; Lucía fue a su iglesia, es real). Primero la fachada de HIST-007, para
  // que se reconozca, y luego su interior con Esteban enseñando tras el atril (arte nuevo, no reutilizado).
  {
    id: 'p07d1-flash', from: 2121, to: 2129,
    bg: { ...F7E, camera: [C(2121, 720, 1150, 1.0), C(2128, 720, 1150, 1.04)] },
    layers: [],
  },
  {
    id: 'p07d2-flash', from: 2129, to: 2146,
    bg: { ...F11, camera: [C(2129, 720, 1150, 1.0), C(2145, 720, 1150, 1.05)] },
    layers: [
      fig(EP1, [[2129, 'palma'], [2137, 'brazos']], { x: still(500), y: still(1040), h: still(340), breathe: false, dissolve: 2 }),
      fig(LJ1, [[2129, 'mira']], { x: still(850), h: still(1000) }),
    ],
  },
  // P7 · «y Dios no estaba» (2146–2195): re-gancho; la música casi se calla.
  {
    id: 'p07e-no-estaba', from: 2146, to: 2196,
    bg: { ...F2, camera: [C2(2146, 627, 1450, 1.0), C2(2195, 627, 1450, 1.06)] },
    layers: [fig(LJ1, [[2146, 'baja'], [2162, 'triste']], { x: still(540), h: still(1150), dissolve: 3 })],
  },
  // P8a · el carrito (2196–2421): la cuadra con luz de tarde; el carrito entra a la derecha, luego a la izquierda y al fondo.
  {
    id: 'p08a1-carrito', from: 2196, to: 2353,
    bg: { ...F1, camera: [C1(2196, 840, 1060, 1.0), C1(2352, 795, 1060, 1.0)] },
    layers: [
      fig(CART, one(2267), { space: 'world', x: still(980), y: still(1550), h: still(760), breathe: false, opacity: [[2267, 0], [2279, 1]] }),
      fig(LJ5, [[2311, 'camina']], { x: [[2311, 1180], [2352, 950]], h: still(1150), opacity: [[2311, 0], [2316, 1]] }),
    ],
    tints: [tint('rgb(255, 140, 60)', still(0.12), 'screen'), tint('rgb(60, 30, 20)', still(0.12))],
  },
  {
    id: 'p08a2-carrito', from: 2353, to: 2372,
    bg: { ...F1, camera: [C1(2353, 795, 1060, 1.0), C1(2371, 773, 1060, 1.0)] },
    layers: [
      fig(CART, one(2353), { space: 'world', x: still(560), y: still(1550), h: still(760), breathe: false }),
      fig(LJ5, [[2353, 'camina']], { x: [[2353, 950], [2371, 900]], h: still(1150) }),
    ],
    tints: [tint('rgb(255, 140, 60)', still(0.12), 'screen'), tint('rgb(60, 30, 20)', still(0.12))],
  },
  {
    id: 'p08a3-carrito', from: 2372, to: 2422,
    bg: { ...F1, camera: [C1(2372, 773, 1060, 1.0), C1(2421, 751, 1060, 1.0)] },
    layers: [
      fig(CART, one(2372), { space: 'world', x: still(700), y: still(1250), h: still(380), breathe: false }),
      fig(LJ5, [[2372, 'camina']], { x: [[2372, 900], [2421, 700]], h: still(1150) }),
    ],
    tints: [tint('rgb(255, 140, 60)', still(0.12), 'screen'), tint('rgb(60, 30, 20)', still(0.12))],
  },
  // P8b · otra iglesia (2422–2793): tilt en «una iglesia muy grande»; push-in desde «Pasé».
  {
    id: 'p08b1-camina', from: 2422, to: 2794,
    bg: { ...F2, camera: [C2(2422, 627, 1500, 1.0), C2(2491, 627, 1500, 1.0), C2(2545, 627, 1365, 1.0), C2(2741, 627, 1365, 1.0), C2(2793, 627, 1340, 1.15)] },
    layers: [fig(LJ5, [[2422, 'camina'], [2742, 'extiende']], { x: [[2422, 700], [2740, 540]], h: [[2422, 1150], [2741, 1170], [2793, 1300]], dissolve: 3 })],
  },
  // P8b · inserto de la cartilla (2794–2819): el señor del carrito no se dibuja.
  {
    id: 'p08b2-cartilla', from: 2794, to: 2820,
    bg: { ...F2, camera: [C2(2794, 627, 1400, 1.2)], blur: still(8), dim: still(0.25) },
    layers: [prop('cartilla.png', CARTILLA, still(540), still(780), [[2794, 0.8], [2819, 0.86]])],
  },
  {
    id: 'p08b3-guarda', from: 2820, to: 2910,
    bg: { ...F2, camera: [C2(2820, 627, 1380, 1.1), C2(2909, 627, 1400, 1.05)] },
    layers: [fig(LJ5, [[2820, 'guarda'], [2878, 'sigue']], { x: still(540), h: still(1250), dissolve: 3 })],
  },
  // P8c · gozo y vacío (2910–3090): un destello cálido que crece en «algo se alegró» y se apaga en «pero el vacío».
  {
    id: 'p08c-gozo', from: 2910, to: 3091,
    bg: { ...F8, camera: [C(2910, 720, 1150, 1.0), C(3090, 720, 1150, 1.06)] },
    layers: [fig(LJ1, [[2910, 'mira'], [2968, 'parpadeo'], [2971, 'mira'], [3014, 'baja'], [3039, 'triste']], { x: still(540), h: still(1180), dissolve: 3 })],
    tints: [tint(WARM, [[2970, 0], [2985, 0.3], [3000, 0.25], [3012, 0]], 'screen')],
    lights: [{ x: 540, y: 760, radius: 900, color: GOLD, opacity: [[2970, 0], [2985, 0.5], [3000, 0.42], [3012, 0]] }],
  },
  // P8d · el cuarto (3091–3251): establecimiento; el bolso con la cartilla; Lucía abre.
  {
    id: 'p08d1-cuarto', from: 3091, to: 3125,
    bg: { ...F3, camera: [C(3091, 720, 1150, 1.0)] },
    layers: [],
    tints: DUSK,
  },
  {
    id: 'p08d2-bolso', from: 3125, to: 3189,
    bg: { ...F3, camera: [C(3125, 720, 1150, 1.3)], blur: still(8), dim: still(0.3) },
    layers: [prop('bolso.png', BOLSO, still(540), still(760), [[3125, 0.55], [3188, 0.62]])],
    tints: DUSK,
  },
  {
    id: 'p08d3-abre', from: 3189, to: 3252,
    bg: { ...F3, camera: [C(3189, 720, 1150, 1.0)] },
    layers: [fig(LJ6, [[3189, 'abre']], { x: still(540), h: still(1200) })],
    tints: DUSK,
  },
  // P9 · el encuentro (3252–3741): lee y llora; se arrodilla en «Me arrodillé» (3403); reencuadre en «si tú vuelves» (3551).
  {
    id: 'p09a-lee', from: 3252, to: 3403,
    bg: { ...F3, camera: [C(3252, 720, 1150, 1.0)] },
    layers: [fig(LJ6, [[3252, 'lee'], [3309, 'humedece'], [3364, 'llora'], [3377, 'cabeza']], { x: still(540), h: still(1200), dissolve: 3 })],
    tints: [tint(COLD, still(0.08)), ...DUSK],
  },
  {
    id: 'p09b-rodillas', from: 3403, to: 3742,
    bg: { ...F3, camera: [C(3403, 720, 1150, 1.0), C(3545, 720, 1150, 1.04), C(3557, 720, 1150, 1.07), C(3741, 720, 1150, 1.09)] },
    layers: [
      fig(LJK_BASE, one(3403), { x: still(540), y: still(1800), h: still(1196), opacity: [[3436, 1], [3442, 0]] }),
      fig(LJK, [[3439, 'ruega'], [3504, 'llora'], [3622, 'mira'], [3715, 'paz']], { x: still(540), y: still(1800), h: still(1150), dissolve: 3, opacity: [[3437, 0], [3442, 1]] }),
    ],
    tints: [tint(COLD, still(0.1)), ...DUSK],
  },
  // P9 · la puerta (3742–4079): la luz cálida entra con una gradación desde «Dios» (3759); la puerta cambia por fundidos de 3 cuadros.
  {
    id: 'p09c1-silencio', from: 3742, to: 3829,
    bg: { ...F3, camera: [C(3742, 720, 1150, 1.08), C(3828, 720, 1150, 1.1)] },
    layers: [
      fig(PUERTA, [[3742, 'cerrada'], [3803, 'rendija'], [3812, 'medio']], { x: still(290), y: still(1830), h: still(1000), breathe: false, dissolve: 3 }),
      fig(LJK, [[3742, 'llora']], { x: still(640), y: still(1800), h: still(1150) }),
    ],
    tints: [tint(COLD, [[3742, 0.14], [3829, 0.08]]), tint(WARM, [[3759, 0], [3829, 0.22]], 'screen')],
  },
  {
    id: 'p09c2-se-abre', from: 3829, to: 4080,
    bg: { ...F3, camera: [C(3829, 720, 1150, 1.05), C(4079, 720, 1150, 1.08)] },
    layers: [
      fig(PUERTA, [[3829, 'abierta']], { x: still(290), y: still(1830), h: still(1000), breathe: false, dissolve: 3 }),
      fig(LJK, [[3829, 'llora'], [3859, 'mira'], [3975, 'paz']], { x: still(640), y: still(1800), h: still(1150), dissolve: 3 }),
    ],
    tints: [tint(GOLD, [[3829, 0.22], [4079, 0.3]], 'screen')],
  },
  // N2 · a cámara (4080–4294): salto de tiempo, fundido a luz dorada; la luz pasa de fría a cálida.
  {
    id: 'p10a-n2', from: 4080, to: 4295, crossfadeIn: 12,
    bg: camaraBg(4080, 4295, 1.05, 1.1),
    layers: aCamara('n2', 4080, 4295, { y: CAMARA_Y, h: [[4080, 1350], [4294, 1390]] }),
    tints: [...MORNING, tint(COLD, [[4080, 0.14], [4200, 0]]), tint(GOLD, [[4080, 0], [4250, 0.12]], 'screen')],
    lights: [WINDOW],
  },
  // P10 · el esposo (4295–4483): Lucía adulta y el esposo; ella asiente en «también conoció a Dios».
  {
    id: 'p10b-esposo', from: 4295, to: 4484,
    bg: { ...F5, camera: [C(4295, 720, 1150, 1.0), C(4483, 720, 1150, 1.03)] },
    layers: [
      fig(LA1, sorted([[4295, 'serena'], [4413, 'asiente']], blinks('serena', 4325, 4380)), { x: still(380), h: still(1180), dissolve: 3 }),
      fig(ELM, one(4333), { x: still(785), h: still(1000), opacity: [[4333, 0], [4345, 1]] }),
    ],
    tints: [tint(GOLD, still(0.18), 'screen')],
  },
  // P10 · la boda (4484–4520): ilustración a pantalla completa, con fundido de 6 cuadros en «nos casamos».
  { id: 'p10b2-boda', from: 4484, to: 4521, crossfadeIn: 6, bg: { ...BODA, camera: [CB(4484, 1.0), CB(4520, 1.06)] }, layers: [] },
  // N3 · a cámara (4521–4655): «un hogar maravilloso»; la sonrisa se abre en «maravilloso» (4607).
  {
    id: 'p10c-n3', from: 4521, to: 4656,
    bg: camaraBg(4521, 4656, 1.08, 1.12),
    layers: aCamara('n3', 4521, 4656, { y: CAMARA_Y, h: [[4521, 1350], [4655, 1400]], sereno: 4607 }),
    tints: [...MORNING, tint(GOLD, still(0.12), 'screen')], lights: [WINDOW],
  },
  // N4 · a cámara (4656–4745): «Pero le pedí a Dios que siguiera conmigo, y entendí algo:» — el hogar más oscuro.
  {
    id: 'p11a-n4', from: 4656, to: 4746,
    bg: camaraBg(4656, 4746, 1.08, 1.08, { dim: still(0.2) }),
    layers: aCamara('n4', 4656, 4746, { y: CAMARA_Y, h: still(1380) }),
    tints: OSCURO,
  },
  // P11 · la app (4746–4866): «pum» al celular en «Tengo que ablandar mi corazón» (4756); el inserto va encima (AppInsert).
  {
    id: 'p11b-app', from: 4746, to: 4867,
    bg: { ...F5, camera: [C(4746, 720, 1150, 1.05)], blur: [[4756, 0], [4766, 8], [4855, 8], [4866, 0]], dim: [[4746, 0.2], [4756, 0.2], [4766, 0.4], [4855, 0.4], [4866, 0.2]] },
    layers: [
      fig(LA3, [[4746, 'lee'], [4756, 'ajusta'], [4855, 'lee']], {
        x: still(540),
        // el punto del celular (≈ y 1360) queda fijo mientras crece: ancla = 1360 + 356 · k
        y: [[4756, 1960], [4764, 2176], [4855, 2176], [4866, 1960]],
        h: [[4756, 1250], [4764, 1700], [4855, 1700], [4866, 1250]],
        dissolve: 3,
      }),
    ],
    tints: OSCURO,
  },
  // P11 · regreso a Lucía (4867–4966): su mano en el pecho junto a la puerta abierta; silencio de 45 cuadros antes del remate.
  {
    id: 'p11c-puerta', from: 4867, to: 4967,
    bg: { ...F5, camera: [C(4867, 720, 1150, 1.05)], dim: still(0.2) },
    layers: [
      fig(PUERTA, [[4867, 'abierta']], { x: still(270), y: still(1830), h: still(860), breathe: false }),
      fig(LA2, [[4867, 'pecho'], [4930, 'calma']], { x: still(660), h: still(1180), dissolve: 3 }),
    ],
    tints: OSCURO,
  },
  // N5 · remate (4967–5127): la frase a cámara y escrita; al terminar, la sonrisa serena. El sting entra encima en 5128
  // y la pantalla final (5158–5518) se sostiene sobre este mismo plano, oscurecido.
  {
    id: 'p11d-remate', from: 4967, to: TOTAL_FRAMES,
    bg: { ...F5, camera: [C(4967, 720, 1150, 1.06), C(5157, 724, 1150, 1.08)], blur: still(4), dim: still(0.2) },
    layers: aCamara('n5', 4967, 5158, { y: 2260, h: [[4967, 1300], [5157, 1320]], sereno: 5075 }),
    tints: OSCURO,
  },
];

// ------------------------------------------------------------------ cuadros globales → relativos al plano
const shift = (keys: Keys | undefined, d: number): Keys | undefined => keys?.map(([f, v]) => [f - d, v] as [number, number]);

const localize = (s: LayeredShot): LayeredShot => {
  const d = s.from;
  return {
    ...s,
    bg: { ...s.bg, camera: s.bg.camera.map((c) => ({ ...c, frame: c.frame - d })), blur: shift(s.bg.blur, d), dim: shift(s.bg.dim, d) },
    layers: s.layers.map((l) =>
      l.kind === 'figure'
        ? { ...l, cuts: l.cuts.map(([f, n]) => [f - d, n] as [number, string]), x: shift(l.x, d)!, y: shift(l.y, d)!, k: shift(l.k, d)!, rot: shift(l.rot, d), opacity: shift(l.opacity, d), grade: shift(l.grade, d) }
        : { ...l, x: shift(l.x, d)!, y: shift(l.y, d)!, k: shift(l.k, d)!, rot: shift(l.rot, d), opacity: shift(l.opacity, d) },
    ),
    tints: s.tints?.map((t) => ({ ...t, opacity: shift(t.opacity, d)! })),
    lights: s.lights?.map((l) => ({ ...l, opacity: shift(l.opacity, d)!, radius: typeof l.radius === 'number' ? l.radius : shift(l.radius, d)! })),
    shade: shift(s.shade, d),
    shaft: shift(s.shaft, d),
    grade: shift(s.grade, d),
    dips: s.dips?.map((f) => f - d),
  };
};

export const shots: LayeredShot[] = raw.map(localize);

/** Punto del celular en pantalla al empezar el «pum» (p11b): de ahí crece el inserto de la app. */
export const PHONE_POINT = { x: 545, y: 1360 };

/**
 * Dónde van los subtítulos (regla de HIST-007: que no tapen caras ni objetos importantes).
 * Por defecto arriba (y 300): las figuras de medio cuerpo tienen la cabeza por debajo de y ≈ 600, así que arriba
 * solo queda la pared o el cielo. Excepciones, en cuadros globales:
 * - el gancho (P1): y 470, debajo del título y del aviso;
 * - los subtítulos de los insertos de la cartilla («una cartilla») y del bolso («la cartilla se asomaba»), que
 *   ocupan la parte alta: abajo (se decide por el cuadro donde entra cada subtítulo).
 * Durante el inserto de la app van abajo, en caja oscura (lo decide Composition).
 */
export const captionAt: Array<[number, number, { top: number } | 'bottom']> = [
  [0, 143, { top: 470 }],
  [2790, 2818, 'bottom'],
  [3142, 3186, 'bottom'],
];
