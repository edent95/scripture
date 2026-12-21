// 故事版上面固定的画面：字在下面滑，读到哪一段就演到哪一刻（画面在 src/story-film/）。
// 字永远不等画面；演到那一刻就停住，只剩海和光在动。没有 JS 或载入失败时，故事版照旧只有字。
const article = document.getElementById('retell');
const stage = article?.querySelector('.retell-stage');
if (stage) start().catch((e) => { console.error('画面载入失败', e); stage.remove(); document.body.classList.remove('has-story-film'); });

// 手机上故事版占满整个屏幕，工具条滑走了：右上角的 × 回到白话，停在正在读的那一幕对应的经文
article?.querySelector('.retell-exit')?.addEventListener('click', () => {
  const line = stage.getBoundingClientRect().bottom + 40;
  const scenes = [...article.querySelectorAll('.retell-scene')];
  (scenes.find((x) => x.getBoundingClientRect().bottom > line) ?? scenes.at(-1)).querySelector('[data-retell-off]').click();
});

async function start() {
  const { createFilm } = await import(`./story-film/${stage.dataset.film}.js`);
  const canvas = stage.querySelector('canvas'), g = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const film = createFilm(g, { still });
  const marks = [...article.querySelectorAll('[data-beat]')];
  let W = 0, H = 0, ratio = 1, timer = 0, raf = 0, last = 0, rest = 0, dirty = true;

  // 眼睛大约停在画面下面那块的 42% 处：那一行属于哪一段，就演那一段
  const reading = () => {
    const b = stage.getBoundingClientRect().bottom, eye = b + (innerHeight - b) * 0.42;
    let n = 0;
    for (const p of marks) if (p.getBoundingClientRect().top <= eye) n = Number(p.dataset.beat);
    return n;
  };
  const size = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return false;
    W = r.width; H = r.height; ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio); dirty = true;
    return true;
  };
  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (t - last) / 1000); last = t; rest += dt;
    if (still && !dirty) return;
    if (film.held && !dirty && rest < 0.03) return; // 停着等人读时隔帧画就够
    film.step(rest); rest = 0; dirty = false;
    g.setTransform(ratio, 0, 0, ratio, 0, 0); film.paint(W, H);
    stage.dataset.at = film.index;
  };
  // 只在故事版开着、标签页看得见、画面还在屏幕上时才画
  let near = true;
  const wake = () => {
    const on = !article.hidden && !document.hidden && near;
    if (on && !raf && size()) { film.go(reading()); last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  new MutationObserver(wake).observe(article, { attributes: true, attributeFilter: ['hidden'] });
  new IntersectionObserver(([e]) => { near = e.isIntersecting || article.hidden; wake(); }).observe(stage);
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(() => size()).observe(canvas);
  // 一下子滑过好几段时，等停稳了再切，不要一路闪
  addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(() => { if (!raf) return; const n = reading(); if (n !== film.index) { film.go(n); dirty = true; } }, 140); }, { passive: true });
  wake();
}
