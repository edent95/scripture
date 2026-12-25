// 《撒母耳记上》第 5 章，「讲成故事」的写法：打赢仗的人抬回一个箱子，放在自己的神旁边；第二天早上，神像倒在地上。箱子一座城一座城地转，转到哪里，哪里就有人病倒。
// 看见这一切的是大衮庙里管门的老祭司；最后一幕换到以革伦的首领，他接着走进第 6 章。大衮画成一尊简单的石像。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK, feathered, shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const f = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const GILT = { edge: '#f4cf7d', crown: 1 };
/** 非利士人：五个首领（以革伦的那一个是主角，青绿袍子）、大衮庙的老祭司、兵和城里人 */
const PHIL = {
  ekron: f('#a26a44', '#2a1c1a', '#2f7f7a', '#22605c', '#f0b451', { ...GILT, beard: '#2a1c1a' }), ashdod: f('#94603d', '#5a4a40', '#b0463c', '#8a332c', '#f4dca0', { ...GILT, beard: '#5a4a40' }), gaza: f('#a56b45', '#1d1518', '#4a5a9a', '#374578', '#f0b451', { ...GILT }), ashkelon: f('#9a623f', '#cfc6ba', '#c98f3a', '#a0702a', '#7a2f4a', { ...GILT, beard: '#cfc6ba' }), gath: f('#9a623f', '#1d1518', '#7a4a7f', '#5c3660', '#f0c46a', { ...GILT, beard: '#1d1518' }),
  keeper: f('#a8714a', '#efe9dd', '#efe4cc', '#cbbd9e', '#d9663f', { beard: 1, turban: '#d9663f' }), seer: f('#96603c', '#3a2a22', '#efe4cc', '#cbbd9e', '#2f7f7a', { beard: '#3a2a22', turban: '#2f7f7a' }), seer2: f('#a56d47', '#cfc6b4', '#5c4a7f', '#453661', '#d9b060', { beard: '#cfc6b4', turban: '#7a66a0' }),
  ph1: f('#94603d', '#1d1518', '#c9805a', '#a36242', '#2f5f7a', { gown: 0, turban: '#c9954a' }), ph2: f('#a56b45', '#2f211c', '#4f8a94', '#3a6b74', '#e8cf9a', { gown: 0, turban: '#c9954a' }), ph3: f('#a26a44', '#1d1518', '#d8b06a', '#b48c48', '#7a2f3a', { beard: '#1d1518' }), ph4: f('#a26a44', '#4a3024', '#8a9a5a', '#6a7842', '#e0b060', { beard: '#4a3024' }), pw1: f('#ad7449', '#2a1a18', '#c9566a', '#a13f52', '#f0c46a', { veil: '#e39aa4' }), pw2: f('#a26a44', '#2a1a18', '#5a7a9a', '#43607c', '#f0d9a0', { veil: '#a9c0d6' }),
};
const LORDS = ['ashdod', 'gaza', 'ekron', 'ashkelon', 'gath'];
const ov = (x) => ((x % 1) + 1) % 1;
const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
/** 本章的小工具：远一点的人（几笔画成，便宜）、夜色 */
const tools = (S) => {
  const { poly, limb, oval, box, put } = S, CL = ['#c9805a', '#4f8a94', '#d8b06a', '#8a9a5a', '#b0566a', '#6a7aa8', '#e0d2b0'], SK = ['#94603d', '#a56b45', '#8a563a', '#ad7449'];
  /** 一个人，约 100 高；up 0–1 举手；step 走路 */
  const mini = (x, y, k, n, { up = 0, step = null, bend = 0 } = {}) => put(x, y, k, () => { const c = CL[n % 7], q = SK[n % 4], w = step === null ? 0 : Math.sin(step) * 9; limb([[-4, -30], [-5 - w, -2]], q, 6); limb([[4, -30], [5 + w, -2]], q, 6); g2(bend, () => { poly([[-10, -80], [10, -80], [14, -12], [-14, -12]], c); limb([[-10, -78], [10, -78]], c, 7); limb([[-13, -14], [13, -14]], '#f0dcae', 2); box(-10, -52, 20, 5, n % 2 ? '#7a2f3a' : '#f0c46a'); oval(0, -95, 9, 11, n % 3 ? '#2a1c1a' : '#7a4a3a'); oval(2, -93, 7.4, 9, q); for (const e of [-1, 1]) limb([[e * 10, -76], [e * (up > 0.02 ? 19 : 14), lerp(-58, -94, up)], [e * (up > 0.02 ? 15 : 12), lerp(-44, -116 - Math.sin(n * 3) * 5, up)]], q, 6); }); });
  const g2 = (a, fn) => (a ? put(0, -12, 1, () => put(0, 12, 1, fn), a) : fn());
  const night = (a, c = '14,12,40') => { if (a > 0.01) box(-1600, -900, 3600, 2200, `rgba(${c},${a})`); };
  /** 抬腿：站着的人，前脚抬起 h */
  const lift = (who, x, y, k, h, c, skin, opt = {}) => { S.person(who, x, y, { k, ...opt }); const F = opt.face ?? 1; if (h > 1) put(x, y, k, () => { limb([[2, -46], [19, -30 - h * 0.6]], c, 15); limb([[19, -30 - h * 0.6], [22, -12 - h]], c, 12); limb([[22, -10 - h], [23, -3 - h]], skin, 6); limb([[23, -2 - h], [31, -2 - h]], skin, 5.4); }, 0, F); };
  return { mini, night, lift };
};
const TEM = { cx: 200, cy: 140, z: 0.85, fall: 0, cut: 0, open: 1, lamp: 1, dark: 0, px: 60, pf: 1, push: 0, crew: 0, bear: 0 };
const HALL = { cx: 200, cy: 150, z: 1, stand: 0, talk: 0, plead: 0, turn: 0 };
const EK = { cx: 200, cy: 130, z: 0.7, ax: -60, down: 0, back: 0, shout: 0, dusk: 0, lord: 0 };
const START = {
  road: { cx: 200, cy: 140, z: 0.75, near: 0 }, roadB: { cx: 200, cy: 150, z: 0.95, near: 1 },
  temple: { ...TEM, bear: 1, px: -20 }, morning: { ...TEM, fall: 1, open: 0, lamp: 0, dark: 0.5, px: 34 }, lift: { ...TEM, fall: 1, crew: 1, lamp: 0, px: 60 }, eve: { ...TEM, open: 0.6, dark: 0.3, px: 270, push: 1 }, second: { ...TEM, fall: 1, cut: 1, lamp: 0, dark: 0.25, px: -200 },
  sill: { cx: 190, cy: 150, z: 1.1, px: 60, up: 0, rub: 1, file: 0 }, sillB: { cx: 200, cy: 150, z: 1.2, px: 90, up: 0, rub: 1, file: 0 }, sillC: { cx: 200, cy: 150, z: 0.9, px: -300, up: 0, rub: 0, file: 1 },
  street: { cx: 200, cy: 150, z: 0.9, sick: 0, px: -120, crowd: 0 }, square: { cx: 200, cy: 150, z: 0.9, sick: 0, px: -300, crowd: 1 },
  hall: HALL, hallB: { ...HALL, stand: 1 }, gate: { cx: 200, cy: 140, z: 0.8 },
  gath: { cx: 200, cy: 150, z: 0.85 }, gathN: { cx: 200, cy: 150, z: 0.75 }, gathD: { cx: 200, cy: 150, z: 0.9 },
  ekron: EK, ekronB: { ...EK, ax: 90, down: 1, back: 1, dusk: 1, lord: 1 }, roofs: { cx: 200, cy: 170, z: 1.15, out: 0, cry: 0 },
};
export const BEATS = chain(START, [
  ['抬着一个箱子回家', 'road', 6, { z: 0.95, cy: 150 }],
  ['那是以色列上帝的约柜', 'road', 7, { cx: 200, cy: 148, z: 2.1 }],
  ['从以便以谢一路走到亚实突', 'road', 8, { cx: 220, cy: 142, z: 0.72, near: 1 }],
  ['庙里立着他们的神，大衮', 'temple', 7, { cx: 300, cy: 112, z: 1.45 }],
  ['他们把约柜放在大衮旁边', 'temple', 7, { cx: 215, cy: 150, z: 0.98, bear: 0 }],
  ['他吹熄了灯，把门关好', 'temple', 7, { cx: 120, cy: 160, z: 1.35, lamp: 0, open: 0, dark: 0.6, px: 34 }],
  ['老祭司推开了门', 'morning', 6, { cx: 60, cy: 160, z: 1.7, open: 1, dark: 0.16 }],
  ['台子上是空的', 'morning', 5, { cx: 322, cy: 150, z: 1.8 }],
  ['正倒在约柜前面', 'morning', 7, { cx: 200, cy: 176, z: 1.1 }],
  ['老祭司的手还扶着门', 'morning', 7, { cx: 40, cy: 178, z: 2.6 }],
  ['把大衮扶起来，放回原处', 'lift', 8, { cx: 220, cy: 146, z: 0.95, fall: 0 }],
  ['他用两只手推了推大衮', 'eve', 7, { cx: 286, cy: 160, z: 1.9 }],
  ['他的脚停在半空', 'sill', 6, { cx: 160, cy: 172, z: 1.6, px: 94, up: 1 }],
  ['一只手。石头的手。', 'sill', 5, { cx: 186, cy: 212, z: 3.6 }],
  ['旁边是大衮的头', 'sill', 7, { cx: 200, cy: 212, z: 2.7 }],
  ['只剩下大衮的身子', 'second', 7, { cx: 214, cy: 200, z: 1.5 }],
  ['约柜还在他们昨天放的地方', 'second', 6, { cx: 170, cy: 192, z: 2.4 }],
  ['从门槛上跨了过去', 'sillB', 7, { cx: 210, cy: 170, z: 1.5, px: 300, up: 1 }],
  ['进这座庙的人都这样走', 'sillC', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['城里的人病了', 'street', 6, { cx: 240, cy: 168, z: 1.3, sick: 1 }],
  ['门里有人在呻吟', 'street', 8, { cx: 170, cy: 158, z: 1.05, px: 190 }],
  ['这条路上挤满了人', 'roadB', 5, { cx: 200, cy: 152, z: 1.15 }],
  ['亚实突人聚到一起', 'square', 8, { cx: 200, cy: 164, z: 1.35 }],
  ['一座城一个，一共五个', 'hall', 7, { cx: 200, cy: 158, z: 1.02 }],
  ['五个人你看我，我看你', 'hall', 5, { cx: 200, cy: 168, z: 1.75, turn: 1 }],
  ['转到迦特去', 'hall', 6, { cx: 320, cy: 172, z: 2.1, talk: 1, turn: 0 }],
  ['看着箱子越走越远', 'gate', 8, { cx: 224, cy: 156, z: 1.25 }],
  ['约柜进了迦特', 'gath', 7, { cx: 230, cy: 160, z: 1.2 }],
  ['夜里到处是火把', 'gathN', 7, { cx: 210, cy: 156, z: 1.1 }],
  ['抬箱子的杠又上了肩', 'gathD', 6, { cx: 200, cy: 152, z: 1.6 }],
  ['坏消息走得比约柜快', 'ekron', 6, { cx: 190, cy: 128, z: 0.8, ax: -20 }],
  ['城墙上就喊起来了', 'ekron', 7, { cx: 270, cy: 92, z: 1.5, shout: 1, ax: 90 }],
  ['就退开了', 'ekron', 7, { cx: 112, cy: 170, z: 1.12, down: 1, back: 1, shout: 0.4 }],
  ['五个人都站着', 'hallB', 6, { cx: 200, cy: 164, z: 1.35, turn: 1 }],
  ['以革伦人求他们', 'hallB', 7, { cx: 124, cy: 190, z: 1.35, plead: 1, turn: 0 }],
  ['一盏灯灭了，又一盏灯灭了', 'roofs', 7, { cx: 200, cy: 160, z: 1.3, out: 1 }],
  ['合成一个声音', 'roofs', 9, { cx: 200, cy: 96, z: 0.9, cry: 1 }],
  ['现在只想把赢来的东西还回去', 'ekronB', 6, { cx: 150, cy: 140, z: 0.9 }],
  ['以革伦的首领站在城门口', 'ekronB', 8, { cx: 160, cy: 180, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, { ...SHILOH_FOLK, ...PHIL }), ['ph1', 'ph2']), H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky } = S, { mini, night, lift } = tools(S);
  const BEAR = ['ph1', 'ph2', 'ph2', 'ph1'], ST = '#a29c93', SD = '#857e77', SL = '#c4beb3', CUTC = '#dcd6ca';
  /** 石手，手心朝上放着，手指朝右 */
  const hand = (x, y, k, rot = 0) => put(x, y, k, () => { box(-11, -5, 13, 10, ST, 3); oval(-11, 0, 2.6, 5, CUTC); for (let n = 0; n < 4; n++) limb([[1, -3.6 + n * 2.5], [10 - Math.abs(n - 1.4) * 1.3, -4.4 + n * 2.9]], n % 2 ? SD : ST, 2.3); limb([[-5, -5], [0, -9]], ST, 2.8); }, rot);
  /** 大衮的头，侧面朝左，脖子的断口在 (0, 0) */
  const head = (x, y, k, rot = 0) => put(x, y, k, () => { box(-9, -10, 18, 11, SD); oval(-3, -22, 14, 16, ST); poly([[-15, -21], [4, -21], [5, -2], [-4, 6], [-17, 2]], SD); for (let n = 0; n < 3; n++) limb([[-13 + n * 5, -16], [-14 + n * 5, 1]], ST, 1.4); poly([[1, -34], [13, -34], [15, -8], [5, -6]], SD); poly([[-18, -31], [15, -31], [17, -50], [-19, -50]], ST); box(-18, -36, 33, 5, SL); limb([[-12, -47], [-12, -39]], SD, 2); limb([[-3, -47], [-3, -39]], SD, 2); limb([[6, -47], [6, -39]], SD, 2); }, rot);
  /** 大衮的石像，侧面朝左，脚底中点在 (x, y)，高约 172。cut 1：没有头和手 */
  const dagon = (x, y, k = 1, rot = 0, cut = 0) => put(x, y, k, () => {
    limb([[4, -112], [10, -92], [-8, -86]], SD, 11);
    poly([[-22, 0], [24, 0], [19, -80], [-15, -80]], ST); poly([[6, 0], [24, 0], [19, -80], [8, -80]], SD); for (const y0 of [-10, -30, -50]) { limb([[-21 - y0 * 0.1, y0], [22 + y0 * 0.05, y0]], SL, 2.4); for (let n = 0; n < 6; n++) limb([[-17 + n * 7, y0 + 2], [-17 + n * 7, y0 + 8]], SD, 1.4); }
    poly([[-15, -78], [19, -78], [22, -118], [10, -126], [-10, -126], [-19, -114]], ST); poly([[8, -78], [19, -78], [22, -118], [10, -126]], SD); box(-16, -84, 36, 8, SL);
    limb([[2, -114], [7, -92], [-14, -92]], ST, 12); limb([[2, -114], [7, -92], [-14, -92]], 'rgba(60,50,50,.12)', 3);
    if (cut > 0.5) { oval(0, -127, 10, 3.4, CUTC); oval(-20, -92, 3, 6.4, CUTC); } else { head(0, -126, 1); box(-29, -98, 13, 11, ST, 3); limb([[-20, -98], [-24, -103]], ST, 3.4); }
  }, rot);
  /** 大衮的庙，从里面看。门在左边 x = 34，约柜在 x = 170，台子在 x = 322 */
  const temple = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#3a2238', '#6e3a48', '#8f5048']);
    lens(v, 0.8, () => { for (let x = -1460; x < 1900; x += 120) { box(x, -500, 26, 730, '#7d4247'); box(x - 6, 20, 38, 12, '#c98a4a'); box(x - 3, 32, 32, 5, '#2f7f7a'); } box(-1500, -30, 3400, 14, '#c98a4a'); box(-1500, -14, 3400, 7, '#2f7f7a'); });
    lens(v, 1, () => {
      flat(226, '#6a4448'); for (let n = -12; n < 18; n++) limb([[n * 70, 226], [(n * 70 - 200) * 1.7 + 200, 380]], 'rgba(40,16,30,.22)', 1.6);
      // 门：外面的天亮
      const o = p.open; box(-10, 96, 88, 132, '#c98a4a', 2); g.save(); g.beginPath(); g.rect(-2, 104, 72, 124); g.clip(); wash(['#8a5f86', '#f0a878', '#f9d9a0'], 90, 230); box(-10, 210, 100, 30, '#cda772'); for (const e of [0, 1]) { const w = lerp(36, 9, o); box(e ? 70 - w : -2, 104, w, 124, '#5a3436'); box(e ? 73 - w : 2, 112, Math.max(0, w - 7), 48, '#6e4240', 1); box(e ? 73 - w : 2, 168, Math.max(0, w - 7), 50, '#6e4240', 1); } g.restore(); box(-14, 226, 96, 7, '#a07a58', 1);
      if (o > 0.02) { poly([[0, 232], [68, 232], [250, 330], [40, 330]], `rgba(255,214,150,${0.26 * o})`); glow(34, 170, 150, 0.4 * o, '255,206,140'); }
      // 台子和石像
      const up = p.crew > 0.02 ? 1 - ramp(s, 1.2, 6.2) : p.fall, L = up > 0.001 && up < 0.999; box(282, 212, 84, 20, '#8c7a78', 2); box(276, 206, 96, 8, '#b0a09a', 2); box(290, 218, 68, 4, '#74625f');
      if (up < 0.5) { oval(322, 207, 30, 4, 'rgba(30,12,24,.25)'); dagon(lerp(322, 326, up), lerp(206, 262, up), 1, -up * Math.PI / 2, p.cut); }
      H.ark(170, 234, 0.8, { shine: 0.25 + p.dark * 0.3 });
      if (p.lamp > 0.02 || p.dark < 0.9) { limb([[234, 232], [234, 176]], '#c08a34', 4); poly([[222, 234], [246, 234], [234, 224]], '#c08a34'); oil(233, 176, 1, now, p.lamp); }
      if (up >= 0.5) { oval(238, 276, 92, 7, 'rgba(30,12,24,.35)'); dagon(lerp(322, 326, up), lerp(206, 250, up), 1, -up * Math.PI / 2, p.cut); }
      if (p.crew > 0.02) { const q = Math.sin(now * 3) * 1.5, tip = [lerp(324, 184, up), lerp(60, 250, up)]; [['ph1', 398, -1], ['ph3', 428, -1]].forEach(([w, x, d], n) => { limb([tip, [x - 20, 182 + n * 5]], '#d9b98a', 2); person(w, x + (1 - up) * 14, 250 + n * 5, { k: 0.8, face: d, lean: -0.24, h1: [24, -62 + q], h2: [18, -58 - q] }); }); if (up > 0.12) { person('ph2', lerp(296, 200, up) - 10, 278, { k: 0.8, face: 1, lean: 0.4 * up + 0.15, h1: [22, lerp(-84, -34, up)], h2: [18, lerp(-76, -30, up)] }); person('ph4', lerp(290, 244, up) - 36, 282, { k: 0.8, face: 1, lean: 0.35 * up + 0.12, h1: [24, lerp(-80, -36, up)], h2: [20, lerp(-72, -32, up)] }); } else for (const [w, x] of [['ph2', 262], ['ph4', 230]]) person(w, x, 276, { k: 0.8, breath: br(now, x) }); }
      if (p.bear > 0.02 || B.set === 'temple') BEAR.forEach((w, n) => { const go = B.p.bear < 0.5 && B.p.lamp > 0.5, x = [246, 96, 226, 118][n] + (go ? [-10, -34, -8, -48][n] * ramp(s, 0.4, 2.6) : B.p.bear < 0.5 ? -400 : 0); person(w, x, 250 + (n % 2) * 4, { k: 0.8, face: 1, step: go && s < 2.6 ? now * 5 : null, h1: p.bear > 0.7 ? [16, -34] : null, breath: br(now, n) }); });
      const walk = Math.abs(p.px - B.p.px) > 3, dr = B.set === 'morning'; if (p.px > -150) person('keeper', p.px, 246, { k: 0.8, face: B.set === 'temple' && B.p.lamp < 0.5 ? -1 : 1, step: walk ? now * 5 : null, h1: p.push ? [28, -66 + Math.sin(now * 2.2) * 1.4] : dr ? [30, -60] : B.p.lamp < 0.5 ? [20, -56] : null, h2: p.push ? [25, -58] : null, lean: p.push * (0.14 + 0.05 * Math.sin(now * 2.2)), breath: br(now), nod: B.set === 'morning' && p.z > 2 ? 0.1 : 0 });
      if (L) for (let n = 0; n < 5; n++) oval(200 + n * 30, 276 - RN[n] * 8, 14, 4, 'rgba(220,190,160,.12)');
    });
    night(p.dark); if (p.dark > 0.1) lens(v, 1, () => { glow(170, 196, 74, 0.35 * p.dark, '255,224,150'); });
  };
  /** 门槛，从侧面剖开看：左边外面，右边庙里 */
  const sill = ({ s, now, p, B }) => {
    const thin = B.set !== 'sill'; // 走过去的时候，门槛画窄一点，断下来的东西在里侧，人从近的这一边跨
    const v = cam(p, now); sky('dawn', v, now, { sun: [40, 120, 15], hills: ['#9a7a8c', '#7f6478'] });
    lens(v, 1, () => {
      flat(238, '#c49c74'); box(196, -900, 1800, 1140, '#4a2c3c'); box(196, 238, 1800, 900, '#5a3a42'); for (let x = 300; x < 1500; x += 150) { box(x + 60, -400, 22, 638, '#5f3843'); box(x + 54, 40, 34, 10, '#a8743f'); }
      poly([[262, 238], [140, 238], [262, 250], [560, 300], [900, 300], [420, 238]], 'rgba(255,206,140,.2)'); glow(250, 170, 190, 0.35, '255,196,130');
      H.ark(372, 236, 0.8, { shine: 0.35 }); if (p.rub > 0.5) { oval(434, 279, 70, 6, 'rgba(20,8,20,.3)'); dagon(490, 256, 1, -Math.PI / 2, 1); }
      // 墙的断面、门楣、门槛
      box(150, -900, 112, 950, '#b58a62'); for (let r = 0; r < 8; r++) for (let n = 0; n < 3; n++) box(154 + n * 37 + (r % 2) * 4, 34 - r * 16, 30, 12, 'rgba(90,56,40,.16)', 2); box(140, 44, 132, 13, '#c98a4a', 2); box(140, 57, 132, 5, '#2f7f7a'); box(252, 62, 12, 164, '#6e4240', 1); if (!thin) { box(136, 225, 132, 14, '#d0b898', 2); box(136, 225, 132, 4, '#e6d4b6', 2); } else { poly([[176, 230], [196, 206], [240, 206], [224, 230]], '#e6d4b6'); box(176, 229, 48, 11, '#c9ae8a', 1); poly([[224, 230], [240, 206], [240, 216], [224, 240]], '#a88c6c'); if (p.rub > 0.5) { head(206, 206, 0.62, Math.PI / 2 - 0.06); hand(199, 215, 0.72); hand(206, 223, 0.76, 0.2); } }
    });
    lens(v, 1, () => {
      if (p.rub > 0.5 && !thin) { hand(158, 220, 1.25); hand(184, 219, 1.2, 0.35); oval(222, 226, 34, 3, 'rgba(60,40,30,.25)'); head(202, 210, 1.05, Math.PI / 2 - 0.06); }
      const c = PHIL.keeper;
      if (B.set === 'sill') lift('keeper', p.px, 240, 1, 17 * ramp(s, 1.2, 1.9) * (B.at.startsWith('他的脚') ? 1 : 0) + (B.at.startsWith('他的脚') ? 0 : 17), c.cloth, c.skin, { lean: -0.05, h1: [-6, -66], h2: [14, -72], nod: 0.22, breath: br(now), step: s < 1.2 && B.at.startsWith('他的脚') ? now * 5 : null });
      if (B.set === 'sillB') { const x = lerp(84, 306, ramp(s, 0.4, 6)), u = cl((x - 142) / 116), a = Math.sin(Math.PI * u); lift('keeper', x, 240 - 26 * a, 1, 15 * Math.min(1, a * 1.5), c.cloth, c.skin, { nod: 0.2 - 0.1 * u, h1: [22, -66], h2: [-10, -58], step: a < 0.02 && s < 6 ? now * 5 : null, breath: br(now) }); }
      if (p.file > 0.5) ['pw1', 'ph3', 'ph4', 'pw2', 'keeper'].forEach((w, n) => { const x = -160 + ov(now * 0.045 + n / 5) * 820, u = cl((x - 142) / 116), a = Math.sin(Math.PI * u); lift(w, x, 240 - 26 * a, 0.96, 15 * Math.min(1, a * 1.5), PHIL[w].cloth, PHIL[w].skin, { step: a < 0.02 ? now * 5 + n : null, h1: a > 0.02 ? [18, -58] : null }); });
    });
  };
  /** 一条街：屋子、关着或开着的门。c 0 亚实突、1 迦特 */
  const lane = (v, kind, c, { lit = 0, shut = 1 } = {}) => {
    const W = c ? ['#b98a78', '#a87a6a', '#c49a80'] : ['#e0c596', '#d3b27e', '#e8d2a8'], D = c ? '#6a3f58' : '#2f7f7a', dk = kind === 'night';
    lens(v, 0.9, () => { for (let n = -8; n < 13; n++) { const m = (n + 30) % 3, x = n * 128 - 30, h = 122 + ((n * 7 + 70) % 4) * 13; box(x, 226 - h, 124, h + 10, W[m]); box(x + 98, 226 - h, 26, h + 10, 'rgba(90,50,40,.12)'); box(x - 3, 218 - h, 130, 10, c ? '#8a5a58' : '#b8895a', 1); const L = lit && (n * 5 + 40) % 3 ? 1 : 0; box(x + 18, 158, 36, 70, D, 2); box(x + 22, 163, 28, 62, shut ? (c ? '#7d4c66' : '#3a918b') : '#2a1a22', 1); if (shut) { limb([[x + 36, 164], [x + 36, 224]], D, 2); oval(x + 42, 196, 2, 2, '#f0c46a'); } box(x + 72, 140, 20, 22, L ? '#ffcf82' : '#5a3a38', 1); if (L) glow(x + 82, 151, 40, 0.4); for (let q = 0; q < 4; q++) box(x + 8 + RN[q + (n + 8) * 4] * 94, 226 - h + 14 + RN[q + 40] * 40, 14, 3, 'rgba(90,50,40,.14)', 1); } });
    lens(v, 1, () => { flat(226, dk ? '#5a4658' : c ? '#b08a70' : '#d6b88a'); for (let n = 0; n < 26; n++) oval(-420 + RN[n + 9] * 1300, 240 + RN[n + 60] * 80, 9, 2, 'rgba(100,60,40,.16)'); });
  };
  const street = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 20, 14], hills: null }); lane(v, 'day', 0);
    lens(v, 1, () => {
      if (p.sick > 0.02 && p.crowd < 0.5) { const w = ramp(s, 0.6, 2.4), first = B.at.startsWith('城里'); box(268, 226, 80, 9, '#b8895a', 2); person('ph3', 296, 240, { sit: 1, seat: 13, lean: 0.62, nod: 0.5, h1: [12, -34], h2: [8, -30], breath: br(now) * 2 }); person('pw1', first ? lerp(150, 262, w) : 244, 246, { face: 1, lean: 0.3 * (first ? w : 1), step: first && w < 1 ? now * 5 : null, h1: [30, -52], h2: [24, -48], breath: br(now, 2) }); person('ph4', 14, 240, { sit: 1, seat: 10, lean: 0.5, nod: 0.5, h1: [18, -20], breath: br(now, 3) * 2 }); }
      if (p.px > -110) { const walk = Math.abs(p.px - B.p.px) > 3; person('keeper', p.px, 262, { face: 1, step: walk ? now * 4.6 : null, nod: 0.18, h1: walk ? null : [14, -64], breath: br(now) }); }
      if (p.crowd > 0.5) { const t = Math.sin(now * 1.7) * 3; [['pw2', 70, 1], ['ph1', 24, 1], ['ph4', 318, -1], ['pw1', 356, -1]].forEach(([w, x, d], n) => person(w, x, 240, { face: d, h1: n % 2 ? [20, -58 + t] : null, breath: br(now, n) })); person('ph3', 176, 256, { face: 1, h1: [30, -84 + t], h2: [10, -62], breath: br(now) }); person('ph2', 236, 258, { face: -1, h1: [24, -50 - t], breath: br(now, 4) }); person('keeper', 116, 256, { face: 1, nod: 0.24, h1: [12, -62], h2: [10, -58], breath: br(now, 2) }); }
    });
  };
  const road = ({ now, p }) => {
    const v = cam(p, now), o = now * 26; sky('day', v, now, { sun: [80, 30, 15], hills: null, y: 190 });
    lens(v, 0.35, () => { box(-1600, 172, 3600, 60, '#4f9ab0'); for (let n = 0; n < 24; n++) limb([[-500 + n * 60, 180 + (n % 3) * 6], [-480 + n * 60 + Math.sin(now + n) * 4, 180 + (n % 3) * 6]], 'rgba(240,250,250,.5)', 1.6); box(-1600, 196, 3600, 200, '#c9b878'); const c = lerp(0.55, 1, p.near); put(300, 200, c, () => { box(-70, -34, 150, 34, '#dcc090'); for (let n = 0; n < 11; n++) box(-70 + n * 14, -40, 8, 8, '#dcc090'); for (const [x, w, h] of [[-54, 22, 56], [-22, 30, 66], [18, 40, 82], [62, 16, 52]]) { box(x, -h, w, h, '#cda872'); box(x - 2, -h - 4, w + 4, 5, '#b0463c'); } box(-6, -20, 16, 20, '#5a3a38'); }); });
    lens(v, 1, () => {
      flat(214, '#cfb27c'); flat(226, '#e0c89a'); for (let n = 0; n < 30; n++) { const x = -640 + ov((n * 57 - o) / 1700) * 1700; oval(x, 262 + (n % 4) * 12, 12, 2.4, 'rgba(120,80,40,.2)'); }
      if (p.near > 0.3) for (let n = 0; n < 34; n++) { const x = -640 + ov((n * 50 - o) / 1700) * 1700; mini(x, 226 + (n % 3) * 2, 0.86 * cl((p.near - 0.3) * 4), n, { up: cl(0.5 + Math.sin(now * 4 + n * 2)) }); } else for (let n = 0; n < 9; n++) { const x = -640 + ov((n * 190 - o) / 1700) * 1700; S.bush(x, 226, 0.9 + (n % 3) * 0.2); }
      H.carried(200, 254, now, { shine: 0.35, who: BEAR }); person('ashdod', 382, 256, { step: now * 5.2, h1: [22, -84 + Math.sin(now * 2) * 2] }); for (const [x, n] of [[24, 0], [-18, 1]]) { person(n ? 'ph1' : 'ph2', x, 256, { step: now * 5.2 + n * 2, h1: [16, -58] }); limb([[x + 16, 256], [x + 16, 126]], '#7a5230', 3); poly([[x + 11, 128], [x + 16, 110], [x + 21, 128]], '#c9ccd2'); }
    });
    S.dust(268, now, 0.1);
  };
  /** 首领们开会的厅 */
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#28454f', '#3f6d70', '#5f8a80']);
    lens(v, 0.8, () => { for (const x of [-330, -90, 150, 390, 630]) { box(x, 46, 100, 120, '#a8dbe0'); box(x, 116, 100, 50, '#4f9ab0'); box(x - 6, 38, 112, 9, '#e0b878'); box(x - 6, 164, 112, 8, '#e0b878'); } for (let x = -1410; x < 1900; x += 240) { box(x, -500, 30, 740, '#c96a4c'); box(x - 7, 14, 44, 12, '#e8c98a'); } });
    lens(v, 1, () => {
      flat(226, '#a8795a'); box(-1500, 246, 3500, 40, '#8a3f3c'); for (let x = -600; x < 1000; x += 26) limb([[x, 250], [x + 13, 282]], '#d9a24a', 2);
      LORDS.forEach((w, n) => { const x = 62 + n * 69, d = p.turn > 0.5 ? (Math.floor(now * 0.7 + n * 1.7) % 2 ? 1 : -1) : x < 200 ? 1 : -1, tk = n === 4 ? p.talk : 0, sx = x + (p.stand > 0.5 ? (n % 2 ? 10 : -8) : 0); box(x - 17, 214, 34, 26, '#6d4530', 2); box(x - 20, 210, 40, 7, '#e0b060', 2); person(w, sx, p.stand > 0.5 ? 256 + (n % 2) * 4 : 242, { face: tk || p.plead > 0.3 ? -1 : d, sit: p.stand > 0.5 ? 0 : 1, seat: 29, h1: tk > 0.02 ? [lerp(17, 32, tk), lerp(-40, -66 + Math.sin(now * 2) * 3, tk)] : n === 1 ? [16, -58] : null, breath: br(now, n), nod: n === 2 ? 0.16 : 0.04 }); });
      if (p.plead > 0.02) { const u = 1 - ramp(s, 0, 1.6), t = Math.sin(now * 2) * 3; [['pw2', 40], ['ph3', 92], ['pw1', -14], ['ph4', -62]].forEach(([w, x], n) => person(w, x - u * 260, 288 + (n % 2) * 4, { face: 1, sit: ramp(s, 1.6, 2.6), seat: 12, step: u > 0.02 ? now * 6 + n : null, lean: 0.2 * (1 - u), h1: [30, -58 + (n % 2 ? t : -t)], h2: [24, -50], breath: br(now, n) })); }
    });
  };
  const wallTop = (x0, x1, y, h, c, d) => { box(x0, y, x1 - x0, h, c); for (let x = x0; x < Math.min(x1, x0 + 900); x += 30) box(x, y - 13, 18, 14, c); box(x0, y + 8, x1 - x0, 5, d); for (let r = 0; r < 5; r++) for (let x = x0 + 8 + (r % 2) * 14; x < Math.min(x1 - 24, x0 + 900); x += 44) box(x, y + 22 + r * 24, 24, 9, 'rgba(90,50,40,.13)', 2); };
  const ekron = ({ s, now, p, B }) => {
    const v = cam(p, now), dk = p.dusk > 0.5; sky(dk ? 'dusk' : 'day', v, now, { sun: dk ? [40, 150, 18] : [60, 26, 15], hills: dk ? ['#7f5a80', '#6b4a70'] : ['#b5ad84', '#a09a6c'] });
    lens(v, 1, () => {
      const c = dk ? '#a87468' : '#dba878', d = dk ? '#7d4f56' : '#b07a50'; flat(222, dk ? '#96685a' : '#d3b17e');
      // 城墙上的人站在墙后
      for (let n = 0; n < 15; n++) { const x = 214 + n * 34; if (dk || (x > 256 && x < 366)) continue; mini(x, 104, 0.62, n, { up: p.shout > 0.05 ? cl(p.shout * (0.6 + 0.5 * Math.sin(now * 5 + n * 2))) : 0 }); }
      if (!dk) for (let n = 0; n < 4; n++) mini(268 + n * 28, 54, 0.62, n + 3, { up: p.shout > 0.05 ? cl(p.shout * (0.6 + 0.5 * Math.sin(now * 5 + n))) : 0 });
      wallTop(200, 258, 76, 150, c, d); wallTop(364, 1900, 76, 150, c, d); box(250, 34, 122, 196, d); wallTop(250, 372, 30, 64, c, d); box(276, 112, 70, 118, dk ? '#3a2434' : '#5a3a3c', 2); box(270, 104, 82, 9, '#2f7f7a', 1); if (dk) glow(311, 170, 70, 0.4);
      poly([[276, 228], [346, 228], [300, 400], [-60, 400]], dk ? 'rgba(255,200,150,.12)' : 'rgba(255,240,206,.3)');
      if (!dk && p.ax < 40 && s < 6.5) { const x = lerp(20, 300, ramp(s, 0.2, 4.4)); if (s < 4.4) person('ph1', x, 240, { step: now * 9, lean: 0.24, h1: [22, -62], h2: [-14, -54] }); }
      const mv = Math.abs(p.ax - B.p.ax) > 2, X = p.ax;
      if (p.down < 0.02) H.carried(X, 262, now, { go: mv, who: BEAR, k: 0.95 }); else { const y = lerp(203, 262, ramp(p.down, 0, 0.6)); oval(X, 264, 50, 6, 'rgba(60,30,20,.22)'); H.ark(X, y, 0.95, { shine: 0.3 + 0.2 * p.dusk }); if (!dk) BEAR.forEach((w, n) => { const e = n % 2 ? -1 : 1, x = X + e * lerp(84, 116 + (n > 1 ? 26 : 0), p.back); person(w, x, 262 - (n > 1 ? 8 : 0), { face: -e, step: p.back > 0.02 && p.back < 0.97 ? -now * 5 : null, k: 0.95, lean: -0.1, h1: [18, -70], h2: [12, -64], breath: br(now, n) }); }); }
      if (p.lord > 0.5) { person('ekron', 226, 262, { face: -1, nod: 0.18, h1: [10, -72], h2: [8, -46], breath: br(now) }); }
    });
  };
  return {
    road, roadB: road, temple, morning: temple, lift: temple, eve: temple, second: temple, sill, sillB: sill, sillC: sill, street, square: street, hall, hallB: hall, ekron, ekronB: ekron,
    gate({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 146, 18], hills: ['#8a5f80', '#74506e'] });
      lens(v, 1, () => {
        flat(196, '#b08460'); poly([[96, 196], [106, 196], [170, 226], [400, 420], [60, 420], [110, 226]], '#d9b07e'); for (const [x, y, k] of [[20, 214, 0.7], [190, 206, 0.5], [40, 262, 1]]) S.bush(x, y, k, '#7a7a4e');
        const u = ramp(s, 0, 8), X = lerp(150, 116, u), Y = lerp(232, 206, u), k = lerp(0.42, 0.17, u); H.carried(X, Y, now, { k, face: -1, who: BEAR, shine: 0.6 });
        wallTop(330, 1900, 40, 200, '#c99a74', '#a3754f'); wallTop(300, 362, 6, 238, '#b8875f', '#8f6344'); box(292, -6, 78, 13, '#8f3f3a'); wallTop(-1500, -120, 40, 200, '#c99a74', '#a3754f');
        person('keeper', 262, 264, { face: -1, h1: [18, -104], nod: -0.04, breath: br(now) });
      });
    },
    gath({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 20, 14], hills: null }); lane(v, 'day', 1);
      lens(v, 1, () => { const X = lerp(-40, 150, ramp(s, 0, 5)), dn = ramp(s, 2.4, 3.6); for (const [x, n, d] of [[352, 1, 0.5], [388, 4, 1.2], [420, 2, 1.8]]) { const q = ramp(s, 2.8 + d, 4 + d); mini(x, 238, 0.95, n, { bend: 0 }); if (q > 0.5) oval(x, 240, 14, 3, 'rgba(60,30,30,.2)'); } person('ph4', 306, 250, { face: -1, sit: dn, seat: 10, lean: 0.55 * dn, nod: 0.4 * dn, h1: [lerp(8, 18, dn), lerp(-42, -24, dn)], breath: br(now) }); if (dn > 0.4) person('pw2', lerp(420, 344, ramp(s, 3, 4.6)), 254, { face: -1, step: s < 4.6 ? now * 6 : null, lean: 0.3 * ramp(s, 4.2, 5), h1: [28, -48], h2: [22, -44] }); H.carried(X, 268, now, { go: s < 5, who: BEAR }); });
    },
    gathN({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null }); lane(v, 'night', 1, { lit: 1 }); night(0.42);
      lens(v, 1, () => { for (let n = 0; n < 12; n++) { const d = n % 2 ? 1 : -1, u = ov(now * 0.1 * d + n / 12), x = -320 + u * 1040, y = 236 + (n % 4) * 9; if (n % 3 === 0) glow(x, y - 60, 90, 0.4, '255,170,90'); mini(x, y, 0.92, n, { step: now * 9 + n, up: n % 3 === 0 ? 0 : 0.8 }); if (n % 3 === 0) { limb([[x + 12 * d, y - 44], [x + 16 * d, y - 92]], '#7a5230', 3.4); blaze(x + 16 * d, y - 90, 12, 22, now + n); } } });
    },
    gathD({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 60, 14], hills: null }); lane(v, 'day', 1); night(0.16, '60,20,60');
      lens(v, 1, () => { const u = ramp(s, 0.4, 2.2); if (u < 1) { H.ark(200, lerp(262, 200, u), 1, { shine: 0.35, pole: 96 }); BEAR.forEach((w, n) => person(w, 200 + [88, -92, 66, -76][n], 262 - (n > 1 ? 5 : 0), { lean: 0.55 * (1 - u), h1: [lerp(12, 4, u), lerp(-20, -76, u)], h2: [lerp(8, -4, u), lerp(-20, -60, u)] })); } else H.carried(200, 262, now, { go: 0, who: BEAR }); });
    },
    /** 夜里的以革伦：窗里的灯一盏一盏灭掉，哭声往上升 */
    roofs({ s, now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => {
        const c0 = p.cry; if (c0 > 0.02) for (let n = 0; n < 90; n++) { const u = ov(now * 0.07 + RN[n + 200]), x = lerp(-60 + RN[n] * 520, 200, u * 0.86) + Math.sin(now * 0.8 + n) * 4, y = 214 - u * 300; oval(x, y, 1.6 + RN[n + 90] * 1.6, 1.6 + RN[n + 90] * 1.6, `rgba(255,226,186,${0.75 * c0 * Math.sin(Math.PI * u)})`); } if (c0 > 0.02) glow(200, -30, 200, 0.35 * c0, '190,190,240');
        const first = B.at.startsWith('一盏'); for (let r = 0; r < 3; r++) for (let n = -9; n < 17; n++) { const i = (n + 9) * 3 + r, w = 50 + RN[i] * 22, h = 40 + RN[i + 80] * 44, x = n * 58 + r * 21 - 40, y = 214 + r * 26; box(x, y - h, w, h + 40, ['#3b3a63', '#33315a', '#29274d'][r]); box(x - 2, y - h - 5, w + 4, 6, ['#4a4874', '#413e69', '#35325c'][r]); const t0 = 0.6 + ((i * 7) % 26) * 0.21, on = i % 11 === 4 ? 1 : first ? 1 - ramp(s, t0, t0 + 0.4) : 0; if (i % 5) { box(x + 14, y - h + 14, 10, 13, on > 0.05 ? `rgba(255,207,130,${on})` : '#1a1838', 1); if (on > 0.3 && x > -120 && x < 520 && r < 2) glow(x + 19, y - h + 20, 26, 0.4 * on); } }
        flat(282, '#1f1d40');
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
