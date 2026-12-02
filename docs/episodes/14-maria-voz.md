# HIST-014 · Guion de voz para Fish Audio

> **Guion aprobado por la persona el 2026-11-27 («Apruebo todo»).** Donde abajo dice `script-draft` o «pendiente de aprobación», ya no aplica: se puede generar arte y voz.

**Fuente:** guion v1 `script-draft` (2026-11-27) de [`14-maria.md`](14-maria.md) — **propuesta, pendiente de aprobación de la persona**. Si la persona cambia el guion, se corrige este documento antes de generar; si lo aprueba tal cual, el texto no cambia una palabra. **Herramienta:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/). **Checklist:** [`14-maria-recursos.md`](14-maria-recursos.md).

- **Total:** 107 palabras, 591 caracteres → ~39–41 s a 155–165 ppm; con el ritmo real de Joss en HIST-008, **~30 s de habla** y un Reel de ~38–40 s. Un audio por frase o tramo: así se repite solo el que salga mal y cada plano se sincroniza con su frase.
- **11 audios**, el más largo de 88 caracteres, muy por debajo del límite de Fish (~500).
- **Una sola voz narradora** (modo narrador, decisión de la persona del 2026-11-20). Las tres citas bíblicas (Lc 1:34, 1:37 y 1:38) van en audios propios, **con la misma voz**: solo cambia la interpretación, más lenta. María y Gabriel no tienen voz propia.

## Cómo generarlos

1. **Una sola voz y los mismos ajustes** (modelo, velocidad, estilo) en los 11 audios, en una misma sesión si puedes. Propuesta: **Joss**, la de HIST-004 y HIST-008; la decides tú.
2. **Pega en Fish solo el texto del bloque**, sin el número ni las notas.
3. **Escucha antes de descargar:**
   - **Nazaret:** acento en la *e* final, *Na-za-RET*.
   - **Gabriel:** *Ga-BRIEL*, dos sílabas en «briel».
   - **¿Cómo será esto?** (L06): que suene a pregunta sincera, no a reproche ni a burla.
   - **He aquí** (L10): dos palabras claras, sin unirlas; **hágase** con acento en la primera *a*.
   - Las pausas en «…» (L01 y L11). Si Fish no las hace, prueba con una coma solo en Fish y avísame.
   - Si una toma falla, genera otra; no cambies el texto.
4. **Descarga** cada audio con el nombre exacto de la tabla en `public/assets/audio/narration/` (MP3 o WAV). No hace falta recortar silencios: los mido yo.
5. **Anota la voz** en el registro del final.

## Audios

| # | Archivo | Tramo | Plano | Caracteres | Interpretación |
|---|---|---|---|---|---|
| L01 | `14-maria-L01-gancho.mp3` | Gancho moderno | M1 | 88 | Cercana e íntima, casi en confianza; pausa en «…»; «como si preguntar fuera dudar» baja, un poco culpable. |
| L02 | `14-maria-L02-puente.mp3` | Puente | P2 | 23 | Breve y cálida, con una sonrisa leve: abre la historia. |
| L03 | `14-maria-L03-conflicto.mp3` | Conflicto | P3a–P3b | 82 | Narrativa, sobria; pausa corta antes de «María», que cae clara. |
| L04 | `14-maria-L04-noticia.mp3` | Giro 1 | P4 | 88 | «Ella se inquietó» lento y bajo; el anuncio con asombro contenido; «Jesús» con peso. |
| L05 | `14-maria-L05-pregunta.mp3` | Giro 2 | P5 | 39 | «Pero» con tensión suave; queda abierto en los dos puntos. |
| L06 | `14-maria-L06-cita-lc1-34.mp3` | Cita Lc 1:34 (fragmento) | P5 | 16 | Cita textual: lenta, honesta, con verdadera pregunta; sin dramatizar. |
| L07 | `14-maria-L07-respuesta.mp3` | Respuesta | P6 | 83 | «El ángel no la regañó» con alivio y calidez; el resto sereno; queda abierto en los dos puntos. |
| L08 | `14-maria-L08-cita-lc1-37.mp3` | Cita Lc 1:37 (fragmento) | P6 | 29 | Cita textual: lenta y firme, con peso en «nada» y «Dios». |
| L09 | `14-maria-L09-entonces.mp3` | Revelación | P7 | 20 | Sereno, preparando la última cita. |
| L10 | `14-maria-L10-cita-lc1-38.mp3` | Cita Lc 1:38 | P7 | 66 | Cita textual: la más lenta y cálida del video; entrega tranquila, sin solemnidad exagerada; pausa en el punto y coma. |
| L11 | `14-maria-L11-remate.mp3` | Frase remate | M9 | 57 | Íntima y pausada, como una reflexión; pausa en «…»; «que sí» suave. Es aplicación, no cita. |

