'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Shot } from './visuals';
import type { StudioState, Take } from '@/lib/takes';

type Draft = { wav: Blob; url: string; seconds: number; peak: number };
type Status = 'off' | 'ready' | 'recording' | 'processing';

const WPM = 140;
const pad = (n: number) => String(n).padStart(2, '0');
const clock = (s: number) => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;

/** Segundos estimados de una toma: palabras a 140 por minuto más las pausas marcadas. */
function estimate(take: Take) {
  const pauses = take.paragraphs.reduce((n, p) => n + (p.text.match(/\*\(pausa\)\*/g)?.length ?? 0), 0) + take.paragraphs.length - 1;
  return (take.words / WPM) * 60 + pauses * 0.8;
}

/** Duración del tramo en el video («0:00–0:19» → 19). */
function span(time: string) {
  const parts = time.split(/[–-]/).map((t) => t.trim().split(':').map(Number));
  if (parts.length !== 2 || parts.some((p) => p.length !== 2 || p.some(Number.isNaN))) return null;
  return parts[1][0] * 60 + parts[1][1] - (parts[0][0] * 60 + parts[0][1]);
}

/** Codifica un canal como WAV PCM de 16 bits. */
function encodeWav(samples: Float32Array, sampleRate: number) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const text = (offset: number, value: string) => [...value].forEach((ch, i) => view.setUint8(offset + i, ch.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVE');
  text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  text(36, 'data'); view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

/** Texto del guion con las marcas del documento: [L01], *(pausa)* y citas «…». */
function ScriptText({ text }: { text: string }) {
  return <>{text.split(/(\[L\d+\]|\*\(pausa\)\*|«[^»]*»)/).map((part, i) => {
    if (/^\[L\d+\]$/.test(part)) return <span key={i} className="rec-line-tag">{part.slice(1, -1)}</span>;
    if (part === '*(pausa)*') return <span key={i} className="rec-pause">pausa</span>;
    if (part.startsWith('«')) return <span key={i} className="rec-quote">{part}</span>;
    return <span key={i}>{part}</span>;
  })}</>;
}

function Stage({ shot }: { shot?: Shot }) {
  if (!shot) return <div className="rec-stage rec-stage-empty"><span>Sin cuadro de referencia para esta toma</span></div>;
  return (
    <div className="rec-stage">
      <img className="rec-stage-bg" src={shot.background} alt="" style={shot.insert ? { filter: 'brightness(.35) blur(2px)' } : undefined} />
      {shot.insert && <img className="rec-stage-insert" src={shot.insert} alt={shot.label} />}
      {shot.figures?.map((f) => (
        <img key={f.src} className="rec-stage-figure" src={f.src} alt={shot.label}
          style={{ left: `${f.x}%`, top: `${f.y ?? 100}%`, height: `${f.height}%`, transform: `translate(-50%,-100%) scaleX(${f.flip ? -1 : 1})` }} />
      ))}
      <span className="rec-stage-label">{shot.label}</span>
    </div>
  );
}

export default function Recorder({ code, title, voiceFile, prefix, takes, shots, initialState }: {
  code: string; title: string; voiceFile: string; prefix: string; takes: Take[]; shots: Record<number, Shot[]>; initialState: StudioState;
}) {
  const [active, setActive] = useState(0);
  const [shotIndex, setShotIndex] = useState(0);
  const [state, setState] = useState<StudioState>(initialState);
  const [status, setStatus] = useState<Status>('off');
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState('');
  const [cleanup, setCleanup] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [fontSize, setFontSize] = useState(24);
  const [note, setNote] = useState(() => initialState.takes[takes[0].number]?.note ?? '');

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const peakRef = useRef(0);
  const startRef = useRef(0);
  const meterRef = useRef<HTMLDivElement | null>(null);
  const clipRef = useRef<HTMLSpanElement | null>(null);
  const draftAudioRef = useRef<HTMLAudioElement | null>(null);

  const take = takes[active];
  const takeShots = shots[take.number] ?? [];
  const entry = state.takes[take.number];
  const est = estimate(take);
  const target = span(take.time);
  const approvedCount = takes.filter((t) => state.takes[t.number]?.approved).length;

  // Abre (o reabre) el micrófono con el dispositivo elegido.
  const openMic = useCallback(async (id = deviceId, clean = cleanup) => {
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { deviceId: id ? { exact: id } : undefined, channelCount: 1, echoCancellation: clean, noiseSuppression: clean, autoGainControl: false },
      });
      streamRef.current = stream;
      const ctx = ctxRef.current ?? new AudioContext();
      ctxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      ctx.createMediaStreamSource(stream).connect(analyser);
      analyserRef.current = analyser;
      const list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput');
      setDevices(list);
      if (!id) setDeviceId(stream.getAudioTracks()[0]?.getSettings().deviceId ?? '');
      setStatus('ready');
      setMessage('');
    } catch (error) {
      setMessage(`No se pudo abrir el micrófono: ${(error as Error).message}`);
    }
  }, [deviceId, cleanup]);

  // Medidor de nivel (sin re-renderizar: escribe directo en el DOM).
  useEffect(() => {
    if (status === 'off') return;
    let frame = 0;
    const data = new Float32Array(2048);
    const loop = () => {
      const analyser = analyserRef.current;
      if (analyser) {
        analyser.getFloatTimeDomainData(data);
        let peak = 0;
        for (const v of data) peak = Math.max(peak, Math.abs(v));
        if (recorderRef.current?.state === 'recording') peakRef.current = Math.max(peakRef.current, peak);
        const db = 20 * Math.log10(peak || 1e-5);
        const pct = Math.max(0, Math.min(100, ((db + 60) / 60) * 100));
        if (meterRef.current) {
          meterRef.current.style.width = `${pct}%`;
          meterRef.current.style.background = peak > 0.97 ? '#c0503d' : peak > 0.7 ? '#d6a84a' : '#7d8f63';
        }
        if (clipRef.current && peak > 0.97) clipRef.current.textContent = 'Muy fuerte: aléjate un poco';
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [status]);

  useEffect(() => () => { streamRef.current?.getTracks().forEach((t) => t.stop()); ctxRef.current?.close(); }, []);

  // Cronómetro y avance de los cuadros mientras se graba.
  useEffect(() => {
    if (status !== 'recording') return;
    const timer = window.setInterval(() => {
      const s = (performance.now() - startRef.current) / 1000;
      setElapsed(s);
      if (takeShots.length > 1) setShotIndex(Math.min(takeShots.length - 1, Math.floor(Math.max(0, s - 2) / (est / takeShots.length))));
    }, 200);
    return () => window.clearInterval(timer);
  }, [status, est, takeShots.length]);

  const discardDraft = useCallback(() => {
    setDraft((d) => { if (d) URL.revokeObjectURL(d.url); return null; });
  }, []);

  const startRecording = useCallback(() => {
    const stream = streamRef.current;
    if (!stream || status !== 'ready') return;
    discardDraft();
    chunksRef.current = [];
    peakRef.current = 0;
    if (clipRef.current) clipRef.current.textContent = '';
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => { if (e.data.size) chunksRef.current.push(e.data); };
    recorder.onstop = async () => {
      setStatus('processing');
      try {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType });
        const ctx = ctxRef.current ?? new AudioContext();
        const audio = await ctx.decodeAudioData(await blob.arrayBuffer());
        const wav = encodeWav(audio.getChannelData(0), audio.sampleRate);
        setDraft({ wav, url: URL.createObjectURL(wav), seconds: audio.duration, peak: peakRef.current });
        setMessage('');
      } catch (error) {
        setMessage(`No se pudo procesar la grabación: ${(error as Error).message}`);
      }
      setStatus('ready');
    };
    recorderRef.current = recorder;
    void ctxRef.current?.resume();
    recorder.start(1000);
    startRef.current = performance.now();
    setElapsed(0);
    setShotIndex(0);
    setStatus('recording');
  }, [status, discardDraft]);

  const stopRecording = useCallback(() => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
  }, []);

  const save = useCallback(async (approve: boolean) => {
    if (!draft || busy) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.set('take', String(take.number));
      form.set('seconds', String(draft.seconds));
      form.set('audio', draft.wav, 'toma.wav');
      const res = await fetch(`/api/grabar/${code}`, { method: 'POST', body: form });
      let next = (await res.json()) as StudioState & { error?: string };
      if (!res.ok) throw new Error(next.error);
      if (approve) {
        const versions = next.takes[take.number].versions;
        const approved = await fetch(`/api/grabar/${code}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ take: take.number, approve: versions[versions.length - 1].file }) });
        next = await approved.json();
        if (!approved.ok) throw new Error(next.error);
      }
      setState(next);
      discardDraft();
      setMessage(approve ? `Toma ${take.number} aprobada y guardada como ${prefix}-toma-${pad(take.number)}.wav` : 'Versión guardada');
    } catch (error) {
      setMessage(`No se pudo guardar: ${(error as Error).message}`);
    }
    setBusy(false);
  }, [draft, busy, take.number, code, prefix, discardDraft]);

  const approve = async (file: string | null) => {
    const res = await fetch(`/api/grabar/${code}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ take: take.number, approve: file }) });
    const next = await res.json();
    if (res.ok) setState(next); else setMessage(next.error);
  };

  const saveNote = async () => {
    if ((entry?.note ?? '') === note) return;
    const res = await fetch(`/api/grabar/${code}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ take: take.number, note }) });
    if (res.ok) setState(await res.json());
  };

  const goTo = useCallback((index: number) => {
    if (status === 'recording' || index < 0 || index >= takes.length) return;
    discardDraft();
    setActive(index);
    setNote(state.takes[takes[index].number]?.note ?? '');
    setShotIndex(0);
    setElapsed(0);
    setMessage('');
  }, [status, takes, state, discardDraft]);

  // Atajos: espacio graba/detiene, Enter guarda y aprueba, Retroceso descarta, flechas cambian de toma, E escucha.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('textarea, input, select')) return;
      if (e.code === 'Space') { e.preventDefault(); if (status === 'recording') stopRecording(); else if (status === 'ready') startRecording(); }
      else if (e.key === 'Enter' && draft) { e.preventDefault(); void save(true); }
      else if (e.key === 'Backspace' && draft) { e.preventDefault(); discardDraft(); }
      else if (e.key.toLowerCase() === 'e' && draft) { const a = draftAudioRef.current; if (a) { if (a.paused) void a.play(); else a.pause(); } }
      else if (e.key === 'ArrowRight') goTo(active + 1);
      else if (e.key === 'ArrowLeft') goTo(active - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, draft, active, startRecording, stopRecording, save, discardDraft, goTo]);

  const countdown = status === 'recording' && elapsed < 3 ? 3 - Math.floor(elapsed) : 0;
  const diff = (seconds: number) => {
    const d = seconds - est;
    return Math.abs(d) < est * 0.12 ? 'buen ritmo' : d > 0 ? `${Math.round(d)} s más lenta que lo estimado` : `${Math.round(-d)} s más rápida que lo estimado`;
  };

  return (
    <div className="rec-page">
      <div className="rec-head">
        <div>
          <Link className="back-link" href={`/historias/${code}`}>← {code}</Link>
          <div className="board-eyebrow">{code} <span>·</span> GRABACIÓN DE VOZ</div>
          <h1>{title}</h1>
          <p>Texto de <code>{voiceFile}</code> · los archivos se guardan en <code>public/assets/audio/narration/prueba-voz/</code></p>
        </div>
        <div className="rec-progress"><b>{approvedCount}</b> de {takes.length} tomas aprobadas<div className="rec-progress-bar"><i style={{ width: `${(approvedCount / takes.length) * 100}%` }} /></div></div>
      </div>

      <div className="rec-layout">
        <aside className="rec-rail">
          <div className="rail-heading"><span>TOMAS</span><b>{takes.length}</b></div>
          {takes.map((t, i) => {
            const s = state.takes[t.number];
            const mark = s?.approved ? 'rec-dot-ok' : s?.versions.length ? 'rec-dot-saved' : '';
            return (
              <button key={t.number} className={`rec-take ${i === active ? 'rec-take-active' : ''}`} onClick={() => goTo(i)} disabled={status === 'recording'}>
                <span className="scene-number">{pad(t.number)}</span>
                <span className="rec-take-copy"><strong>{t.title}</strong><small>{t.time}{s?.versions.length ? ` · ${s.versions.length} v` : ''}</small></span>
                <i className={`rec-dot ${mark}`} title={s?.approved ? 'Aprobada' : s?.versions.length ? 'Guardada, sin aprobar' : 'Sin grabar'} />
              </button>
            );
          })}
        </aside>

        <section className="rec-main">
          <div className="rec-visual">
            <Stage shot={takeShots[shotIndex]} />
            {takeShots.length > 1 && (
              <div className="rec-thumbs">
                {takeShots.map((s, i) => (
                  <button key={s.label} className={i === shotIndex ? 'rec-thumb-active' : ''} onClick={() => setShotIndex(i)} title={s.label}>
                    <img src={s.figures?.[0]?.src ?? s.insert ?? s.background} alt={s.label} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rec-info">
            <div><span className="stage-label">TOMA {pad(take.number)} · {take.time}</span><h2>{take.title}</h2></div>
            <div className="rec-facts">
              {target !== null && <span>En el video <b>{target} s</b></span>}
              <span>Estimado <b>{Math.round(est)} s</b></span>
              <span>{take.words} palabras</span>
            </div>
            <p className="rec-scene"><b>En pantalla:</b> {take.scene}</p>
            <p className="rec-tone"><b>Cómo decirlo:</b> {take.tone}</p>
          </div>

          <div className={`rec-script ${status === 'recording' ? 'rec-script-live' : ''}`} style={{ fontSize }}>
            {countdown > 0 && <div className="rec-countdown">Silencio… <b>{countdown}</b></div>}
            {take.paragraphs.map((p, i) => <p key={i}><ScriptText text={p.text} /></p>)}
          </div>
        </section>

        <aside className="rec-panel">
          <div className="rec-box">
            <span className="stage-label">MICRÓFONO</span>
            {status === 'off' ? (
              <button className="rec-btn rec-btn-primary" onClick={() => void openMic()}>Activar micrófono</button>
            ) : (
              <>
                <select value={deviceId} disabled={status === 'recording'} onChange={(e) => { setDeviceId(e.target.value); void openMic(e.target.value); }}>
                  {devices.map((d) => <option key={d.deviceId} value={d.deviceId}>{d.label || 'Micrófono'}</option>)}
                </select>
                <div className="rec-meter"><div ref={meterRef} /></div>
                <small className="rec-meter-note"><span ref={clipRef} /></small>
                <label className="rec-check"><input type="checkbox" checked={cleanup} disabled={status === 'recording'} onChange={(e) => { setCleanup(e.target.checked); void openMic(deviceId, e.target.checked); }} /> Reducción de ruido del navegador</label>
              </>
            )}
          </div>

          <div className="rec-box">
            <span className="stage-label">GRABAR</span>
            {status === 'recording' ? (
              <button className="rec-btn rec-btn-stop" onClick={stopRecording}>■ Detener <span>{clock(elapsed)}</span></button>
            ) : (
              <button className="rec-btn rec-btn-rec" disabled={status !== 'ready'} onClick={startRecording}>● {draft || entry?.versions.length ? 'Grabar otra vez' : 'Grabar'}</button>
            )}
            {status === 'processing' && <small>Procesando…</small>}
            {draft && (
              <div className="rec-draft">
                <span className="stage-label">ESCUCHA TU TOMA · {clock(draft.seconds)}</span>
                <audio ref={draftAudioRef} controls src={draft.url} />
                <small>{diff(draft.seconds)}{draft.peak > 0.97 ? ' · saturó: grábala un poco más lejos' : draft.peak < 0.1 ? ' · muy bajita: acércate' : ''}</small>
                <div className="rec-draft-actions">
                  <button className="rec-btn rec-btn-primary" disabled={busy} onClick={() => void save(true)}>✓ Guardar y aprobar</button>
                  <button className="rec-btn" disabled={busy} onClick={() => void save(false)}>Guardar sin aprobar</button>
                  <button className="rec-btn rec-btn-ghost" disabled={busy} onClick={discardDraft}>Descartar</button>
                </div>
              </div>
            )}
            {message && <p className="rec-message">{message}</p>}
            {entry?.approved && !draft && active < takes.length - 1 && (
              <button className="rec-btn rec-btn-next" onClick={() => goTo(active + 1)}>Siguiente toma →</button>
            )}
          </div>

          {!!entry?.versions.length && (
            <div className="rec-box">
              <span className="stage-label">VERSIONES GUARDADAS</span>
              {[...entry.versions].reverse().map((v) => (
                <div key={v.file} className={`rec-version ${entry.approved === v.file ? 'rec-version-ok' : ''}`}>
                  <div><b>v{v.version}</b> <small>{clock(v.seconds)}</small>{entry.approved === v.file && <em>Aprobada</em>}</div>
                  <audio controls preload="none" src={`/api/grabar/${code}/audio/${v.file}?t=${encodeURIComponent(v.savedAt)}`} />
                  {entry.approved === v.file
                    ? <button className="rec-link" onClick={() => void approve(null)}>Quitar aprobación</button>
                    : <button className="rec-link" onClick={() => void approve(v.file)}>Aprobar esta</button>}
                </div>
              ))}
            </div>
          )}

          <div className="rec-box">
            <label className="stage-label" htmlFor="rec-note">NOTAS DE LA TOMA</label>
            <textarea id="rec-note" value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => void saveNote()} placeholder="Ej.: repetir «Y lloró» más lento…" />
          </div>

          <div className="rec-box rec-help">
            <span className="stage-label">TEXTO Y ATAJOS</span>
            <div className="rec-font"><button onClick={() => setFontSize((s) => Math.max(16, s - 2))}>A−</button><span>{fontSize}px</span><button onClick={() => setFontSize((s) => Math.min(44, s + 2))}>A+</button></div>
            <ul>
              <li><kbd>Espacio</kbd> grabar / detener</li>
              <li><kbd>E</kbd> escuchar la toma</li>
              <li><kbd>Enter</kbd> guardar y aprobar</li>
              <li><kbd>Retroceso</kbd> descartar</li>
              <li><kbd>←</kbd> <kbd>→</kbd> cambiar de toma</li>
            </ul>
            <small>Al empezar, quédate callado tres segundos: ese silencio sirve para limpiar el ruido.</small>
          </div>
        </aside>
      </div>
    </div>
  );
}
