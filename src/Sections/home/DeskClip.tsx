'use client'

import { useEffect, useRef } from 'react'
import styles from './home.module.css'

type Connection = { saveData?: boolean; effectiveType?: string }

/**
 * Silent loop above the email box. To swap in new footage, replace the three
 * public/home-clip files: a wide (16:9) .mp4 and .webm, and a .jpg of the first frame.
 *
 * Stays on the still picture for people who prefer less motion, are saving data
 * or have a very slow connection. It also drifts a little as the page scrolls.
 */
export default function DeskClip() {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = video.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { saveData, effectiveType = '' } = (navigator as { connection?: Connection }).connection ?? {}
    if (!saveData && !effectiveType.includes('2g')) {
      el.muted = true
      // Refused in low-power mode, which leaves the still picture in place.
      el.play().catch(() => {})
    }

    let queued = 0
    const drift = () => {
      queued = 0
      const { top, height } = el.parentElement!.getBoundingClientRect()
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
    <div className="aspect-video w-full overflow-hidden">
      <video
        ref={video}
        className={`${styles.clip} size-full object-cover`}
        poster="/home-clip.jpg"
        aria-label="Tom at his desk, looking at charts on two wide monitors"
        role="img"
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
      >
        <source src="/home-clip.webm" type="video/webm" />
        <source src="/home-clip.mp4" type="video/mp4" />
      </video>
    </div>
  )
}
