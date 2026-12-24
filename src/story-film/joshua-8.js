// 《约书亚记》第 8 章故事版的画面：夜里的伏兵、装作逃跑、伸出去的标枪、艾城烧成废墟、以巴路山上的坛、宣读律法。
// 光照第 1 章：约书亚 金带天蓝，众人 蓝白，长老 大一点的蓝白，祭司 米白，艾城人 暗红（王带一道环），寄居的人 橄榄绿与淡橙。打仗只画光、烟和废墟。
// 西在左、东在右：伯特利在艾城左边，伏兵藏在两座城中间；北在画面近处。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GIBEON, MUD, PRIEST, STONE, WOOD, joshuaProps } from './joshua-1.js';

const RND = (() => { const r = seeded(6828); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '不要害怕，也不要惊慌', set: 'again', dur: 7, p: {} },
  { at: '你要在城后面安排伏兵', set: 'behind', dur: 7.5, p: {} },
  { at: '约书亚挑选了三万名勇士', set: 'night', dur: 7, p: {} },
  { at: '他把计策告诉他们', set: 'plan', dur: 8, p: {} },
  { at: '埋伏的人就要起来夺城', set: 'plan2', dur: 7, p: {} },
  { at: '藏在伯特利和艾城之间', set: 'hide', dur: 7.5, p: {} },
  { at: '他们在艾城北边安营', set: 'ravine', dur: 7.5, p: {} },
  { at: '约书亚走进山谷中间', set: 'valley', dur: 7, p: {} },
  { at: '一早就赶紧带着人出来迎战', set: 'king', dur: 7, p: {} },
  { at: '装作被打败，沿着', set: 'flee', dur: 7, p: {} },
  { at: '丢下了敞开着的城门', set: 'open', dur: 7, p: {} },
  { at: '你把手里的标枪朝艾城伸出去', set: 'javelin', dur: 7.5, p: {} },
  { at: '埋伏的人立刻起来', set: 'seize', dur: 7.5, p: {} },
  { at: '艾城的人回头一看', set: 'smoke', dur: 7.5, p: {} },
  { at: '他们活捉了艾城的王', set: 'taken', dur: 6.5, p: {} },
  { at: '一直没有收回伸出标枪的手', set: 'until', dur: 7.5, p: {} },
  { at: '把艾城烧成永远的废墟', set: 'ruin', dur: 8, p: {} },
  { at: '在以巴路山上给耶和华筑了一座坛', set: 'altar', dur: 8, p: {} },
  { at: '把摩西所写的律法抄写在石头上', set: 'write', dur: 7.5, p: {} },
  { at: '都站在约柜的两边', set: 'mounts', dur: 8, p: {} },
  { at: '把律法上祝福和咒诅的话', set: 'read', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const J = joshuaProps(K), { T, above, altar, ark, boulder, box, camp, chief, city, curve, day, elder, fade, fire, foe, folk, haze, joshua, knoll, motes, olive, out, ox, prints, quad, ridge, shape, sheep, smoke, spear, tufts } = J;
  const sun = (x, y, r) => { haze(x, y, r * 6, r * 5, 1.2, '255,206,130'); ell(x, y, r, r); fill('#ffdc92'); };
  const RED = '236,160,140';
  const back = (y = 150, c = '#2c323b') => { ridge(y, 46, { seed: 4.1 }); J.ground(y, c, 0.5); };
  /** 灌木丛：低低的一团 */
  const bush = (x, y, k, i = 0) => { const j = (m) => RND[(i * 13 + m) % 1400] - 0.5, w = (15 + j(0) * 9) * k, h = (17 + j(1) * 10) * k, P = [[x - w, y]]; for (let n = 0; n <= 9; n++) { const a = Math.PI * (1 - n / 9), r = n % 2 ? 0.93 : 1.02 + j(n + 2) * 0.22; P.push([x + Math.cos(a) * w * r, y - 2 * k - Math.sin(a) * h * r]); } P.push([x + w, y]); path(P); g.closePath(); fill(i % 2 ? '#2f4a3e' : '#38563f'); ink('130,176,140', 0.7, 0.9); for (let n = -2; n <= 2; n++) seg(x + n * 2 * k, y, x + n * w * 0.3, y - h * (0.72 - Math.abs(n) * 0.1), '130,176,140', 0.4, 0.8); };
  /** 标枪：(x, y) 是握的地方，枪尖朝 rot 方向（0 = 朝左） */
  const javelin = (x, y, k, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); seg(-82, 0, 74, 0, '70,48,30', 1, 5.4); seg(-82, 0, 74, 0, '226,186,130', 1, 2.6); shape([[-80, -5], [-96, -8, -120, 0], [-96, 8, -80, 5]]); g.closePath(); fill('#a87846'); ink('255,226,170', 1, 1.5); seg(-112, 0, -82, 0, '255,226,170', 0.8, 1); for (const v of [-76, -72, -68]) seg(v, -3.4, v, 3.4, '255,226,170', 0.9, 1.3); }));
  const run = (n, seed, f, r = 4, c = folk, arms = 0, ac = PALE, rot = 0) => { for (let m = 0; m < n; m++) { const [x, y, a = 1] = f(RND[m + seed], RND[m + seed + 150], m); if (a <= 0) continue; if (arms && m % arms === 0) spear(x + 3, y + 6, 23, a, rot, ac); c(x, y, r, a); } };
  // 沙地上摆的计策：小石子是城，红石子是艾城的人，白石子是自己人
  const peb = (x, y, r, c, a = 1) => fade(a, () => { path([[x - r, y + r * 0.2], [x - r * 0.6, y - r * 0.8], [x + r * 0.4, y - r * 0.9], [x + r, y - r * 0.1], [x + r * 0.5, y + r * 0.8], [x - r * 0.6, y + r * 0.8]]); g.closePath(); fill(c); ink('20,16,24', 0.7, 0.9); });
  const sand = () => { g.fillStyle = '#5a4a3e'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 240; n++) { ell(L + RND[n] * (R - L), -30 + RND[n + 260] * 340, 1 + RND[n + 520] * 1.6, 0.9); fill('rgba(214,184,146,0.35)'); } haze(200, 150, 340, 190, 0.8, '255,196,120'); };
  const line = (P, t, a = 1) => { const A = []; for (let q = 0; q <= t + 0.0001; q += 0.03) A.push(P(q)); if (A.length > 1) { path(A); ink('40,28,24', 0.9 * a, 5); path(A.map(([x, y]) => [x + 1, y + 2.4])); ink('224,194,154', 0.5 * a, 1); } };
  const wallPeb = () => { [[102, 112], [119, 104], [137, 107], [155, 102], [174, 106], [192, 111], [198, 162], [180, 173], [161, 170], [142, 176], [123, 171], [105, 165], [98, 148], [96, 130]].forEach(([x, y], n) => peb(x, y, 9.5 + RND[n + 40] * 4, n % 2 ? '#7a7284' : '#8a8294')); for (const [x, y, w, h] of [[118, 122, 17, 12], [150, 118, 20, 11], [126, 146, 18, 13]]) quad([[x, y], [x + w, y - 1], [x + w + 1, y + h], [x - 1, y + h + 1]], '#6b5a50', '224,194,154', 0.6, 1); };
  return {
    again({ s, now }) {
      // 天亮前，金光落下来；众人低着的光一片片重新亮起来，约书亚面向左边山上的城
      const t = ramp(s, 0.4, 5.6); sky(0.9); K.dawn(0.15 + 0.35 * t); back(); knoll(10, 128, 210, 214, { c: '#3a3442', terr: 0, line: MUD }); city(20, 142, 0.56, now, { lit: 0.7 }); above(250, t, now); haze(250, 230, 190, 80, t); joshua(196, 220, lerp(7, 10.4, t), now); run(90, 0, (a, b, m) => [240 + a * 330, lerp(214, 206, ramp(t, a * 0.5, a * 0.5 + 0.5)) + b * 66], lerp(2.8, 4.4, t), folk, 3);
    },
    behind({ s, now }) {
      // 从高处看：艾城在中间，右边是大路和大队，左边城背后的石头和灌木里，光一点点藏进去
      const t = ramp(s, 0.6, 6); day(0.4); back(120, '#333640'); for (let n = 0; n < 9; n++) bush(-14 + (n % 3) * 46 + RND[n] * 26, 176 + Math.floor(n / 3) * 38 + RND[n + 9] * 12, 1.1, n); city(236, 214, 0.82, now, { lit: 0.7 }); run(34, 300, (a, b, m) => { const v = cl(t * 1.5 - (m / 34) * 0.5), P = curve([420, 292], [300, 300], [150, 288], [-6 + a * 104, 172 + b * 84]), [x, y] = P(v); return [x, y, 1 - 0.45 * ramp(v, 0.8, 1)]; }, 3.6); for (let n = 0; n < 5; n++) bush(-30 + n * 36, 200 + (n % 3) * 26, 0.85, n + 10); run(50, 60, (a, b) => [390 + a * 170, 180 + b * 90], 3.6, folk, 3);
    },
    night({ s, now }) {
      // 夜里，一长队光离开营地，往左边山路上去
      const t = ramp(s, 0, 7); sky(1); moon(330, 52, 0.9); back(); knoll(-60, 104, 300, 232, { c: '#2c2a3c', terr: 0, line: MUD }); camp(now, [[330, 188, 0.6], [416, 184, 0.58], [500, 190, 0.62], [380, 232, 0.86], [490, 236, 0.9]], { lit: 0.5 }); const P = curve([330, 254], [200, 268], [90, 214], [-30, 128]); run(90, 0, (a, b, m) => { const q = t * 1.15 - (m / 90) * 0.8; const [x, y] = P(cl(q)), z = lerp(1, 0.6, cl(q)); return [x + (a - 0.5) * 16 * z, y + (b - 0.5) * 16 * z, q > 0 ? 1 : 0]; }, 3.4, folk, 4); joshua(352, 250, 9, now);
    },
    plan({ s, now }) {
      // 近看沙地：石子围成的城，白石子从城前往右退，红石子一颗颗跟出来
      const a = ramp(s, 0.2, 1.6), t = ramp(s, 2, 6.8); sand(); wallPeb(); const P = curve([214, 142], [270, 150], [310, 190], [390, 206]); line(P, t); for (let n = 0; n < 8; n++) { const [x, y] = P(cl(lerp(0.12, 0.98, t) - n * 0.028)); peb(x + (n % 2) * 9, y - 12 + (n % 3) * 11, 7, '#dfe6f4', a); } for (let n = 0; n < 9; n++) { const q = lerp(-0.1, 0.62, t) - n * 0.04, [x, y] = q > 0 ? P(q) : [150 + (n % 3) * 15 - 14, 128 + Math.floor(n / 3) * 13]; peb(x + (n % 2) * 8, y - 8 + (n % 3) * 9, 6.4, '#b04438', 1); } joshua(60, 252, 10, now); for (let n = 0; n < 6; n++) elder(100 + n * 24, 268 + (n % 2) * 7, 6);
    },
    plan2({ s, now }) {
      // 同一片沙地：城空了，左边另一群白石子走进城，约书亚把一小把红炭放进去，冒出烟
      const t = ramp(s, 0.4, 3.6), f = ramp(s, 3.8, 5.4), z = lerp(1, 1.65, ramp(s, 0.4, 3.6)); g.save(); g.translate(200 - lerp(200, 158, (z - 1) / 0.65) * z, 145 - lerp(145, 142, (z - 1) / 0.65) * z); g.scale(z, z); sand(); wallPeb(); const P0 = curve([214, 142], [270, 150], [310, 190], [390, 206]); line(P0, 1, 0.7); for (let n = 0; n < 9; n++) { const [x, y] = P0(0.62 - n * 0.04); peb(x + (n % 2) * 8, y - 8 + (n % 3) * 9, 6.4, '#b04438'); } for (let n = 0; n < 8; n++) { const [x, y] = P0(0.98 - n * 0.028); peb(x + (n % 2) * 9, y - 12 + (n % 3) * 11, 7, '#dfe6f4'); } const P = curve([-20, 92], [30, 90], [70, 120], [146, 140]); line(P, t); for (let n = 0; n < 9; n++) { const [x, y] = P(cl(lerp(0.1, 1.04, t) - n * 0.03)); peb(x + (n % 3) * 9 - 6, y - 10 + (n % 2) * 13, 7, '#dfe6f4'); } if (f > 0) { haze(150, 134, 80, 60, 1.4 * f, '255,130,60'); for (let n = 0; n < 5; n++) peb(136 + n * 8, 146 - (n % 2) * 6, 5, '#ff9a4a', f); smoke(150, 134, 120, now, 0.9 * f, 1); } joshua(60, 252, 10, now); for (let n = 0; n < 6; n++) elder(100 + n * 24, 268 + (n % 2) * 7, 6); g.restore();
    },
    hide({ s, now }) {
      // 夜里，伯特利在左、艾城在右，中间的灌木和石头后面，一片光一点点收暗，只剩微微的亮
      const t = ramp(s, 0.4, 5); sky(1); moon(140, 46, 0.8); back(); knoll(-60, 134, 190, 210, { c: '#312e3e', terr: 0, line: MUD }); city(-54, 146, 0.5, now, { lit: 0.7 }); knoll(330, 130, 220, 214, { c: '#312e3e', terr: 0, line: MUD }); city(326, 144, 0.62, now, { lit: 0.8 }); run(70, 0, (a, b, m) => [36 + a * 190, lerp(188, 200, t) + b * 64, 1 - 0.62 * t], lerp(4, 2.9, t)); for (let n = 0; n < 16; n++) (n % 3 === 2 ? boulder(30 + (n % 8) * 29 + RND[n] * 14, 216 + Math.floor(n / 8) * 36 + RND[n + 20] * 14, 0.6 + RND[n + 40] * 0.5, n) : bush(30 + (n % 8) * 29 + RND[n] * 14, 216 + Math.floor(n / 8) * 36 + RND[n + 20] * 14, 0.9 + RND[n + 40] * 0.5, n)); camp(now, [[500, 232, 0.8], [590, 238, 0.84]], { lit: 0.6 }); joshua(452, 252, 8, now); run(16, 500, (a, b) => [470 + a * 130, 252 + b * 26], 3.4);
    },
    ravine({ s, now }) {
      // 早晨，大队从右边上来，在近处扎营；和城之间隔着一道深深的山谷
      const t = ramp(s, 0, 4), k = ramp(s, 3.4, 6.6); day(0.55); back(130, '#34373f'); knoll(180, 118, 330, 190, { c: '#3a3643', terr: 0, line: MUD }); city(180, 136, 0.72, now, { lit: 0.5 }); shape([[L, 178], [-100, 168, 40, 184], [200, 200, 330, 180], [470, 168, R, 180], [R, 214], [440, 206, 320, 222], [180, 240, 30, 220], [-120, 206, L, 216]]); g.closePath(); fill('#0f1220'); ink(MUD, 0.9, 1.5); for (let n = 0; n < 60; n++) { const x = L + n * 21, y = 186 + Math.sin(x * 0.012 + 1) * 8; seg(x, y, x + 5, y + 18 + RND[n] * 8, MUD, 0.4, 1); } J.ground(228, '#363b44', 0); camp(now, [[60, 262, 0.7], [160, 270, 0.74], [262, 262, 0.7], [360, 270, 0.74], [-50, 268, 0.72], [460, 264, 0.7]].filter((_, n) => k * 6 > n), { lit: 0.6 }); run(70, 0, (a, b) => [lerp(420, 0, t) + a * 420, 236 + b * 46], 3.6, folk, 4); joshua(lerp(520, 200, t), 240, 9, now);
    },
    valley({ s, now }) {
      // 夜里，两边是高坡；约书亚的光沿着谷底往里走，左上角城后面藏着微微的光
      const t = ramp(s, 0.2, 6.4); sky(1); ridge(120, 30, { seed: 4.1 }); knoll(20, 90, 240, 200, { c: '#2b2a3b', terr: 0, line: MUD }); city(30, 104, 0.5, now, { lit: 0.8 }); run(26, 40, (a, b) => [-150 + a * 86, 116 + b * 30, 0.4], 2.6); for (let n = 0; n < 4; n++) bush(-140 + n * 32, 142 + (n % 2) * 8, 0.7, n); path([[L, 150], [-60, 152], [10, 176], [44, 180], [74, 206], [112, 214], [134, 244], [160, 254], [172, 284], [186, 300], [186, 340], [L, 340]]); g.closePath(); fill('#25273a'); ink(MUD, 0.9, 1.5); path([[R, 120], [430, 142], [380, 150], [346, 184], [312, 192], [296, 226], [264, 240], [252, 272], [236, 300], [236, 340], [R, 340]]); g.closePath(); fill('#2a2b3f'); ink(MUD, 0.9, 1.5); shape([[60, 196], [130, 186, 200, 186], [270, 186, 330, 190], [250, 236, 236, 300], [190, 300], [160, 236, 60, 196]]); g.closePath(); fill('#191c2c'); camp(now, [[420, 196, 0.5], [500, 200, 0.54], [470, 236, 0.7]], { lit: 0.7 }); const x = lerp(214, 200, t), y = lerp(280, 208, t); haze(x, y, 90, 50, 1.0, '255,220,150'); joshua(x, y, lerp(10, 6.6, t), now); prints((q) => [lerp(214, 200, q), lerp(290, 214, q)], t, GOLD, 1, 0.1);
    },
    king({ s, now }) {
      // 天亮，城门打开，王带着暗红的光急急冲出来往右；他背后左边的灌木里，微微的光他没有看见
      const t = ramp(s, 0.6, 6.4); day(0.55); back(140, '#363941'); city(110, 206, 0.96, now, { lit: 0.6, open: ramp(s, 0, 1.2) }); run(24, 40, (a, b) => [-140 + a * 90, 200 + b * 44, 0.5], 3); for (let n = 0; n < 7; n++) bush(-140 + n * 23 + RND[n] * 8, 212 + (n % 3) * 22, 1, n); run(60, 200, (a, b, m) => { const q = cl(t * 1.5 - (m / 60) * 0.6); return [lerp(110, 230 + a * 130, q), lerp(200, 214 + b * 62, q), q > 0 ? 1 : 0]; }, 4, foe, 3, RED, 0.2); const q = ramp(t, 0, 0.62); chief(lerp(110, 372, q), lerp(202, 238, q), 8.6, now, cl(q * 6)); run(30, 500, (a, b) => [440 + a * 130, 206 + b * 66], 4, folk, 2);
    },
    flee({ s, now }) {
      // 蓝白的光一大片往右边旷野跑，暗红的光紧跟着；城越来越远
      const t = ramp(s, 0, 6.6); day(0.6); back(146, '#4a413c'); city(lerp(80, -60, t), 170, lerp(0.62, 0.4, t), now, { lit: 0.4, open: 1 }); for (let n = 0; n < 16; n++) boulder(((RND[n] * 700 - t * 240 + 900) % 700) - 150, 176 + RND[n + 20] * 100, 0.34, n); run(80, 0, (a, b, m) => [170 + a * 220 + t * 30, 192 + b * 78 - Math.abs(Math.sin(now * 8 + m)) * 2.4], 4, folk, 5, PALE, -0.4); run(66, 300, (a, b, m) => [lerp(-190, -40, t) + a * 190, 190 + b * 80 - Math.abs(Math.sin(now * 8 + m)) * 2.4], 4, foe, 3, RED, 0.5); joshua(296 + t * 24, 226, 9, now); chief(lerp(-20, 130, t), 230, 8.4, now); for (let n = 0; n < 40; n++) { const q = (now * 0.5 + RND[n + 500]) % 1; ell(60 + RND[n + 540] * 320 - q * 50, 270 - q * 16 - RND[n + 580] * 60, 3 + q * 8, 2 + q * 4); fill(`rgba(196,168,140,${0.2 * (1 - q)})`); }
    },
    open({ s, now }) {
      // 近看城门：两扇门敞着，里面没有人，只剩地上的脚印往右边去；一盏灯还亮着
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.6, 6); day(0.55); back(150, '#363941'); city(200, 250, 1.72, now, { lit: 0.35, open: t }); run(12, 0, (a, b, m) => { const q = ramp(s, a, 2.4 + a); return [lerp(200, 470, q), lerp(240, 268, q) + b * 8, 1 - ramp(q, 0.9, 1)]; }, 4.6, foe); for (const v of [0, 10, 20]) prints((q) => [lerp(206, 430, q), lerp(250, 262, q) + v], cl(0.3 + t), '214,150,130', 1.4, 0.05); motes(200, 214, 6, 60, -0.6, 0.6, now, k * 0.7, { n: 10, flow: 0.08, c: '196,168,140' });
    },
    javelin({ s, now }) {
      // 近看：约书亚的光旁边，一支长标枪抬起来，平平地指向左边山上的艾城；金光从上面来
      const t = ramp(s, 0.8, 3.4); day(0.5); back(170, '#34373f'); knoll(-20, 146, 190, 226, { c: '#3a3643', terr: 0, line: MUD }); city(-6, 160, 0.52, now, { lit: 0.5, open: 1 }); above(270, 0.5 + 0.5 * t, now); haze(230, 196, 170, 70, t); joshua(306, 226, 13, now); javelin(262, lerp(226, 196, t), 1.15, lerp(1.1, 0.06, t)); run(18, 0, (a, b) => [360 + a * 190, 214 + b * 60], 4);
    },
    seize({ s, now }) {
      // 灌木后面的光一下子全亮起来，跑进敞开的城门；城里起了火
      const t = ramp(s, 0.2, 4.4), f = ramp(s, 3.8, 6.4); day(0.45); back(140, '#34373f'); if (f > 0) haze(270, 130, 200, 130, f, '255,120,60'); city(270, 218, 1.05, now, { lit: 0.5, open: 1, burn: f }); for (let n = 0; n < 8; n++) bush(-60 + n * 24 + RND[n] * 8, 214 + (n % 3) * 23, 1.05, n); run(84, 0, (a, b, m) => { const q = cl(t * 1.6 - (m / 84) * 0.7), P = curve([-70 + a * 150, 208 + b * 50], [120, 270], [250, 280], [270, 208]), [x, y] = P(q); return [x, y - Math.abs(Math.sin(now * 9 + m)) * 2 * (q > 0 && q < 1 ? 1 : 0), 1 - ramp(q, 0.92, 1)]; }, lerp(3, 4.4, ramp(s, 0, 0.6)), folk, 6);
    },
    smoke({ s, now }) {
      // 左边远处城里一道烟直升上天；中间的暗红停住了，左右两边都是蓝白的光往中间合拢
      const t = ramp(s, 1, 6.4); day(0.45); back(146, '#3f3a3b'); haze(40, 110, 150, 100, 1, '255,120,60'); city(40, 166, 0.5, now, { fall: 0, burn: 0.8, open: 1 }); smoke(40, 130, 190 * ramp(s, 0, 2.6) + 1, now, 1, 2.6); run(50, 300, (a, b) => [lerp(150, 176, t) + a * lerp(150, 88, t), 204 + b * 66], 4, foe, 5, RED, 0); chief(214, 236, lerp(8.6, 6, t), now); run(50, 0, (a, b) => [lerp(430, 298, t) + a * 130, 194 + b * 82], 4.2, folk, 3); joshua(lerp(420, 300, t), 226, 9, now); run(44, 600, (a, b) => [lerp(-90, 36, t) + a * 110, 196 + b * 78, 1], 4.2, folk, 3);
    },
    taken({ s, now }) {
      // 两排蓝白的光中间，王的暗红光走到约书亚面前，矛放在一边
      const t = ramp(s, 0.2, 4.6); day(0.4); back(150, '#3a383d'); haze(-40, 110, 170, 100, 0.7, '255,120,60'); city(-30, 176, 0.5, now, { burn: 0.7, open: 1 }); smoke(-30, 140, 150, now, 0.9, 2); joshua(300, 232, 11, now); const x = lerp(60, 246, t); chief(x, 240, lerp(8, 6, t), now); for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, X = 20 + RND[n + 40] * 262, Y = e < 0 ? 184 + RND[n + 90] * 28 : 262 + RND[n + 90] * 18; if (n % 5 === 0) spear(X + 4, Y + 6, 26, 0.9, 0, PALE); folk(X, Y, 4.2); } run(24, 0, (a, b) => [336 + a * 150, 206 + b * 70], 3.8);
    },
    until({ s, now }) {
      // 标枪一直平伸着；远处平原上暗红的光一点点灭成空圈；近处，牛羊往右边赶走
      const t = ramp(s, 0.2, 6.6); sky(0.5 + 0.4 * t); K.dawn(0.4 * (1 - t)); back(140, '#35333a'); city(-10, 160, 0.42, now, { burn: 0.5, open: 1 }); for (let n = 0; n < 56; n++) { const x = 20 + RND[n] * 210, y = 164 + RND[n + 60] * 46, v = ramp(t, RND[n + 120] * 0.72, RND[n + 120] * 0.72 + 0.2); foe(x, y, 3.6, 1 - v); if (v > 0) out(x, y, 3.4, FOE, 0.55 * v); } haze(300, 196, 90, 50, 0.7); joshua(338, 202, 11, now); javelin(302, 180, 0.8, 0.05); for (let n = 0; n < 7; n++) at(lerp(-70, 60, t) + n * 48, 258 + (n % 2) * 12, 0, () => (n % 3 === 1 ? ox(0, 0, 0.56, now) : sheep(0, 0, 0.62, now * 4 + n, 0))); run(8, 700, (a, b) => [lerp(-10, 90, t) + a * 300, 274 + b * 8], 3.8);
    },
    ruin({ s, now }) {
      // 傍晚：城成了土堆，一棵光秃秃的树立在门前，王的光灭了；太阳下山，门口堆起一大堆石头
      const d = ramp(s, 0.4, 2.4), t = ramp(s, 0, 4.4), n = ramp(s, 3.6, 7.4) * 26; sky(0.6 + 0.4 * t); K.dawn(0.6 * (1 - t)); if (t < 1) fade(1 - ramp(t, 0.85, 1), () => sun(70, lerp(70, 156, t), 13, now)); back(150, '#312f38'); city(230, 212, 1.05, now, { fall: 1, lit: 0 }); smoke(190, 150, 90, now, 0.5 * (1 - 0.6 * t), 1.6); smoke(280, 156, 80, now + 2, 0.4 * (1 - 0.6 * t), 1.4); { const B = (x0, y0, x1, y1, w) => { shape([[x0, y0], [(x0 + x1) / 2 + 3, (y0 + y1) / 2 - 4, x1, y1]]); ink('60,44,40', 1, w + 1.8); shape([[x0, y0], [(x0 + x1) / 2 + 3, (y0 + y1) / 2 - 4, x1, y1]]); ink('150,116,92', 1, w); }; B(70, 256, 76, 186, 7); B(74, 206, 44, 168, 3.6); B(75, 196, 108, 156, 3.8); B(76, 188, 72, 142, 3); B(56, 184, 34, 178, 2); B(94, 172, 118, 172, 2); B(90, 176, 92, 148, 2); } const x = lerp(96, 214, ramp(s, 2.4, 3.6)), y = lerp(250, 262, ramp(s, 2.4, 3.6)); fade(1 - d, () => chief(96, 250, 7, now)); if (n < 10) out(x, y, 6.4, FOE, d * (1 - n / 10)); [8, 7, 5, 4, 2].reduce((m, w, r) => { for (let c = 0; c < w; c++, m++) { const v = cl(n - m); if (v > 0) boulder(214 + (c - (w - 1) / 2) * 16 + (RND[m + 40] - 0.5) * 6, 272 - r * 11 - (1 - v) * 34, 0.68 + RND[m + 80] * 0.2, m, v); } return m; }, 0); run(16, 900, (a, b) => [310 + a * 170, 252 + b * 26], 3.8);
    },
    altar({ s, now }) {
      // 山顶上，没凿过的石头一块块垒成坛；坛上起了火，烟直直往上，金光下来
      const n = ramp(s, 0.2, 4) * 20, f = ramp(s, 4.2, 6.4); day(0.55); ridge(170, 34, { seed: 2 }); knoll(200, 214, 420, 330, { c: '#39424a', terr: 0, line: MUD }); above(200, 0.4 + 0.6 * f, now); haze(200, 190, 130, 80, f, '255,190,110'); [7, 6, 5, 4].reduce((m, w, r) => { for (let c = 0; c < w; c++, m++) { const v = cl(n * 1.1 - m); if (v > 0) boulder(200 + (c - (w - 1) / 2) * 21 + (RND[m] - 0.5) * 6, 250 - r * 15 - (1 - v) * 40, 0.95 + RND[m + 30] * 0.16, m, v); } return m; }, 0); if (f > 0) { for (let m = 0; m < 4; m++) seg(170 + m * 14, 188, 184 + m * 14, 180, '96,64,40', f, 5); for (const [x, k] of [[182, 1], [200, 1.4], [218, 1]]) fire(x, 184, k * f + 0.01, now + x, f); smoke(200, 160, 170, now, 0.8 * f, 1.2); } joshua(306, 246, 9.6, now); for (let m = 0; m < 3; m++) J.priest(96 - m * 18, 250 + m * 5, 5.4); run(34, 0, (a, b, m) => [(m % 2 ? 350 + a * 190 : 30 - a * 190), 258 + b * 24], 3.8); sheep(352, 268, 0.7, now, 1); ox(40, 276, 0.56, now);
    },
    write({ s, now }) {
      // 近看：三块抹了白灰的大石头，一行行字从上往下亮出来
      const t = ramp(s, 0.4, 6.6), S = [[66, 236, 0], [200, 244, 1], [334, 236, 2]]; day(0.5); ridge(160, 36, { seed: 2 }); J.ground(166, '#333b44', 0.5); let q = t * 27; S.forEach(([x, y, i]) => { const w = 48 + i % 2 * 6, h = 142 + (i % 2) * 12; const e = [1, -1, 0.4][i]; path([[x - w - 4, y + 4], [x - w - 10 - e * 3, y - h * 0.3], [x - w - 2, y - h * 0.62], [x - w - 6 + e * 5, y - h * 0.93], [x - w * 0.5, y - h * (0.99 + e * 0.03)], [x + w * 0.2, y - h * (1.03 - e * 0.05)], [x + w + 2, y - h * (0.95 - e * 0.02)], [x + w + 9 - e * 3, y - h * 0.55], [x + w + 3, y - h * 0.24], [x + w + 8, y + 2], [x, y + 7]]); g.closePath(); fill('#bdb5a8'); ink('250,240,220', 1, 1.8); for (let m = 0; m < 14; m++) { ell(x + (RND[m + i * 20] - 0.5) * w * 1.9, y - RND[m + i * 20 + 60] * h * 0.94, 5 + RND[m] * 8, 3 + RND[m + 9] * 4); fill('rgba(214,206,192,0.5)'); } }); [...S].reverse().forEach(([x, y, i], m) => { const w = 40 + (i % 2) * 6, h = 142 + (i % 2) * 12; for (let r = 0; r < 9; r++) { const on = cl(q - m * 9 - r); if (on <= 0) continue; for (let c = 0; c < 11; c++) { if ((c + r * 3) % 5 === 4 || c / 11 > on) continue; const X = x + w - 5 - c * (w * 2 - 8) / 11, Y = y - h * 0.8 + r * 13, z = RND[(m * 99 + r * 11 + c) % 1400]; const M = [[[-4, -4, 0, 4], [-4, 1, 0, -3]], [[0, -4, -3, 4], [-4, -3, 0, -1]], [[0, 4, -3, -4], [-3, -4, -5, 3]], [[-1, -4, -1, 4], [-4, 0, 0, -2]], [[-4, -3, 0, 3], [0, -3, -4, 3]], [[0, -4, -4, 0], [-4, 0, 0, 3]], [[0, -3, -2, 1], [-2, 1, -4, -3], [-2, 1, -2, 4]]][Math.floor(z * 7)]; for (const [a, b, c2, d] of M) seg(X + a, Y + b, X + c2, Y + d, '70,48,40', 1, 1.5); } } }); { const m = Math.min(2, Math.floor(q / 9)), [x, y] = [...S].reverse()[m]; joshua(x + 6, 262, 9.6, now); motes(x, 254, 6, 40, -2, -1.1, now, 1 - ramp(s, 6.6, 7.2), { n: 10, flow: 0.2 }); } for (let n = 0; n < 11; n++) folk(-10 + n * 42, 278 + (n % 2) * 5, 4);
    },
    mounts({ s, now }) {
      // 左边一座青绿的山，右边一座石头山；约柜在中间谷里，众人分成两半，各朝一座山站好
      const t = ramp(s, 0.2, 5.6); day(0.6); T.far(150, 0.5); knoll(20, 62, 250, 216, { c: '#2f5146', terr: 0, line: '150,206,160' }); knoll(384, 56, 250, 216, { c: '#4a4552', terr: 0, line: MUD }); for (const [x, y, k] of [[-60, 128, 0.5], [-10, 104, 0.46], [40, 112, 0.5], [84, 150, 0.56], [-110, 160, 0.6], [20, 160, 0.6]]) olive(x, y, k, now); for (let n = 0; n < 16; n++) boulder(310 + RND[n] * 170, 116 + RND[n + 20] * 76, 0.4, n); altar(384, 62, 0.42, now, { fire: 1, smoke: 0.7 }); J.ground(208, '#343f42', 0.5); ark(200, 236, 1.05, now); above(200, 0.6 * t, now); for (let n = 0; n < 130; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(20 + RND[n] * 40, 76 + RND[n] * 170, t), y = lerp(262, 218 + RND[n + 140] * 60, t); light(x, y, 3.9, n % 9 === 0 ? GIBEON : n % 13 === 0 ? '240,190,150' : LAMP, 1); }
    },
    read({ s, now }) {
      // 约书亚站在约柜旁，字句像光点一样落到每一个人身上，连最小的光也亮了
      const t = ramp(s, 0.4, 6.6); day(0.6); T.far(146, 0.4); knoll(-30, 70, 220, 200, { c: '#2f5146', terr: 0, line: '150,206,160' }); knoll(430, 64, 220, 200, { c: '#4a4552', terr: 0, line: MUD }); J.ground(192, '#343f42', 0.5); knoll(200, 194, 170, 240, { c: '#3d4a4c', terr: 0 }); ark(262, 206, 0.66, now); joshua(176, 188, 11, now); above(190, 0.5 + 0.4 * t, now); at(204, 200, -0.06, () => { shape([[-15, -9], [0, -13, 15, -9], [18, 0, 15, 9], [0, 6, -15, 10], [-19, 1, -15, -9]]); g.closePath(); fill('#d8c39a'); ink('250,232,196', 1, 1.2); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) seg(-10 + c * 4, -6 + r * 5, -8.4 + c * 4 - (c % 3), -3 + r * 5, '96,68,48', 1, 1); ell(-16, 0.5, 3, 9.8, -0.05); fill('#c2a878'); ink('250,232,196', 1, 1); }); for (let n = 0; n < 150; n++) { const x = -160 + RND[n] * 720, y = 226 + RND[n + 160] * 54, small = n % 4 === 0, v = ramp(t, Math.abs(x - 176) / 620, Math.abs(x - 176) / 620 + 0.3), c = n % 9 === 0 ? GIBEON : n % 13 === 0 ? '240,190,150' : LAMP; haze(x, y, 16, 13, 0.9 * v); light(x, y, (small ? 2.4 : 3.6) * (0.85 + 0.3 * v), c, 0.55 + 0.45 * v); if (n % 3 === 0 && v > 0) { const q = (now * 0.22 + RND[n + 320]) % 1; ell(lerp(180, x, q), lerp(182, y, q) - Math.sin(Math.PI * q) * 34, 1.7, 1.7); fill(`rgba(255,232,168,${0.95 * Math.sin(Math.PI * q)})`); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
