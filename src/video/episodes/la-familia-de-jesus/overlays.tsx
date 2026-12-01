import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { cameraAt, clampToCover, type Camera } from '../../stage/camera';
import { FOTO, MANOS_S1, MEDALLIONS, PHONE, PHONE_SCREEN, ROLLO, TREE_CAMERAS, ARBOL, VIEW, type Medallion } from './shots';

// HIST-009 · efectos propios hechos en código (plan, «Piezas que necesitan un ajuste en código»):
// celular con la foto y la interfaz de recorte (G1, P7), revelado del pergamino (P2), luz de los medallones
// (P2, P3, P5a, P6a), nombres con tinta (P6a), iris (P3 → P4a, P6a → P6b) y disolvencia luminosa (P6b → P7).
// Todo se deriva del cuadro global que recibe cada componente. src/video/stage/ no cambia.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const smooth = Easing.inOut(Easing.cubic);
export const ACCENT = '#e6c58c';
const INK_STROKE = '0 0 2px #3a1a08, 0 0 6px rgba(40, 18, 6, 0.95), 0 2px 10px rgba(20, 8, 2, 0.9)';

const ramp = (f: number, a: number, b: number, from = 0, to = 1, ease = false) =>
  interpolate(f, [a, b], [from, to], ease ? { ...clamp, easing: smooth } : clamp);

// ------------------------------------------------------------------ celular, foto e interfaz de recorte

type Cut = [frame: number, name: string];
const HOOK_CUTS: Cut[] = [[0, 'reposo'], [66, 'toca-esquina'], [104, 'arrastra']];
const CLOSING_CUTS: Cut[] = [[1187, 'pulgar-arriba'], [1252, 'toca-esquina'], [1271, 'reposo']];

/** Escala de la foto: px de pantalla por px de la FOTO. */
const PHOTO_K = PHONE_SCREEN.photo.size / FOTO.size;
const photoX = (px: number) => PHONE_SCREEN.photo.left + px * PHOTO_K;

/** Estado de la interfaz en un cuadro global: borde derecho visible, borde del marco, franja oscura, esquinas y brillo. */
const cropState = (f: number) => {
  if (f < 1100) {
    // G1: esquinas en «foto» (29); el marco se cierra 104–124 hacia x = 980; la franja se oscurece y desaparece en 124.
    const frameRight = ramp(f, 104, 124, FOTO.size, FOTO.cropX, true);
    return {
      visibleRight: f < 124 ? FOTO.size : FOTO.cropX,
      frameRight,
      strip: ramp(f, 104, 112, 0, 0.62),
      corners: ramp(f, 29, 34),
      glow: 0,
    };
  }
  // P7: la foto recortada; esquinas en 1252 (toca la esquina); deshacer 1271–1287; brillo cálido en 1287.
  const right = ramp(f, 1271, 1287, FOTO.cropX, FOTO.size, true);
  return {
    visibleRight: right,
    frameRight: right,
    strip: 0,
    corners: Math.min(ramp(f, 1252, 1256), ramp(f, 1296, 1306, 1, 0)),
    glow: Math.min(ramp(f, 1285, 1291), ramp(f, 1291, 1318, 1, 0)),
  };
};

const Corner: React.FC<{ x: number; y: number; dx: 1 | -1; dy: 1 | -1 }> = ({ x, y, dx, dy }) => {
  const L = 34;
  const T = 7;
  return (
    <>
      <div style={{ position: 'absolute', left: dx > 0 ? x - T / 2 : x - L + T / 2, top: y - T / 2, width: L, height: T, background: '#fff', borderRadius: 2 }} />
      <div style={{ position: 'absolute', left: x - T / 2, top: dy > 0 ? y - T / 2 : y - L + T / 2, width: T, height: L, background: '#fff', borderRadius: 2 }} />
    </>
  );
};

const spriteSrc = (name: string) => staticFile(`${MANOS_S1.dir}/${MANOS_S1.prefix}-${name}.png`);

