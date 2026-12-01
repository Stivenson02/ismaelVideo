# Los Hilos de Dios

Programa de YouTube de Ismael (desde 2026-11-26, decisión de la persona usuaria). Cuenta **historias de personas inspiradas en historias reales** que forman un **universo compartido**: los personajes se repiten, viven en los mismos lugares y sus vidas se cruzan. A medida que avanzan los capítulos, el público descubre que una historia toca a otra.

**Frase del programa:** «Historias que Dios teje».

Nació de los testimonios: al contarlos, las historias empezaron a unirse (la fundación de Rosa y su fundador, por ejemplo). Por eso se separó en dos programas:

| | **Testimonios** ([`../testimonios/`](../testimonios/README.md)) | **Los Hilos de Dios** (esta carpeta) |
|---|---|---|
| Origen | Lo que la gente manda por la app (o por WhatsApp) | Testimonios adaptados + lo que construye el equipo |
| Conexión | Cada uno va solo | Universo compartido: personajes, lugares, línea de tiempo |
| Fidelidad | No se añaden hechos | Se pueden añadir cruces entre historias |
| En pantalla | «Testimonio real» | «Inspirado en historias reales» |

**Cada historia es un testimonio o una historia de Hilos, nunca las dos** (decisión de la persona usuaria, 2026-11-26): contarla en los dos programas sería repetir lo mismo. La persona usuaria decide a cuál va con quien la da. **De Hilos no se hacen Ecos** (decisión de la persona, 2026-12-01): cada capítulo se lleva a Instagram con un carrusel ([`../redes/CARRUSELES.md`](../redes/CARRUSELES.md)).

## Ritmo de publicación

**Cada 15 días, en martes** (decisión de la persona usuaria, 2026-11-26). Se alterna con **Dios oye** ([`../dios-oye/README.md`](../dios-oye/README.md)): un martes Hilos y el siguiente Dios oye. Calendario general en [`../FLUJO-DE-TRABAJO.md`](../FLUJO-DE-TRABAJO.md).

## Duración: más de 3:00 (si no, YouTube lo carga como Short)

**Todo capítulo debe durar más de 3 minutos; apunta a 3:03 o más** (lección de HIST-006, 2026-11-27). Los Hilos son verticales (1080 × 1920) y YouTube ([ayuda](https://support.google.com/youtube/answer/15424877)) clasifica como Short todo video cuadrado o vertical de **hasta 3 minutos**. HIST-006 duraba 2:52, se cargó como Short y hubo que alargarlo y volver a subirlo: **un Short ya subido no se puede pasar a video normal**.

**Confirmado el 2026-11-27:** el MP4 corregido de Lucía (Cap 2), de **3:03,94**, lo subió la persona usuaria y **quedó como video normal**. Por eso 3:03 es el mínimo con margen: no hay que ir más justo. Dios oye ([`../dios-oye/README.md`](../dios-oye/README.md) §5) tiene la misma regla, pero su largo es 16:9 y no corre este riesgo.

- **Pantalla final de 12 s** (`HilosEndScreen`, `src/video/brand/HilosEndScreen.tsx`): sigue al sting sin salto, con el símbolo, «Los Hilos de Dios», el título y «Capítulo N · Nombre»; el centro y la parte baja quedan libres para los elementos de pantalla final de YouTube Studio (siguiente video, suscribirse). Si el cuerpo del capítulo ya pasa de 3:00 con holgura (Esteban dura 5:51), es opcional.
- **Antes de dar el video por cerrado:** `$ismv-cerrar` comprueba la duración del MP4 de publicación. Menos de 3:00 no se publica; hasta 3:03 no se da por buena.
- **Música y sonido de la cola:** una pieza ya licenciada del mismo capítulo, baja y sin voz; nunca una pista nueva sin registrarla en [`../youtube/MUSICA.md`](../youtube/MUSICA.md).

## Nombre de cada capítulo

- **Formato (decisión de la persona usuaria, 2026-11-26, para todos):** `<Título> | Los Hilos de Dios - <Nombre> - Cap <N>`, por ejemplo `Dejé de señalar | Los Hilos de Dios - Esteban - Cap 1`.
  - `<Título>` es el gancho o título de la historia: ayuda a que la encuentre quien no conoce el programa.
  - `<Nombre>` es el alias del protagonista y es **opcional**: sin él queda `<Título> | Los Hilos de Dios - Cap <N>`.
- Una historia en varias partes ocupa un capítulo por parte.
- El número sigue el **orden de publicación**, no el código `HIST-###`. La tabla de capítulos está en [`UNIVERSO.md`](UNIVERSO.md).
- En `docs/episodes/INDEX.md` el nombre es `Los Hilos de Dios · Cap <N> — <alias>: <título>`.

## Qué se hereda de los testimonios

Todo lo que no dice esta página sigue las reglas de [`../testimonios/README.md`](../testimonios/README.md): anonimato y privacidad del original, permiso sin trabas, **una sola voz** (la del protagonista, en primera persona), personas con cara, la app de Ismael solo en el presente de quien narra, el narrador a cámara con la boca sincronizada, y versión larga primero. A diferencia de los testimonios, **Hilos no tiene Ecos**: se anuncia con un carrusel.

## Lo que cambia

- **Se pueden añadir cruces.** Un personaje puede aparecer en la historia de otro, compartir un lugar o un momento. Lo que **no** cambia: lo central de la vida de cada persona (su crisis, su encuentro con Dios, lo que vive hoy) no se inventa ni se altera. Los cruces son el tejido, no el testimonio.
- **Cada cruce se anota** en [`UNIVERSO.md`](UNIVERSO.md) como **real** (la persona lo contó) o **del universo** (lo añadió el equipo). Uno del universo que toque a una persona real se le cuenta a quien dio el testimonio antes de publicar.
- **En pantalla:** «Inspirado en historias reales» (más «nombres cambiados» y «voz recreada» si aplica). La descripción de YouTube lo explica.
- **Continuidad:** antes de escribir un guion de Hilos, `ismv-guion` lee `UNIVERSO.md` para no contradecir lo ya contado (edades, años, lugares, quién conoce a quién) y lo actualiza al aprobarse el guion.
- **Diseño de personajes:** un personaje que sale en varios capítulos usa siempre la misma base aprobada.

## Carpetas

- Documentos: esta carpeta (`docs/hilos/<slug>.md` y sus `-recursos`, `-prompts`, `-voz`, `-preproduccion`, `-redes`).
- Código: por ahora las composiciones siguen en `src/video/testimonios/` para no romper los renders ni el estudio; se moverán cuando convenga.
- Entregas: `docs/deliveries/HIST-###-copy-youtube.md`.
- Redes (aprobado el 2026-12-01): cada capítulo se anuncia en Instagram con un **carrusel de 8 láminas** con el estilo «el hilo dorado». La última invita a seguir la cuenta y a descargar la app, con un personaje distinto cada vez. Además, cada capítulo tiene una **portada propia para la app de Ismael**. Formato en [`../redes/CARRUSELES.md`](../redes/CARRUSELES.md) y prompts en [`../redes/PLANTILLAS-CODEX.md`](../redes/PLANTILLAS-CODEX.md). `$ismv-cerrar` lo entrega en `docs/hilos/<slug>-redes.md`.
