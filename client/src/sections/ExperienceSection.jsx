import SectionHeading from '../components/SectionHeading'

function ExperienceSection({ experience = [], isLoading = false }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Education & Experience"
          title="Academic Foundation"
          description="Built for clear expansion as internships and new roles are added."
        />
        {isLoading ? (
          <p className="muted-copy">Loading education and experience...</p>
        ) : (
          <div className="timeline">
            {experience.map((entry) => (
              <article key={entry._id || entry.title} className="timeline-item">
                <p className="timeline-type">{entry.type}</p>
                <h3>{entry.title}</h3>
                <p className="timeline-org">{entry.organization}</p>
                <p className="timeline-years">
                  {entry.startYear ? `${entry.startYear} - ${entry.endYear || 'Present'}` : 'To be updated'}
                </p>
                <ul>
                  {entry.details.map((detail) => (
                    <li key={`${entry.title}-${detail}`}>{detail}</li>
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

export default ExperienceSection
