# HIST-008 · Preproducción

**Historia:** [`08-zaqueo.md`](08-zaqueo.md) · **Checklist:** [`08-zaqueo-recursos.md`](08-zaqueo-recursos.md) · **Prompts:** [`08-zaqueo-prompts.md`](08-zaqueo-prompts.md) · **Voz:** [`08-zaqueo-voz.md`](08-zaqueo-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-27):** las 18 imágenes de prioridad A y los 14 audios están procesados. La voz está medida (§6) y la hoja de animación armada (§7): el Reel dura **46,0 s (1380 cuadros)**, con la frase remate y el sting. Las piezas quedan en `review`: falta que la persona vea las hojas de QA y los videos de §3 y decida lo de §4. No hay nada en `final`.

---

## 1. Inventario

Bandeja `art-inbox/hist-008/` cruzada con la tabla de entrega de [`08-zaqueo-prompts.md`](08-zaqueo-prompts.md). La persona aprobó el lote A el 2026-11-26 (log en `art-inbox/hist-008/_artes-log.md`).

| Recibido | Detalle |
|---|---|
| Escenarios (solo `full.png`) | FN, FJ, FS, FP, FC |
| Bases | ZQ (base y espalda), JE, MUL (base y espalda), PAR |
| Hojas de sprites | ZQ-S1, ZQ-S2, ZQ-S3, ZQ-S4, JE-S1, MUL-S1 |
| Prop | MANO (`PROPS/mano-plato.png`) |
| **Falta (prioridad B, no se pidió aún)** | Capas `l0`/`l1` de los cinco fondos y la hoja PAR-S1 |
| **Falta (prioridad C)** | COVER (portada guía) |

**Sobran (variantes que no se procesan):**
- `MUL/base-v2.png`: mismo grupo, con el **hombre joven con la boca cerrada** (en `base.png` la tiene algo abierta). Se procesó `base.png`, como dice la tabla. Decisión en §4.
- `MUL/espalda-v2.png`: segundo intento de la gente de espaldas; **sin hueco** en el centro. No mejora a `espalda.png`.
- `PROPS/mano-plato-v2.png` y `-v3.png`: reintentos. Se usa `mano-plato.png`.

`audit`: todas las piezas de personaje y el prop tienen croma verde liso recortable. Los fondos son opacos. FP sale como «fondo neutro» en el audit (su borde es tierra pareja), pero se procesa como escena opaca y no se recorta.

**Tamaños:** FN, FS, FP y FC llegaron a **941 × 1672** (9:16) y FJ a **1024 × 1536** (2:3). Las proporciones coinciden con lo pedido, pero todos quedan por debajo del mínimo calculado en el checklist (§4): se amplían ×1,53 (FJ ×1,56) hasta el lienzo final.

## 2. Registro de procesamiento

Todo con `python tools/ismv_prep.py` y los comandos exactos de la tabla de entrega. Hojas de QA en `art-inbox/hist-008/<ID>/_qa/`; videos de revisión en `art-inbox/hist-008/_previews/`.

