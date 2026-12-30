import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Digital Skills Training | AfricInnovate',
  description:
    'Explore AfricInnovate’s digital skills tracks, bootcamps and specialist programs.',
}
export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
