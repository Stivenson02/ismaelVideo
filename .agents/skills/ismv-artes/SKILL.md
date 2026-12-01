---
name: ismv-artes
description: Genera de corrido, uno por uno, todos los artes de una historia a partir de su documento de prompts (`<slug>-prompts.md`), los guarda con el nombre exacto en `art-inbox/<hist>/` y, al terminar el lote, pide a la persona que apruebe los artes o diga cuáles mejorar. Si el documento pide pantallas de la app de Ismael, las crea con la réplica en código (mockup en Remotion) y las renderiza como imágenes. Es el paso entre ismv-recursos e ismv-preproduccion. No genera voz ni música.
---

# ISMV Artes

Antes, la persona copiaba cada prompt en el generador de imágenes, miraba el resultado, lo descargaba y lo guardaba con su nombre, uno por uno. Esta skill hace lo mismo sola: recorre el documento de prompts en orden, genera cada imagen, la guarda donde va y sigue con la siguiente. **No hay aprobaciones en medio** (decisión de la persona, 2026-11-23): los prompts ya los validó la persona. Hay **una sola aprobación, al final del lote**.

## Entrada

- El código `HIST-###` (se resuelve en `docs/episodes/INDEX.md`) o la ruta del documento de prompts, por ejemplo `docs/testimonios/<slug>-prompts.md` o `docs/episodes/<slug>-prompts.md`. También acepta el documento de **recursos finales de redes** de Hilos y Dios oye (`docs/<hilos|dios-oye>/<slug>-redes.md`): sus artes (R1–R5 y AP) son imágenes terminadas, con fondo y **sin croma**, y se guardan en `art-inbox/<hist>/REDES/`. En la revisión rápida, en lugar del croma comprueba lo que pide `docs/redes/PLANTILLAS-CODEX.md` (sin texto, sin hilos ni ondas dibujadas, la zona de texto lisa y oscura).
- Opcional: solo una prioridad (`A`, `B` o `C`), o una lista de IDs para regenerar.

## Antes de empezar

- Lee `AGENTS.md` (si estás en el repositorio) y el documento de prompts completo. Para revisar los resultados, ten a mano las reglas de la línea que aplica en `docs/DIRECCION-VISUAL.md`; no cambies los prompts por ellas.
- Necesitas una herramienta de generación de imágenes que acepte **imágenes adjuntas**: las hojas de sprites llevan adjunta su base y las capas, su escena completa. Si no tienes ninguna, detente y dilo. No inventes imágenes por otros medios ni uses un servicio de pago que la persona no haya pedido.
- No pidas permiso para empezar ni entre imagen e imagen.

## Orden

