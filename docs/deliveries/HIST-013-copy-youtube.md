# HIST-013 — Siento que nadie me ve | Dios oye - Cap 1 (YouTube)

**Revisión creativa:** aprobada por la persona usuaria el 1 de diciembre de 2026 («ya lo vi, quedó bien»), después de ver `review-02`.
**Estado de publicación:** **listo para subir.** El video final está terminado y la portada elegida es **Agar** (decisión de la persona usuaria, 2026-12-01). El copy es una propuesta; la persona usuaria decide la versión final.
**Publicación prevista:** martes 12 de enero de 2027 (piloto de Dios oye).

Es un **video normal de YouTube**: es horizontal (16:9), así que no corre el riesgo de quedar como Short, dure lo que dure. De Dios oye no se sacan Ecos (decisión del 2026-12-01): el capítulo se anuncia en Instagram con el carrusel.

## Antes de subir

1. **Portada: Agar** (elegida el 2026-12-01): `youtube-miniatura.png` y `app-portada.png`.
2. **Voz: no bloquea.** Es tu propia voz, grabada en el estudio local (registro en [`nadie-me-ve-voz.md`](../dios-oye/nadie-me-ve-voz.md)). No es voz de IA: no lleva la línea «Narración con voz generada por IA».
3. **Música y efectos: no bloquean.** Todo es de Pixabay, con su licencia registrada en [`MUSICA.md`](../youtube/MUSICA.md) (M06, M15, S06, S13, S32–S38). «Melodic Piano» (M06) es hecha con IA y se declara en la descripción.
4. **Después de subir:** en YouTube Studio, confirma que quedó en la lista de **Videos** (no en Shorts).

## Video de publicación

- **Archivo:** sin la etiqueta «ANIMATIC DE REVISIÓN».
  - Ruta en el proyecto: `public/videos/ismael-013-nadie-me-ve-publicacion.mp4`
  - Ruta local en Windows (no es una URL pública): `C:\Users\StivenAndresMaldonad\Documents\lk\ismaelVideo\public\videos\ismael-013-nadie-me-ve-publicacion.mp4`
- **Formato:** 1920 × 1080 (16:9), 30 fps, H.264 con audio AAC de 48 kHz estéreo, **5:55,44** (10 663 cuadros), 303,7 MB. Renderizado y comprobado el 2026-12-01: sin la etiqueta, con subtítulos, citas, frase remate, sting y pantalla final.
- **Contenido:** idéntico al `review-02` aprobado, sin la etiqueta. Composición `DiosOyeNadieMeVePublicacion`; se rehace con `npm run render:nadie-me-ve-publicacion`.
- **Pantalla final (5:41–5:55):** el texto («El Roi, el Dios que me ve», «Nadie es invisible para Él.» y la invitación a suscribirse) va en la mitad alta. La mitad baja queda libre para los **elementos de pantalla final** de YouTube Studio (Editor → Pantalla final, desde 5:41): el botón de suscribirse y, cuando exista, el siguiente capítulo o un video del canal. No hace falta para que funcione.
- **No subir** `review-01` ni `review-02`: llevan la etiqueta de animatic.

## Miniatura y portada de la app

**Elegida: Agar** (2026-12-01). Archivos para subir:

- Miniatura de YouTube: `public/assets/social/hist-013/youtube-miniatura.png` (1280 × 720)
- Portada de la app: `public/assets/social/hist-013/app-portada.png` (1920 × 1080)

Las dos opciones, con la plantilla fija del programa ([`PORTADAS.md`](../dios-oye/PORTADAS.md)), se conservan:

| | Miniatura de YouTube (1280 × 720) | Portada de la app (1920 × 1080, zona central 3:4) |
|---|---|---|
| **Agar** (el relato) | `public/assets/social/hist-013/youtube-miniatura-agar.png` | `public/assets/social/hist-013/app-portada-agar.png` |
| **Iris** (la protagonista) | `public/assets/social/hist-013/youtube-miniatura-iris.png` | `public/assets/social/hist-013/app-portada-iris.png` |

- Se componen en Remotion (`src/video/dios-oye/brand/Portadas.tsx`, composiciones `DiosOyeNadieMeVeMiniatura<Agar|Iris>` y `DiosOyeNadieMeVePortadaApp<Agar|Iris>`); los artes sin texto están en `public/assets/concepts/dios-oye/nadie-me-ve/`.
- Iris queda guardada para un capítulo suyo.
- Subir una miniatura propia exige que el canal esté verificado.
- **En la app:** la portada se sube con el punto de encuadre al centro (50 %); la app escribe el título encima, abajo.

## YouTube: título

**Título** (41 caracteres; el máximo es 100), con el formato del programa (`<El dolor> | Dios oye - Cap <N>`):

```text
Siento que nadie me ve | Dios oye - Cap 1
```

**Alternativa** (62 caracteres), si quieres nombrar el relato para quien busca la historia:

```text
Siento que nadie me ve: la historia de Agar | Dios oye - Cap 1
```

## YouTube: descripción, lista para copiar

