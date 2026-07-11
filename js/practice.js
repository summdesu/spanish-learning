// 練習區：拼寫 / 發音錄音 / 隨堂測驗
function renderPractice(view) {
  view.innerHTML = `<h1>練習</h1><p class="subtitle">每天練一點，比一次練很多更有效</p>`;

  const modes = [
    { icon: '⌨️', title: '拼寫練習', sub: '看中文打出西文，練拼字和記憶', fn: startSpelling },
    { icon: '🎙️', title: '發音練習', sub: '聽標準發音，錄自己的來對比', fn: startPronunciation },
    { icon: '📝', title: '隨堂測驗', sub: '10 題混合出題，測驗答對 3 次才算真的學會', fn: startQuiz },
  ];
  modes.forEach(m => {
    const btn = document.createElement('button');
    btn.className = 'list-item';
    btn.innerHTML = `<span class="item-icon">${m.icon}</span>
      <span class="item-body"><span class="item-title">${m.title}</span><br>
      <span class="item-sub">${m.sub}</span></span>
      <span class="chevron">›</span>`;
    btn.addEventListener('click', () => m.fn(view));
    view.appendChild(btn);
  });
}

function practiceBackRow(view) {
  const row = document.createElement('div');
  row.className = 'back-row';
  const btn = document.createElement('button');
  btn.className = 'btn btn-ghost';
  btn.textContent = '← 返回練習';
  btn.addEventListener('click', () => {
    Speech.stop();
    view.innerHTML = '';
    renderPractice(view);
    window.scrollTo(0, 0);
  });
  row.appendChild(btn);
  return row;
}

// 比對答案：忽略大小寫和標點，但重音符號要對（這才是拼寫練習的重點）
function normalizeAnswer(s) {
  return s.toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim();
}

// 特殊字母鍵盤
function specialKeys(input) {
  const wrap = document.createElement('div');
  wrap.className = 'special-keys';
  ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].forEach(ch => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = ch;
    btn.addEventListener('click', () => {
      const pos = input.selectionStart ?? input.value.length;
      input.value = input.value.slice(0, pos) + ch + input.value.slice(input.selectionEnd ?? pos);
      input.focus();
      input.setSelectionRange(pos + 1, pos + 1);
    });
    wrap.appendChild(btn);
  });
  return wrap;
}

