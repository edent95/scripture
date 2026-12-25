// 《撒母耳记下》第 17 章，「讲成故事」的写法：亚希多弗要今夜就追，户筛替大卫争来一夜；口信、水井、约旦河，一头驴回家，对岸有人送来吃的。
// 桌上的杯子就是大卫，豆子是跟着他的人。耶路撒冷的宫殿、城门在 david-stage.js，长相在 bible-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, GATE, davidStage } from './david-stage.js';

const HL = { cx: 200, cy: 140, z: 0.9, ah: 158, hu: -80, bean: 0, sweep: 0, more: 0, out: 0, anod: 0, grip: 0, turn: 0, toss: 0, speak: 0, up: 0 };
const YD = { cx: 200, cy: 150, z: 1, men: 460, down: 0, lid: 0, seed: 0, srv: 520, foot: 0, wx: 128, fire: 0 };
const START = {
  hall: HL, hush: { ...HL, bean: 1, sweep: 1 }, sand: { ...HL, bean: 1, sweep: 1, ah: 64, hu: 158, turn: 1 }, grasp: { ...HL, bean: 1, sweep: 1, hu: 120, turn: 1 }, sand2: { ...HL, bean: 1, sweep: 1, more: 1, ah: 64, hu: 158, turn: 1 },
  flee: { cx: 200, cy: 140, z: 0.8 }, vow: { cx: 200, cy: 150, z: 1.2 }, bear: { cx: 200, cy: 150, z: 1 }, pit: { cx: 200, cy: 150, z: 1 },
  vast: { cx: 200, cy: 150, z: 1.6 }, rope: { cx: 200, cy: 150, z: 0.8, pull: 0 }, light: { cx: 210, cy: 120, z: 0.8, beam: 0 },
  front: { cx: 210, cy: 150, z: 1.1, hx: 210 }, room: { cx: 210, cy: 150, z: 1.1, hx: 90 },
  spring: { cx: 200, cy: 150, z: 1, mx: -60, low: 0, boy: 0 }, tell: { cx: 200, cy: 150, z: 1.3, mx: 150, low: 0, boy: 0 }, gate: { cx: 230, cy: 150, z: 1, mx: 232 },
  road: { cx: 200, cy: 150, z: 1.2 }, yard: YD, search: { ...YD, men: 236, down: 1, lid: 1, seed: 1, wx: 150, srv: 312, fire: 1 }, shaft: { cx: 200, cy: 130, z: 1 }, out: { ...YD, men: 236, down: 1, lid: 1, seed: 1, srv: 700 },
  camp: { cx: 200, cy: 150, z: 0.8, men: -120, wake: 0, stand: 0 }, river: { cx: 200, cy: 150, z: 0.85 }, bank: { cx: 200, cy: 150, z: 0.8 }, watch: { cx: 200, cy: 130, z: 1.3 },
  leave: { cx: 220, cy: 140, z: 0.9, ax: 232 }, home: { cx: 200, cy: 150, z: 1.2, give: 0 }, dark: { cx: 200, cy: 150, z: 1, lamp: 1 }, tomb: { cx: 200, cy: 150, z: 0.9 },
  maha: { cx: 200, cy: 150, z: 1, don: 640, open: 0 }, tents: { cx: 200, cy: 140, z: 0.7 }, night: { cx: 210, cy: 140, z: 0.9 },
};
export const BEATS = chain(START, [
  ['天刚擦黑', 'hall', 7, { cx: 214, cy: 138, z: 1.05 }],
  ['丢下京城', 'flee', 7, { cx: 206, cy: 150, z: 1.05 }],
  ['押沙龙转向一个老人', 'hall', 6, { cx: 236, cy: 162, z: 1.6, turn: 0, speak: 0.4 }],
  ['在桌上放了一只杯子', 'hall', 7, { cx: 206, cy: 186, z: 2.7, bean: 1, speak: 0 }],
  ['老人的手一扫', 'hall', 7, { cx: 214, cy: 196, z: 3.1, sweep: 1 }],
  ['杯子就是押沙龙的父亲', 'hall', 7, { cx: 262, cy: 176, z: 2, speak: 0 }],
  ['那句话没有说出来', 'hall', 6, { cx: 300, cy: 138, z: 2, anod: -0.1, up: 1 }],
  ['户筛是大卫的老朋友', 'vow', 8, { cx: 204, cy: 172, z: 1.75 }],
  ['户筛进来了', 'hush', 7, { cx: 180, cy: 148, z: 1.1, hu: 120 }],
  ['也看见了滚到桌边的豆子', 'hush', 7, { cx: 206, cy: 198, z: 2.9 }],
  ['得让他们等', 'hush', 6, { cx: 126, cy: 158, z: 2.6 }],
  ['亚希多弗转过头来看着他', 'hush', 6, { cx: 142, cy: 160, z: 1.7, turn: 1, speak: 1 }],
  ['丢了崽的母熊', 'bear', 7, { cx: 206, cy: 176, z: 1.5 }],
  ['现在他藏在某个坑里', 'pit', 8, { cx: 200, cy: 164, z: 1.25 }],
  ['攥紧了', 'grasp', 6, { cx: 306, cy: 164, z: 2.7, grip: 1, anod: 0.25 }],
  ['户筛抓起一把豆子', 'sand', 8, { cx: 200, cy: 180, z: 2.2, more: 1, toss: 1 }],
  ['押沙龙坐直了', 'vast', 8, { cx: 196, cy: 140, z: 1.1 }],
  ['全以色列带绳子来', 'rope', 8, { cx: 210, cy: 150, z: 1.05, pull: 1 }],
  ['比划起拉绳子', 'sand2', 6, { cx: 226, cy: 152, z: 1.5, more: 1, up: 1, toss: 0 }],
  ['这笔账', 'sand2', 7, { cx: 112, cy: 160, z: 1.8, turn: 0, up: 0 }],
  ['没有人看他', 'sand2', 6, { cx: 72, cy: 158, z: 2.7, speak: 1 }],
  ['经文在这里写了一句缘故', 'light', 9, { cx: 210, cy: 104, z: 1, beam: 1 }],
  ['人都散了', 'sand2', 7, { cx: 216, cy: 184, z: 2, out: 1, up: 0, anod: 0 }],
  ['转过墙角', 'front', 7, { cx: 330, cy: 160, z: 1.5, hx: 380 }],
  ['他找到两个祭司', 'room', 6, { cx: 200, cy: 150, z: 1.25, hx: 160 }],
  ['压低了声音', 'room', 7, { cx: 194, cy: 164, z: 2.2 }],
  ['已经等在城外的泉水边', 'spring', 7, { cx: 214, cy: 158, z: 1.25 }],
  ['一个婢女顶着水罐', 'gate', 8, { cx: 170, cy: 158, z: 1.4, mx: 128 }],
  ['她放下水罐', 'tell', 7, { cx: 206, cy: 182, z: 1.9, low: 1 }],
  ['坡上有一个少年人', 'tell', 6, { cx: 304, cy: 100, z: 1.9, boy: 0 }],
  ['两个人也拔腿就跑', 'road', 7, { cx: 206, cy: 158, z: 1.5 }],
  ['跑到巴户琳', 'yard', 7, { cx: 230, cy: 158, z: 1.25, men: 236 }],
  ['两个人抓住绳子', 'yard', 7, { cx: 236, cy: 172, z: 1.8, down: 1 }],
  ['厚厚地撒在上面', 'yard', 8, { cx: 220, cy: 186, z: 2.1, lid: 1, seed: 1, wx: 186 }],
  ['押沙龙的仆人闯进来了', 'yard', 7, { cx: 246, cy: 154, z: 1.1, srv: 312, fire: 1, wx: 150 }],
  ['井底下', 'shaft', 8, { cx: 200, cy: 150, z: 1.25 }],
  ['他们过了小河去了', 'search', 6, { cx: 172, cy: 160, z: 1.9, srv: 312, down: 1, lid: 1, seed: 1, fire: 1, wx: 150, men: 236 }],
  ['就踩在谷子边上', 'search', 6, { cx: 280, cy: 206, z: 2.9, foot: 1 }],
  ['火光远了', 'search', 7, { cx: 216, cy: 150, z: 1.05, srv: 640, foot: 0, fire: 0 }],
  ['头顶上全是星星', 'out', 7, { cx: 230, cy: 154, z: 1.45, down: 0, lid: 0, seed: 0.35 }],
  ['跟着大卫的人睡了一地', 'camp', 7, { cx: 214, cy: 160, z: 1.1 }],
  ['起来，赶快过河', 'camp', 7, { cx: 206, cy: 162, z: 1.5, men: 150 }],
  ['坐在大卫桌边的', 'camp', 6, { cx: 236, cy: 172, z: 2.6 }],
  ['一个人推醒一个人', 'camp', 7, { cx: 200, cy: 150, z: 0.95, wake: 1, stand: 1 }],
  ['河水是黑的', 'river', 7, { cx: 190, cy: 164, z: 1.35 }],
  ['大卫站在水里', 'river', 7, { cx: 136, cy: 178, z: 1.75 }],
  ['天亮了，对岸', 'bank', 7, { cx: 200, cy: 156, z: 1.1 }],
  ['户筛替他们争来的', 'watch', 7, { cx: 190, cy: 160, z: 1.9 }],
  ['亚希多弗看明白了', 'leave', 7, { cx: 226, cy: 158, z: 1.4 }],
  ['他给驴备上鞍', 'leave', 8, { cx: 130, cy: 160, z: 1.3, ax: 70 }],
  ['都交代清楚', 'home', 7, { cx: 200, cy: 166, z: 1.7, give: 1 }],
  ['然后他上吊死了', 'dark', 8, { cx: 196, cy: 160, z: 1.35, lamp: 0 }],
  ['他最后想了些什么', 'tomb', 8, { cx: 206, cy: 160, z: 1.2 }],
  ['大卫到了玛哈念', 'maha', 7, { cx: 190, cy: 160, z: 1.2 }],
  ['帐篷一顶挨着一顶', 'tents', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['替他领军的人叫亚玛撒', 'tents', 6, { cx: 226, cy: 166, z: 1.9 }],
  ['路上来了几头驴', 'maha', 7, { cx: 230, cy: 156, z: 1, don: 330 }],
  ['他们卸下铺盖和碗', 'maha', 7, { cx: 316, cy: 176, z: 1.6, don: 330, open: 1 }],
  ['两只手捧着碗', 'maha', 7, { cx: 150, cy: 194, z: 2.5, don: 330, open: 1 }],
  ['那天夜里', 'night', 9, { cx: 200, cy: 160, z: 1.5 }],
]);

/** 这两章的配角（主角和常见配角在 bible-stage.js 与 david-stage.js）。耶路撒冷以外的那座城玛哈念用 MAHA 的墙色 */
const Q = (base, more) => ({ ...FOLK[base], ...more });
const Q0 = (base, more) => ({ ...DAVID_FOLK[base], ...more });
const CREW = {
  ...DAVID_FOLK, absalom: { ...FOLK.absalom, crown: 0 }, hushai: Q0('hushai', { wrap: undefined }), // 押沙龙不戴王冠；户筛从橄榄山回来就是撕了衣、不包头巾的样子
  ahimaaz: Q('david', { hair: '#2a1c1a', beard: 0, cloth: '#e6d9b8', top: '#e6d9b8', shade: '#c0b28c', sash: '#3f6f9f', gown: 0 }),
  jonathanb: Q('david', { hair: '#4a3024', beard: 0, cloth: '#b9c79a', top: '#b9c79a', shade: '#93a174', sash: '#7a5a3a', gown: 0 }),
  amasa: Q('joab', { hair: '#5c3a22', beard: '#5c3a22', cloth: '#7f8a5a', top: '#7f8a5a', shade: '#626b44', sash: '#e0b060' }),
  cushite: Q('servant', { skin: '#5a3a2c', hair: '#17110f', cloth: '#e0cfa0', top: '#e0cfa0', shade: '#b9a878', sash: '#a83f34', far: '#4a2e22' }),
  shobi: Q('man', { cloth: '#6f8f5a', top: '#6f8f5a', shade: '#547043', sash: '#f0d9a0', turban: '#c96a4c' }), machir: Q('man2', { cloth: '#4f7f8a', top: '#4f7f8a', shade: '#3a626b', wrap: '#e6d8b4', band: '#3a626b' }),
  dad: Q('davidking', { crown: 0, wrap: '#33496b', band: '#33496b' }), // 逃难时的大卫：没有王冠，蒙着头
  foe: Q('soldier', { cloth: '#b07a3c', top: '#b07a3c', shade: '#8a5c2a', sash: '#f4cf7d', turban: '#8a6a4a', beard: '#1d1518' }),
  absy: Q('child', { hair: '#3a1f18', cloth: '#d99a4a', top: '#d99a4a', shade: '#b37a32', sash: '#f4cf7d' }), lad: Q('child', { cloth: '#a8895a', top: '#a8895a', shade: '#856a42' }), eldb: Q('elder', { cloth: '#7f8a7a', top: '#7f8a7a', shade: '#626c5e', hair: '#a89c90', beard: '#a89c90', wrap: '#d9cfba', band: '#626c5e' }),
};
const MAHA = { c: '#cdab86', d: '#a98665' };
const MANY = ['man', 'woman', 'elder', 'man2', 'child', 'woman2', 'servant', 'guard'];
const un = (x) => ((x % 1) + 1) % 1;

/** 押沙龙的长发（和 14 章同一个画法，不戴王冠），和户筛撕开的衣服：包一层 person */
const dressed = (S) => {
  const { poly, limb, put } = S, plain = S.person;
  const person = (who, x, y, o = {}) => {
    plain(who, x, y, o); if (who !== 'absalom' && who !== 'hushai') return;
    const { sit = 0, seat = 14, lean = 0, nod = 0, step = null } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod, a = sh[0] + Math.sin(n) * 15, b = sh[1] - Math.cos(n) * 15;
    put(x, y, o.k ?? 1, () => {
      if (who !== 'absalom') { const [p, q] = sh; poly([[p + 9, q + 3], [p + 1, q + 1], [p + 3, q + 16], [p + 6, q + 30]], '#a8714a'); limb([[p + 9, q + 3], [p + 6, q + 30], [p + 1, q + 1]], '#3f5239', 1.3); return; }
      const w = Math.sin(step ?? 0) * 2, e = sh[1] + 42; poly([[a - 12, b - 5], [a - 5, b - 4], [a - 5, b + 9], [sh[0] - 5, sh[1] + 8], [sh[0] - 7 + w, e], [sh[0] - 12 + w, e + 4], [sh[0] - 18 + w, e - 2], [sh[0] - 17, sh[1] + 8]], '#3a1f18'); for (const u of [0, 1]) limb([[a - 9 + u * 3, b], [sh[0] - 14 + u * 5, sh[1] + 10], [sh[0] - 14 + u * 4 + w, e - 4]], '#5c3426', 1.5);
    }, 0, o.face ?? 1);
  };
  return { ...S, person };
};

const kitOf = (K) => {
  const { g } = K, S = dressed(bibleStage(K, CREW)), D = davidStage(S), { limb, box, oval, glow, put, person, poly, soldier, blaze, fade } = S;
  const last = {};
  /** 会走的人：脚步跟着走过的距离，停下就站好；朝着走的方向，没走就朝 face */
  const mover = (id, who, x, y, o = {}) => { const was = last[id] ?? x, go = Math.abs(x - was) > 0.03; last[id] = x; person(who, x, y, { ...o, face: go ? Math.sign(x - was) : o.face ?? 1, step: go ? x * 0.12 : null, lean: go ? (o.run ? 0.28 : 0.06) : o.lean ?? 0, ...(go && !o.keep ? { h1: o.run ? [18, -62 + Math.sin(x * 0.12) * 6] : undefined, h2: undefined } : {}) }); return go; };
  /** 原地跑的样子（镜头跟着他） */
  const runner = (who, x, y, now, o = {}) => person(who, x, y - Math.abs(Math.sin(now * 9)) * 2.5, { face: 1, lean: 0.3, step: now * 9, h1: [16 + Math.sin(now * 9) * 10, -62], h2: [6 - Math.sin(now * 9) * 12, -58], ...o });
  const spear = (x, y, h = 124) => { limb([[x, y], [x, y - h]], '#7a5636', 2.6); poly([[x - 4, y - h], [x, y - h - 14], [x + 4, y - h]], '#d5dade'); };
  const torch = (x, y, now) => { limb([[x, y], [x, y - 22]], '#6b4530', 3.4); blaze(x, y - 20, 9, 18, now); };
  /** 天黑：把画好的东西压成夜色 */
  const dim = (a, c = '14,18,58') => { if (a > 0.01) box(-1600, -900, 3600, 2200, `rgba(${c},${a})`); };
  /** 小人阵列：rows 排，每排 n 个，往右错开 */
  const host = (x, y, rows, n, k, c, d, { gap = 13, dy = 7, now = 0, go = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let q = 0; q < n; q++) { const i = (r * 31 + q * 7) % 300, kk = k * (1 + r * 0.07); soldier(x + q * gap * k + (r % 2) * 6 * k + RN[i] * 4, y + r * dy * k + (go ? Math.abs(Math.sin(now * 6 + i)) * -1.4 * k : 0), kk, r % 3 === 1 ? d : c, '#a26a44'); } };
  /** 树干：从地上一直伸出画面 */
  const trunk = (x, y, w, c, d) => { poly([[x - w * 0.9, y + 4], [x - w * 0.5, y - 40], [x - w * 0.42, y - 420], [x + w * 0.42, y - 420], [x + w * 0.5, y - 40], [x + w, y + 4]], c); poly([[x + w * 0.1, y + 2], [x + w * 0.16, y - 420], [x + w * 0.42, y - 420], [x + w * 0.5, y - 40], [x + w, y + 4]], d); };
  const crown = (x, y, k, c, now = 0) => { for (let n = 0; n < 9; n++) oval(x + Math.cos(n * 2.4) * 40 * k * (0.4 + RN[n] * 0.7) + Math.sin(now * 0.7 + n) * 1.2, y + Math.sin(n * 2.4) * 17 * k, 27 * k, 18 * k, c); };
  /** 骑骡子的人 */
  const mule = (x, y, k, now, who, { go = 1, face = 1, ...o } = {}) => { S.donkey(x, y, k * 1.35, now, { go, face, c: '#8a6248' }); if (who) { const b = go ? Math.sin(now * 10) * 1.5 : 0; put(x, y - 54 * k + b, k, () => { person(who, -2, 38, { sit: 1, seat: 38, lean: 0.12, h1: [24, -56], h2: [20, -54], ...o }); }, 0, face); limb([[x + 22 * k * face, y - 72 * k + b], [x + 38 * k * face, y - 72 * k]], '#5a3a2a', 1.6); } };
  /** 裹着毯子睡在地上的人 */
  const sleeper = (x, y, k, c, face = 1) => put(x, y, k, () => { poly([[-30, 0], [-26, -11], [-4, -15], [18, -12], [24, 0]], c); limb([[-28, -1], [22, -1]], 'rgba(0,0,0,.18)', 3); oval(30, -7, 7.5, 7, '#2a1c1a'); oval(32, -5.4, 5.6, 5.4, '#a26a44'); }, 0, face);
  return { g, S, D, mover, runner, spear, torch, dim, host, trunk, crown, mule, sleeper, fade, glow };
};

const sets = (K) => {
  const { S, D, mover, runner, spear, torch, dim, host, mule, sleeper } = kitOf(K);
  const { g, poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, ridge, flat, donkey, well, jar, tent, house, bush, rock, blaze, above, stars } = { ...S, g: K.g };
  const dusty = (y, c, n = 26, o = 0) => { for (let q = 0; q < n; q++) box(-420 + RN[q + o] * 1260, y + RN[q + o + 40] * 60, 12, 2, c, 1); };
  /** 桌上的豆子。side 看过去是一排：b 撒了多少，s 扫开多少，m 户筛撒的那些 */
  const beans = (b, s, m) => {
    for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1, near = 230 + e * (9 + (n % 11) * 1.7), far = 230 + e * (22 + RN[n + 4] * 40), off = Math.abs(far - 230) > 46 ? cl((s - 0.6) * 2.5) : 0, x = lerp(near, far + e * off * 8, s), y = lerp(200 - (n % 3) * 2.2, 200.6, s) + off * 44; if (n < b * 22) oval(x, y - (1 - cl(b * 22 - n)) * 24, 1.9, 1.5, n % 3 ? '#8f4a2c' : '#c98a4a'); }
    for (let n = 0; n < 96 * m; n++) { const e = n % 2 ? 1 : -1, u = RN[n + 60], x = 230 + e * (8 + u * 34), h = 9 * (1 - u) * RN[n + 160]; oval(x, 200.4 - h, 1.9, 1.5, ['#8f4a2c', '#c98a4a', '#a9683a'][n % 3]); }
  };
  const hall = ({ now, p }) => {
    const v = cam(p, now); D.hall(v, now, { time: 'dusk' });
    lens(v, 1, () => {
      const gone = -420 * p.out, tug = Math.sin(now * 2.4) * 5 * p.up;
      mover('e1', 'elder', 206 + gone, 235, { face: 1, nod: 0.12 + p.anod * 0.5, k: 0.97 }); mover('e2', 'eldb', 268 + gone, 235, { face: -1, nod: 0.1, k: 0.97, lean: 0.12 * p.up, h1: p.up > 0.3 ? [22 + tug, -66] : undefined, h2: p.up > 0.3 ? [30 + tug, -64] : undefined }); mover('e3', 'man2', 12 + gone, 236, { face: 1, nod: 0.1 });
      const tall = p.grip > 0.1 ? 0.08 : 0; person('absalom', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, nod: p.anod, lean: tall, h1: [lerp(20, 17, p.grip), -45 - 8 * p.up * (p.hu > 0 ? 0 : 1)], h2: [14, -44], breath: Math.sin(now * 1.6) * 0.5 });
      box(300, 170, 26, 5, '#c98a3a', 2); oval(302, 171, 4.4 - p.grip * 0.7, 4.4, '#b57c55');
      D.table(188, 238, 84, { cloth: 0, food: 0 }); if (p.bean > 0.02 || p.sweep > 0) beans(p.bean, p.sweep, p.more); if (p.bean > 0.02) D.cup(230, 200, 1.45);
      const work = p.bean > 0.02 && p.sweep < 0.98 && p.ah > 120 && p.hu < 0, reachx = lerp(34, 52, p.sweep);
      mover('ah', 'ahithophel', p.ah + gone * 0.9, 243, { face: p.turn > 0.5 && p.ah > 120 ? -1 : 1, lean: work ? 0.4 : 0.05, nod: work ? 0.2 : p.ah < 120 ? 0.3 - p.speak * 0.35 : 0, h1: work ? [reachx, -46] : p.speak > 0.1 && p.ah < 120 ? [24, -58] : [14, -50], h2: work ? undefined : [12, -48] });
      if (p.hu > -70) mover('hu', 'hushai', p.hu + gone * 0.8, 246, { face: 1, lean: p.toss > 0.05 ? 0.34 : 0.03, h1: p.toss > 0.05 ? [40, -56 + Math.sin(now * 3) * 6] : p.speak > 0.3 && p.ah > 120 ? [28, -70] : [14, -50], h2: [12, -48], nod: 0.05 });
      if (p.toss > 0.3 && p.more < 0.99) for (let n = 0; n < 9; n++) { const u = un(now * 1.3 + n / 9); oval(202 + n * 5, 190 + u * 10, 1.9, 1.5, '#c98a4a'); }
      for (const x of [96, 420]) glow(x, 140, 120, 0.16, '255,190,110');
    });
  };
  /** 逃出城的人：山路，傍晚 */
  const flee = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [70, 130, 17], hills: ['#7f4d68', '#64405f'], y: 186 });
    lens(v, 0.5, () => { box(-60, 150, 150, 40, '#8a5f62', 2); D.merlons(-60, 88, 150, 1, '#8a5f62'); box(0, 126, 44, 30, '#9a6a68', 2); });
    lens(v, 1, () => { flat(222, '#8a5a50'); poly([[-900, 236], [1300, 236], [1300, 262], [-900, 262]], '#a87058'); dusty(266, '#744a44'); for (const x of [-180, 20, 390, 560]) bush(x, 226, 0.9, '#6a5f4a');
      [['elder', 60], ['child', 92], ['woman', 118], ['man', 156], ['woman2', 190], ['child', 214]].forEach(([w, x], n) => person(w, x, 250 + (n % 2) * 5, { k: w === 'child' ? 0.6 : 1, step: now * 3.4 + n * 1.7, nod: 0.25, lean: 0.12 })); person('dad', 286, 252, { step: now * 3.4, nod: 0.42, lean: 0.14 }); for (let n = 0; n < 3; n++) person(['soldier', 'man', 'soldier'][n], 330 + n * 40, 246 + n * 3, { step: now * 3.4 + n, nod: 0.15, lean: 0.1 }); donkey(12, 252, 1, now, { load: 1, go: 1 }); });
  };
  /** 大卫托付户筛 */
  const vow = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 17], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { flat(226, '#8a5a50'); dusty(250, '#744a44'); S.tree(70, 238, 1.5, '#6f7f55', '#58683f'); S.tree(370, 236, 1.2, '#6f7f55', '#58683f'); rock(330, 246, 0.8, '#8c6a62', '#70524e');
      person('dad', 176, 246, { face: 1, h1: [32, -72], nod: 0.1, breath: Math.sin(now * 1.4) * 0.5 }); person('hushai', 232, 246, { face: -1, nod: 0.3, h1: [20, -60], h2: [16, -56] }); });
  };
  /** 比方：丢了崽的母熊 */
  const bear = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [310, 60, 14], hills: ['#28305a', '#20274b'], y: 190 }); lens(v, 1, () => { flat(226, '#2f3050'); for (const [x, k] of [[-90, 1.2], [40, 0.9], [350, 1.2], [470, 1]]) rock(x, 236, k, '#4a4866', '#3a3854'); dusty(250, '#42426a');
      const t = Math.sin(now * 1.6), c = '#6a4634', d = '#50342a', X = 200, Y = 246; for (const [u, q] of [[-40, d], [30, d]]) limb([[X + u, Y - 34], [X + u + 2, Y - 3]], q, 17); oval(X - 6, Y - 48, 56, 30, c); oval(X + 24, Y - 62, 26, 22, c); for (const [u, w] of [[-28, 0], [44, t * 3]]) { limb([[X + u, Y - 36], [X + u + 3 + w, Y - 4]], c, 18); oval(X + u + 8 + w, Y - 4, 12, 5.5, c); }
      put(X + 58, Y - 66 + t * 3, 1, () => { oval(-8, -15, 7, 7, d); oval(7, -17, 6.4, 6.4, c); oval(0, 0, 21, 18, c); poly([[8, -10], [33, -4], [34, 6], [10, 13]], '#8a6248'); oval(33, -1, 4, 3.4, '#241a1c'); poly([[14, 9], [33, 7], [30, 13 + t * 2], [16, 15 + t * 2]], '#3a1f22'); oval(9, -5, 1.9, 1.9, '#f1d9a0'); }, -0.18); });
  };
  /** 户筛说的那个坑：黑夜里，他们等着 */
  const pit = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [80, 50, 11], hills: ['#28305a', '#20274b'], y: 176 }); lens(v, 1, () => { flat(206, '#34355a');
      for (let n = 0; n < 5; n++) person(n % 2 ? 'foe' : 'soldier', 296 + n * 34, 208 - (n % 2) * 4, { k: 0.72, face: -1, step: now * 2 + n, lean: 0.12 }); for (const n of [0, 2, 4]) torch(280 + n * 34, 172, now + n);
      poly([[20, 206], [44, 250], [92, 268], [210, 268], [250, 250], [262, 206], [900, 204], [1900, 206], [1900, 900], [-1600, 900], [-1600, 206]], '#2a2a4a'); poly([[20, 206], [44, 250], [92, 268], [210, 268], [250, 250], [262, 206]], '#171832');
      for (const [w, x, y] of [['guard', 74, 256], ['dad', 124, 264], ['joab', 172, 264], ['guard', 216, 256]]) { person(w, x, y, { sit: 1, seat: 24, lean: 0.3, nod: -0.25, h1: [26, -52], h2: [18, -44] }); limb([[x + 18, y + 2], [x + 34, y - 74]], '#8a6a48', 2.4); poly([[x + 31, y - 73], [x + 37, y - 87], [x + 38, y - 72]], '#c5ccd6'); }
      for (const [x, k] of [[8, 0.7], [272, 0.6]]) rock(x, 210, k, '#4a4866', '#3a3854'); });
  };
  /** 户筛给他看的画面：他骑在最前面，后面全是人 */
  const vast = ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [320, 34, 16], hills: ['#c9b48f', '#b79c74'], y: 172 }); lens(v, 0.75, () => { flat(176, '#d2b27c'); for (let r = 0; r < 7; r++) for (let n = 0; n < 64; n++) { const k = 0.34 + r * 0.075; oval(-460 + n * 20 + (r % 2) * 9 + RN[(n + r * 60) % 500] * 6, 178 + r * 5, 3.4 * k, 7 * k, r % 2 ? '#a9713c' : '#8f5a34'); } });
    lens(v, 1, () => { host(-420, 208, 4, 54, 1.05, '#b07a3c', '#8c3a34', { now, go: 1, gap: 17, dy: 9 }); for (let n = 0; n < 7; n++) S.banner(-260 + n * 130, 226, 74, n % 2 ? '#c2413c' : '#e0a040', now); flat(246, '#d9bb84'); dusty(256, '#b8976a'); mule(200, 256, 1.12, now, 'absalom', { go: 1 }); S.dust(262, now, 0.2); });
  };
  /** 绳子套住一座城，往山谷里拖 */
  const rope = ({ now, p }) => {
    const v = cam(p, now), x = 262 - p.pull * 26, jig = Math.sin(now * 5) * 0.8 * (p.pull > 0.02 ? 1 : 0); sky('noon', v, now, { hills: ['#c9b48f', '#b79c74'], y: 186 }); lens(v, 1, () => {
      poly([[-1600, 262], [120, 252], [210, 216], [460, 208], [1900, 206], [1900, 900], [-1600, 900]], '#c8a56e'); poly([[-1600, 280], [90, 268], [180, 240], [260, 900], [-1600, 900]], '#b38f5c');
      put(x + jig, 216, 1, () => { box(-8, -44, 150, 46, '#d9bd92', 2); D.merlons(-8, 140, -44, 1, '#d9bd92'); for (const u of [10, 48, 88]) { box(u, -72, 32, 34, u === 48 ? '#cba97a' : '#e2caa0', 1); box(u + 9, -62, 8, 10, '#6a4f3a', 1); } box(56, -26, 24, 28, '#6a4a34', 3); box(-8, -14, 150, 3, '#b99c70'); }, -0.05 * p.pull); for (let n = 0; n < 8; n++) { const u = un(now * 0.7 + n / 8); rock(x - 6 - u * 40, 218 + u * 34, 0.22, '#a88a66', '#8c6f50'); }
      for (let r = 0; r < 3; r++) { const y0 = 228 + r * 16; limb([[x - 6, 190 + r * 6], [150 - r * 8, y0 - 26], [-120, y0 - 14]], '#8a6238', 2.6); for (let n = 0; n < 6; n++) person(MANY[(n * 3 + r) % 4 === 1 ? 0 : (n * 3 + r) % 4], 146 - r * 8 - n * 34, y0 + n * 1.6, { k: 0.44, face: -1, lean: 0.42, step: now * 2.4 + n + r, h1: [-14, -62], h2: [-18, -58] }); } S.dust(262, now, 0.2); });
  };
  const light = ({ now, p }) => { const v = cam(p, now); D.front(v, now, { time: 'dusk', open: 0 }); lens(v, 1, () => above(210, 190, p.beam, now)); };
  const front = ({ now, p }) => { const v = cam(p, now); D.front(v, now, { time: 'dusk', open: 0.3 }); lens(v, 1, () => { for (const x of [112, 306]) { person('guard', x, 242, { face: x < 200 ? 1 : -1 }); spear(x + (x < 200 ? 14 : -14), 242, 112); } mover('hf', 'hushai', p.hx, 252, { run: p.hx > 300, face: 1 }); }); };
  const room = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'dusk', bed: 0 }); lens(v, 1, () => { D.table(300, 240, 60, { cloth: 1, food: 0 }); S.oil(330, 202, 0.8, now); person('zadok', 214, 246, { face: -1, nod: 0.2, lean: 0.12, h1: [16, -52] }); person('abiathar', 254, 244, { face: -1, nod: 0.18, lean: 0.12 }); mover('hr', 'hushai', p.hx, 247, { face: 1, lean: 0.14, h1: [26, -66 + Math.sin(now * 2) * 3], h2: [20, -60] }); }); };
  /** 城外的泉水 */
  const spring = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [40, 128, 17], hills: ['#7f4d68', '#64405f'], y: 170 });
    lens(v, 0.6, () => { box(-120, 116, 260, 34, '#8a5f62', 2); D.merlons(-120, 138, 116, 0.9, '#8a5f62'); });
    lens(v, 1, () => { flat(222, '#7d5a4e'); poly([[230, 226], [280, 170], [340, 142], [460, 130], [1900, 120], [1900, 240], [230, 240]], '#6f4c4c'); poly([[262, 192], [340, 142], [460, 130], [1900, 120], [1900, 128], [470, 138], [350, 152]], '#8a6058');
      person('lad', 352, 144, { k: 0.6, face: -1, lean: 0.35, h1: [20, -70], nod: 0.1 }); bush(376, 144, 0.7, '#5f6a4a'); bush(300, 176, 0.8, '#5f6a4a');
      for (const [x, k] of [[250, 1.3], [292, 1.1], [324, 0.9]]) rock(x, 238, k, '#8c7068', '#6d5450'); limb([[300, 230], [298, 244], [292, 258], [282, 270]], '#8fc0d2', 6); oval(232, 276, 74, 10, '#4f7f96'); oval(228, 275, 58, 6, '#6fa3b4'); for (let n = 0; n < 2; n++) { const u = un(now * 0.5 + n / 2); g.beginPath(); g.ellipse(248, 275, 6 + u * 30, 1 + u * 5, 0, 0, 6.28); g.strokeStyle = `rgba(230,240,240,${0.6 * (1 - u)})`; g.lineWidth = 1.3; g.stroke(); }
      person('ahimaaz', 206, 252, { sit: 1, seat: 22, legs: 'cross', face: p.mx > 0 ? -1 : 1, nod: p.low * 0.15, lean: 0.12 }); person('jonathanb', 262, 254, { sit: 1, seat: 22, legs: 'cross', face: -1, lean: 0.15 });
      if (p.mx > -50) { person('maid', p.mx, 256, { face: 1, lean: 0.5 * p.low, nod: 0.2 * p.low, h1: [28, -56], h2: [18, -48] }); jar(p.mx - 26, 262, 0.8); } for (const x of [-60, 60]) S.tree(x, 236, 1.2, '#5a6a48', '#47553a'); });
  };
  const gate = ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time: 'dusk' }); lens(v, 1, () => { person('guard', 288, 244, { face: -1, nod: 0.05 }); spear(274, 244, 118); const go = mover('mg', 'maid', p.mx, 250, { face: -1, keep: 1, h1: [6, -116] }); jar(p.mx + (go ? Math.sin(p.mx * 0.24) : 0), 250 - 108, 0.8); limb([[p.mx - 6, 250 - 108], [p.mx + 6, 250 - 108]], '#dfe6dc', 4); }); };
  const road = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.3, () => ridge(190, 26, '#5f3d62', 0.012, now * 0.12)); lens(v, 1, () => { flat(220, '#5f4450'); poly([[-900, 236], [1300, 236], [1300, 266], [-900, 266]], '#7d5a58'); for (let n = 0; n < 9; n++) { const x = 900 - un(n / 9 + now * 0.14) * 1400; (n % 3 ? bush : rock)(x, 232 + (n % 2) * 44, 0.8, '#4f4a48', '#3f3a40'); }
      for (let n = 0; n < 6; n++) limb([[60 - n * 26 - un(now * 2 + n / 6) * 30, 196 + n * 9], [40 - n * 26 - un(now * 2 + n / 6) * 30, 196 + n * 9]], 'rgba(255,230,200,.25)', 1.6); runner('jonathanb', 158, 254, now + 0.4); runner('ahimaaz', 236, 256, now, { lean: 0.42, h1: [26 + Math.sin(now * 9) * 8, -78], h2: [4 - Math.sin(now * 9) * 10, -70] }); }); dim(0.12);
  };
  /** 巴户琳那户人家的院子 */
  const yard = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [66, 40, 11], hills: ['#28305a', '#20274b'], y: 170 });
    lens(v, 1, () => {
      box(-1600, 168, 3600, 60, '#6a5a62'); box(-1600, 164, 3600, 6, '#85727a'); for (let n = 0; n < 40; n++) box(-500 + n * 34 + RN[n] * 8, 176 + (n % 3) * 15, 24, 9, '#5d4e58', 2); box(-1600, 226, 3600, 900, '#5a4a54'); dusty(248, '#6d5b62'); house(58, 230, 2.1, 0.9, '#8f7a78', '#76626a'); box(388, 128, 60, 100, '#3a3248', 2); box(382, 122, 72, 9, '#85727a', 2);
      const mx = p.men, dn = p.down; for (const [w, dx, d] of [['jonathanb', -11, 0.35], ['ahimaaz', 11, 0]]) { const q = cl((dn - d * 0.9) / 0.65); if (q > 0.01) { if (q < 0.99) { g.save(); g.beginPath(); g.rect(190, -200, 92, 411); g.clip(); person(w, 236 + dx, 230 + q * 112, { face: dx > 0 ? -1 : 1, h1: [2, -108], h2: [4, -96] }); g.restore(); } } else mover('m' + w, w, mx + dx * 2.4, dx > 0 ? 254 : 238, { face: dx > 0 ? -1 : 1, run: 1, nod: 0.25 }); }
      well(236, 246, 1.35); for (const x of [204, 268]) limb([[x, 214], [x, 140]], '#5a4030', 5); limb([[198, 140], [274, 140]], '#5a4030', 6); if (dn > 0.01 && dn < 0.99 || p.lid < 0.05) limb([[236, 140], [236, 216]], '#c9b48a', 2);
      if (p.lid > 0.01) { const y = lerp(180, 211, p.lid); fade(cl(p.lid * 3), () => { poly([[190, y + 7], [204, y - 5], [270, y - 5], [284, y + 7]], '#a8845a'); for (let n = 0; n < 7; n++) limb([[196 + n * 12.4, y + 5], [206 + n * 10, y - 4]], '#8a6842', 1.6); }); }
      for (let n = 0; n < 130 * p.seed; n++) { const on = n % 3, x = on ? 196 + RN[n] * 82 : 176 + RN[n] * 124, y = on ? 206 + RN[n + 150] * 11 : 250 + RN[n + 150] * 16; oval(x, y, 1.8, 1.3, n % 2 ? '#f0d08a' : '#d9b060'); }
      const sow = p.wx > 160 && p.seed > 0.03 && p.seed < 0.97; mover('wf', 'woman2', p.wx, 256, { face: 1, lean: p.wx > 180 ? 0.3 : 0, h1: p.wx > 180 ? [34, -58 + Math.sin(now * 5) * 7] : p.fire > 0.5 ? [30, -70] : [14, -50], h2: [14, -46], nod: p.wx > 180 ? 0.15 : 0 }); if (sow) for (let n = 0; n < 12; n++) { const u = un(now * 1.4 + n / 12); oval(p.wx + 32 + n * 4 + u * 8, 196 + u * 14, 1.7, 1.3, '#f0d08a'); }
      dim(0.34 - 0.24 * p.fire); if (p.fire < 0.9) glow(64, 190, 90, 0.35, '255,196,110');
      if (p.srv < 630) [['foe', 0, 246], ['soldier', 46, 240], ['foe', 88, 250]].forEach(([w, dx, y], n) => { const x = p.srv + dx - (n ? 0 : 4 * p.foot), left = p.srv > 400 && p.fire < 0.9; person(w, x, y + (n ? 0 : 6 * p.foot), { face: left ? 1 : -1, step: Math.abs(p.srv - 312) > 1 ? p.srv * 0.12 : null, h1: [22, -72], h2: [8, -44], nod: n ? 0 : 0.25 }); torch(x + (left ? 23 : -23), y - 64, now + n); }); if (p.fire > 0.02 && p.srv < 500) glow(300, 200, 260, 0.35 * p.fire, '255,170,90');
    });
  };
  /** 井底下 */
  const shaft = ({ now, p }) => {
    const v = cam(p, now); box(-1600, -900, 3600, 2200, '#120f1c'); lens(v, 1, () => { box(116, -400, 168, 900, '#2f2a3c'); for (let r = 0; r < 24; r++) for (let n = 0; n < 5; n++) box(118 + n * 36 - (r % 2) * 16, -120 + r * 17, 32, 14, r % 2 ? '#3a3448' : '#352f44', 3); 
      glow(200, 10, 170, 0.4 + 0.1 * Math.sin(now * 6), '255,170,90'); box(110, -6, 180, 14, '#4a3626', 2); for (const [x, w] of [[146, 20], [196, 12], [238, 26]]) { box(x, -6, w, 13, '#ffbf70'); poly([[x, 6], [x + w, 6], [x + w * 2 + (x - 200) * 0.4, 230], [x - w + (x - 200) * 0.4, 230]], `rgba(255,190,110,${0.1 + 0.03 * Math.sin(now * 7 + x)})`); }
      box(-1600, -900, 1716, 2200, '#120f1c'); box(284, -900, 1716, 2200, '#120f1c'); person('jonathanb', 164, 268, { face: 1, nod: -0.55, h1: [-2, -84], h2: [10, -60], breath: Math.sin(now * 2.6) }); person('ahimaaz', 236, 268, { face: -1, nod: -0.55, h1: [18, -98], h2: [-8, -70], breath: Math.sin(now * 2.6 + 1) }); limb([[200, 6], [200, 230]], '#c9b48a', 2.6);
      box(116, 222, 168, 300, 'rgba(38,66,96,.93)'); limb([[118, 222], [282, 222]], '#6f9ab0', 2.4); for (let n = 0; n < 4; n++) { const u = un(now * 0.34 + n / 4), x = 178 + n * 15; if (u < 0.75) oval(x, 10 + (u / 0.75) ** 2 * 210, 2.2, 1.7, '#f0d08a'); else { const q = (u - 0.75) * 4; g.beginPath(); g.ellipse(x, 223, 2 + q * 16, 0.6 + q * 3, 0, 0, 6.28); g.strokeStyle = `rgba(220,236,244,${0.9 * (1 - q)})`; g.lineWidth = 1.4; g.stroke(); } } });
  };
  /** 旷野里睡着的人 */
  const camp = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [330, 46, 12], hills: ['#28305a', '#20274b'], y: 180 }); lens(v, 1, () => { flat(208, '#4a4560'); dusty(230, '#5a5570', 34); for (const x of [-140, 420, 540]) bush(x, 222, 1, '#3f4a50');
      const up = p.wake; [['woman', 30], ['elder', 88], ['child', 118], ['man2', 306], ['woman2', 344], ['child', 372], ['man', 410], ['elder', -40], ['man', -80]].forEach(([w, x], n) => { const s = cl(up * 2 - (n % 5) * 0.2); person(w, x, 226 + (n % 3) * 5, { k: w === 'child' ? 0.6 : 0.92, face: n % 2 ? -1 : 1, sit: 1 - s, seat: 14, legs: 'cross', nod: lerp(0.7, 0.05, s), lean: lerp(0.3, 0, s) }); });
      [[-10, 262, '#6a5a72'], [66, 272, '#7a5a52'], [330, 268, '#5a6a7a'], [402, 262, '#6f6048']].forEach(([x, y, c], n) => { const s = cl(up * 2 - n * 0.2); if (s < 0.5) sleeper(x, y, 1 - s * 0.3, c, n % 2 ? -1 : 1); else person(['guard', 'man2', 'servant', 'woman'][n], x, y, { face: n % 2 ? -1 : 1, sit: 2 - s * 2, seat: 14, legs: 'cross' }); });
      blaze(204, 262, 15, 14 * (1 - up), now); for (const e of [-1, 1]) limb([[204 - e * 13, 264], [204 + e * 13, 259]], '#4a342c', 4);
      const m = p.men; if (m > -110) { mover('ca', 'ahimaaz', m, 254, { run: 1, face: 1, lean: 0.25, h1: [30, -72 + Math.sin(now * 4) * 5] }); mover('cj', 'jonathanb', m - 42, 250, { run: 1, face: 1, lean: 0.35, nod: 0.3 }); }
      person('dad', 252, 254, { face: -1, sit: 1 - p.stand, seat: 20, legs: 'front', nod: lerp(0.18, -0.02, p.stand), h1: p.stand > 0.5 ? [28, -76] : undefined, breath: Math.sin(now * 1.4) * 0.6 }); if (p.stand < 0.6) rock(256, 256, 0.75, '#5f5a78', '#4d4866'); dim(0.24); glow(204, 246, 130, 0.3 * (1 - up), '255,170,90'); });
  };
  /** 夜里过约旦河 */
  const river = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [300, 44, 13], hills: ['#28305a', '#20274b'], y: 172 }); lens(v, 1, () => { box(-1600, 190, 3600, 900, '#23365c'); for (let n = -8; n < 26; n++) { const x = n * 44; limb([[x, 192], [x + 4, 170 - RN[n + 10] * 16]], '#33465a', 3); oval(x + 4, 168 - RN[n + 10] * 16, 3, 8, '#46586a'); }
      const wave = (y, a) => { box(-1600, y, 3600, 26, `rgba(32,50,92,${a})`); for (let n = -10; n < 30; n++) { const x = n * 46 + ((now * 14 + y * 3) % 46); limb([[x, y + 3 + Math.sin(now + n) * 1.4], [x + 17, y + 3 + Math.sin(now + n + 1) * 1.4]], 'rgba(190,212,238,.4)', 1.6); } };
      const row = (y, list, sp, o) => list.forEach((w, n) => { const L0 = list.length * 68, x = un((n * 68 + now * sp + o) / L0) * L0 - 210, child = w === 'child'; person(child ? 'woman' : w, x, y, { step: now * 2.2 + n * 2, lean: 0.1, nod: 0.12, ...(child ? { h1: [12, -92], h2: [6, -86] } : w === 'elder' ? { h1: [24, -64] } : {}) }); if (child) person('child', x + 12, y - 78, { k: 0.5, sit: 1, seat: 10, nod: 0.3 }); });
      row(238, ['man', 'elder', 'child', 'guard', 'woman2', 'man2', 'elder', 'servant', 'child'], 9, 0); wave(204, 0.82); wave(226, 1); row(276, ['woman', 'man2', 'elder', 'man', 'child', 'guard', 'woman2'], 11, 30 + 200); wave(236, 0.86); wave(258, 1); wave(280, 1); person('dad', 128, 284, { face: 1, nod: 0.05, h1: [32, -72 + Math.sin(now * 1.2) * 4], h2: [8, -46] }); wave(262, 0.9); wave(284, 1); box(-1600, 300, 3600, 600, '#20325c'); dim(0.2); lens({ cx: 200, cy: 138, z: 1 }, 1, () => { for (let n = 0; n < 8; n++) limb([[286 + Math.sin(now + n) * 6, 200 + n * 9], [312 + Math.sin(now * 1.2 + n) * 6, 200 + n * 9]], 'rgba(240,236,210,.35)', 2); }); });
  };
  const bank = ({ now, p }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: [310, 120, 18], hills: ['#a8909a', '#8c7f7c'], y: 168 }); lens(v, 1, () => { flat(176, '#b08a70'); host(-300, 194, 4, 56, 0.95, '#6f7a8a', '#a8654a', { gap: 15 }); const L = ['woman', 'child', 'man', 'elder', 'woman2', 'guard', 'man2', 'child', 'woman', 'servant']; L.forEach((w, n) => { if (n !== 5) person(w, -30 + n * 48, 234 + (n % 2) * 5, { k: w === 'child' ? 0.6 : 0.92, face: n < 5 ? 1 : -1, nod: 0.05, h1: n === 2 || n === 8 ? [22, -98] : undefined, breath: Math.sin(now * 2 + n) * 0.7 }); }); person('dad', 210, 242, { face: -1, nod: 0.05 });
      box(-1600, 250, 3600, 900, '#7f9fb0'); poly([[-1600, 246], [1900, 246], [1900, 254], [-1600, 254]], '#8f6c58'); for (let n = 0; n < 40; n++) { const x = -400 + n * 31 + ((now * 10) % 31); limb([[x, 262 + (n % 4) * 9], [x + 18, 262 + (n % 4) * 9]], 'rgba(255,236,206,.55)', 1.8); } glow(300, 268, 90, 0.35, '255,226,170'); });
  };
  const watch = ({ now, p }) => { const v = cam(p, now); D.roof(v, now, { time: 'dawn', lit: 0 }); lens(v, 1, () => { person('hushai', 186, 246, { face: 1, nod: -0.05, h1: [30, -48], h2: [26, -46], lean: 0.1, breath: Math.sin(now * 1.2) * 0.8 }); }); };
  const leave = ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { person('guard', 372, 244, { face: -1, sit: 1, seat: 22 });  const go = p.ax < 231 && p.ax > 70.5; donkey(p.ax + 86, 250, 1.15, now, { face: -1, load: 1, go }); mover('al', 'ahithophel', p.ax, 254, { face: -1, nod: 0.32, h1: [-16, -48], keep: 1 }); limb([[p.ax + 8, 208], [p.ax + 24, 214], [p.ax + 40, 200]], '#8a6a44', 2); }); };
  /** 亚希多弗的家里：把东西一样一样交给家里的人 */
  const home = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'dusk', bed: 0 }); lens(v, 1, () => { D.table(186, 242, 70, { cloth: 0, food: 0 }); box(196, 192, 22, 12, '#8a5a3a', 2); box(194, 189, 26, 5, '#c9a04a', 2); jar(242, 205, 0.6); person('ahithophel', 160, 246, { face: 1, nod: 0.2, lean: 0.12, h1: [32, -54], h2: [18, -48] }); person('man', 292, 246, { face: -1, nod: 0.3, h1: [30, -52], h2: [26, -50] }); person('woman', 332, 244, { face: -1, nod: 0.35 }); poly([[218 + p.give * 32, 188], [226 + p.give * 32, 180], [236 + p.give * 32, 184], [234 + p.give * 32, 194], [222 + p.give * 32, 196]], '#d9a24a'); limb([[222 + p.give * 32, 186], [234 + p.give * 32, 189]], '#8a5a3a', 1.6); }); };
  /** 从外面看那间屋：灯灭了 */
  const dark = ({ now, p }) => {
    const v = cam(p, now), l = p.lamp; sky('night', v, now, { sun: [320, 50, 12], hills: ['#28305a', '#20274b'], y: 184 }); lens(v, 1, () => { for (const [x, k] of [[-90, 1.4], [20, 1.2], [380, 1.3], [480, 1.5]]) house(x, 226, k, 0, '#4a4866', '#3c3a58'); flat(224, '#34355a'); house(196, 236, 2.7, 0, '#5d5876', '#4a4664'); for (const [x, y, w, h] of [[169, 155, 48.6, 81], [120.4, 122.6, 27, 29.7]]) box(x, y, w, h, `rgb(${Math.round(lerp(38, 255, l))},${Math.round(lerp(34, 207, l))},${Math.round(lerp(58, 130, l))})`, 3); if (l > 0.02) { glow(182, 200, 110, 0.5 * l); glow(134, 138, 60, 0.4 * l); } donkey(320, 252, 1.05, now, { face: -1 }); limb([[290, 232], [292, 250], [288, 262]], '#6a5a58', 2); box(284, 226, 6, 32, '#4a4050', 1); dusty(256, '#42436a'); dim(0.18); });
  };
  const tomb = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { hills: ['#a8909a', '#8c7f7c'], y: 180 }); lens(v, 1, () => { flat(222, '#b0917a'); poly([[60, 240], [92, 120], [170, 78], [280, 84], [350, 140], [380, 240]], '#a08a7c'); poly([[250, 240], [280, 84], [350, 140], [380, 240]], '#87726a'); box(168, 160, 70, 80, '#3a2f36', 6); oval(214, 202, 39, 39, '#c2ab96'); oval(210, 202, 34, 36, '#cfb9a2'); poly([[120, 244], [290, 240], [300, 250], [110, 252]], '#8f7864'); bush(94, 244, 1, '#7f8a62'); bush(338, 246, 1.2, '#7f8a62'); S.tree(410, 240, 1.4, '#7f8a62', '#68734e'); dusty(258, '#97795f'); person('man', 288, 256, { face: -1, nod: 0.5 }); person('woman', 322, 254, { face: -1, nod: 0.55 }); }); };
  const maha = ({ now, p }) => {
    const v = cam(p, now); D.gate(v, now, { time: 'day', ...MAHA }); lens(v, 1, () => {
      [['elder', 40], ['woman', 74], ['man2', -70], ['woman2', 6], ['guard', -34]].forEach(([w, x], n) => person(w, x, 250, { sit: 1, seat: 12, legs: 'cross', nod: lerp(0.55, 0.05, p.open), face: x > 200 ? -1 : 1, ...(p.open > 0.6 && n < 3 ? { h1: [18, -44], h2: [16, -40] } : {}) })); person('dad', 196, 254, { face: p.open > 0.4 ? -1 : 1, nod: 0.12 }); person('joab', 236, 248, { face: 1 });
      const sip = 0.5 + 0.5 * Math.sin(now * 1.1); person('child', 146, 262, { k: 0.66, face: 1, nod: p.open > 0.5 ? -0.1 - sip * 0.12 : 0.4, h1: p.open > 0.5 ? [17, -78] : undefined, h2: p.open > 0.5 ? [15, -76] : undefined, sit: 1, seat: 14, legs: 'cross' }); if (p.open > 0.5) put(158, 211, 1, () => { poly([[-8, -5], [8, -5], [5, 3], [-5, 3]], '#c2713f'); limb([[-8, -5], [8, -5]], '#f7ecd0', 2); }, -0.35 - sip * 0.2);
      const d = p.don, go = d > 331; if (d < 630) { donkey(d + 62, 246, 1.1, now, { face: -1, load: p.open < 0.5, go }); donkey(d + 150, 250, 1.1, now + 1, { face: -1, load: 1, go }); mover('s1', 'shobi', d, 254, { face: -1, h1: p.open > 0.5 ? [28, -58] : undefined }); mover('s2', 'machir', d + 112, 256, { face: -1 }); mover('s3', 'barzillai', d - 40, 256, { face: -1, nod: 0.15, h1: p.open > 0.5 ? [30, -56] : undefined, h2: p.open > 0.5 ? [28, -54] : undefined }); for (let n = 0; n < 3; n++) S.sheep(d + 190 + n * 24, 262, 0.9, now + n, '#f2ead9', -1); }
      if (p.open > 0.02) fade(p.open * 2, () => { for (const [x, k, c] of [[266, 0.8, '#c2713f'], [286, 0.62, '#a85a34']]) jar(x, 268, k, c); poly([[300, 268], [304, 250], [330, 250], [334, 268]], '#e6d3a4'); oval(317, 250, 13, 4, '#d8a83e'); poly([[344, 268], [348, 254], [372, 254], [376, 268]], '#d8c59a'); oval(360, 254, 12, 4, '#8f4a2c'); box(384, 258, 40, 10, '#8f4a5a', 4); box(386, 250, 36, 9, '#4f7f8a', 4); }); });
  };
  /** 押沙龙的大营 */
  const tents = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { hills: ['#a9b596', '#8c9f78'], y: 170 }); lens(v, 0.7, () => { flat(178, '#b3a272'); for (let r = 0; r < 3; r++) for (let n = -3; n < 9; n++) tent(n * 76 + r * 30 - 40, 188 + r * 15, 0.32 + r * 0.05, 0, n % 2 ? '#7a5a4a' : '#5f4a4a', '#46383c'); }); lens(v, 1, () => { flat(226, '#c2a878'); dusty(250, '#a58a5e'); tent(86, 240, 1.2, 0, '#8c3f3a', '#6b2f30'); tent(410, 238, 1.1, 0, '#7a5a4a', '#5d463e'); host(-300, 236, 2, 60, 1.3, '#b07a3c', '#8c3a34', { gap: 9 }); S.banner(150, 244, 120, '#e0a040', now); person('amasa', 206, 250, { face: 1, h1: [16, -56] }); spear(222, 250, 122); person('absalom', 262, 250, { face: -1, h1: [26, -68] }); }); };
  /** 夜里，城墙上看对面的营火 */
  const night = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { sun: [96, 40, 11], hills: null }); lens(v, 0.4, () => { ridge(176, 30, '#28305a', 0.011, 1); for (let n = 0; n < 34; n++) { const x = -260 + n * 28, y = 168 - RN[n] * 24 + (n % 3) * 9; if (n % 2) glow(x, y, 13, 0.7, '255,170,90'); oval(x, y, 1.9 + 0.3 * Math.sin(now * 6 + n), 2.4, '#ffd28a'); } }); lens(v, 1, () => { box(-1600, 206, 3600, 40, '#5a5068'); D.merlons(-1600, 1900, 207, 1.4, '#5a5068'); box(-1600, 238, 3600, 900, '#463e58'); limb([[-1600, 239], [1900, 239]], '#6f6480', 2); person('dad', 176, 252, { face: 1, h1: [30, -52], h2: [26, -50], lean: 0.1, nod: 0.05, breath: Math.sin(now * 1.1) * 0.8 }); dim(0.16); }); };
  return { hall, hush: hall, sand: hall, grasp: hall, sand2: hall, flee, vow, bear, pit, vast, rope, light, front, room, spring, tell: spring, gate, road, yard, out: yard, search: yard, shaft, camp, river, bank, watch, leave, home, dark, tomb, maha, tents, night };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
