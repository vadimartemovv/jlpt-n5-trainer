import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { topics } from '../data'
import type { TopicKind } from '../lib/types'

const kinds: { id: TopicKind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'vocab', label: 'Vocab' },
  { id: 'kanji', label: 'Kanji' },
  { id: 'grammar', label: 'Grammar' },
  { id: 'reading', label: 'Reading' },
  { id: 'listening', label: 'Listening' },
]

export function Theory() {
  const [kind, setKind] = useState<TopicKind | 'all'>('all')
  const list = useMemo(
    () => (kind === 'all' ? topics : topics.filter((t) => t.kind === kind)),
    [kind],
  )

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Theory</div>
            <h1>Topic browser</h1>
            <p>Short explainers with Japanese examples, then jump straight into practice for that topic.</p>
          </div>
        </div>

        <div className="filter-row" role="tablist" aria-label="Topic kind">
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
          {list.map((t) => (
            <Link key={t.id} to={`/theory/${t.id}`} className="topic-link">
              <div className="kind-pill">{t.kind}</div>
              <h3>{t.title}</h3>
              <div className="ja">{t.titleJa}</div>
              <p>{t.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