// ===== 拼寫練習 =====
function startSpelling(view) {
  const ids = Store.pickWeighted(ALL_WORDS.map(w => w.es), 10);
  const words = ids.map(id => ALL_WORDS.find(w => w.es === id));
  let idx = 0, correct = 0;

  function render() {
    view.innerHTML = '';
    view.appendChild(practiceBackRow(view));

    if (idx >= words.length) {
      view.innerHTML += `<div class="card center"><p style="font-size:2rem">${correct >= 8 ? '🎉' : '💪'}</p>
        <p><strong>拼寫練習完成！答對 ${correct} / ${words.length} 題</strong></p>
        <p class="subtitle">答錯的字之後會更常出現</p></div>`;
      const againBtn = document.createElement('button');
      againBtn.className = 'btn btn-primary';
      againBtn.textContent = '再練一輪';
      againBtn.addEventListener('click', () => startSpelling(view));
      view.querySelector('.card').appendChild(againBtn);
      return;
    }

    const word = words[idx];
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<p class="subtitle">第 ${idx + 1} / ${words.length} 題 · ${word.catName}</p>
      <p style="font-size:1.2rem"><strong>${word.zh}</strong></p>
      <p class="subtitle">打出對應的西班牙文（可以先聽提示音）</p>`;

    const hintBtn = Speech.button(word.es);
    card.appendChild(hintBtn);

    const input = document.createElement('input');
    input.className = 'answer-input';
    input.placeholder = '在這裡輸入西文⋯';
    input.autocapitalize = 'off';
    input.autocomplete = 'off';
    input.spellcheck = false;
    card.appendChild(input);
    card.appendChild(specialKeys(input));

    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    card.appendChild(feedback);

    const checkBtn = document.createElement('button');
    checkBtn.className = 'btn btn-primary';
    checkBtn.textContent = '對答案';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-outline';
    nextBtn.textContent = '下一題 →';
    nextBtn.style.marginLeft = '8px';
    nextBtn.classList.add('hidden');

    function check() {
      if (!input.value.trim()) return;
      const isRight = normalizeAnswer(input.value) === normalizeAnswer(word.es);
      Store.recordAnswer(word.es, isRight);
      input.classList.add(isRight ? 'correct' : 'wrong');
      input.disabled = true;
      if (isRight) {
        correct++;
        feedback.className = 'feedback ok';
        feedback.textContent = '✅ 答對了！';
      } else {
        feedback.className = 'feedback no';
        feedback.innerHTML = `❌ 正確答案：<strong>${word.es}</strong>`;
      }
      Speech.speak(word.es);
      checkBtn.classList.add('hidden');
      nextBtn.classList.remove('hidden');
      nextBtn.focus();
    }

    checkBtn.addEventListener('click', check);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    nextBtn.addEventListener('click', () => { idx++; render(); });

    card.appendChild(checkBtn);
    card.appendChild(nextBtn);
    view.appendChild(card);
    input.focus();
  }
  render();
}

// ===== 發音練習 =====
function startPronunciation(view) {
  const ids = Store.pickWeighted(ALL_WORDS.map(w => w.es), 10);
  const words = ids.map(id => ALL_WORDS.find(w => w.es === id));
  let idx = 0;
  let mediaRecorder = null;
  let stream = null;
  let audioURL = null;

  function cleanup() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
    if (stream) stream.getTracks().forEach(t => t.stop());
    if (audioURL) URL.revokeObjectURL(audioURL);
    mediaRecorder = null; stream = null; audioURL = null;
  }

  function render() {
    cleanup();
    view.innerHTML = '';
    const backRow = practiceBackRow(view);
    backRow.querySelector('button').addEventListener('click', cleanup);
    view.appendChild(backRow);

    if (idx >= words.length) {
      view.innerHTML += `<div class="card center"><p style="font-size:2rem">🎉</p>
        <p><strong>發音練習完成！</strong></p><p class="subtitle">錄音只存在這台裝置，換題就清掉了</p></div>`;
      const againBtn = document.createElement('button');
      againBtn.className = 'btn btn-primary';
      againBtn.textContent = '再練一輪';
      againBtn.addEventListener('click', () => startPronunciation(view));
      view.querySelector('.card').appendChild(againBtn);
      return;
    }

    const word = words[idx];
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<p class="subtitle">第 ${idx + 1} / ${words.length} 句 · ${word.catName}</p>
      <p style="font-size:1.35rem"><strong>${word.es}</strong></p>
      <p class="subtitle">${word.zh}</p>`;

    // 步驟 1：聽標準發音
    const step1 = document.createElement('div');
    step1.innerHTML = `<p><strong>1️⃣ 先聽標準發音</strong></p>`;
    const listenRow = document.createElement('div');
    listenRow.style.display = 'flex';
    listenRow.style.gap = '8px';
    const normalBtn = document.createElement('button');
    normalBtn.className = 'btn btn-outline btn-small';
    normalBtn.textContent = '🔊 正常速度';
    normalBtn.addEventListener('click', () => { Speech.speak(word.es); Store.markToday(); });
    const slowBtn = document.createElement('button');
    slowBtn.className = 'btn btn-outline btn-small';
    slowBtn.textContent = '🐢 慢速';
    slowBtn.addEventListener('click', () => { Speech.speak(word.es, 0.55); Store.markToday(); });
    listenRow.appendChild(normalBtn);
    listenRow.appendChild(slowBtn);
    step1.appendChild(listenRow);
    card.appendChild(step1);

    // 步驟 2：錄自己的
    const step2 = document.createElement('div');
    step2.className = 'mt';
    step2.innerHTML = `<p><strong>2️⃣ 錄自己念一次</strong></p>`;
    const recBtn = document.createElement('button');
    recBtn.className = 'btn btn-primary';
    recBtn.textContent = '🎙️ 開始錄音';
    const status = document.createElement('p');
    status.className = 'rec-status';
    const playback = document.createElement('div');
    step2.appendChild(recBtn);
    step2.appendChild(status);
    step2.appendChild(playback);
    card.appendChild(step2);

    let chunks = [];
    recBtn.addEventListener('click', async () => {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) {
        status.textContent = '⚠️ 拿不到麥克風權限 —— 請在瀏覽器網址列旁的設定裡允許使用麥克風，再回來試一次。';
        return;
      }
      chunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = e => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (audioURL) URL.revokeObjectURL(audioURL);
        audioURL = URL.createObjectURL(new Blob(chunks, { type: mediaRecorder.mimeType }));
        playback.innerHTML = `<p class="mt"><strong>3️⃣ 對比一下</strong>：先播自己的，再按上面的 🔊 聽標準版</p>`;
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.src = audioURL;
        playback.appendChild(audio);
        recBtn.textContent = '🎙️ 重錄一次';
        recBtn.className = 'btn btn-outline';
        status.innerHTML = '';
        Store.markToday();
      };
      mediaRecorder.start();
      recBtn.textContent = '⏹️ 停止錄音';
      status.className = 'rec-status recording';
      status.innerHTML = '<span class="rec-dot">🔴</span> 錄音中⋯念完按停止';
    });

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary mt';
    nextBtn.textContent = '下一句 →';
    nextBtn.addEventListener('click', () => { idx++; render(); });
    card.appendChild(document.createElement('br'));
    card.appendChild(nextBtn);

    view.appendChild(card);
  }
  render();
}

