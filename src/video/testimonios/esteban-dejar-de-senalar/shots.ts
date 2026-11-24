import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { BgPlane, FigureLayer, Keys, LayeredShot, Light, PropLayer, Tint } from '../../stage/layered';
import { random } from 'remotion';
import { spriteArts, type SpriteSet } from '../../stage/sprites';
import bocas from './bocas.json';
import { clips } from './story';

// Planos visuales de HIST-007 (animatic por capas). La fuente es la hoja de animación
// (docs/testimonios/esteban-dejar-de-senalar-preproduccion.md §6) y el plan (docs/plans/HIST-007-plan.md).
// AQUÍ TODOS LOS CUADROS SON GLOBALES, como en la hoja; `localize` los pasa a relativos al plano.
// Figuras en pantalla: x/y = ancla del set (centro inferior, el corte de medio cuerpo queda bajo el borde);
// `h` = alto en pantalla de la figura (se convierte a k con el alto del bbox de cada set).
// Esteban narra en off; solo en los tramos «a cámara» (N1–N5, pedido de la persona en review-01) el Esteban
// de hoy habla mirándonos, con la boca sincronizada a su voz (bocas.json, de `ismv_prep.py boca`).
// Los esposos anteriores de la hija no se dibujan.

const VIEW: Size = { width: 1080, height: 1920 };

// ------------------------------------------------------------------ fondos (1440 × 2560, dos capas)
const LIENZO: Size = { width: 1440, height: 2560 };
const fondo = (name: string, far: number): { size: Size; planes: BgPlane[] } => ({
  size: LIENZO,
  planes: [0, 1].map((i) => ({ src: `assets/backgrounds/hist-007-${name}/hist-007-${name}-l${i}.png`, depth: i === 0 ? far : 1 })),
});
const F1 = fondo('iglesia-pequena', 0.3);
const F2 = fondo('despacho', 0.4);
const F3 = fondo('sala-pastor', 0.4);
const F4 = fondo('sala-hija', 0.4);
const F5 = fondo('patio-hoy', 0.4);
const BODA_SIZE: Size = { width: 941, height: 1672 };
const BODA = { size: BODA_SIZE, src: 'assets/props/hist-007/boda.png' };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = el encuadre más abierto: con 1440 × 2560 no deja holgura). */
const C = (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(LIENZO, VIEW) * zr });
const CB = (frame: number, zr: number): CameraKey => ({ frame, x: BODA_SIZE.width / 2, y: BODA_SIZE.height / 2, zoom: coverZoom(BODA_SIZE, VIEW) * zr });

// ------------------------------------------------------------------ sets (de los *.set.json; `h` = alto del bbox)
type Pose = SpriteSet & { h: number };
const CH = 'assets/characters/hist-007';
const set = (who: string, s: string, w: number, hh: number, ax: number, ay: number, frames: string[], h: number): Pose => ({
  dir: `${CH}/${who}/${s}`, prefix: `${who}-${s}`, size: { width: w, height: hh }, anchor: { x: ax, y: ay }, frames, h,
});
const EP1 = set('esteban', 's1', 512, 768, 260, 768, ['sostiene', 'parpadeo', 'senala', 'firme'], 753);
const EP2 = set('esteban', 's2', 512, 768, 256, 760, ['contento', 'parpadeo', 'mira', 'asiente'], 736);
const EP3 = set('esteban', 's3', 418, 627, 210, 627, ['neutro', 'sorpresa', 'angustia', 'humedece', 'baja', 'cierra'], 605);
const EP4 = set('esteban', 's4', 512, 768, 257, 758, ['pensativo', 'parpadeo', 'culpa', 'suspira'], 738);
const EP5 = set('esteban', 's5', 512, 768, 262, 767, ['cruza', 'parpadeo', 'aparta', 'tenso'], 750);
const EP6 = set('esteban', 's6', 512, 768, 266, 768, ['sonrie', 'parpadeo', 'lejos', 'apaga'], 757);
const EP7 = set('esteban', 's7', 512, 768, 260, 754, ['baja', 'levanta', 'abre', 'serena'], 716);
const EP8 = set('esteban', 's8', 512, 768, 262, 756, ['serena', 'parpadeo', 'asiente', 'ora'], 743);
const EP9 = set('esteban', 's9', 512, 768, 256, 755, ['lee', 'parpadeo', 'sonrie', 'ajusta'], 740);
const EJ = set('esteban-joven', 's1', 512, 768, 259, 755, ['ilusion', 'parpadeo', 'sonrie', 'asiente'], 744);
const ES = set('esposa', 's1', 512, 768, 252, 754, ['tranquila', 'parpadeo', 'llora', 'consuela'], 734);
const HJ1 = set('hija-joven', 's1', 418, 627, 209, 621, ['luz', 'pequena', 'seria', 'apagada', 'humedece', 'llora'], 606);
const HJ2 = set('hija-joven', 's2', 512, 768, 255, 756, ['sonrie', 'parpadeo', 'escucha', 'disfruta'], 740);
const HA1 = set('hija-adulta', 's1', 512, 768, 260, 766, ['cansada', 'verguenza', 'llora', 'rota'], 754);
const HA2 = set('hija-adulta', 's2', 512, 768, 258, 763, ['serena', 'parpadeo', 'carino', 'rie'], 747);
const NN = set('nieto-nino', 's1', 512, 768, 265, 764, ['timido', 'parpadeo', 'triste', 'sonrie'], 753);
const PA1 = set('pareja', 's1', 512, 768, 256, 757, ['atienden', 'parpadeo', 'bajan', 'aprietan'], 701);
const PA2 = set('pareja', 's2', 512, 768, 256, 736, ['calma', 'parpadeo', 'asiente', 'respira'], 674);
const FAM = set('familia-hoy', 's1', 512, 768, 256, 714, ['serenos', 'parpadeo', 'sonrien', 'rien'], 609);
// Fase 7 (review-01): la pareja a lo largo de los años, para P3.
const PJ1 = set('pareja-joven', 's1', 512, 768, 256, 768, ['juntos', 'parpadeo', 'se-miran', 'abrazo'], 727);
const PJ2 = set('pareja-joven', 's2', 512, 768, 256, 755, ['vientre', 'parpadeo', 'se-miran', 'manos'], 710);
const PM1 = set('pareja-mayor', 's1', 512, 768, 256, 748, ['juntos', 'parpadeo', 'hombro', 'se-miran'], 698);
// Fase 7: Esteban de hoy a cámara (plano medio corto, 1024 × 1536): la base con la boca cerrada y sus parches.
const EPH: Pose = {
  dir: `${CH}/esteban-narrador`, prefix: 'esteban-narrador', size: { width: 1024, height: 1536 }, anchor: { x: 512, y: 1536 },
  frames: ['base', 'blink', 'face-sereno', 'mouth-entre', 'mouth-a', 'mouth-e', 'mouth-o', 'mouth-f'], h: 1455,
};
const CONG: Pose = { dir: 'assets/props/hist-007/cong', prefix: 'cong', size: { width: 512, height: 768 }, anchor: { x: 247, y: 651 }, frames: ['cuatro', 'nueve', 'quince', 'veinticinco'], h: 403 };
const PIANO: Pose = { dir: 'assets/props/hist-007/piano', prefix: 'piano', size: { width: 512, height: 768 }, anchor: { x: 256, y: 746 }, frames: ['reposan', 'grave', 'agudo', 'acorde'], h: 639 };

