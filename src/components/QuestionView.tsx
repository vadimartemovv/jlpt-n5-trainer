import { useEffect, useState } from 'react'
import type { Question } from '../lib/types'
import { answersMatch } from '../lib/normalize'
import { canSpeak, speakJapanese } from '../lib/speech'

interface Props {
  question: Question
  index: number
  total: number
  onResult: (correct: boolean) => void
  showPassage?: string
}

export function QuestionView({ question, index, total, onResult, showPassage }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [typed, setTyped] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [correct, setCorrect] = useState(false)

  useEffect(() => {
    setSelected(null)
    setTyped('')
    setRevealed(false)
    setCorrect(false)
    if (question.audioText) speakJapanese(question.audioText)
  }, [question.id, question.audioText])

  function submitMc(option: string) {
    if (revealed) return
    const ok = option === question.answer
    setSelected(option)
    setCorrect(ok)
    setRevealed(true)
    onResult(ok)
  }

  function submitTyped() {
    if (revealed) return
    const ok = answersMatch(typed, question.answer, question.accept)
    setCorrect(ok)
    setRevealed(true)
    onResult(ok)
  }

  return (
    <div className="question-shell panel">
      <div className="meta-row">
        <span>
          Question {index + 1} / {total}
        </span>
        <span className="kind-pill" style={{ margin: 0 }}>
          {question.kind}
        </span>
      </div>

      {showPassage ? <div className="passage">{showPassage}</div> : null}
      {question.promptJa && question.kind !== 'reading' ? <p className="prompt-ja">{question.promptJa}</p> : null}
      {question.kind === 'reading' && !showPassage && question.promptJa ? (
        <div className="passage">{question.promptJa}</div>
      ) : null}

      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{question.prompt}</h2>

      {question.audioText ? (
        <div style={{ marginBottom: '1rem' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => speakJapanese(question.audioText!)}
            disabled={!canSpeak()}
          >
            ▶ Play audio
          </button>
          {!canSpeak() ? (
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Speech synthesis unavailable — script shown after answer.
            </p>
          ) : null}
        </div>
      ) : null}

      {question.type === 'mc' && question.options ? (
        <div className="options">
          {question.options.map((opt) => {
            let cls = 'option'
            if (revealed) {
              if (opt === question.answer) cls += ' correct'
              else if (opt === selected) cls += ' wrong'
            }
            return (
              <button key={opt} type="button" className={cls} disabled={revealed} onClick={() => submitMc(opt)}>
                {opt}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="typed-row">
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitTyped()
            }}
            placeholder="Type your answer"
            disabled={revealed}
            aria-label="Answer"
          />
          <button type="button" className="btn btn-primary" onClick={submitTyped} disabled={revealed || !typed.trim()}>
            Check
          </button>
        </div>
      )}

      {revealed ? (
        <div className={`feedback ${correct ? 'ok' : 'bad'}`}>
          {correct ? 'Correct' : `Incorrect — answer: ${question.answer}`}
          {question.explanation ? <div style={{ color: 'var(--muted)', marginTop: '0.35rem' }}>{question.explanation}</div> : null}
        </div>
      ) : null}
    </div>
  )
}
