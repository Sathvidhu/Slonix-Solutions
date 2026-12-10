import { useLayoutEffect } from 'react'

// Enhance only after observation is available; content stays readable if JS fails.
export default function useScrollMotion(pageKey) {
  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer, mutations, frame = 0
    const tracked = new Set()
    const root = document.documentElement
    const selectors = [
      '.section-heading > div', '.featured-expertise-heading', '.service-preview-layout', '.site-footer-grid',
      '.engagement-options', '.overlap-photo',
      '.overlap-panel', '.expertise-card', '.industry-layout figure', '.industry-list > a',
      '.about-visual', '.about-copy', '.advantage-grid article', '.delivery-card',
      '.process-grid article', '.global-layout > div', '.project-card', '.insights-photo',
      '.insight-card', '.cta-panel', '.service-detail > div:first-child', '.capability-list > div',
      '.related-services > a', '.quality-panel', '.scope-panel', '.service-audience',
      '.client-faq', '.project-fit-heading', '.project-fit-review', '.project-enquiry form',
      '.faq-layout > div:first-child', '.deliverable-card', '.work-card', '.project-enquiry .contact-layout > div:first-child',
    ].join(', ')

    const progress = () => {
      frame = 0
      const distance = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(progress) }
    const clear = () => {
      observer?.disconnect()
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
      observer = new IntersectionObserver(reveal, { rootMargin: '0px 0px -12px 0px' })
      const scan = () => {
        document.querySelectorAll(selectors).forEach(el => {
          if (tracked.has(el)) return
          tracked.add(el)
          const siblings = [...el.parentElement.children]
          const index = siblings.indexOf(el)
          const stagger = el.matches('.deliverable-card, .work-card, .expertise-card, .advantage-grid article, .process-grid article, .project-card, .insight-card, .capability-list > div, .industry-list > a')
          const delay = stagger ? index % 3 * 55 : 0
          el.style.setProperty('--reveal-delay', `${delay}ms`)
          el.dataset.motion = el.matches('figure, .overlap-photo, .about-visual') ? 'image' : el.matches('.overlap-panel, .about-copy') ? 'side' : 'rise'
          el.classList.add('motion-ready')
          const bounds = el.getBoundingClientRect()
          if (bounds.top < window.innerHeight) el.classList.add('motion-visible')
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

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const halo = document.createElement('span')
    halo.className = 'pointer-halo'
    halo.setAttribute('aria-hidden', 'true')
    document.body.append(halo)
    let pointerFrame = 0
    let pointerTarget = null
    let cursor

    const resetPointer = () => {
      cancelAnimationFrame(pointerFrame)
      pointerFrame = 0
      pointerTarget?.classList.remove('pointer-active')
      pointerTarget = null
      halo.classList.remove('pointer-visible')
    }
    const movePointer = event => {
      if (!finePointer.matches || event.pointerType !== 'mouse') return
      cursor = event
      if (pointerFrame) return
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0
        const target = cursor.target.closest('.button, .nav-contact, .studio-showcase-controls button, .studio-hero h1, .featured-expertise h2, .service-preview-trigger')
        if (pointerTarget !== target) pointerTarget?.classList.remove('pointer-active')
        pointerTarget = target
        halo.classList.toggle('pointer-visible', Boolean(target))
        if (!target) return
        const { clientX, clientY } = cursor
        halo.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
        if (target.matches('.service-preview-trigger')) return
        const { left, top, width, height } = target.getBoundingClientRect()
        target.style.setProperty('--pointer-x', `${((clientX - left) / width - .5) * 6}px`)
        target.style.setProperty('--pointer-y', `${((clientY - top) / height - .5) * 4}px`)
        target.classList.add('pointer-active')
      })
    }
    document.addEventListener('pointermove', movePointer, { passive: true })
    root.addEventListener('pointerleave', resetPointer)
    window.addEventListener('blur', resetPointer)
    window.addEventListener('scroll', resetPointer, { passive: true })
    finePointer.addEventListener('change', resetPointer)
    return () => {
      clear()
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', setup)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.style.removeProperty('--scroll-progress')
      resetPointer()
      document.removeEventListener('pointermove', movePointer)
      root.removeEventListener('pointerleave', resetPointer)
      window.removeEventListener('blur', resetPointer)
      window.removeEventListener('scroll', resetPointer)
      finePointer.removeEventListener('change', resetPointer)
      halo.remove()
    }
  }, [pageKey])
}
