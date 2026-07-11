// 查詢：中文關鍵字搜內建詞庫，搜不到跳 Google 翻譯
function renderLookup(view) {
  view.innerHTML = `<h1>查詢</h1><p class="subtitle">打中文找西文說法，詞庫沒有的交給 Google 翻譯</p>`;

  const searchBox = document.createElement('div');
  searchBox.className = 'search-box';
  const input = document.createElement('input');
  input.className = 'answer-input';
  input.style.margin = '0';
  input.placeholder = '例如：結帳、廁所、多少錢⋯';
  input.type = 'search';
  searchBox.appendChild(input);
  view.appendChild(searchBox);

  const results = document.createElement('div');
  view.appendChild(results);

  // 也支援俚語一起搜
  const SEARCH_POOL = [
    ...ALL_WORDS.map(w => ({ es: w.es, zh: w.zh, tag: w.catName })),
    ...SLANG.map(s => ({ es: s.es, zh: `${s.zh}（俚語）`, tag: '俚語' })),
  ];

  function doSearch() {
    const q = input.value.trim();
    results.innerHTML = '';
    if (!q) {
      results.innerHTML = `<p class="empty-note">輸入中文關鍵字開始搜尋<br>（也可以打西文反查中文）</p>`;
      return;
    }

    const qLower = q.toLowerCase();
    const hits = SEARCH_POOL.filter(item =>
      item.zh.includes(q) || item.es.toLowerCase().includes(qLower)
    ).slice(0, 30);

    hits.forEach(item => {
      const row = document.createElement('div');
      row.className = 'result-item';
      row.innerHTML = `<div class="r-body"><div class="r-es">${item.es}</div>
        <div class="r-zh">${item.zh} · ${item.tag}</div></div>`;
      row.appendChild(Speech.button(item.es));
      results.appendChild(row);
    });

    // 不管有沒有搜到，都提供跳 Google 翻譯的選項
    const gCard = document.createElement('div');
    gCard.className = 'card center';
    gCard.innerHTML = hits.length === 0
      ? `<p class="subtitle">詞庫裡沒找到「${q}」</p>`
      : `<p class="subtitle">上面沒有妳要的說法？</p>`;
    const gBtn = document.createElement('button');
    gBtn.className = 'btn btn-primary btn-small';
    gBtn.textContent = '🌐 用 Google 翻譯查「' + (q.length > 12 ? q.slice(0, 12) + '⋯' : q) + '」';
    gBtn.addEventListener('click', () => {
      window.open(`https://translate.google.com/?sl=zh-TW&tl=es&text=${encodeURIComponent(q)}&op=translate`, '_blank');
    });
    gCard.appendChild(gBtn);
    results.appendChild(gCard);
  }

  input.addEventListener('input', doSearch);
  doSearch();
  input.focus();
}
