import snapshot from '@/data/opportunities.json'
import { courses } from '@/lib/courseCatalog'

export type OpportunityKind = 'Job' | 'Internship' | 'Hackathon' | 'Programme'
export interface Opportunity {
  id: string
  kind: OpportunityKind
  title: string
  organisation: string
  location: string
  detail: string
  source: string
  href: string
  tracks: string[]
  level: string
  checkedOn: string
  checkedAt: string
  status: 'open' | 'unverified' | 'closed'
  visibleUntil: string
  closesAt?: string
  deadline?: string
  officialGuide?: { label: string; href: string }
}
export const opportunities = snapshot.listings as Opportunity[]
export const opportunityTracks = courses.map(({ id, title }) => ({id, title}))
export const opportunitySources = [
  {name:'Canonical Careers', type:'Jobs · graduate roles', detail:'Remote open-source engineering, design, product and cloud careers.', href:'https://canonical.com/careers/all'},
  {name:'Moniepoint Careers', type:'Jobs', detail:'Fintech roles across Nigeria and other listed hiring locations.', href:'https://job-boards.greenhouse.io/moniepoint'},
  {name:'SAP Careers', type:'Jobs · programmes', detail:'Search graduate, internship and experienced roles by location.', href:'https://jobs.sap.com/'},
  {name:'Devpost', type:'Hackathons', detail:'Explore online competitions across software, AI and design.', href:'https://devpost.com/hackathons'},
  {name:'Layer3', type:'Internship programmes', detail:'Check upcoming Nigerian technology internship cohorts; dates and roles vary.', href:'https://www.layer3.ng/internships'},
  {name:'Web3 Jobs in Nigeria', type:'Jobs', detail:'Discover blockchain roles and check each employer’s application page.', href:'https://web3.career/web3-jobs-nigeria'},
  {name:'Ethereum Foundation', type:'Jobs', detail:'Protocol research, ecosystem and engineering careers.', href:'https://jobs.ashbyhq.com/ethereum-foundation'},
  {name:'Superteam Earn Nigeria', type:'Bounties · jobs', detail:'Solana ecosystem work and challenges relevant to Nigeria.', href:'https://superteam.fun/earn/regions/nigeria'},
  {name:'ETHGlobal', type:'Hackathons', detail:'Official calendar for Ethereum builder events.', href:'https://ethglobal.com/events'},
  {name:'HackQuest', type:'Hackathons', detail:'Ecosystem challenges and developer programmes.', href:'https://www.hackquest.io/hackathons'},
]

export function activeOpportunities(now: number, kind: 'All' | OpportunityKind = 'All', query = '', track = 'All', entryOnly = false) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return opportunities.filter((item) => {
    const labels = opportunityTracks.filter(t => item.tracks.includes(t.id)).map(t => t.title)
    const terms = [item.title,item.organisation,item.location,item.detail,item.kind,item.level,...labels].join(' ').toLowerCase()
    return item.status === 'open' && now < Date.parse(item.visibleUntil) &&
      (!item.closesAt || now < Date.parse(item.closesAt)) &&
      (kind === 'All' || item.kind === kind) &&
      (track === 'All' || item.tracks.includes(track)) &&
      (!entryOnly || ['Entry level','Beginner friendly'].includes(item.level)) &&
      words.every(word => terms.includes(word))
  })
}