// ------------------------------------------------------------------ ayudantes
type Cuts = Array<[number, string]>;
const still = (v: number): Keys => [[0, v]];
const BOTTOM = 1960; // ancla 40 px bajo el borde: el corte de medio cuerpo no se ve

/** Figura de medio cuerpo; `h` en px de pantalla (o de lienzo con `space: 'world'`). */
const fig = (p: Pose, cuts: Cuts, o: { x: Keys; h: Keys; y?: Keys } & Partial<Omit<FigureLayer, 'x' | 'y' | 'k'>>): FigureLayer => {
  const { x, h, y, ...rest } = o;
  return { kind: 'figure', arts: spriteArts(p), cuts, breathe: true, x, y: y ?? still(BOTTOM), k: h.map(([f, v]) => [f, v / p.h]), ...rest };
};
/** Parpadeos de 3 cuadros sobre un cuadro base. */
const blinks = (base: string, ...at: number[]): Cuts => at.flatMap((f) => [[f, 'parpadeo'], [f + 3, base]] as Cuts);
const sorted = (...cuts: Cuts[]): Cuts => cuts.flat().sort((a, b) => a[0] - b[0]);
/** Rampa lineal de un valor entre dos cuadros (para repartir un push-in entre sub-planos). */
const ramp = (f0: number, v0: number, f1: number, v1: number) => (f: number) => v0 + ((v1 - v0) * (f - f0)) / (f1 - f0);

const prop = (src: string, crop: PropLayer['crop'], x: Keys, y: Keys, k: Keys, extra: Partial<PropLayer> = {}): PropLayer => ({
  kind: 'prop', src: `assets/props/hist-007/${src}`, size: { width: 1024, height: 1536 }, crop, x, y, k, ...extra,
});
const ALFOMBRA = { x: 0, y: 354, w: 1024, h: 864 };
const BIBLIA = { x: 2, y: 396, w: 1019, h: 790 };

// Luz y color (efectos de Remotion, no arte)
const tint = (color: string, opacity: Keys, blend: Tint['blend'] = 'normal'): Tint => ({ color, opacity, blend });
const WARM = 'rgb(255, 176, 96)';
const GOLD = 'rgb(255, 204, 120)';
const COLD = 'rgb(28, 44, 96)';
const NIGHT = 'rgb(14, 20, 56)';
const MORNING: Tint[] = [tint('rgb(255, 200, 130)', still(0.12), 'screen')];
const WINDOW: Light = { x: 900, y: 380, radius: 760, color: WARM, opacity: still(0.2) };

// Encuadre del despacho con la pareja (P1, P9, P18b): la pareja en primer término a la izquierda.
const ESTEBAN_DESPACHO = { x: still(700), h: still(1150) };
const PAREJA_DESPACHO = { x: still(250), y: still(2090), h: still(1000) };

