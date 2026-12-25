// 《列王纪上》第 13 章，「讲成故事」的写法：一个连王的饭都不肯吃的人，被一位白胡子先知一句谎话叫了回去；路上站着狮子和驴。
// 遗体不画：路上只有驴、狮子、掉下的手杖和空水袋。耶和华的话只画上面来的光；老先知说谎的那一刻，天上是空的。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { RN, chain } from './people.js';

const LOOKS = {
  godman: { ...FOLK.man, skin: '#a86f48', hair: '#33221c', beard: '#33221c', cloth: '#c4683c', top: '#c4683c', shade: '#9a4d2a', sash: '#ead9b0', wrap: '#efe2c4', band: '#9a4d2a' },
  oldp: { ...FOLK.elder, cloth: '#8a80a4', top: '#8a80a4', shade: '#6a6184', sash: '#d9b878', wrap: '#ded8e6', band: '#6a6184' },
  son1: { ...FOLK.brother, cloth: '#6f8f86', top: '#6f8f86', shade: '#547068' }, son2: { ...FOLK.brother2, cloth: '#b98a4a', top: '#b98a4a', shade: '#936b34', beard: undefined },
  priest: { ...FOLK.man, cloth: '#efe6d2', top: '#efe6d2', shade: '#cbbf9f', sash: '#b8433a', turban: '#efe6d2' }, abijah: { ...FOLK.child, cloth: '#5f9a82', top: '#5f9a82', shade: '#467763', sash: '#f0b451' },
};
const m1 = (x) => ((x % 1) + 1) % 1;
const mix = (a, b, k) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), cl(k)))).join(',')})`;

const ALT = { cx: 200, cy: 140, z: 0.8, mx: -40, shout: 0, kf: 1, arm: 0, dry: 0, crack: 0, ash: 0, beg: 0, pray: 0, ask: 0, tray: 0, no: 0, gd: 0, dusk: 0 };
const OAK = { cx: 220, cy: 140, z: 0.85, ox: -120, off: 0, rise: 0, no: 0, up: 0, give: 0, look: 0 };
const TAB = { cx: 200, cy: 150, z: 1.1, light: 0, cry: 0, cup: 0, eat: 1 };
const ROAD = { cx: 200, cy: 150, z: 0.9, ox: -140, near: 0 };
const START = {
  altar: ALT, altarSplit: { ...ALT, mx: 104, kf: -1, arm: 1, dry: 1, cx: 260, z: 1.3 }, altarBeg: { ...ALT, mx: 104, kf: -1, arm: 1, dry: 1, crack: 1, ash: 1, z: 1.2 },
  altarFood: { ...ALT, mx: 104, kf: -1, crack: 1, ash: 1, z: 1.1, cx: 180, cy: 146 }, altarGo: { ...ALT, mx: 104, kf: -1, crack: 1, ash: 1, tray: 1, no: 0.4, z: 1.2 },
  cradle: { cx: 200, cy: 150, z: 1.1 }, hand: { cx: 200, cy: 150, z: 1, dry: 0 }, heal: { cx: 200, cy: 150, z: 1, dry: 1 }, call: { cx: 190, cy: 140, z: 0.95, a: 0 }, fork: { cx: 150, cy: 150, z: 1, u: 0 },
  sons: { cx: 200, cy: 150, z: 1.05, talk: 0, ask: 0 }, yard: { cx: 190, cy: 150, z: 1.1, up: 0 }, chase: { cx: 120, cy: 150, z: 1, u: 0, dawn: 0 }, chaseAgain: { cx: 120, cy: 150, z: 1, u: 0, dawn: 1 },
  oak: OAK, sky: { cx: 200, cy: 150, z: 1 }, oakStand: { ...OAK, ox: 100, off: 1, cx: 230, cy: 150, z: 2 }, back: { cx: 160, cy: 150, z: 1, u: 0 },
  table: TAB, crumbs: { cx: 200, cy: 190, z: 1.8 }, tableHalf: { ...TAB, light: 0.4, cry: 1, cup: 1, cx: 160, z: 1.7 }, bye: { cx: 200, cy: 150, z: 1.1, give: 0 },
  ride: { cx: 230, cy: 150, z: 0.9, u: 0 }, road: ROAD, roadMid: { ...ROAD, cx: 250, cy: 170, z: 1.1 }, news: { cx: 200, cy: 150, z: 1.05, in: 0 }, left: { cx: 200, cy: 190, z: 1.6 },
  roadLate: { ...ROAD, cx: 240, cy: 170, z: 1.3, near: 1 }, leave: { cx: 200, cy: 150, z: 1, u: 0 }, tomb: { cx: 210, cy: 145, z: 0.95, open: 1, mourn: 0, talk: 0 }, tombShut: { cx: 210, cy: 145, z: 1.1, open: 0, mourn: 0, talk: 0 },
  altarLate: { ...ALT, mx: -400, crack: 1, ash: 1, dusk: 1, cx: 300, cy: 170, z: 1.5 }, pick: { cx: 180, cy: 150, z: 1.2, u: 0 }, choose: { cx: 200, cy: 150, z: 1 }, dimming: { cx: 200, cy: 140, z: 0.9, u: 0 }, court: { cx: 150, cy: 155, z: 1.1, u: 0 },
};
export const BEATS = chain(START, [
  ['伯特利的坛上冒着烟', 'altar', 7, { cx: 230, cy: 146, z: 1.1 }],
  ['人群后面挤进来一个人', 'altar', 7, { mx: 90, cx: 70, cy: 150, z: 1.5 }],
  ['他没有看王。他冲着坛喊', 'altar', 5, { mx: 104, shout: 1, cx: 190, cy: 146, z: 1.25 }],
  ['大卫家要生一个儿子', 'cradle', 8, { cx: 206, cy: 170, z: 1.7 }],
  ['约西亚要把在这里烧香的祭司', 'altar', 7, { mx: 104, shout: 1, kf: 1, cx: 316, cy: 160, z: 1.8 }],
  ['那个孩子还没有出生', 'altar', 6, { shout: 0, kf: -1, cx: 170, cy: 140, z: 0.85 }],
  ['坛上的灰要倒出来', 'altar', 6, { shout: 1, cx: 104, cy: 146, z: 2 }],
  ['耶罗波安从坛上伸出手', 'altar', 5, { shout: 0, arm: 1, gd: 1, cx: 176, cy: 144, z: 1.5 }],
  ['卫兵还没有动', 'hand', 7, { dry: 1, cx: 232, cy: 142, z: 1.6 }],
  ['坛从中间裂开了', 'altarSplit', 7, { crack: 1, ash: 1, cx: 284, cy: 176, z: 1.7 }],
  ['耶罗波安看着灰', 'altarSplit', 6, { cx: 222, cy: 150, z: 2.1 }],
  ['求你向耶和华你的上帝求情', 'altarBeg', 6, { beg: 1, cx: 180, cy: 148, z: 1.55 }],
  ['手指先动了一下', 'heal', 8, { dry: 0, cx: 222, cy: 146, z: 1.55 }],
  ['王的口气变了', 'altarFood', 6, { ask: 1, tray: 1, cx: 190, cy: 150, z: 1.4 }],
  ['上帝的人赶了一路', 'altarFood', 6, { cx: 112, cy: 168, z: 2.2 }],
  ['你就是把你家的一半给我', 'altarFood', 7, { no: 1, cx: 150, cy: 148, z: 1.7 }],
  ['他出门以前，耶和华吩咐过他', 'call', 9, { a: 1, cx: 196, cy: 130, z: 1.1 }],
  ['三样，他一样也没有忘', 'fork', 9, { u: 1, cx: 236, cy: 150, z: 1.15 }],
  ['伯特利城里住着一位老先知', 'sons', 7, { talk: 0.3, cx: 214, cy: 148, z: 1.25 }],
  ['儿子们抢着讲', 'sons', 7, { talk: 1, cx: 140, cy: 150, z: 1.6 }],
  ['他从哪条路走的？', 'sons', 5, { ask: 1, talk: 0, cx: 268, cy: 158, z: 2.2 }],
  ['儿子们指给他看', 'yard', 6, { up: 0, cx: 180, cy: 160, z: 1.5 }],
  ['他骑上驴，出城去追', 'chase', 8, { u: 1, cx: 250, cy: 150, z: 1.1 }],
  ['他坐在一棵橡树底下', 'oak', 8, { cx: 262, cy: 158, z: 1.5 }],
  ['你是从犹大来的那位上帝的人吗', 'oak', 7, { ox: 120, cx: 190, cy: 146, z: 1.15 }],
  ['跟我回家，吃点饭吧', 'oak', 6, { give: 1, cx: 132, cy: 140, z: 1.8 }],
  ['又是这句话。他今天', 'oak', 6, { give: 0, look: 1, cx: 268, cy: 184, z: 2.4 }],
  ['我不能跟你回去，也不能跟你进去', 'oak', 7, { no: 1, cx: 220, cy: 160, z: 1.5 }],
  ['老人没有走。他从驴背上下来', 'oak', 6, { off: 1, no: 0, cx: 190, cy: 150, z: 1.25 }],
  ['我也是先知，和你一样', 'oak', 6, { give: 0.6, cx: 200, cy: 148, z: 2.1 }],
  ['有一位天使奉耶和华的话', 'oak', 8, { up: 1, give: 0, cx: 212, cy: 164, z: 1.4 }],
  ['上帝的人抬起头', 'oak', 7, { up: 0, look: 0, cx: 252, cy: 186, z: 2 }],
  ['王请他的时候，他头也没有回', 'oakStand', 6, { rise: 1, cx: 230, cy: 148, z: 1.5 }],
  ['两个人一前一后', 'back', 8, { u: 1, cx: 230, cy: 146, z: 1.1 }],
  ['饼还在桌上', 'table', 6, { cup: 1, cx: 224, cy: 156, z: 1.5 }],
  ['这一次是真的', 'table', 7, { light: 1, cx: 250, cy: 116, z: 1.15 }],
  ['他对着客人喊起来', 'table', 7, { light: 0.5, cry: 1, cx: 214, cy: 142, z: 1.4 }],
  ['他回来了，吃了，喝了', 'crumbs', 7, { cx: 204, cy: 196, z: 2.5 }],
  ['手里还拿着半块饼', 'tableHalf', 7, { light: 0, cx: 128, cy: 172, z: 2.5 }],
  ['吃完了，老先知替他备好了驴', 'bye', 7, { give: 1, cx: 190, cy: 150, z: 1.4 }],
  ['他一个人走了', 'ride', 9, { u: 1, cx: 250, cy: 156, z: 1.1 }],
  ['后来经过那里的人', 'road', 7, { cx: 130, cy: 150, z: 1.1 }],
  ['驴站在路上，没有跑', 'roadMid', 8, { cx: 306, cy: 186, z: 1.6 }],
  ['他们跑进城，见人就说', 'news', 6, { in: 1, cx: 180, cy: 150, z: 1.2 }],
  ['这是那位违背了耶和华的话', 'news', 7, { cx: 264, cy: 150, z: 2 }],
  ['是谁把那个人从路上叫回来的', 'left', 6, { cx: 150, cy: 194, z: 2.4 }],
  ['还是这句话。他又出了城', 'chaseAgain', 7, { u: 1, cx: 250, cy: 146, z: 1 }],
  ['狮子还在，驴也还在', 'roadLate', 7, { cx: 338, cy: 194, z: 2.3 }],
  ['老先知下了驴，从狮子面前', 'roadLate', 8, { ox: 206, cx: 280, cy: 166, z: 1.4 }],
  ['他把那个人抬到驴上', 'leave', 8, { u: 1, cx: 192, cy: 172, z: 1.3 }],
  ['他打开自己的坟墓', 'tomb', 7, { cx: 240, cy: 152, z: 1.3 }],
  ['哎呀，我的兄弟啊', 'tomb', 7, { mourn: 1, cx: 180, cy: 150, z: 1.05 }],
  ['老先知对儿子们说', 'tombShut', 8, { talk: 1, cx: 200, cy: 152, z: 1.6 }],
  ['坛还裂着。风把灰', 'altarLate', 7, { cx: 316, cy: 190, z: 2 }],
  ['耶罗波安的手好了', 'pick', 8, { u: 0.4, cx: 250, cy: 150, z: 1.25 }],
  ['他伸出手，又点了一个人', 'choose', 6, { cx: 184, cy: 150, z: 1.35 }],
  ['这件事成了他一家的罪', 'dimming', 8, { u: 1, cx: 200, cy: 150, z: 1.15 }],
  ['那时候，他的儿子亚比雅', 'court', 8, { u: 1, cx: 220, cy: 176, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, LOOKS), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, flat, sky, tree, rock, bush, donkey, staff, dust, house, oil } = S;
  const br = (now, o = 0) => Math.sin(now * 1.25 + o) * 0.55;
  const ground = (c, c2, y = 226) => { flat(y, c); for (let n = 0; n < 46; n++) box(-760 + RN[n] * 1900, y + 8 + RN[n + 60] * 90, 14 + RN[n + 9] * 20, 2.2, c2, 1); };
  const smoke = (x, y, k, now, a = 0.45, c = '225,214,204') => { for (let n = 0; n < 8; n++) { const u = m1(now * 0.07 + n / 8); oval(x + Math.sin(u * 4 + n) * 8 * k + u * 26 * k, y - u * 110 * k, (5 + u * 16) * k, (4 + u * 12) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  /** 水袋：full 0 瘪 */
  const skin = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-8, -3], [-3, -12], [3, -13], [9, -4], [6, 1], [-5, 1]], '#7a4f34'); poly([[-3, -2], [2, -10], [6, -4], [3, 0]], '#5f3b27'); limb([[1, -12], [4, -18]], '#5f3b27', 3.4); limb([[2, -15], [6, -16]], '#d9b888', 1.6); }, rot);
  /** 狮子，头朝右，脚在 y */
  const lion = (x, y, k, now, { face = 1, go = 0, look = 0 } = {}) => put(x, y, k, () => {
    const c = '#c8924e', d = '#a87338', M = '#7a4722', t = Math.sin(now * 1.1) * 5; const leg = (u, q, o, hind) => { const w = go ? Math.sin(now * 3.4 + o) * 8 : 0; limb(hind ? [[u, -32], [u - 6 + w * 0.3, -17], [u + 1 + w, -4]] : [[u, -32], [u + 1 + w * 0.4, -17], [u + w, -4]], q, 8.4); limb([[u + w + (hind ? 1 : 0), -3], [u + w + 6, -3]], q, 6.4); };
    limb([[-36, -44], [-50, -38], [-55, -22 + t * 0.4], [-62, -20 + t]], d, 3.6); oval(-64, -20 + t, 5.4, 3.8, M, 0.4);
    leg(-24, d, 2, 1); leg(24, d, 4, 0); oval(-20, -42, 19, 13.5, c); oval(2, -41, 25, 12, c); oval(20, -43, 17, 15.4, c); oval(-2, -33, 18, 4, d); leg(-30, c, 0, 1); leg(17, c, 1.4, 0);
    put(34, -56, 1, () => { oval(-3, 3, 18, 20.5, M); oval(-7, 12, 13, 14, M); oval(1, -1, 14.6, 15.6, '#955a2c'); poly([[-6, -9], [-5, -17], [1, -18], [4, -11]], d); oval(6, 0, 9.6, 10, c); oval(14, 4.4, 7, 5.2, '#e2ba82'); oval(19.6, 1.8, 2.8, 2.1, '#33201c'); limb([[13, 8.6], [19, 7.4]], '#8a5a34', 1.3); }, look * 0.22 + Math.sin(now * 0.8) * 0.02);
  }, 0, face);
  /** 骑驴的人，驴脚在 (x, y) */
  const rider = (who, x, y, now, { go = 1, face = 1, h1, k = 1 } = {}) => { const q = go ? Math.abs(Math.sin(now * 5)) * 1.4 : 0; donkey(x, y, 1.5 * k, now, { face, go, load: 1 }); person(who, x - 10 * face * k, y - (40 + q) * k, { k, face, sit: 1, seat: 24, lean: 0.06, breath: br(now), h1: h1 ?? [22, -42], h2: [18, -40] }); limb([[x + 12 * face * k, y - 81 * k], [x + 54 * face * k, y - 72 * k]], '#5f3b27', 1.6 * k); };
  const calf = (x, y, k) => put(x, y, k, () => { const G = '#e9b44c', D = '#c08a2c'; box(-34, 0, 68, 8, '#a58a66', 1); box(-28, 8, 56, 54, '#c2a980'); box(8, 8, 20, 54, '#a58a66'); for (const u of [-18, 14]) limb([[u, -20], [u, -2]], D, 6); for (const u of [-13, 19]) limb([[u, -20], [u, -2]], G, 6); oval(0, -28, 25, 11, G); oval(14, -31, 12, 11, G); limb([[16, -32], [27, -42]], G, 10); oval(32, -42, 8, 6, G, 0.3); limb([[27, -47], [28, -54], [33, -56]], '#fbe6a8', 2.6); limb([[-24, -31], [-28, -18]], D, 2.6); oval(-4, -33, 14, 3, '#fbe6a8'); });
  /** 伯特利的坛，底边中点 (x, y)。crack 裂开多少；ash 灰流出多少（往左流） */
  function bigAltar(x, y, now, crack, ash, fire = 1) {
    const c = '#c4aa84', d = '#a08762', e = '#dcc7a2';
    const half = (s) => put(x + s * crack * 9, y, 1, () => {
      const jag = [[0, 0], [5, -14], [-4, -28], [4, -42], [-2, -58], [3, -70]]; poly(s < 0 ? [[-48, 0], ...jag, [-44, -70]] : [[48, 0], ...jag, [44, -70]], s < 0 ? c : mix(c, d, crack));
      const L = s < 0 ? -1 : 1; for (let r = 0; r < 4; r++) limb([[L * 46, -16 - r * 15], [L * 8, -16 - r * 15]], 'rgba(90,66,44,.32)', 1.6); for (let r = 0; r < 4; r++) limb([[L * (18 + (r % 2) * 13), -3 - r * 15], [L * (18 + (r % 2) * 13), -14 - r * 15]], 'rgba(90,66,44,.32)', 1.6);
      box(L < 0 ? -52 : 3, -78, 49, 9, e, 1); poly([[L * 52, -76], [L * 40, -76], [L * 50, -92]], e);
    }, s * crack * 0.07);
    if (crack > 0.02) { poly([[x - 9 * crack, y], [x - 9 * crack - 2, y - 76], [x + 9 * crack + 2, y - 76], [x + 9 * crack, y]], '#3a2a2a'); }
    half(1); half(-1);
    oval(x, y - 79, 34 * (1 - ash * 0.7), 5, '#6a5f5c'); if (fire && ash < 0.9) S.blaze(x, y - 78, 34, 22 * (1 - ash), now);
    if (ash > 0.02) { const A = '#b7b0ac', B = '#958d8b'; poly([[x - 7, y - 60], [x + 7, y - 62], [x + 11, y], [x - 16, y]], B); poly([[x - 4, y - 60], [x + 3, y - 60], [x + 2, y], [x - 10, y]], A); const w = 92 * ash; g.beginPath(); g.moveTo(x + 26 * ash, y + 3); g.quadraticCurveTo(x - 6, y - 26 * ash, x - w * 0.5, y - 4); g.quadraticCurveTo(x - w * 0.8, y - 1, x - w, y + 4); g.closePath(); g.fillStyle = A; g.fill(); g.beginPath(); g.moveTo(x + 26 * ash, y + 3); g.quadraticCurveTo(x, y - 12 * ash, x - w * 0.6, y + 2); g.closePath(); g.fillStyle = B; g.fill(); if (ash < 0.98 || !fire) for (let n = 0; n < 12; n++) { const u = m1(now * 0.35 + n / 12); oval(x - 6 - u * (fire ? 40 : 190) - RN[n] * 14, y - 40 - RN[n + 9] * 20 + u * (fire ? 40 : 26) - Math.sin(u * 3) * 14, 2.4, 1.8, `rgba(190,184,180,${0.75 * Math.sin(Math.PI * u)})`); } }
  }
  const room = (v, now, { win = '#a8d0dc', night = 0 } = {}) => { wash(['#5f4a46', '#8a6a58', '#a8846a']); lens(v, 1, () => {
    box(-1600, -900, 3600, 1130, night ? '#8a6654' : '#b48e6c'); for (let n = 0; n < 60; n++) box(-760 + RN[n] * 1900, -60 + RN[n + 40] * 270, 24, 4, night ? 'rgba(60,34,34,.18)' : 'rgba(96,64,44,.18)', 2); box(-1600, 18, 3600, 12, '#5d3f30'); for (let n = -14; n < 22; n++) box(n * 58, 8, 13, 13, '#7d5742', 2);
    box(-1600, 228, 3600, 900, night ? '#5f463e' : '#80604a'); box(-1600, 228, 3600, 3, 'rgba(50,30,26,.5)'); poly([[40, 238], [360, 238], [392, 262], [8, 262]], '#8f4a44'); limb([[18, 254], [382, 254]], '#e0b878', 2);
    box(64, 78, 48, 52, '#6d4c3a', 3); box(69, 83, 38, 42, win, 1); limb([[88, 83], [88, 125]], '#6d4c3a', 3); box(322, 96, 40, 34, '#6d4c3a', 3); box(326, 124, 32, 4, '#c9a06a'); S.jar(336, 124, 0.62); S.jar(352, 124, 0.5, '#a08a6a'); }); };
  const bread = (x, y, k = 1, half = 0) => put(x, y, k, () => { if (half) { poly([[-9, 0], [-8, -6], [-1, -8], [2, -5], [0, -2], [3, 0]], '#c98d4c'); poly([[-1, -8], [2, -5], [0, -2], [3, 0], [6, -1], [4, -6]], '#f0d6a0'); } else { oval(0, -4, 11, 5, '#b87a3e'); oval(-1, -5.4, 8.4, 3.2, '#dba65e'); } });
  const cup = (x, y, k = 1) => put(x, y, k, () => { poly([[-5, -12], [5, -12], [4, 0], [-4, 0]], '#a8583a'); limb([[-5, -12], [5, -12]], '#d98a5a', 2); });

  /** 坛前。人群在左，王与坛在右边的石台上（y 232） */
  function altar({ now, p, B }) {
    const v = cam(p, now), D = p.dusk; sky(D ? 'dusk' : 'day', v, now, { sun: D ? [70, 160, 16] : [80, 34, 14], hills: D ? ['#8a5468', '#6a4058'] : ['#a3a98c', '#8b9670'], y: 204 });
    lens(v, 1, () => {
      ground(D ? '#a5765e' : '#cbb184', D ? 'rgba(80,46,50,.3)' : 'rgba(120,92,60,.28)', 222); for (const [x, k] of [[-210, 0.9], [-120, 0.8], [520, 0.9]]) house(x, 226, k, D);
      box(196, 232, 420, 9, D ? '#c09a7c' : '#e2cfa8', 1); box(186, 240, 440, 9, D ? '#a07c66' : '#c2aa80', 1); calf(420, 170, 1);
      if (!D) { [['man', -96, 0.86], ['woman', -66, 0.84], ['man2', -34, 0.88], ['elder', -8, 0.86], ['woman2', 22, 0.84], ['servant', 46, 0.88], ['child', 4, 0.52]].forEach(([w, x, k], n) => person(w, x, 232 + (n % 2) * 4, { k, face: 1, breath: br(now, n) })); person('priest', 366, 232, { face: -1, breath: br(now, 2), h1: [14, -56] }); }
      bigAltar(308, 232, now, p.crack, p.ash, D ? 0 : 1); if (p.ash < 0.5) smoke(308, 146, 1, now, 0.6); if (D) smoke(308, 160, 0.5, now, 0.25);
      if (D) return;
      const go = Math.abs(p.mx - B.p.mx) > 2; for (const [x, n] of [[34, 0], [-14, 1]]) { const q = p.gd * 14; person('soldier', x + q, 247, { face: 1, breath: br(now, n), lean: p.gd * 0.14, h1: [22, -56] }); limb([[x + q + 22, 249], [x + q + 22, 132]], '#8a5f3c', 2.8); poly([[x + q + 18, 134], [x + q + 22, 116], [x + q + 26, 134]], '#dfe4ea'); }
      const s = p.shout, no = p.no, pr = p.pray; person('godman', p.mx, 248, { face: 1, step: go ? now * 6 : null, breath: br(now), lean: 0.03 + s * 0.1, nod: s * -0.18, h1: s > 0.02 ? [lerp(8, 36, s), lerp(-40, -86, s)] : no > 0.02 ? [lerp(8, 30, no), lerp(-40, -66, no)] : null }); skin(p.mx - 11, 214, 1.05);
      const a = p.arm, bg = p.beg, q = p.ask, kf = p.kf < 0 ? -1 : 1; person('jeroboam', 230, 232, { face: kf, breath: br(now, 1), lean: a * 0.06 + bg * 0.1, nod: bg * 0.2, h1: a > 0.02 ? [lerp(14, 44, a), lerp(-54, -78, a)] : q > 0.02 ? [lerp(10, 34, q), lerp(-44, -60, q)] : [18, -56], h2: bg > 0.02 ? [lerp(-4, 24, bg), lerp(-40, -62, bg)] : q > 0.02 ? [lerp(-5, -26, q), lerp(-40, -58, q)] : null });
      if (a < 0.02 && q < 0.02 && p.ash < 0.1) { poly([[230 + kf * 14, 170], [230 + kf * 26, 170], [230 + kf * 23, 177], [230 + kf * 17, 177]], '#d9a94c'); smoke(230 + kf * 20, 168, 0.28, now, 0.6); }
      if (p.dry > 0.02) fade(p.dry, () => put(230, 232, 1, () => { limb([[24, -79], [42, -79.4]], '#857c70', 5); oval(45, -79.4, 3.6, 3.4, '#857c70'); for (const e of [-3, 0, 3]) limb([[46, -79.4 + e * 0.5], [53, -79.4 + e]], '#857c70', 1.7); }, 0, kf));
      if (p.tray > 0.02) { const x = lerp(400, 268, p.tray); person('servant', x, 233, { face: -1, breath: br(now, 3), step: p.tray < 0.96 ? now * 5 : null, h1: [24, -60], h2: [20, -60] }); box(x - 42, 171, 36, 4, '#d9a94c', 2); oval(x - 24, 166, 13, 7, '#8f4a2a'); oval(x - 27, 163.6, 7, 3, '#c97a44'); limb([[x - 12, 166], [x - 5, 163]], '#f3e6cc', 3); smoke(x - 24, 160, 0.34, now, 0.55); }
    });
  }
  /** 还没有人睡的摇篮 */
  function cradle({ now, p }) { const v = cam(p, now); wash(['#2a2550', '#4a3a62', '#6a5068']); lens(v, 1, () => { box(-1600, 230, 3600, 900, '#4a384e'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 260, 26, 4, 'rgba(20,16,36,.18)', 2); box(150, 40, 104, 96, '#6d5468', 4); box(158, 48, 88, 80, '#182250', 2); for (let n = 0; n < 12; n++) oval(162 + RN[n] * 80, 52 + RN[n + 20] * 46, 0.9, 0.9, `rgba(240,236,255,${0.5 + 0.4 * Math.sin(now * 1.5 + n)})`); poly([[158, 128], [158, 112], [172, 108], [172, 98], [186, 98], [186, 106], [204, 104], [204, 92], [220, 92], [220, 106], [246, 110], [246, 128]], '#2f3260'); for (const x of [178, 210]) box(x, 112, 4, 5, '#ffcf82');
    glow(202, 60, 60, 0.25, '200,215,255'); poly([[158, 128], [246, 128], [290, 260], [110, 260]], 'rgba(170,190,255,.08)'); const r = Math.sin(now * 0.9) * 0.05; put(206, 232, 1, () => { limb([[-44, 0], [-20, 6], [20, 6], [44, 0]], '#7a4a2c', 5); poly([[-46, -40], [46, -40], [36, -4], [-36, -4]], '#a8703c'); for (const u of [-28, -10, 8, 26]) limb([[u, -38], [u * 0.84, -6]], '#7a4a2c', 2); box(-50, -45, 100, 7, '#c08a50', 3); poly([[-40, -44], [40, -44], [34, -54], [-30, -56]], '#3f6f9f'); limb([[-38, -46], [38, -46]], '#f0b451', 2.4); oval(-26, -54, 12, 5, '#ead9b4'); }, r); oil(300, 226, 1.2, now); box(286, 226, 28, 5, '#7a4a2c', 1); box(290, 230, 5, 22, '#5f3a24'); box(305, 230, 5, 22, '#5f3a24'); }); }
  /** 近看那只手，朝左指着 */
  function hand({ s, now, p, B }) { const v = cam(p, now), k = p.dry, tr = B.set === 'heal' ? Math.sin(now * 11) * 1.6 * k * (1 - k) * 4 : k < 0.95 ? Math.sin(now * 17) * 1.2 : 0, dn = B.set === 'heal' ? ramp(s, 3, 6.5) : 0; sky('day', v, now, { hills: ['#a3a98c', '#8b9670'], y: 214 }); lens(v, 1, () => { flat(238, '#cbb184'); const S1 = mix('#9a623f', '#7d766c', k), S2 = mix('#7d4c30', '#5f5850', k), w = lerp(1, 0.72, k); put(330, 140, 1.25, () => {
    poly([[20, -40], [180, -56], [190, 70], [20, 38]], '#4f7f6a'); poly([[20, 12], [190, 26], [190, 70], [20, 38]], '#3a6150'); limb([[20, -40], [18, 0], [20, 38]], '#f0b451', 7);
    poly([[22, -20 * w], [-62, -15 * w], [-70, 12 * w], [22, 20 * w]], S1); poly([[22, 6 * w], [-66, 4 * w], [-70, 12 * w], [22, 20 * w]], S2); limb([[-20, -17 * w], [-20, 16 * w]], '#e0b860', 6);
    oval(-82, -1, 20, 17 * lerp(1, 0.85, k), S1, -0.1); const curl = (1 - dn) ; limb([[-92, -8], [-116, -11 + tr], [-138, -10 + tr * 1.6 + (1 - curl) * 14]], S1, 9 * w); for (const [y, q] of [[1, 0], [9, 1], [15, 2]]) { const fx = lerp(-98, -122, dn), fy = lerp(y + 5, y + 12, dn); limb([[-92, y], [-108 + q * 2, y + 1], [fx + q * 3, fy]], q % 2 ? S2 : S1, 8 * w); } limb([[-78, 10], [-90, 20], [-102, 19]], S2, 8 * w);
    if (k > 0.05) { for (let n = 0; n < 7; n++) limb([[-60 + n * 11, (-11 + (n % 3) * 5) * w], [-52 + n * 11, (-8 + (n % 3) * 7) * w]], `rgba(60,52,46,${0.55 * k})`, 1.5); for (const q of [-104, -120]) limb([[q, -14], [q + 1, -6]], `rgba(60,52,46,${0.6 * k})`, 1.4); for (const y of [-6, 0, 6]) limb([[-74, y], [-94, y * 1.3]], `rgba(60,52,46,${0.5 * k})`, 1.3); }
  }, dn * 0.0); }); }
  /** 出门以前：犹大的家，天没亮 */
  function call({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#7a6a86', '#5f5670'], y: 206 }); lens(v, 1, () => { ground('#8f7468', 'rgba(60,40,56,.3)', 222); house(90, 234, 1.9, 1, '#b79a86', '#94796c'); bush(300, 230, 1.1, '#5f6a56'); S.palm(350, 232, 0.9, now); S.above(214, 240, p.a, now); person('godman', 214, 246, { face: 1, breath: br(now), nod: -0.22 * p.a, h1: [16, -52] }); staff(230, 247, 84); skin(203, 212, 1.05); }); }
  /** 两条路，他走上面那一条 */
  function fork({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [320, 30, 14], hills: ['#b5a98a', '#9a9470'], y: 190 }); lens(v, 1, () => { ground('#bfa574', 'rgba(120,92,60,.28)', 206); poly([[-1500, 236], [130, 232], [180, 262], [-1500, 266]], '#e0c998'); poly([[120, 232], [300, 214], [420, 178], [432, 184], [330, 228], [170, 262]], '#e0c998'); poly([[150, 258], [300, 270], [700, 330], [560, 380], [100, 266]], '#d2ba8a'); for (const [x, y, k] of [[250, 208, 0.8], [360, 250, 1], [60, 222, 0.7]]) bush(x, y, k, '#7d8a54'); rock(214, 226, 0.7); for (const [x, k] of [[-150, 0.8], [-90, 0.95], [-20, 0.75]]) house(x, 226, k); smoke(-60, 176, 0.9, now, 0.4);
    const u = p.u, x = lerp(60, 306, u), y = u < 0.3 ? 250 : lerp(250, 222, (u - 0.3) / 0.7), k = lerp(1, 0.78, u); person('godman', x, y, { k, step: now * 5, face: 1, lean: 0.06, h1: [16, -54] }); staff(x + 17 * k, y, 84 * k); skin(x - 11 * k, y - 34 * k, k); }); }
  /** 老先知的家 */
  function sons({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { box(252, 206, 62, 32, '#7a4f3a', 3); box(248, 203, 70, 6, '#a8583f', 3); person('oldp', 284, 240, { sit: 1, seat: 34, face: -1, breath: br(now), lean: p.ask * 0.12, h1: [lerp(18, 26, p.ask), lerp(-46, -64, p.ask)] }); const t = p.talk, w = (o) => Math.sin(now * 3.4 + o) * 6 * t; person('son1', 158, 244, { face: 1, breath: br(now, 1), h1: [lerp(8, 30, t), lerp(-40, -72, t) + w(0)], h2: [lerp(-5, 22, t), lerp(-40, -50, t) + w(2)] }); person('son2', 112, 245, { face: 1, breath: br(now, 2), lean: 0.08 * t, h1: [lerp(8, 34, t), lerp(-40, -80, t) + w(4)] }); person('servant', 66, 244, { k: 0.94, face: 1, breath: br(now, 3), h1: [lerp(8, 14, t), lerp(-40, -60, t) + w(1)] }); }); }
  /** 院子里备驴 */
  function yard({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: ['#b5a98a', '#9a9470'], y: 200 }); lens(v, 1, () => { ground('#c9b080', 'rgba(120,92,60,.28)', 220); house(330, 232, 2); house(-60, 228, 1.2); donkey(170, 246, 1.2, now, { load: 1 }); person('son1', 128, 248, { face: 1, breath: br(now), lean: 0.12, h1: [34, -56], h2: [30, -50] }); person('son2', 92, 247, { face: -1, breath: br(now, 2), h1: [38, -78] }); person('oldp', 246, 248, { face: -1, breath: br(now, 1), h1: [28, -60] }); limb([[208, 192], [220, 188]], '#5f3b27', 1.8); }); }
  /** 骑着驴赶路，镜头跟着 */
  function chase({ now, p }) { const v = cam(p, now), d = p.dawn > 0.5; sky(d ? 'dawn' : 'noon', v, now, { sun: d ? [330, 120, 15] : [320, 34, 14], hills: d ? ['#a88a98', '#8c7284'] : ['#b5a98a', '#9a9470'], y: 200 }); lens(v, 1, () => { ground(d ? '#ab8a78' : '#c4aa78', 'rgba(110,76,56,.28)', 216); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], d ? '#c9a590' : '#e0c998'); for (const x of [-60, 60, 330, 470]) bush(x, 228, 0.9, d ? '#6f7560' : '#7d8a54'); for (const [x, k] of [[-180, 0.9], [-110, 0.8], [-30, 0.7]]) house(x, 222, k, d); rock(400, 270, 1.2); rock(150, 276, 0.8); rider('oldp', lerp(80, 250, p.u), 252, now); dust(254, now, 0.13); }); }
  /** 橡树底下 */
  function oak({ now, p, B }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 14], hills: ['#a9b0a0', '#97a082'], y: 204 }); lens(v, 1, () => {
    ground('#bfae74', 'rgba(110,96,56,.3)', 216); poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#d8c591'); for (const x of [-90, 30, 460]) bush(x, 224, 0.9); poly([[180, 238], [420, 238], [452, 256], [160, 256]], 'rgba(70,80,50,.28)'); limb([[318, 238], [312, 190], [316, 130]], '#5d4333', 26); limb([[314, 150], [262, 104]], '#5d4333', 12); limb([[318, 144], [368, 96]], '#5d4333', 12); limb([[300, 240], [338, 240]], '#5d4333', 9); for (const [x, y, r, c] of [[236, 92, 44, '#4d7446'], [300, 66, 56, '#5a8450'], [372, 82, 50, '#4d7446'], [416, 104, 34, '#5a8450'], [330, 104, 40, '#64905a'], [270, 112, 30, '#5a8450']]) oval(x + Math.sin(now * 0.7 + x) * 1.2, y, r * 1.12, r * 0.86, c);
    const go = Math.abs(p.ox - B.p.ox) > 2 || (B.p.ox > 0 && p.ox < B.p.ox - 2), off = p.off, gv = p.give, up = p.up; if (off < 0.5) rider('oldp', p.ox, 250, now, { go: go ? 1 : 0, h1: gv > 0.02 ? [lerp(22, 38, gv), lerp(-42, -66, gv)] : undefined }); else { donkey(66, 250, 1.5, now, { load: 1 }); const x = lerp(126, 168, (off - 0.5) * 2); person('oldp', x, 250, { face: 1, step: off < 0.97 ? now * 4 : null, breath: br(now), nod: -0.24 * up, h1: up > 0.02 ? [lerp(12, 20, up), lerp(-46, -116, up)] : [lerp(12, 34, gv), lerp(-46, -62, gv)] }); }
    const r = p.rise, no = p.no; person('godman', lerp(268, 250, r), 250, { face: -1, sit: 1 - r, seat: 14, legs: r < 0.5 ? 'cross' : 'front', breath: br(now, 2), lean: 0.08 * (1 - r), nod: lerp(p.look > 0.5 || off > 0.5 ? -0.12 : 0.42, 0, r), h1: no > 0.02 ? [lerp(17, 34, no), lerp(-25, -50, no)] : null }); if (r < 0.9) skin(302, 252, 1.2, -0.5); else skin(262, 216, 1.05); }); }
  function back({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 160, 16], hills: ['#8a5468', '#6a4058'], y: 202 }); lens(v, 1, () => { ground('#a5765e', 'rgba(80,46,50,.3)', 216); poly([[-1500, 238], [1900, 238], [1900, 262], [-1500, 262]], '#c0917a'); for (const [x, k] of [[340, 0.8], [400, 1], [470, 0.85], [540, 1]]) house(x, 228, k, 1, '#b08a78', '#8c6a5e'); tree(-60, 226, 1.1, '#4a5a48', '#3c4a3e'); const x = lerp(110, 250, p.u); person('godman', x - 92, 252, { step: now * 4.4, lean: 0.08, nod: 0.12, h1: [15, -52] }); skin(x - 104, 218, 1.05); donkey(x - 28, 252, 1.45, now, { load: 1, go: 1 }); person('oldp', x + 58, 252, { step: now * 4.4 + 1, lean: 0.1, h1: [14, -50], h2: [-24, -52] }); limb([[x + 34, 200], [x + 20, 184]], '#5f3b27', 1.8); }); }
  /** 桌旁。godman 左，老先知右 */
  function table({ now, p }) { const v = cam(p, now); room(v, now, { win: '#c9785a', night: 1 }); lens(v, 1, () => { S.above(276, 236, p.light, now); glow(200, 170, 170, 0.3, '255,190,110'); for (const x of [112, 290]) { box(x - 17, 216, 34, 5, '#7a4a2c', 2); for (const q of [-13, 9]) box(x + q, 220, 4, 22, '#5f3a24'); }
    const c = p.cry; person('godman', 114, 242, { sit: 1, seat: 26, face: 1, breath: br(now, 1), lean: lerp(0.14, -0.04, c), h1: [lerp(30, 24, c), lerp(-44, -52, c)] }); person('oldp', lerp(286, 280, c), 242, { sit: 1 - c, seat: 26, face: -1, breath: br(now), nod: -0.2 * p.light, h1: c > 0.02 ? [lerp(28, 38, c), lerp(-44, -80, c)] : [30, lerp(-52, -44, p.cup)], h2: c > 0.02 ? [lerp(12, -20, c), lerp(-34, -66, c)] : null });
    box(140, 200, 122, 7, '#8f5634', 2); for (const x of [148, 246]) box(x, 206, 7, 36, '#6d3f27'); for (const [x, y] of [[178, 200], [200, 200], [189, 194]]) bread(x, y); cup(160, 200); cup(250, lerp(192, 200, p.cup)); oil(222, 200, 1, now, 1 - 0.3 * p.light + Math.sin(now * 9) * 0.05); put(114, 242, 1, () => bread(lerp(33, 27, c), lerp(-43, -51, c), 0.9, 1)); }); }
  /** 桌面近看：饼屑、两只杯子 */
  function crumbs({ now, p }) { const v = cam(p, now); wash(['#5a3c34', '#7a5242', '#8f6450']); lens(v, 1, () => { glow(250, 170, 150, 0.4, '255,190,110'); box(-1600, 210, 3600, 900, '#8f5634'); box(-1600, 206, 3600, 5, '#b9774a'); for (let n = 0; n < 9; n++) limb([[-400 + n * 130, 222 + (n % 3) * 12], [-320 + n * 130, 222 + (n % 3) * 12]], 'rgba(80,44,28,.4)', 1.6); oval(196, 209, 34, 4.6, '#d9c094'); bread(182, 208, 1.1); bread(212, 208, 1.1, 1); for (let n = 0; n < 12; n++) oval(168 + RN[n] * 84, 213 + RN[n + 9] * 6, 1.4, 1, '#f0d6a0'); cup(150, 212, 1.5); put(252, 214, 1.5, () => cup(0, 0)); oil(284, 211, 1.4, now); }); }
  /** 门口，把缰绳递给他 */
  function bye({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 166, 16], hills: ['#8a5468', '#6a4058'], y: 202 }); lens(v, 1, () => { ground('#a5765e', 'rgba(80,46,50,.3)', 220); house(330, 234, 2.1, 1, '#b08a78', '#8c6a5e'); donkey(134, 248, 1.45, now, { load: 1, face: -1 }); const q = p.give; person('oldp', 256, 249, { face: -1, breath: br(now), h1: [lerp(12, 34, q), lerp(-46, -60, q)] }); person('godman', 206, 249, { face: q > 0.4 ? 1 : 1, breath: br(now, 1), nod: 0.25, h1: [lerp(8, 18, q), lerp(-40, -58, q)] }); limb([[lerp(244, 224, q), 190], [172, 208], [92, 186]], '#5f3b27', 1.8); }); }
  /** 他骑着驴走远；狮子在前面的石头后头 */
  function ride({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [90, 156, 17], hills: ['#7a4a60', '#5c384e'], y: 196 }); lens(v, 1, () => { ground('#99705c', 'rgba(70,40,46,.32)', 208); poly([[-1500, 226], [120, 224], [420, 214], [1900, 206], [1900, 216], [430, 228], [130, 246], [-1500, 250]], '#c0917a'); bush(60, 218, 0.8, '#5f6048'); bush(420, 212, 0.6, '#5f6048'); const x = lerp(40, 226, p.u); rider('godman', x, lerp(240, 230, p.u), now, { k: lerp(0.8, 0.62, p.u) }); poly([[210, 330], [236, 270], [290, 252], [360, 246], [470, 254], [560, 300], [620, 420], [210, 420]], '#6a4a48'); poly([[290, 252], [360, 246], [470, 254], [560, 300], [470, 292], [380, 268]], '#7d5852'); lion(372, 254, 1.05, now, { face: -1, go: 0, look: 0.3 }); }); }
  /** 掉在路上的东西 */
  const dropped = () => { limb([[288, 262], [338, 257]], '#8a5a34', 3.4); skin(274, 264, 1.25, -0.6); };
  /** 路上：驴、狮子，都不动 */
  function road({ now, p, B }) { const v = cam(p, now), late = B.set === 'roadLate'; sky(late ? 'dawn' : 'day', v, now, { sun: late ? [80, 120, 15] : [330, 34, 14], hills: late ? ['#a88a98', '#8c7284'] : ['#b0a98e', '#99946f'], y: 200 }); lens(v, 1, () => { ground(late ? '#b8987a' : '#c4aa78', 'rgba(110,76,56,.28)', 214); poly([[-1500, 234], [1900, 234], [1900, 272], [-1500, 272]], late ? '#d2b090' : '#e0c998'); for (const x of [190, 430, 520]) bush(x, 224, 0.9, '#7d8a54'); rock(460, 232, 1.2); dropped(); donkey(238, 254, 1.2, now, { load: 1 }); lion(358, 256, 1.12, now, { face: late && p.ox > 40 ? -1 : -1, look: late ? 0.2 : 0 });
    if (!late) { [['man', 30], ['woman2', -4], ['man2', -38], ['servant', 62]].forEach(([w, x], n) => person(w, x, 254 + (n % 2) * 4, { face: 1, breath: br(now, n), lean: -0.08, h1: n === 0 ? [30, -70] : n === 1 ? [10, -80] : [18, -54] })); S.camel(-110, 256, 1, now, { load: 1 }); } else if (p.ox > -120) { const go = Math.abs(p.ox - B.p.ox) > 2; person('oldp', p.ox + 56, 266, { face: 1, step: go ? now * 4 : null, breath: br(now), h1: [18, -54], nod: 0.1 }); donkey(Math.min(p.ox - 90, 146), 262, 1.18, now, { load: 1, go }); } }); }
  /** 有人来报信；对面的凳子空着 */
  function news({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { for (const x of [112, 290]) { box(x - 17, 216, 34, 5, '#7a4a2c', 2); for (const q of [-13, 9]) box(x + q, 220, 4, 22, '#5f3a24'); } person('oldp', 288, 242, { sit: 1, seat: 26, face: -1, breath: br(now), nod: 0.22, h1: [26, -46] }); box(200, 200, 72, 7, '#8f5634', 2); for (const x of [206, 260]) box(x, 206, 7, 36, '#6d3f27'); cup(222, 200); const q = p.in, st = q < 0.97 ? now * 6 : null; person('man', lerp(-60, 150, q), 246, { step: st, face: 1, lean: 0.14, breath: br(now, 1) * 2, h1: [32, -66 + Math.sin(now * 4) * 3] }); person('man2', lerp(-110, 66, q), 247, { step: st === null ? null : st + 1, face: 1, breath: br(now, 2) * 2, h1: [22, -58] }); }); }
  /** 桌上剩下的那半块饼 */
  function left({ now, p }) { const v = cam(p, now); wash(['#8a6a58', '#a8846a', '#b89478']); lens(v, 1, () => { poly([[-80, -200], [60, -200], [300, 400], [80, 400]], 'rgba(255,240,205,.16)'); box(-1600, 210, 3600, 900, '#9a6240'); box(-1600, 206, 3600, 5, '#c08a5a'); for (let n = 0; n < 9; n++) limb([[-400 + n * 130, 222 + (n % 3) * 12], [-320 + n * 130, 222 + (n % 3) * 12]], 'rgba(80,44,28,.35)', 1.6); oval(150, 209, 30, 4.2, '#d9c094'); bread(150, 208, 1.4, 1); for (let n = 0; n < 7; n++) oval(128 + RN[n] * 60, 213 + RN[n + 9] * 5, 1.3, 1, '#f0d6a0'); cup(102, 212, 1.5); person('oldp', 246, 292, { sit: 1, seat: 26, face: 1, breath: br(now), nod: 0.3, h1: [20, -46] }); }); }
  /** 走过山脊回城，狮子留在路上 */
  function leave({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [120, 126, 16], hills: ['#a88a98', '#8c7284'], y: 196 }); lens(v, 1, () => { const x = lerp(210, 60, p.u); person('oldp', x, 208, { k: 0.62, face: -1, step: now * 3.6, lean: 0.14, nod: 0.18, h1: [12, -50] }); donkey(x + 42, 214, 0.74, now, { face: -1, go: 1 }); poly([[-1500, 196], [-100, 190], [60, 187], [200, 185], [330, 196], [460, 212], [1900, 220], [1900, 900], [-1500, 900]], '#b8987a'); poly([[-1500, 236], [1900, 236], [1900, 270], [-1500, 270]], '#d2b090'); for (let n = 0; n < 30; n++) box(-500 + RN[n] * 1500, 206 + RN[n + 9] * 26, 16, 2, 'rgba(110,76,56,.25)', 1); bush(20, 226, 0.9, '#7d8a54'); lion(306, 258, 1.1, now, { face: -1, look: -0.35 }); limb([[214, 262], [258, 258]], '#8a5a34', 3.2); }); }
  /** 山坡上凿出来的坟 */
  function tomb({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 16], hills: ['#8a5468', '#6a4058'], y: 196 }); lens(v, 1, () => { poly([[170, 250], [196, 150], [250, 104], [340, 84], [460, 96], [1900, 60], [1900, 300], [170, 300]], '#94705c'); poly([[196, 150], [250, 104], [340, 84], [460, 96], [420, 112], [330, 108], [256, 130]], '#b08a70'); for (let n = 0; n < 16; n++) limb([[230 + RN[n] * 330, 122 + RN[n + 9] * 100], [250 + RN[n] * 330, 119 + RN[n + 9] * 100]], 'rgba(70,44,42,.35)', 2.4); ground('#a07460', 'rgba(80,46,50,.3)', 236);
    box(262, 152, 78, 90, '#7a5a4a', 3); box(270, 160, 62, 82, '#2a1c22', 2); const o = p.open; put(lerp(301, 372, o), 206, 1, () => { oval(0, 0, 37, 37, '#c0a084'); oval(-3, -3, 31, 31, '#cdb094'); for (const [a, b] of [[-18, -14], [8, -20], [14, 4], [-8, 8], [-20, 10], [2, 20], [-2, -6]]) box(a - 4, b, 7, 2, '#a88a70', 1); }, o * 1.6); if (o > 0.5) glow(300, 214, 44, 0.45, '255,180,100');
    const m = p.mourn, t = p.talk; person('oldp', 232, 250, { face: t > 0.4 ? -1 : 1, breath: br(now), nod: lerp(0.32, 0, t), lean: 0.06, h1: t > 0.02 ? [lerp(16, 26, t), lerp(-52, -62, t)] : [16, -52] }); person('son1', 166, 251, { face: 1, breath: br(now, 1), nod: 0.3, h1: [15, -56], h2: [12, -54] }); person('son2', 128, 252, { face: 1, breath: br(now, 2), nod: 0.32, h1: [15, -52] });
    if (o > 0.5) [['woman', 76], ['elder', 36], ['woman2', -4], ['man2', -46]].forEach(([w, x], n) => person(w, x + (1 - m) * -120, 251 + (n % 2) * 4, { face: 1, step: m < 0.96 ? now * 4 + n : null, breath: br(now, n), nod: 0.3, h1: n % 2 ? [14, -54] : [lerp(12, 13, m), lerp(-50, -84, m)], h2: n % 2 ? null : [10, lerp(-40, -80, m)] })); }); }
  /** 王照旧挑人 */
  function pick({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [80, 30, 14], hills: ['#a3a98c', '#8b9670'], y: 204 }); lens(v, 1, () => { ground('#cbb184', 'rgba(120,92,60,.28)', 222); poly([[210, 226], [300, 176], [420, 150], [560, 158], [700, 226]], '#a8a272'); box(404, 122, 34, 32, '#b8a07a', 2); poly([[404, 122], [438, 122], [430, 114], [412, 114]], '#dcc7a2'); smoke(421, 114, 0.6, now, 0.5); for (const x of [456, 474]) box(x, 116, 7, 40, '#7a5236', 2);
    person('soldier', 356, 246, { face: -1, breath: br(now, 5), h1: [18, -56] }); person('jeroboam', 300, 247, { face: -1, breath: br(now), h1: [30, -62] }); ['man2', 'servant', 'brother', 'man', 'sailor', 'elder'].forEach((w, n) => { const x = 226 - n * 40; if (n === 0) person('priest', x, 249, { face: 1, breath: br(now), nod: 0.35, h1: [14, -56], h2: [12, -54] }); else person(w, x, 249 + (n % 2) * 3, { face: 1, breath: br(now, n) }); }); }); }
  /** 又是那只手 */
  function choose({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: ['#a3a98c', '#8b9670'], y: 214 }); lens(v, 1, () => { flat(238, '#cbb184'); const y = 128 + Math.sin(now * 1.1) * 1.5; person('man', 104, 402, { k: 2.4, face: 1, nod: 0.42, lean: 0.12, breath: br(now), h1: [18, -44] }); put(336, y, 1.25, () => { poly([[20, -40], [180, -56], [190, 70], [20, 38]], '#4f7f6a'); poly([[20, 12], [190, 26], [190, 70], [20, 38]], '#3a6150'); limb([[20, -40], [18, 0], [20, 38]], '#f0b451', 7); poly([[22, -20], [-62, -15], [-70, 12], [22, 20]], '#9a623f'); poly([[22, 6], [-66, 4], [-70, 12], [22, 20]], '#7d4c30'); limb([[-20, -17], [-20, 16]], '#e0b860', 6); oval(-82, -1, 20, 17, '#9a623f', -0.1); limb([[-92, -8], [-116, -11], [-138, -8]], '#9a623f', 9); for (const [q, n] of [[1, 0], [9, 1], [15, 2]]) limb([[-92, q], [-108 + n * 2, q + 1], [-98 + n * 3, q + 5]], n % 2 ? '#7d4c30' : '#9a623f', 8); limb([[-78, 10], [-90, 20], [-102, 19]], '#7d4c30', 8); }); }); }
  /** 王宫的窗一扇一扇暗下去 */
  function dimming({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [80, 40, 12], hills: ['#262f58', '#1d2548'], y: 204 }); lens(v, 1, () => { flat(232, '#2a2a4c'); const c = '#4a4666', d = '#3a3756'; box(90, 120, 230, 114, c); box(130, 78, 70, 156, '#524e70'); box(236, 92, 52, 142, d); for (const [x, y, w] of [[86, 114, 238], [126, 72, 78], [232, 86, 60]]) box(x, y, w, 8, '#625d80', 1); let n = 0; for (const [x, y] of [[148, 96], [172, 96], [250, 110], [104, 142], [148, 142], [208, 142], [250, 146], [296, 142], [104, 184], [208, 184], [296, 184]]) { const on = cl((n + 1) / 11 - p.u * 1.02 + 0.06, 0, 0.06) / 0.06; n++; box(x - 6, y, 13, 20, mix('#201f3c', '#ffcf82', on), 2); if (on > 0.05) glow(x, y + 10, 30, 0.4 * on); } box(150, 188, 34, 46, '#26233e', 3); S.palm(352, 236, 1, now); S.palm(50, 236, 0.8, now); }); }
  /** 宫里的院子：一个跑着的孩子 */
  function court({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 36, 14], hills: ['#a3a98c', '#8b9670'], y: 190 }); lens(v, 1, () => { box(-1600, 120, 3600, 116, '#d9c39b'); box(-1600, 114, 3600, 9, '#8f5634'); for (let n = -7; n < 12; n++) { const x = n * 74; box(x, 122, 14, 114, '#b9774a'); box(x - 5, 120, 24, 8, '#efddb6', 1); box(x + 26, 146, 34, 90, '#b59a78', 2); } flat(234, '#cbb48c'); for (let n = -6; n < 12; n++) limb([[n * 60, 236], [n * 84 - 80, 330]], '#b89d72', 1.4); S.jar(330, 240, 1.2); const x = lerp(90, 246, p.u), h = Math.abs(Math.sin(now * 7)) * 4; for (const q of [0, 1, 2]) oval(x + 74 + q * 26 + Math.sin(now * 2 + q) * 4, 196 - q * 12 - Math.sin(now * 3 + q) * 6, 4.6, 2.4, '#fbf5e6', Math.sin(now * 14 + q) * 0.7); person('abijah', x, 256 - h, { k: 0.66, step: now * 8, lean: 0.16, h1: [28, -82], h2: [-24, -66] }); person('woman', 330, 252, { k: 0.98, face: -1, breath: br(now), h1: [18, -54] }); }); }

  return { altar, altarSplit: altar, altarBeg: altar, altarFood: altar, altarGo: altar, altarLate: altar, cradle, hand, heal: hand, call, fork, sons, yard, chase, chaseAgain: chase, oak, oakStand: oak, sky: oak, back, table, tableHalf: table, crumbs, bye, ride, road, roadMid: road, roadLate: road, news, left, leave, tomb, tombShut: tomb, pick, choose, dimming, court };
};

export function createFilm(g, opts) { return makeFilm(g, { beats: BEATS, start: START, sets }, opts); }
