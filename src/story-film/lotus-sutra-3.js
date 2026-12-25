// 《妙法莲华经》第 3 章（方便品），「讲成故事」：佛说有一件事讲不出来，舍利弗求了三次；五千人起身走了；剩下的人听见，他们每一个都会成佛，连堆沙塔玩的孩子也算。
// 佛只画光。主角是舍利弗（橙黄袈裟）。法会用 lotus-stage.js 的灵鹫山，这一章是同一天的午后，光收了回去。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

// 舍利弗 st 0 坐 → 1 站；kn 1 跪；palm 合掌；head 往回看；leave 走的人走了多远；gone 后面空了多少；lit 每个人身后亮起一点光
const HILL = { cx: 200, cy: 150, z: 1, ray: 0, st: 0, kn: 0, palm: 0, bow: 0, head: 0, leave: 0, gone: 0, lit: 0, br: 1, buzz: 0, wind: 0 };
const START = {
  hill: { ...HILL, ray: 1, z: 0.76 }, reeds: { cx: 200, cy: 170, z: 1.5, n: 0 }, road: { cx: 130, cy: 160, z: 1.6, far: 0 }, cliff: { cx: 200, cy: 150, z: 1.1, x: 0 }, down: { cx: 200, cy: 150, z: 0.95, late: 0 },
  sieve: { cx: 200, cy: 160, z: 1.2 }, bloom: { cx: 200, cy: 150, z: 1.1, on: 0 }, night: { cx: 200, cy: 160, z: 1.1, on: 0 }, three: { cx: 200, cy: 176, z: 1.2, join: 0 }, beings: { cx: 120, cy: 160, z: 1.3, on: 0 },
  gold: { cx: 200, cy: 150, z: 1.1 }, mud: { cx: 120, cy: 160, z: 1.3 }, sand: { cx: 200, cy: 190, z: 1.4, up: 0, run: 0 }, wall: { cx: 70, cy: 160, z: 1.7 },
  tree: { cx: 200, cy: 140, z: 0.9, x: 200, gods: 0, dim: 0 }, five: { cx: 200, cy: 150, z: 1.1, x: 40 }, sea: { cx: 200, cy: 150, z: 1.4 },
};
const UP = { ...HILL, st: 1, palm: 1 };
Object.assign(START, {
  hillStop: { ...HILL, cx: 260, z: 1.3 }, hillNum: { ...HILL, cx: 60, cy: 176, z: 1.4 }, hillAsk: { ...HILL, st: 1, palm: 1, cx: 150, cy: 150, z: 1.8 }, hillNo: { ...UP, cx: 250, cy: 146, z: 1.4 }, hillNo2: { ...UP, wind: 1, cx: 230, cy: 150, z: 1.1 }, hillYes: { ...UP, st: 0, kn: 1, cx: 250, cy: 160, z: 1.5 },
  hillEmpty: { ...HILL, st: 0, kn: 1, head: 1, leave: 1, gone: 0.35, cx: 60, cy: 176, z: 1.5 }, hillOne: { ...HILL, leave: 1, gone: 0.45, cx: 290, cy: 150, z: 1.7 }, hillEnd: { ...HILL, leave: 1, gone: 0.3, cx: 270, cy: 150, z: 1.4 }, downLate: { cx: 200, cy: 150, z: 1, late: 1 },
  treeLate: { cx: 210, cy: 150, z: 1.1, x: 200, gods: 1, dim: 0.4 },
});
export const BEATS = chain(START, [
  ['光收了回去', 'hill', 7, { ray: 0, cx: 250, cy: 146, z: 0.95 }],
  ['他先叫了一个人的名字', 'hill', 6, { cx: 158, cy: 188, z: 2.2 }],
  ['诸佛的智慧深奥', 'hill', 6, { cx: 280, cy: 154, z: 1.5 }],
  ['说着说着，他停住了', 'hillStop', 6, { br: 0.7, cx: 312, cy: 146, z: 2.1 }],
  ['就算全世界都站满了', 'reeds', 8, { z: 0.72, cy: 150 }],
  ['就算人挤得像芦苇', 'reeds', 7, { n: 1, z: 1.1, cx: 260 }],
  ['舍利弗坐在最前面，一句一句', 'hillStop', 6, { cx: 152, cy: 194, z: 2.8 }],
  ['一千二百位弟子愣住了', 'hillNum', 7, { buzz: 0.4, cx: 20, cy: 186, z: 1.2 }],
  ['我们也得到了佛法', 'road', 7, { cx: 150, cy: 168, z: 1.35 }],
  ['后面的人交头接耳', 'hillNum', 6, { buzz: 1, cx: -40, cy: 196, z: 2 }],
  ['他站起来，合起手掌', 'hillNum', 7, { buzz: 0, st: 1, palm: 1, cx: 196, cy: 156, z: 1.5 }],
  ['人人都说，弟子里他学得最好', 'hillAsk', 6, { cx: 146, cy: 158, z: 2.6 }],
  ['还是说，前面还有路', 'road', 8, { far: 1, cx: 322, cy: 140, z: 0.95 }],
  ['够了，舍利弗。说这件事', 'hillNo', 6, { br: 0.75, cx: 262, cy: 146, z: 1.6 }],
  ['舍利弗没有坐下', 'hillNo', 6, { br: 1, bow: 0.35, cx: 162, cy: 156, z: 2.1 }],
  ['这是第二次', 'cliff', 8, { x: 1, cx: 214, cy: 156, z: 1.3 }],
  ['风从山顶吹过去', 'hillNo2', 6, { cx: 190, cy: 146, z: 0.74 }],
  ['舍利弗又求了第三次', 'hillNo2', 7, { st: 0, kn: 1, bow: 0.3, cx: 176, cy: 176, z: 1.9 }],
  ['他没有动，等着', 'hillNo2', 5, { cx: 168, cy: 186, z: 3.1 }],
  ['你现在已经第三次请求如来了', 'hillYes', 6, { br: 1.2, bow: 0, cx: 256, cy: 158, z: 1.6 }],
  ['话刚说完，后面有人站了起来', 'hillYes', 7, { leave: 0.35, cx: -60, cy: 170, z: 1.35 }],
  ['大约五千人', 'hillYes', 7, { leave: 0.7, gone: 0.3, cx: -110, cy: 176, z: 1.7 }],
  ['转身下山', 'down', 8, { cx: 184, cy: 150, z: 1.1 }],
  ['舍利弗回过头', 'hillEmpty', 6, { cx: 120, cy: 186, z: 1.9 }],
  ['佛没有叫住他们', 'hillEmpty', 7, { gone: 0.45, cx: 150, cy: 146, z: 0.76 }],
  ['人走完了，他才开口', 'sieve', 7, { cx: 206, cy: 164, z: 1.6 }],
  ['有一种花叫优昙钵花', 'bloom', 9, { on: 1, cx: 200, cy: 140, z: 1.6 }],
  ['佛来到世上，只为了一件事', 'night', 9, { on: 1, cx: 200, cy: 150, z: 0.95 }],
  ['没有任何第二乘或第三乘', 'hillOne', 6, { br: 1.2, cx: 258, cy: 164, z: 1.5 }],
  ['可是他从前明明说过三条路', 'three', 8, { cx: 200, cy: 170, z: 1.05 }],
  ['三条路走到后来', 'three', 8, { join: 1, cx: 200, cy: 124, z: 1.4 }],
  ['那为什么从前不讲', 'hillOne', 6, { cx: 146, cy: 184, z: 2.4 }],
  ['他一直在等', 'hillOne', 6, { br: 1.25, cx: 306, cy: 142, z: 2.3 }],
  ['很久以前，他立过一个愿', 'beings', 9, { on: 1, cx: 246, cy: 152, z: 0.98 }],
  ['从前有位佛离开了', 'gold', 8, { cx: 214, cy: 140, z: 0.95 }],
  ['有人只有砖头和泥巴', 'mud', 8, { cx: 270, cy: 158, z: 1.15 }],
  ['还有小孩子在各处游戏时', 'sand', 7, { up: 0.6, cx: 200, cy: 186, z: 1.6 }],
  ['两个孩子蹲在地上', 'sand', 7, { up: 1, cx: 200, cy: 196, z: 2.5 }],
  ['他们全都得到了菩提', 'sand', 7, { run: 1, cx: 214, cy: 168, z: 1.15 }],
  ['有人拿木棍在墙上画佛', 'wall', 9, { cx: 300, cy: 164, z: 1.35 }],
  ['下山的那五千人', 'downLate', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['接着，佛讲起他自己', 'tree', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['他在那里停了', 'tree', 9, { x: 330, cx: 236, cy: 160, z: 1.35 }],
  ['天上的神都来了', 'treeLate', 7, { cx: 200, cy: 118, z: 1.05 }],
  ['他说了，别人会当成傻话', 'treeLate', 7, { dim: 1, cx: 204, cy: 172, z: 2.1 }],
  ['他离开那棵树，走到波罗奈', 'five', 8, { x: 176, cx: 230, cy: 160, z: 1.35 }],
  ['直到有一天，他面前站满了', 'sea', 8, { cx: 200, cy: 140, z: 0.72 }],
  ['我说最高之法的时候到了', 'hillEnd', 6, { br: 1.4, cx: 300, cy: 146, z: 1.9 }],
  ['这一千二百位没有烦恼的人', 'hillEnd', 7, { lit: 1, cx: 30, cy: 176, z: 0.95 }],
  ['一千二百位。舍利弗往旁边看去', 'hillEnd', 7, { head: 1, cx: 82, cy: 192, z: 2 }],
  ['还有他自己', 'hillEnd', 6, { head: 0, cx: 152, cy: 188, z: 2.9 }],
  ['你们将会成佛', 'hillEnd', 7, { palm: 1, br: 1.4, cx: 160, cy: 142, z: 0.8 }],
  ['舍利弗合着手掌，心里', 'hillEnd', 7, { kn: 1, bow: 0.15, cx: 196, cy: 170, z: 1.8 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, walker, beam, seat, cam, stars, ridge, flat, curve, shape, u1, tree, stupa } = S;
  const GONE = Array.from({ length: 34 }, (_, i) => ({ i, x: -330 + (i % 17) * 24 + RN[i] * 14, y: 206 + Math.floor(i / 17) * 9, t: RN[i + 40] * 0.35 })); // 起身的那些人
  const hill = ({ now, p }) => {
    const v = cam(p, now); S.peak(v, now, { time: 'day' }); if (p.ray > 0.02) { g.fillStyle = `rgba(34,30,84,${0.5 * cl(p.ray * 1.4)})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => beam(PEAK.seat - 2, PEAK.light - 8, Math.PI + 0.13, 1500, 210, p.ray, '255,244,200', 0.8)); }
    lens(v, 1, () => {
      // 菩萨的光
      for (let n = 0; n < 7; n++) bodhisattva(['255,190,190', '178,236,206', '200,226,255', '214,186,255'][n % 4], [40, 76, 112, 470, 506, -12, -60][n], [150, 136, 152, 140, 152, 144, 156][n], now, { r: 5, seat: 0, bright: 0.5 }); bodhisattva('maitreya', 204, 138, now, { r: 7.5 }); bodhisattva('manjushri', 246, 142, now, { r: 7.5 });
      if (p.lit > 0.02) for (let n = 0; n < 14; n++) glow(-430 + n * 52, 190, 44, 0.6 * p.lit, '255,226,150');
      listeners(-460, 250, 203, 23, 1, 0.5, now, { gone: p.gone, bow: p.palm > 0.5 && p.lit > 0.5 ? 0.4 : 0 }); listeners(-460, 250, 210, 22, 2, 0.53, now + Math.sin(now * 3) * p.buzz, { gone: p.gone, face: p.buzz > 0.5 && Math.sin(now * 0.8) > 0 ? -1 : 1, o: 24 }); listeners(410, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90, gone: p.gone * 0.5 });
      if (p.lit > 0.02) for (let n = 0; n < 40; n++) { const x = -450 + n * 18, y = 178 - (n % 3) * 9 + Math.sin(now * 0.9 + n) * 1.6; oval(x, y, 4.4, 4.9, `rgba(255,222,140,${0.35 * p.lit})`); oval(x, y, 1.9, 2.3, `rgba(255,252,232,${0.95 * p.lit})`); }
      if (p.leave > 0.02 && p.leave < 0.995) for (const q of GONE) { const t = cl((p.leave - q.t * 0.5) / 0.55), go = cl((t - 0.45) / 0.55); if (t <= 0.02) sitter(q.x, q.y, 0.56, q.i * 3, { lay: q.i % 3 === 0 }); else walker(q.x - go * 620 * (0.8 + RN[q.i + 9] * 0.4), q.y + go * 8, 0.56 * lerp(0.8, 1.12, cl(t * 3)), q.i * 3, { lay: q.i % 3 === 0, face: go > 0.02 ? -1 : 1, step: go > 0.02 && go < 0.99 ? now * 6 + q.i : null }); }
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { bright: p.br });
      const back = p.head > 0.5 ? -1 : 1, q = p.lit > 0.5 ? p.palm : 0;
      const bz = Math.sin(now * 1.1) > 0 ? 1 : 0; monk('kashyapa', 34, 240, { now, palm: q, bow: q * 0.2, face: p.buzz > 0.2 && bz ? 1 : 1 }); monk('maudgalyayana', 88, 246, { now, palm: q, bow: q * 0.2, face: p.buzz > 0.2 && bz ? -1 : 1 });
      monk('monk3', -38, 244, { now, palm: q, face: p.buzz > 0.2 ? -1 : 1 }); monk('monk2', -92, 240, { now, palm: q, face: 1, nod: p.buzz * 0.1 }); monk('gotami', 440, 240, { now, face: -1, palm: Math.max(q, 0.5) }); monk('nun', 488, 246, { now, face: -1, palm: q }); monk('ananda', 388, 246, { now, face: -1, palm: q });
      monk('shariputra', 150, 243, { now, face: back, stand: p.st, kneel: p.kn > 0.5 ? 1 : 0, palm: p.palm, bow: p.bow });
      if (p.wind > 0.02) for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * (0.22 + RN[n + 8] * 0.12)), x = -330 + u * 900, y = 130 + RN[n + 30] * 110 + Math.sin(u * 12 + n) * 9; put(x, y, 0.8, () => oval(0, 0, 4.4, 1.9, n % 3 ? '#8cb572' : '#e6c06a'), now * 3 + n); limb([[x - 34, y + 3], [x - 10, y]], `rgba(255,255,255,${0.32 * p.wind})`, 1.4); }
    });
  };
  /** 一条走了很久的路：他坐在他以为的尽头，前面起着雾；far 1 雾散了，路还在往前 */
  const roadSet = ({ now, p }) => { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#9a7a9c', '#8a7f8a'], y: 196 }); const f = p.far;
    lens(v, 0.5, () => { poly([[60, 300], [260, 150], [420, 96], [560, 128], [900, 210], [1300, 300]], '#9f8a94'); if (f > 0.02) { curve(`rgba(250,226,180,${f})`, 6, () => { g.moveTo(300, 224); g.quadraticCurveTo(420, 200, 350, 172); g.quadraticCurveTo(300, 148, 400, 128); g.quadraticCurveTo(432, 116, 420, 98); }); buddha(420, 78, now, { r: 13, a: f }); } });
    lens(v, 1, () => { flat(216, '#8f9a72'); poly([[-900, 262], [-900, 236], [160, 230], [300, 226], [420, 214], [380, 212], [470, 206], [520, 208], [470, 220], [360, 244], [200, 258]], '#ecd2a0'); for (const [x, k] of [[-120, 1], [20, 0.8], [640, 1.2]]) tree(x, 232, k, '#7f9a6a', '#697f58'); // 尽头的小亭子
      box(112, 160, 7, 76, '#a8693c'); box(214, 160, 7, 76, '#a8693c'); S.vault(100, 234, 162, 24, '#c4633f', '#9f4a30'); box(106, 232, 124, 7, '#e2cfa6', 2);
      monk('monk3', 140, 234, { now, k: 0.8 }); monk('shariputra', 184, 234, { now, k: 0.86, stand: f > 0.02 ? 1 : 0, nod: -0.1 * f }); monk('monk2', 92, 246, { now, k: 0.8 });
      for (let n = 0; n < 9; n++) oval(330 + (n % 3) * 90 + Math.sin(now * 0.3 + n) * 12 + f * 260, 226 - Math.floor(n / 3) * 34, 110, 25, `rgba(250,236,228,${0.55 * (1 - f)})`); }); };
  const down = ({ now, p }) => { const v = cam(p, now); const t = p.late ? 'dusk' : 'day'; S.sky(t, v, now, { sun: p.late ? [70, 130, 20] : null, hills: p.late ? ['#8a5580', '#6f4872'] : ['#93a9b8', '#7fa08c'], y: 214 }); lens(v, 1, () => { const R = p.late ? ['#8a5f62', '#c98a70', '#7a5058'] : ['#a98f70', '#e0c69a', '#94795c']; poly([[-1500, 700], [-1500, 300], [-300, 286], [-40, 262], [120, 206], [250, 132], [330, 104], [470, 100], [700, 130], [1900, 170], [1900, 700]], R[0]); buddha(404, 72, now, { r: 13 }); listeners(330, 480, 100, 7, 1, 0.3, now);
      curve(R[1], 20, () => { g.moveTo(330, 108); g.bezierCurveTo(240, 140, 300, 178, 200, 196); g.bezierCurveTo(90, 214, 200, 250, 60, 262); g.bezierCurveTo(-60, 274, -200, 292, -500, 296); }); const P = (u) => { const B = [[330, 108], [240, 140], [300, 178], [200, 196], [90, 214], [200, 250], [60, 262], [-60, 274], [-200, 292], [-500, 296]], s = u < 0.3 ? 0 : u < 0.6 ? 1 : 2, k = s === 0 ? u / 0.3 : s === 1 ? (u - 0.3) / 0.3 : (u - 0.6) / 0.4, b = B.slice(s * 3, s * 3 + 4), m = 1 - k; return [0, 1].map((i) => m * m * m * b[0][i] + 3 * m * m * k * b[1][i] + 3 * m * k * k * b[2][i] + k * k * k * b[3][i]); };
      for (let n = 0; n < 34; n++) { const u = u1(n / 34 + now * 0.012), [x, y] = P(u), [x2] = P(Math.min(1, u + 0.02)); walker(x, y + 3 + (n % 2) * 4, lerp(0.34, 1.15, u), n * 3, { lay: n % 3 === 0, face: x2 < x ? -1 : 1, step: now * 6 + n }); } S.rock(300, 214, 1.4, R[2], '#7a6250'); S.bush(150, 244, 0.9, p.late ? '#7a6a5e' : '#7f9a5e'); S.rock(20, 300, 1.6, R[2], '#7a6250'); }); };
  const palms = (who, x, y, k, f, now, o = {}) => person(who, x, y, { k, face: f, h1: [17, -66], h2: [15, -64], breath: Math.sin(now * 1.3 + x) * 0.5, ...o });
  return {
    hill, hillStop: hill, hillNum: hill, hillAsk: hill, hillNo: hill, hillNo2: hill, hillYes: hill, hillEmpty: hill, hillOne: hill, hillEnd: hill, road: roadSet, down, downLate: down,
    /** 满世界都是舍利弗，一直挤到天边；n 1 再长出芦苇和竹子 */
    reeds({ now, p }) { const v = cam(p, now); wash(['#3f5f86', '#9ab0a4', '#f0dcae'], -100, 200); lens(v, 0.3, () => ridge(150, 20, '#8fa39a', 0.012, 2)); lens(v, 1, () => { flat(140, '#c9b07e'); for (let r = 0; r < 9; r++) { const k = 0.2 + r * 0.075, y = 146 + r * r * 1.5 + r * 5, w = 33 * k; for (let x = -340 + (r % 2) * w * 0.5; x < 760; x += w) sitter(x, y, k, 0, { bow: 0.25 + 0.15 * Math.sin(now * 0.8 + x) }); if (p.n > 0.02 && r % 2) for (let x = -340; x < 760; x += 15) { const i = Math.floor((x + 400) / 15 + r * 31) % 400, h = (30 + RN[i] * 34) * k * 2.4 * p.n, q = Math.sin(now * 1.2 + x * 0.05) * 3; limb([[x + RN[i + 60] * 9, y + 4], [x + RN[i + 60] * 9 + q, y + 4 - h]], i % 3 ? '#7f9a56' : '#a3b56a', 2.4 * k + 0.6); } } }); },
    /** 骄傲的比丘昂着头往悬崖边走 */
    cliff({ now, p, B }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#7a4a78', '#5f3f68'], y: 200 }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [180, 228], [262, 232], [250, 262], [268, 300], [246, 360], [258, 900]], '#a87058'); poly([[180, 228], [262, 232], [250, 262], [268, 300], [246, 360], [258, 900], [210, 900], [216, 300]], '#7f4f48'); poly([[258, 900], [250, 420], [390, 420], [384, 900]], '#2a1a38'); poly([[262, 232], [250, 262], [268, 300], [246, 360], [258, 900], [392, 900], [402, 300], [388, 262], [396, 226]], 'rgba(38,22,52,.88)'); poly([[396, 226], [388, 262], [402, 300], [392, 900], [1900, 900], [1900, 238], [520, 224]], '#a87058'); const go = Math.abs((B.p.x ?? 0) - p.x) > 0.02, x = lerp(40, 222, p.x); person('proud', x, 232, { step: go ? x / 7 : null, nod: -0.3, lean: -0.06 }); person('proud2', x - 66, 233, { step: go ? x / 7 + 1 : null, nod: -0.26, lean: -0.05 }); person('layman', x - 128, 233, { step: go ? x / 7 + 2 : null, nod: -0.24 }); for (let n = 0; n < 4; n++) { const u = u1(now * 0.35 + n * 0.25); oval(258 + n * 4, 234 + u * u * 150, 2.6, 2.2, `rgba(190,130,100,${1 - u})`); } }); },
    /** 簸米：空壳被风吹走，米落回筐里 */
    sieve({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { S.leafhut(20, 230, 1.2); const u = u1(now * 0.5), up = Math.sin(u * Math.PI); person('laywoman', 186, 240, { lean: 0.12, h1: [36, -48 - up * 9], h2: [30, -46 - up * 9] }); const bx = 226, by = 196 - up * 9; for (let n = 0; n < 26; n++) { const w = RN[n + 5]; oval(bx - 19 + RN[n] * 40, by - 6 - Math.sin(u1(u + w * 0.1) * Math.PI) * (16 + w * 18), 2, 1.5, '#fff6dc'); } for (let n = 0; n < 24; n++) { const q = u1(now * 0.4 + n / 24); oval(bx + q * 190 + RN[n] * 16, by - 26 - Math.sin(q * 3) * 22 - RN[n + 9] * 20 + q * 22, 2.4, 1.1, `rgba(214,168,96,${0.95 * (1 - q)})`, q * 9 + n); } poly([[bx - 28, by - 6], [bx + 28, by - 8], [bx + 20, by + 5], [bx - 20, by + 6]], '#c9985a'); limb([[bx - 28, by - 6], [bx + 28, by - 8]], '#e8c284', 3); S.basket(252, 246, 1.1, 0); shape('#fff0cc', () => { g.moveTo(235, 228); g.quadraticCurveTo(252, 212, 269, 228); }); }); },
    /** 优昙钵花：枝头一个花苞，慢慢打开 */
    bloom({ now, p }) { const v = cam(p, now), o = p.on; wash(['#0d1236', '#22285e', '#5a4a80']); lens(v, 0.12, () => { stars(1, now); glow(320, 40, 100, 0.5, '214,224,255'); oval(320, 40, 15, 15, '#f3eedb'); }); lens(v, 0.4, () => { for (let n = -5; n < 11; n++) tree(n * 80, 260, 1.5, '#26365e', '#202d52'); }); lens(v, 1, () => { curve('#5a4a58', 13, () => { g.moveTo(-500, 330); g.quadraticCurveTo(60, 260, 196, 192); }); curve('#5a4a58', 7, () => { g.moveTo(60, 262); g.quadraticCurveTo(170, 280, 330, 250); }); const lf = (x, y, r, k, c) => put(x, y, k, () => { shape(c, () => { g.moveTo(0, 0); g.quadraticCurveTo(24, -20, 58, 0); g.quadraticCurveTo(24, 18, 0, 0); }); limb([[4, 0], [50, 0]], '#2f5a58', 1.8); }, r + Math.sin(now * 0.8 + x) * 0.04); lf(140, 218, -2.2, 1, '#3f7470'); lf(172, 206, 0.6, 1.1, '#4a8478'); lf(90, 240, 1, 1, '#3f7470'); lf(270, 262, -0.6, 1.1, '#4a8478'); lf(326, 250, 0.3, 1.1, '#3f7470'); lf(20, 262, -1.8, 1.1, '#4a8478');
      glow(200, 150, 130 * o + 20, 0.75 * o, '255,232,170'); for (const [m, h, q, c, w] of [[7, 62, 1.25, '#e9b9c8', 15], [6, 54, 0.85, '#f8dbe0', 14], [5, 42, 0.5, '#fff4ea', 11]]) for (let n = 0; n < m; n++) { const a = ((n - (m - 1) / 2) / ((m - 1) / 2)) * q * lerp(0.12, 1, o); put(200, 190, lerp(0.62, 1, o), () => shape(c, () => { g.moveTo(0, 0); g.quadraticCurveTo(-w, -h * 0.55, 0, -h); g.quadraticCurveTo(w, -h * 0.55, 0, 0); }), a); } shape('#4a8478', () => { g.moveTo(184, 184); g.quadraticCurveTo(200, 206, 216, 184); g.quadraticCurveTo(208, 190, 200, 178); g.quadraticCurveTo(192, 190, 184, 184); }); for (let n = 0; n < 12; n++) { const u = u1(RN[n] + now * 0.1); oval(200 + Math.sin(n * 2.1) * (20 + u * 50), 150 - u * 80, 1.6, 1.6, `rgba(255,240,196,${o * Math.sin(Math.PI * u)})`); } }); },
    /** 黑夜里一群人，光从佛那里一个一个传开，谁都看得见了 */
    night({ now, p }) { const v = cam(p, now); wash(['#0a0d2a', '#141a44', '#2a2a5a']); lens(v, 0.12, () => stars(0.8, now)); lens(v, 1, () => { lens(v, 0, () => {}); ridge(212, 26, '#1b2350', 0.012, 2); flat(214, '#1a1f45'); buddha(200, 136, now, { r: 22 }); glow(200, 230, lerp(60, 420, p.on), 0.5, '255,214,140'); const W8 = ['farmer', 'child', 'merchant', 'laywoman', 'poor', 'king', 'digger', 'girl', 'sailor', 'nun', 'prisoner', 'layman']; [150, 252, 108, 296, 62, 342, 16, 388, -34, 436, -86, 488].forEach((x, i) => { const on = ramp(p.on, 0.1 + i * 0.06, 0.32 + i * 0.06), f = x < 200 ? 1 : -1, k = (['child', 'girl'].includes(W8[i]) ? 0.62 : 0.9), y = 240 + (i % 3) * 7; if (on > 0.03) glow(x, y - 60 * k, 62, 0.65 * on, '255,222,146'); person(W8[i], x, y, { k, face: f, nod: lerp(0.45, -0.12, on), lean: lerp(0.18, 0, on) }); if (on < 0.98) fade(0.72 * (1 - on), () => { put(x, y, k * f, () => { oval(8, -92, 15, 16, '#161a40'); poly([[-16, -82], [18, -82], [18, 1], [-14, 1]], '#161a40'); }); }); }); }); },
    /** 三条路，从三个方向来，合成一条，通到光那里 */
    three({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#9a7a9c', '#8a7f8a'], y: 128 }); lens(v, 1, () => { ridge(134, 12, '#8f9a7a', 0.013, 1); flat(134, '#9fb07c'); const c = '#f3dcae'; buddha(200, 92, now, { r: 13, bright: 0.8 + 0.4 * p.join }); const R = [(s) => { g.moveTo(-150, 330); g.quadraticCurveTo(40, 230, 176, 184); }, () => { g.moveTo(200, 340); g.lineTo(200, 184); }, () => { g.moveTo(550, 330); g.quadraticCurveTo(360, 230, 224, 184); }]; R.forEach((f) => curve(c, 22, f)); poly([[160, 200], [240, 200], [210, 134], [190, 134]], c); for (const [x, y, k] of [[60, 180, 0.6], [330, 176, 0.6], [120, 160, 0.4], [280, 158, 0.4], [-60, 230, 1.1], [470, 236, 1.1], [110, 270, 0.9], [300, 276, 0.9]]) tree(x, y, k, '#6f9f6a', '#588650');
      const j = p.join, at = (x0, y0, x1, y1, u) => [lerp(x0, x1, u), lerp(y0, y1, u)], k = lerp(0.7, 0.34, j), st = now * 5; for (let n = 0; n < 3; n++) { const [x, y] = at(48 - n * 34, 238 + n * 18, 194 + n * 3, 158 + n * 16, j); walker(x, y, k * 1.15, n * 3, { step: st + n }); } { const [x, y] = at(200, 262, 202, 146, j); walker(x, y, k * 1.25, 4, { step: st }); } { const [x, y] = at(352, 238, 210, 172, j); bodhisattva('178,236,206', x, y - 22 * k * 2, now, { r: 8 * k * 1.4, seat: 0 }); for (let n = 0; n < 3; n++) walker(x + (20 + n * 22) * (1 - j * 0.6), y + 6 + n * 8, k, n * 5 + 1, { lay: 1, face: -1, step: st + n * 2 }); } }); },
    /** 一切活着的，都像他一样，自己会发光 */
    beings({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { buddha(-10, 150, now, { r: 18 }); const L = [[70, 0], [130, 1], [188, 2], [252, 3], [318, 4], [384, 5], [452, 6]]; for (const [x, i] of L) { const on = ramp(p.on, 0.08 + i * 0.1, 0.34 + i * 0.1); if (on > 0.02) { glow(x, 196, 74, 0.8 * on, '255,226,150'); glow(x, 196, 30, 0.6 * on, '255,244,210'); } if (i === 0) palms('farmer', x, 240, 0.9, -1, now); if (i === 1) person('girl', x, 242, { k: 0.62, face: -1, h1: [17, -66], h2: [15, -64] }); if (i === 2) S.deer(x, 242, 1.1, now, -1); if (i === 3) S.ox(x, 242, 0.95, now, { face: -1, c: '#d9a26a', d: '#b47f4c' }); if (i === 4) person('prisoner', x, 242, { k: 0.92, face: -1, nod: 0.1, h1: [17, -66], h2: [15, -64] }); if (i === 5) { put(x, 240, 1, () => { oval(0, -12, 15, 9, '#8f86b0'); poly([[-12, -14], [-24, -4], [-10, -7]], '#6f6894'); oval(12, -23, 6, 6, '#8f86b0'); poly([[17, -24], [25, -21], [17, -20]], '#e0a040'); limb([[-2, -4], [-2, 0]], '#e0a040', 2); limb([[4, -4], [4, 0]], '#e0a040', 2); }, 0, -1); } if (i === 6) person('oldman', x, 242, { k: 0.9, face: -1, lean: 0.24, h1: [17, -56] }); } }); },
    gold({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#a68a9c', '#8f8a8a'], y: 206 }); lens(v, 1, () => { flat(216, '#b9b07e'); stupa(96, 236, 0.66, now); put(300, 236, 0.66, () => { glow(0, -110, 190, 0.45, '190,226,255'); const c = 'rgba(214,240,250,.92)', d = 'rgba(166,206,232,.95)'; box(-80, -22, 160, 22, d, 2); poly([[-60, -22], [60, -22], [52, -90], [-52, -90]], c); shape(c, () => { g.moveTo(-54, -90); g.bezierCurveTo(-60, -160, -28, -176, 0, -176); g.bezierCurveTo(28, -176, 60, -160, 54, -90); }); shape(d, () => { g.moveTo(18, -90); g.bezierCurveTo(30, -140, 18, -170, 4, -176); g.bezierCurveTo(34, -174, 60, -156, 54, -90); }); poly([[-13, -176], [13, -176], [0, -250]], c); limb([[-60, -90], [60, -90]], '#ffffff', 3); limb([[-34, -100], [-30, -146]], '#ffffff', 5); limb([[-54, -40], [-50, -76]], '#ffffff', 4); }); palms('merchant', 188, 244, 0.8, -1, now, { nod: -0.14 }); palms('lady', 214, 246, 0.78, 1, now, { nod: -0.14 }); palms('steward', 384, 246, 0.8, -1, now, { nod: -0.1 }); person('digger', 28, 246, { k: 0.8, h1: [30, -58], h2: [26, -54] }); box(46, 190, 14, 9, '#f0b451', 2); }); },
    mud({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', harsh: 0 }); lens(v, 1, () => { // 砖塔
      for (let r = 0; r < 7; r++) for (let n = 0; n < 6 - Math.floor(r * 0.7); n++) { const m = 6 - Math.floor(r * 0.7); box(90 + (n - m / 2) * 19 + (r % 2) * 4, 228 - r * 11, 18, 10, ['#c06a48', '#ad5a3c', '#cf7f58'][(n + r * 2) % 3], 1); } person('digger', 24, 240, { k: 0.92, lean: 0.24, h1: [38, -48 - Math.sin(now * 2) * 3], h2: [33, -46] }); box(54, 190 - Math.sin(now * 2) * 3, 17, 9, '#c06a48', 1); S.basket(-24, 246, 0.9, 1);
      shape('#8f6a4e', () => { g.moveTo(276, 242); g.quadraticCurveTo(312, 176, 344, 172); g.quadraticCurveTo(384, 178, 418, 242); }); shape('#a8805e', () => { g.moveTo(300, 222); g.quadraticCurveTo(320, 184, 346, 178); g.quadraticCurveTo(334, 200, 340, 228); }); S.bush(262, 244, 0.7, '#8a9a62'); person('poor', 262, 246, { k: 0.92, lean: 0.42, nod: 0.1, h1: [40, -36 + Math.sin(now * 2.2) * 3], h2: [34, -32 + Math.sin(now * 2.2) * 3] }); limb([[344, 172], [344, 154]], '#7a5a42', 2); poly([[344, 154], [360, 159], [344, 165]], '#e9b357'); }); },
    /** 两个孩子堆沙塔；run 1 跑去玩别的，沙塔留在那里亮起来 */
    sand({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [320, 30, 17], hills: ['#a3b8b4', '#8caf9a'], y: 190 }); lens(v, 0.8, () => { S.river(192, 26, now); }); lens(v, 1, () => { flat(216, '#ecd9a6'); for (let n = 0; n < 30; n++) oval(-200 + RN[n] * 820, 224 + RN[n + 40] * 70, 3, 1.3, '#d8c084'); const h = 46 * p.up; if (p.run > 0.02) glow(200, 214, 90 * p.run, 0.85, '255,232,160'); shape('#d9b878', () => { g.moveTo(166, 242); g.quadraticCurveTo(178, 242 - h * 0.5, 188, 242 - h * 0.72); g.quadraticCurveTo(200, 238 - h * 1.1, 212, 242 - h * 0.72); g.quadraticCurveTo(222, 242 - h * 0.5, 236, 242); }); shape('#c29f60', () => { g.moveTo(206, 242); g.quadraticCurveTo(212, 242 - h * 0.6, 204, 240 - h * 0.95); g.quadraticCurveTo(222, 242 - h * 0.5, 236, 242); }); if (h > 30) { limb([[176, 242 - h * 0.34], [226, 242 - h * 0.34]], '#c29f60', 1.6); limb([[184, 242 - h * 0.62], [217, 242 - h * 0.62]], '#c29f60', 1.6); const f = ramp(p.up, 0.8, 1); limb([[200, 240 - h], [200, 240 - h - 12 * f]], '#5d9a62', 1.8); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU - 1.57; oval(200 + Math.cos(t) * 4 * f, 240 - h - 15 * f + Math.sin(t) * 4 * f, 3.2 * f, 3.2 * f, '#f09aac'); } oval(200, 240 - h - 15 * f, 2 * f, 2 * f, '#fff0c0'); }
      const r = p.run, pat = Math.sin(now * 4) * 3; if (r < 0.02) { person('boy', 150, 246, { k: 0.66, sit: 1, seat: 12, lean: 0.4, nod: 0.12, h1: [42, -24 + pat], h2: [36, -18 - pat] }); person('girl', 252, 247, { k: 0.64, face: -1, sit: 1, seat: 12, lean: 0.42, nod: 0.12, h1: [42, -30 - pat], h2: [36, -18] }); } else { person('boy', 150 + r * 190, 240, { k: 0.66, step: now * 9, lean: 0.2, h1: [22, -64], h2: [-12, -60] }); person('girl', 252 + r * 130, 246, { k: 0.64, step: now * 9 + 1, lean: 0.2, h1: [22, -66], h2: [-12, -62] }); } if (r > 0.02) buddha(200, 92, now, { r: 13, a: ramp(r, 0.5, 1) }); }); },
    /** 墙边：孩子拿木棍画着玩，有人吹笛，有人路过点一下头 */
    wall({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: null }); lens(v, 1, () => { box(-1500, 96, 1720, 140, '#e6c79a'); limb([[-1500, 96], [220, 96]], '#c4633f', 8); box(210, 88, 16, 148, '#d2a878'); flat(232, '#b98068'); const T = Math.sin(now * 2.4); curve('#a8693c', 3, () => { g.arc(86, 146, 13, 0, TAU); }); for (let n = 0; n < 9; n++) { const t = Math.PI + (n / 8) * Math.PI; limb([[86 + Math.cos(t) * 19, 146 + Math.sin(t) * 19], [86 + Math.cos(t) * 25, 146 + Math.sin(t) * 25]], '#a8693c', 2.4); } curve('#a8693c', 3, () => { g.moveTo(58, 180); g.quadraticCurveTo(66, 166, 76, 178); g.quadraticCurveTo(86, 162, 96, 178); g.quadraticCurveTo(106, 166, 114, 180); g.quadraticCurveTo(86, 192, 58, 180); }); person('boy2', 42, 240, { k: 0.72, h1: [26, -72 + T * 4], nod: -0.12 }); limb([[60, 188 + T * 3], [72, 178 + T * 3]], '#7a4a2a', 3);
      stupa(310, 236, 0.5, now); person('traveller2', 252, 242, { k: 0.9, sit: 1, seat: 16, h1: [22, -52], h2: [29, -48] }); box(238, 228, 26, 15, '#a89088', 3); limb([[264, 196], [294, 190]], '#e9c27a', 3.4); for (let n = 0; n < 5; n++) { const u = u1(now * 0.3 + n / 5); oval(296 + u * 46, 186 - u * 40 + Math.sin(u * 9) * 5, 2.4 * (1 - u) + 0.8, 2.4 * (1 - u) + 0.8, `rgba(255,240,196,${1 - u})`); } person('traveller', 388, 243, { k: 0.94, face: -1, nod: 0.3 + 0.12 * Math.sin(now * 1.6), lean: 0.1 }); S.bale; limb([[380, 170], [408, 164]], '#8a5a34', 4); }); },
    tree: treeSet, treeLate: treeSet,
    /** 波罗奈的鹿野苑：五个人坐着，听他第一次开口 */
    five({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.2 }); lens(v, 1, () => { S.deer(20, 238, 1, now, 1, 1); S.deer(-40, 240, 0.9, now, 1); S.footprints(-120, p.x - 18, 240, 12); buddha(p.x, 176, now, { r: 17 }); [['kaundinya', 262], ['ascetic', 304], ['monk2', 344], ['ascetic3', 386], ['monk3', 428]].forEach(([w, x], i) => (i % 2 ? person(w, x, 246 + (i % 2) * 5, { k: 0.88, face: -1, sit: 1, seat: 9, legs: 'cross', h1: [14, -44], h2: [13, -42] }) : monk(w, x, 246, { now, k: 0.9, face: -1, palm: 1 }))); }); },
    /** 合着手掌的人，一直站到天边 */
    sea({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#9a7a9c', '#8a7f8a'], y: 150 }); lens(v, 1, () => { flat(152, '#c9a27a'); for (let r = 0; r < 7; r++) { const k = 0.2 + r * 0.075, y = 158 + r * 7 + r * r * 1.2, w = 20 * k; for (let x = -420 + (r % 2) * w * 0.7; x < 820; x += w * 1.25) { const i = Math.floor((x + 420) / w) + r * 57; walker(x, y, k, i, { lay: i % 3 === 0 }); } } buddha(200, 96, now, { r: 21 }); ['monk', 'laywoman', 'monk2', 'layman', 'nun', 'king', 'monk4', 'woman2'].forEach((w, i) => { const x = -30 + i * 66, f = x < 200 ? 1 : -1; w[0] === 'm' || w === 'nun' ? monk(w, x, 268, { now, k: 0.92, stand: 1, palm: 1, face: f, nod: -0.16 }) : palms(w, x, 268, 0.92, f, now, { nod: -0.16 }); }); }); },
  };
  /** 他刚成佛的那棵树下：光停着，又在树下走过来走过去；gods 天神来了；dim 暗下去 */
  function treeSet({ now, p, B }) { const v = cam(p, now); S.wild(v, now, { time: 'night' }); if (p.gods > 0.02) lens(v, 1, () => { S.devas(200, 34, p.gods, now, 7, 52); S.devas(200, 78, p.gods * 0.8, now + 3, 6, 70); }); lens(v, 1, () => { S.figtree(200, 236, 1.05, now, { night: 1, leaves: 1, a: 0.3 * (1 - p.dim) }); const back = Math.abs((B.p.x ?? 200) - 200) > 2, x = back ? 200 + Math.sin(cl((p.x - 200) / 130) * TAU) * 96 : 200; S.grass(200, 242, 1); S.footprints(108, 292, 252, 12, 'rgba(255,232,170,.35)'); buddha(x, 192, now, { r: 18, bright: lerp(1, 0.4, p.dim), still: p.dim > 0.5 ? 1 : 0 }); if (p.dim > 0.5) { g.fillStyle = `rgba(8,8,32,${0.35 * (p.dim - 0.5) * 2})`; g.fillRect(-1600, -900, 3600, 2200); buddha(x, 192, now, { r: 15, bright: 0.5, still: 1, a: 0.8 }); } }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
