import SectionHeading from '../components/SectionHeading'
import { portfolioConfig } from '../data/portfolioConfig'

function AboutSection() {
  return (
    <section id="about" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Engineering Mindset Across AI, Hardware and Software"
          description="Focused on building integrated systems instead of isolated apps."
        />
        <div className="about-grid">
          <p>{portfolioConfig.about}</p>
          <div className="about-cards">
            <article>
              <h3>AI + Data Systems</h3>
              <p>Academic exploration in NLP, ML pipelines, and scalable data processing.</p>
            </article>
            <article>
              <h3>Embedded + IoT</h3>
              <p>Hands-on control systems with MQTT, microcontrollers, and edge devices.</p>
            </article>
            <article>
              <h3>Full-Stack Delivery</h3>
              <p>Building secure web products with maintainable backend and frontend architecture.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
