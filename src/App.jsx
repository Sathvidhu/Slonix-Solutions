import { useEffect, useRef, useState } from 'react'
import { company, services, industries, advantages, process, articles } from './data'
import { Arrow, Wordmark, SectionHeading, Modal } from './components/UI'
import ContactForm from './components/ContactForm'
import { serviceDetails } from './serviceDetails'
import './App.css'
import './brochure.css'
import useScrollMotion from './useScrollMotion'
import { QualityApproach, Portfolio, InternationalFaqs, ServiceScope } from './components/EngineeringContent'

function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)

  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menu.current?.focus()
    }
  }}>
    <div className="container header-inner">
      <a href="#home" aria-label="Slonix Solutions home" onClick={() => setOpen(false)}><Wordmark/></a>
      <button ref={menu} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      <nav id="main-navigation" className={`navigation ${open ? 'open' : ''}`} aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href="#services">Services</a>
        <a href="#portfolio">Work samples</a>
        <a href="#about">About</a>
        <a href="#contact" className="nav-contact">Discuss a project <Arrow/></a>
      </nav>
    </div>
  </header>
}

function About(){return <section id="about" className="section about-section" data-reveal><div className="container about-layout"><figure className="about-visual"><img src="/images/generated/collaboration.webp" alt="AI-generated illustration of engineers reviewing a building model; not Slonix staff" loading="lazy"/><figcaption>Collaboration at the heart of every deliverable · Illustrative image</figcaption></figure><div className="about-copy"><p className="eyebrow">THE FIRM / BENGALURU, INDIA</p><h2>Engineering expertise.<br/>Built on <em>collaboration.</em></h2><p>SLONIX SOLUTIONS is an engineering services company providing specialized design, drafting, modeling, and technical documentation support to businesses across global markets.</p><p>We work alongside engineering firms, architects, contractors, and infrastructure developers. Our mission is simple: dependable engineering support that helps you achieve your project objectives.</p><div className="intro-topics"><span>Quality</span><span>Integrity</span><span>Collaboration</span><span>Commitment</span></div><a className="text-link" href="#why-slonix">Discover the Slonix approach <Arrow/></a></div></div></section>}
function ServiceGrid() {
  return <section className="section brochure-section" id="services">
    <div className="container">
      <SectionHeading title="Engineering services" text="Design, drafting, modeling, and technical documentation across seven disciplines."/>
      <ul className="brochure-services">
        {services.map(service => <li key={service.slug}>
          <a href={`#service/${service.slug}`}><span>{service.title}</span><Arrow/></a>
        </li>)}
      </ul>
    </div>
  </section>
}

