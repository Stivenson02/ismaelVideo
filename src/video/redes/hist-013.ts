import type { LaminaDiosOye } from './DiosOyeCarrusel';

// HIST-013 · Dios oye Cap 1 «Siento que nadie me ve»: textos de las 8 láminas, tal cual docs/dios-oye/nadie-me-ve-redes.md §1.
// Artes R1–R5 aprobados el 2026-12-01 y copiados a public/assets/concepts/dios-oye/nadie-me-ve/redes/.

const REDES_DIR = 'assets/concepts/dios-oye/nadie-me-ve/redes';
const art = (id: string): string | undefined => (ARTES_LISTOS.includes(id) ? `${REDES_DIR}/${id}.png` : undefined);

/** IDs de los artes ya aprobados y copiados a REDES_DIR. */
const ARTES_LISTOS: string[] = ['R1', 'R2', 'R3', 'R4', 'R5'];

export const CARRUSEL_HIST_013: LaminaDiosOye[] = [
  { tipo: 'gancho', dolor: 'Siento que ==nadie me ve==', artId: 'R1', art: art('R1') },
  {
    tipo: 'texto',
    frase: 'Es el ==cansancio de no contar==.',
    cuerpo: 'Escribiste en el grupo hace dos horas… y nadie respondió. De salir en la foto, pero en la orilla.',
  },
  {
    tipo: 'arte',
    frase: 'Agar huyó ==sola== al desierto.',
    cuerpo: 'Era una sierva extranjera. Nadie la llamaba por su nombre: decían «mi sierva».',
    artId: 'R2',
    art: art('R2'),
  },
  {
    tipo: 'arte',
    frase: 'La llamó ==por su nombre==.',
    cuerpo: 'Junto a una fuente, el ángel de Jehová la halló. Y lo primero que hizo fue llamarla por su nombre.',
    artId: 'R3',
    art: art('R3'),
  },
  {
    tipo: 'cita',
    cita: 'Tú eres ==Dios que ve==',
    referencia: 'GÉNESIS 16:13',
    cuerpo: 'La mujer a la que nadie llamaba por su nombre le dio un nombre a Dios.',
  },
  {
    tipo: 'arte',
    frase: 'Aunque nadie responda tu mensaje, ==hay Alguien que ya te escuchó==.',
    cuerpo: 'El Dios de Agar mira personas. Y sabe cómo te llamas.',
    artId: 'R4',
    bajar: 110, // el odre está a media altura: si baja más, entra en el degradado del texto
    art: art('R4'),
  },
  {
    tipo: 'capitulo',
    frase: 'El capítulo completo está ==en YouTube==',
    capitulo: 'Siento que nadie me ve',
    programa: 'DIOS OYE - CAP 1',
    pregunta: '¿Alguna vez sentiste que nadie te veía?',
  },
  { tipo: 'invitacion', artId: 'R5', art: art('R5'), pantalla: 'assets/brand/app-screens/lectura-genesis-16.png', badge: 'assets/brand/google-play-badge-es.png' },
];
