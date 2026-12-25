// 《薄伽梵歌》第 6 章，「讲成故事」的写法：阿周那想让心静下来，照黑天说的坐好，心一次次跑掉，他一次次拉回来；怕走到一半掉队，最后松了口气，想认识眼前这个人。
// 他的心画成一点金光，连着一根线：跑出去、拉回来。写法与镜头见 docs/told-story.md，人和战车见 people.js、gita-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: { ...FIELD, run: 0, gust: 0 },
  climb: { cx: 60, cy: 190, z: 1.2, u: 0.05, lives: 0, me: 0 },
  well: { cx: 200, cy: 330, z: 1.6, up: 0 },
  anvil: { cx: 170, cy: 170, z: 1.05 }, sitter: { cx: 520, cy: 176, z: 1.4, guests: 0 },
  grove: { cx: 200, cy: 170, z: 1, lay: 0, sit: 0, fire: 1 },
  meals: { cx: 446, cy: 176, z: 1.6 },
  range: { cx: 150, cy: 180, z: 1.4, pull: 0, teach: 0, mind: 0 },
  lamp: { cx: 214, cy: 176, z: 2.6, man: 0 },
  night: { cx: 60, cy: 170, z: 1.3, gone: 0 },
  beings: { cx: 60, cy: 170, z: 1.4, on: 0, all: 0 },
  cloud: { cx: 200, cy: 110, z: 1, tear: 0 },
  house: { cx: 200, cy: -490, z: 0.85, born: 0, calm: 0 },
};
export const BEATS = chain(START, [
  ['阿周那只想让心静下来', 'field', 6, { z: 0.78, cx: 200, cy: 146, lean: 0.3, nod: 0.45 }],
  ['他以为这不难', 'field', 6, { cx: 170, cy: 164, z: 2.3, tangle: 0.7, lean: 0.2, nod: 0.35 }],
  ['黑天说，那不算', 'field', 7, { cx: 224, cy: 156, z: 1.6, tangle: 0, tell: 1, nod: 0.05, lean: 0.12 }],
  ['他连弓都放下了', 'field', 5, { cx: 198, cy: 178, z: 2, tell: 0, nod: 0.05, lean: 0.24 }],
  ['黑天说得像在讲登山', 'climb', 8, { cx: 180, cy: 120, z: 0.72, u: 0.62 }],
  ['他在山脚下', 'climb', 6, { cx: -84, cy: 186, z: 1.7, me: 1 }],
  ['对面的军队动了一下', 'field', 6, { cx: 330, cy: 160, z: 1.25, nod: -0.05, lean: 0.05 }],
  ['黑天说的却是另一个敌人', 'field', 6, { cx: 212, cy: 156, z: 1.9, tell: 1, nod: 0 }],
  ['他抓住绳子，抬头一看', 'well', 8, { cx: 200, cy: 330, z: 1.6, up: 0.08 }],
  ['上面那个人松了手', 'well', 8, { cx: 170, cy: 222, z: 0.76, up: 0.66 }],
  ['底下的铁砧不动', 'anvil', 7, { cx: 152, cy: 180, z: 1.75 }],
  ['有人在他面前放下一块土', 'sitter', 7, { cx: 572, cy: 186, z: 1.65 }],
  ['好人坏人都来了', 'sitter', 7, { cx: 520, cy: 160, z: 1.05, guests: 1 }],
  ['他连看都不敢多看', 'field', 6, { cx: 172, cy: 158, z: 2.2, tell: 0, nod: 0.5, lean: 0.25 }],
  ['先铺一层草，再铺一张鹿皮', 'grove', 8, { lay: 3, z: 1.6, cx: 186, cy: 188 }],
  ['看着自己的鼻尖，「不东张西望」', 'grove', 6, { sit: 1, z: 1.95, cx: 204, cy: 172 }],
  ['守住不近情欲的誓', 'grove', 6, { z: 0.8, cx: 200, cy: 140 }],
  ['烧着人的那些烦恼都灭了', 'grove', 7, { z: 1.7, cx: 238, cy: 186, fire: 0 }],
  ['盘了两次都没盘好', 'field', 6, { cx: 178, cy: 170, z: 2.2, lean: -0.06, nod: 0.3, palm: 0.4 }],
  ['饿得只剩一把骨头', 'meals', 6, { cx: 474, cy: 184, z: 2.1 }],
  ['一口不吃的人也修不成', 'meals', 8, { cx: 190, cy: 160, z: 0.92 }],
  ['弦太松，箭飞不出去', 'range', 8, { cx: 140, cy: 180, z: 1.9 }],
  ['坐到后来，心会变成什么样子', 'lamp', 7, { cx: 208, cy: 178, z: 3.2 }],
  ['外面刮着大风', 'lamp', 7, { cx: 200, cy: 142, z: 0.92 }],
  ['火苗直直地立着', 'lamp', 6, { cx: 214, cy: 172, z: 1.9 }],
  ['他不用再到外面去找什么了', 'lamp', 7, { cx: 190, cy: 178, z: 1.65, man: 1 }],
  ['一刻也没有松过', 'field', 6, { cx: 170, cy: 158, z: 2.5, chest: 1, tangle: 0.8, nod: 0.12, lean: 0.14 }],
  ['要用「坚定的决心', 'field', 6, { cx: 220, cy: 152, z: 1.45, chest: 0, tangle: 0, tell: 1 }],
  ['阿周那决定试一试', 'field', 6, { cx: 172, cy: 150, z: 2, tell: 0, lean: 0, nod: 0.2 }],
  ['一口气。两口气。', 'field', 5, { cx: 170, cy: 160, z: 3, spark: 0.55 }],
  ['然后他看见了老师的手', 'range', 7, { cx: 118, cy: 180, z: 1.75, pull: 1, teach: 1, mind: 1 }],
  ['他是什么时候走掉的', 'field', 6, { cx: 214, cy: 122, z: 1.25, spark: 0, run: 1, lean: 0.1, nod: 0.05 }],
  ['游移不定的心无论往哪里跑', 'field', 6, { cx: 200, cy: 146, z: 1.6, run: 0.06, tell: 1, nod: 0.2, lean: 0 }],
  ['有几堆火没有人坐', 'night', 8, { cx: 210, cy: 158, z: 0.8, gone: 1 }],
  ['一点一点地静止下来', 'field', 6, { cx: 208, cy: 160, z: 1.7, run: 0, tell: 0.5, spark: 0.7, nod: 0.2, lean: 0 }],
  ['赶牛的人，抱孩子的母亲', 'beings', 8, { cx: 200, cy: 156, z: 0.98, on: 1 }],
  ['谁在一切中看见我', 'beings', 8, { cx: 220, cy: 120, z: 0.62, all: 1 }],
  ['路边有个孩子，脚上扎了刺', 'beings', 7, { cx: 652, cy: 194, z: 1.9, all: 0 }],
  ['发现自己又在看对面的军队了', 'field', 6, { cx: 262, cy: 146, z: 1.05, spark: 0, tell: 0, run: 1, nod: 0, lean: 0.04 }],
  ['一阵风卷着沙子从车上过去', 'field', 7, { cx: 188, cy: 170, z: 2.3, run: 0, gust: 1, palm: 1, nod: 0.3 }],
  ['像控制风一样难', 'field', 6, { cx: 200, cy: 128, z: 0.9, gust: 1, palm: 0, nod: 0.05 }],
  ['他等着黑天说他不对', 'field', 6, { cx: 254, cy: 150, z: 2.2, gust: 0, tell: 0.4 }],
  ['射偏了，把箭捡回来', 'range', 8, { cx: 274, cy: 170, z: 0.98, pull: 1 }],
  ['他说的是「一个人」', 'field', 6, { cx: 168, cy: 160, z: 2.6, tell: 0, chest: 1, nod: 0.45, lean: 0.24 }],
  ['天上有一小片云', 'cloud', 7, { z: 1.05, tear: 0.35 }],
  ['两头落空，会不会像', 'cloud', 7, { z: 1.7, cy: 96, tear: 0.75 }],
  ['云一丝一丝地没了', 'cloud', 6, { z: 0.8, cy: 120, tear: 1 }],
  ['请你彻底解开我的这个疑惑', 'field', 6, { cx: 200, cy: 154, z: 1.75, join: 1, chest: 0, nod: -0.05, lean: 0.2 }],
  ['叫了他一声「孩子」', 'field', 6, { cx: 256, cy: 148, z: 2.4, join: 0.6, tell: 0.7, aura: 0.3 }],
  ['在那里住上数不清的年头', 'house', 7, { cx: 200, cy: -468, z: 1.05 }],
  ['生在一户清白富足的人家', 'house', 8, { cx: 196, cy: 138, z: 0.9, born: 1 }],
  ['院子里，孩子们在追一个球', 'house', 7, { cx: 250, cy: 184, z: 1.35, born: 1 }],
  ['他走到树下，自己坐好', 'house', 8, { cx: 352, cy: 184, z: 1.6, calm: 1 }],
  ['一世接一世', 'climb', 9, { cx: 190, cy: 112, z: 0.74, u: 0, lives: 1 }],
  ['阿周那长长地吐了一口气', 'field', 6, { cx: 176, cy: 156, z: 2.1, aura: 0, join: 0, tell: 0, nod: 0.12, lean: 0.06 }],
  ['所以，阿周那，做一个瑜伽士吧', 'field', 6, { cx: 226, cy: 146, z: 1.3, tell: 1 }],
  ['心跑了，他把它拉回来', 'field', 7, { cx: 196, cy: 134, z: 1.4, tell: 0, lean: 0, nod: 0.2, run: 0.46 }],
  ['这一次，他没有生气', 'field', 7, { cx: 172, cy: 160, z: 2.4, run: 0, spark: 0.6 }],
  ['黑天还有一句话', 'field', 6, { cx: 250, cy: 150, z: 1.9, spark: 0.4, aura: 0.7, tell: 0.6 }],
  ['归向「我」', 'field', 6, { cx: 212, cy: 154, z: 1.8, nod: -0.04, aura: 1, tell: 0 }],
  ['他第一次想好好认识这个人', 'field', 8, { cx: 206, cy: 140, z: 0.86, aura: 0.8 }],
]);

