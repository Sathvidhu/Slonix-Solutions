import { company, services } from '../data'
import { sectionHref } from '../routes'
import { Arrow, Wordmark } from './UI'

const firmLinks = [
  ['about', 'About Slonix'], ['industries', 'Industries we serve'],
  ['why-slonix', 'Why choose us'], ['process', 'Our process'],
  ['portfolio', 'Work samples'], ['insights', 'Insights'], ['faqs', 'Client FAQs'],
]
const copyrightYear = new Date().getFullYear()

export function OfficeLocation() {
  return <a className="office-location" href={company.mapsUrl}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>
    <span>{company.address}</span>
    <Arrow/>
  </a>
}

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="container site-footer-grid">
      <div className="site-footer-brand">
        <a href="/"><Wordmark/></a>
        <p>Engineering design and documentation for energy and building projects.</p>
      </div>
      <nav aria-label="The firm">
        <h2>The Firm</h2>
        {firmLinks.map(([id, label]) => <a href={sectionHref(id)} key={id}>{label}</a>)}
      </nav>
      <nav aria-label="Our expertise">
        <h2>Our Expertise</h2>
        {services.map(service => <a key={service.slug} href={`/services/${service.slug}/`}>{service.title}</a>)}
      </nav>
      <div className="site-footer-contact">
        <h2>Contact Slonix</h2>
        <OfficeLocation/>
        <p>Bengaluru, India</p>
        <a href={`mailto:${company.email}`}>{company.email}</a>
        <a href={`tel:${company.telephone}`}>{company.phone}</a>
        <a className="site-footer-action" href="/#project-enquiry">Discuss Your Project <Arrow/></a>
      </div>
    </div>
    <div className="container site-footer-bottom">
      <span>© {copyrightYear} Slonix Solutions. All rights reserved.</span>
      <a href="/privacy/">Privacy notice</a>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>
}
