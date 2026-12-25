// 《创世记》第 28 章，「讲成故事」的写法：雅各一个人离开家，枕着一块石头，梦见通天的梯子；醒来立起那块石头，许了一个「如果」。
// 梯子上的使者只是上下移动的光；上帝只有光和声音（above）。镜头：p 里的 cx、cy、z，梯子那几刻 cy 会一直往上到天里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';

const START = {
  tent: { cx: 220, cy: 140, z: 1, vx: 400, vs: 0, vl: 0, il: 0, bless: 0, touch: 0 },
  leave: { cx: 120, cy: 140, z: 1, x: 130 },
  slope: { cx: 200, cy: 130, z: 0.8, jx: 210, nod: 0 },
  wives: { cx: 200, cy: 145, z: 1.1 },
  ishmael: { cx: 220, cy: 140, z: 0.9, x: 40 },
  road: { cx: 120, cy: 140, z: 0.85, x: 20 },
  place: { cx: 200, cy: 130, z: 0.8, night: 0, dawn: 0, lad: 0, voice: 0, x: 30, up: 0, oil: 0, hug: 0, wrap: 0, look: 0 },
  homes: { cx: 200, cy: 140, z: 1 },
  land: { cx: 200, cy: 170, z: 1.5, sp: 0, fam: 0 },
  back: { cx: 200, cy: 130, z: 1.2, x: 70 },
  needs: { cx: 200, cy: 170, z: 1.4 },
  crest: { cx: 230, cy: 150, z: 1.5, x: 250 },
  well: { cx: 170, cy: 130, z: 0.75 },
};
/** 同 people.js 的 chain，但离开再回到同一个布景时，人留在上次的地方（给这一回另起一个名字「布景~次数」，起始样子 = 上次离开时） */
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['上一次进来，他穿着哥哥的衣服', 'tent', 7, { vx: 260, cx: 210, cy: 146, z: 1.25 }],
  ['你不要娶迦南的女子作妻子', 'tent', 8, { vx: 214, vs: 1, cx: 172, cy: 162, z: 1.7, talk: 1 }],
  ['愿他把亚伯拉罕的福赐给你', 'tent', 7, { vx: 200, vl: 0.42, il: 0.36, bless: 1, talk: 0, cx: 166, cy: 172, z: 2.3 }],
  ['老人知道面前的人是谁', 'tent', 6, { vx: 212, vl: 0.12, il: 0.14, bless: 0, touch: 1, cx: 176, cy: 186, z: 3 }],
  ['雅各拄着一根杖上路了', 'leave', 8, { x: 290, cx: 240, cy: 142, z: 1.05 }],
  ['弟弟一个人走远了', 'slope', 7, { jx: 330, cx: 210, cy: 138, z: 1.05 }],
  ['他自己的两个妻子', 'wives', 7, { cx: 214, cy: 154, z: 1.55 }],
  ['父亲一直不喜欢她们', 'slope', 6, { jx: 372, nod: 0.3, cx: 126, cy: 148, z: 2.3 }],
  ['又娶了一个妻子', 'ishmael', 8, { x: 176, cx: 226, cy: 152, z: 1.35 }],
  ['一直往北走', 'road', 7, { x: 190, cx: 200, cy: 134, z: 0.9 }],
  ['就回头看', 'road', 7, { x: 232, cx: 220, cy: 154, z: 2, turn: 1 }],
  ['这一天，太阳落了', 'place', 7, { x: 170, cx: 190, cy: 128, z: 0.85, night: 0.35, pose: 'walk' }],
  ['他在地上摸到一块石头', 'place', 6, { x: 172, cx: 146, cy: 186, z: 2, night: 0.7, pose: 'feel' }],
  ['母亲就在旁边那一顶', 'homes', 7, { cx: 214, cy: 156, z: 1.5 }],
  ['雅各把外衣裹紧', 'place', 7, { x: 168, night: 1, cx: 160, cy: 196, z: 2.2, pose: 'sit', wrap: 1 }],
  ['他躺下，睡着了', 'place', 6, { cx: 176, cy: 190, z: 1.7, pose: 'lie', wrap: 0 }],
  ['有一道梯子立在地上', 'place', 8, { lad: 1, cx: 226, cy: 120, z: 0.95 }],
  ['看不到头。它的顶直通到天', 'place', 8, { cx: 300, cy: -330, z: 1 }],
  ['梯子上一直有光在动', 'place', 8, { cx: 292, cy: 66, z: 1.7 }],
  ['有声音从梯子上面传下来', 'place', 8, { cx: 262, cy: -40, z: 0.72, voice: 1 }],
  ['他在父亲面前说的那句假话', 'place', 7, { cx: 142, cy: 212, z: 3, voice: 0.6 }],
  ['声音一个字也没有提', 'place', 6, { cx: 206, cy: 130, z: 0.95, voice: 0.85 }],
  ['只有一个人躺下那么大', 'place', 7, { cx: 180, cy: 206, z: 2, voice: 0.7, plot: 1 }],
  ['像地上的尘土那样多', 'land', 8, { sp: 1, cx: 200, cy: 128, z: 0.85 }],
  ['地上所有的家族都要', 'land', 8, { fam: 1, cx: 220, cy: 150, z: 1.15 }],
  ['无论你往哪里去，我都要保护你', 'place', 7, { cx: 236, cy: 90, z: 0.8, voice: 1, plot: 0 }],
  ['母亲说过，只是去住些日子', 'back', 8, { x: 236, cx: 226, cy: 146, z: 1 }],
  ['「我不会离开你，」那声音说', 'place', 7, { cx: 168, cy: 188, z: 1.9, voice: 1 }],
  ['雅各一下子坐起来', 'place', 5, { cx: 182, cy: 176, z: 1.6, lad: 0, voice: 0, pose: 'wake' }],
  ['我竟不知道', 'place', 6, { cx: 182, cy: 188, z: 2.5, look: 0.6 }],
  ['现在他连脚都不敢乱放', 'place', 7, { x: 196, cx: 200, cy: 118, z: 0.75, pose: 'stand', look: 0 }],
  ['是天的门', 'place', 7, { x: 196, cx: 216, cy: 150, z: 1.35, pose: 'gaze', look: 1 }],
  ['他抱起那块石头', 'place', 8, { x: 146, up: 1, hug: 1, dawn: 0.7, cx: 140, cy: 176, z: 1.7, pose: 'lift', look: 0 }],
  ['从石头顶上浇下去', 'place', 8, { oil: 1, hug: 0, x: 150, dawn: 0.9, cx: 122, cy: 188, z: 2.7, pose: 'pour' }],
  ['他给这地方起名叫伯特利', 'place', 7, { x: 170, dawn: 1, cx: 190, cy: 124, z: 0.8, pose: 'stand' }],
  ['头两个字，是「如果」', 'place', 6, { x: 162, cx: 146, cy: 184, z: 2.2, pose: 'vow' }],
  ['给我饭吃，给我衣服穿', 'needs', 8, { cx: 200, cy: 206, z: 2.1 }],
  ['他开口要的是饭', 'needs', 7, { cx: 236, cy: 140, z: 0.95 }],
  ['我一定把十分之一献给你', 'place', 7, { x: 154, cx: 150, cy: 150, z: 1.3, pose: 'hand' }],
  ['走到坡顶', 'crest', 8, { x: 270, cx: 206, cy: 142, z: 1.05 }],
  ['他会走到一口井边', 'well', 8, { cx: 214, cy: 164, z: 1.35 }],
]);

