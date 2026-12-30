import SectionHeading from './SectionHeading'
import styles from './Team.module.css'
import filmRoll from '../assets/film-roll.webp'
import filmFrame from '../assets/film-frame.webp'

// TODO: replace with the real team. Import each photo from ../assets and set it as `photo`.
const TEAM = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  name: 'Name',
  role: 'Role',
  photo: null,
}))

export default function Team() {
  return (
    <section className={styles.team} id="team" aria-labelledby="team-heading">
      <div className={styles.headingWrap}>
        <SectionHeading id="team-heading">Meet the Team</SectionHeading>
      </div>

      <div className={styles.reel}>
        <img src={filmRoll} className={styles.roll} alt="" aria-hidden="true" />
        {/* tabIndex lets keyboard users scroll the strip with the arrow keys */}
        <div className={styles.scroller} tabIndex={0} role="region" aria-label="Team photos">
          <ul className={styles.strip}>
            {TEAM.map((person) => (
              <li key={person.id} className={styles.person}>
                <div className={styles.frame}>
                  {person.photo && <img src={person.photo} className={styles.photo} alt={person.name} />}
                  <img src={filmFrame} className={styles.frameImg} alt="" aria-hidden="true" />
                </div>
                <p className={styles.name}>{person.name}</p>
                <p className={styles.role}>{person.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
