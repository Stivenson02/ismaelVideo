# HIST-011 · Preproducción

**Historia:** [`11-ebenezer.md`](11-ebenezer.md) · **Checklist:** [`11-ebenezer-recursos.md`](11-ebenezer-recursos.md) · **Prompts:** [`11-ebenezer-prompts.md`](11-ebenezer-prompts.md) · **Voz:** [`11-ebenezer-voz.md`](11-ebenezer-voz.md) · **Sonido:** [`sonido-ecos-009-010-011.md`](sonido-ecos-009-010-011.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-27):** las 26 imágenes de prioridad A y los 14 audios están procesados. La voz está medida (§6) y la hoja de animación armada (§7): el Reel dura **45,5 s (1365 cuadros)**, con la frase remate y el sting. Las piezas quedan en `review`: falta que la persona vea las hojas de QA y los videos de §3 y decida lo de §4. No hay nada en `final`.

---

## 1. Inventario

Bandeja `art-inbox/hist-011/` cruzada con la tabla de entrega de [`11-ebenezer-prompts.md`](11-ebenezer-prompts.md). La persona aprobó el lote A el 2026-11-26 (log en `art-inbox/hist-011/_artes-log.md`).

| Recibido | Detalle |
|---|---|
| Escenarios con capas | F1 (`full`, `l0`, `l1`), F2 (`full`, `l0`, `l1`, `l2`), F3 (`full`, `l0`, `l1`), F4 (`full`, `l0`, `l1`) |
| Bases | AV, SAM, PUEC, PUEL (multitud) |
| Props | PIE (`piedra.png`), LLAMA, FIL (`filisteos.png`) |
| Hojas de sprites | AV-S1, SAM-S1, SAM-S2, PUEC-S1, MAN-S1, MAN-S2 |
| **Falta (prioridad B, no se pidió aún)** | CANT (cántaro) y FOTOS (galería) |
| **Falta (prioridad C)** | COVER (portada guía) |

**Variantes del avaro:** `AV/sprite-s1.png` y los reintentos `sprite-s1-v2.png` / `sprite-s1-v3.png` pertenecen al diseño anterior; se conservan por historial. El diseño aprobado como v2 (2026-11-28) está en `AV/base-v2.png` y `AV/sprite-s1-v2b.png`; sus derivados nuevos se guardaron con nombres propios, sin reemplazar los archivos existentes.

**Nota del log de artes:** el agente que generó el lote marcó AV y AV-S1 como «no conformes» por parecerse al arquetipo de Scrooge. La persona aprobó el lote igual el 2026-11-26. Se procesan como aprobados; la observación de parecido está en §3 y la decisión en §4.

`audit`: todas las piezas de personaje, props y hojas tienen croma verde liso recortable; las capas `l1`/`l2` de F2 y F3, croma magenta. Los fondos completos y las capas lejanas son opacos (salen como «fondo neutro» u «opaca», que es lo esperado). En F2 `l1` y F3 `l1` el audit avisa «77 % / 100 % del sujeto tiene el color del fondo»: es un **falso aviso** (la hierba ocre y el horizonte no son magenta; el recorte salió limpio en la QA y la prueba de parallax no tiene huecos).

**Tamaños:**
- F1 llegó a **1055 × 1491 (≈ 5:7)**, no en 9:16. Ver §2 y §3.
- F2 a **1122 × 1402 (4:5)**, F3 a **1024 × 1536 (2:3)** y F4 a **941 × 1672 (9:16)**: proporciones correctas, pero se amplían ×1,30–1,64 hasta el lienzo final (todos por debajo del mínimo del checklist §4).
- Todas las hojas de sprites son de **1024 × 1536** → cuadros de **512 × 768**.

## 2. Registro de procesamiento

