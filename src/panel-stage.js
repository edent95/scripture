// 「一图看懂」的动画：滑到眼前时，一点金光沿着路走，走到哪一站，那一站的图就一笔一笔画出来、亮起来。只演一遍，演完停住。
// 没有 JS、系统设了减少动效、或在首页点过「停住封面动画」时，整张图直接是画好的样子。
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (() => { try { return localStorage.getItem('scripture.covers.still') === '1'; } catch { return false; } })();
if (!still) {
  const io = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }, { threshold: 0.35 });
  for (const svg of document.querySelectorAll('.scene-art')) { svg.classList.add('wait'); io.observe(svg); }
}
function play(svg) {
  const road = svg.querySelector('.pa-road'), total = road.getTotalLength(), stops = [...svg.querySelectorAll('.pn')], light = svg.querySelector('.pn-light'), trail = svg.querySelector('.pn-trail');
  // 每一站在路上的哪里
  const at = stops.map((el) => { const x = Number(el.dataset.x), y = Number(el.dataset.y); let best = 0, near = Infinity; for (let k = 0; k <= 200; k++) { const p = road.getPointAtLength((total * k) / 200), d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < near) { near = d; best = k / 200; } } return best; });
  trail.style.strokeDasharray = total; const time = 1500 + stops.length * 900; let t0 = 0;
  const step = (now) => {
    t0 ||= now; const k = Math.min(1, (now - t0) / time), p = road.getPointAtLength(total * k);
    light.setAttribute('transform', `translate(${p.x} ${p.y})`); light.style.opacity = k < 1 ? 1 : 0; trail.style.strokeDashoffset = total * (1 - k);
    stops.forEach((el, i) => { if (k >= at[i] && !el.classList.contains('on')) { el.classList.add('on'); draw(el); } });
    if (k < 1) requestAnimationFrame(step); else svg.classList.remove('wait');
  };
  requestAnimationFrame(step);
}
function draw(el) {
  [...el.querySelectorAll('path, circle')].filter((x) => !x.hasAttribute('stroke-dasharray') && x.getAttribute('fill') !== 'currentColor').forEach((x, n) => { const len = x.getTotalLength(); if (len) x.animate([{ strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 }], { duration: 1100, delay: Math.min(n * 90, 500), easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' }); });
}
