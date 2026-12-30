import type { Metadata } from 'next'
import ChildrenBootcampContent from './ChildrenBootcampContent'
export const metadata: Metadata = {
  title: 'Children & Teens Tech Bootcamp | AfricInnovate',
  description: 'Explore AfricInnovate’s supervised, project-based technology bootcamps for children and teens in Eket.',
}
export default function ChildrenBootcamp() {
  return <ChildrenBootcampContent initialNow={Date.now()} />
}
