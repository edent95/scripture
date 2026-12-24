// 《撒母耳记上》第 19 章故事版的画面：约拿单替大卫说话，米甲从窗户放走大卫，扫罗追到拿约。
// 光：大卫 金，扫罗 紫加冠，约拿单 青绿，米甲 玫红，撒母耳 暖白带杖，先知们 浅金白，使者与百姓 蓝白带矛，非利士人 红。
// 邪灵是红黑的烟；上帝的灵不画样子，只有从上面来的金光，落到谁身上谁就高声说话。床上的神像只露出一截陶座，不画样子。
// 扫罗脱下衣服倒在地上：只画放在一边的冠、外袍和矛，和一点贴着地的紫光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, SAMUEL } from './1samuel-1.js';
import { CLAY, STONE, WOOD } from './1samuel-5.js';
import { JON, MICHAL, SAUL, court } from './1samuel-18.js';

const PROPHET = '240,224,176', GOAT = '150,132,128', CORD = '236,190,130';
const RND = (() => { const r = seeded(1919); return Array.from({ length: 700 }, () => r()); })();

export const BEATS = [
  { at: '要杀死大卫', set: 'order', dur: 6, p: {} },
  { at: '躲在一个隐密的地方藏起来', set: 'warnj', dur: 6.5, p: {} },
  { at: '约拿单对父亲说大卫的好话', set: 'plead', dur: 7, p: {} },
  { at: '你看见了，也欢喜', set: 'recall', dur: 7, p: {} },
  { at: '他不会被处死', set: 'oath', dur: 6.5, p: {} },
  { at: '就像从前一样侍立在扫罗面前', set: 'back', dur: 6.5, p: {} },
  { at: '把他们大大杀败', set: 'war', dur: 6.5, p: {} },
  { at: '他手里拿着矛，坐在屋里', set: 'again', dur: 6.5, p: {} },
  { at: '矛刺进了墙里', set: 'pin', dur: 6.5, p: {} },
  { at: '要到早上杀他', set: 'watch', dur: 7, p: {} },
  { at: '你今夜要是不逃命', set: 'tell', dur: 6, p: {} },
  { at: '从窗户缒了下去', set: 'window', dur: 7.5, p: {} },
  { at: '米甲拿了家神像', set: 'bed', dur: 7.5, p: {} },
  { at: '连床把他抬到我这里来', set: 'sick', dur: 7, p: {} },
  { at: '使者进去一看', set: 'found', dur: 6.5, p: {} },
  { at: '放走我的仇敌，让他逃脱了', set: 'why', dur: 6.5, p: {} },
  { at: '大卫逃到拉玛', set: 'ramah', dur: 7.5, p: {} },
  { at: '看见一群先知正在说先知话', set: 'band', dur: 7.5, p: {} },
  { at: '第三次再派', set: 'three', dur: 7.5, p: {} },
  { at: '到了西沽的大井', set: 'well', dur: 6.5, p: {} },
  { at: '他一路走一路说先知话', set: 'walk', dur: 7, p: {} },
  { at: '一整天一整夜', set: 'lie', dur: 8, p: {} },
  { at: '扫罗也在先知中间吗', set: 'saying', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, jar, light, moon, path, ring, seg, sky } = K;
  const C = court(K), { circlet, above, box, cam, crown, curve, david, day, dust, fade, fallen, foe, folded, folk, gloom, haze, house, idol, jon, lamp, lance, land, lyre, mat, michal, olive, one, palace, prints, quad, road, room, samuel, saul, say, seat, shape, spear, tent, town, tufts, village, wallLamp } = C;
  const oldSam = (x, y, now, r = 10, a = 1) => { fade(a, () => { shape([[x + r * 1.9, y + r * 2.1], [x + r * 2.1, y - r * 0.4, x + r * 1.7, y - r * 2]]); ink(WOOD, 1, 2.6); seg(x + r * 1.3, y - r * 1.9, x + r * 2.2, y - r * 2.1, WOOD, 1, 2.6); }); samuel(x, y, now, r, a); };
  const guard = (x, y, r, now, a = 1, rot = 0) => { fade(a, () => spear(x + r + 3, y + r + 4, r * 6.4, rot, '190,206,240')); folk(x, y, r, a, now); };
  /** 说先知话：头上一阵阵往上的金色声音 */
  const voiceUp = (x, y, now, a = 1, k = 1) => { if (a <= 0.01) return; haze(x, y - 6, 26 * k, 24 * k, 0.9 * a); say(x, y, -Math.PI / 2, now + x * 0.13, GOLD, a, 30 * k, 10 * k, 0.55); };
  const prophet = (x, y, r, now, a = 1) => { one(x, y - Math.abs(Math.sin(now * 2.4 + x)) * 2.4, PROPHET, r, a, now); voiceUp(x, y, now, a, r / 6); };
  /** 灵降下来：一点点金光往 (x, y) 落 */
  const descend = (x, y, w, now, a = 1, n = 16) => { for (let m = 0; m < n; m++) { const q = (now * 0.16 + RND[m]) % 1; ell(x + (RND[m + 30] - 0.5) * lerp(w * 1.6, w * 0.5, q), lerp(10, y, q), 1.7, 3.6); fill(`rgba(${GOLD},${0.95 * a * Math.sin(Math.PI * q)})`); } };
  /** 几块大石头，人躲在后面 */
  const rocks = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [a, w, h, c] of [[-34, 26, 42, '#323c5a'], [30, 28, 34, '#323c5a'], [-6, 34, 30, '#3d4868']]) { shape([[a - w, 4], [a - w * 1.05, -h * 0.6, a - w * 0.4, -h], [a + w * 0.3, -h * 1.12, a + w * 0.72, -h * 0.55], [a + w * 1.1, -h * 0.2, a + w, 4]]); g.closePath(); fill(c); ink(STONE, 0.9, 1.4); seg(a - w * 0.3, -h * 0.8, a - w * 0.05, -h * 0.35, STONE, 0.45, 1); seg(a - w * 0.05, -h * 0.35, a + w * 0.3, -h * 0.2, STONE, 0.45, 1); } });
  /** 床：矮木架，绷着一条条编绳，朝右是床头。左前脚在 (x, y) */
  const bed = (x, y, k, f) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b] of [[24, -26], [166, -26]]) box(a, b, 7, 18, '#4a3424', WOOD, 0.9, 1); quad([[0, -22], [26, -48], [172, -48], [150, -22]], '#5a4a34', CORD, 1, 1.4); for (let n = 1; n < 12; n++) seg(n * 12.5, -22, 26 + n * 12.2, -48, CORD, 0.45, 0.9); for (let n = 1; n < 4; n++) seg(n * 6.5, -22 - n * 6.5, 150 + n * 5.5, -22 - n * 6.5, CORD, 0.45, 0.9); f?.(); box(-3, -23, 156, 7, '#6a4a2e', CORD, 1, 1.4); quad([[150, -23], [175, -49], [175, -42], [153, -16]], '#4a3424', CORD, 1, 1.2); for (const a of [-3, 146]) box(a, -23, 8, 24, '#6a4a2e', CORD, 1, 1.3); });
  /** 床上：山羊毛织的黑毛毯平铺在床头；衣服平平地盖着，不鼓成身体的样子。cover 盖上多少，open 掀开一角 */
  const goat = (a) => fade(a, () => { quad([[120, -27], [136, -44], [164, -44], [150, -27]], '#2c2430', GOAT, 1, 1.3); for (let n = 0; n < 26; n++) { const q = 124 + RND[n] * 30, v = -42 + RND[n + 40] * 12; shape([[q + 4, v], [q + 5, v + 3, q + 2 + RND[n + 80] * 4, v + 6]]); ink(GOAT, 0.9, 1.1); } });
  const cloth = (a, open = 0) => fade(a, () => { const x0 = 4 + open * 44, P = (x, q) => [x + 22 * q, -23 - 24 * q]; quad([P(x0, 0), P(x0, 1), P(112, 1), P(112, 0)], '#5a3450', '230,170,200', 1, 1.6); for (let x = x0 + 14; x < 108; x += 16) seg(...P(x, 0), ...P(x, 1), '230,170,200', 0.5, 1.1); seg(...P(x0 + 4, 0), ...P(x0 + 4, 1), GOLD, 0.9, 1.8); seg(...P(108, 0), ...P(108, 1), GOLD, 0.9, 1.8); });
  /** 神像只露一截陶座：圆筒、几道刻纹 */
  const base = (a) => fade(a, () => { shape([[10, -24], [6, -34, 10, -44], [44, -48], [44, -22]]); g.closePath(); fill('#7a4c3e'); ink(CLAY, 1, 1.5); ell(10, -34, 4.4, 10); fill('#8a5644'); ink(CLAY, 1, 1.4); for (const q of [18, 26, 34]) { shape([[q, -45.5], [q - 3, -34, q, -23]]); ink(CLAY, 0.85, 1.2); } });
  /** 拿约：几间平顶小屋。底边中间在 (x, y) */
  const naioth = (x, y, k, now) => { house(x - 62 * k, y - 4, 0.46 * k, now, { stair: -1, c: '#2a3658' }); house(x + 64 * k, y - 4, 0.46 * k, now, { stair: 1, c: '#2a3658' }); house(x, y - 10, 0.52 * k, now, { stair: 0, c: '#2a3658' }); };
  return {
    order({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.8, 5); room(now, { FY: 178, door: 356, open: 0.45 }); wallLamp(206, 86, now); seat(96, 226, 1.35); saul(96, 176, 13, now); haze(96, 176, 80, 60, 0.6 * t, '200,60,60'); for (let n = 0; n < 5; n++) { const x = 172 + n * 34, y = 216 + (n % 2) * 24; guard(x, y, 6.6, now, 1, lerp(0, 0.16, t)); } say(96, 176, 0.25, now, SAUL, t, 80, 20, 0.5); const x = lerp(140, 282, k), y = lerp(236, 196, k); prints((q) => [lerp(146, x - 8, q), lerp(250, y + 14, q)], k, JON, 1, 0.12); jon(x, y, 11, now); // 众人都领了命令，只有约拿单转身往门口走
    },
    warnj({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 5.6); sky(1); moon(52, 40, 1); land(166); palace(66, 196, 0.6, now, 0.6); rocks(312, 246, 1.25); olive(378, 214, 1, now); jon(lerp(110, 176, t), 226, 11, now); prints((q) => [lerp(100, lerp(110, 168, t), q), 242], 1, JON, 1, 0.14); const x = lerp(216, 316, k), y = lerp(230, 203, k); say(lerp(110, 176, t), 226, 0, now, JON, t * (1 - k), 22, 14); fade(1 - 0.35 * k, () => david(x, y, lerp(11, 9, k), now)); if (k > 0.5) { g.save(); g.globalAlpha = (k - 0.5) * 2; rocks(312, 246, 1.25); g.restore(); } prints((q) => [lerp(222, 288, q), lerp(246, 240, q)], k, GOLD, 1, 0.16);
    },
    plead({ now, s }) {
      const t = ramp(s, 0.3, 3.4), k = ramp(s, 3, 6); sky(0.2); dawn(0.6); land(160); haze(-30, 150, 200, 60, 0.9, '255,206,140'); tufts(176, 90, now, 90); rocks(344, 214, 0.8); fade(0.8, () => david(346, 183, 7, now)); rocks(344, 220, 0.8); const X = lerp(40, 124, t); lance(X - 22, 256, 104, 0.95, lerp(0.02, 0.02, k)); saul(X, 218, 13, now); jon(X + 62, 222, 12, now); prints((q) => [lerp(-20, X - 6, q), 252], 1, SAUL, 1, 0.12); say(X + 62, 222, Math.PI, now, JON, 1, 34, 15); haze(X, 218, 60, 50, 0.6 * (1 - k), '200,60,60'); for (let n = 0; n < 12; n++) { const u = (now * 0.1 + n / 12) % 1; ell(lerp(330, X + 70, u), lerp(186, 210, u) - Math.sin(Math.PI * u) * 34, 1.8, 1.8); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * u)})`); }
    },
    recall({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 5.4); sky(0.3); dawn(0.35); land(166, 1); lance(-6, 262, 176, 1.5, lerp(0.35, 1.53, t)); one(106, lerp(196, 226, t), FOE, 22, 1 - t, now); C.out(106, 228, 20, t); at(160, 234, lerp(0.1, 0.4, t), () => { g.scale(1.3, 1.3); const c = '222,160,92'; g.beginPath(); g.moveTo(-15, 6); g.lineTo(-14, -6); g.bezierCurveTo(-13, -22, -5, -28, 0, -32); g.bezierCurveTo(5, -28, 13, -22, 14, -6); g.lineTo(15, 6); g.lineTo(9, 8); g.lineTo(8, -4); g.quadraticCurveTo(0, -9, -8, -4); g.lineTo(-9, 8); g.closePath(); fill('#5a3c22'); ink(c, 1, 1); shape([[-14, -8], [0, -14, 14, -8]]); ink(c, 0.95, 0.8); for (const d of [-7, 0, 7]) { shape([[d, -12], [d * 0.8, -22, d * 0.1, -31]]); ink(c, 0.5, 0.6); } for (let n = -5; n <= 5; n++) { ell(n * 2.5, -10.2 + Math.abs(n) * 0.36, 0.7, 0.7); fill('rgba(255,220,160,0.95)'); } });  dust(110, 252, 200, now, 1 - t * 0.6); ell(196, 254, 7, 5); fill('#7d7466'); ink(GOLD, 1, 1.5); david(238, 232, 11, now); shape([[232, 238], [222, 250, 226, 262]]); ink(CORD, 1, 1.8); shape([[234, 240], [230, 252, 228, 262]]); ink(CORD, 1, 1.8); ell(227, 263, 6, 3.6); fill('#5a4028'); ink(CORD, 1, 1.3); for (let n = 0; n < 18; n++) { const x = 288 + (n % 6) * 22 + RND[n] * 8, y = 196 + Math.floor(n / 6) * 24 - Math.abs(Math.sin(now * 5 + n)) * 6 * k; folk(x, y, 5.4, 1, now); if (n % 4 === 0) say(x, y, -Math.PI / 2, now + n, LAMP, k, 24, 9); } saul(300, 176, 11, now); haze(300, 176, 70, 50, 0.9 * k); jon(338, 176, 9, now); // 那一天：巨人倒下，扫罗也在欢喜的人里
    },
    oath({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.6, 5); sky(0.2); dawn(0.65); land(170); tufts(186, 80, now, 80); above(150, 0.75 * k, now); lance(lerp(116, 60, t), lerp(252, 262, t), 124, 1.1, lerp(0, 1.5, t * t)); saul(150, 212, 14, now); jon(262, 220, 12, now); say(150, 212, -Math.PI / 2, now, SAUL, k, 60, 22, 0.55); haze(262, 220, 60, 44, 0.7 * k, JON); rocks(344, 214, 0.7); david(344, lerp(196, 178, k), 6, now, 0.6 + 0.4 * k); rocks(344, 222, 0.7); // 矛放平在地上，他起了誓
    },
    back({ now, s }) {
      const t = ramp(s, 0.2, 4); room(now, { FY: 184, door: 344, open: 0.9 }); wallLamp(204, 90, now); seat(88, 238, 1.4); saul(88, 186, 13, now); lance(26, 236, 124, 1, 0); const X = lerp(344, 186, t), Y = lerp(190, 220, t); prints((q) => [lerp(344, X + 8, q), lerp(200, Y + 16, q)], 1, GOLD, 1, 0.1); david(X, Y, 11.5, now); jon(X + lerp(20, 60, t), Y + 4, 11, now); lyre(164, 262, 1, now, ramp(s, 4, 5)); say(88, 186, 0.2, now, SAUL, ramp(s, 4, 5.4), 36, 18);
    },
    war({ now, s }) {
      const t = ramp(s, 0, 5.8); day(0.5); land(150, 1); town(40, 186, 0.4, now, { seed: 4, lit: 0.7 }); const X = lerp(360, 236, t); for (let n = 0; n < 26; n++) { const q = lerp(236, 60, t) - (n % 9) * 18 + RND[n] * 16, y = 198 + Math.floor(n / 9) * 22 + RND[n + 30] * 9; const d = n % 6 === 3 && t > 0.3 + (n / 26) * 0.4; if (d) { fallen(150 + RND[n + 60] * 110, y + 6, 5, 1); continue; } spear(q + 4, y + 6, 26, -0.7, '206,130,96'); foe(q, y, 5.2, 1, now); seg(q + 9, y, q + 20, y + 2, FOE, 0.7, 1.3); } dust(lerp(230, 110, t), 246, 240, now, 1); david(X, 224, 12, now); for (let n = 0; n < 5; n++) seg(X + 16, 214 + n * 5, X + 34 + RND[n] * 24, 214 + n * 5, GOLD, 0.7 * (1 - t * 0.6), 1.5); for (let n = 0; n < 15; n++) { const x = X + 40 + (n % 5) * 24 + RND[n] * 8, y = 198 + Math.floor(n / 5) * 24; spear(x - 4, y + 6, 32, -0.4, '190,206,240'); folk(x, y, 5.4, 1, now); }
    },
    again({ now, s }) {
      const t = ramp(s, 0.3, 4.4), w = Math.sin(now * 10) * 1.8 * t; cam(lerp(1, 1.34, t), lerp(200, 156, t), 200, lerp(200, 196, t), () => { room(now, { FY: 196 }); wallLamp(226, 96, now, 1 - 0.7 * t); seat(130, 250, 1.35); saul(130 + w, 200, 13, now); gloom(130, lerp(70, 204, t), 80, now, 0.4 + 0.6 * t); lance(lerp(168, 176, t), lerp(254, 240, t), 122, 1.05, lerp(0, 0.75, ramp(s, 3, 6))); david(286, 222, 11, now); lyre(252, 256, 1.2, now, 1); say(252, 214, Math.PI, now, GOLD, 1 - 0.5 * t, 34, 22, 0.5); });
    },
    pin({ now, s }) {
      const hit = 1.2, u = cl((s - 0.5) / 0.6), k = ramp(s, 1.6, 5.4); room(now, { FY: 200, door: 350, open: 0 }); box(326, 109, 48, 90, '#0a1226'); for (const [a, b] of [[334, 122], [352, 116], [366, 128], [342, 140], [360, 146]]) { ell(a, b, 1, 1); fill('rgba(230,236,255,0.95)'); } wallLamp(136, 84, now); gloom(62, 214, 58, now, 0.8); saul(62, 208, 13, now); const x = lerp(96, 232, u), y = lerp(196, 128, u), r = Math.atan2(136, 68); if (s > 0.5) { for (let n = 0; n < 7; n++) if (u >= 1) { const a = -1.4 + n * 0.55 + RND[n] * 0.3, q = 8 + RND[n + 9] * 9, z = ramp(s, hit, hit + 0.3); path([[x, y], [x + Math.cos(a) * q * 0.5 * z, y + Math.sin(a) * q * 0.5 * z + 2], [x + Math.cos(a) * q * z, y + Math.sin(a) * q * z]]); ink('250,240,216', 0.95, 1.5); } } g.save(); g.beginPath(); g.rect(L, -200, x + 6 - L, 600); g.clip(); at(x - Math.sin(r) * 122, y + Math.cos(r) * 122, u >= 1 ? Math.sin(now * 26) * 0.012 * Math.max(0, 1 - (s - hit)) : 0, () => lance(0, 0, 108, 1.1, r)); g.restore();
      at(252, 256, -1.1 * ramp(s, 1, 1.7), () => lyre(0, 0, 1.15, now, 0)); const X = lerp(lerp(244, 278, ramp(s, 0.7, 1.2)), 350, k), Y = lerp(lerp(180, 226, ramp(s, 0.7, 1.2)), 176, k); prints((q) => [lerp(278, X, q), lerp(242, Y + 16, q)], k, GOLD, 1.1, 0.13); david(X, Y, lerp(11.5, 7.5, k), now); // 矛钉在墙上，琴倒了，人已经从门口走进夜里
    },
    watch({ now, s }) {
      const t = ramp(s, 0.2, 4.6); sky(1); moon(330, 36, 1); land(160); village(40, 176, 0.4, 0.2, now, 3); village(372, 178, 0.36, 0.2, now, 6); house(200, 218, 1.5, now, { stair: 1, lit: 0.85 }); const G = [[70, 228], [104, 250], [150, 258], [200, 262], [250, 258], [296, 252], [334, 230], [44, 250]]; G.forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, X = lerp(x + e * 190, x, t); guard(X, y, 7.4, now); if (n % 3 === 0) { seg(X - 9, y + 8, X - 11, y - 14, WOOD, 1, 2.4); shape([[X - 11, y - 12], [X - 17, y - 20, X - 11 + Math.sin(now * 6 + n), y - 31], [X - 5, y - 20, X - 11, y - 12]]); fill('rgba(255,196,112,1)'); haze(X - 11, y - 20, 34, 28, 1, '255,180,100'); } prints((q) => [lerp(X + e * 60, X + e * 10, q), y + 13], 1, LAMP, 0.8, 0.2); }); // 前门围满了人，等天亮
    },
    tell({ now, s }) {
      const t = ramp(s, 0.3, 2.6), k = ramp(s, 2.6, 5); room(now, { FY: 190, win: 312, view: () => { haze(308, 124, 44, 30, 1, '255,180,100'); seg(296, 130, 297, 106, WOOD, 1, 3); shape([[297, 108], [291, 100, 297 + Math.sin(now * 6), 88], [303, 100, 297, 108]]); fill('rgba(255,196,112,1)'); const w = Math.sin(now * 0.9) * 4 * t; spear(309 + w, 146, 44, 0.1, '190,206,240'); spear(319 + w, 152, 40, -0.1, '190,206,240'); } }); wallLamp(106, 108, now); mat(196, 262, 110); david(228, 224, 12, now); const x = lerp(96, 176, t); michal(x, 220, 11, now); prints((q) => [lerp(84, x - 8, q), 236], 1, MICHAL, 1, 0.16); say(x, 220, 0, now, MICHAL, t, 26, 14); for (let n = 0; n < 9; n++) if (n / 9 < k) { ell(lerp(306, 244, n / 9), lerp(134, 212, n / 9), 1.8, 1.8); fill('rgba(255,190,120,0.9)'); } // 窗外看得见矛尖
    },
    window({ now, s }) {
      const t = ramp(s, 0.8, 4.4), k = ramp(s, 4.6, 7.2); sky(1); moon(44, 42, 1); land(196); box(176, 52, R, 260, '#2a3560', STONE, 1, 1.8); for (let y = 66, m = 0; y < 290; y += 14, m++) { seg(176, y, R, y, STONE, 0.22, 0.7); for (let x = 176 + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 14, STONE, 0.17, 0.7); } seg(168, 52, R, 52, STONE, 1, 4); quad([[227, 77], [253, 76], [254, 128], [226, 128]], 'rgba(255,206,122,0.95)', STONE, 1, 1.4); box(220, 70, 41, 6, '#5a4430', WOOD, 1, 1.1); box(221, 128, 38, 5, '#3a4672', STONE, 0.9, 1); for (let n = 0; n < 4; n++) guard(352 + n * 17, 226 + (n % 2) * 16, 6, now, 0.95); haze(380, 200, 70, 50, 0.9, '255,180,100'); michal(240, 108, 10.5, now); const Y = lerp(120, 236, t), sw = Math.sin(now * 1.6) * 5 * (1 - k); shape([[236, 116], [226, 128], [222 + sw * 0.4, (128 + Y) / 2, 222 + sw * (k > 0 ? 0.3 : 1), k > 0 ? 244 : Y]]); ink('60,40,26', 1, 5); shape([[236, 116], [226, 128], [222 + sw * 0.4, (128 + Y) / 2, 222 + sw * (k > 0 ? 0.3 : 1), k > 0 ? 244 : Y]]); ink(CORD, 1, 2.8); const X = lerp(222 + sw, 66, k), yy = lerp(Y, 232, k); prints((q) => [lerp(212, X + 9, q), 250], k, GOLD, 1.1, 0.09); david(X, yy, 11, now); // 前门的人看不见这一边
    },
    bed({ now, s }) {
      const a = ramp(s, 0.4, 2.2), b = ramp(s, 2.4, 4), c = ramp(s, 4.2, 6.2); room(now, { FY: 168, win: 330 }); wallLamp(62, 96, now); seg(320, 124, 306, 176, CORD, 1, 2.2); bed(88, 252, 1.3, () => { at(0, -lerp(80, 0, a), 0, () => fade(ramp(s, 0.2, 0.9), () => { base(1); })); at(0, -lerp(60, 0, b), 0, () => goat(b * 3)); at(lerp(-70, 0, c), -Math.sin(Math.PI * c) * 34, 0, () => cloth(c * 4)); }); michal(lerp(56, 46, c), 206, 11.5, now);
    },
    sick({ now, s }) {
      const t = ramp(s, 0.3, 2.6), k = ramp(s, 3.6, 5.6); g.save(); g.beginPath(); g.rect(132, -400, R, 1100); g.clip(); room(now, { FY: 178 }); wallLamp(262, 92, now); bed(224, 250, 1, () => { goat(1); cloth(1); }); g.restore(); g.save(); g.beginPath(); g.rect(L, -400, 132 - L, 1100); g.clip(); sky(1); land(130, 1); palace(52, 154, 0.5, now); saul(52, 164, 9.5, now); say(52, 164, 1.1, now, SAUL, k, 34, 14); g.restore(); box(126, -400, 12, 510, '#2a3560', STONE, 1, 1.4); box(122, 108, 20, 8, '#7a5a34', WOOD, 1, 1.2); michal(192, 214, 12, now); say(192, 214, Math.PI, now, MICHAL, t * (1 - k * 0.7), 20, 15); for (let n = 0; n < 3; n++) { const back = ramp(s, 2.8 + n * 0.1, 3.8 + n * 0.1) * (1 - ramp(s, 4.8, 6.2)), x = lerp(lerp(40, 146 - n * 24, t), 60 + n * 14, back), y = lerp(lerp(180, 214 + (n % 2) * 24, t), 186 + n * 8, back); guard(x, y, lerp(7.4, 5.4, back), now); } // 左边是屋外：使者回去见王，王又打发他们回来
    },
    found({ now, s }) {
      const t = ramp(s, 0.8, 3.4); cam(lerp(1, 1.24, ramp(s, 0, 3)), 200, 210, 206, () => { room(now, { FY: 168 }); wallLamp(330, 92, now); bed(96, 252, 1.35, () => { base(ramp(t, 0.1, 0.5)); goat(1); cloth(1, t); }); haze(130, 206, 60, 40, 0.8 * t); }); for (const [x, y] of [[54, 180], [40, 214], [58, 246]]) guard(lerp(x - 60, x, ramp(s, 0, 1.4)) - Math.sin(ramp(s, 3, 4) * Math.PI) * 10, y, 7.6, now, 1, -0.1); for (let n = 0; n < 3; n++) { const y = 176 + n * 34; say([54, 40, 58][n], y, 0, now + n * 0.7, LAMP, ramp(s, 3, 4.4), 18, 12); } michal(372, 256, 9.5, now); // 掀开一角：底下是一截陶土座子
    },
    why({ now, s }) {
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 3, 5.4); room(now, { FY: 184, win: 296, view: () => { g.fillStyle = '#7a6a78'; g.fillRect(270, 70, 60, 60); haze(296, 124, 60, 34, 1, '255,206,140'); one(lerp(298, 292, k), lerp(112, 104, k), GOLD, 3, 1, now); } }); shape([[288, 124], [276, 150, 282, 186], [286, 204, 304, 200], [318, 196, 306, 190], [292, 188, 296, 206]]); ink('60,40,26', 1, 4.6); shape([[288, 124], [276, 150, 282, 186], [286, 204, 304, 200], [318, 196, 306, 190], [292, 188, 296, 206]]); ink(CORD, 1, 2.6); haze(92, 196, 110, 80, 0.9 * t, '200,60,60'); saul(92 + Math.sin(now * 12) * 1 * t, 200, lerp(13, 16, t), now); lance(42, 256, 124, 1, 0.03); for (let n = 0; n < 5; n++) { const q = (now * 0.5 + n / 5) % 1, x = 120 + q * 70, y = 186 + n * 7; path([[x, y], [x + 7, y - 5], [x + 13, y + 2], [x + 21, y - 3]]); ink('240,110,86', t * Math.sin(Math.PI * q), 2); } michal(lerp(228, 262, t), 232, 11, now); say(lerp(228, 262, t), 232, Math.PI, now, MICHAL, k, 24, 14); // 窗上还挂着绳子，外面天亮了，人已经走远
    },
    ramah({ now, s }) {
      const t = ramp(s, 0.2, 3.6), k = ramp(s, 4, 7); sky(0.3); dawn(0.5); land(140, 1); village(200, 176, 0.72, 0.6, now, 5); naioth(318, 214, 0.78, now); const P = curve([-30, 258], [60, 262], [116, 214], [168, 212]), Q = curve([168, 212], [220, 210], [250, 246], [306, 228]); road(P, 28, 14); road(Q, 14, 18, 0.8); prints(P, t, GOLD, 1, 0.05); prints(Q, k, SAMUEL, 1, 0.06); const [a, b] = k > 0 ? Q(k * 0.94) : P(t); david(a, b - 8, 10, now); const [c, d] = Q(Math.min(1, 0.04 + k)); oldSam(c + 18, d - 10, now, 10); say(a, b - 8, 0, now, GOLD, ramp(s, 3.2, 3.8) * (1 - ramp(s, 4, 4.6)), 16, 13);
    },
    band({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 5.4); day(0.25); land(156); above(190, 0.5 + 0.5 * k, now); naioth(250, 186, 1, now); descend(210, 216, 190, now, 0.4 + 0.6 * k, 26); for (let n = 0; n < 11; n++) { const a = n / 10, x = 206 + a * 166 + (n % 2) * 6, y = 206 + (n % 3) * 20; prophet(x, y, 6.4, now); } oldSam(176, 206, now, 11); for (let n = 0; n < 5; n++) { const x = lerp(-60 - n * 20, 44 + n * 25, t), y = 226 + (n % 2) * 20, q = ramp(k, n * 0.12, 0.5 + n * 0.12); fade(1, () => spear(x + 10, lerp(y + 11, y + 16, q), 44, lerp(0, 1.5, q * q), '190,206,240')); one(x, y, LAMP, 7, 1, now); haze(x, y, 30, 26, q); voiceUp(x, y, now, q, 1.15); } // 使者的矛一根根落地，也跟着说起来
    },
    three({ now, s }) {
      day(0.25); land(130); above(200, 0.9, now); naioth(200, 158, 0.8, now); descend(200, 206, 260, now, 1, 26); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; prophet(200 + Math.cos(a) * 62, 188 + Math.sin(a) * 20, 5, now); } oldSam(200, 184, now, 9); [[[-90, 200], [66, 190]], [[200, 330], [200, 246]], [[490, 200], [334, 190]]].forEach(([a, b], m) => { const t = ramp(s, 0.2 + m * 2.1, 1.8 + m * 2.1), k = ramp(s, 1.6 + m * 2.1, 2.6 + m * 2.1); for (let n = 0; n < 5; n++) { const ox = (n % 3 - 1) * 24, oy = Math.floor(n / 3) * 20 + (n % 2) * 4, x = lerp(a[0], b[0], t) + ox, y = lerp(a[1], b[1], t) + oy; if (t <= 0) continue; spear(x + 8, lerp(y + 9, y + 13, k), 36, lerp(0, m === 2 ? -1.5 : 1.5, k * k), '190,206,240'); one(x, y, LAMP, 6, 1, now); voiceUp(x, y, now, k, 0.95); } }); // 一批、两批、三批，都一样
    },
    well({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 5.2); day(0.45); land(146, 1); village(330, 154, 0.5, 0.8, now, 5); haze(330, 120, 80, 50, 0.9 * k); road(curve([210, 262], [260, 230], [250, 190], [324, 158]), 30, 8); ell(150, 238, 78, 24); fill('#080c1a'); ink(STONE, 1, 1.5); ell(150, 244, 58, 14); fill('#1c3a62'); for (let n = 0; n < 4; n++) { ell(150, 244, 50 - n * 12, 11 - n * 2.6); ink(LAMP, 0.4, 0.8); } for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU; ell(150 + Math.cos(a) * 80, 238 + Math.sin(a) * 25, 13 + RND[n] * 3, 7 + RND[n + 20] * 2, a * 0.1); fill(n % 2 ? '#4a5472' : '#59607c'); ink(STONE, 1, 1.1); } jar(236, 262, 26); const X = lerp(-20, 56, t); saul(X, 200, 13, now); lance(X - 22, 230, 96, 0.9, 0); for (let n = 0; n < 3; n++) guard(X - 46 - n * 20, 208 + (n % 2) * 14, 6, now); say(X, 200, 0, now, SAUL, t * (1 - k), 40, 18); folk(252, 216, 8, 1, now); say(252, 216, -0.8, now, LAMP, k, 44, 14, 0.4); // 井边的人指着山上那个村子
    },
    walk({ now, s }) {
      const t = ramp(s, 0.2, 6.4); day(0.35); land(140, 1); const P = curve([-20, 256], [110, 268], [200, 226], [296, 204]); road(P, 40, 20); naioth(318, 196, 0.75, now); for (let n = 0; n < 5; n++) prophet(282 + n * 20, 206 + (n % 2) * 12, 4.6, now); olive(70, 196, 1, now); const q = lerp(0.14, 0.86, t), [x, y] = P(q); above(x, 0.95 * ramp(s, 0.6, 2), now); descend(x, y - 10, 80, now, ramp(s, 0.6, 2), 22); for (let n = 1; n < 6; n++) { const [a, b] = P(Math.max(0, q - n * 0.12)); say(a, b - 12, -Math.PI / 2, now + n, GOLD, 0.6 * (1 - n / 7) * ramp(t, n * 0.12, n * 0.12 + 0.1), 20, 8, 0.5); } prints(P, q, SAUL, 1.1, 0.04); saul(x, y - 10, 12, now); voiceUp(x, y - 14, now, ramp(s, 1.2, 2.4), 1.7);
    },
    lie({ now, s }) {
      const u = ramp(s, 1.2, 7.4), nt = ramp(u, 0.42, 0.68); sky(0.2 + 0.8 * nt); dawn(0.75 * (1 - nt)); { const a = Math.PI * (1 - Math.min(1, u * 1.9)); if (nt < 0.95) fade(1 - nt, () => { light(200 + Math.cos(a) * 210, 150 - Math.sin(a) * 120, 11, GOLD, 1); }); const m = cl((u - 0.5) * 2); if (nt > 0.05) fade(nt, () => moon(lerp(20, 316, m), lerp(110, 38, Math.sin(m * 1.5)), 1)); } land(164); naioth(314, 194, 0.74, now); above(180, 0.45, now); const t = ramp(s, 0.2, 1.6); prophet(300, 216, 5.5, now, 0.9); prophet(330, 226, 5.5, now, 0.9); prophet(360, 212, 5.5, now, 0.9); oldSam(254, 208, now, 11); one(166, lerp(214, 250, t), SAUL, 11.5, 0.9, now); haze(166, 250, 90, 22, 0.6, SAUL); voiceUp(166, lerp(210, 244, t), now, 0.8, 1.5); fade(t, () => { folded(66, 258, 1.05, '#4a3a6e', SAUL); circlet(66, 232, 1.5); lance(6, 268, 104, 0.9, 1.5); }); // 冠、外袍、矛都放在一边
    },
    saying({ now, s }) {
      const t = ramp(s, 0.3, 3), k = ramp(s, 2.8, 5.6); day(0.5); land(146); naioth(204, 178, 0.95, now); above(204, 0.5, now); for (let n = 0; n < 9; n++) { const x = 136 + n * 17, y = 190 + (n % 2) * 10; if (n === 4) continue; prophet(x, y, 5.2, now); } one(204, 194, SAUL, lerp(6, 9.5, k), 1, now); haze(204, 194, 50, 38, 0.9 * k, SAUL); ring(204, 194, 16, SAUL, 0, 1); for (let n = 0; n < 12; n++) { const e = n < 6 ? -1 : 1, m = n % 6, x1 = 200 + e * (52 + m * 24), x = lerp(200 + e * (240 + m * 24), x1, t), y = 242 + (m % 2) * 15; folk(x, y, 6.4, 1, now); if (m % 2 === 0) say(x, y, e < 0 ? 0 : Math.PI, now + n * 0.4, LAMP, t, 14, 9, 0.5); else say(x, y, Math.atan2(194 - y, 204 - x), now + n * 0.4, LAMP, k, 30, 9, 0.4); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
