// 《马太福音》第 5 章，「讲成故事」的写法：没活干的石匠坐在山坡上听，两年没说话的弟弟坐在人群另一头。耶稣只画光；6、7 章接着同一个下午。p 里的 cx、cy、z 是镜头，w 是时辰。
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
const HX = { ...C0 };
const { START, BEATS: ROWS } = visits({
  hill: HB, rich: HX, salt: HX, city: HX, lamp: { ...HX, cover: 0, on: 1 }, stroke: { ...HX, gone: 0 }, site: { ...HX, fall: 0, shout: 0, leave: 0, bend: 0, deal: 0, oath: 0 },
  altar: { ...HX, x: 60, tie: 0, back: 0 }, home: { ...HX, x: 330 }, court: { ...HX, x: 60, deal: 0 }, cell: HX, well: { ...HX, turn: 0 }, divorce: { ...HX, open: 1, x: 214 }, mile: { ...HX, x: 30, sx: -20, h: 0 }, alley: { ...HX, x: 120, bx: 40 }, fields: HX, plot: HX, strict: { ...HX, x: 90 }, booth: { ...HX, greet: 0 },
}, [
  ['石匠是跟着人群走上山来的', 'hill', 7, { mx: 146, sit: 0, cx: 150, cy: 160, z: 1.15 }, { mx: 20, sit: 0, bl: 1 }],
  ['刚坐稳，他就看见了弟弟', 'hill', 6, { sit: 1, look: -1, cx: 128, cy: 182, z: 1.9 }],
  ['弟弟坐在人群的另一头', 'hill', 7, { cx: 34, cy: 150, z: 0.96 }],
  ['弟弟也看见了他，把脸转开了', 'hill', 5, { bl: -1, cx: -62, cy: 190, z: 2.4 }],
  ['耶稣在高处坐下了', 'hill', 7, { look: 1, sit: 0, cx: 270, cy: 150, z: 1.15 }],
  ['石匠又坐了回去', 'hill', 5, { sit: 1, bl: 1, cx: 180, cy: 172, z: 1.6 }],
  ['心灵贫穷的人有福了', 'hill', 6, { cx: 308, cy: 158, z: 2 }],
  ['仓里堆满粮食的人', 'rich', 7, { cx: 206, cy: 156, z: 1.1 }],
  ['坐在前面的一个女人刚死了丈夫', 'hill', 7, { mourn: 1, cx: 200, cy: 180, z: 2.5 }],
  ['一个老农夫笑了一声', 'plot', 7, { cx: 190, cy: 158, z: 1.35 }],
  ['石匠往人群那一头看了一眼', 'hill', 6, { look: -1, cx: 56, cy: 164, z: 1.35 }],
  ['谁会说他们有福呢', 'hill', 7, { look: 1, cx: 130, cy: 140, z: 0.82 }],
  ['盐要是没了味道', 'salt', 7, { cx: 200, cy: 196, z: 1.7 }],
  ['建在山上的城是藏不住的', 'city', 8, { cx: 200, cy: 120, z: 1.1 }],
  ['再拿一只斗扣在上面呢', 'lamp', 6, { cover: 1, cx: 204, cy: 168, z: 1.8 }],
  ['放在灯台上，它就照亮屋里', 'lamp', 6, { cover: 0, cx: 200, cy: 156, z: 1.3 }],
  ['四面墙都看得见', 'lamp', 6, { cx: 200, cy: 144, z: 0.95 }],
  ['有几个人交头接耳', 'hill', 6, { stir: 1, nod: 0.05, cx: 26, cy: 178, z: 1.7 }],
  ['而是要成全', 'hill', 6, { stir: 0, cx: 296, cy: 160, z: 1.7 }],
  ['就算天地都过去了', 'stroke', 8, { gone: 1, cx: 200, cy: 142, z: 1.22 }],
  ['文士讲解律法，法利赛人守律法', 'strict', 7, { x: 250, cx: 214, cy: 156, z: 1.35 }],
  ['这一条，他没有犯过', 'hill', 5, { cx: 150, cy: 176, z: 2.2 }],
  ['两年前，弟弟砌的一段墙倒了', 'site', 8, { fall: 1, shout: 1, cx: 190, cy: 158, z: 1.2 }],
  ['弟弟没有回嘴', 'site', 7, { bend: 1, leave: 1, cx: 268, cy: 160, z: 1.15 }],
  ['不敢往弟弟那边看', 'hill', 6, { nod: 0.46, cx: 144, cy: 180, z: 2.4 }],
  ['你在祭坛前献礼物的时候', 'altar', 9, { x: 220, cx: 210, cy: 150, z: 1.05 }],
  ['就把礼物留在祭坛前', 'altar', 7, { tie: 1, x: 84, back: 1, cx: 180, cy: 156, z: 1.25 }],
  ['那个人转过身，又走上了', 'home', 7, { x: 120, cx: 170, cy: 150, z: 1.1 }],
  ['和告他的人走在同一条路上', 'court', 7, { x: 190, deal: 1, cx: 196, cy: 160, z: 1.4 }],
  ['井边有个女人在打水', 'well', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['有个孩子赶快把手藏到了背后', 'hill', 5, { hide: 1, nod: 0.05, cx: 240, cy: 186, z: 2.6 }],
  ['丈夫写一张休书', 'divorce', 7, { open: 0, cx: 214, cy: 164, z: 1.35 }],
  ['然后他说到起誓', 'site', 7, { oath: 1, cx: 172, cy: 156, z: 1.5 }, { deal: 1, fall: 0, shout: 0, leave: 0, bend: 0 }],
  ['天是上帝的宝座', 'hill', 7, { hide: 0, cx: 240, cy: 112, z: 0.95 }],
  ['你不能让一根头发变白或变黑', 'hill', 5, { hand: 1, cx: 152, cy: 168, z: 3 }],
  ['是就说是，不是就说不是', 'hill', 5, { hand: 0, cx: 254, cy: 168, z: 1.4 }],
  ['有人打你的右脸', 'hill', 5, { cx: 316, cy: 156, z: 2.2 }],
  ['有个年轻人站起来', 'hill', 6, { rise: 1, stir: 1, cx: 92, cy: 160, z: 1.6 }],
  ['有人强迫你走一里路', 'mile', 7, { x: 170, sx: 90, cx: 160, cy: 156, z: 1.3 }],
  ['走到了一里的石碑', 'mile', 9, { x: 330, sx: 176, h: 1, cx: 250, cy: 160, z: 1.35 }],
  ['他都是转身走进另一条巷子', 'alley', 7, { x: 310, bx: 130, cx: 190, cy: 158, z: 1.25 }],
  ['湖上有一条船，停在那里', 'hill', 7, { rise: 0, stir: 0, cx: 90, cy: 100, z: 1.25 }],
  ['两块田挨在一起', 'fields', 9, { cx: 200, cy: 144, z: 1 }],
  ['太阳晒着整面山坡', 'hill', 7, { nod: -0.25, cx: 60, cy: 140, z: 0.98 }],
  ['税吏不也这样做吗', 'booth', 7, { greet: 1, cx: 200, cy: 160, z: 1.4 }],
  ['石匠的脸热了', 'hill', 5, { nod: 0.3, hand: 4, cx: 154, cy: 176, z: 2.7 }],
  ['像你们的天父是完全的一样', 'hill', 6, { hand: 0, nod: 0.05, cx: 300, cy: 96, z: 1.1 }],
  ['石匠砌了二十年的墙', 'hill', 6, { hand: 2, nod: 0.42, cx: 164, cy: 196, z: 3.2 }],
  ['他又往人群那一头看过去', 'hill', 5, { hand: 0, nod: 0, look: -1, bhere: 0, cx: 120, cy: 172, z: 1.8 }],
  ['弟弟坐的那个地方，空了', 'hill', 8, { w: 0.35, cx: -40, cy: 186, z: 1.7 }],
]);
export const BEATS = ROWS;

const MORE = { ...CROWD, landlord: robe(FOLK.elder, '#7a3f6a', '#5c2e50', { turban: '#e6c77a', sash: '#f0b451', edge: '#f4cf7d', beard: '#5a4a40', hair: '#5a4a40' }), wifey: robe(FOLK.woman2, '#8f6a8a', '#70516c', { wrap: '#d9c0d6', band: '#70516c' }), looker: robe(FOLK.man2, '#7a6a52', '#5d503d', { wrap: undefined }), pilgrim: robe(FOLK.brother, '#5f7fa0', '#48627d', { sash: '#e2c27a' }) };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, oil, sheep } = S, { block, table } = X.A, { hill } = makeHill(S, X, g);
  /** 镇上的一排房子，做背景 */
  const lane = (v, now, c = '#d8bf96') => { sky('day', v, now, { sun: [320, 14, 15], hills: ['#a5a08c', '#94936a'], y: 176 }); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, '#c9b084'); for (let n = -9; n < 16; n++) block(n * 74, 212, 70, 60 + RN[n + 20] * 34, { c, seed: n + 20 }); }); lens(v, 1, () => { flat(228, '#cdb283'); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 236 + RN[n + 50] * 60, 6 + RN[n + 90] * 9, 2, n % 2 ? '#b79a6c' : '#e0c99c'); }); };
  return named(START, {
    hill,
    /** 有地有羊有粮的人 */
    rich({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 1.2); sky('day', v, now, { sun: [330, 18, 16], hills: ['#b3a985', '#a19a70'], y: 176 }); lens(v, 0.7, () => { flat(196, '#b9b768'); S.wheat(-700, 1000, 214, 34, now); });
      lens(v, 1, () => { flat(226, '#c2ad72'); block(196, 236, 190, 150, { c: '#e2c9a0', seed: 4 }); box(232, 126, 104, 110, '#5a3c2e', 3); poly([[234, 236], [250, 206], [270, 182], [288, 174], [306, 184], [322, 208], [334, 236]], '#dfae46'); poly([[288, 174], [306, 184], [322, 208], [334, 236], [296, 236]], '#c8943a'); for (let n = 0; n < 70; n++) { const u = (RN[n] - 0.5) * 2, y = 182 + RN[n + 70] * 52, x = 285 + u * (y - 172) * 0.72; limb([[x - 2, y], [x + 2, y - 1.6]], n % 2 ? '#f4d27c' : '#b98a30', 1.8); } box(228, 118, 112, 9, '#7a5a3e', 1); for (const [x, k] of [[352, 1], [378, 0.8]]) X.basket(x, 252, k * 1.1, { loaf: 5 });
        for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) sheep(-90 + n * 40 + r * 16, 236 + r * 18, 0.95, now + n, n % 2 ? '#f2ead9' : '#e4d6bd', n % 3 ? 1 : -1, n % 2); person('landlord', 176, 256, { h1: [27, -52], h2: [20, -50], nod: -0.1 + 0.02 * t }); person('hired', 420, 250, { face: -1, h1: [24, -70], h2: [18, -66] }); oval(394, 176, 15, 13, '#c9a266'); });
    },
    /** 倒在路上的盐，被人踩过去 */
    salt({ now, p }) {
      const v = cam(p, now); lane(v, now); lens(v, 1, () => { box(-1600, 236, 3600, 60, '#d9c296'); jar(96, 246, 1.1, '#b8683c'); put(122, 246, 1, () => { poly([[-9, 0], [-16, -10], [-10, -17], [6, -9], [8, 0]], '#a35a33'); }); poly([[110, 252], [140, 238], [176, 232], [220, 236], [270, 250], [300, 258], [200, 264], [120, 260]], '#f4f1e8'); poly([[176, 232], [220, 236], [270, 250], [230, 252]], '#dcd9d2'); for (let n = 0; n < 40; n++) oval(110 + RN[n] * 230, 246 + RN[n + 40] * 20, 1.8, 1.3, '#fffdf6');
        [['man2', 0, 1], ['woman2', 170, -1], ['hired2', 330, 1]].forEach(([w, o, f], i) => { const u = frac(now * 0.06 + o / 500), x = f > 0 ? -60 + u * 520 : 460 - u * 520; person(w, x, 258 + i * 5, { face: f, step: now * 6 + i }); }); for (let n = 0; n < 5; n++) limb([[168 + n * 22, 252 + (n % 2) * 5], [176 + n * 22, 253 + (n % 2) * 5]], '#b9ae98', 3.4); });
    },
    /** 夜路上看见的山城 */
    city({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [60, 14, 12], hills: ['#2c3364', '#232950'], y: 196 }); lens(v, 0.6, () => { poly([[-1500, 1100], [-1500, 226], [-40, 214], [70, 150], [130, 112], [280, 110], [340, 156], [470, 212], [1900, 230], [1900, 1100]], '#2f3764'); glow(204, 88, 170, 0.6); for (let r = 0; r < 3; r++) for (let n = 0; n < 7 - r; n++) { const x = 128 + r * 11 + n * 22, y = 116 - r * 15, h = 22 + RN[n + r * 8] * 9; box(x, y - h, 21, h + 4, r % 2 ? '#5a5680' : '#6a628a'); if ((n + r) % 4 !== 3) { box(x + 7, y - h + 7, 6, 8, '#ffd58a'); glow(x + 10, y - h + 11, 17, 0.5); } } box(190, 42, 20, 40, '#6a628a'); box(196, 50, 8, 10, '#ffd58a'); glow(200, 55, 28, 0.6); });
      lens(v, 1, () => { flat(232, '#333a5e'); poly([[90, 420], [170, 252], [214, 236], [224, 236], [200, 256], [240, 420]], '#565c80'); for (let n = 0; n < 9; n++) S.bush(-200 + n * 90, 240, 0.8, '#262d4c'); const st = now * 5; person('pilgrim', 96, 262, { step: null, h1: [30, -96 + Math.sin(now) * 1], rim: 0.2 }); S.donkey(38, 264, 1, now, { load: 1 }); });
    },
    /** 没有窗的屋子和一盏灯。cover 1 斗扣在灯上 */
    lamp({ now, p }) {
      const v = cam(p, now), q = 1 - cl(p.cover * 1.05), c = (a, b) => mix(a, b, 0.12 + 0.88 * q), t = Math.sin(now * 1.3); S.wash([c('#17131f', '#8a5f42'), c('#17131f', '#a87a54')]); lens(v, 1, () => {
        for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 10 + RN[n + 60] * 200, 30, 10, 'rgba(20,10,20,.13)', 2); box(-1500, -200, 3400, 216, c('#120e18', '#54382e')); flat(234, c('#1c1722', '#a07a56')); poly([[70, 244], [330, 244], [376, 282], [24, 282]], c('#231a26', '#8f4038')); limb([[26, 280], [374, 280]], c('#2a2230', '#e0b060'), 2);
        for (const x of [330, 356]) jar(x, 246, x > 340 ? 0.8 : 1.05, c('#3a2a30', '#b8683c')); box(40, 120, 60, 7, c('#241a20', '#6b4530'), 2); for (const x of [52, 70, 88]) jar(x, 120, 0.5, c('#3a2a30', '#c98a5a'));
        glow(200, 150, 300, 0.55 * q, '255,190,100'); limb([[200, 250], [200, 176]], c('#3a2c28', '#8a6a3c'), 4); limb([[186, 250], [214, 250]], c('#3a2c28', '#8a6a3c'), 5); limb([[188, 175], [212, 175]], c('#3a2c28', '#b8925a'), 4); oil(200, 173, 1.15, now, 1);
        [['woman', 110, 1, 1], ['kid', 148, 1, 0.72], ['man', 290, -1, 1], ['kid', 254, -1, 0.66]].forEach(([w, x, f, k], i) => person(w, x, 256, { k, face: f, sit: 1, seat: 10, legs: 'cross', nod: 0.05 * t * (i % 2 ? 1 : -1), rim: 0.6 * q, rimC: '255,206,130', h1: i === 0 && q > 0.5 ? [28, -30 + t * 3] : undefined }));
        if (p.cover > 0.02) { const by = lerp(70, 178, cl(p.cover)); g.fillStyle = `rgba(10,8,20,${0.66 * (1 - q)})`; g.fillRect(-1700, -1000, 4000, 2600); poly([[176, by - 48], [224, by - 48], [232, by], [168, by]], mix('#6b4c30', '#b98a4e', q)); for (let r = 0; r < 4; r++) limb([[175 - r * 2, by - 40 + r * 11], [225 + r * 2, by - 40 + r * 11]], mix('#4a3422', '#8a6234', q), 2); limb([[168, by], [232, by]], mix('#7a5a38', '#d9ae6c', q), 3); if (q < 0.3) glow(200, by + 2, 44, 0.5); }
      });
    },
    /** 一大张书卷，最后一笔。gone 天地都暗下去，那一笔还在 */
    stroke({ now, p }) {
      const v = cam(p, now), q = p.gone; sky('day', v, now, { sun: [330, 18, 16], hills: ['#a5a08c', '#94936a'], y: 196 }); lens(v, 0.7, () => flat(208, '#b3ae6a')); g.fillStyle = `rgba(8,8,24,${0.93 * q})`; g.fillRect(-1700, -1000, 4000, 2600); if (q > 0.3) lens(v, 0.12, () => S.stars(0.5 * q, now));
      lens(v, 1, () => { glow(206, 140, 210, 0.35 * q, '255,226,160'); box(66, 62, 268, 152, '#ecdcb2'); box(66, 62, 268, 10, '#d9c592'); box(66, 204, 268, 10, '#d9c592'); for (const x of [62, 338]) { box(x - 9, 50, 18, 176, '#d8c08a', 6); limb([[x, 38], [x, 238]], '#7a4e30', 6); oval(x, 36, 7, 7, '#a8703f'); oval(x, 240, 7, 7, '#a8703f'); }
        for (let r = 0; r < 6; r++) for (let n = 0; n < 22; n++) { const x = 90 + n * 10, y = 88 + r * 19, k = RN[(r * 22 + n) % 400]; if (r === 5 && n > 12) break; limb([[x, y - 4 + k * 3], [x + 5, y - 4 + k * 4]], 'rgba(74,48,36,.75)', 2); if (k > 0.45) limb([[x + 5, y - 4], [x + 4.4, y + 5]], 'rgba(74,48,36,.75)', 1.8); }
        const e = 0.7 + 0.3 * Math.sin(now * 2); glow(224, 181, 30, 0.9 * (0.4 + 0.6 * q) * e, '255,190,90'); limb([[222, 177], [224, 184]], '#7a2f1c', 2.6); });
    },
    /** 两年前的工地：弟弟砌的墙倒了；deal 1 = 平常日子，石匠跟买主起誓 */
    site({ now, p, B }) {
      const v = cam(p, now), d = p.deal > 0.5, f = d ? 0 : p.fall, t = Math.sin(now * 2); lane(v, now); lens(v, 1, () => {
        wallOf(S, f, 246, now); if (f > 0.05 && f < 0.98) for (let n = 0; n < 7; n++) oval(236 + n * 20, 246 - 26 * Math.sin(Math.PI * f) * RN[n], 22, 12, `rgba(226,206,168,${0.5 * Math.sin(Math.PI * f)})`);
        for (let n = 0; n < 5; n++) box(20 + (n % 3) * 20, 238 - Math.floor(n / 3) * 11, 19, 10, n % 2 ? '#b8a488' : '#cbb898', 2);
        if (d) { const o = p.oath; person('mason', 128, 256, { h1: [14, lerp(-46, -106, o) + t * 1.5], h2: [26, -48], nod: -0.12 * o }); person('man2', 196, 256, { face: -1, h1: [12, -70], h2: [18, -48], nod: 0.04 * t }); return; }
        for (const [w, x, k] of [['woman2', 66, 0], ['man', 30, 1], ['elder', -6, 2]]) person(w, x, 252, { nod: 0.02 * t * (k + 1), h1: f > 0.6 && k === 0 ? [12, -76] : undefined });
        const lv = p.leave, bx = lerp(312, 398, ramp(lv, 0.45, 1)), walk = lv > 0.45 && lv < 0.99, bd = p.bend > 0.02 && lv < 0.45 ? Math.sin(Math.PI * cl(lv / 0.45)) : 0; person('masonyoung', 160, 256, { h1: p.shout > 0.4 ? [38, -76 + t * 3] : undefined, h2: p.shout > 0.4 ? [12, -50] : undefined, lean: 0.12 * p.shout });
        person('bro', bx, 258, { face: lv > 0.45 ? 1 : -1, step: walk ? now * 5 : null, nod: 0.36, lean: 0.75 * bd, h1: bd > 0.2 ? [26, -8] : lv > 0.4 ? [10, -40] : undefined }); if (lv > 0.3) { const h = lv > 0.45 ? 1 : -1; limb([[bx + h * 11, 220], [bx + h * 14, 230]], '#6b4530', 3); poly([[bx + h * 10, 230], [bx + h * 18, 230], [bx + h * 14, 243]], '#8d959c'); }
      });
    },
    /** 圣殿院子里的祭坛 */
    altar({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 5), bk = p.back > 0.02; X.court(v, now, { crowd: 16 }); lens(v, 1, () => { S.altar(318, 250, 1.35, now, 34); person('zechariah', 366, 252, { face: -1, h1: [26, -58], h2: [20, -54] }); person('elder', -10, 250, {}); person('man', -44, 250, { nod: 0.05 });
        const x = p.x, lx = bk ? 254 : x + 34; sheep(lx, 258, 1, now, '#fbf6ea', 1); limb([[lx + 12, 238], [bk ? 288 : x + 14, bk ? 236 : 216]], '#8a6a44', 1.8); person('pilgrim', x, 260, { face: bk ? -1 : 1, step: st, nod: p.tie > 0.5 ? 0.05 : p.x > 200 ? 0.34 : 0.05, h1: bk ? undefined : [16, -46] }); });
    },
    home({ now, p, B }) { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { oval(p.x, 259, 22, 4, 'rgba(50,30,30,.25)'); person('pilgrim', p.x, 258, { face: -1, step: now * 5.4, lean: 0.08, h1: [14, -56] }); S.staff(p.x - 15, 258, 96); for (let n = 1; n < 8; n++) oval(p.x + n * 24, 258 + (n % 2) * 4, 5, 1.8, 'rgba(110,70,60,.4)'); }); },
    /** 欠债的人和告他的人；deal 谈妥，握手 */
    court({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now, 5), d = st === null ? 1 : 0; X.road(v, now, { city: 1 }); lens(v, 1, () => { const x = p.x; person('taxman2', x + 34, 258, { face: d ? -1 : 1, step: st && st + 1, h1: d ? [18, -56] : [12, -52], nod: 0.06 }); person('looker', x - 24, 258, { step: st, h1: d ? [38, -56] : [10, -48], lean: 0.06 * d }); if (!d) X.A.scroll(x + 47, 208, 0.7, 0.2); else X.A.scroll(x + 26, 262, 0.7, 0.2); }); },
    /** 井边 */
    well({ now, p }) { const v = cam(p, now), t = Math.sin(now * 1.6); lane(v, now, '#d3b68c'); lens(v, 1, () => { block(16, 246, 90, 176, { c: '#d8bd92', seed: 3 }); S.well(268, 254, 1.25); limb([[262, 226], [262, 196 + t * 8]], '#8a6a44', 2); person('woman', 306, 258, { face: -1, h1: [38, -52 + t * 7], h2: [32, -40 - t * 5], lean: 0.18 }); jar(338, 258, 1.05); person('looker', 118, 256, { h1: [8, -52], h2: [12, -48], lean: -0.06 }); }); },
    /** 门外的女人，手里一张休书 */
    divorce({ now, p }) { const v = cam(p, now); X.town(v, now, { open: Math.max(0, p.open), lit: 0 }); lens(v, 1, () => { if (p.open > 0.4) person('looker', 252, 238, { face: -1, k: 0.96, h1: [34, -62] }); poly([[84, 256], [92, 236], [116, 236], [124, 256]], '#8f6a4a'); limb([[96, 238], [104, 230], [112, 238]], '#5a3f2c', 2); person('wifey', 160, 260, { face: -1, nod: 0.42, h1: [24, -50], h2: [20, -44] }); X.A.scroll(135, 208, 0.55, 0.7); }); },
    /** 罗马人的路，一里的石碑 */
    mile({ now, p, B }) {
      const v = cam(p, now), sg = going(p, B, 'x', now, 5.4), ss = going(p, B, 'sx', now, 5.4); X.road(v, now, {}); lens(v, 1, () => { box(212, 172, 24, 72, '#cfc4ae', 5); box(228, 174, 8, 70, '#a99c86', 3); box(206, 238, 36, 9, '#b8ab94', 2); limb([[218, 190], [218, 204]], '#8a7c68', 2.4);
        person('gsoldier', p.sx, 256, { step: ss, h1: p.h > 0.5 && ss === null ? [38, -62] : undefined }); person('carrier', p.x, 260, { step: sg ?? null, lean: 0.24, h1: [22, -64], h2: [14, -70] }); put(p.x - 6, 182, 1, () => { box(-22, -16, 34, 34, '#7a5236', 6); box(-22, -4, 34, 5, '#b8433a'); oval(-6, -20, 17, 7, '#c9a266'); limb([[-20, -26], [14, -26]], '#8d959c', 4); }); });
    },
    /** 街上看见弟弟，石匠转身走进另一条巷子 */
    alley({ now, p, B }) {
      const v = cam(p, now), sm = going(p, B, 'x', now, 5.6), sb = going(p, B, 'bx', now, 5); lane(v, now); lens(v, 1, () => { block(-60, 244, 150, 150, { c: '#dcc59c', seed: 2 }); box(276, 96, 62, 150, '#6b5544'); poly([[276, 246], [338, 246], [322, 212], [292, 212]], '#8f7658'); person('mason', p.x, 250, { step: sm, nod: 0.16, lean: 0.08 }); block(334, 250, 190, 172, { c: '#d3b88c', seed: 6 }); block(196, 246, 82, 158, { c: '#e0caa2', seed: 9 });
        if (p.x < 268) person('mason', p.x, 256, { step: sm, nod: 0.16, lean: 0.08 }); person('bro', p.bx, 262, { step: sb, nod: sb ? 0 : 0.2, h1: [16, -48] }); X.basket(p.bx + 18, 232, 0.8, { loaf: 3 }); });
    },
    /** 老农夫种别人的地，主人在田边看着 */
    plot({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 2.2); sky('day', v, now, { sun: [70, 30, 18], hills: ['#b3a985', '#a19a70'], y: 176 }); lens(v, 0.8, () => { flat(200, '#b9b46c'); S.house(330, 206, 1.1); X.olive(392, 208, 0.7, now); }); lens(v, 1, () => { flat(216, '#94713f'); for (let q = 0; q < 6; q++) limb([[-1500, 224 + q * 13], [1900, 224 + q * 13]], '#7d5e32', 4); for (let n = 0; n < 46; n++) limb([[-300 + n * 18, 226 + (n % 5) * 13], [-298 + n * 18, 217 + (n % 5) * 13]], '#8fb04f', 2.4);
        person('oldhand', 150, 256, { lean: 0.42, h1: [38, -26 + t * 4], h2: [28, -38 + t * 4] }); limb([[176, 214 + t * 4], [206, 258 + t * 2]], '#7a5236', 3.4); poly([[202, 254 + t * 2], [218, 250 + t * 2], [214, 262 + t * 2]], '#7f8890'); person('landlord', 278, 244, { face: -1, h1: [28, -70], h2: [10, -50] }); });
    },
    /** 街上的法利赛人和文士，大家给他们让路 */
    strict({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now, 4.6); lane(v, now, '#d3b68c'); lens(v, 1, () => { for (const [w, x, f] of [['woman2', 40, 1], ['man2', 366, -1], ['hothead', 330, -1]]) person(w, x, 246, { face: f, nod: 0.4, lean: 0.12 }); person('pharisee', p.x, 258, { step: st, nod: -0.12, h1: [16, -56], h2: [22, -52] }); X.A.scroll(p.x + 21, 206, 0.6, 0.1, 1.2); person('scribe', p.x - 48, 260, { step: st && st + 1, nod: -0.1, h1: [14, -54] }); }); },
    /** 收税的棚子：收税的人招呼收税的人 */
    booth({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2); lane(v, now); lens(v, 1, () => { limb([[96, 250], [96, 120]], '#6b4a32', 6); limb([[236, 250], [236, 120]], '#6b4a32', 6); poly([[76, 124], [96, 98], [246, 98], [262, 124]], '#a8503f'); for (let n = 0; n < 5; n++) poly([[78 + n * 38, 124], [96 + n * 38, 124], [88 + n * 38, 138]], n % 2 ? '#e6d3ac' : '#a8503f'); person('taxman', 148, 250, { h1: [30, -78 + t * 4], h2: [22, -46] }); X.A.table(166, 262, 128); X.coins(150, 238, 10, 1.1, 40, 4); X.A.scroll(196, 233, 0.6, 0.7); person('taxman2', 268, 258, { face: -1, h1: [30, -80 - t * 4], h2: [10, -44] }); person('man2', 350, 252, { face: 1, nod: 0.2, h1: [12, -50] }); person('woman2', 390, 254, { face: 1, nod: 0.1 }); }); },
    /** 两块田，一道矮石墙；先晒太阳，再下雨 */
    fields({ now, p, s }) {
      const v = cam(p, now), r = ramp(s, 3.6, 6), t = Math.sin(now * 2.2); sky('day', v, now, { sun: [200, 26, 18], hills: ['#a5a08c', '#94936a'], y: 176 }); if (r > 0.02) { g.fillStyle = `rgba(84,104,124,${0.5 * r})`; g.fillRect(-1700, -1000, 4000, 1180); lens(v, 0.2, () => { for (let n = 0; n < 9; n++) oval(-120 + n * 80 + Math.sin(now * 0.3 + n) * 8, 18 + (n % 3) * 12, 62, 19, `rgba(${n % 2 ? '120,134,150' : '148,160,172'},${0.9 * r})`); }); }
      lens(v, 1, () => { flat(198, '#97803f'); for (let n = -12; n < 18; n++) limb([[200 + n * 18, 200], [200 + n * 54, 340]], '#7f6a36', 3); for (let q = 0; q < 4; q++) for (let n = -10; n < 16; n++) { const x = 200 + (n + 0.5) * (22 + q * 9), y = 212 + q * 18; limb([[x, y], [x - 3, y - 7 - q], [x, y - 2], [x + 4, y - 8 - q]], '#8fb04f', 2.4); } for (let n = 0; n < 12; n++) box(186 + (n % 2) * 6 - n * 0.6, 192 + n * 8, 20 + n * 1.2, 8, n % 2 ? '#a8987c' : '#c0b092', 2);
        person('oldhand', 92, 252, { lean: 0.34, h1: [36, -34 + t * 3], h2: [26, -44 + t * 3] }); limb([[118, 206 + t * 3], [140, 250 + t]], '#7a5236', 3); person('looker', 314, 252, { face: -1, h1: [24, -56], h2: [-8, -46] }); if (r > 0.05) S.rain(now, 0.55 * r); });
    },
  });
};
/** 一段石墙，f 1 倒成一堆 */
const wallOf = (S, f, y0, now) => { for (let r = 0; r < 7; r++) for (let n = 0; n < 6; n++) { const k = r * 6 + n, q = cl(f * 1.5 - (6 - r) * 0.07), x = 228 + n * 18 + (r % 2) * 7, y = y0 - 6 - r * 12, ex = 206 + RN[k] * 158, ey = y0 - 4 - RN[k + 60] * 20 * (1 - Math.abs(ex - 284) / 90) + RN[k + 9] * 8; S.put(lerp(x, ex, q), lerp(y, ey, q * q), 1, () => S.box(-8.4, -5.5, 16.8, 11, k % 3 ? '#cbb898' : '#b8a488', 2), (RN[k + 30] - 0.5) * 3 * q); } };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
