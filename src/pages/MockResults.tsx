import { Link, useLocation } from 'react-router-dom'
import { useProgressContext } from '../hooks/ProgressContext'

interface ResultsState {
  sectionScores: { id: string; title: string; correct: number; total: number }[]
  totalCorrect: number
  totalQuestions: number
}

export function MockResults() {
  const location = useLocation()
  const state = location.state as ResultsState | null
  const { mockHistory } = useProgressContext()
  const latest = state ?? (mockHistory[0]
    ? {
        sectionScores: mockHistory[0].sectionScores,
        totalCorrect: mockHistory[0].totalCorrect,
        totalQuestions: mockHistory[0].totalQuestions,
      }
    : null)

  if (!latest) {
    return (
      <section className="section">
        <div className="container">
          <h1>No mock results yet</h1>
          <Link to="/mock" className="btn btn-primary">
            Start a mock
          </Link>
        </div>
      </section>
    )
  }

  const pct = Math.round((latest.totalCorrect / latest.totalQuestions) * 100)
  // N5 official uses scaled scores; here we show raw accuracy as a study signal.
  const passHint = pct >= 60 ? 'Solid study signal — keep polishing weak topics.' : 'Review theory for missed sections, then retry.'

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="eyebrow">Mock summary</div>
        <h1>Exam complete</h1>
        <div className="stats-row">
          <div className="stat">
            <strong>
              {latest.totalCorrect}/{latest.totalQuestions}
            </strong>
            Correct
          </div>
          <div className="stat">
            <strong>{pct}%</strong>
            Accuracy
          </div>
        </div>
        <p style={{ color: 'var(--muted)' }}>{passHint}</p>

        <div style={{ display: 'grid', gap: '0.65rem', margin: '1.25rem 0' }}>
          {latest.sectionScores.map((s) => (
            <div key={s.id} className="panel">
              <strong>{s.title}</strong>
              <div className="meta-row" style={{ margin: '0.4rem 0 0.5rem' }}>
                <span>
                  {s.correct}/{s.total}
                </span>
                <span>{s.total ? Math.round((s.correct / s.total) * 100) : 0}%</span>
              </div>
              <div className="progress-bar">
                <span style={{ width: `${s.total ? (s.correct / s.total) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link className="btn btn-warm" to="/mock/run">
            Retake mock
          </Link>
          <Link className="btn btn-secondary" to="/practice">
            Practice weak areas
          </Link>
          <Link className="btn btn-ghost" to="/">
            Home
          </Link>
        </div>
      </div>
    </section>
  )
}
