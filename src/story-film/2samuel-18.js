// 《撒母耳记下》第 18 章，「讲成故事」的写法：大卫只求一件事，要人对押沙龙手下留情；树林、橡树、石头堆；两个人跑来报信，他两次都只问那一句。
// 押沙龙的死只用树冠、落叶、围上来的背影交代，不画伤口。玛哈念的城门用 david-stage.js 的 gate，换了墙色。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, davidStage } from './david-stage.js';

const MU = { cx: 200, cy: 140, z: 0.85, spear: 1, out: 0, cm: 300, say: 0, face: 1 };
const PA = { cx: 200, cy: 140, z: 0.85, up: 0, az: -150, bow: 0, cu: -190, wall: 0, hush: 0, nod: 0 };
const START = {
  muster: MU, recall: { ...MU, spear: 0, say: 1 }, memory: { cx: 200, cy: 150, z: 1.3 }, meet: { cx: 200, cy: 140, z: 0.75 },
  wood: { cx: 200, cy: 150, z: 0.95 }, spent: { cx: 200, cy: 150, z: 1.3 }, wait: { cx: 200, cy: 140, z: 0.9, birds: 0 }, wait2: { cx: 160, cy: 150, z: 1.2, birds: 1 },
  ride: { cx: 200, cy: 150, z: 1.1, foes: 1, run: 0 }, oak: { cx: 200, cy: 150, z: 0.8, mx: -90, wa: -90, far: 0 }, after: { cx: 200, cy: 150, z: 0.9, mx: 640, wa: -160, jo: -40, ring: 0, dusk: 0 },
  talk: { cx: 200, cy: 150, z: 1.2, back: 0 }, horn: { cx: 200, cy: 150, z: 1.5 }, heap: { cx: 200, cy: 150, z: 1.2, h: 0 }, flee: { cx: 200, cy: 150, z: 1.1 }, pillar: { cx: 200, cy: 140, z: 0.9 },
  send: { cx: 200, cy: 150, z: 1, cu: 292, az: 128, bow: 0 }, run: { cx: 200, cy: 150, z: 0.9, pass: 0 }, runner: { cx: 230, cy: 150, z: 1.4, pass: 1 },
  roof: { cx: 230, cy: 70, z: 1, shade: 0 }, look: { cx: 200, cy: 140, z: 0.95, r1: 0, r2: 0 }, pass: PA, stand: { ...PA, up: 0 }, hear: { ...PA, up: 1 },
};
export const BEATS = chain(START, [
  ['天刚亮', 'muster', 7, { cx: 214, cy: 146, z: 1 }],
  ['一队交给约押', 'muster', 8, { cx: 318, cy: 164, z: 1.8 }],
  ['大卫手里已经拿好了矛', 'muster', 6, { cx: 214, cy: 156, z: 2 }],
  ['大卫把矛交给了旁边的人', 'muster', 6, { cx: 196, cy: 160, z: 1.7, spear: 0 }],
  ['一百人一队', 'muster', 8, { cx: 190, cy: 150, z: 1.1, out: 1 }],
  ['三个将领要走了', 'muster', 8, { cx: 254, cy: 160, z: 1.6, say: 1 }],
  ['王没有用别的叫法', 'memory', 7, { cx: 200, cy: 170, z: 1.7 }],
  ['约押也听见了', 'muster', 7, { cx: 298, cy: 152, z: 2.5, spear: 0, out: 1, say: 1 }],
  ['两军在以法莲的树林里碰上了', 'meet', 7, { cx: 214, cy: 150, z: 1 }],
  ['谁也找不着谁', 'wood', 7, { cx: 206, cy: 156, z: 1.3 }],
  ['绊脚的树根', 'wood', 8, { cx: 236, cy: 206, z: 2.3 }],
  ['那一天死了二万人', 'spent', 7, { cx: 214, cy: 206, z: 1.7 }],
  ['飞起了一群鸟', 'wait', 8, { cx: 214, cy: 142, z: 1.15, birds: 1 }],
  ['迎面碰上了大卫的人', 'ride', 6, { cx: 216, cy: 158, z: 1.35 }],
  ['骡子跑了起来', 'ride', 6, { cx: 210, cy: 166, z: 1.8, foes: 0, run: 1 }],
  ['前面是一棵大橡树', 'oak', 7, { cx: 190, cy: 150, z: 1, mx: 60 }],
  ['他的头卡在了树上', 'oak', 8, { cx: 214, cy: 160, z: 1.2, mx: 320 }],
  ['在以色列是出了名的', 'oak', 6, { cx: 196, cy: 142, z: 2.2, mx: 640 }],
  ['现在树底下一个人也没有', 'oak', 7, { cx: 250, cy: 150, z: 0.85, far: 1 }],
  ['他没有走近', 'oak', 7, { cx: 60, cy: 172, z: 1.8, wa: 44 }],
  ['那样他就该得十块银子', 'talk', 7, { cx: 196, cy: 156, z: 1.5 }],
  ['往后退了一步', 'talk', 7, { cx: 232, cy: 156, z: 1.9, back: 1 }],
  ['他记得清清楚楚', 'recall', 8, { cx: 252, cy: 156, z: 1.5 }],
  ['他拿了三根杆子', 'after', 8, { cx: 80, cy: 166, z: 1.5, jo: 96 }],
  ['押沙龙还活着', 'after', 7, { cx: 214, cy: 30, z: 1.6, jo: 136, dusk: 0.6 }],
  ['十个年轻人围上来', 'after', 7, { cx: 206, cy: 150, z: 0.95, ring: 1, dusk: 1 }],
  ['约押吹响了角号', 'horn', 7, { cx: 206, cy: 160, z: 1.15 }],
  ['一块，又一块', 'heap', 8, { cx: 200, cy: 170, z: 1.5, h: 1 }],
  ['都逃回自己的帐篷去了', 'flee', 6, { cx: 200, cy: 150, z: 0.9 }],
  ['替自己立过一根石柱', 'pillar', 8, { cx: 206, cy: 146, z: 1.25 }],
  ['还什么都不知道', 'wait2', 7, { cx: 130, cy: 168, z: 2.1 }],
  ['说话的是亚希玛斯', 'send', 7, { cx: 180, cy: 156, z: 1.4 }],
  ['约押摇了摇头', 'send', 7, { cx: 186, cy: 154, z: 2.2 }],
  ['他叫来一个古示人', 'send', 8, { cx: 262, cy: 156, z: 1.25, cu: 640 }],
  ['亚希玛斯还是不肯走开', 'send', 6, { cx: 134, cy: 158, z: 2.3 }],
  ['得不到什么赏', 'send', 6, { cx: 176, cy: 158, z: 1.7 }],
  ['约押拦不住他', 'send', 7, { cx: 250, cy: 156, z: 1.15, az: 520 }],
  ['走平原那条路', 'run', 8, { cx: 200, cy: 156, z: 1.15, pass: 1 }],
  ['他跑得那么快', 'runner', 7, { cx: 268, cy: 160, z: 2.2 }],
  ['大卫坐在两道城门中间', 'pass', 8, { cx: 196, cy: 150, z: 1.05 }],
  ['抬眼一看', 'roof', 7, { cx: 230, cy: 30, z: 1.6 }],
  ['跑回来的会是一大群人', 'look', 7, { cx: 206, cy: 140, z: 1.15, r1: 0.5 }],
  ['又有一个人独自在跑', 'look', 7, { cx: 226, cy: 146, z: 1.5, r1: 0.75, r2: 0.45 }],
  ['把手搭在额头上', 'roof', 7, { cx: 232, cy: -4, z: 2.4, shade: 1 }],
  ['大卫站起来了', 'stand', 7, { cx: 196, cy: 154, z: 1.7, up: 1 }],
  ['远远就喊了出来', 'hear', 6, { cx: 130, cy: 154, z: 1.3, az: 40 }],
  ['他扑倒在王面前', 'hear', 7, { cx: 160, cy: 170, z: 1.6, az: 118, bow: 1 }],
  ['王却只问了一句', 'hear', 7, { cx: 204, cy: 150, z: 2.4 }],
  ['的脸没有抬起来', 'hear', 6, { cx: 134, cy: 206, z: 2.7 }],
  ['我看见一大群人乱哄哄的', 'hear', 6, { cx: 170, cy: 166, z: 1.5 }],
  ['约押明明告诉过他', 'hear', 6, { cx: 142, cy: 192, z: 2.2 }],
  ['退到墙边，低着头', 'hear', 7, { cx: 150, cy: 154, z: 1.25, az: 78, bow: 0 }],
  ['古示人也到了', 'hear', 7, { cx: 156, cy: 156, z: 1.45, cu: 142 }],
  ['一个字也没有变', 'hear', 7, { cx: 206, cy: 142, z: 2.8 }],
  ['都像那年轻人一样', 'hear', 7, { cx: 150, cy: 152, z: 2 }],
  ['守望的人在上面，也不喊了', 'hear', 6, { cx: 200, cy: 140, z: 0.85, hush: 0.5 }],
  ['大卫听懂了', 'hear', 6, { cx: 214, cy: 146, z: 2.6, nod: 0.45, hush: 0.6 }],
  ['扶住了墙', 'hear', 7, { cx: 246, cy: 156, z: 2, wall: 1, nod: 0.6, hush: 0.7 }],
  ['已经到了嘴边', 'hear', 10, { cx: 262, cy: 132, z: 1.15, nod: 0.35, hush: 0.9 }],
]);

