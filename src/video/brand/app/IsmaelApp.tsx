import type React from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import type { Guide, Passage } from './content';
import { ALBA, SANS, SCREEN_H, SCREEN_W, SERIF } from './theme';

/**
 * Pantallas recreadas de la app de Ismael para los insertos de los videos (testimonios y la serie de Ana).
 *
 * Son una réplica fiel del diseño de la app (rama dev de `../ismael`, 2026-11-23): pantalla del Día con la lectura
 * (`EntryEditor` → «Lee tu pasaje») y la guía de Ismael («Reflexión y oración de Ismael»). Cuenta de demostración:
 * sin foto, sin saldo de créditos y sin datos de nadie. Todo se dibuja a 390 × 844 px lógicos y se escala.
 * Reglas de uso: docs/testimonios/README.md («La app de Ismael en los testimonios»).
 */

const ICON = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

// ---------------------------------------------------------------- marco de la app

const StatusBar: React.FC<{ hora: string }> = ({ hora }) => (
  <div
    style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 28, zIndex: 40, background: ALBA.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px',
      fontFamily: SANS, fontSize: 13, fontWeight: 600, color: ALBA.ink,
    }}
  >
    <span>{hora}</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {/* Señal */}
      <svg width="16" height="12" viewBox="0 0 16 12">
        <rect x="0" y="8" width="3" height="4" rx="0.8" fill={ALBA.ink} />
        <rect x="4.3" y="5.5" width="3" height="6.5" rx="0.8" fill={ALBA.ink} />
        <rect x="8.6" y="3" width="3" height="9" rx="0.8" fill={ALBA.ink} />
        <rect x="12.9" y="0" width="3" height="12" rx="0.8" fill={ALBA.ink} />
      </svg>
      {/* Wifi */}
      <svg width="16" height="12" viewBox="0 0 24 18" {...ICON} stroke={ALBA.ink} strokeWidth={2.6}>
        <path d="M2 6.5a15 15 0 0 1 20 0" />
        <path d="M5.5 10.2a10 10 0 0 1 13 0" />
        <path d="M9 13.8a5 5 0 0 1 6 0" />
        <circle cx="12" cy="16.6" r="0.9" fill={ALBA.ink} />
      </svg>
      {/* Batería */}
      <svg width="24" height="12" viewBox="0 0 24 12">
        <rect x="0.6" y="0.6" width="20" height="10.8" rx="2.6" fill="none" stroke={ALBA.ink} strokeWidth="1.2" opacity="0.5" />
        <rect x="2.4" y="2.4" width="14" height="7.2" rx="1.4" fill={ALBA.ink} />
        <rect x="21.6" y="3.8" width="1.8" height="4.4" rx="0.9" fill={ALBA.ink} opacity="0.5" />
      </svg>
    </span>
  </div>
);

