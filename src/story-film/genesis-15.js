// 《创世记》第 15 章，「讲成故事」的写法：一个没有孩子的老人，数过羊的人替他数羊，上帝叫他数星星；他守着一条没有人走的路，天黑以后，火从路上走过去。
// 上帝不画，只有 above 的光；牲畜只画成石头上盖着的两排，不画血。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const CAMP = { cx: 200, cy: 150, z: 1.1, god: 0, shut: 0, back: 0 };
const PATH = { cx: 200, cy: 170, z: 1.05, t: 0, birds: 0, chase: 0, put: 1 };
const FIRE = { cx: 200, cy: 180, z: 1.1, u: -0.2 };
const SLEEP = { cx: 200, cy: 170, z: 1.2, dark: 0, voice: 0 };
const START = {
  camp: CAMP, campLate: { ...CAMP, back: 1 },
  tent: { cx: 200, cy: 165, z: 1.2, god: 0, hands: 0, out: 0 },
  raid: { cx: 200, cy: 160, z: 1.1 },
  stars: { cx: 200, cy: 150, z: 1.2, n: 0, god: 0, rest: 0 },
  tentRise: { cx: 190, cy: 160, z: 1.2 },
  land: { cx: 200, cy: 150, z: 1.1, god: 0, ring: 0, wind: 0 },
  trek: { cx: 200, cy: 160, z: 1.2 },
  path: PATH, fire: FIRE,
  sleep: SLEEP, sleepLate: { ...SLEEP, dark: 0.75 },
  toil: { cx: 200, cy: 165, z: 1.2 },
  leave: { cx: 200, cy: 165, z: 1.15 },
  rest: { cx: 200, cy: 160, z: 1.1 },
  gens: { cx: 200, cy: 150, z: 1.1 },
  towns: { cx: 200, cy: 150, z: 1.1 },
  sarai: { cx: 200, cy: 165, z: 1.2, pass: 0, look: 0 },
};
export const BEATS = chain(START, [
  ['打完仗回来', 'camp', 6, { cx: 186, cy: 150, z: 0.86 }],
  ['追上四个王', 'raid', 7, { cx: 214, cy: 160, z: 1.25 }],
  ['以利以谢在数羊', 'camp', 7, { cx: 330, cy: 190, z: 1.65 }],
  ['只铺着两张席子', 'tent', 6, { cx: 214, cy: 172, z: 1.2 }],
  ['有话临到他', 'tent', 7, { god: 1, cx: 190, cy: 150, z: 1.05 }],
  ['我是你的盾牌', 'tent', 6, { cx: 160, cy: 168, z: 1.8 }],
  ['望了望外面那一大群羊', 'camp', 6, { god: 0.4, cx: 230, cy: 176, z: 1.2 }],
  ['主耶和华啊，你能给我什么呢', 'camp', 6, { god: 0.7, cx: 170, cy: 168, z: 1.9 }],
  ['数完了最后一只', 'camp', 6, { god: 0, shut: 1, cx: 300, cy: 196, z: 2 }],
  ['把话说得更直了', 'tent', 6, { god: 0.8, hands: 1, cx: 168, cy: 176, z: 1.7 }],
  ['很多年', 'tent', 5, { god: 0.5, cx: 236, cy: 184, z: 1.25 }],
  ['这个人不会继承', 'tent', 7, { god: 1, hands: 0, cx: 180, cy: 146, z: 1 }],
  ['亚伯兰撑着膝盖站起来', 'tentRise', 6, { cx: 176, cy: 170, z: 1.7 }],
  ['领到了帐篷外面', 'stars', 7, { god: 1, cx: 200, cy: 110, z: 0.95 }],
  ['那天夜里没有月亮', 'stars', 8, { god: 0, n: 9, cx: 212, cy: 116, z: 1.45 }],
  ['数着数着，他乱了', 'stars', 7, { n: 40, cx: 206, cy: -20, z: 1.05 }],
  ['你的后代也要这样', 'stars', 7, { n: 60, god: 0.7, cx: 200, cy: 60, z: 0.72 }],
  ['亚伯兰信了', 'stars', 6, { god: 0.3, rest: 1, cx: 204, cy: 158, z: 2.1 }],
  ['他在外面站到脖子都酸了', 'stars', 7, { god: 0, cx: 200, cy: 90, z: 0.62 }],
  ['这一回，说的是他脚下的地', 'land', 7, { god: 1, cx: 210, cy: 150, z: 0.85 }],
  ['用手杖在地上画了一个圈', 'land', 6, { god: 0.4, ring: 1, cx: 200, cy: 196, z: 1.7 }],
  ['走到哪里都是客人', 'land', 6, { god: 0, cx: 150, cy: 160, z: 1 }],
  ['风一吹，沙子把那个圈盖住了', 'land', 7, { ring: 0, wind: 1, cx: 206, cy: 196, z: 1.9 }],
  ['我凭什么知道我会得到这地', 'land', 6, { wind: 0, god: 0.7, cx: 200, cy: 156, z: 1.35 }],
  ['走上山坡', 'trek', 8, { cx: 200, cy: 156, z: 1 }],
  ['他把牲畜从中间劈开', 'path', 7, { put: 0.99, cx: 200, cy: 176, z: 1.1 }],
  ['中间空出了一条路', 'path', 6, { put: 1, cx: 200, cy: 192, z: 1.6 }],
  ['亚伯兰退到旁边', 'path', 7, { t: 1, cx: 262, cy: 172, z: 1.15 }],
  ['来的是几只大鸟', 'path', 7, { t: 1.4, birds: 1, cx: 190, cy: 120, z: 0.95 }],
  ['抓起手杖冲过去', 'path', 7, { t: 1.7, chase: 1, cx: 196, cy: 166, z: 1.45 }],
  ['守着一条没有人走的路', 'path', 6, { t: 2.2, chase: 0, birds: 0, cx: 220, cy: 160, z: 0.85 }],
  ['沉沉地睡着了', 'sleep', 7, { cx: 200, cy: 184, z: 1.5 }],
  ['可怕的大黑暗落在', 'sleep', 7, { dark: 1, cx: 200, cy: 150, z: 0.95 }],
  ['他又听见了那个声音', 'sleep', 6, { voice: 1, cx: 190, cy: 176, z: 1.7 }],
  ['给那里的人作奴隶', 'toil', 8, { cx: 216, cy: 176, z: 1.45 }],
  ['一代，又一代', 'toil', 7, { cx: 180, cy: 136, z: 0.85 }],
  ['他一个也还没有抱过', 'sleepLate', 6, { voice: 0.4, cx: 176, cy: 186, z: 2.1 }],
  ['带着大批财物出来', 'leave', 8, { cx: 176, cy: 176, z: 1.3 }],
  ['到很老的时候才被埋葬', 'rest', 7, { cx: 196, cy: 168, z: 1.3 }],
  ['到第四代，他们要回到这里来', 'gens', 8, { cx: 216, cy: 150, z: 1 }],
  ['为什么要这么久', 'sleepLate', 6, { dark: 0.5, voice: 1, cx: 210, cy: 150, z: 1.05 }],
  ['太阳落了，天全黑了', 'fire', 7, { u: 0.04, cx: 220, cy: 172, z: 1.25 }],
  ['是「一个冒烟的炉子', 'fire', 7, { u: 0.3, cx: 200, cy: 176, z: 2.2 }],
  ['它们走上了那条路', 'fire', 8, { u: 0.62, cx: 222, cy: 176, z: 1.2 }],
  ['照到了亚伯兰身上', 'fire', 6, { u: 0.78, cx: 312, cy: 184, z: 1.6 }],
  ['走过去的，只有火', 'fire', 7, { u: 1.02, cx: 226, cy: 160, z: 0.85 }],
  ['就在那一天，上帝和亚伯兰立了约', 'towns', 8, { cx: 216, cy: 150, z: 0.95 }],
  ['可是那时候，这片地上住着十族人', 'towns', 7, { cx: 262, cy: 196, z: 1.6 }],
  ['火过去了', 'campLate', 7, { cx: 200, cy: 130, z: 0.95 }],
  ['撒莱醒着', 'sarai', 6, { cx: 172, cy: 176, z: 1.5 }],
  ['一个年轻的埃及使女', 'sarai', 8, { pass: 1, look: 1, cx: 216, cy: 164, z: 1.2 }],
]);