Todo con `python tools/ismv_prep.py` y los comandos de la tabla de entrega. Hojas de QA en `art-inbox/hist-011/<ID>/_qa/`; videos de revisión en `art-inbox/hist-011/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| F1 | `layers F1 … --size 1260x2240 --depths 0.6,1.3` → **se repitió con `--size 1584x2240`** | `backgrounds/hist-011-avaro/` | Con 1260 × 2240 el recorte al centro dejaba **la vela en el borde derecho** (fuera de cuadro con el push-in). Se reprocesó conservando todo el ancho: **1584 × 2240**, 2 capas. `l0` sin registrar (se usó sin mover); diferencia apiladas vs referencia 0,018 |
| F2 | `layers F2 … --size 1840x2300 --depths 0.1,0.3,1 --pan 600` | `backgrounds/hist-011-mizpa/` | 3 capas. `l0` y `l1` sin registrar (se usaron sin mover); diferencia 0,030 |
| F3 | `layers F3 … --size 1500x2250 --depths 0.3,1` | `backgrounds/hist-011-campo-piedra/` | 2 capas. `l0` y `l1` sin registrar; diferencia 0,054 (la referencia tiene la piedra y las capas no: es lo pedido) |
| F4 | `layers F4 … --size 1224x2176 --depths 0.4,1` | `backgrounds/hist-011-mesa-hoy/` | 2 capas. `l0` sin registrar; diferencia 0,019 |
| AV | `key AV/base.png` | `characters/hist-011/avaro/base.png` | 1024 × 1536 con alfa. Trae un escritorio dibujado abajo (solo diseño; en pantalla va la hoja) |
| SAM | `key SAM/base.png` | `characters/hist-011/samuel/base.png` | 1024 × 1536 con alfa |
| PUEC | `key PUEC/base.png` | `characters/hist-011/pueblo-cerca/base.png` | 1024 × 1536 con alfa |
| PUEL | `key PUEL/multitud.png` | `characters/hist-011/pueblo-lejos/multitud.png` | 1254 × 1254 con alfa |
| PIE, LLAMA, FIL | `key PROPS/piedra.png llama.png filisteos.png` | `props/hist-011/` | 1024 × 1536 (piedra, llama) y 1254 × 1254 (filisteos), con alfa |
| AV-S1 | `sprites … --grid 2x2 --names cuenta,mira,levanta,parpadeo` | `characters/hist-011/avaro/s1/` | 4 cuadros de 512 × 768, bien registrados (< 5 px). `mira` y `parpadeo` 1 %; `levanta` 22 % |
| AV v2 / AV-S1 v2 | `key art-inbox/hist-011/AV/base-v2.png` y `sprites art-inbox/hist-011/AV/sprite-s1-v2b.png … --grid 2x2 --names cuenta,mira,levanta,parpadeo` | `characters/hist-011/avaro-v2/base-v2.png` y `characters/hist-011/avaro-v2/s1/s1-*.png` | Aprobados por la persona (2026-11-28). Base 1024 × 1536 con alfa; cuatro cuadros de 512 × 768. Registro: mira 0,8 %, levanta 18,8 %, parpadeo 1,0 %; QA `AV/_qa-v2/s1-qa.png`. Los cuadros son pequeños para pantalla completa (el generador no entregó resolución ×2); confirmar nitidez en el animatic. |
| SAM-S1 | `sprites … --names ora,alza,clama,parpadeo` | `characters/hist-011/samuel/s1/` | 4 cuadros. `alza` 55 % y `clama` 67 %, **registro fallido** en los tres (se usaron sin alinear) |
| SAM-S2 | `sprites … --names empuja,endereza,apoya,cielo` | `characters/hist-011/samuel/s2/` | 4 cuadros. `endereza` 52 %, `apoya` 49 %, `cielo` 27 %; registro fino (< 10 px) |
| PUEC-S1 | `sprites … --names cabizbajos,levantan,miedo,asombro` | `characters/hist-011/pueblo-cerca/s1/` | 4 cuadros, bien registrados. `levantan` 30 %, `miedo` 46 %, `asombro` 23 % |
| MAN-S1 | `sprites … --names sostiene,toca,desliza,suelta --mode green` + `key --mode magenta` | `props/hist-011/manos-celular/` | 4 cuadros, registro fino (cambios 7–28 %). Pantalla recortada: ver abajo |
| MAN-S2 | `sprites … --names trae,apoya,suelta,piedra` | `props/hist-011/mano-piedra/` | 4 cuadros. Cambios 31–57 % y registro fallido (esperado: la mano se mueve). La piedra queda en el mismo punto en `apoya`, `suelta` y `piedra` |

**Pantalla magenta de MAN-S1.** `key --mode magenta` sobre los cuadros ya recortados **no respeta el alfa que traen**: recorta el magenta pero vuelve opaco el fondo (sale negro). Se resolvió sin arte nuevo combinando los dos alfas (el mínimo de «verde recortado» y «magenta recortado») con un script de una línea de numpy. Resultado: pantalla hueca, borde del marco limpio y sin restos rosados (0 píxeles); la sombra del pulgar sobre la pantalla queda semitransparente, que sobre la galería se ve como sombra. Los cuadros con solo el verde recortado están en `art-inbox/hist-011/MANOS/_solo-verde/`.

Cada set deja su `*.set.json` (ancla, cajas y registro) y cada fondo su `*.layers.json`.

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-011/AV/_qa/s1-qa.png`, `SAM/_qa/s1-qa.png`, `SAM/_qa/s2-qa.png`, `PUEC/_qa/s1-qa.png`, `MANOS/_qa/manos-celular-qa.png`, `MANOS/_qa/mano-piedra-qa.png` y `F1…F4/_qa/hist-011-*-qa.png` (con su `*-parallax.mp4`).

