// 《撒母耳记上》第 20 章故事版的画面：约拿单用射箭给大卫报信。
// 光：大卫 金，约拿单 青绿，扫罗 紫加冠，押尼珥 天青，童子 嫩黄绿的小光，臣仆 蓝白，耶西一家 橙。上帝不画样子，只有从上面来的金光。
// 城在左边，以色磐石（一块大石，底下堆着小石头）在右边，大卫躲在它后面。箭从左往右射。初一是新月，天上只有一弯细月。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { STONE, WOOD } from './1samuel-5.js';
import { JON, SAUL, court } from './1samuel-18.js';

export const ABNER = '120,204,220';
const BOY = '206,236,128', JESSE = '236,158,96', CORD = '236,190,130';
const RND = (() => { const r = seeded(2020); return Array.from({ length: 700 }, () => r()); })();

export const BEATS = [
  { at: '他竟要夺我的命', set: 'fled', dur: 6.5, p: {} },
  { at: '绝不会的！你不会死', set: 'never', dur: 6.5, p: {} },
  { at: '我和死亡之间只差一步', set: 'step', dur: 6.5, p: {} },
  { at: '一直到第三天晚上', set: 'plan', dur: 7, p: {} },
  { at: '就说大卫赶回伯利恒', set: 'kin', dur: 6, p: {} },
  { at: '他若大发烈怒', set: 'signs', dur: 7, p: {} },
  { at: '来，我们到田野去', set: 'out', dur: 6.5, p: {} },
  { at: '愿耶和华与你同在', set: 'with', dur: 6.5, p: {} },
  { at: '从我家断绝你的慈爱', set: 'house', dur: 7, p: {} },
  { at: '我要向它旁边射三支箭', set: 'three', dur: 7, p: {} },
  { at: '箭在你这一边，拿过来', set: 'near', dur: 7, p: {} },
  { at: '大卫就要走', set: 'far', dur: 7, p: {} },
  { at: '耶和华在你我中间，直到永远', set: 'between', dur: 6.5, p: {} },
  { at: '大卫的位子空着', set: 'feast', dur: 7, p: {} },
  { at: '那天扫罗什么也没说', set: 'silent', dur: 6.5, p: {} },
  { at: '昨天、今天都没有来吃饭', set: 'second', dur: 7, p: {} },
  { at: '你和你的王位就一天站不稳', set: 'throne', dur: 7, p: {} },
  { at: '扫罗把矛向他投去', set: 'hurl', dur: 6.5, p: {} },
  { at: '从桌子旁站了起来', set: 'leave', dur: 6.5, p: {} },
  { at: '有一个小童子跟着他', set: 'morning', dur: 7, p: {} },
  { at: '他就把箭射到童子前面去', set: 'shoot', dur: 7, p: {} },
  { at: '约拿单就在他身后喊', set: 'call', dur: 6.5, p: {} },
  { at: '童子捡起那些箭', set: 'gather', dur: 7, p: {} },
  { at: '去，拿回城里', set: 'city', dur: 6.5, p: {} },
  { at: '拜了三次', set: 'bow', dur: 7.5, p: {} },
  { at: '直到大卫哭得更厉害', set: 'weep', dur: 7, p: {} },
  { at: '平平安安地去吧', set: 'part', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, jar, path, ring, seg, sky } = K;
  const C = court(K), { above, arrow, bow, bowl, box, cam, curve, david, day, fade, folk, haze, house, jon, lance, out, land, loaf, mat, olive, one, palace, prints, quad, road, room, saul, say, seat, shape, sheep, stoneAltar, tears, tufts, village, wallLamp } = C;
  const boy = (x, y, r, now, a = 1, run = 0) => { haze(x, y, r * 5, r * 4, 0.4 * a, BOY); one(x, y - Math.abs(Math.sin(now * 8)) * 4 * run, BOY, r, a, now); };
  /** 一弯细月：每月头一天，太阳刚下山时在西边 */
  const crescent = (x, y, r, a = 1) => fade(a, () => { haze(x, y, r * 4, r * 4, 0.7); shape([[x - r * 0.1, y - r], [x - r * 1.35, y - r * 0.5, x - r * 1.1, y + r * 0.35], [x - r * 0.7, y + r * 1.25, x + r * 0.45, y + r * 0.92], [x - r * 0.5, y + r * 0.8, x - r * 0.8, y + r * 0.1], [x - r * 0.95, y - r * 0.5, x - r * 0.1, y - r]]); g.closePath(); fill('#f0dfae'); ink(GOLD, 1, 1); });
  /** 以色磐石：一块大石，底下堆着小石头。底边中间在 (x, y)，高约 74 */
  const ezel = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-48, 2], [-44, -16], [-34, -30], [-32, -54], [-14, -76], [0, -64], [18, -68], [26, -46], [42, -36], [45, -14], [52, 2]]); g.closePath(); fill('#3a4566'); ink(STONE, 1, 1.7); for (const P of [[[-20, -64], [-10, -46, -18, -28], [-24, -16, -16, -4]], [[0, -64], [8, -50, 12, -38]], [[12, -38], [24, -30, 26, -12]], [[-34, -40], [-26, -36, -18, -30]]]) { shape(P); ink(STONE, 0.45, 1.1); } for (let n = 0; n < 13; n++) { if (n % 3 === 1) continue; const e = -56 + n * 9.3 + RND[n] * 3, w = 8 + RND[n + 20] * 5, h = 6 + RND[n + 40] * 5; ell(e, 1 - h * 0.4 + (n % 2) * 3, w, h, (RND[n + 60] - 0.5) * 0.5); fill(n % 2 ? '#4a5472' : '#59607c'); ink(STONE, 0.95, 1.1); } });
  /** 插在地里的箭：落点在 (x, y) */
  const stuck = (x, y, k, a = 1, rot = 0.95) => fade(a, () => { arrow(x, y, k, rot); ell(x, y, 7 * k, 2 * k); ink(CORD, 0.8, 1); });
  /** 飞着的箭：后面拖几道短风线 */
  const flying = (x, y, k, rot) => { at(x, y, rot, () => { for (let n = -1; n <= 1; n++) seg(-50 * k - 40 - (n + 1) * 8, n * 4, -50 * k - 8, n * 4, '255,244,214', 0.7, 1.2); }); arrow(x, y, k, rot); };
  /** 田野：左边远处是城，右边是磐石 */
  const field = (now, { dawnK = 0.7, stone = [284, 214, 0.9], city = 1, gy = 158 } = {}) => { sky(1 - dawnK * 0.9); dawn(dawnK); land(gy, 1); if (city) village(34, gy + 18, 0.40, 0.6, now, 3); tufts(gy + 22, 96, now, 150); if (stone) ezel(...stone); };
  /** 矮桌、碗、饼 */
  const table = (now, tip = 0) => { for (const [x, y] of [[92, 236], [300, 236]]) box(x, y, 8, 22, '#4a3424', WOOD, 1, 1.1); quad([[82, 238], [112, 198], [290, 198], [320, 238]], '#6a4a2e', CORD, 1, 1.6); for (const q of [0.33, 0.66]) seg(lerp(82, 112, q), lerp(238, 198, q), lerp(320, 290, q), lerp(238, 198, q), CORD, 0.35, 0.9); box(82, 238, 238, 7, '#5a3e26', CORD, 1, 1.3); for (const [x, y, n] of [[128, 212, 0], [172, 208, 1], [222, 210, 2], [140, 232, 3], [262, 230, 4]]) at(x, y, tip * (n % 2 ? 0.4 : -0.35), () => bowl(0, 0, 0.72, 1)); for (const [x, y] of [[196, 228], [212, 231], [204, 223]]) loaf(x, y, 10); jar(238, 230, 30); };
  /** 宴席的屋子：扫罗靠墙坐，押尼珥在旁边，大卫的位子在右前方 */
  const hall = (now, { stand = 1, li = 1, tip = 0, r = 13, red = 0, jx = 246, jy = 166 } = {}) => { room(now, { FY: 150, door: 356, open: 0.25 }); wallLamp(196, 82, now, li); haze(66, 160, 80, 60, 0.7 * red, '220,60,56'); seat(66, 206, 1.35); saul(66 + Math.sin(now * 12) * 1.3 * red, 158, r, now); mat(132, 184, 24); one(134, 166, ABNER, 10, 1, now); mat(246, 184, 24); jon(jx, lerp(170, jy, stand), 11, now); table(now, tip); };
  const place = (now, a = 1) => { mat(346, 250, 34); haze(348, 230, 34, 26, 0.5 * a); for (let n = 0; n < 9; n++) { g.beginPath(); g.arc(348, 228, 13, n * TAU / 9 + now * 0.1, n * TAU / 9 + now * 0.1 + 0.42); ink(GOLD, a * (0.85 + 0.15 * Math.sin(now * 2)), 2.4); } };
  return {
    fled({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 3.2, 4.4); sky(1); land(150, 1); village(50, 164, 0.44, 0.6, now, 5); palace(330, 178, 0.66, now, 0.7); const P = curve([48, 176], [60, 236], [120, 250], [196, 234]); road(P, 10, 24); prints(P, t, GOLD, 1, 0.05); const [x, y] = P(t); david(x - 6, y - 10, 11, now); jon(lerp(296, 252, t), lerp(206, 224, t), 11, now); say(x - 6, y - 10, 0, now, GOLD, k, 24, 15); for (let n = 0; n < 4; n++) { const q = (now * 0.5 + n / 4) % 1; seg(x - 22 - q * 24, y - 16 + n * 5, x - 34 - q * 34, y - 16 + n * 5, GOLD, (1 - t) * 0.9, 1.4); }
    },
    never({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 5); sky(1); land(160); palace(74, 200, 0.76, now); saul(74, 214, 12, now); jon(lerp(262, 222, t), 224, 12, now); david(320, 232, 10.5, now); for (let n = 0; n < 9; n++) { const q = (now * 0.14 + n / 9) % 1, big = n % 3 === 0; ell(lerp(92, 208, q), lerp(208, 220, q) - Math.sin(Math.PI * q) * 40, big ? 5.4 : 2.2, big ? 5.4 : 2.2); fill(`rgba(${SAUL},${0.95 * t * Math.sin(Math.PI * q)})`); } say(lerp(262, 222, t), 224, 0.08, now, JON, k, 56, 16); haze(320, 232, 60, 44, 0.8 * k, JON); // 父亲的大事小事都会传到他这里
    },
    step({ now, s }) {
      const t = ramp(s, 0.3, 4.4); sky(0.9); land(176); g.fillStyle = '#05070f'; g.beginPath(); g.moveTo(238, 210); g.lineTo(246, 232); g.lineTo(234, 252); g.lineTo(244, 300); g.lineTo(R, 300); g.lineTo(R, 210); g.closePath(); g.fill(); seg(L, 210, 238, 210, STONE, 1, 2); path([[238, 210], [246, 232], [234, 252], [244, 300]]); ink(STONE, 1, 2); for (let n = 0; n < 18; n++) { path([[236 - n * 34, 214], [230 - n * 34, 232], [238 - n * 34, 250]]); ink(STONE, 0.3, 1); } for (const [a, b] of [[322, 262]]) out(a, b, 10, 0.8, '150,164,196'); const X = lerp(80, 222, t); prints((q) => [lerp(0, X - 4, q), 208], 1, GOLD, 1.4, 0.07); david(X, 190 - Math.abs(Math.sin(t * 12)) * 4 * (t < 1 ? 1 : 0), 12, now); for (let n = 0; n < 5; n++) { const q = (now * 0.4 + n / 5) % 1; ell(242 + n * 3 + q * 6, 214 + q * q * 70, 2.4, 2); fill(`rgba(${STONE},${t * (1 - q)})`); } // 再走一步就是深坑，边上的碎石往下掉
    },
    plan({ now, s }) {
      const t = ramp(s, 0.6, 3.4), u = ramp(s, 3, 6.8); sky(1); land(156, 1); { const m = Math.min(2.6, u * 2.6), n = Math.floor(m), q = m - n; crescent(lerp(190, 330, q), 34 + q * q * 118, 11 + n * 2.4, Math.min(1, q * 6) * (q > 0.85 ? (1 - q) / 0.15 : 1)); } box(18, 118, 116, 92, '#2a3560', STONE, 1, 1.6); seg(12, 118, 140, 118, STONE, 1, 3.4); for (let y = 130; y < 210; y += 13) seg(18, y, 134, y, STONE, 0.18, 0.7); box(44, 142, 64, 68, 'rgba(255,206,122,0.85)', WOOD, 1, 2.4); saul(60, 178, 7, now); folk(76, 180, 5, 1, now); seg(52, 194, 100, 194, WOOD, 1, 4); ring(93, 181, 6, '120,60,20', t, 1.8); const x = lerp(94, 352, t), y = lerp(180, 196, t) + Math.sin(Math.PI * t) * 50; prints((q) => [lerp(104, 340, q), lerp(214, 236, q) + Math.sin(Math.PI * q) * 20], t, GOLD, 1, 0.06); if (t > 0.8) { david(x, y, 9.5, now); ezel(322, 226, 0.86); } else { ezel(322, 226, 0.86); david(x, y, 9.5, now); } // 桌边空出一个位子，他躲到石头后面，过三个晚上
    },
    kin({ now, s }) {
      const t = ramp(s, 0.4, 3.4); sky(0.8); crescent(56, 44, 10); land(156, 1); village(62, 176, 0.44, 0.9, now, 3); house(290, 214, 1.05, now, { stair: 1 }); stoneAltar(178, 246, 1.05, now, { fire: 0.5 + 0.5 * t, smoke: 0.9 }); one(232, 232, JESSE, 10, 1, now); for (let n = 0; n < 9; n++) { const a = Math.PI * (0.06 + n * 0.11), x1 = 178 + Math.cos(a) * 98, y1 = 226 + Math.sin(a) * 32, q = cl(t * 1.3 - n * 0.03), x = lerp(290, x1, q), y = lerp(206, y1, q); one(x, y, n % 3 ? LAMP : JESSE, n % 3 === 1 ? 5 : 6.6, 1, now); } for (const [x, y] of [[62, 246], [38, 238]]) sheep(x, y, 0.6, 0, 1);
    },
    signs({ now, s }) {
      const a = ramp(s, 0.4, 1.8), b = ramp(s, 3, 4.6); day(0.2); land(164); box(196, 34, 8, 166, '#2a3560', STONE, 0.9, 1.2); g.save(); g.beginPath(); g.rect(200, -300, R, 700); g.clip(); haze(300, 160, 260, 170, 0.8 * b, '190,40,44'); g.restore(); haze(100, 170, 150, 90, 0.6 * a); saul(100, 148, 13, now, a); say(100, 148, Math.PI / 2, now, GOLD, a, 34, 18, 0.6); david(100, 262 - 24 * a, 9.5, now, a * (1 - 0.35 * b)); const w = Math.sin(now * 14) * 1.6 * b; fade(b, () => { saul(312 + w, 148, 16, now); lance(240, 214, 108, 1, lerp(0, 0.16, b)); for (let n = 0; n < 6; n++) { const q = (now * 0.55 + n / 6) % 1, x = 280 + n * 13, y = 172 + q * 42; path([[x, y], [x + 5, y + 7], [x - 2, y + 13], [x + 3, y + 21]]); ink('240,110,86', Math.sin(Math.PI * q), 2); } david(lerp(300, 356, b), lerp(236, 252, b), 7.5, now); }); // 左：他说「好」；右：他大发烈怒
    },
    out({ now, s }) {
      const t = ramp(s, 0, 6); sky(0.9); land(146, 1); village(66, 188, 0.70, 0.7, now, 3); tufts(184, 90, now, 150); ezel(352, 196, 0.6); olive(262, 184, 0.7, now); const P = curve([66, 194], [80, 250], [170, 256], [290, 226]); road(P, 12, 34); prints(P, t, GOLD, 1, 0.045); const [x, y] = P(lerp(0.12, 0.86, t)); david(x, y - 12, lerp(8, 11, t), now); jon(x + 27, y - 17, lerp(8, 11, t), now); say(x + 27, y - 17, Math.PI, now, JON, 0.7, 10, 13);
    },
    with({ now, s }) {
      const t = ramp(s, 0.6, 5.4), X = lerp(170, 306, t); sky(1); land(166); tufts(186, 80, now, 130); prints((q) => [lerp(160, X - 8, q), 246], t, GOLD, 1.1, 0.09); jon(92, 220, 12.5, now); say(92, 220, 0, now, JON, 1 - 0.6 * t, 40, 16); haze(X, 150, 60, 120, 0.4 + 0.6 * t); for (let n = 0; n < 26; n++) { const q = (now * 0.13 + RND[n]) % 1; ell(X + (RND[n + 30] - 0.5) * lerp(110, 26, q), lerp(-20, 212, q), 1.8, 3.8); fill(`rgba(${GOLD},${(0.3 + 0.7 * t) * Math.sin(Math.PI * q)})`); } david(X, 226, lerp(11, 14, t), now); // 他走到哪里，光就跟到哪里
    },
    house({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.8, 6); sky(1); land(156); above(200, 0.5, now); house(82, 206, 0.95, now, { stair: -1 }); house(318, 206, 0.95, now, { stair: 1 }); const A = lerp(82, 158, t), B = lerp(318, 242, t); for (const [c, w] of [['60,40,26', 6], [CORD, 3]]) { shape([[A + 10, 200], [200, 216, B - 10, 200]]); ink(c, t, w); shape([[118, 240], [200, 266, 282, 240]]); ink(c, k, w); } for (const [x0, e, c] of [[82, 1, JON], [318, -1, GOLD]]) for (let n = 0; n < 9; n++) { const q = ramp(k, n * 0.07, n * 0.07 + 0.35), x = x0 + ((n % 3) - 1) * 28 + (Math.floor(n / 3) % 2) * 8 * e, y = 222 + Math.floor(n / 3) * 17; one(lerp(x0, x, q), lerp(206, y, q), c, 5, q, now); } jon(A, 200, 12, now); david(B, 200, 12, now); // 两个人中间一条绳，后来两家的后代中间也有一条
    },
    three({ now, s }) {
      field(now, { dawnK: 0.35, stone: [300, 224, 1.05] }); let dr = 0; [1, 2.7, 4.4].forEach((a, n) => { const f = cl((s - a) / 0.8); if (s < a) dr = Math.max(dr, ramp(s, a - 0.9, a - 0.1)); else { const x1 = 214 - n * 16, y1 = 250 - n * 5; if (f < 1) flying(lerp(104, x1, f), lerp(196, y1, f) - Math.sin(Math.PI * f) * 46, 0.9, lerp(-0.45, 0.75, f)); else stuck(x1, y1, 0.9); } }); jon(68, 210, 12, now); bow(98, 202, 1, -0.3, dr); if (dr > 0) at(98, 202, -0.3, () => arrow(20 - dr * 20, 0, 0.95, 0)); david(128, 262, 9, now); say(68, 210, 0.7, now, JON, 0.5, 18, 15); // 他先说好：朝石头旁边射三支
    },
    near({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3.2, 6.2); field(now, { dawnK: 0.55, stone: null }); const x = lerp(344, 112, k), y = lerp(184, 262, Math.min(1, k * 1.6)); if (k < 0.2) { david(x, y, 8, now); ezel(320, 214, 0.86); } else { ezel(320, 214, 0.86); david(x, y, lerp(8, 11, k), now); } prints((q) => [lerp(346, x + 8, q), 270], k, GOLD, 1, 0.07); for (const n of [0, 1, 2]) stuck(150 + n * 17, 246 - (n % 2) * 9, 0.9); boy(lerp(120, 236, t), 234, 7.5, now, 1, t > 0 && t < 1 ? 1 : 0); jon(54, 212, 12, now); bow(84, 206, 0.85, 0.1, 0); say(54, 212, 0.05, now, JON, t * (1 - 0.5 * k), 60, 34, 0.35); haze(130, 236, 130, 50, 0.7 * k); // 箭落在童子的这一边：回来吧
    },
    far({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3.2, 6.4); field(now, { dawnK: 0.2, stone: null }); const P = curve([252, 178], [300, 212], [350, 200], [396, 168]); prints(P, k, GOLD, 1, 0.07); const [x, y] = P(k * 0.8); david(x, y - 4, lerp(9, 6, k), now); ezel(226, 206, 0.86); for (const n of [0, 1, 2]) stuck(306 + n * 18, 250 - (n % 2) * 9, 0.9); boy(lerp(110, 176, t), 240, 7.5, now, 1, t > 0 && t < 1 ? 1 : 0); jon(50, 214, 12, now); bow(80, 208, 0.85, 0.1, 0); say(50, 214, 0.05, now, JON, t * (1 - 0.5 * k), 50, 34, 0.35); // 箭落在童子前面：走吧，越远越好
    },
    between({ now, s }) {
      const t = ramp(s, 0.4, 4.4); sky(1); land(180); tufts(200, 70, now, 110); jon(lerp(150, 96, t), 220, 13, now); david(lerp(250, 304, t), 220, 13, now); above(200, 0.4 + 0.6 * t, now); haze(200, 200, 80 + 40 * t, 120, 1.1 * t); for (let n = 0; n < 30; n++) { const q = (now * 0.14 + RND[n]) % 1; ell(200 + (RND[n + 40] - 0.5) * lerp(130, 36, q), lerp(0, 236, q), 1.8, 4); fill(`rgba(255,236,190,${t * Math.sin(Math.PI * q)})`); } for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const u = (now * 0.2 + n / 6) % 1; ell(200 + e * lerp(16, 84, u), 220 + Math.sin(u * 6 + n) * 3, 2, 2); fill(`rgba(${GOLD},${t * Math.sin(Math.PI * u)})`); }
    },
    feast({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.8, 4.8); hall(now, { stand: t, jy: 142 }); place(now, k); bowl(320, 262, 0.8, 1); for (let n = 0; n < 3; n++) folk(120 + n * 62, 268, 6.4, 1, now); haze(348, 232, 50, 30, 0.5 * k); // 约拿单站着；大卫的席子上没有人
    },
    silent({ now, s }) {
      const t = ramp(s, 0.2, 4.6); cam(lerp(1, 1.12, t), lerp(200, 208, t), 200, lerp(200, 194, t), () => { hall(now, { stand: 0, li: 1 - 0.65 * t }); place(now, 1); bowl(330, 266, 0.9, 1); loaf(356, 266, 10); for (let n = 0; n < 3; n++) { const u = (now * 0.2 + n / 3) % 1; ell(330 + Math.sin(u * 6 + n) * 3, 254 - u * 22, 3 + u * 4, 2 + u * 3); fill(`rgba(220,226,246,${0.35 * (1 - t) * (1 - u)})`); } }); g.fillStyle = `rgba(6,9,22,${0.3 * t})`; g.fillRect(L, -400, R - L, 1100); // 灯暗下去，饭菜凉了，没有人说话
    },
    second({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 3, 5.4); hall(now, { stand: 0 }); place(now, 0.6 + 0.4 * t); for (let n = 0; n < 2; n++) fade(n ? ramp(s, 0.6, 1.6) : 1, () => bowl(314 + n * 32, 266, 0.8, 1)); for (let n = 0; n < 12; n++) if (n / 12 < t) { const u = (n + 0.5) / 12; ell(lerp(84, 332, u), lerp(150, 222, u) - Math.sin(Math.PI * u) * 40, 2.2, 2.2); fill(`rgba(${SAUL},${0.9 * (1 - k)})`); } say(246, 170, Math.PI, now, JON, k, 40, 15); fade(k, () => { haze(246, 74, 90, 46, 0.8, JESSE); g.save(); ell(246, 78, 74, 40); g.clip(); g.fillStyle = '#1c2648'; g.fillRect(150, 30, 190, 100); land(92, 0.6); house(272, 104, 0.42, now, { stair: 1 }); stoneAltar(218, 108, 0.42, now, { fire: 1, smoke: 0.6 }); for (let n = 0; n < 4; n++) one(232 + n * 9, 108 + (n % 2) * 3, JESSE, 2.8, 1, now); g.restore(); }); // 他照约好的话说：去伯利恒献祭了
    },
    throne({ now, s }) {
      const t = ramp(s, 0.4, 3.2), k = ramp(s, 2.6, 5.4); room(now, { FY: 168 }); haze(84, 200, 130, 90, t, '220,60,56'); saul(84 + Math.sin(now * 13) * 1.4 * t, 204, lerp(13, 17, t), now); for (let n = 0; n < 6; n++) { const q = (now * 0.55 + n / 6) % 1, x = 116 + q * 60, y = 184 + n * 8; path([[x, y], [x + 7, y - 5], [x + 13, y + 2], [x + 21, y - 3]]); ink('240,110,86', t * Math.sin(Math.PI * q), 2); } jon(206, 226, 12, now); haze(306, 236, 110, 60, 0.95 * k); david(306, 252, lerp(5, 13, k), now); const w = (0.12 + Math.sin(now * 2.6) * 0.09) * k; at(292, 238 - 18 * k, w, () => seat(0, 0, 1.5));  // 大卫的光一升起来，底下的王位就摇晃
    },
    hurl({ now, s }) {
      const u = cl((s - 1.2) / 0.6), k = ramp(s, 1.7, 2.6), j = ramp(s, 1.3, 1.9); hall(now, { stand: 1, jx: lerp(246, 290, j), jy: lerp(160, 176, j), red: 1, r: 14.5, tip: k }); place(now, 0.6); const x = lerp(120, 262, u), y = lerp(136, 118, u), r = Math.PI / 2 - 0.12; if (u > 0 && u < 1) for (let n = 0; n < 5; n++) seg(x - 150, y + 14 + n * 3, x - 96, y + 6 + n * 3, '232,240,255', 0.8, 1.3); if (u >= 1) for (let n = 0; n < 7; n++) { const a = -1.5 + n * 0.5, q = 9 + RND[n] * 9; path([[x, y], [x + Math.cos(a) * q * 0.5, y + Math.sin(a) * q * 0.5 + 2], [x + Math.cos(a) * q, y + Math.sin(a) * q]]); ink('250,240,216', 0.95 * k, 1.5); } g.save(); g.beginPath(); g.rect(L, -300, x + 6 - L, 700); g.clip(); at(x - Math.sin(r) * 128, y + Math.cos(r) * 128, u >= 1 ? Math.sin(now * 24) * 0.012 * Math.max(0, 2.6 - s) : 0, () => lance(0, 0, 112, 1.1, r)); g.restore();
    },
    leave({ now, s }) {
      const t = ramp(s, 0.8, 5.4); cam(1.12, 214, 200, 200, () => { room(now, { FY: 150, door: 330, open: 0.8 }); wallLamp(196, 82, now, 0.8); seat(66, 206, 1.35); saul(66, 158, 12, now, 0.85); mat(132, 184, 24); one(134, 166, ABNER, 9, 0.9, now); lance(135, 133, 112, 1.1, Math.PI / 2 - 0.12); mat(246, 184, 24); table(now, 1); const X = lerp(246, 332, t), Y = lerp(168, 146, t) + Math.sin(Math.PI * t) * 26; prints((q) => [lerp(250, X, q), lerp(186, 160, q) + Math.sin(Math.PI * q) * 20], t, JON, 1, 0.12); haze(X, Y, 60, 46, 0.7, '220,90,80'); jon(X, Y, lerp(12.5, 10, t), now); bowl(276, 262, 1.1, 1); loaf(304, 262, 11); }); // 他那一份饭，一口没动
    },
    morning({ now, s }) {
      const t = ramp(s, 0, 5.6); field(now, { dawnK: 0.5 + 0.35 * t, stone: null, city: 0 }); haze(430, 150, 280, 70, 1, '255,206,140'); village(56, 184, 0.65, 0.6, now, 3); david(348, 184, 8, now, 0.95); ezel(318, 220, 0.95); const P = curve([56, 192], [70, 240], [120, 248], [196, 232]); road(P, 10, 26, 0.7); const [x, y] = P(t); prints(P, t, JON, 1, 0.05); jon(x, y - 12, lerp(8, 12, t), now); bow(x + lerp(18, 28, t), y - 18, lerp(0.6, 0.95, t), 0, 0); const [a, b] = P(Math.max(0, t - 0.14)); boy(a - 4, b - 6, lerp(5, 7.5, t), now, 1, t < 0.99 ? 1 : 0);
    },
    shoot({ now, s }) {
      // 童子往前跑；箭从他头上飞过去，落在更远的地方
      const r = ramp(s, 0.3, 4.2), a = 1.9, f = cl((s - a) / 1.7), dr = ramp(s, 0.6, 1.7) * (s < a ? 1 : 0); field(now, { dawnK: 0.85, city: 1, stone: null }); david(292, 176, 8, now, 0.95); ezel(262, 208, 0.86); jon(46, 214, 13, now); bow(80, 204, 1.15, -0.32, dr); if (s < a) at(80, 204, -0.32, () => arrow(20 - dr * 23, 0, 1.05, 0)); const bx = lerp(92, 226, r); prints((q) => [lerp(90, bx - 6, q), 254], r, BOY, 0.9, 0.08); boy(bx, 240, 8, now, 1, r > 0 && r < 1 ? 1 : 0); const Y = (q) => lerp(196, 248, q) - Math.sin(Math.PI * q) * 128; for (let n = 0; n < 22; n++) { const q = n / 22; if (q > f) break; ell(lerp(100, 352, q), Y(q), 1.5, 1.5); fill('rgba(255,236,190,0.6)'); } if (s >= a) { if (f < 1) flying(lerp(100, 352, f), Y(f), 1.1, Math.atan2(52 - Math.cos(Math.PI * f) * Math.PI * 128, 252)); else stuck(352, 248, 1.1, 1, 1.02); }
    },
    call({ now, s }) {
      const t = ramp(s, 0.6, 2.4), k = ramp(s, 3, 5.6); cam(1.16, 204, 210, 206, () => { field(now, { dawnK: 0.85, city: 1, stone: null }); david(292, 176, lerp(8, 10, t), now, 0.95); ezel(262, 208, 0.86); haze(296, 176, 50, 36, 0.8 * k); jon(62, 216, 13, now); bow(74, 244, 0.8, 1.3, 0); say(62, 216, 0.06, now, JON, 1, 150, 18, 0.32); say(62, 216, 0.06, now + 1.7, JON, 1, 150, 18, 0.32); boy(lerp(214, 296, k), 240, 8, now, 1, k > 0 && k < 1 ? 1.3 : 0); prints((q) => [lerp(206, 290, q), 254], k, BOY, 0.9, 0.12); for (const n of [0, 1, 2]) stuck(330 + n * 15, 250 - (n % 2) * 9, 0.95, 1, 1.02); }); // 喊给童子听，也喊给石头后面的人听
    },
    gather({ now, s }) {
      const a = ramp(s, 0.2, 2.2), k = ramp(s, 2.6, 6.2); field(now, { dawnK: 0.9, city: 1, stone: null }); david(292, 176, 8, now, 0.95); ezel(262, 208, 0.86); jon(56, 216, 13, now); const x = k > 0 ? lerp(352, 96, k) : lerp(306, 352, a), n0 = Math.floor(a * 3.01); for (const n of [0, 1, 2]) if (n >= n0) stuck(326 + n * 15, 250 - (n % 2) * 9, 0.95, 1, 1.02); prints((q) => [lerp(352, x + 8, q), 256], k, BOY, 0.9, 0.07); boy(x, 238, 8, now, 1, k > 0 && k < 1 ? 1 : 0); for (let n = 0; n < n0; n++) arrow(x + 26 + n * 2, 226 + n * 5, 0.9, -0.35 + n * 0.09); // 三支箭抱在怀里，跑回来
    },
    city({ now, s }) {
      const a = ramp(s, 0.3, 1.8), k = ramp(s, 2, 6.2); field(now, { dawnK: 0.95, stone: null, city: 0 }); village(70, 186, 0.75, 0.5, now, 3); david(358, 192, 8.5, now, 0.95); ezel(330, 224, 0.9); const P = curve([214, 244], [160, 262], [84, 246], [70, 194]); road(P, 26, 10, 0.7); jon(256, 224, 12.5, now); const [x, y] = P(k * 0.8); prints(P, k * 0.8, BOY, 0.9, 0.06); const z = lerp(1, 0.7, k); boy(x, y - 10, 8 * z, now, 1, k > 0 && k < 1 ? 1 : 0); const X = lerp(236, x - 4, a), Y = lerp(214, y - 24 * z, a); bow(X - 14 * z, Y, 0.8 * z, -1.2, 0); at(X + 8 * z, Y - 2, 0.3, () => { g.scale(z, z); for (let n = 0; n < 3; n++) seg(-3 + n * 3, -12, -5 + n * 5, -30, '236,240,250', 1, 2); shape([[-7, 14], [-9, -6, -7, -14], [7, -14], [9, -6, 7, 14]]); g.closePath(); fill('#5a3a2c'); ink(CORD, 1, 1.4); seg(-7, -7, 7, -7, GOLD, 1, 1.6); }); // 弓和箭袋都交给他带回去，田野里只剩两个人
    },
    bow({ now, s }) {
      const t = ramp(s, 0.2, 2), u = cl((s - 2.2) / 4.6), d = Math.abs(Math.sin(u * Math.PI * 2.5)); field(now, { dawnK: 0.95, stone: null, city: 1 }); jon(116, 216, 12.5, now); const X = lerp(354, 226, t), Y = lerp(lerp(188, 214, t), 250, d); if (t < 0.4) david(X, Y, 11, now); ezel(322, 214, 0.95); prints((q) => [lerp(356, X + 8, q), lerp(232, 258, q)], t, GOLD, 1, 0.14); for (let n = 0; n < 3; n++) if (u > (n + 0.4) / 2.6) { ell(226, 262, 24 + n * 15, 4 + n * 2.6); ink(GOLD, 0.8 - n * 0.16, 1.4); } haze(226, 256, 60, 20, 0.8 * d); if (t >= 0.4) david(X, Y, 12, now); // 脸伏到地上，一次、两次、三次
    },
    weep({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 5.4); cam(1.3, 200, 214, 202, () => { field(now, { dawnK: 0.75, stone: [322, 212, 0.86], city: 1 }); const A = lerp(110, 184, t), B = lerp(270, 212, t), y = lerp(214, 206, t); haze(198, y, 90, 60, 0.9 * t, JON); haze(204, y, 90, 60, 0.7 * t); jon(A, y, 13, now, 1 - 0.3 * t); david(B, y + 2 + k * 6, 13, now, 1 - 0.45 * k); tears(A - 6, y + 8, 250, now, 0.8 * t); tears(B, y + 12, 254, now + 0.6, t); tears(B + 7, y + 10, 256, now + 2.1, k); });
    },
    part({ now, s }) {
      const t = ramp(s, 0.6, 7); day(0.55); land(140, 1); village(44, 172, 0.53, 0.6, now, 3); tufts(168, 100, now, 130); ezel(210, 186, 0.5); const P = curve([176, 236], [140, 254], [76, 236], [46, 186]), Q = curve([224, 236], [270, 262], [330, 240], [392, 178]); road((q) => P(1 - q), 9, 22, 0.8); road(Q, 22, 9, 0.8); above(200, 0.8, now); const [a, b] = P(t * 0.72), [c, d] = Q(t * 0.78); prints(P, t * 0.72, JON, 1, 0.06); prints(Q, t * 0.78, GOLD, 1, 0.06); for (let n = 1; n < 26; n++) { const u = n / 26, y = lerp(b - 10, d - 10, u) - Math.sin(Math.PI * u) * lerp(14, 78, t); ell(lerp(a, c, u), y, 1.9, 1.9); fill(`rgba(${GOLD},${0.55 + 0.45 * Math.sin(now * 2.6 - n * 0.6)})`); } jon(a, b - 10, lerp(12, 8, t), now); david(c, d - 10, lerp(12, 8, t), now); haze(200, 130, 120, 60, 0.7); // 两个人越走越远，中间的光没有断
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
