/// <reference types="vite/client" />
import { PostHogErrorBoundary, PostHogProvider } from '@posthog/react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { CursorSpotlight } from '../components/CursorSpotlight'
import { NotFound } from '../components/NotFound'
import { site } from '../content/site'
import appCss from '../styles/app.css?url'

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST
const posthogConfigured = Boolean(posthogToken && posthogHost)

// Structured data tying the company to its founder and his personal site
// (konstantinay.com declares the reverse with `worksFor`).
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.company,
  legalName: site.legalName,
  taxID: site.orgNumber,
  url: site.url,
  email: site.email,
  description: site.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressCountry: 'SE',
  },
  founder: {
    '@type': 'Person',
    '@id': `${site.founder.url}/#person`,
    name: site.founder.name,
    url: site.founder.url,
    sameAs: site.contact.filter((c) => c.href.startsWith('http')).map((c) => c.href),
  },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: 'KAY Engineering · Konstantin Ay, Fullstack Developer in Gothenburg' },
      { name: 'description', content: site.description },
      { name: 'author', content: site.founder.name },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/brand/logo-grid-dark.svg' },
      { rel: 'canonical', href: `${site.url}/` },
      { rel: 'author', href: site.founder.url },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(organizationSchema) }],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  if (!posthogConfigured && import.meta.env.DEV && typeof window !== 'undefined') {
    const missingVariable = posthogToken
      ? 'VITE_PUBLIC_POSTHOG_HOST'
      : 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'
    console.error(
      new Error(
        `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
      ),
    )
  }

  const app = (
    <>
      <CursorSpotlight />
      {children}
    </>
  )

  return (
    <html lang='en'>
      <head>
        <HeadContent />
        {/* Brand background colour */}
        <meta name='theme-color' content='#0f0e0c' />
      </head>
      <body>
        {posthogToken && posthogHost ? (
          <PostHogProvider
            apiKey={posthogToken}
            options={{
              api_host: posthogHost,
              capture_exceptions: true,
              debug: import.meta.env.DEV,
              logs: {
                serviceName: 'kay-engineering-web',
                environment: import.meta.env.MODE,
              },
            }}
          >
            <PostHogErrorBoundary>{app}</PostHogErrorBoundary>
          </PostHogProvider>
        ) : (
          app
        )}
        <Scripts />
      </body>
    </html>
  )
}