**Videos de cada gesto** (12 fps, con respiración), en `art-inbox/hist-011/_previews/`:
`av-s1-levanta.mp4`, `sam-s1-clama.mp4`, `sam-s2-piedra.mp4`, `puec-s1-reacciones.mp4`, `man-s1-pasa-fotos.mp4`, `man-s2-deja-piedra.mp4`.

### Avisos generales

- **Resolución de las hojas (todas).** Cuadros de 512 × 768, muy por debajo de ~1100 px de alto. Samuel y el avaro a medio cuerpo ocupan ~1100–1300 px en el Reel: se amplían ×2,1–2,5 y se verán blandos. **Sirve para el animatic.** Para el video final: ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando.
- **Resolución de los fondos.** Ampliados ×1,30–1,64. F2 (×1,64) es el más blando y es el que más pantalla ocupa (tres planos). Para el final: ampliar ×2 los cuatro `full`/capas y reprocesar.
- **Registro de capas.** En los cuatro fondos la herramienta no pudo registrar `l0` (y `l1` en F2 y F3) contra `full` y las usó sin mover. Las diferencias «apiladas vs referencia» son bajas (0,018–0,054) y las hojas de QA muestran las capas encajadas: no hay saltos visibles.
- **Prueba de parallax.** F1, F2 y F3 sin magenta en ningún cuadro. **F4** muestra una franja magenta de ~60 px en el borde izquierdo al inicio de la prueba: es el recorrido de prueba, mayor que la deriva prevista (~40 px). Con el push-in de E8 no aparece.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **AV** avaro (base y S1) | Diseño original, sin gorro de dormir, bata, sombrero de copa, cadenas ni fantasmas. **Pero se acerca al arquetipo de cine:** calvo en la coronilla con mechones canosos y lacios, nariz larga afilada, mentón puntiagudo y ceño fruncido; recuerda sobre todo al Scrooge animado de 2009 (Disney) y a las versiones clásicas. No copia ninguna, pero se lee como «un Scrooge de película» | Usar en el animatic: sale ~5 s, a la luz de una vela y en penumbra. Si para el final se quiere alejar más, regenerar AV y AV-S1 con cambios concretos: pelo canoso **recogido en coleta corta** o gorro de lana sencillo, **anteojos redondos de alambre**, cara menos ganchuda (nariz recta, mentón redondo) |
| **AV-S1** levanta la vista | `cuenta` → `mira` solo cambian los ojos (1 %), fino. `levanta` (22 %) sube la cabeza y mira a cámara, bien registrado. Las monedas no se mueven en ningún cuadro | Aprobar. El cambio de `cuenta` a `mira` es sutil: se acompaña con el push-in |
| **SAM-S1** ora y clama | `ora` tiene los ojos entreabiertos (se pidió cerrados), sereno. `alza` y `clama` son figuras redibujadas (55–67 %) y no se pudieron registrar: en `clama` el cuerpo se ve un poco más ancho. `parpadeo` cierra los ojos, bien | Aceptar: el gesto es grande y el cambio cae en el oscurecimiento del cielo (E5). Si en el animatic salta, poner `alza` 6 cuadros y no menos |
| **SAM-S2** Samuel y la piedra | La piedra se parece a PIE (misma caliza con vetas ocre). En `empuja` la piedra ya está casi derecha (se pidió ladeada). En `apoya` la piedra cambia un poco de contorno y Samuel se endereza del todo | Aceptar: `endereza` y `apoya` caen con la voz y respiración. Si el salto de la piedra molesta, fundido de 4 cuadros entre `endereza` y `apoya` |
| **PUEC-S1** el pueblo | Caras sencillas y legibles; tres reacciones claras (cabizbajos → levantan → miedo con la mano al pecho → asombro mirando arriba). En `miedo` miran hacia la izquierda, que es donde está el horizonte de F2 | Aprobar. Colocar el grupo a la derecha del plano para que la mirada de `miedo` cruce hacia el horizonte |
| **MAN-S1** pasa fotos | Mismas manos y mismo celular en los cuatro cuadros; solo se mueve el pulgar. Pantalla recortada limpia (§2) | Aprobar. La galería va detrás de las manos |
| **MAN-S2** deja la piedra | La piedra queda fija en el mismo punto en `apoya`, `suelta` y `piedra`. Entre `trae` y `apoya` la mano baja ~85 px, que es el gesto | Aprobar. `suelta` → `piedra` con fundido de 4 cuadros para que la mano no desaparezca de golpe |
| **F1** cuarto del avaro | Ver §2: llegó en ≈ 5:7. La vela está a la derecha (x ≈ 1407 de 1584) y las monedas a la izquierda. Detrás del escritorio hay sitio para el avaro, a la izquierda de la silla. `l1` trae la vela **apagada** (mecha oscura), como se pidió | Encuadrar con la ventana de 1080 corrida a la derecha (centro en x ≈ 990) para que entren el avaro y la vela; el push-in apunta al avaro, no al centro del lienzo |
| **LLAMA** | Gota de fuego limpia, sin halo | Aprobar. Se coloca sobre la mecha de F1 `l1` (≈ x 1407, base y ≈ 1388 en el lienzo de 1584 × 2240) |
| **F2** Mizpa | Cielo nublado con un rayo de luz, colinas y valle, altar de piedras a la derecha, matorrales. El horizonte despejado queda a la izquierda | Aprobar |
| **FIL** filisteos | Franja de polvo con puntas de lanza y estandartes lisos. Sin personas, caras, caballos ni combate | Aprobar |
| **PUEL** multitud | Quince personas con cara, de pie sobre la misma línea de suelo, sin armas | Aprobar |
| **F3** campo de la piedra | Atardecer con el sol a la izquierda; la piedra de la referencia coincide con PIE. `l0` redibujó un poco las colinas (normal: en pantalla no se ve la referencia) | Aprobar |
| **PIE** piedra | Caliza gris arena con vetas ocre, sin inscripciones | Aprobar |
| **F4** mesa de hoy | Celular sin marca con pantalla gris azulada lisa, taza y lamparita; ventana con pirotecnia y guirnalda. El celular está inclinado en diagonal: las esquinas de la pantalla, medidas sobre `l1` (1224 × 2176), son aprox. **arriba (565, 1455), derecha (720, 1473), abajo (553, 1760), izquierda (296, 1712)**. El hueco libre para la piedra queda a la derecha del celular (x ≈ 760–1100, y ≈ 1500–1750) | Aprobar. Las esquinas son aproximadas (borde con brillo): el plan las ajusta con la composición en perspectiva |

