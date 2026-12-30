import type { Metadata } from 'next'
import { PROJECT_ENQUIRY } from '@/lib/siteContent'
import ContactEnquiryButton from '@/components/ui/ContactEnquiryButton'
import { FiMapPin, FiHeart, FiBriefcase, FiExternalLink, FiPackage, FiCalendar, FiDollarSign, FiUsers, FiActivity } from 'react-icons/fi'
export const metadata: Metadata = {
  title: 'Software Solutions | AfricInnovate',
  description:
    'Practical software and technology consulting for organizations.',
}
function SoftwareDeliveryGraphic() {
  return (
    <figure data-afr-scene="delivery" className="afr-delivery-graphic" aria-label="Illustrative software delivery workflow, from design and coding through testing and deployment">
      <svg viewBox="0 0 640 430" role="img" aria-labelledby="delivery-graphic-title delivery-graphic-description" xmlns="http://www.w3.org/2000/svg">
        <title id="delivery-graphic-title">From an idea to a working web and mobile product</title>
        <desc id="delivery-graphic-description">A wireframe, editable code and a finished interface connect to a successful testing and deployment workflow. This is an illustration, not a client project.</desc>
        <defs>
          <linearGradient id="delivery-panel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#102b62"/><stop offset="1" stopColor="#0a1535"/></linearGradient>
          <linearGradient id="delivery-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#173968"/><stop offset="1" stopColor="#101c3d"/></linearGradient>
          <radialGradient id="delivery-glow"><stop stopColor="#0f4ca9" stopOpacity=".65"/><stop offset="1" stopColor="#0f4ca9" stopOpacity="0"/></radialGradient>
          <pattern id="delivery-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#6481ac" strokeOpacity=".12"/></pattern>
        </defs>
        <rect width="640" height="430" rx="20" fill="#091633"/>
        <rect width="640" height="430" rx="20" fill="url(#delivery-grid)"/>
        <ellipse cx="320" cy="154" rx="300" ry="205" fill="url(#delivery-glow)"/>
        <g className="afr-delivery-stage afr-delivery-stage-design">
          <rect x="35" y="70" width="168" height="150" rx="13" fill="#0b1a3d" stroke="#7194c2"/>
          <path d="M35 98H203" stroke="#50709e"/>
          <circle cx="50" cy="83" r="3.1" fill="#ffbe0b"/><circle cx="61" cy="83" r="3.1" fill="#6e8eb6"/><circle cx="72" cy="83" r="3.1" fill="#6e8eb6"/>
          <rect x="49" y="111" width="32" height="94" rx="4" fill="#18345d"/>
          <path d="M56 125H74M56 139H70M56 153H74M56 168H68" stroke="#8ea9d2" strokeWidth="3.5" strokeLinecap="round"/>
          <rect x="90" y="111" width="99" height="34" rx="5" fill="#244573"/>
          <rect x="90" y="153" width="46" height="52" rx="5" fill="none" stroke="#7894bd" strokeDasharray="4 3"/>
          <rect x="143" y="153" width="46" height="52" rx="5" fill="none" stroke="#7894bd" strokeDasharray="4 3"/>
        </g>
        <path className="afr-delivery-connect" d="M203 147H230Q241 147 241 136V126" stroke="#ffbe0b" strokeWidth="2" fill="none" strokeDasharray="6 5" strokeLinecap="round"/>
        <g className="afr-delivery-stage afr-delivery-stage-build">
          <rect x="220" y="40" width="382" height="260" rx="16" fill="url(#delivery-panel)" stroke="#7697c3" strokeWidth="1.5"/>
          <path d="M220 73H602" stroke="#52719c"/>
          <circle cx="237" cy="56" r="3.6" fill="#ffbe0b"/><circle cx="250" cy="56" r="3.6" fill="#88a0c7"/><circle cx="263" cy="56" r="3.6" fill="#88a0c7"/>
          <rect x="311" y="50" width="180" height="12" rx="6" fill="#0a1636" stroke="#3e5d8b"/>
          <rect x="236" y="88" width="120" height="194" rx="9" fill="#091630" stroke="#405a83"/>
          <path className="afr-ink-code" pathLength="1" d="M251 112H273M258 127H331M258 141H307M272 155H339M272 169H315M258 183H327M251 197H289M258 212H335M258 226H310M251 242H279" stroke="#739ccc" strokeWidth="4" strokeLinecap="round"/>
          <path className="afr-ink-code" pathLength="1" d="M258 127H278M272 155H288M251 197H266M258 226H281" stroke="#ffbe0b" strokeWidth="4" strokeLinecap="round"/>
          <rect x="370" y="88" width="216" height="194" rx="9" fill="url(#delivery-screen)" stroke="#47709f"/>
          <rect x="382" y="100" width="192" height="22" rx="4" fill="#122747"/>
          <rect x="389" y="106" width="31" height="7" rx="3.5" fill="#ffbe0b"/>
          <path d="M507 110H519M530 110H542M553 110H567" stroke="#99b5d9" strokeWidth="3" strokeLinecap="round"/>
          <rect x="382" y="131" width="116" height="71" rx="7" fill="#203d68"/>
          <rect x="392" y="142" width="68" height="8" rx="4" fill="#d8e6fb"/>
          <rect x="392" y="155" width="86" height="4" rx="2" fill="#83a3d1"/>
          <rect x="392" y="165" width="65" height="4" rx="2" fill="#83a3d1"/>
          <rect x="392" y="179" width="47" height="13" rx="6" fill="#ffbe0b"/>
          <rect x="506" y="131" width="68" height="71" rx="7" fill="#0f2752"/>
          <path className="afr-ink-chart" pathLength="1" d="M518 185L530 166L541 175L556 150L564 155" stroke="#78b8ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <rect x="382" y="210" width="59" height="57" rx="6" fill="#1d365f"/>
          <rect x="448" y="210" width="59" height="57" rx="6" fill="#1d365f"/>
          <rect x="514" y="210" width="60" height="57" rx="6" fill="#1d365f"/>
          <path d="M392 224H430M392 235H420M458 224H496M458 235H487M524 224H562M524 235H551" stroke="#82a4ce" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <g className="afr-delivery-stage afr-delivery-stage-test">
          <rect x="59" y="240" width="183" height="77" rx="12" fill="#102449" stroke="#6a92c7" strokeWidth="1.4"/>
          <circle cx="87" cy="278" r="15" fill="#1b3d64" stroke="#8cbcff"/>
          <path className="afr-ink-test" pathLength="1" d="M80 278L85 283L94 273" fill="none" stroke="#d2e9ff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M111 265H227M111 278H204M111 291H218" stroke="#91b1da" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <g className="afr-delivery-stage afr-delivery-stage-deploy">
          <rect x="482" y="185" width="98" height="148" rx="17" fill="#08132f" stroke="#97bbe8" strokeWidth="2"/>
          <rect x="491" y="202" width="80" height="113" rx="8" fill="#1c3b68"/>
          <rect x="514" y="193" width="33" height="4" rx="2" fill="#7396c8"/>
          <rect x="498" y="212" width="66" height="36" rx="6" fill="#10294c"/>
          <path d="M505 222H551M505 233H541" stroke="#b7cfee" strokeWidth="3.8" strokeLinecap="round"/>
          <rect x="498" y="256" width="31" height="27" rx="5" fill="#315684"/><rect x="533" y="256" width="31" height="27" rx="5" fill="#315684"/>
          <rect x="498" y="291" width="66" height="14" rx="7" fill="#ffbe0b"/>
          <circle cx="532" cy="323" r="2.5" fill="#8ba5c6"/>
          <circle className="afr-delivery-check" cx="582" cy="183" r="21" fill="#ffbe0b" stroke="#fff0bb" strokeWidth="2"/>
          <path className="afr-ink-done" pathLength="1" d="M572 183L579 190L591 176" fill="none" stroke="#000024" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <path d="M90 365H550" stroke="#5477a8" strokeWidth="2"/>
        <path className="afr-delivery-progress" pathLength="1" d="M90 365H550" stroke="#ffbe0b" strokeWidth="2.5"/>
        {[['Design',90],['Build',243],['Test',397],['Deploy',550]].map(([name,x],i)=>(
          <g key={name} className="afr-delivery-milestone" style={{ animationDelay: `${200 + i * 480}ms` }}>
            <circle cx={x} cy="365" r="7" fill={i===3?'#ffbe0b':'#112c55'} stroke="#ffbe0b" strokeWidth="1.8"/>
            <text x={x} y="394" fill="#e2e9fa" textAnchor="middle" fontSize="15" fontWeight="600">{name}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export default function Services() {
  return (
    <div className="afr-shell afr-enter">
      <section className="afr-hero afr-page-hero afr-services-hero">
        <div>
          <p className="afr-kicker">Software solutions</p>
          <h1 className="afr-services-title">Good ideas deserve<br /><span>working software.</span></h1>
          <p className="afr-lead">
            From discovery to delivery, work with AfricInnovate to turn your
            business needs into useful digital experiences.
          </p>
          <ContactEnquiryButton kind={PROJECT_ENQUIRY}>Discuss a project</ContactEnquiryButton>
        </div>
        <SoftwareDeliveryGraphic />
      </section>
      <section className="afr-section">
        <h2>What we can build together.</h2>
        <div className="afr-grid afr-grid-three afr-steps">
          {[
            [
              'Web applications',
              'Responsive websites, portals and tools that support business workflows.',
            ],
            [
              'Mobile apps',
              'Digital experiences designed around how customers and teams interact on mobile.',
            ],
            [
              'AI & automation',
              'Explore practical AI workflows and automation that reduce repetitive work.',
            ],
            [
              'Blockchain solutions',
              'Explore decentralized architectures and smart contract development where appropriate.',
            ],
            [
              'Product design',
              'Understand users, map journeys and prototype meaningful solutions.',
            ],
            [
              'Technical consulting',
              'Discuss architecture, integration, feasibility and delivery planning.',
            ],
          ].map(([title, description]) => (
            <article className="afr-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-section afr-product-showcase" aria-labelledby="afr-product-showcase-title">
        <div className="afr-section-heading">
          <div>
            <p className="afr-kicker">Selected product work</p>
            <h2 id="afr-product-showcase-title">Built for real-world needs.</h2>
            <p className="afr-lead">Explore some of the digital products we’ve helped build.</p>
          </div>
        </div>
        <div className="afr-grid afr-grid-three afr-product-grid">
          {[
            { name: 'Movve', category: 'Mobility & logistics', href: 'https://movve.xyz/', accent: 'movve', Icon: FiMapPin, features: [['Rides', FiMapPin], ['Deliveries', FiPackage]], detail: 'A mobility and local logistics platform connecting riders, drivers and businesses.' },
            { name: 'RubiMedik', category: 'Healthcare technology', href: 'https://rubimedik.com/', accent: 'rubimedik', Icon: FiHeart, features: [['Consultations', FiCalendar], ['Blood donation', FiActivity]], detail: 'A connected healthcare platform for patients, medical specialists, blood donors and hospitals.' },
            { name: 'Platoon', category: 'Workforce & payroll', href: 'https://www.platoonco.com/', accent: 'platoon', Icon: FiBriefcase, features: [['Payroll', FiDollarSign], ['Employees', FiUsers]], detail: 'A payroll and workforce finance platform supporting salary processing, payslips and employee management.' },
          ].map(({ name, category, href, accent, Icon, features, detail }) => (
            <article className={'afr-card afr-product-card afr-product-' + accent} key={name}>
              <div className="afr-product-visual" aria-hidden="true">
                <div className="afr-product-art-icon"><Icon /></div>
                <span className="afr-product-art-name">{name}</span>
                <div className="afr-product-art-modules">{features.map(([label, FeatureIcon]) => {
                  const Glyph = FeatureIcon as typeof FiMapPin
                  return <span key={label as string}><Glyph />{label as string}</span>
                })}</div>
              </div>
              <div className="afr-product-copy">
                <p className="afr-kicker">{category}</p>
                <h3>{name}</h3>
                <p>{detail}</p>
                <a className="afr-product-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={'Visit website for ' + name + ' (opens in a new tab)'}>Visit website <FiExternalLink aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-section">
        <h2>Our approach.</h2>
        <div className="afr-grid afr-grid-four afr-steps">
          {[
            'Understand the problem',
            'Plan the solution',
            'Build & review',
            'Deliver & iterate',
          ].map((item, i) => (
            <article key={item} className="afr-card">
              <span className="afr-number">0{i + 1}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-band">
        <div>
          <h2>Tell us what you’re trying to solve.</h2>
          <p>
            We'll discuss your needs before defining the scope and next steps.
          </p>
        </div>
        <ContactEnquiryButton kind={PROJECT_ENQUIRY}>Start a conversation</ContactEnquiryButton>
      </section>
    </div>
  )
}
