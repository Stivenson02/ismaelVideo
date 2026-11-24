import { loadFont as loadGeist } from '@remotion/google-fonts/Geist';
import { loadFont as loadLora } from '@remotion/google-fonts/Lora';

/**
 * Paleta «Alba» de la app de Ismael, copiada de `../ismael/src/app/globals.css` (rama dev, 2026-11-23).
 * Si la app cambia su diseño, se actualiza aquí (solo lectura de ese proyecto; ver AGENTS.md).
 */
export const ALBA = {
  bg: '#f7f3ec',
  surface: '#fffdf8',
  surface2: '#efe9dd',
  line: '#e3dbcb',
  ink: '#2b2a27',
  muted: '#6b665c',
  primary: '#4f6b58',
  primaryInk: '#ffffff',
  primarySoft: '#dde7dd',
  accent: '#b78a3c',
  accentSoft: '#f3e6c8',
  accentInk: '#7a5a1e',
  ia: '#075985',
  iaSoft: '#e0f4fd',
  iaInk: '#0c4a6e',
  // Equivalentes de las opacidades de Tailwind que usa la app (border-accent/40, border-ia/30, bg-surface/95…).
  accent40: 'rgba(183, 138, 60, 0.4)',
  ia30: 'rgba(7, 89, 133, 0.3)',
  iaSoft50: 'rgba(224, 244, 253, 0.5)',
  surface95: 'rgba(255, 253, 248, 0.95)',
} as const;

// La app usa Geist para la interfaz y Lora para la lectura (src/app/layout.tsx).
const lora = loadLora('normal', { weights: ['400', '600', '700'], subsets: ['latin'] });
loadLora('italic', { weights: ['400'], subsets: ['latin'] });
const geist = loadGeist('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });

export const SERIF = `${lora.fontFamily}, Georgia, serif`;
export const SANS = `${geist.fontFamily}, system-ui, sans-serif`;

/** Tamaño lógico de la pantalla del celular (como una captura de 390 × 844 a escala 3×). */
export const SCREEN_W = 390;
export const SCREEN_H = 844;
