# HIST-007 · Plan del Eco A (Reel + Short)

**Estado:** `plan-approved` (2026-11-25, la persona: «valida y pues hagamos ese») · **Objetivo:** `video-final` · **Duración objetivo:** ~62 s (aprobada el 2026-11-25) · **Formato:** 1080 × 1920, 30 fps, H.264. Este plan es independiente de [`HIST-007-plan.md`](HIST-007-plan.md), que corresponde a la versión larga.

## Fuentes aprobadas y alcance

- Guion y selección A en [`../hilos/esteban-dejar-de-senalar-ecos.md`](../hilos/esteban-dejar-de-senalar-ecos.md); fragmentos exactos de Esteban, en su orden original. No se reescribe ni añade narración.
- Larga publicada y aprobada: [`../hilos/esteban-dejar-de-senalar-review-02.md`](../hilos/esteban-dejar-de-senalar-review-02.md) y `public/videos/ismael-007-esteban-dejar-de-senalar-publicacion.mp4`.
- Fuentes de montaje: `src/video/testimonios/esteban-dejar-de-senalar/story.ts`, `shots.ts`, `bocas.json`; tiempos por palabra en `public/assets/audio/narration/07-esteban-E*.words.json`; preproducción en [`../hilos/esteban-dejar-de-senalar-preproduccion.md`](../hilos/esteban-dejar-de-senalar-preproduccion.md) §6.
- Reutilizar exclusivamente E01, E04, E08, E09, E11, E19 y E24; los sets/fondos/poses de los planos fuente; las formas de boca de Esteban narrando a cámara; y marca/sting oficiales. No crear voz, arte, animación de personaje o pantallas de app nuevos.
- Reel y Short usan el mismo MP4 vertical. El Eco se revisa y cierra aparte de la larga. Portada y copy de redes pertenecen al cierre, fuera de este plan.

## Recursos y decisiones

- **Audio:** 24 audios Fish, voz recreada de Esteban; los siete archivos seleccionados y `.words.json` están presentes. Recortar los fragmentos de acuerdo con los tiempos de la propuesta A; conservar 0,10 s previos a la primera palabra y 0,20 s tras la última cuando el material lo permita. Insertar pausas de 0,35–0,7 s entre bloques y 0,9 s antes del remate, ajustadas al audio y al objetivo de ~62 s.
- **Boca:** `bocas.json` registra cortes relativos al comienzo de cada MP3. Para cada fragmento a cámara, convertir el inicio seleccionado del MP3 a cuadros locales y trasladar con `frameEco = frameInicioEco + frameBoca - trimInicioAudioFrames`; mantener base cerrada en los cortes vacíos. Parpadeo en los tramos a cámara según hoja y sincronía de voz, sin desplazar el rostro ni cambiar las formas aprobadas.
- **Sprites y fondos:** aprobados en la versión larga publicada. Sus dimensiones y la suavidad visible (hojas de 512 × 768 o 418 × 627 ampliadas en composición) se aceptan tal como se vieron en esa publicación; no ampliar ni sustituir. Mantener sus anclajes, encuadres y transiciones de la larga.
- **Música:** M10 en fragmentos 2–8 y M06 desde el fragmento 9 hasta el sting, conforme a la propuesta aprobada. El primer fragmento abre solo con voz. Registros de Pixabay en `docs/youtube/MUSICA.md` §8 y archivos locales `public/assets/audio/music/m10-tristeza-bible-soundtrack-17.mp3` y `m06-esperanza-melodic-piano.mp3`. Sin M07 (su atribución se limita a cada video y no se necesita aquí). Como M10 y M06 son pistas generadas con IA, declararlo en el copy de publicación.
- **Identificación y cierre:** título «Dejé de señalar» (0–3 s); aviso pequeño «Testimonio real · nombre cambiado · voz recreada» al inicio y al final; subtítulos sin tapar caras; remate de Esteban «Ser comprensivo es algo que Dios formó en mí», dicho y escrito sin subtítulo; sting de ~1 s integrado sobre el último plano con símbolo oficial. Sin CTA ni cita bíblica.
- **Retención:** 62 s está fuera del rango usual de 45–60 s para testimonios, pero la duración está aprobada expresamente para esta propuesta A.

## Desglose temporal

Los tiempos son del Eco, estimados desde los cortes de palabras de la propuesta. Conservar las pausas indicadas en la fuente al montar y ajustar cortes hasta que los bloques sean frases completas; no cambiar el texto. Los cuadros fuente son inclusivos según la tabla de Ecos.

