import SectionHeading from '../components/SectionHeading'
import { portfolioConfig } from '../data/portfolioConfig'

const focusAreas = ['Software Engineering', 'AI / Machine Learning', 'IoT', 'Embedded Systems']

function CurrentlySection() {
  return (
    <section id="currently" className="section currently-section" aria-labelledby="currently-heading">
      <div className="container currently-layout">
        <SectionHeading
          eyebrow="Currently"
          title="In the final-year phase"
          description="Keeping the focus on solid technical foundations and systems that cross disciplines."
          id="currently-heading"
        />
        <div className="currently-panel">
          <dl>
            <div>
              <dt>Semester</dt>
              <dd>7th Semester</dd>
            </div>
            <div>
              <dt>Programme</dt>
              <dd>{portfolioConfig.degree}</dd>
            </div>
            <div>
              <dt>Stage</dt>
              <dd>Final-year phase</dd>
            </div>
          </dl>
          <div className="currently-focus">
            <p>Areas of focus</p>
            <ul>
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CurrentlySection