## 4. Decisiones para la persona

**Aprobado por la persona (2026-11-28, «Apruebo, rehacer avaro»):** las piezas pasan de `review` a `animatic` con las decisiones por defecto de esta sección. **Actualización (2026-11-28):** la persona aprobó AV v2 y AV-S1 v2. Estos derivados versionados reemplazan el diseño v1 del avaro en el animatic; las piezas anteriores se conservan en el repo. Registro de procesamiento y QA en §2.

Mis elecciones por defecto (si la persona responde «Apruebo, sigue», se aplican así):

1. **El avaro (AV):** usar la base y hoja v2 aprobadas (`base-v2.png`, `s1-v2b-*.png`); su silueta de hombros anchos, barba, anteojos y gorro se separa del arquetipo de Scrooge. Los derivados están en `public/assets/characters/hist-011/avaro/` y `avaro/s1/`.
2. **F1:** se queda el reproceso a **1584 × 2240** con el encuadre corrido a la derecha, en lugar del 1260 × 2240 de la tabla (que dejaba la vela fuera).
3. **CANT (agua derramada, prioridad B):** en el animatic va un **placeholder visible** de 24 cuadros (E3b). Alternativa: quitar el inserto y quedarse en el grupo que levanta el rostro.
4. **Relámpago:** **un solo destello** blanco en «tronó» (E5). La salida de E5 a E6 no es otro destello: es un **barrido de luz cálida** suave, para no repetir flashes. Alternativa: el destello blanco de transición del desglose original (serían dos destellos en 4 s).
5. **Música:** **M15** «autumn memory» (nostalgia, piano y cuerdas). Alternativa: **M06** (piano de esperanza, hecha con IA, se declara). Si HIST-009 y HIST-010 también usan M15, M06 da variedad a tres Ecos seguidos.
6. **Duración:** 45,5 s con sting. Está apenas por encima de la guía de 30–45 s y por debajo de ~50 s: **no se recorta**. Si se quiere bajar de 45 s, apretar pausas (no texto): L02→L03 de 20 a 14 cuadros, L09→L10 de 24 a 16 y L12→L13 de 24 a 16 (−0,7 s, queda en 44,8 s). El recorte de L04 («Y viene de la Biblia.», −1,5 s) ya está aprobado en el guion, pero no hace falta.
7. **MAN-S1:** se queda el recorte doble combinando alfas (§2), sin máscara en Remotion.

## 5. Cambios en la herramienta

Ninguno. **Limitación encontrada:** `key` ignora el alfa de una imagen que ya lo trae (el segundo recorte de MAN-S1 volvía opaco el fondo). Se resolvió fuera de la herramienta (§2). Propuesta para más adelante: que `key` combine su máscara con el alfa existente.

## 6. Voz medida

