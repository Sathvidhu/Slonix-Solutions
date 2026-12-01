import { services } from '../data'
import { serviceDetails, internationalFaqs } from '../serviceDetails'
import { Arrow, SectionHeading } from './UI'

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

export function Portfolio() {
  return <section id="portfolio" className="section portfolio-section"><div className="container">
    <SectionHeading label="SELECTED CAPABILITIES / ILLUSTRATIVE SCOPES" title={<>A closer look at<br/>the work behind the drawings.</>} text="Explore how an engineering brief can translate into a defined package of deliverables."/>
    <div className="sample-notice"><span aria-hidden="true">↗</span><p>These are illustrative scope examples, not completed client projects or downloadable engineering drawings. Images are AI-generated. Actual project work will be shown only with permission.</p></div>
    <div className="project-grid capability-projects">{services.map(s=>{const detail=serviceDetails[s.slug];return <article className="project-card sample-card" key={s.slug} data-reveal>
      <a href={`#service/${s.slug}`} className="project-open"><div className="project-photo"><img src={s.image} alt={`AI-generated ${s.title} illustration; not completed client work`} width="1536" height="1024" loading="lazy"/><span>ILLUSTRATIVE SCOPE</span></div><span className="project-meta">{s.title}<span>{s.sector}</span></span><h3>{detail.sample}<Arrow/></h3></a>
      <details className="sample-details"><summary>Explore the sample brief <span aria-hidden="true">+</span></summary><div><p>{detail.sampleScope}</p><h4>Example deliverables</h4><ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul><p className="small-note">Technical scope, formats, and review requirements are agreed for each project.</p><a className="text-link" href={`#service/${s.slug}`}>View service scope <Arrow/></a></div></details>
    </article>})}</div>
  </div></section>
}

export function InternationalFaqs() {
  return <section className="section faq-section" id="faqs"><div className="container faq-layout"><div><p className="eyebrow">WORKING TOGETHER, ACROSS BORDERS</p><h2>A clear start.<br/>A confident next step.</h2><p>Practical answers for engineering teams considering offshore support.</p><a className="text-link" href="#contact">Discuss your requirements <Arrow/></a></div><div className="faq-list">{internationalFaqs.map(([q,a])=><details className="faq-item client-faq" key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
}

export function ServiceScope({service}) {
  const detail=serviceDetails[service.slug]
  return <>
    <section className="section service-scope-section"><div className="container"><SectionHeading label="THE SCOPE / THE HANDOVER" title="A clear brief. A useful deliverable." text={detail.scope}/><div className="scope-columns">
      <article className="scope-panel" data-reveal><p className="eyebrow">WHAT YOUR PACKAGE CAN INCLUDE</p><h3>Typical deliverables</h3><ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul><p className="small-note">The final package, software compatibility, file formats, and revision allowances are confirmed in the proposal.</p></article>
      <article className="scope-panel" data-reveal><p className="eyebrow">WHAT HELPS US GET STARTED</p><h3>Inputs from your team</h3><ul>{detail.inputs.map(d=><li key={d}>{d}</li>)}</ul><a className="text-link" href="#contact">Discuss your project brief <Arrow/></a></article>
    </div><div className="service-audience" data-reveal><p className="eyebrow">RELEVANT PROJECT TEAMS</p><div>{detail.sectors.map(t=><span key={t}>{t}</span>)}</div></div></div></section>
    <section className="section service-review-section"><div className="container service-detail"><div><p className="eyebrow">REVIEW WITH PURPOSE</p><h2>The right checks.<br/>For your project.</h2></div><div><p>{detail.review}</p><p className="section-description">Start with a technical discussion. Agree the inputs, scope, milestones, and acceptance criteria before engineering execution begins.</p><a className="button primary" href="#contact">Request a quote <Arrow/></a></div></div></section>
  </>
}
