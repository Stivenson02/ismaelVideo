# Dios oye · Plantilla de portadas

Decisión de la persona usuaria (2026-11-27): Dios oye tiene **una estructura de portada fija**, como Los Hilos de Dios, para que se reconozca a primera vista y no se confunda con Hilos ni con Ecos. Cambian el arte y el texto de cada capítulo; la estructura no.

**El arte de cada capítulo** es uno de dos:
- **el protagonista** del capítulo (Iris o Franco, de espaldas en la luz, como en [`PERSONAJES.md`](PERSONAJES.md));
- **un arte del relato bíblico** del capítulo (por ejemplo, Agar mirando la luz).

El arte se genera **sin texto**. El texto, la onda y el símbolo se componen en Remotion, siempre en el mismo lugar.

## 1. En qué se diferencia de los otros programas

| | Ecos | Los Hilos de Dios | **Dios oye** |
|---|---|---|---|
| Formato | Vertical, libre | 16:9, texto a la izquierda y la cara a la derecha | **16:9, el arte a la izquierda y el texto a la derecha** |
| Fondo | Varía | Azul marino | **Azul noche casi negro, con un haz de luz cálida que cae desde arriba sobre el arte** |
| Título | Varía | Serif recta y negrita | **El dolor entre comillas, en serif cursiva**: es lo que dice quien mira |
| Firma | — | «Inspirado en historias reales» | **Una onda de sonido** que termina en un punto de luz: alguien oyó |
| Símbolo de Ismael | — | Abajo a la izquierda | **Debajo del texto, a la derecha** |

## 2. Las dos portadas de cada capítulo

### YouTube (miniatura)

Lienzo de **1920 × 1080**; se exporta a **1280 × 720** (`public/assets/social/hist-###/youtube-miniatura.png`).

| Elemento | Posición y estilo |
|---|---|
| Fondo | Azul noche `#0d1024`, con un degradado radial que se aclara apenas detrás del arte |
| Arte | Centrado en x ≈ 620 (tercio izquierdo y centro). Su lado derecho se funde con el fondo entre x 900 y 1150 |
| Antetítulo | x 1120, y 190 · `DIOS OYE · CAP <N>` · Arial 700, 36 px, espaciado 9, ámbar `#f2b866` |
| Título | x 1120, desde y 250, ancho máximo 720 · el dolor entre comillas angulares, por ejemplo «Siento que nadie me ve» · Georgia cursiva 700, 112 px, interlineado 1,05, crema `#fff4e6`, hasta 3 líneas |
| Respuesta | Debajo del título · `AGAR · GÉNESIS 16 Y 21` (el relato y su referencia) · Arial 700, 28 px, espaciado 6, crema al 85 % |
| Onda | x 1120, y ≈ 740 · nueve barras finas de alturas distintas, ámbar, 360 px de ancho, que terminan en un punto de luz cálida |
| Símbolo | x 1120, y 840 · símbolo claro de Ismael, 84 px |
| Zona libre | Abajo a la derecha (x 1700–1900, y 980–1060), donde YouTube pone la duración: nada importante ahí |

### App de Ismael

La app muestra la **misma imagen en dos lugares** (revisado en `../ismael`, rama `dev`, solo lectura):
- en la tira **«Videos de Ismael»** del inicio, como **tarjeta vertical 3:4** (`HomeVideos.tsx`), con el botón ▶ arriba a la derecha y el título del video escrito por la app encima, abajo, sobre un degradado oscuro;
- en **News**, como **banner 16:9** (`NewsCard.tsx`).

Por eso la portada de la app es **una imagen de 1920 × 1080 con una zona segura central de 3:4** (810 × 1080, de x 555 a x 1365): todo lo importante va ahí, para que se vea bien en los dos recortes. Se guarda en `public/assets/social/hist-###/app-portada.png`. Al subirla, el punto de encuadre va al centro (50 %).

| Elemento | Posición y estilo |
|---|---|
| Fondo | El mismo azul noche `#0d1024` |
| Arte | **Centrado** (x = 960). La cara o la figura, entre y 220 y y 620, para que no la tape el título de la app |
| Antetítulo | Centrado, y 70 · `DIOS OYE` · Arial 700, 34 px, espaciado 9, ámbar. No pasa de x 1210 (a la derecha va el ▶) |
| Onda | Centrada bajo el antetítulo, y ≈ 125, 200 px de ancho |
| Título | **No va.** La app lo escribe encima, abajo. Repetirlo se vería doble |
| Símbolo | **No va.** Ya está dentro de la app de Ismael |
| Zona libre | El 40 % de abajo de la zona central, que la app cubre con su degradado y el título |

### El Eco vertical (Reel y Short) · ya no aplica

**Ya no aplica (2026-12-01):** de Dios oye no se sacan Ecos; su pieza de Instagram es el carrusel ([`../redes/CARRUSELES.md`](../redes/CARRUSELES.md)). Se deja como registro.

Cuando cada Eco de Dios oye entre al flujo, su portada vertical (1080 × 1920) sigue la misma idea: el arte centrado en el haz de luz arriba, el antetítulo `DIOS OYE` con la onda, y el título del Eco en serif cursiva abajo. Se define con el primer Eco.

## 3. Prompt del arte de portada

Plantilla para el documento de prompts de cada capítulo. Va con la Dirección común de [`../DIRECCION-VISUAL.md`](../DIRECCION-VISUAL.md), la excepción de formato horizontal y, si sale un protagonista, la excepción de escena actual y su ficha literal de `PERSONAJES.md`. Adjuntar: la base aprobada del personaje (y, si ayuda, el fondo del capítulo). Salida: `art-inbox/hist-###/PORTADA/<sujeto>.png`.

```text
<Dirección común>

<Excepción de formato>
<Excepción de escena actual, solo si sale Iris o Franco>
Personaje: <el de la imagen adjunta, con su ficha literal>
Arte de portada, sin texto: <sujeto y acción> en el centro exacto del cuadro, de medio cuerpo y grande, iluminado por un haz de luz cálida que cae desde arriba, como si alguien lo escuchara. La cara o la figura queda en la mitad superior del cuadro. Todo lo demás es penumbra azul noche que se oscurece hacia los dos bordes laterales hasta casi negro (#0d1024), lisa y sin objetos en el tercio izquierdo y en el tercio derecho, para poner texto después. Se lee bien aunque se vea muy pequeña. Sin texto, sin letras, sin logotipos.
Formato: horizontal 16:9 a la mayor resolución disponible.
```

**Propuesta del 2026-12-01 (pendiente de aprobación):** que la portada de la app tenga **su propio arte vertical**, pedido para el cuadro 3:4 con los bordes fundidos al azul noche, en lugar de reutilizar el arte 16:9 de la miniatura. La estructura de arriba no cambia. Detalle en [`../redes/CARRUSELES.md`](../redes/CARRUSELES.md) §8 y prompt AP en [`../redes/PLANTILLAS-CODEX.md`](../redes/PLANTILLAS-CODEX.md). Mientras no se apruebe, vale lo de esta página.

## 4. Cómo se hace

- **Arte:** lo genera `$ismv-artes` junto con el resto del capítulo (prioridad C).
- **Composición:** en el cierre (`$ismv-cerrar`) se hacen dos composiciones de Remotion que sirven para todos los capítulos: `DiosOyeMiniatura` y `DiosOyePortadaApp`, en `src/video/dios-oye/brand/`. Reciben el capítulo, el dolor, la respuesta, el arte y su centro. Se construyen con el Cap 1, la primera vez que se usan.
- La persona elige, con las dos portadas a la vista, si el capítulo lleva al protagonista o el arte del relato.
