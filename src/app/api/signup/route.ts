import { Resend } from 'resend'
import { isEmail } from '../../../lib/email'
import { SMALL_PRINT } from '../../../lib/letters'

/**
 * Homepage signup. Off until SIGNUP_ENABLED is "true" and both Resend values are set.
 * While it's off, production answers 503 and every other environment pretends to
 * succeed, so the page after signup can be reviewed without saving anyone.
 */

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map<string, number[]>()

// Per server instance only. It slows down a simple script, it doesn't stop a determined one.
function tooMany(ip: string) {
  const now = Date.now()
  if (recent.size > 5000) recent.clear()
  const hits = (recent.get(ip) ?? []).filter((at) => now - at < WINDOW_MS)
  recent.set(ip, [...hits, now])
  return hits.length >= MAX_PER_WINDOW
}

const reply = (status: number, body: object) => Response.json(body, { status })

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''

  if (!isEmail(email)) return reply(400, { error: 'invalid_email' })
  if (body.company) return reply(200, { ok: true })

  const { SIGNUP_ENABLED, RESEND_API_KEY, RESEND_LETTERS_SEGMENT_ID, VERCEL_ENV } = process.env
  if (SIGNUP_ENABLED !== 'true' || !RESEND_API_KEY || !RESEND_LETTERS_SEGMENT_ID) {
    return VERCEL_ENV === 'production' ? reply(503, { error: 'closed' }) : reply(200, { ok: true, preview: true })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) return reply(429, { error: 'too_many' })

  const resend = new Resend(RESEND_API_KEY)

  // Someone already on the list, or who left it, is never changed from here:
  // anyone can type someone else's address into the form.
  const existing = await resend.contacts.get({ email })
  if (existing.data) return reply(200, { ok: true })
  if (existing.error.name !== 'not_found') return failed('look up', existing.error)

  const created = await resend.contacts.create({
    email,
    unsubscribed: false,
    segments: [{ id: RESEND_LETTERS_SEGMENT_ID }],
  })
  if (created.error) return failed('save', created.error)

  // Starts the welcome letters, and records what they agreed to and where they came from.
  const joined = await resend.events.send(
    {
      event: 'letters.joined',
      contactId: created.data.id,
      payload: {
        joined_at: new Date().toISOString(),
        consent: SMALL_PRINT,
        source: typeof body.source === 'string' ? body.source.slice(0, 60) : 'direct',
      },
    },
    { idempotencyKey: `letters_joined/${created.data.id}` },
  )
  // They're on the list either way, so don't ask them to sign up again.
  if (joined.error) console.error('Signup: could not start the welcome letters', joined.error)

  return reply(200, { ok: true })
}

function failed(action: string, error: unknown) {
  console.error(`Signup: could not ${action} contact`, error)
  return reply(502, { error: 'failed' })
}
