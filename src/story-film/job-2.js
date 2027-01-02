// 《约伯记》第 2 章，「讲成故事」的写法：天上第二次对话；毒疮、灰堆、一块碎瓦片；妻子问一句，他答一句；三个朋友从三个地方来，远远看见认不出是他，陪他坐了七天七夜。
// 毒疮不画，只画他坐在灰里、拿着瓦片。撒旦到「没有用嘴唇犯罪」那一刻散掉，后面再也不出现。约伯、天上、院子在 job-stage.js；三个朋友、灰堆在这里，第 42 章从这里拿。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { jobStage } from './job-stage.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, far: '#94603d', ...more });
/** 三个朋友（和第 3–41 章那三点光同色：以利法橙、比勒达青、琐法淡紫）、约伯的妻子、路人 */
export const FRIENDFOLK = {
  eliphaz: P('#a86f48', '#efe9dd', '#d08a45', '#a5682f', '#5a3a2a', { beard: '#efe9dd', wrap: '#f3e4c4', band: '#a5682f' }),
  bildad: P('#a26a44', '#6a5a50', '#3f908a', '#2d6d69', '#e9c27a', { beard: '#6a5a50', turban: '#d5e8de' }),
  zophar: P('#ad7449', '#2a1c1a', '#9079b8', '#6e5a94', '#f0d9a0', { beard: '#2a1c1a', trim: 1, short: 1 }),
  jobwife: P('#b07850', '#4a3a36', '#6d7ea6', '#526186', '#e8dcc0', { wrap: '#d3dbea', band: '#526186' }),
  walker: P('#a26a44', '#2a1c1a', '#a8895c', '#836a44', '#5a3a2a', { wrap: '#e0d3b4', band: '#836a44' }), walker2: P('#ad7449', '#3a2622', '#7c8a6c', '#5f6d52', '#d9b27a', { turban: '#e6dcc4', beard: '#3a2622', trim: 1 }),
};
export const FRIENDS = ['eliphaz', 'bildad', 'zophar'];

