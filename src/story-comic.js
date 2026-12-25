// 故事版的漫画写法：一段一格，滑到了才弹出来、才开始演；点一格重演一次。
// 有几格要读者动手：画面本来就画好了，手推一点就往前走一点。不动手也不会卡住，过几秒自己演完。
// 分格、旁白框、气泡在构建时排好（scripts/build.mjs 的 comicHtml），这里只管画和动；没有 JS 时字照样全在。
const article = document.getElementById('retell');
const root = article?.querySelector('.comic');
if (root) start().catch((e) => { console.error('画面载入失败', e); root.classList.add('no-film'); });

async function start() {
  const { createFilm, BEATS } = await import(`./story-film/${root.dataset.film}.js`);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = new Set();
  let raf = 0, last = 0;

  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    for (const p of live) p.draw(dt);
  };
  const wake = () => {
    const on = !article.hidden && !document.hidden && live.size > 0;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };

  const panes = new Map([...root.querySelectorAll('.pan')].map((pan) => [pan.querySelector('.pan-pic'), pane(pan)]));
  function pane(pan) {
    const box = pan.querySelector('.pan-pic'), canvas = box.querySelector('canvas'), g = canvas.getContext('2d');
    const beat = Number(pan.dataset.beat), D = BEATS[beat].dur * 0.72; // 每一刻的动作大多在前七成做完，后面是停着
    const tip = box.querySelector('.pan-tip'), kind = still ? null : tip?.dataset.do;
    let film = null, W = 0, H = 0, r = 1, open = !kind || kind === 'none', debt = 0, done = 0, warm = 0, idle = 0, touched = false, drawn = false;
    const size = () => {
      r = Math.min(devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight;
      canvas.width = Math.round(W * r); canvas.height = Math.round(H * r); drawn = false;
    };
    const play = () => { film = createFilm(g, { still, fit: W / H < 1.15 ? [270, 290] : [400, 290] }); film.go(beat); drawn = false; };
    const finish = () => { open = true; tip.hidden = true; pan.classList.add('done'); };
    // 读者推了多少就走多少，一次推太多也慢慢放完；还没推时几乎停住，只留一点呼吸
    const pushed = (dt) => {
      if (warm < 0.6) { warm += dt; return dt; }
      if (!touched && (idle += dt) > 9) { finish(); return dt; }
      const use = Math.min(debt, dt * 2.2);
      debt -= use; done += use; tip.style.setProperty('--p', Math.min(1, done / D));
      if (done >= D - 0.01) finish();
      return use || dt * 0.04;
    };
    const push = (share) => { touched = true; pan.classList.add('used'); debt = Math.min(D - done, debt + D * share); };
    if (tip && !still) {
      let from = null;
      const act = () => {
        if (kind === 'none') { tip.querySelector('span').textContent = tip.dataset.after; pan.classList.add('used'); setTimeout(() => { tip.hidden = true; }, 2600); } else if (!open) push(kind === 'tap' ? 1 / Number(tip.dataset.n) : 0.34);
      };
      tip.addEventListener('click', (e) => { e.stopPropagation(); act(); });
      box.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.pan-tip') || tip.hidden) return;
        const b = box.getBoundingClientRect(), s = document.createElement('i');
        s.className = 'pan-spark'; s.style.left = `${e.clientX - b.left}px`; s.style.top = `${e.clientY - b.top}px`; box.append(s); setTimeout(() => s.remove(), 500);
        from = kind === 'swipe' ? e.clientX : null;
        if (kind === 'swipe') box.setPointerCapture(e.pointerId);
      });
      box.addEventListener('pointermove', (e) => { if (from === null || open) return; push(Math.abs(e.clientX - from) / Math.max(320, W * 1.3)); from = e.clientX; });
      for (const k of ['pointerup', 'pointercancel']) box.addEventListener(k, () => { from = null; });
      box.addEventListener('click', () => { if (!tip.hidden && kind !== 'swipe') act(); });
    }
    if (still && tip) tip.hidden = true;
    box.addEventListener('click', () => { // 演过的格子点一下重演
      if (still || !film || (tip && !tip.hidden) || !open) return;
      play(); const w = box.querySelector('.pan-sfx'); if (w) { w.style.animation = 'none'; w.getBoundingClientRect(); w.style.animation = ''; }
    });
    return {
      show() { if (!W || W !== box.clientWidth || H !== box.clientHeight) size(); if (!film) { play(); if (kind && kind !== 'none') pan.classList.add('ask'); } },
      draw(dt) {
        if (still && drawn) return;
        film.step(open ? dt : pushed(dt)); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); film.paint(W, H); drawn = true;
        pan.dataset.on = '1';
      },
      size() { if (film) size(); },
    };
  }

  // 露出两成就弹出来；画只画屏幕上看得见的那几格
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const p = panes.get(e.target);
      if (e.isIntersecting && e.intersectionRatio >= 0.2) { p.show(); live.add(p); e.target.closest('.pan').classList.add('in'); }
      if (!e.isIntersecting) live.delete(p);
    }
    wake();
  }, { threshold: [0, 0.2] });
  const ro = new ResizeObserver((es) => { for (const e of es) panes.get(e.target).size(); });
  for (const box of panes.keys()) { io.observe(box); ro.observe(box); }
  root.classList.add('ready');
  new MutationObserver(wake).observe(article, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', wake);
}
