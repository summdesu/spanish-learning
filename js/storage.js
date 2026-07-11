// 進度儲存：全部存在瀏覽器 localStorage，不上傳
const Store = (() => {
  const KEY = 'hola-progress-v1';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || { words: {}, days: {} };
    } catch (e) {
      return { words: {}, days: {} };
    }
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      // 無痕模式等情況存不了，功能照常，只是進度不保存
    }
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // 每次有練習行為就記下「今天有練」
  function markToday() {
    const data = load();
    data.days[todayStr()] = true;
    save(data);
  }

  function wordState(data, id) {
    if (!data.words[id]) data.words[id] = { right: 0, wrong: 0, quizRight: 0, lastWrong: false, unfamiliar: false };
    return data.words[id];
  }

  // 記錄一次作答（isQuiz = 是否在隨堂測驗中）
  function recordAnswer(id, correct, isQuiz = false) {
    const data = load();
    const w = wordState(data, id);
    if (correct) {
      w.right++;
      if (isQuiz) w.quizRight++;
      w.lastWrong = false;
    } else {
      w.wrong++;
      w.lastWrong = true;
    }
    data.days[todayStr()] = true;
    save(data);
  }

  function setUnfamiliar(id, val) {
    const data = load();
    wordState(data, id).unfamiliar = val;
    data.days[todayStr()] = true;
    save(data);
  }

  function isUnfamiliar(id) {
    const w = load().words[id];
    return !!(w && w.unfamiliar);
  }

  // 「已掌握」：測驗累計答對 3 次，且最近一次沒答錯
  function isMastered(id) {
    const w = load().words[id];
    return !!(w && w.quizRight >= 3 && !w.lastWrong);
  }

  function isSeen(id) {
    return !!load().words[id];
  }

  // 簡化版間隔重複：答錯多的權重高、答對多的權重低
  function weight(id) {
    const w = load().words[id];
    if (!w) return 3;                      // 沒練過的：中等
    const score = w.right - w.wrong * 2;
    if (w.unfamiliar || w.lastWrong) return 8;  // 標了不熟或剛錯過：最常出現
    if (score >= 6) return 1;              // 很熟了：偶爾出現
    if (score >= 3) return 2;
    return 4;
  }

  // 依權重隨機抽一批（不重複）
  function pickWeighted(ids, n) {
    const pool = ids.map(id => ({ id, w: weight(id) }));
    const out = [];
    while (out.length < n && pool.length > 0) {
      const total = pool.reduce((s, p) => s + p.w, 0);
      let r = Math.random() * total;
      let idx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].w;
        if (r <= 0) { idx = i; break; }
      }
      out.push(pool[idx].id);
      pool.splice(idx, 1);
    }
    return out;
  }

  // 連續天數：從今天（或昨天）往回數
  function streak() {
    const days = load().days;
    let count = 0;
    const d = new Date();
    if (!days[todayStr()]) d.setDate(d.getDate() - 1); // 今天還沒練，從昨天算起
    while (true) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (!days[key]) break;
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }

  // 這週練了幾天（週一起算）
  function weekDays() {
    const days = load().days;
    const d = new Date();
    const dow = (d.getDay() + 6) % 7; // 週一 = 0
    let count = 0;
    for (let i = 0; i <= dow; i++) {
      const dd = new Date();
      dd.setDate(d.getDate() - i);
      const key = `${dd.getFullYear()}-${String(dd.getMonth() + 1).padStart(2, '0')}-${String(dd.getDate()).padStart(2, '0')}`;
      if (days[key]) count++;
    }
    return count;
  }

  // 備份與還原
  function exportBackup() {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hola-進度備份-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importBackup(file, onDone) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.words || !data.days) throw new Error('格式不對');
        save(data);
        onDone(true);
      } catch (e) {
        onDone(false);
      }
    };
    reader.readAsText(file);
  }

  return {
    markToday, recordAnswer, setUnfamiliar, isUnfamiliar,
    isMastered, isSeen, weight, pickWeighted,
    streak, weekDays, exportBackup, importBackup, load,
  };
})();
