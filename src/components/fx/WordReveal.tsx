import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

interface Props {
  text: string
  className?: string
  /** Extra classes for a subset of words, by index */
  wordClass?: (index: number) => string | undefined
  delay?: number
  /** Animate on mount instead of when scrolled into view */
  onMount?: boolean
}

/**
 * Masked line reveal: the text is measured into its visual lines, and each line slides up
 * from behind a mask, one after another. Screen readers get the plain text.
 */
export function WordReveal({ text, className, wordClass, delay = 0, onMount = false }: Props) {
  const words = text.split(' ')
  const refs = useRef<(HTMLSpanElement | null)[]>([])
  const [line, setLine] = useState<number[] | null>(null)

  useLayoutEffect(() => {
    let cur = -1
    let top = -Infinity
    setLine(
      refs.current.map((el) => {
        const t = el?.offsetTop ?? 0
        if (t > top + 2) {
          cur++
          top = t
        }
        return cur
      }),
    )
  }, [text])

  const trigger = onMount
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial="hidden" {...(line ? trigger : {})}>
        {words.map((w, i) => (
          <span
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className="inline-block overflow-hidden pb-[0.1em] align-bottom"
          >
            <motion.span
              className={`inline-block ${wordClass?.(i) ?? ''}`}
              custom={delay + (line?.[i] ?? 0) * 0.12}
              variants={{
                hidden: { y: '110%' },
                show: (d: number) => ({ y: '0%', transition: { duration: 0.85, delay: d, ease: [0.22, 1, 0.36, 1] } }),
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && '\u00A0'}
          </span>
        ))}
      </motion.span>
    </span>
  )
}
