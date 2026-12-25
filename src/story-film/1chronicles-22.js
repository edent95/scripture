// 《历代志上》第 22 章，「讲成故事」的写法：老大卫站在阿珥楠那块禾场上说，殿就在这里。他想盖却不能盖，就替儿子备料：铁、铜、香柏木、石头，越堆越高；他把上帝不许他盖的原因原原本本告诉所罗门，最后一个人坐在一块凿好的石头上。
// 主要布景是山顶的工地（和 1chronicles-21 的禾场同一块地方），这一章自己画；帐幕用 kings-stage，演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = { ...DAVID_FOLK, ...KINGS_FOLK, solboy: C(FOLK.child, '#7a4fa0', '#5d3a7d', { hair: '#3a241c', sash: '#f0b451' }), mason1: C(FOLK.servant, '#b9784a', '#935a34', { sash: '#5a3a2a', wrap: '#e6d8b4', band: '#935a34', beard: '#2a1c1a' }), mason2: C(FOLK.servant, '#6f8f8a', '#55706c', { skin: '#a56b45', sash: '#c98a4a' }), mason3: C(FOLK.servant, '#a89a5a', '#837743', { sash: '#7a3f3a', turban: '#d8c79a' }) };
const BASE = { yard: { t: 1, pile: 0, ash: 0, ghost: 0, wind: 0 }, quarry: {}, metal: {}, sea: {}, log: {}, tent: {}, field: { late: 0 }, feast: {}, light: { a: 0 }, wares: {} };
const OLD = { w: 'davidold', x: 216, y: 252, f: 1, hold: 'staff', h1: [22, -48] };
const { BEATS, START, paint } = storyboard(BASE, [
  ['山顶上剩下一圈黑石头', 'yard', 7, { cx: 196, cy: 150, z: 1.15, t: 0, ash: 1, cast: {} }],
  ['不久以前，这里还是', 'yard', 6, { cx: 158, cy: 208, z: 2.4, t: 0 }],
  ['老王在石头中间走来走去', 'yard', 7, { cx: 206, cy: 160, z: 1.35, t: 0, cast: { dav: { ...OLD, x: 226, from: 330, t: 6, pace: 4, f: -1, carry: 1 }, hu: { w: 'hushai', x: 346, y: 246, f: -1 }, gd: { w: 'guard', x: 382, y: 248, f: -1 } } }],
  ['用手杖点了点地面', 'yard', 8, { cx: 200, cy: 128, z: 0.95, t: 0, ghost: 1, cast: { dav: { h1: [30, -44], nod: 0.1, tap: 1 } } }],
  ['跟着他的人往四面看', 'yard', 6, { cx: 322, cy: 158, z: 1.8, t: 0, ghost: 0, wind: 1, cast: { gd: { f: 1 } } }],
  ['响起了凿石头的声音', 'quarry', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['外族来的，没有自己的田地', 'quarry', 7, { cx: 142, cy: 172, z: 2.1 }],
  ['铁运来了', 'metal', 7, { cx: 200, cy: 160, z: 1.2, cast: { a: { w: 'mason1', x: 92, from: -20, y: 250, t: 4, pace: 4, carry: 1, lean: 0.34, h1: [28, -40], h2: [24, -34], hold: 'ingot' }, b: { w: 'mason2', x: 316, y: 248, f: -1, lean: 0.2, h1: [26, -40] }, sc: { w: 'hushai', x: 362, y: 246, f: -1, h1: [22, -48] } } }],
  ['推罗人和西顿人把香柏树放倒', 'sea', 8, { cx: 200, cy: 146, z: 1 }],
  ['大卫把手放在一根新木头上', 'log', 7, { cx: 214, cy: 168, z: 1.9, cast: { dav: { ...OLD, x: 186, y: 250, hold: undefined, h1: [34, -52], lean: 0.24, nod: 0.22 } } }],
  ['约柜却在帐篷里', 'tent', 7, { cx: 276, cy: 142, z: 1.1 }],
  ['不是给他盖的', 'log', 6, { cx: 200, cy: 150, z: 1.1, cast: { dav: { ...OLD, x: 170, y: 250, f: 1, nod: 0.16 } } }],
  ['我儿子所罗门还年轻', 'yard', 7, { cx: 196, cy: 152, z: 1.3, pile: 0.3, cast: { dav: { ...OLD, x: 228, f: -1 }, sol: { w: 'solomonprince', x: 128, from: 30, y: 252, f: 1, t: 4 }, m1: { w: 'mason1', x: 318, y: 250, f: 1, h1: [28, -44], h2: [22, -36] } } }],
  ['石头堆比人还高了', 'yard', 8, { cx: 210, cy: 140, z: 0.9, pile: 1, t: 2, cast: { dav: { ...OLD, x: 128, from: 20, y: 256, t: 7, pace: 2.6, carry: 1, lean: 0.24, nod: 0.2 } } }, { pile: 0.25 }],
  ['两个人站在石头堆中间', 'yard', 7, { cx: 196, cy: 152, z: 1.25, pile: 1, cast: { dav: { ...OLD, x: 226, f: -1 }, sol: { w: 'solomonprince', x: 160, from: 40, y: 252, f: 1, t: 3.6 } } }, { pile: 1 }],
  ['我心里本来打算', 'yard', 7, { cx: 216, cy: 162, z: 2.1, pile: 1, cast: { dav: { h1: [22, -48], h2: [12, -62], nod: 0.14 } } }],
  ['年轻人看着那些木头', 'yard', 6, { cx: 122, cy: 164, z: 1.9, pile: 1, cast: { sol: { f: -1 } } }],
  ['你流了很多血，打了很多大仗', 'field', 8, { cx: 200, cy: 170, z: 1.2, late: 1 }],
  ['一个字也没有替自己辩', 'yard', 7, { cx: 224, cy: 164, z: 2.8, pile: 1, cast: { dav: { ...OLD, x: 230, f: -1, nod: 0.3 }, sol: { w: 'solomonprince', x: 164, y: 252, f: 1, nod: -0.06 } } }],
  ['歌里唱过，酒席上讲过', 'feast', 7, { cx: 190, cy: 164, z: 1.35, cast: { h: { w: 'courtier', x: 92, y: 244, sit: 1, seat: 24, f: 1, h1: [32, -56], h2: [18, -48], hold: 'harp' }, sol: { w: 'solboy', x: 142, y: 244, k: 0.66, f: 1, sit: 1, seat: 12, nod: -0.16, h1: [24, -34] }, a: { w: 'joabold', x: 222, y: 238, sit: 1, seat: 24, f: -1, h1: [24, -84] }, b: { w: 'abishai', x: 272, y: 238, sit: 1, seat: 24, f: -1, h1: [22, -58], hold: 'cup' }, c: { w: 'courtier2', x: 322, y: 238, sit: 1, seat: 24, f: -1, h1: [20, -54], hold: 'cup' } } }],
  ['有一个儿子要生给你', 'light', 8, { cx: 206, cy: 150, z: 1.25, a: 1 }],
  ['这个名字听起来就像', 'yard', 7, { cx: 166, cy: 162, z: 2.9, pile: 1, cast: { dav: { ...OLD, x: 226, f: -1, h2: [28, -56] }, sol: { w: 'solomonprince', x: 170, y: 252, f: 1 } } }],
  ['他要为我的名建造一座殿', 'yard', 8, { cx: 200, cy: 124, z: 0.92, pile: 1, ghost: 0.9, cast: { dav: { h2: undefined, nod: -0.16 }, sol: { nod: -0.16 } } }],
  ['所罗门低头看着脚下的石头', 'yard', 6, { cx: 172, cy: 186, z: 2.1, pile: 1, ghost: 0, cast: { sol: { nod: 0.42 } } }],
  ['要刚强，要壮胆', 'yard', 6, { cx: 200, cy: 168, z: 2.7, pile: 1, cast: { sol: { nod: 0 }, dav: { x: 210, h2: [36, -72], nod: 0 } } }],
  ['他领着儿子一堆一堆地看过去', 'wares', 9, { cx: 206, cy: 158, z: 1.1, cast: { dav: { ...OLD, x: 246, from: 96, y: 256, t: 8, pace: 3.4, carry: 1 }, sol: { w: 'solomonprince', x: 196, from: 40, y: 254, t: 8, pace: 3.4 } } }],
  ['你还可以再添', 'wares', 6, { cx: 244, cy: 164, z: 1.8, cast: { dav: { f: -1, h2: [34, -52] }, sol: { f: 1 } } }],
  ['走到最后一堆，大卫停住了', 'yard', 7, { cx: 228, cy: 150, z: 1.15, pile: 1, cast: { dav: { ...OLD, x: 246, from: 190, f: 1, t: 3, pace: 3, nod: 0.1 }, sol: { w: 'solomonprince', x: 186, from: 130, y: 252, f: 1, t: 3 } } }, { pile: 1 }],
  ['起来去做吧', 'yard', 7, { cx: 214, cy: 156, z: 1.7, pile: 1, cast: { dav: { f: -1, h2: [28, -82] }, sol: { x: 190 } } }],
  ['他把以色列的首领都叫了来', 'yard', 7, { cx: 186, cy: 150, z: 1.05, pile: 1, cast: { dav: { ...OLD, x: 262, f: -1 }, sol: { w: 'solomonprince', x: 222, y: 250, f: -1 }, a: { w: 'elder', x: 150, from: 70, y: 252, f: 1 }, b: { w: 'joabold', x: 112, from: 30, y: 250, f: 1 }, c: { w: 'courtier', x: 74, from: -10, y: 254, f: 1 }, d: { w: 'zadok', x: 36, from: -50, y: 250, f: 1 } } }],
  ['现在你们要把心和性命', 'yard', 7, { cx: 232, cy: 156, z: 1.9, pile: 1, cast: { dav: { h2: [32, -66] } } }],
  ['首领们下山去了', 'yard', 7, { cx: 164, cy: 148, z: 0.95, t: 2, pile: 1, cast: { dav: { ...OLD, x: 274, f: -1 }, sol: { w: 'solomonprince', x: 20, from: 222, y: 256, t: 7 }, a: { w: 'elder', x: 60, from: 196, y: 252, t: 7 }, b: { w: 'joabold', x: -16, from: 130, y: 254, t: 7 }, c: { w: 'courtier', x: -60, from: 90, y: 252, t: 7 }, d: { w: 'zadok', x: -100, from: 50, y: 254, t: 7 } } }, { pile: 1 }],
  ['大卫坐在一块凿好的石头上', 'yard', 7, { cx: 230, cy: 160, z: 1.6, t: 2, pile: 1, cast: { dav: { ...OLD, x: 252, y: 254, f: -1, sit: 1, seat: 27, h1: [26, -44] } } }, { pile: 1 }],
  ['会砌在墙的哪一处呢', 'yard', 7, { cx: 250, cy: 222, z: 3, t: 2, pile: 1, cast: { dav: { h2: [-13, -27], nod: 0.4 } } }],
  ['扶着手杖站了起来', 'yard', 9, { cx: 208, cy: 132, z: 0.85, t: 2, pile: 1, cast: { dav: { x: 244, sit: 0, h2: undefined, nod: 0.12, d: 1.4 } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, blaze } = S, md = (x) => ((x % 1) + 1) % 1, TIME = ['dawn', 'day', 'dusk', 'night'];
  const ST = ['#e4d2ac', '#d8c398', '#cdb78a'];
  /** 一块凿好的方石，底边中点 (x, y) */
  const block = (x, y, w, h, t, n = 0) => { box(x - w / 2, y - h, w, h, t(ST[n % 3]), 2); box(x + w / 2 - w * 0.2, y - h, w * 0.2, h, t('#b8a074'), 2); limb([[x - w / 2 + 2, y - h + 1.5], [x + w / 2 - 3, y - h + 1.5]], t('#f4e8cc'), 1.6); for (let q = 0; q < 3; q++) limb([[x - w * 0.34 + q * w * 0.2, y - h * 0.62], [x - w * 0.3 + q * w * 0.2, y - h * 0.4]], t('#b09a70'), 1.1); };
  /** 一根香柏木，从侧面看；一头看得见年轮 */
  const log = (x, y, w, r, t) => { box(x - w / 2, y - r * 2, w, r * 2, t('#a8623a'), r); limb([[x - w / 2 + 8, y - r * 1.5], [x + w / 2 - 14, y - r * 1.5]], t('#c98254'), 1.8); limb([[x - w / 2 + 14, y - r * 0.7], [x + w / 2 - 22, y - r * 0.7]], t('#84482a'), 1.4); oval(x + w / 2 - 3, y - r, r * 0.62, r, t('#e0b07c')); oval(x + w / 2 - 3, y - r, r * 0.3, r * 0.5, t('#c08a56')); };
  const ingots = (x, y, n, c, d, t, k = 1) => put(x, y, k, () => { let i = 0; for (let r = 0; r < n; r++) for (let q = 0; q < n - r; q++) { const px = (q - (n - r - 1) / 2) * 21, py = -r * 10; poly([[px - 10, py], [px - 7, py - 9], [px + 7, py - 9], [px + 10, py]], t(i++ % 2 ? c : d)); limb([[px - 6, py - 8], [px + 6, py - 8]], 'rgba(255,255,240,.55)', 1.4); } });
  /** 还没有盖的殿：只有几道光的线，从下往上画出来 */
  const ghost = (x, y, k, a, now) => { if (a <= 0.01) return; const L = [[[-62, 0], [-62, -92], [62, -92], [62, 0]], [[-70, -92], [70, -92]], [[-70, -100], [70, -100]], [[-24, 0], [-24, -66], [24, -66], [24, 0]], [[-40, 0], [-40, -78]], [[40, 0], [40, -78]], [[-62, -60], [-92, -60], [-92, 0]], [[62, -60], [92, -60], [92, 0]], [[-100, 0], [100, 0]], [[-92, -30], [-62, -30]], [[62, -30], [92, -30]], [[-62, -100], [-62, -108], [-46, -108], [-46, -100]], [[46, -100], [46, -108], [62, -108], [62, -100]]]; glow(x, y - 50 * k, 130 * k, 0.4 * a, '255,232,170'); put(x, y, k, () => { g.save(); g.beginPath(); g.rect(-120, -114 * a, 240, 124); g.clip(); fade(0.75 + 0.2 * Math.sin(now * 1.6), () => L.forEach((l) => { limb(l, 'rgba(255,240,190,.35)', 6); limb(l, '#fff3c4', 2); })); g.restore(); }); };
  const held = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (h === 'staff') { const d = c.tap ? Math.max(0, Math.sin(now * 2.2)) * 5 : 0; limb([[x + f, y - 26 - d], [x + f * 2, Y + 1 - d]], '#8a5a34', 3.4); if (c.tap && d < 1) glow(x + f * 2, Y, 20, 0.5); } if (h === 'cup') G.cup(x, y + 5, 1); if (h === 'harp') G.harp(X + f * 24, Y - 34, 0.95, f * 0.1); if (h === 'ingot') { poly([[x - 14, y + 5], [x - 10, y - 8], [x + 12, y - 8], [x + 16, y + 5]], '#6f7078'); limb([[x - 9, y - 7], [x + 11, y - 7]], '#a9adb8', 1.6); } };
  const all = (B, s, now, o = {}) => G.players(B.p, s, now, { after: held(now), ...o });
  const hill = (v, now, time) => { const n = time === 'dusk', t = G.tone(time === 'dusk' ? 'dawn' : time); S.sky(time, v, now, { sun: n ? [80, 124, 18] : time === 'dawn' ? [320, 116, 17] : [330, 44, 15], hills: n ? ['#8a5a74', '#6d4a66'] : time === 'dawn' ? ['#a8909a', '#8c7f7c'] : ['#a9b596', '#8c9f78'], y: 186 }); lens(v, 0.6, () => G.town(v, 214, { time })); lens(v, 1, () => { poly([[-1500, 262], [-60, 252], [30, 230], [1900, 224], [1900, 1100], [-1500, 1100]], t('#c4a474')); oval(250, 252, 250, 20, t('#dcc496')); for (let q = 0; q < 30; q++) { const x = 20 + RN[q] * 420, y = 240 + RN[q + 40] * 24; limb([[x, y], [x + 7, y - 1.6]], t('#ecce7c'), 1.5); } }); return t; };
  return paint({
    yard({ s, now, p, B }) {
      const v = cam(p, now), t = hill(v, now, TIME[B.p.t]), P = p.pile; lens(v, 1, () => {
        ghost(200, 232, 1.45, p.ghost, now);
        if (P > 0.02) { // 左边木头，右边石头，越堆越高
          let i = 0; for (let r = 0; r < 5; r++) for (let q = 0; q < 1; q++) { const f = cl(P * 5 - i++); if (f > 0.02) fade(f, () => log(66 + (r % 2) * 5, 238 - r * 15 - (1 - f) * 14, 122 - r * 6, 8, t)); }
          i = 0; for (let r = 0; r < 6; r++) for (let q = 0; q < 4 - Math.floor(r / 2); q++) { const f = cl(P * 19 - i++); if (f > 0.02) fade(f, () => block(320 + q * 35 + (r % 2) * 15, 240 - r * 19 - (1 - f) * 16, 33, 18, t, i)); }
          if (P > 0.6) { block(252, 254, 40, 27, t, 1); ingots(290, 250, 3, '#b8743a', '#a4642f', t, 0.6); }
        }
        if (p.ash > 0.02) { for (let q = 0; q < 13; q++) { const a = q * 0.485, x = 158 + Math.cos(a) * 34, y = 248 + Math.sin(a) * 9; S.rock(x, y, 0.42, t('#4a4048'), t('#352d36')); } oval(158, 248, 24, 5, t('#5a5058')); for (let n = 0; n < 6; n++) { const u = md(now * 0.08 + n / 6); oval(158 + Math.sin(u * 6 + n) * 6 + u * 14, 240 - u * 80, 3 + u * 8, 3 + u * 8, `rgba(226,220,220,${0.3 * (1 - u)})`); } }
        if (p.wind > 0.05) for (let n = 0; n < 16; n++) { const u = md(now * 0.16 + RN[n]); limb([[560 - u * 460, 150 + RN[n + 20] * 100 + Math.sin(u * 9 + n) * 8], [566 - u * 460, 148 + RN[n + 20] * 100 + Math.sin(u * 9 + n) * 8]], `rgba(255,240,190,${p.wind})`, 1.8); }
        all(B, s, now);
      });
    },
    quarry({ s, now, p }) { // 山脚下凿石头
      const v = cam(p, now), t = G.tone('day'); S.sky('day', v, now, { hills: ['#a9b596', '#8c9f78'], y: 170, sun: [330, 44, 15] }); lens(v, 1, () => { box(-1600, 206, 3600, 1100, '#cdb588'); poly([[-1500, 236], [-1500, 40], [-30, 60], [20, 84], [84, 86], [92, 120], [226, 122], [236, 160], [330, 164], [344, 200], [470, 208], [1900, 214], [1900, 240]], '#dcc8a0'); for (let r = 0; r < 5; r++) for (let q = 0; q < 9; q++) { const x = -60 + q * 46 + (r % 2) * 20, y = 104 + r * 28; if ((r === 0 && x > 60) || (r === 1 && x > 200) || (r === 2 && x > 300)) continue; limb([[x, y], [x + 42, y]], '#bfa877', 2.4); limb([[x + 42, y], [x + 42, y + 26]], '#bfa877', 2); }
        [['mason1', 104, 0], ['mason2', 210, 1.4], ['mason3', 316, 2.6]].forEach(([w, x, o]) => { const q = Math.max(0, Math.sin(now * 3.4 + o)); block(x + 46, 252, 46, 32, t, Math.round(o)); S.person(w, x, 250, { face: 1, lean: 0.22, nod: 0.24, h1: [lerp(14, 33, 1 - q), lerp(-84, -52, 1 - q)], h2: [36, -42] }); limb([[x + 38, 210], [x + 42, 220]], '#77808a', 3.4); const hx = x + lerp(14, 33, 1 - q), hy = 250 + lerp(-84, -52, 1 - q); limb([[hx - 2, hy + 4], [hx + 5, hy - 13]], '#6b4530', 3.4); box(hx - 3, hy - 20, 16, 9, '#5a626c', 2); if (q < 0.1) for (let n = 0; n < 4; n++) oval(x + 44 + RN[n] * 12, 212 - RN[n + 5] * 12, 1.6, 1.4, '#fff4d8'); }); S.dust(258, now, 0.2); });
    },
    metal({ s, now, p, B }) { const v = cam(p, now), t = hill(v, now, 'day'); lens(v, 1, () => { for (const [x, c] of [[158, 0], [178, 1], [198, 2], [168, 3], [188, 4]]) { const y = c > 2 ? 240 : 250; limb([[x, y], [x + 26, y - 10]], '#5a626c', 5); limb([[x + 24, y - 14], [x + 28, y - 6]], '#8a929e', 5); } ingots(258, 250, 5, '#c07a3e', '#a8652f', t, 1.1); for (let n = 0; n < 6; n++) { const x = 250 + RN[n] * 60; limb([[x, 252], [x + 16, 256]], '#8a929e', 3); } glow(258, 224, 60, 0.3, '255,190,120'); all(B, s, now); }); },
    sea({ s, now, p }) { // 香柏木扎成筏子，从海上送来
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [300, 118, 18], hills: ['#a8909a', '#8c7f8a'], y: 170 }); lens(v, 0.5, () => { S.sea(0, now, { base: 168, c: '#5f8fae' }); }); lens(v, 1, () => { S.sea(1, now, { base: 178 }); const x = lerp(236, 300, ramp(s, 0, 9)), y = S.seaY(x, 2, now, 0, 184); S.ship(x, y - 4, 0.74, { sail: 1, now, rot: Math.sin(now) * 0.02 }); limb([[x - 72, y - 24], [x - 120, y + 8]], '#e0cfa0', 1.8); for (const [d, q] of [[-176, 0], [-300, 1]]) { const Y = S.seaY(x + d, 3, now, 0, 184) + q * 4; put(x + d, Y, 1, () => { for (let r = 0; r < 3; r++) log(r * 5, 4 + r * 7, 104, 5, (c) => c); limb([[-30, -8], [-26, 16]], '#e0cfa0', 2.6); limb([[24, -8], [28, 16]], '#e0cfa0', 2.6); }, Math.sin(now * 0.9 + q) * 0.03); } S.sea(3, now, { base: 194 }); S.sea(4, now, { base: 206 }); });
    },
    log({ s, now, p, B }) { const v = cam(p, now), t = hill(v, now, 'day'); lens(v, 1, () => { for (let r = 0; r < 3; r++) log(300 - r * 4, 244 - r * 20, 190 - r * 12, 10.5, t); all(B, s, now); for (let n = 0; n < 6; n++) { const u = md(now * 0.13 + n / 6); limb([[232 + n * 8 + Math.sin(u * 6 + n) * 5, 190 - u * 50], [236 + n * 8 + Math.sin(u * 6 + n + 0.7) * 5, 180 - u * 50]], `rgba(255,232,180,${0.55 * Math.sin(Math.PI * u)})`, 2); } }); },
    tent({ now, p }) { G.tentyard(cam(p, now), now, { time: 'dusk', fire: 0.5 }); },
    field({ s, now, p }) { // 打过仗的田野：倒下的矛和盾
      const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { for (let i = 0; i < 26; i++) { const x = -120 + RN[i] * 640, y = 234 + RN[i + 30] * 40; put(x, y, 1, () => { limb([[-24, 0], [22, 0]], '#5a3626', 2.8); poly([[22, -3.4], [33, 0], [22, 3.4]], '#c8d0d6'); }, (RN[i + 60] - 0.5) * 1.3); } for (const [x, y, c] of [[92, 246, '#8c3a34'], [212, 254, '#4f6a86'], [286, 240, '#8a6a3a'], [350, 258, '#5a4a6a'], [20, 262, '#4f6a86']]) { oval(x, y, 20, 9, '#4a3024'); oval(x, y - 1.4, 16, 6.6, c); oval(x, y - 2, 4, 2, '#e0b060'); } for (const [x, h] of [[150, 58], [318, 46], [56, 50]]) limb([[x, 244], [x + 9, 244 - h]], '#5a3626', 3); S.banner(240, 250, 62, '#7a4a4a', now, 0.5); S.dust(252, now, 0.12); }); },
    feast({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'dusk', seat: 0 }); lens(v, 1, () => { const { h, sol, ...rest } = B.p.cast; G.players({ ...B.p, cast: rest }, s, now, { after: held(now) }); G.table(196, 250, 164); G.stool(92, 246); G.players({ ...B.p, cast: { h, sol } }, s, now, { after: held(now) }); }); },
    light({ s, now, p }) { // 平安的日子：城外的麦田、开着的门
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [300, lerp(140, 104, ramp(s, 0, 8)), 20], hills: ['#a8909a', '#8f9a78'], y: 196 }); lens(v, 0.8, () => { for (const [x, k] of [[60, 0.9], [120, 1.05], [338, 0.9]]) S.house(x, 218, k, 0.7); S.tree(190, 218, 0.7); }); lens(v, 1, () => { box(-1600, 218, 3600, 1100, '#a9ad64'); S.wheat(-200, 600, 250, 22, now); S.above(200, 226, 0.7 * p.a, now); for (const [x, f] of [[232, 1], [262, -1]]) S.sheep(x, 236, 0.9, now, '#f2ead9', f, 0.7); });
    },
    wares({ s, now, p, B }) { const v = cam(p, now), t = hill(v, now, 'day'); lens(v, 1, () => { [[62, '#f0b451', '#f8cf6a'], [152, '#dfe5ea', '#c4ccd4'], [240, '#c07a3e', '#a8652f'], [326, '#737a84', '#5a626c']].forEach(([x, c, d], n) => { ingots(x, 236, 4, c, d, t, 1.05); if (n < 2) glow(x, 216, 60, 0.4, n ? '235,242,255' : '255,214,120'); }); for (let r = 0; r < 4; r++) log(460, 240 - r * 18, 150, 9.5, t); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) block(-60 + q * 36 + (r % 2) * 14, 240 - r * 19, 34, 18, t, q + r); all(B, s, now); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
