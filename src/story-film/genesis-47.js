// 《创世记》第 47 章，「讲成故事」的写法：约瑟安顿好一家人，又替法老收下了全埃及的银子、牲畜和田地；老父亲只求他一件事，不要葬在这里。
// 换粮那一段跟着同一家埃及农民走：一小袋银子 → 一头牛 → 一块田 → 五个筐里的四个。人和布景见 bible-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const START = {
  hall: { cx: 170, cy: 142, z: 1.1, jx: 226, five: 0, jac: 0, bless: 0, ask: 0, turn: 0, give: 0, leave: 0 },
  goshen: { cx: 200, cy: 150, z: 1.05, camp: 0, food: 0, pair: 0 },
  granary: { cx: 200, cy: 150, z: 1.1, silver: 0, crowd: 0, shout: 0, weak: 0, point: 0, late: 0 },
  gate: { cx: 210, cy: 140, z: 1, herd: 0 }, road: { back: 0 },
  plot: { cx: 200, cy: 150, z: 0.95, crack: 1, reach: 0, alone: 0, green: 0 },
  sold: { cx: 200, cy: 150, z: 1.2, coin: 0 }, coat: { cx: 190, cy: 160, z: 1.2 },
  map: { on: 0 }, move: { cx: 200, cy: 146, z: 1 }, temple: { cx: 200, cy: 140, z: 0.95 },
  seed: { cx: 200, cy: 150, z: 1.1, scoop: 0, five: 0, split: 0, kneel: 0 },
  bed: { cx: 230, cy: 150, z: 1.05, kneel: 0, hand: 0, plead: 0, bow: 0 },
  cave: { cx: 200, cy: 150, z: 0.9 }, out: { cx: 200, cy: 150, z: 1.3, x: 150 }, court: { cx: 220, cy: 150, z: 1.05, run: 0 },
};
export const BEATS = chain(START, [
  ['约瑟走进大厅', 'hall', 7, { cx: 190, cy: 134, z: 0.82 }],
  ['「我父亲和我的兄弟们，」', 'goshen', 7, { cx: 205, cy: 152, z: 1.2 }],
  ['五双走惯沙土的脚', 'hall', 6, { cx: 80, cy: 226, z: 2.7, five: 1 }],
  ['约瑟站在旁边', 'hall', 6, { cx: 226, cy: 160, z: 1.9 }],
  ['「你们是做什么的？」', 'hall', 5, { cx: 308, cy: 160, z: 1.8, ask: 1 }],
  ['五个人没有躲', 'hall', 7, { cx: 92, cy: 166, z: 1.35, ask: 0 }],
  ['法老没有看他们', 'hall', 6, { cx: 278, cy: 148, z: 1.75, turn: 1 }],
  ['「埃及地就在你面前，」', 'hall', 7, { cx: 180, cy: 138, z: 0.86, give: 1 }],
  ['约瑟这才松了一口气', 'sold', 6, { cx: 230, cy: 156, z: 1.15 }],
  ['扶着一个老人回来', 'hall', 7, { cx: 140, cy: 160, z: 1.35, jac: 1, jx: 118 }],
  ['一边是坐在金椅子上的王', 'hall', 7, { cx: 206, cy: 140, z: 0.95 }],
  ['他抬起手，为法老祝福', 'hall', 6, { cx: 172, cy: 152, z: 2.1, bless: 1 }],
  ['「你一生的年日有多少了？」', 'hall', 6, { cx: 304, cy: 146, z: 1.8, bless: 0, ask: 1 }],
  ['雅各歇了一口气', 'hall', 7, { cx: 160, cy: 150, z: 2.6, ask: 0 }],
  ['有二十二年，父亲以为他死了', 'coat', 8, { cx: 184, cy: 184, z: 2.2 }],
  ['法老没有再问', 'hall', 7, { cx: 70, cy: 156, z: 1.2, jac: 1, jx: 118, leave: 1 }],
  ['约瑟在歌珊给了他们一块地', 'goshen', 7, { cx: 200, cy: 142, z: 0.8, camp: 1 }],
  ['粮食按孩子的人数送来', 'goshen', 7, { cx: 146, cy: 182, z: 1.8, food: 1 }],
  ['可是走出歌珊', 'plot', 7, { cx: 200, cy: 142, z: 0.75 }],
  ['一头牛，河边一块田', 'plot', 7, { cx: 178, cy: 172, z: 1.5 }],
  ['把一小袋银子倒在秤盘上', 'granary', 7, { cx: 222, cy: 168, z: 2, silver: 1 }],
  ['后面的人一个接一个', 'gate', 7, { cx: 200, cy: 142, z: 1 }],
  ['他的两只手是空的', 'granary', 6, { cx: 172, cy: 178, z: 2.9, silver: 0 }],
  ['仓门口站满了人', 'granary', 7, { cx: 150, cy: 142, z: 0.82, crowd: 1, shout: 1 }],
  ['约瑟看着那些空着的手', 'granary', 6, { cx: 296, cy: 142, z: 2.1, shout: 0 }],
  ['「银子没有了，就把', 'granary', 7, { cx: 236, cy: 154, z: 1.35, point: 1 }],
  ['农民回家牵牛', 'road', 8, { back: 0 }],
  ['回来的时候，他背上是粮食', 'road', 8, { back: 1 }],
  ['马，羊，牛，驴', 'gate', 7, { cx: 190, cy: 146, z: 1.1, herd: 1 }],
  ['第二年，他们又来了', 'granary', 7, { cx: 130, cy: 156, z: 1.05, crowd: 1, weak: 1, late: 1 }],
  ['裂缝里伸得进一只手', 'plot', 7, { cx: 206, cy: 208, z: 2.4, reach: 1, alone: 1 }],
  ['「求你用粮食买下', 'granary', 7, { cx: 232, cy: 164, z: 1.6, crowd: 1, weak: 1, late: 1 }],
  ['他十七岁那年，也有人给他定过价钱', 'sold', 8, { cx: 246, cy: 176, z: 2.3, coin: 1 }],
  ['农民在田边站了一会儿', 'plot', 7, { cx: 214, cy: 164, z: 1.35, alone: 1 }],
  ['一块接一块，从河这边到河那边', 'map', 8, { on: 1 }],
  ['约瑟叫百姓搬到城里去', 'move', 8, { cx: 215, cy: 150, z: 1.1 }],
  ['只有祭司没有卖田', 'temple', 7, { cx: 206, cy: 150, z: 1.2 }],
  ['约瑟叫人打开另一间仓', 'seed', 6, { cx: 215, cy: 140, z: 0.95 }],
  ['抓了一把，攥得很紧', 'seed', 7, { cx: 206, cy: 184, z: 2.8, scoop: 1 }],
  ['约瑟叫人摆出五个筐', 'seed', 7, { cx: 214, cy: 176, z: 1.5, scoop: 0, five: 1 }],
  ['一个筐推到王那一边', 'seed', 7, { cx: 210, cy: 182, z: 1.3, five: 1, split: 1 }],
  ['前半句约瑟听见了', 'seed', 7, { cx: 262, cy: 158, z: 1.75, kneel: 1 }],
  ['种子撒了下去', 'plot', 8, { cx: 200, cy: 152, z: 1.05, crack: 0, green: 1 }],
  ['歌珊那边，帐篷多了一圈又一圈', 'goshen', 7, { cx: 200, cy: 168, z: 0.92, camp: 2 }],
  ['现在他们又有了一个十七年', 'goshen', 7, { cx: 134, cy: 178, z: 1.9, pair: 1 }],
  ['老人一百四十七岁了', 'bed', 7, { cx: 248, cy: 150, z: 1.08 }],
  ['约瑟在父亲床前跪了下来', 'bed', 6, { cx: 252, cy: 168, z: 1.6, kneel: 1 }],
  ['「请你把手放在我大腿底下，」', 'bed', 6, { cx: 244, cy: 194, z: 2.6, hand: 1 }],
  ['父亲想要什么', 'bed', 6, { cx: 284, cy: 170, z: 2.3 }],
  ['「请你不要把我葬在埃及。」', 'bed', 6, { cx: 226, cy: 146, z: 2.7, plead: 1 }],
  ['东北边很远的地方有一个山洞', 'cave', 8, { cx: 214, cy: 152, z: 1.35 }],
  ['老人还抓着他的胳膊', 'bed', 6, { cx: 252, cy: 172, z: 2.9, kneel: 1, hand: 1, plead: 1 }],
  ['在床头俯伏下拜', 'bed', 8, { cx: 196, cy: 156, z: 1.35, hand: 0, plead: 0, bow: 1 }],
  ['约瑟走出帐篷，天已经黑了', 'out', 8, { cx: 230, cy: 136, z: 0.9, x: 214 }],
]);

