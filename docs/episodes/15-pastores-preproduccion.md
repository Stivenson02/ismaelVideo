# HIST-015 · Preproducción

**Historia:** [`15-pastores.md`](15-pastores.md) · **Checklist:** [`15-pastores-recursos.md`](15-pastores-recursos.md) · **Prompts:** [`15-pastores-prompts.md`](15-pastores-prompts.md) · **Voz:** [`15-pastores-voz.md`](15-pastores-voz.md) · **Método:** [`../technical/ANIMACION-POR-CAPAS.md`](../technical/ANIMACION-POR-CAPAS.md)

**Estado (2026-11-27):** la persona aprobó las 24 imágenes crudas. Los artes se procesaron a `public/assets/` y sus derivados están en `review`; falta revisar esta QA antes de usarlos en el animatic. No están en `final`. La voz de Fish (12 audios), la música y los efectos todavía no están en el proyecto, así que los tiempos de abajo son provisionales y no hay `.words.json`.

## 1. Inventario

La lista de [`15-pastores-prompts.md`](15-pastores-prompts.md) está completa: 24 IDs (16 A, 7 B y 1 C). Se conservaron las primeras versiones y se eligieron siete variantes `-v2` por el recorte del pastor mayor en la primera base. Registro y aprobación: [`art-inbox/hist-015/_artes-log.md`](../../art-inbox/hist-015/_artes-log.md). Hoja de contacto: [`art-inbox/hist-015/_review/artes-contacto.png`](../../art-inbox/hist-015/_review/artes-contacto.png).

**Reutilizados:** diseños de José, María y el niño, y los vecinos de HIST-010; el interior base `FNAC` de HIST-009; la calle `F1/l0.png` de HIST-010, copiada a `art-inbox/hist-015/CALLE/full.png`; y la figura del pastor de mesa ya procesada en `public/assets/props/hist-010/figuras/figuras-pastor.png`.

**Fuera del procesamiento:** la hoja de contacto no es un recurso de escena. Las versiones iniciales de las siete piezas regeneradas se conservan en la bandeja, pero se procesa la variante vigente consignada en el log.

## 2. Registro de procesamiento

Se usó `tools/ismv_prep.py`. Las hojas de QA quedan en `art-inbox/hist-015/<ID>/_qa/`; los videos breves, en `art-inbox/hist-015/_review/`.

| Recurso | Procesamiento | Salida | Resultado |
|---|---|---|---|
| PAST | `key PAST/base-v2.png` | `characters/hist-015/pastores/pastores-base-v2.png` | PNG con alfa, 1254 × 1254. |
| PASTA | `key PASTA/base-v2.png` | `characters/hist-015/pastores/pastores-arrodillados-base-v2.png` | PNG con alfa, 1254 × 1254. |
| PASTL | `key PASTL/base-v2.png` | `characters/hist-015/pastores/camino/pastores-camino-base-v2.png` | PNG con alfa, 1254 × 1254. |
| VIG | `key VIG/base.png` | `characters/hist-015/vigilante/vigilante-base.png` | PNG con alfa, 1024 × 1536. |
| JMP | `key JMP/base.png` | `characters/hist-015/jose-maria-pesebre/jose-maria-pesebre-base.png` | PNG con alfa, 1254 × 1254. |
| VIG-S1 / VIG-S2 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/vigilante/s1/`, `s2/` | Cuadros de 1024 × 1536. `afuera` cambia 36,8 %; ver §3. |
| PAST-S1 / S2 / S3 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/pastores/s1/`, `s2/`, `s3/` | Cuadros de 1254 × 1254. Cambios grandes en poses de brazos, miradas y cobertura ante la luz; ver §3. |
| PASTL-S1 | `sprites --grid 2x2 --scale 2 --no-align` | `characters/hist-015/pastores/camino/s1/` | Cuadros de 1254 × 1254. Ciclo de pasos sin registro; cambios de 50–53 % esperables por el movimiento amplio. |
| PUEBLO-M | `sprites --grid 2x2 --scale 2` | `characters/hist-015/pueblo-maravillado/` | Cuadros de 1254 × 1254. `se-miran` cambia 35,3 %; ver §3. |
| JMP-S1 | `sprites --grid 2x2 --scale 2` | `characters/hist-015/jose-maria-pesebre/s1/` | Cuadros de 1254 × 1254; cambios de 1,5–10,2 %. |
| FV | `layers --size 1440x2560 --depths 0.4,1,1.2` | `backgrounds/hist-015-porteria/` | Full-reference y tres capas. `l0` y `l1` no registraron con `full`; se dejaron sin mover. Prueba de parallax en `_qa/hist-015-porteria-parallax.mp4`. |
| FC | `layers --size 1680x2520 --depths 0.3,1` | `backgrounds/hist-015-campo-pastores/` | Full-reference y dos capas. `l0` no registró con `full`; se dejó sin mover. Diferencia de la composición apilada: 0,023. Prueba de parallax en `_qa/hist-015-campo-pastores-parallax.mp4`. |
| BELEN-N | `layers --size 1224x2176` | `backgrounds/hist-015-belen-pesebre/` | Escena opaca de capa única con niño visible; diferencia de comparación sin capas: 0,240. |
| CALLE | `layers --size 1620x2160` | `backgrounds/hist-015-calle-amanecer/` | Placa opaca reutilizada de HIST-010; no tiene capas separables. |
| ANG / HUESTES | Copia íntegra, sin recorte | `characters/angel/angel-luz-hist-015.png`, `characters/angel/huestes-luz-hist-015.png` | PNG sobre negro para mezcla `screen`. |
| COVER | Copia íntegra, sin componer | `concepts/episodes/pastores/instagram-cover-guide.png` | Guía de composición; la portada final se compone en Remotion. |

