// 《撒母耳记上》第 15 章故事版的画面：攻打亚玛力，留下最好的，撕下来的衣角。
// 光：扫罗 = 紫加王冠，撒母耳 = 暖白带一圈，以色列人 = 蓝白，犹大人 = 淡金，亚玛力人 = 砖橙（亚玛力王亚甲 = 大的砖橙加冠），基尼人 = 青，没说名字的「同伴」= 远处一点金。
// 方位：埃及在最左（西）。灭尽、杀亚甲只画光灭了剩一圈、冠落在地上，不画伤。上帝不画样子，只有从上面来的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { SAMUEL } from './1samuel-1.js';
import { SAUL, war } from './1samuel-14.js';

const AMALEK = '224,134,84', KENITE = '112,206,206', JUDAH = '255,214,150', STONE = '222,204,170', WOOD = '196,150,100', EARTH = '214,176,130', CLOTH = '206,196,176';
const RND = (() => { const r = seeded(1815); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '膏你作他百姓以色列的王', set: 'oil', dur: 7, p: {} },
  { at: '亚玛力人在路上怎样拦阻他们', set: 'road', dur: 7, p: {} },
  { at: '然后是命令', set: 'ban', dur: 7.5, p: {} },
  { at: '步兵二十万', set: 'muster', dur: 7, p: {} },
  { at: '在谷中设下埋伏', set: 'kenite', dur: 7.5, p: {} },
  { at: '从哈腓拉一直打到', set: 'sweep', dur: 7.5, p: {} },
  { at: '不忍心杀亚甲', set: 'spare', dur: 7.5, p: {} },
  { at: '我后悔立扫罗作王了', set: 'regret', dur: 7, p: {} },
  { at: '整夜向耶和华呼求', set: 'cry', dur: 7.5, p: {} },
  { at: '给自己立了一个纪念碑', set: 'stele', dur: 7.5, p: {} },
  { at: '这羊叫的声音', set: 'bleat', dur: 7, p: {} },
  { at: '住口', set: 'stop', dur: 7, p: {} },
  { at: '你不是以色列各支派的头吗', set: 'head', dur: 7.5, p: {} },
  { at: '我听了耶和华的话！', set: 'claim', dur: 7, p: {} },
  { at: '听从胜过献祭', set: 'obey', dur: 7.5, p: {} },
  { at: '悖逆就和占卜的罪一样', set: 'idols', dur: 7, p: {} },
  { at: '我是怕百姓', set: 'afraid', dur: 7, p: {} },
  { at: '衣角就撕下来了', set: 'tear', dur: 7, p: {} },
  { at: '从你身上撕下来了', set: 'given', dur: 7.5, p: {} },
  { at: '以色列的荣耀不说谎', set: 'glory', dur: 7.5, p: {} },
  { at: '以色列人面前给我体面', set: 'bow', dur: 7, p: {} },
  { at: '死亡的苦确实已经过去了', set: 'agag', dur: 6.5, p: {} },
  { at: '你的刀怎样使妇女丧了儿子', set: 'end', dur: 7, p: {} },
  { at: '撒母耳回拉玛去了', set: 'homes', dur: 7.5, p: {} },
  { at: '没有再见扫罗', set: 'never', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = war(K), { circlet, motes, above, blade, booth, crowd, crown, curve, day, dots, fade, fire, folk, haze, hill, land, mat, one, out, ox, prints, quad, rings, road, sam, saul, say, shape, sheep, smoke, spear, stoneAltar, tears, tent, tufts, village } = S;
  const raider = (x, y, r = 4, a = 1) => light(x, y, r, AMALEK, a);
  /** 亚玛力王亚甲；tied 身上绕着绳子 */
  const agag = (x, y, r, now, { a = 1, tied = 1 } = {}) => { one(x, y, AMALEK, r, a, now); crown(x, y - r * 1.2, r / 8.5, a); if (tied) for (const d of [-0.35, 0.25]) { ell(x, y + d * r, r * 1.25, r * 0.42); ink('236,206,150', 0.95 * a, 1.6); } };
  /** 骆驼，头朝 dir，蹄在 y */
  const camel = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#7a6248', q = '238,208,160'; for (const [e, ph] of [[-22, 0], [-15, 2.2], [13, 1.1], [20, 3.3]]) { const w = Math.sin(now * 4 + ph) * 5 * walk; path([[e, -30], [e + w * 0.4, -15], [e + w, 0]]); ink(q, 1, 4); path([[e, -30], [e + w * 0.4, -15], [e + w, -1]]); ink('110,84,60', 1, 1.8); } shape([[-29, -40], [-22, -50, -13, -51], [-6, -70, 4, -68], [12, -64, 15, -50], [22, -48, 27, -42], [38, -36, 41, -54], [42, -70, 50, -76], [60, -78, 66, -70], [66, -65, 57, -66], [52, -64, 51, -52], [48, -28, 28, -28], [4, -22, -18, -27], [-31, -28, -29, -40]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[49, -76], [47, -82, 51, -82], [53, -80, 52, -76]]); g.closePath(); fill(c); ink(q, 1, 1); ell(57, -72, 1.1, 1.1); fill('#1a1420'); shape([[-29, -40], [-36, -32, -33, -20]]); ink(q, 1, 1.5); });
  const donkey = (x, y, k, dir) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#6f7488', q = '222,226,240'; for (const e of [-24, -17, 14, 21]) { seg(e, -22, e, 0, q, 1, 4.4); seg(e, -22, e, -1, '100,106,130', 1, 2.2); } shape([[-30, -44], [-10, -50, 18, -46], [30, -40, 27, -28], [6, -17, -20, -22], [-34, -28, -30, -44]]); g.closePath(); fill(c); ink(q, 1, 1.4); at(20, -42, 0, () => { shape([[-4, 6], [2, -14, 14, -24], [22, -30, 30, -20], [40, -10], [38, -3, 31, -5], [20, -12, 12, 8]]); g.closePath(); fill(c); ink(q, 1, 1.4); for (const e of [0, 6]) { shape([[14 + e, -24], [6 + e, -40, 10 + e, -46], [18 + e, -40, 19 + e, -25]]); g.closePath(); fill(c); ink(q, 1, 1.2); } ell(25, -18, 1.3, 1.3); fill('#1a2442'); }); shape([[-31, -42], [-40, -30, -36, -14]]); ink(q, 1, 1.6); });
  const pyramid = (x, y, w) => { path([[x - w, y], [x, y - w * 1.05], [x + w, y]]); g.closePath(); fill('#5a4636'); ink(STONE, 0.95, 1.3); for (let n = 1; n < 6; n++) seg(x - w + (n * w) / 6, y - (n * w * 1.05) / 6, x + w - (n * w) / 6, y - (n * w * 1.05) / 6, STONE, 0.28, 0.7); };
  /** 立石：没有刻字的一块粗石碑，立起来几成 */
  const stele = (x, y, k, up = 1) => at(x, y, (1 - up) * -1.35, () => { g.scale(k, k); shape([[-15, 0], [-18, -40, -13, -74], [-6, -86, 4, -84], [14, -80, 15, -62], [18, -30, 16, 0]]); g.closePath(); fill('#5a6482'); ink(STONE, 1, 1.7); for (const [a, b, c, d] of [[-8, -60, -3, -34], [6, -70, 4, -48], [2, -24, 7, -8]]) seg(a, b, c, d, STONE, 0.45, 1.1); });
  const flock = (x, y, now, k = 1) => { ox(x, y - 6 * k, 0.7 * k, 0.5); ox(x + 74 * k, y - 10 * k, 0.66 * k, 2); for (const [a, b, z] of [[-30, 14, 0.8], [16, 18, 0.86], [62, 15, 0.82], [104, 16, 0.8]]) sheep(x + a * k, y + b * k, z * k, 1 + a); };
  /** 外袍的下半截，从画面上边垂下来（不画成一个人形）；(x, y) 是下摆的中间，cut 右下角撕掉了没有 */
  const robe = (x, y, now, sway, cut) => { const w = (n) => Math.sin(now * 1.1 + n) * 2 + sway * n * 1.6, RIP = [[62, -52], [50, -45], [54, -36], [40, -31], [43, -21], [29, -17], [31, -7], [20, 0]]; const B = () => { shape([[x - 72, y - 420], [x - 78, y - 120, x - 86 + w(1), y], [x - 50 + w(2), y + 9, x - 10, y + 2], ...(cut ? RIP.toReversed().map(([a, b]) => [x + a, y + b]) : [[x + 40 + w(4), y + 8, x + 72 + w(5), y - 2]]), [x + 60, y - 160, x + 56, y - 420]]); g.closePath(); }; B(); fill('#7d766e'); ink('255,240,214', 1, 1.8); g.save(); B(); g.clip(); for (let n = 0; n < 9; n++) { const e = -70 + n * 17; shape([[x + e * 0.86, y - 420], [x + e * 0.9 + 4, y - 120, x + e + w(2), y + 4]]); ink(n % 2 ? '60,54,58' : CLOTH, 0.8, n % 2 ? 3.4 : 1.3); } shape([[x - 86 + w(1), y - 9], [x - 50 + w(2), y, x - 10, y - 7], [x + 40 + w(4), y - 1, x + 74 + w(5), y - 11]]); ink('90,110,170', 1, 3.4); g.restore(); for (let n = 0; n < (cut ? 9 : 17); n++) { const e = -82 + n * 9.6, v = y + (n < 10 ? 3 : 1) + Math.sin(n) * 1.5; seg(x + e, v, x + e + Math.sin(now * 1.4 + n) * 1.6, v + 11, n % 4 ? '236,222,196' : '90,120,200', 1, 2.2); } }; // 下摆一圈穗子
  /** 撕下来的一角布，毛边 */
  const scrap = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); path([[-24, -14], [-17, -20], [-12, -13], [-5, -21], [2, -14], [9, -22], [15, -15], [23, -19], [26, 12], [2, 17], [-22, 12]]); g.closePath(); fill('#7d766e'); ink('255,240,214', 1, 1.6); path([[-22, 5], [2, 10], [26, 5]]); ink('90,110,170', 1, 3); for (const e of [-12, 2, 15]) seg(e, -10, e + 1, 10, '60,54,58', 0.8, 2); for (const e of [-20, -9, 5, 18]) seg(e, -16, e + 2, -27, '255,240,214', 0.9, 1); });
  return {
    oil({ now, s }) {
      day(0.2); land(180); const t = ramp(s, 0.4, 2.6); sam(120, 226, 13, now); saul(262, 230, 13, now, { king: ramp(s, 2.4, 3.6) }); at(212, 128, lerp(0.3, 1.9, t), () => { shape([[-6, -24], [-5, -14], [-19, -6, -15, 10], [-11, 19, 0, 19], [11, 19, 15, 10], [19, -6, 5, -14], [6, -24]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.5); }); if (t > 0.7) { const k = ramp(s, 2, 3.2); shape([[236, 137], [260, 142, 262, lerp(144, 214, k)]]); ink('255,214,130', 0.95, 3.4); for (let n = 0; n < 5; n++) { const q = (now * 0.6 + n / 5) % 1; ell(262 + (n - 2) * 5, 222 + q * 26, 2, 2.8); fill(`rgba(255,214,130,${k * (1 - q)})`); } } haze(262, 220, 90, 80, 0.9 * t); say(120, 226, 0, now, SAMUEL, ramp(s, 3.8, 5), 80, 24, 0.4);
    },
    road({ now, s }) {
      day(0.5); land(158); pyramid(-70, 164, 54); pyramid(4, 164, 34); const t = ramp(s, 0, 3.2), k = ramp(s, 2, 5); road((q) => [lerp(-60, 460, q), 222], 60, 60); tufts(190, 86, now, 24, '196,170,120'); for (let n = 0; n < 54; n++) { const q = RND[n], x = lerp(-90, 40, t) - q * 210 + 120, y = 204 + RND[n + 60] * 38; folk(x, y + Math.sin(now * 5 + n) * (1 - k) * 1.2, n % 5 ? 4.2 : 2.8); } for (const d of [-30, 40, 100]) sheep(lerp(-90, 40, t) + d - 20, 254, 0.62, now * 4 * (1 - k)); // 孩子和羊都在队伍里
      hill(420, 112, 130, 176); for (let n = 0; n < 32; n++) { const x0 = 370 + RND[n + 120] * 110, y0 = 118 + RND[n + 150] * 14, x1 = 226 + (n % 4) * 22 + RND[n + 180] * 8, y1 = 194 + Math.floor(n / 4) * 8, q = cl(k * 1.3 - RND[n + 210] * 0.3); raider(lerp(x0, x1, q), lerp(y0, y1, q), 4.6); if (n % 3 === 0) spear(lerp(x0, x1, q) - 5, lerp(y0, y1, q) + 6, 34, 1, -0.5 * q); } haze(240, 222, 80, 60, 0.9 * k, AMALEK);
    },
    ban({ now, s }) {
      day(0.4); land(160); const t = ramp(s, 1, 5.4); for (const [x, y, k] of [[88, 194, 1], [190, 186, 1.05], [292, 196, 1]]) booth(x, y, k, 0.7 * (1 - t), AMALEK); camel(116, 252, 0.66, 1, now); ox(212, 252, 0.6, 0.4); donkey(290, 252, 0.6, -1); sheep(256, 266, 0.6, 1); sheep(74, 262, 0.6, 2); for (let n = 0; n < 22; n++) raider(70 + RND[n] * 260, 202 + RND[n + 30] * 22, n % 3 ? 4.4 : 2.8); g.fillStyle = `rgba(6,8,20,${0.5 * t})`; ell(200, 222, 178 * t, 62 * t); g.fill(); g.beginPath(); g.ellipse(200, 222, 178, 62, 0, -Math.PI / 2, -Math.PI / 2 + TAU * t); ink('255,232,186', 0.95, 2.4); above(200, 0.5 * t, now); // 一条线把所有的人和牲畜都圈了进去
    },
    muster({ now, s }) {
      day(0.35); land(148); saul(40, 184, 13, now); for (let b = 0; b < 21; b++) { const c = b % 7, r = Math.floor(b / 7), jd = b === 20, a = ramp(s, 0.4 + b * 0.24, 1 + b * 0.24); if (a <= 0) continue; for (let n = 0; n < 15; n++) { const x = 84 + c * 41 + (n % 5) * 6.2 + RND[b * 15 + n] * 2.4, y = 184 + r * 27 + Math.floor(n / 5) * 6.2 + RND[b * 15 + n + 400] * 2 + (1 - a) * 12; light(x, y, 2.5, jd ? JUDAH : LAMP, a); } if (jd) haze(344, 246, 34, 26, 0.9 * a); } for (const [x, a] of [[76, 176], [366, 176]]) spear(x, 270, 270 - a, 0.9, 0, PALE);
    },
    kenite({ now, s }) {
      day(0.3); land(146); village(104, 170, 0.46, 0.7, now, 0.4); for (let n = 0; n < 8; n++) raider(60 + n * 13, 164 + (n % 2) * 5, 3.2); const t = ramp(s, 0.8, 5.8); shape([[L, 226], [60, 222, 150, 230], [230, 240, 320, 262], [420, 280, R, 284]]); g.lineTo(R, 330); g.lineTo(L, 330); g.closePath(); fill('#0c1226'); shape([[L, 226], [60, 222, 150, 230], [230, 240, 320, 262], [420, 280, R, 284]]); ink(EARTH, 0.9, 1.5); for (let n = 0; n < 46; n++) folk(-120 + RND[n] * 330, 246 + RND[n + 60] * 26, 3.6, 0.62); for (let n = 0; n < 6; n++) spear(-40 + n * 40, 262, 24, 0.7, 0.9, PALE); saul(196, 262, 9.5, now, { a: 0.9 }); // 伏在谷沟里
      road((q) => [lerp(130, 470, q), lerp(178, 208, q)], 14, 30); for (let n = 0; n < 9; n++) { const q = cl(t * 1.05 - n * 0.045), x = lerp(140, 380, q), y = lerp(182, 203, q); one(x, y - 4 + (n % 3) * 7 * q, KENITE, lerp(4.4, 6.4, q), 1, now); } const q = cl(t * 1.05 - 0.45), x = lerp(140, 380, q); camel(x, lerp(186, 212, q), lerp(0.36, 0.56, q), 1, now, t < 1 ? 1 : 0); for (const [d, n] of [[0, 0], [44, 1]]) fade(1 - ramp(s, 0.4, 2), () => tent(150 + d, 184, 0.7, 0.6, KENITE)); prints((u) => [lerp(140, 370, u), lerp(188, 212, u)], t, KENITE, 0.8, 0.08);
    },
    sweep({ now, s }) {
      sky(0.6); land(156); pyramid(-24, 160, 30); pyramid(20, 160, 20); const t = ramp(s, 0.2, 6), fx = lerp(380, 74, t); haze(fx, 212, 110, 70, 0.8, AMALEK); for (let n = 0; n < 110; n++) { const x = 30 + RND[n] * 440, y = 180 + RND[n + 120] * 76, d = cl((x - fx) / 26); raider(x, y, 3.8, 1 - d); out(x, y, 3.8, AMALEK, d * 0.8); } for (let n = 0; n < 36; n++) { const x = fx + 6 + RND[n + 240] * 66, y = 178 + RND[n + 300] * 78; folk(x, y, 4.2); if (n % 4 === 0) spear(x - 5, y + 6, 32, 1, -0.7, PALE); } for (let n = 0; n < 16; n++) { const q = (now * 0.6 + n / 16) % 1; ell(fx + 60 + q * 70, 262 - q * 24 - (n % 4) * 14, 3 + q * 9, 2 + q * 6); fill(`rgba(176,146,116,${0.3 * (1 - q)})`); } saul(fx + 44, 174, 12, now); const k = ramp(s, 4.2, 6); agag(fx + 96, 238, lerp(9, 12, k), now, { tied: k > 0.3, a: k });
    },
    spare({ now, s }) {
      day(0.35); land(160); const t = ramp(s, 0.4, 3.4), f = ramp(s, 2.6, 4.4); haze(262, 214, 170, 90, 0.9 * t); flock(lerp(150, 222, t), 232, now, 0.95); agag(lerp(200, 366, t), 190, 11, now); saul(182, 188, 12, now); // 左边一堆不值钱的，烧掉；右边最好的，留下
      for (const [x, y, r] of [[46, 254, 1.2], [84, 260, -1.4], [28, 264, 0.3]]) at(x, y, r, () => { jar(0, 10, 28, 0.8); }); path([[50, 246], [58, 240], [66, 248], [74, 238], [90, 246]]); ink(WOOD, 0.9, 2); fade(0.55, () => { sheep(100, 262, 0.55, 1); }); if (f > 0) { fire(60, 258, 1.5 * f, now, f); smoke(60, 226, 130, now, f, 1); }
    },
    regret({ now, s }) {
      sky(0.9); land(190); const t = ramp(s, 0.6, 5.6); above(110, lerp(1, 0.5, t), now); sam(84, 232, 13, now); const P = curve([176, 236], [240, 232], [300, 214], [366, 208]), [x, y] = P(t); { const q = g.createLinearGradient(230, 0, 460, 0); q.addColorStop(0, 'rgba(3,5,13,0)'); q.addColorStop(1, `rgba(3,5,13,${0.75 * t})`); g.fillStyle = q; g.fillRect(230, -400, R - 230, 1100); } prints((u) => { const [a, b] = P(u); return [a, b + 14]; }, t, SAUL, 1.2, 0.07); saul(x, y, lerp(14, 10, t), now, { a: lerp(1, 0.75, t) }); // 越走越背着光
    },
    cry({ now, s }) {
      sky(1); const t = ramp(s, 0, 7), a = lerp(-0.95, 0.85, t); moon(200 + Math.sin(a) * 170, 116 - Math.cos(a) * 76, 1, 0); land(200); hill(200, 192, 170, 240); sam(200, 180, 13, now); say(200, 180, -Math.PI / 2, now, SAMUEL, 1, 100, 22, 0.75); for (let n = 0; n < 8; n++) { const q = (now * 0.16 + n / 8) % 1; ell(200 + Math.sin(q * 6 + n) * (8 + q * 30), 164 - q * 130, 3.4 * (1 - q * 0.5), 3.4 * (1 - q * 0.5)); fill(`rgba(${SAMUEL},${0.85 * Math.sin(Math.PI * q)})`); } village(368, 236, 0.4, 0.35 * (1 - t), now, 0.2);
    },
    stele({ now, s }) {
      day(0.75); land(170); hill(208, 150, 130, 210); const t = ramp(s, 0.4, 3), k = ramp(s, 3.8, 6.8); stele(208, 152, 1.05, t); haze(208, 110, 80, 80, 0.8 * t, SAUL); const P = curve([252, 152], [300, 170], [340, 230], [392, 246]); road((q) => { const [x, y] = P(q); return [x, y + 8]; }, 10, 26); prints((q) => { const [x, y] = P(q); return [x, y + 10]; }, k, SAUL, 1.1, 0.09); const [x, y] = P(k); for (let n = 0; n < 7; n++) { const [a, b] = P(cl(k - 0.05 - n * 0.03)); folk(a + (n % 2) * 8, b + 3 + (n % 3) * 4, 3.8); } saul(x, y - 4, 11, now); sam(56, 232, 12, now); one(94, 236, LAMP, 6, 1, now); say(94, 236, Math.PI, now, LAMP, 1, 20, 9); dots((q) => [lerp(104, 184, q), lerp(226, 160, q)], ramp(s, 1, 2.4), LAMP, 11, 1.4);
    },
    bleat({ now, s }) {
      day(0.5); land(164); const t = ramp(s, 2.2, 4.4); sam(96, 232, 13, now); saul(176, 226, 14, now); say(176, 226, Math.PI, now, SAUL, 1 - t, 40, 18, 0.4); const x = lerp(330, 262, t); flock(x, 232, now, 0.95); for (const [a, b] of [[x + 62, 184], [x + 18, 230], [x + 128, 180]]) for (let n = 0; n < 3; n++) { const q = (now * 0.42 + n / 3) % 1; g.beginPath(); g.arc(a, b, 8 + q * 54, Math.PI * 1.08, Math.PI * 1.5); ink('255,236,190', t * 0.95 * Math.sin(Math.PI * q), 1.8); } dots((q) => [lerp(x - 40, 114, q), lerp(196, 222, q) - Math.sin(Math.PI * q) * 34], t, '255,236,190', 16, 1.7); // 声音一直传到撒母耳那里
    },
    stop({ now, s }) {
      day(0.2); land(180); const t = ramp(s, 3, 4.4), a = ramp(s, 0.2, 1.8) * (1 - t); saul(270, 228, lerp(14, 11, t), now); say(270, 228, Math.PI, now, SAUL, a, 60, 20); fade(0.25 + 0.75 * (1 - t), () => { stoneAltar(338, 196, 0.6, now, { fire: 0.7 }); sheep(388, 200, 0.6, 1); dots((q) => [lerp(284, 326, q), lerp(214, 176, q)], 1, SAUL, 5, 1.6); }); sam(116, 226, lerp(13, 16, t), now); above(116, t, now); for (let n = 0; n < 3; n++) { const r = 34 + n * 15 + Math.sin(now * 2 + n) * 1.5; g.beginPath(); g.arc(116, 226, r, -0.8, 0.8); ink(SAMUEL, t * (1 - n * 0.22), 3 - n * 0.6); }
    },
    head({ now, s }) {
      day(0.3); land(150); const t = ramp(s, 0.4, 2.8), k = ramp(s, 4, 6.6); for (let n = 0; n < 12; n++) { const a = Math.PI * (1.06 + (n / 11) * 0.88), x = 160 + Math.cos(a) * 176, y = 238 + Math.sin(a) * 62; tent(x, y, 0.95, 0.7); for (let m = 0; m < 3; m++) folk(x - 8 + m * 8, y + 7, 3); } above(160, t * (1 - 0.6 * k), now); const x = lerp(160, 268, k), y = lerp(lerp(252, 212, t), 236, k); haze(160, 216, 80, 70, t * (1 - k)); fade(ramp(s, 3.2, 4.2), () => { flock(322, 250, now, 0.6); }); prints((q) => [lerp(170, x, q), lerp(222, y + 12, q)], k, SAUL, 1.1, 0.12); saul(x, y, lerp(5, 14, t), now, { king: t }); sam(56, 256, 11, now);
    },
    claim({ now, s }) {
      sky(0.8); land(196); sam(74, 236, 13, now); saul(168, 232, 14, now); say(168, 232, Math.PI, now, SAUL, 1, 44, 18, 0.45); const A = (n) => ramp(s, 0.6 + n * 1.7, 2 + n * 1.7); fade(A(0), () => { haze(110, 110, 70, 50, 0.8, AMALEK); agag(110, 116, 14, now); }); fade(A(1), () => { haze(258, 104, 90, 54, 0.9); flock(232, 112, now, 0.62); }); fade(A(2), () => { crowd(330, 232, 50, 22, 26, { r: 4.6, seed: 90 }); dots((q) => [lerp(186, 276, q), lerp(228, 230, q)], A(2), SAUL, 10, 2); dots((q) => [lerp(318, 280, q), lerp(206, 138, q)], ramp(s, 5.2, 6.4), LAMP, 9, 1.8); }); // 王带回来了；牛羊是他们拿的
    },
    obey({ now, s }) {
      day(0.15); land(186); const t = ramp(s, 2, 5.4); stoneAltar(98, 242, 1.15, now, { fire: 1 - 0.5 * t, smoke: 1 - 0.6 * t }); sheep(28, 252, 0.95, 1); at(28, 252, 0, () => { for (const e of [0, 5]) { shape([[14 + e, -32], [6 + e, -44, -2 + e, -34], [0 + e, -27, 7 + e, -29]]); ink(GOLD, 1, 2.4); } }); ox(166, 262, 0.56, 1); above(98, 1 - t, now); above(300, t, now); haze(300, 226, 90, 80, 1.3 * t); one(300, 226, LAMP, lerp(6.5, 11, t), 1, now); motes(300, 60, 40, 160, Math.PI * 0.36, Math.PI * 0.64, now, t, { n: 24, flow: 0.14 }); const w = ramp(s, 3.6, 6.8); prints((q) => [lerp(312, 392, q), lerp(240, 214, q)], w, GOLD, 1.4, 0.12); // 只是在听、照着走的那一个，光到了那里
    },
    idols({ now, s }) {
      sky(0.8); land(186); mat(110, 264, 104); for (const [x, h] of [[58, 40], [88, 50], [118, 38]]) { shape([[x - 9, 256], [x - 7, 256 - h * 0.5, x - 10, 256 - h * 0.62], [x - 11, 256 - h * 0.8, x - 5, 256 - h * 0.8], [x - 6, 256 - h, x, 256 - h], [x + 6, 256 - h, x + 5, 256 - h * 0.8], [x + 11, 256 - h * 0.8, x + 10, 256 - h * 0.62], [x + 7, 256 - h * 0.5, x + 9, 256]]); g.closePath(); fill('#8a5a3e'); ink('244,196,146', 1, 1.4); seg(x - 8, 256 - h * 0.45, x + 8, 256 - h * 0.45, '244,196,146', 0.7, 1); } for (const [x, a] of [[150, 0.5], [164, -0.5], [176, 1.2]]) at(x, 254, a, () => { seg(-14, 0, 12, 0, WOOD, 1, 2); path([[12, -3], [19, 0], [12, 3]]); g.closePath(); fill('#8a94b4'); }); for (const [x, y] of [[140, 262], [184, 260], [158, 266]]) S.pebble(x, y, 4.4); // 家里的泥像；占卜用的箭和石子
      const t = ramp(s, 2.6, 6), x = 292; one(x, 232, SAUL, lerp(15, 12, t), lerp(1, 0.7, t), now); at(x + t * 30, 214 - Math.sin(t * Math.PI) * 34 + t * 42, Math.sin(t * Math.PI) * 0.7, () => circlet(0, 0, 1.7, 1)); sam(360, 226, 12, now); say(360, 226, Math.PI, now, SAMUEL, 1, 40, 18, 0.45);
    },
    afraid({ now, s }) {
      day(0.15); land(180); const t = ramp(s, 0.4, 3.4), k = ramp(s, 4, 6.6); for (let n = 0; n < 72; n++) { const q = RND[n], x = lerp(300, 236, t) + q * 170 + Math.sin(now * 5 + n) * 1.5, y = 190 + RND[n + 80] * 72; folk(x, y, 5); } haze(260, 224, 100, 70, 0.6 * t, LAMP); saul(lerp(234, 196, t), 228, lerp(14, 9.5, t), now); say(196, 228, Math.PI, now, SAUL, 1, 34, 14, 0.4); const x = lerp(124, 48, k); prints((q) => [lerp(134, x + 14, q), 246], k, SAMUEL, 1.2, 0.16); sam(x, 228, 13, now); // 人从后面压过来，他越缩越小；撒母耳往外走
    },
    tear({ now, s }) {
      sky(0.7); land(236); const t = ramp(s, 0.6, 2.8), cut = s > 3, k = ramp(s, 3, 6), x = 124 - k * 24; haze(x, 120, 170, 150, 0.8, SAMUEL); robe(x, 238, now, cut ? 0 : t * 5, cut); sam(x + 92, 96, 15, now); const px = lerp(lerp(262, 236, t), 276, k); if (cut) scrap(px - 24, lerp(214, 226, k), 1.45, 0.1 + k * 0.2); else { fade(t, () => { for (const d of [-9, 0, 9]) seg(x + 74 + t * 22, 232 + d * 0.7, px - 6, 224 + d, '255,240,214', 0.95, 1.6); }); } saul(px + 14, 222, 15, now);
    },
    given({ now, s }) {
      sky(0.8); land(176); hill(330, 124, 130, 190); const t = ramp(s, 1.4, 5.6); scrap(112, 240, 1.4, -0.1 + Math.sin(now) * 0.02); one(196, 234, SAUL, 13, lerp(1, 0.6, t), now); const x = lerp(196, 330, t), y = lerp(218, 104, t) - Math.sin(t * Math.PI) * 34; at(x, y, 0, () => circlet(0, 0, 1.5, 0.9)); dots((q) => { const u = q * t; return [lerp(196, 330, u), lerp(218, 104, u) - Math.sin(u * Math.PI) * 34]; }, 1, GOLD, 16, 1.3); const k = ramp(s, 4, 6.4); above(330, k, now); haze(330, 116, 70, 60, 1.2 * k); one(330, 118, GOLD, 7, 0.35 + 0.65 * k, now); sam(44, 206, 12, now); // 远处山上的那一个，还没说是谁
    },
    glory({ now, s }) {
      sky(0.9); const t = ramp(s, 0.2, 7); above(200, 1.25, now, -80); haze(200, 0, 330, 190, 1.1); clouds(cl(1.6 - t * 1.6), t * 260); land(196); for (let n = 0; n < 15; n++) { const x = 40 + n * 23 + RND[n] * 12, y = 226 + RND[n + 20] * 30, a = 0.55 + 0.45 * Math.sin(now * (2 + RND[n + 40] * 2) + n * 2); folk(x, y, 4.6, a); } saul(292, 216, 10, now, { a: 0.7 + 0.3 * Math.sin(now * 2.6) }); sam(120, 216, 11, now); // 底下的光一明一暗，上面的一直不变
    },
    bow({ now, s }) {
      day(0.3); land(166); const t = ramp(s, 0.4, 2.8), k = ramp(s, 3.6, 5.8); stoneAltar(96, 236, 1, now, { fire: 1, smoke: 0.8 }); for (let n = 0; n < 7; n++) one(272 + (n % 4) * 31 + (n > 3 ? 14 : 0), 198 + (n > 3 ? 24 : 0), LAMP, 7, 1, now); crowd(340, 250, 90, 16, 30, { r: 3.8, seed: 200 }); above(96, 0.5 + 0.4 * k, now); prints((q) => [lerp(262, lerp(262, 176, t) + 12, q), 252], t, SAUL, 1.1, 0.14); prints((q) => [lerp(262, lerp(250, 212, t) + 12, q), 236], t, SAMUEL, 1, 0.2); sam(lerp(262, 212, t), 216, 11, now); saul(lerp(250, 166, t), lerp(222, 256, k), 12, now, { a: 1 }); // 扫罗的光低到地上
    },
    agag({ now, s }) {
      day(0.35); land(164); for (let n = 0; n < 12; n++) { const a = Math.PI * (1.02 + (n / 11) * 0.96), x = 210 + Math.cos(a) * 176, y = 200 + Math.sin(a) * 20, h = 13 + RND[n] * 17, w = 9 + RND[n + 20] * 6, q = (RND[n + 40] - 0.5) * 7; path([[x - w, y], [x - w * 0.8 + q, y - h * 0.7], [x - w * 0.2 + q, y - h], [x + w * 0.6 + q, y - h * 0.82], [x + w, y - h * 0.3], [x + w * 0.9, y]]); g.closePath(); fill(n % 2 ? '#46506c' : '#3c4664'); ink(STONE, 0.95, 1.1); } sam(104, 226, 15, now); const t = ramp(s, 0.2, 4.6), x = lerp(400, 218, t); prints((q) => [lerp(410, x + 16, q), 250], t, AMALEK, 1.2, 0.1); agag(x, 232 - Math.abs(Math.sin(now * 5)) * 7 * (1 - ramp(s, 4.6, 5.4)), 14, now); say(x, 230, Math.PI, now, AMALEK, ramp(s, 4, 5), 34, 18, 0.45); blade(70, 256, 0.9, 1.2);
    },
    end({ now, s }) {
      sky(0.6); land(172); const t = ramp(s, 3.6, 5.6); for (let n = 0; n < 5; n++) { const x = [34, 86, 140, 62, 116][n], y = [202, 210, 200, 244, 248][n], a = ramp(s, n * 0.3, 0.9 + n * 0.3); one(x, y, '246,190,206', 9, 0.6 * a, now); g.setLineDash?.([3, 3]); ring(x + 19, y + 7, 5.6, LAMP, 0.95 * a, 1.5); g.setLineDash?.([]); if (n % 2 === 0) tears(x, y, y + 32, now + n * 0.7, a); } // 丧了孩子的母亲：身边只剩空圈
      sam(276, 214, 13, now); light(334, 236, 14, AMALEK, 1 - t); ring(334, 236, 14, AMALEK, t, 2.2); ring(334, 236, 23, AMALEK, 0.45 * t, 1.1); at(lerp(334, 368, t), lerp(219, 262, t * t), Math.sin(t * Math.PI) * 0.7, () => circlet(0, 0, 1.6, 1)); blade(306, 262, 1, lerp(0.2, 1.3, t)); above(300, 0.5, now);
    },
    homes({ now, s }) {
      day(0.35); land(176); hill(56, 124, 130, 214); hill(350, 120, 130, 214); village(56, 128, 0.42, 0.7, now, 0.1); village(350, 124, 0.42, 0.7, now, 0.5); const t = ramp(s, 0.2, 6.4), A = curve([196, 258], [150, 240], [120, 196], [82, 134]), B = curve([210, 258], [256, 240], [284, 196], [320, 130]); road(A, 26, 6, 0.7); road(B, 26, 6, 0.7); for (const [P, c] of [[A, SAMUEL], [B, SAUL]]) prints(P, t, c, 1.2, 0.05); const [x, y] = A(t), [u, v] = B(t); sam(x, y - 5, lerp(12, 8, t), now); saul(u, v - 5, lerp(12, 8, t), now);
    },
    never({ now, s }) {
      sky(1); land(196); hill(52, 158, 130, 236); hill(348, 158, 130, 236); village(20, 164, 0.36, 0.5, now, 0.1); village(378, 164, 0.36, 0.5, now, 0.5); const t = ramp(s, 0.4, 6); sam(74, 146, 12, now, 0.6); tears(74, 146, 164, now, 1); saul(326, 146, 11, now, { a: lerp(1, 0.7, t) }); above(326, 1 - 0.85 * t, now); haze(200, 226, 230, 90, 0.8 * t, '8,12,28'); road((q) => [lerp(110, 290, q), 240 + Math.sin(q * Math.PI) * 14], 12, 12, 1 - 0.85 * t); tufts(228, 40, now, 60 * t); // 中间那条路上再没有人走
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
