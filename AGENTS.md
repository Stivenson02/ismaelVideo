# Instrucciones para agentes — Ismael Studio

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Propósito
Ayudar a producir Reels bíblicos narrativos para la marca Ismael, de forma local, con escenas 2D por capas, guiones cuidados y MP4 verticales listos para revisión.

## Cinco tipos de video (desde 2026-11-20; Hilos desde 2026-11-26; Dios oye desde 2026-11-27)
1. **Ecos** (los Reels bíblicos; `HIST-###`, `docs/episodes/`): gancho, historia corta y cierre con frase remate, de 30 a 45 s, para Instagram (Reels) y YouTube Shorts. «Ecos» es el nombre del programa; «Reel» es solo el formato de la plataforma.
2. **Testimonios** (`HIST-###`, `docs/testimonios/`): lo que **la gente cuenta por la app de Ismael** (o WhatsApp); cada uno va solo, sin relación con otros, sin hechos añadidos y con «Testimonio real» en pantalla. Contados con **una sola voz: la de quien da el testimonio**. Programa de **YouTube**: todo testimonio se produce primero como versión larga; ya producida y aprobada, de ella se saca un guion base para los **Ecos** (Reels y Shorts), reutilizando sus audios y planos (decisión de la persona, 2026-11-22).
3. **Los Hilos de Dios** (`HIST-###`, `docs/hilos/`, decisión de la persona, 2026-11-26): programa de **YouTube** con historias **inspiradas en historias reales** que forman un universo compartido (personajes, lugares y línea de tiempo que se cruzan). Nace de testimonios adaptados más lo que construye el equipo; se pueden añadir cruces entre historias, pero no se altera lo central de cada vida. En pantalla: «Inspirado en historias reales». Cada video se titula `<Título> | Los Hilos de Dios - <Nombre> - Cap <N>` (el nombre del protagonista es opcional), por ejemplo `Dejé de señalar | Los Hilos de Dios - Esteban - Cap 1`. Hereda las reglas de los testimonios (una voz, anonimato, permiso, app, narrador a cámara, larga primero); reglas propias en `docs/hilos/README.md` y continuidad en `docs/hilos/UNIVERSO.md`, que se lee antes de cada guion. Cada historia va a Testimonios o a Hilos, nunca a los dos (no se cuenta lo mismo dos veces). **Sin Ecos, con carrusel (decisión de la persona, 2026-12-01):** de Los Hilos de Dios y de Dios oye **no se hacen Ecos** (ni locales); cada capítulo se lleva a Instagram con un **carrusel de 8 láminas** (`docs/redes/CARRUSELES.md`, lo entrega `ismv-cerrar`). Los Ecos de testimonios, si se hacen, quedan locales y sin publicar (2026-11-26). Los Ecos que se publican son las **historias bíblicas cortas**, que caben en un Short y un Reel.
4. **Las historias de la abuela Ana** (`YT-###`, `docs/youtube/`): otro programa de **YouTube**, con historias bíblicas y humanas en formato familiar, narradas por Ana. Es un sueño en construcción: se lleva de a poco con la skill `ismv-ana`. Por ahora se producen **Ecos**, **Testimonios**, **Los Hilos de Dios** y **Dios oye**.
5. **Dios oye** (`HIST-###`, `docs/dios-oye/`, decisión de la persona, 2026-11-27): programa de **YouTube**, de 6 a 9 min y **horizontal (1920 × 1080)**, el único que no es vertical. Cada episodio parte de **un dolor de quien mira** («siento que nadie me ve») y responde con una o dos historias bíblicas; cierra con un plan de lectura en la app y la firma «Dios oye» (Ismael significa «Dios oye», Gn 16:11). **Una sola voz**, la del narrador, en segunda persona; **Jesús solo dice lo que dice la Biblia**. Título: `<El dolor> | Dios oye - Cap <N>`. El personaje del presente es ficción, no testimonio. No se saca Eco: cada capítulo se anuncia en Instagram con un carrusel (2026-12-01). Reglas y calendario en `docs/dios-oye/README.md`.

**Calendario (decisión de la persona, 2026-11-26):** martes, un video largo (Hilos y Dios oye alternados, cada uno cada 15 días); viernes, un Ecos; domingo, producción en tanda. Detalle en `docs/FLUJO-DE-TRABAJO.md`.

