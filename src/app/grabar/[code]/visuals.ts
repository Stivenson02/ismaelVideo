// Cuadros de referencia para el estudio de grabación: fondo + personaje, montados con los artes aprobados.
// Es un boceto para ubicarse al leer, no el encuadre final (ese lo define el plan).

export type Shot = {
  label: string;
  background: string;
  /** Imagen que llena el cuadro sin recortar (pantallas de la app, fotos). */
  insert?: string;
  figures?: { src: string; x: number; height: number; y?: number; flip?: boolean }[];
};

const a = '/assets/';
const bg = (name: string) => `${a}backgrounds/${name}/${name}-full-reference.png`;
const CUARTO = bg('dios-oye-cuarto-iris');
const SHUR = bg('hist-013-shur');
const CAMPAMENTO = bg('hist-013-campamento');
const BEERSEBA = bg('hist-013-beerseba');
const FRANCO_CUARTO = bg('dios-oye-cuarto-franco');
const CENA = bg('hist-017-cena');
const PATIO = bg('hist-017-patio');
const LAGO = bg('hist-017-lago');
const ORILLA = bg('hist-017-orilla');
const c = (path: string) => `${a}characters/${path}.png`;
const iris = (pose: string) => c(`dios-oye/iris/${pose}`);
const agar = (pose: string) => c(`hist-013/agar/${pose}`);
const franco = (pose: string) => c(`dios-oye/franco/${pose}`);
const pedro = (pose: string) => c(`hist-017/pedro/${pose}`);
const criada = (pose: string) => c(`hist-017/criada/${pose}`);
const agar21 = (pose: string) => c(`hist-013/agar-21/${pose}`);

const one = (label: string, background: string, src: string, x = 50, height = 96): Shot => ({ label, background, figures: [{ src, x, height }] });

