'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiChevronDown } from 'react-icons/fi'
import { courses, filterCourses, formatCourseFee, typicalDuration } from '@/lib/courseCatalog'
import { FUTURE_COHORT_FORM_URL, CHILDREN_BOOTCAMP, specialistTracks } from '@/lib/siteContent'
import { getNextBootcamp, registrationIsOpen } from '@/lib/eventContent'
import { useEventClock } from '@/lib/useEventClock'
import { useModalContext } from '@/contexts/ModalProvider'
export default function TrainingContent({ initialNow }: { initialNow: number }) {
  const current = useEventClock(initialNow)
  const intake = current === null ? null : getNextBootcamp(current)
  const { toggleModal, setCourseHandler } = useModalContext()
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(courses[0].id)
  const [preferredIntake, setPreferredIntake] = useState('next')
  useEffect(() => {
    const course = new URLSearchParams(window.location.search).get('course')
    if (course && courses.some(item => item.id === course)) setSelectedId(course)
  }, [])

  const selectedCourse = courses.find(course => course.id === selectedId) || courses[0]
  const intakeOpen = Boolean(intake && current !== null && registrationIsOpen(intake, current))
  const nextConfirmed = preferredIntake === 'next' && intakeOpen && intake

  const filtered = filterCourses(search)
  const inquire = (track: string) => {
    setCourseHandler(track)
    toggleModal()
  }
  return (
    <div className="afr-shell afr-enter">
      <section className="afr-page-intro afr-training-hero">
        <div className="afr-training-hero-copy">
          <p className="afr-kicker">Training & digital skills</p>
          <h1>
            Start with curiosity.
            <br />
            <span>Leave with capability.</span>
          </h1>
          <p className="afr-lead">
            Build practical skills for a digital career. Compare our courses, see exactly what you will learn, and choose a pathway that matches your goals.
          </p>
          <div className="afr-actions afr-training-intro-actions">
            <a className="afr-button" href="#afr-course-catalogue">Browse courses</a>
            <a className="afr-button afr-secondary" href="#afr-enrolment">Join the next cohort</a>
            <Link className="afr-textlink" href="/training/children-bootcamp">Children &amp; Teens Bootcamp ↗</Link>
          </div>
        </div>
        <div className="afr-training-hero-art" data-afr-scene="training">
          <Image src="/Images/training-hero-glory.webp" alt="AfricInnovate learners working on laptops, surrounded by coding, design, AI, data and digital marketing badges" width={1351} height={1164} priority sizes="(max-width: 740px) 90vw, (max-width: 1000px) 43vw, 465px" />
          {/* Follow the baked-in light trail without modifying the photograph. */}
          <svg className="afr-training-trace" viewBox="0 0 440 379" fill="none" aria-hidden="true" focusable="false">
            <path pathLength="1" d="M43 298 C-8 339 183 350 278 336 S425 301 390 286" />
          </svg>
        </div>
      </section>
      {intake && current !== null && (
        <section id="afr-next-bootcamp" className="afr-band afr-bootcamp afr-featured-event">
          {intake.image && <div className="afr-event-flyer"><Image src={intake.image} alt={intake.alt} fill sizes="(max-width:740px) 100vw, 300px" /></div>}
          <div className="afr-event-body">
            <p className="afr-kicker">{intake.cohort}</p>
            <h2>{intake.title}</h2>
            <p>{intake.duration ? intake.duration + ' of practical learning · ' : ''}Begins {intake.dateLabel}</p>
            <div className="afr-pills">
              {intake.price && <span>{intake.price} · cohort offer</span>}
              <span>{courses.length} available tracks</span>
              {intake.deadlineLabel && <span>{intake.deadlineLabel}</span>}
            </div>
            <div className="afr-actions">
              {registrationIsOpen(intake, current) ? (
                <a href={intake.registrationUrl} className="afr-button">
                  Register for the bootcamp ↗
                </a>
              ) : (
                <p role="status">Registration closed</p>
              )}
              <a href={FUTURE_COHORT_FORM_URL} className="afr-button afr-secondary">Join a future cohort ↗</a>
            </div>
          </div>
        </section>
      )}
      <section className="afr-section" aria-labelledby="afr-course-catalogue">
        <div className="afr-training-heading">
          <p className="afr-kicker">Choose a track</p>
          <h2 id="afr-course-catalogue">Find your learning pathway.</h2>
          <p>Explore course fees, typical duration and learning outcomes. Expand any course to see its curriculum and benefits.</p>
        </div>
        <div className="afr-catalogue-tools">
          <p><strong>{filtered.length}</strong> of {courses.length} courses</p>
          <label className="afr-search">
            Search courses
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g. AI, data, mobile" />
          </label>
        </div>
        <div className="afr-grid afr-grid-two afr-course-grid">
          {filtered.map(course => (
            <article className="afr-card afr-course-card afr-course-compact" key={course.id} data-course={course.id}>
              <details className="afr-course-disclosure">
                <summary>
                  <div className="afr-course-head">
                    <div>
                      <h3>{course.title}</h3>
                      <span className="afr-course-duration">{typicalDuration} · typical</span>
                    </div>
                    <div className="afr-course-price">
                      <strong>{formatCourseFee(course.price)}</strong>
                      <span>Standard fee</span>
                    </div>
                  </div>
                  <span className="afr-course-toggle"><span className="afr-course-more">Course details</span><span className="afr-course-less">Hide details</span><span className="afr-course-chevron" aria-hidden="true">⌄</span></span>
                </summary>
                <div className="afr-course-details">
                  <p className="afr-course-description">{course.summary}</p>
                  <h4>What you will learn</h4>
                  <ul>{course.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                  <h4>Course benefits</h4>
                  <ul>
                    <li>{course.outcome}</li>
                    <li>Hands-on portfolio work: {course.project}</li>
                    <li>Certificate on completion.</li>
                    <li>Optional internship and job referrals, subject to eligibility and availability.</li>
                  </ul>
                  <h4>Possible career pathways</h4>
                  <p>{course.pathways}</p>
                </div>
              </details>
              <a className="afr-button afr-secondary afr-course-enrol" href="#afr-enrolment" onClick={() => setSelectedId(course.id)}>
                Enroll for this course
              </a>
            </article>
          ))}
        </div>
        {!filtered.length && <p role="status">No courses match that search. Try a different keyword.</p>}
      </section>
      <section id="afr-enrolment" className="afr-section afr-enrolment-section" aria-labelledby="afr-enrolment-heading" tabIndex={-1}>
        <div className="afr-training-heading">
          <p className="afr-kicker">Admissions</p>
          <h2 id="afr-enrolment-heading">Join the next cohort.</h2>
          <p>Choose your course and preferred intake. We’ll help you take the next step toward registration.</p>
        </div>
        <div className="afr-card afr-enrolment-panel">
          <div className="afr-enrolment-controls">
            <label className="afr-field">Choose a course
              <span className="afr-enrolment-select">
                <select value={selectedId} onChange={e => setSelectedId(e.target.value)}>
                  {courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
                </select>
                <span className="afr-enrolment-chevron" aria-hidden="true"><FiChevronDown /></span>
              </span>
            </label>
            <label className="afr-field">Preferred intake
              <span className="afr-enrolment-select">
                <select value={preferredIntake} onChange={e => setPreferredIntake(e.target.value)}>
                  <option value="next">{intakeOpen && intake ? 'Next confirmed cohort · ' + intake.dateLabel : 'Next available intake'}</option>
                  <option value="Q2">Q2 2027 · express interest</option>
                  <option value="Q3">Q3 2027 · express interest</option>
                  <option value="Q4">Q4 2027 · express interest</option>
                  <option value="flexible">Later in 2027 · flexible</option>
                </select>
                <span className="afr-enrolment-chevron" aria-hidden="true"><FiChevronDown /></span>
              </span>
            </label>
          </div>
          <div className="afr-enrolment-result" aria-live="polite">
            <h3>{selectedCourse.title}</h3>
            <p>Standard course fee: <strong>{formatCourseFee(selectedCourse.price)}</strong> · {typicalDuration} typical</p>
            {nextConfirmed ? (
              <>
                <p><strong>{nextConfirmed.cohort}</strong> · starts {nextConfirmed.dateLabel}{nextConfirmed.deadlineLabel ? ' · ' + nextConfirmed.deadlineLabel : ''}.</p>
                {nextConfirmed.price && <p className="afr-enrolment-offer">Current bootcamp offer: <strong>{nextConfirmed.price}</strong></p>}
                <p className="afr-enrolment-note">Select your course in the official registration form. Submitting an application does not automatically confirm a seat or charge you.</p>
                <div className="afr-actions"><a href={nextConfirmed.registrationUrl} className="afr-button">Continue to registration ↗</a><a href={FUTURE_COHORT_FORM_URL} className="afr-button afr-secondary">Join a future cohort ↗</a></div>
              </>
            ) : (
              <>
                <p>No confirmed date is published for this preference. Join the waitlist; admissions will confirm dates, availability and fees.</p>
                <p className="afr-enrolment-note">Select your course and preferred intake in the waitlist form. No payment or seat reservation is required.</p>
                <a href={FUTURE_COHORT_FORM_URL} className="afr-button">Join a future cohort ↗</a>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="afr-section" aria-labelledby="afr-specialist">
        <div className="afr-training-heading">
          <p className="afr-kicker">Specialist programmes</p>
          <h2 id="afr-specialist">More ways to learn.</h2>
          <p>Find programmes for different ages, early career growth and professional development.</p>
        </div>
        <div className="afr-grid afr-grid-three">
          {specialistTracks.map(([title, desc]) => (
            <article key={title} className="afr-card afr-specialist-card">
              <h3>{title}</h3>
              <p>{desc}</p>
              {title === CHILDREN_BOOTCAMP ? (
                <Link className="afr-textlink" href="/training/children-bootcamp">Explore the children & teens bootcamp ↗</Link>
              ) : (
                <button className="afr-textlink" onClick={() => inquire(title)}>Enquire ↗</button>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="afr-section">
        <div className="afr-training-heading"><h2>How to get started.</h2><p>Take a simple next step toward your chosen programme.</p></div>
        <div className="afr-grid afr-grid-three afr-steps">
          {[
            [
              '01',
              'Choose your track',
              'Review your interests and the available learning pathways.',
            ],
            [
              '02',
              'Register',
              'Complete the registration form and follow the admissions team’s instructions.',
            ],
            [
              '03',
              'Get ready',
              'Our team will share joining details and help you prepare for your chosen course.',
            ],
          ].map(([n, t, d]) => (
            <article key={n} className="afr-card">
              <span className="afr-number">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="afr-section">
        <div className="afr-training-heading"><h2>Questions about training?</h2><p>Get the details you need before enrolment.</p></div>
        <div className="afr-faq">
          <details>
            <summary>Do I need to know how to code?</summary>
            <p>
              Start with a course that fits your current skills. Ask the training
              team about prerequisites and support before registering.
            </p>
          </details>
          <details>
            <summary>How do I register and pay?</summary>
            <p>
              Use the official registration form when a cohort is open. Otherwise, <button type="button" className="afr-textlink" onClick={() => { setCourseHandler(undefined); toggleModal() }}>Contact us</button> about the next intake and payment instructions.
            </p>
          </details>
          <details>
            <summary>What happens after I complete my course?</summary>
            <p>You receive a certificate on completion. Optional internships and job referrals may be available to eligible learners through our network; opportunities and employment are not guaranteed.</p>
          </details>
          <details>
            <summary>Can my organization arrange a group program?</summary>
            <p>
              Yes, enquire about tailored training through our contact form.
            </p>
          </details>
        </div>
      </section>
    </div>
  )
}
