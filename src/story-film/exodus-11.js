// 《出埃及记》第 11 章，「讲成故事」的写法：摩西在大殿里说出最后一场灾，怒气冲冲地走了；城里和平常一样，只有门还都一个样。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、exodus-stage.js；上帝只用上面来的光。长子之死只画灭掉的灯。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, PALACE, exodusStage } from './exodus-stage.js';

const MORE = {
  ...EXODUS_FOLK,
  prince: { ...FOLK.pharaoh, wrap: undefined, sash: '#2f7fa0' },
  neighbor: { ...FOLK.egyptwoman, wrap: '#2a2026', band: '#f0b451' },
  slave: { ...FOLK.woman2, wrap: '#8d7f6a', band: '#6a5c48', top: '#a8977a', cloth: '#a8977a', shade: '#867659', sash: '#5c4a32' },
};

const START = {
  hall: { cx: 200, cy: 130, z: 0.8, mx: 122, mf: 1, beam: 0, tell: 0, point: 0, pass: 0, nod: 0, still: 0, look: 0 },
  hall2: { cx: 300, cy: 120, z: 0.7 },
  past: { cx: 200, cy: 130, z: 1 },
  knock: { cx: 200, cy: 150, z: 1.1, open: 0, give: 0 },
  city: { cx: 200, cy: 120, z: 0.8, out: 0 },
  mill: { cx: 200, cy: 160, z: 1.2 },
  barn: { cx: 200, cy: 160, z: 1.2 },
  reeds: { cx: 200, cy: 150, z: 1.2 },
  quiet: { cx: 200, cy: 130, z: 0.85, head: 0 },
  thorn: { cx: 200, cy: 140, z: 1 },
  bank: { cx: 60, cy: 150, z: 1.1, mx: -120, beam: 0 },
  lane: { cx: 200, cy: 130, z: 0.8, mx: 30 },
  lane2: { cx: 40, cy: 150, z: 1.35 },
};
export const BEATS = chain(START, [
  ['摩西还没有走出大殿', 'hall', 6, { cx: 205, cy: 132, z: 0.92 }],
  ['每次来，摩西要的都是同一件事', 'hall', 6, { cx: 104, cy: 168, z: 1.75 }],
  ['水变成血，蝗虫过境', 'past', 9, { cx: 200, cy: 140, z: 1.12 }],
  ['摩西听见了耶和华的声音', 'hall', 7, { cx: 110, cy: 132, z: 1.15, mf: -1, beam: 1 }],
  ['我还要让一场灾祸临到法老和埃及', 'hall', 6, { cx: 124, cy: 162, z: 2.3, nod: -0.1 }],
  ['一个不剩地从这里赶出去', 'hall', 6, { cx: 316, cy: 128, z: 1.7, beam: 0, nod: 0 }],
  ['去敲埃及邻居的门', 'knock', 7, { cx: 175, cy: 158, z: 1.45 }],
  ['捧出来一只银碗', 'knock', 6, { cx: 226, cy: 176, z: 2.3, open: 1, give: 1 }],
  ['在埃及人眼里得到好感', 'knock', 6, { cx: 210, cy: 140, z: 0.95 }],
  ['从他身边走过', 'hall', 7, { cx: 116, cy: 160, z: 1.5, mf: -1, pass: 1 }],
  ['又面对着宝座', 'hall', 6, { cx: 226, cy: 138, z: 1.18, mf: 1 }],
  ['大约半夜的时候，我要出去', 'city', 7, { cx: 200, cy: 128, z: 1.05 }],
  ['摇扇子的人停了手', 'hall', 5, { cx: 366, cy: 128, z: 1.9, still: 1, mf: 1, pass: 1 }],
  ['埃及地所有的长子都要死', 'hall', 6, { cx: 124, cy: 160, z: 2.4, tell: 1 }],
  ['宝座旁边站着一个男孩', 'hall', 7, { cx: 304, cy: 162, z: 2.5, look: 1 }],
  ['一个女人跪着推磨', 'mill', 7, { cx: 206, cy: 186, z: 1.6 }],
  ['头生的小牛', 'barn', 6, { cx: 214, cy: 178, z: 1.5 }],
  ['这样的哭喊从前没有过', 'city', 8, { cx: 200, cy: 146, z: 0.78, out: 1 }],
  ['他想起别人告诉过他的那只小箱子', 'reeds', 7, { cx: 206, cy: 172, z: 1.75 }],
  ['他没有说出口', 'hall', 5, { cx: 126, cy: 156, z: 2.9, mf: 1, pass: 1, still: 1, nod: 0.3, look: 1 }],
  ['有一个地方会很静', 'quiet', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['连狗叫也没有', 'quiet', 7, { cx: 222, cy: 208, z: 2.7, head: 1 }],
  ['指着站在两边的人', 'hall', 7, { cx: 170, cy: 152, z: 1.25, mf: 1, pass: 1, still: 1, point: 1, look: 1 }],
  ['谁也没有笑', 'hall', 5, { cx: 204, cy: 158, z: 2.1 }],
  ['然后我才出去', 'hall', 5, { cx: 118, cy: 156, z: 2, point: 0 }],
  ['求他派别人去', 'thorn', 7, { cx: 190, cy: 160, z: 1.4 }],
  ['手杖敲在石板地上', 'hall', 7, { cx: -60, cy: 150, z: 1.15, mf: -1, mx: -130, pass: 1, still: 1, look: 1 }],
  ['外面的太阳还很高', 'bank', 7, { cx: 150, cy: 144, z: 0.95, mx: 190 }],
  ['法老不会听你们', 'bank', 7, { cx: 168, cy: 150, z: 1.55, beam: 1 }],
  ['兄弟两个在河边站了一会儿', 'bank', 6, { cx: 262, cy: 172, z: 1.5, beam: 0 }],
  ['法老还坐在原来的地方', 'hall2', 6, { cx: 300, cy: 130, z: 0.95 }],
  ['耶和华让法老的心硬起来', 'hall2', 7, { cx: 320, cy: 142, z: 2.3 }],
  ['女人们到河边打水', 'lane', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['摩西走在巷子里', 'lane', 7, { cx: 104, cy: 160, z: 1.8, mx: 78 }],
  ['凭什么知道里面住的是谁', 'lane2', 9, { cx: 330, cy: 140, z: 1.05 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const mod = (x, m) => ((x % m) + m) % m;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = exodusStage(S, K), E = X.E, { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, sky, above, palm, jar } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  /** 拿手杖的摩西 */
  const moses = (x, y, o = {}) => { const { k = 1, face = 1 } = o, st = o.step != null ? Math.sin(o.step) * 5 : 0; person('mosesold', x, y, { h2: [19, -50], ...o }); limb([[x + face * 19 * k, y - 92 * k], [x + face * (20 + st) * k, y]], '#8a5a34', 3 * k); oval(x + face * 19 * k, y - 50 * k, 4 * k, 4 * k, FOLK.moses.skin); };
  /** 泥砖房子，门有框。t 白天 1 夜里 0；lit 窗和门缝里的灯；open 门开多少；inside(f) 门里画什么 */
  const home = (x, y, w, n, { t = 1, lit = 0, open = 0, h = 158, inside } = {}) => {
    const c = mix(['#4b4570', '#443e66', '#524b76'][mod(n, 3)], ['#d9b482', '#cda673', '#e2c294'][mod(n, 3)], t), d = mix('#393459', '#b38c5c', t), wood = mix('#4a3a4e', '#8a5a38', t), dark = mix('#1d1934', '#4a3024', t);
    box(x, y - h, w, h, c); box(x + w * 0.86, y - h, w * 0.14, h, d); box(x - 4, y - h - 8, w + 8, 10, d, 1); for (let k = 0; k < 9; k++) box(x + 6 + RN[mod(n, 40) * 7 + k] * (w - 30), y - 14 - RN[mod(n, 40) * 5 + k + 90] * (h - 36), 14, 2, mix('#393459', '#b08a5c', t));
    const win = x + w * 0.68, dx = x + w * 0.34; box(win - 9, y - h + 34, 20, 22, wood, 1); box(win - 6, y - h + 37, 14, 16, lit ? '#ffcf82' : dark); if (lit) glow(win, y - h + 45, 40, 0.4 * lit);
    box(dx - 32, y - 122, 64, 122, wood); box(dx - 37, y - 128, 74, 12, wood, 1); box(dx - 24, y - 114, 48, 114, open > 0.02 ? (t > 0.5 ? '#6b4636' : '#c98a4a') : dark);
    if (inside && open > 0.02) { g.save(); g.beginPath(); g.rect(dx - 24, y - 114, 48, 122); g.clip(); inside(dx); g.restore(); }
    const o = lerp(48, 9, open), door = mix('#5a4a62', '#a9713f', t); box(dx - 24, y - 114, o, 114, door); for (let k = 1; k < 4; k++) limb([[dx - 24 + (o * k) / 4, y - 112], [dx - 24 + (o * k) / 4, y - 2]], mix('#43385a', '#85552e', t), 1.6); if (open < 0.5) oval(dx + 15, y - 56, 2.4, 2.4, mix('#7a6a7a', '#5a3a24', t));
    return dx;
  };
  const cow = (x, y, k, now, { c = '#a8683f', d = '#85502f', face = 1, horn = 1 } = {}) => put(x, y, k, () => {
    for (const u of [-24, 15]) limb([[u, -26], [u, -2]], d, 8); for (const u of [-17, 23]) limb([[u, -26], [u, -2]], c, 8); oval(0, -40, 35, 18, c); limb([[-33, -46], [-40, -30], [-39, -14 + Math.sin(now * 1.4) * 3]], d, 3);
    const h = Math.sin(now * 0.9 + x) * 1.5; poly([[22, -54], [42, -60 + h], [46, -42 + h], [28, -28]], c); limb([[43, -54 + h], [56, -42 + h]], c, 14); oval(58, -40 + h, 6, 6, '#d9b090'); if (horn) { limb([[40, -62 + h], [38, -72 + h], [44, -76 + h]], '#efe3c8', 3.6); limb([[46, -61 + h], [50, -71 + h], [56, -73 + h]], '#efe3c8', 3.6); } oval(35, -56 + h, 7, 3.4, d, 0.4);
  }, 0, face);
  /** 趴着的黄狗，头朝右；up 抬头 */
  const dog = (x, y, k, now, up) => put(x, y, k, () => { const c = '#b98a52', d = '#94693a', b = Math.sin(now * 1.6) * 0.7; limb([[-26, -6], [-38, -3], [-44, -7]], d, 4); oval(-8, -11 - b * 0.4, 23, 11 + b * 0.5, c); oval(-20, -8, 11, 8, d); limb([[8, -3], [28, -2]], d, 5); limb([[6, -3], [24, -1.6]], c, 5); const hx = lerp(26, 22, up), hy = lerp(-9, -27, up); limb([[8, -14], [hx - 3, hy + 2]], c, 11); oval(hx, hy, 8.4, 7, c); limb([[hx + 5, hy + 2], [hx + 13, hy + 4]], c, 6.4); oval(hx + 15.4, hy + 2.6, 2, 1.8, '#3a2620'); poly([[hx - 6, hy - 5], [hx - 9, hy + 6 - up * 14], [hx + 1, hy - 5]], d); });
  /** 一条巷子，两边的门都一样 */
  const doors = (v, time) => { lens(v, 0.6, () => { for (let n = -9; n < 15; n++) { const h = 150 + RN[n + 30] * 46; box(n * 96, 232 - h, 90, h, X.tone(n % 2 ? '#c9a273' : '#b98f62', time)); } }); lens(v, 1, () => { for (let n = -7; n < 9; n++) X.home(n * 186 + 14, 234, 0.98 + (mod(n, 3) - 1) * 0.04, { shut: 1, time }); flat(233, X.tone('#c49a68', time)); for (let n = -16; n < 30; n++) oval(n * 48, 246 + RN[n + 20] * 34, 12, 2.4, 'rgba(100,64,44,.25)'); }); };
  const reed = (x, y, h, now, c = '#5f8a55') => { const w = Math.sin(now * 1.1 + x) * 4; limb([[x, y], [x + w * 0.4, y - h * 0.6], [x + w, y - h]], c, 3); poly([[x + w - 9, y - h - 13], [x + w + 9, y - h - 13], [x + w, y - h + 3]], '#a9b56a'); };

  const SETS = {
    hall({ now, p }) {
      const v = cam(p, now); X.palace(v, now);
      lens(v, 1, () => {
        const f = p.mf < 0 ? -1 : 1, st = gait('m', p.mx), far = Math.max(0, 122 - p.mx), y = 242;
        // 台上：王、男孩、摇扇子的人
        const sw = (1 - p.still) * Math.sin(now * 1.6) * 0.16; person('servant', 394, 208, { face: -1, k: 0.94, h1: [18, -60], h2: [15, -44], breath: Math.sin(now * 1.3) * 0.5 });
        put(377, 152, 1, () => { limb([[0, 22], [0, -40]], '#8a5a34', 3); for (let n = -3; n <= 3; n++) oval(Math.sin(n * 0.36) * 18, -42 - Math.cos(n * 0.36) * 18, 5.2, 14, n % 2 ? '#e9e2cf' : '#2f7f8a', n * 0.36); oval(0, -40, 8, 7, '#e0a040'); }, sw - 0.1);
        X.king({ nod: 0.04, breath: Math.sin(now * 1.1) * 0.6 });
        person('prince', 285, 208, { k: 0.66, face: p.look > 0.5 ? -1 : 1, h1: p.look > 0.5 ? null : [28, -64], h2: p.look > 0.5 ? [-30, -62] : null, breath: Math.sin(now * 1.7) * 0.5 });
        // 臣仆：从摩西身边走过，低着头
        const done = p.pass > 0.98, a = lerp(-40, 182, p.pass), b = lerp(-84, 216, p.pass), low = { nod: done ? 0.1 : 0.4, lean: done ? 0 : 0.14 }; person('official', b, lerp(238, 236, p.pass), { face: done ? -1 : 1, step: gait('b', b), ...low }); person('official', a, 239, { face: done ? (p.point > 0.4 ? 1 : -1) : 1, step: gait('a', a), ...low });
        person('official', 6, 239, { nod: 0.14 }); person('xguard', -36, 238, {});
        if (p.beam) above(p.mx, 238, p.beam, now);
        const ax = 74 - Math.max(0, far - 90) * 0.75; person('aaron', ax, y, { face: far > 60 ? -1 : f, step: gait('ar', ax), breath: Math.sin(now * 1.4) * 0.6 });
        const t = p.tell, q = p.point; moses(p.mx, y, { face: f, step: st, nod: p.nod, lean: st !== null ? 0.16 : 0, breath: Math.sin(now * 1.6) * 0.8, h1: q > 0.03 ? [lerp(8, 38, q), lerp(-42, -84, q)] : t > 0.03 ? [lerp(8, 27, t), lerp(-42, -72, t)] : null });
      });
    },
    /** 他们走了以后：王一个人坐着 */
    hall2({ now, p }) {
      const v = cam(p, now); X.palace(v, now, { lamps: 0.7, dark: 0.3 }); lens(v, 1, () => X.king({ nod: 0.24, lean: 0.12, breath: Math.sin(now * 1.1) * 0.7 }));
    },
    /** 过去的九场里的三场：河变红、蝗虫、黑暗 */
    past({ s, now, p }) {
      const v = cam(p, now), loc = ramp(s, 2.6, 3.8), dk = ramp(s, 6.2, 8.6); sky('noon', v, now, { sun: [310, 40, 15], hills: null }); E.skyline(v, now, 176, { river: 0 });
      lens(v, 1, () => {
        flat(180, '#c7ad72'); for (let n = -9; n < 14; n++) palm(n * 84 + 20, 190 + (mod(n, 2)) * 6, 0.62 + RN[n + 12] * 0.2, now); const red = ramp(s, 0.3, 2); box(-1500, 200, 3400, 62, mix('#4f97ae', '#a83a36', red)); for (let n = -14; n < 20; n++) { const x = n * 74 + Math.sin(now * 0.6 + n) * 9; limb([[x, 214 + mod(n, 3) * 15], [x + 32, 214 + mod(n, 3) * 15]], mix('#cfe6ea', '#dd7a66', red), 1.8); } flat(262, '#8d8a4c'); for (let n = -16; n < 26; n++) reed(n * 34 + RN[n + 20] * 14, 282, 34 + RN[n + 40] * 22, now, '#6b7a42');
        if (loc) fade(loc, () => { for (let n = 0; n < 150; n++) { const x = mod(RN[n] * 1100 - now * (60 + RN[n + 30] * 60), 1100) - 350, y = -20 + RN[n + 150] * 250 + Math.sin(now * 5 + n) * 5, k = 0.7 + RN[n + 300]; limb([[x, y], [x + 7 * k, y - 1.6 * k]], '#5a4a26', 2.6 * k); limb([[x + 3 * k, y - 1], [x + 7 * k, y - 6 * k * Math.abs(Math.sin(now * 22 + n))]], 'rgba(230,214,160,.75)', 1.3); } });
      }); E.dim(0.88 * dk, '6,6,20');
    },
    /** 邻居的门：以色列女人来要银器 */
    knock({ s, now, p }) {
      const v = cam(p, now), op = ramp(p.open, 0.05, 0.6), gv = ramp(p.give, 0.4, 1); sky('day', v, now, { hills: null }); E.skyline(v, now, 190, { river: 0 });
      lens(v, 1, () => {
        flat(228, '#cfa873'); for (let n = -5; n < 8; n++) if (n !== 1) home(n * 186 - 14, 230, 170, n + 6, { h: 150 + RN[n + 20] * 30 });
        const wx = 174, y = 238, hand = [lerp(232, 214, gv), 176]; const dx = home(172, 230, 178, 8, { h: 168, open: op, inside: (d) => person('neighbor', d + lerp(26, 4, op), 232, { face: -1, k: 0.98, h1: [lerp(8, 30, gv), lerp(-44, -56, gv)], h2: [lerp(4, 26, gv), lerp(-44, -56, gv)], nod: 0.12 }) });
        palm(66, 232, 1.1, now); jar(130, 232, 0.9); jar(150, 233, 0.7, '#a85a34'); oval(wx, y + 1, 26, 4, 'rgba(100,66,40,.3)');
        const kn = (1 - op) * (Math.max(0, Math.sin(now * 5)) * 5), rub = op < 0.1 && s < 3.2; person('woman2', wx, y, { nod: 0.14, h1: rub ? [13, -46 + Math.sin(now * 7) * 3] : op < 0.4 ? [31 + kn, -74] : [lerp(16, 33, gv), lerp(-46, -58, gv)], h2: op < 0.4 ? (rub ? [10, -44] : null) : [lerp(8, 27, gv), lerp(-44, -56, gv)] });
        if (gv > 0.05) fade(gv, () => { const bx = lerp(dx - 24, hand[0], gv), by = 176; glow(bx, by, 24, 0.5, '225,236,250'); poly([[bx - 12, by - 7], [bx + 12, by - 7], [bx + 7, by + 4], [bx - 7, by + 4]], '#dfe8f0'); poly([[bx + 2, by - 7], [bx + 12, by - 7], [bx + 7, by + 4], [bx + 1, by + 4]], '#aebccd'); oval(bx, by - 7, 12, 2.6, '#8fa0b4'); });
      });
    },
    /** 夜里的整座城；out 灯一盏一盏灭 */
    city({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 34, 15], hills: null }); lens(v, 0.3, () => { for (const [x, w, h] of [[250, 90, 78], [350, 60, 52]]) { poly([[x - w, 210], [x, 210 - h], [x + w, 210]], '#2d3059'); poly([[x + w * 0.16, 210], [x, 210 - h], [x + w, 210]], '#232649'); } });
      const lampOut = (q) => 1 - ramp(p.out, q * 0.8, q * 0.8 + 0.16); let i = 0;
      [[0.5, 176, 44, '#2b2c55'], [0.72, 204, 58, '#25264b'], [1, 244, 76, '#1d1d3e']].forEach(([d, y, w, c], r) => lens(v, d, () => { for (let n = -9; n < 17; n++) { const h = w * (0.7 + RN[mod(n * 3 + r * 17, 200)] * 0.8), x = n * (w + 3); box(x, y - h, w, 700, c); box(x - 2, y - h - 4, w + 4, 5, '#383963'); i = mod(n * 7 + r * 31, 180); if (RN[i] > 0.28) { const on = lampOut(RN[i + 60]), wx = x + w * (0.25 + RN[i + 100] * 0.4), wy = y - h + 13, k = 1 + r * 0.35; box(wx - 3.4 * k, wy, 6.8 * k, 9 * k, on > 0.5 ? '#ffcf82' : '#14132c'); if (on > 0.02 && x > -60 && x < 460 && r > 0) glow(wx, wy + 4, 26 * k, 0.45 * on); } } }));
    },
    /** 磨房：女奴跪着推磨，孩子靠着粮袋睡着 */
    mill({ now, p }) {
      const v = cam(p, now); wash(['#2b1d28', '#4a3233', '#6a483c']);
      lens(v, 1, () => {
        box(-1500, -400, 3400, 634, '#7a5440'); for (let n = 0; n < 60; n++) box(-700 + (n % 15) * 120 + (Math.floor(n / 15) % 2) * 60, 40 + Math.floor(n / 15) * 46, 80, 3, 'rgba(50,28,24,.25)', 1); box(66, 62, 44, 50, '#23203f', 2); for (let n = 0; n < 5; n++) oval(72 + RN[n] * 32, 68 + RN[n + 5] * 38, 1.1, 1.1, '#f0ecff'); flat(232, '#5c4034'); box(330, 118, 80, 7, '#4a3026', 2); E.sack(350, 118, 0.7); E.sack(384, 118, 0.62); for (const x of [-60, -10, 40]) E.sack(x, 236, 1.1); S.oil(372, 118, 0.01, now, 0); limb([[250, 232], [250, 164]], '#4a3026', 4); S.oil(250, 164, 1.1, now);
        const m = Math.sin(now * 2.2) * 9; poly([[196, 246], [204, 228], [268, 236], [272, 246]], '#8d8078'); limb([[204, 228], [268, 236]], '#b5a89c', 3); person('slave', 170, 244, { sit: 0.98, seat: 11, lean: 0.62 + m * 0.012, nod: 0.36, h1: [58 + m, -20 + m * 0.12], h2: [54 + m, -19 + m * 0.12] }); oval(230 + m, 226 + m * 0.12, 15, 6, '#a59a90'); oval(228 + m, 224 + m * 0.12, 11, 3, '#c5bab0'); poly([[262, 246], [272, 239], [290, 238], [304, 246]], '#efe2c2');
        E.sack(116, 240, 1.35); person('child', 134, 244, { k: 0.6, sit: 1, seat: 9, lean: -0.36, nod: 0.75, breath: Math.sin(now * 1.2) * 0.9 });
      });
    },
    /** 牲口棚：母牛和头生的小牛 */
    barn({ now, p }) {
      const v = cam(p, now); wash(['#3a2622', '#5c3e30', '#7d5842']);
      lens(v, 1, () => { box(-1500, -400, 3400, 632, '#7b573f'); for (let n = -12; n < 20; n++) box(n * 96, -300, 12, 532, '#5f4130'); box(-1500, 74, 3400, 10, '#5f4130'); for (const x of [40, 300]) poly([[x, -40], [x + 30, -40], [x + 140, 240], [x + 60, 240]], 'rgba(255,226,170,.10)'); flat(230, '#b08a4c'); for (let n = -20; n < 40; n++) limb([[n * 26, 238 + RN[n + 30] * 40], [n * 26 + 16, 234 + RN[n + 30] * 40]], '#d8b566', 2); cow(150, 240, 1.35, now); cow(262, 248, 0.72, now + 2, { face: -1, horn: 0, c: '#c58a58', d: '#a06a40' }); });
    },
    /** 河边芦苇里的篮子 */
    reeds({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [120, 112, 14], hills: ['#a98a92', '#8f7a84'], y: 180 });
      lens(v, 1, () => { box(-1500, 186, 3400, 900, '#4f8fa4'); for (let n = -14; n < 22; n++) { const x = n * 60 + Math.sin(now * 0.7 + n) * 10, y = 196 + mod(n * 5, 7) * 13; limb([[x, y], [x + 30, y]], 'rgba(235,245,240,.45)', 1.8); } for (let n = -14; n < 24; n++) if (Math.abs(n * 32 - 200) > 34) reed(n * 32 + RN[n + 20] * 10, 214 + RN[n + 50] * 8, 74 + RN[n + 70] * 40, now); const b = Math.sin(now * 1.2) * 2.4; put(206, 218 + b, 1.1, () => { oval(0, 6, 44, 5, 'rgba(30,70,90,.35)'); poly([[-29, -24], [29, -24], [25, -31], [-25, -31]], '#5a3f2a'); oval(5, -26, 18, 6.4, '#f3e8cc'); oval(-13, -28, 6.8, 6.8, '#b57c55'); oval(-14, -32.4, 5.2, 3, '#2a1a18'); poly([[-30, -24], [30, -24], [25, 4], [-25, 4]], '#c9a75c'); for (let r = 0; r < 4; r++) for (let n = 0; n < 8; n++) box(-27 + n * 6.8 + (r % 2) * 3.2, -23 + r * 5.6, 3.6, 3, '#a5843f', 1); poly([[-28.6, -16], [28.6, -16], [25, 5], [-25, 5]], '#3a2a28'); limb([[-25, -10], [23, -10]], 'rgba(200,170,150,.3)', 1.6); put(-28, -24, 1, () => { poly([[-3, 0], [8, -7], [28, -10], [48, -7], [59, 0]], '#d8b769'); limb([[-3, 0], [59, 0]], '#a5843f', 3); }, -1.75); }, Math.sin(now * 0.9) * 0.04); for (let n = -12; n < 22; n++) if (Math.abs(n * 44 - 190) > 76) reed(n * 44 + 8, 290, 96 + RN[n + 90] * 40, now + 1, '#47724a'); });
    },
    /** 那一夜以色列人的巷子：灯亮着，狗趴着 */
    quiet({ now, p }) {
      const v = cam(p, now), c = mod(now, 6); X.slavehuts(v, now, { time: 'night', lit: 1, shut: 0.72 });
      lens(v, 1, () => { oval(214, 247, 46, 4, 'rgba(16,14,40,.5)'); dog(214, 246, 1.05, now, p.head * (ramp(c, 0.4, 1.4) - ramp(c, 3.4, 4.6))); });
    },
    /** 从前在旷野：烧着的荆棘，牧羊的摩西往后退 */
    thorn({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a4a66', '#553a56'] });
      lens(v, 1, () => { flat(226, '#8f6548'); for (let n = -10; n < 20; n++) oval(n * 52, 240 + RN[n + 20] * 34, 9, 2.4, '#74503a'); S.rock(60, 232, 1.2); S.rock(370, 236, 0.9); glow(276, 190, 150, 0.6, '255,190,100'); for (const [u, w] of [[-30, -52], [-14, -72], [4, -82], [20, -66], [32, -46]]) limb([[276, 234], [276 + u * 0.5, 234 + w * 0.5], [276 + u, 234 + w]], '#6b5236', 4); blaze(276, 232, 64, 78, now); for (const [u, w] of [[-26, -46], [-10, -66], [8, -74], [24, -56], [0, -44]]) oval(276 + u, 234 + w, 8, 5.4, '#5f8a4f', u * 0.03); for (const x of [16, 40, -12]) S.sheep(x, 246, 0.9, now); person('mosesold', 160, 242, { lean: -0.16, nod: 0.3, h1: [27, -76 + Math.sin(now * 2) * 2], h2: [24, -66 + Math.sin(now * 2) * 2] }); });
    },
    /** 河边 */
    bank({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [250, 22, 15], hills: null }); E.skyline(v, now, 176, { river: 0 });
      lens(v, 1, () => { flat(180, '#d2b27a'); box(250, 186, 1700, 900, '#4f97ae'); poly([[250, 186], [282, 186], [236, 400], [120, 400]], '#d2b27a'); poly([[270, 186], [282, 186], [240, 400], [214, 400]], '#eadcb0'); for (let n = 0; n < 30; n++) { const x = 300 + RN[n] * 700 + Math.sin(now * 0.7 + n) * 9; limb([[x, 196 + (n % 8) * 11], [x + 26, 196 + (n % 8) * 11]], 'rgba(238,248,248,.55)', 1.8); } for (let n = 0; n < 5; n++) palm(-420 + n * 118, 212 + (n % 2) * 6, 1.05, now); for (let n = 0; n < 9; n++) reed(292 + n * 9, 206 + (n % 3) * 4, 40 + RN[n] * 24, now);
        const y = 240, x = p.mx, a = x - lerp(118, 46, ramp(x, 60, 188)); if (p.beam) above(x - 14, y, p.beam, now, '255,250,225'); for (const q of [x, a]) oval(q, y + 1, 26, 4, 'rgba(110,76,44,.3)'); person('aaron', a, y, { step: gait('a2', a), lean: x < 180 ? 0.2 : 0, breath: Math.sin(now * 2.4) * 1.1 }); const st = gait('m2', x); moses(x, y, { step: st, lean: st !== null ? 0.16 : 0, nod: p.beam > 0.5 ? -0.12 : 0.16, breath: Math.sin(now * 2) * 1 }); });
    },
    /** 白天的巷子，和平常一样 */
    lane({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null }); doors(v, 'day');
      lens(v, 1, () => {
        for (const [w, o, c] of [['egyptwoman', 10, '#c2713f'], ['woman', 190, '#a85a34'], ['egyptwoman', 370, '#d28a52'], ['woman2', 560, '#c2713f']]) { const x = mod(now * 20 + o, 760) - 190; person(w, x, 243, { k: 0.96, step: now * 4 + o, h1: [9, -112] }); jar(x + 1, 146, 0.8, c); }
        moses(p.mx, 250, { step: gait('m3', p.mx), nod: 0.05, breath: Math.sin(now * 1.5) * 0.7 });
        for (const n of [0, 1, 2]) person(n === 1 ? 'prince' : 'child', 640 - mod(now * 62 + n * 30, 820), 260, { k: 0.58, face: -1, step: now * 9 + n * 2, lean: 0.16, h1: [20, -58] });
      });
    },
    /** 天快黑了：巷子里没有人，一扇一扇一样的门 */
    lane2({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [250, 60, 15], hills: null }); doors(v, 'dusk'); lens(v, 1, () => S.dust(258, now, 0.1)); },
  };
  return SETS;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