const FARMER = { skin: '#9a623f', hair: '#17131a', top: '#d8cdb4', edge: '#caa878', cloth: '#efe6d0', shade: '#cdc1a4', sash: '#8a5a34' };
const CAST = {
  ...BROTHERS, josephp: EGYPT_FOLK.josephp,
  farmer: FARMER, porter: { ...FARMER, skin: '#a26a44', sash: '#2f7fa0' }, folk: { ...FARMER, top: '#c4b48e', skin: '#a56b45', cloth: '#d9c9a4', shade: '#b7a680', sash: '#6f7f4a' },
  wife: { skin: '#a26a44', hair: '#17131a', top: '#e9dfc8', edge: '#caa878', cloth: '#e9dfc8', shade: '#c9bd9f', sash: '#c96a4c', gown: 1 }, kid: { ...FARMER, skin: '#9a623c', cloth: '#d99a55', shade: '#b77c3f' },
  priest: { skin: '#a26a44', hair: '#a26a44', wrap: '#faf6ec', band: '#e0b060', top: '#faf6ec', edge: '#f0b451', cloth: '#faf6ec', shade: '#dcd5c2', sash: '#e0b060', gown: 1, bun: 0 },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, CAST), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, wash, cam, sky, flat, tent, sheep, donkey, steed, palm, oil, rock, staff, stars, ridge } = S;
  const person = (who, x, y, o) => (who === 'josephlord' ? E.lord(x, y, o) : S.person(who, x, y, o)); // 掌权的约瑟多一条金链
  const off = (p, B, k, by = 2) => Math.abs((B.p[k] ?? 0) - p[k]) > by;
  /** 跪着：站着的人往下沉，小腿放平在后面；手的位置照旧从脚底算起，要减掉 25 */
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1, c = o.shin ?? '#9a7a55'; limb([[x + 2 * f * k, y - 5 * k], [x - 21 * f * k, y - 4 * k]], c, 9 * k); g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); person(who, x, y + 24 * k, { ...o, h1: o.h1 && [o.h1[0], o.h1[1] - 24], h2: o.h2 && [o.h2[0], o.h2[1] - 24] }); g.restore(); };
  const sack = (x, y, k = 1, c = '#c9a46c') => put(x, y, k, () => { g.beginPath(); g.moveTo(-5, -25); g.quadraticCurveTo(-18, -14, -14, 0); g.lineTo(14, 0); g.quadraticCurveTo(18, -14, 5, -25); g.closePath(); g.fillStyle = c; g.fill(); poly([[-8, -31], [8, -31], [5, -24], [-5, -24]], c); limb([[-6, -25], [6, -25]], '#8a5a34', 2.4); });
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8623c', d = '#87492b' } = {}) => put(x, y, k, () => { [[-22, d, 0], [17, d, 2], [-15, c, 3.1], [24, c, 5.1]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 4.6 + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 7); }); oval(0, -37, 33, 16, c); poly([[14, -50], [40, -50], [38, -30], [18, -24]], c); const b = go ? Math.sin(now * 4.6) * 1.4 : 0; oval(43, -46 + b, 11, 9, c); oval(51, -42 + b, 6, 5.4, '#d8b08c'); limb([[38, -53 + b], [33, -64 + b], [38, -70 + b]], '#f1e6cc', 3); limb([[44, -54 + b], [49, -64 + b], [45, -70 + b]], '#f1e6cc', 3); limb([[-32, -42], [-38, -20]], d, 3); oval(-38, -18, 3, 4, d); }, 0, face);
  const basket = (x, y, k = 1, full = 1) => put(x, y, k, () => { if (full) { oval(0, -20, 15, 8 * full, '#e6bd58'); for (let n = 0; n < 7; n++) oval(-10 + n * 3.4, -23 - (n % 3) * 2, 1.6, 2.2, '#f4d98a'); } poly([[-18, -20], [18, -20], [13, 0], [-13, 0]], '#a87440'); limb([[-18, -20], [18, -20]], '#d8a86a', 4); limb([[-16, -12], [16, -12]], '#8a5a34', 1.6); limb([[-15, -5], [15, -5]], '#8a5a34', 1.6); });
  const column = (x, y0, y1, w = 26) => E.column(x, y1, y1 - y0, w);
  const FIVE = ['dan', 'simeon', 'levi', 'reuben', 'judah'];
  const nile = (y, c = '#4f97a8') => { box(-1600, y, 3600, 13, c); for (let n = -12; n < 20; n++) limb([[n * 62, y + 5 + (n % 2) * 3], [n * 62 + 24, y + 5 + (n % 2) * 3]], 'rgba(235,246,240,.4)', 1.4); };
  const cracks = (x0, x1, y0, a) => fade(a, () => { for (let n = 0; n < 26; n++) { const x = lerp(x0, x1, n / 26) + RN[n] * 22, y = y0 + RN[n + 40] * 70; limb([[x, y], [x + 11, y + 6], [x + 16, y + 15]], '#6a4630', 2); limb([[x + 11, y + 6], [x + 27, y + 4]], '#6a4630', 1.6); } });
  const room = (v, now, night) => {
    wash(['#3a2a30', '#4f3a3c', '#5f4642']);
    lens(v, 1, () => {
      for (let n = -20; n < 26; n++) poly([[n * 62, -500], [n * 62 + 26, -500], [n * 62 + 20 + (n % 3) * 3, 232], [n * 62 + 2, 232]], '#684c48');
      flat(230, '#6f5240'); poly([[-1500, 232], [1900, 232], [1900, 238], [-1500, 238]], '#84634b'); for (const [x, w, c] of [[180, 380, '#8c3f3a'], [180, 360, '#a8543f']]) oval(x + 30, 252, w / 2, w * 0.045, c);
      // 门口，望得见外面
      const sk = night ? ['#141a40', '#2f3566'] : ['#e8a468', '#f6d9a0']; const q = g.createLinearGradient(0, 100, 0, 232); q.addColorStop(0, sk[0]); q.addColorStop(1, sk[1]); poly([[384, 232], [396, 108], [462, 108], [476, 232]], q); poly([[386, 232], [388, 212], [420, 204], [450, 210], [474, 206], [476, 232]], night ? '#23284f' : '#8f7a5a'); poly([[372, 232], [388, 96], [404, 96], [388, 232]], '#4a3438'); poly([[488, 232], [468, 96], [452, 96], [468, 232]], '#4a3438'); limb([[384, 96], [472, 96]], '#2f2228', 6);
      limb([[36, 232], [36, -300]], '#8a5f3e', 8);
      box(62, 176, 6, 56, '#8a5a34'); box(58, 173, 14, 5, '#b98d5a', 2); oil(64, 172, 1.05, now);
      // 床：左边是床头
      box(92, 168, 9, 64, '#7a4a2c', 3); box(236, 202, 8, 30, '#7a4a2c', 2); box(96, 204, 146, 9, '#8f5a36', 2); box(98, 190, 142, 16, '#e0d2b4', 6); poly([[128, 189], [240, 189], [243, 212], [132, 212]], '#8c5a6a'); for (const u of [150, 176, 202, 226]) limb([[u, 190], [u + 1, 211]], '#d9b060', 2.4); oval(114, 187, 17, 7, '#f3e9d2');
    });
  };
  return {
    /** 王宫的大厅：左边是门，右边台上坐着法老 */
    hall({ s, now, p, B }) {
      const v = cam(p, now); E.hall(v, now, { royal: 1 });
      lens(v, 1, () => {
        person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, k: 1.04, nod: -0.05 + p.ask * 0.12, lean: p.ask * 0.12, h1: [lerp(lerp(20, 31, p.ask), 34, p.give), lerp(lerp(-38, -52, p.ask), -62, p.give)], breath: Math.sin(now * 1.2) * 0.5 });
        const enter = B.at.startsWith('约瑟走进'), withJac = B.p.jac > 0.5;
        if (withJac) {
          const inn = B.at.startsWith('扶着'), t = inn ? ramp(s, 0, 4.6) : 1, out = p.leave, x = lerp(lerp(-40, 158, t), 20, out), go = inn && t < 0.99 || out > 0.01 && out < 0.99, f = out > 0.02 ? -1 : 1, q = Math.sin(now * 3) * 1.5;
          if (f > 0) person('josephlord', x - 34, 239, { step: go ? now * 3.6 : null, h1: [27, -56], nod: 0.12 }); else person('josephlord', x + 32, 239, { face: -1, step: go ? now * 3.6 : null, h1: [25, -56], nod: 0.12 });
          person('jacobold', x, 240, { face: f, k: 0.97, lean: 0.2 + (go ? q * 0.012 : 0) - p.bless * 0.14, nod: 0.08 - p.bless * 0.14, step: go ? now * 3.6 + 1 : null, h1: [lerp(24, 36, p.bless), lerp(-47, -106, p.bless)], h2: [27, -46] }); const hx = x + 26 * f; staff(hx, 240, 62);
        } else {
          const jx = enter ? lerp(-30, p.jx, ramp(s, 0, 4.4)) : p.jx, go = enter && s < 4.3;
          if (p.five > 0.02) FIVE.forEach((w, i) => person(w, lerp(-190, 0, ramp(p.five, 0, 1)) + 4 + i * 37, 238 + (i % 2) * 5, { k: 0.98, step: p.five < 0.98 ? now * 5 + i : null, nod: 0.14, h1: [13, -42], h2: [12, -40], breath: Math.sin(now * 1.3 + i) * 0.6 }));
          person('josephlord', jx, 239, { step: go ? now * 5 : null, face: p.five > 0.5 && p.turn < 0.5 && !B.at.startsWith('「你们') ? -1 : 1, nod: lerp(p.five * 0.1, -0.04, p.turn), h1: p.five > 0.5 ? [11, -45] : [22, -50], h2: p.five > 0.5 ? [9, -43] : null });
        }
      });
    },
    /** 歌珊：青草地。camp 0 刚到（驴和大车）→ 1 搭起帐篷 → 2 一圈又一圈 */
    goshen({ now, p, B }) {
      const v = cam(p, now), c = B.p.camp; sky(c === 2 || p.pair > 0.3 ? 'dusk' : 'day', v, now, { sun: [330, 60, 15], hills: ['#8fae9a', '#7a9a72'] });
      lens(v, 0.7, () => { nile(208); for (let n = -5; n < 12; n++) palm(n * 118 + 30, 212, 0.62 + RN[n + 9] * 0.2, now + n); });
      lens(v, 1, () => {
        flat(222, '#7f9f5a'); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1260, y = 230 + RN[n + 70] * 90; limb([[x, y], [x - 3, y - 7]], '#5f8246', 2); limb([[x, y], [x + 3, y - 8]], '#96b56a', 2); }
        if (c === 2) { poly([[-1500, 224], [-500, 206], [-160, 176], [120, 160], [380, 166], [640, 190], [1100, 212], [1900, 224]], '#8fae62'); for (const [x, y, k] of [[-20, 178, 0.32], [62, 172, 0.32], [146, 171, 0.32], [230, 172, 0.32], [312, 176, 0.32], [-90, 196, 0.4], [14, 192, 0.4], [116, 190, 0.4], [220, 190, 0.4], [324, 194, 0.4], [430, 200, 0.4], [-190, 216, 0.5], [180, 212, 0.5], [306, 214, 0.5], [440, 220, 0.5], [560, 226, 0.52], [-270, 238, 0.66], [-130, 236, 0.62], [250, 236, 0.62], [390, 237, 0.66], [530, 240, 0.7]]) tent(x, y, k, 0.6); for (let n = 0; n < 9; n++) sheep(-150 + n * 66, 262 + (n % 3) * 9, 0.62, now + n, n % 4 ? '#f2ead9' : '#c9a98a', n % 2 ? 1 : -1, n % 2); }
        if (c === 1) { tent(262, 236, 0.86); tent(392, 232, 0.72); tent(-96, 233, 0.74); if (!B.p.food) for (let n = 0; n < 5; n++) sheep(216 + n * 44, 264 + (n % 2) * 12, 0.8, now + n, '#f2ead9', n % 2 ? 1 : -1, 1); }
        if (c > 0) {
          tent(70, 242, 1.12, p.pair * 0.9); person('jacobold', 124, 246, { sit: 1, seat: 17, k: 0.95, nod: 0.1, h1: [23, -34], h2: [18, -32] }); box(108, 232, 22, 14, '#8a5a34', 3);
          if (p.pair > 0.3) { person('josephlord', 178, 246, { face: -1, sit: 1, seat: 17, k: 0.95, nod: 0.1, h1: [lerp(16, 30, p.pair), -40] }); box(172, 232, 22, 14, '#8a5a34', 3); }
          else if (p.food > 0.03) { [[164, 0.62, -1], [190, 0.5, -1], [214, 0.56, -1]].forEach(([x, k, f], i) => { person('child', x, 250, { k, face: f, h1: [22, -64 - Math.sin(now * 3 + i) * 5], step: null }); oval(x + 22 * k * f, 250 - 66 * k - Math.sin(now * 3 + i) * 3, 5, 3, '#e6bd58'); }); person('porter', 246, 250, { face: -1, k: 0.94, lean: 0.2, h1: [26, -44], h2: [22, -42] }); sack(214, 212, 0.86); for (let n = 0; n < 4; n++) sack(262 + n * 19, 254 - (n % 2) * 3, 0.76); }
          else { person('child', 172, 252, { k: 0.55, step: now * 6, h1: [18, -58] }); person('child', 196, 256, { k: 0.48, step: now * 6 + 1, h1: [18, -58] }); }
          if (c === 2 && p.pair < 0.3) { for (let n = 0; n < 8; n++) { const x = 160 + n * 32; person(n % 3 === 2 ? 'woman2' : 'child', x, 250 + (n % 3) * 5, { k: n % 3 === 2 ? 0.8 : 0.5, face: n % 2 ? 1 : -1, step: n % 3 === 2 ? null : now * 6 + n, h1: [18, -56] }); } }
        } else {
          put(296, 238, 1, () => { box(-46, -46, 92, 24, '#a87440', 3); limb([[-46, -46], [46, -46]], '#d8a86a', 3); for (const u of [-28, -4, 20]) sack(u + 4, -44, 0.8); for (const u of [-26, 28]) { oval(u, -12, 15, 15, '#6b4530'); oval(u, -12, 10.5, 10.5, '#b98d5a'); limb([[u - 11, -12], [u + 11, -12]], '#6b4530', 2.4); limb([[u, -23], [u, -1]], '#6b4530', 2.4); } limb([[-46, -32], [-78, -26]], '#8a5a34', 4); });
          donkey(196, 240, 1, now, { face: -1, load: 1 }); box(98, 222, 24, 16, '#9a8068', 5); person('jacobold', 116, 240, { sit: 1, seat: 19, h1: [27, -38], nod: 0.06 }); staff(142, 238, 54); person('woman2', 60, 240, { k: 0.94, h1: [14, -44] }); person('child', 84, 242, { k: 0.56 }); person('benjamin', 240, 244, { face: -1, k: 0.96 }); person('child', 158, 244, { k: 0.6, face: -1 }); for (let n = 0; n < 6; n++) sheep(-40 + n * 13 - n * n * 4, 252 + (n % 3) * 9, 0.85, now + n, '#f2ead9', 1, n % 2);
        }
      });
    },
    /** 粮仓：右边台上是约瑟，台前一杆秤 */
    granary({ now, p, B }) {
      const v = cam(p, now); sky(B.p.late ? 'fire' : 'noon', v, now, { sun: [110, 34, 17], hills: ['#d2ac7c', '#c2986a'] });
      lens(v, 0.75, () => { for (let n = -5; n < 11; n++) E.silo(n * 104 + 6, 226, 1, B.p.late ? { c: '#b98a66', d: '#97694d' } : {}); });
      lens(v, 1, () => {
        flat(224, B.p.late ? '#9a6b4a' : '#d6ac74'); cracks(-300, 640, 240, 0.35);
        box(268, 212, 150, 22, '#b98f5e'); box(268, 212, 150, 4, '#e6c48c'); for (let n = 0; n < 5; n++) sack(338 + n * 18, 212 - (n % 2) * 4, 1); for (let n = 0; n < 3; n++) sack(350 + n * 19, 190, 0.95);
        person('josephlord', 302, 212, { face: -1, nod: 0.14, h1: [lerp(12, 34, p.point), lerp(-42, -60, p.point)] });
        // 秤
        const t = p.silver * 0.16; limb([[232, 234], [232, 160]], '#8a5a34', 5); box(220, 230, 24, 5, '#8a5a34', 2); put(232, 160, 1, () => { limb([[-26, 0], [26, 0]], '#e0a040', 4); }, -t); for (const d of [-1, 1]) { const px = 232 + d * 26 * Math.cos(t), py = 160 - d * 26 * Math.sin(t); limb([[px, py], [px - 11, py + 30]], '#8a6a44', 1.2); limb([[px, py], [px + 11, py + 30]], '#8a6a44', 1.2); oval(px, py + 31, 14, 4, '#e0a040'); if (d < 0 && p.silver > 0.2) for (let n = 0; n < 8; n++) if (n / 8 < p.silver) oval(px - 9 + (n % 4) * 6, py + 28 - Math.floor(n / 4) * 4, 4, 2.8, n % 2 ? '#e8ecf0' : '#bfc8d2'); }
        const w = B.p.weak, sh = p.shout; const arms = (i) => ({ h1: sh > 0.05 ? [lerp(14, 22, sh), lerp(-44, -82 - Math.sin(now * 5 + i * 1.7) * 7, sh)] : [22, -40], h2: sh > 0.05 ? [lerp(10, 14, sh), lerp(-42, -84 - Math.sin(now * 5 + i) * 6, sh)] : [18, -36] });
        if (B.p.crowd) for (const [i, [x, who]] of [[-96, 'folk'], [-62, 'wife'], [-28, 'porter'], [2, 'folk'], [34, 'wife'], [66, 'farmer'], [98, 'folk'], [-14, 'kid']].entries()) { const X = x - (1 - (w ? 1 : p.crowd)) * 170, k = who === 'kid' ? 0.6 : 0.98; if (w > 0.5) { if (i % 3 === 0) person(who, X, 240 + (i % 2) * 6, { k, nod: 0.45, lean: 0.24 }); else kneel(who, X, 242 + (i % 2) * 6, { k, nod: 0.4, lean: 0.2, h1: [16, -26] }); } else person(who, X, 238 + (i % 2) * 7, { k, step: p.crowd < 0.98 ? now * 5 + i : null, ...arms(i) }); }
        if (w > 0.5) { kneel('wife', 130, 244, { nod: 0.4, lean: 0.2, h1: [18, -26] }); kneel('farmer', 172, 242, { nod: 0.1, lean: 0.14, h1: [34, -42], h2: [30, -38] }); }
        else { const FX = B.p.silver || B.p.point ? 172 : 148; person('farmer', FX, 240, { nod: p.silver > 0.4 ? 0.1 : 0.3, lean: 0.06, ...(sh > 0.05 ? arms(3) : p.silver > 0.1 ? { h1: [32, -58], h2: [26, -56] } : B.p.silver || B.p.point ? { h1: [27, -46], h2: [20, -40] } : { h1: [31, -52], h2: [22, -46] }) }); if (!B.p.silver && !B.p.point && sh < 0.05 && !B.p.crowd) for (const [hx, hy, q] of [[FX + 22, 194, '#74452a'], [FX + 31, 188, '#9c6642']]) { for (let n = 0; n < 4; n++) limb([[hx, hy - 1.5 + n * 1.5], [hx + 9.5 - Math.abs(n - 1.4), hy - 3.4 + n * 2]], q, 1.9); limb([[hx - 1, hy - 2], [hx + 3, hy - 7]], q, 2.1); oval(hx, hy, 4.6, 3.6, q); oval(hx + 0.8, hy - 0.6, 3, 2, 'rgba(255,214,170,.35)'); } if (p.silver > 0.1) { poly([[194, 178], [208, 180], [206, 190], [192, 190]], '#a8543f'); if (p.silver < 0.97) for (let n = 0; n < 4; n++) { const u = ((now * 1.6 + n / 4) % 1 + 1) % 1; oval(206 + u * 3, 186 + u * 9, 2.6, 2.2, '#e8ecf0'); } } }
      });
    },
    /** 法老的宫门：herd 0 抬银箱的人 → 1 牲口一群群进去 */
    gate({ now, p, B }) {
      const v = cam(p, now); sky(B.p.herd > 0.5 ? 'dusk' : 'day', v, now, { sun: [60, 60, 16], hills: ['#c9a27a', '#b58a62'] });
      lens(v, 1, () => {
        flat(226, '#cfa36c'); poly([[250, 228], [262, -20], [330, -20], [338, 228]], '#e2bd86'); poly([[392, 228], [400, -20], [468, -20], [482, 228]], '#d3aa70'); box(468, 40, 1400, 188, '#d8b078'); box(468, 40, 1400, 8, '#b8523f'); box(256, -30, 82, 12, '#b8523f'); box(394, -30, 82, 12, '#b8523f'); box(330, 50, 68, 22, '#e6c48c'); box(330, 72, 64, 156, '#4f3428'); for (const [y, c] of [[20, '#2f6f95'], [30, '#e9c56a']]) { box(260, y, 72, 6, c); box(398, y, 72, 6, c); }
        for (const x of [246, 486]) { limb([[x, 228], [x, -60]], '#8a5a34', 4); const q = Math.sin(now * 2 + x) * 4; poly([[x, -60], [x + 44, -54 + q], [x + 40, -40 + q], [x, -40]], '#c2413c'); }
        g.save(); g.beginPath(); g.rect(-1600, -400, 1968, 1200); g.clip();
        if (!B.p.herd) for (let n = 0; n < 4; n++) { const x = -170 + (((now * 20 + n * 140) % 560) + 560) % 560; person('porter', x, 240, { step: now * 4.4 + n, h1: [27, -46] }); person('porter', x + 74, 240, { step: now * 4.4 + n + 1, h2: [-26, -46], h1: [-22, -44] }); limb([[x + 14, 193], [x + 62, 193]], '#8a5a34', 3.4); box(x + 20, 186, 36, 21, '#8a4a34', 3); box(x + 20, 186, 36, 4, '#e0a040'); for (let i = 0; i < 6; i++) oval(x + 26 + i * 5, 184 - (i % 2) * 2.4, 3.4, 2.6, i % 2 ? '#f2f5f8' : '#bfc8d2'); }
        else for (let n = 0; n < 8; n++) { const x = -250 + (((now * 22 + n * 82) % 656) + 656) % 656, y = 238 + (n % 3) * 9, m = n % 4; if (m === 0) ox(x, y, 0.95, now + n, { go: 1 }); else if (m === 1) { sheep(x, y, 0.95, now + n); sheep(x + 27, y + 6, 0.9, now + n + 2, '#d8c3a4'); } else if (m === 2) donkey(x, y, 1, now + n, { go: 1 }); else steed(x, y, 0.78, now + n, '#8a5a40', '#6d4430'); }
        g.restore(); if (B.p.herd) person('porter', 262, 274, { face: 1, h1: [32, -58] });
      });
    },
    /** 牵着牛去，背着粮食回来 */
    road({ s, now, B }) {
      const b = B.p.back, t = s * 13, X = b ? 330 - t : 40 + t, f = b ? -1 : 1, v = { cx: X + (b ? 4 : 14), cy: 164, z: 1.5 }; sky(b ? 'dusk' : 'noon', v, now, { sun: [b ? 110 : 280, b ? 110 : 40, 16], hills: ['#d2a878', '#bd9064'] });
      lens(v, 0.7, () => { nile(212, b ? '#8a6a86' : '#5f9fa8'); for (let n = -4; n < 12; n++) if (n % 2) palm(n * 100, 216, 0.7, now); });
      lens(v, 1, () => {
        flat(224, b ? '#a5764f' : '#d0a26a'); cracks(-300, 700, 246, 0.6); poly([[-1500, 232], [1900, 232], [1900, 246], [-1500, 246]], b ? '#b98a60' : '#e2bb84');
        if (b) ox(X + 128 + t * 0.9, 240, 0.72, now, { face: 1, go: 1 });
        else { ox(X - 34, 242, 1.05, now, { go: 1 }); limb([[X + 14, 196], [X + 27, 204], [X + 40, 197]], '#e6d2a4', 2.4); }
        person('farmer', b ? X - 24 : X + 62, 243, { face: f, step: now * 4, lean: b ? 0.3 : 0.05, nod: b ? 0.2 : 0.06, h1: b ? [15, -78] : null, h2: b ? [8, -80] : [-24, -46] }); if (b) sack(X - 26, 176, 1.05);
        person('kid', b ? X + 30 : X - 92, 246, { k: 0.64, face: b ? (s > 1.4 ? 1 : -1) : 1, step: b && s > 1.4 ? null : now * 5, h1: b ? [10, -46] : [24, -58] });
      });
    },
    /** 河边那块田。crack 裂开；reach 蹲下伸手；alone 只有他一个；green 长出苗 */
    plot({ now, p, B }) {
      const v = cam(p, now), gr = p.green, G = B.p.green; sky(G ? 'dawn' : 'noon', v, now, { sun: [310, 50, 16], hills: ['#d2ac7c', '#bf9468'] });
      lens(v, 0.7, () => { nile(212, G ? '#4f97a8' : '#8fa694'); for (let n = -4; n < 12; n++) if ((n + 9) % 3) { if (G) palm(n * 104, 216, 0.72, now); else { limb([[n * 104, 216], [n * 104 + 7, 158]], '#8a6442', 6); limb([[n * 104 + 7, 158], [n * 104 + 25, 170]], '#a88a58', 3); limb([[n * 104 + 7, 158], [n * 104 - 11, 168]], '#a88a58', 3); } } });
      lens(v, 1, () => {
        flat(222, '#c99a66'); poly([[-60, 232], [420, 232], [560, 420], [-190, 420]], G ? '#7a5238' : '#b17e52'); cracks(-60, 420, 238, G ? 0 : 0.95);
        if (gr > 0.02) for (let r = 0; r < 4; r++) for (let n = 0; n < 20; n++) { const x = -56 + n * 26 - r * 14 + r * (n - 9) * 2.6, y = 242 + r * 17, h = (9 + r * 2 + RN[n + r * 20] * 5) * gr; limb([[x, y], [x + Math.sin(now * 1.4 + n) * 1.5, y - h]], '#6fa653', 2.6); limb([[x, y - h * 0.4], [x + 5, y - h * 0.85]], '#93c26c', 2.2); }
        rock(302, 238, 0.92, '#e4d6b8', '#c4b490'); limb([[292, 226], [311, 226]], '#b8523f', 3);
        if (G) { const t = Math.sin(now * 2.2); person('farmer', 176, 240, { step: null, h1: [31 + t * 5, -52 - t * 9], h2: [14, -44], nod: 0.12 }); basket(184, 204, 0.62); for (let n = 0; n < 8; n++) { const u = (((now * 0.8 + n / 8) % 1) + 1) % 1; oval(208 + u * 24 + n, 190 + u * u * 48, 1.7, 2.2, '#f4d98a'); } person('wife', 96, 242, { k: 0.95, lean: 0.34, nod: 0.2, h1: [22, -26], h2: [17, -26] }); person('kid', 252, 246, { k: 0.64, face: -1, h1: [16, -56] }); }
        else if (B.p.reach) { limb([[196, 240], [208, 246], [222, 243], [240, 252]], '#4a2f22', 8); limb([[204, 245], [226, 246]], '#2f1d18', 6); kneel('farmer', 184, 244, { lean: 0.62, nod: 0.3, h1: [29, lerp(-22, 0, p.reach)], h2: [22, -6], shin: '#a26a44' }); }
        else if (B.p.alone) { person('farmer', 262, 242, { face: -1, nod: 0.34, lean: 0.06 }); limb([[326, 240], [326, 158]], '#8a5a34', 3.4); poly([[326, 158], [360 + Math.sin(now * 2) * 3, 163], [356, 178], [326, 178]], '#7a4a8f'); }
        else { ox(118, 246, 1, now); limb([[164, 200], [178, 206], [189, 202]], '#e6d2a4', 2.2); person('farmer', 200, 242, { nod: 0.2, h2: [-10, -42] }); person('wife', 240, 243, { k: 0.95, face: -1, nod: 0.12, h1: [20, -40] }); person('kid', 264, 246, { k: 0.62, face: -1, h1: [12, -50] }); }
      });
    },
    /** 从前：哥哥们把十七岁的约瑟卖给过路的商人；coin 数银子 */
    sold({ s, now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: [330, 120, 18], hills: ['#7a3a3a', '#5f2c34'] });
      lens(v, 1, () => {
        flat(226, '#8f5238'); S.dust(238, now, 0.12); S.camel(390, 238, 1.05, now, { load: 1 }); S.camel(498, 242, 1.05, now + 2, { load: 1 });
        person('dan', 82, 238, { nod: 0.1 }); person('simeon', 116, 242, { nod: 0.1 }); person('reuben', 50, 242, {}); person('levi', 150, 238, {}); person('judah', 206, 241, { h1: [33, -46], h2: [27, -42], nod: 0.2 });
        person('man2', 276, 241, { face: -1, h1: [33, -58], nod: 0.14 }); if (p.coin > 0.02) { for (let n = 0; n < 11; n++) oval(233 + (n % 4) * 4.6, 193 - Math.floor(n / 4) * 3, 3.4, 2.4, n % 2 ? '#f2f5f8' : '#b9c3ce'); for (let n = 0; n < 3; n++) { const u = (((now * 0.9 + n / 3) % 1) + 1) % 1; oval(243 - u * 3, 184 + u * 8, 3, 2.4, '#f2f5f8'); } }
        const jx = lerp(306, 320, ramp(s, 0, 6)); person('josephp', jx, 243, { k: 0.93, nod: 0.36, h1: [-13, -42], h2: [-15, -42], face: -1 }); limb([[jx + 12, 204], [jx + 40, 200], [390, 190]], '#e6d2a4', 2.4);
      });
    },
    /** 那二十二年：老人抱着儿子的彩衣 */
    coat({ now, p }) {
      const v = cam(p, now); wash(['#15101f', '#2a1f30', '#3a2a34']);
      lens(v, 1, () => { for (let n = -20; n < 26; n++) poly([[n * 62, -500], [n * 62 + 26, -500], [n * 62 + 20, 232], [n * 62 + 2, 232]], '#30242f'); flat(230, '#3d2c30'); box(66, 178, 6, 54, '#6b4530'); box(60, 174, 18, 5, '#8a5a34', 2); oil(68, 173, 1.05, now, 0.8); box(140, 214, 40, 18, '#5a4036', 4); person('jacobold', 164, 234, { sit: 1, seat: 22, lean: 0.36, nod: 0.42, h1: [31, -42], h2: [25, -40], breath: Math.sin(now * 1.1) * 0.9 }); E.robe(197, 233, 0.5, { old: 1, spread: 0.3 }); });
    },
    /** 从高处看：河两边的田，一块一块插上王的旗 */
    map({ s, now }) {
      const z = lerp(1.35, 0.92, ramp(s, 0, 6)), v = { cx: 200 + Math.sin(now * 0.3) * 3, cy: 150, z }; wash(['#c99a66', '#c99a66']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 2200, '#c99a66'); const mid = (x) => 140 + Math.sin(x * 0.012) * 26; let n = 0;
        for (let r = -3; r < 4; r++) for (let c = -12; c < 17; c++) { const x = c * 62, m = mid(x), y = r < 0 ? m - 22 + (r + 0) * 44 : m + 24 + r * 44, i = Math.abs(c * 7 + r * 13) % 90, d = Math.hypot(x - 200, (y - 140) * 1.3) / 100, on = ramp(s, 0.5 + d * 0.95, 1.0 + d * 0.95); n++; const y2 = mid(x + 56) - m, q = [[x, y], [x + 56, y + y2], [x + 56, y + 38 + y2], [x, y + 38]]; poly(q, ['#b98658', '#c08f60', '#ac7a4e'][i % 3]); fade(on, () => { poly(q, ['#8a5f86', '#94688f', '#7f567c'][i % 3]); }); for (let k = 1; k < 4; k++) limb([[x + 4, y + k * 9.5 + y2 * 0.07], [x + 52, y + k * 9.5 + y2 * 0.93]], 'rgba(70,40,30,.28)', 1.4); if (on > 0.02 && Math.abs(x - 200) < 420) { const fx = x + 28, fy = y + 24 + y2 / 2 - (1 - on) * 14; fade(on, () => { limb([[fx, fy], [fx, fy - 21]], '#f4e2b8', 1.8); poly([[fx, fy - 21], [fx + 13, fy - 18 + Math.sin(now * 3 + i) * 1.5], [fx, fy - 12]], '#f0b451'); }); } }
        const up = [], dn = []; for (let x = -1500; x <= 1900; x += 20) { up.push([x, mid(x) - 17]); dn.unshift([x, mid(x) + 17]); } poly([...up, ...dn], '#4f97a8'); for (let x = -420; x < 840; x += 48) { const u = x + ((now * 9) % 48); limb([[u, mid(u) - 5 + (x % 96 ? 7 : 0)], [u + 18, mid(u + 18) - 5 + (x % 96 ? 7 : 0)]], 'rgba(235,246,240,.5)', 1.6); }
        const bx = 60 + s * 16; put(bx, mid(bx), 0.9, () => { poly([[-19, -4], [19, -4], [12, 5], [-12, 5]], '#8a5436'); poly([[0, -26], [0, -6], [15, -6]], '#f3e9d2'); });
      });
    },
    /** 搬进城里去的路 */
    move({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 104, 20], hills: ['#a8705a', '#8a5648'] }); lens(v, 0.35, () => { poly([[40, 214], [120, 128], [200, 214]], '#b98060'); poly([[120, 128], [200, 214], [146, 214]], '#94604c'); poly([[-60, 214], [0, 152], [62, 214]], '#a8705a'); });
      lens(v, 0.7, () => { box(420, 176, 1300, 48, '#c99a6a'); for (let n = 0; n < 9; n++) { box(424 + n * 58, 150 - (n % 3) * 13, 48, 74, n % 2 ? '#d8ac7a' : '#bd8c5c'); box(440 + n * 58, 176, 10, 14, '#ffcf82'); } });
      lens(v, 1, () => { flat(224, '#a5704c'); poly([[-1500, 234], [1900, 230], [1900, 262], [-1500, 266]], '#c08a5c'); const W = ['farmer', 'wife', 'kid', 'folk', 'wife', 'porter', 'kid', 'folk']; for (let n = 0; n < 11; n++) { const x = -190 + (((n * 66 + now * 13) % 726) + 726) % 726, w = W[n % 8], k = w === 'kid' ? 0.62 : 0.98, y = 240 + (n % 3) * 9; person(w, x, y, { k, step: now * 4 + n * 1.3, lean: 0.14, nod: 0.16, h1: w === 'kid' ? null : [10, -82] }); if (w === 'wife') { oval(x + 5, y - 113, 14, 9, '#a8543f'); limb([[x - 6, y - 118], [x + 15, y - 108]], '#e0b060', 2); } else if (w !== 'kid') sack(x - 8, y - 66, 0.92, n % 2 ? '#8f7a5a' : '#c9a46c'); } });
    },
    /** 祭司的田，口粮从王那里来 */
    temple({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 16], hills: ['#c9a87c', '#b08f64'] });
      lens(v, 1, () => { flat(226, '#b9a064'); poly([[-1500, 236], [140, 236], [60, 420], [-1500, 420]], '#8aa35a'); for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) limb([[-460 + n * 25 - r * 4, 250 + r * 13], [-458 + n * 25 - r * 4, 239 + r * 13]], '#a9c070', 2.6); box(236, 84, 260, 14, '#e6c48c'); box(230, 74, 272, 12, '#b8523f'); box(250, 98, 240, 130, '#7a523c'); for (const x of [256, 306, 356, 406, 456]) column(x, 98, 228, 20); box(226, 226, 290, 10, '#d8b078'); person('priest', 268, 238, { face: -1, h1: [33, -48], h2: [27, -46], nod: 0.1 }); person('priest', 306, 236, { face: -1 }); person('porter', 200, 241, { h1: [31, -50], h2: [25, -48], lean: 0.1 }); basket(234, 198, 0.72); person('porter', 146, 243, { h1: [22, -48], h2: [18, -46], step: null }); basket(168, 200, 0.72); });
    },
    /** 种子仓：抓一把种子；五个筐，一个归王，四个归种田的人 */
    seed({ now, p, B }) {
      const v = cam(p, now); wash(['#4a3226', '#6a4a34', '#8a6242']);
      lens(v, 1, () => {
        for (let r = 0; r < 14; r++) for (let n = -14; n < 18; n++) box(n * 60 + (r % 2) * 30, -190 + r * 30, 57, 27, (n + r) % 3 ? '#7a563c' : '#714e36', 2); poly([[60, -30], [120, -30], [330, 236], [150, 236]], 'rgba(255,226,160,.13)'); box(60, -50, 60, 40, '#ffe7b0', 3);
        flat(228, '#8f6a48'); limb([[-1500, 229], [1900, 229]], '#6a4a34', 3);
        const f5 = B.p.five; if (!f5) { poly([[190, 236], [206, 206], [226, 192], [252, 186], [276, 194], [296, 210], [312, 236]], '#e0b04c'); for (let n = 0; n < 60; n++) { const u = RN[n] * 2 - 1, h = RN[n + 60]; oval(250 + u * 54 * (1 - h * 0.6), 234 - h * 40 * (1 - Math.abs(u) * 0.4), 2, 2.8, n % 3 ? '#f4d98a' : '#c08f34', u); } }
        for (const x of [390, 424, 458]) sack(x, 236, 1.2); person('josephlord', 336, 236, { face: -1, nod: 0.12, h1: p.split > 0.3 ? [30, -50] : [14, -44] });
        const sc = p.scoop; if (B.p.kneel) { kneel('farmer', 172, 242, { nod: 0.3, lean: 0.3, h1: [26, -30], h2: [22, -30] }); kneel('wife', 132, 243, { nod: 0.3, lean: 0.3, h1: [24, -30] }); kneel('folk', 92, 243, { nod: 0.3, lean: 0.3, h1: [24, -30] }); }
        else { const dip = sc * (0.5 + 0.5 * Math.cos(cl(p.scoop) * Math.PI * 2)), hy = f5 ? -46 : lerp(-44, -46 + dip * 12, sc); person('farmer', 172, 240, { nod: 0.24, lean: lerp(0.08, 0.2, sc), h1: [lerp(20, 34, sc), hy], h2: [16, -40] }); if (sc > 0.4) { oval(207, 192, 8, 6.4, '#a26a44'); for (let n = 0; n < 3; n++) limb([[206, 189.4 + n * 2.9], [213, 190 + n * 2.7]], '#6b3f26', 1.1); limb([[202, 188], [208, 187]], '#9c6642', 3.4); for (let n = 0; n < 4; n++) { const u = (((now * 0.7 + n / 4) % 1) + 1) % 1; oval(203 + n * 3, 198 + u * 18, 1.6, 2.2, `rgba(244,217,138,${1 - u})`); } } person('kid', 128, 244, { k: 0.64, h1: [18, -56] }); }
        if (f5) for (let n = 0; n < 5; n++) { const a = 200 + n * 25, b = n === 4 ? 302 : 164 + n * 27; basket(lerp(a, b, p.split), 252, 0.92); }
      });
    },
    /** 雅各的帐篷里。左边是床头，门口在右边 */
    bed({ now, p, B }) {
      const v = cam(p, now), still = B.at.startsWith('老人还抓着'); room(v, now, 0);
      lens(v, 1, () => {
        const w = p.bow, hd = still ? 1 : p.hand; if (w < 0.5) person('jacobold', 222, 232, { sit: 1, seat: 44, lean: 0.12 + p.plead * 0.14, nod: 0.12, h1: still ? [35, -50] : [lerp(23, 37, hd), lerp(-56, -62, hd)], h2: p.plead > 0.05 ? [lerp(18, 34, p.plead), lerp(-54, -76, p.plead)] : [18, -54], breath: Math.sin(now * 1.5) * 1.1 });
        else kneel('jacobold', lerp(214, 184, ramp(w, 0.5, 0.8)), 191, { face: -1, k: 0.97, lean: lerp(0.1, 1.02, ramp(w, 0.55, 1)), nod: lerp(0.1, 0.4, w), h1: [lerp(16, 40, w), lerp(-30, -10, w)], h2: [lerp(12, 35, w), lerp(-30, -8, w)], shin: '#456f8c' });
        const n = still ? 1 : p.kneel; if (n < 0.45) person('josephlord', lerp(372, 292, ramp(n, 0, 0.45)), 240, { face: -1, step: n > 0.02 ? now * 5 : null, nod: 0.12 }); else kneel('josephlord', 286, lerp(218, 242, ramp(n, 0.45, 0.75)), { face: -1, lean: 0.12 + hd * 0.1, nod: 0.04 + w * 0.2, h1: [lerp(14, 40, hd), lerp(-26, -40, hd)], h2: [lerp(10, 34, hd), lerp(-26, -56, hd)], shin: '#d6cfbd' });
      });
    },
    /** 东边：迦南的山洞，树下的石头 */
    cave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 80, 17], hills: ['#a88a9a', '#8f7a86'] });
      lens(v, 1, () => { flat(228, '#a89464'); poly([[-1500, 236], [-300, 222], [20, 212], [80, 160], [150, 124], [230, 112], [310, 132], [380, 178], [440, 214], [900, 226], [1900, 236]], '#9a8a78'); poly([[230, 112], [310, 132], [380, 178], [440, 236], [300, 236], [270, 170]], '#857563'); g.beginPath(); g.moveTo(186, 234); g.quadraticCurveTo(182, 176, 218, 172); g.quadraticCurveTo(254, 176, 250, 234); g.closePath(); g.fillStyle = '#2a2028'; g.fill(); oval(268, 214, 23, 25, '#c0ad92'); oval(272, 216, 19, 21, '#a8957a'); S.tree(110, 238, 1.15, '#6f8a5a', '#5a744a'); S.tree(356, 242, 1.3, '#6f8a5a', '#5a744a'); for (const [x, k] of [[60, 0.8], [312, 0.6], [150, 0.5]]) rock(x, 246, k, '#c0ad92', '#9f8c72'); for (let n = 0; n < 7; n++) { const u = (((now * 0.07 + RN[n]) % 1) + 1) % 1; oval(310 + RN[n + 9] * 80 + Math.sin(now + n) * 8, 160 + u * 82, 3, 1.6, '#c9c27a', now + n); } });
    },
    /** 夜里，他走出父亲的帐篷，前面是整个埃及 */
    out({ now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 48, 15], hills: ['#2f3566', '#262b56'] }); lens(v, 0.5, () => { box(-1600, 206, 3600, 9, '#5a6aa0'); for (let n = 0; n < 22; n++) { const x = -240 + n * 46 + RN[n] * 24; box(x, 199 - RN[n + 5] * 6, 9, 7, '#20244a'); oval(x + 4, 203, 1.3, 1.3, '#ffcf82'); } });
      lens(v, 1, () => { flat(222, '#23304a'); for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) poly([[190 + n * 66 + r * 16, 228 + r * 18], [246 + n * 66 + r * 16, 228 + r * 18], [258 + n * 68 + r * 16, 242 + r * 18], [198 + n * 68 + r * 16, 242 + r * 18]], (n + r) % 2 ? '#2f3f5c' : '#2a3852'); poly([[96, 238], [180, 238], [150, 330], [20, 330]], 'rgba(255,196,110,.10)'); tent(74, 240, 1.4, 0.9, '#3a2f48', '#2a2338'); person('josephlord', p.x, 246, { step: off(p, B, 'x', 1) ? now * 4 : null, nod: -0.02, rim: 0.35 }); });
    },
    /** 约瑟家的廊下，有人跑进来 */
    court({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#c9a87c', '#a89464'] });
      lens(v, 1, () => { flat(228, '#d8b078'); for (const x of [-60, 100, 260, 420, 580, 740, -220]) column(x, 20, 228, 22); box(-1600, 6, 3600, 16, '#e6c48c'); box(-1600, -4, 3600, 10, '#2f6f95'); for (const x of [30, 340]) { box(x - 13, 212, 26, 18, '#b8523f', 3); S.bush(x, 214, 1, '#4f8a5a'); } box(292, 214, 44, 18, '#a87440', 3); const up = p.run > 0.85; person('josephlord', 306, 236, { face: -1, sit: up ? 0 : 1, seat: 24, nod: up ? 0.06 : 0.25, h1: up ? [20, -46] : [26, -40] }); const x = lerp(-90, 216, p.run); person('servant', x, 240, { step: p.run < 0.985 ? now * 9 : null, lean: 0.24, h1: p.run < 0.985 ? [20, -58] : [31, -50], nod: 0.05 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
