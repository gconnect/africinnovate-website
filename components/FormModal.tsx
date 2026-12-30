'use client'
import { useEffect, useRef, useState } from 'react'
import { useModalContext } from '@/contexts/ModalProvider'
import { CONTACT, CHILDREN_BOOTCAMP, WORKSPACE_BOOKING, PROJECT_ENQUIRY, PARTNERSHIP_ENQUIRY } from '@/lib/siteContent'
export default function FormModal() {
  const { showModal, toggleModal, course, setCourseHandler } = useModalContext()
  const isBooking = course === WORKSPACE_BOOKING
  const isContactEnquiry = course === PROJECT_ENQUIRY || course === PARTNERSHIP_ENQUIRY
  const defaultSubject = course === PROJECT_ENQUIRY ? "Project" : course === PARTNERSHIP_ENQUIRY ? "Partnership" : "Training"
  const [emailDraft, setEmailDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [success, setSuccess] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const active = useRef<HTMLElement | null>(null)
  const controls = useRef({ loading, toggleModal, setCourseHandler })
  controls.current = { loading, toggleModal, setCourseHandler }
  useEffect(() => {
    if (!showModal) return
    active.current = document.activeElement as HTMLElement
    setFeedback('')
    setEmailDraft('')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setSuccess(false)
    dialog.current?.querySelector<HTMLElement>('input')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !controls.current.loading) {
        controls.current.toggleModal()
        controls.current.setCourseHandler(undefined)
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(
          dialog.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]),a[href],input:not([tabindex="-1"]),select,textarea',
          ) || [],
        )
        const first = focusables[0],
          last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('keydown', key)
      document.body.style.overflow = previousOverflow
      if (active.current?.getClientRects().length) active.current?.focus()
      else (document.getElementById('afr-workspace-booking') || document.querySelector<HTMLElement>('.afr-menu'))?.focus()
    }
  }, [showModal])
  const close = () => {
    if (!loading) {
      toggleModal()
      setCourseHandler(undefined)
    }
  }
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return
    const data = new FormData(event.currentTarget)
    if (data.get('website')) return
    const name = String(data.get('fullName') || '').trim()
    const email = String(data.get('email') || '').trim()
    const phone = String(data.get('phoneNumber') || '').trim()
    const message = String(data.get('message') || '').trim()
    // All user-entered content remains text, not HTML, in the existing mail API.
    const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character] || character))
    if (!name || !email || message.length < 8) {
      setSuccess(false)
      setFeedback('Please enter the required fields.')
      return
    }
    const subject = isBooking ? 'Workspace booking enquiry' : course || String(data.get('subject') || 'General enquiry') + ' enquiry'
    const fields = [subject, 'Name: ' + name, 'Email: ' + email, 'Phone: ' + (phone || 'Not provided')]
    if (isBooking) fields.push('Booking type: ' + String(data.get('bookingType') || ''), 'Preferred date: ' + String(data.get('bookingDate') || 'Flexible'), 'Expected attendees: ' + String(data.get('attendees') || 'Not specified'))
    fields.push('Message: ' + message)
    const emailSubject = subject.replace(/[\r\n]/g, ' ').slice(0, 160)
    setEmailDraft('mailto:' + CONTACT + '?subject=' + encodeURIComponent(emailSubject) + '&body=' + encodeURIComponent(fields.join('\n')))
    setLoading(true)
    setSuccess(false)
    setFeedback('')
    try {
      const response = await fetch('/api/sendMail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: emailSubject, html: fields.map(field => '<p>' + escapeHtml(field) + '</p>').join('') }),
      })
      if (!response.ok) throw new Error('Enquiry delivery failed')
      setFeedback('Your enquiry has been sent. Thank you!')
      setSuccess(true)
      setEmailDraft('')
      form.current?.reset()
    } catch {
      setFeedback('Your enquiry could not be sent automatically. Please use the email draft below or contact us by email.')
    } finally { setLoading(false) }
  }
  if (!showModal) return null
  return (
    <div
      className="afr-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div
        className="afr-modal"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="afr-modal-title"
      >
        <button
          className="afr-close"
          onClick={close}
          aria-label={isBooking ? "Close booking enquiry" : "Close contact form"}
          disabled={loading}
        >
          ✕
        </button>
        <h2 id="afr-modal-title">
          {isBooking ? 'Enquire about a booking' : course === PROJECT_ENQUIRY ? 'Discuss a project' : course === PARTNERSHIP_ENQUIRY ? 'Partner with us' : course ? 'Ask about ' + course : 'Contact AfricInnovate'}
        </h2>
        {isBooking ? <p>Tell us what you need and when. We’ll confirm availability and rates separately.</p> : <p>
          Tell us how we can help. You can also email us directly:{' '}
          <a className="afr-textlink" href={'mailto:' + CONTACT}>
            {CONTACT}
          </a>
          .
        </p>}
        {course === CHILDREN_BOOTCAMP && <p className="afr-guardian-note">For parent or guardian enquiries only. Use your own contact details; do not include a child’s name, address or other personal information.</p>}
        <form className="afr-form" ref={form} onSubmit={submit}>
          <label className="afr-field">
            Full name
            <input
              name="fullName"
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label className="afr-field">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={180}
              required
            />
          </label>
          <label className="afr-field">
            Phone (optional)
            <input
              type="tel"
              name="phoneNumber"
              autoComplete="tel"
              maxLength={32}
            />
          </label>
          {isBooking && <div className="afr-booking-fields">
            <label className="afr-field">Booking type
              <select name="bookingType" required>
                <option value="">Select a space</option>
                <option>Co-working</option><option>Meeting &amp; collaboration</option><option>Event space</option>
              </select>
            </label>
            <label className="afr-field">Preferred date (optional)
              <input type="date" name="bookingDate" />
            </label>
            <label className="afr-field">Expected attendees (optional)
              <input type="number" min="1" max="10000" name="attendees" placeholder="e.g. 10" />
            </label>
          </div>}
          {(!course || isContactEnquiry) && (
            <label className="afr-field">
              Subject
              <select name="subject" defaultValue={defaultSubject}>
                <option>Training</option>
                <option>Project</option>
                <option>Event</option>
                <option>Workspace</option>
                <option>Partnership</option>
                <option>General enquiry</option>
              </select>
            </label>
          )}
          <label className="afr-field">
            {isBooking ? 'Tell us about your booking' : 'Your message'}
            <textarea name="message" maxLength={2000} minLength={8} required />
          </label>
          <label className="afr-honeypot" aria-hidden="true">
            Leave empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          {feedback && (
            <p
              role={success ? 'status' : 'alert'}
              className={success ? 'afr-form-success' : 'afr-form-error'}
            >
              {feedback}
            </p>
          )}
          <button className="afr-button" type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send enquiry'}
          </button>
          {emailDraft && !success && <a className="afr-textlink" href={emailDraft}>Open email draft</a>}
        </form>
      </div>
    </div>
  )
}
