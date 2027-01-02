// 《因明入正理论》全书的画面。一本教人怎样讲理的书，没有情节：每个论证用经文自己举的例子画，好坏用同一套画法看出来。
// 两个辩论的人：提问、听的一方 = 青光 ASK，立论的一方 = 橙光 ANS（同《中论颂》）；第 23 节另一个立论的人 = 草绿光 ALT。听众 = 蓝白小光。
// 全书统一的说法：
// ・一条河，左岸（青灰的石地、上面一片不动的星空）= 一直在的东西；右岸（土地、碎陶片、枯枝）= 会坏的东西。声音 = 河中石头上的一面鼓，声音散成小光点。
//   （第 20、21 节的主张换了，左岸 = 不靠用力就有的，右岸 = 用力做出来的。）
// ・东西有「理由说的那一点」就亮（底下一片金光），没有就暗。虚空 = 云散开后露出的一片空的星空；极微 = 一粒圆砂；念头 = 一个接一个亮起又灭的光。
// ・理由站得住 = 桥一段一段搭满，青光走得过去；站不住 = 看得见缺在哪一段。例子 = 河中间那块石头，桥两头都要搭上它。
// ・反面的例子 = 挡住错路的篱笆，两根横木：上面一根「不常住」，下面一根「有形体」。对方不承认有的东西 = 虚线。
import { ANS, ASK, BODHI, CLAY, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, TAU, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

const ALT = '182,214,128', SAND = '214,190,150';
export const BEATS = [
  { at: '第一组是证明和驳倒', set: 'debate', dur: 6 },
  { at: '第二组是直接看见', set: 'alone', dur: 6.5 },
  { at: '其实靠不住的假样子', set: 'alike', dur: 7 },
  { at: '证明要说三样话', set: 'three', dur: 7.5 },
  { at: '双方都承认有的东西', set: 'claim', dur: 6.5 },
  { at: '正好相反的：', set: 'banks', dur: 7.5 },
  { at: '第一关', set: 'mark1', dur: 7 },
  { at: '第二关', set: 'mark2', dur: 7 },
  { at: '第三关', set: 'mark3', dur: 7 },
  { at: '三关都过了', set: 'good', dur: 7.5 },
  { at: '例子有两种', set: 'broken', dur: 8 },
  { at: '反面的：「凡是常住的', set: 'space', dur: 8 },
  { at: '不是另外还有一样东西', set: 'gone', dur: 6.5 },
  { at: '一个完整的证明', set: 'whole', dur: 8 },
  { at: '和大家亲耳听到的相反', set: 'heard', dur: 7 },
  { at: '和推理相反', set: 'crack', dur: 7 },
  { at: '和自己学派的经典相反', set: 'leaves', dur: 7 },
  { at: '和世人公认的相反', set: 'shell', dur: 7 },
  { at: '自己的话打自己', set: 'mother', dur: 7 },
  { at: '主张里的说法，对方不承认', set: 'nofar', dur: 7 },
  { at: '对方根本不承认有', set: 'nothing', dur: 7 },
  { at: '大家早就知道的事', set: 'already', dur: 7.5 },
  { at: '双方都不承认：', set: 'unseen', dur: 7.5 },
  { at: '只有一方不承认', set: 'shown', dur: 8 },
  { at: '理由自己还没弄清楚', set: 'doubt', dur: 7.5 },
  { at: '理由没有地方放', set: 'nobase', dur: 7 },
  { at: '还是像虚空那样常住', set: 'both', dur: 8.5 },
  { at: '两边都没有：', set: 'neither', dur: 7.5 },
  { at: '同一边只有一部分有', set: 'flash', dur: 8.5 },
  { at: '第四种倒过来', set: 'leak', dur: 8 },
  { at: '两边都只有一部分有', set: 'form', dur: 8 },
  { at: '这两个理由都让人生疑', set: 'tie', dur: 8 },
  { at: '这个理由只在对面那一边有', set: 'swing', dur: 8 },
  { at: '推翻了主张里暗藏的意思', set: 'bed', dur: 7.5 },
  { at: '可是用床的人', set: 'user', dur: 7.5 },
  { at: '推翻了主张所说的那样东西', set: 'being', dur: 8 },
  { at: '还是同一个理由', set: 'idea', dur: 7.5 },
  { at: '例子里没有理由说的那一点', set: 'atom', dur: 7.5 },
  { at: '例子里没有主张说的那一点', set: 'thought', dur: 7.5 },
  { at: '连这个例子都不存在', set: 'potspace', dur: 8 },
  { at: '却没有连上', set: 'untied', dur: 7 },
  { at: '第五种，说倒了', set: 'backward', dur: 7.5 },
  { at: '有人又拿极微来作反面的例子', set: 'fatom', dur: 7.5 },
  { at: '换成动作', set: 'fwheel', dur: 7.5 },
  { at: '换成虚空', set: 'fspace', dur: 7.5 },
  { at: '没有说凡是无常的都有形体', set: 'floose', dur: 7.5 },
  { at: '凡是有形体的，都看到是无常的', set: 'fwrong', dur: 7.5 },
  { at: '假的主张、假的理由、假的例子', set: 'far', dur: 8 },
  { at: '心里还没有给它起名字', set: 'colour', dur: 7 },
  { at: '眼睛对着颜色', set: 'senses', dur: 7 },
  { at: '从一个标志', set: 'smoke', dur: 7.5 },
  { at: '知道了，就已经是结果', set: 'result', dur: 6.5 },
  { at: '独一无二的样子', set: 'names', dur: 8 },
  { at: '假的推理，是从假的理由', set: 'spring', dur: 8 },
  { at: '最后讲驳倒', set: 'refute', dur: 7.5 },
  { at: '硬说它有毛病', set: 'futile', dur: 7.5 },
  { at: '为了指出一个方向', set: 'onward', dur: 8 },
].map((b) => ({ ...b, p: {} }));

const sets = (K) => {
  const { g, at, dawn, ell, light, moon, path, ring, seg, sky } = K;
  const M = mula(K), { T, bank, boulder, cloth, faint, fill, lean, motes, near, pot, smoke, stage, thorn, turning, wheel, who } = M;
  const { sh, veil, flood, hills, glow, tree, blossom, crag, drum, dotted } = T;
  const ink = (c, a, w = 1) => (M.dot ? K.ink(c, Math.max(a, 0.9), Math.max(w, 1.5)) : K.ink(c, a, w));
  const soft = (v) => 0.75 + 0.25 * Math.sin(T.now * 1.6 + v);

  // ── 东西 ──
  /** 海螺：左边一圈圈收尖的螺塔，中间大肚，右边细长的水管沟，肚上一道斜的开口 */
  const conch = (x, y, k) => at(x, y, -0.22, () => { g.scale(k, k); sh('M46 7 C34 6 28 15 12 19 C-4 22 -16 16 -20 9 L-28 8 L-34 4 L-46 -1 L-34 -7 L-28 -12 L-19 -15 C-10 -24 8 -24 18 -14 C26 -5 34 0 46 1 Z'); fill('#e4d6ba'); ink(GOLD, 1, 1.4); for (const [u, a, b] of [[-19, -15, 9], [-28, -12, 8], [-34, -7, 4]]) { g.beginPath(); g.moveTo(u, a); g.quadraticCurveTo(u + 7, (a + b) / 2, u, b); ink('120,86,52', 1, 1.3); } for (const [u, v] of [[-10, -19], [0, -21], [10, -18]]) { g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u + 5, v + 8, u + 1, v + 15); ink('150,112,72', 0.7, 1); } sh('M40 5 C26 4 14 5 2 13 C14 15 26 12 40 5 Z'); fill('#7a4e3a'); ink('120,86,52', 1, 1); });
  /** 声音：从鼓面散开的小光点，有亮有暗，一路变淡 */
  const sound = (x, y, a, far = 70, c = BODHI, n = 34) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * 0.26 + RND[k + 9]) % 1, q = -Math.PI * (0.04 + 0.92 * RND[k + 70]), d = 14 + v * far; ell(x + Math.cos(q) * d * 1.15, y + Math.sin(q) * d, 2.1 - v * 0.9, 2.1 - v * 0.9); K.fill(`rgba(${c},${cl(a * Math.min(1, v * 6) * (1 - v) * 1.25)})`); } };
  /** 鼓槌，hit 0 抬起 1 打在鼓面上；(x, y) 鼓面 */
  const stick = (x, y, hit, k = 1) => at(x, y, 0, () => { g.scale(k, k); at(34, -26, lerp(-0.5, 0, hit), () => { seg(24, -22, -26, 22, OCHRE, 1, 3); ell(-28, 24, 5, 5); fill('#a8783a'); ink(GOLD, 1, 1.1); }); });
  const tap = () => Math.pow(Math.max(0, Math.sin(T.now * 3)), 3);
  /** 碎陶片，散在 (x, y) 周围 */
  const shards = (x, y, k = 1, a = 1) => veil(a, () => { for (const [u, v, r, q] of [[-20, 2, 0.4, 0], [-4, 5, 1.9, 1], [15, 1, -0.5, 2], [28, 6, 2.6, 0], [4, -4, 3.3, 1]]) at(x + u * k, y + v * k, r, () => { g.scale(k, k); sh(['M-10 4 C-6 -8 4 -9 10 -4 L6 0 L8 5 L-2 3 L-5 7 Z', 'M-7 5 L-3 -7 C3 -7 8 -3 9 2 L3 1 L1 6 Z', 'M-9 1 C-5 -6 5 -7 9 -1 L4 4 L0 1 L-4 6 Z'][q]); fill(CLAY); ink(GOLD, 1, 1); }); });
  /** 虚空：云往两边散开，露出一片空空的、星不动的天。lit 亮 */
  const PUFF = [[-1.3, 0.62, 0.34], [1.34, 0.5, 0.3], [-0.92, 0.72, 0.42], [0.9, 0.74, 0.5], [-0.36, 0.98, 0.5], [0.3, 1.04, 0.56]];
  const space = (x, y, w, h, lit = 0) => at(x, y, 0, () => {
    if (M.dot) { for (const [u, v, r] of PUFF) for (let q = 0; q < TAU; q += 0.13 / r * 0.4) { const X = u * w + Math.cos(q) * r * w, Y = v * h + Math.sin(q) * r * w * 0.5; if (PUFF.every(([a, b, c]) => (a === u && b === v) || Math.hypot((X - a * w) / (c * w), (Y - b * h) / (c * w * 0.5)) > 1)) { ell(X, Y, 1.05, 1.05); K.fill(`rgb(${LAMP})`); } } return; } // 只点外沿，不画里面重叠的线
    if (lit > 0.02) glow(0, 0, w * 1.7, GOLD, 0.45 * lit);
    g.save(); g.scale(w * 1.15, h * 1.25); { const q = g.createRadialGradient(0, -0.1, 0.1, 0, -0.1, 1); q.addColorStop(0, 'rgba(2,4,14,0.8)'); q.addColorStop(0.7, 'rgba(2,4,14,0.5)'); q.addColorStop(1, 'rgba(2,4,14,0)'); g.fillStyle = q; g.fillRect(-1, -1.1, 2, 2); } g.restore();
    for (let n = 0; n < 24; n++) { const r = 0.6 + RND[n + 44] * 1.1, X = (RND[n + 11] * 2 - 1) * w * 0.82, Y = (RND[n + 77] * 1.6 - 1) * h * 0.86; if (n % 7 === 0) { seg(X - 4, Y, X + 4, Y, LAMP, 0.9, 0.7); seg(X, Y - 4, X, Y + 4, LAMP, 0.9, 0.7); } ell(X, Y, r, r); K.fill(`rgba(228,236,255,${0.6 + 0.4 * RND[n + 3]})`); }
    for (const [u, v, r] of PUFF) { const R0 = r * w; ell(u * w, v * h, R0, R0 * 0.5); fill(lit > 0.5 ? '#46507c' : '#2b3560'); ink(lit > 0.4 ? GOLD : PALE, 0.6 + 0.35 * lit, 1 + 0.4 * lit); for (let n = 1; n < 3; n++) { ell(u * w, v * h + n * 2, R0 * (1 - n * 0.2), R0 * 0.5 * (1 - n * 0.2), 0, 0.3, Math.PI - 0.3); ink(PALE, 0.25, 0.7); } }
  });
  /** 极微：一粒放大的砂，不圆，有棱；旁边散着小的 */
  const grain = (x, y, r) => { const o = (X, Y, q, sd) => { path(Array.from({ length: 9 }, (_, n) => { const t = (n / 9) * TAU, d = q * (0.8 + RND[n + sd] * 0.34); return [X + Math.cos(t) * d, Y + Math.sin(t) * d * 0.92]; })); g.closePath(); }; o(x, y, r, 12); fill('#a08454'); ink(SAND, 1, 1.3); path([[x - r * 0.5, y - r * 0.6], [x - r * 0.1, y - r * 0.1], [x + r * 0.6, y - r * 0.3]]); ink('250,228,180', 0.9, 1); path([[x - r * 0.1, y - r * 0.1], [x - r * 0.2, y + r * 0.7]]); ink('90,68,40', 0.9, 1.1); for (const [u, v, q, n] of [[-1.7, 0.7, 0.2, 3], [1.6, 0.75, 0.26, 7], [-1.3, 0.95, 0.13, 20], [2.1, 0.9, 0.14, 30]]) { o(x + u * r, y + v * r, q * r, n); fill('#a08454'); ink(SAND, 0.9, 0.8); } };
  /** 闪电：一小团云，一道光。on 正在闪 */
  const bolt = (x, y, k, on) => at(x, y, 0, () => { g.scale(k, k); if (on > 0.02) { glow(0, -30, 70, LAMP, 0.5 * on); for (const [w, c, q] of [[5, LAMP, 0.35], [1.8, '250,252,255', 1]]) { path([[2, -46], [-5, -36], [1, -30], [-9, -19], [-4, -13], [-12, 1]]); ink(c, on * q, w); path([[1, -30], [10, -22], [8, -15], [17, -7]]); ink(c, on * q, w * 0.6); path([[-9, -19], [-19, -13], [-22, -6]]); ink(c, on * q, w * 0.6); } } for (const [u, v, q] of [[-20, -48, 13], [18, -47, 14], [0, -54, 18]]) { ell(u, v, q, q * 0.62); fill('#3a4672'); ink(PALE, 0.85, 1); } });
  /** 快乐：一点暖光托着正在开的花瓣，往上冒 */
  const joy = (x, y, k) => { glow(x, y - 20 * k, 40 * k, PINK, 0.55); for (let n = 0; n < 9; n++) { const v = (T.now * 0.24 + n / 9) % 1, q = Math.sin(n * 2.6) * (6 + v * 20) * k; blossom(x + q, y - 12 * k - v * 36 * k, (3 + 3 * (1 - v)) * k, n + v * 3, n % 2 ? PINK : BODHI, Math.sin(Math.PI * v)); } light(x, y - 12 * k, 4.6 * k * (1 + 0.12 * Math.sin(T.now * 4)), '255,190,170', 1); };
  /** 念头：一排光，前一个灭了后一个才亮 */
  const passing = (x, y, k, a = 1) => { const n = 5, p = (T.now * 0.9) % n; for (let i = 0; i < n; i++) { let d = (p - i + n) % n; const v = d < 1 ? Math.sin(d * Math.PI / 2 + 0.2) : Math.max(0, 1 - (d - 1) * 0.55); const X = x + (i - 2) * 13 * k, Y = y - 18 * k - Math.sin(i * 1.4) * 7 * k; if (v > 0.03) light(X, Y, 3.6 * k, LAMP, a * v); else { ell(X, Y, 1.6 * k, 1.6 * k); K.fill(`rgba(${PALE},${0.4 * a})`); } } };
  /** 一样东西放在石台上：lit 有「理由说的那一点」就亮，没有就暗 */
  const thing = (kind, x, y, k, lit, bare = 0) => {
    if (lit > 0.02) { glow(x, y - 18 * k, 54 * k, GOLD, 0.6 * lit); if (!bare) { ell(x, y + 2, 28 * k, 8 * k); K.fill(`rgba(${GOLD},${0.35 * lit})`); } }
    if (!bare) { ell(x, y + 3, 25 * k, 6.4 * k); fill('#4a4650'); ink(lit > 0.4 ? GOLD : PALE, lerp(0.45, 1, lit), lerp(0.9, 1.6, lit)); }
    veil(lerp(kind === 'grain' ? 0.62 : 0.42, 1, lit), () => { ({ pot: () => pot(x, y + 1, 40 * k), cloth: () => { seg(x - 22 * k, y - 42 * k, x + 22 * k, y - 42 * k, OCHRE, 1, 2); for (const e of [-1, 1]) seg(x + e * 21 * k, y - 42 * k, x + e * 23 * k, y + 1, OCHRE, 1, 2); cloth(x, y - 41 * k, 34 * k, 33 * k); }, lamp: () => M.lamp(x, y + 1, 1.1 * k, lerp(0.5, 1, lit)), grain: () => grain(x, y - 13 * k, 15 * k), joy: () => joy(x, y, k), bolt: () => bolt(x, y, k, lit * (0.55 + 0.45 * soft(x))), mind: () => passing(x, y, k), wheel: () => wheel(x, y - 4 * k, 0.56 * k, 3, 0.4) })[kind](); });
  };

  // ── 桥 ──
  /** 从 (x0, y0) 往 (x1, y1) 一块块铺木板。k 铺到哪；gone(i, n) 这块掉了多少；dash 只有虚线 */
  const planks = (x0, y0, x1, y1, k = 1, { d = 11, gone = () => 0, dash = 0, w = 9.5, a = 1 } = {}) => {
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(len / w)), one = (i, down) => { const u = (i + 0.5) / n, X = lerp(x0, x1, u), Y = lerp(y0, y1, u) - Math.sin(Math.PI * u) * 3; at(X, Y + down * 46, down * (i % 2 ? 1.2 : -1), () => { const h = len / n / 2 - 0.5; path([[-h + 2.5, -d], [h + 2.5, -d], [h - 2.5, d], [-h - 2.5, d]]); g.closePath(); fill(i % 3 ? '#8a6238' : '#9a7044'); ink(GOLD, 0.95, 1); path([[-h - 2.5, d], [h - 2.5, d], [h - 2.5, d + 3.4], [-h - 2.5, d + 3.4]]); g.closePath(); fill('#5a3e26'); ink(GOLD, 0.7, 0.7); seg(-h * 0.2 + 1, -d * 0.6, -h * 0.2 - 1.4, d * 0.6, '70,46,28', 0.7, 0.7); }); };
    veil(a, () => { for (let i = 0; i < n; i++) { const on = cl(k * n - i); if (on <= 0) continue; const q = gone(i, n); if (dash) faint(dash, () => one(i, 0), 0.9); else if (q < 0.98) veil(on * (1 - q * q), () => at(0, -9 * (1 - on), 0, () => one(i, q))); } });
  };
  /** 看得见该有却没有的那一段：水面上一截虚线 */
  const lack = (x0, y0, x1, y1, a = 1, d = 11) => { if (a <= 0.02) return; g.setLineDash([4, 5]); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x0 - e * 2.5, y0 + e * d); g.lineTo(x1 - e * 2.5, y1 + e * d); ink('255,214,140', 0.85 * a, 1.5); } g.setLineDash([]); };
  const waves = (y0, y1, a = 1) => { for (let n = 0; n < 60; n++) { const v = RND[n + 400], y = lerp(y0, y1, v), x = ((lerp(L, R, RND[n + 250]) + T.now * (4 + v * 6) - L) % (R - L)) + L, w = 8 + v * 22; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 2.4 - Math.sin(T.now * 1.3 + n) * 1.6, x + w, y); ink('150,186,232', 0.42 * a, 1); } };
  const LB = [[128, 118], [118, 134], [104, 156], [98, 182], [106, 210], [98, 242], [84, 300]], RB = LB.map(([x, y], n) => [400 - x + (n % 2 ? 5 : -4), y]);
  const land = (P, e, c, deep, line) => { const o = (dx, dy) => { g.beginPath(); g.moveTo(e < 0 ? L : R, 118); g.lineTo(P[0][0] + dx, 118); for (let n = 1; n < P.length - 1; n++) g.quadraticCurveTo(P[n][0] + dx, P[n][1] + dy, (P[n][0] + P[n + 1][0]) / 2 + dx, (P[n][1] + P[n + 1][1]) / 2 + dy); g.lineTo(P.at(-1)[0] + dx, 400); g.lineTo(e < 0 ? L : R, 400); g.closePath(); }; o(-e * 7, 7); fill(deep); ink(line, 0.4, 0.9); o(0, 0); fill(c); ink(line, 0.85, 1.3); };
  /** 河中间放鼓的石头 */
  const rock = (x = 200, y = 206, w = 40) => { const P = (l) => l.map(([u, v]) => [x + u * w, y + v]), top = [[-1.02, 0], [-0.8, -9], [-0.3, -13], [0.25, -11], [0.72, -12], [1.04, -3], [0.9, 6], [0.4, 11], [-0.2, 9], [-0.7, 11]]; path(P([[-1.02, 0], [-0.7, 11], [-0.2, 9], [0.4, 11], [0.9, 6], [1.04, -3], [1.2, 16], [0.96, 23], [0.5, 21], [0.1, 26], [-0.5, 22], [-0.94, 24], [-1.2, 15]])); g.closePath(); fill('#33313f'); ink(PALE, 0.75, 1); path(P(top)); g.closePath(); fill('#5a5668'); ink(PALE, 0.95, 1.1); for (const [u, v, a, b] of [[-0.7, 11, -0.62, 22], [-0.2, 9, -0.1, 22], [0.4, 11, 0.52, 20], [0.9, 6, 0.98, 20]]) seg(x + u * w, y + v, x + a * w, y + b, PALE, 0.5, 0.9); for (const [u, v, q] of [[-1.42, 20, 0.5], [-0.3, 30, 0.7], [0.7, 27, 0.6], [1.12, 21, 0.4]]) seg(x + u * w, y + v, x + (u + q) * w, y + v + 0.6, LAMP, 0.55, 1); };
  const noRock = (x, y, w) => { path([[-1.02, 0], [-0.8, -9], [-0.3, -13], [0.25, -11], [0.72, -12], [1.04, -3], [1.2, 16], [0.96, 23], [0.5, 21], [0.1, 26], [-0.5, 22], [-0.94, 24], [-1.2, 15]].map(([u, v]) => [x + u * w, y + v])); g.closePath(); g.setLineDash([2.5, 3.5]); K.ink(LAMP, 1, 1.5); g.setLineDash([]); };
  const drumOn = (x, y, k, beat = 1, lit = 0) => { if (lit > 0.02) glow(x, y - 16, 52, GOLD, 0.6 * lit); drum(x, y, k, 0); sound(x, y - 40 * k, beat, 62 * Math.min(1.2, k * 1.7)); };
  /** 一条河、两岸、中间一面鼓。items：[东西, x, y, k, 亮]；sp 虚空亮多少（null 不画） */
  const valley = ({ items = [], sp = null, beat = 1, la = 1, ra = 1, sub = 0, plain = 0, sa = 1 } = {}) => {
    sky(1); hills(118); flood('#14305c', 118); waves(124, 286); veil(la, () => land(LB, -1, '#303a62', '#1e2646', PALE)); veil(ra, () => land(RB, 1, '#5a4030', '#352418', OCHRE));
    veil(la, () => { for (let n = 0; n < 22; n++) { const x = lerp(-380, 74, RND[n + 21]), y = 128 + RND[n + 90] * 150; if (n % 3) seg(x, y, x + 12 + RND[n] * 16, y + 1.6, PALE, 0.3, 1); else boulder(Math.min(x, 6), y, 0.26 + RND[n] * 0.2, '#46507a'); } });
    veil(ra, () => { for (let n = 0; n < 24; n++) { const x = lerp(330, 780, RND[n + 31]), y = 128 + RND[n + 120] * 150; if (n % 3 || x < 390) seg(x, y, x + 7, y - 2 + RND[n] * 4, OCHRE, 0.4, 1); else shards(x, y, 0.5); } if (!plain) { shards(304 + 44, 268, 0.62); at(392, 146, 0, () => { g.scale(0.34, 0.34); for (const [d, w] of [['M0 0 C3 -30 -3 -50 2 -76', 8], ['M0 -40 C-12 -56 -24 -62 -34 -84', 5], ['M1 -52 C14 -66 24 -72 34 -98', 5], ['M2 -74 C-4 -90 -8 -100 -12 -116', 4]]) { sh(d); ink('156,124,104', 1, w); } }); } });
    if (sp != null) veil(sa, () => space(58, 58, 44, 30, sp));
    for (const it of items) thing(...it);
    rock(); drumOn(192, 206, 0.52, beat, sub);
  };
  const L1 = [158, 205, 101, 203], R1 = [242, 205, 299, 203]; // 从石头到左岸、右岸
  const walk = (pts, k, c = ASK, r = 5.4) => { const m = pts.length - 1, u = cl(k) * m, i = Math.min(m - 1, Math.floor(u)), [a, b] = [pts[i], pts[i + 1]], f = u - i; who(lerp(a[0], b[0], f), lerp(a[1], b[1], f) - Math.abs(Math.sin(u * 7)) * 2.4 * (k > 0 && k < 1 ? 1 : 0), 1, r, c); };
  const toR = [[230, 198], [262, 194], [306, 200], [322, 226]], toL = [[170, 200], [138, 194], [94, 200], [80, 226]];

  /** 近看：左（右）边一块石头放鼓，河中间一块石头放例子，对面是岸。dir 1 往右岸，-1 往左岸。坐标都照往右写 */
  const F = (dir) => (u) => (dir > 0 ? u : 400 - u);
  const ford = (dir, body) => { const X = F(dir); sky(1); hills(126); flood('#14305c', 126); waves(134, 290);
    const P = [[330, 126], [322, 150], [312, 178], [318, 210], [308, 240], [300, 300]].map(([x, y]) => [X(x), y]); land(P, dir, dir > 0 ? '#5a4030' : '#303a62', dir > 0 ? '#352418' : '#1e2646', dir > 0 ? OCHRE : PALE);
    if (dir > 0) { shards(352, 160, 0.6); shards(374, 246, 0.6); } else { boulder(34, 162, 0.5, '#46507a'); boulder(10, 250, 0.4, '#46507a'); for (let n = 0; n < 6; n++) seg(-60 + n * 24, 176 + (n % 3) * 26, -44 + n * 24, 177 + (n % 3) * 26, PALE, 0.35, 1); }
    rock(X(46), 212, 48); body(X); drumOn(X(34), 210, 0.62, 0.9); };
  const NEAR = (X, k, o) => planks(X(96), 212, X(170), 212, k, { d: 13, ...o }), FAR = (X, k, o) => planks(X(236), 212, X(306), 210, k, { d: 13, ...o });
  const stone = (x, w = 33) => rock(x, 212, w);

  /** 侧看：两边山崖，中间两座石墩。far 对岸虚了多少，pier 第一座石墩虚了多少 */
  const pier = (x, a = 0, y = 206) => { const f = () => { for (let n = 0; n < 5; n++) { const w = 15 + n * 2.6, Y = y + n * 19; sh(`M${x - w} ${Y + 2} C${x - w} ${Y - 1} ${x + w} ${Y - 2} ${x + w} ${Y + 1} L${x + w + 2} ${Y + 17} C${x + w} ${Y + 20} ${x - w} ${Y + 20} ${x - w - 2} ${Y + 17} Z`); fill(n % 2 ? '#4a4450' : '#565060'); ink(PALE, 0.75, 1); } }; a ? faint(a, f) : f(); };
  const cliff = (e, c = '#3a3a52') => { const X = (u) => (e < 0 ? u : 400 - u); g.beginPath(); g.moveTo(X(-460), 206); g.lineTo(X(74), 206); g.quadraticCurveTo(X(84), 214, X(76), 236); g.quadraticCurveTo(X(66), 262, X(74), 330); g.lineTo(X(-460), 400); g.closePath(); fill(c); ink(e < 0 ? PALE : OCHRE, 0.9, 1.3); if (M.dot) return; for (let n = 0; n < 12; n++) seg(X(62 - n * 34), 216 + (n % 3) * 9, X(48 - n * 34), 240 + (n % 4) * 9, PALE, 0.25, 1); };
  const mist = (y, a, seed = 0) => { if (a <= 0.02) return; for (let n = 0; n < 34; n++) glow(L + ((RND[n + seed] * (R - L) + T.now * 5) % (R - L)), y + (RND[n + seed + 40] - 0.5) * 34, 50 + RND[n + seed + 80] * 34, '176,192,228', 0.17 * a); };
  const beam = (x0, x1, k = 1, { a = 1, dash = 0, drop = 0, y = 200 } = {}) => { if (k <= 0.02) return; const f = () => at((x0 + x1) / 2, y - 60 * (1 - k) * (1 - drop) + drop * 74, drop * 0.7 + (1 - k) * 0.05, () => { const w = (x1 - x0) / 2; path([[-w, -4], [w, -4], [w, 6], [-w, 6]]); g.closePath(); fill('#7a5632'); ink(GOLD, 1, 1.2); for (let n = 0; n < 11; n++) { const u = lerp(-w + 3, w - 3, n / 10); path([[u - w * 0.085, -8], [u + w * 0.085, -8], [u + w * 0.085, -4], [u - w * 0.085, -4]]); g.closePath(); fill(n % 2 ? '#9a7044' : '#8a6238'); ink(GOLD, 0.8, 0.7); } }); veil(cl(k * 3) * a * (1 - drop * 0.55), () => (dash ? faint(dash, f, 0.95) : f())); };
  const gorge = ({ far = 0, p1 = 0, m = 0.7, c2 = '#4a382e' } = {}) => { sky(1); hills(172); flood('#0e1830', 171); mist(262, m); pier(158, p1); pier(242); cliff(-1); if (far) faint(far, () => cliff(1, c2)); else cliff(1, c2); };
  const GX = [[70, 146], [150, 250], [250, 330]]; // 三段桥

  /** 篱笆：路从底下往上通到会坏的那一边，中间一道门口，两根横木。up、low 各有多少（1 在，0 空着） */
  const hedge = (x0, x1, y) => { for (let x = x0, n = 0; x < x1; x += 11, n++) { if (!M.dot) { g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + 2, y - 20, x + (n % 2 ? 4 : -3), y - 42 - RND[n + 60] * 9); ink('140,104,68', 1, 3.6); for (const q of [0.4, 0.8]) seg(x, y - 42 * q, x + (n % 2 ? 7 : -7), y - 42 * q - 7, '140,104,68', 0.9, 1.5); } } for (const v of [-13, -30]) { g.beginPath(); for (let x = x0 - 6; x <= x1; x += 11) g.lineTo(x, y + v + Math.sin(x * 0.4) * 2); ink(OCHRE, 0.95, 2.2); } };
  const rail = (x, y, w, a, rot = 0) => { if (a > 0.02) veil(a, () => at(x, y, rot, () => { path([[-w, -4.4], [w, -5.4], [w, 4], [-w, 5]]); g.closePath(); fill('#a87c48'); ink(GOLD, 1, 1.4); for (const v of [-1.4, 1.6]) seg(-w + 6, v, w - 8, v - 0.6, '84,56,32', 0.8, 0.8); })); if (a < 0.98) { g.setLineDash([4, 5]); at(x, y, rot, () => { path([[-w, -4.4], [w, -5.4], [w, 4], [-w, 5]]); g.closePath(); ink('255,214,140', 0.95 * (1 - a), 1.6); }); g.setLineDash([]); } };
  const post = (x, y, h = 66) => { path([[x - 5, y + 4], [x - 4, y - h], [x + 4, y - h - 2], [x + 6, y + 4]]); g.closePath(); fill('#7a5632'); ink(GOLD, 1, 1.3); };
  const FY = 206, gate = (up, low, { x = 200, tie = 1 } = {}) => { post(x - 48, FY); post(x + 48, FY); rail(x, FY - 50, 50, up); rail(x, FY - 20, 50, low); if (tie) for (const e of [-1, 1]) for (const [v, q] of [[-50, up], [-20, low]]) if (q > 0.5) for (const d of [-2.4, 0, 2.4]) seg(x + e * 48 - 6, FY + v + d - 3, x + e * 48 + 6, FY + v + d + 3, BODHI, 1, 1.4); };
  const fence = (body, front) => { sky(1); hills(132); flood('#4a3428', 132); for (let n = 0; n < 40; n++) { const x = lerp(L, R, RND[n + 13]), y = 140 + RND[n + 140] * 130; seg(x, y, x + 8, y - 1, OCHRE, 0.35, 1); } for (const [x, y, k] of [[150, 158, 0.6], [262, 152, 0.55], [316, 164, 0.6], [72, 160, 0.6], [-60, 164, 0.7], [470, 160, 0.7]]) shards(x, y, k); g.beginPath(); g.moveTo(178, 132); g.quadraticCurveTo(166, 190, 118, 420); g.lineTo(288, 420); g.quadraticCurveTo(238, 190, 222, 132); g.closePath(); fill('#7a5c44'); ink(OCHRE, 0.8, 1.1); body?.(); hedge(L, 146, FY); hedge(258, R, FY); front(); };

  // ── 其他零件 ──
  const crowd = (n, y, a = 1, f = (x) => x) => { for (let k = 0; k < n; k++) { const x = 200 + (k % 2 ? 1 : -1) * (20 + (k >> 1) * 19 + RND[k + 7] * 10); light(f(x, k), y + RND[k + 50] * 22, 2.9 + RND[k] * 0.9, LAMP, a * (0.65 + 0.3 * RND[k + 20])); } };
  const field = (y, c = '#1f2e36') => { sky(1); hills(y); flood(c, y); seg(L, y, R, y, PALE, 0.5, 1); for (let n = 0; n < 80; n++) { const v = RND[n + 300], X = lerp(L, R, RND[n]), Y = y + 5 + v * v * 110, q = 3 + v * 6; for (const d of [-2, 0, 3]) seg(X + d * 0.4, Y, X + d, Y - q, JADE, 0.3, 0.8); } };
  const mat = (x, y, w) => M.mat(x, y, w);
  const seat = (x, y, c, a = 1) => { if (a <= 0.02) return; veil(a, () => mat(x, y + 8, 15)); light(x, y - 2, 5.6 * (1 + 0.05 * Math.sin(T.now * 1.9 + x)), c, a); };
  const flow = (x0, y0, x1, y1, c, a = 1, n = 12, bow = 14, r = 1.9) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * 0.24 + k / n) % 1; ell(lerp(x0, x1, v), lerp(y0, y1, v) - Math.sin(v * Math.PI) * bow + Math.sin(k * 2.7) * 3, r, r); K.fill(`rgba(${c},${a * Math.min(1, v * 6, (1 - v) * 6)})`); } };
  /** 小水塘里一朵荷花 */
  const flower = (x, y, k, open = 1) => { path([[-34, 1], [-22, -7], [4, -9], [30, -6], [40, 1], [26, 8], [-4, 10], [-26, 7]].map(([u, v]) => [x + u * k, y + v * k])); g.closePath(); fill('#2a5c94'); ink(LAMP, 0.8, 1); M.waterlily(x, y, 52 * k, 1.15 * k * open); };
  /** 绳床：四条木腿、木框、编的绳。k 拼到哪 */
  const cot = (x, y, k, u) => at(x, y, 0, () => { g.scale(k, k); const p = (n, dx, dy, f) => { const q = cl(u * 7 - n); veil(q, () => at(dx * (1 - q), dy * (1 - q), (1 - q) * 0.8, f)); }; const leg = (a, b) => () => { path([[a - 4, b - 24], [a + 4, b - 24], [a + 3, b], [a - 3, b]]); g.closePath(); fill('#7a5632'); ink(GOLD, 1, 1.2); ell(a, b - 14, 5.4, 2.6); fill('#9a7044'); ink(GOLD, 0.9, 0.9); };
    p(0, -30, -40, leg(-52, -16)); p(1, 40, -50, leg(66, -16)); p(4, 0, -50, () => { path([[-66, -22], [54, -22], [68, -40], [-52, -40]]); g.closePath(); fill('#5a4c34'); for (let n = -6; n <= 18; n++) for (const e of [-1, 1]) { const c = n / 12, w = 0.42 * e, a = cl(c), b = cl(c + w); if (a === b) continue; const v0 = (a - c) / w, v1 = (b - c) / w, P = (u, v) => [lerp(-66, 54, u) + 14 * v, -22 - 18 * v]; seg(...P(a, v0), ...P(b, v1), '222,196,140', 0.85, 1.5); } });
    p(2, -50, 20, leg(-66, 2)); p(3, 60, 30, leg(54, 2)); for (const [n, a, b, c, d, q, r] of [[5, -52, -40, 68, -40, 0, -40], [5, -66, -22, -52, -40, -40, 0], [6, 54, -22, 68, -40, 40, 0], [6, -66, -22, 54, -22, 0, 40]]) p(n, q, r, () => { seg(a, b, c, d, '122,86,50', 1, 6); seg(a, b - 2, c, d - 2, GOLD, 0.95, 1.1); }); });
  /** 拼成的光：许多小光聚在一处 */
  const pieces = (x, y, r, u, c = [LAMP, PINK, JADE, OCHRE, '190,170,230']) => { for (let n = 0; n < 17; n++) { const t = n * 2.4 + T.now * 0.1, d = Math.sqrt((n + 0.4) / 17) * r * u; light(x + Math.cos(t) * d, y + Math.sin(t) * d * 0.9, 2.5, c[n % c.length], 0.95); } };
  const ghost = (x, y, r, a) => { if (a <= 0.02) return; g.setLineDash([3, 4]); ring(x, y, r, '255,226,170', a, 1.6); g.setLineDash([]); };

  return stage({
    // 树下当众辩论：橙光讲，青光从暗到亮，听的人围在前面
    debate: (t) => { field(166); tree(200, 214, 1.12, {}); const k = t(0.15, 0.85); glow(112, 196, 40 + 40 * k, ASK, 0.15 + 0.4 * k); flow(276, 200, 124, 200, ANS, t(0.05, 0.2), 14, 34, 2.3); seat(288, 206, ANS); veil(lerp(0.45, 1, k), () => seat(112, 206, ASK)); crowd(22, 244); },
    // 一个人自己看、自己推想：眼前一朵花，远处一缕烟
    alone: (t) => { field(156); const a = t(0.05, 0.4), b = t(0.45, 0.9); crag(330, 158, 150, 74, '#2a2c48'); smoke(336, 86, 78, 2.6); flower(96, 246, 1.05, lerp(0.6, 1, a)); flow(112, 176, 192, 208, PINK, a, 9, 10, 2.2); flow(326, 72, 208, 200, PALE, b, 12, -8, 2.2); glow(200, 214, 34 + 40 * (a + b) / 2, LAMP, 0.2 + 0.3 * b); mat(200, 226, 20); who(200, 212, 1, 5.4 + 1.8 * b); },
    // 真的灯，和水里那盏像灯的倒影：石子落下，倒影就碎了
    alike: (t) => { sky(1); hills(140); flood('#12264a', 140); bank([[L, 172], [60, 166], [150, 172], [230, 176], [320, 168], [R, 172]], '#2a2c36'); g.save(); path([[L, 186], [R, 186], [R, 420], [L, 420]]); g.closePath(); g.clip(); flood('#10233f', 186); const k = t(0.4, 0.85); for (let n = 0; n < 15; n++) { const y = 188 + n * 5.6, dx = Math.sin(n * 1.9 + T.now * 1.6) * (1 + 24 * k); g.save(); path([[L, y], [R, y], [R, y + 5.8 - k * 1.6], [L, y + 5.8 - k * 1.6]]); g.closePath(); g.clip(); veil(0.75 - 0.25 * k, () => at(200 + dx, 190, 0, () => { g.scale(1, -1); M.stand(0, 0, 16, 1, 2.7); })); g.restore(); } g.restore(); for (let n = 0; n < 5; n++) { const v = k * (1 - n * 0.16); if (v > 0.02) { ell(210, 236, 130 * v, 22 * v); ink(LAMP, 0.5 * (1 - v * 0.6), 1.1); } } seg(L, 186, R, 186, PALE, 0.7, 1.2); M.stand(200, 188, 16, 1, 2.7); who(lerp(112, 126, t(0.5, 0.9)), 176, 1, 5.2, ASK); },
    // 三段桥一段一段搭上，对岸的雾散了，看得见那边是什么
    three: (t) => { const k = t(0.62, 0.96); gorge({ m: 0.8 }); tree(356, 206, 0.8, { fruit: 0.5 }); pot(334, 206, 26); veil(1 - k, () => { for (let n = 0; n < 16; n++) glow(300 + RND[n] * 170, 120 + RND[n + 30] * 90, 56, '132,148,190', 0.55); }); GX.forEach(([a, b], n) => beam(a, b, t(0.05 + n * 0.17, 0.24 + n * 0.17))); seat(26, 194, ANS); walk([[58, 186], [150, 184], [250, 184], [316, 194]], t(0.56, 0.98)); },
    // 主张：鼓敲响，声音散开，又没了。两边的人都认得这面鼓
    claim: (t) => { field(150); const k = t(0.1, 0.22) * (1 - 0.96 * t(0.55, 1)); flow(70, 196, 158, 196, ASK, 0.8, 8, 12); flow(330, 196, 242, 196, ANS, 0.8, 8, 12); drum(200, 226, 1.15); sound(200, 178, k * 1.3, lerp(60, 128, t(0.2, 0.8)), BODHI, 46); stick(236, 178, t(0.02, 0.1) * (1 - t(0.2, 0.4)), 0.9); seat(52, 212, ASK); seat(348, 212, ANS); },
    // 两岸：左边一直在的，右边会坏的；声音在河中间，还没有桥
    banks: (t) => { const a = t(0.05, 0.4), b = t(0.4, 0.75); valley({ la: lerp(0.3, 1, a), ra: lerp(0.3, 1, b), sp: 0, sa: a }); veil(b, () => { pot(344, 214, 40); }); shards(336, 236, 0.9, b); const w = Math.sin(t(0, 1) * Math.PI * 3) * 20; who(222 + w * 0.3, 200, 1, 5.4, ASK); },
    // 第一关：声音真的是「造出来的」——像罐子一样，动了手才有
    mark1: (t) => { field(140, '#2c2630'); const k = t(0.12, 0.7), h = t(0.4, 0.5) * (1 - t(0.62, 0.8)); glow(296, 180, 70, GOLD, 0.5 * t(0.45, 0.7)); wheel(104, 228, 1.25, 4, k); motes(104, 190, 40, 40, 0.5); drum(290, 230, 1.12); veil(t(0.46, 0.55), () => sound(290, 184, 1.2, 96, BODHI, 44)); stick(322, 184, h, 0.95); seat(200, 246, ANS); },
    // 第二关：右岸的东西一样样亮起来，都是造出来的，也都会坏
    mark2: (t) => near(lerp(1, 1.32, t(0, 0.4)), lerp(200, 262, t(0, 0.4)), lerp(150, 176, t(0, 0.4)), () => { valley({ sub: 1, items: [['cloth', 352, 160, 0.72, t(0.62, 0.8)], ['pot', 330, 216, 0.95, t(0.22, 0.42)], ['lamp', 374, 200, 0.8, t(0.42, 0.62)]] }); who(224, 201, 1, 5, ASK); }),
    // 第三关：左岸只有空空的星空，照过去，没有一样亮起来
    mark3: (t) => near(lerp(1, 1.3, t(0, 0.35)), lerp(200, 140, t(0, 0.35)), lerp(150, 128, t(0, 0.35)), () => { valley({ sub: 1, sp: 0 }); const x = lerp(170, 52, t(0.3, 0.8)), y = lerp(190, 134, t(0.3, 0.8)) + Math.sin(t(0.3, 0.8) * 9) * 8; flow(222, 196, x + 8, y, ASK, t(0.3, 0.45), 14, 18, 1.8); glow(x, y, 56, ASK, 0.35); who(222, 200, 1, 5, ASK); light(x, y, 3.2, ASK, 0.9); }),
    // 三关都过：桥搭满，青光走到会坏的那一岸
    good: (t) => { valley({ sub: 1, sp: 0, items: [['pot', 346, 176, 0.9, 1], ['lamp', 372, 214, 0.8, 1]] }); planks(...R1, t(0.05, 0.45)); seat(338, 246, ANS); walk(toR.slice(0, 3).concat([[318, 214]]), t(0.45, 0.95)); },
    // 正面的例子：做出来 → 摆着 → 碎了
    broken: (t) => { field(140, '#33282a'); const m = t(0.02, 0.35), h = t(0.35, 0.55), f = t(0.62, 0.74); wheel(78, 222, 1.15, 4, m < 1 ? m : -1); if (m >= 1 || h > 0) { const x = lerp(78, 218, h), y = lerp(212, 218, h) - Math.sin(Math.PI * h) * 26; if (f < 0.5) { if (h >= 1) { ell(218, 221, 34, 8); fill('#4a4650'); ink(PALE, 0.8, 1.1); } at(x + f * 60, y + f * 20, f * 2, () => pot(0, 0, 52)); } } if (h >= 1) { ell(218, 221, 34, 8); veil(f, () => { fill('#4a4650'); ink(PALE, 0.8, 1.1); }); } if (f > 0.5) veil(f, () => faint(1, () => pot(218, 218, 52), 0.75)); shards(306, 238, 1.35, t(0.68, 0.76)); for (let n = 0; n < 12; n++) { const v = cl((t(0.68, 0.95)) * 1.4 - 0.1); if (v > 0 && v < 1) { ell(306 + Math.cos(n * 2.4) * 46 * v, 234 - Math.abs(Math.sin(n * 1.7)) * 30 * Math.sin(Math.PI * v), 2, 1.6); K.fill(`rgba(${OCHRE},${1 - v})`); } } },
    // 反面的例子：树开了又谢，月亮升了又落，空着的天一点没变
    space: (t) => { sky(0.5); const k = t(0.05, 0.95); moon(lerp(24, 376, k), 168 - Math.sin(Math.PI * k) * 70, 1); space(200, 92, 104, 56, 0.2); hills(196); flood('#1f2e36', 196); for (const [x, q] of [[70, 0.95], [332, 0.9]]) { const dead = t(0.5, 0.9); veil(1 - dead, () => tree(x, 238, q, { bloom: 0.75 * (1 - dead), c: OCHRE })); veil(dead, () => at(x, 238, 0, () => { g.scale(q, q); for (const [d, w] of [['M0 0 C3 -30 -3 -50 2 -76', 7], ['M0 -40 C-12 -56 -24 -62 -34 -84', 4], ['M1 -52 C14 -66 24 -72 34 -98', 4], ['M2 -74 C-4 -90 -8 -100 -12 -116', 3], ['M2 -74 C8 -88 12 -98 14 -122', 3]]) { sh(d); ink('150,124,108', 1, w); } })); for (let n = 0; n < 16; n++) { const v = cl(dead * 1.6 - RND[n] * 0.6); if (v > 0) blossom(x + (RND[n + 8] - 0.5) * 90 * q, lerp(238 - 110 * q, 240 + RND[n + 40] * 14, v), 4.4, n + v * 4, OCHRE, 0.9); } } mat(200, 246, 20); who(200, 232, 1, 5.4, ASK); },
    // 瓶子拿走了，席子空着：没有多出一样东西来
    gone: (t) => { field(150, '#2a2a38'); const k = t(0.2, 0.85); path([[116, 206], [272, 206], [292, 240], [96, 240]]); g.closePath(); fill('#6a5a38'); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 18; n++) seg(116 + n * 8.6, 206, 96 + n * 10.9, 240, GOLD, 0.3, 0.8); if (k < 0.35) { ell(194, 228, 26, 6); K.fill('rgba(20,16,20,0.5)'); } pot(lerp(194, 346, k), lerp(228, 218, k) - Math.sin(Math.PI * k) * 34, 56); who(lerp(60, 68, k), 222, 1, 5.4, ASK); },
    // 完整的证明：三段桥，每一段下面是它靠的东西；青光一路走到会坏的那一岸
    whole: (t) => { gorge({ m: 0.5 }); space(242, 66, 50, 28, 0); drum(38, 206, 0.6); sound(38, 180, 0.9, 50); GX.forEach(([a, b], n) => beam(a, b, t(0.03 + n * 0.15, 0.18 + n * 0.15))); glow(158, 184, 44, GOLD, 0.5 * t(0.2, 0.3)); wheel(158, 188, 0.5, 4, 0.8); lean(242, 104, 242, 172, t(0.35, 0.5), 9, 0); pot(242, 192, 28); shards(352, 204, 0.9); at(380, 206, 0, () => { g.scale(0.6, 0.6); sh('M0 0 C3 -30 -3 -50 2 -76'); ink('156,124,104', 1, 7); sh('M0 -40 C-12 -56 -24 -62 -34 -84'); ink('156,124,104', 1, 4); sh('M1 -52 C14 -66 24 -72 34 -98'); ink('156,124,104', 1, 4); }); seat(368, 236, ANS); walk([[70, 186], [150, 182], [250, 182], [326, 192]], t(0.5, 0.96)); },
    // 立论的人拉起一块布说「听不到」，鼓声照样穿过去，人人都亮了
    heard: (t) => { field(150); drum(96, 224, 1.05); stick(126, 180, tap(), 0.85); const k = t(0.1, 0.5); seg(188, 124, 256, 124, OCHRE, 1, 3); for (const x of [190, 254]) seg(x, 124, x, 226, OCHRE, 1, 3); cloth(222, 125, 62 * k + 2, 92); for (let n = 0; n < 60; n++) { const v = (T.now * 0.22 + n / 60) % 1, x = 128 + v * 230, y = 184 + (RND[n + 5] - 0.5) * (30 + v * 90); ell(x, y, 2.1, 2.1); K.fill(`rgba(${BODHI},${Math.min(1, v * 8, (1 - v) * 5)})`); } for (let n = 0; n < 9; n++) { const x = 288 + (n % 5) * 25 + RND[n] * 9, y = 190 + (n >> 1) * 11 + RND[n + 9] * 8; light(x, y, 4 + 1.4 * tap() * k, n === 3 ? ASK : LAMP, 1); } seat(222, 250, ANS); },
    // 他把瓶子放到「一直在」的那一岸，瓶子自己裂了，碎了
    crack: (t) => near(1.35, 112, 178, () => { valley({ sp: 0 }); const m = t(0.02, 0.3), c = t(0.4, 0.6), f = t(0.66, 0.78), x = lerp(150, 62, m), y = lerp(226, 214, m) - Math.sin(Math.PI * m) * 16; ell(62, 217, 30, 7); fill('#4a4650'); ink(PALE, 0.8, 1.1); veil(1 - f, () => { pot(x, y, 54); if (c > 0.02) { path([[-6, -50], [2, -40], [-5, -30], [6, -20], [-2, -8]].slice(0, 1 + Math.ceil(c * 4)).map(([u, v]) => [x + u, y + v])); ink('30,18,14', 1, 2.2); path([[2, -40], [12, -34], [17, -26]].slice(0, 1 + Math.ceil(c * 2)).map(([u, v]) => [x + u, y + v])); ink('30,18,14', 1, 1.8); } }); shards(62, 216, 1.1, f); seat(30, 246, ANS); who(224, 201, 1, 5, ASK); }),
    // 自己学派的贝叶经：金点从经上连着他，他往左岸走，被拉回来
    leaves: (t) => { field(156, '#2a2a3a'); const k = t(0, 0.24) * (1 - t(0.34, 0.9)); for (let n = 5; n >= 0; n--) at(276 + n * 2, 226 - n * 8, -0.03 + n * 0.012, () => { path([[-78, -8], [74, -9], [80, 0], [74, 8], [-78, 9], [-83, 0]]); g.closePath(); fill(n ? '#a88c54' : '#c4a868'); ink('255,232,180', 1, 1); }); at(286, 186, 0.03, () => { path([[-78, -10], [74, -11], [80, 0], [74, 10], [-78, 11], [-83, 0]]); g.closePath(); fill('#ccb070'); ink('255,240,200', 1, 1.2); for (const v of [-5, 0, 5]) { g.beginPath(); for (let u = -66; u <= 64; u += 4) if (Math.abs(u + 26) > 6 && Math.abs(u - 28) > 6) g.lineTo(u, v + Math.sin(u * 1.3 + v) * 1.2); else g.moveTo(u + 4, v); ink('84,54,30', 0.9, 1); } for (const u of [-26, 28]) { ell(u, 0, 2.2, 2.2); fill('#3a2418'); } }); for (const u of [-26, 28]) seg(286 + u, 186, 280 + u, 226, '196,90,70', 1, 1.6); const x = lerp(170, 62, k); lean(204, 190, x + 6, 212, 1, 20, 18); M.feet(166, 72, 236, 0.9, 15); seat(x, 214, ANS); boulder(18, 226, 0.6, '#46507a'); },
    // 海螺供在石台上，人人看着；他一开口，大家都转身走开
    shell: (t) => { field(150, '#2a2a38'); const k = t(0.35, 0.95); glow(200, 176, 80, BODHI, 0.4); path([[146, 224], [154, 196], [246, 196], [254, 224]]); g.closePath(); fill('#565060'); ink(PALE, 0.95, 1.2); conch(200, 180, 0.95); for (const [x, r] of [[160, -0.4], [240, 0.5]]) at(x, 194, r, () => { g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(-18, 2, -14, -14, 0, -14); g.bezierCurveTo(14, -14, 18, 2, 0, 6); fill('#cfc4b4'); ink(GOLD, 1, 1); for (let n = -2; n <= 2; n++) seg(0, 5, n * 5.4, -10 + Math.abs(n) * 2, '120,100,90', 0.8, 0.9); }); seat(200, 246, ANS); for (let n = 0; n < 20; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (62 + (n >> 1) * 11 + k * (70 + n * 5)), y = 204 + RND[n + 12] * 44; light(x, y, 3.8, n === 4 ? ASK : LAMP, 1 - 0.45 * k); if (k > 0.1) dotted((q) => [x - e * q * 26 * k, y + 5], 4, LAMP, 0.35, 1); } },
    // 他是从一点粉色的光那里来的；话一出口，来路断了，他自己也暗下去
    mother: (t) => { field(158, '#2a2838'); const k = t(0.35, 0.85); for (let n = 0; n < 24; n++) { const u = n / 23, d = u > 0.42 ? k : 0, y = 206 - Math.sin(u * Math.PI) * 34; ell(lerp(112, 276, u), y + d * (240 - y) * RND[n + 3] * 0.9, 2.4, 2.4); K.fill(`rgba(${u > 0.42 ? OCHRE : GOLD},${lerp(1, 0.25, d)})`); } glow(100, 204, 60, PINK, 0.4); mat(100, 220, 24); light(100, 204, 7.4, PINK, 1); mat(290, 224, 18); veil(1 - 0.75 * k, () => light(290, 210, 5.6, ANS, 1)); ghost(290, 210, 11, k); who(200, 250, 1, 5, ASK); },
    // 对岸只有立论的人看得见：对青光来说，那边没有岸
    nofar: (t) => { const k = t(0.35, 0.75); gorge({ far: k, m: 0.6 }); drum(36, 206, 0.56); sound(36, 182, 0.8, 44); GX.forEach(([a, b], n) => { if (n < 2) beam(a, b, 1); else beam(a, b, 1, { drop: t(0.6, 0.98) }); }); if (k < 1) shards(354, 206, 0.9, 1 - k); veil(1 - 0.35 * k, () => seat(352, 180, ANS)); walk([[70, 186], [150, 182], [234, 182]], t(0.05, 0.5)); },
    // 桥墩上那样东西（「自我」）是虚的，桥一头搁在空处
    nothing: (t) => { const k = t(0.2, 0.6); gorge({ p1: k, m: 0.6 }); shards(354, 206, 0.9); beam(...GX[2], 1); beam(152, 250, 1, { drop: t(0.6, 0.98) * 0.9 }); lack(84, 200, 146, 200, k, 5); veil(1 - k, () => light(158, 170, 9, GOLD, 1)); ghost(158, 170, 19, k); seat(270, 176, ANS); who(56, 188, 1, 5.6, ASK); if (k > 0.3) flow(66, 186, 144, 174, ASK, 0.7 * k, 8, 6); },
    // 平地上搭桥：青光早就坐在鼓旁边听着了
    already: (t) => { field(148); drum(290, 216, 1); stick(320, 172, tap(), 0.8); sound(290, 172, 1.1, 74, BODHI, 40); flow(262, 180, 238, 206, BODHI, 1, 6, 4); planks(40, 236, 200, 236, t(0.05, 0.9), { d: 13, w: 13 }); seat(lerp(56, 176, t(0.05, 0.9)), 214, ANS); seat(230, 212, ASK); },
    // 拿灯照鼓：声音照不出来。桥从石头这一头就塌了
    unseen: (t) => near(1.22, 218, 170, () => { valley({ items: [['pot', 346, 178, 0.9, 1]], beat: 1.2 }); const k = t(0.5, 0.95); planks(299, 203, 242, 205, t(0.02, 0.35), { gone: (i, n) => (i >= n - 4 ? cl(k * 1.5 - (n - 1 - i) * 0.12) : 0) }); lack(242, 205, 276, 204, k); M.lamp(84, 214, 1.2, 1); flow(98, 196, 172, 184, GOLD, 0.9, 9, 8, 1.8); who(230, 201, 1, 5, ASK); seat(322, 232, ANS); }),
    // 左：灯一亮，罐子原来就在暗处；右：罐子刚刚才做出来。两人抬着一块板，青光那一半是虚的
    shown: (t) => { field(140, '#2a2630'); const k = t(0.12, 0.45); path([[44, 206], [40, 122], [60, 100], [136, 98], [158, 120], [156, 206]]); g.closePath(); fill('#14121e'); ink(OCHRE, 1, 1.6); veil(lerp(0.14, 1, k), () => { pot(112, 204, 58); }); M.lamp(68, 204, 1.1, k); glow(84, 180, 70, GOLD, 0.35 * k); wheel(298, 206, 1.05, 4, t(0.1, 0.7)); planks(330, 244, 204, 244, 1, { d: 10 }); planks(196, 244, 76, 244, 1, { d: 10, dash: t(0.5, 0.85) }); seat(44, 236, ASK); seat(360, 236, ANS); },
    // 山边一团白：是热气，还是烟？虚线的火，看不真
    doubt: (t) => { field(168, '#22303a'); crag(200, 172, 210, 66, '#2c3050'); for (let n = 0; n < 46; n++) { const v = (T.now * 0.05 + n / 46) % 1 * lerp(0.35, 1, t(0, 0.8)), x = 200 + (RND[n + 6] - 0.5) * (50 + v * 90) + Math.sin(v * 5 + n) * 8; glow(x, 150 - v * 96, 20 + v * 26, n % 2 ? '206,214,232' : '150,150,164', 0.36 * Math.sin(Math.PI * v) * t(0, 0.2) + 0.02); } const f = 0.5 + 0.5 * Math.sin(T.now * 1.4); M.unlit(146, 172, 58, 0.55 + 0.45 * f); g.setLineDash([3, 4]); for (const [X, Y, q] of [[236, 156, 9], [262, 164, 11], [250, 138, 7]]) { g.beginPath(); g.moveTo(X, Y - q * 2); g.quadraticCurveTo(X - q * 1.6, Y, X, Y + q); g.quadraticCurveTo(X + q * 1.6, Y, X, Y - q * 2); ink('170,206,244', 0.6 + 0.4 * (1 - f), 1.6); } g.setLineDash([]); const w = Math.sin(t(0.1, 1) * Math.PI * 3) * 26; who(200 + w, 214, 1, 5.6, ASK); seat(318, 226, ANS); M.feet(170, 236, 226, 0.5, 14); },
    // 他往「虚空」上搁木板，对方眼里那里什么也没有，板一块块掉下去
    nobase: (t) => { sky(1); hills(214); flood('#1f2a36', 214); const k = t(0.1, 0.45); veil(1 - k, () => space(204, 108, 78, 44, 0.8)); veil(k, () => faint(1, () => space(204, 108, 78, 44, 0), 1)); for (let n = 0; n < 4; n++) { const f = t(0.35 + n * 0.12, 0.7 + n * 0.1), x = 158 + n * 32; at(x, lerp(58, 224 + (n % 2) * 12, f * f), (n % 2 ? 1 : -1) * f * (0.5 + n * 0.3), () => { path([[-24, -5], [24, -6], [24, 4], [-24, 5]]); g.closePath(); fill('#8a6238'); ink(GOLD, 1, 1.2); seg(-18, 0, 18, -1, '70,46,28', 0.8, 0.8); }); } seat(340, 224, ANS); seat(54, 224, ASK); },
    // 两岸的东西都亮，两座桥都通：青光往左走走，往右走走，停在中间
    both: (t) => { valley({ sub: 1, sp: t(0.05, 0.2), items: [['pot', 342, 186, 1, t(0.15, 0.3)]] }); planks(...L1, t(0.08, 0.3)); planks(...R1, t(0.18, 0.4)); const k = t(0.36, 1); const u = k < 0.4 ? -Math.sin((k / 0.4) * Math.PI) : k < 0.85 ? Math.sin(((k - 0.4) / 0.45) * Math.PI) : 0; who(200 + u * 98, 218 - Math.abs(u) * 16, 1, 5.8, ASK); if (k > 0.05) for (const e of [-1, 1]) dotted((q) => [200 + e * lerp(20, 90, q), 212 - q * 8], 6, ASK, 0.5, 1.5); },
    // 只有鼓自己亮，两岸都暗，一块木板也搭不出去
    neither: (t) => { { const d = lerp(1, 0.55, t(0, 0.4)); valley({ sub: 1.3, sp: 0, sa: d, la: d, ra: d, beat: 1.3, items: [['pot', 342, 186, 1, 0]] }); } lack(...L1, t(0.3, 0.6)); lack(...R1, t(0.3, 0.6)); const w = Math.sin(t(0.1, 0.95) * Math.PI * 4); who(200 + w * 30, 216, 1, 5.8, ASK); flow(160, 200, 108, 196, ASK, t(0.3, 0.5) * 0.7, 6, 4); flow(240, 200, 292, 196, ASK, t(0.3, 0.5) * 0.7, 6, 4); },
    // 「不是用力弄出来的」一岸：闪电亮、虚空暗；对岸的瓶子全亮。左桥只搭了一半，右桥搭满
    flash: (t) => { valley({ sub: 1, plain: 1, sp: 0, items: [['bolt', 68, 206, 1.05, t(0.08, 0.2), 1], ['pot', 330, 164, 0.7, t(0.3, 0.42)], ['pot', 374, 184, 0.8, t(0.36, 0.48)], ['pot', 332, 218, 0.9, t(0.42, 0.54)]] }); planks(...L1, t(0.12, 0.35), { gone: (i, n) => (i % 2 ? 1 : 0) }); planks(...R1, t(0.5, 0.72)); const k = t(0.7, 1); who(200 + Math.sin(k * Math.PI * 2) * 30, 218, 1, 5.6, ASK); },
    // 倒过来：桥往瓶子那一岸搭满了，对岸的闪电一亮，又漏出去一条
    leak: (t) => { const b = t(0.5, 0.62); valley({ sub: 1, plain: 1, sp: 0, items: [['pot', 330, 164, 0.7, t(0.05, 0.15)], ['pot', 374, 184, 0.8, t(0.1, 0.2)], ['pot', 332, 218, 0.9, t(0.15, 0.25)], ['bolt', 68, 206, 1.15, b, 1]] }); planks(...R1, t(0.12, 0.38)); planks(150, 214, 104, 226, t(0.6, 0.8), { d: 6 }); lack(...L1, 0); const k = t(0.3, 0.5), m = t(0.66, 0.95); who(lerp(lerp(222, 290, k), 176, m), lerp(202 - Math.sin(k * 3) * 8, 216, m), 1, 5.6, ASK); if (b > 0.1) glow(68, 170, 90, LAMP, 0.35 * b * soft(2)); seat(306, 250, ANS); },
    // 没有形体的亮，有形体的暗：两岸各亮一样、各暗一样
    form: (t) => { valley({ sub: 1, sp: t(0.05, 0.22), items: [['grain', 60, 204, 1.05, 0], ['joy', 338, 162, 1.05, t(0.35, 0.5)], ['pot', 344, 222, 0.95, 0]] }); planks(...L1, t(0.2, 0.45), { gone: (i) => (i % 2 ? 1 : 0) }); planks(...R1, t(0.45, 0.7), { gone: (i) => (i % 2 ? 0 : 1) }); who(200 + Math.sin(t(0.5, 1) * Math.PI * 3) * 26, 218, 1, 5.6, ASK); },
    // 两个人各搭一座好桥：左边靠「声音性」（许多声音里共有的那一片光），右边靠瓶子
    tie: (t) => { valley({ sub: 1, sp: null, items: [['pot', 346, 170, 0.95, 1]] }); const c = t(0.05, 0.3); veil(c, () => { conch(34, 156, 0.62); drum(80, 172, 0.36); glow(60, 124, 70, BODHI, 0.5); for (const [x, y] of [[34, 144], [80, 150]]) flow(x, y, 58, 96, BODHI, 1, 7, 4, 1.8); for (let n = 0; n < 26; n++) { ell(58 + (RND[n] - 0.5) * 80, 88 + (RND[n + 40] - 0.5) * 24, 2, 2); K.fill(`rgba(${BODHI},${0.5 + 0.5 * RND[n + 9]})`); } }); planks(...L1, t(0.12, 0.45)); planks(...R1, t(0.12, 0.45)); seat(68, 226, ALT); seat(332, 226, ANS); flow(84, 216, 186, 214, ALT, t(0.45, 0.6), 10, 22); flow(316, 216, 214, 214, ANS, t(0.45, 0.6), 10, 22); who(200 + Math.sin(t(0.45, 1) * Math.PI * 4) * 12, 220, 1, 6, ASK); },
    // 他在左岸等着，桥从石头上搭出来，却整座转到了右岸
    swing: (t) => { valley({ sub: 1, sp: 0, items: [['pot', 344, 172, 0.95, 1], ['lamp', 372, 214, 0.8, 1]] }); const q = t(0.32, 0.66), a = Math.PI * (1 - q), k = t(0.04, 0.25), X = 200 + Math.cos(a) * 42, Y = 206 + Math.sin(a) * 20, X2 = 200 + Math.cos(a) * 100, Y2 = 204 + Math.sin(a) * 62; if (q > 0.03 && q < 0.97) planks(X, Y, X2, Y2, k, { d: 10 }); else planks(...(q < 0.5 ? L1 : R1), k); lack(...L1, t(0.5, 0.7)); seat(62, 214, ANS); if (q > 0.98) walk([[230, 200], [262, 194], [308, 202]], t(0.7, 0.98)); else who(200, 220, 1, 5.6, ASK); },
    // 绳床一件件拼起来，是给用它的人的
    bed: (t) => { field(150, '#2c2832'); cot(190, 232, 1.5, t(-0.25, 0.6)); const k = t(0.62, 0.96); who(lerp(372, 206, k), lerp(214, 172, k), 1, 7, LAMP); },
    // 用床的人散开来看，也是许多小部分拼成的；远处那个「自我」的金光跟着也散成了一粒粒
    user: (t) => { field(150, '#2c2832'); cot(150, 240, 1.15, 1); const a = t(0.08, 0.4), b = t(0.55, 0.92); glow(150, 178, 50, LAMP, 0.25); if (a < 0.5) light(150, 184, 7 * (1 - a), LAMP, 1 - a); if (a > 0.05) pieces(150, 176, 30, a); lean(184, 172, 280, 128, t(0.35, 0.5), 12, 20); glow(306, 118, 70, GOLD, 0.45); if (b < 0.5) light(306, 118, 11 * (1 - b), GOLD, 1 - b); if (b > 0.05) pieces(306, 118, 36, b, [GOLD, ANS, BODHI]); },
    // 「有」：罐子、转动的轮子、花，样样都带着它的金光；照他的理由推下去，那团金光自己成了虚的
    being: (t) => { field(156, '#2a2a38'); const k = t(0.12, 0.5), d = t(0.62, 0.92); for (const [x, y] of [[80, 196], [200, 200], [320, 180]]) { glow(x, y, 54, GOLD, 0.6 * (1 - k)); flow(x, y - 20, 200, 84, GOLD, Math.sin(Math.PI * cl(k)) + 0.35 * (1 - d) * (k > 0.9 ? 1 : 0), 9, 10, 2); } veil(1 - 0.4 * d, () => { pot(80, 232, 54); wheel(200, 232, 0.95, 3.4, 0.5); flower(320, 240, 0.95); }); veil(k * (1 - d), () => { glow(200, 78, 84, GOLD, 0.6); light(200, 78, 12, GOLD, 1); }); faint(1, () => { g.beginPath(); for (let n = 0; n <= 40; n++) { const q = (n / 40) * TAU, r = 22 + Math.sin(q * 3 + 1) * 3 + Math.sin(q * 5) * 2; g.lineTo(200 + Math.cos(q) * r * 1.2, 78 + Math.sin(q) * r); } g.closePath(); ink(GOLD, 1, 1.6); }, d); for (const [x, y] of [[80, 172], [200, 172], [320, 150]]) dotted((q) => [lerp(200, x, 0.22 + q * 0.78), lerp(78, y, 0.22 + q * 0.78)], 12, PALE, 0.55 * d, 1.1); },
    // 本来看过去：有。照同样的理由：没有
    idea: (t) => { field(156, '#2a2a38'); const d = t(0.42, 0.88); mat(262, 226, 52); glow(262, 194, 70, GOLD, 0.55 * (1 - d)); faint(d, () => pot(262, 226, 76), 1); flow(228, 190, 126, 200, d > 0.5 ? PALE : GOLD, 1 - 0.55 * d, 13, 14, 2.4); glow(110, 206, 56, ASK, 0.45 * (1 - d)); veil(1 - 0.35 * d, () => seat(110, 212, ASK)); },
    // 例子是极微：它在常住的一边（桥那一头搭上了），可是它有形体，靠鼓的这一头是空的
    atom: (t) => ford(-1, (X) => { stone(X(203)); FAR(X, t(0.05, 0.3)); const k = t(0.36, 0.72); NEAR(X, t(0.02, 0.2), { gone: (i) => cl(k * 1.6 - i * 0.09) }); lack(X(96), 212, X(170), 212, t(0.55, 0.8), 13); thing('grain', X(203), 210, 1.5, 0, 1); walk([[X(70), 206], [X(90), 206]], t(0.2, 0.4)); seat(X(350), 218, ANS); }),
    // 例子是念头：没有形体，这一头搭上了；它不是常住的，另一头是空的
    thought: (t) => ford(-1, (X) => { stone(X(203)); NEAR(X, t(0.05, 0.3)); const k = t(0.55, 0.85); FAR(X, t(0.1, 0.35), { gone: (i, n) => cl(k * 1.6 - (n - 1 - i) * 0.09) }); lack(X(236), 212, X(306), 210, t(0.7, 0.9), 13); thing('mind', X(203), 208, 1.35, 1, 1); walk([[X(74), 206], [X(120), 200], [X(186), 214]], t(0.3, 0.6)); seat(X(350), 218, ANS); }),
    // 瓶子：两头都搭不上；说虚空，对不承认的人，连石头都没有
    potspace: (t) => ford(-1, (X) => { const k = t(0.45, 0.7), a = t(0.04, 0.22), b = t(0.24, 0.42); if (k) { veil(1 - k, () => stone(X(203))); veil(k, () => noRock(X(203), 212, 33)); } else stone(X(203)); veil(1 - k, () => thing('pot', X(203), 208, 1.3, 0, 1)); if (k > 0.05) veil(k, () => faint(1, () => space(X(203), 152, 48, 28, 0), 1)); for (const [f, c, o] of [[NEAR, a, 0], [FAR, b, 1]]) f(X, 1, { gone: (i, n) => cl(c * 1.5 - i * 0.07) }); lack(X(96), 212, X(170), 212, a, 13); lack(X(236), 212, X(306), 210, b, 13); who(X(80), 206, 1, 5.6, ASK); seat(X(350), 218, ANS); }),
    // 两段桥都摆出来了，各搁各的，没有接上
    untied: (t) => ford(1, (X) => { stone(X(203)); const k = t(0.1, 0.55); at(0, 0, 0, () => { at(X(120), lerp(212, 238, k), lerp(0, 0.34, k), () => planks(-34, 0, 34, 0, 1, { d: 11 })); at(X(276), lerp(212, 186, k), lerp(0, 0.3, k), () => planks(-34, 0, 34, 0, 1, { d: 11 })); }); lack(X(152), 224, X(248), 200, t(0.5, 0.75), 6); thing('pot', X(203), 206, 1.2, 1, 1); who(X(lerp(72, 88, t(0.5, 0.8))), 206, 1, 5.6, ASK); seat(X(356), 222, ANS); }),
    // 桥搭反了：从对岸斜着翘过来，这一头高高悬着
    backward: (t) => ford(1, (X) => { stone(X(203)); planks(306, 212, 104, lerp(212, 122, t(0.25, 0.65)), t(0.02, 0.28), { d: 12, w: 11 }); seg(203, 200, 203, lerp(204, 166, t(0.25, 0.65)), OCHRE, 1, 5); pot(203, 210, 34); const h = t(0.66, 1); who(86, 206 - Math.abs(Math.sin(h * Math.PI * 3)) * 26, 1, 5.8, ASK); seat(356, 222, ANS); }),
    // 篱笆挡错路：极微让下面一根横木在，上面一根是空的，青光从上面翻过去了
    fatom: (t) => { const k = t(0.45, 0.95), p = [[196, 268], [200, 214], [201, 150], [200, 168]]; const up = 1 - t(0.12, 0.35); const go = () => walk(p, k, ASK, 6); fence(() => { if (k > 0.55) go(); }, () => { gate(up, 1); thing('grain', 72, 252, 1.5, 0); seat(334, 250, ANS); if (k <= 0.55) go(); }); },
    // 动作：轮子停了，上面一根在；动作没有形体，下面一根是空的，青光从底下钻过去
    fwheel: (t) => { const k = t(0.45, 0.95), p = [[196, 268], [200, 206], [201, 192], [200, 166]]; const low = 1 - t(0.12, 0.35); const go = () => walk(p, k, ASK, 6); fence(() => { if (k > 0.6) go(); }, () => { gate(1, low); wheel(70, 250, 0.95, 4, 0.7); turning(70, 250, 0.95, 1, 3.2); seat(334, 250, ANS); if (k <= 0.6) go(); }); },
    // 虚空：两根都没有，门口大开，大家都走过去
    fspace: (t) => { const u = 1 - t(0.1, 0.3), l = 1 - t(0.2, 0.4); const go = (front) => { for (let n = 0; n < 6; n++) { const k = t(0.36 + n * 0.05, 0.74 + n * 0.05), y = lerp(276 + n * 5, 150 + n * 5, k); if ((y > FY) === front) who(lerp([200, 158, 238, 176, 226, 206][n], [200, 184, 214, 192, 210, 202][n], k), y, 1, n ? 3.8 : 6, n ? LAMP : ASK); } }; fence(() => { space(72, 76, 56, 34, 1); go(false); }, () => { gate(u, l); seat(334, 250, ANS); go(true); }); },
    // 横木搬来了，靠在柱子上，没有绑
    floose: (t) => { const k = t(0.1, 0.5), m = t(0.6, 0.95); fence(() => { if (m > 0.6) who(200, lerp(262, 160, m), 1, 6, ASK); }, () => { post(152, FY); post(248, FY); lack(156, FY - 50, 244, FY - 50, 0.7 * k, 4); lack(156, FY - 20, 244, FY - 20, 0.7 * k, 4); rail(lerp(200, 134, k), lerp(FY - 50, FY + 30, k), 50, 1, lerp(0, -1.02, k)); rail(lerp(200, 262, k), lerp(FY - 20, FY + 40, k), 50, 1, lerp(0, 0.2, k)); M.pot(64, 256, 52); for (let n = 0; n < 4; n++) { ell(306 + n * 0.5, 262 - n * 2.4, 13 - n, 4.4); ink(BODHI, 1, 1.8); } seat(348, 244, ANS); if (m <= 0.6) who(200, lerp(262, 160, m), 1, 6, ASK); }); },
    // 篱笆门立到路边去了，该挡的路开着
    fwrong: (t) => { const k = t(0.08, 0.5), m = t(0.55, 0.95), go = () => who(lerp(196, 201, m), lerp(268, 158, m), 1, 6, ASK); fence(() => { if (m > 0.55) go(); }, () => { at(lerp(0, 112, k), lerp(0, 42, k), 0, () => gate(1, 1)); M.pot(64, 256, 52); if (m <= 0.55) go(); }); },
    // 远看完整，雾一散，缺了好几段
    far: (t) => { const k = t(0.35, 0.7); gorge({ m: 0.6 }); drum(34, 206, 0.52); beam(...GX[0], 1, { drop: 0 }); beam(...GX[1], 1, { a: 1 - k }); beam(...GX[2], 1, { a: 1 - k }); if (k > 0.02) { veil(k, () => { beam(150, 178, 1); at(306, 200, 0, () => { path([[-6, -6], [26, -6], [26, 5], [2, 6], [-9, 1]]); g.closePath(); fill('#7a5632'); ink(GOLD, 1, 1.2); }); }); lack(182, 200, 246, 200, k, 5); lack(256, 200, 294, 200, k, 5); } veil(1 - k, () => { for (let n = 0; n < 26; n++) glow(40 + RND[n] * 330, 186 + (RND[n + 60] - 0.5) * 70, 46, '150,166,206', 0.4); }); moon(326, 62, 1); walk([[62, 186], [150, 182], [172, 183]], t(0.2, 0.8)); seat(364, 180, ANS); },
    // 看见花：只有颜色流过来，没有名字
    colour: (t) => { field(156); const k = t(0.1, 0.8); flower(262, 252, 1.75, lerp(0.75, 1, k)); flow(236, 146, 116, 204, PINK, k, 22, 16, 2.7); glow(104, 208, 40 + 40 * k, k > 0.5 ? PINK : LAMP, 0.45); mat(104, 224, 20); who(104, 210, 1, 6.4); ell(104, 210, 6, 6); K.fill(`rgba(${PINK},${0.75 * k})`); },
    // 颜色从一边来，声音从另一边来，各对各的
    senses: (t) => { field(150, '#26303c'); flower(74, 244, 1.25); drum(326, 232, 0.95); stick(354, 192, tap(), 0.75); const a = t(0.05, 0.4), b = t(0.4, 0.75); flow(100, 170, 188, 204, PINK, a, 14, 8, 2.6); sound(326, 190, b, 50); flow(296, 188, 212, 204, BODHI, b, 14, 8, 2.6); mat(200, 226, 24); glow(182, 206, 46, PINK, 0.5 * a); glow(218, 206, 46, BODHI, 0.5 * b); who(200, 210, 1, 7); },
    // 山后的烟，推知山后的火：山变淡，火现出来
    smoke: (t) => { field(176, '#22303a'); const k = t(0.42, 0.85); for (let n = 0; n < 40; n++) { const v = (T.now * 0.07 + n / 40) % 1; glow(222 + (RND[n] - 0.5) * (18 + v * 60) + v * 22, 120 - v * 122, 11 + v * 20, '150,152,170', 0.5 * Math.sin(Math.PI * v)); } if (k > 0.01) { M.logs(222, 172, 0.8); M.fire(222, 172, 1.15, k); } veil(1 - 0.72 * k, () => crag(210, 180, 260, 92, '#2c3050')); if (k > 0.05) { path([[54, 180], [106, 141], [148, 123], [197, 88], [236, 97], [252, 119], [304, 134], [366, 180]]); ink(PALE, 0.8 * k, 1.2); } seat(96, 226, LAMP); flow(214, 70, 104, 212, PALE, t(0.05, 0.3) * (1 - k * 0.6), 14, -10, 2.2); flow(108, 208, 206, 158, GOLD, k, 12, 10, 2.2); },
    // 一明白，就看见了：光亮的那一刻，罐子也就在眼前
    result: (t) => { field(156, '#262a3a'); const k = t(0.35, 0.55); veil(1 - k, () => { g.fillStyle = 'rgba(6,9,22,0.66)'; g.fillRect(L, -400, R - L, 1000); }); veil(lerp(0.05, 1, k), () => { glow(262, 192, 80, GOLD, 0.45); mat(262, 230, 40); pot(262, 230, 74); }); glow(120, 208, 30 + 110 * k, LAMP, 0.2 + 0.45 * k); veil(lerp(0.5, 1, k), () => { mat(120, 228, 20); who(120, 212, 1, 4.4 + 4 * k); }); },
    // 三只罐子、各有各的样子；一个「瓶子」的名字落下来，全套成同一个轮廓
    names: (t) => { field(150, '#2a2836'); const k = t(0.36, 0.72); const A = [[76, 0], [200, 1], [324, 2]]; for (const [x, n] of A) veil(1 - 0.72 * k, () => { mat(x, 238, 34); if (n === 0) { at(x, 236, 0, () => { sh('M-12 -58 L14 -62 L9 -50 C44 -40 38 -6 14 0 L-14 0 C-36 -8 -40 -42 -8 -50 Z'); fill('#a8583a'); ink(GOLD, 1, 1.3); path([[-30, -30], [-18, -22], [-6, -31], [6, -22], [18, -31], [30, -23]]); ink(BODHI, 1, 1.6); }); } if (n === 1) at(x, 236, 0, () => { sh('M-19 -66 L19 -66 L13 -56 C28 -46 25 -10 11 0 L-11 0 C-25 -10 -28 -46 -13 -56 Z'); fill('#4e3a34'); ink(OCHRE, 1, 1.3); for (const v of [-40, -33]) { g.beginPath(); g.moveTo(-22, v); g.quadraticCurveTo(0, v + 5, 22, v); ink(OCHRE, 0.9, 1.2); } for (let n = -2; n <= 2; n++) { ell(n * 8, -20 + Math.abs(n), 2, 2); fill(`rgb(${OCHRE})`); } }); if (n === 2) at(x, 236, 0.05, () => { sh('M-26 -40 L-14 -34 L-6 -42 L8 -36 L24 -41 C42 -28 36 -4 18 0 L-18 0 C-36 -4 -42 -28 -26 -40 Z'); fill('#7a5a34'); ink(OCHRE, 1, 1.3); path([[10, -36], [4, -24], [12, -14]]); ink('30,20,14', 1, 1.8); for (const [u, v] of [[-18, -20], [-8, -12], [22, -18]]) { ell(u, v, 3, 3); ink(BODHI, 0.9, 1.1); } }); }); for (const [x] of A) { const y = lerp(120, 236, k); if (k > 0.01) veil(cl(k * 2), () => { g.setLineDash([4, 4]); at(x, y, 0, () => { g.scale(1.7, 1.7); sh('M-9 -40 L9 -40 L7 -34 C24 -28 24 -6 10 0 L-10 0 C-24 -6 -24 -28 -7 -34 Z'); ink('244,248,255', 1, 1.3); }); g.setLineDash([]); }); } who(200, 262, 1, 5); },
    // 把热气当成烟，走近一看，只有一池热水
    spring: (t) => { field(150, '#22303a'); const k = t(0.1, 0.75), f = 1 - t(0.5, 0.75); g.beginPath(); g.moveTo(206, 220); g.bezierCurveTo(214, 198, 266, 204, 292, 200); g.bezierCurveTo(336, 194, 370, 210, 356, 226); g.bezierCurveTo(340, 246, 300, 236, 268, 244); g.bezierCurveTo(232, 250, 200, 240, 206, 220); fill('#2f6a94'); ink(LAMP, 1, 1.4); for (let n = 0; n < 8; n++) { const v = (T.now * 0.4 + n / 8) % 1; ell(230 + RND[n] * 108, 214 + RND[n + 20] * 20, 6 * v, 2.4 * v); ink('220,238,255', 1 - v, 1.1); } for (const [x, y, q] of [[196, 238, 0.5], [366, 234, 0.6], [292, 252, 0.45], [246, 200, 0.36], [330, 196, 0.34]]) boulder(x, y, q); for (let n = 0; n < 36; n++) { const v = (T.now * 0.08 + n / 36) % 1; glow(284 + (RND[n + 4] - 0.5) * (90 + v * 40), 208 - v * 150, 12 + v * 22, '214,224,240', 0.34 * Math.sin(Math.PI * v)); } M.unlit(284, 196, 66, f); M.feet(24, lerp(34, 168, k), 246, 0.9, 16); who(lerp(24, 178, k), 228, 1, 6, LAMP); },
    // 真的缺了一段：青光照着缺口，桥头的人都看见了
    refute: (t) => { gorge({ m: 0.6 }); beam(...GX[0], 1); beam(...GX[2], 1); lack(154, 200, 246, 200, 1, 5); const k = t(0.1, 0.45); for (let n = 0; n < 7; n++) light(16 + n * 15, 186 + (n % 3) * 5 - (n > 4 ? 4 : 0), 3.3, LAMP, lerp(0.35, 1, t(0.45, 0.8))); shards(356, 206, 0.7); seat(352, 180, ANS); const x = lerp(80, 142, k); who(x, 182, 1, 6, ASK); glow(200, 206, 74, ASK, 0.6 * t(0.4, 0.7)); flow(148, 184, 208, 214, ASK, t(0.4, 0.55), 12, 12, 2.3); for (let n = 0; n < 6; n++) { const v = cl(t(0.5, 1) * 1.5 - n * 0.09); if (v > 0 && v < 1) { ell(170 + n * 12, 196 + v * 90, 2.2, 2.2); K.fill(`rgba(${GOLD},${1 - v})`); } } },
    // 桥好好的：青光吹来一团黑烟说它断了，烟散了，人照样走过去
    futile: (t) => { gorge({ m: 0.5 }); GX.forEach(([a, b]) => beam(a, b, 1)); const k = Math.sin(Math.PI * cl(t(0.03, 0.62))); who(lerp(56, 66, t(0, 0.2)), 228, 1, 5.6, ASK); if (k > 0.02) for (let n = 0; n < 26; n++) glow(200 + (RND[n] - 0.5) * 120 + t(0.3, 0.7) * 60, 196 + (RND[n + 33] - 0.5) * 60 - t(0.3, 0.7) * 40, 34, '10,10,20', 0.6 * k); for (let n = 0; n < 5; n++) { const q = t(0.42 + n * 0.05, 0.9 + n * 0.02); who(lerp(40 - n * 12, 338 - n * 42, q), 184 + (n % 2) * 3, 1, 4.2, LAMP); } seat(374, 184, ANS); },
    // 前面还有路，一条条溪上都有小桥，天快亮了
    onward: (t) => { sky(1); dawn(0.75 * t(0.1, 0.9)); hills(120); flood('#24343a', 120); for (const [y, w] of [[140, 5], [172, 9], [218, 15]]) { path([[L, y - w * 0.5], [100, y - w], [200, y - w * 0.8], [300, y - w * 0.4], [R, y - w], [R, y + w * 0.5], [300, y + w], [200, y + w * 0.7], [100, y + w * 0.4], [L, y + w]]); g.closePath(); fill('#24548a'); ink(LAMP, 0.8, 1.1); } g.beginPath(); g.moveTo(204, 120); g.bezierCurveTo(230, 136, 176, 150, 196, 172); g.bezierCurveTo(230, 200, 150, 214, 170, 300); g.lineTo(250, 300); g.bezierCurveTo(210, 220, 270, 196, 216, 170); g.bezierCurveTo(192, 150, 244, 136, 208, 120); g.closePath(); fill('#7a6248'); ink(OCHRE, 0.8, 1.1); for (const [x, y, k] of [[203, 140, 0.36], [208, 172, 0.62], [204, 218, 1]]) at(x, y, 0, () => { g.scale(k, k); for (let n = -2; n <= 2; n++) { path([[-30, n * 7 - 3], [30, n * 7 - 3], [32, n * 7 + 3], [-32, n * 7 + 3]]); g.closePath(); fill(n % 2 ? '#9a7044' : '#8a6238'); ink(GOLD, 0.95, 1); } }); for (const [x, y, q] of [[70, 206, 0.6], [330, 200, 0.6], [110, 156, 0.32], [292, 156, 0.3], [-60, 200, 0.7], [470, 206, 0.7]]) tree(x, y, q, { bloom: 0.3 }); const k = t(0.05, 0.95), z = lerp(1, 0.62, k); light(lerp(196, 204, k), lerp(262, 182, k), 6 * z, ASK, 1); light(lerp(222, 218, k), lerp(266, 184, k), 6 * z, ANS, 1); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
