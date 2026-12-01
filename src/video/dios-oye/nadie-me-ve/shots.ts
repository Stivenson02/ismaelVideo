import { createElement } from 'react';
import { coverZoom, type CameraKey, type Size } from '../../stage/camera';
import type { BgPlane, FigureArt, FigureLayer, Keys, LayeredShot, Light, Tint } from '../../stage/layered';
import type { HandheldSpec, HazeSpec, ParticlesSpec } from '../../stage/effects';
import { loopCuts, spriteArts, type SpriteSet } from '../../stage/sprites';
import { TOTAL_FRAMES } from './story';

// Planos de HIST-013 (Dios oye Cap 1), animatic 16:9. Fuente: el plan aprobado (docs/plans/HIST-013-plan.md) y la hoja de
// animación (docs/dios-oye/nadie-me-ve-preproduccion.md §3) con los respiros D1. AQUÍ TODOS LOS CUADROS SON GLOBALES;
// `localize` los pasa a relativos al plano. Cada plano empieza donde empieza su voz (o un poco antes) y dura hasta el
// siguiente, así que los respiros de D1 los cubre el plano anterior.
// Figuras en `space: 'world'`: x/y = ancla del set (centro inferior) en px del fondo, `h` = alto del bbox en px del fondo;
// se mueven con la cámara. Agar, Ismael y Abraham no mueven la boca: la voz es del narrador.

const VIEW: Size = { width: 1920, height: 1080 };

// ------------------------------------------------------------------ fondos (l0 lejana, l1 cercana)
const fondo = (name: string, size: Size, depths: [number, number]): { size: Size; planes: BgPlane[] } => ({
  size,
  planes: depths.map((depth, i) => ({ src: `assets/backgrounds/${name}/${name}-l${i}.png`, depth })),
});
const CUARTO = fondo('dios-oye-cuarto-iris', { width: 2400, height: 1600 }, [0.7, 1]);
const SHUR = fondo('hist-013-shur', { width: 2880, height: 1920 }, [0.5, 1]);
const CAMP = fondo('hist-013-campamento', { width: 3072, height: 2048 }, [0.6, 1]);
const BEER = fondo('hist-013-beerseba', { width: 3072, height: 2048 }, [0.5, 1]);
const FOTO = { size: { width: 1536, height: 1024 }, src: 'assets/props/hist-013/foto-grupo.png' };

/** Clave de cámara con zoom relativo a la cobertura (`zr` 1 = el encuadre más abierto). */
const cam = (size: Size) => (frame: number, x: number, y: number, zr: number): CameraKey => ({ frame, x, y, zoom: coverZoom(size, VIEW) * zr });
const CC = cam(CUARTO.size);
const CS = cam(SHUR.size);
const CA = cam(CAMP.size);
const CB = cam(BEER.size);
const CF = cam(FOTO.size);

// ------------------------------------------------------------------ sets (de los *.set.json; `h` = alto del bbox)
type Pose = SpriteSet & { h: number };
const set = (dir: string, prefix: string, w: number, hh: number, ax: number, ay: number, frames: string[], h: number): Pose => ({
  dir: `assets/characters/${dir}`, prefix, size: { width: w, height: hh }, anchor: { x: ax, y: ay }, frames, h,
});
const IR1 = set('dios-oye/iris/s1', 's1', 512, 768, 230, 722, ['mira', 'regazo', 'cabeza-baja', 'ventana'], 689);
const IR2 = set('dios-oye/iris/s2', 's2', 512, 768, 256, 750, ['regazo', 'levanta', 'mira', 'relaja'], 702);
const AG1 = set('hist-013/agar/s1', 's1', 512, 768, 256, 757, ['abajo', 'parpadeo', 'reojo', 'herida'], 717);
const AG2W = set('hist-013/agar/s2', 's2', 512, 768, 258, 749, ['camina', 'mira-atras', 'vientre', 'sigue'], 721);
const AG3 = set('hist-013/agar/s3', 's3', 418, 627, 208, 627, ['rendida', 'parpadeo', 'levanta', 'sorpresa', 'escucha', 'responde'], 613);
const AG4 = set('hist-013/agar/s4', 's4', 512, 768, 256, 757, ['alivio', 'parpadeo', 'mira-arriba', 'serena'], 737);
const AGV1 = set('hist-013/agar/v1', 'v1', 512, 768, 248, 747, ['viento-1', 'viento-2', 'viento-3', 'viento-4'], 728);
const AGV2 = set('hist-013/agar/v2', 'v2', 512, 768, 257, 753, ['viento-1', 'viento-2', 'viento-3', 'viento-4'], 736);
const BB1 = set('hist-013/agar-21/s1', 's1', 512, 768, 246, 762, ['camina', 'sacude', 'baja', 'mira'], 744);
const BB2 = set('hist-013/agar-21/s2', 's2', 512, 768, 252, 740, ['abatida', 'parpadeo', 'cubre', 'llora'], 693);
const BB3 = set('hist-013/agar-21/s3', 's3', 418, 627, 200, 605, ['manos', 'alza', 'escucha', 'parpadeo', 'gira', 'asombro'], 581);
const BBV = set('hist-013/agar-21/v1', 'v1', 512, 768, 254, 759, ['viento-1', 'viento-2', 'viento-3', 'viento-4'], 742);
const IS1 = set('hist-013/ismael/s1', 's1', 512, 768, 255, 742, ['debil', 'parpadeo', 'levanta', 'mira-arriba'], 665);
const AB1 = set('hist-013/abraham/s1', 's1', 512, 768, 260, 748, ['preocupado', 'cierra', 'baja', 'parpadeo'], 722);
const DESP = set('hist-013/despedida/s1', 's1', 512, 768, 255, 759, ['sostiene', 'hombro', 'miran', 'se-va'], 672);
const AGIS = set('hist-013/agar-ismael/s1', 's1', 512, 768, 256, 753, ['acerca', 'bebe', 'mano', 'alivio'], 693);
// Fase 8 (review-02): Sara con Isaac, el juego y la burla, la discusión.
const SAIS = set('hist-013/sara-isaac/s1', 's1', 512, 768, 256, 751, ['mira', 'acaricia', 'orgullo', 'parpadeo'], 707);
const JUEGO = set('hist-013/juego/s1', 's1', 627, 627, 328, 603, ['corren', 'tropieza', 'burla', 'triste'], 588);
const DISC = set('hist-013/discusion/s1', 's1', 512, 768, 257, 726, ['reclama', 'senala', 'escucha', 'parpadeo'], 663);

