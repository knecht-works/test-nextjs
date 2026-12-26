import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import nextPackage from 'next/package.json'
import { addNote, databaseVersion, listNotes } from '../lib/db'

export const dynamic = 'force-dynamic'

async function saveNote(form: FormData) {
  'use server'
  const text = String(form.get('text') ?? '').trim()
  if (text) await addNote(text.slice(0, 200))
  revalidatePath('/')
}

async function readDatabase() {
  try {
    return { version: await databaseVersion(), notes: await listNotes() }
  }
  catch (e) {
    return { error: (e as Error).message || 'The database does not answer' }
  }
}

export default async function Page() {
  const requested = await headers()
  const host = requested.get('x-forwarded-host') ?? requested.get('host')
  const serverTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
  const database = await readDatabase()
  const rows = [
    ['Host', host],
    ['Node version', process.version],
    ['Next.js version', nextPackage.version],
    ['Package manager', process.env.npm_config_user_agent ?? '(unset)'],
    ['KNECHT_PREVIEW_URL', process.env.KNECHT_PREVIEW_URL ?? '(unset)'],
    ['Server time', serverTime],
  ]

  return (
    <main className="kit-container kit-stack">
      <span className="kit-badge kit-mb-4">nextjs-test-e2e</span>

      <h1>Next.js Fixture <span className="kit-accent-text">Knecht.works</span></h1>

      <p className="kit-muted">
        A small demo page, built with the Knecht Styleguide Kit. Served from <code className="kit-code">{host}</code> at {serverTime}.
      </p>

      <div className="kit-stack">
        <a className="kit-button kit-button--solid" href="https://knecht.works">Go to knecht.works</a>
        <button className="kit-button" data-kit-toast="Up and running! 🚀">Show toast</button>
        <a className="kit-button kit-button--ghost" href="https://github.com/knecht-works/test-nextjs">Go to Repo</a>
      </div>

      <section className="kit-card kit-stack kit-mt-8">
        <dl className="kit-dl">
          {rows.map(([label, value]) => (
            <div key={label} className="kit-dl-row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="kit-card kit-stack kit-mt-8">
        <h2 className="kit-text-xl">Database</h2>
        {'error' in database
          ? <p className="kit-muted">{database.error}</p>
          : (
              <>
                <dl className="kit-dl">
                  <div className="kit-dl-row">
                    <dt>Version</dt>
                    <dd>{database.version}</dd>
                  </div>
                </dl>
                <form className="kit-flex kit-gap-2" action={saveNote}>
                  <input name="text" className="kit-grow kit-p-2 kit-border kit-rounded" placeholder="Write a note" maxLength={200} />
                  <button className="kit-button kit-button--solid" type="submit">Add note</button>
                </form>
                {database.notes.length === 0
                  ? <p className="kit-muted">No notes yet.</p>
                  : (
                      <ul className="kit-stack kit-gap-1">
                        {database.notes.map(note => (
                          <li key={note.id}>{note.text}<span className="note-date kit-muted kit-text-sm">{note.createdAt}</span></li>
                        ))}
                      </ul>
                    )}
              </>
            )}
      </section>
    </main>
  )
}
