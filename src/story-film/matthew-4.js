// 《马太福音》第 4 章故事版的画面：荒野里的四十天、三次试探、搬到湖边、大光、湖边的两对兄弟、名声传开。
// 光的说法与布景照第 1 章（matthew-1.js 开头）：耶稣 金，施洗约翰与西门彼得 橙（一个在牢里，一个在湖上，不同场），别的门徒 稍大的蓝白，老父亲 木色，众人 蓝白，病人 带斑的灰光。
// 试探者没有样子，只是一团红黑的影；圣灵照经文画成鸽子；天使是暖白带细光的光；上帝只有光和声音。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, JOHN, RND, STONE, WOOD, matthewProps } from './matthew-1.js';

const NET = '226,206,160';

export const BEATS = [
  { at: '耶稣被圣灵带到荒野里去', set: 'led', dur: 6.5, p: {} },
  { at: '他禁食了四十天四十夜', set: 'forty', dur: 8, p: {} },
  { at: '就吩咐这些石头变成饼吧', set: 'loaves', dur: 7, p: {} },
  { at: '人活着不是单靠饼', set: 'word', dur: 7, p: {} },
  { at: '让他站在圣殿的最高处', set: 'roof', dur: 6.5, p: {} },
  { at: '就跳下去吧', set: 'jump', dur: 7, p: {} },
  { at: '不可试探主你的上帝', set: 'stay', dur: 6.5, p: {} },
  { at: '上了一座极高的山', set: 'peak', dur: 7.5, p: {} },
  { at: '你要是俯伏下来拜我', set: 'offer', dur: 7, p: {} },
  { at: '走开，撒旦', set: 'away', dur: 6.5, p: {} },
  { at: '有天使来伺候他', set: 'served', dur: 7, p: {} },
  { at: '约翰被抓起来了', set: 'arrest', dur: 7.5, p: {} },
  { at: '来到迦百农住下', set: 'capern', dur: 7, p: {} },
  { at: '以赛亚先数了一串地名', set: 'places', dur: 8, p: {} },
  { at: '坐在黑暗里的百姓看见了大光', set: 'risen', dur: 7.5, p: {} },
  { at: '耶稣开始宣讲', set: 'preach', dur: 7, p: {} },
  { at: '沿着加利利海的岸边走', set: 'shore', dur: 7, p: {} },
  { at: '正往湖里撒网', set: 'cast', dur: 7, p: {} },
  { at: '成为得人的渔夫', set: 'fishers', dur: 7.5, p: {} },
  { at: '他们立刻丢下网', set: 'drop', dur: 7, p: {} },
  { at: '又看见另外两兄弟', set: 'mend', dur: 7, p: {} },
  { at: '他们立刻离开船和父亲', set: 'leave', dur: 7, p: {} },
  { at: '在各处的会堂里教导人', set: 'teach', dur: 7.5, p: {} },
  { at: '他的名声传遍了整个叙利亚', set: 'fame', dur: 7.5, p: {} },
  { at: '把一切有病的都带到他那里', set: 'bring', dur: 7.5, p: {} },
  { at: '他把他们都治好了', set: 'healed', dur: 6.5, p: {} },
  { at: '许多人来跟着他', set: 'crowds', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { X, G, angel, beach, box, castNet, crown, curve, day, descend, dove, fade, far, gate, gold, ground, hall, harp, haze, ill, jerusalem, loaf, mat, one, pallet, pews, pile, prints, quad, rings, road, say, scroll, shade, shape, stone, stones, stream, temple, tufts, village, walk, wild } = matthewProps(K);
  const { boat, chain } = G, { slim } = X;
  const seed = (n, m = 0) => RND[(n * 7 + m) % 300];
  /** 从高处看的地：一道道山脊 */
  const relief = (c = '#1b2745', skip = () => false) => { g.fillStyle = c; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 72; n++) { const [a, b, d] = RND[n + 60], x = L + a * 1240, y = -80 + b * 370; if (skip(x, y)) continue; shape([[x - 20 - d * 16, y], [x, y - 11 - d * 8, x + 20 + d * 16, y]]); ink(PALE, 0.26, 0.9); } };
  const LAND = [[176, 176, 0.24, 0], [250, 170, 0.22, 1], [324, 176, 0.26, 2], [392, 182, 0.28, 0], [212, 206, 0.34, 2], [296, 208, 0.36, 0], [376, 222, 0.42, 1], [250, 246, 0.46, 0], [336, 256, 0.5, 2], [470, 196, 0.34, 1], [560, 220, 0.4, 0], [680, 200, 0.36, 2]];
  /** 天下的国：村城、柱廊大殿、高台宫城；lit(n) 第 n 座亮几成 */
  const realms = (now, lit) => { hills(156, L, R, 0.8); g.fillStyle = '#141d3a'; g.fillRect(L, 155, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 156 + n * (5 + n * 1.6), R, 156 + n * (5 + n * 1.6), PALE, 0.13, 0.6); LAND.forEach(([x, y, k, kind], n) => { const q = lit(n), F = `rgba(246,206,128,${q})`; haze(x, y - 30 * k, 90 * k + 20, 60 * k + 14, 0.8 * q); fade(0.3 + 0.7 * q, () => { if (kind === 0) village(x, y, k, q, now, n); else if (kind === 1) { box(x - 98 * k, y - 8 * k, 196 * k, 8 * k, '#46506e', STONE, 0.9, 1); for (let m = 0; m < 7; m++) box(x + (-84 + m * 26) * k, y - 74 * k, 12 * k, 66 * k, '#46506e', STONE, 0.9, 0.9); box(x - 98 * k, y - 84 * k, 196 * k, 11 * k, '#333c5a', GOLD, 0.9, 1); box(x - 10 * k, y - 50 * k, 20 * k, 42 * k, F); } else { quad([[x - 78 * k, y], [x - 62 * k, y - 60 * k], [x + 62 * k, y - 60 * k], [x + 78 * k, y]], '#2b3554', STONE, 0.95, 1.1); box(x - 40 * k, y - 104 * k, 80 * k, 44 * k, '#333c5a', STONE, 0.95, 1.1); box(x - 12 * k, y - 30 * k, 24 * k, 30 * k, F, GOLD, 0.8, 0.9); for (const e of [-26, 0, 26]) box(x + (e - 4) * k, y - 90 * k, 8 * k, 14 * k, F); } }); }); };
  /** 极高的山：山头在 (64, 110) */
  const summit = () => { path([[L, 310], [L, 250], [-150, 236], [-60, 262], [-20, 214], [6, 186], [18, 150], [40, 116], [58, 111], [98, 110], [116, 124], [126, 158], [150, 196], [162, 232], [196, 310]]); g.closePath(); fill('#222c4a'); ink(STONE, 1, 1.5); for (const [x, y] of [[24, 160], [60, 140], [96, 150], [40, 200], [90, 196], [130, 220], [70, 230], [0, 220]]) { path([[x, y], [x + 8, y + 14], [x + 3, y + 30]]); ink(STONE, 0.3, 0.8); } };
  /** 圣殿外院的高墙：墙头在 y=97，右边 x=176 以外是深谷 */
  const highWall = (now) => { hills(222, L, R, 0.7); ground(228, '#17203c'); village(330, 256, 0.44, 0.6, now, 3); village(440, 262, 0.5, 0.6, now, 6); box(L, 104, 176 - L, 500, '#2b3554', STONE, 1, 1.8); for (let y = 118, m = 0; y < 300; y += 16, m++) { seg(L, y, 176, y, STONE, 0.26, 0.8); for (let x = 176 - (m % 2) * 20; x > L; x -= 40) seg(x, y, x, y + 16, STONE, 0.22, 0.8); } box(L, 97, 186 - L, 8, '#4a4a56', GOLD, 0.95, 1.2); temple(62, 98, 0.52, now, { glow: 0.8 }); for (const [x, k, n] of [[206, 1.6, 3], [240, 2, 8], [276, 1.5, 5]]) stone(x, 274 + (n % 3) * 4, k, n); };
  /** 湖边：水在 y0 与 y1 之间，近处是岸 */
  const lake = (now, y0 = 112, y1 = 200) => { far(y0 - 6, 0.9); stream(y0, y1, now); beach(y1); for (let n = 0; n < 13; n++) stone(-400 + n * 98, y1 + 10 + (n % 3) * 9, 0.8, n + 20); };
  const HELP = [[162, 250], [190, 232], [218, 252], [246, 232], [274, 250]];

  return {
    led({ s, now }) {
      day(0.25); wild(168); const P = curve([-20, 252], [120, 290], [170, 210], [300, 190]), t = 0.08 + ramp(s, 0, 6.2) * 0.7, [x, y] = P(t), z = ramp(s, 2, 5); road(P, 26, 8, 0.7); stones(196, 90, 5, 30); prints(P, t, GOLD, 1.1, 0.045); gold(x, y - 8, now, 9, 3); for (let n = 0; n < 9; n++) { const [a, b] = seed(n, 13), q = (now * 0.3 + a) % 1; ell(lerp(x + 62, x + 8, q) + (b - 0.5) * 34, lerp(y - 66, y - 12, q) + (a - 0.5) * 20, 1.5, 1.5); fill(`rgba(${HOLY},${0.95 * Math.sin(Math.PI * q)})`); } dove(x + 66, y - 78 + Math.sin(now * 1.5) * 4, 0.85, now, 1); shade(350, 172, 0.8 * z + 0.01, now, z); stone(330, 200, 2.2, 4); stone(380, 206, 2.6, 9); // 鸽子在前面带路，往荒山里去
    },
    forty({ s, now }) {
      // 白天黑夜轮着过：上面一日一月，身边的石子一天添一块，绕着他摆满四十块
      const t = ramp(s, 0.2, 7), u = Math.min(s, 7.6) * 0.62 % 1, d = Math.max(0, Math.sin(u * TAU)); sky(1 - 0.5 * d); K.dawn(0.55 * d); { const a = Math.PI * (1.08 + (u % 0.5) * 2 * 0.84), x = 200 + Math.cos(a) * 170, y = 168 + Math.sin(a) * 138; if (u < 0.5) X.sun(x, y, 11, now, 1); else { ell(x, y, 11, 11); fill('#e9d7a6'); g.save(); ell(x, y, 11.3, 11.3); g.clip(); ell(x + 6, y - 2, 10.6, 10.6); fill('#0d142a'); g.restore(); } } wild(170); stones(186, 30, 40, 12, 0.6); one(200, 214, GOLD, lerp(10, 6.4, t), lerp(1, 0.72, t), now); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.24 + n / 3) % 1); ring(200, 214, 8 + q * 26, GOLD, 0.75 * t * (1 - q), 1.1); } for (let n = 0; n < 40; n++) { const [a, b] = seed(n, 17), w = (n / 20) * TAU - 1.4, q = n / 40, x = 200 + Math.cos(w) * (74 + q * 86) + (a - 0.5) * 7, y = 220 + Math.sin(w) * (20 + q * 26) + (b - 0.5) * 5, k = cl(t * 40 - n); if (k > 0) fade(k, () => stone(x, y, 0.62, n + 3, 0.9)); }
    },
    loaves({ s, now }) {
      sky(0.9); wild(166); const k = ramp(s, 1.2, 4.6); one(56, 200, GOLD, 7.4, 0.95, now); rings(56, 200, 0.6, GOLD, 2, 13, now); shade(338, 170, 1.35, now, 1); say(338, 170, Math.PI - 0.2, now, FOE, 1, 90, 28, 0.5); [[128, 216, 1.7], [188, 210, 1.5], [248, 218, 1.8], [150, 258, 2], [216, 262, 2.1], [282, 258, 1.9], [84, 260, 1.6], [336, 254, 1.6]].forEach(([x, y, z], n) => { stone(x, y, z, n + 3); const q = cl(k * 1.8 - n * 0.1); if (q > 0) fade(q * (0.8 + 0.2 * Math.sin(now * 2 + n)), () => { haze(x, y - 30, 32, 22, 0.8); loaf(x, y - 30 + Math.sin(now + n) * 1.5, 14); for (const e of [-5, 5]) { const w = []; for (let m = 0; m <= 6; m++) w.push([x + e + Math.sin(m * 0.8 + now * 2 + n) * 2.4, y - 39 - m * 2.2]); path(w); ink('250,236,210', 0.6, 1); } }); }); // 每块石头上头，都浮出一个饼的影子
    },
    word({ s, now }) {
      sky(0.9); wild(166); const k = ramp(s, 0.4, 3.4); shade(lerp(338, 380, k), 176, lerp(1.35, 0.8, k), now, lerp(1, 0.55, k)); for (const [x, y, z, n] of [[70, 246, 1.7, 3], [330, 244, 1.8, 5], [110, 262, 2, 6], [290, 262, 2.1, 7]]) stone(x, y, z, n); haze(200, 40, 200, 90, k); scroll(200, 44, 230, 48, k, 1, 4); for (let n = 0; n < 34; n++) { const [a, b, c] = seed(n, 11), q = (now * (0.14 + c * 0.08) + b) % 1, x = lerp(200 + (a - 0.5) * 210, 200, Math.pow(q, 1.4)), y = lerp(72, 206, q); seg(x - 4 - c * 3, y, x + 4 + c * 3, y, n % 3 ? GOLD : HOLY, 0.95 * Math.sin(Math.PI * q) * ramp(s, 2, 4), 1.9); } const e = ramp(s, 3, 6.4); haze(200, 212, 120 * e + 1, 70 * e + 1, e); one(200, 212, GOLD, lerp(7, 11, e), 1, now); rings(200, 212, 0.4 + 0.6 * e, GOLD, 4, 16, now); // 经卷上的字一句一句落进他里面，石头还是石头
    },
    roof({ s, now }) {
      sky(0.95); far(214, 0.7); ground(220, '#17203c'); const k = ramp(s, 0.6, 5.2), P = curve([20, 282], [10, 150], [90, 0], [200, 24]); haze(200, 140, 220, 130, 0.6); temple(200, 262, 1.5, now, { glow: 0.8 }); const [x, y] = P(k); shade(x - 40, y - 16, 0.85, now, 1); { const pts = []; for (let q = 0; q <= k; q += 0.03) { const [a, b] = P(q); pts.push([a, b - 8]); } path(pts); ink(GOLD, 0.7, 1.6); } gold(x, y - 8, now, 8.6, 3); // 从谷底一下子到了全城最高的地方
    },
    jump({ s, now }) {
      sky(0.9); highWall(now); one(166, 86, GOLD, 8, 1, now); rings(166, 86, 0.6, GOLD, 2, 13, now); shade(118, 62, 1.05, now, 1); say(118, 62, 0.45, now, FOE, 1, 30, 22, 0.6); const k = ramp(s, 1.4, 6); { const u = (now * 0.34) % 1, v = Math.sin(Math.PI * u), y = lerp(84, 226, u * u); for (let m = 0; m < 5; m++) { const y1 = y - m * 9 * u; if (y1 > 84) light(218, y1, 4 - m * 0.6, GOLD, v * (0.7 - m * 0.13)); } } HELP.forEach(([x, y1], n) => { const q = cl(k * 1.6 - n * 0.12); if (q > 0) angel(lerp(x * 1.4 - 60, x, q), lerp(150, y1, q) + Math.sin(now * 1.3 + n) * 2, now + n, q, 0.36); }); // 他说：跳吧，天使会接住你
    },
    stay({ s, now }) {
      sky(0.9); highWall(now); const k = ramp(s, 0.2, 2.6), x = lerp(166, 126, k), q = 1 - ramp(s, 0.2, 2); prints((u) => [lerp(168, 130, u), 97], k, GOLD, 0.8, 0.2); descend(x, 84, ramp(s, 1.4, 4), now, HOLY, -140, 90); gold(x, 84, now, lerp(8, 10, k), 4); shade(lerp(118, 262, k), lerp(62, 70, k), lerp(1.05, 0.62, k), now, lerp(1, 0.6, k)); if (q > 0.02) HELP.forEach(([a, b], n) => angel(a, b, now + n, q, 0.36)); // 他从墙边退回来，不跳
    },
    peak({ s, now }) {
      sky(0.95); realms(now, (n) => ramp(s, 2.6 + n * 0.22, 3.8 + n * 0.22)); summit(); const P = curve([-20, 226], [10, 176], [40, 132], [72, 102]), t = 0.1 + 0.9 * ramp(s, 0, 2.8), [x, y] = P(t); prints(P, t, GOLD, 0.9, 0.07); shade(x + 40, y - 14, 0.95, now, 1); gold(x, y - 5, now, 7.6, 3); if (s > 2.6) say(x + 40, y - 14, 0.5, now, FOE, ramp(s, 2.6, 3.6), 90, 24, 0.5);
    },
    offer({ s, now }) {
      sky(0.8); realms(now, () => 1); const k = ramp(s, 0.4, 4.6); summit(); LAND.slice(0, 9).forEach(([x, y, z], n) => { for (let m = 0; m < 4; m++) { const q = (now * 0.16 + m / 4 + n * 0.11) % 1, a = lerp(x, 74, q), b = lerp(y - 80 * z, 78, q) - Math.sin(q * Math.PI) * 44; if (q < k) { if (m % 2) crown(a, b, 0.72, Math.sin(Math.PI * q)); else { ell(a, b, 3.6, 2.6); fill(`rgba(240,196,104,${Math.sin(Math.PI * q)})`); } } } }); haze(180, 70, 190 * k + 1, 110 * k + 1, k, '200,52,44'); shade(180, lerp(84, 62, k), lerp(0.95, 2, k), now, 1); say(180, 70, Math.PI, now, FOE, 1, 40, 46, 0.5); one(64, 98, GOLD, 7, 1, now); rings(64, 98, 0.7, GOLD, 2, 12, now); // 各国的金冠和金钱都飞过来，只要他拜这一下
    },
    away({ s, now }) {
      sky(0.9); const k = ramp(s, 0.2, 3), o = 1 - ramp(s, 1.4, 4.4); realms(now, () => 0.06 + 0.5 * o); summit(); descend(64, 98, ramp(s, 0.8, 3.6), now, HOLY, -140, 100); shade(lerp(180, 372, k), lerp(62, 100, k), lerp(2, 0.42, k), now, lerp(1, 0.5, k)); for (let n = 0; n < 5; n++) { const q = (now * 0.35 + n / 5) % 1; g.beginPath(); g.arc(64, 98, 20 + q * 260, -0.42, 0.42); ink(GOLD, 0.95 * (1 - q), 2); } gold(64, 98, now, lerp(7, 11, k), 3);
    },
    served({ s, now }) {
      day(0.45 * ramp(s, 1, 6)); wild(166); stones(214, 70, 5, 22); mat(200, 256, 84); haze(200, 220, 170, 80, 0.9); gold(200, 214, now, 9.4, 3); [[104, 206], [296, 206], [62, 158], [338, 158]].forEach(([x, y], n) => { const k = ramp(s, n * 0.4, 2.8 + n * 0.4); angel(lerp(200 + (x - 200) * 1.5, x, k), lerp(-60, y, k), now + n, k, 0.62); }); fade(ramp(s, 3, 5), () => { ell(172, 246, 21, 5.4); fill('#5a4430'); ink(WOOD, 1, 1.3); loaf(165, 242, 9); loaf(179, 243, 9); jar(236, 252, 28, 1); }); // 送来饼和水
    },
    arrest({ s, now }) {
      day(0.35); far(120, 0.8); ground(126, '#1d2644'); const k = ramp(s, 0.2, 2.6); box(236, 128, 160, 120, '#222c50', STONE, 1, 1.6); for (let y = 128, m = 0; y < 248; y += 17, m++) { seg(236, y, 396, y, STONE, 0.25, 0.7); for (let x = 254 - (m % 2) * 18 + 18; x < 396; x += 36) seg(x, y, x, Math.min(248, y + 17), STONE, 0.2, 0.7); } box(228, 120, 176, 9, '#46506e', STONE, 1, 1.2); box(290, 156, 58, 92, '#05070f', STONE, 1, 1.8); const d = ramp(s, 2.8, 4), jx = lerp(180, 318, k); one(jx, 222, JOHN, 8, 1, now); if (d > 0) { g.save(); g.beginPath(); g.rect(290, 156, 58 * d, 92); g.clip(); for (let n = 0; n < 4; n++) box(290 + n * 14.5, 156, 14.5, 92, n % 2 ? '#4a3626' : '#553f2b', WOOD, 0.9, 1.1); box(306, 176, 26, 16, '#05070f', WOOD, 1, 1.3); light(319, 184, 4, JOHN, 1); g.restore(); if (d > 0.95) box(282, 206, 74, 9, '#6a4e34', WOOD, 1, 1.5); } for (const e of [-1, 1]) { const x = jx + e * lerp(26, 52, ramp(s, 1.8, 2.8)); one(x, 232, FOE, 6, 1, now); seg(x + 9, 246, x + 9, 188, WOOD, 1, 2.2); path([[x + 5, 190], [x + 9, 176], [x + 13, 190]]); g.closePath(); fill('#8b98b8'); ink('236,242,255', 1, 1); if (k < 0.98) chain(jx, 226, x, 234, 5, 5, 0.55); } const P = curve([150, 262], [80, 250], [110, 170], [52, 126]), t = ramp(s, 3.2, 7.2) * 0.85; village(44, 126, 0.32, 0.8, now, 0.3); road(P, 14, 6, 0.8); prints(P, t, GOLD, 1, 0.05); const [x, y] = P(t); gold(x, y - 7, now, lerp(9, 6.6, t), 3); // 木门关上，他转身往北去
    },
    capern({ s, now }) {
      relief('#1c2745', (x, y) => Math.abs(x - 268) < 84 && Math.abs(y - 156) < 100); harp(268, 156, 1.02, now); village(66, 214, 0.42, 0.6, now, 0.4); const P = curve([80, 222], [120, 170], [150, 90], [232, 66]), t = 0.05 + 0.95 * ramp(s, 0.2, 5), z = ramp(s, 4.4, 6.6); road(P, 10, 10, 0.9); village(236, 60, 0.4, 0.3 + 0.7 * z, now, 0.8); haze(236, 48, 100 * z + 1, 70 * z + 1, z); prints(P, t, GOLD, 1, 0.045); const [x, y] = P(t); gold(x, y - 5, now, 7.6, 3); for (const [a, b] of [[290, 110], [250, 150], [276, 200]]) boat(a, b, 0.22, 0, { sail: 0 }); // 从山里的拿撒勒，搬到湖边的小镇
    },
    places({ s, now }) {
      // 地图：湖、河、沿海的路。念到一个地名，亮一块地方
      g.fillStyle = '#121a34'; g.fillRect(L, -400, R - L, 1100); const Z = [[[[92, 150], [130, 120, 190, 128], [222, 150, 206, 190], [160, 216, 110, 204], [78, 184, 92, 150]], 0], [[[160, 20], [210, 6, 232, 44], [236, 84, 214, 122], [178, 124, 158, 108], [140, 60, 160, 20]], 1], [[[290, 40], [340, 24, 392, 60], [420, 150, 384, 240], [340, 262, 290, 236], [300, 200, 296, 170], [316, 120, 290, 40]], 3], [[[62, 26], [100, 4, 146, 20], [140, 70, 128, 112], [96, 122, 70, 108], [54, 66, 62, 26]], 4]], K1 = (n) => ramp(s, 0.2 + n * 1.3, 1.6 + n * 1.3); for (const [P, n] of Z) { const k = K1(n); shape(P); g.closePath(); fill(`rgb(${Math.round(lerp(28, 122, k))},${Math.round(lerp(38, 100, k))},${Math.round(lerp(68, 74, k))})`); ink(k > 0.1 ? GOLD : PALE, 0.4 + 0.6 * k, 1.4); } shape([[L, -200], [50, -100, 40, 20], [34, 120, 44, 200], [40, 260, 20, 400], [L, 400]]); g.closePath(); fill('#1d4474'); ink(LAMP, 0.9, 1.4); for (const Q of [[[248, 18], [256, 44, 250, 66]], [[258, 142], [276, 180, 258, 214], [262, 250, 256, 320]]]) { shape(Q); ink('60,120,180', 1, 5); } harp(256, 104, 0.52, now); const r = K1(2), P = (q) => [lerp(230, 40, q) + Math.sin(q * 8) * 13, lerp(108, 224, q) + Math.sin(q * 11 + 1) * 8]; road((q) => P(q * r), 9, 13, r); for (let q = 0.03, n = 0; q < r; q += 0.05, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.4 : -2.4), 2.2, 1.5); fill('rgb(255,236,186)'); } for (const [x, y, n] of [[150, 176, 0], [192, 64, 1], [350, 130, 3], [102, 70, 4], [346, 206, 3], [120, 194, 0]]) { const k = K1(n); village(x, y + 6, 0.2, k, now, n * 0.2); haze(x, y, 44 * k + 1, 30 * k + 1, k); }
    },
    risen({ s, now }) {
      const k = ramp(s, 0.2, 5.6), y0 = lerp(176, 84, k); g.fillStyle = '#060914'; g.fillRect(L, -400, R - L, 1100); K.dawn(0.75 * k); haze(200, 120, 460 * k + 1, 260 * k + 1, 1.1 * k); haze(200, y0, 200 * k + 1, 150 * k + 1, k, HOLY); for (let n = 0; n < 3; n++) ring(200, y0, 30 + n * 17 + Math.sin(now + n) * 2, GOLD, k * (0.8 - n * 0.22), 1.5); one(200, y0, GOLD, lerp(6, 21, k), k, now); shape([[L, 150], [-60, 90, 40, 116], [120, 150, 200, 158], [280, 150, 350, 112], [470, 80, R, 146], [R, 700], [L, 700]]); g.closePath(); fill(`rgb(${Math.round(lerp(8, 40, k))},${Math.round(lerp(11, 44, k))},${Math.round(lerp(24, 74, k))})`); ink(k > 0.3 ? GOLD : STONE, 0.4 + 0.5 * k, 1.4); for (let n = 0; n < 44; n++) { const [a, b, c] = seed(n, 21), x = L + ((n * 0.618 + a * 0.03) % 1) * 1240, y = 186 + b * 80, q = cl(k * 1.9 - Math.abs(x - 200) / 420 - c * 0.2); one(x, y, q > 0.3 ? LAMP : '96,106,142', lerp(4, 5.6, q), lerp(0.55, 1, q), now); if (q > 0.3) { const t = Math.atan2(y0 - y, 200 - x); seg(x + Math.cos(t) * 8, y + Math.sin(t) * 8, x + Math.cos(t) * 16, y + Math.sin(t) * 16, GOLD, q, 1.4); } } // 黑暗的山谷里，大光升起来，一点一点照到人
    },
    preach({ s, now }) {
      day(0.55); lake(now, 118, 168); const k = ramp(s, 0.6, 5.4); gate(322, lerp(178, 226, k), lerp(0.24, 0.86, k), lerp(0.2, 1, k), now); gold(84, 214, now, 9.6, 3); say(84, 214, 0, now, GOLD, 1, 60, 16, 0.6); for (let n = 0; n < 15; n++) { const [a, b] = seed(n, 31), q = ramp(s, 1.4 + n * 0.1, 3 + n * 0.1), x = 136 + (n % 8) * 14 + a * 8 + q * 12, y = 212 + Math.floor(n / 8) * 24 + b * 12, e = lerp(-1, 1, q); one(x, y, LAMP, 4.6, 1, now); for (let m = 1; m < 3; m++) { ell(x - e * (5 + m * 4), y + 6, 1.4, 0.9); fill(`rgba(${LAMP},0.7)`); } } // 众人回过头，朝那扇开着的门
    },
    shore({ s, now }) {
      day(0.6); far(92, 0.9); g.fillStyle = '#1f2945'; g.fillRect(L, 98, R - L, 600); const S = () => { shape([[L, 98], [R, 98], [R, 150], [420, 150, 330, 176], [250, 206, 150, 208], [40, 214, -60, 262], [L, 300]]); g.closePath(); }; S(); fill('#24507e'); ink(LAMP, 0.95, 1.6); g.save(); S(); g.clip(); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 20], x = L + a * 1240 + Math.sin(now * 0.6 + n) * 5, y = 102 + b * 110; seg(x - 10 - c * 14, y, x + 10 + c * 14, y, LAMP, 0.4, 0.9); } g.restore(); for (const [x, y, k] of [[90, 140, 0.36], [230, 122, 0.24], [300, 142, 0.3]]) boat(x, y, k, Math.sin(now + x) * 0.03, { sail: x < 200 ? 1 : 0 }); village(352, 180, 0.34, 0.9, now, 0.5); const P = curve([-40, 282], [80, 226], [240, 240], [342, 192]), t = 0.1 + ramp(s, 0, 7) * 0.7, [x, y] = P(t); prints(P, t, GOLD, 1.2, 0.035); gold(x, y - 8, now, 9.4, 3); tufts(236, 50, now, 26);
    },
    cast({ s, now }) {
      day(0.6); lake(now, 104, 224); boat(118, 170, 0.95, Math.sin(now * 0.9) * 0.015, { sail: 0, people: () => { one(14, -22, JOHN, 7, 1, now); one(-16, -22, LAMP, 6.4, 1, now); } }); const t = cl((s - 0.8) / 2.6), fly = Math.sin(t * Math.PI), land = ramp(s, 3.4, 6), x = lerp(150, 282, ramp(s, 0.8, 3.2)), y = lerp(146, 170, t) - fly * 66, r = lerp(8, 60, ramp(s, 0.8, 2.7)); if (land < 0.05) castNet(x, y, r, lerp(0.9, 0.42, t), (1 - t) * 0.5); else { for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; ell(282, 172, 60 + q * 34, 23 + q * 13); ink(LAMP, 0.85 * (1 - q), 1.3); } castNet(282, 172 + land * 5, 60, 0.38, 0, 1 - land * 0.35); } shape([[136, 150], [lerp(150, 210, t), y - 6, x, y]]); ink(NET, 0.95, 1.2); const [a, b] = walk((q) => [lerp(-60, 74, q), 254], ramp(s, 0, 6.6), GOLD, 9, now, { gap: 0.08 }); rings(a, b, 0.8, GOLD, 3, 14, now);
    },
    fishers({ s, now }) {
      // 网撒在夜里的田野上，把散开的人一点点聚拢来
      sky(0.8); far(84, 0.8); g.fillStyle = '#17203d'; g.fillRect(L, 90, R - L, 600); tufts(110, 170, now, 70); for (const [x, y, k] of [[40, 124, 0.32], [364, 124, 0.34]]) village(x, y, k, 0.5, now, k); const o = ramp(s, 0.4, 2.8), c = ramp(s, 3, 6.6), r = lerp(20, 150, o) - 44 * c, cy = 200; haze(200, cy, r * 1.1, r * 0.6, 0.5 + 0.5 * c); castNet(200, cy, r, 0.42, 0, o); for (let n = 0; n < 30; n++) { const [a, b] = seed(n, 41), t = a * TAU, q = Math.sqrt(b), w = lerp(168, 92, c), x = 200 + Math.cos(t) * q * w, y = cy + Math.sin(t) * q * w * 0.4; one(x, y, LAMP, lerp(4, 5, c), lerp(0.7, 1, c), now); if (c > 0.4) ring(x, y, 8.6, GOLD, c * 0.9, 1); } for (const e of [-1, 1]) { const x = 200 + e * lerp(150, 172, c), y = 236; shape([[x, y], [200 + e * (r + 18), y + 8, 200 + e * r * 0.94, cy + r * 0.14]]); ink(NET, o, 1.6); shape([[x, y], [200 + e * (r + 6), y + 20, 200 + e * r * 0.6, cy + r * 0.34]]); ink(NET, o, 1.4); one(x, y, e < 0 ? JOHN : LAMP, e < 0 ? 7.6 : 7, 1, now); } gold(200, 84, now, 9.4, 3);
    },
    drop({ s, now }) {
      day(0.6); lake(now, 108, 186); boat(96, 168, 0.8, Math.sin(now * 0.9) * 0.015, { sail: 0 }); pile(128, 228, 34); castNet(76, 212, 40, 0.28); for (let n = 0; n < 4; n++) slim(62 + n * 18, 214 + (n % 2) * 6, 0.6, n * 1.3 + now * 2); const P = curve([110, 236], [190, 270], [280, 246], [440, 196]), t = ramp(s, 0.2, 6.4); road((q) => { const [x, y] = P(q); return [x, y + 5]; }, 16, 9, 0.5); const [x, y] = walk(P, 0.34 + t * 0.44, GOLD, 9, now, { gap: 0.04, t0: 0.02 }); rings(x, y, 0.8, GOLD, 3, 14, now); const u = ramp(s, 0.8, 5); walk((q) => { const [a, b] = P(q); return [a, b - 5]; }, 0.03 + u * 0.63, JOHN, 7.4, now, { t0: 0.02 }); walk((q) => { const [a, b] = P(q); return [a, b + 8]; }, 0.01 + u * 0.56, LAMP, 6.6, now, { t0: 0.01 }); // 网和鱼丢在岸上，人已经走了
    },
    mend({ s, now }) {
      day(0.6); lake(now, 104, 220); boat(262, 188, 1.4, Math.sin(now * 0.8) * 0.01, { sail: 0, people: () => { one(-30, -24, WOOD, 6, 1, now); one(4, -23, LAMP, 5.2, 1, now); one(28, -23, LAMP, 5.2, 1, now); } }); const N = (u, v) => [lerp(212, 322, u) + Math.sin(v * 3 + now * 0.7) * 2, 172 + v * 62 + Math.sin(u * 9 + now * 0.4) * 3 * v], hole = [[0.24, 0.5], [0.55, 0.6], [0.82, 0.42]], open = (n) => 1 - ramp(s, 1 + n * 1.7, 2.4 + n * 1.7); g.save(); g.beginPath(); g.rect(L, -400, R - L, 1200); hole.forEach(([u, v], n) => { const [x, y] = N(u, v); g.ellipse(x, y, 12 * open(n) + 0.01, 10 * open(n) + 0.01, 0, 0, TAU, true); }); g.clip('evenodd'); for (let i = -6; i <= 18; i++) for (const d of [-1, 1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) { const u = i / 14 + d * v * 0.42; if (u >= -0.001 && u <= 1.001) pts.push(N(u, v)); } if (pts.length > 1) { path(pts); ink(NET, 0.9, 1.1); } } g.restore(); path(Array.from({ length: 21 }, (_, n) => N(n / 20, 1))); ink(NET, 1, 1.7); for (let n = 0; n <= 10; n++) { const [x, y] = N(n / 10, 1); ell(x, y + 2, 2.2, 2.2); fill('#7b8292'); ink(STONE, 1, 0.8); } // 船舷上搭着网，破洞一个个补好
      const [x, y] = walk((q) => [lerp(-60, 112, q), 254], ramp(s, 0.6, 5), GOLD, 9, now, { gap: 0.08 }); rings(x, y, 0.8, GOLD, 3, 14, now); one(x - 28, y + 3, JOHN, 6.6, 1, now); one(x - 48, y - 2, LAMP, 6, 1, now); if (s > 4.8) say(x, y, -0.5, now, GOLD, ramp(s, 4.8, 5.6), 90, 16, 0.45);
    },
    leave({ s, now }) {
      day(0.6); lake(now, 104, 196); const k = ramp(s, 0.4, 6), dx = lerp(0, 50, k); boat(286 + dx, 164, lerp(1.1, 0.8, k), Math.sin(now * 0.8) * 0.012, { sail: 0, people: () => one(-8, -23, WOOD, 6.4, 1, now) }); pile(300 + dx * 0.4, 222, 26); const P = curve([262, 188], [230, 250], [160, 232], [-30, 250]); road((q) => { const [x, y] = P(q); return [x, y + 5]; }, 10, 20, 0.5); const [x, y] = walk(P, 0.42 + k * 0.36, GOLD, 9, now, { gap: 0.04, t0: 0.3 }); rings(x, y, 0.8, GOLD, 3, 14, now); for (const [a, c, r, e] of [[0.33, JOHN, 7, -4], [0.28, LAMP, 6.4, 7], [0.04, LAMP, 6.6, -4], [0, LAMP, 6.4, 6]]) walk((q) => { const [m, n] = P(q); return [m, n + e]; }, a + k * (a > 0.1 ? 0.36 : 0.54), c, r, now, { t0: 0.02 }); // 船上只剩老父亲一个
    },
    teach({ s, now }) {
      const k = ramp(s, 0.4, 2.4); hall(now, 0.4 + 0.6 * k); pews((x, y, n) => { const q = ramp(s, 1.4 + (n % 9) * 0.18, 2.8 + (n % 9) * 0.18); one(x, y, LAMP, 4.6, lerp(0.6, 1, q), now); }); gold(206, 204, now, 10, 3); say(206, 204, -1.57, now, GOLD, k, 80, 18, 1.1); [[84, 240], [140, 256], [268, 256], [322, 240]].forEach(([x, y], n) => { const w = ramp(s, 2.8 + n * 0.8, 4 + n * 0.8); if (w > 0 && w < 1) seg(206, 208, lerp(206, x, w), lerp(208, y, w), GOLD, 1, 1.6); haze(x, y, 34 * w + 1, 28 * w + 1, w); ill(x, y, 7.4, now, w); if (w > 0.5) ring(x, y, 12, GOLD, w, 1.1); }); // 讲着讲着，地上的病人一个个好了
    },
    fame({ s, now }) {
      sky(0.7); shape([[L, 110], [-120, 60, -20, 86], [40, 62, 84, 58], [130, 26, 176, 36], [206, 14, 250, 24], [290, 24, 324, 50], [400, 62, 500, 92], [660, 60, R, 108], [R, 700], [L, 700]]); g.closePath(); fill('#1a2342'); ink(STONE, 0.9, 1.4); for (const P of [[[120, 42], [148, 30, 176, 36], [168, 44, 150, 41], [138, 48, 120, 42]], [[186, 34], [216, 18, 250, 24], [286, 27, 304, 40], [270, 34, 252, 42], [236, 34, 218, 40], [204, 32, 186, 34]], [[206, 50], [226, 46, 240, 54], [224, 56, 206, 50]], [[262, 48], [276, 44, 288, 54], [274, 56, 262, 48]]]) { shape(P); g.closePath(); fill('#c9d4ee'); ink(LAMP, 0.8, 0.8); } for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 60], x = L + a * 1240, y = 110 + b * 180; shape([[x - 18 - c * 14, y], [x, y - 9 - c * 7, x + 18 + c * 14, y]]); ink(PALE, 0.24, 0.9); } harp(206, 256, 0.4, now); const C0 = [190, 216]; [[100, 200], [306, 198], [60, 158], [150, 156], [252, 156], [350, 160], [40, 114], [116, 112], [300, 112], [372, 116], [200, 104], [-60, 140], [-150, 180], [470, 146], [560, 190], [-260, 130], [680, 150]].forEach(([x, y], n) => { const d = Math.hypot(x - C0[0], (y - C0[1]) * 1.3), k = ramp(s, 0.2 + d * 0.026, 1.6 + d * 0.026); if (k > 0.02) { const P = (q) => [lerp(C0[0], x, q) + Math.sin(q * Math.PI) * (n % 2 ? 9 : -9), lerp(C0[1], y - 6, q)], q = (now * 0.24 + n * 0.13) % 1; path(Array.from({ length: 13 }, (_, m) => P((m / 12) * k))); ink(GOLD, 0.7, 1.3); if (q < k) { const [a, b] = P(q); ell(a, b, 2.2, 2.2); fill('rgb(255,236,190)'); } } village(x, y, 0.26, 0.1 + 0.9 * k, now, n * 0.07); haze(x, y - 6, 40 * k + 1, 28 * k + 1, k); }); village(C0[0], C0[1], 0.24, 1, now, 0.4); gold(C0[0], C0[1] - 4, now, 7.4, 3); // 消息从湖边往北，一直传到雪山那边
    },
    bring({ s, now }) {
      day(0.5); lake(now, 104, 140); gold(200, 178, now, 10, 4); [[-1, 232, 0], [1, 236, 0.4], [-1, 262, 1], [1, 266, 1.3]].forEach(([e, y, d], n) => { const k = ramp(s, d * 0.7, 4.4 + d), x = 200 + e * lerp(215, [82, 90, 44, 50][n], k); if (n < 2) pallet(x, y, 36); ill(x, y - 6, 6.8, now, 0); for (const q of n < 2 ? [-40, 40] : [-15, 15]) one(x + q, y - 5, LAMP, 5.2, 1, now); }); for (let n = 0; n < 14; n++) { const [a, b] = seed(n, 51), e = n % 2 ? 1 : -1, x = 200 + e * lerp(250 + a * 60, 62 + (n >> 1) * 19, cl(ramp(s, 0, 6.4) * 1.3 - a * 0.3)), y = 188 + b * 22; if (n % 7 === 3) { haze(x, y, 24, 20, 0.8, '200,52,44'); for (let m = 0; m < 5; m++) { const c = now * 2 + m * 1.3; ell(x + Math.cos(c) * 11, y + Math.sin(c * 1.3) * 9, 3, 3); fill('#3a0e18'); ink(FOE, 0.8, 0.9); } } ill(x + (n % 7 === 5 ? Math.sin(now * 14) * 3 : 0), y, 6, now, 0); } // 躺着的、发抖的、被黑影缠着的，都送到他跟前
    },
    healed({ s, now }) {
      day(0.5 + 0.2 * ramp(s, 0, 5)); lake(now, 104, 140); const r = ramp(s, 0.2, 4.6) * 330; haze(200, 190, r + 1, r * 0.5 + 1, 0.9); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; ell(200, 186, 20 + q * 210, 10 + q * 90); ink(GOLD, 0.95 * (1 - q), 1.7); } gold(200, 178, now, 11, 4); [[118, 232], [290, 236], [156, 262], [250, 266]].forEach(([x, y], n) => { const w = cl((r - Math.hypot(x - 200, y - 178)) / 50); if (n < 2) pallet(x, y, 36, 1); ill(x, lerp(y - 6, y - (n < 2 ? 27 : 14), w), 6.8, now, w); for (const q of n < 2 ? [-40, 40] : [-15, 15]) one(x + q, y - 5, LAMP, 5.2, 1, now); }); for (let n = 0; n < 14; n++) { const [, b] = seed(n, 51), e = n % 2 ? 1 : -1, x = 200 + e * (62 + (n >> 1) * 19), w = cl((r - Math.abs(x - 200)) / 50), y = 188 + b * 22 - Math.abs(Math.sin(now * 3 + n)) * 6 * w; ill(x, y, 6, now, w); if (w > 0.5) ring(x, y, 10, GOLD, w, 1.1); } // 光过去，灰的一个个亮了，躺着的起来了
    },
    crowds({ s, now }) {
      // 五个地方的人往湖边来：加利利、湖东的十城、耶路撒冷、犹太、约旦河那一边
      relief(); { const J = [[242, 112], [252, 150, 236, 186], [226, 220, 240, 260], [240, 300, 238, 400]]; shape(J); ink(LAMP, 0.8, 8); shape(J); ink('50,104,160', 1, 5.6); } harp(238, 74, 0.5, now); const D = [180, 74]; [[60, 52, 0], [356, 74, 1], [96, 250, 2], [42, 176, 0], [352, 206, 0]].forEach(([x, y, kind], m) => { if (kind === 2) jerusalem(x, y + 6, 0.3, now); else if (kind === 1) for (let n = 0; n < 10; n++) village(x - 40 + (n % 5) * 20, y - 6 + Math.floor(n / 5) * 22, 0.1, 1, now, n * 0.1); else village(x, y + 6, 0.34, 0.9, now, m * 0.2); const P = curve([x, y], [lerp(x, D[0], 0.3), y - (m === 1 ? 60 : 10)], [lerp(x, D[0], 0.75), lerp(y, D[1], 0.6) - (m === 1 ? 56 : 0)], [D[0] + (m - 2) * 7, D[1] + 10 + (m % 2) * 7]); road(P, 5, 7, 0.6); for (let n = 0; n < 12; n++) { const u = ramp(s, 0, 7.4) * 1.5 - n * 0.055, [a, b] = P(cl(Math.min(u, 0.95 - n * 0.05))); if (u > 0) one(a, b + (n % 2) * 5 - 2, LAMP, 3.7, 1, now); } }); haze(D[0], D[1], 90, 60, 1); gold(D[0], D[1], now, 9, 3);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
