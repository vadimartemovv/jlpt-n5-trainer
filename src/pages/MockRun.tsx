import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QuestionView } from '../components/QuestionView'
import { getQuestion, mockSections, passages } from '../data'
import { useProgressContext } from '../hooks/ProgressContext'
import type { Question } from '../lib/types'

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function MockRun() {
  const navigate = useNavigate()
  const { saveMock } = useProgressContext()
  const [sectionIdx, setSectionIdx] = useState(0)
  const [qIdx, setQIdx] = useState(0)
  const [remaining, setRemaining] = useState(mockSections[0].durationSec)
  const [answeredHere, setAnsweredHere] = useState(false)
  const [sectionScores, setSectionScores] = useState<{ id: string; title: string; correct: number; total: number }[]>(
    [],
  )
  const correctRef = useRef(0)
  const scoresRef = useRef(sectionScores)
  scoresRef.current = sectionScores
  const finishing = useRef(false)

  const section = mockSections[sectionIdx]
  const questions: Question[] = useMemo(
    () => section.questionIds.map((id) => getQuestion(id)).filter(Boolean) as Question[],
    [section],
  )
  const q = questions[qIdx]

  useEffect(() => {
    setRemaining(section.durationSec)
    correctRef.current = 0
    setQIdx(0)
    setAnsweredHere(false)
    finishing.current = false
  }, [section.id, section.durationSec])

  function finishSection() {
    if (finishing.current) return
    finishing.current = true
    const score = {
      id: section.id,
      title: section.title,
      correct: correctRef.current,
      total: questions.length,
    }
    const nextScores = [...scoresRef.current, score]
    setSectionScores(nextScores)

    if (sectionIdx + 1 >= mockSections.length) {
      const totalCorrect = nextScores.reduce((n, s) => n + s.correct, 0)
      const totalQuestions = nextScores.reduce((n, s) => n + s.total, 0)
      saveMock({
        at: new Date().toISOString(),
        sectionScores: nextScores,
        totalCorrect,
        totalQuestions,
      })
      navigate('/mock/results', {
        replace: true,
        state: { sectionScores: nextScores, totalCorrect, totalQuestions },
      })
      return
    }
    setSectionIdx((i) => i + 1)
  }

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(id)
          finishSection()
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
    // finishSection closes over latest section via refs/state reset on section change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section.id, sectionIdx])

  function onResult(ok: boolean) {
    if (ok) correctRef.current += 1
    setAnsweredHere(true)
  }

  function next() {
    if (!answeredHere) return
    if (qIdx + 1 >= questions.length) {
      finishSection()
      return
    }
    setQIdx((i) => i + 1)
    setAnsweredHere(false)
  }

  if (!q) {
    return (
      <section className="section">
        <div className="container">
          <h1>Mock section unavailable</h1>
          <Link to="/mock" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </section>
    )
  }

  const passage = passages.find((p) => p.questionIds.includes(q.id))

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              Section {sectionIdx + 1} / {mockSections.length}
            </div>
            <h1 style={{ fontSize: '1.5rem' }}>{section.title}</h1>
            <p>{section.titleJa}</p>
          </div>
          <div className="timer" aria-live="polite">
            {formatTime(remaining)}
          </div>
        </div>

        <QuestionView
          key={`${section.id}-${q.id}`}
          question={q}
          index={qIdx}
          total={questions.length}
          onResult={onResult}
          showPassage={passage?.text}
        />

        <div
          style={{
            maxWidth: 720,
            margin: '1rem auto 0',
            display: 'flex',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <Link to="/mock" className="btn btn-ghost">
            Abort
          </Link>
          <button type="button" className="btn btn-primary" onClick={next} disabled={!answeredHere}>
            {qIdx + 1 >= questions.length
              ? sectionIdx + 1 >= mockSections.length
                ? 'Finish exam'
                : 'Next section'
              : 'Next'}
          </button>
        </div>
        <p style={{ maxWidth: 720, margin: '0.75rem auto 0', color: 'var(--muted)', fontSize: '0.85rem' }}>
          Answer for feedback, then continue. Timer moves to the next section at 0:00.
        </p>
      </div>
    </section>
  )
}
