// 《创世记》第 1 章，「讲成故事」的写法：没有主角，世界一样一样出现。从全黑到有光，再到海、山、草木、日月、鱼鸟、走兽、人。
// 每一天收在同一个海湾（shore）：同一个角度，天黑一回、亮一回，里面的东西一天比一天多。
// p 里的 cx、cy、z 是镜头；t 是一天里的时候：0 白天、1 傍晚、2 夜里、3 天亮；sw 为 1 时这一刻从 t 走到天亮。m 是直接换的段落。
import { TAU, cl, lerp, ease, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  deep: { cx: 200, cy: 150, z: 0.9, hover: 0, lum: 0, part: 0, sw: 0 },
  abyss: { cx: 200, cy: 140, z: 0.8 },
  vault: { cx: 200, cy: 150, z: 1.2, rise: 0 },
  rise: { cx: 200, cy: 150, z: 0.9, up: 0, rush: 0, dry: 0 },
  surf: { cx: 200, cy: 170, z: 1, dry: 1 },
  shore: { cx: 200, cy: 140, z: 0.9, t: 0, sw: 0, green: 0, grow: 0, sun: 0, life: 0, folk: 0, gold: 0 },
  soil: { cx: 200, cy: 184, z: 1.6, crack: 0, g: 0, many: 0 },
  branch: { cx: 200, cy: 90, z: 1.1, fr: 0, drop: 0 },
  sunup: { cx: 200, cy: 140, z: 1, up: 0 },
  night: { cx: 200, cy: 140, z: 1, up: 0, st: 0, ph: 0 },
  under: { cx: 200, cy: 140, z: 1, fish: 0, levi: 0 },
  back: { cx: 200, cy: 140, z: 1, hump: 0, birds: 0 },
  trees: { cx: 200, cy: 130, z: 1, t: 0, birds: 0 },
  meadow: { cx: 200, cy: 170, z: 1.2, m: 0, go: 0, t: 0 },
  crag: { cx: 200, cy: 140, z: 0.8 },
  floor: { cx: 90, cy: 190, z: 1.6 },
  mud: { cx: 200, cy: 160, z: 1.6, n: 0 },
  folk: { cx: 200, cy: 120, z: 0.8, t: 0, light: 0, here: 0, birds: 0, sit: 0 },
};
export const BEATS = chain(START, [
  ['起初，上帝创造了天和地', 'deep', 7, { cx: 200, cy: 130, z: 0.8 }],
  ['那时候还没有人', 'deep', 7, { cx: 420, cy: 178, z: 1.9 }],
  ['没有山，没有岸', 'abyss', 7, { cx: 200, cy: 150, z: 1.3 }],
  ['水上面压着一片黑暗', 'deep', 9, { cx: 200, cy: 128, z: 0.95, hover: 1 }],
  ['然后，有了第一句话', 'deep', 6, { cx: 200, cy: 146, z: 1.7, hover: 0.25 }],
  ['「要有光。」', 'deep', 5, { cx: 200, cy: 148, z: 2.4, hover: 0, lum: 0.16 }],
  ['就有了光', 'deep', 6, { cx: 200, cy: 128, z: 0.8, lum: 1 }],
  ['光从水的这一头', 'deep', 8, { cx: 250, cy: 178, z: 1.7 }],
  ['黑暗也还在', 'deep', 8, { cx: 200, cy: 130, z: 0.75, part: 1 }],
  ['他给它们起了名字', 'deep', 7, { cx: 214, cy: 146, z: 1.35 }],
  ['光退下去，水面暗了', 'deep', 9, { cx: 200, cy: 136, z: 0.85, part: 0, sw: 1 }],
  ['天亮了，还是只有水', 'vault', 7, { cx: 200, cy: 120, z: 0.95 }],
  ['水的中间要有一层穹苍', 'vault', 8, { cx: 200, cy: 196, z: 1.7, rise: 0.12 }],
  ['水的中间拱起来了', 'vault', 8, { cx: 200, cy: 100, z: 0.72, rise: 1 }],
  ['有的水留在下面', 'vault', 8, { cx: 40, cy: 110, z: 1.5 }],
  ['上帝把穹苍叫作', 'vault', 6, { cx: 250, cy: 60, z: 1.15 }],
  ['抬头，有天了', 'deep', 9, { cx: 200, cy: 120, z: 0.8, lum: 1, sw: 2 }],
  ['天底下的水要聚到一处', 'rise', 6, { cx: 230, cy: 150, z: 1.3 }],
  ['水动身了', 'rise', 7, { cx: 90, cy: 170, z: 1.7, rush: 1 }],
  ['水面上露出一个黑黑的尖', 'rise', 10, { cx: 220, cy: 104, z: 0.72, up: 1, rush: 1 }],
  ['上帝把干的地叫作', 'surf', 9, { cx: 190, cy: 160, z: 1.25 }],
  ['可是地上光秃秃的', 'shore', 7, { cx: 270, cy: 150, z: 1.25 }],
  ['泥上裂开一道小缝', 'soil', 8, { cx: 200, cy: 172, z: 2.6, crack: 1, g: 1 }],
  ['一个，十个，一大片', 'soil', 7, { cx: 200, cy: 150, z: 0.8, crack: 1, g: 1, many: 1 }],
  ['树上开了花', 'branch', 9, { cx: 206, cy: 96, z: 1.4, fr: 1 }],
  ['果子掉在地上', 'branch', 8, { cx: 214, cy: 246, z: 2, fr: 1, drop: 1 }],
  ['上帝看这也是好的', 'shore', 9, { cx: 220, cy: 134, z: 0.82, green: 1, grow: 1, sw: 1 }],
  ['天亮过三回，也黑过三回', 'shore', 7, { cx: 190, cy: 50, z: 1, green: 1, grow: 0, sw: 0, t: 0 }],
  ['天上那层穹苍里要有发光', 'shore', 7, { cx: 90, cy: 120, z: 1.5, green: 1, t: 2.2 }],
  ['先是大的那个', 'sunup', 9, { cx: 200, cy: 120, z: 0.85, up: 1 }],
  ['太阳走过整片天', 'shore', 7, { cx: 280, cy: 110, z: 0.95, green: 1, sun: 1, t: 1 }],
  ['小的那个出来了', 'night', 8, { cx: 200, cy: 130, z: 0.95, up: 1 }],
  ['又有了星星', 'night', 8, { cx: 210, cy: 40, z: 0.8, up: 1, st: 1 }],
  ['它们要作记号', 'night', 9, { cx: 200, cy: 68, z: 2.1, up: 1, st: 1, ph: 1 }],
  ['这是第四天', 'shore', 9, { cx: 200, cy: 124, z: 0.8, green: 1, sun: 1, sw: 1 }],
  ['太阳照着海，海里没有', 'under', 8, { cx: 200, cy: 90, z: 0.9 }],
  ['水里要涌出成群的活物', 'under', 6, { cx: 200, cy: 170, z: 1.5, fish: 0.05 }],
  ['水底下，有一点银光', 'under', 9, { cx: 200, cy: 146, z: 0.8, fish: 1 }],
  ['再往深处，有个影子', 'under', 9, { cx: 210, cy: 200, z: 0.72, fish: 0.5, levi: 1 }],
  ['它的背露出水面', 'back', 8, { cx: 210, cy: 140, z: 1, hump: 1 }],
  ['要有鸟在大地上方', 'back', 6, { cx: 200, cy: 60, z: 0.9 }],
  ['第一只鸟从浪尖上', 'back', 8, { cx: 200, cy: 104, z: 0.75, birds: 1 }],
  ['就赐福给它们', 'shore', 8, { cx: 130, cy: 124, z: 1.05, green: 1, sun: 1, life: 0.5 }],
  ['树林里头一回有了叫声', 'trees', 8, { cx: 206, cy: 112, z: 1.35, t: 2, birds: 1 }],
  ['草动了一下', 'meadow', 7, { cx: 214, cy: 190, z: 2.2, m: 0, go: 1 }],
  ['鹿跳出来', 'meadow', 8, { cx: 214, cy: 150, z: 0.95, m: 1, go: 1 }],
  ['狮子走到最高的石头上', 'crag', 8, { cx: 214, cy: 118, z: 1.35 }],
  ['贴着地面的也有', 'floor', 10, { cx: 330, cy: 186, z: 1.45 }],
  ['泥地上头一回有了脚印', 'mud', 8, { cx: 200, cy: 150, z: 0.85, n: 1 }],
  ['这一天，还没有过完', 'meadow', 6, { cx: 200, cy: 150, z: 0.8, m: 2, t: 0.45 }],
  ['海里满了，天上满了', 'shore', 7, { cx: 200, cy: 120, z: 0.75, green: 1, sun: 1, life: 1, t: 0.2 }],
  ['这一回，他说的是「我们要」', 'folk', 7, { cx: 250, cy: 206, z: 2, light: 0.25 }],
  ['我们要照着我们的形象', 'folk', 7, { cx: 200, cy: 84, z: 1, light: 0.95 }],
  ['光落在草地上', 'folk', 9, { cx: 200, cy: 160, z: 1.7, light: 1, here: 1 }],
  ['两个人站在齐腰深的草里', 'folk', 8, { cx: 200, cy: 96, z: 0.62, light: 0.2, here: 1 }],
  ['上帝赐福给他们', 'folk', 7, { cx: 204, cy: 158, z: 2, light: 0.8, here: 1 }],
  ['一群鸟从他们头顶飞过去', 'folk', 8, { cx: 250, cy: 124, z: 0.95, light: 0.25, here: 1, birds: 1 }],
  ['坡上的麦子黄了', 'branch', 8, { cx: 200, cy: 130, z: 0.95, fr: 2 }],
  ['野兽和鸟也有份', 'meadow', 8, { cx: 204, cy: 172, z: 1.2, m: 3, t: 0.7 }],
  ['第一天以前，这里只有', 'deep', 7, { cx: 200, cy: 140, z: 1.1, hover: 0.3 }],
  ['草地上坐着两个人', 'shore', 9, { cx: 214, cy: 136, z: 0.85, green: 1, sun: 1, life: 1, folk: 1, t: 1.5, gold: 1 }],
  ['这一回，写的是「非常好」', 'folk', 8, { cx: 200, cy: 160, z: 1.6, t: 1.7, here: 1, sit: 1 }],
  ['这是第六天', 'folk', 8, { cx: 200, cy: 100, z: 0.75, t: 2, here: 1, sit: 1 }],
  ['海的尽头又亮起一条线', 'folk', 9, { cx: 200, cy: 134, z: 1.15, t: 2.75, here: 1, sit: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const HEX = new Map(), rgbOf = (c) => { if (!HEX.has(c)) HEX.set(c, hex(c)); return HEX.get(c); };
const mix = (a, b, k) => { const p = rgbOf(a), q = rgbOf(b), u = cl(k); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], u)).toString(16).padStart(2, '0')).join(''); };
const tri = (a, b, c, k) => (k < 0.42 ? mix(a, b, k / 0.42) : mix(b, c, (k - 0.42) / 0.58));
const SKY = [['#2f74ad', '#6fafd0', '#bfdcd6', '#f4e6bf'], ['#2a2150', '#7a3f6e', '#e0784f', '#f9c66f'], ['#060a22', '#101a44', '#22306a', '#3d4c86'], ['#2c3c74', '#8a6a9a', '#f0a07c', '#ffe2a6'], ['#2f74ad', '#6fafd0', '#bfdcd6', '#f4e6bf']];
const at4 = (t) => { const u = cl(t, 0, 3.999), i = Math.floor(u); return [i, u - i]; };
const LATE = ['#4c84b6', '#9dc0c8', '#f3d9a0', '#ffe4a4'];
const skyAt = (t) => { const [i, k] = at4(t); if (i === 0) return SKY[0].map((c, n) => (k < 0.5 ? mix(c, LATE[n], k * 2) : mix(LATE[n], SKY[1][n], k * 2 - 1))); return SKY[i].map((c, n) => mix(c, SKY[i + 1][n], k)); };
const DIM = [0, 0.42, 0.8, 0.4, 0], SHADE = ['#3a2a4a', '#4a2348', '#0a1030', '#4a3560', '#3a2a4a'];
/** 东西在这个时候看起来的颜色 */
const tone = (c, t) => { const [i, k] = at4(t); return mix(c, mix(SHADE[i], SHADE[i + 1], k), lerp(DIM[i], DIM[i + 1], k)); };
const wrap = (x) => ((x % 1) + 1) % 1;

const NUDE = { him: { skin: '#a96f49', hair: '#2a1c1a', top: null, edge: '#a96f49', cloth: '#a96f49', shade: '#8f5c3c', sash: '#a96f49' }, her: { skin: '#b57c55', hair: '#3a221c', top: null, edge: '#b57c55', cloth: '#b57c55', shade: '#99653f', sash: '#b57c55', far: '#99653f' } };