const base = (K) => {
  const { g } = K, S = bibleStage(K, { ishmael: { ...FOLK.jacob, skin: '#9a623f', hair: '#1d1518', beard: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a' } }), { poly, limb, box, oval, glow, fade, put, lens, wash, person, cam, flat, sky, tent, sheep, jar, rock, bush, ridge, palm, above, staff, blaze } = S;
  const fr = (x) => ((x % 1) + 1) % 1;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  const cushion = (x, y, w, c) => { box(x, y, w, 12, c, 6); limb([[x + 6, y + 3], [x + w - 6, y + 3]], 'rgba(255,240,210,.35)', 1.6); };
  /** 走路的雅各，手里一根杖，背后一个小包 */
  const trek = (x, y, k, f, step, o = {}) => { put(x, y, k, () => { limb([[-11, -76], [6, -50]], '#7a5a3a', 2.4); oval(-14, -62, 9, 11, '#9a7a4a'); limb([[-19, -66], [-9, -66]], '#6b4a30', 2); }, 0, f); person('jacob', x, y, { k, face: f, step, h1: [22, -54], ...o }); put(x, y, k, () => limb([[22, -84], [24 + (step === null ? 0 : Math.sin(step) * 3), 0]], '#7a4f2e', 3.2), 0, f); };
  const pathway = (pts, w, c) => { g.beginPath(); g.moveTo(...pts[0]); g.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
  const speck = (n, y0, h, c) => { for (let k = 0; k < n; k++) oval(-700 + RN[k] * 1700, y0 + RN[k + 50] * h, 8, 1.6, c); };

  // ── 过夜的地方 ──
  /** 那块石头，底的中点在 (x, y)：up 0 平放 1 立着；oil 油往下流 */
  const slab = (x, y, up, oil, warm) => put(x, y, 1, () => {
    const c = warm > 0.5 ? '#94806f' : '#8f8494', d = warm > 0.5 ? '#6f5d52' : '#6c6378';
    put(lerp(0, 0, up), lerp(-9, -25, up), 1, () => { poly([[-25, -6], [-17, -10], [6, -10], [21, -8], [26, 1], [22, 8], [-4, 10], [-22, 8]], c); poly([[-22, 8], [-25, -6], [-19, 0], [4, 3], [26, 1], [22, 8], [-4, 10]], d); }, -Math.PI / 2 * up);
    if (up > 0.6) { fade((up - 0.6) * 2.5, () => { oval(-13, -1, 9, 5, d); oval(13, 0, 10, 5, d); oval(2, 1, 9, 4, '#a58c74'); }); }
    if (oil > 0.02) { glow(0, -44, 40, 0.3 * oil, '255,214,130'); for (const [u, l, w] of [[-5, 22, 1.8], [-1, 38, 2.4], [4, 15, 1.6], [6, 29, 1.8]]) limb([[u * 0.7, -47], [u, -42], [u * 1.15 + 0.8, -47 + l * oil]], 'rgba(240,200,104,.8)', w); oval(0, -48, 7, 2.2, '#efcf85'); }
  });
  const LX = (h) => 300 + h * 0.03, LW = (h) => 25 / (1 + h / 420), RUNG = (() => { const q = []; let h = 10; while (h < 1150) { q.push(h); h += 17 / (1 + h / 420); } return q; })();
  /** 立在地上、直通到天的梯子；a 浓淡。使者 = 上上下下的光 */
  const ladder = (a, now) => { if (a <= 0.01) return; fade(a, () => {
    const Y = 238; glow(LX(0), Y - 60, 150, 0.4, '255,226,160'); glow(LX(260), Y - 300, 220, 0.35, '255,232,180'); glow(LX(620), Y - 660, 260, 0.5, '255,240,205'); glow(LX(1000), Y - 1000, 330, 0.75, '255,246,222');
    for (const e of [-1, 1]) { g.beginPath(); for (let h = 0; h <= 1150; h += 25) g.lineTo(LX(h) + e * LW(h), Y - h); g.strokeStyle = '#f2cf86'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); }
    for (const h of RUNG) limb([[LX(h) - LW(h), Y - h], [LX(h) + LW(h), Y - h]], h > 500 ? '#fff0c8' : '#f6dda2', 3.2 / (1 + h / 700));
    for (let n = 0; n < 18; n++) { const up = n % 2, u = fr((up ? 1 : -1) * now * (0.026 + RN[n] * 0.012) + n / 18 + RN[n + 9] * 0.04), h = 20 + (u ** 1.15) * 1080, k = 1 / (1 + h / 520), x = LX(h) + (up ? -1 : 1) * LW(h) * 0.42, y = Y - h - 9 * k; glow(x, y, 34 * k + 5, 0.75, '255,244,210'); oval(x, y, 4.2 * k, 9.5 * k, '#fffbe9'); }
  }); };
  /** 盖在身上的外衣 */
  const cover = (x0, x1, y, h) => { g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 - 5, y - h * 0.8, x0 + 8, y - h * 1.05, lerp(x0, x1, 0.4), y - h); g.bezierCurveTo(lerp(x0, x1, 0.7), y - h * 0.8, x1 - 4, y - h * 1.05, x1 + 5, y); g.closePath(); g.fillStyle = '#9a7a56'; g.fill(); for (let n = 1; n < 4; n++) limb([[lerp(x0, x1, n / 4), y - h * 0.86], [lerp(x0, x1, n / 4) + 5, y - 2]], '#7a5e40', 2); limb([[x0 + 1, y - 1], [x1 + 4, y - 1]], '#e8cf9a', 2); };
  /** 裹在身上的外衣（坐着、站着时披在背后） */
  const cloak = (x, y, f, a) => fade(a, () => put(x, y, 1, () => { poly([[-3, -52], [-13, -44], [-19, -12], [-16, 0], [6, 0], [12, -16], [9, -40], [3, -51]], '#9a7a56'); limb([[3, -50], [10, -38], [12, -16], [7, -1]], '#e8cf9a', 2); limb([[-8, -40], [-11, -6]], '#7a5e40', 2); }, 0, f));
  function placeSet({ s, now, p, B }) {
    const v = cam(p, now), d = p.dawn, n = p.night, pose = B.p.pose, br = Math.sin(now * 1.1) * 0.6, warm = d;
    if (n < 0.98) sky('dusk', v, now, { sun: [80, 176 + n * 50, 16], hills: ['#6d466c', '#523a5c'], y: 204 });
    fade(n * 1.05, () => sky('night', v, now, { hills: ['#363765', '#2c2c55'], y: 204 })); if (d > 0.01) fade(d, () => sky('dawn', v, now, { sun: [96, 172, 17], hills: ['#a98a86', '#8a7a78'], y: 204 }));
    lens(v, 1, () => {
      flat(220, '#4a4460'); fade(1 - cl(n * 1.1), () => flat(220, '#7a5a5c')); fade(d, () => flat(220, '#b39670'));
      const lum = 0.75 * p.lad; if (lum > 0) { glow(LX(0), 244, 190, 0.35 * lum, '255,220,150'); }
      for (const [x, y, k] of [[-190, 232, 1.5], [-60, 226, 1.1], [16, 250, 1.3], [392, 230, 1.4], [470, 250, 1.8], [262, 272, 0.9], [90, 280, 0.8], [600, 234, 1.3]]) rock(x, y, k, d > 0.5 ? '#a89078' : '#6e6680', d > 0.5 ? '#86705c' : '#544d68');
      for (let k = 0; k < 34; k++) { const x = -420 + RN[k] * 1240, y = 236 + RN[k + 40] * 60; for (const u of [-3, 0, 3]) limb([[x, y], [x + u * 1.4 + Math.sin(now * 1.4 + k) * 1.4, y - 8]], d > 0.5 ? '#7f8a52' : '#4c5a68', 1.5); }
      ladder(p.lad, now); if (p.voice > 0) { fade(1, () => above(LX(200), 70, 0.85 * p.voice, now)); glow(170, 230, 130, 0.35 * p.voice, '255,232,180'); }
      const X = p.x, SX = 112, sy = 246;
      if (B.p.plot) fade(ramp(s, 0.6, 2), () => { g.beginPath(); g.ellipse(170, 249, 78, 9, 0, 0, 6.283); g.fillStyle = 'rgba(255,226,150,.42)'; g.fill(); });
      const seen = pose !== 'walk'; if (seen || true) { const u = pose === 'feel' ? ramp(s, 1.4, 3) : pose === 'walk' ? 0 : 1; slab(lerp(84, SX, u), sy, p.up, p.oil, warm); }
      if (pose !== 'walk' && !['stand', 'gaze'].includes(pose)) limb([[250, 252], [330, 256]], '#7a4f2e', 3.4);
      const go = Math.abs(X - B.p.x) > 3;
      if (pose === 'walk') trek(X, 246, 1, 1, go ? now * 4.5 : null, { nod: 0.1 });
      if (pose === 'feel') { const u = ramp(s, 1.4, 3); person('jacob', X, 248, { face: -1, sit: 1, seat: 14, lean: 0.7 - u * 0.2, nod: 0.2, h1: [lerp(52, 38, u) + Math.sin(now * 3) * 3 * (1 - u), -12], h2: [lerp(46, 34, u), -9] }); }
      if (pose === 'sit') { person('jacob', X, 248, { face: 1, sit: 1, seat: 13, lean: 0.24, nod: 0.24, h1: [15, -38], h2: [12, -34], breath: br }); cloak(X - 1, 249, 1, 0.98); limb([[X + 14, 215], [X + 6, 214]], '#b07850', 6); }
      if (pose === 'lie') { put(228, 243, 1, () => person('jacob', 0, 0, { breath: br, h1: [9, -58], h2: [4, -44] }), -Math.PI / 2); cover(164, 236, 250, 23 + br); }
      if (pose === 'wake') { const u = ramp(s, 0, 0.7); put(lerp(196, 174, u), 249, 1, () => person('jacob', 0, 0, { sit: 1, seat: 10, lean: -0.1 * (1 - p.look), nod: -0.2 * p.look, h1: [-14, -9], h2: [18, -16], breath: Math.sin(now * 3) * 0.8 }), lerp(-0.9, 0, u)); cover(182, 238, 250, 18); }
      if (pose === 'stand' || pose === 'gaze') { person('jacob', X, 248, { face: d > 0.5 ? -1 : 1, step: go ? now * 5 : null, nod: d > 0.5 ? 0.05 : -0.25 * p.look, sit: pose === 'gaze' ? ramp(s, 1.2, 2.6) : 0, seat: 14, h1: pose === 'gaze' ? [16, lerp(-50, -34, ramp(s, 1.2, 2.6))] : [12, -46], breath: br }); if (d < 0.5) limb([[250, 252], [330, 256]], '#7a4f2e', 3.4); }
      if (pose === 'lift') { const u = p.up, hx = SX + lerp(14, 11, u), hy = sy - lerp(12, 36, u); person('jacob', X + 6 * (1 - u), 248, { face: -1, lean: lerp(0.95, 0.35, u), nod: 0.12, h1: [X + 6 * (1 - u) - hx, hy - 248], h2: [X + 2 - hx, hy - 236] }); }
      if (pose === 'pour') { const hx = SX + 13, hy = 178; person('jacob', X, 248, { face: -1, lean: 0.12, nod: 0.25, h1: [X - hx, hy - 248], h2: [X - hx - 4, hy - 242] }); put(hx - 4, hy - 2, 1, () => { oval(0, -4, 8, 7, '#a5603a'); poly([[-6, -7], [-14, -12], [-13, -5], [-6, -2]], '#a5603a'); limb([[-14, -12], [-13, -5]], '#e0b060', 1.8); }, -0.5); if (s > 0.8) limb([[hx - 18, hy - 2], [SX + 1, sy - 50]], '#f2c65a', 2.4); }
      if (pose === 'vow') person('jacob', X, 248, { face: -1, sit: 1, seat: 14, lean: 0.12, nod: 0.18, h1: [25, -48], h2: [23, -45], breath: br });
      if (pose === 'hand') { person('jacob', X, 248, { face: -1, lean: 0.1, h1: [X - SX - 2, -52], breath: br }); }
    });
  }

  return {
    /** 父亲的帐篷，样子同第 27 章 */
    tent({ now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; wash(['#2b1f28', '#4a3334', '#6d4c40'], -120, 240);
      lens(v, 1, () => {
        for (let k = -9; k < 16; k++) { g.beginPath(); g.moveTo(k * 90 + 40, -500); g.quadraticCurveTo(k * 90 + 52, 60, k * 90 + 34, 232); g.strokeStyle = k % 2 ? 'rgba(30,18,24,.35)' : 'rgba(214,170,130,.1)'; g.lineWidth = k % 2 ? 20 : 8; g.stroke(); }
        for (const x of [-300, 50, 296, 640]) box(x - 3.5, -300, 7, 540, '#8a5f3e');
        g.beginPath(); g.moveTo(-1600, -60); for (let x = -1600; x < 1900; x += 245) g.quadraticCurveTo(x + 122, 74, x + 245, 14); g.lineTo(1900, -900); g.lineTo(-1600, -900); g.closePath(); g.fillStyle = '#33252d'; g.fill();
        poly([[326, 236], [334, 110], [352, 96], [392, 98], [408, 114], [414, 236]], '#f0c08a'); poly([[328, 236], [329, 206], [360, 198], [413, 204], [414, 236]], '#a5866a'); poly([[404, 110], [416, 96], [440, 240], [412, 238], [400, 170]], '#4f3a40'); poly([[336, 108], [326, 102], [316, 238], [328, 238]], '#4f3a40');
        box(-1600, 232, 3600, 900, '#5b4038'); poly([[326, 234], [414, 234], [350, 300], [180, 300]], 'rgba(255,214,150,.26)'); box(60, 233, 220, 8, '#9a4a42', 3); for (let k = 0; k < 11; k++) limb([[70 + k * 20, 234], [70 + k * 20, 240]], '#e0b878', 2);
        jar(18, 236, 1, '#a5603a'); jar(-10, 238, 0.8, '#c98a4a'); cushion(76, 222, 88, '#6f7f9a'); cushion(76, 211, 74, '#b98a4e'); cushion(72, 201, 34, '#8a5a6a'); glow(200, 150, 190, 0.2, '255,214,160');
        const tw = (x, y) => [p.vx - x, y - 238], iw = (x, y) => [x - 134, y - 238], go = Math.abs(p.vx - B.p.vx) > 4 && p.vs < 0.5, t = p.touch, b = p.bless;
        person('jacob', p.vx, 238, { face: -1, sit: p.vs, seat: 14, lean: p.vl, step: go ? now * 5 : null, breath: br, h1: t > 0.03 ? tw(lerp(p.vx - 18, 178, t), lerp(210, 194, t)) : null, h2: t > 0.03 ? tw(lerp(p.vx - 14, 184, t), lerp(212, 199, t)) : null });
        person('isaacold', 134, 238, { sit: 1, seat: 26, lean: p.il + 0.05, nod: 0.06, breath: br, h1: b > 0.03 ? iw(lerp(166, 184, b), lerp(200, 165, b)) : t > 0.03 ? iw(lerp(158, 174, t), lerp(200, 190, t)) : B.p.talk ? iw(170, 178 - Math.sin(now * 1.6) * 3) : null, h2: t > 0.03 ? iw(170, 200) : null });
      });
    },
    leave({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [320, 120, 18], hills: ['#b99a90', '#9d8474'], y: 200 });
      lens(v, 1, () => { flat(220, '#c4a274'); pathway([[20, 262], [160, 250], [330, 262], [760, 226]], 20, '#dcc096'); speck(40, 236, 70, 'rgba(110,80,50,.2)'); tent(40, 236, 2, 0.2); tent(-190, 230, 1.4, 0); jar(130, 244, 0.8); bush(430, 230, 1); rock(360, 280, 0.8);
        person('rebekah', 116, 246, { h1: [14, -58], h2: [12, -54], breath: Math.sin(now) * 0.5 }); trek(p.x, 256, 1, 1, Math.abs(p.x - B.p.x) > 2 ? now * 4.5 : null); });
    },
    /** 以扫站在坡上，路在下面往北去 */
    slope({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 104, 16], hills: ['#b99a90', '#9d8474'], y: 196 });
      lens(v, 1, () => { flat(208, '#bb9a70'); pathway([[180, 290], [300, 246], [270, 226], [470, 208]], 9, '#dcc096'); for (const [x, y, k] of [[420, 226, 0.7], [250, 214, 0.5], [500, 240, 1]]) bush(x, y, k);
        const u = cl((p.jx - 210) / 170); trek(lerp(268, 388, u), lerp(243, 215, u), lerp(0.42, 0.22, u), 1, now * 4.5);
        poly([[-1500, 1100], [-1500, 176], [-60, 196], [70, 212], [160, 236], [250, 300], [300, 1100]], '#8c6a50'); limb([[-300, 194], [-60, 197], [70, 213], [160, 237]], '#a8845f', 4); bush(-20, 204, 0.9); rock(30, 214, 0.6);
        person('esau', 112, 226, { nod: p.nod, h1: p.nod > 0.2 ? null : [8, -42], breath: Math.sin(now * 1.1) * 0.6 }); });
    },
    /** 以扫的两个本地妻子 */
    wives({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; sky('day', v, now, { sun: [70, 26, 14], hills: ['#c4b48e', '#ad9a70'], y: 196 });
      lens(v, 1, () => { flat(218, '#cdb07c'); tent(300, 230, 1.9, 0.1, '#6a4a3a', '#523829'); blaze(226, 246, 24, 16, now); g.beginPath(); g.arc(226, 226, 13, 0, Math.PI); g.closePath(); g.fillStyle = '#3f2f30'; g.fill(); limb([[208, 246], [226, 210], [244, 246]], '#6b4a30', 2.6); jar(330, 246, 0.8); bush(20, 226, 1);
        person('woman2', 262, 246, { face: -1, sit: 1, seat: 13, lean: 0.2, h1: [28, -34 + Math.sin(now * 2) * 2], breath: br }); person('woman', 306, 246, { face: -1, h1: [14, -54], h2: [10, -50], breath: br }); person('esau', 136, 246, { face: 1, nod: 0.12, breath: br }); });
    },
    ishmael({ now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; sky('noon', v, now, { sun: [90, 24, 15], hills: ['#d3b98a', '#bd9f6c'], y: 198 });
      lens(v, 1, () => { flat(218, '#d6b67e'); tent(346, 230, 1.8, 0.1, '#7a5a3a', '#60452c'); palm(228, 226, 1.2, now); palm(436, 226, 1.35, now + 1); S.camel(-40, 236, 0.9, now); sheep(120, 256, 0.8, now, '#8a5a3a', 1, 1);
        person('ishmael', 330, 246, { face: -1, breath: br }); staff(342, 246, 92); person('woman', 266, 246, { face: -1, nod: 0.12, h1: [15, -50], h2: [12, -46], breath: br }); person('esau', p.x, 246, { face: 1, step: Math.abs(p.x - B.p.x) > 2 ? now * 5 : null, h1: [26, -56], breath: br }); });
    },
    road({ s, now, p, B }) {
      const v = cam(p, now), turn = B.p.turn && s > 2.6; sky('noon', v, now, { sun: [250, 14, 15], hills: null });
      lens(v, 0.2, () => ridge(182, 44, '#c9b39c', 0.012, 2)); lens(v, 0.45, () => ridge(204, 30, '#b59a7a', 0.015, 5));
      lens(v, 1, () => { flat(220, '#c9a873'); pathway([[-700, 268], [0, 244], [300, 282], [1000, 232]], 22, '#e0c69a'); speck(46, 232, 70, 'rgba(110,80,50,.2)'); for (const [x, y, k] of [[-60, 232, 1.4], [330, 236, 1.7], [96, 288, 0.8], [560, 236, 1.2]]) rock(x, y, k, '#b39a80', '#94795f'); bush(20, 236, 0.9, '#8a9060'); bush(420, 238, 0.8, '#8a9060');
        for (let k = 0; k < 10; k++) { const x = p.x - 24 - k * 17; oval(x, 264 + (k % 2) * 4, 4, 1.4, `rgba(120,84,50,${0.5 - k * 0.045})`); } trek(p.x, 264, 1, turn ? -1 : 1, Math.abs(p.x - B.p.x) > 1 && !turn ? now * 5 : null, { nod: turn ? -0.05 : 0.2 });
        if (B.p.turn) { const u = cl(s / 2); oval(96 - u * 6, 226 - Math.sin(u * 3) * 6, 2, 2, 'rgba(120,84,50,.7)'); S.dust(262, now, 0.08); } });
    },
    place: placeSet,
    /** 从前的晚上：两顶挨着的帐篷 */
    homes({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 24, 12], hills: ['#3d3a62', '#33305a'], y: 200 });
      lens(v, 1, () => { flat(222, '#574a5e'); tent(110, 236, 1.7, 0.35); tent(320, 236, 1.9, 1, '#6a4650', '#50363f'); jar(214, 244, 0.8); for (let k = 0; k < 3; k++) sheep(-60 + k * 30, 246, 0.8, now); put(334, 236, 0.74, () => person('rebekah', 0, 0, { face: -1, sit: 1, seat: 16, nod: 0.18, h1: [24, -34 + Math.sin(now * 2) * 2], h2: [18, -30] })); put(128, 238, 0.7, () => person('jacob', 0, 0, { face: 1, sit: 1, seat: 12, h1: [16, -26], breath: Math.sin(now) * 0.5 })); poly([[312, 238], [392, 238], [440, 300], [290, 300]], 'rgba(255,200,120,.16)'); });
    },
    /** 尘土散开去；后来满地都是人家 */
    land({ now, p }) {
      const v = cam(p, now), f = p.fam; sky('night', v, now, { hills: ['#3d3f70', '#33345f'], y: 190 }); if (f > 0.01) fade(f, () => sky('dawn', v, now, { hills: ['#a98a86', '#94806e'], y: 190 }));
      lens(v, 1, () => { flat(200, '#4f4866'); fade(f, () => flat(200, '#b8966a')); above(200, 200, 0.7 * (1 - f * 0.5), now);
        for (let n = 0; n < 34; n++) { const a = RN[n] * 6.283, r = 60 + RN[n + 40] * 460, x = 200 + Math.cos(a) * r * 1.25, y = 242 + Math.sin(a) * r * 0.1, k = lerp(0.12, 0.3, cl((y - 200) / 76)), on = cl(f * 2.4 - r / 420); if (on > 0.02 && y > 206) fade(on, () => { tent(x, y, k * 1.25, 0.8, ['#6a4a3a', '#4f5a6a', '#7a4a55', '#5a6248'][n % 4], '#3f3038'); }); }
        for (let n = 0; n < 12; n++) { const x = 20 + n * 34 + RN[n] * 14, y = 252 + RN[n + 5] * 26, on = cl(f * 2 - 0.6); if (on > 0.02 && Math.abs(x - 200) > 46) S.person(['man', 'woman', 'man2', 'woman2', 'elder', 'child'][n % 6], x, y, { k: 0.34 * on, face: n % 2 ? 1 : -1, step: now * 3 + n }); }
        for (let n = 0; n < 230; n++) { const a = (n % 4) * (Math.PI / 2) + (RN[n] - 0.5) * 1.25, r = (20 + RN[n + 100] * 520) * p.sp, x = 200 + Math.cos(a) * r + Math.sin(now * 0.7 + n) * 3, y = 238 + Math.sin(a) * r * 0.17 - Math.abs(Math.sin(now * 0.5 + n)) * 9 * p.sp; if (y > 202) oval(x, y, 1.7, 1.4, `rgba(255,224,150,${(0.35 + RN[n + 200] * 0.6) * (1 - f * 0.6)})`); }
        fade(1 - f * 1.6, () => put(200 + 22, 243, 0.42, () => { put(0, 0, 1, () => person('jacob', 0, 0, { h1: [9, -58], h2: [4, -44] }), -Math.PI / 2); cover(-64, 8, 7, 23); oval(-116, 0, 16, 8, '#8f8494'); })); });
    },
    /** 夜里的路，那一头是家 */
    back({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#363765', '#2c2c55'], y: 196 });
      lens(v, 1, () => { flat(208, '#453f5c'); poly([[-200, 230], [40, 206], [130, 210], [60, 260]], '#4f4866'); pathway([[96, 214], [30, 236], [240, 240], [330, 330]], 11, '#8c7a86'); glow(84, 200, 90, 0.4, '255,200,120'); tent(64, 212, 0.55, 1); tent(110, 210, 0.42, 0.9); for (const [x, y, k] of [[380, 232, 1.5], [170, 222, 0.6], [330, 218, 0.8]]) rock(x, y, k, '#6e6680', '#544d68'); trek(p.x, 262, 0.8, -1, null, { nod: 0.05 }); });
    },
    /** 他开口要的：饼、衣服、回家的路 */
    needs({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 150, 17], hills: ['#a98a86', '#8a7a78'], y: 196 });
      lens(v, 1, () => { flat(208, '#b39670'); pathway([[150, 300], [210, 246], [330, 238], [360, 206]], 13, '#dcc096'); glow(362, 196, 60, 0.4, '255,214,140'); tent(356, 208, 0.42, 0.8); tent(394, 210, 0.34, 0.6); bush(20, 222, 1); rock(410, 262, 1.1, '#a89078', '#86705c');
        poly([[134, 252], [196, 246], [214, 262], [146, 270]], '#c9566a'); limb([[134, 252], [146, 270], [214, 262]], '#f0c46a', 2); for (const [x, y, w] of [[168, 256, 17], [176, 252, 16], [170, 248, 15]]) { oval(x, y, w, 5, '#c98f52'); oval(x, y - 1.4, w - 1.5, 4, '#e6b878'); } jar(212, 256, 0.62, '#a5603a');
        put(256, 262, 1, () => { box(-24, -9, 48, 10, '#456f8c', 4); box(-22, -18, 44, 10, '#5f8fae', 4); box(-20, -26, 41, 9, '#9a7a56', 4); limb([[-18, -22], [19, -22]], '#e8cf9a', 1.6); limb([[-20, -14], [20, -14]], '#e9dcc0', 1.6); }); });
    },
    /** 坡顶回头 */
    crest({ s, now, p, B }) {
      const v = cam(p, now), t = s > 3; sky('day', v, now, { sun: [70, 60, 15], hills: ['#b9a98a', '#a08f6c'], y: 196 });
      lens(v, 1, () => { flat(206, '#c4a878'); pathway([[96, 236], [140, 246], [170, 250], [240, 284]], 8, '#e0c69a'); for (const [x, y, k] of [[-30, 226, 0.8], [30, 240, 0.7], [150, 224, 0.5]]) rock(x, y, k); glow(84, 214, 34, 0.55, '255,224,150'); put(84, 236, 0.62, () => slab(0, 0, 1, 1, 1));
        poly([[1900, 1100], [1900, 196], [420, 214], [300, 226], [214, 252], [140, 320], [100, 1100]], '#a5835a'); limb([[214, 252], [300, 226], [420, 214], [700, 210]], '#bf9c6e', 4); bush(396, 216, 0.8, '#8a9060'); trek(p.x, 238, 1, t ? -1 : 1, Math.abs(p.x - B.p.x) > 1 ? now * 4.5 : null); });
    },
    /** 很多天以后的一口井，井口压着大石头 */
    well({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 20, 15], hills: ['#c4b48e', '#ad9a70'], y: 198 });
      lens(v, 1, () => { flat(218, '#cfb27a'); speck(40, 236, 60, 'rgba(110,80,50,.2)'); S.well(214, 252, 1.25); oval(214, 219, 36, 10, '#8c7660'); oval(214, 214, 36, 10, '#b39a80'); limb([[190, 212], [206, 216], [226, 211]], '#8c7660', 2); for (const [x, y, f] of [[60, 246, 1], [88, 254, 1], [36, 258, 1], [108, 244, 1], [330, 250, -1], [360, 242, -1], [388, 256, -1], [-20, 246, 1], [430, 248, -1]]) sheep(x, y, 0.85, now, RN[Math.abs(x)] > 0.8 ? '#8a5a3a' : '#f2ead9', f, RN[Math.abs(x) + 3] > 0.5 ? 1 : 0); palm(470, 230, 1.2, now); bush(-80, 230, 1); });
    },
  };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
