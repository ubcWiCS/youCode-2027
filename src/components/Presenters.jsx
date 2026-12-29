import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import styles from './Presenters.module.css'
import cameraImg from '../assets/polaroid-camera.webp'
import frameImg from '../assets/polaroid-frame.webp'
import defaultPhoto from '../assets/default-photo.webp'
import wicsLogo from '../assets/wics-logo.webp'
import widsLogo from '../assets/wids-logo.webp'

// Text shortened from the sponsorship package.
// TODO: swap both logos for the original SVGs (these are low resolution).
const CLUBS = [
  {
    name: 'UBC WiCS',
    logo: wicsLogo,
    theme: 'wics',
    text: 'Women in Computer Science is a student club building a strong community of women* in Computer Science at UBC, with opportunities to make lasting connections in tech.',
    links: [
      { label: '@ubcwics', href: 'https://www.instagram.com/ubcwics/' },
      { label: 'ubcwics.com', href: 'https://www.ubcwics.com' },
    ],
  },
  {
    name: 'WiDS@UBC',
    logo: widsLogo,
    theme: 'wids',
    text: 'Women in Data Science is a student-led initiative that empowers, inspires and connects women in data science. It is open to everyone, regardless of major, career goals or identity.',
    links: [
      { label: '@widsubc', href: 'https://www.instagram.com/widsubc/' },
      { label: 'ubcwids.com', href: 'https://www.ubcwids.com' },
    ],
  },
]

// TODO: add real photos. Each click on the camera prints the next one.
const PHOTOS = [{ src: defaultPhoto, alt: 'youCode unicorn by the sea' }]

// Two short bursts of noise, so there is no audio file to download.
function playShutter() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  const ctx = new AudioCtx()
  const length = Math.floor(ctx.sampleRate * 0.05)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4

  const gain = ctx.createGain()
  gain.gain.value = 0.25
  gain.connect(ctx.destination)
  let last
  for (const delay of [0, 0.09]) {
    last = ctx.createBufferSource()
    last.buffer = buffer
    last.connect(gain)
    last.start(ctx.currentTime + delay)
  }
  last.onended = () => ctx.close()
}

export default function Presenters() {
  const cameraRef = useRef(null)
  const [shots, setShots] = useState(0)   // 0 = nothing printed yet

  // first photo prints by itself (silently) when the camera scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShots((n) => n || 1)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(cameraRef.current)
    return () => observer.disconnect()
  }, [])

  function takePhoto() {
    playShutter()
    setShots((n) => n + 1)
  }

  const photo = PHOTOS[Math.max(0, shots - 1) % PHOTOS.length]

  return (
    <section className={styles.presenters} id="presenters" aria-labelledby="presenters-heading">
      <div className={styles.copy}>
        <SectionHeading id="presenters-heading" eyebrow="Brought to you by">WiCS x WiDS</SectionHeading>

        <div className={styles.cards}>
          {CLUBS.map((club) => (
            <article key={club.name} className={`${styles.card} ${styles[club.theme]}`}>
              <img src={club.logo} className={styles.logo} width="96" height="96" alt={`${club.name} logo`} />
              <div>
                <h3 className={styles.name}>{club.name}</h3>
                <p className={styles.text}>{club.text}</p>
                <div className={styles.links}>
                  {club.links.map(({ label, href }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.cameraWrap}>
        <button
          type="button"
          ref={cameraRef}
          className={styles.camera}
          onClick={takePhoto}
          aria-label="Take a photo"
        >
          <img src={cameraImg} className={styles.cameraImg} alt="" />
          {shots > 0 && <span key={shots} className={styles.flash} />}
        </button>

        {/* everything above this box's top edge (the camera slot) is hidden */}
        <div className={styles.slot}>
          {shots > 0 && (
            <div key={shots} className={styles.print}>
              <img src={photo.src} className={styles.photo} alt={photo.alt} />
              <img src={frameImg} className={styles.frame} alt="" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
