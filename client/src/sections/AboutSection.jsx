import { portfolioConfig } from '../data/portfolioConfig'

const pillars = [
  {
    num: '01',
    title: 'AI + Data',
    desc: 'Exploring NLP, machine learning, and data-processing work through coursework and practical systems.'
  },
  {
    num: '02',
    title: 'Embedded + IoT',
    desc: 'Hands-on experiments with MQTT, microcontrollers, sensor arrays, and connected edge devices.'
  },
  {
    num: '03',
    title: 'Software Systems',
    desc: 'Building responsive web and desktop applications with clean frontend and backend foundations.'
  }
]

function AboutSection() {
  return (
    <section id="about" className="about-section section" aria-labelledby="about-heading">
      <div className="container about-container">
        <div className="about-left">
          <span className="about-kicker">ABOUT</span>
          <h2 id="about-heading" className="about-title">
            I like the seams <br />
            <span className="text-accent">between disciplines.</span>
          </h2>
          <p className="about-lead">
            The most compelling engineering challenges start when software, connected devices, and hardware have to interact seamlessly.
          </p>
          <p className="about-body">{portfolioConfig.about}</p>
        </div>

        <div className="about-cards-col">
          {pillars.map((pillar) => (
            <article key={pillar.num} className="about-glass-card">
              <span className="pillar-num">{pillar.num}</span>
              <div className="pillar-content">
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
