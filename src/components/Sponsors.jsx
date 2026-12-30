import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import styles from './Sponsors.module.css'
import lid from '../assets/laptop-lid.webp'
import base from '../assets/laptop-base.webp'
import folder from '../assets/sponsor-folder.webp'
import windowFrame from '../assets/sponsor-window.webp'
import star1 from '../assets/star-1.svg'
import star2 from '../assets/star-2.svg'

// TODO: replace with the confirmed 2027 sponsors.
// Import each logo from ../assets and set it as `logo`; `url` is the sponsor's site.
const SPONSORS = [
  { name: 'Sponsor 1', logo: null, url: null },
  { name: 'Sponsor 2', logo: null, url: null },
  { name: 'Sponsor 3', logo: null, url: null },
  { name: 'Sponsor 4', logo: null, url: null },
  { name: 'Sponsor 5', logo: null, url: null },
  { name: 'Sponsor 6', logo: null, url: null },
  { name: 'Sponsor 7', logo: null, url: null },
  { name: 'Sponsor 8', logo: null, url: null },
]

// Opens the lid as the laptop scrolls into view. It never closes again,
// so the sponsors stay readable when the visitor scrolls back up.
function useLidOpening(ref) {
  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--open', 1)
      return
    }

    let open = 0
    let frame = 0

    function update() {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh - height * 0.55   // laptop top position where the lid starts to move
      const end = Math.min(start - 120, vh * 0.2)   // and where it is fully open
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)))
      if (progress > open) {
        open = progress
        el.style.setProperty('--open', open)
      }
      if (open === 1) stop()
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function stop() {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

export default function Sponsors() {
  const laptopRef = useRef(null)
  const [active, setActive] = useState(0)
  const sponsor = SPONSORS[active]
  useLidOpening(laptopRef)

  return (
    <section className={styles.sponsors} id="sponsors" aria-labelledby="sponsors-heading">
      <SectionHeading id="sponsors-heading" center>Our 2027 Sponsors</SectionHeading>

      <div className={styles.stage}>
        <div className={styles.panel} aria-hidden="true" />
        <img src={star2} className={styles.star2} alt="" aria-hidden="true" />
        <img src={star1} className={styles.star1} alt="" aria-hidden="true" />

        <div className={styles.laptop} ref={laptopRef}>
          <div className={styles.lid}>
            <img src={lid} className={styles.lidImg} alt="" aria-hidden="true" />

            <div className={styles.screen}>
              <div className={styles.window} aria-live="polite">
                <img src={windowFrame} className={styles.windowImg} alt="" aria-hidden="true" />
                {/* key restarts the pop-in animation for each sponsor */}
                <div key={active} className={styles.windowBody}>
                  {sponsor.logo ? (
                    <img src={sponsor.logo} className={styles.logo} alt={sponsor.name} />
                  ) : (
                    <span className={styles.sponsorName}>{sponsor.name}</span>
                  )}
                  {sponsor.url && (
                    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={styles.visit}>
                      Visit site
                    </a>
                  )}
                </div>
              </div>

              {SPONSORS.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  className={`${styles.folder} ${i === active ? styles.active : ''}`}
                  aria-label={`Show ${name}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <img src={folder} className={styles.folderImg} alt="" />
                  <span className={styles.folderName}>{name}</span>
                </button>
              ))}
            </div>
          </div>

          <img src={base} className={styles.base} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
