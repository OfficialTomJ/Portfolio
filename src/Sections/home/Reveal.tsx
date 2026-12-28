import { Fragment, type CSSProperties, type ReactNode } from 'react'
import styles from './home.module.css'

export const step = (i: number, start?: string) => ({ '--i': i, ...(start && { '--start': start }) }) as CSSProperties

/** Headline lines that rise into place one after another. */
export function Lines({ lines, start }: { lines: string[]; start?: string }) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && ' '}
      <span className={styles.line}>
        <span className={styles.lineInner} style={step(i, start)}>{line}</span>
      </span>
    </Fragment>
  ))
}

/** Text that comes into focus word by word. A link moves as one word. */
export function Words({ children }: { children: ReactNode[] }) {
  const words = children.flatMap((part) => (typeof part === 'string' ? part.split(' ').filter(Boolean) : [part]))
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className={styles.word} style={step(i)}>{word}</span>
    </Fragment>
  ))
}
