import { useState } from 'react'
import styles from './Faq.module.css'

// TODO: confirm the registration deadline, link and event format for 2027.
// These are last year's answers; the site says "24-hour hackathon" but the
// "How will this event be held?" answer says two days, so one of them is stale.
const FAQS = [
  {
    question: 'What is youCode?',
    answer:
      'youCode is more than a hackathon. It’s a student-run community built around inclusivity, collaboration, and growth. We bring together students of all experience levels to learn, build, and collaborate on meaningful projects, whether it’s your first time coding or your tenth hackathon!',
  },
  {
    question: 'Who can participate?',
    answer:
      'We welcome participants of any gender from all majors and faculties at UBC. You must present a valid UBC student ID to participate at youCode.',
  },
  {
    question: 'Do I need any coding experience?',
    answer:
      'youCode aims to provide an equal opportunity to beginner and advanced level students to engage with their technical abilities. Beginner and advanced streams are available for students with different experience levels.',
  },
  {
    question: 'How do I register?',
    answer: (
      <>
        Applications close March 15th.{' '}
        <a href="https://linktr.ee/youcode" target="_blank" rel="noopener noreferrer">
          Apply here
        </a>
      </>
    ),
  },
  {
    question: 'Do I have to register with a team?',
    answer:
      'All interested youCode participants must register individually. Teams are formed after confirmation.',
  },
  {
    question: 'How will this event be held?',
    answer:
      'This event is entirely in-person on the UBC Vancouver campus and spans two days. Participants will not be required to stay overnight.',
  },
]

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M7 10l5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-heading">
      <div className={styles.blob}>
        <div className={styles.bg} aria-hidden="true" />

        <div className={styles.content}>
          <h2 id="faq-heading" className={styles.heading}>FAQs</h2>

          <ul className={styles.list}>
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <li key={faq.question} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                  <h3 className={styles.questionHeading}>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      className={styles.question}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span>{faq.question}</span>
                      <Chevron />
                    </button>
                  </h3>

                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ''}`}
                  >
                    <div className={styles.answerClip}>
                      <div className={styles.divider} />
                      <div className={styles.answer}>{faq.answer}</div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}