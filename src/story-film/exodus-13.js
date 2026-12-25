// 《出埃及记》第 13 章，「讲成故事」的写法：昨夜刚走出埃及的人，摩西要他们记住这一天；近路不走，带着约瑟的骸骨，跟着云柱火柱进旷野。
// 人物长相与布景在 bible-stage.js / egypt-stage.js。p 里的 cx、cy、z 是镜头；B.p.m 是这个布景正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, egyptStage } from './egypt-stage.js';

const START = {
  camp: { cx: 200, cy: 130, z: 0.8, m: 0, light: 0 },
  bread: { cx: 200, cy: 150, z: 0.95, m: 0, open: 1 },
  land: { cx: 120, cy: 120, z: 0.85 },
  kin: { cx: 220, cy: 140, z: 0.8, m: 0, up: 0 },
  dark: { cx: 200, cy: 130, z: 0.8, off: 0 },
  roads: { cx: 200, cy: 150, z: 0.85, b: 0, light: 0 },
  march: { cx: 180, cy: 150, z: 0.9, m: 0 },
  oath: { cx: 220, cy: 150, z: 0.95, m: 0 },
  gens: { cx: 0, cy: 160, z: 1.25, t: 0 },
  pillar: { cx: 120, cy: 150, z: 0.85, m: 0, night: 0 },
};
export const BEATS = chain(START, [
  ['他们坐在荒地上歇脚', 'camp', 7, { cx: 200, cy: 150, z: 1 }],
  ['领他们出来的是摩西', 'camp', 6, { cx: 200, cy: 160, z: 1.75 }],
  ['先开口的是耶和华', 'camp', 6, { light: 1, cx: 200, cy: 118, z: 1.05 }],
  ['头生的。昨天半夜', 'dark', 7, { off: 1, cx: 210, cy: 150, z: 1.1 }],
  ['一个年轻女人靠着包袱坐着', 'camp', 6, { m: 1, light: 0, cx: 304, cy: 196, z: 2.5 }],
  ['摩西站到一块石头上', 'camp', 6, { m: 2, cx: 200, cy: 134, z: 0.8 }],
  ['你们要记住这一天', 'camp', 6, { m: 2, cx: 214, cy: 128, z: 1.6 }],
  ['年轻女人打开包袱', 'bread', 7, { m: 0, open: 0, cx: 200, cy: 176, z: 1.35 }],
  ['有酵的东西不可吃', 'bread', 6, { m: 1, cx: 200, cy: 150, z: 1.8 }],
  ['流奶与蜜的地', 'land', 8, { cx: 260, cy: 140, z: 1.05 }],
  ['这要在你手上作记号', 'camp', 6, { m: 3, cx: 220, cy: 140, z: 1.9 }],
  ['女人揉着面', 'bread', 6, { m: 2, cx: 200, cy: 168, z: 1.5 }],
  ['想许多年以后的一户人家', 'kin', 6, { m: 0, cx: 200, cy: 150, z: 1.05 }],
  ['羊圈里生下了头一胎', 'kin', 7, { m: 1, cx: 136, cy: 176, z: 1.7 }],
  ['驴也生了头一胎', 'kin', 8, { m: 2, cx: 184, cy: 184, z: 1.35 }],
  ['儿子一直跟在后面看', 'kin', 6, { m: 3, cx: 226, cy: 176, z: 1.9 }],
  ['父亲蹲下来', 'kin', 6, { m: 4, cx: 212, cy: 190, z: 2.2 }],
  ['他讲到法老', 'dark', 8, { off: 0.9, cx: 330, cy: 170, z: 1.35 }],
  ['儿子不说话了', 'kin', 5, { m: 5, cx: 234, cy: 192, z: 3 }],
  ['父亲把手放在他头上', 'kin', 6, { m: 6, cx: 206, cy: 176, z: 1.75 }],
  ['摩西讲完了', 'camp', 7, { m: 4, cx: 272, cy: 170, z: 1.6 }],
  ['该上路了', 'roads', 6, { cx: 110, cy: 176, z: 1.25 }],
  ['上帝没有领他们走那条路', 'roads', 6, { light: 0.8, cx: 210, cy: 120, z: 0.8 }],
  ['那条路要穿过非利士人之地', 'roads', 6, { light: 0, cx: 122, cy: 172, z: 2.7 }],
  ['这就是摩西的队伍', 'march', 8, { m: 0, cx: 196, cy: 160, z: 1.15 }],
  ['他们绕道，走旷野的路', 'roads', 7, { b: 1, cx: 300, cy: 168, z: 1.15 }],
  ['队伍中间，有几个人抬着一口木箱', 'march', 7, { m: 1, cx: 210, cy: 168, z: 1.3 }],
  ['里面是约瑟的骸骨', 'march', 6, { m: 1, cx: 216, cy: 184, z: 2.5 }],
  ['约瑟叫大家起过誓', 'oath', 8, { cx: 236, cy: 156, z: 1.3 }],
  ['起誓的人早就不在了', 'gens', 8, { t: 1, cx: 380, cy: 164, z: 1.35 }],
  ['摩西走过去，用肩膀', 'march', 7, { m: 2, cx: 250, cy: 160, z: 1.7 }],
  ['他们从疏割起行', 'pillar', 6, { m: 0, cx: 170, cy: 160, z: 1 }],
  ['摩西在旷野里放过羊', 'pillar', 6, { m: 0, cx: 290, cy: 166, z: 2 }],
  ['前面立着一根云柱', 'pillar', 7, { m: 0, cx: 440, cy: 40, z: 0.8 }],
  ['云柱往前移', 'pillar', 7, { m: 1, cx: 400, cy: 112, z: 0.76 }],
  ['太阳下山了', 'pillar', 8, { m: 1, night: 1, cx: 462, cy: 140, z: 1.05 }],
  ['有个孩子趴在父亲背上', 'pillar', 6, { m: 2, night: 1, cx: 300, cy: 160, z: 2.1 }],
  ['第二天早上，它还在', 'pillar', 7, { m: 3, night: 0, cx: 420, cy: 70, z: 0.68 }],
  ['摩西把杖往沙里一插', 'pillar', 6, { m: 3, night: 0, cx: 436, cy: 142, z: 1.2 }],
]);

