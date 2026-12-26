import pg from 'pg'

export interface Note {
  id: number
  text: string
  createdAt: string
}

let pool: Promise<pg.Pool> | null = null

// Opened on first use: a missing or wrong URL only fails the database card, the rest of the page still renders.
function usePool(): Promise<pg.Pool> {
  pool ??= connect().catch((e) => {
    pool = null
    throw e
  })
  return pool
}

async function connect(): Promise<pg.Pool> {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) throw new Error('DATABASE_URL is not set')
  const opened = new pg.Pool({ connectionString })
  await opened.query('CREATE TABLE IF NOT EXISTS notes (id SERIAL PRIMARY KEY, text TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())')
  return opened
}

const COLUMNS = 'id, text, to_char(created_at, \'YYYY-MM-DD HH24:MI:SS\') AS "createdAt"'

export async function databaseVersion(): Promise<string> {
  const { rows } = await (await usePool()).query<{ version: string }>('SELECT version()')
  return rows[0]!.version
}

export async function listNotes(): Promise<Note[]> {
  return (await (await usePool()).query<Note>(`SELECT ${COLUMNS} FROM notes ORDER BY id DESC LIMIT 20`)).rows
}

export async function addNote(text: string): Promise<Note> {
  return (await (await usePool()).query<Note>(`INSERT INTO notes (text) VALUES ($1) RETURNING ${COLUMNS}`, [text])).rows[0]!
}
