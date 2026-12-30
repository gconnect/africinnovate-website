import type { Metadata } from 'next'
import Image from 'next/image'
import BookingButton from './BookingButton'
import WorkspaceGallery from './WorkspaceGallery'
const workspaceAddress = 'AfricInnovate, 16 Uqua Road, Eket, Akwa Ibom, Nigeria'
const googleDirections = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(workspaceAddress) + '&destination_place_id=ChIJB4_RbKTdZxARzwvPhlhExn8'
const googleMapEmbed = 'https://maps.google.com/maps?q=' + encodeURIComponent(workspaceAddress) + '&z=16&output=embed'
export const metadata: Metadata = {
  title: 'Co-working & Event Space | AfricInnovate Eket',
  description:
    'Explore AfricInnovate’s co-working and event space at 16 Uqua Road, Eket.',
}
export default function Workspace() {
  return (
    <div className="afr-shell afr-enter">
      <section className="afr-hero afr-page-hero afr-workspace-hero">
        <div>
          <p className="afr-kicker">Co-working & events · Eket</p>
          <h1>
            A place to focus,
            <br />
            <span>connect and create.</span>
          </h1>
          <p className="afr-lead">
            Find a workspace for productive days, collaborative projects and
            community gatherings at 16 Uqua Road, Eket.
          </p>
          <div className="afr-workspace-price" data-afr-scene="rate">
            <p>Starting from <strong>₦2,000</strong></p>
            <span>Unlimited internet access and a comfortable work environment.</span>
          </div>
          <div className="afr-actions">
            <BookingButton />
            <a
              className="afr-textlink"
              href={googleDirections}
              target="_blank" rel="noopener noreferrer"
            >
              Get directions ↗
            </a>
          </div>
        </div>
        <div className="afr-training-hero-art afr-workspace-hero-art" data-afr-scene="workspace">
          <Image
            src="/Images/workspace-hero-large-owner.webp"
            alt="Illustrative workspace artwork featuring two AfricInnovate community members at laptops with a golden orbit."
            width={1071}
            height={852}
            sizes="(max-width:900px) 100vw, (max-width:1240px) 50vw, 585px"
            priority
          />
          {/* Match the source orbit inside the existing cropped frame. */}
          <svg className="afr-desk-orbit" viewBox="0 0 395 314" aria-hidden="true" focusable="false">
            <path pathLength="1" d="M54 214 C-5 244 111 274 192 271 S407 227 355 199" />
          </svg>
        </div>
      </section>
      <section className="afr-section">
        <h2>A space that works for you.</h2>
        <div className="afr-grid afr-grid-three afr-steps">
          {[
            [
              'Co-working',
              'Flexible packages for professionals, students and NYSC members. Contact us for current availability and rates.',
            ],
            [
              'Meeting & collaboration',
              'Use the space to work together, meet and share ideas. Ask about arrangements for your team.',
            ],
            [
              'Event space',
              'Plan workshops, training sessions or community events. Tell us your preferred date and expected attendance.',
            ],
          ].map(([title, description]) => (
            <article className="afr-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <WorkspaceGallery />
      <section className="afr-section afr-split">
        <div className="afr-workspace-map">
          <iframe
            title="Google Maps: AfricInnovate, 16 Uqua Road, Eket"
            src={googleMapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer"
            allowFullScreen
          />
          <a className="afr-workspace-map-link" href={googleDirections} target="_blank" rel="noopener noreferrer">Open in Google Maps for directions</a>
        </div>
        <div>
          <p className="afr-kicker">Visit us</p>
          <h2>16 Uqua Road, Eket.</h2>
          <p>
            Akwa Ibom State, Nigeria. Contact our team to confirm access,
            internet, power, seating and current rates before visiting.
          </p>
          <div className="afr-actions">
            <a href={googleDirections} className="afr-button" target="_blank" rel="noopener noreferrer">Get directions</a>
            <a href="tel:+2348158868727" className="afr-textlink">Call +234 815 886 8727 ↗</a>
          </div>
        </div>
      </section>
    </div>
  )
}
