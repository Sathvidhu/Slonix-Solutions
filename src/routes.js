import { services } from './data.js'

export const siteOrigin = 'https://slonixsolutions.in'

export const routes = [
  { path: '/', target: '', title: 'Solar PV Design and BIM Services', description: 'Slonix Solutions prepares solar PV drawings, building models and clash reviews from Bengaluru.', image: '/images/construction-poster.jpg' },
  { path: '/about/', target: 'about', title: 'About', description: 'Learn how Slonix Solutions scopes, coordinates and delivers engineering documentation from Bengaluru.' },
  { path: '/work/', target: 'portfolio', title: 'Work samples', description: 'Explore illustrative solar PV drawings and BIM coordination deliverables.' },
  { path: '/insights/', target: 'insights', title: 'Insights', description: 'Read Slonix guides on solar PV design and building information modeling.' },
  { path: '/privacy/', target: 'privacy', title: 'Enquiry privacy notice', description: 'See how Slonix Solutions uses the information you share when you send an enquiry.' },
  ...services.map(service => ({
    path: `/services/${service.slug}/`,
    target: `service/${service.slug}`,
    title: service.title,
    description: service.description,
    image: service.image,
  })),
]

export function routeTarget(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return routes.find(route => route.path === path)?.target ?? ''
}

export function sectionHref(id) {
  return routes.find(route => route.target === id)?.path ?? `/about/#${id}`
}
