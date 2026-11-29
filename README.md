# JLPT N5 Trainer

Browser-based JLPT N5 practice app: vocabulary, kanji, grammar theory, reading, listening (Web Speech TTS), timed mock sections, and localStorage progress.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Content

Seeded TypeScript modules under `src/data/` (regenerate with `python3 scripts/generate-content.py`). Original practice items modeled on public N5 section structure — not scraped past papers.

## Credits

See in-app **About** for JLPT official structure links and syllabus notes.
