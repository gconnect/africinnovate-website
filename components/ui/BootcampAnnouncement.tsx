'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getNextBootcamp, registrationIsOpen } from '@/lib/eventContent'
import { useEventClock } from '@/lib/useEventClock'

/** One shared source controls bootcamp visibility and the registration cutoff. */
export function BootcampAnnouncement({ initialNow }: { initialNow?: number }) {
  const current = useEventClock(initialNow)
  const intake = current === null ? null : getNextBootcamp(current)
  const intakeId = intake?.id
  const [dismissed, setDismissed] = useState<string | null>(null)
  useEffect(() => {
    if (!intakeId) return
    try {
      if (window.sessionStorage.getItem('afr-announcement-dismissed:' + intakeId) === 'yes') setDismissed(intakeId)
    } catch { /* dismissal still works in component state */ }
  }, [intakeId])
  const close = () => {
    if (!intakeId) return
    setDismissed(intakeId)
    try { window.sessionStorage.setItem('afr-announcement-dismissed:' + intakeId, 'yes') } catch { /* storage may be disabled */ }
  }
  if (!intake || current === null || dismissed === intake.id) return null
  const registrationOpen = registrationIsOpen(intake, current)
  return (
    <div role="region" className="afr-announcement" aria-label="Upcoming training announcement">
      <div className="afr-shell afr-announcement-inner">
        <span className="afr-announcement-badge">{registrationOpen ? 'Now enrolling' : 'Upcoming intake'}</span>
        <div className="afr-announcement-details">
          <strong>{intake.title}</strong>
          <span>Starts {intake.dateLabel}{registrationOpen && intake.deadlineLabel ? ' · ' + intake.deadlineLabel : ''}</span>
        </div>
        {registrationOpen ? (
          <Link href="/training#afr-next-bootcamp" className="afr-announcement-action">
            View bootcamp &amp; register <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <span className="afr-announcement-closed">Registration closed</span>
        )}
        <button type="button" className="afr-announcement-dismiss" aria-label="Dismiss bootcamp announcement" onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  )
}
