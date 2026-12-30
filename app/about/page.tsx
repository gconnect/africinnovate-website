import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
export const metadata: Metadata = {
  title: 'About AfricInnovate | Learn, Build, Innovate',
  description:
    'Get to know the AfricInnovate community and our mission to expand practical technology education from Eket, Nigeria.',
}
const values = [
  [
    'Collaboration',
    'We learn and build together, sharing feedback that helps everyone improve.',
  ],
  [
    'Openness',
    'We welcome different backgrounds, ideas and perspectives with respect.',
  ],
  [
    'Diligence',
    'We choose durable solutions over quick fixes and take responsibility for our work.',
  ],
  ['Empathy', 'We listen carefully and build with people’s needs in mind.'],
]
export default function About() {
  return (
    <div className="afr-shell afr-enter">
      <section className="afr-page-intro">
        <p className="afr-kicker">About AfricInnovate</p>
        <h1>
          A community of developers,
          <br />
          dreamers and <span>doers.</span>
        </h1>
        <p className="afr-lead afr-about-intro-lead">
          Eket’s tech training, software and coworking hub since 2020.
        </p>
      </section>
      <div className="afr-about-photo afr-about-event-photo afr-about-owner-photo" data-afr-scene="story">
        <Image
          src="/Images/community-2026/about-community-owner.webp"
          alt="Illustrative view of three people collaborating at a laptop in the AfricInnovate workspace."
          fill
          sizes="(max-width: 1232px) calc(100vw - 32px), 1200px"
          className="afr-photo"
        />
      </div>
      <section className="afr-section afr-grid afr-grid-two afr-purpose">
        <article className="afr-card">
          <p className="afr-kicker">01 · Mission</p>
          <h2>Make tech accessible.</h2>
          <p>
            Equip people and organizations with practical skills, knowledge and
            experiences to thrive in the digital economy.
          </p>
        </article>
        <article className="afr-card">
          <p className="afr-kicker">02 · Vision</p>
          <h2>Grow African innovation.</h2>
          <p>
            A future where people across Africa can access quality technology
            education, contribute to innovation and build prosperous careers and
            businesses.
          </p>
        </article>
      </section>
      <section className="afr-section">
        <div className="afr-section-heading">
          <h2>What guides us.</h2>
        </div>
        <div className="afr-grid afr-grid-four">
          {values.map(([title, description], i) => (
            <article className="afr-card" key={title}>
              <span className="afr-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-band">
        <div>
          <h2>Let’s build together.</h2>
          <p>
            Explore the opportunities to learn, collaborate or partner with us.
          </p>
        </div>
        <Link href="/partnerships" className="afr-button">
          Get involved ↗
        </Link>
      </section>
    </div>
  )
}
