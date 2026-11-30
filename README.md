# JLPT N5 Trainer

Django web app for JLPT N5 practice: vocabulary, kanji, grammar theory, reading, listening (browser Web Speech), timed mock sections, and localStorage progress.

## Run locally

```bash
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

If `python3 -m venv` fails on Debian/Ubuntu, install `python3-venv` (or use `pip install --user -r requirements.txt` without a venv).

Open http://127.0.0.1:8000/

## Content

Bundled JSON under `content/` (topics, questions, passages, mock sections). Original practice items modeled on public N5 section structure — not scraped past papers.

Regenerate from the historical seed script if needed (optional):

```bash
python3 scripts/generate-content.py   # writes TypeScript under src/data/ if present
# or keep editing content/*.json directly
```

## Credits

See in-app **About** for JLPT official structure links and syllabus notes.
