import { Link } from 'react-router-dom'
import { contentStats } from '../data'

export function Home() {
  const stats = contentStats()

  return (
    <section className="hero">
      <div className="hero-orb" aria-hidden="true" />
      <div className="container hero-copy">
        <h1 className="hero-brand">
          JLPT N5 Trainer
          <span className="ja">日本語能力試験 Ｎ５</span>
        </h1>
        <p className="hero-support">
          Vocabulary, kanji, grammar, reading, and listening practice — built for focused N5 prep in the browser.
        </p>
        <div className="hero-cta">
          <Link className="btn btn-primary" to="/practice">
            Practice
          </Link>
          <Link className="btn btn-secondary" to="/theory">
            Theory
          </Link>
          <Link className="btn btn-warm" to="/mock">
            Mock exam
          </Link>
        </div>
        <p style={{ marginTop: '2rem', color: 'var(--muted)', fontSize: '0.88rem', animation: 'rise-in 1.1s ease 0.35s both' }}>
          {stats.topics} topics · {stats.questions} practice items · offline-friendly
        </p>
      </div>
    </section>
  )
}
