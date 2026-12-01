# HIST-013 — Preproducción

**Historia:** [`nadie-me-ve.md`](nadie-me-ve.md) · **Recursos:** [`nadie-me-ve-recursos.md`](nadie-me-ve-recursos.md) · **Prompts:** [`nadie-me-ve-prompts.md`](nadie-me-ve-prompts.md) · **Voz:** [`nadie-me-ve-voz.md`](nadie-me-ve-voz.md)

**Estado (2026-11-28):**
- **Artes:** el lote de Codex (36 imágenes y APP-1) lo **aprobó la persona usuaria** el 2026-11-28 («los artes están aprobados»). Están procesados en `public/assets/` y quedan en `review` hasta verlos animados en el animatic.
- **Voz:** la está generando la persona. Cuando lleguen los 50 audios se miden con `voz` y se anclan los tiempos de esta hoja a las palabras. Hasta entonces los tiempos son **estimados** (140 palabras por minuto, como en el checklist).

## 1. Registro de procesamiento

Log completo en `art-inbox/hist-013/_prep-log.txt`; hojas de QA en `art-inbox/hist-013/<ID>/_qa/`.

### Personajes y props

| ID | Comando | Salida | Avisos |
|---|---|---|---|
| AG, AG2, IS, AB, DESP, AGIS | `key` | `characters/hist-013/<personaje>/base.png` | — |
| PR (Iris) | `key` | `characters/dios-oye/iris/base.png` | — |
| AG-S1 | `sprites --grid 2x2` | `characters/hist-013/agar/s1/` | Limpio (cambios ≤ 20 %) |
| AG-S2 | `sprites --grid 2x2 --no-align --no-stabilize` | `characters/hist-013/agar/s2/` | «mira-atras» 33 % y «vientre» 43 %: son poses distintas, se sostienen y se cambian en cortes de mirada |
| AG-S3 | `sprites --grid 3x2` | `characters/hist-013/agar/s3/` | Del cuadro 3 en adelante, 47–71 %: el generador movió la figura entre celdas. «responde» se corrió 11 px |
| AG-S4 | `sprites --grid 2x2` | `characters/hist-013/agar/s4/` | «serena» 53 % (cambian las manos) |
| AG2-S1 | `sprites --grid 2x2` | `characters/hist-013/agar-21/s1/` | **Registro fallido** en los cuadros 2–4 (74–75 %): poses muy distintas, se usaron sin alinear |
| AG2-S2 | `sprites --grid 2x2` | `characters/hist-013/agar-21/s2/` | «cubre» 44 % y «llora» 44 % (manos a la cara) |
| AG2-S3 | `sprites --grid 3x2` | `characters/hist-013/agar-21/s3/` | «asombro» 83 %, registro fallido (la mano se adelanta) |
| IS-S1 | `sprites --grid 2x2` | `characters/hist-013/ismael/s1/` | Limpio (≤ 25 %) |
| AB-S1 | `sprites --grid 2x2` | `characters/hist-013/abraham/s1/` | Limpio (≤ 21 %) |
| DESP-S1 | `sprites --grid 2x2` | `characters/hist-013/despedida/s1/` | **Registro fallido** en 2–4 (66–79 %): cada cuadro es una pose clave distinta |
| AGIS-S1 | `sprites --grid 2x2` | `characters/hist-013/agar-ismael/s1/` | «mano» y «alivio» 46 %, registro fallido |
| PR-S1, PR-S2 | `sprites --grid 2x2` | `characters/dios-oye/iris/s1/`, `s2/` | «relaja» 31 % y desplazamientos de hasta 23 px: corregidos por el registro |
| PRM | `key` | `props/dios-oye/iris-manos-celular.png` | — |
| FOTO | copia (foto opaca, sin recorte) | `props/hist-013/foto-grupo.png` | — |

### Fondos