const sets = (K) => {
  const { g } = K;
  const PAIR = { him: { ...NUDE.him }, her: { ...NUDE.her } }; // 和第 2、3 章同一个长相（站在齐腰的草里，她的长发盖住身前），只是颜色跟着天色走
  const S = bibleStage(K, PAIR);
  const dusk = (t) => { for (const [k, o] of [['him', NUDE.him], ['her', NUDE.her]]) { for (const c of ['skin', 'hair', 'top', 'edge', 'cloth', 'shade', 'sash']) if (o[c]) PAIR[k][c] = mix(o[c], tone(o[c], t), 0.5); PAIR[k].far = mix('#8f5c3c', tone('#8f5c3c', t), 0.5); } };
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, ridge, flat, above, rock, sheep } = S;
  /** 她的长发，和第 2、3 章同一种画法 */
  const hairOn = (x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, breath = 0 } = {}, front = 1, col = '#3a221c', shine = '#54342a') => put(x, y, k, () => {
    const hip = [-4 * sit, lerp(-47, -seat, sit)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], t = lean * 0.55 + nod, hd = [sh[0] + Math.sin(t) * 15, sh[1] - Math.cos(t) * 15], c = Math.cos(lean), s = Math.sin(lean);
    const at = (u, w) => [lerp(hip[0], sh[0], u) + c * w, lerp(hip[1], sh[1], u) + s * w], h = (a, b) => [hd[0] + a * Math.cos(t) - b * Math.sin(t), hd[1] + a * Math.sin(t) + b * Math.cos(t)];
    const curve = (p) => { g.beginPath(); g.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const q = p[(i + 1) % p.length]; g.quadraticCurveTo(...p[i], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } g.closePath(); g.fillStyle = col; g.fill(); };
    curve([h(-6, -6), h(-14, 2), at(1, -15), at(0.4, -15), at(-0.05, -11), at(0.1, -4), at(0.8, -6), h(-3, 8)]);
    if (front) { curve([h(-6, 4), at(1.18, 0), at(1.05, 13), at(0.7, 14.5), at(0.3, 12), at(-0.06, 9), at(-0.02, 0), at(0.3, -6), at(0.8, -9)]); limb([at(1, 5), at(0.6, 9), at(0.12, 5)], shine, 1.3); limb([at(1, -2), at(0.6, 2), at(0.1, -2)], shine, 1.3); }
  }, 0, face);
  const herAt = (x, y, o, t) => { person('her', x, y, o); hairOn(x, y, o, 1, PAIR.her.hair, mix('#54342a', tone('#54342a', t), 0.5)); if (o.h1 && o.h1[1] < -80) limb([[x + 5 * (o.face ?? 1), y - 76], [x + 16 * (o.face ?? 1), y - 76], [x + o.h1[0] * (o.face ?? 1), y + o.h1[1]]], PAIR.her.skin, 6); };
  const path = (f, c) => { g.beginPath(); f(); g.closePath(); g.fillStyle = c; g.fill(); };
  const shade = (y0, y1, cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };

  /** 水：n 层，越近越高、颜色越深。y0 是海平线 */
  const wy = (x, k, now, amp, y0) => y0 + k * 9 + k * k * 3.4 + (Math.sin(x * (0.03 - k * 0.0022) + now * (0.7 + k * 0.05) + k * 1.9) * (0.4 + k * 1.15) + Math.sin(x * (0.071 - k * 0.005) - now * 0.9 + k * 3) * (0.2 + k * 0.5)) * amp;
  const water = (now, { y0 = 150, n = 7, amp = 1, far, near, crest = 'rgba(255,255,255,.3)', from = 0, x0 = -1100, x1 = 1500 }) => {
    for (let k = from; k < n; k++) {
      const q = [[x0, 1100]]; for (let x = x0; x <= x1; x += 16) q.push([x, wy(x, k, now, amp, y0)]); q.push([x1, 1100]); poly(q, mix(far, near, k / (n - 1)));
      if (k) for (let m = 0; m < 26; m++) { const x = -500 + ((RN[m + k * 26] * 1400 + now * (4 + k)) % 1400), w = (7 + k * 3.4) * (0.6 + 0.4 * Math.sin(now + m)); limb([[x - w, wy(x - w, k, now, amp, y0) + 2 + k], [x, wy(x, k, now, amp, y0) + 1 + k * 0.6], [x + w, wy(x + w, k, now, amp, y0) + 2 + k]], crest, 0.8 + k * 0.28); }
    }
  };
  /** 光在水上铺的路，从海平线往下 */
  const road = (x, y0, a, now, c = '255,232,176', spread = 1) => { for (let n = 0; n < 26; n++) { const u = n / 25, w = (5 + u * 46 * spread) * (0.55 + 0.45 * Math.sin(now * 1.5 + n * 2.3)); limb([[x - w + Math.sin(n * 5) * 6 * u, y0 + 2 + u * u * 150], [x + w + Math.sin(n * 5) * 6 * u, y0 + 2 + u * u * 150]], `rgba(${c},${a * (0.85 - u * 0.5)})`, 1 + u * 3); } };
  /** 从 (x, y) 往外散的光，长长的楔形 */
  const beams = (x, y, r, a, now, c = '255,240,200', n = 15) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = -Math.PI * ((m + 0.5) / n) + Math.sin(now * 0.12 + m * 2) * 0.03, w = 0.028 + RN[m + 300] * 0.05, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); poly([[x, y], [x + Math.cos(t - w) * r, y + Math.sin(t - w) * r], [x + Math.cos(t + w) * r, y + Math.sin(t + w) * r]], q); } };
  /** 高处那层水：穹苍上面，隐隐约约地晃 */
  const upper = (v, now, a) => { if (a <= 0.01) return; lens(v, 0.12, () => { for (let n = 0; n < 34; n++) { const x = -500 + RN[n + 210] * 1400, y = -150 + RN[n + 250] * 120, w = 26 + RN[n] * 60; limb([[x - w, y + Math.sin(now * 0.5 + n) * 2], [x, y - 5 + Math.sin(now * 0.6 + n) * 3], [x + w, y + Math.sin(now * 0.5 + n + 1) * 2]], `rgba(225,242,250,${a * (0.2 - (y + 150) * 0.0013)})`, 2.6); } }); };
  const clouds = (v, now, t, a = 1) => lens(v, 0.16, () => { const S0 = skyAt(t); for (let n = 0; n < 7; n++) { const x = -420 + wrap((n * 0.29 + RN[n + 400] * 0.1) + now * 0.0025) * 1300, y = [70, 22, 96, 40, 8, 84, 54][n], k = 0.55 + RN[n + 410] * 0.75; put(x, y, k, () => { const bg = mix(S0[1], S0[2], y / 130), hi = mix(bg, mix('#ffffff', t < 1.5 ? '#ffb27a' : '#f7a99a', t < 0.4 ? 0 : 0.55), a), lo = mix(bg, mix(tone('#d3e2ea', t), '#c97f86', t < 0.4 ? 0 : 0.35), a); oval(4, 2, 62, 7, lo); for (const [u, q, r] of [[-34, -5, 15], [-12, -15, 21], [14, -11, 18], [36, -4, 13]]) oval(u, q, r * 1.2, r, lo); g.save(); g.beginPath(); g.rect(-90, -60, 180, 58); g.clip(); for (const [u, q, r] of [[-37, -9, 14], [-15, -20, 20], [11, -16, 16], [33, -8, 12]]) oval(u, q, r * 1.15, r, hi); g.restore(); }); } });
  const stars = (v, now, a, k = 1) => { if (a <= 0.01) return; lens(v, 0.1, () => { for (let n = 0; n < 150; n++) { const s = cl(k * 150 - n); if (s <= 0) break; const x = n < 3 ? [118, 300, 236][n] : -420 + RN[n] * 1240, y = n < 3 ? [64, 40, 96][n] : -170 + RN[n + 160] * 300, r = (n < 3 ? 2.2 : 0.5 + RN[n + 320] * 1.1) * s; oval(x, y, r, r, `rgba(244,240,255,${a * (0.62 + 0.36 * Math.sin(now * 1.5 + n * 2))})`); if (n % 17 < 1 || n < 3) { const q = r * 4.4; limb([[x - q, y], [x + q, y]], `rgba(244,240,255,${0.35 * a})`, 0.6); limb([[x, y - q], [x, y + q]], `rgba(244,240,255,${0.35 * a})`, 0.6); } } }); };
  /** 月亮：ph 0 圆，慢慢瘦成一牙，1 又圆 */
  const moon = (x, y, r, ph = 0, a = 1) => { glow(x, y, r * 6, 0.5 * a, '190,206,255'); oval(x, y, r, r, `rgba(62,74,128,${a})`); const lit = Math.abs(2 * cl(ph) - 1), side = ph < 0.5 ? -1 : 1, w = 2 * lit - 1; path(() => { for (let n = 0; n <= 24; n++) { const t = -Math.PI / 2 + (n / 24) * Math.PI; g.lineTo(x + side * Math.cos(t) * r, y + Math.sin(t) * r); } for (let n = 24; n >= 0; n--) { const t = -Math.PI / 2 + (n / 24) * Math.PI; g.lineTo(x - side * w * Math.cos(t) * r, y + Math.sin(t) * r); } }, `rgba(250,243,220,${a})`); if (lit > 0.9) for (const [u, q, s] of [[-0.3, -0.25, 0.2], [0.3, 0.2, 0.26], [-0.2, 0.42, 0.13], [0.35, -0.4, 0.1]]) oval(x + u * r, y + q * r, s * r, s * r * 0.9, `rgba(214,204,186,${0.6 * a * (lit - 0.9) * 10})`); };

  // ── 山、草、树 ──
  const PEAK = [[-300, 4], [-210, -6], [-150, -34], [-104, -52], [-70, -104], [-40, -128], [-6, -196], [14, -182], [44, -140], [66, -132], [104, -78], [150, -58], [196, -26], [250, 0]];
  const FACE = [[-6, -196], [14, -182], [44, -140], [66, -132], [104, -78], [150, -58], [196, -26], [250, 0], [92, 0], [62, -52], [30, -86], [16, -132]];
  /** 大山，山脚在 (x, y)；cs = [向光, 背光, 细缝] */
  const mount = (x, y, k, cs, snow = 0) => put(x, y, k, () => { poly([...PEAK, [340, 4], [340, 160], [-300, 160]], cs[0]); poly(FACE, cs[1]); for (const q of [[[-70, -104], [-52, -74], [-62, -40], [-40, -8]], [[-40, -128], [-22, -92], [-30, -60], [-6, -24]], [[44, -140], [52, -104], [84, -66], [96, -30]], [[104, -78], [118, -52], [150, -24]]]) limb(q, cs[2], 2.2); if (snow) poly([[-6, -196], [14, -182], [26, -164], [14, -168], [6, -156], [-6, -170], [-20, -160]], `rgba(255,250,240,${snow})`); });
  /** 这一层里，海平线 y0（在最近那一层）落在哪个高度 */
  const horizon = ({ cy, z }, d, y0) => { const k = 1 + (z - 1) * d; return ((y0 - cy) * z) / k + 138 + (cy - 138) * d; };
  /** 一排草，根在 yf(x) */
  const grass = (x0, x1, yf, h, now, cs, step = 7, seed = 0) => { for (let x = x0, i = seed; x < x1; x += step, i++) { const r = RN[i % 400], y = yf(x) + RN[(i + 97) % 400] * 5, w = Math.sin(now * 1.2 + x * 0.025) * h * 0.13 + (r - 0.5) * h * 0.4, hh = h * (0.6 + r * 0.6); poly([[x - 2.4, y + 3], [x + w * 0.4 - 0.9, y - hh * 0.55], [x + w, y - hh], [x + w * 0.4 + 1.6, y - hh * 0.5], [x + 2.4, y + 3]], cs[i % cs.length]); } };
  /** 树，三种：0 圆的 1 柏树 2 平顶的 3 棕榈 */
  const plant = (kind, x, y, k, now, t, fruit = 0) => { if (k < 0.03) return; const T = (c) => tone(c, t); if (kind === 3) { palmy(x, y, k, now, t); return; } put(x, y, k, () => {
    const s = Math.sin(now * 0.7 + x) * 1.6;
    if (kind === 1) { limb([[0, 0], [0, -20]], T('#5d4030'), 6); path(() => { g.moveTo(-13, -12); g.quadraticCurveTo(-17, -58, s, -116); g.quadraticCurveTo(17, -58, 13, -12); }, T('#2f6a4c')); path(() => { g.moveTo(0, -12); g.quadraticCurveTo(8, -58, s, -116); g.quadraticCurveTo(17, -58, 13, -12); }, T('#23553f')); return; }
    if (kind === 2) { limb([[0, 0], [-2, -40], [-20, -66]], T('#6b4a34'), 6); limb([[-2, -38], [18, -68]], T('#6b4a34'), 5); for (const [u, v, a, b, c] of [[-26, -70, 30, 11, '#4d7a3e'], [22, -74, 32, 12, '#4d7a3e'], [-2, -84, 40, 12, '#6a9a4a']]) oval(u + s, v, a, b, T(c)); return; }
    poly([[-6, 0], [-3.4, -46], [4, -46], [7, 0]], T('#6b4a34')); limb([[0, -36], [-17, -58]], T('#6b4a34'), 4.4); limb([[1, -38], [18, -60]], T('#6b4a34'), 4.4);
    for (const [u, v, r, c] of [[-23, -62, 20, '#3d7a45'], [24, -64, 20, '#35703f'], [0, -84, 25, '#5c9a4c'], [-13, -70, 19, '#4c8a48'], [15, -72, 18, '#468444']]) oval(u + s, v, r * 1.12, r, T(c));
    oval(-6 + s, -92, 11, 7, T('#86b85a')); if (fruit) for (let n = 0; n < 9; n++) oval(-34 + RN[n + 40] * 68 + s, -88 + RN[n + 60] * 40, 3.4, 3.4, T('#d8482f'));
  }); };
  const palmy = (x, y, k, now, t) => put(x, y, k, () => { path(() => { g.moveTo(-5, 0); g.quadraticCurveTo(0, -50, 10, -94); g.lineTo(15, -93); g.quadraticCurveTo(8, -48, 6, 0); }, tone('#8a6442', t)); for (let n = 0; n < 9; n++) { const q = Math.PI + (n / 8) * Math.PI, w = Math.sin(now * 0.9 + n) * 2, ex = 12 + Math.cos(q) * 46 + w, ey = -94 + Math.sin(q) * 20 + Math.abs(Math.cos(q)) * 24; path(() => { g.moveTo(12, -94); g.quadraticCurveTo(12 + Math.cos(q) * 24, -108 + Math.sin(q) * 16, ex, ey); g.quadraticCurveTo(12 + Math.cos(q) * 22, -98 + Math.sin(q) * 8, 12, -94); }, tone(n % 2 ? '#4f8a5a' : '#3d7049', t)); } });

  // ── 活物 ──（头都朝右，脚在 y=0；c 可给单色当剪影）
  const leg = (x, y0, now, go, ph, c, w, l = 1) => { const q = go ? Math.sin(now * 5 * go + ph) * 8 : 0; limb([[x, y0], [x + q * 0.3 + 1.5 * l, y0 / 2], [x + q, -1]], c, w); };
  const deer = (x, y, k, now, { face = 1, t = 0, jump = 0, down = 0, horns = 1 } = {}) => put(x, y, k, () => {
    const c = tone('#b9783f', t), d = tone('#8f5a30', t), e = tone('#f1e2c4', t), r = jump ? -0.16 : 0; g.save(); g.rotate(r);
    if (jump) { limb([[-17, -44], [-34, -34], [-46, -18]], d, 3.6); limb([[-13, -42], [-30, -28], [-40, -10]], c, 3.8); limb([[17, -44], [32, -34], [24, -22]], d, 3.6); limb([[19, -46], [38, -38], [32, -24]], c, 3.8); } else { for (const [u, q, p] of [[-15, d, 0], [13, d, 2.6]]) leg(u, -36, now, 0, p, q, 3.6); for (const [u, q, p] of [[-19, c, 1], [18, c, 3.4]]) leg(u, -36, now, 0, p, q, 3.9); }
    path(() => { g.moveTo(-25, -48); g.quadraticCurveTo(-4, -57, 20, -53); g.quadraticCurveTo(29, -44, 20, -34); g.quadraticCurveTo(0, -28, -21, -34); g.quadraticCurveTo(-29, -40, -25, -48); }, c); oval(-26, -47, 4.4, 5, e, 0.4); path(() => { g.moveTo(-14, -33); g.quadraticCurveTo(2, -27, 16, -33); g.quadraticCurveTo(2, -34, -14, -33); }, e);
    const h = down ? [44, -10] : [34, -78]; poly(down ? [[14, -52], [25, -40], [44, -14], [38, -8]] : [[12, -52], [25, -40], [37, -72], [28, -80]], c);
    put(h[0], h[1], 1, () => { poly([[-7, -5], [2, -7], [16, 1], [15, 5], [2, 7], [-7, 5]], c); oval(15, 3, 2.2, 2, tone('#3a2a22', t)); poly([[-5, -5], [-14, -11], [-8, -1]], d); if (horns) for (const o of [0, 5]) { limb([[-2 + o * 0.5, -6], [-8 + o, -18], [-3 + o, -30]], e, 2); limb([[-7 + o, -17], [1 + o, -22]], e, 1.7); limb([[-5 + o, -25], [-12 + o, -31]], e, 1.7); } }, down ? 0.95 : 0.12);
    g.restore();
  }, 0, face);
  const ox = (x, y, k, now, { face = 1, t = 0, go = 0, down = 0, c0 = '#8a5236' } = {}) => put(x, y, k, () => {
    const c = tone(c0, t), d = tone(mix(c0, '#2a1a1a', 0.32), t), e = tone('#f1e2c4', t); leg(-21, -34, now, go, 0, d, 7); leg(16, -34, now, go, 2.6, d, 7); leg(-27, -34, now, go, 3.1, c, 7.4); leg(22, -34, now, go, 5.6, c, 7.4);
    path(() => { g.moveTo(-36, -56); g.quadraticCurveTo(-8, -58, 10, -66); g.quadraticCurveTo(30, -68, 36, -52); g.quadraticCurveTo(34, -30, 18, -27); g.quadraticCurveTo(-6, -21, -30, -28); g.quadraticCurveTo(-41, -40, -36, -56); }, c); limb([[-36, -54], [-43, -36], [-41, -20]], d, 2.6); oval(-41, -17, 2.6, 5, d);
    const hx = down ? 52 : 50, hy = down ? -14 : -58; poly([[24, -64], [34, -36], [hx + 2, hy + 8], [hx - 6, hy - 7]], c); put(hx, hy, 1, () => { poly([[-9, -8], [3, -9], [16, 3], [15, 10], [3, 9], [-7, 6]], c); oval(14, 7, 4, 4, tone('#e0b8a0', t)); g.beginPath(); g.moveTo(-3, -8); g.quadraticCurveTo(4, -20, 14, -19); g.strokeStyle = e; g.lineWidth = 3; g.stroke(); poly([[-7, -6], [-17, -8], [-9, 0]], d); }, down ? 0.7 : 0.1);
  }, 0, face);
  const lion = (x, y, k, now, { face = 1, t = 0, down = 0 } = {}) => put(x, y, k, () => {
    const c = tone('#d9a14e', t), d = tone('#b47e36', t), m = tone('#8a4a22', t), m2 = tone('#a85e2a', t), w = Math.sin(now * 1.1) * 3; limb([[-36, -48], [-52, -42], [-56, -24 + w], [-64, -28 + w]], d, 3.4); oval(-65, -29 + w, 5.4, 4.4, m);
    leg(-22, -30, now, 0, 0, d, 7.4); leg(15, -30, now, 0, 2, d, 7.4); leg(-30, -30, now, 0, 3, c, 8); leg(23, -30, now, 0, 5, c, 8); for (const u of [-28, 25]) oval(u, -2.4, 6.4, 3.4, c);
    path(() => { g.moveTo(-38, -50); g.quadraticCurveTo(-8, -58, 22, -60); g.quadraticCurveTo(34, -48, 26, -30); g.quadraticCurveTo(-2, -22, -30, -28); g.quadraticCurveTo(-42, -36, -38, -50); }, c);
    const hx = down ? 48 : 36, hy = down ? -24 : -68; if (down) limb([[22, -46], [40, -30]], m, 26); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU, r = 18 + (n % 2) * 3; oval(hx - 3 + Math.cos(q) * r * 0.72, hy + 2 + Math.sin(q) * r * 0.86, 9.4, 9.4, n % 2 ? m : m2); } oval(hx - 3, hy + 2, 16, 18, m);
    put(hx + 3, hy, 1, () => { oval(-2, -12, 4, 4, c); oval(0, 0, 11, 12, c); poly([[3, -4], [15, 1], [15, 8], [4, 11]], tone('#ecc684', t)); oval(15, 2.6, 2.8, 2.2, tone('#3a2420', t)); }, down ? 0.75 : 0.05);
  }, 0, face);
  const elephant = (x, y, k, now, { face = 1, t = 0 } = {}) => put(x, y, k, () => { const c = tone('#8f8a94', t), d = tone('#6f6a78', t), w = Math.sin(now * 0.9) * 3; for (const [u, q] of [[-22, d], [16, d], [-31, c], [24, c]]) limb([[u, -36], [u, -5]], q, 13); path(() => { g.moveTo(-44, -40); g.quadraticCurveTo(-46, -84, -6, -84); g.quadraticCurveTo(20, -86, 34, -72); g.lineTo(34, -30); g.quadraticCurveTo(-6, -22, -40, -30); }, c); limb([[-44, -58], [-50, -34]], d, 3); oval(42, -70, 17, 18, c); limb([[54, -66], [62, -40], [58 + w, -14], [64 + w, -8]], c, 8); limb([[52, -56], [66, -48], [73, -52]], tone('#f6eeda', t), 3.6); oval(33, -66, 12, 17, d, 0.15); }, 0, face);
  const bird = (x, y, k, f, c, face = 1) => put(x, y, k, () => { const u = Math.sin(f) * 13; path(() => { g.moveTo(-3, 0); g.quadraticCurveTo(-12, -9 - u * 0.7, -25, -4 - u); g.quadraticCurveTo(-11, -2 - u * 0.4, 3, 3); }, c); path(() => { g.moveTo(-3, 1); g.quadraticCurveTo(6, -9 - u * 0.7, 21, -5 - u); g.quadraticCurveTo(10, -1 - u * 0.3, 5, 3); }, c); oval(1, 1, 7.6, 2.8, c); poly([[8, 0], [13.6, 1.4], [8, 2.8]], c); poly([[-6, 0], [-13, -2], [-13, 4]], c); }, 0, face);
  const fish = (x, y, k, c, now, face = 1, belly) => put(x, y, k, () => { const q = Math.sin(now * 7 + x) * 2.4; path(() => { g.moveTo(13, 0); g.quadraticCurveTo(2, -8.4, -11, 0); g.quadraticCurveTo(2, 7.4, 13, 0); }, c); if (belly) path(() => { g.moveTo(13, 0); g.quadraticCurveTo(2, 7.4, -11, 0); g.quadraticCurveTo(2, 2.6, 13, 0); }, belly); poly([[-9, 0], [-18, -5.6 + q], [-15.4, q * 0.5], [-18, 5.6 + q]], c); }, 0, face);
  const flock = (n, x, y, w, h, now, c, k = 0.6, seed = 0) => { for (let m = 0; m < n; m++) bird(x + (RN[m + seed] - 0.5) * w + Math.sin(now * 0.5 + m) * 8, y + (RN[m + seed + 60] - 0.5) * h + Math.sin(now * 0.8 + m * 2) * 5, k * (0.7 + RN[m + seed + 120] * 0.6), now * (6 + RN[m] * 2) + m * 2, c); };

  /** 一刻里走到第几个时候 */
  const hour = (p, B, s) => (B.p.sw === 1 ? lerp(p.t ?? 0, 3.45, ramp(s, 0.8, B.dur - 0.8)) : p.t);
  /** 天，带日月星；sun 0 表示日月还没造 */
  const heaven = (v, now, t, sun = 0, y0 = 158) => {
    wash(skyAt(t), -150, y0 + 6); const [i, k] = at4(t), nt = [0, 0.12, 1, 0.1, 0], n = lerp(nt[i], nt[i + 1], k);
    if (!sun) { const a = 1 - n; if (a > 0.02) { g.save(); g.translate(200, y0 - 6); g.scale(2.6, 0.7); glow(0, 0, 200, 0.75 * a, t > 0.6 && t < 3.6 ? '255,206,140' : '255,248,216'); g.restore(); } upper(v, now, 0.9 * (1 - n * 0.6)); if (n < 0.95) clouds(v, now, t, 0.85 * (1 - n)); return; }
    stars(v, now, n); upper(v, now, 0.5 * (1 - n)); const late = () => n < 0.95 && clouds(v, now, t, 0.9 * (1 - n));
    lens(v, 0.1, () => {
      if (t < 1.25) { const u = cl(t / 1.2), x = lerp(236, 352, u), y = lerp(10, 190, u * u), r = lerp(17, 25, u); glow(x, y, r * 8, 0.65, '255,226,150'); oval(x, y, r, r, mix('#fff3c8', '#ffb25a', u)); }
      if (t > 1.3 && t < 3.2) { const u = cl((t - 1.3) / 1.9), a = Math.sin(Math.PI * u); moon(lerp(40, 330, u), 120 - 104 * a, 15, 0, cl(a * 3)); }
      if (t > 2.7) { const u = cl((t - 2.7) / 1), x = lerp(56, 84, u), y = lerp(186, 96, u); glow(x, y, 190, 0.8, '255,212,140'); oval(x, y, 23, 23, '#ffe6a8'); }
    }); late();
  };

  // ── 海湾：每天收在这里 ──
  const coast = (y) => 176 - (y - 160) * 0.7 + 13 * Math.sin((y - 160) * 0.05); // 岸线：海在左、地在右
  const TREES = Array.from({ length: 44 }, (_, n) => { const y = 170 + (n / 43) ** 1.5 * 74; return [y, coast(y) + 26 + RN[n + 130] * (n < 16 ? 620 : 560), [0, 2, 0, 1, 0, 3, 1][n % 7], (y - 150) / 96]; });
  const bay = ({ now, p: P0, B, s }) => {
    const p = { ...P0, sun: B.p.sun, life: B.p.life, folk: B.p.folk, gold: B.p.gold };
    const v = cam(p, now), t = hour(p, B, s), T = (c) => tone(c, t), gr = B.p.grow ? p.green : B.p.green, [i, k0] = at4(t), glare = lerp([0.3, 0.5, 0, 0.6, 0.3][i], [0.3, 0.5, 0, 0.6, 0.3][i + 1], k0);
    heaven(v, now, t, p.sun);
    lens(v, 0.4, () => { const h = horizon(v, 0.4, 158); mount(330, h + 2, 0.6, [T(mix('#a58a78', '#7f9a80', gr)), T(mix('#86695f', '#5f8070', gr)), T(mix('#6f564e', '#4f6c60', gr))], 0.5 * (1 - cl(t < 2 ? t : 4 - t) * 0.6)); mount(560, h + 3, 0.5, [T(mix('#a88f7c', '#88a285', gr)), T(mix('#8a7064', '#688a76', gr)), T('#75655c')], 0.3); });
    lens(v, 1, () => {
      water(now, { y0: 158, far: T(p.sun ? '#4f9ab8' : '#6aa6b8'), near: T('#1f5c86'), crest: `rgba(240,250,250,${t > 1.4 && t < 2.8 ? 0.16 : 0.42})`, amp: 0.8 });
      if (p.sun) { if (t > 1.3 && t < 3) road(110, 158, 0.55 * Math.sin(Math.PI * cl((t - 1.3) / 1.7)), now, '226,232,255', 0.7); if (t > 2.8) road(70, 158, 0.75 * cl((t - 2.8) * 3), now); } else if (glare) road(90, 158, 0.32 * glare, now, '255,244,214', 1.6);
      if (p.life > 0.02) for (let n = 0; n < 5; n++) { const u = wrap(now * 0.16 + n * 0.23); if (u < 0.5) { const q = u * 2, x = -40 + n * 44 + q * 26, y = 196 + (n % 3) * 17 - Math.sin(Math.PI * q) * 24; g.save(); g.translate(x, y); g.rotate(lerp(-0.9, 0.9, q)); fish(0, 0, 0.62, T('#cfe0ea'), now, 1, T('#ffffff')); g.restore(); } }
      const edge = []; for (let y = 160; y <= 420; y += 6) edge.push([coast(y) + Math.sin(now * 0.9) * 3 * (y - 150) / 90, y]);
      for (const [o, c, w] of [[-9, 'rgba(235,248,246,.35)', 3], [-3, 'rgba(250,255,252,.8)', 4]]) limb(edge.map(([x, y]) => [x + o * (y - 130) / 60, y]), c, w);
      poly([...edge.map(([x, y]) => [x - (y - 160) * 0.05, y]), [1900, 420], [1900, 160], [420, 158]], T('#d9bd8c'));
      const land = edge.map(([x, y]) => [x + 10 + (y - 160) * 0.26 + Math.sin(y * 0.13) * 3, y]); poly([...land, [1900, 420], [1900, 156], [560, 154], [340, 157]], T(mix('#a98a6a', '#7faa58', gr)));
      poly([[land[3][0] + 60, 178], [340, 172], [620, 178], [1900, 170], [1900, 420], [land[24][0] + 70, 420], [land[12][0] + 74, 232]], T(mix('#97775a', '#6a9a4c', gr)));
      if (gr < 0.98) fade(1 - gr, () => { for (let n = 0; n < 26; n++) { const y = 176 + RN[n + 30] * 70, x = coast(y) + 50 + RN[n + 70] * 480; rock(x, y, 0.2 + (y - 170) / 160, T('#8f7660'), T('#6f5848')); } });
      const herd = [];
      if (p.life > 0.6) { const a = ease((p.life - 0.6) * 2.5); herd.push([206, () => a > 0.5 && elephant(412, 206, 0.42, now, { face: -1, t })], [212, () => a > 0.5 && deer(284, 212, 0.44, now, { t, down: 1 })], [214, () => a > 0.5 && deer(322, 214, 0.42, now, { t, face: -1, horns: 0 })], [226, () => a > 0.5 && ox(376, 226, 0.5, now, { t, down: 1 })], [232, () => a > 0.5 && ox(446, 232, 0.54, now, { t, face: -1, c0: '#d8c4a4' })], [204, () => a > 0.5 && sheep(252, 204, 0.4, now, T('#f2ead9'))]); }
      if (p.folk > 0.5) herd.push([238, () => { dusk(t); herAt(252, 240, { k: 0.4, sit: 1, seat: 6, face: -1 }, t); person('him', 228, 240, { k: 0.4, sit: 1, seat: 6, face: -1, nod: -0.15 }); }]);
      const items = TREES.map(([y, x, kind, k], n) => [y, () => { if (p.folk > 0.5 && y > 214 && x < 330) return; if (p.life > 0.6 && y > 196 && x < 470) return; plant(kind, x, y, k * 0.72 * ease(cl(gr * 2 - n / 44)), now, t, p.gold); }]);
      [...items, ...herd].sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
      if (gr > 0.05) { const G = ['#5c8f42', '#7cb254', '#4a7c3c'].map(T); grass(150, 760, (x) => 252 + (x > 300 ? 0 : (300 - x) * 0.12), 26 * gr, now, G, 6); if (p.gold < 0.5) for (let n = 0; n < 22; n++) oval(170 + RN[n + 90] * 420, 236 + RN[n + 20] * 16, 2.2 * gr, 2.2 * gr, T(['#f6e08a', '#f2f0e6', '#e87a6a'][n % 3])); else for (let x = 330, n = 0; x < 900; x += 8, n++) { const y = 258 + RN[n % 300] * 8, h = 34 + RN[(n + 40) % 300] * 12, w = Math.sin(now * 1.2 + x * 0.03) * 4; limb([[x, y], [x + w * 0.4, y - h * 0.5], [x + w, y - h]], T(n % 2 ? '#d8a83e' : '#e6bd58'), 2.2); oval(x + w, y - h - 3, 2.4, 5.6, T('#f0cf74'), 0.2); } }
    });
    if (p.life > 0.02 && (t < 1.35 || t > 3)) lens(v, 0.6, () => fade(cl(p.life * 4), () => { flock(9, 120 + ((now * 6) % 60), 66, 190, 56, now, T('#fbf6ea'), 0.62); flock(6, 330, 36, 160, 40, now, T('#e8dcc8'), 0.42, 200); }));
  };

  // ── 地上的草坡 ──
  const slope = (v, now, t, hills = ['#8fb08a', '#6f9a70']) => { heaven(v, now, t, 1); lens(v, 0.35, () => { mount(330, 190, 0.5, [tone('#8fa890', t), tone('#6f8f80', t), tone('#5f7c70', t)], 0.4); ridge(186, 24, tone(hills[0], t), 0.012, 2); }); lens(v, 0.6, () => { ridge(198, 14, tone(hills[1], t), 0.016, 5); for (let n = 0; n < 16; n++) plant([0, 1, 2, 0][n % 4], -240 + n * 62 + RN[n] * 30, 200 + RN[n + 9] * 6, 0.34 + RN[n + 5] * 0.16, now, t); }); };
  const GREENS = ['#5c8f42', '#7cb254', '#4a7c3c'];

  return {
    /** 深水：黑 → 光。sw 1：光退下去再亮起来；sw 2：第二天，头上有了穹苍 */
    deep({ s, now, p, B }) {
      const v = cam(p, now), sw = B.p.sw, u = sw ? ramp(s, 0.6, B.dur - 1) : 0, dip = sw ? Math.sin(Math.PI * u) ** 0.8 : 0, l = p.lum * (1 - Math.min(1, 1.06 * dip)), H = 150;
      wash([tri('#0c1536', '#142456', sw === 2 ? '#3a86b4' : '#5f9ec4', l), tri('#142148', '#4a4f86', '#a9cfd4', l), tri('#1e2f60', '#d58e62', '#ffe9b8', l), tri('#283b70', '#ffd394', '#fffbe8', l)], -170, H + 4);
      if (sw === 2) { upper(v, now, 1.3 * l); lens(v, 0.12, () => { for (const [o, a, w] of [[0, 0.55, 5], [9, 0.25, 2]]) { g.beginPath(); g.ellipse(200, 190, 470 - o * 2, 262 - o, 0, Math.PI, TAU); g.strokeStyle = `rgba(240,250,252,${a * l})`; g.lineWidth = w; g.stroke(); } }); }
      // 光没有太阳：从海平线整片亮起来
      if (l > 0.01) lens(v, 0.4, () => { const w = lerp(0.35, 2.8, l); g.save(); g.translate(200, H); g.scale(w, lerp(0.07, 0.9, l)); glow(0, 0, 210, 1.1 * Math.min(1, l * 4), '255,246,214'); g.restore(); beams(200, H + 4, 520, 0.75 * cl(l * 1.6) * (sw === 2 ? 0.3 : 1), now); });
      lens(v, 1, () => {
        if (l > 0.005 && l < 0.5) { g.save(); g.translate(200, H); g.scale(1, 0.035); glow(0, 0, 420, 1.4 * cl(l * 7), '255,250,228'); g.restore(); }
        water(now, { y0: H, far: tri('#1a2b5a', '#7f7a96', '#a8cfcb', l), near: tri('#091230', '#14305e', '#1f6a92', l), crest: l > 0.3 ? `rgba(255,250,230,${0.5 * l})` : `rgba(130,156,215,${0.46 + 0.14 * p.hover + l * 0.6})`, amp: 1.25 });
        if (l > 0.02) road(200, H, 0.8 * cl(l * 3), now, '255,247,220', lerp(0.3, 1.9, l));
      });
      if (p.hover > 0.01) lens(v, 0.9, () => { // 盘旋的风：没有形体，只有掠过水面的长长的气流
        g.save(); g.translate(200, 118); g.scale(2, 0.55); glow(0, 0, 150, 0.34 * p.hover, '150,176,236'); g.restore();
        for (let n = 0; n < 22; n++) { const rx = 70 + RN[n] * 150, ry = 5 + RN[n + 30] * 20, ox = 200 + (RN[n + 150] - 0.5) * 420, cy = 70 + RN[n + 60] * 74, t0 = now * (0.55 + RN[n + 90] * 0.35) + n * 1.7, len = 1.1 + RN[n + 120] * 1.1; for (let j = 0; j < 14; j++) { const a = t0 + (j / 14) * len, b = t0 + ((j + 1) / 14) * len, d = 0.6 + 0.4 * Math.sin(a); limb([[ox + Math.cos(a) * rx, cy + Math.sin(a) * ry], [ox + Math.cos(b) * rx, cy + Math.sin(b) * ry]], `rgba(206,220,255,${0.62 * p.hover * d * Math.sin(Math.PI * ((j + 0.5) / 14))})`, 0.7 + 2.2 * (j / 14) * d); } }
      });
      if (p.part > 0.01) { const e = lerp(620, 206, p.part), q = g.createLinearGradient(e - 60, 0, e + 70, 0); q.addColorStop(0, 'rgba(10,18,46,0)'); q.addColorStop(0.5, 'rgba(10,18,46,.72)'); q.addColorStop(1, 'rgba(10,18,46,.96)'); g.fillStyle = q; g.fillRect(e - 60, -900, 2200, 2200); lens(v, 1, () => { for (let n = 0; n < 22; n++) { const x = 260 + RN[n] * 300, y = 160 + RN[n + 40] * 80; limb([[x - 12, y], [x, y - 1.5], [x + 12, y]], `rgba(120,146,205,${0.3 * p.part})`, 1.2); } }); }
    },

    /** 往水里沉：深，看不到底 */
    abyss({ s, now, p, B }) {
      const v = cam(p, now), d = B.dur > 0 ? s / B.dur : 0; g.fillStyle = shade(-140, 330, [mix('#1d3364', '#182b58', d), mix('#142650', '#112046', d), '#0b1635']); g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 0.6, () => { for (let n = 0; n < 34; n++) { const y = 340 - wrap(RN[n + 5] + d * 0.55) * 600, x = -420 + RN[n + 35] * 1240, w = 60 + RN[n + 65] * 110, q = []; for (let j = 0; j <= 10; j++) q.push([x + (j / 5 - 1) * w, y + Math.sin(j * 0.7 + now * 0.6 + n) * 7]); for (let j = 0; j < 10; j++) limb([q[j], q[j + 1]], `rgba(104,142,210,${0.42 * (1 - d * 0.4) * Math.sin(Math.PI * ((j + 0.5) / 10))})`, 2.6); } });
      lens(v, 1, () => { for (let n = 0; n < 60; n++) { const y = 340 - wrap(RN[n] + d * (0.7 + RN[n + 60]) + now * 0.008) * 560, r = 0.7 + RN[n + 120] * 2; oval(-420 + RN[n + 180] * 1240 + Math.sin(now * 0.5 + n) * 6, y, r, r * (1 + 2.4 * (1 - d)), `rgba(150,182,232,${0.42 * (1 - d * 0.5)})`); } });
    },

    /** 水的中间升起一层顶 */
    vault({ now, p }) {
      const v = cam(p, now), CX = 200, B0 = 214, RX = 300, RY = 220 * p.rise, dome = (x) => (Math.abs(x - CX) < RX ? RY * Math.sqrt(1 - ((x - CX) / RX) ** 2) : 0);
      wash(['#0f3f68', '#1d6590', '#2f86ac', '#4a9fbd'], -160, 230); glow(200, -150, 420, 0.55, '200,240,250');
      lens(v, 0.5, () => { for (let n = 0; n < 7; n++) { const x = -160 + n * 120 + Math.sin(now * 0.3 + n) * 12; poly([[x, -400], [x + 40, -400], [x + 130, 420], [x + 20, 420]], 'rgba(200,238,248,.07)'); } });
      lens(v, 1, () => {
        if (p.rise > 0.02) {
          g.save(); g.beginPath(); g.ellipse(CX, B0, RX, RY, 0, Math.PI, TAU); g.closePath(); g.clip(); g.fillStyle = shade(B0 - RY, B0, ['#8cc8dc', '#cfe8e2', '#fff3cf']); g.fillRect(CX - RX, B0 - RY, RX * 2, RY + 4); g.save(); g.translate(CX, B0); g.scale(1.7, 0.6); glow(0, 0, 170, 0.8, '255,250,226'); g.restore();
          for (let n = 0; n < 9; n++) { const x = CX - 250 + ((n * 67 + now * 4) % 500), y = B0 - RY * (0.3 + RN[n] * 0.35); oval(x, y, 30, 4, 'rgba(255,255,250,.5)'); oval(x + 10, y - 4, 17, 5, 'rgba(255,255,250,.45)'); } g.restore();
        }
        // 上面的水：短短的波纹，贴着顶被抬起来
        for (let n = 0; n < 130; n++) { const x = -420 + RN[n] * 1240, d = 8 + RN[n + 140] * 330, y = B0 - dome(x) - d * (1 - (0.45 * dome(x)) / 330), w = 9 + RN[n + 280] * 17, y1 = B0 - dome(x - w) - d * (1 - (0.45 * dome(x - w)) / 330), y2 = B0 - dome(x + w) - d * (1 - (0.45 * dome(x + w)) / 330), q = Math.sin(now * 0.9 + n) * 2.4; limb([[x - w, y1 + q], [x, y - 3 + q], [x + w, y2 + q]], `rgba(214,242,250,${0.18 + RN[n + 70] * 0.28})`, 1.6 + RN[n + 5] * 1.6); }
        if (p.rise > 0.02) {
          for (const [o, c, w] of [[5, 'rgba(20,74,110,.55)', 12], [2, '#dff3f4', 6], [-2, 'rgba(255,255,255,.9)', 1.8]]) { g.beginPath(); g.ellipse(CX, B0, RX + o, RY + o, 0, Math.PI, TAU); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
          for (let n = 0; n < 46; n++) { const x = CX - RX + 8 + RN[n + 11] * (RX * 2 - 16), u = wrap(now * 0.5 + RN[n + 51]), a = (1 - p.rise) * 0.9 * Math.sin(Math.PI * u); if (a > 0.02) oval(x, B0 - dome(x) + 6 + u * u * 90 * p.rise + 3, 2, 5, `rgba(235,250,252,${a})`); }
        }
        water(now, { y0: B0 - 2, n: 6, far: '#5fb0c4', near: '#134a72', crest: 'rgba(235,250,250,.42)', amp: 0.8 + 1.6 * p.rise * (1 - p.rise) });
      });
    },

    /** 水往一边退，山从水里出来 */
    rise({ s, now, p, B }) {
      const v = cam(p, now), u = B.p.up ? ramp(s, 0.2, B.dur - 1.6) : 0, z = lerp(2.1, 1, u), vv = B.p.up ? { cx: lerp(212, v.cx, u), cy: lerp(142, v.cy, u), z: v.z * z } : v;
      heaven(vv, now, 0, 0); const wet = 1 - 0.35 * u, R = (c) => mix(c, '#2a2c38', wet * 0.55);
      lens(vv, 0.62, () => { const o = (1 - ramp(u, 0.3, 1)) * 170 + 6; mount(-60, 172 + o, 0.62, [R('#9a8070'), R('#7c6258'), R('#5f4a44')]); mount(470, 172 + o, 0.8, [R('#9a8070'), R('#7c6258'), R('#5f4a44')]); });
      lens(vv, 1, () => {
        const o = lerp(214, 0, u); mount(216, 174 + o, 1.02, [R('#a88468'), R('#7d5c4c'), R('#574038')]);
        // 从山上流下去的水
        if (u > 0.02) for (const [q, w] of [[[[-6, -190], [-24, -120], [-20, -70], [-46, -20], [-60, 20]], 7], [[[8, -184], [22, -130], [18, -84], [44, -40], [40, 20]], 8], [[[-66, -100], [-78, -60], [-104, -20], [-112, 20]], 6], [[[70, -130], [92, -76], [96, -30], [118, 20]], 6], [[[118, -72], [146, -36], [160, 20]], 5]]) {
          const pts = q.map(([x, y]) => [216 + x * 1.02, 174 + o + y * 1.02]), a = 1 - 0.45 * ramp(u, 0.7, 1); limb(pts, `rgba(206,232,238,${0.62 * a})`, w); limb(pts, `rgba(250,255,255,${0.75 * a})`, w * 0.4);
          for (let n = 0; n < 7; n++) { const t = wrap(now * 0.7 + n / 7) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(t)), f = t - i, x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f); { const [dx, dy] = [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]], dl = Math.hypot(dx, dy); limb([[x, y], [x + (dx / dl) * 9, y + (dy / dl) * 9]], `rgba(255,255,255,${0.7 * a})`, w * 0.55); } }
        }
        water(now, { y0: 158, far: '#7fb2be', near: '#1d587e', crest: 'rgba(245,252,250,.4)', amp: 1 + 1.5 * p.rush, n: 6 });
        // 水面上的急流，往左
        if (p.rush > 0.02) for (let n = 0; n < 44; n++) { const d = RN[n + 44], x = 640 - wrap(now * (0.22 + d * 0.3) + RN[n]) * 1000, y = 164 + d * d * 100, w = 20 + d * 60; limb([[x, y], [x + w * 0.5, y - 2 - 3 * d], [x + w, y]], `rgba(248,254,252,${(0.3 + 0.35 * d) * p.rush})`, 1.2 + d * 3); }
        if (u > 0.02) for (let n = 0; n < 34; n++) { const x = 20 + RN[n + 20] * 440, a = wrap(now * 0.6 + RN[n]); oval(x, 170 - Math.sin(Math.PI * a) * 9, 11 + RN[n + 3] * 12, 5 + 4 * a, `rgba(250,254,254,${0.55 * (1 - a) * (1.1 - 0.7 * u)})`); }
      });
    },

    /** 岸边：浪打上来，退回去 */
    surf({ now, p }) {
      const v = cam(p, now); heaven(v, now, 0, 0, 120); const w = Math.sin(now * 0.8), run = 190 + w * 26;
      lens(v, 0.4, () => mount(330, horizon(v, 0.4, 124), 0.62, ['#a88c78', '#876a5e', '#6d554c'], 0.4));
      lens(v, 1, () => {
        water(now, { y0: 122, far: '#7fb6c0', near: '#2b7596', n: 6, amp: 0.9 });
        poly([[1900, 118], [330, 122], [262, 134], [290, 150], [210, 176], [130, 212], [40, 250], [-90, 300], [-300, 380], [-300, 1100], [1900, 1100]], '#c9a878'); poly([[1900, 126], [380, 134], [330, 150], [330, 176], [240, 214], [150, 262], [40, 330], [40, 1100], [1900, 1100]], '#a98a66');
        // 湿沙，和铺上来的一片水
        const edge = (o) => Array.from({ length: 19 }, (_, n) => { const u = n / 18; return [lerp(330, -190, u) + (run - 190 + o) * (0.2 + u * 1.1) + Math.sin(n * 1.1 + now * 0.5) * 7 * u, lerp(126, 330, u ** 1.25)]; });
        poly([...edge(46), [-600, 420], [-600, 126]], '#b08e64'); poly([...edge(0), [-600, 420], [-600, 126]], '#5aa0b0'); poly([...edge(-34), [-700, 420], [-700, 126]], '#3a86a0');
        for (const [o, c, q] of [[-34, 'rgba(240,252,250,.5)', 3], [-4, 'rgba(255,255,255,.75)', 5], [0, '#ffffff', 3.4]]) { const e = edge(o); e.forEach(([x, y], n) => { if (n) limb([e[n - 1], [x, y]], c, q * (0.3 + n / 11)); }); }
        edge(-14).forEach(([x, y], n) => { for (let m = 0; m < 3; m++) oval(x - m * 13 * (n / 18), y + RN[n * 3 + m] * 8, (2 + RN[n + m] * 3.4) * (0.3 + n / 14), (1.4 + RN[n + m] * 2) * (0.3 + n / 14), 'rgba(255,255,255,.7)'); });
        for (const [x, y, k] of [[318, 168, 0.8], [360, 206, 1.5], [288, 232, 1], [430, 246, 2], [250, 262, 0.7]]) rock(x, y, k, '#8c7564', '#6a5548');
      });
    },

    shore: bay,

    /** 泥里顶出一个绿尖 */
    soil({ s, now, p, B }) {
      const v = cam(p, now), t = 0; heaven(v, now, t, 0, 150); lens(v, 0.4, () => { mount(340, 178, 0.55, ['#a58a78', '#86695f', '#6f564e'], 0.4); ridge(180, 14, mix('#a08468', '#7faa62', p.many), 0.013, 2); });
      const one = B.p.many ? 1 : ramp(s, 1.6, B.dur - 1.6);
      const sprout = (x, y, k, u, i) => { if (u <= 0.01) return; put(x, y, k, () => { const h = 52 * u, b = Math.sin(now * 0.9 + i) * 2.4 * u, bend = (1 - u) * 14; g.beginPath(); g.moveTo(0, 3); g.quadraticCurveTo(-4 * u, -h * 0.6, b + bend, -h); g.strokeStyle = '#8fc25a'; g.lineWidth = lerp(3.4, 4.6, u); g.lineCap = 'round'; g.stroke(); const o = ramp(u, 0.35, 1); for (const f of [-1, 1]) path(() => { const X = b + bend, L = 27 * o + 4, a = lerp(1.35, 0.35, o); const ex = X + f * Math.cos(a) * L, ey = -h - Math.sin(a) * L; g.moveTo(X, -h); g.quadraticCurveTo(X + f * L * 0.2, -h - L * 0.75, ex, ey); g.quadraticCurveTo(X + f * L * 0.75, -h + L * 0.12, X, -h); }, f > 0 ? '#6fae46' : '#9bd05f'); }); };
      lens(v, 1, () => {
        flat(186, '#8c6a4c'); poly([[-1600, 200], [-300, 196], [60, 199], [320, 194], [700, 199], [1900, 196], [1900, 1100], [-1600, 1100]], '#79583f'); poly([[-1600, 240], [100, 236], [500, 243], [1900, 238], [1900, 1100], [-1600, 1100]], '#644632');
        for (let n = 0; n < 60; n++) oval(-200 + RN[n] * 800, 196 + RN[n + 60] * 90, 3 + RN[n + 9] * 6, 2 + RN[n + 9] * 3, n % 2 ? 'rgba(60,38,28,.35)' : 'rgba(178,140,104,.45)');
        for (let n = 0; n < 5; n++) { const x = 60 + n * 74, y = 208 + (n % 3) * 14; if (n !== 2) limb([[x - 26, y], [x - 9, y + 5], [x + 4, y - 1], [x + 24, y + 5]], 'rgba(52,32,24,.5)', 1.8); }
        const c = p.crack; if (c > 0.01) { for (const [f, r] of [[-1, 0.22], [1, -0.2]]) put(200 + f * 9 * one, 200, 1, () => poly([[-9, 1], [-6, -6 * one], [3, -8 * one], [9, 1]], '#9a7656'), f * -r * one); poly([[200 - 32 * c, 201], [186, 198], [194, 203], [204, 197 ], [212, 202], [200 + 34 * c, 199], [212, 206], [200, 204 + 3 * c], [188, 206]], '#2c1a14'); }
        if (p.many > 0.01) { const all = []; for (let n = 0; n < 150; n++) { const y = 192 + RN[n + 200] ** 1.6 * 110, x = 200 + (RN[n] - 0.5) * 1100, d = Math.hypot(x - 200, (y - 202) * 3) / 560; if (Math.hypot(x - 200, y - 204) < 15) continue; all.push([y, x, 0.24 + (y - 190) / 130, ramp(p.many * 1.9 - d, 0, 0.7), n]); } all.push([204, 200, 1, 1, 0]); all.sort((a, b) => a[0] - b[0]).forEach(([y, x, k, u, n]) => sprout(x, y, k * 0.8 + (x === 200 ? 0.2 : 0), u, n)); } else sprout(200, 204, 1, one, 0);
      });
    },

    /** 枝头：开花、落花、结果；掉下来裂开 */
    branch({ s, now, p, B }) {
      const v = cam(p, now), ripe = B.p.fr === 2, D = B.p.drop, f = D || ripe ? 1 : ramp(s, 3.4, B.dur - 1.4), blo = D || ripe ? 0 : ramp(s, 0, 1.6) * (1 - ramp(s, 2.8, 5)), dr = D ? ramp(s, 0.6, 1.7) ** 2 : 0, op = D ? ramp(s, 2, 4) : 0, t = 0;
      wash(['#6fb2cc', '#b5dcd6', '#f2ecc8'], -120, 200); if (ripe) { glow(320, -20, 260, 0.6, '255,232,170'); }
      lens(v, 0.4, () => { ridge(190, 26, '#9cc4a4', 0.012, 2); ridge(212, 16, '#82b184', 0.016, 5); }); lens(v, 0.7, () => { for (let n = 0; n < 9; n++) if (!(D && n === 4)) plant([0, 2, 0, 1][n % 4], -200 + n * 104, 246, 0.7, now, 0, 0); });
      const pom = (x, y, k, r = 0) => put(x, y, k, () => { oval(0, 0, 15, 14, '#c93b2f'); oval(-4, -4, 7, 6, '#e2624a'); poly([[-5, 11], [-7, 20], [-2, 16], [0, 21], [2, 16], [7, 20], [5, 11]], '#a82c28'); }, r);
      const hang = [[92, 78, 0.9], [150, 96, 1.05], [214, 84, 1.12], [272, 102, 1], [322, 82, 0.85], [44, 84, 0.8]];
      lens(v, 1, () => {
        flat(258, '#6f9a4c'); if (ripe) { flat(200, '#c99a3c'); S.wheat(-260, 720, 214, 40, now); S.wheat(-255, 720, 236, 52, now); S.wheat(-262, 720, 266, 66, now); S.wheat(-258, 720, 306, 80, now); }
        const sag = ripe ? 16 : 6 * f, w = Math.sin(now * 0.8) * 1.6, by = (x) => 34 + Math.sin(x * 0.021) * 8 + sag * ((x - 420) / -400) ** 2 + w * (420 - x) / 400;
        const pts = []; for (let x = 620; x >= 14; x -= 22) pts.push([x, by(x)]); pts.forEach((q, n) => n && limb([pts[n - 1], q], '#6b4a34', lerp(15, 4, n / pts.length)));
        const leaf = (x, y, a, k, c) => put(x, y, k, () => path(() => { g.moveTo(0, 0); g.quadraticCurveTo(12, -9, 30, 0); g.quadraticCurveTo(12, 9, 0, 0); }, c), a);
        for (let n = 0; n < 46; n++) { const x = 10 + RN[n + 4] * 560, up = n % 2 ? -1 : 1; leaf(x, by(x), up * (0.5 + RN[n + 50] * 0.9) + (n % 3 ? 0 : Math.PI * 0.8) + Math.sin(now + n) * 0.05, 0.8 + RN[n + 100] * 0.5, ['#4f8f48', '#6fae52', '#3f7a42'][n % 3]); }
        for (const [n, [x, dy, k]] of hang.entries()) { const y = by(x) + dy - 46, hx = x + w; if (!(D && n === 2 && dr > 0)) { limb([[x, by(x)], [hx, y - 14 * Math.max(0.2, f)]], '#5f7a3c', 2.4); if (f > 0.03) pom(hx, y, k * f); if (blo > 0.03) put(hx, y - 14, k * blo, () => { for (let m = 0; m < 6; m++) { const a = (m / 6) * TAU + 0.3; oval(Math.cos(a) * 9, Math.sin(a) * 9, 8, 6, m % 2 ? '#ef7a5a' : '#f7a184', a); } oval(0, 0, 4.4, 4.4, '#ffe08a'); }); } }
        if (!D && !ripe) for (let n = 0; n < 24; n++) { const u = cl((s - 2.6 - RN[n] * 1.6) / 2.6); if (u > 0 && u < 1) oval(40 + RN[n + 40] * 320 + Math.sin(u * 9 + n) * 16, 60 + u * 230, 5, 2.8, '#f7a184', u * 8 + n); }
        if (D) {
          const gx = 214, gy = 262; grass(-200, 640, () => 262, 20, now, GREENS, 9); poly([[-1500, 292], [40, 288], [130, 272], [214, 266], [300, 272], [400, 288], [1900, 292], [1900, 1100], [-1500, 1100]], '#7d5a40');
          if (op < 0.02) pom(gx, lerp(by(214) + 38, gy - 2, dr), 1.12, dr * 0.4); else {
            for (const [q, r] of [[-1, -0.35], [1, 0.4]]) put(gx + q * 20 * op, gy + 2, 1.3, () => { oval(0, 0, 15, 14, '#c93b2f'); oval(-q * 2, -1, 12.4, 11.6, '#f6dcb0'); for (let m = 0; m < 17; m++) { const a = m * 2.4, d = Math.sqrt(m / 17) * 9.6; oval(-q * 2 + Math.cos(a) * d, -1 + Math.sin(a) * d, 2.2, 2.6, m % 3 ? '#b3172f' : '#e23b4c'); } }, r * op);
            for (let m = 0; m < 14; m++) { const u = ramp(op, 0.2 + RN[m] * 0.3, 1), x = gx + (RN[m + 7] - 0.5) * 120 * u; oval(x, gy + 8 + RN[m + 17] * 16 * u - Math.sin(Math.PI * u) * 16, 2.6, 3.2, m % 3 ? '#b3172f' : '#e23b4c', m); }
          }
        }
      });
    },

    /** 头一次日出，影子朝我们拉过来 */
    sunup({ s, now, p, B }) {
      const v = cam(p, now), u = ramp(s, 0.5, B.dur - 1.4), y = lerp(196, 78, u), a = cl(u * 2);
      wash([mix('#141a44', '#3f7fb0', u), mix('#3a2c62', '#9fc0c8', u), mix('#a04a5a', '#ffd08a', u), mix('#e07a4a', '#fff0be', u)], -150, 152);
      lens(v, 0.3, () => { beams(200, y, 560, 0.7 * a, now, '255,226,150', 17); glow(200, y, 330, 0.9 * a + 0.1, '255,206,120'); oval(200, y, 47, 47, mix('#ff9a4a', '#fff2c4', u)); });
      lens(v, 0.6, () => water(now, { y0: 152, n: 4, far: mix('#b0605a', '#e6cfa0', u), near: mix('#3a3a6a', '#4f97ac', u), crest: 'rgba(255,240,204,.5)', amp: 0.7 }));
      lens(v, 0.6, () => road(200, 152, 0.95 * a, now, '255,240,196', 1));
      lens(v, 1, () => {
        const k = 1 - u * 0.55, G = (c) => mix(c, '#1c1838', k * 0.9); poly([[-1500, 214], [-60, 206], [90, 218], [200, 224], [320, 216], [470, 204], [1900, 212], [1900, 1100], [-1500, 1100]], G('#7da657')); poly([[-1500, 250], [120, 256], [360, 248], [1900, 254], [1900, 1100], [-1500, 1100]], G('#5f8c46'));
        const T0 = [[-120, 214, 0, 1], [-30, 212, 1, 1.05], [28, 220, 0, 1.15], [92, 222, 1, 0.8], [318, 220, 3, 1], [370, 214, 0, 1.2], [438, 210, 1, 1.1], [520, 214, 0, 1]];
        // 影子：从树脚往外、往下拉
        if (a > 0.02) for (const [x, y1, , kk] of T0) { const dx = (x - 200) * 0.62; poly([[x - 6 * kk, y1], [x + 6 * kk, y1], [x + dx + 34 * kk, y1 + 110], [x + dx - 34 * kk, y1 + 110]], `rgba(24,26,60,${0.4 * a})`); }
        for (const [x, y1, kind, kk] of T0) plant(kind, x, y1, kk, now, lerp(2, 3.35, u)); for (const [x, y1, kk] of [[156, 232, 0.9], [262, 236, 1.2]]) { if (a > 0.02) poly([[x - 18 * kk, y1], [x + 20 * kk, y1], [x + (x - 200) * 0.5 + 30, y1 + 70], [x + (x - 200) * 0.5 - 30, y1 + 70]], `rgba(24,26,60,${0.4 * a})`); rock(x, y1 + 2, kk, G('#a08a78'), G('#6f5c54')); }
        grass(-300, 700, (x) => 272 + Math.sin(x * 0.02) * 5, 34, now, ['#6a9a48', '#86b85a', '#4f8040'].map(G), 7);
        limb([[-60, 206], [90, 217], [200, 223], [320, 215], [470, 203]], `rgba(255,236,170,${0.8 * a})`, 2);
      });
    },

    /** 月亮、星星、数日子 */
    night({ s, now, p, B }) {
      const v = cam(p, now), up = B.p.ph || B.p.st ? 1 : ramp(s, 0, 4), my = lerp(170, 62, up), st = B.p.ph ? 1 : B.p.st ? (s < 1 ? 0.0067 * ramp(s, 0.3, 0.9) : s < 2.4 ? lerp(0.0067, 0.02, ramp(s, 1.4, 2.2)) : lerp(0.02, 1, ramp(s, 2.6, B.dur - 1.6) ** 1.6)) : 0, ph = B.p.ph ? wrap(ramp(s, 1.2, B.dur - 0.8) * 0.9999) : 0;
      wash(SKY[2], -160, 158); lens(v, 0.12, () => { if (st > 0.3) for (let n = 0; n < 26; n++) { const x = -300 + n * 40; glow(x, 40 - (x - 200) * 0.18 + Math.sin(n) * 10, 56, 0.13 * st, '176,190,255'); } }); stars(v, now, 1, st);
      lens(v, 0.55, () => { moon(200, my, 25, ph); });
      lens(v, 0.4, () => ridge(168, 16, '#0f1a3e', 0.011, 1));
      lens(v, 1, () => { const lit = Math.abs(2 * ph - 1); water(now, { y0: 158, far: '#2a3a76', near: '#0a1434', crest: 'rgba(200,214,255,.24)', amp: 0.8 }); road(200, 158, 0.85 * cl(up * 1.4 - 0.2) * lerp(0.15, 1, lit), now, '236,240,255', 0.9);
        poly([[-1500, 196], [-60, 200], [40, 226], [90, 262], [130, 330], [-1500, 330]], '#070c22'); poly([[1900, 200], [420, 204], [352, 226], [310, 260], [260, 330], [1900, 330]], '#070c22'); palmy(20, 226, 1.15, now, 1.98); palmy(-34, 214, 0.9, now, 1.98); plant(1, 394, 222, 1, now, 1.98); plant(0, 446, 220, 1.1, now, 1.98); plant(1, 366, 232, 0.7, now, 1.98); });
    },

    /** 水底下：空的 → 鱼群 → 大海兽 */
    under({ s, now, p, B }) {
      const v = cam(p, now); g.fillStyle = shade(-160, 330, ['#8fdbe0', '#3fa3bd', '#16648c', '#083154', '#041a34']); g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 0.4, () => { for (let n = 0; n < 9; n++) { const x = -260 + n * 105 + Math.sin(now * 0.25 + n) * 16, q = g.createLinearGradient(0, -160, 0, 260); q.addColorStop(0, 'rgba(226,252,248,.34)'); q.addColorStop(1, 'rgba(226,252,248,0)'); poly([[x, -400], [x + 34 + RN[n] * 30, -400], [x + 170 + RN[n] * 60, 290], [x + 70, 290]], q); } });
      lens(v, 0.8, () => { for (let n = 0; n < 30; n++) { const x = -420 + RN[n] * 1240, y = -96 + RN[n + 30] * 26, w = 24 + RN[n + 60] * 40; limb([[x - w, y], [x, y - 5 + Math.sin(now + n) * 3], [x + w, y]], 'rgba(240,255,252,.5)', 2.6); } });
      const L0 = B.p.levi ? ramp(s, 0, B.dur) : 0;
      if (B.p.levi) lens(v, 0.85, () => { // 大海兽：长长的身子，一截一截地拱
        const hx = lerp(150, 372, L0), top = [], bot = []; for (let n = 0; n <= 46; n++) { const u = n / 46, x = hx - u * 820, y = 232 + Math.sin(u * 7.4 - now * 0.7) * 30 * (0.25 + u) + u * 24, w = u < 0.06 ? lerp(17, 25, u / 0.06) : lerp(38, 3, Math.max(0, u - 0.28) / 0.72) * (u < 0.28 ? lerp(0.66, 1, (u - 0.06) / 0.22) : 1); top.push([x, y - w]); bot.unshift([x, y + w]); }
        g.save(); g.shadowColor = 'rgba(150,226,236,.5)'; g.shadowBlur = 0; for (let n = 4; n < 42; n += 2) { const [x, y] = top[n], h = 17 * (1 - n / 50); poly([[x + 12, y + 5], [x - 9, y - h], [x - 13, y + 6]], '#0c3a58'); } poly([...top, ...bot], '#0a2f4c'); g.restore();
        limb(top.slice(0, 44), 'rgba(140,214,226,.75)', 2.4); for (let n = 3; n < 40; n += 1) { const [x, y] = top[n], [, y2] = bot[46 - n]; limb([[x, lerp(y, y2, 0.62)], [x - 7, lerp(y, y2, 0.93)]], 'rgba(120,196,212,.32)', 2); }
        const [ux, uy] = top[0], hy = uy + 17; path(() => { g.moveTo(ux - 26, hy - 24); g.quadraticCurveTo(ux + 14, hy - 32, ux + 62, hy - 4); g.lineTo(ux + 60, hy + 5); g.lineTo(ux + 14, hy + 5); g.lineTo(ux + 54, hy + 14); g.quadraticCurveTo(ux + 8, hy + 30, ux - 28, hy + 23); }, '#0a2f4c'); g.beginPath(); g.moveTo(ux - 26, hy - 24); g.quadraticCurveTo(ux + 14, hy - 32, ux + 62, hy - 4); g.strokeStyle = 'rgba(140,214,226,.75)'; g.lineWidth = 2.4; g.stroke(); oval(ux + 14, hy - 11, 3.6, 3, '#ffe9a8');
        const fy = top[12][1] + 40; poly([[top[11][0], fy], [top[16][0] - 10, fy + 62 + Math.sin(now) * 9], [top[15][0], fy - 2]], '#0c3a58');
      });
      const f = B.p.fish; if (f > 0.01) lens(v, 1, () => {
        if (f < 0.1) { const a = 0.5 + 0.5 * Math.sin(now * 2.2); glow(206, 176, 22, 0.5 * a, '220,250,255'); fish(206 + Math.sin(now * 0.7) * 8, 176, 0.75, '#bfe6ee', now, 1, '#f4ffff'); return; }
        const grow = B.p.levi ? 1 : ramp(s, 0.4, 3.6), turn = B.p.levi ? 1 : ramp(s, 4.4, 6.2), N = B.p.levi ? 40 : 150; // 转身那一下，银光从一头扫到另一头
        for (let n = 0; n < N; n++) { if (n / N > grow) break; const a = RN[n] * TAU, r = Math.sqrt(RN[n + 150]), x = 200 + Math.cos(a) * r * 235 + Math.sin(now * 0.6 + n) * 6 + (B.p.levi ? 30 : 0), y = (B.p.levi ? 104 : 142) + Math.sin(a) * r * (B.p.levi ? 38 : 88) + Math.sin(x * 0.018 + now * 0.8) * 12, me = cl(turn * 1.7 - (x + 60) / 560), face = me > 0.5 ? -1 : 1, fl = Math.sin(Math.PI * me), k = 0.55 + RN[n + 300] * 0.5; fish(x, y, k, mix(n % 9 === 0 ? '#f0a050' : '#6fb4cc', '#ffffff', fl), now, face * Math.max(0.25, Math.abs(1 - 2 * me)), mix('#dff4f6', '#ffffff', fl)); }
        if (turn > 0.02 && turn < 0.98) glow(lerp(-40, 440, turn), 142, 130, 0.6 * Math.sin(Math.PI * turn), '236,255,255');
      });
      lens(v, 1, () => { poly([[-1500, 330], [-160, 300], [0, 316], [160, 304], [330, 318], [520, 298], [1900, 324], [1900, 1100], [-1500, 1100]], '#052038'); });
    },

    /** 海上：那座岛一样的背；鸟从浪尖上起来 */
    back({ s, now, p, B }) {
      const v = cam(p, now), t = 0.12, hm = B.p.birds || B.p.cy < 100 ? 0 : ramp(s, 0.2, 2.6) * (1 - 0.88 * ramp(s, B.dur - 2.6, B.dur - 0.2)); heaven(v, now, t, 1); if (B.p.cy === 60) lens(v, 0.5, () => { const a = ramp(s, 0.6, 3); for (const [x, w] of [[60, 40], [170, 66], [262, 30]]) { const q = g.createLinearGradient(0, -120, 0, 190); q.addColorStop(0, `rgba(255,250,220,${0.6 * a})`); q.addColorStop(1, 'rgba(255,250,220,.04)'); poly([[x + 60, -400], [x + 60 + w * 0.5, -400], [x + w - 40, 200], [x - 60 - w * 0.4, 200]], q); } });
      lens(v, 1, () => {
        water(now, { y0: 158, n: 3, far: '#6fa9bd', near: '#4a8fac', amp: 1.2 });
        if (hm > 0.01) { const o = (1 - hm) * 88; path(() => { g.moveTo(40, 230); g.quadraticCurveTo(80, 128 + o, 200, 110 + o); g.quadraticCurveTo(330, 118 + o, 386, 230); }, '#2f5668'); path(() => { g.moveTo(40, 230); g.quadraticCurveTo(80, 128 + o, 200, 110 + o); g.quadraticCurveTo(150, 150 + o, 130, 230); }, '#44748a'); for (let n = 0; n < 9; n++) { const u = 0.1 + n * 0.095, x = lerp(62, 372, u), y = 230 - 120 * Math.sin(Math.PI * u) ** 0.75 + o * 1; poly([[x - 12, y + 9], [x - 4, y - 13 * Math.sin(Math.PI * u) - 3], [x + 14, y + 9]], '#24465a'); }
          for (let n = 0; n < 15; n++) { const x = 84 + n * 18, u = wrap(now * 0.6 + RN[n]); limb([[x, 146 + o + Math.abs(x - 205) * 0.34 + u * 26], [x + (x - 205) * 0.05, 158 + o + Math.abs(x - 205) * 0.36 + u * 36]], `rgba(236,250,252,${0.75 * Math.sin(Math.PI * u) * hm})`, 2.6); } }
        water(now, { y0: 158, n: 7, from: 3, far: '#6fa9bd', near: '#1f6088', amp: 1.2 });
        if (hm > 0.01) for (let n = 0; n < 24; n++) { const x = 34 + n * 15.4, u = wrap(now * 0.7 + RN[n + 9]); oval(x, 212 + Math.sin(n) * 4 - 7 * Math.sin(Math.PI * u), 13, 5, `rgba(250,254,254,${0.6 * hm * (1 - u * 0.6)})`); }
        if (B.p.birds) for (let n = 0; n < 34; n++) { const d = n ? 1.3 + RN[n] * 2.4 : 0.2, u = ramp(s, d, d + 4.2), x0 = -60 + RN[n + 50] * 420, x = lerp(n ? x0 : 150, (n ? x0 : 150) + 90 + RN[n + 90] * 90, u) + Math.sin(now + n) * 4, y = lerp(214, n ? -20 + RN[n + 20] * 170 : 40, u); if (s < d) continue; if (u < 0.3) for (let m = 0; m < 4; m++) oval(x0 + (n ? 0 : 150 - x0) + (m - 1.5) * 9, 208 - Math.sin(Math.PI * u / 0.3) * (9 + m * 3), 2, 2.6, 'rgba(250,255,255,.8)'); bird(x, y, (n ? 0.7 : 1.1) + RN[n + 130] * 0.6, now * (8 + RN[n] * 3) + n, ['#fffdf6', '#3f5a7a', '#fffdf6', '#5a7490', '#fffdf6'][n % 5]); }
      });
    },

    /** 夜里的树林，枝上有鸟 */
    trees({ now, p }) {
      const v = cam(p, now), t = 1.94; wash(SKY[2], -160, 200); stars(v, now, 1); lens(v, 0.25, () => { moon(262, 60, 30, 0); ridge(196, 30, '#16224e', 0.012, 2); });
      lens(v, 0.6, () => { for (let n = 0; n < 12; n++) plant([0, 1, 2, 0][n % 4], -220 + n * 78, 232, 1 + RN[n] * 0.4, now, 1.9); });
      lens(v, 1, () => { const c = '#070b1e'; flat(244, c); limb([[60, 260], [66, 120], [40, -80]], c, 30); limb([[62, 150], [130, 118], [214, 126], [318, 108], [420, 116]], c, 9); limb([[190, 124], [238, 92], [296, 84]], c, 5); limb([[60, 60], [120, 26], [196, 30]], c, 7); for (let n = 0; n < 40; n++) { const [x, y] = n < 22 ? [110 + n * 15, 108 + RN[n] * 22] : [80 + (n - 22) * 8, 20 + RN[n] * 24]; put(x, y, 0.7, () => path(() => { g.moveTo(0, 0); g.quadraticCurveTo(10, -8, 24, 0); g.quadraticCurveTo(10, 8, 0, 0); }, c), RN[n + 30] * 5); }
        const sit = (x, y, k, f, sing, i, col) => put(x, y, k, () => { const o = sing ? Math.max(0, Math.sin(now * 5 + i)) * Math.max(0, Math.sin(now * 0.9 + i)) : 0; path(() => { g.moveTo(-16, 8); g.quadraticCurveTo(-13, -12, 3, -15); g.quadraticCurveTo(14, -10, 9, 3); g.quadraticCurveTo(2, 11, -9, 8); }, col); poly([[-12, 6], [-29, 15], [-23, 7]], col); oval(8, -17, 7.4, 7, col); poly([[14, -19 - o * 2], [22, -20 - o * 5], [14, -16]], '#e0a850'); poly([[14, -16], [21, -14 + o * 4], [13, -13]], '#c98a3a'); limb([[-1, 8], [-1, 14]], '#c98a3a', 1.6); limb([[4, 7], [4, 14]], '#c98a3a', 1.6); oval(10, -18, 1.2, 1.2, '#0a0e22'); if (o > 0.1) for (let n = 0; n < 3; n++) limb([[27 + n * 5, -24 - n * 3], [30 + n * 6, -28 - n * 5]], `rgba(255,240,200,${o * 0.7})`, 1.6); }, 0, f);
        sit(196, 111, 1.2, 1, 1, 0, '#8fa4d8'); sit(276, 101, 1.05, -1, 1, 2, '#a9b8e2'); sit(330, 92, 0.9, -1, 0, 1, '#7c90c8'); sit(146, 22, 0.9, 1, 1, 4, '#8fa4d8'); grass(-200, 640, () => 262, 34, now, [c, '#0c1230', '#0a0f28'], 7);
      });
    },

    /** 草地：耳朵 → 鹿和牛 → 各种走兽 → 傍晚一起吃草 */
    meadow({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, t = p.t, T = (c) => tone(c, t), G = GREENS.map(T); slope(v, now, t);
      lens(v, 1, () => {
        flat(206, T('#86b05c')); poly([[-1500, 222], [0, 216], [200, 226], [420, 214], [1900, 222], [1900, 1100], [-1500, 1100]], T('#74a250'));
        const hare = (x, y, k, u, f = 1) => put(x, y, k, () => { const h = (1 - u) * 34; for (const [o, r, q] of [[-3, -0.2, '#8a6246'], [4, 0.14 + Math.sin(now * 3) * 0.06, '#a97c58']]) put(o, -20 + h, 1, () => { oval(0, -13, 4.4, 15, q); oval(0.8, -12, 2, 11, '#e6b8a0'); }, r); oval(2, -14 + h, 11, 10, '#a97c58'); oval(10, -11 + h, 5, 4.4, '#d9b896'); oval(14, -12 + h, 1.6, 1.4, '#4a2a24'); oval(6, -17 + h, 1.7, 1.9, '#2a1a18'); oval(-13, 4 + h, 18, 14, '#a97c58'); }, 0, f);
        if (m === 0) { grass(-300, 700, () => 224, 40, now, G, 6, 40); hare(196, 226, 1, ramp(s, 1.2, 2.1)); hare(252, 230, 0.9, ramp(s, 3, 3.8), -1); hare(128, 230, 0.8, ramp(s, 4.4, 5.2)); grass(-300, 700, () => 236, 30, now, G, 5, 9); grass(-300, 700, () => 256, 44, now, G, 6, 77); }
        if (m === 1) {
          poly([[196, 212], [226, 212], [214, 226], [262, 246], [236, 330], [90, 330], [168, 246], [180, 226]], '#5aa6bc'); for (let n = 0; n < 12; n++) { const u = wrap(now * 0.3 + n / 12); limb([[lerp(208, 170, u) - 16 * u, 214 + u * 90], [lerp(208, 170, u) + 20 * u, 214 + u * 90]], `rgba(240,252,250,${0.7 * Math.sin(Math.PI * u)})`, 1.4 + 2 * u); }
          ox(lerp(-40, 26, ramp(s, 0, B.dur)), 236, 0.95, now, { go: s < B.dur - 0.1 ? 0.45 : 0, down: s > 5.4 ? 1 : 0 }); ox(lerp(-120, -66, ramp(s, 0, B.dur)), 222, 0.8, now + 1, { go: s < B.dur - 0.1 ? 0.45 : 0, c0: '#d8c4a4' }); ox(420, 222, 0.76, now, { face: -1, down: 1, c0: '#5a4038' });
          const u = ramp(s, 0.7, 3), x = lerp(96, 306, u), h = Math.sin(Math.PI * u) * 66; deer(x, 232 - h, 1.05, now, { jump: u > 0.03 && u < 0.97 ? 1 : 0 }); if (s > 2.2) { const q = ramp(s, 2.6, 5), xx = lerp(90, 250, q); deer(xx, 226 - Math.sin(Math.PI * q) * 56, 0.85, now, { jump: q > 0.03 && q < 0.97 ? 1 : 0, horns: 0 }); }
          grass(-300, 150, () => 262, 26, now, G, 6, 9); grass(250, 700, () => 262, 26, now, G, 6, 90);
        }
        if (m === 2) { elephant(330, 222, 1, now, { face: -1, t }); elephant(420, 216, 0.6, now, { face: -1, t }); S.camel(60, 226, 0.8, now, { c: T('#c99a62'), d: T('#a87c48') }); deer(170, 236, 0.8, now, { t, down: 1 }); sheep(122, 250, 0.95, now, T('#f2ead9'), 1, 1); sheep(238, 254, 1, now, T('#d8c4a8'), -1); ox(-60, 240, 0.9, now, { t }); grass(-300, 760, () => 272, 26, now, G, 6, 9); }
        if (m === 3) { ox(400, 222, 0.7, now, { t, face: -1, down: 1 }); sheep(40, 226, 0.9, now, T('#f2ead9'), 1, 1); grass(-300, 700, () => 236, 18, now, G, 7, 40); deer(104, 246, 1.08, now, { t, down: 1 }); lion(306, 248, 1.04, now, { t, face: -1, down: 1 }); grass(-300, 700, () => 254, 24, now, G, 5, 9); grass(-300, 700, () => 276, 30, now, G, 6, 88); }
      });
    },

    /** 高处的石头，狮子 */
    crag({ s, now, p, B }) {
      const v = cam(p, now), t = 0.55, T = (c) => tone(c, t); heaven(v, now, t, 1); lens(v, 0.3, () => { ridge(214, 20, T('#8fb08a'), 0.012, 2); }); lens(v, 0.5, () => { ridge(246, 14, T('#7aa468'), 0.016, 5); for (let n = 0; n < 34; n++) plant([0, 1, 2][n % 3], -240 + n * 28, 250 + RN[n] * 40, 0.2 + RN[n + 5] * 0.1, now, t); for (let n = 0; n < 16; n++) oval(-60 + RN[n + 14] * 420, 262 + RN[n + 34] * 30, 2.6, 1.8, T(n % 2 ? '#f2ead9' : '#8a5236')); });
      lens(v, 1, () => { poly([[-1500, 330], [-100, 252], [20, 214], [70, 176], [150, 164], [262, 166], [300, 178], [292, 200], [326, 236], [316, 270], [360, 340], [360, 1100], [-1500, 1100]], T('#a48468')); poly([[262, 166], [300, 178], [292, 200], [326, 236], [316, 270], [360, 340], [360, 1100], [210, 1100], [246, 280], [226, 214]], T('#7d6050')); limb([[70, 176], [150, 165], [262, 167], [298, 178]], T('#e6cfa4'), 3); for (const q of [[[60, 206], [120, 226], [104, 262]], [[180, 190], [170, 236], [204, 270]]]) limb(q, T('#6a5044'), 2.2);
        const u = ramp(s, 0, 3.4); lion(lerp(96, 216, u), 169, 1.05, now, { t }); grass(-60, 90, (x) => 230 - (x + 60) * 0.3, 20, now, GREENS.map(T), 8); });
    },

    /** 贴着地面：蛇、蜥蜴、甲虫 */
    floor({ s, now, B }) {
      const u = ramp(s, 0.4, B.dur - 1), v = { cx: lerp(80, 370, u), cy: 184 + Math.sin(now * 0.4), z: 1.45 };
      wash(['#bcdcc0', '#dcebc4', '#f0eccb'], -60, 200); lens(v, 0.4, () => { for (let n = 0; n < 40; n++) { const x = -300 + n * 24, e = (RN[n + 70] - 0.5) * 60 + Math.sin(now + n) * 5, h = 70 + RN[n] * 90; path(() => { g.moveTo(x - 9, 240); g.quadraticCurveTo(x - 4, 240 - h * 0.6, x + e, 240 - h); g.quadraticCurveTo(x + 7, 240 - h * 0.5, x + 10, 240); }, n % 2 ? '#a9cf94' : '#93c080'); } });
      lens(v, 1, () => {
        flat(216, '#b08c62'); poly([[-1500, 236], [0, 232], [260, 240], [560, 232], [1900, 238], [1900, 1100], [-1500, 1100]], '#97744f'); for (let n = 0; n < 50; n++) oval(-160 + RN[n] * 800, 224 + RN[n + 50] * 50, 2 + RN[n + 20] * 4, 1.4 + RN[n + 20] * 2, n % 2 ? '#c9a87c' : '#7d5e40');
        rock(-22, 236, 2.4, '#a08a78', '#7d6858');
        // 蛇：从石头后面出来
        const hx = lerp(40, 158, ramp(s, 0, 4.4)), pts = []; for (let n = 0; n <= 40; n++) { const x = hx - n * 4.4; pts.push([x, 238 + Math.sin(x * 0.07 + now * 0.4) * 11 * cl(n / 6)]); } const vis = pts.filter(([x]) => x > -30); for (let n = vis.length - 1; n > 0; n--) limb([vis[n - 1], vis[n]], n % 6 < 3 ? '#4f7a3a' : '#8fae4a', lerp(14, 4, n / 40)); oval(hx + 5, vis[0][1] - 1, 12, 8, '#4f7a3a'); oval(hx + 9, vis[0][1] - 4, 1.9, 1.9, '#1a1a14'); if (Math.sin(now * 3) > 0.3) { limb([[hx + 16, vis[0][1]], [hx + 26, vis[0][1] - 1]], '#c23b3b', 1.4); limb([[hx + 26, vis[0][1] - 1], [hx + 31, vis[0][1] - 5]], '#c23b3b', 1.2); }
        rock(14, 246, 1.7, '#b09a84', '#8a7462');
        // 蜥蜴：趴在热石头上
        rock(262, 238, 2.1, '#b39c86', '#8d7765'); put(258, 196, 1, () => { const br = Math.sin(now * 2.4) * 0.6, c = '#c98a3c', d = '#a56c2c'; limb([[-18, 2], [-40, 6], [-54, 0]], c, 5); limb([[-14, 4], [-20, 12], [-26, 12]], d, 3.4); limb([[14, 4], [16, 12], [24, 13]], d, 3.4); oval(0, 1 + br * 0.3, 22, 7.4 + br, c); path(() => { g.moveTo(16, -5); g.quadraticCurveTo(32, -12, 42, -2); g.quadraticCurveTo(34, 6, 16, 6); }, c); oval(32, -5, 1.8, 1.8, '#241a14'); for (let n = 0; n < 6; n++) oval(-15 + n * 7, -3, 2, 1.6, '#f0c878'); });
        // 甲虫：翻过一片叶子
        const w = ramp(s, 4.4, B.dur - 0.4), lx = lerp(-58, 52, w), ly = -34 * (1 - (lx / 78) ** 2), sl = lx * 34 / 78 / 78 * 2; put(400, 236, 1, () => { path(() => { g.moveTo(-82, 4); g.quadraticCurveTo(0, -72, 84, 4); g.quadraticCurveTo(10, -40, -82, 4); }, '#5f9a48'); path(() => { g.moveTo(-82, 4); g.quadraticCurveTo(0, -72, 84, 4); g.quadraticCurveTo(4, -56, -82, 4); }, '#7fba58'); put(lx, ly, 1, () => { for (let n = 0; n < 3; n++) for (const f of [0, Math.PI]) limb([[-6 + n * 7, -4], [-9 + n * 9 + Math.sin(now * 9 + n * 2 + f) * 3, 1.5]], '#1f1a28', 1.7); oval(-1, -8, 13, 8.4, '#2f4f8a'); oval(-4, -11, 6, 3, '#7f9fe0'); limb([[-10, -11], [10, -6]], '#1f2f5a', 1.2); oval(13, -6, 5.4, 5, '#1f1a28'); limb([[16, -9], [22, -15]], '#1f1a28', 1.3); }, Math.atan(sl)); });
        grass(-300, 700, () => 262, 22, now, GREENS, 22, 9);
        fade(0.9, () => { for (const [x, h] of [[120, 150], [330, 170], [486, 160], [-70, 150]]) poly([[x - 5, 300], [x + 10 + Math.sin(now * 0.8 + x) * 5, 300 - h], [x + 6, 300]], '#4a7c3c'); });
      });
    },

    /** 泥地上的脚印，一个一个出现 */
    mud({ s, now, p, B }) {
      const v = cam(p, now); heaven(v, now, 0.3, 1, 60); lens(v, 0.4, () => ridge(66, 20, '#8fb08a', 0.013, 2)); lens(v, 0.7, () => { ridge(82, 9, '#6f9a58', 0.02, 1); for (let n = 0; n < 15; n++) plant([0, 2, 0, 1][n % 4], -300 + n * 70, 86, 0.4, now, 0.2); });
      lens(v, 1, () => {
        g.fillStyle = shade(84, 300, ['#c4a074', '#a87f58', '#8a6444']); g.fillRect(-1600, 84, 3600, 1200); poly([[-1500, 84], [-40, 86], [60, 104], [20, 140], [-80, 190], [-300, 260], [-1500, 300]], '#4f97ac'); limb([[-40, 86], [60, 104], [20, 140], [-80, 190], [-300, 260]], 'rgba(255,255,255,.7)', 4); for (let n = 0; n < 40; n++) oval(-100 + RN[n] * 640, 104 + RN[n + 40] * 180, 12 + RN[n] * 22, 2.4, 'rgba(236,206,160,.22)');
        const D = 'rgba(74,46,34,.82)', E = 'rgba(240,212,168,.6)', trail = (x0, y0, x1, y1, n, bend, draw, d0) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), a = ramp(s, d0 + u * 4, d0 + u * 4 + 0.25); if (a < 0.02) break; const x = lerp(x0, x1, u) + Math.sin(u * 3.2) * bend, y = lerp(y0, y1, u), k = lerp(0.3, 1.3, (y - 90) / 190), r = Math.atan2(x1 - x0 + Math.cos(u * 3.2) * bend * 3.2, -(y1 - y0)), f = i % 2 ? 1 : -1; fade(a, () => { g.save(); g.translate(x, y); g.scale(k, k * 0.66); g.rotate(r); g.translate(f * 10, 0); draw(f); g.restore(); }); } };
        const hoof = (w) => () => { for (const q of [-1, 1]) { oval(q * w * 0.62 + 1, 1.6, w * 0.6, w * 1.2, E, q * -0.12); oval(q * w * 0.62, 0, w * 0.55, w * 1.15, D, q * -0.12); } }, paw = () => { oval(1, 5, 9.4, 7.6, E); oval(0, 4, 9, 7, D); for (const [x, y] of [[-9, -6], [-3.4, -11], [3.4, -11], [9, -6]]) oval(x, y, 3.2, 4.4, D); }, claw = () => { for (const a of [-0.6, 0, 0.6]) limb([[0, 4], [Math.sin(a) * 13, 4 - Math.cos(a) * 14]], D, 2.4); limb([[0, 4], [0, 10]], D, 2.4); }, big = () => { oval(1.5, 2, 17, 18, E); oval(0, 0, 16, 17, D); oval(0, 1, 11, 12, 'rgba(110,74,54,.7)'); };
        trail(60, 290, 330, 96, 15, 30, hoof(6), 0.2); trail(420, 280, 60, 116, 15, -40, paw, 0.7); trail(170, 270, 190, 100, 18, 60, claw, 1.1); trail(300, 292, 470, 100, 9, -20, big, 0.4); trail(360, 230, 230, 130, 16, 20, hoof(3), 1.6);
        bird(lerp(190, 250, 0.5) + Math.sin(now) * 6, 60, 0.001 + 0.7, now * 6, '#fbf6ea'); deer(330, 104, 0.42, now, { t: 0.2 }); elephant(476, 108, 0.42, now, { t: 0.2 });
      });
    },

    /** 高坡上的草，两个人。t 走到傍晚、夜里、天亮；远处是海 */
    folk({ s, now, p, B }) {
      const v = cam(p, now), t = p.t, T = (c) => tone(c, t), G = GREENS.map(T), sit = B.p.sit, here = B.p.here, last = t > 2.3; heaven(v, now, Math.min(t, 2.62), t > 2.3 ? 0 : 1, 158); if (t > 2) stars(v, now, cl(1 - (t - 2) * 1.05));
      if (last) lens(v, 0.6, () => { const a = ramp(p.t, 2.3, 2.75); g.save(); g.translate(200, 160); g.scale(1, 0.16); glow(0, 0, 360, 1.2 * a, '255,226,160'); g.restore(); });
      lens(v, 0.6, () => { mount(470, 160, 0.62, [T('#8fa890'), T('#6f8f80'), T('#5f7c70')], 0.4); mount(-120, 160, 0.45, [T('#96ae94'), T('#769684'), T('#66836f')]); water(now, { y0: 158, n: 5, far: T('#6fb0c0'), near: T('#2f7fa0'), amp: 0.6 }); if (last) { road(200, 158, 0.8 * ramp(p.t, 2.4, 2.75), now); limb([[-420, 158], [820, 158]], `rgba(255,240,190,${ramp(p.t, 2.3, 2.7)})`, 1.8); } else if (t > 1.5) road(200, 158, 0.4 * cl(t - 1.5) * 2, now, '226,232,255', 0.8); });
      lens(v, 1, () => {
        poly([[-1500, 208], [-80, 212], [100, 204], [260, 202], [420, 210], [1900, 206], [1900, 1100], [-1500, 1100]], T('#86b05c')); for (const [k, x, y, q] of [[0, -70, 218, 1.1], [1, -20, 214, 0.9], [0, 400, 216, 1.2], [1, 462, 214, 1.1], [2, 356, 210, 0.7]]) plant(k, x, y, q, now, t, k === 0 ? 1 : 0);
        if (B.p.birds) deer(330, 236, 0.72, now, { t, face: -1, down: s < 4 ? 1 : 0 });
        grass(-320, 740, () => 222, 34, now, G, 6, 40); if (p.light > 0.01) above(200, 224, p.light, now);
        if (here) {
          dusk(t);
          if (sit) { person('him', 186, 248, { sit: 1, seat: 12, legs: 'cross', nod: t > 2.2 ? -0.05 : -0.25 }); herAt(230, 249, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.06, nod: -0.05 }, t); } else { // 光落下来，两个人从草里站起来
            const up = B.p.light === 1 ? ramp(s, 2.4, 6) : 1, o = (1 - up) * 82, bl = B.p.light === 0.8; person('him', 180, 262 + o, { nod: bl ? -0.35 : -0.12, h1: bl ? [18, -62] : null }); herAt(224, 263 + o, { face: B.p.birds ? 1 : -1, nod: bl ? -0.35 : -0.1, h1: B.p.birds ? [36, -94] : null }, t); }
        }
        if (here) { const y0 = sit ? 236 : 216, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 9) q.push([x, y0 + Math.sin(x * 0.31) * 3 + Math.sin(x * 0.83) * 2.4]); q.push([1900, 1100]); poly(q, G[0]); } // 草根密密一层，腰以下都在草里
        grass(-320, 740, () => 252, sit ? 24 : 50, now, G, 4.6, 9); grass(-320, 740, () => 274, sit ? 30 : 54, now, G, 5, 90);
        if (B.p.birds) { const u = s / B.dur; for (let n = 0; n < 13; n++) bird(lerp(-160, 190, u) + ((n * 5) % 13) * 25 + RN[n] * 14, 96 + (n % 4) * 20 + RN[n + 20] * 12 - u * 50, 0.75 + RN[n + 40] * 0.45, now * 7 + n * 2, n % 3 ? '#fffdf6' : '#46607f'); }
      });
      if (last === false && t < 1) lens(v, 0.5, () => flock(5, 300, 30, 150, 40, now, '#fbf6ea', 0.35, 200));
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
