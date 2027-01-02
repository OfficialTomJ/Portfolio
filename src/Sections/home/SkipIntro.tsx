'use client'

import { useEffect } from 'react'
import styles from './home.module.css'

// Wheel and touch cover screens tall enough that the page has nowhere to scroll.
const signals = ['scroll', 'wheel', 'touchmove', 'keydown']

/** Brings in the rest of the page as soon as someone scrolls, so nobody has to wait for the headline. */
export default function SkipIntro() {
  useEffect(() => {
    const listening = new AbortController()

    function reveal() {
      listening.abort()
      document.querySelectorAll(`.${styles.rest}`).forEach((part) => {
        for (const fade of part.getAnimations()) {
          const start = Number(fade.effect?.getTiming().delay ?? 0)
          if (Number(fade.currentTime ?? 0) >= start) continue
          fade.currentTime = start
          fade.playbackRate = 2
        }
      })
    }

    signals.forEach((type) => addEventListener(type, reveal, { passive: true, signal: listening.signal }))
    // They may have scrolled before this script was ready.
    if (scrollY > 0) reveal()

    return () => listening.abort()
  }, [])

  return null
}