// P3: cámara continua a través de los cuatro sub-planos (la clave de entrada cubre el fundido).
const p3Cam = (f: number) => C(f, ramp(611, 660, 1032, 780)(f), 1150, 1.08);
const p3Bg = (from: number, to: number, xf: number) => ({ ...F1, camera: [p3Cam(from - xf), p3Cam(to)] });
const P3_TINTS = [tint('rgb(255, 190, 120)', still(0.12), 'screen')];
const PAREJA_P3 = { x: still(730), h: still(1050) };
const CONG_P3 = fig(CONG, [[611, 'cuatro'], [776, 'nueve'], [880, 'quince'], [979, 'veinticinco']], {
  space: 'world', x: still(360), y: still(1560), h: [[611, 330], [979, 400]], breathe: false, dissolve: 6,
});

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
 * Esteban de hoy hablando a cámara: cuerpo (base), sonrisa serena opcional, boca y parpadeo, todos con el mismo
 * ancla y la misma escala, así que los parches caen exactos. La cabeza queda bajo y ≈ 570 para dejar arriba el
 * subtítulo (y 300) y el texto del cierre.
 */
const aCamara = (seed: string, from: number, to: number, o: { y: number; h: Keys; sereno?: number }): FigureLayer[] => {
  const place = { x: still(540), y: still(o.y), h: o.h };
  return [
    fig(EPH, [[from, 'base']], place),
    ...(o.sereno ? [fig(EPH, [[from, 'face-sereno']], { ...place, opacity: [[o.sereno, 0], [o.sereno + 10, 1]] })] : []),
    fig(EPH, mouthCuts(from, to), place),
    fig(EPH, blinkCuts(seed, from, o.sereno ?? to), place),
  ];
};
/** Fondo de los tramos a cámara: el despacho de la mañana, un poco desenfocado (como una entrevista). */
const camaraBg = (from: number, to: number) => ({ ...F2, camera: [C(from, 720, 1150, 1.05), C(to, 720, 1150, 1.08)], blur: still(4) });
const CAMARA_Y = 2200;

