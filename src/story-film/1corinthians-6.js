// 《哥林多前书》第 6 章的画面：弟兄之间打官司、从前和现在、身体是谁的。没有情节，只画保罗自己举的东西和他说的关系。
// 光色同第 13、5 章：众人 蓝白，基督 金，不义 红；圣灵与天使 暖白的光，不画样子。物件从第 5 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, RED, people, props } from './1corinthians-5.js';

export const BEATS = [
  { at: '到不义的人面前去求审', set: 'court', dur: 7, p: {} },
  { at: '而不在圣徒', set: 'court', dur: 6, p: { home: 1 } },
  { at: '圣徒要审判世界', set: 'world', dur: 7, p: {} },
  { at: '审理最小的案子', set: 'world', dur: 6, p: { small: 1 } },
  { at: '我们要审判天使', set: 'angels', dur: 7, p: {} },
  { at: '看不起的人坐堂', set: 'seat', dur: 6.5, p: { red: 1 } },
  { at: '没有一个有智慧的人', set: 'seat', dur: 6.5, p: { empty: 1 } },
  { at: '弟兄和弟兄打官司', set: 'court', dur: 6.5, p: { crowd: 1 } },
  { at: '已经是你们的失败', set: 'tug', dur: 7, p: { tear: 1 } },
  { at: '宁可受委屈', set: 'give', dur: 7, p: {} },
  { at: '反倒委屈人', set: 'grab', dur: 7, p: {} },
  { at: '不能承受上帝的国（', set: 'gate', dur: 7, p: {} },
  { at: '不要受迷惑', set: 'gate', dur: 7, p: { row: 1 } },
  { at: '偷窃的、贪心的', set: 'gate', dur: 7.5, p: { row: 2 } },
  { at: '已经被洗净了', set: 'wash', dur: 8, p: {} },
  { at: '已经被分别为圣', set: 'wash', dur: 6.5, p: { holy: 1 } },
  { at: '不是凡事都有益处', set: 'doors', dur: 8, p: {} },
  { at: '不受任何一样的辖制', set: 'rope', dur: 8, p: {} },
  { at: '食物是为肚子', set: 'food', dur: 7.5, p: {} },
  { at: '身体却不是为淫乱', set: 'toward', dur: 7, p: {} },
  { at: '使主复活', set: 'tomb', dur: 8, p: {} },
  { at: '基督（上帝选立的那位救主）的肢体', set: 'member', dur: 7, p: {} },
  { at: '去作妓女的肢体', set: 'member', dur: 7.5, p: { pull: 1 } },
  { at: '两个人要成为一体', set: 'cord', dur: 7, p: {} },
  { at: '成为一个灵', set: 'cord', dur: 7, p: { gold: 1 } },
  { at: '要远远避开', set: 'flee', dur: 7, p: {} },
  { at: '得罪自己的身体', set: 'inner', dur: 7, p: {} },
  { at: '圣灵（上帝的灵）的殿', set: 'temple', dur: 7, p: {} },
  { at: '用重价买来', set: 'price', dur: 7.5, p: {} },
  { at: '用你们的身体荣耀上帝', set: 'temple', dur: 7, p: { shine: 1 } },
];
const START = { court: { home: 0, crowd: 0 }, world: { small: 0 }, angels: { x: 0 }, seat: { red: 0, empty: 0 }, tug: { tear: 0 }, give: { x: 0 }, grab: { x: 0 }, gate: { row: 0 }, wash: { holy: 0 }, doors: { x: 0 }, rope: { x: 0 }, food: { x: 0 }, toward: { x: 0 }, tomb: { x: 0 }, member: { pull: 0 }, cord: { gold: 0 }, flee: { x: 0 }, inner: { x: 0 }, temple: { shine: 0 }, price: { x: 0 } };

