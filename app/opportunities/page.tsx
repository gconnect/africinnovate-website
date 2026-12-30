import type { Metadata } from 'next'
import OpportunityBoard from '@/app/blockchain/OpportunityBoard'
import styles from '@/app/blockchain/blockchain.module.css'

export const revalidate = 3600
export const metadata: Metadata = {
  title: 'Opportunities | AfricInnovate',
  description: 'Discover curated jobs, internships, hackathons and programmes across technology and digital careers. Apply directly through verified source links.',
  alternates: { canonical: 'https://www.africinnovate.com/opportunities' },
}

export default function OpportunitiesPage() {
  return (
    <div className={styles.page + ' ' + styles.opportunityPage}>
      <OpportunityBoard initialNow={Date.now()} />
    </div>
  )
}
