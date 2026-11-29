import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { QuestionView } from '../components/QuestionView'
import { getQuestionsForTopic, getTopic, passages } from '../data'
import { useProgressContext } from '../hooks/ProgressContext'

export function PracticeSession() {
  const { topicId = '' } = useParams()
  const navigate = useNavigate()
  const topic = getTopic(topicId)
  const all = useMemo(() => getQuestionsForTopic(topicId), [topicId])
  const [order] = useState(() => {
    const arr = [...all]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr.slice(0, Math.min(12, arr.length))
  })
  const [idx, setIdx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [done, setDone] = useState(false)
  const [finalScore, setFinalScore] = useState({ correct: 0, total: 0 })
  const tallies = useRef({ correct: 0, answered: 0 })
  const { recordAnswer, recordSession } = useProgressContext()

  if (!topic || order.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <h1>No questions for this topic</h1>
          <Link to="/practice" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </section>
    )
  }

  const q = order[idx]
  const passage = passages.find((p) => p.questionIds.includes(q.id))

  function onResult(ok: boolean) {
    recordAnswer(topicId, ok)
    tallies.current.answered += 1
    if (ok) tallies.current.correct += 1
    setAnswered(tallies.current.answered)
    setCorrectCount(tallies.current.correct)
  }

  function next() {
    if (idx + 1 >= order.length) {
      recordSession(topicId, tallies.current.correct, order.length)
      setFinalScore({ correct: tallies.current.correct, total: order.length })
      setDone(true)
      return
    }
    setIdx((i) => i + 1)
  }

  if (done) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="eyebrow">Session complete</div>
          <h1>{topic.title}</h1>
          <div className="stats-row">
            <div className="stat">
              <strong>
                {finalScore.correct}/{finalScore.total}
              </strong>
              Correct
            </div>
            <div className="stat">
              <strong>{Math.round((finalScore.correct / finalScore.total) * 100)}%</strong>
              Score
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => navigate(0)}>
              Practice again
            </button>
            <Link className="btn btn-secondary" to="/practice">
              All practice
            </Link>
            <Link className="btn btn-ghost" to={`/theory/${topicId}`}>
              Review theory
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">{topic.kind}</div>
            <h1>{topic.title}</h1>
            <p>
              {topic.titleJa} · score so far {correctCount}/{answered}
            </p>
          </div>
          <Link to="/practice" className="btn btn-ghost">
            Exit
          </Link>
        </div>

        <QuestionView
          key={q.id}
          question={q}
          index={idx}
          total={order.length}
          onResult={onResult}
          showPassage={passage?.text}
        />

        <div style={{ maxWidth: 720, margin: '1rem auto 0', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={next} disabled={answered < idx + 1}>
            {idx + 1 >= order.length ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </section>
  )
}
