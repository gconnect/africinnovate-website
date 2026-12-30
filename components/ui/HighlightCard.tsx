import Image from 'next/image'
import type { PastHighlight } from '@/lib/eventContent'
import EventPhotoGallery from './EventPhotoGallery'
export default function HighlightCard({ item, showGallery = false }: { item: PastHighlight; showGallery?: boolean }) {
  return (
    <article data-highlight={item.id} className={'afr-card afr-past-highlight' + (item.image ? '' : ' afr-text-highlight')}>
      {item.image && (
        <div className="afr-highlight-photo">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width:740px) 100vw, 50vw" className="afr-photo" />
        </div>
      )}
      <p className="afr-kicker">{item.date}</p>
      <h3>{item.title}</h3>
      <p>{item.detail}</p>
      {showGallery && item.gallery && item.gallery.length > 0 && <EventPhotoGallery title={item.title} date={item.date} photos={item.gallery} />}
      {item.source && <a className="afr-textlink" href={item.source}>Event details ↗</a>}
    </article>
  )
}
