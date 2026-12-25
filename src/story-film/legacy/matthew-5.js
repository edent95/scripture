// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马太福音》第 5 章故事版的画面：山上坐下来，八种有福的人，盐和灯，律法的一点一画，六条「你们听过……可是我告诉你们」。
// 光的说法照路加福音：耶稣 金，门徒 稍大的蓝白，众人 蓝白，法利赛人与文士 淡紫，敌对的 红；比喻里：弟兄 青，丈夫与税吏 橙，妇女 淡粉。上帝只画成天上的光。
// 六条每条先旧后新：旧的一拍，左边立着一块冷光的石板；新的一拍，石板暗下去，金光坐在它前面说话。
// 右眼、右手那两句只画灯和岔路，不画身体。「天国」照路加第 6 章，画成一扇敞开的门。第 6、7 章共用的布景也在这里：mattProps(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { lib } from './luke-12.js';
import { FIRE, FOE, GRAIN, HOLY, LEAF, PETER, PHAR, PINK, RND, STONE, TEAL, WOOD, markProps } from './mark-9.js';

export { FIRE, FOE, GRAIN, HOLY, LEAF, PETER, PHAR, PINK, RND, STONE, TEAL, WOOD };
export const COLD = '150,176,226';

export function mattProps(K) {
  const M = markProps(K), T = lib(K), { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const { box, fade, far, flame, gold, ground, haze, jesus, one, quad, rays, shape } = M;
  const day = M.day;
  /** 石板：一行行短的刻痕；底边中间在 (x, y) */
  const slab = (x, y, k, a = 1, lit = 0) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -46, 74, 78, 0.6, COLD); quad([[-37, 0], [-42, -72], [-36, -80], [-12, -77], [-6, -70], [-4, 1]], '#8089a4', '214,226,250', 1, 1.6); quad([[5, 1], [8, -73], [14, -81], [36, -78], [43, -70], [36, 0]], '#8089a4', '214,226,250', 1, 1.6); for (let r = 0; r < 8; r++) for (let q = 0; q < 6; q++) { const [u, v] = RND[r * 6 + q]; if (u < 0.1) continue; const e = -32 + q * 8 + (q > 2 ? 20 : 0), f = -70 + r * 8.6; seg(e, f, e + 4 + v * 3, f, lit ? '58,44,30' : '34,42,70', 0.9, 1.5); if (v > 0.45) seg(e + 1, f, e + 1, f + 4, lit ? '58,44,30' : '34,42,70', 0.8, 1.2); } }));
  /** 旧的一拍：冷的夜，左边一块亮着的石板 */
  const old = (now, y = 176) => { sky(1); far(y - 4, 0.7); ground(y, '#151d38'); slab(58, 232, 1, 1); };
  /** 新的一拍：石板退暗，金光坐在前面说话 */
  const but = (now, s, y = 176) => { const k = ramp(s, 0, 1.4); day(0.42 * k); far(y - 4, 0.7); ground(y, '#232440'); slab(58, 232, 1, 1 - 0.72 * k); jesus(58, 176, now, 8, k); M.say(66, 174, -0.05, now, GOLD, k, 44, 14, 0.6); };
  /** 审判的石座：带靠背的石椅，座上一点紫光，戴一条窄金带 */
  const seat = (x, y, k, now, a = 1, who = 1) => at(x, y, 0, () => { g.scale(k, k); box(-24, -62, 48, 48, '#333c5a', STONE, 1, 1.3); box(-30, -26, 60, 26, '#3f4868', STONE, 1, 1.3); box(-38, -9, 76, 11, '#2a3353', STONE, 0.9, 1.1); for (const e of [-30, 22]) box(e, -40, 8, 16, '#4a5270', STONE, 1, 1); if (who) { one(0, -38, '184,140,236', 6.4, a, now); g.beginPath(); g.ellipse(0, -47, 6.6, 2, 0, 0, TAU); ink(GOLD, a, 2); } });
  /** 地上的一道深沟，底下是火；x0..x1 是沟口 */
  const gorge = (x0, x1, y, now, a = 1, c = '#1b2140') => { const w = x1 - x0; g.save(); path([[x0, y], [x0 + w * 0.14, y + 40], [x0 + w * 0.1, 330], [x1 - w * 0.08, 330], [x1 - w * 0.16, y + 34], [x1, y]]); g.closePath(); fill('#120a14'); ink('236,170,120', 0.95, 1.6); g.clip(); { const q = g.createLinearGradient(0, y, 0, 290); q.addColorStop(0, 'rgba(60,20,24,0)'); q.addColorStop(1, `rgba(190,74,40,${0.85 * a})`); g.fillStyle = q; g.fillRect(x0, y, w, 160); } for (let n = 0; n < w / 13; n++) flame(x0 + 6 + n * 13, 292 - (n % 3) * 9, 46 + (n % 4) * 9, now, a, n * 1.7); g.restore(); };
  /** 叠好的布 */
  const folded = (x, y, w, c = '#8d9ac0', ln = '236,242,255', n = 3) => at(x, y, 0, () => { for (let m = 0; m < n; m++) { const q = -m * 7, d = (m % 2) * 2; shape([[-w + d, q], [-w - 3 + d, q - 3.5, -w + d, q - 7], [w - d, q - 7], [w + 3 - d, q - 3.5, w - d, q], [-w + d, q]]); g.closePath(); fill(c); ink(ln, 1, 1.3); seg(-w * 0.8, q - 3.6, w * 0.7, q - 3.6, ln, 0.35, 0.8); } });
  /** 天平：柱脚在 (x, y)；tilt 正数右边沉。返回两个盘子的位置 */
  const scale = (x, y, k, tilt) => { const w = 62 * k, h = 96 * k, a = tilt * 0.26, l = [x - Math.cos(a) * w, y - h - Math.sin(a) * w], r = [x + Math.cos(a) * w, y - h + Math.sin(a) * w], d = 40 * k; box(x - 3 * k, y - h, 6 * k, h, '#6a4a2c', GOLD, 1, 1.3); quad([[x - 26 * k, y], [x - 16 * k, y - 8 * k], [x + 16 * k, y - 8 * k], [x + 26 * k, y]], '#6a4a2c', GOLD, 1, 1.3); seg(...l, ...r, GOLD, 1, 4 * k); ell(x, y - h, 5 * k, 5 * k); fill('#8a6430'); ink(GOLD, 1, 1.2); for (const [a1, b1] of [l, r]) { for (const e of [-1, 1]) seg(a1, b1, a1 + e * 24 * k, b1 + d, GOLD, 0.8, 1); shape([[a1 - 26 * k, b1 + d], [a1, b1 + d + 16 * k, a1 + 26 * k, b1 + d]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.4); } return [[l[0], l[1] + d], [r[0], r[1] + d]]; };
  /** 量粮食的斗：编的筐，倒扣着 */
  const bushel = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const P = [[-32, 0], [-24, -46], [24, -46], [32, 0]]; path(P); g.closePath(); fill('#6a5030'); ink(GRAIN, 1, 1.5); g.save(); path(P); g.closePath(); g.clip(); for (let r = 0; r < 7; r++) for (let q = -5; q < 6; q++) seg(q * 7 + (r % 2) * 3.5 - 3, -4 - r * 7, q * 7 + (r % 2) * 3.5 + 3, -4 - r * 7, GRAIN, 0.8, 2); g.restore(); ell(0, -46, 24, 4.4); fill('#7a5e3a'); ink(GRAIN, 1, 1.2); });
  /** 升上去的光点：祷告、感谢 */
  const rise = (x, y, h, now, a = 1, c = GOLD, n = 9, w = 6) => { if (a > 0.01) for (let m = 0; m < n; m++) { const q = (m / n + now * 0.08) % 1; ell(x + Math.sin(q * 7 + m) * w * q, y - q * h, 1.7, 1.7); fill(`rgba(${c},${a * Math.sin(Math.PI * Math.min(0.97, q + 0.05))})`); } };
  /** 从天上落下来的一片光 */
  const down = (x, y, w, a, now = 0) => { if (a <= 0.01) return; haze(x, y - 96, w * 1.7, 190, 0.6 * a, HOLY); haze(x, y - 4, w * 1.7, w, 0.9 * a); for (let n = 0; n < 30; n++) { const [u, v, z] = RND[n + 140], q = (v + now * (0.1 + z * 0.06)) % 1; ell(x + (u - 0.5) * w * 1.9, y - 190 + q * 186, 1.5 + z, 2.2 + z * 1.6); fill(`rgba(255,238,190,${a * 0.95 * Math.sin(Math.PI * q)})`); } };
  /** 木栅门：一根根木条，横着两道 */
  const bars = (x, y, w, h) => { box(x - w / 2, y - h, w, h, '#060912', STONE, 1, 2); for (let n = 0; n <= 5; n++) box(x - w / 2 + 2 + (n * (w - 4 - w * 0.06)) / 5, y - h, w * 0.06, h, '#6a4a2c', WOOD, 1, 0.8); for (const q of [0.28, 0.74]) box(x - w / 2 - 4, y - h * q - 3, w + 8, 7, '#7a5634', GOLD, 1, 1.1); };
  /** 一块在飞的石头 */
  const chip = (x, y, r = 5, rot = 0) => at(x, y, rot, () => { quad([[-r, r * 0.3], [-r * 0.5, -r * 0.8], [r * 0.5, -r * 0.7], [r, 0.1 * r], [r * 0.3, r * 0.8]], '#8a90a8', '236,240,250', 1, 1); });
  /** 摔碎的陶罐：k 从 0（好的）到 1（碎了一地） */
  const crock = (x, y, h, k) => { if (k <= 0.01) { K.jar(x, y, h, 1); return; } if (k < 0.35) K.jar(x, y, h, 1 - k * 2.6); for (let n = 0; n < 9; n++) { const [u, v, z] = RND[n + 200], e = (n % 5 - 2) / 2, q = ramp(k, 0, 1), px = x + e * h * 0.72 * q + (u - 0.5) * 8, py = lerp(y - v * h, y + (n > 4 ? 7 : -3) + z * 4, q * q), r = h * (0.11 + z * 0.1); at(px, py, (u - 0.5) * 5 * q, () => { quad([[-r, r * 0.4], [-r * 0.5, -r], [r * 0.8, -r * 0.6], [r * 1.1, r * 0.5], [0, r * 0.8]], n % 2 ? '#7a4e36' : '#8e5e40', '244,206,160', Math.min(1, k * 3), 1.1); }); } };
  return { ...M, T, bars, but, bushel, chip, crock, day, down, folded, gorge, old, rise, scale, seat, slab };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('就上了山', 'mount', 8), b('心灵贫穷的人', 'poor', 7), b('哀伤的人', 'mourn', 7), b('温和的人', 'meek', 7), b('又饥又渴', 'thirst', 7), b('怜悯人的人', 'mercy', 7.5), b('心里洁净', 'pure', 7), b('使人和睦', 'peace', 7.5), b('为了义受迫害', 'driven', 7), b('捏造各样坏话', 'revile', 6.5), b('你们要欢喜快乐', 'glad', 7),
  b('你们是地上的盐', 'salt', 6.5), b('任人踩踏', 'trod', 8), b('你们是世上的光', 'city', 7), b('不会放在斗底下', 'lamp', 7.5), b('看见你们的好行为', 'shine', 8),
  b('要废掉律法或先知', 'law', 7.5), b('律法的一点一画', 'stroke', 7.5), b('诫命中最小的一条', 'least', 7), b('不超过文士和法利赛人', 'exceed', 7),
  b('不可杀人', 'kill', 6.5), b('凡是向弟兄发怒的', 'anger', 6.5), b('公会审判', 'courts', 7.5), b('想起弟兄对你有怨', 'altar', 6, { go: 0 }), b('先去和弟兄和好', 'altar', 9, { go: 1 }), b('赶快同他和解', 'suit', 7.5), b('不还清最后一个小钱', 'penny', 7),
  b('不可奸淫', 'home', 6), b('动了淫念', 'gaze', 6.5), b('你的右眼使你跌倒', 'fork', 7, { cut: 0 }), b('你的右手使你跌倒', 'fork', 7.5, { cut: 1 }), b('就要给她休书', 'send', 6.5), b('谁娶被休的女人', 'again', 7),
  b('不可背誓', 'vow', 6.5), b('不要指着天起誓', 'throne', 7.5), b('大君王的城', 'zion', 6.5), b('不能让一根头发', 'hair', 6.5), b('是就说是', 'yes', 7.5),
  b('以眼还眼', 'tit', 7), b('有人打你的右脸', 'cheek', 7), b('连外衣也让他拿去', 'coat', 7), b('走一里路', 'mile', 8), b('不要转身不理', 'give', 7), b('恨你的仇敌', 'fence', 6.5), b('为迫害你们的人祷告', 'love', 7.5), b('降雨给义人', 'rain', 9), b('只爱那些爱你们的人', 'tax', 7), b('只问候自己的弟兄', 'greet', 7), b('你们要完全', 'whole', 7.5),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, Object.fromEntries(Object.keys(x.p).map((k) => [k, 0]))]));

