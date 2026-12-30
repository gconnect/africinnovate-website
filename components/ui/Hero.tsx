'use client'
import { useEffect, useState } from 'react'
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
    const timer = window.setInterval(
      () => setRole((i) => (i + 1) % roles.length),
      4200,
    )
    return () => window.clearInterval(timer)
  }, [paused])
  return (
    <section className="afr-home-hero afr-enter">
      <svg className="afr-hero-motion-art" viewBox="0 0 1440 610" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="afr-motion-halo">
            <stop stopColor="#1463cc" stopOpacity=".20" />
            <stop offset="1" stopColor="#1463cc" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="afr-motion-route">
            <stop stopColor="#ffbe0b" stopOpacity=".12" />
            <stop offset=".58" stopColor="#ffbe0b" stopOpacity=".48" />
            <stop offset="1" stopColor="#759aff" stopOpacity=".13" />
          </linearGradient>
        </defs>
        <ellipse cx="1240" cy="155" rx="340" ry="245" fill="url(#afr-motion-halo)" />
        <ellipse cx="160" cy="350" rx="320" ry="245" fill="url(#afr-motion-halo)" />
        <g className="afr-motion-route-lines">
          <path d="M-42 365H90L143 312H228L270 270H316 M-30 450H70L121 399H170L233 336" stroke="url(#afr-motion-route)" strokeWidth="1.3" pathLength="1" />
          <path d="M1170 72H1257L1305 120H1415L1470 175 M1121 202H1224L1294 272H1371L1440 341 M1190 345H1302L1350 393H1460" stroke="url(#afr-motion-route)" strokeWidth="1.3" pathLength="1" />
          <path d="M82 85V156L131 205V245 M1328 37V62L1370 104" stroke="#4c78c9" strokeOpacity=".28" strokeWidth="1" pathLength="1" />
        </g>
        <g className="afr-motion-route-nodes" stroke="#ffbe0b" strokeWidth="1.4">
          <circle cx="90" cy="365" r="4" /><circle cx="228" cy="312" r="3" />
          <circle cx="170" cy="399" r="3" /><circle cx="131" cy="205" r="4" />
          <circle cx="1257" cy="72" r="4" /><circle cx="1294" cy="272" r="4" /><circle cx="1350" cy="393" r="3" />
        </g>
        <g className="afr-motion-orbits" stroke="#3a65a9" strokeOpacity=".22" strokeWidth="1">
          <circle cx="144" cy="314" r="132" strokeDasharray="3 8" /><circle cx="1320" cy="220" r="155" strokeDasharray="3 8" />
        </g>
      </svg>
      <div className="afr-shell afr-center-hero">
        <h1>
          Innovation fueled by the
          <br className="afr-hero-break" /> community of{' '}
          <span className="sr-only">
            developers, designers, data analysts, dreamers, doers, builders, founders, AI engineers, cyber security engineers and Web3 developers.
          </span>
          <span className="afr-rotator" aria-hidden="true">
            <span className="afr-rotate-word" key={role}>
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
          {metrics.map(([number, label]) => (
            <div key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
