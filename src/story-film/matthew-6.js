// 《马太福音》第 6 章，「讲成故事」的写法：同一个下午，太阳偏西。石匠门后刻着弟弟欠的账，墙里藏着一罐钱；弟弟提着水袋一排一排走上来。耶稣只画光。p 里的 cx、cy、z 是镜头，w 是时辰。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { mix } from './exodus-stage.js';
import { GOSPEL_FOLK, LIGHT, HILL, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = { ...(seen[set] ?? BASE[set]), ...from }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const frac = (x) => ((x % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
/** 山上那个下午的人：石匠、他弟弟、坐在旁边听的人。5、6、7 三章一样 */
const CROWD = {
  mason: robe(FOLK.man, '#b5653f', '#8f4c2e', { hair: '#6b625c', beard: '#6b625c', sash: '#e2d2ab', wrap: undefined, gown: 0, skin: '#a0653f' }), masonyoung: robe(FOLK.man, '#b5653f', '#8f4c2e', { hair: '#544840', beard: '#544840', sash: '#e2d2ab', gown: 0, skin: '#a0653f' }),
  bro: robe(FOLK.brother2, '#4f8a6a', '#3a6a50', { hair: '#2f2320', beard: undefined, sash: '#e9c27a', gown: 0, skin: '#a0653f', wrap: undefined }),
  mourning: robe(FOLK.woman, '#5f5a6f', '#484456', { wrap: '#8f8a9f', band: '#484456', sash: '#8f8a9f' }), oldhand: robe(FOLK.elder, '#a8905f', '#846e44', { gown: 0, sash: '#5a4636' }),
  hothead: robe(FOLK.brother, '#cdb98a', '#a5925f', { beard: undefined, hair: '#1d1518', sash: '#3f5f7a' }), carrier: robe(FOLK.man2, '#6f8fa0', '#54707f', { gown: 0 }), kid: robe(FOLK.child, '#e0a94a', '#b98534', { sash: '#5f7f8f' }), kidpa: robe(FOLK.man, '#8a6f9a', '#6b5479', { hair: '#2a1c1a', beard: '#2a1c1a' }),
};
/** 时辰：w 0 午后 · 1 太阳偏西 · 2 落日 · 3 天黑。一直在走，三章接着 */
const TIDE = { sky: [['#4f8fc0', '#8fc0d4', '#e6e6c8'], ['#7fa3bd', '#e0cf9c', '#f7d183'], ['#3f2f62', '#b45f78', '#f6a864'], ['#0f1436', '#252e62', '#444b80']], far: ['#a39bb0', '#b09596', '#6f4c78', '#262c58'], sea: ['#4a9ab8', '#83a89f', '#b8707f', '#27386a'], g1: ['#a8a866', '#bfa452', '#8a6f4c', '#343d5a'], g2: ['#a3a95c', '#b99f4e', '#7f674a', '#363f5c'], g3: ['#b9b768', '#c9ae58', '#937850', '#3f4866'], rk: ['#b0a08a', '#bda07c', '#8f7066', '#4a4c70'], rd: ['#8f806c', '#987e60', '#6b5250', '#373a5c'] };
const tide = (a, w) => { const n = Math.min(2, Math.floor(cl(w / 3) * 3)); return mix(a[n], a[n + 1], w - n); };
const HB = { ...C0, w: 0, mx: 146, sit: 1, look: 1, nod: 0.05, hand: 0, bx: -74, bl: 1, bhere: 1, mourn: 0, laugh: 0, rise: 0, hide: 0, stir: 0, j: 1, water: 0, give: 0, near: 0, half: 0, feed: 0, kidf: 1, hx: 94, birds: 0, lily: 0, wx: 58, others: 1 };
/** 山坡：耶稣（光）在右边高处，听的人一排坐在坡上，石匠坐在石头上，弟弟在左边那一头 */
const makeHill = (S, X, g) => {
  const { person, poly, limb, box, oval, glow, lens, cam, wash, rock, bush, oil } = S, rim = (a) => ({ rim: a, rimC: LIGHT.rim });
  const land = (v, now, w) => {
    const T = (k) => tide(TIDE[k], w), sk = [0, 1, 2].map((n) => tide(TIDE.sky.map((q) => q[n]), w)); wash(sk, -140, 176);
    if (w > 1.7) lens(v, 0.12, () => S.stars(cl(w - 1.7), now));
    const sy = lerp(16, 158, cl(w / 2)); if (w < 2.5) lens(v, 0.14, () => { const c = tide(['#ffeebd', '#ffe6a4', '#ffd890', '#ffd890'], w); glow(84, sy, 130 + 30 * w, 0.62 * cl(2.5 - w), w > 1 ? '255,205,130' : '255,226,160'); oval(84, sy, 16 + 3 * w, 16 + 3 * w, c); }); else lens(v, 0.14, () => { glow(300, 20, 90, 0.5 * cl((w - 2.5) * 2), '200,215,255'); oval(300, 20, 12, 12, '#f1ecd8'); });
    if (w < 1.6) lens(v, 0.18, () => { for (let n = 0; n < 5; n++) { const x = -200 + ((n * 210 + now * 3) % 1000), y = 34 + RN[n] * 60; oval(x, y, 46, 6, 'rgba(255,250,236,.42)'); oval(x + 18, y - 6, 26, 7, 'rgba(255,250,236,.38)'); } });
    lens(v, 0.3, () => { S.ridge(164, 24, T('far'), 0.012, 2); box(-1600, 160, 3600, 900, T('sea')); for (let n = 0; n < 34; n++) { const x = -520 + RN[n] * 1400, y = 166 + RN[n + 40] * 44; limb([[x + Math.sin(now * 0.8 + n) * 5, y], [x + 16 + Math.sin(now * 0.8 + n) * 5, y]], w > 2.4 ? 'rgba(170,190,240,.3)' : 'rgba(255,248,226,.42)', 1.3); } if (w < 2.6) { const q = 0.5 * cl(w); for (let n = 0; n < 9; n++) limb([[84 - 14 + (n % 3) * 4, 165 + n * 5], [84 + 16 - (n % 4) * 3, 165 + n * 5]], `rgba(255,232,170,${q})`, 2); }
      for (const [x, y, k] of [[20, 178, 1], [232, 170, 0.7]]) { poly([[x - 17 * k, y - 5 * k], [x + 18 * k, y - 6 * k], [x + 12 * k, y + 2 * k], [x - 12 * k, y + 2 * k]], tide(['#7a4e34', '#7a4e34', '#54303a', '#1e2244'], w)); limb([[x, y - 5 * k], [x, y - 32 * k]], tide(['#6b4530', '#6b4530', '#4a2a34', '#1e2244'], w), 1.6 * k); poly([[x - 11 * k, y - 30 * k], [x + 11 * k, y - 30 * k], [x + 14 * k, y - 12 * k], [x - 10 * k, y - 11 * k]], tide(['#f3e8cc', '#f7e2b0', '#d99a84', '#5a6190'], w)); } });
    if (w > 2.1) lens(v, 0.36, () => { for (let n = 0; n < 9; n++) { const x = -190 + n * 21, h = 10 + RN[n + 9] * 8; box(x, 204 - h, 18, h + 6, tide(['#c9b48a', '#c9b48a', '#6a4d58', '#2c3258'], w)); const on = cl((w - 2.1 - n * 0.05) * 3); if (on > 0.02 && n % 3 !== 2) { glow(x + 9, 200 - h * 0.4, 16, 0.7 * on); box(x + 7, 197 - h * 0.4, 4, 5, '#ffd58a'); } } });
    lens(v, 0.6, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 206 - 12 * Math.sin(x * 0.007 + 2) - Math.max(0, x - 320) * 0.12]); q.push([1900, 1100]); poly(q, T('g1')); for (let n = 0; n < 9; n++) bush(-560 + n * 140, 213, 0.6 + RN[n] * 0.3, tide(['#7f9058', '#94904a', '#64563f', '#2b3550'], w)); });
  };
  const front = (v, now, w, ppl = 34) => {
    const T = (k) => tide(TIDE[k], w), night = w > 2.4 ? 'night' : w > 1.6 ? 'dusk' : 'day';
    lens(v, 0.86, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 222 - (x > 60 ? Math.min(46, (x - 60) * 0.2) : 0) + Math.sin(x * 0.02) * 2]); q.push([1900, 1100]); poly(q, T('g2')); if (ppl) X.A.crowd(-330, 250, 222, ppl, now, { k: 0.95, time: night, seed: 3, spread: 16, face: 1, sit: 1 }); });
    lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, HILL.y(x) + 2]); q.push([1900, 1300]); poly(q, T('g3')); X.olive(446, HILL.y(446) + 6, 1.5, now, night); for (let n = 0; n < 110; n++) { const x = -640 + RN[n] * 1640, y = HILL.y(x) + 5 + RN[n + 100] * 66, u = Math.sin(now * 1.2 + n) * 1.4; limb([[x, y], [x + u, y - 7 - RN[n + 50] * 5]], tide(n % 2 ? ['#8f9a4c', '#a08a3c', '#6b5a3c', '#2f3854'] : ['#cfcb80', '#e3c56a', '#a98a58', '#525c7c'], w), 1.8); if (n % 4 === 0) oval(x + 5 + u, y - 8, 2.3, 2.3, tide(n % 8 ? ['#d9503f', '#d8583a', '#a83f48', '#5a3a5c'] : ['#f3e6c0', '#f7e2a8', '#d9a890', '#7a80a8'], w)); } });
  };
  const low = { sit: 1, seat: 9, legs: 'cross' }, PH = { t: -9, a: [17, -31], b: [12, -28] };
  const hill = ({ now, p, B }) => {
    const v = cam(p, now), w = p.w, t = Math.sin(now * 1.3), y = HILL.y, st = p.stir, jit = (n) => st * Math.sin(now * 3.4 + n * 1.9) * 0.12; land(v, now, w);
    if (p.birds > 0.01 && p.birds < 2.9) lens(v, 0.5, () => { for (let n = 0; n < 17; n++) { const bx0 = lerp(-190, 330, p.birds) + (n % 5) * 27 - Math.floor(n / 5) * 15 + Math.sin(now * 0.7) * 6, by = 44 + Math.floor(n / 5) * 19 + (n % 5) * 5 - 16 * p.birds + Math.sin(now + n) * 2, f = Math.sin(now * 9 + n * 1.7) * 5; limb([[bx0 - 9, by - f], [bx0, by], [bx0 + 9, by - f]], '#4a3a48', 2.2); oval(bx0 + 1, by + 0.6, 4, 2, '#4a3a48'); } });
    front(v, now, w, p.others > 0.5 ? 34 : 0);
    lens(v, 1, () => {
      const sh = (x, dy = 0, r = 26) => oval(x + 4 * w, y(x) + dy + 1, r, 4, 'rgba(50,34,30,.2)'), jx = 322;
      rock(jx + 2, y(jx) + 6, 1.15, tide(TIDE.rk, w), tide(TIDE.rd, w)); if (p.j > 0.02) X.jesus(jx, y(jx) - 8, now, { h: 78, lean: -0.06, bright: 1.1, a: p.j });
      if (p.j > 0.5) { sh(378, 4); person('peter', 378, y(378) + 5, { ...low, face: -1, ...rim(0.4), nod: 0.03 * t }); sh(412, 4); person('andrew', 414, y(414) + 5, { ...low, face: -1, ...rim(0.3), nod: 0.02 * t }); person('john', 446, y(446) + 7, { ...low, face: -1, ...rim(0.25), nod: -0.04 }); }
      // 坡上的听众
      if (p.others > 0.5) {
      sh(26); person('oldhand', 26, y(26) + 5, { ...low, nod: -0.04 + jit(2), h1: p.laugh > 0.4 ? [13, -46 + t] : undefined, lean: 0.1 * p.laugh }); sh(p.wx); person('woman2', p.wx, y(p.wx) + 2, { ...low, nod: jit(3) - 0.05, face: st > 0.5 ? -1 : 1 });
      const up = p.rise; sh(p.hx); person('hothead', p.hx, y(p.hx) + 1, { sit: 1 - up, seat: 9, legs: up > 0.3 ? 'front' : 'cross', nod: -0.06, h1: up > 0.4 ? [34, -78 + t * 4] : undefined, lean: 0.06 * up });
      const mo = p.mourn; sh(196); person('mourning', 196, y(196) + 4, { ...low, nod: lerp(0.5, -0.12, mo), ...rim(0.4 * mo) });
      sh(262); person('kidpa', 262, y(262) + 6, { ...low, nod: -0.05 + jit(4), h1: p.feed > 0.5 ? [-28, -28] : undefined, face: 1 }); const kf = p.kidf < 0 ? -1 : 1; person('kid', 234, y(234) + 9, { ...low, face: kf, k: 0.74, nod: -0.1, h1: p.hide > 0.5 ? [-17, -17] : kf < 0 && p.half > 0.5 ? [30, -36] : p.feed > 0.5 ? [22, -34] : undefined, h2: p.hide > 0.5 ? [-19, -13] : undefined }); if (kf < 0 && p.half > 0.5) bread(234 - 22, y(234) - 16, 0.55); if (p.feed > 0.5) bread(234 + 14, y(234) - 14, 0.6);
      }
      // 弟弟
      if (p.bhere > 0.02) { const bw = going(p, B, 'bx', now, 6), sat = bw === null && p.near < 0.5 && p.water < 0.5, x = p.bx, near = p.near > 0.5 && bw === null; sh(x); person('bro', x, y(x) + 3, { face: bw ? (B.p.bx > x ? 1 : -1) : p.bl < 0 ? -1 : 1, sit: sat || near ? 1 : 0, seat: 9, legs: sat || near ? 'cross' : 'front', step: bw, a: p.bhere, nod: p.bl < 0 ? 0.1 : 0.02, h1: p.water > 0.5 && !near ? (p.give > 0.5 ? [36, -64] : [16, -50]) : undefined }); }
      if (p.lily > 0.02) lily(188, y(188) + 14, 0.3, now, 0.1);
      // 石匠和他坐的石头
      const m = p.mx, wk = going(p, B, 'mx', now, 5); if (p.sit > 0.02) rock(146, y(146) + 5, 0.92, tide(TIDE.rk, w), tide(TIDE.rd, w)); sh(m, 2);
      const hn = Math.round(B.p.hand), sat = p.sit > 0.5, T0 = hn === 1 ? [9, -76 + t] : hn === 2 ? [25, -44] : hn === 3 ? [32, -34] : hn === 4 ? [14, -60] : hn === 5 ? [30, -42] : hn === 6 ? [36, -12] : sat ? [17, -31] : [6, -39.5], T1 = hn === 2 ? [21, -40] : hn === 3 ? [16, -30] : hn === 4 ? [10, -34] : hn === 5 ? [14, -32] : sat ? [12, -28] : [-5, -39.5], ky = 1 - Math.exp(-Math.max(0, now - PH.t) * 5); // 手慢慢移到下一个姿势
      PH.t = now; for (const n of [0, 1]) { PH.a[n] = lerp(PH.a[n], T0[n], ky); PH.b[n] = lerp(PH.b[n], T1[n], ky); }
      person('mason', m, y(m) + 3, { face: p.look < 0 ? -1 : 1, sit: p.sit, seat: 20, step: wk, nod: p.nod, lean: hn === 6 ? 0.5 : 0.05 * p.sit, h1: wk ? undefined : PH.a, h2: wk ? undefined : PH.b, ...rim(0.22) });
      if (p.water > 0.5 && p.bhere > 0.5 && p.near < 0.5) { const x = p.bx, bw = going(p, B, 'bx', now, 6), f = bw ? (B.p.bx > x ? 1 : -1) : p.bl < 0 ? -1 : 1, a = p.give > 0.5 ? 38 : 17; skin(x + f * a, y(x) + 3 - (p.give > 0.5 ? 58 : 44), 1); }
      if (hn === 5 || hn === 3) bread(m + (p.look < 0 ? -1 : 1) * (PH.a[0] + 1), y(m) + PH.a[1] + 2, hn === 3 ? 0.62 : 1);
      // 近处的几个后背，给坡一点深度
      if (v.z < 1.95 && p.others > 0.5) for (const [q, x, k] of [['carrier', -128, 1.3], ['hired2', 52, 1.36], ['woman', 300, 1.32]]) person(q, x, 314, { ...low, k, nod: -0.06 + 0.02 * Math.sin(now + x) });
    });
  };
  const skin = (x, y, k) => S.put(x, y, k, () => { poly([[-8, -4], [-3, -9], [3, -9], [9, -3], [11, 10], [4, 17], [-7, 15], [-11, 6]], '#7a4f32'); poly([[2, -8], [9, -3], [11, 10], [4, 17], [2, 6]], '#5f3b26'); limb([[-3, -9], [3, -9]], '#d8b777', 2.4); limb([[-9, 0], [-4, -16], [6, -16], [9, -2]], '#4a2f22', 1.4); });
  const bread = (x, y, q) => { X.A.loaf(x, y, 0.62 * q + 0.1); };
  /** 野地里的一朵红花（银莲花的样子，那一带的山坡春天到处都是） */
  const lily = (x, y0, k, now, sway = 1) => S.put(x, y0, k, () => { const q = Math.sin(now * 1.1 + x) * 6 * sway; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-4, -34, q, -62); g.strokeStyle = '#6f8f45'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); for (const f of [-1, 1]) for (const m of [0, 1]) limb([[0, -14 - m * 8], [f * (14 + m * 3), -24 - m * 9]], m ? '#86a552' : '#6f8f45', 3.4); S.put(q, -66, 1, () => { for (let n = 0; n < 6; n++) { const a = (n / 6) * 6.283 - 0.5; oval(Math.cos(a) * 13, Math.sin(a) * 10, 12, 9, n % 2 ? '#d8402f' : '#e8604a', a); } oval(0, 0, 9, 7.4, '#f6e3d0'); oval(0, 0, 5.6, 4.8, '#2f2438'); for (let n = 0; n < 9; n++) { const a = (n / 9) * 6.283; oval(Math.cos(a) * 7.4, Math.sin(a) * 6, 1.2, 1.2, '#2f2438'); } }, 0.12 * Math.sin(now * 1.1 + x)); });
  return { hill, land, front, skin, lily };
};
const HX = { ...C0 }, H6 = { ...HB, w: 0.45, bhere: 0, lily: 0, mourn: 0.8 };
const { START, BEATS: ROWS } = visits({
  hill: H6, alms: { ...HX, x: 60, night: 0, drop: 0 }, corner: { ...HX, x: -20 }, inner: { ...HX, shut: 0, kneel: 0, up: 0, lamp: 0, who: 0 }, tally: HX, ash: { ...HX, x: 60 }, clean: { ...HX, x: 60 }, pot: { ...HX, out: 0 }, thief: { ...HX, dig: 0 }, dark: { ...HX, on: 1 }, masters: { ...HX, x: 200 }, count: { ...HX, dawn: 0 }, lilies: HX, king: HX, oven: { ...HX, fire: 0 }, home: HX,
}, [
  ['太阳偏西了，草的影子长了一点', 'hill', 7, { look: -1, sit: 1, nod: -0.05, cx: 70, cy: 158, z: 1.15 }],
  ['你们要小心，不要在人面前行你们的义', 'hill', 6, { look: 1, nod: 0.04, cx: 300, cy: 160, z: 1.7 }],
  ['有一个人上街去帮穷人', 'alms', 8, { x: 190, drop: 1, cx: 214, cy: 156, z: 1.15 }],
  ['两边的人都说他是好人', 'alms', 6, { cx: 260, cy: 166, z: 1.8 }],
  ['夜里，同一条街', 'alms', 8, { night: 1, drop: 1, cx: 288, cy: 196, z: 2.2 }, { night: 1, drop: 0 }],
  ['没有人看见', 'alms', 6, { drop: 0, cx: 230, cy: 150, z: 1.05 }],
  ['还有人喜欢站在大街的拐角上', 'corner', 7, { x: 74, cx: 196, cy: 156, z: 1.3 }],
  ['石匠给人盖过很多里屋', 'inner', 7, { cx: 200, cy: 154, z: 1.1 }],
  ['门关上了。一个人跪在', 'inner', 7, { shut: 1, kneel: 1, who: 1, cx: 190, cy: 170, z: 1.6 }],
  ['你们还没有求，你们的父已经知道', 'inner', 7, { up: 1, cx: 190, cy: 150, z: 1.25 }],
  ['坡上的人都往前挪了挪', 'hill', 7, { w: 0.7, cx: 220, cy: 158, z: 1.3 }],
  ['我们在天上的父，愿你的名', 'hill', 9, { cx: 240, cy: 84, z: 0.95 }],
  ['有个孩子跟着念', 'hill', 6, { cx: 236, cy: 190, z: 2.6 }],
  ['今天的饼，他怀里还有半块', 'hill', 6, { hand: 5, nod: 0.28, cx: 164, cy: 186, z: 2.4 }],
  ['石匠的嘴停住了', 'hill', 5, { hand: 0, nod: 0.1, cx: 156, cy: 174, z: 3.1 }],
  ['他给弟弟记了一笔账', 'tally', 8, { cx: 214, cy: 146, z: 1.7 }],
  ['别人都念完了', 'hill', 5, { nod: 0.34, cx: 130, cy: 170, z: 1.5 }],
  ['就在这时候，他看见了弟弟', 'hill', 9, { look: -1, nod: 0, bhere: 1, water: 1, give: 1, bx: 8, cx: 60, cy: 166, z: 1.3 }, { bhere: 1, water: 1, bx: -190, hx: -40 }],
  ['有人一天没有吃饭', 'ash', 7, { x: 210, cx: 196, cy: 158, z: 1.35 }],
  ['要在头上抹油，把脸洗干净', 'clean', 7, { cx: 190, cy: 172, z: 1.9 }],
  ['石匠有一罐钱，藏在自己家的墙里', 'pot', 7, { out: 1, cx: 214, cy: 160, z: 1.7 }],
  ['石匠的后背凉了', 'hill', 5, { w: 0.95, look: 1, give: 0, bx: 20, nod: 0.12, cx: 150, cy: 176, z: 2.6 }, { hx: -40 }],
  ['他好像看见一个黑影', 'thief', 8, { dig: 1, cx: 196, cy: 168, z: 1.5 }],
  ['眼睛是身体的灯', 'dark', 8, { on: 0.17, cx: 200, cy: 158, z: 1.7 }],
  ['院子里有个仆人', 'masters', 8, { x: 262, cx: 200, cy: 156, z: 1.12 }],
  ['没有人能服事两个主人', 'masters', 6, { x: 200, cx: 204, cy: 172, z: 2.2 }],
  ['他家里有五张嘴', 'home', 7, { cx: 200, cy: 164, z: 1.35 }],
  ['大家真的都往天上看', 'hill', 9, { w: 1.05, nod: -0.3, look: 1, birds: 1, cx: 190, cy: 92, z: 0.95 }],
  ['昨天夜里，石匠对着一盏灯', 'count', 8, { dawn: 1, cx: 200, cy: 164, z: 1.5 }],
  ['石匠低下头。脚边就有一朵', 'hill', 7, { birds: 3, nod: 0.5, lily: 1, cx: 176, cy: 216, z: 3.2 }, { lily: 1 }],
  ['它们不劳苦，也不纺线', 'lilies', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['连所罗门在他最荣华的时候', 'king', 8, { cx: 200, cy: 150, z: 1.15 }],
  ['野地里的草，今天还在', 'oven', 7, { fire: 1, cx: 220, cy: 170, z: 1.5 }],
  ['这三句话，家家天天有人说', 'home', 6, { cx: 226, cy: 172, z: 1.9 }],
  ['你们要先求他的国和他的义', 'hill', 6, { hand: 0, nod: 0, cx: 306, cy: 158, z: 1.9 }, { hx: -40, wx: -8, bx: -14, bhere: 1, water: 1, give: 0 }],
  ['太阳又低了一点', 'hill', 8, { w: 1.4, cx: 130, cy: 130, z: 0.82 }],
  ['石匠把怀里的半块饼掏了出来', 'hill', 6, { hand: 5, kidf: -1, bx: 40, nod: 0.2, cx: 188, cy: 186, z: 2.2 }],
  ['石匠把饼掰开，给了他一半', 'hill', 6, { hand: 3, half: 1, cx: 196, cy: 200, z: 2.8 }],
  ['一只水袋伸到了他面前', 'hill', 6, { hand: 0, look: -1, nod: 0.1, give: 1, bx: 78, cx: 124, cy: 172, z: 2.3 }],
  ['他抬起头。是弟弟', 'hill', 8, { nod: -0.32, hand: 0, cx: 126, cy: 152, z: 2 }],
]);
export const BEATS = ROWS;

const MORE = { ...CROWD, giver: robe(FOLK.elder, '#7a3f6a', '#5c2e50', { turban: '#e6c77a', sash: '#f0b451', edge: '#f4cf7d', beard: '#5a4a40', hair: '#5a4a40' }), blower: robe(FOLK.servant, '#c98a3c', '#a26c2a', { gown: 0, sash: '#7a3f6a' }), beggar: robe(FOLK.elder, '#8a7f72', '#6a6056', { wrap: '#a89c8c', band: '#6a6056', gown: 0, sash: '#5a5048' }), prayer: robe(FOLK.man2, '#4a6058', '#364840', { wrap: '#efe6d0', band: '#4a6058', beard: '#2a1c1a' }), ashy: robe(FOLK.man, '#8f8a80', '#6f6a62', { skin: '#9a8f84', hair: '#5f5a54', beard: '#5f5a54', far: '#857a70', sash: '#6f6a62', edge: '#8f8a80' }), washed: robe(FOLK.man, '#7a9ab0', '#5d7a8f', { sash: '#efe2c0' }), digger: robe(FOLK.man, '#2c2a40', '#232236', { skin: '#4a4058', hair: '#1a1828', beard: '#1a1828', far: '#3c3448', sash: '#1f1e30', edge: '#2c2a40', gown: 0, turban: '#232236' }), wifem: robe(FOLK.woman, '#a8703f', '#84562d', { wrap: '#e8cfa8', band: '#84562d' }), lord1: robe(FOLK.elder, '#3f6f8f', '#2f566f', { sash: '#e9c27a', wrap: '#eadfc4', band: '#2f566f' }), lord2: robe(FOLK.elder, '#a8503f', '#83392c', { sash: '#f0b451', turban: '#f0c46a', wrap: undefined, edge: '#f4cf7d' }), errand: robe(FOLK.servant, '#cbb68c', '#a69268', { gown: 0 }) };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, oil } = S, { block, table, loaf } = X.A, { hill, lily } = makeHill(S, X, g);
  const NT = (c, n) => mix(c, '#1c2148', 0.66 * n);
  /** 街：一排房子，n 0 白天 → 1 夜里 */
  const lane = (v, now, n = 0, c = '#d8bf96') => { sky(n > 0.5 ? 'night' : 'noon', v, now, { sun: n > 0.5 ? [90, 26, 13] : [80, 40, 17], hills: n > 0.5 ? ['#2c3364', '#232950'] : ['#b3a088', '#a08f6a'], y: 176 }); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, NT('#c9b084', n)); for (let q = -9; q < 16; q++) block(q * 74, 212, 70, 60 + RN[q + 20] * 34, { c, seed: q + 20, time: n > 0.5 ? 'night' : 'day', lit: n > 0.5 && q % 4 === 1 ? 1 : 0 }); }); lens(v, 1, () => { flat(228, NT('#cdb283', n)); for (let q = 0; q < 50; q++) oval(-700 + RN[q] * 1800, 236 + RN[q + 50] * 60, 6 + RN[q + 90] * 9, 2, NT(q % 2 ? '#b79a6c' : '#e0c99c', n)); }); };
  /** 普通人家的屋里；d 多暗 */
  const room = (v, d, wall = '#c9a274') => { const c = (a) => mix(a, '#17131f', d); S.wash([c('#8a5f42'), c('#a87a54')]); lens(v, 1, () => { box(-1500, -200, 3400, 440, c(wall)); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 20 + RN[n + 60] * 190, 30, 9, d > 0.4 ? 'rgba(8,6,16,.2)' : 'rgba(90,50,30,.12)', 2); box(-1500, -200, 3400, 216, c('#5f4030')); for (let n = -10; n < 20; n++) box(n * 64 - 8, 14, 14, 11, c('#4a3024'), 2); flat(234, c('#9a7250')); for (let n = -12; n < 22; n++) limb([[n * 52, 236], [(n * 52 - 200) * 1.7 + 200, 320]], d > 0.4 ? 'rgba(8,6,16,.3)' : 'rgba(80,46,30,.25)', 1.6); }); return c; };
  const trumpet = (x, y) => { poly([[x, y - 2], [x + 46, y - 13], [x + 46, y - 1], [x, y + 2]], '#d9a441'); poly([[x + 44, y - 15], [x + 58, y - 24], [x + 58, y + 8], [x + 44, y + 1]], '#f0c460'); limb([[x + 18, y - 6], [x + 18, y + 2]], '#a8702a', 2); };
  return named(START, {
    hill,
    /** 帮穷人：白天前面吹号；夜里墙角伸出一只手 */
    alms({ now, p, B }) {
      const v = cam(p, now), nt = p.night > 0.5, t = Math.sin(now * 2.4); lane(v, now, nt ? 1 : 0); lens(v, 1, () => {
        block(338, 252, 220, 190, { c: '#dcc59c', seed: 8, time: nt ? 'night' : 'day' }); if (!nt) for (const [w, x, f] of [['woman2', 16, 1], ['man2', 54, 1]]) person(w, x, 242, { face: f, h1: [22, -86 + t * 4], h2: [18, -80 - t * 4] });
        const bx = nt ? 226 : 306; oval(bx, 264, 30, 4, 'rgba(30,20,30,.25)'); person('beggar', bx, 262, { face: nt ? 1 : -1, sit: 1, seat: 9, legs: 'cross', nod: nt ? 0.72 : -0.1, lean: nt ? 0.16 : 0, h1: nt ? undefined : [28, -28] }); poly([[262, 254], [288, 254], [282, 266], [268, 266]], '#8a5a34'); limb([[262, 254], [288, 254]], '#b98a5a', 2.4);
        if (!nt) { const x = p.x, st = going(p, B, 'x', now, 5); person('blower', x - 84, 254, { step: st, h1: [28, -84], h2: [16, -82], lean: -0.08 }); trumpet(x - 66, 172); for (let n = 0; n < 3; n++) { const u = frac(now * 0.7 + n / 3); limb([[x - 4 + u * 16, 160 - u * 10], [x + 2 + u * 18, 150 - u * 14]], `rgba(255,240,190,${0.8 * (1 - u)})`, 2.6); } person('giver', x + 40, 256, { step: st, h1: [32, -62], h2: [16, -58], nod: -0.12 }); if (st === null) { const u = frac(now * 0.8); oval(x + 72, 200 + u * 52, 3.6, 3, '#f0c960'); oval(275, 253, 9, 2.6, '#e3c069'); } }
        else { const u = p.drop; if (u > 0.02) { const hx = lerp(352, 292, u); limb([[360, 214], [lerp(356, 322, u), 214], [hx, lerp(222, 238, u)]], '#8f5a3c', 8); limb([[360, 214], [lerp(358, 338, u), 214]], '#5f6f8f', 13); if (u < 0.9) loaf(hx - 6, lerp(226, 244, u), 0.8); } if (u > 0.85 || p.drop < 0.9 && B.p.drop < 0.5) { loaf(275, 254, 0.95); glow(275, 250, 34, 0.5); } box(338, 118, 30, 134, NT('#dcc59c', 1)); }
      });
    },
    corner({ now, p, B }) { const v = cam(p, now), t = Math.sin(now * 2.6), st = going(p, B, 'x', now, 5); lane(v, now); lens(v, 1, () => { block(262, 250, 250, 176, { c: '#dcc59c', seed: 5 }); block(-150, 240, 130, 140, { c: '#d3b68c', seed: 7 }); box(196, 246, 60, 12, '#b8a488', 2); person('prayer', 226, 246, { face: -1, h1: [24, -104 + t * 3], h2: [-10, -102 - t * 3], nod: -0.3 }); X.A.scroll(252, 150, 0.4, 0); for (const [w, x, o] of [['woman', p.x, 0], ['farmer', p.x - 44, 1]]) person(w, x, 258, { step: st && st + o, nod: -0.06, h1: st ? undefined : [12, -74] }); }); },
    /** 里屋：粮食口袋、没有窗。shut 门关上，up 上面来的一点光 */
    inner({ now, p }) {
      const v = cam(p, now), d = 0.3 + 0.36 * p.shut - 0.12 * p.up, c = room(v, d, '#b08a62'); lens(v, 1, () => {
        const w = 64 * (1 - p.shut); box(40, 92, 74, 146, c('#5a3c2a'), 2); box(46, 98, 64, 138, p.shut > 0.97 ? c('#8a6040') : '#f3dfae'); box(46, 98, 64 - w, 138, c('#8a6040')); if (w > 3) { glow(80, 170, 120, 0.5 * (1 - p.shut), '255,236,180'); poly([[46 + 64 - w, 238], [110, 238], [190, 290], [80, 290]], `rgba(255,232,170,${0.28 * (1 - p.shut)})`); }
        for (const [x, k, q] of [[330, 1.15, 0], [296, 0.95, 1], [364, 0.9, 1], [344, 0.8, 2]]) put(x, 248 - (q === 2 ? 40 : 0), k, () => { poly([[-20, 0], [-24, -26], [-12, -44], [12, -44], [24, -26], [20, 0]], c(q ? '#c9a873' : '#b8935c')); limb([[-12, -42], [12, -42]], c('#7a5236'), 3); poly([[-10, -44], [-14, -53], [14, -53], [10, -44]], c('#d9bd8c')); }); jar(262, 246, 1.1, c('#b8683c')); jar(236, 248, 0.75, c('#a85c34'));
        if (p.up > 0.02) S.above(186, 246, 0.75 * p.up, now); if (p.who > 0.3) X.kneel('washed', 176, 256, { nod: 0.42 - 0.3 * p.up, h1: [22, -46], h2: [18, -44], rim: 0.5 * p.up, a: 1 }); else person('mason', 160, 254, { h1: [34, -66], nod: -0.05 });
      });
    },
    /** 门后的木板，二十道 */
    tally({ now, p }) {
      const v = cam(p, now), c = room(v, 0.12); lens(v, 1, () => { box(150, 60, 150, 180, c('#6b4630'), 3); for (let n = 0; n < 5; n++) box(156 + n * 28, 66, 25, 172, c(n % 2 ? '#8a6040' : '#96694a')); for (const y of [84, 214]) box(156, y, 138, 11, c('#6b4630'), 1); box(176, 104, 98, 88, '#d3ab72', 3); box(176, 104, 98, 5, '#e8c890', 2); oval(225, 110, 2.6, 2.6, '#4a3024');
        for (let n = 0; n < 20; n++) { const x = 188 + (n % 5) * 9 + (Math.floor(n / 5) % 2) * 42, y = 124 + Math.floor(n / 10) * 32; limb([[x, y], [x + 1.4, y + 20]], '#5a3522', 2.6); limb([[x + 1.6, y + 1], [x + 3, y + 20]], 'rgba(255,236,196,.6)', 1); } person('mason', 118, 256, { h1: [40, -78 + Math.sin(now * 1.4) * 2], nod: -0.04 }); }); },
    ash({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now, 3); lane(v, now); lens(v, 1, () => { for (const [w, x, f] of [['woman', 330, -1], ['man2', 372, -1], ['kid', 296, -1]]) person(w, x, 246, { face: f, k: w === 'kid' ? 0.72 : 1, h1: w === 'woman' ? [12, -74] : undefined }); person('ashy', p.x, 260, { step: st, nod: 0.5, lean: 0.16, h1: [16, -62] }); for (const [u, y] of [[2, -101], [7, -95], [-6, -103]]) oval(p.x + 13 + u, 262 + y, 3.4, 2.4, 'rgba(70,66,62,.75)'); for (let n = 1; n < 6; n++) oval(p.x - n * 26, 262 + (n % 2) * 4, 7, 2, 'rgba(120,110,100,.45)'); }); },
    /** 自己家门里洗脸 */
    clean({ now, p }) { const v = cam(p, now), t = Math.sin(now * 3), c = room(v, 0.04, '#dcb988'); lens(v, 1, () => { box(280, 76, 80, 90, c('#7a5236'), 3); box(287, 83, 66, 76, '#a9d3dc'); poly([[287, 134], [320, 126], [353, 132], [353, 159], [287, 159]], '#c3b471'); box(150, 214, 110, 9, c('#8f6240'), 2); for (const x of [158, 244]) box(x, 222, 7, 30, c('#6b4630')); X.basin(208, 214, 1.1, now); X.towel(248, 214, 0.8); jar(172, 214, 0.42, '#e0b34a'); person('washed', 150, 256, { lean: 0.34, nod: 0.3, h1: [38, -84 + t * 3], h2: [33, -78 - t * 3] }); for (let n = 0; n < 6; n++) { const u = frac(now * 0.9 + n / 6); oval(184 + RN[n] * 14, 176 + u * 26, 1.7, 2.4, `rgba(200,232,240,${0.95 * (1 - u)})`); } }); },
    /** 墙里的罐子：抽掉一块活的石头 */
    pot({ now, p }) {
      const v = cam(p, now), c = room(v, 0.22, '#b89468'), u = p.out; lens(v, 1, () => { for (let r = 0; r < 9; r++) for (let n = 0; n < 12; n++) box(150 + n * 30 + (r % 2) * 13, 40 + r * 22, 27, 19, c((r * 5 + n) % 3 ? '#c4a67c' : '#ad8f68'), 4); box(246, 146, 34, 30, '#2a1c1c', 3); glow(262, 160, 46, 0.6 * u); jar(262, 175, 0.72, '#c98a4a'); for (let n = 0; n < 5; n++) oval(256 + n * 3, 152 - (n % 2) * 1.6, 3.2, 1.8, '#f0c960'); const sx = lerp(263, 232, u), sy = lerp(161, 186, u); box(sx - 17, sy - 12, 34, 24, c('#cfb288'), 4); person('mason', 196, 256, { h1: [sx - 200, sy - 256], h2: [sx - 206, sy - 250], nod: 0.04 }); oil(150, 168, 0.9, now); box(138, 170, 26, 5, c('#6b4530'), 1); });
    },
    /** 墙外挖洞的黑影，墙里是那只罐子 */
    thief({ now, p }) {
      const v = cam(p, now), u = p.dig, k = Math.sin(now * 5); sky('night', v, now, { sun: [40, 20, 12], hills: ['#2c3364', '#232950'], y: 190 }); lens(v, 1, () => { flat(236, '#2f3558'); box(226, 20, 40, 230, '#6f6076'); for (let r = 0; r < 11; r++) for (let n = 0; n < 2; n++) box(228 + n * 18 + (r % 2) * 3, 24 + r * 20, 16, 16, r % 2 ? '#7f6f82' : '#655770', 4); box(266, 20, 1600, 230, '#3f2f38'); box(266, 236, 1600, 900, '#54403c'); box(266, 20, 1600, 14, '#2c2028'); oval(248, 172, 15 * u, 13 * u, '#181428'); box(256, 154, 22, 32, '#241a22', 3); jar(268, 185, 0.7, '#c98a4a'); glow(268, 168, 34, 0.7); for (const [q, x] of [['wifem', 380], ['kid', 330]]) put(x, 0, 1, () => X.lying(q, 0, 250, { flip: 1 })); poly([[300, 254], [440, 254], [436, 236], [360, 232], [306, 240]], '#6a4a5a'); oil(330, 180, 0.8, now, 0.35); box(318, 182, 26, 4, '#5a4030');
        person('digger', 186, 254, { sit: 1, seat: 22, lean: 0.24, nod: 0.05, h1: [40 + k * 3, -80], h2: [24 + k * 3, -66] }); limb([[204 + k * 3, 186], [242 + k * 4, 172]], '#8d95ab', 3.4); for (let n = 0; n < 6; n++) { const q = frac(now * 0.9 + n / 6); oval(232 - RN[n] * 14, 178 + q * 70, 2.4, 2, `rgba(160,140,150,${1 - q * 0.6})`); } poly([[206, 254], [216, 244], [228, 240], [236, 254]], '#7a6a7c'); });
    },
    /** 身体里的灯：亮，然后暗 */
    dark({ now, p }) { const v = cam(p, now), o = p.on, t = Math.sin(now * 1.4); S.wash([mix('#0d0b18', '#4a3140', o), mix('#0d0b18', '#7a5046', o)]); lens(v, 1, () => { flat(248, mix('#0a0812', '#6a4640', o)); glow(200, 170, 190, 0.85 * o, '255,206,130'); person('washed', 196, 262, { h1: [26, -62 + t], h2: [20, -58 + t], nod: 0.1, rim: o, rimC: '255,214,130' }); g.fillStyle = `rgba(8,7,16,${0.8 * (1 - o)})`; g.fillRect(-1700, -1000, 4000, 2600); oil(222, 204, 0.95, now, Math.max(0, o)); if (o < 0.4) for (let n = 0; n < 4; n++) { const u = frac(now * 0.3 + n / 4); oval(230 + Math.sin(now + n) * 4, 190 - u * 60, 3 + u * 5, 3 + u * 4, `rgba(150,146,170,${0.3 * (1 - u) * (1 - o)})`); } }); },
    /** 一个仆人，两个主人 */
    masters({ now, p, B }) { const v = cam(p, now), t = Math.sin(now * 4), st = going(p, B, 'x', now, 7); lane(v, now, 0, '#e0cba4'); lens(v, 1, () => { block(-160, 246, 210, 170, { c: '#cfd3c4', seed: 3 }); block(350, 246, 230, 176, { c: '#e2b78a', seed: 6 }); box(-4, 160, 44, 86, '#4f4a48', 3); box(362, 160, 44, 86, '#5a3a2c', 3); person('lord1', 66, 254, { h1: [30, -92 + t * 5], h2: [10, -50] }); person('lord2', 334, 254, { face: -1, h1: [30, -92 - t * 5], h2: [10, -50] }); person('errand', p.x, 262, { face: B.p.x > p.x + 1 ? 1 : B.p.x < p.x - 1 ? -1 : Math.sin(now * 1.6) > 0 ? 1 : -1, step: st, h1: st ? undefined : [22, -66], h2: st ? undefined : [-20, -64] }); }); },
    /** 对着灯算钱，算到窗外发白 */
    count({ now, p }) { const v = cam(p, now), d = p.dawn, c = room(v, lerp(0.5, 0.24, d)); lens(v, 1, () => { box(268, 70, 84, 84, c('#6b4630'), 3); box(275, 77, 70, 70, mix('#141a40', '#e8a98a', d)); if (d < 0.6) for (let n = 0; n < 8; n++) oval(280 + RN[n] * 60, 82 + RN[n + 8] * 58, 1, 1, `rgba(240,238,255,${1 - d * 1.6})`); else glow(310, 150, 60, 0.6 * d, '255,206,150'); person('mason', 150, 252, { sit: 1, seat: 18, nod: 0.4, lean: 0.14, h1: [43, -30 + Math.sin(now * 2) * 1.5], h2: [18, -56] }); table(212, 262, 116); oil(246, 238, 1, now, lerp(1, 0.35, d)); for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r; n++) oval(188 + r * 13, 237 - n * 3, 6, 2.4, n % 2 ? '#e3c069' : '#c49a44'); for (const [q, x] of [['kid', 372]]) X.lying(q, x, 256, { flip: 1 }); poly([[330, 260], [420, 260], [416, 246], [360, 242], [336, 248]], c('#7a5a78')); }); },
    lilies({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [70, 60, 22], hills: ['#b3a088', '#a59a62'], y: 190 }); lens(v, 0.7, () => { flat(206, '#b5a850'); for (let n = 0; n < 90; n++) { const x = -600 + RN[n] * 1700, y = 212 + RN[n + 90] * 40; oval(x, y, 3.4, 2.4, n % 3 ? '#d8503a' : '#f3e2b8'); } }); lens(v, 1, () => { flat(248, '#a39c48'); for (let n = 0; n < 12; n++) lily(-120 + n * 58 + (n % 2) * 14, 262 + (n % 3) * 8, 0.9 + RN[n] * 0.5, now + n); lily(200, 290, 2.1, now); for (let n = 0; n < 60; n++) { const x = -400 + n * 20; limb([[x, 300], [x + Math.sin(now * 1.2 + n) * 3 + 3, 262 - RN[n] * 18]], n % 2 ? '#8f9440' : '#b9ad5a', 2.4); } }); },
    /** 所罗门的大殿，前面一朵野花 */
    king({ now, p }) { const v = cam(p, now); S.wash(['#4a2c5a', '#7a4568', '#8f5a5a']); lens(v, 0.8, () => { for (let n = -5; n < 11; n++) X.A.pillar(n * 74 - 10, 226, 220, 24, '#e0b060'); for (let n = -5; n < 11; n++) poly([[n * 74 + 6, -20], [n * 74 + 48, -20], [n * 74 + 40, 40], [n * 74 + 27, 58], [n * 74 + 14, 40]], '#8f2f4a'); }); lens(v, 1, () => { flat(226, '#6a3a4a'); for (let r = 0; r < 4; r++) box(196 - r * 16, 208 + r * 11, 130 + r * 32, 12, r % 2 ? '#e6c98f' : '#d3b06c', 1); box(238, 92, 52, 118, '#d9a441', 6); box(245, 100, 38, 100, '#8f2f4a', 4); for (const f of [0, 1]) { box(232 + f * 52, 160, 12, 50, '#f0c460', 3); oval(238 + f * 52, 156, 9, 8, '#f0c460'); } glow(264, 130, 130, 0.5, '255,214,120'); person('solomon', 262, 208, { face: -1, sit: 1, seat: 30, h1: [28, -58] }); limb([[234, 150], [234, 214]], '#f4cf7d', 3); oval(234, 146, 5, 5, '#e2574a'); for (const [q, x, f] of [['servant', 366, -1], ['hired2', 398, -1]]) person(q, x, 246, { face: f }); lily(104, 292, 2.3, now, 0.6); glow(104, 146, 70, 0.4, '255,220,170'); }); },
    oven({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2.4); sky('noon', v, now, { sun: null, hills: ['#b3a088', '#a59a62'], y: 190 }); lens(v, 1, () => { flat(214, '#c2ab6a'); for (let n = 0; n < 40; n++) { const x = -260 + n * 11; limb([[x, 246], [x + t * 2, 226 - RN[n] * 14]], n % 2 ? '#9a9a48' : '#c9b85e', 2.4); if (n % 5 === 0) oval(x + t * 2, 224 - RN[n] * 14, 4, 3, '#d8503a'); } poly([[258, 256], [262, 190], [282, 162], [316, 160], [338, 186], [344, 256]], '#a8653f'); poly([[316, 160], [338, 186], [344, 256], [318, 256]], '#8a4f32'); oval(299, 164, 22, 6, '#4a2a22'); S.blaze(299, 166, 34, 34 * p.fire, now, 1); box(284, 222, 32, 34, '#2a1a1a', 10); S.blaze(300, 254, 24, 22, now, 0.9); person('wifem', 214, 258, { h1: [40, -84 + t * 3], h2: [30, -78 + t * 3], lean: 0.12 }); for (let n = 0; n < 11; n++) limb([[238 + n, 184 + t * 3], [258 + n * 2.4, 162 + t * 3 - (n % 3) * 6]], n % 2 ? '#a8a24c' : '#d3c064', 2); oval(272, 158 + t * 3, 4, 3, '#d8503a'); poly([[164, 260], [170, 244], [196, 242], [204, 260]], '#b3a950'); }); },
    /** 石匠家里：三句话 */
    home({ now, p }) { const v = cam(p, now), c = room(v, 0.14), t = Math.sin(now * 2.2); lens(v, 1, () => { box(60, 118, 80, 7, c('#6b4530'), 2); for (const x of [74, 98, 124]) jar(x, 118, 0.55, c('#b8683c')); box(320, 92, 62, 146, c('#5a3c2a'), 2); box(326, 98, 50, 140, '#e9cf96'); oval(212, 262, 60, 8, c('#8f4038')); poly([[196, 252], [230, 252], [222, 264], [204, 264]], '#8a5a34'); limb([[196, 252], [230, 252]], '#c9986a', 2.4); person('mason', 150, 256, { sit: 1, seat: 12, legs: 'cross', nod: 0.34, h1: [20, -46], h2: [14, -44] }); person('wifem', 292, 250, { face: -1, h1: [30, -56 + t * 2], h2: [26, -50 - t * 2] }); [['kid', 252, -1, 0.74], ['girl', 184, -1, 0.62], ['kid', 106, 1, 0.6]].forEach(([w, x, f, k], i) => person(w, x, 262 - (i === 2 ? 6 : 0), { face: f, k, h1: [28, -62 + Math.sin(now * 3 + i * 2) * 5], nod: -0.12 })); }); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
