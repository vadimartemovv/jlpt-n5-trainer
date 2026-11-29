export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[。．.、,！!？?]/g, '')
    .replace(/ー/g, '')
}

export function answersMatch(user: string, answer: string, accept?: string[]): boolean {
  const n = normalizeAnswer(user)
  if (!n) return false
  if (n === normalizeAnswer(answer)) return true
  return (accept ?? []).some((a) => normalizeAnswer(a) === n)
}
