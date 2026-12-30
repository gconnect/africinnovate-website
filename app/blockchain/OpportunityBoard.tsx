'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiCode,
  FiSearch,
} from 'react-icons/fi'
import {
  activeOpportunities,
  opportunitySources,
  opportunityTracks,
  type OpportunityKind,
} from './opportunities'
import styles from './blockchain.module.css'

const categories: { label: string; kind: 'All' | OpportunityKind }[] = [
  { label: 'All opportunities', kind: 'All' },
  { label: 'Jobs', kind: 'Job' },
  { label: 'Internships', kind: 'Internship' },
  { label: 'Hackathons', kind: 'Hackathon' },
  { label: 'Programmes', kind: 'Programme' },
]

export default function OpportunityBoard({
  initialNow,
}: {
  initialNow: number
}) {
  const [kind, setKind] = useState<'All' | OpportunityKind>('All')
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('All')
  const [entryOnly, setEntryOnly] = useState(false)
  const [limit, setLimit] = useState(8)
  const [now, setNow] = useState(initialNow)

  useEffect(() => {
    const update = () => setNow(Date.now())
    update()
    const timer = window.setInterval(update, 60_000)
    window.addEventListener('focus', update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', update)
    }
  }, [])

  const filtered = useMemo(
    () => activeOpportunities(now, kind, query, track, entryOnly),
    [now, kind, query, track, entryOnly],
  )
  const available = activeOpportunities(now)
  useEffect(() => setLimit(8), [kind, query, track, entryOnly])

  return (
    <section
      className={styles.opportunitiesBand}
      id="opportunities"
      aria-labelledby="opportunities-title"
    >
      <div className={styles.section}>
        <div className={styles.sectionHeading + " " + styles.singleHeading}>
          <div>
            <p className={styles.eyebrow}>
              THE BUILDER&apos;S OPPORTUNITY BOARD
            </p>
            <h1 id="opportunities-title">Your next opportunity starts here.</h1>
          </div>
        </div>

        <div className={styles.board} id="afr-opportunity-listings">
          <div className={styles.boardHeader}>
            <div>
              <span className={styles.sectionTag}>CURATED SHORTLIST</span>
              <h2>Discover featured opportunities</h2>
              <p>
                Jobs, internships, hackathons and programmes across our training tracks. Apply on the original source.
              </p>
            </div>
            <div className={styles.boardCount}>
              <strong>{available.length}</strong>
              <span>
                featured
                <br />
                listings
              </span>
            </div>
          </div>

          <div className={styles.boardControls}>
            <div
              className={styles.filters}
              role="group"
              aria-label="Filter opportunities"
            >
              {categories.map((category) => (
                <button
                  key={category.kind}
                  type="button"
                  aria-pressed={kind === category.kind}
                  onClick={() => setKind(category.kind)}
                >
                  {category.label}
                </button>
              ))}
            </div>
            <label className={styles.searchBox}>
              <FiSearch aria-hidden />
              <span className={styles.srOnly}>Search opportunities</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search roles, skills or companies"
              />
            </label>
          </div>

          <div className={styles.trackControls}>
            <label>Training track
              <select value={track} onChange={event => setTrack(event.target.value)}>
                <option value="All">All training tracks</option>
                {opportunityTracks.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
            </label>
            <label className={styles.entryToggle}><input type="checkbox" checked={entryOnly} onChange={event => setEntryOnly(event.target.checked)} /> Entry level &amp; beginner friendly</label>
          </div>
          <div className={styles.boardResults} aria-live="polite">
            <span key={filtered.length}>
              {filtered.length}{' '}
              {filtered.length === 1 ? 'opportunity' : 'opportunities'} shown
            </span>
            {query !== '' || kind !== 'All' || track !== 'All' || entryOnly ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setKind('All')
                  setTrack('All')
                  setEntryOnly(false)
                }}
              >
                Clear filters
              </button>
            ) : null}
          </div>

          {filtered.length ? (
            <div className={styles.listings}>
              {filtered.slice(0, limit).map((item) => (
                <article className={styles.listing} key={item.id}>
                  <div className={styles.listingMeta}>
                    <span className={styles.listingKind}>
                      {item.kind === 'Job' || item.kind === 'Internship' ? (
                        <FiBriefcase aria-hidden />
                      ) : (
                        <FiCode aria-hidden />
                      )}{' '}
                      {item.kind}
                    </span>
                    <span>{item.organisation}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className={styles.listingLocation}>{item.location} · {item.level}</p>
                  <div className={styles.trackTags}>{opportunityTracks.filter(t => item.tracks.includes(t.id)).map(t => <span key={t.id}>{t.title}</span>)}</div>
                  <p className={styles.listingCopy}>{item.detail}</p>
                  <div className={styles.listingDate}>
                    <FiCalendar aria-hidden />
                    <span>
                      {item.deadline
                        ? `Apply / submit by ${item.deadline}`
                        : 'Closing date not published'}
                    </span>
                  </div>
                  <div className={styles.listingFooter}>
                    <span>
                      {item.source}
                      <br />
                      Reviewed{' '}
                      <time dateTime={item.checkedOn}>
                        {new Date(
                          `${item.checkedOn}T12:00:00Z`,
                        ).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'UTC',
                        })}
                      </time>
                    </span>
                    <a href={item.href}>
                      View source <FiArrowUpRight aria-hidden />
                      <span className={styles.srOnly}>
                        : {item.title} on {item.source}
                      </span>
                    </a>
                  </div>
                  {item.officialGuide && (
                    <a
                      className={styles.guideLink}
                      href={item.officialGuide.href}
                    >
                      {item.officialGuide.label} <FiArrowUpRight aria-hidden />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyBoard}>
              <FiSearch aria-hidden />
              <h3>
                {available.length === 0
                  ? 'A fresh shortlist is being prepared.'
                  : 'No matching opportunities.'}
              </h3>
              <p>
                {available.length === 0
                  ? 'See the discovery platforms below for their latest opportunities.'
                  : 'Try changing your search or category, or explore the discovery platforms below.'}
              </p>
            </div>
          )}
          {filtered.length > limit && <button className={styles.moreListings} type="button" onClick={() => setLimit(value => value + 8)}>Show more opportunities ({filtered.length - limit})</button>}
        </div>

        <p className={styles.careersLink}>Interested in working with AfricInnovate? <Link href="/careers">Visit our careers page <FiArrowUpRight aria-hidden /></Link></p>
        <div className={styles.sourceHeading}>
          <div>
            <h2>Bookmark the opportunity platforms.</h2>
          </div>
        </div>
        <div className={styles.sourceGrid}>
          {opportunitySources.map((source) => (
            <a
              href={source.href}
              key={source.name}
              className={styles.sourceCard}
            >
              <span>{source.type}</span>
              <strong>
                {source.name}
                <FiArrowUpRight aria-hidden />
              </strong>
              <p>{source.detail}</p>
            </a>
          ))}
        </div>
        <aside className={styles.safetyCard} aria-label="Apply safely">
          <h3>Apply safely</h3>
          <ul>
            <li>External listings: apply directly at the original source.</li>
            <li>Check location, eligibility, fees and terms.</li>
            <li>Never pay a recruiter or share wallet recovery phrases or private keys.</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
