import WaveBackground from './WaveBackground'
import Countdown from './Countdown'
import styles from './Hero.module.css'
import countdownShell from '../assets/countdown-shell.svg'
import seashell from '../assets/seashell.svg'
import starfish from '../assets/starfish.svg'
import youScript from '../assets/you-script.svg'
import youCodeLogo from '../assets/youCode.svg'
import embracing from '../assets/embracing-the-power-of.svg'
import year2027 from '../assets/year-2027.svg'
import presentedBy from '../assets/presented-by.svg'
import description from '../assets/description.svg'
import registerButton from '../assets/register-button.svg'
import registerButtonHover from '../assets/register-button-hover.svg'

const DESCRIPTION_TEXT =
  'youCode is a 24-hour hackathon dedicated to fostering gender inclusivity and breaking traditional norms in tech to innovate, empower each other, and build meaningful networks.'

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <img src="/images/group-r-5.svg" className={styles.circuits} alt="" aria-hidden="true" />
      <WaveBackground />

      <div className={styles.top}>
        <div className={styles.shellWrap}>
          <img src={starfish} className={styles.starfish} alt="" aria-hidden="true" />
          <img src={seashell} className={styles.seashell} alt="" aria-hidden="true" />
          <img src={countdownShell} className={styles.shell} alt="" aria-hidden="true" />
          <div className={styles.countdownSlot}>
            <Countdown />
          </div>
        </div>

        <div className={styles.titleBlock}>
          <img src={presentedBy} className={styles.presenter} alt="UBC WiCS x WiDS@UBC" />
          <img src={youCodeLogo} className={styles.wordmarkImg} alt="youCode" />
          <img src={year2027} className={styles.year} alt="2027" />

          {/* TODO: replace "#" with the real registration link */}
          <a href="#" className={styles.register} aria-label="Register">
            <img src={registerButton} className={styles.registerDefault} alt="" aria-hidden="true" />
            <img src={registerButtonHover} className={styles.registerHover} alt="" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles.about}>
        <h2 className={styles.heading}>
          <img src={embracing} className={styles.headingImg} alt="Embracing the Power of" />
        </h2>
        <div className={styles.aboutRow}>
          <img src={youScript} className={styles.youScript} alt="you" />
          <img src={description} className={styles.description} alt={DESCRIPTION_TEXT} />
        </div>
      </div>
    </section>
  )
}