import { services } from '../data'
import { serviceDetails, internationalFaqs } from '../serviceDetails'
import { Arrow, SectionHeading } from './UI'

const homeSamplePreviews = {
  'cad-drafting': [
    'Drawing index',
    ['A-01', 'Dimensioned floor plan from markups'],
    ['A-02', 'Sections and drawing references'],
    ['Register', 'Sheet titles and revision history'],
  ],
  'mep-design': [
    'Building services layouts',
    ['M-01', 'Ventilation and duct routes'],
    ['E-01', 'Electrical equipment and distribution'],
    ['P-01', 'Plumbing routes and fixture connections'],
  ],
}

const projectSheets = {
  'solar-pv-design': '/work-samples/rooftop-pv.html',
  'bim-vdc': '/work-samples/office-bim.html',
}

export function QualityApproach() {
  return <div className="quality-panel" data-reveal>
    <div><p className="eyebrow">QUALITY STARTS WITH A CLEAR AGREEMENT</p><h3>Know what will be checked.<br/>Know what comes next.</h3><p>Define the review criteria before execution, so every handover has a clear basis for discussion.</p></div>
    <ol>{[
      ['Agree the baseline', 'Confirm source documents, standards, assumptions, deliverables, and review responsibilities.'],
      ['Review the details', 'Check drawing or model consistency against the agreed requirements and record open questions.'],
      ['Close the feedback loop', 'Submit an organized package, track client comments, and coordinate revisions within the defined scope.'],
    ].map(([t,d])=><li key={t}><h4>{t}</h4><p>{d}</p></li>)}</ol>
  </div>
}

