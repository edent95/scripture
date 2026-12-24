// 《道德经》第 74 章的画面：高台上的大铜斧，影子盖到大家身上，也没有人躲；有灯有热饭的人家，虚线的斧影一来就赶快回到灯旁边；抢了粮食的人被绳子围住，带进关上的大门；秋天自己落下来的树叶；大木匠一斧一斧削平的木头；抢过斧头乱砍、伤到自己的人。没有情节，只画经文说的关系；讲杀人只画斧头、影子和关上的门，不画受刑的人，不画血。
// 和前面各章同一套说法：百姓 = 蓝白光点，王 = 紫光，在高台上；作乱、硬来的人 = 橙色；虚线 = 假如、没有真的发生（第 14、15、29 章）；往哪里看 = 从光点照出去的一小片光。
// 这一章自己的说法：杀人的权力 = 一把立着的大铜钺；专管杀的天 = 到了时候自己落下来的叶子；大木匠 = 大一点的蓝白光。共用的布景在第 72 章的 way(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, HOT, KING, RED, WARM } from './tao-te-ching-30.js';
import { START0, folk, way } from './tao-te-ching-72.js';

export const BEATS = [
  { at: '为什么还拿死来吓唬他们', set: 'threat', dur: 7.5, p: {} },
  { at: '假如让百姓一直怕死', set: 'suppose', dur: 7.5, p: {} },
  { at: '作恶捣乱的人', set: 'gate', dur: 8, p: {} },
  { at: '总有专管杀的', set: 'autumn', dur: 8, p: {} },
  { at: '替专管杀的去杀', set: 'craft', dur: 8.5, p: {} },
  { at: '很少有不伤到自己手的', set: 'hurt', dur: 7.5, p: {} },
];
const START = START0(BEATS);
const POOR = folk(7401, 15, 14, 206, 206, 264, 27), POORFAR = folk(7403, 9, -400, -30, 206, 264, 44);
const CHIPS = (() => { const q = seeded(7411); return Array.from({ length: 34 }, () => [q(), 246 + q() * 18, q() * TAU, 3 + q() * 4, q()]); })();
const DENTS = [[112, 13, 12], [146, 24, 17], [176, 10, 13], [206, 27, 20], [240, 14, 15], [268, 20, 14]];

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, haze, dashed, fade, man, shape, box, shade, house, gaze, field, ground, tufts, tree, bush, terrace, king, pot, sack, lamp, meal, sides, tread } = K;
  /** 大铜钺：柄脚在 (x, y)，刃朝左。line 只画轮廓 */
  const yue = (x, y, h, { rot = 0, line = false } = {}) => at(x, y, rot, () => { const z = h / 100; g.scale(z, z); const blade = () => { g.beginPath(); g.moveTo(3, -92); g.lineTo(-22, -96); g.quadraticCurveTo(-36, -104, -48, -112); g.quadraticCurveTo(-68, -76, -48, -40); g.quadraticCurveTo(-36, -48, -22, -56); g.lineTo(3, -60); g.closePath(); }; if (line) { path([[-3, 0], [-3, -106], [3, -106], [3, 0]]); g.closePath(); ink(PALE, 0.95, 1.8); blade(); ink(PALE, 0.95, 1.8); return; }
    box(-3, -106, 6, 106, '#5b3a2e', CLAY, 1, 1.4); blade(); fill('#4d7a68'); ink(BRONZE, 1, 2); g.beginPath(); g.moveTo(-43, -104); g.quadraticCurveTo(-59, -76, -43, -48); ink('232,250,236', 0.95, 2); ell(-23, -76, 8, 8); fill('#14203f'); ink(BRONZE, 1, 1.5); for (const d of [-92, -60]) seg(-18, d, 3, d + (d < -80 ? 2 : -2), BRONZE, 0.8, 1.2); for (const d of [-86, -76, -66]) seg(-5, d, 5, d + 4, RED, 1, 2.4); });
  /** 铜钺躺在地上的影子：柄脚在 (x, y)，往左伸，k 伸多长 */
  const cast = (x, y, k, a = 1, ghost = false) => { if (k <= 0.02) return; const m = ([u, v]) => [x + v * 2.3 * k, y - u * 0.8]; const h = [[-3, 0], [-3, -106], [4, -106], [4, 0]].map(m), b = [[3, -92], [-22, -96], [-36, -104], [-48, -112], [-58, -94], [-61, -76], [-58, -58], [-48, -40], [-36, -48], [-22, -56], [3, -60]].map(m); for (const q of [h, b]) { path(q); g.closePath(); fill(ghost ? `rgba(4,7,18,${0.75 * a})` : `rgba(92,20,38,${0.85 * a})`); } path(b); g.closePath(); if (ghost) dashed(() => ink(PALE, 0.8 * a, 1.5), [5, 4]); else ink(RED, 0.7 * a, 1.4); };
  /** 木匠的斧头：手在 (x, y) */
  const axe = (x, y, rot, z = 1) => at(x, y, rot, () => { g.scale(z, z); seg(0, 6, 0, -34, CLAY, 1, 3.6); g.beginPath(); g.moveTo(4, -35); g.lineTo(-9, -35); g.lineTo(-20, -44); g.quadraticCurveTo(-28, -30, -20, -16); g.lineTo(-9, -25); g.lineTo(4, -25); g.closePath(); fill('#7f9a90'); ink(BRONZE, 1, 1.6); g.beginPath(); g.moveTo(-19, -41); g.quadraticCurveTo(-25, -30, -19, -19); ink('240,252,244', 0.95, 1.6); });
  /** 架子上的木头。done 削平到哪里（0..1） */
  const timber = (done, ruin = 0) => { shade(200, 252, 140, 8); for (const x of [104, 296]) { box(x - 17, 205, 34, 46, '#3f3036', CLAY, 1, 1.6); for (const d of [-8, 0, 8]) seg(x + d, 209, x + d + 1, 247, CLAY, 0.45, 1); } const cut = lerp(76, 324, done);
    g.beginPath(); g.moveTo(cut, 176); for (let x = cut; x <= 324; x += 8) g.lineTo(x, 175 + Math.sin(x * 0.19) * 2.4); g.lineTo(326, 208); for (let x = 324; x >= cut; x -= 8) g.lineTo(x, 208 + Math.sin(x * 0.23) * 1.8); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.6); for (let n = 0; n < 24; n++) { const x = 82 + n * 10.4; if (x > cut + 3) seg(x, 181 + (n % 3) * 8, x + 9, 183 + (n % 3) * 8, CLAY, 0.55, 1.2); }
    if (cut > 78) { const top = [[76, 180]]; if (ruin) for (const [n, [x, d, w]] of DENTS.entries()) { const k = ramp(ruin * DENTS.length, n, n + 0.4); if (k > 0) top.push([x - w / 2, 180], [x - 2, 180 + d * k * 0.8], [x + 3, 180 + d * k * 0.6], [x + w / 2 + 2, 180]); } top.push([cut, 180], [cut, 205], [76, 205]); path(top); g.closePath(); fill('#a98459'); ink(WARM, 1, 1.6); for (const y of [199]) seg(78, y, cut - 2, y, '110,76,48', 0.8, 1); }
    ell(326, 192, 6, 16); fill('#a2806a'); ink(CLAY, 1, 1.4); for (const r of [3.6, 1.6]) { ell(326, 192, r, r * 2.6); ink(CLAY, 0.8, 0.9); } };

  return {
    // 高台上的铜钺，影子盖过来，没有人躲
    threat({ s, now, half }) {
      field(180, half); const k = ramp(s, 0.6, 4.2); sides(190, 1.1); haze(300, 130, 130, 0.5, RED, 1); shade(300, 226, 88, 8);
      // 影子躺在地上
      cast(262, 214, k);
      terrace(300, 224, 1.12, now, 0); yue(306, 166, 104); king(334, 152, 9.5, 0.85 + 0.15 * Math.sin(now * 5) * ramp(s, 4, 5)); if (k > 0.9) gaze(334, 152, Math.PI - 0.35, 60, 0.6, KING);
      for (const [x, y, o] of [...POORFAR, ...POOR]) { if (Math.abs(x - 200) > half + 20) continue;  gaze(x, y, Math.atan2(160 - y, 320 - x), 32, 0.6 * ramp(s, 3.6, 5)); man(x, y, 5.6); }
      for (const [x, y] of [[34, 276], [96, 280], [158, 277], [220, 281], [-80, 278], [-210, 280]]) pot(x, y, 24, 0, PALE);
    },
    // 假如日子过得好：虚线的斧影一过来，人就赶快回到灯旁边
    suppose({ s, now, half }) {
      field(178, half); const come = ramp(s, 1.4, 5), H = [[-250, 1.3], [-110, 1.3], [58, 1.34], [186, 1.34], [314, 1.34], [470, 1.3], [620, 1.3]]; dashed(() => yue(lerp(470, 268, come), 164, 112, { line: true, rot: lerp(0.3, -0.12, come) }), [5, 4]);
      const sx = lerp(430, 210, come); cast(sx + 150, 232, 1, 0.95 * come, true);
      for (const [n, [x, z]] of H.entries()) { house(x, 220, z, 1); haze(x + 10, 206, 46, 0.65); if (x < 0 || x > 400) continue; lamp(x - 36, 216, 0.95, now, 1); meal(x - 54, 238, 0.8, now); for (const [d, y0, b] of [[-14, 262, 2.1], [18, 254, 2.5], [40, 266, 2.9]]) { const u = ramp(s, b - (n - 2) * 0.2 + 0.3, b - (n - 2) * 0.2 + 2.2), X = x + lerp(d, 6 + d * 0.32, u), Y = lerp(y0, 213 + Math.abs(d) * 0.1, u); man(X + Math.sin(now * 1.3 + d) * 3 * (1 - u), Y, lerp(5.8, 4.8, u)); } }
    },
    // 推倒罐子抢粮食的人，被绳子围住，带进大门，门关上
    gate({ s, now, half }) {
      field(184, half); const rope = ramp(s, 1, 2.6), go = ramp(s, 2.8, 5.4), shut = ramp(s, 5.6, 7); for (const [x, z] of [[-280, 1], [-140, 0.9], [52, 0.72], [108, 0.62], [540, 1], [680, 0.9]]) house(x, 192, z);
      // 门：夯土墙中间一道木门
      K.wall(214, 128, 232, 1); box(258, 132, 12, 100, '#4b3831', CLAY, 1, 1.5); box(354, 132, 12, 100, '#4b3831', CLAY, 1, 1.5); box(246, 122, 132, 14, '#4b3831', CLAY, 1, 1.6); box(270, 142, 84, 90, '#05070f', CLAY, 1, 2);
      const X = lerp(136, 312, go), Y = lerp(216, 218, go), a = 1 - ramp(s, 5, 6); fade(a, () => { sack(X + 13, Y + 8, 0.6); light(X, Y, 7, HOT, 1); for (let n = 0; n < 2; n++) { ell(X + 3, Y + 1 + n * 5, 23, 8, 0, 0, TAU * rope); ink(CLAY, 1, 2.6); } }); if (go > 0 && a > 0.1) fade(a, () => { path([[X + 26, Y + 2], [lerp(X + 60, 318, 0.4), Y - 1], [330, 196]]); ink(CLAY, 1, 2.4); });
      for (const e of [-1, 1]) { const w = lerp(10, 42, shut), x0 = e < 0 ? 270 : 354 - w; box(x0, 142, w, 90, '#5b3a2e', CLAY, 1, 1.6); for (let n = 1; n < 4; n++) seg(x0 + (w * n) / 4, 143, x0 + (w * n) / 4, 231, CLAY, 0.5, 1); for (const y of [160, 214]) seg(x0 + 1, y, x0 + w - 1, y, BRONZE, 0.9, 2.6); } if (shut > 0.95) { box(296, 184, 32, 8, '#8a6a4a', CLAY, 1, 1.4); }
      for (const [x, y, r, z] of [[92, 252, 1.5, 0.95], [148, 258, -1.45, 0.85], [66, 248, 0, 0.8]]) { shade(x, y + 1, 18, 4); at(x, y, r, () => pot(0, 0, 27 * z, r ? 0 : 0.7, CLAY)); } for (let n = 0; n < 20; n++) K.grain(104 + ((n * 17) % 40), 254 + ((n * 7) % 11), n);
      [[30, 236], [38, 262], [186, 262], [206, 244], [222, 266], [262, 256], [300, 266], [350, 254], [382, 262]].forEach(([x, y], n) => { const back = 9 * ramp(s, 2.6 + (n % 3) * 0.2, 4); gaze(x, y, Math.atan2(Y - y, X - x), 34, 0.6 * (1 - 0.6 * shut)); man(x + (x < X ? -1 : 1) * back * (x > 230 ? 0 : 1), y, 5.6); });
    },
    // 秋天，叶子到了时候自己落下来
    autumn({ s, now, half }) {
      sky(); K.moon(84, 58, 1); hills(196, L, R, 0.8); ground(196); tufts(210, 290, half); for (const [x, z] of [[-60, 1.3], [-200, 1.1], [-330, 1.4], [470, 1.3], [600, 1.1], [730, 1.3]]) tree(x, 226, z, now, { leaf: '214,150,84', fall: 0.5 }); const f = ramp(s, 0.6, 8) * 0.86; shade(210, 246, 92, 8); tree(210, 244, 1.86, now, { leaf: '226,160,86', fall: f, sway: 2.2 });
      for (let n = 0; n < 9; n++) { const u = (now * 0.13 + n * 0.37) % 1, x = 120 + ((n * 61) % 180) + Math.sin(u * 9 + n) * 16, y = 96 + u * 148; ell(x, y, 7, 4, u * 9 + n); fill(`rgba(236,176,96,${Math.sin(Math.PI * u)})`); }
      king(362, 226, 8.5); gaze(362, 226, -2.6, 62, 0.6, KING); at(338, 266, 1.45, () => axe(0, 0, 0, 0.8)); for (const [x, y] of [[62, 248], [88, 262], [118, 256], [276, 264]]) { gaze(x, y, Math.atan2(130 - y, 210 - x), 40, 0.5); man(x, y, 5.6); }
    },
    // 大木匠把木头削平；王走过来，把斧头拿走
    craft({ s, now, half }) {
      field(184, half); sides(194, 1.1); const work = ramp(s, 0.2, 4.4) , take = ramp(s, 5, 6.4), come = ramp(s, 3.8, 5.2), done = work * 0.62, cx = lerp(76, 324, done); timber(done);
      for (const [u, y, r, z, o] of CHIPS) if (u * 0.62 < done) { const x = lerp(76, 324, u * 0.62) + (o - 0.5) * 30; at(x, y - 4, r, () => { g.beginPath(); g.arc(0, 0, z, 0.3, 3.4); ink(WARM, 0.95, 2); }); }
      const mx = lerp(cx + 12, 168, take), my = lerp(146, 236, take), kx = lerp(400, 268, come), ky = 142, sw = 0.5 + 0.5 * Math.sin(now * 6.5), busy = 1 - ramp(s, 4.2, 4.6); if (busy > 0.2 && sw < 0.3) for (let n = 0; n < 4; n++) { at(cx + 4 + n * 5, 168 - n * 5, n, () => { g.beginPath(); g.arc(0, 0, 3.4, 0.3, 3.2); ink(WARM, 1, 1.8); }); }
      haze(kx, ky, 40, 0.5, KING); light(kx, ky, 9.5, KING, 1); haze(mx, my, 48, 0.55, LAMP); man(mx, my, 9.5); axe(lerp(cx + 16, kx - 14, take), lerp(146, 146, take), lerp(lerp(-1, -0.1, sw) * busy - 0.5 * (1 - busy), 0.35, take), 1.15); if (take > 0.95) gaze(mx, my, -0.5, 54, 0.6); for (const [x, y] of [[140, 264], [222, 266], [320, 264]]) man(x, y, 5.4);
    },
    // 抢过斧头乱砍：木头坑坑洼洼，斧头弹回来伤到自己
    hurt({ s, now, half }) {
      field(184, half); sides(194, 1.1); const cut = ramp(s, 0, 3.8), slip = ramp(s, 4, 5), n = Math.min(5, Math.floor(cut * 6)), [dx, dd] = DENTS[n]; timber(0.9, cut); const kx = slip ? lerp(DENTS[5][0] + 14, 350, slip) : dx + 16, ky = lerp(146, 226, slip * slip) - Math.sin(slip * Math.PI) * 26, sw = 0.5 + 0.5 * Math.sin(now * 9); if (!slip && sw < 0.35) for (let m = 0; m < 6; m++) { const t = -2.8 + m * 0.5; seg(dx + Math.cos(t) * 8, 176 + Math.sin(t) * 7, dx + Math.cos(t) * 19, 176 + Math.sin(t) * 17, WARM, 1, 2); }
      const fl = slip * (1 - ramp(s, 5, 6.4)), ax = slip ? lerp(DENTS[5][0] + 16, 262, slip) : kx + 2, ay = lerp(146, 272, slip * slip) - Math.sin(slip * Math.PI) * 54; axe(ax, ay, slip ? lerp(-0.6, 7.8, slip) : lerp(-1.1, 0.1, sw), 1.15);
      haze(kx, ky, 90, 0.9 * fl, RED); for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU; seg(kx + Math.cos(t) * 13, ky + Math.sin(t) * 13, kx + Math.cos(t) * (18 + 9 * fl), ky + Math.sin(t) * (18 + 9 * fl), RED, fl, 2.2); }
      haze(kx, ky, 40, 0.5 * (1 - 0.6 * slip), KING); haze(kx, ky, 34, 0.75 * ramp(s, 4.8, 5.4), RED); light(kx, ky, lerp(9.5, 9, slip), KING, 1 - 0.3 * slip); if (slip > 0.3) { path([[kx - 9, ky - 4], [kx - 2, ky - 1], [kx + 1, ky + 3], [kx + 8, ky + 5]]); ink('14,10,28', slip, 4.4); path([[kx - 9, ky - 4], [kx - 2, ky - 1], [kx + 1, ky + 3], [kx + 8, ky + 5]]); ink(RED, slip * (0.75 + 0.25 * Math.sin(now * 3)), 2); }
      haze(168, 236, 48, 0.55, LAMP); gaze(168, 236, Math.atan2(ky - 236, kx - 168), 54, 0.6); man(168, 236, 9.5); for (const [x, y] of [[140, 264], [222, 266], [60, 262]]) man(x, y, 5.4);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
