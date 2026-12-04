import { Composition, Folder, Still } from 'remotion';
import { IsmaelOrigin } from './episodes/ismael-origin/Composition';
import { TOTAL_FRAMES } from './episodes/ismael-origin/story';
import { AbrahamAbimelech } from './episodes/abraham-abimelech/Composition';
import { TOTAL_FRAMES as ABRAHAM_FRAMES } from './episodes/abraham-abimelech/story';
import { JudaTamar } from './episodes/juda-tamar/Composition';
import { JudaTamarCover } from './episodes/juda-tamar/Cover';
import { TOTAL_FRAMES as JUDA_TAMAR_FRAMES } from './episodes/juda-tamar/story';
import { Zaqueo } from './episodes/zaqueo/Composition';
import { ZaqueoCover } from './episodes/zaqueo/Cover';
import { TOTAL_FRAMES as ZAQUEO_FRAMES } from './episodes/zaqueo/story';
import { LaFamiliaDeJesus } from './episodes/la-familia-de-jesus/Composition';
import { LaFamiliaDeJesusCover } from './episodes/la-familia-de-jesus/Cover';
import { TOTAL_FRAMES as LA_FAMILIA_FRAMES } from './episodes/la-familia-de-jesus/story';
import { Jose } from './episodes/jose/Composition';
import { JoseCover } from './episodes/jose/Cover';
import { TOTAL_FRAMES as JOSE_FRAMES } from './episodes/jose/story';
import { Ebenezer } from './episodes/ebenezer/Composition';
import { EbenezerCover } from './episodes/ebenezer/Cover';
import { TOTAL_FRAMES as EBENEZER_FRAMES } from './episodes/ebenezer/story';
import { Maria } from './episodes/maria/Composition';
import { MariaCover } from './episodes/maria/Cover';
import { TOTAL_FRAMES as MARIA_FRAMES } from './episodes/maria/story';
import { Pastores } from './episodes/pastores/Composition';
import { PastoresCover } from './episodes/pastores/Cover';
import { TOTAL_FRAMES as PASTORES_FRAMES } from './episodes/pastores/story';
import { SimeonYAna } from './episodes/simeon-y-ana/Composition';
import { SimeonYAnaCover } from './episodes/simeon-y-ana/Cover';
import { TOTAL_FRAMES as SIMEON_Y_ANA_FRAMES } from './episodes/simeon-y-ana/story';
import { AppGuiaSantiago1, AppLecturaEzequiel36, AppLecturaGenesis16, AppLecturaJuan21, AppLecturaSantiago1 } from './brand/app/Stills';
import { EstebanDejeDeSenalar } from './testimonios/esteban-dejar-de-senalar/Composition';
import { EstebanMiniatura } from './testimonios/esteban-dejar-de-senalar/Cover';
import { TOTAL_FRAMES as ESTEBAN_FRAMES } from './testimonios/esteban-dejar-de-senalar/story';
import { EstebanEco } from './testimonios/esteban-dejar-de-senalar/EcoComposition';
import { ECO_FRAMES as ESTEBAN_ECO_FRAMES } from './testimonios/esteban-dejar-de-senalar/eco';
import { LuciaDiosNoMeSolto } from './testimonios/lucia-dios-no-me-solto/Composition';
import { DiosOyeNadieMeVe } from './dios-oye/nadie-me-ve/Composition';
import { TOTAL_FRAMES as NADIE_ME_VE_FRAMES } from './dios-oye/nadie-me-ve/story';
import { DiosOyeMiniatura, DiosOyePortadaApp } from './dios-oye/brand/Portadas';
import { DiosOyeCarrusel } from './redes/DiosOyeCarrusel';
import { CARRUSEL_HIST_013 } from './redes/hist-013';
import { TOTAL_FRAMES as LUCIA_FRAMES } from './testimonios/lucia-dios-no-me-solto/story';
import { LuciaMiniatura } from './testimonios/lucia-dios-no-me-solto/Cover';

