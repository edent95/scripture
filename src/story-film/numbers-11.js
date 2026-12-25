// 《民数记》第 11 章，「讲成故事」的写法。百姓哭着要肉；摩西说「我一个人担不起」；七十个长老；鹌鹑；贪欲的坟墓。
// 长相在 bible-stage.js，山和营地在 sinai-stage.js，会幕与约柜在 shiloh-stage.js；上帝只有云和光。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { FAMILY, wildStage } from './numbers-stage.js';

const START = {
  nurse: { cx: 200, cy: 160, z: 1.2 }, aloneLate: { cx: 200, cy: 170, z: 1.8, hold: 1, beam: 0, droop: 0 }, month: { cx: 200, cy: 160, z: 1.1 }, answer: { cx: 200, cy: 130, z: 0.9, hold: 0, beam: 0.3, droop: 1 }, walk: { cx: 200, cy: 150, z: 0.95 }, burn: { cx: 200, cy: 150, z: 0.9, fire: 0.9, run: 0, pray: 0 }, smoke: { cx: 200, cy: 160, z: 1 },
  crave: { cx: 200, cy: 160, z: 1.05, food: 0 }, bowl: { cx: 200, cy: 190, z: 1.8 }, dew: { cx: 200, cy: 140, z: 0.9 }, grains: { cx: 200, cy: 190, z: 1.6 }, gather: { cx: 200, cy: 150, z: 0.95 }, cook: { cx: 200, cy: 180, z: 1.3 }, noeat: { cx: 200, cy: 180, z: 1.6 },
  weep: { cx: 200, cy: 150, z: 0.9, go: 0 }, alone: { cx: 200, cy: 130, z: 0.8, hold: 0, beam: 0, droop: 0 }, sum: { cx: 200, cy: 140, z: 0.8, beam: 0 },
  seventy: { cx: 200, cy: 140, z: 0.85, cloud: 0, give: 0 }, two: { cx: 200, cy: 170, z: 1.2 }, run: { cx: 200, cy: 170, z: 1.2 }, talk: { cx: 200, cy: 160, z: 1.2 }, back: { cx: 200, cy: 150, z: 1 },
  wind: { cx: 200, cy: 140, z: 0.85, near: 0 }, grab: { cx: 200, cy: 160, z: 1.1 }, grabNight: { cx: 200, cy: 170, z: 1.3 }, heaps: { cx: 200, cy: 150, z: 1 }, spread: { cx: 200, cy: 130, z: 0.75 },
  feast: { cx: 200, cy: 170, z: 1.1, bite: 0 }, gone: { cx: 200, cy: 170, z: 1.1, dim: 0 }, graves: { cx: 200, cy: 150, z: 0.95 }, again: { cx: 200, cy: 170, z: 1.2 }, leave: { cx: 200, cy: 140, z: 0.85 }, hazeroth: { cx: 200, cy: 160, z: 1.1 },
};
export const BEATS = chain(START, [
  ['离开西奈山才没几天', 'walk', 6, { cx: 210, cy: 140, z: 0.78 }],
  ['路太长，日头太毒', 'walk', 7, { cx: 250, cy: 186, z: 1.7 }],
  ['营地最外面的一排帐篷', 'burn', 7, { cx: 230, cy: 156, z: 0.95, fire: 1, run: 1 }],
  ['他迎着火光走过去', 'burn', 7, { cx: 172, cy: 168, z: 1.7, pray: 1 }],
  ['火就熄了', 'burn', 6, { cx: 240, cy: 160, z: 1.1, fire: 0 }],
  ['先是跟着他们一起出埃及的外族人', 'crave', 7, { cx: 196, cy: 168, z: 1.1 }],
  ['火堆旁边坐着一个男人', 'crave', 6, { cx: 150, cy: 178, z: 1.7, food: 1 }],
  ['他扳着手指往下数', 'crave', 8, { cx: 186, cy: 140, z: 1.2, food: 6 }],
  ['他睁开眼睛', 'bowl', 7, { cx: 190, cy: 208, z: 2.5 }],
  ['吗哪，是上帝每天给他们的食物', 'dew', 7, { cx: 200, cy: 150, z: 1 }],
  ['一粒一粒，小得像', 'grains', 7, { cx: 206, cy: 226, z: 2 }],
  ['天亮了，家家户户', 'gather', 7, { cx: 200, cy: 160, z: 1.05 }],
  ['放在锅里煮', 'cook', 7, { cx: 200, cy: 194, z: 1.6 }],
  ['那个男人把饼掰开', 'noeat', 6, { cx: 186, cy: 196, z: 2.2 }],
  ['摩西在营里走', 'weep', 7, { cx: 190, cy: 160, z: 1.15, go: 0.5 }],
  ['哭到他看不见的地方', 'weep', 7, { cx: 290, cy: 110, z: 0.68, go: 1 }],
  ['他走到营外空旷的地方', 'alone', 7, { cx: 200, cy: 130, z: 0.8 }],
  ['在你眼前得不到恩待', 'alone', 7, { cx: 190, cy: 166, z: 1.6 }],
  ['他伸出两只胳膊', 'nurse', 7, { cx: 214, cy: 164, z: 1.35 }],
  ['胳膊却酸得抬不起来', 'aloneLate', 6, { cx: 206, cy: 176, z: 2.3, hold: 0.75, droop: 0.4 }],
  ['我一个人担不起这全体百姓', 'aloneLate', 7, { cx: 200, cy: 130, z: 0.9, hold: 0, droop: 1 }],
  ['你替我从以色列的长老中', 'answer', 8, { cx: 196, cy: 130, z: 0.95, beam: 1, droop: 0.8 }],
  ['摩西的背直了一点', 'answer', 6, { cx: 196, cy: 168, z: 2.1, beam: 1, droop: 0 }],
  ['一天吗？两天吗', 'month', 7, { cx: 190, cy: 184, z: 1.6 }],
  ['摩西在心里算', 'sum', 7, { cx: 300, cy: 150, z: 0.8 }],
  ['他脚边是沙子', 'sum', 7, { cx: 110, cy: 180, z: 1.6 }],
  ['耶和华的手难道短了吗', 'sum', 7, { cx: 130, cy: 128, z: 0.95, beam: 1 }],
  ['他叫来七十个长老', 'seventy', 7, { cx: 200, cy: 146, z: 0.9 }],
  ['耶和华在云中降下来', 'seventy', 8, { cx: 200, cy: 140, z: 1, cloud: 1, give: 0.6 }],
  ['七十个人一齐开了口', 'seventy', 7, { cx: 128, cy: 178, z: 1.7, cloud: 1, give: 1 }],
  ['名单上有两个人没有来', 'two', 7, { cx: 200, cy: 168, z: 1.25 }],
  ['他们就在自己的帐篷中间', 'two', 7, { cx: 196, cy: 172, z: 1.9 }],
  ['一个年轻人一路跑到', 'run', 6, { cx: 190, cy: 166, z: 1.3 }],
  ['约书亚急了', 'talk', 6, { cx: 158, cy: 168, z: 1.8, m: 'stop' }],
  ['你是在替我嫉妒吗', 'talk', 7, { cx: 214, cy: 164, z: 1.5, m: 'ask' }],
  ['巴不得耶和华的百姓全都是先知', 'talk', 8, { cx: 262, cy: 160, z: 1.9, m: 'wish' }],
  ['那天走回营里', 'back', 7, { cx: 200, cy: 158, z: 1.1 }],
  ['起风了。风', 'wind', 7, { cx: 210, cy: 120, z: 0.8 }],
  ['鸟贴着地面飞', 'wind', 6, { cx: 256, cy: 190, z: 1.6, near: 1 }],
  ['那个数过黄瓜和蒜的男人', 'grab', 7, { cx: 200, cy: 176, z: 1.4 }],
  ['第二天，他还在捡', 'heaps', 7, { cx: 180, cy: 180, z: 1.7 }],
  ['鹌鹑摊在营地四周', 'spread', 8, { cx: 200, cy: 130, z: 0.8 }],
  ['火生起来了，肉的香味', 'feast', 7, { cx: 200, cy: 180, z: 1.35, bite: 1 }],
  ['用极重的灾祸击打', 'gone', 7, { cx: 200, cy: 176, z: 1.2, dim: 0.5 }],
  ['火堆还烧着', 'gone', 6, { cx: 128, cy: 206, z: 2.1, dim: 0.6 }],
  ['他们把那些起了贪欲的人', 'graves', 8, { cx: 160, cy: 170, z: 1.3 }],
  ['那地方就叫基博罗哈他瓦', 'graves', 6, { cx: 260, cy: 130, z: 0.8 }],
  ['早上，露水上面还是', 'again', 8, { cx: 190, cy: 188, z: 1.7 }],
  ['百姓又起行，到了', 'leave', 7, { cx: 200, cy: 130, z: 0.75 }],
  ['一路上，七十个长老', 'leave', 7, { cx: 270, cy: 170, z: 1.5 }],
  ['他没有想到，下一句', 'hazeroth', 8, { cx: 190, cy: 164, z: 1.3 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const un = (t) => ((t % 1) + 1) % 1;
const CREW = {
  cohen: { ...FOLK.eleazar }, cohen2: { ...FOLK.eleazar, hair: '#5a4636', beard: '#5a4636', sash: '#a8543a' },
  levi1: { ...FOLK.man, cloth: '#e0d4b4', top: '#e0d4b4', shade: '#b9ab88', sash: '#3f6f8f' }, levi2: { ...FOLK.man2, cloth: '#d2c49c', top: '#d2c49c', shade: '#a99c78', sash: '#8f5a3a', wrap: '#efe6d0', band: '#8f5a3a' },
  oldwife: { ...FOLK.woman2, cloth: '#8a7a96', top: '#8a7a96', shade: '#6a5c76', wrap: '#cbbfd4', band: '#6a5c76' },
};
/** 三章共用的零件：地、会幕与云、小人影、帐棚倒下来、号 */
const desert = (K, S, Z, H) => {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person } = S;
  const GROUND = { day: ['#d8b286', '#cba375', '#b48d60'], dawn: ['#c9977a', '#b98768', '#97694f'], dusk: ['#ad7560', '#9c6654', '#7c4d44'], night: ['#363a64', '#2e3158', '#24264a'] };
  /** 天和地。mt 远处有没有西奈山；far 远山的颜色 */
  const land = (v, now, time = 'day', { mt = 0, y = 226, go = 0, sun, cloud = 0 } = {}) => {
    const G = GROUND[time], sky = { day: 'day', dawn: 'dawn', dusk: 'dusk', night: 'night' }[time], hills = { day: ['#b9927f', '#a67d68'], dawn: ['#a87a80', '#8f6468'], dusk: ['#7d5272', '#67425c'], night: ['#2b2f5c', '#23264c'] }[time];
    S.sky(sky, v, now, { sun: sun === undefined ? { day: [330, 0, 13], dawn: [330, 150, 14], dusk: [60, 150, 15], night: [320, 14, 12] }[time] : sun, hills, y: y - 18 });
    if (mt) lens(v, 0.5, () => Z.mount(now, { x: 200, y: y - 4, k: mt, tone: time, cloud }));
    lens(v, 1, () => { S.flat(y - 8, G[0]); S.flat(y + 20, G[1]); for (let n = 0; n < 36; n++) { const x = -640 + ((((n * 53 - go) % 1760) + 1760) % 1760), yy = y + 2 + RN[n + 11] * 66; if (n % 6 === 0) S.rock(x, yy, 0.3 + RN[n + 9] * 0.3, G[2], G[1]); else oval(x, yy, 7, 1.6, G[2]); } });
  };
  /** 一根小人影，约 30 高 */
  const mini = (x, y, k, i, now, { walk = 0, load = 0, face = 1, sit = 0 } = {}) => { const c = ['#a8543a', '#5f7f8f', '#c9b48a', '#a86a7a', '#7a8f5a', '#c98a4a', '#8a7a96', '#e0cfa4'][((i % 8) + 8) % 8], st = walk ? now * 6 + i * 1.7 : 0, b = walk ? Math.abs(Math.sin(st)) * 1.2 : 0, w = walk ? Math.sin(st) * 2 : 0; put(x, y - b * k, k, () => { if (sit) { poly([[-6, 0], [-4, -14], [4, -14], [9, -1]], c); oval(1, -18, 3.8, 4.4, '#e0d2b2'); oval(2.2, -17.4, 2.6, 3.2, '#a26a44'); return; } limb([[-2, -8], [-2 - w, 0]], '#6b4a38', 2.2); limb([[2, -8], [2 + w, 0]], '#6b4a38', 2.2); poly([[-4, -24], [4, -24], [6 + w * 0.5, -4], [-6 + w * 0.5, -4]], c); oval(0, -28, 4, 4.8, i % 3 ? '#e0d2b2' : '#3a2a22'); oval(1.2, -27.4, 2.8, 3.6, '#a26a44'); if (load) oval(-5, -21, 5, 7, '#8a6a4a'); }, 0, face); };
  /** 一队小人影，前后错开；x 是带头的，往左排 */
  const file = (x, y, n, now, { k = 0.8, gap = 15, walk = 1, load = 1, o = 0, face = 1 } = {}) => { for (let i = n - 1; i >= 0; i--) mini(x - face * i * gap, y + ((i * 5) % 3) * 4, k * (0.9 + RN[i + o] * 0.2), i + o, now, { walk, load: load && i % 2 === 0, face }); };
  /** 帐棚；down 0 立着 → 1 塌成一堆 */
  const tent = (x, y, k, { lit = 0, down = 0, flip = 1, c = '#5a4448', d = '#40313a' } = {}) => { g.save(); g.translate(x, y); g.scale(flip * lerp(1, 0.86, down), lerp(1, 0.16, down)); S.tent(0, 0, k, lit, c, d); g.restore(); };
  /** 会幕，(x, y) 门口的地；cl0 云有多浓，rise 云升起来多少 */
  const meeting = (v, now, { x = 230, y = 226, k = 0.62, night = 0, lit = 0.4, cloud = 1, rise = 0, pillar = 0, shine = 0, fence = 1 } = {}) => {
    if (fence) { for (let u = -330; u <= 330; u += 34) { if (Math.abs(u) < 20) continue; } H.fence(x - 420 * k, x + 420 * k, y - 2, night); }
    H.tabernacle(x, y, k, { now, open: 1, lit, night });
    const c = night > 0.5 ? '#6a7098' : '#f6f0e2', d = night > 0.5 ? '#454a74' : '#d3cdc2';
    if (cloud > 0.02) { const cy = y - 218 * k - rise * 130; if (shine) glow(x, cy, 170, 0.8 * shine, '255,236,180'); Z.cloudBank(x + rise * 40, cy, 250 * k * (1 + rise * 0.5), 58 * k, now, cloud, c, d); }
    if (pillar > 0.02) { const h = 218 * k; glow(x, y - h * 0.5, 130, 0.8 * pillar, '255,240,200'); const top = y - h * 1.02, bot = lerp(top + 10, y - 2, pillar), L1 = [], R1 = []; for (let n = 0; n <= 10; n++) { const u = n / 10, w = 25 + 1.6 * Math.sin(n * 0.9 + now * 0.9) + (1 - u) * 16; L1.push([x - w, lerp(top, bot, u)]); R1.unshift([x + w, lerp(top, bot, u)]); } poly([...L1, ...R1], 'rgba(255,250,236,.8)'); poly([...L1.map(([q, r]) => [q + 16, r]), ...R1.map(([q, r]) => [q - 16, r])], 'rgba(255,255,250,.7)'); for (let n = 0; n < 6; n++) oval(x + (n - 2.5) * 13, bot, 13, 7, 'rgba(250,244,228,.85)'); glow(x, y - 50, 70, 0.6 * pillar, '255,250,226'); }
  };
  /** 一枝长号，嘴口在 (x, y)，朝 rot 的方向；long / short 吹出来的声音：长的是一条条长线，短的是一段段短线 */
  const horn = (x, y, k, rot, now, { long = 0, short = 0, face = 1 } = {}) => put(x, y, k, () => {
    limb([[0, 0], [50, 0]], '#8f98a6', 5); limb([[0, -0.8], [50, -0.8]], '#e6ebf0', 3); poly([[46, -2], [58, -9], [62, -10], [62, 10], [58, 9], [46, 2]], '#c5ccd6'); poly([[46, -2], [58, -9], [62, -10], [62, -2]], '#f3f6f8'); oval(62, 0, 2.6, 10, '#7a8492'); oval(0, 0, 2.4, 3.4, '#d9dee4'); for (const u of [16, 33]) box(u, -3.4, 3, 6.8, '#aab3c0', 1);
    if (long > 0.02) for (const u of [-11, 0, 11]) { const p = []; for (let n = 0; n <= 14; n++) p.push([74 + n * 11 * long, u * (1 + n * 0.12) + Math.sin(n * 0.7 - now * 5 + u) * 2.4]); limb(p, `rgba(255,248,220,${0.8 * long})`, 2.6); }
    if (short > 0.02) for (const u of [-11, 0, 11]) for (let n = 0; n < 5; n++) { const q = un(n / 5 + now * 0.9), x0 = 72 + q * 165; limb([[x0, u * (1 + q * 1.8)], [x0 + 15, u * (1 + q * 1.8 + 0.12)]], `rgba(255,214,120,${short * Math.min(1, (1 - q) * 2.4)})`, 3.4); }
  }, rot * face, face);
  /** 吹号的祭司；up 0 号垂在身边 → 1 举起来吹 */
  const blower = (who, x, y, k, face, now, { up = 1, long = 0, short = 0 } = {}) => { const o = [lerp(20, 32, up), lerp(-48, -99, up)]; person(who, x, y, { k, face, nod: -0.12 * up, h1: o, h2: [lerp(12, 20, up), lerp(-44, -93, up)], breath: Math.sin(now * (short ? 9 : 2)) * 0.8 }); horn(x + face * k * lerp(16, 12, up), y + k * lerp(-66, -93, up), 0.86 * k, lerp(1.25, -0.16, up), now, { long, short, face }); };
  /** 竖着拿的旗：没有字，只有颜色 */
  const flag = (x, y, h, c, d, now) => { limb([[x, y], [x, y - h]], '#8a5a34', 3.2); const w = (u) => Math.sin(now * 3.4 - u * 0.09) * 3.4 * (u / 46); const top = [], bot = []; for (let u = 0; u <= 46; u += 6) { top.push([x - u, y - h + 3 + w(u)]); bot.unshift([x - u, y - h + 34 + w(u)]); } poly([...top, ...bot], c); limb(top, d, 3); limb(bot, d, 3); oval(x, y - h - 2, 3.4, 3.4, '#f0c46a'); };
  const bundle = (x, y, k = 1, c = '#8a5f4a', d = '#6b463a') => put(x, y, k, () => { box(-24, -18, 48, 18, c, 9); oval(23, -9, 5, 9, d); oval(23, -9, 2.4, 5, c); for (const u of [-12, 9]) limb([[u, -18], [u, 0]], '#e0c48a', 2.4); });
  return { land, mini, file, tent, meeting, horn, blower, flag, bundle, GROUND };
};
const MORE = { ...CREW,
  hungry: FAMILY.father,
  eldad: { ...FOLK.elder, cloth: '#7f9f8a', top: '#7f9f8a', shade: '#617d6b', band: '#617d6b' }, medad: { ...FOLK.elder, cloth: '#b08a6a', top: '#b08a6a', shade: '#8c6b4f', band: '#8c6b4f' }, lad: { ...FOLK.servant },
  old2: { ...FOLK.elder, cloth: '#8a7f9f', top: '#8a7f9f', shade: '#6b617d', hair: '#8a8078', beard: '#8a8078', wrap: '#ddd6e6', band: '#6b617d' }, old3: { ...FOLK.elder, cloth: '#6f8f9a', top: '#6f8f9a', shade: '#546f79', wrap: '#d6e2e6', band: '#546f79' },
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), D = desert(K, S, Z, H);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, above, donkey, staff, blaze, jar } = S, { land, mini, file, tent, meeting, bundle } = D;
  const NC = { c: '#454160', d: '#312f50' }, DC = { c: '#6b5250', d: '#4d3a42' };
  /** 鹌鹑：fly 1 在飞 */
  const quail = (x, y, k, now, fly, i = 0) => put(x, y, k, () => { if (fly) { const w = Math.sin(now * 17 + i * 2); oval(0, 0, 9, 5.6, '#a87a4c'); oval(9, -3, 4, 3.6, '#8a5f3a'); poly([[12, -3], [16, -2], [12, -1]], '#4a3328'); poly([[-4, -2], [4, -2], [-3, -4 - 14 * w], [-9, -3 - 11 * w]], '#7d5636'); poly([[-8, 0], [-14, -1], [-9, 3]], '#7d5636'); } else { oval(0, -5, 9.6, 6, '#a87a4c'); oval(-3, -6, 6.4, 4, '#7d5636'); oval(4, -3.6, 5, 3, '#d9b27c'); oval(9, -7, 3.8, 3.4, '#8a5f3a'); poly([[12, -7], [15.6, -6], [12, -5]], '#4a3328'); } }, 0, i % 2 ? -1 : 1);
  /** 一堆鹌鹑，底宽约 90k */
  const heap = (x, y, k, now, n = 26) => { for (let r = 0; r < 5; r++) for (let i = 0; i < 6 - r; i++) { const j = r * 6 + i; if (j < n) quail(x + (i - (5 - r) / 2) * 16 * k, y - r * 8 * k, k, now, 0, j); } };
  /** 地上白白一层吗哪 */
  const white = (y0, a = 1) => fade(a, () => { for (let n = 0; n < 34; n++) { const r = RN[n + 120], y = y0 + r * r * 70; oval(-620 + ((n * 97) % 1640), y, 26 + r * 54, 2.4 + r * 4, 'rgba(252,248,234,.62)'); } for (let n = 0; n < 110; n++) { const r = RN[n + 200], y = y0 + r * r * 72; oval(-240 + RN[n + 330] * 880, y, 1.6 + r * 2, 1 + r, n % 2 ? '#fffdf2' : '#ecdfae'); } });
  const dish = (x, y, k = 1, f = 0) => put(x, y, k, () => { oval(0, -9, 15, 4.4, '#6d3f28'); if (f) { oval(0, -11, 12, 4, '#dcb878'); oval(-1, -12, 10.6, 3, '#ecd09a'); } g.beginPath(); g.moveTo(-15, -9); g.quadraticCurveTo(-11, 1, -5, 1); g.lineTo(5, 1); g.quadraticCurveTo(11, 1, 15, -9); g.quadraticCurveTo(0, -3.4, -15, -9); g.closePath(); g.fillStyle = '#b8683c'; g.fill(); });
  /** 他想念的菜：鱼、黄瓜、西瓜、韭菜、葱、蒜 */
  const FOOD = [
    () => { poly([[-26, 0], [-38, -10], [-37, 10]], '#7f9fb0'); oval(0, 0, 27, 11, '#8fb4c6'); oval(2, 3, 22, 6, '#d6e6e6'); oval(17, -2, 1.8, 1.8, '#2a3440'); limb([[9, -7], [7, 0], [9, 7]], '#6a8c9c', 1.8); for (let n = 0; n < 4; n++) limb([[-14 + n * 5, -4], [-16 + n * 5, 1]], '#6a8c9c', 1.2); },
    () => { put(0, 0, 1, () => { oval(0, 0, 25, 7.6, '#4f8f4a'); limb([[-18, -2], [18, -2]], '#8fc27a', 2); oval(-25, 0, 2.4, 2, '#d9c25a'); }, -0.2); put(4, 9, 1, () => oval(0, 0, 22, 7, '#3f7a40'), 0.12); },
    () => { oval(0, 0, 23, 19, '#2f6f43'); for (const u of [-13, -4, 5, 14]) { g.beginPath(); g.ellipse(0, 0, Math.abs(u), 18, 0, u < 0 ? Math.PI / 2 : -Math.PI / 2, u < 0 ? Math.PI * 1.5 : Math.PI / 2); g.strokeStyle = '#7fb05a'; g.lineWidth = 2.6; g.stroke(); } limb([[0, -18], [4, -25]], '#7a8f4a', 2.6); },
    () => { for (let n = -3; n <= 3; n++) limb([[n * 1.6, 18], [n * 2, 0], [n * 6, -24]], n % 2 ? '#5f9f55' : '#4a8745', 3.2); limb([[-5, 9], [6, 9]], '#d9b060', 3); },
    () => { for (const u of [-11, 0, 11]) { limb([[u, 6], [u * 1.2, -24]], '#5f9f55', 4); oval(u, 11, 6, 8, '#f1e6e0'); limb([[u, 4], [u, 18]], '#d9b8c0', 1.4); } },
    () => { for (const [u, w] of [[-12, 4], [11, 5], [0, -2]]) { poly([[u - 2, w - 9], [u, w - 20], [u + 2, w - 9]], '#e0d4c0'); oval(u, w, 11, 10, '#f4ece0'); limb([[u, w - 9], [u - 4, w + 8]], '#cdb8c4', 1.6); limb([[u, w - 9], [u + 4, w + 8]], '#cdb8c4', 1.6); } },
  ];
  const camp = (v, now, o = {}, d = 0.8) => lens(v, d, () => Z.camp(now, { x0: -800, x1: 1200, y: 226, rows: 2, k: 0.72, people: 0.4, ...DC, ...o }));
  /** 摩西一个人在旷野里 */
  const lonely = (time) => ({ now, p }) => { const v = cam(p, now), h = p.hold ?? 0, w = p.droop ?? 0; land(v, now, time, {}); lens(v, 0.55, () => Z.camp(now, { x0: -700, x1: 90, y: 214, rows: 2, k: 0.36, lit: 0.8, ...DC })); lens(v, 1, () => { above(214, 232, p.beam ?? 0, now); S.rock(330, 246, 1.6, '#8c5f54', '#6f4a46'); person('mosesold', 196, 248, { lean: 0.14 * w, nod: lerp(-0.14, 0.42, w), h1: [lerp(16, 33, h), lerp(lerp(-62, -38, w), -62 + Math.sin(now * 1.6) * 1.5, h)], h2: [lerp(lerp(8, -5, w), 27, h), lerp(lerp(-58, -38, w), -54 + Math.sin(now * 1.6) * 1.5, h)], breath: Math.sin(now * 1.5) }); }); };
  const stoop = (who, x, y, now, n = 0, o = {}) => { const q = Math.sin(now * 3 + n * 1.9); person(who, x, y, { sit: 1, seat: 22, lean: 0.7 + q * 0.06, nod: 0.3, h1: [44 + q * 3, -8 - Math.max(0, q) * 9], h2: [36 - q * 3, -9 - Math.max(0, -q) * 8], ...o }); };
  /** 会幕前面的七十个长老 */
  const elders = (now, give) => { for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) for (const e of [-1, 1]) { const x = 200 + e * (92 + n * 21 + r * 8), y = 226 + r * 12; mini(x, y, 1.25, (n * 3 + r) % 8, now, { face: -e }); if (give > 0.05) { const a = cl(give * 3 - n * 0.16 - r * 0.2); if (a > 0) poly([[x - 2.4, y - 42], [x, y - 49 - 2 * Math.sin(now * 5 + n)], [x + 2.4, y - 42], [x, y - 39]], `rgba(255,240,180,${a})`); } } };

  return {
    /** 走得又累又热 */
    walk({ now, p }) { const v = cam(p, now); land(v, now, 'day', { go: now * 18, sun: [300, 0, 20] }); lens(v, 0.7, () => file(420, 222, 34, now, { k: 0.8, gap: 18 })); lens(v, 1, () => { file(90, 238, 12, now, { k: 1.2, gap: 24 }); donkey(150, 246, 1.1, now, { load: 1, go: 1 }); person('hungry', 214, 252, { step: now * 3.4, lean: 0.2, nod: 0.2, h1: [22, -58] }); limb([[236, 196], [238, 252]], '#8a5a34', 3); person('woman', 276, 250, { step: now * 3.4 + 1, lean: 0.14, nod: 0.1, h1: [16, -92] }); person('elder', 336, 252, { step: now * 3 + 2, lean: 0.24, nod: 0.24, h1: [24, -56] }); limb([[360, 196], [362, 252]], '#8a5a34', 3); S.dust(260, now, 0.22); }); },
    /** 营边的火 */
    burn({ now, p }) {
      const v = cam(p, now), f = p.fire, r = p.run; land(v, now, 'night', {}); camp(v, now, { x1: 210, lit: 0.6, ...NC, people: 0 }); lens(v, 1, () => {
        const T = [[300, 236, 1], [420, 240, 1.1], [540, 236, 1.05]]; for (const [x, y, k] of T) { tent(x, y, k, { ...NC, c: '#3a2e40', d: '#271f33', down: 0.35 }); if (f > 0.03) { blaze(x - 24 * k, y, 46, 70 * f, now + x, f); blaze(x + 26 * k, y + 2, 52, 88 * f, now + x * 2, f); } else for (let n = 0; n < 4; n++) { const u = un(n / 4 + now * 0.12); oval(x - 10 + n * 8 + u * 10, y - 30 - u * 70, 7 + u * 12, 6 + u * 9, `rgba(170,170,196,${0.26 * (1 - u)})`); } }
        for (let n = 0; n < 9; n++) mini(lerp(270, 40, r) - n * 26 - (n % 2) * 9, 232 + (n % 3) * 8, 1.4, n, now, { walk: r < 0.97 ? 1 : 0, face: r < 0.97 ? -1 : 1 });
        const q = p.pray; person('mosesold', 172, 250, { nod: -0.24 * q, h1: [lerp(20, 30, q), lerp(-52, -92, q)], h2: [lerp(12, 22, q), lerp(-46, -94, q)], breath: Math.sin(now * 1.5), rim: 0.5 * f, rimC: '255,150,80' });
      });
    },
    /** 火边：想念的菜一样样浮出来 */
    crave({ now, p }) {
      const v = cam(p, now); land(v, now, 'night', {}); camp(v, now, { lit: 0.7, ...NC }); lens(v, 1, () => {
        blaze(212, 250, 32, 26, now); limb([[196, 252], [228, 250]], '#5a3a2c', 5); const s = Math.sin(now * 1.2) * 2; person('hungry', 138, 254, { sit: 1, seat: 18, nod: -0.16, h1: [30, -62 + s], h2: [26, -52 - s] }); person('man2', 288, 254, { face: -1, sit: 1, seat: 18, nod: 0.12, h1: [24, -26], h2: [20, -24] }); person('woman2', 84, 250, { nod: 0.3, h1: [14, -86] }); person('sailor2', 346, 252, { face: -1, nod: 0.34, h1: [15, -84] });
        [[118, 88], [172, 60], [232, 64], [286, 90], [146, 118], [262, 124]].forEach(([x, y], i) => { const a = cl(p.food - i); if (a > 0.02) { glow(x, y, 40, 0.45 * a, '255,226,160'); fade(a, () => put(x, y + Math.sin(now * 1.1 + i) * 3 + (1 - a) * 14, 0.74, FOOD[i])); } });
      });
    },
    /** 碗里只有一张饼 */
    bowl({ now, p }) { const v = cam(p, now); land(v, now, 'night', {}); camp(v, now, { lit: 0.7, ...NC }); lens(v, 1, () => { glow(300, 236, 130, 0.6, '255,170,90'); blaze(300, 252, 30, 26, now); person('hungry', 160, 254, { sit: 1, seat: 18, nod: 0.4, h1: [33, -28], h2: [27, -27] }); dish(192, 232, 0.95, 1); }); },
    /** 夜里露水和吗哪落下来 */
    dew({ now, p }) { const v = cam(p, now); land(v, now, 'night', {}); camp(v, now, { lit: 0.12, people: 0, rows: 3, ...NC }); lens(v, 1, () => { tent(70, 240, 1.2, NC); tent(340, 244, 1.3, { ...NC, flip: -1 }); white(238, 0.7); for (let n = 0; n < 70; n++) { const u = un(RN[n] + now * (0.05 + RN[n + 70] * 0.04)), x = -260 + RN[n + 140] * 920 + Math.sin(now + n) * 6; oval(x, -90 + u * 350, 1.6 + RN[n] * 1.4, 1.6 + RN[n], `rgba(255,250,226,${0.85 * Math.sin(Math.PI * u)})`); } }); },
    /** 近看：一粒一粒 */
    grains({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', {}); camp(v, now, { people: 0 }, 0.6); lens(v, 1, () => { S.flat(222, '#c08a6c'); white(230, 1); for (let n = 0; n < 90; n++) { const x = 70 + RN[n + 12] * 270, y = 232 + RN[n + 61] * 42, k = 0.4 + (y - 230) * 0.016; oval(x, y + 2 * k, 4.6 * k, 1.6 * k, 'rgba(110,70,50,.28)'); oval(x, y, 4 * k, 3.4 * k, n % 3 ? '#f2e2a8' : '#fff7dc'); oval(x - k, y - k, 1.5 * k, 1.2 * k, '#fffef6'); } limb([[330, 236], [300, 238], [272, 250]], '#ad7449', 10); for (const u of [-5, 0, 5]) limb([[273, 249 + u * 0.4], [260, 255 + u * 0.8]], '#ad7449', 4); limb([[480, 200], [322, 236]], '#a86a7a', 17); }); },
    gather({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', {}); camp(v, now, { smoke: 1 }); lens(v, 1, () => { white(232, 0.9); stoop('woman', 96, 252, now, 0); stoop('man', 250, 244, now, 1, { face: -1 }); person('woman2', 330, 254, { face: -1, sit: 1, seat: 18, lean: 0.4, h1: [38, -20 + Math.sin(now * 6) * 2], h2: [33, -22] }); oval(292, 250, 20, 6, '#857468'); oval(292, 246, 17, 5, '#a5948a'); box(286, 236, 12, 7, '#857468', 3); person('servant', 180, 256, { lean: 0.2, h1: [24, -62 + Math.sin(now * 6) * 8], h2: [22, -56 + Math.sin(now * 6) * 8] }); limb([[204, 184 + Math.sin(now * 6) * 8], [204, 238 + Math.sin(now * 6) * 8]], '#8a5a34', 6); poly([[190, 236], [218, 236], [213, 258], [195, 258]], '#7a5a3a'); }); },
    /** 锅里煮，做成饼 */
    cook({ now, p }) { const v = cam(p, now); land(v, now, 'day', {}); camp(v, now, { smoke: 1 }); lens(v, 1, () => { for (const u of [-22, 22]) S.rock(200 + u, 252, 0.6); blaze(200, 250, 36, 18, now); poly([[174, 206], [226, 206], [232, 226], [218, 242], [182, 242], [168, 226]], '#5a4440'); oval(200, 206, 27, 6, '#3a2a28'); oval(200, 206, 23, 4.4, '#ecdca6'); for (let n = 0; n < 5; n++) { const q = un(now * 0.3 + n / 5); oval(200 + Math.sin(q * 6 + n) * 10, 198 - q * 60, 5 + q * 10, 5 + q * 7, `rgba(255,248,232,${0.34 * (1 - q)})`); } person('woman', 128, 254, { sit: 1, seat: 22, lean: 0.16, h1: [44, -56 + Math.sin(now * 2) * 2], h2: [26, -30] }); limb([[172, 198 + Math.sin(now * 2) * 2], [198, 208]], '#8a5a34', 3); box(256, 246, 70, 5, '#7a5a3a', 2); for (const [u, w] of [[272, 244], [294, 244], [283, 238], [310, 243]]) { oval(u, w, 12, 3.6, '#c99a5a'); oval(u - 1, w - 1, 10, 2.6, '#ecc888'); } person('woman2', 350, 254, { face: -1, sit: 1, seat: 22, lean: 0.2, h1: [40, -18 + Math.sin(now * 4) * 2], h2: [34, -18 - Math.sin(now * 4) * 2] }); }); },
    /** 他把饼掰开，又放下 */
    noeat({ now, p, s }) { const v = cam(p, now), d = cl((s - 2.6) / 1.6); land(v, now, 'day', {}); camp(v, now, {}); lens(v, 1, () => { tent(330, 244, 1.3, { flip: -1 }); person('hungry', 156, 254, { sit: 1, seat: 18, nod: 0.3, lean: 0.1 * d, h1: [lerp(32, 40, d), lerp(-48, -20, d)], h2: [lerp(24, 32, d), lerp(-48, -20, d)] }); dish(206, 254, 1.05, 0); for (const [e, q] of [[-1, 0.2], [1, -0.2]]) put(lerp(184, 200, d) + e * lerp(7, 5, d), lerp(203, 234 + 8, d), 1, () => { poly([[-6, -4], [e * 1, -5], [6, -3], [6, 3], [-6, 3]], '#c99a5a'); poly([[-5, -4], [e * 1, -5], [5, -3.4], [5, 1], [-5, 1]], '#ecc888'); }, q); }); },
    /** 一家家帐棚门口都在哭 */
    weep({ now, p }) { const v = cam(p, now), G = p.go; land(v, now, 'dusk', {}); lens(v, 0.8, () => { Z.camp(now, { x0: -900, x1: 1400, y: 224, rows: 4, k: 0.72, lit: 0.8, people: 0, ...DC }); for (let n = 0; n < 26; n++) mini(-380 + n * 46, 224 + (n % 2) * 4, 0.9, n, now, { sit: 1, face: n % 2 ? 1 : -1 }); }); lens(v, 1, () => { [[-110, 236], [90, 236], [290, 238], [490, 236]].forEach(([x, y], i) => { tent(x, y, 1.05, { lit: 0.6 }); const q = Math.sin(now * 2.4 + i) * 0.05; person(['woman2', 'woman', 'man2', 'elder'][i], x + 44, y + 12, { sit: 1, seat: 16, face: i % 2 ? 1 : -1, lean: 0.3 + q, nod: 0.5, h1: [20, -62], h2: [16, -60] }); }); person('mosesold', 130 + G * 80, 256, { step: G > 0.98 ? null : now * 3.4, nod: 0.16, h1: [18, -48] }); }); },
    alone: lonely('dusk'), answer: lonely('dusk'), aloneLate: lonely('dusk'),
    /** 像带孩子的人抱着吃奶的婴儿走路 */
    nurse({ now, p }) { const v = cam(p, now), st = now * 3.6, b = Math.abs(Math.cos(st)) * 1.4; land(v, now, 'dusk', { go: now * 16 }); lens(v, 0.75, () => file(420, 222, 34, now, { k: 0.8, gap: 18 })); lens(v, 1, () => { S.dust(262, now, 0.16); person('mosesold', 142, 252, { nod: 0.3, h1: [33, -62 + Math.sin(now * 1.6) * 1.5], h2: [27, -54 + Math.sin(now * 1.6) * 1.5], breath: Math.sin(now * 1.5) }); glow(272, 190, 92, 0.5, '255,236,190'); fade(0.62, () => put(72, 0, 1, () => { person('woman', 200, 252, { step: st, lean: -0.05, nod: 0.36, h1: [30, -56 - b], h2: [24, -62 - b] }); put(219, 186 - b, 1, () => { oval(0, 0, 8.4, 16, '#f1e6cf', 1.25); oval(2, 3, 5, 12, '#dccfb0', 1.25); oval(13, -5, 7, 7, '#b57c55'); poly([[7, -8], [12, -13], [19, -11], [17, -7], [11, -6]], '#2a1a18'); }); limb([[208, 199 - b], [231, 196 - b]], '#ad7449', 7); oval(232, 195 - b, 4, 4, '#ad7449'); })); }); },
    /** 吃了一个月：肉堆着，他把头扭开 */
    month({ now, p }) { const v = cam(p, now), q = Math.sin(now * 1.6); land(v, now, 'day', {}); camp(v, now, {}); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const x = 206 + i * 21 + r * 10.5, y = 250 - r * 13; oval(x, y, 13, 9, '#8f5230'); oval(x - 2, y - 2, 9, 5, '#b8713f'); limb([[x + 9, y - 3], [x + 17, y - 9]], '#efe2c8', 3); } person('hungry', 150, 254, { face: -1, sit: 1, seat: 18, lean: -0.05, nod: 0.34 + q * 0.03, h1: [15, -66], h2: [18, -40] }); person('woman2', 344, 252, { nod: 0.24, h1: [13, -88] }); }); },
    /** 六十万人和一地的沙 */
    sum({ now, p }) { const v = cam(p, now); land(v, now, 'day', {}); lens(v, 0.8, () => { for (let r = 5; r >= 0; r--) for (let n = 0; n < 30; n++) mini(190 + n * 17 + (r % 2) * 8 + r * 6, 222 - r * 9 + 14, 0.62 - r * 0.05, n * 3 + r, now); }); lens(v, 1, () => { above(120, 232, p.beam, now); poly([[-1500, 262], [60, 250], [170, 256], [240, 290], [260, 900], [-1500, 900]], '#c39a6c'); person('mosesold', 106, 252, { nod: 0.12 - 0.3 * p.beam, h1: [30, -60 + Math.sin(now * 2) * 2], h2: [22, -50], breath: Math.sin(now * 1.5) }); }); },
    /** 会幕前 */
    seventy({ now, p }) { const v = cam(p, now); land(v, now, 'day', { mt: 0 }); lens(v, 1, () => { meeting(v, now, { x: 200, y: 222, k: 0.66, cloud: 1, pillar: p.cloud, shine: p.cloud }); elders(now, p.give); person('mosesold', 252, 252, { face: -1, nod: -0.16 * p.cloud, h1: [lerp(12, 26, p.cloud), lerp(-44, -72, p.cloud)] }); person('old2', 120, 256, { nod: -0.14 * p.give, h1: [lerp(10, 30, p.give), lerp(-42, -76, p.give)] }); person('old3', 72, 254, { nod: -0.1 * p.give, h1: [lerp(10, 26, p.give), lerp(-42, -84, p.give)], h2: [lerp(-4, 18, p.give), lerp(-42, -82, p.give)] }); person('elder', 326, 256, { face: -1, nod: -0.14 * p.give, h1: [lerp(10, 28, p.give), lerp(-42, -80, p.give)] }); }); },
    /** 营里的两个人 */
    two({ now, p }) { const v = cam(p, now), s = Math.sin(now * 2) * 3; land(v, now, 'day', {}); camp(v, now, { smoke: 1 }); lens(v, 1, () => { tent(80, 238, 1.2); tent(330, 240, 1.25, { flip: -1 }); above(196, 226, 0.5, now); person('eldad', 170, 250, { nod: -0.1, h1: [30, -78 + s], h2: [18, -56] }); person('medad', 232, 252, { face: -1, nod: -0.12, h1: [28, -84 - s], h2: [22, -80 + s] }); person('woman', 100, 254, { h1: [14, -50] }); oval(118, 246, 10, 7, '#c2713f'); person('man', 312, 254, { face: -1, nod: 0.02, h1: [16, -48] }); person('child', 282, 256, { k: 0.62, face: -1, nod: -0.2 }); }); },
    run({ now, p }) { const v = cam(p, now); land(v, now, 'day', { go: now * 90 }); lens(v, 0.7, () => { g.save(); g.translate(-((now * 46) % 324), 0); Z.camp(now, { x0: -900, x1: 1500, y: 226, rows: 1, k: 1, people: 0, ...DC }); g.restore(); }); lens(v, 1, () => { person('lad', 200, 250, { step: now * 11, lean: 0.28, nod: -0.1, h1: [26 + Math.sin(now * 11) * 8, -62], h2: [-4 - Math.sin(now * 11) * 10, -50] }); for (let n = 0; n < 4; n++) { const u = un(now * 1.2 + n / 4); oval(180 - u * 50, 250 - u * 8, 5 + u * 9, 3 + u * 5, `rgba(240,214,170,${0.5 * (1 - u)})`); } }); },
    /** 约书亚和摩西。m：stop 他急 · ask 反问 · wish 望向营地 */
    talk({ now, p, B }) { const v = cam(p, now), m = B.p.m, s = Math.sin(now * 2.4); land(v, now, 'day', {}); lens(v, 1, () => { meeting(v, now, { x: 420, y: 224, k: 0.6 }); person('lad', 76, 250, { lean: 0.24, nod: 0.1, h1: [18, -44], breath: s * 1.6 }); person('joshua', 160, 252, { h1: m === 'stop' ? [36, -78 + s * 3] : [14, -46], h2: m === 'stop' ? [-22, -64] : null, nod: m === 'wish' ? 0.16 : -0.04, lean: m === 'stop' ? 0.12 : 0 }); person('mosesold', 250, 250, { face: -1, nod: m === 'wish' ? -0.1 : 0.06, h1: m === 'wish' ? [34, -84 + s] : [m === 'ask' ? 28 : 12, m === 'ask' ? -60 : -44], h2: m === 'wish' ? [-20, -72 - s] : null }); person('old2', 330, 254, { face: -1, h1: [14, -46] }); person('old3', 374, 252, { face: -1 }); }); },
    back({ now, p }) { const v = cam(p, now), st = now * 4; land(v, now, 'dusk', { go: now * 16 }); camp(v, now, { lit: 0.7, smoke: 1 }); lens(v, 1, () => { for (let n = 0; n < 20; n++) mini(150 - n * 24, 232 + (n % 3) * 7, 1.5, n, now, { walk: 1 }); ['old3', 'elder', 'old2'].forEach((w, i) => person(w, 60 + i * 52, 252 - (i % 2) * 4, { step: st + i, h1: [16, -48] })); person('mosesold', 232, 252, { step: st + 2, h1: [18, -56], nod: -0.04 }); staff(250, 252, 92); person('eldad', 288, 250, { step: st + 3 }); person('joshua', 336, 252, { step: st + 4 }); }); },
    /** 风和鹌鹑。near 靠近看 */
    wind({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', {}); camp(v, now, { x0: 120, lit: 0.4 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const u = un(n / 9 + now * 0.25), x = -300 + u * 1000, y = 40 + RN[n + 3] * 150; limb([[x, y], [x + 40, y - 3], [x + 90, y + 1]], `rgba(255,236,206,${0.34 * Math.sin(Math.PI * u)})`, 2); } for (let n = 0; n < 60; n++) { const u = un(RN[n + 40] + now * (0.09 + RN[n] * 0.05)), low = n % 2, x = -420 + u * 1240, y = low ? 196 + RN[n + 80] * 46 : lerp(20 + RN[n + 80] * 90, 190, u) + Math.sin(now * 3 + n) * 4; quail(x, y, low ? 1.25 : 0.8, now, 1, n * 2); } person('hungry', 300, 254, { face: -1, h1: [34, -66 + Math.sin(now * 2) * 5], h2: [28, -58] }); person('child', 344, 256, { k: 0.62, face: -1, h1: [26, -84], h2: [20, -88] }); }); },
    grab({ now, p }) { const v = cam(p, now), q = Math.sin(now * 3.4); land(v, now, 'dusk', { sun: [70, 160, 15] }); lens(v, 1, () => { for (let n = 0; n < 28; n++) { const u = un(RN[n + 40] + now * (0.1 + RN[n] * 0.05)); quail(-300 + u * 1000, 190 + RN[n + 80] * 56, 0.9, now, 1, n * 2); } file(420, 230, 9, now, { k: 1.3, gap: 42, load: 0 }); person('hungry', 170, 254, { lean: 0.4 + q * 0.08, nod: -0.1, h1: [38, -46 + q * 10], h2: [34, -40 - q * 10] }); heap(280, 256, 0.9, now, 11); person('woman2', 344, 256, { face: -1, lean: 0.4, h1: [36, -44 - q * 8], h2: [32, -38 + q * 8] }); }); },
    heaps({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', {}); lens(v, 1, () => { heap(300, 240, 1.4, now, 26); heap(70, 236, 1.2, now, 26); heap(430, 244, 1.5, now, 26); for (let n = 0; n < 12; n++) { const u = un(RN[n] + now * 0.12); limb([[90 + RN[n + 9] * 200 + Math.sin(now + n) * 8, 130 + u * 120], [95 + RN[n + 9] * 200 + Math.sin(now + n) * 8, 133 + u * 120]], '#f0e2c4', 2.6); } stoop('hungry', 150, 256, now); for (let n = 0; n < 5; n++) quail(200 + n * 13, 256 + (n % 2) * 3, 0.8, now, 0, n); for (const [u, w] of [[192, 246], [186, 240], [178, 232]]) limb([[u, w], [u + 4, w - 3]], '#fbf3df', 2); }); },
    /** 摊在营地四周 */
    spread({ now, p }) { const v = cam(p, now); land(v, now, 'day', { y: 186 }); lens(v, 0.85, () => { Z.camp(now, { x0: 20, x1: 400, y: 216, rows: 4, k: 0.5, smoke: 1, ...DC }); for (let r = 0; r < 4; r++) for (let n = 0; n < 48; n++) { const x = -330 + n * 23 + (r % 2) * 11; if (r > 1 || x < -10 || x > 420) quail(x, 206 + r * 13, 0.55 + r * 0.05, now, 0, n + r); } }); lens(v, 1, () => { poly([[-1500, 1200], [-1500, 230], [-40, 238], [90, 246], [128, 262], [160, 1200]], '#a87f58'); person('mosesold', 60, 246, { h1: [22, -52] }); staff(82, 246, 88); }); },
    /** 烤肉 */
    feast({ now, p }) { const v = cam(p, now), b = p.bite; land(v, now, 'dusk', {}); camp(v, now, { lit: 0.7, smoke: 1 }); lens(v, 1, () => { blaze(200, 250, 38, 30, now); for (const x of [160, 240]) limb([[x, 252], [x, 204]], '#6b4530', 4); limb([[152, 206], [248, 206]], '#8a5a34', 3); for (const u of [178, 200, 222]) { oval(u, 206, 8, 6, '#a8643a'); oval(u - 1, 204, 5, 3, '#d08a4c'); } const eat = (w, x, f, o = {}) => { person(w, x, 254, { face: f, sit: 1, seat: 18, nod: 0.08, h1: [lerp(28, 17, b), lerp(-36, -60, b)], h2: [22, -26], ...o }); oval(x + f * lerp(30, 18, b), 254 + lerp(-40, -64, b), 5, 4, '#a8643a'); }; eat('hungry', 116, 1); eat('man2', 290, -1); eat('woman2', 62, 1); eat('sailor2', 346, -1); }); },
    /** 位子空了 */
    gone({ now, p }) { const v = cam(p, now); land(v, now, 'night', {}); camp(v, now, { lit: 0.3, people: 0, ...NC }); lens(v, 1, () => { blaze(200, 250, 32, 20, now); for (const x of [160, 240]) limb([[x, 252], [x, 204]], '#6b4530', 4); limb([[152, 206], [248, 206]], '#8a5a34', 3); for (const [x, c, d] of [[118, '#8a5f4a', '#6b463a'], [290, '#5f7f8f', '#48626f'], [62, '#6a5c76', '#4f4459'], [350, '#7a6a4a', '#5c5037']]) { oval(x, 252, 32, 6, d); oval(x, 250, 30, 5, c); } dish(140, 249, 0.9); put(276, 248, 0.9, () => dish(0, 0), 1.2); limb([[100, 248], [112, 250]], '#e8dcc2', 2.4); }); },
    /** 挖土的人 */
    graves({ now, p }) { const v = cam(p, now), q = Math.sin(now * 2); land(v, now, 'dusk', { sun: null }); lens(v, 1, () => { for (let n = 0; n < 13; n++) { const x = 226 + (n % 7) * 62 + (n > 6 ? 28 : 0), y = n > 6 ? 250 : 232; oval(x, y, 23, 7, '#7c4d44'); oval(x - 2, y - 3, 20, 7, '#a06a56'); S.rock(x - 20, y + 2, 0.24, '#c9a088', '#8a6458'); } person('hungry', 128, 252, { lean: 0.4 + q * 0.1, nod: 0.2, h1: [38, -40 + q * 8], h2: [22, -44 + q * 4] }); limb([[138, 196 + q * 4], [184, 244 + q * 6]], '#8a5a34', 4); poly([[178, 238 + q * 6], [190, 238 + q * 6], [194, 254 + q * 5], [182, 254 + q * 5]], '#6b4530'); oval(196, 256, 20, 5, '#7c4d44'); person('woman', 40, 252, { nod: 0.4, h1: [14, -84], h2: [6, -50] }); person('elder', 4, 250, { nod: 0.34 }); mini(420, 246, 1.5, 2, now, { face: -1 }); mini(456, 250, 1.5, 6, now, { face: -1 }); }); },
    /** 早上又是一层吗哪 */
    again({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', {}); camp(v, now, { x0: 260 }); lens(v, 1, () => { white(230, 1); stoop('hungry', 160, 254, now * 0.5); dish(228, 254, 0.9, 0); mini(330, 238, 1.4, 3, now, { sit: 1 }); mini(20, 236, 1.4, 5, now, { sit: 1 }); }); },
    leave({ now, p }) { const v = cam(p, now), st = now * 4.4; land(v, now, 'day', { go: now * 22 }); lens(v, 0.6, () => Z.cloudBank(330, 40, 260, 50, now, 1, '#f8f2e4', '#d8d2c6')); lens(v, 0.75, () => file(480, 222, 44, now, { k: 0.85, gap: 17 })); lens(v, 1, () => { for (let i = 0; i < 4; i++) { file(210 - i * 116, 240, 5, now, { k: 1.25, gap: 20, o: i * 7 }); person(['old2', 'elder', 'old3', 'medad'][i], 240 - i * 116, 252, { step: st + i, h1: [18, -50] }); } person('mosesold', 316, 252, { step: st, h1: [18, -56] }); staff(334, 252, 92); S.dust(262, now, 0.2); }); },
    /** 哈洗录：摩西背后那顶帐棚里有两个人影 */
    hazeroth({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', {}); camp(v, now, { lit: 0.6 }); lens(v, 1, () => { tent(130, 240, 1.9, { lit: 0.9 }); const T = 0.5 + 0.5 * Math.sin(now * 1.7); person('miriam', 148, 242, { k: 0.62, h1: [22, -62 + T * 6] }); person('aaron', 188, 243, { k: 0.62, face: -1, nod: 0.12, h1: [14, -46] }); person('mosesold', 300, 252, { step: null, nod: 0.04, h1: [18, -52] }); staff(318, 252, 90); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
