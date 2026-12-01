// HIST-013 · H1: el chat del grupo en el celular de Iris (gancho). Ficción del presente, sin nombres reales.
// Su mensaje queda arriba, de hace dos horas, «Visto por 12» y sin respuesta; debajo llegan mensajes que no son para ella.
// Cuadros globales. Cada llegada suena con un toque muy bajo (sound.ts).

export const CHAT = { from: 0, to: 446, group: 'Los del salón 🎒', unread: 40 };

/** Mensaje de Iris, enviado hace dos horas. */
export const MIO = { text: '¿Alguien quiere ir a caminar el sábado? Yo llevo algo de comer 🙂', time: '9:02 p. m.', seen: 'Visto por 12' };

export type ChatMsg = { at: number; who: string; text: string };

export const MENSAJES: ChatMsg[] = [
  { at: 14, who: 'Santi', text: 'jajaja no puedo con el video 😂' },
  { at: 34, who: 'Vale', text: '¿quién tiene las fotos de ayer?' },
  { at: 52, who: 'Nico', text: 'yo, ya las paso' },
  { at: 70, who: 'Vale', text: 'pásalas al grupo 🙏' },
  { at: 88, who: 'Mafe', text: 'salí horrible en todas 😭' },
  { at: 150, who: 'Santi', text: 'el viernes donde Juancho, ¿o qué?' },
  { at: 228, who: 'Nico', text: 'dale, yo llevo el parlante' },
  { at: 300, who: 'Mafe', text: '¿a qué hora?' },
  { at: 372, who: 'Santi', text: '8 en punto, no lleguen tarde' },
];
