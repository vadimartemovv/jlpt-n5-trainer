let preferredVoice: SpeechSynthesisVoice | null = null

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const voices = window.speechSynthesis.getVoices()
  preferredVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ??
    voices.find((v) => /japan/i.test(v.name)) ??
    null
  return preferredVoice
}

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakJapanese(text: string): void {
  if (!canSpeak()) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  const voice = preferredVoice ?? pickVoice()
  if (voice) utter.voice = voice
  utter.lang = 'ja-JP'
  utter.rate = 0.9
  window.speechSynthesis.speak(utter)
}

export function preloadVoices(): void {
  if (!canSpeak()) return
  pickVoice()
  window.speechSynthesis.onvoiceschanged = () => {
    pickVoice()
  }
}
