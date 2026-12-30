import SubstackShowcase from '@/components/SubstackShowcase'
import { PostType } from '@/interfaces'
export default function BlogLayout({
  title,
  subTitle,
}: {
  title: string
  subTitle?: boolean
  data: PostType[]
}) {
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
    </section>
  )
}
