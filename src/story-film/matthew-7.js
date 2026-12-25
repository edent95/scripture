// 《马太福音》第 7 章，「讲成故事」的写法：落日到天黑。弟弟坐在石匠后面两步远；木屑和大梁、窄门、两座房子，最后石匠去敲弟弟的门。耶稣只画光。p 里的 cx、cy、z 是镜头，w 是时辰。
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
const HX = { ...C0 }, H7 = { ...HB, w: 1.5, hx: -40, wx: -8, bx: 78, water: 1, give: 1, look: -1, mourn: 0.8 };
const { START, BEATS: ROWS } = visits({
  hill: H7, beam: { ...HX, lean: 0 }, site: { ...HX, up: 0.4, rub: 0 }, pigs: HX, gates: { ...HX, x: 60, off: 0 }, fold: { ...HX, near: 0, slip: 0 }, thorn: HX, trees: { ...HX, cut: 0 }, last: { ...HX, shut: 0 },
  houses: { ...HX, rock: 0, sand: 0, storm: 0, crack: 0, fall: 0 }, down: { ...HX, x: 330 }, burn: { ...HX, in: 0 }, door: { ...HX, x: 40, knock: 0, steps: 0 },
}, [
  ['弟弟把水袋递过来', 'hill', 7, { hand: 4, nod: -0.1, cx: 120, cy: 172, z: 2.3 }],
  ['弟弟在他后面两步远的地方坐了下来', 'hill', 7, { give: 0, water: 0, near: 1, bx: 90, hand: 0, look: 1, nod: 0.05, cx: 150, cy: 158, z: 1.3 }],
  ['石匠用眼角看他', 'hill', 6, { nod: 0.16, w: 1.6, cx: 100, cy: 186, z: 2.8 }],
  ['你们不要评断别人', 'hill', 5, { nod: 0, cx: 304, cy: 158, z: 1.9 }],
  ['你为什么看见你弟兄眼里的木屑', 'hill', 6, { nod: 0, w: 1.7, cx: 268, cy: 150, z: 1.2 }],
  ['坡上的人都笑了', 'beam', 9, { lean: 1, cx: 200, cy: 156, z: 1.25 }],
  ['石匠也笑了。笑到一半', 'hill', 6, { stir: 0.6, hand: 4, nod: 0.1, cx: 130, cy: 172, z: 2.1 }],
  ['催他往上砌的，是石匠自己', 'site', 9, { up: 1, cx: 214, cy: 156, z: 1.25 }],
  ['先把自己眼里的大梁弄出来', 'hill', 6, { stir: 0, hand: 0, nod: 0.4, cx: 150, cy: 186, z: 2.8 }],
  ['也不要把你们的珍珠扔在猪面前', 'pigs', 7, { cx: 200, cy: 196, z: 1.6 }],
  ['你们求，就会给你们', 'hill', 6, { nod: 0, w: 1.8, cx: 296, cy: 150, z: 1.55 }],
  ['前面那个孩子扯了扯父亲的袖子', 'hill', 7, { feed: 1, cx: 246, cy: 186, z: 2.7 }],
  ['要鱼，会给他蛇吗', 'hill', 6, { stir: 0.7, cx: 180, cy: 146, z: 1 }],
  ['那天要是他的墙倒了', 'site', 7, { rub: 2, cx: 236, cy: 176, z: 1.7 }, { rub: 2 }],
  ['路边有两扇门。一扇很宽', 'gates', 7, { cx: 180, cy: 146, z: 1 }],
  ['另一扇是窄的，路上都是石头', 'gates', 8, { x: 318, off: 1, cx: 296, cy: 166, z: 1.75 }],
  ['通向生命的门是窄的', 'gates', 6, { cx: 316, cy: 140, z: 2.2 }],
  ['羊圈里多了一只羊', 'fold', 7, { near: 1, cx: 190, cy: 176, z: 1.35 }],
  ['外面披着羊皮，里面却是凶残的狼', 'fold', 7, { slip: 1, cx: 262, cy: 206, z: 2.4 }],
  ['荆棘上摘不到葡萄', 'thorn', 7, { cx: 200, cy: 176, z: 1.7 }],
  ['好树都结好果子，坏树结坏果子', 'trees', 8, { cut: 1, cx: 200, cy: 150, z: 1.1 }],
  ['石匠往后看了一眼。这两年', 'hill', 6, { stir: 0, look: -1, nod: 0.1, w: 2, cx: 120, cy: 172, z: 2.2 }],
  ['到了那一天，会有许多人站在门外', 'last', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['我从来不认识你们', 'last', 6, { shut: 1, cx: 216, cy: 156, z: 1.4 }],
  ['风从湖上吹过来，有点凉了', 'hill', 6, { look: 1, nod: 0.1, w: 2.15, cx: 110, cy: 116, z: 1.05 }],
  ['石匠把身子往前探', 'hill', 5, { nod: -0.08, hand: 2, cx: 170, cy: 176, z: 2.4 }],
  ['在岩石上打地基最慢', 'houses', 8, { rock: 0.25, cx: 304, cy: 168, z: 1.8 }],
  ['另一个人把房子盖在沙地上', 'houses', 8, { sand: 1, cx: 130, cy: 160, z: 1.35 }],
  ['两座房子看上去一模一样', 'houses', 7, { rock: 1, cx: 200, cy: 146, z: 0.95 }],
  ['山沟里的水涨到了门口', 'houses', 7, { storm: 1, cx: 200, cy: 156, z: 1.1 }],
  ['岩石上的那一座，灯还亮着', 'houses', 6, { cx: 310, cy: 160, z: 1.9 }],
  ['墙脚先裂了一条缝', 'houses', 6, { crack: 1, cx: 96, cy: 196, z: 2.5 }],
  ['而且倒得很惨', 'houses', 8, { fall: 1, cx: 150, cy: 156, z: 1.15 }],
  ['石匠见过墙倒了以后', 'site', 7, { rub: 1, cx: 262, cy: 206, z: 2.6 }, { rub: 1 }],
  ['像一个自己有权柄的人', 'hill', 7, { hand: 0, w: 2.4, nod: 0, cx: 250, cy: 146, z: 1.1 }],
  ['天黑下来，湖边的镇子', 'down', 8, { x: 200, cx: 200, cy: 146, z: 1 }],
  ['后面的位子又空了', 'hill', 6, { w: 2.8, look: -1, j: 0, bhere: 0, cx: 120, cy: 172, z: 1.9 }, { bhere: 0, j: 0, w: 2.7, others: 0 }],
  ['他先回了一趟家', 'burn', 8, { in: 1, cx: 214, cy: 164, z: 1.6 }],
  ['然后他走到弟弟家门口', 'door', 8, { x: 168, cx: 190, cy: 152, z: 1.15 }],
  ['那天是我催你的', 'door', 6, { cx: 172, cy: 160, z: 2.3 }],
  ['他抬起手，敲了门', 'door', 6, { knock: 1, cx: 200, cy: 166, z: 2.6 }],
  ['里面有脚步声，往门口走过来', 'door', 9, { steps: 1, cx: 222, cy: 210, z: 2.4 }],
]);
export const BEATS = ROWS;

const MORE = { ...CROWD, walker: robe(FOLK.brother, '#9a7a4a', '#786038', { gown: 0, sash: '#e2c27a' }), meddler: robe(FOLK.brother, '#8a9a55', '#697640', { hair: '#1d1518', beard: '#1d1518', gown: 0, sash: '#e2c27a' }), speck: robe(FOLK.man2, '#5a8a94', '#437079', { wrap: undefined, gown: 0 }), rockman: robe(FOLK.brother2, '#5f7fa0', '#48627d', { gown: 0, sash: '#e2c27a' }), sandman: robe(FOLK.captain, '#c98a3c', '#a26c2a', { turban: '#8f3f5a', sash: '#8f3f5a', gown: 0 }) };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, oil, rock } = S, { block, loaf } = X.A, { hill, land, front } = makeHill(S, X, g);
  const lane = (v, now, time = 'day', c = '#d8bf96', lit = 0) => { sky(time, v, now, { sun: time === 'night' ? [90, 26, 13] : [80, 40, 17], hills: time === 'night' ? ['#2c3364', '#232950'] : ['#b3a088', '#a08f6a'], y: 176 }); const T = (a) => X.tone(a, time); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, T('#c9b084')); for (let q = -9; q < 16; q++) block(q * 74, 212, 70, 60 + RN[q + 20] * 34, { c, seed: q + 20, time, lit: lit && q % 3 === 1 ? 1 : 0 }); }); lens(v, 1, () => { flat(228, T('#cdb283')); for (let q = 0; q < 50; q++) oval(-700 + RN[q] * 1800, 236 + RN[q + 50] * 60, 6 + RN[q + 90] * 9, 2, T(q % 2 ? '#b79a6c' : '#e0c99c')); }); };
  const pig = (x, y, k, now, c, f = 1) => put(x, y, k, () => { const b = Math.sin(now * 4 + x) * 2; for (const u of [-18, -11, 10, 17]) limb([[u, -12], [u, -1]], '#a8705f', 5); oval(0, -22, 28, 15, c); oval(-4, -28, 18, 7, '#d9a598'); oval(25, -16 + b, 12, 10.5, c); oval(36, -12 + b, 5, 5.6, '#b87768'); poly([[18, -26 + b], [15, -36 + b], [27, -28 + b]], '#a8705f'); oval(28, -19 + b, 1.3, 1.4, '#3a2224'); g.beginPath(); g.arc(-30, -26, 4.4, 0.6, 5); g.strokeStyle = '#a8705f'; g.lineWidth = 2.4; g.stroke(); }, 0, f);
  /** 比方里的一座房子，底边左角 (x, y)；h 盖到多高 0–1，lit 灯，wet 天色暗 */
  const cot = (x, y, h, lit, w, crack = 0) => { const c = (a) => mix(a, '#3a4658', 0.5 * w), H = 74 * cl(h * 1.15); if (H < 1) return; box(x, y - H, 96, H, c('#dcc090')); box(x + 74, y - H, 22, H, c('#b99b70')); for (let r = 0; r < Math.floor(H / 12); r++) for (let n = 0; n < 4; n++) box(x + 6 + n * 22 + (r % 2) * 9, y - 9 - r * 12, 11, 2, c('#bfa071'), 1); if (H > 40) { box(x + 34, y - 44, 24, 44, lit > 0.02 ? mix('#5a3c2e', '#ffcf82', lit) : c('#5a3c2e'), 2); box(x + 10, y - 50, 13, 14, lit > 0.02 ? mix('#5a3c2e', '#ffcf82', lit) : c('#5a3c2e'), 1); if (lit > 0.02) glow(x + 44, y - 28, 80, 0.7 * lit); } if (h > 0.95) { box(x - 7, y - 82, 110, 10, c('#8a6442'), 1); for (let n = 0; n < 7; n++) oval(x + 2 + n * 15, y - 70, 3, 3, c('#5a3c2a')); } if (crack > 0.02) { const q = crack; limb([[x + 66, y], [x + 60, y - 14 * q], [x + 69, y - 28 * q], [x + 62, y - 44 * q], [x + 71, y - 60 * q]], '#2a2028', 2.4 * q + 0.6); limb([[x + 60, y - 14 * q], [x + 52, y - 24 * q]], '#2a2028', 1.8 * q + 0.3); } };
  return named(START, {
    hill,
    /** 眼睛里插着大梁，凑过去替人挑木屑 */
    beam({ now, p }) {
      const v = cam(p, now), l = p.lean, sw = Math.sin(now * 1.5) * 0.06; lane(v, now); lens(v, 1, () => { for (let n = 0; n < 4; n++) box(20 + n * 4, 240 - n * 8, 110, 8, n % 2 ? '#9a6d47' : '#b3835a', 2); person('speck', 300, 256, { face: -1, h1: [12, -78 + Math.sin(now * 4) * 1.5], nod: 0.14 - sw, lean: -0.1 * l }); const x = lerp(140, 196, l); person('meddler', x, 256, { step: l > 0.03 && l < 0.97 ? now * 6 : null, lean: 0.14 * l, h1: [38, -84 + Math.sin(now * 5) * 1.5], h2: [12, -48] });
        const ex = x + 16 + 9 * l, ey = 256 - 98 + 2 * l; put(ex, ey, 1, () => { box(-1, -8, 148, 15, '#a8764a', 1); box(-1, -8, 148, 5, '#c4925f', 1); for (let n = 0; n < 5; n++) limb([[10 + n * 27, 2], [28 + n * 27, 2.4]], '#7d5433', 1.4); box(142, -8, 6, 15, '#d9b07a', 1); oval(145, -0.5, 1.8, 3, '#a8764a'); }, -0.3 + sw); oval(291, 158, 2, 1.4, '#6b4a30'); });
    },
    /** 两年前的工地：rub 0 石匠催弟弟往上砌 · 1 弟弟蹲在石头堆里 · 2 换成石匠蹲在那里 */
    site({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 3); lane(v, now); lens(v, 1, () => { if (p.rub < 0.5) { const n0 = Math.round(lerp(18, 41, p.up)); for (let k = 0; k < 48; k++) { const r = Math.floor(k / 6), n = k % 6; if (k > n0) break; const wob = r > 3 ? Math.sin(now * 2 + r) * 0.5 * p.up * (r - 3) : 0; box(232 + n * 18 + (r % 2) * 7 + wob, 246 - 12 - r * 12, 17, 11, k % 3 ? '#cbb898' : '#b8a488', 2); } person('bro', 208, 256, { h1: [32, -66 - 20 * p.up + t * 3], h2: [24, -54], nod: 0.06 }); box(236, 256 - 78 - 20 * p.up + t * 3, 16, 10, '#cbb898', 2); person('masonyoung', 132, 256, { h1: [34, -96 + t * 7], h2: [-8, -52], lean: 0.1 }); for (let n = 0; n < 6; n++) box(20 + (n % 3) * 20, 240 - Math.floor(n / 3) * 11, 19, 10, n % 2 ? '#b8a488' : '#cbb898', 2); }
        else { const who = p.rub > 1.5 ? ['masonyoung', 'bro'] : ['bro', 'masonyoung']; wallOf(S, 1, 246); person(who[0], 268, 262, { sit: 1, seat: 14, legs: 'cross', lean: 0.42, nod: 0.46, h1: [26, -16], h2: [14, -12] }); for (const [x, y] of [[206, 268], [330, 270], [236, 274], [306, 276]]) box(x, y - 10, 18, 11, '#c3ae8c', 2); person(who[1], 150, 256, { nod: 0.1 }); } });
    },
    pigs({ now, p }) { const v = cam(p, now); S.wash(['#8f9aa0', '#d3c8a8', '#c7ad80']); lens(v, 0.6, () => S.ridge(200, 18, '#a8966c', 0.012, 2)); lens(v, 1, () => { flat(216, '#8a6d52'); for (let n = 0; n < 16; n++) oval(-60 + RN[n] * 560, 236 + RN[n + 12] * 44, 28, 5, n % 2 ? '#7a5f48' : '#9a7c5e'); for (let n = 0; n < 12; n++) box(-60 + n * 54, 186, 6, 44, '#7a5a40'); for (const y of [196, 212]) limb([[-500, y], [900, y]], '#8a6a4c', 5); person('landlady', 96, 244, { h1: [34, -58], nod: 0.1 }); pig(182, 244, 1, now, '#c98f82'); pig(292, 246, 1.05, now + 2, '#b98476', -1); for (let n = 0; n < 17; n++) { const x = 110 + RN[n + 20] * 210, y = 246 + RN[n + 40] * 28; oval(x, y + 2, 5, 2, 'rgba(50,30,26,.4)'); oval(x, y, 4.2, 4.2, '#f2ece0'); oval(x - 1.2, y - 1.4, 1.4, 1.4, '#ffffff'); } for (let n = 0; n < 4; n++) { const u = frac(now * 0.8 + n / 4); oval(132 + u * 14, 190 + u * u * 56, 3.6, 3.6, '#f6f0e6'); } pig(236, 280, 1.2, now + 1, '#d19a8c', 1); }); },
    /** 宽门和窄门 */
    gates({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.6); sky('dusk', v, now, { sun: [330, 136, 18], hills: ['#8a6a80', '#75586c'], y: 170 }); lens(v, 1, () => { flat(212, '#a88a68'); poly([[-200, 236], [66, 214], [128, 214], [80, 330], [-700, 330]], '#d8bd90'); box(-1500, 84, 3400, 132, '#b89a80'); for (let n = 0; n < 90; n++) box(-700 + (n % 30) * 60 + (Math.floor(n / 30) % 2) * 24, 96 + Math.floor(n / 30) * 40, 46, 28, 'rgba(90,60,64,.13)', 3); for (let n = -14; n < 24; n++) box(n * 50, 70, 30, 18, '#b89a80');
        box(28, 104, 140, 112, '#d3b693', 6); g.beginPath(); g.moveTo(42, 216); g.lineTo(42, 156); g.quadraticCurveTo(98, 92, 154, 156); g.lineTo(154, 216); g.closePath(); g.fillStyle = '#2b1f30'; g.fill(); box(296, 122, 52, 94, '#8f745f', 4); box(311, 134, 23, 82, '#f6d79a'); glow(322, 176, 70, 0.6); for (let n = 0; n < 26; n++) { const u = n / 26; rock(322 + (RN[n] - 0.5) * lerp(30, 210, u), 220 + u * 70, 0.3 + 0.35 * RN[n + 30] + 0.25 * u, '#a08a78', '#7f6a5e'); }
        for (let n = 0; n < 16; n++) { const u = frac(n / 16 + now * 0.05), x = lerp(-190, 104, u), y = lerp(262, 212, u); X.A.little(x, y, lerp(1.75, 1.1, u), ['#a86a7a', '#5a8a94', '#b98a4a', '#8a7a9a', '#7a8f5a'][n % 5], { wrap: n % 3 ? null : '#e6dcc4' }); }
        const o = p.off, k = lerp(0.94, 0.62, ramp(p.x, 180, 318)), y = lerp(258, 222, ramp(p.x, 180, 318)); person('walker', p.x, y, { k, step: st, lean: o > 0.5 ? 0 : 0.2, h1: o < 0.5 ? [22, -62] : undefined }); if (o < 0.5) put(p.x - 16 * k, y - 78 * k, k, () => { oval(-4, 0, 24, 21, '#8f5a3a'); limb([[-24, -6], [16, -6]], '#6b4028', 3); }); else { oval(270, 247, 21, 17, '#8f5a3a'); limb([[251, 242], [289, 242]], '#6b4028', 3); limb([[270, 230], [270, 262]], '#6b4028', 3); } });
    },
    /** 羊圈里多出来的一只 */
    fold({ now, p }) {
      const v = cam(p, now), q = p.near, sl = p.slip; sky('dusk', v, now, { sun: [60, 140, 18] }); lens(v, 1, () => { flat(208, '#8a7a4c'); for (let n = -10; n < 26; n++) box(n * 30, 200 + (n % 2) * 3, 28, 13, n % 2 ? '#8f7a66' : '#a08a74', 3); for (let n = 0; n < 9; n++) { const x = lerp(150, 40, 0.5 + 0.5 * RN[n + 3]) + (n % 3) * 26 - 34 * q; S.sheep(x, 226 + (n % 4) * 12, 0.95, now * (1 + q) + n, n % 2 ? '#f2ead9' : '#e2d3ba', 1, 0); }
        const x = 268, y = 256; put(x, y, 1.15, () => { for (const u of [-14, -7, 9, 16]) { limb([[u, -14], [u + 1, -2]], '#4a4650', 4.4); limb([[u, -1], [u + 5, -1]], '#4a4650', 4); } g.beginPath(); g.moveTo(22, -18); g.quadraticCurveTo(36, -14, 40, -2 + Math.sin(now * 2)); g.strokeStyle = '#5a5560'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); oval(2, -22, 24, 12, '#5a5560'); const hy = -20 + 6 * (1 - sl); poly([[-16, -30], [-34, hy - 12], [-54, hy + 2], [-52, hy + 7], [-32, hy + 9], [-14, -14]], '#5a5560'); poly([[-32, hy - 9], [-30, hy - 22 * (0.4 + 0.6 * sl)], [-22, hy - 10]], '#4a4650'); oval(-53, hy + 3.6, 2.6, 2.4, '#221c26'); oval(-37, hy - 3, 1.8, 1.8, '#f0c960'); if (sl > 0.5) for (let n = 0; n < 4; n++) poly([[-50 + n * 5, hy + 6.6], [-46.4 + n * 5, hy + 7.4], [-48.4 + n * 5, hy + 11]], '#f6f0e2');
          put(6 + 11 * sl, -24 + 3 * sl, 1, () => { for (const [u, w, r] of [[-18, 0, 11], [-6, -5, 13], [8, -4, 13], [20, 1, 11], [0, 5, 13]]) oval(u, w, r, r * 0.86, '#efe6d3'); if (sl < 0.6) oval(-30, 0, 9, 8, '#efe6d3'); }, 0.12 * sl); }); });
    },
    thorn({ now, p }) { const v = cam(p, now), t = Math.sin(now * 1.7); sky('day', v, now, { sun: [80, 40, 18], y: 190 }); lens(v, 1, () => { flat(222, '#b9a870'); for (let n = 0; n < 30; n++) { const x = 206 + n * 6, h = 40 + RN[n] * 54; limb([[x, 262], [x + 12 - RN[n + 4] * 34, 262 - h * 0.6], [x + 26 - RN[n + 9] * 56, 262 - h]], n % 2 ? '#6f5a48' : '#8a7058', 3); for (let m = 1; m < 4; m++) limb([[x + 4, 262 - h * m * 0.22], [x + 13, 257 - h * m * 0.24]], '#54443a', 1.8); } for (const [x, y] of [[232, 176], [286, 168], [338, 184]]) { limb([[x, y + 60], [x, y]], '#7f9058', 3); for (let n = 0; n < 11; n++) { const a = Math.PI + (n / 10) * Math.PI; limb([[x, y - 2], [x + Math.cos(a) * 11, y - 2 + Math.sin(a) * 13]], '#a86aa8', 2); } oval(x, y + 2, 8, 6, '#7f9058'); } person('meddler', 164, 258, { h1: [38, -76 + t * 3], h2: [22, -40], lean: 0.16, nod: 0.1 }); X.basket(118, 262, 1); }); },
    /** 好树和坏树；cut 坏树砍下来，烧了 */
    trees({ now, p }) {
      const v = cam(p, now), c = p.cut; sky('dusk', v, now, { sun: [200, 146, 20] }); lens(v, 1, () => { flat(214, '#8f8450'); S.tree(104, 250, 1.35, '#4f7a4a', '#3d633c'); for (let n = 0; n < 13; n++) oval(60 + RN[n + 6] * 92, 112 + RN[n + 26] * 48, 5, 5.6, n % 2 ? '#7a3f6a' : '#94507c'); X.basket(150, 258, 1); for (let n = 0; n < 6; n++) oval(140 + (n % 4) * 7, 236 - Math.floor(n / 4) * 6, 5, 5, '#7a3f6a'); person('oldhand', 60, 258, { h1: [28, -96], nod: -0.1 });
        const a = 1.36 * c; put(300, 252, 1, () => { box(-9, -14, 18, 14, '#5a463e', 1); }); put(296, 238, 1, () => { limb([[4, 0], [2, -50]], '#5a463e', 13); for (const [x, y, w] of [[-30, -92, 6], [34, -86, 6], [2, -106, 6]]) { limb([[2, -46], [x * 0.5, (y - 46) / 2 - 6], [x, y]], '#5a463e', w); limb([[x * 0.6, y * 0.76], [x * 1.3, y * 0.82]], '#5a463e', 3); } for (let n = 0; n < 6; n++) oval(-34 + n * 14, -70 - RN[n] * 26, 4, 4.4, '#4a4238'); }, a); if (c > 0.6) S.blaze(376, 252, 70, 62 * (c - 0.6) * 2.5, now, 1); person('hired', 256 - 14 * c, 258, { h1: [32, -46 - 12 * (1 - c)], h2: [24, -40] }); limb([[262 - 14 * c, 226], [300 - 14 * c, 200]], '#7a5236', 3.4); poly([[294 - 14 * c, 194], [312 - 14 * c, 198], [308 - 14 * c, 212], [298 - 14 * c, 206]], '#9aa2a8'); });
    },
    /** 那一天的门 */
    last({ now, p }) {
      const v = cam(p, now), q = p.shut, t = Math.sin(now * 1.6); S.wash(['#141232', '#3a2c5a', '#6a4a70']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 1, () => { flat(226, '#4a3c5c'); glow(320, 130, 230, 0.7 * (1 - 0.75 * q), '255,230,170'); for (let r = 0; r < 5; r++) box(262 - r * 13, 206 + r * 9, 120 + r * 26, 10, r % 2 ? '#8a7890' : '#9f8ca2', 1); box(274, 30, 96, 178, '#b8a4b0', 6); box(286, 42, 72, 166, '#fff2cc'); const w = 36 * q; box(286, 42, w, 166, '#7a5a5c'); box(358 - w, 42, w, 166, '#6d4f54'); if (q > 0.9) limb([[322, 44], [322, 206]], '#ffe7ac', 1.6);
        if (q < 0.9) poly([[286, 208], [358, 208], [300, 300], [120, 300]], `rgba(255,236,180,${0.25 * (1 - q)})`); [['scribe', 236, 0], ['magus3', 196, 1], ['philipg', 156, 2], ['elder', 116, 3], ['woman2', 78, 4], ['james', 40, 5], ['man2', 2, 6]].forEach(([w0, x, i]) => person(w0, x, 252 + (i % 2) * 6, { h1: q > 0.6 ? undefined : [24, -70 + Math.sin(now * 3 + i * 1.7) * 5], h2: q > 0.6 ? undefined : [18, -66 - Math.sin(now * 3 + i * 1.7) * 4], nod: q > 0.6 ? 0.42 : -0.05, rim: 0.5 * (1 - q), rimC: '255,226,160' })); });
    },
    /** 两座房子：左边沙地，右边岩石；中间一条山沟 */
    houses({ now, p }) {
      const v = cam(p, now), w = p.storm, f = p.fall, c = (a) => mix(a, '#3a4658', 0.52 * w), t = Math.sin(now * 2.6), wind = w * Math.sin(now * 5); if (w > 0.5) sky('storm', v, now, { sun: null, hills: ['#4a5560', '#3f4a54'], y: 180 }); else sky('day', v, now, { sun: [200, 34, 18], hills: ['#a5a08c', '#94936a'], y: 180 }); if (w > 0.02 && w < 0.98) { g.fillStyle = `rgba(30,38,52,${0.7 * Math.sin(Math.PI * w)})`; g.fillRect(-1700, -1000, 4000, 2600); }
      if (w > 0.3) lens(v, 0.2, () => { for (let n = 0; n < 10; n++) oval(-140 + n * 76 + Math.sin(now * 0.4 + n) * 12, 16 + (n % 3) * 15, 66, 21, `rgba(${n % 2 ? '52,62,76' : '70,82,96'},${0.9 * w})`); });
      lens(v, 1, () => {
        poly([[-1500, 1100], [-1500, 226], [40, 226], [180, 232], [214, 270], [1900, 270], [1900, 1100]], c('#dcc292')); for (let n = 0; n < 40; n++) oval(-420 + RN[n] * 620, 232 + RN[n + 40] * 40, 9, 1.8, c(n % 2 ? '#c9aa76' : '#ecd9b0'));
        poly([[222, 1100], [228, 268], [238, 236], [244, 212], [262, 206], [420, 204], [470, 196], [1900, 190], [1900, 1100]], c('#a08c7c')); poly([[238, 236], [244, 212], [262, 206], [420, 204], [430, 214], [280, 218], [262, 240], [256, 300], [228, 300], [228, 268]], c('#b8a492')); for (let n = 0; n < 9; n++) limb([[280 + n * 24, 224 + RN[n] * 40], [296 + n * 24, 220 + RN[n] * 40]], c('#877464'), 2);
        // 岩石上的那一座
        const rk = p.rock; if (rk < 0.9) { for (let n = 0; n < 5; n++) box(278 + n * 19, 200, 18, 8, c('#8f7c6c'), 1); } cot(276, 206, rk, w, w); if (rk < 0.9 && w < 0.1) { person('rockman', 250, 208, { lean: 0.38, h1: [38, -34 + 26 * Math.abs(Math.sin(now * 3))], h2: [34, -14] }); const hy = 208 - 38 + 26 * Math.abs(Math.sin(now * 3)); limb([[286, hy - 2], [286, hy - 18]], '#7a5236', 3); box(279, hy - 24, 14, 8, '#8d959c', 1); for (let n = 0; n < 4; n++) { const u = frac(now * 1 + n / 4); oval(288 + u * 16, 200 - u * 14, 2 + u * 3, 2 + u * 2, `rgba(240,234,222,${0.8 * (1 - u)})`); } }
        // 沙地上的那一座
        const sx = 56, sy = 236; if (f < 0.02) cot(sx, sy, p.sand, w * (1 - 0.6 * p.crack), w, p.crack); else { const PX = [[0, 0, 32, 26], [32, 0, 30, 26], [62, 0, 34, 26], [0, 26, 30, 24], [30, 26, 36, 24], [66, 26, 30, 24], [0, 50, 34, 26], [34, 50, 30, 26], [64, 50, 32, 26], [-7, 74, 60, 9], [50, 74, 54, 9]]; PX.forEach(([x, y, W1, h], n) => { const u = cl(f * 1.5 - (n < 9 ? (2 - Math.floor(n / 3)) * 0.12 : 0.05)), e = u * u; put(sx + x + W1 / 2 + (RN[n] - 0.35) * 70 * e, sy - y - h / 2 + (y - 8 + RN[n + 9] * 10) * e, 1, () => box(-W1 / 2, -h / 2, W1, h, c(n > 8 ? '#8a6442' : n % 2 ? '#cbb084' : '#dcc090'), 1), (RN[n + 20] - 0.5) * 2.6 * e); }); for (let n = 0; n < 8; n++) oval(sx + n * 14, sy - 26 * Math.sin(Math.PI * f) * RN[n], 26, 14, `rgba(200,190,170,${0.45 * Math.sin(Math.PI * f)})`); }
        if (p.sand > 0.6 && w < 0.3 && f < 0.02) { person('sandman', 168, 246, { face: 1, sit: 1, seat: 20, nod: -0.06, h1: [26, -46 + t * 3], h2: [-10, -26] }); box(152, 226, 28, 6, '#8a6442', 1); for (const u of [154, 174]) box(u, 230, 4, 16, '#6b4a32'); }
        if (w > 0.02) { const y0 = lerp(330, 236, w), q = [[-1500, 900]]; for (let x = -1500; x <= 262; x += 12) q.push([x, y0 + Math.sin(x * 0.05 + now * 5) * 4 + Math.sin(x * 0.021 - now * 3) * 5]); q.push([250, 900]); poly(q, 'rgba(104,92,80,.94)'); for (let n = 0; n < 16; n++) { const x = -200 + frac(RN[n] + now * 0.28) * 450; limb([[x, y0 + 12 + RN[n + 8] * 50], [x + 24, y0 + 9 + RN[n + 8] * 50]], 'rgba(214,204,186,.6)', 2.4); } const lx = -160 + frac(now * 0.13) * 380; put(lx, y0 + 6 + t * 3, 1, () => { limb([[-34, 0], [34, -4]], '#54403a', 8); limb([[18, -3], [34, -20]], '#54403a', 4); limb([[24, -3], [42, 8]], '#54403a', 4); }, 0.05 * t); for (let n = 0; n < 7; n++) { const u = frac(now * 1.2 + n / 7); oval(240 + RN[n] * 14, y0 + 2 - Math.sin(Math.PI * u) * 24, 2.8, 3.4, `rgba(236,232,222,${0.8 * (1 - u)})`); }
          if (w > 0.4) { S.rain(now, 0.6 * w); for (let n = 0; n < 8; n++) { const u = frac(now * 0.6 + n / 8); limb([[-160 + u * 640, 50 + n * 24], [-90 + u * 640, 44 + n * 24 + wind * 3]], `rgba(210,224,236,${0.3 * Math.sin(Math.PI * u)})`, 1.6); } } }
      });
    },
    /** 天黑，跟着那团光下山 */
    down({ now, p }) {
      const v = cam(p, now), w = 2.7, st = now * 4.6; land(v, now, w); front(v, now, w, 0); lens(v, 1, () => { const Y = HILL.y, x = p.x; X.jesus(x, Y(x) + 4, now, { lean: -0.12 }); [['peter', 46, 1], ['andrew', 92, 1], ['john', 134, 1], ['kidpa', 176, 1], ['mourning', 214, 1]].forEach(([q, o], i) => person(q, x + o, Y(x + o) + 6 + (i % 2) * 5, { face: -1, step: st + i, rim: 0.6 - i * 0.08, rimC: LIGHT.rim })); [['hothead', -58], ['oldhand', -104], ['woman2', -146]].forEach(([q, o], i) => person(q, x + o, Y(x + o) + 8, { face: -1, step: st + i * 2, rim: 0.5 - i * 0.1, rimC: LIGHT.rim })); X.A.crowd(-330, -20, 250, 16, now, { k: 1.1, time: 'night', seed: 8, spread: 14, face: -1 }); });
    },
    /** 石匠家的炉子：刻着账的木板 */
    burn({ now, p }) {
      const v = cam(p, now), u = p.in, t = Math.sin(now * 3); S.wash(['#3a2832', '#5a3e3a']); lens(v, 1, () => { box(-1500, -200, 3400, 440, '#6b4c40'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 20 + RN[n + 60] * 190, 30, 9, 'rgba(20,10,20,.16)', 2); box(-1500, -200, 3400, 216, '#3a2a2a'); flat(236, '#5a4038'); box(-10, 74, 84, 164, '#4a3228', 3); box(-3, 81, 70, 156, '#6b4a34'); box(16, 118, 34, 42, '#7f5a40', 2);
        glow(300, 206, 190, 0.75, '255,160,80'); poly([[246, 246], [252, 178], [272, 148], [328, 148], [348, 178], [354, 246]], '#8a5238'); poly([[328, 148], [348, 178], [354, 246], [330, 246]], '#6f402e'); g.beginPath(); g.ellipse(296, 246, 32, 46, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#2a1416'; g.fill(); S.blaze(296, 244, 46, 34 + 14 * u, now, 1); const bx = lerp(216, 288, ramp(u, 0.35, 1)), by = lerp(176, 230, ramp(u, 0.35, 1)); put(bx, by, lerp(0.8, 0.5, u), () => { box(-26, -20, 52, 40, u > 0.95 ? '#8a5a38' : '#d3ab72', 2); for (let n = 0; n < 10; n++) for (const r of [0, 1]) limb([[-21 + n * 4.6, -14 + r * 18], [-20.6 + n * 4.6, -4 + r * 18]], '#5a3522', 1.8); }, 0.5 * u); if (u > 0.7) S.blaze(292, 246, 40, 24, now + 2, u); person('mason', 196, 256, { nod: 0.16, lean: 0.12 * u, h1: [lerp(20, 38, u), lerp(-74, -44, u)], h2: [lerp(14, 32, u), lerp(-66, -40, u)], rim: 0.7, rimC: '255,170,90' }); for (let n = 0; n < 7; n++) { const q = frac(now * 0.5 + n / 7); oval(284 + RN[n] * 26 + Math.sin(now * 2 + n) * 4, 206 - q * 70, 1.4, 1.4, `rgba(255,190,110,${1 - q})`); } });
    },
    /** 弟弟家的门，夜里 */
    door({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.6), kn = p.knock > 0.6 ? Math.max(0, Math.sin(now * 7)) * (Math.sin(now * 1.3) > -0.2 && p.steps < 0.5 ? 1 : 0) : 0, u = p.steps; lane(v, now, 'night', '#d8bf96', 1); lens(v, 1, () => { block(150, 248, 240, 180, { c: '#d3b88c', time: 'night', seed: 3 }); box(202, 132, 76, 118, '#4a3f52', 3); box(209, 139, 62, 106, '#6a4c48', 1); for (let n = 1; n < 4; n++) limb([[209 + n * 15.5, 141], [209 + n * 15.5, 243]], '#4f3838', 1.8); for (const y of [158, 222]) box(209, y, 62, 6, '#4f3838'); box(209, 244, 62, 4.4, '#ffd58a'); limb([[271, 141], [271, 245]], '#ffd58a', 1.8); poly([[209, 248], [271, 248], [300, 268], [180, 268]], 'rgba(255,206,120,.4)'); glow(240, 246, 74, 0.8); oval(260, 194, 3.4, 3.4, '#b98a4a');
        if (u > 0.02) { const x = lerp(268, 238, u) + Math.sin(now * 4) * 1.5 * (1 - u); for (const o of [-6, 7]) box(x + o - 4, 243.6, 9, 5, '#3a2a30'); poly([[x - 12, 248], [x + 14, 248], [x + 20, 268], [x - 24, 268]], 'rgba(40,28,40,.4)'); }
        person('mason', p.x, 260, { step: st, nod: p.knock > 0.5 ? 0.04 : st ? 0.05 : 0.3, h1: p.knock > 0.5 ? [36 + kn * 5, -72] : undefined, rim: 0.4, rimC: '255,206,120' }); if (kn > 0.8) for (const [a, b] of [[8, -10], [12, -2], [9, 7]]) limb([[212 + a, 188 + b], [217 + a * 1.4, 188 + b * 1.5]], 'rgba(255,232,180,.8)', 1.6); });
    },
  });
};
MORE.landlady = robe(FOLK.woman, '#8f5f7f', '#6f4863', { wrap: '#e6c9d9', band: '#6f4863', sash: '#f0c46a' });
/** 一段石墙，f 1 倒成一堆 */
const wallOf = (S, f, y0) => { for (let r = 0; r < 7; r++) for (let n = 0; n < 6; n++) { const k = r * 6 + n, q = cl(f * 1.5 - (6 - r) * 0.07), x = 228 + n * 18 + (r % 2) * 7, y = y0 - 6 - r * 12, ex = 206 + RN[k] * 158, ey = y0 - 4 - RN[k + 60] * 20 * (1 - Math.abs(ex - 284) / 90) + RN[k + 9] * 8; S.put(lerp(x, ex, q), lerp(y, ey, q * q), 1, () => S.box(-8.4, -5.5, 16.8, 11, k % 3 ? '#cbb898' : '#b8a488', 2), (RN[k + 30] - 0.5) * 3 * q); } };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
