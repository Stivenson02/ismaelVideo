---
name: ismv-recursos
description: Desglosa un guion aprobado en recursos de arte y audio, audita la biblioteca existente y entrega checklist y prompts solo para los elementos que faltan.
---

# ISMV Recursos

Prepara el levantamiento de recursos para una historia sin crear código ni declarar listo un archivo solo porque existe.

## Fuentes

- Lee `AGENTS.md`, `docs/FLUJO-DE-TRABAJO.md`, `docs/DIRECCION-VISUAL.md`, `docs/ASSET-CATALOG.md` y el episodio identificado en `docs/episodes/INDEX.md`.
- Consulta el resultado de un spike técnico cuando ayude a evaluar una técnica, formato, rig, alfa o movimiento de cámara.
- No edites las skills oficiales de Remotion; aplica la dirección de Ismael desde esta skill y los documentos del proyecto.
- Para narración, usa [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/) como herramienta fija del proyecto y consulta `public/assets/audio/README.md`. Registra voz, archivo, fecha/plan de generación y derechos; una referencia interna no equivale a voz publicable.

## Testimonios

Si el código corresponde a un testimonio (nombre "Testimonio —", documento en `docs/testimonios/`):
- Parte del guion aprobado y de su desglose visual.
- Usa la **Dirección común testimonios** y las reglas de representación de `docs/DIRECCION-VISUAL.md`. Las referencias de `public/assets/concepts/testimonios/estilo/` sirven para entender el estilo, pero **no se adjuntan en los prompts** (decisión de la persona, 2026-11-23): el generador copia sus caras y todos los personajes salen iguales. No escribas la línea `[Adjuntar como referencia de estilo: …]`.
- La ficha del personaje respeta el anonimato: genérico por defecto, o con parecido solo si la persona lo pidió. Nunca uses el nombre real ni datos que identifiquen en los prompts.
- **Las personas se dibujan con cara, nunca en silueta** (decisión de la persona, 2026-11-22): es animación con nuestro estilo y nada es real, así que todo personaje humano (quien da el testimonio, su familia, niños, parejas, vecinos, grupos y gente lejana) se diseña inventado, con cara y sin parecido con nadie real. Cada uno lleva su ficha escrita y su base; en grupos y planos lejanos van caras sencillas. **La silueta se reserva para los seres santos** (Dios, ángeles y lo celestial, según «Seres celestiales y lo sobrenatural» de `docs/DIRECCION-VISUAL.md`). Un tercero muy delicado (por ejemplo, quien maltrató a alguien) puede no dibujarse para no volverlo villano; decláralo en el levantamiento.
- **Inserto de la app de Ismael** (si el guion lo tiene; reglas en `docs/testimonios/README.md`, «La app de Ismael en los testimonios»): la pantalla **no se captura ni se pide como prompt de imagen**. Se hace con la réplica de la app en código, `src/video/brand/app/` (decisión de la persona, 2026-11-23; guía en `public/assets/brand/app-screens/README.md`). En el documento de prompts deja una **ficha por pantalla** (ver «Documento de prompts») para que `$ismv-artes` la cree. Si ya hay una aprobada con ese tipo y pasaje en `public/assets/brand/app-screens/`, reutilízala. Hoy hay dos tipos de pantalla: **lectura** (el Día con el pasaje) y **guía** (la reflexión de Ismael; en la app, «Prepárame la reflexión y la oración»). Si el guion necesita otra, dilo como bloqueo: primero hay que construirla copiando el diseño de la rama `dev` de `../ismael`.
- **Narrador a cámara con la boca sincronizada** (decisión de la persona, 2026-11-24; detalle en `docs/testimonios/README.md`, «El narrador a cámara»): incluye siempre, al final del documento de prompts, una **Fase de narrador a cámara** con la base del protagonista de hoy en plano medio corto (editada desde su base adulta), un parpadeo y cinco bocas (entreabierta, «a», «e», «o» y «f»), más una sonrisa serena opcional. Copia los prompts de la Fase 7 de `docs/hilos/esteban-dejar-de-senalar-prompts.md` (EPH) cambiando solo la ficha del personaje, y marca en el documento de recursos los **tramos a cámara** (`N1…Nn`, unos 30–55 s) en los tramos largos de solo gestos o de reflexión en presente. Pónlos como propuesta para aprobar con los artes. Es la excepción a «ninguna boca se anima al ritmo del audio»; fuera de esos tramos esa regla sigue.
- El guion de voz va en `docs/testimonios/<slug>-voz.md`, con los mismos audios por frase. Indica si lo lee la persona (con las instrucciones de grabación de `docs/testimonios/README.md` §2) o si se genera en Fish como "voz recreada".
- Todo lo demás (escenas, capas, hojas de sprites, tabla de entrega) funciona igual.

