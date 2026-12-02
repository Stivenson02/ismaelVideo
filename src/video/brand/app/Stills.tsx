import type React from 'react';
import { EZEQUIEL_36_25_27, GENESIS_16, GUIA_SANTIAGO_1_5, JUAN_21, SANTIAGO_1_5_8 } from './content';
import { AppStill, GuideScreen, ReadingScreen } from './IsmaelApp';

/**
 * Pantallas recreadas de la app como imágenes fijas (1170 × 2532, como una captura de 390 × 844 a 3×), para revisar y
 * aprobar. En el video se usan los mismos componentes en vivo (se pueden animar: desplazar, resaltar, «pum» al celular).
 */

/** HIST-007 · «leo en mis mañanas»: lectura de Santiago 1:5-8 con el versículo 5 resaltado. */
export const AppLecturaSantiago1: React.FC = () => (
  <AppStill hora="6:15">
    <ReadingScreen fecha="Lunes, 23 de noviembre" passage={SANTIAGO_1_5_8} />
  </AppStill>
);

/** HIST-007 · la guía de Ismael para ese pasaje (contenido de ejemplo). */
export const AppGuiaSantiago1: React.FC = () => (
  <AppStill hora="6:21">
    <GuideScreen guide={GUIA_SANTIAGO_1_5} />
  </AppStill>
);

/** HIST-006 · lectura de Ezequiel 36:25-27 con el versículo 26 resaltado. */
export const AppLecturaEzequiel36: React.FC = () => (
  <AppStill hora="7:05">
    <ReadingScreen fecha="Lunes, 23 de noviembre" passage={EZEQUIEL_36_25_27} />
  </AppStill>
);

/** HIST-013 · «Nadie me ve»: Génesis 16 completo, con los versículos 11 y 13 resaltados. */
export const AppLecturaGenesis16: React.FC = () => (
  <AppStill hora="23:47" scrollY={1150}>
    <ReadingScreen fecha="Martes, 12 de enero" passage={GENESIS_16} />
  </AppStill>
);

/** HIST-017 · «Vuelvo a caer en lo mismo»: Juan 21 completo, con los versículos 15 a 17 resaltados. */
export const AppLecturaJuan21: React.FC = () => (
  <AppStill hora="6:10" scrollY={1500}>
    <ReadingScreen fecha="Martes, 5 de enero" passage={JUAN_21} />
  </AppStill>
);
