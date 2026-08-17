import SectionHeading from '../components/SectionHeading'
import TechChip from '../components/TechChip'

function SkillsSection({ skills = [], isLoading = false }) {

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Areas"
          description="Tools and topics I have worked with or am actively learning."
        />
        {isLoading ? (
          <p className="muted-copy">Loading skills...</p>
        ) : (
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group._id || group.category} className="skill-card">
                <h3>{group.category}</h3>
                <div className="chip-wrap">
                  {group.items.map((item) => (
                    <TechChip key={`${group.category}-${item}`}>{item}</TechChip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default SkillsSection