function SampleBrief({service, detail}) {
  return <details className="sample-details">
    <summary>Read sample brief</summary>
    <div>
      <p>{detail.sampleScope}</p>
      <h4>Example deliverables</h4>
      <ul>{detail.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      <a className="text-link" href={`/?service=${service.slug}#project-enquiry`}>Enquire about similar work</a>
    </div>
  </details>
}

function WorkCard({service}) {
  const detail = serviceDetails[service.slug]
  const sheet = projectSheets[service.slug]

  return <article className="work-card" id={`sample-${service.slug}`}>
    <img src={service.image} alt="" width="1536" height="1024" loading="lazy"/>
    <div className="work-card-content">
      <p className="eyebrow">{service.title}</p>
      <h3>{detail.sample}</h3>
      <div className="work-card-links">
        {sheet && <a className="text-link" href={sheet}>Open demonstration sheet<span className="sr-only"> for {service.title}</span></a>}
        <a className="text-link" href={`/services/${service.slug}/`}>View service<span className="sr-only"> for {service.title}</span></a>
      </div>
      <SampleBrief service={service} detail={detail}/>
    </div>
  </article>
}

export function Portfolio({home = false}) {
  if (!home) {
    return <section id="portfolio" className="section work-library">
      <div className="container">
        <SectionHeading heading="h1" title="Engineering work samples" text="Browse demonstration sheets and sample briefs. All examples are illustrative, with AI-generated service imagery."/>
        <section className="work-library-group" aria-labelledby="work-sheets-title">
          <h2 id="work-sheets-title">Demonstration sheets</h2>
          <div className="work-library-grid work-library-grid--featured">
            {services.filter(service => Object.hasOwn(projectSheets, service.slug)).map(service => <WorkCard key={service.slug} service={service}/>)}
          </div>
        </section>
        <section className="work-library-group" aria-labelledby="work-briefs-title">
          <h2 id="work-briefs-title">Sample briefs</h2>
          <div className="work-library-grid">
            {services.filter(service => !Object.hasOwn(projectSheets, service.slug)).map(service => <WorkCard key={service.slug} service={service}/>)}
          </div>
        </section>
      </div>
    </section>
  }

  const samples = services.filter(service => Object.hasOwn(homeSamplePreviews, service.slug))
  return <section id="home-work" className="section portfolio-section brochure-section"><div className="container">
    <SectionHeading title="Sample deliverables" text="Illustrative examples of CAD drawing sets and coordinated MEP layouts."/>
    <div className="deliverables-grid">{samples.map(service => {
      const detail = serviceDetails[service.slug]
      const [heading, ...entries] = homeSamplePreviews[service.slug]
      return <article id={`sample-${service.slug}`} className="deliverable-card" key={service.slug}>
        <div className="deliverable-image">
          <img src={service.image} alt="" width="1536" height="1024" loading="lazy"/>
          <span>Illustrative sample</span>
        </div>
        <div className="deliverable-heading">
          <p className="eyebrow">{service.title}</p><h3>{detail.sample}</h3>
          <div className="deliverable-preview">
            <h4>{heading}</h4>
            <dl>{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <a className="text-link" href={`/services/${service.slug}/`}>Explore {service.title} <Arrow/></a>
        </div>
      </article>
    })}</div>
    <a className="text-link brochure-all-samples section-action" href="/work/">View All Work Samples <Arrow/></a>
  </div></section>
}

export function InternationalFaqs() {
  return <section className="section faq-section" id="faqs"><div className="container faq-layout"><div><p className="eyebrow">WORKING TOGETHER, ACROSS BORDERS</p><h2>A clear start.<br/>A confident next step.</h2><p>Practical answers for engineering teams considering offshore support.</p><a className="text-link" href="/#project-enquiry">Discuss your requirements <Arrow/></a></div><div className="faq-list">{internationalFaqs.map(([q,a])=><details className="faq-item client-faq" key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
}

export function ServiceScope({service, contact}) {
  const detail=serviceDetails[service.slug]
  return <>
    <section className="section service-scope-section"><div className="container"><SectionHeading label="THE SCOPE / THE HANDOVER" title="A clear brief. A useful deliverable." text={detail.scope}/><div className="scope-columns">
      <article className="scope-panel" data-reveal><p className="eyebrow">WHAT YOUR PACKAGE CAN INCLUDE</p><h3>Typical deliverables</h3><ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul><p className="small-note">The final package, software compatibility, file formats, and revision allowances are confirmed in the proposal.</p></article>
      <article className="scope-panel" data-reveal><p className="eyebrow">WHAT HELPS US GET STARTED</p><h3>Inputs from your team</h3><ul>{detail.inputs.map(d=><li key={d}>{d}</li>)}</ul><a className="text-link" href={contact}>Discuss your project brief <Arrow/></a></article>
    </div><div className="service-audience" data-reveal><p className="eyebrow">RELEVANT PROJECT TEAMS</p><div>{detail.sectors.map(t=><span key={t}>{t}</span>)}</div></div></div></section>
    <section className="section service-review-section"><div className="container service-detail"><div><p className="eyebrow">REVIEW WITH PURPOSE</p><h2>The right checks.<br/>For your project.</h2></div><div><p>{detail.review}</p><p className="section-description">Start with a technical discussion. Agree the inputs, scope, milestones, and acceptance criteria before engineering execution begins.</p><a className="button primary" href={contact}>Request a quote <Arrow/></a></div></div></section>
  </>
}

export function ProjectFit({service}) {
  const detail = serviceDetails[service.slug]
  if (!detail.projectFit) return null

  return <section className="section project-fit" aria-labelledby="project-fit-title">
    <div className="container">
      <div className="project-fit-heading">
        <h2 id="project-fit-title">What we agree before quoting</h2>
        <p>For {new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(detail.sectors.map(sector => sector[0].toLowerCase() + sector.slice(1)))}.</p>
      </div>
      <dl>{detail.projectFit.map(([label, description]) => <div key={label}>
        <dt>{label}</dt>
        <dd>{description}</dd>
      </div>)}</dl>
      <div className="project-fit-review">
        <h3>What we check before handover</h3>
        <p>{detail.review}</p>
      </div>
    </div>
  </section>
}
