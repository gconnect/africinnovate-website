'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { PostType } from '@/interfaces'
import EventCard from './ui/EventCard'
import HighlightCard from './ui/HighlightCard'
import { getUpcomingPlannedEvents, visiblePastHighlights, registrationIsOpen, selectCmsUpcoming, selectCmsPast } from '@/lib/eventContent'
import { FUTURE_COHORT_FORM_URL } from '@/lib/siteContent'
import { useEventClock } from '@/lib/useEventClock'
export default function EventLayout({ data, full = false, now }: { data: PostType[]; full?: boolean; now?: number }) {
  const Heading = full ? 'h2' : 'h3'
  const current = useEventClock(now)
  // The server supplies the initial time; fallback to highlights until hydration where unavailable.
  const local = current === null ? [] : getUpcomingPlannedEvents(current)
  const upcoming = current === null ? [] : selectCmsUpcoming(data, current)
  const hasUpcoming = local.length > 0 || upcoming.length > 0
  const heading = hasUpcoming ? 'Upcoming events' : 'Recent community events'
  const recent = visiblePastHighlights.filter(item => item.image).slice(0, full ? undefined : 3)
  const archived = current === null ? [] : selectCmsPast(data, current)
  const carousel = useRef<HTMLDivElement>(null)
  const scrollPast = (direction: number) => {
    const el = carousel.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * .82, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  if (!hasUpcoming && !recent.length) return null
  return (
    <section className="afr-shell afr-section" aria-labelledby="afr-current-events" data-afr-events={full || undefined}>
      <div className="afr-section-heading">
        <div>
          <p className="afr-kicker">Community & events</p>
          {full ? <h1 id="afr-current-events">{heading}<span>.</span></h1> : <h2 id="afr-current-events">{heading}</h2>}
        </div>
        <Link href="/past-events" className="afr-textlink">View past events ↗</Link>
      </div>
      {hasUpcoming && (
        <>
          {local.map(event => (
            <article className="afr-card afr-featured-event" key={event.id}>
              {event.image && <div className="afr-event-flyer"><Image src={event.image} alt={event.alt} fill sizes="(max-width:740px) 100vw, 320px" /></div>}
              <div className="afr-event-body">
                {event.cohort && <p className="afr-kicker">{event.cohort}</p>}
                <Heading>{event.title}</Heading>
                <p className="afr-event-date">Starts {event.dateLabel}</p>
                <p>{event.detail}</p>
                {(event.duration || event.price) && <div className="afr-pills">{event.duration && <span>{event.duration}</span>}{event.price && <span>{event.price}</span>}</div>}
                {event.deadlineLabel && <p>{event.deadlineLabel}</p>}
                <div className="afr-actions">
                  {event.registrationUrl && (current !== null && registrationIsOpen(event, current) ? (
                    <a className="afr-button" href={event.registrationUrl}>{event.category !== 'event' ? 'Register for the bootcamp' : 'Register for the event'} ↗</a>
                  ) : (
                    <p role="status" className="afr-event-closed">Registration closed</p>
                  ))}
                  {event.category === 'training' && <a className="afr-button afr-secondary" href={FUTURE_COHORT_FORM_URL}>Join a future cohort ↗</a>}
                </div>
              </div>
            </article>
          ))}
          {upcoming.length > 0 && <div className="afr-grid afr-grid-three">{upcoming.map(item => <EventCard post={item} key={item.sys.id} />)}</div>}
        </>
      )}
      {!hasUpcoming && !full && (
        <div className="afr-grid afr-grid-three afr-past-grid">
          {recent.map(item => <HighlightCard key={item.id} item={item} />)}
        </div>
      )}
      {full && (recent.length > 0 || archived.length > 0) && (
        <section className="afr-event-recent" aria-label="Past events">
          <div className="afr-section-heading">
            {hasUpcoming ? <h2>Past events.</h2> : <h2>Explore past events.</h2>}
            <div className="afr-gallery-buttons">
              <button type="button" aria-label="Previous past events" onClick={() => scrollPast(-1)}>‹</button>
              <button type="button" aria-label="Next past events" onClick={() => scrollPast(1)}>›</button>
            </div>
          </div>
          <div className="afr-event-carousel" ref={carousel} tabIndex={0} aria-label="Scroll to explore past event cards">
            {recent.map(item => <HighlightCard key={item.id} item={item} showGallery />)}
            {archived.map(item => <EventCard post={item} key={item.sys.id} />)}
          </div>
          <Link href="/past-events" className="afr-textlink">View all past events ↗</Link>
        </section>
      )}
    </section>
  )
}
