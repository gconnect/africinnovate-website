import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCalendar,
  FiCompass,
  FiCode,
  FiLayers,
  FiUsers,
} from 'react-icons/fi'
import SpacePhoto from '@/public/Images/community-2026/cartesi-onsite-workshop-2024.webp'
import styles from './blockchain.module.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.africinnovate.com'),
  title: 'Blockchain & Web3 | AfricInnovate',
  description:
    'Learn blockchain development, build meaningful Web3 products, and explore ecosystem collaborations with AfricInnovate Technologies in Eket, Nigeria.',
  alternates: { canonical: 'https://www.africinnovate.com/blockchain' },
  openGraph: {
    title: 'Blockchain & Web3 | AfricInnovate',
    description:
      'Practical blockchain education, Web3 engineering and community collaboration in Africa.',
    url: 'https://www.africinnovate.com/blockchain',
    siteName: 'AfricInnovate',
    type: 'website',
  },
}

const contactEmail = 'info@africinnovate.com'
const inquiry = (subject: string) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`

const pathways = [
  {
    icon: FiBookOpen,
    number: '01',
    name: 'Learn blockchain',
    audience: 'For students & aspiring developers',
    description:
      'Start with the fundamentals, then build your first smart contract and connect it to a working application. Learn by writing, testing and deploying code.',
    topics: [
      'Blockchain foundations',
      'Solidity & smart contracts',
      'Hands-on projects',
    ],
    link: '/training',
    action: 'Explore training',
  },
  {
    icon: FiCode,
    number: '02',
    name: 'Build Web3 products',
    audience: 'For developers & businesses',
    description:
      'Explore practical uses of decentralised technology and design solutions around real problems, from early prototypes to tested applications and integrations.',
    topics: [
      'Smart contracts & dApps',
      'Web3 integrations',
      'Architecture & prototyping',
    ],
    link: inquiry('Blockchain project inquiry'),
    action: 'Discuss a project',
  },
  {
    icon: FiUsers,
    number: '03',
    name: 'Grow the ecosystem',
    audience: 'For protocols, communities & partners',
    description:
      'Work with us to bring technical education and developer opportunities closer to African learners through workshops, bootcamps and collaborative programmes.',
    topics: [
      'Developer onboarding',
      'Community workshops',
      'Open-source collaboration',
    ],
    link: inquiry('Blockchain ecosystem partnership'),
    action: 'Partner with us',
  },
]

const questions = [
  {
    title: 'Do I need previous blockchain experience?',
    answer:
      'No blockchain experience is required to start exploring the foundations. Basic programming and web development knowledge is useful for the smart contract and dApp modules.',
  },
  {
    title: 'Do I need to buy cryptocurrency to learn?',
    answer:
      'No. Learning exercises can use local development networks and test networks with test tokens. Never share private keys or seed phrases.',
  },
  {
    title: 'When is the next training cohort?',
    answer:
      'Please check our Training page for the current intake, schedule, prerequisites and fees.',
  },
  {
    title: 'Can my organisation collaborate with AfricInnovate?',
    answer:
      'Yes. We welcome discussions with blockchain ecosystems, developer communities, universities and organisations interested in practical education, workshops and technical projects. We agree the scope, format and resources together.',
  },
]

function NetworkGraphic() {
  return (
    <div className={styles.network} data-afr-scene="network">
      <div className={styles.networkHeader}>
        <span>
          <span className={styles.statusDot} /> LEARNING BY BUILDING
        </span>
        <span>WEB3 / 01</span>
      </div>
      <svg
        className={styles.networkArt}
        viewBox="0 0 560 410"
        role="img"
        aria-labelledby="blockchain-graphic-title"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="blockchain-graphic-title">
          A network connecting blockchain learning, code, security and community
        </title>
        <defs>
          <linearGradient id="block-face" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#183d78" />
            <stop offset="1" stopColor="#071c40" />
          </linearGradient>
          <linearGradient id="block-gold" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#ffe295" />
            <stop offset="1" stopColor="#ffae00" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#7794cd" strokeOpacity=".24">
          <circle cx="280" cy="204" r="174" />
          <circle cx="280" cy="204" r="125" strokeDasharray="5 9" />
          <path
            d="M60 204H500M280 20V386M105 75L455 333M455 75L105 333"
            strokeDasharray="3 8"
          />
        </g>
        {[
          [150, 112],
          [410, 112],
          [112, 279],
          [448, 279],
        ].map(([x, y], index) => (
          <g key={x} style={{ animationDelay: `${index * 155}ms` }}>
            <path d={`M280 194L${x} ${y}`} stroke="#72a9f5" strokeWidth="2" />
            <path className={styles.transmission} pathLength="1" d={`M280 194L${x} ${y}`} stroke="#ffbe0b" strokeWidth="3" strokeLinecap="round" />
            <g transform={`translate(${x} ${y})`} className={styles.peer}>
              <path
                d="M0 -29L35 -8V31L0 52L-35 31V-8Z"
                fill="url(#block-face)"
                stroke="#6a9fe3"
                strokeWidth="1.5"
              />
              <path
                d="M0 -29L35 -8L0 12L-35 -8ZM0 12V52"
                fill="none"
                stroke="#a6c8fc"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="-8" r="4" fill="#ffbc27" />
            </g>
          </g>
        ))}
        <g transform="translate(280 194)">
          <path
            d="M0 -75L78 -31V58L0 103L-78 58V-31Z"
            fill="url(#block-gold)"
            stroke="#fff0c2"
            strokeWidth="2"
          />
          <path
            d="M0 -75L78 -31L0 14L-78 -31ZM0 14V103"
            fill="none"
            stroke="#815015"
            strokeWidth="2"
          />
          <path d="M-16 -32L0 -46L16 -32L0 -19Z" fill="#123159" />
          <path d="M-16 -28L0 -13L16 -28L0 -6Z" fill="#123159" opacity=".8" />
        </g>
        <g fontSize="13" fontWeight="600" fill="#c9dcf7" textAnchor="middle">
          <text x="150" y="70">
            LEARN
          </text>
          <text x="410" y="70">
            CODE
          </text>
          <text x="112" y="351">
            SECURITY
          </text>
          <text x="448" y="351">
            COMMUNITY
          </text>
        </g>
      </svg>
      <div className={styles.networkFooter}>
        <span>From fundamentals to real projects.</span>
        <span className={styles.networkBadge}>BUILD TOGETHER</span>
      </div>
    </div>
  )
}

export default function BlockchainPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="blockchain-title">
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              <span /> BLOCKCHAIN &amp; WEB3
            </p>
            <h1 id="blockchain-title">
              Learn. Build.
              <br />
              <strong>Decentralise.</strong>
            </h1>
            <p className={styles.heroCopy}>
              We believe Africa should do more than use blockchain technology.
              We should build it. AfricInnovate brings practical learning,
              software engineering and developer communities together to make
              that possible.
            </p>
            <div className={styles.actions}>
              <a href="#learning" className={styles.primary}>
                Explore learning paths <FiArrowRight aria-hidden />
              </a>
              <Link href="/opportunities" className={styles.secondary}>
                Browse opportunities <FiArrowUpRight aria-hidden />
              </Link>
            </div>
          </div>
          <NetworkGraphic />
        </div>
      </section>

      <section
        className={styles.section}
        id="learning"
        aria-labelledby="path-title"
      >
        <div className={styles.sectionHeading + " " + styles.singleHeading}>
          <div>
            <p className={styles.eyebrow}>
              <span /> WHAT WE DO
            </p>
            <h2 id="path-title">Find your place in Web3.</h2>
          </div>
        </div>
        <div className={styles.pathways}>
          {pathways.map(
            ({
              icon: Icon,
              number,
              name,
              audience,
              description,
              topics,
              link,
              action,
            }) => (
              <article key={number} className={styles.pathway}>
                <div className={styles.cardTop}>
                  <div className={styles.iconBox}>
                    <Icon aria-hidden />
                  </div>
                  <span>{number}</span>
                </div>
                <p className={styles.audience}>{audience}</p>
                <h3>{name}</h3>
                <p>{description}</p>
                <ul>
                  {topics.map((topic) => (
                    <li key={topic}>
                      <span />
                      {topic}
                    </li>
                  ))}
                </ul>
                {link.startsWith('/') ? (
                  <Link className={styles.cardLink} href={link}>
                    {action} <FiArrowRight aria-hidden />
                  </Link>
                ) : (
                  <a className={styles.cardLink} href={link}>
                    {action} <FiArrowUpRight aria-hidden />
                  </a>
                )}
              </article>
            ),
          )}
        </div>
      </section>

      <section
        className={styles.section}
        id="impact"
        aria-labelledby="community-title"
      >
        <div className={styles.community}>
          <div className={styles.communityPhoto}>
            <Image
              src={SpacePhoto}
              alt="Glory Justin speaking at the Cartesi workshop at AfricInnovate in Eket on February 17, 2024"
              sizes="(max-width: 780px) 100vw, 48vw"
            />
            <div className={styles.photoCaption}>
              CARTESI ONSITE WORKSHOP · AFRICINNOVATE · FEB 2024
            </div>
          </div>
          <div className={styles.communityContent}>
            <p className={styles.eyebrow}>
              <span /> OUR BLOCKCHAIN JOURNEY
            </p>
            <h2 id="community-title">
              Learning in Eket.
              <br /> Building for the world.
            </h2>
            <p>
              From local developer workshops to open-source protocol
              contributions, our community connects hands-on education with the
              work of decentralised technology.
            </p>
            <div className={styles.proofItem}>
              <div className={styles.iconBox}>
                <FiLayers aria-hidden />
              </div>
              <div>
                <h3>Cartesi Unveiled in Akwa Ibom</h3>
                <p>
                  16–17 February 2024: online and in-person developer workshop,
                  dApp demonstration and ideathon, with the physical session at
                  AfricInnovate.
                </p>
                <div className={styles.proofLinks}>
                  <a href="https://luma.com/Cartesi_Akwa_Ibom">
                    Event programme <FiArrowUpRight aria-hidden />
                  </a>
                  <a href="https://cartesi.io/blog/ecosystem-recap-202403/">
                    Cartesi recap <FiArrowUpRight aria-hidden />
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.proofItem}>
              <div className={styles.iconBox}>
                <FiCode aria-hidden />
              </div>
              <div>
                <h3>Open-source protocol engineering</h3>
                <p>
                  In 2024, our founder Glory Justin contributed Ephemery testnet
                  support to the Teku and Besu Ethereum clients. Both
                  contributions were merged upstream.
                </p>
                <div className={styles.proofLinks}>
                  <a href="https://github.com/Consensys-Incorporated/teku/pull/8543">
                    Teku contribution <FiArrowUpRight aria-hidden />
                  </a>
                  <a href="https://github.com/besu-eth/besu/pull/7563">
                    Besu contribution <FiArrowUpRight aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.milestones}>
          <article>
            <div className={styles.milestoneTop}>
              <span>OCT 2024</span>
              <FiCalendar aria-hidden />
            </div>
            <h3>Web2 to blockchain at DevFest</h3>
            <p>
              AfricInnovate was listed as an event partner for DevFest Eket
              2024, whose programme included a session on moving from Web2 to
              blockchain.
            </p>
            <a href="https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2024/">
              GDG event record <FiArrowUpRight aria-hidden />
            </a>
          </article>
          <article>
            <div className={styles.milestoneTop}>
              <span>FOUNDER-LED WORK</span>
              <FiCode aria-hidden />
            </div>
            <h3>CartDevKit developer tooling</h3>
            <p>
              A Cartesi developer podcast featured Glory Justin and the work
              behind CartDevKit, a command-line toolkit for starting full-stack
              Cartesi dApps.
            </p>
            <a href="https://luma.com/i.build.i.am_ep5">
              Podcast programme <FiArrowUpRight aria-hidden />
            </a>
          </article>
          <article>
            <div className={styles.milestoneTop}>
              <span>NOV 2026</span>
              <FiCompass aria-hidden />
            </div>
            <h3>Web3Fest Africa</h3>
            <p>
              Glory Justin&apos;s public portfolio records a speaking engagement
              at Web3Fest Africa 2026, an event focused on African blockchain
              education and innovation.
            </p>
            <div className={styles.proofLinks}>
              <a href="https://www.gloryjustin.com/#achievements">
                Founder&apos;s portfolio <FiArrowUpRight aria-hidden />
              </a>
              <a href="https://wfa-2026.eventcrib.com/">
                Event programme <FiArrowUpRight aria-hidden />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.section + " " + styles.opportunityTeaser} aria-labelledby="opportunity-teaser-heading">
        <div><h2 id="opportunity-teaser-heading">Find your next Web3 opportunity.</h2><p>Explore curated roles, hackathons and discovery platforms on our dedicated opportunity board.</p></div>
        <Link href="/opportunities" className={styles.primary}>Explore opportunities <FiArrowUpRight aria-hidden /></Link>
      </section>

      <section
        className={styles.section}
        id="partnerships"
        aria-labelledby="partnership-title"
      >
        <div className={styles.sectionHeading + " " + styles.singleHeading}>
          <div>
            <p className={styles.eyebrow}>
              <span /> ECOSYSTEM COLLABORATIONS
            </p>
            <h2>Build with our community.</h2>
          </div>
        </div>
        <div className={styles.partner}>
          <div>
            <p className={styles.eyebrow}>
              <span /> LET&apos;S COLLABORATE
            </p>
            <h2 id="partnership-title">
              Bring developer opportunities closer to Africa.
            </h2>
            <p>
              We welcome conversations with foundations, protocol teams,
              universities, hubs and developers who want to make blockchain
              education more accessible.
            </p>
            <a
              href={inquiry('Blockchain ecosystem partnership')}
              className={styles.primary}
            >
              Talk to us about a partnership <FiArrowUpRight aria-hidden />
            </a>
          </div>
          <div className={styles.partnerOptions}>
            <div>
              <span>01</span>
              <div>
                <h3>Hands-on workshops &amp; bootcamps</h3>
                <p>Co-design practical programmes around your ecosystem.</p>
              </div>
            </div>
            <div>
              <span>02</span>
              <div>
                <h3>Hackathons &amp; developer onboarding</h3>
                <p>Connect local talent with technical challenges and tools.</p>
              </div>
            </div>
            <div>
              <span>03</span>
              <div>
                <h3>Mentorship &amp; open-source initiatives</h3>
                <p>Explore contributor pathways and community support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <div className={styles.faq}>
          <div>
            <h2 id="faq-title">A few things you may be wondering.</h2>
            <p>
              Have a different question?{' '}
              <a href={inquiry('Blockchain training inquiry')}>Email us</a> or
              call <a href="tel:+2348158868727">+234 815 886 8727</a>.
            </p>
          </div>
          <div>
            {questions.map(({ title, answer }) => (
              <details key={title} className={styles.details}>
                <summary>
                  {title}
                  <span aria-hidden>+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
