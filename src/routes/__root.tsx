/// <reference types="vite/client" />
import { PostHogErrorBoundary, PostHogProvider } from '@posthog/react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { NotFound } from '../components/NotFound'
import appCss from '../styles/app.css?url'

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST
const posthogConfigured = Boolean(posthogToken && posthogHost)

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: 'Kay Engineering' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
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

  return (
    <html lang='en'>
      <head>
        <HeadContent />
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
            <PostHogErrorBoundary>{children}</PostHogErrorBoundary>
          </PostHogProvider>
        ) : (
          children
        )}
        <Scripts />
      </body>
    </html>
  )
}