## Dios oye

Si el código es un episodio de **Dios oye** (documento en `docs/dios-oye/`; reglas en `docs/dios-oye/README.md`):
- **Lienzo 1920 × 1080 (16:9).** Pide los fondos en formato horizontal ancho (16:9 o más, según el recorrido de cámara) y con la acción principal en el centro. Ya no se saca un corte vertical de Eco (2026-12-01): basta la ventana 16:9. Esto reemplaza las reglas de formato vertical de abajo para este programa.
- **Reutiliza primero:** los artes de Ecos anteriores del mismo relato (por ejemplo, Agar de HIST-001), ensanchando el fondo si hace falta. Pide solo lo que falta.
- **Protagonistas del presente: Iris y Franco** (decisión de la persona, 2026-11-27). Su única fuente de diseño es `docs/dios-oye/PERSONAJES.md`: lee ahí quién protagoniza el capítulo y el inventario de lo que ya existe. Reutiliza sus piezas aprobadas; para pedir algo nuevo, usa las plantillas de ese documento, **copia su ficha literal** (nunca la reescribas ni inventes rasgos) y adjunta su base aprobada. Al pedir una pieza nueva, añádela a su inventario como «pedida».
- **App:** la pantalla de Planes no existe aún en `src/video/brand/app/`. Si el guion la pide, confirma en la rama `dev` de `../ismael` (solo lectura) que la función existe y deja su ficha de pantalla; si no existe, usa la pantalla de lectura.
- **Portadas con plantilla fija** (`docs/dios-oye/PORTADAS.md`, decisión de la persona, 2026-11-27): pide el **arte de portada** sin texto con la plantilla de ese documento, uno del protagonista y otro del relato bíblico si los dos sirven, para que la persona elija. De ese arte salen la miniatura de YouTube (1280 × 720) y la portada de la app (1920 × 1080 con zona segura 3:4), que se componen en Remotion en el cierre.

## Auditoría

1. Desglosa el guion aprobado por escena y acción necesaria: mini escena del gancho cotidiano, puente, beats bíblicos, imagen de enseñanza y remate/transición a la placa. Para cada una registra duración estimada, plano, acción y recursos; no presupongas que el gancho se resuelve con subtítulos.
2. Inspecciona la biblioteca `public/assets/` y confirma la existencia real de cada archivo. Cuando la imagen afecte la decisión, mírala; comprueba alfa, formato, tamaño, legibilidad, transparencia real, capas, solapes y cobertura del movimiento de cámara.
3. Clasifica cada elemento como `idea`, `disponible`, `animatic`, `final` o `no requerido`, con la razón. Una cuadrícula dibujada dentro del PNG no es transparencia. Distingue arte compuesto de capas independientes.
4. **Calcula el lienzo antes de escribir el prompt de un fondo.** Usa la cámara, profundidad de capa, desplazamiento y zoom aprobados junto con `docs/technical/spikes/SPIKE-001-resultado.md`; registra ancho y alto mínimos por escena/capa. Para un plano vertical fijo pide al menos 1080 × 1920. Con paneo, tilt, parallax o zoom, pide las dimensiones calculadas para que cada capa cubra toda la ventana durante el recorrido, con margen y solape. No aceptes “panorámico” como especificación suficiente ni supongas que una imagen ancha también tiene altura para llenar 9:16. Si el generador devuelve un lienzo insuficiente, clasifícalo como concepto/guía y pide extensión o regeneración antes de considerarlo utilizable.
5. Incluye personaje, fondo, utilería, marca, voz, música/efectos, textos y portada vertical para Instagram, también para la escena cotidiana del gancho y cualquier regreso visual al final. Señala qué recurso se puede reutilizar entre apertura y remate; no pidas piezas que el guion no necesita.
6. Crea prompts para los recursos ausentes o insuficientes, incluida la portada social del episodio, respetando `docs/DIRECCION-VISUAL.md` y las fichas escritas de personaje del episodio; no hagas obligatorio adjuntar imágenes de personaje. Deja claro si un prompt produciría una imagen guía, una capa, una pieza de personaje o un arte de publicación.
7. Si un plano propone cambio de expresión, inventaría cada variante del set y comprueba registro de rostro, encuadre, luz y fondo. Si propone diálogo con boca animada, verifica base limpia, formas transparentes, anclaje y voz de personaje aprobada. No cuentes el primer plano actual de Agar como variantes o piezas de boca inexistentes.
8. **Personajes animados: método de capas** (`docs/technical/ANIMACION-POR-CAPAS.md`). Cada personaje lleva una **base de diseño**, que se genera antes que sus hojas y va adjunta en ellas. Cada movimiento de un plano se pide como **hoja de sprites**: una imagen con todos sus cuadros en cuadrícula (4 → 2 × 2 en 2:3; 6 → 3 × 2 en 1:1), con los cambios de cara y los parpadeos que el guion usa de verdad. Esta es la forma preferida por la persona. La alternativa, cuando haga falta más resolución, es pedir cada cuadro como **edición de la base**. Nunca se piden dibujos sueltos. Dos hojas del mismo personaje no coinciden exactamente: el paso de una a otra cae en un corte. Un giro de cabeza o de cuerpo se pide como **hoja de giro** o se resuelve con corte, cámara u oclusión.
   - **Movimientos continuos** (decisión de la persona, 2026-11-30): si el guion tiene a alguien que corre o camina en cuadro, pelo, velo o manto al viento, un giro, o un elemento vivo (fuego, humo, agua que cae, bandera, aves), pídelo como **hoja de ciclo** con la plantilla que corresponda de `docs/technical/ANIMACION-POR-CAPAS.md` §8 (8.2 carrera o caminata, 8.3 bucle de viento, 8.4 giro, 8.5 elemento en bucle). Una fila por ciclo en la Lista de generación, con su base adjunta, y su comando en la tabla de entrega (`sprites --no-align --no-stabilize` para carrera, caminata y elementos; `sprites` normal para el viento). No pidas un ciclo que el plano no muestra: si la figura se ve pequeña y de lejos, a veces basta con la cámara.
   - **Ambiente:** en el desglose por plano agrega una columna **Ambiente** con el efecto en código que lo acompaña (regla de los tres movimientos, `docs/technical/EFECTOS-DE-AMBIENTE.md`). No pidas como arte lo que el código ya hace (polvo, arena, calor, lluvia, destellos, chispas).
