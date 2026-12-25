// 《妙法莲华经》第 14 章（安乐行品），「讲成故事」：文殊问，世道乱了以后怎么讲这部经；佛说的是一个出家人怎样过日子，再讲一位国王把留到最后的宝珠从头上摘下来。
// 佛和菩萨只画光。主角是一个无名的出家人（monk3）；法会接着上一章，在半空中的宝塔前。
import { TAU, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const FOLK14 = {
  warking: P('#a26a44', '#3a2e2e', '#7a2f4a', '#5c2138', '#f0b451', { top: '#9a3f5c', crown: 1, beard: '#3a2e2e' }), warkingbare: P('#a26a44', '#3a2e2e', '#7a2f4a', '#5c2138', '#f0b451', { top: '#9a3f5c', beard: '#3a2e2e' }),
  hero: { skin: '#9a623f', hair: '#1d1722', top: '#4f6f7a', edge: '#c9a26a', cloth: '#c9b48a', shade: '#a8946c', sash: '#8a3f35', armour: 1 }, fighter: { skin: '#a26a44', hair: '#241b20', top: '#8a5a3a', edge: '#c9a26a', cloth: '#d8c9a4', shade: '#b3a47e', sash: '#3f6f7a', armour: 1, turban: '#b8433a' },
};
const AIR = { cx: 200, cy: 150, z: 1, br: 1, m: 0, palm: 0, up: 0 };
const CELL = { cx: 200, cy: 160, z: 1.2, open: 0, day: 0, st: 0, shake: 0 };
const TEACH = { cx: 200, cy: 160, z: 1, gift: 0 };
const CROWN = { cx: 200, cy: 160, z: 1.2, st: 0, off: 0, give: 0 };
const START = {
  air: { ...AIR, z: 0.76 }, road: { cx: 200, cy: 150, z: 0.95 }, palace: { cx: 160, cy: 160, z: 1, x: 40 }, fair: { cx: 200, cy: 160, z: 1, x: 60 }, come: { cx: 200, cy: 170, z: 1.2 }, beg: { cx: 200, cy: 170, z: 1.1, give: 0 },
  cell: CELL, morning: { ...CELL, day: 1 }, teach: TEACH, stay: { cx: 200, cy: 170, z: 1.1, x: 300, sit: 1 }, crowdDim: { cx: 200, cy: 170, z: 1.1, on: 0 },
  fight: { cx: 200, cy: 160, z: 0.9, go: 0 }, camp: { cx: 220, cy: 160, z: 1, take: 0 }, fight2: { cx: 200, cy: 160, z: 1.1, go: 1, one: 0 }, crown: CROWN,
  airToday: { ...AIR, cx: 260, z: 1.3 }, war: { cx: 200, cy: 160, z: 1.2, on: 0 }, dreamB: { cx: 200, cy: 150, z: 1.1 }, dreamK: { cx: 200, cy: 160, z: 1.1, w: 0 }, dreamL: { cx: 200, cy: 160, z: 1.2, on: 1 }, wake: { ...CELL, day: 0.35 }, out: { cx: 200, cy: 150, z: 1, on: 0 }, airEnd: { ...AIR, cx: 200, z: 1.1 },
};
export const BEATS = chain(START, [
  ['两位佛并排坐在宝塔里', 'air', 8, { cx: 250, cy: 146, z: 0.95 }],
  ['刚才，许多菩萨许了一个诺', 'air', 6, { cx: 78, cy: 164, z: 1.35 }],
  ['诺言说完了，文殊才开口', 'air', 6, { m: 1, cx: 216, cy: 146, z: 1.8 }],
  ['佛的回答很平常', 'air', 6, { br: 1.3, cx: 312, cy: 150, z: 2.4 }],
  ['那就想一个出家人吧', 'road', 7, { cx: 205, cy: 172, z: 1.2 }],
  ['遇事不慌', 'road', 6, { cx: 206, cy: 166, z: 2.1 }],
  ['路过王宫，他没有进去', 'palace', 8, { x: 340, cx: 262, cy: 164, z: 1.15 }],
  ['前面有人在演杂耍', 'fair', 8, { x: 330, cx: 232, cy: 164, z: 1.2 }],
  ['这些人，他也不是不理', 'come', 7, { cx: 214, cy: 186, z: 1.55 }],
  ['进村要饭', 'beg', 8, { give: 1, cx: 220, cy: 176, z: 1.45 }],
  ['太阳下山了', 'cell', 6, { st: 1, cx: 250, cy: 160, z: 1.3 }],
  ['屋里只有一盏灯', 'cell', 6, { st: 0, cx: 190, cy: 184, z: 1.8 }],
  ['佛说，看到底', 'cell', 7, { cx: 246, cy: 206, z: 3 }],
  ['火苗晃了一下', 'cell', 6, { shake: 1, cx: 176, cy: 190, z: 2.2 }],
  ['天亮了，他站起来', 'morning', 7, { st: 1, open: 1, cx: 240, cy: 160, z: 1.25 }],
  ['这一天来了很多人', 'teach', 7, { cx: 130, cy: 168, z: 1.2 }],
  ['出家人把脚洗干净', 'teach', 6, { cx: 296, cy: 158, z: 1.9 }],
  ['有人捧来饭', 'teach', 7, { gift: 1, cx: 240, cy: 188, z: 2 }],
  ['他心里想的只有一件事', 'teach', 7, { cx: 200, cy: 140, z: 0.82 }],
  ['人都散了', 'stay', 7, { cx: 196, cy: 176, z: 1.25 }],
  ['佛说，有一句话，绝对不可以', 'stay', 6, { cx: 148, cy: 196, z: 2.4 }],
  ['出家人没有说', 'stay', 9, { x: 202, sit: 0, cx: 180, cy: 186, z: 1.8 }],
  ['还有的人听不懂', 'crowdDim', 9, { on: 1, cx: 214, cy: 164, z: 1 }],
  ['佛接着讲了一个国王', 'fight', 8, { go: 1, cx: 200, cy: 166, z: 1.15 }],
  ['仗打完了，国王很高兴', 'camp', 6, { cx: 280, cy: 164, z: 1.4 }],
  ['有人牵走一匹马', 'camp', 8, { take: 1, cx: 130, cy: 168, z: 1.05 }],
  ['只有一样，国王没有给', 'camp', 6, { cx: 290, cy: 158, z: 2.2 }],
  ['那颗顶上的宝珠只有一颗', 'camp', 6, { cx: 298, cy: 140, z: 3.6 }],
  ['后来又打了一场大仗', 'fight2', 8, { one: 1, cx: 220, cy: 176, z: 1.5 }],
  ['国王站起来，把两只手', 'crown', 6, { st: 1, off: 0.5, cx: 256, cy: 150, z: 1.8 }],
  ['解下王冠，把宝珠', 'crown', 8, { off: 1, give: 1, cx: 212, cy: 172, z: 1.6 }],
  ['那个战士两只手捧着它', 'crown', 6, { cx: 188, cy: 186, z: 3.4 }],
  ['佛说，他也是这样一个王', 'war', 8, { on: 1, cx: 200, cy: 172, z: 1.4 }],
  ['他给过他们很多部经', 'airToday', 8, { br: 1.6, cx: 290, cy: 150, z: 1.15 }],
  ['那么，那个走在村路上', 'dreamB', 5, { cx: 170, cy: 196, z: 1.9 }],
  ['他梦见自己合着手掌', 'dreamB', 7, { cx: 200, cy: 134, z: 1.1 }],
  ['他又梦见自己是个国王', 'dreamK', 9, { w: 1, cx: 224, cy: 168, z: 1.2 }],
  ['他梦见自己讲了很久很久', 'dreamL', 8, { on: 0, cx: 200, cy: 176, z: 1.7 }],
  ['他醒了，天还没有亮', 'wake', 6, { cx: 200, cy: 184, z: 1.6 }],
  ['他推开门走了出去', 'out', 9, { on: 1, cx: 214, cy: 160, z: 1.2 }],
  ['佛讲完了。塔前面', 'airEnd', 8, { up: 1, cx: 120, cy: 146, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, FOLK14), { airSky, airFloor, tower, poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, walker, sitter, cam, ridge, flat, shape, u1, tree, bowl } = S;
  const moving = (p, B, k) => Math.abs((B.p[k] ?? 0) - p[k]) > 0.02 * Math.max(1, Math.abs(B.p[k] ?? 0));
  /** 半空中的法会：脚下是云，远处的山尖从云里露出来；宝塔开着，两位佛并排坐在里面（两团光）。dusk 1 傍晚；br 佛光多亮 */
  const TX = 316, TY = 160; // 塔门的中点
  /** 听的人：后面几排小的，前面几位弟子。palm 合掌 */
  const hearers = (now, { palm = 0, o = 0, left = -460, near = 1 } = {}) => {
    listeners(left, 236, 214, 22, 2, 0.5, now, { bow: palm * 0.3, o }); listeners(404, 1000, 214, 18, 2, 0.5, now, { face: -1, o: 90 });
    for (let n = 0; n < 7; n++) bodhisattva(['255,190,190', '178,236,206', '200,226,255', '214,186,255'][n % 4], [30, 70, 112, 440, 484, -20, -70][n], [150, 134, 150, 138, 152, 142, 154][n], now, { r: 5, seat: 0, bright: 0.5 });
    if (near) { monk('kashyapa', 12, 248, { now, palm }); monk('maudgalyayana', 66, 252, { now, palm }); monk('shariputra', 122, 248, { now, palm }); monk('monk2', -44, 252, { now, palm }); monk('gotami', 446, 248, { now, face: -1, palm }); monk('ananda', 396, 252, { now, face: -1, palm }); }
  };
  const air = ({ now, p }) => { const v = cam(p, now); airSky(v, now); airFloor(v, now); lens(v, 1, () => { hearers(now, { palm: p.palm }); tower(now, p.br); if (p.up > 0.02) for (let n = 0; n < 22; n++) bodhisattva(['200,226,255', '178,236,206', '255,190,190', '214,186,255'][n % 4], -170 + n * 19, 190 - 74 * ramp(p.up, RN[n] * 0.5, 0.5 + RN[n] * 0.5) - (n % 3) * 15, now, { r: 6.5, seat: 0, bright: 0.45 }); bodhisattva('manjushri', lerp(196, 222, p.m), lerp(182, 152, p.m), now, { r: lerp(9, 12, p.m) }); }); };
  const bowlman = (x, y, now, step, o = {}) => { person('monk3', x, y, { step, h1: [19, -60], h2: [15, -58], ...o }); bowl(x + 19 * (o.face ?? 1), y - 56, 0.7, 0); };
  /** 他的小屋：木门在右边，地上一盏灯。open 门开多少，day 外面多亮，st 站着 */
  const cell = ({ now, p }) => {
    const v = cam(p, now), d = p.day; wash(d > 0.5 ? ['#8a6a4e', '#b08a62'] : ['#2a2036', '#4a3444'], 0, 220); lens(v, 1, () => {
      for (let n = -16; n < 24; n++) limb([[n * 48, -300], [n * 48 + 4, 230]], d > 0.5 ? '#9a7856' : '#3c2b3c', 2); limb([[-1500, 60], [1900, 60]], d > 0.5 ? '#7a5a40' : '#33243a', 9); flat(228, d > 0.5 ? '#a8805a' : '#523c44'); limb([[-1500, 228], [1900, 228]], d > 0.5 ? '#7f5c42' : '#3a2a36', 4);
      // 门
      box(316, 96, 70, 134, d > 0.5 ? '#fff0c8' : d > 0.2 ? '#4a4a7c' : '#141838'); if (p.open > 0.02) { glow(350, 160, 150, 0.6 * p.open, '255,238,190'); poly([[318, 229], [384, 229], [330, 330], [150, 330]], `rgba(255,240,196,${0.4 * p.open})`); g.save(); g.beginPath(); g.rect(316, 96, 70, 134); g.clip(); flat(206, '#b9c98a'); for (let n = 0; n < 4; n++) walker(326 + n * 17, 228 - (n % 2) * 5, 0.6, n * 3, { lay: 1, face: -1 }); g.restore(); }
      const w = 70 * (1 - 0.82 * p.open); poly([[386, 96], [386 - w, 96 + p.open * 6], [386 - w, 230 + p.open * 8], [386, 230]], '#6d4a38'); for (let n = 1; n < 4; n++) limb([[386 - w * n / 4, 100], [386 - w * n / 4, 228]], '#553828', 2); limb([[386, 134], [386 - w, 136]], '#8a6048', 4); limb([[386, 196], [386 - w, 199]], '#8a6048', 4); limb([[312, 230], [312, 92], [390, 92], [390, 230]], '#7a563e', 7);
      // 墙角：水罐、草席、挂着的布
      shape('#a8643c', () => { g.moveTo(66, 236); g.quadraticCurveTo(44, 208, 62, 194); g.lineTo(80, 194); g.quadraticCurveTo(98, 208, 76, 236); }); box(60, 189, 22, 6, '#c07a4a', 2); poly([[110, 240], [240, 240], [252, 250], [98, 250]], '#c2a468'); limb([[100, 249], [250, 249]], '#9a7f48', 2); limb([[20, 118], [140, 118]], '#7a563e', 3); shape('#a85a34', () => { g.moveTo(40, 118); g.lineTo(98, 118); g.quadraticCurveTo(102, 150, 94, 172); g.lineTo(46, 172); g.quadraticCurveTo(38, 146, 40, 118); });
      const fl = d > 0.5 ? 0 : 1 - 0.35 * p.shake * (0.5 + 0.5 * Math.sin(now * 9)); if (d < 0.5) glow(236, 206, 210, 0.42 * fl, '255,190,110');
      if (p.st > 0.5) monk('monk3', lerp(210, 268, p.open), 242, { now, stand: 1, h1: p.open > 0.1 ? [34, -66] : [36, -64] }); else monk('monk3', 176, 243, { now, stand: ramp(p.st, 0, 0.5) });
      bowl(274, 248, 0.9, 0); S.oil(240, 246, 1.15 + 0.12 * p.shake * Math.sin(now * 11), now, d > 0.5 ? 0.01 : fl);
    });
  };
  /** 讲经的地方：树下一个铺好的座位 */
  const ground = (v, now, time) => { S.garden(v, now, { time, pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { tree(400, 236, 1.5, time === 'dusk' ? '#8a7a5a' : '#4f8a5e', time === 'dusk' ? '#6f6248' : '#3d734c'); box(256, 206, 92, 34, '#d2b184', 3); box(250, 200, 104, 10, '#ead0a2', 3); box(262, 194, 80, 8, '#c2604a', 4); limb([[262, 201], [342, 201]], '#f0b451', 2); box(230, 230, 28, 11, '#d2b184', 2); }); };
  const field = (v, now) => { S.wild(v, now, { time: 'dusk' }); };
  /** 两边的兵冲到一起；one 1 中间有一个人自己往前去 */
  const battle = ({ now, p }) => { const v = cam(p, now), o = p.one ?? 0; field(v, now); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const b = Math.abs(Math.sin(now * 5 + n * 1.7 + r)) * 2.4, y = 214 + r * 12, k = 0.86 + r * 0.14; S.soldier(lerp(-420, -240, p.go) + n * 23 + r * 7 - o * 30, y - b, k, '#c0563c', '#a26a44'); S.soldier(lerp(480, 268, p.go) + n * 23 + r * 7 + o * 60 * (1 - n / 17), y - b, k, '#3f5a78', '#7d5038'); } S.banner(-60, 216, 84, '#e9a53f', now); S.banner(94 - o * 30, 214, 72, '#e9a53f', now); S.banner(330 + o * 40, 214, 78, '#2c3f66', now); S.banner(450, 216, 84, '#2c3f66', now);
    for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.12); oval(150 + RN[n + 20] * 130, 246 - u * 34, 20 + u * 26, 8 + u * 10, `rgba(214,170,130,${0.34 * Math.sin(Math.PI * u)})`); }
    if (o > 0.02) { const x = lerp(120, 214, o); person('hero', x, 254, { step: now * 8, lean: 0.24, h1: [36, -76], h2: [14, -62] }); limb([[x - 8, 254 - 66], [x + 76, 254 - 96]], '#8a5a34', 3.4); poly([[x + 74, 254 - 100], [x + 92, 254 - 102], [x + 77, 254 - 91]], '#e9eef0'); oval(x + 13, 254 - 60, 12, 16, '#b8433a'); oval(x + 13, 254 - 60, 4, 5, '#f0b451'); } }); };
  /** 王冠：底边中点在 (x, y)，宽约 24×k；中间镶着那颗宝珠 */
  const gem = (x, y, k, now) => { glow(x, y, 26 * k, 0.9, '190,236,255'); poly([[x, y - 6 * k], [x + 5 * k, y - 1 * k], [x, y + 6 * k], [x - 5 * k, y - 1 * k]], '#dff6ff'); poly([[x, y - 6 * k], [x + 5 * k, y - 1 * k], [x, y + 6 * k]], '#8fd0ea'); limb([[x - 5 * k, y - 1 * k], [x + 5 * k, y - 1 * k]], 'rgba(255,255,255,.75)', 0.7 * k); for (let n = 0; n < 5; n++) { const t = n * 1.26 + now * 0.4, q = 0.5 + 0.5 * Math.sin(now * 2.3 + n * 2); oval(x + Math.cos(t) * 10 * k, y + Math.sin(t) * 9 * k, 0.9 * k * q, 0.9 * k * q, 'rgba(255,255,255,.95)'); } };
  const crownAt = (x, y, k, now, withGem = 1) => { put(x, y, k, () => { poly([[-12, 0], [12, 0], [15, -13], [7, -6], [0, -17], [-7, -6], [-15, -13]], '#f0b451'); limb([[-12, 0], [12, 0]], '#fff0c0', 2.4); }); if (withGem) gem(x, y - 7 * k, 0.8 * k, now); };
  const tent = (x, y, k) => put(x, y, k, () => { poly([[-120, 0], [-96, -112], [0, -160], [96, -112], [120, 0]], '#b8433a'); for (const u of [-1, 1]) poly([[u * 60, 0], [u * 48, -136], [0, -160], [u * 14, 0]], '#e9c27a'); poly([[-44, 0], [0, -132], [44, 0]], '#4a2430'); limb([[-98, -112], [0, -160], [98, -112]], '#f0b451', 4); limb([[0, -160], [0, -182]], '#f0b451', 3); S.banner(0, -160, 28, '#f3d27a', 0); });
  const dreamSky = (v, now) => { S.space(v, now, { cs: ['#171a4a', '#3d3578', '#8a6aa0'] }); lens(v, 1, () => { for (let n = -14; n < 24; n++) oval(n * 56 + Math.sin(now * 0.3 + n) * 5, 250, 46, 15 + RN[n + 20] * 8, '#a994c8'); flat(252, '#b8a4d2'); }); };
  return {
    air, airToday: air, airEnd: air, cell, morning: cell, wake: cell, fight: battle, fight2: battle,
    road({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', shift: now * 16, harsh: 1 }); lens(v, 1, () => { bowlman(200, 246, now, now * 4.6); }); },
    palace({ now, p, B }) { const v = cam(p, now); S.manorgate(v, now, { time: 'day', huts: 0, open: 1, inside: () => { S.mansion(0, 0, 0.5); } }); lens(v, 1, () => { for (const [x, f] of [[178, 1], [346, -1]]) { person('fighter', x, 236, { k: 0.9, face: f }); limb([[x + 13 * f, 240], [x + 13 * f, 132]], '#8a5a34', 3); poly([[x + 13 * f - 4, 134], [x + 13 * f, 116], [x + 13 * f + 4, 134]], '#e9eef0'); } person('steward', 226, 236, { k: 0.86, h1: [26, -50] }); person('richman', 262, 238, { k: 0.88, face: -1, lean: 0.12, h1: [20, -54] }); bowlman(p.x, 262, now, moving(p, B, 'x') ? p.x / 7 : null, { k: 1.02 }); }); },
    fair({ now, p, B }) { const v = cam(p, now); S.street(v, now, { time: 'day', deck: 1 }); lens(v, 1, () => { box(150, 214, 116, 18, '#a8693c', 3); box(144, 209, 128, 7, '#d8a045', 3); const T = now * 2.2; person('runner', 208, 210, { k: 0.86, h1: [24, -62 - 6 * Math.sin(T * 2)], h2: [14, -62 + 6 * Math.sin(T * 2)] }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.55 + n / 5); oval(208 + Math.cos(u * TAU) * 30 + 6, 128 - Math.sin(u * TAU) * 34, 5, 5, ['#c2413c', '#f3b84a', '#3a979c', '#fdf3de', '#8a62a8'][n]); } person('sailor', 252, 210, { k: 0.8, face: -1, sit: 1, seat: 10, legs: 'cross', h1: [24, -26 - Math.abs(Math.sin(now * 7)) * 8], h2: [18, -30 - Math.abs(Math.cos(now * 7)) * 8] }); S.drum(232, 210, 0.7); for (let n = 0; n < 15; n++) walker(92 + n * 17 + (n % 2) * 4, 238 + (n % 3) * 5, 0.86, n * 5 + 1, { lay: 1, face: n < 8 ? 1 : -1 }); bowlman(p.x, 268, now, moving(p, B, 'x') ? p.x / 7 : null); }); },
    come({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { tree(318, 238, 1.4, '#8a7a5a', '#6f6248'); monk('monk3', 284, 246, { now, face: -1, palm: 0.4 }); person('runner', 214, 248, { sit: 1, seat: 9, legs: 'cross', nod: 0.05, h1: [15, -20], h2: [12, -20] }); person('sailor', 164, 250, { sit: 1, seat: 9, legs: 'cross', h1: [15, -20], h2: [12, -20] }); person('steward', 112, 248, { sit: 1, seat: 9, legs: 'cross', h1: [15, -20], h2: [12, -20] }); S.drum(190, 262, 0.7); for (let n = 0; n < 3; n++) oval(228 + n * 9, 262 - (n % 2) * 2, 4.6, 4.6, ['#c2413c', '#f3b84a', '#3a979c'][n]); person('laywoman', 58, 246, { k: 0.96 }); }); },
    beg({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { S.leafhut(316, 236, 1.5); S.leafhut(-60, 232, 1.2); S.palm(130, 232, 1, now); person('laywoman', 268, 244, { face: -1, lean: 0.12, h1: [38, -58 + p.give * 4], h2: [33, -55] }); person('monk3', 196, 246, { h1: [24, -56], h2: [19, -54] }); bowl(222, 196, 0.9, p.give > 0.5 ? 1 : 0); limb([[238, 186], [229, 184 + p.give * 2]], '#a8693c', 3.4); if (p.give > 0.3 && p.give < 1.1) for (let n = 0; n < 4; n++) oval(224 + n * 2, 186 + u1(now * 1.4 + n / 4) * 6, 1.6, 1.3, '#fffaf0'); person('monk4', 142, 250, { h1: [20, -58], h2: [16, -56] }); bowl(162, 196, 0.8, 0); }); },
    teach({ now, p }) { const v = cam(p, now); ground(v, now, 'day'); lens(v, 1, () => { listeners(-420, 236, 210, 20, 2, 0.52, now, { lay: 0.7 }); listeners(430, 1000, 212, 16, 2, 0.52, now, { lay: 0.7, face: -1 }); monk('monk3', 302, 205, { now, face: -1, h1: [20, -46 + Math.sin(now * 1.4) * 2] }); oval(232, 250, 20, 6, '#b8743f'); oval(232, 248, 16, 4, '#8fc8d0');
      person('king', 128, 246, { sit: 1, seat: 9, legs: 'cross', h1: [17, -30], h2: [15, -28] }); person('fighter', 82, 240, { k: 0.94 }); limb([[96, 244], [96, 132]], '#8a5a34', 3); person('farmer', 30, 250, { sit: 1, seat: 9, legs: 'cross', h1: [15, -20], h2: [12, -20] }); person('merchant', -18, 246, { sit: 1, seat: 9, legs: 'cross', h1: [15, -20], h2: [12, -20] }); person('poor', 178, 254, { k: 0.96, sit: 1, seat: 9, legs: 'cross', nod: 0.2, h1: [15, -20], h2: [12, -20] });
      if (p.gift > 0.02) { const q = lerp(-60, 0, p.gift); person('laywoman', 214 + q, 250, { lean: 0.3, h1: [32, -46], h2: [26, -44], step: p.gift < 0.96 ? now * 6 : null }); bowl(246 + q, 208, 1, 1); fade(ramp(p.gift, 0.6, 1), () => { S.cloth(262, 252, 0.8, '#d98a4a', '#b56a30'); put(296, 252, 1, () => { shape('#4f8a7a', () => { g.moveTo(-6, -20); g.quadraticCurveTo(-15, -8, -6, 0); g.lineTo(6, 0); g.quadraticCurveTo(15, -8, 6, -20); }); box(-6, -25, 12, 6, '#f0d9a0', 2); }); }); } }); },
    stay({ now, p, B }) { const v = cam(p, now), go = moving(p, B, 'x'), far = p.x > 290; ground(v, now, 'dusk'); lens(v, 1, () => { if (!far) S.footprints(290, p.x, 254, 7); person('poor', 146, 250, { sit: 1, seat: 9, legs: 'cross', nod: far || go ? 0.5 : 0.2, lean: 0.18, h1: [15, -18], h2: [12, -18] }); if (far) monk('monk3', 302, 205, { now, face: -1 }); else if (go && p.x > 206) monk('monk3', p.x, 250, { now, face: -1, stand: 1, step: p.x / 7 }); else monk('monk3', p.x, 252, { now, face: -1 }); }); },
    /** 坐在各处、听不懂的人；有一点光一处一处走过去 */
    crowdDim({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'night' }); lens(v, 1, () => { const Q = [['farmer', 40, 1], ['merchant', 112, -1], ['laywoman', 180, 1], ['sailor', 250, -1], ['oldman', 318, -1], ['lady3', 384, 1]]; Q.forEach(([w, x, f], i) => { const on = ramp(p.on, i * 0.14, 0.25 + i * 0.14); if (on > 0.02) { glow(x, 196, 74, 0.75 * on, '255,222,146'); oval(x + 26 * f, 158, 4, 5, `rgba(255,246,214,${on})`); glow(x + 26 * f, 158, 24, on, '255,232,170'); } person(w, x, 244 + (i % 2) * 8, { k: 0.94, face: f, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.45, -0.05, on), h1: i % 2 ? [15, -56] : [15, -22], h2: [12, -20] }); }); }); },
    camp({ now, p }) { const v = cam(p, now); field(v, now); lens(v, 1, () => { tent(318, 230, 1.05); S.throne(306, 244, 0.95, -1); person('warking', 314, 223, { face: -1, sit: 1, seat: 24, k: 0.98, h1: p.take > 0.5 ? [24, -30] : [36, -52], h2: [14, -32] }); gem(311, 134, 0.62, now); S.chest(234, 246, 0.95); S.chest(382, 248, 0.8, 1); S.jewels(262, 256, 0.6);
      const q = p.take, x = lerp(150, 96, q); S.steed(x, 248, 0.86, now); person('fighter', x + 62, 250, { k: 0.94, face: -1, h1: [22, -64] }); S.tusker(lerp(60, -34, q), 236, 1.35, '#8f8a94', -1); person('hero', lerp(4, -84, q), 246, { k: 0.94, face: -1, step: q > 0.03 && q < 0.97 ? now * 6 : null, h1: [22, -44] }); person('sailor', 202, 258, { k: 0.92, face: 1, nod: 0.25, h1: [22, -66], h2: [16, -62] }); limb([[222, 194], [226, 206], [231, 196]], '#f4cf7d', 3); S.banner(420, 236, 120, '#e9a53f', now); S.banner(-140, 236, 110, '#e9a53f', now); }); },
    /** 国王摘下王冠。off 0 戴着 → 0.5 手举到头上 → 1 摘下来捧着；give 宝珠到了战士手里 */
    crown({ now, p }) { const v = cam(p, now); field(v, now); lens(v, 1, () => { tent(372, 230, 1.05); for (let n = 0; n < 26; n++) S.soldier(-330 + n * 17, 216 + (n % 3) * 9, 1.1, '#c0563c', '#a26a44'); const st = p.st, o = p.off, down = ramp(o, 0.55, 1), Y = 246, X = 270; const hy = lerp(-98, -58, down), hx = lerp(9, 30, down); const up = ramp(o, 0, 0.42), H = o < 0.5 ? [lerp(12, 9, up), lerp(-44, -98, up)] : [hx, hy];
      if (st < 0.5) S.throne(X + 6, Y - 2, 0.95, -1); person(o > 0.5 ? 'warkingbare' : 'warking', X, Y, { face: -1, k: 1.04, h1: H, h2: [H[0] - 6, H[1] + 1] }); const gv = ramp(p.give, 0.55, 1); if (o > 0.5) crownAt(X - hx * 1.04, Y + hy * 1.04 - 2 - (1 - down) * 6, lerp(0.8, 1, down), now, gv < 0.02); else gem(X - 4, Y - 113 * 1.04, 0.62, now);
      person('hero', 166, 250, { sit: 1, seat: 26, lean: 0.02, nod: gv > 0.5 ? 0.22 : -0.15, h1: [31, -54], h2: [26, -52] }); if (gv > 0.02) gem(lerp(X - hx, 197, gv), lerp(Y + hy - 10, 189, gv) - Math.sin(gv * Math.PI) * 14, 1.15, now); if (gv > 0.9) for (const [a, b] of [[190, 200], [197, 201], [186, 197]]) oval(a, b, 1.2, 0.8, '#6d4630'); limb([[128, 254], [204, 258]], '#8a5a34', 3); }); },
    /** 跟自己打仗的人：一个人坐着，身后三团影子（贪、怒、糊涂）一点一点退下去 */
    war({ now, p }) { const v = cam(p, now); wash(['#1a1838', '#3a2c54', '#6a4a66']); lens(v, 1, () => { ridge(214, 16, '#2c2448', 0.013, 2); flat(222, '#4a3650'); const o = p.on; for (const [x, c, d, r] of [[92, '#8a3a34', '#6a2828', 1], [200, '#7a6a2c', '#5c4f20', 1.15], [308, '#3f4a7a', '#2e365c', 1]]) fade(1 - o * 0.92, () => put(x, 226 + o * 26, r * (1 - o * 0.4), () => { shape(d, () => { g.moveTo(-52, 0); g.quadraticCurveTo(-66, -80, -24 + Math.sin(now * 1.4 + x) * 5, -128); g.quadraticCurveTo(6, -150, 30 + Math.sin(now * 1.1 + x) * 5, -118); g.quadraticCurveTo(64, -70, 52, 0); }); shape(c, () => { g.moveTo(-34, 0); g.quadraticCurveTo(-42, -60, -12 + Math.sin(now * 1.7 + x) * 5, -98); g.quadraticCurveTo(18, -104, 24, -80); g.quadraticCurveTo(42, -40, 34, 0); }); limb([[24, -88], [56, -106 + Math.sin(now * 2 + x) * 6]], d, 13); })); glow(200, 190, 60 + 120 * o, 0.35 + 0.45 * o, '255,222,146'); monk('monk', 200, 246, { now, k: 1.1 }); monk('nun', 116, 252, { now, k: 0.95 }); person('layman', 286, 252, { k: 0.95, face: -1, sit: 1, seat: 9, legs: 'cross', h1: [15, -20], h2: [12, -20] }); }); },
    dreamB({ now, p }) { const v = cam(p, now); dreamSky(v, now); lens(v, 1, () => { buddha(200, 92, now, { r: 21 }); monk('monk3', 150, 256, { now, stand: 1, palm: 1, nod: -0.16 }); for (let n = 0; n < 12; n++) sitter(270 + n * 26, 250 + (n % 3) * 9, 0.7, n * 3, { face: -1 }); for (let n = 0; n < 10; n++) sitter(90 - n * 26, 250 + (n % 3) * 9, 0.7, n * 5, {}); }); },
    dreamK({ now, p }) { const v = cam(p, now); dreamSky(v, now); lens(v, 1, () => { S.mansion(-30, 250, 0.9, { night: 1, lit: 1 }); S.bodhi(306, 254, 0.95, now, { night: 1, leaves: 1, a: ramp(p.w, 0.8, 1) }); crownAt(118, 258, 1.1, now, 0); const go = p.w < 0.97; if (go) person('warkingbare', lerp(136, 268, p.w), 258, { step: now * 5 }); else { glow(272, 206, 80, 0.6, '255,226,150'); person('warkingbare', 268, 260, { sit: 1, seat: 9, legs: 'cross', h1: [15, -18], h2: [12, -18] }); } }); },
    dreamL({ now, p }) { const v = cam(p, now), o = p.on; dreamSky(v, now); lens(v, 1, () => { for (let n = 0; n < 16; n++) sitter(-40 + n * 32, 256 + (n % 2) * 9, 0.78, n * 3, { face: n < 8 ? 1 : -1, bow: 0.5 * (1 - o) }); glow(200, 178, 170, 0.5 * o); S.lampstand(200, 252, 1.05, now, Math.max(0.01, o)); if (o < 0.6) for (let n = 0; n < 7; n++) { const u = u1(now * 0.16 + n / 7); oval(208 + Math.sin(u * 7 + n) * 6 * u, 172 - u * 60, 3 + u * 6, 3 + u * 5, `rgba(226,214,240,${0.4 * (1 - u) * (1 - o)})`); } }); },
    /** 天没亮的路，他自己是一点光，两边的人抬起头来 */
    out({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'night', harsh: 0 }); lens(v, 1, () => { const x = lerp(70, 210, p.on); glow(x, 190, 190, 0.8, '255,220,140'); S.leafhut(-10, 238, 1.4, 0.6); for (const [w, q, f] of [['farmer', 296, -1], ['laywoman', 346, -1], ['child', 256, -1], ['oldman', 398, -1]]) person(w, q, 240, { k: w === 'child' ? 0.6 : 0.9, face: f, nod: lerp(0.4, -0.05, ramp(p.on, 0.4, 0.9)) }); glow(x, 190, 70, 0.7, '255,240,190'); bowlman(x, 254, now, p.on < 0.985 ? x / 7 : null); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
