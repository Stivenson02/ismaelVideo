---
name: ismv-cerrar
description: Crea el documento de entrega de un video Ismael con el copy listo para Instagram (Reels) y YouTube (Shorts) —título y descripción de cada red—, el MP4 de publicación sin etiqueta de revisión, la portada y el estado de publicación. En los capítulos largos de Los Hilos de Dios y Dios oye entrega además el documento de redes (`<slug>-redes.md`): las láminas del carrusel de Instagram, el pie de foto, el primer comentario y los prompts de Codex para el carrusel y la portada de la app. Usar después de que la persona apruebe la revisión; no publica ni sube archivos.
---

# ISMV Cerrar

Prepara el paquete local de entrega de una historia revisada. La salida principal es un Markdown con todo lo que la persona copia y sube a cada red, más las rutas del MP4 y de la portada. Cada video se publica en **Instagram (Reels)** y en **YouTube (Shorts)** con el mismo MP4 vertical.

## Entrada

- Recibe un código `HIST-###` o un nombre inequívoco registrado en `docs/episodes/INDEX.md`.
- Debe existir un render concreto y una revisión aprobada por la persona. Si la revisión está pendiente, no marques el video como aprobado; informa el paso de revisión requerido.
- **Render de publicación:** se sube un MP4 sin la etiqueta "ANIMATIC DE REVISIÓN · VOZ TEMPORAL", por ejemplo `public/videos/ismael-NNN-<slug>-publicacion.mp4`.
  - Si la composición tiene la variante sin etiqueta (`<Composición>Publicacion`, con el script `render:<slug>-publicacion`), renderízala.
  - Si no la tiene, agrégala: es la misma composición con la etiqueta apagada, sin otro cambio de contenido.
  - El MP4 de revisión no se sube.
- **Portada:** busca la portada vertical aprobada en `public/assets/social/<hist>/`.
  - Si solo existe la imagen guía (`public/assets/concepts/episodes/<episodio>/`), puedes componer una **propuesta** con el título y el símbolo oficial, en una `Still` de Remotion. Queda pendiente de aprobación.
  - No inventes una aprobación.

## Fuentes

Lee `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/episodes/INDEX.md`, el documento del episodio, el plan ejecutado, el informe de revisión y `docs/DIRECCION-VISUAL.md` cuando afecte el copy o el cierre.

Confirma en disco que existen el MP4 y la portada indicados. Usa el archivo aceptado más reciente; no adivines ni renombres renders.

## Entrega

Crea `docs/deliveries/<HIST-###>-copy-redes.md` con:

- código y título de la historia;
- estado de revisión y cualquier condición pendiente para publicar;
- ruta relativa y ruta absoluta de Windows del **MP4 de publicación**, identificadas como rutas locales y no URL pública, con formato y duración (1080 × 1920 sirve para Reels y Shorts);
- ruta de la portada vertical, o su estado (aprobada, propuesta o pendiente). Para Shorts, la miniatura es la portada si la app permite subirla; si no, un fotograma sugerido del video, con su segundo;
- **Instagram (Reels):** un caption listo para copiar:
  - el gancho en la primera línea, que es lo que se ve antes de "más";
  - la historia en dos o tres frases;
  - la enseñanza;
  - la referencia bíblica;
  - la invitación (comentar, compartir o seguir);
  - 3–5 hashtags pertinentes;
- **YouTube (Shorts):**
  - un **título** de hasta 100 caracteres, que empiece por el gancho y nombre la historia o el pasaje; opcionalmente, un título alternativo;
  - una **descripción** lista para copiar: las dos primeras líneas con el gancho y la historia, después la enseñanza, la referencia y la invitación (comentar o suscribirse), y al final 3 hashtags (`#Shorts` es opcional);
  - **etiquetas** separadas por comas, de hasta **500 caracteres** (YouTube suma comillas a las que tienen espacios; deja margen y cuenta con un script). Van los nombres de los personajes y el pasaje, sus variantes sin tilde y con erratas comunes, el tema, una frase clave de la cita y la marca;
- notas para quien publica:
  - la enseñanza es una aplicación del relato, no una cita;
  - qué decide cada red: miniatura y etiquetas de contenido generado con IA o voz sintética, si la plataforma las pide (revisar en la app; no afirmes requisitos que no comprobaste);
- la fecha de preparación.

**Cómo escribir el copy:**

