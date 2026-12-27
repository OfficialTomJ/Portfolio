'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import desk from '../../../public/home-desk.jpg'
import styles from './home.module.css'

/** Holds the place of the short video until it's filmed. Drifts a little as the page scrolls. */
export default function DeskPhoto() {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = frame.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let queued = 0
    const drift = () => {
      queued = 0
      const { top, height } = el.getBoundingClientRect()
      const passed = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight + height)))
      el.style.setProperty('--drift', `${(passed * 6 - 3).toFixed(2)}%`)
    }
    const onScroll = () => {
      queued ||= requestAnimationFrame(drift)
    }

    drift()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(queued)
    }
  }, [])

  return (
    <div ref={frame} className={`${styles.photo} mt-[clamp(38px,4vw,52px)] aspect-2/1 w-full max-w-[440px]`}>
      <Image
        src={desk}
        alt="Tom at his desk, looking at charts on two wide monitors"
        sizes="(max-width: 480px) 100vw, 480px"
        loading="eager"
        className={`${styles.photoImage} size-full object-cover object-[50%_20%]`}
      />
    </div>
  )
}
