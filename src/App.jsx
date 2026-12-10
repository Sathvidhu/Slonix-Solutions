import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { company, services, industries, advantages, process, articles } from './data'
import { Arrow, Wordmark, SectionHeading, Modal } from './components/UI'
import ContactForm from './components/ContactForm'
import HomeHero from './components/HomeHero'
import SiteFooter, { OfficeLocation } from './components/SiteFooter'
import { serviceDetails } from './serviceDetails'
import './App.css'
import './brochure.css'
import './motion.css'
import './studio.css'
import { routeTarget } from './routes'
import useScrollMotion from './useScrollMotion'
import { QualityApproach, Portfolio, InternationalFaqs, ServiceScope, ProjectFit } from './components/EngineeringContent'

function Header({ page, target }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)

  useEffect(() => {
    if (!open) return
    const start = window.scrollY
    const closeOnScroll = () => {
      if (Math.abs(window.scrollY - start) < 8) return
      if (document.activeElement?.closest('#main-navigation')) menu.current?.focus({ preventScroll: true })
      setOpen(false)
    }
    window.addEventListener('scroll', closeOnScroll, { passive: true })
    return () => window.removeEventListener('scroll', closeOnScroll)
  }, [open])

  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menu.current?.focus()
    }
  }}>
    <div className="container header-inner">
      <a href="/" onClick={() => setOpen(false)}><Wordmark/></a>
      <button ref={menu} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      <nav id="main-navigation" className={`navigation ${open ? 'open' : ''}`} aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href="/" aria-current={page === 'home' && (!target || target === 'home') ? 'page' : undefined}>Home</a>
        <a href="/#services" aria-current={page === 'service' || target === 'services' ? 'location' : undefined}>Services</a>
        <a href="/work/" aria-current={page === 'portfolio' ? 'page' : undefined}>Work</a>
        <a href="/insights/" aria-current={page === 'insights' ? 'page' : undefined}>Insights</a>
        <a href="/about/" aria-current={page === 'about' ? 'page' : undefined}>About</a>
        <a href="/#project-enquiry" className="nav-contact project-brief-cta">Send a Project Brief</a>
      </nav>
    </div>
  </header>
}

