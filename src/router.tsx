import { createRouter } from '@tanstack/react-router'
import posthog from 'posthog-js'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createRouter({
    routeTree,
    defaultPreload: 'intent',
    scrollRestoration: true,
    // The router's own catch boundary swallows route render errors before they
    // reach PostHogErrorBoundary in the root route, so report them here.
    defaultOnCatch: (error) => {
      if (typeof window !== 'undefined' && posthog.__loaded) {
        posthog.captureException(error)
        posthog.logger.error('route render error caught by router', {
          error_name: error instanceof Error ? error.name : typeof error,
        })
      }
    },
  })
  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
