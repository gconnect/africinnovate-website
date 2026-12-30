/** Add only verified, approved photographs intended for publication.
 * Each entry is a real past event gallery; do not invent dates, names or events.
 */
export type BootcampGallery = {
  id: string
  title: string
  dateLabel?: string
  description: string
  photos: { src: string; alt: string; caption?: string }[]
}
export const childrenBootcampGalleries: BootcampGallery[] = [
  {
    id: 'children-bootcamp-2026',
    title: 'Children’s Tech Bootcamp',
    dateLabel: '2026',
    description: 'Learning through guided laptop activities in Eket.',
    photos: [
      {
        src: '/Images/children-bootcamp/2026-instructor-wide.webp',
        alt: 'Facilitators guiding young learners through a classroom activity at the July 2026 children’s tech bootcamp.',
        caption: 'Teachers guiding a classroom lesson',
      },
      {
        src: '/Images/children-bootcamp/2026-facilitator-guidance.jpg',
        alt: 'A facilitator leaning over to help learners during a supervised activity at the July 2026 children’s tech bootcamp.',
        caption: 'Individual guidance from a facilitator',
      },
      {
        src: '/Images/children-bootcamp/2026-classroom.webp',
        alt: 'Participants seated at laptops during the AfricInnovate children’s tech bootcamp in July 2026.',
        caption: 'Learning and building with laptops',
      },
    ],
  },
  {
    id: 'children-bootcamp-2025',
    title: 'Children’s Tech Bootcamp',
    dateLabel: '2025',
    description: 'Practical classroom learning activities in Eket.',
    photos: [
      {
        src: '/Images/children-bootcamp/2025-learning-activity.webp',
        alt: 'Participants working on a supervised written learning activity at the 2025 AfricInnovate children’s bootcamp.',
        caption: 'Practical classroom activities',
      },
    ],
  },
  {
    id: 'children-bootcamp-2023',
    title: 'Children’s Tech Bootcamp',
    dateLabel: '2023',
    description: 'Creative coding and digital storytelling in Eket.',
    photos: [
      {
        src: '/Images/children-bootcamp/2023-coding.webp',
        alt: 'Young learners seen from behind working together on a Scratch project at the 2023 children’s tech bootcamp.',
        caption: 'August 2023 · Creative coding with Scratch',
      },
    ],
  },
  {
    id: 'children-bootcamp-2022',
    title: 'Children’s Tech Bootcamp',
    dateLabel: '2022',
    description: 'Introductory laptop activities in Eket.',
    photos: [
      {
        src: '/Images/children-bootcamp/2022-classroom.webp',
        alt: 'Hands and laptops during practical learning at the 2022 children’s tech bootcamp.',
        caption: 'July 2022 · Practical laptop activities',
      },
    ],
  },
  {
    id: 'children-bootcamp-2021',
    title: 'Children’s Tech Bootcamp',
    dateLabel: '2021',
    description: 'A learner presenting a project to their classmates.',
    photos: [
      {
        src: '/Images/children-bootcamp/2021-showcase.webp',
        alt: 'A participant presenting a project at the 2021 children’s tech bootcamp, photographed from behind the audience.',
        caption: 'August 2021 · Project showcase',
      },
    ],
  },
]
export type BootcampHero = { src: string; alt: string; caption: string }
/** This photo is shown only in the owner-approved private review. */
export const childrenBootcampHero: BootcampHero | null = {
  src: '/Images/children-bootcamp/hero-framed-owner.webp',
  alt: 'A facilitator guiding two young learners working on laptops at AfricInnovate.',
  caption: '',
}
export const learningGroups = [
  {
    title: 'Children: explore and create',
    description: 'Supervised digital creativity for beginners.',
    topics: ['Digital skills & online safety', 'Graphics & video', 'Scratch games & stories'],
    outcome: 'Create and share a digital project.',
  },
  {
    title: 'Teens: design and build',
    description: 'Guided projects for practical tech skills.',
    topics: ['UI design & wireframes', 'No-code apps & Python', 'Web, data & responsible AI'],
    outcome: 'Build and present a project.',
  },
]
export const historicFormat = [
  { title: 'Discover', detail: 'Digital basics, creative tools and safe technology use.' },
  { title: 'Create', detail: 'Guided graphics, video creation, storytelling and Scratch activities.' },
  { title: 'Build', detail: 'Age-appropriate design, no-code projects or introductory programming.' },
  { title: 'Showcase', detail: 'Complete a project, present what was learned and celebrate progress.' },
]
