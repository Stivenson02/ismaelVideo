# Animación por capas desde una base

**Estado:** método de producción vigente desde 2026-11-19 (primer uso: HIST-004).
**Herramienta:** [`tools/ismv_prep.py`](../../tools/ismv_prep.py) (Python local).
**Origen:** prueba del 2026-11-19 con las imágenes de la mujer moderna de HIST-004. Interpolar dibujos completos y distintos produce doble exposición (dos celulares, manos fantasma). En cambio, un parche que solo toca la cara deja el resto del cuerpo idéntico.

## 1. Idea central

La IA de imagen no garantiza que dos dibujos del mismo personaje, generados por separado, coincidan. Por eso **nunca se piden dibujos sueltos para animar**. Un movimiento se pide de una de dos formas:

- **Hoja de sprites (forma preferida desde 2026-11-19):** una sola imagen con todos los cuadros del gesto en cuadrícula, incluidos los cambios de cara y los parpadeos. Dentro de una misma imagen el generador mantiene el personaje igual de un cuadro a otro. El costo es la resolución: cada cuadro es una fracción de la imagen.
- **Ediciones de una base:** una base aprobada y ediciones de esa misma imagen que cambian solo lo que se mueve. Da más resolución por cuadro, pero el generador puede redibujar de más.

En los dos casos, la preproducción:

1. recorta el fondo liso (verde o magenta) y deja alfa real;
2. **registra** cada edición contra la base para corregir el pequeño desplazamiento o escala que mete el generador;
3. **estabiliza** cada cuadro: lo que no cambió se toma de la base (o del cuadro anterior), para que el pelo, la ropa y el fondo no "hiervan" entre cuadros;
4. convierte las ediciones de cara en **parches** que solo contienen el rostro, sobre un lienzo completo transparente, para encajarlos sin reescalar;
5. entrega todo con el mismo lienzo y un manifiesto (`*.set.json`) que Remotion usa directamente.

Remotion anima después: cambia cuadros a 12 fps ("en doses"), cruza parches de expresión, añade respiración, parpadeo y cámara (multiplano, push-in, paneos).

```text
GENERADOR (persona)                PREPRODUCCIÓN (ismv_prep.py)             ANIMACIÓN (Remotion)
base.png  ──────────────┐
pose-02.png (edición) ──┼─► recorte → registro → estabilización ──► set.json + PNG RGBA ─► FigureLayer arts/cuts
face-dolida.png (edic.) ┘                       └► parches de cara ──────────────────────► capa de parche + fundidos
full.png + l0/l1/l2.png ──► recorte → registro → escala al lienzo ──► layers.json ───────► cámara multiplano
narración Fish (.wav) ────► tiempos por palabra (faster-whisper) ───► words.json ────────► hoja de animación / subtítulos
```

## 2. Tipos de pieza

| Pieza | Qué es | Cómo se pide | Archivo en la bandeja |
|---|---|---|---|
| **Base** ✋ | Diseño del personaje (y pose neutra). Define rostro, ropa, escala y luz; se adjunta como referencia en sus hojas. | Prompt de generación completo con la Dirección común y fondo `#00FF00`. | `base.png` |
| **Hoja de sprites** | Todos los cuadros de un gesto de un plano, con caras y parpadeos, en una imagen. | Prompt de generación con la base adjunta: cuadrícula de celdas iguales (4 cuadros → 2 × 2 en 2:3; 6 → 3 × 2 en 1:1), misma escala y posición en cada celda, margen verde entre celdas. | `sprite-<plano>.png` |
| **Pose** | Cuadro clave de un gesto (sprite). | **Edición de la base**: "cambia solo brazos/celular…". | `pose-02.png`, `pose-03.png`… (orden de reproducción) |
| **Parche de cara** | Expresión, parpadeo o forma de boca. | Edición de la base (o de una pose): "cambia solo cejas, ojos y boca". | `face-<nombre>.png`, `blink.png`, `mouth-<forma>.png` |
| **Parche sobre pose** | Expresión cuando la cabeza está en otra posición (p. ej. mirando abajo). | Edición de esa pose. | `face-<nombre>@pose-04.png` |
| **Escena completa** | Fondo compuesto, referencia de todas las capas. | Prompt de generación con proporción vertical. | `full.png` |
| **Capa de fondo** | Lejano, medio o primer plano. | Edición de la escena completa: quitar o aislar elementos. | `l0.png` (lejana, opaca), `l1.png`, `l2.png` |
| **Prop** | Objeto aislado. | Generación con fondo `#00FF00`. | cualquier nombre, comando `key` |

