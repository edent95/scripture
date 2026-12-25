// 使徒行传第 26 章「讲成故事」：亚基帕王来听一个囚犯讲话，最后被问了一句
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { AUDIENCE, caesarea } from './acts-stage.js';

const HX = 15, HY = -45;
const FULL = { cx: 200, cy: 146, z: 0.85, px: 136, pf: 1, hx: HX, hy: HY, gx: 4, gy: -42, pn: 0, guard: 1, fx: 0, ff: -1, fs: 0, fp: 0, sh: 0, al: 0, ah: 0, as: 0, an: 0, hush: 0, drag: 0, eyes: 0, stand: 0, lone: 0, leave: 0 };
const VIS = { cx: 200, cy: 146, z: 0.85, wall: 0, light: 0, fall: 0, rise: 0, voice: 0 };
const START = {
  full: { ...FULL, cx: 260 }, full2: FULL, full3: { ...FULL, hush: 1 }, full4: { ...FULL, hush: 1 }, study: { cx: 200, cy: 150, z: 0.95 }, tribes: { cx: 200, cy: 150, z: 0.9, dawn: 0 }, doors: { cx: 90, cy: 150, z: 1, shut: 0, x: 40 }, chase: { cx: 200, cy: 150, z: 0.95 },
  leave: { cx: 180, cy: 150, z: 1 }, glance: { cx: 220, cy: 146, z: 0.95 }, vision: VIS, visionLate: { ...VIS, wall: 1, light: 1, fall: 1 }, ox: { cx: 200, cy: 150, z: 0.95, kick: 0 }, house: { cx: 170, cy: 146, z: 0.95, open: 0, go: 0 }, out: { cx: 180, cy: 146, z: 0.9 }, unlock: { cx: 250, cy: 150, z: 1.1, shut: 4, x: 330 },
  sent: { cx: 200, cy: 150, z: 1.1 }, towns: { cx: 200, cy: 146, z: 1 }, seize: { cx: 200, cy: 150, z: 1, near: 0 }, spread: { cx: 200, cy: 146, z: 0.95, up: 0 }, side: { cx: 210, cy: 148, z: 0.95, ax: 236, turn: 0 }, empty: { ...FULL, px: -900, cx: 250 }, port: { cx: 220, cy: 146, z: 0.95 },
};
export const BEATS = chain(START, [
  ['亚基帕王坐在最好的位子上', 'full', 7, { cx: 340, cy: 142, z: 1.35 }],
  ['他是来听一件怪事的', 'full', 7, { cx: 322, cy: 130, z: 2.2 }],
  ['囚犯站在空地当中', 'full', 7, { cx: 142, cy: 150, z: 1.25 }],
  ['「准你为自己说话。」', 'full', 6, { cx: 304, cy: 142, z: 1.65, ah: 1 }],
  ['保罗伸出手来', 'full', 7, { cx: 146, cy: 154, z: 2.1, ah: 0, hx: 32, hy: -72 }],
  ['今天能在你面前辩护', 'full', 7, { cx: 226, cy: 146, z: 1.12, hx: 28, hy: -56, gx: 18, gy: -50 }],
  ['奉承话，亚基帕听得多了', 'full', 7, { cx: 318, cy: 132, z: 1.9, al: 1 }],
  ['保罗从年轻的时候讲起', 'study', 8, { cx: 196, cy: 160, z: 1.45 }],
  ['现在我站在这里受审', 'full', 7, { cx: 146, cy: 150, z: 1.7, al: 0.4, hx: 26, hy: -64, gx: 4, gy: -42 }],
  ['十二个支派日日夜夜', 'tribes', 8, { cx: 200, cy: 152, z: 1.05, dawn: 1 }],
  ['他忽然转过身，对着', 'full2', 7, { cx: 56, cy: 148, z: 1.2, pf: -1, hx: 30, hy: -78 }],
  ['两边的人都不接话', 'full2', 6, { cx: 386, cy: 128, z: 1.35, hush: 1, pf: -1, hx: 30, hy: -78 }],
  ['我自己从前也以为', 'full2', 7, { cx: 138, cy: 154, z: 2.1, pf: 1, hx: HX, hy: HY, pn: 0.3 }],
  ['他说起牢门', 'doors', 9, { cx: 230, cy: 152, z: 1, shut: 4, x: 372 }],
  ['有人要被处死', 'chase', 8, { cx: 214, cy: 154, z: 1.12 }],
  ['关上那些门的', 'full3', 6, { cx: 146, cy: 192, z: 3, hx: 20, hy: -48, gx: 12, gy: -46 }],
  ['那时候保罗带着祭司长', 'leave', 8, { cx: 214, cy: 154, z: 1.2 }],
  ['「王啊，」保罗叫了他', 'full3', 7, { cx: 142, cy: 142, z: 1.7, an: 0, hx: 24, hy: -96, gx: 0, gy: -52, pn: -0.15 }],
  ['亚基帕转过脸去', 'glance', 7, { cx: 208, cy: 140, z: 1.15 }],
  ['老人的声音不高', 'vision', 8, { cx: 200, cy: 146, z: 0.92, wall: 1 }],
  ['路上的人全都倒在地上', 'vision', 7, { cx: 176, cy: 146, z: 1.12, light: 1, fall: 1 }],
  ['有声音用希伯来话说', 'vision', 8, { cx: 150, cy: 152, z: 1.75, voice: 1 }],
  ['你用脚踢刺棒，是自己', 'ox', 7, { cx: 190, cy: 156, z: 1.1 }],
  ['刺棒，亚基帕见过', 'ox', 8, { cx: 176, cy: 176, z: 1.7, kick: 1 }],
  ['「主啊，你是谁？」', 'full3', 7, { cx: 138, cy: 134, z: 2.3, pn: -0.25, hx: HX, hy: HY, gx: 4, gy: -42 }],
  ['「我是耶稣，就是', 'visionLate', 8, { cx: 160, cy: 128, z: 1.2, voice: 1 }],
  ['总督说的，那个死了的人', 'full3', 7, { cx: 352, cy: 134, z: 1.8, al: 1, pn: 0 }],
  ['这个人追打过那么多', 'visionLate', 7, { cx: 146, cy: 192, z: 2.1, voice: 0 }],
  ['「你起来，站好。」', 'visionLate', 7, { cx: 150, cy: 160, z: 1.6, rise: 1, voice: 0 }],
  ['我向你显现，是要选定你', 'visionLate', 8, { cx: 196, cy: 142, z: 0.95, rise: 1 }],
  ['没有惩罚。这个抓人的人', 'sent', 8, { cx: 214, cy: 154, z: 1.2 }],
  ['派他去做什么', 'house', 7, { cx: 180, cy: 150, z: 1.15, open: 0.12 }],
  ['像一间关了很久的黑屋子', 'house', 9, { cx: 250, cy: 152, z: 1.3, open: 1, go: 1 }],
  ['也有他们的一份', 'out', 8, { cx: 214, cy: 150, z: 1.1 }],
  ['从前他去关门', 'unlock', 9, { cx: 190, cy: 152, z: 1, shut: 0, x: 40 }],
  ['保罗又叫了他一声', 'full4', 7, { cx: 232, cy: 146, z: 1.3, hx: 28, hy: -58, al: 0.5 }],
  ['先是大马士革', 'towns', 9, { z: 1.05 }],
  ['就为了这些，有人在圣殿里', 'seize', 7, { cx: 196, cy: 156, z: 1.35, near: 1 }],
  ['但我得到上帝的帮助', 'full4', 7, { cx: 130, cy: 148, z: 1.85, hx: 26, hy: -50, gx: 14, gy: -46 }],
  ['他「向大人物小人物都', 'full4', 7, { cx: 170, cy: 142, z: 0.76, hx: 32, hy: -62 }],
  ['这些话也不新', 'spread', 8, { cx: 200, cy: 146, z: 1.05, up: 1 }],
  ['「保罗，你疯了！」', 'full4', 5, { cx: 352, cy: 126, z: 1.8, fs: 1, hx: HX, hy: HY, gx: 4, gy: -42 }],
  ['非斯都大人，我没有疯', 'full4', 7, { cx: 146, cy: 146, z: 1.95, fs: 0, hx: 25, hy: -54 }],
  ['这些事王都知道', 'full4', 7, { cx: 240, cy: 144, z: 1.25, hx: 34, hy: -68, al: 0 }],
  ['满屋子的头都转向亚基帕', 'full4', 6, { cx: 130, cy: 142, z: 0.86, eyes: 1, hx: HX, hy: HY }],
  ['你信先知吗？」', 'full4', 7, { cx: 322, cy: 128, z: 2.5 }],
  ['说信，下一句会问什么', 'full4', 7, { cx: 322, cy: 138, z: 1.15, lone: 1, an: 0.3 }],
  ['保罗没有等他开口', 'full4', 6, { cx: 142, cy: 134, z: 2.4, lone: 0, an: 0 }],
  ['亚基帕的手按在扶手上', 'full4', 8, { cx: 304, cy: 152, z: 2.4, al: 1 }],
  ['「不管话少话多，」', 'full4', 8, { cx: 150, cy: 146, z: 1.15, al: 0.3, hx: 30, hy: -60, gx: 10, gy: -52 }],
  ['他把两只手举了起来', 'full4', 7, { cx: 146, cy: 136, z: 2.4, hx: 25, hy: -92, gx: 12, gy: -90 }],
  ['亚基帕站了起来', 'full4', 7, { cx: 230, cy: 144, z: 0.92, stand: 1, hx: HX, hy: HY, gx: 4, gy: -42, al: 0 }],
  ['紫袍从保罗身边过去', 'full4', 8, { cx: 130, cy: 150, z: 1.4, stand: 1, leave: 1 }],
  ['到了旁边的屋子里', 'side', 7, { cx: 216, cy: 152, z: 1.3 }],
  ['亚基帕背过身去', 'side', 8, { cx: 126, cy: 142, z: 1.6, ax: 118, turn: 1 }],
  ['隔壁的大厅空了', 'empty', 9, { cx: 178, cy: 152, z: 1.15 }],
  ['港口里，一条船正在装货', 'port', 9, { cx: 262, cy: 156, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, C = caesarea(K), { A, mix, going, paul, soldier, terrace, sheet, poly, limb, box, oval, glow, put, wash, lens, person, sky, flat, cam } = C, F = AUDIENCE.floor;
  const full = (o) => C.full(cam(o.p, o.now), o);
  /** 一排牢门：第 n 扇关上了多少 = shut - n */
  const doors = ({ now, p, B }, who) => {
    const v = cam(p, now); wash(['#241f38', '#3b3350', '#4a4058']);
    lens(v, 1, () => {
      for (let r = 0; r < 12; r++) for (let n = -16; n < 28; n++) box(n * 58 + (r % 2) * 29, -50 + r * 24, 55, 21, ['#4f465e', '#483f56', '#574d66'][(((n * 5 + r * 3) % 3) + 3) % 3], 2);
      flat(230, '#332b40'); limb([[-1600, 231], [1900, 231]], 'rgba(10,6,20,.5)', 3);
      for (let n = 0; n < 4; n++) { const x = 20 + n * 96, q = cl(p.shut - n); box(x - 6, 104, 80, 130, '#7a6f84', 3); box(x, 112, 68, 120, mix('#caa26a', '#1c1628', q * 0.75)); const W = ['woman', 'john', 'elder', 'woman2'][n]; g.save(); g.beginPath(); g.rect(x, 112, 68, 120); g.clip(); person(W, x + 34, 232, { k: 0.88, face: n % 2 ? -1 : 1, nod: 0.25 * q - 0.05, h1: q > 0.3 ? [16, -58] : null }); g.restore(); g.save(); g.beginPath(); g.rect(x, 108, 68, 126); g.clip(); const w = -70 * (1 - q); for (let m = 0; m < 6; m++) limb([[x + 6 + m * 11.4 + w, 112], [x + 6 + m * 11.4 + w, 232]], '#9a95a2', 3.4); for (const y of [118, 170, 226]) limb([[x + w, y], [x + 68 + w, y]], '#6f6a7a', 5); g.restore(); }
      for (const x of [-26, 402]) A.torch(x, 158, 0.9, now); const st = going(p, B, 'x', now), f = who === 'saulp' ? 1 : -1; if (who === 'saulp') { soldier(p.x - 52, 252, { who: 'tguard', k: 1, step: st }); }
      person(who, p.x, 256, { k: 1.06, face: f, step: st, h1: [32, -66], h2: null });
    });
    A.dim(0.1);
  };
  /** 从大厅里看出去：地面一直铺成那条路。右下角是坐着的亚基帕 */
  const vision = ({ now, p }) => {
    const v = cam(p, now), L = p.light, f = p.fall, up = p.rise; sky('noon', v, now, { sun: [250, 18, 13], hills: ['#c9b08c', '#bca27c'], y: 176 });
    lens(v, 0.5, () => { for (let n = 0; n < 9; n++) { const x = 236 + n * 23, h = 16 + RN[n + 9] * 16; if (n % 3 === 0) oval(x + 10, 190 - h, 8, 7, '#c9ad80'); box(x, 190 - h, 21, 60, n % 2 ? '#d6bd92' : '#c9ad80'); } for (const x of [240, 300, 372, 452]) C.palm(x, 188, 0.42, now); });
    lens(v, 1, () => {
      flat(186, '#d9bd8c'); poly([[212, 186], [226, 186], [250, 214], [330, 340], [-60, 340], [130, 214]], '#ecd8aa');
      if (L > 0.01) { g.fillStyle = `rgba(255,240,196,${0.3 * L})`; g.fillRect(-1600, -900, 3600, 2200); C.above(152, 236, L, now, '255,252,232'); const b = p.voice * (0.6 + 0.4 * Math.sin(now * 2.4)); poly([[118, -300], [206, -300], [262, 250], [40, 250]], `rgba(255,252,226,${0.42 * L + 0.14 * b})`); glow(158, 20, 190, 0.8 * L + 0.2 * b, '255,253,236'); }
      const T = [['roman', 38, 234, 1], ['man', 286, 238, -1], ['tguard', 240, 214, -1]]; T.forEach(([w, x, y, d], i) => A.bowing(w, x, y, cl(f * 1.25 - i * 0.12), { k: 0.74, face: f < 0.02 ? 1 : d, step: f < 0.02 ? now * 5 + i : null }));
      const q = f * (1 - up); A.bowing('saulp', 134, 246, q, { k: 0.86, face: 1, step: f < 0.02 ? now * 5 : null, nod: up > 0.5 ? -0.25 : 0, h1: up > 0.5 ? [15, -90] : null });
      // 大厅的地砖和两根柱子
      const k = cl(1 - p.wall); if (k > 0.01) { C.fade(k, () => { box(-1600, -900, 3600, 1130, '#a3655a'); box(-1600, 228, 3600, 900, '#d9c8b0'); }); }
      for (let n = -14; n < 20; n++) { const a = n * 46; if (n % 2) poly([[a, 270], [a + 46, 270], [(a + 46 - 200) * 1.3 + 200, 294], [(a - 200) * 1.3 + 200, 294]], '#b8998a'); else poly([[a, 270], [a + 46, 270], [(a + 46 - 200) * 1.3 + 200, 294], [(a - 200) * 1.3 + 200, 294]], '#e6d6bc'); }
      box(-1600, 293, 3600, 900, '#c9b39a');
    });
    lens(v, 1.15, () => { for (const x of [-10, 420]) C.pillar(x, 290, 330, 40, '#efe5d2'); box(-1600, -900, 3600, 866, '#8f4a40'); box(-1600, -36, 3600, 14, '#ecdfc6'); });
    lens(v, 1, () => { person('agrippa', 352, 292, { k: 1.45, face: -1, sit: 1, seat: 30, lean: 0.16, h1: [18, -42], breath: Math.sin(now * 1.2) * 0.4 }); box(330, 250, 52, 9, '#a83f3a', 3); for (const u of [334, 378]) limb([[u, 258], [u, 292]], '#c4822c', 5); });
  };
  const bull = (x, y, k, now, kick) => put(x, y, k, () => { const c = '#a8683f', d = '#83492c', w = Math.max(0, Math.sin(now * 3.4)) * kick; for (const [u, o] of [[-27, 0], [22, 0.4]]) limb([[u, -34], [u + 1, -16], [u, -2]], d, 8); limb([[29, -34], [30, -16], [29, -2]], c, 9); limb([[-20, -36], [lerp(-20, -38, w), lerp(-18, -30, w)], [lerp(-20, -66, w), lerp(-2, -26, w)]], c, 9); limb([[lerp(-20, -66, w), lerp(-1, -26, w)], [lerp(-15, -70, w), lerp(-1, -30, w)]], '#3a2620', 6); oval(0, -46, 38, 19, c); oval(18, -58, 17, 13, c); poly([[24, -62], [44, -66], [52, -40], [30, -32]], c); oval(56, -52, 14, 11, c); oval(66, -47, 7, 7, '#d9a884'); g.beginPath(); g.moveTo(52, -62); g.quadraticCurveTo(54, -80, 68, -80); g.strokeStyle = '#efe2c4'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); oval(46, -60, 7, 3.4, d, 0.4); oval(58, -55, 1.5, 1.7, '#241614'); limb([[-37, -52], [-48, -34], [-46, -18]], d, 3); box(28, -72, 10, 32, '#6b4530', 3); });
  return {
    full, full2: full, full3: full, full4: full, doors: (o) => doors(o, 'saulp'), unlock: (o) => doors(o, 'paul'), vision, visionLate: vision,
    study: ({ now, p }) => { const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => { A.table(222, 250, 104, 'night'); box(150, 218, 40, 7, '#6b4a32', 2); for (const u of [154, 182]) box(u, 224, 5, 22, '#54382a'); person('saulp', 168, 246, { sit: 1, seat: 29, lean: 0.24, nod: 0.3, h1: [36, -44], h2: [26, -42], breath: Math.sin(now * 1.2) * 0.6 }); A.scroll(222, 218, 1.35, 1); C.oil(258, 226, 1.3, now, 1); }); },
    tribes: ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { hills: ['#2a2f60', '#20244e'], y: 176 }); if (p.dawn > 0.01) C.fade(0.55 * p.dawn, () => sky('dawn', v, now, { sun: null, hills: ['#6a5a86', '#50466e'], y: 176 })); lens(v, 1, () => { flat(182, '#2a2a52'); for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) { const x = 20 + n * 116 + (r % 2) * 44 - r * 14, y = 200 + r * 27, k = 0.72 + r * 0.26; glow(x, y - 12, 40 * k, 0.75); A.crowd(x - 26 * k, x + 28 * k, y - 4, 6, now, { k, time: 'dusk', seed: r * 40 + n * 9, spread: 5, face: 1, arms: 0.35 }); C.oil(x, y + 5, 0.8 * k, now + n, 1); } }); },
    chase: ({ now, p }) => { const v = cam(p, now); A.skyline(v, now, 'dusk', 0.4, 60, 0); lens(v, 1, () => { flat(222, '#8a6456'); poly([[-1500, 238], [1900, 238], [1900, 268], [-1500, 268]], '#b98a6c'); const m = Math.sin(now * 0.6) * 5; for (const [w, x, k] of [['woman2', 318, 0.86], ['child', 344, 0.56], ['friend', 376, 0.88]]) person(w, x + m, 244, { k, face: 1, step: now * 9 + x, lean: 0.24, h1: [22, -56] }); soldier(66, 252, { who: 'tguard', step: now * 7 }); person('saulp', 134, 254, { k: 1.06, step: now * 7 + 1, lean: 0.12, h1: [39, -76], h2: [20, -46] }); soldier(16, 256, { who: 'tguard', step: now * 7 + 2 }); C.dust(258, now, 0.13); }); },
    leave: ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [90, 24, 14], hills: ['#b7a488', '#a8926e'], y: 180 }); lens(v, 0.7, () => { for (let n = 0; n < 10; n++) C.bush(-200 + n * 82 - ((now * 9) % 82), 212, 0.6, '#8a9460'); }); lens(v, 1, () => { flat(214, '#d3b683'); poly([[-1500, 236], [1900, 236], [1900, 270], [-1500, 270]], '#ead5a8'); const sc = (now * 40) % 80; for (let n = -10; n < 16; n++) limb([[n * 80 - sc, 246 + (n % 3) * 6], [n * 80 - sc + 14, 246 + (n % 3) * 6]], '#cdb27f', 2); soldier(104, 250, { who: 'tguard', step: now * 6 }); person('man', 292, 250, { step: now * 6 + 2 }); C.donkey(352, 250, 1.1, now, { go: 1, load: 1 }); person('saulp', 200, 254, { k: 1.07, step: now * 6 + 1, h1: [26, -62], h2: [16, -50] }); A.scroll(230, 188, 0.85, 0, 0.5); }); },
    glance: ({ now, p }) => { const v = cam(p, now); terrace(v, now, { time: 'noon' }); lens(v, 0.92, () => { for (let n = 0; n < 7; n++) { const u = 0.5 + 0.5 * Math.sin(now * 2 + n * 1.7); glow(40 + n * 52, 176 + (n % 3) * 6, 16 + 8 * u, 0.8 * u, '255,255,240'); } glow(168, 60, 190, 0.5, '255,250,220'); }); lens(v, 1, () => { box(284, 214, 40, 7, '#a83f3a', 3); for (const u of [-1, 1]) limb([[304 + u * 14, 220], [304 - u * 14, 246]], '#c4822c', 4); person('agrippa', 304, 246, { k: 1.1, face: -1, sit: 1, seat: 29, nod: -0.12, h1: [18, -42], breath: Math.sin(now * 1.2) * 0.5 }); }); },
    ox: ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [300, 22, 13], hills: ['#a5a686', '#8f9a6c'], y: 178 }); lens(v, 1, () => { flat(206, '#a5764f'); for (let n = 0; n < 8; n++) limb([[-1500, 222 + n * 13], [1900, 222 + n * 13]], n % 2 ? '#8a5c3c' : '#b98a60', 4); const w = Math.max(0, Math.sin(now * 3.4)) * p.kick; bull(236, 250, 1.12, now, p.kick); person('farmer2', 78, 254, { k: 1.04, h1: [34, -60], h2: [18, -52], lean: 0.1 }); limb([[88, 200], [157 - w * 3, 214]], '#6b4530', 3.4); poly([[155 - w * 3, 210], [170 - w * 3, 216], [154 - w * 3, 217]], '#dfe6ea'); if (w > 0.8) for (let n = 0; n < 5; n++) { const t = n * 1.25 + 0.4; limb([[164 + Math.cos(t) * 7, 217 + Math.sin(t) * 7], [164 + Math.cos(t) * 13, 217 + Math.sin(t) * 13]], '#fff1c4', 2); } }); },
    house: ({ now, p }) => {
      const v = cam(p, now), o = p.open; wash(['#0b0914', '#120e20', '#1a1428']); 
      lens(v, 1, () => { for (let r = 0; r < 11; r++) for (let n = -14; n < 24; n++) box(n * 60 + (r % 2) * 30, -40 + r * 25, 57, 22, mix(['#1a1528', '#171224', '#1e182c'][(((n * 5 + r) % 3) + 3) % 3], '#6a5058', 0.42 * o * cl(1 - Math.abs(n * 60 - 340) / 420)), 2); box(-1600, 234, 3600, 900, mix('#15101f', '#4a3a40', 0.6 * o));
        const X = 344; box(X - 38, 88, 76, 148, mix('#2a2234', '#a5866a', o), 2); const w = lerp(1, 62, o); box(X - 31, 96, 62, 140, '#1d1728'); box(X - 31, 96, w, 140, '#fff3cc'); if (o > 0.02) { glow(X - 31 + w / 2, 166, 60 + 170 * o, 0.8, '255,240,196'); poly([[X - 31, 236], [X - 31 + w, 236], [X - 40 + w - 90 * o, 320], [X - 60 - 330 * o, 320]], `rgba(255,240,196,${0.18 + 0.2 * o})`); } poly([[X - 31 + w, 96], [X + 31, 96], [X + 31, 236], [X - 31 + w, 236]], '#5a4030');
        [['woman2', 262], ['man2', 214], ['woman', 166], ['elder', 116], ['citizen2', 66], ['africanj', 18]].forEach(([wh, x], i) => { const u = p.go > 0.01 ? x + ((now * 12) % 48) * 0 + p.go * 34 : x; person(wh, u, 246 - (i % 2) * 5, { k: 0.96, nod: lerp(0.4, -0.02, o), step: p.go > 0.02 && p.go < 0.98 ? now * 5 + i : null, h1: o > 0.3 ? [18, -92] : null, h2: null }); }); });
      if (o < 0.98) A.dim(0.5 * (1 - o), '8,6,18');
    },
    out: ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [236, 146, 20], hills: ['#9a7a8a', '#7f8a66'], y: 178 }); lens(v, 1, () => { flat(196, '#a8a35c'); for (let n = -6; n < 9; n++) { poly([[n * 74 + 40, 202], [n * 74 + 98, 202], [(n * 74 + 98 - 200) * 1.35 + 200, 228], [(n * 74 + 40 - 200) * 1.35 + 200, 228]], n % 2 ? '#c9b25a' : '#8a9a50'); } flat(236, '#cbb27c'); C.wheat(-260, 640, 236, 24, now); box(-60, 96, 96, 146, '#d8bd92'); box(-66, 88, 108, 11, '#b99b70', 1); box(-30, 150, 42, 92, '#241a2c'); [['citizen2', 30, 5], ['elder', 92, 4], ['woman', 152, 3], ['man2', 212, 2], ['woman2', 272, 1], ['africanj', 334, 0]].forEach(([w, x], i) => person(w, x, 250 - (i % 2) * 5, { k: 0.98, step: i < 2 ? now * 5 + i : null, nod: -0.08, h1: i > 3 ? [20, -86] : i > 1 ? [24, -56] : null })); }); },
    sent: ({ now, p }) => { const v = cam(p, now); A.city(v, now, { time: 'dawn', temple: 0, sea: 1, folk: 1 }); lens(v, 1, () => { person('citizen', 330, 244, { face: -1, k: 0.98 }); person('citywoman', 374, 240, { face: -1, k: 0.96 }); person('paul', 176, 252, { k: 1.06, step: now * 6, h1: [22, -58] }); C.staff(198, 250, 84); }); },
    towns: ({ s, now, p }) => { const x = 20 + s * 88, v = cam({ ...p, cx: x + 24 }, now), T = 'day'; sky(T, v, now, { sun: [250, 20, 13], hills: ['#b5a48c', '#a3946c'], y: 176 }); lens(v, 0.8, () => { flat(206, '#cdb584'); for (let n = 0; n < 9; n++) A.block(-110 + n * 34, 212, 32, 34 + RN[n + 20] * 34, { c: '#ecdcbc', seed: n, dome: n % 3 === 0 }); for (const u of [-130, 70, 206]) C.palm(u, 216, 0.72, now); for (let n = 0; n < 10; n++) A.block(330 + n * 36, 214, 34, 28 + RN[n + 50] * 28, { seed: n + 60 }); A.holy(500, 188, 0.62); box(760, 196, 1400, 400, '#4189a6'); for (let n = 0; n < 16; n++) limb([[772 + n * 36, 204 + (n % 3) * 7], [788 + n * 36, 204 + (n % 3) * 7]], 'rgba(240,248,246,.5)', 1.6); A.bigship(900, 208, 0.52, { now }); poly([[690, 226], [770, 200], [800, 226]], '#cdb584'); }); lens(v, 1, () => { flat(228, '#dcc696'); A.crowd(-10, 130, 232, 6, now, { k: 1.15, seed: 4, spread: 4 }); A.crowd(330, 520, 232, 8, now, { k: 1.15, seed: 33, spread: 4 }); A.crowd(690, 860, 232, 7, now, { k: 1.15, seed: 71, spread: 4 }); person('paul', x, 254, { k: 1.04, step: s < 8.9 ? now * 7 : null, h1: [22, -58] }); C.staff(x + 22, 252, 82); }); },
    seize: ({ now, p }) => { const v = cam(p, now), q = p.near; A.portico(v, now, { time: 'dusk' }); lens(v, 0.92, () => A.crowd(20, 380, 226, 12, now, { k: 1.3, time: 'dusk', arms: 0.8, seed: 50, spread: 6 })); lens(v, 1, () => { const t = Math.sin(now * 6) * 2; person('parthian', 200 - lerp(180, 50, q), 244, { step: q < 0.98 ? now * 8 : null, lean: 0.14, h1: [39, -64 + t], h2: [34, -54] }); person('cretan', 200 + lerp(190, 52, q), 244, { face: -1, step: q < 0.98 ? now * 8 : null, lean: 0.14, h1: [39, -62 - t], h2: [34, -76] }); paul(200 + t, 246, { free: 1, h1: [14, -60], h2: [-8, -50], lean: 0.06 }); person('citizen2', 200 - lerp(260, 96, q), 250, { lean: 0.1, h1: [26, -104 + t * 2] }); }); },
    spread: ({ now, p }) => { const v = cam(p, now), u = p.up; A.skyline(v, now, 'night', 0.5, 200); C.fade(u, () => A.skyline(v, now, 'dawn', 0.2, 200)); lens(v, 0.3, () => glow(200, 172, 60 + 210 * u, 0.85 * u, '255,236,186')); lens(v, 1, () => { flat(236, mix('#23264e', '#a88a72', u)); A.crowd(-160, 560, 240, 26, now, { k: 1.35, time: u > 0.5 ? 'dawn' : 'night', seed: 90, spread: 16, arms: 0.3 * u }); }); },
    side: ({ now, p, B }) => { const v = cam(p, now), st = going(p, B, 'ax', now); terrace(v, now, { time: 'day' }); lens(v, 1, () => { person('festus', 300, 246, { k: 1.03, face: -1, h1: [24, -58 + Math.sin(now * 2) * 3], breath: Math.sin(now * 1.3) * 0.5 }); person('bernice', 178 + 170 * p.turn, 244, { face: p.turn > 0.5 ? -1 : 1, step: p.turn > 0.02 && p.turn < 0.98 ? now * 7 : null, k: 0.98 }); person('agrippa', p.ax, 248, { k: 1.06, face: p.turn > 0.02 ? -1 : 1, step: st, h1: p.turn > 0.9 ? [24, -58] : [22, -54], breath: Math.sin(now * 1.2) * 0.5 }); }); },
    empty: (o) => { const v = cam(o.p, o.now), n = o.now; C.full(v, o, { people: 0 }); lens(v, 1, () => { poly([[96, -60], [150, -60], [206, 238], [92, 238]], 'rgba(255,244,206,.2)'); g.save(); g.translate(148, 246); g.scale(1, 0.2); glow(0, 0, 96, 0.95, '255,248,214'); g.restore(); for (let q = 0; q < 14; q++) { const u = (((RN[q] + n * 0.03) % 1) + 1) % 1; oval(116 + RN[q + 30] * 64, 40 + u * 190, 1.3, 1.3, `rgba(255,248,220,${0.8 * Math.sin(Math.PI * u)})`); } }); },
    port: ({ now, p }) => C.port(cam(p, now), now, { time: 'day', ship: 190, load: 1, k: 0.8 }),
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
