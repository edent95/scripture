// 《马太福音》第 27 章故事版的画面：退回来的三十块银子、陶匠的田、彼拉多妻子的梦、洗手、各各他、地震、封了印的墓。
// 物件、颜色、布置照《马可福音》第 15 章：耶稣 金，祭司长 淡紫，兵丁 红，彼拉多 紫加一条窄金额带，巴拉巴 灰褐，古利奈人西门 青，约瑟 草绿，妇女 很浅的粉；犹大照第 26 章。
// 《马太》独有的：银子画足三十块；犹大的死 = 一盏光在远处熄掉；坟墓打开只画石头移开、里面透光；兵丁的袍子这一卷写的是朱红色。
// 受难的克制照旧：不画人、不画血、不画钉子；荆棘圈和袍子只放在一边。「他的血归到我们……」那一句只画人群和声音。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, KING, RND, STONE, WOOD } from './luke-19.js';
import { PHAR } from './luke-22.js';
import { WOMAN, markProps } from './mark-13.js';
import { BARA, JOSEPH, LINEN, SIMON, tombKit } from './mark-15.js';

const WIFE = '232,156,220'; // 彼拉多的妻子

export const BEATS = [
  { at: '到了清早，所有的祭司长', set: 'lead', dur: 6.5, p: {} },
  { at: '他把那三十块银子拿回来', set: 'giveback', dur: 7.5, p: {} },
  { at: '那和我们有什么相干', set: 'giveback', dur: 6, p: { turn: 1 } },
  { at: '犹大把银子扔进圣殿', set: 'throwin', dur: 7, p: {} },
  { at: '他就离开那里', set: 'gone', dur: 8, p: {} },
  { at: '这钱不可以放进圣殿的银库', set: 'treasury', dur: 7, p: {} },
  { at: '用这些银子买了', set: 'field', dur: 7.5, p: {} },
  { at: '先知耶利米说过的话', set: 'jeremiah', dur: 7, p: {} },
  { at: '你是犹太人的王吗', set: 'hall', dur: 6, p: { q: 1 } },
  { at: '他们作证告你这么多事', set: 'hall', dur: 7, p: { q: 1, many: 1, z: 1.6, cx: 141, cy: 204 } },
  { at: '总督觉得非常惊奇', set: 'hall', dur: 6, p: { q: 0, many: 0.25, still: 1, z: 1.7, cx: 216, cy: 196 } },
  { at: '一个出名的囚犯', set: 'prison', dur: 6.5, p: {} },
  { at: '他们是出于嫉妒', set: 'two', dur: 7, p: { envy: 1 } },
  { at: '我今天在梦里为他受了很多苦', set: 'dream', dur: 8, p: {} },
  { at: '长老却说服群众', set: 'stir', dur: 7, p: {} },
  { at: '他们说：「巴拉巴。」', set: 'two', dur: 6.5, p: { pick: 1 } },
  { at: '他们却喊得更厉害', set: 'shout', dur: 7.5, p: {} },
  { at: '当着群众的面洗手', set: 'wash', dur: 7.5, p: {} },
  { at: '所有的百姓回答说', set: 'answer', dur: 6.5, p: {} },
  { at: '给他们释放了巴拉巴', set: 'free', dur: 7, p: {} },
  { at: '把全营的兵都聚集', set: 'cohort', dur: 6, p: {} },
  { at: '一件朱红色的袍子', set: 'robe', dur: 7.5, p: {} },
  { at: '拿那根芦苇打他的头', set: 'reed', dur: 6.5, p: {} },
  { at: '戏弄完了', set: 'out', dur: 7, p: {} },
  { at: '遇见一个古利奈人', set: 'simon', dur: 8, p: {} },
  { at: '一个叫各各他的地方', set: 'skull', dur: 6.5, p: {} },
  { at: '苦胆调的酒', set: 'gall', dur: 7, p: {} },
  { at: '他们把他钉在十字架上', set: 'cross', dur: 7.5, p: { up: 1 } },
  { at: '抽签分了他的衣服', set: 'lots', dur: 7, p: {} },
  { at: '安了一块牌子', set: 'sign', dur: 6.5, p: {} },
  { at: '那时有两个强盗', set: 'cross', dur: 7, p: { up: 1, two: 1 } },
  { at: '路过的人辱骂他', set: 'cross', dur: 7.5, p: { up: 1, two: 1, pass: 1, z: 1.25, cx: 200, cy: 170 } },
  { at: '他救了别人', set: 'others', dur: 7.5, p: {} },
  { at: '被钉的强盗也同样', set: 'cross', dur: 6.5, p: { up: 1, two: 1, both: 1, z: 1.5, cx: 200, cy: 138 } },
  { at: '全地都黑暗了', set: 'dark', dur: 8, p: {} },
  { at: '以利，以利', set: 'cry', dur: 8, p: {} },
  { at: '这个人在叫以利亚呢', set: 'elijah', dur: 7, p: {} },
  { at: '拿海绵蘸满了酸酒', set: 'sponge', dur: 7, p: {} },
  { at: '就断了气', set: 'end', dur: 8, p: {} },
  { at: '圣殿里的幔子', set: 'veil', dur: 7.5, p: {} },
  { at: '磐石裂开了', set: 'quake', dur: 7.5, p: {} },
  { at: '坟墓也开了', set: 'tombs', dur: 8.5, p: {} },
  { at: '这个人真是上帝的儿子', set: 'centurion', dur: 8, p: {} },
  { at: '有许多妇女在那里', set: 'women', dur: 7, p: {} },
  { at: '名叫约瑟', set: 'joseph', dur: 7, p: {} },
  { at: '彼拉多就吩咐给他', set: 'granted', dur: 7, p: {} },
  { at: '用干净的细麻布裹好', set: 'linen', dur: 7.5, p: {} },
  { at: '他把耶稣安放', set: 'tomb', dur: 8, p: { shut: 1 } },
  { at: '对着坟墓坐着', set: 'tomb', dur: 8, p: { shut: 1, watch: 1, z: 1.25, cx: 176, cy: 168 } },
  { at: '三天以后我要复活', set: 'claim', dur: 7, p: {} },
  { at: '免得他的门徒来把他偷走', set: 'steal', dur: 7, p: {} },
  { at: '你们有卫兵', set: 'claim', dur: 6.5, p: { go: 1 } },
  { at: '在石头上加了封印', set: 'seal', dur: 8, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), giveback: { turn: 0 }, hall: { q: 0, many: 0, still: 0, ...CAM }, two: { envy: 0, pick: 0 }, cross: { up: 0, two: 0, pass: 0, both: 0, ...CAM }, tomb: { shut: 0, watch: 0, ...CAM }, claim: { go: 0 } };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const M = markProps(K), { box, coin, colonnade, cup, curve, dais, day, dis, fade, far, flat, foe, folk, gaze, gold, ground, haze, house, jerusalem, judas, lamp, line, mat, moon, olive, one, priest, prints, quad, road, room, say, scroll, shape, spear, stone, sun, temple, tufts, wall, wom } = M;
  const { cross, disc, tomb, cloths } = tombKit(K, M);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const rope = (x, y, a = 1) => { ell(x + 5, y + 19, 13, 3.4); ink('222,190,140', a, 2); ell(x + 7, y + 20, 9, 2.2); ink('222,190,140', a * 0.8, 1.6); g.beginPath(); g.moveTo(x + 18, y + 19); g.quadraticCurveTo(x + 26, y + 25, x + 34, y + 19); ink('222,190,140', a, 2); }; // 松松一圈放在地上，不压在光上
  const bound = (x, y, now, r = 7.4) => { gold(x, y, now, r, 1, 1); rope(x, y); };
  const pilate = (x, y, now, r = 6.6) => M.king(x, y, r, 1, now);
  /** 总督府前面：台子、台阶、柱子 */
  const front = (now) => { day(0.35); far(120, 0.6); wall(L, 40, 1240, 118, '#2b3554', 15); box(L, 32, 1240, 9, '#4a5170', STONE, 1, 1.4); colonnade(236, 420, 158, 96, 40); box(222, 158, 210, 10, '#4a5170', STONE, 1, 1.3); for (let n = 0; n < 4; n++) box(214 - n * 9, 168 + n * 8, 226 + n * 18, 8.4, '#3c4664', STONE, 1, 1.1); ground(200, '#1d2540'); };
  const Q = 246, hillY = (x) => Q - 62 * Math.exp(-(((x - 200) / 150) ** 2));
  /** 光秃秃的石头小山 */
  const mount = (c = '#1f2846', ln = STONE) => { const P = []; for (let x = L; x <= R; x += 6) P.push([x, hillY(x) + Math.sin(x * 0.11) * 1.6]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(ln, 0.85, 1.5); for (let n = 0; n < 46; n++) { const [a, b, d] = RND[n + 70], x = -60 + a * 520, y = hillY(x) + 9 + b * 54; path([[x, y], [x + 6 + d * 6, y - 4], [x + 15 + d * 8, y + 2]]); ink(ln, 0.32, 0.8); } };
  /** 立在山上的那一根，他是横木中间的那点光 */
  const him = (now, a = 1, h = 118, y = 186) => { cross(200, y, h, { sign: 1 }); haze(200, y - h * 0.77, 80 * a, 60 * a, a); light(200, y - h * 0.77, 6.6, GOLD, a); };
  /** 荆棘编的圈，平放在地上。w 编好多少 */
  const thorns = (x, y, r, a = 1, w = 1) => { for (let m = 0; m < 3; m++) { const P = []; for (let n = 0; n <= 40 * w; n++) { const t = (n / 40) * TAU; P.push([x + Math.cos(t) * (r + Math.sin(t * 7 + m * 2.1) * 2.6), y + Math.sin(t) * (r * 0.42 + Math.sin(t * 7 + m * 2.1) * 1.6)]); } if (P.length > 1) line(P, m ? '150,112,70' : '196,156,104', a, 2.4); } for (let n = 0; n < 20 * w; n++) { const t = (n / 20) * TAU, e = n % 2 ? 9 : 6; seg(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.42, x + Math.cos(t + 0.12) * (r + e), y + Math.sin(t + 0.12) * r * 0.42 - e * 0.5, '226,196,150', a, 1.4); } };
  /** 朱红色的袍子：平平摊在地上 */
  const robeFlat = (x, y, k = 1, u = 1) => at(x, y, 0, () => { g.scale(k * lerp(0.2, 1, u), k); path([[-58, -9], [56, -10], [70, 9], [24, 12], [-18, 10], [-70, 12]]); g.closePath(); fill('#9c2f2a'); ink('255,186,160', 1, 1.7); for (const e of [-38, -14, 12, 38]) seg(e, -8, e * 1.18, 9, '255,186,160', 0.5, 1.2); seg(-68, 8, 68, 5, GOLD, 0.8, 1.3); });


  return {
    lead({ s, now }) {
      day(0.12 + 0.3 * ramp(s, 0, 6)); dawn(0.5); far(140); ground(148, '#1a2240'); wall(L, 60, 560, 96, '#28324f', 14); box(L, 52, 568, 9, '#4a5170', STONE, 1, 1.3); box(46, 96, 40, 60, '#0c1224', STONE, 1, 1.6); wall(300, 40, 520, 116, '#303b5e', 14); box(292, 32, 536, 9, '#4a5170', STONE, 1, 1.4); for (const x of [326, 372, 420]) box(x, 60, 10, 96, '#46506e', STONE, 1, 1.1);
      const P = curve([66, 170], [110, 236], [220, 250], [350, 178]), t = ramp(s, 0.3, 6); road(P, 22, 18); for (let n = 0; n < 9; n++) { const q = t * 0.86 + 0.1 - n * 0.055; if (q < 0.01) continue; const [x, y] = P(Math.min(0.99, q)); if (n === 3) bound(x, y - 6, now, 7); else if (n < 6) { foe(x, y - 6 + (n % 2) * 9, 4.6); spear(x + 5, y + 6, 38, 0); } else priest(x, y - 6 + (n % 2) * 8, 5); } pilate(364, 140, now, 6);
    },
    giveback({ s, now, p }) {
      const go = lerp(312, 346, cl(s / 7)); room(now, { FY: 178, win: 330, view: () => { dawn(0.7); gold(go, 106, now, 3.6, 1, 1); for (const e of [-9, -4, 9]) foe(go + e, 109, 2.4); } }); lamp(60, 104, now, 0.7, 1); seg(44, 110, 80, 110, WOOD, 1, 3); // 窗外，他被捆着带走；屋里，三十块银子一块不少摆在地上
      const u = p.turn, k = u > 0 ? 1 : ramp(s, 0.6, 4.6); for (let n = 0; n < 30; n++) { const q = cl(k * 1.5 - n * 0.0167); if (q <= 0) continue; const x = 128 + (n % 10) * 15, y = 214 + Math.floor(n / 10) * 15; fade(q, () => coin(lerp(318, x, q), lerp(206, y, q) - Math.sin(q * Math.PI) * 24, 6.6)); }
      judas(318, 206, now, 0.75, 8); if (u < 0.5) say(318, 206, Math.PI, now, '236,170,176', ramp(s, 1.4, 2.6), 170, 16, 0.3); [[66, 196], [92, 184], [60, 226], [92, 214], [96, 246]].forEach(([x, y], n) => { const X = x - u * (54 + (n % 3) * 18), Y = y - u * 8; prints((q) => [lerp(x, X + 6, q), y + 14], u, PHAR, 0.9, 0.16); priest(X, Y, 5.8, 1 - u * 0.25); }); if (u > 0.02) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(74, 214, 22 + n * 9, 50 + n * 9, 0, -0.95, 0.95); ink(PHAR, u * (0.95 - n * 0.28), 2.6 - n * 0.5); } // 他们转过身去，中间隔着一道
    },
    throwin({ s, now }) {
      day(0.35); dawn(0.3); far(120, 0.5); ground(150, '#1c2542'); colonnade(L, 92, 178, 74, 38); colonnade(308, R, 178, 74, 38); temple(200, 190, 0.96, now, { glow: 0.6, door: 0.8 }); judas(70, 226, now, 0.8, 7.4); // 三十块银子一把扔出去，散在殿里、台阶上，滚了一地
      for (let n = 0; n < 30; n++) { const [a, b, c, d] = RND[n + 120], T0 = 0.5 + a, T1 = T0 + 1.4 + b * 0.9, q = cl((s - T0) / (T1 - T0)), r = ramp(s, T1, T1 + 1.4), ex = n < 9 ? 188 + c * 24 : 128 + c * 172, ey = n < 9 ? 160 + d * 9 : 192 + d * 48, x = lerp(82, ex, q) + r * 12 * (c - 0.3), y = lerp(216, ey, q) - Math.sin(q * Math.PI) * (74 + b * 44) - Math.abs(Math.sin(r * Math.PI * 2)) * 6 * (1 - r); if (s < T0) continue; if (q < 1) at(x, y, q * 9 + n, () => { ell(0, 0, 5, 3 + Math.sin(q * 30 + n) * 2); fill('#a7b4d4'); ink('240,245,255', 1, 1); }); else coin(x, y, n < 9 ? 3.6 : 5.4); }
    },
    gone({ s, now }) {
      sky(0.8); const k = ramp(s, 0, 5), o = ramp(s, 5, 7), P = curve([60, 262], [260, 246], [110, 176], [262, 148]); hills(132, L, R, 0.8); ground(138, '#141b35'); temple(30, 134, 0.2, now, { glow: 0.5, door: 0.4 }); tufts(156, 110, now, 60, '120,150,150'); road(P, 24, 5); prints(P, k * 0.98, '222,142,150', 0.9, 0.035); const [x, y] = P(k * 0.98); haze(x, y - 5, 60 * (1 - k * 0.6), 44 * (1 - k * 0.6), 1 - o, '222,142,150'); light(x, y - 5, lerp(7, 3.2, k), '222,142,150', 1 - o); // 一点光越走越远，在远处熄了；只剩脚印
      g.fillStyle = `rgba(4,6,14,${0.35 * o})`; g.fillRect(L, -400, R - L, 1100);
    },
    treasury({ s, now }) {
      day(0.15); g.fillStyle = 'rgba(12,18,38,0.6)'; g.fillRect(L, -400, R - L, 1100); wall(L, -60, 1240, 236, '#28324f', 16); for (const x of [-70, 30, 366, 466]) { box(x, 0, 18, 176, '#46506e', STONE, 1, 1.3); box(x - 5, 168, 28, 9, '#59607c', STONE, 1, 1.1); } ground(176, '#1e2744'); const k = ramp(s, 0.4, 3), d = ramp(s, 3.2, 4.8), c = ramp(s, 4.6, 6.4); // 银库的石箱；银子拾起来了，送到箱子跟前，盖子却合上了
      box(232, 158, 112, 62, '#4a5270', STONE, 1, 1.8); for (const y of [178, 198]) seg(234, y, 342, y, STONE, 0.4, 1); for (const x of [262, 296, 324]) seg(x, 160, x, 178, STONE, 0.4, 1); fade(1 - ramp(c, 0.6, 0.95), () => { ell(288, 158, 50, 8); fill('#0a0f1f'); ink(GOLD, 1, 1.4); for (let n = 0; n < 9; n++) coin(256 + n * 8, 158 - (n % 2) * 3, 4.4); }); at(232, 156, lerp(-1.1, 0, c), () => { box(-5, -13, 122, 14, '#59607c', STONE, 1, 1.7); for (const x of [18, 88]) box(x, -13, 8, 14, '#8a6c38', GOLD, 1, 1); });
      for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 120], q = ramp(k, a * 0.4, 0.6 + a * 0.4), r = Math.floor(n / 6), X = 150 + (n % 6) * 13 - r * 5 + lerp(0, 16, d) - c * 30, Y = 238 - r * 7; coin(lerp(20 + a * 300, X, q), lerp(204 + b * 60, Y, q), 6.4); } haze(172 + d * 16 - c * 30, 226, 70, 36, c, '196,50,50'); for (const [x, y] of [[96, 210], [122, 196], [92, 240]]) priest(x + d * 12 - c * 16, y, 6); if (c > 0) for (let n = 0; n < 2; n++) seg(224 - n * 7, 170, 224 - n * 7, 244, FOE, c * (0.95 - n * 0.4), 2.4);
    },
    field({ s, now }) {
      const k = ramp(s, 3.4, 6.6), pay = ramp(s, 0.4, 2.8); day(0.6 - 0.4 * k); hills(108, L, R, 1); jerusalem(350, 124, 0.3, now, { lit: 0.4 }); g.fillStyle = '#4a3230'; g.fillRect(L, 122, R - L, 500); seg(L, 122, R, 122, '226,150,120', 0.8, 1.4); for (let r = 0; r < 7; r++) { const y = 134 + r * 17 + r * r, P = []; for (let x = L; x <= R; x += 20) P.push([x, y + Math.sin(x * 0.03 + r * 2) * 3]); line(P, '226,150,120', 0.32, 1.1); } g.fillStyle = `rgba(120,24,30,${0.35 * k})`; g.fillRect(L, 122, R - L, 500); // 陶匠挖土的田：土坑、窑、罐子；银子付过去，后来成了一排排无名的石头
      fade(1 - k, () => { ell(84, 190, 58, 17); fill('#2a1a1c'); ink('226,150,120', 1, 1.5); ell(84, 194, 42, 10); fill('#1a1014'); const ox = 206, oy = 170; shape([[ox - 34, oy], [ox - 32, oy - 40, ox, oy - 42], [ox + 32, oy - 40, ox + 34, oy]]); g.closePath(); fill('#7a4a36'); ink('250,186,130', 1, 1.6); box(ox - 9, oy - 15, 18, 15, '#1a0c08', '250,186,130', 1, 1.1); haze(ox, oy - 8, 30, 22, 0.9, '244,150,76'); for (const [x, y, h] of [[258, 172, 32], [284, 178, 26], [306, 174, 36], [270, 194, 24]]) jar(x, y, h, 1); for (let n = 0; n < 8; n++) { const [a, b] = RND[n + 60]; path([[240 + a * 110, 204 + b * 12], [248 + a * 110, 200 + b * 12], [252 + a * 110, 207 + b * 12]]); g.closePath(); fill('#a0623e'); ink('250,186,130', 1, 0.9); } });
      if (k > 0) for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const q = ramp(k, r * 0.15 + n * 0.02, 0.5 + r * 0.15 + n * 0.02), z = 0.8 + r * 0.24; fade(q, () => stone(200 + (n - 5) * (44 + r * 9) + (r % 2) * 14, 168 + r * 30, z, n + r * 9, 0.15)); } fade(1 - k * 0.95, () => { for (let n = 0; n < 30; n++) { const q = cl(pay * 1.6 - n * 0.02), X = 150 + (n % 10) * 11, Y = 236 + Math.floor(n / 10) * 9; if (q > 0) coin(lerp(60, X, q), lerp(236, Y, q) - Math.sin(q * Math.PI) * 14, 4.6); } for (const [x, y] of [[40, 226], [26, 246], [58, 250]]) priest(x, y, 5.6); one(296, 236, '236,196,156', 6.4, 1); });
    },
    jeremiah({ s, now }) {
      g.fillStyle = '#141b36'; g.fillRect(L, -400, R - L, 1100); haze(200, 100, 260, 130, 0.9, LINEN); scroll(200, 98, 232, 122, ramp(s, 0.4, 4), 1, 4); ground(196, '#1a2140'); const k = ramp(s, 3, 6.4); for (let n = 0; n < 30; n++) { const q = cl(k * 1.7 - n * 0.024); if (q <= 0) continue; const r = Math.floor(n / 10), c = n % 10; fade(q, () => coin(116 + c * 18.6, lerp(160, 214 + r * 15, q), 6.8)); } lamp(24, 190, now, 1, 1.2); lamp(364, 190, now, 1, 1.2); // 从前写在书卷上的，一行一行，落成眼前的三十块
    },
    hall({ s, now, p, B }) {
      cam(p, () => {
        room(now, { FY: 176 }); for (const x of [30, 128, 366]) box(x, 60, 13, 116, '#46506e', STONE, 1, 1.1); dais(290, 160, 1); pilate(250, 142, now, 7.6); bound(150, 214, now, 8); for (const x of [120, 180]) { foe(x, 220, 5); spear(x + (x < 150 ? -8 : 8), 232, 52, 0); }
        if (p.q > 0.02) { say(250, 142, Math.atan2(68, -96), now, KING, p.q * (1 - p.many), 76, 14, 0.35); g.setLineDash([4, 3]); ell(206, 196, 17, 5.6);  ink(GOLD, p.q * (1 - p.many) * ramp(s, 1.6, 3.2), 2); g.setLineDash([]); } // 「你是王吗」：旁边一个虚线的冠
        const E = [[40, 214], [62, 240], [92, 262], [214, 258], [250, 246], [34, 256]]; E.forEach(([x, y], n) => { priest(x, y, 5.4); if (p.many > 0.02 && n % 2 === 0) { const d = Math.hypot(150 - x, 214 - y), ux = (150 - x) / d, uy = (214 - y) / d; for (let m = 0; m < 4; m++) { const r = 14 + ((now * 0.3 + m / 4) % 1) * (d - 44), q = (r - 14) / (d - 44); seg(x + ux * r, y + uy * r, x + ux * (r + 8), y + uy * (r + 8), FOE, p.many * Math.sin(Math.PI * (0.12 + 0.76 * q)), 2.4); } } }); // 三个人控告，一道道都朝着他
        if (p.many > 0.02 && p.still < 0.5) say(250, 142, Math.atan2(68, -96), now, KING, p.many * ramp(s, 3.6, 5), 80, 14, 0.35);
        if (p.still > 0.02) { haze(150, 210, 90 * p.still, 66 * p.still, 1.2); for (let n = 0; n < 3; n++) ring(150, 214, 24 + n * 11, HOLY, p.still * (0.7 - n * 0.2), 1.3); gaze(244, 148, 162, 206, KING, p.still, 0.1, 0.8, 8); }
      });
    },
    prison({ s, now }) {
      g.fillStyle = '#10172c'; g.fillRect(L, -400, R - L, 1100); wall(L, -90, 1240, 330, '#222b48', 18); quad([[118, 70], [318, 70], [318, 236], [118, 236]], '#070b17', STONE, 1, 2); ground(236, '#1a2140'); const k = ramp(s, 0.6, 4.6), w = lerp(200, 34, k); fade(k, () => { const q = g.createLinearGradient(118, 0, 318, 0); q.addColorStop(0, 'rgba(236,186,110,0.4)'); q.addColorStop(1, 'rgba(236,186,110,0.05)'); g.fillStyle = q; g.fillRect(118, 70, 200, 166); }); // 厚木板的牢门推开，灯光照进去：里头一个人，拴在墙上
      { const P = []; for (let q = 0; q <= 1; q += 0.1) P.push([lerp(300, 236, q), 140 + q * 50 + Math.sin(q * Math.PI) * 14]); for (const [x, y] of P) { ell(x, y, 4, 2.6, 0.6); ink('176,190,216', k, 1.6); } } haze(224, 192, 60 * k + 1, 46 * k + 1, k, BARA); one(224, 192, BARA, 9, 0.3 + 0.7 * k); fade(k, () => { ring(224, 192, 15, BARA, 0.8, 1.5); rope(224, 194); });
      box(118, 70, w, 166, '#4a3826', WOOD, 1, 1.6); for (let n = 1; n < 6; n++) seg(118 + (w * n) / 6, 72, 118 + (w * n) / 6, 234, WOOD, 0.6, 1.1); for (const y of [96, 200]) box(118, y, w, 9, '#5a4430', WOOD, 1, 1.1); lamp(70, 116, now, 1, 1); foe(362, 214, 6); spear(374, 236, 90, 0); foe(66, 214, 6); spear(54, 236, 90, 0);
    },
    two({ s, now, p }) {
      day(0.35); far(110, 0.6); wall(L, 34, 1240, 120, '#2b3554', 15); box(L, 26, 1240, 9, '#4a5170', STONE, 1, 1.4); for (const x of [40, 150, 244, 352]) box(x, 46, 11, 108, '#46506e', STONE, 1, 1.1); box(20, 154, 360, 11, '#4a5170', STONE, 1, 1.4); for (let n = 0; n < 3; n++) box(12 - n * 9, 165 + n * 9, 376 + n * 18, 9.4, '#3c4664', STONE, 1, 1.1); ground(192, '#1d2540'); // 台上一边一个：左边巴拉巴，右边耶稣；总督坐在中间
      dais(214, 128, 0.74); pilate(172, 118, now, 6.8); const k = p.pick, v = p.envy; haze(92, 134, 44 + 30 * k, 34 + 20 * k, 1, BARA); one(92, 134, BARA, 8 + k * 1.6, 1); if (k < 0.98) fade(1 - k, () => rope(92, 135)); bound(308, 134, now, 8); for (const x of [68, 116, 284, 332]) { foe(x, 142, 4.6); spear(x + (x < 200 ? -6 : 6), 153, 46, 0); }
      for (let n = 0; n < 48; n++) { const [a, b] = RND[n + 20], x = -10 + (n % 12) * 37 + a * 18, y = 218 + Math.floor(n / 12) * 16 + b * 6; one(x, y - k * Math.abs(Math.sin(now * 4 + n)) * 5, LAMP, 4, 0.95); if (k > 0.02 && n % 2 === 0) say(x, y, Math.atan2(134 - y, 92 - x), now * 1.3 + n * 0.3, '255,214,170', k, 30, 8, 0.5); } if (k > 0.01) { for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ring(92, 134, 16 + q * 44, BARA, k * (1 - q), 2.2); } g.fillStyle = `rgba(5,8,20,${0.5 * k})`; g.fillRect(252, 36, 108, 118); gold(308, 134, now, 7, 0.8 * k, 1); } if (v > 0.02) [[284, 206], [316, 210], [348, 206]].forEach(([x, y], n) => { priest(x, y, 5.6, v); const P = []; for (let q = 0; q <= v; q += 0.05) P.push([lerp(x, 308, q) + Math.sin(q * 8 + now * 1.4 + n * 2) * 6, lerp(y, 144, q)]); if (P.length > 1) line(P, '172,214,110', v, 1.8); });
    },
    dream({ s, now }) {
      room(now, { FY: 184, win: 40, view: () => dawn(0.9) }); const k = ramp(s, 0.6, 3.6), m = ramp(s, 4, 6.8); box(206, 0, 15, 184, '#46506e', STONE, 1, 1.3); box(200, 176, 27, 9, '#59607c', STONE, 1, 1.1); // 左边是她睡过的席子和那个梦：一片黑浪，浪里一点金光；右边传话的人一路走到审判席前
      mat(96, 240, 46, 1); quad([[56, 226], [82, 226], [80, 234], [52, 234]], '#6a4a72', '236,190,226', 1, 1.2); const wx = 134, wy = 208; haze(wx, wy, 44, 34, 1, WIFE); one(wx, wy, WIFE, 7.4, 1); haze(116, 124, 100 * k + 1, 66 * k + 1, k, '70,40,110'); fade(k, () => { gold(122, 118 + Math.sin(now * 0.9) * 5, now, 7.4, 1, 1); for (let n = 0; n < 5; n++) { const P = []; for (let q = 0; q <= 1.001; q += 0.05) P.push([72 + q * 124, 108 + n * 12 + Math.sin(q * 8 + now * 0.9 + n * 1.7) * (7 - n * 0.6)]); line(P, n % 2 ? '150,110,196' : '92,72,150', n < 1 ? 0.5 : 0.95, 2.6); } for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; ell(lerp(wx, 122, q) + Math.sin(q * 7 + n) * 5, lerp(wy - 12, 162, q), 1.8, 1.8); fill(`rgba(${WIFE},${Math.sin(Math.PI * q)})`); } });
      dais(330, 168, 0.8); pilate(288, 150, now, 6.8); const x = lerp(152, 262, m), y = lerp(222, 206, m); prints((q) => [lerp(152, x - 8, q), lerp(236, y + 13, q)], m, LAMP, 1, 0.09); if (m > 0.01) dis(x, y, 5.6); if (m > 0.8) say(x, y, -1.0, now, WIFE, (m - 0.8) * 5, 44, 10, 0.5);
    },
    stir({ s, now }) {
      day(0.2); ground(96, '#1b2340'); far(90, 0.5); const S = [[104, 176], [212, 150], [296, 206], [168, 236]], k = ramp(s, 0.6, 6.4); S.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const q = (now * 0.26 + m / 3 + n * 0.2) % 1; ell(x, y, 10 + q * 70, 6 + q * 40); ink(FOE, 0.75 * (1 - q), 1.5); } }); // 祭司长走进人群里，走到哪里，哪里就红起来
      for (let n = 0; n < 130; n++) { const [a, b] = RND[n + 30], x = -200 + ((n * 0.618) % 1) * 800, y = 112 + ((n % 13) / 13) * 150 + b * 9, d = Math.min(...S.map(([u, v]) => Math.hypot(x - u, (y - v) * 1.6))), q = ramp(k, d / 260, d / 260 + 0.18); one(x, y - q * Math.abs(Math.sin(now * 4 + n)) * 4, q > 0.5 ? FOE : LAMP, 3.4 + (y - 100) * 0.01, 0.9); } S.forEach(([x, y]) => { haze(x, y, 26, 20, 1, PHAR); priest(x, y, 7); });
    },
    shout({ s, now }) {
      day(0.2 - 0.18 * ramp(s, 0, 4)); ground(150, '#1c2039'); const k = ramp(s, 2.6, 7); wall(L, 26, 1240, 126, '#262f4c', 15); // 喊声越大，墙上木架的影子就越大
      fade(k * 0.95, () => { const h = lerp(40, 118, k), w = h * 0.11; box(200 - w / 2, 150 - h, w, h, '#05070f', FOE, 0.7, 1.2); box(200 - h * 0.32, 150 - h * 0.82, h * 0.64, w, '#05070f', FOE, 0.7, 1.2); box(200 - w / 2 + 0.8, 150 - h * 0.83, w - 1.6, w + 2, '#05070f'); }); const loud = s > 4 ? 1 : 0.55; for (let n = 0; n < 66; n++) { const [a, b] = RND[n + 50], x = -30 + (n % 13) * 37 + a * 18, y = 198 + Math.floor(n / 13) * 17 + b * 5, j = Math.abs(Math.sin(now * 5 + n)) * 6 * loud; one(x, y - j, FOE, 4, 0.95); if (n % 4 === 0) for (let m = 0; m < 2; m++) { const q = (now * 0.55 + m / 2 + a) % 1; g.beginPath(); g.arc(x, y - j, 9 + q * 40 * loud, -Math.PI * 0.72, -Math.PI * 0.28); ink(FOE, 0.9 * (1 - q), 1.8); } } pilate(330, 164, now, 6.4); bound(74, 166, now, 6.6);
    },
    wash({ s, now }) {
      day(0.25); wall(L, 10, 1240, 150, '#28324f', 15); box(L, 2, 1240, 9, '#4a5170', STONE, 1, 1.3); for (let n = 0; n < 72; n++) { const [a, b] = RND[n + 50], x = -200 + (n % 24) * 34 + a * 16, y = 172 + Math.floor(n / 24) * 13 + b * 4; foe(x, y - Math.abs(Math.sin(now * 5 + n)) * 5, 3.6, 0.9); } ground(212, '#1d2540'); // 当着众人的面：罐里的水倒进铜盆，一滴一滴从紫光下面落回去
      const w = ramp(s, 0.4, 2.4), d = ramp(s, 2.2, 5.8); haze(206, 226, 110, 50, 0.7, '150,190,240'); for (const e of [-26, 26]) seg(206 + e, 240, 206 + e * 1.5, 266, '196,140,76', 1, 4); shape([[146, 214], [152, 246, 206, 247], [260, 246, 266, 214]]); g.closePath(); fill('#8a5a30'); ink('255,206,140', 1, 1.8); ell(206, 214, 60, 13); fill('#5a3a20'); ink('255,222,160', 1, 1.8); ell(206, 215, 54 * lerp(0.4, 1, w), 10.4 * lerp(0.4, 1, w)); fill('#3f74ae'); ink('200,230,255', 0.9, 1.1); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ell(190, 215, 6 + q * 34, 1.6 + q * 7); ink('220,240,255', 0.8 * (1 - q), 1.1); }
      const t = lerp(-0.1, -1.3, ramp(s, 0.2, 1)) + 1.2 * ramp(s, 3.4, 4.4), dn = ramp(s, 3.8, 5), jx = lerp(304, 326, dn), jy = lerp(186, 256, dn); at(jx, jy, t, () => jar(0, 0, 60, 1)); const mx = jx + Math.sin(t) * 60, my = jy - Math.cos(t) * 60; if (s > 0.9 && s < 3.7) for (const [c, z] of [['150,200,250', 5], ['226,242,255', 1.6]]) { g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - 10, my + 6, mx - 12, 212); ink(c, 1, z); } pilate(176, lerp(140, 172, ramp(s, 1.4, 2.4)), now, 10); for (let n = 0; n < 7; n++) { const q = (now * 0.6 + n * 0.29) % 1; if (d > 0) { ell(176 + (n - 3) * 5, 184 + q * q * 28, 1.8, 3.2); fill(`rgba(190,224,255,${d * (1 - q * 0.4)})`); } } bound(52, 236, now, 7.4);
    },
    answer({ s, now }) {
      day(0.2); wall(L, 6, 1240, 118, '#28324f', 15); box(L, -2, 1240, 9, '#4a5170', STONE, 1, 1.3); box(270, 96, 130, 30, '#4a5170', STONE, 1, 1.3); pilate(300, 84, now, 5.6); bound(364, 84, now, 6.4); ground(124, '#1b2340'); const k = ramp(s, 0.4, 4.6); // 只有人群和他们的声音：大的小的都在里面
      for (let n = 0; n < 104; n++) { const [a, b, c] = RND[n + 150], r = Math.floor(n / 26), x = -340 + (n % 26) * 42 + a * 22 + (r % 2) * 16, y = 150 + r * 25 + b * 8, q = ramp(k, 0.6 - r * 0.18, 1 - r * 0.18), z = 3.6 + r * 0.5; one(x, y, LAMP, z, 0.9); if (n % 3 === 0) one(x + z * 2.6, y + z * 1.4, LAMP, z * 0.6, 0.9); if (n % 2) for (let m = 0; m < 2; m++) { const u = (now * 0.4 + m / 2 + a) % 1; g.beginPath(); g.arc(x, y - 2, 8 + u * 30, -Math.PI * 0.74, -Math.PI * 0.26); ink(c > 0.5 ? LAMP : PALE, q * 0.9 * Math.sin(Math.PI * u), 1.7); } }
    },
    free({ s, now }) {
      front(now); const t = ramp(s, 0.8, 5), u = ramp(s, 2.4, 6.6); pilate(330, 146, now, 6); for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 20]; folk(-60 + (n % 9) * 30 + a * 14, 212 + Math.floor(n / 9) * 16 + b * 5, 4); } const bx = lerp(262, 142, t), by = lerp(178, 212, t); prints((q) => [lerp(262, bx + 6, q), lerp(192, by + 12, q)], t, BARA, 1, 0.12); haze(bx, by, 34, 28, 0.9, BARA); one(bx, by, BARA, 7, 1); // 他走进人群里
      box(392, 96, 44, 62, '#070b17', STONE, 1, 1.5); const gx = lerp(290, 410, u); fade(1 - 0.75 * ramp(u, 0.7, 1), () => { bound(gx, 148, now, 7); foe(gx - 20, 152, 4.6); foe(gx + 20, 152, 4.6); spear(gx - 26, 160, 44, 0); }); for (let n = 0; n < 3; n++) { const q = ramp(s, 5 + n * 0.35, 5.8 + n * 0.35); if (q > 0) { g.beginPath(); g.moveTo(376, 104 + n * 14); g.quadraticCurveTo(396, 96 + n * 14, 376 + 44 * q, 112 + n * 14); ink(FOE, 0.9 * q, 1.8); } }
    },
    cohort({ s, now }) {
      day(0.25); far(60, 0.4); wall(L, 40, 1240, 92, '#2b3554', 15); box(L, 32, 1240, 9, '#4a5170', STONE, 1, 1.4); for (const x of [-60, 60, 180, 300, 420]) { box(x, 66, 40, 66, '#0c1224', STONE, 1, 1.5); } g.fillStyle = '#1d2643'; g.fillRect(L, 132, R - L, 600); seg(L, 132, R, 132, STONE, 0.8, 1.2); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 90]; ell(L + a * 1240, 146 + b * 130, 13 + c * 10, 4); ink(STONE, 0.16, 0.8); }
      const k = ramp(s, 0.2, 5); for (let r = 0; r < 4; r++) { const N = 14 + r * 5; for (let n = 0; n < N; n++) { const t = (n / N) * TAU + r * 0.2, X = 200 + Math.cos(t) * (62 + r * 34), Y = 204 + Math.sin(t) * (26 + r * 14), q = ramp(k, r * 0.12 + (n % 5) * 0.05, 0.5 + r * 0.12 + (n % 5) * 0.05), x = lerp(X + Math.cos(t) * 330, X, q), y = lerp(150 + Math.max(0, Math.sin(t)) * 170, Y, q); foe(x, y, 3.8, q); if (Y < 206 && n % 2) spear(x + 4, y + 8, 34, 0, q); } } haze(200, 204, 60, 34, 0.9); bound(200, 204, now, 7.4);
    },
    robe({ s, now }) {
      room(now, { FY: 186 }); const k = ramp(s, 0.4, 2.4), u = ramp(s, 1.6, 3.4), w = ramp(s, 3, 5.6); haze(200, 196, 110, 76, 1); gold(200, 196, now, 11); // 朱红色的袍子摊在一边，荆棘编的圈放在另一边，芦苇搁在他跟前；他在中间，什么也没有加上去
      haze(84, 226, 80 * u + 1, 30 * u + 1, 0.8 * u, '200,70,60'); robeFlat(84, 226, 0.96, u); for (const e of [-1, 1]) foe(lerp(84 + e * 14, 84 + e * 72, u) - (1 - k) * 120, 206, 5.6); haze(320, 228, 50, 26, 0.6 * w, '226,196,150'); if (w > 0.01) thorns(320, 228, 30, 1, w); { const t = w * TAU; foe(320 + Math.cos(t) * 52, 216 + Math.sin(t) * 26, 5.6); }
      { const q = ramp(s, 4.4, 5.6); fade(q, () => { seg(154, 236, 246, 230, '206,214,130', 1, 3.6); shape([[246, 227], [260, 222, 274, 229], [260, 237, 246, 233]]); g.closePath(); fill('#8a6a44'); ink('226,196,150', 1, 1.1); }); }
      for (const [a, b] of [[142, 252], [176, 258], [226, 258], [260, 252]]) { const q = ramp(s, 5, 6.2); foe(a, b, 5); say(a, b, Math.atan2(196 - b, 200 - a), now + a, FOE, q, 34, 10, 0.4); }
    },
    reed({ s, now }) {
      room(now, { FY: 186 }); g.fillStyle = 'rgba(5,7,18,0.3)'; g.fillRect(L, -400, R - L, 1100); haze(200, 176, 120, 80, 1); gold(200, 176, now, 11); robeFlat(26, 252, 0.7); thorns(376, 250, 20, 1); // 芦苇横着抽在地上；右边的红光一上一下地假拜
      const h = Math.max(0, Math.sin(s * 2.175)), a = lerp(-0.95, 0.02, h * h); foe(98, 222, 7); at(98, 222, a, () => { seg(8, 0, 142, 0, '206,214,130', 1, 3.8); shape([[142, -3], [158, -8, 172, 0], [158, 8, 142, 3]]); g.closePath(); fill('#8a6a44'); ink('226,196,150', 1, 1.1); }); if (h > 0.85) for (const [e, f] of [[-34, -6], [-18, -11], [0, -13], [18, -11], [34, -6]]) seg(214 + e * 0.8, 232 + f * 0.4, 214 + e * 1.3, 232 + f * 1.3, FOE, 1, 2.1);
      [[292, 214], [318, 232], [346, 212], [300, 250], [340, 248]].forEach(([u, v], n) => foe(u, v + Math.sin(now * 2.2 + n * 0.5) * 9, 5.6));
    },
    out({ s, now }) {
      day(0.4); far(150); ground(156, '#1e2744'); wall(L, 40, 590, 122, '#2b3554', 15); box(L, 32, 598, 9, '#4a5170', STONE, 1, 1.4); box(104, 74, 58, 88, '#0c1224', STONE, 1, 1.8); const t = ramp(s, 1.4, 6.6), P = curve([132, 172], [150, 240], [250, 232], [386, 186]); road(P, 26, 16); haze(70, 230, 60, 24, 0.7, '200,70,60'); robeFlat(70, 230, 0.8); // 袍子丢在地上；他穿回自己的衣服，被带出门
      for (let n = 0; n < 7; n++) { const q = t * 0.8 + 0.12 - n * 0.05; if (q < 0.01) continue; const [x, y] = P(q); if (n === 2) { gold(x, y - 7, now, 7.4, 1, 1); } else { foe(x, y - 5 + (n % 2) * 9, 4.6); spear(x + 5, y + 6, 40, 0); } }
    },
    simon({ s, now }) {
      day(0.5); far(116); ground(122, '#1f2947'); jerusalem(16, 150, 0.44, now, { lit: 0.5 }); house(368, 146, 0.42, now, { stair: 0, lit: 1 }); tufts(150, 110, now, 60); for (const [x, k] of [[300, 0.6], [410, 0.7], [440, 0.8]]) olive(x, 140, k, now); const P = curve([-60, 252], [120, 226], [250, 246], [372, 152]); road(P, 30, 9); const t = ramp(s, 0, 2.8), u = ramp(s, 3.6, 8); // 迎面碰上的那个人；横木换到他肩上
      const [ax, ay] = P(lerp(0.96, 0.52, t)), bx = lerp(120, 158, u), S = [lerp(ax, bx + 30, ramp(s, 2.8, 3.8)), lerp(ay - 8, 218, ramp(s, 2.8, 3.8))]; const X = s < 3.2 ? lerp(40, 118, ramp(s, 0, 2.8)) : bx, cx = lerp(X, S[0], ramp(s, 3.2, 4.2)); at(cx, 214, -0.42, () => { box(-58, -14, 116, 8, '#5a4230', WOOD, 1, 1.4); for (const d of [-11.5, -8.6]) seg(-54, d, 54, d, WOOD, 0.45, 0.7); }); gold(X, 224, now, 7.4); haze(S[0], S[1], 34, 28, 0.9, SIMON); one(S[0], S[1] + 6, SIMON, 7.2, 1); for (const [e, f] of [[-34, 8], [-52, -4], [62, 10], [78, -2]]) { foe(X + e, 226 + f, 4.6); spear(X + e + 4, 238 + f, 40, 0); }
    },
    skull({ s, now }) {
      day(0.4); far(170, 0.6); jerusalem(40, 192, 0.42, now, { lit: 0.4 }); g.fillStyle = '#1c2542'; g.fillRect(L, 196, R - L, 500); shape([[20, 214], [70, 176, 116, 142], [150, 104, 214, 96], [280, 90, 318, 124], [372, 168, 420, 214]]); g.closePath(); fill('#39415e'); ink(STONE, 1, 1.8); // 一座光秃秃的圆石坡，什么也不长
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 12], x = 120 + a * 200, y = 126 + b * 78; path([[x, y], [x + 7 + c * 8, y - 4], [x + 18 + c * 8, y + 2]]); ink(STONE, 0.4, 0.9); }
      const P = curve([-40, 262], [60, 262], [96, 240], [150, 214]); road(P, 24, 14); const t = ramp(s, 0, 6); for (let n = 0; n < 8; n++) { const q = t * 0.92 - n * 0.075 + 0.06; if (q < 0) continue; const [x, y] = P(q); if (n === 2) gold(x, y - 6, now, 7); else if (n === 3) { one(x, y - 6, SIMON, 6, 1); at(x, y - 14, -0.35, () => box(-30, -3, 60, 6, '#5a4230', WOOD, 1, 1.2)); } else foe(x, y - 5 + (n % 2) * 9, 4.4); }
    },
    gall({ s, now }) {
      day(0.3); far(150, 0.5); mount(); const t = ramp(s, 0.6, 2.8), n0 = Math.sin(ramp(s, 2.8, 4) * Math.PI), u = ramp(s, 4, 5.8), x = lerp(300, 178, t) + u * 44, y = lerp(210, 204, t) + u * 16; gold(134 + n0 * 10 - u * 14, 180 + n0 * 2, now, 9); haze(x, y - 14, 50, 40, 0.8, '150,170,70'); foe(x + 46, y - 4, 6.6); at(x, y, u * 0.32, () => { g.scale(1.6, 1.6); cup(0, 0, 1); ell(0, -20.6, 9, 2); fill('#8a9a3a'); }); for (let n = 0; n < 5; n++) { const q = (now * 0.5 + n / 5) % 1; if (s < 2.6) { ell(x + 4, y - 74 + q * 38, 2, 3.4); fill(`rgba(176,200,80,${1 - q * 0.3})`); } } // 酒里滴了发绿的苦汁；他沾了一下，就往后退，再不肯喝
      jar(330, 250, 26, 1); ell(330, 224, 4, 1.8); fill('#8a9a3a'); if (n0 > 0.1) ring(166, 176, 7 + n0 * 7, '176,200,80', n0, 1.6); if (u > 0) for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(134, 184, 24 + n * 7, 30 + n * 7, 0, -0.9, 0.9); ink(GOLD, u * (0.95 - n * 0.35), 2); }
    },
    cross({ s, now, p, B }) {
      cam(p, () => {
        const one3 = B.at.startsWith('他们把他钉在'), up = one3 ? ramp(s, 1, 4.4) : 1; day(0.55); far(188, 0.6); if (!p.pass || p.pass < 0.5) sun(lerp(20, 72, one3 ? ramp(s, 0, 6.6) : 1), lerp(120, 74, one3 ? ramp(s, 0, 6.6) : 1), 12, now, 1 - p.pass); jerusalem(356, 206, 0.36, now, { lit: 0.3 }); mount();
        const two = p.two; for (const e of [-1, 1]) if (two > 0.01) { cross(200 + e * 88, hillY(200 + e * 88) + 4, 92, { rot: e * (1 - two) * 1.4 }); light(200 + e * 88, hillY(200 + e * 88) + 4 - 71, 5, BARA, ramp(two, 0.8, 1)); }
        cross(200, 188, 122, { rot: (1 - up) * -1.35, sign: B.at.startsWith('他们把他钉在') ? 0 : 1 }); if (up > 0.97) { haze(200, 94, 64, 50, 0.9); light(200, 94, 6.6, GOLD, 1); } else gold(150, 206, now, 6.6);
        for (const [x, y] of [[158, 214], [244, 212], [262, 226]]) { foe(x, y, 4.4); spear(x + 5, y + 10, 36, 0); }
        if (p.both > 0.01) for (const e of [-1, 1]) { const u = 200 + e * 88, v = hillY(u) - 67; ring(u, v, 9, FOE, p.both, 1.6); say(u, v, Math.atan2(94 - v, -e * 88), now + e, FOE, p.both, 56, 10, 0.45); } // 左右两边也朝着他骂
        if (p.pass > 0.01) for (let n = 0; n < 9; n++) { const x = 66 + n * 34 + Math.sin(now * 3 + n * 1.7) * 6 * p.pass, y = 252 + (n % 2) * 9; folk(lerp(x - 260, x, p.pass), y, 4.8); if (n % 2 === 0) say(x, y, Math.atan2(94 - y, 200 - x), now * 1.2 + n, FOE, p.pass, 70, 12, 0.4); } // 摇着头走过去
      });
    },
    lots({ s, now }) {
      g.fillStyle = '#232a42'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 40]; path([[L + a * 1240, b * 300], [L + a * 1240 + 9 + c * 9, b * 300 - 5], [L + a * 1240 + 24, b * 300 + 2]]); ink(STONE, 0.2, 0.9); } const W = box, k = ramp(s, 0.4, 2.6), G = [['#7a5a44', '236,196,150'], ['#8a7a5a', '240,224,180'], ['#4a5a6a', '190,212,236'], ['#6a4048', '236,176,176']], X = [[88, 96], [312, 96], [88, 214], [312, 214]]; // 四堆衣物；中间几颗石子决定谁拿哪一件；分完了他们就坐着看守
      X.forEach(([x, y], n) => { const u = lerp(200, x, k), v = lerp(154, y, k), [c, e] = G[n], win = ramp(s, 4.6 + n * 0.4, 5.4 + n * 0.4); haze(u, v, 60, 40, 0.3 + win * 0.6, e); at(u, v, 0, () => { if (n === 0) { quad([[-34, -9], [34, -9], [42, 11], [-42, 11]], c, e, 1, 1.5); for (const q of [-20, 0, 20]) seg(q, -8, q * 1.2, 10, e, 0.5, 1.1); seg(-40, 7, 40, 7, e, 0.7, 1.2); } else if (n === 1) { for (let m = 0; m < 3; m++) W(-34 + m * 2, 6 - m * 9, 68 - m * 4, 10, c, e, 1, 1.3); } else if (n === 2) { quad([[-30, -12], [30, -12], [36, 12], [-36, 12]], c, e, 1, 1.5); for (const q of [-7, -2, 6]) seg(-31, q, 33, q, e, 0.6, 1.5); seg(0, -12, 1, 12, '30,40,54', 0.8, 1.3); } else { shape([[-40, 4], [-20, -12, 0, 2], [20, 14, 40, -2]]); ink('110,60,70', 1, 9); shape([[-40, 4], [-20, -12, 0, 2], [20, 14, 40, -2]]); ink(e, 1, 1.4); } }); foe(u + (x < 200 ? -52 : 52), v, 6.4 + win); });
      for (let n = 0; n < 4; n++) { const q = ramp(s, 2.6 + n * 0.15, 4.2 + n * 0.15), t = n * 1.7 + 0.5; ell(200 + Math.cos(t) * 26 * q, 154 + Math.sin(t) * 16 * q - Math.sin(q * Math.PI) * 34, 6.4, 4.8, t); fill(['#d8d0ba', '#8a94b4', '#b8845a', '#5a6484'][n]); ink('255,250,236', 1, 1.3); }
    },
    sign({ s, now }) {
      day(0.35); const y = 66; box(178, 40, 44, 400, '#4c382a', WOOD, 1, 2); for (const e of [186, 200, 213]) seg(e, 160, e, 400, WOOD, 0.4, 1); box(L + 340, 218, 560, 40, '#5a4230', WOOD, 1, 2); for (const e of [228, 240, 250]) seg(-70, e, 470, e, WOOD, 0.4, 1); haze(200, 236, 90, 50, 0.9); light(200, 238, 12, GOLD, 1); box(94, y, 212, 92, '#c0ab7c', '255,240,204', 1, 2.4); for (const [a, b] of [[104, y + 10], [296, y + 10], [104, y + 82], [296, y + 82]]) { ell(a, b, 3, 3); fill('#4a3826'); } for (let n = 0; n < 4; n++) seg(98, y + 14 + n * 21, 302, y + 16 + n * 21, '150,124,80', 0.5, 0.9); // 牌子：只有一行行笔画，不写成哪一种字
      const N = 30; for (let i = 0; i < N; i++) { const q = cl(ramp(s, 0.4, 5) * N - i); if (q <= 0) break; const r = Math.floor(i / 10), c = i % 10; if ((i * 7) % 11 === 3) continue; const [a, b, d, e] = RND[i + 80], u = 116 + c * 17.4, v = y + 16 + r * 25, P = [[u + a * 4, v + b * 4], [u + 8 + d * 3, v + 2 + e * 6], [u + 2 + b * 7, v + 9 + a * 3], [u + 4 + e * 7, v + 15 - d * 4]]; fade(q, () => { path(P); ink('62,40,24', 1, 2.4); if (d > 0.5) seg(u + 1, v + 12, u + 10, v + 5 + a * 4, '62,40,24', 1, 2.2); }); }
    },
    others({ s, now }) {
      day(0.35); far(186, 0.5); g.save(); g.translate(-96, 0); mount(); cross(200, 188, 116, { sign: 1 }); haze(200, 98, 50, 40, 0.8); light(200, 98, 6.4, GOLD, 0.95); g.restore(); const k = ramp(s, 1.4, 5.4); // 他救过的人：睡席卷起来的、手杖丢下的、孩子、一屋子的人；他自己还在上面
      fade(k, () => { haze(282, 90, 150, 90, 0.7); [[196, 100, 0], [252, 62, 1], [306, 74, 2], [350, 116, 3]].forEach(([x, y, n]) => { light(x, y, 8, LAMP, 1); if (n === 0) mat(x, y + 26, 20, 1); if (n === 1) { seg(x - 18, y + 34, x + 24, y + 24, WOOD, 1, 4); g.beginPath(); g.arc(x + 24, y + 19, 6, -1.4, 1.4); ink(WOOD, 1, 4); } if (n === 2) { light(x + 17, y + 10, 5, WOMAN, 1); } if (n === 3) { flat(x, y + 26, 16); } gaze(112, 98, x - 8, y + 2, GOLD, 1, 0.1, 0.92, 9); }); });
      [[214, 222], [244, 212], [276, 220], [306, 210], [338, 220], [260, 240], [322, 242]].forEach(([x, y], n) => { priest(x, y, 5.6); if (n % 2 === 0) say(x, y, Math.atan2(98 - y, 104 - x), now + n * 0.6, PHAR, 1, 74, 12, 0.35); else say(x, y, 0.2, now + n, PHAR, 0.8, 22, 9, 0.5); });
    },
    dark({ s, now }) {
      const k = ramp(s, 1, 6.6); day(0.75 * (1 - k)); if (k > 0) { g.fillStyle = `rgba(4,5,12,${k})`; g.fillRect(L, -400, R - L, 1100); } sun(200, 52, 17, now, 1 - k); if (k > 0.2) { ell(200, 52, 17, 17); fill(`rgba(8,8,16,${k})`); ink('150,96,80', k * 0.9, 1.6); } // 正午，太阳在正头顶上，光没了；黑从两边盖过来
      for (const e of [-1, 1]) { const P = [], x0 = lerp(e < 0 ? L - 60 : R + 60, 200, k); for (let y = -120; y <= 320; y += 10) P.push([x0 + Math.sin(y * 0.05 + now * 0.6) * 12 - e * -20 * (1 - k), y]); path(P); g.lineTo(e < 0 ? L - 300 : R + 300, 320); g.lineTo(e < 0 ? L - 300 : R + 300, -120); g.closePath(); fill('rgba(3,4,10,0.62)'); } hills(168, L, R, 0.6); g.fillStyle = k > 0.5 ? '#0a0e1c' : '#18203c'; g.fillRect(L, 167, R - L, 500); for (const [x, y, z] of [[40, 200, 0.6], [106, 196, 0.5], [300, 198, 0.56], [366, 204, 0.64], [-60, 204, 0.6], [470, 202, 0.6], [560, 204, 0.6], [-160, 204, 0.6]]) { house(x, y, z, now, { stair: 0, lit: 0.1 + k * 0.5 }); folk(x + 34 * z, y + 8, 3.4, 0.5 + 0.5 * k); } for (const [e, h] of [[-26, 40], [0, 54], [26, 40]]) cross(200 + e, 226, h, { dark: 1 }); light(200, 226 - 41.6, 3.6, GOLD, 1); haze(200, 184, 24 + k * 14, 20 + k * 10, 0.9);
    },
    cry({ s, now }) {
      g.fillStyle = '#04050b'; g.fillRect(L, -400, R - L, 1100); mount('#0b0f1e', '110,120,150'); const y = 164, k = ramp(s, 0.8, 3); cross(200, 224, 78, { dark: 1 }); haze(200, y, 70, 54, 0.8 + 0.3 * Math.sin(now * 1.4)); light(200, y, 7, GOLD, 1); for (let n = 0; n < 22; n++) { const q = (now * 0.12 + n * 0.618) % 1, [a, b] = RND[n + 9]; light(200 + (a - 0.5) * (16 + q * 74) + Math.sin(q * 5 + b * 6) * 5, y - 18 - q * 190, 2.8 - q * 1.4, q < 0.5 ? GOLD : HOLY, k * 0.95 * Math.sin(Math.PI * (0.1 + 0.9 * q))); } // 喊声一直往上去，上面什么也没有回
      for (const [x, v] of [[76, 256], [98, 262], [310, 258], [332, 252]]) folk(x, v, 3.6, 0.45);
    },
    elijah({ s, now }) {
      g.fillStyle = '#05060d'; g.fillRect(L, -400, R - L, 1100); mount('#0c1020', '110,120,150'); cross(110, 214, 104, { dark: 1 }); haze(110, 134, 50, 40, 0.8); light(110, 134, 6, GOLD, 1); const k = ramp(s, 1.6, 5.6); // 他们以为他在叫先知以利亚：想的是旋风和火车火马，可是天上只有想出来的影子
      g.setLineDash([5, 4]); fade(k * 0.85, () => { const P = []; for (let q = 0; q <= 1; q += 0.02) { const t = q * TAU * 3.4 + now * 0.5; P.push([286 + Math.cos(t) * (10 + q * 46), 150 - q * 118 + Math.sin(t) * (3 + q * 10)]); } line(P, '236,140,90', 0.9, 1.8); ring(282, 62, 15, '255,190,120', 1, 1.8); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + now * 0.4; seg(282, 62, 282 + Math.cos(t) * 15, 62 + Math.sin(t) * 15, '255,190,120', 0.8, 1.2); } path([[262, 60], [258, 36], [300, 36], [306, 60]]); ink('255,190,120', 1, 1.8); }); g.setLineDash([]); [[238, 236], [264, 226], [292, 238], [320, 228], [348, 242]].forEach(([x, y], n) => { folk(x, y, 5.6); if (n % 2 === 0) gaze(x, y, 282, 84, LAMP, k, 0.12, 0.8, 7); say(x, y, n % 2 ? Math.PI : 0, now + n, LAMP, 0.9, 20, 8, 0.5); });
    },
    sponge({ s, now }) {
      g.fillStyle = '#060811'; g.fillRect(L, -400, R - L, 1100); mount('#0e1324', '120,130,160'); cross(236, 216, 160, { dark: 1 }); haze(236, 93, 70, 56, 0.9); light(236, 93, 8, GOLD, 1); const d = ramp(s, 0.4, 1.8), u = ramp(s, 2.2, 5); shape([[30, 232], [34, 256, 64, 257], [94, 256, 98, 232]]); g.closePath(); fill('#5a4030'); ink('236,196,140', 1, 1.5); ell(64, 232, 34, 8); fill('#6a2a3a'); ink('236,170,150', 1, 1.4); const a = lerp(0.9, -0.93, u), bx = lerp(134, 126, u), by = 226, len = 136; // 蘸满酸酒，绑在芦苇上，举上去
      if (s < 2.2) { at(lerp(108, 74, Math.sin(d * Math.PI)), lerp(214, 230, Math.sin(d * Math.PI)), 0, () => { shape([[-13, 0], [-12, -12, 0, -12], [13, -11, 13, 1], [10, 12, -2, 11], [-14, 11, -13, 0]]); g.closePath(); fill('#b8905a'); ink('250,222,160', 1, 1.6); }); folk(134, 224, 6.4); } else { at(bx, by, a, () => { seg(0, 0, len, 0, '206,214,130', 1, 3.6); at(len + 8, 0, 0, () => { shape([[-12, 0], [-11, -12, 0, -12], [13, -11, 13, 1], [10, 12, -2, 11], [-13, 11, -12, 0]]); g.closePath(); fill('#a8604a'); ink('250,206,160', 1, 1.6); for (const [e, f] of [[-4, -4], [4, -3], [0, 4], [7, 4]]) { ell(e, f, 1.8, 1.4); fill('#5a2a2a'); } }); }); folk(bx, by, 6.4); const X = bx + Math.cos(a) * (len + 8), Y = by + Math.sin(a) * (len + 8); for (let n = 0; n < 3; n++) { const q = (now * 0.6 + n / 3) % 1; ell(X, Y + 13 + q * 60, 1.6, 2.8); fill(`rgba(214,120,110,${1 - q})`); } } for (const [x, y] of [[316, 246], [342, 238], [368, 250]]) { folk(x, y, 4.8, 0.8); }
    },
    end({ s, now }) {
      g.fillStyle = '#04050b'; g.fillRect(L, -400, R - L, 1100); mount('#0b0f1e', '110,120,150'); const k = ramp(s, 1.8, 6), y = 118; for (const e of [-1, 1]) cross(200 + e * 92, hillY(200 + e * 92) + 4, 72, { dark: 1 }); cross(200, 188, 91, { dark: 1 }); if (s < 3.4) for (let n = 0; n < 3; n++) { const q = cl((s - 0.3 - n * 0.35) / 2.2); if (q > 0 && q < 1) ring(200, y, 14 + q * 230, GOLD, 0.95 * (1 - q), 3); } haze(200, y, 80 * (1 - k) + 1, 60 * (1 - k) + 1, 1 - k); light(200, y, lerp(8.4, 3, k), GOLD, 1 - k); ring(200, y, 9, GOLD, k * 0.85, 1.6); // 光没了，只剩一圈
      for (const [x, v] of [[92, 250], [116, 258], [300, 254], [324, 248]]) foe(x, v, 3.8, 0.5);
    },
    veil({ s, now }) {
      g.fillStyle = '#0a0f1f'; g.fillRect(L, -400, R - L, 1100); for (const x of [-100, 56, 324, 480]) { box(x, -80, 22, 316, '#46506e', STONE, 1, 1.5); box(x - 6, 228, 34, 9, '#59607c', STONE, 1, 1.2); } box(L, -2, 1240, 14, '#8a6c38', GOLD, 1, 1.6); ground(236, '#1a2140'); const c = ramp(s, 1, 4.6) * 224, o = ramp(s, 3.4, 7.2); if (c > 2) { haze(200, 90, 80 * o + 20, 120, 0.5 + o, HOLY); const q = g.createLinearGradient(0, 12, 0, 236); q.addColorStop(0, 'rgba(255,244,214,0.95)'); q.addColorStop(1, 'rgba(250,206,130,0.85)'); g.fillStyle = q; g.fillRect(140, 12, 120, Math.min(224, c)); } // 一直从上裂到下
      const w = (y, n) => (y > c ? 0 : (7 + 34 * o) * (1 - Math.min(1, y / Math.max(1, c)) * (1 - o * 0.8)) + (n % 2 ? 3.4 : 0)); for (const e of [-1, 1]) { const E = []; for (let n = 0; n <= 16; n++) E.push([200 + e * w(n * 14, n), 12 + n * 14]); path([[200 + e * 122, 12], [200 + e * 122, 236], ...E.slice().reverse()]); g.closePath(); fill('#46306e'); ink('206,180,244', 1, 1.6); for (let n = 1; n < 6; n++) { const P = [], m = n / 6; for (let i = 0; i <= 16; i++) P.push([lerp(E[i][0], 200 + e * 122, m) + Math.sin(i * 0.7 + n + now * 0.8) * 1.4, 12 + i * 14]); line(P, n % 2 ? '120,160,230' : '214,90,96', 0.75, 2); } for (const y of [60, 130, 200]) seg(E[Math.round((y - 12) / 14)][0] + e * 4, y, 200 + e * 120, y, GOLD, 0.7, 1.6); if (c > 2) line(E.filter((q) => q[1] - 12 <= c), HOLY, 1, 2.2); } for (let n = 0; n < 10; n++) { ell(88 + n * 25, 11, 4.4, 4.4); ink(GOLD, 1, 1.6); }
    },
    quake({ s, now }) {
      const k = ramp(s, 0.6, 4.4), j = Math.sin(now * 31) * 3 * (1 - ramp(s, 4.6, 6.6)); sky(0.35); g.fillStyle = 'rgba(4,5,12,0.5)'; g.fillRect(L, -400, R - L, 1100); g.save(); g.translate(j, j * 0.5); hills(120, L, R, 0.8); g.fillStyle = '#1a2140'; g.fillRect(L, 119, R - L, 600); cross(40, 124, 34, { dark: 1 }); for (let r = 0; r < 6; r++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, 142 + r * 24 + Math.sin(x * 0.05 - s * 3 + r) * 5 * (1 - ramp(s, 4.6, 7) * 0.6)]); line(P, STONE, 0.4, 1.3); } // 地像水一样起伏；一整块磐石从中间裂成两半，缝一直裂到脚边
      const o = k * 20; haze(214, 160, 60 * k + 1, 70 * k + 1, 0.7 * k, '244,190,130'); at(-o * 0.7, 0, 0, () => { path([[96, 208], [104, 150], [138, 108], [180, 90], [208, 94], [198, 126], [214, 150], [200, 178], [212, 208]]); g.closePath(); fill('#454d6c'); ink(STONE, 1, 1.9); for (const [a, b] of [[126, 150], [150, 122], [160, 170], [128, 186]]) { path([[a, b], [a + 14, b - 7], [a + 30, b + 2]]); ink(STONE, 0.5, 1); } }); at(o * 0.9, 0, 0, () => { path([[208, 94], [246, 86], [288, 112], [316, 156], [322, 208], [212, 208], [200, 178], [214, 150], [198, 126]]); g.closePath(); fill('#50587a'); ink(STONE, 1, 1.9); for (const [a, b] of [[236, 120], [262, 146], [244, 178], [284, 182]]) { path([[a, b], [a + 14, b - 7], [a + 30, b + 2]]); ink(STONE, 0.5, 1); } });
      { const P = [[213, 206], [196, 224], [216, 240], [200, 262], [212, 300]], q = ramp(s, 1.6, 4.6); for (let n = 0; n < 4; n++) { const u = cl(q * 4 - n); if (u > 0) { const [a, b] = P[n], [c, d] = P[n + 1]; seg(a, b, lerp(a, c, u), lerp(b, d, u), '4,6,14', 1, 9 - n); seg(a + 5, b, lerp(a, c, u) + 5, lerp(b, d, u), STONE, 0.9, 1.4); } } } for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 77], q = ramp(s, 1 + a, 3 + a); if (q > 0) stone(lerp(210, 40 + a * 330, q), lerp(160, 226 + b * 36, q * q), 0.5 + b * 0.5, n); } g.restore();
    },
    tombs({ s, now }) {
      sky(0.6); dawn(0.12 + 0.4 * ramp(s, 4, 8)); hills(92, L, R, 0.8); ground(98, '#17203c'); jerusalem(324, 126, 0.36, now, { lit: ramp(s, 5, 8) }); const T = [[-170, 216, 0.72], [66, 172, 0.56], [214, 206, 0.6], [66, 254, 0.8], [366, 250, 0.7], [580, 210, 0.72]]; // 一座座墓的石头自己移开，里面透出光；远处的城也跟着亮了
      T.forEach(([x, y, k], n) => { const q = ramp(s, 0.5 + n * 0.35, 2.6 + n * 0.35); tomb(x, y, k, { shut: 1 - q, glow: q }); });
    },
    centurion({ s, now }) {
      g.fillStyle = '#070912'; g.fillRect(L, -400, R - L, 1100); dawn(0.18 * ramp(s, 3, 8)); mount('#111728', '130,140,170'); cross(286, 206, 150, { dark: 1, sign: 0.5 }); ring(286, 90, 10, GOLD, 0.95, 1.8); const k = ramp(s, 2.2, 5.6), x = 124, y = 206; at(x + 30, y + 24, -1.5 * ramp(s, 1.2, 2.6) * -1, () => spear(0, 0, 84, 0, 1)); haze(x, y, 60 * k + 20, 46 * k + 16, 0.9, k > 0.4 ? GOLD : FOE); light(x, y, 9.4, FOE, 1); ring(x, y, 16, GOLD, k, 2.2); gaze(x + 8, y - 8, 276, 96, GOLD, ramp(s, 0.6, 2.6), 0.08, 0.95, 12); say(x, y, Math.atan2(90 - y, 286 - x), now, GOLD, k, 96, 16, 0.4); for (const [a, b] of [[42, 236], [64, 248], [90, 240]]) { foe(a, b, 4.4, 0.7); ring(a, b, 9, GOLD, k, 1.4); spear(a + 5, b + 10, 36, 0, 0.8); } // 面对面站着的那个军官：红的光，外面亮起一圈金
    },
    women({ s, now }) {
      day(0.1); dawn(0.25); far(150, 0.6); ground(156, '#131a32'); { shape([[262, 164], [300, 128, 330, 128], [366, 132, 402, 164]]); g.closePath(); fill('#1c2440'); ink(STONE, 0.8, 1.3); } for (const [e, h] of [[-22, 34], [0, 44], [22, 34]]) cross(330 + e, 132 + Math.abs(e) * 0.24, h, { dark: 1 }); ring(330, 98, 4.4, GOLD, 0.95, 1.3); shape([[L, 228], [0, 190, 90, 204], [170, 212, 240, 250], [260, 262, 280, 320], [L, 320]]); g.closePath(); fill('#222c4c'); ink(STONE, 0.9, 1.6); tufts(236, 26, now, 60); // 远远地：木架很小，她们在近处的坡上
      const k = ramp(s, 1, 5); [[64, 202, 7], [98, 210, 7], [132, 214, 7], [38, 224, 5], [76, 234, 5], [112, 236, 5]].forEach(([x, y, r], n) => { haze(x, y, 24, 18, 0.7, WOMAN); wom(x, y, r); if (n < 3) gaze(x + 6, y - 6, 322, 104, WOMAN, k, 0.05, 0.95, 16); });
    },
    joseph({ s, now }) {
      day(0.12); dawn(0.35); far(150, 0.5); wall(156, 34, 700, 130, '#2b3554', 15); box(148, 26, 720, 9, '#4a5170', STONE, 1, 1.4); { box(250, 70, 70, 94, '#0a0f1f'); const q = g.createLinearGradient(0, 70, 0, 164); q.addColorStop(0, 'rgba(120,84,64,0.6)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(250, 70, 70, 94, q, STONE, 1, 2); } for (let n = 0; n < 5; n++) box(236 - n * 9, 164 + n * 8, 98 + n * 18, 8.4, '#3c4664', STONE, 1, 1.1); ground(204, '#1a2140'); for (const x of [222, 348]) { foe(x, 154, 6); spear(x + (x < 280 ? -9 : 9), 166, 80, 0); } pilate(286, 138, now, 5.6); cross(34, 176, 30, { dark: 1 }); far(180, 0.3);
      const F = [[0, 36, 246], [2, 130, 240], [3.4, 146, 238], [6.4, 268, 186]]; let x = 36, y = 246; for (let n = 0; n < 3; n++) if (s >= F[n][0]) { const q = ramp(s, F[n][0], F[n + 1][0]); x = lerp(F[n][1], F[n + 1][1], q); y = lerp(F[n][2], F[n + 1][2], q); } const k = ramp(s, 2.4, 4); haze(x, y, 30 + 26 * k, 24 + 20 * k, 1, JOSEPH); one(x, y, JOSEPH, 6 + k * 1.8, 1); ring(x, y, 13, JOSEPH, 0.8, 1.4); for (let q = 40, n = 0; q < x - 12; q += 12, n++) { ell(q, lerp(258, 200, cl((q - 146) / 122)) + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${JOSEPH},0.6)`); } // 走上台阶去求
    },
    granted({ s, now }) {
      room(now, { FY: 178, door: 44, open: 0.55 }); lamp(200, 104, now, 1, 1.1); seg(184, 110, 218, 110, WOOD, 1, 3); dais(330, 166, 1); pilate(286, 148, now, 7.6); const k = ramp(s, 0.8, 2.4), t = ramp(s, 3, 6.6); say(286, 148, Math.PI * 0.86, now, KING, k * (1 - t * 0.7), 110, 14, 0.35); const x = lerp(196, 62, t), y = lerp(222, 206, t); haze(x, y, 40, 30, 1, JOSEPH); one(x, y, JOSEPH, 7.4, 1); ring(x, y, 13.6, JOSEPH, 0.8, 1.4); prints((q) => [lerp(196, x + 10, q), lerp(236, y + 14, q)], t, JOSEPH, 1, 0.1); // 一句吩咐，挡在门口的矛就竖起来让路
      at(92, 208, lerp(-1.05, 0, k), () => spear(0, 0, 96, 0)); foe(106, 196, 6); for (const [u, v] of [[252, 236], [276, 246]]) foe(u, v, 4.8);
    },
    linen({ s, now }) {
      sky(0.6); dawn(0.35 * (1 - 0.5 * ramp(s, 3, 7))); far(166, 0.5); ground(174, '#161d36'); quad([[80, 196], [320, 196], [336, 216], [64, 216]], '#4a5070', STONE, 1, 1.5); box(68, 216, 264, 30, '#39425f', STONE, 1, 1.5); for (let n = 0; n < 14; n++) seg(80 + n * 18, 222 + (n % 3) * 4, 90 + n * 18, 238, STONE, 0.22, 0.9); // 一幅细麻布，一截一截摊平在石台上；他的光暗下去，只剩一圈
      const k = ramp(s, 0.6, 5), x = lerp(98, 302, k), r = lerp(12, 3.6, k), D = '136,124,104', d = ramp(s, 2.4, 6.4); haze(200, 206, 130 * k + 1, 24, 0.6 * k, LINEN); if (k > 0.01) { quad([[92, 199], [x, 199], [x + 5, 213], [84, 213]], '#d6cfbb', '255,250,238', 1, 1.4); for (let e = 116; e < x - 4; e += 26) seg(e, 200, e - 3 + (e - 200) * 0.05, 212, D, 0.6, 1); } if (k < 0.99) { quad([[x - r * 0.4, 199 - r], [x + r * 0.9, 199 - r], [x + r * 1.4, 213], [x - r * 0.2, 213]], '#c9c1ac', '255,250,238', 1, 1.3);  }
      haze(200, 120, 90 * (1 - d) + 1, 66 * (1 - d) + 1, 1 - d); light(200, 120, 9, GOLD, 1 - d); ring(200, 120, 13, GOLD, 0.35 + 0.5 * d, 1.8); const jx = lerp(54, 344, k); haze(jx, 252, 34, 26, 0.9, JOSEPH); one(jx, 252, JOSEPH, 7.6, 1); ring(jx, 252, 14, JOSEPH, 0.8, 1.4);
    },
    tomb({ s, now, p, B }) {
      cam(p, () => { const w = p.watch; day(0.1 * (1 - w)); if (w < 1) dawn(0.4 * (1 - w)); if (w > 0.01) fade(w, () => { sky(1); moon(330, 30, 12); }); far(196, 0.5); ground(214, '#161d36'); tomb(222, 214, 1.45, { shut: B.at.startsWith('他把耶稣安放') ? ramp(s, 2.6, 6.8) : 1, inside: () => { if (B.at.startsWith('他把耶稣安放')) { cloths(0, -7, 0.22); lampGlow(); } } }); if (w < 0.9) fade(1 - w, () => { const q = ramp(s, 2.6, 6.8), x = lerp(76, 160, q); haze(x, 236, 34, 24, 0.9, JOSEPH); one(x, 234, JOSEPH, 7.4, 1); ring(x, 234, 13.6, JOSEPH, 0.8, 1.4); }); if (w > 0.01) { const k = ramp(s, 1, 4.6); for (const [x, y] of [[74, 238], [104, 248]]) { haze(x, y, 34, 26, w, WOMAN); wom(x, y, 7.4, w); gaze(x + 6, y - 4, 216, 184, WOMAN, w * k, 0.08, 0.9, 9); } } });
      function lampGlow() { haze(0, -14, 26, 20, 0.7, LINEN); }
    },
    claim({ s, now, p }) {
      room(now, { FY: 178 }); dais(330, 166, 1); pilate(286, 148, now, 7.6); [[60, 214], [90, 226], [122, 214], [74, 242], [108, 250], [146, 236]].forEach(([x, y], n) => { priest(x, y, 6); if (n % 2 === 0) say(x, y, -0.35, now + n, PHAR, 1 - p.go, 90, 12, 0.35); }); // 他们记得的那句话：太阳出来三趟，墓就空了
      const o = 1 - p.go; if (o > 0.01) fade(o, () => { for (let n = 0; n < 3; n++) sun(96 + n * 44, 66, 6.6, now, ramp(s, 1 + n * 1.1, 2 + n * 1.1)); tomb(140, 156, 0.62, { shut: 1 - ramp(s, 4, 5.8), glow: ramp(s, 4.4, 6) }); });
      if (p.go > 0.01) { const t = ramp(s, 1, 6); say(286, 148, Math.PI * 0.8, now, KING, 1 - t * 0.6, 60, 14, 0.4); for (let n = 0; n < 8; n++) { const x = lerp(400 + n * 24, 176 + n * 24, t), y = 214 + (n % 2) * 14; foe(x, y, 5.6, p.go); spear(x + 7, y + 14, 58, 0, p.go); } }
    },
    steal({ s, now }) {
      sky(1); moon(60, 40, 12); far(196, 0.5); ground(214, '#161d36'); const k = ramp(s, 1, 4), f = ramp(s, 3.6, 6.6); fade(0.75, () => tomb(236, 214, 1.4, { shut: 1 - k })); // 这只是他们担心的事，所以人用虚线：几个人夜里摸来，把石头推开，再到处去说
      g.setLineDash([4, 3]); for (let n = 0; n < 4; n++) { const x = lerp(-30, 142 + (n % 2) * 20 - Math.floor(n / 2) * 30, ramp(s, 0, 2.4)) - f * 40, y = 232 + (n % 2) * 14; ring(x, y, 7.4, LAMP, 0.95, 1.7); haze(x, y, 20, 16, 0.5, LAMP); if (f > 0) for (let m = 0; m < 2; m++) { const q = (now * 0.3 + m / 2 + n * 0.2) % 1; g.beginPath(); g.arc(x, y, 12 + q * 70, Math.PI * 0.8, Math.PI * 1.2); ink(LAMP, f * 0.9 * (1 - q), 1.7); } } g.setLineDash([]);
    },
    seal({ s, now }) {
      sky(1); moon(338, 28, 11); far(200, 0.5); ground(214, '#161d36'); tomb(200, 214, 1.6, { shut: 1 }); const a = ramp(s, 0.4, 2.6), b = ramp(s, 2.6, 4), c = ramp(s, 3.6, 6.4); for (const [x0, y0, x1, y1] of [[138, 156, 270, 150], [150, 186, 264, 192]]) { const P = []; for (let q = 0; q <= a; q += 0.04) P.push([lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q * Math.PI) * 7]); if (P.length > 1) { line(P, '110,80,50', 1, 6); line(P, '226,196,146', 1, 3); } } // 两根绳子松松地横过石头，绳头用泥封住，盖上印；兵一左一右排开
      [[138, 156], [270, 150], [264, 192]].forEach(([x, y], n) => { const q = cl(b * 2.4 - n * 0.6); if (q <= 0) return; shape([[x - 13 * q, y + 2], [x - 13 * q, y - 10 * q, x - 2, y - 11 * q], [x + 12 * q, y - 12 * q, x + 14 * q, y - 1], [x + 12 * q, y + 10 * q, x + 2, y + 11 * q], [x - 10 * q, y + 13 * q, x - 13 * q, y + 2]]); g.closePath(); fill('#a8623e'); ink('255,206,160', 1, 1.7); quad([[x - 7 * q, y - 6 * q], [x + 7 * q, y - 6 * q], [x + 7 * q, y + 6 * q], [x - 7 * q, y + 6 * q]], '#8a4a2e', '90,44,26', 1, 1.3); for (const e of [-3, 0, 3]) seg(x - 4 * q, y + e, x + 4 * q, y + e, '255,206,160', 0.8, 1); }); for (let n = 0; n < 8; n++) { const e = n < 4 ? -1 : 1, m = n % 4, X = 200 + e * (92 + m * 30), x = lerp(X + e * 260, X, c), y = 236 + (m % 2) * 12; foe(x, y, 6); spear(x + e * 8, y + 14, 64, 0); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
