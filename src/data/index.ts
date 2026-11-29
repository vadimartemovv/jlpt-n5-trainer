import { topics } from './topics'
import { questions } from './questions'
import { passages } from './passages'
import { mockSections } from './mock'
import type { Topic, TopicKind, Question } from '../lib/types'

export { topics, questions, passages, mockSections }

export function getTopic(id: string): Topic | undefined {
  return topics.find((t) => t.id === id)
}

export function getTopicsByKind(kind: TopicKind): Topic[] {
  return topics.filter((t) => t.kind === kind)
}

export function getQuestionsForTopic(topicId: string): Question[] {
  return questions.filter((q) => q.topicId === topicId)
}

export function getQuestion(id: string): Question | undefined {
  return questions.find((q) => q.id === id)
}

export function contentStats() {
  const byKind: Record<string, number> = {}
  for (const t of topics) byKind[t.kind] = (byKind[t.kind] ?? 0) + 1
  const qByKind: Record<string, number> = {}
  for (const q of questions) qByKind[q.kind] = (qByKind[q.kind] ?? 0) + 1
  return {
    topics: topics.length,
    questions: questions.length,
    passages: passages.length,
    mockSections: mockSections.length,
    topicsByKind: byKind,
    questionsByKind: qByKind,
    vocabWords: topics.filter((t) => t.kind === 'vocab').length,
  }
}
