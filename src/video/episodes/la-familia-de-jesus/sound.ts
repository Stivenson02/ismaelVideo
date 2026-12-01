import { valueAt, type Keys } from '../../stage/layered';

// HIST-009 · música y efectos (plan docs/plans/HIST-009-plan.md, tarea 4; hoja de §7 de la preproducción).
// Licencias en docs/youtube/MUSICA.md §10–§11. Los archivos viven fuera de git
// (public/assets/audio/music/ y public/assets/audio/sfx/terceros/): el render solo funciona en esta máquina.
// Los efectos se clasificaron por título y NADIE LOS HA ESCUCHADO: quedan marcados para la revisión.
// No se usan s22-campanas-iglesia ni los archivos «no son lo que se buscaba» de MUSICA.md §11.
// Todos los cuadros son globales; `level` es la ganancia lineal. La voz va siempre a volumen 1.
// Niveles calculados por RMS medido de cada archivo (lección de HIST-008), no por oído. Objetivo: voz ≈ −20/−24 dBFS,
// música ≈ −40/−45 de cama y ≈ −36 en el pico, efectos puntuales ≈ −32/−36, ambientes ≈ −46/−50.
// `trimBefore` (cuadros a 30 fps) salta el silencio inicial, medido con silencedetect (−45 dB):
// teclado: primer golpe en 0,64 s → 19; golpe suave: 0,20 s → 6; pergamino: crujido continuo desde 1,77 s → 53;
// campanita: 0,08 s → 2; M15: 1,5 s de silencio → 44 (como en Zaqueo).
// Ajuste tras medir el render (RMS por tramo): M15 de cama 0,17 → 0,25 (quedaba a −48 dBFS), viento 0,1 → 0,3
// (quedaba a −60) y campanita 0,2 → 0,15 (cola a −31).

export type Cue = {
  id: string;
  file: string;
  from: number;
  to: number;
  /** Cuadros del archivo que se saltan al empezar (selección del fragmento). */
  trimBefore?: number;
  level: Keys;
};

const MUSIC = 'assets/audio/music';
const SFX = 'assets/audio/sfx/terceros';

const M15 = `${MUSIC}/m15-nostalgia-autumn-memory-165948.mp3`; // Pixabay · nostalgia
const TOQUE = `${SFX}/s13-toque.wav`;
const TECLADO = `${SFX}/s13-toque-teclado-celular.mp3`;
const CAMPANITA = `${SFX}/s22-campanita-mano-45292.mp3`;
const SINCOPA = `${SFX}/s18-sincopa-suave-47274.mp3`;

/** Un golpe corto que se apaga en sus últimos cuadros. */
const hit = (id: string, file: string, from: number, frames: number, level: number, trimBefore?: number): Cue => ({
  id,
  file,
  from,
  to: from + frames,
  trimBefore,
  level: [[from, level], [from + frames - 5, level], [from + frames - 1, 0]],
});

export const cues: Cue[] = [
  // G1 · toques del celular: «pero» (66), arrastre en «recortamos» (104), recorte confirmado (124). Sin música.
  hit('S13 toque (esquina)', TOQUE, 66, 8, 0.25),
  hit('S13 teclado (arrastre)', TECLADO, 104, 10, 0.8, 19),
  hit('S12 golpe suave (recorte)', `${SFX}/s12-golpe-corto-suave-44138.mp3`, 124, 12, 0.4, 6),

  // P2 · el pergamino se desenrolla (140–196).
  { id: 'S21 pergamino', file: `${SFX}/s21-pergamino-crujir-57668.mp3`, from: 140, to: 198, trimBefore: 53, level: [[140, 0], [144, 0.4], [188, 0.4], [197, 0]] },

  // P3 · cuatro notas en los cuatro medallones (395, 400, 405, 410); la última suena entera.
  hit('S22 campanita Tamar', CAMPANITA, 395, 6, 0.15, 2),
  hit('S22 campanita Rahab', CAMPANITA, 400, 6, 0.15, 2),
  hit('S22 campanita Rut', CAMPANITA, 405, 6, 0.15, 2),
  hit('S22 campanita Urías', CAMPANITA, 410, 22, 0.15, 2),

  // P4a–P4c · un acento corto por nombre.
  hit('S18 acento Tamar', SINCOPA, 433, 18, 0.22),
  hit('S18 acento Rahab', SINCOPA, 503, 18, 0.22),
  hit('S18 acento Rut', SINCOPA, 622, 18, 0.22),

  // P5b · viento muy bajo, sin música.
  { id: 'S06 viento (azotea)', file: `${SFX}/s06-viento-ambiente-159611.mp3`, from: 829, to: 920, level: [[829, 0], [837, 0.3], [905, 0.3], [919, 0]] },

  // P6a · un roce de páginas en «escribió» (1015).
  hit('S21 páginas (escribió)', `${SFX}/s21-paginas-libro-640957.mp3`, 1015, 14, 0.35),

  // P7 · toques del deshacer: «perfecta» (1252) y «nació para» (1271).
  hit('S13 toque (esquina, remate)', TOQUE, 1252, 8, 0.25),
  hit('S13 teclado (deshacer)', TECLADO, 1271, 10, 0.8, 19),

  // M15 · entra baja en 176, casi a cero 765–926 (no suena en P5b), vuelve en 926, pico en 1158 y resuelve hacia 1328.
  {
    id: 'M15 nostalgia',
    file: M15,
    from: 176,
    to: 1330,
    trimBefore: 44,
    level: [[176, 0.25], [765, 0.25], [790, 0.04], [826, 0.04], [829, 0], [920, 0], [926, 0.04], [960, 0.2], [1120, 0.2], [1158, 0.33], [1290, 0.33], [1329, 0]],
  },
];

/** Volumen de una pista en un cuadro global. */
export const cueVolume = (cue: Cue, frame: number) => valueAt(frame, cue.level);