Una pieza que no sale de editar la base no es un cuadro de animación: sirve como referencia o como plano aparte con corte.

## 3. Reglas para generar

1. **Fondo liso de croma.** Personajes y props: verde `#00FF00` uniforme, sin sombra ni degradado ni suelo. Capas de fondo con vegetación verde saturada: magenta `#FF00FF`. El sujeto no lleva el color del fondo (nada verde saturado en ropa ni objetos). Un tablero gris pintado no es transparencia.
2. **Base primero.** Ninguna pose ni expresión se genera antes que su base, porque va adjunta. Con `$ismv-artes` todo el lote se genera de corrido y se aprueba al final (decisión de la persona, 2026-11-23); si la persona rechaza una base, se regeneran también sus hojas.
3. **Toda variante es una edición de la base** (o de la pose indicada), adjuntándola. Se usa la **plantilla de edición** (sección 4), no la Dirección común: repetir la descripción de estilo invita al generador a redibujar todo.
4. **Si la herramienta permite seleccionar una zona (pincel, inpainting, relleno generativo), selecciona solo lo que cambia.** Es la mejor garantía de que el resto quede idéntico.
5. **Un archivo por cuadro y por expresión.** Las hojas en cuadrícula (2 × 3) quedan solo como referencia de actuación; no se usan como piezas registradas.
6. **Genera primero el cuadro extremo** del gesto (el de acción), luego la anticipación y al final los intermedios. Si el extremo no funciona, no vale la pena seguir.
7. **Gestos grandes = más cuadros.** Si algo cambia de forma (manos que se separan, un velo que se despliega), pide 4–6 cuadros. Con cuadros cercanos el cambio a 12 fps se lee como movimiento; con saltos grandes se ve como un corte.
8. **Lienzo:** personajes en proporción vertical 2:3 (p. ej. 1024 × 1536) a la mayor resolución disponible. Si el plano se acerca al rostro, conviene más resolución; la preproducción puede reescalar (`--scale`). Fondos: la proporción del lienzo calculado (SPIKE-001); la preproducción lo escala al tamaño exacto (`layers --size`).
9. **Encuadre estable:** misma escala y posición. En medio cuerpo, la figura cortada en el borde inferior, a la altura de la cadera; en cuerpo entero, los pies apoyados en el mismo lugar.
10. **Hojas de sprites:** celdas iguales en orden de lectura; cada celda en proporción 2:3 (2 × 2 en un lienzo 2:3, 3 × 2 en uno 1:1). Medio cuerpo con un corte recto a la misma altura en todas las celdas. Nada cruza a otra celda; sin bordes, líneas, números ni texto. El parpadeo va justo después de su cuadro. Pide la mayor resolución y, si el generador puede ampliar, amplía la hoja ×2: cada cuadro debería medir ~1000 px de alto o más. Si un cuadro sale distinto, se regenera la hoja entera; no se mezclan cuadros de hojas distintas.

## 4. Plantilla de edición

```text
[Adjuntar: <base o pose aprobada>]
Edita la imagen adjunta para crear un cuadro de animación. Conserva EXACTAMENTE igual: tamaño del lienzo, encuadre, posición y escala del personaje, estilo de dibujo, trazos, colores, luz, ropa, cabello y el fondo verde liso #00FF00. No redibujes ni muevas nada que no se mencione aquí.
Cambia solo: <la parte que se mueve y cómo queda>.
<Lo que debe seguir igual y es fácil de alterar por error, p. ej. "la cara y la mirada no cambian">.
Entrega una sola imagen, sin texto.
```

