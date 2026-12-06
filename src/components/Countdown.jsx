import { useEffect, useState } from 'react'
import styles from './Countdown.module.css'

// TODO: update TARGET_DATE once the real youCode 2027 event date is confirmed
const TARGET_DATE = new Date('2027-03-06T09:00:00')

function getTimeLeft() {
  const diff = Math.max(0, TARGET_DATE.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={styles.countdown} role="timer" aria-live="off">
      <span>{plural(timeLeft.days, 'day')}</span>
      <span>{plural(timeLeft.hours, 'hour')}</span>
      <span>{plural(timeLeft.minutes, 'minute')}</span>
      <span>{plural(timeLeft.seconds, 'second')}</span>
    </div>
  )
}