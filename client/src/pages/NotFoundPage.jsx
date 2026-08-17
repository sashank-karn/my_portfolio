import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found section" aria-labelledby="not-found-title">
      <div className="container">
        <h1 id="not-found-title">Page not found</h1>
        <p>The route you are looking for does not exist.</p>
        <Link to="/" className="button button-primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