/** 这两章的配角（主角和常见配角在 bible-stage.js 与 david-stage.js）。耶路撒冷以外的那座城玛哈念用 MAHA 的墙色 */
const Q = (base, more) => ({ ...FOLK[base], ...more });
const Q0 = (base, more) => ({ ...DAVID_FOLK[base], ...more });
const CREW = {
  ...DAVID_FOLK, absalom: { ...FOLK.absalom, crown: 0 }, hushai: Q0('hushai', { wrap: undefined }), // 押沙龙不戴王冠；户筛从橄榄山回来就是撕了衣、不包头巾的样子
  ahimaaz: Q('david', { hair: '#2a1c1a', beard: 0, cloth: '#e6d9b8', top: '#e6d9b8', shade: '#c0b28c', sash: '#3f6f9f', gown: 0 }),
  jonathanb: Q('david', { hair: '#4a3024', beard: 0, cloth: '#b9c79a', top: '#b9c79a', shade: '#93a174', sash: '#7a5a3a', gown: 0 }),
  abiathar: Q('eli', { hair: '#8a8078', beard: '#8a8078', wrap: '#f1ead8', band: '#a8543a', sash: '#a8543a' }),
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

/** 押沙龙的长发（和 14 章同一个画法，不戴王冠）：包一层 person */
const dressed = (S) => {
  const { poly, limb, put } = S, plain = S.person;
  const person = (who, x, y, o = {}) => {
    plain(who, x, y, o); if (who !== 'absalom') return;
    const { sit = 0, seat = 14, lean = 0, nod = 0, step = null } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod, a = sh[0] + Math.sin(n) * 15, b = sh[1] - Math.cos(n) * 15;
    put(x, y, o.k ?? 1, () => {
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
  const { S, D, mover, runner, spear, dim, host, trunk, crown, mule } = kitOf(K);
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, ridge, flat, tent, bush, rock, blaze } = S;
  const dusty = (y, c, n = 26, o = 0) => { for (let q = 0; q < n; q++) box(-420 + RN[q + o] * 1260, y + RN[q + o + 40] * 60, 12, 2, c, 1); };
  /** 出征的早晨，城门口。sp 矛还在不在大卫手里 */
  const muster = ({ now, p }) => {
    const v = cam(p, now); D.gate(v, now, { time: 'dawn', ...MAHA }); lens(v, 1, () => {
      if (p.out > 0.01) for (let n = 0; n < 12; n++) { const u = un(n / 12 + now * 0.035), x = 232 - u * 620; if (u < p.out * 1.5) { person(n % 3 === 1 ? 'servant' : 'guard', x, lerp(238, 252, cl(u * 6)), { k: lerp(0.78, 0.9, cl(u * 6)), face: -1, step: now * 3 + n }); spear(x - 12, 250, 104); } }
      person('guard', 158, 246, { face: 1 }); if (p.spear < 0.5) spear(173, 246);
      const hold = p.spear; person('davidking', 206, 250, { face: 1, h1: p.say > 0.4 ? [32, -78 + Math.sin(now * 1.6) * 3] : hold > 0.5 ? [20, -58] : [-14, -58], h2: p.say > 0.4 ? [20, -58] : undefined, lean: 0.1 * p.say, nod: 0.04 }); if (hold >= 0.5) spear(227, 252);
      person('joab', p.cm, 252, { face: -1, nod: 0.12 }); person('abishai', p.cm + 40, 248, { face: -1, nod: 0.12 }); person('ittai', p.cm + 78, 253, { face: -1, nod: 0.12 }); for (const u of [54, 92]) spear(p.cm + u - 28 + 0.5, 250, 116); });
  };
  /** 他记得的那个孩子 */
  const memory = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 110, 18], hills: ['#e0ab90', '#cf9a80'], y: 196 }); lens(v, 1, () => { flat(228, '#d9b07c'); dusty(250, '#c39a68'); S.tree(84, 242, 1.5, '#b0a868', '#968f54'); for (let n = 0; n < 18; n++) limb([[-40 + n * 27, 262], [-37 + n * 27, 254]], '#a8a05a', 2); person('davidking', 178, 246, { face: 1, nod: 0.3, lean: 0.16, h1: [32, -46], h2: [16, -48] }); person('absy', 228, 247 - Math.abs(Math.sin(now * 2.4)) * 4, { k: 0.62, face: -1, nod: -0.25, h1: [26, -72], h2: [12, -92 + Math.sin(now * 2.4) * 8] }); }); dim(0.1, '255,226,170'); };
  /** 树林：一层一层的树干 */
  const FAR = '#4a5f56', MIDT = ['#4f3f38', '#3f322e'], NEAR = ['#3a2c2a', '#2c2122'];
  const forest = (v, now, shift = 0, { leaf = 1, ground = '#4a4a38' } = {}) => {
    g.save(); const q = g.createLinearGradient(0, -100, 0, 240); for (const [u, c] of [[0, '#2c4a44'], [0.6, '#6f8a68'], [1, '#a9b07c']]) q.addColorStop(u, c); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); g.restore();
    const wrap = (x, w) => un((x + w / 2) / w) * w - w / 2;
    lens(v, 0.4, () => { for (let n = 0; n < 30; n++) trunk(200 + wrap(n * 46 + RN[n] * 20 - shift * 0.4, 1380), 226, 9 + RN[n + 9] * 7, FAR, '#3f524b'); }); lens(v, 0.4, () => { for (let n = 0; n < 12; n++) { const x = -260 + n * 90; poly([[x, -200], [x + 26, -200], [x - 60, 230], [x - 110, 230]], 'rgba(255,244,190,.05)'); } });
    lens(v, 0.7, () => { flat(222, '#56583f'); for (let n = 0; n < 16; n++) trunk(200 + wrap(n * 88 + RN[n + 30] * 40 - shift * 0.7, 1408), 232, 20 + RN[n + 40] * 10, ...MIDT); });
    lens(v, 1, () => { flat(238, ground); for (let n = 0; n < 44; n++) box(200 + wrap(n * 31 - shift, 1364), 246 + RN[n + 70] * 46, 9, 2.4, n % 2 ? '#6b6844' : '#38382c', 1); });
    if (leaf) lens(v, 0.7, () => { for (let n = 0; n < 16; n++) oval(200 + wrap(n * 84 - shift * 0.7, 1344), 2 + (n % 3) * 12 + Math.sin(now * 0.7 + n) * 1.5, 70, 34, n % 2 ? '#35564a' : '#2d4a41'); });
  };
  const root = (x, y, k) => put(x, y, k, () => { g.beginPath(); g.moveTo(-34, 4); g.quadraticCurveTo(-16, -20, 2, -9); g.quadraticCurveTo(18, 0, 38, 3); g.strokeStyle = '#3a2c2a'; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); });
  const hole = (x, y, w, h) => { oval(x, y, w, h, '#241f22'); oval(x, y + h * 0.3, w * 0.86, h * 0.64, '#17141a'); };
  const fallen = (x, y, a) => put(x, y, 1, () => { limb([[-42, 0], [38, 0]], '#8a6a48', 2.8); poly([[38, -4], [54, 0], [38, 4]], '#cfd4da'); }, a);
  const shield = (x, y, k = 1, c = '#8c5a34') => { oval(x, y, 21 * k, 9 * k, c); oval(x, y - 1.5, 15 * k, 6 * k, '#a8743f'); oval(x, y - 3, 5 * k, 2.4 * k, '#e0b060'); };
  const meet = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 160 }); lens(v, 0.85, () => { for (let r = 0; r < 3; r++) for (let n = -10; n < 32; n++) crown(n * 44 + r * 18, 150 + r * 14, 0.8, ['#3f6552', '#355747', '#2d4a3e'][r]); flat(188, '#8a9a5e'); }); lens(v, 1, () => { flat(204, '#a5a868'); const e = 6 * Math.sin(now * 0.8); host(-420 + e, 214, 5, 40, 1.15, '#4f6a86', '#5d6a72', { now, go: 1, gap: 12.5, dy: 9 }); host(236 - e, 214, 5, 46, 1.15, '#b07a3c', '#8c3a34', { now, go: 1, gap: 12.5, dy: 9 }); for (const [x, c] of [[40, '#5f8fc0'], [130, '#5f8fc0'], [270, '#e0a040'], [360, '#c2413c'], [440, '#e0a040']]) S.banner(x, 236, 80, c, now); S.dust(262, now, 0.2); }); };
  const wood = ({ now, p }) => {
    const v = cam(p, now); forest(v, now); lens(v, 1, () => {
      for (let n = 0; n < 9; n++) { const d = n % 2 ? 1 : -1, x = 200 + (un(n * 0.137 + now * 0.05) - 0.5) * 620 * d; person(n % 3 === 0 ? 'guard' : n % 3 === 1 ? 'foe' : 'soldier', x, 228 + (n % 3) * 5, { k: 0.74, face: d, step: now * 6 + n, lean: 0.22, h1: [24, -60] }); limb([[x + d * 16, 236], [x + d * 26, 146]], '#8a6a48', 2); }
      for (const [x, w] of [[52, 34], [366, 40], [-120, 40], [520, 44]]) trunk(x, 252, w, ...NEAR); hole(262, 258, 52, 12); root(180, 262, 1); root(120, 268, 0.8); root(330, 254, 0.7); rock(212, 250, 0.7, '#7a7a66', '#5f6052'); rock(306, 270, 0.6, '#7a7a66', '#5f6052'); bush(24, 262, 1.1, '#3f5f45'); bush(400, 264, 1.2, '#3f5f45');
      person('foe', 176, 262, { face: 1, sit: 0.75, seat: 22, lean: 0.75, nod: -0.2 + Math.sin(now * 2) * 0.05, h1: [46, -16], h2: [40, -10] }); fallen(262, 268, 0.05); });
  };
  const spent = ({ now, p }) => { const v = cam(p, now); forest(v, now); lens(v, 1, () => { for (const [x, w] of [[36, 36], [380, 40], [-130, 40], [540, 44]]) trunk(x, 250, w, ...NEAR); fallen(150, 252, 0.12); fallen(250, 264, -0.2); fallen(206, 244, 2.7); shield(214, 262, 1.1); shield(300, 250, 0.8, '#6d4030'); shield(108, 264, 0.9); limb([[286, 254], [292, 176]], '#8a6a48', 2.6); g.beginPath(); g.moveTo(292, 178); g.quadraticCurveTo(312, 186, 318, 206); g.lineTo(290, 210); g.closePath(); g.fillStyle = '#c98a34'; g.fill(); root(170, 272, 0.8); for (let n = 0; n < 10; n++) { const u = un(now * 0.07 + n / 10); oval(60 + n * 31 + Math.sin(u * 9 + n) * 14, 30 + u * 220, 3.4, 1.8, '#b9a24a', u * 8); } }); dim(0.22); };
  /** 大卫在城墙外等着，远处是那片树林 */
  const wait = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [330, 44, 15], hills: ['#a9b596', '#8c9f78'], y: 158 }); lens(v, 0.45, () => { for (let n = -14; n < 36; n++) crown(n * 28, 174 + Math.sin(n) * 5, 0.5, n % 2 ? '#3f6552' : '#4b7360'); });
    lens(v, 0.45, () => { if (p.birds > 0.02) for (let n = 0; n < 22; n++) { const u = p.birds * (0.35 + RN[n] * 0.65), t = now * 0.6 + n, x = 250 + (RN[n + 30] - 0.4) * 190 * u + Math.sin(t) * 6, y = 164 - u * 96 + Math.cos(t * 0.8) * 5, f = Math.sin(now * 9 + n * 2) * 3; limb([[x - 6, y - f], [x, y], [x + 6, y - f]], '#2c2a38', 1.9); } });
    lens(v, 1, () => { flat(206, '#bcae72'); poly([[250, 206], [262, 206], [330, 500], [120, 500]], '#d8c48a'); dusty(236, '#a3965c'); box(-1600, -900, 1660, 1140, MAHA.c); box(24, -900, 36, 1140, MAHA.d); for (let r = 0; r < 14; r++) box(-90 + (r % 2) * 40, -60 + r * 22, 54, 14, MAHA.d, 2); flat(238, '#c8ac7c'); box(84, 218, 74, 8, '#efddb6', 2); box(92, 226, 12, 18, MAHA.d); box(138, 226, 12, 18, MAHA.d); person('davidking', 112, 244, { sit: 1, seat: 26, face: 1, lean: 0.14, nod: -0.02, h1: [26, -36], h2: [24, -32], breath: Math.sin(now * 1.2) * 0.8 }); }); };
  /** 押沙龙骑着骡子在树林里 */
  const ride = ({ now, p }) => { const v = cam(p, now), sh = p.run > 0.02 ? now * 150 * Math.min(1, p.run + 0.3) : 0; forest(v, now, sh); lens(v, 1, () => { if (p.foes > 0.03) for (const [n, w] of ['guard', 'guard', 'servant'].entries()) { const x = 330 + n * 38 + (1 - p.foes) * 300; person(w, x, 250 + n * 3, { face: -1, lean: 0.2, h1: [24, -64], step: null }); limb([[x - 2, 192], [x - 62, 176]], '#8a6a48', 2.6); poly([[x - 60, 172], [x - 76, 173], [x - 61, 180]], '#cfd4da'); } mule(178, 258, 1.12, now, 'absalom', { go: p.run > 0.05, nod: p.run * 0.25, lean: p.run * 0.3 }); }); if (p.run > 0.1) lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = 560 - un(now * 0.55 + n / 5) * 760; limb([[x + 90, 84], [x, 116 + (n % 2) * 8]], '#3a2c2a', 5); for (let q = 0; q < 4; q++) oval(x + 8 + q * 20, 112 - q * 8, 15, 8, q % 2 ? '#3f6552' : '#355747', -0.3); } }); };
  /** 那棵大橡树。mx 骡子走到哪；过了 196 骡背上就空了；far 走远的骡子 */
  const oakTree = (now) => { poly([[232, 262], [250, 214], [246, 120], [300, 120], [298, 214], [326, 262]], '#4f3b32'); poly([[280, 262], [282, 120], [300, 120], [298, 214], [326, 262]], '#3c2c28'); for (const [a, b, w] of [[[262, 150], [150, 96], 17], [[286, 146], [392, 90], 17], [[270, 130], [250, 20], 20]]) limb([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8], b], '#4f3b32', w); };
  const oakTop = (now) => { for (const [x, y, k, c] of [[80, 84, 1.3, '#2f5142'], [400, 82, 1.4, '#2f5142'], [240, 10, 1.9, '#2f5142'], [150, 60, 1.5, '#3b6350'], [330, 58, 1.5, '#3b6350'], [240, 48, 1.6, '#466f58'], [196, 108, 1.05, '#3b6350'], [120, 110, 0.9, '#466f58'], [306, 104, 1, '#466f58'], [386, 108, 0.9, '#3b6350']]) crown(x, y + Math.sin(now * 0.6 + x) * 1.2, k, c, now); };
  const oakScene = ({ now, p }, body) => { const v = cam(p, now); forest(v, now, 0, { leaf: 0 }); lens(v, 1, () => { oakTree(now); body(v); oakTop(now); bough(now); for (let n = 0; n < 16; n++) { const u = un(now * 0.08 + n / 16); oval(80 + n * 22 + Math.sin(u * 8 + n) * 14, 120 + u * 140, 3.4, 1.8, '#a9a44e', u * 7); } }); };
  /** 押沙龙悬在树上：头藏在枝叶里，看得见肩上的长发、垂着的两臂、外袍和离地的两只脚。不画脸，不画伤口 */
  const hung = (now) => {
    limb([[250, 160], [206, 158], [150, 164], [126, 170]], '#4a332c', 5);
    put(200, 150, 1, () => {
      const skin = '#a9714c', dk = '#8f5c3d';
      for (const [x, c] of [[-6, dk], [7, skin]]) { limb([[x, 66], [x * 1.1, 84]], c, 7); poly([[x * 1.1 - 4, 82], [x * 1.1 + 4, 82], [x * 1.1 + 6, 94], [x * 1.1 + 1, 97], [x * 1.1 - 4, 92]], c); }
      limb([[15, 12], [20, 30], [19, 50]], '#9c5a22', 9); oval(19, 55, 4.2, 5.4, dk);
      poly([[-15, 6], [15, 6], [16, 36], [19, 72], [8, 76], [-3, 73], [-17, 76], [-16, 36]], '#c8782f'); poly([[5, 6], [15, 6], [16, 36], [19, 72], [8, 76], [6, 40]], '#9c5a22');
      limb([[-17, 75], [-3, 72], [8, 75], [19, 71]], '#f4cf7d', 2.4); limb([[-15, 37], [15, 37]], '#f4cf7d', 5);
      limb([[-15, 12], [-20, 30], [-18, 50]], '#c8782f', 9); oval(-18, 55, 4.2, 5.4, skin); limb([[-21, 47], [-15, 48]], '#f4cf7d', 3);
      for (let n = 0; n < 6; n++) limb([[-11 + n * 4.2, -8], [-13 + n * 4.8, 10], [-13 + n * 4.6 + Math.sin(now * 1.3 + n) * 0.8, 24 + (n % 3) * 3]], n % 3 === 1 ? '#5c3426' : '#3a1f18', 5);
    }, Math.sin(now * 0.9) * 0.025);
  };
  const bough = (now) => { for (const [x, y, k, c] of [[150, 128, 0.8, '#2f5142'], [236, 126, 0.85, '#2f5142'], [196, 138, 0.85, '#3b6350'], [172, 126, 0.7, '#466f58']]) crown(x, y + Math.sin(now * 0.6 + x) * 1.2, k, c, now); };
  const oak = ({ now, p }) => oakScene({ now, p }, () => { const on = p.mx < 196, go = p.mx < 636 && (p.mx < 59 || p.mx > 61) && Math.abs(p.mx - 320) > 1; if (!on) hung(now); if (p.mx < 630) mule(p.mx, 262, 1.15, now, on ? 'absalom' : null, { go, nod: 0.2 }); if (p.far > 0.01) mule(lerp(330, 412, p.far), 240, 0.5, now, null, { go: 1 }); if (p.wa > -80) { mover('wa', 'servant', p.wa, 262, { face: 1, lean: -0.06, nod: -0.34, h1: [18, -62], h2: [14, -56] }); trunk(86, 268, 34, ...NEAR); bush(112, 268, 1, '#3f5f45'); } });
  const after = ({ now, p }) => { oakScene({ now, p }, () => { hung(now); const x = p.jo; mover('jo', 'joab', x, 264, { face: 1, keep: 1, h1: [20, -58], nod: 0.1 }); for (const u of [-5, 0, 5]) limb([[x + 18 + u, 246], [x + 24 + u * 1.4, 150]], '#a8845a', 2.6);
      if (p.ring > 0.01) for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, d = 14 + Math.floor(n / 2) * 21; person(['guard', 'servant', 'guard', 'man2', 'guard'][n % 5], 200 + e * (d + (1 - p.ring) * 330), 270 + (n % 3) * 3, { face: -e, step: p.ring < 0.98 ? p.ring * 30 + n : null, nod: 0.12, h1: [14, -52], k: 1.06 }); } }); dim(0.42 * p.dusk); };
  const talk = ({ now, p }) => { const v = cam(p, now); forest(v, now); lens(v, 1, () => { trunk(-10, 252, 40, ...NEAR); trunk(404, 254, 40, ...NEAR); person('guard', 70, 244, { face: 1, nod: 0.1 }); person('guard', 104, 240, { face: 1, nod: 0.1 }); spear(118, 242, 112); person('joab', 164, 252, { face: 1, h1: p.back < 0.5 ? [36, -76 + Math.sin(now * 2) * 4] : [18, -52], lean: 0.08 }); mover('sv', 'servant', 226 + p.back * 26, 252, { face: -1, lean: -0.05 * p.back, h1: p.back > 0.5 ? [22, -66] : undefined, h2: p.back > 0.5 ? [18, -72] : undefined, keep: 1 }); bush(330, 262, 1, '#3f5f45'); }); };
  const horn = ({ now, p }) => { const v = cam(p, now); forest(v, now); lens(v, 1, () => { trunk(20, 252, 38, ...NEAR); trunk(396, 254, 40, ...NEAR); for (let n = 0; n < 7; n++) { const x = 460 - un(now * 0.045 + n / 7) * 640; person(n % 3 ? 'guard' : 'servant', x, 234 + (n % 2) * 5, { k: 0.8, face: -1, step: now * 3 + n, nod: 0.25 }); limb([[x - 10, 240], [x - 10, 150]], '#8a6a48', 2.2); } person('joab', 196, 256, { face: 1, nod: -0.22, h1: [24, -96], h2: [18, -90], breath: Math.sin(now * 2) }); g.beginPath(); g.moveTo(214, 158); g.quadraticCurveTo(238, 160, 252, 134); g.lineTo(264, 142); g.quadraticCurveTo(244, 172, 214, 162); g.closePath(); g.fillStyle = '#ead9b4'; g.fill(); limb([[251, 134], [264, 142]], '#a8743f', 3); for (let n = 0; n < 3; n++) { const u = un(now * 0.5 + n / 3); limb([[272 + u * 56, 128 - u * 26 - n * 3], [284 + u * 64, 122 - u * 32 - n * 3]], `rgba(255,240,196,${0.8 * (1 - u)})`, 2.6); } }); dim(0.14); };
  const heap = ({ now, p }) => { const v = cam(p, now); forest(v, now); lens(v, 1, () => { trunk(6, 250, 38, ...NEAR); trunk(408, 250, 40, ...NEAR); hole(204, 256, 92, 14); const N = 46, up = Math.floor(p.h * N + 0.001); let i = 0; for (let r = 0; r < 7; r++) { const c = 10 - r; for (let q = 0; q < c && i < N; q++, i++) if (i < up) rock(204 + (q - (c - 1) / 2) * 17 + RN[i] * 5, 262 - r * 13, 0.62 + RN[i + 60] * 0.2, i % 3 ? '#a39a86' : '#8f8674', i % 3 ? '#80786a' : '#726a5e'); } for (const [w, x, f] of [['guard', 84, 1], ['servant', 324, -1], ['guard', 356, -1]]) { const t = Math.sin(now * 1.6 + x), busy = p.h < 0.98; person(w, x, 258, { face: f, lean: busy ? 0.2 + t * 0.12 : 0.05, nod: busy ? 0 : 0.4, h1: busy ? [30, -62 + t * 8] : undefined, h2: busy ? [26, -60 + t * 8] : undefined }); if (busy) rock(x + f * 34, 204 + t * 8, 0.5, '#a39a86', '#80786a'); } }); dim(0.24); };
  const flee = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [320, 130, 17], hills: ['#7f4d68', '#64405f'], y: 182 }); lens(v, 0.7, () => { flat(196, '#7d5a56'); for (const [x, k] of [[-60, 0.4], [30, 0.34], [320, 0.42], [400, 0.36], [480, 0.4]]) tent(x, 206, k, 1); }); lens(v, 1, () => { flat(228, '#8a5f54'); dusty(248, '#744a44'); for (let n = 0; n < 6; n++) { const r = n % 2 ? 1 : -1, x = 200 + r * (30 + un(now * 0.03 + n / 6) * 380); person(n % 3 ? 'foe' : 'soldier', x, 246 + (n % 3) * 5, { k: 0.86, face: r, step: now * 3.4 + n, nod: 0.45, lean: 0.14 }); } fallen(196, 264, 0.1); shield(246, 268, 0.8); }); };
  const pillar = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [96, 112, 18], hills: ['#d9a58c', '#b98a74'], y: 176 }); lens(v, 0.7, () => { poly([[-1600, 120], [-60, 130], [90, 214], [330, 214], [470, 124], [1900, 110], [1900, 900], [-1600, 900]], '#b08a6e'); }); lens(v, 1, () => { flat(222, '#c9a57a'); dusty(248, '#ab8860'); box(204, 230, 74, 14, '#b9a184', 2); box(212, 220, 58, 12, '#cdb698', 2); poly([[214, 222], [217, 150], [213, 104], [220, 84], [237, 76], [254, 82], [263, 100], [261, 156], [267, 222]], '#e0cbab'); poly([[246, 222], [244, 150], [248, 80], [254, 82], [263, 100], [261, 156], [267, 222]], '#bfa888'); for (const [x, y, w] of [[222, 112, 14], [224, 164, 10], [232, 194, 12]]) box(x, y, w, 2.4, '#c4ae8c', 1); person('absalom', 156, 250, { face: 1, nod: -0.22, h1: [22, -52] }); bush(330, 246, 1, '#8f8a5a'); bush(60, 244, 0.8, '#8f8a5a'); }); dim(0.08, '255,230,180'); };
  /** 打完仗，树林边上 */
  const send = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [300, 56, 15], hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 1, () => { flat(216, '#b0ac6c'); poly([[-1600, 246], [1900, 230], [1900, 262], [-1600, 282]], '#d8c48a'); dusty(250, '#98955a'); for (let n = 0; n < 5; n++) trunk(-260 + n * 74, 240, 26, ...MIDT); for (let n = -7; n < 3; n++) crown(n * 42 + 10, 84 + (n % 2) * 18, 1.2, n % 2 ? '#3f6552' : '#355747', now); person('guard', 60, 244, { face: 1, nod: 0.1 }); spear(75, 244, 116);
      person('joab', 196, 250, { face: p.cu > 295 && p.cu < 620 ? 1 : -1, h1: p.cu > 295 && p.cu < 620 ? [36, -76] : [16, -52], nod: 0.08 }); const bow = ramp(p.cu, 292, 292.4) * (1 - ramp(p.cu, 300, 330)); if (p.cu < 630) mover('cu', 'cushite', p.cu, 252, { run: 1, face: -1, lean: 0.75 * bow, nod: 0.3 * bow }); if (p.az < 515) mover('az', 'ahimaaz', p.az, 252, { run: 1, face: 1, h1: [30, -66 + Math.sin(now * 2.4) * 5], h2: [24, -60], lean: 0.12 }); }); };
  /** 平原上，两个人跑 */
  const run = ({ now, p }) => { const v = cam(p, now), sh = now * 120; sky('day', v, now, { hills: null, sun: [320, 50, 15] }); lens(v, 0.3, () => ridge(186, 24, '#9fb08c', 0.012, now * 0.14)); lens(v, 1, () => { flat(212, '#bdb572'); poly([[-1600, 236], [1900, 236], [1900, 268], [-1600, 268]], '#dcc98f'); const wr = (x) => un((x + 700) / 1400) * 1400 - 700; for (let n = 0; n < 16; n++) (n % 3 ? bush : rock)(200 + wr(n * 88 - sh), n % 2 ? 230 : 282, 0.8, n % 3 ? '#8a9a5a' : '#a8987a', '#8c7d62'); for (let n = 0; n < 20; n++) box(200 + wr(n * 70 - sh), 246 + (n % 3) * 7, 16, 2, '#c2ad74', 1);
      const cu = lerp(270, 90, p.pass), az = lerp(70, 268, p.pass); runner('cushite', cu, 246, now + 0.35, { k: 0.96 }); runner('ahimaaz', az, 260, now, { lean: 0.42, h1: [26 + Math.sin(now * 9) * 8, -78], h2: [4 - Math.sin(now * 9) * 10, -70] }); for (let n = 0; n < 5; n++) { const u = un(now * 2 + n / 5); oval(az - 14 - u * 40, 260 - u * 9, 5 + u * 7, 3 + u * 4, `rgba(236,220,170,${0.5 * (1 - u)})`); } }); };
  const roof = ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time: 'day', ...MAHA }); lens(v, 1, () => { person('guard', 230, 29, { face: 1, k: 0.86, lean: 0.12, h1: p.shade > 0.5 ? [15, -89] : [32, -72 + Math.sin(now * 3) * 5], h2: [18, -50], nod: 0.04 }); D.merlons(188, 274, 28, 1, MAHA.c); box(184, 26, 92, 7, MAHA.d); person('davidking', 214, 242, { sit: 1, seat: 24, face: -1 }); }); };
  /** 从城门顶上看出去：一条路，越来越近的人 */
  const look = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 116 }); lens(v, 0.8, () => { flat(116, '#b9b070'); for (let n = 0; n < 40; n++) crown(-420 + n * 32, 122 + RN[n] * 5, 0.3, '#4b7360'); poly([[242, 120], [246, 120], [262, 150], [220, 186], [300, 260], [420, 500], [60, 500], [190, 260], [196, 184], [246, 150]], '#dcc98f'); for (let n = 0; n < 26; n++) bush(-300 + RN[n] * 1000, 138 + RN[n + 30] * 80, 0.24 + RN[n + 30] * 0.4, '#8a9a5a'); });
    lens(v, 0.8, () => { const way = (u) => u < 0.4 ? [lerp(244, 254, u / 0.4), lerp(122, 150, u / 0.4)] : [lerp(254, 214, (u - 0.4) / 0.4), lerp(150, 190, (u - 0.4) / 0.4)]; for (const [w, u] of [['cushite', p.r2], ['ahimaaz', p.r1]]) if (u > 0.02) { const [x, y] = way(u); runner(w, x, y, now, { k: 0.12 + u * 0.36, face: u > 0.4 ? -1 : 1 }); } });
    lens(v, 1, () => { box(-1600, 236, 3600, 900, MAHA.c); D.merlons(-1600, 1900, 238, 1.8, MAHA.c); box(-1600, 236, 3600, 5, MAHA.d); person('guard', 100, 286, { k: 1.15, face: 1, lean: 0.14, h1: [16, -92], h2: [26, -56] }); }); };
  /** 两道城门中间：左边是外门，右边有石阶通到城门上面的屋子 */
  const STAIR = { x: 288, y: 246 };
  const pass = ({ now, p }) => {
    const v = cam(p, now), W = MAHA.c, d = MAHA.d; box(-1600, -900, 3600, 2200, W); lens(v, 1, () => {
      box(-1600, -900, 3600, 1146, '#bf9e7a'); for (let r = 0; r < 11; r++) for (let n = -8; n < 14; n++) if (RN[(r * 23 + n * 7 + 90) % 500] > 0.35) box(n * 62 + (r % 2) * 30, -40 + r * 26, 54, 20, '#b3916d', 3);
      // 外门：看得见外面的路
      box(-82, 62, 150, 186, d); box(-70, 76, 126, 170, '#a9d0dc'); poly([[-70, 178], [-20, 168], [56, 176], [56, 246], [-70, 246]], '#b9b070'); poly([[-22, 172], [-12, 172], [50, 250], [-70, 250]], '#dcc98f'); box(-82, 62, 150, 12, '#6a4a34'); box(56, 76, 16, 170, '#7a5236', 2); for (const y of [100, 160, 220]) box(56, y, 16, 5, '#a8843f');
      box(-1600, 244, 3600, 900, '#c2a47c'); poly([[-70, 246], [56, 246], [190, 330], [-60, 330]], 'rgba(255,244,200,.28)'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 252 + RN[n + 30] * 46, 26, 2, '#a98b64', 1);
      // 石凳
      box(178, 216, 78, 8, '#e6d0ac', 2); box(186, 224, 12, 22, d); box(236, 224, 12, 22, d);
      // 石阶与上面的门洞
      box(358, 26, 56, 112, '#a07f5e', 2); box(364, 33, 50, 105, '#3f2f2c', 2); glow(390, 104, 46, 0.18 + 0.2 * p.hush, '255,206,140'); for (let n = 0; n < 9; n++) { const x = STAIR.x + n * 12; box(x, STAIR.y - (n + 1) * 12, 140 + (9 - n) * 4, 12.6, n % 2 ? '#d8bd97' : '#cfb38c'); box(x, STAIR.y - (n + 1) * 12, 140, 2.4, '#ecd8b4'); } box(268, -900, 17, 1146, '#cdb08a'); box(279, -900, 6, 1146, '#a98665'); box(264, 238, 25, 8, '#a98665', 1); box(414, -900, 1600, 1146, '#a98665'); box(410, -900, 6, 1146, '#8f6f52');
      // 人
      person('guard', 6, 243, { face: 1, nod: 0.3 * p.hush }); spear(-8, 243, 112);
      const b = p.bow; if (p.az > -140) { if (b > 0.03) person('ahimaaz', p.az, 262, { face: 1, sit: b, seat: 14, legs: 'cross', lean: 1.32 * b, nod: 0.35 * b, h1: [lerp(20, 50, b), lerp(-50, -4, b)], h2: [lerp(16, 46, b), lerp(-50, -3, b)], breath: Math.sin(now * 4) * 0.8 }); else mover('pa', 'ahimaaz', p.az, 256, { run: p.az < 41, face: 1, nod: p.cu > -180 || p.hush ? 0.55 : 0.1 }); }
      if (p.cu > -180) mover('pc', 'cushite', p.cu, 258, { run: 1, face: 1, h1: [24, -62], h2: [18, -56], breath: Math.sin(now * 4) * 0.8 });
      const dx = 214 + p.wall * 34, st = 1 - p.up; person('davidking', dx, 252, { face: p.wall > 0.2 ? 1 : -1, sit: st, seat: 30, nod: p.nod, lean: st * 0.1 + p.wall * 0.16, h1: p.wall > 0.3 ? [27, -82] : st > 0.5 ? undefined : [18, -54], h2: p.wall > 0.3 ? [2, -44] : undefined, breath: Math.sin(now * 1.5) * (1 + p.hush) });

    }); dim(0.36 * p.hush, '30,20,50');
  };
  return { muster, recall: muster, memory, meet, wood, spent, wait, wait2: wait, ride, oak, after, talk, horn, heap, flee, pillar, send, run, runner: run, roof, look, pass, stand: pass, hear: pass };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
