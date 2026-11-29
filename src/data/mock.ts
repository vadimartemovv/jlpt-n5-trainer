import type { MockSection } from '../lib/types'

export const mockSections: MockSection[] = [
  {
    "id": "mock-vocab",
    "title": "Language Knowledge — Vocabulary",
    "titleJa": "言語知識（文字・語彙）",
    "durationSec": 720,
    "description": "Scaled N5 vocabulary section: kanji meaning/reading and word meaning (inspired by official item types).",
    "questionIds": [
      "q-kanji-numbers-0-meaning",
      "q-kanji-numbers-1-meaning",
      "q-kanji-numbers-2-meaning",
      "q-kanji-numbers-3-meaning",
      "q-kanji-numbers-4-meaning",
      "q-kanji-numbers-5-meaning",
      "q-vocab-vocab-greetings-0-mc",
      "q-vocab-vocab-greetings-1-mc",
      "q-vocab-vocab-greetings-2-mc",
      "q-vocab-vocab-greetings-3-mc",
      "q-vocab-vocab-greetings-4-mc",
      "q-vocab-vocab-greetings-5-mc",
      "q-vocab-vocab-greetings-6-mc",
      "q-vocab-vocab-greetings-7-mc",
      "q-vocab-vocab-greetings-8-mc",
      "q-vocab-vocab-greetings-9-mc",
      "q-vocab-vocab-greetings-10-mc",
      "q-vocab-vocab-greetings-11-mc"
    ]
  },
  {
    "id": "mock-grammar-reading",
    "title": "Language Knowledge — Grammar & Reading",
    "titleJa": "言語知識（文法）・読解",
    "durationSec": 1080,
    "description": "Scaled grammar selection plus short reading comprehension.",
    "questionIds": [
      "q-gr-desu-0",
      "q-gr-desu-1",
      "q-gr-masu-0",
      "q-gr-masu-1",
      "q-gr-wa-0",
      "q-gr-wa-1",
      "q-gr-ga-0",
      "q-gr-ga-1",
      "q-gr-wo-0",
      "q-gr-wo-1",
      "q-gr-ni-0",
      "q-gr-ni-1",
      "q-read-notice-library-0",
      "q-read-notice-library-1",
      "q-read-cafe-0",
      "q-read-cafe-1",
      "q-read-weekend-0",
      "q-read-weekend-1",
      "q-read-weather-0",
      "q-read-weather-1"
    ]
  },
  {
    "id": "mock-listening",
    "title": "Listening",
    "titleJa": "聴解",
    "durationSec": 600,
    "description": "Scaled listening via browser TTS (task/key-point style prompts).",
    "questionIds": [
      "q-listen-1",
      "q-listen-2",
      "q-listen-3",
      "q-listen-4",
      "q-listen-5",
      "q-listen-6",
      "q-listen-7",
      "q-listen-8",
      "q-listen-9",
      "q-listen-10"
    ]
  }
]
