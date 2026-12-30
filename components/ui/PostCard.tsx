import Image from 'next/image'
import Link from 'next/link'
import { PostType } from '@/interfaces'
export default function PostCard({
  post,
  textLimit,
}: {
  post: PostType
  textLimit: number
}) {
  const f = post.fields
  const raw = f.featureImage?.fields?.file?.url
  const img = raw ? (raw.startsWith('//') ? 'https:' + raw : raw) : null
  const text = (f.featuredText || f.body || '').replace(/[#*_]/g, ' ').trim()
  return (
    <article className="afr-card afr-post">
      <Link href={`/blog/${f.slug}`}>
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
          Article · {f.created || new Date(post.sys.createdAt).getFullYear()}
        </p>
        <h3>{f.title}</h3>
        <p>
          {text.slice(0, textLimit)}
          {text.length > textLimit ? '…' : ''}
        </p>
        <span className="afr-textlink">Read article ↗</span>
      </Link>
    </article>
  )
}
