import styles from './SectionHeading.module.css'

// Gradient serif heading used by the Sponsors, Presenters and Team sections.
export default function SectionHeading({ id, eyebrow, children, center = false }) {
  return (
    <h2 id={id} className={`${styles.heading} ${center ? styles.center : ''}`}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow} </span>}
      <span className={styles.title}>{children}</span>
    </h2>
  )
}
