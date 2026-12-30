'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'
import { FiMaximize2 } from 'react-icons/fi'

const photos = [
  { file: 'collaborative-main-hall', title: 'Shared workspace', alt: 'Collaborative workspace with blue seating, shared white desks and people working on laptops' },
  { file: 'cubicles-bring-ideas', title: 'Individual workstations', alt: 'Partitioned blue and white work desks beneath the Bring Your Ideas to Life wall artwork' },
  { file: 'event-hall', title: 'Event and training hall', alt: 'AfricInnovate event space with rows of blue chairs facing the presentation area' },
  { file: 'cubicles-opposite-view', title: 'Focused co-working', alt: 'People working at individual desks in the blue and white partitioned workspace' },
  { file: 'team-meeting', title: 'Meeting & collaboration', alt: 'People seated at a large shared white table with laptops, working and discussing ideas' },
  { file: 'individual-workstations', title: 'A space to build', alt: 'A second view of the individual workstations with people working on laptops' },
]
const imagePath = (file: string) => '/Images/workspace-gallery/' + file + '.webp'

export default function WorkspaceGallery() {
  const [index, setIndex] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const headingId = useId()
  const captionId = useId()
  const photo = photos[index]
  const close = () => viewer.current?.close()
  const move = (direction: number) => setIndex(current => Math.max(0, Math.min(photos.length - 1, current + direction)))
  return (
    <section className="afr-section afr-workspace-gallery" id="workspace-gallery" aria-labelledby="workspace-gallery-heading">
      <div className="afr-section-heading">
        <div><h2 id="workspace-gallery-heading">Take a look around.</h2><p className="afr-workspace-gallery-intro">Explore our shared work areas, individual desks and event space.</p></div>
        <p className="afr-workspace-gallery-note">Illustrative views of our workspace.</p>
      </div>
      <div className="afr-workspace-gallery-grid">
        {photos.map((item, i) => (
          <button type="button" className="afr-workspace-gallery-card" key={item.file}
            aria-label={'View full image: ' + item.title}
            onClick={event => {
              trigger.current = event.currentTarget
              setIndex(i)
              viewer.current?.showModal()
              closeButton.current?.focus()
            }}>
            <span className="afr-workspace-gallery-photo">
              <Image src={imagePath(item.file)} alt={item.alt} fill sizes="(max-width:520px) 100vw, (max-width:850px) 50vw, 33vw" />
              <span className="afr-workspace-gallery-expand" aria-hidden="true"><FiMaximize2 /></span>
            </span>
            <span className="afr-workspace-gallery-caption">{item.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={viewer} className="afr-kids-dialog" aria-labelledby={headingId} aria-describedby={captionId}
        onClose={() => trigger.current?.focus()}
        onCancel={event => { event.preventDefault(); close() }}
        onClick={event => { if (event.target === event.currentTarget) close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) }
        }}>
        <div className="afr-kids-dialog-content">
          <header className="afr-kids-dialog-header">
            <div><p className="afr-kicker">Workspace gallery</p><h2 id={headingId}>{photo.title}</h2></div>
            <button ref={closeButton} type="button" className="afr-kids-dialog-close" aria-label="Close workspace gallery" onClick={close}>×</button>
          </header>
          <div className="afr-kids-dialog-image"><Image src={imagePath(photo.file)} alt={photo.alt} fill sizes="90vw" /></div>
          <div className="afr-kids-dialog-footer">
            <div id={captionId} aria-live="polite"><strong>{index + 1} of {photos.length}</strong><p>{photo.title} · Illustrative workspace view</p></div>
            <div className="afr-gallery-buttons">
              <button type="button" aria-label="Previous workspace image" disabled={index === 0} onClick={() => move(-1)}>‹</button>
              <button type="button" aria-label="Next workspace image" disabled={index === photos.length - 1} onClick={() => move(1)}>›</button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  )
}
