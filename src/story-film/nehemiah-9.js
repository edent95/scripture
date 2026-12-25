// 《尼希米记》第 9 章，「讲成故事」：节期过了，全城的人穿着麻布站着，听利未人把祖先的事从头讲一遍。早晨的太阳把影子投在新修的城墙上，故事就在影子里演；太阳升高，影子没了，墙前只剩下今天的人。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { NEH_FOLK, nehemiahStage } from './nehemiah-stage.js';

const SH = '#8d6157', sack = (b, cloth, shade, more = {}) => ({ ...b, cloth, top: cloth, shade, edge: shade, sash: '#5a4a40', ...more });
const flat = (more = {}) => ({ skin: SH, hair: SH, top: SH, edge: SH, cloth: SH, shade: SH, sash: SH, far: SH, gown: 1, ...more });
const { mother, girl, levite } = NEH_FOLK;
const MORE = {
  ...NEH_FOLK,
  // 麻布衣服；头巾留着原来的颜色，认得出是谁
  motherS: sack(mother, '#92806c', '#75654f', { wrap: '#cfc4d8', band: '#6a5890' }), girlS: sack(girl, '#a08c74', '#816f58', { sash: '#d89a9a' }),
  s1: sack(NEH_FOLK.official, '#8a7a62', '#6c5e49', { wrap: '#b8ac94', band: '#6c5e49' }), s2: sack(NEH_FOLK.porter2, '#97846a', '#786850', { turban: 0 }), s3: sack(NEH_FOLK.priestj, '#a39479', '#84765d', { wrap: '#c9bfa8', band: '#84765d' }), s4: sack(NEH_FOLK.mother, '#87745f', '#6a5a47', { wrap: '#bfa9a4', band: '#6a5a47' }),
  lev1: sack(levite, '#b0a48c', '#8d8269', { wrap: '#ddd5c2', band: '#8a5a8a', sash: '#8a5a8a' }), lev2: sack(levite, '#a89a80', '#867a62', { wrap: '#d3cab4', band: '#6f8f9a', sash: '#6f8f9a', beard: '#8a8078', hair: '#8a8078' }),
  sh: flat({ beard: SH, wrap: SH, band: SH }), shw: flat({ wrap: SH, band: SH }), shk: flat(), shn: flat({ beard: SH, gown: 0 }), shs: flat({ beard: SH, gown: 0, turban: SH }),
};
const P = { cx: 200, cy: 150, z: 1, kneel: 0, bow: 0, nod: 0 }, N = { cx: 200, cy: 150, z: 1.5, look: 0, grip: 0 }, T = { cx: 260, cy: 140, z: 1.2, up: 0 }, H = { cx: 200, cy: 140, z: 0.95 };
const START = {
  bare: { cx: 200, cy: 130, z: 0.8, go: 0 }, crowd: { ...P, z: 0.85 }, close: { ...N, z: 1.2 }, stairs: T, tall: { ...H, z: 0.8, rise: 0 }, world: H, abram: { ...H, x: 60 }, walk: { ...H, z: 1.1 }, slaves: { ...H, z: 1.1 }, sea: { ...H, open: 0 }, bread: { ...H, z: 1.1 }, stairsB: { ...T, z: 1.6 }, stiff: { ...H, turn: 0 }, calf: H, forty: { ...H, z: 0.85 }, feet: { ...H, cx: 160, cy: 170, z: 2 }, full: H, back: { ...H, go: 0 },
  war: { ...H, on: 0, save: 0 }, war2: { ...H, on: 0, save: 0, z: 1.2 }, hush: { ...P, z: 1.2, nod: 1 }, fall: { ...H, go: 0 }, noon: { ...H, z: 1.1, sun: 0 }, stairsN: { ...T, up: 0 }, closeN: { ...N, z: 1.6 }, crowdN: { ...P, z: 1.2 }, cart: { cx: 160, cy: 150, z: 1, go: 0 }, stay: { ...P, z: 1.1, nod: 1 }, scroll: { cx: 200, cy: 150, z: 1.2, lay: 0 },
};
export const BEATS = chain(START, [
  ['石头又露了出来', 'bare', 8, { cx: 190, cy: 150, z: 1.05, go: 1 }],
  ['样子和上回不一样', 'crowd', 7, { cx: 180, cy: 165, z: 1.25 }],
  ['手里牵着女儿', 'close', 7, { cx: 206, cy: 180, z: 1.9 }],
  ['另外半个上午，都跪在地上', 'crowd', 7, { cx: 210, cy: 160, z: 1.05, kneel: 1, bow: 1 }],
  ['为什么要我们来认', 'close', 7, { cx: 214, cy: 176, z: 2.5, look: 1, grip: 1 }],
  ['几个利未人站到台阶上', 'stairs', 7, { cx: 270, cy: 130, z: 1.5, up: 1 }],
  ['跪着的人都站了起来', 'tall', 8, { cx: 200, cy: 150, z: 1.05, rise: 1 }],
  ['利未人从最早的时候说起', 'world', 8, { cx: 200, cy: 120, z: 1.2 }],
  ['然后说到一个人', 'abram', 8, { cx: 214, cy: 126, z: 1.45, x: 220 }],
  ['好像真有一队人背着包袱', 'walk', 8, { cx: 180, cy: 170, z: 1.6 }],
  ['后代在埃及作了奴隶', 'slaves', 7, { cx: 230, cy: 128, z: 1.4 }],
  ['他们从中间走了出去', 'sea', 8, { cx: 210, cy: 126, z: 1.25, open: 1 }],
  ['他们饿了，你从天上赐饼', 'bread', 7, { cx: 200, cy: 124, z: 1.4 }],
  ['利未人换了一口气', 'stairsB', 6, { cx: 292, cy: 116, z: 2.3 }],
  ['硬着脖子，不听你的诫命', 'stiff', 7, { cx: 220, cy: 126, z: 1.4, turn: 1 }],
  ['他们还铸了一头牛犊', 'calf', 7, { cx: 216, cy: 126, z: 1.3 }],
  ['女儿以为故事到这里就完了', 'forty', 7, { cx: 246, cy: 140, z: 1.05 }],
  ['脚也没有肿起来', 'feet', 7, { cx: 196, cy: 176, z: 2.4 }],
  ['住进别人盖的房子', 'full', 7, { cx: 214, cy: 126, z: 1.35 }],
  ['扔在背后', 'back', 7, { cx: 236, cy: 144, z: 1.35, go: 1 }],
  ['交在敌人手里', 'war', 8, { cx: 210, cy: 126, z: 1.2, on: 1 }],
  ['丢给敌人，他们再喊', 'war2', 8, { cx: 200, cy: 140, z: 0.95, on: 1, save: 1 }],
  ['墙底下的人低着头听', 'hush', 7, { cx: 130, cy: 170, z: 1.9 }],
  ['城破了，人也被带走了', 'fall', 8, { cx: 200, cy: 128, z: 1.15, go: 1 }],
  ['太阳升高了', 'noon', 8, { cx: 200, cy: 150, z: 1.0, sun: 1 }],
  ['故事讲到了今天', 'stairsN', 7, { cx: 290, cy: 120, z: 1.8 }],
  ['女儿听出来了', 'closeN', 6, { cx: 220, cy: 186, z: 2.6 }],
  ['我们今天是奴仆', 'crowdN', 7, { cx: 200, cy: 150, z: 0.8 }],
  ['她不是已经回家了吗', 'closeN', 7, { cx: 204, cy: 168, z: 2.0, look: 1 }],
  ['头几袋还是要装上车', 'cart', 8, { cx: 296, cy: 156, z: 1.12, go: 1 }],
  ['祷告没有一个圆满的结尾', 'stairsN', 6, { cx: 280, cy: 140, z: 1.2, up: 1 }],
  ['人还是站着，没有散', 'stay', 7, { cx: 200, cy: 145, z: 0.75 }],
  ['放上一张空白的皮卷', 'scroll', 8, { cx: 204, cy: 180, z: 1.8, lay: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = nehemiahStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam } = S;
  const wrap = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  const CL = ['#8f7d66', '#9c8a70', '#7f6f5c', '#a4937a', '#887560'], WR = ['#b8ac94', '#c9bfa8', '#a99b86', '#bfa9a4', '#aab0ac'];
  /** 背对着我们、穿麻布的一个人；bow 伏下去 */
  const mini = (x, y, k, n, bow = 0) => put(x, y, k, () => { const c = CL[((n % 5) + 5) % 5], w = WR[((n * 3 % 5) + 5) % 5]; if (bow > 0.5) { oval(0, -13, 22, 14, c); oval(19, -8, 9, 8, w); return; } const h = lerp(62, 40, bow); J.behind(c, w, h, n); for (const [u, v] of [[-4, -21], [3, -19], [-12, -1], [9, 2]]) oval(u, -h + v, 1.3, 0.8, 'rgba(96,66,48,.55)'); });
  const rows = (now, o = {}) => { [[o.y ?? 276, 0.98, 0], [(o.y ?? 276) + 34, 1.2, 17]].forEach(([y, k, s]) => { for (let n = 0, x = -420; x < 900; x += 34 * k, n++) { const i = n + s; if (o.gap && Math.abs(x - o.gap) < 52) continue; mini(x + RN[i] * 9, y + RN[i + 200] * 6 + Math.sin(now * 1.1 + i) * 0.6, k, i, o.bow ?? 0); } }); };
  const T0 = (time) => J.tone(time);
  /** 大台阶，利未人站在上面 */
  const steps = (time) => { const t = T0(time); for (let n = 0; n < 5; n++) { const y = 240 - n * 14; box(196 + n * 18, y - 14, 520, 15, t(n % 2 ? '#d8c096' : '#cdb489')); box(196 + n * 18, y - 14, 520, 3, t('#ecd9b2')); } };
  const levites = (now, up, o = {}) => { [['lev1', 292, 0], ['lev2', 340, 1], ['lev1', 388, 2], ['lev2', 436, 3], ['lev1', 484, 4]].forEach(([w, x, n]) => { const q = Math.sin(now * 1.7 + n) * 3; person(w, x, 170, { k: 0.96, face: -1, nod: lerp(0.08, -0.22, up), h1: [lerp(20, 30, up), lerp(-60, -92, up) + q], h2: up > 0.05 ? [lerp(12, 24, up), lerp(-50, -84, up) - q] : [14, -46], breath: br(now * (o.pant ?? 1), n) * (o.pant ?? 1) }); }); };
  const crowd = (time) => ({ now, p }) => { const v = cam(p, now); J.plaza(v, now, { build: 1, gate: 'doors', open: 0.5, time }); lens(v, 1, () => { steps(time); levites(now, 0); const K1 = p.kneel; [['s1', -60], ['s4', -18], ['s2', 24], ['motherS', 66], ['s3', 140], ['s1', 184]].forEach(([w, x], n) => { const y = 250 + (n % 2) * 4, o = { nod: 0.1 + 0.3 * Math.max(p.nod, K1), breath: br(now, n), h1: p.nod || K1 ? [13, -56] : null, h2: p.nod || K1 ? [10, -53] : null }; if (K1 > 0.5) J.kneel(w, x, y, o); else person(w, x, y, o); }); if (K1 > 0.5) J.kneel('girlS', 100, 254, { k: 0.66, nod: 0.3, h1: [13, -62] }); else person('girlS', 98, 254, { k: 0.66, nod: 0.25 * p.nod, h2: [-26, -56], breath: br(now, 9) }); rows(now, { y: 290, bow: p.bow }); }); J.night(time); };
  const close = (time) => ({ now, p }) => { const v = cam(p, now), l = p.look, G = p.grip; J.plaza(v, now, { build: 1, gate: 'doors', open: 0.5, time }); lens(v, 1, () => { for (let n = 0; n < 14; n++) mini(-190 + n * 56 + RN[n] * 12, 232, 0.92, n + 3); [['s2', 96], ['s1', 300], ['s4', 344]].forEach(([w, x], n) => person(w, x, 246, { nod: 0.2, breath: br(now, n) })); person('motherS', 186, 250, { nod: lerp(0.08, 0.34, l), h1: [25, -44 + G * Math.sin(now * 3)], breath: br(now) }); person('girlS', 226, 252, { k: 0.68, face: l > 0.5 ? -1 : 1, nod: lerp(0.04, -0.36, l), h2: l > 0.5 ? null : [-21, -64], h1: l > 0.5 ? [21, -64 + G * Math.sin(now * 3)] : null, breath: br(now, 2) }); for (const [x, y] of [[180, 143], [188, 141], [224, 181], [230, 183]]) oval(x, y, 1.7, 1.1, 'rgba(110,78,56,.6)'); }); J.night(time); };
  const stairs = (time, pant) => ({ now, p }) => { const v = cam(p, now); J.plaza(v, now, { build: 1, gate: 'doors', open: 0.5, time }); lens(v, 1, () => { steps(time); levites(now, p.up, { pant }); rows(now, { y: 282 }); }); };

  // ── 影子戏：早晨的墙，影子演故事 ──
  const F = 208;
  const shade = (draw, o = {}) => (st) => { const { now, p } = st, v = cam(p, now), time = o.time ?? 'dawn', t = T0(time); J.backdrop(v, now, time, 'in', 190); lens(v, 1, () => { J.ground(time, 210, '#d8c09a'); J.run(v, 1, { foot: 214, build: 1, u: 1.2, time }); draw({ ...st, v, t }); box(-1700, 214, 3800, 900, t('#d8c09a')); limb([[-1700, 215], [2000, 215]], 'rgba(60,38,38,.3)', 3); if (o.crowd !== 0) { person('motherS', 104, 262, { nod: -0.12, h1: [22, -44], breath: br(now) }); person('girlS', 140, 264, { k: 0.67, nod: -0.24, h2: [-20, -64], breath: br(now, 3) }); rows(now, { y: 292, gap: 122 }); } }); };
  const sh = (w, x, o = {}) => person(w, x, F + (o.dy ?? 0), { k: 1.2, ...o });
  const parade = (now, n, f, sp = 0.02, x0 = -120, x1 = 560) => { for (let i = 0; i < n; i++) { const x = x0 + wrap(i / n + now * sp) * (x1 - x0); f(x, i, now * 5 + i * 2); } };
  const bundle = (x, y, r = 11) => { oval(x, y, r, r * 0.86, SH); poly([[x - 3, y - r * 0.6], [x - 6, y - r - 5], [x + 6, y - r - 5], [x + 3, y - r * 0.6]], SH); };
  const spear = (x, y, h = 120) => { limb([[x, y + 50], [x, y + 50 - h]], SH, 3.4); poly([[x - 5, y + 52 - h], [x, y + 34 - h], [x + 5, y + 52 - h]], SH); };
  const war = ({ now, p }) => { const q = p.on, s = p.save; for (let i = 0; i < 5; i++) { const x = lerp(620, 300, q) + i * 34 + ramp(s, 0.45, 1) * 320, go = (q > 0.02 && q < 0.98) || (s > 0.45 && s < 0.99) ? now * 7 + i : null; person('shs', x, F, { k: 1.2, face: s > 0.45 ? 1 : -1, step: go, h1: [16, -56] }); spear(x + (s > 0.45 ? 19 : -19), F - 67); } if (s > 0.3) { const x = lerp(-60, 262, ramp(s, 0.3, 0.8)); person('shn', x, F, { k: 1.36, step: s < 0.8 ? now * 7 : null, h1: [28, -86], h2: [18, -50] }); limb([[x + 38, F - 116], [x + 62, F - 158]], SH, 5); } for (let i = 0; i < 5; i++) { const x = 60 + i * 38, d = Math.sin(now * 4 + i) * 3; sh('shw', x, { k: 0.98, nod: -0.2, h1: [16, -98 + d], h2: [8, -96 - d] }); } };
  /** 云柱火柱的光一直在前面 */
  const forty = ({ now }) => { const x = 380; g.save(); g.translate(x, F - 86); g.scale(0.42, 1.25); glow(0, 0, 150, 0.95, '255,232,170'); g.restore(); glow(x, F - 70, 190, 0.35, '255,226,160'); for (let n = 0; n < 12; n++) { const u = wrap(RN[n] + now * 0.12); oval(x + (RN[n + 40] - 0.5) * 40, F - u * 170, 2, 2.6, `rgba(255,248,220,${Math.sin(Math.PI * u)})`); } parade(now, 7, (q, i, st) => { const a = Math.min(1, (q + 110) / 30, (350 - q) / 26); if (a > 0.05) sh(['sh', 'shw', 'shk', 'shn'][i % 4], q, { step: st, k: (i % 4 === 2 ? 0.76 : 1.14) * a, h1: [16, -64] }); }, 0.02, -110, 350); };
  const table = {
    crowd: crowd('dawn'), hush: crowd('dawn'), stay: crowd('day'), crowdN: crowd('day'), close: close('dawn'), closeN: close('day'), stairs: stairs('dawn', 1), stairsB: stairs('dawn', 2.4), stairsN: stairs('day', 1),
    bare({ now, p }) { const v = cam(p, now); J.plaza(v, now, { build: 1, gate: 'doors', open: 0.8, time: 'dawn' }); lens(v, 1, () => { for (const [x, r] of [[60, 0.1], [90, -0.2], [330, 0.3]]) put(x, 250, 1, () => { limb([[-30, 0], [32, -4]], '#7a5236', 4); limb([[-24, 3], [20, 5]], '#6b4530', 3); for (let m = 0; m < 6; m++) oval(-22 + m * 9, -3 + (m % 2) * 5, 6, 2.6, m % 2 ? '#a8904f' : '#94793c', m); }, r); for (let n = 0; n < 12; n++) { const u = wrap(RN[n] + now * 0.09); oval(-140 + n * 40 + u * 90, 200 + RN[n + 30] * 60 + Math.sin(now * 2 + n) * 5, 4.4, 1.9, n % 2 ? '#b8a05f' : '#94793c', now * 2 + n); } const q = ramp(p.go, 0, 1), st = q < 0.98 ? now * 5 : null; person('s2', lerp(-140, 190, q), 252, { step: st, lean: st === null ? 0.3 : 0, h1: st === null ? [28, -34] : null, h2: st === null ? [24, -30] : null, nod: 0.2 }); limb([[lerp(-140, 190, q) + 12, 214], [lerp(-140, 190, q) + 46, 218]], '#7a5236', 3.4); person('s4', lerp(-220, 120, q), 248, { step: st, nod: 0.22, breath: br(now) }); }); },
    tall: shade(({ now, p }) => { for (let n = 0; n < 11; n++) { const r = ramp(p.rise, n * 0.04, 0.55 + n * 0.04); put(-120 + n * 62, F + 4, 1, () => { g.scale(1, lerp(0.35, 1.22, r)); person(['sh', 'shw', 'sh', 'shk'][n % 4], 0, 0, { k: 1.08, face: n % 3 ? 1 : -1, breath: br(now, n) }); }); } }),
    /** 天、地、海：风里的树、飞鸟、浪和鱼 */
    world: shade(({ now }) => { const w = Math.sin(now * 0.9) * 3; limb([[286, F], [290, F - 60], [286 + w * 0.4, F - 90]], SH, 10); for (const [a, b, r] of [[-30, -96, 26], [26, -100, 27], [0, -122, 30], [-8, -90, 24]]) oval(288 + a + w, F + b, r, r * 0.84, SH); for (let n = 0; n < 7; n++) { const x = 40 + wrap(n / 7 + now * 0.03) * 400, y = 74 + RN[n + 4] * 34, f = Math.sin(now * 7 + n) * 6; limb([[x - 12, y - f], [x, y], [x + 12, y - f]], SH, 3.4); } g.beginPath(); g.moveTo(-1700, F + 6); for (let x = -1700; x <= 224; x += 8) g.lineTo(x, F - 22 + Math.sin(x * 0.09 + now * 1.6) * 5 + cl((x - 150) / 70) * 26); g.lineTo(224, F + 6); g.closePath(); g.fillStyle = SH; g.fill(); const u = wrap(now * 0.22), fx = 74 + u * 84, fy = F - 20 - Math.sin(Math.PI * u) * 54; put(fx, fy, 1, () => { oval(0, 0, 15, 6.4, SH); poly([[-12, 0], [-24, -8], [-24, 8]], SH); }, lerp(-0.9, 0.9, u)); }),
    abram: shade(({ now, p }) => { const x = p.x, st = now * 4; sh('sh', x, { step: st, k: 1.42, h1: [26, -66], nod: -0.1 }); limb([[x + 37, F], [x + 38, F - 128]], SH, 4.4); for (const [w, d, k] of [['shw', 62, 1.2], ['shk', 104, 0.8], ['shn', 146, 1.15]]) { sh(w, x - d, { step: st + d, k, h1: [12, -76] }); if (k > 1) bundle(x - d - 10, F - 104 * k + 14); } }),
    walk: shade(({ now }) => parade(now, 7, (x, i, st) => { const k = i % 3 === 2 ? 0.78 : 1.18; sh(['sh', 'shw', 'shk', 'shn'][i % 4], x, { step: st, k, lean: 0.1, h1: [10, -78] }); if (k > 1) bundle(x - 12, F - 100, 13); })),
    slaves: shade(({ now }) => { parade(now, 5, (x, i, st) => { sh('shn', x, { step: st, lean: 0.62, h1: [6, -78], h2: [2, -76] }); for (const [a, b] of [[-14, 0], [8, 0], [-3, -12]]) box(x - 6 + a, F - 104 + b, 20, 11, SH, 1); }, 0.02, -100, 330); sh('shs', 370, { face: -1, k: 1.36, h1: [22, -98 + Math.sin(now * 2) * 5], h2: [-14, -58] }); limb([[340, F - 134 + Math.sin(now * 2) * 6], [306, F - 158 + Math.sin(now * 2) * 9]], SH, 4); }),
    sea: shade(({ now, p }) => { const q = p.open; for (const f of [-1, 1]) { g.beginPath(); g.moveTo(206 + f * 1900, F + 8); g.lineTo(206 + f * lerp(2, 128, q), F + 8); for (let n = 0; n <= 14; n++) { const u = n / 14; g.lineTo(206 + f * (lerp(2, 128, q) - Math.sin(u * 2.6) * 18 * q + Math.sin(now * 3 + n * 1.4) * 2.4), lerp(F + 8, lerp(F - 34, F - 146, q), u)); } g.lineTo(206 + f * 170, lerp(F - 34, F - 150, q) + Math.sin(now * 2) * 3); g.lineTo(206 + f * 1900, lerp(F - 34, F - 138, q)); g.closePath(); g.fillStyle = SH; g.fill(); } if (q > 0.55) for (let i = 0; i < 5; i++) { const u = wrap(i / 5 + now * 0.05), x = lerp(106, 306, u), a = Math.min(1, u * 9, (1 - u) * 9); if (a > 0.05) sh(i % 2 ? 'shw' : 'sh', x, { step: now * 5 + i, k: (i % 3 === 2 ? 0.6 : 0.86) * a, h1: [12, -66] }); } }),
    bread: shade(({ now }) => { [['shw', 90], ['sh', 140], ['shk', 184], ['shw', 232]].forEach(([w, x], n) => { const d = Math.sin(now * 2 + n) * 4; sh(w, x, { k: w === 'shk' ? 0.8 : 1.16, nod: -0.3, h1: [24, -92 + d], h2: [10, -96 - d] }); }); for (let n = 0; n < 22; n++) { const u = wrap(RN[n] + now * 0.09); oval(56 + RN[n + 30] * 210 + Math.sin(now + n) * 4, 34 + u * 150, 3.4, 2.4, '#fff3d2'); } poly([[290, F + 6], [300, F - 60], [330, F - 104], [380, F - 92], [410, F - 30], [420, F + 6]], SH); for (let n = 0; n < 4; n++) limb([[310 - n * 3, F - 62 + n * 3], [296 - n * 5, F - 30], [290 - n * 6 + Math.sin(now * 6 + n) * 2, F + 6]], '#d9ecec', 2.6); }),
    stiff: shade(({ now, p }) => { const q = p.turn; [['sh', 110], ['shw', 164], ['shn', 214], ['sh', 268], ['shs', 322]].forEach(([w, x], n) => { const f = q > 0.3 + n * 0.1 ? 1 : -1; sh(w, x, { face: f, nod: f > 0 ? -0.14 : 0, h1: f > 0 && n === 2 ? [34, -80] : [15, -58], h2: [10, -62], breath: br(now, n) }); }); }),
    calf: shade(({ now }) => { box(180, F - 40, 74, 46, SH); box(172, F - 46, 90, 9, SH); put(214, F - 46, 1, () => { for (const u of [-22, -13, 15, 24]) limb([[u, -24], [u, 0]], SH, 6); oval(0, -32, 31, 13, SH); limb([[-29, -36], [-39, -14]], SH, 3.4); limb([[20, -36], [36, -52]], SH, 15); poly([[30, -62], [44, -60], [56, -46], [46, -42], [32, -46]], SH); limb([[34, -60], [30, -73]], SH, 3.4); limb([[41, -60], [44, -73]], SH, 3.4); }); [80, 128, 304, 352].forEach((x, n) => { const h = Math.abs(Math.sin(now * 4 + n)) * 7; sh(n % 2 ? 'shw' : 'sh', x, { dy: -h, k: 1.12, face: x < 210 ? 1 : -1, step: now * 4 + n, h1: [20, -98], h2: [-16, -92] }); }); }),
    forty: shade(forty), feet: shade(forty, { crowd: 0 }),
    full: shade(({ now }) => { for (const [x, w, h] of [[36, 86, 112], [326, 100, 126]]) { box(x, F - h, w, h + 6, SH); box(x - 6, F - h - 6, w + 12, 9, SH); box(x + 16, F - h * 0.7, 14, 17, '#f2c79a'); box(x + w - 36, F - h * 0.46, 20, h * 0.46 + 6, '#f2c79a'); } box(150, F - 40, 148, 7, SH); for (const x of [162, 286]) limb([[x, F - 36], [x, F + 4]], SH, 5); for (const [x, r] of [[196, 9], [216, 12], [240, 8]]) oval(x, F - 46, r, r * 0.8, SH); limb([[262, F - 42], [262, F - 60]], SH, 9); const q = Math.sin(now * 1.8) * 5; sh('sh', 148, { sit: 1, seat: 26, h1: [30, -62 + q] }); oval(150, F - 48, 17, 18, SH); sh('shn', 302, { face: -1, sit: 1, seat: 26, h1: [30, -58 - q], lean: -0.1 }); oval(300, F - 48, 18, 18, SH); }),
    back: shade(({ now, p }) => { const q = p.go; for (let i = 0; i < 4; i++) { const x = lerp(190, 300, q) + i * 40; sh(['sh', 'shw', 'shn', 'sh'][i], x, { step: q < 0.98 ? now * 5 + i : null, nod: -0.06 }); } const u = ramp(q, 0.15, 0.6), x = lerp(200, 208, u), y = lerp(F - 74, F - 16, u) - Math.sin(Math.PI * u) * 36; put(x, y, 1.2, () => { box(-22, -8, 44, 16, SH, 3); for (const e of [-1, 1]) { oval(e * 22, 0, 6, 12, SH); limb([[e * 22, -17], [e * 22, 17]], SH, 3.4); } }, u * 6.1); }),
    war: shade(war), war2: shade(war),
    fall: shade(({ now, p }) => { const q = p.go; for (let n = 0; n < 9; n++) for (let r = 0; r < 6; r++) { const i = n * 6 + r, d = ramp(q, 0.05 + RN[i] * 0.4, 0.35 + RN[i] * 0.5) * (r > RN[n + 80] * 3 ? 1 : 0); put(lerp(250 + n * 22 + (r % 2) * 10, 236 + n * 26 + RN[i + 9] * 20, d), lerp(F - 6 - r * 19, F + 2 - RN[i + 60] * 14, d * d), 1, () => box(-11, -9, 23, 20, SH, 1), d * (RN[i + 30] - 0.5) * 3); } for (let i = 0; i < 6; i++) { const x = lerp(236, -70, ramp(q, 0.3, 1)) + i * 34; sh(['sh', 'shw', 'shk', 'shn'][i % 4], x, { face: -1, k: i % 4 === 2 ? 0.76 : 1.08, step: q > 0.3 && q < 0.99 ? now * 5 + i : null, nod: 0.36, h1: [16, -50], h2: [14, -48] }); } }),
    /** 中午：影子缩回脚下，墙上什么也没有 */
    noon: (st) => shade(({ now, p }) => { const k = 1 - ramp(p.sun, 0, 0.7); if (k > 0.03) for (let n = 0; n < 11; n++) put(-120 + n * 62, F + 4, 1, () => { g.scale(1, 1.2 * k); person(['sh', 'shw', 'sh', 'shk'][n % 4], 0, 0, { k: 1.08, breath: br(now, n) }); }); }, { time: 'day' })(st),
    cart({ now, p }) { const v = cam(p, now), q = p.go; S.sky('day', v, now, {}); lens(v, 0.6, () => S.ridge(206, 14, '#a8a06a', 0.012, 2)); lens(v, 1, () => { S.flat(222, '#c4a86f'); S.wheat(-300, 90, 236, 40, now, -40); poly([[-1700, 240], [2000, 236], [2000, 264], [-1700, 268]], '#dcc79c'); const bag = (x, y, k = 1) => put(x, y, k, () => { oval(0, -14, 15, 15, '#c9a468'); poly([[-5, -26], [-9, -35], [9, -35], [5, -26]], '#c9a468'); limb([[-6, -27], [6, -27]], '#7a4a34', 2.6); }); S.donkey(376, 256, 1.3, now, {}); limb([[290, 216], [364, 214]], '#6b4530', 4); box(204, 208, 96, 8, '#8a5a34', 1); for (const x of [208, 296]) limb([[x, 210], [x, 188]], '#754c2e', 4); limb([[206, 192], [298, 192]], '#8a5a34', 3.4); g.beginPath(); g.arc(252, 234, 21, 0, Math.PI * 2); g.strokeStyle = '#754c2e'; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 3; n++) limb([[252 - Math.cos(n * 1.05) * 20, 234 - Math.sin(n * 1.05) * 20], [252 + Math.cos(n * 1.05) * 20, 234 + Math.sin(n * 1.05) * 20]], '#754c2e', 3); bag(278, 209); if (q < 0.99) bag(250, 209); else { bag(250, 209); }
      const a = ramp(q, 0.1, 0.9), x = lerp(76, 180, a); person('mother', x, 252, { step: a > 0.01 && a < 0.98 ? now * 5 : null, h1: [28, lerp(-52, -60, a)], h2: [22, -50], lean: 0.06, breath: br(now) }); bag(x + lerp(24, 42, a), lerp(212, 208, a)); person('horseman', 446, 252, { face: -1, h1: [16, -56], breath: br(now, 2) }); J.spear(430, 196, 110); }); },
    /** 小桌子上一张空白的皮卷 */
    scroll({ now, p }) { const v = cam(p, now), q = p.lay; J.plaza(v, now, { build: 1, gate: 'doors', open: 0.5 }); lens(v, 1, () => { for (let n = 0; n < 12; n++) mini(-200 + n * 62, 232, 0.92, n + 5); person('s1', 96, 248, { nod: 0.2, breath: br(now, 1) }); person('s3', 330, 248, { face: -1, nod: 0.24, h1: [16, -52], breath: br(now, 2) }); box(150, 204, 112, 8, '#a8744a', 2); for (const u of [160, 252]) limb([[u, 210], [u, 246]], '#7d5533', 6); const w = lerp(6, 40, ramp(q, 0.2, 0.9)); poly([[200 - w, 204], [200 + w, 204], [200 + w * 0.86, 190], [200 - w * 0.86, 190]], '#f3e6c4'); for (const e of [-1, 1]) limb([[200 + e * w * 0.86, 188], [200 + e * w, 205]], '#dcc28a', 6.4); person('lev1', 136, 250, { lean: 0.26, nod: 0.22, h1: [lerp(56, 38, ramp(q, 0.2, 0.9)), -54], h2: [30, -50], breath: br(now) }); poly([[242, 196], [254, 196], [252, 205], [244, 205]], '#4a3a40'); oval(248, 196, 6, 2, '#1d1518'); person('lev2', 278, 250, { face: -1, lean: 0.14, nod: 0.24, h1: [27, -62 + Math.sin(now * 4) * 1.5], breath: br(now, 3) }); limb([[251, 188 + Math.sin(now * 4) * 1.5], [246, 198]], '#8a5a34', 2.4); person('motherS', 48, 252, { nod: 0.06, h1: [25, -44], breath: br(now) }); person('girlS', 84, 256, { k: 0.67, nod: -0.08, h2: [-16, -66] }); }); },
  };
  return table;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
