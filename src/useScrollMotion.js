import { useLayoutEffect } from 'react'

// Enhance only after observation is available; content stays readable if JS fails.
export default function useScrollMotion(pageKey) {
  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer, serviceObserver, mutations, frame = 0
    const tracked = new Set()
    const root = document.documentElement
    const selectors = [
      '.section-heading > div', '.featured-expertise-heading', '.services-intro', '.brochure-services > li',
      '.featured-expertise-grid > article', '.engagement-options', '.overlap-photo',
      '.overlap-panel', '.expertise-card', '.industry-layout figure', '.industry-list > a',
      '.about-visual', '.about-copy', '.advantage-grid article', '.delivery-card',
      '.process-grid article', '.global-layout > div', '.project-card', '.insights-photo',
      '.insight-card', '.cta-panel', '.service-detail > div:first-child', '.capability-list > div',
      '.related-services > a', '.quality-panel', '.scope-panel', '.service-audience',
      '.client-faq', '.project-fit-heading', '.project-fit-review', '.project-enquiry form',
      '.faq-layout > div:first-child', '.deliverable-card', '.project-enquiry .contact-layout > div:first-child',
    ].join(', ')

    const progress = () => {
      frame = 0
      const distance = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(progress) }
    const clear = () => {
      observer?.disconnect()
      serviceObserver?.disconnect()
      mutations?.disconnect()
      tracked.forEach(el => {
        el.classList.remove('motion-ready', 'motion-visible')
        el.removeAttribute('data-motion')
        el.style.removeProperty('--reveal-delay')
      })
      tracked.clear()
    }
    const setup = () => {
      clear()
      if (preference.matches || !('IntersectionObserver' in window)) return
      const reveal = (entries, source) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          target.classList.add('motion-visible')
          source.unobserve(target)
        })
      }
      observer = new IntersectionObserver(reveal, { rootMargin: '0px 0px -36px 0px' })
      serviceObserver = new IntersectionObserver(reveal, { rootMargin: '0px 0px -10% 0px', threshold: .45 })
      const scan = () => {
        document.querySelectorAll(selectors).forEach(el => {
          if (tracked.has(el)) return
          tracked.add(el)
          const siblings = [...el.parentElement.children]
          const index = siblings.indexOf(el)
          const stagger = el.matches('.featured-expertise-grid > article, .deliverable-card, .expertise-card, .advantage-grid article, .process-grid article, .project-card, .insight-card, .capability-list > div, .industry-list > a')
          const serviceRow = el.matches('.brochure-services > li')
          const delay = serviceRow ? index * 65 : stagger ? index % 3 * 85 : 0
          el.style.setProperty('--reveal-delay', `${delay}ms`)
          el.dataset.motion = el.matches('figure, .overlap-photo, .about-visual') ? 'image' : el.matches('.overlap-panel, .about-copy') ? 'side' : 'rise'
          el.classList.add('motion-ready')
          const bounds = el.getBoundingClientRect()
          if (serviceRow) serviceObserver.observe(el)
          else if (bounds.top < window.innerHeight) el.classList.add('motion-visible')
          else observer.observe(el)
        })
      }
      scan()
      mutations = new MutationObserver(scan)
      mutations.observe(document.querySelector('main'), { childList: true, subtree: true })
    }
    setup()
    progress()
    preference.addEventListener('change', setup)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      clear()
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', setup)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.style.removeProperty('--scroll-progress')
    }
  }, [pageKey])
}