/** 约伯的布景，再加上灰堆、瓦片、撕了外袍的朋友。第 2、42 章共用 */
export function ashStage(K, MORE = {}) {
  const S = jobStage(K, { ...FRIENDFOLK, ...MORE }), { g } = K, { poly, limb, box, oval, fade, put, lens, wash, sky, ground, man, house, smoke, stars } = S;
  /** 灰堆：顶在 (x, y)，半宽 w，高 h；里面有破罐子和烧剩的柴 */
  const heap = (x, y, w = 118, h = 40, now = 0) => {
    const T = (u) => y + h * (1 - Math.cos(Math.abs(u) * Math.PI / 2)) + Math.sin(u * 9) * 2, q = []; for (let u = -1; u <= 1.001; u += 0.08) q.push([x + u * w, T(u)]);
    oval(x, y + h + 1, w * 1.1, 6, 'rgba(40,30,40,.22)'); poly([...q, [x + w, y + h + 3], [x - w, y + h + 3]], '#96929a'); poly([...q.slice(13), [x + w, y + h + 3], [x + w * 0.1, y + h + 3], [x + w * 0.2, y + h * 0.5]], '#837f89');
    for (let n = 0; n < 44; n++) { const u = (RN[n + 210] - 0.5) * 1.8, t = T(u); oval(x + u * w, lerp(t + 3, y + h, RN[n + 260]), 3 + RN[n + 300] * 6, 1.4 + RN[n + 300] * 1.4, n % 3 ? 'rgba(190,186,192,.55)' : 'rgba(84,78,90,.4)'); }
    for (const [u, d, c] of [[-0.62, 8, '#b0623c'], [0.5, 9, '#a5583a'], [0.78, 7, '#c2713f'], [-0.34, 20, '#8f4a2a']]) put(x + u * w, T(u) + d, 1, () => poly([[-7, 1], [-4, -6], [3, -5], [7, 2]], c), u * 2);
    for (const [u, d] of [[-0.8, 5], [0.3, 17], [0.66, 14]]) limb([[x + u * w - 9, T(u) + d], [x + u * w + 9, T(u) + d - 4]], '#4a4048', 3);
    if (now) smoke(x + w * 0.62, y + h * 0.6, 66, now, 0.12, '214,210,216', 0.55);
  };
  /** 手里的瓦片 */
  const sherd = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-7, 3], [-5, -6], [3, -8], [8, -1], [4, 5]], '#b8643c'); limb([[-4, -4], [4, -5.4]], '#e0a074', 1.4); }, rot);
  /** 坐在灰堆顶上的约伯，手里一块瓦片。scrape 1 在刮；up 抬起头多少；empty 手里没有瓦片 */
  const ashJob = (x, y, now, { face = 1, k = 1, scrape = 0, up = 0, empty = 0, ...o } = {}) => {
    const w = Math.sin(now * 2.4) * 0.5 + 0.5, h1 = o.h1 ?? (scrape ? [lerp(12, 23, w), lerp(-35, -25, w)] : [21, -15]);
    S.torn(x, y, { sit: 1, seat: 9, legs: 'cross', face, k, lean: lerp(0.26, 0.04, up), nod: lerp(0.4, -0.12, up), breath: Math.sin(now * 1.2) * 0.5, h2: scrape ? [27, -20] : [15, -13], ...o, h1 }); if (!empty) sherd(x + face * k * (h1[0] + 4), y + k * (h1[1] - 1), 0.85 * k, 0.5 * face);
  };
  /** 朋友：tear 外袍撕开多少，grey 头上身上有多少灰土。其余同 person */
  const mourner = (who, x, y, { tear = 1, grey = 1, ...o } = {}) => {
    const { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, breath = 0 } = o; man(who, x, y, o);
    put(x, y, k, () => {
      const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], nx = Math.cos(lean), ny = Math.sin(lean), at = (u, w) => [lerp(hip[0], sh[0], u) + nx * w, lerp(hip[1], sh[1], u) + ny * w];
      if (tear > 0.03) { const b = lerp(0.95, 0.22, tear); poly([at(1.06, 0), at(0.8, 1.6), at((b + 0.8) / 2, 0.4), at(b, 4), at((b + 0.8) / 2, 4 + 4 * tear), at(0.84, 4 + 5 * tear), at(1.06, 6)], '#e6d8ba'); limb([at(1.06, 0), at(0.8, 1.6), at((b + 0.8) / 2, 0.4), at(b, 4)], 'rgba(60,34,40,.5)', 1.6); }
      if (grey > 0.03) { const a = lean * 0.55 + nod, hd = [sh[0] + Math.sin(a) * 15, sh[1] - Math.cos(a) * 15]; for (let n = 0; n < 11; n++) oval(hd[0] - 9 + RN[n + 90] * 17, hd[1] - 12 + RN[n + 130] * 8, 1.7, 1.1, `rgba(206,200,200,${0.7 * grey})`); for (let n = 0; n < 9; n++) { const [px, py] = at(0.15 + RN[n + 50] * 0.85, (RN[n + 70] - 0.5) * 18); oval(px, py, 2, 1.2, `rgba(206,200,200,${0.5 * grey})`); } }
    }, 0, face);
  };
  /** 一天里的光：d 的小数 0 日出 → 0.5 日落 → 1 */
  const hour = (d) => { const f = ((d % 1) + 1) % 1, q = Math.sin(f * TAU); return { f, day: cl(q * 2.6 + 0.5), low: cl(1 - Math.abs(q) * 2.6) }; };
  const daysky = (d, v, now) => {
    const { f, day, low } = hour(d), hills = ['#a79a98', '#8d8288']; sky('day', v, now, { sun: null, hills, y: 206 }); if (f < 0.52) lens(v, 0.14, () => { const x = lerp(20, 390, f * 2), y = 176 - Math.sin(f * TAU) * 150; S.glow(x, y, 90, 0.6, '255,226,160'); oval(x, y, 13, 13, '#ffeebd'); });
    fade(low, () => sky(f > 0.25 && f < 0.75 ? 'dusk' : 'dawn', v, now, { sun: null, hills: ['#7a5a76', '#5f4866'], y: 206 })); fade((1 - day) * (1 - low * 0.6), () => sky('night', v, now, { sun: null, hills: ['#2c3260', '#262a52'], y: 206 })); return 1 - day;
  };
  /** 灰堆在村外：左边远处几座房子，中间一堆灰。d 是钟点；里面的人由 f 画 */
  const outside = (v, now, d, f, { hx = 210, hy = 206, w = 118, h = 40 } = {}) => {
    const n = daysky(d, v, now); lens(v, 1, () => { ground(212, '#b89a78', 'rgba(90,64,44,.2)', 50); for (const [x, y, k] of [[-120, 216, 0.7], [-62, 214, 0.6], [-20, 217, 0.66], [30, 214, 0.52]]) house(x, y, k, 0.8 * n); S.palm(62, 215, 0.42, now); poly([[-900, 224], [40, 222], [430, 226], [1300, 222], [1300, 230], [430, 234], [40, 229], [-900, 233]], '#d3b88f'); heap(hx, hy, w, h, now); });
    S.dark(0.5 * n, '18,20,58'); lens(v, 1, () => f(n)); S.dark(0.16 * n, '18,20,58');
  };
  /** 风里的灰，从左往右 */
  const ashes = (now, a = 1, y0 = 90, h = 150) => { for (let n = 0; n < 60; n++) { const u = (((now * (0.1 + RN[n] * 0.12) + RN[n + 100]) % 1) + 1) % 1; oval(-140 + u * 700, y0 + RN[n + 200] * h - Math.sin(u * 6 + n) * 16, 1.4 + RN[n + 300] * 1.6, 1 + RN[n + 300], `rgba(222,218,222,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  return { ...S, stars, heap, sherd, ashJob, mourner, hour, daysky, outside, ashes, box, wash };
}

const C0 = { cx: 200, cy: 150, z: 1 }, at = (cx, cy, z, o) => ({ cx, cy, z, ...o });
const HEAVEN = { ...C0, gap: 0, light: 1, sx: 268, sy: 156, sa: 1 };
const START = {
  home: C0, heaven: { ...at(200, 150, 0.9), gap: 0, light: 0.6, sx: 560, sy: 130, sa: 0 }, heaven2: HEAVEN, heaven3: { ...HEAVEN, sx: 250, gap: 0.7 }, heaven4: { ...HEAVEN, sx: 262 }, heaven5: { ...HEAVEN, sx: 262, gap: 0.5 },
  pass: C0, hold: at(200, 150, 0.85), barter: C0, giveall: at(196, 180, 1.35), sweep: C0, life: at(200, 170, 0.95),
  bed: C0, scan: at(196, 238, 2.6), walk: at(150, 170, 1.1), ash: { ...C0, down: 0 }, scrape: at(204, 180, 1.4), bypass: at(210, 176, 1.3),
  wife: { ...at(160, 170, 1), x: -60 }, stand: { ...at(170, 176, 1.2), x: 128, wind: 0 }, answer: at(214, 176, 1.3), palms: C0, quiet: at(190, 176, 1.3), noword: at(230, 160, 1.1),
  news: C0, eli: C0, bil: C0, zop: C0, meet: C0, road: C0, far: { ...at(180, 150, 1), n: 0 }, once: C0, near: { ...at(150, 160, 0.95), w: 0 }, weep: at(140, 180, 1.3), grieve: at(150, 176, 1.2),
  settle: at(180, 170, 1), days1: C0, days: C0, fire5: at(200, 170, 1), zmouth: at(290, 190, 1.5), hush: at(210, 170, 1), alone: at(210, 170, 1.3), dawn7: C0, last: at(212, 180, 1.7),
};
export const BEATS = chain(START, [
  ['天亮了，约伯推开门', 'home', 9, at(206, 156, 1.12)],
  ['上帝的众子又来站在耶和华面前', 'heaven', 8, at(200, 142, 1, { light: 1 })],
  ['撒旦也来了', 'heaven', 7, at(236, 146, 1.4, { sx: 268, sy: 156, sa: 1 })],
  ['来来回回地走了一趟', 'pass', 9, at(200, 158, 1)],
  ['你留意过我的仆人约伯没有', 'heaven2', 9, at(202, 172, 1, { gap: 1 })],
  ['下面这一句，上一次没有', 'hold', 9, at(200, 164, 1.45)],
  ['「皮换皮！」撒旦说', 'barter', 8, at(200, 184, 1.4)],
  ['人为了自己的命', 'giveall', 9, at(196, 172, 1.12)],
  ['牛羊没有了，儿女没有了', 'heaven3', 8, at(200, 230, 2.7, { gap: 1 })],
  ['碰一碰他的骨头和他的肉', 'heaven4', 7, at(262, 146, 1.9, { sa: 1 })],
  ['约伯正拿着扫帚', 'sweep', 8, at(190, 190, 1.5)],
  ['你看，他在你手里', 'life', 10, at(200, 186, 1.6)],
  ['为什么又这样回答', 'heaven5', 7, at(204, 140, 0.88, { gap: 0 })],
  ['撒旦就从耶和华面前出去了', 'heaven5', 7, at(204, 182, 1.12, { gap: 0.9, sx: 206, sy: 262, sa: 0.85 })],
  ['那天夜里，约伯疼醒了', 'bed', 8, at(204, 172, 1.25)],
  ['毒疮从脚掌一直长到头顶', 'scan', 8, at(186, 182, 2.3)],
  ['天一亮，他就出了门', 'walk', 9, at(226, 178, 1.2)],
  ['他走到灰堆那里，坐了下来', 'ash', 8, at(210, 172, 1.2, { down: 1 })],
  ['灰里有一块碎瓦片', 'scrape', 8, at(218, 180, 2.7)],
  ['从前他坐在门口', 'bypass', 9, at(206, 158, 0.92)],
  ['他的妻子来了', 'wife', 8, at(170, 172, 1.15, { x: 116 })],
  ['她在灰堆前面站了很久', 'stand', 7, at(180, 176, 1.05)],
  ['你还牢牢守着你的纯全吗', 'stand', 7, at(134, 178, 2)],
  ['风把灰吹起来', 'stand', 7, at(178, 164, 1.2, { wind: 1 })],
  ['约伯抬起头看着她', 'answer', 7, at(206, 170, 2.3)],
  ['好处，我们从上帝手里接受', 'palms', 9, at(200, 150, 1.12)],
  ['她没有再说话。约伯也没有', 'quiet', 7, at(196, 150, 0.8)],
  ['撒旦说过，他一定会咒骂', 'noword', 9, at(222, 164, 1.25)],
  ['约伯的事，跟着骆驼队', 'news', 8, at(206, 160, 1.1)],
  ['以利法听见了', 'eli', 8, at(222, 172, 1.2)],
  ['比勒达听见了', 'bil', 8, at(204, 172, 1.3)],
  ['琐法听见了', 'zop', 8, at(206, 176, 1.35)],
  ['三个人从三个地方来', 'meet', 8, at(200, 178, 1.2)],
  ['一路上，他们商量着', 'road', 8, at(204, 172, 1.25)],
  ['快到了。远处有一堆灰', 'far', 8, at(200, 150, 1.05)],
  ['他们记得的约伯', 'once', 8, at(168, 180, 1.45)],
  ['那个人光着头，袍子是破的', 'far', 8, at(338, 186, 4.4, { n: 1 })],
  ['又走近了几步', 'near', 7, at(182, 172, 1.12, { w: 1 })],
  ['三个人「放声大哭」', 'weep', 7, at(108, 182, 1.9)],
  ['他们各人撕裂外袍', 'grieve', 10, at(142, 166, 1.35)],
  ['路上商量好的那些话', 'settle', 9, at(208, 176, 1.12)],
  ['第一天，太阳落下去了', 'days1', 8, at(210, 154, 0.9)],
  ['第二天，第三天，第四天', 'days', 11, at(210, 172, 1.18)],
  ['夜里冷。比勒达起来', 'fire5', 9, at(262, 194, 1.7)],
  ['第五天夜里，琐法张了张嘴', 'zmouth', 7, at(334, 186, 2.5)],
  ['没有一个人对他说一句话', 'hush', 9, at(206, 118, 0.6)],
  ['天上说过的那些话', 'alone', 8, at(212, 170, 2.2)],
  ['第七个夜晚过去了', 'dawn7', 9, at(206, 160, 1)],
  ['约伯放下瓦片，抬起了头', 'last', 12, at(214, 172, 2.4)],
]);

const sets = (K) => {
  const { g } = K, S = ashStage(K);
  const { slow, man, dark, ground, torn, ox, dot, smoke, yard, heavens, veilclouds, host, foe, hall, person, poly, limb, box, oval, glow, fade, put, wash, lens, sky, ridge, tent, house, palm, bush, rock, sheep, camel, donkey, jar, altar, staff, blaze, well, stars, heap, sherd, ashJob, mourner, outside, ashes } = S;
  const br = (now, o = 0) => Math.sin(now * 1.2 + o) * 0.5;
  const broom = (x, y, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -52]], '#8a5a34', 3); poly([[-4, -16], [4, -16], [10, 3], [-10, 3]], '#c9a45e'); for (let n = 0; n < 4; n++) limb([[-3 + n * 2, -14], [-8 + n * 5.4, 2]], '#94743a', 1.2); limb([[-5, -14], [5, -14]], '#6b4530', 2.4); }, rot);
  const coldash = (x, y) => { poly([[x - 26, y], [x - 12, y - 8], [x + 6, y - 6], [x + 24, y]], '#8f8f96'); poly([[x - 12, y - 8], [x + 6, y - 6], [x + 4, y - 1], [x - 16, y - 1]], '#a9a9b0'); };
  /** 坛前扫灰的约伯 */
  const sweeper = (x, y, now, k = 1) => { const w = Math.sin(now * 1.7) * 9; torn(x, y, { k, lean: 0.3, nod: 0.3, h1: [30 + w * 0.5, -44], h2: [26 + w * 0.5, -58], breath: br(now) }); put(x, y, k, () => broom(34 + w, 0, 0.16 - w * 0.012)); };
  /** 云缝里往下看：空了的山坡，冷了的坛，约伯一个人 */
  const below = (now) => { box(40, 170, 330, 130, '#a8a294'); poly([[40, 236], [110, 214], [190, 224], [270, 206], [370, 226], [370, 320], [40, 320]], '#a09a80'); poly([[40, 262], [130, 246], [230, 254], [370, 240], [370, 320], [40, 320]], '#8f8a72'); for (let n = 0; n < 34; n++) oval(70 + RN[n] * 270, 224 + RN[n + 50] * 44, 2.4, 1, 'rgba(60,46,42,.35)'); house(118, 230, 0.3); hall(300, 218, 0.13, { fall: 1 }); altar(214, 252, 0.4, now, 0); sweeper(186, 253, now, 0.37); };
  const sky3 = ({ now, p, s }) => { const v = slow(p, now, s); heavens(v, now, { light: p.light, gap: p.gap, lamb: () => below(now) }); lens(v, 1, () => { host(now); foe(p.sx + Math.sin(now * 0.6) * 9, p.sy + Math.sin(now * 0.9) * 4, lerp(1.15, 0.62, cl((p.sy - 180) / 80)), now, p.sa, p.sy > 180 ? 0.1 : 0.35); }); if (p.z < 1.8) veilclouds(v, now); };
  const wife = (x, y, now, o = {}) => man('jobwife', x, y, { breath: br(now, 2), ...o });

  /** 妻子和灰堆上的约伯 */
  const pair = ({ now, p, s, B }) => {
    const v = slow(p, now, s), m = B.set, walking = m === 'wife' && p.x < 114; outside(v, now, m === 'quiet' ? 0.4 : 0.32, () => {
      const wx = m === 'wife' ? p.x : 116, talk = m === 'stand' && p.z > 1.7;
      ashJob(226, 208, now, { face: -1, scrape: m === 'wife' || (m === 'stand' && !p.wind), up: m === 'answer' ? ramp(s, 0.2, 1.6) : 0, ...(m === 'answer' ? { h1: [24, -34 + Math.sin(now * 1.6) * 3] } : {}) });
      wife(wx, 246, now, walking ? { step: now * 5, h1: [12, -46], h2: [16, -48] } : talk ? { lean: 0.12, h1: [28, -60 + Math.sin(now * 2) * 3], h2: [18, -44] } : { nod: m === 'quiet' ? 0.34 : 0.14, h1: [10, -44], h2: [13, -46] });
      if (m === 'stand' && p.wind > 0.02) ashes(now * 1.6, p.wind, 90, 150); if (m === 'quiet') ashes(now, 0.4, 150, 90);
    });
  };

  /** 三个朋友骑来的牲口歇在后面 */
  const beasts = (now) => { camel(18, 232, 0.72, now, { load: 1 }); donkey(-34, 236, 0.8, now, { load: 1 }); };
  const near = ({ now, p, s, B }) => {
    const v = slow(p, now, s), m = B.set, w = m === 'near' ? p.w : 1, go = w < 0.99; outside(v, now, 0.36, () => {
      beasts(now); ashJob(288, 210, now, { scrape: 1, k: 0.98 });
      const T = m === 'grieve' ? ramp(s, 0.4, 2) : 0;
      FRIENDS.forEach((f, n) => {
        const x = [58, 106, 154][n] - (1 - w) * 90, y = [248, 243, 250][n], c = s - 2.4 - n * 0.35, u = c > 0 ? (c % 2.6) / 2.6 : -1, up = m === 'grieve' && c > 0 ? Math.sin(Math.PI * cl(u * 1.7)) : 0;
        const o = go ? { step: now * 5 + n, h1: [16, -50] } : m === 'weep' ? { lean: [0.34, 0.2, 0.3][n], nod: 0.5, h1: [19 + Math.sin(now * 5 + n), -73], h2: [21, -68], breath: Math.sin(now * 4.4 + n) * 1.4 } : m === 'grieve' ? (c < 0 ? { h1: [lerp(8, 20, T), -72], h2: [lerp(7, -9, T), -70], nod: 0.1 } : { h1: [lerp(24, 15, up), lerp(-26, -112, up)], h2: [lerp(20, 4, up), lerp(-24, -113, up)], lean: lerp(0.34, -0.04, up), nod: lerp(0.3, -0.2, up) }) : { h1: n === 1 ? [30, -70] : [13, -58], lean: 0.12 };
        mourner(f, x, y, { tear: T, grey: m === 'grieve' ? ramp(s, 3.4, 7) : 0, breath: br(now, n), ...o });
        if (m === 'grieve' && c > 0) for (let i = 0; i < 26; i++) { const q = cl((u - 0.24) * 1.5), a = Math.sin(Math.PI * q); if (q > 0) oval(x + 8 + (RN[i + n * 20] - 0.5) * 46 * (0.4 + q), y - 112 - Math.sin(Math.PI * cl(q * 1.15)) * (16 + RN[i + 340] * 22) + q * q * 66, 1.5 + RN[i] * 1.5, 1.2 + RN[i] * 0.9, `rgba(216,186,146,${a})`); }
      });
    }, { hx: 288, hy: 208, w: 96, h: 38 });
  };

  /** 四个人坐着：以利法在左，比勒达、琐法在右，中间一小堆火 */
  const vigil = (v, now, d, { job = {}, fire = 1, bil = null, zop = {}, eli = {}, grey = 1, ash = 0 } = {}) => outside(v, now, d, (n) => {
    ashJob(210, 208, now, { up: 0, ...job }); mourner('eliphaz', 92, 250, { sit: 1, seat: 9, legs: 'cross', nod: 0.24, lean: 0.14, h1: [18, -14], grey, breath: br(now, 1), ...eli });
    mourner('zophar', 352, 248, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.2, lean: 0.12, h1: [18, -14], grey, breath: br(now, 3), ...zop }); if (!bil) mourner('bildad', 302, 256, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.26, lean: 0.16, h1: [18, -14], grey, breath: br(now, 2) });
    if (fire > 0.02) { for (const q of [-9, 0, 8]) limb([[250 + q - 9, 264], [250 + q + 9, 261]], '#5d3b28', 4); const h = 24 * fire * (0.15 + 0.85 * n); if (h > 5) blaze(250, 262, 22, h, now); else smoke(250, 260, 46, now, 0.2, '220,214,214', 0.4); } bil?.(); if (ash) ashes(now * 1.5, ash, 100, 160);
  });

  return {
    heaven: sky3, heaven2: sky3, heaven3: sky3, heaven4: sky3, heaven5: sky3, wife: pair, stand: pair, answer: pair, quiet: pair, near, weep: near, grieve: near,
    /** 清早推开门，望着小山上塌了的房子 */
    home({ now, p, s }) { const v = slow(p, now, s), w = ramp(s, 0, 2); sky('dawn', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { yard(now, { son: 2 }); torn(lerp(92, 134, w), 243, { step: w < 0.98 ? s * 5 : null, h1: w < 0.98 ? [14, -50] : null, nod: w < 0.98 ? 0.1 : -0.04, breath: br(now) }); }); dark(0.12, '40,30,60'); },
    /** 影子从地上过去：帐篷、水井、塌了的房子 */
    pass({ now, p, s }) {
      const v = slow(p, now, s), x = -30 + (s / 9) * 440 + Math.sin(now) * 8, y = 138 + Math.sin(now * 0.8) * 7; sky('dusk', v, now, { sun: null, hills: ['#55486c', '#483e60'], y: 196 }); dark(0.3, '24,26,60');
      lens(v, 1, () => { ground(210, '#6d5e68', 'rgba(30,22,44,.25)'); [[20, 226, 0.6], [92, 232, 0.75]].forEach(([a, b, k]) => tent(a, b, k, 0.9 * ramp(Math.abs(a - x), 34, 90))); well(180, 246, 0.8); hall(316, 236, 0.62, { fall: 1 }); palm(236, 230, 0.8, now); oval(x, 252, 86, 10, 'rgba(26,32,58,.45)'); foe(x, y, 1.15, now, 1, 0.7); });
    },
    /** 什么都没有了的约伯，还站在从前举手的那块高地上 */
    hold({ now, p, s }) {
      const v = slow(p, now, s); wash(['#4a4f70', '#8d7f94', '#d3b0a0', '#ecd0a8']); lens(v, 0.4, () => { ridge(208, 28, '#80708a', 0.011, 1); ridge(218, 16, '#6d6078', 0.017, 4); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 330], [-100, 292], [70, 246], [150, 236], [262, 236], [350, 254], [560, 300], [1900, 340], [1900, 900]], '#6f6358'); for (let n = 0; n < 16; n++) oval(60 + RN[n] * 290, 250 + RN[n + 20] * 40, 13, 2, 'rgba(50,34,40,.22)'); rock(120, 243, 0.8, '#8a7a6c', '#6b5e54'); limb([[300, 252], [296, 236], [288, 228]], '#5a4a44', 3); limb([[296, 238], [304, 226]], '#5a4a44', 2.4);
        for (let n = 0; n < 5; n++) { const q = []; for (let i = 0; i <= 6; i++) q.push([188 - i * 7, 200 + n * 6 + Math.sin(now * 5 + i * 0.9 + n) * i * 0.8]); limb(q, n % 2 ? '#682b25' : '#8c3f33', 5 - n * 0.5); }
        torn(200, 240, { nod: -0.26, h1: [24, -94 + Math.sin(now * 0.8)], h2: [14, -98], breath: br(now) }); });
      for (let n = 0; n < 22; n++) { const u = (((now * 0.7 + RN[n]) % 1) + 1) % 1, y = 60 + RN[n + 30] * 200; limb([[460 - u * 560, y], [430 - u * 560, y + 2]], `rgba(255,236,214,${0.4 * Math.sin(Math.PI * u)})`, 1.6); }
    },
    /** 两个人拿皮子换皮子 */
    barter({ now, p, s }) {
      const v = slow(p, now, s), u = ramp(s, 1.4, 4.4), hide = (x, y, c, d) => put(x, y, 1, () => { const w = Math.sin(now * 1.6 + x * 0.02); poly([[-20, -18], [-10, -14], [0, -17], [10, -14], [20, -18], [17, -4], [23, 18 + w], [12, 16], [2, 28 + w], [-9, 16], [-21, 19 - w], [-16, -3]], c); poly([[-8, -6], [6, -8], [8, 8], [-4, 10]], d); });
      sky('day', v, now, { sun: null, hills: ['#b0a48c', '#9a9270'], y: 202 }); lens(v, 1, () => { ground(214, '#c4a274'); house(-60, 226, 1.8); house(380, 228, 1.7); tent(300, 224, 0.8, 0, '#8a5a3c', '#6d4430'); const a = lerp(20, 32, Math.sin(Math.PI * u)); man('east2', 146, 246, { h1: [a, -62], h2: [a - 6, -58], breath: br(now) }); man('east3', 254, 246, { face: -1, h1: [a, -62], h2: [a - 6, -58], breath: br(now, 2) }); hide(lerp(178, 222, u), 200 - Math.sin(Math.PI * u) * 11, '#a8683c', '#c08a5c'); hide(lerp(222, 178, u), 200 + Math.sin(Math.PI * u) * 11, '#e4d8c0', '#cdbfa2'); });
    },
    /** 一样一样都推出去，最后只剩他自己 */
    giveall({ now, p, s }) {
      const v = slow(p, now, s), items = [[() => jar(0, 0, 1), 0], [() => { box(-14, -20, 28, 20, '#c9a45e', 5); limb([[-8, -20], [8, -20]], '#7a5236', 3); }, 0.9], [() => sheep(0, 0, 1, now), 1.8], [() => { box(-17, -18, 34, 18, '#8a5a38', 2); box(-17, -18, 34, 5, '#d9b060', 1); }, 2.7], [() => camel(0, -2, 0.9, now, { load: 1, go: s < 7 ? 1 : 0 }), 3.6]];
      sky('dusk', v, now, { sun: null, hills: ['#7a4f6e', '#5f4262'], y: 202 }); lens(v, 1, () => { ground(214, '#8a6a66', 'rgba(40,20,44,.22)'); items.forEach(([f, t], n) => { const u = ramp(s, 0.5 + t, 2.7 + t); put(lerp([70, 100, 40, 126, 10][n], [282, 312, 344, 374, 440][n], u), [250, 256, 252, 262, 246][n], 1, f); }); const push = s < 6.2; man('east2', push ? 168 + Math.sin(now * 2.2) * 8 : 168, 248, push ? { lean: 0.24, h1: [34, -46], h2: [30, -40], step: now * 2.2 } : { h1: [12, -62], h2: [9, -58], nod: 0.1, breath: br(now) }); });
    },
    /** 约伯把坛上的冷灰扫到一起 */
    sweep({ now, p, s }) { const v = slow(p, now, s); wash(['#6b7080', '#94928f', '#b8a898']); lens(v, 0.28, () => ridge(196, 26, '#85828a', 0.011, 1)); lens(v, 0.45, () => ridge(206, 15, '#7b7678', 0.017, 4)); lens(v, 1, () => { ground(214, '#93836f', 'rgba(60,46,44,.2)'); house(20, 228, 1.4); altar(246, 240, 1.4, now, 0); coldash(246, 193); coldash(212, 248); oval(lerp(420, 250, s / 8), 250, 110, 16, 'rgba(40,48,78,.28)'); sweeper(156, 246, now); for (let n = 0; n < 9; n++) { const u = (((now * 0.3 + n / 9) % 1) + 1) % 1; oval(196 + u * 60, 244 - Math.sin(u * 3) * 22, 1.8, 1.2, `rgba(220,218,224,${0.7 * (1 - u)})`); } }); },
    /** 围着他的光一点一点灭掉，胸口那一点留着 */
    life({ now, p, s }) {
      const v = slow(p, now, s); wash(['#171b38', '#262a50', '#3a3a62']); lens(v, 0.4, () => ridge(196, 24, '#232748', 0.012, 2));
      lens(v, 1, () => { ground(212, '#2f3154', 'rgba(14,14,36,.3)'); for (let b = 0; b < 2; b++) { for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, si = Math.sin(t); if (b ? si < 0 : si >= 0) continue; const on = 1 - ramp(s, 1.4 + ((n * 7) % 20) * 0.26, 2.2 + ((n * 7) % 20) * 0.26), x = 200 + Math.cos(t) * 66, y = 242 + si * 17; if (on > 0.02) glow(x, y - 4, 20, 0.55 * on, '255,222,140'); oval(x, y, 2.6, 2.2, on > 0.02 ? `rgba(255,240,186,${0.3 + 0.7 * on})` : 'rgba(120,124,160,.5)'); }
          if (!b) { foe(296 - 40 * ramp(s, 1, 7) + Math.sin(now * 0.6) * 5, 158, 0.9, now, 1, 0.2); torn(200, 244, { nod: 0.24, h1: [13, -68], h2: [10, -62], breath: br(now) }); const q = 1 + 0.12 * Math.sin(now * 2.4); glow(207, 172, 46 * q, 1, '255,206,120'); oval(207, 172, 4.4 * q, 5.2 * q, '#fff0c0'); } } });
    },
    /** 夜里，屋里的床沿 */
    bed({ now, p, s }) { this.room(slow(p, now, s), now, lerp(-0.75, 0.42, ramp(s, 0.5, 2.1)), s); },
    scan({ now, p, s }) { this.room(slow(p, now, 0), now, 0.42, 9); },
    room(v, now, lean, s) {
      wash(['#1c1c38', '#2b2944', '#38324c']); lens(v, 1, () => { box(-1600, 20, 3600, 200, '#3f3a58'); for (let n = 0; n < 40; n++) box(-300 + RN[n] * 1000, 40 + RN[n + 60] * 160, 22, 4, 'rgba(20,18,44,.28)', 2); box(-1600, 212, 3600, 900, '#322d48'); box(262, 74, 62, 62, '#1b2348', 2); oval(300, 96, 10, 10, '#f1ecd8'); for (let n = 0; n < 7; n++) oval(268 + RN[n + 4] * 50, 80 + RN[n + 14] * 48, 0.9, 0.9, '#dfe4ff'); foe(292 + s * 9, 104, 0.5, now, 0.9 * cl(1 - s / 3)); limb([[262, 74], [324, 74], [324, 136], [262, 136], [262, 74]], '#5a4a52', 5);
        poly([[266, 138], [320, 138], [236, 262], [130, 262]], 'rgba(190,204,246,.13)'); box(96, 226, 122, 10, '#6b4a3c', 2); for (const x of [102, 206]) box(x, 234, 7, 18, '#573a30'); box(98, 219, 116, 8, '#a7927c', 3); box(98, 214, 24, 7, '#c9b79c', 3); jar(56, 252, 1, '#8a5238');
        torn(176, 250, { sit: 1, seat: 31, lean, nod: 0.2, h1: lean > 0 ? [24, -26 + Math.sin(now * 1.4) * 3] : [14, -46], h2: lean > 0 ? [9, -52] : [6, -44], breath: Math.sin(now * 2.2) }); });
      dark(0.12, '14,16,46');
    },
    /** 清早一个人往村外走 */
    walk({ now, p, s, B }) { const v = slow(p, now, s), go = s < B.dur - 0.4, x = 60 + Math.min(s, B.dur - 0.4) * 19; S.daysky(0.03, v, now); lens(v, 1, () => { ground(212, '#a58a76', 'rgba(70,48,50,.2)', 50); for (const [x0, y, k] of [[-150, 226, 1.5], [-60, 224, 1.3], [20, 228, 1.5]]) house(x0, y, k); palm(76, 226, 0.9, now); poly([[-900, 244], [120, 242], [420, 230], [1300, 226], [1300, 238], [420, 244], [120, 262], [-900, 264]], '#cbae8e'); heap(372, 204, 80, 28, now); torn(x, 252 - s * 0.7, { lean: 0.16, nod: 0.3, step: go ? now * 3 : null, h1: [21, -56] }); staff(x + 23, 252 - s * 0.7, 74); }); },
    /** 走上灰堆，坐下 */
    ash({ now, p, s }) { const v = slow(p, now, s); outside(v, now, 0.09, () => { const u = p.down; if (u < 0.45) torn(lerp(110, 206, u / 0.45), lerp(248, 210, u / 0.45), { step: now * 4, lean: 0.2, nod: 0.3 }); else ashJob(210, 208, now, { empty: 1, lean: lerp(0.5, 0.26, (u - 0.45) / 0.55) }); }); },
    scrape({ now, p, s }) { const v = slow(p, now, s); outside(v, now, 0.16, () => { const u = ramp(s, 0.6, 2); if (u < 0.98) { ashJob(210, 208, now, { empty: u < 0.45, lean: 0.4, h1: [lerp(34, 22, cl(u * 2 - 1)), lerp(-1, -26, cl(u * 2 - 1))] }); if (u < 0.45) sherd(247, 208, 0.85, 0.5); } else ashJob(210, 208, now, { scrape: 1 }); }); },
    /** 过路的人绕开走 */
    bypass({ now, p, s, B }) { const v = slow(p, now, s); outside(v, now, 0.24, () => { ashJob(210, 208, now, { scrape: 1 }); const go = Math.min(s, B.dur); [['walker', 372, 1], ['walker2', 402, 0], ['hand2', 24, 2]].forEach(([w, x0, n]) => { const L = n < 2, u = go / B.dur, x = L ? x0 - u * 300 : x0 + u * 310, y = 262 + Math.sin(Math.PI * cl(u * 1.05)) * 26 + n * 3; if (L) man(w, x, y, { face: -1, k: 0.8, step: now * 4.4 + n, nod: -0.05, h1: n ? [16, -72] : null }); else man(w, x, y + 5, { k: 0.82, step: now * 4.4 + n }); }); }); },
    /** 两只手，一只接住谷粒，一只接住灰 */
    palms({ now, p, s }) {
      const v = slow(p, now, s); wash(['#fff1c8', '#e3bf9c', '#9a7a94', '#4c4468'], -160, 260); lens(v, 1, () => {
        glow(200, -60, 260, 0.8, '255,246,214'); for (let n = 0; n < 6; n++) { const a = -0.4 + n * 0.16; poly([[200 + a * 60, -200], [200 + a * 520 - 12, 300], [200 + a * 520 + 14, 300]], 'rgba(255,244,210,.07)'); }
        const half = ramp(s, 2.6, 4); for (const m of [-1, 1]) { const x = 200 + m * 62, y = 196 + Math.sin(now * 0.8 + m) * 2, a = m < 0 ? 1 : half; for (let n = 0; n < 26; n++) { const u = (((now * (m < 0 ? 0.42 : 0.26) + RN[n + 40]) % 1) + 1) % 1, px = x + (RN[n + 70] - 0.5) * 50 + (m > 0 ? Math.sin(u * 7 + n) * 6 : 0), py = lerp(-60, y - 6, u); if (m < 0) oval(px, py, 2.4, 4, `rgba(236,178,70,${a})`, 0.4); else oval(px, py, 2.6, 1.7, `rgba(120,114,126,${0.85 * a})`); }
          const pile = cl(s / 7) * a; oval(x, y - 3, 33, 5 + 13 * pile, m < 0 ? '#e0a83f' : a > 0.02 ? `rgba(132,126,136,${a})` : 'rgba(0,0,0,0)'); if (m < 0) for (let n = 0; n < 16; n++) oval(x - 25 + RN[n] * 50, y - 5 - RN[n + 20] * 10 * pile, 2.2, 3.4, '#f4cc74', n);
          put(x, y, 1, () => { limb([[-m * 0 + 6, 26], [16, 160]], '#94603d', 30); limb([[10, 74], [18, 190]], '#8c3f33', 46); poly([[-12, 60], [-6, 74], [2, 64], [10, 76], [20, 64], [30, 74], [34, 60]], '#8c3f33'); limb([[-13, 62], [33, 62]], '#e8cf9a', 3); g.beginPath(); g.moveTo(-40, -4); g.quadraticCurveTo(-34, 34, 2, 36); g.quadraticCurveTo(36, 34, 40, -4); g.quadraticCurveTo(0, 12, -40, -4); g.fillStyle = '#a86f48'; g.fill(); for (let n = 0; n < 4; n++) limb([[-39 + n * 9, -3 + n * 3.4], [-26 + n * 9, 17 + n * 3]], n % 2 ? '#a86f48' : '#b57a50', 8.4); limb([[40, -4], [30, 16]], '#b57a50', 10); }, 0, m); }
      });
    },
    /** 天快黑，影子散掉 */
    noword({ now, p, s }) { const v = slow(p, now, s); outside(v, now, 0.53, () => { ashJob(210, 208, now, { up: 0.5 }); const u = ramp(s, 3, 7); foe(326 + u * 60, 138 - u * 20, 0.95 + u * 0.7, now, 1 - u, -0.2 - u); }); },
    /** 骆驼队把消息带走 */
    news({ now, p, s }) { const v = slow(p, now, s); sky('dusk', v, now, { sun: [96, 150, 20], hills: ['#8d5a68', '#6d4660'], y: 204 }); lens(v, 1, () => { ground(210, '#a87862', 'rgba(60,30,44,.2)'); const d = s * 9; for (let n = 0; n < 5; n++) camel(20 + n * 88 + d - 40, 246 - n * 4, 0.9 - n * 0.06, now + n, { load: 1, go: 1 }); [['walker', 62, 254], ['walker2', 100, 256], ['walker', 262, 246]].forEach(([w, x, y], n) => man(w, x + d - 40, y, { k: 0.84, step: now * 3.6 + n, face: 1, nod: n ? 0 : -0.05, h1: n === 0 ? [28, -66 + Math.sin(now * 3) * 5] : null })); }); },
    /** 以利法：提幔的红石山，仆人备骆驼 */
    eli({ now, p, s }) { const v = slow(p, now, s); sky('day', v, now, { sun: null, hills: ['#c98a6a', '#b4694c'], y: 190 }); lens(v, 0.7, () => { poly([[-1500, 400], [-1500, 90], [-60, 120], [-30, 60], [40, 54], [58, 150], [120, 210], [300, 214], [330, 120], [366, 96], [470, 90], [500, 60], [1900, 70], [1900, 400]], '#b5654a'); poly([[-1500, 400], [-1500, 180], [-30, 160], [30, 176], [90, 226], [320, 226], [370, 170], [1900, 160], [1900, 400]], '#a1563f'); }); lens(v, 1, () => { ground(214, '#c98f68'); tent(40, 236, 1.5, 0.3); camel(300, 242, 1.05, now, { load: 1 }); man('hand', 250, 250, { h1: [30, -80 + Math.sin(now * 3) * 4], h2: [24, -64] }); const w = ramp(s, 1, 4); man('eliphaz', lerp(104, 182, w), 250, { step: w > 0.02 && w < 0.98 ? s * 5 : null, h1: [21, -58], breath: br(now) }); staff(lerp(104, 182, w) + 22, 250, 84); }); },
    /** 比勒达：夜里骑驴出门 */
    bil({ now, p, s }) { const v = slow(p, now, s); sky('night', v, now, { sun: [316, 50, 14], hills: ['#2c3260', '#262a52'], y: 206 }); lens(v, 1, () => { ground(212, '#4f4c70', 'rgba(16,14,40,.25)'); tent(26, 236, 1.2, 0.9, '#54465a', '#3f3448'); poly([[-900, 248], [1300, 244], [1300, 262], [-900, 266]], '#66608a'); const x = 130 + s * 12; donkey(x, 256, 1.15, now, { go: 1.2, load: 0 }); person('bildad', x - 3, 220, { sit: 1, seat: 14, lean: 0.14, h1: [25, -26], h2: [22, -24], breath: br(now) }); }); dark(0.14, '20,22,66'); },
    /** 琐法：井边放下水桶就走 */
    zop({ now, p, s }) { const v = slow(p, now, s), w = ramp(s, 2.4, 7); sky('noon', v, now, { sun: null, hills: ['#c9b088', '#a9a46c'], y: 204 }); lens(v, 1, () => { ground(212, '#cdb27a'); oval(60, 226, 130, 9, '#8fa35c'); for (const [x, k] of [[-30, 1.2], [34, 1.35], [96, 1]]) palm(x, 230, k, now); well(150, 250, 1.1); const down = ramp(s, 0.6, 1.8), x = lerp(196, 300, w); man('zophar', x, 250, { face: w > 0.01 ? 1 : -1, step: w > 0.01 && w < 0.98 ? s * 6 : null, lean: w > 0.01 ? 0.12 : 0.4 * down * (1 - ramp(s, 1.8, 2.3)), h1: w > 0.01 ? null : [22, lerp(-50, -26, down)], breath: br(now) }); const bx = 174, by = lerp(222, 251, down); poly([[bx - 10, by - 18], [bx + 10, by - 18], [bx + 7, by], [bx - 7, by]], '#8a5a38'); limb([[bx - 10, by - 18], [bx, by - 27], [bx + 10, by - 18]], '#6b4530', 2); if (down > 0.95) oval(bx, by + 1, 16, 2.6, 'rgba(120,170,190,.5)'); }); },
    /** 三条路碰头的地方 */
    meet({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 0, 3.2), go = u < 0.98; sky('day', v, now, { sun: null, hills: ['#b8a48c', '#a08c74'], y: 200 }); lens(v, 1, () => { ground(210, '#c4a276'); poly([[-900, 246], [200, 240], [1300, 236], [1300, 254], [220, 262], [-900, 266]], '#e0c79c'); poly([[182, 240], [226, 240], [260, 209], [250, 209]], '#e0c79c'); rock(344, 236, 1.3); camel(lerp(-20, 84, u), 244, 0.95, now, { load: 1, go: go ? 1.4 : 0 }); donkey(lerp(440, 336, u), 252, 1, now, { face: -1, load: 1, go: go ? 1.4 : 0 }); man('zophar', lerp(262, 208, u), lerp(212, 246, u), { k: lerp(0.4, 1, u), face: -1, step: go ? now * 5 : null, h1: go ? null : [14, -60] }); man('eliphaz', lerp(30, 152, u), 252, { step: go ? now * 5 : null, h1: go ? [18, -50] : [28, -70], breath: br(now) }); man('bildad', lerp(400, 266, u), 254, { face: -1, step: go ? now * 5 : null, h1: go ? null : [30, -68], breath: br(now, 1) }); }); },
    /** 一路走一路商量 */
    road({ now, p, s }) { const v = slow(p, now, s), d = now * 16; sky('noon', v, now, { sun: null, hills: ['#c0a68c', '#a98e74'], y: 204 }); lens(v, 1, () => { ground(210, '#c9a87a'); poly([[-900, 238], [1300, 238], [1300, 266], [-900, 266]], '#e0c79c'); for (let n = 0; n < 12; n++) { const x = 760 - (((n * 100 + d) % 1200) + 1200) % 1200 + 0; n % 3 ? rock(x, 226 + (n % 2) * 4, 0.5) : bush(x, 228, 0.6, '#9a9160'); } camel(40, 244, 0.95, now, { load: 1, go: 1.2 }); donkey(-34, 250, 0.95, now, { load: 1, go: 1.2 }); FRIENDS.forEach((f, n) => { const t = Math.max(0, Math.sin(now * 1.3 - n * 2.1)); man(f, 136 + n * 58, 252 + (n % 2) * 5, { step: now * 4 + n, face: n === 2 ? 1 : 1, nod: n === 2 ? 0.1 : -0.04, h1: t > 0.05 ? [lerp(12, 28, t), lerp(-44, -72, t)] : null }); }); }); },
    /** 三个人在前面，远处一堆灰 */
    far({ now, p, s }) { const v = slow(p, now, s); S.daysky(0.36, v, now); lens(v, 0.8, () => { ground(196, '#b89a78', 'rgba(90,64,44,.18)', 50); for (const [x, y, k] of [[190, 200, 0.34], [212, 199, 0.3], [236, 200, 0.36]]) house(x, y, k); poly([[290, 206], [330, 206], [420, 600], [-60, 600]], '#d3b88f'); put(312, 188, 0.36, () => heap(0, 0, 112, 40)); ashJob(312, 189, now, { k: 0.34, scrape: 1, face: -1 }); }); fade(1 - cl(p.n * 1.6), () => lens(v, 1.3, () => { FRIENDS.forEach((f, n) => person(f, 40 + n * 64, 322 + (n % 2) * 8, { k: 1.45, breath: br(now, n), lean: 0.05, h1: n === 1 && s > 2 ? [32, -84] : null })); })); },
    /** 从前的约伯，从门口迎出来 */
    once({ now, p, s }) { const v = slow(p, now, s), w = ramp(s, 0.4, 2.6); sky('dawn', v, now, { sun: null, hills: ['#d0a888', '#b98f74'], y: 206 }); lens(v, 1, () => { yard(now, { son: 1, lit: 0.8 }); man('job', lerp(92, 152, w), 246, { step: w < 0.98 && w > 0.02 ? s * 6 : null, h1: w > 0.7 ? [30, -76] : null, h2: w > 0.7 ? [24, -60] : null, breath: br(now) }); man('eliphaz', 236, 250, { face: -1, h1: w > 0.9 ? [28, -72] : null, breath: br(now, 1) }); man('bildad', 284, 248, { face: -1, breath: br(now, 2) }); }); dark(0.16, '255,214,150'); },
    settle({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 0.4, 3), d = ramp(s, 3, 4.6); outside(v, now, 0.4, () => { ashJob(210, 208, now, { scrape: d < 0.5 }); [['eliphaz', 40, 92, 250, 1], ['zophar', 420, 352, 248, -1], ['bildad', 390, 302, 256, -1]].forEach(([w, a, b, y, f], n) => mourner(w, lerp(a, b, u), y, { face: f, step: u < 0.98 ? now * 4 + n : null, sit: d, seat: lerp(40, 9, d), legs: d > 0.6 ? 'cross' : 'front', lean: 0.14 + 0.3 * Math.sin(Math.PI * d), nod: 0.24, h1: d > 0.6 ? [18, -14] : null, breath: br(now, n) })); }); },
    days1({ now, p, s }) { vigil(slow(p, now, s), now, lerp(0.38, 0.62, cl(s / 7)), { grey: 0.7 }); },
    days({ now, p, s, B }) { const d = lerp(0.62, 3.2, cl(s / (B.dur - 1))); vigil(slow(p, now, s), now, d, { ash: 1 }); },
    /** 夜里添柴 */
    fire5({ now, p, s }) {
      const v = slow(p, now, s), up = ramp(s, 0.4, 1.5) * (1 - ramp(s, 5, 6.4)), put1 = ramp(s, 2, 3.2), f = lerp(0.55, 1.35, ramp(s, 3, 4.6)); vigil(v, now, 0.78, { fire: f, bil: () => { const st = lerp(1, 0.2, up); mourner('bildad', 302, 256, { face: -1, sit: st, seat: lerp(9, 38, up), legs: up < 0.15 ? 'cross' : 'front', lean: lerp(0.16, 0.5, up), nod: 0.24, h1: up > 0.1 ? [lerp(20, 38, put1), lerp(-30, -18, put1)] : [18, -14], breath: br(now, 2) }); if (up > 0.1 && put1 < 0.98) limb([[302 - lerp(12, 30, put1), 256 - lerp(32, 20, put1)], [302 - lerp(38, 58, put1), 256 - lerp(30, 12, put1)]], '#7a5236', 4.4); } });
    },
    /** 琐法身子往前，手抬起来，又放下 */
    zmouth({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 1.6, 2.8) * (1 - ramp(s, 4, 5.4)); vigil(v, now, 0.8, { zop: { lean: lerp(0.12, 0.26, u), nod: lerp(0.24, -0.1, u), h1: [lerp(18, 28, u), lerp(-14, -46, u)] } }); },
    hush({ now, p, s }) { vigil(slow(p, now, s), now, 0.77, {}); },
    alone({ now, p, s }) { const v = slow(p, now, s); vigil(v, now, 0.79, { job: { scrape: 0, up: 0.3 * ramp(s, 1, 4), h1: [12, -30] } }); },
    dawn7({ now, p, s }) { vigil(slow(p, now, s), now, lerp(0.9, 1.05, cl(s / 7)), { fire: 0.6 }); },
    last({ now, p, s }) { const v = slow(p, now, s), a = ramp(s, 0.8, 2.6), u = ramp(s, 2.8, 5); vigil(v, now, 1.05, { fire: 0.3, job: { empty: a > 0.9, up: u, h1: a > 0.9 ? [lerp(34, 20, u), lerp(-3, -16, u)] : [lerp(21, 34, a), lerp(-15, -3, a)] } }); if (a > 0.9) lens(v, 1, () => sherd(248, 207, 0.85, 0.5)); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
