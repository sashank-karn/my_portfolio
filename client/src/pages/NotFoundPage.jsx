import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="not-found section">
      <div className="container">
        <h1>Page not found</h1>
        <p>The route you are looking for does not exist.</p>
        <Link to="/" className="button button-primary">
          Back to Home
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
