# HIST-007 · Base del Eco (Reels y Shorts)

**Estado:** **aprobado y cerrado sin publicar (2026-11-26).** La persona aprobó la revisión `review-01` («aprueba y cierra el de esteban»). Queda **listo y local**: no se publica por ahora (decisión del 2026-11-26 sobre los Ecos de testimonios e Hilos; quizás más adelante, solo en Instagram, para atraer al video largo). MP4 de revisión `public/videos/ismael-007-esteban-eco-review-01.mp4` y de publicación sin etiqueta `public/videos/ismael-007-esteban-eco-publicacion.mp4` (composición `EstebanEcoPublicacion`). Sin copy de redes ni portada hasta que se decida publicarlo.
**Fuente:** los 24 audios de la larga y sus `*.words.json`, y los planos de `src/video/testimonios/esteban-dejar-de-senalar/shots.ts`. **No hacen falta artes ni voces nuevos.**
**Documentos:** [testimonio](esteban-dejar-de-senalar.md) · [guion de voz](esteban-dejar-de-senalar-voz.md) · [plan de la larga](../plans/HIST-007-plan.md) · [copy de la larga](../deliveries/HIST-007-copy-youtube.md)

## Reglas que cumple

- Las de [`../testimonios/README.md`](../testimonios/README.md) (Ecos de un testimonio):
  - de 45 a 60 s, o hasta 90 s si la historia lo pide y la persona usuaria lo aprueba;
  - fragmentos exactos de la larga, sin hechos nuevos;
  - el momento más fuerte, el encuentro y una **frase remate**, dicha y en pantalla, antes del sting de ~1 s.
- Cada fragmento es una frase completa, en el orden en que pasó. Las palabras son de Esteban; solo se elige qué se queda.
- «Testimonio real · nombre cambiado · voz recreada», pequeño, al inicio y al final.
- La frase remate es la suya: «Ser comprensivo es algo que Dios formó en mí». Es su reflexión, no una cita bíblica ni un CTA.
- El Eco se aprueba, se ejecuta y se cierra aparte de la larga, con el mismo código `HIST-007`.

## Propuesta A (recomendada): la historia entera en un minuto · ~62 s

Cuenta las dos veces: comprendió a su hija pero siguió juzgando, y solo con el segundo divorcio «Dios me abrió los ojos». Es la versión más fiel al arco de la larga. **Dura ~62 s**: pasa un poco de los 60, así que la persona usuaria aprueba también la duración.

Los tiempos salen de los `*.words.json`: 0,10 s antes de la primera palabra y 0,20 s después de la última. Whisper a veces pega una pausa a la palabra siguiente («y», «Y la comprendí»), así que los cortes se afinan al oído, ±3 cuadros.

| # | Audio · palabras | Texto exacto | En el audio | En la larga (cuadros) | En el Eco | Plano de la larga | En pantalla |
|---|---|---|---|---|---|---|---|
| 1 | E01 · 0–13 | «Yo aconsejaba a parejas con la Biblia en la mano… pero sin consultar a Dios.» | 0,00–4,56 s | 6–143 | 0,0–4,6 | `p01-gancho`: Esteban con la Biblia ante la pareja; señala en «Biblia» | Título «Dejé de señalar» (0–3 s) y el aviso |
| 2 | E04 · 0–7 | «Durante mucho tiempo prediqué y condené el divorcio.» | 0,00–3,14 s | 1037–1131 | 5,1–8,2 | `p04a-sentencia` | Subtítulo |
| 3 | E08 · 0–11 | «A los tres años de casada, mi hija tenía la cara apagada.» | 0,00–3,96 s | 2824–2943 | 8,6–12,6 | `p07-rostro`, inicio (de «luz» a «seria») | Subtítulo |
| 4 | E08 · 26–42 | «Su esposo la maltrataba, y ella lo escondió siempre, por miedo a que yo condenara el divorcio.» | 10,00–16,38 s | 3124–3315 | 12,9–19,3 | `p07-rostro`, final (apagada; la sombra en la pared, sin figura) | Subtítulo |
| 5 | E09 · 0–24 | «Hasta que un día llegué de la iglesia y encontré a mi esposa, y a mi hija, rota en llanto, pidiéndome que la entendiera.» | 0,00–8,16 s | 3330–3575 | 19,8–28,0 | `p08a-llega` y `p08b-mujeres` | Subtítulo |
| 6 | E09 · 33–49 | «Y la comprendí. No la condené. Y vi en sus ojos el error que yo había cometido.» | 11,06–18,06 s | 3662–3872 | 28,4–35,4 | `p08d-comprendi`, `p08e-ella` y `p08f-a-su-lado` | Subtítulo |
| 7 | E11 · 0–5 | «Pero mi corazón seguía en desacuerdo.» | 0,00–2,20 s | 4083–4149 | 36,0–38,2 | `p09a-tape`: a cámara, con la boca sincronizada | Subtítulo arriba |
| 8 | E11 · 25–38 | «Lo tapé debajo de la alfombra. Quise esconderlo, y seguí condenando a los demás.» | 9,92–15,68 s | 4381–4553 | 38,5–44,3 | `p09b-alfombra` (inserto) y `p09c-esconderlo` (a cámara) | Subtítulo |
| 9 | E19 · 0–33 | «Mi hija se divorció por segunda vez. Y ahí, Dios me abrió los ojos. A dejar de juzgar, porque solo soy un humano que no ve a las personas, que no entiende su dolor.» | 0,00–11,74 s | 7908–8260 | 45,0–56,7 | `p15-ojos`: vuelve el piano y la luz cálida | Subtítulo |
| 10 | E24 · 0–8 | «Ser comprensivo es algo que Dios formó en mí.» | 0,00–3,44 s | 10371–10474 | 57,6–61,0 | `p20-remate`: a cámara; la sonrisa serena al terminar | La frase remate escrita, sin subtítulo, y el aviso |
| — | Sting | — | — | — | 61,0–62,0 | `IsmaelSting` | — |

