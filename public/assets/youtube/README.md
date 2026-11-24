# Recursos — línea YouTube (historias de la abuela Ana)

Carpeta propia de la línea de YouTube. **No se mezcla** con los recursos de los Reels ni de los testimonios: nada de aquí se reutiliza en ellos sin que la persona lo pida.

| Carpeta | Qué va |
|---|---|
| `characters/` | Abuela Ana, Tomi, Simón y los personajes de cada historia (PNG RGBA, hojas de sprites y sus `*.set.json`) |
| `backgrounds/` | El hogar de Ana y los escenarios de cada historia |
| `props/` | El libro, la lámpara, la mecedora y objetos de cada historia |
| `app/screens/` | Pantallas de la app de Ismael para los momentos del celular de Ana (cuenta de demostración, sin datos personales, texto en RVR1960). Ver `docs/youtube/FORMATO.md` §8.1 |
| `app/brand/` | Logo, símbolo y banner copiados del proyecto de la app (`../ismael`) cuando se vayan a usar |
| `audio/music/` | Música de la serie (M01, M02…). Ver `docs/youtube/MUSICA.md` |
| `audio/sfx/` | Sonidos (S01, S02…) |
| `audio/narration/` | Audios de la voz de Ana, un archivo por frase o tramo |

- Nombres de archivo con el prefijo del episodio (`yt-001-…`) o el ID de pista (`m01-…`).
- Cada pista de música se registra con su licencia en `docs/youtube/MUSICA.md` antes de usarse.
- Las pruebas de licencia (capturas) van fuera de git, en `art-inbox/youtube/musica-licencias/`.
- Documentos de esta línea: `docs/youtube/`.
