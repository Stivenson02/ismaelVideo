# HIST-011 — Recursos (checklist v1)

**Historia:** [`11-ebenezer.md`](11-ebenezer.md). Ajustado al **guion v1** (`script-approved` 2026-11-25). **Prompts:** [`11-ebenezer-prompts.md`](11-ebenezer-prompts.md) · **Voz:** [`11-ebenezer-voz.md`](11-ebenezer-voz.md).
**Etapa:** preproducción (2026-11-27). Las 26 imágenes A y los 14 audios están procesados y en `review`: hoja de animación en [`11-ebenezer-preproduccion.md`](11-ebenezer-preproduccion.md).
**Objetivo de entrega:** Eco (Reel y Short) para publicar el **jueves 31 de diciembre de 2026, 9:00 a. m. (decisión de la persona, 2026-12-01: cierre de año, antes del mediodía)** (calendario del 2026-11-27; antes decía 31 de diciembre). Este checklist indica qué hace falta para el **animatic** (prioridad A + voz) y qué para el **video final** (A + B, ampliados, con música y efectos).
**Técnica:** animación por capas desde una base ([`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)): base por personaje y una hoja de sprites de 4 cuadros por movimiento, sobre croma; fondos como escena completa y capas por edición. Una sola voz narradora (modo narrador): nadie mueve la boca. Criterios de `docs/DIRECCION-VISUAL.md` (línea bíblica) y `docs/investigacion/RETENCION-REELS.md` §4.3.

**Decisiones de la persona que guían el arte (2026-11-25):** nada de fantasmas ni espíritus y no salirse de la Biblia. El avaro es un **diseño propio** sin parecido con ninguna adaptación de *A Christmas Carol*; solo aparece en el gancho y en el bucle. Sin combate en pantalla: los filisteos son polvo y lanzas lejanas, y el trueno y el relámpago son luz y sonido en Remotion. Vocabulario sensible: ni la voz ni los prompts nombran la muerte, el matar ni el fuego sobre personas (ver «Vocabulario sensible» en el documento del episodio).

---

## 1. Desglose por plano

Tiempos estimados sobre ~40–42 s de voz (14 audios) más ~1 s de sting; se ajustan con los `.words.json`. Hay un evento visual cada 2–3 s.

| Plano | Tiempo est. | Tramo · audios | Acción | Cámara | Recursos | Transición de salida |
|---|---|---|---|---|---|---|
| E1 | 0–4 s | Gancho · L01–L02 | De noche, el avaro cuenta monedas a la luz de la vela; sube los ojos y **levanta la vista** a cámara (S1). Título **«¿Ebenezer?»** desde el primer cuadro. Al final de L02, **la vela se apaga**. | Push-in lento 1,00 → 1,12 con deriva leve | **F1** (l0 cuarto, l1 escritorio), **AV-S1**, **LLAMA** con resplandor en Remotion | **Cambio de luz:** la llama se apaga → casi negro (≈8 cuadros, motivado por la vela) |
| E2 | 4–7 s | Puente · L03–L04 | En la oscuridad, una luz cálida barre el campo y **revela la piedra**. Textos «Eben-ezer = piedra de ayuda» y «1 Samuel 7». | Push-in lento hacia la piedra | **F3** (l0, l1), **PIE** con sombra de contacto en Remotion | Corte |
| E3 | 7–13 s | Conflicto · L05–L06 | Mizpa: el pueblo reunido, **cabizbajo**; Samuel en medio, orando (S1 cuadro 1). En «volvieron a él de todo corazón», inserto de **agua derramada** (1 S 7:6) y corte al grupo que **levanta el rostro**. | Push-in suave; inserto fijo | **F2** (l0, l1, l2), **PUEL** (p 0,7), **SAM-S1** (ora), **PUEC-S1** (cabizbajos → levantan), **CANT** (B) | Corte |
| E4 | 13–17 s | Giro 1 · L07–L08 | La cámara **panea al horizonte**: polvo y puntas de lanza que se acercan, lejanos. Corte a primer plano del grupo **con miedo** (cuadro 3), empujando hacia la mujer del centro. | Paneo ~600 px a la izquierda; luego push-in rápido corto | **F2**, **FIL** (p 0,3, avanza unos px), **PUEC-S1** (miedo) | Corte |
| E5 | 17–23 s | Giro 2 · L09–L10 | Samuel **alza las manos y clama** (S1); el cielo se oscurece por gradación; en «tronó» un **relámpago blanquea el cuadro**; el grupo mira al cielo (cuadro 4); el polvo del horizonte **se dispersa** (opacidad y desenfoque). En «fue vencido», silencio y calma. | Fijo con sacudida mínima en el trueno; plano general corto del horizonte | **F2** (oscurecido), **SAM-S1**, **PUEC-S1** (asombro), **FIL**; destello y oscurecimiento en Remotion | **Destello blanco** (barrido de luz) |
| E6 | 23–31 s | Revelación · L11–L12 | Atardecer: Samuel **empuja la piedra, la endereza, apoya la mano y mira al cielo** (S2); el pueblo alrededor al fondo. Cita en pantalla «1 S 7:12». La cita (L12) cae en el cuadro 4. | Push-in lento y paneo corto (~300 px) | **F3** (l0, l1), **SAM-S2** (con la piedra), **PUEL** con gradación de atardecer | **Disolvencia corta** (8–10 cuadros; sin rostros superpuestos) |
| E7 | 31–35 s | Puente al presente · L13 | Hoy, de noche: unas **manos pasan fotos del año** en el celular; detrás, la ventana con luces y pirotecnia lejana desenfocadas. | Fijo con deriva mínima | **MAN-S1** (pantalla recortada), galería en Remotion con **FOTOS** (B), **F4 l0** desenfocada | Corte por acción (el pulgar suelta → la mano con la piedra) |
| E8 | 35–42 s | Remate · L14 | La mesa de noche: la mano **deja una piedra pequeña junto al celular** (S2), que sigue mostrando fotos. Frase remate escrita, sin subtítulo. Sting de ~1 s integrado. | Push-in lento 1,00 → 1,08 | **F4** (l0, l1), **MAN-S2**, galería en la pantalla del celular (Remotion, con perspectiva), símbolo de Ismael | Sting; el **bucle** empalma con E1: la luz pequeña del celular se vuelve la llama de la vela |

**Reutilización:**
- **F3** (campo de la piedra) sirve para el puente y para la revelación: en el puente se compone con **PIE**; en la revelación la piedra viene dentro de **SAM-S2**, por eso la capa l1 se pide sin piedra.
- **F2** sirve para tres planos (conflicto, giro 1 y giro 2): el cielo de tormenta es gradación de la capa l0, no otro arte.
- **PUEL** (multitud lejana) se usa en Mizpa y en el campo; el atardecer se pone con gradación.
- **PUEC-S1** cubre las tres reacciones del pueblo (cabizbajos → esperanza → miedo → asombro); el «rostro asustado en primer plano» del desglose es un push-in sobre la mujer del cuadro 3, no un personaje nuevo.
- **F4 l0** es el fondo desenfocado de E7 y la ventana de E8.
- **Bucle:** no hay plano nuevo; el video vuelve a E1. La pequeña luz del celular en E8 y la llama de E1 hacen el empalme.

---

## 2. Fichas de personaje

Copiar la ficha **sin cambios** en cada prompt donde aparezca el personaje (los prompts ya la llevan). Son decisiones de arte: el texto bíblico no describe el aspecto de nadie.

- **El avaro (diseño propio):** anciano muy flaco y adusto, piel pálida grisácea, rostro largo y anguloso, pómulos hundidos, nariz larga y afilada, mentón puntiagudo, labios finos apretados, ojos pequeños color gris acero bajo cejas canosas espesas y fruncidas, calvo en la coronilla con mechones canosos ralos y lacios que le caen detrás de las orejas, sin barba ni patillas. Levita negra raída y algo grande para su cuerpo, chaleco gris carbón abotonado, camisa blanco hueso de cuello alto con un pañuelo de cuello negro anudado y mitones de lana gris oscuro sin dedos. Paleta: negro, gris carbón, blanco hueso, piel pálida y el dorado opaco de las monedas. *No se parece a ningún Scrooge de cine, televisión ni animación (Disney, Muppets u otras), ni a ningún actor; sin gorro de dormir, bata ni sombrero de copa; sin espíritus ni figuras translúcidas.* Es la única figura no bíblica del relato y su época (siglo XIX) va declarada como excepción en su prompt.
- **Samuel:** hombre muy mayor de piel morena oliva curtida por el sol, rostro sereno y firme con arrugas marcadas en la frente y junto a los ojos, ojos oscuros profundos, cejas blancas espesas, cabello blanco largo hasta los hombros y barba blanca larga y algo desordenada hasta el pecho; cabeza descubierta. Túnica larga de lino color hueso, manto de lana marrón tierra sobre los hombros con una franja azul índigo apagado en el borde y cinturón de cuero oscuro. Paleta: hueso, marrón tierra, índigo apagado, piel oliva y canas blancas. *Ninguna pieza es verde (croma `#00FF00`).* Se distingue del avaro por la piel cálida, la barba blanca larga y la ropa antigua.
- **Grupo cercano del pueblo (PUEC):** a la izquierda, un hombre mayor con barba gris corta y manto pardo sobre túnica arena; al centro, una mujer joven con pañuelo azul apagado sobre el cabello oscuro y túnica arena; a la derecha, un hombre joven con barba negra corta, túnica ocre y manto granate apagado. Todos de piel morena oliva, con caras sencillas, legibles y expresivas, sin armas.
- **Multitud lejana (PUEL):** unas quince personas inventadas de distintas edades, con caras sencillas (nunca siluetas), túnicas y mantos en ocre, pardo, arena, gris piedra, azul apagado y granate apagado; mujeres con pañuelo y hombres con barba.
- **Filisteos:** no se dibujan como personas. Solo una franja de polvo con puntas de lanza y estandartes lisos, muy lejos (FIL).
- **Manos de hoy (E7, E8):** persona adulta sin rostro, piel trigueña cálida, uñas cortas, sin anillos, pulseras ni reloj; puños de un suéter de punto color mostaza apagado. Celular genérico negro, sin marca.
- **No se dibujan:** Dios, ángeles, fuego, combate, heridas, el arca ni los hijos de Elí (el guion no los muestra).

---

## 3. Inventario y estado

Auditoría de `public/assets/` (2026-11-25): no hay ningún recurso de HIST-011 ni arte bíblico reutilizable para Samuel, Mizpa o la piedra. Lo común de marca sí existe. Carpetas y nombres de los archivos crudos: [tabla de entrega](11-ebenezer-prompts.md#tabla-de-entrega).

| ID | Recurso | Ruta propuesta | Existe | Estado | Nota |
|---|---|---|---|---|---|
| F1 | Habitación del avaro de noche: escena + 2 capas (cuarto, escritorio con la vela apagada) | `public/assets/backgrounds/hist-011-avaro/` | Sí | `animatic` | A. Excepción de época (siglo XIX) solo para esta escena. Llegó en ≈ 5:7: procesado a 1584 × 2240 para no perder la vela ([preproducción](11-ebenezer-preproduccion.md) §2). |
| AV | Avaro v2: base + hoja S1 (cuenta → mira → levanta la vista → parpadeo) | `public/assets/characters/hist-011/avaro-v2/`, `avaro-v2/s1/` | Sí | `animatic` | Aprobados por la persona (2026-11-28) y procesados con alfa. Diseño rediseñado para alejarse de Scrooge; la carpeta v1 se conserva intacta. Crudos y QA en `art-inbox/hist-011/AV/`. |
| LLAMA | Llama de vela aislada | `public/assets/props/hist-011/` | Sí | `animatic` | A. Se apaga en la animación (motiva el paso a negro). |
| F3 | Campo de la piedra al atardecer: escena (con la piedra) + 2 capas (cielo y colinas; campo sin la piedra) | `public/assets/backgrounds/hist-011-campo-piedra/` | Sí | `animatic` | A. Puente y revelación. |
| PIE | La piedra Eben-ezer, aislada | `public/assets/props/hist-011/` | Sí | `animatic` | A. Se genera primero: va adjunta en F3a, SAM-S2 y la portada, para que sea siempre la misma piedra. |
| F2 | Mizpa: escena + 3 capas (cielo; colinas y horizonte; terreno) | `public/assets/backgrounds/hist-011-mizpa/` | Sí | `animatic` | A. Croma magenta en las capas (matorral). La tormenta es gradación del cielo. |
| SAM | Samuel: base + hoja S1 (ora → alza → clama → parpadeo) + hoja S2 con la piedra (empuja → endereza → apoya → mira al cielo) | `public/assets/characters/hist-011/samuel/`, `s1/`, `s2/` | Sí | `animatic` | A. S1 sirve para E3 (cuadro 1) y E5. El paso de S1 a S2 cae en el destello blanco. |
| PUEC | Grupo cercano (3 personas): base + hoja S1 (cabizbajos → levantan → miedo → asombro) | `public/assets/characters/hist-011/pueblo-cerca/`, `s1/` | Sí | `animatic` | A. Caras sencillas, nunca siluetas. Primer plano por la profundidad p 1,3. |
| PUEL | Multitud lejana (~15 personas), capa estática | `public/assets/characters/hist-011/pueblo-lejos/` | Sí | `animatic` | A. Mizpa (p 0,7) y campo, con gradación. |
| FIL | Polvo y lanzas filisteas en el horizonte | `public/assets/props/hist-011/` | Sí | `animatic` | A. Sin personas ni combate; se dispersa en el giro 2. |
| CANT | Inserto: manos que derraman agua de un cántaro (hoja de 4) | `public/assets/props/hist-011/cantaro/` | No | `animatic` | B. Generada y procesada el 2026-11-29; en E3b (441–464) desde `review-02`, sobre Mizpa desenfocada (sustituye al placeholder). |
| F4 | Mesa de noche de hoy: escena + 2 capas (ventana con luces y pirotecnia; cuarto y mesa con el celular) | `public/assets/backgrounds/hist-011-mesa-hoy/` | Sí | `animatic` | A. Excepción moderna solo para E7–E8. Pantalla del celular lisa gris azulada, para componer encima. |
| MAN | Manos de hoy: hoja S1 (pasa fotos; pantalla magenta) + hoja S2 (deja la piedra pequeña) | `public/assets/props/hist-011/manos-celular/`, `mano-piedra/` | Sí | `animatic` | A. La piedra pequeña va dentro de S2 (sin prop aparte). S1: pantalla recortada combinando alfas verde y magenta, borde limpio ([preproducción](11-ebenezer-preproduccion.md) §2). |
| GAL | Galería de fotos del celular | Composición en Remotion | — | `no requerido` como arte | Rejilla y desplazamiento en código, sin interfaz de ninguna marca ni de la app de Ismael. Usa FOTOS. |
| FOTOS | Seis fotos ilustradas genéricas del año (una hoja que se corta) | `public/assets/props/hist-011/fotos/` | No | `animatic` | B. Generada y procesada el 2026-11-29; en la galería de E7 y E8 desde `review-02`, en el orden de la hoja (sustituye a los rectángulos «foto»). |
| FX | Relámpago, oscurecimiento del cielo, resplandor de la vela, barrido de luz, sombra de contacto de la piedra | Composición en Remotion | — | `no requerido` como arte | Efectos de luz deterministas, sin flashes repetidos (uno solo en el trueno). |
| VOZ | Narración Fish en 14 audios (una frase o tramo cada uno) + tiempos por palabra | `public/assets/audio/narration/11-ebenezer-L01-gancho.mp3` … `L14-remate.mp3` | Sí | `animatic` | Joss, 2026-11-27. 14 de 14 con `.words.json`; 35,1 s de habla, 39,1 s con silencios; Reel de 45,5 s. Falta registrar modelo, ajustes y plan de Fish. |
| MUS | Cama musical | `public/assets/audio/music/` | Sí | `animatic` | Por defecto **M15** (`m15-nostalgia-autumn-memory-165948.mp3`); alternativa M06 (IA, se declara). Grave al inicio, silencio tras el trueno, abre en la cita: cuadros en [preproducción](11-ebenezer-preproduccion.md) §7. |
| SFX | Efectos | `public/assets/audio/sfx/terceros/` | Casi todo | `animatic` | Reloj `s24-reloj-pendulo-tictac`, monedas `s16-monedas-som-de-moedas`, viento `s06-viento-ambiente`/`-rafagas`, murmullo `s08-multitud-preocupada`, tambores `s25-tambores-guerra`, trueno `s11-trueno-fuerte` (+ `s27-explosion-3` grave, opcional), pirotecnia `s26`, piedra `s28`, toques `s13`. **Faltan (opcionales):** soplo y chisporroteo de vela. Sin escuchar todavía. |
| STING | Sting de marca de ~1 s | `public/assets/audio/sfx/ismael-outro-sting-short.wav` | Sí | `final` | Mismo cierre que los Reels desde HIST-004 (`IsmaelSting.tsx`). |
| LOGO | Símbolo claro de Ismael | `public/assets/brand/ismael-symbol-light-variant.png` | Sí | `final` | Para el sting y la portada. |
| TXT | Título «¿Ebenezer?», «Eben-ezer = piedra de ayuda», «1 Samuel 7», «1 S 7:12», subtítulos y frase remate | Composición en Remotion | — | `no requerido` como arte | La frase remate va escrita y sin subtítulo duplicado. |
| COVER | Portada vertical (Instagram y miniatura de Shorts) | `art-inbox/hist-011/COVER/cover-guia.png` → `public/assets/social/hist-011/instagram-reel-cover.png` | No | `idea` | C. Guía: Samuel con la mano en la piedra al atardecer, mitad superior libre; el título y el símbolo se componen en Remotion. |
| — | Arca, Elí, sus hijos, batalla de 1 S 4, combate de 7:11 | — | — | `no requerido` | El guion no los muestra. |

**Para el animatic** basta con la prioridad A (26 imágenes) y la voz. **Para el video final** hacen falta además CANT y FOTOS (B), las hojas ampliadas ×2, música, efectos y revisión de arte. La portada (C) se pide para publicar.

---

## 4. Tamaño de los fondos

Estimación conservadora de `SPIKE-001` por eje: `(ventana + p·|recorrido|)/s_min + 2m`, con `m = 48` y `s_min = 1` (los planos solo acercan desde zoom 1). Todas las capas de un fondo comparten lienzo y coordenadas; se calcula con la capa de mayor `p`.

| Fondo | Recorrido máximo previsto | Capas (p) | Mínimo | Pedir (proporción → lienzo final) |
|---|---|---|---|---|
| F1 Habitación del avaro | Push-in 1,00 → 1,12 y deriva de ~60 px en X y ~40 px en Y | l0 cuarto (0,6) · l1 escritorio (1,3) | (1080 + 1,3·60) + 96 = **1254** × (1920 + 1,3·40) + 96 = **2068** | 9:16 → **1260 × 2240** |
| F2 Mizpa | Paneo ~600 px en X hacia el horizonte (E4) y ~150 px en Y, más push-in | l0 cielo (0,1) · l1 colinas y horizonte (0,3) · l2 terreno (1,0) | (1080 + 600) + 96 = **1776** × (1920 + 150) + 96 = **2166** | 4:5 → **1840 × 2300** |
| F3 Campo de la piedra | Paneo ~300 px en X y ~100 px en Y (E6) y push-in | l0 cielo y colinas (0,3) · l1 campo (1,0) | (1080 + 300) + 96 = **1476** × (1920 + 100) + 96 = **2116** | 2:3 → **1500 × 2250** |
| F4 Mesa de hoy | Push-in 1,00 → 1,08 y deriva de ~40 px | l0 ventana (0,4) · l1 cuarto y mesa (1,0) | (1080 + 40) + 96 = **1216** × (1920 + 40) + 96 = **2056** | 9:16 → **1224 × 2176** |

- Las figuras y props de primer plano (PUEC a p 1,3, PUEL a 0,7, FIL a 0,3) se posicionan en Remotion; no amplían el lienzo de los fondos.
- Escalar más de ~2× ablanda el arte: si el generador entrega menos de la mitad del lienzo, conviene ampliarlo con calidad o regenerar. Si entrega menos del mínimo, la imagen queda como guía.
- Las capas son **ediciones de la escena completa**; cada capa lejana continúa por detrás de la cercana. La prueba de parallax de la preproducción marca en magenta cualquier hueco.
- Croma: F1 y F4 en verde `#00FF00`; F2 y F3 en magenta `#FF00FF` (matorral y hierba).

---

## 5. Personajes animados y piezas especiales

| Hoja | Cuadrícula | Cuadros (orden) | Planos |
|---|---|---|---|
| AV `sprite-s1` | 2 × 2, 2:3 | cuenta → mira → levanta → parpadeo | E1 |
| SAM `sprite-s1` | 2 × 2, 2:3 | ora → alza → clama → parpadeo | E3 (ora), E5 |
| SAM `sprite-s2` | 2 × 2, 2:3 | empuja → endereza → apoya → cielo | E6 |
| PUEC `sprite-s1` | 2 × 2, 2:3 | cabizbajos → levantan → miedo → asombro | E3, E4, E5 |
| MANOS `sprite-s1` | 2 × 2, 2:3 | sostiene → toca → desliza → suelta | E7 |
| MANOS `sprite-s2` | 2 × 2, 2:3 | trae → apoya → suelta → piedra | E8 |
| PROPS `cantaro` | 2 × 2, 2:3 | recto → inclina → chorro → gotas | E3 (B) |

- Remotion cambia los cuadros a **12 fps** y sostiene con respiración y parpadeo; nadie mueve la boca (una sola voz narradora).
- **Avaro:** el escritorio (F1 l1, p 1,3) le tapa la cintura; la llama se coloca sobre el candelero de F1 l1.
- **Samuel S1 → S2:** son hojas distintas; el paso cae en el destello blanco del trueno. En S2 la piedra está dentro de la hoja y queda cortada a la cadera, como Samuel: el encuadre de E6 pone ese corte en el borde inferior del cuadro.
- **Pantalla del celular (MAN-S1):** la hoja se recorta del verde con `sprites` y después la pantalla magenta con `key --mode magenta`; la galería va **detrás** de las manos, así el pulgar queda por delante. Si el recorte doble deja borde, la alternativa es una máscara por color en Remotion. Se decide al ver la QA.
- **Celular sobre la mesa (F4):** la pantalla es un gris azulado liso; la galería se compone encima con una transformación en perspectiva (las cuatro esquinas se miden en la preproducción). Nada la tapa.
- **Resolución:** cada cuadro es una cuarta parte de la hoja; conviene ampliar ×2 en el generador. La preproducción avisa si un cuadro queda por debajo de ~1000 px de alto.

---

## 6. Prompts

Todos los prompts están en [`11-ebenezer-prompts.md`](11-ebenezer-prompts.md) (v1, 2026-11-25), con la lista de generación en orden de dependencia y la tabla de entrega. Ese documento es la única fuente; este checklist no los repite.

### Artes generados y aprobación

- **Avaro v2 (AV + AV-S1): aprobado por la persona el 2026-11-28.** Crudos: `art-inbox/hist-011/AV/base-v2.png` y `AV/sprite-s1-v2b.png`; procesados con alfa en `public/assets/characters/hist-011/avaro-v2/` y `avaro-v2/s1/`. La carpeta v2 queda separada de la v1. Intentos y QA: [`_artes-log.md`](../../art-inbox/hist-011/_artes-log.md) y [`11-ebenezer-preproduccion.md`](11-ebenezer-preproduccion.md) §2.

---

## 7. Transiciones elegidas

Según `docs/technical/TRANSICIONES-VISUALES.md`:
- **E1 → E2:** **cambio de luz motivado**: la vela se apaga y el cuadro queda casi a negro; la luz que barre el campo abre E2. Es el único paso por negro y lo causa la acción.
- **E2 → E3:** corte directo (cambia el lugar; la voz enlaza).
- **E3:** inserto del cántaro con **corte por acción** (el agua cae → los rostros se levantan).
- **E3 → E4:** **movimiento continuo de cámara** en el mismo espacio (paneo al horizonte), luego corte a primer plano.
- **E4 → E5:** corte por mirada (el miedo hacia el horizonte → Samuel que alza la vista).
- **E5 → E6:** **barrido de luz**: el relámpago blanquea el cuadro y abre el atardecer. Cubre el paso de S1 a S2.
- **E6 → E7:** **disolvencia superpuesta corta** (8–10 cuadros): cambio de tiempo, de la piedra antigua al presente; sin rostros que se crucen.
- **E7 → E8:** corte por acción (el pulgar suelta → la mano trae la piedra).
- **E8 → E1 (bucle):** sting integrado sin dip a negro; **match cut de luz**: el brillo del celular se vuelve la llama de la vela.

---

## 8. Bloqueos y siguiente paso

1. **Arte:** lote A aprobado para animatic (2026-11-26); el avaro v2 y su hoja S1 también quedaron aprobados (2026-11-28). Sus crudos están en `art-inbox/hist-011/AV/` y los derivados versionados en `public/assets/characters/hist-011/avaro/` y `avaro/s1/`. La persona debe usar esta v2 al integrar el avaro; las piezas anteriores se conservaron.
2. **Voz:** la hace la persona en Fish con [`11-ebenezer-voz.md`](11-ebenezer-voz.md) (14 audios, una voz). Ojo con la pronunciación de «Ebenezer» y «Eben-ezer».
3. **Música y efectos:** elegir la cama (M15 o M06 ya registradas, u otra con licencia) y conseguir el trueno, las monedas, la vela y la pirotecnia con licencia registrada.
4. **Decisión para la persona:** la portada propuesta es Samuel con la piedra; si prefiere el avaro en la portada (más reconocible por el título «¿Ebenezer?»), se pide otra guía.
5. **Nota:** el desglose aprobado pide que «derraman agua en el suelo» (1 S 7:6); aquí se resuelve con un inserto de manos y cántaro (CANT, prioridad B). Si la persona prefiere no mostrarlo, se quita CANT y el tramo queda en el grupo que levanta el rostro.

Con artes y voz aprobados, sigue `$ismv-preproduccion HIST-011` y después `$ismv-preparar HIST-011 animatic`.
