import { useEffect, useRef, useState } from 'react'
import { Arrow } from './UI'
import EngineeringOverlay from './EngineeringOverlay'

const scenes = [
  {
    id: 'design',
    name: 'Engineering design',
    title: 'Engineering built around your project.',
    description: 'Drawing packages, coordinated models and technical documentation for energy and building projects.',
    link: '#project-enquiry',
    action: 'Send a project brief',
    start: 0,
    stop: 0,
  },
  {
    id: 'coordination',
    name: 'BIM & VDC',
    title: 'See how the building fits together.',
    description: 'Coordinate architectural, structural and MEP systems before work begins on site.',
    link: '/services/bim-vdc/',
    action: 'Explore BIM & VDC',
    start: .16,
    stop: .35,
  },
  {
    id: 'systems',
    name: 'Building systems',
    title: 'Make space for every system.',
    description: 'Plan routes and coordinate mechanical, electrical and plumbing services in complex buildings.',
    link: '/services/mep-design/',
    action: 'Explore MEP design',
    start: .49,
    stop: .70,
  },
  {
    id: 'solar',
    name: 'Solar PV design',
    title: 'Take solar from layout to permit.',
    description: 'Array layouts, single-line diagrams and permit drawing packages for installers and EPC teams.',
    link: '#home-work',
    action: 'Explore sample work',
    start: .75,
    stop: 1,
  },
]

const constructionEnd = .52
const clamp = value => Math.max(0, Math.min(1, value))

function renderTimeline(stage, progress) {
  const phase = (start, end) => clamp((progress - start) / (end - start))
  const ease = value => value * value * (3 - 2 * value)
  const roof = ease(phase(.72, .87))
  const properties = {
    '--facade': ease(phase(.73, .84)),
    '--systems': ease(phase(.49, .56)) * (1 - ease(phase(.73, .81))),
    '--riser': 1 - ease(phase(.51, .60)),
    '--branches': 1 - ease(phase(.57, .68)),
    '--terminals': ease(phase(.65, .71)),
    '--roof': roof,
    '--modules': phase(.82, .96),
    '--circuit': ease(phase(.93, 1)),
  }
  for (const [property, value] of Object.entries(properties)) {
    stage.style.setProperty(property, value.toFixed(4))
  }
}

export default function HomeHero() {
  const story = useRef(null)
  const stage = useRef(null)
  const footage = useRef(null)
  const [staticChapter, setStaticChapter] = useState(0)
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => {
      setStaticChapter(0)
      setReduced(preference.matches)
    }
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    const scene = stage.current
    const video = footage.current
    let frame = 0
    let lastProgress = -1
    let chapter = -1
    let targetTime = 0

    function seek() {
      if (video.readyState < 1 || video.seeking) return
      const time = Math.min(targetTime, Math.max(0, video.duration - .045))
      if (Math.abs(video.currentTime - time) >= 1 / 60) video.currentTime = time
    }

    function render() {
      frame = 0
      const distance = story.current.offsetHeight - scene.offsetHeight
      const progress = reduced || distance <= 0 ? scenes[staticChapter].stop :
        clamp((scene.getBoundingClientRect().top - story.current.getBoundingClientRect().top) / distance)
      if (progress === lastProgress) return
      lastProgress = progress
      const index = scenes.findLastIndex(item => progress >= item.start)
      if (index !== chapter) {
        chapter = index
        setActive(index)
      }
      renderTimeline(scene, progress)
      targetTime = clamp(progress / constructionEnd) * 6.20
      seek()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(scene)
    if (!reduced) window.addEventListener('scroll', schedule, { passive: true })
    video.addEventListener('loadeddata', seek)
    video.addEventListener('seeked', seek)
    render()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      video.removeEventListener('loadeddata', seek)
      video.removeEventListener('seeked', seek)
    }
  }, [reduced, staticChapter])

  function selectScene(index) {
    const { stop } = scenes[index]
    if (reduced) {
      setStaticChapter(index)
      return
    }
    const stickyTop = parseFloat(getComputedStyle(stage.current).top) || 0
    const distance = story.current.offsetHeight - stage.current.offsetHeight
    window.scrollTo({
      top: window.scrollY + story.current.getBoundingClientRect().top - stickyTop + distance * stop,
      behavior: 'smooth',
    })
  }

  const scene = scenes[active]
  return <section className="engineering-story" id="home" ref={story} aria-labelledby="home-title">
    <div className="engineering-stage" ref={stage} data-scene={scene.id}>
      <div className="engineering-art" aria-hidden="true">
        <video ref={footage} className="engineering-footage" muted playsInline preload="auto"
          poster="/images/construction-scroll.webp" src="/videos/construction-scroll.mp4"/>
        <EngineeringOverlay/>
      </div>
      <div className="engineering-overlay">
        <div className="engineering-panel">
          {active === 0 && <p className="engineering-kicker">Engineering design from Bengaluru</p>}
          <h1 id="home-title" className={active === 0 ? 'engineering-title' : 'sr-only'}>{scenes[0].title}</h1>
          {active !== 0 && <div key={scene.id} className="engineering-chapter">
            <p className="engineering-kicker">{scene.name}</p>
            <h2>{scene.title}</h2>
          </div>}
          <p key={scene.description} className="engineering-description">{scene.description}</p>
          <a key={scene.link} className="engineering-action" href={scene.link}>{scene.action}<Arrow/></a>
        </div>
      </div>
      <div className="engineering-controls" role="group" aria-label="Engineering showcase">
        {scenes.map((item, index) =>
          <button type="button" key={item.id} onClick={() => selectScene(index)} aria-pressed={active === index}>{item.name}</button>,
        )}
      </div>
      <a className="engineering-skip" href="#expertise" aria-label="Skip showcase to engineering services">↓</a>
    </div>
  </section>
}
