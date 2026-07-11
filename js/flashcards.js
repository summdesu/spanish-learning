// 單字卡：選分類 → 翻卡 → 聽發音 / 標不熟
function renderFlashcards(view) {
  view.innerHTML = `<h1>單字卡</h1><p class="subtitle">選一個主題開始翻卡</p>`;

  VOCAB.forEach(cat => {
    const unfamiliar = cat.items.filter(item => Store.isUnfamiliar(item.es)).length;
    const btn = document.createElement('button');
    btn.className = 'list-item';
    btn.innerHTML = `<span class="item-icon">${cat.icon}</span>
      <span class="item-body"><span class="item-title">${cat.name}</span><br>
      <span class="item-sub">${cat.items.length} 個詞句${unfamiliar ? `，${unfamiliar} 個標了不熟` : ''}</span></span>
      <span class="chevron">›</span>`;
    btn.addEventListener('click', () => startDeck(view, cat, false));
    view.appendChild(btn);
  });

  // 全部不熟的字合在一起練
  const allUnfamiliar = ALL_WORDS.filter(w => Store.isUnfamiliar(w.es));
  if (allUnfamiliar.length > 0) {
    const btn = document.createElement('button');
    btn.className = 'list-item';
    btn.innerHTML = `<span class="item-icon">💪</span>
      <span class="item-body"><span class="item-title">只練不熟的</span><br>
      <span class="item-sub">集中複習 ${allUnfamiliar.length} 個標記過的詞句</span></span>
      <span class="chevron">›</span>`;
    btn.addEventListener('click', () => startDeck(view, { name: '不熟的字', icon: '💪', items: allUnfamiliar }, true));
    view.appendChild(btn);
  }
}

function startDeck(view, cat, isReviewDeck) {
  // 用權重排序：不熟的、答錯過的排前面
  const deck = [...cat.items].sort((a, b) => Store.weight(b.es) - Store.weight(a.es) || Math.random() - 0.5);
  let idx = 0;
  let flipped = false;

  function render() {
    Speech.stop();
    view.innerHTML = '';

    const backRow = document.createElement('div');
    backRow.className = 'back-row';
    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-ghost';
    backBtn.textContent = '← 返回單字卡';
    backBtn.addEventListener('click', () => { view.innerHTML = ''; renderFlashcards(view); window.scrollTo(0, 0); });
    backRow.appendChild(backBtn);
    view.appendChild(backRow);

    if (idx >= deck.length) {
      const done = document.createElement('div');
      done.className = 'card center';
      done.innerHTML = `<p style="font-size:2rem">🎉</p><p><strong>這一輪翻完了！</strong></p>
        <p class="subtitle">標了不熟的字會更常出現，多翻幾輪就記住了</p>`;
      const againBtn = document.createElement('button');
      againBtn.className = 'btn btn-primary mt';
      againBtn.textContent = '再來一輪';
      againBtn.addEventListener('click', () => startDeck(view, cat, isReviewDeck));
      done.appendChild(againBtn);
      view.appendChild(done);
      return;
    }

    const word = deck[idx];
    const meta = document.createElement('p');
    meta.className = 'fc-meta';
    meta.textContent = `${cat.icon} ${cat.name} · 第 ${idx + 1} / ${deck.length} 張`;
    view.appendChild(meta);

    const card = document.createElement('div');
    card.className = 'flashcard';
    function paintCard() {
      if (!flipped) {
        card.innerHTML = `<div class="fc-main">${word.es}</div><div class="fc-hint">點卡片看中文</div>`;
      } else {
        card.innerHTML = `<div class="fc-main">${word.zh}</div><div class="fc-sub">${word.es}</div><div class="fc-hint">再點一下翻回西文</div>`;
      }
      card.appendChild(Speech.button(word.es));
    }
    card.addEventListener('click', () => { flipped = !flipped; Store.markToday(); paintCard(); });
    paintCard();
    view.appendChild(card);

    const controls = document.createElement('div');
    controls.className = 'fc-controls';

    const unfam = Store.isUnfamiliar(word.es);
    const unfamBtn = document.createElement('button');
    unfamBtn.className = 'btn btn-outline';
    unfamBtn.textContent = unfam ? '✅ 記起來了' : '🤔 還不熟';
    unfamBtn.title = unfam ? '按一下取消不熟標記' : '按一下標記為不熟';
    unfamBtn.addEventListener('click', () => {
      Store.setUnfamiliar(word.es, !unfam);
      render();
    });
    controls.appendChild(unfamBtn);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary';
    nextBtn.textContent = '下一張 →';
    nextBtn.addEventListener('click', () => { idx++; flipped = false; Store.markToday(); render(); });
    controls.appendChild(nextBtn);

    view.appendChild(controls);
  }

  render();
}
