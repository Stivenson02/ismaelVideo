import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getStory } from './stories';

// Estudio de grabación: lee las tomas de la sección «Prueba de grabación con tu voz»
// del documento de voz (<historia>-voz.md) y guarda las grabaciones en local.

export type TakeParagraph = { lines: string[]; text: string };
export type Take = { number: number; title: string; time: string; scene: string; tone: string; paragraphs: TakeParagraph[]; words: number };
export type TakeVersion = { file: string; version: number; seconds: number; savedAt: string };
export type TakeState = { versions: TakeVersion[]; approved?: string; note?: string };
export type StudioState = { prefix: string; takes: Record<string, TakeState> };

const root = process.cwd();
export const recordingsDir = path.join(root, 'public/assets/audio/narration/prueba-voz');

export function isStoryCode(code: string) {
  return /^HIST-\d{3}$/.test(code);
}

/** Documento de voz de la historia: el del episodio con el sufijo -voz. */
async function voiceDocument(code: string) {
  const story = await getStory(code);
  if (!story) return null;
  const file = story.document.replace(/\.md$/, '-voz.md');
  try {
    return { story, file, markdown: await readFile(path.join(root, file), 'utf8') };
  } catch {
    return null;
  }
}

const field = (block: string[], name: string) =>
  block.find((line) => line.startsWith(`**${name}:**`))?.replace(`**${name}:**`, '').trim() ?? '';

/** Quita las marcas del documento para contar palabras: [L01], *(pausa)*, comillas. */
const spoken = (text: string) => text.replace(/\[L\d+\]/g, '').replace(/\*\(pausa\)\*/g, '').replace(/[«»…*]/g, ' ');

export function parseTakes(markdown: string): Take[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Prueba de grabación/i.test(line));
  if (start === -1) return [];
  let end = lines.findIndex((line, i) => i > start && /^##\s+/.test(line));
  if (end === -1) end = lines.length;
  const section = lines.slice(start, end);

  const takes: Take[] = [];
  let block: string[] | null = null;
  const flush = () => {
    if (!block) return;
    const heading = block[0].replace(/^###\s+/, '');
    const number = Number(heading.match(/Toma\s+(\d+)/i)?.[1] ?? takes.length + 1);
    const title = heading.replace(/^Toma\s+\d+\s*·\s*/i, '');
    const paragraphs = block
      .filter((line) => line.startsWith('> ') && line.length > 2)
      .map((line) => {
        const text = line.slice(2).trim();
        return { lines: [...text.matchAll(/\[(L\d+)\]/g)].map((m) => m[1]), text };
      });
    const words = paragraphs.reduce((sum, p) => sum + spoken(p.text).split(/\s+/).filter(Boolean).length, 0);
    takes.push({ number, title, time: field(block, 'Tiempo en el video'), scene: field(block, 'En pantalla'), tone: field(block, 'Cómo decirlo'), paragraphs, words });
    block = null;
  };
  for (const line of section) {
    if (/^###\s+/.test(line)) {
      flush();
      block = [line];
    } else if (block) {
      block.push(line);
    }
  }
  flush();
  return takes;
}

export async function getStudio(code: string) {
  if (!isStoryCode(code)) return null;
  const doc = await voiceDocument(code);
  if (!doc) return null;
  const takes = parseTakes(doc.markdown);
  if (!takes.length) return null;
  // Prefijo de los archivos, tal como lo pide el documento: `13-nadie-me-ve-toma-01.wav`.
  const prefix = doc.markdown.match(/`([a-z0-9-]+)-toma-01\.wav`/)?.[1] ?? code.replace('HIST-', '').replace(/^0/, '');
  return { story: doc.story, voiceFile: doc.file, takes, prefix };
}

const stateFile = (prefix: string) => path.join(recordingsDir, `${prefix}-tomas.json`);
const pad = (n: number) => String(n).padStart(2, '0');
export const takeFile = (prefix: string, take: number, version?: number) =>
  `${prefix}-toma-${pad(take)}${version ? `-v${version}` : ''}.wav`;

export async function readState(prefix: string): Promise<StudioState> {
  try {
    return JSON.parse(await readFile(stateFile(prefix), 'utf8')) as StudioState;
  } catch {
    return { prefix, takes: {} };
  }
}

async function writeState(state: StudioState) {
  await mkdir(recordingsDir, { recursive: true });
  await writeFile(stateFile(state.prefix), `${JSON.stringify(state, null, 2)}\n`, 'utf8');
}

/** Guarda una versión nueva de la toma (nunca sobrescribe las anteriores). */
export async function saveVersion(prefix: string, take: number, data: Buffer, seconds: number) {
  await mkdir(recordingsDir, { recursive: true });
  const state = await readState(prefix);
  const existing = await readdir(recordingsDir);
  const entry = state.takes[take] ?? { versions: [] };
  let version = Math.max(0, ...entry.versions.map((v) => v.version)) + 1;
  while (existing.includes(takeFile(prefix, take, version))) version += 1;
  const file = takeFile(prefix, take, version);
  await writeFile(path.join(recordingsDir, file), data);
  entry.versions.push({ file, version, seconds: Math.round(seconds * 100) / 100, savedAt: new Date().toISOString() });
  state.takes[take] = entry;
  await writeState(state);
  return state;
}

/** Aprueba una versión: la copia como el archivo final de la toma (`…-toma-01.wav`). */
export async function approveVersion(prefix: string, take: number, file: string | null) {
  const state = await readState(prefix);
  const entry = state.takes[take] ?? { versions: [] };
  if (file) {
    if (!entry.versions.some((v) => v.file === file)) throw new Error('Versión no encontrada');
    await copyFile(path.join(recordingsDir, file), path.join(recordingsDir, takeFile(prefix, take)));
    entry.approved = file;
  } else {
    delete entry.approved;
  }
  state.takes[take] = entry;
  await writeState(state);
  return state;
}

export async function saveNote(prefix: string, take: number, note: string) {
  const state = await readState(prefix);
  const entry = state.takes[take] ?? { versions: [] };
  entry.note = note.slice(0, 2000);
  state.takes[take] = entry;
  await writeState(state);
  return state;
}
