import { courses } from './courseCatalog'
export const FUTURE_COHORT_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdlr2OKycD98pLz4T_dIPvjZrTA-_4Rj55VhXFq8CaIiB2UBA/viewform?usp=publish-editor'
export const TRAINER_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc7uHrCyaCvmvp_yxuRACeXvqzPavlbVpyy2-xhwG7eA5zrGw/viewform?usp=publish-editor'
export const PROJECT_ENQUIRY = 'Project enquiry'
export const PARTNERSHIP_ENQUIRY = 'Partnership enquiry'
export const WORKSPACE_BOOKING = 'Workspace booking'
export const CONTACT = 'info@africinnovate.com'
export const SUBSTACK = 'https://africinnovate.substack.com/'
export const CHILDREN_BOOTCAMP = 'Children & Teens Bootcamp'
/** Keep the legacy tuple shape for the server-side, dynamic course enquiry allowlist. */
export const tracks = courses.map(course => [course.title, course.summary, course.topics.join(' · ')] as const)
export const specialistTracks = [
  [
    CHILDREN_BOOTCAMP,
    'A dedicated holiday bootcamp for young learners, with creative projects and guided digital skills.',
  ],
  [
    'Executive Training',
    'Practical technology education for leaders and organizations.',
  ],
  [
    'Skilled Up Program',
    'Continuous learning opportunities and community skills sessions.',
  ],
] as const