```text
Escribiste en el grupo hace dos horas… y nadie respondió. Si sientes que nadie te ve, esta historia es para ti.

🎧 Dios oye · Capítulo 1
Cada capítulo parte de algo que duele y lo lleva a una historia de la Biblia.

Hace miles de años, una mujer vivió algo así. Se llamaba Agar: una sierva egipcia en la casa de Abram y Sarai, a la que casi nadie llamaba por su nombre. Huyó embarazada al desierto, y junto a una fuente, en el camino de Shur, el ángel de Jehová la halló y lo primero que hizo fue llamarla por su nombre. Allí supo que su hijo se llamaría Ismael, que significa «Dios oye», y ella le puso nombre a Dios: «Tú eres Dios que ve».

Años después la echaron de la casa con su hijo, con pan y un odre de agua. En el desierto de Beerseba se acabó el agua, y Agar se sentó lejos a llorar. Pero Dios oyó, la llamó otra vez por su nombre y le abrió los ojos: la fuente ya estaba ahí.

A Agar no se le arregló todo de un día para otro, pero no estuvo sola en el desierto. El Dios de Agar no mira tareas ni orillas de la foto: mira personas, y sabe cómo te llamas.

📖 Lo que dice el texto (RVR1960):
• Génesis 16:11: «Llamarás su nombre Ismael, porque Jehová ha oído tu aflicción».
• Génesis 16:13: «Tú eres Dios que ve».
• Génesis 21:17: «Y oyó Dios la voz del muchacho».

Para estos días: lee Génesis 16 y Génesis 21, despacio. Y cuando llegues a la fuente, quédate un momento ahí.

«Aunque nadie responda tu mensaje, hay Alguien que ya te escuchó.»

¿Alguna vez sentiste que nadie te veía? Cuéntanos en los comentarios, y suscríbete para acompañarnos en el próximo Dios oye.

Capítulos
0:00 Son las once de la noche
0:22 El cansancio de no contar
0:51 Agar, la sierva sin nombre
1:31 La huida al desierto
1:41 La llamó por su nombre
2:06 Ismael: Dios oye
2:20 «Tú eres Dios que ve»
2:38 Sara, Isaac y la despedida
3:05 El desierto de Beerseba
3:36 «Y oyó Dios la voz del muchacho»
4:03 La fuente ya estaba ahí
4:31 Dios vio, Dios oyó
4:50 No estuvo sola
5:04 Para ti, hoy
5:20 Una lectura para estos días

Es una animación: Iris, la protagonista del presente, es un personaje de ficción. El relato de Agar sigue Génesis 16 y 21; lo que se dice como aplicación es una reflexión, no una cita.

Música: «Melodic Piano», de The_Mountain (Pixabay), generada con IA, y «Autumn Memory (Orchestral Strings, Folk, Nostalgia)», de 38534292 (Pixabay).
Efectos de sonido: Pixabay.

#DiosOye #Agar #FeCristiana
```

## YouTube: etiquetas

371 caracteres de 500, contados como YouTube: con las comas y con comillas en las etiquetas que llevan espacios (comprobado con un script).

```text
dios oye, siento que nadie me ve, nadie me ve, Agar, Agar y Ismael, Agar en el desierto, Agar la sierva, el Dios que me ve, Dios que ve, El Roi, el roi, Ismael, Génesis 16, Genesis 16, Génesis 21, Genesis 21, Génesis 16:13, soledad, me siento solo, me siento sola, Dios me ve, Dios me escucha, historias de la biblia, reflexión cristiana, fe cristiana
```

## Notas para quien publica

- **Fidelidad:** las citas de la descripción son las mismas del video, en RVR1960, con su referencia (confirmadas en la [historia](../dios-oye/nadie-me-ve.md)). La frase remate y «el Dios de Agar no mira tareas ni orillas de la foto» son aplicación del relato, no citas. Como en el video, la descripción no usa la palabra «morir» (regla de palabras delicadas).
- **«El Roi»** de la pantalla final viene de Génesis 16:13 («Tú eres Dios que ve»); en la RVR1960 no aparece escrito «El Roi», es el nombre en hebreo. Por eso no va entre comillas como cita.
- **Capítulos:** YouTube los crea solo si el primero es `0:00`, hay al menos tres y cada uno dura 10 s o más. Cada tiempo cae justo antes de la primera palabra del tramo.
- **Contenido alterado o sintético (lo decides en YouTube Studio).** YouTube pide declararlo cuando el contenido parece real ([ayuda](https://support.google.com/youtube/answer/14328491)). Es una animación con tu voz real, así que **mi recomendación es «No»**. La música hecha con IA ya va declarada en la descripción.
- **Ajustes sugeridos:** idioma español; «¿Es contenido para niños?» → **No** (habla de una sierva, de un hijo echado de su casa y del llanto en el desierto, con un enfoque para adultos y jóvenes); categoría «Personas y blogs» o «Sin fines de lucro y activismo» (la que use el canal).
- **La app:** el video muestra la lectura de Génesis 16 en una pantalla recreada de la app de Ismael (5:20–5:33) y la voz dice «en la app de Ismael». La descripción **no invita a descargarla** mientras no esté publicada; cuando lo esté, agrega su enlace con UTM en la línea «Para estos días».
- **Lista de reproducción:** crea la lista «Dios oye» y pon este como el capítulo 1.
- **Instagram (formato y estilo aprobados el 2026-12-01):** el carrusel de 8 láminas que anuncia el capítulo, con el pie de foto, el primer comentario y los prompts de Codex, está en [`nadie-me-ve-redes.md`](../dios-oye/nadie-me-ve-redes.md). Se publica el mismo martes, después del video, y no bloquea la subida a YouTube.
- **No sube nada:** la persona usuaria publica y decide el copy final.

Preparado el 1 de diciembre de 2026 para el martes 12 de enero de 2027.
