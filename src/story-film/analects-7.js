// 《论语》第七篇的画面：三十七段话，大多讲孔子自己。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、仁 = 金；学生和一般人 = 蓝白，子贡 = 青，颜回 = 青绿；周公、伯夷叔齐 = 橙；君主和大臣 = 紫；吴国的夫人 = 粉；过错、争夺、桓魋 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, mod, props } from './analects-kit.js';

const B = (at, set, dur = 7.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  B('我只传述', 'pass'), B('默默记在心里', 'store', 8), B('品德不去培养', 'worry', 8), B('舒展自在', 'ease', 7), B('再梦见周公', 'dream', 8),
  B('立志追求道', 'arts', 8), B('十条肉干', 'gift', 8), B('想也想不通', 'strain', 8), B('指出一个角', 'corner', 8), B('有丧事的人旁边', 'mourn', 7),
  B('没人任用', 'employ', 8), B('空手打老虎，', 'tiger', 7.5), B('先谋划好', 'plan', 8), B('拿着鞭子', 'whip', 8), B('斋戒、战争、疾病', 'careful', 7.5),
  B('听到了《韶》', 'shao', 7.5), B('争夺君位', 'fight', 7.5), B('互相推让君位', 'yield', 8), B('吃粗粮', 'cloud', 8), B('到五十岁的时候', 'change', 8),
  B('说的都是雅言', 'speech', 7.5), B('子路没有回答', 'silent', 7.5), B('忘了吃饭', 'forget', 8), B('勤奋去求得知识', 'seek', 8), B('不谈论这几样', 'unsaid', 7.5),
  B('可以当我老师的人', 'three', 8), B('把品德赋予了我', 'huan', 7.5), B('有什么藏着', 'open', 7.5), B('四样东西教学生', 'four', 8), B('圣人，我是见不到了', 'peak', 7.5),
  B('明明没有却装作有', 'sham', 8), B('拴满鱼钩', 'fish', 8), B('凭空编造', 'gather', 8), B('有个少年来求见', 'boy', 8), B('收拾干净', 'clean', 8),
  B('仁就来了', 'near', 7.5), B('国君同姓', 'surname', 8), B('要是有了过错', 'known', 7.5), B('请他再唱一遍', 'sing', 8.5), B('书本上的学问', 'attain', 8),
  B('朝着这个方向', 'dare', 8), B('请求替他向鬼神祷告', 'pray', 7, { ask: 1 }), B('祷告很久了', 'pray', 7, { ask: 1, long: 1 }), B('奢侈就会', 'thrift', 8), B('平坦宽广', 'calm', 7.5), B('温和但又严肃', 'manner', 8),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'pray' ? { ask: 0, long: 0 } : {}]));
