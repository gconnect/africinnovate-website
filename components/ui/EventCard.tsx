import Image from 'next/image'
import Link from 'next/link'
import { PostType } from '@/interfaces'
export default function EventCard({ post }: { post: PostType }) {
  const raw = post.fields.featureImage?.fields?.file?.url
  const img = raw ? (raw.startsWith('//') ? 'https:' + raw : raw) : null
  const date = new Date(post.fields.endDate)
  return (
    <article className="afr-card afr-post">
      <Link href={`/events/${post.fields.slug}`}>
        {img && (
          <div className="afr-post-photo">
            <Image
              src={img}
              alt=""
              fill
              sizes="(max-width:800px) 100vw, 33vw"
              className="afr-photo"
            />
          </div>
        )}
        <p className="afr-kicker">
          {Number.isFinite(+date)
            ? date.toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'Africa/Lagos',
              })
            : 'Event'}
        </p>
        <h3>{post.fields.title}</h3>
        <span className="afr-textlink">View event ↗</span>
      </Link>
    </article>
  )
}
