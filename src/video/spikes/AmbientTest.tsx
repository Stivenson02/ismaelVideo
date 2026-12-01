import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from 'remotion';
import { FilmGrain, KineticText, spreadWords } from '../stage/effects';
import { LayeredShotView, type FigureLayer, type LayeredShot } from '../stage/layered';
import { flicker } from '../stage/sprites';

// Prueba aislada de los efectos de ambiente (docs/technical/EFECTOS-DE-AMBIENTE.md) con artes de HIST-013.
// No es parte del episodio ni del plan: se renderiza con su propia entrada (spikes/index.ts).

const SHUR = 'assets/backgrounds/hist-013-shur/hist-013-shur';
const CUARTO = 'assets/backgrounds/dios-oye-cuarto-iris/dios-oye-cuarto-iris';
const AG = 'assets/characters/hist-013/agar/s4/s4';
const IRIS = 'assets/characters/dios-oye/iris/s1/s1';

const art = (src: string, anchor: { x: number; y: number }) => ({ src, anchor, size: { width: 512, height: 768 } });

const agar: FigureLayer = {
  kind: 'figure',
  arts: {
    alivio: art(`${AG}-alivio.png`, { x: 256, y: 757 }),
    parpadeo: art(`${AG}-parpadeo.png`, { x: 256, y: 757 }),
    'mira-arriba': art(`${AG}-mira-arriba.png`, { x: 256, y: 757 }),
    serena: art(`${AG}-serena.png`, { x: 256, y: 757 }),
  },
  cuts: [[0, 'alivio'], [40, 'parpadeo'], [43, 'alivio'], [100, 'mira-arriba'], [170, 'serena']],
  dissolve: 4,
  x: [[0, 560]],
  y: [[0, 1100]],
  k: [[0, 1.3], [210, 1.36]],
  breathe: true,
  // Cambio de foco: Agar entra en foco mientras el fondo se desenfoca.
  blur: [[0, 5], [35, 0]],
};

const B10: LayeredShot = {
  id: 'B10-prueba',
  from: 0,
  to: 210,
  fadeIn: 12,
  bg: {
    planes: [
      { src: `${SHUR}-l0.png`, depth: 0.3 },
      { src: `${SHUR}-l1.png`, depth: 1 },
    ],
    size: { width: 2880, height: 1920 },
    camera: [
      { frame: 0, x: 1440, y: 960, zoom: 0.72 },
      { frame: 210, x: 1480, y: 980, zoom: 0.78 },
    ],
    blur: [[0, 0], [35, 4]],
  },
  layers: [agar],
  haze: { y0: 220, y1: 460, kind: 'heat', strength: 7 },
  particles: [
    { kind: 'sand', area: { x: 0, y: 800, w: 1920, h: 280 }, opacity: 0.55, seed: 'shur' },
    { kind: 'sparkle', area: { x: 700, y: 650, w: 520, h: 90 }, behind: true, count: 30, seed: 'fuente' },
  ],
  handheld: { amp: 3 },
  lights: [
    { x: 1150, y: 300, radius: [[0, 380], [210, 760]], color: 'rgba(255,214,150,0.55)', opacity: [[0, 0.2], [180, 0.9]] },
  ],
};

const iris: FigureLayer = {
  kind: 'figure',
  arts: {
    mira: art(`${IRIS}-mira.png`, { x: 230, y: 722 }),
    regazo: art(`${IRIS}-regazo.png`, { x: 230, y: 722 }),
    ventana: art(`${IRIS}-ventana.png`, { x: 230, y: 722 }),
  },
  // Sin fundido: las poses de esta hoja cambian mucho (manos y celular) y el fundido mostraría dos celulares.
  cuts: [[0, 'mira'], [90, 'regazo'], [150, 'ventana']],
  x: [[0, 900]],
  y: [[0, 1095]],
  k: [[0, 1.3]],
  breathe: true,
};

const H5: LayeredShot = {
  id: 'H5-prueba',
  from: 0,
  to: 210,
  bg: {
    planes: [
      { src: `${CUARTO}-l0.png`, depth: 0.5 },
      { src: `${CUARTO}-l1.png`, depth: 1 },
    ],
    size: { width: 2400, height: 1600 },
    camera: [
      { frame: 0, x: 1250, y: 860, zoom: 0.84 },
      { frame: 210, x: 1290, y: 860, zoom: 0.88 },
    ],
  },
  layers: [iris],
  particles: [{ kind: 'dust', area: { x: 1050, y: 60, w: 700, h: 700 }, count: 55, seed: 'haz' }],
  handheld: { amp: 3 },
  lights: [
    // Luz del celular en la cara: titila apenas y se apaga cuando baja el celular.
    { x: 930, y: 560, radius: 260, color: 'rgba(150,190,255,0.55)', opacity: [...flicker('cel', 0, 84, 0.75, 0.08, 3), [96, 0.05]] },
  ],
};

const Prueba: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence durationInFrames={210}>
        <LayeredShotView shot={B10} />
        <Sequence from={95}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-end', paddingRight: 140 }}>
            <KineticText
              frame={frame - 95}
              words={spreadWords('«Tú eres Dios que ve»', 0, 30)}
              style={{ width: 900, textAlign: 'right', font: '600 64px Georgia, serif', color: '#fff3df', textShadow: '0 4px 24px rgba(0,0,0,0.75)' }}
            />
            <div style={{ width: 900, textAlign: 'right', marginTop: 14, font: '400 30px Georgia, serif', color: 'rgba(255,236,210,0.8)', opacity: frame > 140 ? 1 : 0 }}>
              Génesis 16:13
            </div>
          </AbsoluteFill>
        </Sequence>
      </Sequence>
      <Sequence from={210} durationInFrames={210}>
        <LayeredShotView shot={H5} />
      </Sequence>
      <FilmGrain opacity={0.07} />
    </AbsoluteFill>
  );
};

export const AmbientTestRoot: React.FC = () => (
  <Composition id="PruebaEfectosAmbiente" component={Prueba} width={1920} height={1080} fps={30} durationInFrames={420} />
);
