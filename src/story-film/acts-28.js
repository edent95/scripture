// 《使徒行传》第 28 章，「讲成故事」的写法：先被当成杀人犯，又被当成神，一个戴锁链的人终于走进罗马；全书停在一扇开着的门。
// 人物长相在 bible-stage.js，城与楼上的屋子在 acts-stage.js。p 里的 cx、cy、z 是镜头；m 是正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, barracks, prisoner } from './acts-stage.js';

const START = {
  fire: { cx: 214, cy: 146, z: 0.8, m: 0, up: 0.2 },
  bite: { cx: 200, cy: 150, z: 1.1 },
  fireLate: { cx: 214, cy: 160, z: 1.2, m: 2, up: 1 },
  villa: { cx: 200, cy: 130, z: 0.8, m: 0 },
  sick: { cx: 200, cy: 150, z: 1, m: 0 },
  leave: { cx: 200, cy: 130, z: 0.85 },
  twins: { cx: 200, cy: 140, z: 0.95 },
  coast: { cx: 200, cy: 130, z: 0.8, x: 40 },
  road: { cx: 200, cy: 140, z: 0.9, m: 0, go: 0, near: 0 },
  enter: { cx: 200, cy: 120, z: 0.8, x: 60 },
  hall: { cx: 200, cy: 140, z: 0.95 },
  room: { cx: 214, cy: 140, z: 0.86, m: 0, sun: 0.4, night: 0, open: 1 },
  day: { cx: 214, cy: 140, z: 0.9, m: 4, sun: 0, night: 0, open: 1 },
  last: { cx: 300, cy: 150, z: 1.2, m: 7, sun: 0.1, night: 0, open: 0 },
  years: { cx: 214, cy: 130, z: 0.8, m: 0 },
  rome: { cx: 200, cy: 130, z: 0.8 },
  upper: { cx: 200, cy: 140, z: 1.1 },
  street: { cx: 170, cy: 130, z: 0.72, m: 1, x: -40 },
};
export const BEATS = chain(START, [
  ['走过来的是岛上的人', 'fire', 7, { cx: 250, cy: 152, z: 1.05 }],
  ['岛上的人生起一堆火', 'fire', 7, { m: 1, up: 1, cx: 214, cy: 160, z: 1.3 }],
  ['保罗没有坐下', 'fire', 7, { m: 7, cx: 262, cy: 166, z: 1.5 }],
  ['一条毒蛇给热气逼了出来', 'bite', 7, { cx: 204, cy: 152, z: 1.3 }],
  ['蛇吊在他手上', 'fireLate', 6, { cx: 246, cy: 160, z: 1.45 }],
  ['这个人一定是个杀人犯', 'fireLate', 7, { cx: 104, cy: 160, z: 1.7 }],
  ['保罗一甩手，蛇掉进火里', 'fireLate', 5, { m: 3, cx: 236, cy: 168, z: 1.75 }],
  ['大家看着他，等他的手肿起来', 'fireLate', 7, { m: 4, cx: 214, cy: 146, z: 0.88 }],
  ['火边添了一次柴，又添了一次', 'fireLate', 7, { m: 5, cx: 240, cy: 176, z: 1.6 }],
  ['那些人改口了', 'fireLate', 6, { m: 6, cx: 150, cy: 158, z: 1.15 }],
  ['他是一个要押去罗马的囚犯', 'fireLate', 6, { m: 6, cx: 292, cy: 184, z: 2.5 }],
  ['岛上的首领叫部百流', 'villa', 7, { cx: 214, cy: 146, z: 1.05 }],
  ['里面有一间屋子，灯一直亮着', 'sick', 7, { cx: 190, cy: 160, z: 1.2 }],
  ['保罗进去，在床边祷告', 'sick', 7, { m: 1, cx: 186, cy: 176, z: 1.8 }],
  ['老人的烧退了', 'sick', 6, { m: 2, cx: 200, cy: 158, z: 1.3 }],
  ['有的拄着棍子，有的让人背着', 'villa', 8, { m: 1, cx: 160, cy: 156, z: 1.1 }],
  ['我们在岛上住了三个月', 'leave', 8, { cx: 220, cy: 146, z: 1.05 }],
  ['新换的船，船头有一对兄弟', 'twins', 7, { cx: 214, cy: 126, z: 1.35 }],
  ['这一次，海很平', 'coast', 8, { x: 214, cx: 214, cy: 128, z: 0.9 }],
  ['我们在部丢利上了岸', 'road', 7, { cx: 170, cy: 148, z: 1.05 }],
  ['保罗早就想到罗马去', 'road', 8, { cx: 200, cy: 168, z: 2.1 }],
  ['路那一头来了一群人', 'road', 8, { m: 1, near: 0.5, cx: 262, cy: 140, z: 0.85 }],
  ['保罗看见他们，站住了', 'road', 5, { m: 2, near: 0.5, cx: 214, cy: 158, z: 1.7 }],
  ['感谢上帝，壮了胆', 'road', 7, { m: 3, near: 1, cx: 262, cy: 156, z: 1.45 }],
  ['我们进了罗马。', 'enter', 7, { x: 176, cx: 200, cy: 138, z: 0.95 }],
  ['保罗没有进大牢', 'room', 7, { cx: 176, cy: 158, z: 1.25 }],
  ['他把城里犹太人的首领请到屋里来', 'room', 7, { m: 1, cx: 270, cy: 156, z: 1.15 }],
  ['我虽然没有做过什么反对本族百姓', 'room', 8, { m: 2, cx: 214, cy: 162, z: 1.5 }],
  ['罗马人审过他', 'hall', 8, { cx: 214, cy: 150, z: 1.15 }],
  ['他抬起手，锁链响了一声', 'room', 7, { m: 3, cx: 160, cy: 164, z: 2.3 }],
  ['不过我们想听听你的看法', 'room', 7, { m: 2, cx: 250, cy: 156, z: 1.25 }],
  ['到了那天，来的人更多', 'day', 7, { cx: 240, cy: 148, z: 0.95 }],
  ['保罗从早上讲起', 'day', 9, { sun: 0.2, cx: 200, cy: 166, z: 1.6 }],
  ['太阳照进来，从这面墙慢慢移到那面墙', 'day', 9, { sun: 1, cx: 130, cy: 156, z: 1.35 }],
  ['有人被说服了。有人不信', 'day', 7, { m: 5, cx: 280, cy: 170, z: 1.6 }],
  ['他们自己争了起来', 'day', 7, { m: 6, cx: 276, cy: 150, z: 1.1 }],
  ['你们听了又听，却总不明白', 'day', 8, { m: 6, cx: 176, cy: 160, z: 1.8 }],
  ['那段话还没有完', 'day', 7, { m: 9, cx: 320, cy: 158, z: 1.7 }],
  ['上帝的这救恩已经送到外族人那里去了', 'enter', 8, { x: 1000, cx: 210, cy: 158, z: 1.3 }],
  ['人散了，天也黑了', 'day', 7, { m: 10, night: 1, cx: 170, cy: 156, z: 1.2 }],
  ['早上，保罗把门打开', 'last', 7, { open: 1, cx: 306, cy: 156, z: 1.5 }],
  ['他在这间租来的房子里住了整整两年', 'years', 9, { cx: 230, cy: 136, z: 0.95 }],
  ['谁来，他都接待', 'last', 8, { m: 8, open: 1, sun: 0.35, cx: 236, cy: 156, z: 1.1 }],
  ['锁链还在手上。他放胆讲', 'last', 8, { m: 8, open: 1, sun: 0.5, cx: 176, cy: 164, z: 2 }],
  ['后来皇帝见他了吗', 'rome', 8, { cx: 216, cy: 126, z: 1 }],
  ['这部书开头，是耶路撒冷的一间屋子', 'upper', 7, { cx: 200, cy: 150, z: 0.92 }],
  ['写到最后，是罗马的一间屋子', 'street', 8, { x: 96, cx: 170, cy: 146, z: 0.95 }],
  ['门开着。', 'street', 9, { x: 176, cx: 262, cy: 164, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...ACTS_FOLK, mate: ACTS_FOLK.aristarchus,
    isle1: { skin: '#a56b45', hair: '#2a1c1a', top: '#c9753f', edge: '#f0d9a0', cloth: '#c9753f', shade: '#9f5a2d', sash: '#3f6f6a', beard: '#2a1c1a' },
    isle2: { skin: '#ad7449', hair: '#2a1a18', top: '#5f8f8a', edge: '#f0d9a0', cloth: '#5f8f8a', shade: '#46706c', sash: '#e0b060', wrap: '#e8c890', band: '#5f8f8a', gown: 1 },
    isle3: { skin: '#94603d', hair: '#8a8078', top: '#a89a5a', edge: '#f0d9a0', cloth: '#a89a5a', shade: '#837843', sash: '#8c3f3a', beard: '#8a8078', gown: 1 },
    publius: { skin: '#b57c55', hair: '#5a4636', top: '#efe6d2', edge: '#4f8a7a', cloth: '#efe6d2', shade: '#cbbf9f', sash: '#4f8a7a', gown: 1, beard: '#5a4636' },
    father: { skin: '#b98a68', hair: '#efe9dd', top: '#d9d2c2', edge: '#cbbf9f', cloth: '#d9d2c2', shade: '#b5ad9b', sash: '#b5ad9b', gown: 1, beard: 1 },
  });
  const A = actsStage(S, K), { roman } = barracks(S, A, K), chained = prisoner(S, A);
  const person = (who, x, y, o) => (who === 'julius' ? roman('julius', x, y, o) : ['soldier', 'roman', 'guard'].includes(who) ? roman('legion', x, y, o) : S.person(who, x, y, o));
  const { poly, limb, box, oval, glow, fade, put, wash, lens, oil, cam, flat, sky, house, palm, bush, jar, rain, blaze, sea } = S;
  const wrap = (x) => ((x % 1) + 1) % 1;
  const curve = (a, c, b, col, w) => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
  const links = (a, b, sag, n, w = 1.6) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; g.beginPath(); g.ellipse(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * sag, w * 1.5, w, i % 2 ? 0.9 : -0.5, 0, TAU); g.strokeStyle = '#8a8f99'; g.lineWidth = w * 0.62; g.stroke(); } };
  /** 手在哪（照 person 的算法） */
  const handAt = (x, y, o, to, q) => { const k = o.k ?? 1, sit = o.sit ?? 0, seat = o.seat ?? 14, lean = o.lean ?? 0, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit)], a = [hip[0] + Math.sin(lean) * 35 + q, hip[1] - Math.cos(lean) * 35 + 5], dx = to[0] - a[0], dy = to[1] - a[1], u = Math.min(1, 39.8 / (Math.hypot(dx, dy) || 1)); return [x + (o.face ?? 1) * k * (a[0] + dx * u), y + k * (a[1] + dy * u)]; };
  /** 保罗；cuff 1 两手之间有锁链 */
  const paul = (x, y, o = {}, cuff = 1) => (cuff ? chained(x, y, { k: 1, ...o }) : person('paulold', x, y, o));
  /** 毒蛇：从 (x, y) 垂下来，长 l */
  const snake = (x, y, l, now, w = 3.4) => { const q = []; for (let n = 0; n <= 12; n++) { const u = n / 12; q.push([x + Math.sin(u * 7 + now * 5) * l * 0.13 * u, y + u * l]); } for (let n = 0; n < 12; n++) limb([q[n], q[n + 1]], n % 2 ? '#6a6a3a' : '#a89a4a', w * (1 - n * 0.055)); oval(x, y, w * 0.95, w * 1.15, '#7d7a3e'); };
  const sticks = (x, y, k = 1, r = 0) => put(x, y, k, () => { for (let n = 0; n < 7; n++) limb([[-22 + (n % 3) * 3, -9 + n * 2.6], [22 - (n % 2) * 5, -10 + n * 2.8]], n % 2 ? '#7a5638' : '#94704a', 3.4); limb([[-3, -12], [0, 11]], '#d8c79a', 2.4); }, r);
  const mite = (x, y, k, c, d = '#8f5a3a') => { box(x - 2.4 * k, y - 11 * k, 4.8 * k, 11 * k, c, 2 * k); oval(x, y - 13.4 * k, 2.4 * k, 2.6 * k, d); };
  const COL = ['#8a8272', '#a83f3a', '#7a8f9a', '#6f8f7a', '#c98a5a', '#7a7a70'];

  /** 海滩上的火堆 */
  const beach = ({ s, now, p, B }) => {
    const m = B.p.m, v = cam(p, now); wash(['#1a2233', '#364357', '#6a6f78']); lens(v, 0.2, () => { for (let n = 0; n < 12; n++) oval(-380 + n * 118 + Math.sin(now * 0.3 + n) * 14, -24 + (n % 3) * 22, 104, 19, n % 2 ? '#222b3a' : '#2a3444'); });
    lens(v, 0.55, () => { sea(0, now, { storm: 0.2, base: 158, c: '#33495c' }); sea(1, now, { storm: 0.16, base: 160, c: '#2a3d50' }); poly([[240, 200], [300, 158], [420, 128], [560, 110], [1900, 70], [1900, 300], [240, 300]], '#4a4a50'); for (const [x, y, k] of [[400, 146, 0.5], [440, 138, 0.55], [484, 132, 0.5]]) house(x, y, k, 0.9, '#8a7a68', '#6d6054'); });
    lens(v, 1, () => {
      flat(206, '#8f7f62'); flat(228, '#a08d6b'); for (let n = 0; n < 24; n++) mite(-130 + RN[n + 5] * 230 + (n % 2 ? 410 : 0), 208 + RN[n + 55] * 8, 2.2, COL[n % 6], n % 2 ? '#a26a44' : '#8f5a3a');
      const fx = 214, big = m === 0 ? 24 * p.up + 4 : 50 + (m === 5 ? 14 * Math.max(0, Math.sin(Math.PI * cl((s - 1) / 2.6))) + 14 * Math.max(0, Math.sin(Math.PI * cl((s - 3.8) / 2.6))) : 0);
      glow(fx, 226, 220, 0.5 * p.up, '255,170,90'); for (const [a, b] of [[-26, -5], [26, -5], [-16, -14], [15, -15]]) limb([[fx + a, 240], [fx + b * 0.4, 224]], '#4a3428', 7);
      blaze(fx, 238, 40, big, now, Math.min(1, p.up * 1.5));
      const wet = (w, x, f, o = {}) => person(w, x, 244, { face: f, sit: 1, seat: 10, lean: 0.34 + Math.sin(now * 9 + x) * 0.012, nod: 0.24, h1: [30, -30], h2: [25, -26], ...o });
      if (m === 0) { person('isle1', 330, 240, { face: -1, h1: [26, -92 + Math.sin(now * 4) * 6] }); person('isle2', 372, 240, { face: -1, h1: [24, -50], h2: [18, -48] }); person('isle3', 252, 244, { face: -1, sit: 0.7, seat: 24, lean: 0.6, nod: 0.2, h1: [34, -14], h2: [28, -12] }); person('luke', 120, 242, { nod: 0.12, lean: 0.08 }); person('julius', 76, 242, { nod: 0.05 }); person('mate', 34, 242, { lean: 0.14, nod: 0.3 }); }
      else if (m === 1 || m === 7) {
        person('isle1', 60, 238, { h1: [28, -60] }); person('isle3', 104, 238, { h1: [24, -46] }); person('isle2', 392, 238, { face: -1, h1: [22, -52], h2: [17, -50] }); if (m === 1) oval(371, 187, 11, 5, '#c98a4a'); wet('mate', 150, 1); wet('sailor2', 346, -1);
        if (m === 1) { wet('luke', 292, -1); paul(18, 244, { nod: 0.2 }); } else { const u = ramp(s, 0.3, 3.4), d = ramp(s, 4.4, 5.8), go = u < 1; const lean = lerp(0.06, 0.5, d), px = lerp(440, 268, u); paul(px, 244, { face: -1, step: go ? now * 6 : null, lean, nod: 0.1, h1: [lerp(28, 42, d), lerp(-54, -34, d)], h2: [lerp(20, 34, d), lerp(-48, -30, d)] }, 0); sticks(px - lerp(24, 40, d), 244 - lerp(56, 30, d), 1, d * 0.1); }
      } else {
        const back = m === 2 ? 0.16 : 0, feed = Math.max(0, Math.sin(Math.PI * cl((s - 0.4) / 1.6)), Math.sin(Math.PI * cl((s - 3.2) / 1.6))); person('isle1', m === 2 ? 76 : 80, 238, { lean: -back, h1: m === 6 ? [24, -86 + Math.sin(now * 2) * 3] : m === 2 ? [34, -70 + Math.sin(now * 3) * 2] : [12, -48], h2: m === 6 ? [14, -90] : null, nod: m === 6 ? -0.1 : 0.04 }); person('isle2', 120, 240, { lean: -back, face: m === 2 && s > 2.5 ? -1 : 1, h1: m === 2 ? [15, -84] : m === 6 ? [22, -70] : [14, -50], h2: m === 6 ? [18, -70] : null, sit: m === 6 ? 0.7 : 0, seat: 22 });
        person('isle3', 36, 240, { lean: -back * 0.5, h1: m === 6 ? [24, -62] : null, nod: 0.02 }); wet('mate', 166, 1, m === 2 ? { lean: -0.2, nod: -0.1, h1: [22, -40] } : m === 4 ? { nod: -0.12, lean: 0.1 } : m === 5 ? { lean: 0.3 + 0.3 * feed, h1: [34, -26 + 8 * feed], h2: [29, -22 + 8 * feed] } : {}); if (m === 5 && feed > 0.02) limb([[182 + 14 * feed, 226], [212 + 12 * feed, 216]], '#7a5638', 5); person('luke', 340, 242, { face: -1, lean: m === 2 ? 0.2 : 0.04, h1: m === 2 ? [36, -66] : [14, -48] }); person('julius', 392, 240, { face: -1, nod: 0.05 });
        if (m === 2) { const o = { face: -1, h1: [34, -76 + Math.sin(now * 4) * 2], h2: [6, -44], lean: -0.05 }; paul(286, 244, o); const h = handAt(286, 244, o, o.h1, 5); snake(h[0], h[1] + 2, 44, now, 4.6); }
        if (m === 3) { const u = ramp(s, 0.7, 1.3), f = cl((s - 1.2) / 0.8), o = { face: -1, lean: 0.08 + u * 0.12, h1: [lerp(26, 40, u), lerp(-92, -46, u)], h2: [6, -44] }; paul(286, 244, o); const h = handAt(286, 244, o, o.h1, 5); if (f < 0.98) put(lerp(h[0], fx, f), lerp(h[1], 222, f * f), 1, () => snake(0, 2, 40, now * 2, 4.4), f * 2.4 + (1 - u) * 0.5); if (s > 1.9) for (let n = 0; n < 14; n++) { const t = cl((s - 1.95) / 1.5); oval(fx + (RN[n] - 0.5) * 90 * t, 214 - (20 + RN[n + 20] * 70) * t, 1.8, 1.8, `rgba(255,214,130,${1 - t})`); } }
        if (m >= 4) { const o = { face: -1, sit: 1, seat: 12, lean: 0.12, nod: 0.1, h1: [34, -40 + Math.sin(now * 1.3) * 2], h2: [28, -36] }; box(284, 233, 34, 11, '#5a4636', 5); paul(292, 244, o); }
      }
      for (let n = 0; n < 8; n++) { const u = wrap(now * 0.25 + n / 8); oval(fx + Math.sin(u * 6 + n) * 9, 200 - u * 110, 1.5, 1.5, `rgba(255,206,120,${0.8 * (1 - u) * p.up})`); }
    }); if (m < 5) rain(now, m < 3 ? 0.3 : 0.18);
  };

  /** 罗马租来的那间屋子：保罗坐在左边，门在右边 x = 372；锁链另一头在兵的手上 */
  const room = ({ s, now, p, B }) => {
    const m = B.p.m, v = cam(p, now), n1 = p.night, wall = '#d9b98c'; wash(['#c9a578', '#d9b98c'], -140, 240);
    lens(v, 1, () => {
      box(-1600, -300, 3600, 540, wall); box(-1600, 186, 3600, 54, '#a8503f'); limb([[-1600, 184], [2000, 184]], '#f0dcb4', 3); box(-1600, 238, 3600, 700, '#a07a58'); for (let n = -20; n < 30; n++) limb([[n * 60, 240], [n * 60 + (n * 60 - 200) * 0.5, 400]], '#8a6646', 1.6); limb([[-1600, 262], [2000, 262]], '#8a6646', 1.6); limb([[-1600, 300], [2000, 300]], '#8a6646', 1.6); for (let n = 0; n < 24; n++) limb([[-900 + n * 110, -16], [-860 + n * 110, -16]], '#6b4a32', 12); box(-1600, -300, 3600, 276, '#7a563c');
      // 窗
      const day = lerp(1, 0, n1); box(64, 74, 64, 62, '#7a563c', 2); box(70, 80, 52, 50, n1 > 0.5 ? '#1a2350' : p.sun > 0.8 ? '#f0b07a' : '#bfe0e6', 1); if (n1 > 0.5) for (let n = 0; n < 6; n++) oval(76 + RN[n] * 40, 84 + RN[n + 9] * 38, 1.1, 1.1, '#fff'); for (const x of [83, 96, 109]) limb([[x, 80], [x, 130]], '#7a563c', 2.4);
      const sx = lerp(300, -10, p.sun); fade(0.5 * day, () => { poly([[sx, 78], [sx + 56, 78], [sx + 40, 172], [sx - 16, 172]], p.sun > 0.7 ? '#ffcf8a' : '#fff0c0'); poly([[sx - 26, 242], [sx + 34, 242], [sx + 10, 290], [sx - 60, 290]], p.sun > 0.7 ? '#ffcf8a' : '#fff0c0'); });
      // 架子、书卷、床
      limb([[172, 118], [262, 118]], '#6b4a32', 5); for (const [x, y] of [[178, 107], [210, 107], [194, 98]]) { limb([[x - 4, y + 4], [x + 32, y + 4]], '#8a5a34', 2.4); box(x, y, 28, 8, '#eedfb8', 3); limb([[x + 14, y], [x + 14, y + 8]], '#a8503f', 2); } jar(252, 116, 0.6); box(-74, 214, 92, 9, '#6b4a32', 2); box(-72, 204, 88, 11, '#e6d6b4', 4); box(-72, 200, 22, 9, '#f3e9d2', 4); for (const x of [-68, 12]) limb([[x, 222], [x, 240]], '#6b4a32', 5);
      // 门口：外面是街
      box(338, 104, 72, 138, '#6b4a32'); box(345, 111, 58, 131, n1 > 0.5 ? '#171d40' : '#bfdce0'); if (n1 < 0.5) { box(345, 186, 58, 56, '#e0cfa8'); box(384, 126, 19, 64, '#e6cfa6'); poly([[380, 128], [403, 114], [403, 128]], '#c06a48'); box(390, 150, 7, 12, '#6b4a3a'); } const o = p.open, dw = 58 * (1 - o * 0.78); if (o < 0.02) box(345, 111, 58, 131, '#8a5a38'); else poly([[403, 111], [403 - dw, 111 - o * 6], [403 - dw, 242 + o * 9], [403, 242]], '#8a5a38'); if (o < 0.98) limb([[403 - dw + 6, 176], [403 - dw + 6, 184]], '#e0b060', 3); if (o > 0.1 && n1 < 0.5) { fade(o * 0.4, () => poly([[345, 242], [403 - dw, 242], [360, 300], [250, 300]], '#fff0c0')); glow(370, 180, 120, 0.3 * o, '255,244,210'); }
      if (n1 > 0.02) { fade(n1 * 0.55, () => box(-1600, -300, 3600, 1200, '#12122e')); }
      const stool = (x) => { box(x - 17, 224, 32, 6, '#7a5236', 2); limb([[x - 13, 229], [x - 15, 241]], '#6b4a32', 4); limb([[x + 11, 229], [x + 13, 241]], '#6b4a32', 4); };
      const sit = (w, x, f, o = {}) => { stool(x - f * 3); person(w, x, 243, { face: f, sit: 1, seat: 19, nod: -0.02, ...o }); };
      const low = (w, x, f, o = {}) => person(w, x, 246, { face: f, sit: 1, seat: 9, nod: -0.16, ...o });
      // 看守的兵
      const gx = 84, tired = m === 4 && p.sun > 0.6; const go = { face: 1, sit: 1, seat: 19, nod: tired ? -0.02 : m === 4 ? 0.1 : 0.06, lean: tired ? 0.2 : 0, h1: [22, -36], h2: [12, -30] };
      const guard = () => { stool(gx - 3); person('guard', gx, 243, go); limb([[52, 242], [52, 128]], '#d8b777', 2.6); poly([[52, 114], [47, 130], [57, 130]], '#dfe6ea'); return handAt(gx, 243, go, go.h1, 5); };
      const tie = (a, b, sag) => { links(a, b, sag, 22, 1.7); oval(b[0], b[1], 4.6, 3.6, '#8f949c'); oval(a[0], a[1], 4.2, 3.2, '#8f949c'); };
      const seated = (o) => { const q = { face: 1, sit: 1, seat: 19, ...o }; stool(161); person('paulold', 164, 243, q); return handAt(164, 243, q, q.h2 ?? [12, -27], -4); };
      const w = Math.sin(now * 1.7) * 3;
      if (m === 0) { const a = guard(); tie(a, seated({ nod: -0.05, h1: [22, -34], h2: [10, -30] }), 14); jar(222, 241, 1); }
      if (m === 1) { const a = guard(), q = { h1: [32, -60 + w], h2: [2, -44] }; person('paulold', 176, 243, q); tie(a, handAt(176, 243, q, q.h2, -4), 20); const u = ramp(s, 0.3, 3.4), st = u < 1 ? now * 5.5 : null; person('elder', lerp(372, 262, u), 243, { face: -1, step: st }); person('councillor2', lerp(384, 306, u), 243, { face: -1, step: st }); person('man2', lerp(396, 350, u), 243, { face: -1, step: st }); }
      if (m === 2 || m === 3) { const a = guard(), up = m === 3 ? ramp(s, 0.5, 1.8) : 0, him = B.at.startsWith('不过我们'); const h = seated({ nod: 0, h1: m === 3 ? [24, lerp(-34, -80, up) + w * 0.4] : him ? [18, -32] : [28, -52 + w], h2: m === 3 ? [18, lerp(-30, -72, up) + w * 0.4] : [12, -32] }); tie(a, h, 16); sit('elder', 262, -1, { h1: him ? [28, -54 + w] : null }); sit('councillor2', 306, m === 3 ? 1 : -1, { h1: m === 3 ? [20, -46] : null }); sit('man2', 350, -1, { nod: 0.04 }); }
      if (m === 4 || m === 5) {
        for (const [x, c] of [[352, '#8a8272'], [366, '#6f8f7a'], [380, '#a86a7a']]) mite(x, 240, 5.6, c); const a = guard(), h = seated({ nod: 0, h1: [30, -56 + w], h2: [14, -36] }); tie(a, h, 16);
        const L = [['elder', 236, 0], ['councillor2', 270, 1], ['woman2', 302, 2], ['man2', 334, 3]]; L.forEach(([a1, x, n]) => { const no = m === 5 && n % 2, yes = m === 5 && !(n % 2); sit(a1, x, -1, { nod: yes ? 0.16 + 0.14 * Math.sin(now * 4 + n) : no ? 0.06 : -0.02, lean: yes ? 0.14 : no ? -0.14 : 0, h1: no ? [20, -44] : null, h2: no ? [22, -40] : null }); }); if (m === 4) { low('friend1', 214, -1, {}); low('child', 254, -1, {}); low('citizen2', 290, -1); low('man', 324, -1); }
      }
      if (m === 6) { const a = guard(), q = { h1: [30, -64 + w], h2: [4, -46] }; person('paulold', 164, 243, q); tie(a, handAt(164, 243, q, q.h2, -4), 18); person('councillor2', 262, 243, { face: 1, h1: [30, -70 + w] }); person('elder', 306, 243, { face: -1, h1: [28, -66 - w], lean: 0.08 }); person('man2', 350, 243, { face: 1, nod: 0.2, step: now * 2 }); person('friend1', 226, 243, { face: 1 }); }
      if (m === 9) { const a = guard(); tie(a, seated({ nod: 0.02, h1: [22, -40], h2: [12, -32] }), 16); const u = ramp(s, 1.6, 2.6); person('man2', 372, 238, { face: 1, step: now * 1.2, k: 0.95 }); person('elder', 326, 243, { face: u > 0.5 ? -1 : 1, nod: 0.02 }); }
      if (m === 10) { const a = guard(); tie(a, seated({ nod: 0.2, h1: [24, -26], h2: [12, -28] }), 16); box(212, 214, 40, 6, '#7a5236', 2); for (const x of [217, 247]) limb([[x, 219], [x, 242]], '#6b4a32', 4); glow(230, 200, 190, 0.6, '255,190,110'); oil(230, 212, 1.1, now); for (const x of [292, 324]) stool(x); }
      if (m === 7) { const u = p.open, q = { face: 1, h1: [36, -56], h2: [-22, -48], lean: 0.05 }; const gg = { face: 1, nod: 0, h1: [24, -46] }; person('guard', 214, 243, gg); person('paulold', 304, 244, q); tie(handAt(214, 243, gg, gg.h1, 5), handAt(304, 244, q, q.h2, -4), 14); if (u > 0.6) { person('child', 384, 240, { k: 0.62, face: -1, h1: [22, -90] }); } }
      if (m === 8) { for (const [x, c] of [[356, '#c98a5a']]) mite(x, 240, 5.6, c); const a = guard(), h = seated({ nod: 0, h1: [30, -58 + w], h2: [14, -36] }); tie(a, h, 16); sit('citizen', 238, -1); sit('servant', 274, -1, { lean: 0.14 }); sit('citywoman', 310, -1); person('africanj', 346, 243, { face: -1, h1: [14, -50] }); person('child', 212, 247, { face: -1, sit: 1, seat: 8, k: 0.72, nod: -0.2 }); }
    });
  };

  /** 罗马的一条街，右边是那间屋子。night 0 白天 1 夜里 */
  const lane = (v, now, night, lit) => {
    sky(night > 0.5 ? 'night' : night > 0.2 ? 'dusk' : 'day', v, now, { sun: night > 0.5 ? [90, 20, 11] : night > 0.2 ? null : [80, 40, 14], hills: null }); const T = night > 0.5 ? 'night' : night > 0.2 ? 'dusk' : 'day', t = (c) => A.tone(c, T);
    lens(v, 0.45, () => { for (let n = -9; n < 16; n++) { const x = n * 74, h = 60 + RN[n + 30] * 60; box(x, 200 - h, 66, h + 60, t(n % 2 ? '#cdb490' : '#dcc6a0')); poly([[x - 5, 201 - h], [x + 33, 184 - h], [x + 71, 201 - h]], t('#c06a48')); for (let q = 0; q < 6; q++) box(x + 9 + (q % 3) * 19, 212 - h + Math.floor(q / 3) * 24, 9, 13, night > 0.2 && RN[(q + n * 5 + 90) % 500] > 0.45 ? '#ffcf82' : t('#7a5a48'), 1); } });
    lens(v, 1, () => {
      box(-1600, 232, 3600, 900, t('#b8a88c')); for (let r = 0; r < 5; r++) for (let n = -14; n < 26; n++) box(n * 46 + (r % 2) * 22, 238 + r * 13, 42, 10, t((n + r) % 3 ? '#c9b99c' : '#bdab8c'), 3);
      box(-1500, 96, 1420, 138, t('#c9a57c')); for (const x of [-190, -320, -450]) box(x, 160, 40, 74, t('#5a4238'), 2); poly([[-1500, 98], [-1500, 78], [-90, 78], [-68, 98]], t('#c06a48'));
      box(190, 60, 260, 174, t('#dcc09a')); box(190, 196, 260, 38, t('#a8503f')); poly([[176, 62], [200, 36], [440, 36], [464, 62]], t('#c06a48')); for (let n = 0; n < 12; n++) limb([[196 + n * 22, 60], [206 + n * 20, 38]], t('#9f5236'), 2); box(452, 84, 1500, 150, t('#cbb088')); poly([[446, 86], [470, 66], [1960, 66], [1960, 86]], t('#b8643f')); for (let n = 0; n < 6; n++) box(500 + n * 130, 160, 40, 74, t('#5a4238'), 2);
      const warm = lit > 0.3 ? '#ffd592' : t('#5a4238'); box(214, 98, 34, 32, t('#7a563c'), 2); box(218, 102, 26, 24, warm); box(388, 98, 34, 32, t('#7a563c'), 2); box(392, 102, 26, 24, warm); limb([[231, 102], [231, 126]], t('#7a563c'), 2.4); limb([[405, 102], [405, 126]], t('#7a563c'), 2.4);
      box(286, 124, 64, 112, t('#7a563c'), 2); box(292, 130, 52, 106, lit > 0.3 ? '#ffd592' : t('#4a352c')); poly([[292, 130], [276, 124], [276, 243], [292, 236]], t('#8a5a38')); box(280, 234, 76, 7, t('#e6d6b8'), 1); limb([[270, 116], [366, 116]], t('#8a5a38'), 5);
      jar(372, 238, 1.1, t('#b8683c')); bush(372, 208, 0.6, t('#6f8a5a')); if (lit > 0.3) { glow(318, 186, 150, 0.6 * lit, '255,200,120'); fade(0.4 * lit, () => poly([[292, 240], [344, 240], [380, 320], [240, 320]], '#ffd592')); }
    });
  };
  /** 门里的样子：保罗和看守的兵 */
  const inside = (now, k = 0.62) => { person('guard', 336, 234, { k: k * 0.95, face: -1, sit: 1, seat: 16 }); person('paulold', 312, 235, { k, face: -1, h1: [28, -58 + Math.sin(now * 1.5) * 3] }); };

  return {
    fire: beach, fireLate: beach,
    /** 柴堆里钻出来的蛇，咬住手 */
    bite({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.8, 2.1), b = ramp(s, 1.9, 2.3), up = ramp(s, 2.6, 4.4); wash(['#241c22', '#4a2c28', '#8a4a2c']); lens(v, 1, () => {
        glow(150, 260, 300, 0.7, '255,150,70'); for (let n = 0; n < 5; n++) blaze(20 + n * 62, 300, 74, 74 + (n % 2) * 30, now + n); for (let n = 0; n < 9; n++) limb([[70 + n * 4, 246 - n * 7], [262 - (n % 3) * 14, 226 - n * 6 + (n % 2) * 9]], n % 2 ? '#6a4a34' : '#8a6644', 13); for (let n = 0; n < 5; n++) limb([[104 + n * 34, 226 - n * 5], [110 + n * 34, 210 - n * 7]], '#5a3d2c', 5);
        const hx = lerp(262, 250, up), hy = lerp(150, 112, up), j = (1 - up) * b * Math.sin(now * 20) * 1.5; limb([[hx + 210, hy + 80], [hx + 76, hy + 24]], '#8f6a3f', 58); limb([[hx + 80, hy + 26], [hx + 14, hy + 2 + j]], '#a26a44', 30); limb([[hx + 64, hy + 1], [hx + 52, hy + 35]], '#8f949c', 13); limb([[hx + 62, hy + 1], [hx + 50, hy + 34]], '#c3c7cd', 4);
        oval(hx - 4, hy - 2 + j, 27, 18, '#a26a44', 0.25); for (let n = 0; n < 4; n++) limb([[hx - 18 + n * 4, hy - 10 + n * 6 + j], [hx - 46 + n * 5, hy - 2 + n * 7 + j - up * 6]], n % 2 ? '#9a623e' : '#a26a44', 10); limb([[hx + 2, hy - 14 + j], [hx - 24, hy - 28 + j]], '#a26a44', 11);
        links([hx + 52, hy + 42], [hx + 150, hy + 150], 26, 12, 5);
        const tx = lerp(176, hx - 2, u), ty = lerp(214, hy + 12 + j, u), q = []; for (let n = 0; n <= 20; n++) { const k = n / 20, ax = lerp(150 - k * 30, tx - 6, up), ay = lerp(236, ty + 110, up); q.push([lerp(tx, ax, k) + Math.sin(k * 8 + now * 4) * 15 * Math.sin(Math.PI * Math.min(1, k * 1.1)) , lerp(ty, ay, k)]); } for (let n = 0; n < 20; n++) limb([q[n], q[n + 1]], '#5f6034', 14 - n * 0.55); for (let n = 1; n < 20; n += 2) limb([q[n], [(q[n][0] + q[n + 1][0]) / 2, (q[n][1] + q[n + 1][1]) / 2]], '#c2b058', 8 - n * 0.3);
        put(tx, ty, 1, () => { poly([[-10, 6], [-12, -4], [-5, -14], [5, -14], [12, -4], [10, 6]], '#6d6e3c'); limb([[-10, 6], [-12, -4], [-5, -14], [5, -14], [12, -4], [10, 6]], '#6d6e3c', 4); limb([[0, -8], [-3, -19]], '#6d6e3c', 17); if (b > 0.5) { oval(-14, -20, 2.4, 4, '#b8302c', 0.3); oval(9, -23, 2.4, 4, '#b8302c', -0.3); } oval(-6, -1, 2, 2.4, '#1d1518'); oval(6, -1, 2, 2.4, '#1d1518'); }, 0.1);
      });
    },
    /** 部百流的田庄 */
    villa({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m ? 'dawn' : 'day', v, now, { sun: m ? null : [90, 50, 14], hills: ['#93a08a', '#7f8f6a'], y: 184 }); lens(v, 0.55, () => { sea(0, now, { base: 176, c: '#4f93b0' }); poly([[-1500, 214], [-200, 196], [160, 204], [500, 186], [1900, 176], [1900, 400], [-1500, 400]], '#a3a56c'); for (let n = 0; n < 9; n++) bush(-220 + n * 66, 208 - (n % 2) * 5, 0.7, '#6f8a4f'); });
      lens(v, 1, () => {
        flat(222, '#c9b483'); poly([[-300, 300], [180, 236], [300, 236], [240, 300]], '#e0cfa2'); box(250, 78, 1500, 150, '#ecdcc0'); box(250, 192, 1500, 36, '#b0563f'); poly([[232, 80], [258, 48], [1760, 48], [1760, 80]], '#c06a48'); for (let n = 0; n < 30; n++) limb([[248 + n * 40, 78], [260 + n * 40, 50]], '#9f5236', 2); box(236, 224, 1520, 12, '#d8c6a4'); box(286, 122, 60, 104, '#6b4a3a', 2); box(292, 128, 48, 98, m ? '#ffd592' : '#4a352c'); for (const x of [254, 372, 440, 520, 600]) A.pillar(x, 228, 146, 12, '#f5ecd8', 'day'); palm(176, 214, 1, now); jar(222, 238, 1.2);
        if (!m) { person('publius', 246, 240, { face: -1, h1: [32, -62 + Math.sin(now * 2) * 3], h2: [28, -44] }); person('servant', 318, 238, { face: -1, h1: [24, -50], h2: [19, -48] }); oval(297, 187, 13, 5, '#c98a4a'); for (const q of [-5, 2, 7]) oval(297 + q, 182, 4.4, 4, '#b8433a'); const u = ramp(s, 0.2, 2.8), st = u < 1 ? now * 5.5 : null; person('julius', lerp(100, 178, u), 242, { step: st }); paul(lerp(54, 130, u), 242, { step: st }); person('luke', lerp(6, 86, u), 242, { step: st }); }
        else { const t = (n) => now * 2.6 + n; person('publius', 316, 236, { face: -1, h1: [28, -58] }); paul(268, 240, { face: -1, lean: 0.18, h1: [36, -58], h2: [26, -52] }, 0); person('isle3', 224, 242, { lean: 0.3, nod: 0.1, h1: [22, -46] }); limb([[245, 196], [248, 242]], '#8a5a34', 3.4); person('isle2', 176, 242, { step: t(1), nod: 0.06, h1: [20, -46] }); person('child', 196, 244, { k: 0.62, step: t(2) }); person('isle1', 118, 242, { step: t(3), lean: 0.34, h1: [6, -36], h2: [2, -34] }); person('woman', 104, 208, { sit: 0.9, seat: 14, lean: 0.34, k: 0.86, h1: [26, -44], h2: [24, -40] }); person('man', 52, 242, { step: t(4), lean: 0.24, h1: [24, -44] }); limb([[76, 198], [80, 242]], '#8a5a34', 3.4); person('woman2', 8, 242, { step: t(5), nod: 0.2 }); for (let n = 0; n < 9; n++) mite(-40 - n * 22, 236 - n * 1.5, 4.4 - n * 0.24, COL[n % 6]); }
      });
    },
    /** 病人的屋子 */
    sick({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); wash(['#3a2a34', '#5a3f3e']); lens(v, 1, () => {
        box(-1600, -300, 3600, 540, '#7a5a50'); box(-1600, 190, 3600, 50, '#5f3632'); limb([[-1600, 188], [2000, 188]], '#b08a68', 3); box(-1600, 238, 3600, 600, '#5a4238'); for (let n = -9; n < 16; n++) box(n * 130 - 20, 40, 5, 148, '#8a6a5c'); box(300, 60, 56, 64, '#4a3432', 2); box(306, 66, 44, 52, m === 2 ? '#f0b98a' : '#1f2850'); limb([[328, 66], [328, 118]], '#4a3432', 3);
        glow(250, 170, 240, 0.55, '255,190,110'); box(236, 192, 34, 6, '#6b4632', 2); limb([[253, 196], [253, 240]], '#6b4632', 6); oil(250, 191, 1.2, now);
        box(60, 214, 150, 10, '#6b4632', 3); for (const x of [66, 204]) limb([[x, 220], [x, 242]], '#6b4632', 7); limb([[60, 216], [60, 184]], '#6b4632', 6); box(62, 202, 146, 13, '#e0d3ba', 5); box(64, 192, 36, 13, '#f2ead8', 6);
        if (m < 2) { put(176, 196, 1, () => person('father', 0, 0, { nod: 0.05, breath: 1.4 + Math.sin(now * 2.6) * 1.4, h1: [12, -50], h2: [8, -46] }), -Math.PI / 2 + 0.03); poly([[126, 210], [130, 184], [180, 187], [206, 198], [208, 212]], '#5f7f8a'); limb([[130, 185], [128, 209]], '#8fb0b8', 4); }
        else { box(108, 200, 100, 13, '#5f7f8a', 5); const u = ramp(s, 0.4, 2.4); person('father', 112, 214, { sit: 1, seat: 8, lean: lerp(-0.7, 0.05, u), nod: lerp(-0.1, 0, u), h1: [28, -44] }); }
        if (m === 0) { person('publius', 218, 244, { face: -1, lean: 0.16, nod: 0.3, h1: [20, -44], h2: [16, -42] }); const u = ramp(s, 2.6, 5); paul(lerp(470, 322, u), 244, { face: -1, step: u > 0.01 && u < 1 ? now * 5 : null }, 0); }
        if (m === 1) { const u = ramp(s, 2.4, 3.8); person('publius', 292, 244, { face: -1, nod: 0.2, h1: [14, -50], h2: [10, -50] }); person('paulold', 190, 246, { face: -1, sit: 0.72, seat: 26, lean: lerp(0.1, 0.4, u), nod: lerp(0.45, 0.2, u), h1: [lerp(18, 48, u), lerp(-54, -52, u)], h2: [lerp(14, 40, u), lerp(-52, -50, u)] }); }
        if (m === 2) { person('publius', 206, 246, { face: -1, sit: 0.72, seat: 24, lean: 0.2, h1: [42, -44], h2: [36, -40] }); paul(290, 244, { face: -1 }, 0); }
      });
    },
    /** 离开马耳他 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [70, 118, 15], hills: null }); lens(v, 0.5, () => poly([[340, 200], [430, 150], [560, 120], [1900, 90], [1900, 300], [340, 300]], '#a89a7a')); lens(v, 1, () => {
        sea(0, now, { base: 200 }); put(44, 226, 1.5, () => A.bigship(0, 0, 0.92, { sail: 0.05, rot: Math.sin(now * 0.8) * 0.01, now })); sea(2, now, { base: 210 }); for (const [x, y, k] of [[470, 204, 1], [540, 196, 1.1], [620, 190, 1.2]]) house(x, y, k); poly([[206, 238], [460, 238], [540, 214], [1900, 176], [1900, 700], [206, 700]], '#c9b083'); box(206, 238, 1700, 8, '#a68c64');
        poly([[134, 206], [230, 234], [230, 241], [134, 213]], '#8a5a34');
        for (let n = 0; n < 5; n++) { const t = wrap(now * 0.045 + n / 5), x = lerp(470, 142, t), y = x < 230 ? lerp(208, 241, (x - 136) / 94) : 241; person(['isle1', 'isle2', 'servant', 'isle3', 'woman'][n], x, y, { face: -1, step: now * 5 + n, k: 0.96, h1: [24, -52], h2: [19, -50] }); if (n % 3 === 0) jar(x - 22, y - 42, 0.8); else if (n % 3 === 1) { box(x - 36, y - 60, 26, 16, '#a8844f', 4); for (const q of [-30, -23, -16]) oval(x + q, y - 61, 4.6, 4, '#d9a860'); } else { oval(x - 23, y - 56, 12, 10, '#c9a871'); } }
        person('publius', 292, 252, { face: 1, h1: [32, -58], h2: [26, -52] }); paul(346, 252, { face: -1, h1: [32, -58], h2: [25, -52] }); person('luke', 390, 252, { face: -1 });
      });
    },
    /** 船头的一对兄弟 */
    twins({ now, p }) {
      const v = cam(p, now), r = Math.sin(now * 0.9) * 0.02; sky('day', v, now, { hills: null, sun: [330, 50, 15] }); lens(v, 0.6, () => sea(0, now, { base: 178 })); lens(v, 1, () => {
        put(200, 220, 1, () => {
          limb([[-50, -40], [70, -250]], '#6b4530', 9); limb([[-20, -230], [170, -236]], '#6b4530', 7); poly([[-20, -228], [170, -234], [176, -190], [90, -176], [-14, -186]], '#f0e2c0');
          poly([[-900, -44], [-40, -44], [60, -74], [112, -120], [104, -40], [40, 70], [-900, 90]], '#7d4a30'); for (let n = 0; n < 5; n++) limb([[-900, -20 + n * 22], [-20, -20 + n * 22], [96 - n * 13, -74 + n * 22]], '#5d3523', 3); limb([[-900, -44], [-40, -44], [60, -74], [112, -120]], '#e0b060', 7);
          const twin = (x, y, c, d, e) => put(x, y, 1, () => { poly([[-19, 38], [-21, 4], [-9, -6], [9, -6], [21, 4], [17, 38]], c); poly([[2, 38], [6, -6], [21, 4], [17, 38]], d); limb([[-15, 12], [0, 24], [16, 10]], e, 2.6); limb([[0, -8], [2, -18]], c, 11); oval(2, -28, 11, 13, c); poly([[-10, -28], [-7, -42], [4, -46], [14, -36], [6, -36], [-2, -30], [-6, -18]], d); poly([[-10, -38], [2, -58], [14, -38]], e); }, 0.12);
          twin(84, -66, '#d8a848', '#b08030', '#f6dc94'); twin(122, -78, '#e6bd62', '#bd8d3a', '#fbe8ac'); limb([[60, -28], [146, -48]], '#e0b060', 8);
          person('sailor2', -56, -34, { k: 1, h1: [24, -96], nod: -0.1 }); limb([[-32, -130], [-10, -200]], '#d8c79a', 2.4);
        }, r); for (let k = 1; k < 4; k++) sea(k, now, { base: 222 + k * 4 }); const u = wrap(now * 0.4); for (let n = 0; n < 10; n++) oval(246 + n * 8 + u * 20, 236 - Math.sin(Math.PI * u) * (10 + RN[n] * 16), 2, 2, `rgba(240,250,250,${0.7 * (1 - u)})`);
      });
    },
    /** 往意大利：远处那座绿色的山是维苏威（那时候还没有喷发） */
    coast({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: null, sun: [96, 46, 15] }); lens(v, 0.4, () => { poly([[120, 200], [220, 176], [290, 128], [330, 92], [350, 88], [374, 104], [430, 150], [520, 176], [1900, 150], [1900, 300], [120, 300]], '#8fa08f'); poly([[200, 204], [330, 184], [500, 178], [1900, 170], [1900, 300], [200, 300]], '#a3a878'); for (let n = 0; n < 12; n++) box(300 + n * 17, 184 - (n % 3) * 4, 12, 9, n % 2 ? '#f0e4cc' : '#e0cfae'); });
      lens(v, 1, () => { sea(0, now, { base: 194 }); A.bigship(p.x, 204 + Math.sin(now * 0.9) * 2, 0.72, { sail: 1, now, rot: Math.sin(now * 0.8) * 0.02 }); for (let k = 2; k < 5; k++) sea(k, now, { base: 192 + (k - 2) * 10 }); });
      lens(v, 0.8, () => { for (let n = 0; n < 5; n++) { const x = -40 + ((n * 97 + now * 14) % 520), y = 46 + (n % 3) * 17 + Math.sin(now + n) * 4, q = Math.sin(now * 5 + n) * 4; limb([[x - 9, y - 4 + q], [x, y], [x + 9, y - 4 + q]], '#fbf8f0', 2.2); } });
    },
    /** 通往罗马的石板路 */
    road({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { sun: [330, 36, 14], hills: ['#94a5b0', '#8a9a78'], y: 190 }); const walk = m < 2, off = walk ? now * 26 : 0;
      const pine = (x, y, k) => put(x, y, k, () => { limb([[0, 0], [2, -84]], '#7a5640', 6); limb([[2, -70], [-16, -92]], '#7a5640', 4); limb([[2, -72], [20, -94]], '#7a5640', 4); for (const [a, b, r, c] of [[-22, -98, 26, '#3f6a4a'], [24, -100, 26, '#3f6a4a'], [0, -106, 34, '#4f7f56']]) oval(a, b, r * 1.25, r * 0.5, c); });
      lens(v, 0.6, () => { flat(206, '#a9ab72'); for (let n = 0; n < 14; n++) limb([[-600 + n * 120, 120], [-600 + n * 120, 172]], '#c4ae88', 12); limb([[-1500, 116], [1900, 116]], '#d3bf98', 10); for (let n = 0; n < 14; n++) curve([-600 + n * 120, 134], [-540 + n * 120, 104], [-480 + n * 120, 134], '#c4ae88', 7); });
      lens(v, 1, () => {
        flat(218, '#b5b077'); const md = (x) => ((((x - off + 700) % 1500) + 1500) % 1500) - 600; for (let n = 0; n < 7; n++) pine(md(n * 214), 224, 1.05 + (n % 2) * 0.15); for (const [x, k] of [[120, 1], [520, 1.2], [860, 0.9]]) { const u = md(x); box(u - 24 * k, 224 - 46 * k, 48 * k, 46 * k, '#d8ccb2', 1); poly([[u - 29 * k, 224 - 46 * k], [u, 224 - 62 * k], [u + 29 * k, 224 - 46 * k]], '#c4b696'); box(u - 9 * k, 224 - 32 * k, 18 * k, 32 * k, '#a89a7c', 1); }
        box(-1600, 232, 3600, 60, '#8f897c'); box(-1600, 230, 3600, 5, '#d8d0bc'); for (let r = 0; r < 4; r++) for (let n = -24; n < 40; n++) { const x = ((n * 34 + (r % 2) * 16 - (off % 34)) | 0) + (RN[(n + r * 40 + 100) % 500] - 0.5) * 4; box(x, 236 + r * 13, 30, 11, (n + r) % 3 ? '#a29c8e' : '#969082', 4); } box(-1600, 289, 3600, 7, '#d8d0bc'); flat(296, '#a9ab72');
        const st = walk ? now * 5.6 : null; person('soldier', 62, 250, { step: st && st + 1 }); person('luke', 104, 252, { step: st && st + 2 }); person('mate', 146, 250, { step: st && st + 3 }); const near = lerp(560, 292, p.near), q = m < 1 ? 0 : 1; person('julius', m === 3 ? 176 : 250, m === 3 ? 246 : 250, { step: st });
        if (m === 3) { const u = ramp(s, 0.4, 2.4); paul(lerp(200, 226, u), 254, { h1: [30, -62], h2: [24, -54], nod: -0.04 }); } else paul(200, 254, { step: st, nod: B.at.startsWith('保罗早就') ? 0.22 : m === 2 ? -0.05 : 0.02, h1: m === 2 ? [14, -50] : null, h2: m === 2 ? [8, -48] : null });
        if (q) { const g1 = m === 3 ? now * 5.6 * (s < 3 ? 1 : 0) : now * 5.6, far = m < 3, k = far ? 0.74 : 1, bx = far ? 372 : near, y = far ? 244 : 254, stp = far || s < 2.8 ? now * 5.6 : null; [['aquila', 0], ['priscilla', 40], ['friend2', 78], ['citizen2', 118], ['woman2', 156], ['philipA', 194], ['africanj', 232]].forEach(([w, x], n) => person(w, bx + x * k, y - (n % 2) * 4, { k, face: -1, step: stp && stp + n, h1: n === 0 && !far ? [34, -64] : n % 3 === 1 ? [22, -98 + Math.sin(now * 5 + n) * 6] : null, h2: n === 0 && !far ? [26, -56] : null })); if (g1 < 0) return; }
      });
    },
    /** 走进罗马；x 很大时只看街上来来往往的人 */
    enter({ s, now, p, B }) {
      const v = cam(p, now), crowdOnly = B.p.x > 900; A.city(v, now, { time: crowdOnly ? 'day' : 'noon', temple: 1, statue: crowdOnly ? 0 : 1, stalls: crowdOnly ? 1 : 0, folk: 1 });
      lens(v, 1, () => {
        if (!crowdOnly) { const st = s < 3.1 ? now * 5.6 : null, x = p.x; person('julius', x + 44, 246, { step: st && st + 1 }); paul(x, 248, { step: st, nod: -0.1 }); person('luke', x - 42, 248, { step: st && st + 2, nod: -0.08 }); person('aquila', x - 82, 246, { step: st && st + 3 }); person('soldier', x - 122, 246, { step: st && st + 4 }); person('citywoman', 306, 238, { face: -1, k: 0.92 }); return; }
        [['egyptj', 1, 0], ['citywoman', -1, 0.18], ['africanj', 1, 0.36], ['citizen', -1, 0.52], ['parthian', 1, 0.7], ['servant', -1, 0.86], ['arab', 1, 0.14]].forEach(([w, f, o], n) => { const t = wrap(now * 0.035 + o), x = f > 0 ? lerp(-110, 520, t) : lerp(520, -110, t); person(w, x, 240 + (n % 3) * 7, { face: f, step: now * 5 + n }); });
      });
    },
    /** 从前在总督面前 */
    hall({ now, p }) { const v = cam(p, now); A.audience(v, now, {}); lens(v, 1, () => { person('festus', 326, 214, { face: -1, sit: 1, seat: 27, h1: [32, -54 + Math.sin(now * 1.8) * 4] }); paul(172, 244, { nod: -0.05, h1: [22, -56], h2: [14, -50] }); person('roman', 128, 244, {}); person('councillor', 60, 244, { h1: [34, -76 + Math.sin(now * 3) * 4] }); person('councillor2', 18, 244, { h1: [28, -62] }); }); },
    room, day: room, last: room,
    /** 两年：白天黑夜一遍一遍过去，门口总有人 */
    years({ s, now, p }) {
      const v = cam(p, now), t = wrap(s * 0.3), night = t > 0.62 ? 1 : t > 0.5 ? 0.35 : 0; lane(v, now, night, night > 0.2 ? 1 : 0); lens(v, 1, () => { if (night > 0.2) inside(now); const n = Math.floor(s * 0.3), W = [['citizen', 'woman2'], ['africanj', 'child'], ['servant', 'citywoman'], ['elder', 'friend1']][n % 4]; if (night < 0.5) { const x = lerp(20, 262, cl(t / 0.5)); person(W[0], x, 244, { step: now * 6 }); person(W[1], x - 44, 246, { step: now * 6 + 1, k: W[1] === 'child' ? 0.64 : 1 }); } });
    },
    /** 罗马的夜，山上的宫殿 */
    rome({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 30, 15], hills: null }); const t = (c) => A.tone(c, 'night');
      lens(v, 0.5, () => { poly([[-60, 230], [40, 150], [120, 118], [380, 114], [470, 150], [560, 230]], t('#8a9678')); for (let r = 0; r < 2; r++) { box(120 + r * 34, 62 - r * 38 + 8, 270 - r * 68, 50, t(r ? '#f0e4cc' : '#dccaa8')); for (let n = 0; n < 13 - r * 4; n++) { box(130 + r * 34 + n * 20, 76 - r * 38 + 6, 9, 26, RN[n + r * 20 + 4] > 0.3 ? '#ffcf82' : t('#7a5a48'), 4); } } poly([[182, 34], [255, 4], [328, 34]], t('#c06a48')); poly([[112, 72], [124, 62], [386, 62], [398, 72]], t('#c06a48')); glow(255, 84, 200, 0.35, '255,190,110'); });
      lens(v, 0.8, () => { for (let n = -14; n < 24; n++) { const x = n * 52, h = 30 + RN[n + 40] * 44; box(x, 220 - h, 47, h + 200, t(n % 2 ? '#cdb490' : '#dcc6a0')); poly([[x - 4, 221 - h], [x + 23, 208 - h], [x + 51, 221 - h]], t('#c06a48')); for (let q = 0; q < 4; q++) if (RN[(q + n * 4 + 100) % 500] > 0.55) box(x + 8 + (q % 2) * 20, 230 - h + Math.floor(q / 2) * 20, 8, 11, '#ffcf82', 1); } });
      lens(v, 1, () => { for (let n = -9; n < 16; n++) { const x = n * 96 + 30, h = 14 + RN[n + 70] * 26; box(x, 252 - h, 88, 300, t('#b89a78')); poly([[x - 6, 253 - h], [x + 44, 234 - h], [x + 94, 253 - h]], t('#a8583a')); } box(222, 244, 16, 24, '#ffd592', 1); glow(230, 256, 60, 0.8); });
    },
    /** 书开头的那间屋子 */
    upper({ now, p }) { const v = cam(p, now); A.upper(v, now, { time: 'dusk', lit: 1 }); lens(v, 0.86, () => A.crowd(-60, 460, 214, 34, now, { k: 1.5, seed: 12, spread: 12, time: 'dusk' })); lens(v, 1, () => { person('peter', 206, 242, { face: -1, h1: [24, -48], h2: [18, -46], nod: 0.2 }); [['john', 150, 1], ['mary', 108, 1], ['andrew', 262, -1], ['james', 304, -1], ['woman2', 66, 1], ['matthew', 346, -1]].forEach(([w, x, f]) => person(w, x, 246, { face: f, sit: 1, seat: 11, nod: 0.2, h1: [22, -30], h2: [18, -28] })); }); },
    /** 罗马的街，门开着，有人走过来 */
    street({ s, now, p, B }) { const v = cam(p, now), st = Math.abs(p.x - B.p.x) > 1.5 ? now * 5.4 : null; lane(v, now, 0.35, 1); lens(v, 1, () => { inside(now); person('citizen2', p.x, 248, { step: st, nod: B.at.startsWith('门开着') ? -0.05 : 0.05, h1: [16, -48] }); person('child', p.x - 34, 250, { k: 0.64, step: st && st + 1 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
