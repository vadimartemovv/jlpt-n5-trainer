import { useCallback, useEffect, useState } from 'react'
import type { ProgressMap, TopicProgress } from '../lib/types'

const KEY = 'jlpt-n5-trainer-progress-v1'
const MOCK_KEY = 'jlpt-n5-trainer-mock-v1'

function readProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    return JSON.parse(raw) as ProgressMap
  } catch {
    return {}
  }
}

function writeProgress(map: ProgressMap) {
  localStorage.setItem(KEY, JSON.stringify(map))
}

export interface MockResult {
  at: string
  sectionScores: { id: string; title: string; correct: number; total: number }[]
  totalCorrect: number
  totalQuestions: number
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>({})
  const [mockHistory, setMockHistory] = useState<MockResult[]>([])

  useEffect(() => {
    setProgress(readProgress())
    try {
      const raw = localStorage.getItem(MOCK_KEY)
      if (raw) setMockHistory(JSON.parse(raw) as MockResult[])
    } catch {
      /* ignore */
    }
  }, [])

  const recordAnswer = useCallback((topicId: string, correct: boolean) => {
    setProgress((prev) => {
      const cur: TopicProgress = prev[topicId] ?? { answered: 0, correct: 0 }
      const next: ProgressMap = {
        ...prev,
        [topicId]: {
          answered: cur.answered + 1,
          correct: cur.correct + (correct ? 1 : 0),
          lastScore: cur.lastScore,
          completedAt: new Date().toISOString(),
        },
      }
      writeProgress(next)
      return next
    })
  }, [])

  const recordSession = useCallback((topicId: string, correct: number, total: number) => {
    setProgress((prev) => {
      const cur: TopicProgress = prev[topicId] ?? { answered: 0, correct: 0 }
      const next: ProgressMap = {
        ...prev,
        [topicId]: {
          answered: cur.answered + total,
          correct: cur.correct + correct,
          lastScore: total ? Math.round((correct / total) * 100) : 0,
          completedAt: new Date().toISOString(),
        },
      }
      writeProgress(next)
      return next
    })
  }, [])

  const saveMock = useCallback((result: MockResult) => {
    setMockHistory((prev) => {
      const next = [result, ...prev].slice(0, 10)
      localStorage.setItem(MOCK_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    localStorage.removeItem(KEY)
    localStorage.removeItem(MOCK_KEY)
    setProgress({})
    setMockHistory([])
  }, [])

  return { progress, mockHistory, recordAnswer, recordSession, saveMock, resetAll }
}

export function scoreFor(progress: ProgressMap, topicId: string): TopicProgress {
  return progress[topicId] ?? { answered: 0, correct: 0 }
}
