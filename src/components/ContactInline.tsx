import { usePostHog } from '@posthog/react'
import { Fragment } from 'react'
import { site } from '../content/site'

export function ContactInline() {
  const posthog = usePostHog()
  const last = site.contact.length - 1

  return (
    <>
      Reach out via{' '}
      {site.contact.map((link, i) => {
        const sep = i === 0 ? '' : i === last ? ' or ' : ', '
        const isExternal = link.href.startsWith('http')
        return (
          <Fragment key={link.label}>
            {sep}
            <a
              href={link.href}
              onClick={() => {
                posthog?.capture('contact_link_clicked', { contact_method: link.label })
                posthog?.logger.info('contact link clicked', { contact_method: link.label })
              }}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className='text-link underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:text-link-hover hover:decoration-current'
            >
              {link.label}
            </a>
          </Fragment>
        )
      })}
      .
    </>
  )
}