| Eco | Voz / fragmento | Plano fuente y acción | Visual, transición y sonido |
|---|---|---|---|
| 0:00–0:04.6 | E01, 0:00–4.56: «Yo aconsejaba a parejas con la Biblia en la mano… pero sin consultar a Dios.» | P1 `p01-gancho`, fuente 6–143. Esteban sostiene y señala la Biblia ante la pareja. | Título y aviso sobre el gancho; push-in aprobado. Abre solo con voz. Corte directo a P4 tras pausa. |
| 0:05.1–0:08.2 | E04, 0:00–3.14: «Durante mucho tiempo prediqué y condené el divorcio.» | P4 `p04a-sentencia`, fuente 1037–1131. | Subtítulos en zona superior segura; encuadre y gesto de la larga. M10. |
| 0:08.6–0:12.6 | E08, 0:00–3.96: «A los tres años de casada, mi hija tenía la cara apagada.» | P7 `p07-rostro`, fuente 2824–2943; elegir el tramo de poses de luz a seria/apagada. | Desaturación gradual aprobada; mantener a la hija como foco. M10; corte/disolvencia al final de plano. |
| 0:12.9–0:19.3 | E08, 10:00–16.38: «Su esposo la maltrataba, y ella lo escondió siempre, por miedo a que yo condenara el divorcio.» | Continuación P7 `p07-rostro`, fuente 3124–3315. | La sombra crece en la pared sin mostrar al esposo ni acción violenta. M10; salir a la llegada. |
| 0:19.8–0:28.0 | E09, 0:00–8.16: «Hasta que un día llegué de la iglesia y encontré a mi esposa, y a mi hija, rota en llanto, pidiéndome que la entendiera.» | P8 `p08a-llega` y `p08b-mujeres`, fuente 3330–3575. | Mantener encuadres aprobados y rostros legibles; los dos planos hacen el cambio de escala. M10. |
| 0:28.4–0:35.4 | E09, 11.06–18.06: «Y la comprendí. No la condené. Y vi en sus ojos el error que yo había cometido.» | P8 `p08d-comprendi`, `p08e-ella`, `p08f-a-su-lado`, fuente 3662–3872. | Fundido corto aprobado entre poses y transición fría a cálida; evitar doble imagen en los rostros. M10; preparar el siguiente re-gancho. |
| 0:36.0–0:38.2 | E11, 0:00–2.20: «Pero mi corazón seguía en desacuerdo.» | P9 `p09a-tape`, fuente 4083–4149. Esteban de hoy a cámara. | Boca y parpadeo trasladados desde `bocas.json`; subtítulo arriba. M10. |
| 0:38.5–0:44.3 | E11, 9.92–15.68: «Lo tapé debajo de la alfombra. Quise esconderlo, y seguí condenando a los demás.» | `p09b-alfombra` fuente 4381–4400; `p09c-esconderlo` fuente 4453–4553, a cámara. | Inserto de alfombra y vuelta a Esteban con cortes de la larga; sincronía de boca solo en el plano a cámara. M10. |
| 0:45.0–0:56.7 | E19, 0:00–11.74: «Mi hija se divorció por segunda vez. Y ahí, Dios me abrió los ojos. A dejar de juzgar, porque solo soy un humano que no ve a las personas, que no entiende su dolor.» | P15 `p15-ojos`, fuente 7908–8260. Esteban abre los ojos; entra luz cálida. | Revelación en «Dios me abrió los ojos». Subtítulos en zona segura; sin app. M06 entra en este tramo. |
| 0:57.6–1:01.0 | E24, 0:00–3.44: «Ser comprensivo es algo que Dios formó en mí.» | P20 `p20-remate`, fuente 10371–10474; Esteban a cámara, sonrisa serena al final. | Pausa de 0,9 s antes; remate escrito, sin subtítulo. Aviso «Testimonio real · nombre cambiado · voz recreada» pequeño. M06 continúa. |
| 1:01.0–1:02.0 | Sin voz | Sting sobre el último plano, como plantilla oficial. | Símbolo oficial y sting corto (~1 s), sin placa negra; fin continuo al gancho para el bucle. |

## Tareas para ejecutar después de aprobar este plan

