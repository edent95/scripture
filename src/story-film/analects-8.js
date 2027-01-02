// 《论语》第八篇的画面：二十一段话，头尾称赞古代的君主，中间五段是曾子的话。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子、仁 = 金；学生和一般人 = 蓝白，曾子 = 蓝白加金圈，颜回 = 青绿；祖先（泰伯兄弟）和亲人 = 橙；君主和大臣（舜、禹、尧、武王、孟敬子）= 紫，君位 = 浮在光上方的窄金圈；十位大臣里的妇女 = 粉；冒犯、作乱 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, mod, props } from './analects-kit.js';

const B = (at, set, dur = 7.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  B('他三次把天下', 'yield', 8), B('不露痕迹', 'nameless'), B('只知道恭敬', 'norite', 8), B('不抛弃老朋友', 'kin', 8),
  B('掀开被子', 'body', 8), B('走近深渊', 'ice', 8), B('从今以后', 'free', 7), B('鸟快死的时候', 'bird'), B('应该看重三件事', 'three', 8.5), B('摆放器皿', 'dishes'),
  B('向没有才能的人请教', 'askdown'), B('有本领却像没有一样', 'full'), B('别人冒犯自己', 'mild'), B('年幼丧父的君主', 'trust', 7, { given: 1 }), B('生死存亡', 'trust', 7.5, { given: 1, gale: 1 }),
  B('担子重，路又远', 'load'), B('一直到死才停下', 'road', 8), B('靠礼站稳脚跟', 'stairs', 8.5), B('百姓照着去做', 'follow', 8), B('喜欢逞勇', 'dare'), B('憎恨得太过分', 'corner'),
  B('骄傲又吝啬', 'proud', 8), B('学了三年', 'years', 8.5), B('用生命守住', 'hold'), B('有危险的国家', 'avoid', 8), B('就隐居起来', 'hide', 8), B('那是耻辱', 'shame'),
  B('不在那个职位上', 'post', 8), B('太师挚演奏', 'music', 8.5), B('狂妄，又不直爽', 'odd', 8), B('就像追赶什么', 'chase'), B('舜和禹拥有天下', 'lofty', 8),
  B('只有天最大', 'sky', 8), B('恩德广大无边', 'vast'), B('光辉灿烂', 'works'), B('舜有五位大臣', 'five', 8), B('人才难得', 'ten', 8), B('三分之二', 'thirds', 8.5),
  B('吃得很差', 'meal'), B('穿得很破旧', 'robe'), B('开沟挖渠上', 'canal', 8),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'trust' ? { given: 0, gale: 0 } : {}]));
