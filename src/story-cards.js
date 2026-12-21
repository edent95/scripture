// 首页「看故事」的卡：每张卡演故事里的一刻（和故事版同一套画，src/story-film/）。滚到了才载入，离开画面就停。
// 没有 JS、载入失败时，卡上是一块夜空色的底，字和链接照样在。
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const live = new Map(); // 卡 → { film, g, canvas, W, H, ratio, on, last }

async function open(box) {
  if (live.has(box)) return;
  const me = { on: true, last: 0 };
  live.set(box, me);
  try {
    const { createFilm } = await import(`./story-film/${box.dataset.film}.js`);
    const canvas = document.createElement('canvas');
    box.append(canvas);
    Object.assign(me, { canvas, g: canvas.getContext('2d') });
    me.film = createFilm(me.g, { still });
    me.film.go(Number(box.dataset.beat));
    size(box);
    box.classList.add('ready');
  } catch (e) { console.error('故事卡载入失败', e); }
}
function size(box) {
  const me = live.get(box);
  if (!me?.film) return;
  const r = box.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
  Object.assign(me, { W: r.width, H: r.height, ratio });
  me.canvas.width = Math.round(r.width * ratio); me.canvas.height = Math.round(r.height * ratio);
  draw(me, 0.001);
}
function draw(me, dt) {
  me.film.step(dt);
  me.g.setTransform(me.ratio, 0, 0, me.ratio, 0, 0);
  me.film.paint(me.W, me.H);
}

let raf = 0;
const loop = (t) => {
  raf = 0;
  for (const me of live.values()) {
    if (!me.on || !me.film) continue;
    if (t - me.last > 40) { draw(me, me.last ? Math.min(0.08, (t - me.last) / 1000) : 0.04); me.last = t; } // 一秒约 24 格就够
  }
  wake();
};
const wake = () => { if (!raf && !still && !document.hidden && [...live.values()].some((me) => me.on)) raf = requestAnimationFrame(loop); };

const io = new IntersectionObserver((list) => {
  for (const { target, isIntersecting } of list) {
    if (isIntersecting) open(target);
    const me = live.get(target);
    if (me) { me.on = isIntersecting; me.last = 0; }
  }
  wake();
}, { rootMargin: '80px' });
const ro = new ResizeObserver((list) => list.forEach((e) => size(e.target)));
for (const box of document.querySelectorAll('.story-pic')) { io.observe(box); ro.observe(box); }
document.addEventListener('visibilitychange', wake);
