from __future__ import annotations

import json

from django.http import Http404, HttpRequest, HttpResponse, JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.http import require_GET, require_POST

from . import content


def home(request: HttpRequest) -> HttpResponse:
    return render(request, 'trainer/home.html', {'stats': content.content_stats()})


@require_GET
def theory(request: HttpRequest) -> HttpResponse:
    kind = request.GET.get('kind', 'all')
    if kind not in content.KINDS:
        kind = 'all'
    return render(
        request,
        'trainer/theory.html',
        {
            'kind': kind,
            'kinds': content.KINDS,
            'topics': content.get_topics_by_kind(kind),
        },
    )


@require_GET
def theory_topic(request: HttpRequest, topic_id: str) -> HttpResponse:
    topic = content.get_topic(topic_id)
    if not topic:
        raise Http404('Topic not found')
    qs = content.get_questions_for_topic(topic_id)
    related = [p for p in content.passages() if p['topicId'] == topic_id]
    return render(
        request,
        'trainer/theory_topic.html',
        {'topic': topic, 'question_count': len(qs), 'passages': related},
    )


@require_GET
def practice(request: HttpRequest) -> HttpResponse:
    kind = request.GET.get('kind', 'all')
    if kind not in content.KINDS:
        kind = 'all'
    topics = content.get_topics_by_kind(kind)
    enriched = [
        {**t, 'question_count': len(content.get_questions_for_topic(t['id']))}
        for t in topics
    ]
    return render(
        request,
        'trainer/practice.html',
        {'kind': kind, 'kinds': content.KINDS, 'topics': enriched},
    )


@require_GET
def practice_session(request: HttpRequest, topic_id: str) -> HttpResponse:
    topic = content.get_topic(topic_id)
    if not topic:
        raise Http404('Topic not found')
    session_qs = content.sample_topic_questions(topic_id, 12)
    if not session_qs:
        raise Http404('No questions for this topic')
    payload = []
    for q in session_qs:
        passage = content.passage_for_question(q['id'])
        item = dict(q)
        if passage:
            item['passageText'] = passage['text']
        payload.append(item)
    return render(
        request,
        'trainer/practice_session.html',
        {
            'topic': topic,
            'questions_payload': payload,
            'total': len(payload),
        },
    )


@require_POST
def check_answer(request: HttpRequest) -> JsonResponse:
    try:
        body = json.loads(request.body.decode('utf-8'))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({'ok': False, 'error': 'Invalid JSON'}, status=400)
    qid = body.get('questionId')
    user_answer = body.get('answer', '')
    q = content.get_question(qid) if qid else None
    if not q:
        return JsonResponse({'ok': False, 'error': 'Unknown question'}, status=404)
    if q.get('type') == 'mc':
        correct = user_answer == q['answer']
    else:
        correct = content.answers_match(user_answer, q['answer'], q.get('accept'))
    return JsonResponse(
        {
            'ok': True,
            'correct': correct,
            'answer': q['answer'],
            'explanation': q.get('explanation') or '',
        }
    )


@require_GET
def mock_intro(request: HttpRequest) -> HttpResponse:
    sections = []
    for s in content.mock_sections():
        sections.append({**s, 'minutes': round(s['durationSec'] / 60)})
    total_q = sum(len(s['questionIds']) for s in sections)
    total_min = round(sum(s['durationSec'] for s in sections) / 60)
    return render(
        request,
        'trainer/mock.html',
        {'sections': sections, 'total_q': total_q, 'total_min': total_min},
    )


@require_GET
def mock_run(request: HttpRequest) -> HttpResponse:
    sections_out = []
    for section in content.mock_sections():
        qs = []
        for qid in section['questionIds']:
            q = content.get_question(qid)
            if not q:
                continue
            item = dict(q)
            passage = content.passage_for_question(qid)
            if passage:
                item['passageText'] = passage['text']
            qs.append(item)
        sections_out.append({**section, 'questions': qs})
    return render(
        request,
        'trainer/mock_run.html',
        {'sections_payload': sections_out},
    )


@require_GET
def mock_results(request: HttpRequest) -> HttpResponse:
    return render(request, 'trainer/mock_results.html')


@require_GET
def progress(request: HttpRequest) -> HttpResponse:
    return render(request, 'trainer/progress.html', {'topics': content.topics()})


@require_GET
def about(request: HttpRequest) -> HttpResponse:
    return render(request, 'trainer/about.html', {'stats': content.content_stats()})


def favicon(request: HttpRequest) -> HttpResponse:
    return redirect('static/trainer/img/favicon.svg')