function About(){return <section id="about" className="section about-section" data-reveal><div className="container about-layout"><figure className="about-visual"><img src="/images/generated/collaboration.webp" alt="AI-generated illustration of engineers reviewing a building model; not Slonix staff" loading="lazy"/><figcaption>Collaboration at the heart of every deliverable · Illustrative image</figcaption></figure><div className="about-copy"><p className="eyebrow">THE FIRM / BENGALURU, INDIA</p><h1 className="section-title">Engineering expertise.<br/>Built on <em>collaboration.</em></h1><p>SLONIX SOLUTIONS is an engineering services company providing specialized design, drafting, modeling, and technical documentation support to businesses across global markets.</p><p>Our services are designed for engineering firms, architects, contractors, and infrastructure developers. Our mission is simple: dependable engineering support that helps you achieve your project objectives.</p><div className="intro-topics"><span>Quality</span><span>Integrity</span><span>Collaboration</span><span>Commitment</span></div><a className="text-link" href="#why-slonix">Discover the Slonix approach <Arrow/></a></div></div></section>}
function FeaturedExpertise() {
  const [selectedSlug, setSelectedSlug] = useState(services[0].slug)
  const [mobileSlug, setMobileSlug] = useState(services[0].slug)
  const previewList = useRef(null)
  const hoverTimer = useRef(null)
  const mobileAnchor = useRef(null)
  const lastScroll = useRef(0)

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  useLayoutEffect(() => {
    const anchor = mobileAnchor.current
    if (!anchor) return
    mobileAnchor.current = null
    const shift = anchor.card.getBoundingClientRect().top - anchor.top
    if (Math.abs(shift) >= 1) window.scrollBy({ top: shift, behavior: 'instant' })
    lastScroll.current = window.scrollY
  }, [mobileSlug])

  useEffect(() => {
    const touch = window.matchMedia('(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)')
    lastScroll.current = window.scrollY
    let frame = 0
    const onScroll = () => {
      const scroll = window.scrollY
      const moved = Math.abs(scroll - lastScroll.current) >= 1
      lastScroll.current = scroll
      if (!touch.matches || !moved || frame || mobileAnchor.current) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const triggerLine = window.innerHeight * .58
        const card = [...previewList.current.querySelectorAll('[data-service]')].find(element => {
          const { top, bottom } = element.getBoundingClientRect()
          return top <= triggerLine && bottom > triggerLine
        })
        if (!card || card.dataset.mobileActive === 'true') return
        mobileAnchor.current = { card, top: card.getBoundingClientRect().top }
        setMobileSlug(card.dataset.service)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const selectService = slug => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = null
    setSelectedSlug(slug)
  }

  return <section className="section featured-expertise" id="services" aria-labelledby="expertise-title">
    <div className="container">
      <div className="featured-expertise-heading">
        <h2 id="expertise-title">Where we can help</h2>
      </div>
      <div className="service-preview-layout" ref={previewList}>
        {services.map(service => {
          const active = selectedSlug === service.slug
          const expanded = mobileSlug === service.slug
          const detail = serviceDetails[service.slug]
          const serviceUrl = `/services/${service.slug}/`
          const previewId = `service-preview-${service.slug}`
          return <article className="service-preview-card" key={service.slug} data-active={active}
            data-service={service.slug} data-mobile-active={expanded}
            onPointerMove={event => {
              if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1051px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
              if (!active) {
                if (hoverTimer.current === null) {
                  hoverTimer.current = window.setTimeout(() => selectService(service.slug), 220)
                }
                return
              }
              const card = event.currentTarget
              const { left, top, width, height } = card.getBoundingClientRect()
              card.style.setProperty('--preview-x', `${((event.clientX - left) / width - .5) * 6}px`)
              card.style.setProperty('--preview-y', `${((event.clientY - top) / height - .5) * 4}px`)
            }}
            onPointerLeave={event => {
              window.clearTimeout(hoverTimer.current)
              hoverTimer.current = null
              event.currentTarget.style.removeProperty('--preview-x')
              event.currentTarget.style.removeProperty('--preview-y')
            }}>
            <img className="service-preview-image" src={service.image} alt="" width="1536" height="1024" loading="lazy"/>
            <a className="service-preview-trigger" href={serviceUrl} aria-label={`View details for ${service.title}`}
              onFocus={event => {
                if (event.target.matches(':focus-visible') && window.matchMedia('(min-width: 1051px)').matches) selectService(service.slug)
              }}>
              <span aria-hidden="true">{service.title}</span>
            </a>
            <button className="service-preview-toggle" type="button" aria-expanded={expanded}
              aria-controls={previewId} onClick={event => {
                const card = event.currentTarget.closest('[data-service]')
                mobileAnchor.current = { card, top: card.getBoundingClientRect().top }
                setMobileSlug(expanded ? null : service.slug)
              }}>
              {service.title}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
            <div className="service-preview-copy" id={previewId}>
              <p className="eyebrow">{service.sector}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{detail.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
              <span className="service-preview-details" aria-hidden="true">View service details <Arrow/></span>
              <a className="service-preview-details service-preview-mobile-link" href={serviceUrl}>View service details <Arrow/></a>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}

function Delivery(){return <section id="delivery" className="section delivery-section"><div className="container"><SectionHeading label="FLEXIBLE BY DESIGN" title="Your project. Your delivery model." text="From a defined scope to an extended team, choose support that fits the way you work."/><div className="delivery-grid">{[['01','Project-based outsourcing','A clear scope. A focused delivery.','Engineering outputs developed to your specifications, timelines, and documentation requirements.',['One-time projects','Peak workloads','Drawing & modeling backlogs']],['02','Dedicated engineering support','Your team, with more capacity.','Dedicated resources supporting ongoing projects and operational requirements.',['Long-term support','Continuous project workloads','Ongoing design documentation']]].map(([n,t,h,d,list])=><article className="delivery-card" key={n} data-reveal><span className="step-number">{n}</span><p className="eyebrow">{t}</p><h3>{h}</h3><p>{d}</p><ul>{list.map(l=><li key={l}>{l}</li>)}</ul><a className="text-link" href="/#project-enquiry">Let’s find your fit <Arrow/></a></article>)}</div></div></section>}
function Process(){return <section className="section process-section" id="process"><div className="container"><SectionHeading label="A CLEAR PROCESS. A CONSISTENT EXPERIENCE." title={<>From project brief<br/>to project delivery.</>}/><div className="process-grid">{process.map(([t,d],i)=><article data-reveal key={t}><span className="step-number">0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>}
function ProjectEnquiry({ service }) {
  const id = 'project-enquiry'
  return <section className="section contact-section project-enquiry" id={id} aria-labelledby={`${id}-title`}>
    <div className="container contact-layout">
      <div>
        <h2 id={`${id}-title`} tabIndex={-1}>Let’s scope your project.</h2>
        <p>Tell us what drawings, models, or coordination work you need. We’ll reply by email with questions or to discuss the scope.</p>
        <div className="enquiry-next-steps">
          <h3>What happens next</h3>
          <ol>
            <li>We review the brief and follow up by email about the deliverables and any missing information.</li>
            <li>We confirm the scope, review responsibilities, and target dates before preparing a proposal.</li>
          </ol>
        </div>
        <div className="contact-links">
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <OfficeLocation/>
      </div>
      <ContactForm key={service} service={service}/>
    </div>
  </section>
}

function Home({ enquiryService }) {
  return <>
    <HomeHero/>
    <Portfolio home/>
    <FeaturedExpertise/>
    <ProjectEnquiry service={enquiryService}/>
  </>
}

function CompanyPage() {
  return <><About/><section id="approach" className="section intro-section" data-reveal><div className="container overlap-layout"><figure className="overlap-photo"><img src="/images/generated/studio.webp" alt="AI-generated design studio with a detailed architectural model" loading="lazy"/><figcaption>Built environment · Illustrative image</figcaption></figure><div className="overlap-panel"><p className="eyebrow">PRECISION IN DESIGN. CONFIDENCE IN DELIVERY.</p><h2>Engineering solutions.<br/>Built around <em>your projects.</em></h2><p>We transform engineering concepts into precise, practical, and project-ready solutions. From an individual deliverable to dedicated engineering support, our workflows adapt to your requirements.</p><div className="intro-topics"><span>Design & drafting</span><span>BIM & coordination</span><span>Technical documentation</span><span>Dedicated resources</span></div><a className="button secondary" href="/about/">Discover Slonix <Arrow/></a></div></div></section><section id="industries" className="section industry-section"><div className="container"><SectionHeading label="THE INDUSTRIES THAT BUILD TOMORROW" title={<>Different sectors.<br/>A shared ambition.</>} text="Engineering support shaped around the technical needs of your industry."/><div className="industry-layout"><figure><img src="/images/generated/industry.webp" alt="AI-generated industrial campus and infrastructure" loading="lazy"/><figcaption>Designing for the world taking shape.</figcaption></figure><div className="industry-list">{industries.map((s,i)=><a href="/#project-enquiry" key={s} data-reveal><span>0{i+1}</span><h3>{s}</h3><Arrow/></a>)}</div></div></div></section><section id="why-slonix" className="section edge-section"><div className="container"><SectionHeading label="YOUR SLONIX ADVANTAGE" title={<>Engineering support built<br/>around your project.</>} text="Flexible engagement, defined deliverables, and a shared understanding of how the project will move forward."/><div className="advantage-grid">{advantages.map(([t,d],i)=><article key={t} data-reveal><span className="eyebrow">0{i+1} /</span><h3>{t}</h3><p>{d}</p></article>)}</div><QualityApproach/></div></section><Delivery/><Process/><section className="section global-section" id="global"><div className="container global-layout"><div><p className="eyebrow">LOCAL EXPERTISE. GLOBAL PROJECT SUPPORT.</p><h2>Based in Bengaluru.<br/>Built for <em>your world.</em></h2><p>Offshore engineering support delivered from Bengaluru, India, for businesses and project teams across international markets.</p><p>Agree meeting windows, communication channels, and milestone updates around your project. Time-zone overlap and resource availability are confirmed during planning.</p><a href="/#project-enquiry" className="text-link">Connect with our team <Arrow/></a></div><div className="market-panel"><span className="market-caption">WELCOMING PROJECT ENQUIRIES FROM</span>{['United States','United Kingdom','Australia','Canada','Europe','Middle East'].map(m=><span className="market" key={m}>{m}<span aria-hidden="true">↗</span></span>)}<p>And other international markets.</p></div></div></section><InternationalFaqs/></>
}

function InsightsPage({ setModal }) {
  const images = ['solar', 'bim', 'cad', 'mep', 'studio']

  return <section className="section insights-section" id="insights" aria-labelledby="insights-title">
    <div className="container">
      <div className="insights-intro">
        <h1 id="insights-title">Engineering insights</h1>
      </div>
      <div className="insights-grid">
        {articles.map((article, index) => <article className={`insight-card${index < 2 ? ' insight-feature' : ''}`} key={article.title}>
          <button type="button" className="insight-tile" onClick={() => setModal(article)}>
            <img src={`/images/generated/${images[index]}.webp`} alt="" width="1536" height="1024" loading={index < 2 ? 'eager' : 'lazy'}/>
            <span className="insight-tile-copy">
              <span className="insight-category">{article.category}</span>
              <span className="insight-tile-title">{article.title}</span>
              <span className="insight-action">Read insight</span>
            </span>
          </button>
        </article>)}
      </div>
    </div>
  </section>
}

function ServicePage({service:s}){
 const detail = serviceDetails[s.slug]
 const contact = `/?service=${s.slug}#project-enquiry`
 return <><section className="service-hero"><img className="service-hero-image" src={s.image} alt={`AI-generated illustration of ${s.title}`} width="1536" height="1024" fetchPriority="high"/><div className="service-hero-shade"/><div className="container"><a className="text-link" href="/#services">← All engineering services</a><p className="eyebrow">SLONIX EXPERTISE / {s.sector}</p><h1>{s.title}</h1><p>{s.description}</p>{s.note && <p className="professional-note">{s.note}</p>}<a className="button primary" href={contact}>Discuss this service <Arrow/></a></div></section><section className="section brochure-section"><div className="container service-overview"><div><h2>Typical deliverables</h2><ul>{detail.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div><aside><h2>Sample scope</h2><p><strong>{detail.sample}</strong></p><p>{detail.sampleScope}</p><a className="text-link" href={`/work/#sample-${s.slug}`}>View work sample <Arrow/></a></aside></div></section><ProjectFit service={s}/><details className="container brochure-disclosure"><summary>Full capabilities and technical scope</summary><section className="section"><div className="container service-detail"><div><p className="eyebrow">OUR CAPABILITIES</p><h2>{s.headline}</h2><p className="section-description">Specialized technical support, aligned with your project requirements and documentation standards.</p></div><div className="capability-list">{s.topics.map((t,i)=><div key={t} data-reveal><span>0{i+1}</span><h3>{t}</h3><Arrow/></div>)}</div></div></section><ServiceScope service={s} contact={contact}/><section className="section about-section"><div className="container service-detail"><div><p className="eyebrow">HOW WE WORK</p><h2>Aligned with your standards.<br/>Focused on your deliverables.</h2></div><div><p>{s.approach}</p><a className="text-link" href={contact}>Plan your project with us <Arrow/></a></div></div></section></details><div className="container service-enquiry"><a className="button primary" href={contact}>Discuss this service <Arrow/></a></div><section className="section"><div className="container"><SectionHeading label="CONNECTED EXPERTISE" title="Explore related services."/><div className="related-services">{services.filter(x=>x.slug!==s.slug).map(x=><a href={`/services/${x.slug}/`} key={x.slug}>{x.title}<Arrow/></a>)}</div></div></section></>}
const companySections = new Set(['about', 'approach', 'industries', 'why-slonix', 'delivery', 'process', 'global', 'faqs'])

function App(){
  const [hash, setHash] = useState(window.location.hash)
  const [modal, setModal] = useState(null)
  const [fragment, query] = hash.slice(1).split('?')
  const target = (fragment === 'expertise' ? 'services' : fragment === 'contact' ? 'project-enquiry' : fragment === 'top' ? '' : fragment) || routeTarget(window.location.pathname)
  const service = services.find(item => target === `service/${item.slug}`)
  const page = service ? 'service' : companySections.has(target) ? 'about' : target === 'portfolio' || target.startsWith('sample-') ? 'portfolio' : ['insights', 'privacy'].includes(target) ? target : 'home'
  const view = service?.slug ?? page
  const previousView = useRef(null)
  const enquiryService = new URLSearchParams(query).get('service') ?? new URLSearchParams(window.location.search).get('service')
  useScrollMotion(view)

  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      setModal(null)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    const title = service?.title ?? {about:'About', portfolio:'Work samples', insights:'Insights', privacy:'Enquiry privacy notice', 'project-enquiry':'Discuss a project', services:'Engineering services'}[target.startsWith('sample-') ? 'portfolio' : target]
    document.title = title ? `Slonix Solutions | ${title}` : 'Slonix Solutions | Solar PV Design and BIM Services'
    const frame = requestAnimationFrame(() => {
      const changedView = previousView.current !== view
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior = changedView || reducedMotion ? 'instant' : 'smooth'
      const anchor = fragment !== 'top' && target !== routeTarget(window.location.pathname) && target !== 'home' && document.getElementById(target)
      if (anchor) anchor.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })

      if (target === 'project-enquiry') {
        document.getElementById('project-enquiry-title')?.focus({ preventScroll: true })
      } else if (changedView && previousView.current !== null) {
        document.getElementById('main')?.focus({ preventScroll: true })
      }
      previousView.current = view
    })
    return () => cancelAnimationFrame(frame)
  }, [fragment, target, service, enquiryService, view])

  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main')?.focus()
    }}>Skip to content</a>
    <div id="top"/>
    <Header page={page} target={target}/>
    <main id="main" key={view} className="page-view" tabIndex={-1}>
      {page === 'service' && <ServicePage key={service.slug} service={service}/>}
      {page === 'home' && <Home enquiryService={enquiryService}/>}
      {page === 'about' && <CompanyPage/>}
      {page === 'portfolio' && <Portfolio/>}
      {page === 'insights' && <InsightsPage setModal={setModal}/>}
      {page === 'privacy' && <section className="section">
        <div className="container privacy-copy">
          <h1>Enquiry privacy notice</h1>
          <p>When you send a project brief, Slonix Solutions uses your name, work email, company and brief to respond and discuss the scope. We also receive the service and timeline if you provide them. Links from campaigns can include source, medium and campaign labels, which accompany the enquiry.</p>
          <p>The website sends form submissions through Vercel and Resend to the Slonix enquiry inbox. If you use the email fallback, your email app sends the brief when you choose to send it.</p>
          <p>Ask us about an NDA and file-sharing arrangements before sharing confidential files. For questions about your enquiry information or to request a correction or deletion, <a href={`mailto:${company.email}`}>email Slonix Solutions</a>.</p>
          <a className="text-link" href="/#project-enquiry">Return to the enquiry form <Arrow/></a>
        </div>
      </section>}
    </main>
    <SiteFooter/>
    {modal && <Modal content={modal} onClose={() => setModal(null)}/>}
  </>
}

export default App
