(function (global) {
  let preferred = null;

  function pickVoice() {
    if (!global.speechSynthesis) return null;
    const voices = speechSynthesis.getVoices();
    preferred =
      voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ||
      voices.find((v) => /japan/i.test(v.name)) ||
      null;
    return preferred;
  }

  function canSpeak() {
    return typeof global.speechSynthesis !== 'undefined';
  }

  function speakJapanese(text) {
    if (!canSpeak() || !text) return;
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = preferred || pickVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'ja-JP';
    utter.rate = 0.9;
    speechSynthesis.speak(utter);
  }

  if (canSpeak()) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }

  global.JLPTSpeech = { canSpeak, speakJapanese };
})(window);
