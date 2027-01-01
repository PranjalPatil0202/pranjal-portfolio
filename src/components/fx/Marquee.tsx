interface Props {
  items: string[]
  reverse?: boolean
}

/** Infinite scrolling strip. Decorative duplicate is hidden from screen readers; stops under reduced motion. */
export function Marquee({ items, reverse = false }: Props) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={t + i} className="flex items-center gap-10 whitespace-nowrap">
          <span
            className={
              i % 2
                ? 'font-display text-[2.2rem] font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_var(--color-brand)] sm:text-[3.2rem]'
                : 'font-display text-[2.2rem] font-extrabold tracking-tight text-ink sm:text-[3.2rem]'
            }
          >
            {t}
          </span>
          <span className="h-3 w-3 rotate-45 rounded-[3px] bg-gradient-to-br from-brand to-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group relative flex overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`marquee flex ${reverse ? 'marquee-reverse' : ''} group-hover:[animation-play-state:paused]`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
