import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className='flex min-h-dvh flex-col items-start justify-center gap-4 p-6 md:p-12'>
      <h1 className='text-4xl font-bold'>404</h1>
      <p>
        This page doesn't exist.{' '}
        <Link to='/' className='underline underline-offset-4'>
          Head back home
        </Link>
        .
      </p>
    </main>
  )
}
