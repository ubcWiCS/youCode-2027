import { useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import styles from './Resources.module.css'
import windowStack from '../assets/resource-window.svg'

// TODO: replace with the real resources (slides, recordings, repos...).
// Example link: { label: 'Slides', href: 'https://...' }
const RESOURCES = Array.from({ length: 6 }, (_, i) => ({
  title: `Resource ${i + 1}`,
  description: 'Details coming soon.',
  links: [],
}))

export default function Resources() {
  const [openIndex, setOpenIndex] = useState(null)
  const buttonsRef = useRef([])
  const open = openIndex === null ? null : RESOURCES[openIndex]

  function close() {
    buttonsRef.current[openIndex]?.focus()   // send keyboard users back to where they were
    setOpenIndex(null)
  }

  return (
    <section className={styles.resources} id="resources" aria-labelledby="resources-heading">
      <div className={styles.intro}>
        <SectionHeading id="resources-heading">Hacker Resources</SectionHeading>
        <p className={styles.subtitle}>
          Missed a workshop or need a refresher? We’ve got you covered with these hacker
          resources – refer to them anytime!
        </p>
      </div>

      <ul className={styles.row}>
        {RESOURCES.map(({ title }, i) => (
          <li key={title} className={styles.item}>
            <button
              type="button"
              ref={(el) => { buttonsRef.current[i] = el }}
              className={`${styles.stack} ${i === openIndex ? styles.active : ''}`}
              aria-expanded={i === openIndex}
              aria-controls="resource-details"
              onClick={() => setOpenIndex(i === openIndex ? null : i)}
            >
              <img src={windowStack} className={styles.stackImg} alt="" />
              <span className={styles.stackTitle}>{title}</span>
            </button>
          </li>
        ))}
      </ul>

      <div id="resource-details" className={styles.details} aria-live="polite">
        {open && (
          <div key={openIndex} className={styles.window}>
            <div className={styles.titleBar}>
              <h3 className={styles.windowTitle}>{open.title}</h3>
              <button type="button" className={styles.close} onClick={close} aria-label={`Close ${open.title}`}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="4" />
                </svg>
              </button>
            </div>
            <div className={styles.windowBody}>
              <p>{open.description}</p>
              {open.links.length > 0 && (
                <ul className={styles.links}>
                  {open.links.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