Los 14 audios (Fish, voz **Joss**, generados el 2026-11-27) ya tenían su `.words.json` (14 de 14); no se volvió a correr `voz`. **Las 14 transcripciones dicen la frase de su línea.** Los errores de la transcripción automática («20» por «veinte», «Ayudo» sin tilde, «Piedra de Ayuda» con mayúsculas, «Ebenezer» junto en L11) no importan: el texto de pantalla sale del guion aprobado («Eben-ezer», «ayudó»).

| Audio | Duración | Habla | Pausa interna | Plano |
|---|---|---|---|---|
| L01 gancho | 2,98 s | 0–2,82 s | — | E1 |
| L02 guiño | 1,88 s | 0–1,62 s | — | E1 |
| L03 significado | 2,53 s | 0–2,32 s | — | E2 |
| L04 Biblia | 1,31 s | 0–1,08 s | — | E2 |
| L05 lamento | 3,92 s | 0–3,56 s | 0,26 s tras «lamentándose,» | E3a |
| L06 vuelven | 2,14 s | 0–1,72 s | — | E3b–E3c |
| L07 filisteos | 3,63 s | 0–3,24 s | 0,54 s tras «entonces,» | E4a |
| L08 miedo | 1,31 s | 0–1,00 s | — | E4b |
| L09 trueno | 3,63 s | 0–3,36 s | la del «…» entre «Dios» y «y» (~0,4 s; la transcripción estira la «y») | E5a–E5b |
| L10 vencido | 1,46 s | 0–1,14 s | — | E5c |
| L11 piedra | 5,12 s | 0–4,98 s | 0,40 s tras «piedra,» y 0,48 s tras «Eben-ezer,» | E6 |
| L12 cita 1 S 7:12 | 1,54 s | 0–1,34 s | — | E6 |
| L13 presente | 3,19 s | 0–2,90 s | ~0,4 s tras «acaba,» | E7 |
| L14 remate | 4,44 s | 0–4,02 s | 0,42 s tras «nuevo,» | E8 |

**35,1 s de habla** (39,1 s con las colas de silencio). Con las pausas entre audios la voz termina en el cuadro 1320 (44,0 s) y el Reel dura **45,5 s (1365 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`11-ebenezer-voz.md`](11-ebenezer-voz.md)).

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en múltiplos de 2–3 cuadros (12 fps en doses), con respiración entre cambios. Nadie mueve la boca.
- Cámara: `z` es el zoom sobre la placa del fondo; `x`/`y` el desplazamiento en px del lienzo. Los fondos tienen capas: parallax con las `p` de la tabla de entrega.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Subtítulos sin tapar caras, arriba o abajo según el plano (se indica en cada uno).
- **Cita:** «Hasta aquí nos ayudó Jehová» va entre «», con estilo de cita y la referencia «1 S 7:12», distinta de los subtítulos de la narración. Es el fragmento final del versículo.
- **Vocabulario en pantalla:** los subtítulos son el guion aprobado; ninguno nombra muerte, matar ni heridas.
- **Efectos de luz** (relámpago, oscurecimiento del cielo, resplandor de la vela, barrido de luz, sombra de la piedra): deterministas en Remotion, en función del cuadro; un solo destello en todo el video.

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra.

| Audio | Entra | Última palabra | Corta en | Palabras clave (cuadro) |
|---|---|---|---|---|
| L01 | 0 | 85 | 91 | «llamaba» 52 · «Ebenezer» 65 |
| L02 | 99 | 148 | 154 | «significaba» 129 |
| L03 | 174 | 244 | 250 | «Ebenezer» 174 · «piedra» 210 · «ayuda» 232 |
| L04 | 256 | 288 | 294 | «viene» 263 · «Biblia» 276 |
| L05 | 306 | 413 | 419 | «veinte» 332 · «lamentándose» 356 · «lejos» 389 |
| L06 | 429 | 481 | 487 | «volvieron» 442 · «corazón» 472 |
| L07 | 501 | 598 | 604 | «entonces» 515 · «filisteos» 549 · «subieron» 568 |
| L08 | 612 | 642 | 648 | «pueblo» 620 · «miedo» 634 |
| L09 | 660 | 761 | 767 | «clamó» 670 · «Dios» 710 · **«tronó» 718** · «estruendo» 745 |
| L10 | 791 | 825 | 831 | «enemigo» 796 · «vencido» 813 |
| L11 | 851 | 1000 | 1006 | «tomó» 877 · «piedra» 894 · «llamó» 928 · «Eben-ezer» 942 · «dijo» 982 |
| L12 | 1016 | 1056 | 1062 | «Hasta» 1016 · «Jehová» 1045 |
| L13 | 1086 | 1173 | 1179 | «acaba» 1102 · «fácil» 1129 · «mal» 1168 |
| L14 | 1193 | 1314 | 1320 | «nuevo» 1235 · «mira» 1256 · «trajo» 1298 · «Dios» 1308 |

