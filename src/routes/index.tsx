import { usePostHog } from '@posthog/react'
import { createFileRoute } from '@tanstack/react-router'
import { ContactInline } from '../components/ContactInline'
import { LogoWordmark } from '../components/Logo'
import { site } from '../content/site'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const posthog = usePostHog()

  return (
    <main className='relative z-10 flex min-h-dvh w-full flex-col items-start justify-center p-6 md:justify-end md:p-12'>
      <div className='max-w-[min(900px,100%)]'>
        <h1 className='fade-up fade-up-0'>
          <LogoWordmark className='h-auto w-[clamp(220px,50vw,560px)]' />
        </h1>

        <p className='fade-up fade-up-1 mt-6 max-w-[640px] text-base leading-[1.55] text-muted md:mt-10 md:text-lg'>
          The freelance consultancy of{' '}
          <a
            href={site.founder.url}
            rel='author'
            onClick={() => {
              posthog?.capture('founder_link_clicked')
              posthog?.logger.info('founder link clicked')
            }}
            className='text-link underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:text-link-hover hover:decoration-current'
          >
            {site.founder.name}
          </a>
          , a {site.founder.role} in {site.city}. {site.intro} <ContactInline />
        </p>
      </div>

      <footer className='fade-up fade-up-2 absolute bottom-6 left-6 right-6 text-sm text-muted/60 md:static md:mt-12'>
        {site.legalName} · Org.nr {site.orgNumber} · {site.seat}, {site.country}
      </footer>
    </main>
  )
}