9. **Voz:** entrega `docs/episodes/<slug>-voz.md` con el texto aprobado dividido en audios de una frase o tramo, por debajo del límite de caracteres de Fish (~500): nombre de archivo, plano, caracteres, interpretación y un bloque listo para copiar por audio. Las citas bíblicas van en audios propios. No cambies el texto aprobado.

10. Para cada cambio entre escenas, elige una transición que responda a la acción y a los recursos reales; usa `docs/technical/TRANSICIONES-VISUALES.md` como catálogo. Si se propone una disolvencia, comprueba registro de encuadres y capas; si se propone oclusión o wipe, incluye una capa capaz de cubrir el cuadro. No presupongas dip a negro.

## Construcción obligatoria de prompts visuales

- Lee `docs/DIRECCION-VISUAL.md` e incluye **completa y literalmente** la sección “Base común para prompts de diseño” en cada **prompt de generación** (bases de personaje, escenas completas, props, portada), junto con el sujeto, la acción, el plano, la composición, el formato, el tamaño y el fondo de croma que pide ese recurso.
- Las **hojas de sprites** son prompts de generación: llevan la Dirección común, la base adjunta, la cuadrícula, la posición fija de la figura en cada celda y un renglón por cuadro (reglas en `docs/technical/ANIMACION-POR-CAPAS.md` §3).
- Los **prompts de edición** (capas de fondo y, si se usan, poses o caras sobre una base) usan la plantilla de edición de `docs/technical/ANIMACION-POR-CAPAS.md` §4 y **no** repiten la Dirección común: el estilo ya viene en la imagen adjunta, y repetirlo invita al generador a redibujar todo. Cada edición dice qué imagen adjuntar, qué cambia y qué debe seguir idéntico.
- Fondo de generación: verde liso `#00FF00` para personajes y props. Para capas de fondo, usa magenta `#FF00FF` cuando la capa lleve vegetación verde saturada. Revisa que la ficha del personaje no use el color del croma.
- Formato: pide una proporción que el generador ofrezca (2:3, 3:4, 4:5, 9:16, 1:1) a la mayor resolución disponible y anota el lienzo final; la preproducción escala al tamaño calculado.
- Fondos por capas: pide primero la escena completa (`full`) y luego cada capa como edición de esa escena (quitar lo cercano y pintar lo que hay detrás; aislar el primer plano sobre croma). No pidas "tres capas en un archivo": el generador no lo entrega.
- Mantén continuidad mediante una ficha escrita por personaje dentro del episodio: rasgos distintivos, edad aparente, cabello/barba, vestuario y paleta. Repite esa ficha sin variaciones en todos los prompts donde aparezca. No exijas que la persona adjunte una imagen de personaje en cada generación.
- No prometas identidad exacta de rostro solo por repetir texto. Si una transición requiere variantes registradas, pide un set conjunto desde el diseño base o indica que requiere edición sobre ese diseño; clasifica resultados independientes como pendientes de revisión de continuidad.
- Para escenas modernas aprobadas (por ejemplo el gancho cotidiano), añade una excepción breve y explícita a “sin elementos modernos”; no la apliques a escenas bíblicas.
- Los prompts de fondos incluyen explícitamente formato vertical de salida y dimensiones mínimas calculadas para ese plano. Si todavía no se conoce el recorrido de cámara, registra la dimensión como pendiente y limita el prompt a una imagen guía; no inventes “panorámico” como sustituto del cálculo.
- En un fondo por capas, pide capas separadas sobre un mismo lienzo y sistema de coordenadas, con solape suficiente detrás de las capas cercanas. En una imagen guía compuesta, declara que es solo una referencia estática, no un paquete de capas.
- La portada social usa lienzo vertical, conserva una zona de título segura y deja la tipografía y el logotipo oficial para composición editable posterior.