| ID | Comando | Salida en `public/assets/` | Resultado |
|---|---|---|---|
| FN | `layers FN … --size 1440x2560 --depths 0.5,1` | `backgrounds/hist-008-mesa-navidad/` | Sin capas: queda `hist-008-mesa-navidad-full-reference.png` como placa fija |
| FJ | `layers FJ … --size 1600x2400 --depths 0.3,1` | `backgrounds/hist-008-calle-jerico/` | Placa fija `…-full-reference.png` |
| FS | `layers FS … --size 1440x2560 --depths 0.3,1` | `backgrounds/hist-008-sicomoro/` | Placa fija `…-full-reference.png` |
| FP | `layers FP … --size 1440x2560 --depths 1,1.3` | `backgrounds/hist-008-desde-el-arbol/` | Placa fija `…-full-reference.png` |
| FC | `layers FC … --size 1440x2560 --depths 0.4,1` | `backgrounds/hist-008-casa-zaqueo/` | Placa fija `…-full-reference.png` |
| ZQ | `key ZQ/base.png` | `characters/hist-008/zaqueo/base.png` | 1024 × 1536 con alfa |
| ZQE | `key ZQ/espalda.png` | `characters/hist-008/zaqueo/espalda.png` | 1024 × 1536 con alfa |
| JE | `key JE/base.png` | `characters/hist-008/jesus/base.png` | 1024 × 1536 con alfa (solo diseño; en pantalla va la hoja) |
| MUL | `key MUL/base.png` | `characters/hist-008/multitud/base.png` | 1254 × 1254 con alfa |
| MULE | `key MUL/espalda.png` | `characters/hist-008/multitud/espalda.png` | 1254 × 1254 con alfa. Hueco estrecho: ver §3 |
| PAR | `key PAR/base.png` | `characters/hist-008/jesus-zaqueo/base.png` | 1024 × 1536 con alfa |
| ZQ-S1 | `sprites … --grid 2x2 --names ansioso,parpadeo,empina,frustrado` | `characters/hist-008/zaqueo/s1/` | 4 cuadros de 512 × 768. `empina` 78 % y registro fallido; `frustrado` 63 % |
| ZQ-S2 | `sprites … --grid 2x2 --names cuelga,rodilla,impulsa,sentado` | `characters/hist-008/zaqueo/s2/` | 4 cuadros de 512 × 768. Los tres cambios > 30 % y registro fallido |
| ZQ-S3 | `sprites … --grid 2x2 --names mira,sorpresa,yo,alegria` | `characters/hist-008/zaqueo/s3/` | 4 cuadros de 512 × 768. `yo` 40 %; `alegria` 78 % y registro fallido |
| ZQ-S4 | `sprites … --grid 2x2 --names pecho,parpadeo,abre,da` | `characters/hist-008/zaqueo/s4/` | 4 cuadros de 512 × 768, bien registrados (< 1 px) |
| JE-S1 | `sprites … --grid 3x2 --names camina,levanta,mira,parpadeo,llama,sostiene` | `characters/hist-008/jesus/s1/` | 6 cuadros de 418 × 627. `llama` 56 % (la figura sube 24 px y crece 1 %); `sostiene` 59 % |
| MUL-S1 | `sprites … --grid 2x2 --names reojo,cuchichean,senalan,niegan` | `characters/hist-008/multitud/s1/` | 4 cuadros de 627 × 627. Los tres cambios 72–84 % y registro fallido |
| MANO | `sprites … --grid 2x2 --names entra,baja,apoya,plato` | `props/hist-008/mano-plato/` | 4 cuadros de 512 × 768. Registro fallido en los tres (esperado: la mano se mueve) |

Cada set deja su `*.set.json` (ancla, cajas y registro) y cada fondo su `*.layers.json`.

## 3. QA: qué revisar antes de aprobar

**Hojas de QA:** `art-inbox/hist-008/ZQ/_qa/s1-qa.png` … `s4-qa.png`, `JE/_qa/s1-qa.png`, `MUL/_qa/s1-qa.png`, `PROPS/_qa/mano-plato-qa.png` y `<fondo>/_qa/hist-008-*-qa.png`.

**Videos de cada gesto** (12 fps, con respiración), en `art-inbox/hist-008/_previews/`:
`zq-s1-empina.mp4`, `zq-s2-trepa.mp4`, `zq-s3-sorpresa-alegria.mp4`, `zq-s4-da.mp4`, `je-s1-llama.mp4`, `mul-s1-murmuran.mp4`, `mano-plato.mp4`.

### Avisos generales

- **Resolución de las hojas (todas).** Los cuadros miden 512 × 768 (2 × 2), 418 × 627 (JE 3 × 2) y 627 × 627 (MUL): todos por debajo de ~1100 px de alto. Un medio cuerpo en el Reel ocupa ~1100–1300 px, así que se amplían ×1,7–2,6 y se verán blandos. **Sirve para el animatic.** Para el video final: ampliar ×2 cada hoja con un ampliador de IA y volver a correr el mismo comando.
- **Resolución de los fondos.** Ampliados ×1,53–1,56. Para el push-in de M9 (×1,25) el arte de FN llega a ~×1,9 sobre el original: blando pero aceptable en el animatic. Para el final: ampliar ×2 o pedir las capas B a mayor resolución.
- **Prueba de parallax.** Como no hay capas `l0`/`l1`, las pruebas `<fondo>/_qa/hist-008-*-parallax.mp4` salen **todas en magenta**: no es un hueco del arte, es que no hay capas que apilar. La «diferencia apiladas vs referencia» (0,24–0,48) se mide contra una pila vacía y no significa nada. En el animatic cada fondo es una placa fija con push-in, sin parallax.

### Por pieza

