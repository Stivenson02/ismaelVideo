import { notFound } from 'next/navigation';
import Link from 'next/link';
import Recorder from './recorder';
import { visuals } from './visuals';
import { getStudio, readState } from '@/lib/takes';

// Herramienta local: lee el documento de voz y el estado de las tomas al cargar; puede bloquear.
export const instant = false;

export default async function RecordPage({ params }: PageProps<'/grabar/[code]'>) {
  const { code } = await params;
  const studio = await getStudio(code);
  if (!studio) notFound();
  const state = await readState(studio.prefix);

  return (
    <main className="board-shell rec-shell">
      <header className="board-topbar">
        <Link href="/" className="brand"><span className="brand-mark">i.</span><span>ismael<span className="brand-muted"> studio</span></span></Link>
        <span className="local-badge"><i /> ESTUDIO DE GRABACIÓN · LOCAL</span>
      </header>
      <Recorder
        code={code}
        title={studio.story.name}
        voiceFile={studio.voiceFile}
        prefix={studio.prefix}
        takes={studio.takes}
        shots={visuals[code] ?? {}}
        initialState={state}
      />
    </main>
  );
}
