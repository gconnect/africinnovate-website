import Image from 'next/image'
import Link from 'next/link'
import { CONTACT, SUBSTACK } from '@/lib/siteContent'
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaInstagram, FaTiktok } from 'react-icons/fa6'

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/africinnovate', Icon: FaFacebookF },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/africinnovate', Icon: FaLinkedinIn },
  { name: 'X (Twitter)', href: 'https://x.com/africinnovate', Icon: FaXTwitter },
  { name: 'Instagram', href: 'https://www.instagram.com/africinnovate', Icon: FaInstagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@africinnovate', Icon: FaTiktok },
]
export default function AppFooter() {
  return (
    <footer className="afr-footer">
      <div className="afr-shell">
        <div className="afr-footer-grid">
          <div>
            <Link href="/" className="afr-logo">
              <Image
                src="/svg-icons/Africinnovate.svg"
                alt=""
                width={42}
                height={25}
              />
              AfricInnovate
            </Link>
            <p>
              Learn. Build. Innovate.
              <br />
              Practical technology education and solutions from Eket, Nigeria.
            </p>
            <div className="afr-footer-follow">
              <span>Follow @africinnovate</span>
              <nav className="afr-social-links" aria-label="AfricInnovate social media">
                {socials.map(({name, href, Icon}) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                    aria-label={`AfricInnovate on ${name} (opens in a new tab)`} title={name}>
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <a href={SUBSTACK}>Substack newsletter ↗</a>
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/about">About us</Link>
            <Link href="/training">Training</Link>
            <Link href="/services">Software solutions</Link>
            <Link href="/workspace">Co-working & events</Link>
          </div>
          <div>
            <h3>Connect</h3>
            <Link href="/blockchain">Blockchain</Link>
            <Link href="/opportunities">Jobs &amp; Opportunities</Link>
            <Link href="/events">Events</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/partnerships">Partnerships</Link>
            <Link href="/careers">Careers</Link>
          </div>
          <div>
            <h3>Visit or contact</h3>
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
            <a href="tel:+2348158868727">+234 815 886 8727</a>
            <p>
              16 Uqua Road, Eket
              <br />
              Akwa Ibom State, Nigeria
            </p>
            <a
              className="afr-textlink"
              href="https://www.google.com/maps/search/?api=1&query=16+Uqua+Road+Eket+Akwa+Ibom+Nigeria"
            >
              Get directions ↗
            </a>
          </div>
        </div>
        <div className="afr-footnote">
          <span>© {new Date().getFullYear()} AfricInnovate Technologies</span>
          <span>Built for a generation of innovators.</span>
        </div>
      </div>
    </footer>
  )
}