export const RemotionRoot: React.FC = () => (
  <>
  {/* Pantallas recreadas de la app de Ismael para los insertos (captura de 390 × 844 a 3×). */}
  <Folder name="App-de-Ismael">
    <Still id="AppLecturaSantiago1" component={AppLecturaSantiago1} width={1170} height={2532} />
    <Still id="AppGuiaSantiago1" component={AppGuiaSantiago1} width={1170} height={2532} />
    <Still id="AppLecturaEzequiel36" component={AppLecturaEzequiel36} width={1170} height={2532} />
    <Still id="AppLecturaGenesis16" component={AppLecturaGenesis16} width={1170} height={2532} />
    <Still id="AppLecturaJuan21" component={AppLecturaJuan21} width={1170} height={2532} />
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
    {/* HIST-008 · Eco «Zaqueo» (animatic de revisión y versión sin etiqueta para publicar cuando se apruebe). */}
    <Composition
      id="Zaqueo"
      component={Zaqueo}
      defaultProps={{ review: true }}
      durationInFrames={ZAQUEO_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ZaqueoPublicacion"
      component={Zaqueo}
      defaultProps={{ review: false }}
      durationInFrames={ZAQUEO_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Still id="ZaqueoCover" component={ZaqueoCover} width={1080} height={1920} />
    {/* HIST-009 · Eco «La familia de Jesús no era de postal» (animatic de revisión y versión sin etiqueta). */}
    <Composition
      id="LaFamiliaDeJesus"
      component={LaFamiliaDeJesus}
      defaultProps={{ review: true }}
      durationInFrames={LA_FAMILIA_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="LaFamiliaDeJesusPublicacion"
      component={LaFamiliaDeJesus}
      defaultProps={{ review: false }}
      durationInFrames={LA_FAMILIA_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Still id="LaFamiliaDeJesusCover" component={LaFamiliaDeJesusCover} width={1080} height={1920} />
    {/* HIST-010 · Eco «José, el héroe callado de la Navidad» (animatic de revisión y versión sin etiqueta). */}
    <Composition id="Jose" component={Jose} defaultProps={{ review: true }} durationInFrames={JOSE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="JosePublicacion" component={Jose} defaultProps={{ review: false }} durationInFrames={JOSE_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="JoseCover" component={JoseCover} width={1080} height={1920} />
    {/* HIST-011 · Eco «Ebenezer: hasta aquí nos ayudó Jehová» (animatic de revisión y versión sin etiqueta). */}
    <Composition id="Ebenezer" component={Ebenezer} defaultProps={{ review: true }} durationInFrames={EBENEZER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EbenezerPublicacion" component={Ebenezer} defaultProps={{ review: false }} durationInFrames={EBENEZER_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="EbenezerCover" component={EbenezerCover} width={1080} height={1920} />
    {/* HIST-014 · Eco «María: He aquí la sierva del Señor» (animatic de revisión y versión sin etiqueta). */}
    <Composition id="Maria" component={Maria} defaultProps={{ review: true }} durationInFrames={MARIA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MariaPublicacion" component={Maria} defaultProps={{ review: false }} durationInFrames={MARIA_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="MariaCover" component={MariaCover} width={1080} height={1920} />
    {/* HIST-015 · Eco «Los pastores: la noticia llegó al turno de noche» (animatic de revisión y versión sin etiqueta). */}
    <Composition id="Pastores" component={Pastores} defaultProps={{ review: true }} durationInFrames={PASTORES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PastoresPublicacion" component={Pastores} defaultProps={{ review: false }} durationInFrames={PASTORES_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="PastoresCover" component={PastoresCover} width={1080} height={1920} />
    {/* HIST-016 · Eco «Simeón y Ana: la espera que valió la pena» (animatic de revisión y versión sin etiqueta). */}
    <Composition id="SimeonYAna" component={SimeonYAna} defaultProps={{ review: true }} durationInFrames={SIMEON_Y_ANA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SimeonYAnaPublicacion" component={SimeonYAna} defaultProps={{ review: false }} durationInFrames={SIMEON_Y_ANA_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="SimeonYAnaCover" component={SimeonYAnaCover} width={1080} height={1920} />
  </Folder>
  {/* Testimonios y Los Hilos de Dios (docs/testimonios/, docs/hilos/; el código sigue en src/video/testimonios/): versión larga para YouTube; los Ecos se sacan después de ella. */}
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
    {/* Eco A (Reel de Instagram + Short de YouTube), sacado de la larga (docs/plans/HIST-007-eco-plan.md). */}
    <Composition
      id="EstebanEco"
      component={EstebanEco}
      defaultProps={{ review: true }}
      durationInFrames={ESTEBAN_ECO_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="EstebanEcoPublicacion"
      component={EstebanEco}
      defaultProps={{ review: false }}
      durationInFrames={ESTEBAN_ECO_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* HIST-006 · Lucía: Dios no me soltó. Animatic de la versión larga (docs/plans/HIST-006-plan.md). */}
    <Composition
      id="LuciaDiosNoMeSolto"
      component={LuciaDiosNoMeSolto}
      defaultProps={{ review: true }}
      durationInFrames={LUCIA_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Misma composición sin la etiqueta de animatic: es la que se sube a YouTube (video normal, no Short). */}
    <Composition
      id="LuciaDiosNoMeSoltoPublicacion"
      component={LuciaDiosNoMeSolto}
      defaultProps={{ review: false }}
      durationInFrames={LUCIA_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    {/* Miniatura 16:9 del video largo en YouTube. */}
    <Still id="LuciaDiosNoMeSoltoMiniatura" component={LuciaMiniatura} width={1920} height={1080} />
  </Folder>
  <Folder name="DiosOye">
    {/* HIST-013 · Dios oye Cap 1 — «Siento que nadie me ve». Primer video horizontal (16:9). Animatic (docs/plans/HIST-013-plan.md). */}
    <Composition
      id="DiosOyeNadieMeVe"
      component={DiosOyeNadieMeVe}
      defaultProps={{ review: true }}
      durationInFrames={NADIE_ME_VE_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="DiosOyeNadieMeVePublicacion"
      component={DiosOyeNadieMeVe}
      defaultProps={{ review: false }}
      durationInFrames={NADIE_ME_VE_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
    {/* Portadas del Cap 1 (docs/dios-oye/PORTADAS.md): dos artes candidatos, Agar o Iris; la persona elige. */}
    {(['agar', 'iris'] as const).map((who) => {
      const props = {
        art: `assets/concepts/dios-oye/nadie-me-ve/${who}.png`,
        cap: 1,
        dolor: 'Siento que nadie me ve',
        respuesta: 'Agar · Génesis 16 y 21',
        centerX: who === 'agar' ? 0.53 : 0.45,
      };
      const name = who === 'agar' ? 'Agar' : 'Iris';
      return (
        <Folder key={who} name={`Portadas-${name}`}>
          <Still id={`DiosOyeNadieMeVeMiniatura${name}`} component={DiosOyeMiniatura} defaultProps={props} width={1920} height={1080} />
          <Still id={`DiosOyeNadieMeVePortadaApp${name}`} component={DiosOyePortadaApp} defaultProps={props} width={1920} height={1080} />
        </Folder>
      );
    })}
    {/* Carrusel de Instagram del Cap 1 (docs/dios-oye/nadie-me-ve-redes.md): 8 láminas 4:5. */}
    <Folder name="Carrusel-Cap1">
      {CARRUSEL_HIST_013.map((lamina, i) => (
        <Still
          key={i}
          id={`DiosOyeNadieMeVeCarrusel0${i + 1}`}
          component={DiosOyeCarrusel}
          defaultProps={{ cap: 1, n: i + 1, lamina }}
          width={1080}
          height={1350}
        />
      ))}
    </Folder>
  </Folder>
  </>
);