const COLD = '132,146,176', SHELL = '236,226,196', DARK = '34,45,82', MEAT = '214,120,92', LEAFY = '232,176,84', STONE = '#2b3654';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, moon, spokes } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart, jag } = props(K);
  const person = (x, y, r, k = 0, a = 1, c = LAMP) => { light(x, y, r, c, a); if (k > 0.01 && a > 0.5) light(x, y, r, GOLD, cl(k)); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const track = (P, w = 11, a = 1, c = PALE) => { path(P); ink(c, 0.5 * a, w + 1.8); path(P); ink(DARK, 1, w); };
  const steps = (P, k, n = 14, c = PALE, a = 0.65) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.03) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 2 : -2), 2.4, 1.4); fill(`rgba(${c},${a})`); } } };
  const dash = (f, d = [5, 4]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  /** 说出口的话、歌声：一条波纹线 */
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const d = Math.hypot(x1 - x0, y1 - y0), m = Math.max(3, Math.ceil(d / 4)), nx = -(y1 - y0) / d, ny = (x1 - x0) / d; path(part(Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }), k)); ink(c, a, 1.7); };
  /** 夯土台，顶面中点 (x, y) */
  const block = (x, y, w, F, c = PALE) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#1a2544'); ink(c, 0.85, 1.2); for (let q = y + 8; q < F; q += 8) seg(x - w + 2, q, x + w - 2, q, PALE, 0.15, 0.5); };
  /** 戈：长柄，顶上横着一片刃。柄脚在 (x, y) */
  const ge = (x, y, h, rot, c = PALE, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.8); path([[-3, -h + 4], [15, -h + 7], [20, -h + 11], [13, -h + 12], [-3, -h + 10]]); g.closePath(); fill('#33416a'); ink(c, a, 1.1); });
  const rock = (x, y, w, h, c = PALE) => { path([[x - w, y], [x - w * 0.86, y - h * 0.62], [x - w * 0.34, y - h], [x + w * 0.42, y - h * 0.9], [x + w * 0.95, y - h * 0.45], [x + w, y]]); g.closePath(); fill(STONE); ink(c, 0.95, 1.4); path([[x - w * 0.12, y - h * 0.5], [x + w * 0.95, y - h * 0.45]]); ink(c, 0.4, 0.8); };
  const room = (F, now) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lamp(x, F + 4, 66, 1, now); };
  const grain = (x, y, w, k = 1) => { if (k <= 0.04) return; const h = w * 0.62 * k; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * 0.3 * k, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3 * k, y - h * 0.9, x + w * k, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.2); for (let n = 0; n < w; n++) { const [a, b] = RND[(n + 200) % 400], v = b * b, q = (a * 2 - 1) * w * k * (1 - v) * 0.8; ell(x + q, y - 1.5 - v * h * 0.86, 1.5, 0.9, a * 3); fill('#ffe2a0'); } };
  const ding = (x, y, k, meat = 0) => at(x, y, 0, () => { g.scale(k, k); if (meat) for (const [q, r] of [[-9, 7], [1, 8.5], [11, 6]]) { ell(q, -33, r, 6); fill('#8a4a38'); ink(MEAT, 1, 1); } for (const e of [-13, 0, 13]) seg(e, -13, e * 1.1, 0, GOLD, 1, 3); g.beginPath(); g.moveTo(-18, -32); g.bezierCurveTo(-19, -7, 19, -7, 18, -32); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.3); seg(-21, -32, 21, -32, GOLD, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 2.5, -41, 5, 8); ink(GOLD, 1, 1.3); } for (let q = -12; q <= 12; q += 6) ring(q, -25, 1.8, GOLD, 0.7, 0.8); });
  const rack = (x0, x1, y, F) => { for (const x of [x0, x1]) { seg(x, F, x, y - 7, GOLD, 0.9, 2.2); seg(x - 5, F, x + 5, F, GOLD, 0.9, 2); } seg(x0 - 6, y, x1 + 6, y, GOLD, 1, 2.6); };
  const zhong = (x, y, h, lit = 0) => { const w = h * 0.36; seg(x, y, x, y + 4, GOLD, 0.9, 1.2); const t = y + 4; g.beginPath(); g.moveTo(x - w * 0.68, t); g.lineTo(x + w * 0.68, t); g.lineTo(x + w, t + h); g.quadraticCurveTo(x, t + h * 0.8, x - w, t + h); g.closePath(); fill('#26345a'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(GOLD, 0.95, 1.2); seg(x - w * 0.76, t + h * 0.3, x + w * 0.76, t + h * 0.3, GOLD, 0.5, 0.6); };
  const qing = (x, y, w, lit = 0) => { seg(x, y, x, y + 5, GOLD, 0.9, 1); const t = y + 5; path([[x, t], [x + w, t + w * 0.62], [x + w * 0.8, t + w * 1.02], [x, t + w * 0.5], [x - w * 0.62, t + w * 0.9], [x - w * 0.82, t + w * 0.52]]); g.closePath(); fill('#2e3a5c'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(PALE, 0.95, 1.1); };
  /** 琴瑟：一块长木板，上面一排弦 */
  const se = (x, y, w) => { path([[x - w, y - 2], [x + w, y - 9], [x + w, y - 1], [x - w, y + 6]]); g.closePath(); fill('#6a3d28'); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(x - w + 2, y - 2 + n * 1.3, x + w - 2, y - 9 + n * 1.3, SHELL, 0.8, 0.6); seg(x - w + 6, y + 6, x - w + 6, y + 11, GOLD, 0.9, 2); seg(x + w - 6, y - 1, x + w - 6, y + 5, GOLD, 0.9, 2); };
  /** 一卷竹简，底边中点 (x, y) */
  const roll = (x, y, w = 17, a = 1) => dim(a, () => { g.beginPath(); g.roundRect(x - w, y - 11, w * 2, 11, 3); fill('#4a4330'); ink(GOLD, 0.95, 1); for (let q = -w + 4; q < w - 1; q += 4) seg(x + q, y - 10, x + q, y - 1, GOLD, 0.45, 0.7); for (const e of [-0.5, 0.5]) seg(x + e * w, y - 11, x + e * w, y, PALE, 0.8, 1); });
  const river = (y0, y1, now) => { g.fillStyle = '#1d3a63'; g.fillRect(L, y0, R - L, y1 - y0); seg(L, y0, R, y0, LAMP, 0.8, 1.3); seg(L, y1, R, y1, LAMP, 0.8, 1.3); for (let r = 0; r < 4; r++) { const y = lerp(y0, y1, (r + 0.7) / 4.4); for (let x = L + mod(now * 14 + r * 27, 58) - 58; x < R; x += 58) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 3.4, x + 20, y); g.quadraticCurveTo(x + 27, y + 2.6, x + 34, y); ink(LAMP, 0.55, 1); } } };
  /** 半个葫芦做的瓢 */
  const gourd = (x, y, r) => { g.beginPath(); g.moveTo(x - r, y - r * 0.8); g.bezierCurveTo(x - r, y + r * 0.35, x + r * 0.7, y + r * 0.35, x + r, y - r * 0.5); g.quadraticCurveTo(x + r * 1.5, y - r * 0.5, x + r * 2.3, y - r * 1.15); g.lineTo(x + r * 2.2, y - r * 1.4); g.quadraticCurveTo(x + r * 1.4, y - r * 0.9, x + r, y - r * 0.8); g.closePath(); fill('#7a5c30'); ink(GOLD, 1, 1.2); ell(x, y - r * 0.8, r, r * 0.26); fill('#4a78b0'); ink(LAMP, 0.95, 1); };
  /** 敞口的水盆，底在 (x, y) */
  const basin = (x, y, w) => { path([[x - w, y - w * 0.55], [x - w * 0.62, y], [x + w * 0.62, y], [x + w, y - w * 0.55]]); g.closePath(); fill('#33416a'); ink(GOLD, 1, 1.4); ell(x, y - w * 0.55, w, w * 0.24); fill('#4a78b0'); ink(LAMP, 1, 1.2); ell(x, y - w * 0.55, w * 0.55, w * 0.11); ink(LAMP, 0.5, 0.8); };
  /** 叠好的布，底边中点 (x, y) */
  const folded = (x, y, w, c = SHELL) => { for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(x - w + n, y - 5 - n * 5, w * 2 - n * 2, 5, 2); fill('#5a5648'); ink(c, 0.95, 0.9); } };
  /** 祭坛和香烟，底边中点 (x, y) */
  const altar = (x, y, now, k = 1, c = KING, h = 70) => { for (const [w, q] of [[30, 0], [21, -9]]) { g.beginPath(); g.rect(x - w, y + q - 9, w * 2, 9); fill('#2a3960'); ink(GOLD, 0.95, 1.2); } jar(x - 11, y - 18, 13); jar(x + 11, y - 18, 13); for (const e of [-1, 0, 1]) { const P = []; for (let q = 0; q <= h; q += 4) P.push([x + e * 4 + Math.sin(q * 0.11 - now * 1.4 + e) * (2 + q * 0.07), y - 20 - q]); line(P, k, c, 0.85, 1.4); } };
  const boat = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-34, -10); g.lineTo(34, -10); g.lineTo(26, 5); g.lineTo(-26, 5); g.closePath(); fill(BROWN); ink(GOLD, 1, 1.5); seg(-30, -3, 30, -3, GOLD, 0.5, 0.8); });
  const bow = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-6, -28); g.quadraticCurveTo(18, 0, -6, 28); ink('220,170,110', 1, 3); seg(-6, -28, -6, 28, SHELL, 1, 1); });
  const arrow = (x, y, dx, dy, len = 26) => { const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; seg(x - ux * len, y - uy * len, x, y, GOLD, 1, 1.6); for (const e of [-1, 1]) { seg(x, y, x - ux * 6 - uy * 3.4 * e, y - uy * 6 + ux * 3.4 * e, GOLD, 1, 1.5); seg(x - ux * len, y - uy * len, x - ux * (len + 5) - uy * 3 * e, y - uy * (len + 5) + ux * 3 * e, PALE, 0.9, 1); } };
  const bird = (x, y, k, flap) => at(x, y, 0, () => { g.scale(k, k); path([[-11, 1], [-2, -3], [8, -1], [13, -3], [9, 2], [0, 4]]); g.closePath(); fill('#5a6890'); ink(LAMP, 1, 1.1); for (const [q, e] of [[-2, 1], [3, 0.8]]) { path([[q, -2], [q - 7, -12 * flap * e], [q + 6, -1]]); g.closePath(); fill('#46547c'); ink(LAMP, 1, 1.1); } });
  /** 过错：光上一道红的裂纹（不画圆点，像眼珠） */
  const flaw = (x, y, r, a) => { if (a <= 0.01) return; path([[x - r * 0.3, y - r * 1.05], [x + r * 0.22, y - r * 0.4], [x - r * 0.28, y + r * 0.1], [x + r * 0.2, y + r * 0.5], [x - r * 0.1, y + r * 1.05]]); ink('196,52,40', a, r * 0.24); };
  const split = () => seg(200, 40, 200, 264, PALE, 0.32, 1);
  const kids = (pts, k, r = 7) => { for (const [n, [x, y]] of pts.entries()) { mat(x, y + 13, 17, PALE, 0.7); person(x, y, r, cl(k * 1.6 - n * 0.2)); } };

  return {
    pass({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 6); room(F, now);
      // 前人的竹简从左边一卷卷经过孔子，到右边的学生手里还是原来的样子，一片不多一片不少
      desk(66, F - 14, 48, 22); for (const [x, y] of [[40, 0], [78, 0], [59, 11]]) roll(x, F - 14 - y); glow(66, F - 40, 80, 60, ORA, 0.45); sage(200, F - 24, 11, now); mat(200, F + 4, 30);
      const Q = [[290, 244], [330, 194], [368, 240]]; for (const [n, [x, y]] of Q.entries()) { const u = cl(k * 1.7 - n * 0.34), P = [...bez(66, F - 40, 120, 96, 200, F - 58, 16), ...bez(204, F - 58, 270, 100, x, y - 24, 16)]; line(P, u, GOLD, 0.4, 1); mat(x, y + 12, 20, PALE, 0.8); person(x, y, 8, cl(u * 5 - 4)); if (u > 0.01) roll(...along(P, u), 15); }
    },

    store({ s, now }) {
      const F = 196, a = ramp(s, 0.3, 2.6), b = ramp(s, 2, 5), c = ramp(s, 4, 6.8); room(F, now); for (const x of [133, 267]) seg(x, 44, x, 264, PALE, 0.32, 1);
      // 左：竹片一片片静静落进他的光里；中：书越堆越高，他还在拿下一卷；右：一直教，灯烧着，线没有断
      for (const x of [66, 200, 334]) mat(x, F + 8, 28);
      for (let n = 0; n < 9; n++) { const u = mod(now * 0.12 + n / 9, 1), t = n * 2.4; slip(66 + Math.cos(t) * 52 * (1 - u), F - 24 - 40 * (1 - u) + Math.sin(t) * 30 * (1 - u), 4, 17 * (1 - u * 0.6), u, t); } sage(66, F - 18, 9 + 2 * a, now);
      sage(200, F - 18, 10, now); const h = Math.round(9 * b); for (let n = 0; n < h; n++) roll(n % 2 ? 239 : 161, F + 8 - Math.floor(n / 2) * 12, 15); { const u = mod(now * 0.35, 1); roll(lerp(250, 206, u), lerp(70, F - 34, u), 13, Math.sin(Math.PI * u)); }
      sage(334, F - 26, 10, now); lamp(382, F + 2, 50, 1, now); for (const [n, x] of [290, 322, 354].entries()) { const P = bez(334, F - 18, (x + 334) / 2, F + 6, x, F + 36, 12); line(P, cl(c * 1.6 - n * 0.2), GOLD, 0.9, 1.4); flow(P, now + n, c, GOLD, 2, 2); person(x, F + 40, 6.5, c); }
    },

    worry({ s, now }) {
      const F = 150, X = [50, 150, 250, 350], a = X.map((_, n) => ramp(s, 0.4 + n * 1.3, 1.8 + n * 1.3)); room(F + 28, now); for (const x of [100, 200, 300]) seg(x, 60, x, 196, PALE, 0.32, 1);
      for (const [n, x] of X.entries()) { block(x, F, 38, F + 30); line(bez(200, 236, (x + 200) / 2, 214, x, F + 34, 12), a[n], RED, 0.75, 1.4); }
      // 干裂的土，蔫下去的苗，旁边倒着空瓢
      dim(0.45 + 0.55 * a[0], () => { for (const e of [-24, -8, 10, 25]) path([[50 + e, F], [50 + e + 3, F + 7], [50 + e - 1, F + 14]]), ink('10,14,28', 1, 2); for (const e of [-1, 1]) { const q = 16 * a[0]; g.beginPath(); g.moveTo(50, F); g.quadraticCurveTo(50, F - 38, 50 + e * 18, F - 36 + q); ink(LEAFY, 1, 2.4); ell(50 + e * 21, F - 32 + q * 1.5, 8, 3.6, e * 0.9); fill('#6a5a30'); ink(LEAFY, 1, 1); } });
      dim(0.45 + 0.55 * a[1], () => { roll(133, F, 15); roll(167, F, 15); roll(150, F - 12, 15); });
      dim(0.45 + 0.55 * a[2], () => { path([[232, F], [268, F], [258, F - 52], [250, F - 52]]); g.closePath(); fill('#7a6334'); ink(GOLD, 1, 1.4); glow(254, F - 56, 28, 22, GOLD, 0.8); hut(254, F - 50, 0.42, 1); }); light(224, F - 9, 7.5, LAMP, 1);
      light(350, F - 26, 14, LAMP, 0.95); flaw(350, F - 26, 14, 1);
      sage(200, 240, 10, now); mat(200, 260, 26);
    },

    ease({ s, now }) {
      const F = 212, k = ramp(s, 0.4, 4); stage(now, F); home(200, F, 118, 104);
      // 屋里只有他：灯、琴、一碗热汤；光一呼一吸，慢慢舒展开
      const b = 0.5 + 0.5 * Math.sin(now * 0.9); glow(200, F - 38, 96 * k + 12 * b, 74 * k + 10 * b, GOLD, 0.7);
      mat(200, F - 5, 46); sage(200, F - 36, 12, now); se(126, F - 6, 32); desk(276, F - 18, 24, 18); bowl(270, F - 18, 9, 0.7, 1, now); jar(289, F - 18, 16); seg(118, 118, 118, 126, GOLD, 0.8, 1); lamp(306, F, 62, 0.8, now);
    },

    dream({ s, now }) {
      const F = 226, seen = ramp(s, 0, 0.8), out = ramp(s, 2.2, 5.6), y = 112; stage(now, F, FAR, 0.8); moon(334, 24, 0.7);
      // 从前梦里有周公和宫室；现在梦的圈还在，里面空了
      dash(() => { ell(200, y, 104, 58); fill('rgba(26,36,68,0.85)'); ink(GOLD, 0.95, 1.8); }, [7, 6]); for (const [x, q, r] of [[196, 182, 5], [193, 195, 3]]) ring(x, q, r, GOLD, 0.9, 1.3);
      dim(seen * (1 - out), () => { hall(200, y + 38, 0.72); glow(200, y + 6, 80, 50, ORA, 0.7); light(200, y + 16, 9, ORA, 1); });
      mat(190, F + 14, 52); light(190, F - 12, 11, GOLD, 0.95 - 0.35 * out); ring(190, F - 12, 18, GOLD, 0.7, 1.2); for (const [n, x] of [246, 262].entries()) roll(x, F + 14 - n * 12, 15); 
    },

    arts({ s, now }) {
      const F = 96, k = ramp(s, 0.4, 2.6), u = (n) => ramp(s, 2.6 + n * 0.6, 3.6 + n * 0.6); sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 10, z, now);
      // 正中的金路通到地平线是道；两边是六艺：礼器、钟、弓，车轮、笔、算筹
      glow(200, F, 120 * k, 50 * k, GOLD, 0.85 * k); path([[194, F], [206, F], [252, 310], [148, 310]]); g.closePath(); fill(k > 0.1 ? '#7a6334' : '#26325a'); ink(GOLD, 0.4 + 0.6 * k, 1.8);
      const P = [[84, 138], [50, 194], [104, 240], [316, 138], [350, 194], [296, 240]]; for (const [n, [x, y]] of P.entries()) { line(bez(200, 216, (x + 200) / 2, y - 8, x + (x < 200 ? 24 : -24), y, 14), u(n), GOLD, 0.7, 1.2); glow(x, y, 34, 30, GOLD, 0.15 + 0.5 * u(n)); }
      ding(84, 156, 0.95); rack(30, 70, 172, 214); zhong(50, 172, 26, u(1)); at(104, 240, 0, () => { bow(0, 0, 0.8); arrow(20, 0, 1, 0, 30); }); spokes(316, 138, 18, now * 0.4 * u(3), PALE, 1);
      slips(326, 204, 34, 24, 0.5); at(372, 190, 0.35, () => { seg(0, -22, 0, 8, '200,150,96', 1, 3.2); path([[-3.4, 8], [3.4, 8], [0, 19]]); g.closePath(); fill('#e8e2d0'); });
      for (let n = 0; n < 5; n++) seg(276 + n * 7, 228, 276 + n * 7, 250, SHELL, 1, 2.6); seg(274, 222, 306, 222, SHELL, 1, 2.6);
      sage(200 + Math.sin(now * 0.7) * 10, 216, 12, now);
    },

    gift({ s, now }) {
      const F = 200, go = ramp(s, 0.4, 3), k = ramp(s, 3.4, 6); stage(now, F); home(300, F, 72, 86);
      // 来求学的人把一小捆肉干放到案上；孔子收下，就教他
      mat(310, F - 4, 30); sage(310, F - 32, 11.5, now); desk(200, F + 22, 40, 20); const x = lerp(84, 200, go), y = lerp(F + 6, F + 22, go) - Math.sin(Math.PI * go) * 16;
      for (let n = 0; n < 10; n++) { const [a, b] = RND[n + 9], X = x - 27 + n * 6, h = 25 + a * 11, w = (b - 0.5) * 7; path([[X - 2.6, y], [X - 3.2 + w * 0.4, y - h * 0.5], [X - 2.2 + w, y - h], [X + 2.4 + w, y - h + 3], [X + 3.2 + w * 0.4, y - h * 0.5], [X + 2.6, y]]); g.closePath(); fill('#5e3426'); ink('176,112,84', 1, 1); seg(X + w * 0.3, y - 4, X + w * 0.8, y - h + 5, '214,170,140', 0.6, 0.9); } seg(x - 31, y - 15, x + 31, y - 15, SHELL, 1, 2.2);
      person(lerp(46, 128, go), F + 12, 9.5, k); mat(128, F + 30, 22, PALE, 0.8); for (const [n, q] of [18, -20, -62].entries()) light(q, F + 22 + (n % 2) * 8, 7, LAMP, 0.8);
      const P = bez(300, F - 36, 206, F - 96, 132, F, 22); line(P, k, GOLD, 1, 2); flow(P, now, k, GOLD, 4, 2.8);
    },

    strain({ s, now }) {
      const F = 214, tight = ramp(s, 0.2, 2.4), k = ramp(s, 4, 6.6); room(F, now);
      // 学生自己先想，线越缠越紧，缠到想不通了，孔子才伸手，线一下子理顺
      const N = 130, P = Array.from({ length: N + 1 }, (_, n) => { const u = n / N, t = u * TAU, x0 = 120 + Math.sin(t * 5 + 0.4) * 46 * (1 - 0.35 * tight) + Math.sin(t * 8) * 14, y0 = 112 + Math.cos(t * 6) * 34 * (1 - 0.3 * tight) + Math.cos(t * 9 + 1) * 11, v = 1 - u, x1 = v * v * 122 + 2 * u * v * 206 + u * u * 288, y1 = v * v * (F - 28) + 2 * u * v * 30 + u * u * (F - 30); const w = (1 - k) * Math.sin(now * 7 + n) * tight * 0.9; return [lerp(x0, x1, k) + w, lerp(y0, y1, k)]; }); if (k > 0.02) { path(Array.from({ length: N + 1 }, (_, n) => { const t = (n / N) * TAU; return [120 + Math.sin(t * 5 + 0.4) * 30 + Math.sin(t * 8) * 14, 112 + Math.cos(t * 6) * 24 + Math.cos(t * 9 + 1) * 11]; })); ink(LAMP, 0.2 * k, 1.2); } path(P); ink(LAMP, 1 - k, 1.7); path(P); ink(GOLD, k, 2.4);
      mat(120, F + 12, 30, PALE); person(120, F - 14, 11, k); for (const e of [-7, 0, 7]) seg(120 + e, F - 30, 120 + e * 1.4, F - 42, LAMP, tight * (1 - k), 1.5);
      sage(300, F - 20, 12, now); mat(300, F + 8, 32); const Q = bez(288, F - 28, 260, 118, 182, 112, 18); line(Q, ramp(s, 3.2, 4.2), GOLD, 1 - k, 2.2);
    },

    corner({ s, now }) {
      const F = 224, one = ramp(s, 0.4, 2), own = ramp(s, 2.4, 5.6); room(F, now);
      const sq = (cx, ok) => { const w = 46, cy = 112, C = [[cx + (ok ? w : -w), cy + w], [cx + (ok ? w : -w), cy - w], [cx + (ok ? -w : w), cy - w], [cx + (ok ? -w : w), cy + w]]; path([...C, C[0]]); dash(() => ink(PALE, 0.6, 1.3)); if (ok) { path(part(Array.from({ length: 41 }, (_, n) => along([...C, C[0]], n / 40)), own)); ink(GOLD, 1, 3); }
        for (const [n, [x, y]] of C.entries()) { const on = n === 0 ? one : ok ? cl(own * 4 - n + 0.3) : 0, ex = x < cx ? 1 : -1, ey = y < cy ? 1 : -1; path([[x + ex * 19, y], [x, y], [x, y + ey * 19]]); ink(on > 0.02 ? GOLD : COLD, on > 0.02 ? 0.3 + 0.7 * on : 0.45, on > 0.02 ? 4.6 : 1.6); if (on > 0.02) glow(x, y, 26 * on, 26 * on, GOLD, 0.7); }
        const px = cx; mat(px, F + 12, 26, ok ? GOLD : COLD, 0.9); person(px, F - 14, 10, ok ? own : 0, 1, ok ? LAMP : COLD); if (ok) line(bez(px, F - 24, px - 60, F - 60, px - w, cy + w + 4, 12), own, GOLD, 0.8, 1.4); return C[0]; };
      const a = sq(92, true), b = sq(308, false); sage(200, F - 18, 11.5, now); mat(200, F + 10, 24);
      line(bez(192, F - 26, 180, 186, ...a, 12), one, GOLD, 1, 2); line(bez(208, F - 26, 220, 186, ...b, 12), one * (1 - ramp(s, 5.4, 7)), GOLD, 1, 2);
    },

    mourn({ s, now }) {
      const F = 204, k = ramp(s, 0.8, 4); room(F, now);
      // 左：守丧的人，光很暗，旁边叠着麻布；中：孔子面前的饭几乎没动；右：琴静静放着，没有声音
      mat(74, F + 14, 32, PALE, 0.8); light(74, F - 10, 9.5, COLD, 0.7 + 0.08 * Math.sin(now)); folded(122, F + 18, 15); desk(200, F + 10, 44, 20); bowl(182, F + 10, 13, 0.95 - 0.12 * k, 1 - k, now); bowl(218, F + 10, 10, 0.8, 0); { seg(232, F + 9, 244, F + 7, GOLD, 1, 1.6); seg(232, F + 6, 244, F + 4, GOLD, 1, 1.6); }
      glow(200, F - 22, 60, 50, GOLD, 0.3 * (1 - k)); light(200, F - 22, 11, GOLD, 1 - 0.25 * k); ring(200, F - 22, 18, GOLD, 0.8, 1.2); se(326, F + 14, 46); lamp(270, F + 2, 56, 0.6, now);
    },

    employ({ s, now }) {
      const F = 150, a = ramp(s, 0.4, 3), b = ramp(s, 3.6, 6.2); sky(0.95); plane(F - 34); split();
      // 左：官署亮着，来请他们，两个人一起出来做事；右：官署暗着，两个人回屋里，光收起来
      for (const [e, on] of [[-1, 1], [1, 0]]) { const X = 200 + e * 98; hall(X, F, 0.86, on ? 1 : 0.5); path([[X - 10, F], [X + 10, F], [X + 24, 300], [X - 24, 300]]); g.closePath(); fill(on ? '#6a5a34' : '#26325a'); ink(on ? GOLD : PALE, on ? 0.9 : 0.4, 1.3); if (on) { glow(X, F - 30, 80, 50, GOLD, 0.7); light(X, F - 26, 8, KING, 1); wave(X, F - 16, X, F + 34, now, KING, 0.9, a, 2.6); } }
      for (const [q, c] of [[-16, GOLD], [16, LEAF]]) { const y = lerp(250, 206, a) + (c === LEAF ? 9 : 0); light(102 + q, y, 10, c, 1); glow(102 + q, y, 46 * a, 46 * a, c, 0.7 * a); }
      home(338, 256, 40, 44); for (const [q, c] of [[-11, GOLD], [11, LEAF]]) { const x = lerp(292, 338, b) + q, y = lerp(222, 236, b) + (c === LEAF ? 5 : 0); if (b > 0.9) { mat(338, 251, 24, COLD, 0.7); } light(x, y, lerp(9.5, 6, b), c, 1 - 0.15 * b); ring(x, y, 10, c, b * 0.7, 1); }
    },

    tiger({ s, now }) {
      const F = 126, k = ramp(s, 0.4, 3.4); sky(0.9); plane(F - 20); river(196, 246, now);
      // 上：没有兵器的一点光迎着老虎冲；下：船停在岸边不用，一点光自己蹚进河心。孔子在另一头，没有跟去
      at(112, 166, 0, () => { g.scale(1.3, 1.3); const C = '#b8742e', T = '255,206,130'; for (const x of [-26, -18, 15, 23]) { path([[x, -18], [x + 2, -8], [x, 0]]); ink('168,102,40', 1, 6); seg(x - 1, 0, x + 6, 0, SHELL, 0.9, 2.4); }
        g.beginPath(); g.moveTo(-32, -30); g.bezierCurveTo(-18, -39, 8, -32, 22, -39); g.lineTo(28, -20); g.bezierCurveTo(12, -12, -18, -11, -31, -17); g.closePath(); fill(C); ink(T, 1, 1.2); for (let n = 0; n < 7; n++) { path([[-26 + n * 7.4, -34 + (n % 2)], [-23 + n * 7.4, -26], [-26 + n * 7.4, -20]]); ink('44,26,14', 1, 2.2); }
        g.beginPath(); g.moveTo(-31, -28); g.bezierCurveTo(-46, -30, -44, -48 + Math.sin(now * 2) * 3, -52, -50); ink('184,116,46', 1, 4); ell(32, -36, 11, 9.5); fill(C); ink(T, 1, 1.2); for (const e of [-1, 1]) { ell(32 + e * 7, -45, 3.4, 3.4); fill(C); ink(T, 1, 1); } ell(40, -32, 5.4, 4.4); fill('#ecd8b0'); path([[37, -29], [43, -26], [45, -31]]); ink(RED, 1, 1.6); for (const y of [-42, -39]) seg(28, y, 34, y - 0.6, '44,26,14', 1, 1.4); });
      const x = lerp(262, 196, k); light(x, 150, 9.5, LAMP, 1); ring(x, 150, 15, RED, 0.95, 1.7); for (let n = 0; n < 3; n++) seg(x + 20 + n * 3, 142 + n * 8, x + 32 + n * 3, 142 + n * 8, LAMP, 0.8, 1.4);
      boat(64, 206, 0.9); seg(34, 198, 22, 186, GOLD, 0.9, 1.2); const w = lerp(120, 218, k), y = 218 + Math.sin(now * 2) * 2; light(w, y, 9.5, LAMP, 0.95); ring(w, y, 15, RED, 0.95, 1.7); for (const q of [18, 27]) { g.beginPath(); g.ellipse(w, y + 8, q, q * 0.3, 0, 0, Math.PI); ink(LAMP, 0.9, 1.3); }
      sage(348, 158, 11, now); mat(348, 178, 24);
    },

    plan({ s, now }) {
      const a = ramp(s, 0.3, 3), b = ease(cl((s - 3.4) / 4)); sky(0.95); plane(86); river(196, 250, now);
      // 先在案上画好怎么过河，再照着画的线坐船过去
      const M = bez(118, 142, 170, 108, 220, 132, 12).concat(bez(226, 134, 256, 146, 286, 116, 10)); path([[92, 104], [308, 104], [322, 154], [78, 154]]); g.closePath(); fill('#4a4330'); ink(GOLD, 1, 1.5); for (let x = 104; x < 306; x += 11) seg(x, 105, x + (x - 200) * 0.12, 153, GOLD, 0.22, 0.7); seg(88, 154, 88, 174, GOLD, 1, 2.6); seg(312, 154, 312, 174, GOLD, 1, 2.6);
      for (const [x, y] of [[150, 118], [206, 142], [252, 120]]) rock(x, y + 5, 7, 9); dash(() => line(M, a, SHELL, 1, 2.2)); light(...M.at(-1), 3, GOLD, a);
      sage(52, 134, 11, now); mat(52, 154, 24); person(350, 134, 9, 0.2); mat(350, 152, 20, PALE);
      const Q = M.map(([x, y]) => [lerp(20, 380, (x - 118) / 168), 226 + (y - 129) * 0.45]); for (const [x, y] of [[88, 214], [216, 244], [306, 212]]) rock(x, y + 6, 12, 15); dash(() => line(Q, 1, GOLD, 0.75, 1.6)); const [x, y] = along(Q, 0.08 + b * 0.8); boat(x, y + 2, 0.95); for (const q of [-17, 0, 17]) light(x + q, y - 14, 5.4, LAMP, 1);
    },

    whip({ s, now }) {
      const F = 176, k = ramp(s, 3, 6), out = ramp(s, 2.2, 4.6); sky(0.95); plane(F - 40);
      // 左上：贵人的车和财富，要是求得到，拿鞭子开道也肯；求不到，他就回到右边的书和琴
      track([[L, 146], [R, 146]], 20); dim(1 - 0.6 * out, () => { cart(78, 152, 0.95, now * 2.4 * (1 - out), now * (1 - out)); light(74, 112, 8, KING, 1); for (const [x, w] of [[-10, 26], [30, 18]]) grain(x, 134, w); });
      const x = lerp(212, 290, k), y = lerp(132, 206, k); if (out < 0.98) dim(1 - out, () => { seg(214, 140, 224, 116, ORA, 1, 2.6); g.beginPath(); g.moveTo(224, 116); g.quadraticCurveTo(250, 96 + Math.sin(now * 4) * 6, 262, 124); ink(ORA, 1, 1.8); });
      steps(bez(212, 140, 236, 180, 290, 206, 16), k, 12, GOLD); glow(300, 220, 100 * k, 60 * k, GOLD, 0.6 * k); mat(290, 226, 28); slips(320, 236, 48, 24, 0.4 + 0.5 * k); se(226, 238, 32); if (k > 0.8) wave(200, 214, 252, 204, now, GOLD, (k - 0.8) * 4, 1, 3); sage(x, y, 11, now); tree(384, 190, 1.2, now);
    },

    careful({ s, now }) {
      const F = 196, X = [72, 200, 328], a = X.map((_, n) => ramp(s, 0.5 + n * 1.5, 2.2 + n * 1.5)); room(F, now); for (const [n, x] of X.entries()) { block(x, F - 34, 48, F + 10, a[n] > 0.5 ? GOLD : PALE); glow(x, F - 62, 66 * a[n], 54 * a[n], GOLD, 0.5); }
      // 斋戒的水盆，战争的兵器，疾病的药罐；他慢慢走到每一样跟前，双倍当心
      basin(72, F - 34, 26); for (const e of [-1, 0, 1]) ge(200 + e * 17, F - 34, 74, e * 0.07, PALE); { const y = F - 34; for (const e of [-1, 1]) seg(328 + e * 9, y - 18, 328 + e * 17, y, GOLD, 1, 2.4); for (let n = -1; n <= 1; n++) { const h = 11 + 3 * Math.sin(now * 6 + n * 2); path([[328 + n * 6 - 3, y], [328 + n * 6, y - h], [328 + n * 6 + 3, y]]); g.closePath(); fill(`rgba(${ORA},0.9)`); } jar(328, y - 16, 36, 1); for (const e of [-1, 1]) { const P = []; for (let q = 0; q < 26; q += 3) P.push([328 + e * 4 + Math.sin(q * 0.3 + now * 2 + e) * 2.4, y - 56 - q]); path(P); ink(LAMP, 0.7, 1.2); } }
      const u = ramp(s, 2, 3.4) + ramp(s, 3.8, 5.2); const x = lerp(72, 328, u / 2); mat(x, F + 50, 24); sage(x, F + 32, 11, now); for (const [n, q] of X.entries()) line([[q, F + 12], [q, F + 22]], a[n], GOLD, 0.9, 2);
    },

    shao({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3), up = ramp(s, 2, 5); room(F, now); rack(36, 254, 62, F); for (let n = 0; n < 5; n++) zhong(58 + n * 30, 62, 40 - n * 4, k * (0.4 + 0.6 * Math.max(0, Math.sin(now * 2.6 - n * 1.2)))); for (let n = 0; n < 2; n++) qing(208 + n * 28, 62, 13 - n * 2, k * Math.max(0, Math.sin(now * 2.6 - 5 - n)));
      // 钟磬一齐响，声音都流到他那里；面前一锅肉还满着，他不觉得有味道
      for (let n = 0; n < 4; n++) { const P = bez(70 + n * 46, 112, 200 + n * 18, 120 + n * 14, 306, F - 40, 24).map(([x, y], m) => [x, y + Math.sin(m * 0.8 - now * 3 + n) * 4]); line(P, k, GOLD, 0.8, 1.5); }
      glow(306, F - 40, 90 * up, 80 * up, GOLD, 0.7 * up); sage(306, F - 40, 12.5, now); rays(306, F - 40, 25, 25 + 10 * up, 16, GOLD, up, now * 0.2); mat(306, F + 2, 36); ding(228, F + 38, 1.1, 1); for (const e of [-6, 6]) { const P = []; for (let q = 0; q < 22; q += 3) P.push([228 + e + Math.sin(q * 0.3 + now * 2 + e) * 2, F - 8 - q]); path(P); ink(LAMP, 0.6, 1.2); }
    },

    fight({ s, now }) {
      const F = 172, k = ramp(s, 0.5, 3); stage(now, F, [], 0.85);
      // 台上是君位。儿子占着，父亲从城外要进来，两边顶着；下面冉有和子贡在说这件事
      block(218, F - 50, 40, F + 4, KING); block(218, F - 62, 24, F - 50, GOLD); mat(218, F - 64, 18, KING); glow(218, F - 78, 60, 40, KING, 0.5); light(218, F - 78, 10.5, KING, 1); g.beginPath(); g.rect(128, F - 84, 14, 88); fill('#26345a'); ink(PALE, 1, 1.3); for (let y = F - 74; y < F; y += 10) seg(129, y, 141, y, PALE, 0.3, 0.7); hall(318, F + 4, 0.78);
      const x = lerp(30, 104, k); light(x, F - 14, 12, KING, 1); steps([[-20, F + 2], [92, F + 2]], k, 9, KING); for (const [n, q] of [0, 1].entries()) { const j = Math.sin(now * 5 + n) * 2; jag([[x + 16, F - 20 - n * 9], [lerp(x, 200, 0.4), F - 36 - n * 10 + j], [lerp(x, 200, 0.55), F - 30 - n * 10 - j], [198, F - 66 - n * 9]], k * 0.95, 2.2); }
      person(150, 236, 9); mat(150, 252, 22, PALE); light(250, 236, 9, TEAL, 1); mat(250, 252, 22, TEAL); wave(162, 234, 238, 234, now, LAMP, 0.95, ramp(s, 3.4, 5), 3);
    },

    yield({ s, now }) {
      const F = 190, k = ease(cl((s - 0.8) / 5.4)), z = ramp(s, 5, 7); sky(1); for (const [x, w, h] of [[40, 130, 96], [360, 130, 104], [-150, 150, 110], [560, 160, 116], [-330, 130, 90], [740, 130, 90]]) { path([[x - w, F], [x - w * 0.4, F - h * 0.6], [x, F - h], [x + w * 0.3, F - h * 0.66], [x + w, F]]); g.closePath(); fill('#1a2648'); ink(PALE, 0.8, 1.3); for (let n = 1; n < 4; n++) { path([[x - w * 0.4 + n * 6, F - h * 0.6 + n * 9], [x, F - h + n * 15], [x + w * 0.3, F - h * 0.66 + n * 9]]); ink(PALE, 0.22, 0.8); } } ground(F);
      // 君位空着，谁也没有坐；两兄弟往相反的方向走开，光都是暖的、稳的
      block(200, F - 26, 44, F + 10, GOLD); block(200, F - 40, 25, F - 26, GOLD); mat(200, F - 42, 19, KING); glow(200, F - 46, 60, 40, KING, 0.35);
      for (const e of [-1, 1]) { const P = bez(200 + e * 58, F + 22, 200 + e * 100, F + 44, 200 + e * 154, F + 34, 18); steps(P, k, 13, ORA); const [x, y] = along(P, k); light(x, y - 8, 10.5, ORA, 1); glow(x, y - 8, 56 * z, 46 * z, GOLD, 0.9 * z); ring(x, y - 8, 17, GOLD, z, 1.7); }
    },

    cloud({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 3); stage(now, F); const x = 200 + Math.sin(now * 0.16 - 0.7) * 70, y = 72;
      // 下：一碗粗粮、一瓢冷水、一张席，光是亮的；上：车马钱粮在浮云上，飘过去，和他不相干
      const puff = (cx, cy, z, a) => { for (const [dx, dy, r] of [[-62, 8, 22], [-34, -1, 30], [2, -4, 34], [38, 1, 28], [66, 9, 19]]) { ell(cx + dx * z, cy + dy * z, r * z, r * 0.56 * z); fill(`rgba(56,70,110,${a})`); g.beginPath(); g.ellipse(cx + dx * z, cy + dy * z, r * z, r * 0.56 * z, 0, Math.PI * 1.08, Math.PI * 1.92); ink(LAMP, 0.7 * a, 1.2); } };
      dim(0.75, () => { hall(x - 16, y - 2, 0.5); grain(x + 40, y - 2, 15); jar(x + 62, y, 17); jar(x - 62, y, 17); }); puff(x, y + 12, 1, 0.95); for (const [q, w, z] of [[-150, 40, 0.8], [-300, 80, 1], [540, 46, 0.9], [700, 80, 0.8]]) puff(q + Math.sin(now * 0.16 + q) * 30, w, z, 0.5);
      glow(200, F - 14, 110 * k, 90 * k, GOLD, 0.7 * k); mat(200, F + 24, 66); sage(200, F - 14, 12.5, now); rays(200, F - 14, 25, 25 + 9 * k, 16, GOLD, k, now * 0.18); bowl(156, F + 24, 14, 0.9, 0); gourd(232, F + 24, 11);
    },

    change({ s, now }) {
      const F = 104, k = ease(cl(s / 7)), Y = 196, bx = 226; sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [50, 0.8], [350, 0.8], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 8, z, now);
      // 一条往前的路：前半段有绊脚的红石头；读了《易》以后的那一段，平平的没有石头
      track([[L, Y], [R, Y]], 36); path([[bx + 18, Y], [R, Y]]); ink(GOLD, 0.35 * ramp(s, 3.6, 6), 34); for (const [x, w] of [[52, 11], [104, 9], [156, 12], [-30, 11], [-110, 10], [-200, 12], [-300, 10]]) rock(x, Y + 12, w, w * 1.3, RED);
      const lit = ramp(s, 3, 4.6); glow(bx, 142, 76 * lit, 44 * lit, GOLD, 0.8 * lit); desk(bx, 146, 50, 20); slips(bx - 44, 146, 54, 26, 0.3 + 0.7 * lit); for (let n = 0; n < 9; n++) seg(bx + 22 + n * 2.4, 145, bx + 18 + n * 3.4, 108 - (n % 3) * 4, LEAFY, 1, 1.4); seg(bx + 22, 128, bx + 44, 128, SHELL, 1, 2);
      const x = lerp(18, 340, k); let y = Y - 10; for (const q of [52, 104, 156]) y -= 13 * Math.max(0, 1 - Math.abs(x - q) / 20); steps([[18, Y + 6], [340, Y + 6]], k, 24, GOLD); sage(x, y, 11, now);
    },

    speech({ s, now }) {
      const F = 176, k = ramp(s, 0.6, 3), z = ramp(s, 3, 5.6); room(F, now); const X = [76, 200, 324];
      // 读《诗》、读《书》、行礼，三处说出来的是同一种话；四面来的人都听得懂
      for (const [n, x] of X.entries()) { block(x, F - 40, 46, F + 6, GOLD); if (n < 2) slips(x - 32, F - 40, 56, 30, 0.8); else ding(x, F - 40, 1.05); wave(200 + (x - 200) * 0.12, 216, x, F + 8, now, GOLD, 1, k, 3.6); }
      const C = [[24, 226, LAMP], [58, 250, TEAL], [102, 230, PINK], [298, 230, LEAF], [342, 250, ORA], [376, 226, LAMP], [-30, 244, TEAL], [430, 244, PINK]]; for (const [n, [x, y, c]] of C.entries()) { light(x, y, 7, c, 0.95); ring(x, y, 12, GOLD, cl(z * 2 - n * 0.12), 1.6); } mat(200, 252, 30); sage(200, 230, 12, now);
    },

    silent({ s, now }) {
      const F = 206, k = ramp(s, 0.5, 2.6), e = ramp(s, 3, 5); stage(now, F); hall(316, F, 0.95); mat(300, F + 28, 28, KING); glow(300, F + 6, 60, 50, KING, 0.5); light(300, F + 6, 11.5, KING, 1);
      // 叶公的问话到了子路面前，子路这边什么也没有回：说话的圈是空的
      wave(284, F + 2, 132, F + 2, now, KING, 1, k, 4); person(108, F + 6, 11); mat(108, F + 28, 28, PALE); dash(() => { ell(108, 128, 54, 34); fill(`rgba(26,36,68,${0.8 * e})`); ink(LAMP, e, 1.8); }, [6, 5]); for (const [x, y, r] of [[108, 174, 4.6], [108, 186, 3]]) ring(x, y, r, LAMP, e, 1.3);
    },

    forget({ s, now }) {
      const F = 206, t = cl(s / 7.4), k = ramp(s, 0.3, 2.4); stage(now, F, FAR.slice(0, 3));
      // 他埋头在书里，饭放凉了没有动；旁边的树从绿变黄、落光叶子，他也不知道
      const X = 318, G = ramp(t, 0.2, 0.5), D = ramp(t, 0.55, 0.95); for (const [a, b, c, d, w] of [[0, 0, 0, -62, 6], [0, -40, -34, -78, 3], [0, -48, 34, -86, 3], [0, -60, -14, -104, 2.4], [0, -60, 18, -110, 2.4], [-18, -58, -44, -62, 1.8], [18, -66, 46, -70, 1.8]]) seg(X + a, F + 4 + b, X + c, F + 4 + d, '170,150,130', 1, w);
      for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 60], r = Math.sqrt(a), x = X + Math.cos(b * TAU) * r * 56, y = F - 80 + Math.sin(b * TAU) * r * 40, f = cl(D * 2.2 - c * 1.2), yy = lerp(y, F + 8 + d * 34, f), xx = x + Math.sin(f * 6 + n) * 10 * f; const m = cl(G * 1.8 - d * 0.8); ell(xx, yy, 5, 3.2, a * 6); fill(`rgb(${lerp(70, 226, m)},${lerp(140, 160, m)},${lerp(110, 60, m)})`); }
      glow(130, F - 24, 110 * k, 80 * k, GOLD, 0.7 * k); mat(130, F + 26, 58); desk(130, F, 48, 20); slips(90, F, 76, 26, k); sage(130, F - 44, 12, now); rays(130, F - 44, 24, 24 + 8 * k, 14, GOLD, k * 0.9, now * 0.3); bowl(214, F + 26, 14, 0.95, 1 - ramp(s, 0.5, 2.6), now); se(48, F + 32, 30);
    },

    seek({ s, now }) {
      const F = 96, k = ease(cl(s / 7)), Y = 200; sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [60, 0.8], [350, 0.8], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 8, z, now);
      // 起先只是很小的一点光；沿着老路一卷卷拾，光一点点大起来
      track([[L, Y], [R, Y]], 40); const x = lerp(20, 330, k), N = [70, 118, 166, 214, 262, 306]; let got = 0; for (const [n, q] of N.entries()) { if (x > q - 8) got++; else roll(q, Y + 8 + (n % 2) * 6, 15); } steps([[20, Y + 6], [330, Y + 6]], k, 22, GOLD);
      const r = 5 + 8 * k; glow(x, Y - 14, 30 + 50 * k, 26 + 44 * k, GOLD, 0.7); for (let n = 0; n < got; n++) roll(x - 28 - Math.floor(n / 3) * 34, Y + 12 - (n % 3) * 12, 15); sage(x, Y - 14, r, now); for (let n = 0; n < 3; n++) if (k < 0.98) seg(x + 14 + n * 2, Y - 24 + n * 9, x + 24 + n * 2, Y - 24 + n * 9, GOLD, 0.6, 1.2);
    },

    unsaid({ s, now }) {
      const F = 232, k = ramp(s, 1.4, 4.6), a = 1 - 0.55 * k; room(F, now);
      dim(a, () => { // 两头蛇
        g.beginPath(); for (let u = 0; u <= 1.001; u += 0.03) g.lineTo(34 + u * 100, 84 + Math.sin(u * TAU * 1.5 + now * 1.3) * 13); ink('96,150,120', 1, 8); ink('180,230,190', 1, 1); for (const [x, u, e] of [[34, 0, -1], [134, 1, 1]]) { const y = 84 + Math.sin(u * TAU * 1.5 + now * 1.3) * 13; ell(x + e * 5, y, 9, 6); fill('#609678'); ink('180,230,190', 1, 1.2); path([[x + e * 14, y], [x + e * 21, y - 3]]); ink(RED, 1, 1.4); path([[x + e * 14, y], [x + e * 21, y + 3]]); ink(RED, 1, 1.4); }
        light(318, 114, 10, LAMP, 1); ding(318, 98 + Math.sin(now * 2) * 2, 1.5); for (const e of [-1, 1]) seg(318 + e * 8, 108, 318 + e * 18, 98, LAMP, 1, 2);
        ge(48, 196, 70, 0.62, RED); ge(104, 196, 70, -0.62, RED); altar(320, 222, now, 1, KING, 34); });
      // 四样都在边上暗下去；他说的话只往学生那里去，一句也不往那四样
      glow(200, 160, 80, 70, GOLD, 0.5); mat(200, 186, 30); sage(200, 160, 12.5, now); for (const x of [160, 200, 240]) { wave(200 + (x - 200) * 0.2, 176, x, 226, now, GOLD, 0.95, k, 2.4); person(x, 240, 7.5, k * 0.6); }
    },

    three({ s, now }) {
      const F = 104, Y = 188, x0 = 40 * ease(cl(s / 7)), a = ramp(s, 1.2, 3.4), b = ramp(s, 4, 6.4); sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [60, 0.8], [350, 0.8], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 8, z, now);
      // 三个人同路。前面那个身上有一圈金的好处，孔子学过来；后面那个身上有红点，他看见，就把自己身上那一点擦掉
      track([[L, Y], [R, Y]], 54); const A = 280 + x0, M = 176 + x0, C = 72 + x0; for (const x of [A, M, C]) steps([[x - 60, Y + 14], [x - 8, Y + 14]], 1, 6);
      light(A, Y - 10, 13, LAMP, 1); rays(A, Y - 10, 19, 27, 12, GOLD, 1, now * 0.2); light(C, Y - 10, 13, LAMP, 1); flaw(C, Y - 10, 13, 1);
      light(M, Y - 10, 13, GOLD, 1); rays(M, Y - 10, 19, 27, 12, GOLD, a, now * 0.2); flaw(M, Y - 10, 13, 1 - b); line(bez(A - 14, Y - 26, (A + M) / 2, Y - 70, M + 10, Y - 28, 16), a, GOLD, 1, 2); dash(() => line(bez(M - 12, Y - 26, (M + C) / 2, Y - 62, C + 10, Y - 26, 16), ramp(s, 3.4, 4.6), PALE, 1, 1.6));
    },

    huan({ s, now }) {
      const F = 210, k = ramp(s, 0.3, 2.4), h = ramp(s, 2, 4.4), Y = F - 26, X = 158; stage(now, F, FAR, 1);
      // 光从天上落到他身上；桓魋的戈逼过来，到他跟前就再也进不去
      for (const [w, a] of [[34, 0.16], [16, 0.3]]) { path([[X - w * 0.4, -420], [X + w * 0.4, -420], [X + w, F + 6], [X - w, F + 6]]); g.closePath(); fill(`rgba(${GOLD},${a * k})`); } for (let n = 0; n < 6; n++) { const u = mod(now * 0.2 + n / 6, 1); light(X + Math.sin(n * 2) * 8, lerp(-60, Y, u), 2.4, GOLD, k * (1 - u * 0.5)); }
      mat(X, F + 12, 34); glow(X, Y, 90, 80, GOLD, 0.6 * k); sage(X, Y, 13, now); g.beginPath(); g.arc(X, Y, 46, -1, 1); ink(GOLD, h, 3); glow(330, Y, 70, 60, RED, 0.6); light(330, Y, 12, RED, 1);
      for (const [n, dy] of [-22, 0, 22].entries()) { const tip = lerp(268, X + Math.sqrt(52 * 52 - dy * dy), h) + (h > 0.95 ? Math.sin(now * 9 + n) * 1.4 : 0); seg(tip, Y + dy, tip + 92, Y + dy * 0.7, RED, 1, 2.2); path([[tip, Y + dy], [tip + 17, Y + dy - 6], [tip + 13, Y + dy], [tip + 17, Y + dy + 6]]); g.closePath(); fill('#6a3440'); ink(RED, 1, 1.4); if (h > 0.9) for (const e of [-1, 1]) seg(tip - 2, Y + dy + e * 4, tip - 7, Y + dy + e * 9, GOLD, 0.9, 1.5); }
    },

    open({ s, now }) {
      const F = 196, k = ramp(s, 1.2, 4.4); stage(now, F); home(200, F, 150, 112); glow(200, F - 40, 140 * k, 90 * k, GOLD, 0.6 * k);
      // 帘子一卷起来，屋里的书、琴、饭碗、他自己，样样都看得见
      mat(200, F - 4, 40); sage(200, F - 36, 12.5, now); desk(112, F - 18, 34, 18); slips(84, F - 18, 52, 24, 0.9); se(292, F - 10, 36); bowl(248, F - 4, 10, 0.8, 1, now);
      const y0 = F - 104, h = lerp(102, 10, k); for (const x of [102, 200, 298]) { g.beginPath(); g.rect(x - 47, y0, 94, h); fill('#3f3a2a'); ink(GOLD, 0.95, 1.2); for (let y = y0 + 4; y < y0 + h; y += 5) seg(x - 46, y, x + 46, y, GOLD, 0.35, 0.8); ell(x, y0 + h, 47, 3.6); fill('#6a5a34'); ink(GOLD, 1, 1.1); }
      kids([[56, 228], [122, 240], [200, 234], [278, 240], [344, 228]], k); for (const x of [56, 122, 278, 344]) line(bez(200, F - 26, (x + 200) / 2, F + 4, x, 220, 14), ramp(s, 4, 6.4), GOLD, 0.6, 1.2);
    },

    four({ s, now }) {
      const F = 172, X = [50, 150, 250, 350], a = X.map((_, n) => ramp(s, 0.3 + n * 1.5, 2 + n * 1.5)); room(F + 6, now); for (const [n, x] of X.entries()) { block(x, F - 20, 42, F + 12, a[n] > 0.5 ? GOLD : PALE); glow(x, F - 44, 52 * a[n], 46 * a[n], GOLD, 0.45); mat(x, 254, 18, PALE, 0.8); line([[x, F + 16], [x, 226]], a[n], GOLD, 0.9, 1.5); person(x, 238, 8.5, a[n]); }
      const Y = F - 20; slips(20, Y, 54, 30, a[0]);
      for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(118 + n * 16, Y - 8 - n * 9, 16, 8 + n * 9); fill('#33416a'); ink(PALE, 0.9, 1); } { const u = a[1] * 3; light(126 + u * 16, Y - 16 - u * 9 - Math.abs(Math.sin(u * Math.PI)) * 4, 6.5, LAMP, 1); }
      at(228, Y - 62, 1.95, () => { jar(0, 18, 46, 1); }); { const p = a[2]; if (p > 0.05 && p < 0.97) { g.beginPath(); g.moveTo(256, Y - 50); g.quadraticCurveTo(264, Y - 46, 264, Y - 10); ink('120,170,230', 1, 3 * (1 - p) + 0.8); } bowl(264, Y, 15, 0); ell(264, Y - 12, 14, 4.4); fill(p > 0.1 ? '#5a90d0' : '#18223e'); ink(LAMP, 0.9, 1); if (p >= 0.9) { const u = mod(now * 0.5, 1); ell(255, lerp(Y - 48, Y - 16, u), 1.6, 2.2); fill(`rgba(${LAMP},${0.9 * (1 - u)})`); } }
      { const o = 15 * (1 - a[3]); for (const e of [-1, 1]) { const x = 350 + e * o; path([[x, Y - 46], [x + e * 17, Y - 46], [x + e * 17, Y - 6], [x, Y - 6], [x - 4, Y - 14], [x + 4, Y - 22], [x - 4, Y - 30], [x + 4, Y - 38]]); g.closePath(); fill('#6a4c30'); ink(GOLD, 1, 1.4); for (const q of [-36, -26, -16]) seg(x + e * 8, Y + q, x + e * 17, Y + q, SHELL, 0.9, 1.6); } }
    },

    peak({ s, now }) {
      const F = 236, a = ramp(s, 0.4, 2.4), b = ramp(s, 3.2, 5.4); stage(now, F, FAR, 1);
      // 最高的台上是圣人的位置，空着；低一级，看得见一位君子
      block(306, 104, 44, F + 8, PALE); block(214, 156, 46, F + 8, b > 0.4 ? GOLD : PALE); mat(306, 104, 28, GOLD); dash(() => ring(306, 78, 15, GOLD, 0.95, 1.8), [5, 5]); mat(214, 156, 28); glow(214, 132, 60 * b, 50 * b, GOLD, 0.7); person(214, 132, 11, 0.6, b); ring(214, 132, 18, GOLD, b, 1.5);
      sage(70, F - 16, 12, now); mat(70, F + 10, 30); dash(() => { line(bez(82, F - 28, 160, 60, 284, 76, 24), a, PALE, 0.8 * (1 - 0.6 * b), 1.5); }); line(bez(84, F - 24, 130, 150, 194, 134, 20), b, GOLD, 1, 2.2);
    },

    sham({ s, now }) {
      const F = 196, X = [54, 146, 240], a = X.map((_, n) => ramp(s, 0.4 + n * 1.2, 1.8 + n * 1.2)); room(F, now); seg(296, 48, 296, 264, PALE, 0.35, 1); for (const x of X) block(x, F - 24, 40, F + 8);
      // 左起：没有东西，只摆个粮堆的虚影；空罐子，口上铺薄薄一层粮；破屋子前面立一扇金漆大门。三点光都在晃。最右：有恒心的，一直不动
      const Y = F - 24; dash(() => { g.beginPath(); g.moveTo(22, Y); g.quadraticCurveTo(38, Y - 34, 54, Y - 34); g.quadraticCurveTo(70, Y - 34, 86, Y); g.closePath(); ink(GOLD, 0.35 + 0.65 * a[0], 1.8); }, [4, 4]); for (const [q, w] of [[36, 7], [48, 7], [60, 7], [72, 7], [43, 16], [55, 17], [66, 16], [54, 26]]) ring(q, Y - w, 2.4, GOLD, 0.7 * a[0], 0.9);
      at(146, Y, 0, () => { g.beginPath(); g.moveTo(-13, -58); g.bezierCurveTo(-34, -46, -32, -12, -13, 0); g.lineTo(13, 0); g.bezierCurveTo(32, -12, 34, -46, 13, -58); g.closePath(); fill('#080c1a'); ink(GOLD, 1, 3); if (a[1] > 0.05) { ell(0, -58, 15 * a[1], 7 * a[1], 0, Math.PI, TAU); fill('#c89a48'); ink(GOLD, 1, 1.2); seg(-14, -57, 14, -57, GOLD, 1, 3); } });
      dim(0.75, () => { path([[222, Y], [222, Y - 28], [272, Y - 24], [272, Y]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); path([[214, Y - 27], [232, Y - 44], [262, Y - 38], [280, Y - 22]]); ink(PALE, 0.9, 1.4); path([[258, Y - 22], [263, Y - 12], [258, Y - 2]]); ink('8,12,26', 1, 3); }); dim(a[2], () => { g.beginPath(); g.rect(204, Y - 58, 36, 58); fill('#8a6a2c'); ink(GOLD, 1, 2); seg(222, Y - 56, 222, Y, '60,44,20', 1, 1.6); path([[196, Y - 58], [204, Y - 70], [240, Y - 70], [248, Y - 58]]); g.closePath(); fill('#b08a3c'); ink(GOLD, 1, 1.6); });
      for (const [n, x] of X.entries()) light(x + Math.sin(now * 3.1 + n * 2) * 7 * a[n], 232 + Math.sin(now * 4.3 + n) * 5 * a[n], 8, COLD, 0.6 + 0.35 * Math.sin(now * 5 + n * 2)); mat(348, 250, 26); glow(348, 214, 70, 70, GOLD, 0.5); person(348, 226, 11, 0.7); ring(348, 226, 18, GOLD, 1, 1.6);
    },

    fish({ s, now }) {
      const F = 176, k = ramp(s, 0.4, 2.4), z = ramp(s, 3, 6); sky(1); hills(F - 4, L, R, 0.85); ground(F);
      // 左：一根竿一条线，拴满钩的大绳盘在岸上不用；右上：箭朝飞着的鸟去；树上窝里的鸟，不射
      path([[L, 300], [L, 222], [96, 222], [148, 210], [R, 210], [R, 300]]); g.closePath(); fill('#1d3a63'); path([[L, 222], [96, 222], [148, 210], [R, 210]]); ink(LAMP, 0.9, 1.4); for (let r = 0; r < 4; r++) for (let x = L + mod(now * 12 + r * 27, 58) - 58; x < R; x += 58) { g.beginPath(); g.moveTo(x, 230 + r * 12); g.quadraticCurveTo(x + 10, 226 + r * 12, x + 20, 230 + r * 12); ink(LAMP, 0.4, 1); }
      sage(76, F + 8, 11.5, now); mat(76, F + 30, 26); g.beginPath(); g.moveTo(86, F + 12); g.quadraticCurveTo(130, F - 30, 170, F - 34); ink('220,170,110', 1, 2.6); const by = 222 + Math.sin(now * 2) * 2; seg(170, F - 34, 172, lerp(F - 34, by, k), SHELL, 1, 1); if (k > 0.9) { ell(172, by, 3.4, 3.4); fill(`rgba(${RED},1)`); ell(172, by + 2, 11, 3); ink(LAMP, 0.7, 1); } for (const [x, y, e] of [[210, 244, 1], [262, 252, -1], [146, 256, 1]]) at(x + Math.sin(now * 0.7 + x) * 8, y, 0, () => { g.scale(e, 1); g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(0, -7, 10, 0); g.quadraticCurveTo(0, 7, -10, 0); g.lineTo(-17, -5); g.lineTo(-17, 5); g.closePath(); fill('#5a7ab0'); ink(LAMP, 1, 1); });
      for (let n = 0; n < 3; n++) { ell(22, F + 34 - n * 4, 25 - n * 4, 8 - n); ink(PALE, 0.75, 2); } for (let n = 0; n < 7; n++) { const x = 0 + n * 7.4, y = F + 38 + Math.sin(n) * 3; seg(x, y, x, y + 6, PALE, 0.8, 1); g.beginPath(); g.arc(x - 2.4, y + 6, 2.4, 0, Math.PI); ink(PALE, 0.8, 1.2); }
      seg(322, F + 6, 322, F - 62, '170,150,130', 1, 7); seg(322, F - 34, 288, F - 62, '170,150,130', 1, 4); seg(322, F - 46, 360, F - 70, '170,150,130', 1, 4); for (const [x, y, r] of [[296, F - 94, 24], [350, F - 96, 27], [322, F - 116, 28]]) { ell(x, y, r, r * 0.8); fill('#1b3548'); ink(LEAF, 0.85, 1.2); } g.beginPath(); g.arc(322, F - 74, 23, 0.05, Math.PI - 0.05); g.closePath(); fill('#5a4428'); ink(LEAFY, 1, 1.5); g.beginPath(); g.moveTo(294, F - 88); g.quadraticCurveTo(306, F - 78, 312, F - 74); g.lineTo(334, F - 74); g.quadraticCurveTo(346, F - 82, 340, F - 92); g.quadraticCurveTo(334, F - 99, 327, F - 92); g.quadraticCurveTo(312, F - 91, 294, F - 88); g.closePath(); fill('#6a78a0'); ink(LAMP, 1, 1.2); path([[341, F - 91], [350, F - 87], [341, F - 85]]); g.closePath(); fill('#e0b060'); g.beginPath(); g.moveTo(308, F - 87); g.quadraticCurveTo(320, F - 78, 330, F - 86); ink(LAMP, 0.8, 1.1);
      const bx = 212 + 12 * Math.sin(now * 0.5), byy = 26 + Math.sin(now) * 4; bird(bx, byy, 1.3, 0.5 + 0.5 * Math.sin(now * 7)); const ux = bx - 258, uy = byy - F + 18, d = Math.hypot(ux, uy), m = lerp(16, d - 26, z); bow(258, F - 18, 0.85, Math.atan2(uy, ux)); arrow(258 + ux / d * m, F - 18 + uy / d * m, ux, uy, 34);
    },

    gather({ s, now }) {
      const F = 204, k = ramp(s, 1, 4), z = ramp(s, 3.6, 6.4); room(F, now); seg(140, 48, 140, 264, PALE, 0.35, 1);
      // 左：什么也没听没看，凭空冒出一片片空心的竹简；右：听来的、看来的都到他这里，好的（金）挑出来照着做，其余也收着
      light(70, F - 10, 10, COLD, 0.95); mat(70, F + 14, 26, COLD); for (let n = 0; n < 6; n++) { const u = mod(now * 0.1 + n / 6, 1), x = 70 + Math.sin(n * 2.1) * 36 * u, y = F - 26 - u * 104; dash(() => { g.beginPath(); g.rect(x - 4, y - 12, 8, 24); ink(COLD, Math.sin(Math.PI * u) * 1.2, 1.4); }, [3, 3]); }
      const S = [[168, 74], [216, 52], [270, 48], [322, 56], [372, 78]]; for (const [n, [x, y]] of S.entries()) { const good = n === 1 || n === 3, u = cl(k * 1.5 - n * 0.1), P = bez(x, y + 14, (x + 270) / 2, 130, 270, F - 44, 18); slips(x - 12, y + 12, 20, 24, good ? 1 : 0); line(P, u, good ? GOLD : PALE, good ? 1 : 0.6, good ? 2.2 : 1.3); flow(P, now + n * 0.3, u, good ? GOLD : LAMP, 2, 2.4); }
      glow(270, F - 30, 80, 60, GOLD, 0.5); sage(270, F - 30, 12, now); desk(270, F + 4, 42, 18); for (const [n, x] of [250, 290].entries()) if (z > n * 0.4) { glow(x, F - 2, 24, 16, GOLD, 0.8 * z); slips(x - 13, F + 4, 24, 15, 1); } for (let n = 0; n < 3; n++) if (z > n * 0.3) roll(352, F + 30 - n * 12, 17);
    },

    boy({ s, now }) {
      const F = 196, go = ease(cl((s - 0.4) / 4)), q = ramp(s, 4.2, 6); stage(now, F, [[480, 1.6], [610, 1.9], [740, 1.5]]);
      // 左：互乡，屋子都关着灯；一个少年走出来，走进孔子亮着的家。门外的学生头上绕着解不开的线
      for (const [x, y, z] of [[-8, F - 2, 0.9], [44, F, 1], [-60, F + 4, 1], [18, F + 34, 1.05], [-130, F + 2, 1], [-220, F + 10, 1.1], [-320, F, 1]]) hut(x, y, z, 0); home(292, F, 70, 88); glow(292, F - 30, 76, 60, GOLD, 0.6); mat(312, F - 4, 28); sage(316, F - 32, 12, now);
      const P = bez(66, F + 14, 160, F + 22, 262, F - 16, 20); steps(bez(66, F + 20, 160, F + 28, 262, F - 6, 20), go, 15, LAMP); const [x, y] = along(P, go); light(x, y, 7, LAMP, 1); ring(x, y, 12, GOLD, q, 1.5); line(bez(304, F - 40, 284, F - 58, 264, F - 30, 12), q, GOLD, 1, 2);
      for (const [n, [a, b]] of [[150, 240], [204, 250], [258, 240]].entries()) { mat(a, b + 14, 19, PALE, 0.8); light(a, b, 8, LAMP, 0.95); const C = []; for (let t = 0; t < 15; t += 0.4) C.push([a + Math.cos(t + now * 0.8 + n) * (2 + t * 0.55) * 1.2, b - 24 + Math.sin(t + now * 0.8 + n) * (2 + t * 0.55) * 0.8]); line(C, q, PALE, 0.95, 1.4); }
    },

    clean({ s, now }) {
      const F = 176, go = ramp(s, 0.2, 2.2), w = ramp(s, 2.2, 4.4), on = ramp(s, 4.4, 6.6); sky(0.95); plane(F - 40); for (const [x, z] of [[-70, 1.3], [-210, 1.6], [-340, 1.3], [480, 1.3], [610, 1.6], [740, 1.3]]) tree(x, F - 30, z, now);
      // 左边一路暗的脚印是过去；水盆边洗掉泥点；孔子的光迎接干净的他，不去照那些脚印
      const Y = 216; track([[L, Y], [R, Y]], 40, 0.8); steps([[-120, Y + 4], [150, Y + 4]], 1, 24, '120,92,70', 0.9 - 0.4 * on); steps([[206, Y + 4], [262, Y + 4]], on, 6, GOLD, 1); desk(166, 176, 30, 20); basin(166, 176, 26);
      const x = lerp(lerp(40, 166, go), 262, on), y = lerp(Y - 10, Y - 14, on); glow(x, y, 50 * w, 44 * w, LAMP, 0.7 * w); light(x, y, 11, LAMP, 0.65 + 0.35 * w); dim(1 - w, () => { g.beginPath(); g.arc(x, y, 12, -0.25, Math.PI * 0.85); g.quadraticCurveTo(x - 2, y - 1, x + 11.6, y - 3); fill('#5a4030'); ink('150,110,80', 1, 1); }); if (w > 0 && w < 1) for (let n = 0; n < 6; n++) { const t = mod(now * 0.9 + n / 6, 1); ell(x + (n - 2.5) * 8 * t, y - 14 - Math.sin(Math.PI * t) * 16, 2, 2); fill(`rgba(${LAMP},${1 - t})`); }
      sage(340, Y - 22, 13, now); mat(340, Y + 6, 30); line(bez(328, Y - 32, 300, Y - 62, 270, Y - 26, 14), on, GOLD, 1, 2.4); ring(x, y, 18, GOLD, on, 1.8);
    },

    near({ s, now }) {
      const F = 120, a = ramp(s, 0.2, 2), k = ramp(s, 3, 5.4); sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 10, z, now);
      // 以为它在天边，路好长；心里一想要，它就在自己身上亮起来，天边那一点也不用去找了
      path([[196, F], [204, F], [236, 310], [164, 310]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1.2); dim(1 - k, () => { glow(200, F - 4, 50, 28, GOLD, 0.8 * a); light(200, F - 4, 4, GOLD, a); dash(() => seg(200, 200, 200, F + 6, LAMP, 0.8 * a, 1.5)); });
      glow(200, 216, 150 * k, 120 * k, GOLD, 0.85 * k); mat(200, 244, 40); light(200, 216, 14, LAMP, 1); light(200, 216, 3 + 11 * k, GOLD, k); ring(200, 216, 23, GOLD, k, 1.8); rays(200, 216, 30, 30 + 12 * k, 18, GOLD, k, now * 0.15);
    },

    surname({ s, now }) {
      const F = 142, r = ramp(s, 0.3, 2.6), go = ramp(s, 2.6, 5), c = ramp(s, 5, 6.6); stage(now, F, [], 0.95); g.fillStyle = '#141d38'; g.fillRect(L, F + 1, R - L, 400);
      // 鲁和吴两座宫室，地下是同一条根；夫人从右边嫁到左边；写着姓的木牌，用布盖起来
      for (const e of [-1, 1]) for (const [w, q] of [[4.5, 0], [2, 7]]) line([...bez(200 + e * (5 - q * 0.5), 320, 200 + e * 2, 236, 200 + e * 34, 200, 16), ...bez(200 + e * 38, 197, 200 + e * 86, 176, 200 + e * (106 + q), F + 4, 12)], r, ORA, 1, w); hall(92, F, 0.92); hall(308, F, 0.92); light(92, F - 32, 9.5, KING, 1);
      const x = lerp(284, 122, go), y = F - 24 - Math.sin(Math.PI * go) * 52; light(x, y, 9, PINK, 1); if (go < 0.98) line(bez(284, F - 24, 203, F - 130, 122, F - 24, 20), go, PINK, 0.6, 1.3);
      { const X = 200, Y = 116; slip(X, Y - 6, 20, 46, 0); seg(X, Y + 12, X, Y - 4, ORA, 1, 2.6); for (const e of [-1, 1]) seg(X, Y - 4, X + e * 6, Y - 20, ORA, 1, 2.2); if (c > 0.02) { const h = 38 * c; g.beginPath(); g.moveTo(X - 17, Y - 34); g.lineTo(X + 17, Y - 34); g.lineTo(X + 20, Y - 34 + h); for (let n = 1; n <= 4; n++) g.lineTo(X + 20 - n * 10, Y - 34 + h + (n % 2 ? 4 : 0)); g.closePath(); fill('#7a5470'); ink(PINK, 1, 1.4); for (const q of [-9, 0, 9]) seg(X + q, Y - 32, X + q * 1.15, Y - 36 + h, PINK, 0.5, 0.9); } }
    },

    known({ s, now }) {
      const F = 104, k = ramp(s, 1.4, 4.4); sky(1); plane(F); const P = [[64, 150], [128, 128], [272, 128], [336, 150], [40, 214], [360, 214], [104, 250], [296, 250], [-50, 170], [450, 170], [-110, 226], [510, 226]];
      // 他身上有一点红，四周的人都看见了，一条条线指过来；他的光照样亮着
      for (const [n, [x, y]] of P.entries()) { const d = Math.hypot(x - 200, y - 190), u = cl(k * 1.6 - n * 0.05); mat(x, y + 14, 16, PALE, 0.6); if (x > 0 && x < 400) line([[x + (200 - x) * 12 / d, y + (190 - y) * 12 / d], [200 - (200 - x) * 34 / d, 190 - (190 - y) * 34 / d]], u, LAMP, 0.9, 1.5); light(x, y, 8, LAMP, 0.95); }
      glow(200, 190, 100, 80, GOLD, 0.6); mat(200, 226, 36); light(200, 190, 19, GOLD, 1); ring(200, 190, 28, GOLD, 0.9, 1.6); flaw(200, 190, 19, 1);
    },

    sing({ s, now }) {
      const F = 214, a = ramp(s, 0.2, 1.6) * (1 - ramp(s, 2, 2.8)), b = ramp(s, 3.4, 5), c = ramp(s, 5.4, 7.6); stage(now, F); const X = 118, Z = 282;
      // 那人先唱一遍；孔子请他再来；第二遍响起时，孔子的歌声跟上去，两条声音走在一起
      mat(X, F + 14, 32, PALE); person(X, F - 14, 12, 0); mat(Z, F + 14, 32); sage(Z, F - 14, 12, now);
      const V = (x0, ph, up) => Array.from({ length: 61 }, (_, n) => { const u = n / 60; return [lerp(x0, 200, ease(u * 1.5)) + Math.sin(u * 20 - now * 3 + ph) * (4 + 9 * u), lerp(F - 34, up, u)]; }); line(V(X, 0, 40), a, LAMP, 0.9, 2.2); line(V(X, 0, 10), b, LAMP, 1, 2.4); line(V(Z, 0.9, 10), c, GOLD, 1, 2.4); glow(200, 80, 80 * c, 80 * c, GOLD, 0.5 * c); const q = ramp(s, 2.4, 3.2) * (1 - ramp(s, 4.4, 5)); line(bez(Z - 14, F - 14, 200, F - 34, X + 16, F - 14, 16), q, GOLD, 0.95 * q, 2);
    },

    attain({ s, now }) {
      const F = 216, k = ease(cl((s - 1.8) / 4.6)), a = ramp(s, 0.2, 1.8); room(F, now); seg(176, 48, 176, 264, PALE, 0.35, 1);
      // 左：两摞书一样高，他和别人差不多；右：台阶一级级是做出来的，他还没有走到最上面
      const h = Math.round(5 * a); for (const x of [52, 124]) for (let n = 0; n < h; n++) roll(x, F - 2 - n * 12, 22); if (a > 0.9) dash(() => seg(22, F - 66, 154, F - 66, SHELL, 0.9, 1.4)); person(52, F + 24, 9.5); sage(124, F + 24, 9.5, now);
      for (let n = 0; n < 5; n++) { const x = 190 + n * 40, y = F - 8 - n * 27; g.beginPath(); g.rect(x, y, n === 4 ? 60 : 40, F + 8 - y); fill('#1a2544'); ink(n === 4 ? GOLD : PALE, 0.95, 1.4); for (let q = y + 9; q < F + 6; q += 9) seg(x + 2, q, x + 38, q, PALE, 0.15, 0.6); }
      dash(() => ring(380, F - 136, 14, GOLD, 0.95, 1.8)); const u = k * 2.9, i = Math.floor(u), t = u - i, x = 210 + u * 40, y = F - 26 - (i + ease(t)) * 27 - Math.sin(Math.PI * t) * 7; sage(x, y, 11, now);
    },

    dare({ s, now }) {
      const k = ease(cl(s / 7)); sky(1); hills(178, L, R, 0.7); g.fillStyle = LAND; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, PALE, 0.5, 1);
      // 长长的上坡路，尽头很高很亮；他一直往上走，一边走一边把光递给身后的学生，学生隔着一段跟不上
      const P = [...bez(L, 262, 0, 262, 110, 238, 24), ...bez(116, 237, 240, 210, 300, 130, 24), ...bez(303, 126, 340, 74, 372, 62, 12)]; path([...P, [372, 176], [372, 400], [L, 400]]); g.closePath(); fill('#18233f'); path([[372, 62], [R, 40], [R, 400], [372, 400]]); g.closePath(); fill('#18233f'); track(P, 24, 1, GOLD); glow(372, 40, 110, 80, GOLD, 0.95); hall(384, 58, 0.36); 
      const Q = P.slice(22), S = (u) => along(Q, u); const [x, y] = S(0.12 + k * 0.46); steps(Q.map(([a, b]) => [a, b + 4]), 0.12 + k * 0.46, 26, GOLD, 0.9); for (const [n, u] of [0.02, 0.09, 0.16].entries()) { const [a, b] = S(u + k * 0.14), W = bez(x, y - 14, (x + a) / 2, Math.min(y, b) - 40 - n * 8, a, b - 16, 16); line(W, ramp(s, 1.4 + n * 0.5, 3 + n * 0.5), GOLD, 0.7, 1.4); flow(W, now + n * 0.3, 1, GOLD, 1, 2.4); light(a, b - 9, 7.5, LAMP, 1); } sage(x, y - 12, 12, now);
    },

    pray({ now, p }) {
      const F = 206; stage(now, F, [[480, 1.6], [610, 1.9], [740, 1.5]], 1);
      // 孔子病着，光很弱；子路在祭坛前求天上地下的神灵：烟往上走，光往下走。后来看出来，一条金线早就从很久以前一路连到他这里
      const G = p.long; mat(140, F + 22, 50); light(140, F - 4, 12, GOLD, 0.66 + 0.3 * G + 0.05 * Math.sin(now * 1.4)); ring(140, F - 4, 19, GOLD, 0.8, 1.3); bowl(206, F + 26, 10, 0, 1 - G, now); altar(312, F + 4, now, p.ask, KING, 96); for (const e of [-1, 0, 1]) { line(Array.from({ length: 16 }, (_, m) => [312 + e * (9 + m * 0.6) + Math.sin(m * 0.8 - now * 1.6 + e) * 3, F + 8 + m * 3.8]), p.ask, KING, 0.75, 1.4); light(312 + e * 18, F + 8 + mod(now * 0.3 + e * 0.3, 1) * 56, 2, KING, p.ask); } person(250, F + 8, 9.5, 0, 1); mat(250, F + 26, 20, PALE);
      if (G > 0.01) { const N = 12; for (let n = 0; n < N; n++) { const x = 128 - n * 26 - n * n * 1.6, on = cl(G * 2.4 - n * 0.1), h = 190; const P = Array.from({ length: 24 }, (_, m) => [x + Math.sin(m * 0.5 - now * 1.2 + n) * (1 + m * 0.12), F - 24 - (m / 23) * h]); line(P, on, GOLD, 0.9 - n * 0.045, 1.7); light(x, n ? F - 16 : F - 4, n ? 3.6 : 0.1, GOLD, on * (0.95 - n * 0.04)); } line([[140, F - 14], [L, F - 14]], G, GOLD, 0.7, 1.4); glow(140, F - 4, 80, 70, GOLD, 0.5 * G); }
    },

    thrift({ s, now }) {
      const F = 200, a = ramp(s, 0.4, 2.8), k = ramp(s, 3.6, 6.2); room(F, now); split();
      // 左：金器堆满，人的光胀得很大，把旁边的人挤到边上；右：破席子、一只碗，寒酸，孔子走到这边
      for (const [x, y] of [[36, 0], [164, 0]]) ding(x, F + 2 + y, 1.25); for (const [x, h] of [[16, 26], [58, 22], [142, 22], [186, 26]]) jar(x, F + 2, h, 1); for (const x of [40, 160]) lamp(x, F - 42, 46, 1, now); seg(20, 56, 180, 56, GOLD, 1, 3); for (let x = 26; x < 180; x += 12) path([[x, 57], [x + 6, 68], [x + 12, 57]]), ink(PINK, 0.8, 1.3);
      const r = 10 + 15 * a; block(100, F - 34, 26, F + 4, GOLD); glow(100, F - 34 - r, 74 * a, 66 * a, RED, 0.6); light(100, F - 36 - r, r, KING, 1); for (const e of [-1, 1]) light(100 + e * lerp(26, 62, a), F + 40, 6.4, LAMP, 0.7);
      hut(356, F + 2, 1.1, 0.3); mat(292, F + 38, 34, COLD, 0.9); for (const [x, y] of [[262, 0], [274, 5], [318, -3]]) seg(x, F + 38 + y, x - 9, F + 47 + y, '16,22,42', 1, 3); bowl(326, F + 36, 10, 0.35, 0); path([[330, F + 28], [327, F + 33]]); ink('10,14,28', 1, 2);
      sage(lerp(206, 284, k), lerp(F + 34, F + 14, k), 11, now); glow(290, F + 14, 60 * k, 46 * k, GOLD, 0.5);
    },

    calm({ s, now }) {
      const F = 168, k = ramp(s, 0.4, 3); sky(1); hills(F, L, 200, 0.6); g.fillStyle = LAND; g.fillRect(L, F, R - L, 500);
      // 左：一大片平地，光稳稳的，照得很远；右：坑坑洼洼的窄地方，光跳来跳去，没有停的时候
      for (let n = 0; n < 8; n++) seg(L, F + n * n * 2.2, 200, F + n * n * 2.2, GOLD, 0.6 - n * 0.05, 1.1); glow(96, 206, 200 * k, 90 * k, GOLD, 0.7 * k); light(96, 200, 13, GOLD, 1); ring(96, 200, 21, GOLD, 1, 1.6); ell(96, 222, 60 * k, 9 * k); ink(GOLD, 0.6, 1.2);
      g.save(); g.beginPath(); g.rect(200, -400, 700, 1000); g.clip(); g.fillStyle = '#10172c'; g.fillRect(200, -400, 700, 1000); for (let r = 0; r < 6; r++) { const P = []; for (let x = 200; x <= R; x += 13) P.push([x, 74 + r * 38 + (RND[(x + r * 31) % 400][0] - 0.5) * 34]); path(P); g.lineTo(R, 700); g.lineTo(200, 700); g.closePath(); fill(['#17203c', '#141c36', '#18223f', '#141c36', '#18223f', '#141c36'][r]); path(P); ink(COLD, 0.75, 1.4); } g.restore(); split();
      const X = (t) => [302 + Math.sin(t * 2.3) * 38 + Math.sin(t * 5.1) * 13, 168 + Math.sin(t * 3.1) * 30 + Math.cos(t * 6.7) * 9]; for (let n = 9; n > 0; n--) light(...X(now - n * 0.07), 9 - n * 0.7, COLD, 0.5 - n * 0.045); { const [x, y] = X(now); light(x, y, 9.5, LAMP, 1); for (const e of [-1, 0, 1]) seg(x + e * 7, y - 15, x + e * 10, y - 24, RED, 0.9, 1.6); }
    },

    manner({ s, now }) {
      const F = 206, a = ramp(s, 0.2, 2.2), b = ramp(s, 2, 4), c = ramp(s, 4, 6.4); stage(now, F); 
      // 温和：暖的光；严肃有威严：身后的柱子笔直；恭敬又安详：来的人坐在近旁，光都是稳的
      home(200, F, 146, 118); for (const x of [92, 146, 254, 308]) { g.beginPath(); g.rect(x - 5, F - 110, 10, 110); fill('#33416a'); ink(b > 0.02 ? GOLD : PALE, 0.6 + 0.4 * b, 1.2 + b); g.beginPath(); g.rect(x - 9, F - 6, 18, 6); fill('#33416a'); ink(PALE, 0.9, 1); }
      glow(200, F - 46, 130 * a, 100 * a, ORA, 0.5 * a); glow(200, F - 46, 90 * a, 74 * a, GOLD, 0.6 * a); block(200, F - 22, 44, F + 2, GOLD); mat(200, F - 23, 32); sage(200, F - 50, 13.5, now); kids([[74, 232], [136, 244], [264, 244], [326, 232]], c, 8.5); for (const x of [74, 136, 264, 326]) line(bez(200, F - 34, (x + 200) / 2, F - 4, x, 222, 14), c, GOLD, 0.6, 1.3);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
