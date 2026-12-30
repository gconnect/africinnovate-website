'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { BootcampGallery } from '@/lib/childrenBootcamp'

export default function ChildrenPhotoGallery({
  galleries, activePhoto, setActivePhoto,
}: {
  galleries: BootcampGallery[]
  activePhoto: number | null
  setActivePhoto: (index: number | null) => void
}) {
  const photos = galleries.flatMap(gallery => gallery.photos.map(photo => ({
    ...photo, year: gallery.dateLabel || '', title: gallery.title,
  })))
  const selected = activePhoto !== null ? photos[activePhoto] : undefined
  const viewport = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [canPrevious, setCanPrevious] = useState(false)
  const [canNext, setCanNext] = useState(photos.length > 2)
  const update = () => {
    const el = viewport.current
    if (!el) return
    setCanPrevious(el.scrollLeft > 3)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 3)
  }
  useEffect(() => {
    const el = viewport.current
    if (!el) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => { observer.disconnect(); el.removeEventListener('scroll', update) }
  }, [])
  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (activePhoto !== null && !el.open) {
      opener.current = document.activeElement as HTMLElement
      el.showModal()
      closeButton.current?.focus()
    } else if (activePhoto === null && el.open) {
      el.close()
    }
  }, [activePhoto])
  const dismiss = () => {
    if (dialog.current?.open) dialog.current.close()
    setActivePhoto(null)
    opener.current?.focus()
  }
  const move = (direction: number) => {
    const el = viewport.current
    const card = el?.querySelector<HTMLElement>('.afr-child-photo')
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (card.offsetWidth + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const changePhoto = (direction: number) => {
    if (activePhoto === null) return
    const next = activePhoto + direction
    if (next >= 0 && next < photos.length) setActivePhoto(next)
  }
  return (
    <>
      <div className="afr-child-gallery-top">
        <p>Past bootcamp photo gallery · {photos.length} photos</p>
        <div className="afr-gallery-buttons">
          <button type="button" aria-label="Previous bootcamp photos" aria-controls="afr-kids-photos" disabled={!canPrevious} onClick={() => move(-1)}><span aria-hidden="true">‹</span></button>
          <button type="button" aria-label="Next bootcamp photos" aria-controls="afr-kids-photos" disabled={!canNext} onClick={() => move(1)}><span aria-hidden="true">›</span></button>
        </div>
      </div>
      <div id="afr-kids-photos" className="afr-kids-carousel" ref={viewport} role="region" aria-label="Past bootcamp photos, scroll to view more years" tabIndex={0}
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
        {photos.map((photo, index) => (
          <figure className="afr-child-photo" key={photo.src}>
            <button type="button" className="afr-kids-photo-button" aria-label={'Open ' + photo.year + ' photo: ' + photo.alt} onClick={() => setActivePhoto(index)}>
              <Image src={photo.src} alt={photo.alt} fill loading="eager" sizes="(max-width:540px) 85vw, (max-width:900px) 48vw, 33vw" className="afr-photo" />
              <span className="afr-kids-photo-year">{photo.year}</span>
            </button>
            <figcaption>{photo.caption || photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        className="afr-kids-dialog"
        ref={dialog}
        aria-labelledby="afr-kids-dialog-heading"
        aria-describedby="afr-kids-dialog-caption"
        onCancel={event => { event.preventDefault(); dismiss() }}
        onClose={() => { setActivePhoto(null); opener.current?.focus() }}
        onClick={event => { if (event.target === event.currentTarget) dismiss() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault(); changePhoto(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
        <div className="afr-kids-dialog-content">
          <header className="afr-kids-dialog-header">
            <div>
              <h2 id="afr-kids-dialog-heading">{selected ? selected.title + ' · ' + selected.year : 'Photo gallery'}</h2>
            </div>
            <button ref={closeButton} type="button" className="afr-kids-dialog-close" aria-label="Close photo gallery" onClick={dismiss}>×</button>
          </header>
          {selected && activePhoto !== null && (
            <>
              <div className="afr-kids-dialog-image"><Image src={selected.src} alt={selected.alt} fill loading="eager" sizes="90vw" /></div>
              <div className="afr-kids-dialog-footer">
                <div id="afr-kids-dialog-caption" aria-live="polite"><strong>{activePhoto + 1} of {photos.length} · {selected.year}</strong><p>{selected.caption || selected.alt}</p></div>
                <div className="afr-gallery-buttons">
                  <button type="button" aria-label="Previous photograph" disabled={activePhoto === 0} onClick={() => changePhoto(-1)}><span aria-hidden="true">‹</span></button>
                  <button type="button" aria-label="Next photograph" disabled={activePhoto === photos.length - 1} onClick={() => changePhoto(1)}><span aria-hidden="true">›</span></button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
