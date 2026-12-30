'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const communityPhotos = [
  {
    src: '/Images/community-2026/get-skilled-up-2025-training-dsc1401.webp',
    alt: 'A facilitator guides adult learners at their laptops during AfricInnovate’s Get Skilled Up training in December 2025.',
    label: 'Adult tech training',
    date: 'Get Skilled Up · 2025',
    position: 'center 47%',
  },
  {
    src: '/Images/children-bootcamp/2026-instructor-wide.webp',
    alt: 'Facilitators guiding children at laptops in the July 2026 AfricInnovate children’s tech bootcamp.',
    label: 'Children’s tech training',
    date: 'Bootcamp · 2026',
    position: 'center 55%',
  },
  {
    src: '/Images/community-2026/django-girls-2026.webp',
    alt: 'Participants working together on laptops at the Django Girls Eket coding workshop.',
    label: 'Django Girls Eket workshop',
    date: 'July 2026',
    position: 'center',
  },
  {
    src: '/Images/community-2026/devfest-eket-2026-speaker.webp',
    alt: 'A speaker presenting at DevFest Eket 2026 at AfricInnovate',
    label: 'DevFest Eket 2026',
    date: '2026',
    position: 'center 45%',
  },
  {
    src: '/Images/community-2026/figma-community-gathering.webp',
    alt: 'Friends of Figma Eket community members together at AfricInnovate',
    label: 'Figma Config · Friends of Figma Eket',
    date: 'Design community',
    position: 'center 18%',
  },
  {
    src: '/Images/community-2026/wordpress-eket-community-group.webp',
    alt: 'Eket WordPress Community group at AfricInnovate',
    label: 'Eket WordPress Community',
    date: 'Community event',
    position: 'center 55%',
  },
  {
    src: '/Images/community-2026/build-ai-demo-2026.webp',
    alt: 'Developers demonstrating a project during Build with AI Eket',
    label: 'Build with AI Eket',
    date: 'April 2026',
    position: 'center 68%',
  },
  {
    src: '/Images/community-2026/founders-meetup-2026.webp',
    alt: 'A speaker engaging attendees at the Eket Founders Meetup',
    label: 'Eket Founders Meetup',
    date: 'March 2026',
    position: 'center',
  },
  {
    src: '/Images/community-2026/wtm-iwd-eket-speaking.webp',
    alt: 'Glory Justin speaking at Women Techmakers Eket’s 2026 Break the Pattern event at AfricInnovate.',
    label: 'Women Techmakers Eket',
    date: 'April 2026',
    position: 'center 25%',
  },
  {
    src: '/Images/community-2026/cartesi-onsite-workshop-2024.webp',
    alt: 'Glory Justin speaking at the February 2024 Cartesi developer workshop at AfricInnovate.',
    label: 'Cartesi Workshop',
    date: 'February 2024',
    position: 'center 14%',
  },
]

export default function CommunityMoments() {
  const viewport = useRef<HTMLDivElement>(null)
  const [canPrevious, setCanPrevious] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const update = () => {
    const el = viewport.current
    if (!el) return
    setCanPrevious(el.scrollLeft > 3)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 3)
  }
  useEffect(() => {
    const el = viewport.current
    if (!el) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])
  const move = (direction: number) => {
    const el = viewport.current
    const card = el?.querySelector<HTMLElement>('.afr-photo-tile')
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduced ? 'auto' : 'smooth' })
  }
  return (
    <section className="afr-shell afr-community-strip" aria-label="Recent community moments">
      <div className="afr-community-controls">
        <p>Community moments</p>
        <div className="afr-gallery-buttons">
          <button type="button" aria-label="Previous community photo" aria-controls="afr-community-photo-gallery" disabled={!canPrevious} onClick={() => move(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" aria-label="Next community photo" aria-controls="afr-community-photo-gallery" disabled={!canNext} onClick={() => move(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
      <div
        id="afr-community-photo-gallery"
        className="afr-photo-grid afr-photo-carousel"
        role="region"
        aria-label="Community photo gallery, scroll to view more photos"
        tabIndex={0}
        ref={viewport}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }}
      >
        {communityPhotos.map((photo) => (
          <figure className="afr-photo-tile" key={photo.src}>
            <div>
              <Image src={photo.src} alt={photo.alt} fill
                sizes="(max-width:540px) 85vw, (max-width:900px) 48vw, (max-width:1232px) 33vw, 390px"
                style={{ objectPosition: photo.position }}
                className="afr-photo"
              />
            </div>
            <figcaption>
              <strong>{photo.label}</strong>
              <span>{photo.date}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="afr-strip-caption">
        <p>Real people. Real projects. A community that builds together.</p>
        <Link href="/past-events" className="afr-textlink">Explore community moments ↗</Link>
      </div>
    </section>
  )
}