## Texto para copiar

**L01 · `14-maria-L01-gancho.mp3`**

```text
Le escribes a Dios una pregunta… y enseguida te da culpa, como si preguntar fuera dudar.
```

**L02 · `14-maria-L02-puente.mp3`**

```text
María también preguntó.
```

**L03 · `14-maria-L03-conflicto.mp3`**

```text
En Nazaret, Dios envió al ángel Gabriel a una virgen comprometida con José: María.
```

**L04 · `14-maria-L04-noticia.mp3`**

```text
Ella se inquietó. El ángel le dijo que no temiera: tendría un hijo, y lo llamaría Jesús.
```

**L05 · `14-maria-L05-pregunta.mp3`**

```text
Pero ella no entendía cómo, y preguntó:
```

**L06 · `14-maria-L06-cita-lc1-34.mp3`** — cita textual RVR1960, fragmento de Lc 1:34

```text
¿Cómo será esto?
```

**L07 · `14-maria-L07-respuesta.mp3`**

```text
El ángel no la regañó: le explicó que el Espíritu Santo vendría sobre ella, y dijo:
```

**L08 · `14-maria-L08-cita-lc1-37.mp3`** — cita textual RVR1960, fragmento de Lc 1:37 (sin el «porque» inicial)

```text
Nada hay imposible para Dios.
```

**L09 · `14-maria-L09-entonces.mp3`**

```text
Entonces María dijo:
```

**L10 · `14-maria-L10-cita-lc1-38.mp3`** — cita textual RVR1960, Lc 1:38 (hasta «palabra»)

```text
He aquí la sierva del Señor; hágase conmigo conforme a tu palabra.
```

**L11 · `14-maria-L11-remate.mp3`** — frase remate (aplicación, no cita)

```text
Puedes preguntarle a Dios cómo… y aun así decirle que sí.
```

Las comillas « » del guion marcan las citas en pantalla y no se pegan en Fish. En L08 la mayúscula inicial y el punto final solo ayudan a que Fish entone una frase completa; en pantalla la cita va como fragmento («nada hay imposible para Dios»).

## Lo que no se graba

Son textos en pantalla, compuestos en Remotion: el título **«¿Se vale preguntarle a Dios?»**, la pregunta manuscrita del cuaderno *«Dios, ¿cómo va a salir esto?»* y el *«Sí.»* del final, **«Lucas 1»** y las referencias **Lc 1:34 · Lc 1:37 · Lc 1:38**. La frase remate se dice (L11) y además se escribe en pantalla, sin subtítulo aparte. El silencio del tramo 8 (el ángel se va) no tiene voz.

## Si la voz dura demasiado

Primero se mide la voz real. Si hay que recortar, el guion propone estos recortes, en este orden, y solo se regenera el audio afectado:

1. **L01:** «y enseguida te da culpa» → «y te da culpa» (−1 palabra).
2. **L07:** «El ángel no la regañó: le explicó que el Espíritu Santo vendría sobre ella, y dijo:» → «El ángel no la regañó; le respondió:» (−9 palabras).

No se recortan las citas ni la frase remate.

## Registro de la voz (lo completas tú)

| Dato | Valor |
|---|---|
| Voz de Fish (nombre y enlace o ID) | Joss (la misma de HIST-004 y 008 a 011), en los 11 audios |
| Modelo / ajustes | (por completar) |
| Fecha de generación | 2026-12-01 (15:23–15:26), movidos a `public/assets/audio/narration/14-maria-L01…L11`. **Medida: 38,1 s de voz** (`.words.json` junto a cada audio). Los 11 dicen su frase, revisados por transcripción. L06 «¿Cómo será esto?» sale rápida (0,76 s): se le da aire en el montaje; si al oírla se siente apurada, se regenera |
| Plan / cuenta (gratis o pago) | (por completar) |
| ¿Permite uso comercial? | La persona da por resuelto el permiso de las voces públicas de Fish que usa (decisión del 2026-11-20, HIST-004). Se registra igual el plan, y el riesgo queda anotado en `public/assets/audio/README.md`. El copy declara que el contenido se hizo con IA |

## Después (preproducción)

Con los 11 archivos en `public/assets/audio/narration/`:

```bash
python tools/ismv_prep.py voz public/assets/audio/narration/14-maria-*.mp3
```

Eso deja un `.words.json` junto a cada audio con el inicio y el fin de cada palabra. Con esos tiempos se arma la hoja de animación. El texto de los subtítulos sale de este guion, no de la transcripción automática.
