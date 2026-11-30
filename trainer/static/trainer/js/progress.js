(function (global) {
  const KEY = 'jlpt-n5-trainer-progress-v1';
  const MOCK_KEY = 'jlpt-n5-trainer-mock-v1';

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function write(map) {
    localStorage.setItem(KEY, JSON.stringify(map));
  }

  function scoreFor(topicId) {
    return read()[topicId] || { answered: 0, correct: 0 };
  }

  function recordAnswer(topicId, correct) {
    const map = read();
    const cur = map[topicId] || { answered: 0, correct: 0 };
    map[topicId] = {
      answered: cur.answered + 1,
      correct: cur.correct + (correct ? 1 : 0),
      lastScore: cur.lastScore,
      completedAt: new Date().toISOString(),
    };
    write(map);
  }

  function recordSession(topicId, correct, total) {
    const map = read();
    const cur = map[topicId] || { answered: 0, correct: 0 };
    map[topicId] = {
      answered: cur.answered + total,
      correct: cur.correct + correct,
      lastScore: total ? Math.round((correct / total) * 100) : 0,
      completedAt: new Date().toISOString(),
    };
    write(map);
  }

  function mockHistory() {
    try {
      return JSON.parse(localStorage.getItem(MOCK_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveMock(result) {
    const next = [result, ...mockHistory()].slice(0, 10);
    localStorage.setItem(MOCK_KEY, JSON.stringify(next));
  }

  function resetAll() {
    localStorage.removeItem(KEY);
    localStorage.removeItem(MOCK_KEY);
  }

  global.JLPTProgress = {
    read,
    scoreFor,
    recordAnswer,
    recordSession,
    mockHistory,
    saveMock,
    resetAll,
  };
})(window);
