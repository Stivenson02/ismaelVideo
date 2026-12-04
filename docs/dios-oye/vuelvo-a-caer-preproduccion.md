# HIST-017 — Preproducción

**Historia:** [`vuelvo-a-caer.md`](vuelvo-a-caer.md) · **Recursos:** [`vuelvo-a-caer-recursos.md`](vuelvo-a-caer-recursos.md) · **Prompts:** [`vuelvo-a-caer-prompts.md`](vuelvo-a-caer-prompts.md) · **Voz:** [`vuelvo-a-caer-voz.md`](vuelvo-a-caer-voz.md)

**Estado (2026-12-02):**
- **Artes:** el lote generado por la persona (personajes, cuatro fondos, hojas de sprites y portadas) está **procesado** en `public/assets/` y queda en `review` hasta verlo animado. Nada está marcado `final`.
- **APP-1** ya estaba aprobada: `public/assets/brand/app-screens/lectura-juan-21.png`.
- **Franco** (base, cuarto y manos) viene aprobado de HIST-013 (`art-inbox/hist-013/`); aquí se procesaron además sus dos hojas nuevas (FR-S1, FR-S2).
- **Voz: pendiente.** Las 14 tomas **no están en el proyecto**; no se inventó ni se generó voz. La medición (`voz`), la sincronización y los tiempos de la hoja que dependen de ella se hacen cuando lleguen los audios. Los tiempos de §3 son **estimados** (≈165 palabras por minuto sobre el guion de 974 palabras).
- **Ejecución:** no se avanza. Falta la voz. El cuarto de Franco quedó resuelto con `l0-v2` (2026-12-03).

## 1. Registro de procesamiento

Log completo en `art-inbox/hist-017/_prep-log.txt`; hojas de QA en `art-inbox/hist-017/<ID>/_qa/` y animatics de prueba en `art-inbox/hist-017/_qa/` (8 MP4: `pe-s1-cena`, `pe-s2-patio`, `pe-s3-mirada`, `pe-s4-lago`, `pe-s5-orilla`, `cr-s1-criada`, `fr-s1-celular`, `fr-s2-celular`).

### Personajes y props

| ID | Comando | Salida | Avisos |
|---|---|---|---|
| PE, CR, FR (bases) | `key` | `characters/hist-017/pedro/base.png`, `characters/hist-017/criada/base.png`, `characters/dios-oye/franco/base.png` | Croma limpio. Identidad consistente entre bases y hojas |
| PE-S1 | `sprites --grid 2x2` | `characters/hist-017/pedro/s1/` (firme, mira-luz, incredulo, pensativo) | Limpio |
| PE-S2 | `sprites --grid 3x2` | `.../pedro/s2/` (rigido, reojo, miedo, niega, atras, helado) | miedo 52 %, niega 52 %, atras 46 %, helado 49 %: poses distintas |
| PE-S3 | `sprites --grid 3x2` | `.../pedro/s3/` (quieto, parpadeo, baja, boca, llora, espaldas) | baja 90 % y boca 89 %, llora 75 % y espaldas 75 %: **registro fallido** |
| PE-S4 | `sprites --grid 2x2` | `.../pedro/s4/` (cansado, parpadeo, mira, reconoce) | reconoce 62 %, registro fallido. El sprite lleva su propio borde de barca y la red |
| PE-S5 | `sprites --grid 3x2` | `.../pedro/s5/` (verguenza, escucha, entristece, responde, sereno, adelante) | escucha 34 %; responde 73 %, sereno 44 % y adelante 45 %: registro fallido |
| CR-S1 | `sprites --grid 2x2` | `characters/hist-017/criada/s1/` (mira, reconoce, insiste, brazos) | reconoce, insiste y brazos 69–71 %: registro fallido |
| FR-S1 | `sprites --grid 2x2` | `characters/dios-oye/franco/s1/` (mira, cabeza-baja, regazo, ventana) | cabeza-baja 31 %, ventana 32 % |
| FR-S2 | `sprites --grid 2x2` | `characters/dios-oye/franco/s2/` (mira, regazo, levanta, relaja) | Limpio |
| FRM | `key` | `props/dios-oye/franco-manos-celular.png` | — |

### Fondos

