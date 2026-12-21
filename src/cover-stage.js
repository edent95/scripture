import { BANNER } from './cover-film/cover.js';
import { TONES, tint } from './cover-film/tones.js';
// 封面的画面：首页的封面墙，和书里的横幅（同一幕，演一遍就停，不抢着读经）。不卡的规矩：
// 1. 只有快滑到的封面才画，平时是停住的一张图；滑远了把画布清掉，还回内存。
// 2. 同一时间最多动几张（手机 1、宽屏 2）：看得见的轮流来，演完一遍停在最后一幕，换下一张。鼠标指着的那张先演。
// 3. 切到别的标签页、点「停住封面动画」、系统设了减少动效，都不动。
const KEY = 'scripture.covers.still';
const REST = 2.2; // 演完以后，光还动几秒再停住
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 1000px)');
const button = document.querySelector('[data-covers-toggle]');
let paused = false, raf = 0, last = 0, rest = 0, hovered = null;
try { paused = localStorage.getItem(KEY) === '1'; } catch {}

const covers = [...document.querySelectorAll('.feed-art[data-film], .book-banner[data-film]')].map((el) => ({ el, canvas: el.querySelector('canvas'), banner: el.classList.contains('book-banner'), slug: el.dataset.film, near: false, seen: 0, turns: 0, live: null, make: null }));
const by = new Map(covers.map((c) => [c.el, c]));

const size = (c) => {
  const w = c.canvas.clientWidth, h = c.canvas.clientHeight;
  if (!w || !h) return false;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  if (c.w !== w || c.h !== h || !c.canvas.width) { c.w = w; c.h = h; c.ratio = ratio; c.canvas.width = Math.round(w * ratio); c.canvas.height = Math.round(h * ratio); }
  c.g.setTransform(c.ratio, 0, 0, c.ratio, 0, 0);
  return true;
};
// 横幅横着放：主角偏右，底下不留字的空；手机上居中
const look = (c) => (c.banner ? { fit: BANNER, cx: c.el.clientWidth > 700 ? 0.63 : c.el.classList.contains('compact') ? 0.8 : 0.5 } : {});
// 停住的那张图 = 最后一幕
async function poster(c) {
  c.make ??= import(`./cover-film/${c.slug}.js`).then((m) => m.default);
  const make = await c.make;
  c.g ??= tint(c.canvas.getContext('2d'), TONES[c.el.dataset.tone]);
  if (!c.near || c.live || !size(c)) return;
  make(c.g, { still: true, ...look(c) }).paint(c.w, c.h);
  c.ready = make; c.el.classList.add('drawn'); wake();
}
const drop = (c) => { c.live = null; c.ready = null; c.canvas.width = c.canvas.height = 0; c.el.classList.remove('drawn'); };
const stop = (c) => { c.live = null; delete c.el.dataset.playing; };

function pick() {
  const on = covers.filter((c) => c.live);
  for (const c of on) if (c.seen < 0.35) { stop(c); poster(c); }
  const max = wide.matches ? 2 : 1;
  const want = covers.filter((c) => c.ready && !c.live && c.seen >= 0.6 && !(c.banner && c.turns));
  // 指着的先演：满了就让别的停
  if (hovered?.ready && !hovered.live) { const busy = covers.filter((c) => c.live); if (busy.length >= max) { stop(busy[0]); poster(busy[0]); } play(hovered); }
  want.sort((a, b) => a.turns - b.turns || covers.indexOf(a) - covers.indexOf(b));
  for (const c of want) { if (covers.filter((x) => x.live).length >= max) break; if (!c.live) play(c); }
}
function play(c) { if (!size(c)) return; c.turns++; c.t = 0; c.live = c.ready(c.g, look(c)); c.el.dataset.playing = ''; }

const still = () => paused || reduced.matches || document.hidden;
function loop(now) {
  raf = requestAnimationFrame(loop);
  rest += Math.min(0.1, (now - last) / 1000); last = now;
  if (rest < 0.031) return; // 约 30 帧就够
  const dt = rest; rest = 0;
  pick();
  const on = covers.filter((c) => c.live);
  if (!on.length) { cancelAnimationFrame(raf); raf = 0; return; }
  for (const c of on) {
    if (!size(c)) { stop(c); continue; }
    c.t += dt; c.live.step(dt); c.live.paint(c.w, c.h);
    if (c.t < 0.5) { c.g.fillStyle = TONES[c.el.dataset.tone].top + Math.round(255 * (1 - c.t / 0.5)).toString(16).padStart(2, '0'); c.g.fillRect(0, 0, c.w, c.h); }
    if (c.t > c.live.dur + REST && c !== hovered) stop(c); // 停在这一帧，不用重画
  }
}
function wake() {
  if (still()) { if (raf) { cancelAnimationFrame(raf); raf = 0; } return; }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}

if (covers.length) {
  const near = new IntersectionObserver((list) => { for (const e of list) { const c = by.get(e.target); c.near = e.isIntersecting; if (c.near) poster(c).catch((err) => console.error('封面画面载入失败', c.slug, err)); else if (c.ready) drop(c); } }, { rootMargin: '60% 0px' });
  const seen = new IntersectionObserver((list) => { for (const e of list) by.get(e.target).seen = e.intersectionRatio; wake(); }, { threshold: [0, 0.35, 0.6, 1] });
  for (const c of covers) {
    near.observe(c.el); seen.observe(c.el);
    const link = c.el.closest('a');
    if (!link) continue;
    link.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = c; wake(); } });
    link.addEventListener('pointerleave', () => { if (hovered === c) hovered = null; });
  }
  let timer = 0;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => covers.forEach((c) => c.near && poster(c)), 200); });
  document.addEventListener('visibilitychange', wake);
  const label = () => { button.textContent = paused ? button.dataset.play : button.dataset.stop; };
  const settle = () => { if (still()) covers.forEach((c) => { if (c.live) { stop(c); poster(c); } }); wake(); };
  if (button) {
    button.hidden = reduced.matches; label();
    button.addEventListener('click', () => { paused = !paused; try { localStorage.setItem(KEY, paused ? '1' : '0'); } catch {} label(); settle(); });
  }
  reduced.addEventListener('change', () => { if (button) button.hidden = reduced.matches; settle(); });
}
