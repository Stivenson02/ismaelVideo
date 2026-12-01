# HIST-014 — Registro de preproducción de artes

**Fecha:** 2026-11-27 · **Aprobación de artes crudos:** dada por la persona el 2026-11-27.  
**Estado de los derivados:** `review` (no `final`). Este registro cubre preparación visual; falta la voz para medir tiempos y terminar la hoja de animación.

## Entradas y auditoría

Se recibieron los 17 artes de la lista de generación en `art-inbox/hist-014/`. Se procesó la hoja original `mano-s2.png`; `mano-s2-v2.png` se conserva como comparación y no se instaló en la biblioteca porque incluye elementos del escritorio en las celdas. La base de María (`art-inbox/hist-010/MARIA/base.png`) y el taller/calle ya procesados de HIST-010 se reutilizan; no se duplicaron ni sobrescribieron.

`python tools/ismv_prep.py audit` confirmó:

- Bases y hojas de personajes/manos: croma verde liso y recortable.
- `FC/full.png` (1086 × 1448): placa opaca; `FC/l0.png` opaca; `FC/l1.png` y `FC/l2.png` con croma recortable.
- `FH/full.png`: 941 × 1672, placa opaca, menor que el lienzo previsto.
- `LUZ/luz.png`: 1024 × 1536, fondo negro; se conserva para mezcla `screen`.
- `COVER/cover-guia.png`: 992 × 1586, guía opaca, menor que 9:16 y que el tamaño de publicación.

## Destinos preparados

| Recurso | Destino en `public/assets/` | Resultado |
|---|---|---|
| Gabriel base y espalda | `characters/gabriel/base.png`, `espalda.png` | Croma retirado; 1024 × 1536. |
| Gabriel S1 | `characters/gabriel/s1/` | 4 PNG RGBA y `s1.set.json`; 512 × 768 por cuadro. Cambios entre cuadros de 9,9 %, 22,6 % y 11,2 %. |
| Primer plano de María | `characters/maria/primer-plano/base.png` | Croma retirado; 1024 × 1536. La base de cuerpo medio ya existía en `characters/maria/base.png`. |
| María S1 y S2 | `characters/maria/hist-014/{s1,s2}/` | 4 PNG RGBA y manifiesto por set; 512 × 768 por cuadro. |
| Primer plano de María, S1 y S2 | `characters/maria/primer-plano/{s1,s2}/` | 4 PNG RGBA y manifiesto por set; 512 × 768 por cuadro. |
| Luz de Gabriel | `characters/gabriel/luz-hist-014.png` | Copiada sobre negro, sin recorte. |
| Escritorio FH | `backgrounds/hist-014-escritorio-noche/` | Placa opaca ajustada al lienzo 1440 × 2560; no hay capas. |
| Casa FC | `backgrounds/nazaret-casa-maria/` | Full + capas en lienzo 1680 × 2240; diferencia apilada vs referencia 2,8 %. `l0` no se pudo registrar con `full` y quedó sin mover; revisar la correspondencia visual antes del parallax. |
| Mano S1 y S2 | `props/hist-014/{mano-s1,mano-s2}/` | 4 PNG RGBA y manifiesto por set; 512 × 768 por cuadro. |
| Guía COVER | `concepts/episodes/maria/instagram-cover-guide.png` | Copiada tal cual; aún no es la portada final de redes. |

## QA de hojas

Las siete hojas de QA y sus vistas previas a 12 fps están en `art-inbox/hist-014/*/_qa/`.

- **GAB-S1:** cambios por debajo de 30 %; celdas pequeñas para pantalla completa.
- **MARIA-S1:** 42,9 % y 34,0 % de cambio; el salto se ve en `inquieta` y su parpadeo.
- **MARIA-S2:** 32,9 % y 48,8 % de cambio; el cinturón ocre añadido por el generador se mantiene en los cuadros.
- **MARIAC-S1:** cambios hasta 22,2 %; celdas pequeñas.
- **MARIAC-S2:** 45,6 % al levantar la mirada; los demás cambios son menores.
- **MANO-S1:** el registro falla en `duda` y `suelta`; son movimientos de mano que se desplazan y deben revisarse con la vista previa.
- **MANO-S2:** el registro falla en tres cuadros; cambios de 31,1 % y 32,9 %. La mano y el lápiz no mantienen del todo la posición de S1. La v2 añade objetos modernos ajenos a las celdas, por eso no reemplaza a la primera.

**Límite común:** todas las celdas son 512 × 768; sirven para un animatic controlado, pero se verán suaves en plano de pantalla completa. Para el video final, ampliar las hojas ×2 (asumiendo pérdida de nitidez) o regenerarlas en mayor resolución. Mantener los derivados en `review` hasta elegir qué saltos se aceptan, qué sets se limitan a cuadros concretos y cuáles se regeneran.

## Pendiente

1. La persona revisa los derivados y sus hojas QA; aún no se marcan `animatic` ni `final`.
2. Faltan los 11 audios de Fish en `public/assets/audio/narration/` y sus `.words.json`. Cuando estén, medir duración y pausas, actualizar tiempos y completar la hoja de animación.
3. Elegir música y efectos pendientes según `14-maria-recursos.md` §8. La portada final se compone aparte en Remotion con título, «Lucas 1» y símbolo oficial.
4. No se modificó `src/`, no se generó voz/música/sonidos, no se arrancó ningún servidor.
