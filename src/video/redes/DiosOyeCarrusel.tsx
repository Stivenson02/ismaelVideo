import { AbsoluteFill, Img, staticFile } from 'remotion';
import { AMBAR, CREMA, NOCHE, SOMBRA } from '../dios-oye/brand/tokens';
import { CUENTA_IG, REDES } from './cuentas';

/**
 * Carrusel de Instagram de Dios oye, estilo «la onda que se completa» (docs/redes/CARRUSELES.md §4, §6 y §8).
 * Una lámina 1080 × 1350 por Still. Todo el texto es capa de código; los artes (R1–R5) llegan sin texto.
 * Mientras un arte no existe, se ve un marcador bien visible con su ID.
 * En los textos, `==así==` marca la frase resaltada (subrayado ámbar).
 */

export type LaminaDiosOye =
  | { tipo: 'gancho'; dolor: string; art?: string; artId: string; focusY?: number; bajar?: number }
  | { tipo: 'texto'; frase: string; cuerpo: string }
  | { tipo: 'arte'; frase: string; cuerpo: string; art?: string; artId: string; focusY?: number; bajar?: number }
  | { tipo: 'cita'; cita: string; referencia: string; cuerpo: string }
  | { tipo: 'capitulo'; frase: string; capitulo: string; programa: string; pregunta: string }
  | { tipo: 'invitacion'; art?: string; artId: string; pantalla: string; badge?: string };

export type DiosOyeCarruselProps = { cap: number; n: number; lamina: LaminaDiosOye };

const W = 1080;
const H = 1350;
const ALTURAS = [18, 34, 52, 30, 60, 26, 44, 38];