### Planos

**E1 · gancho · 0–163** · L01, L02
- **Fondo y personaje:** F1 (`hist-011-avaro-l0`, p 0,6; `-l1` escritorio, p 1,3), lienzo 1584 × 2240. Ventana de 1080 centrada en x ≈ 990 (corrida a la derecha), para que entren el avaro y la vela. `avaro/s1` sentado detrás del escritorio, centrado en x ≈ 990, con la cintura tapada por `l1` (borde superior del escritorio en y ≈ 1363). `props/hist-011/llama.png` sobre la mecha (≈ x 1407, base y ≈ 1388), con resplandor cálido en Remotion y un parpadeo suave determinista (escala ±3 %).
- **Sprite:** `cuenta` 0 · `mira` 52 («llamaba») · `levanta` 64 («Ebenezer») · `parpadeo` 112–114 · `levanta` hasta 163.
- **Cámara:** push-in lento `z` 1,00 → 1,12 hacia la cara del avaro (0–150), con deriva `x` +30 y `y` −20.
- **Textos:** título **«¿Ebenezer?»** 0–90, arriba (y ≈ 300–420), sobre la pared. Subtítulos abajo, sobre el escritorio (la cara queda en el tercio medio).
- **Sonido:** reloj de péndulo `s24-reloj-pendulo-tictac-337031.mp3` bajo, 0–150; monedas `s16-monedas-som-de-moedas-226160.mp3`, un tintineo corto en 4 y otro en 40 (antes de que deje de contar). Sin música.
- **La vela se apaga · 146–163:** la llama se encoge y se apaga 146–152 (después de «significaba»); el resplandor baja con ella; el cuadro queda casi negro en 156. El reloj se corta en 152. El soplo de vela falta (§8): el silencio súbito hace de acento.
- **Salida:** **cambio de luz motivado** (casi negro 156–163) → E2.

**E2 · puente · 164–300** · L03, L04
- **Fondo y prop:** F3 (`hist-011-campo-piedra-l0`, p 0,3; `-l1`, p 1,0). `props/hist-011/piedra.png` de pie en el centro, un poco por debajo de la mitad, con sombra de contacto larga hacia la derecha (Remotion).
- **Luz:** empieza a oscuras; una luz cálida barre desde la izquierda (lado del sol) y **revela la piedra** 164–200.
- **Cámara:** push-in lento `z` 1,00 → 1,08 hacia la piedra.
- **Textos:** **«Eben-ezer = piedra de ayuda»** 210–252 («piedra»), arriba; **«1 Samuel 7»** 263–300 («viene»), arriba. Subtítulos abajo, sobre la hierba.
- **Sonido:** viento `s06-viento-ambiente-159611.mp3` muy bajo desde 164. **Música:** M15 entra grave y baja en 174 («Ebenezer»).
- **Salida:** corte en 301.

**E3a · conflicto, Mizpa · 301–440** · L05
- **Fondo y personajes:** F2 (`hist-011-mizpa-l0` cielo, p 0,1; `-l1`, p 0,3; `-l2`, p 1,0). `pueblo-lejos/multitud` detrás (p 0,7). `samuel/s1` en el centro, plano medio. `pueblo-cerca/s1-cabizbajos` en primer término a la derecha (p 1,3), cortado por el borde inferior.
- **Sprite Samuel:** `ora` sostenido con respiración.
- **Cámara:** push-in suave `z` 1,00 → 1,06; en 356 («lamentándose») deriva `y` +40 hacia el grupo; en 389 («lejos») ráfaga de viento.
- **Textos:** subtítulos arriba (cielo); las caras están en el tercio medio e inferior.
- **Sonido:** viento `s06-viento-ambiente` sigue; `s06-viento-rafagas-45272.mp3` corto en 389; murmullo bajo `s08-multitud-preocupada-90368.mp3` muy bajo. M15 baja.
- **Salida:** corte en 441.

**E3b · inserto, el agua · 441–464** · L06 («volvieron a él»)
- **Placeholder visible** «CANT · agua derramada (1 S 7:6) · pendiente B», a pantalla completa sobre un fondo neutro. Cuando llegue CANT: `recto` 441 · `inclina` 447 · `chorro` 453 · `gotas` 461.
- **Salida:** corte por acción en 465 (el agua cae → los rostros se levantan).

