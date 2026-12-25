// 《启示录》第 13 章，「讲成故事」的写法：约翰站在海边。一只兽从海里上来，全地的人跪下去；又有一只从地里上来，立起一个像。人群里只有一个卖饼的牵着女儿站着，第二天他买不到面粉。
// 两只兽照经文的字面画，不指任何国家、年代和人；数目照译文写，不解释是谁。约翰、岛、写字的画法在 patmos-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = { ...PATMOS_FOLK, baker: { ...FOLK.man, top: '#c97a4a', cloth: '#c97a4a', shade: '#a35c34', sash: '#f4ecd8', edge: '#f0d9a0' }, girl: { ...FOLK.child, top: '#7fb0a8', cloth: '#7fb0a8', shade: '#5f8f88', sash: '#f0d9a0' }, grocer: { ...FOLK.man2, top: '#7a6a9a', cloth: '#7a6a9a', shade: '#5d507a' }, lord: { ...FOLK.man, top: '#8f3f5f', cloth: '#8f3f5f', shade: '#6d2e47', sash: '#f0c46a', edge: '#f4cf7d', turban: '#e6c67a' } };
const SEA = { cx: 200, cy: 150, z: 0.8, rise: 0, give: 0, wound: 1, run: 1, knee: 0, talk: 0, fam: 0, lit: 0 };
const START = {
  sea: SEA, sea2: { ...SEA, rise: 1, give: 0, wound: 0, run: 0, knee: 1 }, end: { ...SEA, rise: 1, give: 0, wound: 0, run: 0, knee: 1, fam: 1, cx: 200, cy: 150, z: 0.8 },
  door: { cx: 200, cy: 150, z: 1, lit: 1, dim: 0 }, names: { cx: 200, cy: 130, z: 1, on: 0 },
  page: { cx: 120, cy: 130, z: 1.3, lines: 0, hand: 1, blow: 0 }, page2: { cx: 120, cy: 130, z: 1.3, lines: 0.62, hand: 1, blow: 0 }, page3: { cx: 120, cy: 130, z: 1.2, lines: 0.8, hand: 1, blow: 0 },
  earth: { cx: 200, cy: 150, z: 0.9, crack: 0, up: 0, talk: 0, fire: 0 }, square: { cx: 200, cy: 130, z: 0.9, high: 0, breath: 0, tug: 0 },
  table: { cx: 180, cy: 160, z: 1, go: 0 }, mark: { cx: 200, cy: 140, z: 1, on: 0 },
  stall: { cx: 200, cy: 160, z: 1.1, look: 0, pour: 0, away: 0 }, home: { cx: 200, cy: 160, z: 1, x: 90, half: 0 },
};
export const BEATS = chain(START, [
  ['龙站在海边的沙上', 'sea', 8, { cx: 190, cy: 150, z: 0.86 }],
  ['先露出来的是角', 'sea', 7, { cx: 200, cy: 150, z: 1.25, rise: 0.36 }],
  ['角底下是头', 'sea', 7, { cx: 214, cy: 130, z: 1.35, rise: 0.66 }],
  ['身子也出来了', 'sea', 8, { cx: 200, cy: 120, z: 0.98, rise: 1 }],
  ['龙等的就是它', 'sea', 7, { cx: 120, cy: 130, z: 1.05, rise: 1, give: 1 }],
  ['有一个头受过伤', 'sea', 7, { cx: 252, cy: 62, z: 2.1, wound: 0 }],
  ['海边原来有人在跑', 'sea', 7, { cx: 190, cy: 190, z: 1.25, run: 0 }],
  ['前面的人跪了下去', 'sea', 8, { cx: 200, cy: 170, z: 0.8, knee: 1 }],
  ['这个调子约翰认得', 'sea2', 7, { cx: 330, cy: 170, z: 1.7 }],
  ['兽张开嘴', 'sea2', 7, { cx: 220, cy: 84, z: 1.55, talk: 1 }],
  ['约翰一笔一笔地记', 'page', 7, { cx: 116, cy: 120, z: 1.35, lines: 0.5 }],
  ['它获准跟圣徒作战', 'door', 7, { cx: 190, cy: 150, z: 0.95, dim: 0.5 }],
  ['圣徒都有名有姓', 'door', 7, { cx: 214, cy: 168, z: 1.8, dim: 0.5 }],
  ['各民族，各种语言的人', 'names', 8, { cx: 200, cy: 120, z: 1.1, on: 1 }],
  ['他给七个教会写信的时候', 'page2', 7, { cx: 150, cy: 120, z: 1.2, lines: 0.7 }],
  ['约翰写完，在这一行上面', 'page2', 7, { cx: 130, cy: 150, z: 1.9, lines: 0.78, hand: 0, blow: 1 }],
  ['地裂开一条缝', 'earth', 8, { cx: 200, cy: 170, z: 1.05, crack: 1, up: 1 }],
  ['然后它开口了', 'earth', 6, { cx: 262, cy: 130, z: 1.9, talk: 1 }],
  ['样样都替头一只兽去办', 'earth', 8, { cx: 230, cy: 120, z: 0.78, talk: 0.4, fire: 1 }],
  ['它吩咐他们造一个像', 'square', 8, { cx: 200, cy: 120, z: 0.86, high: 1 }],
  ['像造好了', 'square', 7, { cx: 240, cy: 60, z: 1.45, breath: 1 }],
  ['广场上跪得满满的', 'square', 8, { cx: 130, cy: 200, z: 1.7, tug: 1 }],
  ['市集口摆出一张桌子', 'table', 8, { cx: 170, cy: 160, z: 1.05, go: 1 }],
  ['印记上是兽的名字', 'mark', 7, { cx: 204, cy: 178, z: 1.35, on: 1 }],
  ['卖饼的来买面粉', 'stall', 7, { cx: 206, cy: 170, z: 1.5, look: 1 }],
  ['倒回袋子里', 'stall', 7, { cx: 250, cy: 190, z: 1.7, look: 0, pour: 1, away: 1 }],
  ['太阳下山了', 'home', 8, { cx: 200, cy: 180, z: 1.35, x: 210, half: 1 }],
  ['最后要写的是一个数目', 'page3', 7, { cx: 130, cy: 150, z: 1.2, lines: 0.9 }],
  ['约翰写下了数目', 'page3', 7, { cx: 150, cy: 180, z: 1.8, lines: 0.96, hand: 0 }],
  ['他把笔搁下', 'end', 8, { cx: 200, cy: 180, z: 0.95 }],
  ['找到了。很远', 'end', 7, { cx: 66, cy: 236, z: 2.5, lit: 0.6 }],
  ['约翰顺着那光往上看', 'end', 8, { cx: 330, cy: 76, z: 1, lit: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, m1 = (x) => ((x % 1) + 1) % 1;
  const john = (x, y, o) => person('johnold', x, y, o), stick = (x, y, h = 58) => limb([[x, y], [x + 1, y - h]], '#7a5232', 3.2);
  const curve = (pts, c, w = 0) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.quadraticCurveTo(...q); if (w) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); } else { g.closePath(); g.fillStyle = c; g.fill(); } };
  /** 七个头、十只角的：kind 'beast' 海里上来的那只（豹身、熊脚、狮口，王冠戴在角上）| 'scarlet' 旷野里朱红色的（同一副身子：豹斑、熊脚，角上没有王冠） | 'dragon' 大红龙（王冠戴在头上）。脚底 (x, y)，头朝右，高约 160k。open 张嘴多少，wound 0–1 中间那个头的伤 */
  const hydra = (kind, x, y, k, now, { open = 0.3, wound = 0, face = 1, low = 0, a = 1, turn = 0 } = {}) => { if (a <= 0.01) return; const [c, d, h, foot] = { beast: ['#d9a04a', '#b57c34', '#efc47a', '#6b4630'], scarlet: ['#e0603a', '#b8452c', '#f5a070', '#5f3a28'], dragon: ['#a8302c', '#7c2226', '#d0563e', '#5c181e'] }[kind], drag = kind === 'dragon'; fade(a, () => put(x, y, k, () => {
    const w = (n) => Math.sin(now * 1.1 + n * 1.3) * 3;
    // 尾巴、身子、脚
    curve(drag ? [[-40, -44], [-104, -30, -112, -74], [-118, -112 + w(1), -92, -116 + w(2)]] : [[-48, -56], [-92, -54, -92, -92], [-94, -116 + w(1), -76, -118 + w(2)]], d, drag ? 15 : 9); if (drag) poly([[-98, -122 + w(2)], [-76, -118 + w(2)], [-94, -106 + w(2)]], c);
    const leg = (u, q) => { limb([[u, -44], [u - 3, -20], [u, -7]], q, 19); oval(u + 6, -6, 15, 7, foot); for (const n of [0, 1, 2]) limb([[u + 10 + n * 4.4, -5], [u + 13 + n * 4.4, -1]], '#efe2c4', 2); };
    leg(-28, d); leg(38, d); oval(0, -56, 54, 26, c); oval(-30, -54, 26, 25, c); oval(34, -62, 27, 27, c); limb([[-34, -36], [26, -37]], h, 6);
    if (drag) for (let n = 0; n < 8; n++) poly([[-46 + n * 11, -74 - Math.sin(n / 7 * 3.1) * 7], [-41 + n * 11, -90 - Math.sin(n / 7 * 3.1) * 8], [-35 + n * 11, -75 - Math.sin(n / 7 * 3.1) * 7]], d); else for (let n = 0; n < 17; n++) { const u = -46 + n * 5.6, v = -58 + [-13, 2, 12, -7, 8, -14, 1, 13][n % 8]; oval(u, v, 4.6, 3.4, kind === 'beast' ? '#7a4a26' : '#7a2a1e'); oval(u + 0.6, v, 2, 1.4, h); }
    leg(-14, c); leg(24, c);
    // 七条脖子
    const H = [[-26, -128, -0.5], [4, -146, -0.32], [36, -154, -0.16], [68, -146, 0], [94, -126, 0.1], [108, -98, 0.2], [106, -68, 0.34]], ord = [0, 6, 1, 5, 2, 4, 3]; if (kind === 'scarlet') H.forEach((q) => { q[0] = q[0] * 0.78 + 24; });
    ord.forEach((n) => { const [hx0, hy0, r] = H[n], back = n % 2 === 0 && n !== 0 ? 0 : 1, col = back ? c : d, hx = hx0 + w(n), hy = hy0 + low * (150 + hy0) * 0.7 + w(n + 3) * 0.8; const mx = lerp(32, hx, 0.35) - 12 + n * 2, my = lerp(-70, hy, 0.62); for (const [q, z] of [[col, 14], [back ? h : c, 4]]) curve([[30 + n * 2, -66 + n * 3], [mx - (z < 9 ? -3 : 0), my, hx - 5, hy + 4]], q, z);
      const o = open * (0.75 + 0.25 * Math.sin(now * 5 + n)); put(hx, hy, 0.98, () => {
        // 角
        const horn = (u, t) => { curve([[u - 3.4, -8], [u - 5 + t, -19, u + t * 2.4, -29], [u + 3 + t, -18, u + 3.4, -8]], '#f0e2be'); if (kind === 'beast') { limb([[u - 3.4 + t * 0.9, -16], [u + 3.8 + t * 0.9, -16]], '#f0c04a', 3.2); for (const q of [-3, 0.4, 3.8]) limb([[u + q + t * 0.9, -17], [u + q + t * 0.9, -21]], '#f0c04a', 1.7); } };
        if (n % 2) { horn(-7, -2.4); horn(4, 1.6); } else horn(-2, 0);
        if (drag) { oval(-1, 0, 12, 9.4, col); poly([[2, -8], [25, -3], [26, 2], [2, 4]], col); poly([[2, 5], [23, 5 + o * 9], [20, 8 + o * 9], [0, 9]], col); poly([[-9, -11], [9, -11], [10, -17], [5, -14], [0, -19], [-5, -14], [-10, -17]], '#f0c04a'); } else {
          if (kind === 'beast') oval(-5, 1, 13, 13, '#8a5426'); oval(-9, -8, 4, 4.4, d); oval(0, 0, 12, 10, col); poly([[4, -8], [20, -4], [22, 3], [6, 5]], col); oval(14, 0, 8, 5.4, h); poly([[2, 5], [19, 6 + o * 9], [15, 10 + o * 9], [-2, 10]], col); oval(20, -3, 2.6, 2, '#3a2220'); }
        if (o > 0.12) { poly([[5, 4], [20, 4], [18, 6 + o * 8], [6, 7]], '#4a1a1e'); for (const u of [9, 14, 19]) poly([[u - 1.8, 3.6], [u + 1.8, 3.6], [u, 7.4]], '#f7eeda'); }
        limb([[3, -3.6], [8, -2.6]], '#fbe39a', 2.2);
        if (n === 3 && wound > 0.02) fade(wound, () => { limb([[-9, 4], [-3, -2], [2, 3], [7, -4]], '#5a1016', 3.6); limb([[-8, 4], [-3, -1], [2, 3]], '#e0685a', 1.2); });
      }, turn > 0.5 ? -r * 0.6 : r, turn > 0.5 ? -1 : 1); });
  }, 0, face)); };
  /** 地里上来的那一只：两只角像小羊的角，身子灰褐；脚底 (x, y)，头朝右，高约 96k */
  const second = (x, y, k, now, { talk = 0, face = 1, rear = 0 } = {}) => put(x, y, k, () => { const c = '#7f7684', d = '#5d5666', h = '#a59caa', t = Math.sin(now * 1.2) * 2; curve([[-44, -46], [-70, -42, -76, -18 + t]], d, 8); for (const [u, q] of [[-30, d], [26, d], [-20, c], [36, c]]) { limb([[u, -38], [u - 2, -20], [u, -4]], q, 11); limb([[u, -3], [u + 7, -3]], '#3a3440', 6); } oval(0, -48, 48, 20, c); oval(26, -54, 23, 21, c); limb([[-30, -33], [20, -34]], h, 5); limb([[36, -58], [54, -78 + t]], c, 21); oval(58, -84 + t, 16, 13, c); poly([[58, -96 + t], [84, -86 + t], [84, -78 + t], [58, -76 + t]], c); const o = talk * (0.6 + 0.4 * Math.sin(now * 8)); poly([[58, -76 + t], [80, -74 + t + o * 9], [76, -69 + t + o * 9], [54, -68 + t]], d); if (o > 0.1) { poly([[62, -77 + t], [81, -77 + t], [78, -73 + t + o * 8], [62, -72 + t]], '#4a1a1e'); limb([[74, -75 + t], [92, -76 + t + o * 4], [98, -80 + t + o * 6]], '#e0685a', 2); } limb([[64, -89 + t], [71, -87 + t]], '#fbe39a', 2.4); oval(46, -84 + t, 7, 3.6, d, 0.7); for (const u of [50, 60]) { g.beginPath(); g.arc(u, -101 + t, 7, 1.9, 6.6); g.strokeStyle = '#efe2c4'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); } }, rear, face);
  /** 一片人：knee 0 站着 → 1 跪着（从前往后一排排跪下去），朝 face 那边 */
  const kneelers = (x0, x1, y0, rows, per, now, { knee = 1, face = -1, k = 1, time = 'dusk', skip = null } = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < per; n++) { const i = (r * 31 + n * 7) % 590, x = x0 + ((n + 0.5 * (r % 2) + (RN[i] - 0.5) * 0.5) / per) * (x1 - x0), y = y0 + r * 11, q = ramp(knee, (1 - r / rows) * 0.5, (1 - r / rows) * 0.5 + 0.5), s = k * (0.86 + r * 0.05); if (skip && Math.abs(x - skip[0]) < skip[1]) continue; const c = A.tone(['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70', '#a58ab0', '#d8c9a8'][(r * 5 + n) % 6], time), sk = A.tone(n % 3 ? '#a26a44' : '#7f4f34', time), hd = A.tone(['#e2d6bb', '#2a1c1a', '#6d4430'][(n + r) % 3], time); if (q < 0.5) A.little(x, y - Math.abs(Math.sin(now * 3 + n)) * q * 2, s, c, { face, wrap: hd, skin: sk }); else put(x, y, s, () => { const b = (q - 0.5) * 2; curve([[-9, 0], [-9, -12, lerp(0, 5, b), lerp(-17, -10, b)], [lerp(7, 12, b), -8, 9, 0]], c); oval(lerp(5, 14, b), lerp(-20, -7, b), 3.5, 3.7, sk); oval(lerp(4, 13, b), lerp(-21, -9, b), 3.7, 3.1, hd); }, 0, face); } };
  /** 左边是海，前面是沙滩；兽在水里，约翰在右边的石头上 */
  const shore = ({ now, p }) => {
    const v = cam(p, now), w = 1 - p.rise * 0.6; S.sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.16, () => { for (let n = 0; n < 9; n++) oval(-260 + n * 130 + Math.sin(now * 0.2 + n) * 8, 6 + (n % 3) * 26, 100, 13, 'rgba(58,34,66,.42)'); });
    lens(v, 0.7, () => { if (p.lit > 0.01) { poly([[230, 190], [300, 90], [340, 60], [380, 40], [420, 66], [480, 96], [620, 190]], A.mix('#5d4668', '#e6c48a', p.lit * 0.8)); poly([[340, 60], [380, 40], [420, 66], [390, 96], [360, 90]], A.mix('#6d5478', '#fff2cc', p.lit)); glow(380, 34, 260, 0.95 * p.lit, '255,244,210'); R.lamb(380, 32, now, { k: 1, a: p.lit }); } });
    for (let k = 0; k < 3; k++) lens(v, 0.8 + k * 0.08, () => { box(-1700, 158 + k * 13, 3800, 1200, ['#6a4a70', '#574068', '#48375e'][k]); S.sea(k, now, { base: 146, c: ['#6a4a70', '#574068', '#48375e'][k], storm: 0.16 * w }); });
    lens(v, 1, () => {
      const dy = lerp(184, 0, p.rise); g.save(); g.beginPath(); g.rect(-1600, -900, 3600, 1106); g.clip(); hydra('beast', 196, 224 + dy, 1.12, now, { open: 0.15 + p.talk * 0.9, wound: p.wound }); g.restore();
      if (p.rise > 0.5) for (let n = 0; n < 16; n++) { const u = m1(now * 0.9 + n / 16), x = 150 + (n * 37) % 110; limb([[x, 150 + u * 50], [x, 158 + u * 50]], 'rgba(214,230,240,.6)', 2); }
      for (const s of [-1, 1]) for (let n = 0; n < 6; n++) { const u = m1(now * 0.25 + n / 6); limb([[196 + s * (50 + u * 120), 204 + Math.sin(n * 2) * 4], [196 + s * (72 + u * 130), 206 + Math.sin(n * 2) * 4]], `rgba(230,236,244,${0.6 * (1 - u)})`, 2.6); }
      S.sea(3, now, { base: 162, c: '#3b2f54', storm: 0.12 });
      if (p.give > 0.02) { for (let n = 0; n < 16; n++) { const u = m1(now * 0.22 + n / 16), x = lerp(6, 170, u), y = lerp(110, 90, u) - Math.sin(u * 3.14) * 58; oval(x, y, 3.4, 3.4, `rgba(255,206,120,${p.give * Math.sin(u * 3.14)})`); } }
      const sand = '#a07a68'; g.beginPath(); g.moveTo(-1500, 1200); g.lineTo(-1500, 222); for (let n = 0; n <= 20; n++) g.lineTo(-300 + n * 50, 226 + Math.sin(n * 0.9) * 3 + Math.sin(now + n) * 0.8); g.lineTo(1900, 222); g.lineTo(1900, 1200); g.closePath(); g.fillStyle = sand; g.fill(); for (let n = 0; n < 30; n++) oval(-300 + RN[n] * 1000, 240 + RN[n + 40] * 70, 14, 1.8, 'rgba(70,40,60,.18)');
      hydra('dragon', -28, 246, 0.86, now, { open: 0.2 });
      const run = p.run; if (run > 0.02 || p.knee < 0.02) for (let n = 0; n < 22; n++) { const x = 60 + ((n * 41) % 330) + run * 200, f = run > 0.02 && run < 0.98 ? -1 : run > 0.5 ? 1 : -1; A.little(x, 262 + (n % 4) * 9 - Math.abs(Math.sin(now * 7 + n)) * 3 * (run > 0.04 ? 1 : 0), 0.86, A.tone(['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70'][n % 4], 'dusk'), { face: f, wrap: n % 2 ? A.tone('#e2d6bb', 'dusk') : null }); } else kneelers(-240, 640, 252, 5, 26, now, { knee: p.knee, face: -1, k: 0.86, skip: p.fam > 0.5 ? [58, 30] : null });
      if (p.fam > 0.5) { if (p.lit > 0.02) glow(62, 256, 60, 0.8 * p.lit, '255,240,200'); A.little(56, 282, 1.05, '#c97a4a', { face: 1 }); A.little(69, 283, 0.72, '#7fb0a8', { face: -1 }); limb([[59, 268], [66, 272]], '#a26a44', 2); }
      S.rock(372, 246, 1.5, '#8a6a68', '#6d5058'); john(368, 218, { face: p.lit > 0.4 ? 1 : -1, k: 0.72, lean: p.lit > 0.4 ? -0.08 : 0.06, nod: p.lit > 0.4 ? -0.22 : 0, h1: [18, -46] }); stick(368 + (p.lit > 0.4 ? 13 : -13), 219, 42);
    });
  };
  const page = ({ now, p }) => { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.5, time: 'dusk' }); if (p.blow > 0.02) lens(v, 1, () => { for (let n = 0; n < 9; n++) { const u = m1(now * 0.7 + n / 9); limb([[40 + u * 190, 150 + n * 5 + Math.sin(u * 6 + n) * 4], [64 + u * 190, 150 + n * 5 + Math.sin(u * 6 + n + 0.7) * 4]], `rgba(255,255,255,${0.55 * p.blow * Math.sin(u * 3.14)})`, 2.4); } }); };
  const flour = (x, y, k = 1) => put(x, y, k, () => { curve([[-17, 0], [-21, -24, -11, -31], [0, -35, 11, -31], [21, -24, 17, 0]], '#cbb48a'); curve([[-11, -31], [0, -25, 11, -31], [0, -37, -11, -31]], '#fbf6ea'); });
  const basket = (x, y, k = 1, n = 5) => put(x, y, k, () => { for (let q = 0; q < n; q++) A.loaf(-11 + (q % 3) * 11, -12 - Math.floor(q / 3) * 6, 0.72); poly([[-20, -12], [20, -12], [15, 0], [-15, 0]], '#9a6d47'); limb([[-20, -12], [20, -12]], '#c4925f', 3); });
  const apron = (x, y, f = 1) => { box(x + (f > 0 ? -1 : -9), y - 62, 10, 34, '#f4ecd8', 3); oval(x + f * 3, y - 44, 3, 2, 'rgba(200,184,150,.7)'); };

  return {
    sea: shore, sea2: shore, end: shore, page, page2: page, page3: page,
    /** 夜里的一条街，几扇门，几盏灯；远处有一片影子压过来 */
    door({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: [330, -6, 11], hills: null }); lens(v, 0.5, () => { for (let n = 0; n < 14; n++) box(-420 + n * 80, 130 - RN[n] * 40, 74, 200, n % 2 ? '#2c2c52' : '#262649'); });
      lens(v, 1, () => { S.flat(236, '#3a3456'); for (let n = 0; n < 9; n++) { const x = -330 + n * 108, h = 96 + RN[n + 3] * 34, on = 1; box(x - 50, 238 - h, 100, h, ['#4a416a', '#54476c', '#443c62'][n % 3]); box(x - 54, 234 - h, 108, 8, '#6a5c84', 2); box(x - 16, 180, 32, 58, '#8a5a3c', 3); box(x - 16, 180, 32, 58, 'rgba(255,190,100,.25)', 3); limb([[x, 182], [x, 238]], '#5d3a2a', 1.6); curve([[x + 24, 176], [x + 24, 156, x + 33, 156], [x + 42, 156, x + 42, 176]], '#ffd98e'); glow(x + 33, 168, 60, 0.7 * on, '255,206,120'); S.oil(x - 27, 178, 0.8, now + n, 1); limb([[x - 34, 180], [x - 20, 180]], '#8a5a3c', 3); }
        person('woman', 196, 242, { face: -1, k: 0.86, h1: [16, -56] }); person('elder', 240, 242, { face: -1, k: 0.86 });
        const u = p.dim; if (u > 0.01) { const q = g.createLinearGradient(lerp(900, -20, u), 0, lerp(1500, 60, u), 0); q.addColorStop(0, 'rgba(10,6,18,0)'); q.addColorStop(1, 'rgba(10,6,18,.9)'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); } });
    },
    /** 生命册：一卷很长很长的书，一行一行都亮着 */
    names({ now, p }) { const v = cam(p, now); wash(['#141a4c', '#3a3a80', '#8a72a8']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 1, () => { glow(200, 130, 340, 0.7, '255,240,200'); poly([[60, 30], [340, 30], [420, 330], [-20, 330]], '#f7ecca'); poly([[60, 30], [340, 30], [346, 46], [54, 46]], '#dcc694'); limb([[52, 32], [348, 32]], '#8a5a34', 9); for (const x of [50, 350]) oval(x, 32, 8, 8, '#e6bd62'); for (let r = 0; r < 13; r++) { const y = 60 + r * (12 + r * 0.9), w = 124 + r * 13, on = ramp(p.on, r / 14, r / 14 + 0.12); if (y > 330) break; for (let n = 0; n < 6; n++) { const x0 = 200 - w + n * (w / 3) + 4, l = (w / 3) * (0.5 + RN[r * 6 + n] * 0.36); limb([[x0, y], [x0 + l * 0.3, y - 2], [x0 + l * 0.6, y + 1.6], [x0 + l, y]], A.mix('#b9a478', '#c98a1e', on), 2.4 + r * 0.12); if (on > 0.3 && (n + r) % 3 === 0) glow(x0 + l / 2, y, 24, 0.55 * on, '255,214,110'); } } R.lamb(200, -4, now, { k: 0.9 }); }); },
    earth({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#6d4a68', '#57405c'], y: 206 }); if (p.fire > 0.02) lens(v, 1, () => { glow(60, 40, 300, 0.6 * p.fire, '255,150,80'); for (let n = 0; n < 5; n++) { const u = m1(now * 0.8 + n / 5); S.blaze(60 + Math.sin(n * 3) * 9, -60 + u * 280, 26, 46, now + n, p.fire * Math.sin(3.14 * u)); } limb([[60, -200], [60, 226]], `rgba(255,190,110,${0.5 * p.fire})`, 13); limb([[60, -200], [60, 226]], `rgba(255,244,200,${0.8 * p.fire})`, 5); });
      lens(v, 1, () => { S.flat(222, '#8a6458'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 234 + RN[n + 40] * 80, 18, 2.4, 'rgba(60,34,46,.2)');
        if (p.fire > 0.02) S.blaze(60, 230, 70, 44 * p.fire, now);
        g.save(); g.beginPath(); g.rect(-1500, -900, 3400, 1140); g.clip(); second(216, 240 + (1 - p.up) * 130, 1.18, now, { talk: p.talk }); g.restore(); const c = p.crack; poly([[216 - 110 * c, 238], [180, 231], [216, 234], [262, 230], [216 + 120 * c, 239], [260, 244], [210, 241], [170, 245]], '#2a1822'); for (let n = 0; n < 9; n++) { const s = n % 2 ? 1 : -1; S.rock(216 + s * (40 + n * 9) * c, 247 + (n % 3) * 2, 0.22 + RN[n] * 0.2, '#7a564c', '#5f4040'); }
        if (p.fire > 0.05) kneelers(-240, 170, 256, 4, 14, now, { knee: 0, face: 1, k: 0.9 }); if (p.fire > 0.05) kneelers(300, 640, 256, 4, 12, now, { knee: 0, face: -1, k: 0.9 }); });
    },
    square({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [70, 120, 16], hills: ['#6d4a68', '#57405c'], y: 200 });
      lens(v, 0.8, () => { for (let n = 0; n < 13; n++) { const x = -480 + n * 92; box(x, 160 - RN[n] * 30, 86, 120, n % 2 ? '#9a6a6a' : '#8a5c64'); } box(300, 104, 150, 140, '#8f6464'); box(294, 98, 162, 10, '#b98a78'); curve([[346, 230], [346, 140, 375, 138], [404, 140, 404, 230]], '#3a2434'); });
      lens(v, 1, () => { S.flat(224, '#9a7468'); const h = p.high; box(170, 206, 150, 26, '#7a5f6a', 3); box(160, 224, 170, 12, '#6a505c', 3);
        // 像：石头和金子的，一层一层起来
        g.save(); g.beginPath(); g.rect(-200, 208 - 240 * h, 900, 240 * h); g.clip(); put(226, 208, 1.08, () => { poly([[-34, 0], [-24, -58], [32, -62], [44, 0]], '#8a7a86'); for (const u of [-22, 22]) box(u - 10, -30, 22, 30, '#75667a'); box(-26, -36, 60, 9, '#d9a840'); for (let n = 0; n < 7; n++) { const t = -2.2 + n * 0.3, q = [4 + Math.cos(t) * 78, -66 + Math.sin(t) * 78]; limb([[4, -56], [lerp(4, q[0], 0.6) - 5, lerp(-56, q[1], 0.5)], q], n % 2 ? '#8a7a86' : '#75667a', 13); put(q[0], q[1], 1, () => { oval(0, 0, 13, 10, '#8a7a86'); poly([[4, -8], [22, -3], [22, 4], [4, 7]], '#8a7a86'); limb([[2, 5], [20, 6 + (n === 3 ? p.breath * (4 + 4 * Math.sin(now * 6)) : 0)]], '#3a2a38', 2.4); poly([[-7, -8], [-5, -20], [0, -8]], '#e6bd62'); if (n % 2) poly([[2, -8], [5, -19], [9, -7]], '#e6bd62'); limb([[4, -3], [9, -2]], p.breath > 0.3 ? '#ffd27a' : '#4a3a48', 2.4); }, (n - 3) * 0.08); } }); g.restore();
        if (h > 0.03 && h < 0.97) for (const s of [-1, 1]) { limb([[230 + s * 96, 224], [230 + s * 84, -10]], '#7a5a44', 4); for (let n = 0; n < 6; n++) limb([[230 + s * 96 - s * n * 2, 210 - n * 38], [230 + s * 60, 210 - n * 38]], '#7a5a44', 3); }
        if (p.breath > 0.02) for (let n = 0; n < 8; n++) { const u = m1(now * 0.35 + n / 8); oval(lerp(420, 260, u), lerp(130, 62, u) + Math.sin(n * 2) * 9, 14, 5, `rgba(200,190,216,${0.5 * p.breath * Math.sin(u * 3.14)})`); }
        if (h < 0.96) kneelers(-240, 640, 246, 4, 20, now, { knee: 0, face: 1, k: 0.95 }); else { kneelers(-240, 640, 240, 5, 21, now, { knee: 1, face: 1, k: 0.95, skip: [118, 34] }); }
        if (h > 0.96 && p.tug > 0.02) { glow(118, 210, 90, 0.35 * p.tug, '255,226,170'); person('baker', 112, 268, { k: 0.8, face: 1, h1: [16, -38], nod: 0.02 }); put(112, 268, 0.8, () => apron(0, 0)); person('girl', 134, 270, { k: 0.46, face: -1, h1: [17, -66] }); const q = Math.sin(now * 4) * 2; X.kneel('woman', 72, 280, { k: 0.72, h1: [34 + q, -44], nod: 0.1 }); X.kneel('elder', 176, 282, { k: 0.72, face: -1, h1: [38 + q, -40], nod: 0.1 }); } });
    },
    table({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: null, hills: ['#9a9a9c', '#80808c'] }); lens(v, 0.8, () => { for (let n = 0; n < 12; n++) { const x = -420 + n * 90; box(x, 150 - RN[n + 5] * 34, 84, 120, n % 2 ? '#d8bd92' : '#cdae84'); } poly([[270, 128], [420, 128], [440, 158], [256, 158]], '#b8604a'); for (let n = 0; n < 5; n++) poly([[270 + n * 30, 128], [285 + n * 30, 128], [285 + n * 32, 158], [262 + n * 34, 158]], '#ecd9b4'); });
      lens(v, 1, () => { S.flat(222, '#cfb088'); const go = p.go < 0.97; A.table(282, 246, 92); box(262, 214, 26, 9, '#8f3a3a', 2); limb([[300, 222], [300, 206]], '#6b4a32', 5); oval(300, 205, 7, 4, '#8a8f98');
        person('soldier', 326, 246, { face: -1, h1: [22, -46], h2: [16, -40] }); const st = go ? now * 3 : null, d = (1 - p.go) * -60;
        ['servant', 'woman2', 'elder', 'lord', 'child', 'man'].forEach((w, n) => person(w, -76 + n * 56 + d, 246, { step: st === null ? null : st + n, k: w === 'child' ? 0.64 : 1, ...(n === 5 && !go ? { h1: [40, -34], lean: 0.12 } : {}) })); });
    },
    /** 主人和奴隶的手，一左一右，同一个记号 */
    mark({ now, p }) { const v = cam(p, now); wash(['#7a5a48', '#9a7658', '#b38c68']); lens(v, 1, () => { box(-600, 190, 1700, 300, '#6b4a32'); limb([[-600, 192], [1100, 192]], '#9a6d47', 5); const hand = (x, sl, trim, sk, dk, f) => put(x, 178, 1, () => { limb([[-190, 40], [-66, 8]], sl, 54); limb([[-72, 10], [-60, 7]], trim, 56); limb([[-54, 6], [-20, 0]], sk, 34); curve([[-30, -20], [16, -30, 34, -14], [44, 6, 26, 18], [0, 24, -30, 16]], sk); for (let n = 0; n < 4; n++) limb([[26, -12 + n * 9], [62 - Math.abs(n - 1.2) * 6, -13 + n * 10]], n === 3 ? dk : sk, 10); limb([[0, 15], [30, 27]], dk, 10); const a = ramp(p.on, 0.1, 0.6); if (a > 0) fade(a, () => { for (const [u, q] of [[-8, 0], [2, 3], [12, 0]]) curve([[u, -13 + q], [u + 5, -2, u - 3, 8 + q]], '#3a1a22', 3.6); limb([[-12, 11], [14, 11]], '#3a1a22', 3); }); }, 0, f); hand(118, '#8f3f5f', '#f4cf7d', '#b57c55', '#94603d', 1); hand(292, '#b5a582', '#8f805f', '#94603d', '#754a30', -1); }); },
    stall({ now, p }) {
      const v = cam(p, now); S.sky('noon', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { for (let n = 0; n < 12; n++) { const x = -420 + n * 96; box(x, 130 - RN[n + 9] * 34, 90, 140, n % 2 ? '#d8bd92' : '#cdae84'); box(x + 20, 176, 18, 40, '#8a6a50', 2); } });
      lens(v, 1, () => { S.flat(222, '#cfb088'); for (const x of [232, 392]) limb([[x, 246], [x, 110]], '#7a5232', 5); poly([[214, 124], [410, 124], [396, 98], [228, 98]], '#5f8f7a'); for (let n = 0; n < 5; n++) poly([[232 + n * 38, 98], [248 + n * 38, 98], [252 + n * 39, 124], [234 + n * 38, 124]], '#ecd9b4');
        const l = p.look, f = p.away > 0.5 ? 1 : -1; person('grocer', 300, 244, { face: f, h1: p.away > 0.5 ? null : [lerp(20, 50, l), lerp(-46, -50, l)], h2: p.pour > 0.02 ? [-24, -48] : null, nod: p.away > 0.5 ? 0.16 : 0.1 });
        box(232, 206, 160, 40, '#9a6d47', 2); limb([[230, 206], [394, 206]], '#c4925f', 4); flour(252, 206, 0.8); flour(362, 206, 0.9); flour(330, 246, 1); if (p.pour > 0.02) { put(270, 184, 1, () => { poly([[-10, -7], [10, -7], [7, 6], [-7, 6]], '#b98d5a'); }, -1.1 * p.pour); poly([[258, 184], [264, 186], [257, 180 + 0], [250, 182]], '#fbf6ea'); limb([[259, 186], [254, 180]], '#fbf6ea', 3); }
        person('baker', 186, 248, { h1: l > 0.02 ? [lerp(8, 44, l), lerp(-40, -50, l)] : [24, -40], h2: null, nod: p.pour > 0.5 ? 0.16 : 0 }); apron(186, 248); person('girl', 156, 250, { k: 0.6, h1: [28, -74] }); basket(118, 250, 1); });
    },
    home({ now, p }) {
      const v = cam({ ...p, cx: p.x + 20 }, now); S.sky('dusk', v, now, { sun: [250, 128, 18], hills: ['#7a4f6d', '#5f4060'] }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) S.house(-300 + n * 120, 226, 0.9 + RN[n] * 0.3, n % 3 === 1 ? 0.8 : 0, '#a5786c', '#875c60'); });
      lens(v, 1, () => { S.flat(222, '#8f6a62'); const x = p.x, st = x < 208 ? now * 5 : null; person('baker', x, 250, { step: st, h1: [20, -50], h2: [-12, -34] }); apron(x, 250); person('girl', x + 34, 252, { k: 0.6, step: st === null ? null : now * 6, h1: [18, -58], h2: [-14, -58], face: 1 }); if (p.half > 0.3) { A.loaf(x + 24, 202, 0.62); A.loaf(x + 46, 220, 0.5); } basket(x - 24, 226, 0.9, 5); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
