import { useEffect, useRef } from 'react'
import { company } from '../data'
import { Arrow } from './UI'

export default function HomeHero() {
  const background = useRef(null)

  useEffect(() => {
    const video = background.current
    function resume() {
      if (document.hidden || !video.paused) return
      video.muted = true
      video.play().catch(() => {
        // The poster remains visible if the browser blocks playback.
      })
    }

    resume()
    document.addEventListener('visibilitychange', resume)
    window.addEventListener('pageshow', resume)
    return () => {
      document.removeEventListener('visibilitychange', resume)
      window.removeEventListener('pageshow', resume)
    }
  }, [])

  return <section id="home" className="lead-hero" aria-labelledby="home-title">
    <img className="lead-hero-poster" src={company.heroPoster} alt="" width="1600" height="900" fetchPriority="high"/>
    <video ref={background} className="lead-hero-video" src={company.heroVideo} poster={company.heroPoster} autoPlay loop muted playsInline aria-hidden="true"/>
    <div className="container lead-hero-layout">
      <div className="lead-hero-copy">
        <p className="eyebrow">Engineering design services</p>
        <h1 id="home-title">Solar PV drawings and <span>BIM coordination</span></h1>
        <p>From Bengaluru, we prepare permit drawing packages for solar installers and EPCs and help design and construction teams identify clashes in building models.</p>
        <div className="button-row">
          <a className="button primary project-brief-cta" href="#project-enquiry">Send a Project Brief <Arrow/></a>
          <a className="button secondary" href="#home-work">View Sample Deliverables</a>
        </div>
      </div>
      <nav className="lead-hero-services" aria-label="Specialist services">
        <a href="/services/solar-pv-design/">
          <img src="/images/generated/solar.webp" alt="" width="80" height="48"/>
          <strong>Solar PV Design</strong>
        </a>
        <a href="/services/bim-vdc/">
          <img src="/images/generated/bim.webp" alt="" width="80" height="48"/>
          <strong>BIM &amp; VDC</strong>
        </a>
      </nav>
    </div>
  </section>
}