Para parches de cara, la línea "Cambia solo" dice: "la expresión: cejas, párpados, ojos y boca. La cabeza, el pelo, el cuello y la luz no se mueven".

## 5. Preproducción (comandos)

Requisitos (una vez): `python -m pip install -r tools/requirements.txt`.

| Comando | Para qué |
|---|---|
| `python tools/ismv_prep.py audit <carpeta o archivos>` | Tamaño, alfa real, tablero pintado, fondo recortable y riesgo de color de croma dentro del sujeto. |
| `python tools/ismv_prep.py sprites art-inbox/hist-004/MOD/sprite-m1.png public/assets/characters/hook-04/modern-woman-m1 --grid 3x2 --names espera,dolida,…` | Hoja de sprites: corta la cuadrícula, quita restos de celdas vecinas, alinea cada cuadro con el primero y fija lo que no cambió respecto del cuadro anterior. Deja `*.set.json` y la hoja de QA. Avisa si un cuadro queda chico o salta demasiado. Con `--no-align --no-stabilize` entrega los cuadros crudos de la hoja, sin registrarlos contra el primero: es lo que conviene en **ciclos de caminata** (el registro movía los pies 20–25 px entre cuadros) y en gestos tras un **atril fijo** (el atril sale idéntico a ±1 px en cada celda). |
| `python tools/ismv_prep.py set art-inbox/hist-004/MOD public/assets/characters/hook-04/modern-woman` | Set por ediciones: base, poses estabilizadas, parches, `*.set.json` y hoja de QA en `art-inbox/…/_qa/`. |
| `python tools/ismv_prep.py layers art-inbox/hist-004/F1 public/assets/backgrounds/judah-town-square-night --size 1920x2400 --depths 0.3,1,1.3` | Capas de fondo registradas y escaladas, `*.layers.json`, hoja de QA y prueba de parallax en MP4 (el magenta muestra huecos). El croma se detecta aunque solo cubra el cielo o una ventana; una capa sin croma queda opaca. Si una capa no registra contra `full` (la edición cambió el encuadre), se usa sin mover: entonces lo que importa es que las capas encajen entre sí. Si el arte no tiene la proporción de `--size`, se recorta al centro; elige un `--size` con la proporción del arte cuando el recorte corte algo importante. |
| `python tools/ismv_prep.py key <archivos> --out <carpeta>` | Props: solo recorte del fondo. |
| `python tools/ismv_prep.py inbetween <a.png> <b.png> <salida> --n 2` | Intermedios opcionales entre dos cuadros del mismo set (solo dentro de la zona que cambia). Revisarlos: si muestran doble imagen, pedir otro cuadro en vez de usarlos. |
| `python tools/ismv_prep.py preview <salida.mp4> base.png:12 base.png+face-x.png:15 pose-02.png:3 … --breathe` | Video rápido para revisar el gesto antes de Remotion (`:n` = cuadros a 30 fps; `+` superpone un parche). |
| `python tools/ismv_prep.py sheet <hoja.png> <salida> --names a,b,c` | Separa una hoja de expresiones en celdas iguales (solo referencia). |
| `python tools/ismv_prep.py montar <grabación> cortes.txt <salida.mp3> --limpiar` | Corta y une fragmentos de una grabación, p. ej. un testimonio leído en una sola toma, separado en frases (una línea `inicio - fin  # nota` o `pausa 0.4` por fragmento). Usa fundidos cortos, limpieza de ruido opcional y volumen normalizado. Deja `<salida>.cortes.json` con la correspondencia de tiempos. |
| `python tools/ismv_prep.py voz <audio1> <audio2> …` | Tiempos por palabra y pausas de cada audio de Fish (un audio por frase del guion de voz), en `<audio>.words.json`. Usa faster-whisper con el modelo `small`, local. |

