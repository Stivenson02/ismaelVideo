import { Config } from '@remotion/cli/config';

// Puerto fijo para el servidor interno de Remotion (render, still y studio), por decisión de la persona usuaria
// (2026-12-01): siempre el 3101. Los puertos 3000 y 3002 no se usan nunca (están reservados para otras cosas).
// El studio de Next del proyecto va en el 3007 (`npm run dev`).
Config.setPort(3101);
