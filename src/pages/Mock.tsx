import { Link } from 'react-router-dom'
import { mockSections } from '../data'

export function Mock() {
  const totalQ = mockSections.reduce((n, s) => n + s.questionIds.length, 0)
  const totalMin = Math.round(mockSections.reduce((n, s) => n + s.durationSec, 0) / 60)

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="eyebrow">Mock exam</div>
        <h1>Timed N5-style sections</h1>
        <p style={{ color: 'var(--muted)' }}>
          Mirrors the official three-block N5 structure (Vocabulary → Grammar & Reading → Listening). Times and
          question counts are intentionally scaled down (~40 minutes total vs official ~90) for local practice.
          Questions are original, modeled on public item types — not pasted from copyrighted past papers.
        </p>

        <div className="stats-row">
          <div className="stat">
            <strong>{mockSections.length}</strong>
            Sections
          </div>
          <div className="stat">
            <strong>{totalQ}</strong>
            Questions
          </div>
          <div className="stat">
            <strong>~{totalMin}m</strong>
            Timed total
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {mockSections.map((s, i) => (
            <div key={s.id} className="panel">
              <div className="kind-pill">Section {i + 1}</div>
              <h2 style={{ fontSize: '1.15rem' }}>
                {s.title} <span style={{ color: 'var(--accent)', fontWeight: 500 }}>{s.titleJa}</span>
              </h2>
              <p style={{ color: 'var(--muted)', marginBottom: '0.35rem' }}>{s.description}</p>
              <div className="meta-row" style={{ margin: 0 }}>
                <span>{s.questionIds.length} questions</span>
                <span>{Math.round(s.durationSec / 60)} minutes</span>
              </div>
            </div>
          ))}
        </div>

        <Link className="btn btn-warm" to="/mock/run">
          Start mock exam
        </Link>
      </div>
    </section>
  )
}
