// 「一图看懂」的放映：滑到眼前才开始，滑走就停；下面的说明跟着亮，点哪一条光就走到哪一站。
// 没有 JS 时显示静止的线稿（noscript）；系统设了减少动效、或在首页点过「停住封面动画」时，直接是画好的样子，点说明照样能换站。
import { TONES, tint } from './cover-film/tones.js';
import { panelFilm } from './panel-film/film.js';
let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
try { still ||= localStorage.getItem('scripture.covers.still') === '1'; } catch {}
for (const canvas of document.querySelectorAll('.panel-canvas')) {
  const g = tint(canvas.getContext('2d'), TONES[canvas.dataset.tone]), film = panelFilm(g, canvas.dataset.icons.split(','), { still });
  const notes = [...canvas.closest('figure').querySelectorAll('[data-stop]')];
  let W = 0, H = 0, ratio = 1, raf = 0, last = 0, rest = 0, seen = false;
  const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; ratio = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio); paint(0); };
  const paint = (dt) => { if (!W) return; film.step(dt, W, H); g.setTransform(ratio, 0, 0, ratio, 0, 0); film.paint(W, H); notes.forEach((b, i) => b.setAttribute('aria-current', String(i === film.at))); };
  const loop = (t) => { raf = requestAnimationFrame(loop); rest += Math.min(0.1, (t - last) / 1000); last = t; if (rest < 0.031) return; paint(rest); rest = 0; if (!film.busy) stop(); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const wake = () => { if (!still && seen && !document.hidden && film.busy) { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } } else if (raf) stop(); };
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio >= 0.35; wake(); }, { threshold: [0, 0.35, 0.6] }).observe(canvas);
  new ResizeObserver(size).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  notes.forEach((b, i) => b.addEventListener('click', () => { film.go(i); if (still) paint(0); wake(); }));
}
