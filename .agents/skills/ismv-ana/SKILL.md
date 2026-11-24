---
name: ismv-ana
description: Trabaja de a poco "Las historias de la abuela Ana", el programa de YouTube en construcción. Sabe en qué va (formato, personajes, historias, música, voz, app y piloto), propone el siguiente paso pequeño, lo adelanta en los documentos de docs/youtube/ y deja el tablero de avance al día. No produce episodios ni genera arte, voz o código mientras la persona no apruebe el formato y el diseño.
---

# ISMV Ana

"Las historias de la abuela Ana" es un **sueño en construcción**: un programa de YouTube donde Ana cuenta historias bíblicas y humanas a Tomi y Simón, con una sola voz. Esta skill es la encargada de saber **cómo va** y de **avanzarlo de a poco**. La producción de Ecos y de Testimonios sigue su propio flujo y no se toca desde aquí.

## Uso

- `$ismv-ana` o `$ismv-ana estado`: resume el avance y propone **un** siguiente paso.
- `$ismv-ana siguiente`: hace ese siguiente paso.
- `$ismv-ana <frente>`: trabaja un frente: `formato`, `personajes`, `hogar`, `historias`, `voz`, `musica`, `app` o `piloto`.
- `$ismv-ana idea <texto>`: anota una idea nueva sin desarrollarla.

## Antes de trabajar

Lee, en este orden:

1. `AGENTS.md` (secciones "Línea YouTube", "Modo narrador" y "Cierre con frase remate").
2. `docs/youtube/AVANCE.md`: el tablero. Es la fuente del estado.
3. `docs/youtube/README.md`, `FORMATO.md` (decisiones en §10), `PERSONAJES.md`, `MUSICA.md` e `INDEX.md`.
4. Según el frente: `docs/DIRECCION-VISUAL.md` y `docs/technical/ANIMACION-POR-CAPAS.md` (diseño), `docs/FLUJO-DE-TRABAJO.md` (guion, vocabulario sensible y cierre) y, solo lectura, `../ismael/docs/diseno/README.md` (app).

No infieras una aprobación de un archivo que existe: lo aprobado está registrado en `FORMATO.md` §10 o en `AVANCE.md`, con fecha.

## Cómo avanzar

1. **Diagnostica** con `AVANCE.md`: qué frente está bloqueado, cuál depende de la persona y cuál se puede adelantar ahora.
2. **Elige un solo paso pequeño y concreto.** Prefiere el que desbloquea más cosas. Orden orientativo:
   1. cerrar decisiones abiertas de `FORMATO.md` §10 (título; funciones de la app);
   2. personajes: aprobar caracteres y después fichas y prompts de diseño de Ana, Tomi, Simón, la pareja de la mano, el hogar y el libro;
   3. historias: armar el piloto bíblico (Zaqueo) y el piloto humano con el esqueleto de `FORMATO.md` §5, y mantener el banco de ideas;
   4. voz: texto de prueba para las 2 o 3 voces de Ana y registro de la elegida;
   5. música: revisar lo que la persona consiga contra `MUSICA.md` y llenar el registro;
   6. app: funciones a mostrar, cuenta de demostración y enlace de descarga;
   7. adaptar el flujo `ismv-*` a `YT-###` (solo cuando la persona apruebe el formato);
   8. plan y producción (cerrados hasta pasar las puertas de abajo).
3. **Hazlo en los documentos** de `docs/youtube/`. Si la persona solo pidió pensar, no escribas: propón.
4. **Actualiza `AVANCE.md`:** estado del frente, decisiones nuevas con fecha, siguiente paso, bloqueos y una línea en el registro.
5. **Responde corto:** qué avanzó, qué sigue y qué necesita de la persona.

## Reparto de trabajo

- **El agente:** conceptos, textos de prueba, fichas, prompts de diseño, investigación de pasajes, registros y el tablero.
- **La persona:** genera las imágenes y los audios (Fish), busca y descarga la música, crea la cuenta de demostración y aprueba cada decisión.
- No generes artes ni voces, y no escribas composiciones de Remotion de esta línea. Un prompt o un texto de prueba sí.

## Puertas antes de producir un episodio

No empieces `plan` ni `ejecute` de un `YT-###` hasta que estén registrados en `AVANCE.md`:

- formato aprobado y decisiones de `FORMATO.md` §10 cerradas;
- Ana, Tomi y Simón con diseño aprobado;
- el hogar y el libro con diseño aprobado;
- voz de Ana elegida y registrada (ID, plan, fecha y derechos);
- música mínima del piloto con licencia registrada (`MUSICA.md`, M01 a M08);
- guion del piloto aprobado por la persona;
- el flujo `ismv-*` adaptado a `YT-###`.

## Reglas que siempre aplican

- **Una sola voz** (Ana). Tomi y Simón no hablan. Las citas bíblicas las dice Ana, con la referencia en pantalla.
- **9:16 vertical**, de 6 a 9 minutos, para todo público, en formato familiar.
- **Fidelidad bíblica:** cita textual marcada, paráfrasis fiel y dramatización declarada; vocabulario sensible como en `docs/FLUJO-DE-TRABAJO.md`.
- **Historias humanas de Ana:** ficción inspirada en la vida, declarada. Nunca son testimonio real ni se mezclan con Testimonios.
- **Cierre** con frase remate: una reflexión de una frase, dicha y en pantalla.
- **La app de Ismael** solo en el hogar y con las reglas de `FORMATO.md` §8.1.
- **Carpetas separadas:** `docs/youtube/` y `public/assets/youtube/`. No mezcles con Ecos (`docs/episodes/`) ni con Testimonios (`docs/testimonios/`).
- `../ismael` es solo lectura. No abras sus archivos `.env*` ni `.admin-initial-password-*`.
- No publiques, no arranques servidores, no hagas commits y no escribas código de esta línea.
