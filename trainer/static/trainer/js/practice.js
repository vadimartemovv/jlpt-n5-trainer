(function () {
  function csrfToken() {
    const m = document.cookie.match(/csrftoken=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  const root = document.getElementById('session-root');
  if (!root) return;
  const questions = JSON.parse(document.getElementById('questions-data').textContent);
  const topicId = root.dataset.topicId;
  const checkUrl = root.dataset.checkUrl;
  let idx = 0;
  let correctCount = 0;
  let answered = 0;
  let revealed = false;

  function renderDone() {
    window.JLPTProgress.recordSession(topicId, correctCount, questions.length);
    root.innerHTML =
      '<div style="max-width:640px;margin:0 auto;">' +
      '<div class="eyebrow">Session complete</div>' +
      '<h1>Nice work</h1>' +
      '<div class="stats-row">' +
      '<div class="stat"><strong>' + correctCount + '/' + questions.length + '</strong>Correct</div>' +
      '<div class="stat"><strong>' + Math.round((correctCount / questions.length) * 100) + '%</strong>Score</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
      '<a class="btn btn-primary" href="' + location.pathname + '">Practice again</a>' +
      '<a class="btn btn-secondary" href="' + root.dataset.practiceUrl + '">All practice</a>' +
      '<a class="btn btn-ghost" href="' + root.dataset.theoryUrl + '">Review theory</a>' +
      '</div></div>';
  }

  async function check(answer) {
    const q = questions[idx];
    const res = await fetch(checkUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken(),
      },
      body: JSON.stringify({ questionId: q.id, answer }),
    });
    return res.json();
  }

  function render() {
    if (idx >= questions.length) {
      renderDone();
      return;
    }
    revealed = false;
    const q = questions[idx];
    if (q.audioText) window.JLPTSpeech.speakJapanese(q.audioText);

    let html = '<div class="question-shell panel">';
    html += '<div class="meta-row"><span>Question ' + (idx + 1) + ' / ' + questions.length +
      '</span><span class="kind-pill" style="margin:0;">' + q.kind + '</span></div>';
    if (q.passageText) html += '<div class="passage">' + escapeHtml(q.passageText) + '</div>';
    else if (q.promptJa && q.kind === 'reading') html += '<div class="passage">' + escapeHtml(q.promptJa) + '</div>';
    else if (q.promptJa) html += '<p class="prompt-ja">' + escapeHtml(q.promptJa) + '</p>';
    html += '<h2 style="font-size:1.2rem;margin-bottom:1rem;">' + escapeHtml(q.prompt) + '</h2>';

    if (q.audioText) {
      html += '<div style="margin-bottom:1rem;"><button type="button" class="btn btn-ghost" id="play-audio">▶ Play audio</button></div>';
    }

    if (q.type === 'mc' && q.options) {
      html += '<div class="options">';
      q.options.forEach((opt) => {
        html += '<button type="button" class="option" data-opt="' + escapeAttr(opt) + '">' + escapeHtml(opt) + '</button>';
      });
      html += '</div>';
    } else {
      html += '<div class="typed-row"><input id="typed-answer" placeholder="Type your answer" aria-label="Answer" />' +
        '<button type="button" class="btn btn-primary" id="check-typed">Check</button></div>';
    }
    html += '<div id="feedback"></div></div>';
    html += '<div style="max-width:720px;margin:1rem auto 0;display:flex;justify-content:flex-end;">' +
      '<button type="button" class="btn btn-primary" id="next-btn" disabled>' +
      (idx + 1 >= questions.length ? 'Finish' : 'Next') + '</button></div>';
    root.innerHTML = html;

    const fb = () => document.getElementById('feedback');
    const nextBtn = document.getElementById('next-btn');

    async function onResult(answer, btn) {
      if (revealed) return;
      const data = await check(answer);
      if (!data.ok) return;
      revealed = true;
      answered += 1;
      if (data.correct) correctCount += 1;
      window.JLPTProgress.recordAnswer(topicId, data.correct);
      document.getElementById('live-score').textContent = correctCount + '/' + answered;
      if (q.type === 'mc') {
        root.querySelectorAll('.option').forEach((el) => {
          el.disabled = true;
          if (el.dataset.opt === data.answer) el.classList.add('correct');
          else if (el === btn) el.classList.add('wrong');
        });
      }
      const box = fb();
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
      typed.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') onResult(typed.value);
      });
    }
    const play = document.getElementById('play-audio');
    if (play) play.addEventListener('click', () => window.JLPTSpeech.speakJapanese(q.audioText));
    nextBtn.addEventListener('click', () => {
      if (!revealed) return;
      idx += 1;
      render();
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, '&#39;');
  }

  render();
})();
