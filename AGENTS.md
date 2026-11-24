# Instrucciones para agentes — Ismael Studio

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Propósito
Ayudar a producir Reels bíblicos narrativos para la marca Ismael, de forma local, con escenas 2D por capas, guiones cuidados y MP4 verticales listos para revisión.

## Tres tipos de video (desde 2026-11-20)
1. **Ecos** (los Reels bíblicos; `HIST-###`, `docs/episodes/`): gancho, historia corta y cierre con frase remate, de 30 a 45 s, para Instagram (Reels) y YouTube Shorts. «Ecos» es el nombre del programa; «Reel» es solo el formato de la plataforma.
2. **Testimonios** (`HIST-###`, `docs/testimonios/`): historias reales, contadas con **una sola voz: la de quien da el testimonio**. Programa de **YouTube**: todo testimonio se produce primero como versión larga; ya producida y aprobada, de ella se saca un guion base para los **Ecos** (Reels y Shorts), reutilizando sus audios y planos (decisión de la persona, 2026-11-22).
3. **Las historias de la abuela Ana** (`YT-###`, `docs/youtube/`): otro programa de **YouTube**, con historias bíblicas y humanas en formato familiar, narradas por Ana. Es un sueño en construcción: se lleva de a poco con la skill `ismv-ana`. Por ahora se producen **Ecos** y **Testimonios**.

Cada tipo tiene su carpeta y no se mezclan.

## Antes de cambiar código
- Lee `README.md`, `docs/INTRODUCCION.md` y el documento del episodio relacionado.
- Sigue los estados, aprobaciones y límites de `docs/FLUJO-DE-TRABAJO.md`; no planifiques ni ejecutes código desde un guion o arte que siga en revisión.
- Para el flujo creativo usa la skill `ismv-*` de la etapa solicitada. `ismv-ejecute` trabaja una sola historia `HIST-###` y exige el plan aprobado de ese mismo código.
- Este proyecto usa Next.js App Router. Esta versión puede tener cambios recientes: lee la guía aplicable en `node_modules/next/dist/docs/` antes de modificar rutas, layouts o estilos.
- Conserva el alcance local; no agregues despliegue remoto, login, base de datos ni servicios pagos sin que el usuario los pida.
- No arranques el servidor al terminar. No corras `npm run dev`.
- No hagas commits salvo petición explícita.

## Contenido y artes
- Sigue `docs/DIRECCION-VISUAL.md` al crear o revisar historias con decisiones visuales, prompts, artes, escenas o animación. Las skills propias del proyecto también deben enlazar esta guía cuando su flujo afecte lo visual; no modifiques las skills oficiales de Remotion para meter criterios de marca.
- `src/video/episodes/*/story.ts` define los beats y tiempos del relato; no mezcles ahí detalles visuales de implementación.
- Usa recursos de `public/assets/` mediante rutas estables y el catálogo de `docs/ASSET-CATALOG.md`.
- Los personajes animados siguen la animación por capas desde una base (`docs/technical/ANIMACION-POR-CAPAS.md`): la persona genera base y ediciones con fondo verde; `ismv-preproduccion` las procesa con `tools/ismv_prep.py` (Python local) antes del plan.
- Los fondos pueden superar las dimensiones verticales del Reel; diseña su tamaño según el recorrido de cámara y las capas/parallax previstos.
- Si un arte todavía no existe, conserva un placeholder bien visible; no sustituyas personajes o el logo con imágenes inventadas.
- Mantén el cierre de marca en todos los Reels y reserva su duración en la composición.
- Distingue las citas bíblicas del texto narrado y de la dramatización. No presentes paráfrasis como cita textual.
- **Testimonios** (`docs/testimonios/`, skills `ismv-testimonio` → `ismv-guion`): llegan escritos y son anónimos por defecto. En `docs/` todo va anonimizado; el texto original queda en `art-inbox/`, fuera de git. El guion va en primera persona; puede parafrasear y mejorar la expresión y dramatizar sin alterar la historia, pero no añade hechos. La voz la lee la persona o se genera en Fish como "voz recreada", y el video dice "Testimonio real" (y "nombre cambiado" / "voz recreada" si aplica). **Permiso (decisión de la persona, 2026-11-24):** si alguien manda su testimonio, es porque acepta que se cuente y se publique (video largo y Ecos). La persona usuaria está en contacto constante con quien lo da y se encarga de esa comunicación. No se pide autorización escrita ni constancia, y el permiso no bloquea ninguna etapa ni la publicación.
- **La app en los Testimonios (decisión de la persona, 2026-11-22):** se muestran pantallas de la app de Ismael cuando se habla de leer la Biblia, solo en el presente de quien narra y nunca en las escenas dramatizadas del pasado. Son un recurso del equipo, no parte del testimonio. Reglas en `docs/testimonios/README.md` (derivadas de `docs/youtube/FORMATO.md` §8.1).
- Genera la narración de los episodios bíblicos con [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/), herramienta fija elegida por la persona. Guarda el audio descargado localmente y registra voz, fecha, plan y derechos; una referencia de montaje no se declara publicable sin permiso comercial claro.
- **Modo narrador (decisión de la persona, 2026-11-20):** cada video usa **una sola voz narradora**. Los personajes se ven en pantalla pero no tienen voz propia, y las citas bíblicas las dice el narrador. No planifiques voces de personaje ni boca animada con diálogo salvo que la persona lo pida para una historia concreta.
- **Voces de Fish (decisión de la persona, 2026-11-20, HIST-004):** la persona da por resuelto el permiso de las voces públicas de Fish que usa. Sigue registrando voz, fecha, plan y derechos, y deja anotado el riesgo, pero no bloquees la entrega por eso.
- **Cierre con frase remate (decisión de la persona, 2026-11-20):** todo Ecos nuevo (Reel), y el corte corto de un testimonio, cierra con una reflexión de una sola frase, dicha por el narrador y escrita en pantalla, antes del sting de marca. Es una aplicación, no una cita bíblica, y no es un CTA. Los Reels aprobados antes no se rehacen por esto.
- Los artes y el contenido narrativo pasan por revisión del usuario antes de dar un episodio por finalizado.

