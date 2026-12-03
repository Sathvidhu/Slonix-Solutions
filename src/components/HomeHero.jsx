import { useState } from 'react'

const showcases = [
  {
    theme: 'solar',
    name: 'Solar PV',
    title: 'Solar PV design.',
    accent: 'Permit drawings.',
    description: 'Array layouts, single-line diagrams, and permit drawing packages for solar installers and EPC teams.',
    image: '/images/generated/solar.webp',
    alt: 'Illustrative solar panel array at sunset',
    deliverable: 'Rooftop PV drawing package',
    sample: '/work-samples/rooftop-pv.html',
    drawing: '/work-samples/pv-01-roof-plan.svg',
  },
  {
    theme: 'bim',
    name: 'BIM / VDC',
    title: 'BIM / VDC.',
    accent: 'Clash reviews.',
    description: 'Coordinated architectural, structural, and MEP models for design and construction teams.',
    image: '/images/generated/bim.webp',
    alt: 'Illustrative cutaway of a building coordination model',
    deliverable: 'Office BIM coordination review',
    sample: '/work-samples/office-bim.html',
  },
]

export default function HomeHero() {
  const [selected, setSelected] = useState(0)
  const showcase = showcases[selected]

  return <section id="home" className="studio-hero" data-theme={showcase.theme} aria-labelledby="home-title">
    <div className="container studio-hero-layout">
      <div className="studio-hero-copy">
        <p className="studio-kicker">Engineering design from Bengaluru</p>
        <div key={showcase.theme} className="studio-hero-message">
          <h1 id="home-title">{showcase.title}<br/><span>{showcase.accent}</span></h1>
          <p className="studio-hero-description">{showcase.description}</p>
        </div>
        <div className="studio-hero-actions">
          <a className="button primary" href="#project-enquiry">Send a Project Brief</a>
          <a className="studio-text-link" href="#home-work">Explore sample work</a>
        </div>
      </div>
      <div className="studio-showcase">
        <figure className="studio-showcase-figure">
          {showcases.map((item, index) => (
            <img key={item.theme} src={item.image} alt={item.alt} width="1536" height="1024"
              aria-hidden={index !== selected} fetchPriority={index === 0 ? 'high' : 'low'}/>
          ))}
          <figcaption className="studio-showcase-caption" aria-live="polite">
            <a href={showcase.sample}>
              {showcase.drawing && <img src={showcase.drawing} alt="" width="760" height="540"/>}
              <span><small>Illustrative sample</small><strong>{showcase.deliverable}</strong></span>
            </a>
          </figcaption>
        </figure>
        <div className="studio-showcase-controls" role="group" aria-label="Choose sample work">
          {showcases.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>
          ))}
        </div>
      </div>
    </div>
  </section>
}
