import PostCard from '@/components/ui/PostCard'
import SubstackShowcase from '@/components/SubstackShowcase'
import { PostType } from '@/interfaces'
export default function BlogLayout({
  title,
  subTitle,
  data,
}: {
  title: string
  subTitle?: boolean
  data: PostType[]
}) {
  const posts = (data || [])
    .filter((x) => x.fields?.title && x.fields?.slug)
    .sort((a, b) => Date.parse(b.sys.createdAt) - Date.parse(a.sys.createdAt))
  const visible = subTitle ? posts : posts.slice(0, 3)
  return (
    <section className="afr-shell afr-section">
      <div className={subTitle ? "afr-section-heading afr-blog-page-heading" : "afr-section-heading"}>
        <div>
          <p className="afr-kicker">Ideas & updates</p>
          {subTitle ? (
            <h1>
              {title}
              <span>.</span>
            </h1>
          ) : (
            <h2>{title}</h2>
          )}
        </div>
        {!subTitle && (
          <p>
            Practical technology insights, stories from our community and updates
            from AfricInnovate.
          </p>
        )}
      </div>
      <SubstackShowcase full={subTitle} />
      {visible.length > 0 && (
        <>
          <div className="afr-substack-heading afr-archive-heading">
            <div>
              <p className="afr-kicker">On the AfricInnovate website</p>
              <h2>From our article archive.</h2>
            </div>
          </div>
          <div className="afr-grid afr-grid-three afr-steps">
            {visible.map((post) => (
              <PostCard post={post} textLimit={160} key={post.sys.id} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
