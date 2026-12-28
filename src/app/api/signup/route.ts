import { Resend } from 'resend'
import { isEmail } from '../../../lib/email'
import { SMALL_PRINT } from '../../../lib/letters'

/**
 * Homepage signup. Off until SIGNUP_ENABLED is "true" and all three Resend values are set.
 * It only saves the contact. Nothing here sends an email.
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

  const { SIGNUP_ENABLED, RESEND_API_KEY, RESEND_LETTERS_SEGMENT_ID: segmentId, RESEND_LETTERS_TOPIC_ID: topicId, VERCEL_ENV } = process.env
  if (SIGNUP_ENABLED !== 'true' || !RESEND_API_KEY || !segmentId || !topicId) {
    return VERCEL_ENV === 'production' ? reply(503, { error: 'closed' }) : reply(200, { ok: true, preview: true })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) return reply(429, { error: 'too_many' })

  const { contacts } = new Resend(RESEND_API_KEY)
  const topics = [{ id: topicId, subscription: 'opt_in' as const }]
  // What they agreed to, when, and where they came from.
  const properties = {
    letters_joined_at: new Date().toISOString(),
    letters_consent: SMALL_PRINT,
    letters_source: typeof body.source === 'string' && body.source ? body.source.slice(0, 60) : 'direct',
  }

  const existing = await contacts.get({ email })
  if (existing.error && existing.error.name !== 'not_found') return failed('look up', existing.error)

  if (!existing.data) {
    const created = await contacts.create({ email, unsubscribed: false, segments: [{ id: segmentId }], topics, properties })
    return created.error ? failed('save', created.error) : reply(200, { ok: true })
  }

  // Someone already on the list, or who left it, is never changed from here:
  // anyone can type someone else's address into the form.
  if (existing.data.unsubscribed) return reply(200, { ok: true })
  const lists = await contacts.segments.list({ email })
  if (lists.error) return failed('check', lists.error)
  if (lists.data.data.some((list) => list.id === segmentId)) return reply(200, { ok: true })

  // Known to Resend but new to the letters. The list comes last, so a failure part way can be retried.
  const updated = await contacts.update({ email, properties })
  if (updated.error) return failed('update', updated.error)
  const optedIn = await contacts.topics.update({ email, topics })
  if (optedIn.error) return failed('opt in', optedIn.error)
  const added = await contacts.segments.add({ email, segmentId })
  return added.error ? failed('add', added.error) : reply(200, { ok: true })
}

function failed(action: string, error: unknown) {
  console.error(`Signup: could not ${action} contact`, error)
  return reply(502, { error: 'failed' })
}
