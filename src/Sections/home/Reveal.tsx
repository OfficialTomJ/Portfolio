import { Fragment, type CSSProperties, type ReactNode } from 'react'
import styles from './home.module.css'

export const step = (i: number, start?: string) => ({ '--i': i, ...(start && { '--start': start }) }) as CSSProperties

/**
 * Headline lines that rise into place one after another. A line given as a list
 * stacks its parts on phones and sets them side by side on wide screens.
 */
export function Lines({ lines, start }: { lines: (string | string[])[]; start?: string }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {typeof line === 'string' ? (
        <Line i={i} start={start}>{line}</Line>
      ) : (
        <span className="flex flex-col lg:flex-row lg:justify-center lg:gap-[0.24em]">
          {line.map((part, j) => (
            <Fragment key={part}>
              {j > 0 && ' '}
              <Line i={i + j / 2} start={start}>{part}</Line>
            </Fragment>
          ))}
        </span>
      )}
    </Fragment>
  ))
}

function Line({ i, start, children }: { i: number; start?: string; children: string }) {
  return (
    <span className={styles.line}>
      <span className={styles.lineInner} style={step(i, start)}>{children}</span>
    </span>
  )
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
