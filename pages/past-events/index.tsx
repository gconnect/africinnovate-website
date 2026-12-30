import Head from 'next/head'
import { safeContentList } from '@/lib/cmsList'
import Link from 'next/link'
import { PostType } from '@/interfaces'
import EventCard from '@/components/ui/EventCard'
import { visiblePastHighlights, selectCmsPast } from '@/lib/eventContent'
import { useEventClock } from '@/lib/useEventClock'
import HighlightCard from '@/components/ui/HighlightCard'
export default function PastEvents({
  data,
  now,
}: {
  data: PostType[]
  now: number
}) {
  const current = useEventClock(now)
  const past = current === null ? [] : selectCmsPast(data, current)
  const photoHighlights = visiblePastHighlights.filter(item => item.image)
  const textHighlights = visiblePastHighlights.filter(item => !item.image)
  return (
    <div className="afr-shell afr-enter">
      <Head>
        <title>Past Events | AfricInnovate</title>
        <meta
          name="description"
          content="Explore the AfricInnovate community’s past events and workshops in Eket."
        />
      </Head>
      <section className="afr-page-intro">
        <p className="afr-kicker">Community highlights</p>
        <h1>
          Making things happen<span>.</span>
        </h1>
        <p className="afr-lead">
          Learning, sharing and building together in Eket.
        </p>
        <Link href="/events" className="afr-textlink">
          See upcoming events ↗
        </Link>
      </section>
      <section className="afr-section">
        <h2>Community highlights.</h2>
        <div className="afr-grid afr-grid-two afr-steps afr-past-grid">
          {[...photoHighlights, ...textHighlights].map(item => <HighlightCard key={item.id} item={item} showGallery />)}
        </div>
      </section>
      {past.length > 0 && (
        <section className="afr-section">
          <h2>Event archive</h2>
          <div className="afr-grid afr-grid-three afr-steps">
            {past.map(item => <EventCard key={item.sys.id} post={item} />)}
          </div>
        </section>
      )}
    </div>
  )
}
export async function getServerSideProps() {
  return { props: { data: await safeContentList('events'), now: Date.now() } }
}