/** Piezas de un solo cuadro (1024 × 1536): el ancla es el centro inferior del bbox. */
type Solo = { arts: Record<string, FigureArt>; h: number };
const solo = (src: string, ax: number, ay: number, h: number): Solo => ({
  arts: { solo: { src: `assets/characters/${src}`, anchor: { x: ax, y: ay }, size: { width: 1024, height: 1536 } } }, h,
});
const ISB = solo('hist-013/ismael/base.png', 512, 1536, 1525); // medio cuerpo: solo en planos cercanos (C1)
const ANGEL = solo('angel/angel-warm-backlit-silhouette.png', 499, 1536, 1521);

// ------------------------------------------------------------------ ayudantes
type Cuts = Array<[number, string]>;
const still = (v: number): Keys => [[0, v]];

/** Figura en coordenadas del fondo; `h` = alto del bbox en px del fondo. */
const fig = (p: Pose | Solo, cuts: Cuts, o: { x: Keys | number; y: Keys | number; h: Keys | number } & Partial<Omit<FigureLayer, 'x' | 'y' | 'k'>>): FigureLayer => {
  const { x, y, h, ...rest } = o;
  const keys = (v: Keys | number): Keys => (typeof v === 'number' ? still(v) : v);
  const arts = 'arts' in p ? p.arts : spriteArts(p);
  return { kind: 'figure', arts, cuts, breathe: true, space: 'world', dissolve: 3, x: keys(x), y: keys(y), k: keys(h).map(([f, v]) => [f, v / p.h]), ...rest };
};
const one = (f: number): Cuts => [[f, 'solo']];
/** Parpadeos de 3 cuadros sobre una pose base (sets con cuadro `parpadeo`). */
const blinks = (base: string, ...at: number[]): Cuts => at.flatMap((f) => [[f, 'parpadeo'], [f + 3, base]] as Cuts);
const sorted = (...cuts: Cuts[]): Cuts => cuts.flat().sort((a, b) => a[0] - b[0]);
/** Bucle de viento: un dibujo cada `hold` cuadros, fundido de 2 entre dibujos (ANIMACION-POR-CAPAS §8.6). */
const viento = (p: Pose, from: number, to: number, hold = 4): Cuts => loopCuts(p.frames, from, to, { hold, pingpong: true });

// Luz y color (Remotion, no arte)
const tint = (color: string, opacity: Keys, blend: Tint['blend'] = 'normal'): Tint => ({ color, opacity, blend });
const WARM = 'rgb(255, 176, 96)';
const GOLD = 'rgb(255, 206, 130)';
const NIGHT = 'rgb(10, 14, 44)';
const DAWN = 'rgb(120, 140, 210)';
/** El cuarto de noche: azul y la luz fría del celular sobre Iris. */
const NOCHE_CUARTO: Tint[] = [tint(NIGHT, still(0.18), 'multiply')];
const celular = (x: number, y: number, from: number, to: number, base = 0.3): Light => ({
  x, y, radius: 340, color: 'rgb(150, 190, 255)', blend: 'screen',
  opacity: Array.from({ length: Math.ceil((to - from) / 9) + 1 }, (_, i): [number, number] => [from + i * 9, base + (Math.sin(i * 2.1) * 0.5 + 0.5) * 0.06]),
});

