// 《约拿书》第 4 章，「讲成故事」的写法：城没有毁，约拿气得不想活；棚子、一夜长出来的蓖麻、一条虫、热风；上帝最后问他一句，书就停在那个问题上。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光。城和城门的画法与第 3 章一样。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  gate: { cx: 200, cy: 140, z: 0.8, jx: 400 },
  roof: { cx: 200, cy: 140, z: 0.9, up: 1, jx: 200, plead: 0, nod: 0, beam: 0 },
  port: { cx: 220, cy: 150, z: 1.15, jx: 400 },
  ...(() => { const H = { cx: 200, cy: 150, z: 0.8, jx: 290, up: 0, booth: 1, plant: 0, wilt: 0, night: 0, hot: 0, wind: 0, beam: 0, nod: 0.1, lean: 0.12, glad: 0, leaf: 0, crumb: 0, cry: 0, sl: 0 }; return { climb: { ...H, booth: 0, up: 1, jx: 190 }, hill: H, green: { ...H, plant: 1 }, bare: { ...H, plant: 1, wilt: 1, crumb: 1 } }; })(), // 同一块高地：刚走上来、搭好了棚、蓖麻长着、蓖麻枯了
  view: { cx: 200, cy: 130, z: 0.9, flock: 0, beam: 0 },
  stem: { cx: 200, cy: 130, z: 1, bite: 0, worm: 0 },
  kid: { cx: 200, cy: 150, z: 1.05 },
  trough: { cx: 200, cy: 160, z: 1 },
};
export const BEATS = chain(START, [
  ['城没有毁', 'gate', 6, { cx: 290, cy: 150, z: 1.1, jx: 350 }],
  ['越走越快', 'gate', 6, { cx: 212, cy: 172, z: 1.75, jx: 206 }],
  ['他爬上一处没有人的屋顶', 'roof', 6, { cx: 200, cy: 120, z: 1.05, nod: -0.3 }],
  ['我还在自己的土地上的时候', 'roof', 6, { cx: 204, cy: 104, z: 2.1, plead: 1, nod: -0.35 }],
  ['所以我才赶紧逃往他施', 'port', 8, { cx: 200, cy: 146, z: 1.15, jx: 256 }],
  ['不轻易发怒', 'roof', 6, { cx: 208, cy: 90, z: 2.9, plead: 0.7, nod: -0.2 }],
  ['都像在告状', 'roof', 7, { cx: 215, cy: 128, z: 0.75, plead: 0.4, nod: 0 }],
  ['那可是亚述人', 'roof', 7, { cx: 206, cy: 118, z: 1.5, plead: 0.2, nod: 0.1 }],
  ['约拿咽不下这口气', 'roof', 7, { cx: 206, cy: 100, z: 2.6, plead: 0, nod: 0.3 }],
  ['求你取走我的性命吧', 'roof', 7, { cx: 200, cy: 138, z: 2, up: 0, plead: 0, nod: 0.55 }],
  ['你这样发怒，对吗', 'roof', 7, { cx: 200, cy: 100, z: 1.05, beam: 1, nod: 0.15 }],
  ['约拿没有回答', 'roof', 6, { cx: 250, cy: 130, z: 1.4, up: 1, beam: 0.25, jx: 330, nod: 0.3 }],
  ['往东走上一块高地', 'climb', 7, { cx: 180, cy: 140, z: 0.85, booth: 0, up: 1, jx: 290, nod: 0 }],
  ['他捡来树枝', 'climb', 7, { cx: 280, cy: 162, z: 1.5, booth: 1, up: 0, jx: 290, nod: 0.05 }],
  ['他要看看城里会怎么样', 'climb', 6, { cx: 262, cy: 180, z: 2.4, nod: -0.05, lean: 0.24 }],
  ['有人赶着羊回家', 'view', 7, { cx: 200, cy: 150, z: 1.25, flock: 1 }],
  ['太阳很毒', 'hill', 6, { cx: 285, cy: 158, z: 1.7, hot: 0.7, nod: 0.45, lean: 0.35 }],
  ['耶和华上帝安排了一棵蓖麻', 'hill', 7, { cx: 326, cy: 186, z: 2, hot: 0, night: 1, plant: 0.2, beam: 0.8, sl: 1, nod: 0.1, lean: 0.1 }],
  ['它长过他的肩膀', 'hill', 8, { cx: 290, cy: 132, z: 1.15, plant: 1, beam: 0.5 }],
  ['头上一片绿', 'hill', 7, { cx: 292, cy: 150, z: 1.45, night: 0, sl: 0, beam: 0, nod: -0.4, lean: -0.05, glad: 0.6 }],
  ['写到他高兴', 'hill', 6, { cx: 240, cy: 140, z: 0.9, glad: 1, nod: -0.15, lean: -0.2 }],
  ['上帝安排了一条虫', 'stem', 6, { cx: 200, cy: 140, z: 1.15, worm: 1 }],
  ['一口，又一口', 'stem', 7, { cx: 208, cy: 130, z: 2, bite: 1 }],
  ['叶子垂下来，黄了', 'green', 8, { cx: 300, cy: 138, z: 1.4, plant: 1, wilt: 1, nod: 0.5, lean: 0.4 }],
  ['又闷又热', 'green', 7, { cx: 250, cy: 138, z: 0.8, wind: 1, hot: 0.8, nod: 0.2, lean: 0.35 }],
  ['太阳直晒在约拿头上', 'green', 6, { cx: 278, cy: 172, z: 2.3, wind: 0.6, hot: 1, nod: 0.6, lean: 0.62 }],
  ['他又说了一遍', 'green', 6, { cx: 270, cy: 184, z: 3, wind: 0.5, nod: 0.75, lean: 0.75 }],
  ['上帝也又问了一遍', 'green', 7, { cx: 290, cy: 118, z: 1.1, beam: 1, wind: 0, hot: 0.4, nod: 0.1, lean: 0.25 }],
  ['这一次他回答了', 'green', 6, { cx: 280, cy: 160, z: 1.75, up: 1, cry: 1, beam: 0.6, nod: -0.25, lean: 0.05 }],
  ['约拿手里捏着一片枯叶', 'green', 6, { cx: 268, cy: 178, z: 2.5, up: 0, cry: 0, hot: 0, leaf: 1, nod: 0.45, lean: 0.2, beam: 0.5 }],
  ['一夜之间长出来', 'green', 7, { cx: 312, cy: 124, z: 1.35, nod: -0.25, lean: 0.05 }],
  ['叶子在他手里碎了', 'green', 6, { cx: 256, cy: 190, z: 3.2, nod: 0.45, crumb: 1, lean: 0.2 }],
  ['我对尼尼微这座大城', 'view', 7, { cx: 200, cy: 112, z: 0.8, beam: 1 }],
  ['约拿抬起头', 'bare', 7, { cx: 236, cy: 150, z: 1.15, nod: -0.1, lean: 0.15, leaf: 0, crumb: 1, beam: 0, hot: 0 }],
  ['十二万多', 'view', 7, { cx: 220, cy: 164, z: 2, beam: 0.3 }],
  ['一个很小的孩子站在门口', 'kid', 8, { cx: 200, cy: 196, z: 2.5 }],
  ['还有许多牲畜', 'trough', 6, { cx: 215, cy: 160, z: 0.95 }],
  ['正低着头，大口大口地喝水', 'trough', 6, { cx: 236, cy: 192, z: 2 }],
  ['高地上，约拿坐在枯掉的蓖麻旁边', 'bare', 7, { cx: 276, cy: 164, z: 1.6, nod: 0.1, lean: 0.2, crumb: 1, wilt: 1, plant: 1 }],
  ['他怎么回答，书里没有写', 'bare', 9, { cx: 170, cy: 132, z: 0.72, nod: 0, lean: 0.12 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, donkey, jar, sea, ship, wash, rock, bush } = S;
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
  /** 牛，头朝右；drink 1 低头喝水 */
  const cow = (x, y, k, now, { c = '#a8683f', d = '#85502f', drink = 1, face = 1 } = {}) => put(x, y, k, () => {
    for (const u of [-24, 15]) limb([[u, -26], [u, -2]], d, 8); for (const u of [-17, 23]) limb([[u, -26], [u, -2]], c, 8); oval(0, -40, 35, 18, c); oval(-9, -44, 13, 8, '#efe0c8'); limb([[-33, -46], [-40, -30], [-39 + Math.sin(now * 1.7 + x) * 4, -14]], d, 3);
    const h = Math.sin(now * 1.6 + x) * 1.2, hx = lerp(43, 46, drink), hy = lerp(-56, -36, drink) + h; poly([[20, -55], [hx - 1, hy - 7], [hx + 2, hy + 9], [26, -28]], c); limb([[hx, hy], [hx + lerp(13, 8, drink), hy + lerp(12, 17, drink)]], c, 14); oval(hx + lerp(15, 9, drink), hy + lerp(14, 20, drink), 6, 6, '#d9b090'); const horn = (d, o) => { const X = hx + o, Y = hy - 4; g.beginPath(); g.moveTo(X - 3, Y); g.quadraticCurveTo(X + d * 13, Y - 5, X + d * 8, Y - 20); g.quadraticCurveTo(X + d * 6, Y - 9, X + 3, Y - 2); g.closePath(); g.fillStyle = '#e9d9b6'; g.fill(); }; horn(-1, -2); horn(1, 3); oval(hx - 9, hy - 2, 7, 3.4, d, 0.5);
  }, 0, face);
  /** 蓖麻叶：手掌一样分开的大叶子，叶柄接在 (x, y)；w 枯了多少 */
  const leaf = (x, y, r, rot, w, dark) => { if (r < 0.5) return; const c = mix(dark ? '#3f7d4f' : '#5a9a58', dark ? '#8a6a38' : '#a8823f', w), vein = mix('#8fc47a', '#c9a45a', w); put(x, y, r, () => { for (let n = 0; n < 7; n++) { const t = (n - 3) * lerp(0.62, 0.3, w) + Math.PI / 2, l = 1 - Math.abs(n - 3) * 0.1, ex = Math.cos(t) * l, ey = Math.sin(t) * l * lerp(1, 0.86, w), nx = -Math.sin(t) * 0.2 * lerp(1, 0.5, w), ny = Math.cos(t) * 0.2 * lerp(1, 0.5, w); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(ex * 0.55 + nx * 1.5, ey * 0.55 + ny * 1.5, ex, ey); g.quadraticCurveTo(ex * 0.55 - nx * 1.5, ey * 0.55 - ny * 1.5, 0, 0); g.fillStyle = c; g.fill(); limb([[0, 0], [ex * 0.8, ey * 0.8]], vein, 0.035); } oval(0, 0, lerp(0.16, 0.08, w), lerp(0.16, 0.08, w), c); }, rot); };
  /** 棚边那棵蓖麻，根在 (352, 232)：u 长了多少，w 枯了多少 */
  const plant = (u, w, now, wind) => {
    if (u <= 0.01) return; const sway = Math.sin(now * (1 + wind * 4)) * (1.5 + wind * 5) - wind * 8, P = (t) => [352 - 46 * t * t + sway * t * t + w * -4 * t, 232 - 168 * t + w * 16 * t * t]; const N = 14, q = []; for (let n = 0; n <= N; n++) q.push(P((n / N) * u)); limb(q, mix('#6a8a4a', '#8a6a42', w), lerp(3.5, 7, u));
    [[0.3, 26, -44, 23], [0.44, 40, -10, 25], [0.6, 34, -26, 29], [0.78, -50, -10, 34], [0.82, 30, -22, 31], [0.92, -34, -24, 35], [1, -6, -20, 33], [0.97, 36, -2, 30], [0.98, -11, -5, 13], [0.98, 11, -7, 12]].forEach(([t, dx, dy, r], n) => { const o = n > 7 ? ramp(u, 0.04, 0.16) * (1 - ramp(u, 0.4, 0.55)) : ramp(u, t * 0.86, t * 0.86 + 0.14 + (t < 0.4 ? 0 : 0.02)); if (o < 0.02) return; const [x, y] = P(t * u), ex = x + dx * o, ey = y + dy * o + w * 26, fl = Math.sin(now * 1.3 + n) * 0.06; limb([[x, y], [x + dx * o * 0.6, y + dy * o * 0.95 + w * 6], [ex, ey]], mix('#7fa055', '#8a6a42', w), 2.6); leaf(ex, ey, r * o * (1 - 0.3 * w), lerp((dx > 0 ? -0.75 : 0.75), dx > 0 ? -0.12 : 0.12, w) + fl + wind * 0.35, w, n % 2); });
  };

  const SETS = {
    /** 早晨的城门：孩子跑出来；约拿低着头从他们中间穿过去 */
    gate({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [40, 90, 16], hills: ['#b0939a', '#a08284'] });
      lens(v, 1, () => {
        const W = '#d6b080', D = '#b68c5c'; box(-1500, 74, 3400, 156, W); teeth(-1500, 1900, 74, W, 18); box(-1500, 96, 3400, 8, '#3f7f9a'); for (let n = 0; n < 70; n++) box(-560 + RN[n] * 1520, 114 + Math.floor(RN[n + 80] * 9) * 12, 20, 2.4, 'rgba(110,72,44,.25)'); for (const x of [-340, 520, 760]) { box(x, 34, 90, 196, W); box(x + 66, 34, 24, 196, D); teeth(x, x + 90, 34, W, 16); }
        for (const x of [74, 254]) { box(x, 14, 72, 216, '#dfbc8e'); box(x + 52, 14, 20, 216, D); teeth(x, x + 72, 14, '#dfbc8e', 15); box(x, 40, 72, 9, '#3f7f9a'); for (let n = 0; n < 4; n++) oval(x + 10 + n * 17, 60, 4.4, 4.4, '#f3e2b8'); } box(146, 46, 108, 184, '#3f7f9a'); for (let n = 0; n < 7; n++) oval(156 + n * 15, 58, 3.6, 3.6, '#f0c46a'); g.beginPath(); g.moveTo(160, 230); g.lineTo(160, 124); g.arc(200, 124, 40, Math.PI, 0); g.lineTo(240, 230); g.closePath(); g.fillStyle = '#e9c993'; g.fill(); poly([[160, 196], [178, 184], [204, 192], [226, 180], [240, 188], [240, 232], [160, 232]], '#b98f86'); poly([[160, 208], [240, 204], [240, 232], [160, 232]], '#cfa670'); poly([[196, 206], [203, 206], [240, 232], [160, 232]], '#efd3a0');
        flat(228, '#cfa670'); poly([[160, 228], [240, 228], [400, 700], [0, 700]], '#e3c08a'); fade(0.4, () => poly([[74, 230], [146, 230], [240, 262], [130, 262]], '#8f6844')); 
        person('woman', 128, 238, { k: 0.92, h1: [16, -92], h2: [-6, -44] }); jar(141, 150, 0.7); person('man', 66, 242, { h1: [30, -62] }); person('elder', 22, 242, { nod: -0.1, h1: [26, -58], face: 1 }); donkey(-40, 244, 1, now, { load: 1 });
        for (let n = 0; n < 6; n++) { const u = (((now * 0.085 + n / 6) % 1) + 1) % 1, y = lerp(231, 420, u), x = 200 + (n % 2 ? -1 : 1) * u * (90 + (n % 3) * 60), k = lerp(0.4, 1.25, u); fade(cl(u * 40), () => person('child', x, y, { k, face: n % 2 ? -1 : 1, step: now * 9 + n, lean: 0.14, h1: [22, -72], h2: [-14, -60] })); }
        oval(p.jx + 2, 256, 26, 4.4, 'rgba(90,58,40,.35)'); person('jonah', p.jx, 255, { k: 1.08, face: -1, step: gait('gate', p.jx), nod: 0.4, lean: 0.2, h1: [14, -46], h2: [8, -44], breath: Math.sin(now * 2.6) * 1.1 });
      });
    },
    /** 没有人的屋顶：他对着天说话，后来坐下，最后走开 */
    roof({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null });
      lens(v, 0.45, () => { nineveh(250, 236, 0.85, now, { smoke: 1 }); flat(236, '#c4a066'); });
      lens(v, 0.8, () => { for (const [x, y, w, n] of [[-300, 250, 130, 1], [-150, 262, 120, 2], [390, 256, 130, 3], [540, 246, 140, 4], [-460, 240, 140, 5], [700, 252, 150, 6]]) block(x, y + 60, w, 118, n, { door: 0 }); });
      if (p.beam) lens(v, 1, () => above(200, 190, p.beam, now, '255,246,214'));
      lens(v, 1, () => {
        box(40, 184, 360, 700, '#d2ae7e'); box(300, 184, 100, 700, '#b68f60'); box(32, 178, 376, 9, '#ead0a4', 1); box(40, 200, 360, 7, '#3f7f9a'); for (const x of [90, 180, 260, 340]) box(x, 226, 18, 24, '#5a4030', 2); teeth(32, 74, 180, '#e0c090', 12); teeth(366, 408, 180, '#c9a474', 12); jar(100, 180, 0.9); jar(122, 180, 0.7, '#a85a34'); limb([[350, 178], [350, 128]], '#7a5236', 4); limb([[362, 178], [362, 128]], '#7a5236', 4); for (let n = 0; n < 4; n++) limb([[350, 136 + n * 12], [362, 136 + n * 12]], '#7a5236', 3);
        const up = p.up, pl = p.plead, st = gait('roof', p.jx); oval(p.jx + 2, 180, 24, 3.4, 'rgba(90,58,40,.3)'); person('jonah', p.jx, 179, { sit: 1 - up, seat: 9, step: st, nod: p.nod, lean: lerp(0.38, st !== null ? 0.15 : 0, up), breath: Math.sin(now * (1.4 + pl * 2)) * 0.9, h1: pl > 0.05 ? [lerp(8, 30, pl), lerp(-42, -98 + Math.sin(now * 3) * 4, pl)] : up < 0.5 ? [22, -24] : null, h2: pl > 0.05 ? [lerp(-4, 22, pl), lerp(-42, -66 + Math.sin(now * 3 + 1) * 4, pl)] : up < 0.5 ? [16, -22] : null });
      });
    },
    /** 想起当初：他赶着上一条往西开的船 */
    port({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 128, 17], hills: null });
      lens(v, 0.6, () => sea(0, now, { base: 184 }));
      lens(v, 1, () => {
        sea(1, now, { base: 186 }); const b = Math.sin(now * 1.2) * 1.6; ship(118, 224 + b, 0.95, { sail: 1, now, rot: Math.sin(now * 0.8) * 0.02, deck: () => { person('captain', 44, 0, { k: 0.86, h1: [32, -52] }); person('sailor', -46, 0, { k: 0.84, face: -1, h1: [24, -86], h2: [18, -78] }); } }); sea(2.6, now, { base: 192 });
        box(244, 218, 1700, 10, '#a8744a'); box(244, 228, 1700, 700, '#6d4a34'); for (let n = 0; n < 22; n++) limb([[262 + n * 40, 218], [262 + n * 40, 227]], '#7d5236', 2); for (let n = 0; n < 9; n++) box(256 + n * 90, 210, 9, 60, '#5a3a28', 2); poly([[192, 204 + b], [192, 209 + b], [256, 222], [256, 216]], '#c9975a');
        for (const [x, w, h, c] of [[330, 26, 22, '#b89664'], [452, 30, 26, '#a5845a'], [478, 24, 20, '#b89664']]) box(x + 60, 218 - h, w, h, c, 6); jar(372, 219, 1); jar(438, 219, 0.85, '#a85a34'); person('sailor2', 520, 219, { face: -1, k: 0.96, h1: [24, -60], h2: [20, -56] });
        person('jonah', p.jx, 218, { face: -1, step: gait('port', p.jx), lean: 0.26, nod: 0.12, h1: [26, -58] }); put(p.jx + 12, 160, 1, () => { oval(0, 0, 9, 13, '#8a5a3a'); limb([[-4, -11], [-12, -14]], '#5a3a28', 2.4); });
      });
    },
    /** 城东的高地：棚子、蓖麻、约拿，远处是整座城。他朝左坐着看城 */
    hill({ now, p, s }) {
      const v = cam(p, now), hot = p.hot; sky('day', v, now, { hills: null }); fade(hot, () => { wash(['#c98a4a', '#eab566', '#f8dfa0']); lens(v, 0.14, () => { glow(300, 14, 220, 0.9, '255,244,200'); oval(300, 14, 24, 24, '#fffbe6'); }); }); fade(p.night, () => sky('night', v, now, { hills: null, sun: [120, 22, 12] }));
      lens(v, 0.42, () => { ridge(214, 16, mix('#a99a8c', '#23224a', p.night), 0.012, 2); nineveh(66, 232, 0.6, now, { t: 1 - p.night, smoke: (1 - p.night) * (1 - hot) }); flat(231, mix('#c9a56e', '#2a2850', p.night)); });
      lens(v, 0.7, () => { const c = mix('#c9a56e', '#2a2850', p.night); poly([[-1500, 1100], [-1500, 234], [-300, 230], [60, 232], [300, 238], [1900, 226], [1900, 1100]], c); for (let n = 0; n < 16; n++) bush(-420 + n * 62, 246 + (n % 3) * 6, 0.42, mix('#8a9a5a', '#25304a', p.night)); });
      if (p.beam) lens(v, 1, () => above(lerp(326, 290, ramp(p.plant, 0.2, 0.6)), 220, p.beam, now));
      lens(v, 1, () => {
        const G = mix('#d3aa6c', '#34315a', p.night), G2 = mix('#b98d54', '#292749', p.night); poly([[-1500, 1100], [-1500, 330], [-100, 304], [90, 262], [180, 238], [240, 231], [460, 231], [700, 240], [1900, 262], [1900, 1100]], G); poly([[-1500, 1100], [-1500, 372], [-60, 330], [120, 290], [260, 264], [600, 262], [1900, 300], [1900, 1100]], G2); for (let n = 0; n < 20; n++) oval(200 + n * 34, 243 + RN[n] * 16, 4 + RN[n + 4] * 4, 1.6, mix('#b98d54', '#211f40', p.night)); rock(420, 236, 1, mix('#a88c6c', '#45406a', p.night), mix('#86694e', '#34305a', p.night)); rock(168, 248, 0.6, mix('#a88c6c', '#45406a', p.night), mix('#86694e', '#34305a', p.night));
        const bo = p.booth, wood = mix('#7a5236', '#3a2f4a', p.night);
        // 棚：后面两根柱子、横梁，树枝一根一根搭上去
        if (bo > 0.01) { for (const [x, o] of [[250, 0], [334, 0.15]]) { const q = ramp(bo, o, o + 0.3); if (q > 0.01) limb([[x, 232], [x + 2, lerp(232, 118, q)]], wood, 5); } fade(ramp(bo, 0.35, 0.5), () => limb([[240, 119], [346, 117]], wood, 4)); }
        if (bo > 0.45) for (let n = 0; n < 15; n++) { const q = ramp(bo, 0.45 + n * 0.03, 0.55 + n * 0.03); fade(q, () => limb([[232 + n * 8.4, 110 + (n % 3) * 2 - (1 - q) * 20], [240 + n * 8.4 + (n % 2) * 5, 122 - (n % 2) * 3 - (1 - q) * 20]], n % 2 ? wood : mix('#8f6a44', '#443858', p.night), 3)); } if (bo > 0.7) fade(ramp(bo, 0.7, 1), () => limb([[230, 116], [354, 113]], wood, 4));
        plant(p.plant, p.wilt, now, p.wind);
        const shade = Math.max(bo * 0.5, p.plant * (1 - p.wilt)); oval(286, 238, 62, 7, `rgba(70,46,50,${0.34 * shade})`);
        const y = 234, up = p.up, gl = p.glad, st = gait('hill', p.jx), cr = p.cry, lf = Math.max(p.leaf, 0); let h1 = up > 0.5 ? null : [23, -22], h2 = up > 0.5 ? null : [17, -20];
        if (gl > 0.05) { h1 = [lerp(23, 16, gl), lerp(-22, -20, gl)]; h2 = [lerp(17, -20, gl), lerp(-20, -14, gl)]; } if (cr > 0.05 && up > 0.4) { h1 = [lerp(8, 34, cr), lerp(-42, -74 + Math.sin(now * 6) * 3, cr)]; h2 = [lerp(-4, 12, cr), lerp(-42, -52, cr)]; } if (lf > 0.05) h1 = [lerp(23, 30, lf), lerp(-22, -42, lf)];
const sl = p.sl; // 睡着：往后躺平，头朝蓖麻那边
        if (sl > 0.02) put(lerp(p.jx, 234, sl), lerp(y, 232, sl), 1, () => person('jonah', 0, 0, { face: -1, sit: 1 - sl, seat: 10, nod: p.nod * (1 - sl), lean: p.lean * (1 - sl), h1: [lerp(23, 13, sl), lerp(-22, -58, sl)], h2: [lerp(17, 10, sl), lerp(-20, -50, sl)], breath: Math.sin(now * 0.9) * 1.1 }), (Math.PI / 2) * sl);
        else         person('jonah', p.jx, y, { face: st !== null ? 1 : -1, sit: 1 - up, seat: 10, step: st, nod: p.nod, lean: p.lean, h1, h2, breath: Math.sin(now * (1.3 + hot * 1.6)) * (0.7 + hot * 0.7) });
        if (lf > 0.05) { const hx = p.jx - 30, hy = y - 45, cb = ramp(p.crumb, 0.35, 1); fade(lf * (1 - cb), () => leaf(hx - 1, hy, 17, 0.5, 1, 0)); if (p.crumb > 0.3) for (let n = 0; n < 18; n++) { const u = ramp(s, 1.2 + RN[n] * 1.6, 3.4 + RN[n] * 2.4); fade(cb * (1 - u), () => put(hx - 4 - u * (40 + RN[n + 9] * 60), hy + 4 + RN[n + 5] * 10 - Math.sin(u * 5 + n) * 7 + u * 14, 1, () => poly([[-2.6, 0], [0, -1.8], [2.8, 0.4], [0, 1.9]], n % 2 ? '#a8823f' : '#8a6a38'), u * 9 + n)); } }
        // 树枝缝里漏下来的光
        if (hot > 0.05 && p.wilt < 0.5 && bo > 0.9) for (let n = 0; n < 5; n++) poly([[250 + n * 19, 122], [255 + n * 19, 122], [246 + n * 19, 234], [237 + n * 19, 234]], `rgba(255,240,180,${0.34 * hot})`);
        if (hot > 0.5 && p.wilt > 0.5) for (let n = 0; n < 3; n++) { const u = (((now * 0.6 + n / 3) % 1) + 1) % 1; oval(p.jx - 26 - p.lean * 14 - n * 3, y - 48 + p.lean * 16 + u * 34, 1.3, 2.1, `rgba(200,232,240,${0.9 * (1 - u)})`); }
      });
      if (p.wind > 0.02) for (let n = 0; n < 15; n++) { const u = (((now * (0.35 + RN[n] * 0.2) + RN[n + 20]) % 1) + 1) % 1, x = 640 - u * 900, y = 40 + RN[n + 40] * 220; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 9, x + 82, y); g.quadraticCurveTo(x + 116, y + 7, x + 150, y - 2); g.strokeStyle = `rgba(255,236,190,${0.6 * p.wind * Math.sin(Math.PI * u)})`; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); }
    },
    /** 从高地望过去的城：炊烟，赶羊回家 */
    view({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null }); if (p.flock) fade(p.flock * 0.9, () => sky('dusk', v, now, { hills: null, sun: [96, 104, 16] })); lens(v, 0.4, () => ridge(204, 22, '#a99a94', 0.012, 3));
      lens(v, 0.8, () => nineveh(200, 222, 1, now, { smoke: 1 })); if (p.beam) lens(v, 0.8, () => above(200, 200, p.beam, now, '255,246,214'));
      lens(v, 1, () => {
        flat(222, '#c4a066'); poly([[186, 222], [214, 222], [330, 700], [30, 700]], '#dfc08a'); for (let n = 0; n < 12; n++) bush(-330 + n * 96 + (n % 2) * 20, 250 + (n % 3) * 12, 0.5, '#8a9a5a');
        if (p.flock > 0.01) fade(p.flock, () => { person('man', 300, 262, { k: 0.72, face: -1, step: now * 4, h1: [22, -54] }); limb([[284, 262], [284, 200]], '#8a5a34', 2.4); for (let n = 0; n < 8; n++) sheep(262 - (n % 4) * 21 - (n > 3 ? 8 : 0), 254 + (n > 3 ? 12 : 0) + Math.abs(Math.sin(now * 5 + n)) * -1.4, 0.72, now + n, n % 3 ? '#f2ead9' : '#dccfb8', -1); });
        else { for (const [w, x, f, q] of [['woman', 168, 1, 0], ['man2', 236, -1, 2], ['child', 214, -1, 4], ['elder', 268, -1, 1], ['child', 188, 1, 3], ['woman2', 300, -1, 5]]) person(w, x + Math.sin(now * 0.35 + q) * 9, 240 + (q % 3) * 3, { k: w === 'child' ? 0.26 : 0.42, face: Math.cos(now * 0.35 + q) > 0 ? 1 : -1, step: now * 3 + q }); donkey(140, 246, 0.5, now, { load: 1 }); }
      });
    },
    /** 近看：茎上一条小虫，一口一口咬 */
    stem({ now, p }) {
      const v = cam(p, now), b = p.bite; sky('dawn', v, now, { hills: null, sun: [60, 176, 16] }); lens(v, 0.35, () => ridge(236, 18, '#8a6a78', 0.013, 2));
      lens(v, 0.7, () => { leaf(60, 40, 92, 0.5, 0, 1); leaf(352, 24, 104, -0.5, 0, 1); });
      lens(v, 1, () => {
        flat(268, '#8a6442'); const lean = b * 5; limb([[214, 290], [212, 190], [206, 132]], '#5f8a48', 27); limb([[206, 126], [203 + lean, 60], [214 + lean * 2, -160]], '#5f8a48', 26); limb([[208, 290], [206, 190], [200, 132]], '#83ad5c', 7); limb([[200, 124], [197 + lean, 60], [208 + lean * 2, -160]], '#83ad5c', 7); limb([[211, 196], [262, 150], [306, 120]], '#6f9a50', 8); leaf(306, 118, 74, -0.7, b * 0.35, 0); limb([[204, 70], [140, 34], [104, 20]], '#6f9a50', 8); leaf(104, 20, 66, 0.7, b * 0.35, 0);
        // 咬掉的缺口，露出浅色的芯
        const D = b * 17; if (D > 0.5) { poly([[222, 112], [222 - D, 122], [221 - D * 1.1, 130], [222 - D, 138], [223, 148]], '#d8e0a0'); }
        const wx = 232 - D * 0.55, wy = lerp(236, 150, p.worm), c1 = '#e8c46a', c2 = '#c9953f', bob = b > 0.05 ? Math.sin(now * 7) * 2.2 : 0; for (let n = 8; n >= 0; n--) { const h = Math.sin(now * 3 - n * 0.9) * 2.4, yy = wy - 14 + n * 6.6; oval(lerp(wx, 229, ramp(n, 0, 3)) + h * (n > 1 ? 1 : 0) - (n === 0 ? 3 - bob : 0), yy, 6.6 - n * 0.24, 5, n % 2 ? c2 : c1); } oval(wx - 5 + bob, wy - 17, 5.6, 5, '#7a4a2a');
        if (b > 0.05) for (let n = 0; n < 7; n++) { const u = (((now * 0.5 + n / 7) % 1) + 1) % 1; oval(222 + Math.sin(n * 3) * 9, 142 + u * 90, 1.7, 1.3, `rgba(216,224,160,${1 - u})`); }
      });
    },
    /** 门口的小孩，看看这只手，看看那只手 */
    kid({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null }); lens(v, 0.6, () => { for (let n = -4; n < 9; n++) block(n * 104 - 60, 232, 96, 120 + RN[n + 20] * 46, n + 12, {}); });
      lens(v, 1, () => {
        flat(228, '#cda56c'); block(96, 232, 190, 208, 1, { door: 0 }); box(150, 104, 78, 128, '#4a3328', 4); box(142, 96, 94, 10, '#8a5a3a', 2); box(134, 230, 110, 8, '#e0c090', 2); limb([[106, 232], [106, 204]], '#7d5236', 3); jar(112, 233, 1.1); jar(262, 234, 1.3, '#a85a34');
        S.well(372, 240, 1); person('woman', 332, 242, { h1: [30, -44 + Math.sin(now * 1.4) * 6], h2: [26, -52 - Math.sin(now * 1.4) * 6], lean: 0.18 }); limb([[362, 198], [372, 218]], '#8a6a44', 2);
        const w = Math.sin(now * 1.1), a = ramp(w, -0.3, 0.3); person('child', 190, 236, { k: 0.52, nod: lerp(0.4, 0.2, a), breath: Math.sin(now * 1.5) * 0.6, h1: [30, lerp(-46, -66, a)], h2: [27, lerp(-78, -52, a)] });
      });
    },
    /** 牲口在喝水，麻布搭在栏杆上 */
    trough({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b0a08c', '#a08a70'], y: 190 }); lens(v, 0.6, () => { for (let n = -5; n < 10; n++) if (n < 1 || n > 4) block(n * 104 - 60, 226, 96, 96 + RN[n + 40] * 40, n + 21, {}); });
      lens(v, 1, () => {
        flat(220, '#b99a5e'); for (let n = 0; n < 30; n++) { const x = -300 + n * 34; limb([[x, 262 + (n % 4) * 8], [x + 3, 255 + (n % 4) * 8]], '#8fa04a', 2); } for (const y of [182, 200]) limb([[-900, y], [1300, y]], '#8a5f40', 5); for (let n = -9; n < 14; n++) limb([[n * 90, 224], [n * 90, 172]], '#7a5236', 7); poly([[236, 180], [304, 180], [302, 212], [282, 208], [260, 214], [240, 209]], '#8f7a58'); limb([[240, 209], [260, 214], [282, 208], [302, 212]], '#73613f', 3);
        cow(52, 240, 1.25, now, { c: '#7d5a48', d: '#614334', drink: 0 }); cow(168, 246, 1.35, now + 2); cow(372, 246, 1.35, now + 1, { face: -1, c: '#c79a68', d: '#a07848' });
        box(222, 226, 96, 26, '#a89078', 4); box(228, 224, 84, 9, '#5fa3bd', 3); for (let n = 0; n < 7; n++) { const x = 234 + n * 11 + Math.sin(now * 1.6 + n * 2) * 3; limb([[x, 226.5 + (n % 3) * 2.2], [x + 7, 226 + (n % 3) * 2.2]], 'rgba(230,246,250,.75)', 1.2); } for (let n = 0; n < 4; n++) box(230 + n * 22, 238, 18, 9, 'rgba(80,60,44,.2)', 2);
        for (const [x, y, f] of [[196, 276, 1], [248, 282, 1], [330, 276, -1], [388, 284, -1], [120, 284, 1]]) sheep(x, y, 1.2, now + x, '#f2ead9', f, 0.5 + 0.5 * Math.sin(now * 0.8 + x));
      });
    },
  };
  return { ...SETS, climb: SETS.hill, green: SETS.hill, bare: SETS.hill };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