| ID | Comando | Salida | Avisos |
|---|---|---|---|
| FRH (cuarto de Franco) | `layers --size 2400x1600 --depths 0.5,1` con `full`, `l0-v2` y `l1` (copiadas a `art-inbox/hist-013/backgrounds/dios-oye-cuarto-franco-v2/`) | `backgrounds/dios-oye-cuarto-franco/` | **Reprocesado el 2026-12-03 con `l0-v2`:** ya es opaca y con piso completo (desaparece el aviso de huecos); apiladas vs referencia 0,028. La primera `l0` (sin piso) se conserva en `art-inbox`. `l1` (cama, maleta y botas) revisada sobre la `l0-v2`: sin recortes. El piso quedó liso oscuro, no de baldosa: aceptable |
| FC (mesa de la cena) | `layers --size 2400x1600 --depths 0.5,1` | `backgrounds/hist-017-cena/` | Limpio. `l1`: mesa y lámparas |
| FP (patio) | `layers --size 3072x2048 --depths 0.3,1` | `backgrounds/hist-017-patio/` | `l0` opaca; `l0` no registra contra `full`, se usó sin mover. Ver riesgo 2 (cinco figuras) |
| FL (lago) | `layers --size 2880x1920 --depths 0.3,1` | `backgrounds/hist-017-lago/` | `l0` cielo y agua limpios; `l1` la barca con cuatro discípulos y reflejos |
| FO (orilla) | `layers --size 2880x1920 --depths 0.3,1` | `backgrounds/hist-017-orilla/` | `l0` lago al amanecer; `l1` playa, fuego, pez, pan y cesto |

Los cuatro fondos de HIST-017 tienen `l0` opaca y no registran contra `full` (diferencia 1,5–4,9 %): se usan sin mover. El `.layers.json` deja las profundidades en `null`, igual que en Cap 1; las profundidades reales son las de la hoja de §3.

### Otros

- **APP-1** ya aprobada (`public/assets/brand/app-screens/lectura-juan-21.png`); se reutiliza sin tocarla.
- **Portadas** (`PORTADA/pedro.png`, `PORTADA/franco.png`) copiadas a `public/assets/concepts/dios-oye/vuelvo-a-caer/portada-pedro.png` y `portada-franco.png`. Miden 1672 × 941: la miniatura de 1280 × 720 sale por reducción; la versión de 1920 × 1080 del carrusel necesita un ×1,15 (se compone en el cierre con [`PORTADAS.md`](PORTADAS.md)).

## 2. QA y riesgos

1. **Cuarto de Franco: RESUELTO (2026-12-03).** La `l0` original no tenía piso; la persona generó `l0-v2` (opaca, piso completo) y se reprocesó. Texto original del problema: Sin piso en la capa lejana, el paralaje deja ver el vacío abajo. **Propuesta:** regenerar `l0` como una edición opaca de `full`: quitar cama, maleta y botas y pintar el piso de baldosa hasta cubrir todo el lienzo, sin huecos (como la FHb del Cap 1). Con eso `l1` se mantiene. Alternativa si no se quiere regenerar: usar el cuarto sin paralaje (solo push-in sobre `full`), perdiendo la profundidad.
2. **FP muestra cinco personas pequeñas al fondo.** El prompt pedía 3–4. **La persona lo aceptó expresamente** («la cuento como válida»); queda registrado aquí. Están en `l0` (junto con el portal), lejos y sin cara legible; no se toca.
3. **Resolución de las hojas.** Todas llegaron a 1024 × 1536 / 1254 × 1254 sin ampliar: cuadros de **512 × 768** (FR-S1, FR-S2, PE-S1, PE-S4, CR-S1) y **418 × 627** (PE-S2, PE-S3, PE-S5). A pantalla completa se ven blandos. **Para el video final:** ampliar ×2 sin redibujar y volver a correr `sprites`; para el animatic sirven así.
4. **Registros fallidos / poses muy distintas** (PE-S2, PE-S3, PE-S4 `reconoce`, PE-S5, CR-S1). Son poses clave, no movimiento fino: **cada pose se sostiene** y el cambio cae en una palabra de la voz o en un corte, nunca a 12 fps seguidos. Si en el animatic se ve un salto feo, se regenera esa hoja.
5. **Franco nunca se ve de frente** (consistente con Cap 1). Pedro, la criada y Franco mantienen identidad entre bases y hojas.
6. **Sin arte propio:** la «red llena» (O2) se resuelve con salpicaduras y el movimiento de la red de FL; el «alguien» que insiste (P5) se resuelve con corte y voz. T2 usa FO `l0` en vez de FL (la barca de FL no queda «lejos»).
7. **Jesús sin figura** (decisión 2026-12-01): ni silueta; la luz, el fuego y la voz lo sugieren. Ningún plano lo dibuja.
8. **Voz y sonido:** voz **pendiente** (14 tomas). Efectos y música nuevos por bajar y registrar en `docs/youtube/MUSICA.md`. Pendiente de la persona: confirmar la línea de ayuda colombiana de la descripción.