## Formato del Reel
Predeterminado: 1080 × 1920, 30 fps, MP4 H.264. Una duración entre 30 y 45 segundos es una guía inicial, no una regla rígida. Cada video se publica en **Instagram (Reels)** y **YouTube (Shorts)** con el mismo MP4 de publicación (sin etiqueta de revisión); `ismv-cerrar` prepara el copy de las dos redes.

## Línea YouTube (historias de la abuela Ana)
Videos largos verticales (9:16, como los Reels) en los que la abuela Ana cuenta historias bíblicas y humanas, en formato familiar, a sus nietos Tomi y Simón, con **una sola voz narradora** (la de Ana) y música, para todo público. Todo vive en `docs/youtube/` y `public/assets/youtube/` (y, al producir, `src/video/youtube/` y `public/videos/yt-###-*`): **no lo mezcles** con los Reels (`HIST-###`) ni con los testimonios.
- Es un sueño en construcción: trabájala con la skill `ismv-ana` (tablero en `docs/youtube/AVANCE.md`). Conceptos, historias, fichas y prompts de diseño van en documentos; no generes artes ni voces, ni escribas código de esta línea, hasta que la persona apruebe el formato y el diseño.
- La serie promociona la app de Ismael (decisión de la persona, 2026-11-20): Ana la muestra en su celular, solo en el hogar y nunca en la escena bíblica. Reglas en `docs/youtube/FORMATO.md` §8.1: funciones que existan hoy, pantallas con una cuenta de demostración, texto en RVR1960.
- El proyecto de la app está en `../ismael`, con su propio flujo (rama `dev`, PR hacia `main`). Solo léelo para el diseño (`docs/diseno/README.md`, `docs/logo/`, `public/logo/`); no lo modifiques desde aquí y no abras sus archivos `.env*` ni `.admin-initial-password-*`.
- Las historias humanas de Ana son ficción inspirada en la vida, en formato familiar, nunca testimonio real. Los testimonios reales son el otro programa de YouTube (`docs/testimonios/`) y no se mezclan con los de Ana.
- La música y los sonidos se registran con su licencia en `docs/youtube/MUSICA.md` antes de usarse.

## Verificación
No agregues ni ejecutes pruebas salvo que el usuario pida probar/verificar. Si se pide, prefiere lint/build y un render de muestra local; registra errores y limitaciones sin modificar contenido fuera del alcance.
