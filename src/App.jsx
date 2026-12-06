import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Recap from './components/Recap'
import ContactCard from './components/ContactCard'
import styles from './App.module.css'
import circuitsImg from './assets/circuits.svg'

export default function App() {
  return (
    <div className={styles.page}>
      {<Navbar />}
      <main>
        <div className={styles.purpleZone}>
        <div
          className={styles.circuits}
          style={{ backgroundImage: `url("${circuitsImg}")` }}
          aria-hidden="true"
        />          
          <Hero />
          <Recap />
        </div>
        <ContactCard />
      </main>
      <footer className={styles.footer}>youCode © 2027 — coming soon</footer>
    </div>
  )
}