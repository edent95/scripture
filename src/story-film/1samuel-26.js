// 《撒母耳记上》第 26 章，「讲成故事」的写法：大卫和亚比筛夜里走进三千人的营，站在睡着的扫罗头旁；大卫不许杀他，只拿走矛和水壶，隔着山谷喊话。
// 隔山喊话那几场：大卫在左边山顶，扫罗的营在右边。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, SKIES, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const IN = { cx: 220, cy: 160, z: 1.2, come: 1, whisper: 0, reach: 0, no: 0, take: 0 };
const OVER = { cx: 200, cy: 150, z: 1, call: 0, stir: 0, dawn: 0, king: 0, down: 0, come: 1 };
const START = {
  court: { cx: 200, cy: 156, z: 1.2 }, cave: { cx: 190, cy: 156, z: 1.2 }, march: { cx: 180, cy: 146, z: 1 }, pitch: { cx: 220, cy: 150, z: 1 },
  scout: { cx: 200, cy: 156, z: 1.3 }, ridgeTop: { cx: 120, cy: 160, z: 1.2, ask: 0, vol: 0 }, rings: { cx: 200, cy: 150, z: 1, deep: 0, u: 0 },
  descend: { cx: 180, cy: 140, z: 1.2 }, walk: { cx: 60, cy: 168, z: 1.3, x: 40, roll: 0 }, walkOut: { cx: 520, cy: 168, z: 1.3, x: 560, roll: 0 },
  inner: { ...IN, come: 0 }, innerTalk: IN, innerNo: { ...IN, no: 1 }, innerTake: { ...IN, no: 1, take: 0.12 },
  harp: { cx: 200, cy: 156, z: 1.2 }, plea: { cx: 200, cy: 160, z: 1.3 }, ends: { cx: 200, cy: 140, z: 1.2 },
  over: { ...OVER, come: 0 }, overTalk: { ...OVER, stir: 1, king: 1 }, overLate: { ...OVER, stir: 1, king: 1, dawn: 0.5 }, hole: { cx: 200, cy: 190, z: 1.4 },
  driven: { cx: 180, cy: 156, z: 1.2 }, hunt: { cx: 220, cy: 150, z: 1.1 }, hand: { cx: 230, cy: 156, z: 1.2, up: 0, give: 0 }, handLate: { cx: 230, cy: 156, z: 1.2, up: 1, give: 1 },
  part: { cx: 200, cy: 140, z: 1, u: 0 }, trail: { cx: 200, cy: 156, z: 1.3 },
};
export const BEATS = chain(START, [
  ['西弗人又来见扫罗王了', 'court', 7, { cx: 214, cy: 154, z: 1.35 }],
  ['大卫不是藏在荒原对面', 'court', 5, { cx: 250, cy: 152, z: 2 }],
  ['不久以前，在一个山洞外面', 'cave', 8, { cx: 200, cy: 154, z: 1.15 }],
  ['现在扫罗站起来，点了三千', 'march', 7, { cx: 220, cy: 142, z: 0.85 }],
  ['他们在路旁扎了营', 'pitch', 7, { cx: 196, cy: 146, z: 0.95 }],
  ['他真的又来了吗', 'scout', 6, { cx: 206, cy: 156, z: 1.6 }],
  ['大卫自己也去了', 'ridgeTop', 6, { cx: 132, cy: 170, z: 1.7 }],
  ['营地里一圈套着一圈', 'rings', 8, { cx: 200, cy: 156, z: 1.5 }],
  ['大卫回过头，对身边的两个人说', 'ridgeTop', 6, { ask: 1, cx: 100, cy: 164, z: 2.1 }],
  ['一个是赫人亚希米勒', 'ridgeTop', 7, { ask: 1, vol: 1, cx: 78, cy: 156, z: 1.6 }],
  ['两个人摸黑下了山', 'descend', 6, { cx: 214, cy: 156, z: 1.3 }],
  ['第一圈。盾牌靠在石头上', 'walk', 7, { x: 190, cx: 190, cy: 176, z: 1.45 }],
  ['有人翻了个身', 'walk', 6, { roll: 1, x: 200, cx: 238, cy: 200, z: 2.1 }],
  ['那人又睡沉了', 'walk', 7, { roll: 0, x: 470, cx: 460, cy: 160, z: 1 }],
  ['押尼珥就躺在脚边', 'inner', 6, { come: 0.55, cx: 340, cy: 206, z: 2 }],
  ['再往里一步，就是扫罗', 'inner', 7, { come: 1, cx: 200, cy: 164, z: 1.25 }],
  ['那支矛，大卫认得', 'harp', 8, { cx: 196, cy: 154, z: 1.15 }],
  ['亚比筛凑到他耳边', 'innerTalk', 6, { whisper: 1, cx: 304, cy: 156, z: 2.4 }],
  ['现在请让我用矛把他刺在地上', 'innerTalk', 6, { whisper: 1, reach: 1, cx: 276, cy: 172, z: 1.8 }],
  ['扫罗的胸口一起一落', 'innerTalk', 7, { reach: 1, cx: 170, cy: 214, z: 2.6 }],
  ['「不要杀他！」', 'innerNo', 6, { cx: 296, cy: 160, z: 2.1 }],
  ['他想起一条山路', 'plea', 7, { cx: 200, cy: 164, z: 1.2 }],
  ['扫罗总有一天会死', 'ends', 8, { cx: 210, cy: 140, z: 0.95 }],
  ['不是今晚。也不能是这只手', 'innerNo', 6, { cx: 290, cy: 190, z: 3 }],
  ['请把他头旁的矛和水壶拿过来', 'innerNo', 6, { cx: 240, cy: 172, z: 1.5 }],
  ['矛从地里拔出来', 'innerTake', 7, { take: 1, cx: 260, cy: 206, z: 2.5 }],
  ['扫罗没有醒。', 'innerTake', 5, { take: 1, cx: 204, cy: 220, z: 3 }],
  ['水壶里还有水', 'walkOut', 6, { x: 430, cx: 424, cy: 186, z: 2.5 }],
  ['一圈，又一圈，他们从原路出去了', 'walkOut', 7, { x: 180, cx: 200, cy: 158, z: 0.95 }],
  ['三千个人，怎么会一个也没有醒', 'rings', 9, { deep: 1, cx: 200, cy: 140, z: 0.95 }],
  ['大卫过到对面，爬上山顶', 'over', 7, { come: 1, cx: 200, cy: 150, z: 0.85 }],
  ['到了这里，他才放开声音', 'over', 5, { call: 1, cx: 84, cy: 116, z: 2.5 }],
  ['营里一下子乱了', 'over', 7, { stir: 1, cx: 360, cy: 152, z: 1.7 }],
  ['你不是个男子汉吗', 'overTalk', 6, { call: 1, cx: 104, cy: 120, z: 1.8 }],
  ['现在看看，王头旁的矛', 'overTalk', 6, { call: 1, cx: 70, cy: 100, z: 3 }],
  ['押尼珥低头一看', 'hole', 7, { cx: 234, cy: 200, z: 1.55 }],
  ['扫罗站了起来。对面太黑', 'overTalk', 6, { call: 0, cx: 344, cy: 152, z: 2.6 }],
  ['我儿大卫，这是你的声音吗', 'overTalk', 5, { cx: 212, cy: 146, z: 1.05 }],
  ['是我的声音，我主我王', 'overTalk', 5, { cx: 82, cy: 114, z: 2.6 }],
  ['我主为什么追赶你的仆人', 'overTalk', 6, { call: 1, cx: 150, cy: 130, z: 1.35 }],
  ['他手里只有一支矛', 'overTalk', 5, { call: 0, cx: 72, cy: 122, z: 3.4 }],
  ['他说，要是上帝叫王来的', 'driven', 8, { cx: 210, cy: 154, z: 1.05 }],
  ['是找一只跳蚤，像人在山上', 'hunt', 8, { cx: 190, cy: 146, z: 0.95 }],
  ['三千个精兵，一只跳蚤', 'overTalk', 6, { dawn: 0.15, cx: 420, cy: 150, z: 1.5 }],
  ['「我有罪了！」扫罗喊道', 'overTalk', 6, { dawn: 0.2, down: 1, cx: 352, cy: 156, z: 2.2 }],
  ['因为你今天看我的性命为宝贵', 'overTalk', 6, { dawn: 0.3, down: 1, cx: 300, cy: 150, z: 1.3 }],
  ['回来。大卫站在山顶上', 'overLate', 7, { cx: 76, cy: 112, z: 3 }],
  ['他没有往下走。「看，这是王的矛', 'hand', 6, { up: 0.6, cx: 220, cy: 150, z: 1.2 }],
  ['矛交回去了', 'hand', 7, { up: 1, give: 1, cx: 276, cy: 162, z: 2 }],
  ['今天耶和华把你交在我手里', 'overLate', 6, { dawn: 0.7, call: 0, cx: 200, cy: 144, z: 0.95 }],
  ['他没有再求扫罗', 'handLate', 8, { cx: 214, cy: 142, z: 1.35 }],
  ['扫罗朝着那座山说', 'overLate', 6, { dawn: 0.85, king: 1, cx: 336, cy: 150, z: 2 }],
  ['天边有一点亮了', 'part', 8, { u: 1, cx: 200, cy: 142, z: 0.8 }],
  ['走在山路上，越走越远', 'trail', 8, { cx: 196, cy: 152, z: 1.6 }],
]);

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const F = FOLK, MORE = {
  abishai: { ...F.joab, armour: 0, cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#3f6f8f', beard: '#3f2a1f', hair: '#3f2a1f' },
  hittite: { ...F.man2, gown: 0, cloth: '#7f7a4a', top: '#7f7a4a', shade: '#625e36', sash: '#d9b060', turban: '#a3683f', wrap: undefined },
  sold2: { ...F.soldier, cloth: '#5f6a78', top: '#5f6a78', shade: '#48515c' }, youth: { ...F.soldier, beard: undefined, cloth: '#a8543a', top: '#a8543a', shade: '#823d2a' },
  ziph: { ...F.brother, wrap: '#d8c79a', band: '#7a5a3a' }, ziph2: { ...F.man2, cloth: '#9a8a62', top: '#9a8a62', shade: '#776a48' },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((q, i) => Math.round(lerp(q, y[i], cl(t)))).join(',')})`; };

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)), { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, flat, rock, jar, tent, bush, oil, dust, ridge, soldier, banner, donkey } = S;
  /** 扫罗的矛，底在 (x, y)；rot 歪多少 */
  const spear = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[0, 0], [0, -128]], '#7a4a2c', 4); limb([[0, -52], [0, -68]], '#c9a04a', 5); poly([[-7, -126], [0, -160], [7, -126], [0, -119]], '#d5dade'); poly([[0, -119], [0, -160], [7, -126]], '#aab2b8'); limb([[-4, -124], [4, -124]], '#c9a04a', 3); }, rot);
  const flask = (x, y, k = 1, rot = 0) => put(x, y, k, () => { jar(0, 0, 0.95, '#b8693f'); limb([[-9, -26], [-4, -42], [5, -42], [9, -26]], '#5f3d2b', 2.4); }, rot);
  /** 躺着睡的人，头朝右；(x, y) 是身子中点贴地处 */
  const lying = (x, y, k, now, { c = '#8c3a34', d = '#6b2b28', skin = '#a0653f', hair = '#1d1518', beard = '', face = 1, arm = 0 } = {}) => put(x, y, k, () => {
    const b = Math.sin(now * 1.3 + x) * 1.3; oval(0, 1, 48, 4, 'rgba(10,8,24,.3)'); limb([[-46, -4], [-38, -5]], skin, 5.5);
    g.beginPath(); g.moveTo(-42, 0); g.quadraticCurveTo(-42, -12, -26, -12); g.quadraticCurveTo(0, -19 - b, 20, -16 - b); g.quadraticCurveTo(28, -10, 26, 0); g.closePath(); g.fillStyle = c; g.fill(); poly([[-42, 0], [-26, -5], [12, -5], [26, 0]], d);
    oval(38, -1, 14, 4, '#c9b48a'); oval(40, -8.6, 9.4, 8.6, hair); oval(35.6, -10, 8.8, 8, skin); if (beard) poly([[33, -17.6], [27, -17], [21, -15], [23, -8], [30, -5]], beard);
    if (arm > 0.02) { limb([[14, -14], [14 + 4 * arm, -14 - 20 * arm], [lerp(10, 32, arm), -14 - 32 * arm]], c, 8); oval(lerp(10, 32, arm), -14 - 33 * arm, 4, 4, skin); } else limb([[16, -13 - b], [4, -11 - b]], skin, 5);
  }, 0, face);
  const SL = [{}, { c: '#5f6a78', d: '#48515c' }, { c: '#7a6a4a', d: '#5d5037' }, { c: '#6b4a3a', d: '#523628' }];
  const embers = (x, y, now, k = 1) => { glow(x, y - 4, 56 * k, 0.55 + 0.1 * Math.sin(now * 3 + x), '255,140,70'); for (let n = 0; n < 6; n++) oval(x - 11 * k + n * 4.4 * k, y - (n % 2) * 3 * k, 4 * k, 2.6 * k, n % 3 === Math.floor(now * 1.5 + n) % 3 ? '#f08a4a' : '#8a3a2c'); limb([[x - 15 * k, y + 1], [x + 14 * k, y - 4 * k]], '#3a2420', 3.4 * k); };
  const shield = (x, y, k = 1, c = '#7a5238') => put(x, y, k, () => { oval(0, -14, 13, 15, '#3d2822'); oval(0, -14, 11, 13, c); limb([[-9, -20], [9, -8]], '#c9a26a', 2); limb([[-9, -8], [9, -20]], '#c9a26a', 2); }, 0.12);
  const nightSky = (v, now) => sky('night', v, now, { sun: [306, 42, 14], hills: ['#2c3158', '#232748'] });
  const inHall = (v, now) => { wash(['#1c1a34', '#3a2f4a']); lens(v, 1, () => { flat(220, '#2f2639'); box(300, 80, 76, 142, '#101534', 3); for (let i = 0; i < 9; i++) oval(306 + RN[i] * 64, 90 + RN[i + 9] * 90, 1, 1, '#e6e8ff'); box(94, 128, 50, 100, '#5c2137', 5); box(88, 122, 62, 8, '#c9a04a', 3); poly([[76, 228], [180, 228], [196, 250], [60, 250]], '#463850'); }); };
  const DV = { k: 1.06 }, X0 = [18, 126, 234, 342, 450, 558, 666];

  /** 从高处看下去的营：一圈一圈，最中间是扫罗 */
  const camp = (now, cx, cy, k) => put(cx, cy, k, () => {
    oval(0, 0, 236, 84, '#3b3850'); oval(0, 0, 232, 81, '#46415a'); let m = 0;
    for (const [rx, ry, n] of [[208, 70, 34], [156, 51, 26], [104, 33, 17]]) for (let i = 0; i < n; i++) { const t = (i / n) * TAU + rx, x = Math.cos(t) * rx, y = Math.sin(t) * ry; m++; if (i % 5 === 2) { glow(x, y - 2, 20, 0.7, '255,150,80'); oval(x, y, 5, 2.4, '#f08a4a'); } else { box(x - 9, y - 4, 15, 5, SL[m % 4].c ?? '#8c3a34', 2.4); oval(x + 8, y - 2.4, 3.1, 2.7, '#2a1c1a'); limb([[x - 9, y + 3], [x + 14, y + 2]], '#a8875a', 1); } }
    glow(0, 0, 70, 0.4, '255,190,110'); box(-18, -7, 28, 9, '#7a2f4a', 4); oval(14, -4, 4.6, 4, '#2a1c1a'); limb([[23, 2], [23, -30]], '#c99a5a', 1.8); poly([[20.6, -29], [23, -38], [25.4, -29]], '#e3e7ea'); jar(29, 3, 0.26); box(-26, 11, 24, 7, '#6f5a7a', 3); oval(2, 13, 4, 3.4, '#5a4a40');
  });

  /** 走过一圈圈睡着的人；back 1 = 带着矛和水壶出来 */
  const walkers = (back) => ({ s, now, p }) => {
    const v = cam(p, now), go = s < 3.1 && p.roll < 0.3; nightSky(v, now); lens(v, 0.8, () => { for (let n = 0; n < 26; n++) { const x = -300 + n * 56; box(x, 206 + (n % 3) * 3, 26, 6, '#2b2742', 3); oval(x + 29, 208 + (n % 3) * 3, 4, 3.6, '#1f1b33'); } });
    lens(v, 1, () => { flat(214, '#3d3850'); for (const x of [-60, 90, 306, 520, 700]) embers(x, 226, now, 0.9); X0.forEach((x, n) => { lying(x - 34, 232, 0.92, now, SL[n % 4]); if (n % 2) shield(x + 30, 232, 0.9, n % 4 === 1 ? '#7a5238' : '#5f6a78'); limb([[x - 70, 235], [x + 20, 233]], '#8a6a44', 2); });
      const f = back ? -1 : 1, st = go ? now * 5 : null, hold = p.roll > 0.3; person('abishai', p.x - 38 * f, 247, { face: f, step: st === null ? null : st + 1.4, lean: 0.16, nod: 0.06, h1: back ? [18, -46] : [18, -52], h2: back ? [13, -44] : [-16, -58] }); if (back) flask(p.x - 38 * f + 18 * f, 233 + Math.sin(now * 5) * 1.5, 0.95, Math.sin(now * 5) * 0.12);
      person('david', p.x, 250, { ...DV, face: f, step: st, lean: hold ? 0.06 : 0.18, nod: 0.08, h1: hold ? [-10, -62] : back ? [20, -56] : [22, -56], h2: back ? undefined : [-18, -60] }); if (back) spear(p.x + 21 * f, 262, 1, f * 0.09);
      X0.forEach((x, n) => { const r = n === 2 ? p.roll : 0; lying(x + 26, 272, 1.12, now, { ...SL[(n + 2) % 4], arm: r }); });
    });
  };

  /** 营的正中间：扫罗睡着，矛插在头旁 */
  const inner = ({ s, now, p }) => {
    const v = cam(p, now), c = p.come, t = p.take, wk = c > 0.02 && c < 0.98 && s < 3.1; nightSky(v, now);
    lens(v, 0.85, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 24; n++) { const x = -500 + n * 58 + r * 26, y = 206 + r * 9; box(x, y - 6, 30, 7, r ? '#35304c' : '#2b2742', 3); oval(x + 33, y - 4, 4.4, 4, '#1f1b33'); } });
    lens(v, 1, () => { flat(214, '#433d56'); embers(70, 224, now, 1); embers(420, 226, now, 0.8); glow(200, 220, 150, 0.26, '255,190,120'); oval(176, 244, 104, 12, '#5a3a4a'); limb([[84, 247], [268, 247]], '#c9a04a', 1.6);
      lying(162, 246, 1.45, now, { c: '#7a2f4a', d: '#5c2137', skin: '#9a623f', hair: '#2a1c1a', beard: '#2a1c1a' }); put(136, 256, 0.9, () => { poly([[-13, 0], [-15, -9], [-7, -4], [0, -13], [7, -4], [15, -9], [13, 0]], '#f0b451'); oval(0, -3, 1.8, 1.8, '#c2413c'); });
      if (t > 0.06) { oval(252, 250, 9, 3, '#241f38'); oval(262, 251, 5, 2, '#5f566e'); oval(244, 252, 4, 1.6, '#5f566e'); }
      const dx = lerp(520, 288, c), ax = lerp(570, 336, c), w = p.whisper, no = p.no, u = ramp(t, 0.15, 0.9), sx = lerp(252, dx - 24, u), sy = lerp(254, 244, u);
      person('david', dx, 250, { ...DV, face: no > 0.5 && t < 0.05 ? 1 : -1, step: wk ? now * 5 : null, nod: t > 0.05 ? 0.16 : no > 0.5 ? 0 : 0.2, lean: 0.1 * (1 - u) * (t > 0.05 ? 1 : 0), h1: t > 0.05 ? [lerp(33, 23, u), -62] : no > 0.5 ? [26, -58] : [12, -46], h2: t > 0.05 ? [lerp(29, 18, u), -52] : undefined });
      if (t < 0.3) flask(236, 254, 0.82); spear(sx, sy, 0.98, (1 - u) * 0.05);
      person('abishai', ax, 249, { face: -1, step: wk ? now * 5 + 1.4 : null, lean: 0.2 * w + 0.06, nod: 0.1 * (w + p.reach), h1: t > 0.3 ? [20, -46] : p.reach > 0.4 && no < 0.5 ? [38, -58] : w > 0.4 ? [18, -80] : no > 0.5 ? [16, -50] : undefined, h2: t > 0.3 ? [14, -44] : undefined }); if (t >= 0.3) flask(ax - 18, 234, 0.82);
      lying(388, 268, 1.2, now, { c: '#6f5a7a', d: '#54435d', skin: '#94603d', hair: '#5a4a40', beard: '#5a4a40', face: -1 }); limb([[372, 272], [424, 268]], '#c9ced2', 3); limb([[424, 268], [436, 267]], '#c9a26a', 4);
    });
  };

  /** 两座山，中间一道黑的山谷。左边大卫，右边扫罗的营 */
  const over = ({ s, now, p }) => {
    const v = cam(p, now), D = p.dawn, st = p.stir; nightSky(v, now); if (D > 0.01) fade(D, () => { wash(SKIES.dawn); lens(v, 0.14, () => glow(190, 150, 190, 0.5)); lens(v, 0.28, () => ridge(190, 30, '#8a6f88', 0.011, 1)); lens(v, 0.45, () => ridge(200, 17, '#7a6280', 0.017, 4)); });
    lens(v, 0.8, () => poly([[-1600, 300], [60, 250], [200, 214], [330, 250], [1900, 300], [1900, 900], [-1600, 900]], mix('#1a1c3a', '#6b5570', D)));
    lens(v, 1, () => {
      poly([[-1600, 60], [-300, 110], [-40, 146], [96, 150], [118, 166], [140, 214], [176, 290], [190, 400], [190, 1200], [-1600, 1200]], mix('#2f2b45', '#8f6a5c', D)); poly([[96, 150], [118, 166], [140, 214], [176, 290], [190, 400], [120, 400], [104, 240]], mix('#24213a', '#75544c', D)); poly([[2000, 170], [560, 186], [290, 190], [268, 204], [250, 260], [232, 400], [232, 1200], [2000, 1200]], mix('#35304a', '#9a7460', D)); poly([[290, 190], [268, 204], [250, 260], [232, 400], [290, 400], [296, 260]], mix('#262239', '#7d5a4e', D)); rock(26, 152, 0.7, mix('#4a445e', '#a8826a', D), mix('#3a354e', '#86644f', D));
      const c = p.come, up = c < 0.98 && s < 3.1, sh = p.call, ax = lerp(-130, 42, c), dx = lerp(-100, 78, c), k = 0.62;
      person('abishai', ax, 150, { k, step: up ? now * 6 + 1 : null, h1: [18, -46], h2: [13, -44] }); flask(ax + 11, 142, 0.56); person('david', dx, 151, { k: k * 1.06, step: up ? now * 6 : null, lean: 0.08 * sh, nod: -0.05 * sh, h1: sh > 0.4 ? [16, -86] : [14, -46], h2: [-13, -58] }); spear(dx - 8, 152, 0.62, -0.05);
      // 营
      for (const x of [420, 520, 610]) embers(x, 190, now, 0.5); tent(500, 184, 0.6); tent(640, 184, 0.7);
      const rise = ramp(st, 0.15, 0.9), men = [[300, 'soldier'], [388, 'sold2'], [416, 'soldier'], [444, 'sold2'], [476, 'soldier'], [512, 'sold2'], [548, 'soldier'], [580, 'sold2']];
      men.forEach(([x, q], n) => { if (st < 0.15) lying(x, 193, 0.6, now, SL[n % 4]); else { const run = rise < 0.95 && s < 3.1; person(q, x + (run ? Math.sin(now * 4 + n) * 6 : 0), 191 + (n % 2) * 4, { k, face: -1, sit: 1 - rise, seat: 10, nod: rise > 0.9 ? 0.06 : 0.3, h1: n % 3 ? [16, -50] : [20, -70] }); if (n % 3 === 0 && rise > 0.8) { limb([[x - 12, 148], [x - 12, 132]], '#6b4530', 2); S.blaze(x - 12, 134, 7, 11, now); } } });
      if (st < 0.15) { lying(352, 194, 0.72, now, { c: '#7a2f4a', d: '#5c2137', hair: '#2a1c1a', beard: '#2a1c1a' }); lying(328, 202, 0.62, now, { c: '#6f5a7a', d: '#54435d', hair: '#5a4a40' }); } else {
        const kr = p.king ? 1 : ramp(rise, 0.6, 1) * 0.0; person('saul', 356, 194, { k, big: k * 1.2, face: -1, sit: 1 - Math.max(kr, 0), seat: 12, nod: 0.26 * p.down, lean: 0.06 * p.down, h1: p.down > 0.4 ? [24, -56 + Math.sin(now * 2) * 2] : kr > 0.5 ? [20, -56] : [18, -26], h2: p.down > 0.4 ? [16, -50] : undefined }); person('abner', 322, 196, { k, face: -1, sit: 1 - rise, seat: 10, lean: 0.06, h1: st > 0.5 && !p.king ? [18, -84] : [14, -48] }); }
    });
  };
  /** 大卫这边的山顶，天快亮 */
  const hand = ({ s, now, p }) => {
    const v = cam(p, now), late = p.up > 0.99 && p.give > 0.99 && p.z < 1.9; sky('dawn', v, now, { sun: null, hills: ['#7d6684', '#6b5676'], y: 214 }); fade(0.3, () => box(-1600, -900, 3600, 2200, '#1a2350')); if (late) S.above(196, 240, 0.8, now); lens(v, 1, () => { poly([[-1600, 200], [-200, 222], [300, 228], [390, 250], [470, 330], [560, 1200], [-1600, 1200]], '#8f6a5c'); poly([[300, 228], [390, 250], [470, 330], [560, 1200], [420, 1200], [360, 300]], '#75544c'); rock(60, 230, 1.1, '#a8826a', '#86644f'); bush(16, 232, 0.8, '#6f6a4c');
      const u = p.up, x = lerp(430, 300, u), y = lerp(330, 250, u), wk = s < 3.1 && u > 0.05 && u < 0.98, G = p.give, sx = lerp(224, 276, G); person('abishai', 142, 248, { h1: [18, -46], h2: [13, -44] }); flask(160, 234, 0.95);
      if (!late) person('youth', x, y, { face: -1, step: wk ? now * 6 : null, lean: 0.12 * (1 - u), nod: 0.12, h1: G > 0.4 ? [23, -60] : [lerp(18, 30, u), -58], h2: G > 0.4 ? [20, -48] : undefined }); person('david', 200, 250, { ...DV, nod: late ? -0.26 : 0.04, h1: late ? [20, -76] : [lerp(23, 40, G * (1 - ramp(G, 0.85, 1))), -60], h2: late ? [16, -72] : undefined }); if (!late) spear(sx, 254, 1, 0.02); });
  };

  return {
    walk: walkers(0), walkOut: walkers(1), inner, innerTalk: inner, innerNo: inner, innerTake: inner, over, overTalk: over, overLate: over, hand, handLate: hand,
    court({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.2, 2.8) + (p.z > 1.7 ? 1 : 0), q = cl(u), tk = Math.sin(now * 3) * 3; inHall(v, now); lens(v, 1, () => { oil(200, 176, 1.3, now); box(193, 178, 10, 58, '#5f3d2b', 1); spear(150, 246, 0.95); person('saul', 112, 244, { k: 1.1, sit: 1, seat: 26, lean: 0.12, h1: [20, -40], h2: [16, -38] }); const x = lerp(360, 246, q), w = q < 0.97 && s < 3; person('ziph2', x + 36, 247, { face: -1, step: w ? now * 6 + 1 : null, lean: 0.12, nod: 0.12 }); person('ziph', x, 250, { face: -1, step: w ? now * 6 : null, lean: 0.12, nod: 0.08, h1: [30, -60 + tk], h2: [16, -48] }); });
    },
    /** 山洞外：扫罗哭着，大卫手里一角衣服 */
    cave({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [250, 36, 17], hills: ['#b89a7a', '#a5845f'] }); lens(v, 1, () => { flat(218, '#cfa676'); poly([[-1600, 240], [-1600, -200], [-60, -120], [60, 10], [120, 110], [150, 240]], '#a07c5c'); poly([[-60, 240], [-50, 150], [-10, 116], [40, 130], [66, 180], [72, 240]], '#33252a'); person('david', 118, 250, { ...DV, h1: [30, -74], h2: [10, -44] }); poly([[142, 172], [158, 168], [164, 196], [154, 190], [146, 200]], '#7f58ac'); limb([[146, 200], [154, 190], [164, 196]], '#f0b451', 2); const sb = Math.sin(now * 3.4) * 0.03; person('saul', 282, 250, { k: 1.08, face: -1, lean: 0.14 + sb, nod: 0.42, h1: [16, -80], h2: [13, -76] }); for (const [q, x] of [['soldier', 352], ['sold2', 384], ['soldier', 414]]) { person(q, x, 246, { k: 0.9, face: -1 }); } dust(258, now, 0.12); });
    },
    /** 三千精兵下到旷野 */
    march({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 32, 18], hills: ['#b89a7a', '#a5845f'] }); lens(v, 0.7, () => poly([[-1600, 226], [-600, 60], [-260, 70], [-60, 170], [60, 226]], '#a5845f')); lens(v, 1, () => { flat(214, '#cfa676'); poly([[-1600, 222], [2000, 216], [2000, 270], [-1600, 278]], '#e0bd8c'); for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) { const x = -420 + ((n * 19 + r * 7 + now * 12) % 640); soldier(x, 224 + r * 9 - Math.abs(Math.sin(now * 6 + n + r)) * 1.6, 1.7 + r * 0.2, ['#8c3a34', '#5f6a78', '#7a6a4a'][(n + r) % 3], '#a0653f'); } for (let n = 0; n < 3; n++) banner(60 - n * 130, 232, 104, ['#7a2f4a', '#c98a3c', '#7a2f4a'][n], now); person('soldier', 246, 248, { step: now * 6, h1: [14, -50] }); person('sold2', 214, 244, { step: now * 6 + 1, h1: [14, -50] }); person('abner', 284, 250, { step: now * 6 + 2 }); person('saul', 326, 252, { k: 1.1, step: now * 6, lean: 0.08, h1: [24, -58] }); spear(352, 256 - Math.abs(Math.sin(now * 6)) * 2, 1, 0.06); dust(262, now, 0.2); });
    },
    /** 傍晚扎营；对面山上有人在看 */
    pitch({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [250, 140, 19], hills: ['#7d5a78', '#5f4668'] }); lens(v, 1, () => { flat(216, '#7a5650'); limb([[-1600, 236], [150, 240], [420, 224], [2000, 220]], '#a87c66', 12); for (const [x, k] of [[250, 0.62], [330, 0.7], [420, 0.62], [510, 0.72]]) tent(x, 226, k, 0.7); for (let n = 0; n < 46; n++) soldier(206 + (n % 23) * 17 + RN[n] * 8, 236 + Math.floor(n / 23) * 9, 1.15, ['#8c3a34', '#5f6a78', '#7a6a4a'][n % 3], '#6f4430'); S.blaze(292, 252, 9, 13, now); S.blaze(384, 250, 9, 13, now); banner(346, 226, 62, '#7a2f4a', now); poly([[-1600, 60], [-200, 90], [20, 150], [96, 176], [128, 230], [150, 1200], [-1600, 1200]], '#35263c'); person('david', 74, 172, { k: 0.8, sit: 1, seat: 13, lean: 0.3, nod: 0.05, h1: [28, -18], h2: [22, -16] }); rock(108, 182, 0.7, '#4a354e', '#3a2a40'); });
    },
    scout({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.2, 2.6); sky('night', v, now, { sun: [90, 44, 13], hills: ['#2c3158', '#232748'] }); lens(v, 1, () => { flat(214, '#3d3850'); poly([[-1600, 226], [-1600, 40], [-60, 30], [60, 120], [92, 226]], '#2f2b45'); embers(214, 254, now, 0.8); const x = lerp(400, 258, u); person('david', 158, 250, { ...DV, h1: [14, -50] }); person('abishai', 112, 247, {}); person('servant', x, 250, { face: -1, step: u < 0.97 ? now * 8 : null, lean: 0.12, nod: 0.12 + (s > 3 ? 0.18 * Math.max(0, Math.sin(now * 3)) : 0), h1: s > 2.6 ? [-20, -66] : [16, -52] }); person('hittite', 78, 246, {}); });
    },
    /** 山脊上：三个人往下看 */
    ridgeTop({ now, p }) {
      const v = cam(p, now), a = p.ask, w = p.vol; nightSky(v, now); lens(v, 0.9, () => { flat(224, '#2b2742'); camp(now, 340, 262, 0.5); }); lens(v, 1, () => { poly([[-1600, 150], [-100, 200], [120, 222], [176, 232], [206, 290], [230, 1200], [-1600, 1200]], '#4a4460'); rock(178, 238, 0.9, '#5f5874', '#4a4460'); const f = a > 0.5 ? -1 : 1; person('david', 138, 240, { ...DV, face: f, sit: 1, seat: 15, lean: 0.24 * (1 - a), nod: 0.04, h1: a > 0.5 ? [24, -56 + Math.sin(now * 2) * 2] : [32, -14], h2: a > 0.5 ? [-14, -30] : [26, -12] }); person('abishai', 76, 236, { sit: lerp(1, 0, w), seat: 14, lean: 0.1, nod: 0.02, h1: w > 0.5 ? [14, -58] : [22, -26] }); person('hittite', 34, 234, { sit: 1, seat: 14, nod: 0.16 + 0.1 * w, h1: [20, -26] }); });
    },
    rings({ now, p }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#2f3158']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.5, () => ridge(108, 22, '#232748', 0.012, 2)); lens(v, 1, () => { flat(104, '#2f2c46'); limb([[-1600, 128], [120, 118], [420, 140], [2000, 128]], '#3d3954', 9); camp(now, 200, 184, 1.02); }); if (p.deep > 0.02) S.above(200, 200, 0.75 * p.deep, now, '190,205,255');
    },
    descend({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 5.6); nightSky(v, now); lens(v, 0.9, () => { flat(224, '#2b2742'); camp(now, 400, 268, 0.6); }); lens(v, 1, () => { poly([[-1600, 60], [-40, 112], [130, 180], [300, 262], [330, 1200], [-1600, 1200]], '#4a4460'); const Y = (x) => (x < 130 ? lerp(112, 180, (x + 40) / 170) : lerp(180, 262, (x - 130) / 170)), d = lerp(140, 236, u), a = d - 44; rock(60, 158, 0.9, '#5f5874', '#4a4460'); bush(20, 142, 0.8, '#3a4048'); person('abishai', a, Y(a) + 4, { k: 0.92, step: now * 5 + 1, lean: -0.08, h1: [20, -50], h2: [-18, -52] }); person('david', d, Y(d) + 4, { k: 0.97, step: now * 5, lean: -0.08, nod: 0.12, h1: [22, -48], h2: [-20, -54] }); });
    },
    /** 从前在王宫里：他弹琴，矛朝他飞过来 */
    harp({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 2.4, 3.4); inHall(v, now); lens(v, 1, () => { oil(200, 176, 1.3, now); box(193, 178, 10, 58, '#5f3d2b', 1); const x = lerp(104, 330, u), y = lerp(127, 138, u); if (u < 0.02) spear(42, 128, 0.95, Math.PI / 2 - 0.02); else { limb([[x - 90, y + 1], [x - 20, y]], 'rgba(230,230,250,.2)', 6); spear(x - 60, y, 0.95, Math.PI / 2); } person('saul', 122, 248, { k: 1.1, lean: lerp(-0.1, 0.24, u), h1: u < 0.2 ? [-12, -111] : [36, -66], h2: [16, -52] }); box(376, 40, 400, 190, '#4a3a55');
        const dk = ramp(s, 2.6, 3.4); person('david', lerp(286, 268, dk), 250, { face: -1, sit: 1, seat: 20, lean: 0.62 * dk, nod: 0.12 + 0.2 * dk, h1: [24, -42 + Math.sin(now * 5) * 4 * (1 - dk)], h2: [18, -48] }); box(268, 230, 44, 7, '#7a5238', 2); for (const q of [274, 306]) limb([[q, 236], [q, 252]], '#5f3d2b', 4); put(lerp(256, 236, dk), lerp(222, 246, dk), 1, () => { limb([[-10, 0], [12, 0], [16, -38], [-16, -44], [-10, 0]], '#c98a3c', 4); for (let n = 0; n < 5; n++) limb([[-6 + n * 4, -1], [-10 + n * 5.4, -41 + n]], '#f4ead0', 0.9); }, -0.1 - dk * 0.7); });
    },
    /** 不久前的山路：有人伏在他脚前 */
    plea({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [118, 118, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => { flat(214, '#a87456'); poly([[-1600, 228], [2000, 224], [2000, 268], [-1600, 274]], '#d3a07a'); donkey(78, 240, 1.3, now, {}); person('abigail', 172, 252, { sit: 1, seat: 15, lean: 1.5, nod: 0.55, h1: [44, -5], h2: [38, -5] }); person('david', 264, 252, { ...DV, face: -1, nod: 0.26, h1: [13, -54] }); limb([[262, 206], [282, 230]], '#3d2822', 5); limb([[261, 205], [255, 199]], '#e8cf9a', 3.4); for (const [q, x] of [['man', 322], ['man2', 356], ['simeon', 390]]) person(q, x, 247, { face: -1 }); });
    },
    /** 有一天：山上，风，一支立着的矛 */
    ends({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: [110, 130, 22], hills: ['#6b3040', '#4f2436'] }); lens(v, 1, () => { poly([[-1600, 260], [-200, 236], [120, 200], [250, 192], [420, 216], [900, 250], [2000, 262], [2000, 1200], [-1600, 1200]], '#331a2a'); spear(236, 200, 0.9, 0.16); for (const [x, y, r] of [[120, 208, 0.7], [330, 208, -0.5], [60, 218, -0.9], [402, 220, 1.1]]) limb([[x, y], [x + Math.sin(r) * 58, y - Math.cos(r) * 58]], '#4a2a34', 3); for (let n = 0; n < 11; n++) { const x = -160 + ((n * 83 + now * 46) % 760); limb([[x, 190 + RN[n] * 60], [x + 34, 188 + RN[n] * 60]], 'rgba(255,200,150,.2)', 1.6); } for (let n = 0; n < 22; n++) { const x = -100 + n * 28; limb([[x, 232 + (n % 3) * 8], [x + 6 + Math.sin(now * 3 + n) * 3, 218 + (n % 3) * 8]], '#4a2a34', 2); } });
    },
    /** 扫罗头旁：只剩一个小洞 */
    hole({ now, p }) {
      const v = cam(p, now); nightSky(v, now); lens(v, 1, () => { flat(196, '#433d56'); glow(250, 210, 190, 0.42, '255,170,90'); oval(70, 254, 130, 15, '#5a3a4a'); limb([[-60, 258], [196, 258]], '#c9a04a', 1.6); oval(158, 248, 27, 9, '#c9b48a'); oval(158, 245, 20, 5, '#b39d72'); oval(232, 250, 14, 4.6, '#171328'); poly([[214, 249], [219, 241], [229, 243], [238, 239], [248, 243], [252, 250], [244, 246], [232, 245.4], [221, 246.4]], '#6f667e'); for (const [x, y] of [[208, 254], [250, 256], [258, 247], [214, 245]]) oval(x, y, 4, 2, '#6f667e'); oval(196, 254, 13, 3.4, '#37314a'); person('abner', 304, 254, { k: 1.1, face: -1, lean: 0.42, nod: 0.4, h1: [32, -62], h2: [12, -34] }); limb([[269, 190], [267, 168]], '#6b4530', 4); S.blaze(267, 170, 13, 22, now); });
    },
    /** 被人赶出自己的地方 */
    driven({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7); sky('dusk', v, now, { sun: [330, 130, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 0.8, () => { for (const [x, y, k] of [[-30, 218, 0.9], [30, 214, 1], [-90, 216, 1.05]]) S.house(x, y, k, 0.8); for (const x of [-60, 70]) S.palm(x, 222, 0.7, now); }); lens(v, 1, () => { flat(214, '#8f7a4c'); poly([[196, 214], [2000, 214], [2000, 1200], [230, 1200], [210, 260]], '#a87456'); for (let n = 0; n < 5; n++) rock(204 + n * 5, 222 + n * 12, 0.42, '#d8c8a8', '#b5a582'); const sk = Math.sin(now * 4) * 4; person('elder', 120, 248, { h1: [34, -74 + sk], lean: 0.1 }); person('man', 82, 250, { h1: [32, -80 - sk], lean: 0.1 }); person('brother2', 46, 246, { h1: [30, -70 + sk] }); person('david', lerp(222, 310, u), 251, { ...DV, step: now * 4.6, nod: 0.26, lean: 0.08, h1: [14, -44] }); dust(260, now, 0.12); });
    },
    /** 一只鹧鸪在前面跑，满山的矛在后面追 */
    hunt({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 17], hills: ['#b89a7a', '#a5845f'] }); lens(v, 1, () => { const Y = (x) => 222 + Math.sin(x * 0.011 + 1) * 20 - x * 0.08; const q = [[-1600, 1200]]; for (let x = -1600; x <= 2000; x += 24) q.push([x, 222 + Math.sin(x * 0.011 + 1) * 20 - cl(x, -400, 700) * 0.08]); q.push([2000, 1200]); poly(q, '#c7a26c'); for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = -270 + n * 18 + r * 8 + Math.sin(now * 2 + n) * 2; soldier(x, Y(x) + 3 + r * 9 - Math.abs(Math.sin(now * 7 + n + r)) * 2.4, 1.6, ['#8c3a34', '#5f6a78', '#7a6a4a'][(n + r) % 3], '#a0653f'); } person('soldier', 172, Y(172) + 12, { k: 0.72, step: now * 8, lean: 0.24, h1: [30, -62] }); person('saul', 212, Y(212) + 14, { k: 0.8, step: now * 8 + 1, lean: 0.24, h1: [34, -60] }); spear(196, Y(212) - 32, 0.6, 1.4);
        const bx = 322 + Math.sin(now * 1.3) * 8, h = Math.abs(Math.sin(now * 9)) * 3; put(bx, Y(bx) + 14 - h, 1.05, () => { limb([[-3, -5], [-6 + Math.sin(now * 14) * 5, 1 + h]], '#c2503a', 1.8); limb([[2, -5], [4 - Math.sin(now * 14) * 5, 1 + h]], '#c2503a', 1.8); poly([[-20, -15], [-8, -18], [-8, -8]], '#7a5a42'); oval(0, -12, 12, 8.4, '#a88a6a'); for (const q of [-5, 0, 5]) limb([[q, -15], [q - 2, -8]], '#5f4434', 1.6); oval(10, -21, 5.4, 5, '#a88a6a'); limb([[7, -23], [15, -21]], '#3d2822', 1.6); poly([[14, -22], [20, -19], [14, -18]], '#c2503a'); }); for (const [x, k] of [[372, 0.8], [440, 1]]) bush(x, Y(x) + 6, k, '#8a8a52'); dust(250, now, 0.18); });
    },
    /** 各走各的路 */
    part({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dawn', v, now, { sun: [200, lerp(196, 150, u), 22], hills: ['#a0788a', '#8c6a72'] }); lens(v, 1, () => { poly([[-1600, 90], [-300, 130], [60, 176], [140, 210], [176, 290], [190, 1200], [-1600, 1200]], '#8f6a5c'); poly([[2000, 150], [560, 184], [290, 196], [254, 230], [236, 300], [232, 1200], [2000, 1200]], '#9a7460'); poly([[140, 210], [176, 290], [190, 1200], [232, 1200], [236, 300], [254, 230], [200, 262]], '#6b4f58'); const Y = (x) => lerp(130, 176, cl((x + 300) / 360)), d = lerp(86, 8, u); person('david', d, Y(d) + 3, { k: 0.66, face: -1, step: now * 5 }); person('abishai', d + 32, Y(d + 32) + 4, { k: 0.62, face: -1, step: now * 5 + 1 }); const x = lerp(300, 362, u); for (let n = 0; n < 40; n++) soldier(x + 40 + (n % 20) * 15, 192 - (n % 20) * 0.6 + Math.floor(n / 20) * 8 - Math.abs(Math.sin(now * 5 + n)) * 1.4, 1.3, ['#8c3a34', '#5f6a78', '#7a6a4a'][n % 3], '#6f4430'); person('abner', x + 26, 196, { k: 0.62, step: now * 5 + 1 }); person('saul', x, 198, { k: 0.68, step: now * 4.6, nod: 0.24 }); limb([[x + 15, 200], [x + 17, 122]], '#7a4a2c', 2.6); poly([[x + 14, 124], [x + 17.4, 106], [x + 21, 124]], '#d5dade'); });
    },
    trail({ now, p }) {
      const v = cam(p, now), X = (x) => ((((x + now * 20) % 900) + 900) % 900) - 300; sky('dawn', v, now, { sun: [310, 120, 21], hills: ['#a0788a', '#8c6a72'] }); lens(v, 1, () => { flat(216, '#a87e62'); poly([[-1600, 234], [2000, 230], [2000, 266], [-1600, 272]], '#c99c7a'); for (let n = 0; n < 6; n++) rock(X(n * 150), 226, 0.6 + RN[n] * 0.7, '#94705e', '#785848'); person('david', 176, 252, { ...DV, face: -1, step: now * 4.6, nod: 0.2, lean: 0.04, h1: [13, -44] }); person('abishai', 240, 249, { face: -1, step: now * 4.6 + 1.2, nod: 0.06 }); person('hittite', 286, 247, { k: 0.96, face: -1, step: now * 4.6 + 2.4 }); dust(262, now, 0.14); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
