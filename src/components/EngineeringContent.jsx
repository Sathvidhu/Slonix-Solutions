import { services } from '../data'
import { serviceDetails, internationalFaqs } from '../serviceDetails'
import { Arrow, SectionHeading } from './UI'

const samplePreviews = {
  'solar-pv-design': [
    'Drawing index',
    ['PV-01', 'Roof plan and module layout'],
    ['PV-02', 'Inverter and equipment locations'],
    ['PV-03', 'Electrical single-line diagram'],
  ],
  'bim-vdc': [
    'Coordination issue record',
    ['Issue', 'Supply duct crossing a structural beam'],
    ['Location', 'Level 2, east corridor'],
    ['Action', 'Review an alternate route with the MEP team'],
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

export function Portfolio({limit}) {
  const DeliverablesHeading = limit ? 'h4' : 'h3'
  return <section id={limit ? 'home-work' : 'portfolio'} className="section portfolio-section brochure-section"><div className="container">
    <SectionHeading heading={limit ? 'h2' : 'h1'} title={limit ? 'Sample deliverables' : 'Engineering work samples'} text={limit ? 'Illustrative examples of how a drawing package or coordination issue can be documented.' : 'Illustrative briefs with example deliverables and AI-generated service imagery.'}/>
    <div className={limit ? 'deliverables-grid' : 'project-grid capability-projects'}>{(limit ? services.slice(0,limit) : services).map(s=>{const detail=serviceDetails[s.slug];return <article id={`sample-${s.slug}`} className={limit ? 'deliverable-card' : 'project-card sample-card'} key={s.slug}>
      {limit ? <><div className="deliverable-image">
        <img src={s.image} alt="" width="1536" height="1024" loading="lazy"/>
        <span>Illustrative sample</span>
      </div><div className="deliverable-heading">
        <p className="eyebrow">{s.title}</p><h3>{detail.sample}</h3>
        <div className="deliverable-preview">
          <h4>{samplePreviews[s.slug][0]}</h4>
          <dl>{samplePreviews[s.slug].slice(1).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </div></> : <a href={`/services/${s.slug}/`} className="project-open"><div className="project-photo"><img src={s.image} alt={`AI-generated ${s.title} illustration`} width="1536" height="1024" loading="lazy"/><span>ILLUSTRATIVE SCOPE</span></div><span className="project-meta">{s.title}<span>{s.sector}</span></span><h2>{detail.sample}<Arrow/></h2></a>}
      {projectSheets[s.slug] && <div className="sample-sheet-link"><a className="text-link" href={projectSheets[s.slug]} aria-label={`Open demonstration sheet for ${detail.sample}`}>Open Demonstration Sheet <Arrow/></a></div>}
      <details className="sample-details"><summary>Explore the sample brief <span aria-hidden="true">+</span></summary><div><p>{detail.sampleScope}</p><DeliverablesHeading>Example deliverables</DeliverablesHeading><ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul><a className="text-link" href={`/?service=${s.slug}#project-enquiry`}>Enquire about similar work</a></div></details>
    </article>})}</div>
    {limit && <a className="text-link brochure-all-samples section-action" href="/work/">View All Work Samples <Arrow/></a>}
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
