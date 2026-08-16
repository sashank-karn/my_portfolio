import SectionHeading from '../components/SectionHeading'

function AchievementsSection({ achievements = [], isLoading = false }) {
  return (
    <section id="achievements" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Activities"
          title="Leadership and Community"
          description="Structured entries so new achievements can be added quickly from one dataset."
        />

        {isLoading ? (
          <p className="muted-copy">Loading achievements...</p>
        ) : (
          <div className="achievement-grid">
            {achievements.map((item) => (
              <article key={item._id || item.title} className="achievement-card">
                <p className="badge">{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={`${item.title}-${highlight}`}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default AchievementsSection
