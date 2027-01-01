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

/** Splits text into words that rise and un-blur one after another. Screen readers get the plain text. */
export function WordReveal({ text, className, wordClass, delay = 0, onMount = false }: Props) {
  const words = text.split(' ')
  const trigger = onMount
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <span className={className}>
    <span className="sr-only">{text}</span>
    <motion.span
      aria-hidden="true"
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${wordClass?.(i) ?? ''}`}
            variants={{
              hidden: { y: '105%', opacity: 0, filter: 'blur(6px)' },
              show: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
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
