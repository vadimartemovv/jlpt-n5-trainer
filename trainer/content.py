"""Load bundled N5 practice content from JSON modules."""
from __future__ import annotations

import json
import random
from functools import lru_cache
from pathlib import Path
from typing import Any

from django.conf import settings

KINDS = ('all', 'vocab', 'kanji', 'grammar', 'reading', 'listening')


def _content_dir() -> Path:
    return Path(settings.CONTENT_DIR)


@lru_cache(maxsize=1)
def _load() -> dict[str, list[dict[str, Any]]]:
    base = _content_dir()
    return {
        'topics': json.loads((base / 'topics.json').read_text(encoding='utf-8')),
        'questions': json.loads((base / 'questions.json').read_text(encoding='utf-8')),
        'passages': json.loads((base / 'passages.json').read_text(encoding='utf-8')),
        'mock_sections': json.loads((base / 'mockSections.json').read_text(encoding='utf-8')),
    }


def topics() -> list[dict[str, Any]]:
    return _load()['topics']


def questions() -> list[dict[str, Any]]:
    return _load()['questions']


def passages() -> list[dict[str, Any]]:
    return _load()['passages']


def mock_sections() -> list[dict[str, Any]]:
    return _load()['mock_sections']


def get_topic(topic_id: str) -> dict[str, Any] | None:
    return next((t for t in topics() if t['id'] == topic_id), None)


def get_topics_by_kind(kind: str) -> list[dict[str, Any]]:
    if kind == 'all':
        return topics()
    return [t for t in topics() if t['kind'] == kind]


def get_questions_for_topic(topic_id: str) -> list[dict[str, Any]]:
    return [q for q in questions() if q['topicId'] == topic_id]


def get_question(qid: str) -> dict[str, Any] | None:
    return next((q for q in questions() if q['id'] == qid), None)


def passage_for_question(qid: str) -> dict[str, Any] | None:
    return next((p for p in passages() if qid in p.get('questionIds', [])), None)


def content_stats() -> dict[str, Any]:
    by_kind: dict[str, int] = {}
    for t in topics():
        by_kind[t['kind']] = by_kind.get(t['kind'], 0) + 1
    q_by_kind: dict[str, int] = {}
    for q in questions():
        q_by_kind[q['kind']] = q_by_kind.get(q['kind'], 0) + 1
    return {
        'topics': len(topics()),
        'questions': len(questions()),
        'passages': len(passages()),
        'mock_sections': len(mock_sections()),
        'topics_by_kind': by_kind,
        'questions_by_kind': q_by_kind,
    }


def normalize_answer(value: str) -> str:
    cleaned = value.strip().lower()
    for ch in (' ', '\u3000', '。', '．', '.', '、', ',', '！', '!', '？', '?', 'ー'):
        cleaned = cleaned.replace(ch, '')
    return cleaned


def answers_match(user: str, answer: str, accept: list[str] | None = None) -> bool:
    n = normalize_answer(user)
    if not n:
        return False
    if n == normalize_answer(answer):
        return True
    return any(normalize_answer(a) == n for a in (accept or []))


def sample_topic_questions(topic_id: str, limit: int = 12) -> list[dict[str, Any]]:
    pool = list(get_questions_for_topic(topic_id))
    random.shuffle(pool)
    return pool[: min(limit, len(pool))]
