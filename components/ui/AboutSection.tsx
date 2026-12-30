import Image from 'next/image'
import Link from 'next/link'
import CommunityMoments from './CommunityMoments'
const services = [
  [
    '01',
    'Practical training',
    'Build in-demand skills through hands-on learning, mentorship and projects.',
    '/training',
    'Find your track',
  ],
  [
    '02',
    'Software solutions',
    'Plan and build software around the needs of your organization.',
    '/services',
    'Explore our services',
  ],
  [
    '03',
    'Co-working & events',
    'Find a place to work, collaborate or host your next event in Eket.',
    '/workspace',
    'Explore our space',
  ],
  [
    '04',
    'Blockchain',
    'Learn decentralized technology, contribute to open source and discover ecosystem opportunities.',
    '/blockchain',
    'Explore blockchain',
  ],
]
export default function AboutSection() {
  return (
    <>
      <CommunityMoments />
      <section className="afr-shell afr-section">
        <div className="afr-section-heading">
          <div>
            <p className="afr-kicker">What we do</p>
            <h2>
              Make progress,
              <br />
              whatever your starting point.
            </h2>
          </div>
        </div>
        <div className="afr-grid afr-grid-four">
          {services.map(([no, title, description, url, link]) => (
            <Link className="afr-card afr-service-card" key={no} href={url}>
              <span className="afr-number">{no} /</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="afr-textlink">{link} ↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="afr-shell afr-section afr-split" id="more-than-a-place-to-learn">
        <div className="afr-img afr-home-community-photo">
          <Image
            src="/Images/community-2026/home-community-experience-ai-clean.webp"
            alt="Community members and a young learner taking part in a hands-on activity at AfricInnovate, in a Women Tech Makers Eket image."
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
            className="afr-photo"
          />
        </div>
        <div>
          <p className="afr-kicker">Built around community</p>
          <h2>More than a place to learn.</h2>
          <p className="afr-lead">
            We believe technology education works best when people learn by
            building, receive meaningful feedback and are part of a community.
          </p>
          <Link href="/about" className="afr-textlink">
            Get to know us ↗
          </Link>
        </div>
      </section>
    </>
  )
}
export function PartnershipCTA() {
  return (
    <section className="afr-shell afr-section">
      <div className="afr-band">
        <div>
          <p className="afr-kicker">Build together</p>
          <h2>Let's create opportunities that last.</h2>
          <p>
            Partner with us on training, community programs, open-source
            learning and practical digital solutions.
          </p>
        </div>
        <Link className="afr-button" href="/partnerships">
          Explore partnership options ↗
        </Link>
      </div>
    </section>
  )
}