/** El celular de G1 y P7: pantalla oscura, la FOTO, la interfaz de recorte y MANOS-S1 encima. No sigue a la cámara. */
export const Phone: React.FC<{ frame: number }> = ({ frame }) => {
  const s = cropState(frame);
  const cuts = frame < 1100 ? HOOK_CUTS : CLOSING_CUTS;
  const cut = [...cuts].reverse().find(([f]) => f <= frame) ?? cuts[0];
  const { photo } = PHONE_SCREEN;
  const top = photo.top;
  const bottom = photo.top + photo.size;
  const left = photoX(0);
  const frameRight = photoX(s.frameRight);
  const k = PHONE.k;
  return (
    <AbsoluteFill>
      {/* Pantalla (un poco mayor que el hueco: el marco del dibujo tapa las esquinas). */}
      <div style={{ position: 'absolute', left: PHONE_SCREEN.left - 6, top: PHONE_SCREEN.top - 6, width: PHONE_SCREEN.width + 12, height: PHONE_SCREEN.height + 12, background: '#0c0b0d', borderRadius: 34 }} />
      {/* Foto, recortada en `visibleRight` (no se recentra). */}
      <div style={{ position: 'absolute', left, top, width: photoX(s.visibleRight) - left, height: photo.size, overflow: 'hidden' }}>
        <Img src={staticFile(FOTO.src)} style={{ position: 'absolute', left: 0, top: 0, width: photo.size, height: photo.size, maxWidth: 'none' }} />
      </div>
      {/* Franja que queda fuera del marco mientras se cierra. */}
      {s.strip > 0 && s.visibleRight > s.frameRight ? (
        <div style={{ position: 'absolute', left: frameRight, top, width: photoX(s.visibleRight) - frameRight, height: photo.size, background: `rgba(8, 8, 10, ${s.strip})` }} />
      ) : null}
      {/* Marco de recorte: borde fino y cuatro esquinas blancas. */}
      {s.corners > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: s.corners }}>
          <div style={{ position: 'absolute', left, top, width: frameRight - left, height: photo.size, border: '2px solid rgba(255,255,255,0.85)', boxSizing: 'border-box' }} />
          <Corner x={left} y={top} dx={1} dy={1} />
          <Corner x={frameRight} y={top} dx={-1} dy={1} />
          <Corner x={left} y={bottom} dx={1} dy={-1} />
          <Corner x={frameRight} y={bottom} dx={-1} dy={-1} />
        </div>
      ) : null}
      {/* Brillo cálido sobre la foto completa en «familias» (1287). */}
      {s.glow > 0 ? (
        <div style={{ position: 'absolute', left, top, width: photo.size, height: photo.size, opacity: s.glow, mixBlendMode: 'screen', background: 'radial-gradient(circle at 50% 50%, rgba(255, 214, 150, 0.7) 0%, rgba(255, 180, 100, 0.25) 60%, rgba(255, 170, 90, 0) 100%)' }} />
      ) : null}
      {/* Manos y celular (la pantalla del dibujo es transparente). */}
      <Img
        src={spriteSrc(cut[1])}
        style={{ position: 'absolute', left: PHONE.x - MANOS_S1.anchor.x * k, top: PHONE.y - MANOS_S1.anchor.y * k, width: MANOS_S1.size.width * k, height: MANOS_S1.size.height * k }}
      />
    </AbsoluteFill>
  );
};

/** Rectángulo del marco de recorte en su último cuadro de G1 (139): de ahí nace la máscara del pergamino. */
export const CROP_RECT = {
  left: photoX(0),
  right: photoX(FOTO.cropX),
  top: PHONE_SCREEN.photo.top,
  bottom: PHONE_SCREEN.photo.top + PHONE_SCREEN.photo.size,
};

// ------------------------------------------------------------------ P2 · revelado del pergamino (match cut)

/**
 * Máscara de P2 (140–196): empieza con el rectángulo del marco de recorte y se abre hacia abajo siguiendo
 * al rodillo hasta cubrir la pantalla. Debajo, un fondo oscuro cálido. Devuelve el clip-path y el borde inferior.
 */