| `python tools/ismv_prep.py boca <audio1>.words.json … --out <bocas.json>` | Cortes de boca (*lip-sync*) para un narrador a cámara, a partir de los tiempos por palabra.
- Cada letra va a una boca: «a» → `a`; «e», «i» e «y» final → `e`; «o» y «u» → `o`; «f» → `f`; «m», «b», «p» y «v» → base cerrada; las demás → `entre`.
- Pausas: la boca se cierra.
- `--adelanto` (1 cuadro por defecto) adelanta la boca a la voz.
- Escribe `[cuadro, boca]` por audio; la composición los suma al inicio de cada audio. |

**`config.json` opcional en la carpeta del set:**

```json
{
  "scale": 1.0,
  "threshold": 0.11,
  "chain": true,
  "regions": { "pose-*": [[0.15, 0.40, 0.90, 1.0]], "face-*": [[0.30, 0.18, 0.70, 0.45]] }
}
```

`regions` limita, en coordenadas normalizadas (0–1), dónde se aceptan cambios. Úsalo cuando el generador alteró algo que no debía (pelo, ropa); fuera de la caja manda la base. `chain: true` fija cada pose al cuadro anterior; `false` la fija a la base.

**Lectura del resultado:**
- `cambio` < ~25 %: edición fiel; el gesto se verá limpio.
- `cambio` > 30 %: la herramienta avisa. El generador redibujó la figura. Regenera con edición por zonas o limita con `regions`.
- Desplazamientos (`dx`, `dy`, `esc`) de unos pocos píxeles o ±2 % son normales: el registro los corrige.
- La hoja de QA marca en magenta la zona que cambió en cada pieza. Si el contorno abarca cosas que no debían moverse, es un problema del arte, no del código.

## 6. Cómo lo usa Remotion

`src/video/stage/layered.tsx` ya tiene lo necesario:

- **Cuerpo:** un `FigureLayer` con `arts` = los cuadros del set (de una hoja o de ediciones; `{ src, anchor: set.anchor, size: set.canvas }`) y `cuts` = `[cuadro, id]`. En una hoja, los parpadeos y cambios de cara ya son cuadros: se intercalan en `cuts`. A 12 fps, cada dibujo dura 2–3 cuadros de la composición de 30 fps. Anticipación, acción y asentamiento se sostienen más.
- **Cara:** un segundo `FigureLayer` con los mismos `x`, `y`, `k`, `flip` y `breathe` y los parches como `arts`. Como el parche solo contiene el rostro, un fundido de 3–5 cuadros entre expresiones no duplica el cuerpo. El parpadeo es un parche de 2–3 cuadros cada 3–5 s en planos sostenidos.
- **Fondo:** capas de `*.layers.json` con su profundidad `p` y la cámara de `camera.ts`.
- El plan del episodio (`ismv-plan`) decide si agrega un ayudante para generar `cuts` a 12 fps y un componente de parche con fundido. Este documento no cambia el código.
- **Narrador a cámara con boca** (desde HIST-007):
  - Se apilan cuatro `FigureLayer` con el mismo `x`, `y` y `k`: el cuerpo (base con la boca cerrada), una cara opcional (p. ej. la sonrisa del final), la boca y el parpadeo.
  - En las capas de parche, un id de `cuts` que no está en `arts` (p. ej. `''`) no dibuja nada. Así la boca vuelve a la base cerrada.
  - Los cortes de boca salen de `ismv_prep.py boca`.
  - Las ediciones de boca se procesan con `set` y `regions` limitadas a la boca y la mandíbula, para que la cara no salte si el generador tocó las cejas.
  - Ejemplo: `aCamara()` en `src/video/testimonios/esteban-dejar-de-senalar/shots.ts`.

## 7. Límites conocidos

