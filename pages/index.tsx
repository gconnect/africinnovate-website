import Hero from '@/components/ui/Hero'
import AboutSection, { PartnershipCTA } from '@/components/ui/AboutSection'
import BlogLayout from '@/components/BlogLayout'
import EventLayout from '@/components/EventLayout'
import { PostType } from '@/interfaces'
import Head from 'next/head'
import { safeContentList } from '@/lib/cmsList'
export default function Home({
  data,
  eventData,
  now,
}: {
  data: PostType[]
  eventData: PostType[]
  now: number
}) {
  return (
    <>
      <Head>
        <title>AfricInnovate | Learn, Build, Innovate</title>
        <meta
          name="description"
          content="AfricInnovate is your Eket hub for practical digital skills, software solutions, blockchain and collaborative workspaces."
        />
        <link rel="canonical" href="https://www.africinnovate.com/" />

      </Head>

      <Hero />
      <AboutSection />
      <EventLayout data={eventData} now={now} />
      <BlogLayout title="Our blog" data={data} />
      <PartnershipCTA />
    </>
  )
}
export async function getServerSideProps() {
  const [eventData, data] = await Promise.all([
    safeContentList('events'),
    safeContentList('blog'),
  ])
  return { props: { data, eventData, now: Date.now() } }
}