| Pieza | Observación | Propuesta |
|---|---|---|
| **ZQ-S1** se empina | `empina` (78 %): el generador dibujó la figura más grande y con la cabeza más alta (la barbilla arriba, que es el gesto). El corte de la cadera no queda a la misma altura que en los otros cuadros. `frustrado` (63 %) vuelve a la escala de `ansioso`, con el ceño fruncido | Aceptar: el salto se lee como «se estira». En la animación, `empina` entra con un empujón de cámara de 4 cuadros que disimula el cambio de escala. Si molesta, regenerar solo la hoja pidiendo «misma escala» |
| **ZQ-S2** trepa | **La rama cambia de altura dentro de la celda:** en `cuelga` y `rodilla` está arriba (filas 94–124), en `impulsa` y `sentado` baja a las filas 250–333. En `sentado` la cabeza toca el borde superior de la celda (bbox desde y = 17) | **Desplazar el sprite por cuadro** para que la rama quede quieta sobre la rama de FS: `impulsa` −179 px y `sentado` −190 px en Y (en coordenadas de la celda; ×escala en pantalla). Así la rama no salta y Zaqueo sube de verdad. La rama del sprite tapa la de FS; el plan las alinea |
| **ZQ-S3** sorpresa → alegría | `mira` → `sorpresa` fino (13 %). `yo` (40 %) mano al pecho, bien. `alegria` (78 %) es una figura más grande e inclinada hacia delante, como pide el prompt, pero redibujada | Aceptar: `alegria` se usa en P6b después de un corte, así que el salto no se ve. Dentro de P5b solo se usan `mira`, `sorpresa` y `yo` |
| **ZQ-S4** da | Registro fino; solo cambian la mano y la sonrisa | Aprobar |
| **JE-S1** Jesús desde arriba | Cara coherente con JE y PAR, sobria, sin halo, boca cerrada. `camina` → `levanta` → `mira` fluye. En `llama` la figura sube 24 px y se acerca un poco (se ve más cerca) | Aceptar: `llama` cae en P5c, después del contraplano de Zaqueo (P5b). El corte disimula el salto |
| **MUL-S1** murmuran | Cada cuadro está redibujado (72–84 %); la colocación de las cuatro personas se mantiene. En `reojo`, tres miran a la izquierda pero **la mujer del manto índigo mira a la derecha** | Aceptar para el animatic: los cambios caen al ritmo del murmullo y con paneo de cámara. En P3a, colocar a Zaqueo a la izquierda del grupo para que las miradas vayan hacia él |
| **MUL** base | El hombre joven tiene la boca algo abierta (la variante `base-v2.png` la tiene cerrada) | Decisión de §4. El grupo va recortado en primer término de P3b y la boca apenas se ve |
| **MULE** de espaldas | **El hueco del centro es estrecho:** entre la mujer del manto y el joven hay ~180 px a la altura de los hombros (x 528–710 de 1254), que se cierra a ~10 px más abajo (x 603–612) y desaparece de la cadera hacia abajo. Pedido: el ancho de una persona (~300 px). `espalda-v2` no tiene hueco | **Abrir el hueco en Remotion sin arte nuevo:** partir la imagen en x ≈ 608 en dos mitades (el viejo y la mujer / el joven y la mujer mayor) y separarlas ~200 px. Por debajo de la cadera el corte es recto, pero va fuera de cuadro. Así el hueco casa con el sitio vacío de la silla (match cut) |
| **ZQE** de espaldas | Mismo diseño que ZQ; se ve la nuca, el manto y un poco de la mejilla | Aprobar |
| **PAR** pareja | Jesús coherente con JE; Zaqueo emocionado, mano al pecho. **La mesa de PAR es redonda y alta**, distinta de la mesa baja de FC | En P8 encuadrar cerrado sobre PAR, con su mesa en el borde inferior y la mesa de FC fuera de cuadro (la lámpara de FC puede quedar a la izquierda) |
| **MANO** | El plato queda en la misma posición en `apoya` y `plato`. Al pasar a `plato` la mano desaparece de golpe | Pasar de `apoya` a `plato` con un fundido de 4 cuadros, no por corte |
| **FN** mesa | Silla vacía en primer término, centrada en el tercio inferior, y el hueco sin plato delante. Árbol a la derecha | Aprobar |
| **FJ** calle | Centro despejado del tercio medio hacia abajo | Aprobar |
| **FS** sicómoro | Rama horizontal a media altura, desde el tronco hasta el borde derecho; techos abajo | Aprobar. La rama de ZQ-S2 se alinea con esta |
| **FP** desde el árbol | Claro central iluminado; gente con cara en los bordes, mirando arriba; ramas enmarcan | Aprobar |
| **FC** casa | Arco con atardecer, cofre con monedas a la derecha, lámpara sobre la mesa baja a la izquierda | Aprobar |

