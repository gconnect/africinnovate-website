import { TRAINER_FORM_URL, PROJECT_ENQUIRY, PARTNERSHIP_ENQUIRY } from './siteContent'
/** Normalize trailing slashes and treat nested routes as part of the closest navigation item. */
export function normalizedRoute(raw?: string | null): string {
  const path = (raw || '/').split(/[?#]/)[0].replace(/\/+$/, '')
  return path || '/'
}

const routes = [
  '/training/children-bootcamp', '/past-events', '/partnerships', '/blockchain', '/opportunities', '/careers',
  '/training', '/workspace', '/services', '/events', '/about', '/blog'
]

export function activeNavigationRoute(raw?: string | null): string {
  const path = normalizedRoute(raw)
  return routes.find(route => path === route || path.startsWith(route + '/')) || '/'
}

export type HeaderCta = { label: string; href: string; newTab?: boolean } | { label: string; childrenInterest: true } | { label: string; workspaceBooking: true } | { label: string; contactEnquiry: typeof PROJECT_ENQUIRY | typeof PARTNERSHIP_ENQUIRY }
export function headerCta(route?: string | null): HeaderCta {
  switch (route) {
    case '/training': return { label: 'Enroll for training', href: '/training#afr-enrolment' }
    case '/training/children-bootcamp': return { label: 'Register interest', childrenInterest: true }
    case '/careers': return { label: 'Register as a trainer', href: TRAINER_FORM_URL, newTab: true }
    case '/opportunities': return { label: 'Browse opportunities', href: '/opportunities#afr-opportunity-listings' }
    case '/blockchain': return { label: 'Explore blockchain training', href: '/training?course=blockchain#afr-enrolment' }
    case '/workspace': return { label: 'Book workspace', workspaceBooking: true }
    case '/services': return { label: 'Discuss a project', contactEnquiry: PROJECT_ENQUIRY }
    case '/partnerships': return { label: 'Partner with us', contactEnquiry: PARTNERSHIP_ENQUIRY }
    case '/blog': return { label: 'Read the newsletter', href: 'https://africinnovate.substack.com/' }
    case '/events':
    case '/past-events': return { label: 'View upcoming events', href: '/events#afr-current-events' }
    default: return { label: 'Apply for training', href: '/training#afr-enrolment' }
  }
}
