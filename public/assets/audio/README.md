# Audio local

Carpeta para narraciones, música, efectos y notas de pronunciación. **Proveedor fijo de narración para los videos de Ismael:** [Fish Audio, texto a voz](https://fish.audio/es/app/text-to-speech/), elegido por la persona después de HIST-001. Usar esta misma herramienta en HIST-002 y en las siguientes historias; la voz concreta y su interpretación pueden decidirse por episodio.

Guardar cada generación descargada como archivo local del episodio. Conservar una copia de referencia para montar y medir tiempos, y distinguirla de la versión final aprobada. Anotar voz usada, fecha de generación, plan/cuenta, archivo original y derechos aplicables. HIST-001 tiene una voz Fish de referencia; la voz de publicación sigue pendiente de derechos comerciales.

Los archivos de audio (`.mp3`, `.wav` y otros formatos comunes) y video (`.mp4`, `.mov`, `.webm` y otros formatos comunes) se conservan solo en la copia local y están excluidos de Git. Las imágenes sí se versionan. Los archivos `.words.json` de `narration/` también se conservan en Git porque guardan los tiempos por palabra usados en subtítulos y montaje.

**Publicación:** la [tabla de planes de Fish](https://fish.audio/es/plan/) menciona “uso comercial” para el plan gratuito, pero la FAQ de esa misma página limita el contenido gratuito a proyectos personales y no comerciales. Los [términos](https://fish.audio/terms/) también reservan el uso comercial para servicios pagados. Por esa contradicción, una generación gratuita sirve como referencia interna, pero no se marca como publicable hasta confirmar el permiso aplicable o regenerarla en Fish con un plan y una voz que otorguen derechos claros. Revisar las condiciones vigentes antes de cada entrega.

**Comprobación del 2026-11-20** ([términos](https://fish.audio/terms/) vigentes desde el 2024-08-18 y [planes y FAQ](https://fish.audio/plan/)):
- Sin plan pago, lo generado es para uso interno, personal y no comercial. Con plan pago, los términos dan licencia de uso comercial.
- La FAQ limita el uso comercial de Premium a las voces verificadas "que te pertenecen". Los términos no dicen nada sobre las voces de la comunidad.
- Que una voz sea "de uso libre" cubre la voz, no la cuenta: con la cuenta gratuita, el audio sigue siendo no comercial.
- Los términos piden declarar que el contenido se creó con IA cuando se distribuye, así que el copy de cada video lleva una línea que lo dice.
- Antes de publicar con voces de la comunidad, confirmarlo con el soporte de Fish.
- **Decisión de la persona (2026-11-20, HIST-004; extendida ese día a HIST-001 y HIST-002):** indica que ya subió de plan la cuenta de Fish (plan por registrar) y que las voces que usa son públicas, así que da por resuelto el permiso y publica con los audios actuales. Es un riesgo que asume la persona: no se confirmó con el soporte de Fish y los 10 audios se generaron con la cuenta gratuita.
- **Modo narrador (2026-11-20):** los videos usan **una sola voz narradora**; los personajes no tienen voz propia y las citas las dice el narrador. Así se registra y se licencia una sola voz por video. HIST-004 se dejó como estaba (dos voces de cita ya aprobadas).

Esto no es asesoría legal.

El archivo `sfx/mixkit-orchestral-happy-prompt-636.wav` es el sonido elegido para el cierre recurrente de marca. El original dura 4,05 s y se conserva intacto. La copia de uso es `sfx/ismael-outro-sting.wav` (2,90 s, salida coseno desde 2,30 s), que reproduce la placa común. Fuente: Mixkit, [licencia de efectos gratuitos](https://mixkit.co/license/modal/sfxFree/).

No usar Kokoro.js, Piper ni otro proveedor como opción automática para la narración de nuevos episodios. Cualquier cambio de herramienta requiere una decisión nueva de la persona.
