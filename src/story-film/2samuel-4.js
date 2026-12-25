// 《撒母耳记下》第 4 章，「讲成故事」的写法：两兄弟趁午睡杀了伊施波设，抱着包袱连夜来领赏；大卫看着包袱，讲起从前另一个来报信的人。
// 杀人只画门、帘子、翻倒的麦子；头只画成一个包着的包袱，不打开。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

// 伊施波设和第 2、3 章同一个样子
const ISH = { ...FOLK.saul, skin: '#a8714a', hair: '#4a3830', top: '#b0985e', cloth: '#b0985e', shade: '#8a7544', sash: '#7a4a6a', beard: '#4a3830' };
const SACK = { top: '#8a765c', cloth: '#8a765c', shade: '#6a5a46', sash: '#54463a' };
const MORE = {
  ish: { ...ISH, crown: 1 }, kingsack: { ...FOLK.davidking, ...SACK }, joabsack: { ...FOLK.joab, ...SACK, armour: 0, sash: '#c9382f' }, mansack: { ...FOLK.man, ...SACK, top: '#94826a', cloth: '#94826a' }, womansack: { ...FOLK.woman, ...SACK, wrap: '#b8a88e', band: '#6a5a46' },
  ishbed: { ...ISH, crown: 0, top: '#e4d8c0', cloth: '#e4d8c0', shade: '#c4b698' },
  rechab: { ...FOLK.soldier, turban: 0, skin: '#94603d', hair: '#2a1a16', beard: '#2a1a16', cloth: '#6f4636', top: '#6f4636', shade: '#543226', sash: '#c9964a' },
  baanah: { ...FOLK.soldier, turban: 0, skin: '#a86f48', hair: '#1d1518', beard: '#1d1518', cloth: '#4f5a4a', top: '#4f5a4a', shade: '#3a4437', sash: '#a8543a', wrap: '#b9a67e', band: '#3a4437' },
  nurse: { ...FOLK.woman, cloth: '#c98a5a', top: '#c98a5a', shade: '#a56c40', wrap: '#ecd2ae', band: '#a56c40' }, meph: { ...FOLK.mephibosheth },
  amalekite: { ...FOLK.man, skin: '#a26a44', hair: '#6e584a', top: '#9a7a54', cloth: '#9a7a54', shade: '#785c3e', sash: '#54402f', beard: '#5a463c' }, guard: { ...FOLK.soldier, cloth: '#4f6a86', top: '#4f6a86', shade: '#3a5068', beard: '#1d1518' },
};
const HEB = { cx: 200, cy: 150, z: 1, bx: 118, put: 1, up: 0, look: 0, say: 0, tell: 0, back: 0, point: 0, guard: -200 };
const STREET = { cx: 230, cy: 150, z: 1, crowd: 0, bx: 74, sack: 0, noon: 1, left: 0, fuss: 0 };
const START = {
  court: { cx: 230, cy: 140, z: 0.8, mx: -90, kneel: 0, weak: 0, gone: 0 }, courtE: { cx: 210, cy: 150, z: 0.9, mx: -400, kneel: 0, weak: 1, gone: 1 },
  street: { ...STREET, crowd: 1, noon: 0 }, streetB: { ...STREET, bx: -140, sack: 1 }, streetC: { ...STREET, bx: -500, left: 1 },
  boy: { cx: 200, cy: 170, z: 1.1, walk: 0 }, boyB: { cx: 190, cy: 160, z: 1.2, walk: 0.2 }, gilboa: { cx: 170, cy: 130, z: 0.9, smoke: 1 }, flee: { cx: 60, cy: 160, z: 1.1, x: 20, fall: 0 },
  inside: { cx: 150, cy: 150, z: 1, bx: 40, asleep: 1, stir: 0, spill: 0 }, insideB: { cx: 230, cy: 170, z: 1.1, bx: -400, asleep: 0, stir: 1, spill: 0 }, insideC: { cx: 330, cy: 150, z: 1.1, bx: -400, asleep: 0, stir: 1, spill: 1 },
  road: { cx: 40, cy: 130, z: 0.8, x: 0, swap: 0 }, bier: { cx: 150, cy: 150, z: 0.9, x: 90 },
  heb: { ...HEB, bx: -60, put: 0 }, hebB: HEB, zik: { cx: 200, cy: 150, z: 0.95, up: 0, no: 0 },
  pool: { cx: 200, cy: 160, z: 0.9, x: 60 }, tomb: { cx: 200, cy: 150, z: 0.9, x: 40, shut: 0 }, niche: { cx: 200, cy: 140, z: 1.1, on: 0 }, north: { cx: 130, cy: 150, z: 1.1, dust: 0 },
};
export const BEATS = chain(START, [
  ['伊施波设在玛哈念作王', 'court', 7, { cx: 262, cy: 146, z: 1.3 }],
  ['希伯仑来了消息', 'court', 7, { cx: 216, cy: 158, z: 1.2, mx: 168, kneel: 1 }],
  ['他的手就软了', 'court', 7, { cx: 280, cy: 172, z: 2.1, mx: 168, weak: 1 }],
  ['消息传到街上', 'street', 6, { cx: 250, cy: 156, z: 1.15, fuss: 1 }],
  ['一个叫巴拿，一个叫利甲', 'street', 7, { cx: 92, cy: 158, z: 1.8 }],
  ['这两个人站在墙边', 'street', 6, { cx: 200, cy: 146, z: 0.95, crowd: 0, fuss: 0 }],
  ['扫罗家还有一个孩子', 'boy', 7, { cx: 206, cy: 186, z: 2 }],
  ['扫罗和约拿单都死了', 'gilboa', 7, { cx: 230, cy: 158, z: 1.4, smoke: 1 }],
  ['奶妈抱起他就跑', 'flee', 9, { cx: 250, cy: 172, z: 1.6, x: 236, fall: 1 }],
  ['他叫米非波设', 'boyB', 7, { cx: 226, cy: 168, z: 1.7, walk: 1 }],
  ['天最热的时候，街上没有人', 'streetB', 6, { cx: 190, cy: 150, z: 1, bx: 60 }],
  ['他们肩上搭着空口袋', 'streetB', 7, { cx: 256, cy: 162, z: 1.6, bx: 236 }],
  ['卧房的帘子动了一下', 'inside', 8, { cx: 352, cy: 168, z: 1.75, stir: 0.6, bx: 214 }],
  ['他们把他杀死在床上', 'streetC', 6, { cx: 300, cy: 168, z: 2 }],
  ['一口袋麦子翻倒了', 'insideB', 7, { cx: 196, cy: 206, z: 2.1, spill: 1 }],
  ['包袱在两个人手里换来换去', 'road', 9, { cx: 330, cy: 168, z: 1.5, x: 300, swap: 1 }],
  ['路的那一头是希伯仑', 'road', 8, { cx: 660, cy: 140, z: 0.85, x: 560 }],
  ['走在押尼珥的棺架后面', 'bier', 7, { cx: 200, cy: 158, z: 1.3, x: 190 }],
  ['两个满身是土的人', 'heb', 7, { cx: 190, cy: 156, z: 1.15, bx: 118, put: 1 }],
  ['这是你的仇敌扫罗的儿子', 'hebB', 7, { cx: 130, cy: 172, z: 1.75, say: 1 }],
  ['向扫罗和他的后代报了仇', 'hebB', 7, { cx: 208, cy: 158, z: 1.3, say: 0.6 }],
  ['说完，他们站在那里等着', 'hebB', 5, { cx: 196, cy: 142, z: 0.85, say: 0 }],
  ['大卫看着那个包袱', 'hebB', 7, { cx: 242, cy: 184, z: 1.85, look: 1 }],
  ['他没有伸手', 'hebB', 7, { cx: 306, cy: 150, z: 2, look: 0.2, tell: 1 }],
  ['他讲起从前的一个人', 'zik', 7, { cx: 196, cy: 160, z: 1.4, up: 1 }],
  ['在洗革拉杀了他', 'zik', 7, { cx: 178, cy: 190, z: 1.9, up: 0, no: 1 }],
  ['利甲往后退了半步', 'hebB', 6, { cx: 124, cy: 160, z: 1.6, look: 0, tell: 0, back: 1, up: 1 }],
  ['何况恶人把一个正直的人', 'insideC', 7, { cx: 356, cy: 184, z: 1.8 }],
  ['大卫说的，是一个正直的人', 'hebB', 7, { cx: 250, cy: 154, z: 1.55, up: 1, back: 1, look: 0.4 }],
  ['把你们从地上除掉吗', 'hebB', 7, { cx: 190, cy: 150, z: 1.08, point: 1, look: 0, guard: 18 }],
  ['尸体挂在希伯仑的池子旁边', 'pool', 7, { cx: 190, cy: 168, z: 1.25, x: 120 }],
  ['他们拿去埋了', 'tomb', 7, { cx: 224, cy: 160, z: 1.3, x: 156 }],
  ['和他葬在了一处', 'niche', 7, { cx: 200, cy: 146, z: 1.6, on: 1 }],
  ['北边没有王，也没有统帅了', 'courtE', 7, { cx: 270, cy: 176, z: 1.5 }],
  ['大卫还在希伯仑', 'north', 8, { cx: 250, cy: 138, z: 0.85, dust: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, flat, wash, oil } = S;
  const stride = (p, B, key, now, sp = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * sp : null);
  const bow = (who, x, y, b, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 12, q), legs: q > 0.5 ? 'cross' : 'front', lean: 0.5 * q, nod: 0.5 * q, step: null, h1: [lerp(8, 34, q), lerp(-40, -12, q)], h2: [lerp(4, 28, q), lerp(-40, -10, q)] }); };
  /** 石头砌的屋子 */
  const room = (v, { c = '#cdb08a', d = '#b9986f', floor = '#a07f5c', dado = '#9a7554', roof = '#4f3527' } = {}) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, c); for (let r = 0; r < 6; r++) for (let n = -14; n < 24; n++) if (RN[(n + 20) * 7 + r * 31] > 0.4) box(n * 62 + (r % 2) * 28, 30 + r * 27, 54, 22, d, 3);
    box(-1600, -900, 3600, 918, roof); for (let n = -30; n < 40; n++) box(n * 48, 12, 15, 13, '#7a5238', 1); box(-1600, 196, 3600, 42, dado); flat(236, floor); for (let n = -16; n < 26; n++) limb([[n * 90, 238], [n * 90 + (n * 90 - 200) * 0.7, 360]], 'rgba(60,40,30,.22)', 1.4);
  });
  const windowAt = (x, y, w, h, sky, hill) => { box(x - 6, y - 6, w + 12, h + 12, '#8a6a4a', 3); box(x, y, w, h, sky, 2); poly([[x, y + h], [x, y + h * 0.7], [x + w * 0.4, y + h * 0.56], [x + w, y + h * 0.74], [x + w, y + h]], hill); };
  /** 王位：坐处正中 (x, 236)，朝左；坐高 32 */
  const chair = (x, y, c = '#8f5634') => { box(x + 12, y - 104, 11, 104, c, 3); poly([[x + 9, y - 102], [x + 17, y - 116], [x + 26, y - 102]], '#f0b451'); box(x - 22, y - 30, 42, 30, c, 2); box(x - 17, y - 22, 31, 4, '#d9b27a', 1); box(x - 17, y - 13, 31, 4, '#d9b27a', 1); box(x - 24, y - 35, 46, 7, '#8f3f4a', 3); };
  /** 包着的包袱，底边中点 (x, y) */
  const bundle = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-14, -1); g.quadraticCurveTo(-19, -20, -3, -23); g.lineTo(4, -23); g.quadraticCurveTo(19, -20, 14, -1); g.closePath(); g.fillStyle = '#9c8765'; g.fill(); poly([[3, -1], [6, -22], [15, -14], [14, -1]], '#7f6c4e'); limb([[-9, -20], [0, -24], [10, -20]], '#5d4a34', 3); poly([[-1, -24], [-10, -33], [-2, -32], [0, -26], [5, -34], [10, -30]], '#b8a27c'); });
  const sack = (x, y, k = 1, c = '#cdb283') => put(x, y, k, () => { g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(-21, -24, -8, -38); g.lineTo(8, -38); g.quadraticCurveTo(21, -24, 15, 0); g.closePath(); g.fillStyle = c; g.fill(); limb([[-8, -37], [8, -37]], '#7a5a3a', 3.4); poly([[-8, -39], [-12, -47], [0, -44], [12, -47], [8, -39]], c); limb([[4, -4], [9, -26]], 'rgba(90,60,30,.25)', 3); });
  const flatSack = (x, y, f) => put(x, y, 1, () => { poly([[-9, -4], [8, -6], [12, 26], [2, 30], [-13, 26]], '#cdb283'); limb([[-13, 26], [2, 30], [12, 26]], '#a58a5c', 2); limb([[-2, 0], [-1, 24]], 'rgba(90,60,30,.25)', 2); }, 0, f);
  /** 玛哈念的王宫（和第 3 章同一间） */
  const mahanaim = (v, now, fire = 1) => { S.wash(['#2f2a44', '#54466a', '#8f7a86']); lens(v, 0.7, () => { for (let n = -5; n < 11; n++) { box(n * 92 - 30, -60, 24, 290, '#6d5a78'); box(n * 92 - 37, -4, 38, 9, '#8a7392'); } }); return () => { flat(228, '#5a4860'); poly([[40, 240], [380, 240], [470, 320], [-50, 320]], '#7a3f52'); limb([[42, 241], [378, 241]], '#c9a26a', 2); if (fire) for (const x of [20, 384]) { box(x - 3, 180, 6, 58, '#b98a4a'); S.blaze(x, 180, 18, 24, now); } }; };
  const throne = (x, f = -1) => { box(x - f * 22 - 26, 176, 52, 62, '#6b3a34', 4); box(x - f * 24 - 7, 126, 14, 112, '#7a4438', 4); oval(x - f * 24, 122, 8, 8, '#e0b060'); box(x - f * 8 - 40, 236, 80, 8, '#5a302c', 2); };
  /** 北边那间屋：伊施波设的王位 */
  const court = ({ now, p, B }) => {
    const v = S.cam(p, now), G = mahanaim(v, now, p.gone ? 0 : 1);
    lens(v, 1, () => {
      G(); throne(296);
      if (p.weak > 0.02 || p.gone) { const q = p.gone ? 1 : ramp(p.weak, 0.2, 0.9); put(lerp(262, 236, q), lerp(176, 243, q), 1, () => { limb([[0, 0], [-46, 0]], '#d9a24a', 3.4); oval(-48, 0, 5, 5, '#f4cf7d'); }, lerp(1.4, 0.05, q)); }
      if (!p.gone) {
        const w = p.weak, h1 = [lerp(28, 14, w), lerp(-64, -25, w)];
        person('ish', 294, 240, { k: 0.98, face: -1, sit: 1, seat: 42, lean: 0.3 * w, nod: 0.4 * w, breath: Math.sin(now * (1.3 + w)) * 0.6, h1, h2: [lerp(22, 9, w), lerp(-54, -24, w)] });
        if (w < 0.02) { limb([[266, 176], [264, 130]], '#d9a24a', 3.4); oval(264, 128, 5, 5, '#f4cf7d'); oval(266, 176, 4, 4, ISH.skin); }
        if (p.mx > -200) { const st = stride(p, B, 'mx', now); bow('servant', p.mx, 242, st === null ? p.kneel : 0, { step: st, lean: 0.12 }); }
      } else { glow(296, 170, 70, 0.12); for (let n = 0; n < 7; n++) oval(240 + RN[n] * 90, 110 + ((RN[n + 9] * 100 + now * 3) % 100), 1.1, 1.1, 'rgba(255,240,200,.5)'); }
    });
  };
  const CROWD = [['woman', 150, 1], ['elder', 186, 1], ['man2', 222, -1], ['woman2', 262, -1], ['man', 396, -1], ['child', 366, 1], ['servant', 436, -1]];
  /** 伊施波设家门前的街。家在右边，门正中 x = 316 */
  const street = ({ now, p, B }) => {
    const v = S.cam(p, now), hot = p.noon; S.sky(hot > 0.5 ? 'noon' : 'day', v, now, { sun: hot > 0.5 ? [236, 24, 18] : [90, 60, 14], hills: ['#b7b08c', '#a2966f'], y: 190 });
    lens(v, 0.7, () => { for (let n = -9; n < 18; n++) S.house(n * 84 + 20, 214, 0.9 + RN[n + 20] * 0.35, 0, n % 2 ? '#d2b58a' : '#dcc199', '#b3956a'); });
    lens(v, 1, () => {
      flat(222, '#d6b988'); box(-1600, 222, 3600, 6, '#c2a474');
      box(-60, 160, 186, 72, '#c9aa7c'); box(-64, 154, 194, 8, '#b08f62', 1); for (let n = 0; n < 12; n++) box(-52 + RN[n + 5] * 160, 168 + RN[n + 25] * 52, 16, 5, '#b7976a', 2);
      box(238, 58, 210, 176, '#e2c9a0'); box(230, 50, 226, 11, '#b08f62', 1); for (let n = 0; n < 16; n++) box(244 + RN[n + 40] * 180, 70 + RN[n + 60] * 150, 20, 7, '#d0b485', 2);
      box(286, 126, 60, 108, '#8a6a4a', 2); box(292, 132, 48, 102, '#3a2a26'); for (const x of [252, 372, 408]) box(x, 92, 22, 26, '#5a4334', 1); box(278, 230, 76, 8, '#efddb6', 1);
      poly([[230, 118], [270, 118], [270, 122], [230, 124]], '#a8543a'); S.jar(376, 236, 1); S.jar(400, 238, 0.8, '#b0603a');
      if (hot > 0.5) { poly([[-60, 232], [126, 232], [140, 240], [-52, 240]], 'rgba(90,60,40,.28)'); poly([[238, 236], [448, 236], [462, 246], [250, 246]], 'rgba(90,60,40,.28)'); }
      if (p.left > 0.5) { put(330, 244, 1, () => { poly([[-22, -4], [-8, -9], [14, -7], [24, -1], [8, 3], [-16, 3]], '#cdb283'); limb([[-8, -6], [12, -3]], 'rgba(90,60,30,.3)', 2); }); const f = Math.sin(now * 1.6) * 5; poly([[294, 134], [312, 134], [316 + f, 200], [296, 206]], '#8c4a3a'); }
      if (p.crowd > 0.02) CROWD.forEach(([w, x, f], i) => { const q = p.fuss, far = lerp(300, 0, p.crowd) * (i % 2 ? 1 : -1); const xx = x + far + Math.sin(now * 1.1 + i * 2) * 5 * q; person(w, xx, 240 + (i % 3) * 3, { k: w === 'child' ? 0.62 : 0.92, face: p.crowd < 0.98 ? (i % 2 ? 1 : -1) : f, step: p.crowd < 0.98 ? now * 7 + i : null, nod: 0.1 * Math.sin(now * 2 + i), h1: i % 3 === 0 && p.crowd > 0.98 ? [12, -86] : i % 3 === 1 ? [26, -62 + Math.sin(now * 5 + i) * 4] : null }); });
      if (p.bx > -300) { const st = stride(p, B, 'bx', now, 6); for (const [w, o, n] of [['baanah', -36, 1], ['rechab', 0, 0]]) { const x = p.bx + o; person(w, x, 242 + n * 2, { face: 1, step: st === null ? null : st + n, breath: Math.sin(now * 1.2 + n) * 0.5, lean: 0.03, h1: p.sack ? [9, -78] : null, h2: !p.sack ? [10, -52] : null }); if (p.sack) flatSack(x - 6, 242 - 84 + n * 2, 1); } }
    });
  };
  /** 约拿单的儿子，坐在门槛上，后来拄着拐走 */
  const crutch = (x, y, h, r = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); limb([[-6, -h], [6, -h]], '#a8703c', 3.6); }, r);
  const boy = ({ now, p, B }) => {
    const v = S.cam(p, now); S.sky('day', v, now, { sun: [90, 50, 13], hills: ['#a9b596', '#8c9f78'], y: 196 });
    lens(v, 1, () => {
      flat(228, '#c9b07e'); box(196, 70, 700, 162, '#d8bd92'); box(188, 62, 720, 10, '#a98a5e', 1); for (let n = 0; n < 14; n++) box(206 + RN[n + 70] * 300, 84 + RN[n + 90] * 130, 20, 7, '#c8a97c', 2); box(236, 134, 50, 96, '#4a352c', 2); box(226, 224, 72, 12, '#efddb6', 1); S.tree(60, 230, 1.1); S.jar(330, 234, 1); for (let n = 0; n < 5; n++) S.bush(-120 + n * 46, 236, 0.7);
      if (p.walk < 0.05) { person('meph', 240, 240, { k: 0.72, face: -1, sit: 1, seat: 21, nod: 0.25 + Math.sin(now * 0.8) * 0.05, h1: [16, -24], h2: [12, -22] }); crutch(262, 238, 56, 0.16); crutch(270, 238, 56, 0.24); } else {
        const x = lerp(280, 206, p.walk), st = Math.sin(now * 3); person('meph', x, 240, { k: 0.74, face: -1, lean: 0.14 + st * 0.03, h1: [15, -44], h2: [-6, -44], step: now * 1.5 }); crutch(x - 13, 242, 40, 0.1 + st * 0.05); crutch(x + 6, 242, 40, -0.08 + st * 0.05);
      }
    });
  };
  /** 基利波山上，打完了仗：倒下的矛、盾 */
  const gilboa = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [120, 120, 17], hills: ['#7a4a66', '#5c3a58'], y: 200 });
    lens(v, 1, () => {
      poly([[-1500, 236], [-200, 220], [60, 206], [240, 200], [420, 214], [800, 232], [1900, 240], [1900, 1200], [-1500, 1200]], '#4a3044'); for (let n = 0; n < 6; n++) { const u = ((now * 0.05 + n / 6) % 1 + 1) % 1; oval(330 + u * 60 + Math.sin(u * 5 + n) * 8, 196 - u * 130, 8 + u * 26, 7 + u * 18, `rgba(60,40,60,${0.4 * (1 - u) * p.smoke})`); }
      for (const [x, y, r] of [[150, 214, 1.2], [214, 206, 0.25], [262, 208, 1.42], [320, 214, -1.2], [90, 224, -1.35]]) put(x, y, 1, () => { limb([[0, 6], [0, -72]], '#c9a26a', 2.8); poly([[-4, -70], [0, -86], [4, -70]], '#d5dbe0'); }, r);
      for (const [x, y, c] of [[186, 216, '#a8433f'], [292, 222, '#c98a3c'], [118, 232, '#7d5f86']]) { oval(x, y, 21, 8, c, -0.1); oval(x, y - 2, 6, 3, '#f0c46a', -0.1); }
      put(240, 226, 1, () => { poly([[-10, 3], [10, 3], [12, -7], [6, -2], [0, -11], [-6, -2], [-12, -7]], '#f4cf7d'); }, 0.35); glow(240, 222, 36, 0.35);
      for (let n = 0; n < 4; n++) { const x = 60 + n * 70 + now * 7, y = 74 + (n % 2) * 16; limb([[x - 8, y - 3], [x, y], [x + 8, y - 3]], '#2f2038', 2); }
    });
  };
  /** 奶妈抱着孩子跑；fall 过了一半孩子掉下来 */
  const flee = ({ now, p, B }) => {
    const v = S.cam(p, now), f = ramp(p.fall, 0.72, 0.98), st = stride(p, B, 'x', now, 11), x = p.x; S.sky('dusk', v, now, { sun: [60, 128, 18], hills: ['#8a5068', '#6d4460'], y: 196 });
    lens(v, 0.7, () => { for (let n = 0; n < 5; n++) S.house(-190 + n * 62, 216, 0.8, 1, '#8f6a62', '#74524f'); for (let n = 0; n < 3; n++) S.blaze(-170 + n * 110, 178, 20, 34, now + n); });
    lens(v, 1, () => {
      flat(226, '#8f6a58'); poly([[-1500, 236], [1900, 236], [1900, 256], [-1500, 256]], '#a87f64'); for (let n = -8; n < 20; n++) S.rock(n * 78 + 20, 232, 0.34, '#75564c', '#5d423c'); S.rock(256, 250, 0.42, '#75564c', '#5d423c');
      const run = st === null ? 0 : 1;
      if (f < 0.98) { const cx = x + lerp(20, 44, f), cy = lerp(196, 238, f); person('nurse', x, 242, { step: st, lean: lerp(0.24, 0.62, Math.sin(Math.PI * Math.min(1, f))), h1: [lerp(24, 36, f), lerp(-58, -30, f)], h2: [lerp(20, 32, f), lerp(-50, -26, f)] }); put(cx, cy, 0.46, () => person('meph', 0, 0, { sit: 1, seat: 12, face: 1 }), lerp(-0.2, 1.5, f)); limb([[x + 5, 242 - 80], [x + lerp(25, 38, f), 242 - lerp(56, 28, f)]], MORE.nurse.top, 8); if (run) for (let n = 0; n < 4; n++) oval(x - 26 - n * 14, 242 - n * 2, 9 - n, 5, `rgba(226,190,150,${0.35 - n * 0.07})`); } else {
        person('nurse', x + 6, 244, { sit: 1, seat: 12, legs: 'cross', lean: 0.55, nod: 0.3, h1: [38, -22 + Math.sin(now * 3) * 1.5], h2: [32, -18] }); put(x + 62, 244, 0.52, () => person('meph', 0, 0, { sit: 1, seat: 10, face: -1, lean: 0.25, nod: 0.4, h1: [34, -12], h2: [28, -10] })); }
    });
  };
  /** 屋子中间和卧房。帘子 x 262–300；床在右边。stir 帘子掀开多少 */
  const inside = ({ now, p, B }) => {
    const v = S.cam(p, now); room(v, { c: '#b8967a', d: '#a88468', dado: '#8a644c', floor: '#8f6c52' });
    lens(v, 1, () => {
      box(-70, 92, 62, 146, '#7a5238', 2); box(-62, 100, 46, 138, '#fbeec4'); poly([[-62, 238], [-16, 238], [110, 300], [-10, 300]], 'rgba(255,240,190,.3)');
      box(258, 24, 14, 214, '#7a5a44'); box(272, 26, 380, 210, '#8c6a5a'); for (let n = 0; n < 9; n++) box(300 + RN[n + 30] * 260, 40 + RN[n + 80] * 120, 26, 9, '#7d5c4d', 2); windowAt(388, 72, 30, 34, '#f4e6ba', '#c9b98a'); poly([[388, 110], [418, 110], [372, 230], [306, 230]], 'rgba(255,238,190,.13)');
      // 床
      box(326, 204, 130, 10, '#6d3f27', 2); for (const x of [330, 444]) box(x, 212, 8, 28, '#54301e', 1); box(324, 196, 134, 10, '#e2d2ac', 4); box(420, 184, 34, 14, '#f3e8cf', 6);
      if (p.asleep > 0.5) { const b = Math.sin(now * 1.1) * 1.2; put(338, 189, 1, () => person('ishbed', 0, 0, { h1: [10, -46], h2: [2, -44] }), Math.PI / 2 - 0.04); poly([[326, 204], [326, 186 - b * 0.3], [350, 180 - b * 0.4], [388, 177 - b], [398, 184], [398, 206], [340, 214]], '#8a5a78'); limb([[326, 206], [398, 206]], '#d9b060', 2.2); } else { poly([[326, 200], [352, 192], [380, 201], [390, 216], [372, 232], [350, 222], [330, 226]], '#8a5a78'); limb([[330, 226], [350, 222], [372, 232], [390, 216]], '#d9b060', 2.2); }
      // 麦子口袋
      sack(24, 236, 1.1); sack(58, 238, 1.05, '#bfa374'); sack(92, 236, 1.1); box(120, 214, 38, 24, '#7a5238', 2); poly([[122, 214], [156, 214], [148, 205], [130, 205]], '#e6bd58');
      if (p.spill > 0.01) { const q = p.spill; put(206, 238, 1.1, () => sack(0, 0, 1), -1.35 * ramp(q, 0, 0.5)); const w = ramp(q, 0.25, 1); if (p.cx < 300) { poly([[166, 236], [160 - 70 * w, 243], [110, 247], [166, 246], [186, 240]], '#e6bd58'); for (let n = 0; n < 70; n++) { const x = 170 - RN[n] * 150 * w, y = 236 + RN[n + 70] * 20 * w; oval(x, y, 2.4, 1.5, n % 2 ? '#f0cf74' : '#cf9f3c', RN[n + 140] * 3); } } } else sack(196, 238, 1.05);
      // 两个人的影子、帘子
      const st = stride(p, B, 'bx', now, 5); if (p.bx > -300) { person('baanah', p.bx - 34, 242, { step: st === null ? null : st + 1, lean: 0.08, h1: [18, -56] }); person('rechab', p.bx + 4, 244, { step: st, lean: 0.1, h1: st === null ? [30, -66] : [18, -56] }); flatSack(p.bx - 40, 160, 1); }
      const o = p.stir, w = Math.sin(now * 2.4) * 3 * (o > 0 ? 1 : 0.3), L = lerp(258, 270, o), R0 = lerp(318, 286, o); poly([[256, 30], [322, 30], [R0 + w, 150], [R0 - 4 + w * 1.6, 236], [L - 8, 236], [L - 4, 140]], '#8c4a3a'); for (let n = 1; n < 4; n++) limb([[256 + n * 16, 32], [lerp(L, R0, n / 4) + w * 0.8, 234]], '#6f3629', 3); limb([[252, 30], [330, 30]], '#5a3a28', 5);
    });
  };
  /** 夜里的低谷。Hebron 在右边很远的坡上 */
  const road = ({ now, p, B }) => {
    const v = S.cam(p, now), st = stride(p, B, 'x', now, 7), sw = Math.sin(now * 0.9) > 0 ? 1 : 0; S.sky('night', v, now, { sun: [120, 40, 12], hills: ['#2a3160', '#222850'], y: 176 });
    lens(v, 0.7, () => { poly([[-1500, 220], [-200, 150], [-60, 206], [200, 214], [430, 206], [520, 160], [640, 130], [900, 110], [1900, 90], [1900, 900], [-1500, 900]], '#1d2246'); const X = 600; for (let n = 0; n < 9; n++) { const x = X + (n % 5) * 30 - (n > 4 ? -12 : 0), y = 136 - (n > 4 ? 20 : 0) - (n % 3) * 3; box(x - 12, y - 18, 25, 22, '#353c6c', 1); if (n % 2 === 0) { box(x - 4, y - 12, 6, 8, '#ffcf82', 1); glow(x, y - 8, 22, 0.5); } } });
    lens(v, 1, () => {
      flat(224, '#262b52'); poly([[-1500, 238], [1900, 238], [1900, 256], [-1500, 256]], '#3a4070'); for (let n = -8; n < 26; n++) { S.rock(n * 74 + 30, 230, 0.4 + RN[n + 30] * 0.4, '#343a66', '#2a2f56'); if (n % 3 === 0) S.bush(n * 74, 232, 0.6, '#2a3a50'); }
      const hx = p.x - (sw ? 0 : 40); person('baanah', p.x - 40, 244, { step: st === null ? null : st + 1.4, lean: 0.1, h1: sw ? null : [24, -48], h2: sw ? null : [18, -44], nod: sw ? 0 : 0.1 }); person('rechab', p.x, 246, { step: st, lean: 0.1, h1: sw ? [24, -48] : null, h2: sw ? [18, -44] : null }); bundle(hx + 22, 206, 0.8);
      for (const [x, w] of [[p.x - 40, 'a'], [p.x, 'b']]) oval(x + 2, 248, 22, 3, 'rgba(10,12,34,.4)');
    });
  };
  /** 送葬：棺木在前，大卫跟在后面 */
  const bier = ({ now, p, B }) => {
    const v = S.cam(p, now), st = stride(p, B, 'x', now, 4) ?? now * 2.4; S.sky('dusk', v, now, { sun: [330, 122, 16], hills: ['#8a5672', '#6d4662'], y: 196 });
    lens(v, 0.65, () => { for (let n = -4; n < 9; n++) S.house(n * 74 - 40, 214, 0.86, n % 3 === 0 ? 1 : 0, '#a97f6c', '#8a6458'); });
    lens(v, 1, () => {
      flat(226, '#8a6656'); const X = p.x + 40; for (const [w, o] of [['mansack', -30], ['mansack', 46]]) person(w, X + o, 236, { step: st + o, h1: [10, -76], nod: 0.2 });
      box(X - 58, 158, 128, 5, '#6d3f27', 2); g.beginPath(); g.moveTo(X - 46, 158); g.quadraticCurveTo(X - 40, 142, X - 10, 143); g.lineTo(X + 40, 140); g.quadraticCurveTo(X + 60, 142, X + 58, 158); g.closePath(); g.fillStyle = '#6f5a7a'; g.fill(); for (const u of [-20, 10, 38]) limb([[X + u, 143], [X + u + 2, 157]], '#54435d', 2);
      for (const [w, o] of [['mansack', -46], ['mansack', 60]]) person(w, X + o, 244, { step: st + o + 2, h1: [8, -80], nod: 0.2 });
      person('kingsack', p.x - 62, 244, { step: st, nod: 0.5, lean: 0.2, h1: [17, -78], h2: [12, -72] }); ['joabsack', 'mansack', 'womansack', 'mansack'].forEach((w, i) => person(w, p.x - 112 - i * 40, 240 + (i % 2) * 5, { step: st + i, nod: 0.35, k: 0.95 }));
    });
  };
  /** 希伯仑，大卫的屋子 */
  const heb = ({ now, p, B }) => {
    const v = S.cam(p, now); room(v, { c: '#d6c09a', d: '#c8ae84', dado: '#a98a62', floor: '#b0946c' });
    lens(v, 1, () => {
      box(-150, 92, 74, 146, '#7a5238', 2); box(-142, 100, 58, 138, '#f7e2b4'); poly([[-142, 238], [-84, 238], [40, 300], [-90, 300]], 'rgba(255,240,190,.25)'); windowAt(60, 74, 48, 56, '#f3d2a6', '#a8957f'); windowAt(190, 74, 48, 56, '#f3d2a6', '#a8957f'); windowAt(470, 74, 48, 56, '#f3d2a6', '#a8957f'); box(-20, 92, 34, 5, '#7a5238', 1); S.jar(-10, 92, 0.6); S.jar(8, 92, 0.5, '#a8543a');
      poly([[270, 34], [364, 34], [360, 172], [274, 172]], '#4a6f92'); for (let n = 0; n < 5; n++) limb([[282 + n * 18, 36], [283 + n * 18, 170]], '#3c5c7b', 3); limb([[274, 172], [360, 172]], '#f0b451', 3);
      poly([[60, 246], [350, 246], [366, 262], [40, 262]], '#8c3f44'); limb([[52, 254], [356, 254]], '#f0b451', 1.6); chair(330, 238, '#7a5238');
      if (p.put > 0.98) { oval(180, 250, 20, 3, 'rgba(60,30,30,.3)'); bundle(180, 250, 1.1); }
      for (const [w, x, n] of [['guard', p.guard - 60, 0], ['guard', p.guard - 22, 1]]) if (p.guard > -190) { const st = stride(p, B, 'guard', now); person(w, x, 242 + n * 3, { step: st === null ? null : st + n * 2, h1: [22, -58] }); limb([[x + 22, 262], [x + 22, 120]], '#c9a26a', 2.8); poly([[x + 18, 122], [x + 22, 106], [x + 26, 122]], '#d5dbe0'); }
      const st = stride(p, B, 'bx', now), bk = p.back, T = Math.sin(now * 2.4) * 3; person('baanah', p.bx - 42 - bk * 6, 244, { step: st === null ? null : st + 1.5, lean: 0.12 * (1 - bk), breath: Math.sin(now * 1.4) * 0.5, nod: bk * 0.15 });
      person('rechab', p.bx - bk * 20, 246, { step: st ?? (bk > 0.05 && bk < 0.95 ? now * 5 : null), lean: lerp(0.08, -0.2, bk), breath: Math.sin(now * (1.3 + bk * 2)) * 0.6, h1: p.put < 0.98 ? [26, -46] : bk > 0.05 ? [lerp(8, 20, bk), lerp(-40, -66, bk)] : p.say > 0.02 ? [lerp(8, 32, p.say), lerp(-40, -48 + T, p.say)] : null, h2: p.put < 0.98 ? [20, -42] : p.say > 0.02 ? [lerp(-4, 24, p.say), lerp(-40, -40 - T, p.say)] : null }); if (p.put < 0.98) { const q = ramp(p.put, 0.75, 0.98); bundle(lerp(p.bx + 24, 180, q), lerp(206, 250, q), lerp(0.85, 1.1, q)); }
      const u = p.up; person('davidking', lerp(328, 300, u), lerp(238, 244, u), { face: -1, sit: 1 - u, seat: 32, k: 1.03, lean: 0.16 * p.look, nod: 0.4 * p.look, breath: Math.sin(now * 1.1) * 0.6, h1: p.point > 0.02 ? [lerp(8, 38, p.point), lerp(-40, -74, p.point)] : p.tell > 0.02 ? [lerp(18, 16, p.tell), lerp(-42, -92, p.tell)] : null });
    });
  };
  /** 洗革拉：烧过的城，那个捧着冠来的人 */
  const zik = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [70, 118, 16], hills: ['#8f5a68', '#70485c'], y: 200 });
    lens(v, 0.8, () => { for (const [x, h, w] of [[-240, 70, 90], [-90, 50, 70], [60, 86, 60], [190, 46, 100], [330, 92, 74], [470, 60, 90], [640, 80, 70]]) { poly([[x, 226], [x, 226 - h], [x + w * 0.3, 226 - h - 8], [x + w * 0.45, 226 - h * 0.7], [x + w * 0.7, 226 - h * 0.8], [x + w, 226 - h * 0.4], [x + w, 226]], '#4a333c'); box(x + w * 0.2, 226 - h * 0.6, 10, 14, '#2a1c26'); } });
    lens(v, 1, () => {
      flat(226, '#7d5c52'); for (let n = 0; n < 12; n++) oval(-60 + RN[n] * 520, 240 + RN[n + 20] * 40, 14, 2.4, 'rgba(50,34,40,.4)'); for (let n = 0; n < 14; n++) { const u = ((RN[n + 40] + now * 0.03) % 1 + 1) % 1; oval(RN[n + 60] * 500 - 40 + u * 40, 220 - u * 150, 1.5, 1.2, 'rgba(230,210,200,.4)'); }
            if (p.no < 0.5) { const y = lerp(216, 178, p.up); person('amalekite', 150, 244, { sit: 1, seat: 12, legs: 'cross', lean: 0.15, nod: lerp(0.25, -0.1, p.up), h1: [31, y + 6 - 244], h2: [25, y + 6 - 244] }); crown(182, y, 1); glow(182, y - 4, 40, 0.4); } else { crown(170, 248, 1, 0.12); poly([[110, 246], [128, 238], [150, 240], [160, 248], [128, 251]], '#a5814f'); limb([[116, 246], [150, 244]], '#7f6138', 2); }
      person('david', 246, 244, { face: -1, nod: 0.2, breath: Math.sin(now * 1.2) * 0.6, lean: -0.04 }); person('joab', 300, 240, { face: -1 }); person('man2', 338, 242, { face: -1, nod: 0.2 });
    });
  };
  const crown = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -9, 14, 3.6, '#8a5f22'); poly([[-15, 0], [-15, -10], [-9, -7], [-7.5, -16], [-2.5, -9], [0, -20], [2.5, -9], [7.5, -16], [9, -7], [15, -10], [15, 0]], '#f4cf7d'); g.beginPath(); g.ellipse(0, 0, 15, 4, 0, 0, Math.PI); g.fillStyle = '#f4cf7d'; g.fill(); limb([[-14, -2.5], [0, 0.6], [14, -2.5]], '#c98f34', 2); oval(0, -6, 2.4, 2.4, '#c2413c'); for (const u of [-9, 9]) oval(u, -4.6, 1.7, 1.7, '#3f8f8a'); for (const [u, v] of [[-7.5, -16], [0, -20], [7.5, -16]]) oval(u, v, 1.8, 1.8, '#fff1c0'); }, rot);
  /** 希伯仑的池子 */
  const pool = ({ now, p, B }) => {
    const v = S.cam(p, now), st = stride(p, B, 'x', now, 5); S.sky('dusk', v, now, { sun: [60, 126, 17], hills: ['#8a5672', '#6a4460'], y: 190 });
    lens(v, 0.7, () => { for (let n = -3; n < 12; n++) S.house(n * 72 - 60, 210, 0.86, n % 3 === 1 ? 1 : 0, '#a97f6c', '#8a6458'); });
    lens(v, 1, () => {
      flat(222, '#94705c'); poly([[186, 232], [440, 232], [500, 268], [170, 268]], '#c4a688'); poly([[200, 237], [430, 237], [478, 263], [188, 263]], '#5a4a78'); poly([[210, 240], [330, 240], [300, 252], [200, 252]], '#c97a62'); for (let n = 0; n < 6; n++) { const x = 220 + n * 38 + Math.sin(now * 0.8 + n) * 5; limb([[x, 246 + (n % 3) * 5], [x + 22, 246 + (n % 3) * 5]], 'rgba(255,214,170,.45)', 1.6); }
      for (const [x, r] of [[262, 1.4], [292, 1.52]]) put(x, 229, 1, () => { limb([[0, 2], [0, -34]], '#cfd6da', 3.4); limb([[-6, 0], [6, 0]], '#c9964a', 3); limb([[0, 2], [0, 9]], '#5a3a28', 4); }, r); put(214, 232, 1, () => poly([[-22, -3], [-8, -8], [14, -6], [22, 0], [0, 3], [-18, 2]], '#cdb283'));
      for (const [w, o, n] of [['woman', 0, 0], ['woman2', -46, 1], ['child', -78, 2]]) { const k = w === 'child' ? 0.6 : 0.98, x = p.x + o; person(w, x, 246 + n * 2, { k, step: st === null ? null : st + n * 2, h1: w === 'child' ? null : [10, -92], nod: st === null ? 0.12 : 0 }); if (w !== 'child') S.jar(x + 3, 246 + n * 2 - 100, 0.72, n ? '#a8603c' : '#c2713f'); }
    });
  };
  /** 押尼珥的坟墓：山壁上的一个洞 */
  const tomb = ({ now, p, B }) => {
    const v = S.cam(p, now), st = stride(p, B, 'x', now, 4); S.sky('night', v, now, { sun: [90, 44, 12], hills: ['#2c325e', '#232850'], y: 200 });
    lens(v, 1, () => {
      flat(230, '#3a3a5c'); poly([[190, 240], [200, 150], [236, 96], [310, 70], [420, 60], [600, 40], [1900, 20], [1900, 260], [190, 260]], '#565474'); poly([[236, 96], [310, 70], [330, 120], [290, 150]], '#65628a'); poly([[420, 60], [470, 120], [440, 190], [500, 240], [700, 240], [700, 30]], '#4a4868');
      g.beginPath(); g.moveTo(262, 240); g.lineTo(262, 178); g.quadraticCurveTo(290, 146, 318, 178); g.lineTo(318, 240); g.closePath(); g.fillStyle = '#ffce86'; g.fill(); glow(290, 204, 100, 0.55); oval(362, 210, 31, 31, '#7a7696'); limb([[348, 190], [358, 204], [352, 220], [362, 232]], '#605c7c', 2.4); limb([[374, 196], [382, 210]], '#605c7c', 2.4);
      person('davidking', p.x - 52, 246, { step: st, nod: 0.35, lean: 0.06 }); person('servant', p.x, 246, { step: st === null ? null : st + 1, h1: [25, -50], h2: [20, -46], nod: 0.3 }); put(p.x + 24, 198, 1, () => { box(-15, -16, 30, 18, '#e8dcc2', 4); limb([[-15, -8], [15, -8]], '#a8543a', 3); });
      person('guard', p.x + 48, 244, { step: st === null ? null : st + 2, h1: [20, -78] }); const lx = p.x + 68; limb([[lx, 172], [lx, 146]], '#8a5a34', 3.4); S.blaze(lx, 148, 11, 22, now); for (const [x, w] of [[p.x - 92, 'man'], [p.x - 128, 'elder']]) person(w, x, 244, { step: st, nod: 0.3 });
    });
  };
  /** 墓里：并排的两处，两盏灯 */
  const niche = ({ now, p }) => {
    const v = S.cam(p, now); wash(['#2a2438', '#3a3046', '#463a50']);
    lens(v, 1, () => {
      for (let n = 0; n < 26; n++) box(-200 + RN[n] * 800, 20 + RN[n + 40] * 200, 40, 10, 'rgba(120,104,130,.16)', 4); box(-1600, 214, 3600, 700, '#2c2436');
      for (const [x, w] of [[120, 1], [280, 0]]) { g.beginPath(); g.moveTo(x - 62, 188); g.lineTo(x - 62, 120); g.quadraticCurveTo(x, 66, x + 62, 120); g.lineTo(x + 62, 188); g.closePath(); g.fillStyle = '#1b1626'; g.fill(); box(x - 70, 186, 140, 12, '#6f6480', 2); if (w) { g.beginPath(); g.moveTo(x - 54, 186); g.quadraticCurveTo(x - 48, 164, x, 166); g.quadraticCurveTo(x + 50, 160, x + 54, 186); g.closePath(); g.fillStyle = '#d9cdb4'; g.fill(); for (const u of [-28, 2, 30]) limb([[x + u, 167], [x + u + 2, 185]], '#b8aa8c', 2); } else { box(x - 24, 160, 48, 26, '#e8dcc2', 5); limb([[x - 24, 172], [x + 24, 172]], '#a8543a', 4); } }
      oil(200, 198, 1.2, now, lerp(0.35, 1, p.on)); glow(200, 180, 170, 0.35 * p.on);
    });
  };
  /** 希伯仑城外，往北的路 */
  const north = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('dawn', v, now, { sun: [300, 124, 17], hills: ['#a8889a', '#8c7480'], y: 180 });
    lens(v, 1, () => {
      poly([[-1500, 216], [100, 206], [300, 190], [520, 206], [1900, 214], [1900, 1200], [-1500, 1200]], '#b59a78'); poly([[60, 300], [170, 300], [226, 236], [286, 212], [300, 191], [294, 191], [262, 210], [176, 236]], '#e2caa0'); for (let n = 0; n < 7; n++) S.bush(150 + n * 62, 226 + (n % 3) * 9, 0.7, '#7f8a62'); S.tree(410, 236, 1.1, '#6f8a5e', '#5a744e');
      box(-900, 96, 944, 154, '#c9a882'); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 330, 110 + RN[n + 30] * 120, 24, 9, '#b5936c', 2); for (let n = 0; n < 12; n++) box(-186 + n * 20, 84, 12, 14, '#c9a882', 1); box(38, 70, 40, 180, '#d6b792'); for (let n = 0; n < 3; n++) box(38 + n * 15, 58, 10, 14, '#d6b792', 1); box(50, 98, 8, 18, '#5a4334', 1); box(-40, 148, 54, 102, '#6d3f27', 2);
      person('guard', 100, 244, { k: 0.8, h1: [19, -58] }); limb([[115, 250], [115, 146]], '#c9a26a', 2.4); poly([[111, 148], [115, 134], [119, 148]], '#d5dbe0');
      const d = ramp(p.dust, 0.5, 1); for (let n = 0; n < 4; n++) oval(297 + n * 3 - 5, 188 - n * 2 + Math.sin(now * 1.2 + n), 5 + n * 2, 3 + n, `rgba(250,226,184,${0.55 * d})`);
    });
  };
  return { court, courtE: court, street, streetB: street, streetC: street, boy, boyB: boy, gilboa, flee, inside, insideB: inside, insideC: inside, road, bier, heb, hebB: heb, zik, pool, tomb, niche, north };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