export const scrollMask = (f: number) => {
  const t = ramp(f, 140, 158, 0, 1, true);
  const left = CROP_RECT.left * (1 - t);
  const right = CROP_RECT.right + (VIEW.width - CROP_RECT.right) * t;
  const top = CROP_RECT.top * (1 - t);
  const bottom = interpolate(f, [140, 196], [CROP_RECT.bottom, VIEW.height + 140], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return { left, right, top, bottom, clip: `inset(${top}px ${VIEW.width - right}px ${Math.max(0, VIEW.height - bottom)}px ${left}px)` };
};

/** Rodillo del pergamino en el borde inferior de la máscara, y el marco blanco del recorte que se desvanece. */
export const ScrollRoller: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 200) return null;
  const m = scrollMask(frame);
  const width = m.right - m.left;
  const k = (width * 1.08) / ROLLO.size.width;
  const cropY = ROLLO.roller.y - 30;
  const cropH = ROLLO.roller.h + 60;
  const border = ramp(frame, 140, 150, 1, 0);
  return (
    <AbsoluteFill>
      {border > 0 ? (
        <div style={{ position: 'absolute', left: m.left, top: m.top, width, height: m.bottom - m.top, border: '3px solid #fff', boxSizing: 'border-box', opacity: border }} />
      ) : null}
      <div style={{ position: 'absolute', left: (m.left + m.right) / 2 - (ROLLO.size.width * k) / 2, top: m.bottom - (cropH * k) / 2, width: ROLLO.size.width * k, height: cropH * k, overflow: 'hidden' }}>
        <Img src={staticFile(ROLLO.src)} style={{ position: 'absolute', left: 0, top: -cropY * k, width: ROLLO.size.width * k, height: ROLLO.size.height * k, maxWidth: 'none' }} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ medallones

type TreeShot = keyof typeof TREE_CAMERAS;
const TREE_FROM: Record<TreeShot, number> = { bridge: 140, conflict: 325, unnamed: 711, written: 920 };

export const treeCamera = (shot: TreeShot, f: number): Camera => clampToCover(cameraAt(f - TREE_FROM[shot], TREE_CAMERAS[shot]), ARBOL.size, VIEW);
const toScreen = (c: Camera, m: Medallion) => ({ x: (m.x - c.x) * c.zoom + VIEW.width / 2, y: (m.y - c.y) * c.zoom + VIEW.height / 2, r: m.r * c.zoom });

const FOUR = ['tamar', 'rahab', 'rut', 'urias'];
const FOUR_AT: Record<string, number> = { tamar: 395, rahab: 400, rut: 405, urias: 410 };

/** glow: brillo interior; ring: aro; accent: brillo de acento; shadow: interior en sombra. Valores 0–1. */
const lightState = (m: Medallion, i: number, f: number) => {
  const base = { glow: 0, ring: 0, accent: 0, shadow: 0 };
  if (f < 325) {
    // P2: de abajo arriba 205–275 (uno cada 5 cuadros; la copa al final) y latido de todos en 278.
    const on = ramp(f, 205 + i * 5, 210 + i * 5);
    const beat = Math.min(ramp(f, 278, 283), ramp(f, 283, 296, 1, 0));
    return { ...base, glow: on * (0.75 + 0.5 * beat), ring: on };
  }
  if (f < 711) {
    // P3: todos encendidos; en «cuatro» los cuatro pasan al acento y los demás bajan.
    const others = ramp(f, 395, 410, 1, 0.45);
    if (FOUR.includes(m.id)) {
      const a = ramp(f, FOUR_AT[m.id], FOUR_AT[m.id] + 4);
      return { ...base, glow: 0.5, ring: 1, accent: a };
    }
    return { ...base, glow: 0.5 * others, ring: others };
  }
  if (f < 920) {
    // P5a: el medallón de la mujer de Urías, en acento, se apaga 729–765 hasta quedar vacío y en sombra; el resto bajo.
    if (m.id === 'urias') {
      const off = ramp(f, 729, 765, 1, 0, true);
      return { glow: 0.5 * off, ring: 0.25 + 0.75 * off, accent: off, shadow: 1 - off };
    }
    return { ...base, glow: 0.1, ring: 0.2 };
  }
  // P6a: ola de luz 920–940 de abajo arriba; Urías solo con el aro (interior vacío); la copa crece hacia el iris.
  const on = ramp(f, 920 + i * 1.4, 924 + i * 1.4);
  if (m.id === 'urias') return { glow: 0, ring: on, accent: 0, shadow: 0.55 };
  if (m.id === 'copa') return { ...base, glow: on * (0.5 + 0.5 * ramp(f, 1042, 1077)), ring: on, accent: ramp(f, 1042, 1077) };
  if (FOUR.includes(m.id)) return { ...base, glow: 0.5 * on, ring: on, accent: 0.55 * on };
  return { ...base, glow: 0.5 * on, ring: on };
};

/** Luz de los medallones sobre la placa del árbol; sigue a la cámara del plano. No dibuja caras ni letras. */
export const MedallionLights: React.FC<{ shot: TreeShot; frame: number }> = ({ shot, frame }) => {
  const c = treeCamera(shot, frame);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {MEDALLIONS.map((m, i) => {
        const p = toScreen(c, m);
        const s = lightState(m, i, frame);
        if (p.x + p.r * 1.6 < 0 || p.x - p.r * 1.6 > VIEW.width || p.y + p.r * 1.6 < 0 || p.y - p.r * 1.6 > VIEW.height) return null;
        const halo = p.r * 1.5;
        return (
          <div key={m.id}>
            {s.shadow > 0 ? (
              <div style={{ position: 'absolute', left: p.x - p.r * 0.9, top: p.y - p.r * 0.9, width: p.r * 1.8, height: p.r * 1.8, borderRadius: '50%', opacity: s.shadow, mixBlendMode: 'multiply', background: 'radial-gradient(circle, rgba(40, 22, 12, 0.85) 0%, rgba(60, 34, 18, 0.7) 70%, rgba(60, 34, 18, 0.2) 100%)' }} />
            ) : null}
            {s.glow > 0 ? (
              <div style={{ position: 'absolute', left: p.x - halo, top: p.y - halo, width: halo * 2, height: halo * 2, borderRadius: '50%', opacity: s.glow, mixBlendMode: 'screen', background: 'radial-gradient(circle, rgba(255, 214, 150, 0.5) 0%, rgba(255, 190, 110, 0.28) 55%, rgba(255, 170, 90, 0) 100%)' }} />
            ) : null}
            {s.accent > 0 ? (
              <div style={{ position: 'absolute', left: p.x - halo * 1.15, top: p.y - halo * 1.15, width: halo * 2.3, height: halo * 2.3, borderRadius: '50%', opacity: s.accent, mixBlendMode: 'screen', background: 'radial-gradient(circle, rgba(255, 236, 196, 0.75) 0%, rgba(255, 200, 120, 0.4) 45%, rgba(255, 180, 100, 0) 100%)' }} />
            ) : null}
            {s.ring > 0 ? (
              <div style={{ position: 'absolute', left: p.x - p.r, top: p.y - p.r, width: p.r * 2, height: p.r * 2, borderRadius: '50%', boxSizing: 'border-box', border: `${Math.max(3, p.r * 0.05)}px solid rgba(255, 226, 160, ${0.55 + 0.45 * s.accent})`, boxShadow: `0 0 ${p.r * 0.25}px rgba(255, 200, 120, ${0.7 * s.ring}), inset 0 0 ${p.r * 0.2}px rgba(255, 200, 120, ${0.5 * s.ring})`, opacity: s.ring, mixBlendMode: 'screen' }} />
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const INK_NAMES: Array<{ id: string; text: string }> = [
  { id: 'tamar', text: 'Tamar' },
  { id: 'rahab', text: 'Rahab' },
  { id: 'rut', text: 'Rut' },
];

/** P6a: Tamar, Rahab y Rut se escriben con tinta en la mitad alta de su medallón (1015–1031); el de Urías, sin nombre. */
export const InkNames: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1015) return null;
  const c = treeCamera('written', frame);
  const reveal = ramp(frame, 1015, 1031, 0, 1, true);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {INK_NAMES.map(({ id, text }) => {
        const m = MEDALLIONS.find((x) => x.id === id)!;
        const p = toScreen(c, m);
        const size = p.r * 0.5;
        return (
          <div
            key={id}
            style={{
              position: 'absolute',
              left: p.x - p.r,
              width: p.r * 2,
              top: p.y - p.r * 0.62,
              textAlign: 'center',
              font: `italic 700 ${size}px/1 Georgia, serif`,
              color: ACCENT,
              WebkitTextStroke: `${Math.max(3, size * 0.09)}px #3a1606`,
              paintOrder: 'stroke fill',
              textShadow: INK_STROKE,
              clipPath: `inset(-20% ${(1 - reveal) * 100}% -20% 0)`,
            }}
          >
            {text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Posición del iris en pantalla: Tamar al final de P3 y la copa al final de P6a. */
export const irisFrom = (shot: 'conflict' | 'written', at: number) => {
  const c = treeCamera(shot, at);
  return toScreen(c, MEDALLIONS.find((m) => m.id === (shot === 'conflict' ? 'tamar' : 'copa'))!);
};

/** Clip-path del iris: un círculo que nace en el medallón y crece hasta cubrir la pantalla. */
export const irisClip = (f: number, frames: number, o: { x: number; y: number; r: number }) => {
  const R = interpolate(f, [0, frames], [o.r * 0.92, 2000], { ...clamp, easing: Easing.in(Easing.quad) });
  return `circle(${R}px at ${o.x}px ${o.y}px)`;
};

/** Disolvencia luminosa P6b → P7 (1177–1186): un destello cálido sube y baja mientras P7 entra. */
export const WarmFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6, 11, 20], [0, 0.9, 0.9, 0], clamp);
  return (
    <AbsoluteFill
      style={{ opacity: o, mixBlendMode: 'screen', background: 'radial-gradient(ellipse 75% 60% at 50% 50%, rgba(255, 218, 156, 0.97) 0%, rgba(255, 176, 96, 0.55) 55%, rgba(255, 150, 70, 0.18) 100%)' }}
    />
  );
};
