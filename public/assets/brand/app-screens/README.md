# Pantallas de la app de Ismael (compartidas)

Pantallas de la app de Ismael para los videos que muestran un celular con la app (testimonios y la serie de Ana). Son recursos de marca compartidos: no son de una sola historia.

**Desde el 2026-11-23 son pantallas recreadas, no capturas** (decisión de la persona). La réplica vive en `src/video/brand/app/`:

- `theme.ts`: paleta «Alba» y fuentes (Lora para la lectura, Geist para la interfaz), copiadas de `../ismael/src/app/globals.css` y `layout.tsx` (rama `dev`, solo lectura).
- `IsmaelApp.tsx`: la pantalla del Día con la lectura (`ReadingScreen`), la guía de Ismael (`GuideScreen`), el marco de la app (`AppScreen`), la imagen fija (`AppStill`) y el celular para el inserto (`PhoneFrame`).
- `content.ts`: pasajes en RV1960 (de bolls.life, la fuente de la app) y guías de ejemplo escritas por el equipo.
- `Stills.tsx`: las imágenes fijas registradas en Remotion, carpeta `App-de-Ismael` (1170 × 2532, como una captura de 390 × 844 a 3×).

**Reglas** (`docs/testimonios/README.md`, «La app de Ismael en los testimonios», y `docs/youtube/FORMATO.md` §8.1):
- **Cuenta de demostración:** sin foto de perfil, sin saldo de créditos y sin datos ni reflexiones de personas reales.
- **Texto bíblico en RV1960**, no en NVI.
- **Solo funciones que existen hoy** en la app (se confirma en `../ismael`, solo lectura, antes de cada video). Si la app cambia su diseño, se actualiza `theme.ts` o `IsmaelApp.tsx`.
- La guía de IA es contenido de ejemplo: sobrio, fiel al pasaje y nunca como autoridad espiritual.

**Quién las hace:** `$ismv-recursos` deja en el documento de prompts una ficha por pantalla (tipo, pasaje, versículos a resaltar, hora, fecha, ID del still, Salida y, si es guía, su contenido de ejemplo). `$ismv-artes` trae el texto bíblico de bolls.life (`https://bolls.life/get-text/RV1960/<libro>/<capítulo>/`), lo añade a `content.ts`, crea el still en `Stills.tsx`, lo registra en `Root.tsx` (carpeta `App-de-Ismael`, 1170 × 2532) y lo renderiza. Hoy hay dos tipos: lectura y guía; otra pantalla se construye antes copiando el diseño de la rama `dev` de `../ismael`.

**Para renderizar una imagen fija:**

```bash
npx remotion still src/video/index.ts AppLecturaSantiago1 art-inbox/hist-007/APP/lectura-santiago-1.png
```

**Aprobadas por la persona (2026-11-23):**

| Archivo | Pantalla | Historia |
|---|---|---|
| `lectura-santiago-1.png` | Lectura de Santiago 1:5-8, versículo 5 resaltado | HIST-007 |
| `guia-santiago-1.png` | Guía de Ismael para Santiago 1:5-8 (contenido de ejemplo) | HIST-007 |
| `lectura-ezequiel-36.png` | Lectura de Ezequiel 36:25-27, versículo 26 resaltado | HIST-006 |
| `lectura-juan-21.png` | Lectura de Juan 21, versículos 15–17 resaltados | HIST-017 (aprobada 2026-12-01) |

Las imágenes de cada historia quedan primero en `art-inbox/<hist>/APP/` para revisarlas y, ya aprobadas, se copian aquí con el nombre `<pantalla>-<pasaje>.png` (por ejemplo, `lectura-santiago-1.png`). En el video conviene usar los componentes en vivo, que se pueden animar.