// Ambiente (docs/technical/EFECTOS-DE-AMBIENTE.md); los efectos usan cuadros relativos y px de la ventana.
const dust = (opacity = 0.5, area?: ParticlesSpec['area']): ParticlesSpec => ({ kind: 'dust', opacity, count: 50, area, seed: 'polvo', behind: true });
const sand = (opacity = 0.55, speed = 1): ParticlesSpec => ({ kind: 'sand', opacity, speed, area: { x: 0, y: 760, w: 1920, h: 320 }, seed: 'arena' });
const sparkle = (area: ParticlesSpec['area'], opacity = 0.7): ParticlesSpec => ({ kind: 'sparkle', opacity, area, seed: 'agua', count: 30 });
const HEAT = (y0: number, y1: number, strength = 5): HazeSpec => ({ y0, y1, strength, kind: 'heat' });
const hand = (amp: number, seed: string): HandheldSpec => ({ amp, seed, period: 160 });

// ------------------------------------------------------------------ planos (cuadros globales)
const IRIS_X = 1150;
const IRIS_Y = 1730;
const IRIS_H = 1100;

const raw: LayeredShot[] = [
  // H1 · gancho (0–454): 3 s del chat sin voz (D1); push-in al hombro de Iris. El chat se dibuja en Composition.
  {
    id: 'h1-chat', from: 0, to: 455,
    bg: { ...CUARTO, camera: [CC(0, 1200, 800, 1.0), CC(454, 1250, 760, 1.12)] },
    layers: [fig(IR1, [[0, 'mira']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: NOCHE_CUARTO, lights: [celular(1240, 470, 0, 455)],
    particles: [dust(0.35, { x: 1100, y: 0, w: 820, h: 900 })], handheld: hand(3, 'h1'),
  },
  // H2 · título (455–679): plano abierto fijo; el celular baja al regazo; negro breve al final.
  {
    id: 'h2-titulo', from: 455, to: 680,
    bg: { ...CUARTO, camera: [CC(455, 1200, 800, 1.0), CC(679, 1200, 800, 1.02)] },
    layers: [fig(IR1, [[455, 'regazo']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: NOCHE_CUARTO, lights: [celular(1180, 900, 455, 680, 0.22)], particles: [dust(0.3, { x: 1100, y: 0, w: 820, h: 900 })],
    fadeOut: 10,
  },
  // H3 · el dolor (680–1029): paneo por la pared con la sombra de la ventana.
  {
    id: 'h3-pared', from: 680, to: 1030,
    bg: { ...CUARTO, camera: [CC(680, 800, 640, 1.3), CC(1029, 1650, 620, 1.3)] },
    layers: [],
    tints: NOCHE_CUARTO, particles: [dust(0.45, { x: 0, y: 0, w: 1920, h: 1080 })], handheld: hand(3, 'h3'), fadeIn: 8,
  },
  // H4 · «salir en la foto, pero en la orilla» (1030–1237): la foto del grupo y push-in a Iris en la orilla.
  {
    id: 'h4-foto', from: 1030, to: 1238,
    bg: { ...FOTO, camera: [CF(1030, 768, 512, 1.0), CF(1110, 768, 512, 1.0), CF(1237, 1250, 560, 1.45)] },
    layers: [],
    tints: [tint(NIGHT, [[1170, 0], [1237, 0.25]], 'multiply')],
    handheld: hand(3, 'h4'),
  },
  // H5 · «quizá Dios tampoco» (1238–1555): Iris mira la ventana; push-in lento; la luz de la ventana se calienta para el puente.
  {
    id: 'h5-ventana', from: 1238, to: 1556,
    bg: { ...CUARTO, camera: [CC(1238, 1300, 760, 1.05), CC(1555, 1500, 700, 1.22)] },
    layers: [fig(IR1, [[1238, 'ventana']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: [...NOCHE_CUARTO, tint(WARM, [[1500, 0], [1555, 0.4]], 'screen')],
    lights: [celular(1060, 560, 1238, 1556, 0.18), { x: 1700, y: 300, radius: [[1440, 300], [1555, 1100]], color: WARM, opacity: [[1440, 0], [1555, 0.7]] }],
    particles: [dust(0.45, { x: 1200, y: 0, w: 720, h: 900 })], handheld: hand(3, 'h5'),
  },
  // B1 · Agar, sola en Shur (1556–1707): disolvencia de luz; deriva lateral; bucle de viento AG-V1.
  {
    id: 'b1-shur', from: 1556, to: 1708, crossfadeIn: 15,
    bg: { ...SHUR, camera: [CS(1541, 1250, 1000, 1.05), CS(1707, 1480, 1000, 1.05)] },
    layers: [fig(AGV1, viento(AGV1, 1541, 1708), { x: 820, y: 1500, h: 560, dissolve: 2 })],
    tints: [tint(WARM, [[1541, 0.35], [1590, 0]], 'screen')],
    haze: HEAT(300, 470), particles: [sand(0.5)],
  },
  // B2 · la sierva (1708–2109): paneo de Abram y Sarai (pintados en el fondo) a Agar con el cántaro.
  {
    id: 'b2-campamento', from: 1708, to: 2110,
    bg: { ...CAMP, camera: [CA(1708, 1000, 1000, 1.2), CA(1900, 1250, 1000, 1.2), CA(2109, 1950, 1050, 1.25)] },
    layers: [fig(AG1, sorted([[1708, 'abajo']], blinks('abajo', 1990, 2080)), { x: 2350, y: 2150, h: 1200 })],
    particles: [dust(0.35)], handheld: hand(3, 'b2'),
  },
  // B3 · «con desprecio… la afligió» (2110–2379): plano medio fijo; reojo en «desprecio», herida en «la afligió».
  {
    id: 'b3-reojo', from: 2110, to: 2380,
    bg: { ...CAMP, camera: [CA(2110, 2150, 1150, 1.5), CA(2379, 2170, 1150, 1.55)] },
    layers: [fig(AG1, [[2110, 'abajo'], [2241, 'reojo'], [2333, 'herida']], { x: 2350, y: 2150, h: 1200 })],
    particles: [dust(0.3)], handheld: hand(3, 'b3'),
  },
  // B4 · «mi sierva», «tu sierva» (2380–2732): push-in lento; las palabras frías las pone Composition.
  {
    id: 'b4-sierva', from: 2380, to: 2733,
    bg: { ...CAMP, camera: [CA(2380, 2200, 1150, 1.5), CA(2732, 2300, 1080, 1.75)] },
    layers: [fig(AG1, sorted([[2380, 'herida']]), { x: 2350, y: 2150, h: 1200 })],
    tints: [tint('rgb(40, 50, 90)', [[2540, 0], [2600, 0.12]], 'multiply')],
    grade: [[2540, 0], [2600, 0.15]],
    particles: [dust(0.3)],
  },
  // B5 · la huida (2733–2881): paneo con ella por el desierto; cada gesto ≥ 1 s; vientre en «embarazada».
  {
    id: 'b5-huye', from: 2733, to: 2882,
    bg: { ...SHUR, camera: [CS(2733, 1000, 1050, 1.25), CS(2881, 1350, 1050, 1.25)] },
    layers: [fig(AG2W, [[2733, 'camina'], [2772, 'mira-atras'], [2812, 'vientre'], [2852, 'sigue']], { x: [[2733, 1000], [2881, 1330]], y: 1620, h: 820 })],
    haze: HEAT(260, 420), particles: [sand(0.55, 1.2)],
  },
  // B6 · la fuente (2882–3142): Agar rendida junto al agua; primero la sombra larga, luego la silueta del ángel.
  {
    id: 'b6-fuente', from: 2882, to: 3143,
    bg: { ...SHUR, camera: [CS(2882, 1350, 1150, 1.4), CS(3000, 1380, 1150, 1.4), CS(3142, 1550, 1060, 1.35)] },
    layers: [
      fig(AG3, sorted([[2882, 'rendida']], blinks('rendida', 2960, 3080)), { x: 1220, y: 1500, h: 640 }),
      fig(ANGEL, one(2882), { x: 1820, y: 1290, h: 760, breathe: false, opacity: [[3040, 0], [3090, 0.95]], filter: 'brightness(1.05)' }),
    ],
    lights: [
      // la sombra que se alarga en el suelo (oscura, sin figura) y después el contraluz cálido del ángel
      { x: 1250, y: 980, radius: [[3001, 60], [3060, 520]], color: 'rgb(30, 18, 40)', blend: 'normal', opacity: [[3001, 0], [3030, 0.45], [3090, 0.2]] },
      { x: 1500, y: 300, radius: 700, color: GOLD, opacity: [[3040, 0], [3110, 0.45]] },
    ],
    haze: { y0: 600, y1: 820, strength: 9, kind: 'water' }, particles: [sparkle({ x: 700, y: 620, w: 700, h: 180 })],
  },
  // B7 · la primera pregunta (3143–3322): primer plano más abierto (hoja sin ampliar); cita Gn 16:8 a la izquierda.
  {
    id: 'b7-pregunta', from: 3143, to: 3323,
    bg: { ...SHUR, camera: [CS(3143, 1350, 1150, 1.9), CS(3322, 1360, 1140, 1.95)] },
    layers: [fig(AG3, [[3143, 'levanta'], [3200, 'sorpresa']], { x: 1620, y: 1500, h: 640 })],
    lights: [{ x: 1500, y: 200, radius: 800, color: GOLD, opacity: still(0.3) }],
    particles: [sparkle({ x: 0, y: 700, w: 900, h: 300 }, 0.5)],
  },
  // B8 · escucha y responde (3323–3777): el ángel a contraluz a la izquierda, Agar a la derecha; boca cerrada.
  {
    id: 'b8-responde', from: 3323, to: 3778,
    bg: { ...SHUR, camera: [CS(3323, 1400, 1100, 1.55), CS(3777, 1420, 1100, 1.6)] },
    layers: [
      fig(ANGEL, one(3323), { x: 820, y: 1500, h: 900, breathe: false, opacity: still(0.9) }),
      fig(AG3, sorted([[3323, 'escucha']], blinks('escucha', 3420, 3540), [[3669, 'responde']]), { x: 1700, y: 1500, h: 640 }),
    ],
    lights: [{ x: 500, y: 250, radius: 760, color: GOLD, opacity: still(0.4) }],
    particles: [sparkle({ x: 500, y: 760, w: 1000, h: 260 }, 0.5)],
  },
  // B9 · la promesa (3778–4194): push-in muy lento a su cara; Gn 16:11 y «Ismael = Dios oye» (Composition).
  {
    id: 'b9-promesa', from: 3778, to: 4195,
    bg: { ...SHUR, camera: [CS(3778, 1400, 1080, 1.4), CS(4194, 1460, 1000, 1.75)] },
    layers: [fig(AG4, sorted([[3778, 'alivio']], blinks('alivio', 3860, 3990, 4120)), { x: 1650, y: 1640, h: 760 })],
    lights: [{ x: 1500, y: 200, radius: [[3778, 600], [4194, 900]], color: GOLD, opacity: [[3778, 0.25], [4194, 0.4]] }],
    haze: { y0: 700, y1: 900, strength: 8, kind: 'water' },
  },
  // B10 · «Tú eres Dios que ve» (4195–4739): mira arriba y queda serena con el viento (AG-V2); luz cálida que crece;
  // respiro de 2 s tras «él la veía» (D1); elipsis por luz al campamento.
  {
    id: 'b10-dios-que-ve', from: 4195, to: 4740,
    bg: { ...SHUR, camera: [CS(4195, 1450, 1050, 1.5), CS(4739, 1400, 1000, 1.15)], blur: [[4195, 2], [4300, 0]] },
    layers: [
      fig(AG4, [[4195, 'mira-arriba']], { x: 1650, y: 1640, h: 760, opacity: [[4353, 1], [4356, 0]] }),
      fig(AGV2, viento(AGV2, 4353, 4740, 5), { x: 1650, y: 1640, h: 760, dissolve: 2, opacity: [[4353, 0], [4356, 1]] }),
    ],
    lights: [{ x: 1450, y: 120, radius: [[4195, 500], [4700, 1300]], color: GOLD, opacity: [[4195, 0.3], [4700, 0.6]] }],
    tints: [tint(GOLD, [[4690, 0], [4739, 0.55]], 'screen')],
    haze: HEAT(260, 430, 4), particles: [sand(0.35, 0.7)],
  },
  // C1 (review-02, 2026-11-30): C1 se ilustra en cuatro planos (fase 8 de los prompts), anclados a L24 y L25.
  // C1a · pasaron los años (4740–4926): otra luz; Ismael, ya muchacho.
  {
    id: 'c1a-anos', from: 4740, to: 4927, crossfadeIn: 18,
    bg: { ...CAMP, camera: [CA(4722, 1850, 1100, 1.4), CA(4926, 1880, 1090, 1.46)] },
    layers: [fig(ISB, one(4722), { x: 1900, y: 2180, h: 1250 })],
    tints: [tint(GOLD, [[4722, 0.4], [4780, 0]], 'screen'), tint('rgb(255, 214, 170)', still(0.06), 'screen')],
    particles: [dust(0.3)], handheld: hand(3, 'c1a'),
  },
  // C1b · «Sara también tuvo un hijo: Isaac» (4927–5024): Sara con Isaac en brazos, luz de fiesta.
  {
    id: 'c1b-sara-isaac', from: 4927, to: 5025,
    bg: { ...CAMP, camera: [CA(4927, 2300, 1120, 1.5), CA(5024, 2310, 1100, 1.56)] },
    layers: [fig(SAIS, [[4927, 'mira'], [4962, 'acaricia'], [5000, 'orgullo']], { x: 2300, y: 1960, h: 1250 })],
    tints: [tint('rgb(255, 214, 170)', still(0.1), 'screen')],
    particles: [dust(0.3)], handheld: hand(3, 'c1b'),
  },
  // C1c · la fiesta y la burla (5025–5162): corren jugando, Isaac tropieza, Ismael se burla en «Sara vio a Ismael burlándose».
  {
    id: 'c1c-burla', from: 5025, to: 5163,
    bg: { ...CAMP, camera: [CA(5025, 2650, 1350, 1.65), CA(5162, 2700, 1350, 1.72)] },
    layers: [fig(JUEGO, [[5025, 'corren'], [5062, 'tropieza'], [5095, 'burla'], [5138, 'triste']], { x: [[5025, 2520], [5062, 2660]], y: 1700, h: 640, breathe: false })],
    tints: [tint('rgb(255, 214, 170)', still(0.08), 'screen')],
    particles: [dust(0.3)], handheld: hand(3, 'c1c'),
  },
  // C1d · «y le pidió a Abraham que echara a la sierva» (5163–5293): Sara reclama y señala; Abraham baja la cabeza.
  {
    id: 'c1d-discusion', from: 5163, to: 5294,
    bg: { ...CAMP, camera: [CA(5163, 2200, 1130, 1.5), CA(5293, 2220, 1110, 1.58)] },
    layers: [fig(DISC, [[5163, 'reclama'], [5236, 'senala'], [5262, 'escucha']], { x: 2200, y: 1990, h: 1250 })],
    tints: [tint('rgb(60, 50, 80)', still(0.08), 'multiply')],
    particles: [dust(0.25)], handheld: hand(4, 'c1d'),
  },
  // C2a · «A Abraham le dolió mucho» (5294–5337): Abraham solo, cierra los ojos.
  {
    id: 'c2a-dolio', from: 5294, to: 5338,
    bg: { ...CAMP, camera: [CA(5294, 2620, 1100, 1.6), CA(5337, 2620, 1090, 1.64)] },
    layers: [fig(AB1, [[5294, 'cierra'], [5322, 'baja']], { x: 2620, y: 2020, h: 1250 })],
    tints: [tint('rgb(60, 50, 80)', still(0.1), 'multiply')],
  },
  // C2b · la despedida (5338–5569): madrugada (luz en Remotion); el odre al hombro en «le dio a Agar», se va en «la despidió».
  {
    id: 'c2-despedida', from: 5338, to: 5570,
    bg: { ...CAMP, camera: [CA(5338, 1750, 1150, 1.5), CA(5569, 1780, 1130, 1.6)] },
    layers: [fig(DESP, [[5338, 'sostiene'], [5398, 'hombro'], [5445, 'miran'], [5491, 'se-va']], { x: 1750, y: 2160, h: 1150 })],
    tints: [tint(DAWN, still(0.3), 'multiply'), tint('rgb(255, 170, 120)', still(0.08), 'screen')],
    lights: [{ x: 1700, y: 120, radius: 900, color: 'rgb(255, 190, 140)', opacity: still(0.25) }],
    particles: [dust(0.25)],
  },
  // C3 · Beerseba (5570–5941): AG2 camina con el viento (AG2-V1); sacude el odre en «se acabó el agua»; Ismael pequeño.
  {
    id: 'c3-beerseba', from: 5570, to: 5942,
    bg: { ...BEER, camera: [CB(5570, 1500, 1020, 1.0), CB(5849, 1700, 1080, 1.22), CB(5941, 1760, 1080, 1.3)] },
    layers: [
      // Ismael sentado bajo el arbusto (su base es de medio cuerpo: en un plano general se vería el corte)
      fig(IS1, sorted([[5570, 'debil']], blinks('debil', 5700, 5850)), { x: 760, y: 1560, h: 520 }),
      fig(BBV, viento(BBV, 5570, 5888), { x: 1950, y: 2100, h: 1200, dissolve: 2, opacity: [[5885, 1], [5888, 0]] }),
      fig(BB1, [[5888, 'sacude'], [5925, 'baja']], { x: 1950, y: 2100, h: 1200, opacity: [[5885, 0], [5888, 1]] }),
    ],
    haze: HEAT(320, 520, 7), particles: [sand(0.6, 1.3)], handheld: hand(4, 'c3'),
  },
  // C4 · el arbusto (5942–6231): el plano los separa: Ismael débil bajo el arbusto, Agar abatida lejos.
  {
    id: 'c4-arbusto', from: 5942, to: 6232,
    bg: { ...BEER, camera: [CB(5942, 1450, 1050, 1.02), CB(6231, 1480, 1050, 1.1)] },
    layers: [
      fig(IS1, sorted([[5942, 'debil']], blinks('debil', 6040, 6150)), { x: 760, y: 1560, h: 680 }),
      fig(BB2, sorted([[5942, 'abatida']], blinks('abatida', 6090)), { x: 2330, y: 1640, h: 720 }),
    ],
    haze: HEAT(320, 540, 8), particles: [sand(0.5, 1.1)], handheld: hand(6, 'c4'),
  },
  // C5 · «Y lloró» (6232–6299): plano medio fijo; se cubre la cara.
  {
    id: 'c5-lloro', from: 6232, to: 6300,
    bg: { ...BEER, camera: [CB(6232, 2300, 1200, 1.7), CB(6299, 2300, 1190, 1.74)] },
    layers: [fig(BB2, [[6232, 'cubre'], [6262, 'llora']], { x: 2330, y: 1640, h: 720 })],
    grade: still(0.2), handheld: hand(8, 'c5'),
  },
  // C6 · el presente (6300–6485): Iris de espaldas, cabeza baja, en la oscuridad.
  {
    id: 'c6-iris', from: 6300, to: 6486,
    bg: { ...CUARTO, camera: [CC(6300, 1220, 780, 1.15), CC(6485, 1220, 780, 1.18)] },
    layers: [fig(IR1, [[6300, 'cabeza-baja']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: [tint(NIGHT, still(0.32), 'multiply')], particles: [dust(0.3, { x: 1100, y: 0, w: 820, h: 900 })], handheld: hand(3, 'c6'),
  },
  // C7 · «Y oyó Dios» (6486–6971): push-in a Ismael; levanta la cabeza en «Y oyó Dios»; luz que baja, sin figura.
  {
    id: 'c7-oyo', from: 6486, to: 6972,
    bg: { ...BEER, camera: [CB(6486, 900, 1150, 1.4), CB(6971, 850, 1150, 1.7)] },
    layers: [fig(IS1, [[6486, 'debil'], [6558, 'levanta'], [6700, 'mira-arriba']], { x: 760, y: 1560, h: 680 })],
    lights: [{ x: 640, y: 0, radius: [[6540, 200], [6700, 900]], color: GOLD, opacity: [[6540, 0], [6620, 0.55]] }],
    particles: [dust(0.35)],
  },
  // C8 · «¿Qué tienes, Agar? No temas» (6972–7293): la luz llega a Agar; alza la vista en «¿Qué tienes?».
  {
    id: 'c8-no-temas', from: 6972, to: 7294,
    bg: { ...BEER, camera: [CB(6972, 1900, 1150, 1.6), CB(7293, 1950, 1120, 1.7)] },
    layers: [fig(BB3, sorted([[6972, 'manos']], blinks('manos', 7060), [[7188, 'alza'], [7232, 'escucha']]), { x: 2150, y: 1700, h: 700 })],
    lights: [{ x: 1100, y: 0, radius: [[6972, 600], [7293, 1100]], color: GOLD, opacity: [[6972, 0.3], [7293, 0.55]] }],
    particles: [dust(0.35)],
  },
  // C9 · la fuente ya estaba ahí (7294–7671): paneo de revelación de Agar a la fuente; respiro de 1,5 s (D1).
  {
    id: 'c9-fuente', from: 7294, to: 7672,
    bg: { ...BEER, camera: [CB(7294, 1500, 1150, 1.45), CB(7340, 1500, 1150, 1.45), CB(7523, 2420, 1180, 1.5), CB(7671, 2460, 1180, 1.55)] },
    layers: [fig(BB3, sorted([[7294, 'escucha']], blinks('escucha', 7310), [[7340, 'gira'], [7450, 'asombro']]), { x: 1650, y: 1700, h: 700 })],
    lights: [{ x: 1400, y: 560, radius: [[7480, 200], [7600, 600]], color: 'rgb(200, 240, 255)', opacity: [[7480, 0], [7560, 0.4]] }],
    particles: [sparkle({ x: 1150, y: 480, w: 600, h: 220 }, 0.8)],
  },
  // C10 · le da de beber (7672–8059): plano medio junto al agua; push-in muy lento; Gn 21:20 (Composition).
  {
    id: 'c10-beber', from: 7672, to: 8060,
    bg: { ...BEER, camera: [CB(7672, 2300, 1250, 1.55), CB(8059, 2330, 1220, 1.7)] },
    layers: [fig(AGIS, [[7672, 'acerca'], [7740, 'bebe'], [7850, 'mano'], [7892, 'alivio']], { x: 2300, y: 1820, h: 900 })],
    lights: [{ x: 960, y: 100, radius: 900, color: GOLD, opacity: still(0.35) }],
    particles: [sparkle({ x: 1200, y: 600, w: 700, h: 300 }, 0.6)],
  },
  // T1 · lo que dice el texto (8060–8697): Shur sereno, sin figuras; puente de música de 3 s (D1); referencias una a una.
  {
    id: 't1-texto', from: 8060, to: 8698, crossfadeIn: 20,
    bg: { ...SHUR, camera: [CS(8040, 1420, 1050, 1.35), CS(8697, 1500, 1020, 1.15)], blur: [[8120, 0], [8180, 3]], dim: [[8120, 0], [8180, 0.15]] },
    layers: [],
    lights: [{ x: 960, y: 200, radius: 1100, color: GOLD, opacity: still(0.3) }],
    haze: { y0: 560, y1: 800, strength: 8, kind: 'water' }, particles: [sparkle({ x: 600, y: 560, w: 800, h: 220 }, 0.6)],
  },
  // T2 · no estuvo sola (8698–9109): Beerseba general; Agar e Ismael juntos, pequeños; disolvencia de luz al cuarto.
  {
    id: 't2-no-sola', from: 8698, to: 9110,
    bg: { ...BEER, camera: [CB(8698, 1450, 1000, 1.05), CB(9109, 1650, 1000, 1.05)] },
    // Agar e Ismael juntos en plano medio (las bases de cuerpo entero no existen: en pequeño se vería el corte)
    layers: [fig(AGIS, sorted([[8698, 'alivio']]), { x: 2050, y: 2200, h: 1050 })],
    tints: [tint(GOLD, [[9060, 0], [9109, 0.4]], 'screen')],
    haze: HEAT(320, 520, 5), particles: [sand(0.4, 0.8)],
  },
  // T3 · sabe cómo te llamas (9110–9589): el cuarto, push-in lento; Iris levanta el celular en «Y sabe cómo».
  {
    id: 't3-sabe', from: 9110, to: 9590, crossfadeIn: 15,
    bg: { ...CUARTO, camera: [CC(9095, 1200, 800, 1.02), CC(9589, 1220, 770, 1.15)] },
    layers: [fig(IR2, [[9095, 'regazo'], [9465, 'levanta'], [9510, 'mira']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: [tint(NIGHT, still(0.12), 'multiply'), tint(GOLD, [[9095, 0.35], [9140, 0]], 'screen')],
    lights: [celular(1200, 560, 9095, 9590, 0.2)], particles: [dust(0.35, { x: 1100, y: 0, w: 820, h: 900 })], handheld: hand(3, 't3'),
  },
  // A1 · para estos días (9590–9989): el cuarto desenfocado de fondo; el celular con la lectura lo pone Composition.
  {
    id: 'a1-lectura', from: 9590, to: 9990,
    bg: { ...CUARTO, camera: [CC(9590, 1200, 800, 1.1)], blur: still(14), dim: still(0.45) },
    layers: [],
    tints: [tint(NIGHT, still(0.2), 'multiply')],
  },
  // R1 · frase remate (9990–fin): la luz más cálida y el arcoíris pequeño del cristal; sin cámara en mano. El sting y la
  // pantalla final van encima (Composition).
  {
    id: 'r1-remate', from: 9990, to: TOTAL_FRAMES,
    bg: { ...CUARTO, camera: [CC(9990, 1250, 800, 1.05), CC(10213, 1260, 790, 1.1)] },
    layers: [fig(IR2, [[9990, 'relaja'], [10120, 'mira']], { x: IRIS_X, y: IRIS_Y, h: IRIS_H })],
    tints: [tint(NIGHT, still(0.1), 'multiply'), tint(WARM, [[9990, 0.05], [10150, 0.16]], 'screen')],
    lights: [{ x: 1700, y: 260, radius: [[9990, 500], [10150, 1000]], color: WARM, opacity: [[9990, 0.2], [10150, 0.45]] }],
    particles: [{ ...dust(0.4, { x: 1100, y: 0, w: 820, h: 900 }), speed: 0.5 }],
    underlay: (frame) => {
      // el arcoíris pequeño del cristal en la pared, a la izquierda de la ventana, que crece con la luz cálida
      const o = Math.max(0, Math.min(1, (frame - 40) / 90)) * 0.55;
      return o > 0 ? arcoiris(o) : null;
    },
  },
];

/** Mancha de arcoíris suave en la pared (R1): un degradado espectral inclinado, con bordes difusos. */
const arcoiris = (o: number) =>
  createElement('div', {
    style: {
      position: 'absolute', left: 1180, top: 240, width: 260, height: 120, opacity: o, transform: 'rotate(-18deg)', filter: 'blur(10px)',
      mixBlendMode: 'screen', borderRadius: '50%',
      background: 'linear-gradient(90deg, rgba(255,80,80,0.6), rgba(255,180,60,0.6), rgba(255,255,90,0.55), rgba(90,230,120,0.5), rgba(80,160,255,0.55), rgba(170,90,255,0.5))',
    },
  });

// ------------------------------------------------------------------ cuadros globales → relativos al plano
const shift = (keys: Keys | undefined, d: number): Keys | undefined => keys?.map(([f, v]) => [f - d, v] as [number, number]);

const localize = (s: LayeredShot): LayeredShot => {
  // Los planos con fundido de entrada traen claves desde `from − crossfadeIn`: el cuadro 0 del plano sigue siendo `from`.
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

/**
 * Dónde van los subtítulos (que no tapen caras): abajo por defecto. Arriba en los planos donde la cara queda abajo
 * del cuadro (Agar sentada en primer plano). Cuadros globales.
 */
export const captionTop: Array<[number, number]> = [
  [5942, 6300], // C4–C5: Ismael y Agar sentados, caras en la mitad baja
];