| ID | Comando | Salida | Avisos |
|---|---|---|---|
| FH (cuarto de Iris) | `layers --size 2400x1600 --depths 0.5,1` con `full`, `l0-v2` y `l1-v2` (copiadas a `art-inbox/hist-013/FH-v2/`) | `backgrounds/dios-oye-cuarto-iris/` | Limpio. El audit temía que la pared rosa se recortara con el magenta: la capa cercana quedó bien (revisado sobre verde) |
| FS (Shur) | `layers --size 2880x1920 --depths 0.3,1` | `backgrounds/hist-013-shur/` | `l0` no registra contra `full`; se usó sin mover (es una capa de cielo y montes, no importa) |
| FA (campamento) | `layers --size 3072x2048 --depths 0.3,1` | `backgrounds/hist-013-campamento/` | El detector tomó el cielo liso de `l0` por croma y la dejó con huecos. **Corregido:** `l0` se reemplazó por la imagen original escalada y opaca, y el `.layers.json` lo anota |
| FB (Beerseba) | igual que FA | `backgrounds/hist-013-beerseba/` | La misma corrección de `l0` |

### Otros

- **APP-1** copiada a `public/assets/brand/app-screens/lectura-genesis-16.png`. El audit la marca como «tablero pintado», pero es el blanco de la interfaz: falso positivo.
- **Portadas** (`PORTADA/agar.png`, `PORTADA/iris.png`) copiadas a `public/assets/concepts/dios-oye/nadie-me-ve/`. Se componen en el cierre con [`PORTADAS.md`](PORTADAS.md).
- **Franco** (base, cuarto y manos) llegó en la misma bandeja (`art-inbox/hist-013/characters/dios-oye/franco/`, `backgrounds/dios-oye-cuarto-franco/`, `props/dios-oye/franco-manos-celular.png`). No se procesa ahora: se usa desde el Cap 2.

## 2. QA y riesgos

1. **Resolución de las hojas (el riesgo principal).** Ninguna hoja llegó ampliada ×2. Cada cuadro mide **512 × 768** (hojas 2 × 2) o **418 × 627** (hojas 3 × 2: AG-S3 y AG2-S3). En un cuadro de 1080 de alto, una figura de medio cuerpo ocupa unos 800–900 px: hay que ampliar ×1,2 a ×1,4, y en los primeros planos de B7 y B9 bastante más, y se verá blando.
   - **Para el animatic:** sirve como está.
   - **Para el video final:** pedirle a Codex que **amplíe ×2 las 13 hojas** con un ampliador (sin redibujar) y volver a correr `sprites` con los mismos comandos. Si no puede, los primeros planos se encuadran más abiertos.
