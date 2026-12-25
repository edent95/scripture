// 《士师记》第 19 章，「讲成故事」的写法：一个人去接离家的妾，回来的路上在基比亚过了一夜。
// 夜里的事不画：只画关着的门、门缝的光、屋顶上走过去的月亮、天亮的门槛。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const LOOKS = {
  levite: { skin: '#a26a44', hair: '#33241e', top: '#e4dcc6', edge: '#e8cf9a', cloth: '#e4dcc6', shade: '#bfb498', sash: '#3f5f7f', gown: 1, beard: '#33241e', wrap: '#5f7f9f', band: '#e8cf9a' },
  she: { skin: '#b57c55', hair: '#2a1a18', top: '#6f9a8c', edge: '#e8cf9a', cloth: '#6f9a8c', shade: '#54786c', sash: '#e9dcc0', gown: 1, wrap: '#3f6a60', band: '#cfe0d4' },
  dad: { skin: '#a8714a', hair: '#b8ab9a', top: '#b8733f', edge: '#e8cf9a', cloth: '#b8733f', shade: '#92582d', sash: '#e9dcc0', gown: 1, beard: '#b8ab9a', wrap: '#e6d2a4', band: '#92582d' },
  host: { skin: '#9a623f', hair: '#efe9dd', top: '#7f7a5a', edge: '#e8cf9a', cloth: '#7f7a5a', shade: '#626045', sash: '#5a4636', gown: 1, beard: 1, wrap: '#cfc7a4', band: '#626045' },
  girl: { skin: '#b07850', hair: '#2a1a18', top: '#a8788a', edge: '#e8cf9a', cloth: '#a8788a', shade: '#865c6d', sash: '#e9dcc0', gown: 1, wrap: '#e0c4cc', band: '#865c6d' },
  dark: { skin: '#14132a', hair: '#14132a', top: '#14132a', edge: '#14132a', cloth: '#14132a', shade: '#100f22', sash: '#14132a', far: '#100f22', gown: 1 },
};
const hex = (c) => c[0] === 'r' ? c.match(/\d+/g).map(Number) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((x, i) => Math.round(lerp(x, q[i], k))).join(',')})`; };
const veil = (S, a, c = '16,18,52') => { if (a > 0.01) S.box(-1700, -1000, 3800, 2600, `rgba(${c},${a})`); };

/** 一座房子的正面，门的中线在 x，地在 y。n 夜有多深；open 门开几成；slit 门槛底下透出的光（门是关严的，不画竖缝）；lit 开着的门里有多亮 */
const front = (S, x, y, { n = 0, open = 0, slit = 0, lit = 1, w = 260, win = 0 } = {}) => S.put(x, y, 1, () => {
  const { box, poly, limb, oval, glow } = S, wall = mix('#d8bd92', '#4f4b6e', n), dim = mix('#b99b70', '#3f3b5d', n), trim = mix('#a5865c', '#35314f', n), h = 176;
  box(-w * 0.42, -h, w, h, wall); box(w * 0.42, -h, w * 0.16, h, dim); box(-w * 0.42 - 7, -h - 9, w + 14, 12, trim, 2);
  for (let k = 0; k < 20; k++) { const u = -w * 0.4 + RN[k + 7] * w * 0.9; if (Math.abs(u + 7) > 46) box(u, -h + 14 + RN[k + 40] * (h - 30), 14, 3, mix('#a5865c', '#35314f', n), 1); }
  box(72, -128, 26, 28, trim, 1); box(75, -125, 20, 22, win > 0.02 ? mix('#2a2540', '#ffcf82', win) : mix('#4a352c', '#1d1a33', n), 1); if (win > 0.02) glow(85, -114, 50, 0.4 * win);
  box(-36, -124, 72, 124, trim); box(-42, -132, 84, 11, mix('#8a5f3c', '#2f2a45', n), 1);
  box(-28, -118, 56, 118, mix(mix('#4a352c', '#17152b', n), '#f0b566', open * lit));
  const dw = 56 * (1 - open * 0.8); box(-28, -118, dw, 118, mix('#7a5236', '#38304a', n)); for (let k = 1; k < 4; k++) limb([[-28 + (dw * k) / 4, -116], [-28 + (dw * k) / 4, -2]], mix('#5a3a26', '#28223a', n), 1.4);
  for (const v of [-96, -30]) box(-28, v, dw, 6, mix('#5a3a26', '#28223a', n)); if (open < 0.5) oval(-28 + dw - 8, -58, 3, 3, mix('#d9b060', '#8a7a8a', n));
  if (slit > 0.02) { box(-28, -8, 56, 3, `rgba(255,206,130,${slit})`); glow(0, -2, 60, 0.35 * slit); poly([[-28, 8], [30, 8], [56, 34], [-40, 34]], `rgba(255,206,130,${0.16 * slit})`); }
  if (open * lit > 0.05) { glow(6, -50, 110, 0.4 * open * lit * (0.3 + 0.7 * n)); poly([[-14, 8], [30, 8], [90, 60], [-20, 60]], `rgba(255,206,130,${0.22 * open * lit * n})`); }
  box(-44, -3, 88, 11, mix('#c9b08a', '#6a6688', n), 2); box(-44, 4, 88, 4, mix('#a08860', '#4b4768', n), 1);
});
/** 后面一排街屋 */
const row = (S, v, a, b, trim, { d = 0.5, lit = 0, y = 226 } = {}) => S.lens(v, d, () => { for (let n = -12; n < 17; n++) { const h = 64 + RN[n + 16] * 58, x = n * 66; S.box(x, y - h, 61, h + 120, n % 2 ? a : b); S.box(x - 3, y - h - 4, 67, 6, trim); const on = lit > 0 && RN[n + 60] < lit; S.box(x + 20, y - h + 18, 10, 12, on ? '#ffcf82' : trim, 1); if (on) S.glow(x + 25, y - h + 24, 22, 0.45); } });
/** 山坡上的小城，城门脚下在 (x, y) */
const city = (S, x, y, k, c, lit = 0) => S.put(x, y, k, () => { for (let n = 0; n < 11; n++) { const u = -100 + n * 19, h = 48 + RN[n + 3] * 46; S.box(u, -h, 23, h, n % 2 ? c[0] : c[1]); S.box(u - 1.5, -h - 3, 26, 4, c[2]); const on = cl(lit * 11 - ((n * 4) % 11)); if (on > 0.02) { S.box(u + 8, -h + 9, 6, 8, `rgba(255,214,140,${on})`, 1); S.glow(u + 11, -h + 13, 20, 0.6 * on); } } S.box(-122, -40, 252, 40, c[0]); for (let n = 0; n < 18; n++) S.box(-122 + n * 14.4, -46, 8, 7, c[0]); S.box(-20, -56, 48, 56, c[1]); S.box(-9, -34, 26, 34, c[2]); });
/** 屋里：墙、地、右边一扇门、左边一扇窗。lamp 灯多亮；day 外面多亮；open 门开几成 */
const room = (S, v, now, { lamp = 1, day = 0, open = 0, tint = 0, shake = 0 }, f) => {
  const { box, poly, limb, glow } = S, w = mix('#7a5a48', '#c9a678', day), w2 = mix('#5f443c', '#b08d62', day); S.wash([w2, w, w]);
  S.lens(v, 1, () => {
    box(-1600, -900, 3600, 1130, w); for (let n = 0; n < 46; n++) box(-420 + RN[n] * 1200, -60 + RN[n + 50] * 270, 18, 3, w2, 1); for (let n = -6; n < 12; n++) box(n * 92 - 8, 6, 15, 10, mix('#4a3230', '#7d5a3a', day), 1); box(-1600, -4, 3600, 11, mix('#4a3230', '#8a6442', day));
    box(48, 82, 48, 50, w2, 2); box(53, 87, 38, 40, mix('#141530', '#bfe0e4', day), 1); limb([[72, 87], [72, 127]], w2, 3);
    box(-1600, 226, 3600, 900, mix('#543c3a', '#a8855a', day)); poly([[-60, 240], [292, 240], [330, 276], [-100, 276]], mix('#7a3f3c', '#a8543f', day)); limb([[-62, 241], [294, 241]], '#d9a05e', 2);
    const j = shake * Math.sin(now * 38) * 1.6 * (Math.sin(now * 7) > 0.2 ? 1 : 0);
    box(332, 98, 76, 128, mix('#4a3230', '#8a6442', day)); box(340, 106, 60, 120, mix('#0d0e24', '#e6d9b0', day)); if (day > 0.5) box(340, 190, 60, 36, '#cdb27c');
    const dw = 60 * (1 - open * 0.86); box(400 - dw + j, 106, dw, 120, mix('#6a4634', '#8f6642', day)); for (let k = 1; k < 4; k++) limb([[400 - (dw * k) / 4 + j, 108], [400 - (dw * k) / 4 + j, 224]], '#4a3028', 1.5); if (open < 0.4) { limb([[334, 164 + j], [404, 164 + j]], '#4a3028', 7); limb([[334, 162 + j], [404, 162 + j]], '#a5764c', 3); }
    box(326, 222, 88, 8, mix('#7d6a62', '#c2a67c', day), 1);
    if (f) f();
  });
  if (tint) veil(S, tint, '14,10,30');
};

const START = {
  hill: { cx: 200, cy: 140, z: 1.2 }, pair: { cx: 200, cy: 150, z: 1.2 }, walk: { cx: 200, cy: 145, z: 1, u: 0 }, trip: { cx: 200, cy: 150, z: 1.1 },
  door: { cx: 220, cy: 150, z: 1.05, open: 0 }, feast: { cx: 200, cy: 150, z: 1.05, up: 0, talk: 0, low: 0 }, feastEnd: { cx: 200, cy: 150, z: 1.05, up: 0, talk: 0, low: 1 },
  donkeys: { cx: 230, cy: 155, z: 1.1 }, leave: { cx: 200, cy: 150, z: 1.1, u: 0 },
  jebus: { cx: 200, cy: 145, z: 1, lit: 0, u: 0 }, gibeah: { cx: 200, cy: 145, z: 1.05, set: 0 }, square: { cx: 200, cy: 150, z: 1.1, shut: 0 }, squareOld: { cx: 200, cy: 150, z: 1.05, come: 0, point: 0 },
  lodge: { cx: 200, cy: 150, z: 1.05, turn: 0, shake: 0 }, mob: { cx: 200, cy: 150, z: 1.05, out: 0 }, two: { cx: 120, cy: 170, z: 1.6 }, gap: { cx: 260, cy: 160, z: 1.2, open: 1 }, shutOut: { cx: 200, cy: 160, z: 1.3 },
  roofs: { cx: 200, cy: 130, z: 1, t: 0 }, dawnDoor: { cx: 200, cy: 150, z: 1, t: 0 }, sill: { cx: 200, cy: 200, z: 1.7, t: 0 }, openIn: { cx: 300, cy: 155, z: 1.2, open: 0 }, sillDay: { cx: 200, cy: 205, z: 1.6 }, stand: { cx: 200, cy: 150, z: 1.2, nod: 0 },
  ways: { cx: 200, cy: 145, z: 1.1 }, away: { cx: 200, cy: 165, z: 1.2, u: 0 }, home: { cx: 200, cy: 145, z: 1.1, lit: 1 }, news: { cx: 200, cy: 145, z: 1.1, u: 0 }, folk: { cx: 200, cy: 150, z: 1.1 }, last: { cx: 200, cy: 150, z: 1.2 }, meet: { cx: 200, cy: 145, z: 1.2, u: 0 },
};
export const BEATS = chain(START, [
  ['那时候，以色列没有王', 'hill', 7, { z: 0.82, cy: 146 }],
  ['他有一个妾', 'pair', 7, { cx: 196, cy: 166, z: 1.65 }],
  ['背着他行淫，离开了他', 'walk', 8, { u: 1, cx: 250, z: 1.12, cy: 150 }],
  ['四个月以后，他动身', 'trip', 7, { cx: 206, cy: 160, z: 1.35 }],
  ['一路上，他想着', 'trip', 6, { cx: 236, cy: 168, z: 2.1 }],
  ['她让他进了门', 'door', 7, { open: 1, cx: 172, cy: 160, z: 1.4 }],
  ['她父亲一看见女婿', 'feast', 7, { talk: 1, cx: 170, cy: 164, z: 1.35 }],
  ['第四天清早', 'donkeys', 7, { cx: 250, cy: 164, z: 1.35 }],
  ['两个人坐下来吃', 'feast', 6, { talk: 1, cx: 150, cy: 182, z: 1.95 }],
  ['他站起来要走', 'feast', 7, { talk: 1, up: 0.0, cx: 190, cy: 158, z: 1.2 }],
  ['第五天也是这样', 'feast', 7, { talk: 0, low: 1, cx: 130, cy: 156, z: 1.5 }],
  ['白天快完了', 'feastEnd', 6, { talk: 1, cx: 128, cy: 176, z: 2 }],
  ['他看了看天', 'feastEnd', 7, { talk: 0, up: 1, cx: 216, cy: 150, z: 1.35 }],
  ['她跟着他，出了父亲的门', 'leave', 8, { u: 1, cx: 262, cy: 152, z: 1.12 }],
  ['走到耶布斯旁边', 'jebus', 8, { lit: 1, z: 1.1, cx: 206 }],
  ['主人不肯', 'jebus', 6, { cx: 142, cy: 172, z: 2 }],
  ['再往前走，是基比亚', 'gibeah', 7, { cx: 214, cy: 146, z: 0.95, set: 0.5 }],
  ['他们进了城，坐在广场上等', 'square', 7, { z: 1.0, cy: 148 }],
  ['一扇一扇的门关上了', 'square', 8, { shut: 1, cx: 196, cy: 178, z: 1.7 }],
  ['一个老人从田里做完工回来', 'squareOld', 8, { come: 1, cx: 210, cy: 156, z: 1.25 }],
  ['草料他们有', 'squareOld', 6, { cx: 142, cy: 174, z: 1.75 }],
  ['只是不要在广场上过夜', 'squareOld', 7, { point: 1, cx: 272, cy: 160, z: 1.95 }],
  ['他领他们进了自己的屋子', 'lodge', 7, { cx: 150, cy: 162, z: 1.35 }],
  ['有人敲门', 'lodge', 7, { turn: 1, shake: 1, cx: 300, cy: 156, z: 1.6 }],
  ['城里的一伙无赖围住了房子', 'mob', 7, { z: 0.95, cy: 146 }],
  ['老人走出去', 'mob', 7, { out: 1, cx: 200, cy: 158, z: 1.6 }],
  ['屋里有两个女人', 'two', 8, { cx: 120, cy: 190, z: 2 }],
  ['只是对这个人', 'mob', 6, { out: 1, cx: 200, cy: 150, z: 1.1 }],
  ['那些人不肯听', 'gap', 8, { cx: 284, cy: 174, z: 1.5, open: 1 }],
  ['门关着', 'shutOut', 7, { cx: 204, cy: 184, z: 2.1 }],
  ['整夜虐待她', 'roofs', 9, { t: 1, z: 0.9, cy: 124 }],
  ['天快亮的时候，他们放她走了', 'dawnDoor', 8, { t: 0.5, cx: 200, cy: 164, z: 1.35 }],
  ['她的主人在门里面', 'sill', 8, { t: 1, cx: 212, cy: 214, z: 2.3 }],
  ['早晨，他起来，打开房门', 'openIn', 6, { open: 1, cx: 322, cy: 160, z: 1.5 }],
  ['两只手放在门槛上', 'sillDay', 8, { cx: 200, cy: 226, z: 2.7 }],
  ['起来，我们走', 'stand', 6, { cx: 200, cy: 158, z: 1.55 }],
  ['没有回答', 'stand', 7, { nod: 1, cx: 200, cy: 148, z: 0.95 }],
  ['他当初上路', 'ways', 7, { cx: 180, cy: 150, z: 0.92 }],
  ['他把她放在驴上', 'away', 8, { u: 1, cx: 226, cy: 196, z: 1.75 }],
  ['到了家，他拿起刀', 'home', 8, { lit: 0, z: 1.3, cy: 150 }],
  ['看见的人都说', 'folk', 8, { cx: 200, cy: 158, z: 1.3 }],
  ['从父亲的家，到广场', 'last', 8, { cx: 190, cy: 168, z: 1.6 }],
  ['你们要把这事放在心上', 'meet', 8, { u: 1, z: 0.88, cy: 142 }],
]);

const sets = (K) => {
  const { g } = K, S = { g, ...bibleStage(K, beards(K, LOOKS)) }, { person, poly, limb, box, oval, glow, put, lens, cam, sky, bush, rock, house, donkey, jar, staff, flat, ridge, tree, oil } = S;
  const DAY = ['#8fa694', '#7c9479'], GREY = ['#8d8fa6', '#74778f'], NIGHT = ['#262b58', '#20244c'];
  const sitting = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', breath: Math.sin(now * 1.3 + x) * 0.5, ...o });
  /** 她：一块盖着的布，头朝右。只画布，不画人 */
  const covered = (x, y, k = 1, face = 1) => put(x, y, k, () => {
    const c = '#6f9a8c', d = '#5c8274', h = '#8db3a5', fold = (a, b, e, col, w) => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...b, ...e); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
    oval(2, 2, 70, 4, 'rgba(50,34,44,.28)');
    g.beginPath(); g.moveTo(-70, 2); g.quadraticCurveTo(-62, -2, -60, -12); g.quadraticCurveTo(-57, -18, -51, -14); g.quadraticCurveTo(-34, -9, -16, -14); g.quadraticCurveTo(-4, -19, 8, -15); g.quadraticCurveTo(18, -15, 27, -20); g.quadraticCurveTo(35, -22, 40, -12); g.quadraticCurveTo(43, -9, 46, -13); g.quadraticCurveTo(54, -21, 61, -12); g.quadraticCurveTo(64, -3, 72, 2); g.quadraticCurveTo(50, 5, 30, 2); g.quadraticCurveTo(0, 6, -26, 2); g.quadraticCurveTo(-50, 5, -70, 2); g.closePath(); g.fillStyle = c; g.fill();
    fold([-54, -12], [-40, -2], [-14, -1], d, 1.6); fold([-10, -14], [0, -5], [22, -2], d, 1.6); fold([28, -17], [30, -6], [40, 0], d, 1.6); fold([43, -9], [41, -4], [46, 1], d, 1.6); fold([-46, -11], [-30, -7], [-16, -12], h, 1.4); fold([10, -13], [20, -13], [28, -18], h, 1.4); fold([49, -13], [54, -17], [58, -12], h, 1.4);
  }, 0, face);
  /** 驴背上横着驮她：长长的一块布，从肩一直盖到尾，两边垂下来，用带子系着 */
  const bear = (x, y, k, now, o) => { donkey(x, y, k, now, { ...o, load: 1 }); const f = o.face ?? 1, j = Math.sin(now * 8) * 0.5; put(x, y + j, k, () => { poly([[-34, -42], [22, -42], [19, -24], [-31, -24]], '#54786c'); limb([[-31, -24], [19, -24]], '#e8cf9a', 2); }, 0, f); put(x - 5 * k * f, y - 41 * k + j, k * 0.62, () => covered(0, 0, 1, -1), 0, f); put(x, y + j, k, () => { for (const u of [-20, 6]) limb([[u, -52], [u, -26]], '#cbb48a', 2); }, 0, f); };
  /** 一条大路横过前面 */
  const path = (c, y = 238) => poly([[-1600, y], [-300, y - 3], [300, y + 2], [900, y - 4], [1900, y], [1900, y + 22], [900, y + 20], [300, y + 25], [-300, y + 20], [-1600, y + 23]], c);
  const dishes = (x, y) => { oval(x, y, 17, 5, '#b8743f'); oval(x, y - 2, 14, 3.6, '#e8c07a'); for (const u of [-6, 1, 7]) oval(x + u, y - 4, 5, 3, '#c98a4a'); jar(x + 28, y + 3, 0.62, '#b8643a'); for (const u of [-28, 48]) { poly([[x + u - 5, y - 7], [x + u + 5, y - 7], [x + u + 3, y], [x + u - 3, y]], '#8f5a3a'); } };
  const mobMen = [[40, 262, 1], [86, 274, 1], [128, 266, 1], [282, 268, -1], [322, 276, -1], [366, 264, -1], [-8, 274, 1], [410, 274, -1]];
  /** 夜里那扇门的外面 */
  const mob = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { hills: null, sun: [350, 6, 10] }); row(S, v, '#262a50', '#2d315a', '#20244a');
    lens(v, 1, () => {
      flat(236, '#2f2c4a'); front(S, 200, 236, { n: 1, open: p.out * 0.85, slit: 0.9 * (1 - p.out), win: 0.7 });
      if (p.out > 0.5) person('host', 206, 240, { face: 1, k: 0.98, h1: [26, -60], h2: [22, -46], nod: 0.04 });
      mobMen.forEach(([x, y, f], i) => person('dark', x, y + 8, { face: f, k: 1.02, lean: 0.06 + 0.04 * Math.sin(now * 1.7 + i), nod: 0.02 }));
    });
    veil(S, 0.1);
  };
  const feast = ({ now, s, p, B }) => {
    const v = cam(p, now), low = p.low;
    room(S, v, now, { lamp: 0, day: 1, open: 1 }, () => {
      if (low > 0.02) { box(53, 87, 38, 40, `rgba(240,150,80,${0.75 * low})`, 1); oval(72, lerp(92, 116, low), 8, 8, `rgba(255,236,180,${low})`); glow(72, 112, 90, 0.5 * low, '255,190,110'); poly([[53, 127], [91, 127], [190, 276], [90, 276]], `rgba(255,190,110,${0.2 * low})`); box(340, 106, 52, 84, `rgba(240,160,96,${0.55 * low})`); }
      donkey(376, 226, 0.62, now, { face: -1, load: 1 }); box(392, 106, 8, 120, '#8f6642'); box(400, 90, 8, 136, '#8a6442'); box(408, 60, 90, 166, '#c9a678');
      const q = Math.sin(now * 2.2) * 3 * p.talk; sitting('dad', 92, 252, now, { h1: [lerp(17, 34, p.talk), lerp(-22, -46, p.talk) + q], nod: 0.03 });
      dishes(140, 262); const sat = B.at === '他站起来要走' ? 1 - ramp(s, 0.4, 1.2) + ramp(s, 3.8, 4.8) : 1;
      if (p.up > 0.5) person('levite', 236, 250, { face: 1, nod: -0.06, h1: [14, -44] }); else sitting('levite', 212, 252, now, { sit: sat, face: -1, nod: 0.1 + 0.05 * Math.sin(now * 1.2), h1: sat > 0.5 ? [22, -26] : undefined });
    });
    if (low > 0.02) veil(S, 0.12 * low, '120,50,30');
  };
  return {
    /** 以法莲山地：山坡上孤零零一座房子 */
    hill({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 60, 13], hills: ['#a08aa0', '#8a7a8c'] });
      lens(v, 0.62, () => ridge(196, 26, '#8f9074', 0.012, 2)); lens(v, 1, () => { ridge(232, 14, '#a8a06c', 0.01, 0.6); flat(240, '#b3a26c'); poly([[206, 232], [222, 232], [330, 420], [120, 420]], '#d4c08c'); house(196, 232, 1.05, 0); tree(120, 238, 0.8, '#6f8a5a', '#587348'); tree(286, 240, 0.65, '#6f8a5a', '#587348'); person('levite', 250, 246, { k: 0.52, nod: 0.05 }); for (const [x, y, k] of [[20, 252, 1], [360, 250, 1.1], [-120, 250, 1.2], [520, 248, 1]]) rock(x, y, k, '#a5957c', '#87775f'); });
    },
    pair({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: DAY }); lens(v, 1, () => { flat(234, '#c2a86c'); front(S, 170, 236, { open: 0.8, lit: 0 }); person('levite', 238, 244, { face: 1, h1: [14, -42] }); person('she', 166, 240, { face: -1, nod: -0.04, h1: [13, -44], h2: [10, -42] }); jar(110, 248, 1); });
    },
    /** 她一个人往南走 */
    walk({ now, p }) {
      const v = cam(p, now), x = lerp(60, 292, p.u); sky('day', v, now, { sun: [80, 30, 13], hills: DAY }); lens(v, 0.6, () => { ridge(204, 18, '#a3a878', 0.013, 3); city(S, 420, 204, 0.42, ['#d8bd92', '#c4a678', '#a5865c']); });
      lens(v, 1, () => { flat(228, '#c2a86c'); path('#dcc48e'); person('she', x, 252, { step: p.u < 0.985 ? now * 6 : null, lean: 0.07, h1: [15, -42] }); oval(x + 15, 214, 9, 7, '#a8543f'); limb([[x + 11, 208], [x + 15, 203], [x + 19, 208]], '#a8543f', 2.6); bush(30, 262, 1); bush(350, 264, 0.9); rock(180, 276, 0.8); });
    },
    trip({ now, p }) {
      const v = cam(p, now), m = -((now * 22) % 420); sky('noon', v, now, { sun: [310, 26, 14], hills: DAY }); lens(v, 0.62, () => ridge(206, 20, '#aaa878', 0.012, 1));
      lens(v, 1, () => { flat(228, '#c9ad70'); path('#e0ca96'); for (let n = -3; n < 6; n++) { bush(m + n * 420 + 60, 234, 0.9); rock(m + n * 420 + 250, 274, 0.8); } donkey(40, 252, 1, now, { go: 1, load: 1 }); donkey(122, 254, 1, now + 1, { go: 1, load: 1 }); person('servant', 166, 256, { step: now * 6, h1: [14, -44] }); limb([[150, 206], [178, 212]], '#6b4a30', 1.8); person('levite', 238, 254, { step: now * 6 + 1.6, h1: [18, -50], nod: 0.14 }); staff(256, 252, 84); });
    },
    /** 伯利恒，她开的门 */
    door({ now, p }) {
      const v = cam(p, now), o = p.open; sky('noon', v, now, { hills: null }); row(S, v, '#dcc297', '#cfb288', '#b0925f');
      lens(v, 1, () => { flat(234, '#d3b883'); front(S, 130, 236, { open: o, lit: 0 }); if (o > 0.3) person('she', 136, 238, { k: 0.97, h1: [lerp(8, 26, o), lerp(-40, -50, o)] }); person('levite', 222, 246, { face: -1, nod: 0.1, h1: [16, -44] }); donkey(300, 246, 1, now, { face: -1, load: 1 }); donkey(404, 250, 1, now + 1, { face: -1, load: 1 }); person('servant', 352, 250, { face: -1, k: 0.96 }); jar(66, 248, 1); });
    },
    feast, feastEnd: feast,
    donkeys({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 60, 13], hills: null }); row(S, v, '#c79a8a', '#b88a80', '#96706c');
      lens(v, 1, () => { flat(234, '#c9a47c'); front(S, 130, 236, { open: 0.85, lit: 0.2, n: 0.12 }); person('dad', 140, 240, { h1: [27, -56 + Math.sin(now * 2) * 2], h2: [22, -46] }); person('levite', 222, 248, { face: -1, h1: [14, -42] }); donkey(290, 248, 1, now, { load: 1 }); donkey(368, 252, 1, now + 1, { load: 1 }); person('servant', 330, 258, { face: 1, h1: [20, -46] }); });
    },
    /** 出了父亲的门 */
    leave({ now, p }) {
      const v = cam(p, now), d = p.u * 130, st = p.u > 0.01 && p.u < 0.985 ? now * 5.5 : null; sky('dusk', v, now, { sun: [330, 96, 15], hills: null }); row(S, v, '#a8705f', '#986258', '#7a4c4c');
      lens(v, 1, () => { flat(234, '#a87c60'); front(S, 80, 236, { open: 0.85, lit: 0.5, n: 0.35 }); person('dad', 92, 240, { h1: [22, -58], nod: 0.06 }); person('she', 140 + d * 0.6, 248, { step: st, nod: 0.12, h1: [13, -43] }); donkey(8 + d * 0.8, 250, 1, now + 1, { go: st ? 1 : 0, load: 1 }); donkey(196 + d * 0.8, 250, 1, now, { go: st ? 1 : 0, load: 1 }); person('levite', 250 + d, 252, { step: st && st + 1, h1: [18, -50] }); staff(268 + d, 250, 84); person('servant', 300 + d * 1.1, 246, { step: st && st + 2, k: 0.95 }); });
      veil(S, 0.1, '60,20,40');
    },
    jebus({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#5a4470', '#4a3862'] }); lens(v, 0.66, () => { poly([[-1500, 1100], [-1500, 214], [170, 208], [240, 172], [400, 166], [470, 206], [1900, 214], [1900, 1100]], '#54426a'); city(S, 322, 170, 0.62, ['#6d5478', '#5e4869', '#453455'], p.lit); });
      lens(v, 1, () => { flat(228, '#4b3d56'); path('#6e5a70'); donkey(-22, 250, 1, now + 1, { load: 1 }); person('she', 26, 252, { nod: 0.14 }); donkey(76, 252, 1, now, { load: 1 }); person('levite', 130, 254, { h1: [18, -50] }); staff(148, 252, 84); person('servant', 194, 256, { k: 0.97, h1: [30, -66] }); bush(300, 264, 1, '#4a4a58'); });
    },
    gibeah({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 150 + p.set * 60, 16], hills: ['#5a4470', '#4a3862'] }); lens(v, 0.75, () => { poly([[-1500, 1100], [-1500, 218], [180, 214], [300, 188], [470, 190], [600, 212], [1900, 216], [1900, 1100]], '#4d3f62'); city(S, 356, 194, 0.95, ['#64506f', '#574564', '#3f3150'], 0.55); });
      lens(v, 1, () => { flat(230, '#463a54'); poly([[-1600, 246], [100, 240], [330, 214], [348, 214], [240, 262], [-1600, 270]], '#6e5a70'); const m = Math.sin(now * 0.1) * 0; person('servant', 40 + m, 256, { k: 0.72, step: now * 5 }); donkey(-6, 256, 0.72, now + 1, { go: 1, load: 1 }); donkey(82, 256, 0.72, now, { go: 1, load: 1 }); person('she', 120, 256, { k: 0.72, step: now * 5 + 1, nod: 0.1 }); person('levite', 164, 254, { k: 0.72, step: now * 5 + 2, h1: [18, -50] }); staff(177, 253, 60); });
    },
    /** 广场：四面的门一扇一扇关上，灯光收进去 */
    square({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); row(S, v, '#3d3560', '#463c68', '#2f294e');
      lens(v, 1, () => { flat(222, '#3f3757'); [-190, -60, 70, 330, 460, 590].forEach((x, i) => { const q = cl(1 - (p.shut * 6 - i) * 1.4), u = [70, 330].includes(x); put(x, 224, 0.92, () => { box(-62, -128, 118, 128, i % 2 ? '#5d5078' : '#54486f'); box(-66, -134, 126, 9, '#3a3257', 1); box(-18, -74, 36, 74, '#2f294a'); box(-14, -70, 28, 70, mix('#211d3a', '#ffc878', q)); if (q > 0.05) { glow(0, -34, 60, 0.45 * q); poly([[-14, 0], [14, 0], [34, 40], [-30, 40]], `rgba(255,200,120,${0.22 * q})`); } if (q < 0.95) box(-14, -70, 28 * (1 - q), 70, '#4a3a52'); }); });
        poly([[-1600, 236], [1900, 236], [1900, 1100], [-1600, 1100]], '#4a4164'); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1000, 240 + RN[n + 30] * 40, 24, 2, 'rgba(24,20,48,.3)', 1);
        donkey(272, 246, 0.95, now, { load: 1 }); donkey(330, 250, 0.95, now + 1, { load: 1 }); person('servant', 236, 256, { sit: 1, seat: 12, k: 0.95 }); person('levite', 182, 258, { sit: 1, seat: 13, nod: p.shut * 0.12, breath: Math.sin(now * 1.3) * 0.5 }); person('she', 134, 256, { sit: 1, seat: 12, nod: 0.18, breath: Math.sin(now * 1.2) * 0.5 }); });
      veil(S, 0.05 + 0.14 * p.shut);
    },
    squareOld({ now, p }) {
      const v = cam(p, now), x = lerp(440, 276, p.come); sky('night', v, now, { hills: null, sun: [330, 4, 10] }); row(S, v, '#262a50', '#2d315a', '#20244a');
      lens(v, 1, () => { flat(222, '#322e4e'); [-190, -60, 70, 330, 460, 590].forEach((u, i) => put(u, 224, 0.92, () => { box(-62, -128, 118, 128, i % 2 ? '#474169' : '#403a60'); box(-66, -134, 126, 9, '#2c284a', 1); box(-18, -74, 36, 74, '#27233f'); box(-14, -70, 28, 70, '#352d48'); })); poly([[-1600, 236], [1900, 236], [1900, 1100], [-1600, 1100]], '#3a3558');
        donkey(-22, 250, 0.95, now + 1, { load: 1 }); donkey(38, 246, 0.95, now, { load: 1 }); person('she', 84, 256, { sit: 1, seat: 12, nod: 0.14 }); person('servant', 126, 252, { sit: 1, seat: 12, k: 0.94 }); person('levite', 182, 256, { nod: 0.02, h1: [22, -46 + Math.sin(now * 1.8) * 2] });
        person('host', x, 254, { face: -1, lean: 0.14, step: p.come < 0.985 ? now * 5 : null, h1: p.point > 0.02 ? [lerp(17, 30, p.point), lerp(-46, -60, p.point)] : [17, -46] }); limb([[x + 10, 252], [x + 26, 176]], '#8a5a34', 3); poly([[x + 24, 178], [x + 46, 172], [x + 44, 180], [x + 25, 186]], '#8f97a8'); });
    },
    lodge({ now, p }) {
      const v = cam(p, now), t = p.turn; room(S, v, now, { shake: p.shake }, () => {
        const f = t > 0.5 ? 1 : -1; sitting('host', 56, 254, now, { nod: t ? -0.04 : 0.05 }); sitting('girl', 6, 250, now, { nod: 0.12 }); sitting('she', 100, 246, now, { nod: 0.12 }); sitting('levite', 204, 254, now, { face: f, h1: t > 0.5 ? undefined : [24, -26] }); sitting('servant', 252, 248, now, { face: f, k: 0.96 }); dishes(134, 268); oil(158, 246, 1.3, now); glow(158, 236, 190, 0.34, '255,190,110');
      }); veil(S, 0.1 + 0.12 * t, '14,10,30');
    },
    mob,
    /** 灯底下的两个女人 */
    two({ now, p }) {
      const v = cam(p, now); room(S, v, now, {}, () => { sitting('girl', 84, 250, now, { nod: 0.3 }); sitting('she', 156, 252, now, { face: -1, nod: 0.3 }); oil(114, 262, 1.3, now); glow(118, 240, 150, 0.4, '255,190,110'); }); veil(S, 0.2, '14,10,30');
    },
    /** 门开着，她坐过的地方空了 */
    gap({ now, p }) {
      const v = cam(p, now); room(S, v, now, { open: 0.9 }, () => { oval(204, 254, 26, 6, '#54786c'); oval(204, 252, 23, 4.6, '#7fa294'); put(246, 262, 1, () => poly([[-6, -4], [6, -4], [4, 4], [-4, 4]], '#8f5a3a'), 1.5); oval(262, 264, 12, 2.4, 'rgba(60,24,30,.5)'); oil(150, 260, 1.3, now, 0.7 + 0.2 * Math.sin(now * 5)); glow(150, 240, 150, 0.3, '255,190,110'); }); veil(S, 0.28, '14,10,30');
    },
    /** 从外面看：门关着，门缝里有光 */
    shutOut({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: null }); row(S, v, '#262a50', '#2d315a', '#20244a'); lens(v, 1, () => { flat(236, '#2f2c4a'); front(S, 200, 236, { n: 1, slit: 0.9 + 0.1 * Math.sin(now * 5) }); }); veil(S, 0.12); },
    /** 一整夜：只看屋顶和走过去的月亮 */
    roofs({ now, s, p }) {
      const v = cam(p, now), t = p.t * 0.6 + 0.4 * ramp(s, 0, 9) * p.t; sky('night', v, now, { hills: NIGHT, sun: [lerp(40, 360, t), lerp(40, 62, t) - Math.sin(t * Math.PI) * 44, 11] });
      lens(v, 0.8, () => { for (let n = -14; n < 20; n++) { const h = 30 + RN[n + 20] * 44, x = n * 56; box(x, 226 - h, 53, h + 300, n % 2 ? '#23274d' : '#292d55'); box(x - 2, 222 - h, 57, 6, '#1b1f40'); } }); lens(v, 1, () => { for (let n = -9; n < 14; n++) { const h = 20 + RN[n + 80] * 26, x = n * 84 - 30; box(x, 262 - h, 80, h + 300, n % 2 ? '#1a1c3a' : '#1e2042'); box(x - 3, 257 - h, 86, 7, '#14162f'); } });
    },
    dawnDoor({ now, p }) {
      const v = cam(p, now), t = p.t; sky('night', v, now, { hills: null }); veil(S, 0.7 * t, '150,120,140'); row(S, v, mix('#262a50', '#6a6480', t), mix('#2d315a', '#746c86', t), '#4a4665');
      lens(v, 1, () => { flat(236, mix('#2f2c4a', '#6a637c', t)); front(S, 200, 236, { n: 1 - t * 0.55 }); poly([[-1600, 262], [1900, 262], [1900, 1100], [-1600, 1100]], 'rgba(30,26,54,.25)'); });
    },
    sill({ now, p }) {
      const v = cam(p, now), t = p.t; sky('dawn', v, now, { hills: null }); row(S, v, '#8a7a8c', '#96848f', '#6d6078');
      lens(v, 1, () => { flat(236, mix('#6a637c', '#a08c8c', t)); front(S, 200, 236, { n: lerp(0.5, 0.2, t) }); poly([[90, 244], [330, 244], [420, 300], [60, 300]], `rgba(255,214,160,${0.3 * t})`); });
      veil(S, 0.2 * (1 - t));
    },
    openIn({ now, p }) {
      const v = cam(p, now); room(S, v, now, { open: p.open * 0.98, day: 0.25 }, () => { box(341, 106, 58 * p.open * 0.86, 116, '#f3dcb4'); glow(364, 170, 150, 0.6 * p.open, '255,226,176'); poly([[341, 230], [390, 230], [330, 300], [180, 300]], `rgba(255,226,176,${0.3 * p.open})`); person('levite', 288, 246, { h1: [30, -58] }); oil(140, 262, 1.2, now, 0); }); veil(S, 0.12, '14,10,30');
    },
    /** 天亮的门槛。她倒在那里：只画一块盖着的布 */
    sillDay({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: null }); lens(v, 1, () => { flat(236, '#b09a8c'); front(S, 200, 236, { n: 0.08, open: 0.9, lit: 0 }); poly([[60, 244], [360, 244], [470, 330], [20, 330]], 'rgba(255,224,176,.32)'); covered(196, 250, 0.9); });
    },
    /** 他站在门里，她在门槛前 */
    stand({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: null, sun: [330, 40, 12] }); row(S, v, '#c79a8a', '#b88a80', '#96706c');
      lens(v, 1, () => { flat(236, '#b89a84'); front(S, 200, 236, { n: 0.1, open: 0.9, lit: 0 }); person('levite', 206, 235, { k: 0.98, nod: 0.22 + 0.16 * p.nod, h1: p.nod > 0.5 ? undefined : [18, -46] }); covered(204, 254, 0.95); donkey(20, 250, 1, now + 1, { load: 1 }); donkey(84, 252, 1, now, { load: 1 }); });
    },
    /** 他来的那条路，早晨空着 */
    ways({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [120, 60, 13], hills: GREY }); lens(v, 0.65, () => { ridge(206, 18, '#9a9486', 0.013, 3); city(S, 60, 206, 0.4, ['#c4ab90', '#b0967c', '#8f7862']); }); lens(v, 1, () => { flat(226, '#b0a07c'); poly([[70, 226], [80, 226], [150, 236], [330, 262], [420, 420], [60, 420], [200, 268], [110, 238]], '#d6c49c'); for (const [x, y] of [[110, 234], [150, 242], [186, 252], [206, 268], [196, 288]]) { oval(x, y, 4, 1.8, '#a89470'); oval(x + 14, y + 3, 4, 1.8, '#a89470'); } bush(310, 246, 0.9); rock(30, 256, 1); });
    },
    away({ now, p }) {
      const v = cam(p, now), x = lerp(250, 150, p.u); sky('day', v, now, { hills: GREY }); veil(S, 0.18, '90,90,120'); lens(v, 0.65, () => ridge(200, 30, '#8c8f82', 0.012, 2)); lens(v, 1, () => { flat(226, '#a39a7a'); path('#c4b78f', 230); donkey(x + 168, 247, 0.8, now + 1, { face: -1, go: 1, load: 1 }); person('servant', x + 122, 248, { k: 0.78, face: -1, step: now * 4, nod: 0.2 }); bear(x + 56, 248, 0.92, now, { face: -1, go: 1 }); person('levite', x, 250, { k: 0.8, face: -1, step: now * 4 + 1, nod: 0.24 }); for (const [u, y, k] of [[60, 270, 1.1], [330, 274, 1], [480, 262, 1.2], [-80, 268, 1.2]]) bush(u, y, k, '#7f8a6c'); });
    },
    /** 山坡上那座房子，灯灭了 */
    home({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: NIGHT }); lens(v, 0.62, () => ridge(196, 26, '#23264a', 0.012, 2)); lens(v, 1, () => { ridge(232, 14, '#2c2c4c', 0.01, 0.6); flat(240, '#292846'); poly([[206, 232], [222, 232], [330, 420], [120, 420]], '#3a385c'); house(196, 232, 1.05, 0, '#4d4a6c', '#3e3b5b'); if (p.lit > 0.01) { const c = `rgba(255,207,130,${p.lit})`; box(185.5, 200.5, 18.9, 31.5, c, 2); box(166.6, 188, 10.5, 11.5, c, 1); glow(196, 212, 60, 0.5 * p.lit); } tree(120, 238, 0.8, '#23304a', '#1c273f'); tree(286, 240, 0.65, '#23304a', '#1c273f'); donkey(262, 246, 0.6, now); });
    },
    /** 看见的人都停下来 */
    folk({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: GREY }); veil(S, 0.22, '80,80,110'); lens(v, 0.7, () => city(S, 330, 214, 0.7, ['#b3a184', '#a08e72', '#837259'])); lens(v, 1, () => { flat(228, '#ab9c78'); [['man', 60, 246, 0.3], ['woman2', 104, 252, 0.34], ['elder', 150, 244, 0.26], ['brother2', 236, 246, 0.3], ['woman', 280, 252, 0.34], ['man2', 326, 246, 0.28]].forEach(([w, x, y, n], i) => person(w, x, y, { face: x < 200 ? 1 : -1, nod: n + 0.02 * Math.sin(now + i), h1: i === 1 || i === 4 ? [9, -74] : undefined })); jar(196, 262, 0.9); });
    },
    /** 伯利恒父亲的门口，没有人 */
    last({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); row(S, v, '#8a5f6c', '#7c5464', '#5f3f55'); lens(v, 1, () => { flat(234, '#8f6f66'); front(S, 170, 236, { open: 0.85, lit: 0.6, n: 0.4 }); jar(238, 250, 1.1); poly([[-1600, 262], [1900, 258], [1900, 1100], [-1600, 1100]], '#80625e'); }); veil(S, 0.08, '40,20,50');
    },
    /** 各处的人都上路，往一个地方去 */
    meet({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 74, 13], hills: GREY });
      lens(v, 0.8, () => { ridge(204, 20, '#8f8a86', 0.012, 2); poly([[120, 204], [200, 168], [290, 204]], '#8f8a86'); }); lens(v, 1, () => { flat(218, '#a8986f'); for (const a of [[-420, 330], [-120, 360], [200, 400], [520, 360], [820, 330]]) poly([[196, 214], [206, 214], [a[0] + 34, a[1]], [a[0] - 34, a[1]]], '#d2bf90');
        const C = ['#8c3a34', '#4f6f8f', '#7f7a4a', '#6a4f7a', '#a8743f', '#5a7a68']; for (let r = 0; r < 5; r++) for (let n = 0; n < 11; n++) { const a = [[-420, 330], [-120, 360], [200, 400], [520, 360], [820, 330]][r], u = 1 - (((n / 11 + now * 0.012) % 1) + 1) % 1, k = 0.4 + u * 1.5; S.soldier(lerp(201, a[0], u) + (n % 2 ? 4 : -4) * k, lerp(216, a[1], u), k, C[(n + r) % 6], '#5a3a28'); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
