// 小说里带虚线的原典句子：点一下弹出那一节全文；没有 JS 时照普通链接跳过去。
(() => {
  const box = document.querySelector('.novel-verse');
  if (!box?.showModal) return;
  document.querySelector('.novel').addEventListener('click', (e) => {
    const a = e.target.closest('.from-book');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    box.querySelector('#nv-ref').textContent = a.dataset.verse;
    box.querySelector('blockquote').textContent = a.dataset.full;
    box.querySelector('a').href = a.href;
    box.showModal();
  });
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('button')) box.close();
  });
})();
