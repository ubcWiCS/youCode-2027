import waves from '../assets/waves.png'
import wavesBack from '../assets/waves.svg'
import styles from './WaveBackground.module.css'

export default function WaveBackground() {
  return (
    <div className={styles.waveWrap} aria-hidden="true">
      <div className={styles.stack}>
        <img src={wavesBack} className={styles.wavesBack} alt="" />
        <img src={waves} className={styles.waves} alt="" />
      </div>
    </div>
  )
}