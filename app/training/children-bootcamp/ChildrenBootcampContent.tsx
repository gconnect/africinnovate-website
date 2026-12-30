'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import ChildrenPhotoGallery from './ChildrenPhotoGallery'
import { useModalContext } from '@/contexts/ModalProvider'
import { CHILDREN_BOOTCAMP } from '@/lib/siteContent'
import { childrenBootcampGalleries, childrenBootcampHero, historicFormat, learningGroups } from '@/lib/childrenBootcamp'
import { getUpcomingChildrenBootcamps, registrationIsOpen } from '@/lib/eventContent'
import { useEventClock } from '@/lib/useEventClock'
export default function ChildrenBootcampContent({ initialNow }: { initialNow: number }) {
  const { toggleModal, setCourseHandler } = useModalContext()
  const now = useEventClock(initialNow)
  const upcoming = now === null ? [] : getUpcomingChildrenBootcamps(now)
  const galleries = childrenBootcampGalleries.filter(gallery => gallery.photos.length > 0)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const inquire = () => {
    setCourseHandler(CHILDREN_BOOTCAMP)
    toggleModal()
  }
  return (
    <div className="afr-shell afr-enter afr-children-page">
      <section className="afr-page-intro">
        <Link className="afr-textlink" href="/training">← Back to all training</Link>
        <div className={childrenBootcampHero ? "afr-child-hero" : "afr-child-hero afr-child-hero-no-photo"}>
          <div>
            <h1>Children & Teens <span>Tech Bootcamp.</span></h1>
            <p className="afr-lead">A guided introduction to the skills that help young learners create, think critically and build with technology.</p>
            <div className="afr-actions afr-training-intro-actions"><button className="afr-button" onClick={inquire}>Ask about the next bootcamp ↗</button>{galleries.length > 0 && <button type="button" className="afr-button afr-secondary" onClick={() => setActivePhoto(0)}>View past bootcamp photos</button>}</div>
          </div>
          {childrenBootcampHero ? (
            <figure className="afr-child-hero-photo">
              <div><Image src={childrenBootcampHero.src} alt={childrenBootcampHero.alt} fill priority sizes="(max-width:900px) 100vw, 44vw" /></div>
              {childrenBootcampHero.caption && <figcaption>{childrenBootcampHero.caption}</figcaption>}
            </figure>
          ) : null}

        </div>
      </section>
      {upcoming.length > 0 && (
        <section className="afr-section" aria-labelledby="afr-child-upcoming">
          <div className="afr-training-heading"><h2 id="afr-child-upcoming">Join the next bootcamp.</h2></div>
          {upcoming.map(event => (
            <article key={event.id} className="afr-card afr-featured-event">
              {event.image && <div className="afr-event-flyer"><Image src={event.image} alt={event.alt} fill sizes="(max-width:740px) 100vw, 300px" /></div>}
              <div className="afr-event-body">
                <h3>{event.title}</h3><p className="afr-event-date">Starts {event.dateLabel}</p><p>{event.detail}</p>
                {event.duration && <p>{event.duration}</p>}{event.price && <p>{event.price}</p>}{event.deadlineLabel && <p>{event.deadlineLabel}</p>}
                {now !== null && registrationIsOpen(event, now) && event.registrationUrl ? <a href={event.registrationUrl} className="afr-button">Register as a parent or guardian</a> : event.registrationUrl ? <p role="status">Registration closed</p> : <button className="afr-button" onClick={inquire}>Enquire about this bootcamp ↗</button>}
              </div>
            </article>
          ))}
        </section>
      )}
      <section className="afr-section" aria-labelledby="afr-kids-learning">
        <div className="afr-training-heading"><h2 id="afr-kids-learning">A programme built for every stage.</h2><p>Past programmes welcomed young people aged 7–17. The next intake’s age groups, prerequisites, schedule and fees will be confirmed by the training team.</p></div>
        <div className="afr-grid afr-grid-two afr-child-pathways">
          {learningGroups.map(group => (
            <article className="afr-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-section" aria-labelledby="afr-kids-format">
        <div className="afr-training-heading"><h2 id="afr-kids-format">From first steps to a final showcase.</h2><p>Our previous one-month bootcamp used a four-stage structure. Activities vary by age and the confirmed programme.</p></div>
        <div className="afr-grid afr-grid-four afr-child-format">
          {historicFormat.map((stage, index) => <article key={stage.title} className="afr-card"><span className="afr-number">0{index + 1}</span><h3>{stage.title}</h3><p>{stage.detail}</p></article>)}
        </div>
      </section>
      {galleries.length > 0 && (
        <section className="afr-section" aria-labelledby="afr-kids-gallery">
          <div className="afr-training-heading"><h2 id="afr-kids-gallery">See what our young creators built.</h2><p>Real moments from earlier AfricInnovate children and teen bootcamps.</p></div>
          <ChildrenPhotoGallery galleries={galleries} activePhoto={activePhoto} setActivePhoto={setActivePhoto} />
        </section>
      )}
      <section className="afr-section" aria-labelledby="afr-kids-parents">
        <div className="afr-training-heading"><h2 id="afr-kids-parents">For parents and guardians.</h2><p>Ask us about the next intake before registering or paying.</p></div>
        <div className="afr-faq">
          <details><summary>Does my child need coding experience?</summary><p>Activities are adapted to different skill levels. The team can advise on the right group for a beginner or a returning learner.</p></details>
          <details><summary>What are the dates, fees and requirements?</summary><p>These are announced for each confirmed intake. The training team will explain the schedule, age groups, equipment and payment requirements.</p></details>
          <details><summary>How is online and AI activity handled?</summary><p>Learning is age-appropriate and supervised. Activities emphasize safe online habits, age-suitable tools and responsible AI use; do not share children’s personal information in enquiry forms.</p></details>
        </div>
      </section>
      <section className="afr-shell afr-section afr-child-final">
        <div className="afr-band">
          <div><h2>Let’s find the right programme<br />for your child.</h2><p>Parents and guardians can ask about the next intake and receive the confirmed details when available.</p></div>
          <button className="afr-button" onClick={inquire}>Contact the training team ↗</button>
        </div>
      </section>
    </div>
  )
}
