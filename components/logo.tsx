'use client'

/** Firefly Volts wordmark. `light` is the white version for navy backgrounds. */
export function Logo({ variant = 'dark', className = 'h-10 w-auto' }: { variant?: 'dark' | 'light'; className?: string }) {
  return <img src={variant === 'light' ? '/logo-white.svg' : '/logo-header.svg'} alt="Firefly Volts" className={className} />
}
