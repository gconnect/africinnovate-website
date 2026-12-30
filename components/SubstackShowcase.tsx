import { SUBSTACK } from '@/lib/siteContent'
import { substackPosts } from '@/lib/substackPosts'

export default function SubstackShowcase({ full }: { full?: boolean }) {
  const Heading = full ? 'h2' : 'h3'
  const posts = full ? substackPosts : substackPosts.slice(0, 3)
  return (
    <section
      className="afr-substack-showcase"
      data-afr-editions={full || undefined}
      aria-labelledby={full ? undefined : 'afr-substack-heading'}
      aria-label={full ? 'AfricInnovate Substack articles' : undefined}
    >
      {!full && <div className="afr-substack-heading">
        <div>
          <p className="afr-kicker">The AfricInnovate newsletter</p>
          <h2 id="afr-substack-heading">From our Substack.</h2>
        </div>
        <a className="afr-textlink" href={SUBSTACK + 'archive'}>
          View all editions ↗
        </a>
      </div>}
      <div className={'afr-grid ' + (full ? 'afr-grid-two' : 'afr-grid-three')}>
        {posts.map((post) => (
          <article key={post.url} className="afr-card afr-substack-card">
            <div
              className={'afr-substack-cover afr-substack-cover-' + post.cover}
              aria-hidden="true"
            >
              <span>AfricInnovate / Newsletter</span>
              <strong>{post.coverText}</strong>
              <div className="afr-substack-pattern">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="afr-substack-cardbody">
              <p className="afr-substack-meta">
                {post.category}
                <span>·</span>
                <time dateTime={post.date}>{post.dateLabel}</time>
              </p>
              <Heading>
                <a href={post.url}>{post.title}</a>
              </Heading>
              <p>{post.summary}</p>
              <a
                className="afr-textlink afr-substack-read"
                href={post.url}
                aria-label={'Read article ↗ ' + post.title + ' on Substack'}
              >
                Read article ↗
              </a>
            </div>
          </article>
        ))}
      </div>
      {full && <a className="afr-textlink afr-substack-all" href={SUBSTACK + 'archive'}>View all editions ↗</a>}
    </section>
  )
}