## Documento de prompts

Entrega `docs/episodes/<slug>-prompts.md` (en testimonios, `docs/testimonios/<slug>-prompts.md`), el único lugar de donde salen los prompts (el checklist enlaza a él y no los duplica). **Lo recorre un agente con `$ismv-artes`, de corrido y sin detenerse** (decisión de la persona, 2026-11-23), así que debe poder leerse sin ambigüedad. Debe contener:

- una sección corta **«Para un agente que genere las imágenes»** y las reglas de generación resumidas (croma, formato, hojas de sprites);
- la **«Lista de generación»**: una fila por imagen, en orden de dependencia (primero lo que otras necesitan adjunto: bases de personaje y escenas completas; después capas, hojas, props y portada), con ID, **Salida** exacta (`art-inbox/<hist>/<carpeta>/<archivo>.png`), **Adjuntar** (rutas de imágenes del mismo lote) y prioridad (A: animatic; B: video final; C: publicación);
- por cada imagen, un encabezado `### <ID> — <título>`, una línea **Salida · Adjuntar · Prioridad** y un bloque `text` que contenga **solo el prompt**, listo para enviarse tal cual (sin líneas `[Adjuntar …]` dentro);
- **sin aprobaciones intermedias** (✋) dentro del lote: la persona aprueba todo junto al final, cuando `$ismv-artes` termina, o dice cuáles mejorar;
- **sin la línea de referencia de estilo** (`[Adjuntar como referencia de estilo: …]`): el generador copia las caras de esa imagen;
- las **pantallas de la app**, si las hay, en una fase aparte, **«Pantallas de la app (mockup)»**, y como filas `APP-…` al final de la «Lista de generación» (marcadas «mockup», no imagen de IA). Cada pantalla lleva una ficha con:
  - ID (`APP-1`…), tipo (**lectura** o **guía**) y plano donde se usa;
  - pasaje: referencia como la muestra la app (`Santiago 1:5-8`), versión `RV1960` y versículos a resaltar. **No copies el texto bíblico**: `$ismv-artes` lo trae de bolls.life, la fuente de la app;
  - hora del celular y fecha (si la historia sugiere un momento, por ejemplo «en mis mañanas» → 6:15);
  - ID del still en Remotion (`AppLectura<Libro><Capítulo>`, `AppGuia<Libro><Capítulo>`) y Salida (`art-inbox/<hist>/APP/<tipo>-<libro>-<capítulo>.png`);
  - para la guía, su contenido de ejemplo completo, escrito por el equipo, sobrio y fiel al pasaje: contexto, dos o tres puntos de «Qué dice el pasaje», «Para la vida», «En resumen», una oración breve y dos preguntas para pensar. Nunca como palabras de quien da el testimonio ni como autoridad espiritual;
- la **tabla de entrega**: ID → archivo en `art-inbox/<hist>/` → destino en `public/assets/` → comando de preproducción.

Formato de referencia: `docs/hilos/esteban-dejar-de-senalar-prompts.md` (versión 2).

Actualiza el checklist del episodio y el catálogo solo cuando cambie su inventario estable. Mantén los originales. Entrega un resumen de bloqueos y qué objetivo permiten los recursos: animatic o video final. El siguiente paso es **`$ismv-artes HIST-###`**, que genera el lote (y las pantallas de la app, con la réplica) y pide una sola aprobación al final. La voz, la música y los sonidos los hace la persona a mano. Con los artes aprobados, sigue `$ismv-preproduccion`.