const DRY = [[282, 212], [306, 236], [298, 196], [330, 216], [352, 242], [326, 252], [364, 204], [380, 228], [344, 194], [274, 240]];
const WATCH = people(61, 40, L, R, 222, 252, 21), SIDE = [[-300, 40, 46], [-236, 52, 62], [-176, 36, 40], [470, 44, 52], [530, 36, 40], [592, 56, 66], [660, 42, 48]];
const HEAP = (() => { const q = seeded(71), out = []; for (let r = 0; r < 6; r++) for (let n = 0; n < 7 - r; n++) out.push([(n - (6 - r) / 2) * 8 + q() * 3 - 1.5, -r * 4 - q()]); return out; })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, P = props(K);
  const { poly, box, haze, ground, fade, love, lamp, loaf, house, room, scale, idol, coin, purse, curtain, spilt, chest, steps, twist } = P;
  const town = (y, a = 0.4) => { for (const [x, w, h] of SIDE) house(x, y, w, h, a); };
  /** 扯在两个人中间的一件外袍；tear 从中间撕开多少 */
  const robe = (x0, x1, y, tear, now, tight = 1) => { const m = (x0 + x1) / 2, W = (x1 - x0) / 2, gap = tear * 20, sag = lerp(20, 5, tight) + Math.sin(now * 5) * 1.2 * tight, drop = cl(W * 0.62, 26, 50); for (const d of [-1, 1]) { const e = d < 0 ? x0 : x1, c = m + d * gap, top = (u) => y - 5 + sag * Math.sin((u * Math.PI) / 2), foot = (u) => y - 5 + drop + sag * 0.6 * Math.sin((u * Math.PI) / 2) + 3 * Math.sin(u * 9 + now * 2); g.beginPath(); for (let n = 0; n <= 10; n++) g.lineTo(lerp(e, c, n / 10), top(n / 10)); for (let n = 1; n < 6; n++) g.lineTo(c + d * (n % 2) * 8 * cl(tear * 4), lerp(top(1), foot(1), n / 6)); for (let n = 10; n >= 0; n--) g.lineTo(lerp(e + d * 5, c, n / 10), foot(n / 10)); g.closePath(); fill('#33446f'); ink(LAMP, 1, 1.4); for (let n = 1; n < 5; n++) { const u = n / 5; seg(lerp(e, c, u), top(u), lerp(e + d * 5, c, u), foot(u), LAMP, 0.42, 0.9); } path([0, 1, 2, 3, 4, 5].map((n) => [lerp(e + d * 5, c, n / 5), foot(n / 5) - 5])); ink(GOLD, 0.85, 1.5); } };
  /** 广场上的审判台：石砌高台、几级台阶、一把石座 */
  const bema = (x, y) => { box(x - 74, y - 56, 148, 56, '#26304f', PALE, 0.95, 1.4); for (let r = 0; r < 4; r++) { seg(x - 74, y - 56 + r * 14, x + 74, y - 56 + r * 14, PALE, 0.5, 0.8); for (let q = x - 60 + (r % 2) * 14; q < x + 74; q += 28) seg(q, y - 56 + r * 14, q, y - 42 + r * 14, PALE, 0.4, 0.8); } box(x - 82, y - 62, 164, 7, '#33446f', PALE, 1, 1.3); for (let n = 0; n < 4; n++) box(x + 74 + n * 10, y - 42 + n * 11, 10, 42 - n * 11, '#26304f', PALE, 0.8, 1); box(x - 20, y - 86, 40, 24, '#3b4668', LAMP, 1, 1.3); box(x - 24, y - 122, 8, 60, '#3b4668', LAMP, 1, 1.2); box(x + 16, y - 122, 8, 60, '#3b4668', LAMP, 1, 1.2); box(x - 24, y - 126, 48, 9, '#3b4668', LAMP, 1, 1.2); haze(x, y - 98, 46, 0.7, RED); light(x, y - 98, 9, RED, 1); };
  const doorway = (x, y, w, h, c = CLAY) => { box(x - w / 2, y - h, w, h, '#0a0e1c', null); box(x - w / 2 - 6, y - h, 7, h, '#4a3428', c, 1, 1.2); box(x + w / 2 - 1, y - h, 7, h, '#4a3428', c, 1, 1.2); box(x - w / 2 - 10, y - h - 8, w + 20, 9, '#4a3428', c, 1, 1.2); };
  /** 圣殿的正面：高台阶、平顶、两根柱、一个大门洞 */
  const shrine = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (let n = 0; n < 4; n++) box(-86 + n * 7, -6 * (n + 1), 172 - n * 14, 6, '#26304f', PALE, 0.8, 1); box(-60, -124, 120, 100, '#1f2a4b', LAMP, 1, 1.5); for (let r = 0; r < 9; r++) for (let q = -54 + (r % 2) * 9; q < 54; q += 18) if (Math.abs(q + 5) > 26 || r < 2) seg(q, -112 + r * 10, q + 8, -112 + r * 10, PALE, 0.25, 0.7); box(-66, -132, 132, 9, '#33446f', LAMP, 1, 1.4); box(-22, -98, 44, 74, '#0a0e1c', GOLD, 1, 1.6); for (const q of [-36, 36]) { box(q - 6, -98, 12, 74, '#33446f', LAMP, 1, 1.2); for (const m of [-2, 2]) seg(q + m, -96, q + m, -26, LAMP, 0.4, 0.7); box(q - 9, -106, 18, 8, '#3a2f38', GOLD, 1, 1.1); } });
  const jag = (x, y, now) => { for (let n = 0; n < 5; n++) { const t = -0.9 + n * 0.4, r = 13 + ((now * 22 + n * 5) % 18); path([[0, 0], [7, -4], [10, 3], [18, 0]].map(([u, v]) => [x + Math.cos(t) * (r + u) - Math.sin(t) * v, y + Math.sin(t) * (r + u) + Math.cos(t) * v])); ink(RED, 1, 1.8); } };

  return {
    // 广场上的审判台，坐在上面的是红的；两个蓝白的扯着一件外袍来告
    court({ s, now, p, B }) {
      const H = 220; sky(0.8); hills(H - 6, L, R, 0.6); ground(H - 4); town(H); bema(140, H + 2);
      house(342, H + 2, 74, 84, 1); haze(342, H - 20, 80, 0.2 + 0.7 * p.home, '244,176,96'); for (const [x, y] of [[318, 208], [332, 214], [350, 206], [358, 214], [370, 206]]) light(x, y + 10, 4.4, LAMP, 0.35 + 0.65 * p.home);
      if (p.crowd > 0.01) WATCH.forEach(([x, y, t]) => { if (Math.abs(x - 156) < 66) return; light(x, y + 2, 4.6, RED, p.crowd * (0.8 + 0.2 * Math.sin(now + t))); });
      const come = B.p.home || B.p.crowd ? 1 : ramp(s, 0.2, 4.4), c = lerp(300, 156, come) + Math.sin(now * 3) * 5; if (come < 1) steps(330, 246, c + 60, 246, 7, 1); robe(c - 34, c + 34, 216, 0, now); light(c - 44, 214, 8, LAMP, 1); light(c + 44, 214, 8, LAMP, 1);
      if (p.home > 0.02) { for (let n = 0; n < 9; n++) { ell(lerp(222, 312, n / 8), 240 - Math.sin((n / 8) * Math.PI) * 5, 2, 1.2); fill(`rgba(${GOLD},${0.85 * cl(p.home * 9 - n)})`); } ring(342, 180, 58 + Math.sin(now * 2) * 2, GOLD, 0.45 * p.home, 1.2); }
    },
    // 大天平：先是一整块有山、有海、有城的地；再是一枚小钱
    world({ s, now, p, B }) {
      const H = 240; sky(1); hills(H - 6, L, R, 0.5); ground(H - 4); const sm = p.small, k = B.p.small ? 1 : ramp(s, 0.4, 2.6), t = B.p.small ? 1 : ramp(s, 2.4, 5.4);
      const [a, b] = scale(200, 78, H, lerp(-0.13 * k, 0.02, sm) + Math.sin(now * 1.2) * 0.008, 1.2);
      fade(k * (1 - sm), () => at(a[0], a[1] + 2, 0, () => { g.beginPath(); g.moveTo(-54, 0); g.quadraticCurveTo(-30, 26, 0, 27); g.quadraticCurveTo(30, 26, 54, 0); g.closePath(); fill('#26304f'); ink(PALE, 1, 1.3); for (let n = 0; n < 6; n++) seg(-40 + n * 14, 4, -34 + n * 12, 18 - Math.abs(n - 2.5) * 2, PALE, 0.4, 0.8); poly([[-54, 0], [-42, -22], [-34, -14], [-22, -36], [-8, 0]], '#1b2748', LAMP, 1, 1.3); seg(-22, -36, -20, -12, PALE, 0.5, 0.8); for (const [x, w, h] of [[2, 12, 18], [15, 10, 25], [26, 11, 14]]) { box(x - w / 2, -h, w, h, '#17233f', LAMP, 0.95, 1); box(x - 1.5, -h + 5, 3, 4, `rgba(${GOLD},0.9)`, null); } for (let n = 0; n < 3; n++) { g.beginPath(); for (let q = 32; q <= 54; q += 2) g.lineTo(q, -1 + n * 3 + Math.sin(q * 0.6 + now * 2) * 1.2); ink(LAMP, 0.9, 1); } }));
      fade(sm, () => { haze(a[0], a[1] - 2, 34, 0.6); coin(a[0], a[1] - 1, 2.8, GOLD); });
      // 圣徒：一圈蓝白的光围在天平上面看着
      for (let n = 0; n < 13; n++) { const q = Math.PI * (1.1 + (0.8 * n) / 12), x = 200 + Math.cos(q) * 150, y = 122 + Math.sin(q) * 96 + (n % 2) * 9; light(x, y, 5.4 + 1.2 * t, LAMP, lerp(0.35, 1, cl(t * 4 - Math.abs(n - 6) * 0.4))); }
      light(b[0], b[1] - 6, 5, LAMP, 0.9);
    },
    // 高处的天使（只有光）降到圣徒面前；脚边是一天里的东西：饼、罐、钱
    angels({ s, now }) {
      const H = 218; sky(1); K.clouds(0.5); hills(H - 8, L, R, 0.6); ground(H - 6);
      box(-60, 222, 216, 18, '#26304f', PALE, 0.85, 1.1); box(-60, 204, 180, 18, '#26304f', PALE, 0.85, 1.1); box(-60, 186, 144, 18, '#26304f', PALE, 0.85, 1.1);
      [[136, 214], [100, 196], [58, 178], [24, 178], [-12, 178], [-44, 178]].forEach(([x, y]) => light(x, y, 6.6, LAMP, 1));
      [[214, 118, 0], [262, 92, 0.4], [310, 122, 0.2], [356, 88, 0.6], [292, 160, 0.8], [240, 166, 1], [430, 110, 0.5], [500, 76, 0.7]].forEach(([x, y, d]) => { const k = ramp(s, 0.4 + d, 4 + d), Y = lerp(y - 150, y, k) + Math.sin(now * 1.1 + d * 7) * 3; for (let n = 1; n < 10; n++) { ell(x, Y - 10 - n * 7, 1.2, 2.6); fill(`rgba(${FAIR},${0.5 - n * 0.05})`); } haze(x, Y, 44, 0.8, FAIR); light(x, Y, 7, FAIR, 1); });
      fade(ramp(s, 3.6, 5.4), () => { jar(196, 250, 34, 1); loaf(230, 250, 1.7); loaf(252, 246, 1.5); coin(276, 249, 1.4); coin(290, 246, 1.4); coin(284, 252, 1.4); });
    },
    // 聚会的屋里摆着审案的座位：先坐了一个大家看不起的，后来空着
    seat({ now, p }) {
      const H = 240; sky(0.7); hills(H - 14, L, R, 0.5); ground(H - 10); town(H - 6, 0.3); room(44, 356, 58, H, 1, 0.75); lamp(84, 112, 0.75, now); box(60, 112, 48, 5, '#4a3428', CLAY, 1, 1);
      box(166, 178, 68, 14, '#3b4668', LAMP, 1, 1.4); box(172, 192, 10, 26, '#3b4668', LAMP, 0.9, 1.1); box(218, 192, 10, 26, '#3b4668', LAMP, 0.9, 1.1); box(160, 116, 9, 74, '#3b4668', LAMP, 1, 1.2); box(231, 116, 9, 74, '#3b4668', LAMP, 1, 1.2); box(158, 110, 84, 9, '#3b4668', LAMP, 1, 1.2); box(150, 218, 100, 8, '#26304f', PALE, 1, 1.2);
      const r = p.red * (1 - p.empty), x = lerp(330, 200, r), y = lerp(226, 164, r); if (r > 0.02) { haze(x, y, 60, 0.7 * r, RED); light(x, y, 10, RED, r); }
      if (p.empty > 0.02) { ell(200, 174, 22, 4); ink(GOLD, 0.8 * p.empty, 1.2); }
      [[74, 214], [96, 230], [118, 210], [134, 230], [268, 230], [284, 210], [304, 228], [326, 212], [62, 232], [338, 232]].forEach(([x0, y0], n) => light(x0 + Math.sin(now * 1.6 + n * 2) * 3 * p.empty, y0 + 4 * p.empty, 5.6, LAMP, lerp(1, 0.5, p.empty)));
    },
    tug({ s, now, p }) {
      const H = 222; sky(0.7); hills(H - 6, L, R, 0.6); ground(H - 4); town(H); const k = ramp(s, 1.6, 4) * (p.tear > 0 ? 1 : 0), sh = (1 - k) * Math.sin(now * 9) * 3, d = 22 * k;
      robe(116 - d + sh, 284 + d + sh, 146, k, now, 1 - 0.6 * k); for (const x of [104 - d, 296 + d]) { const a = lerp(1, 0.42, ramp(s, 3.6, 6)); haze(x + sh, 146, 50, 0.5 * a, LAMP); light(x + sh, 146 + 26 * k, 12, LAMP, a); }
      if (k > 0.5) for (let n = 0; n < 12; n++) { const t = (now * 0.3 + n / 12) % 1; ell(200 + ((n * 17) % 60) - 30, 160 + t * 60, 1.6, 1.6); fill(`rgba(${LAMP},${0.7 * (1 - t)})`); }
      jar(40, 244, 40, 0.9); jar(372, 246, 34, 0.9);
    },
    // 宁可吃亏：左边那个松了手，整件外袍、钱袋都让他拿去
    give({ s, now }) {
      const H = 222; sky(0.9); hills(H - 6, L, R, 0.6); ground(H - 4); town(H); const k = ramp(s, 1.4, 4.6);
      const x = 108; haze(x, 170, 80 + 30 * k, 0.4 + 0.3 * k, LAMP); light(x, 170, 12, LAMP, 1); light(lerp(304, 356, k), lerp(170, 182, k), 11, LAMP, 0.9);
      const f = ramp(k, 0.55, 1); // 外衣让出去，叠好平放在地上；光在旁边，隔开一段
      if (k < 0.12) robe(x + 14, 292, 168, 0, now, 0.8); else at(lerp(200, 296, k), lerp(170, 236, k), 0, () => { const w = lerp(34, 27, k), h = lerp(40, 14, k); fade(1 - f, () => { g.beginPath(); g.rect(-w, 0, w * 2, h); fill('#33446f'); ink(LAMP, 1, 1.4); for (const q of [-0.6, -0.2, 0.2, 0.6]) seg(q * w, 3, q * w, h, LAMP, 0.45, 0.8); }); fade(f, () => { for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(-27 + (n % 2) * 1.5, 9 - n * 6, 54 - n * 2, 6, 2.6); fill(n % 2 ? '#3b4e7e' : '#33446f'); ink(LAMP, 1, 1.3); } }); });
      const m = ramp(s, 3, 5.8); purse(lerp(112, 240, m), 244 - Math.sin(Math.PI * m) * 34, 1.2); for (let n = 1; n < 7; n++) { ell(lerp(112, 240, m) - n * 11, 238 - Math.sin(Math.PI * m) * 30, 1.3, 1.3); fill(`rgba(${LAMP},${(1 - Math.abs(2 * m - 1)) * 0.6})`); }
      ell(112, 246, 18, 4); ink(LAMP, 0.7 * m, 1.1);
    },
    // 反倒去拿弟兄的：对面的东西一样样滑到自己这边
    grab({ s }) {
      const H = 222; sky(0.6); hills(H - 6, L, R, 0.6); ground(H - 4); town(H); const k = (n) => ramp(s, 0.5 + n * 0.7, 2 + n * 0.7), mv = (n, a, b) => lerp(a, b, k(n));
      const all = ramp(s, 1, 5.6); haze(306, 162, 80, 0.5 * all, RED); light(306, 162, 12, LAMP, 1); ring(306, 162, 18, RED, all, 2); ring(306, 162, 23, RED, 0.5 * all, 1); light(82, 170, 11, LAMP, lerp(1, 0.4, all));
      const IT = [[126, 346, 238], [96, 308, 242], [62, 270, 244], [28, 230, 246]];
      IT.forEach(([a, b, y], n) => { if (k(n) > 0 && k(n) < 1) for (let q = 1; q < 5; q++) seg(mv(n, a, b) - 20 - q * 9, y - 9, mv(n, a, b) - 15 - q * 9, y - 9, RED, 0.8, 1.4); ell(a, y, 14, 3); ink(LAMP, 0.55 * k(n), 1); });
      jar(mv(0, 126, 346), 238, 36, 1); purse(mv(1, 96, 308), 242, 1.15); loaf(mv(2, 62, 270) - 6, 240, 1.6); loaf(mv(2, 62, 270) + 5, 245, 1.6); chest(mv(3, 28, 230), 246, 0.95, 0.4);
    },
    // 山上一道门，里面是光（上帝的国）；红的到了门前，进不去
    gate({ s, now, B }) {
      const H = 214, r = B.p.row ?? 0; sky(0.9); hills(H - 4, L, R, 0.6); ground(H - 2); const X = 200;
      path([[L, H + 2], [60, H], [130, 176], [270, 176], [340, H], [R, H + 2]]); g.closePath(); fill('#18244a'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 4; n++) { path([[74 - n * 4, H], [134, 178 + n * 8], [266, 178 + n * 8], [326 + n * 4, H]]); ink(PALE, 0.25, 0.7); }
      haze(X, 116, 170, 0.8); doorway(X, 178, 66, 104, GOLD); g.save(); g.beginPath(); g.rect(X - 33, 74, 66, 104); g.clip(); haze(X, 130, 80, 1.3); haze(X, 130, 60, 1, FAIR); g.restore(); for (let n = 0; n < 13; n++) { const a = Math.PI * (1.08 + (0.84 * n) / 12); seg(X + Math.cos(a) * 74, 118 + Math.sin(a) * 74, X + Math.cos(a) * (n % 2 ? 92 : 104), 118 + Math.sin(a) * (n % 2 ? 92 : 104), GOLD, 0.7, 1.2); }
      seg(X - 48, 183, X + 48, 183, FAIR, 0.95, 2);
      if (r === 0) for (let n = 0; n < 9; n++) { const k = ramp(s, 0.2 + n * 0.22, 3.4 + n * 0.22), a = [30 + n * 42, 262], b = [136 + n * 16, 202 + ((n * 7) % 15)], sway = Math.max(0, Math.sin(now * 1.3 + n * 1.9)) * 5 * k; light(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + sway, 6, RED, 1); }
      const put = (row, n) => (r === row ? ramp(s, 0.4 + n * 0.8, 1.6 + n * 0.8) : r > row ? 1 - ramp(s, 0, 0.8) : 0), near = (x, y) => light(x, y, 6, RED, 1);
      // 帘子后的屋、石像、扯断的两股绳（原来绞在一起的两个人）
      fade(put(1, 0), () => { curtain(66, 246, 58, 74, now); near(112, 238); }); fade(put(1, 1), () => { idol(186, 250, 1.15); near(216, 242); near(156, 242); });
      fade(put(1, 2), () => { for (const [a, b, d] of [[268, 314, 1], [384, 340, -1]]) { g.beginPath(); g.moveTo(a, 226); g.quadraticCurveTo((a + b) / 2, 240, b, 228); ink(CLAY, 1, 4); g.beginPath(); g.moveTo(a, 226); g.quadraticCurveTo((a + b) / 2, 240, b, 228); ink('90,60,40', 0.9, 1.2); for (const q of [-7, 0, 7]) seg(b, 228, b + d * 9, 228 + q, CLAY, 1, 1.3); } light(262, 222, 7, LAMP, 1); light(390, 222, 7, '240,170,190', 1); near(326, 246); });
      // 撬开的箱子、钱袋、倒了的酒罐、伤人的话、抢来的一堆
      fade(put(2, 0), () => { chest(40, 244, 1.25); near(80, 238); }); fade(put(2, 1), () => { purse(122, 250, 1.4); coin(146, 250, 1.2); coin(155, 246, 1.2); }); fade(put(2, 2), () => spilt(194, 248, 38, now, jar)); fade(put(2, 3), () => { near(268, 230); jag(268, 230, now); }); fade(put(2, 4), () => { jar(334, 250, 30, 1); jar(384, 250, 24, 1); K.bale(360, 251, 26, 22, 1); near(360, 216); for (const d of [-1, 1]) seg(360 + d * 26, 206, 360 + d * 11, 220, RED, 0.9, 1.6); });
    },
    // 红的走进水里，出来是蓝白的，红色顺着水流走
    wash({ s, now, p, B }) {
      const H = 178, h = p.holy; sky(1); hills(H, L, R, 0.7); ground(H); const bk = (y) => 172 + (y - H) * 0.16 + Math.sin(y * 0.05) * 4, w = (y) => 34 + (y - H) * 0.5;
      const bank = (d) => { const pts = []; for (let y = H; y <= 420; y += 8) pts.push([bk(y) + d * w(y), y]); return pts; }; path([...bank(-1), ...bank(1).reverse()]); g.closePath(); fill('#16305a'); path(bank(-1)); ink(LAMP, 0.9, 1.4); path(bank(1)); ink(LAMP, 0.9, 1.4);
      for (let n = 0; n < 40; n++) { const t = (now * 0.12 + n * 0.0721) % 1, y = lerp(H, 300, t), x = bk(y) + (((n * 37) % 100) / 100 - 0.5) * 1.7 * w(y); seg(x - 3, y, x + 5, y + 5, LAMP, 0.55 * Math.sin(Math.PI * t), 1.1); }
      for (let n = 0; n < 10; n++) { const k = B.p.holy ? 1 : ramp(s, n * 0.32, 3.8 + n * 0.32), a = [-10 + ((n * 29) % 110), 206 + ((n * 17) % 38)], b = DRY[n], x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k), c = bk(y), inW = 1 - cl(Math.abs(x - c) / w(y)), done = ramp(x, c - 14, c + 26);
        light(x, y + inW * 5, 6, RED, 1 - done); light(x, y + inW * 5, 6, LAMP, done); if (inW > 0.1) { ell(x, y + 9, 12, 3); ink(LAMP, inW, 1.1); for (let q = 0; q < 5; q++) { ell(x + 2 + q * 2, y + 12 + q * 9, 2.2 - q * 0.3, 1.6); fill(`rgba(${RED},${inW * (0.9 - q * 0.16)})`); } }
        if (h > 0.02) ring(x, y, 11, GOLD, h, 1.4); }
      if (h > 0.02) { haze(322, 90, 130, 0.75 * h); love(322, 90, 13, now, h); for (let n = 0; n < 9; n++) { const t = (now * 0.25 + n / 9) % 1; ell(322 + Math.sin(n * 2.7) * 46 * t, 102 + t * 90, 1.8, 1.8); fill(`rgba(${FAIR},${h * Math.sin(Math.PI * t)})`); } ell(324, 224, 80, 32); ink(GOLD, 0.8 * h, 1.4); }
    },
    // 一排门都开着，哪一扇都可以进；只有两扇里面有灯、有饼
    doors({ s, now }) {
      const H = 224; sky(0.7); ground(H - 4); box(L, 74, R - L, H - 74, '#1b2440', null); seg(L, 74, R, 74, CLAY, 1, 3); for (let r = 0; r < 13; r++) for (let q = L + (r % 2) * 13; q < R; q += 26) seg(q, 86 + r * 11, q + 11, 86 + r * 11, PALE, 0.16, 0.7);
      [-300, -220, -140, -60, 42, 122, 202, 282, 362, 442, 522, 602, 682].forEach((x, n) => { doorway(x, H, 42, 92); if ([2, 5, 8, 11].includes(n)) { const a = ramp(s, 1 + (n - 4) * 0.9, 2.6 + (n - 4) * 0.9); g.save(); g.beginPath(); g.rect(x - 21, H - 92, 42, 92); g.clip(); haze(x, H - 40, 70, 1.1 * a, '244,176,96'); g.restore(); fade(a, () => { box(x - 17, H - 26, 34, 4, '#4a3428', CLAY, 1, 1); loaf(x - 8, H - 26, 1.1); loaf(x + 8, H - 26, 1.1); jar(x, H - 2, 20, 1); }); } else fade(0.8, () => { for (let q = 0; q < 4; q++) { ell(x - 12 + q * 8, H - 3 - (q % 2) * 2, 3, 1.4); fill('#4a5478'); } path([[x - 20, H - 91], [x - 6, H - 88], [x - 19, H - 74]]); ink(PALE, 0.6, 0.7); path([[x - 14, H - 90], [x - 18, H - 82]]); ink(PALE, 0.6, 0.7); }); });
      const x = lerp(16, 344, ramp(s, 0.2, 7.4)); steps(-20, 246, 344, 246, 26, cl((x - 8) / 364)); haze(x, 238, 40, 0.5, LAMP); light(x, 238, 9, LAMP, 1);
    },
    // 几样东西各伸出一条绳来捆他；他挣开，绳子落在地上
    rope({ s, now }) {
      const H = 226; sky(0.7); hills(H - 6, L, R, 0.6); ground(H - 4); const X = 200, k = ramp(s, 0.3, 3), f = ramp(s, 4.4, 6.6), Y = lerp(150, 104, f);
      spilt(62, 238, 42, now, jar); purse(136, 246, 1.35); idol(268, 244, 1.05); loaf(332, 244, 1.8); loaf(352, 240, 1.7); loaf(342, 234, 1.6);
      [[62, 222], [136, 212], [268, 178], [342, 226]].forEach(([x, y], n) => { const d = n < 2 ? -1 : 1, oy = 146 + (n % 2) * 8, pts = []; if (f <= 0) { for (let m = 0; m <= 30 * k; m++) { const t = m / 30; if (t < 0.72) { const u = t / 0.72; pts.push([lerp(x, X + d * 18, u) + Math.sin(u * 7 + n) * 6 * (1 - u), lerp(y, oy, u) + Math.sin(Math.PI * u) * 12]); } else { const a = ((t - 0.72) / 0.28) * TAU; pts.push([X + d * 18 * Math.cos(a), oy + Math.sin(a) * 7]); } } } else for (let m = 0; m <= 24; m++) { const u = m / 24, ex = X + d * (44 - (n % 2) * 18); pts.push([lerp(x, ex, u) + Math.sin(u * 7 + n) * 6, lerp(lerp(y, 150, u), 240 - (n % 2) * 8, f) + Math.sin(u * 9) * 3]); } if (pts.length > 1) { path(pts); ink(CLAY, 1, 2.6); path(pts); ink('90,60,40', 0.8, 0.8); } });
      haze(X, Y, lerp(40, 100, f), 0.6, LAMP); light(X, Y + (f <= 0 ? Math.sin(now * 8) * 1.4 * k : 0), 11, LAMP, lerp(1, 0.75, k * (1 - f))); if (f > 0) for (let n = 0; n < 4; n++) seg(X - 9 + n * 6, Y + 20, X - 9 + n * 6, Y + 20 + 18 * f, LAMP, 0.6 * f, 1.1);
    },
    // 饼进了大肚的罐子；到末了，饼和罐子都化成灰
    food({ s }) {
      const H = 214; sky(0.7); hills(H - 6, L, R, 0.5); g.fillStyle = '#2b2230'; g.fillRect(L, H, R - L, 400); for (let n = 0; n < 6; n++) seg(L, H + n * n * 3.4, R, H + n * n * 3.4, CLAY, n ? 0.18 : 0.9, n ? 0.7 : 1.5); const f = ramp(s, 4.6, 7);
      fade(1 - f, () => { jar(262, H + 18, 150, 1); [[96, 222], [122, 228], [70, 230], [108, 212], [84, 214], [58, 216]].forEach(([x, y], n) => { const k = ramp(s, 0.4 + n * 0.55, 1.7 + n * 0.55); if (k < 1) loaf(lerp(x, 262, k), lerp(y, 76, k) - Math.sin(Math.PI * k) * 40, 2); }); g.beginPath(); g.moveTo(40, 226); g.quadraticCurveTo(50, 246, 88, 246); g.quadraticCurveTo(128, 246, 138, 226); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.5); });
      if (f > 0) { for (let n = 0; n < 120; n++) { const b = n % 3 === 0, x0 = b ? 48 + ((n * 31) % 84) : 214 + ((n * 37) % 96), y0 = b ? 214 + ((n * 7) % 28) : 96 + ((n * 53) % 130), c = b ? 88 : 266; ell(lerp(x0, c + (((n * 29) % 90) - 45) * 0.95, f), lerp(y0, 238 - Math.max(0, 16 - Math.abs(((n * 29) % 90) - 45) * 0.36) * ((n % 7) / 7), f * f), 2.2, 1.7); fill(`rgba(${CLAY},${0.85 * ramp(f, 0, 0.3)})`); } }
    },
    // 身体不是往帘子那边去的，是归主的；两边互相照着
    toward({ s, now }) {
      const H = 222; sky(0.9); hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.6, 3.6), x = lerp(112, 206, k), l = ramp(s, 3, 5.6); fade(lerp(1, 0.45, k), () => curtain(50, H + 6, 64, 96, now)); steps(98, 228, 200, 228, 9, k);
      love(322, 168, 15, now); for (let n = 0; n < 5; n++) { const o = n - 2; g.beginPath(); g.moveTo(x + 14, 170); g.quadraticCurveTo((x + 322) / 2, 168 + o * 26, 304, 168); ink(n % 2 ? LAMP : GOLD, 0.7 * l, 1.3); for (let m = 0; m < 2; m++) { const t = (now * 0.3 + n * 0.2 + m / 2) % 1, u = n % 2 ? t : 1 - t; ell(lerp(x + 14, 304, u), 168 + o * 26 * 2 * u * (1 - u), 2, 2); fill(`rgba(${n % 2 ? LAMP : FAIR},${l * Math.sin(Math.PI * t)})`); } }
      haze(x, 170, 60, 0.5, LAMP); light(x, 170, 11, LAMP, 1); ring(x, 170, 18, GOLD, 0.9 * l, 1.4);
    },
    // 山壁上凿出来的坟：石头滚开，金光先起来；后来别的坟里，蓝白的也跟着起来
    tomb({ s, now }) {
      const H = 226; sky(0.8); dawn(0.45 * ramp(s, 1.4, 6)); path([[L, 150], [-200, 120], [-60, 142], [60, 96], [140, 84], [270, 92], [360, 126], [470, 108], [620, 140], [R, 122], [R, H], [L, H]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.9, 1.4); for (let n = 0; n < 30; n++) { const x = -390 + n * 40; seg(x, 160 + (n % 3) * 12, x + 16, 172 + (n % 3) * 14, PALE, 0.25, 0.8); } ground(H - 2);
      const hole = (x, w, h, c) => { path([[x - w, 226], [x - w, 226 - h], [x + w, 226 - h], [x + w, 226]]); fill('#060a16'); ink(c, 1, 1.6); }, roll = ramp(s, 0.4, 2.4), up = ramp(s, 1.8, 4.4); hole(200, 24, 58, LAMP); haze(200, 200, 60, 0.7 * roll); at(lerp(200, 262, roll), 196, roll * 2, () => { ell(0, 0, 32, 32); fill('#33446f'); ink(LAMP, 1, 1.6); ell(0, 0, 26, 26); ink(LAMP, 0.35, 0.8); for (let n = 0; n < 9; n++) { const a = n * 0.7; seg(Math.cos(a) * 27, Math.sin(a) * 27, Math.cos(a + 0.1) * 31, Math.sin(a + 0.1) * 31, LAMP, 0.5, 0.9); } });
      if (up > 0) { const y = lerp(200, 48, up); haze(200, y, 130, 0.8 * up); for (let n = 0; n < 10; n++) { ell(200 + Math.sin(n * 2.1) * 7, lerp(200, y, n / 10), 1.8, 1.8); fill(`rgba(${GOLD},0.8)`); } love(200, y, 14, now); }
      [[46, 0], [110, 0.4], [330, 0.2], [382, 0.7], [-60, 0.3], [-140, 0.9], [470, 0.4], [560, 0.8]].forEach(([x, d]) => { hole(x, 12, 32, PALE); const k = ramp(s, 4 + d, 6.8 + d), y = lerp(214, 104 + Math.abs(x - 200) * 0.09, k); for (let n = 0; n < 6 * k; n++) { ell(x, lerp(204, y, n / 6), 1.3, 1.3); fill(`rgba(${LAMP},0.6)`); } light(x, y, lerp(3.4, 6.6, k), LAMP, lerp(0.35, 1, k)); });
    },
    // 一团大的金光，蓝白的一个个连在上面，像手和脚连着身体；有一个被往帘子那边拉，拉不走
    member({ s, now, p, B }) {
      const H = 240; sky(1); ground(H); const X = 164, Y = 124, k = B.p.pull ? 1 : 0, tug = k ? ramp(s, 0.6, 3.4) * (1 - ramp(s, 4.4, 5.8)) : 0; haze(X, Y, 170, 0.6);
      fade(p.pull, () => curtain(358, H + 4, 62, 112, now));
      [[-2.5, 92], [-1.95, 78], [-1.3, 82], [-0.75, 88], [0.1, 92], [0.7, 88], [1.25, 78], [1.85, 80], [2.5, 90], [3.14, 84]].forEach(([a, r], n) => { const on = k ? 1 : ramp(s, n * 0.32, 1.6 + n * 0.32), m = n === 4 ? tug : 0, x = lerp(X + Math.cos(a) * r, 318, m), y = lerp(Y + Math.sin(a) * r, 190, m), bx = lerp(X, x, 0.5) + Math.sin(a) * 12, by = lerp(Y, y, 0.5) - Math.cos(a) * 12; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(bx, by, lerp(X, x, on), lerp(Y, y, on)); ink(GOLD, 0.25, 9); ink(GOLD, 0.95, lerp(3.4, 1.6, m)); for (const q of [0.3, 0.7]) { const t = (now * 0.4 + q + n * 0.13) % 1; ell(lerp(X, x, t) + Math.sin(a) * 24 * t * (1 - t), lerp(Y, y, t) - Math.cos(a) * 24 * t * (1 - t), 1.8, 1.8); fill(`rgba(${FAIR},${on * Math.sin(Math.PI * t)})`); } light(x, y, 7.4, LAMP, lerp(0.4, 1, on)); ring(x, y, 11.5, GOLD, 0.7 * on, 1.1); });
      love(X, Y, 19, now); if (k && s > 4.2) { const q = ramp(s, 4.2, 5.4); for (let m = 0; m < 9; m++) { if (m / 9 > q) break; for (const d of [0, 1]) box(290 + d * 13 - (m % 2) * 4, H - 13 - m * 13, 13, 13, '#4a3428', GOLD, 1, 1.3); } haze(300, 180, 70, 0.4 * q); }
    },
    // 两股绳绞成一股：先是和红的，再是和金的
    cord({ s, now, B }) {
      const H = 232, gd = !!B.p.gold; sky(gd ? 1 : 0.7); hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.6, 5), c = gd ? GOLD : RED, Y = 108; if (gd) haze(200, Y, 180, 0.6 * k); else curtain(356, H + 4, 56, 70, now, 0.8);
      const xe = lerp(76, 330, k), pts = (d) => { const o = [], y0 = Y + Math.sin(((xe - 40) / 304) * Math.PI) * 26 * ((xe - 40) / 298); for (let x = xe; x <= 340; x += 3) { const z = ease(cl((x - xe) / 60)); o.push([x, lerp(y0 + d * 3, Y + d * 46, z)]); } return o; };
      const rope = Math.min(xe, 338), sag = (x) => Y + Math.sin(((x - 40) / 304) * Math.PI) * 26 * ((rope - 40) / 298); for (const e of [-7, -3, 1, 5, 9]) { g.beginPath(); g.moveTo(48, sag(48)); g.quadraticCurveTo(40, sag(48) + e * 0.4, 28 - Math.abs(e), sag(48) + e * 1.9 + 4); ink(e % 2 && e > 0 ? c : LAMP, 0.85, 1.5); } for (let x = 46, n = 0; x < rope; x += 8.5, n++) { const r = Math.atan2(sag(x + 4) - sag(x - 4), 8); ell(x, sag(x), 10, 5, r + 0.62); fill(gd ? (n % 2 ? '#b98a3c' : '#98a8d0') : n % 2 ? '#a84a3c' : '#98a8d0'); ink('20,26,48', 1, 1.3); at(x, sag(x), r + 0.62, () => seg(-6, -1.4, 6, -1.4, n % 2 ? c : LAMP, 0.7, 0.9)); } // 两股拧成一根实心的绳
      for (const [d, col] of [[-1, LAMP], [1, c]]) { path(pts(d)); ink(col, 0.22, 10); path(pts(d)); ink(col, 1, 4.4); }
      const e = ease(cl((340 - xe) / 60)), one = 1 - cl(e * 4); fade(1 - one, () => { light(344, Y - 46 * e, 11, LAMP, 1); light(344, Y + 46 * e, 11, c, 1); }); if (one > 0) { haze(344, Y, 80, 0.9 * one, c); light(344, Y, 15, c, one); ring(344, Y, 17, LAMP, one, 3); }
    },
    // 夜里从挂着红灯的帘子那边，一路跑开
    flee({ s, now }) {
      const H = 212; sky(1); hills(H - 4, L, R, 0.7); ground(H - 2); house(46, H + 10, 104, 104, 0.2); curtain(50, H + 10, 48, 72, now); haze(50, H, 90, 0.5, RED);
      const k = 1 - (1 - cl(s / 6.4)) ** 1.7, q = (t) => [lerp(84, 356, t), 236 - Math.sin(t * 2.6) * 14 + t * 4]; for (let n = 0; n < 24; n++) { const t = (n + 0.5) / 25; if (t > k) break; const [x, y] = q(t), [x1, y1] = q(t + 0.01), a = Math.atan2(y1 - y, x1 - x), e = n % 2 ? 1 : -1; at(x - Math.sin(a) * e * 4, y + 8 + Math.cos(a) * e * 2.6, a, () => { ell(0, 0, 4.2, 1.7); fill(`rgba(${LAMP},0.75)`); }); }
      const [x, y] = q(k), hop = k < 1 ? Math.abs(Math.sin(now * 9)) * 5 : 0; for (let n = 0; n < 5; n++) seg(x - 16 - n * 3, y - 14 + n * 6, x - 42 - (n % 2) * 14, y - 14 + n * 6, LAMP, 0.75, 1.3); haze(x, y - 8, 60, 0.6, LAMP); light(x, y - 8 - hop, 10, LAMP, 1);
    },
    // 别的罪像落在墙外的石头；这一样，是从屋里面坏起来的
    inner({ s, now }) {
      const H = 232; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4); room(112, 288, 78, H, 0, 0.7);
      for (let n = 0; n < 14; n++) { const d = n % 2 ? 1 : -1, k = cl((s - 0.2 - n * 0.2) / 1.1); if (k <= 0) continue; const hit = cl(k * 2), out = cl(k * 2 - 1), e = d < 0 ? 94 : 306, x = lerp(e + d * 110, e, hit) + d * (6 + ((n * 23) % 66)) * out, y = lerp(60 + (n % 4) * 26, H + 6 + (n % 3) * 6, hit < 1 ? hit * 0.4 : 0.4 + 0.6 * out * out); poly([[x - 6, y], [x - 3, y - 8], [x + 5, y - 7], [x + 7, y], [x, y + 3]], '#7a3a34', RED, 1, 1.1); }
      const k = ramp(s, 3, 6.6), Y = 172; haze(200, Y, 110, 0.9 * k, RED); light(200, Y, 12, LAMP, 1); if (k > 0) { ell(200, Y, 9 * k, 9 * k); fill(`rgba(${RED},1)`); for (let n = 0; n < 7; n++) { const a = -2.9 + n * 0.94, pts = [[200 + Math.cos(a) * 14, Y + Math.sin(a) * 14]]; for (let m = 1; m <= 5; m++) if (m / 5 <= k) pts.push([cl(200 + Math.cos(a) * (14 + m * 17) + (m % 2 ? 6 : -6), 120, 280), cl(Y + Math.sin(a) * (14 + m * 17) + (m % 2 ? -5 : 5), 92, 228)]); if (pts.length > 1) { path(pts); ink(RED, 0.95, 1.6); } } }
    },
    // 身体（蓝白的一圈）里面是一座殿，光住在殿里；后来从里往外亮
    temple({ s, p, B }) {
      const H = 246, sh = p.shine; sky(1); hills(H - 14, L, R, 0.6); ground(H - 10); const k = B.p.shine ? 1 : ramp(s, 0.4, 4), y = lerp(-20, 170, k); if (sh > 0.01) { haze(200, 150, 260, 0.9 * sh); for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU + 0.05, q = lerp(124, n % 2 ? 146 : 170, sh); seg(200 + Math.cos(a) * 124, 142 + Math.sin(a) * 124, 200 + Math.cos(a) * q, 142 + Math.sin(a) * q, GOLD, 0.85 * sh, 1.5); } }
      haze(200, 150, 130, 0.4, LAMP); ring(200, 142, 114, LAMP, 1, 2.4); ring(200, 142, 119, LAMP, 0.35, 1); shrine(200, 230, 1.12);
      if (k > 0.9) { const q = ramp(k, 0.9, 1); g.save(); g.beginPath(); g.rect(175.4, 120.2, 49.2, 83); g.clip(); haze(200, y, 80, 1.4 * q, FAIR); haze(200, y, 60, 1.2 * q, FAIR); g.restore(); haze(200, y, 100, 0.35 * q, FAIR); } light(200, y, 9, FAIR, 1);
      if (!B.p.shine && k < 0.97) for (let n = 1; n < 10; n++) { ell(200, y - 8 - n * 9, 1.4, 3); fill(`rgba(${FAIR},${0.6 - n * 0.06})`); }
      [[30, 232], [58, 242], [342, 240], [372, 230], [-40, 236], [440, 236], [510, 242]].forEach(([x, q]) => light(x, q, 5, LAMP, lerp(0.45, 1, sh)));
    },
    // 天平这边一大堆钱，那边是一个人：重价买来；绳子松了
    price({ s, now }) {
      const H = 240; sky(0.8); hills(H - 6, L, R, 0.6); ground(H - 4); const n0 = Math.floor(cl(s / 4.4) * HEAP.length), k = n0 / HEAP.length, own = ramp(s, 5, 7), [a, b] = scale(200, 70, H, lerp(0.17, 0, k), 1.22);
      for (let n = 0; n < n0; n++) coin(a[0] + HEAP[n][0], a[1] + 2 + HEAP[n][1], 1.15, n % 3 ? LAMP : GOLD); if (n0 < HEAP.length) { const t = (s * 3.4) % 1; coin(a[0], lerp(24, a[1] - 14 * k, t * t), 1.15, GOLD); }
      haze(b[0], b[1] - 16, 56, 0.5, LAMP); light(b[0], b[1] - 16, 11, LAMP, 1); const rp = 1 - own; for (const q of [-5, 4]) { g.beginPath(); g.ellipse(b[0], lerp(b[1] + 4, b[1] - 16 + q, rp), lerp(24, 13, rp), 4.5, 0, 0.4 * own, TAU - 0.9 * own); ink(CLAY, 1, 2.2); }
      ring(b[0], b[1] - 16, 19, GOLD, own, 1.6); love(200, 32, 12, now); for (let n = 0; n < 8; n++) { const t = (now * 0.3 + n / 8) % 1; ell(lerp(208, b[0] - 8, t), lerp(40, b[1] - 30, t) - Math.sin(Math.PI * t) * 12, 1.8, 1.8); fill(`rgba(${GOLD},${own * Math.sin(Math.PI * t)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
