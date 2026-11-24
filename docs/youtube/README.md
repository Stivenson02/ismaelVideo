# Ismael YouTube — Las historias de la abuela Ana

Programa de Ismael en construcción: videos largos de YouTube (6–9 min, vertical 9:16) en los que **la abuela Ana** cuenta historias bíblicas y humanas, en formato familiar, a sus nietos Tomi y Simón, con **una sola voz**, música y personajes que actúan según la narración. Es para todo público: enseñar a quien ya no lee y aprende viendo.

Esta carpeta es **solo de Ana y sus historias**, uno de los dos programas de YouTube de Ismael. Los testimonios (`docs/testimonios/`, el otro programa) y Ecos (los Reels bíblicos, `docs/episodes/`) tienen cada uno su carpeta y no se mezclan.

## Estado

**Sueño en construcción (2026-11-20).** La producción por ahora es de Ecos y de Testimonios; Ana se arma de a poco con la skill `$ismv-ana`, que lleva el tablero [`AVANCE.md`](AVANCE.md). La persona aprobó el 2026-11-20 las recomendaciones de `FORMATO.md` §10; siguen pendientes el diseño de los personajes, la voz, la música y la app. Esta línea no entra al flujo de producción (`docs/FLUJO-DE-TRABAJO.md`) hasta pasar las puertas de `AVANCE.md`.

## Documentos

| Documento | Qué tiene |
|---|---|
| [`FORMATO.md`](FORMATO.md) | La idea, lo decidido, qué cambia frente al estudio anterior, tipos de historia, cómo se arma una historia, estructura del episodio, reglas de la voz única, producción, plataforma y decisiones abiertas |
| [`PERSONAJES.md`](PERSONAJES.md) | Abuela Ana, Tomi (12) y Simón (7): aspecto, caracteres propuestos, gestos sin voz y fichas visuales |
| [`MUSICA.md`](MUSICA.md) | Qué pistas y sonidos buscar, cómo deben sonar, licencias aceptadas, dónde buscar y registro por pista |
| [`INVESTIGACION.md`](INVESTIGACION.md) | Investigación del 2026-11-19: Bible Chat, programas bíblicos animados, referentes y reglas de YouTube (pensada para público infantil: revisar para todo público) |
| [`AVANCE.md`](AVANCE.md) | **Tablero de avance** que lleva la skill `$ismv-ana`: qué hay, qué sigue y de quién depende cada frente |
| [`INDEX.md`](INDEX.md) | Registro de producciones `YT-###`; el panel lo muestra en la sección **YouTube** |
| [`archivo-2026-11-19/`](archivo-2026-11-19/) | Estudio anterior (niños de 6 a 10 años, trío de primos, varias voces): formato, personajes y piloto. Solo referencia |

## Carpetas de esta línea

- `docs/youtube/`: estos documentos y el registro `YT-###`.
- `public/assets/youtube/`: personajes, fondos, props, música, sonidos y narración (ver su `README.md`).
- `src/video/youtube/`: composiciones; se crea al producir el primer episodio.
- `public/videos/yt-###-*.mp4`: renders.

## Decidido por la persona

- Narradora: la abuela Ana, con **una sola voz**; los personajes actúan sin voz propia.
- Personajes: Ana, Tomi (12) y Simón (7).
- Historias bíblicas y humanas, en formato familiar, para todo público.
- Pantalla: **9:16 vertical**, el formato de los Reels.
- Canal: el actual de Ismael, con una lista de reproducción propia.
- La serie **promociona la app de Ismael**: Ana la muestra en su celular, en la enseñanza y en el cierre (reglas en `FORMATO.md` §8.1).
- Aprobó todas las recomendaciones de `FORMATO.md` §10 (decisiones 1 a 11).
- Música: la busca la persona con el brief de `MUSICA.md`.
- Orden: primero la idea y el formato, después las historias bien armadas.

## Decisiones pendientes

Detalle en [`FORMATO.md` §10](FORMATO.md#10-decisiones-aprobadas-y-abiertas). Por hacer: cerrar el título, probar 2 o 3 voces de Ana, elegir el tema de la historia humana y las decisiones de la app (qué funciones mostrar, pantallas reales, enlace de descarga y cuenta de demostración).

## Qué sigue después de decidir

1. **Historias:** armar con el esqueleto de `FORMATO.md` §5 los dos pilotos (Zaqueo y una historia humana).
2. **Diseño:** prompts de las bases de Ana, Tomi y Simón y de la sala, con el método de [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md); prueba de voces de Ana; música.
3. **Adaptar el flujo:** las skills `ismv-*` trabajan hoy con `HIST-###` y Reels verticales; necesitan códigos `YT-###` y episodios largos (siguen en 9:16, como los Reels).
4. **Piloto `YT-001`** por el flujo completo.

## Reglas que ya aplican

- Fidelidad bíblica de siempre: citas textuales marcadas, paráfrasis fiel y dramatización declarada.
- Las historias humanas de Ana se declaran como ficción inspirada en la vida; no son testimonios y no se mezclan con los Testimonios, el otro programa de YouTube.
- No se generan artes ni voces de esta línea hasta aprobar el formato y el diseño.
- No se tocan los Reels ni sus documentos aprobados.
