import { contentStats } from '../data'

export function About() {
  const stats = contentStats()

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="eyebrow">About & credits</div>
        <h1>JLPT N5 Trainer</h1>
        <p>
          A free, offline-friendly browser trainer for JLPT N5. Content is original practice material inspired by the
          public exam structure and commonly taught beginner syllabus topics — not a dump of copyrighted past papers.
        </p>

        <h2 style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>Exam structure (official)</h2>
        <ul style={{ color: 'var(--muted)', paddingLeft: '1.2rem' }}>
          <li>Language Knowledge (Vocabulary) — 20 minutes</li>
          <li>Language Knowledge (Grammar) · Reading — 40 minutes</li>
          <li>Listening — 30 minutes</li>
        </ul>
        <p style={{ color: 'var(--muted)' }}>
          Source:{' '}
          <a href="https://www.jlpt.jp/e/guideline/testsections.html" style={{ color: 'var(--accent)' }} target="_blank" rel="noreferrer">
            JLPT official test sections
          </a>
          . Scoring overview:{' '}
          <a href="https://www.jlpt.jp/e/guideline/results.html" style={{ color: 'var(--accent)' }} target="_blank" rel="noreferrer">
            JLPT results guide
          </a>
          .
        </p>

        <h2 style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>Syllabus notes</h2>
        <p style={{ color: 'var(--muted)' }}>
          The Japan Foundation does not publish an official N5 vocabulary/kanji/grammar list. Topic coverage here
          follows widely used community study ranges (e.g. beginner lists popularized via tanos.co.uk / Jisho-style N5
          tags) and standard textbook grammar for absolute beginners. Treat level tags as study approximations.
        </p>

        <h2 style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>This build</h2>
        <div className="stats-row">
          <div className="stat">
            <strong>{stats.topics}</strong>
            Topics
          </div>
          <div className="stat">
            <strong>{stats.questions}</strong>
            Items
          </div>
          <div className="stat">
            <strong>{stats.passages}</strong>
            Passages
          </div>
          <div className="stat">
            <strong>{stats.topicsByKind.grammar ?? 0}</strong>
            Grammar
          </div>
        </div>
        <p style={{ color: 'var(--muted)' }}>
          Listening uses the browser Web Speech API (Japanese voices when installed). No paid APIs. Progress stays in
          localStorage.
        </p>
      </div>
    </section>
  )
}