**E3c · levantan el rostro · 465–500** · L06 (resto)
- **Personajes:** F2 detrás; `pueblo-cerca/s1` en primer plano.
- **Sprite:** `cabizbajos` 465 · `levantan` 470 (antes de «corazón», 472), hasta 500.
- **Cámara:** push-in leve `z` 1,00 → 1,04.
- **Textos:** subtítulos arriba.
- **Salida:** **movimiento continuo** en el mismo espacio → E4.

**E4a · llega el enemigo · 501–604** · L07
- **Fondo y prop:** F2. `props/hist-011/filisteos.png` sobre la línea del horizonte de la izquierda (p 0,3).
- **Cámara:** paneo `x` −600 hacia el horizonte (501–560, con «Pero justo entonces»); quieta después.
- **Prop:** los filisteos aparecen con el paneo; desde 549 («filisteos») avanzan muy poco: escala 1,00 → 1,04 y `y` +6 px hasta 604.
- **Textos:** subtítulos abajo (no hay caras en este plano).
- **Sonido:** tambores lejanos `s25-tambores-guerra-103870.mp3` entran en 546, bajos y filtrados, y crecen un poco hasta 660. Viento sigue.
- **Salida:** corte en 605.

**E4b · miedo · 605–659** · L08
- **Personajes:** `pueblo-cerca/s1`, primer plano, a la derecha del cuadro; F2 desenfocada detrás.
- **Sprite:** `levantan` 605 · `miedo` 626 («tuvo», antes de «miedo» 634), hasta 659.
- **Cámara:** push-in rápido corto hacia la mujer del centro `z` 1,00 → 1,10 (626–640).
- **Textos:** subtítulos arriba.
- **Salida:** corte por mirada en 660 (el miedo hacia el horizonte → Samuel que alza la vista).

**E5a · Samuel clama · 660–729** · L09 hasta «tronó»
- **Fondo y personaje:** F2 `l0` (cielo) y `l1`; `samuel/s1`, plano medio desde abajo.
- **Sprite:** `ora` 660 · `alza` 670 («clamó») · `clama` 678 · `parpadeo` 700–702 · `clama` hasta 729.
- **Cielo:** se oscurece por gradación 670–716 (brillo al 55 %, menos saturación).
- **Relámpago · 718 («tronó»):** **un solo destello** blanco: sube a 85 % en 2 cuadros y baja en 10 (718–730). Sacudida mínima ±6 px que se apaga (718–726). Nada de destellos repetidos.
- **Textos:** subtítulos abajo, sobre la túnica (la cara está arriba).
- **Sonido:** `s11-trueno-fuerte-521194.mp3` con el ataque en 718 (entra en 716). Opcional, muy bajo, `s27-explosion-3-386885.mp3` como refuerzo grave en 718. Los **tambores se cortan en 718**. **Música en silencio desde 718.**
- **Salida:** corte dentro del destello, en 730.

**E5b · asombro · 730–775** · L09 («con gran estruendo»)
- **Personajes:** `pueblo-cerca/s1-asombro`, primer plano, con el cielo oscuro detrás.
- **Cámara:** quieta, con respiración.
- **Textos:** subtítulos arriba.
- **Sonido:** cola del trueno.
- **Salida:** corte en 776.

**E5c · el enemigo vencido · 776–850** · L10
- **Fondo y prop:** F2, plano general corto del horizonte; `filisteos.png` en su sitio.
- **Prop:** el polvo **se dispersa**: opacidad 1 → 0 y desenfoque 0 → 12 px (791–830, con «El enemigo fue vencido»).
- **Cielo:** recupera la luz poco a poco (791–845).
- **Textos:** subtítulos abajo.
- **Sonido:** **silencio** salvo el viento bajo. Sin música.
- **Salida:** **barrido de luz cálida** 840–850 (no es otro destello): abre el atardecer de E6 y cubre el paso de S1 a S2.

**E6 · revelación · 851–1085** · L11, L12
- **Fondo y personajes:** F3 (`l0`, p 0,3; `l1`, p 1,0) con gradación de atardecer. `pueblo-lejos/multitud` pequeña al fondo a la izquierda (p 0,7, gradación cálida). `samuel/s2` centrado, con el corte de la cadera en el borde inferior del cuadro (la piedra va dentro de la hoja; `l1` no tiene piedra).
- **Sprite:** `empuja` 851 · `endereza` 894 («piedra») · `apoya` 928 («llamó») · `cielo` 1012 (antes de «Hasta», 1016), hasta 1085.
- **Cámara:** push-in lento `z` 1,00 → 1,10 (851–1085) con paneo corto `x` −150 → +150 (851–1000).
- **Textos:** **«Hasta aquí nos ayudó Jehová»** · **1 S 7:12**, con estilo de cita, 1016–1080, en el tercio medio-bajo (y ≈ 1100–1250), sobre la túnica: no tapa la cara. Subtítulos de L11 abajo.
- **Sonido:** `s12-golpe-corto-suave-44138.mp3` bajo en 894 (la piedra queda derecha). Viento suave.
- **Música:** M15 vuelve muy suave en 870 y **abre en 1016** («Hasta»).
- **Salida:** **disolvencia corta** 1076–1085 (10 cuadros), sin rostros superpuestos (el cielo de F3 sobre la ventana de F4).

