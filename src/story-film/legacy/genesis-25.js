// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 25 章故事版的画面：基土拉的儿子往东去、亚伯拉罕安葬在麦比拉洞、以实玛利的十二个儿子、双胞胎在腹中相争、以扫和雅各、一碗红豆汤。
// 光的说法照第 17、24 章：亚伯拉罕 金带两道光圈，死了只剩一圈；以撒 蓝白带两道光圈，利百加 淡粉，以实玛利 橙；基土拉和她的儿子 浅绿（KETURAH）。
// 以扫 红（ESAU），雅各 金带一道光圈（JACOB，亚伯拉罕这时已经去世，不会混）。腹中相争只画两点光在一团光里推挤，不画身体。
// 长子的名分 = 一根牧人的杖，从红光手里换到金光手里。第 26 章也从这里拿以扫的颜色。
import { GOLD, L, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { LEAF, RED, WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { HAGAR, ISAAC } from './genesis-17.js';
import { REBEKAH, STONE, haran } from './genesis-24.js';

export const ESAU = '240,96,78', JACOB = GOLD, KETURAH = '190,226,176';
const RND = (() => { const q = seeded(2525); return Array.from({ length: 500 }, q); })();

export const BEATS = [
  { at: '她给他生了六个儿子', set: 'six', dur: 7, p: { on: 1 } },
  { at: '打发他们往东去', set: 'east', dur: 8, p: { on: 1 } },
  { at: '一百七十五岁', set: 'age', dur: 8, p: { on: 1 } },
  { at: '葬在麦比拉洞里', set: 'cave', dur: 8, p: { on: 1 } },
  { at: '上帝赐福给以撒', set: 'lahai', dur: 7.5, p: { on: 1 } },
  { at: '以实玛利有十二个儿子', set: 'names', dur: 8, p: { on: 1 } },
  { at: '从哈腓拉到书珥', set: 'spread', dur: 8, p: { on: 1 } },
  { at: '以撒为她恳求', set: 'plead', dur: 8, p: { on: 1 } },
  { at: '互相冲撞', set: 'jostle', dur: 8, p: { on: 1 } },
  { at: '两个民族要从你腹中', set: 'nations', dur: 7.5, p: { on: 1 } },
  { at: '大的要服事小的', set: 'serve', dur: 7.5, p: { on: 1 } },
  { at: '像一件毛皮衣', set: 'esau', dur: 7, p: { on: 1 } },
  { at: '手抓着以扫的脚跟', set: 'heel', dur: 7, p: { on: 1 } },
  { at: '以扫会打猎', set: 'grow', dur: 7.5, p: { on: 1 } },
  { at: '他爱吃野味', set: 'love', dur: 7.5, p: { on: 1 } },
  { at: '雅各正在煮汤', set: 'stew', dur: 7.5, p: { on: 1 } },
  { at: '长子能分到双份家产', set: 'price', dur: 7.5, p: { on: 1 } },
  { at: '以扫就起了誓', set: 'swear', dur: 7.5, p: { on: 1 } },
  { at: '起来就走了', set: 'gone', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const A = haran(K), { abe, air, along, bowl, cake, camel, camp, cradle, deer, donkey, fire, garden, glory, ground, haze, isaac, ishmael, lamp, longTent, nile, oak, palm = K.palm, plant, pyramid, rebekah, ribbon, sack, say, see, shape, sheep, shrub, steps, sun, tally, tent, trail, well, who } = A;
  const esau = (x, y, now, a = 1, r = 7) => who(ESAU, x, y, now, a, r, 1), jacob = (x, y, now, a = 1, r = 6.6) => who(JACOB, x, y, now, a, r, 1);
  const walkway = (x0, y0, x1, y1, k, c, gap = 11) => { const st = [], N = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / gap)); for (let n = 0; n < N; n++) st.push([lerp(x0, x1, n / N), lerp(y0, y1, n / N)]); steps(st, k, c, 0.85); };
  const empty = (x, y, r, c, a = 1) => { ell(x, y, r, r); fill(`rgba(8,10,20,${0.6 * a})`); ring(x, y, r, c, 0.95 * a, 1.6); ring(x, y, r + 5, c, 0.45 * a, 1); };
  /** 牧人的杖：一根直木，上头留着一截短枝。底在 (x, y) */
  const staff = (x, y, h, rot = 0, a = 1) => see(a, () => at(x, y, rot, () => { shape([[0, 0], [h * 0.02, -h * 0.5, 0, -h]]); ink(WOODC, 1, h * 0.06 + 1.4); shape([[0, 0], [h * 0.02, -h * 0.5, 0, -h]]); ink('90,62,40', 1, h * 0.03); shape([[h * 0.01, -h * 0.72], [h * 0.05, -h * 0.8, h * 0.1, -h * 0.84]]); ink(WOODC, 1, h * 0.04 + 1); shape([[h * 0.01, -h * 0.72], [h * 0.05, -h * 0.8, h * 0.1, -h * 0.84]]); ink('90,62,40', 1, h * 0.02); for (const q of [0.25, 0.46, 0.6]) seg(-h * 0.012, -h * q, h * 0.016, -h * q - 3, '40,26,18', 0.7, 0.9); }));
  /** 帐篷里面：黑山羊毛的帐幕一幅幅垂下来，两根木柱撑着，地上铺席 */
  const within = (now, lx) => { g.fillStyle = '#231b24'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let n = 0; n < 5; n++) { const P = []; for (let x = L; x <= R; x += 10) P.push([x, 6 + n * 13 + 20 * Math.abs(Math.sin((x - 60) * Math.PI / 280))]); path(P); ink(CLAY, 0.6 - n * 0.09, 1.3); } for (let x = L; x < R; x += 14) { const y0 = 64 + 20 * Math.abs(Math.sin((x - 60) * Math.PI / 280)); shape([[x, y0], [x + 3 * Math.sin(x), 140, x + 2 * Math.sin(x * 2), 206]]); ink(CLAY, x % 3 ? 0.2 : 0.42, 1); } for (const x of [-220, 60, 340, 620]) { g.beginPath(); g.rect(x - 4, 6, 8, 204); fill('#5a4028'); ink(WOODC, 1, 1.3); } ground(206, '#3a2b26', 0.55); haze(lx, 160, 260, 170, 1.05, '255,196,116'); };
  /** 打猎的弓和箭袋 */
  const bow = (x, y, h, rot = 0) => at(x, y, rot, () => { const B = () => shape([[0, -h / 2], [h * 0.3, -h * 0.3, h * 0.24, 0], [h * 0.3, h * 0.3, 0, h / 2]]); seg(0, -h / 2, 0, h / 2, '236,226,206', 0.9, 0.9); B(); ink('255,226,168', 1, h * 0.08 + 1); B(); ink('122,78,44', 1, h * 0.045 + 0.4); });
  /** 三块石头上的陶锅，里面是红的扁豆汤。k 煮开几成 */
  const pot = (x, y, z, now, k = 1) => { fire(x, y, 0.62 * z, now); at(x, y - 10 * z, 0, () => { g.scale(z, z); for (const e of [-24, 24]) { ell(e, 8, 9, 7); fill('#4c465c'); ink(STONE, 1, 1.2); } shape([[-24, -32], [-40, -12, -24, 2], [0, 12, 24, 2], [40, -12, 24, -32]]); g.closePath(); fill('#7a4a34'); ink('250,206,156', 1, 1.5); for (const q of [-20, -14]) { shape([[-31, q], [0, q + 8, 31, q]]); ink('250,206,156', 0.4, 0.9); } ell(0, -32, 25, 7); fill('#b8402c'); ink('250,206,156', 1, 1.5); for (let n = 0; n < 9; n++) { const t = (now * 0.7 + n * 0.37) % 1; ell(Math.sin(n * 2.4) * 17, -32 + Math.cos(n * 2.4) * 3.6, 1.4 + t * 1.6, 0.8 + t * 0.7); fill(`rgba(255,150,104,${(1 - t) * k})`); } }); for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4) % 1, X = x + (n - 1.5) * 9 * z; shape([[X, y - (48 + t * 34) * z], [X + 6, y - (58 + t * 34) * z, X, y - (68 + t * 34) * z]]); ink('255,214,196', 0.7 * Math.sin(Math.PI * t) * k, 1.3); } };
  const stewBowl = (x, y, w, full = 1) => bowl(x, y, w, '#b8402c', full);
  const wild = (now, { day = 0.4, y = 168, soil = '#3a3a3a', skip } = {}) => { air(day, y + 40); hills(y, L, R, 0.8); ground(y, soil, 0.6); garden(y, 292 - y, 1, now, skip ?? ((x, u) => u > 0.1 && x > -20 && x < 420), 0.55); };
  const night = (now, y = 166, soil = '#292b35') => { sky(1); hills(y, L, R, 0.8); ground(y, soil, 0.6); garden(y, 292 - y, 1, now, (x, u) => u > 0.1 && x > -20 && x < 420, 0.4); };

  return {
    six({ now, p }) {
      // 帐篷前两点光；帐里一个接一个跑出六点浅绿的小光
      const k = p.on; camp(now, { day: 0.5, y: 162 }); sun(332, 64, 12, now); longTent(96, 218, 170, { door: 0.3 }); abe(56, 250, now, 1, 7.6); who(KETURAH, 90, 256, now, 1, 7, 1); [[222, 210], [280, 236], [316, 218], [340, 246], [292, 262], [240, 260]].forEach(([x, y], n) => { const m = ease(cl(k * 2.4 - n * 0.24)); if (m < 0.01) return; for (let q = 0.72; q < m; q += 0.09) { ell(lerp(126, x, q), lerp(224, y + 9, q), 2, 1.1); fill(`rgba(${KETURAH},0.7)`); } who(KETURAH, lerp(126, x, m), lerp(214, y, m) - Math.abs(Math.sin(m * 9)) * 4 * (1 - m), now, 1, 4, 1); });
    },
    east({ now, p }) {
      // 左边是以撒：帐篷、羊群、牛都留在他这里；右边六点浅绿带着驮礼物的驴，朝太阳出来的东边走远
      const k = ease(p.on), go = k < 0.985 ? now * 5 : 0; air(0.45, 200); dawn(0.35); sun(356, 118, 15, now); hills(158, L, R, 1); ground(162, '#443c38', 0.6); garden(162, 126, 1, now, (x, u) => u > 0.1 && x > -20 && x < 420, 0.5); A.road([[60, 262], [220, 244], [330, 206], [400, 178], [560, 166]], 13, 3); longTent(70, 206, 130, { door: 0.2 }); haze(70, 230, 120, 44, 0.8 * k, ISAAC); isaac(84, 228, now, 1, 7.4); for (const [x, y] of [[8, 254], [36, 266], [64, 274], [96, 270], [-26, 262]]) sheep(x, y, 0.66, 0, 1); A.ox(22, 236, 0.46, 0); abe(158, 224, now, 1, 7); const F = along([[196, 246], [260, 232], [330, 204], [382, 182]]);
      for (let n = 0; n < 6; n++) { const u = lerp(0.02, 0.5, k) + n * 0.085, [x, y] = F(u), z = lerp(1, 0.55, u); if (n % 2 === 0) { donkey(x - 4, y + 12 * z, 0.5 * z, go && go + n, 1, 1); } who(KETURAH, x + 14 * z, y - 4 * z, now, 1, 5 * z, 1); }
    },
    age({ now, p }) {
      // 夜里，帐门口那点金光慢慢暗下去，只剩一圈；地上摆着一百七十五颗石子，一年一颗
      const k = p.on, d = ease(cl(k * 1.8 - 0.8)); night(now, 150); longTent(200, 196, 230, { door: 0, lit: 1 - 0.55 * d }); haze(200, 182, 90 * (1 - d), 50, 1 - d); if (d < 0.98) abe(200, 184, now, 1 - d, 8); empty(200, 184, 9, GOLD, d); tally(200, 218, 175, k * 1.5, '255,214,132', 0.94); isaac(66, 208, now, 1, 6.6); who(HAGAR, 334, 208, now, 1, 6.6, 1);
    },
    cave({ now, p }) {
      // 山脚一个石洞，两兄弟一前一后抬着木架，把那圈空了的金光送进去；洞里早有一圈淡粉的等着
      const k = p.on, m = ease(cl(k * 1.35)), b = ease(cl(k * 2.4 - 1.4)); air(0.22, 200); hills(150, L, R, 0.8); ground(170, '#33353a', 0.6); garden(170, 118, 1, now, (x, u) => u > 0.1 && x > -20 && x < 420, 0.5); oak(-60, 210, 90, now, 1); oak(38, 206, 96, now, 0);
      shape([[158, 224], [184, 206, 196, 176], [214, 160, 222, 134], [250, 118, 270, 92], [304, 88, 330, 66], [372, 70, 404, 92], [446, 84, 480, 60], [540, 66, 590, 100], [680, 96, R + 60, 130]]); g.lineTo(R + 60, 224); g.closePath(); fill('#4a4048'); ink(STONE, 0.95, 1.6); for (const P of [[[214, 150], [240, 146, 252, 124]], [[330, 112], [350, 136, 392, 140]], [[384, 170], [410, 176, 440, 170]], [[196, 190], [210, 186, 222, 170]], [[402, 206], [420, 196, 450, 204]], [[300, 92], [306, 108, 330, 116]], [[470, 80], [480, 120, 520, 140]], [[600, 116], [620, 150, 660, 160]]]) { shape(P); ink(STONE, 0.45, 1); } const hole = () => { shape([[238, 224], [234, 172, 268, 158], [304, 142, 342, 160], [374, 178, 366, 224]]); g.closePath(); }; hole(); fill('#0a0c16'); ink(STONE, 1, 1.8); haze(302, 204, 60, 30, 0.35 + 0.4 * b, '255,214,190'); seg(318, 197, 356, 196, STONE, 0.9, 3); seg(268, 221, 318, 221, STONE, 0.9, 3); empty(338, 186, 6, '250,206,218', 0.95);
      const x = lerp(96, 292, m), y = lerp(236, 204, m); walkway(60, 256, 268, 232, m, ISAAC, 13); if (m < 0.97) { seg(x - 34, y + 8, x + 34, y + 8, WOODC, 1, 3); for (const e of [-24, -8, 8, 24]) seg(x + e, y + 5, x + e, y + 11, WOODC, 1, 1.6); shape([[x - 22, y + 6], [x, y - 2, x + 22, y + 6]]); ink('240,226,206', 0.95, 4); } empty(lerp(96, 292, m), y - 7 + 11 * m, 8, GOLD, 1); const out = ease(cl(k * 2.6 - 1.6)); isaac(lerp(x + 40, 196, out), lerp(y + 4, 246, out), now, 1, 6.8); who(HAGAR, lerp(x - 42, 146, out), lerp(y + 8, 252, out), now, 1, 6.8, 1);
    },
    lahai({ now, p }) {
      // 庇耳拉海莱的井边：上面的光照着以撒，井四周一圈圈长出草木，羊群多起来
      const k = p.on, f = ease(k); air(0.42, 190); hills(156, L, R, 0.9); ground(160, '#383b38', 0.6); glory(140, 12, ease(cl(k * 2)), now, 72); haze(140, 214, 200 * f, 70 * f, 0.7 * f); for (let n = 0; n < 34; n++) { const x = L + 40 + n * 33 + RND[n] * 16, y = 172 + RND[n + 40] * 34, d = Math.abs(x - 200), a = ease(cl(f * 2.4 - d / 300)); if (Math.abs(x - 292) < 60 && y > 178) continue; plant(['round', 'grass', 'wheat', 'fruit', 'flower', 'palm'][n % 6], x, y, 0.62 * a, now, n); } longTent(296, 206, 130, { door: -0.2 }); well(196, 258, 1.15, now); for (let n = 0; n < 7; n++) { const a = ease(cl(k * 2.4 - n * 0.2)); if (a > 0.02) sheep(248 + (n % 4) * 34 + (1 - a) * 120, 242 + (n % 3) * 14, 0.64, a < 0.97 ? now * 5 : 0, 1); } isaac(128, 238, now, 1, 8); rebekah(98, 250, now, 1, 6.6);
    },
    names({ now, p }) {
      // 旷野的沙丘上，以实玛利站在最前头；十二点光照出生先后，一个一个排出来，一个比一个小
      const k = p.on, D = (x) => 214 + Math.sin(x * 0.012 + 0.6) * 15 + Math.sin(x * 0.03) * 3; air(0.4, 190); haze(330, 160, 260, 60, 0.8, '255,170,110'); hills(154, L, R, 0.8); ground(158, '#54443a', 0.6); for (const [x, h] of [[-70, 54], [-110, 44], [470, 50], [520, 42]]) K.palm(x, 206, h, 0.9); { const P = []; for (let x = L - 300; x <= R + 300; x += 10) P.push([x, D(x)]); path([...P, [R + 300, 800], [L - 300, 800]]); g.closePath(); fill('#6a5444'); path(P); ink('240,206,160', 0.95, 1.5); for (let n = 1; n < 6; n++) { path(P.map(([x, y]) => [x, y + n * n * 2.4 + n * 4])); ink('240,206,160', 0.24, 0.8); } } who(HAGAR, 44, D(44) - 16, now, 1, 10, 2);
      for (let n = 0; n < 12; n++) { const m = ease(cl(k * 2.5 - n * 0.13)), x = 86 + n * 26, X = lerp(48, x, m), r = 6.4 - n * 0.27; if (m < 0.02) continue; who(HAGAR, X, D(X) - r - 5, now, m, r, 1); if (m > 0.9) { shape([[X - 4, D(X) + 7], [X, D(X) + 9, X + 4, D(X) + 7]]); ink('255,232,200', 0.8, 1.3); } }
    },
    spread({ now, p }) {
      // 高处看下去：左边是埃及的大河，十二处营地从右边一路亮到河对面；以实玛利那点光到最后只剩一圈
      const k = p.on, d = ease(cl(k * 3 - 2)); air(0.24, 130); hills(112, L, R, 0.7); g.fillStyle = '#4a3f39'; g.fillRect(L - 300, 112, R - L + 600, 700); seg(L, 112, R, 112, CLAY, 0.7, 1); for (let n = 0; n < 8; n++) { const P = []; for (let x = L; x <= R; x += 10) P.push([x, 126 + n * 20 + Math.sin(x * 0.02 + n * 1.7) * 6]); path(P); ink(CLAY, 0.3, 0.9); } g.fillStyle = 'rgba(48,84,62,0.9)'; shape([[-10, 112], [50, 112], [74, 150, 56, 200], [50, 250, 78, 300], [-60, 300], [-20, 220, -24, 180], [-30, 140, -10, 112]]); g.closePath(); fill('#2f4a3c'); A.river([[20, 112], [36, 150], [14, 200], [32, 250], [24, 310]], 6, 24, 1, now); pyramid(-70, 150, 0.4); pyramid(-120, 150, 0.3);
      const F = along([[372, 158], [330, 190], [348, 236], [286, 254], [262, 210], [276, 168], [218, 156], [196, 196], [212, 246], [150, 262], [122, 214], [142, 172], [98, 170], [92, 222], [96, 250]]); trail(F, k, HAGAR, 0.7, 90, 1.2); for (let n = 0; n < 12; n++) { const u = 0.02 + n * 0.087, m = ease(cl(k * 1.5 * 12 - n * 1.1)), [x, y] = F(u); if (m < 0.02) continue; tent(x, y, 0.62, m); light(x, y + 7, 3.2, HAGAR, m); } const [ox, oy] = [356, 268]; if (d < 0.98) who(HAGAR, ox, oy, now, 1 - d, 7, 2); empty(ox, oy, 8, HAGAR, d);
    },
    plead({ now, p }) {
      // 帐里的摇篮是空的；他向上祷告，光带从上面垂到她身上，她旁边多了两点小光
      const k = p.on, a = ease(cl(k * 1.7 - 0.3)), b = ease(cl(k * 2.6 - 1.6)); night(now); longTent(280, 222, 230, { door: -0.1 }); glory(200, 8, ease(cl(k * 1.8)), now, 74); cradle(334, 262, 1.1, 0); isaac(92, 244, now, 1, 8.4); say(92, 236, now, ISAAC, 1, -0.9, 110); ribbon([[206, 36], [236, 90], [226, 150], [262, 214]], a, 13, now, 1); haze(266, 226, 70 * b, 46 * b, 1.1 * b, REBEKAH); rebekah(266, 226, now, 1, lerp(7.4, 10, b)); if (b > 0.02) { light(240, 258, 3.6 * b, ESAU, 1); light(288, 262, 3.2 * b, GOLD, 1); }
    },
    jostle({ now, p }) {
      // 近看：一大团淡粉的光里，一红一金两点光来回地推挤，把光团顶得这边鼓、那边鼓；她往上发问
      const k = p.on, w = now * 2.6, amp = 0.5 + 0.5 * ease(k), push = Math.sin(w) * 16 * amp, X = [186 + push, 212 + push], Y = [208 + Math.cos(w * 0.7) * 6 * amp, 166 - Math.cos(w * 0.7) * 6 * amp]; night(now, 206); haze(200, 186, 170, 120, 1.3, REBEKAH); const P = []; for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, r = 66 + 2 * Math.sin(now + n * 0.4), bx = X.map((x, i) => Math.max(0, Math.cos(t - Math.atan2(Y[i] - 186, x - 200))) ** 6 * Math.max(0, Math.hypot(x - 200, Y[i] - 186) - 18) * 1.1); P.push([200 + Math.cos(t) * (r + bx[0] + bx[1]), 186 + Math.sin(t) * (r * 0.86 + bx[0] + bx[1])]); } path(P); g.closePath(); fill(`rgba(${REBEKAH},0.26)`);
      const hit = Math.abs(Math.cos(w)); for (let n = 0; n < 7; n++) { const t = -Math.PI / 2 + (n - 3) * 0.32, mx = (X[0] + X[1]) / 2, my = (Y[0] + Y[1]) / 2; for (const e of [1, -1]) seg(mx + Math.cos(t) * 9, my + e * Math.sin(t) * -9, mx + Math.cos(t) * (13 + hit * 9), my + e * Math.sin(t) * -(13 + hit * 9), '255,244,224', 0.85 * hit, 1.4); } who(ESAU, X[0], Y[0], now, 1, 14, 0); who(JACOB, X[1], Y[1], now, 1, 12, 0); say(200, 120, now, REBEKAH, ease(cl(k * 2 - 0.9)), -Math.PI / 2, 80);
    },
    nations({ now, p }) {
      // 从她这里分成两股：红的往右，走进红色的山地；金的往左，走进长草木的山坡；中间裂开一道谷
      const k = ease(p.on); sky(1); glory(200, 0, 1, now, 62); ground(150, '#282a34', 0.4); shape([[L - 60, 240], [-200, 150, -60, 158], [60, 118, 130, 164], [170, 182, 188, 292]]); g.lineTo(L - 60, 300); g.closePath(); fill('#2f4a44'); ink(LEAF, 0.9, 1.4); shape([[R + 60, 240], [620, 140, 470, 150], [430, 108, 380, 142], [340, 112, 296, 158], [240, 178, 212, 292]]); g.lineTo(R + 60, 300); g.closePath(); fill('#5e3630'); ink('240,150,120', 0.9, 1.4); for (const [x, y, z] of [[20, 176, 0.5], [84, 168, 0.5], [-50, 186, 0.6], [-130, 190, 0.6], [128, 200, 0.5]]) plant('round', x, y, z, now, x); for (const P of [[[380, 146], [392, 170, 380, 190]], [[330, 146], [318, 160, 326, 180]], [[446, 160], [452, 184, 440, 200]]]) { shape(P); ink('240,150,120', 0.5, 1.1); }
      for (let e = 0; e < 2; e++) for (let n = 0; n < 40; n++) { const m = ease(cl(k * 1.9 - RND[n + e * 40] * 0.7)), d = 0.18 + 0.82 * (n / 40), y1 = 190 + RND[n + 100 + e * 40] * 62, x1 = 200 + (e ? 1 : -1) * (40 + d * 172), x = lerp(200, x1, m), y = lerp(252, y1, m); if (m > 0.02) light(x, y, 3 + RND[n + 200] * 1.2, e ? ESAU : '255,220,140', 1); } for (const [x, y] of [[48, 200], [104, 226], [-60, 220]]) tent(x, y, 0.7 * k + 0.01, k); for (const [x, y] of [[352, 200], [300, 226], [460, 220]]) A.house(x, y, 26 * k + 0.5, 18 * k + 0.5, 0.8); rebekah(200, 254, now, 1, 11);
    },
    serve({ now, p }) {
      // 两道长长的山坡：红的那道本来又高又长，金的低低一道；慢慢地金的升高，红的落下去；山脚下，红光端着水碗走到金光跟前
      const k = ease(p.on), w = ease(cl(k * 2 - 1)), hr = lerp(112, 30, k), hg = lerp(30, 112, k); night(now, 214); const ridge = (x0, x1, pk, h, c, line, dots) => { const f = (x) => { const u = x < pk ? (x - x0) / (pk - x0) : (x1 - x) / (x1 - pk); return 252 - h * ease(cl(u)) - Math.sin(x * 0.05) * 1.6 * cl(u * 3); }, P = []; for (let x = x0; x <= x1; x += 8) P.push([x, f(x)]); path(P); g.closePath(); fill(c); path(P); ink(line, 1, 1.6); for (let n = 1; n < 5; n++) { path(P.map(([x, y]) => [x, lerp(y, 252, n / 5)])); ink(line, 0.26, 0.9); } for (const x of dots) light(x, lerp(f(x), 252, 0.45), 3.4, line === '240,150,120' ? ESAU : '255,220,140', 1); };
      const red = () => ridge(150, R + 240, 430, hr, '#5e3630', '240,150,120', [300, 336, 372, 408, 470, 520, 580]), gold = () => ridge(L - 240, 262, -30, hg, '#4e4630', '255,226,158', [110, 74, 38, 2, -60, -110, -170]); if (k < 0.5) { gold(); red(); } else { red(); gold(); }
      const xr = lerp(300, 236, w); walkway(306, 280, xr + 6, 280, w, ESAU, 11); jacob(166, 262, now, 1, lerp(6, 12, k)); esau(xr, 262, now, 1, lerp(12, 7, k)); see(cl(w * 2), () => bowl(xr - 26, 280, 26, '#4a86c4'));
    
    },
    esau({ now, p }) {
      // 灯下的席子上，从她身边先出来一点红光，走到席子右边；左边平铺着一件红毛皮衣，和他一样红
      const k = p.on, m = ease(cl(k * 1.6)); within(now, 200); g.beginPath(); g.rect(323, 184, 14, 28); fill('#5a4538'); ink(CLAY, 1, 1.2); g.beginPath(); g.rect(315, 179, 30, 6); fill('#6a5242'); ink(CLAY, 1, 1.2); lamp(330, 178, 1, now); shape([[60, 244], [200, 236, 340, 244]]); g.lineTo(364, 282); g.quadraticCurveTo(200, 292, 36, 282); g.closePath(); fill('#5a4030'); ink('226,196,146', 1, 1.5); for (let n = 1; n < 12; n++) seg(60 + n * 23.4, 241, 36 + n * 27.4, 284, '226,196,146', 0.3, 1); rebekah(110, 232, now, 1, 10); isaac(64, 216, now, 1, 6.6);
      const x = lerp(128, 312, m), s = ease(cl(k * 1.8)); at(198, 262, 0, () => { g.scale(0.3 + 0.7 * s, 0.3 + 0.7 * s); const F = () => { shape([[-62, -4], [-60, -13, -40, -12], [-10, -18, 24, -14], [50, -18, 60, -8], [70, 2, 58, 9], [30, 17, 0, 13], [-34, 18, -56, 10], [-70, 4, -62, -4]]); g.closePath(); }; F(); fill('#7c3428'); g.save(); F(); g.clip(); for (let n = 0; n < 190; n++) { const u = RND[n] * 136 - 68, v = RND[n + 200] * 34 - 18; shape([[u, v], [u + 3, v + 1, u + 7 + Math.sin(now + n) * 0.5, v + 4]]); ink(n % 3 ? '222,112,82' : '255,178,138', 0.8, 1.2); } g.restore(); F(); ink('255,170,130', 1, 1.2); for (let n = 0; n < 64; n++) { const t = (n / 64) * TAU, u = Math.cos(t) * 62, v = Math.sin(t) * 13.5 - 0.5, d = 6 + RND[n + 60] * 6; shape([[u * 0.94, v * 0.9], [u + Math.cos(t) * d * 0.5, v + Math.sin(t) * d * 0.4, u + Math.cos(t) * d + 3, v + Math.sin(t) * d * 0.5 + 2]]); ink(n % 2 ? '255,178,138' : '222,112,82', 0.9, 1.3); } }); walkway(140, 246, x - 14, 246, m, ESAU, 13); haze(x, 234, 70, 52, m, ESAU); esau(x, 234, now, 1, lerp(5, 13, m));
    },
    heel({ now, p }) {
      // 红光往前走了一步；后面跟出来一点小的金光，伸出一缕光搭在红光刚踩下的脚印上，被带着一起出来
      const k = p.on, m = ease(k), x = lerp(190, 286, m), gx = lerp(116, 226, ease(cl(k * 1.12 - 0.12))); within(now, 220); g.beginPath(); g.rect(53, 184, 14, 28); fill('#5a4538'); ink(CLAY, 1, 1.2); g.beginPath(); g.rect(45, 179, 30, 6); fill('#6a5242'); ink(CLAY, 1, 1.2); lamp(60, 178, 1, now); shape([[50, 240], [200, 232, 360, 240]]); g.lineTo(384, 282); g.quadraticCurveTo(200, 292, 26, 282); g.closePath(); fill('#5a4030'); ink('226,196,146', 1, 1.5); for (let n = 1; n < 13; n++) seg(50 + n * 23.8, 237, 26 + n * 27.4, 284, '226,196,146', 0.3, 1); rebekah(96, 226, now, 1, 11); esau(x + 16, 230, now, 1, 14); jacob(gx, 248, now, 1, 9); const hx = x + 3, hy = 264; for (let n = 0; n < 3; n++) { const q = x - 122 + n * 64, a = 0.35 + 0.3 * n; at(q + 14, 266 + (n % 2) * 10, 0, () => { ell(0, 0, 15, 5.4); fill(`rgba(${ESAU},${a})`); }); } shape([[gx + 6, 254], [(gx + hx) / 2, 258, hx - 4, hy]]); ink(GOLD, 0.45, 6); shape([[gx + 6, 254], [(gx + hx) / 2, 258, hx - 4, hy]]); ink('255,240,200', 1, 2.4);
    },
    grow({ now, p }) {
      // 左边野外：红光背着弓追一头鹿，跑过山坡；右边帐篷中间：金光安安静静，挨着羊
      const k = p.on, r = ease(k), t = k < 0.98 ? now * 9 : 0; wild(now, { day: 0.55, y: 158, soil: '#3c423c', skip: (x, u) => u > 0.1 && x > 120 && x < 420 }); sun(60, 60, 12, now); shape([[L - 60, 300], [L - 60, 190], [-100, 168, 40, 196], [150, 214, 210, 300]]); g.closePath(); fill('#4a4a38'); ink('220,206,150', 0.9, 1.4); deer(lerp(-30, 118, r), lerp(214, 226, r), 0.74, t); const x = lerp(-60, 44, r), y = lerp(224, 236, r); walkway(-120, 246, x - 4, y + 14, r, ESAU, 14); esau(x, y, now, 1, 8.4); bow(x + 14, y - 2, 34, 0.1); if (k > 0.6) { const q = cl(k * 2.5 - 1.5), ax = lerp(x + 24, 92, q); seg(ax - 14, y - 6, ax, y - 7, '255,226,168', 1, 1.6); path([[ax, y - 10], [ax + 6, y - 7], [ax, y - 4]]); g.closePath(); fill('#e6d6b6'); }
      longTent(318, 214, 150, { door: -0.1 }); tent(232, 186, 0.7); tent(392, 184, 0.7); haze(300, 244, 60 * r, 30 * r, 0.8 * r); jacob(300, 240, now, 1, 7.6); for (const [a, b] of [[336, 252], [362, 262], [262, 262]]) sheep(a, b, 0.66, 0, 1);
    },
    love({ now, p }) {
      // 夜里两处火光：左边以撒和红光守着烤野味的火；右边帐里，她和金光挨在一起
      const k = p.on, m = ease(k); night(now, 162); longTent(306, 224, 176, { door: 0 }); fire(98, 254, 1, now); for (const e of [-1, 1]) { seg(98 + e * 40, 258, 98 + e * 36, 214, WOODC, 1, 3); seg(98 + e * 36, 216, 98 + e * 42, 208, WOODC, 1, 2.4); } seg(52, 214, 144, 214, WOODC, 1, 2.6); shape([[72, 214], [78, 200, 100, 203], [118, 200, 124, 214], [116, 228, 98, 225], [78, 228, 72, 214]]); g.closePath(); fill('#8a4a30'); ink('255,190,140', 1, 1.5); for (const q of [84, 96, 108]) { shape([[q, 206], [q + 4, 214, q, 222]]); ink('255,190,140', 0.6, 1); }
      const link = (x0, y0, x1, y1, c, a) => { shape([[x0, y0], [(x0 + x1) / 2, Math.max(y0, y1) + 14, x1, y1]]); ink(c, a, 2.4); }; const ix = lerp(-24, 36, m), ex = lerp(226, 166, m); link(ix, 242, 62, 268, '255,232,206', 0); isaac(ix, 238, now, 1, 8.4); esau(ex, 240, now, 1, 8); say(ix, 238, now, ISAAC, m, 0, 40); haze(98, 240, 110, 50, 0.4 * m, ESAU); const rx = lerp(262, 294, m), jx = lerp(372, 318, m); haze(306, 226, 70 * m, 40 * m, m, REBEKAH); rebekah(rx, 218, now, 1, 8.4); jacob(jx, 222, now, 1, 7.4);
    },
    stew({ now, p }) {
      // 帐前一锅红的扁豆汤滚着；红光从野外回来，弓拖在地上，越走越暗，停在锅边
      const k = p.on, m = ease(cl(k * 1.3)), x = lerp(400, 274, m), j = (1 - m) * Math.sin(now * 3) * 3; wild(now, { day: 0.26, y: 164, soil: '#33333a' }); haze(330, 164, 220, 50, 0.9, '255,140,96'); longTent(70, 212, 150, { door: 0.3 }); pot(166, 262, 1.25, now); jacob(96, 238, now, 1, 8.4); walkway(420, 258, x + 6, 262, m, ESAU, 15); seg(x + 12, 250, x + 44, 262, '122,78,44', 0.4, 1); bow(x + 34, 254, 40, 1.35); see(lerp(1, 0.72, m), () => esau(x, 244 + j, now, 1, lerp(9, 7.4, m))); say(x, 240, now, ESAU, ease(cl(k * 2.4 - 1.4)), Math.PI, 54);
    },
    price({ now, p }) {
      // 金光端着一碗红汤；要换的东西浮在红光头上：一根作家长的杖，和比别人多一份的羊群
      const k = p.on, a = ease(cl(k * 1.8 - 0.2)), b = ease(cl(k * 2.6 - 1.2)); wild(now, { day: 0.2, y: 176, soil: '#33333a' }); pot(34, 262, 0.9, now); jacob(104, 236, now, 1, 9); stewBowl(150, 262, 46); say(108, 230, now, GOLD, 1, -0.25, 90); esau(306, 246, now, 1, 8.4); bow(340, 254, 36, 1.2); haze(270, 106, 150 * a, 80 * a, 1.1 * a, '255,206,150'); for (const [x, y, r] of [[300, 212, 5], [296, 196, 7], [288, 178, 9]]) { ell(x, y, r * 1.5 * a, r * a); fill('rgba(255,206,150,0.4)'); } staff(270, 146, 78, 0, a); for (let q = 0; q < 2; q++) for (let n = 0; n < 3; n++) see(q ? b : a, () => sheep(318 + (n % 2) * 26 - (n > 1 ? 13 : 0) + 4, 112 + q * 40 - (n > 1 ? 14 : 0), 0.56, 0, 1)); see(a, () => { A.ox(214, 148, 0.44, 0); tent(212, 106, 0.8); });
    },
    swear({ now, p }) {
      // 两人隔着那碗汤；杖从红光那边倒过来，过到金光手里；地上漫开一片誓约的光
      const k = p.on, m = ease(cl(k * 1.4)), o = ease(cl(k * 2.4 - 1.4)); night(now, 170, '#2c2b34'); longTent(40, 206, 130, { door: 0.4 }); pot(200, 236, 0.72, now); haze(200, 236, 190, 60, 0.5 + 0.5 * o); jacob(116, 236, now, 1, lerp(8, 11, m)); esau(290, 236, now, 1, lerp(9, 7, m)); staff(lerp(268, 134, m), lerp(262, 262, m) - Math.sin(Math.PI * m) * 34, 72, lerp(0.12, -0.08, m) - Math.sin(Math.PI * m) * 0.7); say(290, 232, now, ESAU, 1 - 0.4 * m, Math.PI, 60); stewBowl(lerp(168, 236, m), 278, 38); haze(203, 276, 170 * o, 34 * o, 0.8 * o, '255,232,176');
    },
    gone({ now, p }) {
      // 空碗翻在地上，饼只剩碎屑；红光的脚印一路往野外去，头也不回；杖留在金光身边
      const k = p.on, m = ease(cl(k * 1.2)); wild(now, { day: 0.34, y: 166, soil: '#383539' }); haze(360, 168, 240, 50, 0.9, '255,140,96'); longTent(52, 210, 140, { door: 0.4 }); jacob(70, 238, now, 1, 9); staff(98, 262, 74, 0.04); const F = along([[196, 246], [250, 252], [290, 226], [328, 204], [352, 180]]), st = []; for (let n = 0; n < 22; n++) st.push(F(n / 22).map((v, i) => v + (i ? 10 : 0))); steps(st, m, ESAU, 0.9); const e = ease(cl(k * 4)); at(168, 268, lerp(0, -0.5, e), () => { stewBowl(0, 0, 62, 1 - e); }); at(222, 272, 0, () => { shape([[-15, 3], [-14, -7, -3, -7], [0, -3, 5, -5], [3, 0, 8, 2], [-2, 7, -15, 3]]); g.closePath(); fill('#c08a4c'); ink('255,226,170', 1, 1.2); for (const [a, c] of [[-9, -2], [-4, 1], [-1, -3]]) { ell(a, c, 1.4, 1); fill('#7a4e2a'); } for (const [a, c] of [[15, 3], [20, -1], [12, 7]]) { path([[a - 2, c], [a, c - 2], [a + 2.4, c + 1], [a, c + 2]]); g.closePath(); fill('#c08a4c'); } }); if (e < 0.98) see(1 - e, () => cake(222, 268, 18)); const [x, y] = F(m), z = lerp(1, 0.5, m); esau(x, y, now, 1, 9.4 * z); bow(x + 13 * z, y, 38 * z, 0.15);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
