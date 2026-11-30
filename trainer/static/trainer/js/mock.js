(function () {
  function csrfToken() {
    const m = document.cookie.match(/csrftoken=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  const root = document.getElementById('mock-root');
  if (!root) return;
  const sections = JSON.parse(document.getElementById('mock-sections-data').textContent);
  const checkUrl = root.dataset.checkUrl;
  const resultsUrl = root.dataset.resultsUrl;
  const abortUrl = root.dataset.abortUrl;

  let sectionIdx = 0;
  let qIdx = 0;
  let remaining = sections[0].durationSec;
  let answeredHere = false;
  let finishing = false;
  let correctInSection = 0;
  const sectionScores = [];
  let timerId = null;

  async function check(answer, q) {
    const res = await fetch(checkUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrfToken() },
      body: JSON.stringify({ questionId: q.id, answer }),
    });
    return res.json();
  }

  function finishSection() {
    if (finishing) return;
    finishing = true;
    if (timerId) clearInterval(timerId);
    const section = sections[sectionIdx];
    sectionScores.push({
      id: section.id,
      title: section.title,
      correct: correctInSection,
      total: section.questions.length,
    });
    if (sectionIdx + 1 >= sections.length) {
      const totalCorrect = sectionScores.reduce((n, s) => n + s.correct, 0);
      const totalQuestions = sectionScores.reduce((n, s) => n + s.total, 0);
      const result = {
        at: new Date().toISOString(),
        sectionScores,
        totalCorrect,
        totalQuestions,
      };
      window.JLPTProgress.saveMock(result);
      location.href = resultsUrl + '?data=' + encodeURIComponent(JSON.stringify(result));
      return;
    }
    sectionIdx += 1;
    qIdx = 0;
    correctInSection = 0;
    answeredHere = false;
    finishing = false;
    remaining = sections[sectionIdx].durationSec;
    startTimer();
    render();
  }

  function startTimer() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      remaining -= 1;
      const el = document.getElementById('mock-timer');
      if (el) el.textContent = formatTime(Math.max(0, remaining));
      if (remaining <= 0) finishSection();
    }, 1000);
  }

  function render() {
    const section = sections[sectionIdx];
    const q = section.questions[qIdx];
    if (!q) {
      finishSection();
      return;
    }
    answeredHere = false;
    if (q.audioText) window.JLPTSpeech.speakJapanese(q.audioText);

    let html = '<div class="section-head"><div>' +
      '<div class="eyebrow">Section ' + (sectionIdx + 1) + ' / ' + sections.length + '</div>' +
      '<h1 style="font-size:1.5rem;">' + escapeHtml(section.title) + '</h1>' +
      '<p>' + escapeHtml(section.titleJa) + '</p></div>' +
      '<div class="timer" id="mock-timer">' + formatTime(remaining) + '</div></div>';

    html += '<div class="question-shell panel">';
    html += '<div class="meta-row"><span>Question ' + (qIdx + 1) + ' / ' + section.questions.length +
      '</span><span class="kind-pill" style="margin:0;">' + q.kind + '</span></div>';
    if (q.passageText) html += '<div class="passage">' + escapeHtml(q.passageText) + '</div>';
    else if (q.promptJa && q.kind !== 'reading') html += '<p class="prompt-ja">' + escapeHtml(q.promptJa) + '</p>';
    else if (q.promptJa) html += '<div class="passage">' + escapeHtml(q.promptJa) + '</div>';
    html += '<h2 style="font-size:1.2rem;margin-bottom:1rem;">' + escapeHtml(q.prompt) + '</h2>';
    if (q.audioText) {
      html += '<div style="margin-bottom:1rem;"><button type="button" class="btn btn-ghost" id="play-audio">▶ Play audio</button></div>';
    }
    if (q.type === 'mc' && q.options) {
      html += '<div class="options">';
      q.options.forEach((opt) => {
        html += '<button type="button" class="option" data-opt="' + escapeHtml(opt) + '">' + escapeHtml(opt) + '</button>';
      });
      html += '</div>';
    } else {
      html += '<div class="typed-row"><input id="typed-answer" placeholder="Type your answer" />' +
        '<button type="button" class="btn btn-primary" id="check-typed">Check</button></div>';
    }
    html += '<div id="feedback"></div></div>';
    html += '<div style="max-width:720px;margin:1rem auto 0;display:flex;justify-content:space-between;gap:0.75rem;">' +
      '<a class="btn btn-ghost" href="' + abortUrl + '">Abort</a>' +
      '<button type="button" class="btn btn-primary" id="next-btn" disabled>' +
      (qIdx + 1 >= section.questions.length
        ? (sectionIdx + 1 >= sections.length ? 'Finish exam' : 'Next section')
        : 'Next') +
      '</button></div>' +
      '<p style="max-width:720px;margin:0.75rem auto 0;color:var(--muted);font-size:0.85rem;">' +
      'Answer for feedback, then continue. Timer moves to the next section at 0:00.</p>';
    root.innerHTML = html;

    const nextBtn = document.getElementById('next-btn');
    async function onResult(answer, btn) {
      if (answeredHere) return;
      const data = await check(answer, q);
      if (!data.ok) return;
      answeredHere = true;
      if (data.correct) correctInSection += 1;
      if (q.type === 'mc') {
        root.querySelectorAll('.option').forEach((el) => {
          el.disabled = true;
          if (el.dataset.opt === data.answer) el.classList.add('correct');
          else if (el === btn) el.classList.add('wrong');
        });
      }
      const box = document.getElementById('feedback');
      box.className = 'feedback ' + (data.correct ? 'ok' : 'bad');
      box.innerHTML = (data.correct ? 'Correct' : 'Incorrect — answer: ' + escapeHtml(data.answer)) +
        (data.explanation ? '<div style="color:var(--muted);margin-top:0.35rem;">' + escapeHtml(data.explanation) + '</div>' : '');
      nextBtn.disabled = false;
    }

    root.querySelectorAll('.option').forEach((btn) => {
      btn.addEventListener('click', () => onResult(btn.dataset.opt, btn));
    });
    const typed = document.getElementById('typed-answer');
    const checkTyped = document.getElementById('check-typed');
    if (checkTyped) {
      checkTyped.addEventListener('click', () => onResult(typed.value));
      typed.addEventListener('keydown', (e) => { if (e.key === 'Enter') onResult(typed.value); });
    }
    const play = document.getElementById('play-audio');
    if (play) play.addEventListener('click', () => window.JLPTSpeech.speakJapanese(q.audioText));
    nextBtn.addEventListener('click', () => {
      if (!answeredHere) return;
      if (qIdx + 1 >= section.questions.length) finishSection();
      else {
        qIdx += 1;
        render();
      }
    });
  }

  startTimer();
  render();
})();
