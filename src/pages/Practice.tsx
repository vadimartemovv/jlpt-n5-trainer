import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getQuestionsForTopic, topics } from '../data'
import { useProgressContext } from '../hooks/ProgressContext'
import { scoreFor } from '../hooks/useProgress'
import type { TopicKind } from '../lib/types'

const kinds: { id: TopicKind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'vocab', label: 'Vocab' },
  { id: 'kanji', label: 'Kanji' },
  { id: 'grammar', label: 'Grammar' },
  { id: 'reading', label: 'Reading' },
  { id: 'listening', label: 'Listening' },
]

export function Practice() {
  const [kind, setKind] = useState<TopicKind | 'all'>('all')
  const { progress } = useProgressContext()
  const list = useMemo(
    () => (kind === 'all' ? topics : topics.filter((t) => t.kind === kind)),
    [kind],
  )

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Practice</div>
            <h1>Practice by topic</h1>
            <p>Multiple-choice and typed answers with instant feedback. Progress is saved in this browser.</p>
          </div>
        </div>

        <div className="filter-row">
          {kinds.map((k) => (
            <button
              key={k.id}
              type="button"
              className={`chip ${kind === k.id ? 'active' : ''}`}
              onClick={() => setKind(k.id)}
            >
              {k.label}
            </button>
          ))}
        </div>

        <div className="topic-grid">
          {list.map((t) => {
            const count = getQuestionsForTopic(t.id).length
            const s = scoreFor(progress, t.id)
            const pct = s.answered ? Math.round((s.correct / s.answered) * 100) : 0
            return (
              <Link key={t.id} to={`/practice/${t.id}`} className="topic-link">
                <div className="kind-pill">{t.kind}</div>
                <h3>{t.title}</h3>
                <div className="ja">{t.titleJa}</div>
                <p>
                  {count} items
                  {s.answered ? ` · ${pct}% correct (${s.answered} answered)` : ' · not started'}
                </p>
                {s.answered ? (
                  <div className="progress-bar" style={{ marginTop: '0.65rem' }}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                ) : null}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