## 4. Decisiones para la persona

**Aprobado por la persona (2026-11-27, «Apruebo, sigue»):** las piezas pasan de `review` a `animatic`, con estos arreglos:
- **MUL base:** se usa `base-v2.png` (boca cerrada). Se volvió a correr `key` y quedó en `characters/hist-008/multitud/base.png`; la anterior se guardó en `multitud/_anterior/base-boca-abierta.png`.
- **MULE:** el hueco se abre partiendo la imagen en Remotion (sin arte nuevo).
- **ZQ-S2:** la rama se fija desplazando cada cuadro en Y.
- **Duración:** 46 s, sin recortes.
- **Video final:** piezas B y hojas ampliadas quedan pendientes; el objetivo ahora es el animatic.

Texto original de la propuesta:

1. **MUL base:** se usa `base.png` (como la tabla), con el joven con la boca algo abierta. Alternativa: `base-v2.png`, con la boca cerrada. Es otra generación: las hojas MULE y MUL-S1 se hicieron con `base.png` adjunta, pero en P3b el grupo de frente va en otro plano, así que cambiarla no rompe continuidad. Basta con volver a correr `key` sobre `base-v2.png`.
2. **MULE:** se usa `espalda.png` y el hueco se abre partiendo la imagen en Remotion (§3). Alternativa: regenerarla pidiendo un hueco más ancho.
3. **ZQ-S2:** se compensa el salto de la rama desplazando cada cuadro (§3, §7 P4) en lugar de regenerar la hoja.
4. **Duración:** 46,0 s con sting. Está por encima de la guía de 30–45 s, pero por debajo de ~50 s. **No se aplican los recortes** de [`08-zaqueo-voz.md`](08-zaqueo-voz.md).

## 5. Cambios en la herramienta

Ninguno.

## 6. Voz medida