const LOOK = {
  boy: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a' },
  kid: { skin: '#a87048', hair: '#1f1820', top: null, edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d3c5a4', sash: '#3f7fae' },
  hermit: { skin: '#8f6244', hair: '#8d8378', top: null, edge: '#c9a878', cloth: '#b9774a', shade: '#935a35', sash: '#935a35', beard: '#8d8378', bun: 1 },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOK, 0.28), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, cam, stars, ridge, flat } = S;
  const curve = (a, b, c, col, w) => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...b, ...c); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
  /** 他的心：一点金光，后面连着一根线。从 a 出去到 b */
  const mind = (a, b, u, now) => {
    if (u <= 0.03) return; const wob = Math.sin(now * 2.6) * 7 * u, x = lerp(a[0], b[0], u) + Math.sin(now * 1.7) * 7 * u, y = lerp(a[1], b[1], u) + wob;
    curve(a, [lerp(a[0], x, 0.5) + 8, Math.max(a[1], y) + 14 * u + wob], [x, y], 'rgba(255,226,160,.9)', 1.6); glow(x, y, 34, 0.9); oval(x, y, 5, 5, '#fff2c4');
  };
  /** 弓，握把在 (x, y)，弓背朝右。pull 弦拉开多少、slack 弦有多松、snap 断开 */
  const longbow = (x, y, h, pull, slack = 0, snap = 0) => put(x, y, h / 100, () => {
    const b = -9 - pull * 9, half = (d) => { g.beginPath(); g.moveTo(b, d * 50); g.bezierCurveTo(8, d * 40, 10, d * 16, 0, 0); g.strokeStyle = '#4a2320'; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 3.8; g.stroke(); };
    for (const d of [-1, 1]) put(snap * 7, d * snap * 5, 1, () => half(d), d * snap * 0.55);
    if (snap < 0.05) { if (slack > 0.05) curve([b, -50], [b - 30 * slack, 26], [b, 50], '#fbf5e6', 1.5); else limb([[b, -50], [b - pull * 30, 0], [b, 50]], '#fbf5e6', 1.5); } else { curve([b, -50], [b - 22, -20], [b - 10, 4], '#fbf5e6', 1.5); curve([b, 50], [b - 20, 34], [b - 26, 48], '#fbf5e6', 1.5); }
    box(-4, -6, 8, 12, '#b8433a', 2);
  });
  const arrow = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[-24, 0], [22, 0]], '#8a5a34', 2.2); poly([[28, 0], [20, -3.4], [20, 3.4]], '#e6e2da'); poly([[-26, -3.6], [-17, 0], [-26, 3.6], [-22, 0]], '#d9583b'); }, rot);
  const puff = (x, y, k, c, d) => { for (const [u, v, r] of [[-34, 4, 17], [-12, -8, 24], [16, -5, 22], [38, 5, 15]]) oval(x + u * k, y + v * k + 5 * k, r * k * 1.2, r * k * 0.8, d); for (const [u, v, r] of [[-34, 4, 17], [-12, -8, 24], [16, -5, 22], [38, 5, 15]]) oval(x + u * k, y + v * k, r * k * 1.16, r * k * 0.76, c); };
  /** 站着不动的火苗 */
  const still = (x, y, h) => { for (const [q, c] of [[1, '#f0913a'], [0.74, '#ffd06e'], [0.44, '#fff6d6']]) { const H = h * q; g.beginPath(); g.moveTo(x, y - H); g.quadraticCurveTo(x + H * 0.42, y - H * 0.3, x, y); g.quadraticCurveTo(x - H * 0.42, y - H * 0.3, x, y - H); g.fillStyle = c; g.fill(); } };
  const cow = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -2]], '#cdbba3', 6); oval(0, -31, 28, 14, '#efe3cf'); limb([[24, -36], [32, -42]], '#efe3cf', 12); oval(35, -42, 10, 7.4, '#efe3cf'); limb([[30, -48], [26, -60]], '#8a6a4a', 2.6); limb([[36, -48], [41, -60]], '#8a6a4a', 2.6); limb([[-27, -36], [-33, -14]], '#cdbba3', 2.6); }, 0, f);
  /** 山路上的位置 */
  const PATH = [[-46, 238], [60, 226], [176, 216], [290, 194], [236, 166], [146, 144], [176, 114], [262, 96], [232, 68], [204, 46]];
  const on = (u) => { const t = cl(u) * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(t)), k = t - i; return [lerp(PATH[i][0], PATH[i + 1][0], k), lerp(PATH[i][1], PATH[i + 1][1], k)]; };
  const facing = (u) => (on(u + 0.02)[0] >= on(u - 0.005)[0] ? 1 : -1);

  const shop = ({ now, p }, q) => {
      const v = cam(p, now); wash(q ? ['#476a92', '#9cb7b4', '#f4d9a8'] : ['#1a1228', '#3c2232', '#7a3d34']); lens(v, 0.4, () => ridge(206, 30, q ? '#7ea08c' : '#33202e', 0.012, 2));
      lens(v, 1, () => {
        flat(230, q ? '#7f8f5e' : '#3d2a30');
        if (!q) {
          box(-60, 20, 14, 212, '#5a3a34'); box(306, 20, 14, 212, '#5a3a34'); box(-80, 10, 420, 14, '#6e4a3e'); box(24, 186, 62, 46, '#6f4038', 3); blaze(55, 188, 40, 34, now); for (const [x, h] of [[232, 40], [254, 30], [276, 46]]) { limb([[x, 26], [x, 26 + h]], '#8d8b94', 3); poly([[x - 7, 26 + h], [x + 7, 26 + h], [x, 40 + h]], '#8d8b94'); }
          const t = (((now * 0.8) % 1) + 1) % 1, hit = t < 0.55 ? Math.sin((t / 0.55) * Math.PI / 2) : 1 - ramp(t, 0.55, 0.68), hx = lerp(36, 22, hit), hy = lerp(-50, -98, hit);
          box(170, 214, 42, 18, '#6a4632', 2); poly([[162, 190], [226, 190], [212, 200], [204, 200], [208, 215], [174, 215], [178, 200], [168, 198]], '#6f7480'); limb([[163, 190], [225, 190]], '#a9afbb', 3); box(178, 184, 34, 5, '#ff9a4a', 1); glow(195, 186, 34, 0.6, '255,150,70');
          person('smith', 128, 232, { k: 1.06, lean: 0.16 + 0.1 * (1 - hit), nod: 0.15, h1: [hx + 4, hy], h2: [38, -40] });
          { const ax = 128 + (hx + 4) * 1.06, ay = 232 + hy * 1.06; put(ax, ay, 1, () => { limb([[-4, 0], [30, 0]], '#a9744a', 4); box(26, -11, 14, 23, '#8d929e', 2); }, lerp(0.12, -0.9, hit)); }
          if (t > 0.64) { const u = (t - 0.64) / 0.36; for (let n = 0; n < 12; n++) { const a = -Math.PI * (0.08 + 0.84 * RN[n]), r = 8 + u * (30 + RN[n + 20] * 34); oval(196 + Math.cos(a) * r, 184 + Math.sin(a) * r + u * u * 20, 1.9, 1.9, `rgba(255,214,130,${1 - u})`); } }
        } else {
          tree(470, 232, 1.7, '#4a8a5a', '#3a7048'); glow(516, 176, 58, 0.4, '255,240,200'); box(484, 224, 62, 8, '#c98a5a', 3); person('man', 512, 225, { sit: 1, seat: 11, legs: 'cross', nod: 0.08, breath: Math.sin(now * 1.1) * 0.6 });
          fade(1 - ramp(p.guests, 0, 0.4), () => { box(556, 226, 104, 7, '#8f3b38', 3); poly([[562, 227], [566, 212], [577, 205], [588, 213], [592, 227]], '#7a4f38'); oval(574, 215, 3, 2, '#91634a'); poly([[600, 227], [602, 214], [612, 209], [622, 215], [624, 227]], '#9aa0a8'); poly([[602, 214], [612, 209], [614, 218]], '#c3c8ce'); glow(644, 216, 28, 0.7, '255,214,110'); poly([[632, 227], [636, 213], [652, 213], [656, 227]], '#e9ae3c'); poly([[636, 213], [652, 213], [650, 218], [638, 218]], '#ffe08a'); });
          const c = p.guests; for (const [w, a, b, f, k] of [['woman2', 760, 604, -1, 0.96], ['thug', 830, 648, -1, 1.04], ['elder', 240, 412, 1, 0.98], ['king', 180, 372, 1, 1.02]]) if (c > 0.02) { const x = lerp(a, b, c); person(w, x, 233, { k, face: f, step: c < 0.97 ? now * 6 : null, h1: w === 'thug' ? [22, -84] : w === 'woman2' ? [28, -46] : w === 'elder' ? [24, -56] : [26, -72] }); if (w === 'thug') limb([[x - 23, 146], [x - 36, 108]], '#a0703f', 5); if (w === 'woman2') { oval(x - 28, 182, 9, 4.6, '#c98a3c'); oval(x - 30, 177, 4, 4, '#f2a03c'); oval(x - 24, 177, 4, 4, '#e8736a'); } }
        }
      });
    };
  return {
    field: (o) => S.field(o, { on: () => {
      const { now, p } = o;
      mind([172, 172], [330, 86], p.run, now);
      if (p.gust > 0.02) for (let n = 0; n < 34; n++) { const u = (((RN[n] + now * (0.4 + RN[n + 9] * 0.3)) % 1) + 1) % 1, x = -120 + u * 640, y = 96 + RN[n + 40] * 128 + Math.sin(u * 9 + n) * 7, a = p.gust * Math.sin(Math.PI * u); curve([x - 30 - RN[n] * 34, y + 4], [x - 14, y - 6], [x, y], `rgba(255,230,184,${0.8 * a})`, 1.7); oval(x + 4, y, 1.5, 1.5, `rgba(255,236,200,${0.9 * a})`); }
    } }),
    /** 一座山：有人一步步往上走，有人已经在山顶坐着。lives：同一条路，一世接一世往上 */
    climb({ s, now, p, B }) {
      const v = cam(p, now); wash(p.lives > 0.5 || B.p.lives ? ['#241d4c', '#6b4a80', '#e59a78', '#f8d190'] : ['#3a5488', '#8fa4b8', '#f3cf9a'], -140, 230);
      lens(v, 0.2, () => { glow(330, 90, 150, 0.6, '255,232,180'); if (B.p.lives) stars(0.4, now); }); lens(v, 0.4, () => { ridge(206, 60, B.p.lives ? '#5a4478' : '#7f95ab', 0.009, 1); ridge(222, 30, B.p.lives ? '#483768' : '#6a849a', 0.014, 3); });
      lens(v, 1, () => {
        const m = ['#4d6b66', '#5d7d72', '#6f8f7d'];
        poly([[-1500, 900], [-560, 250], [-230, 214], [-60, 178], [60, 104], [140, 74], [186, 46], [226, 46], [282, 76], [350, 124], [430, 186], [640, 222], [1000, 252], [1900, 900]], m[0]); poly([[186, 46], [226, 46], [282, 76], [350, 124], [430, 186], [330, 250], [300, 150], [250, 100]], '#41595a'); poly([[60, 104], [140, 74], [120, 130], [30, 190], [-60, 178]], m[1]);
        flat(244, '#526b4e'); for (const [x, y, k] of [[-190, 248, 0.9], [-250, 252, 1.2], [400, 250, 1.1], [470, 254, 1.3], [336, 246, 0.8]]) tree(x, y, k, '#3f7d57', '#326848');
        for (let n = 0; n < 60; n++) limb([on(n / 60), on((n + 1) / 60)], '#e6cc9b', lerp(13, 5, n / 60));
        const top = [206, 48]; glow(top[0], top[1] - 20, 62 + 30 * p.lives, 0.7, '255,238,190');
        if (p.lives < 0.5 && !B.p.lives) {
          person('monk', top[0], top[1], { k: 0.44, sit: 1, seat: 11, legs: 'cross' });
          const [x, y] = on(p.u); person('man', x, y, { k: lerp(0.62, 0.46, p.u), face: facing(p.u), lean: 0.16, step: p.u < B.p.u - 0.01 ? now * 6 : 0.6, h1: [22, -44] }); limb([[x + facing(p.u) * 13, y - 34], [x + facing(p.u) * 15, y]], '#7d4f33', 2);
        } else {
          const WHO = ['farmer', 'woman', 'king2', 'smith', 'priest', 'monk'], q = ramp(s, 0.4, 7.6) * WHO.length;
          WHO.forEach((w, i) => { const k = cl(q - i), u = lerp(i / WHO.length, (i + 1) / WHO.length, k), [x, y] = i === 5 && k > 0.98 ? top : on(u), here = q >= i && (q < i + 1 || i === 5);
            for (let n = 0; n < 6; n++) if (q > i + n / 6) { const [a, b] = on((i + n / 6) / WHO.length); oval(a, b - 2, 2.6, 2, '#fff0bd'); }
            if (q > i) { if (!here) glow(x, y - 12, 22, 0.6); fade(here ? 1 : 0.34, () => person(w, x, y, { k: lerp(0.64, 0.44, u), face: facing(u), sit: i === 5 ? ramp(k, 0.95, 1) : 0, seat: 11, legs: i === 5 && k > 0.95 ? 'cross' : 'front', step: here && k < 0.96 ? now * 6 : null, h1: i === 5 && k > 0.95 ? null : [20, -50] })); if (here && k < 0.96) oil(x + facing(u) * 12, y - 28, 0.55, now); } });
        }
        if (p.me > 0.02) fade(p.me, () => person('arjuna', -104, 246, { k: 0.86, nod: -0.32, lean: -0.05 }));
      });
    },
    /** 枯井：抓着绳子的人往上看，上面拉绳子的也是他 */
    well({ s, now, p, B }) {
      const look = B.at.startsWith('他抓住'), drop = look ? 0 : ramp(s, 4.6, 5.6), t = look ? ramp(s, 3, 5.6) : 0, v = look ? { cx: 200 - t * 56, cy: lerp(330, 84, t), z: lerp(1.6, 1.32, t) } : cam(p, now), y = lerp(404, 206, p.up) + drop * 130;
      wash(['#38598c', '#8fb0bd', '#f3d3a0'], -140, 160); lens(v, 0.4, () => ridge(128, 26, '#7c9aa0', 0.012, 2));
      lens(v, 1, () => {
        box(-1600, 130, 3600, 1500, '#6a4738'); for (let n = 0; n < 60; n++) oval(-420 + RN[n] * 1240, 150 + RN[n + 60] * 330, 5 + RN[n + 9] * 9, 3 + RN[n + 20] * 5, n % 2 ? '#5b3b30' : '#7a5442'); box(-1600, 126, 3600, 9, '#7f9a5a');
        box(148, 122, 104, 300, '#2a1c26'); for (let r = 0; r < 15; r++) for (const x of [140, 252]) { box(x - (r % 2) * 3, 124 + r * 20, 14, 18, r % 2 ? '#8f7a72' : '#a08a7e', 3); } box(140, 420, 126, 10, '#4a3430');
        { const q = g.createLinearGradient(0, 122, 0, 400); q.addColorStop(0, 'rgba(255,230,180,.4)'); q.addColorStop(1, 'rgba(255,230,180,0)'); g.fillStyle = q; g.fillRect(154, 122, 98, 290); }
        limb([[136, 126], [136, 24]], '#7d4f33', 6); limb([[264, 126], [264, 24]], '#7d4f33', 6); limb([[128, 26], [272, 26]], '#8f5c3c', 7); oval(204, 30, 9, 9, '#5a3628'); oval(204, 30, 4, 4, '#c98a3c');
        const pull = look ? 0.5 + 0.5 * Math.sin(now * 2) : drop > 0 ? 0 : 0.5 + 0.5 * Math.sin(now * 3), hx = 98, hy = 72 + pull * 6;
        // 井口的人
        person('man', 66, 128, { k: 1, lean: -0.12 - pull * 0.12, h1: drop > 0.05 ? [30, -78] : [hx - 66, hy - 128], h2: drop > 0.05 ? [24, -72] : [hx - 72, hy - 122] });
        const rope = '#e6c890'; if (drop > 0.02) { curve([204, 22], [178, 40 + 40 * drop], [150, 110], rope, 3); } else { limb([[hx - 6, hy + 5], [198, 23]], rope, 3); curve([hx - 5, hy + 5], [86, 118], [104, 126], rope, 3); }
        limb([[213, 30], [213, y - 84]], rope, 3); curve([213, y - 84], [216, y - 40], [210 + Math.sin(now * 1.5) * 3, y - 6], rope, 2.6);
        person('man', 196, y, { k: 0.98, nod: -0.42, lean: -0.04, h1: [17, -88], h2: [17, -74], step: !look && !drop ? now * 3 : null });
      });
    },
    /** 铁匠铺：锤子砸下来，铁砧不动；另一处一个人坐着，面前三样东西，后来各种人都来 */
    anvil: (o) => shop(o, false),
    sitter: (o) => shop(o, true),
    /** 林子里的空地：草、鹿皮、布，一层层铺好，坐上去；身边的小火慢慢熄了 */
    grove({ now, p }) {
      const v = cam(p, now); wash(['#2e5a6a', '#6fa08e', '#f1dca4']); lens(v, 0.3, () => { glow(210, 120, 190, 0.6, '255,244,200'); }); lens(v, 0.5, () => { ridge(204, 40, '#5b8c78', 0.012, 2); for (let n = -4; n < 12; n++) tree(n * 62 + RN[n + 9] * 24, 218, 0.9 + RN[n + 30] * 0.4, '#4b8468', '#3f735a'); });
      lens(v, 1, () => {
        flat(222, '#6d8f58'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000, y = 236 + RN[n + 40] * 60; limb([[x, y], [x + 3, y - 7]], '#86a868', 2); } tree(20, 236, 2, '#3f7d57', '#326848'); tree(392, 238, 2.2, '#3f7d57', '#326848');
        const a = ramp(p.lay, 0, 0.9), b = ramp(p.lay, 1, 1.9), c = ramp(p.lay, 2, 2.9);
        fade(a, () => put(208, 238 - (1 - a) * 40, 1, () => { for (let n = 0; n < 26; n++) limb([[-52 + n * 4, 2 - (n % 3) * 2], [-46 + n * 4 + (n % 5) * 2, -6 - (n % 4)]], n % 2 ? '#a9b85a' : '#8fa04a', 3); }));
        fade(b, () => put(208, 231 - (1 - b) * 46, 1, () => { poly([[-48, 2], [-52, -4], [-40, -5], [-20, -8], [22, -8], [42, -5], [54, -4], [48, 3], [0, 4]], '#b0713e'); for (let n = 0; n < 9; n++) oval(-34 + n * 8.4, -2 - (n % 2) * 2.4, 1.8, 1.2, '#f0dcb4'); }));
        fade(c, () => put(208, 224 - (1 - c) * 50, 1, () => { box(-36, -5, 72, 8, '#f3ead9', 3); limb([[-34, -1], [34, -1]], '#d9853f', 1.8); }));
        const sit = ramp(p.sit, 0.35, 0.8), laid = cl(p.lay / 3);
        fade(1 - ramp(p.sit, 0.1, 0.45), () => person('man', 140, 238, { lean: 0.62, nod: 0.3, h1: [46, -38 + Math.sin(laid * TAU * 1.5) * 10], h2: [42, -34 + Math.sin(laid * TAU * 1.5) * 10] }));
        if (sit > 0) { glow(208, 176, 62, 0.45 * sit, '255,244,206'); fade(sit, () => person('man', 206, 221, { sit: 1, seat: 11, legs: 'cross', nod: 0.12, breath: Math.sin(now * 1.1) * 0.7 })); }
        const f = p.fire, burn = ramp(p.sit, 0.6, 1); if (burn > 0.02) fade(burn, () => { for (const [u, r] of [[-9, 0.24], [9, -0.24], [0, 0]]) put(288 + u, 236, 1, () => box(-15, -4, 30, 7, '#6a4030', 3), r); if (f > 0.04) blaze(288, 234, 28 * f, 32 * f, now); for (let n = 0; n < 5; n++) { const u = (((now * 0.18 + n / 5) % 1) + 1) % 1; oval(288 + Math.sin(u * 6 + n) * (2 + u * 7), 230 - u * 60, 2 + u * 4, 2 + u * 4, `rgba(236,232,224,${0.42 * (1 - f) * (1 - u)})`); } });
      });
    },
    /** 吃撑的、睡不醒的、整夜不睡的、饿瘦了的 */
    meals({ now, p }) {
      const v = cam(p, now); wash(['#1f2350', '#574878', '#c98074']); lens(v, 0.2, () => stars(0.5, now)); lens(v, 0.45, () => ridge(206, 34, '#4a3a62', 0.012, 4));
      lens(v, 1, () => {
        flat(230, '#4c5146'); tree(500, 236, 1.6, '#4b6a52', '#3b5644'); tree(-70, 236, 1.4, '#4b6a52', '#3b5644'); tree(252, 232, 1.2, '#4b6a52', '#3b5644');
        // 吃撑的
        put(30, 234, 1, () => { g.scale(1.42, 1); person('king', 0, 0, { sit: 1, seat: 12, lean: -0.16, nod: -0.05, h1: [12, -58 + Math.sin(now * 2) * 3] }); oval(8, -28, 13, 13, '#7d3f63'); });
        box(76, 222, 62, 10, '#8a5a3a', 3); for (const [x, y, r, c] of [[88, 216, 8, '#e8b04c'], [104, 215, 9, '#d9713f'], [121, 216, 8, '#e8b04c'], [96, 203, 8, '#c94a4c'], [112, 202, 8, '#e8b04c'], [104, 191, 7, '#d9713f']]) { oval(x, y, r, r * 0.86, c); oval(x - 2, y - 3, r * 0.3, r * 0.2, 'rgba(255,255,255,.35)'); }
        // 睡不醒的
        box(158, 230, 118, 7, '#8f3b38', 3); put(170, 226, 0.92, () => person('farmer', 0, 0, { breath: Math.sin(now * 1.2) * 1.2 }), Math.PI / 2); box(258, 216, 26, 13, '#e9dcc0', 6);
        // 整夜不睡的
        person('priest', 326, 236, { sit: 1, seat: 11, legs: 'cross', nod: 0.35 + 0.14 * Math.sin(now * 0.9), lean: 0.16 }); oil(364, 236, 1.2, now);
        // 一口不吃的
        glow(452, 190, 60, 0.3, '255,214,160'); put(448, 236, 1, () => { g.scale(0.66, 1); person('hermit', 0, 0, { sit: 1, seat: 11, legs: 'cross', nod: 0.2, lean: 0.12, breath: Math.sin(now) * 0.4 }); }); for (let n = 0; n < 4; n++) limb([[444, 194 + n * 5], [454, 193 + n * 5]], '#6b452e', 1.3); poly([[484, 224], [510, 224], [504, 236], [490, 236]], '#7a5a44'); oval(497, 224, 13, 3.4, '#3a2a28');
      });
    },
    /** 学箭：老师托着他的胳膊；射偏了再射；弦太松、弦太紧 */
    range({ s, now, p, B }) {
      const v = cam(p, now); wash(['#4a78a4', '#a8c4b8', '#f8dfa8']); lens(v, 0.3, () => { glow(340, 90, 130, 0.6, '255,244,200'); puff(80, 66, 0.9, '#f8efdc', '#e6d6bc'); puff(350, 40, 0.7, '#f8efdc', '#e6d6bc'); }); lens(v, 0.5, () => ridge(204, 30, '#86a886', 0.012, 2));
      const strings = B.at.startsWith('弦太松'), again = B.at.startsWith('射偏');
      lens(v, 1, () => {
        flat(228, '#a3a866'); for (let n = 0; n < 40; n++) limb([[-300 + RN[n] * 1000, 240 + RN[n + 40] * 60], [-297 + RN[n] * 1000, 232 + RN[n + 40] * 60]], '#8c9455', 2); tree(-40, 232, 1.7, '#5a9460', '#487c50'); tree(520, 232, 1.5, '#5a9460', '#487c50');
        // 草扎的靶
        limb([[424, 234], [424, 190]], '#7d4f33', 6); box(400, 136, 48, 62, '#d8b35e', 8); for (let n = 0; n < 6; n++) limb([[405 + n * 7.6, 140], [405 + n * 7.6, 194]], '#b8923f', 1.6); for (const y of [150, 184]) limb([[400, y], [448, y]], '#8a5a34', 3); box(414, 158, 20, 18, '#c2413c', 2);
        const X = 116, k = 0.82, Y = 236;
        if (strings) {
          const slack = 1 - ramp(s, 3.2, 3.8), tight = ramp(s, 3.8, 6), snap = ramp(s, 6.3, 6.6), shake = tight > 0.4 && snap < 0.1 ? Math.sin(now * 40) * 0.9 : 0, by = Y - 60 * k, bx = X + 36 * k + shake;
          person('boy', X, Y, { k, h1: [36, -60], h2: snap > 0.3 ? [8, -62] : [lerp(16, 4, tight), -60], lean: snap * -0.2, nod: snap ? 0.05 : 0.02 }); longbow(bx, by, 88, tight * 1.05, slack, snap);
          const f = ramp(s, 1.2, 2.4); if (slack > 0.3) arrow(X + 34 + f * 34, by + f * f * 58, f * 0.75, 0.9); else if (snap < 0.1) arrow(bx + 4 - tight * 26, by, 0, 0.9);
        } else {
          const T = 2.6, i = Math.floor(s / T), t = again ? s - i * T : 0, pull = again ? ramp(t, 0.1, 1) * (1 - ramp(t, 1.05, 1.15)) : p.pull * (0.8 + 0.06 * Math.sin(now * 2)), by = Y - 60 * k, bx = X + 36 * k;
          if (p.teach > 0.02) fade(p.teach, () => person('drona', 72, 238, { k: 1.06, lean: 0.24, nod: 0.18, h1: [64, -52], h2: [40, -58] }));
          person('boy', X, Y, { k, h1: [36, -60], h2: [lerp(20, -4, pull), -61], lean: -0.03 }); longbow(bx, by, 88, pull);
          if (p.teach > 0.02) fade(p.teach, () => { limb([[92, 183], [118, 189], [134, 184]], '#d9d2c2', 7.4); oval(135, 184, 4.6, 4.2, '#a8714a'); });
          const nock = bx + 4 - pull * 30;
          if (!again || t < 1.05) arrow(nock + 6, by, 0, 0.9);
          if (again) {
            const HIT = [[330, 232, 0.9], [396, 226, 0.7], [418, 167, 0]];
            for (let n = 0; n <= Math.min(2, i); n++) { const w = n < i ? 1 : ramp(t, 1.08, 1.75), [ex, ey, r] = HIT[n]; if (w > 0) arrow(lerp(nock, ex, w), lerp(by, ey, w) - Math.sin(Math.PI * w) * 26, lerp(-0.12, r, w), 0.9); }
          }
        }
        if (p.mind > 0.02) mind([-60, 60], [176, 128], p.mind, now);
      });
    },
    /** 夜里的一间小屋，外面刮大风，屋里的灯一动不动 */
    lamp({ now, p }) {
      const v = cam(p, now); wash(['#0b0e26', '#1a2148', '#343a66']); lens(v, 0.4, () => ridge(212, 40, '#1b2145', 0.012, 2));
      const sway = 0.34 + 0.08 * Math.sin(now * 2.3) + 0.04 * Math.sin(now * 5.1);
      lens(v, 1, () => {
        flat(232, '#232a44');
        for (const [x, k] of [[-10, 1.5], [-120, 1.7], [402, 1.6], [500, 1.4]]) put(x, 238, k, () => { for (let n = 0; n < 7; n++) { const a = (n / 6) * sway, b = ((n + 1) / 6) * sway; limb([[Math.sin(a) * n * 11, -n * 10], [Math.sin(b) * (n + 1) * 11, -(n + 1) * 10]], '#2e2838', 9 - n * 0.8); } const tx = Math.sin(sway * 1.16) * 82, ty = -72; for (const [u, w, r, c] of [[-20, 4, 17, '#22473f'], [2, -10, 22, '#2a5549'], [24, 2, 18, '#22473f'], [42, 12, 12, '#2a5549']]) oval(tx + u + Math.sin(now * 6 + u) * 1.6, ty + w, r * 1.3, r * 0.8, c, 0.25); });
        // 屋子剖开来看
        poly([[84, 86], [204, 22], [324, 86]], '#4a3140'); limb([[84, 86], [204, 22], [324, 86]], '#75505a', 6); box(100, 84, 208, 150, '#5d3c3a'); box(110, 92, 188, 142, '#7a4a3c'); { const q = g.createRadialGradient(232, 176, 6, 232, 176, 150); q.addColorStop(0, 'rgba(255,206,120,.75)'); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(110, 92, 188, 142); }
        box(126, 112, 40, 40, '#1a2148', 3); limb([[146, 112], [146, 152]], '#4a3140', 3); limb([[126, 132], [166, 132]], '#4a3140', 3); box(100, 230, 208, 8, '#4a3140');
        // 灯
        box(216, 206, 32, 26, '#5a352e', 2); box(211, 202, 42, 6, '#8f5c3c', 2); poly([[218, 194], [248, 193], [241, 203], [225, 203]], '#c07a45'); limb([[218, 194], [248, 193]], '#f0b451', 1.8); glow(232, 184, 46, 0.85); still(232, 195, 25);
        if (p.man > 0.02) fade(p.man, () => { person('man', 158, 231, { sit: 1, seat: 11, legs: 'cross', nod: 0.08, breath: 0 }); glow(158, 194, 36, 0.8); still(158, 202, 15); });
        for (let n = 0; n < 26; n++) { const u = (((RN[n] + now * (0.5 + RN[n + 7] * 0.3)) % 1) + 1) % 1, x = -330 + u * 1080, y = -40 + RN[n + 50] * 270; if (x > 70 && x < 350 && y > 10) continue; curve([x - 46, y + 5], [x - 20, y - 8], [x, y], `rgba(190,206,240,${0.42 * Math.sin(Math.PI * u)})`, 1.8); if (n % 4 === 0) oval(x + 5, y, 4, 1.8, '#5b7a5c', now * 4 + n); }
      });
    },
    /** 今天晚上的营地：有几堆火边上没有人 */
    night({ now, p }) {
      const v = cam(p, now); wash(['#0a0c22', '#191d44', '#3b3158']); lens(v, 0.2, () => stars(0.9, now)); lens(v, 0.45, () => { ridge(200, 26, '#1c1d40', 0.012, 2); for (let n = -6; n < 14; n++) { const x = n * 58 + 14; poly([[x - 26, 206], [x, 172], [x + 26, 206]], n % 2 ? '#30305c' : '#2a2a52'); limb([[x, 172], [x, 160]], '#544f80', 1.6); } });
      lens(v, 1, () => {
        flat(212, '#262343');
        const F = [[60, 236, 0, 'king2', 'man'], [170, 224, 1, 'farmer', 'king'], [292, 236, 0.4, 'man', 'king2'], [390, 222, 1, 'king', 'smith'], [-70, 224, 1, 'smith', 'man'], [500, 238, 0, 'farmer', 'king2']];
        for (const [x, y, lost, a, b] of F) {
          const away = 1 - (lost > 0.9 ? ramp(p.gone, 0.25, 0.95) : 0), h = lerp(12, 30, away); oval(x, y + 1, 48, 7, 'rgba(255,170,90,.12)'); for (const [u, r] of [[-7, 0.2], [7, -0.2]]) put(x + u, y, 1, () => box(-13, -3, 26, 6, '#5a3a34', 3), r); blaze(x, y - 1, 24, h, now + x);
          fade(away, () => { person(a, x - 40, y + 3, { k: 0.72, sit: 1, seat: 11, legs: 'cross', nod: 0.2, h1: [22, -32] }); if (lost !== 0.4) person(b, x + 40, y + 3, { k: 0.72, face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.12 }); });
          if (away < 0.5) fade(1 - away * 2, () => { oval(x - 38, y + 4, 11, 3.6, '#8d5a34'); limb([[x + 34, y + 3], [x + 54, y - 3]], '#8d8b94', 2.4); });
        }
        mind([-160, 60], [226, 142], cl(p.gone * 1.4), now);
      });
    },
    /** 赶牛的、抱孩子的、树上的鸟，心里是同一点光；路边有人替孩子拔刺 */
    beings({ now, p }) {
      const v = cam(p, now), A = p.all; wash([`rgb(${lerp(62, 40, A)},${lerp(104, 74, A)},${lerp(150, 150, A)})`, `rgb(${lerp(150, 120, A)},${lerp(186, 170, A)},${lerp(180, 220, A)})`, '#f8e0b0']); lens(v, 0.2, () => { glow(200, 96, 210, 0.5 + 0.5 * A, `${Math.round(lerp(255, 190, A))},${Math.round(lerp(240, 224, A))},${Math.round(lerp(200, 255, A))}`); }); lens(v, 0.42, () => { ridge(196, 44, '#7fa5a0', 0.01, 2); ridge(210, 22, '#6c9684', 0.016, 1); });
      lens(v, 1, () => {
        flat(228, '#7b9a58'); poly([[540, 244], [1000, 244], [1200, 420], [420, 420]], '#c9a876'); tree(388, 236, 1.9, '#4a8a5a', '#3a7048'); tree(-170, 236, 1.6, '#4a8a5a', '#3a7048'); hut(200, 230, 0.9, 0.6); tree(860, 236, 1.8, '#4a8a5a', '#3a7048');
        const soul = (x, y, n = 0) => { const a = p.on * (0.86 + 0.14 * Math.sin(now * 1.6)); if (a > 0.02) { glow(x, y, 32 + 22 * A, a); oval(x, y, 3.6, 5.6, `rgba(255,246,208,${a})`); } };
        cow(92, 238, 1.05); person('farmer', 30, 238, { h1: [26, -44], step: 0.4 }); limb([[54, 236], [58, 158]], '#c9975a', 3);
        person('woman', 252, 238, { lean: 0.06, nod: 0.24, h1: [22, -56], h2: [20, -46] }); put(270, 190, 0.44, () => person('kid', 0, 0, { sit: 1, seat: 4, face: -1 })); limb([[256, 178], [268, 188], [280, 184]], LOOK.boy.skin, 5);
        // 鸟
        limb([[388, 150], [326, 138]], '#5d3d33', 5); put(338, 134, 1.2, () => { const t = Math.sin(now * 3) * 1.2; poly([[8, -8], [26, -2 + t], [22, 3 + t]], '#2f6f9e'); oval(0, -8, 12, 8, '#3f8fbe', 0.2); oval(-9, -15, 6, 5.6, '#3f8fbe'); poly([[-14, -16], [-21, -13], [-14, -12]], '#f0b451'); oval(0, -5, 7, 4.4, '#e9a070'); limb([[-2, 0], [-2, 5]], '#5a3628', 1.5); limb([[3, 0], [3, 5]], '#5a3628', 1.5); });
        soul(34, 196); soul(96, 206); soul(256, 192); soul(266, 180); soul(338, 126);
        if (A > 0.02) for (let n = 0; n < 46; n++) { const x = -300 + RN[n] * 1000, y = 40 + RN[n + 60] * 230, a = A * (0.45 + 0.4 * Math.sin(now * 1.3 + n * 2)); oval(x, y, 2.4, 2.4, `rgba(255,250,220,${cl(a)})`); }
        // 脚上扎了刺
        box(676, 220, 44, 18, '#93806c', 6); person('child', 694, 238, { k: 0.72, face: -1, sit: 1, seat: 24, lean: -0.05, nod: 0.25, h1: [6, -34], h2: [2, -34] }); person('man', 626, 240, { k: 0.98, sit: 0.75, seat: 18, lean: 0.5, nod: 0.26, h1: [45, -6], h2: [40, -4] }); { const u = 0.5 + 0.5 * Math.sin(now * 1.4); limb([[670, 236 - u * 7], [677, 227 - u * 7]], '#2a1812', 2.2); }
      });
    },
    /** 天上：左右两大片云，中间那一小片被风撕开 */
    cloud({ now, p }) {
      const v = cam(p, now), t = p.tear; wash(['#3a4f8c', '#8f86ac', '#eab08e', '#f9d59a'], -140, 260);
      lens(v, 0.5, () => { for (const [x, y, k] of [[-160, 210, 1.5], [60, 232, 1.3], [320, 236, 1.5], [560, 206, 1.7]]) puff(x, y, k, '#e6b09c', '#cf9490'); });
      lens(v, 1, () => {
        const d = Math.sin(now * 0.3) * 4; for (const [x, y, k] of [[-190, 96, 1.9], [-70, 122, 1.5], [-20, 92, 1.15], [-150, 40, 1.3]]) puff(x + d, y, k, '#f7e6d2', '#d9b8b4'); for (const [x, y, k] of [[590, 90, 1.9], [470, 126, 1.5], [420, 92, 1.15], [560, 30, 1.3]]) puff(x + d, y, k, '#f7e6d2', '#d9b8b4');
        const out = 1 - ramp(t, 0.78, 1), w = ramp(t, 0.1, 0.9);
        const BITS = [[-30, 3, 15, -1.2, 0.1], [-16, -8, 19, -0.7, -0.7], [2, -10, 21, 0.1, -0.9], [18, -5, 18, 0.8, -0.5], [32, 4, 14, 1.3, 0.2], [-8, 5, 17, -0.4, 0.7], [12, 6, 16, 0.6, 0.8]];
        for (const pass of [0, 1]) BITS.forEach(([u, y, r, dx, dy], n) => fade(out * (1 - w * 0.25), () => { for (let m = -1; m <= 1; m++) oval(200 + u + dx * w * 44 + w * 14 + m * r * 0.95 * w, 104 + y + dy * w * 20 + (pass ? 0 : 5 - 3 * w) + m * 3.4 * w * (n % 2 ? 1 : -1), r * lerp(1.25, m ? 0.62 : 0.95, w), r * lerp(0.86, m ? 0.13 : 0.3, w), pass ? '#fff6e6' : '#dcbcb8', dy * w * 0.25 - m * 0.16 * w); }));
        for (let n = 0; n < 12; n++) { const u = (((now * 0.35 + n / 12) % 1) + 1) % 1, a = Math.sin(Math.PI * u) * (0.25 + 0.4 * Math.sin(Math.PI * cl(t))), x = 40 + u * 330, y = 66 + RN[n] * 80; curve([x - 34, y + 3], [x - 14, y - 6], [x, y], `rgba(255,246,226,${a})`, 1.6); }
      });
    },
    /** 从行善者的世界往下，落到一户人家；院子里孩子追球，有一个走到树下坐好 */
    house({ s, now, p, B }) {
      const v = cam(p, now), high = cl((60 - p.cy) / 420); wash(['#4a78a4', '#a8c4b8', '#f8dfa8']); fade(high, () => wash(['#5a4a9a', '#c79ac0', '#ffe2ac'], -100, 240));
      lens(v, 0.3, () => { glow(230, 60, 170, 0.6, '255,246,206'); if (high > 0.5) stars(0.4, now); });
      lens(v, 1, () => {
        // 上面
        glow(200, -520, 230, 0.7, '255,244,200'); for (const x of [96, 300]) { box(x, -560, 13, 168, '#f6dfae'); box(x - 6, -566, 25, 9, '#e9b95e'); box(x - 6, -398, 25, 9, '#e9b95e'); } for (const [x, w, m] of [[102, 34, 3], [306, 34, 3], [204, 70, 5]]) { for (let n = 0; n < m; n++) { const k = w * (1 - n / (m + 0.6)); box(x - k, -582 - n * 12, k * 2, 12, n % 2 ? '#e5b557' : '#f0c56e', 3); limb([[x - k + 2, -582 - n * 12], [x + k - 2, -582 - n * 12]], '#fff0c4', 1.6); } poly([[x - 6, -582 - (m - 1) * 12], [x, -600 - (m - 1) * 12], [x + 6, -582 - (m - 1) * 12]], '#fff0c4'); } box(68, -572, 272, 10, '#e9b95e', 3);
        for (const [x, y, k] of [[-120, -362, 1.9], [40, -350, 1.7], [200, -346, 1.8], [360, -352, 1.7], [520, -362, 1.9]]) puff(x + Math.sin(now * 0.4 + x) * 4, y, k, '#fff3dc', '#e8c4c4');
        if (high > 0.02) { person('elder', 140, -388, { k: 0.96, h1: [26, -48] }); person('woman2', 268, -388, { k: 0.94, face: -1, h1: [26, -46] }); person('man', 204, -386, { rim: 1, rimC: '255,240,190', nod: -0.05 }); }
        for (const [x, y, k] of [[-40, -190, 1.3], [430, -150, 1.5], [60, -60, 1], [340, -20, 1.1]]) puff(x, y, k, '#f8efdc', '#e6d6bc');
        // 院子
        ridgeNear(); flat(230, '#a9a56a');
        box(20, 112, 170, 120, '#e2b98a'); box(8, 100, 194, 14, '#b8653f'); poly([[8, 100], [32, 70], [178, 70], [202, 100]], '#c9774a'); for (let n = 0; n < 10; n++) limb([[14 + n * 20, 100], [36 + n * 15.4, 72]], '#a85a38', 2); box(130, 156, 40, 76, '#5a352e', 3); box(134, 160, 32, 72, '#3a242a', 2); box(46, 140, 46, 40, '#5a352e', 3); box(50, 144, 38, 32, '#ffcf7e', 2); limb([[69, 144], [69, 176]], '#5a352e', 3); limb([[20, 206], [130, 206]], '#c99a68', 3); for (const x of [32, 56]) { oval(x, 222, 11, 12, '#b8653f'); box(x - 6, 206, 12, 6, '#8f4a30', 2); }
        const kids = B.at.startsWith('院子') || B.at.startsWith('他走到'), calm = B.p.calm;
        tree(396, 236, 2.05, '#4f9460', '#3f7c50');
        if (!kids) { const u = ramp(s, 0.6, 4.6), y = lerp(-420, 160, u), x = lerp(204, 69, ramp(u, 0.5, 1)); if (p.born > 0.02) { limb([[x + (1 - u) * 6, y - 70 * (1 - u)], [x, y]], 'rgba(255,240,190,.6)', 4); glow(x, y, 46, 0.95); oval(x, y, 6, 6, '#fffbe6'); } glow(69, 160, 60, 0.8 * ramp(s, 4.4, 5.6)); } else {
          person('woman', 154, 234, { k: 0.96, h1: calm ? [10, -66] : [12, -44], nod: 0.06, a: 1 });
          const t = now * 1.2, bx = 244 + Math.sin(t) * 34; oval(bx + 22 * Math.sign(Math.cos(t) || 1), 236 - Math.abs(Math.sin(now * 4)) * 24, 7, 7, '#c2413c'); oval(bx + 22 * Math.sign(Math.cos(t) || 1), 236 - Math.abs(Math.sin(now * 4)) * 24, 7, 2, '#f0b451');
          [['child', 0], ['boy', -30]].forEach(([w, o], i) => person(w, bx + o * (Math.cos(t) > 0 ? 1 : -1), 240 + i * 4, { k: 0.66, face: Math.cos(t) > 0 ? 1 : -1, lean: 0.2, step: now * 9 + i * 2, h1: [22, -52] }));
          const go = calm ? ramp(s, 0.5, 3) : 0, stop = calm ? 1 : ramp(s, 3.6, 4.4), x0 = calm ? 318 : lerp(272, 318, ramp(s, 0, 3.8)), x = lerp(x0, 372, go), sit = calm ? ramp(s, 3, 3.9) : 0;
          if (sit > 0) glow(372, 204, 46, 0.55 * sit, '255,240,190'); person('kid', x, 240, { k: 0.7, face: sit > 0.1 ? -1 : 1, sit, seat: 11, legs: sit > 0.6 ? 'cross' : 'front', nod: 0.1 * sit, step: stop > 0.95 && (go === 0 || go === 1) ? null : now * 7, h1: sit > 0.5 ? null : [14, -42] });
        }
      });
      function ridgeNear() { ridge(214, 44, '#86a886', 0.011, 2); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