const sets = (K) => {
  const S = bibleStage(K, {
    mother: { ...FOLK.woman, cloth: '#5f8f9a', top: '#5f8f9a', shade: '#46707a', sash: '#e9c27a', wrap: '#ead9b4', band: '#5f8f9a' },
    dad: { ...FOLK.man2, cloth: '#9a7a4a', top: '#9a7a4a', shade: '#785c34', sash: '#4f7f78', wrap: '#e6d8b4', band: '#4f7f78' },
    boy: { ...FOLK.child, cloth: '#6fa3a0', top: '#6fa3a0', shade: '#4f807e', sash: '#e0a85a' },
    josephgrey: { ...FOLK.josephlord, hair: '#e6dfd2', beard: 1 },
  });
  const E = egyptStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, ridge, flat, sky, above, tent, house, palm, bush, rock, sheep, donkey, wheat } = S;
  const ROBE = ['#b98a5a', '#7f9aa6', '#a8685a', '#8a9a6a', '#d0b483', '#7a6a8a', '#c98f4a', '#6a8a84'], WRAP = ['#e6d8b4', '#d3c3a0', '#c5d0d0', '#e0b48a', '#efe6d0'], SKIN = ['#a26a44', '#94603d', '#b07850'];
  /** 远处的一个百姓，高约 36；t 是走路的相位（null 站着）；有的背包袱、有的头上顶盆、有的拄棍子、有的牵着孩子 */
  const folk = (x, y, k, i, t = null, face = 1) => put(x, y, k, () => {
    const w = t === null ? 0 : Math.sin(t + i * 1.7) * 3.4, c = ROBE[i % 8], q = SKIN[i % 3], h = i % 7;
    limb([[-1.4, -8], [-1.4 - w, -1]], q, 2.6); limb([[1.4, -8], [1.4 + w, -1]], q, 2.6);
    if (h === 0) oval(-6, -20, 4.8, 6, '#8a5f3c'); if (h === 2) limb([[7, 0], [7, -28]], '#7a5234', 1.4);
    poly([[-4, -26], [3.4, -26], [5.6 + Math.abs(w) * 0.4, -4], [-5.6 - Math.abs(w) * 0.4, -4]], c); limb([[0, -23], [h === 2 ? 7 : 4 + w * 0.6, -15]], c, 3);
    oval(1.2, -30.6, 3.4, 4, q); poly([[3.6, -33.4], [0, -36], [-4, -33.4], [-5.4, -24], [-1.6, -25], [-0.8, -31.6]], WRAP[i % 5]);
    if (h === 1) { poly([[-6, -40], [7, -40], [4, -35], [-3, -35]], '#a8683f'); limb([[2, -24], [6, -38]], q, 2); }
    if (h === 4) put(10, 0, 0.56, () => { poly([[-4, -26], [3.4, -26], [5, -2], [-5, -2]], ROBE[(i + 3) % 8]); oval(1, -31, 4, 4.4, q); oval(-1, -33, 4, 3.4, '#2a1c1a'); });
  }, 0, face);
  /** 一片人：n 个，从 x0 到 x1，越靠下越大 */
  const throng = (n, x0, x1, y0, y1, k0, k1, { go = null, face = 1, o = 0 } = {}) => { for (let r = 0; r < n; r++) { const u = r / Math.max(1, n - 1), i = r + o; folk(x0 + ((RN[i % 300] * 0.35 + (r * 0.618) % 1 * 0.65)) * (x1 - x0), lerp(y0, y1, u), lerp(k0, k1, u), i, go, typeof face === 'function' ? face(i) : face); } };
  /** 拿着杖的摩西；hand 是手的位置 */
  const moses = (x, y, o = {}) => { const f = o.face ?? 1, h = o.hand ?? [22, -64], k = o.k ?? 1; limb([[x + f * h[0] * k, y], [x + f * h[0] * k, y + (h[1] - 40) * k]], '#7a5234', 3.6 * k); person('mosesold', x, y, { ...o, h1: h }); };
  const babe = (x, y, k = 1, r = -0.35) => put(x, y, k, () => { oval(0, 0, 14, 7.4, '#efe3c6'); limb([[-6, -5], [-2, 6]], '#d6c49c', 1.6); limb([[1, -6], [5, 6]], '#d6c49c', 1.6); oval(-12, -2.4, 5.6, 5.4, '#b57c55'); oval(-14, -4, 5.2, 4.4, '#efe3c6'); }, r);
  const bundle = (x, y, k, c = '#a8683f') => put(x, y, k, () => { oval(0, -13, 19, 14, c); oval(6, -11, 12, 11, 'rgba(60,30,30,.16)'); poly([[-4, -25], [-10, -33], [0, -30], [9, -34], [4, -25]], c); limb([[-5, -26], [5, -26]], '#e8cf9a', 2.4); });
  const flatbread = (x, y, k, r = 0) => put(x, y, k, () => { oval(0, 3, 40, 14, 'rgba(60,34,26,.25)'); oval(0, 0, 40, 14, '#d9a862'); oval(-1, -1.6, 37, 11.6, '#e8c07c'); for (const [u, v, w] of [[-20, -3, 6], [-4, 3, 7], [12, -5, 5], [22, 1, 5], [-10, -7, 4], [6, -1, 3]]) oval(u, v, w * 0.8, w * 0.34, '#c8944e'); }, r);
  const chest = (x, y) => { box(x - 48, y - 40, 96, 40, '#8f6238', 3); box(x - 52, y - 48, 104, 10, '#a87546', 3); box(x - 48, y - 28, 96, 7, 'rgba(63,143,138,.55)'); for (let n = 0; n < 7; n++) if (n !== 2 && n !== 5) poly([[x - 42 + n * 12, y - 20], [x - 36 + n * 12, y - 8], [x - 30 + n * 12, y - 20]], n % 2 ? 'rgba(200,100,66,.6)' : 'rgba(226,186,110,.6)'); limb([[x - 34, y - 48], [x - 33, y - 34]], '#6d4628', 1.6); limb([[x + 18, y - 40], [x + 22, y - 2]], '#6d4628', 1.6); for (const u of [-46, 46]) limb([[x + u, y - 1], [x + u, y - 40]], '#6d4628', 3); };
  /** 云柱 / 火柱：底在 (x, y)，w 半宽；night 0 云 → 1 火 */
  const pillar = (x, y, w, night, now) => {
    if (night > 0.02) { glow(x, y - 90, 420, 0.5 * night, '255,170,80'); glow(x, y - 10, 260, 0.55 * night, '255,196,110'); }
    fade(1 - night, () => { glow(x, y - 160, 300, 0.5, '255,250,236'); for (const [c, o, q, dx, N] of [['#c3c9d4', 0, 1.05, 0.3, 34], ['#dfe1e4', 90, 0.92, 0.1, 34], ['#f3f1ea', 180, 0.78, -0.14, 34], ['#fffdf7', 270, 0.5, -0.3, 30]]) for (let n = 0; n < N; n++) { const e = RN[n + o], v = y - 6 - n * 19 - e * 12, b = w * q * (0.55 + e * 0.6); oval(x + dx * w + (RN[n + o + 200] - 0.5) * w * 0.9 + Math.sin(now * 0.45 + n * 2.3 + o) * w * 0.1, v, b, b * 0.78, c); } for (const u of [-0.9, 0, 0.9]) oval(x + u * w, y - 3, w * 0.9, 9, '#e9e7e2'); });
    fade(night, () => { for (const [q, c, o] of [[1.02, '#d9562a', 0], [0.74, '#f28a34', 2], [0.46, '#ffc766', 4], [0.2, '#fff0c4', 6]]) { const L = [], R = []; for (let n = 0; n <= 66; n++) { const v = y - n * 10, a = w * q * (0.9 + 0.2 * Math.sin(n * 0.41 - now * 3.4 + o) + 0.1 * Math.sin(n * 0.93 - now * 5 + o)), s = (Math.sin(n * 0.23 - now * 1.6) * 0.12 + Math.sin(n * 0.61 - now * 2.7 + o) * 0.07) * w; L.push([x + s - a, v]); R.unshift([x + s + a, v]); } poly([...L, ...R], c); } for (let n = 0; n < 16; n++) { const u = (((now * 0.22 + RN[n]) % 1) + 1) % 1; oval(x + (RN[n + 30] - 0.5) * w * 4.4 + Math.sin(now * 2 + n) * 5, y - u * 300, 1.8, 2.4, `rgba(255,214,130,${0.9 * Math.sin(Math.PI * u)})`); } });
  };
  const arm = (pts, c, skin, w = 26) => { limb(pts.slice(0, 2), c, w); limb(pts.slice(1), skin, w * 0.62); };
  const palmHand = (x, y, k, f, skin) => put(x, y, k, () => { oval(0, 0, 17, 12, skin); for (let n = 0; n < 4; n++) limb([[10, -7 + n * 4.6], [26 - Math.abs(n - 1.4) * 2, -9 + n * 5.4]], skin, 5); limb([[0, -9], [11, -17]], skin, 5.6); }, 0, f);

  return {
    /** 走出埃及的第一个早上：荒地，人坐了一地 */
    camp({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('dawn', v, now, { sun: [330, 140, 15], hills: ['#8d6f8e', '#6c587a'] });
      lens(v, 0.7, () => { flat(206, '#b48f66'); throng(44, -420, 860, 208, 226, 0.5, 0.72, { face: (i) => (i % 2 ? 1 : -1) }); });
      lens(v, 1, () => {
        flat(224, '#c9a572'); for (const [x, y, k] of [[-160, 232, 1], [470, 236, 1.2], [560, 228, 0.8]]) bush(x, y, k, '#8f8a56'); above(200, 226, p.light, now);
        const talk = m === 2 || m === 3;
        if (!talk && m !== 4) { person('elder', 82, 236, { sit: 1, seat: 14, nod: 0.2 }); bundle(50, 238, 0.9); person('man', 118, 240, { sit: 1, seat: 13, face: 1, nod: 0.3 }); }
        else { ['man', 'elder', 'woman2', 'man2'].forEach((w, n) => person(w, -46 + n * 46, 238 + (n % 2) * 6, { nod: -0.14, h1: null })); rock(204, 242, 1.7, '#a58a70', '#87705a'); person('brother', 356, 244, { face: -1, nod: -0.12 }); person('woman', 404, 240, { face: -1, nod: -0.12 }); }
        // 年轻女人和她的头一个孩子
        const hug = m === 4, b = Math.sin(now * 1.2) * 0.8; bundle(338, 242, 1.15); person('mother', 306, 242, { face: -1, sit: 1, seat: 14, lean: hug ? 0.2 : -0.06, nod: hug ? 0.4 : 0.34, h1: [21, hug ? -40 : -36], h2: [8, hug ? -36 : -30] }); babe(hug ? 292 : 290, (hug ? 200 : 205) + b * 0.5, 1.02, hug ? -2.7 : -0.42); limb([[299, 213], [282, 207]], '#46707a', 6); oval(281, 206, 4, 4, '#ad7449');
        if (talk) { moses(204, 206, { face: 1, hand: [22, -62], h2: m === 3 ? [12, -92] : [30, -66 + Math.sin(now * 1.4) * 4], nod: 0.12 }); if (m === 3) { oval(217, 111, 4.4, 4.4, '#8f5c3c'); } }
        else if (m === 4) moses(204, 206, { nod: 0.3 }); else moses(200, 238, { face: m === 1 ? 1 : 1, nod: p.light > 0.5 ? -0.34 : 0.1 });
        if (talk || m === 4) return; throng(9, -300, 20, 238, 262, 1, 1.25, { o: 60, face: 1 }); throng(8, 400, 700, 238, 262, 1, 1.25, { o: 80, face: -1 });
      });
    },
    /** 包袱里的饼，和一双手 */
    bread({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); wash(['#b08a5e', '#c9a572', '#d8b888']);
      lens(v, 1, () => {
        for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1500, -60 + RN[n + 50] * 420, 3 + RN[n + 9] * 6, 2 + RN[n + 9] * 3, 'rgba(110,78,50,.22)');
        const o = 1 - p.open; poly([[200 - 170 * o - 40, 214], [200 - 30, 96 + 10 * (1 - o)], [200 + 170 * o + 40, 206], [214, 290]], '#8c3f3a'); poly([[200 - 150 * o - 36, 213], [200 - 27, 106], [200 + 150 * o + 36, 206], [213, 280]], '#a8534a'); for (let n = 0; n < 6; n++) limb([[90 + n * 36, 180 + Math.abs(n - 2.5) * 10], [104 + n * 36, 192 + Math.abs(n - 2.5) * 10]], '#d99a6a', 2);
        if (m === 0) { flatbread(192, 208, 1.5, 0.06); flatbread(210, 190, 1.5, -0.08); flatbread(196, 172, 1.5, 0.04); for (const f of [-1, 1]) { const u = ramp(s, 0.2, 2.4), x = 200 + f * lerp(40, 150, u); arm([[200 + f * 330, 330], [x + f * 66, 262], [x + f * 10, 222]], '#5f8f9a', '#ad7449', 40); palmHand(x, 214, 1.15, -f, '#ad7449'); } }
        else if (m === 1) { const u = ramp(s, 1.4, 2.6), d = 9 * u; for (const f of [-1, 1]) { arm([[200 + f * 300, 330], [200 + f * 170, 230], [200 + f * (92 + d), 172]], '#5f8f9a', '#ad7449', 40); }
          for (const f of [-1, 1]) { put(200 + f * d, 152, 1.9, () => { poly([[0, -15], [f * 14, -14], [f * 32, -8], [f * 40, 0], [f * 32, 8], [f * 14, 13], [0, 14], [f * 3, 8], [-f * 1, 2], [f * 4, -5]], '#e8c07c'); for (const [a, b, w] of [[14, -5, 5], [24, 3, 5], [11, 6, 4], [30, -3, 3]]) oval(f * a, b, w * 0.8, w * 0.5, '#c8944e'); }, f * 0.12 * u); palmHand(200 + f * (92 + d), 160, 1.1, -f, '#ad7449'); } if (u > 0.3) for (let n = 0; n < 9; n++) { const t = cl((s - 1.9 - RN[n] * 0.5) / 1.1); if (t > 0 && t < 1) oval(200 + (RN[n + 5] - 0.5) * 34, 160 + t * t * 70, 2, 1.6, '#d9a862'); } }
        else { flatbread(200, 226, 1.4); const b = Math.sin(now * 0.9) * 2; for (const f of [-1, 1]) { arm([[200 + f * 290, 340], [200 + f * 160, 246], [200 + f * 92, 184 + b]], '#5f8f9a', '#ad7449', 40); put(200 + f * 58, 164 + b, 1.9, () => { oval(0, 0, 19, 15, '#c98d66'); for (let n = 0; n < 4; n++) limb([[-9 + n * 6, -9], [-12 + n * 8, -29 + Math.abs(n - 1.5) * 3]], '#c98d66', 5.4); limb([[-13, 0], [-24, -13]], '#c98d66', 6); limb([[-10, 3], [2, -2], [11, -8]], '#a56c48', 1.5); limb([[-8, 8], [4, 5]], '#a56c48', 1.3); for (const [a, c, w] of [[-7, -5, 5], [7, 3, 6], [-3, 9, 4], [3, -20, 3], [10, -16, 3]]) oval(a, c, w, w * 0.7, 'rgba(250,242,224,.75)'); }, 0, -f); } }
      });
    },
    /** 那块地：流奶与蜜 */
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 46, 14], hills: ['#8fae9a', '#6f9a76'], y: 178 });
      lens(v, 0.6, () => { ridge(196, 26, '#7fa65e', 0.012, 2); for (let n = 0; n < 9; n++) { const x = -260 + n * 108; for (let r = 0; r < 2; r++) oval(x + r * 26, 190 - (n % 3) * 6 + r * 5, 15, 12, r ? '#4f8050' : '#5f9058'); } for (const [x, y] of [[90, 182], [118, 186], [300, 178], [322, 182]]) house(x, y, 0.42); });
      lens(v, 1, () => { flat(216, '#9bbb62'); poly([[-1500, 236], [40, 226], [150, 246], [260, 230], [1900, 226], [1900, 246], [270, 248], [150, 264], [40, 244], [-1500, 256]], '#6fb0c4'); wheat(230, 640, 232, 30, now); for (const [x, y, k, f, q] of [[40, 226, 1, 1, 1], [84, 222, 0.9, 1, 0], [118, 228, 0.8, -1, 1], [-40, 224, 1, 1, 1], [-90, 228, 0.9, -1, 0]]) sheep(x, y, k, now, '#f2ead9', f, q); S.tree(196, 230, 1.15, '#5f8f4a', '#4a7540'); limb([[212, 156], [214, 164]], '#7a5234', 2); oval(214, 171, 7, 9, '#e0a840'); for (let n = 0; n < 7; n++) { const t = now * 1.6 + n * 2.2; oval(214 + Math.cos(t) * (14 + n * 2), 170 + Math.sin(t * 1.3) * 12, 1.8, 1.4, '#5a3a1c'); } for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 900, 262 + RN[n + 40] * 40, 2.6, 2.6, ['#f4e3a0', '#e08a7a', '#f7f2e4'][n % 3]); });
    },
    /** 许多年以后的一户人家 */
    kin({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { sun: [80, 60, 13], hills: ['#93ab92', '#76986f'], y: 184 });
      lens(v, 0.6, () => { ridge(200, 24, '#c9a94e', 0.01, 1); for (let n = 0; n < 60; n++) { const x = -500 + n * 24; limb([[x, 214], [x + 4, 186 - (n % 3) * 3]], 'rgba(240,210,120,.6)', 2); } });
      lens(v, 1, () => {
        flat(220, '#a9b468'); poly([[250, 238], [420, 232], [700, 262], [300, 300], [120, 300]], '#d3bd86'); house(352, 234, 2, 0); palm(452, 236, 1.05, now);
        for (let n = 0; n < 11; n++) oval(-54 + n * 17, 214 - (n % 2) * 3, 11, 7.4, n % 2 ? '#b09a80' : '#978066'); for (let n = 0; n < 10; n++) oval(-46 + n * 17, 206, 9, 6, '#a08a70');
        if (m === 0) { sheep(40, 236, 1.05, now, '#f2ead9', 1, 1); sheep(-6, 240, 1, now, '#efe3cc', -1); donkey(150, 240, 1.15, now); person('dad', 226, 240, { face: -1 }); person('boy', 262, 242, { face: -1, k: 0.68 }); sheep(92, 246, 0.95, now, '#f2ead9', 1, 1); return; }
        if (m === 1) { sheep(76, 240, 1.25, now, '#f2ead9'); sheep(20, 236, 1, now, '#efe3cc', -1, 1); const u = ramp(s, 0.4, 2.4); person('dad', 152, 242, { face: -1, lean: lerp(0.5, -0.02, u), nod: 0.24, h2: [20, lerp(-16, -52, u)] }); put(136, lerp(238, 199, u), 0.72, () => sheep(0, 0, 1, now, '#fffaf0', -1)); limb([[144, lerp(206, 178, u)], [128, lerp(232, 191, u)]], '#785c34', 7); oval(127, lerp(233, 192, u), 4.4, 4.4, '#94603d'); person('boy', 214, 244, { face: -1, k: 0.68, nod: -0.1 }); return; }
        if (m === 2) { const w = Math.sin(now * 3.1) * 0.05; donkey(76, 240, 1.35, now); put(152, 243, 1, () => donkey(0, 0, 0.72, now, { c: '#b3a59c' }), w); const x = lerp(330, 252, ramp(s, 0.2, 3)), go = x > 253; limb([[x - 26, 202], [x - 44, 226]], '#8a5a34', 1.8); sheep(x - 54, 244, 0.86, now, '#fffaf0', -1); person('dad', x, 242, { face: -1, step: go ? now * 5 : null, h1: [25, -42] }); person('boy', x + 44, 244, { face: -1, k: 0.68, step: go ? now * 7 : null }); return; }
        sheep(60, 236, 1, now, '#f2ead9', 1, 1); donkey(-10, 238, 1.1, now); sheep(112, 240, 0.84, now, '#fffaf0', -1);
        if (m === 3) { person('dad', 184, 242, { face: 1, nod: 0.36 }); person('boy', 246, 244, { face: -1, k: 0.68, nod: -0.3, h1: [30, -62] }); return; }
        const near = m === 6; person('dad', near ? 196 : 184, 243, { face: 1, sit: 0.74, seat: 19, lean: 0.14, nod: m === 5 ? 0.1 : 0.04, h1: near ? null : [28, -44], h2: near ? null : m === 4 ? [30, -56 + Math.sin(now * 1.6) * 3] : [22, -20] }); person('boy', near ? 230 : 236, 244, { face: -1, k: 0.68, nod: m === 5 ? 0.42 : near ? 0.06 : -0.02 });
        if (near) { limb([[202, 186], [214, 184], [226, 173]], '#785c34', 8); limb([[219, 178], [226, 172]], '#94603d', 6.4); oval(228, 170.5, 6.4, 3.8, '#94603d', -0.1); }
      });
    },
    /** 那一夜的埃及：灯一盏一盏灭 */
    dark({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null, sun: [300, 24, 13] });
      lens(v, 0.4, () => { for (const [x, w, h] of [[40, 90, 74], [130, 60, 50]]) { poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#2a2f58'); poly([[x + w * 0.16, 206], [x, 206 - h], [x + w, 206]], '#20244a'); } flat(204, '#23264a'); });
      const town = (d, y, k, n, o, a, b) => lens(v, d, () => { for (let r = 0; r < n; r++) { const x = -420 + r * (1260 / n) + RN[r + o] * 14, on = cl(1.6 - (p.off * 2.6 - RN[(r * 7 + o) % 300] * 1.2) * 1.4); house(x, y + (r % 2) * 5, k * (0.9 + RN[r + o + 9] * 0.3), 0, a, b); if (on > 0.02) fade(on, () => { const q = k * (0.9 + RN[r + o + 9] * 0.3); box(x - 10 * q, y + (r % 2) * 5 - 30 * q, 18 * q, 30 * q, '#ffc870', 2); box(x - 28 * q, y + (r % 2) * 5 - 42 * q, 10 * q, 11 * q, '#ffc870', 1); if (r % 2) glow(x, y - 16 * q, 44 * q, 0.5, '255,196,110'); }); } });
      town(0.6, 208, 0.62, 18, 0, '#3f4270', '#33365f'); town(0.8, 224, 1, 13, 40, '#4a4a78', '#3a3b66');
      lens(v, 1, () => { flat(238, '#2c2e52'); palm(120, 246, 1.25, now); const x = 344, y = 246; house(x, y, 1.9, 1, '#6a5a78', '#564a68'); limb([[x - 21, y], [x - 21, y - 58], [x + 17, y - 58], [x + 17, y]], '#8c3a34', 5); });
    },
    /** 岔路口：左边是海边的大路，右边是旷野 */
    roads({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.18, () => glow(330, 150, 200, 0.6, '255,224,160'));
      lens(v, 0.45, () => poly([[190, 194], [240, 172], [300, 180], [360, 150], [430, 168], [500, 140], [620, 160], [760, 136], [1900, 150], [1900, 260], [190, 260]], '#a56a58')); lens(v, 0.6, () => poly([[230, 200], [320, 182], [420, 190], [560, 172], [760, 184], [1900, 176], [1900, 280], [230, 280]], '#bd8260'));
      lens(v, 1, () => {
        flat(190, '#d9b67c'); poly([[-1500, 190], [96, 190], [70, 206], [44, 232], [-10, 300], [-60, 700], [-1500, 700]], '#4f97ae'); limb([[96, 191], [70, 207], [44, 233], [-10, 301]], '#f0ead2', 4 + Math.sin(now * 1.2)); for (let n = 0; n < 12; n++) { const x = -330 + RN[n] * 350, y = 200 + RN[n + 20] * 80, w = Math.sin(now * 0.8 + n) * 6; limb([[x + w, y], [x + 24 + w, y]], 'rgba(240,250,246,.5)', 1.6); }
        poly([[176, 330], [262, 330], [196, 262], [150, 224], [128, 190], [120, 190], [128, 226], [150, 268]], '#f0dcae'); // 平平的大路
        poly([[262, 330], [214, 288], [270, 262], [360, 240], [470, 216], [560, 196], [572, 196], [490, 224], [380, 254], [310, 282], [330, 330]], '#c99f66');
        for (const [x, y, k] of [[88, 204, 0.34], [104, 198, 0.28], [70, 226, 0.44]]) palm(x, y, k, now);
        put(136, 194, 1, () => { box(-22, -17, 44, 18, '#b48a62'); for (const u of [-24, 12]) { box(u, -26, 13, 27, '#a07650'); for (let n = 0; n < 3; n++) box(u - 0.6 + n * 5, -29, 3.6, 4, '#a07650'); } box(-5, -12, 10, 13, '#5a3a2c'); for (let n = 0; n < 5; n++) S.soldier(-15 + n * 7, -16, 0.36, '#8c3a34', '#6b3a2a'); for (let n = 0; n < 6; n++) S.soldier(-14 + n * 7, 7, 0.42, '#8c3a34', '#6b3a2a'); S.banner(-18, -28, 15, '#b8433a', now); S.banner(18, -28, 15, '#b8433a', now); });
        for (const [x, y, k] of [[330, 226, 1], [440, 252, 1.5], [520, 214, 0.8], [250, 216, 0.6]]) rock(x, y, k, '#b57f5c', '#966449'); bush(400, 214, 0.7, '#8f8a56'); above(214, 256, p.light, now);
        const n = 46, turn = B.p.b, go = turn ? now * 6 : null, at = (u) => { const P = turn ? [[120, 330], [220, 286], [290, 262], [380, 240], [480, 218]] : [[120, 390], [150, 360], [178, 330], [200, 300], [214, 276]], q = cl(u, 0, 0.9999) * 4, i = Math.floor(q); return [lerp(P[i][0], P[i + 1][0], q - i), lerp(P[i][1], P[i + 1][1], q - i)]; };
        for (let r = n - 1; r >= 0; r--) { const u = r / n, [x, y] = at(turn ? cl(u * lerp(0.5, 1, p.b)) : u); folk(x + (RN[r] - 0.5) * (turn ? 14 : 46), y + (RN[r + 60] - 0.5) * 9, lerp(1.05, 0.42, (330 - Math.min(330, y)) / 130), r, go); }
      });
    },
    /** 队伍：侧面看过去 */
    march({ now, p, B }) {
      const m = B.p.m, v = cam(p, now), go = m > 0, d = go ? now * 20 : 0, st = go ? now * 4.4 : null, w = (x, L) => ((((x - d) % L) + L) % L) - L / 2 + 200; sky('day', v, now, { sun: [330, 54, 14], hills: ['#c69a7e', '#b07c60'] });
      lens(v, 0.65, () => { flat(208, '#d3a873'); for (let r = 0; r < 40; r++) folk(-460 + r * 31 + RN[r] * 16, 210 + (r % 4) * 5, 0.7 + (r % 4) * 0.05, r, go ? now * 5 : null); });
      lens(v, 1, () => {
        flat(228, '#dfb982'); for (let n = 0; n < 7; n++) { const x = w(n * 190, 1330); n % 2 ? bush(x, 234, 0.8, '#94905a') : rock(x, 234, 0.8, '#b98a66', '#9a6f50'); } for (let n = 0; n < 16; n++) { const x = w(n * 90, 1440); limb([[x, 256 + (n % 3) * 12], [x + 26, 256 + (n % 3) * 12]], 'rgba(150,104,64,.3)', 2); }
        if (m === 0) {
          for (let r = 0; r < 8; r++) folk(-330 + r * 40, 240, 1.7, r + 9); limb([[272, 242], [272, 178]], '#7a5234', 3); person('elder', 250, 242, { lean: 0.22, h1: [22, -52] }); person('woman2', 196, 242, { h1: [10, -108], h2: [-2, -108] }); poly([[172, 134], [222, 134], [212, 122 + 26], [182, 148]], '#a8683f'); limb([[172, 134], [222, 134]], '#d99a6a', 3.4);
          person('boy', 121, 191, { k: 0.6, sit: 1, seat: 12, lean: 0.3, h1: [24, -48] }); person('man2', 138, 242, { lean: 0.14, h1: [-6, -46], h2: [-8, -44] }); person('brother', 74, 242); bundle(56, 196, 0.8); person('woman', 26, 242, { h1: [20, -46] }); moses(330, 242, { face: -1, nod: 0.06 }); return;
        }
        const bob = Math.abs(Math.cos(now * 4.4)) * 1.6, py = 158 - bob, F = m === 2 ? ['man', 'servant', 'man2', 'mosesold'] : ['man', 'servant', 'man2', 'brother'], X = [96, 136, 300, 340];
        for (const x of [176, 256]) limb([[x, py], [x - 6, py + 22], [x - 6, py + 62]], '#e0cfa0', 2.6); chest(216, py + 62); limb([[70, py], [372, py]], '#7a5234', 6);
        F.forEach((n, i) => person(n, X[i], 240, { step: st + i * 0.8, lean: 0.06, h1: [14, -86], h2: null, nod: n === 'mosesold' ? 0.1 : 0 }));
        if (m === 2) { person('brother', 402, 242, { face: -1, lean: 0.2, nod: 0.3, h1: [15, -92] }); } else moses(420, 242, { step: st });
        for (let r = 0; r < 4; r++) folk(-60 - r * 44, 244, 1.8, r + 22, now * 4.4);
      });
    },
    /** 从前：约瑟叫大家起誓 */
    oath({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { night: 0.7 }); E.dim(0.3, '24,14,48');
      lens(v, 1, () => { glow(300, 150, 210, 0.45, '255,196,110'); S.oil(276, 222, 1.2, now); person('josephgrey', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, nod: 0.05, h1: [36, -60 + Math.sin(now * 1.3) * 3] }); [['elder', 66], ['man', 112], ['brother2', 160], ['reuben', 208]].forEach(([w, x], n) => person(w, x, 240 + (n % 2) * 4, { h1: [16, -112 + Math.sin(now * 0.8 + n) * 1.5], nod: -0.08 })); });
    },
    /** 一句话一代一代传下来：一盏灯从这一家递到下一家 */
    gens({ now, p }) {
      const v = cam(p, now), W = ['reuben', 'woman', 'elder', 'boy', 'man2', 'mother', 'brother', 'boy', 'mosesold'], x0 = -60, dx = 58, lx = x0 + 26 + p.t * dx * 7.6; sky('night', v, now, { hills: null, sun: [60, 30, 11] });
      lens(v, 0.6, () => { flat(210, '#2f3058'); for (let n = 0; n < 16; n++) house(-420 + n * 78, 214 + (n % 2) * 4, 0.9, n % 3 ? 0 : 0.7, '#565280', '#45426c'); });
      lens(v, 1, () => { flat(232, '#3c3a60'); glow(lx, 184, 190, 0.62, '255,190,104'); W.forEach((w, n) => { const x = x0 + n * dx, k = w === 'boy' ? 0.7 : 1, d = lx - x, on = Math.abs(d) < 42; person(w, x, 242, { k, face: d < -4 ? -1 : 1, nod: on ? 0.14 : 0, h1: on ? [(Math.min(34, Math.abs(d) - 2)) / k, (-55) / k] : null }); }); S.oil(lx, 188, 1.15, now); });
    },
    /** 旷野边上，云柱和火柱 */
    pillar({ now, p, B }) {
      const m = B.p.m, N = p.night, go = m === 1 || m === 2, v = cam(p, now), d = go ? now * 16 : 0, w = (x, L) => ((((x - d) % L) + L) % L) - L / 2 + 330;
      sky(m === 3 ? 'dawn' : 'day', v, now, { sun: null, hills: null }); fade(N, () => { wash(['#0b0f2c', '#1a2350', '#46406a']); lens(v, 0.12, () => S.stars(1, now)); });
      lens(v, 0.45, () => { ridge(200, 26, N > 0.5 ? '#3a3158' : '#c08a72', 0.012, 2); }); lens(v, 0.65, () => ridge(212, 14, N > 0.5 ? '#54405c' : '#cf9f74', 0.016, 1));
      lens(v, 1, () => {
        flat(224, '#dfb982'); fade(N, () => flat(224, '#8a6058'));
        if (N > 0.02) { oval(560, 244, 420, 30, `rgba(255,190,100,${0.28 * N})`); oval(560, 242, 200, 15, `rgba(255,220,150,${0.35 * N})`); } pillar(560, 242, 32, N, now);
        for (let n = 0; n < 6; n++) { const x = go ? w(n * 230, 1380) : -300 + n * 230; n % 2 ? rock(x, 238, 0.8, '#b98a66', '#9a6f50') : bush(x, 236, 0.7, '#94905a'); }
        if (m === 0) { for (const [x, y, k] of [[-150, 232, 0.7], [-40, 230, 0.66], [66, 232, 0.7], [170, 230, 0.62], [-250, 236, 0.8]]) tent(x, y, k, 0); throng(16, -260, 230, 236, 254, 0.9, 1.1, { face: (i) => (i % 3 ? 1 : -1) }); moses(296, 244, { nod: p.cy < 120 ? -0.35 : 0.06 }); }
        if (m === 1) { throng(54, -260, 430, 232, 262, 0.72, 1.15, { go: now * 5 }); moses(456, 256, { k: 0.62, step: now * 5 }); }
        if (m === 2) { throng(16, 60, 540, 234, 238, 0.85, 0.95, { go: now * 5 }); person('boy', 274, 194, { k: 0.62, sit: 1, seat: 12, lean: 0.34, nod: -0.1, h1: [26, -46] }); person('dad', 292, 246, { step: now * 4.6, lean: 0.16, h1: [-5, -46], h2: [-8, -44] }); person('mother', 236, 246, { step: now * 4.6 + 1, h1: [20, -40] }); bundle(344 - 8, 206, 0.7); person('man', 352, 246, { step: now * 4.6 + 2 }); }
        if (m === 3) { throng(50, -260, 280, 232, 262, 0.72, 1.15); moses(318, 250, { nod: -0.1, hand: [23, -66] }); oval(341, 250, 9, 2.6, '#c99f66'); }
        if (N > 0.02 && m !== 2) fade(N * 0.28, () => { const q = K.g.createLinearGradient(-200, 0, 520, 0); q.addColorStop(0, '#140f34'); q.addColorStop(1, 'rgba(20,15,52,0)'); K.g.fillStyle = q; K.g.fillRect(-1600, 200, 2120, 900); });
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
