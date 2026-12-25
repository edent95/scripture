// 《马太福音》第 20 章，「讲成故事」：在市场上站了一天没人雇的工人，领到一整天的工钱；然后是争座位的人，和只求看见的人。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LIGHT, SKULL, gospelStage } from './gospel-stage.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, MK = { ...C, sun: -1, left: 9, ox: -120, go: 0, near: 0 };
const MO = { ...C, x: 150, bow: 0, push: 1, mad: 0, call: 0 };
const START = {
  dawnMk: MK, dayMk: { ...MK, sun: -0.5, left: 7 }, lateMk: { ...MK, sun: 1, left: 3 }, pot: { ...C },
  vines: { ...C, x: -150, down: 0 }, pay: { ...C, q: 0, hand: 0 }, coin: { ...C, drop: 0, shut: 0 },
  mutter: { ...C, mur: 0, step: 0, arm: 0, look: 0, own: 0 }, two: { ...C, a: -40, b: -110 },
  tell: { ...C, x: 40, ring: 0 }, city: { ...C }, hill: { ...C, dark: 0.2, dawn: 0 }, feet: { ...C, x: 0 },
  mother: { ...C, x: -80, bow: 0, push: 0, mad: 0, call: 0 }, seats: { ...C, cup: 0, dim: 0 }, seatsTwo: { ...C, cup: 1, dim: 0 }, motherAns: MO, motherMad: MO, motherCall: { ...MO, mad: 1 }, litter: { ...C, x: -60 }, serve: { ...C },
  jericho: { ...C, jx: -110, call: 0, hush: 0, stand: 0, touch: 0 }, sight: { ...C, open: 0, up: 0 }, follow: { ...C, x: 0 },
};
export const BEATS = chain(START, [
  ['天还没亮', 'dawnMk', 7, { cx: 200, cy: 150, z: 1 }],
  ['耶稣这样开头', 'dawnMk', 6, { ox: 96, cx: 170, cy: 152, z: 1.2 }],
  ['园主挑了几个壮的', 'dawnMk', 7, { left: 7, go: 1, cx: 250, cy: 158, z: 1.5 }],
  ['他对自己说', 'dawnMk', 5, { cx: 304, cy: 160, z: 2.6 }],
  ['九点，园主又来了', 'dayMk', 7, { ox: 120, left: 5, near: 1, cx: 220, cy: 156, z: 1.35 }],
  ['中午，园主又来', 'dayMk', 8, { sun: 0.7, left: 3, near: 0, cx: 200, cy: 146, z: 0.85 }],
  ['家里锅是空的', 'pot', 7, { cx: 196, cy: 182, z: 1.7 }],
  ['下午五点', 'lateMk', 7, { ox: 176, cx: 220, cy: 156, z: 1.3 }],
  ['因为没有人雇我们', 'lateMk', 6, { cx: 296, cy: 158, z: 2.4 }],
  ['这一回没有说工钱', 'lateMk', 6, { go: 1, cx: 230, cy: 160, z: 1.5 }],
  ['他跑着去的', 'vines', 7, { x: 40, cx: 130, cy: 150, z: 1 }],
  ['他一句话不说', 'vines', 8, { x: 176, down: 1, cx: 190, cy: 166, z: 1.7 }],
  ['园主对管事的说', 'pay', 7, { cx: 230, cy: 150, z: 1.1 }],
  ['他第一个走上去', 'pay', 6, { q: 1, cx: 216, cy: 164, z: 1.9 }],
  ['落在他手里的', 'coin', 6, { drop: 1, cx: 200, cy: 170, z: 1.2 }],
  ['他站在那里', 'coin', 7, { shut: 1, cx: 196, cy: 172, z: 1.45 }],
  ['后面的人都看见了', 'mutter', 7, { mur: 1, cx: 84, cy: 158, z: 1.6 }],
  ['轮到他们了', 'mutter', 6, { step: 1, cx: 196, cy: 166, z: 1.7 }],
  ['有一个人当场就嚷起来', 'mutter', 6, { arm: 0.4, cx: 216, cy: 150, z: 1.2 }],
  ['他把晒红的胳膊', 'mutter', 6, { arm: 1, cx: 196, cy: 156, z: 2.5 }],
  ['园主没有生气', 'mutter', 6, { arm: 0.2, own: 1, cx: 212, cy: 156, z: 1.8 }],
  ['那人低头看看手里的钱', 'mutter', 5, { look: 1, arm: 0, cx: 184, cy: 172, z: 2.7 }],
  ['我愿意给这最后来的', 'mutter', 6, { cx: 262, cy: 150, z: 1.15 }],
  ['两个人走的是同一条路', 'two', 9, { a: 330, b: 90, cx: 210, cy: 146, z: 0.95 }],
  ['在后的要排到最前', 'tell', 6, { x: 120, cx: 200, cy: 146, z: 0.95 }],
  ['他把十二个人单独带到一边', 'tell', 7, { ring: 1, cx: 210, cy: 160, z: 1.4 }],
  ['看，我们正上耶路撒冷去', 'city', 7, { cx: 210, cy: 130, z: 1.15 }],
  ['他们要把他交给外族人', 'hill', 9, { dark: 0, dawn: 1, cx: 200, cy: 130, z: 1.15 }],
  ['只有脚踩在石子上的声音', 'feet', 7, { x: 60, cx: 200, cy: 212, z: 2.2 }],
  ['一个母亲带着两个儿子', 'mother', 7, { x: 150, bow: 1, cx: 200, cy: 156, z: 1.2 }],
  ['她把两个儿子往前推了推', 'mother', 7, { bow: 0, push: 1, cx: 158, cy: 162, z: 1.9 }],
  ['你们不知道自己在求什么', 'seats', 7, { cup: 1, cx: 200, cy: 150, z: 1.05 }],
  ['两个人答得很快', 'motherAns', 5, { cx: 172, cy: 152, z: 2.4 }],
  ['我的杯，你们是会喝的', 'seatsTwo', 7, { dim: 1, cx: 200, cy: 172, z: 1.35 }],
  ['另外十个门徒听见了', 'motherMad', 7, { mad: 1, cx: 50, cy: 154, z: 1.3 }],
  ['耶稣把他们都叫过来', 'litter', 8, { x: 200, cx: 200, cy: 142, z: 1.05 }],
  ['谁想做大的，就要做你们的仆人', 'serve', 7, { cx: 200, cy: 176, z: 1.6 }],
  ['不是要人服侍，而是要服侍人', 'motherCall', 7, { call: 1, cx: 190, cy: 150, z: 1.1 }],
  ['他们离开耶利哥的时候', 'jericho', 7, { jx: 20, cx: 130, cy: 148, z: 0.95 }],
  ['路边坐着两个瞎子', 'jericho', 6, { jx: 60, cx: 318, cy: 182, z: 2.1 }],
  ['大卫的子孙，可怜我们吧', 'jericho', 6, { call: 1, cx: 290, cy: 168, z: 1.6 }],
  ['人群里的人回过头来', 'jericho', 5, { hush: 1, cx: 270, cy: 160, z: 1.9 }],
  ['耶稣站住了', 'jericho', 6, { jx: 160, cx: 200, cy: 150, z: 1 }],
  ['他刚才也问过一个母亲', 'jericho', 6, { stand: 1, hush: 0, cx: 258, cy: 156, z: 1.6 }],
  ['让我们的眼睛睁开', 'jericho', 6, { cx: 296, cy: 152, z: 2.3 }],
  ['耶稣动了怜悯的心', 'jericho', 6, { touch: 1, cx: 262, cy: 146, z: 2.3 }],
  ['天是亮的', 'sight', 8, { open: 1, up: 1, cx: 200, cy: 140, z: 1 }],
  ['他们没有回去拿', 'follow', 9, { x: 1, cx: 220, cy: 146, z: 1 }],
]);

