// 《约拿书》第 3 章，「讲成故事」的写法：约拿第二次被叫去尼尼微，这次他去了；他只喊了一句话，全城都听了，连王也坐进灰里，城没有毁。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';

/** 换上麻布以后：同一张脸，衣服变成粗麻 */
const sack = (who, more = {}) => ({ ...FOLK[who], top: '#8f7a58', cloth: '#8f7a58', shade: '#73613f', sash: '#5c4a32', edge: '#a8926a', gown: 1, turban: 0, ...(FOLK[who].wrap ? { wrap: '#7d6a4a', band: '#5c4a32' } : {}), ...more });
const MORE = {
  baker: { ...FOLK.man, top: '#e6d6b4', cloth: '#e6d6b4', shade: '#c4b088', sash: '#c25b3a', turban: '#c25b3a' },
  brute: { ...FOLK.soldier, top: '#5d463c', cloth: '#6b4a3a', shade: '#52382c', sash: '#2a1c1a', beard: '#1d1518', turban: 0 },
  s_king: sack('ninevehking', { crown: 0 }), s_soldier: sack('soldier'), s_elder: sack('elder'), s_man: sack('man'), s_woman: sack('woman'), s_woman2: sack('woman2'), s_child: sack('child'), s_man2: sack('man2'),
};

