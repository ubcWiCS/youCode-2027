import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Recap from './components/Recap'
import ContactCard from './components/ContactCard'
import styles from './App.module.css'
import circuitsImg from './assets/circuits.svg'
import Faq from './components/Faq'
import Resources from './components/Resources'
import Sponsors from './components/Sponsors'
import Presenters from './components/Presenters'
import Team from './components/Team'


export default function App() {
  return (
    <div className={styles.page}>
      <div
        className={styles.circuits}
        style={{ backgroundImage: `url("${circuitsImg}")` }}
        aria-hidden="true"
      />
      {<Navbar />}
      <main>
        <div className={styles.purpleZone}>
          <Hero />
          <Recap />
          <Faq />
        </div>
        <Resources />
        <Sponsors />
        <Presenters />
        <Team />
        <ContactCard />
      </main>
      <footer className={styles.footer}>youCode © 2027 — coming soon</footer>
    </div>
  )
}