1. **CODE** — Crear una composición independiente del Reel/Short junto a HIST-007 largo, sin cambiar la composición publicada. Añadir su registro en `src/video/Root.tsx` y el entrypoint local apropiado. Mantener `story.ts` para beats/tiempos y usar planos existentes de `shots.ts` por rangos de cuadros fuente.
2. **CODE** — Construir el mapeo de los siete clips desde `.words.json` y la tabla anterior. Desplazar rangos de fuente al timeline Eco sin duplicar audio original ni usar el resto de la larga; sumar silencios aprobados y terminar exactamente con el sting de 30 cuadros.
3. **CODE** — Rebasar cortes de boca y parpadeo a cada clip a cámara desde `bocas.json`, acotados al audio recortado. Los cortes sin forma vuelven a la boca base cerrada. Preservar poses y encuadres aprobados de P1/P4/P7/P8/P9/P15/P20.
4. **AUDIO** — Mezclar M10 bajo los tramos 2–8 y M06 desde la revelación a final; mantener inteligibilidad de voz, niveles y transiciones aprobados en la larga. Usar sting oficial recortado. No incluir M07.
5. **CODE** — Montar subtítulos por fragmento desde el texto aprobado, avisos de testimonio en inicio/final, título de 0–3 s y frase remate escrita. Reutilizar estilo y regla de subtítulos del review-02, sin tapar rostros.
6. **RENDER** — Exportar revisión local `public/videos/ismael-007-esteban-eco-review-01.mp4`, 1080 × 1920, 30 fps, H.264. Reel y Short compartirán ese mismo MP4 al cierre, tras aprobar revisión.
7. **REVIEW** — Revisar cortes de frase, pausas, continuidad de sprites, sincronía de las bocas, subtítulos y rostro, mezcla/ducking, aviso legal, remate, sting, duración y bucle. La persona usuaria aprueba el render antes de `ismv-cerrar`.

## Aceptación, riesgos y puntos de parada

- El texto audible coincide palabra por palabra con los fragmentos aprobados y su orden; no aparecen hechos nuevos.
- La duración queda cerca de 62 s y los cortes comienzan/terminan según las palabras registradas, sin sílabas truncadas ni silencios de la larga que no correspondan.
- El rostro mantiene escala/posición al trasladar `bocas.json`; el audio y boca coinciden en todos los tramos a cámara.
- No se tapan rostros; los avisos, remate escrito y símbolo oficial son legibles; la música está en las secciones aprobadas y la voz siempre se entiende. El copy declara que M10 y M06 son pistas generadas con IA.
- El primer fotograma vuelve visualmente al final para sostener el bucle. El sting ocupa ~1 s sin negro.
- Detenerse si un archivo seleccionado no coincide con el `.words.json`, los rangos de `shots.ts` no cubren el corte anotado, una boca pierde sincronía, falta una pista licenciada o el recorte requiere alterar el relato. Resolverlo en revisión con evidencia del archivo fuente; no improvisar contenido.

**Aprobado** por la persona el 2026-11-25; en ejecución.

La previa visual vive en `src/app/historias/[code]/storyboards.ts`; se puede abrir en el panel como `/historias/HIST-007-ECO?vista=storyboard` cuando la persona inicie el servidor local.

## Ejecución (2026-11-25)

- **CODE:** composición `EstebanEco` (revisión) y `EstebanEcoPublicacion` (sin etiqueta) en `src/video/testimonios/esteban-dejar-de-senalar/EcoComposition.tsx`, con los fragmentos en `eco.ts`. La larga no cambia: `Composition.tsx` solo exporta sus capas (`ShotsLayer`, `TextLayer` con lista de subtítulos) para reutilizarlas.
- **Método:** cada fragmento es una ventana de la larga (`video`) con su audio dentro (`audio`), desplazada al tiempo del Eco. Así planos, gestos, boca sincronizada (`bocas.json`), parpadeos, título, aviso, remate escrito y sting conservan sus cuadros aprobados sin recalcularlos. Los cortes de audio salen de los `.words.json` (última palabra + ~6 cuadros, sin tocar la siguiente) con un fundido de 3 cuadros.
- **Duración:** 1915 cuadros = **63,8 s** (las pausas reales quedaron entre 0,4 y 1,0 s; la de antes del remate, 1,0 s).
- **Audio:** el gancho solo con voz; M10 en los fragmentos 2–8; M06 desde «me abrió los ojos» (desde su segundo 12,4, como en la larga), callada antes del remate y de vuelta con la frase; sting oficial.
- **Para revisar al oído:** el corte tras «la cara apagada» (Whisper pegó la «y» siguiente; el corte va 0,1 s después de «apagada») y el arranque de «Y la comprendí».
- **RENDER:** `npm run render:esteban-eco` → `public/videos/ismael-007-esteban-eco-review-01.mp4`. Publicación: `npm run render:esteban-eco-publicacion`.
