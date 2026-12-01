import { approveVersion, getStudio, readState, saveNote, saveVersion } from '@/lib/takes';

// API local del estudio de grabación. Solo escribe en public/assets/audio/narration/prueba-voz/.

async function studioOrError(code: string) {
  const studio = await getStudio(code);
  return studio ?? Response.json({ error: 'Esta historia no tiene tomas de grabación' }, { status: 404 });
}

export async function GET(_req: Request, ctx: RouteContext<'/api/grabar/[code]'>) {
  const studio = await studioOrError((await ctx.params).code);
  if (studio instanceof Response) return studio;
  return Response.json(await readState(studio.prefix));
}

/** Guarda una grabación nueva: multipart con `take`, `seconds` y `audio` (WAV). */
export async function POST(req: Request, ctx: RouteContext<'/api/grabar/[code]'>) {
  const studio = await studioOrError((await ctx.params).code);
  if (studio instanceof Response) return studio;
  const form = await req.formData();
  const take = Number(form.get('take'));
  const seconds = Number(form.get('seconds')) || 0;
  const audio = form.get('audio');
  if (!studio.takes.some((t) => t.number === take)) return Response.json({ error: 'Toma no válida' }, { status: 400 });
  if (!(audio instanceof Blob) || audio.size < 44 || audio.size > 200 * 1024 * 1024) return Response.json({ error: 'Audio no válido' }, { status: 400 });
  const data = Buffer.from(await audio.arrayBuffer());
  if (data.toString('ascii', 0, 4) !== 'RIFF' || data.toString('ascii', 8, 12) !== 'WAVE') return Response.json({ error: 'Se esperaba un WAV' }, { status: 400 });
  return Response.json(await saveVersion(studio.prefix, take, data, seconds));
}

/** Aprueba una versión (`approve`: archivo o null) o guarda una nota (`note`). */
export async function PATCH(req: Request, ctx: RouteContext<'/api/grabar/[code]'>) {
  const studio = await studioOrError((await ctx.params).code);
  if (studio instanceof Response) return studio;
  const body = (await req.json()) as { take?: number; approve?: string | null; note?: string };
  const take = Number(body.take);
  if (!studio.takes.some((t) => t.number === take)) return Response.json({ error: 'Toma no válida' }, { status: 400 });
  try {
    if (typeof body.note === 'string') return Response.json(await saveNote(studio.prefix, take, body.note));
    if (body.approve !== undefined) return Response.json(await approveVersion(studio.prefix, take, body.approve));
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }
  return Response.json({ error: 'Nada que hacer' }, { status: 400 });
}
