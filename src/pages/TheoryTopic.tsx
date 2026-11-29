import { Link, useParams } from 'react-router-dom'
import { getQuestionsForTopic, getTopic, passages } from '../data'

export function TheoryTopic() {
  const { topicId = '' } = useParams()
  const topic = getTopic(topicId)
  const qCount = getQuestionsForTopic(topicId).length
  const relatedPassages = passages.filter((p) => p.topicId === topicId)

  if (!topic) {
    return (
      <section className="section">
        <div className="container">
          <h1>Topic not found</h1>
          <Link to="/theory" className="btn btn-secondary">
            Back to theory
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="eyebrow">{topic.kind}</div>
        <h1>{topic.title}</h1>
        <p style={{ color: 'var(--accent)', fontSize: '1.15rem' }}>{topic.titleJa}</p>
        <p style={{ color: 'var(--muted)' }}>{topic.summary}</p>

        <div className="panel" style={{ margin: '1.25rem 0' }}>
          {topic.explainer.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {topic.examples.length > 0 ? (
          <>
            <h2 style={{ fontSize: '1.2rem' }}>Examples</h2>
            <ul className="example-list">
              {topic.examples.map((ex) => (
                <li key={ex.ja + ex.en} className="panel">
                  <div className="ja">{ex.ja}</div>
                  {ex.reading ? (
                    <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{ex.reading}</div>
                  ) : null}
                  <div className="en">{ex.en}</div>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {relatedPassages.length > 0 ? (
          <>
            <h2 style={{ fontSize: '1.2rem' }}>Sample passages</h2>
            {relatedPassages.map((p) => (
              <div key={p.id} className="panel" style={{ marginBottom: '0.75rem' }}>
                <strong>
                  {p.title} · {p.titleJa}
                </strong>
                <div className="passage" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                  {p.text}
                </div>
              </div>
            ))}
          </>
        ) : null}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
          <Link className="btn btn-primary" to={`/practice/${topic.id}`}>
            Practice this topic ({qCount})
          </Link>
          <Link className="btn btn-ghost" to="/theory">
            All topics
          </Link>
        </div>
      </div>
    </section>
  )
}
