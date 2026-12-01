import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getStudio, recordingsDir } from '@/lib/takes';

// Sirve las grabaciones recién guardadas (los archivos nuevos de public/ no siempre se sirven sin reiniciar).
export async function GET(_req: Request, ctx: RouteContext<'/api/grabar/[code]/audio/[file]'>) {
  const { code, file } = await ctx.params;
  const studio = await getStudio(code);
  if (!studio || !/^[a-z0-9-]+\.wav$/.test(file) || !file.startsWith(`${studio.prefix}-toma-`)) return new Response('No encontrado', { status: 404 });
  try {
    const data = await readFile(path.join(recordingsDir, file));
    return new Response(new Uint8Array(data), { headers: { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' } });
  } catch {
    return new Response('No encontrado', { status: 404 });
  }
}