// ===== 隨堂測驗 =====
function startQuiz(view) {
  const ids = Store.pickWeighted(ALL_WORDS.map(w => w.es), 10);
  const words = ids.map(id => ALL_WORDS.find(w => w.es === id));
  let idx = 0, correct = 0;

  // 三種題型輪流：看西選中 / 聽音選中 / 看中拼西
  function questionType(i) {
    if (!Speech.supported()) return i % 2 === 0 ? 'es2zh' : 'type';
    return ['es2zh', 'audio2zh', 'type'][i % 3];
  }

  function wrongOptions(word, n) {
    const others = ALL_WORDS.filter(w => w.es !== word.es);
    const out = [];
    while (out.length < n && others.length) {
      const pick = others.splice(Math.floor(Math.random() * others.length), 1)[0];
      out.push(pick.zh);
    }
    return out;
  }

  function render() {
    Speech.stop();
    view.innerHTML = '';
    view.appendChild(practiceBackRow(view));

    if (idx >= words.length) {
      const pct = Math.round(correct / words.length * 100);
      view.innerHTML += `<div class="card center"><p style="font-size:2.4rem">${pct >= 80 ? '🏆' : pct >= 50 ? '💪' : '🌱'}</p>
        <p style="font-size:1.3rem"><strong>${correct} / ${words.length} 分</strong></p>
        <p class="subtitle">${pct >= 80 ? '太強了！這些字快變成妳的了' : pct >= 50 ? '不錯！錯的字會自動排進之後的練習' : '沒關係，多測幾次就上手了'}</p>
        <p class="subtitle">同一個字在測驗裡累計答對 3 次，才會算進首頁的「已掌握」</p></div>`;
      const againBtn = document.createElement('button');
      againBtn.className = 'btn btn-primary';
      againBtn.textContent = '再測一次';
      againBtn.addEventListener('click', () => startQuiz(view));
      view.querySelector('.card').appendChild(againBtn);
      return;
    }

    const word = words[idx];
    const type = questionType(idx);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<p class="subtitle">第 ${idx + 1} / ${words.length} 題</p>`;
    view.appendChild(card);

    function next(isRight) {
      Store.recordAnswer(word.es, isRight, true);
      if (isRight) correct++;
      setTimeout(() => { idx++; render(); }, 1100);
    }

    if (type === 'es2zh' || type === 'audio2zh') {
      if (type === 'es2zh') {
        card.innerHTML += `<p style="font-size:1.25rem"><strong>${word.es}</strong></p><p class="subtitle">是什麼意思？</p>`;
      } else {
        card.innerHTML += `<p class="subtitle">聽發音，選出意思</p>`;
        const replay = document.createElement('button');
        replay.className = 'btn btn-outline btn-small';
        replay.textContent = '🔊 再聽一次';
        replay.addEventListener('click', () => Speech.speak(word.es));
        card.appendChild(replay);
        card.appendChild(document.createElement('br'));
        card.appendChild(document.createElement('br'));
        Speech.speak(word.es);
      }
      const options = [word.zh, ...wrongOptions(word, 3)].sort(() => Math.random() - 0.5);
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          const isRight = opt === word.zh;
          btn.classList.add(isRight ? 'correct' : 'wrong');
          card.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
          if (!isRight) {
            [...card.querySelectorAll('.quiz-option')].find(b => b.textContent === word.zh)?.classList.add('correct');
          }
          if (type === 'es2zh') Speech.speak(word.es);
          next(isRight);
        });
        card.appendChild(btn);
      });
    } else {
      card.innerHTML += `<p style="font-size:1.15rem"><strong>${word.zh}</strong></p><p class="subtitle">打出西班牙文</p>`;
      const input = document.createElement('input');
      input.className = 'answer-input';
      input.placeholder = '輸入西文⋯';
      input.autocapitalize = 'off';
      input.autocomplete = 'off';
      input.spellcheck = false;
      card.appendChild(input);
      card.appendChild(specialKeys(input));
      const feedback = document.createElement('div');
      feedback.className = 'feedback';
      card.appendChild(feedback);
      const checkBtn = document.createElement('button');
      checkBtn.className = 'btn btn-primary';
      checkBtn.textContent = '對答案';
      function check() {
        if (!input.value.trim()) return;
        const isRight = normalizeAnswer(input.value) === normalizeAnswer(word.es);
        input.classList.add(isRight ? 'correct' : 'wrong');
        input.disabled = true;
        checkBtn.disabled = true;
        feedback.className = `feedback ${isRight ? 'ok' : 'no'}`;
        feedback.innerHTML = isRight ? '✅ 答對了！' : `❌ 正確答案：<strong>${word.es}</strong>`;
        Speech.speak(word.es);
        next(isRight);
      }
      checkBtn.addEventListener('click', check);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
      card.appendChild(checkBtn);
      input.focus();
    }
  }
  render();
}
