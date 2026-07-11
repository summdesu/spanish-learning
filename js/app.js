// 分頁切換：每個頁面模組提供一個 render 函式，掛在全域 PAGES 上
const PAGES = {
  home: renderHome,
  learn: renderLearn,
  cards: renderFlashcards,
  practice: renderPractice,
  lookup: renderLookup,
};

const viewEl = document.getElementById('view');

function showPage(name) {
  Speech.stop();
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === name);
  });
  viewEl.innerHTML = '';
  window.scrollTo(0, 0);
  PAGES[name](viewEl);
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.page));
});

showPage('home');
