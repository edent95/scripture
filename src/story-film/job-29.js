// 《约伯记》第 29 章的画面：约伯回想从前。没有情节，只画他自己举的比方：头上的灯、流油的磐石、城门口的座位、伸到水边的根、等雨的麦田。
// 第 29、30、31 章是连着的一篇话，共用同一个城门口和同一盏灯（jobYard 里的 gate、lamp）：29 章灯亮着，30 章灯灭了，31 章灯还没有亮。
// 谁是哪种光见 job-kit.js：约伯 = 金；别的人 = 蓝白；城里的首领 = 稍大的蓝白；害人的 = 红；上帝 = 上面来的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELIPHAZ, HOLY, RED, jobProps } from './job-kit.js';

export const BEATS = [
  { at: '坐在灰堆上', set: 'heap', dur: 6, p: {} },
  { at: '像从前的月份那样', set: 'back', dur: 7, p: {} },
  { at: '灯照在我头上', set: 'walk', dur: 7.5, p: {} },
  { at: '亲密得像知己', set: 'home', dur: 6, p: { over: 1 } },
  { at: '我的孩子们围绕着我', set: 'home', dur: 6.5, p: { over: 1, kids: 1 } },
  { at: '倒出一条条油河', set: 'oil', dur: 7.5, p: {} },
  { at: '设好我的座位', set: 'seat', dur: 6.5, p: { sit: 1 } },
  { at: '躲到一边', set: 'seat', dur: 6.5, p: { sit: 1, rise: 1 } },
  { at: '用手捂住了嘴', set: 'hush', dur: 6.5, p: {} },
  { at: '搭救了呼求的困苦人', set: 'pit', dur: 8, p: {} },
  { at: '寡妇的心欢呼', set: 'widow', dur: 7.5, p: {} },
  { at: '正直穿在身上', set: 'robe', dur: 7, p: {} },
  { at: '瞎子的眼睛', set: 'guide', dur: 8, p: {} },
  { at: '不认识的人的案子', set: 'case', dur: 7.5, p: {} },
  { at: '打碎不义之人的牙床', set: 'jaw', dur: 7, p: {} },
  { at: '死在自己的窝里', set: 'nest', dur: 8, p: {} },
  { at: '根向着水伸开', set: 'root', dur: 8, p: {} },
  { at: '我的弓在我手里', set: 'bow', dur: 6.5, p: {} },
  { at: '静静地等我出主意', set: 'wait', dur: 7, p: {} },
  { at: '像等春雨', set: 'rain', dur: 8, p: {} },
  { at: '他向他们笑', set: 'smile', dur: 7, p: {} },
  { at: '像君王住在军队中间', set: 'camp', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.home = { over: 0, kids: 0 }; START.seat = { sit: 0, rise: 0 };

export const CLAY = '#6a4c38', CLAYL = '226,182,140', LAND = '#111a33', LEAF = '150,206,186', STONE = '#2b3654', OIL = '236,196,96';
export const RN = (() => { const r = seeded(2931); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;

/** 第 29、30、31 章共用：城门口、灯、泥砖屋、麦子、荆棘、羊、外袍、弓 */
export function jobYard(K) {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K;
  const J = jobProps(K), { glow, dim, ground, bez, part, along } = J;
  const poly = (pts, c, l, a = 0.95, w = 1.2) => { path(pts); g.closePath(); fill(c); if (l) ink(l, a, w); };
  const box = (x, y, w, h, c, l, a = 0.9, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (l) ink(l, a, lw); };
  const night = (F, clear = 0.95) => { sky(clear); hills(F - 2, L, R, 0.85); ground(F); };
  /** 浅口陶灯：一个捏出嘴的碟子，火在嘴上。灯底在 (x, y) */
  const lamp = (x, y, k, lit, now) => {
    if (lit > 0.01) { glow(x + 6 * k, y - 10 * k, 90 * k * lit, 74 * k * lit, ELIPHAZ, 0.55 * lit); }
    at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-15, -10); g.quadraticCurveTo(-12, 0, -4, 0); g.lineTo(5, 0); g.quadraticCurveTo(14, -1, 20, -10); g.quadraticCurveTo(13, -7, 9, -9); g.quadraticCurveTo(-3, -13, -15, -10); g.closePath(); fill(CLAY); ink(CLAYL, 1, 1.3); g.beginPath(); g.ellipse(-3, -9.4, 9, 2, 0, 0, TAU); fill(lit > 0.3 ? '#a8823c' : '#1a1416'); seg(-8, -4, 11, -4, CLAYL, 0.45, 0.8); seg(12, -8, 18, -11, '240,230,210', 0.8, 1.4);
      if (lit > 0.01) { const h = (15 + 1.4 * Math.sin(now * 7) + Math.sin(now * 11)) * lit, q = Math.sin(now * 4.3) * 1.3; g.beginPath(); g.moveTo(15, -11); g.quadraticCurveTo(13.5, -11 - h * 0.45, 18 + q, -11 - h); g.quadraticCurveTo(23, -11 - h * 0.4, 20.5, -11); g.closePath(); fill('#ffd98a'); ink('255,240,200', 0.9, 0.8); } });
  };
  /** 平顶泥砖屋，底边左角 (x, y) */
  const mud = (x, y, w, h, { lit = 1, door = 0.5, dw = 11, a = 1, open = 1 } = {}) => dim(a, () => { box(x, y - h, w, h, '#2b3150', PALE, 0.8); dim(lit * 0.5, () => box(x, y - h, w, h, '#5a4440')); for (let q = 7, m = 0; q < h; q += 7, m++) { seg(x + 2, y - q, x + w - 2, y - q, CLAYL, 0.16, 0.5); } box(x - 3, y - h - 4, w + 6, 5, '#363c5c', PALE, 0.85, 1); for (let q = 6; q < w; q += 11) ell(x + q, y - h + 4, 1.3, 1.3), fill(`rgba(${CLAYL},0.7)`); if (door >= 0) { const dh = Math.min(h * 0.62, dw * 2); box(x + w * door - dw / 2, y - dh, dw, dh, lit > 0.02 ? `rgba(255,206,128,${0.25 + 0.65 * lit * open})` : '#070b17', GOLD, 0.4 + 0.4 * lit, 0.9); box(x + w * door - dw / 2 - 2, y - dh - 3, dw + 4, 3, '#4c3a34', CLAYL, 0.7, 0.7); } });
  /** 城门口：lit 灯亮着多少。地面在 192，约伯的座位在 (118, 192)，灯搁在座位上方的木架上 */
  const F = 192, SEAT = [118, 156];
  const gate = (now, lit = 1, { lampOn = lit, town = lit, clear = 0.95 } = {}) => {
    sky(clear); hills(120, L, R, 0.5);
    for (let n = 0; n < 17; n++) { const [a, b, c] = RN[n], x = L + n * 74 + a * 20, w = 40 + b * 26, h = 30 + c * 34; if (x > 176 && x < 300) continue; mud(x, 110, w, h, { lit: 0, door: -1 }); box(x + w * 0.3, 110 - h + 9, 5, 7, town > 0.02 ? `rgba(255,206,128,${0.85 * town})` : '#070b17', GOLD, 0.25 + 0.4 * town, 0.7); }
    for (const x of [-250, 352, 590]) palm(x, 100, 50, 0.6);
    const wall = (x0, x1, y) => { box(x0, y, x1 - x0, F - y, '#262d48', PALE, 0.8, 1.2); dim(lit * 0.75, () => box(x0, y, x1 - x0, F - y, '#57423f')); g.save(); g.beginPath(); g.rect(x0, y, x1 - x0, F - y); g.clip(); for (let q = y + 9, m = 0; q < F; q += 9, m++) { seg(x0, q, x1, q, CLAYL, 0.17, 0.6); for (let n = 0; n < (x1 - x0) / 17; n++) if (RN[(n * 7 + m * 13) % 400][0] > 0.55) seg(x0 + n * 17 + (m % 2) * 8, q - 9, x0 + n * 17 + (m % 2) * 8, q, CLAYL, 0.22, 0.6); } g.restore(); box(x0 - 2, y - 4, x1 - x0 + 4, 5, '#363c5c', PALE, 0.8, 1); };
    wall(L, 226, 92); wall(274, R, 92);
    box(226, 100, 48, F - 100, '#0a1022'); for (const [x, w, h] of [[228, 17, 30], [247, 13, 38], [259, 15, 26]]) { box(x, 178 - h, w, h, '#1b2442', PALE, 0.45, 0.8); box(x + 5, 178 - h + 8, 4, 6, town > 0.02 ? `rgba(255,206,128,${0.8 * town})` : '#070b17'); } box(226, 178, 48, 14, '#1a2442'); seg(226, 178, 274, 178, PALE, 0.5, 0.8);
    for (const x of [-310, -130, 440, 640]) wall(x, x + 28, 78);
    wall(192, 226, 62); wall(274, 308, 62); box(188, 90, 124, 9, '#4c3a34', CLAYL, 0.9, 1.1); box(222, 99, 56, 5, '#3c302e', CLAYL, 0.7, 0.8);
    for (const x of [206, 290]) box(x - 2.5, 72, 6, 9, town > 0.02 ? `rgba(255,206,128,${0.85 * town})` : '#070b17', GOLD, 0.3 + 0.4 * town, 0.8);
    ground(F); path([[226, F], [274, F], [330, 330], [150, 330]]); g.closePath(); g.fillStyle = `rgba(${PALE},0.07)`; g.fill();
    for (const [x, w] of [[-120, 90], [-280, 100], [318, 84], [470, 120], [-400, 60], [680, 110]]) box(x, F - 9, w, 10, STONE, PALE, 0.7, 1);
    // 灯架与座位
    seg(104, 121, 132, 121, CLAYL, 0.95, 3); seg(108, 121, 108, 132, CLAYL, 0.7, 1.6); seg(128, 121, 128, 132, CLAYL, 0.7, 1.6);
    box(88, F - 9, 60, 10, STONE, PALE, 0.85, 1.1); box(94, F - 24, 48, 15, '#33406a', PALE, 0.95, 1.3); seg(97, F - 19, 139, F - 19, GOLD, 0.35 + 0.5 * lit, 1);
    if (lampOn > 0.01) { glow(118, 128, 120 * lampOn, 90 * lampOn, ELIPHAZ, 0.5 * lampOn); glow(140, 208, 210 * lampOn, 40, ELIPHAZ, 0.38 * lampOn); }
    lamp(116, 119, 0.86, lampOn, now);
  };
  /** 麦子：k 长了多少，drop 垂下多少 */
  const wheat = (x, y, h, k, now, a = 1, lean = 0) => { if (k <= 0.03) return; const w = Math.sin(now * 1.1 + x * 0.06) * 2.4 + lean, H = h * k, tx = x + w * k, ty = y - H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.6, tx, ty); ink(k > 0.8 ? GOLD : LEAF, 0.85 * a, 1.1); g.beginPath(); g.moveTo(x, y - H * 0.3); g.quadraticCurveTo(x + 5, y - H * 0.55, x + 8 * k, y - H * 0.42); ink(LEAF, 0.6 * a, 0.9); if (k > 0.55) { const q = cl((k - 0.55) / 0.45); for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { ell(tx + e * 1.6, ty - n * 2.8 * q, 1.2 * q, 2.1 * q, e * 0.5); fill(`rgba(${GOLD},${0.95 * a})`); } for (const e of [-1, 0, 1]) seg(tx, ty - 11 * q, tx + e * 3, ty - 19 * q, GOLD, 0.6 * a, 0.6); } };
  /** 荆棘：一丛带刺的枝子 */
  const thorn = (x, y, h, k, seed = 0, a = 1, c = PALE) => { if (k <= 0.03) return; for (let n = 0; n < 6; n++) { const [u, v] = RN[(seed * 7 + n) % 400], e = (n - 2.5) / 2.5, P = bez(x + e * 2, y, x + e * h * 0.2 + (u - 0.5) * 9, y - h * 0.7, x + e * h * 0.75, y - h * (0.62 + v * 0.42), 10); path(part(P, k)); ink(c, a * 0.9, 1.2); P.forEach(([px, py], m) => { if (m > 1 && m % 2 === 0 && m / 10 < k) { const s = m % 4 ? 1 : -1; seg(px, py, px + s * 4.4, py - 2.6, c, a * 0.9, 0.9); } }); } };
  /** 羊，脚在 (x, y)，头朝右 */
  const sheep = (x, y, k, f = 1, a = 1) => at(x, y, 0, () => { g.scale(k * f, k); dim(a, () => { for (const q of [-7, -3, 5, 8]) seg(q, -7, q, 0, PALE, 0.95, 1.7); g.beginPath(); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU; g.moveTo(Math.cos(t) * 9 + 4, -12 + Math.sin(t) * 4.6); g.arc(Math.cos(t) * 9, -12 + Math.sin(t) * 4.6, 4, 0, TAU); } g.rect(-9, -16, 18, 8); fill('#cfd6e6'); for (const [u, v] of [[-7, -13], [-1, -15], [4, -11], [-3, -10]]) { g.beginPath(); g.arc(u, v, 2.6, 0.3, 2.8); ink('90,106,146', 0.7, 0.8); } poly([[10, -19], [15, -20], [20, -14], [18, -11], [12, -12]], '#3a4468', PALE, 0.9, 1); poly([[11, -18], [6, -17], [10, -15]], '#3a4468', PALE, 0.8, 0.8); }); });
  /** 横杆上挂着的外袍，旁边搁着卷好的头巾。lit 泛金多少，fly 被风掀起多少（0 到 1） */
  const robe = (x, y, k, lit, now, fly = 0) => at(x, y, 0, () => { g.scale(k, k); const w = (u) => Math.sin(now * 1.2 + u * 2.4) * (1.4 + fly * 5), q = fly * 60, B = [[-40, 0], [40, 0], [46, 26], [22, 24], [27 + q + w(1), 92 - q * 0.6], [9 + q + w(2), 95 - q * 0.7], [-8 + q + w(3), 93 - q * 0.62], [-26 + q + w(4), 95 - q * 0.6], [-22, 24], [-46, 26]]; path(B); g.closePath(); fill('#26345a'); dim(lit * 0.85, () => { path(B); g.closePath(); fill('#7a5c30'); }); path(B); ink(lit > 0.3 ? GOLD : PALE, 0.95, 1.4); for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(n * 8, 6); g.quadraticCurveTo(n * 9, 50, n * 9.5 + q + w(n + 3), 90 - q * 0.6); ink(GOLD, 0.2 + 0.55 * lit, 0.9); } path([[-9, 0], [0, 13], [9, 0]]); ink(GOLD, 0.9, 1.2); seg(-24 + q, 86 - q * 0.6, 26 + q, 86 - q * 0.6, GOLD, 0.35 + 0.6 * lit, 1.6); });
  /** 弓：竖着，中点 (x, y)，半高 h。taut 弦绷着多少（0 松开垂下来），pull 拉开多少 */
  const bow = (x, y, h, taut, pull = 0, c = GOLD) => { const b = h * lerp(0.2, 0.42, taut) + pull * 12, P = [...bez(x, y - h, x + b * 1.7, y - h * 0.72, x + b, y), ...bez(x + b, y, x + b * 1.7, y + h * 0.72, x, y + h)]; path(P); ink('74,52,40', 1, 8); path(P); ink(c, 0.95, 1.2); path(P.map(([u, v]) => [u + 4, v])); ink(c, 0.55, 0.9); box(x + b - 5, y - 13, 11, 26, '#4c3a34', c, 0.9, 1); for (let q = -9; q <= 9; q += 4) seg(x + b - 5, y + q, x + b + 6, y + q + 2, c, 0.6, 0.8); if (taut > 0.5) { path([[x, y - h], [x - pull * 40, y], [x, y + h]]); ink(LAMP, 0.95, 1.5); } else { g.beginPath(); g.moveTo(x, y - h); g.bezierCurveTo(x - 16 * (1 - taut), y - h * 0.4, x - 58 * (1 - taut), y + h * 0.1, x - 30 * (1 - taut), y + h * 0.62); g.quadraticCurveTo(x - 16 * (1 - taut), y + h * 0.95, x - 44 * (1 - taut), y + h * 1.05); ink(LAMP, 0.9, 1.5); } };
  /** 粗石，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE) => { poly([[x - w, y], [x - w * 0.86, y - h * 0.62], [x - w * 0.34, y - h], [x + w * 0.42, y - h * 0.9], [x + w * 0.95, y - h * 0.45], [x + w, y]], STONE, c, 0.95, 1.4); path([[x - w * 0.34, y - h], [x - w * 0.12, y - h * 0.5], [x - w * 0.3, y]]); ink(c, 0.4, 0.8); path([[x - w * 0.12, y - h * 0.5], [x + w * 0.95, y - h * 0.45]]); ink(c, 0.4, 0.8); };
  /** 折线上的脚印，0 到 k */
  const steps = (P, k, n = 16, c = PALE, a = 0.8) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 3 : -3), 3.2, 1.6); fill(`rgba(${c},${a})`); } } };
  /** 把镜头推近：(x, y) 留在原处，放大 z 倍 */
  const cam = (x, y, z, f) => { g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };
  return { ...J, cam, poly, box, night, lamp, mud, gate, wheat, thorn, sheep, robe, bow, rock, steps, SEAT, F };
}

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const Y = jobYard(K), { cam, glow, dim, ground, bez, part, along, tree, soul, circle, above, tent, poly, box, night, lamp, mud, gate, wheat, robe, bow, rock, SEAT, F } = Y;
  /** 广场上听他说话的人：[x, y, 半径] */
  const crowd = [[176, 214, 3.6], [204, 222, 4.4], [232, 212, 3.6], [262, 224, 4], [292, 213, 3.4], [322, 223, 4.2], [350, 214, 3.6], [62, 216, 3.8], [36, 224, 3.4], [-8, 215, 3.8], [-52, 224, 3.6], [392, 224, 3.6], [436, 215, 4], [490, 222, 3.6]];
  return {
    heap({ s, now }) { sky(0.8); hills(212, L, R, 0.8); circle(now, { who: s > 1.2 ? 1 : 0, talk: ramp(s, 1.2, 2.4) }); },
    // 灰堆在近处，远处的城一扇窗一扇窗亮起来
    back({ s, now }) {
      const k = ramp(s, 0.8, 5); sky(0.8); hills(150, L, R, 0.9); ground(150);
      for (let n = 0; n < 15; n++) { const [a, b, c] = RN[n + 30], x = -90 + n * 38 + a * 12, h = 26 + b * 34, lit = ramp(s, 1 + n * 0.22, 1.8 + n * 0.22); if (Math.abs(x + 14 - 210) < 26) continue; mud(x, 152, 28 + c * 12, h, { lit, door: -1 }); box(x + 9, 152 - h + 9, 5, 7, `rgba(255,206,128,${0.1 + 0.85 * lit})`, GOLD, 0.6, 0.7); }
      box(-100, 128, 296, 25, '#2a3050', PALE, 0.8); box(234, 128, 266, 25, '#2a3050', PALE, 0.8); box(184, 104, 18, 49, '#333a5e', PALE, 0.9); box(230, 104, 18, 49, '#333a5e', PALE, 0.9); box(180, 112, 72, 6, '#4c3a34', CLAYL, 0.9); box(202, 119, 28, 34, `rgba(255,206,128,${0.12 + 0.75 * k})`); glow(216, 138, 110 * k, 70 * k, ELIPHAZ, 0.6 * k);
      dim(k, () => { path([[204, 153], [228, 153], [262, 214], [150, 214]]); g.closePath(); const q = g.createLinearGradient(0, 150, 0, 216); q.addColorStop(0, `rgba(${GOLD},0.5)`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill(); });
      Y.heap(116, 208, 78, 24); soul(116, 192, 5, GOLD, now);
    },
    // 夜路：灯在他头上跟着走，照到哪里哪里看得见
    walk({ s, now }) {
      const k = ramp(s, 0.4, 6.4), P = bez(-30, 218, 120, 232, 236, 208, 40), [x, y] = along(P, k), F0 = 192; sky(0.12); g.fillStyle = 'rgba(3,6,14,0.62)'; g.fillRect(L, -400, R - L, 1100); g.fillStyle = '#080d1b'; g.fillRect(L, F0, R - L, 400);
      const all = () => { g.fillStyle = '#3c3a4a'; g.fillRect(L, F0, R - L, 400); seg(L, F0, R, F0, CLAYL, 0.6, 1); path(bez(-420, 220, 150, 236, 820, 170, 60)); ink('112,92,76', 1, 30); for (let n = 0; n < 40; n++) { const [a, b, c] = RN[n + 60]; ell(-60 + a * 520, F0 + 6 + b * 60, 1.4 + c * 2, 1); fill(`rgba(${CLAYL},0.7)`); } for (const [u, w, h] of [[50, 26, 24], [214, 18, 15], [332, 30, 36]]) rock(u, F0 + 6, w, h, CLAYL); for (const [u, d] of [[128, 30], [260, 26], [6, 26]]) Y.thorn(u, F0 + 6, d, 1, u, 0.8, CLAYL); };
      all(); { const q = g.createRadialGradient(x, y - 14, 34, x, y - 14, 170); q.addColorStop(0, 'rgba(4,7,16,0)'); q.addColorStop(0.45, 'rgba(4,7,16,0.62)'); q.addColorStop(1, 'rgba(4,7,16,0.95)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); }
      path([[x - 4, y - 72], [x + 14, y - 72], [x + 58, y + 14], [x - 48, y + 14]]); g.closePath(); g.fillStyle = `rgba(${GOLD},0.14)`; g.fill(); lamp(x - 2, y - 66 + Math.sin(now * 1.4) * 1.5, 1.05, 1, now); soul(x, y - 6, 5, GOLD, now);
    },
    home({ s, now, p }) {
      night(200); above(0.75 * p.over, 200, 214); tent(200, 206, 100, 1);
      glow(200, 170, 130, 90, HOLY, 0.4 * p.over);
      soul(200, 226, 5, GOLD, now);
      const KID = [[142, 222], [162, 234], [120, 236], [96, 224], [184, 243], [218, 243], [240, 233], [262, 222], [284, 236], [304, 225]]; KID.forEach(([x, y], n) => { const k = ramp(p.kids * 3 - n * 0.16, 0, 1.3); soul(lerp(200, x, k), lerp(206, y, k) - Math.abs(Math.sin(now * 2 + n * 1.3)) * 3 * k, 2.7 + (n % 3) * 0.4, LAMP, now, { a: cl(k * 3) }); });
      for (const [x, k] of [[-90, 1], [-210, 1.3], [470, 1.2], [600, 1]]) tree(x, 204, k * 1.3, now);
    },
    oil({ s, now }) {
      night(150); const k = ramp(s, 0.6, 5);
      const OUT = [[[214, 112], [196, 150], [150, 184], [60, 232], [-60, 330]], [[236, 124], [238, 158], [226, 196], [214, 240], [200, 320]], [[262, 110], [290, 150], [322, 186], [372, 226], [470, 300]]];
      poly([[160, 160], [168, 110], [196, 74], [232, 58], [274, 72], [300, 108], [318, 160]], STONE, PALE, 0.95, 1.6); for (const q of [[[196, 74], [206, 110], [190, 158]], [[232, 58], [240, 100], [262, 158]], [[274, 72], [262, 104], [300, 158]]]) { path(q); ink(PALE, 0.45, 0.9); }
      OUT.forEach((C, m) => { const P = []; for (let n = 0; n < C.length - 1; n++) for (let q = 0; q < 10; q++) P.push([lerp(C[n][0], C[n + 1][0], q / 10), lerp(C[n][1], C[n + 1][1], q / 10)]); const u = ramp(s, 0.6 + m * 0.6, 4.4 + m * 0.6), D = part(P, u); const wd = (n) => 4 + (n / P.length) * 15; path([...D.map(([x, y], n) => [x - wd(n), y - 1]), ...D.map(([x, y], n) => [x + wd(n), y + 1]).reverse()]); g.closePath(); fill('#a8823c'); ink('255,226,158', 0.8, 1.1); for (const e of [-0.4, 0.3]) { path(D.map(([x, y], n) => [x + e * wd(n) + Math.sin(n * 0.5 - now * 2) * 1.2, y])); ink('255,240,200', 0.6, 1.2); } for (let n = 0; n < 4; n++) { const v = mod(now * 0.2 + n / 4, 1); if (v < u) { const [x, y] = along(P, v); light(x, y, 1.8, OIL, 0.8); } } });
      // 脚边一汪奶油
      const w = ramp(s, 0.2, 2.6); ell(92, 186, 60 * w, 12 * w); fill('#d9d4c4'); ink('255,250,236', 0.9, 1.2); for (let n = 1; n < 4; n++) { ell(92 + Math.sin(now + n) * 2, 186, 60 * w * (1 - n * 0.24), 12 * w * (1 - n * 0.24)); ink('150,140,120', 0.45, 0.8); } soul(92, 178, 5, GOLD, now); jar(334, 186, 34, 0.95); jar(356, 192, 27, 0.9); jar(38, 166, 24, 0.85);
    },
    seat({ s, now, p }) { cam(190, 216, 1 + 0.28 * p.rise, () => {
      gate(now, 1);
      const P = [...bez(250, 196, 236, 226, 176, 218, 16), ...bez(176, 218, 130, 212, ...SEAT, 12)], [x, y] = along(P, p.sit);
      // 年轻人躲到门柱后面；老年人原来坐在长凳上，站起来
      [[176, 214, 208, 0], [164, 226, 342, 1], [206, 224, 362, 0], [226, 214, 292, 1]].forEach(([a, b, c], n) => { const k = ramp(p.rise, 0.05 + n * 0.06, 0.6 + n * 0.06), hid = n % 2 === 0; soul(lerp(a, c, k), b, 2.9, LAMP, now, { a: hid ? 1 - 0.55 * k : 1 - 0.5 * k }); });
      [[26, 0], [52, 1], [-6, 2], [330, 3], [366, 4], [396, 5]].forEach(([u, n]) => { const k = ramp(p.rise, 0.25, 0.9); soul(u, lerp(181, 160, k) + (n % 2) * 2, 4.2, LAMP, now); if (k > 0.05) seg(u, 180, u, lerp(180, 168, k), LAMP, 0.4 * k, 1); });
      soul(x, y, 5.4, GOLD, now); });
    },
    hush({ s, now }) { cam(214, 236, 1.5, () => {
      gate(now, 1); const k = ramp(s, 1.4, 3.6); soul(...SEAT, 5.4, GOLD, now);
      [[186, 214], [226, 226], [262, 212], [304, 224], [342, 212], [58, 220], [22, 212], [-40, 222], [400, 222]].forEach(([x, y], n) => { soul(x, y + 5 * k, 4.6 - 0.8 * k, LAMP, now, { a: 1 - 0.35 * k, talk: (1 - k) * 0.9 }); }); });
    },
    // 坑里有人呼求，一根绳子放下去，把他拉上来
    pit({ s, now }) {
      const F0 = 128, down = ramp(s, 1.4, 3), up = ramp(s, 3.6, 6.4); sky(0.8); hills(F0, L, R, 0.8); g.fillStyle = '#1a2240'; g.fillRect(L, F0, R - L, 500); for (let n = 0; n < 60; n++) { const [a, b, c] = RN[n + 100]; seg(L + a * 1240, F0 + 12 + b * 150, L + a * 1240 + 8 + c * 16, F0 + 12 + b * 150, PALE, 0.22, 0.8); }
      poly([[176, F0], [168, 160], [178, 196], [172, 240], [262, 240], [256, 190], [266, 156], [256, F0]], '#050914', PALE, 0.9, 1.4); seg(L, F0, 176, F0, PALE, 0.85, 1.3); seg(256, F0, R, F0, PALE, 0.85, 1.3);
      const y = lerp(226, 114, up), x = 216 + (up > 0.9 ? (up - 0.9) * 420 : 0); seg(96, F0, 128, 96, CLAYL, 0.9, 3); seg(216, 92, 128, 96, CLAYL, 0.95, 2.4); path([[216, 92], [216, up > 0 ? Math.min(y, 226) - 6 : lerp(92, 220, down)]]); ink(GOLD, 0.95, 1.6); for (let q = 98; q < (up > 0 ? y - 6 : lerp(92, 220, down)); q += 6) seg(214.6, q, 217.4, q + 2, CLAYL, 0.7, 0.8);
      soul(x, y, 4, LAMP, now, { a: 0.65 + 0.35 * up, talk: 1 - down }); soul(112, 114, 5.4, GOLD, now); const q = ramp(s, 6, 7.6); [[312, 116], [338, 119], [364, 115]].forEach(([u, v], n) => soul(u, v, 2.8, LAMP, now, { a: 0.45 + 0.55 * q }));
    },
    // 黑着的小屋一扇门亮起来
    widow({ s, now }) {
      const k = ramp(s, 1.6, 4), F0 = 200; night(F0, 0.75); mud(216, F0 + 2, 104, 82, { lit: k, door: 0.36, dw: 28 }); box(286, 142, 13, 15, k > 0.02 ? `rgba(255,206,128,${0.85 * k})` : '#070b17', GOLD, 0.35 + 0.5 * k, 1); glow(262, 176, 120 * k, 80 * k, ELIPHAZ, 0.5 * k); jar(334, F0 + 4, 26, 0.7);
      for (const [x, h, w] of [[-120, 46, 66], [-230, 60, 74], [430, 50, 70], [540, 64, 80]]) mud(x, F0, w, h, { lit: 0.5, door: 0.5 });
      soul(lerp(40, 158, ramp(s, 0, 2)), 216, 5.4, GOLD, now); soul(238, 217, 4, LAMP, now, { a: 0.35 + 0.65 * k, talk: k });
      for (let n = 0; n < 12; n++) { const u = mod(now * 0.17 + n / 12, 1); light(238 + Math.sin(n * 2.3 + u * 4) * 20 * u, 208 - u * 130, 1.5, GOLD, k * Math.sin(Math.PI * u) * 0.9); }
    },
    robe({ s, now }) {
      night(222, 0.7); const k = ramp(s, 0.8, 4.4); glow(230, 128, 130, 110, GOLD, 0.35 * k); for (const x of [156, 304]) { seg(x, 226, x, 54, CLAYL, 0.95, 3); seg(x - 9, 226, x + 9, 226, CLAYL, 0.9, 2.4); } seg(148, 62, 312, 62, CLAYL, 1, 3.2); robe(230, 64, 1.36, k, now);
      // 卷好的头巾，放在矮石上
      box(326, 206, 54, 18, STONE, PALE, 0.9, 1.2); for (let n = 0; n < 4; n++) { ell(353, 203 - n * 3.6, 19 - n * 2.6, 5); fill(k > 0.4 ? '#7a5c30' : '#33416a'); ink(k > 0.4 ? GOLD : PALE, 0.95, 1.1); }
      soul(98, 190, 5.6, GOLD, now); if (k > 0.02) for (const e of [0, 1]) { const u = mod(now * 0.3 + e * 0.5, 1), P = bez(98, 184, 130, 110 + e * 40, 190, 100 + e * 40); light(...along(P, e ? 1 - u : u), 1.8, GOLD, Math.sin(Math.PI * u) * k); }
    },
    // 看不见路的走在他后面，走不动的坐在他拉的橇上
    guide({ s, now }) { cam(170, 236, 1.3, () => {
      const F0 = 172, k = ramp(s, 0.4, 7), P = bez(40, 232, 170, 236, 306, 200, 50); sky(0.5); hills(F0, L, R, 0.7); g.fillStyle = '#0d1429'; g.fillRect(L, F0, R - L, 400); seg(L, F0, R, F0, PALE, 0.55, 1); const [x, y] = along(P, 0.2 + k * 0.7);
      path(bez(-420, 250, 170, 250, 820, 116, 70)); ink('40,52,88', 1, 32); path(part(bez(-60, 236, 170, 240, 316, 198, 50), 0.24 + k * 0.7)); ink('134,106,72', 0.9, 26); for (const [u, v, w, h] of [[88, 208, 20, 18], [196, 206, 22, 22], [262, 236, 24, 18], [130, 256, 26, 18], [336, 186, 18, 24]]) rock(u, v, w, h, x > u - 60 ? GOLD : PALE);
      glow(x, y, 120, 60, GOLD, 0.45); soul(x, y - 7, 5.6, GOLD, now); const [bx, by] = along(P, k * 0.7 + 0.09), [lx, ly] = along(P, Math.max(0, k * 0.7 - 0.03)); seg(x - 6, y - 6, bx + 5, by - 5, GOLD, 0.8, 1.3); soul(bx, by - 6, 3.8, LAMP, now, { a: 0.9 });
      seg(x - 6, y - 2, lx + 18, ly + 3, CLAYL, 0.9, 1.2); box(lx - 18, ly, 36, 5, '#4c3a34', CLAYL, 0.95, 1.1); seg(lx - 20, ly + 8, lx + 22, ly + 8, CLAYL, 0.9, 1.8); soul(lx - 4, ly - 13, 3.8, LAMP, now, { a: 0.9 }); });
    },
    // 案子像一团乱线，一点点理直
    case({ s, now }) {
      gate(now, 1); const k = ramp(s, 1.4, 5.8); soul(...SEAT, 5.4, GOLD, now); const X = 300, Y0 = 226, n = 150, P = [];
      for (let m = 0; m <= n; m++) { const u = m / n, t = u * 34; const tx = X - 34 + Math.sin(t * 1.3) * 32 * (0.5 + 0.5 * Math.sin(t * 0.37)), ty = Y0 - 16 + Math.cos(t * 1.13) * 17; const lx = lerp(132, X, u), ly = lerp(168, Y0, u) + Math.sin(u * Math.PI) * 14, q = ease(cl(k * 1.9 - (1 - u) * 0.0 - u * 0.9)); P.push([lerp(tx, lx, q), lerp(ty, ly, q)]); }
      path(P); ink('20,26,46', 0.8, 4); path(P); ink(k > 0.9 ? GOLD : ELIPHAZ, 0.95, 1.7); soul(X + 14, Y0, 4, '176,196,232', now, { a: lerp(0.6, 1, k) });
    },
    jaw({ s, now }) {
      const F0 = 226, hit = ramp(s, 1.6, 2.1), k = ramp(s, 2, 4.6); sky(0.55); ground(F0);
      const up = [[620, 10], [430, 14], [372, 22], [350, 2], [336, 28], [292, 48], [236, 66], [184, 78], [166, 90], [170, 104], [220, 110], [290, 112], [340, 124], [430, 150], [620, 170]], lo = [[620, 176], [430, 156], [340, 132], [300, 150], [240, 164], [200, 168], [190, 180], [206, 192], [270, 196], [350, 206], [430, 218], [620, 222]];
      const d = 16 * k, BODY = '#3a2030'; at(340, 128, -0.1 * k, () => { g.translate(-340, -128); poly(lo, BODY, RED, 0.95, 1.8); for (let n = 0; n < 9; n++) seg(330 + n * 22, 196 + n * 1.6, 350 + n * 22, 206 + n * 1.4, RED, 0.35, 0.9); [[206, 169], [228, 165], [250, 162], [272, 157], [294, 151]].forEach(([x, y], n) => { if (n < 3 && k > 0) { at(x + 5 - k * (22 + n * 14), y + k * (34 + n * 9), k * (2 + n), () => dim(1, () => poly([[-5, 0], [0, -15], [5, 0]], '#e6dcc6', RED, 0.8, 1))); poly([[x, y], [x + 3, y - 4], [x + 6, y - 2], [x + 11, y - 1]], '#e6dcc6', RED, 0.8, 1); } else poly([[x, y], [x + 4, y - (n ? 13 : 24)], [x + 11, y - 1]], '#e6dcc6', RED, 0.8, 1); }); });
      poly(up, BODY, RED, 0.95, 1.8); path([[166, 90], [176, 84], [184, 88]]); ink(RED, 0.9, 1.6); path([[300, 62], [318, 56], [330, 62]]); ink(RED, 1, 2.4); for (let n = 0; n < 12; n++) seg(360 + n * 18, 30 + (n % 3) * 16, 384 + n * 18, 40 + (n % 3) * 16, RED, 0.35, 0.9); for (let n = 0; n < 5; n++) seg(196 + n * 15, 92 + (n % 2) * 6, 204 + n * 15, 94 + (n % 2) * 6, RED, 0.4, 0.9);
      [[182, 106, 26], [212, 109, 15], [234, 110, 13], [256, 111, 13], [278, 112, 12]].forEach(([x, y, h], n) => { if (n < 3 && k > 0) { at(x + 5 - k * (30 - n * 26), y + 6 + k * k * (108 - n * 9), k * (3 - n * 2), () => poly([[-5, -h / 2], [0, h / 2], [6, -h / 2]], '#e6dcc6', RED, 0.8, 1)); poly([[x, y], [x + 3, y + 5], [x + 6, y + 2], [x + 11, y + 1]], '#e6dcc6', RED, 0.8, 1); } else poly([[x, y], [x + 5, y + h], [x + 11, y + 1]], '#e6dcc6', RED, 0.8, 1); });
      soul(80, 206, 5.6, GOLD, now); const w = Math.sin(Math.PI * cl(hit)) + (hit >= 1 ? 0.18 : 0); if (hit > 0) { seg(88, 200, lerp(88, 196, hit), lerp(200, 128, hit), GOLD, Math.max(0.22, 1 - k), 3.4); glow(196, 128, 40, 40, GOLD, w * 0.8); }
      const f = ramp(s, 2.4, 4.4), y = lerp(134, 212, f * f); soul(lerp(222, 140, f), y, 4, LAMP, now, { a: 1 });
    },
    // 树枝上的窝；底下的沙一粒一粒积成丘
    nest({ s, now }) {
      night(206); const k = ramp(s, 0.6, 6.4); const top = (x) => 216 - (Math.exp(-(((x - 104) / 84) ** 2)) * 56 + Math.exp(-(((x - 340) / 120) ** 2)) * 26 + Math.exp(-(((x + 210) / 130) ** 2)) * 30 + Math.exp(-(((x - 640) / 140) ** 2)) * 34) * k; const P = []; for (let x = L; x <= R; x += 8) P.push([x, top(x)]); path(P); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#5c4c38'); path(P); ink(GOLD, 0.9, 1.3); for (let n = 0; n < 200; n++) { const [a, b] = RN[n], x = -120 + a * 600, y = top(x) + 3 + b * 60; ell(x, y, 1.1, 0.9); fill(`rgba(255,226,158,${0.35 + 0.4 * b})`); }
      for (let n = 0; n < 34; n++) { const u = mod(now * 0.32 + RN[n][2], 1), x = 60 + RN[n][3] * 110; ell(x, lerp(-40, top(x), u), 1.1, 1.3); fill(`rgba(${GOLD},${0.65 * Math.sin(Math.PI * u)})`); }
      const B = [[840, -30], ...bez(470, 60, 330, 84, 206, 112, 20)]; path(B); ink('58,48,58', 1, 12); path(B.map(([x, y]) => [x, y - 6])); ink(PALE, 0.7, 1); path(B.map(([x, y]) => [x, y + 6])); ink(PALE, 0.5, 1); for (const [x, y, u, v] of [[330, 86, 306, 52], [300, 92, 280, 128], [370, 78, 356, 112], [390, 74, 372, 36]]) { seg(x, y, u, v, PALE, 0.8, 2); for (const e of [0, 1, 2]) { ell(lerp(x, u, 0.55 + e * 0.25) + 5, lerp(y, v, 0.55 + e * 0.25), 7, 3.2, 0.5 + e); fill('#1b3548'); ink(LEAF, 0.85, 0.9); } }
      glow(236, 84, 60, 44, GOLD, 0.45); soul(236, 78, 5, GOLD, now); g.beginPath(); g.moveTo(200, 92); g.quadraticCurveTo(206, 122, 236, 122); g.quadraticCurveTo(268, 120, 272, 90); g.quadraticCurveTo(236, 102, 200, 92); g.closePath(); fill('#4c3a34'); ink(CLAYL, 0.95, 1.3); for (let n = 0; n < 26; n++) { const [a, b, c] = RN[n + 220], x = 204 + a * 56, y = 98 + b * 16; if (Math.abs(x - 236) < 34 - (y - 98) * 1.1) seg(x - 6, y + (c - 0.5) * 6, x + 9, y - (c - 0.5) * 6, CLAYL, 0.75, 1); } for (const [x, y, u, v] of [[202, 93, 190, 86], [270, 92, 283, 84], [212, 114, 200, 120], [262, 113, 274, 119]]) seg(x, y, u, v, CLAYL, 0.8, 1);
    },
    root({ s, now }) {
      const F0 = 132, k = ramp(s, 0.6, 5.4), d = ramp(s, 4, 7); sky(0.9); hills(F0, L, R, 0.7); g.fillStyle = '#231f30'; g.fillRect(L, F0, R - L, 500); seg(L, F0, R, F0, CLAYL, 0.7, 1.2); for (let n = 0; n < 50; n++) { const [a, b] = RN[n + 60]; ell(L + a * 1240, F0 + 8 + b * 130, 1.6, 1); fill(`rgba(${CLAYL},0.35)`); }
      const W = (x) => 204 - Math.sin((x + 20) * 0.012) * 8 + Math.sin(x * 0.07 + now * 1.6) * 1.4, P = []; for (let x = L; x <= R; x += 7) P.push([x, W(x)]); path(P); g.lineTo(R, 520); g.lineTo(L, 520); g.closePath(); fill('#1d3a63'); path(P); ink(LAMP, 0.9, 1.4); for (let n = 1; n < 6; n++) { path(P.map(([x, y]) => [x, y + n * 9])); ink(LAMP, 0.25, 0.8); }
      for (const [x1, y1, cx, cy, w] of [[110, 226, 150, 150, 3], [160, 232, 184, 180, 3.4], [206, 236, 196, 190, 3.8], [250, 230, 214, 178, 3.2], [306, 224, 250, 148, 3], [60, 218, 120, 136, 2.2], [350, 220, 290, 138, 2.2]]) { const Q = bez(200, F0, cx, cy, x1, y1, 24), D = part(Q, k); path(D); ink('92,66,48', 1, w + 1.6); path(D); ink(CLAYL, 0.9, 0.9); if (k > 0.7) { const u = 1 - mod(now * 0.22 + x1 * 0.013, 1); light(...along(Q, u), 1.6, LAMP, 0.9 * (k - 0.7) / 0.3); } }
      poly([[190, F0 + 2], [194, 96], [188, 78], [200, 86], [212, 74], [207, 98], [212, F0 + 2]], '#4c3a34', CLAYL, 0.95, 1.2); const BL = [[160, 72, 27], [240, 70, 28], [178, 46, 27], [222, 44, 28], [200, 62, 30], [200, 26, 24]]; for (const [x, y, r] of BL) { ell(x, y, r, r * 0.82); fill('#1b3f48'); ink(LEAF, 0.8, 1.2); g.beginPath(); g.arc(x, y, r * 0.6, 0.3, 1.9); ink(LEAF, 0.4, 0.8); }
      for (let n = 0; n < 34; n++) { const [a, b, r] = [...BL[n % 6]], [u, v] = RN[n + 300], x = a + (u - 0.5) * r * 1.5, y = b + (v - 0.5) * r * 1.2, q = ramp(d, (n / 34) * 0.7, (n / 34) * 0.7 + 0.3); if (q > 0) { light(x, y, 1.7 * q, LAMP, 0.95 * q); } } glow(200, 60, 80, 70, GOLD, 0.2 + 0.15 * d);
    },
    bow({ s, now }) {
      night(224, 0.9); const k = ramp(s, 0.6, 2.4), p = ramp(s, 2.8, 4.6) * 0.8; glow(210, 126, 120, 110, GOLD, 0.22 + 0.35 * k); bow(196, 126, 86, 0.55 + 0.45 * k, p); const u = mod(now * 0.35, 1), v = lerp(-86, 86, u); light(196 + Math.cos((v / 86) * 1.5) * 44, 126 + v, 2.4, GOLD, k * 0.9 * Math.sin(Math.PI * u)); const ax = 196 - p * 40; seg(ax, 126, ax + 104, 126, CLAYL, 1, 2); poly([[ax + 104, 121], [ax + 118, 126], [ax + 104, 131]], '#a8823c', GOLD, 1, 1); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(ax + 4 + n * 5, 126, ax - 2 + n * 5, 126 + e * 6, LAMP, 0.85, 1); soul(116, 126, 5.8, GOLD, now, { a: 1 });
    },
    wait({ s, now }) {
      gate(now, 1); const k = ramp(s, 0.6, 3); soul(...SEAT, 5.4, GOLD, now, { talk: k }); crowd.forEach(([x, y, r], n) => soul(lerp(x + (x > 118 ? 26 : -26), x, k), y, r, LAMP, now));
      // 他的话一句一句落到每个人身上
      crowd.slice(0, 9).forEach(([x, y], n) => { const u = cl(ramp(s, 2.6 + n * 0.3, 4.6 + n * 0.3)), P = bez(118, 148, (118 + x) / 2, 96, x, y - 6); if (u > 0 && u < 1) light(...along(P, u), 2, GOLD, 1); if (u >= 1) { ring(x, y, 9 + Math.sin(now * 1.5 + n), GOLD, 0.75, 1.2); } });
    },
    rain({ s, now }) {
      const F0 = 170, wet = ramp(s, 1.8, 6.4), fall = ramp(s, 1.2, 2.4); sky(1 - 0.5 * fall); dim(0.4 + 0.6 * fall, () => K.clouds(1)); hills(F0, L, R, 0.7); g.fillStyle = '#4a3a34'; g.fillRect(L, F0, R - L, 400); dim(wet, () => { g.fillStyle = '#26304a'; g.fillRect(L, F0, R - L, 400); }); seg(L, F0, R, F0, CLAYL, 0.7, 1.1);
      dim(1 - wet * 0.85, () => { for (let n = 0; n < 46; n++) { const [a, b, c, d] = RN[n + 140], x = -160 + a * 720, y = F0 + 10 + b * 80; path([[x, y], [x + 11 + c * 12, y + 4 * (d - 0.5) * 3], [x + 26 + c * 14, y + 3], [x + 34 + c * 18, y + 9 * (d - 0.3)]]); ink('18,14,18', 0.9, 1.6); } });
      for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const [a, b] = RN[(r * 47 + n) % 400], x = -190 + n * 23 + a * 13 + r * 5, y = F0 + 14 + r * 19; wheat(x, y, 34 + b * 10 + r * 3, lerp(0.6, 1, wet), now, 0.75 + 0.25 * wet, (1 - wet) * 13 * (b > 0.5 ? 1 : -1)); }
      if (fall > 0) for (let n = 0; n < 130; n++) { const u = mod(now * 0.95 + RN[n][0], 1), x = -200 + RN[n][1] * 800, y = lerp(20, 240, u); seg(x - u * 8, y, x - u * 8 - 1.6, y + 11, LAMP, 0.6 * fall, 1.1); }
    },
    smile({ s, now }) { cam(150, 226, 1.35, () => {
      const k = ramp(s, 0.8, 4.4); gate(now, 1); glow(118, 156, 60 + 250 * k, 40 + 90 * k, GOLD, 0.35 + 0.35 * k); soul(...SEAT, 5.4 + 1.8 * k, GOLD, now); crowd.forEach(([x, y, r], n) => { const q = ramp(k, Math.min(0.7, Math.abs(x - 118) / 420), Math.min(0.7, Math.abs(x - 118) / 420) + 0.3); soul(x, y - q * 3, r, LAMP, now, { a: 0.5 + 0.5 * q }); if (q > 0.02) glow(x, y - 3, 20, 14, GOLD, 0.6 * q); }); });
    },
    camp({ s, now }) {
      const F0 = 156, k = ramp(s, 0.8, 4.6); night(F0); for (const [x, y, w] of [[-190, 172, 40], [-90, 164, 34], [30, 170, 36], [106, 162, 26], [292, 162, 26], [366, 170, 36], [486, 164, 34], [590, 172, 40]]) tent(x, y, w, 0.6 + 0.4 * k);
      for (let n = 0; n < 18; n++) { const x = -110 + n * 36 + RN[n][0] * 12; if (Math.abs(x - 200) < 40) continue; seg(x, 188, x + 1, 142, PALE, 0.8, 1.5); poly([[x - 2.5, 143], [x + 1, 132], [x + 4.5, 143]], '#33416a', LAMP, 0.9, 0.9); soul(x + 9, 183 + RN[n][1] * 5, 3.2, LAMP, now); }
      glow(200, 196, 130, 60, GOLD, 0.35 + 0.2 * k); soul(200, 188, 6.6, GOLD, now); ell(200, 172, 9, 2.4); ink(GOLD, 0.95, 1.6);
      // 脚前几点暗下去的光，挨着他，一点点亮回来
      [[132, 222], [168, 238], [228, 230], [262, 240]].forEach(([x, y], n) => { const q = ramp(s, 2 + n * 0.5, 4.4 + n * 0.5); soul(x, lerp(y + 4, y - 4, q), 3.5, '176,196,232', now, { a: 0.3 + 0.7 * q }); glow(x, y - 4, 26, 18, GOLD, 0.6 * q); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
