// 边读边看：读经页上面固定一块画面，经文在下面滑，读到哪几节，光就走到哪一站（画面在 src/panel-film/film.js 的 roadFilm）。
// 按钮开关，选择记在本机；#watch 进来直接打开。没有 JS 时按钮不出现，经文照旧。
import { TONES, tint } from './cover-film/tones.js';
import { roadFilm } from './panel-film/film.js';
const KEY = 'scripture.watch', stage = document.querySelector('.verse-stage'), buttons = document.querySelectorAll('[data-watch]');
const starts = stage.dataset.stops.split(' ').map((x) => x.split(':')), verses = starts.map(([v]) => document.getElementById(`v${v}`));
const canvas = stage.querySelector('canvas'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let g, film, W = 0, H = 0, ratio = 1, raf = 0, last = 0, rest = 0, timer = 0, near = false, on = false;
try { on = localStorage.getItem(KEY) === '1'; } catch {}
if (location.hash === '#watch') on = true;

// 眼睛大约停在画面下面那块的 42% 处：那一行属于哪几节，就在哪一站
const eye = () => { const b = stage.getBoundingClientRect().bottom; return b + (innerHeight - b) * 0.42; };
const reading = () => { const y = eye(); let n = 0; verses.forEach((v, i) => { if (v.getBoundingClientRect().top <= y) n = i; }); return n; };
const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return false; ratio = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio); paint(0); return true; };
const paint = (dt) => { if (!film || !W) return; film.step(dt); g.setTransform(ratio, 0, 0, ratio, 0, 0); film.paint(W, H); stage.dataset.at = film.index; };
const loop = (t) => { raf = requestAnimationFrame(loop); rest += Math.min(0.1, (t - last) / 1000); last = t; if (rest < (film.held ? 0.045 : 0.015)) return; paint(rest); rest = 0; }; // 停着等人读时少画一些
const wake = () => {
  const run = on && near && !document.hidden;
  if (run && !film) { g = tint(canvas.getContext('2d'), TONES[stage.dataset.tone]); film = roadFilm(g, starts.map(([, name]) => name), { still }); }
  if (run && !raf) { film.go(reading()); if (!size()) return; if (!still) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
};
// 开关时，正在读的那一节留在原来的地方，不跳
const keep = (change) => { const y = innerHeight * 0.55, list = [...document.querySelectorAll('.verse')], v = list.filter((x) => x.getBoundingClientRect().top <= y).at(-1), top = v?.getBoundingClientRect().top; change(); if (v) scrollBy({ top: v.getBoundingClientRect().top - top, behavior: 'instant' }); };
const apply = () => { document.body.classList.toggle('watch-on', on); stage.hidden = !on; buttons.forEach((b) => { b.hidden = false; b.setAttribute('aria-pressed', String(on)); }); wake(); };
buttons.forEach((b) => b.addEventListener('click', () => {
  const jump = !on && b.hasAttribute('data-watch-start');
  keep(() => { on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {} apply(); });
  if (jump) stage.scrollIntoView({ block: 'start', behavior: 'instant' });
}));
new IntersectionObserver(([e]) => { near = e.isIntersecting; document.body.classList.toggle('watch-now', near && stage.getBoundingClientRect().top < 120); wake(); }, { rootMargin: '100px' }).observe(stage);
new ResizeObserver(() => film && size()).observe(canvas);
document.addEventListener('visibilitychange', wake);
addEventListener('scroll', () => { document.body.classList.toggle('watch-now', near && stage.getBoundingClientRect().top < 120); clearTimeout(timer); timer = setTimeout(() => { if (!film || !on) return; const n = reading(); if (n !== film.index) { film.go(n); if (still) paint(0); } }, 90); }, { passive: true });
apply();
if (location.hash === '#watch') stage.scrollIntoView({ block: 'start', behavior: 'instant' });