const COLD = '132,146,176', SHELL = '236,226,196', DARK = '34,45,82', MEAT = '214,120,92', BARK = '170,150,130';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp } = props(K);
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
  /** 叠好的布，底边中点 (x, y) */
  const folded = (x, y, w, c = SHELL) => { for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(x - w + n, y - 5 - n * 5, w * 2 - n * 2, 5, 2); fill('#5a5648'); ink(c, 0.95, 0.9); } };
  const bow = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-6, -28); g.quadraticCurveTo(18, 0, -6, 28); ink('220,170,110', 1, 3); seg(-6, -28, -6, 28, SHELL, 1, 1); });
  const arrow = (x, y, dx, dy, len = 26) => { const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; seg(x - ux * len, y - uy * len, x, y, GOLD, 1, 1.6); for (const e of [-1, 1]) { seg(x, y, x - ux * 6 - uy * 3.4 * e, y - uy * 6 + ux * 3.4 * e, GOLD, 1, 1.5); seg(x - ux * len, y - uy * len, x - ux * (len + 5) - uy * 3 * e, y - uy * (len + 5) + ux * 3 * e, PALE, 0.9, 1); } };
  const bird = (x, y, k, flap) => at(x, y, 0, () => { g.scale(k, k); path([[-11, 1], [-2, -3], [8, -1], [13, -3], [9, 2], [0, 4]]); g.closePath(); fill('#5a6890'); ink(LAMP, 1, 1.1); for (const [q, e] of [[-2, 1], [3, 0.8]]) { path([[q, -2], [q - 7, -12 * flap * e], [q + 6, -1]]); g.closePath(); fill('#46547c'); ink(LAMP, 1, 1.1); } });
  const kids = (pts, k, r = 7) => { for (const [n, [x, y]] of pts.entries()) { mat(x, y + 13, 17, PALE, 0.7); person(x, y, r, cl(k * 1.6 - n * 0.2)); } };
  /** 君位：浮在光上方的窄金圈 */
  const band = (x, y, w = 13, a = 1) => { if (a <= 0.01) return; glow(x, y, w * 2, w * 1.3, GOLD, 0.6 * a); for (const [q, z] of [[-2.6, 1], [2.6, 1]]) { ell(x, y + q, w, w * 0.3); ink(GOLD, a * z, 1.8); } for (const e of [-1, 1]) seg(x + e * w, y - 2.6, x + e * w, y + 2.6, GOLD, a, 1.8); };
  /** 君主 */
  const king = (x, y, r = 10, a = 1) => { glow(x, y, r * 6, r * 6, KING, 0.45 * a); light(x, y, r, KING, a); band(x, y - r * 2.1, r * 1.05, a); };
  /** 曾子：蓝白加金圈 */
  const zeng = (x, y, r, a = 1) => { light(x, y, r, LAMP, a); ring(x, y, r * 1.6, GOLD, 0.95, 1.6); };
  /** 说不出话来：空的虚线圈 */
  const blank = (x, y, w, a) => { dash(() => { ell(x, y - w * 1.25, w, w * 0.62); fill(`rgba(26,36,68,${0.7 * a})`); ink(LAMP, a, 1.4); }, [4, 3]); ring(x + 1, y - w * 0.5, 1.9, LAMP, a, 1); };
  const panes = (xs, y0 = 44) => { for (const x of xs) seg(x, y0, x, 264, PALE, 0.32, 1); };
  /** 断口参差的罐子碎片 */
  const shards = (x, y, a = 1) => { for (const [q, w, h] of [[-20, 9, 9], [-5, 11, 14], [11, 8, 7], [23, 6, 10]]) { path([[x + q - w * 0.6, y], [x + q - w * 0.3, y - h], [x + q + w * 0.2, y - h * 0.5], [x + q + w * 0.6, y]]); g.closePath(); fill('#26345a'); ink(GOLD, a, 1.1); } };
  /** 高脚盘（笾豆），底在 (x, y) */
  const dou = (x, y, k = 1, food = 1) => at(x, y, 0, () => { g.scale(k, k); if (food) { g.beginPath(); g.arc(0, -17, 9, Math.PI, TAU); g.closePath(); fill('#c89a58'); ink(SHELL, 0.9, 0.9); } path([[-8, 0], [-3, -4], [-2.4, -11], [2.4, -11], [3, -4], [8, 0]]); g.closePath(); fill(BROWN); ink(GOLD, 1, 1); g.beginPath(); g.moveTo(-12, -18); g.quadraticCurveTo(-10, -10, 0, -10); g.quadraticCurveTo(10, -10, 12, -18); g.closePath(); fill('#5a4428'); ink(GOLD, 1, 1.2); });
  /** 山：三角的石山，顶在 (x, y) */
  const mount = (x, y, w, F, c = PALE, top = 0.2) => { path([[x - w, F], [x - w * 0.62, lerp(y, F, top < 0.1 ? 0.6 : 0.52)], [x - w * top, y], [x + w * top, y + (top < 0.1 ? 5 : 0)], [x + w * 0.56, lerp(y, F, 0.46)], [x + w, F]]); g.closePath(); fill('#1a2645'); ink(c, 0.9, 1.4); for (const [a, b, d, e] of [[-0.12, 0, -0.34, 0.6], [0.05, 0, 0.02, 0.55], [0.16, 0.02, 0.4, 0.7], [-0.4, 0.4, -0.56, 0.86], [0.3, 0.4, 0.2, 0.9]]) seg(x + w * a, lerp(y, F, b), x + w * d, lerp(y, F, e), c, 0.25, 0.9); };

  return {
    yield({ s, now }) {
      const F = 206, u = cl((s - 0.4) / 5.4) * 3, n = Math.min(2, Math.floor(u)), v = u - n, c = ease(cl(v / 0.4)), t = ease(cl((v - 0.45) / 0.5)), A = 112, Z = 292, Y = F - 14; stage(now, F, [[480, 1.6], [610, 1.9], [740, 1.5]]); hall(200, F - 6, 0.8, 0.45);
      // 君位三次从宫殿落到泰伯头上，三次他都让给弟弟
      const P = (m) => bez(A, Y - 26, 202, -22 + m * 46, Z, Y - 26, 24); for (let m = 0; m < 3; m++) line(P(m), m < n ? 1 : m === n ? t : 0, GOLD, 0.55 + 0.2 * m, 1.8);
      mat(A, F + 12, 30, ORA); mat(Z, F + 12, 30, ORA); glow(A, Y, 60, 54, ORA, 0.5); light(A, Y, 12, ORA, 1); light(Z, Y, 9, ORA, 1); if (t > 0) band(...along(P(n), t), 13); else band(...along(bez(200, 118, 150, 96, A, Y - 26, 16), c), 13);
    },

    nameless({ s, now }) {
      const F = 160, k = ramp(s, 0.2, 4), a = ramp(s, 2.6, 5); stage(now, F, [[-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9]]); hall(318, F, 0.8); light(318, F - 24, 8, ORA, 1); band(318, F - 42, 9);
      // 弟弟有了君位；泰伯一个人往远处走，身后没有留下脚印；百姓想说点什么，说出来的是空的
      const x = lerp(230, 66, k); glow(x, F - 16, 44, 40, ORA, 0.5); light(x, F - 14, lerp(9, 6, k), ORA, 1);
      for (const [n, [q, y]] of [[60, 240], [130, 250], [200, 242], [270, 250], [340, 240]].entries()) { mat(q, y + 12, 18, PALE, 0.7); light(q, y, 7.5, LAMP, 1); blank(q, y - 10, 19, cl(a * 1.6 - n * 0.15)); }
    },

    norite({ s, now }) {
      const F = 196, Y = F - 22, a = [0, 1, 2, 3].map((n) => ramp(s, 0.3 + n * 1.3, 1.6 + n * 1.3)); room(F, now); panes([100, 200, 300]); for (const x of [50, 150, 250, 350]) block(x, Y, 40, F + 26);
      // 一直弯下去又起来，累得冒汗、光发暗
      { const q = 0.5 + 0.5 * Math.sin(now * 2.6), y = lerp(Y - 58, Y - 14, q); for (let n = 0; n < 5; n++) ring(50, lerp(Y - 58, Y - 14, n / 4), 9, LAMP, 0.22, 0.9); light(50, y, 9.5, LAMP, 1 - 0.4 * a[0]); for (const [e, d] of [[-1, 0], [1, 0.3], [-1.5, 0.6], [1.5, 0.8]]) { const u = mod(now * 0.7 + d, 1); ell(50 + e * 14, y - 8 + u * 20, 1.8, 2.8); fill(`rgba(120,180,240,${(1 - u) * a[0]})`); } }
      // 缩在屏风后面，只露出一点
      { const x = lerp(140, 171, a[1]) + Math.sin(now * 15) * 0.8; light(x, Y - 12, lerp(9.5, 6, a[1]), LAMP, 0.95); g.beginPath(); g.rect(134, Y - 56, 32, 56); fill('#3f3a2a'); ink(GOLD, 0.95, 1.4); for (const q of [142, 150, 158]) seg(q, Y - 53, q, Y - 3, GOLD, 0.4, 0.8); }
      // 横冲直撞，打碎了罐子
      { const x = 236 + Math.sin(now * 3.4) * 10 * a[2]; if (a[2] < 0.35) jar(268, Y, 34, 1); else shards(264, Y); light(x, Y - 24, 9.5, LAMP, 1); ring(x, Y - 24, 15, RED, a[2], 1.8); for (const q of [-7, 0, 7]) seg(x - 18, Y - 24 + q, x - 28, Y - 24 + q, RED, a[2] * 0.9, 1.5); }
      // 说出来的话带刺，扎在别人身上
      light(326, Y - 34, 9, LAMP, 1); light(376, Y - 14, 7, COLD, 0.9); for (const [n, d] of [-7, 0, 7].entries()) { const u = cl(a[3] * 1.4 - n * 0.15), x = lerp(336, 364, u), y = lerp(Y - 32, Y - 18, u) + d; if (u > 0) { seg(338, Y - 32 + d, x, y, RED, 1, 1.8); path([[x + 5, y + 2], [x - 4, y - 4], [x - 5, y + 3]]); g.closePath(); fill(`rgba(${RED},1)`); } }
    },

    kin({ s, now }) {
      const F = 158, a = ramp(s, 0.3, 2.4), k = ramp(s, 2.6, 5.4), t = ramp(s, 5, 7); stage(now, F); home(200, F, 104, 84); glow(200, F - 30, 110 * a, 70 * a, GOLD, 0.6 * a);
      // 屋里：在上位的人和亲人、老朋友坐在一起，线连着；屋外百姓照着样子，也两个两个连起来
      mat(200, F - 5, 78); sage(200, F - 34, 11.5, now); light(lerp(118, 146, a), F - 24, 9, ORA, 1); light(lerp(282, 254, a), F - 24, 9, LAMP, 1); line([[190, F - 32], [154, F - 26]], a, GOLD, 1, 2.2); line([[210, F - 32], [246, F - 26]], a, GOLD, 1, 2.2);
      for (const [n, x] of [58, 152, 246, 340].entries()) { const u = cl(k * 1.4 - n * 0.12), d = lerp(27, 15, t); line(bez(200, F - 6, (x + 200) / 2, F + 26, x, 214, 14), u, GOLD, 0.5, 1.2); mat(x, 244, 36, PALE, 0.7); for (const e of [-1, 1]) person(x + e * d, 230, 7.5, u); line([[x - 8, 230], [x + 8, 230]], t, GOLD, 1, 2); }
    },

    body({ s, now }) {
      const F = 200, k = ramp(s, 1, 3.6), z = cl((s - 3.8) / 2.4); stage(now, F); home(200, F, 136, 112); lamp(98, F - 2, 62, 0.8, now);
      // 被子掀到一边叠好；一道光从上到下照过他，一道裂纹也没有；学生在下面看着
      mat(200, F - 6, 62); glow(200, F - 40, 70, 60, LAMP, 0.35); glow(200, F - 40, 100, 84, GOLD, 0.6 * ramp(s, 5.6, 7)); zeng(200, F - 40, 16); if (k < 1) dim(cl(3 - k * 3), () => { const a = 136 + k * 130, h = 9 + 5 * Math.sin(Math.PI * k); path([[a + 10, F - 6 - h], [262, F - 16], [278, F - 2], [a, F - 2]]); g.closePath(); fill('#6a6450'); ink(SHELL, 1, 1.5); for (let n = 1; n < 6; n++) seg(lerp(a + 10, 262, n / 6), lerp(F - 6 - h, F - 16, n / 6), lerp(a, 278, n / 6), F - 3, SHELL, 0.5, 1); }); dim(cl(k * 3 - 2), () => folded(288, F - 2, 22));
      if (z > 0 && z < 1) { const y = lerp(F - 70, F - 10, z); seg(158, y, 242, y, GOLD, 1, 2.6); g.fillStyle = `rgba(${GOLD},0.16)`; g.fillRect(158, y - 12, 84, 12); } kids([[66, 232], [133, 246], [267, 246], [334, 232]], 0, 7.5);
    },

    ice({ s, now }) {
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 3, 6.4), F = 150; sky(0.9); hills(F - 6, L, R, 0.7); g.fillStyle = '#050813'; g.fillRect(L, F, R - L, 500);
      // 左：走到深渊的边上，停住；右：薄冰上轻轻走，脚下裂开细纹，冰底下是黑的水
      path([[L, F], [112, F], [106, F + 40], [114, F + 80], [102, 400], [L, 400]]); g.closePath(); fill('#1f2b4b'); ink(PALE, 0.95, 1.6); for (let n = 0; n < 9; n++) seg(L, F + 12 + n * 14, 104 - (n % 3) * 9, F + 14 + n * 14, PALE, 0.16, 0.8); path([[196, 400], [188, F + 70], [196, F + 30], [188, F], [R, F], [R, 400]]); g.closePath(); fill('#1f2b4b'); ink(PALE, 0.95, 1.6);
      for (let n = 0; n < 5; n++) { const u = mod(now * 0.22 + n / 5, 1); seg(122 + n * 14, F + 20 + u * 120, 122 + n * 14, F + 34 + u * 120, COLD, 0.6 * (1 - u), 1); } const x = lerp(20, 96, k); steps([[-40, F + 3], [x - 6, F + 3]], 1, 14, GOLD, 0.7); zeng(x, F - 15 + Math.abs(Math.sin(now * 2)) * -1.5, 10); { const u = mod(now * 0.4, 1); ell(116, F + 4 + u * u * 130, 2.6, 2.2); fill(`rgba(200,206,226,${1 - u})`); }
      path([[214, F + 1], [R, F + 1], [R, F + 86], [214, F + 86]]); g.closePath(); fill('#0a1a30'); g.fillStyle = 'rgba(170,205,235,0.5)'; g.fillRect(214, F, R - 214, 8); seg(214, F, R, F, '225,240,255', 1, 1.8); seg(214, F + 8, R, F + 8, '170,205,235', 0.7, 1); for (let r = 0; r < 4; r++) for (let m = 0; m < 12; m++) seg(228 + m * 52 + r * 13, F + 26 + r * 15, 246 + m * 52 + r * 13, F + 26 + r * 15, '90,130,180', 0.5, 1);
      const X = lerp(240, 318, q); zeng(X, F - 15 - Math.abs(Math.sin(now * 2 + 1)) * 1.5, 10); for (const [n, [a, b]] of [[246, -1], [272, 1], [300, -1], [322, 1]].entries()) if (X > a - 6) { path([[a, F], [a + b * 4, F + 4], [a - b * 2, F + 8]]); ink('20,34,64', 1, 2); path([[a, F], [a + b * 9, F - 4 + n % 2]]); ink('225,240,255', 0.9, 1.2); }
    },

    free({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 4.6), z = ramp(s, 3.6, 6); stage(now, F); home(200, F, 136, 112); mat(200, F - 6, 62); folded(288, F - 2, 22);
      // 紧紧护了一辈子的那道圈松开、散掉；光稳稳亮着；最后一句话给学生
      dash(() => ring(200, F - 40, 28 + 50 * k, LAMP, 1 - k, 2), [6, 5]); glow(200, F - 40, 60 + 60 * k, 54 + 46 * k, GOLD, 0.3 + 0.4 * k); zeng(200, F - 40, 16); for (const [n, [x, y]] of [[66, 232], [133, 246], [267, 246], [334, 232]].entries()) { mat(x, y + 13, 17, PALE, 0.7); wave(200 + (x - 200) * 0.2, F - 22, x + (200 - x) * 0.06, y - 12, now, GOLD, 0.95, cl(z * 1.5 - n * 0.1), 2.4); person(x, y, 7.5, cl(z * 2 - 1)); }
    },

    bird({ s, now }) {
      const F = 204, a = ramp(s, 0.3, 2.4), k = ramp(s, 3, 5.6); stage(now, F, [[-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9]]); home(284, F, 98, 92); mat(284, F - 5, 78);
      // 枯枝上一只快死的鸟，叫声往下沉；屋里曾子的光很弱，话却是金的
      for (const [x0, y0, x1, y1, w] of [[30, F + 4, 36, F - 74, 6], [36, F - 50, 104, F - 92, 3.6], [36, F - 70, 14, F - 116, 3], [36, F - 72, 58, F - 124, 2.6], [70, F - 72, 88, F - 66, 2]]) seg(x0, y0, x1, y1, BARK, 1, w);
      at(92, F - 95, 0.24, () => { path([[-22, 7], [-12, -4], [2, -9], [11, -6], [12, 1], [2, 7], [-10, 7]]); g.closePath(); fill('#4a5676'); ink(COLD, 1, 1.4); ell(13, -5, 6, 5.4); fill('#4a5676'); ink(COLD, 1, 1.3); path([[18, -5], [26, -1], [18, -1]]); g.closePath(); fill('#c89a58'); path([[-12, -2], [-2, 4], [6, 0]]); ink(COLD, 0.9, 1.2); });
      line(Array.from({ length: 30 }, (_, n) => [116 + n * 0.9 + Math.sin(n * 0.7 - now * 2) * 5, F - 88 + n * 3.4]), a, '120,150,210', 0.95, 2); light(248, F - 26, 11, LAMP, 0.72 + 0.06 * Math.sin(now * 1.6)); ring(248, F - 26, 17.5, GOLD, 0.9, 1.6); light(330, F - 26, 10, KING, 1); wave(266, F - 26, 316, F - 26, now, GOLD, 1, k, 4); glow(290, F - 26, 50 * k, 30 * k, GOLD, 0.5 * k);
    },

    three({ s, now }) {
      const F = 200, X = [66, 200, 334], a = X.map((_, n) => ramp(s, 0.4 + n * 2.3, 2.6 + n * 2.3)); room(F, now); panes([133, 267]); for (const [n, x] of X.entries()) { block(x, F - 20, 50, F + 34, a[n] > 0.5 ? GOLD : PALE); glow(x, F - 56, 60 * a[n], 54 * a[n], GOLD, 0.5); }
      const Y = F - 48, back = 74 + 36 * a[0];
      // 举止庄重：站得正，粗暴的人退开；神色认真：别人愿意靠近；说话有分寸：带刺的话变成平稳的声音
      for (const e of [-15, 15]) seg(50 + e, F - 80, 50 + e, F - 22, GOLD, a[0], 2.4); light(50 + Math.sin(now * 3) * 6 * (1 - a[0]), Y, 11, KING, 1); glow(back, Y + 4, 30, 28, RED, 0.6 - 0.35 * a[0]); light(back + (1 - a[0]) * Math.sin(now * 9) * 2, Y + 4, 8, RED, 1 - 0.45 * a[0]); line([[72, Y + 4], [back - 12, Y + 4]], a[0], COLD, 0.7, 1.4);
      light(186, Y, 11, KING, 1); ring(186, Y, 17.5, GOLD, a[1], 1.8); light(lerp(240, 214, a[1]), Y, 8, LAMP, 1); line([[196, Y], [208, Y]], a[1], GOLD, 1, 2.4);
      light(300, Y, 11, KING, 1); light(376, Y, 8, LAMP, 1); wave(314, Y, 364, Y, now, GOLD, 1, a[2], 5); dim(1 - a[2], () => { path([[314, Y], [321, Y - 12], [328, Y + 11], [336, Y - 13], [344, Y + 11], [351, Y - 10], [360, Y]]); ink(RED, 1, 2.2); });
    },

    dishes({ s, now }) {
      const F = 196; room(F, now); desk(286, F - 14, 88, 24); const N = [218, 252, 286, 320, 354], k = cl((s - 0.4) / 5.6) * 5;
      // 右：管事的人一样一样摆器皿；左：在上位的人坐在自己的位置上，不去动手
      for (const [n, x] of N.entries()) { const u = ease(cl(k - n)); if (u > 0) dou(lerp(x, x, u), lerp(F + 34, F - 14, u), 1.25); } const n = Math.min(4, Math.floor(k)); for (const [m, x] of [lerp(218, 296, cl(k / 5)), 232, 344].entries()) person(x, m ? 252 : F + 34, 8.5); for (const x of [204, 372]) jar(x, 262, 24, 1);
      panes([172]); block(88, F - 20, 46, F + 14, GOLD); glow(88, F - 50, 70, 60, GOLD, 0.5); mat(88, F - 21, 34); light(88, F - 48, 13, KING, 1); ring(88, F - 48, 20.5, GOLD, 1, 1.8);
    },

    askdown({ s, now }) {
      const F = 206, a = ramp(s, 0.4, 2.6), b = ramp(s, 3, 5.6); room(F, now); for (let r = 0; r < 5; r++) for (let n = 0; n < 5 - (r > 2 ? r - 2 : 0); n++) roll(34 + n * 34 + (r > 2 ? (r - 2) * 17 : 0), F + 2 - r * 12, 16);
      // 他背后的书堆成山，对面只有一卷；是他先开口去问，对面那一卷里的东西就到了他这里
      mat(170, F + 30, 32); glow(170, F, 64, 58, LEAF, 0.5); light(170, F, 14, LEAF, 1); mat(318, F + 30, 28, PALE); person(318, F + 6, 9, 0); roll(362, F + 32, 15); wave(190, F - 2, 304, F + 4, now, LEAF, 1, a, 4); const P = bez(318, F - 10, 246, 100, 176, F - 18, 20); line(P, b, GOLD, 1, 2.2); flow(P, now, b, GOLD, 3, 2.6);
    },

    full({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 3.4), z = ramp(s, 4, 6), X = 226, H = 150; room(F, now); const J = () => { g.beginPath(); g.moveTo(X - 30, F - H); g.lineTo(X + 30, F - H); g.lineTo(X + 25, F - H + 20); g.bezierCurveTo(X + 84, F - H + 46, X + 70, F - 34, X + 32, F); g.lineTo(X - 32, F); g.bezierCurveTo(X - 70, F - 34, X - 84, F - H + 46, X - 25, F - H + 20); g.closePath(); };
      // 同一个罐子：右半剖开，里面满到口；左半是从外面看的样子，土灰灰的，什么也看不出来
      glow(X, F - 70, 130 * k, 100 * k, GOLD, 0.35 * k); J(); fill('#0c1224'); g.save(); J(); g.clip(); const y = F - 4 - k * (H - 14); g.fillStyle = '#a8823c'; g.fillRect(X - 90, y, 180, 200); for (let n = 0; n < 260; n++) { const [a, b, c] = RND[n % 400], q = F - ((n * 7.3) % 146); if (q > y + 2) { ell(X - 72 + a * 144, q, 2.4, 1.5, c * 3); fill('#ffe2a0'); } } g.fillStyle = `rgba(46,54,80,${z})`; g.fillRect(X - 90, 0, 90, 300); if (z > 0) for (let n = 0; n < 6; n++) seg(X - 84, F - 24 - n * 18, X, F - 24 - n * 18, PALE, 0.25 * z, 0.8); seg(X, F - H, X, F, GOLD, z, 1.6); g.restore(); J(); ink(GOLD, 1, 2.2);
      mat(78, F + 14, 32); glow(78, F - 16, 60, 54, LEAF, 0.5); light(78, F - 16, 13, LEAF, 1); light(352, F + 16, 8.5, LAMP, 1); mat(352, F + 32, 22, PALE);
    },

    mild({ s, now }) {
      const F = 206, k = cl((s - 0.4) / 5); stage(now, F); mat(130, F + 14, 40); glow(130, F - 18, 90, 76, LEAF, 0.55); light(130, F - 18, 15, LEAF, 1); ring(130, F - 18, 24, GOLD, 0.9, 1.5); mat(322, F + 14, 28, RED); light(322, F - 14, 10.5, RED, 1);
      // 一支支刺人的话射过来，到他跟前就没了劲，掉在地上；他一支也没有射回去
      for (let n = 0; n < 5; n++) { const u = cl(k * 5 - n * 0.9), y = F - 52 + n * 16, X = 172 + n * 4; if (u <= 0) continue; const f = ease(cl((u - 0.6) / 0.4)), x = lerp(306, X, ease(cl(u / 0.6))), yy = lerp(y, F + 20 + (n % 3) * 9, f); at(x, yy, f * 0.25 * (n % 2 ? 1 : -1), () => { const c = f > 0.6 ? COLD : RED; seg(0, 0, 30, 0, c, 1, 2); path([[-7, 0], [3, -5], [1, 0], [3, 5]]); g.closePath(); fill(`rgba(${c},1)`); }); }
    },

    trust({ s, now, p, B }) {
      const F = 200, G = p.gale; stage(now, F, FAR, 1 - 0.5 * G); hall(296, F - 4, 0.8, 0.9);
      // 幼小的君主和国家的政令（竹简）都交到他手里；大难来了，风和戈逼过来，他挡在前面，一步也没有退
      const x = 150, y = F + 16; block(x + 34, F + 32, 92, F + 62, GOLD); glow(x, y, 80 + 30 * G, 74 + 20 * G, GOLD, 0.6); sage(x, y, 15, now); const u = B.p.gale ? 1 : ramp(s, 0.8, 5.8), ox = lerp(322, 208, u); glow(ox, y + 2, 40, 36, KING, 0.5); light(ox, y + 3, 8.5, KING, 1); band(ox, y - 14, 9); slips(lerp(350, 232, u), F + 31, 32, 22, 0.8); line([[x + 26, y], [ox - 11, y + 2]], u * u, GOLD, 1, 2.2);
      if (G > 0.01) { for (let n = 0; n < 14; n++) { const q = mod(now * 0.7 + n * 0.37, 1), X = L + 40 + q * 520 + (n % 3) * 20, yy = 40 + n * 13; if (X < 118) { path([[X - 50, yy], [X - 20, yy + 4], [X, yy]]); ink(PALE, 0.7 * G * Math.sin(Math.PI * q), 1.4); } } for (const [n, d] of [-40, -20, 0, 20].entries()) { const X = lerp(-30, 112 - Math.abs(d) * 0.3, G) + Math.sin(now * 7 + n) * 1.8 * G; seg(X - 90, y + d, X, y + d, RED, G, 2.2); path([[X + 12, y + d], [X - 4, y + d - 6], [X, y + d], [X - 4, y + d + 6]]); g.closePath(); fill('#6a3440'); ink(RED, G, 1.5); } g.beginPath(); g.arc(x, y, 34, Math.PI * 0.68, Math.PI * 1.32); ink(GOLD, G, 3.4); }
    },

    load({ s, now }) {
      const k = ease(cl(s / 7)), Y = (x) => 226 - (x - 40) * 0.24; sky(1); hills(190, L, R, 0.8); path([[L, Y(L)], [R, Y(R)], [R, 600], [L, 600]]); g.closePath(); fill('#18233f'); seg(L, Y(L), R, Y(R), PALE, 0.9, 1.6); for (let n = 1; n < 6; n++) seg(L, Y(L) + n * n * 4, R, Y(R) + n * n * 4, PALE, 0.13, 0.7);
      // 上坡路，一个人背着比自己大好几倍的金色担子
      const x = lerp(86, 214, k), y = Y(x) - 15; steps([[x - 220, Y(x - 220) + 4], [x - 6, Y(x) + 4]], 1, 24, GOLD, 0.8); glow(x - 6, y - 52, 110, 90, GOLD, 0.65); at(x - 6, y - 14 + Math.sin(now * 3) * 1.2, -0.23, () => { g.beginPath(); g.roundRect(-52, -73, 104, 74, 12); fill('#8a6a2c'); ink(GOLD, 1, 2.4); for (const q of [-26, 0, 26]) seg(q, -72, q, 0, GOLD, 0.6, 1.4); for (const q of [-49, -23]) seg(-51, q, 51, q, GOLD, 0.6, 1.4); }); light(x, y, 12, LAMP, 1);
      for (const e of [0.2, 0.7]) { const u = mod(now * 0.6 + e, 1); ell(x + 18, y - 4 + u * 16, 1.8, 2.8); fill(`rgba(120,180,240,${1 - u})`); }
    },

    road({ s, now }) {
      const F = 84, k = ease(cl(s / 7.4)); sky(1); plane(F); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, F + 10, z, now);
      // 弯弯曲曲一直到天边的路，越远越细；走到最后，光停下，只剩一个空圈
      const C = Array.from({ length: 61 }, (_, n) => { const u = n / 60, d = (1 - u) ** 2; return [200 + Math.sin(u * 9.5) * (12 + 125 * d ** 0.8) * (1 - u * 0.5), F + 6 + 196 * d]; }), W = (n) => 2 + 21 * (1 - n / 60) ** 1.8; path([...C.map(([x, y], n) => [x - W(n), y]), ...C.map(([x, y], n) => [x + W(n), y]).reverse()]); g.closePath(); fill('#33416a'); ink(PALE, 0.7, 1.1);
      const e = k * 0.9, r = lerp(11, 4, e), [x, y] = along(C, 0.06 + e * 0.9); for (let n = 0; n < 40; n++) { const u = 0.02 + n / 42; if (u < 0.04 + e * 0.9) { const [a, b] = along(C, u); ell(a, b, 2.6 * (1 - u) + 0.8, 1.6 * (1 - u) + 0.5); fill(`rgba(${GOLD},0.9)`); } } const end = ramp(s, 6.6, 7.8); dim(1 - end, () => { glow(x, y - r * 2.6, r * 7, r * 6, GOLD, 0.7); g.beginPath(); g.roundRect(x - r * 1.7, y - r * 4.4, r * 3.4, r * 2.5, r * 0.4); fill('#8a6a2c'); ink(GOLD, 1, 1.4); light(x, y - r, r, LAMP, 1); }); glow(200, F - 6, 44, 34, GOLD, 0.3 + 0.35 * end); ring(...[C[60][0], F - 6], 9, LAMP, 0.35 + 0.65 * end, 1.8);
    },

    stairs({ s, now }) {
      const F = 236, X = [72, 200, 328], Y = [196, 164, 132], u = cl((s - 1.6) / 4.8) * 2, i = Math.min(1, Math.floor(u)), t = ease(cl(u - i)), on = [1, ramp(s, 3.4, 4.6), ramp(s, 6, 7.6)]; room(F, now); for (const [n, x] of X.entries()) block(x, Y[n], 62, F + 10, on[n] > 0.5 ? GOLD : PALE);
      // 三级：诗（竹简和歌声），礼（笔直的一根线和鼎），音乐（钟和磬）；一点光一级一级上去，越来越亮
      slips(28, Y[0], 44, 32, 1); wave(34, Y[0] - 44, 112, Y[0] - 64, now, GOLD, 0.95, ramp(s, 0.2, 1.6), 6); ding(168, Y[1], 1.05); seg(200, Y[1] - 82, 200, Y[1], GOLD, 0.35 + 0.65 * on[1], 3); rack(286, 372, Y[2] - 72, Y[2]); for (const [n, x] of [300, 322].entries()) zhong(x, Y[2] - 72, 24 - n * 4, on[2]); qing(350, Y[2] - 72, 12, on[2]); for (let n = 0; n < 2; n++) if (u > n + 0.4) light(X[n] + 26, Y[n] - 12, 6, LAMP, 0.3);
      const x = lerp(X[i] + 26, X[i + 1] + (i ? 6 : 26), t), y = lerp(Y[i], Y[i + 1], t) - 14 - Math.sin(Math.PI * t) * 24, r = 8 + u * 2.2; glow(x, y, 30 + 34 * u, 28 + 26 * u, GOLD, 0.6); light(x, y, r, LAMP, 1); light(x, y, r, GOLD, cl(0.2 + u * 0.4)); if (on[2] > 0.5) ring(x, y, r * 1.6, GOLD, on[2], 1.6);
    },

    follow({ s, now }) {
      const Y = 214, k = ease(cl(s / 7)), a = ramp(s, 1.4, 4); sky(1); plane(124); for (const [x, z] of [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]]) tree(x, 134, z, now); track([[L, Y], [R, Y]], 50);
      // 百姓跟着前面那盏灯，一步一步走得好好的；为什么走这条路，是天上那一团，隔着云，看不清
      const x = 236 + k * 90; steps([[-60, Y + 8], [x - 14, Y + 8]], 1, 40, GOLD, 0.8); king(x, Y - 12, 9.5); seg(x + 17, Y + 6, x + 17, Y - 34, GOLD, 1, 2); glow(x + 17, Y - 42, 50, 46, ORA, 0.7); light(x + 17, Y - 40, 5, GOLD, 1); for (let n = 0; n < 6; n++) person(x - 40 - n * 32, Y - 8 + (n % 2) * 9, 8, 0);
      dim(0.75, () => { path(Array.from({ length: 120 }, (_, n) => { const t = n / 119 * TAU; return [150 + Math.sin(t * 5 + 0.4) * 42 + Math.sin(t * 8) * 14, 66 + Math.cos(t * 6) * 22 + Math.cos(t * 9 + 1) * 9]; })); ink(GOLD, 0.8, 1.5); }); for (const [q, y, w] of [[106, 80, 27], [146, 88, 34], [190, 78, 29], [168, 60, 24], [126, 58, 22]]) { ell(q + Math.sin(now * 0.4) * 3, y, w + 1.2, w * 0.52 + 1.2); fill(`rgba(${PALE},${0.8 * a})`); } for (const [q, y, w] of [[106, 80, 27], [146, 88, 34], [190, 78, 29], [168, 60, 24], [126, 58, 22]]) { ell(q + Math.sin(now * 0.4) * 3, y, w, w * 0.52); fill(`rgba(28,40,74,${a})`); }
      for (let n = 0; n < 6; n += 2) { const q = x - 40 - n * 32; dash(() => line([[q, Y - 26], [lerp(q, 150, 0.8), 112]], a, LAMP, 0.7, 1.3), [3, 5]); }
    },

    dare({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 2.8), go = ramp(s, 3, 4.6), z = ramp(s, 4.4, 5.6); stage(now, F, [[-200, 1.9], [-340, 1.5], [610, 1.9], [740, 1.5]]); hut(70, F, 1.5, 0); bowl(120, F + 26, 11, 0); hut(316, F, 1.6, 1);
      // 左边是他的破屋和空碗；他越想越气，提着戈冲到别人家，罐子砸碎，粮食撒了一地
      for (const [a, b, c, d] of [[46, -50, 58, -38], [84, -58, 78, -42]]) seg(a, F + b, c, F + d, '8,12,26', 1, 4); if (z < 0.5) { jar(254, F + 22, 30, 1); } else shards(256, F + 24); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 30]; ell(258 + (a - 0.5) * 70 * z, F + 24 + b * 14 * z, 2, 1.3, c * 3); if (z > 0.1) fill('#ffe2a0'); }
      const x = lerp(122, 218, go), y = F - 4; glow(x, y, 54 * k, 50 * k, RED, 0.6 * k); light(x, y, 11, LAMP, 1); light(x, y, 11, RED, 0.85 * k); K.rage(x, y - 5, k); ge(x + 15, y + 20, 62, lerp(0, 0.5, go), RED, 1); if (z > 0.1) for (const [e, f] of [[-0.9, 22], [-0.4, 27], [0.1, 22]]) seg(254 + Math.cos(e - 0.8) * f * 0.7, F + 4 + Math.sin(e - 0.8) * f * 0.7, 254 + Math.cos(e - 0.8) * f * 1.4, F + 4 + Math.sin(e - 0.8) * f * 1.4, RED, z, 1.8);
    },

    corner({ s, now }) {
      const F = 108, k = ramp(s, 0.3, 3), z = ramp(s, 3.8, 5.4); sky(0.8); plane(F); path([[L, 74], [62, 74], [62, 256], [L, 256]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.95, 1.6); for (let q = 90; q < 256; q += 16) seg(L, q, 60, q, PALE, 0.2, 0.7); seg(L, 74, 68, 74, PALE, 1, 4);
      // 背后是墙，大家举着戈围上来，越逼越紧，没有路可退；他一下子冲出来，把人都撞散
      const X = lerp(90, 300, z), Y = 176; if (z > 0.02) { const q = g.createLinearGradient(80, 0, X, 0); q.addColorStop(0, `rgba(${RED},0)`); q.addColorStop(1, `rgba(${RED},0.6)`); path([[80, Y - 5], [X, Y - 15], [X, Y + 15], [80, Y + 5]]); g.closePath(); g.fillStyle = q; g.fill(); }
      for (const [n, [x, y]] of [[196, 126], [226, 148], [240, 176], [226, 206], [196, 230], [290, 134], [310, 176], [290, 220]].entries()) { const e = y < Y ? -1 : y > Y ? 1 : n % 2 ? 1 : -1, px = lerp(x + 40, x - 32, k) + z * (18 + RND[n][0] * 34), py = y + e * z * (14 + RND[n + 9][0] * 16) + (y === Y ? e * z * 26 : 0); light(px, py, 8.5, LAMP, 1); const a = Math.atan2(Y - y, 90 - x), h = 34; seg(px + Math.cos(a) * 12, py + Math.sin(a) * 12, px + Math.cos(a + z * 1.7 * e) * h, py + Math.sin(a + z * 1.7 * e) * h, z > 0.4 ? COLD : LAMP, 0.95, 2); }
      glow(X, Y, 50 + 44 * z, 44 + 36 * z, RED, 0.65); light(X + (z < 0.05 ? Math.sin(now * 14) * k * 1.2 : 0), Y, lerp(11, 8, k) + 7 * z, RED, 1); K.rage(X, Y - 5, z);
    },

    proud({ s, now }) {
      const F = 206, k = ramp(s, 1, 3.6), z = ramp(s, 4, 6.6), a = 1 - 0.62 * z; room(F, now);
      dim(a, () => { for (const x of [64, 118, 288, 344]) glow(x, F - 24, 44, 40, GOLD, 0.55 * (1 - z)); for (let n = 0; n < 3; n++) roll(48, F + 2 - n * 12, 18); slips(28, F - 36, 38, 26, 1); rack(92, 134, F - 58, F + 2); zhong(113, F - 58, 34, 0.6); at(276, F - 26, 0, () => { bow(0, 0, 1); arrow(26, 0, 1, 0, 32); }); ding(344, F + 2, 1.35, 1); });
      // 台子一层一层垫高，他高高在上；钱袋的口扎得死死的；周围那些才能一样样暗下去
      const h = 14 + 74 * k; block(200, F + 2 - h, 34, F + 2, RED); light(200, F - 14 - h, 11 + 4 * k, COLD, 1); ring(200, F - 14 - h, 20 + 5 * k, RED, k, 2);
      at(200, 252, 0, () => { g.beginPath(); g.moveTo(-5, -30); g.bezierCurveTo(-34, -20, -30, 4, -16, 6); g.lineTo(16, 6); g.bezierCurveTo(30, 4, 34, -20, 5, -30); g.closePath(); fill('#5a4428'); ink(GOLD, 1, 1.5); path([[-5, -30], [-13, -40], [0, -36], [13, -40], [5, -30]]); g.closePath(); fill('#5a4428'); ink(GOLD, 1, 1.4); for (let n = 0; n < 3; n++) seg(-7, -31 + n * 2.6, 7, -31 + n * 2.6, RED, k, 2); }); for (const x of [140, 260]) light(x, 244, 7, LAMP, 0.7);
    },

    years({ s, now }) {
      const F = 200, u = cl((s - 0.3) / 7) * 3, n = Math.min(3, Math.floor(u + 0.001)), t = mod(Math.min(u, 2.86), 1); stage(now, F, FAR.slice(0, 3));
      // 树绿了又黄、黄了又落，三回；读完的竹简一年一堆。右边的粮堆一直在那里，路上没有脚印，他没有往那边看
      const X = 236; for (const [a, b, c, d, w] of [[0, 0, 0, -62, 6], [0, -40, -30, -72, 3], [0, -48, 30, -80, 3], [0, -60, -10, -98, 2.4]]) seg(X + a, F + 4 + b, X + c, F + 4 + d, BARK, 1, w); const G = ramp(t, 0.3, 0.6), D = ramp(t, 0.6, 0.95), H = ramp(t, 0, 0.16); for (let m = 0; m < 60; m++) { const [a, b, c, d] = RND[m + 60], r = Math.sqrt(a), x = X + Math.cos(b * TAU) * r * 46, y = F - 76 + Math.sin(b * TAU) * r * 34, f = cl(D * 2.2 - c * 1.2); ell(x + Math.sin(f * 6 + m) * 8 * f, lerp(y, F + 8 + d * 18, f), 5 * H, 3.2 * H, a * 6); fill(`rgb(${lerp(70, 226, G)},${lerp(140, 160, G)},${lerp(110, 60, G)})`); }
      dash(() => seg(170, 244, 318, 244, PALE, 0.55, 1.6), [6, 6]); hall(354, F, 0.5, 0.8); grain(348, 252, 34);
      glow(98, F - 30, 100, 76, GOLD, 0.55); mat(98, F + 24, 56); desk(98, F - 2, 42, 20); slips(66, F - 2, 58, 24, 1); person(98, F - 42, 11.5, 0.5); for (let m = 0; m < 3; m++) for (let q = 0; q < 3; q++) if (u > m + (q + 1) / 3.3) roll(38 + m * 44, 258 - q * 11, 18);
    },

    hold({ s, now }) {
      const F = 96, k = ease(cl(s / 7)); sky(0.8); plane(F); glow(200, F, 130, 56, GOLD, 0.8); path([[193, F], [207, F], [262, 310], [138, 310]]); g.closePath(); fill('#7a6334'); ink(GOLD, 1, 2);
      // 风从两边横着刮过来，树都弯了；他走在金路当中，护着手里的书，一步不离开
      for (const [x, y, z] of [[70, 150, 1], [330, 150, 1], [30, 214, 1.5], [372, 214, 1.5], [-90, 190, 1.5], [490, 190, 1.5], [-230, 170, 1.4], [630, 170, 1.4]]) at(x, y, 0.26 + Math.sin(now * 3 + x) * 0.05, () => tree(0, 0, z, now)); for (let n = 0; n < 20; n++) { const q = mod(now * 0.55 + n * 0.37, 1), x = lerp(-300, 640, q), y = 112 + (n * 47) % 140; path(Array.from({ length: 9 }, (_, m) => [x + m * 8, y + Math.sin(m * 0.8 + n) * 3])); ink(LAMP, 0.6 * Math.sin(Math.PI * q), 1.3); }
      const y = lerp(238, 160, k), r = lerp(15, 11, k); for (let n = 0; n < 9; n++) { const q = 284 - n * 13; if (q > y + 24) { ell(200 + (n % 2 ? 7 : -7), q, 2.6, 4); fill(`rgba(${SHELL},0.9)`); } } sage(200, y, r, now); g.beginPath(); g.arc(200, y, r * 2.5, Math.PI * 0.72, Math.PI * 1.28); ink(GOLD, 0.95, 2.6); slips(200 + r * 1.3, y + r + 4, 18, r * 1.4, 1);
    },

    avoid({ s, now }) {
      const F = 156, a = ramp(s, 0.3, 2.2), b = ramp(s, 2.2, 3.6), c = ramp(s, 3.6, 5.2), d = ramp(s, 5.2, 7.2); stage(now, F, [[-200, 1.9], [-340, 1.5], [610, 1.9], [740, 1.5]]);
      const wall = (x, rot, col) => at(x, F + 2, rot, () => { const P = [[-56, 0], [-56, -52]]; g.beginPath(); g.rect(-56, -52, 112, 52); fill('#222d4a'); ink(col, 0.95, 1.6); for (let q = -44; q < 0; q += 9) seg(-55, q, 55, q, PALE, 0.22, 0.7); g.beginPath(); g.rect(-13, -30, 26, 30); fill('#070b18'); ink(col, 0.95, 1.4); path([[-64, -52], [-52, -68], [52, -68], [64, -52]]); g.closePath(); fill('#1b2747'); ink(PALE, 0.95, 1.3); });
      // 左：城墙歪了，裂开，石头往下掉；右：城里打起来。他走到门口都转身走开，另走中间的路
      wall(82, -0.1 + Math.sin(now * 5) * 0.006, PALE); for (const [x, q] of [[52, 0], [106, 5]]) { path([[x, F - 60 + q], [x + 8, F - 42], [x - 3, F - 28], [x + 7, F - 6]]); ink('8,12,26', 1, 4); path([[x + 2, F - 60 + q], [x + 10, F - 42], [x - 1, F - 28], [x + 9, F - 6]]); ink(RED, 0.9, 1.1); } for (let n = 0; n < 4; n++) { const u = mod(now * 0.5 + n / 4, 1); g.beginPath(); g.rect(24 - n * 7 , F - 50 + u * 54, 7, 5); fill(`rgba(120,134,170,${1 - u * 0.6})`); }
      wall(318, 0, PALE); glow(318, F - 14, 84, 50, RED, 0.6); for (const [x, e] of [[282, 1], [354, -1]]) { const q = x + Math.sin(now * 5 + x) * 4; light(q, F - 6, 9, RED, 1); at(q + e * 9, F + 6, 0, () => { g.scale(e, 1); ge(0, 0, 52, 0.42 + Math.sin(now * 6 + x) * 0.12, RED); }); }
      path([[186, F], [214, F], [250, 310], [150, 310]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1.2); const M = [200, 236], A = [112, 196], Z = [288, 196], q = (p, r, u) => [lerp(p[0], r[0], u), lerp(p[1], r[1], u)]; steps([M, A], a, 9, GOLD, 0.7); steps([M, Z], c, 9, GOLD, 0.7);
      const [x, y] = d > 0 ? q(Z, M, d) : c > 0 ? q(M, Z, c) : b > 0 ? q(A, M, b) : q(M, A, a); sage(x, y, 11.5, now);
    },

    hide({ s, now }) {
      const F = 170, a = ramp(s, 0.4, 3), b = ramp(s, 3.6, 6.4); sky(0.9); plane(F - 30); g.fillStyle = 'rgba(5,8,18,0.72)'; g.fillRect(200, -400, 700, 1000);
      // 左：天亮了，家家点着灯，他从屋里走出来做事；右：天是黑的，他退进山里，关在小屋里读书
      g.save(); g.beginPath(); g.rect(-900, -400, 1100, 1000); g.clip(); K.dawn(0.55); g.fillStyle = LAND; g.fillRect(L, F - 30, R - L, 600); hills(F - 30, L, R, 0.9); for (const [x, y, z] of [[30, F, 0.8], [166, F, 0.8], [-60, F + 6, 1], [-170, F + 10, 1.1], [-290, F, 1]]) hut(x, y, z, 1); hall(98, F, 0.62); g.restore();
      path([[88, F], [108, F], [142, 310], [54, 310]]); g.closePath(); fill('#7a6334'); ink(GOLD, 0.9, 1.6); { const y = lerp(F + 6, 236, a); glow(98, y, 74 * a, 60 * a, GOLD, 0.8); sage(98, y, lerp(7, 13, a), now); }
      mount(256, 74, 90, F + 34, COLD, 0.05); mount(366, 88, 96, F + 34, COLD, 0.05); mount(500, 70, 110, F + 34, COLD, 0.05); mount(660, 84, 120, F + 34, COLD, 0.05); for (const [x, y, z] of [[236, F + 46, 1.3], [380, F + 50, 1.4], [440, F + 46, 1.3]]) tree(x, y, z, now, 0.7); hut(314, F + 62, 1.25, 0.12 + 0.5 * b); { const x = lerp(238, 314, b), y = lerp(248, F + 52, b); steps([[232, 256], [300, F + 70]], b, 8, COLD, 0.5); dim(1 - ramp(b, 0.8, 1), () => sage(x, y, 9, now)); if (b > 0.85) glow(314, F + 50, 40, 30, GOLD, 0.5); } seg(200, -400, 200, 600, PALE, 0.4, 1);
    },

    shame({ s, now }) {
      const F = 170, a = ramp(s, 0.6, 3), b = ramp(s, 3.6, 6.2); stage(now, F, []); g.fillStyle = 'rgba(5,8,18,0.6)'; g.fillRect(200, -400, 700, 1000);
      // 左：家家亮着灯、粮食满仓，他一个人缩在破席上，空着碗；右：屋子塌的塌、黑的黑，他一个人坐在金器堆上。两边身上都有一圈红，是耻辱
      for (const [x, y, z] of [[28, F, 0.85], [168, F, 0.85], [-60, F + 6, 1], [-170, F + 10, 1.1], [-290, F, 1]]) hut(x, y, z, 1); hall(98, F, 0.68); for (const x of [30, 166]) grain(x, F + 28, 20); mat(98, 250, 30, COLD, 0.9); bowl(138, 256, 10, 0); glow(98, 230, 44, 40, RED, 0.4 * a); light(98, 232, 10, LAMP, 0.95); ring(98, 232, 17, RED, a, 2.4);
      for (const [x, y, z, r] of [[232, F, 0.95, -0.16], [372, F, 0.95, 0.18], [450, F + 6, 1.1, -0.12], [560, F + 8, 1.1, 0.15], [680, F, 1, -0.1]]) at(x, y, r, () => { hut(0, 0, z, 0, 0.8); path([[-14, -40], [-4, -28], [6, -40]]); ink('8,12,26', 1, 5); }); block(302, 226, 40, 256, GOLD); for (const x of [252, 352]) ding(x, 256, 1.2); for (const x of [250, 354]) light(x, F + 24, 5.5, COLD, 0.55); glow(302, 206, 50, 46, RED, 0.4 * b); light(302, 208, 12, LAMP, 1); ring(302, 208, 20, RED, b, 2.4); seg(200, 30, 200, 270, PALE, 0.45, 1);
    },

    post({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 2.6) * (1 - ramp(s, 3.4, 5)), z = ramp(s, 4.6, 7); room(F, now); g.beginPath(); g.rect(194, 44, 12, F - 40); fill('#33416a'); ink(PALE, 0.95, 1.4);
      // 右边是别人的案子，位子空着，竹简摊在那里；他的手伸过去一点就收回来，只做自己案上的事
      desk(296, F - 6, 58, 24); slips(262, F - 6, 66, 26, 0.15); mat(296, F + 30, 56, PALE); dash(() => ring(296, F - 48, 14, KING, 1, 2), [5, 4]);
      line(bez(116, F - 46, 180, 70, 262, F - 32, 24), k, GOLD, 0.95, 2.2); glow(104, F - 34, 110, 80, GOLD, 0.35 + 0.35 * z); mat(104, F + 30, 56); desk(104, F - 6, 58, 24); slips(68, F - 6, 70, 26, 0.3 + 0.7 * z); sage(104, F - 48, 13, now);
    },

    music({ s, now }) {
      const F = 206, a = ramp(s, 0.3, 2.2), k = ramp(s, 3, 5.4), z = ramp(s, 5, 7.6); room(F, now); rack(24, 166, 78, F - 28); for (let n = 0; n < 4; n++) zhong(42 + n * 24, 78, 40 - n * 6, k * (0.6 + 0.4 * Math.sin(now * 3 + n))); for (const [n, x] of [134, 154].entries()) qing(x, 78, 11 - n, k * (0.6 + 0.4 * Math.sin(now * 3 + 4 + n)));
      // 先是太师挚一个人起头，后来钟、磬、琴瑟一起响；一道道声音全流进孔子的光里，满得溢出来
      se(76, F + 22, 48); mat(150, F + 26, 20, PALE); person(146, F + 4, 9.5); for (const [n, [x, y, q]] of [[150, F - 8, 0], [76, F + 12, 0.1], [54, 118, 1], [100, 108, 1], [154, 100, 1]].entries()) wave(x, y, 300, F - 34, now + n, n % 2 ? GOLD : LAMP, 0.9, q === 1 ? k : a * (q ? k : 1), 6);
      glow(312, F - 34, 60 + 80 * z, 54 + 70 * z, GOLD, 0.45 + 0.4 * z); mat(312, F + 6, 40); sage(312, F - 34, 14, now); rays(312, F - 34, 32, 32 + 12 * z, 16, GOLD, z, now * 0.2);
    },

    odd({ s, now }) {
      const F = 200, X = [66, 200, 334], a = X.map((_, n) => ramp(s, 0.4 + n * 2, 2.4 + n * 2)), Y = F - 14; room(F, now); panes([133, 267]);
      // 狂妄：高高站着，走的路却是弯来绕去的
      block(66, Y - 62, 22, F + 6, RED); light(66, Y - 78, 13, LAMP, 1); line(Array.from({ length: 40 }, (_, n) => [66 + Math.sin(n * 0.3) * (12 + n * 0.8), F + 6 + n * 1.45]), a[0], '120,60,60', 0.8, 9); steps(Array.from({ length: 40 }, (_, n) => [66 + Math.sin(n * 0.3) * (12 + n * 0.8), F + 6 + n * 1.45]), a[0], 15, SHELL, 1);
      // 无知，灯没点着；还把东西藏在身后
      lamp(166, F + 6, 58, 0, now); light(200, Y - 4, 11, COLD, 0.85); mat(204, F + 14, 44, PALE); { const x = lerp(258, 228, a[1]); jar(x, F + 10, 28, 1); ding(x - 1, F + 44, 0.01); } dash(() => { g.beginPath(); g.rect(212, F - 26, 34, 42); ink(RED, a[1], 1.8); }, [5, 4]);
      // 看着诚恳，光很柔；拿出来的木契，两半的齿对不上
      glow(334, F + 24, 56, 40, GOLD, 0.45); light(334, F + 30, 11, LAMP, 1); { glow(334, Y - 35, 26, 50, RED, 0.8 * a[2]); const o = lerp(20, 5, a[2]), q = Math.sin(now * 5) * 0.8 * a[2]; for (const e of [-1, 1]) { const x = 334 + e * (o + 6) + q * e, t = Y - 66, z = e < 0 ? [6, -6, 6, -6] : [6, 6, -6, 6]; path([[x + e * 24, t], [x, t], ...z.flatMap((w, n) => [[x + w, t + 8 + n * 15], [x, t + 15 + n * 15]]), [x + e * 24, t + 62]]); g.closePath(); fill('#6a4c30'); ink(GOLD, 1, 1.6); } }
    },

    chase({ s, now }) {
      const Y = 206, k = ramp(s, 0.2, 2); sky(1); plane(120); const sh = mod(now * 60, 180); for (let n = -3; n < 8; n++) tree(n * 180 - sh, 132, 1.3, now); track([[L, Y + 8], [R, Y + 8]], 44);
      // 他跑着追，前面的竹简总是快一步；怀里抱着的，又一片一片从身后掉下去
      const x = 176; for (let n = 0; n < 6; n++) slip(268 + n * 20 + Math.sin(now * 2 + n) * 4, 128 - n * 7 + Math.sin(now * 2.6 + n * 1.3) * 8, 8, 34, 1, 0.5 + Math.sin(now * 2 + n) * 0.2); line(bez(x + 14, Y - 24, 220, 160, 256, 136, 12), k, GOLD, 0.8, 1.6);
      glow(x, Y - 14, 70, 60, GOLD, 0.6); sage(x, Y - 14 - Math.abs(Math.sin(now * 5)) * 4, 13, now); for (let n = 0; n < 3; n++) seg(x - 26, Y - 26 + n * 11, x - 42, Y - 26 + n * 11, GOLD, 0.8, 1.8); for (let n = 0; n < 5; n++) { const u = mod(now * 0.35 + n / 5, 1); slip(x - 30 - u * 130, lerp(Y - 40, Y + 16, Math.min(1, u * 1.9) ** 2), 8, 26, 0.7 * (1 - u), -0.4 - Math.min(1, u * 1.9) * 1.1); }
    },

    lofty({ s, now }) {
      const F = 196, k = ramp(s, 0.6, 4.6); stage(now, F, []); mount(200, 84, 150, F + 4); glow(200, 70, 100, 60, KING, 0.5);
      // 两位君主在最高处，坐的是草席；金色的东西全往下流，流到家家户户，没有一条往上流给自己
      for (const e of [-1, 1]) { mat(200 + e * 36, 84, 20, SHELL); king(200 + e * 36, 66, 9.5); } for (const [n, [x, y, z]] of [[40, 226, 1], [120, 244, 1.05], [200, 236, 1], [280, 244, 1.05], [360, 226, 1], [-50, 236, 1.1], [450, 236, 1.1], [-160, 226, 1.1], [560, 226, 1.1], [-280, 236, 1.2], [690, 236, 1.2]].entries()) { const u = cl(k * 1.4 - (n % 5) * 0.08), P = bez(200 + (x < 200 ? -30 : x > 200 ? 30 : 0), 92, lerp(200, x, 0.8), 120, x, y - 44, 18); line(P, u, GOLD, 0.7, 1.6); flow(P, now + n * 0.2, u, GOLD, 2, 2.2); hut(x, y, z, u); }
    },

    sky({ s, now }) {
      const F = 216, k = ramp(s, 0.8, 5.4); stage(now, F, [], 1);
      // 天是一整个大圆顶；尧的光一点点张开，最后和天一样大
      const D = 176; g.beginPath(); g.arc(200, F, D, Math.PI, TAU); ink(LAMP, 0.95, 2.2); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + F); g.clip(); const r = 26 + (D - 28) * k; { const q = g.createRadialGradient(200, F, 0, 200, F, r); q.addColorStop(0, `rgba(${KING},0.6)`); q.addColorStop(0.75, `rgba(${KING},0.22)`); q.addColorStop(1, `rgba(${KING},0.32)`); g.beginPath(); g.arc(200, F, r, 0, TAU); g.fillStyle = q; g.fill(); } g.beginPath(); g.arc(200, F, r, Math.PI, TAU); ink(KING, 1, 2.6); g.restore(); mat(200, F + 10, 44); king(200, F - 16, 14); for (const x of [50, 350]) hut(x, F + 32, 0.8, k);
    },

    vast({ s, now }) {
      const F = 150, k = ramp(s, 0.2, 2.6), a = ramp(s, 2.8, 5.4); stage(now, F, []); 
      // 恩德像一大片光照下来，家家都在里面；百姓开口想称赞，声音升到半路就没了
      { const q = g.createLinearGradient(0, -60, 0, 300); q.addColorStop(0, `rgba(${GOLD},${0.2 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.1 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1000); } mount(200, 96, 66, F + 4); king(200, 76, 13); for (const [x, z] of [[30, 1], [104, 0.9], [296, 0.9], [370, 1], [-60, 1.1], [-170, 1.1], [-290, 1.1], [470, 1.1], [580, 1.1], [700, 1.1]]) hut(x, F + 6, z, 1);
      for (const [n, x] of [48, 124, 200, 276, 352, -40, -130, 440, 530].entries()) { const y = 240 + (n % 2) * 8; mat(x, y + 12, 19, PALE, 0.7); light(x, y, 8, LAMP, 1); blank(x, y - 11, 21, cl(a * 1.5 - (n % 5) * 0.12)); }
    },

    works({ s, now }) {
      const F = 206, a = ramp(s, 0.3, 2.4), b = ramp(s, 2.6, 5.4); stage(now, F); mount(200, 118, 88, F + 4, GOLD); glow(200, 100, 190 * b, 130 * b, GOLD, 0.75 * b); rays(200, 96, 34, 34 + 24 * b, 20, GOLD, b, now * 0.1); king(200, 100, 14);
      // 高高的功业是山；两边是他定下的礼（鼎）和乐（钟）
      for (const [x, z] of [[64, 1], [336, 1]]) glow(x, F - 16, 70 * a, 60 * a, GOLD, 0.55); dim(0.35 + 0.65 * a, () => { ding(64, F + 26, 2); rack(292, 380, F - 58, F + 26); for (const [n, x] of [308, 336, 364].entries()) zhong(x, F - 58, 38 - n * 5, a); });
    },

    five({ s, now }) {
      const F = 128, k = cl((s - 0.4) / 5.6) * 5; sky(1); plane(F); const P = [[56, 178], [108, 232], [200, 246], [292, 232], [344, 178]];
      // 五位大臣各去一方，走到哪里，哪里的灯就亮
      block(200, 136, 40, 168, GOLD); mat(200, 136, 28); king(200, 116, 12.5); for (const [n, [x, y]] of P.entries()) { const u = ease(cl(k - n)); glow(x, y, 60 * u, 42 * u, GOLD, 0.6 * u); hut(x - 21, y + 10, 0.58, u); hut(x + 21, y + 13, 0.58, u); line([[200, 150], [x, y - 12]], u, GOLD, 0.7, 1.5); light(lerp(200, x, u), lerp(150, y - 8, u), 7.5, KING, 1); } for (const [n, x] of [-50, -150, -260, 450, 550, 670].entries()) hut(x, 190 + (n % 2) * 30, 0.95, cl(k - 4)); 
    },

    ten({ s, now }) {
      const F = 200, k = cl((s - 0.3) / 4.2), z = ramp(s, 5, 7); room(F, now); block(200, F - 48, 48, F + 4, GOLD); mat(200, F - 48, 34); king(200, F - 74, 14);
      // 武王面前十位大臣；孔子数的时候，九位身上有了金圈，那一位妇女没有算进去
      const P = [[42, 214], [84, 234], [130, 246], [178, 252], [226, 252], [272, 246], [316, 234], [358, 214], [94, 190], [306, 190]]; for (const [n, [x, y]] of P.entries()) { const u = cl(k * 11 - n), w = n === 6; mat(x, y + 13, 17, w ? PINK : PALE, 0.8 * u); light(x, y, 9, w ? PINK : KING, u); if (!w) ring(x, y, 14, GOLD, cl(z * 2 - n * 0.1), 2); }
    },

    thirds({ s, now }) {
      const a = cl((s - 0.4) / 3) * 6, k = ramp(s, 4.4, 7); sky(1); plane(76); const Q = (i, j) => { const y = 96 + j * 52, w = 74 + j * 14; return [200 + (i - 1.5) * w, y]; };
      // 九块地，六块一块一块成了周的（金）；周文王却还是把光送到商朝的宫室去
      const T = [[0, 2], [0, 1], [1, 2], [0, 0], [1, 1], [2, 2]]; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const n = T.findIndex(([x, y]) => x === i && y === j), u = n < 0 ? 0 : cl(a - n), P = [Q(i, j), Q(i + 1, j), Q(i + 1, j + 1), Q(i, j + 1)].map(([x, y], m) => [x + (m === 0 || m === 3 ? 2.5 : -2.5), y + (m < 2 ? 2.5 : -2.5)]); path(P); g.closePath(); fill('#1c2748'); if (u > 0) fill(`rgba(${GOLD},${0.38 * u})`); ink(u > 0.3 ? GOLD : KING, u > 0.3 ? 0.95 : 0.6, 1.4); }
      hall(290, 136, 0.62); king(290, 118, 7.5); glow(108, 206, 60, 50, GOLD, 0.6); light(108, 206, 13, KING, 1); mat(108, 228, 32); const P = bez(116, 192, 168, 96, 272, 118, 22); line(P, k, GOLD, 1, 2.6); flow(P, now, k, GOLD, 4, 3);
    },

    meal({ s, now }) {
      const F = 200, k = cl((s - 0.8) / 4.6); room(F, now); panes([168]);
      // 左：自己只有小半碗；右：供桌上一样一样摆满
      mat(84, F + 34, 46, COLD); glow(84, F - 2, 60, 54, KING, 0.4); light(84, F, 13, KING, 1); band(84, F - 26, 13.5); bowl(130, F + 34, 13, 0.18); desk(284, F - 2, 100, 30); glow(284, F - 34, 130 * k, 74 * k, GOLD, 0.6 * k); for (const [n, [x, f]] of [[284, 0], [230, 1], [338, 1], [200, 2], [368, 2]].entries()) { const u = ease(cl(k * 6 - n)); if (u > 0) dim(u, () => { const y = F - 2 - (1 - u) * 14; if (f === 0) ding(x, y, 1.3, 1); else if (f === 1) dou(x, y, 1.35); else jar(x, y, 34, 1); }); }
      for (const e of [-1, 0, 1]) line(Array.from({ length: 18 }, (_, m) => [284 + e * 9 + Math.sin(m * 0.5 - now * 1.5 + e) * (2 + m * 0.4), F - 64 - m * 4.6]), ramp(s, 4.6, 6.4), LAMP, 0.75, 1.6);
    },

    robe({ s, now }) {
      const F = 214, k = ramp(s, 1, 5); room(F, now); panes([150]);
      const cloth = (x, w, y, h, c, l) => { path([[x - w, y], [x + w, y], [x + w * 1.04, y + h], [x - w * 1.04, y + h]]); g.closePath(); fill(c); ink(l, 1, 1.8); }, bar = (a, b, y) => { for (const x of [a, b]) seg(x, F + 2, x, y - 8, BARK, 1, 3); seg(a - 6, y, b + 6, y, BARK, 1, 3.4); };
      // 左：自己平常的衣料，破了洞、磨毛了边；右：祭祀用的礼服和礼帽，一道一道花纹绣上去
      bar(30, 128, 92); path([[50, 92], [110, 92], [113, 166], [106, 163], [100, 168], [90, 164], [82, 166], [72, 156], [64, 163], [56, 161], [49, 164]]); g.closePath(); fill('#4a4a50'); ink(COLD, 1, 1.5); path([[92, 130], [97, 140], [94, 154], [100, 163], [88, 162], [89, 146]]); g.closePath(); fill('#141d38'); ink(COLD, 0.9, 1); for (const [x, y, w, h] of [[56, 102, 20, 16], [62, 134, 15, 18], [88, 100, 14, 12]]) { g.beginPath(); g.rect(x, y, w, h); fill('#6a5a40'); dash(() => ink(SHELL, 0.95, 1.1), [2.4, 2.4]); }
      glow(258, 138, 110 * k, 96 * k, GOLD, 0.6 * k); bar(182, 296, 82); cloth(240, 46, 82, 108, '#3a2456', GOLD); for (let r = 0; r < 5; r++) if (k > r / 5) { const y = 98 + r * 20, w = 44; seg(240 - w, y + 9, 240 - w + w * 2 * cl(k * 5 - r), y + 9, GOLD, 0.9, 1.4); for (let n = 0; n < 6; n++) if (cl(k * 5 - r) * 6 > n) { const x = 204 + n * 14.4; path([[x, y - 5], [x + 5, y], [x, y + 5], [x - 5, y]]); g.closePath(); fill(r % 2 ? '#c8603c' : '#d8b050'); ink(GOLD, 1, 0.8); } }
      desk(348, 172, 28, 44); path([[332, 172], [364, 172], [361, 147], [335, 147]]); g.closePath(); fill('#3a2456'); ink(GOLD, 1, 1.6); seg(333, 165, 363, 165, GOLD, 1, 2); path([[314, 146], [382, 142], [382, 148], [314, 152]]); g.closePath(); fill('#8a6a2c'); ink(GOLD, 1, 1.5); for (let n = 0; n < 4; n++) for (const [a, b] of [[316, 152], [368, 149]]) { const x = a + n * 4, w = Math.sin(now * 1.8 + n) * 0.8; seg(x, b, x + w, b + 14 * k, SHELL, k, 0.9); for (let m = 1; m < 4; m++) if (k > m / 4) { ell(x + w * m / 4, b + m * 4, 1.5, 1.5); fill('#fff0cc'); } }
      glow(84, 232, 50, 40, KING, 0.4); mat(84, 250, 36, COLD); light(84, 230, 11.5, KING, 1); band(84, 207, 12);
    },

    canal({ s, now }) {
      const F = 108, k = cl((s - 0.4) / 6.4); sky(1); plane(F); hut(58, F + 14, 0.95, 0.35); glow(58, F, 30, 20, ORA, 0.3);
      // 远处是他自己低矮的小屋；眼前一条条水渠挖通，水流到哪里，哪里的田就绿
      const M = [[L, 262], [40, 250], [120, 226], [200, 206], [280, 178], [372, 140], [R, 128]], W = [[[120, 226], [92, 186], [84, 146]], [[200, 206], [178, 166], [166, 134]], [[280, 178], [262, 150], [252, 128]], [[200, 206], [262, 232], [330, 262]], [[280, 178], [350, 200], [430, 222], [R, 240]]];
      for (const [n, [x, y, w, h]] of [[132, 164, 36, 14], [214, 150, 32, 11], [310, 138, 30, 9], [150, 250, 42, 15], [262, 204, 34, 9], [352, 232, 40, 13], [36, 210, 40, 15], [384, 170, 36, 11], [-60, 190, 50, 18], [-190, 200, 60, 20], [500, 180, 50, 16], [630, 190, 60, 18]].entries()) { const u = cl(k * 7 - 1 - n * 0.42); for (let r = 0; r < 3; r++) for (let m = 0; m < 6; m++) { const X = x - w * 0.8 + m * w * 0.32 + r * 3, Y = y - h * 0.6 + r * h * 0.6, z = 3 + 6 * u; for (const e of [-1, 0, 1]) seg(X, Y, X + e * z * 0.5, Y - z, u > 0.3 ? '130,210,140' : '120,104,84', 0.95, 1.3); } }
      const dig = (P, u, w) => { path(P); ink('70,60,50', 0.9, w + 4); path(P); ink('16,22,42', 1, w); const Q = Array.from({ length: 31 }, (_, n) => along(P, n / 30)); if (u > 0.02) { path(part(Q, u)); ink('74,130,196', 1, w - 1.5); for (let m = 0; m < 6; m++) { const t = mod(now * 0.16 + m / 6, 1); if (t < u) { const [x, y] = along(Q, t); seg(x - 5, y, x + 5, y - 1.5, LAMP, 0.8, 1.2); } } } };
      dig([...M].reverse(), cl(k * 1.9), 11); for (const [n, P] of W.entries()) dig(P, cl(k * 6 - 2 - n * 0.7), 6.5); const [x, y] = [lerp(306, 226, cl(k * 1.4)), lerp(150, 176, cl(k * 1.4))]; glow(x, y, 44, 38, KING, 0.5); light(x, y, 10.5, KING, 1); band(x, y - 21, 10.5); { const r = Math.sin(now * 3.2) * 0.2; at(x + 16, y + 14, 0.25 + r, () => { seg(0, 0, 0, -38, BARK, 1, 3); path([[-5, -2], [5, -2], [3.5, 11], [-3.5, 11]]); g.closePath(); fill('#8a6a44'); ink(GOLD, 1, 1.2); seg(-6, -8, 6, -8, BARK, 1, 2.4); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