export const visuals: Record<string, Record<number, Shot[]>> = {
  'HIST-013': {
    1: [one('Iris en la cama, de espaldas', CUARTO, iris('base'), 56, 92), one('El celular en el regazo', CUARTO, iris('s1/s1-regazo'), 50, 100), { label: 'Sus manos y el celular', background: CUARTO, figures: [{ src: `${a}props/dios-oye/iris-manos-celular.png`, x: 50, height: 110, y: 112 }] }],
    2: [{ label: 'La foto del grupo', background: CUARTO, insert: `${a}props/hist-013/foto-grupo.png` }, one('Mira la ventana', CUARTO, iris('s1/s1-ventana'), 50, 100), one('Mira el celular', CUARTO, iris('s1/s1-mira'), 50, 100)],
    3: [one('Agar camina sola', SHUR, agar('s2/s2-camina'), 50, 40), { label: 'El desierto de Shur', background: SHUR }],
    4: [{ label: 'El campamento', background: CAMPAMENTO }, one('Agar mira de reojo', CAMPAMENTO, agar('s1/s1-reojo'), 50, 100), one('Baja la vista', CAMPAMENTO, agar('s1/s1-abajo'), 50, 100)],
    5: [one('Mira atrás', SHUR, agar('s2/s2-mira-atras'), 50, 100), one('La mano en el vientre', SHUR, agar('s2/s2-vientre'), 50, 100), one('Rendida junto a la fuente', SHUR, agar('s3/s3-rendida'), 50, 100)],
    6: [one('Levanta la cabeza', SHUR, agar('s3/s3-levanta'), 50, 100), one('Escucha', SHUR, agar('s3/s3-escucha'), 50, 100), one('Responde', SHUR, agar('s3/s3-responde'), 50, 100)],
    7: [one('La promesa', SHUR, agar('s4/s4-alivio'), 50, 100), one('Mira hacia arriba', SHUR, agar('s4/s4-mira-arriba'), 50, 100), one('Serena', SHUR, agar('s4/s4-serena'), 50, 100)],
    8: [one('Abraham, preocupado', CAMPAMENTO, c('hist-013/abraham/s1/s1-preocupado'), 50, 100), one('El odre al hombro', CAMPAMENTO, c('hist-013/despedida/s1/s1-hombro'), 50, 100), one('Se miran', CAMPAMENTO, c('hist-013/despedida/s1/s1-miran'), 50, 100), one('Ella se va', CAMPAMENTO, c('hist-013/despedida/s1/s1-se-va'), 50, 100)],
    9: [one('El odre vacío', BEERSEBA, agar21('s1/s1-sacude'), 50, 100), one('Ismael bajo el arbusto', BEERSEBA, c('hist-013/ismael/s1/s1-debil'), 50, 100), one('Se cubre la cara', BEERSEBA, agar21('s2/s2-cubre'), 50, 100), one('Iris, cabeza baja', CUARTO, iris('s1/s1-cabeza-baja'), 50, 100)],
    10: [one('Ismael levanta la cabeza', BEERSEBA, c('hist-013/ismael/s1/s1-levanta'), 50, 100), one('Agar alza la vista', BEERSEBA, agar21('s3/s3-alza'), 50, 100), one('Asombro', BEERSEBA, agar21('s3/s3-asombro'), 50, 100)],
    11: [one('Mira a un lado', BEERSEBA, agar21('s3/s3-gira'), 50, 100), one('Le da de beber', BEERSEBA, c('hist-013/agar-ismael/s1/s1-bebe'), 50, 100), one('Alivio', BEERSEBA, c('hist-013/agar-ismael/s1/s1-alivio'), 50, 100)],
    12: [{ label: 'La fuente de Shur, vacía', background: SHUR }, one('Agar e Ismael, juntos', BEERSEBA, c('hist-013/agar-ismael/base'), 50, 80), one('Iris levanta el celular', CUARTO, iris('s2/s2-levanta'), 50, 100)],
    13: [{ label: 'La app en Génesis 16', background: CUARTO, insert: `${a}brand/app-screens/lectura-genesis-16.png` }],
    14: [one('Iris, quieta', CUARTO, iris('s2/s2-relaja'), 50, 100), one('Mira hacia adelante', CUARTO, iris('s2/s2-mira'), 50, 100), { label: 'Cierre', background: `${a}concepts/dios-oye/nadie-me-ve/iris.png` }],
  },
  'HIST-017': {
    1: [one('Franco con el celular', FRANCO_CUARTO, franco('s1/s1-mira'), 50, 100), { label: 'Sus manos y el celular', background: FRANCO_CUARTO, figures: [{ src: `${a}props/dios-oye/franco-manos-celular.png`, x: 50, height: 110, y: 112 }] }, one('Cabeza baja', FRANCO_CUARTO, franco('s1/s1-cabeza-baja'), 50, 100)],
    2: [{ label: 'El cuarto, la maleta y las botas', background: FRANCO_CUARTO }, one('Mira la ventana', FRANCO_CUARTO, franco('s1/s1-ventana'), 50, 100)],
    3: [one('Franco, el celular en el regazo', FRANCO_CUARTO, franco('s1/s1-regazo'), 50, 100), one('Pedro, firme', CENA, pedro('s1/s1-firme'), 50, 100)],
    4: [one('Pedro, firme en la cena', CENA, pedro('s1/s1-firme'), 50, 100), one('Mira la luz', CENA, pedro('s1/s1-mira-luz'), 50, 100), one('Incrédulo', CENA, pedro('s1/s1-incredulo'), 50, 100), one('Pensativo', CENA, pedro('s1/s1-pensativo'), 50, 100)],
    5: [one('Rígido junto al fuego', PATIO, pedro('s2/s2-rigido'), 50, 100), one('La criada lo mira', PATIO, criada('s1/s1-mira'), 50, 100), one('La criada lo reconoce', PATIO, criada('s1/s1-reconoce'), 50, 100)],
    6: [one('Niega', PATIO, pedro('s2/s2-niega'), 50, 100), one('Miedo', PATIO, pedro('s2/s2-miedo'), 50, 100), one('El gallo', PATIO, pedro('s2/s2-atras'), 50, 100), one('Helado', PATIO, pedro('s2/s2-helado'), 50, 100)],
    7: [one('Quieto', PATIO, pedro('s3/s3-quieto'), 50, 100), one('Baja la mirada', PATIO, pedro('s3/s3-baja'), 50, 100), one('Llora', PATIO, pedro('s3/s3-llora'), 50, 100), one('Se va de espaldas', PATIO, pedro('s3/s3-espaldas'), 50, 100)],
    8: [one('Pedro cansado en la barca', LAGO, pedro('s4/s4-cansado'), 50, 100), one('Mira', LAGO, pedro('s4/s4-mira'), 50, 100), one('Reconoce', LAGO, pedro('s4/s4-reconoce'), 50, 100)],
    9: [{ label: 'La orilla y el fuego', background: ORILLA }, one('Vergüenza', ORILLA, pedro('s5/s5-verguenza'), 50, 100)],
    10: [one('Escucha', ORILLA, pedro('s5/s5-escucha'), 50, 100), one('Se entristece', ORILLA, pedro('s5/s5-entristece'), 50, 100), one('Responde', ORILLA, pedro('s5/s5-responde'), 50, 100), one('Sereno', ORILLA, pedro('s5/s5-sereno'), 50, 100), one('Va adelante', ORILLA, pedro('s5/s5-adelante'), 50, 100)],
    11: [{ label: 'El fuego del patio', background: PATIO }, { label: 'El fuego de la orilla', background: ORILLA }],
    12: [{ label: 'La orilla al amanecer', background: ORILLA }, one('Pedro se aleja', ORILLA, pedro('s3/s3-espaldas'), 50, 50), one('Franco levanta el celular', FRANCO_CUARTO, franco('s2/s2-levanta'), 50, 100)],
    13: [{ label: 'La app en Juan 21', background: FRANCO_CUARTO, insert: `${a}brand/app-screens/lectura-juan-21.png` }],
    14: [one('Franco, quieto', FRANCO_CUARTO, franco('s2/s2-relaja'), 50, 100), one('Mira hacia adelante', FRANCO_CUARTO, franco('s2/s2-mira'), 50, 100), { label: 'Cierre', background: `${a}concepts/dios-oye/vuelvo-a-caer/portada-franco.png` }],
  },
};