2. **Hojas con poses clave muy distintas** (AG2-S1, DESP-S1, AGIS-S1, AG-S3 del cuadro 3 en adelante). Son gestos grandes, no movimientos finos. **En la animación cada pose se sostiene** (de 1 a 3 s, con respiración) y el cambio cae en un beat de la voz o en un corte, nunca a 12 fps seguidos. Si en el animatic se ve un salto feo, se regenera esa hoja.
3. **Las Agares no son idénticas a HIST-001:** era lo esperado (§5 de los recursos). Entre sí (AG, AG2 y sus hojas) coinciden.
4. **Voz y sonido (2026-11-30):** voz grabada por la persona y cortada en L01–L50 ([registro](nadie-me-ve-voz.md#registro-de-la-voz)); L36 confirmado al oído; queda por oír L46. Efectos S32–S38 bajados y registrados en `docs/youtube/MUSICA.md`; música propuesta M15 (alternativa M06), ya registrada.

## 3. Hoja de animación (tiempos reales de la voz, 2026-11-30)

A 30 fps. Cada plano se ancla a su primer audio medido (`.words.json` de los 50 audios grabados por la persona). Entre audios del mismo plano hay 12 cuadros (0,4 s); entre planos, 15, y más en los respiros que pide el guion: 30 antes y después de «Y lloró» (C5), 60 antes de la frase remate (R1) y 45–60 en los cambios de historia. Cada audio ya trae 0,1 s de aire antes y 0,15 s después. Cada cuadro de sprite se sostiene como mínimo 2 cuadros (12 fps) y las poses clave mucho más (riesgo 2).

| Plano | Cuadros | Tiempo | Audio | Fondo y cámara | Sprites (orden) | Texto en pantalla | Salida |
|---|---|---|---|---|---|---|---|
| H1 | 20–357 | 0:00.7–0:11.9 | L01, L02 | Cuarto de Iris, push-in 1,0 → 1,12 al hombro; inserto PRM con el chat | Iris S1: mira (sostiene), parpadeo de cámara por respiración | Burbujas del grupo; el mensaje de Iris sin respuesta, «visto» | Corte |
| H2 | 372–512 | 0:12.4–0:17.1 | L03 | Cuarto, plano abierto fijo | S1: regazo | «Siento que nadie me ve» | Negro breve (10 cuadros) con el título |
| H3 | 552–899 | 0:18.4–0:30.0 | L04, L05 (inicio) | Cuarto, paneo ~300 px por la pared (l0 a 0,5, l1 a 1) | — | Subtítulos | Corte |
| H4 | 899–1095 | 0:30.0–0:36.5 | L05 (resto) | PRM con FOTO en la pantalla; push-in a la orilla | — | Subtítulos | Corte |
| H5 | 1110–1421 | 0:37.0–0:47.4 | L06, L07 (inicio) | Cuarto, push-in muy lento | S1: ventana | Subtítulos | Disolvencia de luz (12–15 cuadros) al cielo de Shur |
| B1 | 1421–1551 | 0:47.4–0:51.7 | L07 (resto) | Shur general, deriva lateral | AG base, pequeña, con deriva | — | Corte |
| B2 | 1581–1966 | 0:52.7–1:05.5 | L08, L09 | Campamento, paneo de la tienda a Agar | AG-S1: abajo → parpadeo | — | Corte |
| B3 | 1981–2236 | 1:06.0–1:14.5 | L10 | Campamento, plano medio fijo | AG-S1: reojo (en «desprecio») → herida | — | Corte |
| B4 | 2251–2575 | 1:15.0–1:25.8 | L11 | Campamento, push-in lento | AG-S1: herida (sostiene) | «mi sierva», «tu sierva» alrededor de Agar | Corte por acción |
| B5 | 2605–2738 | 1:26.8–1:31.3 | L12 | Shur, paneo con ella (~600 px) | AG-S2: camina → mira-atrás → vientre → sigue (cada uno ≥ 1 s) | — | Corte |
| B6 | 2753–2998 | 1:31.8–1:39.9 | L13 | Shur, plano medio; tilt suave a la silueta | AG-S3: rendida → parpadeo; ángel (HIST-001) entra con su sombra | — | Contraplano |
| B7 | 3016–3172 | 1:40.5–1:45.7 | L14 | Primer plano (encuadre abierto si la hoja no se amplía) | AG-S3: levanta → sorpresa | Gn 16:8 | Contraplano |
| B8 | 3196–3620 | 1:46.5–2:00.7 | L15, L16, L17 | Plano/contraplano con el ángel | AG-S3: escucha → responde | «Huyo de delante de Sarai mi señora» (Gn 16:8) | Corte |
| B9 | 3650–4042 | 2:01.7–2:14.7 | L18, L19, L20 | Push-in muy lento a su cara | AG-S4: alivio → parpadeo | Gn 16:11; «Ismael = Dios oye» | Corte |
| B10 | 4066–4516 | 2:15.5–2:30.5 | L21, L22, L23 | Shur abierto; luz cálida que crece | AG-S4: mira-arriba → serena | «Tú eres Dios que ve» (Gn 16:13), grande | Elipsis por luz (14–18 cuadros) |
| C1 | 4576–5091 | 2:32.5–2:49.7 | L24, L25 | Campamento con otra luz, paneo de Ismael a Abraham | IS base; AB-S1: preocupado → cierra → baja | — | Corte |
| C2 | 5106–5347 | 2:50.2–2:58.2 | L26 | Campamento de madrugada (luz en Remotion) | DESP-S1: sostiene → hombro (en «le dio») → miran → se-va (en «la despidió») | — | Corte por acción |
| C3 | 5383–5739 | 2:59.4–3:11.3 | L27, L28 | Beerseba general, luego plano medio | AG2-S1: camina → sacude (en «se acabó el agua») → baja → mira; IS base pequeño | — | Corte |
| C4 | 5754–6017 | 3:11.8–3:20.6 | L29 | Beerseba, plano que los separa | IS-S1: débil → parpadeo; AG2-S2: abatida | — | Corte |
| C5 | 6047–6084 | 3:21.6–3:22.8 | L30 | Plano medio fijo | AG2-S2: cubre → llora | — | Corte al presente |
| C6 | 6129–6253 | 3:24.3–3:28.4 | L31 | Cuarto de Iris, fijo | Iris S1: cabeza-baja | — | Corte |
| C7 | 6298–6760 | 3:29.9–3:45.3 | L32, L33, L34 | Beerseba, push-in a Ismael | IS-S1: levanta → mira-arriba | Gn 21:17 | Corte |
| C8 | 6784–7076 | 3:46.1–3:55.9 | L35, L36 | Tilt de la luz hacia Agar (luz en Remotion) | AG2-S3: manos → alza → escucha | «¿Qué tienes, Agar? No temas» (Gn 21:17) | Corte por mirada |
| C9 | 7106–7425 | 3:56.9–4:07.5 | L37, L38 | **Paneo de revelación** (~900 px) de Agar a la fuente | AG2-S3: parpadeo → gira → asombro | — | Corte |
| C10 | 7440–7743 | 4:08.0–4:18.1 | L39, L40 | Plano medio, push-in muy lento | AGIS-S1: acerca → bebe → mano → alivio | Gn 21:20 | Disolvencia lenta (agua → piedra) |
| T1 | 7803–8352 | 4:20.1–4:38.4 | L41, L42, L22 (reutilizado), L43, L33 (reutilizado), L44 | Shur sereno, deriva | — | Gn 16:13, Gn 21:17 y Gn 21:19, uno a uno | Corte |
| T2 | 8376–8755 | 4:39.2–4:51.8 | L45, L46 | Beerseba general, deriva | AG2 e IS, pequeños | — | Disolvencia de luz al cuarto |
| T3 | 8791–9204 | 4:53.0–5:06.8 | L47, L48 | Cuarto, push-in lento | Iris S2: regazo → levanta → mira | — | Corte |
| A1 | 9249–9599 | 5:08.3–5:20.0 | L49 | Composición «Para estos días» | — | APP-1 en el celular; «Para estos días: Génesis 16 · Génesis 21» | Corte |
| R1 | 9659–9803 | 5:22.0–5:26.8 | L50 | Cuarto con la luz más cálida y el arcoíris pequeño del cristal en la pared (Remotion) | Iris S2: relaja | Frase remate; «Dios oye»; sting de ~1 s | Sting sobre el último plano |

Voz hasta el cuadro 9803; con 20 cuadros de aire y el sting (~36 cuadros), el episodio dura **9859 cuadros (5 min 28.6 s)**. La estimación con Fish era de 10 950 (6 min 5 s): la voz grabada va a unas 165 palabras por minuto.

**Duración por debajo de la guía.** Dios oye apunta a 6–9 min (`README.md`). Con estos respiros queda en 5:29. No corre riesgo de Short (es 16:9), pero se puede alargar sin texto nuevo, con música y planos que respiran: unos 3 s de chat sin voz al abrir H1, el título de H2 sostenido, el clímax de B10 y la revelación de C9 más largos, y una pausa con música antes de T1. Así llega a unos 5:50–6:00. Se decide en el plan.

### Cambios anclados a la voz

| Plano | Cuadro | Palabra | Qué pasa |
|---|---|---|---|
| B3 | 2106 | «Agar miró con desprecio» | AG-S1 reojo |
| B3 | 2198 | «la obligó» | AG-S1 herida (en «la afligió») |
| B4 | 2410 | «Dicen mi sierva» | texto «mi sierva» |
| B4 | 2460 | «Tu sierva» | texto «tu sierva» |
| B5 | 2677 | «Embarazada» | AG-S2 vientre |
| B6 | 2866 | «el ángel de Jehová» | entra la sombra del ángel |
| B9 | 3777 | «Llamarás» | cita Gn 16:11 en pantalla |
| B9 | 3978 | «Dios oye» | «Ismael = Dios oye» |
| B10 | 4218 | «Tú eres» | «Tú eres Dios que ve», grande |
| C1 | 4739 | «Sara también» | paneo a Abraham |
| C2 | 5203 | «le dio a Agar» | DESP-S1 hombro |
| C2 | 5296 | «y la despidió» | DESP-S1 se-va |
| C3 | 5693 | «hasta que se acabó» | AG2-S1 sacude |
| C7 | 6363 | «Y oyó Dios» | IS-S1 levanta; Gn 21:17 |
| C8 | 6993 | «Qué tiene» | AG2-S3 alza; cita en pantalla |
| C9 | 7328 | «Ya estaba ahí» | llega el paneo a la fuente |
| C10 | 7652 | «Y Dios estaba» | Gn 21:20 en pantalla |
| T3 | 9135 | «Y sabe cómo» | Iris S2 levanta |
| R1 | 9659 | «Aunque nadie» | frase remate en pantalla |

Los audios L22 y L33 suenan dos veces: en su historia (B10 y C7) y reutilizados en T1. En C8 el ancla usa lo que escribió la transcripción («Qué tiene»); la persona confirmó al oído que dice «¿Qué tienes, Agar?».

### Ambiente por plano (propuesta del 2026-11-30)

Regla de los tres movimientos ([`../technical/EFECTOS-DE-AMBIENTE.md`](../technical/EFECTOS-DE-AMBIENTE.md)). Es código sobre las capas aprobadas: no pide arte nuevo. Se ajusta en el plan, con los tiempos reales de la voz.

| Planos | Ambiente | Para qué |
|---|---|---|
| H1–H5, C6, T3 (cuarto de Iris) | luz del celular titilando apenas en la cara · `dust` en el haz de la ventana · `handheld` 3 en los planos fijos | Que el cuarto respire sin distraer del celular |
| R1 | `dust` más lento · la luz cálida que crece · sin cámara en mano | Quietud del cierre |
| B1, B5, B10, T1 (Shur) | `haze` heat en el horizonte · `sand` en la franja baja · cambio de foco en B10 (fondo → cara de Agar) | El desierto que pesa; B10 es el clímax de la primera historia |
| B2–B4, C1, C2 (campamento) | `sway` en la tela de la tienda · `handheld` 3 · `dust` leve | Vida en el campamento sin robarle la escena a Agar |
| B6–B9 (la fuente) | `haze` water y `sparkle` en el agua · luz del ángel con `radius` animado · sin cámara en mano en B7–B9 | Lo santo, quieto |
| C3–C5, T2 (Beerseba) | `haze` heat más fuerte · `sand` · `handheld` 6–8 en C4 y C5 | La sed y la angustia |
| C7–C10 | `sparkle` en la fuente que aparece (C9) · cambio de foco en C9 (Agar → la fuente) | La revelación |
| Todo el episodio | `FilmGrain` con `opacity` 0,07 | Unifica artes y disimula las hojas sin ampliar (riesgo 1) |

**Bucles de viento (hechos el 2026-11-30):** Codex entregó AG-V1, AG-V2 y AG2-V1; procesados en `agar/v1`, `agar/v2` y `agar-21/v1` (cambio entre cuadros de 18 a 32 %; en AG2 se eligió `viento-s1.png` sobre la v2). Se usan en B1, B10 y C3 según el plan. Texto original de la propuesta: un **bucle de viento del manto de Agar** (8.3) para B1, B5 y B10, y del de AG2 para C3. Hoy esos planos funcionan con las hojas aprobadas; el viento los haría más vivos en 16:9.

## 4. Siguiente paso

1. **La persona:** escuchar L46 (y, de paso, L10 «la afligió», que la transcripción sin guía oyó como «la obligó»); regrabar en `/grabar/HIST-013` si hace falta.
2. `$ismv-preparar HIST-013` con objetivo `animatic` o `video-final` y después el plan.
3. **Opcional, antes del video final:** las 13 hojas ampliadas ×2 (riesgo 1).
