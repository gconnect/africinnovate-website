'use client'
import Image from 'next/image'
import { useId, useRef, useState } from 'react'
export default function EventPhotoGallery({ title, date, photos }: {
  title: string
  date: string
  photos: { src: string; alt: string; caption: string }[]
}) {
  const [index, setIndex] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const headingId = useId()
  const captionId = useId()
  const photo = photos[index]
  const open = () => {
    setIndex(0)
    viewer.current?.showModal()
    closeButton.current?.focus()
  }
  const close = () => viewer.current?.close()
  const move = (direction: number) => setIndex(current => Math.min(photos.length - 1, Math.max(0, current + direction)))
  if (!photos.length) return null
  return (
    <>
      <button ref={trigger} type="button" className="afr-button afr-secondary afr-event-gallery-trigger" onClick={open}>
        View event photos ({photos.length})
      </button>
      <dialog ref={viewer} className="afr-kids-dialog afr-event-viewer" aria-labelledby={headingId} aria-describedby={captionId}
        onClose={() => trigger.current?.focus()}
        onCancel={event => { event.preventDefault(); close() }}
        onClick={event => { if (event.target === event.currentTarget) close() }}
        onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) } }}>
        <div className="afr-kids-dialog-content">
          <header className="afr-kids-dialog-header">
            <div><p className="afr-kicker">{date}</p><h2 id={headingId}>{title} · Photo gallery</h2></div>
            <button ref={closeButton} type="button" className="afr-kids-dialog-close" aria-label="Close event photo gallery" onClick={close}>×</button>
          </header>
          <div className="afr-kids-dialog-image">
            <Image src={photo.src} alt={photo.alt} fill sizes="90vw" />
            <span className="afr-event-position" aria-hidden="true" style={{ transform: `scaleX(${(index + 1) / photos.length})` }} />
          </div>
          <div className="afr-kids-dialog-footer">
            <div id={captionId} aria-live="polite"><strong>{index + 1} of {photos.length}</strong><p key={index}>{photo.caption}</p></div>
            <div className="afr-gallery-buttons">
              <button type="button" aria-label="Previous event photo" disabled={index === 0} onClick={() => move(-1)}>‹</button>
              <button type="button" aria-label="Next event photo" disabled={index === photos.length - 1} onClick={() => move(1)}>›</button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
