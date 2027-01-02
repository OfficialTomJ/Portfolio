'use client'

import { useEffect, useRef, useState } from 'react'
import Portrait from './Portrait'
import { Lines, step } from './Reveal'
import styles from './home.module.css'

const reasons = [
  {
    label: 'Building something of my own',
    text: 'Start with how a black-themed Instagram page turned into a brand.',
    link: 'Read the BLVCK story',
    href: '/blog/blvck-paris',
  },
  {
    label: 'Markets and trading',
    text: 'I made the course I wish I had when I started. All 13 lessons are free.',
    link: 'Watch the first lesson',
    href: 'https://mentor.thomas-johnston.com/start',
  },
  {
    label: 'I just liked the reels',
    text: 'That’s reason enough. I’ll see you over there.',
    link: 'Back to Instagram',
    href: 'https://www.instagram.com/officialtomj',
  },
]

export default function HomeWelcome({ preview }: { preview: boolean }) {
  const [picked, setPicked] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const next = picked === null ? null : reasons[picked]

  // The form that had focus is gone, so tell screen readers where they are now.
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])

  return (
    <>
      <Portrait />
      <h1
        ref={heading}
        tabIndex={-1}
        className="mt-5 flex flex-col font-semibold text-[clamp(38px,10vw,60px)] leading-[1.1] tracking-[-0.045em] outline-none"
      >
        <Lines lines={['You’re in.']} start={0.1} />
      </h1>
      <p className={`${styles.after} mt-3.5 max-w-[420px] text-lg leading-[1.6] text-[#a8a8a8] text-balance`} style={step(0)}>
        {preview
          ? 'This is a test copy of the page, so nothing was saved or sent.'
          : 'The freebies are on their way to your inbox. Can’t see them? Check spam or promotions.'}
      </p>

      <section className="mt-10 w-full max-w-[440px]">
        <h2 className={`${styles.after} mb-4 text-[22px] font-semibold leading-tight tracking-[-0.02em]`} style={step(1)}>
          What brought you here?
        </h2>
        <div className="flex flex-col gap-2.5">
          {reasons.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              style={step(i + 2)}
              className={`${styles.after} min-h-[54px] cursor-pointer rounded-xl border border-transparent bg-[#1c1c1c] px-4 font-medium transition-colors hover:bg-[#262626] aria-pressed:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal`}
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {next && (
            <div key={next.label} className={`${styles.status} mt-6`}>
              <p className="text-[17px] leading-[1.55] text-[#a8a8a8] text-balance">{next.text}</p>
              <a href={next.href} className={`${styles.storyLink} mt-1 inline-flex min-h-[46px] items-center text-[17px] font-semibold`}>
                {next.link}
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
