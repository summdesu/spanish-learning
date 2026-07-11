// 首頁：今日俚語 + streak + 進度總覽
function renderHome(view) {
  // 今日俚語：照日期輪替（天數 mod 俚語總數），offset 用來「看之前的」
  const dayNumber = Math.floor(Date.now() / 86400000);
  let slangOffset = 0;

  const header = document.createElement('div');
  header.innerHTML = `<h1>¡Hola, Wynnie! 👋</h1><p class="subtitle">今天也來學一點西班牙文吧</p>`;
  view.appendChild(header);

  // --- 今日俚語卡片 ---
  const slangCard = document.createElement('div');
  slangCard.className = 'slang-card';
  view.appendChild(slangCard);

  function renderSlang() {
    const idx = ((dayNumber - slangOffset) % SLANG.length + SLANG.length) % SLANG.length;
    const s = SLANG[idx];
    slangCard.innerHTML = `
      <div class="tag">${slangOffset === 0 ? '🇪🇸 今日俚語' : `🇪🇸 ${slangOffset} 天前的俚語`}</div>
      <div class="slang-word">${s.es}</div>
      <div class="slang-meaning">${s.zh} —— ${s.note}</div>
      <div class="slang-example">${s.example}</div>
    `;
    const actions = document.createElement('div');
    actions.className = 'slang-actions';
    actions.appendChild(Speech.button(s.es));

    const prevBtn = document.createElement('button');
    prevBtn.className = 'btn btn-ghost btn-small';
    prevBtn.textContent = '← 看之前的';
    prevBtn.addEventListener('click', () => { slangOffset++; renderSlang(); });
    actions.appendChild(prevBtn);

    if (slangOffset > 0) {
      const backBtn = document.createElement('button');
      backBtn.className = 'btn btn-ghost btn-small';
      backBtn.textContent = '回到今天';
      backBtn.addEventListener('click', () => { slangOffset = 0; renderSlang(); });
      actions.appendChild(backBtn);
    }
    slangCard.appendChild(actions);
  }
  renderSlang();

  // --- 統計數字 ---
  const seenCount = ALL_WORDS.filter(w => Store.isSeen(w.es)).length;
  const masteredCount = ALL_WORDS.filter(w => Store.isMastered(w.es)).length;

  const stats = document.createElement('div');
  stats.className = 'streak-row';
  stats.innerHTML = `
    <div class="stat-tile"><div class="stat-num">🔥 ${Store.streak()}</div><div class="stat-label">連續天數</div></div>
    <div class="stat-tile"><div class="stat-num">${seenCount}</div><div class="stat-label">練過的字</div></div>
    <div class="stat-tile"><div class="stat-num">⭐ ${masteredCount}</div><div class="stat-label">已掌握</div></div>
  `;
  view.appendChild(stats);

  // --- 分類進度條 ---
  const progCard = document.createElement('div');
  progCard.className = 'card';
  progCard.innerHTML = `<h2 style="margin-top:0">各主題掌握度</h2>`;
  VOCAB.forEach(cat => {
    const total = cat.items.length;
    const mastered = cat.items.filter(item => Store.isMastered(item.es)).length;
    const pct = total ? Math.round(mastered / total * 100) : 0;
    const row = document.createElement('div');
    row.className = 'progress-row';
    row.innerHTML = `
      <span class="cat-name">${cat.icon} ${cat.name}</span>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
      <span class="cat-pct">${pct}%</span>
    `;
    progCard.appendChild(row);
  });
  const weekNote = document.createElement('p');
  weekNote.className = 'subtitle mt';
  weekNote.textContent = `這週練了 ${Store.weekDays()} 天`;
  progCard.appendChild(weekNote);
  view.appendChild(progCard);

  // --- 進度備份 ---
  const backupCard = document.createElement('div');
  backupCard.className = 'card';
  backupCard.innerHTML = `<h2 style="margin-top:0">進度備份</h2>
    <p class="subtitle">進度存在這台裝置的瀏覽器裡，換手機或清瀏覽器資料前記得先備份。</p>`;
  const btnRow = document.createElement('div');
  btnRow.style.display = 'flex';
  btnRow.style.gap = '10px';

  const exportBtn = document.createElement('button');
  exportBtn.className = 'btn btn-outline btn-small';
  exportBtn.textContent = '⬇️ 下載備份';
  exportBtn.addEventListener('click', () => Store.exportBackup());

  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = '.json';
  importInput.style.display = 'none';
  importInput.addEventListener('change', () => {
    if (!importInput.files[0]) return;
    Store.importBackup(importInput.files[0], ok => {
      alert(ok ? '匯入成功！' : '這個檔案格式不對，匯入失敗');
      if (ok) showPage('home');
    });
  });

  const importBtn = document.createElement('button');
  importBtn.className = 'btn btn-outline btn-small';
  importBtn.textContent = '⬆️ 匯入備份';
  importBtn.addEventListener('click', () => importInput.click());

  btnRow.appendChild(exportBtn);
  btnRow.appendChild(importBtn);
  backupCard.appendChild(btnRow);
  backupCard.appendChild(importInput);
  view.appendChild(backupCard);
}