**Short o video normal en YouTube (lección de HIST-006, 2026-11-27):** YouTube clasifica como Short todo video **vertical o cuadrado de hasta 3:00**, y un Short ya subido **no se puede convertir**. Toda versión larga vertical (Hilos, Testimonios, Ana) debe durar **más de 3:00, con 3:03 o más** (con una pantalla final `HilosEndScreen` si hace falta; Lucía, con 3:03,94, quedó como video normal). **Dios oye** es 16:9 y no corre ese riesgo, pero nunca se exporta vertical ni cuadrado. `ismv-cerrar` mide el MP4 antes de entregar. Reglas en `docs/hilos/README.md` (§ Duración) y `docs/dios-oye/README.md` (§5).

Cada tipo tiene su carpeta y no se mezclan.

## Antes de cambiar código
- Lee `README.md`, `docs/INTRODUCCION.md` y el documento del episodio relacionado.
- Sigue los estados, aprobaciones y límites de `docs/FLUJO-DE-TRABAJO.md`; no planifiques ni ejecutes código desde un guion o arte que siga en revisión.
- Para el flujo creativo usa la skill `ismv-*` de la etapa solicitada. `ismv-ejecute` trabaja una sola historia `HIST-###` y exige el plan aprobado de ese mismo código.
- Este proyecto usa Next.js App Router. Esta versión puede tener cambios recientes: lee la guía aplicable en `node_modules/next/dist/docs/` antes de modificar rutas, layouts o estilos.
- Conserva el alcance local; no agregues despliegue remoto, login, base de datos ni servicios pagos sin que el usuario los pida.
- No arranques el servidor al terminar. No corras `npm run dev`.
- **Puertos (decisión de la persona, 2026-12-01):** Remotion (render, still, studio) usa siempre el **3101**, fijado en `remotion.config.ts`. **Nunca uses los puertos 3000 ni 3002.** El studio de Next va en el 3007. Si corren dos renders a la vez, el segundo lleva `--port=` con otro libre (por ejemplo 3103).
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
- **Testimonios y Los Hilos de Dios** (`docs/testimonios/` y `docs/hilos/`, skills `ismv-testimonio` → `ismv-guion`; en Hilos el guion puede añadir cruces del universo y el video dice «Inspirado en historias reales»): llegan escritos y son anónimos por defecto. En `docs/` todo va anonimizado; el texto original queda en `art-inbox/`, fuera de git. El guion va en primera persona; puede parafrasear y mejorar la expresión y dramatizar sin alterar la historia, pero no añade hechos. La voz la lee la persona o se genera en Fish como "voz recreada", y el video dice "Testimonio real" (y "nombre cambiado" / "voz recreada" si aplica). **Permiso (decisión de la persona, 2026-11-24):** si alguien manda su testimonio, es porque acepta que se cuente y se publique (video largo y Ecos). La persona usuaria está en contacto constante con quien lo da y se encarga de esa comunicación. No se pide autorización escrita ni constancia, y el permiso no bloquea ninguna etapa ni la publicación.
- **Narrador a cámara en los Testimonios (decisión de la persona, 2026-11-24):** en los tramos largos de solo gestos, el protagonista de hoy aparece contando su historia a cámara, con la boca sincronizada a la voz (excepción a no animar bocas: el narrador es el protagonista). Cada testimonio lo propone en sus recursos (base de plano medio corto, parpadeo y cinco bocas) para aprobar con los artes. Detalle en `docs/testimonios/README.md`.
- **La app en los Testimonios (decisión de la persona, 2026-11-22):** se muestran pantallas de la app de Ismael cuando se habla de leer la Biblia, solo en el presente de quien narra y nunca en las escenas dramatizadas del pasado. Son un recurso del equipo, no parte del testimonio. Reglas en `docs/testimonios/README.md` (derivadas de `docs/youtube/FORMATO.md` §8.1).
- **Voz propia (decisión de la persona, 2026-11-30 para Dios oye; 2026-12-03 también los Ecos nuevos):** la persona graba la narración con su propia voz en el estudio local `/grabar/HIST-###` (~165 palabras por minuto). Para eso, el documento de voz `<episodio>-voz.md` lleva la sección «Prueba de grabación con tu voz» (tomas con `**Tiempo en el video:**`, `**En pantalla:**`, `**Cómo decirlo:**` y el texto con marcas `[L01]`), y `ismv_prep.py montar` corta después los audios L##. Los Ecos ya producidos con Fish no se rehacen.
- Fish Audio ([texto a voz](https://fish.audio/es/app/text-to-speech/)) queda como respaldo cuando la persona no pueda grabar. Guarda el audio descargado localmente y registra voz, fecha, plan y derechos; una referencia de montaje no se declara publicable sin permiso comercial claro.
- **Modo narrador (decisión de la persona, 2026-11-20):** cada video usa **una sola voz narradora**. Los personajes se ven en pantalla pero no tienen voz propia, y las citas bíblicas las dice el narrador. No planifiques voces de personaje ni boca animada con diálogo salvo que la persona lo pida para una historia concreta.
- **Voces de Fish (decisión de la persona, 2026-11-20, HIST-004):** la persona da por resuelto el permiso de las voces públicas de Fish que usa. Sigue registrando voz, fecha, plan y derechos, y deja anotado el riesgo, pero no bloquees la entrega por eso.
- **Cierre con frase remate (decisión de la persona, 2026-11-20):** todo Ecos nuevo (Reel), y el corte corto de un testimonio, cierra con una reflexión de una sola frase, dicha por el narrador y escrita en pantalla, antes del sting de marca. Es una aplicación, no una cita bíblica, y no es un CTA. Los Reels aprobados antes no se rehacen por esto.
- Los artes y el contenido narrativo pasan por revisión del usuario antes de dar un episodio por finalizado.

## Formato del Reel
Predeterminado: 1080 × 1920, 30 fps, MP4 H.264. Una duración entre 30 y 45 segundos es una guía inicial, no una regla rígida. Cada video se publica en **Instagram (Reels)** y **YouTube (Shorts)** con el mismo MP4 de publicación (sin etiqueta de revisión); `ismv-cerrar` prepara el copy de las dos redes.

**Excepción: Dios oye** se produce en **1920 × 1080 (16:9)**, 30 fps, MP4 H.264, con miniatura de 1280 × 720. Sus fondos se piden anchos según el recorrido de cámara, con la acción en el centro (ver `docs/dios-oye/README.md` §5).

## Línea YouTube (historias de la abuela Ana)
Videos largos verticales (9:16, como los Reels) en los que la abuela Ana cuenta historias bíblicas y humanas, en formato familiar, a sus nietos Tomi y Simón, con **una sola voz narradora** (la de Ana) y música, para todo público. Todo vive en `docs/youtube/` y `public/assets/youtube/` (y, al producir, `src/video/youtube/` y `public/videos/yt-###-*`): **no lo mezcles** con los Reels (`HIST-###`) ni con los testimonios.
- Es un sueño en construcción: trabájala con la skill `ismv-ana` (tablero en `docs/youtube/AVANCE.md`). Conceptos, historias, fichas y prompts de diseño van en documentos; no generes artes ni voces, ni escribas código de esta línea, hasta que la persona apruebe el formato y el diseño.
- La serie promociona la app de Ismael (decisión de la persona, 2026-11-20): Ana la muestra en su celular, solo en el hogar y nunca en la escena bíblica. Reglas en `docs/youtube/FORMATO.md` §8.1: funciones que existan hoy, pantallas con una cuenta de demostración, texto en RVR1960.
- El proyecto de la app está en `../ismael`, con su propio flujo (rama `dev`, PR hacia `main`). Solo léelo para el diseño (`docs/diseno/README.md`, `docs/logo/`, `public/logo/`); no lo modifiques desde aquí y no abras sus archivos `.env*` ni `.admin-initial-password-*`.
- Las historias humanas de Ana son ficción inspirada en la vida, en formato familiar, nunca testimonio real. Los testimonios reales (`docs/testimonios/`) y Los Hilos de Dios (`docs/hilos/`) son los otros programas de YouTube y no se mezclan con los de Ana.
- La música y los sonidos se registran con su licencia en `docs/youtube/MUSICA.md` antes de usarse.

## Verificación
No agregues ni ejecutes pruebas salvo que el usuario pida probar/verificar. Si se pide, prefiere lint/build y un render de muestra local; registra errores y limitaciones sin modificar contenido fuera del alcance.
