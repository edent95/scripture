// 《妙法莲华经》第 23 章（药王菩萨本事品），「讲成故事」：药王从前是一个学生，爱他的老师，总觉得献得不够；刚回来，老师就走了；他造塔、点灯，最后成了到处走、找病人的药王。
// 菩萨、佛只画光。舍身、舍臂只画灯火，不画人身着火。
import { cl, lerp, makeFilm } from './kit.js';
import { LOTUS_FOLK, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 230, cy: 150, z: 1.1, ray: 0 }, STUPA = { cx: 200, cy: 140, z: 1, lit: 0, gold: 0, cry: 0 }, WARD = { cx: 200, cy: 160, z: 1.1, x: 20, up: 0 };
const START = {
  ward: WARD, wardIn: { ...WARD, x: 170, cx: 210, cy: 176, z: 1.5 }, wardEnd: { ...WARD, x: 430, cx: 330 }, hill: HILL, hillWho: { ...HILL, cx: 250, z: 1.4 }, hillGive: { ...HILL, cx: 240, z: 1.6 }, hillEnd: { ...HILL, cx: 220, z: 1.2 }, many: { cx: 340, cy: 130, z: 1.4 },
  land: { cx: 200, cy: 140, z: 1, x: 60, fall: 0 }, landBack: { cx: 60, cy: 120, z: 1, x: 60, fall: 0 }, path: { cx: 200, cy: 160, z: 1.1, w: 0 }, still: { cx: 200, cy: 160, z: 1.4, on: 0, fall: 0 },
  lamp: { cx: 200, cy: 170, z: 2, far: 0, on: 1 }, king: { cx: 220, cy: 150, z: 1, on: 0, up: 0 }, fly: { cx: 200, cy: 130, z: 1, w: 0 }, night: { cx: 200, cy: 150, z: 1, x: 90, on: 1, bed: 0 }, nightAfter: { cx: 200, cy: 170, z: 1.6, x: 112, on: 0, bed: 1 },
  stupas: STUPA, vow: { ...STUPA, lit: 1, cry: 1, cx: 200, cy: 170, z: 1.4 }, gems: { cx: 130, cy: 150, z: 1.1, w: 0 }, pond: { cx: 200, cy: 170, z: 1.2, dip: 0 }, ferry: { cx: 180, cy: 160, z: 1.2, x: 60, near: 0 }, dark: { cx: 200, cy: 160, z: 1.3, on: 0 }, store: { cx: 200, cy: 170, z: 1.6, w: 0 },
};
export const BEATS = chain(START, [
  ['有一位菩萨，常在人间', 'ward', 8, { x: 170, cx: 190, z: 1.3 }],
  ['另一位菩萨，宿王华', 'hill', 7, { cx: 250, cy: 160, z: 1.7 }],
  ['像手掌一样平', 'land', 7, { cx: 200, cy: 130, z: 1.1 }],
  ['他有一个学生', 'land', 6, { x: 150, cx: 180, cy: 170, z: 1.9 }],
  ['这个学生做一件事', 'path', 8, { w: 1, z: 1.3 }],
  ['被他走得发亮', 'path', 7, { w: 3, cx: 200, cy: 210, z: 1.8 }],
  ['有一天，他心里忽然全静了', 'still', 7, { on: 1, cy: 170, z: 1.8 }],
  ['天上落下花来', 'still', 7, { fall: 1, cx: 200, cy: 150, z: 1.2 }],
  ['他烧了自己的身体，当作一盏灯', 'lamp', 7, { cy: 160, z: 1.6 }],
  ['这是一个很古老的故事', 'lamp', 8, { far: 1, cy: 140, z: 0.9 }],
  ['后来他又出生了', 'king', 7, { on: 1, cx: 268, cy: 170, z: 1.9 }],
  ['孩子开口就说起了他的老师', 'king', 6, { cx: 256, cy: 156, z: 2.4 }],
  ['我要到那位世尊那里去', 'king', 7, { up: 1, cx: 210, cy: 140, z: 1.2 }],
  ['他坐在一座宝楼里', 'fly', 8, { w: 1, z: 1.2 }],
  ['他向老师行了礼', 'landBack', 8, { x: 1000, cx: 210, cy: 156, z: 1.5 }],
  ['我寿命终尽的时候到了', 'night', 7, { cx: 230, cy: 150, z: 1.4 }],
  ['他才刚刚回来', 'night', 5, { x: 120, cx: 120, cy: 176, z: 2.4 }],
  ['床铺好了', 'night', 7, { bed: 1, x: 170, cx: 210, cy: 164, z: 1.6 }],
  ['后半夜，老师走了', 'night', 8, { on: 0, cx: 200, cy: 150, z: 1.1 }],
  ['他哭出了声', 'nightAfter', 7, { cx: 130, cy: 186, z: 2.1 }],
  ['后来他擦干眼泪', 'stupas', 8, { cx: 200, cy: 130, z: 1.15 }],
  ['塔造好了', 'stupas', 8, { lit: 1, cx: 200, cy: 180, z: 1.6 }],
  ['大家都哭了', 'stupas', 7, { cry: 1, cx: 100, cy: 184, z: 2 }],
  ['他转过来安慰他们', 'vow', 6, { cx: 180, cy: 180, z: 1.8 }],
  ['他当着所有的佛说了一句真话', 'vow', 8, { gold: 1, cx: 200, cy: 130, z: 1.05 }],
  ['你会以为那是别人吧', 'hillWho', 7, { cx: 290, cy: 146, z: 1.9 }],
  ['拿出满满一个世界的珍宝', 'gems', 7, { cx: 120, cy: 160, z: 1.3 }],
  ['另一个人什么也没有', 'gems', 7, { w: 1, cx: 306, cy: 180, z: 2 }],
  ['口渴的人遇到池塘', 'pond', 7, { dip: 1, cx: 190, cy: 190, z: 1.8 }],
  ['孩子遇到母亲', 'ferry', 8, { x: 214, near: 1, cx: 220, cy: 160, z: 1.4 }],
  ['病人遇到医生', 'dark', 7, { on: 1, cx: 228, cy: 176, z: 1.7 }],
  ['火烧不毁', 'store', 7, { w: 1, cy: 190, z: 1.7 }],
  ['佛把药王的故事交给宿王华', 'hillGive', 6, { cx: 270, cy: 152, z: 1.9 }],
  ['它就像良药', 'wardIn', 8, { up: 1, cx: 210, cy: 190, z: 2 }],
  ['那座宝塔里', 'many', 7, { cx: 360, cy: 126, z: 1.7 }],
  ['宿王华又想了一遍', 'hillEnd', 6, { cx: 190, cy: 176, z: 2.3 }],
  ['山下的村子里', 'wardEnd', 8, { x: 360, cx: 280, cy: 170, z: 1.4 }],
  ['佛的眉间放出一道光', 'hillEnd', 8, { ray: 1, cx: 330, cy: 130, z: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, { richking: { ...LOTUS_FOLK.wonderking, cloth: '#3f7f8a', top: '#5fa0a8', shade: '#2f646e' } }), { poly, limb, box, oval, glow, fade, put, lens, person, monk, buddha, bodhisattva, listeners, seat, cam, flat, curve, shape, u1, sleeper } = S;
  const moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2, SU = '196,206,255', GR = 'bhaishajyaraja', FL = ['#fff6ec', '#fbd3da', '#ffe2a6'];
  /** 学生：绿色的光；gold 后来身上带金 */
  const he = (x, y, now, r = 11, gold = 0) => { if (gold > 0.02) bodhisattva('255,214,120', x, y, now, { r: r * (1 + gold * 0.5), a: gold, seat: 0 }); bodhisattva(GR, x, y, now, { r }); };
  /** 一盏大灯：铜碗、灯芯、火；(x, y) 碗底 */
  const bigLamp = (x, y, k, now, on = 1) => { glow(x, y - 50 * k, 190 * k, 0.6 * on, '255,214,140'); put(x, y, k, () => { shape('#a8602f', () => { g.moveTo(-46, -26); g.quadraticCurveTo(-36, 0, 0, 0); g.quadraticCurveTo(36, 0, 46, -26); }); shape('#7f4422', () => { g.moveTo(10, -26); g.quadraticCurveTo(16, -6, 0, 0); g.quadraticCurveTo(36, 0, 46, -26); }); oval(0, -26, 46, 8, '#e0a040'); oval(0, -26, 40, 6, '#ffe9b0'); box(-18, 0, 36, 7, '#a8602f', 2); box(-28, 6, 56, 7, '#c9803a', 2); for (let n = -3; n <= 3; n++) oval(n * 10, -13 + Math.abs(n) * -1.2, 2.6, 2.6, '#f4cf7d'); }); if (on > 0.03) { const f = Math.sin(now * 3) * 2 * k, h = 62 * k * on; for (const [q, c] of [[1, '#f7a84a'], [0.66, '#ffd98a'], [0.34, '#fff8e0']]) shape(c, () => { g.moveTo(x + f, y - 27 * k - h * q); g.bezierCurveTo(x + 22 * k * q, y - 27 * k - h * 0.42 * q, x + 16 * k * q, y - 26 * k, x, y - 26 * k); g.bezierCurveTo(x - 16 * k * q, y - 26 * k, x - 22 * k * q, y - 27 * k - h * 0.42 * q, x + f, y - 27 * k - h * q); }); } };
  const jeweltree = (x, y, k, now) => { put(x, y, k, () => { limb([[0, 0], [0, -76]], '#d8a045', 8); limb([[0, -50], [-26, -80]], '#d8a045', 4.4); limb([[0, -54], [28, -84]], '#d8a045', 4.4); for (const [u, w, r, c] of [[-30, -88, 24, '#5fb8a8'], [32, -92, 24, '#4fa39a'], [0, -112, 30, '#74cbb6'], [-12, -92, 20, '#74cbb6'], [16, -94, 20, '#5fb8a8']]) oval(u, w, r * 1.1, r, c); for (let n = 0; n < 14; n++) oval(-44 + RN[n + 3] * 90, -130 + RN[n + 23] * 62, 3, 3.6, ['#fff0c0', '#e8736a', '#f3b84a'][n % 3]); }); };
  /** 宝台：四柱一顶，台上有奏乐的小人 */
  const pav = (x, y, k, now, folk = 1) => put(x, y, k, () => { box(-50, -16, 100, 16, '#e9c27a', 2); box(-44, -26, 88, 11, '#fdf3de', 2); if (folk) for (let n = 0; n < 4; n++) S.sitter(-27 + n * 18, -26, 0.8, n * 2 + 1, { lay: 1, face: n % 2 ? -1 : 1, bow: 0.3 + 0.3 * Math.sin(now * 3 + n) }); for (const u of [-40, 40]) limb([[u, -26], [u, -88]], '#e0a040', 5); S.vault(-50, 50, -86, 30, '#d9705a', '#b0503f'); limb([[-52, -86], [52, -86]], '#f0b451', 4); });
  const hill = ({ now, p }) => { const v = cam(p, now); S.skyhall(v, now); lens(v, 1, () => {
    S.skycrowd(now); S.tower(now, 1 + p.ray * 0.3); if (p.ray > 0.01) S.beam(PEAK.seat - 11, 158, -0.16, 900, 130, p.ray, '255,240,196', 0.8);
    bodhisattva(SU, 202, 184, now, { r: 11 }); bodhisattva(GR, 156, 178, now, { r: 9 }); monk('shariputra', 90, 252, { now, palm: 1 }); monk('subhuti', 44, 250, { now, palm: 1 }); monk('ananda', 398, 250, { now, face: -1, palm: 1 }); monk('monk2', -6, 254, { now });
  }); };
  /** 村子里：一间敞开的屋，里面躺着病人；药王的绿光从路上来。up 0 躺着 → 1 坐起来 */
  const ward = ({ now, p, B }) => { const v = cam(p, now); S.wildroad(v, now, { time: 'night', harsh: 0 }); lens(v, 1, () => {
    for (const [x, k, l] of [[-150, 1.5, 0], [-40, 1.7, 0.5], [420, 1.6, 0.4], [530, 1.5, 0]]) S.hut(x, 232, k, l);
    box(176, 128, 150, 106, '#7a5a4c'); box(184, 142, 134, 92, '#4a3440'); glow(286, 196, 90, 0.5); poly([[158, 132], [250, 78], [344, 132]], '#5a4038'); for (let n = 0; n < 9; n++) limb([[170 + n * 20, 131], [206 + n * 11, 100]], '#46302c', 2); limb([[158, 132], [344, 132]], '#8a6450', 5); limb([[178, 134], [178, 236]], '#8a6450', 6); limb([[324, 134], [324, 236]], '#8a6450', 6); flat(234, '#4f4668');
    S.lampstand(304, 236, 0.72, now, 1); box(204, 226, 82, 6, '#a8874e', 2); if (p.up < 0.5) sleeper('friend', 250, 227, 0.72, now); else person('friend', 236, 229, { k: 0.72, sit: 1, seat: 6, legs: 'cross', lean: lerp(0.5, 0.02, p.up), h1: [16, -30], h2: [14, -28] }); person('laywoman', 292, 236, { k: 0.74, face: -1, sit: 1, seat: 12, lean: 0.16, nod: 0.12, h1: [24, -26], h2: [20, -24] });
    const x = p.x; bodhisattva(GR, x, 186, now, { r: 11, bright: 1.2 }); glow(x, 236, 60, 0.3, '140,222,176'); }); };
  const land = ({ now, p, B }) => { const v = cam(p, now), back = B.set === 'landBack'; S.sky('day', v, now, { sun: [70, 22, 17], hills: ['#a6c4c8', '#8fb8b0'], y: 188 }); lens(v, 0.6, () => { flat(196, '#79aebf'); for (let n = -7; n < 14; n++) jeweltree(n * 88 + 20, 206, 0.52, now); });
    lens(v, 1, () => { flat(216, '#5f97b4'); for (let r = 0; r < 5; r++) limb([[-1500, 224 + r * 13 + r * r * 2], [1900, 224 + r * 13 + r * r * 2]], '#79aec6', 1.8); for (let n = -14; n < 22; n++) limb([[200 + (n - 4) * 46, 216], [200 + (n - 4) * 110, 330]], '#79aec6', 1.6); for (const [x, k] of [[-330, 1], [-130, 1.05], [478, 1.05], [680, 1]]) { jeweltree(x, 226, 1.1, now); pav(x + 84, 230, 0.78, now); } jeweltree(40, 224, 1.1, now); jeweltree(392, 224, 1.05, now);
      listeners(-300, 150, 232, 14, 2, 0.6, now, { lay: 0 }); listeners(330, 700, 232, 12, 2, 0.6, now, { lay: 0, face: -1, o: 40 }); const t = back ? (p.x - 60) * 0.0134 : 0, hx = 254 + Math.cos(t + 2.6) * 74, hy = 188 + Math.sin(t + 2.6) * 14, front = Math.sin(t + 2.6) > 0; if (back && !front) he(hx, hy, now, 9); seat(254, 238, 0.95); buddha(254, 152, now, { r: 21 }); if (back) { if (front) he(hx, hy, now, 11); } else he(p.x, 190, now, 11); }); };
  const stupas = ({ now, p }) => { const q = p.gold * Math.sin(now * 23) * 1.6 * (p.gold < 0.97 ? 1 : 0), v = cam(p, now); v.cx += q; S.sky('dusk', v, now, { sun: [80, 110, 20], hills: ['#8a6a94', '#6f7480'], y: 196 }); lens(v, 0.45, () => { flat(204, '#8a6a78'); for (let n = -9; n < 16; n++) S.stupa(n * 62, 208, 0.3 + RN[n + 12] * 0.08, now, { shine: 0 }); }); lens(v, 0.72, () => { flat(216, '#a07a78'); for (let n = -6; n < 11; n++) S.stupa(n * 118 + 30, 220, 0.52, now, { shine: 0 }); });
    lens(v, 1, () => { flat(230, '#c0927c'); limb([[-1500, 230], [1900, 230]], '#a87a68', 3); S.stupa(292, 234, 0.72, now, { shine: 0.6 }); S.stupa(520, 234, 0.72, now, { shine: 0 }); S.stupa(-140, 234, 0.72, now, { shine: 0 });
      for (let n = 0; n < 9; n++) { const o = cl(p.lit * 1.6 - n * 0.07), x = 164 + n * 32; put(x, 254 + (n % 2) * 5, 1, () => { poly([[-9, -5], [11, -6], [6, 1], [-5, 1]], '#c07a45'); if (o > 0.03) { const f = Math.sin(now * 8 + n) * 0.8; shape('#ffe3a0', () => { g.moveTo(7 + f, -6 - 17 * o); g.quadraticCurveTo(14, -9, 7, -5); g.quadraticCurveTo(0, -9, 7 + f, -6 - 17 * o); }); } }); } glow(292, 244, 170, 0.6 * p.lit);
      he(206, 192, now, 11 - 2 * p.cry * (1 - p.gold), p.gold); const c = p.cry * (1 - p.gold); ['kaundinya', 'monk3', 'nun', 'monk'].forEach((w, n) => monk(w, 128 - n * 44, 250 + (n % 2) * 5, { now, kneel: 1, palm: c > 0.3 && n % 2 ? 0 : 1, bow: 0.1 + c * 0.5, nod: c * 0.3 + (c > 0.3 ? Math.sin(now * 3 + n) * 0.03 : 0), h1: c > 0.3 && n % 2 ? [20, -58] : undefined })); listeners(-620, -60, 240, 16, 2, 0.7, now, { bow: c, lay: 0 }); });
    if (p.gold > 0.05) lens(v, 1, () => S.flowers(now, p.gold, 32)); };
  const night = ({ now, p, B }) => { const v = cam(p, now); S.wild(v, now, { time: 'late' }); lens(v, 0.8, () => { for (const x of [-190, -60, 330, 460, 600]) jeweltree(x, 226, 0.95, now); }); lens(v, 1, () => { if (p.on > 0.02) glow(240, 150, 260, 0.3 * p.on, '255,214,140'); S.couch(240, 246, 1.35, '#e6b0a0', '#a85f5a'); if (p.bed > 0.05) fade(p.bed, () => { oval(176, 193, 20, 8, '#fdf3de'); for (let n = 0; n < 10; n++) oval(178 + n * 14, 196 + (n % 2) * 3, 3.6, 2, FL[n % 3]); }); buddha(240, lerp(132, 162, p.bed), now, { r: lerp(4, 20, p.on), a: p.on, bright: 0.4 + 0.6 * p.on, halo: p.bed < 0.5 ? 1 : 0, still: 1 }); if (p.on < 0.6) for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.09); oval(240 + (RN[n + 40] - 0.5) * 120, 180 - u * 260, 1.8, 1.8, `rgba(255,232,176,${(0.6 - p.on) * 1.3 * Math.sin(Math.PI * u)})`); }
      const sad = 1 - p.on, sh = sad > 0.5 ? Math.sin(now * 5) * 1.1 : 0; bodhisattva(GR, p.x + sh, 200 + sad * 14, now, { r: 10 - sad * 2.4, bright: 1 - sad * 0.45 }); monk('kaundinya', 40, 252, { now, kneel: 1, palm: 1, bow: sad * 0.6 }); monk('monk', -6, 256, { now, kneel: 1, palm: 1, bow: 0.1 + sad * 0.7 }); monk('monk3', 366, 252, { now, face: -1, kneel: 1, palm: 1, bow: sad * 0.6 }); monk('monk2', 412, 256, { now, face: -1, kneel: 1, palm: 1, bow: 0.1 + sad * 0.7 }); }); };

  return {
    hill, hillWho: hill, hillGive: hill, hillEnd: hill, ward, wardIn: ward, wardEnd: ward, land, landBack: land, stupas, vow: stupas, night, nightAfter: night,
    /** 树下的一条直路，来回地走；w 几个来回，路越来越亮 */
    path({ now, p }) { const v = cam(p, now), c = Math.sin(p.w * Math.PI) ** 2, x = 200 + Math.sin(now * 0.55) * 78; S.forest(v, now, { time: 'day', deep: 0.4 }); lens(v, 1, () => { poly([[20, 236], [380, 236], [420, 262], [-20, 262]], '#c9b07a'); fade(cl(p.w / 3), () => { poly([[24, 240], [376, 240], [400, 257], [0, 257]], '#f6e6b0'); for (let n = 0; n < 12; n++) limb([[30 + n * 30, 246 + (n % 3) * 4], [46 + n * 30, 246 + (n % 3) * 4]], '#fffbe6', 2); }); for (const a of [-20, 420]) S.rock(a, 252, 0.8); glow(x, 250, 56, 0.35, '140,222,176'); bodhisattva(GR, x, 196, now, { r: 11, seat: 0 }); }); if (c > 0.02) { g.fillStyle = `rgba(20,20,62,${0.5 * c})`; g.fillRect(-1600, -900, 3600, 2200); } },
    still({ now, p }) { const v = cam(p, now), o = p.on; S.forest(v, now, { time: 'dawn', deep: 0.5 }); lens(v, 1, () => { glow(200, 190, 60 + 200 * o, 0.5 * o, '220,250,220'); S.grass(200, 250, 1.2); bodhisattva(GR, 200, 200, now, { r: 9 + 5 * o, bright: 0.7 + 0.6 * o }); for (const [x, f] of [[116, 1], [288, -1]]) S.deer(x, 246, 0.9, now, f); if (p.fall > 0.02) { S.flowers(now, p.fall, 34); fade(p.fall, () => { for (let n = 0; n < 40; n++) { const u = u1(RN[n + 90] + now * 0.07); oval(-60 + RN[n + 130] * 520, -30 + u * 280, 2, 2, n % 2 ? '#a8604a' : '#d8a045'); } }); } }); },
    /** 一盏灯；far 拉远，黑夜里许多世界都被照亮 */
    lamp({ now, p }) { const v = cam(p, now), f = p.far; S.space(v, now, { clouds: 0, cs: ['#0a0e2c', '#1c1c4e', '#3a2c5e'] }); lens(v, 1, () => { if (f > 0.02) fade(f, () => { for (let n = 0; n < 16; n++) { const x = -330 + n * 72, y = 4 + ((n * 83) % 200) + RN[n + 3] * 20; if (Math.abs(x - 200) < 66 && y > 60) continue; const r = 8 + RN[n + 30] * 11; oval(x, y, r, r, '#4a5a94'); oval(x + (x < 200 ? 1 : -1) * r * 0.22, y, r * 0.8, r * 0.9, '#e6c08a'); oval(x + (x < 200 ? 1 : -1) * r * 0.45, y, r * 0.5, r * 0.7, '#fff0c4'); } glow(200, 160, 420, 0.4, '255,214,140'); }); bigLamp(200, 226, 1, now, p.on); }); },
    king({ now, p }) { const v = cam(p, now), o = p.on, u = p.up; S.palace(v, now, { time: 'day' }); lens(v, 1, () => { S.throne(290, 244, 1.15, -1); person('richking', 299, 219, { face: -1, sit: 1, seat: 27, k: 1.04, nod: lerp(0.35, -0.12, u), h1: [28, lerp(-36, -52, u)], h2: [25, lerp(-34, -48, u)] }); person('maya', 212, 248, { face: 1, nod: -0.05, h1: u > 0.4 ? [22, -78] : [14, -56], h2: [12, -54], lean: 0.05 }); person('lady', 150, 250, { h1: [13, -54], h2: [11, -52] }); person('steward', 104, 248, { h1: [13, -48], h2: [11, -46] }); if (o > 0.02) bodhisattva(GR, 268, lerp(180, 78, u), now, { r: 8.5 + u * 2, a: o, bright: 1.1 }); }); },
    fly({ now, p }) { const v = cam(p, now), w = p.w; S.sky('day', v, now, { sun: [70, 22, 17], hills: ['#a6c4c8', '#8fb8b0'], y: 214, snow: 1 }); lens(v, 0.5, () => { flat(218, '#7fa892'); for (let n = -8; n < 16; n++) S.palm(((n * 80 - w * 500 - now * 14) % 1900 + 1900) % 1900 - 700, 236, 0.5, now); }); lens(v, 1, () => { for (let n = 0; n < 6; n++) { const x = ((n * 190 - now * 34) % 1140 + 1140) % 1140 - 340; oval(x, 60 + RN[n] * 150, 62, 7, 'rgba(255,252,240,.6)'); oval(x + 20, 53 + RN[n] * 150, 34, 9, 'rgba(255,252,240,.55)'); } const y = 170 + Math.sin(now * 1.1) * 4; glow(200, y - 40, 150, 0.5, '255,236,180'); pav(200, y, 1.15, now, 0); for (const u of [-46, 0, 46]) oval(200 + u, y + 5, 40, 8, 'rgba(255,252,240,.85)'); bodhisattva(GR, 200, y - 64, now, { r: 11 }); for (const s of [-1, 1]) curve(s > 0 ? '#e8736a' : '#3a979c', 5, () => { g.moveTo(200 + s * 60, y - 96); g.quadraticCurveTo(170 + s * 60, y - 84 + Math.sin(now * 3) * 6, 142 + s * 60, y - 92 + Math.sin(now * 3 + 1) * 8); }); }); },
    /** 一整个世界的珍宝，和一个只记住四句话的人（手里一片贝叶，四道细线） */
    gems({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { glow(80, 190, 200, 0.4, '255,230,150'); for (let r = 0; r < 7; r++) for (let n = 0; n < 15 - r * 2; n++) { const x = 80 + (n - (14 - r * 2) / 2) * 19 + RN[n + r * 9] * 8, y = 238 - r * 15 - RN[n + r * 7 + 30] * 5, c = ['#f4cf7d', '#e0a040', '#c2413c', '#3a979c', '#8a62a8', '#fdf3de'][(n * 3 + r) % 6]; if (n % 3) oval(x, y, 9, 7.4, c); else poly([[x - 9, y], [x, y - 10], [x + 9, y], [x, y + 9]], c); } S.chest(-52, 252, 1, 1); S.chest(210, 252, 0.9, 2); person('richman', 172, 248, { face: -1, h1: [32, -72], h2: [10, -46] }); person('poor', 314, 252, { sit: 1, seat: 9, legs: 'cross', face: -1, nod: 0.16, h1: [25, -40], h2: [22, -36] }); put(287, 210, 0.85, () => { box(-15, -13, 30, 22, '#e6cf95', 2); for (let n = 0; n < 4; n++) limb([[-10, -9 + n * 4.6], [10, -9 + n * 4.6]], '#8a5a34', 1.4); }); glow(287, 206, 54, 0.7 * p.w, '255,240,196'); }); },
    pond({ now, p }) { const v = cam(p, now), d = p.dip; S.wildroad(v, now, { time: 'day', harsh: 1 }); lens(v, 1, () => { S.pond(268, 262, 84, 17, now); person('traveller', lerp(120, 158, d), 254, { lean: lerp(0.3, 0.95, d), nod: 0.2, step: d < 0.98 && d > 0.02 ? d * 9 : null, h1: [lerp(18, 38, d), lerp(-44, -14, d)], h2: [lerp(14, 34, d), lerp(-42, -11, d)] }); if (d > 0.9) for (let n = 0; n < 4; n++) oval(198 + n * 5, 251 + (n % 2) * 3, 5, 1.6, 'rgba(235,250,244,.7)'); }); },
    /** 渡口：母亲在岸上张开手，孩子坐着船过来 */
    ferry({ now, p, B }) { const v = cam(p, now), x = p.x; S.wild(v, now, { time: 'day', water: 1, sun: [70, 26, 17] }); lens(v, 1, () => { flat(250, '#4f9aac'); S.river(250, 90, now); poly([[300, 246], [340, 240], [1900, 238], [1900, 900], [420, 900]], '#d8c08c'); put(x, 268 + Math.sin(now * 1.6) * 1.6, 1, () => { person('sailor', -34, -6, { k: 0.92, lean: 0.12, h1: [26, -64], h2: [22, -40] }); limb([[-14, -76], [-2, 14]], '#8a5a34', 4); person('girl', 26, -6, { k: 0.6, h1: [30, -100], h2: [26, -92] }); shape('#8a4f35', () => { g.moveTo(-76, -18); g.quadraticCurveTo(0, 2, 76, -20); g.quadraticCurveTo(62, 14, 34, 16); g.lineTo(-36, 16); g.quadraticCurveTo(-62, 12, -76, -18); }); curve('#f0b451', 3, () => { g.moveTo(-76, -18); g.quadraticCurveTo(0, 2, 76, -20); }); }); person('laywoman', 344, 256, { face: -1, lean: 0.16, h1: [34, -66], h2: [30, -56] }); }); },
    dark({ now, p }) { const v = cam(p, now), o = p.on, x = lerp(420, 292, o); S.wildroad(v, now, { time: 'night', harsh: 0 }); lens(v, 1, () => { S.hut(60, 232, 2, 0); person('poor', 166, 252, { sit: 1, seat: 12, nod: lerp(0.4, -0.05, o), h1: [lerp(16, 26, o), -30], h2: [14, -28] }); person('doctor', x, 250, { face: -1, step: o < 0.98 ? x / 8 : null, h1: [28, -64], h2: [8, -44] }); S.oil(x - 30, 184, 1.1, now); glow(x - 30, 176, 160, 0.55); put(x + 6, 220, 0.8, () => { box(-10, -14, 20, 18, '#6fa57a', 4); limb([[-6, -14], [0, -40]], '#8a5a34', 2); }); }); },
    /** 火烧不毁、水冲不走：一个小小的光点，一边是火，一边是水 */
    store({ now, p }) { const v = cam(p, now); S.space(v, now, { clouds: 0, cs: ['#141a3e', '#3a2f62', '#7a4a62'] }); lens(v, 1, () => { flat(236, '#4a3350'); S.flames(110, 238, 90, 100 * p.w + 20, now); S.flames(60, 240, 60, 70 * p.w + 10, now + 1); glow(100, 200, 130, 0.5, '255,150,70'); for (let n = 0; n < 5; n++) { const y = 246 - n * 16 * p.w; shape(['#2c5f84', '#3a7698', '#4c8fae', '#6aabc2', '#93cbd4'][n], () => { g.moveTo(520, 260); g.lineTo(520, y - 40); g.bezierCurveTo(400, y - 70, 340 + n * 6, y - 60 + Math.sin(now * 2 + n) * 5, 262 + n * 12, y - 4); g.quadraticCurveTo(250 + n * 12, 254, 250 + n * 12, 260); }); } person('poor', 200, 252, { sit: 1, seat: 9, legs: 'cross', h1: [15, -32], h2: [13, -30] }); glow(203, 205, 62, 0.6, '255,238,190'); oval(204, 206, 5, 6, '#fffbe8'); }); },
    many({ now, p }) { const v = cam(p, now); S.skyhall(v, now); lens(v, 1, () => { S.tower(now, 1.15, { x: 360 }); bodhisattva(SU, 240, 188, now, { r: 9 }); listeners(-420, 260, 236, 24, 2, 0.56, now, {}); listeners(460, 900, 236, 16, 2, 0.56, now, { face: -1, o: 60 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
