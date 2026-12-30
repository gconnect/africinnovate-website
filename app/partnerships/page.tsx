import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PARTNERSHIP_ENQUIRY } from '@/lib/siteContent'
import ContactEnquiryButton from '@/components/ui/ContactEnquiryButton'
export const metadata: Metadata = {
  title: 'Partnerships | AfricInnovate',
  description:
    'Collaborate with AfricInnovate on digital skills, community initiatives and ecosystem development.',
}
export default function Partners() {
  return (
    <div className="afr-shell afr-enter">
      <section className="afr-page-intro afr-partners-hero">
        <div>
        <p className="afr-kicker">Partnerships</p>
        <h1>
          Build opportunities
          <br />
          <span>together.</span>
        </h1>
        <p className="afr-lead">
          We welcome collaboration with educators, employers, community
          organizations and technology ecosystems working toward accessible
          digital skills and meaningful innovation.
        </p>
        <ContactEnquiryButton kind={PARTNERSHIP_ENQUIRY}>Propose a partnership</ContactEnquiryButton>
        </div>
        <div className="afr-partners-photo" data-afr-scene="partners">
          <Image src="/Images/partnerships-hero-owner.webp" alt="Illustrative image of four people discussing ideas together at an AfricInnovate table." fill sizes="(max-width:740px) calc(100vw - 32px), (max-width:1232px) 40vw, 465px" className="afr-photo" priority />
        </div>
      </section>
      <section className="afr-section">
        <h2>Ways to collaborate.</h2>
        <div className="afr-grid afr-grid-three afr-steps afr-collaboration">
          {[
            [
              'Schools & universities',
              'Explore technical workshops, skills development, internships and hands-on learning.',
            ],
            [
              'Employers',
              'Connect with developing talent, explore mentorship and discuss career pathways.',
            ],
            [
              'Community organizations',
              'Co-create programs addressing local digital skills and technology access.',
            ],
            [
              'Ecosystems & open source',
              'Explore technical education, workshops and opportunities to contribute.',
            ],
            [
              'Sponsors & funders',
              'Discuss measurable programs, learner support and community initiatives.',
            ],
            [
              'Founders & businesses',
              'Explore collaboration through product design, software development and events.',
            ],
          ].map(([t, d]) => (
            <article key={t} className="afr-card">
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-band">
        <div>
          <h2>See how we bring people together.</h2>
          <p>Explore past activities and contact us about a future program.</p>
        </div>
        <Link href="/past-events" className="afr-button">
          Past events ↗
        </Link>
      </section>
    </div>
  )
}