const MORE = { eliezer: { ...FOLK.man, cloth: '#8a6f9a', top: '#8a6f9a', shade: '#6b5479', sash: '#e0c07a', wrap: '#dccfe0', band: '#6b5479', hair: '#4a3a34', beard: '#4a3a34' } };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, sheep, donkey, blaze, oil, tent, dust, ridge, above, staff, palm, wash } = S;
  /** 天色从一种化到另一种：t 是第几种（可带小数） */
  const skies = (list, t, v, now) => { const i = Math.min(list.length - 1, Math.floor(t)), f = t - i; sky(list[i][0], v, now, list[i][1]); if (f > 0.02 && list[i + 1]) fade(f, () => sky(list[i + 1][0], v, now, list[i + 1][1])); };
  const mix = (a, b, d) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], cl(d)))).join(',')})`;
  /** 满天的星，比 sky 里的多，还有一条银河 */
  const heaven = (v, now, d = 0.5) => lens(v, d, () => {
    for (let n = 0; n < 12; n++) { g.save(); g.translate(-190 + n * 72, 70 - n * 30); g.rotate(-0.4); g.scale(1, 0.4); glow(0, 0, 105, 0.13, '180,190,240'); g.restore(); }
    for (let n = 0; n < 300; n++) { const x = -420 + RN[n] * 1240, y = -330 + RN[n + 300] * 545, r = 0.6 + RN[(n * 7) % 600] * 1.3; oval(x, y, r, r, `rgba(240,238,255,${0.5 + 0.35 * Math.sin(now * 1.3 + n)})`); }
    for (let n = 0; n < 90; n++) { const u = RN[n + 100], x = -190 + u * 800 + (RN[n + 200] - 0.5) * 60, y = 70 - u * 332 + (RN[n + 400] - 0.5) * 60; oval(x, y, 0.8, 0.8, 'rgba(230,232,255,.55)'); }
  });
  /** 牵来的母牛，头朝右 */
  const cow = (x, y, k, now, go = 1) => put(x, y, k, () => { [-25, -17, 16, 24].forEach((u, i) => { const q = go ? Math.sin(now * 5 + (i % 2 ? Math.PI : 0)) * 6 : 0; limb([[u, -26], [u + q * 0.4, -13], [u + q, -1]], i % 2 ? '#8f4f34' : '#743e2a', 6.4); }); oval(0, -37, 32, 14.5, '#8f4f34'); poly([[-31, -46], [28, -48], [30, -34], [-31, -32]], '#8f4f34'); oval(-9, -37, 9, 7, '#e6d2b4'); limb([[27, -44], [41, -52]], '#8f4f34', 13); limb([[42, -52], [52, -45]], '#743e2a', 9); limb([[39, -59], [35, -67]], '#ecdcc0', 2.6); limb([[44, -59], [48, -67]], '#ecdcc0', 2.6); limb([[36, -55], [29, -54]], '#743e2a', 4); limb([[-31, -44], [-37, -34], [-36, -18 + Math.sin(now * 2) * 2]], '#743e2a', 2.6); }, 0, 1);
  /** 大鸟：展开的翅膀一扇一扇 */
  const hawk = (x, y, k, t) => put(x, y, k, () => { const w = Math.sin(t) * 9; poly([[0, -3], [-14, -10 - w], [-34, -3 - w * 1.2], [-15, 0], [0, 4]], '#2f2430'); poly([[0, -3], [14, -10 - w], [34, -3 - w * 1.2], [15, 0], [0, 4]], '#3b2c38'); oval(0, 1, 5, 8, '#2f2430'); oval(0, -7, 3.4, 3.6, '#e0d0b8'); poly([[-4, 7], [4, 7], [6, 15], [-6, 15]], '#2f2430'); });

  /** 山坡上那条路：两排石头台子从远到近，中间空着。T 0 清早 → 1 中午 → 2 太阳快落 → 3 全黑 */
  const at = (t) => { const q = cl(t, -0.12, 1.3); return { y: lerp(160, 262, q * (0.55 + 0.45 * q)), gap: lerp(20, 122, q * (0.6 + 0.4 * q)), k: lerp(0.36, 1.3, q * (0.55 + 0.45 * q)) }; };
  const ROW = [[0.08, '#8f4f34', 1.15], [0.42, '#5f5148', 0.95], [0.74, '#e9dfc9', 1], [1.0, null, 1]];
  const slab = (x, y, k, c, w, side, dim, warm) => put(x, y, k, () => {
    const tone = (a) => mix(mix2(a, [34, 32, 62], dim), [255, 176, 92], warm * 0.45);
    oval(0, 3, 32 * w, 6, 'rgba(40,26,34,.24)'); poly([[-30 * w, 0], [-27 * w, -13], [27 * w, -14], [31 * w, 0]], tone([158, 136, 112])); poly([[-27 * w, -13], [-22 * w, -18], [23 * w, -18], [27 * w, -14]], tone([190, 168, 140]));
    if (c) { const q = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); g.beginPath(); g.moveTo(-22 * w, -16); g.quadraticCurveTo(-23 * w, -33, -5 * w, -34); g.quadraticCurveTo(17 * w, -35, 22 * w, -16); g.closePath(); g.fillStyle = tone(q); g.fill(); limb([[-15 * w, -26], [-9 * w, -18]], tone(q.map((z) => z * 0.8)), 2); limb([[2 * w, -31], [5 * w, -18]], tone(q.map((z) => z * 0.8)), 2); limb([[14 * w, -27], [15 * w, -18]], tone(q.map((z) => z * 0.8)), 2); } else { oval(0, -21, 11, 5.4, tone([168, 164, 180])); poly([[-9, -22], [-19, -18], [-9, -18]], tone([120, 116, 136])); oval(10, -23, 4, 3.6, tone([168, 164, 180])); }
  }, 0, side);
  const mix2 = (a, b, d) => a.map((q, i) => lerp(q, b[i], cl(d)));
  const hillside = (v, now, T, u = -9) => {
    skies([['dawn', { hills: ['#a8839a', '#8e6d84'], y: 160 }], ['noon', { hills: ['#c4aa94', '#ad9079'], y: 160 }], ['dusk', { hills: ['#7a5078', '#654166'], y: 160 }], ['night', { hills: ['#232a56', '#1d2247'], y: 160 }]], cl(T, 0, 3), v, now);
    // 一个太阳从左边升起，走到右边落下
    if (T < 2.6) lens(v, 0.14, () => { const a = lerp(Math.PI * 0.97, 0.02, cl(T / 2.5)), x = 200 + Math.cos(a) * 150, y = 150 - Math.sin(a) * 126; glow(x, y, 120, 0.55, '255,226,160'); oval(x, y, 18, 18, '#ffeebd'); });
    lens(v, 0.28, () => ridge(150, 30, mix(T < 2 ? [168, 131, 154] : [122, 80, 120], T < 2 ? [122, 80, 120] : [35, 42, 86], T < 2 ? T / 2 : T - 2), 0.011, 1)); lens(v, 0.45, () => ridge(160, 17, mix(T < 2 ? [142, 109, 132] : [101, 65, 102], T < 2 ? [101, 65, 102] : [29, 34, 71], T < 2 ? T / 2 : T - 2), 0.017, 4));
    const lo = [[176, 128, 98], [206, 170, 118], [150, 96, 78], [44, 44, 78]], hi = [[204, 160, 124], [230, 202, 152], [190, 128, 96], [66, 64, 100]], i = Math.min(2, Math.floor(T)), f = T - i, G = (l) => mix(l[i], l[i + 1], f), dim = cl(T - 2) * 0.72;
    lens(v, 1, () => {
      poly([[-1500, 900], [-1500, 170], [-300, 162], [60, 154], [200, 152], [340, 154], [700, 162], [1900, 170], [1900, 900]], G(lo)); poly([[187, 153], [213, 153], [262, 200], [350, 330], [420, 900], [-20, 900], [50, 330], [138, 200]], G(hi));
      for (let n = 0; n < 34; n++) { const x = -360 + RN[n] * 1120, y = 176 + RN[n + 44] * 120; if (Math.abs(x - 200) < 150) continue; oval(x, y, 9, 2.2, 'rgba(50,30,40,.16)'); } bush(20, 178, 0.6, mix([120, 130, 84], [40, 50, 80], dim * 1.3)); bush(404, 176, 0.7, mix([120, 130, 84], [40, 50, 80], dim * 1.3)); bush(-90, 214, 1, mix([120, 130, 84], [40, 50, 80], dim * 1.3)); bush(520, 220, 1.1, mix([120, 130, 84], [40, 50, 80], dim * 1.3));
      if (u > -9) { const q = at(u); g.save(); g.translate(200, q.y); g.scale(1, 0.42); glow(0, 0, 200 * q.k + 40, 0.8 * ramp(u, -0.12, 0.05), '255,160,80'); g.restore(); }
    });
    return dim;
  };
  const rows = (dim, u, a = 0, b = 9) => { for (const [t, c, w] of ROW) { if (t < a || t >= b) continue; const q = at(t), warm = u > -9 ? cl(1 - Math.abs(t - u) * 2.6) : 0; for (const d of [-1, 1]) slab(200 + d * (q.gap + 30 * q.k), q.y, q.k, c, w, d, dim, warm); } };
  /** 冒烟的炉子和火把：没有人拿着，自己往前走 */
  const oven = (u, now) => { const q = at(u), a = ramp(u, -0.14, -0.02); fade(a, () => {
    for (let n = 0; n < 9; n++) { const t = (((now * 0.24 + n / 9) % 1) + 1) % 1; oval(200 - 13 * q.k + Math.sin(t * 5 + n) * 9 * q.k + t * 20 * q.k, q.y - (46 + t * 92) * q.k, (7 + t * 18) * q.k, (5 + t * 13) * q.k, `rgba(196,178,190,${0.34 * (1 - t)})`); }
    put(200 - 13 * q.k, q.y + Math.sin(now * 2) * 1.2, q.k, () => { glow(0, -24, 92, 0.75, '255,150,70'); oval(0, 1, 22, 4, 'rgba(20,10,20,.4)'); poly([[-19, 0], [-20, -22], [-13, -42], [13, -42], [20, -22], [19, 0]], '#a4593a'); poly([[6, 0], [9, -24], [8, -42], [13, -42], [20, -22], [19, 0]], '#7f4029'); oval(0, -42, 13, 3.8, '#ffcf7a'); poly([[-9, 0], [-9, -13], [-4, -20], [4, -20], [9, -13], [9, 0]], '#ffd98c'); limb([[-19, -28], [19, -28]], '#c97a4e', 2); });
    blaze(200 - 13 * q.k, q.y - 41 * q.k, 18 * q.k, 15 * q.k, now, 1); put(200 + 21 * q.k, q.y - 12 * q.k + Math.sin(now * 2.4) * 2, q.k, () => { limb([[0, 0], [2, -38]], '#6b432c', 5); limb([[-3, -36], [7, -36]], '#c98a4a', 5); }); blaze(200 + 23 * q.k, q.y - 49 * q.k + Math.sin(now * 2.4) * 2, 15 * q.k, 34 * q.k, now + 3, 1);
  }); };

  const pen = (now, shut) => {
    // 石头羊圈：后墙、羊、前墙、木门
    const wall = (x0, x1, y, h) => { for (let r = 0; r < 2; r++) for (let x = x0; x < x1; x += 17) box(x + r * 7, y - h + r * (h / 2), 15, h / 2 - 1, (Math.round(x) + r) % 3 ? '#55567a' : '#666788', 3); };
    wall(276, 640, 206, 16); for (let n = 0; n < 15; n++) sheep(300 + (n % 8) * 34 + (n > 7 ? 16 : 0), 218 + (n > 7 ? 13 : 0), 0.82, now + n, n % 4 ? '#c9c6d8' : '#a9a6c0', n % 3 ? 1 : -1, n % 2 ? 0.8 : 0); wall(300, 640, 250, 17);
    const w = lerp(-1.1, 0, shut); put(268, 250, 1, () => { limb([[0, 0], [0, -27]], '#8a6446', 4); limb([[34, 0], [34, -27]], '#8a6446', 4); for (const y of [-7, -20]) limb([[0, y], [32 * Math.cos(w), y + 14 * Math.sin(-w)]], '#b98d5a', 3.4); limb([[4, -5], [30 * Math.cos(w), -21 + 14 * Math.sin(-w)]], '#b98d5a', 2.6); });
  };
  /** 帐篷里面：布顶、木柱、灯 */
  const inside = (v, now, lit = 1) => {
    wash(['#241a24', '#4a3436', '#6d4a3c']); lens(v, 0.8, () => { for (let n = 0; n < 13; n++) { const x = -330 + n * 82; poly([[x, 214], [x + 41, 214], [x + 41 + (200 - x) * 0.1, 40], [200, -10], [x + (200 - x) * 0.1, 44]], n % 2 ? 'rgba(20,12,20,.22)' : 'rgba(226,170,110,.07)'); } limb([[-20, 214], [-20, -80]], '#7a5438', 7); limb([[420, 214], [420, -80]], '#7a5438', 7); glow(200, 180, 230, 0.4 * lit, '255,180,100'); });
  };
  const rug = () => { flat(216, '#5b3d34'); poly([[30, 228], [370, 228], [420, 272], [-20, 272]], '#8f4a42'); for (let n = 0; n < 9; n++) limb([[44 + n * 39, 230], [2 + n * 49, 270]], '#d9a868', 1.8); };

  return {
    /** 夜里的营地：帐篷、羊圈，以利以谢数羊 */
    camp({ s, now, p, B }) {
      const v = cam(p, now), back = p.back > 0.5; sky('night', v, now, { hills: ['#262d5a', '#20264c'], y: 190 }); heaven(v, now, 0.3);
      lens(v, 0.75, () => { tent(330, 204, 0.75, 0.25, '#38314a', '#2b263c'); tent(470, 208, 0.9, 0, '#38314a', '#2b263c'); });
      lens(v, 1, () => {
        flat(212, '#3d3d63'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 232 + RN[n + 40] * 90, 11, 2.4, 'rgba(16,14,40,.22)');
        tent(56, 236, 1.95, 0.85); pen(now, back ? 1 : p.shut);
        if (back) { const u = cl(s / 6.4), x = lerp(300, 158, u); person('abraham', x, 250, { face: -1, step: u < 1 ? now * 5 : null, nod: -0.14, k: 0.95, h1: [24, -52] }); staff(x - 23, 250, 62); }
        else { person('abraham', 168, 246, { k: 0.95, nod: p.god > 0.5 ? -0.3 : 0.04, h1: p.god > 0.55 ? [24, -58] : undefined, h2: p.god > 0.55 ? [20, -52] : undefined }); const c = p.shut > 0.5; person('eliezer', 244, 252, { k: 0.92, lean: c ? 0.24 : 0.06, nod: 0.12, h1: c ? [25, -30] : [30, -62 + Math.sin(now * 3) * 4] }); if (!c) staff(238, 252, 66, 1); }
        above(168, 232, p.god, now);
      });
    },
    /** 那一夜的追赶：几支火把，人跑过山坡 */
    raid({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 34, 14], hills: ['#262d5a', '#20264c'], y: 190 });
      lens(v, 0.8, () => { for (let n = 0; n < 7; n++) { const x = 300 + n * 34 + now * 3; tent(x + 60, 212 + (n % 2) * 5, 0.34, 0.5, '#54405a', '#3f3048'); } });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 200], [-60, 206], [220, 230], [460, 222], [1900, 210], [1900, 900]], '#3a3a60'); const Y = (x) => 222 + (x - 60) * 0.09; const run = (w, x, o, k = 0.85) => { const st = now * 9 + o; person(w, x, Y(x) + 18, { k, step: st, lean: 0.26, h1: [34, -74] }); limb([[x + 34 * k, Y(x) + 18 - 74 * k], [x + 37 * k, Y(x) + 18 - 98 * k]], '#6b432c', 3); blaze(x + 37 * k, Y(x) + 18 - 98 * k, 9, 17, now + o); };
        run('servant', 40, 1); run('man2', 104, 2.2); run('eliezer', 160, 3.4); person('abraham', 236, Y(236) + 20, { step: now * 9, lean: 0.24, h1: [36, -60] }); limb([[262, Y(236) + 6], [280, Y(236) - 86]], '#8a5a34', 3.4); run('servant', -30, 5); dust(256, now, 0.12, '170,170,210'); });
    },
    /** 帐篷里：一个老人，一盏灯，对面一张空的小垫子 */
    tent({ now, p }) {
      const v = cam(p, now); inside(v, now); lens(v, 1, () => { rug(); g.save(); g.translate(278, 246); g.scale(1, 0.3); g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fillStyle = '#d9bd8a'; g.fill(); g.beginPath(); g.arc(0, 0, 25, 0, TAU); g.fillStyle = '#c4a26c'; g.fill(); g.restore();
        S.jar(336, 236, 0.9); S.jar(362, 240, 0.7, '#a86038'); above(150, 232, p.god, now); const H = p.hands; person('abraham', 142, 246, { sit: 1, seat: 11, legs: 'cross', nod: lerp(0.24, -0.26, cl(p.god * 1.2)), h1: [lerp(20, 34, H), lerp(-20, -36, H)], h2: [lerp(14, 28, H), lerp(-18, -32, H)] }); oil(212, 240, 1.25, now); });
    },
    /** 他撑着膝盖站起来，站到一半歇一口气 */
    tentRise({ now, p, s }) {
      const v = cam(p, now), u = 0.62 * ramp(s, 0.3, 1.8) + 0.38 * ramp(s, 3.4, 5), q = Math.sin(now * 3) * 0.02 * (1 - ramp(s, 4, 5)); inside(v, now); lens(v, 1, () => { rug(); S.jar(336, 236, 0.9); S.jar(362, 240, 0.7, '#a86038'); person('abraham', 160, 246, { sit: 1 - u, seat: 20, lean: 0.62 * Math.sin(Math.PI * cl(u * 0.86 + 0.06)) + q, nod: 0.24 * (1 - ramp(s, 3.6, 5)), h1: [lerp(24, 18, u), lerp(-26, -40, u)], h2: [lerp(20, 10, u), lerp(-24, -38, u)] }); oil(232, 240, 1.25, now); });
    },
    /** 帐篷外的夜空：他一颗一颗指着数 */
    stars({ now, p }) {
      const v = cam(p, now); wash(['#090c28', '#121a44', '#2a3166', '#454a80'], -260, 230); heaven(v, now, 0.5);
      lens(v, 0.5, () => { for (let n = 0; n < 60; n++) { const a = cl(p.n - n); if (a <= 0) continue; const c = n % 9, r = Math.floor(n / 9), x = 232 + c * 15 - r * 26 + (RN[n + 30] - 0.5) * 13, y = 44 - c * 8 - r * 27 + (RN[n + 90] - 0.5) * 16, w = 0.85 + 0.15 * Math.sin(now * 2 + n); if (n < 12) glow(x, y, 11, 0.55 * a, '255,226,160'); for (const [u, q] of [[5, 0], [0, 5]]) limb([[x - u * w, y - q * w], [x + u * w, y + q * w]], `rgba(255,232,176,${0.7 * a})`, 1); oval(x, y, 2.1, 2.1, `rgba(255,240,206,${a})`); } });
      lens(v, 0.8, () => { ridge(226, 16, '#1c2148', 0.012, 2); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 246], [-40, 246], [120, 232], [260, 232], [460, 246], [1900, 246], [1900, 900]], '#2c2f5a'); tent(28, 248, 1.25, 0.7, '#2e2a42', '#231f35'); above(200, 232, p.god, now, '236,226,255'); const c = 1 - p.rest, q = Math.sin(now * 2.2) * 4 * c; person('abraham', 196, 240, { nod: -0.5, lean: -0.08, h1: [lerp(4, 24, c) + q, lerp(-62, -112, c) - q * 0.4], h2: p.rest > 0.5 ? [9, -58] : undefined }); });
    },
    /** 高处看这片地：他用手杖画一个圈，风把它盖住 */
    land({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [318, 112, 19], hills: ['#a88aa0', '#8f7590'], y: 176 });
      lens(v, 0.6, () => { flat(182, '#b7a27c'); poly([[-400, 206], [-60, 196], [180, 204], [420, 192], [900, 206], [900, 214], [420, 200], [180, 212], [-60, 204], [-400, 214]], '#8fb0c0'); for (let n = 0; n < 18; n++) bush(-260 + n * 52, 192 + RN[n] * 22, 0.34, '#7f8f5e'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 240], [-200, 236], [60, 218], [300, 224], [480, 244], [1900, 250], [1900, 900]], '#c29a68'); poly([[-1500, 900], [-1500, 264], [-60, 258], [200, 246], [420, 262], [1900, 270], [1900, 900]], '#ad8455'); tent(40, 224, 0.8, 0, '#5a464c', '#43343c'); tent(-50, 230, 0.6, 0, '#5a464c', '#43343c'); rock(330, 238, 0.7); bush(382, 246, 0.8, '#7f8a58'); above(190, 236, p.god, now); for (let n = 0; n < 16; n++) oval(70 + RN[n] * 260, 246 + RN[n + 20] * 14, 3, 1.3, '#8f6a42');
        const k = p.ring, w = p.wind, a = -2.6 + TAU * k * 0.999; if (k > 0.02) { g.save(); g.translate(184, 247); g.scale(1, 0.24); g.beginPath(); g.arc(0, 0, 46, -2.6, w > 0.02 ? -2.6 + TAU : a); g.strokeStyle = `rgba(104,70,42,${cl(k * 1.4)})`; g.lineWidth = 4.5; g.stroke(); g.restore(); }
        const tip = w < 0.02 && k > 0.02 && k < 0.97 ? [184 + Math.cos(a) * 46, 247 + Math.sin(a) * 11] : [214, 250], hd = [lerp(24, (tip[0] - 184) * 0.55, tip[0] === 214 ? 0 : 1), -50]; person('abraham', 184, 247, { lean: 0.06, nod: p.god > 0.5 ? -0.3 : 0.3, face: 1, h1: hd }); limb([[184 + hd[0] * 0.98, 247 + hd[1] - 22], [184 + hd[0], 247 + hd[1]], tip], '#8a5a34', 3.4);
        if (w > 0.02) for (let n = 0; n < 32; n++) { const t = (((now * (0.22 + (n % 5) * 0.03) + RN[n % 40]) % 1) + 1) % 1; oval(90 + t * 220, 250 - (n % 7) * 3 + Math.sin(now * 3 + n) * 2, 2.6, 1.1, `rgba(232,200,150,${w * Math.sin(Math.PI * t)})`); } });
    },
    /** 清早牵着牲畜上山坡 */
    trek({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [86, 34, 17], hills: ['#a5a08e', '#8e8a74'], y: 176 });
      lens(v, 1, () => { const Y = (x) => 262 - (x + 60) * 0.13; poly([[-1500, 900], [-1500, Y(-1500)], [1900, Y(1900)], [1900, 900]], '#c9a86e'); poly([[-1500, 900], [-1500, Y(-1500) + 26], [1900, Y(1900) + 26], [1900, 900]], '#b48f58'); for (let n = 0; n < 9; n++) { const x = -260 + n * 100; bush(x, Y(x) + 2, 0.5 + RN[n] * 0.4, '#8a975e'); }
        const X = 60 + cl(s / 8) * 54, st = now * 5; sheep(X - 90, Y(X - 90) + 14, 1.15, now, '#efe6d2'); sheep(X - 36, Y(X - 36) + 14, 1.1, now + 2, '#6d5a4e'); for (const u of [0, 5]) limb([[X - 19 + u, Y(X - 36) - 12], [X - 23 + u, Y(X - 36) - 22]], '#e6d8bc', 2.2); cow(X + 48, Y(X + 48) + 14, 1.12, now); const ax = X + 158, ay = Y(ax) + 14; limb([[X + 106, Y(X + 48) - 38], [ax - 24, ay - 34], [ax + 6, ay - 46]], '#e0c08a', 1.8); person('abraham', ax, ay, { step: st, lean: 0.12, h1: [26, -56], h2: [-14, -48] }); staff(ax + 26, ay + 1, 72); const bx = ax - 16, by = ay - 34; box(bx - 13, by - 6, 24, 15, '#a87a44', 4); limb([[bx - 13, by - 6], [bx + 11, by - 6]], '#d9b070', 2.4); oval(bx - 6, by - 9, 5, 4.4, '#b7b2c4'); oval(bx + 4, by - 9, 5, 4.2, '#dcd6dc'); oval(bx - 2, by - 13, 2.8, 2.8, '#b7b2c4'); oval(bx + 8, by - 13, 2.6, 2.6, '#dcd6dc'); });
    },
    /** 两排石头，中间一条空路；他等着，赶鸟 */
    path({ now, p, B }) {
      const v = cam(p, now), dim = hillside(v, now, p.t); lens(v, 1, () => {
        const b = p.birds, c = p.chase; rows(dim, -9, 0, 0.9);
        if (p.put < 0.995) person('abraham', 200, 236, { face: -1, k: 0.95, lean: 0.42, nod: 0.2, h1: [38, -34], h2: [32, -30] }); else if (c < 0.05) { person('abraham', 352, 214, { face: -1, k: 0.82, sit: p.t > 1.95 ? 1 : 0, seat: 20, nod: p.t > 1.95 ? 0.3 : 0.05, h1: [22, -52] }); if (p.t > 1.95) rock(354, 215, 0.95); staff(334, 214, 54); } else { const x = lerp(352, 214, c), hop = Math.sin(now * 7) * 0.12; person('abraham', x, lerp(214, 232, c), { face: -1, k: 0.92, step: now * 8, lean: 0.14, nod: -0.16, h1: [26, -104 + hop * 40], h2: [28, -70] }); put(x - 24, lerp(214, 232, c) - 96, 1, () => limb([[16, 26], [-26, -42]], '#8a5a34', 3.6), hop); }
        rows(dim, -9, 0.9); if (b > 0.02) for (let n = 0; n < 6; n++) { const a = now * (0.55 + n * 0.05) + n * 1.05, up = lerp(-90, 0, b) - c * 36, low = n < 2 && c < 0.4 ? cl(b * 1.4 - 0.4) : 0, q = at(n ? 0.42 : 0.74), tx = 200 + (n ? 1 : -1) * (q.gap + 30 * q.k), ty = q.y - 40 * q.k, x = 200 + Math.cos(a) * (120 + n * 14), y = 82 + up + Math.sin(a) * 26 + n * 7; hawk(lerp(x, tx, low), lerp(y, ty, low), lerp(0.72, 0.8, b) * (n % 2 ? 0.85 : 1.05), now * 7 + n); }
      });
    },
    /** 天黑了：炉子和火把从路上走过来 */
    fire({ now, p }) {
      const v = cam(p, now), u = p.u; hillside(v, now, 3, u); lens(v, 1, () => { const lit = cl(1 - Math.abs(u - 0.62) * 1.7); rows(0.72, u, 0, Math.max(0, u + 0.02)); if (u < 0.5) oven(u, now); rows(0.72, u, Math.max(0, u + 0.02), u < 0.5 ? 0.6 : 9); if (u >= 0.5) { rows(0.72, u, 0.6, u + 0.02); }
        g.save(); person('abraham', 354, 214, { face: -1, k: 0.86, lean: 0.04, nod: 0.1, h1: [18, -50], rim: lit, rimC: '255,170,90' }); staff(338, 214, 50); g.restore(); if (u >= 0.5) { oven(u, now); rows(0.72, u, u + 0.02); } else rows(0.72, u, 0.6); });
    },
    /** 他靠着石头睡着了，黑暗盖下来 */
    sleep({ now, p }) {
      const v = cam(p, now), d = p.dark; sky('dusk', v, now, { sun: [70, 142, 20], hills: ['#7a5078', '#654166'], y: 186 }); lens(v, 1, () => { flat(214, '#8f5f56'); for (let n = 0; n < 20; n++) oval(-280 + RN[n] * 960, 236 + RN[n + 40] * 80, 10, 2.4, 'rgba(40,20,40,.18)'); bush(330, 226, 0.9, '#6d6450'); });
      if (d > 0.01) { fade(cl(d * 1.05), () => { g.fillStyle = '#08070f'; g.fillRect(-1600, -900, 3600, 2200); }); for (let n = 0; n < 12; n++) { const x = -160 + n * 66 + Math.sin(now * 0.4 + n) * 16, y = lerp(-210, 10 + (n % 3) * 26, d) + Math.sin(now * 0.6 + n * 2) * 8; oval(x, y, 92, 58, `rgba(${n % 2 ? '16,12,30' : '26,18,42'},${0.55 * d})`); } }
      lens(v, 1, () => { above(180, 226, p.voice * 0.8, now, '214,210,255'); fade(1, () => { rock(136, 246, 1.75, d > 0.6 ? '#4f4560' : '#96776a', d > 0.6 ? '#3b344c' : '#77594f'); if (d > 0.3) glow(166, 206, 80, 0.35 * d, '150,150,220'); person('abraham', 172, 247, { sit: 1, seat: 7, lean: -0.42, nod: 0.95, h1: [14, -14], h2: [8, -12], breath: Math.sin(now * 1.2) * 0.8 }); limb([[214, 248], [292, 243]], '#8a5a34', 3.4); }); });
    },
    /** 很多人弯着腰背东西，一代又一代 */
    toil({ now, p }) {
      const v = cam(p, now); wash(['#140b1a', '#3a1a24', '#7a3528', '#a8502e'], -60, 220); lens(v, 0.5, () => { glow(250, 180, 220, 0.4, '255,130,70'); box(236, 104, 330, 110, '#33182a'); box(270, 70, 230, 60, '#33182a'); for (let r = 0; r < 9; r++) for (let n = 0; n < 12; n++) box(240 + n * 28 + (r % 2) * 12, 108 + r * 12, 22, 7, 'rgba(150,72,56,.16)'); });
      const row = (y, k, n, sp, o, c) => { for (let i = 0; i < n; i++) { const x = ((((i * 74 * k + now * sp + o) % (n * 74 * k)) + n * 74 * k) % (n * 74 * k)) - 130; fade(c, () => { person(['servant', 'brother', 'man', 'woman2'][(i + Math.round(o)) % 4], x, y, { k, step: now * 3 + i * 1.7, lean: 0.62, nod: 0.24, h1: [16, -54], h2: [10, -56] }); }); put(x, y, k, () => { box(-2, -92, 32, 19, '#a85f42', 2); box(-2, -92, 32, 5, '#c97f58', 2); }); } };
      lens(v, 0.75, () => { flat(196, '#57262a'); row(206, 0.42, 14, 8, 1, 1); }); lens(v, 0.9, () => { flat(216, '#46202a'); row(226, 0.66, 9, 10, 30, 1); }); lens(v, 1, () => { flat(246, '#341926'); row(256, 1, 6, 12, 60, 1); });
    },
    /** 他们直起腰，带着东西走向天亮的那一边 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 22], hills: ['#a88498', '#8c6a82'], y: 180 }); lens(v, 0.5, () => { box(-420, 130, 340, 80, '#6b4a5e'); box(-380, 106, 200, 40, '#6b4a5e'); }); lens(v, 1, () => { flat(212, '#c39a70'); poly([[-1500, 262], [80, 232], [360, 214], [420, 214], [330, 246], [200, 300], [-1500, 420]], '#dcb88a'); for (let n = 0; n < 9; n++) { const u = n / 8, x = lerp(330, -90, u) + Math.sin(now * 0.4) * 2 + cl(now / 60) * 8, k = lerp(0.5, 0.98, u), y = lerp(220, 262, u), st = now * 5 + n; if (n === 2 || n === 6) donkey(x, y, k * 1.05, now + n, { load: 1, go: 1 }); else { person(['man', 'child', 0, 'woman', 'brother2', 'child', 0, 'servant', 'woman2'][n], x, y, { k: k * (n === 1 || n === 5 ? 0.66 : 1), step: st, h1: [22, -56], h2: n % 2 ? undefined : [-8, -62] }); if (n === 4 || n === 7) put(x, y, k, () => { oval(-17, -66, 13, 16, '#e0b45c'); limb([[-22, -80], [-10, -54]], '#b98a3c', 2.4); }); if (n === 3 || n === 8) put(x, y, k, () => { box(12, -70, 22, 15, '#c9843f', 3); limb([[12, -64], [34, -64]], '#f4d488', 2.4); }); } } dust(250, now, 0.16, '255,226,180'); });
    },
    /** 平平安安地老去：一棵树，一个很老的人 */
    rest({ now, p }) {
      const v = cam(p, now); wash(['#e0a878', '#f3cf98', '#fbe6bd'], -80, 210); lens(v, 0.14, () => { glow(300, 110, 170, 0.7, '255,240,200'); oval(300, 110, 22, 22, '#fff3d0'); }); lens(v, 0.45, () => { ridge(186, 26, '#d9a988', 0.011, 1); ridge(200, 14, '#c49272', 0.017, 4); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 246], [-60, 244], [180, 222], [420, 240], [1900, 246], [1900, 900]], '#b48a58'); S.tree(120, 234, 1.75, '#8a9a55', '#6d7f45'); person('abraham', 196, 246, { sit: 1, seat: 14, lean: 0.12, nod: 0.12, h1: [28, -34] }); rock(194, 247, 0.72, '#a88a68', '#8a6e52'); limb([[224, 247], [224, 200]], '#8a5a34', 3); for (let n = 0; n < 3; n++) sheep(290 + n * 34, 244 + (n % 2) * 8, 0.8, now + n, '#f7eeda', n % 2 ? 1 : -1, 1); for (let n = 0; n < 7; n++) { const t = (((now * 0.09 + n / 7) % 1) + 1) % 1; oval(80 + n * 22 + Math.sin(now + n) * 9 + t * 30, 130 + t * 112, 3, 1.6, `rgba(138,154,85,${Math.sin(Math.PI * t)})`, now + n); } });
    },
    /** 四代人一个跟一个走回这片地 */
    gens({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [316, 96, 18], hills: ['#a88aa0', '#8f7590'], y: 176 }); lens(v, 0.6, () => { flat(184, '#a9a474'); for (let n = 0; n < 12; n++) bush(200 + n * 40, 196 + RN[n] * 14, 0.4, '#76875a'); for (const [x, k] of [[300, 0.4], [330, 0.46], [364, 0.38]]) house(x, 196, k); palm(392, 200, 0.45, now); });
      lens(v, 1, () => { const Y = (x) => 232 + Math.sin(x * 0.011) * 9; const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, '#8a6a4a'); const X = lerp(0, 46, cl(s / 8)); ['elder', 'man', 'brother2', 'child'].forEach((w, i) => { const x = 30 + i * 72 + X; person(w, x, Y(x) + 4, { k: [0.92, 1, 0.98, 0.72][i], step: now * 5 + i * 1.3, h1: [24, -54], h2: [-18, -52] }); if (i === 0) staff(x + 23, Y(x) + 5, 66); }); });
    },
    /** 从大河到大河的地，城和井都是别人的 */
    towns({ now, p }) {
      const v = cam(p, now); wash(['#121a40', '#3a3a6c', '#9a6a84', '#e6a880'], -110, 170); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.28, () => ridge(158, 24, '#5d4d78', 0.012, 3));
      lens(v, 0.7, () => { flat(162, '#6d6a74'); poly([[-700, 178], [-120, 172], [0, 180], [120, 172], [300, 180], [520, 170], [1100, 178], [1100, 186], [520, 178], [300, 190], [120, 181], [0, 190], [-120, 181], [-700, 188]], '#a9b6d4'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 200], [-60, 198], [160, 190], [420, 196], [1900, 200], [1900, 900]], '#77685e'); poly([[-1500, 900], [-1500, 236], [40, 232], [240, 222], [460, 232], [1900, 240], [1900, 900]], '#665550');
        for (let c = 0; c < 7; c++) { const x = [-70, 60, 170, 286, 390, 500, -190][c], y = [214, 206, 240, 212, 246, 216, 236][c], k = 0.34 + (y - 200) * 0.006; for (let n = 0; n < 4; n++) house(x + (n - 1.5) * 27 * (k + 0.5), y + (n % 2) * 4, k * (n === 1 ? 1.25 : 1), n % 2 ? 0.9 : 0.2, c % 2 ? '#b39a86' : '#a88d7e', '#8a7168'); box(x - 52 * (k + 0.5), y - 6, 104 * (k + 0.5), 9, '#8f7a70', 2); }
        S.well(232, 252, 0.6); person('woman', 262, 254, { k: 0.5, face: -1, lean: 0.2 }); person('man2', 204, 255, { k: 0.5, h1: [24, -40] }); person('man', 330, 256, { k: 0.5, step: now * 5 }); person('woman2', 128, 252, { k: 0.48, step: now * 5 + 2, face: -1 }); });
    },
    /** 帐篷里，撒莱醒着；使女端着水走过去 */
    sarai({ s, now, p }) {
      const v = cam(p, now); inside(v, now); lens(v, 0.8, () => { poly([[286, 214], [292, 74], [352, 70], [366, 214]], '#141a3e'); for (let n = 0; n < 9; n++) oval(300 + RN[n] * 50, 84 + RN[n + 9] * 100, 1.2, 1.2, '#e6e6ff'); poly([[352, 70], [380, 62], [400, 214], [366, 214]], '#57403a'); });
      lens(v, 1, () => { rug(); if (p.pass > 0.01) { const u = p.pass, x = lerp(440, 262, u); person('hagar', x, 240, { face: -1, step: u < 0.985 ? now * 5.4 : null, k: 0.98, h1: [25, -56], h2: [22, -50] }); S.jar(x - 26, 193, 0.8); limb([[x - 6, 178], [x - 18, 188], [x - 27, 184]], '#8a563a', 6); } oil(196, 244, 1.3, now); person('sarah', 126, 250, { sit: 1, seat: 11, legs: 'cross', nod: lerp(0.34, -0.06, p.look), h1: [24, -24], h2: [18, -20] }); });
    },
  };
};
const make = (K) => { const o = sets(K); o.campLate = o.camp; o.sleepLate = o.sleep; return o; };
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: make }, opts);