- Un giro de cabeza o de cuerpo (perfil ↔ frente) no sale de editar la base: se pide como **hoja de giro** (§8.4), en una sola imagen, o se cubre con un corte, un movimiento de cámara o una oclusión.
- Cambios de topología (manos que se juntan o se separan, telas que se despliegan) necesitan más cuadros. Los intermedios automáticos solo suavizan desplazamientos pequeños.
- La estabilización puede "congelar" un cambio sutil deseado, como un párpado que baja un poco, si queda bajo el umbral. Se arregla con un parche de cara o bajando `threshold`.
- El reescalado con Lanczos no inventa detalle. Para primeros planos, pide la base a mayor resolución desde el generador.
- En una hoja de sprites, cada cuadro mide una fracción de la imagen (una hoja 2 × 2 de 1024 × 1536 da cuadros de 512 × 768). Amplía la hoja en el generador antes de entregarla, o encuadra ese plano más pequeño en pantalla.
- Dos hojas de un mismo personaje son generaciones distintas y no coinciden exactamente. El paso de una a otra debe caer en un corte de plano, no en medio de un movimiento continuo.
- La transcripción de voz puede escribir mal una palabra; los **tiempos** son fiables, pero el texto de los subtítulos sale del guion aprobado, no de la transcripción.

## 8. Movimientos continuos: ciclos y bucles

**Desde 2026-11-30, para todos los programas** (decisión de la persona). Correr, caminar, el pelo o el manto al viento, una llama, el agua que cae o un giro de cuerpo se piden a Codex como **hojas de ciclo**: la misma técnica de las hojas de sprites, con un prompt hecho para que los cuadros se repitan sin salto. El recurso se declara en `$ismv-recursos` (una fila por ciclo, con su plantilla de abajo) y Remotion lo repite el tiempo que dure el plano. El ambiente sin personajes (polvo, arena, calor, destellos) no necesita arte: va en código ([`EFECTOS-DE-AMBIENTE.md`](EFECTOS-DE-AMBIENTE.md)).

### 8.1 Qué técnica para cada movimiento

| Movimiento | Técnica | Hoja | Preproducción | Remotion |
|---|---|---|---|---|
| **Correr / caminar** (cuerpo entero) | Ciclo **en el sitio**, de perfil; el avance lo hacen la cámara y `strideKeys` | 6 cuadros, 3 × 2 en 1:1 (o 8 cuadros, 4 × 2 en 3:2, para más suavidad) | `sprites --no-align --no-stabilize` (respeta pies y rebote) | `loopCuts` con `hold` 2 (correr) o 3–4 (caminar) + `strideKeys` + paneo con parallax |
| **Correr en plano medio** | Mismo ciclo, encuadrado de cintura arriba; el fondo pasa rápido | Igual | Igual | `loopCuts` + `bob` si la hoja no trae rebote + `particles` de arena o polvo |
| **Pelo, velo o manto al viento** | **Bucle de viento**: el cuerpo y la cara quietos, solo cambia la tela o el pelo | 4 cuadros, 2 × 2 en 2:3, dibujado como bucle (el 4 vuelve hacia el 1) | `sprites` normal (alinea y fija lo que no cambió: el cuerpo queda idéntico) | `loopCuts` con `hold` 3–4 y `dissolve` 2 en la capa (el fundido entre cuadros lo vuelve fluido) |
| **Gesto + viento a la vez** | La hoja del gesto ya incluye el pelo movido; si no, un bucle de viento como **parche** sobre la pose | — | `set` con `regions` en el pelo | Dos capas con el mismo reloj (`clock0`) |
| **Giro** (perfil → frente) | **Hoja de giro**: el mismo personaje rotando dentro de una imagen | 4 cuadros (2 × 2) o 6 (3 × 2) | `sprites --no-align` | Se reproduce una vez, `hold` 2–3; el último cuadro se sostiene |
| **Elemento en bucle** (fuego, humo, cascada, bandera, agua que cae) | Prop en bucle sobre croma | 4–6 cuadros | `sprites --no-align --no-stabilize` | `loopCuts` con `pingpong` si no se dibujó cerrado; luz y `embers` en código |
| **Animales en ciclo** (aves que vuelan, oveja que camina) | Ciclo pequeño, en plano general | 4 cuadros, 2 × 2 | `sprites --no-align` | `loopCuts` + trayectoria en `x`, `y` |
| **Tela u objeto colgado que se mece** | Sin arte nuevo: el prop rota sobre su punto de cuelgue | — | — | `rot: sway(...)` |

