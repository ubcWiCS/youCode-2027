import { useState } from 'react'
import styles from './Recap.module.css'
import recapHeading from '../assets/recap.svg'
import camera from '../assets/camera.webp'
import flashdrive from '../assets/flashdrive.svg'
import star1 from '../assets/star-1.svg'
import star2 from '../assets/star-2.svg'
import defaultPhoto from '../assets/default-photo.webp'

// TODO: swap each photo for the real one once Maryum adds them to the Google Drive.
// left / top / width are % of the card cluster; tilt is the resting rotation in degrees.
const STATS = [
  { value: '275+', label: 'Participants', photo: defaultPhoto, left: 0, top: 0, width: 35, tilt: -8 },
  { value: '35', label: 'Projects', photo: defaultPhoto, left: 44, top: 9, width: 33, tilt: 8 },
  { value: '20+', label: 'Degree Programs Represented', photo: defaultPhoto, left: 17, top: 57, width: 34, tilt: -8 },
  { value: '22', label: 'Mentors', photo: defaultPhoto, left: 66, top: 57, width: 34, tilt: 8 },
]

export default function Recap() {
  const [active, setActive] = useState(0)

  return (
    <section className={styles.recap} id="recap" aria-labelledby="recap-heading">
      <div className={styles.inner}>
        <h2 id="recap-heading" className={styles.heading}>
          <img src={recapHeading} className={styles.headingImg} alt="Last year we had..." />
        </h2>

        <ul className={styles.cards}>
          {STATS.map((stat, i) => (
            <li
              key={stat.label}
              className={styles.cardItem}
              style={{
                '--left': `${stat.left}%`,
                '--top': `${stat.top}%`,
                '--width': `${stat.width}%`,
                '--tilt': `${stat.tilt}deg`,
              }}
            >
              <button
                type="button"
                className={`${styles.card} ${i === active ? styles.active : ''}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <img src={flashdrive} className={styles.cardImg} alt="" aria-hidden="true" />
                <span className={styles.cardText}>
                  <span className={styles.value}>{stat.value}</span>
                  <span className={styles.label}>{stat.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.cameraWrap}>
          <img src={star2} className={styles.star2} alt="" aria-hidden="true" />
          <img src={star1} className={styles.star1} alt="" aria-hidden="true" />
          {/* key={active} remounts the img on change, which replays the fade-in animation */}
          <img
            key={active}
            src={STATS[active].photo}
            className={styles.photo}
            alt={`Photo from last year's youCode: ${STATS[active].label}`}
          />
          <img src={camera} className={styles.camera} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}