const START = {
  shore: { cx: 200, cy: 150, z: 0.8, jx: 170, up: 0, nod: 0.45, beam: 0, sail: 0 },
  storm: { cx: 200, cy: 130, z: 1.15 },
  view: { cx: 200, cy: 110, z: 0.8, day: 1, cloud: 0, beam: 0, march: 0 },
  road: { cx: 200, cy: 160, z: 1.7, rise: 0, dusk: 0 },
  street: { cx: 60, cy: 150, z: 1.15, jx: 10, dusk: 0, hush: 0, shout: 0, kneel: 0, fire: 1, put: 0, jon: 1 },
  street2: { cx: 640, cy: 140, z: 1.05, jx: 1200, dusk: 0, hush: 0, shout: 0, kneel: 0, fire: 0.1, put: 0, jon: 0 },
  home: { cx: 200, cy: 150, z: 1.2, off: 0, sack: 0 },
  row: { cx: 70, cy: 150, z: 1.5, on: 0 },
  palace: { cx: 200, cy: 130, z: 0.8, up: 0, down: 0, robe: 0, run: 0, tell: 0, look: 0 }, palaceB: { cx: 160, cy: 150, z: 1.4, up: 1, down: 1, robe: 1, run: 1, tell: 0, look: 0 }, // B：他已经坐在灰里
  barn: { cx: 200, cy: 150, z: 0.95, hold: 0 },
  alley: { cx: 200, cy: 150, z: 1.05, stop: 0, drop: 0 },
  roofs: { cx: 200, cy: 130, z: 1.8 },
  gate: { cx: 200, cy: 120, z: 0.75, fist: 0 },
};
export const BEATS = chain(START, [
  ['约拿坐在海边', 'shore', 6, { cx: 180, cy: 168, z: 1.5 }],
  ['往反方向逃', 'storm', 7, { cx: 205, cy: 150, z: 0.85 }],
  ['耶和华的声音又来了', 'shore', 6, { cx: 175, cy: 130, z: 1.05, beam: 1, nod: -0.35 }],
  ['对它宣告我对你说的话', 'shore', 6, { cx: 172, cy: 172, z: 2.3, beam: 1 }],
  ['还是那座城', 'view', 8, { cx: 200, cy: 134, z: 1.1, march: 1 }],
  ['有一条船正在升帆', 'shore', 7, { cx: 120, cy: 150, z: 1.2, beam: 0, up: 1, nod: 0, sail: 1 }],
  ['背对着海，往东走', 'shore', 6, { cx: 330, cy: 160, z: 1.35, jx: 330, up: 1 }],
  ['路很长', 'road', 7, { cx: 200, cy: 190, z: 2.1, dusk: 0.3 }],
  ['城墙从地平线上升起来', 'road', 7, { cx: 240, cy: 130, z: 0.8, rise: 1, dusk: 0.6 }],
  ['卖陶罐的在吆喝', 'street', 7, { cx: 130, cy: 150, z: 1.25, jx: 120 }],
  ['走了一天，还在城里', 'street', 7, { cx: 400, cy: 126, z: 0.8, jx: 390, dusk: 0.7 }],
  ['他在街口站住', 'street', 6, { cx: 540, cy: 152, z: 1.6, jx: 540, dusk: 0.8 }],
  ['他喊了出来', 'street', 6, { cx: 545, cy: 142, z: 2.1, shout: 1 }],
  ['就这一句', 'street', 6, { cx: 560, cy: 128, z: 0.85, shout: 0, hush: 1, dusk: 1 }],
  ['会有人笑他吗', 'street', 6, { cx: 545, cy: 146, z: 2.6 }],
  ['离他最近的是个卖饼的', 'street', 6, { cx: 652, cy: 178, z: 2.3, put: 1 }],
  ['尼尼微人信了上帝', 'street', 6, { cx: 560, cy: 150, z: 1.05, kneel: 1 }],
  ['锅从火上端了下来', 'home', 7, { cx: 190, cy: 175, z: 1.7, off: 1 }],
  ['换上粗麻布', 'home', 6, { cx: 215, cy: 150, z: 1.25, off: 1, sack: 1 }],
  ['将军穿上了', 'row', 8, { cx: 330, cy: 158, z: 1.35, on: 1 }],
  ['传进了王宫', 'palace', 7, { cx: 200, cy: 128, z: 0.85, run: 1 }],
  ['他听完，站了起来', 'palace', 6, { cx: 292, cy: 116, z: 1.7, up: 1 }],
  ['走下台阶，坐进一堆灰里', 'palace', 8, { cx: 190, cy: 150, z: 1.15, down: 1, robe: 1 }],
  ['现在坐得比谁都低', 'palace', 6, { cx: 128, cy: 186, z: 2.4 }],
  ['下了一道命令', 'palace', 6, { cx: 110, cy: 158, z: 1.45, tell: 1 }],
  ['于是牛披上了麻布', 'barn', 6, { cx: 190, cy: 160, z: 1.2 }],
  ['一个孩子抓了一把草', 'barn', 6, { cx: 272, cy: 184, z: 2, hold: 1 }],
  ['棍子举在头上', 'alley', 6, { cx: 200, cy: 140, z: 1.55, stop: 1 }],
  ['他松开手', 'alley', 6, { cx: 194, cy: 178, z: 1.95, drop: 1 }],
  ['王也不知道', 'palaceB', 6, { cx: 196, cy: 146, z: 1.12 }],
  ['也许上帝会回转', 'palaceB', 7, { cx: 136, cy: 172, z: 2.1, look: 1 }],
  ['城里没有一家生火', 'roofs', 7, { cx: 200, cy: 118, z: 0.72 }],
  ['上帝看见他们所做的', 'view', 7, { cx: 200, cy: 100, z: 0.85, day: 0, cloud: 1, beam: 1 }],
  ['他说过要降的灾祸', 'view', 7, { cx: 200, cy: 118, z: 1.05, day: 1, cloud: 0, beam: 0.3 }],
  ['太阳还是照在城墙上', 'gate', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['又生起了火', 'street2', 6, { cx: 672, cy: 160, z: 1.7, fire: 1, put: 1 }],
  ['只有一个人没有', 'gate', 6, { cx: 280, cy: 150, z: 1.2 }],
  ['两只手攥得紧紧的', 'gate', 7, { cx: 358, cy: 166, z: 2.3, fist: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, donkey, jar, sea, ship, rain, wash, rock } = S;
  /** 走路的脚步跟着走过的距离，停下就站好 */
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  /** 墙头的垛子，一级一级的 */
  const teeth = (x0, x1, y, c, w = 10) => { for (let x = x0; x < x1 - w * 0.5; x += w * 1.7) { box(x, y - w * 0.6, w, w * 0.6 + 1, c); box(x + w * 0.25, y - w * 1.1, w * 0.5, w * 0.6, c); } };
  /** 泥砖房子 */
  const block = (x, y, w, h, n, { t = 1, lit = 0, door = 1 } = {}) => {
    const c = mix(['#4a4468', '#433d60', '#514a70'][n % 3], ['#d9ba8c', '#cda978', '#e3c99c'][n % 3], t), d = mix('#3a3556', '#b48f62', t), hole = lit ? '#ffcf82' : mix('#1c1a30', '#5a4030', t);
    box(x, y - h, w, h, c); box(x + w * 0.72, y - h, w * 0.28, h, d); teeth(x, x + w, y - h, c, 9); box(x, y - h + 10, w, 5, mix('#2c3a66', '#3f7f9a', t));
    if (door) { box(x + w * 0.16, y - 46, 24, 46, hole, 3); limb([[x + w * 0.16 - 2, y - 47], [x + w * 0.16 + 26, y - 47]], d, 4); } for (let k = 0; k < Math.floor(w / 34); k++) box(x + 14 + k * 30, y - h + 28, 10, 13, hole, 1);
    for (let k = 0; k < 7; k++) box(x + 6 + RN[n * 7 + k] * (w - 26), y - 8 - RN[n * 5 + k + 90] * (h - 30), 12, 2, 'rgba(80,54,34,.18)');
  };
  /** 远远看见的尼尼微整座城，墙脚在 (x, y)；t 0 夜 1 白天，smoke 炊烟 */
  const nineveh = (x, y, k, now, { t = 1, smoke = 0 } = {}) => put(x, y, k, () => {
    const C = ['#dcbf92', '#cfae80', '#e8d0a6'].map((c, i) => mix(['#4a4468', '#403a5e', '#565076'][i], c, t)), W = mix('#39345a', '#c39c6c', t), D = mix('#2c284a', '#9c7850', t), blue = mix('#2c3a66', '#3f7f9a', t);
    for (let n = 0; n < 5; n++) { box(-20 + n * 19, -78 - n * 25, 200 - n * 38, 26, C[n % 2 ? 1 : 0]); box(-20 + n * 19, -78 - n * 25, 200 - n * 38, 4, n === 4 ? blue : D); } poly([[66, -52], [76, -178], [84, -178], [94, -52]], D);
    box(-250, -112, 150, 90, C[2]); teeth(-250, -100, -112, C[2], 11); box(-250, -98, 150, 6, blue); for (let n = 0; n < 6; n++) box(-240 + n * 24, -84, 9, 50, D, 4);
    for (let n = 0; n < 58; n++) { const u = -760 + n * 27, h = 34 + RN[n] * 30, w = 24 + RN[n + 60] * 12; box(u, -h - 16, w, h + 16, C[n % 3]); box(u + w * 0.7, -h - 16, w * 0.3, h + 16, 'rgba(60,40,40,.16)'); box(u + 6, -h - 6, 5, 7, D); if (smoke && n % 5 === 1) for (let q = 0; q < 7; q++) { const e = (((now * 0.09 + q / 7 + RN[n]) % 1) + 1) % 1; oval(u + 12 + Math.sin(e * 5 + n) * 6 * e + e * 16, -h - 16 - e * 74, 3 + e * 8, 3 + e * 6, `rgba(244,238,226,${0.5 * smoke * (1 - e)})`); } }
    box(-1500, -38, 3000, 40, W); teeth(-1500, 1500, -38, W, 9); box(-1500, -30, 3000, 3, D); for (let n = -13; n < 14; n++) if (n) { box(n * 108 - 14, -58, 28, 60, W); box(n * 108 + 6, -58, 8, 60, D); teeth(n * 108 - 14, n * 108 + 14, -58, W, 8); }
    for (const e of [-1, 1]) { box(e * 36 - 18, -80, 36, 82, W); box(e * 36 + 8, -80, 10, 82, D); teeth(e * 36 - 18, e * 36 + 18, -80, W, 10); box(e * 36 - 18, -70, 36, 6, blue); } box(-19, -62, 38, 64, blue); g.beginPath(); g.moveTo(-13, 2); g.lineTo(-13, -34); g.arc(0, -34, 13, Math.PI, 0); g.lineTo(13, 2); g.closePath(); g.fillStyle = mix('#15132a', '#4a3328', t); g.fill();
  });
  /** 牛，头朝右；cover 披着麻布 */
  const cow = (x, y, k, now, { c = '#a8683f', d = '#85502f', cover = 1, face = 1 } = {}) => put(x, y, k, () => {
    for (const u of [-24, 15]) limb([[u, -26], [u, -2]], d, 8); for (const u of [-17, 23]) limb([[u, -26], [u, -2]], c, 8); oval(0, -40, 35, 18, c); limb([[-33, -46], [-40, -30], [-39, -14 + Math.sin(now * 1.4) * 3]], d, 3);
    if (cover) { poly([[-30, -56], [-8, -61], [20, -58], [25, -30], [10, -24], [-14, -26], [-31, -29]], '#8f7a58'); limb([[-31, -29], [-14, -26], [10, -24], [25, -30]], '#73613f', 3); for (let n = 0; n < 5; n++) limb([[-24 + n * 11, -54], [-24 + n * 11, -30]], '#7f6b49', 1.4); }
    const h = Math.sin(now * 0.9 + x) * 1.5; poly([[22, -54], [42, -60 + h], [46, -42 + h], [28, -28]], c); limb([[43, -54 + h], [56, -42 + h]], c, 14); oval(58, -40 + h, 6, 6, '#d9b090'); const horn = (d, o) => { const X = 43 + o, Y = -59 + h; g.beginPath(); g.moveTo(X - 3, Y); g.quadraticCurveTo(X + d * 13, Y - 5, X + d * 8, Y - 20); g.quadraticCurveTo(X + d * 6, Y - 9, X + 3, Y - 2); g.closePath(); g.fillStyle = '#e9d9b6'; g.fill(); }; horn(-1, -2); horn(1, 3); oval(35, -56 + h, 7, 3.4, d, 0.4);
  }, 0, face);
  const loaf = (x, y, k = 1) => { oval(x, y, 9 * k, 4.6 * k, '#c98a45'); oval(x - 1 * k, y - 1.2 * k, 7 * k, 3 * k, '#e6b066'); };
  /** 摊子：四根柱子一块布篷一张桌 */
  const stall = (x, y, c, goods) => { for (const u of [-44, 44]) limb([[x + u, y], [x + u, y - 128]], '#7a5236', 3.6); poly([[x - 54, y - 118], [x - 42, y - 142], [x + 42, y - 142], [x + 54, y - 118]], c); for (let n = 0; n < 4; n++) poly([[x - 42 + n * 24, y - 118], [x - 34 + n * 20, y - 142], [x - 26 + n * 20, y - 142], [x - 30 + n * 24, y - 118]], '#f1e2c0'); box(x - 46, y - 36, 92, 8, '#a8744a', 2); box(x - 42, y - 28, 84, 28, '#7d5236'); goods(y - 37); };
  /** 灰堆 */
  const ashes = (x, y, k = 1) => put(x, y, k, () => { poly([[-58, 4], [-40, -7], [-18, -13], [10, -14], [34, -8], [56, 4]], '#8b858c'); poly([[-46, 4], [-26, -4], [2, -8], [30, -3], [46, 4]], '#a7a1a6'); for (let n = 0; n < 10; n++) oval(-46 + n * 10, -1 - RN[n] * 6, 2.4, 1.4, n % 3 ? '#6d666f' : '#4a434c'); });

  const SETS = {
    /** 海边：左边远处有船，他坐在沙上；后来站起来往右走 */
    shore({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 15], hills: null });
      lens(v, 0.6, () => { sea(0, now, { base: 180 }); ship(40, 194 + Math.sin(now) * 2, 0.5, { sail: p.sail, rot: Math.sin(now * 0.8) * 0.03, now }); sea(1, now, { base: 180 }); });
      lens(v, 1, () => {
        sea(2, now, { base: 182 }); { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 224 - ramp(x, 240, 700) * 22 + Math.sin(x * 0.02) * 2]); q.push([1900, 1100]); poly(q, '#e2c593'); limb(q.slice(1, -1).map(([x, y]) => [x, y - 1 + Math.sin(now * 0.9 + x * 0.01) * 1.4]), 'rgba(250,250,240,.85)', 3); }
        for (let n = 0; n < 26; n++) oval(-300 + n * 41, 240 + RN[n] * 44, 3 + RN[n + 9] * 5, 1.6, n % 3 ? '#cfae7a' : '#f3e2bd'); rock(420, 226, 1.1); rock(20, 236, 0.8);
        if (p.beam) above(p.jx, 210, p.beam, now);
        const y = 236, up = p.up, st = gait('shore', p.jx); oval(p.jx + 6, y + 2, 30, 5, 'rgba(120,86,56,.3)');
        person('jonah', p.jx, y, { sit: 1 - up, seat: 10, lean: lerp(0.28, 0, up), nod: p.nod, face: st !== null || p.jx > 200 ? 1 : lerp(1, -1, ramp(up, 0.3, 0.6)) < 0 ? -1 : 1, step: st, breath: Math.sin(now * 1.5) * 0.6, h1: up > 0.5 ? null : [24, -22], h2: up > 0.5 ? null : [18, -20] });
        if (up < 0.3) { limb([[p.jx - 6, y - 48], [p.jx - 1, y - 38], [p.jx - 7, y - 28], [p.jx - 3, y - 19]], '#3f6b4a', 3); limb([[p.jx + 24, y - 17], [p.jx + 30, y - 9], [p.jx + 27, y - 1]], '#4f7d55', 2.6); for (let n = 0; n < 3; n++) { const u = (((now * 0.7 + n / 3) % 1) + 1) % 1; oval(p.jx + 12 + n * 7, y - 26 + u * 26, 1.3, 2, 'rgba(150,200,220,.9)'); } }
      });
    },
    /** 想起那场风暴 */
    storm({ s, now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: null }); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-300 + n * 120 + Math.sin(now * 0.4 + n) * 12, 6 + RN[n] * 34, 100, 27, n % 2 ? '#1c2531' : '#28323f'); });
      if (s > 2 && s < 2.25) { g.fillStyle = 'rgba(225,235,255,.35)'; g.fillRect(-1600, -900, 3600, 2200); }
      lens(v, 1, () => {
        sea(0, now, { storm: 1, base: 178 }); const y = S.seaY(200, 1, now, 1, 178), r = Math.sin(now * 1.1) * 0.2; ship(200, y, 0.95, { sail: 0, rot: r, now, deck: () => { person('sailor', -52, 0, { k: 0.62, h1: [26, -90], lean: 0.2 }); person('captain', 44, 0, { k: 0.62, face: -1, h1: [24, -84], h2: [20, -90] }); person('jonah', -14, 0, { k: 0.62, sit: 1, seat: 8, nod: 0.5 }); } });
        sea(1, now, { storm: 1, base: 184 }); sea(2.4, now, { storm: 1, base: 192 });
      }); rain(now, 0.4);
    },
    /** 整座城：白天有军队出城；夜里乌云压着，光落下来，云散了 */
    view({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null }); fade(p.day, () => sky('dawn', v, now, { sun: [70, 96, 16], hills: ['#a98a92', '#96787a'], y: 190 }));
      lens(v, 0.75, () => nineveh(200, 226, 1.05, now, { t: p.day }));
      if (p.beam) lens(v, 0.75, () => above(200, 200, p.beam, now));
      lens(v, 1, () => {
        flat(226, mix('#262445', '#b58f5e', p.day)); poly([[186, 226], [214, 226], [330, 700], [40, 700]], mix('#35325a', '#d6b684', p.day)); for (let n = 0; n < 22; n++) oval(-260 + n * 44, 240 + RN[n] * 50, 12, 2.4, mix('#1f1d3c', '#a27d50', p.day));
        if (p.march > 0.01) for (let n = 0; n < 8; n++) { const u = (((now * 0.035 + n / 8) % 1) + 1) % 1, y = lerp(229, 330, u), k = lerp(0.24, 1.1, u); fade(p.march, () => { for (const e of [-1, 1]) { const x = 200 - u * 6 + e * lerp(8, 62, u); limb([[x + 17 * k, y], [x + 17 * k, y - 126 * k]], '#6b4a30', 3 * k); poly([[x + 17 * k, y - 142 * k], [x + 22 * k, y - 126 * k], [x + 12 * k, y - 126 * k]], '#e8d8b0'); person('soldier', x, y, { k, step: now * 5 + n, h1: [16, -58] }); } }); }
      });
      if (p.cloud > 0.01) fade(p.cloud, () => lens(v, 0.4, () => { for (let n = 0; n < 16; n++) { const x = -330 + n * 74, open = Math.abs(x - 200) < 70 ? 30 : 0; oval(x + Math.sin(now * 0.3 + n) * 9 + (x < 200 ? -1 : 1) * (1 - p.cloud) * 220, -4 - open + RN[n] * 32, 74, 25, n % 2 ? '#3a2434' : '#4a2c38'); } }));
    },
    /** 一直走的长路；后来城墙从地平线上升起来 */
    road({ now, p }) {
      const v = cam(p, now), m = now * 42; sky('day', v, now, { hills: null }); fade(p.dusk, () => sky('dusk', v, now, { sun: [30, 150, 17], hills: null }));
      lens(v, 0.4, () => { ridge(196, 22, '#a98f86', 0.011, 1); nineveh(300, 206 + (1 - p.rise) * 130, 0.72, now, {}); ridge(218, 10, '#a48460', 0.016, 2 + now * 0.05); });
      lens(v, 1, () => {
        flat(228, '#c79f6a'); box(-1600, 236, 3600, 34, '#dcbb86'); for (let n = 0; n < 34; n++) { const x = ((((n * 53 - m) % 1700) + 1700) % 1700) - 650, y = 232 + (n % 4) * 18; if (n % 6 === 0) S.bush(x, 232, 0.6, '#8a8a55'); else oval(x, y + 8, 5 + RN[n] * 6, 2.2, n % 2 ? '#a98253' : '#eed6a8'); }
        oval(204, 256, 26, 4.4, 'rgba(90,58,40,.35)'); person('jonah', 200, 255, { step: now * 5, lean: 0.12, nod: 0.2, h1: [22, -52] }); limb([[222, 255 - 80], [226 + Math.sin(now * 2.5) * 7, 256]], '#8a5a34', 3); S.dust(262, now, 0.12);
      });
    },
    /** 尼尼微的大街：左边陶罐摊，右边街口有卖饼的 */
    street({ now, p, B }) {
      const v = cam(p, now), q = 1 - p.hush; sky('day', v, now, { hills: null }); fade(p.dusk, () => sky('dusk', v, now, { sun: [330, 120, 16], hills: null }));
      lens(v, 0.5, () => { for (let n = 0; n < 5; n++) box(270 + n * 22, 110 - n * 27, 240 - n * 44, 28 + (n ? 0 : 130), n % 2 ? '#c7a27c' : '#d5b48c'); for (let n = 0; n < 16; n++) box(-320 + n * 72, 130 - RN[n] * 34, 66, 140, ['#c9a680', '#bd9872', '#d2b18a'][n % 3]); });
      lens(v, 1, () => {
        flat(228, '#b98f60'); for (let n = -10; n < 26; n++) block(n * 92 - 40, 230, 82, 104 + RN[n + 30] * 54, n + 30); for (let n = 0; n < 40; n++) box(-700 + n * 52, 238 + (n % 4) * 14, 30, 3, 'rgba(110,74,44,.28)', 1);
        { const cl0 = ['#c2574a', '#3f7f9a', '#e0ac4a']; for (let n = 0; n < 3; n++) { const x = 236 + n * 330; limb([[x, 134], [x + 90, 128]], '#7a5236', 1.6); for (let k = 0; k < 4; k++) { const w = Math.sin(now * 1.4 + k + n) * 2.4; poly([[x + 6 + k * 21, 134 - k], [x + 23 + k * 21, 133 - k], [x + 22 + k * 21 + w, 160 - k], [x + 7 + k * 21 + w, 162 - k]], cl0[(k + n) % 3]); } } }
        person('man2', 170, 230, { h1: [26, -70 + Math.sin(now * 3) * 5 * q], h2: [16, -60], face: -1 }); stall(176, 232, '#3f7f9a', (y) => { for (let n = 0; n < 5; n++) jar(142 + n * 17, y + 2, 0.62 + (n % 2) * 0.16, ['#c2713f', '#a85a34', '#d28a52'][n % 3]); });
        // 卖饼的：手里拿着一块饼，后来放在桌上
        const fire = p.fire * (0.35 + 0.65 * (1 - p.hush)), hy = lerp(-64, -42, p.put); person('baker', 664, 230, { face: -1, h1: [26, hy], h2: [18, lerp(-50, -42, p.put)], nod: lerp(0, 0.3, p.put) }); stall(660, 232, '#c2574a', (y) => { for (let n = 0; n < 6; n++) loaf(646 + (n % 4) * 15 + (n > 3 ? 8 : 0), y - (n > 3 ? 7 : 0)); loaf(638, lerp(230 + hy - 3, y - 1, p.put)); });
        poly([[722, 232], [728, 190], [748, 180], [768, 190], [774, 232]], '#a86844'); oval(748, 216, 15, 14, '#3a201c'); if (p.jon > 0.5 || B.at.startsWith('又生')) blaze(748, 229, 24, 26 * fire + 1, now);
        // 街上的人：走来走去，听见了就停住，后来跪下
        const crowd = [['woman', 60, 0, 1], ['man', 262, 3, -1], ['elder', 318, 0, 1], ['woman', 440, 2, -1], ['man', 484, -2, 1], ['soldier', 900, 0, -1], ['woman2', 806, 2, -1], ['man', 846, -1, -1], ['child', 584, 8, -1], ['elder', 460, 8, 1]];
        crowd.forEach(([w, x, dy, d], n) => { const k = w === 'child' ? 0.62 : 0.94, sw = q * Math.sin(now * 0.5 + n * 1.7) * 30, dir = Math.cos(now * 0.5 + n * 1.7) > 0 ? 1 : -1, face = p.hush > 0.4 ? (x < 540 ? 1 : -1) : dir, kn = p.kneel * (n % 4 === 3 ? 0.98 : 1); person(w, x + sw, 238 + dy, { k, face, step: p.hush < 0.4 ? now * 5 + n : null, sit: kn, seat: 9, lean: kn * 0.55, nod: kn * 0.35, h1: kn > 0.5 ? [24, -24] : null, h2: kn > 0.5 ? [21, -22] : null }); });
        for (const n of [0, 1]) { const x = (((now * 46 * q + n * 26 + 10) % 420) + 420) % 420 - 60; if (p.jx < 300) person('child', x, 250, { k: 0.6, step: now * 9 + n * 2, lean: 0.16, h1: [20, -58] }); }
        if (p.jon > 0.02) { const sh = p.shout, r = ramp(sh, 0.3, 0.8); person('jonah', p.jx, 246, { k: 1.06, step: gait('street', p.jx), lean: -0.06 * r, nod: -0.22 * r, h1: r > 0.05 ? [lerp(8, 20, r), lerp(-42, -92, r)] : null, h2: r > 0.05 ? [lerp(-4, 17, r), lerp(-42, -88, r)] : null, breath: Math.sin(now * (sh > 0.5 ? 4 : 1.5)) * 0.9 }); }
      });
      if (p.dusk) { g.fillStyle = `rgba(120,50,50,${0.13 * p.dusk})`; g.fillRect(-1600, -900, 3600, 2200); }
    },
    /** 一户人家：锅从火上端下来；换上麻布 */
    home({ now, p }) {
      const v = cam(p, now), o = ramp(p.off, 0.1, 0.9), sk = p.sack; wash(['#4a2f2c', '#6b4438', '#8a5a44']);
      lens(v, 1, () => {
        box(-1500, -400, 3400, 632, '#8f6246'); for (let n = 0; n < 40; n++) box(-480 + (n % 10) * 130 + (Math.floor(n / 10) % 2) * 60, 40 + Math.floor(n / 10) * 46, 70, 3, 'rgba(60,34,26,.25)', 1); box(318, 74, 46, 56, '#2f2747', 3); for (let n = 0; n < 5; n++) oval(324 + RN[n] * 34, 80 + RN[n + 5] * 40, 1.2, 1.2, '#f0ecff'); box(312, 68, 58, 7, '#6a4632', 2); box(20, 116, 84, 6, '#5d3c2c', 2); jar(38, 116, 0.8); jar(62, 116, 0.65, '#a85a34'); jar(86, 116, 0.75, '#d28a52');
        flat(230, '#6b4736'); glow(170, 200, 170, 0.55 * (1 - 0.5 * o), '255,170,90'); for (let n = 0; n < 3; n++) oval(152 + n * 18, 230, 11, 6, '#7d6a60'); blaze(170, 228, 34, lerp(34, 11, o), now);
        const px = lerp(170, 244, o), py = lerp(196, 226, ramp(o, 0.35, 1)) - Math.sin(Math.PI * o) * 14; for (const u of [-24, 24]) limb([[170 + u, 230], [170, 150]], '#4a3028', 3);
        const two = (a, b, x, y, q) => { fade(1 - sk, () => person(a, x, y, q)); fade(sk, () => person(b, x, y, q)); };
        two('man', 's_man', 110, 236, { nod: 0.2, h1: sk > 0.5 ? [16, -58] : [20, -44], breath: Math.sin(now * 1.4) * 0.6 });
        two('child', 's_child', 330, 238, { k: 0.64, face: -1, nod: 0.1, h1: [14, -52] });
        two('woman', 's_woman', 268, 236, { face: -1, lean: 0.3 * Math.sin(Math.PI * cl(o * 0.6 + 0.3)) * (1 - sk), nod: 0.2, h1: sk > 0.5 ? [14, -56] : [cl(268 - px + 4, 24, 42), cl(py - 236 - 12, -62, -28)], h2: sk > 0.5 ? [10, -50] : [cl(268 - px - 8, 18, 38), cl(py - 236 - 12, -62, -28)] });
        put(px, py, 1, () => { oval(0, -12, 21, 16, '#4a3a3e'); box(-15, -30, 30, 7, '#5f4b4e', 3); for (let n = 0; n < 4; n++) { const u = (((now * 0.3 + n / 4) % 1) + 1) % 1; oval(Math.sin(u * 6 + n) * 6, -32 - u * 34, 3 + u * 6, 3 + u * 5, `rgba(240,230,220,${0.35 * (1 - u) * (1 - sk)})`); } });
        // 换下来的好衣服放在地上
        fade(sk, () => { poly([[24, 240], [32, 230], [54, 227], [74, 232], [80, 241]], '#c9b48a'); poly([[34, 234], [48, 224], [68, 228], [72, 235]], '#a86a7a'); });
      });
    },
    /** 排成一行的人，从最高大的到最小的，一个一个变成麻布 */
    row({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.5, () => { for (let n = 0; n < 18; n++) box(-420 + n * 78, 120 - RN[n + 3] * 40, 72, 160, ['#8f6a66', '#82605e', '#9c7670'][n % 3]); });
      lens(v, 1, () => { box(-1500, 96, 3400, 140, '#b48860'); teeth(-1500, 1900, 96, '#b48860', 14); box(-1500, 112, 3400, 7, '#3f7f9a'); flat(232, '#a07850');
        [['soldier', 40, 1.14, '#c9a26a'], ['man2', 116, 1.03], ['elder', 188, 0.97], ['woman2', 258, 0.93], ['woman', 326, 0.9], ['man', 392, 0.9], ['child', 446, 0.62], ['child', 486, 0.44]].forEach(([w, x, k], n) => { const t = ramp(s, 0.5 + n * 0.45, 1.3 + n * 0.45), q = { k, nod: 0.12 + 0.2 * t, breath: Math.sin(now * 1.3 + n) * 0.6, h1: t > 0.5 ? [15, -56] : null, h2: t > 0.5 ? [11, -52] : null }; oval(x, 240, 24 * k, 4, 'rgba(70,40,30,.3)'); fade(1 - t, () => person(w, x, 240, q)); fade(t, () => person('s_' + w, x, 240, q)); }); });
    },
    /** 王宫：送信的人跑进来；王站起来，脱下王袍，走下台阶，坐进灰里 */
    palace({ s, now, p }) {
      const v = cam(p, now); wash(['#231a38', '#4a2f4e', '#7a4a50']);
      lens(v, 0.6, () => { box(-1500, -500, 3400, 760, '#5a3a4c'); for (let n = -6; n < 14; n++) { box(n * 92, -300, 26, 560, '#6f4858'); box(n * 92 - 5, 26, 36, 12, '#3f7f9a', 2); box(n * 92 - 5, 206, 36, 16, '#3f7f9a', 2); } box(-1500, -6, 3400, 16, '#3f7f9a'); for (let n = -14; n < 28; n++) { oval(n * 46 + 14, 2, 5.4, 5.4, '#f0dcae'); oval(n * 46 + 14, 2, 2, 2, '#c2574a'); } });
      lens(v, 1, () => {
        flat(230, '#6a4650'); for (let n = -8; n < 18; n++) box(n * 70, 236, 60, 6, '#7a5460', 1); poly([[-1500, 262], [240, 262], [240, 248], [-1500, 248]], '#a8443f');
        for (let n = 0; n < 4; n++) box(232 + n * 20, 218 - n * 13, 900, 14, ['#b08a6c', '#c29c7a', '#b08a6c', '#c9a684'][n]); box(292, 92, 78, 88, '#8a4a3a', 6); teeth(292, 372, 92, '#e0b058', 10); box(300, 102, 62, 60, '#a8443f', 4); box(300, 158, 62, 10, '#e0b058', 2); box(296, 164, 70, 16, '#8a4a3a', 2);
        for (const x of [262, 404]) { limb([[x, 179], [x, 134]], '#c9a04a', 4); poly([[x - 12, 130], [x + 12, 130], [x + 6, 140], [x - 6, 140]], '#e0b058'); blaze(x, 130, 17, 24, now + x); }
        // 台阶下的灰
        ashes(126, 238, 1.05);
        person('elder', 436, 181, { k: 0.95, face: -1, nod: 0.1 + 0.3 * p.robe }); person('soldier', 474, 181, { k: 0.98, face: -1 }); limb([[458, 181], [458, 74]], '#8a5a34', 3);
        const run = p.run, rx = lerp(-150, 176, run); fade(1 - ramp(p.down, 0.02, 0.2), () => person('servant', rx, 240, { step: gait('msg', rx), lean: 0.14 + 0.2 * ramp(run, 0.9, 1), h1: run > 0.95 ? [28, -70 + Math.sin(now * 3) * 4] : [22, -60] }));
        // 王：d 走到哪
        const d = p.down, wk = ramp(d, 0.18, 0.72), sit = ramp(d, 0.78, 1), x = lerp(326, 118, wk), y = d > 0 ? 180 + (x > 292 ? 0 : x > 272 ? 12 : x > 252 ? 25 : x > 232 ? 38 : 53) : 180, up = p.up, seat = lerp(18, 6, sit), sitting = Math.max(1 - up, sit), rb = ramp(d, 0.02, 0.16), q = { k: 1.05, face: -1, sit: sitting, seat, step: gait('king', x), nod: 0.42 * sit, lean: 0.24 * sit, h1: sit > 0.5 ? [22, -22] : up < 0.5 ? [22, -30] : p.tell ? null : [18, -50], h2: sit > 0.5 ? [16, -20] : null, breath: Math.sin(now * 1.3) * 0.6 };
        if (sit > 0.5 && p.tell > 0.05) q.h1 = [lerp(22, 34, p.tell), lerp(-22, -48, p.tell)]; if (sit > 0.5) q.nod = lerp(lerp(0.42, 0.05, p.tell), -0.38, p.look); if (p.look > 0.02) { q.h1 = [lerp(22, 30, p.look), lerp(-22, -44, p.look)]; q.lean = lerp(0.24, 0.06, p.look); }
        fade(1 - rb, () => person('ninevehking', x, y, q)); fade(rb, () => { poly([[290, 182], [298, 172], [322, 167], [346, 170], [358, 180], [352, 184]], '#7a3f6a'); limb([[292, 182], [322, 176], [356, 182]], '#f4cf7d', 2.4); poly([[322, 163], [322, 153], [328, 158], [333, 150], [338, 158], [344, 153], [344, 163]], '#f4cf7d'); person('s_king', x, y - 3 * sit, q); });
        if (sit > 0.2) fade(sit, () => { poly([[76, 242], [92, 233], [120, 231], [148, 234], [168, 242]], '#99939a'); for (let n = 0; n < 9; n++) { const u = (((now * 0.12 + n / 9) % 1) + 1) % 1; oval(84 + RN[n] * 80 + Math.sin(now + n) * 5, 232 - u * 46, 1.5, 1.5, `rgba(214,206,212,${0.6 * (1 - u)})`); } });
        if (p.tell > 0.02) { const t = p.tell, far = (1 - t) * 190, st = t < 0.98 ? now * 6 : null; person('servant', 34 - far, 240, { step: st, lean: 0.3 * t, nod: 0.2, h1: [20, -46] }); person('man2', -14 - far, 242, { step: st, lean: 0.22 * t, nod: 0.2 }); person('servant', 208 + far, 242, { face: -1, step: st, lean: 0.25 * t, nod: 0.2, h1: [20, -46] }); }
      });
    },
    /** 牲口棚：牛和羊都披着麻布，水槽是空的 */
    barn({ now, p }) {
      const v = cam(p, now); wash(['#5a4a4a', '#8a6a58']);
      lens(v, 1, () => {
        box(-1500, -400, 3400, 632, '#7d5a44'); for (let n = -8; n < 14; n++) { box(n * 118, -120, 12, 352, '#5d3f30'); } box(-1500, 58, 3400, 10, '#5d3f30'); for (let n = 0; n < 5; n++) poly([[60 + n * 74, 68], [100 + n * 74, 68], [30 + n * 74, 300], [-40 + n * 74, 300]], 'rgba(255,220,150,.07)'); flat(230, '#a8834f'); for (let n = 0; n < 60; n++) { const x = -420 + n * 21; limb([[x, 240 + (n % 5) * 8], [x + 13, 236 + (n % 5) * 8]], '#cfa862', 1.8); }
        cow(56, 234, 1.15, now, { c: '#7d5a48', d: '#614334' }); cow(168, 240, 1.3, now + 2); person('s_woman', lerp(352, 316, p.hold), 245, { face: -1, sit: p.hold, seat: 22, lean: 0.2, nod: 0.25, h1: [lerp(18, 38, p.hold), lerp(-46, -33, p.hold)] });
        const hy = -44 + Math.sin(now * 2) * 1.5 * (1 - p.hold); person('s_child', 290, 246, { k: 0.66, face: -1, h1: [26, hy] }); { const x = 290 - 26 * 0.66, y = 246 + hy * 0.66; for (let n = 0; n < 7; n++) limb([[x + 3, y + 2], [x - 12 - n % 3 * 2, y - 12 + n * 4]], n % 2 ? '#d9b858' : '#8fa04a', 1.8); fade(ramp(p.hold, 0.7, 1), () => { limb([[310, 194], [298, 210]], '#8f7a58', 8); limb([[298, 210], [280, 214]], '#ad7449', 6); oval(277, 215, 4, 4, '#ad7449'); }); }
        for (const [x, y, k] of [[20, 268, 1.2], [84, 276, 1.3], [400, 264, 1.2], [454, 272, 1.25], [150, 282, 1.3]]) { sheep(x, y, k, now + x, '#efe6d3', x > 300 ? -1 : 1); put(x, y, k, () => { poly([[-15, -24], [0, -28], [12, -23], [13, -11], [-1, -8], [-16, -11]], '#8f7a58'); limb([[-16, -11], [-1, -8], [13, -11]], '#73613f', 2); }, 0, x > 300 ? -1 : 1); }
      });
    },
    /** 巷子：举着的棍子停住，掉下来 */
    alley({ s, now, p }) {
      const v = cam(p, now), t = ramp(p.stop, 0.2, 1), dr = p.drop, fall = ramp(dr, 0.15, 0.5) ** 2; sky('dusk', v, now, { hills: null });
      lens(v, 0.6, () => { for (let n = -3; n < 8; n++) block(n * 110 - 40, 224, 100, 150 + RN[n + 12] * 40, n + 9, { t: 0.55, door: 0 }); flat(222, '#7d5c46'); });
      lens(v, 1, () => {
        block(-160, 230, 190, 230, 4, { t: 0.8 }); block(372, 230, 220, 210, 2, { t: 0.8 }); block(-420, 230, 250, 200, 3, { t: 0.7 }); block(600, 230, 260, 230, 5, { t: 0.7 }); flat(228, '#8f6a4a'); for (let n = 0; n < 20; n++) box(-200 + n * 42, 238 + (n % 4) * 13, 24, 3, 'rgba(70,42,30,.3)', 1);
        // 抱着口袋往后缩的人
        person('man', 262, 240, { face: -1, lean: lerp(-0.28, -0.05, dr), nod: 0.25 * (1 - dr), h1: [20, -46], h2: [16, -40] }); put(243, 200, 1, () => { oval(0, 0, 12, 15, '#b89664'); limb([[-5, -14], [5, -14]], '#6b4a30', 3); poly([[-6, -14], [-9, -22], [8, -22], [6, -14]], '#b89664'); });
        const swing = (1 - t) * Math.sin(now * 3) * 5, hx = lerp(lerp(22, 25, t), 24, dr), hy = lerp(-104 + swing, -46, ramp(dr, 0.25, 0.8)); person('brute', 158, 242, { k: 1.18, lean: lerp(0.16, 0.04, t), nod: lerp(0, 0.38, dr), h1: [hx, hy], h2: [18, -48] });
        const kx = 158 + 24 * 1.18, ky = 242 - 104 * 1.18; put(lerp(kx, 208, fall), lerp(ky, 240, fall), 1, () => { limb([[0, 5], [0, -28]], '#7a4e2e', 6); limb([[0, -26], [0, -48]], '#8f5e38', 11); }, lerp(-0.35, 1.62, fall));
        if (dr > 0.4) for (let n = 0; n < 5; n++) oval(196 + n * 13, 246, 10, 3, `rgba(220,190,150,${0.4 * (1 - ramp(s, 2, 4))})`);
      });
    },
    /** 夜里的屋顶：没有一点火光，屋顶上都是举着手的人 */
    roofs({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null, sun: [318, 24, 12] });
      lens(v, 0.6, () => { for (let n = 0; n < 34; n++) box(-700 + n * 54, 150 - RN[n] * 40, 50, 400, ['#2c2a4c', '#343156', '#272546'][n % 3]); });
      lens(v, 1, () => {
        const roof = (x, y, w, c, d) => { box(x, y, w, 700, c); box(x + w * 0.76, y, w * 0.24, 700, d); teeth(x, x + 1, y, c); box(x - 4, y - 5, w + 8, 7, d, 1); box(x + 16, y + 30, 11, 14, '#171630', 1); box(x + w - 44, y + 34, 11, 14, '#171630', 1); };
        const pray = (w, x, y, k, f, n) => person(w, x, y, { k, face: f, nod: -0.3, h1: [20 + Math.sin(now + n) * 2, -112], h2: [6 + Math.sin(now * 1.1 + n) * 2, -114], breath: Math.sin(now * 1.6 + n) });
        for (const [x, y, w] of [[-420, 190, 130], [-270, 210, 120], [560, 200, 130], [710, 186, 140]]) roof(x, y, w, '#403c66', '#353157'); pray('s_man', -380, 186, 0.8, 1, 1); pray('s_woman2', -334, 186, 0.78, 1, 2); pray('s_elder', -216, 206, 0.8, 1, 3); pray('s_man2', 600, 196, 0.8, -1, 4); pray('s_woman', 648, 196, 0.78, -1, 5); pray('s_man', 770, 182, 0.8, -1, 6);
        roof(-130, 176, 128, '#46416e', '#39355e'); roof(400, 180, 136, '#46416e', '#39355e'); pray('s_woman', -90, 172, 0.84, 1, 7); pray('s_child', -52, 172, 0.55, 1, 8); pray('s_elder', 446, 176, 0.84, -1, 9); pray('s_man2', 496, 176, 0.84, -1, 10);
        roof(98, 152, 204, '#544d80', '#433d6b'); box(98, 164, 204, 7, '#3a5a86'); glow(200, 80, 90, 0.35, '190,205,255');
        person('s_man', 200, 148, { k: 1.02, nod: -0.24, h1: [28, -72 + Math.sin(now) * 2], h2: [22, -66 + Math.sin(now) * 2], breath: Math.sin(now * 1.3) * 0.7 }); person('s_elder', 132, 148, { k: 0.92, nod: 0.35, h1: [14, -56], h2: [11, -52] }); person('s_soldier', 262, 148, { k: 0.95, face: -1, nod: 0.35, h1: [14, -56], h2: [11, -52] });
        roof(-30, 236, 150, '#4d477a', '#3e3965'); roof(270, 242, 160, '#4d477a', '#3e3965'); pray('s_man', 20, 232, 0.8, 1, 11); pray('s_woman2', 72, 232, 0.76, 1, 12); pray('s_woman', 330, 238, 0.78, -1, 13); pray('s_child', 366, 238, 0.52, -1, 14);
      });
    },
    /** 早晨的城门：孩子跑出来；约拿一个人站在墙边 */
    gate({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [40, 90, 16], hills: ['#b0939a', '#a08284'] });
      lens(v, 1, () => {
        const W = '#d6b080', D = '#b68c5c'; box(-1500, 74, 3400, 156, W); teeth(-1500, 1900, 74, W, 18); box(-1500, 96, 3400, 8, '#3f7f9a'); for (let n = 0; n < 70; n++) box(-560 + RN[n] * 1520, 114 + Math.floor(RN[n + 80] * 9) * 12, 20, 2.4, 'rgba(110,72,44,.25)'); for (const x of [-340, 520, 760]) { box(x, 34, 90, 196, W); box(x + 66, 34, 24, 196, D); teeth(x, x + 90, 34, W, 16); }
        for (const x of [74, 254]) { box(x, 14, 72, 216, '#dfbc8e'); box(x + 52, 14, 20, 216, D); teeth(x, x + 72, 14, '#dfbc8e', 15); box(x, 40, 72, 9, '#3f7f9a'); for (let n = 0; n < 4; n++) oval(x + 10 + n * 17, 60, 4.4, 4.4, '#f3e2b8'); } box(146, 46, 108, 184, '#3f7f9a'); for (let n = 0; n < 7; n++) oval(156 + n * 15, 58, 3.6, 3.6, '#f0c46a'); g.beginPath(); g.moveTo(160, 230); g.lineTo(160, 124); g.arc(200, 124, 40, Math.PI, 0); g.lineTo(240, 230); g.closePath(); g.fillStyle = '#e9c993'; g.fill(); poly([[160, 196], [178, 184], [204, 192], [226, 180], [240, 188], [240, 232], [160, 232]], '#b98f86'); poly([[160, 208], [240, 204], [240, 232], [160, 232]], '#cfa670'); poly([[196, 206], [203, 206], [240, 232], [160, 232]], '#efd3a0');
        flat(228, '#cfa670'); poly([[160, 228], [240, 228], [400, 700], [0, 700]], '#e3c08a'); fade(0.4, () => poly([[74, 230], [146, 230], [240, 262], [130, 262]], '#8f6844')); 
        person('woman2', 128, 238, { k: 0.92, h1: [16, -92], h2: [-6, -44] }); jar(141, 150, 0.7); person('man', 66, 242, { h1: [30, -62] }); person('elder', 22, 242, { nod: -0.1, h1: [26, -58], face: 1 }); donkey(-40, 244, 1, now, { load: 1 });
        for (let n = 0; n < 6; n++) { const u = (((now * 0.085 + n / 6) % 1) + 1) % 1, y = lerp(231, 420, u), x = 200 + (n % 2 ? -1 : 1) * u * (90 + (n % 3) * 60), k = lerp(0.4, 1.25, u); fade(cl(u * 40), () => person('child', x, y, { k, face: n % 2 ? -1 : 1, step: now * 9 + n, lean: 0.14, h1: [22, -72], h2: [-14, -60] })); }
        oval(362, 242, 26, 4.4, 'rgba(90,58,40,.35)'); const f = p.fist, sh = f * Math.sin(now * 22) * 0.5; person('jonah', 360, 241, { k: 1.04, face: 1, nod: lerp(0.15, 0.38, f), lean: 0.06, h1: [lerp(8, 15, f) + sh, lerp(-41, -48, f)], h2: [lerp(-4, 9, f) + sh, lerp(-41, -46, f)], breath: Math.sin(now * 2.6) * 1.1 });
      });
    },
  };
  return { ...SETS, street2: SETS.street, palaceB: SETS.palace }; // 同一条街，第二次来时是另一天
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