1. Si el documento tiene una **«Lista de generación»**, síguela fila por fila. Cada fila trae el ID, la **Salida** (dónde guardar) y qué **Adjuntar**.
2. Si no la tiene (formato anterior), sigue las fases del documento en orden: personajes, escenarios (primero la escena completa, después sus capas), props, hojas de sprites y portada. El nombre de cada archivo sale de la **«Tabla de entrega»**: `art-inbox/<hist>/<carpeta>/<archivo>`.
3. Siempre primero lo que otras imágenes necesitan adjunto: las bases antes que sus hojas y la escena completa (`full`) antes que sus capas (`l0`, `l1`…).
4. Las **pantallas de la app** (filas `APP-…`, fase «Pantallas de la app» o, en documentos viejos, «Capturas de la app») **no se piden al generador de imágenes**: se hacen con la réplica de la app, como dice la sección [Pantallas de la app](#pantallas-de-la-app-mockup). Hazlas al final del lote.
5. La voz no la haces.

## Por cada imagen

1. **Prompt:** envía exactamente el texto del bloque `text` de ese ID, sin añadir ni quitar nada. Si dentro del bloque hay líneas que empiezan por `[Adjuntar` (formato anterior), no las mandes como texto: dicen qué imagen adjuntar.
2. **Adjuntos:** adjunta solo las imágenes que indica (las rutas son relativas a la raíz del repositorio y ya las generaste en este lote). **No adjuntes las imágenes de estilo** de `public/assets/concepts/` aunque el documento lo sugiera: el generador copia sus caras y todos los personajes salen iguales (decisión de la persona, 2026-11-23).
3. **Formato:** la proporción que pide el prompt, a la mayor resolución disponible. En las hojas de sprites, si el generador puede ampliar, amplía ×2.
4. **Revisión rápida** antes de guardar:
   - fondo de croma liso, sin sombras ni degradados (verde `#00FF00`, o magenta `#FF00FF` donde lo pide el prompt);
   - sin texto, letras, números ni logotipos;
   - en una hoja, la cuadrícula pedida, cada figura completa dentro de su celda, a la misma escala y en la misma posición;
   - los personajes que pide el prompt, ni uno más; las personas con cara (nunca en silueta, salvo seres santos) y sin parecido con nadie real o conocido;
   - en una capa, el mismo encuadre que la escena completa.
   Si falla claramente, regenera hasta dos veces. Si sigue fallando, guarda el mejor intento y anótalo.
5. **Guarda** como PNG en la ruta de **Salida** (crea la carpeta si no existe). Si el archivo ya existe, no lo sobrescribas: guarda `-v2`, `-v3`… y anótalo.
6. **Anota** en `art-inbox/<hist>/_artes-log.md` (privado, fuera de git): ID, archivo, intentos y cualquier observación.
7. Sigue con la siguiente imagen.

**Si trabajas fuera del repositorio** (por ejemplo, en ChatGPT con la skill y el documento adjuntos): entrega cada imagen como descarga con el nombre de su Salida sin la carpeta de la historia (`EP/base.png` → `EP-base.png`) y, al final, si puedes, un ZIP con las carpetas de `art-inbox/<hist>/` tal como las pide el documento.

## Pantallas de la app (mockup)

Las pantallas de la app de Ismael **no se capturan ni se dibujan con IA**: se recrean con la réplica de la app que vive en el repositorio, `src/video/brand/app/` (decisión de la persona, 2026-11-23). Es una copia fiel del diseño de la app (paleta «Alba», Lora y Geist, la pantalla del Día y la guía de Ismael), con una cuenta de demostración. Guía completa: `public/assets/brand/app-screens/README.md`.

**Antes de hacer una pantalla, mira si ya existe:** si `public/assets/brand/app-screens/` ya tiene una aprobada con ese tipo y ese pasaje (por ejemplo, `lectura-santiago-1.png`), no la repitas: anótala como reutilizada.

**Por cada pantalla nueva** (solo dentro del repositorio):
1. **El texto bíblico no se escribe de memoria.** Tráelo en RV1960 de bolls.life, la misma fuente que usa la app: `https://bolls.life/get-text/RV1960/<libro>/<capítulo>/` (número de libro en el orden protestante: Génesis = 1, Ezequiel = 26, Mateo = 40, Santiago = 59, Apocalipsis = 66). Quita las etiquetas HTML y junta los espacios dobles. Si no puedes consultarlo, detente y dilo.
2. **Contenido:** añade en `src/video/brand/app/content.ts` un `Passage` (referencia como la muestra la app, por ejemplo `Santiago 1:5-8`; `version: 'RV1960'`; los versículos; y `highlight` con los versículos a resaltar). Si la ficha pide la guía, añade también su `Guide` con el texto que trae el documento de prompts, sin cambiarlo. Usa nombres como los que ya están (`SANTIAGO_1_5_8`, `GUIA_SANTIAGO_1_5`).
3. **Imagen fija:** en `src/video/brand/app/Stills.tsx` crea su componente con `AppStill` y `ReadingScreen` (lectura) o `GuideScreen` (guía), con la hora y la fecha de la ficha. Regístralo en `src/video/Root.tsx`, dentro de la carpeta `App-de-Ismael`, como `<Still … width={1170} height={2532} />`. El ID del still es el de la ficha (por ejemplo, `AppLecturaSantiago1`).
4. **Renderiza** con `npx remotion still src/video/index.ts <IdDelStill> <Salida>` (la Salida es `art-inbox/<hist>/APP/<tipo>-<libro>-<capítulo>.png`). No arranques el estudio ni un servidor.
5. **Míralo:** el texto completo y bien escrito, el versículo resaltado, nada cortado arriba, sin datos de nadie. Si el pasaje no cabe sobre el menú de abajo, acórtalo a la unidad más corta que tenga sentido y anótalo.
6. Anótalo en `_artes-log.md` como cualquier otro arte.

**Solo hay dos tipos de pantalla:** lectura (`ReadingScreen`) y guía (`GuideScreen`). Si la ficha pide otra (Planes, Palabra del día, Oración…), no la inventes: déjala pendiente y avisa que primero hay que construirla, copiando el diseño de la rama `dev` de `../ismael` (solo lectura, sin abrir sus `.env`).

**Fuera del repositorio** (ChatGPT) no puedes hacer las pantallas: déjalas anotadas como pendientes para hacerlas en el repositorio (Codex o Claude), con la ficha tal cual.

## Al terminar el lote

1. Resume en el chat: cuántas imágenes se generaron, cuáles tuvieron problemas y dónde quedaron. Muéstralas (o una hoja de contacto, si la herramienta lo permite).
2. Pregunta: **«¿Apruebas los artes de recursos?»**
   - **Sí:** registra la aprobación con la fecha en `<slug>-recursos.md` (sección «Artes generados»: qué se generó, intentos y observaciones) y en la fila de la historia en `docs/episodes/INDEX.md`. Los artes quedan aprobados y listos para `$ismv-preproduccion HIST-###`. Si entre lo aprobado hay pantallas de la app, cópialas a `public/assets/brand/app-screens/` y añádelas a la tabla de aprobadas de su README. Recuérdale a la persona lo que sigue siendo suyo y a mano: **la voz, la música y los sonidos**.
   - **No:** pregunta cuáles mejorar y qué cambiar. Regenera solo esas, como `-v2`. Si la que se rechaza es una base o una escena completa, regenera también lo que depende de ella (sus hojas o sus capas). Después, vuelve a preguntar.
3. Si para mejorar una imagen hace falta cambiar su prompt, cámbialo solo para esa generación, anótalo en el registro y, al final, propón el cambio del documento de prompts para la próxima vez. No edites el documento de prompts por tu cuenta.

## Límites

- Solo genera las imágenes y las pantallas de la app del documento. No escribas en `public/assets/`: eso lo hace `ismv-preproduccion` con los artes aprobados. La única excepción son las pantallas de la app aprobadas, que van a `public/assets/brand/app-screens/`.
- En el código solo tocas lo que piden las pantallas de la app: `content.ts`, `Stills.tsx` y el registro en `Root.tsx`. No cambies el diseño de la réplica (`IsmaelApp.tsx`, `theme.ts`) por tu cuenta.
- No generes voz, música ni efectos.
- No uses nombres reales ni datos que identifiquen a nadie. Respeta `docs/DIRECCION-VISUAL.md`: personas con cara e inventadas, sin parecido con personas reales; nada gráfico en los momentos duros.
- No hagas commits ni arranques servidores.
