// 《撒母耳记上》第 14 章，「讲成故事」的写法：约拿单没有告诉父亲，带着一个年轻人爬上了岩壁；傍晚回来，父亲要为一口蜜处死他，百姓第一次开了口。
// 打仗只画倒在地上的盾和矛。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { feathered } from './shiloh-stage.js';

const LOOKS = {
  bearer: { skin: '#b57c55', hair: '#2a1a18', top: '#5f8f7a', edge: '#e8cf9a', cloth: '#5f8f7a', shade: '#46705e', sash: '#d9b060' },
  ahijah: { skin: '#a56b45', hair: '#8a8078', top: '#f1ead8', edge: '#f4cf7d', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#c2413c', gown: 1, beard: '#8a8078', turban: '#f7f2e4', veil: null },
  phil: { skin: '#9a623f', hair: '#1d1518', top: '#54708c', edge: '#e8b45c', cloth: '#b5533c', shade: '#8f3f2e', sash: '#e0a040', armour: 1, turban: '#c9954a' },
  phil2: { skin: '#a56b45', hair: '#2a1c1a', top: '#465f78', edge: '#e8b45c', cloth: '#c9763f', shade: '#a05b2e', sash: '#7a2f3a', armour: 1, turban: '#c9954a' },
};
const ISR = ['#8a9a8f', '#c9b48a', '#a08358', '#7a8f9a', '#9a7a5a'], PHI = ['#54708c', '#b5533c', '#465f78', '#c9763f'];
const HONEY = '#f0a92e', HONEY2 = '#ffd676';
const m1 = (x) => ((x % 1) + 1) % 1;

const CAMP = { cx: 200, cy: 150, z: 1, jx: 262, give: 0, gone: 0, smoke: 0, look: 0, ark: 0, stop: 0, up: 0, line: 0 };
const CLIFF = { cx: 120, cy: 150, z: 1.2, show: 0, u: 0, laugh: 0, turn: 0, stone: 0 };
const TOP = { cx: 190, cy: 150, z: 1.2, rise: 0, jx: 112, bx: 112, fall: 0, quake: 0 };
const WOOD = { cx: 200, cy: 150, z: 1, jx: -70, dip: 0, eat: 0, bright: 0, tell: 0, look: 0, tired: 0 };
const NIGHT = { cx: 200, cy: 150, z: 1, roll: 0, queue: 0, altar: 0, ask: 0, fire: 1, eat: 0 };
const LOTS = { cx: 200, cy: 150, z: 1, split: 0, sf: -1, hand: 0, swear: 0, adv: 0, relief: 0, pick: 0, crowd: 1, fire: 0.6, dawn: 0, sx: 292 };
const START = {
  camp: CAMP, campWatch: { ...CAMP, gone: 1, up: 1, cx: 330, cy: 146, z: 1.2 }, campLine: { ...CAMP, gone: 1, up: 1, line: 1, smoke: 1 }, campArk: { ...CAMP, gone: 1, up: 1, smoke: 1, cx: 60, z: 1.2 },
  pass: { cx: 200, cy: 120, z: 0.72, u: 0 },
  cliff: CLIFF, cliffUp: { ...CLIFF, show: 1, cx: 390, cy: -230, z: 1.3 }, cliffClimb: { ...CLIFF, show: 1, u: 0.02, cx: 200, cy: 130, z: 1.2 },
  top: TOP, rout: { cx: 200, cy: 150, z: 0.8, quake: 0, saul: 0, fight: 0 }, caves: { cx: 180, cy: 140, z: 1, out: 0 },
  chase: { cx: 200, cy: 150, z: 1.05, slow: 0, dusk: 0, all: 0 }, chaseEnd: { cx: 200, cy: 150, z: 1.15, slow: 1, dusk: 1, all: 0 }, oath: { cx: 200, cy: 150, z: 1.1, up: 0 },
  wood: WOOD, woodJ: { ...WOOD, jx: 60, tired: 1 }, spoil: { cx: 200, cy: 160, z: 1.1, run: 0 },
  night: NIGHT, nightAsk: { ...NIGHT, altar: 1, roll: 1, eat: 1, cx: 220, fire: 1 },
  lots: LOTS, lotsTwo: { ...LOTS, split: 1, crowd: 0.5, cx: 250, z: 1.4 }, lotsAsk: { ...LOTS, split: 1, cx: 250, z: 1.6 }, lotsFree: { ...LOTS, split: 1, relief: 1, adv: 1, dawn: 1, sx: 520, fire: 0.2, cx: 160, z: 1 }, stones: { cx: 200, cy: 160, z: 1.3, fall: 0, two: 0 },
  years: { cx: 200, cy: 140, z: 0.9, u: 0, sea: 0 }, kin: { cx: 200, cy: 150, z: 1.1 }, hall: { cx: 200, cy: 150, z: 1.1, come: 0, sam: 0 },
};
/** 扫罗比谁都高出一个头：一律 1.2 倍；keep 表示手里有东西，手的位置照原样（不跟着放大） */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { keep, ...o } = {}) => { if (who !== 'saul' && who !== 'saulyoung') return person(who, x, y, o); const q = (h) => (h && keep ? [h[0] / 1.2, h[1] / 1.2] : h); person(who, x, y, { ...o, k: 1.2 * (o.k ?? 1), h1: q(o.h1), h2: q(o.h2), ...(o.seat ? { seat: o.seat / 1.2 } : {}) }); }; return S; };
export const BEATS = chain(START, [
  ['约拿单把自己的刀交给', 'camp', 6, { give: 1, cx: 282, cy: 160, z: 1.7 }],
  ['到非利士人的驻军那里去', 'camp', 6, { cx: 330, cy: 134, z: 1.05, give: 1, look: 1 }],
  ['那边是一整队驻军', 'cliffUp', 6, { cx: 430, cy: -232, z: 1.15 }],
  ['扫罗正坐在石榴树下', 'camp', 8, { jx: 560, give: 1, cx: 130, cy: 152, z: 1.15 }],
  ['到对面去，要穿过一道隘口', 'pass', 7, { u: 0.2, cx: 190, cy: 110, z: 0.82 }],
  ['两个人就在牙缝里往前走', 'pass', 7, { u: 0.75, cx: 180, cy: 196, z: 2.1 }],
  ['约拿单抬起头', 'cliff', 7, { cx: 240, cy: 40, z: 0.72 }],
  ['也许耶和华会为我们动手', 'cliff', 8, { cx: 104, cy: 168, z: 1.8, turn: 1 }],
  ['约拿单要走到亮处去', 'cliff', 6, { cx: 150, cy: 130, z: 1.15, turn: 0 }],
  ['两个人从石头后面站了出来', 'cliff', 6, { show: 1, cx: 140, cy: 160, z: 1.5 }],
  ['上面静了一下，接着有人笑了', 'cliffUp', 7, { laugh: 1, cx: 420, cy: -236, z: 1.6 }],
  ['我们要让你们知道一件事', 'cliffUp', 5, { laugh: 0.6, cx: 395, cy: -240, z: 2.1 }],
  ['跟着我上来', 'cliffClimb', 5, { u: 0.06, cx: 175, cy: 140, z: 1.6 }],
  ['岩壁太陡，站着上不去', 'cliffClimb', 8, { u: 0.55, cx: 262, cy: 30, z: 1.35, stone: 1 }],
  ['先是一只手搭上岩边', 'top', 7, { rise: 1, cx: 130, cy: 168, z: 1.75 }],
  ['非利士人倒在他面前', 'top', 7, { jx: 214, bx: 128, fall: 1, cx: 250, cy: 160, z: 1.15 }],
  ['接着，地动了', 'top', 5, { quake: 1, cx: 230, cy: 190, z: 1.7 }],
  ['营里，田野里', 'rout', 8, { quake: 1, cx: 240, cy: 190, z: 1.75 }],
  ['扫罗的哨兵揉了揉眼睛', 'campWatch', 7, { smoke: 1, look: 1, cx: 392, cy: 138, z: 1.35 }],
  ['可是他还没有下过命令', 'campLine', 6, { cx: 150, cy: 152, z: 1.25 }],
  ['扫罗叫祭司把上帝的约柜拿来', 'campArk', 7, { ark: 1, cx: 50, cy: 152, z: 1.15 }],
  ['话还没说完，对面的喧闹', 'campArk', 6, { stop: 1, cx: 104, cy: 158, z: 1.9 }],
  ['六百人冲到战场', 'rout', 7, { fight: 1, saul: 1, quake: 0, cx: 190, cy: 156, z: 1.15 }],
  ['先前跟着非利士人的希伯来人', 'caves', 8, { out: 1, cx: 230, cy: 144, z: 1.05 }],
  ['追着追着，人越跑越慢', 'chase', 6, { slow: 1, all: 0, cx: 210, cy: 156, z: 1.45 }],
  ['因为扫罗让他们起过誓', 'oath', 8, { up: 1, cx: 220, cy: 146, z: 1.35 }],
  ['队伍进了一片树林', 'wood', 7, { cx: 250, cy: 146, z: 1.1, tired: 1 }],
  ['蜜一滴一滴往下落', 'wood', 7, { cx: 300, cy: 150, z: 2.3, look: 1 }],
  ['约拿单走进树林', 'woodJ', 6, { jx: 196, cx: 180, cy: 152, z: 1.25 }],
  ['他伸出手杖，用杖头', 'woodJ', 7, { dip: 1, cx: 252, cy: 150, z: 2.1 }],
  ['他的眼睛一下子亮了', 'woodJ', 6, { dip: 0, eat: 1, bright: 1, cx: 200, cy: 140, z: 2.5 }],
  ['四周的人都看着他', 'woodJ', 7, { eat: 0, tell: 1, cx: 170, cy: 150, z: 1.3 }],
  ['我父亲给这地方惹了祸', 'woodJ', 8, { tell: 0.4, eat: 0.3, cx: 214, cy: 148, z: 1.8 }],
  ['那一天，他们从密抹', 'chaseEnd', 6, { cx: 220, cy: 160, z: 1.6 }],
  ['他们扑到抢来的牛羊上', 'spoil', 6, { run: 1, cx: 220, cy: 160, z: 1.2 }],
  ['有人跑去告诉扫罗', 'night', 6, { roll: 1, cx: 210, cy: 156, z: 1.35 }],
  ['石头滚到空地中间', 'night', 7, { queue: 1, cx: 170, cy: 146, z: 0.95 }],
  ['扫罗又在那里筑了一座坛', 'night', 6, { altar: 1, queue: 0, cx: 296, cy: 164, z: 1.75 }],
  ['祭司说：', 'nightAsk', 6, { ask: 1, cx: 300, cy: 156, z: 1.8 }],
  ['他等着。火一点一点小下去', 'nightAsk', 7, { fire: 0.12, cx: 250, cy: 90, z: 0.8 }],
  ['就是在我儿子约拿单身上', 'lots', 6, { swear: 1, cx: 272, cy: 146, z: 1.9 }],
  ['没有一个人回答他。树林里', 'lots', 6, { swear: 0, cx: 40, cy: 154, z: 1.7 }],
  ['扫罗叫全以色列站在一边', 'lots', 7, { split: 1, cx: 170, cy: 146, z: 0.95 }],
  ['在我和我儿子约拿单之间抽签', 'stones', 7, { fall: 1, cx: 214, cy: 176, z: 1.9 }],
  ['「告诉我，」扫罗说', 'lotsAsk', 5, { cx: 252, cy: 144, z: 1.9 }],
  ['约拿单没有躲', 'lotsAsk', 7, { cx: 212, cy: 142, z: 2.4 }],
  ['扫罗的手按着刀柄', 'lotsAsk', 6, { hand: 1, cx: 286, cy: 168, z: 2.3 }],
  ['「约拿单，你一定要死！」', 'lotsAsk', 5, { hand: 1, swear: 1, cx: 262, cy: 146, z: 1.7 }],
  ['这时候，人群动了', 'lotsAsk', 6, { adv: 0.5, swear: 0, cx: 120, cy: 150, z: 1.15 }],
  ['在以色列中立了这么大的功', 'lotsAsk', 7, { adv: 1, cx: 220, cy: 148, z: 1.35 }],
  ['连他头上的一根头发', 'lotsAsk', 7, { cx: 206, cy: 140, z: 2.1 }],
  ['百姓就这样保下了约拿单', 'lotsAsk', 7, { relief: 1, hand: 0, cx: 220, cy: 146, z: 1.1, dawn: 0.6 }],
  ['扫罗没有再追下去', 'lotsAsk', 6, { sx: 520, dawn: 1, cx: 300, cy: 140, z: 0.9 }],
  ['约拿单弯腰捡起手杖', 'lotsFree', 7, { pick: 1, cx: 226, cy: 184, z: 2.1 }],
  ['往后的年月，扫罗一仗', 'years', 8, { u: 1, cx: 232, cy: 156, z: 1.45 }],
  ['这里记着他有三个儿子', 'kin', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['只要看见一个勇士', 'hall', 7, { come: 1, cx: 190, cy: 152, z: 1.25 }],
  ['有一天，来了一个不用他召的人', 'hall', 8, { sam: 1, cx: 300, cy: 150, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, LOOKS), ['phil', 'phil2'])), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, cam, stars, ridge, flat, sky, tent, rock, bush, altar, dust } = S;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) box(-1800, -1200, 4200, 3000, `rgba(${c},${a})`); };
  const shake = (v, q, now) => ({ ...v, cx: v.cx + Math.sin(now * 37) * 3 * q, cy: v.cy + Math.sin(now * 43) * 2.4 * q });
  /** 短刀，手在 (x, y)，刀尖朝 t */
  const sword = (x, y, t, k = 1) => put(x, y, k, () => { poly([[4, -3.4], [32, -2.6], [41, 0], [32, 2.6], [4, 3.4]], '#dfe4ea'); limb([[5, 0], [35, 0]], '#a9b2c0', 1); limb([[-7, 0], [3, 0]], '#6b4530', 4.4); limb([[4, -6], [4, 6]], '#d9a94c', 3); }, t);
  /** 插在鞘里 */
  const sheath = (x, y, t, k = 1) => put(x, y, k, () => { limb([[0, 0], [36, 0]], '#6b3f2c', 7); limb([[2, 0], [34, 0]], '#8c5638', 2); limb([[-10, 0], [-1, 0]], '#4a2f22', 4.4); limb([[0, -5.4], [0, 5.4]], '#d9a94c', 3); oval(36, 0, 3.6, 3.6, '#d9a94c'); }, t);
  const spear = (x, y, t, h = 92) => put(x, y, 1, () => { limb([[0, 0], [h, 0]], '#8a5f3c', 2.8); poly([[h, -4], [h + 15, 0], [h, 4]], '#dfe4ea'); }, t);
  const shield = (x, y, k, rot = 0, sq = 1) => put(x, y, k, () => { oval(0, 0, 17, 17 * sq, '#7a3f2c'); oval(0, -1, 14, 14 * sq, '#c9763f'); oval(0, -1.4, 5, 5 * sq, '#e8b45c'); }, rot);
  const ox = (x, y, k, now, { face = 1, c = '#8a5a3c', d = '#6a422c', go = 0 } = {}) => put(x, y, k, () => { const leg = (us, q, o) => us.forEach((u, i) => { const w = go ? Math.sin(now * 4.4 + i * Math.PI + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); }); leg([-20, 17], d, 1); leg([-15, 22], c, 0); oval(0, -36, 30, 14, c); oval(17, -40, 14, 13, c); const hy = -46 + Math.sin(now * 1.2 + x) * 0.8; limb([[20, -40], [33, hy]], c, 13); oval(39, hy + 1, 9, 7, c, 0.35); oval(45, hy + 4, 4.4, 4.6, '#d8b79a'); limb([[33, hy - 6], [34, hy - 14], [40, hy - 17]], '#efe3c8', 3); oval(29, hy - 4, 5, 2.6, d, -0.3); limb([[-29, -40], [-34, -28], [-33, -14]], d, 2.6); }, 0, face);
  const phil = person;
  const smoke = (x, y, k, now, a = 0.5, c = '90,80,90') => { for (let n = 0; n < 7; n++) { const u = m1(now * 0.08 + n / 7); oval(x + Math.sin(u * 4 + n) * 8 * k + u * 22 * k, y - u * 90 * k, (6 + u * 15) * k, (5 + u * 11) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  const pome = (x, y, k) => { S.tree(x, y, k, '#4d8052', '#3a6844'); for (const [u, v] of [[-34, -64], [-18, -84], [2, -70], [18, -100], [30, -72], [-6, -106], [40, -84], [-40, -80]]) { oval(x + u * k, y + v * k, 4.6 * k, 4.8 * k, '#c93a3a'); limb([[x + u * k, y + (v - 5) * k], [x + u * k, y + (v - 7.4) * k]], '#e88a5a', 2.4 * k); } };
  const ground = (c, c2, y = 224) => { flat(y, c); for (let n = 0; n < 46; n++) box(-700 + RN[n] * 1800, y + 8 + RN[n + 60] * 90, 16 + RN[n + 9] * 22, 2.4, c2, 1); };
  const ark = (x, y) => { box(x - 26, y - 26, 52, 26, '#d9a030', 2); box(x - 26, y - 26, 52, 5, '#f7d271', 1); box(x - 26, y - 6, 52, 4, '#b57f22'); for (const d of [-1, 1]) { poly([[x + d * 4, y - 27], [x + d * 22, y - 29], [x + d * 8, y - 44]], '#f4cf7d'); } limb([[x - 72, y - 4], [x + 72, y - 4]], '#8a5a34', 4); };
  const MEN = ['man', 'servant', 'man2', 'brother', 'brother2', 'reuben', 'servant', 'simeon'];

  /** 基比亚边上：石榴树、扫罗、六百人 */
  function camp({ s, now, p, B }) {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 15], hills: ['#a9b0a0', '#97a082'], y: 204 });
    // 右边远处：非利士人的营，乱起来时冒烟
    lens(v, 0.62, () => { poly([[330, 216], [400, 168], [470, 152], [620, 146], [760, 160], [1200, 190], [1900, 200], [1900, 300], [330, 300]], '#a08a70'); for (let n = 0; n < 9; n++) { const x = 440 + n * 26, y = 154 + (n % 2) * 3; poly([[x - 9, y], [x, y - 11], [x + 9, y]], n % 2 ? '#7a4a4a' : '#5f5670'); } if (p.smoke > 0.02) { for (let n = 0; n < 42; n++) { const u = m1(now * (0.05 + RN[n] * 0.05) + RN[n + 30]), d = n % 2 ? 1 : -1; soldier(520 + d * u * 190 * p.smoke + (RN[n + 70] - 0.5) * 60, 158 + RN[n + 40] * 34, 0.62, PHI[n % 4], '#4a3228'); } for (const x of [470, 540, 610]) smoke(x, 150, 0.9 * p.smoke, now + x, 0.6); } else smoke(520, 148, 0.5, now, 0.35); });
    lens(v, 1, () => {
      ground('#c9ae7c', 'rgba(120,92,60,.28)', 214); const br = Math.sin(now * 1.3) * 0.5;
      for (const [x, k] of [[-230, 0.62], [-330, 0.7], [-128, 0.56]]) tent(x, 218, k, 0, '#6a5a52', '#50433f');
      for (let n = 0; n < 40; n++) { if (p.line > 0.5) break; soldier(-420 + RN[n] * 380, 220 + RN[n + 50] * 8, 0.9, ISR[n % 5], '#8f5c3c'); }
      pome(88, 232, 1.42);
      if (p.line > 0.5) { // 排成一排点数，中间空了两个位子
        for (let n = 0; n < 11; n++) { const x = -110 + n * 44; if (n === 9 || n === 10) { box(x - 15, 236, 30, 5, '#b5835a', 2); limb([[x - 15, 238], [x + 15, 238]], '#e8cf9a', 1.4); oval(x - 13, 235, 4.6, 5, '#9a6a44'); continue; } person(MEN[n % 8], x, 234, { k: 0.94, face: 1, breath: Math.sin(now * 1.2 + n) * 0.6, nod: n === 8 ? 0.12 : 0 }); }
        person('saul', 262 + (p.cx > 250 ? 150 : 0), 246, { face: -1, h1: [27, -62 + Math.sin(now * 2.4) * 2], breath: br }); return;
      }
      if (p.ark > 0.02) { const x = lerp(-240, -30, p.ark), st = p.ark < 0.97 ? now * 5 : null; person('servant', x - 66, 236, { step: st, h1: [6, -66] }); ark(x, 174); person('servant', x + 66, 238, { step: st, h1: [6, -66] }); }
      if (p.up < 0.5) { rock(128, 240, 0.9); person('saul', 126, 238, { sit: 1, seat: 18, face: -1, breath: br, h1: [16, -34] }); person('ahijah', 58, 238, { face: 1, breath: br, h1: [20, -54] }); for (const [x, w, f] of [[-20, 'man2', 1], [-62, 'servant', 1], [182, 'brother', -1]]) person(w, x, 240, { sit: 1, seat: 10, face: f, k: 0.95, breath: br, nod: 0.15 }); }
      else if (B.set === 'campArk') { person('ahijah', 118, 240, { face: -1, breath: br, h1: [lerp(24, 12, p.stop), lerp(-86, -44, p.stop)], h2: [lerp(18, 6, p.stop), lerp(-92, -42, p.stop)] }); person('saul', 168, 240, { face: p.stop > 0.4 ? 1 : -1, breath: br, h1: p.stop > 0.4 ? null : [26, -64], h2: p.stop > 0.02 ? [lerp(-4, -24, p.stop), lerp(-40, -66, p.stop)] : null }); }
      else { rock(414, 242, 1.5); rock(452, 243, 1.1); person('man', 412, 212, { face: 1, lean: 0.12, h1: [15, -92 + (s < 2 ? Math.sin(now * 14) * 2 : 0)], breath: br }); person('servant', 352, 240, { face: 1, h1: [30, -72], breath: br }); }
      if (!p.gone) { const go = Math.abs(p.jx - 262) > 2 && p.jx < 556, st = go ? now * 5.4 : null, h = [lerp(6, 28, p.give), lerp(-40, -54, p.give)]; if (p.jx < 555) { person('jonathan', p.jx, 240, { face: go ? 1 : p.look > 0.5 ? 1 : 1, step: st, breath: br, h1: go ? null : p.look > 0.4 ? [31, -70] : h }); person('bearer', p.jx + (go ? -42 : 58), 240, { face: go ? 1 : p.look > 0.6 ? 1 : -1, step: st, breath: br, h1: [lerp(8, 26, p.give), lerp(-42, -54, p.give)] }); if (!go && p.look < 0.6) sheath(p.jx + 14, 186, 0.12, 1); else sheath(p.jx + (go ? -20 : 82), 186, go ? -0.9 : -0.9, 0.95); } }
    });
  }
  /** 两座尖岩中间的隘口 */
  function pass({ now, p, B }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: [186, 92, 13], hills: ['#a88a98', '#8c7284'], y: 210 });
    lens(v, 0.7, () => { poly([[-1500, 320], [-1500, 150], [-500, 160], [-260, 120], [-120, 190], [40, 214], [330, 214], [440, 160], [640, 130], [1900, 150], [1900, 320]], '#8a6c6a'); });
    lens(v, 1, () => {
      flat(232, '#a9845f');
      const fang = (pts, c, d, f) => { poly(pts, c); poly(f, d); };
      fang([[-1500, 260], [-1500, 90], [-420, 70], [-250, 40], [-150, -20], [-84, 36], [-40, 24], [20, 118], [62, 176], [96, 250]], '#8c6650', '#6f4e40', [[-150, -20], [-84, 36], [-40, 24], [20, 118], [62, 176], [96, 250], [-20, 250], [-60, 130], [-120, 80]]);
      fang([[238, 250], [262, 170], [296, 100], [318, 8], [352, -44], [388, -30], [420, -36], [700, -44], [1900, -60], [1900, 260]], '#a87a5a', '#7f5a46', [[238, 250], [262, 170], [296, 100], [318, 8], [352, -44], [346, 30], [330, 120], [310, 190], [300, 250]]);
      for (const [x, y, l] of [[-190, 60, 70], [-240, 110, 90], [-120, 120, 60], [400, 40, 90], [440, 110, 70], [380, 170, 110], [560, 60, 100]]) limb([[x, y], [x + l * 0.4, y + 5], [x + l, y - 2]], 'rgba(60,36,34,.28)', 3);
      for (let n = 0; n < 7; n++) { const x = 430 + n * 46; poly([[x - 17, -36 - n * 1.2], [x, -62 - n], [x + 17, -36 - n * 1.2]], n % 2 ? '#7a3f3f' : '#54506c'); } for (let n = 0; n < 9; n++) soldier(366 + n * 21, -33, 0.85, PHI[n % 4], '#6a4632'); smoke(480, -50, 0.9, now, 0.5, '110,90,96');
      poly([[60, 250], [240, 250], [330, 420], [-60, 420]], '#c4a077'); for (const [x, y, k] of [[78, 250, 0.7], [226, 250, 0.8], [110, 262, 0.4], [40, 262, 1]]) rock(x, y, k, '#8c6650', '#6f4e40');
      const x = lerp(96, 214, p.u), st = now * 5; person('bearer', x - 22, 250, { k: 0.46, step: st }); person('jonathan', x, 250, { k: 0.46, step: st + 1 });
    });
  }
  /** 岩壁：下面是两个人，上面是驻军。崖边从 (210, 240) 斜到 (390, -180) */
  const CA = 0.405, edge = (u) => [lerp(210, 390, u), lerp(240, -180, u)];
  function cliff({ s, now, p, B }) {
    const v = cam(p, now); sky('noon', v, now, { sun: [70, 30, 14], hills: ['#b0a898', '#9c8f78'], y: 206 });
    lens(v, 0.7, () => poly([[-1500, 400], [-1500, 40], [-360, 20], [-210, -40], [-150, 60], [-80, 110], [-20, 236], [40, 400]], '#9a7660'));
    lens(v, 1, () => {
      const br = Math.sin(now * 1.3) * 0.5; flat(236, '#c4a077');
      poly([[196, 260], [210, 240], [222, 196], [262, 130], [272, 88], [318, 0], [330, -48], [372, -130], [384, -180], [440, -183], [1900, -190], [1900, 400], [196, 400]], '#a87a5a'); poly([[210, 240], [222, 196], [262, 130], [272, 88], [318, 0], [330, -48], [372, -130], [384, -180], [402, -180], [394, -120], [356, -30], [336, 40], [300, 110], [262, 190], [250, 260], [196, 260]], '#7f5a46');
      for (let n = 0; n < 26; n++) { const y = -160 + n * 15, x = lerp(388, 214, (y + 180) / 420) + 34 + RN[n] * 260; limb([[x, y], [x + 26, y + 4], [x + 50 + RN[n + 5] * 40, y - 3]], 'rgba(60,36,34,.24)', 3); } for (const u of [0.2, 0.42, 0.66, 0.84]) { const [x, y] = edge(u); bush(x + 34, y + 6, 0.5, '#7a8a52'); }
      // 上面
      if (p.cy < 90) { for (const [x, k] of [[620, 0.8], [760, 0.9], [900, 0.8]]) tent(x, -182, k, 0, '#7a3f3f', '#5f3032'); smoke(700, -230, 1, now, 0.4); for (const [x, w, f, d] of [[416, 'phil', -1, 0], [462, 'phil2', -1, 1.7], [508, 'phil', -1, 3], [560, 'phil2', 1, 4]]) { const L = p.laugh * (0.5 + 0.5 * Math.sin(now * 7 + d)); phil(w, x, -180, { face: f, breath: br, lean: x === 416 ? 0.28 + L * 0.06 : -0.1 * L, nod: L * 0.12, h1: x === 416 ? [30, -56 - L * 8] : x === 462 ? [20, -48] : [22, -60], h2: x === 462 ? [12, -44] : null }); if (x > 470) spear(x + 22 * f, -180, -Math.PI / 2, 122); } shield(438, -196, 0.9); }
      // 下面
      const u = p.u;
      if (u < 0.015) {
        const sh = p.show, tr = p.turn > 0.5; person('bearer', lerp(60, 96, sh), 244, { face: tr ? 1 : 1, sit: 0, lean: lerp(0.5, 0, sh), nod: lerp(-0.4, -0.25, sh), breath: br, h1: [14, -46] }); sheath(lerp(60, 96, sh) + 8, 194, -0.5, 0.95); person('jonathan', lerp(116, 152, sh), 244, { face: tr ? -1 : 1, lean: lerp(tr ? 0.1 : 0.42, 0, sh), nod: tr ? 0 : -0.35, breath: br, h1: sh > 0.5 ? null : [24, -62] });
        rock(92, 252, lerp(1.9, 1.4, sh), '#94705a', '#775545'); rock(38, 254, 1.2, '#94705a', '#775545');
      } else {
        const mv = Math.abs(p.u - B.p.u) > 0.004, q = Math.sin(now * 3.4) * (mv ? 1 : 0.15);
        const climb = (w, uu, o) => { const [x, y] = edge(Math.max(0, uu)), k = Math.sin(now * 3.4 + o) * (mv ? 1 : 0.2), r = CA * ramp(uu, -0.02, 0.05); put(x - 21, y - 2, 1, () => person(w, 0, 0, { step: 0.6 + k * 0.9, h1: [24, -96 - k * 13], h2: [22, -90 + k * 13], lean: 0.06, nod: -0.25 }), r); };
        climb('bearer', u - 0.27, 2); climb('jonathan', u, 0);
        if (p.stone > 0.1) for (let n = 0; n < 5; n++) { const t = m1(now * 0.42 + n / 5), [x, y] = edge(u); oval(x - 74 - t * (24 + n * 6), y + 6 + t * t * 260, 3 + (n % 3), 2.6 + (n % 2), '#6f4e40'); }
      }
    });
  }
  /** 岩顶上 */
  function top({ s, now, p, B }) {
    const v = shake(cam(p, now), B.p.quake > 0.5 ? ramp(s, 0.4, 1.2) * (1 - 0.6 * ramp(s, 3, 5)) : 0, now); sky('noon', v, now, { sun: [330, 30, 14], hills: ['#b0a898', '#9c8f78'], y: 214 });
    lens(v, 1, () => {
      const f = p.fall, br = Math.sin(now * 1.4) * 0.6;
      const T = B.p.quake > 0.5 ? Math.sin(now * 20) * 0.03 + ramp(s, 1, 3.4) * 0.3 : 0;
      // 还没爬上来的人在岩边后面
      const jr = p.rise, jx = p.jx, st = Math.abs(p.jx - B.p.jx) > 2 ? now * 6 : null;
      if (jx < 140 && jr < 0.96) person('jonathan', 116, 238 + (1 - jr) * 92, { face: 1, lean: 0.34 * (1 - jr), h1: [lerp(8, 33, 1 - jr), lerp(-44, -88, 1 - jr)], h2: [lerp(-5, 27, 1 - jr), lerp(-40, -86, 1 - jr)], nod: -0.1 });
      if (B.p.fall > 0.5 && f <= 0.6) { const u = cl(f / 0.6); person('bearer', p.bx, 239 + (1 - u) * 112, { face: 1, lean: 0.3 * (1 - u), breath: br, h1: [lerp(24, 33, 1 - u), lerp(-56, -88, 1 - u)], h2: [lerp(-5, 27, 1 - u), lerp(-40, -86, 1 - u)] }); }
      poly([[96, 238], [150, 236], [1900, 234], [1900, 900], [-100, 900], [40, 420], [84, 280]], '#a87a5a'); poly([[96, 238], [118, 238], [104, 300], [70, 420], [0, 620], [-100, 900], [40, 420], [84, 280]], '#7f5a46'); box(150, 238, 1700, 5, 'rgba(236,200,150,.4)');
      for (let n = 0; n < 24; n++) box(150 + RN[n] * 620, 248 + RN[n + 40] * 60, 24, 2.6, 'rgba(70,42,36,.25)', 1);
      for (const [x, k] of [[430, 1], [580, 1.1], [760, 1]]) put(x, 236, k, () => tent(0, 0, 0.9, 0, '#7a3f3f', '#5f3032'), T * (x % 3 ? 1 : -1));
      if (jr < 0.96 && jx < 140) { for (const [x, o] of [[133, 0], [124, 4]]) { oval(x, 236 - o * 0.4, 6, 4, '#b07850'); for (let n = 0; n < 3; n++) limb([[x + 1 + n, 235 - n], [x + 7, 237 - n]], '#96613d', 1); } }
      // 地上的盾和矛
      if (f > 0.05) fade(ramp(f, 0.1, 0.5), () => { shield(286, 243, 0.9, 0.1, 0.34); spear(256, 250, -0.06, 80); shield(356, 246, 1, -0.05, 0.34); spear(330, 240, 0.05, 88); shield(408, 252, 0.8, 0, 0.34); spear(384, 256, -0.03, 76); });
      for (const [x, w, d] of [[262, 'phil', 0], [312, 'phil2', 0.12], [364, 'phil', 0.2], [410, 'phil2', 0.28]]) { const u = ramp(f, 0.12 + d, 0.72 + d); if (u > 0.98) continue; const run = u > 0.02; phil(w, x + u * 460, 238, { face: run ? 1 : -1, step: run ? now * 9 : null, lean: run ? 0.22 : jr > 0.5 ? -0.14 : 0.1, breath: br, h1: run ? [24, -60] : [26, -58] }); if (!run) spear(x - 26, 238, -Math.PI / 2, 108); }
      if (jr >= 0.96 || jx >= 140) { if (B.p.fall > 0.5 && f > 0.6) person('bearer', p.bx, 239, { face: 1, step: Math.abs(p.bx - B.p.bx) > 2 ? now * 6 : null, breath: br, h1: [24, -56] }); const hx = 28, hy = -66; person('jonathan', Math.max(116, jx), 239, { face: 1, step: st, breath: br, lean: B.p.quake > 0.5 ? 0.12 * Math.sin(now * 9) * ramp(s, 0.4, 1) : 0, h1: [hx, hy] }); if (B.p.fall > 0.5) sword(Math.max(116, jx) + hx, 239 + hy, -0.7, 0.95); }
      if (B.p.quake > 0.5) { const a = ramp(s, 0.4, 2); limb([[250, 238], [262, 252], [252, 268], [272, 290]].map(([x, y]) => [lerp(250, x, a), lerp(238, y, a)]), '#3a2422', 5 * a); limb([[338, 237], [326, 256], [344, 276], [336, 300]].map(([x, y]) => [lerp(338, x, a), lerp(237, y, a)]), '#3a2422', 4 * a); for (let n = 0; n < 12; n++) { const x = 150 + RN[n] * 260; oval(x, 240 - Math.abs(Math.sin(now * 9 + n * 2)) * 9 * a, 3, 2.6, '#6f4e40'); } dust(236, now * 5, 0.2 * a); }
    });
  }
  /** 平原上的非利士大营 */
  function rout({ s, now, p, B }) {
    const v = shake(cam(p, now), 0.8 * p.quake, now); sky('noon', v, now, { sun: [90, 30, 14], hills: ['#b0a898', '#9c8f78'], y: 196 });
    lens(v, 1, () => {
      ground('#cdb07e', 'rgba(120,92,60,.28)', 196);
      for (let n = 0; n < 11; n++) { const x = -340 + n * 98; put(x, 206 + (n % 2) * 5, 0.52, () => tent(0, 0, 1, 0, n % 2 ? '#7a3f3f' : '#54506c', n % 2 ? '#5f3032' : '#403d56'), (n % 3 ? 0.14 : -0.16) * Math.max(p.quake, p.fight) + Math.sin(now * 18 + n) * 0.02 * p.quake); } for (const x of [-120, 210, 420]) smoke(x, 200, 1.1, now + x, 0.55);
      for (let n = 0; n < 60; n++) { const d = n % 2 ? 1 : -1, u = m1(now * (0.05 + RN[n + 9] * 0.07) + RN[n]), x = d > 0 ? lerp(-420, 860, u) : lerp(860, -420, u), y = 212 + RN[n + 80] * 26; soldier(x, y - Math.abs(Math.sin(now * 9 + n)) * 2, 0.9 + (y - 212) * 0.012, PHI[n % 4], '#6a4632'); }
      dust(226, now * 3, 0.22);
      if (p.fight > 0.05) { const a = ramp(p.fight, 0.05, 0.5), q = Math.sin(now * 2.6) * 0.18; for (const [x, w, w2, o] of [[232, 'phil', 'phil2', 0], [372, 'phil2', 'phil', 1.4]]) { const t = Math.sin(now * 2.6 + o) * 6; phil(w, x - 34, 248, { face: 1, lean: 0.1, h1: [25, -76 + t], h2: [-14, -52] }); phil(w2, x + 34, 248, { face: -1, lean: 0.06, h1: [25, -78 - t], h2: [-12, -50] }); sword(x - 9, 172 + t, -0.95 + q, 0.9); sword(x + 9, 170 - t, Math.PI + 0.95 + q, 0.9); }
        const sx = lerp(-150, 46, p.saul), st = p.saul < 0.97 ? now * 8 : null; for (const [d, w] of [[-52, 'man'], [-96, 'servant'], [-142, 'man2']]) person(w, sx + d, 246, { step: st, lean: st ? 0.2 : 0, h1: [22, -58] }); person('saul', sx, 248, { keep: 1, step: st, lean: st ? 0.18 : -0.08, h1: [st ? 24 : 18, st ? -60 : -50] }); if (st) sword(sx + 30, 190, -0.6, 0.95); else sword(sx + 18, 198, 0.9, 0.95); }
    });
  }
  /** 以法莲山地：人从洞里跑出来 */
  function caves({ s, now, p }) {
    const v = cam(p, now), o = p.out; sky('noon', v, now, { sun: [330, 26, 14], hills: ['#a9b0a0', '#97a082'], y: 190 });
    lens(v, 1, () => {
      poly([[-1500, 400], [-1500, 40], [-300, 30], [-120, 20], [20, 60], [130, 74], [240, 150], [330, 210], [420, 226], [1900, 226], [1900, 900], [-1500, 900]], '#a98f68'); poly([[-1500, 400], [-1500, 130], [-240, 120], [-60, 130], [90, 160], [220, 214], [360, 236], [360, 400]], '#937a58');
      const H = [[-150, 118, 1], [-20, 126, 1.15], [104, 156, 1]]; for (const [x, y, k] of H) { g.beginPath(); g.moveTo(x - 24 * k, y + 26); g.quadraticCurveTo(x - 24 * k, y - 26 * k, x, y - 26 * k); g.quadraticCurveTo(x + 24 * k, y - 26 * k, x + 24 * k, y + 26); g.closePath(); g.fillStyle = '#2c2028'; g.fill(); limb([[x - 26 * k, y + 27], [x + 26 * k, y + 27]], '#c4a77c', 4); }
      for (const [x, y, k] of [[-80, 160, 0.9], [50, 196, 0.8], [-200, 176, 1], [170, 204, 0.7]]) bush(x, y, k, '#73854f');
      flat(238, '#c4a878');
      H.forEach(([x, y], h) => { for (let n = 0; n < 5; n++) { const u = cl(o * 1.7 - n * 0.17 - h * 0.05); if (u <= 0.01) continue; const e = 190 + ((n * 3 + h) % 15) * 34; person(MEN[(n + h * 3) % 8], lerp(x, e, u), lerp(y + 26, 246, Math.min(1, u * 1.15)), { k: lerp(0.46, 0.8, u), step: now * 9 + n, lean: 0.24, h1: [22, -58] }); } });
      dust(246, now * 3, 0.18);
    });
  }
  /** 追：一开始满山遍野，后来一个个走不动 */
  function chase({ s, now, p }) {
    const v = cam(p, now), sl = p.slow, sp = lerp(9, 2.6, sl), d = p.dusk; sky(d > 0.5 ? 'dusk' : 'noon', v, now, { sun: d > 0.5 ? [330, 168, 15] : [250, 20, 14], hills: d > 0.5 ? ['#7a4a68', '#5f3d5c'] : ['#a9b0a0', '#97a082'], y: 204 });
    const roll = now * lerp(60, 14, sl);
    lens(v, 0.6, () => { flat(206, d > 0.5 ? '#8a6158' : '#b5a272'); for (let n = 0; n < 14; n++) bush(-500 + ((((n * 97 - roll * 0.4) % 1360) + 1360) % 1360), 212, 0.7, d > 0.5 ? '#5a4a50' : '#73854f'); });
    lens(v, 1, () => {
      ground(d > 0.5 ? '#a9785c' : '#c9ae7c', 'rgba(110,76,56,.3)', 222);
      if (p.all > 0.03) { for (let n = 0; n < 70; n++) soldier(-430 + RN[n] * 1150 * 1 + Math.sin(now + n) * 3, 206 + RN[n + 90] * 22 - Math.abs(Math.sin(now * 8 + n)) * 2, 0.95, ISR[n % 5], '#8f5c3c'); for (let n = 0; n < 16; n++) soldier(620 + RN[n] * 260, 208 + RN[n + 9] * 16, 0.85, PHI[n % 4], '#6a4632'); dust(224, now * 4, 0.2); }
      for (let n = 0; n < 8; n++) { const x = 420 - n * 62, w = MEN[(n * 3) % 8], droop = sl * (0.5 + RN[n + 5] * 0.4); person(n === 1 ? 'saul' : w, x, 242 + (n % 2) * 6, { face: 1, step: d > 0.5 && n % 3 === 0 ? null : now * sp + n * 1.7, lean: lerp(0.2, 0.12 + droop * 0.4, sl), nod: droop * 0.5, h1: sl > 0.5 ? (n % 3 === 1 ? [18, -30] : null) : [22, -58] }); }
      dust(246, now * lerp(4, 1, sl), 0.13);
    });
  }
  /** 早上起誓 */
  function oath({ now, p }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: [120, 130, 15], hills: ['#a88a98', '#8c7284'], y: 206 });
    lens(v, 1, () => { ground('#b8946c', 'rgba(110,76,56,.3)', 220); rock(300, 244, 1.7); const u = p.up, br = Math.sin(now * 1.3) * 0.5; for (let n = 0; n < 40; n++) soldier(-380 + RN[n] * 500, 220 + RN[n + 9] * 8, 0.9, ISR[n % 5], '#8f5c3c'); [[-30, 0], [18, 1], [62, 2], [106, 3], [150, 4], [192, 5]].forEach(([x, n]) => person(MEN[n + 1], x, 242 + (n % 2) * 6, { face: 1, nod: -0.1, breath: br, h1: [lerp(7, 15, u), lerp(-40, -112, cl(u * 1.6 - n * 0.1))] })); person('saul', 298, 210, { face: -1, breath: br, h1: [lerp(8, 17, u), lerp(-40, -114, u)] }); });
  }
  /** 有蜜的树林。蜂房挂在 (292, 150) 一带 */
  function wood({ s, now, p, B }) {
    const v = cam(p, now); wash(['#2f5a4c', '#5f8f5f', '#b9c47a']); glow(210, 40, 330, 0.6, '255,240,170');
    lens(v, 0.45, () => { for (let n = 0; n < 26; n++) box(-560 + n * 58 + RN[n] * 24, -300, 12 + RN[n + 7] * 9, 520, n % 2 ? '#4d7a5a' : '#58875f'); flat(212, '#7d9a58'); });
    lens(v, 1, () => {
      flat(224, '#8f8a4c'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 236 + RN[n + 50] * 60, 8, 2.2, n % 2 ? 'rgba(190,160,70,.5)' : 'rgba(80,90,46,.4)', 0.2);
      for (const [x, w] of [[-330, 40], [-190, 30], [-40, 34], [420, 36], [560, 30], [700, 42]]) { box(x, -400, w, 632, '#5d4536'); box(x + w * 0.62, -400, w * 0.38, 632, '#4a3529'); }
      for (let n = 0; n < 4; n++) poly([[60 + n * 92, -200], [84 + n * 92, -200], [30 + n * 92, 240], [-14 + n * 92, 240]], 'rgba(255,244,180,.1)');
      // 大树和横枝，蜂房
      poly([[306, 236], [322, 150], [316, -400], [376, -400], [370, 160], [392, 236]], '#6b4d3a'); poly([[350, 236], [352, -400], [376, -400], [370, 160], [392, 236]], '#543b2d'); limb([[324, 112], [286, 98], [244, 100]], '#6b4d3a', 13); limb([[262, 98], [232, 84]], '#6b4d3a', 7);
      for (const [x, y, r] of [[236, 74, 22], [206, 84, 18], [262, 64, 20]]) oval(x, y, r * 1.3, r * 0.8, '#4d7f4a');
      glow(284, 132, 52, 0.4, '255,200,90'); g.beginPath(); g.moveTo(268, 102); g.bezierCurveTo(256, 128, 266, 156, 282, 164); g.bezierCurveTo(300, 156, 308, 126, 298, 104); g.closePath(); g.fillStyle = '#c47d22'; g.fill(); for (let r = 0; r < 5; r++) for (let c = 0; c < 4 - (r > 3 ? 2 : 0); c++) oval(270 + c * 8 + (r % 2) * 4 + (r > 3 ? 6 : 0), 112 + r * 10, 3.4, 3.6, (r + c) % 3 ? HONEY2 : '#e0932a');
      for (const [x, o, sp] of [[282, 0, 0.55], [274, 0.5, 0.42], [291, 0.25, 0.48]]) { const u = m1(now * sp + o); limb([[x, 156], [x, 162 + Math.min(1, u * 3) * 9]], HONEY, 3); if (u > 0.33) { const q = (u - 0.33) / 0.67; oval(x, 172 + q * q * 66, 2.6, 4, HONEY); } }
      oval(284, 243, 36, 6.4, '#d98f22'); oval(280, 242, 26, 3.8, HONEY2); { const u = m1(now * 0.55); oval(284, 243, 30 * u, 4.4 * u, `rgba(255,240,180,${0.5 * (1 - u)})`); }
      for (let n = 0; n < 5; n++) oval(284 + Math.sin(now * 1.7 + n * 1.9) * (22 + n * 5), 126 + Math.cos(now * 2.3 + n * 2.4) * 22, 2.1, 1.5, '#4a3320');
      // 兵
      const td = p.tired, br = Math.sin(now * 1.1) * 0.8, tl = p.tell;
      const eye = B.set === 'woodJ' && (p.tell > 0.1 || p.eat > 0.5);
      const row = [[-84, 'man2', 1], [-36, 'servant', 1], [8, 'brother2', 1], [52, 'man', 1], [420, 'reuben', -1], [462, 'servant', -1]];
      if (B.set === 'wood') { const go = s < 2.4 && B.at.startsWith('队伍'), off = go ? (1 - ramp(s, 0, 2.4)) * -120 : 0; for (const [x, w, f] of [...row.slice(0, 4), [350, 'simeon', -1]]) person(w, x + 60 + (f > 0 ? off : 0) + (x === 350 ? 0 : 0), 246, { face: x === 52 && p.look > 0.5 ? -1 : f, step: go && f > 0 ? now * 4 + x : null, lean: 0.18 * td, nod: 0.3 * td, breath: br }); person('brother', 206 + off, 250, { face: p.look > 0.5 && s > 2.6 ? -1 : 1, step: go ? now * 4 : null, nod: -0.05, lean: 0.06, breath: br }); }
      else {
        for (const [x, w, f] of row) person(w, x, 246, { face: f, lean: 0.12, nod: eye ? 0 : 0.25, breath: br, h1: w === 'man' && tl > 0.05 ? [lerp(8, 29, tl), lerp(-40, -62, tl)] : null });
        const J = p.jx, st = Math.abs(p.jx - B.p.jx) > 2 ? now * 4.4 : null, dp = p.dip, e = p.eat, h = e > 0.05 ? [lerp(18, 15, e), lerp(-56, -88, e)] : [lerp(18, 28, dp), lerp(-56, -68, dp)];
        const face = tl > 0.15 ? -1 : 1; if (p.bright > 0.02) glow(J, 146, 84, 0.55 * p.bright * (B.p.tell > 0.1 ? 1 - ramp(s, 0, 2) : 1), '255,226,140');
        person('jonathan', J, 248, { face, step: st, nod: e * 0.05, breath: br, h1: h, h2: null });
        const hx = J + h[0] * face, hy = 248 + h[1], tx = hx + face * lerp(lerp(-3, 62, dp), 5, e), ty = hy + lerp(lerp(-52, -26, dp), -9, e), bx = hx - (tx - hx) * lerp(0.95, 0.5, dp) - (e > 0.3 ? face * 18 * e : 0), by = hy - (ty - hy) * lerp(0.95, 0.6, dp) + (e > 0.3 ? 58 * e : 0);
        limb([[bx, by], [tx, ty]], '#8a5a34', 3.6); if (dp > 0.6 || e > 0.05 || B.p.tell > 0.05 || p.bright > 0.02) { oval(tx, ty, 4.6, 5.4, HONEY); oval(tx - 1, ty - 1.4, 1.8, 2.2, HONEY2); limb([[tx, ty + 3], [tx, ty + 8 + Math.sin(now * 1.4) * 2]], HONEY, 2); } oval(hx, hy, 4.3, 4.3, '#b07850');
      }
    });
  }
  /** 扑到抢来的牛羊上：只画人往牲口那边跑 */
  function spoil({ s, now, p }) {
    const v = cam(p, now); sky('dusk', v, now, { sun: [80, 186, 15], hills: ['#6a4264', '#523655'], y: 206 });
    lens(v, 1, () => { ground('#8a6156', 'rgba(60,36,50,.35)', 220); for (const [x, y, k, f, c] of [[330, 236, 1, -1, '#8a5a3c'], [410, 242, 1.1, 1, '#5f4436'], [500, 238, 1, -1, '#a87a50']]) ox(x, y, k, now, { face: f, c, d: '#4a3228' }); for (const [x, y, f] of [[284, 244, -1], [372, 250, 1], [452, 252, -1], [560, 246, -1]]) S.sheep(x, y, 0.95, now, '#e2d2be', f); const u = p.run; for (let n = 0; n < 9; n++) { const e = 236 - n * 44, x = lerp(e - 190, e, cl(u * 1.15)); person(MEN[n % 8], x, 246 + (n % 2) * 6, { face: 1, step: u < 0.86 ? now * 9 + n : null, lean: u < 0.86 ? 0.36 : 0.5, h1: [30, -52 + Math.sin(now * 5 + n) * 4], h2: [26, -46] }); } dust(248, now * 2, 0.14, '190,140,120'); dim(0.16); });
  }
  /** 夜里的空地：大石头、火、坛 */
  function night({ s, now, p, B }) {
    const v = cam(p, now); sky('night', v, now, { sun: [96, 24, 11], hills: ['#2f3160', '#282a52'], y: 200 });
    lens(v, 1, () => {
      ground('#4d4660', 'rgba(20,18,40,.35)', 216); const f = p.fire, br = Math.sin(now * 1.2) * 0.5; glow(236, 214, 300, 0.55 * f, '255,150,80');
      for (let n = 0; n < 30; n++) { const x = -420 + RN[n] * 1100; soldier(x, 218 + RN[n + 9] * 6, 0.85, '#4f4a68', '#5f4a50'); }
      S.blaze(236, 236, 40, 54 * f, now);
      const ask = B.set === 'nightAsk';
      if (!ask) {
        const r = p.roll, bx = lerp(20, 150, r); const pushing = r < 0.97 && B.at.startsWith('有人');
        put(bx, 224, 1, () => { oval(0, -8, 38, 30, '#8c7a78'); g.save(); g.rotate(pushing ? r * 4 : 4); poly([[-22, -12], [6, -24], [28, -4], [16, 14], [-14, 16]], '#a08c86'); limb([[-14, 4], [2, -4], [14, 4]], '#776764', 2); g.restore(); }); limb([[bx - 34, 246], [bx + 34, 246]], 'rgba(20,16,36,.5)', 5);
        if (B.at.startsWith('有人')) for (const [d, w] of [[-52, 'man'], [-84, 'servant'], [-116, 'man2']]) person(w, bx + d, 248, { face: 1, step: pushing ? now * 5 : null, lean: pushing ? 0.42 : 0, h1: [lerp(8, 32, pushing ? 1 : 0), -54], h2: [lerp(5, 28, pushing ? 1 : 0), -44], breath: br });
        if (p.queue > 0.02) { const q = p.queue; for (let n = 0; n < 4; n++) { const x = 84 - n * 112 - (1 - q) * 190, st = q < 0.97 ? now * 4 : null; ox(x - 54, 246, 0.94, now + n, { go: q < 0.97 ? 1 : 0, c: ['#8a5a3c', '#6a4a40', '#a87a50', '#7a5648'][n], d: '#4a3228' }); limb([[x - 14, 206], [x + 10, 198]], '#d9b888', 1.8); person(MEN[n + 1], x + 6, 248, { step: st, h1: [6, -50], h2: [-20, -42], breath: br }); } }
        if (B.p.altar > 0.5) { const a = p.altar; g.save(); g.beginPath(); g.rect(200, 246 - 78 * a, 240, 90 * a + 20); g.clip(); altar(330, 246, 1.35, now, 0); g.restore(); if (a > 0.9) glow(330, 200, 60, 0.3, '255,180,100'); person('saul', 272, 248, { keep: 1, face: 1, lean: 0.28, h1: [33, -58 + Math.sin(now * 2) * 2], h2: [28, -52] }); box(300, 184, 15, 11, '#a08c78', 3); person('servant', 392, 248, { face: -1, lean: 0.2, h1: [27, -50], breath: br }); }
        else person('saul', 300, 248, { face: -1, h1: [28, -62], breath: br });
      } else {
        altar(338, 246, 1.35, now, 24 * f); const a = p.ask; for (const [x, w, n] of [[-30, 'man', 0], [22, 'servant', 1], [70, 'brother2', 0], [118, 'man2', 1]]) person(w, x, 246, { sit: 1, seat: 12, face: 1, breath: br, h1: n ? [16, -34] : null });
        person('ahijah', 396, 248, { face: -1, breath: br, h1: a > 0.4 ? [16, -112] : [28, -62], h2: a > 0.4 ? [10, -108] : null }); person('saul', 284, 248, { face: a > 0.4 ? 1 : -1, breath: br, nod: a * -0.2, h1: a > 0.4 ? [16, -104] : [30, -70], h2: a > 0.4 ? [10, -100] : null });
      }
      dim(0.14 + 0.2 * (1 - f));
    });
  }
  /** 抽签：左边是百姓，右边是约拿单和扫罗 */
  function lots({ s, now, p, B }) {
    const v = cam(p, now), d = p.dawn; sky('night', v, now, { sun: [96, 24, 11], hills: ['#2f3160', '#282a52'], y: 200 }); if (d > 0.01) fade(d, () => sky('dawn', v, now, { sun: [330, 150, 15], hills: ['#8a6a8a', '#6d5878'], y: 200 }));
    lens(v, 1, () => {
      ground(d > 0.4 ? '#9a7a6a' : '#4d4660', 'rgba(20,18,40,.3)', 216); const f = p.fire, br = Math.sin(now * 1.3) * 0.5; altar(420, 240, 1.05, now, 0); glow(180, 226, 260, 0.45 * f, '255,150,80'); S.blaze(160, 228, 24, 30 * f, now);
      const sp = p.split, ad = p.adv, cr = p.crowd; for (let n = 0; n < 34; n++) soldier(-460 + RN[n] * 500 - 60 * sp, 219 + RN[n + 9] * 7, 0.9, d > 0.4 ? ISR[n % 5] : '#5a5470', '#6f5450');
      const back = (1 - cr) * -150, rel = p.relief;
      [[-150, 'reuben'], [-108, 'man2'], [-66, 'servant'], [-24, 'brother'], [18, 'man'], [60, 'brother2'], [100, 'simeon']].forEach(([x, w], n) => {
        const e = rel > 0.5 && p.pick > 0 ? [-110, -70, -30, 10, 50, 90, 124][n] : [-20, 26, 70, 112, 256, 292, 152][n], q = ramp(ad, 0.02 + (6 - n) * 0.05, 0.6 + (6 - n) * 0.05), X = lerp(x - 44 * sp + back, e, q), mv = (q > 0.01 && q < 0.98) || Math.abs(p.split - B.p.split) > 0.02 || Math.abs(p.crowd - B.p.crowd) > 0.02;
        const front = n === 4 || n === 5; person(w, X, 243 + (n % 2) * 5, { face: Math.abs(p.crowd - B.p.crowd) > 0.02 ? -1 : 1, step: mv ? now * 5 + n : null, breath: Math.sin(now * 1.2 + n) * 0.7, nod: ad > 0.03 ? 0 : B.at.startsWith('没有一个') ? 0.42 : 0.12, h1: ad > 0.7 && rel < 0.5 ? (front ? [24, -74 + Math.sin(now * 2 + n) * 2] : [22, -86 - (n % 3) * 6]) : null, h2: ad > 0.7 && rel < 0.5 && front ? [-20, -56] : null });
      });
      const J0 = lerp(140, 206, sp), jm = Math.abs(p.split - B.p.split) > 0.02, pk = p.pick; if (pk < 0.55) { limb([[150, 252], [214, 250]], '#8a5a34', 3.6); oval(216, 250, 4.4, 4, HONEY); }
      { const up = ramp(pk, 0.55, 1), dn = pk > 0.01 ? ramp(pk, 0, 0.4) * (1 - up) : 0, hx = lerp(lerp(8, 30, dn), 22, up), hy = lerp(lerp(-41, -8, dn), -62, up); if (ad > 0.3) glow(J0, 170, 90, 0.5 * ad, '255,220,150'); person('jonathan', J0, 247, { face: 1, step: jm ? now * 5 : null, breath: br, lean: dn * 1.0, nod: pk > 0.5 ? 0.2 : -0.04, h1: pk > 0.01 ? [hx, hy] : B.at.startsWith('约拿单没有躲') ? [17, -58] : null, h2: B.at.startsWith('约拿单没有躲') ? [12, -54] : null }); if (pk >= 0.55) { const x = J0 + hx, y = 247 + hy; limb([[x - 6, y + 56], [x + 3, y - 22]], '#8a5a34', 3.6); oval(x + 3, y - 24, 4.6, 5.2, HONEY); oval(x + 2, y - 25.6, 1.7, 2, HONEY2); oval(x, y, 4.3, 4.3, '#b07850'); } }
      if (p.sx < 515) { const p0 = p; p = { ...p0, sx: p0.sx + 44 * p0.adv }; const go = Math.abs(p0.sx - B.p.sx) > 2, sw = p.swear, hd = p.hand, f2 = go ? 1 : -1; if (hd < 0.02 || go) sheath(p.sx + 3 * f2, 193, Math.PI / 2 + 0.55 * f2 * -1, 0.95); person('saul', p.sx, 248, { face: f2, step: go ? now * 4.4 : null, breath: br, lean: sw * -0.05, nod: rel * 0.3, h1: sw > 0.02 ? [lerp(8, 18, sw), lerp(-40, -112, sw)] : null, h2: hd > 0.02 ? [11, -46] : null }); if (hd >= 0.02 && !go) { sheath(p.sx - 8, 197, 0.95, 1); oval(p.sx - 13, 193, 5.4, 5, '#9a623f'); for (let n = 0; n < 3; n++) limb([[p.sx - 16 + n * 2.4, 190 + n * 1.6], [p.sx - 11 + n * 2.4, 194 + n * 1.6]], '#7f4d30', 1.1); } }
      dim(0.16 * (1 - d));
    });
  }
  /** 近看：布上的两块签 */
  function stonesSet({ s, now, p, B }) {
    const v = cam(p, now); wash(['#3a3048', '#4a3c50', '#3a2f44']); lens(v, 1, () => {
      box(-1600, 150, 3600, 900, '#5a4a58'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 160 + RN[n + 40] * 150, 5, 2, 'rgba(30,22,40,.35)'); glow(200, 190, 260, 0.6, '255,170,90');
      poly([[90, 170], [306, 164], [340, 236], [62, 244]], '#c9b48a'); poly([[90, 170], [306, 164], [310, 172], [87, 178]], '#e2d0a8'); limb([[66, 236], [337, 229]], '#7a2f4a', 3); limb([[80, 214], [328, 208]], 'rgba(120,90,60,.35)', 2);
      const u = ramp(s, 0.9, 1.9), hop = (q) => Math.abs(Math.sin(q * 9)) * 16 * (1 - q), t = ramp(s, 1.2, 3), y = (e) => lerp(96, e, u * u) - hop(t) * (u > 0.98 ? 1 : 0);
      // 手
      const h = 1 - ramp(s, 1.8, 3.4); fade(h, () => { limb([[420, 20], [300, 60], [238, 84]], '#5c2137', 40); limb([[262, 74], [226, 92]], '#9a623f', 23); for (const [a, b] of [[208, 98], [212, 106], [222, 110]]) limb([[232, 92], [a, b]], '#9a623f', 8); limb([[286, 48], [296, 78]], '#f4cf7d', 4); });
      if (s > 0.8) { for (const [x, e, c, c2] of [[162, 212, '#efe6d2', '#cfc2a6'], [240, 206, '#4a4658', '#322f42']]) { const X = lerp(218, x, u), Y = y(e); oval(X, e + 7, 17, 4, `rgba(60,36,40,${0.35 * u})`); oval(X, Y, 16, 11, c2, 0.1); oval(X - 1, Y - 2, 14, 8.6, c, 0.1); } if (s > 3.4) glow(240, 204, 46, 0.55 * ramp(s, 3.4, 4.6), '255,190,110'); }
    });
  }
  /** 往后的年月：四面打仗；sea 是海边平原那一边 */
  function years({ now, p, B }) {
    const v = cam(p, now), sea = B.p.sea > 0.5; sky(sea ? 'fire' : 'dusk', v, now, { sun: sea ? [200, 176, 18] : [330, 150, 15], hills: ['#6a3a52', '#4f2e48'], y: 200 });
    lens(v, 1, () => { ground('#6a4450', 'rgba(40,20,40,.35)', 212); const B1 = ['#d9a24a', '#5f8f7a', '#a8543a', '#6a7a9a'];
      for (let n = 0; n < 44; n++) { const l = n % 2, x = l ? -330 + RN[n] * 430 + Math.sin(now * 0.8) * 8 : 300 + RN[n] * 430 - Math.sin(now * 0.8) * 8; soldier(x, 214 + RN[n + 50] * 28, 1.05, l ? '#8c6a54' : sea ? PHI[n % 4] : '#7a5a6a', '#4a2e30'); }
      if (!sea) for (let n = 0; n < 4; n++) S.banner(330 + n * 74, 226, 92, B1[n], now + n, 1); else for (const x of [330, 420]) S.banner(x, 226, 92, '#c9483a', now + x, 1); for (const x of [-60, 20]) S.banner(x, 228, 96, '#7a2f4a', now + x, 1);
      person('saul', 172, 246, { keep: 1, face: sea ? 1 : Math.sin(now * 0.9) > 0 ? 1 : -1, lean: 0.06, h1: [26, -72], breath: Math.sin(now * 1.4) * 0.5 }); if (sea) sword(198, 174, -0.6, 1); else sword(172 + 26 * (Math.sin(now * 0.9) > 0 ? 1 : -1), 174, Math.sin(now * 0.9) > 0 ? -0.6 : Math.PI + 0.6, 1); dust(244, now * 2, 0.12, '220,150,120'); });
  }
  const room = (v) => { wash(['#6a4a3e', '#94694e', '#b0835c']); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#6b4a3a'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 260, 26, 4, 'rgba(70,44,34,.2)', 2); for (let n = -5; n < 9; n++) { box(n * 170 - 14, -400, 26, 630, '#7d5742'); box(n * 170 - 20, 40, 38, 10, '#64432f'); } box(-1600, 20, 3600, 16, '#5a3c2e'); poly([[-120, 232], [560, 232], [640, 300], [-200, 300]], '#7a2f4a'); limb([[-126, 236], [566, 236]], '#f0b451', 2.4); }); };
  /** 扫罗的家人 */
  function kin({ now, p }) { const v = cam(p, now); room(v); lens(v, 1, () => { const br = (n) => Math.sin(now * 1.2 + n) * 0.6; box(172, 206, 58, 34, '#8a5a3a', 3); box(172, 150, 10, 90, '#a8743f', 2); person('saul', 204, 240, { sit: 1, seat: 34, face: 1, breath: br(0), h1: [16, -48] }); person('jonathan', 128, 242, { face: 1, breath: br(1) }); person('brother2', 86, 242, { face: 1, breath: br(2), k: 0.92 }); person('benjamin', 48, 242, { face: 1, breath: br(3), k: 0.84 }); person('woman2', 268, 242, { face: -1, breath: br(4), k: 0.9 }); person('michal', 304, 242, { face: -1, breath: br(5), k: 0.8 }); person('abner', 362, 243, { face: -1, breath: br(6), h1: [18, -50] }); spear(380, 243, -Math.PI / 2, 116); }); }
  /** 召勇士；门口来了撒母耳 */
  function hall({ s, now, p, B }) {
    const v = cam(p, now); room(v); lens(v, 1, () => { const br = Math.sin(now * 1.2) * 0.6, d = p.sam;
      box(388, 96, 76, 136, '#4a3024', 4); box(394, 102, 64, 130, '#f3dfae'); poly([[394, 232], [458, 232], [400, 290], [290, 290]], 'rgba(255,226,160,.28)');
      box(72, 206, 58, 34, '#8a5a3a', 3); box(72, 148, 10, 92, '#a8743f', 2); person('saul', 104, 240, { sit: 1, seat: 34, face: 1, breath: br, lean: d > 0.3 ? 0.14 : 0, h1: d > 0.3 ? null : [31, -62] });
      const c = p.come; [['joab', 172], ['barak', 212], ['gideon', 252], ['joshua', 292]].forEach(([w, e], n) => { const u = cl(c * 1.5 - n * 0.14), x = lerp(e + 270, e, u) - d * 0, m = u > 0.01 && u < 0.98; if (u < 0.02) return; person(w, x, 244 + (n % 2) * 5, { face: d > 0.4 ? 1 : -1, step: m ? now * 5 + n : null, breath: br }); spear(x + (d > 0.4 ? -9 : 12), 246, -Math.PI / 2, 116); });
      if (B.p.sam > 0.5) { const x = lerp(470, 388, ramp(s, 0.4, 3)), m = s > 0.4 && s < 2.9; person('samuel', x, 246, { face: -1, step: m ? now * 3.6 : null, breath: br, h1: [15, -58] }); limb([[x - 16, 246], [x - 15, 158]], '#8a5a34', 3.4); }
    });
  }
  return { camp, campWatch: camp, campLine: camp, campArk: camp, pass, cliff, cliffUp: cliff, cliffClimb: cliff, top, rout, caves, chase, chaseEnd: chase, oath, wood, woodJ: wood, spoil, night, nightAsk: night, lots, lotsTwo: lots, lotsAsk: lots, lotsFree: lots, stones: stonesSet, years, kin, hall };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