/** Encabezado fijo de la app: logo, nombre, avisos y cuenta (src/app/(app)/layout.tsx). Sin saldo de créditos. */
const AppHeader: React.FC = () => (
  <div
    style={{
      position: 'absolute', top: 28, left: 0, right: 0, zIndex: 30, background: ALBA.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px 8px',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Img src={staticFile('assets/brand/ismael-symbol.png')} style={{ height: 32, width: 'auto' }} />
      <span style={{ fontFamily: SERIF, fontSize: 20, lineHeight: '28px', fontWeight: 600, color: ALBA.primary }}>Ismael</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <span style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ALBA.muted }}>
        <svg width="24" height="24" viewBox="0 0 24 24" {...ICON} strokeWidth={1.8}>
          <path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8L6 17Z" />
          <path d="M10 20a2 2 0 0 0 4 0" />
        </svg>
      </span>
      {/* Cuenta de demostración: sin foto. */}
      <span style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span
          style={{
            width: 36, height: 36, borderRadius: 999, background: ALBA.primarySoft, color: ALBA.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" {...ICON} strokeWidth={1.8}>
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 19.5c1.2-3.3 4-5 7-5s5.8 1.7 7 5" />
          </svg>
        </span>
      </span>
    </div>
  </div>
);

type NavKey = 'inicio' | 'hoy' | 'news' | 'tesoros' | 'planes';
const NAV: { key: NavKey; label: string; paths: string[] }[] = [
  { key: 'inicio', label: 'Inicio', paths: ['M4 11.5 12 5l8 6.5', 'M6 10.5V19h12v-8.5'] },
  { key: 'hoy', label: 'Hoy', paths: ['M12 20V8', 'M12 9c-1.6-1.2-4-1.4-5.5-.7v10c1.5-.7 3.9-.5 5.5.7', 'M12 9c1.6-1.2 4-1.4 5.5-.7v10c-1.5-.7-3.9-.5-5.5.7'] },
  { key: 'news', label: 'News', paths: ['M4 5.5h12a1 1 0 0 1 1 1V19H6a2 2 0 0 1-2-2V5.5Z', 'M17 9h3v8a2 2 0 0 1-2 2h-1M7.5 9h6M7.5 12.5h6M7.5 16h3'] },
  { key: 'tesoros', label: 'Tesoros', paths: ['M6.5 4h11L21 9.5 12 20 3 9.5 6.5 4Z', 'M3 9.5h18M9.5 4 8 9.5 12 20l4-10.5L14.5 4'] },
  { key: 'planes', label: 'Planes', paths: ['M5 6h14M5 12h14M5 18h9', 'm17 17 1.5 1.5L21 16'] },
];

/** Menú de abajo (src/components/BottomNav.tsx): pastilla verde en la pestaña activa. */
const BottomNav: React.FC<{ active: NavKey }> = ({ active }) => (
  <div
    style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 30, background: ALBA.surface95,
      borderTop: `1px solid ${ALBA.line}`, paddingBottom: 14, display: 'flex',
    }}
  >
    {NAV.map((it) => {
      const on = it.key === active;
      return (
        <div
          key={it.key}
          style={{
            flex: 1, minHeight: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
            fontFamily: SANS, fontSize: 11, fontWeight: on ? 600 : 500, color: on ? ALBA.primary : ALBA.muted,
          }}
        >
          <span
            style={{
              width: 56, height: 32, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: on ? ALBA.primary : 'transparent', color: on ? ALBA.primaryInk : ALBA.muted,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" {...ICON} strokeWidth={1.8}>
              {it.paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </span>
          {it.label}
        </div>
      );
    })}
  </div>
);

/**
 * Pantalla completa de la app (390 × 844 lógicos): barra de estado, encabezado fijo, contenido que se desplaza
 * (`scrollY`) y menú de abajo.
 */
export const AppScreen: React.FC<{ hora?: string; nav?: NavKey; scrollY?: number; children: React.ReactNode }> = ({
  hora = '6:15',
  nav = 'hoy',
  scrollY = 0,
  children,
}) => (
  <div
    style={{
      position: 'relative', width: SCREEN_W, height: SCREEN_H, overflow: 'hidden', background: ALBA.bg,
      fontFamily: SANS, color: ALBA.ink, WebkitFontSmoothing: 'antialiased',
    }}
  >
    <div style={{ position: 'absolute', top: 100, left: 0, right: 0, padding: '8px 20px 112px', transform: `translateY(${-scrollY}px)` }}>
      {children}
    </div>
    <StatusBar hora={hora} />
    <AppHeader />
    <BottomNav active={nav} />
  </div>
);

// ---------------------------------------------------------------- piezas del Día

const Arrow: React.FC<{ dir: 'left' | 'right'; faded?: boolean }> = ({ dir, faded }) => (
  <span
    style={{
      width: 40, height: 40, flexShrink: 0, borderRadius: 999, background: ALBA.surface2, fontSize: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: faded ? 0.3 : 1,
    }}
  >
    {dir === 'left' ? '‹' : '›'}
  </span>
);

/** Encabezado del devocional de hoy (src/components/DayHeader.tsx). */
const DayHeader: React.FC<{ fecha: string }> = ({ fecha }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <Arrow dir="left" />
    <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
      <p style={{ margin: 0, fontSize: 12, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.025em', textTransform: 'uppercase', color: ALBA.muted }}>
        Hoy
      </p>
      <h1 style={{ margin: 0, fontFamily: SERIF, fontSize: 18, lineHeight: 1.375, fontWeight: 600 }}>{fecha}</h1>
    </div>
    <Arrow dir="right" faded />
  </div>
);

/** Pestañas del día (src/components/DayTabs.tsx), con «Devocional» activa. */
const DayTabs: React.FC = () => (
  <div style={{ display: 'flex', gap: 4, borderRadius: 12, background: ALBA.surface2, padding: 4 }}>
    {['Devocional', 'Reunión', 'Grupo', 'Clase'].map((t, i) => (
      <span
        key={t}
        style={{
          flex: 1, minHeight: 44, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, lineHeight: '20px', fontWeight: 600,
          ...(i === 0
            ? { background: ALBA.surface, color: ALBA.primary, boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)' }
            : { color: ALBA.muted }),
        }}
      >
        {t}
      </span>
    ))}
  </div>
);

/** Título de paso con su número en un círculo (StepTitle). */
const StepTitle: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, lineHeight: '24px', fontWeight: 600, color: ALBA.ink }}>
    <span
      style={{
        width: 28, height: 28, flexShrink: 0, borderRadius: 999, background: ALBA.primary, color: ALBA.primaryInk,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700,
      }}
    >
      {n}
    </span>
    {children}
  </span>
);

/** Botón «Escuchar…» en reposo (src/components/Listen.tsx, pastilla). */
const ListenPill: React.FC<{ label: string; center?: boolean }> = ({ label, center }) => (
  <div style={{ display: 'flex', justifyContent: center ? 'center' : 'flex-start' }}>
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 36, borderRadius: 999, border: `1px solid ${ALBA.line}`,
        background: ALBA.surface, padding: '0 12px', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: ALBA.ink,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" {...ICON} stroke={ALBA.primary} strokeWidth={2}>
        <path d="M11 4.7 6.8 8.5H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2.8l4.2 3.8a.6.6 0 0 0 1-.4V5.1a.6.6 0 0 0-1-.4Z" />
        <path d="M16 9a5 5 0 0 1 0 6M19.4 18.4a9 9 0 0 0 0-12.8" />
      </svg>
      {label}
    </span>
  </div>
);

const Chevron: React.FC<{ dir: 'left' | 'right' }> = ({ dir }) => (
  <span
    style={{
      width: 44, height: 44, flexShrink: 0, borderRadius: 999, border: `1px solid ${ALBA.line}`, background: ALBA.surface2,
      color: ALBA.primary, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" {...ICON} strokeWidth={2.2}>
      <path d={dir === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
    </svg>
  </span>
);

/** Tarjeta del pasaje con el texto bíblico (EntryEditor → article y PassageText). */
const PassageCard: React.FC<{ passage: Passage; highlight: boolean }> = ({ passage, highlight }) => (
  <div style={{ borderRadius: 16, border: `1px solid ${ALBA.line}`, background: ALBA.surface, padding: 16 }}>
    <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
      <Chevron dir="left" />
      <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
        <h3 style={{ margin: 0, fontFamily: SERIF, fontSize: 20, lineHeight: '28px', fontWeight: 600, color: ALBA.primary }}>{passage.ref}</h3>
        <span style={{ fontSize: 12, lineHeight: '16px', color: ALBA.muted }}>{passage.version}</span>
      </div>
      <Chevron dir="right" />
    </div>
    <div style={{ marginBottom: 12 }}>
      <ListenPill label="Escuchar la lectura" center />
    </div>
    <p style={{ margin: 0, fontFamily: SERIF, fontSize: 17, lineHeight: '32px' }}>
      {passage.verses.map((v) => {
        const on = highlight && passage.highlight.includes(v.v);
        return (
          <span key={v.v}>
            <span style={on ? { background: ALBA.accentSoft, borderRadius: 4, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' } : undefined}>
              {/* Como el `sup` de Tailwind (preflight): sin altura de línea, para que no separe más esa línea. */}
              <sup style={{ marginRight: 4, fontFamily: SANS, fontSize: 11, fontWeight: 600, color: ALBA.accentInk, lineHeight: 0, position: 'relative', verticalAlign: 'baseline', top: '-0.5em' }}>{v.v}</sup>
              {v.t}
            </span>{' '}
          </span>
        );
      })}
    </p>
  </div>
);

/** Pantalla del Día con la lectura abierta (paso 1 del devocional). */
export const ReadingScreen: React.FC<{ fecha: string; passage: Passage; highlight?: boolean }> = ({ fecha, passage, highlight = true }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <DayHeader fecha={fecha} />
    <DayTabs />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <StepTitle n={1}>Lee tu pasaje</StepTitle>
        <span
          style={{
            minHeight: 44, borderRadius: 8, border: `1px solid ${ALBA.line}`, background: ALBA.surface, padding: '0 8px',
            display: 'flex', alignItems: 'center', gap: 6, fontSize: 16, color: ALBA.ink,
          }}
        >
          {passage.version}
          <svg width="14" height="14" viewBox="0 0 24 24" {...ICON} stroke={ALBA.muted} strokeWidth={2.4}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
      <PassageCard passage={passage} highlight={highlight} />
    </div>
  </div>
);

// ---------------------------------------------------------------- guía de Ismael

const Label: React.FC<{ color?: string; children: React.ReactNode }> = ({ color = ALBA.muted, children }) => (
  <h3 style={{ margin: '0 0 4px', fontSize: 12, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.025em', textTransform: 'uppercase', color }}>{children}</h3>
);

const Card: React.FC<{ tone?: 'plain' | 'accent' | 'ia'; children: React.ReactNode }> = ({ tone = 'plain', children }) => {
  const look =
    tone === 'accent'
      ? { border: `1px solid ${ALBA.accent40}`, background: ALBA.accentSoft }
      : tone === 'ia'
        ? { border: `1px solid ${ALBA.ia30}`, background: ALBA.iaSoft }
        : { border: `1px solid ${ALBA.line}`, background: ALBA.surface };
  return <div style={{ borderRadius: 16, padding: 16, ...look }}>{children}</div>;
};

const serifText = (size: number, extra?: React.CSSProperties): React.CSSProperties => ({
  margin: 0, fontFamily: SERIF, fontSize: size, lineHeight: '28px', ...extra,
});

/**
 * La guía de Ismael ya preparada (paso 2 del devocional): «Prepárame la reflexión y la oración» en la app.
 * Se muestra como si la persona hubiera bajado hasta ella. El contenido es de ejemplo (ver content.ts).
 */
export const GuideScreen: React.FC<{ guide: Guide }> = ({ guide }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <StepTitle n={2}>Reflexión y oración de Ismael</StepTitle>
    <ListenPill label="Escuchar la guía" />
    <Card>
      <Label>Contexto</Label>
      <p style={serifText(16)}>{guide.contexto}</p>
    </Card>
    <Card>
      <Label>Qué dice el pasaje</Label>
      <ol style={{ margin: '4px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {guide.puntos.map((p, i) => (
          <li key={p.titulo} style={serifText(16)}>
            <span style={{ fontWeight: 600 }}>
              {i + 1}. {p.titulo}
            </span>
            <p style={{ margin: 0 }}>{p.texto}</p>
          </li>
        ))}
      </ol>
    </Card>
    <Card>
      <Label>Para la vida</Label>
      <p style={serifText(16)}>{guide.paraLaVida}</p>
    </Card>
    <Card tone="accent">
      <Label color={ALBA.accentInk}>En resumen</Label>
      <p style={serifText(17)}>{guide.conclusion}</p>
    </Card>
    <Card tone="ia">
      <Label color={ALBA.iaInk}>Oración</Label>
      <p style={serifText(16, { fontStyle: 'italic' })}>{guide.oracion}</p>
      <p style={{ margin: '8px 0 0', fontSize: 14, fontWeight: 600, color: ALBA.iaInk, textDecoration: 'underline', textUnderlineOffset: 4 }}>
        Usar en mi reflexión
      </p>
    </Card>
    <Card>
      <Label>Para pensar</Label>
      <p style={{ margin: '0 0 12px', fontSize: 12, lineHeight: '16px', color: ALBA.muted }}>
        Toca una pregunta y Ismael te ayuda con ella, o respóndela tú en tu reflexión.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {guide.preguntas.map((q) => (
          <div key={q} style={{ display: 'flex', gap: 12, borderRadius: 12, border: `1px solid ${ALBA.ia30}`, background: ALBA.iaSoft50, padding: '10px 12px' }}>
            <span
              style={{
                marginTop: 2, width: 24, height: 24, flexShrink: 0, borderRadius: 999, background: ALBA.ia, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" {...ICON} strokeWidth={1.8}>
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
                <path d="m6.5 6.5 2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2" />
              </svg>
            </span>
            <span style={{ flex: 1, fontFamily: SERIF, fontSize: 16, lineHeight: '24px' }}>{q}</span>
          </div>
        ))}
      </div>
    </Card>
    <p style={{ margin: 0, fontSize: 12, lineHeight: '16px', color: ALBA.muted }}>Hecho con IA: contrástalo siempre con tu propia lectura.</p>
  </div>
);

// ---------------------------------------------------------------- uso en video

/** Llena la composición con la pantalla escalada al ancho (para stills tipo captura, p. ej. 1170 × 2532). */
export const AppStill: React.FC<React.ComponentProps<typeof AppScreen>> = (props) => {
  const { width } = useVideoConfig();
  const scale = width / SCREEN_W;
  return (
    <AbsoluteFill style={{ background: ALBA.bg }}>
      <div style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <AppScreen {...props} />
      </div>
    </AbsoluteFill>
  );
};

/** Celular con la app dentro, para el inserto del video: `width` es el ancho de la pantalla en px del video. */
export const PhoneFrame: React.FC<{ width: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ width, style, children }) => {
  const scale = width / SCREEN_W;
  const bezel = Math.round(width * 0.035);
  return (
    <div
      style={{
        width: width + bezel * 2, height: SCREEN_H * scale + bezel * 2, padding: bezel, borderRadius: width * 0.14,
        background: '#1c1b19', boxShadow: '0 30px 80px rgba(0,0,0,0.35), inset 0 0 0 2px #3a3833', ...style,
      }}
    >
      <div style={{ width, height: SCREEN_H * scale, borderRadius: width * 0.11, overflow: 'hidden', position: 'relative' }}>
        <div style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
    </div>
  );
};
