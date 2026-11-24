import { Composition, Folder, Still } from 'remotion';
import { IsmaelOrigin } from './episodes/ismael-origin/Composition';
import { TOTAL_FRAMES } from './episodes/ismael-origin/story';
import { AbrahamAbimelech } from './episodes/abraham-abimelech/Composition';
import { TOTAL_FRAMES as ABRAHAM_FRAMES } from './episodes/abraham-abimelech/story';
import { JudaTamar } from './episodes/juda-tamar/Composition';
import { JudaTamarCover } from './episodes/juda-tamar/Cover';
import { TOTAL_FRAMES as JUDA_TAMAR_FRAMES } from './episodes/juda-tamar/story';
import { AppGuiaSantiago1, AppLecturaEzequiel36, AppLecturaSantiago1 } from './brand/app/Stills';
import { EstebanDejeDeSenalar } from './testimonios/esteban-dejar-de-senalar/Composition';
import { EstebanMiniatura } from './testimonios/esteban-dejar-de-senalar/Cover';
import { TOTAL_FRAMES as ESTEBAN_FRAMES } from './testimonios/esteban-dejar-de-senalar/story';

export const RemotionRoot: React.FC = () => (
  <>
  {/* Pantallas recreadas de la app de Ismael para los insertos (captura de 390 × 844 a 3×). */}
  <Folder name="App-de-Ismael">
    <Still id="AppLecturaSantiago1" component={AppLecturaSantiago1} width={1170} height={2532} />
    <Still id="AppGuiaSantiago1" component={AppGuiaSantiago1} width={1170} height={2532} />
    <Still id="AppLecturaEzequiel36" component={AppLecturaEzequiel36} width={1170} height={2532} />
  </Folder>
  <Folder name="Instagram">
    <Composition
      id="IsmaelOrigin"
      component={IsmaelOrigin}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AbrahamAbimelech"
      component={AbrahamAbimelech}
      durationInFrames={ABRAHAM_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="JudaTamar"
      component={JudaTamar}
      defaultProps={{ review: true }}
      durationInFrames={JUDA_TAMAR_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Misma composición sin la etiqueta de animatic: es la que se sube a Instagram y YouTube Shorts. */}
    <Composition
      id="JudaTamarPublicacion"
      component={JudaTamar}
      defaultProps={{ review: false }}
      durationInFrames={JUDA_TAMAR_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Still id="JudaTamarCover" component={JudaTamarCover} width={1080} height={1920} />
  </Folder>
  {/* Testimonios (docs/testimonios/): versión larga para YouTube; los Ecos se sacan después de ella. */}
  <Folder name="Testimonios">
    <Composition
      id="EstebanDejeDeSenalar"
      component={EstebanDejeDeSenalar}
      defaultProps={{ review: true }}
      durationInFrames={ESTEBAN_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Misma composición sin la etiqueta de animatic: es la que se sube a YouTube (video normal, no Short). */}
    <Composition
      id="EstebanDejeDeSenalarPublicacion"
      component={EstebanDejeDeSenalar}
      defaultProps={{ review: false }}
      durationInFrames={ESTEBAN_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Miniatura 16:9 del video largo en YouTube. */}
    <Still id="EstebanDejeDeSenalarMiniatura" component={EstebanMiniatura} width={1920} height={1080} />
  </Folder>
  </>
);
