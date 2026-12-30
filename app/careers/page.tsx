import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { TRAINER_FORM_URL } from '@/lib/siteContent'
import { FiArrowUpRight } from 'react-icons/fi'
import styles from '@/app/blockchain/blockchain.module.css'

export const metadata: Metadata = {
  title: 'Careers | AfricInnovate',
  description: 'Explore future work and trainer opportunities with AfricInnovate in Eket, Nigeria.',
  alternates: { canonical: 'https://www.africinnovate.com/careers' },
}
export default function Careers() {
  return (
    <div className="afr-shell afr-enter afr-careers-page">
      <section className="afr-section afr-careers-hero" aria-labelledby="careers-title">
        <div>
          <h1 id="careers-title">Help build the next<br /><span>generation of innovators.</span></h1>
          <p className="afr-lead">Help us make practical tech education and digital <span className="afr-careers-lead-end">solutions accessible to more people.</span></p>
        </div>
        <div className="afr-careers-photo" data-afr-scene="careers">
          <Image src="/Images/careers-hero-owner.webp" alt="Illustrative image of four technology community members collaborating on a laptop at AfricInnovate." fill sizes="(max-width: 740px) 100vw, 52vw" className="afr-photo" priority />
        </div>
      </section>
      <section className={styles.page + ' afr-careers-trainer'} id="afr-trainer-talent-pool" aria-labelledby="trainer-title">
        <div className={styles.trainerPool} data-afr-scene="trainer">
          <div>
            <h2 id="trainer-title">Join our trainer talent pool.</h2>
            <p>Experienced trainers across our technology and digital skills tracks can register their interest in future programmes and short-term teaching assignments. This is an expression of interest, not an open vacancy or guaranteed employment.</p>
          </div>
          <a className={styles.primary} href={TRAINER_FORM_URL} target="_blank" rel="noopener noreferrer">Register as a trainer <FiArrowUpRight aria-hidden /><span className={styles.srOnly}> (opens in a new tab)</span></a>
        </div>
      </section>
      <section className="afr-section afr-careers-explore" aria-labelledby="external-careers-title">
        <h2 id="external-careers-title">Looking for other opportunities?</h2>
        <p className="afr-lead">Explore the wider technology community for jobs, internships, hackathons and programmes.</p>
        <Link className="afr-button" href="/opportunities">Browse jobs &amp; opportunities <FiArrowUpRight aria-hidden /></Link>
      </section>
    </div>
  )
}
