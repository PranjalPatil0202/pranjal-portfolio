import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

const styles: Record<Variant, string> = {
  primary:
    'bg-brand text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.6)] hover:bg-brand-600 hover:shadow-[0_12px_28px_-10px_rgb(37_99_235/0.7)]',
  secondary: 'border border-line bg-white text-ink hover:border-brand/40 hover:text-brand',
  ghost: 'text-muted hover:text-brand hover:bg-surface',
}

export function Button({ variant = 'primary', icon, external, className = '', children, ...rest }: Props) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-[0.95rem] font-semibold transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`}
      {...ext}
      {...rest}
    >
      {children}
      {icon}
    </a>
  )
}