Las hojas se ampliaron ×2 en la salida de preproducción. El original de las hojas de 1254 × 1254 tiene celdas de 627 px; las de 1024 × 1536, de 512 × 768 px. El escalado permite probar el animatic, pero no recupera detalle y se puede ver blando en pantalla completa.

## 3. QA y decisiones pendientes

**QA de personajes:**

- VIG-S1: `afuera` cambia 36,8 % respecto al cuadro anterior. Propuesta: probarlo como corte de pose; si se busca continuidad suave, regenerar esa hoja con el vigilante en la misma escala y posición.
- PAST-S1: `alzan` cambia 47,4 % y `temor` 74,8 %; el registro de `temor` falló. PAST-S2: `asombro` cambia 40,9 %. PAST-S3: `alzan` y `alaban` cambian 76 % y el registro de `alzan` falló. Propuesta: usar estos estados como cortes/poses sostenidas; si se quiere un gesto continuo, regenerar las hojas con cambios más pequeños entre celdas.
- PUEBLO-M: `se-miran` cambia 35,3 %. Propuesta: probar como corte o regenerar la hoja con menos cambio de cuerpo.
- PASTL-S1: las diferencias de 50–53 % corresponden al ciclo de caminar y se procesó sin alinear para conservar el apoyo de los pies. Revisar el loop en el plano.
- JMP-S1 y VIG-S2 no dieron avisos de cambio mayores a 30 %.

**QA de fondos:**

- FV: las capas `l0` y `l1` se conservaron en su posición porque no registraron contra la escena completa. La composición apilada se parece a la referencia; revisar el parallax antes del plan.
- FC: `l0` se conservó sin mover; la diferencia apilada es baja (0,023). Revisar la prueba de paneo.
- BELEN-N funciona como placa opaca; el niño se distingue dentro del pesebre.
- CALLE funciona como placa opaca reutilizada. La diferencia de 0,338 de la prueba vacía es esperada al no tener capas.

**Hojas QA:** `VIG/_qa/s1-qa.png`, `VIG/_qa/s2-qa.png`, `PAST/_qa/s1-qa.png`, `PAST/_qa/s2-qa.png`, `PAST/_qa/s3-qa.png`, `PASTL/_qa/s1-qa.png`, `PUEBLO/_qa/pueblo-maravillado-qa.png`, `JMP/_qa/s1-qa.png`, y `FV/`, `FC/`, `BELEN/`, `CALLE/_qa/`.

**Videos de gesto** (3,2 s cada uno): [`vigilante-s1.mp4`](../../art-inbox/hist-015/_review/vigilante-s1.mp4), [`vigilante-s2.mp4`](../../art-inbox/hist-015/_review/vigilante-s2.mp4), [`pastores-s1.mp4`](../../art-inbox/hist-015/_review/pastores-s1.mp4), [`pastores-s2.mp4`](../../art-inbox/hist-015/_review/pastores-s2.mp4), [`pastores-s3.mp4`](../../art-inbox/hist-015/_review/pastores-s3.mp4), [`pastores-caminata.mp4`](../../art-inbox/hist-015/_review/pastores-caminata.mp4), [`pueblo.mp4`](../../art-inbox/hist-015/_review/pueblo.mp4) y [`jose-maria.mp4`](../../art-inbox/hist-015/_review/jose-maria.mp4).

## 4. Hoja de animación provisional

El checklist propone unos 40 s con sting. Estos rangos son estimados a 30 fps y deben ajustarse con los 12 audios Fish y sus `.words.json`; no se declara sincronía por palabra mientras falte la voz.

| Plano | Rango provisional | Cuadro(s) / recurso | Nota |
|---|---:|---|---|
| M1 | 0–105 | VIG-S1; FV full + l2; figura pastor HIST-010 | Gancho. |
| P2 | 105–195 | PAST base; FC full | Establecimiento del campo. |
| P3 | 195–270 | PAST-S1 velan/blink | Inicio del gesto. |
| P4 | 270–375 | PAST-S1 alzan/temor; ANG sobre FC | Usar cortes si la QA no da continuidad. |
| P5 | 375–540 | PAST-S2; ANG; cita Lc 2:10-11 | La cita va en voz narradora. |
| P6 | 540–615 | BELEN-N | Inserto al pesebre. |
| P7 | 615–735 | PAST-S2; HUESTES/partículas | Cita Lc 2:14; composición en screen. |
| P8 | 735–810 | PASTL base o PASTL-S1 | Revisar el ciclo de pasos. |
| P9 | 810–900 | PASTA + JMP/JMP-S1 + BELEN-N | La escena de pastores junto al pesebre. |
| P10 | 900–975 | CALLE + PUEBLO-M | Vecinos oyen y se maravillan. |
| P11 | 975–1050 | PAST-S3 | Vuelven glorificando. |
| M2 | 1050–1200 | VIG-S2; FV; figura pastor; sting | Remate y bucle. |

## 5. Pendientes

1. La persona revisa las hojas QA, las pruebas de fondos y los ocho videos de gesto; decide si acepta los saltos grandes como cortes o pide regenerar gestos concretos. Hasta esa revisión, las piezas procesadas permanecen en `review`.
2. Falta que la persona genere y descargue los 12 audios de Fish; después se miden y se sustituyen los rangos provisionales por tiempos anclados a las palabras.
3. Faltan elegir/confirmar música y efectos, con licencias registradas en `docs/youtube/MUSICA.md`.
4. No hay plan ni animatic todavía. Tras aprobar las piezas de QA y completar la voz para el objetivo elegido, sigue `$ismv-preparar HIST-015`.