Son **156 palabras**. Entre fragmentos van pausas de 0,35 a 0,7 s, y 0,9 s antes de la frase remate.

**Qué se quita de la larga y por qué no cambia la historia:** el comienzo de la iglesia, la boda de la hija, el joven de la universidad, el segundo matrimonio, el nieto, la casa en desorden y el presente. «Mi hija se divorció por segunda vez» deja claro que hubo un segundo matrimonio sin contarlo. No se junta nada que haya pasado en otro orden: «Dios me abrió los ojos» sigue después del segundo divorcio, como él lo contó.

## Propuesta B (corta): la primera vez · ~41 s

Los fragmentos 1 a 6 y la frase remate (10), con 0,9 s de pausa antes de ella. Termina en «Y vi en sus ojos el error que yo había cometido» → «Ser comprensivo es algo que Dios formó en mí». Dura **~41 s** con el sting, un poco por debajo del rango de 45–60 s.

- **A favor:** es más corta y más intensa; el bucle con el gancho funciona igual.
- **En contra:** no cuenta que siguió juzgando ni que Dios le abrió los ojos más tarde. Puede dejar la idea de que cambió de una vez. No es falso (esa vez sí la comprendió), pero es menos completo que la A.

## Retención (las dos propuestas)

- **Primer fotograma:** Esteban con la Biblia frente a la pareja y el título «Dejé de señalar». Se entiende sin sonido.
- **El conflicto antes del segundo 5:** «…pero sin consultar a Dios».
- **Un evento visual cada 2–3 s:** los planos de la larga ya lo cumplen, porque cambian de sprite en las palabras clave. En la A, los tramos a cámara (7 y 8) duran 2–6 s y se cortan con el inserto de la alfombra.
- **La revelación:** en la A, «Dios me abrió los ojos» cae en el segundo ~48 de 62 (77 %), y la frase remate en el último 8 %. En la B, el giro es «vi en sus ojos el error» (~33 s de 41).
- **Bucle:** «Ser comprensivo es algo que Dios formó en mí» → «Yo aconsejaba a parejas con la Biblia en la mano… pero sin consultar a Dios». El antes y el después quedan uno al lado del otro.

## Música

- **Sugerida:** M10 («Instrumental 17») debajo de 2–8 y M06 («Melodic Piano») desde «Dios me abrió los ojos» hasta el sting, como en la larga. Las dos son de Pixabay, sin atribución, hechas con IA: se declaran en el copy. En la B, M06 entra en «Y la comprendí».
- **M07 (el piano de Bensound):** su texto de atribución vale para **un solo video**. Si el Eco la usa, hay que volver a descargar la pista y guardar el texto nuevo, con su código, en `art-inbox/youtube/musica-licencias/M07.txt`.

## Portada

Vertical, 1080 × 1920: sirve de portada del Reel y de miniatura del Short (la ayuda de YouTube recomienda 9:16 para los Shorts). Se puede componer como la miniatura de la larga, en vertical: Esteban señalando, el título y el símbolo oficial. Se hace al ejecutar el Eco y queda en `public/assets/social/hist-007/`.

## Cómo se ejecuta (cuando se apruebe)

- Una composición nueva (por ejemplo, `EstebanEco`) junto a la larga, en `src/video/testimonios/esteban-dejar-de-senalar/`. Reusa `shots.ts`, `story.ts`, `bocas.json` y los mismos audios.
- **Audio:** cada fragmento es una `Sequence` con `<Audio>` y `trimBefore`/`trimAfter` en los segundos de la tabla.
- **Imagen:** cada fragmento muestra los planos de la larga en sus cuadros de origen, desplazados a su tiempo en el Eco. Sin planos nuevos.
- **Boca sincronizada:** los cortes de `bocas.json` son relativos a cada audio; se restan el inicio del fragmento y se suma su tiempo en el Eco.
- **Subtítulos y textos:** los mismos bloques y la misma regla (arriba o abajo según la cara).
- Render de revisión `ismael-007-esteban-eco-review-01.mp4`; al aprobarlo, `$ismv-cerrar` hace el copy de Instagram y Shorts en `docs/deliveries/HIST-007-eco-copy-redes.md`.
- **Autorización:** Esteban aceptó el plan, que incluye los Ecos (2026-11-22), y dio el sí por escrito en WhatsApp para publicar (2026-11-24).

## Diciembre (2026-11-25)

Es el primero de los Ecos de diciembre (`docs/ideas/ecos-de-diciembre.md`). El toque navideño **no** cambia el guion: los fragmentos y la frase remate son palabras de Esteban y no se añade una frase suya sobre la Navidad. La temporada va solo en el copy (por ejemplo, la mesa de Navidad, donde se sienta toda la familia) y, si la persona quiere, en la portada.

## Siguiente paso

La persona usuaria eligió la **A** (2026-11-25). Se planifica (`$ismv-plan HIST-007`, Eco A) y, con el plan aprobado, se ejecuta.