**E7 · puente al presente · 1086–1186** · L13
- **Fondo y prop:** `hist-011-mesa-hoy-l0` desenfocada detrás. `props/hist-011/manos-celular` centrado. La galería (Remotion, sin marca ni interfaz de ninguna app) va **detrás** de las manos, en el hueco de la pantalla; en el animatic, rectángulos de color con la etiqueta «foto» (FOTOS es B).
- **Sprite:** `sostiene` 1086 · `toca` 1100 · `desliza` 1104 · `suelta` 1108 (la galería pasa una foto, 1102–1112) · `sostiene` 1126 · `toca` 1156 · `desliza` 1160 · `suelta` 1164 (pasa otra, cerca de «mal», 1168), hasta 1186.
- **Cámara:** fija con deriva mínima.
- **Textos:** subtítulos arriba (no hay caras).
- **Sonido:** `s13-toque.wav` en 1100 y 1156; `s26-pirotecnia-207366.mp3` lejana y baja desde 1086. M15 baja.
- **Salida:** corte por acción en 1187 (el pulgar suelta → la mano trae la piedra).

**E8 · remate · 1187–1334** · L14
- **Fondo y prop:** F4 (`l0`, p 0,4; `l1`, p 1,0). La galería se compone sobre la pantalla del celular con perspectiva (esquinas en §3). `props/hist-011/mano-piedra` con la piedra cayendo en el hueco a la derecha del celular (≈ x 880, y 1700).
- **Sprite:** `trae` 1187 · `apoya` 1207 («pedirle») · `suelta` 1219 («algo») · fundido de 4 cuadros a `piedra` 1229–1233 · `piedra` hasta 1334. En 1290 («trajo») la galería del celular pasa sola una foto.
- **Cámara:** push-in lento `z` 1,00 → 1,08 (1187–1330).
- **Texto:** frase remate **«Antes de pedirle algo al año nuevo, mira hasta dónde te trajo Dios.»** 1193–1334, en la parte alta (sobre la ventana), sin subtítulo aparte.
- **Sonido:** `s28-piedra-sobre-madera-82327.mp3` recortado (~0,4 s) y bajo en 1207. Pirotecnia lejana muy baja. M15 resuelve hacia 1320.
- **Cierre · 1335–1364:** sting de ~1 s (`public/assets/audio/sfx/ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre el plano, sin fundido a negro. **Bucle:** el brillo del celular se vuelve la llama de la vela de E1.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto, un cambio de luz o un movimiento de cámara. El hueco mayor es E3a 389–441 (1,7 s). La única excepción buscada es E8 1233–1335 (3,4 s, con el paso de foto en 1290 en medio): la frase remate se lee con calma antes del sting.

## 8. Pendientes y riesgos

- **Revisión de artes procesados:** las piezas aprobadas para el animatic siguen en `review` hasta revisar las hojas de QA y los videos de §3. AV v2 y AV-S1 v2 ya están aprobados para el animatic; la hoja de QA v2 está en `AV/_qa-v2/s1-qa.png`.
- **Avaro:** la v2 aprobada reduce el parecido con el arquetipo de cine; verificar el nuevo diseño en el animatic.
- **Video final:** ampliar ×2 las seis hojas y los cuatro fondos y procesar de nuevo; pedir CANT y FOTOS (B) y la portada (C).
- **Efectos que faltan (opcionales):** soplo de vela y chisporroteo de vela. El Eco funciona sin ellos.
- **Efectos sin escuchar:** se clasificaron por título (`docs/youtube/MUSICA.md` §10–§11). No usar `s06-viento-vento-na-vela-426551.mp3` (es IA y viento en la vela de un barco). `s27-explosion-3` solo como refuerzo grave, muy bajo: no debe sonar a explosión.
- **Voz:** completar en [`11-ebenezer-voz.md`](11-ebenezer-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Pantalla del celular en F4:** las esquinas son aproximadas; se ajustan en el plan.
- **Herramienta:** `key` no respeta un alfa previo (§5).

**Avaro v3 (2026-11-28):** la persona eligió el v3, basado en el libro de Dickens. Procesado con `key` y `sprites` en `public/assets/characters/hist-011/avaro-v3/`; la hoja `art-inbox/hist-011/AV/_qa/s1-qa.png` es la del v3 (la del v2 está en `s1-v2b-qa.png`).
