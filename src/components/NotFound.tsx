import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className='relative z-10 flex min-h-dvh w-full flex-col items-start justify-center p-6 md:justify-end md:p-12'>
      <h1 className='fade-up fade-up-0 font-bold leading-[0.95] tracking-[-0.035em] text-[clamp(2.5rem,8vw,6rem)] text-fg'>
        Page not found
      </h1>
      <p className='fade-up fade-up-1 mt-6 text-base text-muted md:mt-10 md:text-lg'>
        This page doesn't exist.{' '}
        <Link
          to='/'
          className='text-link underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:text-link-hover hover:decoration-current'
        >
          Head back home
        </Link>
        .
      </p>
    </main>
  )
}
