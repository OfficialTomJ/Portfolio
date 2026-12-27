'use client'

import { useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { isEmail } from '../../lib/email'
import { SMALL_PRINT } from '../../lib/letters'
import HomeWelcome from './HomeWelcome'
import styles from './home.module.css'

type Status = 'idle' | 'sending' | 'invalid' | 'closed' | 'failed'

/** The page up to the signup, then the welcome screen in its place once someone joins. */
export default function HomeSignup({ intro }: { intro: ReactNode }) {
  const [status, setStatus] = useState<Status>('idle')
  const [joined, setJoined] = useState<{ preview: boolean } | null>(null)
  const input = useRef<HTMLInputElement>(null)

  if (joined) return <HomeWelcome preview={joined.preview} />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email')).trim()

    if (!isEmail(email)) {
      setStatus('invalid')
      input.current?.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          company: data.get('company'),
          source: new URLSearchParams(location.search).get('utm_source'),
        }),
      })
      if (res.ok) {
        const { preview = false } = await res.json()
        scrollTo(0, 0)
        setJoined({ preview })
      } else {
        setStatus(res.status === 503 ? 'closed' : res.status === 400 ? 'invalid' : 'failed')
      }
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      {intro}
      <section aria-label="Get my letters" className="mt-[30px] w-full max-w-[440px]">
        <h2 className={`${styles.heading} font-serif text-[26px] font-semibold leading-tight`}>I write letters about it.</h2>
        <p className={`${styles.subheading} mt-2 text-[17px] leading-[1.55] text-[#a8a8a8] text-balance`}>
          What worked, what broke, what’s next.
        </p>

        <form
          onSubmit={submit}
          noValidate
          className={`${styles.form} relative mt-5 flex overflow-hidden rounded-[10px] border border-[#3a3a3a] focus-within:border-[#8f8f8f]`}
        >
          <input
            ref={input}
            type="email"
            name="email"
            aria-label="Your email"
            aria-invalid={status === 'invalid'}
            aria-describedby="signup-status"
            autoComplete="email"
            placeholder="Type your email"
            onChange={() => status !== 'idle' && status !== 'sending' && setStatus('idle')}
            className="h-[52px] min-w-0 flex-1 bg-black px-4 text-base text-[#f7f7f7] outline-none placeholder:text-[#9b9b9b]"
          />
          {/* Hidden from people. Bots that fill it in are ignored. */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            onPointerMove={pull}
            onPointerLeave={release}
            className={`${styles.join} h-[52px] cursor-pointer bg-signal px-[22px] font-semibold text-black focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black disabled:cursor-default disabled:opacity-60`}
          >
            <span className={styles.joinLabel}>Sign me up</span>
          </button>
        </form>

        <div id="signup-status" role="status" className="text-[15px] leading-normal text-[#ff9a66]">
          {status === 'invalid' && <Message>That email doesn’t look right. Try again?</Message>}
          {status === 'failed' && <Message>That didn’t go through. Try again in a minute?</Message>}
          {status === 'closed' && (
            <Message>
              The letters aren’t open yet. Until then, I’m on{' '}
              <a className="underline underline-offset-4" href="https://thomasjohnston.substack.com">Substack</a>.
            </Message>
          )}
        </div>

        <p className={`${styles.smallPrint} mt-3.5 text-sm leading-normal text-[#9b9b9b] text-balance`}>
          {SMALL_PRINT}
        </p>
      </section>
    </>
  )
}

function Message({ children }: { children: ReactNode }) {
  return <p className={`${styles.status} mt-2.5`}>{children}</p>
}

/** The button label leans towards the cursor. */
function pull(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--pull-x', `${(event.clientX - left - width / 2) * 0.12}px`)
  event.currentTarget.style.setProperty('--pull-y', `${(event.clientY - top - height / 2) * 0.2}px`)
}

function release(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.removeProperty('--pull-x')
  event.currentTarget.style.removeProperty('--pull-y')
}