Los 14 audios (Fish, voz **Joss**, generados el 2026-11-26) se midieron con:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/08-zaqueo-*.mp3
```

Cada audio tiene su `.words.json` al lado (14 de 14). **Las 14 transcripciones dicen la frase de su línea.** Los errores de la transcripción automática («saqueo», «bajo» por «bajó», «Jerico» sin tilde) no están en el audio; el texto de pantalla sale del guion aprobado.

| Audio | Duración | Habla | Pausa interna | Plano |
|---|---|---|---|---|
| L01 gancho silla | 2,30 s | 0–2,06 s | — | M1 |
| L02 gancho invitar | 2,35 s | 0–2,14 s | — | M1 |
| L03 puente | 2,19 s | 0–2,04 s | — | P2 |
| L04 conflicto | 4,70 s | 0–4,30 s | la del «…» entre «rico» y «despreciado» (~1 s) | P3a |
| L05 multitud | 3,79 s | 0–3,50 s | — | P3b |
| L06 árbol | 1,93 s | 0–1,74 s | — | P4 |
| L07 llamada | 4,65 s | 0–4,36 s | 0,48 s tras «ahí,» | P5a |
| L08 cita Lc 19:5 | 4,52 s | 0–4,22 s | «Zaqueo,» con pausa breve | P5b–P5c |
| L09 murmuran | 1,28 s | 0–1,00 s | — | P6a |
| L10 baja | 2,90 s | 0–2,58 s | 0,40 s tras «feliz,» | P6b–P7 |
| L11 cita Lc 19:8 | 3,63 s | 0–3,30 s | 0,52 s tras «Señor» | P7 |
| L12 respuesta | 1,46 s | 0–1,22 s | — | P8 |
| L13 cita Lc 19:9 | 2,14 s | 0–1,74 s | — | P8 |
| L14 remate | 3,13 s | 0–2,80 s | — | M9 |

**37,0 s de habla** (41,0 s con las colas de silencio). La voz va rápida (~215 palabras por minuto, frente a 175 en HIST-004). Con las pausas entre audios la voz termina en el cuadro 1316 (43,9 s) y el Reel dura **46,0 s (1380 cuadros)**. Pendiente del registro de Fish: modelo, ajustes y plan (ver [`08-zaqueo-voz.md`](08-zaqueo-voz.md)).

## 7. Hoja de animación

**Convenciones:**

- 30 fps y 1080 × 1920. Los números son cuadros de la composición.
- Los cuadros del sprite cambian en múltiplos de 2–3 cuadros (12 fps en doses), con respiración entre cambios.
- Cámara: `z` es el zoom sobre la placa del fondo; `x`/`y` el desplazamiento en px del lienzo.
- Textos dentro de las zonas seguras de `docs/DIRECCION-VISUAL.md`: libres ~250 px arriba, ~670 px abajo y ~120 px a la derecha. Subtítulos sin tapar caras, arriba o abajo según el plano.
- **Citas:** el texto de Lc 19:5, 19:8 y 19:9 va entre «», con estilo de cita y la referencia, distinto de los subtítulos de la narración. 19:8 y 19:9 son fragmentos y se muestran así.
- Fondos: las placas `…-full-reference.png` (sin parallax en el animatic).

### Audios en la línea de tiempo

Cada audio se recorta 6 cuadros después de su última palabra.

| Audio | Entra | Última palabra | Corta en |
|---|---|---|---|
| L01 | 0 | 62 | 68 |
| L02 | 78 | 142 | 148 |
| L03 | 160 | 221 | 227 |
| L04 | 235 | 364 | 370 |
| L05 | 378 | 483 | 489 |
| L06 | 495 | 547 | 553 |
| L07 | 559 | 690 | 696 |
| L08 | 706 | 833 | 839 |
| L09 | 851 | 881 | 887 |
| L10 | 893 | 970 | 976 |
| L11 | 984 | 1083 | 1089 |
| L12 | 1099 | 1136 | 1142 |
| L13 | 1148 | 1200 | 1206 |
| L14 | 1226 | 1310 | 1316 |

### Planos

**M1 · gancho · 0–159** · L01, L02
- **Fondo:** FN (`hist-008-mesa-navidad-full-reference.png`).
- **Cámara:** push-in `z` 1,00 → 1,15 hacia la silla vacía (0–150).
- **Textos:** título «La silla vacía» 4–80. Burbujas de chat (componente `Bubbles` de HIST-004): «¿Lo invitamos?» en 52 (tras «vacía») y «Mejor no.» en 104 («todos»), hasta 159.
- **Sonido:** S15 `s15-gente-interior-murmullo-22783.mp3` muy bajo como cena lejana + S12 `s12-cubiertos-tenedor-169735.mp3`; opcional un trozo filtrado de `s15-risas-de-programas-468064.mp3`. S14 `s14-entrada-app-notification.mp3` (bajo) en 52 y 104. Sin música.
- **Salida:** **match cut** en 160: el hueco de la mesa frente a la silla (centro del tercio inferior) → el hueco entre la gente de espaldas, a la misma posición y escala.

**P2 · puente · 160–234** · L03
- **Fondo y personajes:** FJ; MULE partida en dos mitades separadas ~200 px (hueco al centro); ZQE en el borde derecho, delante, algo más pequeño que el grupo.
- **Cámara:** push-in `z` 1,00 → 1,05.
- **Texto:** «Lucas 19» 166–228.
- **Sonido:** S08 `s08-murmullo-ferry-72366.mp3` entra en 160.
- **Salida:** corte con cambio de eje en 235.

**P3a · conflicto · 235–377** · L04
- **Fondo y personajes:** FJ. Zaqueo (`zaqueo/s1`) a la izquierda; el grupo `multitud/s1-reojo` a la derecha, en primer término y cortado por el borde, mirando hacia él.
- **Sprite Zaqueo:** `ansioso` 235 · `parpadeo` 300–302 (en la pausa tras «rico») · `ansioso` hasta 377.
- **Cámara:** plano medio con deriva leve `x` 0 → +30. En 328 («despreciado») paneo corto `x` −120 hacia las miradas del grupo (12 cuadros).
- **Sonido:** S08 sigue; S07 `s07-pasos-suaves-02-68341.mp3` bajo, gente que pasa.
- **Salida:** corte en 378.

**P3b · conflicto, no puede ver · 378–494** · L05
- **Fondo y personajes:** FJ. `multitud/base` en primer término, recortada abajo, duplicada y volteada para que parezca más gente. Zaqueo detrás.
- **Sprite Zaqueo:** `ansioso` 378 · `empina` 394 («Jesús»), con subida `y` −40 px en 6 cuadros y un empujón de cámara de 4 cuadros que disimula el cambio de escala · `frustrado` 458 («no»), bajando a su altura en 6 cuadros, hasta 494.
- **Cámara:** tilt corto hacia arriba 394–410, con el intento; vuelve 458–470.
- **Sonido:** S08; S07 `s07-pasos-461702.mp3` (carrera) entra en 485 (J-cut).
- **Salida:** corte por acción en 495: se rinde → ya cuelga del árbol.

**P4 · giro 1, trepa · 495–558** · L06
- **Fondo y personaje:** FS. `zaqueo/s2`, cuerpo entero, con la rama del sprite alineada sobre la rama horizontal de FS.
- **Sprite:** `cuelga` 495 · `rodilla` 508 («corrió») · `impulsa` 521 («se subió»), desplazado −179 px en Y de celda · `sentado` 533 («a un árbol»), −190 px, hasta 558. Con el desplazamiento la rama no se mueve y el cuerpo sube.
- **Cámara:** tilt hacia arriba ~300 px (495–540), siguiendo la subida.
- **Sonido:** S07 termina en 500; S20 `s20-hojas-romper-81407.mp3` corto y bajo en 508 y 521; `s20-hojas-crujir-89419.mp3` un trozo en 533.
- **Salida:** corte por mirada en 559: se asoma hacia abajo → lo que ve.

**P5a · Jesús se detiene · 559–705** · L07
- **Fondo y personaje:** FP. `jesus/s1` en el claro central.
- **Sprite:** `camina` 559, avanzando ~2 px por cuadro hacia arriba · se detiene en 596 («ahí») · `levanta` 619 («miró») · `mira` 633 («arriba») · `parpadeo` 650–652 · `mira` hasta 705.
- **Cámara:** fija hasta 640; push-in suave `z` 1,00 → 1,10 (640–705) con «lo llamó por su nombre».
- **Sonido:** el murmullo S08 **se corta en 596** («se detuvo»): silencio súbito. No se usan los grillos S17.
- **Salida:** contraplano en 706, con «Zaqueo,».

**P5b · oye su nombre · 706–733** · L08 («Zaqueo,»)
- **Fondo y personaje:** FS. `zaqueo/s3` sentado en lo alto.
- **Sprite:** `mira` 706 · `sorpresa` 712 · `yo` 722, hasta 733.
- **Cámara:** fija.
- **Textos:** la cita entra en 706 (estilo cita) con «Lc 19:5»; sigue en P5c.
- **Salida:** contraplano en 734.

**P5c · Jesús lo llama · 734–850** · L08 (resto)
- **Fondo y personaje:** FP. `jesus/s1`.
- **Sprite:** `mira` 734 · `llama` 741 (antes de «desciende», 747) · `sostiene` 760, hasta 850.
- **Cámara:** push-in muy lento `z` 1,10 → 1,16, con un acento en 804 («pose»).
- **Texto:** «Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa» · Lc 19:5, 706–845.
- **Música:** M15 `m15-nostalgia-autumn-memory-165948.mp3`, **primera nota cálida en 776** («hoy»), baja.
- **Salida:** puente de audio: el murmullo S08 `s08-multitud-preocupada-90368.mp3` entra en 835, antes del corte en 851.

**P6a · todos murmuraban · 851–892** · L09
- **Fondo y personajes:** FJ. `multitud/s1`, de frente.
- **Sprite:** `cuchichean` 851 · `senalan` 864 · `niegan` 878, hasta 892.
- **Cámara:** paneo lateral `x` −200 → +200 a lo largo del grupo.
- **Sonido:** S08 sube y se corta seco en 892. M15 se baja casi a cero.
- **Salida:** corte en 893.

**P6b · bajó feliz · 893–937** · L10 («Pero Zaqueo bajó feliz,»)
- **Fondo y personaje:** FS. `zaqueo/s3`.
- **Sprite:** `yo` 893 · `alegria` 909 (antes de «bajó», 911); desde 925 se desliza hacia abajo `y` +60 px, listo para bajar.
- **Cámara:** fija. M15 vuelve suave.
- **Salida:** corte de elipsis en 938, al interior de la casa.

**P7 · la mitad de sus bienes · 938–1098** · L10 (resto), L11
- **Fondo y personaje:** FC. `zaqueo/s4` de pie, en el centro; el cofre de FC detrás, a la derecha.
- **Sprite:** `pecho` 938 («se puso de pie») · `parpadeo` 976–978 · `pecho` · `abre` 1022 («La mitad») · `da` 1058 («doy»), hasta 1098.
- **Cámara:** push-in corto `z` 1,00 → 1,06 (938–980); paneo `x` +150 hacia el cofre (1058–1090).
- **Texto:** «He aquí, Señor, la mitad de mis bienes doy a los pobres» · Lc 19:8, 984–1094.
- **Sonido:** S16 `s16-monedas-coin-spill-105867.mp3`, un tintineo suave recortado, en 1062.
- **Salida:** corte en 1099.

**P8 · revelación · 1099–1215** · L12, L13
- **Fondo y personajes:** FC, encuadre cerrado. `jesus-zaqueo/base` (PAR) sostenida con respiración; su mesa en el borde inferior y la mesa baja de FC fuera de cuadro.
- **Cámara:** push-in muy lento `z` 1,00 → 1,05; acento leve en 1171 («salvación»). Brillo de lámpara opcional con `props/hist-004/oil-lamp/oil-lamp-flame.png`, parpadeando.
- **Texto:** «Hoy ha venido la salvación a esta casa» · Lc 19:9, 1148–1210.
- **Música:** M15 abre en 1148 («Hoy»).
- **Salida:** **disolvencia luminosa** 1206–1215 (10 cuadros): la luz de la lámpara → las luces de Navidad. No se superponen caras.

**M9 · remate y bucle · 1216–1379** · L14
- **Fondo y prop:** FN. `props/hist-008/mano-plato`, colocado sobre el hueco frente a la silla vacía; sombra del plato en Remotion.
- **Sprite:** `entra` 1216 · `baja` 1224 · `apoya` 1232 · fundido de 4 cuadros a `plato` en 1250–1254 · `plato` hasta 1379.
- **Cámara:** push-in leve `z` 1,15 → 1,25 hacia el plato (1216–1340).
- **Texto:** frase remate «Jesús no esperó a que Zaqueo cambiara para entrar a su casa.» 1226–1349, sin subtítulo aparte.
- **Sonido:** S12 `s12-golpe-corto-suave-44138.mp3` (plato que se apoya) en 1234. S15 cena lejana muy baja. M15 resuelve hacia 1316. **No usar** `s12-plato-roto-101816.mp3`.
- **Cierre · 1350–1379:** sting de ~1 s (`ismael-outro-sting-short.wav`) con el símbolo de Ismael (`brand/ismael-symbol-light-variant.png`), integrado sobre el plano, sin fundido a negro. El bucle vuelve a M1: allí la silla vuelve a estar sin plato.

**Eventos visuales:** cada 2–3 s hay un corte, un cambio de sprite, un texto o un movimiento de cámara. Los huecos entre eventos son de 2,2 s o menos (el mayor, P3b 394–458, con el tilt de vuelta en 458). La única excepción buscada es M9 1254–1350 (3,2 s): solo el push-in continuo bajo la frase remate, para que se lea con calma antes del sting.

## 8. Pendientes y riesgos

- **Aprobación de artes procesados:** todo en `review`. La persona ve las hojas de QA y los videos de §3 y decide lo de §4.
- **Video final:** ampliar ×2 las seis hojas y procesar de nuevo; pedir las 11 imágenes B (capas `l0`/`l1` de los cinco fondos y PAR-S1) para el parallax y la pareja animada.
- **Voz:** completar en [`08-zaqueo-voz.md`](08-zaqueo-voz.md) el modelo, los ajustes y el plan de Fish. El permiso de voces públicas está dado por resuelto.
- **Efectos:** se clasificaron por título y no se escucharon (`docs/youtube/MUSICA.md` §10). Las risas S15 son enlatadas: usarlas muy bajas o quitarlas.
- **ZQ-S2:** si al alinear la rama del sprite con la de FS se notan dos ramas, tapar la unión con un recorte de hojas o encuadrar más cerrado.
- **Jesús con cara:** sale en JE-S1 y en PAR, y el parecido es bueno. Se confirma con la aprobación.
- **Portada (C):** no existe. Se compone en Remotion con FN o se pide COVER más adelante.