// ------------------------------------------------------------------ planos (cuadros globales)
const raw: LayeredShot[] = [
  // P1 · gancho (0–158): con la Biblia en la mano, señala a la pareja; título en pantalla.
  {
    id: 'p01-gancho', from: 0, to: 159,
    bg: { ...F2, camera: [C(0, 720, 1150, 1.0), C(150, 720, 1150, 1.08)] },
    layers: [
      fig(EP1, sorted([[0, 'sostiene'], [58, 'senala'], [103, 'firme']], blinks('sostiene', 30), blinks('firme', 140)), { ...ESTEBAN_DESPACHO, h: [[0, 1150], [158, 1200]] }),
      fig(PA1, [[0, 'atienden'], [75, 'bajan'], [109, 'aprietan']], { ...PAREJA_DESPACHO, h: [[0, 1000], [158, 1040]], dissolve: 3 }),
    ],
  },
  // P2 · la iglesia pequeña (159–610): Esteban joven ante la puerta; las primeras cuatro personas; el rayo cálido.
  {
    id: 'p02-iglesia', from: 159, to: 611,
    bg: { ...F1, camera: [C(159, 720, 1100, 1.0), C(360, 720, 1100, 1.05), C(520, 760, 1080, 1.08), C(600, 760, 1060, 1.1)] },
    layers: [
      fig(CONG, [[159, 'cuatro']], { space: 'world', x: still(450), y: still(1560), h: still(330), breathe: false, opacity: [[497, 0], [509, 1]] }),
      fig(EJ, sorted([[159, 'ilusion'], [265, 'sonrie'], [418, 'asiente'], [470, 'ilusion']], blinks('ilusion', 215, 540), blinks('sonrie', 340)), { x: [[159, 820], [600, 840]], h: [[159, 1050], [600, 1110]] }),
    ],
    shaft: [[548, 0], [600, 0.55]],
  },
  // P3 · la familia (611–1032), en cuatro tiempos que se funden (review-01): Esteban joven con las primeras
  // personas; recién casados; esperando a su hija, con la luz cálida en «nació mi hija»; ya mayores, con la
  // congregación crecida detrás. La pareja va a la derecha (la hoja de los recién casados toca el borde derecho
  // de su celda: así ese corte queda fuera de cuadro) y la congregación a la izquierda, como en P2.
  {
    id: 'p03a-familia', from: 611, to: 694, crossfadeIn: 10,
    bg: p3Bg(611, 694, 10),
    layers: [CONG_P3, fig(EJ, sorted([[611, 'sonrie']], blinks('sonrie', 660)), { x: still(800), h: still(1060) })],
    tints: P3_TINTS,
  },
  {
    id: 'p03b-recien-casados', from: 694, to: 776, crossfadeIn: 12,
    bg: p3Bg(694, 776, 12),
    layers: [CONG_P3, fig(PJ1, sorted([[694, 'juntos'], [730, 'se-miran'], [754, 'abrazo']], blinks('juntos', 710)), { ...PAREJA_P3, dissolve: 5 })],
    tints: P3_TINTS,
  },
  {
    id: 'p03c-embarazo', from: 776, to: 880, crossfadeIn: 12,
    bg: p3Bg(776, 880, 12),
    layers: [CONG_P3, fig(PJ2, sorted([[776, 'vientre'], [812, 'se-miran'], [846, 'manos']], blinks('vientre', 795)), { ...PAREJA_P3, dissolve: 5 })],
    tints: P3_TINTS,
    lights: [{ x: 640, y: 1250, radius: 760, color: WARM, opacity: [[795, 0], [805, 0.45], [840, 0.22]] }],
  },
  {
    id: 'p03d-mayores', from: 880, to: 1033, crossfadeIn: 14,
    bg: p3Bg(880, 1033, 14),
    layers: [CONG_P3, fig(PM1, sorted([[880, 'juntos'], [925, 'hombro'], [985, 'se-miran']], blinks('juntos', 900)), { ...PAREJA_P3, dissolve: 6 })],
    tints: P3_TINTS,
  },
  // P4 · condenaba (1033–1525): la sentencia, plano medio; reencuadre a la pareja en 1147. Sin app.
  {
    id: 'p04a-sentencia', from: 1033, to: 1526,
    bg: { ...F2, camera: [C(1033, 720, 1150, 1.0), C(1515, 720, 1150, 1.08)] },
    layers: [
      fig(EP1, sorted([[1033, 'firme'], [1291, 'sostiene'], [1471, 'senala'], [1497, 'firme']], blinks('firme', 1100), blinks('sostiene', 1380)), { x: [[1033, 700], [1147, 730]], h: [[1033, 1150], [1147, 1100], [1525, 1150]], ease: true }),
      fig(PA1, [[1033, 'atienden'], [1237, 'bajan'], [1471, 'aprietan']], { x: [[1033, 250], [1147, 290]], y: [[1033, 2090], [1147, 2060]], h: [[1033, 1000], [1147, 1080]], dissolve: 3, ease: true }),
    ],
    tints: [tint(COLD, still(0.12))],
  },
  // P4 · el silencio (1526–1729): plano cerrado sobre Esteban, fijo, tras «les hice daño».
  {
    id: 'p04b-silencio', from: 1526, to: 1730,
    bg: { ...F2, camera: [C(1526, 720, 1150, 1.15)] },
    layers: [fig(EP1, sorted([[1526, 'sostiene']], blinks('sostiene', 1600, 1700)), { x: still(540), y: still(2000), h: still(1450) })],
    tints: [tint(COLD, still(0.16))],
  },
  // P5 · la hija y su piano (1730–1886).
  {
    id: 'p05a-hija', from: 1730, to: 1887,
    bg: { ...F3, camera: [C(1730, 880, 1150, 1.25), C(1880, 880, 1150, 1.33)] },
    layers: [fig(HJ2, sorted([[1730, 'sonrie'], [1860, 'escucha']], blinks('sonrie', 1790)), { x: still(470), h: [[1730, 1200], [1886, 1260]] })],
    tints: [tint('rgb(255, 170, 100)', still(0.1), 'screen')],
  },
  // P5 · inserto de las manos en el piano (1887–1966).
  {
    id: 'p05b-piano', from: 1887, to: 1967,
    bg: { ...F3, camera: [C(1887, 1100, 1050, 1.5)], blur: still(10), dim: still(0.25) },
    layers: [fig(PIANO, [[1887, 'reposan'], [1898, 'grave'], [1913, 'agudo'], [1928, 'acorde'], [1943, 'grave'], [1955, 'agudo']], { x: still(540), y: [[1887, 1600], [1966, 1610]], h: [[1887, 1250], [1966, 1300]], breathe: false })],
    tints: [tint('rgb(255, 170, 100)', still(0.1), 'screen')],
  },
  // P5 · «muy joven encontró el amor» (1967–2397): la luz baja en «cometí un error»; acercamiento en «su soltería».
  {
    id: 'p05c-amor', from: 1967, to: 2398,
    bg: { ...F3, camera: [C(1967, 880, 1150, 1.25), C(2315, 880, 1150, 1.25), C(2381, 880, 1100, 1.33)] },
    layers: [fig(HJ1, [[1967, 'luz']], { x: still(470), h: [[1967, 1250], [2315, 1250], [2381, 1380]] })],
    tints: [tint('rgb(255, 170, 100)', still(0.08), 'screen'), tint('rgb(20, 15, 30)', [[2045, 0], [2055, 0.25], [2075, 0.15], [2140, 0.08]])],
  },
  // P6 · la boda (2398–2496): ilustración a pantalla completa, novios de espaldas.
  { id: 'p06a-boda', from: 2398, to: 2497, bg: { ...BODA, camera: [CB(2398, 1.0), CB(2496, 1.06)] }, layers: [] },
  // P6 · «yo estaba ciego» (2497–2819): contento; en 2598 el plano pierde el color y él mira a otro lado.
  {
    id: 'p06b-ciego', from: 2497, to: 2820,
    bg: { ...F3, camera: [C(2497, 720, 1150, 1.05), C(2598, 720, 1150, 1.05), C(2780, 720, 1100, 1.15)] },
    layers: [
      fig(EP2, sorted([[2497, 'contento'], [2537, 'asiente'], [2559, 'mira'], [2580, 'contento'], [2640, 'mira']], blinks('mira', 2720)), { x: still(540), h: [[2497, 1200], [2598, 1200], [2780, 1420]] }),
    ],
    grade: [[2598, 0], [2618, 0.85]],
    tints: [tint('rgb(60, 66, 82)', [[2598, 0], [2618, 0.2]])],
  },
  // P7 · el rostro apagado (2820–3325): pierde color; una sombra crece en la pared, sin figura.
  {
    id: 'p07-rostro', from: 2820, to: 3326,
    bg: { ...F3, camera: [C(2820, 720, 1150, 1.05), C(3188, 720, 1150, 1.1), C(3325, 720, 1120, 1.16)] },
    layers: [fig(HJ1, [[2820, 'luz'], [2909, 'pequena'], [3015, 'seria'], [3053, 'apagada']], { x: still(450), h: [[2820, 1250], [3188, 1300], [3325, 1420]], grade: [[2909, 0], [3080, 0.6]] })],
    tints: [tint(COLD, [[2820, 0.05], [3200, 0.18]])],
    lights: [{ x: 1010, y: 360, radius: [[3127, 80], [3300, 520]], color: 'rgb(6, 4, 14)', opacity: [[3127, 0], [3200, 0.75], [3325, 0.8]], blend: 'normal' }],
  },
  // P8 · llanto (3326–3415): Esteban llega de la iglesia.
  {
    id: 'p08a-llega', from: 3326, to: 3416,
    bg: { ...F3, camera: [C(3326, 720, 1150, 1.1)] },
    layers: [fig(EP3, [[3326, 'neutro'], [3401, 'sorpresa']], { x: [[3356, 1250], [3376, 560]], h: still(1200), ease: true })],
    tints: [tint(COLD, still(0.18))],
  },
  // P8 · su esposa y su hija, rota en llanto (3416–3529).
  {
    id: 'p08b-mujeres', from: 3416, to: 3530,
    bg: { ...F3, camera: [C(3416, 760, 1150, 1.12)] },
    layers: [
      fig(ES, [[3416, 'llora'], [3500, 'consuela']], { x: still(320), h: still(1050) }),
      fig(HJ1, [[3416, 'seria'], [3454, 'humedece'], [3480, 'llora']], { x: still(760), h: still(1050) }),
    ],
    tints: [tint(COLD, still(0.18))],
  },
  // P8 · angustia (3530–3600).
  { id: 'p08c-angustia', from: 3530, to: 3601, bg: { ...F3, camera: [C(3530, 720, 1150, 1.12)] }, layers: [fig(EP3, [[3530, 'angustia']], { x: still(540), h: still(1250) })], tints: [tint(COLD, still(0.18))] },
  // P8 · primer plano: «yo no podía dejar de mirar su rostro… y la comprendí» (3601–3721).
  {
    id: 'p08d-comprendi', from: 3601, to: 3722,
    bg: { ...F3, camera: [C(3601, 720, 1100, 1.25)], blur: still(4) },
    layers: [fig(EP3, [[3601, 'angustia'], [3634, 'humedece'], [3679, 'baja']], { x: still(540), y: still(2150), h: still(1500), dissolve: 3 })],
    tints: [tint(COLD, still(0.16))],
  },
  // P8 · primer plano de ella en «No la condené» (3722–3789); la luz empieza a calentarse.
  {
    id: 'p08e-ella', from: 3722, to: 3790,
    bg: { ...F3, camera: [C(3722, 760, 1100, 1.25)], blur: still(4) },
    layers: [fig(HJ1, [[3722, 'llora']], { x: still(540), y: still(2150), h: still(1500) })],
    tints: [tint(COLD, [[3722, 0.16], [3846, 0]]), tint(WARM, [[3722, 0], [3846, 0.18]], 'screen')],
  },
  // P8 · él a su lado: «vi en sus ojos el error» (3790–3883).
  {
    id: 'p08f-a-su-lado', from: 3790, to: 3884,
    bg: { ...F3, camera: [C(3790, 740, 1150, 1.12)] },
    layers: [
      fig(EP3, [[3790, 'baja'], [3813, 'cierra']], { x: still(330), h: still(1080) }),
      fig(HJ1, [[3790, 'llora']], { x: still(760), h: still(1080) }),
    ],
    tints: [tint(COLD, [[3722, 0.16], [3846, 0]]), tint(WARM, [[3722, 0], [3846, 0.18]], 'screen')],
  },
  // P8 · «la apoyé en su divorcio» (3884–4078): los tres juntos, luz cálida.
  {
    id: 'p08g-juntos', from: 3884, to: 4079,
    bg: { ...F3, camera: [C(3884, 720, 1150, 1.05), C(4065, 720, 1150, 1.11)] },
    layers: [
      fig(ES, [[3884, 'consuela']], { x: still(230), h: [[3884, 950], [4065, 1005]] }),
      fig(EP3, [[3884, 'cierra']], { x: still(850), h: [[3884, 980], [4065, 1040]] }),
      fig(HJ1, [[3884, 'llora']], { x: still(540), h: [[3884, 980], [4065, 1040]] }),
    ],
    tints: [tint(WARM, still(0.18), 'screen')],
  },
  // P9 · lo que tapé (4079–4383). Re-gancho, sin app. N1: a cámara.
  {
    id: 'p09a-tape', from: 4079, to: 4384,
    bg: camaraBg(4079, 4384),
    layers: aCamara('n1', 4079, 4384, { y: CAMARA_Y, h: [[4079, 1630], [4383, 1680]] }),
    tints: MORNING, lights: [WINDOW],
  },
  // P9 · inserto de la alfombra (4384–4452).
  {
    id: 'p09b-alfombra', from: 4384, to: 4453,
    bg: { ...F2, camera: [C(4384, 720, 2200, 1.4)], blur: still(6), dim: still(0.3) },
    layers: [prop('alfombra.png', ALFOMBRA, still(540), still(1000), [[4384, 1.0], [4452, 1.08]])],
  },
  // N2: a cámara.
  {
    id: 'p09c-esconderlo', from: 4453, to: 4563,
    bg: camaraBg(4453, 4563),
    layers: aCamara('n2', 4453, 4563, { y: CAMARA_Y, h: [[4453, 1650], [4562, 1670]] }),
    tints: MORNING, lights: [WINDOW],
  },
  // P9 · las consejerías (4563–4881): como el gancho, más cerrado y con cortes secos.
  {
    id: 'p09d-consejerias', from: 4563, to: 4703,
    bg: { ...F2, camera: [C(4563, 720, 1150, 1.1)] },
    layers: [
      fig(EP1, sorted([[4563, 'sostiene']], blinks('sostiene', 4640)), { x: still(700), h: still(1240) }),
      fig(PA1, [[4563, 'atienden']], { ...PAREJA_DESPACHO, h: still(1080) }),
    ],
  },
  { id: 'p09e-juzgando', from: 4703, to: 4747, bg: { ...F2, camera: [C(4703, 760, 1150, 1.2)] }, layers: [fig(EP1, [[4703, 'senala']], { x: still(560), h: still(1400) })] },
  { id: 'p09f-pareja', from: 4747, to: 4842, bg: { ...F2, camera: [C(4747, 640, 1400, 1.2)] }, layers: [fig(PA1, [[4747, 'bajan']], { x: still(540), y: still(2000), h: still(1300) })] },
  {
    id: 'p09g-lucharan', from: 4842, to: 4882,
    bg: { ...F2, camera: [C(4842, 720, 1150, 1.1)] },
    layers: [fig(EP1, [[4842, 'firme']], { x: still(700), h: still(1240) }), fig(PA1, [[4842, 'aprietan']], { ...PAREJA_DESPACHO, h: still(1080) })],
  },
  // P10 · el joven de la universidad (4882–5443): el joven no se dibuja. N3 a cámara hasta «Y pensé:»;
  // el pensamiento (en cursiva) vuelve a la dramatización.
  {
    id: 'p10a-joven', from: 4882, to: 5272,
    bg: camaraBg(4882, 5272),
    layers: aCamara('n3', 4882, 5272, { y: CAMARA_Y, h: [[4882, 1630], [5271, 1690]] }),
    tints: MORNING, lights: [WINDOW],
  },
  {
    id: 'p10b-pensamiento', from: 5272, to: 5444,
    bg: { ...F3, camera: [C(5272, 735, 1150, 1.08), C(5430, 740, 1150, 1.12)] },
    layers: [fig(EP4, sorted([[5272, 'pensativo']], blinks('pensativo', 5350)), { x: still(580), h: [[5272, 1300], [5430, 1350]] })],
  },
  // P11 · «no pasó» (5444–5791).
  {
    id: 'p11a-no-paso', from: 5444, to: 5792,
    bg: { ...F3, camera: [C(5444, 720, 1150, 1.05)] },
    layers: [fig(EP5, sorted([[5444, 'tenso'], [5576, 'aparta']], blinks('tenso', 5520), blinks('aparta', 5700)), { x: still(540), h: still(1250) })],
  },
  // P11 · la boda sin él (5792–5870): la ilustración, sin color y alejándose.
  { id: 'p11b-boda', from: 5792, to: 5871, bg: { ...BODA, camera: [CB(5792, 1.06), CB(5870, 1.0)], dim: still(0.15) }, layers: [], grade: still(0.9) },
  {
    id: 'p11c-desacuerdo', from: 5871, to: 5979,
    bg: { ...F3, camera: [C(5871, 720, 1150, 1.05)] },
    layers: [fig(EP5, sorted([[5871, 'cruza']], blinks('cruza', 5930)), { x: still(540), h: still(1250) })],
  },
  // P11 · «y no fui a su boda» (5979–6027): un plano más abierto y quieto.
  { id: 'p11d-no-fui', from: 5979, to: 6028, bg: { ...F3, camera: [C(5979, 720, 1280, 1.0)] }, layers: [fig(EP5, [[5979, 'cruza']], { x: still(540), h: still(950), breathe: false })] },
  // P12 · el nieto (6028–6326): una sonrisa que se apaga.
  {
    id: 'p12-nieto', from: 6028, to: 6327,
    bg: { ...F3, camera: [C(6028, 720, 1150, 1.0), C(6326, 720, 1150, 1.05)] },
    layers: [fig(EP6, sorted([[6028, 'lejos'], [6098, 'sonrie'], [6195, 'lejos'], [6255, 'apaga']], blinks('sonrie', 6150)), { x: still(540), h: [[6028, 1220], [6326, 1280]] })],
  },
  // P13 · el niño creció (6327–6572): el nieto con su mochila; el fondo desenfocado (entre dos casas).
  {
    id: 'p13a-nieto', from: 6327, to: 6573,
    bg: { ...F4, camera: [C(6327, 720, 1280, 1.1)], blur: still(6) },
    layers: [fig(NN, sorted([[6327, 'timido'], [6421, 'sonrie'], [6528, 'triste']], blinks('sonrie', 6470)), { x: still(540), h: still(1150) })],
    tints: [tint(NIGHT, still(0.25))],
  },
  // P13 · la casa en desorden (6573–7097): entrada por la puerta; la hija con los ojos rojos.
  {
    id: 'p13b-casa', from: 6573, to: 7098,
    bg: { ...F4, camera: [C(6573, 500, 1150, 1.0), C(6690, 600, 1150, 1.1)] },
    layers: [fig(HA1, [[6573, 'cansada'], [6721, 'llora'], [6828, 'verguenza'], [6894, 'llora']], { x: still(560), h: [[6573, 1000], [6690, 1200]], opacity: [[6590, 0], [6605, 1]] })],
    tints: [tint(NIGHT, still(0.3))],
  },
  { id: 'p13c-angustia', from: 7098, to: 7181, bg: { ...F4, camera: [C(7098, 760, 1150, 1.12)] }, layers: [fig(EP3, [[7098, 'angustia']], { x: still(540), h: still(1250) })], tints: [tint(NIGHT, still(0.3))] },
  { id: 'p13d-comida', from: 7181, to: 7261, bg: { ...F4, camera: [C(7181, 600, 1150, 1.12)] }, layers: [fig(HA1, [[7181, 'rota']], { x: still(540), h: still(1300) })], tints: [tint(NIGHT, still(0.3))] },
  // P14 · «no la condené: la comprendí» (7261–7903).
  {
    id: 'p14a-comprendi', from: 7261, to: 7435,
    bg: { ...F4, camera: [C(7261, 720, 1150, 1.05)] },
    layers: [
      fig(EP3, [[7261, 'angustia'], [7344, 'baja'], [7389, 'cierra']], { x: still(320), h: still(1050), dissolve: 3 }),
      fig(HA1, [[7261, 'rota']], { x: still(770), h: still(1100) }),
    ],
    tints: [tint(NIGHT, still(0.28))],
  },
  {
    id: 'p14b-corazon', from: 7435, to: 7651,
    bg: { ...F4, camera: [C(7435, 720, 1150, 1.2)], blur: still(4) },
    layers: [fig(EP3, [[7435, 'cierra'], [7570, 'humedece']], { x: still(540), y: still(2100), h: still(1450), dissolve: 3 })],
    tints: [tint(NIGHT, still(0.28))],
  },
  {
    id: 'p14c-la-apoye', from: 7651, to: 7904,
    bg: { ...F4, camera: [C(7651, 720, 1150, 1.05), C(7903, 720, 1150, 1.09)] },
    layers: [
      fig(EP3, [[7651, 'humedece'], [7692, 'baja']], { x: still(320), h: [[7651, 1050], [7903, 1090]], dissolve: 3 }),
      fig(HA1, [[7651, 'llora']], { x: still(770), h: [[7651, 1100], [7903, 1140]] }),
    ],
    tints: [tint(NIGHT, [[7651, 0.28], [7903, 0.12]]), tint(WARM, [[7780, 0], [7903, 0.15]], 'screen')],
    lights: [{ x: 990, y: 390, radius: [[7780, 100], [7903, 700]], color: WARM, opacity: [[7780, 0], [7800, 0.5], [7903, 0.6]] }],
  },
  // P15 · Dios le abre los ojos (7904–8474): la luz entra por la ventana; la letanía con leves empujes. Sin app.
  {
    id: 'p15-ojos', from: 7904, to: 8475,
    bg: { ...F3, camera: [C(7904, 720, 1150, 1.05), C(8077, 720, 1150, 1.08), C(8284, 720, 1150, 1.11), C(8371, 720, 1150, 1.14)] },
    layers: [
      fig(EP7, [[7904, 'baja'], [7991, 'levanta'], [8021, 'abre'], [8077, 'serena']], {
        x: still(540),
        h: [[7904, 1200], [8077, 1245], [8090, 1238], [8284, 1278], [8297, 1270], [8371, 1310], [8384, 1302]],
      }),
    ],
    shaft: [[7991, 0], [8050, 0.6]],
    tints: [tint(COLD, [[7904, 0.15], [8050, 0]]), tint(WARM, [[7991, 0], [8050, 0.22]], 'screen')],
  },
  // P16 · hoy: la familia (8475–8964): fundido a luz dorada; paneo de la familia a Esteban, que ora.
  {
    id: 'p16-hoy', from: 8475, to: 8965, crossfadeIn: 15,
    bg: { ...F5, camera: [C(8475, 720, 1300, 1.0), C(8964, 720, 1300, 1.08)] },
    layers: [
      // La hija a la izquierda, junto a su esposo; la familia a la derecha, entera en cuadro.
      fig(HA2, sorted([[8475, 'serena'], [8706, 'carino'], [8832, 'rie']], blinks('serena', 8600)), { x: [[8475, 250], [8875, 250], [8895, -450]], h: still(980), ease: true }),
      fig(FAM, [[8475, 'serenos'], [8711, 'sonrien'], [8837, 'rien']], { x: [[8475, 700], [8611, 700], [8690, 680], [8875, 680], [8895, -20]], h: [[8475, 880], [8611, 880], [8690, 930]], ease: true }),
      fig(EP8, [[8475, 'serena'], [8899, 'asiente'], [8901, 'ora']], { x: [[8875, 1500], [8895, 560]], h: still(1200), ease: true }),
    ],
    tints: [tint(GOLD, still(0.18), 'screen')],
  },
  // P17 · cómo aconseja hoy (8965–9682): el despacho de mañana; inserto de la Biblia abierta.
  {
    id: 'p17a-consulto', from: 8965, to: 9226,
    bg: camaraBg(8965, 9226),
    layers: aCamara('n4a', 8965, 9226, { y: CAMARA_Y, h: [[8965, 1630], [9225, 1665]] }),
    tints: MORNING, lights: [WINDOW],
  },
  {
    id: 'p17b-biblia', from: 9226, to: 9289,
    bg: { ...F2, camera: [C(9226, 720, 1450, 1.5)], blur: still(8), dim: still(0.2) },
    layers: [prop('biblia.png', BIBLIA, still(540), still(1000), [[9226, 1.0], [9288, 1.05]])],
    tints: MORNING, lights: [WINDOW],
  },
  {
    id: 'p17c-entender', from: 9289, to: 9683,
    bg: camaraBg(9289, 9683),
    layers: aCamara('n4b', 9289, 9683, { y: CAMARA_Y, h: [[9289, 1650], [9682, 1700]] }),
    tints: MORNING, lights: [WINDOW],
  },
  // P18 · mis mañanas y la app (9683–9970): «pum» al celular en 9730; el inserto va encima (AppInsert).
  {
    id: 'p18a-mananas', from: 9683, to: 9971,
    bg: { ...F2, camera: [C(9683, 720, 1150, 1.05)], blur: [[9730, 0], [9740, 10], [9919, 10], [9930, 0]], dim: [[9730, 0], [9740, 0.35], [9919, 0.35], [9930, 0]] },
    layers: [
      fig(EP9, sorted([[9683, 'lee'], [9695, 'sonrie'], [9730, 'ajusta'], [9919, 'lee']], blinks('lee', 9945)), {
        x: still(540),
        // el punto del celular (≈ y 1360) queda fijo mientras crece: ancla = 1360 + 355 · k
        y: [[9730, 1960], [9738, 2176], [9919, 2176], [9930, 1960]],
        h: [[9730, 1250], [9738, 1700], [9919, 1700], [9930, 1250]],
      }),
    ],
    tints: MORNING, lights: [WINDOW],
  },
  // P18 · la pareja del gancho, ahora escuchada (9971–10216): el mismo encuadre de P1.
  {
    id: 'p18b-escucha', from: 9971, to: 10217,
    bg: { ...F2, camera: [C(9971, 720, 1150, 1.04)] },
    layers: [
      fig(EP8, [[9971, 'serena'], [10010, 'asiente'], [10050, 'serena'], [10120, 'asiente'], [10160, 'serena']], { ...ESTEBAN_DESPACHO }),
      fig(PA2, sorted([[9971, 'calma'], [10064, 'asiente'], [10135, 'respira']], blinks('calma', 10030)), { ...PAREJA_DESPACHO, dissolve: 3 }),
    ],
    tints: MORNING, lights: [WINDOW],
  },
  // P19 · el camino (10217–10366): sereno; la Biblia en el escritorio; silencio antes del remate.
  {
    id: 'p19-camino', from: 10217, to: 10367,
    bg: { ...F2, camera: [C(10217, 720, 1150, 1.0), C(10366, 720, 1150, 1.05)] },
    layers: [
      prop('biblia.png', BIBLIA, still(960), still(1250), still(0.32)),
      fig(EP8, sorted([[10217, 'serena']], blinks('serena', 10288)), { x: still(540), h: [[10217, 1200], [10366, 1240]] }),
    ],
    tints: MORNING, lights: [WINDOW],
  },
  // P20 · remate (10367–10533), N5: la frase a cámara; al terminar, la sonrisa serena. El sting entra encima en 10504.
  // Un poco más abajo que los otros tramos: arriba van la frase en pantalla y el aviso.
  {
    id: 'p20-remate', from: 10367, to: 10534,
    bg: camaraBg(10367, 10534),
    layers: aCamara('n5', 10367, 10534, { y: 2240, h: [[10367, 1580], [10533, 1600]], sereno: 10472 }),
    tints: MORNING, lights: [WINDOW],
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

/** Punto del celular en pantalla al empezar el «pum» (p18a): de ahí crece el inserto de la app. */
export const PHONE_POINT = { x: 540, y: 1360 };

/**
 * Dónde van los subtítulos (pedido de la persona en review-01: que no tapen caras ni objetos importantes).
 * Por defecto arriba (y 300): las figuras de medio cuerpo tienen la cabeza por debajo de y ≈ 550, así que arriba
 * solo queda la pared o el techo. Excepciones, en cuadros globales:
 * - P1–P3 (gancho e iglesia): y 470, debajo del título, del aviso y de la cruz de la iglesia;
 * - el inserto del piano (P5): abajo, sobre las teclas, para no tapar las manos.
 * Durante el inserto de la app van abajo, en caja oscura (lo decide Composition).
 */
export const captionAt: Array<[number, number, { top: number } | 'bottom']> = [
  [0, 1033, { top: 470 }],
  [1887, 1967, 'bottom'],
];
