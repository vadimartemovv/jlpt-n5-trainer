export type TopicKind = 'vocab' | 'kanji' | 'grammar' | 'reading' | 'listening'

export interface Example {
  ja: string
  en: string
  reading?: string
}

export interface Topic {
  id: string
  kind: TopicKind
  title: string
  titleJa: string
  summary: string
  explainer: string[]
  examples: Example[]
}

export type QuestionType = 'mc' | 'type'

export interface Question {
  id: string
  topicId: string
  kind: TopicKind
  type: QuestionType
  prompt: string
  promptJa?: string
  /** For listening: text spoken via Web Speech API */
  audioText?: string
  options?: string[]
  answer: string
  /** Accepted typed answers (normalized) */
  accept?: string[]
  explanation?: string
}

export interface ReadingPassage {
  id: string
  topicId: string
  title: string
  titleJa: string
  text: string
  questions: Question[]
}

export interface MockSection {
  id: string
  title: string
  titleJa: string
  /** seconds */
  durationSec: number
  description: string
  questionIds: string[]
}

export interface TopicProgress {
  answered: number
  correct: number
  lastScore?: number
  completedAt?: string
}

export type ProgressMap = Record<string, TopicProgress>