- Escribe en el idioma y tono de la marca. Los dos textos cuentan lo mismo con la extensión de cada red.
- Conserva el guion aprobado. Usa solo citas textuales con su referencia; no conviertas paráfrasis en citas.
- Evita las palabras que el guion quitó por sensibles en redes (por ejemplo, "morir" o "quemar").
- Si la narración es una voz de IA (Fish), los dos textos terminan con una línea breve que lo declara, por ejemplo "Narración con voz generada por IA.", porque los términos de Fish lo piden.
- No anuncies la descarga de Ismael en el copy de Reels, Shorts ni YouTube. La excepción son los **carruseles de Hilos y Dios oye**: la lámina 8 y su pie de foto invitan a buscar «Ismael» en Google Play (decisión de la persona usuaria, 2026-12-01). No añadas afirmaciones teológicas nuevas ni textos que contradigan el episodio.

## Testimonios

- El copy cuenta la historia con el alias (o el nombre, si está autorizado), fiel a lo que la persona escribió. Sin promesas ni consejos médicos, y sin datos que la identifiquen a ella ni a terceros.
- Indica "Testimonio real" y, si aplica, "nombre cambiado para proteger su identidad" y "voz recreada", en Instagram y en YouTube.
- **Duración de la versión larga (lección de HIST-006, 2026-11-27):** YouTube clasifica como Short todo video vertical o cuadrado de **hasta 3:00**, y un Short ya subido no se puede pasar a video normal. Antes de entregar, mide la duración real del MP4 de publicación (por ejemplo con `imageio_ffmpeg`): **si dura menos de 3:03, no lo des por cerrado**; avisa a la persona y añade una pantalla final (`HilosEndScreen`, `docs/hilos/README.md` § Duración) en vez de dejar que se suba como Short. Escribe la duración en la entrega y di que supera los 3:00. Confirmado el 2026-11-27: Lucía, con 3:03,94, quedó como video normal. **Dios oye** (16:9) no corre este riesgo; en su entrega anota el tamaño del lienzo, la duración y cómo lo tratará YouTube (video normal), y recuerda a quien publica confirmar en YouTube Studio que quedó así. **De Hilos y Dios oye no se cierra ningún Eco** (decisión de la persona usuaria, 2026-12-01): su pieza de Instagram es el carrusel.
- **Portadas de Dios oye** (`docs/dios-oye/PORTADAS.md`): compón con la plantilla fija la miniatura de YouTube (`youtube-miniatura.png`, 1280 × 720) y la portada de la app (`app-portada.png`, 1920 × 1080, con lo importante en la zona segura central 3:4 porque la app la muestra como tarjeta vertical en el inicio y como banner 16:9 en News), las dos en `public/assets/social/hist-###/`. Usa las composiciones `DiosOyeMiniatura` y `DiosOyePortadaApp` de `src/video/dios-oye/brand/` (se crean con el Cap 1 y se reutilizan). Muestra las dos opciones de arte si las hay y deja que la persona elija.
- **Versión larga (YouTube, desde 2026-11-20):** se entrega como video normal, no como Short: MP4 largo de publicación (9:16), **título y descripción de YouTube** para video normal (la historia, "Testimonio real", el alias y la aclaración de voz y nombre) y portada; sin caption de Instagram. Los **Ecos** que se saquen de ella se cierran aparte, con el copy de siempre (Instagram y Shorts).
- **El permiso no bloquea la publicación** (decisión de la persona usuaria, 2026-11-24): si la persona mandó su testimonio, acepta que se publique, en la versión larga y en los Ecos. La persona usuaria está en contacto con ella. No pidas autorización escrita ni constancia, y no pongas un estado «pendiente: autorización».

## Hilos y Dios oye: recursos finales de redes (carrusel de Instagram y portada de la app)

Formato y estilos aprobados por la persona usuaria el 2026-12-01, en `docs/redes/CARRUSELES.md`. La portada de la app con arte vertical (AP) sigue en propuesta: inclúyela, pero márcala como opcional mientras `CARRUSELES.md` §9 diga «pendiente». Tú no generas artes: los genera `$ismv-artes`.

Cuando se cierra un capítulo largo de **Los Hilos de Dios** o de **Dios oye**, además de la entrega de YouTube (`docs/deliveries/HIST-###-copy-youtube.md`), crea **`docs/<hilos|dios-oye>/<slug>-redes.md`** (modelo: `docs/dios-oye/nadie-me-ve-redes.md`) con:

1. **Las 8 láminas** (1080 × 1350, 4:5). Las 7 de contenido, en el orden fijo de `CARRUSELES.md` §3: gancho, lo que se siente, la historia, el giro, la cita, la enseñanza y ver el capítulo. La 8 es **la invitación final fija** de §4: seguir la cuenta y la app en Google Play, con un personaje **de hoy** distinto o en una pose nueva (revisa la tabla de §10 para no repetir) y una pantalla real de la app en el celular, tomada de `public/assets/brand/app-screens/`. Cada una con su antetítulo, frase principal y cuerpo, condensados del **guion aprobado** (25 palabras como máximo; 12 en la portada) y con **una frase resaltada** marcada `==así==`. La cuenta de Instagram (`@soy_ismael_ai`) va en todas. Las cuentas y los enlaces de Ismael salen solo de `CARRUSELES.md` §2. La página web no se menciona hasta que la persona usuaria avise que existe. La cita va literal en RVR1960, con su referencia, y la enseñanza sin comillas. En Hilos, primera persona e «Inspirado en historias reales» en el pie de cada lámina; en Dios oye, segunda persona y sin marcar género.
2. **El texto alternativo** de cada lámina.
3. **El pie de foto** con la plantilla de `CARRUSELES.md` §6.1 y **el primer comentario** genérico de §6.2, copiado tal cual (solo queda `XXXXXXXXXXX` en la URL para que la persona la cambie).
4. **La lista de generación y los 6 prompts para Codex** (R1–R4 para las láminas 1, 3, 4 y 6; R5 para el personaje de la lámina 8; y AP para la portada de la app), rellenando las plantillas de `docs/redes/PLANTILLAS-CODEX.md`:
   - la Dirección común del programa, copiada literal (testimonios para Hilos, bíblica para Dios oye);
   - las fichas literales del documento de prompts del capítulo (o de `docs/dios-oye/PERSONAJES.md` para Iris y Franco);
   - como adjunto, solo las **bases aprobadas** de `public/assets/characters/`. Escenas nuevas: no se reutilizan las del video.
5. Los pasos después de aprobar los artes (`CARRUSELES.md` §9): `$ismv-artes` con este documento, y después componer en Remotion las láminas (`HilosCarrusel` / `DiosOyeCarrusel`, en `src/video/redes/`) y la portada de la app (`HilosPortadaApp` / `DiosOyePortadaApp`, 1920 × 1080 con zona segura 3:4), en `public/assets/social/hist-###/`.

En la entrega de YouTube, enlaza el `<slug>-redes.md` y recuerda: el carrusel se publica el mismo martes, después del video; el primer comentario se fija arriba y el enlace del capítulo va en la bio. El carrusel no bloquea la publicación del video.

## Gate de publicación

- Distingue la aprobación creativa del permiso para publicar cada arte, música, efecto o voz.
- **Voz Fish:** solo es publicable si se generó con un plan pago que dé uso comercial y si la voz elegida lo permite. Una voz "de uso libre" generada con la cuenta gratuita sigue siendo de uso no comercial (`public/assets/audio/README.md`). Si no consta, el estado es **publicación pendiente: voz**.
- El paquete incluye una portada vertical propia del episodio. La imagen guía puede vivir en `public/assets/concepts/episodes/<episodio>/`; el arte aprobado para publicar va en `public/assets/social/<hist>/` y usa el símbolo oficial, nunca un logo generado.
- Si el informe o las fuentes registran derechos sin confirmar, crea el documento de copy, pero etiqueta el estado **listo para revisión de copy; publicación pendiente** y especifica el recurso y la decisión pendiente. No declares el MP4 listo para publicar.
- No elimines, alteres ni sustituyas el render aprobado. No subas el video, no publiques el copy, no envíes mensajes y no registres el episodio como publicado.
- La persona conserva la decisión final para aprobar el copy y publicar. Actualiza el índice solo para reflejar con precisión la entrega del copy y los bloqueos, nunca para inferir una aprobación o publicación.

## Resultado

Entrega el enlace al Markdown local (y, en Hilos y Dios oye, al `<slug>-redes.md`), los dos copys listos para copiar, el título de YouTube y las rutas del MP4 y de la portada. Resume cualquier condición pendiente. No arranques servidores, no ejecutes pruebas y no hagas commits.
