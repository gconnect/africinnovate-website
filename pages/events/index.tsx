import Head from 'next/head'
import { safeContentList } from '@/lib/cmsList'
import { PostType } from '@/interfaces'
import EventLayout from '@/components/EventLayout'
export default function Events({
  data,
  now,
}: {
  data: PostType[]
  now: number
}) {
  return (
    <>
      <Head>
        <title>Upcoming Events | AfricInnovate</title>
        <meta
          name="description"
          content="Explore AfricInnovate workshops, community events and training gatherings."
        />
      </Head>
      <EventLayout data={data} now={now} full />
    </>
  )
}
export async function getServerSideProps() {
  return { props: { data: await safeContentList('events'), now: Date.now() } }
}