Reglas de las hojas de ciclo, además de las de §3:

1. **Un ciclo, una hoja.** No se mezcla un ciclo con un gesto en la misma hoja: el gesto va en su hoja y el cambio cae en un corte o en el cuadro de contacto.
2. **De perfil puro** para correr y caminar: la figura entra y sale del cuadro de lado. Tres cuartos se ve bien en un cuadro quieto, pero en un ciclo los pies patinan.
3. **Línea de suelo fija:** el pie de apoyo toca la misma altura en todas las celdas. Esa línea es lo que hace que el ciclo no tiemble.
4. **El último cuadro lleva al primero.** El prompt lo dice con palabras («el cuadro 6 enlaza con el 1 para repetirse sin salto»).
5. **Amplía ×2 siempre** que el generador lo permita. En una hoja 3 × 2 de 1024 × 1024, cada cuadro mide 341 × 512: sin ampliar, solo sirve para una figura pequeña en plano general.
6. **QA:** `preview` en bucle (repite los cuadros 3–4 veces). Si se ve un salto al volver al cuadro 1, se regenera la hoja; no se corrige mezclando cuadros de hojas distintas.

### 8.2 Plantilla: ciclo de carrera o caminata

Prompt de generación. Lleva la Dirección común del programa **literal** y la base del personaje adjunta.

```text
<Dirección común del programa, literal>

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: <ficha literal del personaje>. Nada verde.
Hoja de ciclo de <carrera | caminata> de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala, cuerpo entero, de perfil puro, <corriendo | caminando> hacia la <izquierda | derecha> EN EL SITIO (no avanza dentro de la celda). Una línea de suelo invisible a la misma altura en todas las celdas: el pie de apoyo toca exactamente esa línea. La cabeza a la misma altura salvo el rebote natural del paso.
Cuadros (un paso izquierdo y uno derecho; el 6 enlaza con el 1 para repetirse sin salto):
1. contacto: el talón <derecho> toca el suelo delante, la pierna <izquierda> atrás; brazos opuestos a las piernas
2. recepción: la rodilla de apoyo se dobla, el cuerpo baja
3. paso: la pierna libre pasa junto a la de apoyo, el cuerpo en lo más alto
4. contacto: el talón <izquierdo> toca el suelo delante (espejo del cuadro 1)
5. recepción (espejo del 2)
6. paso (espejo del 3), listo para volver al cuadro 1
<Ropa y pelo: la túnica y el pelo se mueven con el paso, hacia atrás, de forma continua entre cuadros.>
<Expresión: la misma en todos los cuadros: …>. Boca cerrada.
Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números, sombras ni texto. La luz no cambia entre cuadros.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: cuadrado 1:1 a la mayor resolución disponible; amplía ×2.
```

Para correr, el cuadro 3 tiene **los dos pies en el aire** y el torso inclinado hacia adelante; para caminar, siempre hay un pie en el suelo y el torso va erguido.

### 8.3 Plantilla: bucle de viento (pelo, velo, manto)

Prompt de generación con la base adjunta. El cuerpo y la cara no cambian: es lo que permite que la preproducción los fije y solo se mueva la tela.

```text
<Dirección común del programa, literal>

Personaje: el de la imagen adjunta, en la misma pose, encuadre y escala; no cambies su diseño. Ficha: <ficha literal>. Nada verde.
Hoja de bucle de viento de 4 cuadros: cuadrícula de 2 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. En las 4 celdas el cuerpo, la cara, la expresión, las manos y la luz son EXACTAMENTE iguales, en la misma posición. Solo se mueve <el pelo | el velo | el manto | la túnica>, empujado por un viento <suave | fuerte> que viene de la <izquierda | derecha>:
1. <la tela> ondula hacia <la derecha>, onda abierta
2. la onda avanza hacia la punta; el borde se levanta un poco
3. la tela se recoge, onda corta cerca del cuerpo
4. la onda vuelve a abrirse, lista para enlazar con el cuadro 1 sin salto
Boca cerrada. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: vertical 2:3 a la mayor resolución disponible; amplía ×2.
```

