// 《出埃及记》第 18 章故事版的画面：岳父叶忒罗带着西坡拉和两个孩子来，看见摩西一个人断案，教他把事情分出去。
// 摩西 金加一根杖，叶忒罗 青，西坡拉 嫩绿，两个儿子 浅黄绿，亚伦 橙，长老与挑出来的首领 稍大的蓝白加一圈，百姓 蓝白。上帝没有样子，只有云和光。
// 事情的「重」画成一包包压在身上的货；断案画成两个人中间的一只羊。上帝的山和第 3、4 章同一座。米甸在右（东），营地在左。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, JETHRO, MUD, RED, SAND, STRAW, WOOD, blueCrown } from './exodus-1.js';
import { ZIPPORAH } from './exodus-2.js';
import { horebProps } from './exodus-4.js';
import { warProps } from './exodus-17.js';

const SONS = '222,236,150';
const RND = (() => { const r = seeded(1811); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '他听说了上帝为摩西', set: 'hear', dur: 7, p: { on: 1 } },
  { at: '叶忒罗就带上她', set: 'depart', dur: 7, p: { on: 1 } },
  { at: '一个叫革舜', set: 'sons', dur: 7.5, p: { on: 1 } },
  { at: '叶忒罗先叫人告诉他', set: 'arrive', dur: 7, p: { on: 1 } },
  { at: '摩西出去迎接岳父', set: 'meet', dur: 7, p: { on: 1 } },
  { at: '都讲给岳父听', set: 'tell', dur: 8, p: { on: 1 } },
  { at: '耶和华是应当称颂的', set: 'joy', dur: 6.5, p: { on: 1 } },
  { at: '比一切的神都大', set: 'gods', dur: 7, p: { on: 1 } },
  { at: '他带来燔祭', set: 'feast', dur: 7.5, p: { on: 1 } },
  { at: '摩西坐下来给百姓断案', set: 'judge', dur: 8, p: { on: 1 } },
  { at: '为什么你一个人坐着', set: 'alone', dur: 6.5, p: { on: 1 } },
  { at: '我就在这人和那人之间判断', set: 'dispute', dur: 7, p: { on: 1 } },
  { at: '你一个人做不了', set: 'load', dur: 7, p: { heavy: 1, share: 0 } },
  { at: '让他们知道该走的路', set: 'way', dur: 7, p: { on: 1 } },
  { at: '恨恶不义之财的人', set: 'bribe', dur: 7, p: { on: 1 } },
  { at: '这样你就轻省些', set: 'load', dur: 7.5, p: { heavy: 1, share: 1 }, share: 1 },
  { at: '立他们作百姓的首领', set: 'order', dur: 7.5, p: { on: 1 } },
  { at: '难办的事带到摩西那里', set: 'courts', dur: 7.5, p: { on: 1 } },
  { at: '后来摩西送岳父上路', set: 'bye', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.load = { heavy: 0, share: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const W = warProps(K), { altar, basket, camp, cloud, curve, day, desert, donkey, earth, elder, fade, far, folk, glow, haze, house, lamp, longTent, moses, one, pot, prints, puff, quad, rock, say, shape, sheep, staff, sun, tongue } = W, { mount } = horebProps(K);
  /** 骑驴的一家：西坡拉和两个孩子，头朝左 */
  const riders = (x, y, k, m, now) => { donkey(x, y, k, m, 0, -1); quad([[x - 18 * k, y - 45 * k], [x + 17 * k, y - 46 * k], [x + 19 * k, y - 26 * k], [x - 17 * k, y - 25 * k]], '#6a3f34', STRAW, 1, 1.3); one(x + 2 * k, y - 54 * k, ZIPPORAH, 5.8 * k, 1, now); one(x - 11 * k, y - 50 * k, SONS, 3.8 * k, 1, now); one(x + 14 * k, y - 50 * k, SONS, 4.2 * k, 1, now); };
  /** 一包扎起来的粗布包：事情的「重」。底边中间在 (x, y)，约 40 宽 30 高 */
  const load = (x, y, k, n = 0) => at(x, y, (RND[n + 700] - 0.5) * 0.16, () => { g.scale(k, k); quad([[-20, 0], [-22, -14], [-15, -23], [-5, -26], [-9, -34], [-2, -32], [5, -35], [4, -26], [15, -22], [21, -12], [19, 0]], ['#4e4a60', '#585268', '#464258'][n % 3], '206,196,214', 1, 1.4); seg(-6, -26, 5, -26, STRAW, 1, 2.6); path([[-5, -24], [-11, -13], [-10, -7]]); ink('206,196,214', 0.5, 0.9); path([[4, -24], [8, -15]]); ink('206,196,214', 0.5, 0.9); path([[-21.5, -9], [-6, -6], [8, -7], [20.5, -8]]); ink(STRAW, 0.9, 1.8); });
  const ground = (y, c = '#33293a') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 坐的地方：地上一块平平的垫子（石墩上搁一点光会看成一个人） */
  const stool = (x, y, k) => { quad([[x - 26 * k, y - 8 * k], [x + 26 * k, y - 8 * k], [x + 33 * k, y + 1 * k], [x - 33 * k, y + 1 * k]], '#5a3a34', STRAW, 0.9, 1.1); for (const q of [-5, -2]) seg(x - 29 * k, y + q * k, x + 29 * k, y + q * k, STRAW, 0.45, 0.8); };
  /** 帐篷里面：低低的黑羊毛顶、木柱、地上的毯子 */
  const inside = () => { g.fillStyle = '#19152a'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(200, 170, 260, 0.34, GOLD); shape([[L, 50], [-140, 66, 20, 34], [130, 60, 200, 30], [280, 60, 400, 34], [600, 66, R, 46], [R, -400], [L, -400]]); g.closePath(); fill('#2b2130'); ink(SAND, 0.9, 1.5); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = L; x <= R; x += 30) g.lineTo(x, 26 - n * 15 + Math.sin(x * 0.02 + n) * 5); ink(MUD, 0.45, 1); } for (const x of [20, 380, -180, 580]) seg(x, 40, x, 220, WOOD, 1, 5); g.fillStyle = '#2c2230'; g.fillRect(L - 300, 214, R - L + 600, 600); seg(L, 214, R, 214, SAND, 0.6, 1.1); quad([[60, 226], [340, 226], [372, 262], [28, 262]], '#5a2f34', STRAW, 0.9, 1.2); for (let n = 1; n < 5; n++) seg(60 - n * 6.4, 226 + n * 7.2, 340 + n * 6.4, 226 + n * 7.2, n % 2 ? STRAW : '110,190,190', 0.5, 1); };

  return {
    hear({ s, now }) {
      // 一个过路的人走到叶忒罗的帐篷前讲起来；话里的事浮在上面：海分开，一队小光走过去
      const k = ramp(s, 0, 2.4), v = ramp(s, 2.2, 5.4); sky(1); desert(152, { n: 12 }); longTent(304, 214, 1.8, 0.8); for (let n = 0; n < 4; n++) sheep(352 + n * 36, 250 + (n % 2) * 8, 0.62, n, 0); one(258, 228, JETHRO, 9, 1, now); const x = lerp(20, 176, k); prints((t) => [lerp(-40, x - 12, t), 244], 1, LAMP, 1.1, 0.07); one(x, 232, LAMP, 7, 1, now); say(192, 228, -0.06, now, LAMP, ramp(k, 0.9, 1), 34, 8, 0.4);
      fade(v, () => { haze(150, 84, 130, 84, 0.7, GOLD); g.save(); puff(150, 86, 92, 54); g.clip(); g.fillStyle = '#10152c'; g.fillRect(40, 20, 220, 60); g.fillStyle = '#24508c'; g.fillRect(40, 58, 220, 100); for (const e of [-1, 1]) { const X = (y, q) => 150 + e * (4 + (y - 58) * 0.42 + q * (10 + (y - 58) * 0.9)); for (let q = 0; q < 7; q++) { g.beginPath(); for (let y = 58; y < 146; y += 6) g.lineTo(X(y, q * 0.8) + Math.sin(y * 0.2 + now * 1.5 + q * 2) * 1.6, y - q * 2.4); ink(LAMP, q ? 0.45 : 1, q ? 0.9 : 1.6); } } quad([[146, 58], [154, 58], [190, 146], [110, 146]], '#7a6048'); for (let n = 0; n < 5; n++) seg(147 - n * 6, 68 + n * 14, 153 + n * 6, 68 + n * 14, SAND, 0.4, 0.8); g.restore(); for (let n = 0; n < 9; n++) { const t = (now * 0.09 + n / 9) % 1; light(150 + Math.sin(n * 3) * 5, lerp(130, 62, t), lerp(4.4, 1.6, t), n === 4 ? GOLD : LAMP, Math.sin(Math.PI * t)); } });
    },
    depart({ s, now }) {
      // 米甸的帐篷在右边，一家人骑着驴往左走，叶忒罗在前头
      const k = ramp(s, 0, 6.4), m = k < 0.99 ? s * 6 : 0; sky(0.4); K.dawn(0.7); desert(148, { n: 20 }); for (const [x, y, z] of [[372, 178, 1], [452, 184, 1.1], [540, 178, 1]]) longTent(x, y, z, 0.7); const X = lerp(320, 206, k); prints((t) => [lerp(560, X + 50, t), 254], 1, STRAW, 1.1, 0.03); riders(X, 250, 1.35, m, now); donkey(X + 112, 252, 1, m + 2, 1, -1); one(X - 84, 226, JETHRO, 9.5, 1, now);
    },
    sons({ s, now }) {
      // 左：陌生的地方，一顶孤零零的帐篷，一点小光。右：法老的刀劈下来，被一片光挡住
      const a = ramp(s, 0.3, 2.6), b = ramp(s, 3, 5.4); sky(1); far(160, 0.5); earth(172, '#26223a', SAND, 0.5); for (const [x, w, h] of [[-60, 56, 40], [22, 46, 58], [130, 60, 46]]) house(x, 172, w, h, 0.12, '#1b1f3a'); glow(96, 214, 80, 0.4 * a, GOLD); longTent(106, 226, 0.95, 0.75 * a); one(lerp(190, 60, a), 232, SONS, 8, 1, now); prints((t) => [lerp(186, 74, t), 244], a, SONS, 1.1, 0.12);
      glow(302, 216, 92, 0.75 * b, CORE); one(302, 222, SONS, 8, 1, now); const hit = Math.sin(Math.PI * ramp(s, 4.6, 6)), y = lerp(76, 128, b) - hit * 9; W.blade(334, y - 6, 2.7, -2.55); one(360, y - 42, RED, 9.6, 1, now); blueCrown(K, 386, y - 26, 0.95, 0.3); for (let n = 0; n < 9; n++) { const t = -Math.PI * (0.1 + n * 0.1), q = 5 + 12 * hit; seg(306 + Math.cos(t) * 8, 190 + Math.sin(t) * 5, 306 + Math.cos(t) * (8 + q), 190 + Math.sin(t) * (5 + q), CORE, hit, 1.8); }
    },
    arrive({ s, now }) {
      // 上帝的山脚下是营地；右边一家人到了，先跑出一个人去报信
      const k = ramp(s, 0, 4), m = k < 0.99 ? s * 6 : 0; day(0.6); far(158, 0.6); mount(130, 160, 230, 146, 1, 0.4); glow(130, 30, 110, 0.35, CORE); earth(160, '#3a303c', SAND, 0.6); camp(0.6, { dy: 4, k: 0.66, skip: (x) => x > 160 }); for (let n = 0; n < 34; n++) folk(-140 + RND[n] * 240, 204 + RND[n + 40] * 14 + (n % 3) * 18, 1, 3); moses(96, 246, 1.6); const X = lerp(440, 338, k); riders(X, 246, 1.05, m, now); one(X - 62, 228, JETHRO, 8, 1, now); const q = ramp(s, 2.4, 6), rx = lerp(X - 62, 128, q); if (q > 0) { prints((t) => [lerp(X - 74, rx + 8, t), 252], 1, LAMP, 1, 0.08); one(rx, 242 - Math.abs(Math.sin(q * 26)) * 3, LAMP, 5.6, 1, now); }
    },
    meet({ s, now }) {
      // 摩西迎上去，俯下来，两点光碰在一起；然后一同进帐篷
      const a = ramp(s, 0, 2), bow = Math.sin(Math.PI * ramp(s, 1.6, 3.4)), kiss = ramp(s, 3, 3.8), go = ramp(s, 4.4, 6.6); sky(0.8); K.dawn(0.3); far(158, 0.6); mount(330, 158, 220, 130, 0.8, 0.4); earth(160, '#33293a', SAND, 0.6); longTent(92, 224, 2.05, 0.95); const jx = lerp(232, 112, go), gap = lerp(lerp(124, 34, a), 21, kiss), y = lerp(230, 212, go); glow(jx - gap / 2, y, 80, 0.6 * kiss, GOLD); prints((t) => [lerp(100, 200, t), 246], a, GOLD, 1.2, 0.09); one(jx, y, JETHRO, 9.5, 1, now); if (bow > 0.1) { ell(jx - gap, y + 16, 15 * bow, 4 * bow); fill('rgba(6,8,18,0.5)'); } light(jx - gap, y + bow * 13, 9.5, GOLD, 1); staff(jx - gap - 32, y + 2, 1.9); riders(330, 246, 0.95, 0, now);
    },
    tell({ s, now }) {
      // 帐里灯下，摩西一样一样地讲：漂在水里的车轮，干裂的地和空罐，石头里流出来的水
      inside(); lamp(200, 236, 1.1, now); one(104, 226, GOLD, 11, 1, now); staff(66, 220, 2); one(296, 226, JETHRO, 11, 1, now); const V = (n, x, f) => { const a = ramp(s, 0.6 + n * 2, 2 + n * 2), y = lerp(170, 124, a); if (a <= 0.01) return; haze(x, 124, 62, 52, 0.6 * a, GOLD); g.save(); puff(x, y, 52 * a, 40 * a); g.clip(); g.fillStyle = '#10152c'; g.fillRect(x - 60, 70, 120, 140); f(x); g.restore(); };
      V(0, 88, (x) => { g.fillStyle = '#24508c'; g.fillRect(x - 60, 112, 120, 90); at(x, 118 + Math.sin(now * 1.4) * 2, 0.3, () => { ring(0, 0, 18, GOLD, 1, 2.4); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; seg(0, 0, Math.cos(t) * 17, Math.sin(t) * 17, GOLD, 1, 1.6); } }); g.fillStyle = 'rgba(36,80,140,0.8)'; g.fillRect(x - 60, 124, 120, 80); for (let n = 0; n < 6; n++) { g.beginPath(); for (let q = -56; q <= 56; q += 6) g.lineTo(x + q, 122 + n * 7 + Math.sin(q * 0.16 + now * 1.6 + n * 2) * 2); ink(LAMP, 0.8 - n * 0.1, 1); } });
      V(1, 200, (x) => { g.fillStyle = '#6a5448'; g.fillRect(x - 60, 116, 120, 90); sun(x + 20, 101, 6, now); for (const [a, b] of [[-40, 126], [-10, 148], [16, 130], [-30, 144]]) { path([[x + a, b], [x + a + 11, b + 4], [x + a + 20, b - 2], [x + a + 32, b + 4]]); ink('24,18,26', 1, 1.6); seg(x + a + 11, b + 4, x + a + 7, b + 12, '24,18,26', 1, 1.4); } at(x - 8, 132, 1.5, () => pot(0, 11, 26)); });
      V(2, 312, (x) => { shape([[x - 4, 190], [x - 8, 118, x + 8, 100], [x + 30, 92, x + 60, 104], [x + 60, 190]]); g.closePath(); fill('#5a4c58'); ink(SAND, 1, 1.4); shape([[x, 118], [x - 18, 126, x - 26, 150], [x - 60, 150], [x - 60, 176], [x + 8, 176], [x - 4, 150, x + 4, 128]]); g.closePath(); fill('#3f78b8'); ink(LAMP, 1, 1.3); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(x, 122 + n * 2); g.quadraticCurveTo(x - 14 + n * 3, 132, x - 20 + n * 5, 154); ink(LAMP, 0.8, 0.9); } });
    },
    joy({ s, now }) {
      // 他走出帐篷，光大起来；营地里的灯火一片亮
      const k = ramp(s, 0.2, 4.4); sky(1); far(158, 0.6); mount(70, 158, 200, 128, 0.8, 0.3); earth(160, '#26223a', SAND, 0.6); W.crowd(172, 262, (x, y, n) => { if (Math.abs(x - 226) < 110 && y > 172) return; if (n % 7 === 0) longTent(x, y, 0.5, 0.4 + 0.6 * k); else folk(x, y, 0.5 + 0.5 * ramp(k * 1.4 - RND[n] * 0.4, 0, 0.6), 2.6 + k); }, 120); longTent(286, 210, 1.5, 0.8); const x = lerp(272, 190, k), y = lerp(204, 224, k); glow(x, y - 20, 150, 0.6 * k, JETHRO); one(x, y, JETHRO, lerp(8, 13, k), 1, now); for (let n = 0; n < 28; n++) { const t = (now * 0.2 + RND[n + 200]) % 1, a = -Math.PI / 2 + (RND[n + 230] - 0.5) * 1.1, r = 18 + t * 150; seg(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10), n % 3 ? JETHRO : CORE, k * Math.sin(Math.PI * t), 1.9); } moses(268, 240, 1.6);
    },
    gods({ s, now }) {
      // 一排石碑似的神像在前面；后面的光升起来，它们都只剩影子
      const k = ramp(s, 0.4, 5.4); sky(1 - 0.6 * k); K.dawn(0.95 * k); glow(200, lerp(210, 96, k), 300, 0.75 * k, CORE); glow(200, lerp(210, 96, k), 120, 0.9 * k, CORE); far(196, 0.8); earth(204, '#231d30', SAND, 0.6); [[-150, 74, 30], [-80, 60, 26], [-14, 84, 30], [50, 62, 28], [112, 92, 32], [288, 90, 32], [348, 64, 28], [412, 80, 30], [480, 60, 26], [552, 78, 30]].forEach(([x, h, w], n) => { const lean = (RND[n] - 0.5) * 7; path([[x - w * 0.52, 222], [x - w * 0.42 + lean, 222 - h * 0.7], [x - w * 0.2 + lean, 222 - h * 0.96], [x + w * 0.12 + lean, 222 - h], [x + w * 0.4 + lean, 222 - h * 0.84], [x + w * 0.5, 222 - h * 0.4], [x + w * 0.54, 222]]); g.closePath(); fill('#1a1730'); ink(PALE, lerp(0.95, 0.5, k), 1.4); const a = lerp(0.9, 0.25, k), y = 222 - h * 0.6; if (n % 3 === 0) { ring(x, y, 5, SAND, a, 1.3); for (let q = 0; q < 6; q++) seg(x + Math.cos(q * 1.05) * 7, y + Math.sin(q * 1.05) * 7, x + Math.cos(q * 1.05) * 9.4, y + Math.sin(q * 1.05) * 9.4, SAND, a, 1.1); } else if (n % 3 === 1) { g.beginPath(); g.moveTo(x - 8, y - 5); g.quadraticCurveTo(x - 7, y + 6, x, y + 6); g.quadraticCurveTo(x + 7, y + 6, x + 8, y - 5); ink(SAND, a, 1.3); } else for (let q = 0; q < 2; q++) { path([[x - 8, y + q * 8], [x - 4, y - 4 + q * 8], [x, y + q * 8], [x + 4, y - 4 + q * 8], [x + 8, y + q * 8]]); ink(SAND, a, 1.2); } }); one(200, 238, JETHRO, 11, 1, now);
    },
    feast({ s, now }) {
      // 坛上烧着祭，烟往上；亚伦和长老们一个个来，围着饼坐下
      sky(0.85); K.dawn(0.25); far(146, 0.6); mount(330, 146, 230, 124, 0.8, 0.4); earth(148, '#33293a', SAND, 0.6); for (let n = 0; n < 6; n++) tongue(178 + n * 9, 134, 34 - Math.abs(n - 2.5) * 5, 10, now * 3 + n * 2, 1); altar(200, 184, 0.9, 1); glow(200, 118, 100, 0.6); for (let n = 0; n < 16; n++) { const t = (now * 0.1 + n / 16) % 1, r = 5 + t * 15; ell(200 + Math.sin(t * 6 + n) * 6 * t, 98 - t * 128, r, r * 0.8); fill(`rgba(176,170,190,${0.26 * Math.sin(Math.PI * t)})`); ink(PALE, 0.4 * Math.sin(Math.PI * t), 0.8); }
      quad([[128, 218], [272, 218], [292, 244], [108, 244]], '#5a4426', STRAW, 1, 1.2); for (let n = 0; n < 11; n++) { ell(134 + (n % 6) * 26 + (n > 5 ? 10 : 0), n > 5 ? 235 : 225, 10, 4); fill('#c08a4c'); ink('255,226,170', 1, 1); } for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), a = ramp(s, 0.4 + n * 0.3, 2.2 + n * 0.3); elder(200 + e * (106 + r * 15 + (r % 2) * 6 + (1 - a) * 150), 252 - r * 11, 1, 5.2); } one(200, 256, JETHRO, 8.4, 1, now); moses(148, 254, 1.6); one(lerp(420, 252, ramp(s, 0.2, 2.4)), 254, AARON, 7.6, 1, now);
    },
    judge({ s, now }) {
      // 太阳从早走到晚，队伍还是那么长
      const k = cl(s / 7.4); day(0.55 + 0.35 * Math.sin(k * Math.PI)); sun(lerp(10, 372, k), 118 - Math.sin(k * Math.PI) * 84, 14, now); far(148, 0.8); earth(154, '#40343d', SAND, 0.6); const Q = (t) => { const m = cl(t) * 3, i = Math.min(2, Math.floor(m)), f = m - i, Y = [186, 214, 242]; return [i % 2 ? lerp(340, 40, f) : i ? lerp(40, 640, f) : lerp(134, 340, f), Y[i] + (f > 0.94 && i < 2 ? (f - 0.94) * 460 : 0)]; }; stool(92, 196, 0.95); light(92, 180, 9, GOLD, lerp(1, 0.72, k)); staff(60, 178, 1.5); for (let n = 0; n < 74; n++) { const [x, y] = Q(((n + ((now * 0.5) % 1)) / 74) * 0.98 + 0.012); light(x + (RND[n] - 0.5) * 6, y + (RND[n + 80] - 0.5) * 9, 4.2, LAMP, 1); }
    },
    alone({ s, now }) {
      // 近看：天黑了，摩西一个人坐着，光很弱，四面都是站着的人；岳父从右边走近
      const k = ramp(s, 0.2, 4); sky(1); moon(332, 46, 1, 0); ground(140, '#26223a'); stool(166, 218, 1.6); light(166, 196, 12, GOLD, 0.6 + 0.08 * Math.sin(now * 3)); staff(196, 196, 2.2); for (let n = 0; n < 74; n++) { const t = RND[n] * TAU, d = 1 + RND[n + 80] * 1.5, x = 166 + Math.cos(t) * 74 * d, y = 202 + Math.sin(t) * 30 * d; if (y < 150 || y > 268 || (x > 236 && x < 330 && y > 178)) continue; one(x, y, LAMP, 5, 0.95, now); } const x = lerp(400, 284, k); prints((t) => [lerp(420, x + 14, t), 236], 1, JETHRO, 1.3, 0.1); glow(x, 220, 60, 0.4, JETHRO); one(x, 220, JETHRO, 12, 1, now); say(x - 16, 216, Math.PI + 0.12, now, JETHRO, ramp(s, 3.8, 5), 50, 6, 0.36);
    },
    dispute({ s, now }) {
      // 两个人争一只羊；摩西在中间听，判给了右边那一个
      const k = ramp(s, 3.2, 5.4), tug = Math.sin(now * 2.6) * 9 * (1 - ramp(s, 2.6, 3.4)), loud = 1 - ramp(s, 2.4, 3.2); day(0.55); desert(142, { n: 8 }); stool(200, 200, 1.5); light(200, 182, 12, GOLD, 1); staff(226, 176, 2.1); glow(200, 182, 80, 0.4, GOLD); one(96, 226, LAMP, 11, 1 - 0.35 * k, now); one(304, 226, LAMP, 11, 1, now); const x = 200 + tug + k * 58; sheep(x, 248, 1.7, 0, 0); for (const [px, a] of [[110, 1 - ramp(s, 2.8, 3.6)], [290, 1]]) if (a > 0) { g.beginPath(); g.moveTo(px, 230); g.quadraticCurveTo((px + x) / 2, 244, x + (px < 200 ? -16 : 18), 226); ink(STRAW, a, 2); } say(112, 214, -0.5, now, LAMP, loud, 40, 8, 0.4); say(288, 214, Math.PI + 0.5, now + 1.6, LAMP, loud, 40, 8, 0.4); say(212, 176, 0.42, now, GOLD, ramp(s, 3, 3.8), 72, 14, 0.36); for (let n = 0; n < 18; n++) folk(n % 2 ? 350 + RND[n] * 160 : 50 - RND[n] * 160, 190 + RND[n + 20] * 60, 0.8, 4.2);
    },
    load({ s, now, p, B }) {
      // 一包包压在摩西一个人身上；后来分给大家，一人一包
      const h = p.share, sh = B.share; sky(0.85); K.dawn(0.3); ground(148); const LO = [[156, 0], [200, 0], [244, 0], [176, 1], [220, 1], [198, 2], [142, 0.96], [254, 0.98], [164, 1.96], [232, 1.98]], TO = [[30, 222], [70, 246], [104, 212], [-10, 250], [296, 214], [334, 246], [368, 218], [410, 250], [-50, 220], [200, 0]], my = lerp(212, 234, sh ? 1 - h : ramp(s, 0.4, 5));
      if (sh) TO.slice(0, 9).forEach(([x, y], n) => { const a = ramp(s, 0.2 + n * 0.1, 1.4 + n * 0.1); if (a > 0) elder(x + (1 - a) * (x < 200 ? -90 : 90), y, a, 7); }); glow(200, my, 66, 0.45 * h, GOLD); light(200, my, lerp(8, 12, h), GOLD, sh ? lerp(0.6, 1, h) : lerp(1, 0.6, ramp(s, 1, 5))); staff(lerp(112, 172, h) - 4, lerp(226, 214, h), 1.9);
      LO.forEach(([x, r], n) => { const y0 = my - 10 - r * 27, d = sh ? 1 : ramp(s, 0.1 + n * 0.42, 0.9 + n * 0.42), q = sh && n < 9 ? ramp(s, 1.2 + n * 0.32, 2.8 + n * 0.32) : 0; if (d <= 0) return; const [tx, ty] = TO[n], X = lerp(n === 9 ? lerp(x, 236, h) : x, tx + 24, q), Y = lerp(n === 9 ? lerp(y0, my + 14, h) : y0, ty + 9, q) - Math.sin(q * Math.PI) * 26 - (1 - d) * 90, z = lerp(1.08, 0.76, q); fade(ramp(d, 0, 0.3), () => load(X, Y, z, n)); }); if (!sh) for (let n = 0; n < 24; n++) folk(n % 2 ? 300 + RND[n] * 200 : 90 - RND[n] * 200, 186 + RND[n + 30] * 70, 0.7, 4.2);
    },
    way({ s, now }) {
      // 摩西站在云和百姓中间：百姓的话一点点带上去；脚下一条亮着的路，大家跟着走
      const k = ramp(s, 0.4, 6.4); sky(1); far(160, 0.6); mount(310, 160, 200, 116, 0.95, 0.6); cloud(312, 46, 66, 28, now, 0.95); earth(162, '#26223a', SAND, 0.6); const Q = curve([-430, 268], [40, 282], [180, 226], [268, 176]), w = (t) => lerp(17, 5, t), l = [], r = []; for (let t = 0; t <= lerp(0.3, 1, k) + 0.001; t += 0.035) { const [x, y] = Q(t); l.push([x, y - w(t)]); r.unshift([x, y + w(t) * 0.7]); } if (l.length > 1) { quad([...l, ...r], 'rgba(231,191,106,0.34)'); path(l); ink(GOLD, 1, 1.6); path(r); ink(GOLD, 1, 1.6); } const [mx, my] = Q(0.8); for (let n = 0; n < 10; n++) { const t = (now * 0.22 + n / 10) % 1; ell(lerp(mx, 312, t) + Math.sin(n * 2) * 4, lerp(my - 6, 66, t), 2.2, 2.2); fill(`rgba(${n % 2 ? LAMP : CORE},${Math.sin(Math.PI * t)})`); } moses(mx, my - 6, 1.7); for (let n = 0; n < 34; n++) { const t = 0.1 + RND[n] * 0.34 + k * 0.28, [x, y] = Q(t); one(x, y + (RND[n + 40] - 0.6) * w(t) * 1.5, LAMP, lerp(6, 3, t), 1, now); }
    },
    bribe({ s, now }) {
      // 有人把一堆银子推到他面前；他没有收，银子退回去，他往前站出来
      const a = ramp(s, 0.2, 2), b = ramp(s, 2.8, 4.4), c = ramp(s, 4.6, 6.4); sky(0.7); K.dawn(0.35); ground(142); for (let n = 0; n < 30; n++) folk(-120 + RND[n] * 640, 158 + RND[n + 30] * 30, 0.55, 3.6); const px = lerp(lerp(66, 168, a), 84, b); quad([[px - 32, 250], [px + 30, 250], [px + 24, 238], [px - 26, 238]], '#5a4426', STRAW, 1, 1.2); for (let n = 0; n < 17; n++) { const u = RND[n + 520] * 2 - 1, z = 3.4 + RND[n + 540] * 5; at(px + u * 24, 243 - RND[n + 560] * 15 * (1 - Math.abs(u)), RND[n + 580] * 3, () => (n % 4 === 3 ? (g.beginPath(), g.arc(0, 0, z * 0.9, 0.4, 5.6), ink('214,224,240', 1, 2.4)) : quad([[-z, -z * 0.4], [-z * 0.2, -z * 0.62], [z * 0.9, -z * 0.3], [z * 0.7, z * 0.5], [-z * 0.6, z * 0.44]], ['#9aa6c2', '#c2cbe0', '#7f8bab'][n % 3], '236,242,255', 1, 0.8))); } one(px - 56, 224, LAMP, 8, 1 - 0.4 * b, now); const ex = lerp(248, 262, c), ey = lerp(224, 214, c); glow(ex, ey, 96, 0.7 * c, GOLD); elder(ex, ey, 1, lerp(9, 13, c)); if (b > 0) for (let n = 0; n < 4; n++) seg(224 - n * 9, 218 + n * 6, 214 - n * 9, 222 + n * 6, LAMP, Math.sin(Math.PI * b), 2.2); moses(346, 212, 2); say(330, 210, Math.PI, now, GOLD, c, 34, 8, 0.4);
    },
    order({ s, now }) {
      // 一大团人慢慢分开，十个一圈，每一圈中间一个首领
      const k = ramp(s, 0.8, 6); day(0.4); far(134, 0.6); mount(330, 134, 190, 104, 0.7, 0.3); earth(136, '#33293a', SAND, 0.6); moses(200, 156, 1.7); [[60, 184], [146, 192], [256, 190], [342, 184], [-30, 196], [434, 194], [16, 240], [106, 246], [200, 238], [296, 246], [388, 240], [-80, 246], [484, 244], [-120, 198], [526, 196]].forEach(([x, y], c) => { const z = y > 220 ? 1.1 : 0.85; for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + c, x0 = 200 + (RND[c * 10 + n] - 0.5) * 230, y0 = 182 + RND[c * 10 + n + 200] * 66, q = 1 + (RND[c * 10 + n + 400] - 0.5) * 0.35; one(lerp(x0, x + Math.cos(t) * 30 * z * q, k), lerp(y0, y + Math.sin(t) * 11.5 * z * q, k), LAMP, 3.2 * z, 1, now); } const a = ramp(s, 0.4 + (c % 5) * 0.3, 3.6 + (c % 5) * 0.3); elder(lerp(200, x, a), lerp(170, y, a), 1, 5.8 * z); });
    },
    courts({ s, now }) {
      // 一处一处的首领自己断小事；只有一个首领背着难办的事去找摩西
      const k = ramp(s, 0.8, 5.4); sky(0.6); K.dawn(0.45); ground(130, '#38303c'); longTent(338, 160, 1.15, 0.8); stool(338, 184, 0.8); light(338, 172, 9, GOLD, 1); staff(354, 172, 1.5); for (const [x, y, z, w] of [[52, 164, 0.8, 0], [170, 158, 0.75, 1], [36, 222, 1.1, 1], [150, 228, 1.15, 0], [-70, 196, 1, 0], [450, 226, 1.1, 1], [530, 176, 0.9, 2]]) { elder(x, y, 1, 7 * z); one(x - 30 * z, y + 15 * z, LAMP, 5.6 * z, 1, now); one(x + 30 * z, y + 15 * z, LAMP, 5.6 * z, 1, now); if (w === 0) sheep(x, y + 29 * z, 0.8 * z, 0, 0); else if (w === 1) pot(x + 13 * z, y + 34 * z, 21 * z); else basket(x, y + 27 * z, z, '#c08a4c'); } const x = lerp(236, 312, k), y = lerp(252, 192, k); prints((t) => [lerp(230, x - 4, t), lerp(262, y + 12, t)], 1, LAMP, 1.1, 0.12); elder(x, y, 1, 7); load(x + 23, y + 9, 0.7);
    },
    bye({ s, now }) {
      // 天亮，叶忒罗牵着驴往右边（米甸）走了；摩西和一家人在帐篷前看着
      const k = ramp(s, 0.6, 6.6), m = k < 0.99 ? s * 6 : 0; sky(0.3); K.dawn(0.9); sun(334, 126, 16, now); far(148, 0.95); mount(-40, 150, 190, 126, 0.95, 0.4); earth(152, '#40343d', SAND, 0.6); longTent(60, 210, 1.5, 0.7); moses(112, 230, 1.8); one(78, 236, ZIPPORAH, 7.4, 1, now); one(54, 244, SONS, 5, 1, now); one(38, 238, SONS, 5.6, 1, now); const X = lerp(170, 290, k), z = lerp(1.15, 0.8, k), y = lerp(244, 206, k); prints((t) => [lerp(140, X - 12, t), lerp(250, y + 5, t)], 1, JETHRO, 1.1, 0.06); one(X, y - 14 * z, JETHRO, 9.4 * z, 1, now); donkey(X + 62 * z, y, 0.95 * z, m, 1, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