function Delivery(){return <section id="delivery" className="section delivery-section"><div className="container"><SectionHeading label="FLEXIBLE BY DESIGN" title="Your project. Your delivery model." text="From a defined scope to an extended team, choose support that fits the way you work."/><div className="delivery-grid">{[['01','Project-based outsourcing','A clear scope. A focused delivery.','Engineering outputs developed to your specifications, timelines, and documentation requirements.',['One-time projects','Peak workloads','Drawing & modeling backlogs']],['02','Dedicated engineering support','Your team, with more capacity.','Dedicated resources supporting ongoing projects and operational requirements.',['Long-term support','Continuous project workloads','Ongoing design documentation']]].map(([n,t,h,d,list])=><article className="delivery-card" key={n} data-reveal><span className="step-number">{n}</span><p className="eyebrow">{t}</p><h3>{h}</h3><p>{d}</p><ul>{list.map(l=><li key={l}>{l}</li>)}</ul><a className="text-link" href="#contact">Let’s find your fit <Arrow/></a></article>)}</div></div></section>}
function Process(){return <section className="section process-section" id="process"><div className="container"><SectionHeading label="A CLEAR PROCESS. A CONSISTENT EXPERIENCE." title={<>From project brief<br/>to project delivery.</>}/><div className="process-grid">{process.map(([t,d],i)=><article data-reveal key={t}><span className="step-number">0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>}
function Home() {
  return <>
    <section className="brochure-hero" id="home">
      <div className="container brochure-hero-layout">
        <div>
          <h1>Engineering design and drafting for international project teams</h1>
          <p>Based in Bengaluru, Slonix Solutions supports engineering firms, EPCs, architects, and contractors with solar PV design, BIM, CAD drafting, and building documentation.</p>
          <div className="button-row">
            <a className="button primary" href="#contact">Discuss a project <Arrow/></a>
            <a className="button secondary" href="#services">Explore services <Arrow/></a>
          </div>
        </div>
        <img src="/images/generated/studio.webp" alt="Illustrative architectural model in a design studio" width="1536" height="1024" fetchPriority="high"/>
      </div>
    </section>
    <ServiceGrid/>
    <Portfolio limit={2}/>
    <section className="section brochure-section brochure-about">
      <div className="container">
        <h2>Project support from Bengaluru</h2>
        <p>Work with us on a defined package of drawings and models, or bring in dedicated engineering support for ongoing work.</p>
        <a href="#about" className="text-link">How we work <Arrow/></a>
      </div>
    </section>
    <section className="photo-cta"><img src="/images/generated/banner.webp" alt="" loading="lazy"/><div className="cta-shade"/><div className="container"><div className="glass cta-panel" data-reveal><p className="eyebrow light">LET’S CREATE BETTER ENGINEERING OUTCOMES</p><h2>Your next project.<br/>Our shared focus.</h2><p>A defined scope or a long-term partnership.<br/>Let’s find the right way forward.</p><a className="button primary" href="#contact">Request a quote <Arrow/></a></div></div></section>
  </>
}

function CompanyPage() {
  return <><About/><section id="approach" className="section intro-section" data-reveal><div className="container overlap-layout"><figure className="overlap-photo"><img src="/images/generated/studio.webp" alt="AI-generated design studio with a detailed architectural model" loading="lazy"/><figcaption>Built environment · Illustrative image</figcaption></figure><div className="overlap-panel"><p className="eyebrow">PRECISION IN DESIGN. CONFIDENCE IN DELIVERY.</p><h2>Engineering solutions.<br/>Built around <em>your projects.</em></h2><p>We transform engineering concepts into precise, practical, and project-ready solutions. From an individual deliverable to dedicated engineering support, our workflows adapt to your requirements.</p><div className="intro-topics"><span>Design & drafting</span><span>BIM & coordination</span><span>Technical documentation</span><span>Dedicated resources</span></div><a className="button secondary" href="#about">Discover Slonix <Arrow/></a></div></div></section><section id="industries" className="section industry-section"><div className="container"><SectionHeading label="THE INDUSTRIES THAT BUILD TOMORROW" title={<>Different sectors.<br/>A shared ambition.</>} text="Engineering support shaped around the technical needs of your industry."/><div className="industry-layout"><figure><img src="/images/generated/industry.webp" alt="AI-generated industrial campus and infrastructure" loading="lazy"/><figcaption>Designing for the world taking shape.</figcaption></figure><div className="industry-list">{industries.map((s,i)=><a href="#contact" key={s} data-reveal><span>0{i+1}</span><h3>{s}</h3><Arrow/></a>)}</div></div></div></section><section id="why-slonix" className="section edge-section"><div className="container"><SectionHeading label="YOUR SLONIX ADVANTAGE" title={<>Why international engineering<br/>teams work with Slonix.</>} text="Flexible engagement, defined deliverables, and a shared understanding of how the project will move forward."/><div className="advantage-grid">{advantages.map(([t,d],i)=><article key={t} data-reveal><span className="eyebrow">0{i+1} /</span><h3>{t}</h3><p>{d}</p></article>)}</div><QualityApproach/></div></section><Delivery/><Process/><section className="section global-section" id="global"><div className="container global-layout"><div><p className="eyebrow">LOCAL EXPERTISE. GLOBAL PROJECT SUPPORT.</p><h2>Based in Bengaluru.<br/>Built for <em>your world.</em></h2><p>Offshore engineering support delivered from Bengaluru, India, for businesses and project teams across international markets.</p><p>Agree meeting windows, communication channels, and milestone updates around your project. Time-zone overlap and resource availability are confirmed during planning.</p><a href="#contact" className="text-link">Connect with our team <Arrow/></a></div><div className="market-panel"><span className="market-caption">WELCOMING PROJECT ENQUIRIES FROM</span>{['United States','United Kingdom','Australia','Canada','Europe','Middle East'].map(m=><span className="market" key={m}>{m}<span aria-hidden="true">↗</span></span>)}<p>And other international markets.</p></div></div></section><InternationalFaqs/></>
}

function InsightsPage({setModal}) {
  return <section className="section insights-section" id="insights"><div className="container"><SectionHeading label="ENGINEERING KNOWLEDGE. PRACTICAL PERSPECTIVES." title="A clearer perspective." text="Ideas on coordination, documentation, and engineering delivery."/><div className="insights-layout"><figure className="insights-photo"><img src="/images/generated/insights.webp" alt="AI-generated engineering workstation with a digital wireframe model" loading="lazy"/><figcaption>Better questions. More informed decisions.</figcaption></figure><div>{articles.map((a,i)=><article className="insight-card" key={a.title} data-reveal><span className="insight-number">0{i+1}</span><p className="eyebrow">{a.category}</p><h3>{a.title}</h3><button className="text-link" onClick={()=>setModal(a)}>Read perspective <Arrow/></button></article>)}</div></div></div></section>
}

function ServicePage({service:s}){
 const detail = serviceDetails[s.slug]
 const contact = `#contact?service=${s.slug}`
 return <><section className="service-hero"><img className="service-hero-image" src={s.image} alt={`AI-generated illustration of ${s.title}`} width="1536" height="1024" fetchPriority="high"/><div className="service-hero-shade"/><div className="container"><a className="text-link" href="#services">← All engineering services</a><p className="eyebrow">SLONIX EXPERTISE / {s.sector}</p><h1>{s.title}</h1><p>{s.description}</p><a className="button primary" href={contact}>Discuss this service <Arrow/></a></div></section><section className="section brochure-section"><div className="container service-overview"><div><h2>Typical deliverables</h2><ul>{detail.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div><aside><h2>Sample scope</h2><p><strong>{detail.sample}</strong></p><p>{detail.sampleScope}</p><a className="text-link" href={`#sample-${s.slug}`}>View work sample <Arrow/></a></aside></div></section><details className="container brochure-disclosure"><summary>Full capabilities and technical scope</summary><section className="section"><div className="container service-detail"><div><p className="eyebrow">OUR CAPABILITIES</p><h2>{s.headline}</h2><p className="section-description">Specialized technical support, aligned with your project requirements and documentation standards.</p></div><div className="capability-list">{s.topics.map((t,i)=><div key={t} data-reveal><span>0{i+1}</span><h3>{t}</h3><Arrow/></div>)}</div></div></section><ServiceScope service={s} contact={contact}/><section className="section about-section"><div className="container service-detail"><div><p className="eyebrow">HOW WE WORK</p><h2>Aligned with your standards.<br/>Focused on your deliverables.</h2></div><div><p>{s.approach}</p>{s.note&&<p className="professional-note">{s.note}</p>}<a className="text-link" href={contact}>Plan your project with us <Arrow/></a></div></div></section></details><a className="button primary service-enquiry" href={contact}>Discuss this service <Arrow/></a><section className="section"><div className="container"><SectionHeading label="CONNECTED EXPERTISE" title="Explore related services."/><div className="related-services">{services.filter(x=>x.slug!==s.slug).map(x=><a href={`#service/${x.slug}`} key={x.slug}>{x.title}<Arrow/></a>)}</div></div></section></>}
const companySections = new Set(['about', 'approach', 'industries', 'why-slonix', 'delivery', 'process', 'global', 'faqs'])

function App(){
  const [hash, setHash] = useState(window.location.hash)
  const [modal, setModal] = useState(null)
  const [target, query] = hash.slice(1).split('?')
  const service = services.find(item => target === `service/${item.slug}`)
  const page = service ? 'service' : companySections.has(target) ? 'about' : target === 'portfolio' || target.startsWith('sample-') ? 'portfolio' : ['insights','contact'].includes(target) ? target : 'home'
  const enquiryService = new URLSearchParams(query).get('service')

  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      setModal(null)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    const title = service?.title ?? {about:'About', portfolio:'Work samples', insights:'Insights', contact:'Discuss a project', services:'Engineering services'}[target.startsWith('sample-') ? 'portfolio' : target]
    document.title = title ? `${title} | Slonix Solutions` : 'Slonix Solutions | International Engineering Support'
    const frame = requestAnimationFrame(() => {
      const anchor = document.getElementById(target)
      if (anchor) anchor.scrollIntoView({behavior: 'instant'})
      else window.scrollTo({top: 0, behavior: 'instant'})
    })
    return () => cancelAnimationFrame(frame)
  }, [target, service])

  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      {page === 'service' && <ServicePage key={service.slug} service={service}/>}
      {page === 'home' && <Home/>}
      {page === 'about' && <CompanyPage/>}
      {page === 'portfolio' && <Portfolio/>}
      {page === 'insights' && <InsightsPage setModal={setModal}/>}
      {page === 'contact' && <section className="section contact-section" id="contact">
        <div className="container contact-layout">
          <div>
            <h1>Discuss a project</h1>
            <p>Tell us what you need, where the project is based, and when you need the deliverables.</p>
            <div className="contact-links"><a href={`mailto:${company.email}`}>{company.email}<Arrow/></a><a href={`tel:${company.telephone}`}>{company.phone}<Arrow/></a></div>
            <p className="address">{company.address}</p>
          </div>
          <ContactForm key={enquiryService} service={enquiryService}/>
        </div>
      </section>}
    </main>
    <footer><div className="container footer-top"><div><a href="#home" aria-label="Slonix Solutions home"><Wordmark/></a><p>Your global partner<br/>in design engineering.</p></div><div><p className="eyebrow light">THE FIRM</p>{[['about','About Slonix'],['industries','Industries we serve'],['why-slonix','Why choose us'],['process','Our process'],['portfolio','Work samples'],['insights','Insights'],['faqs','Client FAQs']].map(([id,t])=><a href={`#${id}`} key={id}>{t}</a>)}</div><div><p className="eyebrow light">OUR EXPERTISE</p>{services.map(s=><a key={s.slug} href={`#service/${s.slug}`}>{s.title}</a>)}</div><div className="footer-message">Built on precision.<br/>Driven by collaboration.<br/><span>Let’s move forward. ↗</span><a className="text-link" href="#contact">Contact our team <Arrow/></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Slonix Solutions. All rights reserved.</span><span>Bengaluru, India · Global project support</span><a href="#home">Back to top ↑</a></div></footer>
    {modal && <Modal content={modal} onClose={() => setModal(null)}/>}
  </>
}

export default App