Si la persona ya tiene la hoja de un gesto y quiere viento encima, el bucle se pide **adjuntando esa pose** en lugar de la base, con «la misma pose que la imagen adjunta».

### 8.4 Plantilla: hoja de giro

```text
<Dirección común del programa, literal>

Personaje: el de la imagen adjunta; no cambies su diseño. Ficha: <ficha literal>. Nada verde.
Hoja de giro de <4 | 6> cuadros: cuadrícula de <2 × 2 | 3 × 2> celdas iguales, leídas de izquierda a derecha y de arriba abajo, cada celda en proporción 2:3. El mismo personaje, a la misma escala, <medio cuerpo cortado a la altura de la cadera | cuerpo entero con los pies en el mismo lugar>, que gira <la cabeza | todo el cuerpo> de <perfil mirando a la izquierda> a <de frente>:
1. perfil
2. tres cuartos de perfil
3. tres cuartos de frente
4. de frente, <expresión>
El eje del cuello queda en el mismo punto de la celda en todos los cuadros. El pelo y la ropa acompañan el giro.
Boca cerrada. Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto. La luz no cambia entre cuadros.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. Nada del sujeto es verde.
Formato: <vertical 2:3 | cuadrado 1:1> a la mayor resolución disponible; amplía ×2.
```

### 8.5 Plantilla: elemento en bucle (fuego, humo, agua, bandera)

```text
<Dirección común del programa, literal>

Hoja de bucle de <una fogata | humo que sube | un chorro de agua que cae | una bandera de tela> de 6 cuadros: cuadrícula de 3 × 2 celdas iguales, leídas de izquierda a derecha y de arriba abajo. El mismo elemento, del mismo tamaño y con la misma base en el mismo punto de cada celda (<las brasas | el origen del humo | la boca del cántaro | el mástil> no se mueve). Solo cambia la forma de <las llamas | el humo | el agua | la tela>, de forma continua, y el cuadro 6 enlaza con el 1 sin salto.
Estilo de formas planas, con 2–3 tonos; sin partículas sueltas (las chispas y el polvo se agregan en la animación).
Margen de verde liso entre celdas; nada cruza a otra celda; sin bordes, líneas, números ni texto.
Fondo: verde liso #00FF00 en toda la imagen, sin sombras, degradados ni suelo. <Nada del elemento es verde.>
Formato: cuadrado 1:1 a la mayor resolución disponible; amplía ×2.
```

Humo blanco o agua clara: si el borde pierde transparencia al recortar el verde, se pide sobre magenta `#FF00FF`.

### 8.6 En Remotion

```ts
import { loopCuts, spriteArts, strideKeys } from '../../stage/sprites';

// Correr de derecha a izquierda durante 90 cuadros, a 12 fps (hold 2): 6 cuadros = 12 cuadros por ciclo.
const run = {
  kind: 'figure', arts: spriteArts(AG_RUN), ease: false,
  cuts: loopCuts(AG_RUN.frames, 0, 90, { hold: 2 }),
  x: strideKeys(1500, 0, 90, 260, 12, -1),   // 260 px de zancada por ciclo, en px de pantalla con esta escala
  y: [[0, 820]], k: [[0, 1.1]],
} satisfies FigureLayer;

// Pelo al viento sobre la misma figura: mismo reloj, fundido de 2 cuadros entre dibujos.
const wind = { ...base, arts: spriteArts(AG_WIND), cuts: loopCuts(AG_WIND.frames, 0, 300, { hold: 4 }), dissolve: 2 };
```

La zancada (`stride`) se ajusta mirando el `preview`: si los pies patinan hacia adelante, sube; si patinan hacia atrás, baja.
