import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="afr-shell afr-page-intro afr-enter">
      <p className="afr-kicker">404 · Page not found</p>
      <h1>
        Let's get you
        <br />
        <span>back on track.</span>
      </h1>
      <p className="afr-lead">
        The page you're looking for might have moved. Explore our home, training
        or contact the team.
      </p>
      <div className="afr-actions">
        <Link className="afr-button" href="/">
          Return home ↗
        </Link>
        <Link className="afr-textlink" href="/training">
          Explore training ↗
        </Link>
      </div>
    </div>
  )
}