## 3. Hoja de animación (tiempos ESTIMADOS, sin voz)

A 30 fps. Cada plano parte del tiempo estimado del guion (≈165 ppm), con la **frase remate al final** y 150 cuadros de aire + sting tras R1. **Todo cuadro y tiempo de esta tabla se reancla** a las palabras medidas cuando lleguen los audios (`ismv_prep.py voz`). Las poses se sostienen como mínimo 2 cuadros (12 fps) y las clave mucho más (riesgo 4). Franco lleva sus planos en 16:9 con la acción en el centro.

| Plano | Cuadros | Audio | Fondo y cámara | Sprites (orden) | Texto / personaje | Ambiente | Salida |
|---|---|---|---|---|---|---|---|
| H1 | 0–426 (0:00–0:14) | L01–L02 | FF l0 (p 0,5) y l1 (p 1,0); push-in 1,00→1,08 | FR-S1 `mira`; inserto del chat que escribe «Perdón, volví a…» y lo borra (Remotion) | Luz del celular que respira; polvo frío; farol naranja en la ventana | Corte |
| H2 | 426–744 (0:14–0:24) | L03 | FF, plano abierto fijo | FR-S1 `cabeza-baja`; título «Vuelvo a caer en lo mismo» | Luz del celular; polvo | Corte a negro breve con el título |
| H3 | 744–1518 (0:24–0:50) | L04–L06 | FF, paneo X 0→−300 px | Sin personaje (maleta, botas y celular van en l1) | Farol con parpadeo suave; polvo | Corte |
| H4 | 1518–1995 (0:50–1:06) | L07–L08 | Pantalla del celular en Remotion; push-in por encima del hombro | Chat con «mamá»: mensaje largo que se borra; queda «Todo bien» | Luz del celular | Corte |
| H5 | 1995–2292 (1:06–1:16) | L09 | FF, push-in 1,00→1,10 | FR-S1 `ventana` | El farol crece y chispea | Disolvencia de luz (~15 cuadros): farol → brasas de FP. Sin caras |
| P1 | 2292–2826 (1:16–1:34) | L10–L11 | FC l0 (p 0,5), l1 (p 1,0); push-in a Pedro | PE-S1 `firme` | Llamas de lámpara; polvo en la luz | Corte |
| P2 | 2826–3273 (1:34–1:49) | L12–L14 | FC, push-in lento al lugar vacío; contraplano a Pedro | PE-S1 `mira-luz` (L12), `incredulo` (L13), `pensativo` (L14). Cita Lc 22:32 en pantalla | Partículas de luz; llamas | Elipsis por luz: se apaga y queda la noche del patio |
| P3 | 3273–3732 (1:49–2:04) | L15–L16 | FP l0 (p 0,3), l1 (p 1,0); deriva X 0→+600 px hacia el brasero | PE-S2 `rigido` | Brasas y chispas; humo bajo; aliento frío | Corte |
| P4 | 3732–4560 (2:04–2:32) | L17–L19 | FP, plano/contraplano; push-in a Pedro | CR-S1 `mira`→`reconoce`, `insiste`; PE-S2 `reojo`, `miedo` | Chispas hacia la cara | Corte |
| P5 | 4560–5070 (2:32–2:49) | L20–L24 | FP, plano medio de Pedro; paneo corto | PE-S2 `niega`, `atras` (al gallo), `helado`. Cita Lc 22:59 en pantalla | Brasas; humo | Corte |
| P6 | 5070–5739 (2:49–3:11) | L25–L29 | FP con el portal iluminado; push-in muy lento y deriva a la luz vacía | PE-S3 `quieto`, `parpadeo`, `baja`, `boca`, `llora`, `espaldas`. Citas Lc 22:61 y 22:62 | Solo brasas; música casi a cero | Corte a negro breve y a la luz del lago |
| O1 | 5739–6294 (3:11–3:29) | L30–L31 | FL l0 (p 0,3), l1 (p 1,0); push-in lento | PE-S4 `cansado`, `parpadeo` | Ondas suaves; neblina baja | Corte |
| O2 | 6294–6621 (3:29–3:40) | L32 | FL, paneo X ~600 px | PE-S4 `cansado`. «Red llena» sin arte propio: salpicaduras y movimiento (ver riesgos) | Ondas más fuertes; destellos | Corte |
| O3 | 6621–6861 (3:40–3:48) | L33–L35 | FL, plano medio; corte al chapuzón | PE-S4 `mira`, `reconoce`. Cita Jn 21:7 | Ondas concéntricas; salpicaduras | Corte por acción |
| O4 | 6861–7143 (3:48–3:58) | L36–L37 | FL, plano abierto con deriva a la orilla | PE-S4 `reconoce` pequeño; barca de FL al fondo | Ondas y espuma | Corte |
| O5 | 7143–7668 (3:58–4:15) | L38–L39 | FO l0 (p 0,3), l1 (p 1,0); paneo X 0→−500 px y push-in | Sin personaje: fuego, pez, pan y cesto | Brasas, humo, chispas; el sol sube | Corte |
| O6 | 7668–7848 (4:15–4:21) | L40–L42 | FO, plano más abierto, fijo | PE-S5 `verguenza`. Cita Jn 21:12 | Chispas; luz que sube | Corte |
| O7 | 7848–8238 (4:21–4:34) | L43–L46 | FO, primer plano; push-in muy lento | PE-S5 `escucha`, `entristece` | Brasas | Corte |
| O8 | 8238–8709 (4:34–4:50) | L47–L51 | FO, primer plano; deriva a la luz | PE-S5 `responde`, `sereno`, `adelante`. «Sígueme» en pantalla | La luz del amanecer crece | Disolvencia de luz: amanecer → los dos fuegos |
| T1 | 8709–9642 (4:50–5:21) | L52–L55 | FP (izq.) y FO (der.) en pantalla dividida; derivas en espejo | Versículos Lc 22:32, Jn 21:17, Jn 21:19 uno a uno (Remotion) | Brasas en las dos mitades | Corte |
| T2 | 9642–10284 (5:21–5:42) | L56–L57 | FO l0 (lago y sol, sin orilla), deriva muy lenta. Cambio frente al checklist (decía FL) | Sin personajes | Ondas lentas | Corte |
| T3 | 10284–10467 (5:42–5:48) | L58 | FO, plano general; deriva | PE-S3 `espaldas`, pequeño, alejándose por la playa | Brasas; viento suave | Disolvencia de luz al cuarto |
| T4 | 10467–11076 (5:48–6:09) | L59–L60 | FF, push-in lento | FR-S2 `regazo`→`levanta`→`mira` | Luz fría que se entibia | Corte |
| A1 | 11076–11634 (6:09–6:27) | L61 | Celular con APP-1 a un lado y texto grande al otro sobre FF oscurecido | APP-1; textos en Remotion | — | Corte |
| R1 | 11634–11916 (6:27–6:37) | L62 | FF, push-in muy lento | FR-S2 `relaja`; frase remate escrita; «Dios oye»; logo y sting ~1 s sobre el último plano | Luz cálida que sube | Sting sobre el último plano, sin negro |

Duración estimada: **≈ 6 min 40 s** (dentro de la guía de 6–9 min; es 16:9, sin riesgo de Short).

## 4. Siguiente paso

Cuando lleguen las 14 tomas: cortarlas con `ismv_prep.py montar`/`voz` (L01–L62), medir y reanclar la hoja de §3 (cambios anclados a palabras: cada cita, «Sígueme», el gallo). Antes de `$ismv-ejecute HIST-017`: tener la voz y, si se quiere el video final, ampliar ×2 las hojas (riesgo 3). La persona aprueba esta preproducción y el animatic antes de pasar los estados de `review` a `final`.
