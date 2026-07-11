// 學習區：字母與發音 / 基礎文法
function renderLearn(view) {
  view.innerHTML = `<h1>學習</h1><p class="subtitle">先打好發音和文法的底子</p>`;

  const alphaBtn = document.createElement('button');
  alphaBtn.className = 'list-item';
  alphaBtn.innerHTML = `<span class="item-icon">🔤</span>
    <span class="item-body"><span class="item-title">字母與發音</span><br>
    <span class="item-sub">27 個字母 + ${PRONUNCIATION_RULES.length} 條發音規則</span></span>
    <span class="chevron">›</span>`;
  alphaBtn.addEventListener('click', () => renderAlphabet(view));
  view.appendChild(alphaBtn);

  GRAMMAR.forEach((lesson, i) => {
    const btn = document.createElement('button');
    btn.className = 'list-item';
    btn.innerHTML = `<span class="item-icon">📗</span>
      <span class="item-body"><span class="item-title">第 ${i + 1} 課：${lesson.title}</span><br>
      <span class="item-sub">${lesson.intro}</span></span>
      <span class="chevron">›</span>`;
    btn.addEventListener('click', () => renderLesson(view, lesson));
    view.appendChild(btn);
  });
}

function backButton(view, label = '← 返回學習') {
  const row = document.createElement('div');
  row.className = 'back-row';
  const btn = document.createElement('button');
  btn.className = 'btn btn-ghost';
  btn.textContent = label;
  btn.addEventListener('click', () => { view.innerHTML = ''; renderLearn(view); window.scrollTo(0, 0); });
  row.appendChild(btn);
  return row;
}

// --- 字母與發音 ---
function renderAlphabet(view) {
  view.innerHTML = '';
  view.appendChild(backButton(view));

  const title = document.createElement('div');
  title.innerHTML = `<h1>字母與發音</h1><p class="subtitle">點字母聽名稱和例字，點例字聽單字發音</p>`;
  view.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'letter-grid';
  ALPHABET.forEach(l => {
    const tile = document.createElement('button');
    tile.className = 'letter-tile';
    tile.innerHTML = `<span class="lt-char">${l.char}</span><span class="lt-name">${l.name}</span>`;
    tile.addEventListener('click', () => {
      Speech.speak(`${l.name}. ${l.example}`);
      Store.markToday();
    });
    grid.appendChild(tile);
  });
  view.appendChild(grid);

  const rulesTitle = document.createElement('h2');
  rulesTitle.textContent = '發音規則重點';
  view.appendChild(rulesTitle);

  PRONUNCIATION_RULES.forEach(rule => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<strong>${rule.title}</strong><p style="font-size:.92rem;margin:6px 0 10px">${rule.desc}</p>`;
    rule.examples.forEach(ex => {
      const exBtn = document.createElement('button');
      exBtn.className = 'rule-example';
      exBtn.innerHTML = `🔊 <strong>${ex.es}</strong>（${ex.zh}）`;
      exBtn.addEventListener('click', () => { Speech.speak(ex.es); Store.markToday(); });
      card.appendChild(exBtn);
    });
    view.appendChild(card);
  });
}

// --- 文法課 ---
function renderLesson(view, lesson) {
  view.innerHTML = '';
  view.appendChild(backButton(view));

  const title = document.createElement('div');
  title.innerHTML = `<h1>${lesson.title}</h1><p class="subtitle">${lesson.intro}</p>`;
  view.appendChild(title);

  lesson.sections.forEach(sec => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<strong>${sec.heading}</strong><p style="font-size:.92rem;margin:6px 0 10px">${sec.body}</p>`;

    if (sec.conjTable) {
      const table = document.createElement('table');
      table.className = 'conj';
      table.innerHTML = `<tr><th colspan="2">${sec.conjTable.verb}</th></tr>` +
        sec.conjTable.rows.map(r => `<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td></tr>`).join('');
      card.appendChild(table);
    }

    (sec.examples || []).forEach(ex => {
      const exBtn = document.createElement('button');
      exBtn.className = 'rule-example';
      exBtn.innerHTML = `🔊 <strong>${ex.es}</strong>（${ex.zh}）`;
      exBtn.addEventListener('click', () => { Speech.speak(ex.es); Store.markToday(); });
      card.appendChild(exBtn);
    });
    view.appendChild(card);
  });

  // 課後小練習
  const quizCard = document.createElement('div');
  quizCard.className = 'card';
  quizCard.innerHTML = `<h2 style="margin-top:0">課後小練習</h2>`;
  view.appendChild(quizCard);

  let qIdx = 0, correct = 0;
  const qBox = document.createElement('div');
  quizCard.appendChild(qBox);

  function showQuestion() {
    const ex = lesson.exercises[qIdx];
    qBox.innerHTML = `<p class="subtitle">第 ${qIdx + 1} / ${lesson.exercises.length} 題</p><p><strong>${ex.q}</strong></p>`;
    // 選項洗牌，答案位置才不會固定
    const order = ex.options.map((_, i) => i).sort(() => Math.random() - 0.5);
    order.forEach(optIdx => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = ex.options[optIdx];
      btn.addEventListener('click', () => {
        const isRight = optIdx === ex.answer;
        btn.classList.add(isRight ? 'correct' : 'wrong');
        if (isRight) correct++;
        Store.markToday();
        qBox.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        if (!isRight) {
          [...qBox.querySelectorAll('.quiz-option')]
            .find(b => b.textContent === ex.options[ex.answer])
            ?.classList.add('correct');
        }
        setTimeout(() => {
          qIdx++;
          if (qIdx < lesson.exercises.length) showQuestion();
          else qBox.innerHTML = `<p class="feedback ${correct === lesson.exercises.length ? 'ok' : ''}">
            完成！答對 ${correct} / ${lesson.exercises.length} 題 ${correct === lesson.exercises.length ? '🎉 全對！' : '，不熟的可以捲回上面再看一次'}</p>`;
        }, 900);
      });
      qBox.appendChild(btn);
    });
  }
  showQuestion();
}