const sets = (K) => {
  const X = mattProps(K), { T } = X;
  const { g, at, clouds, dawn, ell, fill, fish, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = { ...X, ...K };
  const { altar, bars, bowl, box, bushel, but, chip, crock, curve, day, down, fade, far, flame, folded, folk, gold, gone, gorge, ground, haze, jerusalem, jesus, kdoor, lamp, loaf, look, mass, mat, night, old, olive, one, prints, quad, rays, rings, rise, road, rocks, room, saltHeap, say, scale, scroll, seat, shape, slab, spear, tufts, village, wheat, line } = X;
  const disc = (x, y, r = 5, a = 1) => one(x, y, LAMP, r, a), foe = (x, y, r = 5.4, a = 1) => one(x, y, FOE, r, a), her = (x, y, r = 5.4, a = 1) => one(x, y, PINK, r, a), bro = (x, y, r = 5.4, a = 1) => one(x, y, TEAL, r, a), man = (x, y, r = 5.4, a = 1) => one(x, y, PETER, r, a);
  /** 带刺的话：红的折线往 dir 冲 */
  const barb = (x, y, x1, y1, now, a = 1, n = 3) => { for (let m = 0; m < n; m++) { const q = (now * 0.45 + m / n) % 1, d = Math.atan2(y1 - y, x1 - x), px = lerp(x, x1, q), py = lerp(y, y1, q); at(px, py, d, () => { path([[-9, -4], [-4, 3], [1, -3], [6, 2], [11, 0]]); ink(FOE, a * Math.sin(Math.PI * (0.08 + q * 0.9)), 1.8); }); } };
  const S = {
    mount({ s, now }) {
      day(0.6); far(210, 0.8); const P = curve([44, 250], [150, 236], [118, 150], [206, 108]), t = ramp(s, 0, 3.6), [x, y] = P(t);
      mass([[L, 262], [10, 256], [70, 224], [120, 176], [156, 134], [184, 116], [232, 116], [270, 134], [316, 184], [360, 220], [430, 250], [R, 260], [R, 700], [L, 700]], '#20294a', GOLD, 70);
      prints(P, t, GOLD, 1); shape([[190, 116], [194, 106, 206, 107], [220, 106, 224, 116]]); g.closePath(); fill('#3a4468'); ink(STONE, 1, 1.2);
      for (let n = 0; n < 74; n++) { const [u, v, w] = RND[n + 30], k = cl(t * 1.6 - w * 0.6), fx = 96 + u * 230, top = fx < 160 ? lerp(206, 160, cl((fx - 96) / 60)) : fx > 262 ? lerp(160, 214, cl((fx - 262) / 60)) : 160, fy = lerp(top + 20, 262, v); folk(lerp(fx - 130, fx, k), lerp(270, fy, k), 2.4 + v * 0.8, 0.9 * k); }
      for (let n = 0; n < 12; n++) { const k = ramp(s, 3.2 + n * 0.12, 5.4 + n * 0.12), a = Math.PI * (0.02 + (n / 11) * 0.96), fx = 207 + Math.cos(a) * 46, fy = 124 + Math.sin(a) * 20; disc(lerp(140 + n * 11, fx, k), lerp(214, fy, k), 3.9, k); }
      jesus(x, y - 6, now, 7.4); if (s > 5) say(206, 104, Math.PI / 2, now, GOLD, ramp(s, 5, 6), 46, 14, 0.9);
    },
    poor({ s, now }) {
      const k = ramp(s, 1.2, 4.4), t = ramp(s, 3, 6.4); night(186); quad([[226, 206], [316, 206], [250, 292], [70, 292]], `rgba(246,206,128,${0.34 * k})`); kdoor(272, 206, 1.02, k, now); // 两手空空的一点小光，门先为它开了
      const Q = curve([84, 250], [140, 262], [210, 250], [262, 218]); prints(Q, t, LAMP, 1); bowl(66, 262, 15); const [x, y] = Q(t); ring(x, y - 4, 12, LAMP, 0.7 * (1 - k), 1.2); disc(x, y - 4, lerp(3, 7, k), lerp(0.5, 1, k));
    },
    mourn({ s, now }) {
      const k = ramp(s, 2, 5.4); room(now, { FY: 206, win: 262, view: () => { sky(1); haze(262, 100, 70 * k + 1, 50 * k + 1, k * 1.4); } }); haze(150, 196, 200, 120, 0.5 * k); // 灯灭了，旁边一叠布还在；光从窗外进来，落在留下的人身上
      quad([[240, 122], [284, 122], [206, 236], [104, 236]], `rgba(255,226,158,${0.26 * k})`); mat(84, 246, 52); folded(62, 243, 17, '#5a6690', '206,220,250', 2); lamp(196, 226, now, 0.001, 1.6); for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([211 + Math.sin(q * 5 + now + n) * 6 * q + n * 2, 216 - q * 44]); path(pts); ink(PALE, 0.5 * (1 - k * 0.6), 1.2); }
      const x = 150, y = 216; haze(x, y, 70 * k + 1, 50 * k + 1, k); disc(x, y, lerp(5, 7, k), lerp(0.55, 1, k)); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(x + (n % 2 ? 7 : -7), y + 9 + q * 26, 1.6, 2.5); fill(`rgba(170,204,255,${(1 - k) * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, y, 15 + n * 7, Math.PI * 0.9, Math.PI * (0.9 + 1.25 * k)); ink(GOLD, k * (0.95 - n * 0.22), 1.8); }
    },
    meek({ s, now }) {
      day(0.6); far(140, 0.9); ground(146, '#1b2140'); const k = ramp(s, 0.4, 6), x = lerp(24, 214, k); // 走到哪里，哪里的地就成了他的
      for (let r = 0; r < 4; r++) { const y0 = 150 + r * r * 5 + r * 14, y1 = 150 + (r + 1) * (r + 1) * 5 + (r + 1) * 14, z0 = 0.62 + r * 0.17, z1 = 0.62 + (r + 1) * 0.17; for (let c = -6; c < 7; c++) { const w = 74, q = (z, e) => 200 + (c + e) * w * z, mid = q((z0 + z1) / 2, 0.5), a = cl((k * 1.55 - 0.1) * 420 / 300 - Math.abs(mid - 40) / 360); quad([[q(z0, 0.03), y0 + 1], [q(z0, 0.97), y0 + 1], [q(z1, 0.97), y1 - 1], [q(z1, 0.03), y1 - 1]], (c + r) % 2 ? `rgba(76,116,92,${0.75 * a})` : `rgba(150,116,60,${0.7 * a})`, GOLD, 0.16 + 0.5 * a, 1); if (a > 0.5 && r < 3) { if ((c + r) % 2) { if ((c + r * 2) % 3 === 0) olive(mid, y1 - 3, (0.32 + r * 0.12) * a, now); else for (let n = 0; n < 5; n++) seg(q(z1, 0.15 + n * 0.16), y1 - 4, q(z1, 0.15 + n * 0.16), y1 - 10 - r * 2, LEAF, a, 1.4); } else wheat(q(z1, 0.1), q(z1, 0.9), y1 - 6, 1, now, GRAIN, a, 9 + r * 3); } } }
      for (const e of [-2, 402]) quad([[e - 7, 236], [e - 5, 206], [e + 6, 204], [e + 8, 236]], '#4a5270', STONE, 1, 1.2); prints(line([24, 252], [214, 252]), k, LAMP, 1, 0.09); haze(x, 240, 70, 40, 0.8); disc(x, 240, 7);
    },
    thirst({ s, now }) {
      sky(0.8); far(150, 0.5); ground(170, '#2a2230'); const k = ramp(s, 1.2, 5.4); for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n], x = L + u * (R - L), y = 182 + v * 92; path([[x, y], [x + 10 + w * 8, y + 5], [x + 22, y + 1], [x + 34 + w * 10, y + 7]]); ink('200,160,130', 0.45 * (1 - 0.7 * k), 1); } // 干裂的地，空碗空杯；天上的光倒下来，满了
      down(176, 214, 60, k, now); for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 40], q = (now * 0.5 + v) % 1; ell(176 + (u - 0.5) * 74, lerp(-10, 216, q * q), 1.9, 3); fill(`rgba(255,230,164,${k * Math.sin(Math.PI * (0.1 + q * 0.85))})`); }
      bowl(176, 238, 62); if (k > 0.04) { ell(176, 207, 58 * (0.4 + 0.6 * k), 13 * (0.4 + 0.6 * k)); fill(`rgba(255,214,128,${k})`); ink('255,244,210', k, 1.4); if (k > 0.9) for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { const q = (now * 0.6 + n / 5) % 1; ell(176 + e * (60 + q * 6), 210 + q * 50, 2, 2.6); fill(`rgba(255,226,150,${1 - q})`); } }
      const x = lerp(312, 272, k); disc(x, 230, lerp(3.4, 7.4, k), lerp(0.5, 1, k)); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.3 + n / 3) % 1); ring(x, 230, 7 + q * 22, LAMP, 0.7 * (1 - q) * (1 - k), 1.1); }
    },
    mercy({ s, now }) {
      day(0.3); far(150, 0.8); ground(168, '#1e2340'); road(line([-40, 214], [440, 214]), 34, 34); const t = ramp(s, 0.2, 2), b1 = ramp(s, 2, 3.6), k = ramp(s, 4.2, 6.8), x = lerp(60, 212, t); // 路边的那点暗光得了水和饼；然后天上的光落在给的人身上
      down(x, 218, 38, k, now); prints(line([60, 226], [212, 226]), t, LAMP, 1, 0.08); mat(290, 248, 42); const bx = 290, by = 232; haze(bx, by, 60 * b1 + 1, 40 * b1 + 1, b1, LAMP); disc(bx, by, lerp(3.4, 6, b1), lerp(0.35, 1, b1));
      const gx = lerp(x + 20, 266, b1), gy = lerp(226, 250, b1) - Math.sin(Math.PI * b1) * 14; loaf(gx, gy, 9); jar(gx + 60 * b1 - 4, gy + 6 - 16 * (1 - b1), 22, 1); disc(x, 216, 7); if (k > 0.05) rays(x, 216, 13, 25, GOLD, k, 14, 1.5);
    },
    pure({ s, now }) {
      const k = ramp(s, 0.6, 4.4), v = ramp(s, 3.2, 6.6); sky(1 - 0.5 * v); haze(200, 20, 360 * v + 1, 170 * v + 1, 1.2 * v); far(158, 0.7); ground(164, '#17203d'); rays(200, 56, 24, 74, HOLY, 0.75 * v, 30, 1.4); if (v > 0) light(200, 56, 14 * v, HOLY, v); // 一汪浑的水慢慢澄清，天上的光就照进来
      ell(200, 226, 132, 38); fill('#4a5270'); ink(STONE, 1, 2); ell(200, 223, 120, 32); fill(`rgb(${Math.round(lerp(64, 30, k))},${Math.round(lerp(56, 74, k))},${Math.round(lerp(58, 132, k))})`); ink(LAMP, 0.9, 1.2);
      g.save(); ell(200, 223, 119, 31); g.clip(); for (let n = 0; n < 90; n++) { const [u, w, z] = RND[n + 60], a = u * TAU, r = Math.sqrt(w) * 112, q = cl(k * 1.5 - z * 0.5); if (q >= 1) continue; ell(200 + Math.cos(a) * r + Math.sin(now + n) * 3, 223 + Math.sin(a) * r * 0.26 + q * 14, 3.4, 2.2); fill(`rgba(120,96,74,${0.95 * (1 - q)})`); } if (v > 0) { haze(200, 220, 70, 30, 1.2 * v, HOLY); ell(200, 214, 15 * v, 5 * v); fill(`rgba(255,242,212,${v})`); for (let n = 0; n < 16; n++) { const [u, z] = RND[n + 17], w = (4 + z * 9) * (0.7 + 0.3 * Math.sin(now * 1.7 + n)), px = 200 + (u - 0.5) * (30 + n * 3.4), py = 206 + n * 2.6; seg(px - w, py, px + w, py, HOLY, 0.75 * v, 1.3); } } g.restore();
      disc(46, 224, 6.4); look(52, 220, 176, 74, LAMP, v, 9);
    },
    peace({ s, now }) {
      day(0.3); far(154, 0.7); ground(170, '#1f2138'); const m = ramp(s, 0.4, 2.2), d = ramp(s, 2, 3.8), c = ramp(s, 3.6, 5.6), k = ramp(s, 5, 7); down(200, 214, 34, k, now); // 矛对着矛；一个人走到中间，矛放下了
      for (const e of [-1, 1]) { const cx = 200 + e * lerp(136, 62, c); for (let n = 0; n < 4; n++) { const px = cx + e * (n % 2) * 22, py = 196 + n * 15; one(px, py, e < 0 ? TEAL : PETER, 5, 1); const a = lerp(-e * 1.25, -e * 1.56, d), sx = lerp(px - e * 8, 200 + e * (74 + n * 7), d), sy = lerp(py, 258 + n * 3, d); at(sx, sy, a, () => { seg(0, 0, 0, -52, '190,150,110', 1, 2.2); path([[-3.4, -52], [0, -64], [3.4, -52]]); g.closePath(); fill('#c8d6f0'); }); } }
      if (c > 0.4) { fade(c, () => { ell(200, 244, 40, 10); fill('#5a4028'); ink(GOLD, 1, 1.4); for (const e of [-18, 0, 18]) loaf(200 + e, 241, 8); }); } const y = lerp(286, 212, m); disc(200, y, 7.4); if (k > 0) { ring(200, y, 15, GOLD, k, 2); rays(200, y, 20, 32, GOLD, k, 16, 1.5); }
    },
    driven({ s, now }) {
      night(186); const t = ramp(s, 0.2, 5.6), o = ramp(s, 1.6, 4.6), Q = curve([112, 224], [160, 260], [240, 256], [308, 216]); quad([[274, 208], [350, 208], [300, 292], [150, 292]], `rgba(246,206,128,${0.3 * o})`); kdoor(314, 206, 0.92, o, now); T.town(30, 206, 0.82, 0.8, now); // 身后有人扔石头，前面有一扇开着的门
      const [x, y] = Q(t); prints(Q, t, LAMP, 1); const F = [[36, 222], [58, 236], [80, 220], [20, 244], [84, 246]]; F.forEach(([a, c], n) => { foe(a, c, 5); const q = (s * 0.5 + n * 0.23) % 1, tx = lerp(x, 112, 0.4) - 12, d = s > 6 ? 1 : q; chip(lerp(a, tx - n * 6, d), lerp(c, 250 + (n % 3) * 6, d) - Math.sin(Math.PI * d) * 40, 4.6, d * 7 + n); }); for (let n = 0; n < 6; n++) chip(118 + n * 17, 262 + (n % 3) * 5, 4.4, n * 1.3); disc(x, y - 5, 7); haze(x, y - 5, 50, 36, 0.7 * o);
    },
    revile({ s, now }) {
      sky(0.7); far(156, 0.6); ground(170, '#1d1b32'); const k = ramp(s, 0.4, 4); jesus(200, 184, now, 7.4); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; one(200 + Math.cos(a) * 44, 206 + Math.sin(a) * 22, n === 4 ? PETER : LAMP, 4.8, 1); } haze(200, 204, 100, 60, 0.6);
      for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), x = 200 + e * lerp(210, 122 + (r % 3) * 24, k), y = 176 + r * 14; foe(x, y, 4.6); if (r % 2 === 0) barb(x - e * 10, y, 200 + e * 62, 206, now + n * 0.2, k, 2); } for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 12], e = n % 2 ? 1 : -1, q = ramp(s, 1.4 + v * 2.6, 2.6 + v * 2.6); if (q > 0) { const x = lerp(200 + e * 130, 200 + e * (62 + u * 26), q), y = lerp(180 + v * 60, 240 + u * 14, q) - Math.sin(Math.PI * q) * 30; ell(x, y, 5, 3.4, u * 3); fill('#3a2a26'); ink('176,120,96', 0.9, 1); } } // 泼过来的泥，落在脚前
    },
    glad({ s, now }) {
      const k = ramp(s, 0.6, 5); sky(1 - 0.4 * k); haze(200, -10, 400 * k + 1, 200 * k + 1, 1.1 * k); for (let n = 0; n < 44; n++) { const a = Math.PI * (0.04 + (n / 43) * 0.92), h = (30 + (n % 3) * 18) * k; seg(200 + Math.cos(a) * 90, 4 + Math.sin(a) * 32, 200 + Math.cos(a) * (90 + h * 1.7), 4 + Math.sin(a) * (32 + h), GOLD, 0.8 * k, 1.5); } far(150, 0.7); ground(156, '#1a2240');
      const Q = curve([420, 172], [330, 176], [300, 206], [236, 236]); road(line([424, 172], [840, 150]), 10, 5); road(Q, 10, 40); for (let n = 0; n < 5; n++) { const [x, y] = Q(0.06 + n * 0.18), z = 0.6 + n * 0.16; one(x, y - 4, HOLY, 5 * z, 0.9); ring(x, y - 4, 10 * z, HOLY, 0.7, 1.2); for (let m = 0; m < 5; m++) chip(x + (m - 2) * 7 * z, y + 8 * z + (m % 2) * 3, 3 * z, m); } // 从前的先知：一个接一个，脚边都是石头
      for (let n = 0; n < 9; n++) { const x = 52 + n * 20, u = Math.abs(Math.sin(now * 2.2 + n * 1.3)), y = 240 + (n % 2) * 9, h = (6 + 26 * k) * u; ell(x, y + 7, 8 - h * 0.1, 2); fill('rgba(4,7,16,0.6)'); one(x, y - h, n === 4 ? PETER : LAMP, 5, 1); }
    },
    salt({ s, now }) {
      room(now, { FY: 196 }); haze(200, 200, 190, 100, 0.8); T.board?.(0); quad([[40, 224], [70, 204], [330, 204], [360, 224]], '#5a4028', GOLD, 1, 1.5); box(40, 224, 320, 9, '#4a3422', GOLD, 0.9, 1.2); saltHeap(98, 206, 0.86); const k = ramp(s, 0.6, 5.4); // 木勺撒盐
      ell(258, 214, 70, 9); fill('#2b3558'); ink(GOLD, 1, 1.2); fish(250, 206, 0.92, 0, 0); loaf(306, 209, 10); const x = lerp(120, 262, ramp(s, 0.4, 2)), tilt = lerp(0, 0.5, ramp(s, 1.8, 2.8)); at(x, 142, tilt, () => { seg(-54, -10, -8, 0, WOOD, 1, 4); shape([[-12, -3], [0, 12, 16, -1], [2, -5, -12, -3]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.2); for (let n = 0; n < 7; n++) { ell(-5 + n * 2.6, -4 - (n % 2) * 2, 2, 1.7); fill('#eef2fc'); } });
      for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 9], q = (now * 0.7 + v) % 1; if (s < 2.4) break; ell(270 + (u - 0.5) * 34, lerp(150, 204, q * q), 1.4, 1.4); fill(`rgba(240,246,255,${1 - q * 0.4})`); } for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 90]; if (n / 46 > k) break; ell(218 + u * 78, 197 + v * 12, 1.5, 1.2); fill('#f2f6ff'); if (n % 6 === 0) { const x1 = 218 + u * 78, y1 = 197 + v * 12, w = 4 + 2 * Math.sin(now * 3 + n); seg(x1 - w, y1, x1 + w, y1, '255,255,255', 0.9, 0.9); seg(x1, y1 - w, x1, y1 + w, '255,255,255', 0.9, 0.9); } } for (const x1 of [120, 200, 284]) disc(x1, 252, 5);
    },
    trod({ s, now }) {
      day(0.35); far(140, 0.8); ground(146, '#1e2340'); X.house(74, 206, 1.05, now, { stair: 0 }); road(line([-40, 234], [440, 234]), 62, 62); const k = ramp(s, 1.8, 3.4), f = ramp(s, 3.6, 7), gy = ramp(s, 0.4, 1.7); fade(1 - ramp(s, 1.8, 2.4), () => saltHeap(150, 214, 0.9, `rgb(${Math.round(lerp(236, 122, gy))},${Math.round(lerp(240, 128, gy))},${Math.round(lerp(250, 146, gy))})`)); // 一堆白的盐变成灰的，倒在路上，被人踩过去
      for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 20], q = cl(k * 1.7 - w * 0.7); if (q <= 0) continue; const r = Math.sqrt(v), a = u * TAU, h = (1 - r) * 26 * (1 - f), tx = 214 + Math.cos(a) * r * lerp(40, 84, f), ty = 240 + Math.sin(a) * r * lerp(8, 20, f) - h; quad([[-4, 2], [-2, -3], [3, -2.4], [4, 2.4]].map(([c, d]) => [lerp(150, tx, q) + c, lerp(206, ty, q) - Math.sin(Math.PI * q) * 34 + d]), '#7c8298', '170,178,200', 0.9, 0.7); }
      for (let n = 0; n < 5; n++) { const e = n % 2 ? 1 : -1, t = ramp(s, 3.4 + n * 0.4, 6 + n * 0.4), y = 222 + n * 9, x0 = e > 0 ? -30 : 430, x1 = e > 0 ? 330 - n * 22 : 90 + n * 20; const Q = line([x0, y], [x1, y]); prints(Q, t, '20,24,40', 1.25, 0.06); prints(Q, t, LAMP, 0.7, 0.06); if (t > 0) disc(...[Q(t)[0], y - 8], 5); }
    },
    city({ s, now }) {
      const k = ramp(s, 0.4, 5.6); sky(1); far(206, 0.6); ground(212, '#111932'); haze(200, 120, 270 * k + 1, 170 * k + 1, 1.1 * k); village(200, 218, 1.22, 0.03 + k, now, 0.02); // 天黑以后，山上的城一盏一盏亮起来，四面的路上都看得见
      for (const [x, y, z] of [[24, 236, 1], [64, 256, 1], [340, 240, 1], [378, 258, 1], [-90, 240, 1], [490, 244, 1], [190, 262, 1]]) { disc(x, y, 4.2); look(x + (200 - x) * 0.06, y - 6, lerp(x, 200, 0.55), lerp(y, 140, 0.55), GOLD, 0.9 * k, 7); }
    },
    lamp({ s, now }) {
      const u = ramp(s, 1.2, 2.8), up = ramp(s, 2.6, 4.4), k = ramp(s, 3.8, 5.8); room(now, { FY: 200 }); g.fillStyle = `rgba(4,6,14,${0.62 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); haze(200, 116, 330 * k + 1, 210 * k + 1, 1.3 * k); // 先扣在斗底下，屋里黑；拿到灯台上，全屋的人都亮了
      box(194, 128, 12, 110, '#6a4a2c', GOLD, 1, 1.4); quad([[170, 244], [186, 232], [214, 232], [230, 244]], '#6a4a2c', GOLD, 1, 1.4); box(178, 120, 44, 8, '#7a5634', GOLD, 1, 1.4); const lx = lerp(112, 194, up), ly = lerp(240, 114, up) - Math.sin(Math.PI * up) * 14; lamp(lx, ly, now, u > 0.3 || up > 0 ? 1 : 0.35, 1.5); if (u < 1) bushel(lerp(114, 74, u), lerp(248, 236, u) - Math.sin(Math.PI * u) * 34, 1.15, -u * 0.5); else bushel(74, 236, 1.15, -0.5); if (u < 0.05) for (const e of [-1, 1]) seg(114 + e * 34, 249, 114 + e * 58, 251, GOLD, 0.9, 1.6);
      for (let n = 0; n < 11; n++) { const x = [-90, -30, 26, 142, 252, 284, 316, 350, 384, 440, 500][n], y = 226 + (n % 3) * 12; disc(x, y, lerp(3.6, 5, k), lerp(0.14, 1, k)); }
    },
    shine({ s, now }) {
      const t = ramp(s, 0.2, 5), v = ramp(s, 4.6, 7.6); sky(1); haze(200, -30, 380 * v + 1, 170 * v + 1, 1.2 * v); far(156, 0.6); ground(170, '#151d38'); const H = [[72, 0.16], [200, 0.5], [328, 0.86]], x = lerp(10, 372, t); // 沿着夜里的街，把饼和水送到一家家门口
      H.forEach(([hx, q], n) => { const k = ramp(t, q - 0.04, q + 0.12); X.house(hx, 208, 0.82, now, { stair: 0, lit: 0.08 + k }); disc(hx + 24, 222, 4.6, 0.3 + 0.7 * k); fade(k, () => { if (n === 1) jar(hx - 2, 232, 22, 1); else { loaf(hx - 6, 230, 8); loaf(hx + 6, 232, 8); } }); rise(hx + 24, 214, 200, now + n, v, GOLD, 11, 9); }); prints(line([10, 256], [372, 256]), t, GOLD, 1, 0.05); haze(x, 244, 80, 50, 1); disc(x, 246, 6.6); lamp(x + 14, 246, now, 1, 0.8);
    },
    law({ s, now }) {
      const k = ramp(s, 0.6, 6.4); sky(0.8); haze(200, 110, 220, 150, 0.4 + 0.8 * k); far(196, 0.7); ground(202, '#17203d'); scroll(200, 116, 250, 112, 1, 1, 4); g.save(); g.beginPath(); g.rect(76, 60, 248, 112); g.clip(); g.fillStyle = `rgba(203,185,143,${0.72 * (1 - k)})`; g.fillRect(76, 60, 248, 112); // 淡得快看不见的字，从头到尾一行行亮起来、写满
      for (let n = 0; n < 4; n++) { const x = 306 - n * 58, q = cl(k * 4 - n); if (q > 0) { g.fillStyle = `rgba(255,214,120,${0.5 * q})`; g.fillRect(x - 46, 62, 54, 108 * q); } } g.restore(); if (k < 0.99) { const c = Math.min(3, Math.floor(k * 4)); light(284 - c * 58, 62 + 108 * (k * 4 - c), 3.4, HOLY, 1); }
      jesus(200, 232, now, 8); for (const [x, y] of [[112, 238], [136, 250], [266, 250], [290, 238], [88, 252], [314, 252]]) disc(x, y, 4.8);
    },
    stroke({ s, now }) {
      const k = ramp(s, 0.8, 5.6); g.fillStyle = '#05070f'; g.fillRect(L, -400, R - L, 1100); fade(1 - k, () => { sky(1); moon(330, 40, 1); far(196, 1); ground(202, '#17203d'); T.town(-60, 206, 0.8, 1, now); palm(352, 206, 56, 0.9); olive(40, 210, 0.9, now); }); // 天和地都暗下去没有了，石板上连最小的一画还在
      haze(200, 156, 150, 120, 0.5 + 0.5 * k); slab(196, 236, 1.55, 1, 1); const x = 224, y = 145; seg(x, y, x + 7, y - 4, '255,250,232', 1, 3); haze(x + 3, y - 2, 34 * k + 6, 28 * k + 6, 1.4 * k, HOLY); rays(x + 3, y - 2, 10, 20 + 3 * Math.sin(now * 2), HOLY, k, 12, 1.4); disc(94, 244, 5.4); disc(306, 246, 5.4);
    },
    least({ s, now }) {
      night(186); const k = ramp(s, 1.2, 5.6); quad([[156, 208], [244, 208], [330, 292], [70, 292]], 'rgba(246,206,128,0.3)'); kdoor(200, 206, 1, 1, now); slab(66, 246, 0.72, 1); slab(334, 246, 0.72, 1, 1); { g.fillStyle = `rgba(63,74,110,${ramp(s, 0.4, 2)})`; g.fillRect(48, 185, 38, 10); for (let n = 0; n < 7; n++) { const q = (now * 0.5 + n / 7) % 1; if (s < 5) { ell(62 + n * 4 + q * 5, 196 + q * 46, 1.7, 1.4); fill(`rgba(220,228,250,${1 - q})`); } } } // 左边把最小的一行刮掉，右边照着守
      disc(112, 250, lerp(6, 2.8, k), lerp(1, 0.7, k)); disc(288, 246, lerp(6, 11, k)); if (k > 0.1) { ring(288, 246, 19, GOLD, k, 1.8); rays(288, 246, 23, 33, GOLD, k, 16, 1.4); } for (const [a, c] of [[130, 262], [142, 252]]) disc(a, c, lerp(3.8, 2.2, k), 0.7); for (const [a, c] of [[256, 258], [248, 246]]) disc(a, c, lerp(3.8, 4.8, k)); if (s < 3) { say(112, 250, 0.3, now, LAMP, 0.8, 18); say(288, 246, Math.PI - 0.3, now, LAMP, 0.8, 24); }
    },
    exceed({ s, now }) {
      night(180); const o = ramp(s, 2.4, 5.4), t = ramp(s, 0.4, 6), Q = curve([-6, 262], [110, 262], [210, 226], [322, 208]); road(Q, 44, 24); quad([[288, 206], [358, 206], [330, 268], [210, 280]], `rgba(246,206,128,${0.3 * o})`); kdoor(324, 202, 0.94, o, now); // 淡紫的走到半路停下来，抱着书卷；要走得比他们更远
      for (const [q, dy] of [[0.36, -14], [0.44, 8], [0.52, -12], [0.29, 9]]) { const [x, y] = Q(q); X.pr(x, y + dy - 4, 5.4); X.rolled(x - 4, y + dy + 9, 0.62, 0.1); } for (const e of [0, 1, 2]) { const q = cl(t * 0.97 - e * 0.09), [x, y] = Q(q); if (e === 0) prints(Q, q, LAMP, 1); disc(x, y - 3 + (e - 1) * 3, e ? 5 : 6.4); }
    },
    kill({ s, now }) {
      old(now); const t = ramp(s, 1, 3.6), x = lerp(196, 262, t); seat(326, 222, 1.1, now); at(160, 246, 1.2, () => { path([[-3, 0], [-4, -30], [0, -40], [4, -30], [3, 0]]); g.closePath(); fill('#aab6d4'); ink(LAMP, 1, 1.2); seg(-6, 1, 6, 1, GOLD, 1, 3); seg(0, 2, 0, 14, WOOD, 1, 4.4); }); gone(140, 214, 7, PALE); gone(140, 214, 13, PALE, 0.5); prints(line([196, 238], [262, 238]), t, FOE, 1, 0.14); foe(x, 230, 6.4); look(312, 184, x + 8, 222, '196,160,240', ramp(s, 3.2, 4.6), 6); // 刀扔在地上，一点光灭了；动手的人被带到审判的座前
    },
    anger({ s, now }) {
      but(now, s); const k = ramp(s, 1, 3.4), v = ramp(s, 3.4, 5.4); seat(326, 222, 1.1, now, 0.4 + 0.6 * v); bro(158, 236, 5.6); light(230, 226, 6.4, LAMP, 1 - k); light(230, 226, 7.4, FOE, k); K.rage(230, 226, k); barb(218, 228, 172, 236, now, k, 3); look(312, 184, 240, 220, '196,160,240', v, 6);
    },
    courts({ s, now }) {
      sky(0.8); far(150, 0.6); g.fillStyle = '#1b2140'; g.fillRect(L, 156, R - L, 500); seg(L, 156, R, 156, PALE, 0.7, 1.1); gorge(284, 392, 196, now, 1); seg(L, 196, 284, 196, PALE, 0.35, 1); seg(392, 196, R, 196, PALE, 0.35, 1); seat(58, 200, 0.84, now, 1); for (let n = 0; n < 7; n++) { const a = Math.PI * (1.02 + (n / 6) * 0.96), x = 182 + Math.cos(a) * 56, y = 204 + Math.sin(a) * 36; seat(x, y, 0.44, now, 0.9); } // 一个审判座，一圈议会的座位，一道有火的深沟
      const t = ramp(s, 0.6, 6), x = lerp(28, 270, t); prints(line([28, 246], [270, 246]), t, FOE, 1, 0.06); foe(x, 236, 6.6); K.rage(x, 236, 0.7); haze(338, 210, 90, 70, 0.7 * ramp(s, 4.6, 6.4), FIRE);
    },
    altar({ s, now, p, B }) {
      const go = B.p.go; day(0.35); far(146, 0.7); ground(168, '#20243f'); X.temple(320, 176, 0.72, now, { glow: 0.4 }); altar(286, 236, 1.25, now, 1); const a = ramp(s, 0.2, 2), r = ramp(s, 2, 3.4), h = ramp(s, 4.6, 7), Q = curve([222, 238], [180, 262], [110, 256], [84, 230]); // 礼物留在坛前；先去找弟兄，和好了再回来
      const gift = go ? ramp(s, 7, 8.4) : 0, gx = lerp(238, 286, gift), gy = lerp(256, 194, gift) - Math.sin(Math.PI * gift) * 14; at(gx, gy, 0, () => { g.scale(0.9, 0.9); shape([[-18, -13], [-14, 1], [0, 5, 14, 1], [18, -13]]); g.closePath(); fill('#6a4a2c'); ink(GRAIN, 1, 1.4); for (const q of [-9, -4]) seg(-16, q, 16, q, GRAIN, 0.6, 1); loaf(-7, -15, 8); loaf(7, -16, 8); loaf(0, -20, 8); });
      const w = go ? r : 0; bro(56, 226, 6.4, lerp(0.75, 1, w)); if (!go) { const k = ramp(s, 1.6, 4); look(214, 226, 68, 224, FOE, k, 11); disc(222, 226, 6.6); barb(70, 224, 104, 224, now, 0.8 * k, 1); } else { if (r > 0) { haze(70, 228, 70 * r, 46 * r, r); ring(71, 228, 25, GOLD, r, 1.8); } prints(Q, a, LAMP, 1); const t = a * (1 - h), [x, y] = Q(t); if (h > 0) prints(line([92, 268], [222, 252]), h, GOLD, 1, 0.09); disc(x, y - 10, 6.8); }
    },
    suit({ s, now }) {
      day(0.35); far(140, 0.8); ground(146, '#1e2340'); const Q = curve([-6, 262], [116, 262], [170, 200], [300, 188]); road(Q, 44, 22); { box(286, 108, 100, 82, '#2b3554', STONE, 1, 1.5); for (let q = 118; q < 190; q += 10) seg(286, q, 386, q, STONE, 0.16, 0.6); seg(281, 108, 391, 108, STONE, 1, 3); bars(336, 190, 44, 50); } // 路的尽头是装了木栅的牢房；趁还在路上，两个人停下来，把钱递了
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.8, 4.6), a = Q(0.1 + t * 0.32), c = Q(0.1 + t * 0.32 + lerp(0.2, 0.16, k)); prints(Q, 0.1 + t * 0.32, LAMP, 1, 0.05, 0.02); light(c[0], c[1] - 8, 6.4, FOE, 1 - k); light(c[0], c[1] - 8, 6.4, PETER, k); disc(a[0], a[1] - 8, 6.4); if (s > 0.6 && k < 0.6) barb(c[0] - 6, c[1] - 14, a[0] + 6, a[1] - 14, now, 1 - k, 1); const u = ramp(s, 3.2, 5); T.purse(lerp(a[0] + 8, c[0] + 3, u), lerp(a[1] + 8, c[1] + 12, u), 0.72, 1); if (k > 0.3) { const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2 - 6; haze(mx, my, 80 * k, 54 * k, k); for (let n = 0; n < 9; n++) { const q = (n + 0.5) / 9; ell(lerp(a[0] + 10, c[0] - 10, q), lerp(a[1], c[1], q) - 14 - Math.sin(Math.PI * q) * 9, 1.8, 1.8); fill(`rgba(255,226,158,${k})`); } }
    },
    penny({ s, now }) {
      room(now, { FY: 206 }); g.fillStyle = 'rgba(4,6,14,0.45)'; g.fillRect(L, -400, R - L, 1100); bars(96, 206, 92, 118); disc(96, 176, 6.6, 0.8); ring(96, 176, 13, LAMP, 0.5, 1.1); for (const e of [-26, -13, 0, 13, 26]) box(94 + e, 88, 5, 118, '#6a4a2c', WOOD, 1, 1); box(48, 116, 100, 7, '#7a5634', GOLD, 1, 1.1); box(48, 170, 100, 7, '#7a5634', GOLD, 1, 1.1); // 债的石砝码在左，钱一枚枚加上去，差最后一枚，秤就是不平
      const n = Math.min(9, Math.floor(ramp(s, 0.4, 4.6) * 9.99)), k = n / 10, [l, r] = scale(276, 250, 1.05, lerp(-1, -0.24, k)); quad([[l[0] - 15, l[1] + 3], [l[0] - 12, l[1] - 22], [l[0] + 12, l[1] - 22], [l[0] + 15, l[1] + 3]], '#6a7290', '236,240,250', 1, 1.5); for (let m = 0; m < n; m++) T.coin(r[0] + (m % 3 - 1) * 12, r[1] + 1 - Math.floor(m / 3) * 5, 7); if (n >= 9) { g.setLineDash([3, 3]); ell(r[0], r[1] - 18, 7.6, 3.4); ink(FOE, 0.65 + 0.35 * Math.sin(now * 3), 1.7); g.setLineDash([]); haze(r[0], r[1] - 18, 22, 16, 0.6, FOE); }
    },
    home({ s, now }) {
      old(now); const t = ramp(s, 0.4, 2.2) - 0.92 * ramp(s, 3, 5.4); X.house(276, 224, 1.5, now, { stair: 0 }); haze(276, 208, 70, 50, 0.8); disc(268, 212, 5.6); her(285, 212, 5.6); ell(276.5, 212, 23, 14); ink(GOLD, 0.9, 1.8); for (let n = 0; n < 9; n++) chip(174 + n * 7, 264 - n * 7, 3.6, n); const x = lerp(120, 156, t); man(x, 246, 6.2); prints(line([112, 256], [156, 256]), ramp(s, 0.4, 2.2), PETER, 1, 0.16); // 一家两个人在屋里；外面的人走到石头线前，回头走了
    },
    gaze({ s, now }) {
      but(now, s); const k = ramp(s, 1.4, 5); { box(302, 224, 60, 26, '#3a4468', null); for (const e of [302, 362]) seg(e, 224, e, 250, STONE, 1, 1.4); ell(332, 250, 30, 8, 0, 0, Math.PI); fill('#3a4468'); ink(STONE, 1, 1.4); for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) box(303 + n * 12 - (r % 2) * 1, 231 + r * 11, 11, 10, '#46506e', STONE, 0.6, 0.8); ell(332, 224, 30, 8); fill('#0c1430'); ink(STONE, 1, 2); for (const e of [306, 358]) seg(e, 222, e, 176, WOOD, 1, 3.4); seg(300, 178, 364, 178, WOOD, 1, 4); seg(338, 178, 338, 222, GRAIN, 1, 1.4); jar(384, 252, 30, 1); } her(284, 226, 6.4); // 她在井边打水；他站在远处没有动，里面已经红了
      const x = 176, y = 220; look(x + 16, y, 272, 226, FOE, k, 7); haze(x, y, 80 * k + 1, 60 * k + 1, 1.3 * k, FOE); light(x, y, 9, PETER, 1 - k); light(x, y, 9, FOE, k); K.rage(x, y, 0.55 * k);
    },
    fork({ s, now, B }) {
      const cut = B.p.cut; night(168, '#1a2140', 0.6); haze(70, 150, 120, 80, cut ? ramp(s, 3, 6.4) : 0.15); const A = curve([200, 300], [200, 250], [120, 236], [36, 178]), C = curve([200, 300], [204, 250], [226, 238], [266, 226]); road(A, 46, 16); road(C, 46, 30); g.fillStyle = '#1a2140'; gorge(272, 396, 222, now, 1); // 岔路：右边那条通到有火的深沟
      const plank = cut ? ramp(s, 1.4, 3) : 0; if (plank < 1) at(262, 222 + plank * plank * 90, plank * 1.1, () => { box(0, -5, 146, 10, '#6a4a2c', GOLD, 1 - plank * 0.7, 1.5); for (let n = 1; n < 9; n++) seg(n * 16, -5, n * 16, 5, WOOD, 0.8, 1); }); if (cut && plank > 0.2) for (let n = 0; n < 4; n++) seg(258 - n * 5, 212 + n * 4, 268, 220 + n * 3, '255,226,158', 1 - plank * 0.6, 1.4);
      const pull = cut ? 1 : 1, t0 = cut ? 0 : ramp(s, 0, 1.8), back = cut ? ramp(s, 3, 6.6) : ramp(s, 4, 5.6); let x, y; if (!cut) { [x, y] = C(0.42 + 0.34 * t0 - 0.24 * back); y -= 8; } else { const h = C(0.52); const [ax, ay] = A(0.42 + back * 0.5); const q = ramp(back, 0, 0.35); x = lerp(h[0], ax, q); y = lerp(h[1], ay, q) - 8; prints(A, 0.42 + back * 0.5, LAMP, 1, 0.05, 0.42); }
      disc(x, y, 6.6); lamp(x - 24, y + 5, now, 1, 0.85); if (!cut) { const f = ramp(s, 2.4, 4.2), lx = lerp(x + 20, 332, f), ly = lerp(y + 5, 262, f * f) - Math.sin(Math.PI * f) * 46; if (f < 0.98) { at(lx, ly, f * 3, () => lamp(0, 0, now, 0.35 + 0.65 * (1 - f), 0.85)); haze(lx + 6, ly - 8, 40, 30, 1.2 * (1 - f), FOE); for (let n = 0; n < 5; n++) { const q = (now * 0.4 + n / 5) % 1; ell(lx + 8 + Math.sin(q * 6) * 4, ly - 14 - q * 34, 2 + q * 3, 2 + q * 2.4); fill(`rgba(90,60,64,${0.7 * (1 - q) * (1 - f)})`); } } else haze(332, 250, 60, 40, 0.8, FIRE); }
    },
    send({ s, now }) {
      old(now); const t = ramp(s, 1, 2.6), w = ramp(s, 2.8, 5.8); X.house(316, 218, 1.35, now, { stair: 0 }); man(316, 206, 6.2); const x = lerp(272, 164, w), rx = lerp(304, 272, t); prints(line([272, 246], [164, 246]), w, PINK, 1, 0.09); her(x, 234, 6.2); X.rolled(t < 1 ? rx : x + 4, lerp(222, 254, t), 0.86, 0.1); T.sack(x - 20, 254, 0.8); // 门口递出来一卷休书，她带着包袱走了
    },
    again({ s, now }) {
      but(now, s); const t = ramp(s, 0.8, 4), k = ramp(s, 3.6, 6); for (const [x, c] of [[168, 0], [334, 1]]) { X.house(x, 206, 1, now, { stair: 0, lit: 0.8 }); haze(x, 190, 80 * k + 1, 60 * k + 1, 0.9 * k, FOE); } const x = lerp(178, 316, t); shape([[168, 204], [lerp(168, x, 0.5), 250 + 14 * (1 - t), x, 236]]); ink(FOE, 0.95, 2); for (let n = 1; n < 8; n++) { const q = n / 8, bx = (1 - q) * (1 - q) * 168 + 2 * q * (1 - q) * lerp(168, x, 0.5) + q * q * x, by = (1 - q) * (1 - q) * 204 + 2 * q * (1 - q) * (250 + 14 * (1 - t)) + q * q * 236; ell(bx, by, 2.2, 2.2); fill(`rgb(${FOE})`); } man(168, 194, 5.6); one(334, 194, LAMP, 5.6, 1); her(x, 236, 6.4); for (const [a, c] of [[168, 194], [334, 194], [x, 236]]) ring(a, c, 12, FOE, k, 1.8); // 前一个家的线还连着，牵到第二家
    },
    vow({ s, now }) {
      old(now); altar(312, 232, 1.4, now, 1); const v = ramp(s, 0.2, 1.4), t = ramp(s, 1.8, 4), h = ramp(s, 4, 5.8), x = lerp(150, 238, t); if (t < 0.9) { say(150, 212, -0.9, now, LAMP, v * (1 - t), 40, 12, 0.5); g.save(); g.setLineDash([3, 3]); g.globalAlpha = v * (1 - t); jar(196, 170, 34, 1); g.restore(); } prints(line([150, 250], [238, 250]), t, LAMP, 1, 0.1); disc(x, 236, 6.6); const jx = lerp(x + 20, 312, h), jy = lerp(254, 190, h) - Math.sin(Math.PI * h) * 12; jar(jx, jy, 34, 1); haze(312, 170, 80 * h + 1, 60 * h + 1, h); // 许过的东西，照样带来还上
    },
    throne({ s, now }) {
      const k = ramp(s, 0.4, 3.4), e = ramp(s, 3.4, 6.4); sky(1 - 0.5 * k); haze(200, 20, 420 * k + 1, 190 * k + 1, 1.3 * k); for (let n = 0; n < 6; n++) { const w = 70 + n * 34; g.beginPath(); g.ellipse(200, 22, w, w * 0.34, 0, 0.1, Math.PI - 0.1); ink(n ? GOLD : HOLY, k * (0.95 - n * 0.12), 2 - n * 0.16); } light(200, 26, 17 * k, HOLY, k); rays(200, 26, 26, 58, HOLY, 0.9 * k, 26, 1.4); // 天是宝座：一层层光；地是脚凳：整片地的边亮起来
      const P = []; for (let x = L; x <= R; x += 10) P.push([x, 204 + (x - 200) * (x - 200) * 0.00016]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2342'); path(P); ink(GOLD, 0.35 + 0.65 * e, 1.4 + 3 * e); T.town(70, 208, 0.42, 1, now); olive(306, 206, 0.5, now); palm(338, 207, 34, 0.8); haze(200, 206, 330 * e + 1, 34 * e + 1, e); disc(200, 240, 6.2); say(200, 240, -Math.PI / 2, now, LAMP, 1 - ramp(s, 1, 2.6), 30);
    },
    zion({ s, now }) {
      const k = ramp(s, 0.4, 4.6); sky(1); far(214, 0.6); ground(220, '#141c37'); jerusalem(200, 246, 0.94, now, { lit: 0.25 + 0.75 * k, gate: k }); haze(200, 34, 190 * k + 1, 100 * k + 1, 1.2 * k); for (let n = 0; n < 4; n++) { const w = 62 + n * 30; g.beginPath(); g.ellipse(200, 24, w, w * 0.32, 0, 0.12, Math.PI - 0.12); ink(n ? GOLD : HOLY, k * (0.9 - n * 0.17), 1.8 - n * 0.2); } light(200, 26, 14 * k, HOLY, k); rays(200, 26, 22, 46, HOLY, 0.9 * k, 24, 1.4); // 大君王：和上一刻宝座上的光一样
    },
    hair({ s, now }) {
      sky(0.7); haze(200, 150, 190, 150, 0.5); const t = ramp(s, 0.8, 5.4); // 一绺头发，上头用绳扎着垂下来；光从头走到尾，那一根还是原来的颜色
      const S = (e, q) => [206 + 62 * Math.sin(q * 2.7) + 9 * Math.sin(q * 9), 30 + q * 190], bx = (y) => 178 + Math.sin(y * 0.022) * 12; // 一条辫子，旁边散出来一根
      for (let n = 0; n < 11; n++) { const e = (n - 5) / 5; shape([[bx(20) + e * 17, 14], [bx(20) + e * 18, 24, bx(34) + e * 11, 36]]); ink(['96,66,50', '150,104,74', '178,128,92'][n % 3], 1, 2.4); } for (let n = 0; n < 15; n++) { const y = 40 + n * 10.6, d = n % 2 ? 1 : -1, w = 17 - n * 0.42; at(bx(y) + d * w * 0.36, y, d * 0.72, () => { ell(0, 0, w * 0.86, w * 0.5); fill(n % 2 ? '#7a5440' : '#6a4636'); ink('196,146,108', 1, 1.1); for (const q of [-0.45, 0, 0.45]) { shape([[-w * 0.7, q * w * 0.5], [0, q * w * 0.8 - 2, w * 0.7, q * w * 0.5]]); ink('206,158,120', 0.65, 0.9); } }); } box(bx(200) - 8, 196, 16, 7, '#8a6430', GOLD, 1, 1.3); for (let n = 0; n < 9; n++) { const e = (n - 4) / 4; shape([[bx(204) + e * 5, 203], [bx(214) + e * 10, 216, bx(224) + e * 11 + 3, 236 - Math.abs(e) * 7]]); ink(['96,66,50', '150,104,74', '178,128,92'][n % 3], 1, 2); } { const pt = []; for (let q = 0; q <= 1.001; q += 0.03) pt.push(S(0, q)); path(pt); ink('178,128,92', 1, 2.4); }
      const pts = []; for (let q = 0; q <= 1.001; q += 0.02) pts.push(S(1.55, q)); for (let m = 0; m < pts.length - 1; m++) { const d = Math.abs(m / (pts.length - 1) - t); if (d < 0.12) seg(...pts[m], ...pts[m + 1], '250,252,255', 1 - d / 0.12, 4); } const [hx, hy] = S(1.55, t); light(hx, hy, 4.6, LAMP, t > 0.98 ? 0 : 1); disc(330, 218, 6.6); look(322, 212, hx + 10, hy + 4, LAMP, 0.8, 6);
    },
    yes({ s, now }) {
      sky(0.7); far(160, 0.6); ground(176, '#1a2140'); const a = ramp(s, 0.2, 1.8), c = ramp(s, 1.8, 3.2), d = ramp(s, 3.4, 7); for (const y of [116, 176]) { disc(64, y, 6.8); one(330, y, TEAL, 6.4, 1); } for (const [y, v, col] of [[116, a, '255,232,170'], [176, c, LAMP]]) for (let n = 0; n < 13; n++) { const q = n / 12; if (v > 0 && q <= v) { ell(lerp(84, 312, q), y - Math.sin(Math.PI * q) * 12, 3.4, 3.4); fill(`rgb(${col})`); } } // 是，一句；不是，一句。多出来的，绕来绕去，绕到黑影那里
      const P = []; disc(64, 236, 6.8); for (let q = 0; q <= d + 0.001; q += 0.008) { const r = 18 * Math.sin(Math.PI * Math.min(1, q * 1.15)); P.push([80 + q * 236 + Math.cos(q * 44) * r, 236 + Math.sin(q * 44) * r * 0.8 + Math.sin(q * 9) * 5]); } for (let m = 0; m < P.length - 1; m++) { const q = m / 126; seg(...P[m], ...P[m + 1], q < 0.35 ? '226,190,150' : FOE, 1, 2.6); } X.shade(338, 246, 20, now, 0.35 + 0.65 * d); 
    },
    tit({ s, now }) {
      old(now); const a = ramp(s, 0.6, 1.8), ka = ramp(s, 1.8, 2.6), c = ramp(s, 3.4, 4.6), kb = ramp(s, 4.6, 5.4), A = [164, 206], C = [324, 206]; seg(244, 182, 244, 268, PALE, 0.35, 1); disc(...A, 6.8); bro(...C, 6.8); crock(172, 256, 42, kb); crock(316, 256, 42, ka); if (a > 0 && a < 1) chip(lerp(A[0] + 10, 316, a), lerp(200, 236, a) - Math.sin(Math.PI * a) * 40, 7, a * 8); if (c > 0 && c < 1) chip(lerp(C[0] - 10, 172, c), lerp(200, 236, c) - Math.sin(Math.PI * c) * 40, 7, -c * 8); if (ka > 0.9) chip(338, 262, 7, 1); if (kb > 0.9) chip(150, 262, 7, 2); ring(...A, 14, FOE, a * (1 - ka) + kb, 1.8); ring(...C, 14, FOE, ka, 1.8); // 你打碎我一个罐子，我也打碎你一个
    },
    cheek({ s, now }) {
      but(now, s); const h = ramp(s, 1.2, 2), t = ramp(s, 3.2, 5.4), x = 214 - Math.sin(Math.PI * cl(h)) * 12, y = 214, rot = t * Math.PI; foe(332, 214, 7.6); if (h < 1 || s < 3) { for (let n = 0; n < 4; n++) seg(lerp(316, 240, h) + n * 9, 204 + n * 6, lerp(316, 240, h) + 18 + n * 9, 204 + n * 6, FOE, 1 - ramp(s, 2.2, 3), 2.6); } // 被打的一边红了；他转过来，把没有红的一边朝着打他的人
      const D = (e, c, a) => { const px = x + Math.cos(rot + e) * 24, py = y + Math.sin(rot + e) * 12; haze(px, py, 44, 36, (c === FOE ? 2 : 0.8) * a, c); if (c === FOE) for (let n = 0; n < 7; n++) { const [u, v] = RND[n + 44], q = (now * 0.4 + u) % 1; ell(px + Math.cos(rot) * q * 16 + (v - 0.5) * 18, py + (u - 0.5) * 24, 1.8, 1.4); fill(`rgba(${FOE},${1 - q})`); } }; D(Math.PI, LAMP, 1); D(0, h > 0.5 ? FOE : LAMP, 1); disc(x, y, 9);
    },
    coat({ s, now }) {
      but(now, s); const a = ramp(s, 1, 2.8), c = ramp(s, 3.4, 5.4); disc(172, 198, 7.4); foe(332, 198, 7.4); for (const [k, y, dash] of [[a, 250, 0], [c, 236, 1]]) { const x = lerp(172, 322, k), h = Math.sin(Math.PI * k) * 16; if (dash) folded(x + 40, lerp(258, 257, k) - h, 26, '#7a4038', '250,200,170', 3); else folded(x - 30, 257 - h, 26, '#8d9ac0', '236,242,255', 3); } if (a < 0.4) barb(318, 200, 206, 226, now, 1 - a * 2.4, 2); if (c > 0.1) { say(172, 198, 0.25, now, GOLD, c, 60, 14, 0.4); } ring(172, 198, 15, GOLD, c, 1.6); // 先要走的是里衣，外衣也叠好放在旁边
    },
    mile({ s, now }) {
      day(0.45); far(140, 0.9); ground(146, '#1f2442'); const Q = curve([-6, 256], [124, 258], [240, 236], [356, 206]); road(Q, 48, 26); const t = ramp(s, 0.2, 7), stone = (q, k, z) => { const [x, y] = Q(q), yy = y - 18 * z; box(x - 8 * z, yy - 40 * z, 16 * z, 40 * z, '#4a5270', STONE, 1, 1.4); ell(x, yy - 40 * z, 8 * z, 2.6 * z); fill('#6a7290'); ink(STONE, 1, 1.2); for (let n = 0; n < k; n++) seg(x - 3 * z + n * 6 * z, yy - 30 * z, x - 3 * z + n * 6 * z, yy - 16 * z, '255,240,204', 1, 2.4); }; stone(0.5, 1, 1.15); stone(0.92, 2, 0.95); // 路边一里的石头、两里的石头；兵丁叫他背着东西走，他多陪了一里
      const q = 0.08 + t * 0.8; prints(Q, Math.min(q, 0.5), LAMP, 1, 0.035); if (q > 0.5) prints(Q, q, GOLD, 1.15, 0.035, 0.5); const [x, y] = Q(q), [fx, fy] = Q(cl(q - 0.12)); spear(fx - 9, fy + 2, 44); foe(fx, fy - 10, 5.6); K.bale(x + 15, y + 3, 22, 18, 1); if (q > 0.5) haze(x, y - 8, 60, 40, 0.8); disc(x, y - 11, 6.6);
    },
    give({ s, now }) {
      room(now, { FY: 200, door: 322, open: 0.9 }); box(40, 108, 150, 7, '#6a4a2c', GOLD, 1, 1.3); box(40, 158, 150, 7, '#6a4a2c', GOLD, 1, 1.3); const k = ramp(s, 0.6, 3), c = ramp(s, 3, 5.6); jar(62, 108, 30, 1); jar(160, 158, 34, 1); fade(1, () => { loaf(120, 153, 10); loaf(142, 153, 10); }); // 架上的饼给了求的人，一袋麦子借了出去
      const x = lerp(150, 262, ramp(s, 0.2, 1.8)); disc(x, 222, 7.2); say(330, 222, Math.PI, now, LAMP, 1 - ramp(s, 1.4, 2.4), 30); for (const [a, b1, q] of [[318, 220, k], [346, 236, c]]) folk(a, b1, 5, 0.6 + 0.4 * q); if (k > 0) { const lx = lerp(90, 304, k), ly = lerp(152, 236, k) - Math.sin(Math.PI * k) * 20; loaf(lx, ly, 10); loaf(lx + 14, ly + 2, 10); } else { loaf(90, 152, 10); loaf(104, 154, 10); } const sx = lerp(100, 352, c), sy = lerp(106, 262, c) - Math.sin(Math.PI * c) * 16; T.sack(sx, sy, 1.15); T.sack(136, 107, 1.05); if (c > 0.9) { haze(330, 232, 60, 40, 0.7); }
    },
    fence({ s, now }) {
      old(now); const k = ramp(s, 0.4, 2.4), v = ramp(s, 2.6, 4.6); X.house(164, 200, 0.6, now, { stair: 0 }); for (let r = 0; r < 6; r++) for (let n = 0; n < 2; n++) { const y = 262 - r * 13, x = 244 + n * 14 + (r % 2) * 5; if (r / 6 > k) continue; quad([[x, y], [x + 1, y - 12], [x + 14, y - 12], [x + 13, y]], '#4a5270', STONE, 1, 1.1); } disc(196, 232, 6.8); bro(148, 236, 5.8); shape([[153, 230], [172, 216, 190, 228]]); ink(GOLD, k, 2); shape([[153, 242], [172, 254, 190, 238]]); ink(GOLD, k, 2); haze(172, 234, 60, 36, 0.6 * k); foe(330, 228, 6.8); barb(208, 214, 306, 222, now, v, 3); K.rage(196, 232, 0.6 * v); // 墙这边的邻人，连着；墙那边的仇敌，刺过去
    },
    love({ s, now }) {
      but(now, s); const f = ramp(s, 0.8, 2.8), k = ramp(s, 2.4, 5), u = ramp(s, 4.6, 7); for (let r = 0; r < 6; r++) for (let n = 0; n < 2; n++) { const [q, w] = RND[r * 2 + n + 33], e = cl(f * 1.5 - (5 - r) * 0.08), y = lerp(262 - r * 13, 268 - q * 8, e * e), x = lerp(244 + n * 14 + (r % 2) * 5, 212 + w * 84, e); at(x + 7, y - 6, e * (q - 0.5) * 4, () => quad([[-7, 6], [-6, -6], [7, -6], [6, 6]], '#4a5270', STONE, 1, 1.1)); } disc(180, 222, 7.2); foe(332, 222, 7.2); if (k > 0) for (let n = 0; n < 20; n++) { const q = (n / 20 + now * 0.12) % 1; if (q > k) continue; light(lerp(192, 322, q), 222 - Math.sin(Math.PI * q) * 30 + Math.sin(n * 3) * 4, 2.2, GOLD, Math.sin(Math.PI * (0.1 + q * 0.8))); } haze(332, 222, 70 * k + 1, 50 * k + 1, k); ring(332, 222, 15, GOLD, k, 1.8); rise(180, 210, 210, now, u, GOLD, 14, 8); haze(200, -30, 300 * u + 1, 110 * u + 1, u); // 墙倒了，金的光过去；也为他往天上求
    },
    rain({ s, now }) {
      const k = ramp(s, 0.2, 3.4), r = ramp(s, 4.2, 6), gr = ramp(s, 5, 8.4); day(0.15 + 0.65 * k); K.sun?.(200, 0, 0, now, 0); X.sun(lerp(200, 200, k), lerp(176, 62, k), 14, now, 1); far(150, 0.9); ground(156, '#22253f'); for (const [x, c, ln] of [[96, '#22304f', LAMP], [304, '#4a2a34', FOE]]) { X.house(x, 194, 0.86, now, { stair: 0, c }); one(x + 58 * (x < 200 ? -1 : 1), 206, ln, 6.4, 1); } seg(200, 160, 200, 290, STONE, 0.5, 1.4); wheat(L, 192, 236, 2, now, GRAIN, 0.35 + 0.65 * gr, 5 + 20 * gr); wheat(208, R, 236, 2, now, GRAIN, 0.35 + 0.65 * gr, 5 + 20 * gr); // 同一个太阳，同一场雨，两边的地都长起来
      if (r > 0) { for (const [x, y, z] of [[-60, 66, 1.7], [60, 76, 1.6], [168, 60, 1.5], [262, 78, 1.7], [372, 66, 1.7], [-190, 72, 1.8], [500, 74, 1.8], [620, 66, 1.8]]) T.cloud(x + (1 - r) * (x < 200 ? -160 : 160), y, z, r); for (let n = 0; n < 130; n++) { const [u, v] = RND[n % 300], x = L + ((u + n * 0.137) % 1) * (R - L), y = 96 + ((v + now * 0.8) % 1) * 150; seg(x, y, x - 3, y + 11, LAMP, 0.8 * r, 1.2); } }
    },
    tax({ s, now }) {
      day(0.3); far(146, 0.8); ground(152, '#1f2340'); T.town(-70, 156, 0.8, 0.8, now); { for (const x of [92, 268]) box(x, 96, 6, 124, '#6a4a2c', WOOD, 1, 1.2); quad([[78, 98], [92, 82], [276, 82], [290, 98]], '#6b4038', '244,190,160', 1, 1.4); for (let n = 1; n < 8; n++) seg(92 + n * 23, 82, 78 + n * 26.5, 98, '244,190,160', 0.6, 1); } quad([[112, 212], [126, 198], [240, 198], [254, 212]], '#5a4028', GOLD, 1, 1.4); box(112, 212, 142, 8, '#4a3422', GOLD, 1, 1.2); for (let n = 0; n < 5; n++) T.stack(148 + n * 17, 206, 2 + (n * 2) % 4, 7); // 收税的棚子：两个收税的把饼换来换去，旁边的人什么也没有
      man(96, 230, 7.2); man(270, 230, 7.2); for (let n = 0; n < 2; n++) { const q = (now * 0.2 + n / 2) % 1, y = n ? 252 - Math.sin(Math.PI * q) * 12 : 244 + Math.sin(Math.PI * q) * 14, x = n ? lerp(258, 108, q) : lerp(108, 258, q); loaf(x, y, 9); } g.beginPath(); g.ellipse(183, 236, 108, 34, 0, 0, TAU * ramp(s, 0.6, 3.4)); ink(PETER, 0.8, 1.6); const d = ramp(s, 3, 6); folk(lerp(330, 344, d), 232, 5.4, lerp(0.9, 0.4, d)); bowl(lerp(330, 344, d) + 4, 254, 10); say(330, 232, Math.PI, now, LAMP, 0.8 * (1 - d), 22);
    },
    greet({ s, now }) {
      day(0.15); far(146, 0.8); ground(156, '#1d2140'); const tent = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); quad([[-54, 0], [-40, -40], [0, -54], [40, -40], [54, 0]], '#3a2f3c', '226,190,150', 1, 1.5); for (const e of [-26, 26]) seg(e * 0.7, -47, e, 0, '226,190,150', 0.45, 1); quad([[-12, 0], [-6, -38], [6, -38], [12, 0]], '#0b1020', GOLD, 0.9, 1.2); for (const e of [-1, 1]) seg(e * 54, 0, e * 68, 6, WOOD, 0.9, 1.2); }); T.town(330, 160, 0.5, 0.6, now); tent(140, 196, 1.36); // 帐篷前的一圈人互相问候；从旁边走过去的人，没有一个理
      flame(140, 236, 22, now, 1); for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + 0.3, x = 140 + Math.cos(a) * 62, y = 230 + Math.sin(a) * 24; bro(x, y, 5.6); say(x, y, Math.atan2(230 - y, 140 - x), now + n * 0.4, TEAL, 0.95, 26, 9, 0.5); } const t = ramp(s, 0.4, 6), Q = curve([250, 286], [262, 240], [290, 214], [370, 196]), [x, y] = Q(t); prints(Q, t, LAMP, 1, 0.06); folk(x, y - 6, 6, 0.95); ell(140, 232, 84, 36); ink(TEAL, 0.5, 1.3);
    },
    whole({ s, now }) {
      const k = ramp(s, 0.8, 6); sky(1 - 0.4 * k); haze(200, 60, 330, 190, 0.6 + 0.6 * k); light(200, 66, 20, HOLY, 1); rays(200, 66, 32, 84, HOLY, 0.9, 32, 1.7); far(170, 0.7); ground(176, '#1b2342'); // 天上的光照到四面；地上这一点原来只照一边，也照到四面
      haze(200, 226, 230 * k + 1, 70 * k + 1, k); for (let n = 0; n < 20; n++) { const q = ramp(k, n < 9 ? 0 : 0.1 + (n - 9) * 0.06, n < 9 ? 0.01 : 0.3 + (n - 9) * 0.06), a = -Math.PI / 2 + (n / 20) * TAU, r = (n % 2 ? 34 : 44) * (n < 9 ? 1 : q); if (q > 0.02 || n < 9) seg(200 + Math.cos(a) * 15, 224 + Math.sin(a) * 15, 200 + Math.cos(a) * Math.max(15, r), 224 + Math.sin(a) * Math.max(15, r), '255,240,204', n < 9 ? 1 : q, 1.8); } disc(200, 224, 8.4); [[70, 214, LAMP], [104, 248, FOE], [296, 248, LAMP], [330, 214, FOE], [-30, 226, LAMP], [430, 226, LAMP]].forEach(([x, y, c]) => { one(x, y, c, 5.8, 0.35 + 0.65 * k); haze(x, y, 44 * k + 1, 34 * k + 1, k); });
    },
  };
  // 主体偏低的几幕整幅往上提一点、放大一点；底下有火沟的只提一点
  const UP = { mercy: 26, peace: 20, driven: 16, revile: 30, glad: 16, trod: 34, kill: 40, anger: 40, courts: 12, altar: 26, suit: 26, home: 38, gaze: 38, fork: 8, send: 38, again: 34, vow: 40, tit: 40, cheek: 44, coat: 46, mile: 34, fence: 44, love: 36, tax: 22, greet: 34, exceed: 16, shine: 22, poor: 8 };
  return Object.fromEntries(Object.entries(S).map(([n, f]) => [n, UP[n] ? (o) => X.zoom(1.05, 202, 214, () => f(o), 214 - UP[n]) : f]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