/** Convierte `==frase==` en la frase con subrayado ámbar. */
const Resaltado: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(==[^=]+==)/).map((part, i) =>
      part.startsWith('==') ? (
        <span
          key={i}
          style={{ color: CREMA, textDecorationLine: 'underline', textDecorationColor: AMBAR, textDecorationThickness: 6, textUnderlineOffset: 14, textDecorationSkipInk: 'none' }}
        >
          {part.slice(2, -2)}
        </span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

/** Azul noche con el haz de luz cálida que cae desde arriba al centro. */
const Fondo: React.FC = () => (
  <>
    <AbsoluteFill style={{ backgroundColor: NOCHE }} />
    <AbsoluteFill style={{ background: 'conic-gradient(from 180deg at 50% -8%, rgba(242,184,102,0) 160deg, rgba(242,184,102,0.30) 180deg, rgba(242,184,102,0) 200deg)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(242,184,102,0.16) 0%, rgba(13,16,36,0) 100%)' }} />
  </>
);

/** Arte 2:3 (1024 × 1536) a lo ancho; se ve la franja 4:5 centrada en `focusY`. Sin arte, un marcador. */
const Arte: React.FC<{ art?: string; artId: string; focusY?: number; left?: number; width?: number; fadeFrom?: number; fadeTo?: number; hueco?: React.CSSProperties; bajar?: number }> = ({
  art, artId, focusY = 0.5, left = 0, width = W, fadeFrom = 620, fadeTo = 900, hueco, bajar = 0,
}) => {
  const h = width * 1.5;
  // `bajar` corre el arte hacia abajo para que la cara quede bajo el antetítulo; su borde de arriba se funde.
  const top = Math.min(0, Math.max(H - h, H / 2 - focusY * h)) + bajar;
  // La máscara se mide desde el borde de la imagen: fadeFrom/fadeTo vienen en coordenadas de la lámina.
  const arriba = top > 0 ? 'rgba(0,0,0,0) 0px, #000 180px, ' : '';
  const mask = `linear-gradient(180deg, ${arriba}#000 ${fadeFrom - top}px, rgba(0,0,0,0) ${fadeTo - top}px)`;
  if (!art) {
    return (
      <div
        style={{
          position: 'absolute', left: left + 60, width: width - 120, top: 170, height: fadeFrom - 140, ...hueco, border: '4px dashed rgba(255,0,140,0.85)',
          borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
          background: 'rgba(255,0,140,0.08)', font: '700 34px Arial, sans-serif', color: 'rgba(255,120,190,1)', textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 64 }}>{artId}</div>
        <div>ARTE PENDIENTE (CODEX)</div>
        <div style={{ font: '400 24px Arial, sans-serif' }}>docs/dios-oye/nadie-me-ve-redes.md §4</div>
      </div>
    );
  }
  return (
    <Img
      src={staticFile(art)}
      style={{ position: 'absolute', left, top, width, height: h, maskImage: mask, WebkitMaskImage: mask }}
    />
  );
};

/** La onda de 8 barras: en la lámina N se encienden las N primeras; en la 8, además, el punto de luz. */
const OndaCarrusel: React.FC<{ n: number; y: number }> = ({ n, y }) => {
  const gap = 18;
  const total = ALTURAS.length * 6 + (ALTURAS.length - 1) * gap + (n >= 8 ? gap + 14 : 0);
  return (
    <svg width={total + 40} height={80} style={{ position: 'absolute', left: (W - total) / 2 - 20, top: y - 40, overflow: 'visible' }}>
      {ALTURAS.map((a, i) => (
        <rect key={i} x={20 + i * (6 + gap)} y={40 - a / 2} width={6} height={a} rx={3} fill={i < n ? AMBAR : 'rgba(255,244,230,0.18)'} />
      ))}
      {n >= 8 ? (
        <>
          <circle cx={20 + ALTURAS.length * (6 + gap) + 7} cy={40} r={18} fill={AMBAR} opacity={0.3} />
          <circle cx={20 + ALTURAS.length * (6 + gap) + 7} cy={40} r={7} fill="#ffe3b0" />
        </>
      ) : null}
    </svg>
  );
};

const Antetitulo: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', font: '700 28px Arial, sans-serif', letterSpacing: 9, color: AMBAR, textShadow: SOMBRA }}>
    {text}
  </div>
);

const Cuenta: React.FC = () => (
  <div style={{ position: 'absolute', top: 1282, left: 0, right: 0, textAlign: 'center', font: '700 22px Arial, sans-serif', letterSpacing: 2, color: 'rgba(255,244,230,0.75)' }}>
    {CUENTA_IG}
  </div>
);

const fraseStyle: React.CSSProperties = { font: 'italic 700 64px/1.12 Georgia, serif', color: CREMA, textShadow: SOMBRA, textWrap: 'balance' };
const cuerpoStyle: React.CSSProperties = { font: '400 46px/1.3 Georgia, serif', color: 'rgba(255,244,230,0.9)', textShadow: SOMBRA, textWrap: 'balance' };

/** Columna de texto centrada entre `top` y `bottom`; `align` la pega arriba, al centro o abajo. */
const Columna: React.FC<{ top: number; bottom: number; align?: 'start' | 'center' | 'end'; children: React.ReactNode }> = ({ top, bottom, align = 'center', children }) => (
  <div
    style={{
      position: 'absolute', left: 90, right: 90, top, height: bottom - top, display: 'flex', flexDirection: 'column',
      justifyContent: align === 'start' ? 'flex-start' : align === 'end' ? 'flex-end' : 'center', alignItems: 'center', textAlign: 'center',
    }}
  >
    {children}
  </div>
);

/**
 * Íconos oficiales de las redes en una sola tinta crema: los trazos de public/assets/brand/redes/*.svg
 * (Simple Icons 13.21.0, CC0, descargados el 2026-12-01), sin deformar.
 */
const ICONOS = {
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
} as const;

const IconoRed: React.FC<{ red: keyof typeof ICONOS; size: number }> = ({ red, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d={ICONOS[red]} fill={CREMA} />
  </svg>
);

/** Celular sencillo dibujado en código, con una pantalla real de la réplica de la app (1170 × 2532). */
const Celular: React.FC<{ pantalla: string; cx: number; top: number; height: number }> = ({ pantalla, cx, top, height }) => {
  const bezel = 14;
  const screenH = height - bezel * 2;
  const screenW = Math.round(screenH * (1170 / 2532));
  const w = screenW + bezel * 2;
  return (
    <div
      style={{
        position: 'absolute', left: cx - w / 2, top, width: w, height, borderRadius: 54, background: '#05060d', padding: bezel, boxSizing: 'border-box',
        transform: 'rotate(4deg)', boxShadow: '0 0 0 3px rgba(255,244,230,0.22), 0 30px 80px rgba(0,0,0,0.65), 0 0 120px rgba(242,184,102,0.18)',
      }}
    >
      <Img src={staticFile(pantalla)} style={{ width: screenW, height: screenH, borderRadius: 42, display: 'block' }} />
    </div>
  );
};

/** Insignia de Google Play: la oficial si ya está en public/; si no, el texto «Disponible en Google Play». */
const GooglePlay: React.FC<{ badge?: string }> = ({ badge }) =>
  badge ? (
    <Img src={staticFile(badge)} style={{ width: 260 }} />
  ) : (
    <div
      style={{
        width: 260, height: 78, borderRadius: 14, border: '2px solid rgba(255,244,230,0.7)', background: '#000', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', color: CREMA, lineHeight: 1.1,
      }}
    >
      <div style={{ font: '400 18px Arial, sans-serif', letterSpacing: 1 }}>DISPONIBLE EN</div>
      <div style={{ font: '700 32px Arial, sans-serif' }}>Google Play</div>
    </div>
  );

export const DiosOyeCarrusel: React.FC<DiosOyeCarruselProps> = ({ cap, n, lamina }) => {
  const ante = `DIOS OYE · CAP ${cap}`;
  return (
    <AbsoluteFill style={{ backgroundColor: NOCHE, overflow: 'hidden' }}>
      <Fondo />
      {lamina.tipo === 'gancho' ? (
        <>
          <Arte art={lamina.art} artId={lamina.artId} focusY={lamina.focusY} bajar={lamina.bajar ?? 245} fadeFrom={700} fadeTo={940} />
          <Antetitulo text={ante} />
          <Columna top={760} bottom={1150} align="center">
            <div style={{ font: 'italic 700 100px/1.05 Georgia, serif', color: CREMA, textShadow: SOMBRA, textWrap: 'balance' }}>
              «<Resaltado text={lamina.dolor} />»
            </div>
          </Columna>
          <div style={{ position: 'absolute', top: 1162, left: 0, right: 0, textAlign: 'center', font: '700 24px Arial, sans-serif', letterSpacing: 6, color: 'rgba(255,244,230,0.8)' }}>
            CAPÍTULO COMPLETO EN YOUTUBE
          </div>
        </>
      ) : null}

      {lamina.tipo === 'texto' ? (
        <>
          <Antetitulo text={ante} />
          <Columna top={200} bottom={1160}>
            <div style={fraseStyle}><Resaltado text={lamina.frase} /></div>
            <div style={{ ...cuerpoStyle, marginTop: 56 }}><Resaltado text={lamina.cuerpo} /></div>
          </Columna>
        </>
      ) : null}

      {lamina.tipo === 'arte' ? (
        <>
          <Arte art={lamina.art} artId={lamina.artId} focusY={lamina.focusY} bajar={lamina.bajar ?? 245} fadeFrom={720} fadeTo={960} />
          <Antetitulo text={ante} />
          <Columna top={700} bottom={1175} align="end">
            <div style={fraseStyle}><Resaltado text={lamina.frase} /></div>
            <div style={{ ...cuerpoStyle, marginTop: 30, fontSize: 42 }}><Resaltado text={lamina.cuerpo} /></div>
          </Columna>
        </>
      ) : null}

      {lamina.tipo === 'cita' ? (
        <>
          <Antetitulo text={ante} />
          <Columna top={200} bottom={1160}>
            <div style={{ font: 'italic 700 92px/1.1 Georgia, serif', color: CREMA, textShadow: SOMBRA, textWrap: 'balance' }}>
              «<Resaltado text={lamina.cita} />»
            </div>
            <div style={{ marginTop: 40, font: '700 28px Arial, sans-serif', letterSpacing: 6, color: AMBAR }}>{lamina.referencia}</div>
            <div style={{ width: 120, height: 2, background: 'rgba(255,244,230,0.3)', margin: '56px 0' }} />
            <div style={cuerpoStyle}><Resaltado text={lamina.cuerpo} /></div>
          </Columna>
        </>
      ) : null}

      {lamina.tipo === 'capitulo' ? (
        <>
          <Antetitulo text={ante} />
          <Columna top={200} bottom={1160}>
            <div style={fraseStyle}><Resaltado text={lamina.frase} /></div>
            <div
              style={{
                marginTop: 60, padding: '34px 44px', borderRadius: 24, border: '2px solid rgba(242,184,102,0.45)', background: 'rgba(255,244,230,0.04)',
                display: 'flex', alignItems: 'center', gap: 30, textAlign: 'left',
              }}
            >
              <svg width={84} height={84} viewBox="0 0 84 84">
                <circle cx={42} cy={42} r={40} fill="none" stroke={AMBAR} strokeWidth={3} />
                <path d="M34 26 L60 42 L34 58 Z" fill={AMBAR} />
              </svg>
              <div>
                <div style={{ font: 'italic 700 44px/1.2 Georgia, serif', color: CREMA }}>{lamina.capitulo}</div>
                <div style={{ marginTop: 8, font: '700 26px Arial, sans-serif', letterSpacing: 4, color: 'rgba(255,244,230,0.75)' }}>{lamina.programa}</div>
              </div>
            </div>
            <div style={{ marginTop: 40, font: '700 30px Arial, sans-serif', letterSpacing: 7, color: AMBAR }}>ENLACE EN LA BIO</div>
            <div style={{ ...cuerpoStyle, marginTop: 60, fontStyle: 'italic' }}>{lamina.pregunta}</div>
          </Columna>
        </>
      ) : null}

      {lamina.tipo === 'invitacion' ? (
        <>
          <Arte art={lamina.art} artId={lamina.artId} left={-120} width={760} fadeFrom={1150} fadeTo={1350} hueco={{ left: 40, width: 500, top: 400, height: 560 }} />
          {/* El personaje se funde por la derecha y por abajo con el azul noche. */}
          <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(13,16,36,0) 38%, rgba(13,16,36,0.9) 56%)' }} />
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(13,16,36,0) 66%, rgba(13,16,36,0.92) 80%)' }} />
          <div style={{ position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', font: '700 30px Arial, sans-serif', letterSpacing: 9, color: AMBAR, textShadow: SOMBRA }}>
            SÍGUENOS
          </div>
          <div style={{ position: 'absolute', top: 146, left: 80, right: 80, textAlign: 'center', font: 'italic 700 58px/1.1 Georgia, serif', color: CREMA, textShadow: SOMBRA }}>
            Para no perderte el próximo capítulo
          </div>
          <div style={{ position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center', font: '700 34px Arial, sans-serif', letterSpacing: 2, color: CREMA }}>
            {CUENTA_IG}
          </div>
          <Celular pantalla={lamina.pantalla} cx={800} top={370} height={590} />
          <div style={{ position: 'absolute', top: 990, left: 90, right: 90, textAlign: 'center', font: '400 36px/1.3 Georgia, serif', color: CREMA, textShadow: SOMBRA }}>
            Lee la Biblia, ora y sigue planes de lectura
            <br />
            en la app <Resaltado text="==Ismael==" />
          </div>
          <div style={{ position: 'absolute', top: 1112, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26 }}>
            <GooglePlay badge={lamina.badge} />
            <div style={{ font: '700 28px Arial, sans-serif', color: CREMA }}>
              Búscala como <span style={{ color: AMBAR }}>Ismael</span>
            </div>
          </div>
          <div style={{ position: 'absolute', top: 1220, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34 }}>
            {REDES.map((r) => (
              <div key={r.red} style={{ display: 'flex', alignItems: 'center', gap: 10, font: '700 22px Arial, sans-serif', color: 'rgba(255,244,230,0.85)' }}>
                <IconoRed red={r.red} size={30} />
                {r.texto}
              </div>
            ))}
          </div>
        </>
      ) : null}

      <OndaCarrusel n={n} y={lamina.tipo === 'invitacion' ? 1300 : 1230} />
      {lamina.tipo !== 'invitacion' ? <Cuenta /> : null}
    </AbsoluteFill>
  );
};