const sets = (K) => {
  const F = GOSPEL_FOLK, { g } = K, S = bibleStage(K, { ...KINGS_FOLK, ...F, last: { ...F.hired, top: '#a8977a', cloth: '#a8977a', shade: '#857659', sash: '#6a5a44', beard: '#5a4a40', hair: '#5a4a40' }, first: { ...F.bearer4, top: '#c2703f', cloth: '#c2703f', shade: '#9a552c', hair: '#1d1518', beard: '#1d1518', skin: '#b0563c', far: '#8f422e' }, owner: { ...F.zebedee, top: '#4f7f6f', cloth: '#4f7f6f', shade: '#3a6154', sash: '#e9c27a', wrap: '#efe4c8', band: '#3a6154' }, steward: { ...FOLK.levi, top: '#7f8fa8', cloth: '#7f8fa8', shade: '#61708a', sash: '#e9c27a' }, salome: { ...FOLK.woman, top: '#8f5f8a', cloth: '#8f5f8a', shade: '#6e466a', wrap: '#e0cbe0', band: '#6e466a', hair: '#8a8078' }, blind2: { ...F.leperwell, wrap: '#b8b0c0', band: '#6a6056' }, lord: { ...FOLK.belshazzar } }), X = gospelStage(S, K), G = kingsStage(S);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, rock } = S, { tone, crowd, bowing } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  const walks = (p, B, key, now, w = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * w : null);
  const sit = (w, x, y, face, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), ...o });
  const coinAt = (x, y, k = 1) => { oval(x, y + 1, 4 * k, 2 * k, '#8a8f96'); oval(x, y, 4 * k, 2 * k, '#eef0f0'); };

  // ── 市场 ──
  const MEN = [['last', 304], ['elder', 268], ['deaf', 338], ['servant', 232], ['hired', 370], ['bearer2', 196], ['hired2', 160], ['bearer3', 214], ['first', 180]];
  function market({ now, p, B }) {
    const t = B.set === 'dawnMk' ? 'dawn' : B.set === 'lateMk' ? 'dusk' : 'day', v = cam(p, now), st = walks(p, B, 'ox', now); X.town(v, now, { time: t, open: 0, lake: 0 });
    lens(v, 1, () => {
      const sh = (x, y = 247) => { const L = -p.sun * 74; poly([[x - 9, y], [x + 9, y], [x + 7 + L, y + 13], [x - 5 + L, y + 13]], 'rgba(60,34,50,.24)'); };
      MEN.forEach(([w, x], n) => { const out = cl(n - p.left + 1), d = n - 2; if (n === 0) { const g0 = B.set === 'lateMk' ? p.go : 0, q = x - 26 * p.near - 200 * ramp(g0, 0.3, 1); sh(q); person(w, q, 250, { face: -1, step: g0 > 0.3 ? now * 8 : walks(p, B, 'near', now), lean: 0.14 * p.near, h1: p.near > 0.5 ? [30, -62] : B.set === 'dayMk' && p.sun > 0.2 ? [12, -88] : null, nod: B.set === 'lateMk' && g0 < 0.1 ? 0.12 : 0, breath: br(now) }); return; }
        if (out < 0.99) { const q = lerp(x, -190 - d * 22, out); sh(q); person(w, q, 246 + (n % 2) * 5, { face: out > 0.02 || n % 3 ? -1 : 1, step: out > 0.02 ? now * 7 + n : null, breath: br(now, n), sit: 0 }); } });
      person('owner', p.ox, 250, { face: p.go > 0.1 && B.set === 'dawnMk' ? 1 : 1, step: st, h1: !st ? [30, -66] : null, breath: br(now, 9) }); sh(p.ox); if (p.ox > -100) person('steward', p.ox - 44, 248, { face: 1, step: st, breath: br(now, 8) });
    });
  }
  /** 家里：空锅 */
  function pot({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'day' });
    lens(v, 1, () => { for (const x of [184, 204, 222]) rock(x, f + 14, 0.5, '#8a7a70', '#6a5c54'); put(203, f + 6, 1, () => { oval(0, -16, 25, 19, '#4a4038'); oval(0, -31, 22, 6.4, '#6a5c50'); oval(0, -30.4, 19, 4.8, '#1e1a1a'); limb([[-22, -28], [-27, -36]], '#4a4038', 3.4); }); person('woman2', 142, f + 8, { sit: 1, seat: 16, legs: 'cross', face: 1, nod: 0.24, h1: [30, -30], breath: br(now) }); sit('girl', 262, f + 12, -1, now, { k: 0.74, nod: 0.14 }); sit('boy', 290, f + 14, -1, now, { k: 0.64, h1: [12, -30] }); });
  }

  // ── 葡萄园 ──
  const yard = (v, now, dn) => { const t = dn > 0.55 ? 'dusk' : 'day'; sky(t, v, now, { sun: [90, lerp(90, 150, dn), 19], hills: [tone('#a5a08c', t), tone('#94936a', t)], y: 176 }); if (dn > 0.02 && dn < 0.55) fade(dn, () => sky('dusk', v, now, { sun: null, hills: null }));
    lens(v, 0.6, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 196 - 14 * Math.sin(x * 0.008)]); q.push([1900, 1100]); poly(q, tone('#a8a866', t)); box(330, 118, 44, 80, tone('#cdb792', t)); box(324, 110, 56, 11, tone('#b59a72', t), 1); box(344, 134, 12, 16, tone('#5a4334', t)); for (let n = 0; n < 12; n++) G.vine(-420 + n * 62, 208, 0.6, 1, (c) => tone(c, t), now); });
    lens(v, 1, () => { flat(222, tone('#b58f5c', t)); for (let r = 0; r < 5; r++) limb([[-1500, 230 + r * 14], [1900, 230 + r * 14]], tone('#9a7646', t), 2); for (let n = 0; n < 16; n++) G.vine(-500 + n * 66, 232, 0.94, 1, (c) => tone(c, t), now); }); return t; };
  function vines({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now, 9), dn = p.down, t = yard(v, now, dn), q = Math.sin(now * 2.6);
    lens(v, 1, () => {
      for (const [w, x, n] of [['first', 258, 0], ['bearer2', 322, 1], ['hired2', 96, 2], ['hired', 392, 3]]) { const s2 = Math.sin(now * 1.7 + n * 2); person(w, x, 252, { face: n % 2 ? 1 : -1, lean: 0.24 + s2 * 0.05, nod: 0.12, h1: [28, -52 + s2 * 5], h2: [22, -46 - s2 * 4], breath: br(now, n) }); for (let m = 0; m < 2; m++) { const u = (((now * 0.5 + m * 0.5 + n * 0.3) % 1) + 1) % 1; oval(x + (n % 2 ? 1 : -1) * 18, 172 + u * 26, 1.4, 2.2, `rgba(206,232,244,${0.9 * (1 - u)})`); } X.basket(x + (n % 2 ? 40 : -40), 260, 0.75); for (let m = 0; m < 5; m++) oval(x + (n % 2 ? 40 : -40) - 8 + m * 4, 243 - (m % 2) * 3, 3.2, 3.2, '#6b2f66'); }
      const work = !st && p.x > 100; person('last', p.x, 258, { face: 1, step: st, lean: work ? 0.3 + q * 0.06 : 0.16, nod: work ? 0.14 : 0, h1: work ? [30, -50 + q * 7] : null, h2: work ? [24, -46 - q * 6] : null, breath: br(now) }); if (work) { X.basket(p.x + 44, 266, 0.8); for (let m = 0; m < 6; m++) oval(p.x + 35 + m * 3.6, 248 - (m % 2) * 3, 3.4, 3.4, '#6b2f66'); }
      for (let n = 0; n < 9; n++) G.vine(-440 + n * 118, 292, 1.05, 1, (c) => tone(c, t), now);
    });
  }
  const payDesk = (now) => { person('steward', 262, 246, { face: -1, breath: br(now, 8), h1: [30, -50], h2: [22, -48], nod: 0.1 }); box(212, 210, 62, 7, '#a87c50', 2); for (const u of [218, 262]) box(u, 216, 6, 36, '#6b4a32'); for (let n = 0; n < 4; n++) for (let m = 0; m < 4; m++) oval(236 + n * 10, 208 - m * 2.4, 4.6, 1.9, m % 2 ? '#eef0f0' : '#a9b0b8'); X.A.torch(300, 246, 1.6, now, 1); };
  function pay({ now, p }) {
    const v = cam(p, now); yard(v, now, 1); const q = p.q;
    lens(v, 1, () => { person('owner', 332, 248, { face: -1, breath: br(now, 9), h1: q < 0.3 ? [28, -66] : null }); payDesk(now); const x = lerp(120, 178, q); person('last', x, 254, { face: 1, step: q > 0.03 && q < 0.97 ? now * 6 : null, h1: q > 0.9 ? [36, -46] : null, nod: 0.16, breath: br(now) }); ['elder', 'deaf', 'hired', 'bearer2', 'hired2', 'bearer3', 'first'].forEach((w, n) => person(w, 84 - n * 34, 250 + (n % 2) * 5, { face: 1, breath: br(now, n) })); });
  }
  /** 手心里的一个银币 */
  function coin({ now, p }) {
    const v = cam(p, now), d = p.drop, c = p.shut < 1 ? Math.sin(Math.PI * cl(p.shut * 1.1)) : 0; yard(v, now, 1); X.dim(0.3, '40,16,40');
    lens(v, 1, () => { const s = '#94603d', dk = '#744729', y = 178; limb([[-90, 330], [70, 236]], '#a8977a', 70); limb([[20, 266], [118, 208]], s, 46); for (const [a, b, w, e, f] of [[282, 170, 19, 316, 160], [288, 186, 20, 330, 182], [280, 203, 19, 320, 204], [264, 218, 17, 300, 223]]) { const ex = lerp(e, 236, c), fy = lerp(f, f - 26, c); limb([[170, 196], [a, b - 6 * c], [ex, fy]], dk, w + 3); limb([[170, 194], [a, b - 1 - 6 * c], [ex, fy - 1]], s, w); } oval(174, 196, 84, 36, s, -0.12); oval(186, 192, 60, 21, '#aa7450', -0.1); limb([[138, 174], [174, lerp(152, 160, c)], [lerp(204, 226, c), lerp(154, 172, c)]], s, 20); limb([[240, 188], [200, 198], [154, 192]], 'rgba(100,52,34,.5)', 2);
      const cy = lerp(-30, y + 10, ramp(d, 0.1, 0.62)); if (c < 0.75) { glow(204, cy, 46, 0.8, '255,244,214'); oval(204, cy + 3, 21, 9, '#8a8f96'); oval(204, cy, 21, 9, '#e9ecec'); oval(204, cy, 16, 6.4, '#c9ced2'); oval(200, cy - 2, 7, 2.4, '#f7f8f8'); } if (c > 0.2) for (const [a, b] of [[250, 178], [254, 192], [246, 206]]) oval(a, b, 10 * c, 8 * c, s); });
  }
  function mutter({ now, p }) {
    const v = cam(p, now), m = p.mur, s = p.step, a = p.arm, o = p.own; yard(v, now, 1);
    lens(v, 1, () => {
      const own = () => person('owner', lerp(332, 236, o), lerp(248, 260, o), { face: -1, step: o > 0.03 && o < 0.97 ? now * 7 : null, breath: br(now, 9), h1: o > 0.95 ? (p.look > 0.5 ? [30, -70] : [24, -54]) : null }); if (o < 0.15) own(); payDesk(now); if (o >= 0.15) own();
      person('last', 392, 254, { face: 1, breath: br(now), h1: [16, -54], nod: 0.24 });
      const fx = lerp(96, lerp(182, 172, o), s); person('hired2', 56 + 60 * s, 250, { face: 1, breath: br(now, 2), h1: s < 0.4 ? [24, -56 + Math.sin(now * 5) * 3] : a > 0.3 ? [22, -76] : null, step: s > 0.03 && s < 0.97 ? now * 6 : null }); person('bearer2', 18 + 54 * s, 254, { face: 1, breath: br(now, 3), h1: m > 0.4 && s < 0.4 ? [20, -72] : a > 0.3 ? [26, -66] : null, step: s > 0.03 && s < 0.97 ? now * 6 + 1 : null }); person('bearer3', -22 + 50 * s, 250, { face: 1, breath: br(now, 4) });
      person('first', fx, 254, { face: s < 0.1 && m > 0.3 ? -1 : 1, step: s > 0.03 && s < 0.97 ? now * 6 + 2 : null, breath: br(now, 1), lean: 0.1 * a, nod: 0.34 * p.look, h1: a > 0.02 ? [lerp(24, 38, a), lerp(-46, -76, a)] : p.look > 0.3 ? [21, -58] : s > 0.9 ? [36, -46] : [24, -58], h2: a > 0.7 ? [34, -62] : null }); if (p.look > 0.4 || (s > 0.95 && a < 0.1)) coinAt(fx + (p.look > 0.4 ? 22 : 37), 254 - (p.look > 0.4 ? 63 : 51), 1.1); if (a > 0.7) for (const u of [0.3, 0.6]) limb([[fx + 12 + u * 20, 184 - u * 8], [fx + 17 + u * 20, 187 - u * 8]], '#d9786a', 2);
    });
  }
  function two({ now, p, B }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk' });
    lens(v, 0.5, () => { for (let n = 0; n < 7; n++) S.house(360 + n * 27, 200 - (n % 3) * 7, 0.46, n % 2 ? 1 : 0.6, tone('#d8bd92', 'dusk'), tone('#b99b70', 'dusk')); });
    lens(v, 1, () => { const sa = walks(p, B, 'a', now, 9), sb = walks(p, B, 'b', now, 3.6); person('last', p.a, 252, { face: 1, step: sa, lean: 0.1, nod: -0.08, h1: [15, -56], h2: [18, -50], breath: br(now) }); X.A.loaf(p.a + 14, 200, 0.9); X.A.loaf(p.a + 16, 192, 0.8); person('first', p.b, 254, { face: 1, step: sb, nod: 0.34, h1: [20, -58], h2: [17, -55], breath: br(now, 1) }); coinAt(p.b + 20, 192); });
  }

  // ── 上耶路撒冷的路 ──
  const PALS = ['peter', 'andrew', 'philipg', 'levi', 'thomas', 'bartholomew', 'simonz', 'judas', 'jamesalph', 'thaddaeus'];
  function tell({ now, p, B }) {
    const v = cam(p, now), r = p.ring, st = r < 0.03 ? walks(p, B, 'x', now) : null; X.desert(v, now, { time: 'day' });
    lens(v, 0.86, () => { crowd(-420 + 60 * (1 - r), -60, 234, 16, now, { k: 1.15, seed: 6, spread: 10, face: 1 }); });
    lens(v, 1, () => { const jx = lerp(p.x + 92, 214, r); [...PALS, 'james', 'john'].forEach((w, n) => { const x0 = p.x + 50 - n * 26, side = n % 2, x1 = side ? 258 + (n >> 1) * 27 : 172 - (n >> 1) * 27, x = lerp(x0, x1, r); person(w, x, 246 + (n % 3) * 5, { face: r > 0.6 && side ? -1 : 1, step: st || (r > 0.03 && r < 0.97) ? now * 6 + n : null, breath: br(now, n), nod: 0.04 * r, ...(n < 4 && r > 0.5 ? RIM : {}) }); }); X.jesus(jx, 248, now, { h: 106, lean: 0.14 * (1 - r) }); });
  }
  function city({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 });
    lens(v, 1, () => { X.jesus(204, 252, now, { h: 106, lean: 0.1 }); for (const [w, x, d] of [['peter', 150, 1], ['john', 120, 1], ['james', 88, 1], ['thomas', 262, -1], ['levi', 296, -1], ['judas', 330, -1]]) person(w, x, 252, { face: d, breath: br(now, x), nod: 0.04, ...(Math.abs(x - 204) < 70 ? RIM : {}) }); });
  }
  /** 远处的山头：天黑，又亮起来 */
  function hill({ now, p }) {
    const v = cam(p, now), d = p.dawn; X.skull(v, now, { time: 'dawn', dark: lerp(0.95, 0, ramp(d, 0.45, 1)), crowd: 0 });
    if (d > 0.5) lens(v, 0.6, () => glow(300, 170, 260, 0.6 * ramp(d, 0.5, 1), '255,232,170')); lens(v, 1, () => { rock(60, SKULL.floor + 6, 1.1); });
  }
  function feet({ now, p, B }) {
    const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); const m = now * 4;
    lens(v, 1, () => { X.jesus(286 + Math.sin(now * 0.4) * 3, 248, now, { h: 106, lean: 0.12 }); ['peter', 'james', 'john', 'thomas', 'andrew'].forEach((w, n) => person(w, 232 - n * 40, 248 + (n % 2) * 6, { face: 1, step: m + n * 1.7, nod: 0.24, ...(n < 2 ? RIM : {}) })); for (let n = 0; n < 26; n++) { const x = 420 - ((((RN[n] * 560 + now * 26) % 560) + 560) % 560); oval(x, 251 + RN[n + 30] * 16, 2.4 + RN[n + 60] * 2, 1.6, n % 2 ? '#7d5f5a' : '#c9987a'); } });
  }
  function mother({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now), b = p.bow, ps = p.push, md = p.mad, c = p.call; X.desert(v, now, { time: 'day' });
    lens(v, 1, () => {
      X.jesus(262, 248, now, { h: 106 }); const cx = (n) => (n % 2 ? 300 + (n >> 1) * 30 : -2 - (n >> 1) * 32);
      PALS.forEach((w, n) => { const x = lerp(14 - n * 27, cx(n), c), fists = md > 0.4 && c < 0.3 && n < 7; person(w, x, 246 + (n % 3) * 5, { face: c > 0.6 && n % 2 ? -1 : 1, step: c > 0.03 && c < 0.97 ? now * 6 + n : null, breath: br(now, n) * (fists ? 2 : 1), h1: fists ? (n % 3 === 0 ? [30, -84 + Math.sin(now * 5) * 3] : n % 3 === 1 ? [20, -60] : [28, -68 + Math.sin(now * 6 + n) * 3]) : null, lean: fists ? 0.1 : 0 }); });
      const mx = p.x, e = { ...RIM }; person('james', mx - 34 + 58 * ps, 250, { face: 1, step: st || (ps > 0.03 && ps < 0.97 ? now * 5 : null), breath: br(now, 1), nod: c * 0.12, h1: ps > 0.9 && B.set === 'motherAns' ? [16, -58] : null, ...e }); person('john', mx - 66 + 58 * ps, 254, { face: 1, step: st || (ps > 0.03 && ps < 0.97 ? now * 5 + 1 : null), breath: br(now, 2), nod: c * 0.12, h1: ps > 0.9 && B.set === 'motherAns' ? [16, -58] : null, ...e });
      if (b > 0.04 && !st) bowing('salome', mx + 10, 256, b, { face: 1, breath: br(now) }); else person('salome', mx + lerp(6, -46, ps), 256, { face: 1, step: st || (ps > 0.03 && ps < 0.97 ? now * 5 + 2 : null), breath: br(now), h1: ps > 0.5 ? [30, -64] : null, h2: ps > 0.5 ? [26, -58] : null, nod: c * 0.1 });
    });
  }
  /** 想象里的两个座位，中间是光；前面一只杯 */
  function seats({ now, p }) {
    const v = cam(p, now), d = p.dim; S.wash(['#1f1838', '#4a2f58', '#8a5a62'], -120, 260); lens(v, 0.4, () => S.stars(0.7, now));
    lens(v, 1, () => { for (let n = 0; n < 4; n++) box(60 - n * 26, 200 + n * 15, 280 + n * 52, 16, ['#c9a878', '#b89568', '#a5835a', '#92724c'][n], 2); box(-1600, 260, 3600, 900, '#5a3f4c'); X.jesus(200, 202, now, { h: 118, bright: 1.1 });
      for (const [x, f] of [[96, 1], [304, -1]]) { const a = 1 - 0.55 * d; put(x, 200, 1, () => { box(-24, -30, 48, 30, X.mix('#b8863f', '#3a2838', 1 - a), 3); box(-26, -36, 52, 9, X.mix('#a8433f', '#3a2838', 1 - a), 3); box(-30, -112, 13, 112, X.mix('#d9a84f', '#3a2838', 1 - a), 3); poly([[-32, -110], [-24, -126], [-15, -110]], X.mix('#f0c46a', '#3a2838', 1 - a)); limb([[-20, -54], [22, -54]], X.mix('#d9a84f', '#3a2838', 1 - a), 6); }, 0, f); }
      if (p.cup > 0.05) fade(p.cup, () => { glow(200, 222, 40, 0.6, '255,190,130'); X.cup(200, 236, 1.7); }); });
  }
  /** 被人抬着走的大人物 */
  function litter({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now, 5) ?? now * 3; X.A.city(v, now, { time: 'day' }); const x = p.x, b = Math.abs(Math.sin(st)) * 1.5;
    lens(v, 1, () => { for (const [w, u] of [['servant', -86], ['hired2', 74]]) person(w, x + u, 244, { face: 1, step: st + u, h1: [10, -80], nod: 0.24, lean: 0.12 }); put(x, 176 - b, 1, () => { limb([[-120, 0], [120, 0]], '#8a6034', 6); box(-44, -8, 88, 10, '#a83f5f', 3); for (const u of [-42, 42]) limb([[u, -4], [u, -92]], '#e0b060', 4); poly([[-56, -88], [0, -112], [56, -88]], '#8f2f4f'); limb([[-56, -88], [56, -88]], '#f0c46a', 4); person('lord', -6, -4, { sit: 1, seat: 12, legs: 'cross', face: 1, h1: [28, -46], nod: -0.1, k: 0.86, breath: br(now) }); }); for (const [w, u] of [['hired', -66], ['bearer3', 96]]) person(w, x + u, 254, { face: 1, step: st + u + 2, h1: [8, -80], nod: 0.24, lean: 0.12 }); for (const [w, u] of [['man2', 352], ['widowp', -30]]) bowing(w, u, 256, 0.9, { face: u > 200 ? -1 : 1 }); });
  }
  /** 跪下给人洗脚 */
  function serve({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'night', lit: 1 });
    lens(v, 1, () => { box(258, f - 24, 46, 26, '#8a6442', 3); person('blind', 280, f + 2, { sit: 1, seat: 26, face: -1, breath: br(now, 2), nod: 0.14, h1: [16, -40] }); X.basin(236, f + 14, 1.15, now); const q = Math.sin(now * 2) * 3; person('zacchaeus', 176, f + 14, { sit: 1, seat: 20, legs: 'cross', face: 1, lean: 0.42, nod: 0.2, h1: [52 + q, -18], h2: [44 - q, -16], breath: br(now) }); X.towel(150, f + 16, 0.9); person('boy', 96, f + 6, { k: 0.72, face: 1, h1: [18, -56], breath: br(now, 5) }); S.jar(118, f + 8, 0.8); });
  }

  // ── 耶利哥 ──
  function jericho({ now, p, B }) {
    const v = cam(p, now), jx = p.jx, st = walks(p, B, 'jx', now, 6), hu = p.hush, sd = p.stand, t = p.touch, call = p.call; X.road(v, now, { time: 'day' });
    lens(v, 0.6, () => { for (let n = 0; n < 7; n++) { S.palm(-330 + n * 74, 214, 0.8 + RN[n] * 0.3, now); S.house(-300 + n * 62, 210, 0.7, 0, '#e0c79c', '#c2a878'); } });
    lens(v, 0.9, () => crowd(jx - 400, jx - 110, 236, 22, now, { k: 1.25, seed: 24, spread: 8, face: 1 }));
    lens(v, 1, () => {
      for (const [w, u, n] of [['peter', -46, 0], ['john', -82, 1], ['james', -116, 2], ['salome', -150, 3], ['levi', -184, 4]]) person(w, jx + u, 248 + (n % 2) * 4, { face: 1, step: st && st + n, breath: br(now, n), ...(n < 2 ? RIM : {}) });
      const tx = 268; X.jesus(lerp(jx, 222, sd), 250, now, { h: 106, lean: 0.06 + 0.22 * t, to: [tx - 13, 160], to2: [tx + 32, 158], grip: t, grip2: t });
      for (const [w, x, n] of [['blind', 300, 0], ['blind2', 340, 1]]) { const q = lerp(x, n ? 316 : tx, sd), h = call > 0.5 && sd < 0.3; if (sd > 0.04) person(w, q, 252 + n * 3, { sit: 1 - sd, seat: 22, face: -1, breath: br(now, n), h1: t > 0.4 ? [14, -48] : [lerp(28, 20, sd), -56], nod: -0.12, ...(sd > 0.5 ? RIM : {}) }); else sit(w, x, 260, -1, now, { h1: h ? [34, -62 + Math.sin(now * 4 + n * 2) * 5] : [28, -26], h2: h ? [22, -70 - Math.sin(now * 4 + n) * 4] : null, nod: h ? -0.24 : 0.06, lean: h ? 0.12 : 0 }); }
      X.basin(286, 272, 0.36); X.basin(326, 274, 0.36); limb([[352, 268], [404, 262]], '#8a5a34', 3);
      const a = 1 - sd; if (a > 0.05) for (const [w, x, n] of [['jairuswife', 214, 0], ['farmer', 240, 1]]) { const q = x - 120 * sd; person(w, q, 246, { face: hu > 0.4 ? 1 : -1, breath: br(now, n + 5), h1: hu > 0.4 ? (n ? [30, -72 + Math.sin(now * 5) * 4] : [17, -88]) : null, lean: 0.12 * hu }); }
    });
  }
  /** 第一眼：黑，慢慢亮开；白的路，往山上走的光 */
  function sight({ now, p }) {
    const v = cam(p, now), o = p.open, u = p.up; sky('day', v, now, { sun: [96, 24, 17], hills: ['#a5907c', '#94866a'], y: 178 });
    lens(v, 0.7, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 206 - 74 * Math.exp(-(((x - 300) / 190) ** 2))]); q.push([1900, 1100]); poly(q, '#c9b07c'); poly([[150, 300], [250, 300], [268, 222], [236, 196], [292, 168], [302, 140], [296, 140], [280, 166], [222, 194], [236, 224]], '#f7efdc'); });
    lens(v, 1, () => { flat(236, '#c9b36c'); poly([[110, 420], [300, 420], [250, 236], [196, 236]], '#f7efdc'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000; if (x > 90 && x < 310) continue; limb([[x, 250 + RN[n + 50] * 40], [x + 2, 241 + RN[n + 50] * 40]], '#8f9a4c', 2); oval(x + 6, 246 + RN[n + 50] * 40, 2.4, 2.4, n % 2 ? '#d9503f' : '#fbf5e6'); } });
    X.jesus(lerp(214, 226, u), lerp(262, 236, u), now, { h: lerp(110, 72, u), lean: 0.1 });
    const a = 1 - ramp(o, 0.05, 0.75); if (a > 0.01) { g.fillStyle = `rgba(6,4,12,${a})`; g.fillRect(-1600, -900, 3800, 2400); if (o > 0.02) glow(212, 150, 240 * o + 10, 0.9 * Math.sin(Math.PI * cl(o)), '255,244,214'); }
  }
  function follow({ now, p }) {
    const v = cam(p, now), x = p.x, m = x < 0.98 ? now * 7 : now * 3; X.road(v, now, { time: 'day', city: 1 });
    lens(v, 1, () => { X.jesus(lerp(230, 330, x), 250, now, { h: 106, lean: 0.14 }); [['peter', 0], ['john', -30], ['james', -60]].forEach(([w, u], n) => person(w, lerp(190, 286, x) + u, 250 + (n % 2) * 4, { face: 1, step: m + n, ...(n < 1 ? RIM : {}) })); X.basin(20, 268, 0.4); X.basin(52, 272, 0.4); limb([[66, 270], [112, 264]], '#8a5a34', 3); [['blind', 0], ['blind2', -38]].forEach(([w, u], n) => person(w, lerp(60, 186, ramp(x, 0, 0.95)) + u, 256 + n * 3, { face: 1, step: now * 8 + n, nod: -0.16, h1: [26, -62], lean: 0.12, ...RIM })); });
  }
  return { dawnMk: market, dayMk: market, lateMk: market, pot, vines, pay, coin, mutter, two, tell, city, hill, feet, mother, motherAns: mother, motherMad: mother, motherCall: mother, seats, seatsTwo: seats, litter, serve, jericho, sight, follow };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
