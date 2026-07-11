// 西文發音：用瀏覽器內建語音合成（Web Speech API）
const Speech = (() => {
  const synth = window.speechSynthesis;
  let esVoice = null;

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices();
    // 優先西班牙本土腔（es-ES），其次任何西文語音
    esVoice = voices.find(v => v.lang === 'es-ES')
           || voices.find(v => v.lang.startsWith('es'))
           || null;
  }

  if (synth) {
    pickVoice();
    synth.onvoiceschanged = pickVoice; // 部分瀏覽器語音清單是非同步載入
  }

  function supported() {
    return !!synth;
  }

  function speak(text, rate = 0.9) {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    if (esVoice) u.voice = esVoice;
    u.rate = rate;
    synth.speak(u);
  }

  function stop() {
    if (synth) synth.cancel();
  }

  // 產生一顆發音按鈕（各頁面共用）
  function button(text, opts = {}) {
    const btn = document.createElement('button');
    btn.className = 'speak-btn';
    btn.textContent = '🔊';
    btn.title = '聽發音';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      speak(text, opts.rate);
    });
    if (!supported()) btn.style.display = 'none';
    return btn;
  }

  return { speak, stop, button, supported };
})();
