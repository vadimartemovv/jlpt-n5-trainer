import { createContext, useContext, type ReactNode } from 'react'
import { useProgress, type MockResult } from './useProgress'
import type { ProgressMap } from '../lib/types'

interface ProgressContextValue {
  progress: ProgressMap
  mockHistory: MockResult[]
  recordAnswer: (topicId: string, correct: boolean) => void
  recordSession: (topicId: string, correct: number, total: number) => void
  saveMock: (result: MockResult) => void
  resetAll: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const value = useProgress()
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgressContext() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgressContext requires ProgressProvider')
  return ctx
}
