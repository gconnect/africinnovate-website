'use client'
import { useEffect, useRef, useState } from 'react'
import Signal from './Signal'
import Link from 'next/link'
const roles = [
  'Developers',
  'Designers',
  'DevOps engineers',
  'Data analysts',
  'Dreamers',
  'Doers',
  'Builders',
  'Founders',
  'AI Engineers',
  'Cyber Security Engineers',
  'Web3 devs',
]
// V10 updated owner-supplied estimates: 1,500+ programme participations, 600+ quarterly bootcamp, 100+ events.
// Earlier documented figures: 1,150 reported participations, 500 quarterly bootcamp, 34 event editions.
// 350+ is the conservative workspace lower bound from deduplicated booking records.
// Participation totals are not unique learners; quarterly bootcamp is a subset, not additive.
const metrics = [
  ['1,500+', 'Learners & programme participants'],
  ['600+', 'Quarterly bootcamp participants'],
  ['350+', 'Workspace users'],
  ['100+', 'Events hosted'],
]
export default function Hero() {
  const hero = useRef<HTMLElement>(null)
  const [role, setRole] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const motion = (e: MediaQueryList | MediaQueryListEvent) => {
      setReducedMotion(e.matches)
      setPaused(e.matches)
    }
    motion(media)
    media.addEventListener('change', motion)
    return () => media.removeEventListener('change', motion)
  }, [])
  useEffect(() => {
    if (paused) return
    let visible = true
    let timer: number | undefined
    const sync = () => {
      window.clearInterval(timer)
      if (visible && !document.hidden) {
        timer = window.setInterval(() => setRole(i => (i + 1) % roles.length), 4200)
      }
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      sync()
    }) : null
    if (hero.current) observer?.observe(hero.current)
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.clearInterval(timer)
    }
  }, [paused])
  return (
    <section ref={hero} className="afr-home-hero afr-enter">
      <Signal />
      <div className="afr-shell afr-center-hero">
        <h1>
          Innovation fueled by the
          <br className="afr-hero-break" /> community of{' '}
          <span className="sr-only">
            developers, designers, data analysts, dreamers, doers, builders, founders, AI engineers, cyber security engineers and Web3 developers.
          </span>
          <span className="afr-rotator" aria-hidden="true">
            <span className="afr-rotate-word" data-long={roles[role].length > 20 || (reducedMotion && paused)} key={role}>
              {reducedMotion && paused ? 'Builders & innovators' : roles[role]}.
            </span>
          </span>
        </h1>
        <button
          type="button"
          className="afr-rotate-control"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={
            paused
              ? 'Play rotating community roles'
              : 'Pause rotating community roles'
          }
        >
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
        <p className="afr-lead">
          Join AfricInnovate Technologies on a journey to build a generation of
          innovators. Learn practical digital skills, collaborate with a vibrant
          community and turn ideas into real solutions.
        </p>
        <div className="afr-actions afr-center-actions">
          <Link href="/training" className="afr-button">
            Explore training ↗
          </Link>
          <Link href="/services" className="afr-button afr-secondary">
            Explore our services
          </Link>
        </div>
        <div
          className="afr-hero-metrics"
          aria-label="AfricInnovate community impact"
        >
          {metrics.map(([number, label], index) => (
            <div key={label} data-afr-step={index}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
