import { Fragment, type CSSProperties } from 'react'
import styles from './home.module.css'

export const step = (i: number) => ({ '--i': i }) as CSSProperties

/** Headline lines that start grey and turn white as a light crosses them, one after another. */
export function Lines({ lines, start = 0.2 }: { lines: string[]; start?: number }) {
  let at = start
  return lines.map((line, i) => {
    const time = 0.35 + line.length * 0.02
    const style = { '--at': `${at.toFixed(2)}s`, '--time': `${time.toFixed(2)}s` } as CSSProperties
    at += time * 0.76 // the next line starts before this one ends
    return (
      <Fragment key={line}>
        {i > 0 && ' '}
        <span className={styles.line} style={style}>{line}</span>
      </Fragment>
    )
  })
}
