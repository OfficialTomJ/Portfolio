'use client'

import { useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { isEmail } from '../../lib/email'
import { SMALL_PRINT } from '../../lib/letters'
import DeskClip from './DeskClip'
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
      <section
        aria-labelledby="letters"
        className={`${styles.card} mt-[clamp(38px,4vw,52px)] w-full max-w-[460px] overflow-hidden rounded-[20px] border border-[#262626] bg-[#111] text-left`}
      >
        <div className="px-5 pt-5 pb-[18px] sm:px-6 sm:pt-6">
          <h2 id="letters" className={`${styles.heading} text-[22px] font-semibold leading-tight tracking-[-0.02em]`}>
            What worked, <span className="whitespace-nowrap">what broke,</span>{' '}
            <span className="whitespace-nowrap">what’s next.</span>
          </h2>
          <p className={`${styles.subheading} mt-1.5 text-base leading-normal text-[#a8a8a8] text-pretty`}>
            I write it down as I go, and send it to you by email.
          </p>
        </div>

        <DeskClip />

        <div className="p-5 sm:p-6">
          <form onSubmit={submit} noValidate className={`${styles.form} relative flex gap-2 max-[359px]:flex-col`}>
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
              className="h-[52px] min-w-0 flex-1 max-[359px]:flex-none rounded-[10px] border border-[#333] bg-black px-3.5 text-base outline-none placeholder:text-[#9b9b9b] focus:border-[#8f8f8f]"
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
              className={`${styles.join} h-[52px] shrink-0 cursor-pointer rounded-[10px] bg-signal px-[18px] font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-60`}
            >
              Sign me up
            </button>
          </form>

          <div id="signup-status" role="status" className="text-[15px] leading-normal text-[#ffa196]">
            {status === 'invalid' && <Message>That email doesn’t look right. Try again?</Message>}
            {status === 'failed' && <Message>That didn’t go through. Try again in a minute?</Message>}
            {status === 'closed' && (
              <Message>
                The letters aren’t open yet. Until then, I’m on{' '}
                <a className="underline underline-offset-4" href="https://thomasjohnston.substack.com">Substack</a>.
              </Message>
            )}
          </div>

          <p className={`${styles.smallPrint} mt-3.5 text-[13px] leading-normal text-[#9b9b9b] text-pretty`}>{SMALL_PRINT}</p>
        </div>
      </section>
    </>
  )
}

function Message({ children }: { children: ReactNode }) {
  return <p className={`${styles.status} mt-2.5`}>{children}</p>
}

/** The button leans towards the cursor. */
function pull(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--pull-x', `${(event.clientX - left - width / 2) * 0.2}px`)
  event.currentTarget.style.setProperty('--pull-y', `${(event.clientY - top - height / 2) * 0.3}px`)
}

function release(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.removeProperty('--pull-x')
  event.currentTarget.style.removeProperty('--pull-y')
}
