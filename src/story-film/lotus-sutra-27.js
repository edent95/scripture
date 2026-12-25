// 《妙法莲华经》第 27 章（普贤菩萨劝发品），「讲成故事」：普贤从很远的东方赶来，怕赶不上听经；他答应佛，以后夜里有人背经忘了一个字，他就骑着六牙白象来念给他听。
// 佛、普贤只画光（普贤是淡绿色）。六牙白象画在本章 elephant()：(x, y) 是脚底中点，头朝左。讲经的人 reciter 是出家人，抄经的人 copyist 是在家人。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { LOTUS_FOLK, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const PU = '178,236,206';
const HILL = { cx: 240, cy: 150, z: 1.1, px: -60, sh: 0, go: 0, rise: 0 }, NIGHT = { cx: 190, cy: 150, z: 1.1, m: 60, el: 0, back: 0, lamp: 1 }, ROAD = { cx: 200, cy: 150, z: 1.1, far: 0, up: 0 };
const START = {
  hill: HILL, hillHere: { ...HILL, px: 200 }, hillSay: { ...HILL, px: 200, cx: 260 }, hillLast: { ...HILL, px: 200, cx: 300 },
  land: { cx: 200, cy: 150, z: 1, w: 0 }, tune: { cx: 200, cy: 130, z: 1.1, w: 0 }, far: { cx: 200, cy: 130, z: 1, w: 0 },
  her: { cx: 200, cy: 150, z: 1.1, on: 0, walk: 90 }, later: { cx: 200, cy: 150, z: 1, w: 0 },
  night: NIGHT, nightCome: { ...NIGHT, m: 116, lamp: 0.5 }, nightRead: { ...NIGHT, m: 116, el: 1, lamp: 0.5, cx: 230 }, nightAgain: { ...NIGHT, m: 116, el: 1, back: 1, cx: 180, z: 1.4 },
  days: { cx: 200, cy: 150, z: 1.2, d: 0 }, copy: { cx: 200, cy: 150, z: 1.2, hands: 0, w: 0, pat: 0 }, copyMore: { cx: 200, cy: 150, z: 1.4, hands: 0, w: 0.5, pat: 0 },
  guard: { cx: 200, cy: 130, z: 1.1, w: 0 }, road: ROAD, roadNear: { ...ROAD, far: 0.55, up: 1, cx: 180, z: 1.3 },
};
export const BEATS = chain(START, [
  ['东方忽然有了动静', 'hill', 7, { sh: 1, cx: 130, cy: 150, z: 1.2 }],
  ['有一位菩萨正在赶路', 'far', 7, { w: 1, cx: 220, z: 1.4 }],
  ['所经过的国土都在震动', 'land', 8, { w: 1, cx: 220, z: 1.25 }],
  ['天上的乐器没有人去碰', 'tune', 7, { w: 1, cy: 110, z: 1.5 }],
  ['他绕着佛走了七圈', 'hill', 9, { px: 200, go: 1, sh: 0, cx: 280, cy: 150, z: 1.35 }],
  ['都是一点就通的', 'hillHere', 7, { cx: 130, cy: 176, z: 1.7 }],
  ['一个平常的女人', 'her', 7, { walk: 190, cx: 190, cy: 160, z: 1.6 }],
  ['有佛护着她', 'her', 7, { on: 1, cx: 200, cy: 130, z: 1.3 }],
  ['她想成佛', 'her', 6, { cx: 204, cy: 160, z: 2.3 }],
  ['心里想着的是以后', 'later', 9, { w: 1, cx: 220, z: 1.35 }],
  ['我要时时刻刻', 'hillSay', 6, { cx: 236, cy: 156, z: 1.9 }],
  ['深夜，一间小屋', 'night', 8, { m: 130, cx: 130, cy: 160, z: 1.5 }],
  ['背着背着，他停住了', 'night', 6, { m: 116, cx: 116, cy: 172, z: 2.4 }],
  ['风吹过来', 'night', 6, { lamp: 0.5, cx: 92, cy: 172, z: 1.9 }],
  ['他看见树后面有什么在动', 'nightCome', 9, { el: 1, cx: 230, cy: 140, z: 1.2 }],
  ['骑着那头六牙白象王', 'nightRead', 7, { cx: 250, cy: 166, z: 2.1 }],
  ['普贤坐在象背上', 'nightRead', 6, { cx: 316, cy: 90, z: 1.9 }],
  ['普贤要做的事只有一件', 'nightRead', 7, { back: 1, cx: 190, cy: 150, z: 1.45 }],
  ['那个人听着，想起来了', 'nightAgain', 8, { lamp: 1, m: 60, cx: 110, cy: 160, z: 1.7 }],
  ['走上二十一天', 'days', 9, { d: 1, cx: 200, cy: 146, z: 1.4 }],
  ['有人就着一盏灯', 'copy', 7, { w: 0.5, cx: 214, cy: 186, z: 2.3 }],
  ['谁专心不散乱地书写', 'copyMore', 8, { hands: 1, w: 1, cx: 200, cy: 130, z: 1.15 }],
  ['摸一摸他的头', 'copyMore', 6, { pat: 1, cx: 176, cy: 160, z: 2 }],
  ['只要这部经还在人间', 'guard', 8, { w: 1, cy: 140, z: 1.25 }],
  ['好啊，好啊，普贤', 'hillLast', 7, { cx: 270, cy: 142, z: 1.8 }],
  ['以后要是遇见', 'road', 8, { far: 0.55, up: 1, cx: 220, cy: 160, z: 1.35 }],
  ['也许穿得很旧', 'roadNear', 8, { far: 1, cx: 220, cy: 170, z: 1.9 }],
  ['普贤坐了下来', 'hillLast', 7, { cx: 160, cy: 170, z: 1.6 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, { reciter: { ...LOTUS_FOLK.monk, cloth: '#a87a4a', top: '#a87a4a', shade: '#865c34', sash: '#865c34' }, copyist: { ...LOTUS_FOLK.layman, cloth: '#5b86b4', top: '#7aa3c8', shade: '#456a92' } });
  const { poly, limb, box, oval, glow, fade, put, lens, person, monk, buddha, bodhisattva, listeners, seat, cam, flat, curve, shape, u1 } = S;
  const moving = (B, p, k, d = 2) => Math.abs((B.p[k] ?? p[k]) - p[k]) > d;
  /** 六牙白象：头朝左，背上一朵莲花，step 走路 */
  const elephant = (x, y, k, now, step = null) => put(x, y, k, () => {
    const W = '#f6f1ea', D = '#d5cbd6', E = '#e9e0e6', leg = (u, c, o) => { const q = step === null ? 0 : Math.sin(step + o) * 9, up = step === null ? 0 : Math.max(0, Math.cos(step + o)) * 5; limb([[u, -62], [u + q * 0.4, -32], [u + q, -7 - up]], c, 25); box(u + q - 13, -9 - up, 26, 9, c, 4); for (let n = -1; n < 2; n++) oval(u + q + n * 7, -2 - up, 3, 2.4, '#e6b9a6'); };
    leg(-34, D, 2); leg(62, D, 0.4);
    for (const [a, b, l] of [[-86, -72, 26], [-80, -66, 22], [-74, -61, 18]]) curve('#e8d9b4', 5, () => { g.moveTo(a, b); g.quadraticCurveTo(a - l * 0.7, b + 14, a - l - 6, b + 4); });
    curve(D, 5, () => { g.moveTo(84, -100); g.quadraticCurveTo(102, -80, 96 + Math.sin(now * 1.6) * 5, -46); });
    shape(W, () => { g.moveTo(-50, -118); g.bezierCurveTo(-20, -142, 60, -140, 82, -108); g.bezierCurveTo(98, -80, 88, -50, 66, -44); g.quadraticCurveTo(10, -34, -44, -48); g.quadraticCurveTo(-66, -84, -50, -118); });
    leg(-18, W, 0); leg(48, W, 2.6);
    const t = Math.sin(now * 1.1) * 5; curve(W, 19, () => { g.moveTo(-94, -86); g.quadraticCurveTo(-112, -58, -106, -36); }); curve(W, 13, () => { g.moveTo(-106, -38); g.quadraticCurveTo(-104, -16, -118 + t, -14); });
    oval(-74, -102, 33, 31, W); oval(-62, -122, 16, 11, W);
    for (const [a, b, l] of [[-80, -78, 34], [-73, -73, 29], [-66, -69, 24]]) curve('#fff3cf', 5.6, () => { g.moveTo(a, b); g.quadraticCurveTo(a - l * 0.6, b + 18, a - l - 6, b + 6); });
    shape(E, () => { g.moveTo(-58, -124); g.bezierCurveTo(-26, -134, -22 + t * 0.4, -92, -44 + t * 0.4, -68); g.bezierCurveTo(-60, -76, -66, -100, -58, -124); }); limb([[-94, -106], [-87, -105]], '#4a3a48', 3);
    poly([[-22, -132], [50, -132], [58, -72], [-28, -72]], '#c2413c'); limb([[-28, -74], [58, -74]], '#f0b451', 5); limb([[-22, -120], [51, -120]], '#f0b451', 2.4); for (let n = 0; n < 6; n++) oval(-22 + n * 15.4, -67, 3, 4, '#f0b451'); poly([[-92, -128], [-60, -132], [-72, -110]], '#c2413c'); oval(-75, -124, 4, 4, '#f0b451');
  });
  const pages = (x, y, k, m) => put(x, y, k, () => { for (let n = 0; n < m; n++) { box(-20, -4 - n * 4, 40, 3.4, n % 2 ? '#efdcae' : '#f7ebc8', 1); } limb([[0, -m * 4], [0, 0]], '#c2413c', 1.6); });
  const tint = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };

  const hill = ({ s, now, p, B }) => { const v = cam(p, now); v.cx += p.sh * Math.sin(now * 21) * 1.2; v.cy += p.sh * Math.sin(now * 17) * 0.9; const r = p.rise; S.skyhall(v, now); lens(v, 1, () => { if (p.sh > 0.02) glow(-120, 150, 330 * p.sh, 0.8 * p.sh, '196,240,214'); S.skycrowd(now);
    const cur = (B.p.px ?? p.px), go = p.go, a = go * TAU * 7 * 0.999, orbit = go > 0.001 && go < 0.995, q = Math.min(1, Math.min(go, 1 - go) * 9), ox = lerp(go < 0.5 ? -60 : 200, PEAK.seat + Math.cos(Math.PI + a) * 104, q), oy = lerp(182, 176 + Math.sin(Math.PI + a) * 18, q), back = Math.sin(Math.PI + a) < 0;
    const pu = () => bodhisattva(PU, orbit ? ox : go > 0.9 || cur > 100 ? 200 : p.px, orbit ? oy : 182, now, { r: 12, seat: orbit ? 0 : 1 }); if (orbit && back) pu(); S.tower(now, 1, { one: r > 0.001 ? 1 : 0 }); if (r > 0.001) buddha(PEAK.seat - 11 * (1 - r), 163 - r * 55, now, { r: 8 + r * 12 }); if (r > 0.02) glow(PEAK.seat, 110, 200 * r, 0.5 * r, '255,236,180'); if (!(orbit && back) && (cur > -50 || orbit)) pu();
    if (cur > 100) for (const [x, y, c] of [[150, 190, '196,240,240'], [106, 184, '226,240,190'], [62, 190, '210,226,255']]) bodhisattva(c, x, y, now, { r: 7 * cl(go > 0 && go < 1 ? (go - 0.9) * 10 : 1) + 0.1 }); monk('shariputra', 24, 254, { now, palm: 1, nod: -0.16 * r }); monk('subhuti', -24, 254, { now, palm: 1, nod: -0.16 * r }); monk('ananda', 400, 250, { now, face: -1, palm: 1, nod: -0.16 * r }); }); if (p.sh > 0.02) lens(v, 1, () => fade(p.sh, () => { for (let n = 0; n < 14; n++) { const u = u1(RN[n + 11] + now * 0.06); S.lotus(-140 + RN[n + 70] * 620, -50 + u * 290, 0.6); } })); };
  /** 夜里的小屋：屋在左，m 讲经人的位置，el 白象从右边走来，back 光把句子送过来 */
  const night = ({ now, p, B }) => { const v = cam(p, now), e = p.el, go = moving(B, p, 'm', 1), right = p.m >= (B.p.m ?? 0) ? 1 : -1, lamp = p.lamp * (p.lamp < 0.9 ? 0.8 + Math.sin(now * 13) * 0.2 : 1); S.forest(v, now, { time: 'night' }); lens(v, 1, () => { glow(330, 120, 250 * e, 0.6 * e, PU); S.leafhut(-10, 236, 1.5, 0.8); limb([[-90, 247], [180, 247]], 'rgba(150,140,180,.35)', 6); S.lampstand(66, 238, 0.7, now, lamp);
    const ex = 330 + (1 - e) * 330; if (e > 0.005) { elephant(ex, 252, 0.96, now, e < 0.995 ? ex / 13 : null); bodhisattva(PU, ex + 13, 106 + (e < 0.995 ? Math.sin(ex / 7) * 1.5 : 0), now, { r: 14, bright: 1.1 }); }
    if (p.back > 0.02) for (let n = 0; n < 16; n++) { const t = u1(n / 16 + now * 0.16), x = lerp(322, p.m + 16, t), y = lerp(96, 172, t) - Math.sin(Math.PI * t) * 34; oval(x, y, 7 * p.back, 1.9, `rgba(214,250,228,${0.95 * Math.sin(Math.PI * t)})`, 0.5 - t * 0.6); }
    const stuck = B.set === 'night' && p.m > 100 && !go; monk('reciter', p.m, 252, { now, stand: 1, face: e > 0.05 && !go ? 1 : go ? right : 1, step: go ? p.m / 6 : null, h1: e > 0.1 && !go ? [16, -62] : stuck ? [15, -86] : [18, -58], h2: e > 0.1 && !go ? [13, -60] : [12, -54], nod: e > 0.1 && !go ? -0.2 : stuck ? 0.2 : 0.06 });
    for (let n = 0; n < 7; n++) { const u = u1(RN[n + 3] + now * 0.09); if (p.lamp < 0.95 && e < 0.4) oval(-60 + u * 420, 170 + RN[n + 20] * 70 + Math.sin(now * 2 + n) * 8, 4, 1.8, '#5f8f7a', now + n); } }); };
  const copy = ({ now, p }) => { const v = cam(p, now), h = p.hands; S.palace(v, now, { time: 'night', lamps: 0 }); tint('rgba(16,16,54,.34)'); lens(v, 1, () => {
    if (h > 0.02 && p.pat < 0.98) for (let n = 0; n < 11; n++) { const a = Math.PI * (1.04 + n * 0.092), r = 170, t = ramp(h, n * 0.04, 0.5 + n * 0.04) * (1 - p.pat), x = 200 + Math.cos(a) * r * 1.15, y = 214 + Math.sin(a) * r; if (t < 0.02) continue; S.beam(x, y, Math.atan2(178 - y, 190 - x), 116, 26, t, '255,232,170', 0.5); glow(x, y, 34 * t, 0.8, '255,226,150'); oval(x, y, 7 * t, 7 * t, '#fff6d8'); }
    glow(236, 176, 120, 0.55, '255,206,120'); flat(262, 'rgba(0,0,0,0)'); person('copyist', 160, 250, { sit: 1, seat: 9, legs: 'cross', nod: 0.2, lean: 0.12, h1: [48 + Math.sin(now * 2.2) * 5, -36], h2: [34, -32] }); box(186, 218, 84, 6, '#a5703e', 2); limb([[196, 224], [192, 252]], '#7f5230', 5); limb([[260, 224], [264, 252]], '#7f5230', 5); box(190, 213, 46, 5, '#f7ebc8', 1); for (let n = 0; n < 6; n++) if (p.w * 6 + 1 > n) limb([[194 + n * 6.6, 212.4], [198 + n * 6.6, 212.4]], '#7f5230', 1.2); limb([[209 + Math.sin(now * 2.2) * 5, 212], [203 + Math.sin(now * 2.2) * 5, 198]], '#5a3d38', 2); S.oil(254, 217, 0.95, now, 1); pages(306, 250, 1.1, 3 + Math.round(p.w * 7));
    if (p.pat > 0.02) { const y = lerp(60, 136, p.pat) + Math.sin(now * 1.4) * 2; S.beam(300, 20, Math.atan2(y - 20, 172 - 300), 172, 46, p.pat, '255,226,150', 0.6); glow(168, y + 6, 54 * p.pat, 0.9 * p.pat, '255,232,170'); } }); };
  const road = ({ now, p, B }) => { const v = cam(p, now), x = 440 - p.far * 190, go = moving(B, p, 'far', 0.004), k = lerp(0.5, 1, cl(p.far * 1.3)), y = lerp(232, 252, cl(p.far * 1.3)); S.wildroad(v, now, { harsh: 0 }); lens(v, 1, () => { S.tree(40, 236, 1.9, '#6f9f62', '#588650'); if (p.far > 0.2) glow(x, y - 60 * k, 90 * k, 0.4, '255,240,196'); monk('reciter', x, y, { now, stand: 1, face: -1, k, step: go ? x / 7 : null, h1: [15, -52], h2: [12, -50] }); const u = p.up; [['steward', 0], ['layman', 1], ['laywoman', 2], ['boy', 3]].forEach(([w], n) => { const t = ramp(u, n * 0.12, 0.6 + n * 0.12), px = 10 + n * 42, near = p.far > 0.9; person(w, px, 252 - (n % 2) * 4, { k: n === 3 ? 0.72 : 1, sit: t < 0.5 ? 1 : 0, seat: t < 0.5 ? 9 : 0, legs: t < 0.5 ? 'cross' : undefined, h1: t < 0.5 ? [20, -30] : [15, -56], h2: t < 0.5 ? [10, -28] : [12, -54], nod: near ? 0.26 : 0, lean: near ? 0.14 : t < 0.5 ? 0 : 0.04 }); }); }); };

  return {
    hill, hillHere: hill, hillSay: hill, hillLast: hill, night, nightCome: night, nightRead: night, nightAgain: night, copy, copyMore: copy, road, roadNear: road,
    /** 天上赶路：淡绿的光带着一长队小光，从一团团云上过去 */
    far({ now, p }) { const v = cam(p, now); S.space(v, now); lens(v, 0.7, () => { for (const [x, y, r, c] of [[-90, 60, 26, '#8a6a94'], [360, 30, 18, '#5f8a94'], [560, 120, 34, '#94705f']]) { glow(x, y, r * 2.4, 0.3, '255,226,190'); oval(x, y, r, r, c); } }); lens(v, 1, () => { const x = 90 + p.w * 150, y = 136 + Math.sin(now * 0.9) * 4; for (let n = 1; n < 22; n++) { const xx = x - n * 23, yy = y + 6 + Math.sin(n * 0.7 + now) * 9 + (n % 3) * 9; oval(xx, yy, 8, 9, `rgba(${PU},.22)`); oval(xx, yy, 3.6, 4.2, '#f2fff4'); } S.beam(x, y, Math.PI, 330, 70, 1, PU, 0.45); for (const u of [-40, -6, 30]) oval(x + u, y + 36, 40, 10, 'rgba(236,240,255,.7)'); bodhisattva(PU, x, y, now, { r: 16, bright: 1.1 }); }); },
    land({ now, p }) { const v = cam(p, now), q = Math.sin(Math.PI * p.w) * 1; v.cx += q * Math.sin(now * 22) * 1.8; v.cy += q * Math.sin(now * 18) * 1.4; S.city(v, now, { time: 'dusk' }); lens(v, 1, () => { flat(238, '#b98a68'); const x = -160 + p.w * 640; glow(x, 24, 170, 0.8, PU); bodhisattva(PU, x, 24, now, { r: 13, seat: 0 }); for (let n = 1; n < 12; n++) oval(x - n * 20, 28 + Math.sin(n + now) * 6, 3.4, 4, '#f2fff4'); person('layman', 116, 258, { nod: -0.3, h1: [24, -92] }); person('laywoman', 176, 262, { nod: -0.3, h1: [24, -66], h2: [20, -62] }); person('boy', 222, 260, { k: 0.72, nod: -0.3, h1: [20, -112], h2: [-16, -108] }); person('merchant', 296, 260, { face: -1, nod: -0.3, h1: [22, -90] }); for (let n = 0; n < 24; n++) { const u = u1(RN[n + 11] + now * (0.05 + RN[n] * 0.04)); S.lotus(-160 + RN[n + 70] * 720, -40 + u * 310, 0.55 + RN[n + 5] * 0.35); } }); },
    /** 没人碰的乐器：琴、鼓、铃浮在云上自己响 */
    tune({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 130, 18], hills: ['#8a6a94', '#6f7480'], y: 214 }); lens(v, 1, () => { glow(200, 110, 190, 0.35, PU); [[90, 130, 0], [200, 96, 1], [306, 134, 0], [-30, 90, 1], [420, 90, 0], [146, 190, 2], [258, 192, 2]].forEach(([x, y, t], n) => { const b = Math.max(0, Math.sin(now * 3.4 + n * 1.3)) * p.w, yy = y + Math.sin(now * 0.9 + n) * 4 - b * 4; for (const u of [-18, 14]) oval(x + u, yy + 6, 30, 8, 'rgba(255,248,240,.75)'); if (t === 0) S.harp(x, yy, 1.25); else if (t === 1) S.drum(x, yy, 1.35); else { shape('#f0b451', () => { g.moveTo(x - 15, yy); g.quadraticCurveTo(x - 13, yy - 32, x, yy - 34); g.quadraticCurveTo(x + 13, yy - 32, x + 15, yy); }); limb([[x - 16, yy], [x + 16, yy]], '#c98a3c', 4); oval(x + b * 5, yy + 5, 3.6, 3.6, '#c98a3c'); } for (let m = 0; m < 3; m++) { const u = u1(now * 0.4 + m / 3 + n * 0.17); S.lotus(x + Math.sin(u * 5 + n + m) * 16, yy - 40 - u * 60, 0.34 * p.w * (1 - u) + 0.01); } }); }); },
    her({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'walk', 1), o = p.on; S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { S.leafhut(20, 238, 1.5, 0.8); poly([[-1500, 244], [1900, 244], [1900, 262], [-1500, 262]], '#b98a68'); person('laywoman', p.walk, 254, { step: go ? p.walk / 7 : null, h1: go ? [16, -50] : [22, -58], h2: go ? [12, -48] : [18, -54], nod: go ? 0 : 0.16 }); if (!go) pages(p.walk + 21, 197, 0.6, 4); for (let n = 0; n < 5; n++) { const a = Math.PI * (1.12 + n * 0.19), x = 200 + Math.cos(a) * 118, y = 176 + Math.sin(a) * 112; if (o > 0.02) buddha(x, y, now, { r: 8 * ramp(o, n * 0.12, n * 0.12 + 0.4) + 0.1 }); } }); },
    /** 很多很多年以后：同一座山，树长高又落叶，山上没有人了，只剩一点灯光 */
    later({ now, p }) { const v = cam(p, now), w = p.w, late = w > 0.5; S.peak(v, now, { time: late ? 'night' : 'dusk' }); const f = 1 - ramp(Math.abs(w - 0.5), 0, 0.18); lens(v, 1, () => { fade(1 - ramp(w, 0.1, 0.45), () => { seat(PEAK.seat, 232, 1); listeners(-300, 200, 210, 14, 2, 0.52, now, {}); }); if (!late) buddha(PEAK.seat, PEAK.light, now, { r: 20 * (1 - ramp(w, 0.05, 0.4)) + 0.1 }); if (late) { S.rock(316, 234, 1.6, '#57507a', '#443f66'); S.bush(270, 238, 0.9, '#2f5a5e', 1); S.leafhut(110, 238, 1.1, ramp(w, 0.6, 0.95)); S.oil(168, 238, 1.1, now, ramp(w, 0.65, 1)); } for (let n = 0; n < 16; n++) { const u = u1(RN[n + 9] + now * 0.1); oval(-40 + RN[n + 40] * 480 + Math.sin(u * 7 + n) * 16, 20 + u * 220, 4.4, 2.4, n % 2 ? '#d99a4a' : '#a8b45e', u * 9 + n); } }); if (f > 0) tint(`rgba(20,20,60,${0.85 * f})`); },
    /** 二十一天：屋前来回走，头上的月亮一天天圆起来，地上一盏盏灯 */
    days({ now, p }) { const v = cam(p, now), d = Math.min(21, Math.floor(p.d * 21.99)), t = u1(p.d * 10.5), x = 110 + (t < 0.5 ? t * 2 : 2 - t * 2) * 170, go = p.d > 0.01 && p.d < 0.99; S.forest(v, now, { time: 'night' }); lens(v, 1, () => { S.leafhut(-10, 236, 1.5, 0.8); for (let n = 0; n < 21; n++) { const a = Math.PI * (1.05 + (n / 20) * 0.9), mx = 200 + Math.cos(a) * 150, my = 168 + Math.sin(a) * 122, on = n < d, last = n === 20; if (on) { oval(mx, my, last ? 10 : 5.4, last ? 10 : 5.4, last ? '#fff6d0' : '#f3eedb'); if (last) glow(mx, my, 50, 0.8, PU); } else oval(mx, my, 3, 3, 'rgba(200,205,240,.35)'); } if (d >= 21) { glow(360, 150, 200, 0.8, PU); elephant(372, 252, 0.7, now); bodhisattva(PU, 382, 144, now, { r: 11 }); } monk('reciter', go ? x : 116, 252, { now, stand: 1, face: go ? (t < 0.5 ? 1 : -1) : 1, step: go ? x / 6 : null, h1: [16, -58], h2: [13, -56] }); }); },
    /** 守着人间：夜里的城，一扇扇窗亮着，白象和淡绿的光在天边慢慢走 */
    guard({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: [330, 24, 15], hills: ['#232c60', '#22305a'], y: 206 }); lens(v, 0.8, () => { const x = 420 - p.w * 190; glow(x, 110, 170, 0.6, PU); for (const u of [-70, -20, 34, 80]) oval(x + u, 152 + (u % 3) * 2, 52, 13, 'rgba(206,214,250,.5)'); elephant(x, 152, 0.66, now, now * 1.6); bodhisattva(PU, x + 9, 50, now, { r: 11 }); }); lens(v, 1, () => { flat(226, '#2c3f62'); for (let n = -7; n < 14; n++) { const x = n * 74 + RN[n + 20] * 20; S.leafhut(x, 232 + (n % 2 ? 14 : 0), 0.95, RN[n + 44] < 0.3 + p.w * 0.6 ? 0.9 : 0.05); } }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
