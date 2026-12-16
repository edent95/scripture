// 小说页：画面固定在上面，字在下面滑，读到哪一段就演到哪一刻（和 App 同一套画，src/novel-film/ 从 App 同步）。
// 字永远不等画面：往下读就接着演，跳着读、往回读直接切过去。没有 JS 或载入失败时，页面照旧是首屏画加正文。
import { beatAt, createReel } from './novel-film/play.js';
import { makeCast, makeKit } from './novel-film/kit.js';

const stage = document.querySelector('.novel-stage');
const no = Number(stage?.dataset.no);
if (stage && no) start().catch((e) => { console.error('画面载入失败', e); document.documentElement.classList.remove('has-novel-film'); stage.remove(); });

async function start() {
  const m = await import(`./novel-film/ch${no}/index.js`);
  const film = m[`CH${no}`], beats = m[`BEATS${no}`] ?? (await import('./novel-film/ch1/beats.js')).BEATS1;
  const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 正文按 App 的分法排成一串块：*** 是分节，其余每段一块；每一刻从「含有那几个字」的那一段开始
  const paras = [...document.querySelectorAll('.novel > p')].filter((p) => !p.matches('.novel-hint, .novel-end'));
  const plain = paras.map((p) => (p.matches('.novel-break') ? '' : p.textContent.replace(/\s+/g, ' ').trim()));
  const at = beats.map((b) => { const w = b.at[lang], whole = plain.indexOf(w); return whole >= 0 ? whole : plain.findIndex((x) => x.includes(w)); });
  if (at.some((x) => x < 0)) throw new Error(`第 ${no} 章有一刻对不上正文：${beats[at.indexOf(-1)].at[lang]}`);

  const box = stage.querySelector('.novel-frame'), canvas = document.createElement('canvas'), paper = document.createElement('div');
  canvas.setAttribute('aria-hidden', 'true');
  paper.className = 'novel-paper';
  box.append(canvas, paper);
  stage.hidden = false;
  document.documentElement.classList.add('has-novel-film');
  const g = canvas.getContext('2d'), kit = makeKit(g), cast = makeCast(kit);
  const reel = createReel(film, beats, { still });
  const MELT = 26;
  let W = 0, H = 0, ratio = 1, dirty = true;
  const size = () => {
    const r = box.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height); ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * ratio; canvas.height = H * ratio; canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    reel.size(W, H, 0, MELT); dirty = true;
  };

  // 眼睛大约停在画面下面那块的 42% 处：那一行属于哪一段，就演到那一段的那一刻
  const reading = () => {
    const eye = stage.getBoundingClientRect().bottom + (innerHeight - stage.getBoundingClientRect().bottom) * 0.42;
    let k = 0;
    paras.forEach((p, i) => { if (p.getBoundingClientRect().top <= eye) k = i; });
    return beatAt(at, k);
  };
  let want = reading(), timer = 0;
  // 一下子滑过好几段时，等停稳了再切，不要一路闪
  const onScroll = () => { clearTimeout(timer); timer = setTimeout(() => { const b = reading(); if (b !== want) { want = b; reel.go(b); dirty = true; } }, 140); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', size);
  size();
  reel.go(want);

  let last = performance.now(), rest = 0, ink = '';
  const loop = (t) => {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (still && !dirty) return;
    rest += dt;
    if (reel.held && !dirty && rest < 0.03) return; // 停着等人读时只剩雨和火在动，隔帧画就够
    reel.step(rest); rest = 0; dirty = false;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); g.setTransform(ratio, 0, 0, ratio, 0, 0);
    reel.paint(kit, cast);
    const next = paperOf(reel.scene.ink, reel.cam, lang);
    if (next !== ink) { ink = next; paper.innerHTML = next; }
  };
  requestAnimationFrame(loop);
}

/** 纸上的字（App 的 Paper.tsx）：叠一层系统字体，跟着镜头放大缩小；返回 HTML，没变就不重画 */
function paperOf(raw, cam, lang) {
  if (!raw || !cam) return '';
  const r = (v) => Math.round(v * 40) / 40, n = r(raw.n), sink = r(raw.sink), a = r(raw.a ?? 1);
  if (n <= 0 || sink >= 1 || a <= 0) return '';
  const text = raw.t[lang], upTo = Math.ceil(text.length * n), lines = text.split('\n').length, z = cam.z;
  const size = (lang === 'zh' ? 34 : 24) * z * (raw.size ?? 1), tall = size * 1.4;
  const x = Math.round(cam.x + 195 * z), y = Math.round(cam.y + raw.y * z) - (tall * lines) / 2 + sink * 26 * z;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
  const font = raw.plain ? 'font-weight:700' : `font-family:${lang === 'zh' ? "'Kaiti SC','STKaiti','KaiTi',serif" : "'Bradley Hand','Segoe Print',cursive"}`;
  return `<p style="left:${x - 300}px;top:${y}px;opacity:${(1 - sink) * a};transform:rotate(-2deg) scale(${1 - sink * 0.14});color:${raw.color ?? '#2b2b33'};font-size:${size}px;line-height:${tall}px;${font}">${esc(text.slice(0, upTo))}${raw.hold ? `<span style="color:transparent">${esc(text.slice(upTo))}</span>` : ''}</p>`;
}
