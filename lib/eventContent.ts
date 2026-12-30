import type { PostType } from '@/interfaces'

/** WAT-local calendar dates. startsAt is a date boundary, not an announced start time.
 * registrationClosesAt is EXCLUSIVE (midnight after the advertised deadline).
 * Never guess the precise end date for a multi-month course.
 */
export type PlannedEvent = {
  id: string
  category: 'training' | 'event' | 'children'
  title: string
  cohort: string
  startsAt: string
  dateLabel: string
  shortDate: string
  registrationClosesAt?: string
  deadlineLabel?: string
  shortDeadline?: string
  registrationUrl?: string
  duration?: string
  price?: string
  detail: string
  image: string | null
  alt: string
}
export const plannedEvents: PlannedEvent[] = [
  {
    id: 'technology-innovation-bootcamp-2027-01',
    category: 'training',
    title: 'Technology & Innovation Bootcamp',
    cohort: 'Cohort 01 / 2027',
    startsAt: '2027-01-12T00:00:00+01:00',
    dateLabel: 'January 12, 2027',
    shortDate: 'JAN 2027',
    registrationClosesAt: '2027-01-11T00:00:00+01:00',
    deadlineLabel: 'Apply by January 10, 2027',
    shortDeadline: 'Jan 10',
    registrationUrl: 'https://forms.gle/1rWEStGsRE5hKNfq6',
    duration: '3 months',
    price: '₦250,000',
    detail: 'Practical digital skills, guided projects and mentorship across technology and innovation tracks.',
    image: '/Images/community-2026/bootcamp-2027-cohort-01.webp',
    alt: 'AfricInnovate Technology and Innovation Bootcamp Cohort 01 flyer, starting January 12, 2027; apply by January 10.',
  },
]
export type PastHighlight = {
  id: string
  date: string
  title: string
  detail: string
  image: string | null
  alt: string
  source?: string
  gallery?: { src: string; alt: string; caption: string }[]
}
export const pastHighlights: PastHighlight[] = [
  {
    id: 'devfest-eket-2026',
    date: '2026',
    title: 'DevFest Eket 2026',
    detail: 'A GDG Eket developer-community gathering at AfricInnovate, bringing people together to discuss building, security and responsible growth.',
    image: '/Images/community-2026/devfest-eket-2026-speaker.webp',
    alt: 'A speaker presenting at DevFest Eket 2026 at AfricInnovate.',
    gallery: [
      { src: '/Images/community-2026/devfest-eket-2026-speaker.webp', alt: 'A speaker with a microphone at DevFest Eket 2026.', caption: 'DevFest Eket 2026: Build. Secure. Scale.' },
      { src: '/Images/community-2026/devfest-eket-2026-audience.webp', alt: 'Attendees seated in the AfricInnovate space at DevFest Eket 2026.', caption: 'Community members attending the DevFest sessions' },
    ],
  },
  {
    id: 'road-to-devfest-eket-2026-series-3',
    date: 'October 6, 2026',
    title: 'Road to DevFest Eket · Hands-on AI Codelabs',
    detail: 'GDG Eket at AfricInnovate for hands-on Google AI codelabs and practical application building.',
    image: null,
    alt: '',
    source: 'https://gdg.community.dev/events/details/google-gdg-eket-presents-road-to-devfest-eket-2026-series-3-hands-on-ai-codelabs/',
  },
  {
    id: 'django-girls-eket-2026',
    date: 'July 11, 2026',
    title: 'Django Girls Eket',
    detail: 'An introductory workshop connecting women with programming and the local tech ecosystem.',
    image: '/Images/community-2026/django-girls-2026.webp',
    alt: 'Participants working together at Django Girls Eket',
  },
  {
    id: 'wtm-eket-2026-break-the-pattern',
    date: 'April 25, 2026',
    title: 'Women Techmakers Eket',
    detail: 'Break the Pattern: an International Women’s Day gathering celebrating women in technology at AfricInnovate.',
    image: '/Images/community-2026/wtm-iwd-eket-speaking.webp',
    alt: 'Glory Justin speaking at Women Techmakers Eket’s 2026 Break the Pattern event at AfricInnovate.',
    source: 'https://gdg.community.dev/events/details/google-gdg-eket-presents-break-the-pattern-international-womens-day-celebration/',
  },
  {
    id: 'build-with-ai-eket-2026',
    date: 'April 18, 2026',
    title: 'Build with AI',
    detail: 'Hands-on learning, building with AI tools and collaborative product ideas.',
    image: '/Images/community-2026/build-ai-demo-2026.webp',
    alt: 'Participants presenting a project at Build with AI Eket',
    gallery: [
      { src: '/Images/community-2026/build-ai-demo-2026.webp', alt: 'Participants presenting a project at Build with AI Eket', caption: 'Project demonstration' },
      { src: '/Images/community-2026/about-build-with-ai-2026.webp', alt: 'Adult participants collaborating on laptops at the Build with AI Eket 2026 workshop at AfricInnovate', caption: 'Hands-on learning in the AfricInnovate workspace' },
    ],
    source: 'https://gdg.community.dev/events/details/google-gdg-eket-presents-build-with-ai-eket-2026-from-prompt-to-product/',
  },
  {
    id: 'founders-friday-eket-2026',
    date: 'March 2026',
    title: 'Founders’ Friday',
    detail: 'Hosted at AfricInnovate in Eket as part of the local founder community.',
    image: '/Images/community-2026/founders-meetup-2026.webp',
    alt: 'A discussion at the Eket Founders Meetup',
  },
  {
    id: 'cartesi-unveiled-akwa-ibom-2024',
    date: 'February 17, 2024',
    title: 'Cartesi Unveiled in Akwa Ibom',
    detail: 'The physical session of the two-day Cartesi developer workshop and ideathon at AfricInnovate in Eket.',
    image: '/Images/community-2026/cartesi-onsite-workshop-2024.webp',
    alt: 'Glory Justin speaking near the Cartesi banner at the February 17, 2024 workshop at AfricInnovate.',
    source: 'https://luma.com/Cartesi_Akwa_Ibom',
  },
  {
    id: 'friends-of-figma-eket-community',
    date: 'Design community',
    title: 'Figma Config · Friends of Figma Eket',
    detail: 'A Figma Config community gathering at AfricInnovate, bringing local creatives together to learn and connect.',
    image: '/Images/community-2026/figma-community-gathering.webp',
    alt: 'A candid group photograph of Figma community participants at AfricInnovate.',
    gallery: [
      { src: '/Images/community-2026/figma-community-gathering.webp', alt: 'Figma community participants sharing a moment together at AfricInnovate.', caption: 'Learning, connecting and celebrating design together' },
    ],
  },
  {
    id: 'wordpress-eket-community',
    date: 'WordPress community',
    title: 'Eket WordPress Community',
    detail: 'Local WordPress enthusiasts coming together at AfricInnovate to learn, collaborate and build with the web.',
    image: '/Images/community-2026/wordpress-eket-community-group.webp',
    alt: 'Eket WordPress Community group together at AfricInnovate.',
    gallery: [
      { src: '/Images/community-2026/wordpress-eket-community-group.webp', alt: 'Group image of Eket WordPress Community participants.', caption: 'Eket WordPress Community gathering' },
      { src: '/Images/community-2026/wordpress-eket-community-workshop.webp', alt: 'WordPress participants working with laptops in the AfricInnovate workspace.', caption: 'Hands-on WordPress learning' },
    ],
  },
]
export const visiblePastHighlights = pastHighlights.filter(item => item.id !== "road-to-devfest-eket-2026-series-3")
export function registrationIsOpen(event: PlannedEvent, now: number): boolean {
  return Boolean(event.registrationUrl) && now < Date.parse(event.registrationClosesAt || event.startsAt) && now < Date.parse(event.startsAt)
}
export function getUpcomingPlannedEvents(now: number): PlannedEvent[] {
  return plannedEvents.filter(event => Date.parse(event.startsAt) > now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
}
export function getNextBootcamp(now: number): PlannedEvent | null {
  return getUpcomingPlannedEvents(now).find(event => event.category === 'training') ?? null
}
/** Future children’s intakes join this list only once dates are confirmed. */
export function getUpcomingChildrenBootcamps(now: number): PlannedEvent[] {
  return getUpcomingPlannedEvents(now).filter(event => event.category === 'children')
}
function normalize(value = '') { return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() }
/** Explicit no-venue correction, including the exact misleading legacy title and known aliases. */
export function isIncorrectVenueCmsEvent(event: PostType): boolean {
  const fields = event?.fields
  const key = normalize((fields?.slug || '') + ' ' + (fields?.title || ''))
  if (normalize(fields?.title) === 'pre devfest workshop fhenix africa') return true
  if (/fhenix|fhinix|fenix/.test(key) && /pre devfest|road to devfest/.test(key) && /2026|series 4/.test(key)) return true
  return key.includes('road to devfest eket 2026 series 4')
}
export function shouldDisplayCmsEvent(event: PostType): boolean {
  const fields = event?.fields
  if (!fields?.slug || !fields?.title || isIncorrectVenueCmsEvent(event)) return false
  const fieldsWithStart = fields as PostType['fields'] & { startDate?: string }
  const date = Date.parse(fieldsWithStart.startDate || fields.endDate)
  const canonicalDate = (time: number) => Number.isFinite(time) ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric',month: '2-digit', day: '2-digit' }).format(time) : ''
  const curated = plannedEvents.some(item => normalize(item.id) === normalize(fields.slug)
    || (normalize(item.title) === normalize(fields.title) && canonicalDate(date) !== '' && canonicalDate(date) === canonicalDate(Date.parse(item.startsAt))))
  const highlighted = pastHighlights.some(item => normalize(item.id) === normalize(fields.slug)
    || (normalize(item.title) === normalize(fields.title) && Number.isFinite(date) && new Date(date).getUTCFullYear() === Number(item.date.match(/\d{4}$/)?.[0])))
  return !curated && !highlighted
}
export function cmsUpcomingTime(post: PostType): number {
  // Old CMS Event model had only endDate; keep its behavior until an optional startDate is added.
  const fields = post.fields as PostType['fields'] & { startDate?: string }
  return Date.parse(fields.startDate || fields.endDate)
}
export function selectCmsUpcoming(data: PostType[], now: number) {
  return (data || []).filter(event => shouldDisplayCmsEvent(event) && Number.isFinite(cmsUpcomingTime(event))
    && cmsUpcomingTime(event) >= now).sort((a,b) => cmsUpcomingTime(a)-cmsUpcomingTime(b))
}
export function selectCmsPast(data: PostType[], now: number) {
  return (data || []).filter(event => shouldDisplayCmsEvent(event) && Number.isFinite(Date.parse(event.fields.endDate))
    && Date.parse(event.fields.endDate) < now).sort((a,b) => Date.parse(b.fields.endDate)-Date.parse(a.fields.endDate))
}
