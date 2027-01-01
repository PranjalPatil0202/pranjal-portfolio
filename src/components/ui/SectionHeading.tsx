import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { WordReveal } from '../fx/WordReveal'
import { ScrambleText } from '../fx/ScrambleText'

interface Props {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  id?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, description, id, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">
        <span className="h-px w-6 bg-brand" aria-hidden="true" />
        <ScrambleText text={eyebrow} />
      </p>
      <h2 id={id} className="mt-4 text-[2rem] leading-[1.1] font-bold sm:text-[2.6rem]">
        {typeof title === 'string' ? <WordReveal text={title} /> : title}
      </h2>
      {description && <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{description}</p>}
    </Reveal>
  )
}
