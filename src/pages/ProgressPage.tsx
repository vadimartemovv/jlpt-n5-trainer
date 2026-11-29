import { Link } from 'react-router-dom'
import { topics } from '../data'
import { useProgressContext } from '../hooks/ProgressContext'
import { scoreFor } from '../hooks/useProgress'

export function ProgressPage() {
  const { progress, mockHistory, resetAll } = useProgressContext()
  const started = topics.filter((t) => (progress[t.id]?.answered ?? 0) > 0)

  const totals = started.reduce(
    (acc, t) => {
      const s = scoreFor(progress, t.id)
      acc.answered += s.answered
      acc.correct += s.correct
      return acc
    },
    { answered: 0, correct: 0 },
  )

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Progress</div>
            <h1>Local study record</h1>
            <p>Stored in this browser via localStorage — nothing is uploaded.</p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => resetAll()}>
            Reset progress
          </button>
        </div>

        <div className="stats-row">
          <div className="stat">
            <strong>{started.length}</strong>
            Topics started
          </div>
          <div className="stat">
            <strong>{totals.answered}</strong>
            Answers
          </div>
          <div className="stat">
            <strong>{totals.answered ? Math.round((totals.correct / totals.answered) * 100) : 0}%</strong>
            Accuracy
          </div>
        </div>

        <h2 style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>By topic</h2>
        {started.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>
            No practice yet. <Link to="/practice">Start practicing</Link>.
          </p>
        ) : (
          <div className="topic-grid" style={{ marginTop: '0.75rem' }}>
            {started.map((t) => {
              const s = scoreFor(progress, t.id)
              const pct = Math.round((s.correct / s.answered) * 100)
              return (
                <Link key={t.id} to={`/practice/${t.id}`} className="topic-link">
                  <div className="kind-pill">{t.kind}</div>
                  <h3>{t.title}</h3>
                  <p>
                    {pct}% · {s.correct}/{s.answered}
                    {s.lastScore != null ? ` · last session ${s.lastScore}%` : ''}
                  </p>
                  <div className="progress-bar" style={{ marginTop: '0.55rem' }}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        <h2 style={{ fontSize: '1.2rem', marginTop: '2rem' }}>Mock history</h2>
        {mockHistory.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No mock exams completed yet.</p>
        ) : (
          <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.75rem' }}>
            {mockHistory.map((m) => (
              <div key={m.at} className="panel">
                <strong>
                  {m.totalCorrect}/{m.totalQuestions} ({Math.round((m.totalCorrect / m.totalQuestions) * 100)}%)
                </strong>
                <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  {new Date(m.at).toLocaleString('en-GB', { timeZone: 'Europe/Moscow' })} Europe/Moscow
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
