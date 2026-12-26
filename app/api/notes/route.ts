import { addNote, databaseVersion, listNotes } from '../../../lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  return Response.json({ driver: 'postgres', version: await databaseVersion(), notes: await listNotes() })
}

export async function POST(request: Request) {
  const { text } = await request.json() as { text?: string }
  const trimmed = text?.trim()
  if (!trimmed) return Response.json({ error: 'text is required' }, { status: 400 })
  return Response.json(await addNote(trimmed.slice(0, 200)))
}
