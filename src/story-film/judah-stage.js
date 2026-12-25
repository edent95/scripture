// 《列王纪下》末几章共用的布景与零件：城外看耶路撒冷、城墙上往外看、巴比伦的营、殿里修墙的地方、山坡大路、远处的一队人、货车。
// 用法：import { judahStage } from './judah-stage.js'；const { S, G, city, rampart, act } = judahStage(K, { 自己的配角 })。S 是 bible-stage，G 是 kings-stage（court 已经垫好底色）。
//   city(v, now, { time, burn, fall, breach, ramp, lit, ruin })                        城外看耶路撒冷；前面 y ≥ 226 的地由每一刻自己画人
//   rampart(v, now, { time, tents, carts, dust, bands, column, runners, empty })       站在城墙上往外看，人站 y = 240
//   camp(now, y, { night, x0, x1, k, gap, skip })                                      一排营帐；babs 一排兵；mini / crowd / file 远处的一个人 / 一群人 / 走着的一队
//   inside(v, now, { saw, work })、road(v, now, { time, dry, village })、roof           殿里正在修、山坡大路、屋顶上看城
//   act(B, s, now, opts)                                                               画演员表，cast 里的 hold（roll open lap crown bread spear sword …）和 torn 会画出来
import { cl, lerp, ramp } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
/** 约西亚到末代几个王的长相。同一个人在每一章同一个样子；主角 josiah、hezekiah、isaiah 在 bible-stage 的 FOLK 里 */
export const JUDAH_FOLK = {
  ...KINGS_FOLK,
  hilkiah: Q('highpriest', { edge: '#e8cf9a', cloth: '#e9e2d0', top: '#e9e2d0', shade: '#c4bca6', sash: '#3f6f9f' }), // 大祭司希勒家
  shaphan: Q('elder', { skin: '#a26a44', hair: '#6f655c', beard: '#6f655c', cloth: '#7f6a9a', top: '#7f6a9a', shade: '#614f78', sash: '#e0c07a', wrap: '#e6dcc8', band: '#614f78' }), // 书记沙番
  ahikam: Q('man', { skin: '#a26a44', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a9799a', top: '#a9799a', shade: '#85597a', sash: '#e0c07a' }),
  achbor: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', sash: '#e0c07a', wrap: '#dfe3e0', band: '#486279' }),
  asaiah: Q('man', { skin: '#94603d', hair: '#1d1518', beard: '#1d1518', cloth: '#b98a4a', top: '#b98a4a', shade: '#936b34', sash: '#4f6f7f' }),
  huldah: Q('woman', { skin: '#a8714a', hair: '#cfc6ba', cloth: '#4f6f8a', top: '#4f6f8a', shade: '#3b556c', sash: '#e0b860', wrap: '#d6dde2', band: '#4f6f8a' }), // 女先知户勒大
  worker: Q('servant', { cloth: '#c9a46a', top: '#c9a46a', shade: '#a5834e', sash: '#7a4a2c' }),
  worker2: Q('servant', { skin: '#a26a44', cloth: '#9aa58a', top: '#9aa58a', shade: '#77836a', sash: '#c96a4c' }),
  jehoahaz: Q('josiah', { hair: '#2a1c1a', cloth: '#b8733a', top: '#b8733a', shade: '#93592a' }),
  jehoahazbare: Q('josiah', { crown: 0, hair: '#2a1c1a', cloth: '#b8733a', top: '#b8733a', shade: '#93592a' }),
  jehoiakim: Q('josiah', { hair: '#241a1a', beard: '#241a1a', cloth: '#8c3f4a', top: '#8c3f4a', shade: '#6b2f39' }),
  boyking: Q('josiah', { crown: 0, hair: '#3a2419', cloth: '#5a86b8', top: '#5a86b8', shade: '#436994', sash: '#f0d9a0', edge: '#e8cf9a' }), // 约雅斤（没戴冠）
  jehoiachin: Q('josiah', { hair: '#3a2419', cloth: '#5a86b8', top: '#5a86b8', shade: '#436994', sash: '#f0d9a0' }),
  prisoner: Q('josiah', { crown: 0, skin: '#a8714e', hair: '#a59a8e', beard: '#a59a8e', cloth: '#7d766c', top: '#7d766c', shade: '#5f5a53', sash: '#5a4a3e', edge: '#8a8276' }), // 五十多岁的约雅斤，囚服
  freed: Q('josiah', { crown: 0, skin: '#a8714e', hair: '#a59a8e', beard: '#a59a8e', cloth: '#5a86b8', top: '#5a86b8', shade: '#436994', sash: '#f0d9a0', edge: '#f4cf7d' }),
  nehushta: Q('woman', { hair: '#3a2a26', cloth: '#7a4f7f', top: '#7a4f7f', shade: '#5c3a60', sash: '#f0c46a', wrap: '#d3b9d6', band: '#f0c46a' }), // 约雅斤的母亲
  zedekiah: Q('josiah', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#9a7a3f', top: '#9a7a3f', shade: '#785d2d', sash: '#7a2f4a' }),
  neco: Q('pharaoh', { top: '#f7f2e4', crown: 1, sash: '#2f7fa0' }),
  egypt: Q('taskmaster', {}),
  babguard: Q('soldier', { skin: '#a0653f', cloth: '#d6c49a', top: '#d6c49a', shade: '#b09c70', sash: '#a8433f', beard: '#1d1518', turban: '#8c6a30' }),
  nebuzaradan: Q('soldier', { cloth: '#7a2f34', top: '#cf9a3c', shade: '#5c2228', sash: '#f0b451', edge: '#f4cf7d', beard: '#1d1518', armour: 1, turban: '#b8863c' }), // 护卫长
  evil: Q('belshazzar', { cloth: '#3f7f7a', top: '#3f7f7a', shade: '#2e605c' }), // 以未米罗达
  gedaliah: Q('man', { hair: '#4a3a30', beard: '#4a3a30', cloth: '#6f8a5a', top: '#6f8a5a', shade: '#546b43', sash: '#e0c07a', wrap: '#e6dec6', band: '#546b43' }),
  ishmael: Q('man', { skin: '#94603d', hair: '#17131a', beard: '#17131a', cloth: '#5a4a6a', top: '#5a4a6a', shade: '#443752', sash: '#b8433a', edge: '#f4cf7d', gown: 0 }),
  captain1: Q('joab', { cloth: '#7a6a4a', top: '#7a6a4a', shade: '#5d5037', sash: '#c9a26a' }),
  captain2: Q('abner', {}),
  smith: Q('servant', { skin: '#a56b45', hair: '#1d1518', beard: '#1d1518', cloth: '#7c6a5a', top: '#5d463c', shade: '#63533f', sash: '#c25b3a' }),
  king1: Q('ahab', { cloth: '#8f5a3a', top: '#8f5a3a', shade: '#6f432a' }), king2: Q('man2', { crown: 1, wrap: undefined, hair: '#cfc6b4', beard: '#cfc6b4', edge: '#d9dde2' }), king3: Q('nabal', { crown: 1, cloth: '#6a5f8f', top: '#6a5f8f', shade: '#50476e' }),
};
/** 取小数部分，负数也不出负值 */
export const m1 = (x) => ((x % 1) + 1) % 1;
const F0 = [['#c9b48a', '#a6916a'], ['#8a9a8f', '#6a7a70'], ['#a86a7a', '#86505f'], ['#5a8a94', '#437079'], ['#b98a5a', '#93693f'], ['#d8c9a8', '#b5a582'], ['#7f8f5a', '#626f44'], ['#8f7f9a', '#6e6079']];
export const judahStage = (K, MORE = {}) => {
  const { g } = K, S = bibleStage(K, { ...JUDAH_FOLK, ...MORE }), G0 = kingsStage(S), G = { ...G0, court: (v, now, o = {}) => { const c = G0.tone(o.time ?? 'day')('#7a4a30'); S.wash([c, c]); G0.court(v, now, o); } }, { poly, limb, box, oval, glow, fade, put, lens, person, cam, blaze, flat, sky, ridge, tent } = S;
  const br = (now, o = 0) => Math.sin(now * 1.25 + o) * 0.5;
  const veil = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  /** 远处的一个人：长袍、头、头发或头巾。i 换衣服；walk 走路的相位；t 上色 */
  const mini = (x, y, k, i = 0, { face = 1, walk = null, bow = 0, load = 0, t = (c) => c } = {}) => put(x, y, k, () => {
    const [c, d] = F0[((i % 8) + 8) % 8], w = walk === null ? 0 : Math.sin(walk + i) * 5, sk = i % 3 ? '#a26a44' : '#8a563a', hr = i % 5 === 2 ? '#d9d2c4' : '#2a1c1a';
    limb([[-3, -8], [-3 - w, -1]], t('#7a4f34'), 4); limb([[3, -8], [3 + w, -1]], t('#7a4f34'), 4);
    g.save(); if (bow) g.transform(1, 0, -0.5 * bow, 1, 0, 0);
    poly([[-8, -44], [7, -44], [10, -5], [-10, -5]], t(c)); poly([[-8, -44], [-3, -44], [-5, -5], [-10, -5]], t(d)); limb([[-8, -26], [8, -26]], t(d), 3); limb([[4, -40], [9, -30], [12, -25 + w * 0.4]], t(c), 5);
    oval(1, -52, 6.6, 7.6, t(sk)); if (i % 2) { oval(-1, -54, 7.4, 7, t(F0[(i * 3 + 1) % 8][0])); poly([[-8, -54], [-2, -50], [-4, -38], [-10, -40]], t(F0[(i * 3 + 1) % 8][0])); oval(3.4, -51, 4.6, 5.6, t(sk)); } else { oval(-1, -56, 7, 5, t(hr)); if (i % 4 === 0) oval(4, -46, 4.4, 4.6, t(hr)); }
    if (load) { oval(-10, -40, 9, 11, t('#8a6a44')); limb([[-14, -36], [4, -40]], t('#5d4030'), 1.6); }
    g.restore();
  }, 0, face);
  /** 一大群人，朝 face 站，从 x0 到 x1 排 rows 排 */
  const crowd = (x0, x1, y, k, now, { rows = 2, face = 1, bow = 0, t, step = 25 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) mini(x + RN[(n * 7 + r * 31) % 300] * 7, y + r * 9 + Math.sin(now * 1.3 + n) * 0.4, k * (0.9 + RN[(n + r * 17) % 300] * 0.16) * (1 + r * 0.05), n * 3 + r * 5, { face, bow, t }); };
  /** 走着的一队人：从 x0 起往 face 走，n 个 */
  const file = (x, y, k, now, n, { face = 1, gap = 24, load = 0.5, t, dy = 0 } = {}) => { for (let i = n - 1; i >= 0; i--) mini(x - face * i * gap, y + dy * i + (i % 3) * 3, k * (0.92 + RN[i + 40] * 0.14), i * 3 + 1, { face, walk: now * 4.6, load: RN[i + 70] < load ? 1 : 0, t }); };
  const babs = (x0, x1, y, k, step = 17, rows = 2, t = (c) => c) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 8; x < x1; x += step) S.soldier(x, y + r * 6, k, t('#c2a874'), t('#3a2a22')); };
  /** 一辆两轮的货车，驴拉；(x, y) 着地处；load silver / timber / stone / bronze / chest / robe / none */
  const cart = (x, y, k, now, { face = 1, go = 1, load = 'none' } = {}) => put(x, y, k, () => {
    S.donkey(66, 0, 1.06, now, { go }); limb([[8, -20], [60, -30]], '#6b4530', 3.4);
    if (load === 'timber') for (let n = 0; n < 5; n++) { limb([[-52 + n * 3, -30 - (n % 3) * 7], [38 + n * 4, -32 - (n % 3) * 7]], n % 2 ? '#a5683e' : '#8f5634', 6.4); oval(41 + n * 4, -32 - (n % 3) * 7, 2.6, 3.4, '#d9a878'); }
    if (load === 'stone') for (const [a, b, w] of [[-34, -42, 28], [-4, -42, 30], [-20, -57, 28]]) { box(a, b, w, 15, '#dcc7a0', 2); box(a + w - 8, b, 8, 15, '#bfa67c', 2); }
    if (load === 'silver' || load === 'chest') for (const a of [-32, -4]) { box(a, -48, 26, 20, '#7a4a2f', 2); box(a - 1, -52, 28, 7, '#8f5634', 2); box(a + 10, -46, 6, 7, '#d8dde2', 1); }
    if (load === 'bronze') { for (const [a, r] of [[-22, 0.1], [0, -0.12]]) put(a, -38, 1, () => { box(-22, -7, 40, 14, '#b8743a', 3); box(-22, 1, 40, 6, '#8a5228', 3); limb([[-10, -6], [-10, 6]], '#e0a860', 2.4); }, r); oval(8, -50, 9, 9, '#b8743a'); oval(-12, -50, 3.6, 3.6, '#e0a860'); oval(-4, -51, 3.6, 3.6, '#e0a860'); }
    box(-40, -31, 72, 8, '#8a5a38', 1); limb([[-40, -31], [32, -31]], '#b98a5a', 2.4); for (const a of [-39, 30]) limb([[a, -30], [a, -44]], '#6b4530', 3);
    if (load === 'robe') { poly([[-42, -33], [-30, -45], [16, -46], [34, -33], [38, -12], [22, -16], [4, -10], [-16, -16], [-34, -9], [-46, -14]], '#4f8f6f'); poly([[-42, -33], [34, -33], [38, -12], [22, -16], [4, -10], [-16, -16], [-34, -9], [-46, -14]], '#3a6f55'); limb([[-45, -14], [-34, -9], [-16, -16], [4, -10], [22, -16], [37, -12]], '#f4cf7d', 2.2); }
    oval(-6, -15, 15, 15, '#4a2f24'); oval(-6, -15, 11.4, 11.4, '#c9a878'); for (let n = 0; n < 6; n++) { const a = (go ? now * 3 : 0) + n * Math.PI / 3; limb([[-6, -15], [-6 + Math.cos(a) * 12, -15 + Math.sin(a) * 12]], '#4a2f24', 2.4); } oval(-6, -15, 3, 3, '#d9b888');
  }, 0, face);
  /** 卷好的书 */
  const roll = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-15, -5, 30, 10, '#e9d7ac', 4); box(-15, 1, 30, 4, '#cdb684', 3); for (const e of [-1, 1]) limb([[e * 15, 0], [e * 20, 0]], '#7a4a2c', 3.4); limb([[0, -5], [0, 5]], '#a8433f', 2.4); }, rot);
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 15, 5, '#b87a3e'); oval(-0.6, -1.8, 13, 3.8, '#e2b06a'); for (const u of [-6, 0, 6]) oval(u, -2.4, 1.8, 0.8, '#a8703c'); });
  const spear = (x, y, h = 116) => { limb([[x, y], [x, y - h]], '#7a5236', 2.8); poly([[x, y - h - 15], [x + 4.4, y - h], [x - 4.4, y - h]], '#e6dcc0'); };
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[0, 0], [30, 0]], '#cfd6da', 4); poly([[30, -2], [38, 0], [30, 2]], '#cfd6da'); limb([[0, -5], [0, 5]], '#a8843f', 3); limb([[-9, 0], [0, 0]], '#5d3d33', 4); }, rot);
  /** 撕开的衣襟：胸口一道口子，垂下一片布 */
  const torn = (c, X, Y, f, k) => put(X, Y, k, () => { const st = c.sit ? c.seat + 35 : 82, x = (c.lean ?? 0) * 30 - (c.sit ? 4 : 0); put(x, -st, 1, () => { poly([[-7, 1], [8, 1], [4, 14], [0, 30], [-3, 14]], '#e9dcc0'); poly([[8, 1], [12, 3], [11, 20], [5, 27], [1, 30], [4, 14]], '#3a6f55'); poly([[-7, 1], [-11, 4], [-9, 16], [-13, 28], [-6, 24], [-3, 14]], '#5fa482'); limb([[8, 1], [4, 14], [0, 30], [-3, 14], [-7, 1]], '#2f5a45', 1.4); }, (c.lean ?? 0) * 0.9); }, 0, f);
  /** 每个人画完以后画他拿着的东西：hold */
  const after = (id, x, y, f, k, c, X, Y) => {
    if (c.torn) torn(c, X, Y, f, k); const h = c.hold;
    if (h === 'roll') roll(x + f * 2, y - 1, 0.86 * k, f * -0.5); else if (h === 'open') G.scroll(x + f * 5, y - 7, 0.74 * k, 1, f * -0.1); else if (h === 'lap') G.scroll(x + f * 2, y - 6, 0.8 * k, 1);
    else if (h === 'crown') G.crown(x + f * 5, y - 1, 0.86 * k); else if (h === 'bread') bread(x + f * 5, y - 3, 0.7 * k); else if (h === 'spear') spear(x, Y, 118 * k); else if (h === 'sword') sword(x, y, 0.9 * k, f > 0 ? -0.9 : Math.PI + 0.9);
    else if (h === 'staff') S.staff(x, y + 34, 74 * k); else if (h === 'box') { box(x - 16, y - 12, 34, 20, '#7a4a2f', 2); box(x - 17, y - 16, 36, 7, '#8f5634', 2); box(x - 2, y - 10, 6, 7, '#e0a840', 1); } else if (h === 'bowl') { poly([[x - 11, y - 9], [x + 11, y - 9], [x + 6, y], [x - 6, y]], '#c07a45'); oval(x, y - 9, 11, 3, '#dfe6ea'); }
    else if (h === 'gold') { glow(x + f * 6, y - 10, 34, 0.35); poly([[x - 9 + f * 6, y - 20], [x + 9 + f * 6, y - 20], [x + 4 + f * 6, y - 6], [x + 7 + f * 6, y], [x - 7 + f * 6, y], [x - 4 + f * 6, y - 6]], '#eebb4e'); limb([[x - 9 + f * 6, y - 20], [x + 9 + f * 6, y - 20]], '#ffe39a', 2.4); }
    else if (h === 'cloth') { poly([[x - 6, y - 4], [x + 14 * f, y - 6], [x + 16 * f, y + 30], [x + 8 * f, y + 26], [x - 4, y + 32]], '#5a86b8'); limb([[x - 4, y + 32], [x + 8 * f, y + 26], [x + 16 * f, y + 30]], '#f4cf7d', 2); } else if (h === 'bundle') { oval(x + f * 3, y - 4, 9, 8, '#c9a878'); limb([[x + f * 3 - 4, y - 11], [x + f * 3 + 4, y - 11]], '#8a6442', 3); } else if (h === 'lamp') S.oil(x + f * 3, y - 2, 0.8, 0, 1); else if (h === 'torch') { limb([[x, y + 8], [x + f * 7, y - 22]], '#6b4530', 4); blaze(x + f * 8, y - 22, 13, 24, 3 + X * 0.01, 1); }
    else if (h === 'horn') { limb([[x, y], [x + f * 10, y - 4], [x + f * 18, y - 14]], '#e6d3a4', 5); oval(x + f * 19, y - 16, 6, 5, '#caa86a'); } else if (h === 'key') { limb([[x, y - 2], [x + f * 17, y - 2]], '#8a6442', 4); for (const q of [9, 14]) limb([[x + f * q, y - 2], [x + f * q, y - 9]], '#d9c49a', 2.4); } else if (h === 'shovel') { limb([[x + f * 8, y - 34], [x - f * 4, y + 34]], '#8a5a34', 3.4); poly([[x - f * 4 - 7, y + 32], [x - f * 4 + 7, y + 32], [x - f * 4 + 5, y + 46], [x - f * 4 - 5, y + 46]], '#8f989c'); } else if (h === 'earth') { oval(x + f * 4, y - 4, 9, 5, '#8a5f3c'); }
  };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const TONES = { day: 0, dawn: 0.12, dusk: 0.4, night: 0.72 };

  /**
   * 从城外看耶路撒冷：山头上城墙、房子、圣殿、王宫。burn 着火 0–1；fall 城墙倒了多少；breach 一个口子；ramp 围城的土堆有多高；lit 灯
   * 前面那片地 y ≥ 226，由每一刻自己画人
   */
  const city = (v, now, { time = 'day', burn = 0, fall = 0, breach = 0, ramp = 0, lit = time === 'night' ? 0.5 : time === 'dusk' ? 0.25 : 0, ruin = 0 } = {}) => {
    const t0 = G.tone(time), t = (c) => t0(ruin || burn ? G.blend(c, '#4a3634', Math.max(burn * 0.35, ruin * 0.5)) : c); sky(burn > 0.3 ? 'fire' : time, v, now, { sun: burn > 0.3 ? null : { day: [330, 30, 14], dawn: [60, 120, 16], dusk: [70, 120, 18], night: [330, 20, 10] }[time], hills: time === 'day' ? ['#a9b596', '#8c9f78'] : undefined, y: 190 });
    lens(v, 0.62, () => {
      poly([[-1500, 1000], [-1500, 214], [-160, 206], [-60, 176], [40, 160], [360, 156], [470, 180], [580, 206], [1900, 214], [1900, 1000]], t('#b59d6c')); poly([[-60, 176], [40, 160], [360, 156], [470, 180], [580, 206], [420, 200], [60, 196], [-120, 206]], t('#a08a5c'));
      const h = (n) => 1 - cl(ruin) * (0.35 + RN[n + 11] * 0.5);
      // 殿、王宫
      const H = 1 - ruin * 0.72; box(214, 62 + 78 * (1 - H), 64, 78 * H, t('#eadcba')); box(258, 62 + 78 * (1 - H), 20, 78 * H, t('#c9b48c')); if (H > 0.7) { box(208, 57, 76, 7, t('#f0b451'), 1); box(226, 84, 20, 56, t('#6d3f27')); for (const x of [219, 252]) { box(x - 2, 88, 5, 52, t('#b8743a')); oval(x, 86, 5, 5, t('#e0a860')); } } box(196, 118 + 22 * ruin, 100, 24 - 22 * ruin * 0.6, t('#d8c59b'));
      box(96, 92 + 46 * ruin, 78, 50 - 40 * ruin, t('#dcc7a0')); if (!ruin) { box(92, 87, 86, 7, t('#8f5634'), 1); for (let n = 0; n < 5; n++) box(103 + n * 14, 106, 7, 11, lit > 0 && n % 2 ? '#ffcf82' : t('#6a4f3a'), 1); }
      for (let r = 0; r < 2; r++) for (let n = 0; n < 15; n++) { const x = -26 + n * 30 + r * 13, q = h(n + r * 20), H2 = (20 + RN[n + r * 9] * 14) * q; if (x > 200 && x < 290 && !r) continue; box(x, 158 - H2 + r * 6, 25, H2 + 8, t(['#d9c094', '#d0b487', '#e0caa0'][n % 3])); box(x + 18, 158 - H2 + r * 6, 7, H2 + 8, t('#b0946a')); box(x + 6, 164 - H2 + r * 6, 5, 7, lit > RN[n + r * 30 + 5] ? '#ffcf82' : t('#6a4f3a'), 1); }
      // 城墙
      const W = 170; for (let n = 0; n < 13; n++) { const x = -46 + n * 40, d = cl(fall * 13 - (12 - n) * 0.9) * 30 + (n === 9 ? breach * 34 : 0) + ruin * (10 + RN[n + 3] * 22), y = W - 14 + Math.min(34, d); box(x, y, 41, 214 - y, t('#cdb48a')); if (d < 6) G.merlons(x, x + 40, y + 1, 0.6, t('#cdb48a')); else for (let q = 0; q < 6; q++) box(x + q * 7 - 2, 190 + RN[n * 6 + q] * 12, 9, 7, t('#bfa67c'), 1); for (let q = 0; q < 3; q++) box(x + 4 + q * 12, y + 10 + (q % 2) * 9, 9, 4, t('#b89d72'), 1); }
      for (const [x, n] of [[-54, 0], [74, 1], [234, 2], [354, 3], [468, 4]]) { const d = Math.min(40, cl(fall * 5 - (4 - n)) * 40 + ruin * (18 + RN[n] * 18)); box(x, W - 32 + d, 26, 74 - d, t('#dcc7a0')); box(x + 18, W - 32 + d, 8, 74 - d, t('#b89d72')); if (d < 8) { G.merlons(x - 1, x + 27, W - 31, 0.6, t('#dcc7a0')); box(x + 9, W - 18, 4, 9, t('#5a4334')); } }
      if (breach > 0.05) { poly([[310, 214], [316, 178], [326, 188], [334, 172], [346, 184], [352, 174], [360, 214]], '#2f2430'); for (let n = 0; n < 9; n++) box(300 + n * 8, 206 + RN[n] * 10, 11, 8, t(n % 2 ? '#c7ae84' : '#a98f68'), 2); }
      if (ramp > 0.02) { poly([[-200, 218], [118, 218 - 40 * ramp], [156, 214], [156, 226], [-200, 226]], t('#8f6f4a')); for (let n = 0; n < 5; n++) { const x = -40 + n * 30, y = 216 - ramp * (12 + n * 5); limb([[x, y + 8], [x, y - 22 * ramp]], t('#6b4530'), 3); limb([[x, y - 20 * ramp], [x + 28, y - 24 * ramp]], t('#6b4530'), 3); } }
      if (burn > 0.02) { for (const [x, y, w, d] of [[246, 62, 54, 0], [228, 104, 30, 0.1], [134, 92, 56, 0.25], [20, 150, 34, 0.5], [330, 150, 34, 0.55], [410, 158, 30, 0.7], [72, 152, 26, 0.8]]) { const q = cl((burn - d) * 3); if (q > 0.02) blaze(x, y + 6, w * q, 58 * q, now + x, 1); } for (let n = 0; n < 11; n++) { const u = m1(n / 11 + now * 0.05); oval(170 + (n % 4) * 40 + u * 120, 60 - u * 210, 26 + u * 50, 18 + u * 34, `rgba(38,24,32,${0.5 * burn * (1 - u)})`); } }
    });
    lens(v, 1, () => { flat(222, t('#bfa470')); poly([[232, 222], [262, 222], [360, 420], [130, 420]], t('#d6bf8c')); for (let n = 0; n < 34; n++) box(-700 + RN[n] * 1800, 232 + RN[n + 50] * 70, 13, 2.2, t('#a58a5a'), 1); });
  };
  /** 巴比伦的营：帐篷一排、兵、营火。y 前缘 */
  const camp = (now, y, { night = 0, x0 = -700, x1 = 1100, k = 0.42, gap = 74, skip = [9999, 9999] } = {}) => { for (let x = x0, n = 0; x < x1; x += gap, n++) { if (x > skip[0] && x < skip[1]) continue; tent(x, y, k, 0, night ? '#4a3442' : '#a8804e', night ? '#372634' : '#86633a'); if (night) blaze(x + 40, y + 5, 8, 13, now + n, 1); else S.banner(x - 26, y, 34, '#a8433f', now + n); } };

  /**
   * 站在城墙上往外看：下面的山谷、大路。人站 y = 240，垛口在后面。tents 营帐 0–1（一圈），night 时看见营火；carts 走远的车 0–1；dust 远处的灰尘；bands 一队一队的人
   */
  const rampart = (v, now, { time = 'day', tents = 0, carts = -1, dust = 0, bands = 0, column = 0, runners = 0, empty = 0 } = {}) => {
    const t = G.tone(time), dark = time === 'night'; sky(time, v, now, { sun: { day: [330, 14, 14], dawn: [330, 66, 16], dusk: [70, 64, 18], night: [330, 6, 10] }[time], hills: null });
    lens(v, 0.3, () => { ridge(108, 22, t('#a8a88a'), 0.011, 1); ridge(118, 12, t('#93986f'), 0.018, 3); });
    lens(v, 0.55, () => {
      flat(116, t('#bfae78')); for (let n = 0; n < 9; n++) poly([[-500 + n * 160, 126 + (n % 3) * 14], [-380 + n * 160, 122 + (n % 3) * 14], [-350 + n * 160, 134 + (n % 3) * 14], [-490 + n * 160, 139 + (n % 3) * 14]], t(n % 2 ? '#a9a562' : '#cdb67e'));
      g.beginPath(); g.moveTo(292, 108); g.bezierCurveTo(300, 124, 220, 128, 232, 144); g.bezierCurveTo(246, 160, 150, 170, 120, 260); g.lineTo(190, 260); g.bezierCurveTo(210, 180, 276, 164, 262, 144); g.bezierCurveTo(248, 128, 308, 124, 298, 108); g.closePath(); g.fillStyle = t('#e2cf9e'); g.fill();
      if (dust > 0.02) for (let n = 0; n < 9; n++) oval(270 + (n % 5) * 14 - n * 3 + Math.sin(now * 0.7 + n) * 5, 106 - (n % 3) * 6, 22 + n * 2, 8 + (n % 3) * 3, t(`#e6d3a8`).replace('rgb(', 'rgba(').replace(')', `,${0.4 * dust})`).replace(/^#.*/, `rgba(230,211,168,${0.42 * dust})`));
      if (column > 0.02) for (let n = 0; n < 40 * column; n++) { const u = n / 40, x = lerp(296, 236, u) + (n % 2) * 5, y = 110 + u * 32; S.soldier(x, y, 0.42 + u * 0.3, t('#8c3a34'), t('#3a2a22')); }
      if (carts >= 0) for (let n = 0; n < 4; n++) { const u = cl(carts - n * 0.1), x = u < 0.5 ? lerp(170, 246, u * 2) : lerp(246, 290, u * 2 - 1), y = lerp(196, 112, u), k = lerp(0.5, 0.1, u); if (u < 0.99) cart(x, y, k, now, { load: 'silver' }); }
      if (bands) for (let b = 0; b < 5; b++) { const x = [30, 110, 214, 330, 420][b] + (1 - bands) * (b < 2 ? -90 : 90), y = [150, 132, 146, 134, 156][b]; for (let n = 0; n < 11; n++) S.soldier(x + (n % 6) * 7, y + Math.floor(n / 6) * 6, 0.62, t(['#c2a874', '#7a5a8a', '#8a4a34', '#5a7a6a', '#c98a4a'][b]), t('#3a2a22')); S.banner(x + 18, y, 26, t(['#a8433f', '#e0b060', '#3f6f9f', '#8f3f6f', '#f1ead8'][b]), now + b); }
      if (runners) for (let n = 0; n < 9; n++) mini(140 + n * 13 + Math.sin(n) * 6, 208 - n * 7, 0.42 - n * 0.022, n * 3, { face: -1, walk: now * 9, load: n % 2, t });
      if (tents > 0.02) for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) { const x = -380 + n * 56 + r * 24, y = 126 + r * 20; if (RN[n + r * 25] > tents) continue; tent(x, y, 0.13 + r * 0.05, 0, t('#a8804e'), t('#7d5c38')); if (dark) { oval(x + 14, y + 1, 1.7, 2.2, '#ffd890'); if (n % 3 === 0) glow(x + 14, y, 20, 0.55, '255,180,90'); } else if (n % 3 === 0) S.banner(x - 8, y, 13, '#a8433f', now + n); }
    });
    lens(v, 1, () => { box(-1600, 238, 3600, 1100, t('#cdb48a')); for (const q of [256, 286]) limb([[-1600, q], [2000, q]], t('#b89d72'), 1.4); box(-1600, 206, 3600, 34, t('#d9c197')); for (let n = -16; n < 24; n++) { box(n * 76, 184, 46, 24, t('#d9c197'), 1); box(n * 76, 181, 46, 5, t('#efddb6'), 1); box(n * 76 + 6 + (n & 1) * 30, 214, 24, 6, t('#c2a679'), 2); } limb([[-1600, 238], [2000, 238]], t('#a58a60'), 2); });
  };

  /** 殿里正在修的地方：香柏木板墙、木架、木料堆；左边一扇通暗屋子的门。dark 0–1 把门里照亮多少 */
  const inside = (v, now, { saw = 1, work = 1 } = {}) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, '#a8683f'); for (let n = -16; n < 26; n++) { box(n * 52, -60, 48, 300, n % 2 ? '#a0623a' : '#ad6e44'); limb([[n * 52 + 24, 196], [n * 52 + 24, 92]], '#d99a45', 2.6); for (const e of [-1, 1]) for (const q of [0, 14]) limb([[n * 52 + 24, 96 + q], [n * 52 + 24 + e * 12, 88 + q], [n * 52 + 24 + e * 15, 98 + q]], '#d99a45', 2.2); } box(-1600, 206, 3600, 32, '#7d4a2c'); box(-1600, 203, 3600, 4, '#d99a45'); box(-1600, -900, 3600, 912, '#4c2f26'); box(-1600, 12, 3600, 12, '#8f5634');
    poly([[262, 60], [294, 52], [330, 66], [336, 104], [306, 126], [270, 110]], '#c4ac84'); for (const [a, b] of [[270, 68], [296, 62], [284, 84], [308, 84], [280, 102], [306, 104]]) box(a, b, 20, 14, '#dcc7a0', 2); // 墙板脱落，露出石头
    box(-1600, 236, 3600, 1100, '#b59a78'); box(-1600, 236, 3600, 3, '#7d6248'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 246 + RN[n + 30] * 40, 9, 2, '#e0c08a');
    box(24, 92, 78, 148, '#6d3f27', 2); box(32, 100, 62, 138, '#1f1720'); limb([[24, 92], [102, 92]], '#d99a45', 3);
    if (work) { for (const x of [240, 356]) limb([[x, 240], [x, 40]], '#8a6442', 4); for (const y of [140, 78]) { box(230, y, 138, 5, '#a8794c', 1); } limb([[240, 238], [356, 142]], '#8a6442', 2.6); }
    for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r; n++) { box(404 + r * 8, 230 - r * 11 - n * 0, 120 - r * 16, 9, r % 2 ? '#a5683e' : '#8f5634', 3); }
    if (saw) { limb([[196, 214], [204, 240]], '#7a5236', 4); limb([[208, 214], [200, 240]], '#7a5236', 4); limb([[290, 214], [298, 240]], '#7a5236', 4); limb([[302, 214], [294, 240]], '#7a5236', 4); limb([[172, 208], [326, 208]], '#a5683e', 9); oval(328, 208, 3.4, 4.6, '#d9a878'); }
  });

  /** 屋顶上看城，借大卫的平顶 */
  const roof = (v, now, o) => G.roof(v, now, o);
  /** 山坡大路，走的人自己画 */
  const road = (v, now, { time = 'day', dry = 0.35, village = 0 } = {}) => { G.hills(v, now, { time, dry, village }); const t = G.tone(time); lens(v, 1, () => { box(-1600, 238, 3600, 26, t('#dcc594')); for (let n = 0; n < 40; n++) box(-640 + n * 42, 242 + RN[n] * 18, 14, 2, t('#c2a878'), 1); }); };
  /** 伸进画面的一只胳膊：从 a 到 b，袖子到 0.62 */
  const arm = (a, b, c, d, sk = '#b57c55', w = 26) => { const m = [lerp(a[0], b[0], 0.55), lerp(a[1], b[1], 0.55) + 8]; limb([a, m, b], sk, w * 0.62); limb([a, m, [lerp(m[0], b[0], 0.35), lerp(m[1], b[1], 0.35)]], c, w); limb([[lerp(m[0], b[0], 0.35) - 1, lerp(m[1], b[1], 0.35) - w * 0.4], [lerp(m[0], b[0], 0.35) + 1, lerp(m[1], b[1], 0.35) + w * 0.4]], d, 4); oval(b[0], b[1], w * 0.44, w * 0.36, sk); };
  const idol = (x, y, k, t = (c) => c) => put(x, y, k, () => { box(-9, -4, 18, 4, t('#6d3f27')); box(-5, -120, 10, 118, t('#8f5634'), 3); for (const q of [-30, -58, -86]) limb([[-6, q], [6, q]], t('#e0a840'), 3); poly([[-14, -118], [0, -146], [14, -118], [6, -108], [-6, -108]], t('#a8683a')); limb([[0, -140], [0, -112]], t('#e0a840'), 2.4); for (const e of [-1, 1]) limb([[0, -112], [e * 15, -124], [e * 20, -114]], t('#a8683a'), 4); });
  const incense = (x, y, k, now, t = (c) => c, a = 1) => { put(x, y, k, () => { box(-17, -30, 34, 30, t('#c4ac84'), 1); box(-20, -36, 40, 8, t('#dcc7a0'), 1); for (const e of [-1, 1]) poly([[e * 20, -35], [e * 20, -45], [e * 12, -35]], t('#dcc7a0')); }); if (a) { blaze(x, y - 35 * k, 14 * k, 13 * k, now + x, 1); for (let n = 0; n < 9; n++) { const u = m1(now * 0.07 + n / 9); oval(x + Math.sin(u * 4) * 7 * k + u * 18 * k, y - 46 * k - u * 84 * k, (4 + u * 11) * k, (6 + u * 9) * k, `rgba(226,214,214,${0.24 * Math.sin(Math.PI * u)})`); } } };
  return { S, G, g, br, veil, mini, crowd, file, babs, cart, roll, bread, spear, sword, after, act, TONES, city, camp, rampart, inside, roof, road, arm, idol, incense };
};

// —— 17–20 章：亚述 ——
/** 亚述人和这几章的配角。主角 hezekiah、isaiah 在 FOLK 里 */
export const ASSYRIANS = {
  shalmaneser: { ...FOLK.ninevehking, hair: '#2a1f22', beard: '#2a1f22', cloth: '#3f4f8f', top: '#3f4f8f', shade: '#2f3c70', sash: '#c2413c' },
  sennacherib: { ...FOLK.ninevehking, cloth: '#7a2438', top: '#7a2438', shade: '#5a1828', sash: '#f0b451' },
  rabshakeh: { ...FOLK.haman, hair: '#17131a', beard: '#17131a', cloth: '#5b3a72', top: '#5b3a72', shade: '#432a56', sash: '#e0b060', turban: '#b8433a' },
  assyrian: { ...FOLK.soldier, cloth: '#75634a', top: '#75634a', shade: '#594a38', sash: '#b8433a', turban: '#9a9aa4', beard: '#1d1518' },
  scribe: { ...FOLK.servant, cloth: '#b8a070', top: '#b8a070', shade: '#947f54', gown: 1, sash: '#46618a' },
};
/** 17–20 章共用的亚述零件和布景：const { guard, camp, hillcity, rampart, palace, cart, dot } = assyria(S, G) */
export function assyria(S, G) {
  const { poly, limb, box, oval, glow, put, lens, person, sky, ridge, blaze } = S, { tone, block, merlons } = G;
  const HL = { day: ['#a9b596', '#8c9f78'], dawn: ['#a8909a', '#8c7f7c'], dusk: ['#7f4d68', '#64405f'], night: ['#28305a', '#20274b'] }, SN = { day: [330, 40, 15], dawn: [330, 118, 17], dusk: [80, 122, 19], night: [320, 16, 10] };
  /** 亚述兵：尖头盔、圆盾、长矛 */
  const guard = (x, y, { k = 1, face = 1, step = null, shield = 1, spear = 1 } = {}) => { if (spear) { limb([[x + face * 15 * k, y], [x + face * 15 * k, y - 132 * k]], '#6b4a30', 2.6 * k); poly([[x + face * 15 * k, y - 150 * k], [x + face * 15 * k - 5 * k, y - 132 * k], [x + face * 15 * k + 5 * k, y - 132 * k]], '#d9dbe0'); } person('assyrian', x, y, { k, face, step, h1: spear ? [15, -58] : null }); poly([[x - 9 * k, y - 106 * k], [x, y - 125 * k], [x + 10 * k, y - 107 * k]], '#9a9aa4'); if (shield) { oval(x - face * 7 * k, y - 56 * k, 15 * k, 18 * k, '#8a5a34'); oval(x - face * 7 * k, y - 56 * k, 11 * k, 14 * k, '#b98a4a'); limb([[x - face * 7 * k, y - 69 * k], [x - face * 7 * k, y - 43 * k]], '#8a5a34', 2.4 * k); limb([[x - face * 7 * k - 10 * k, y - 56 * k], [x - face * 7 * k + 10 * k, y - 56 * k]], '#8a5a34', 2.4 * k); } };
  /** 亚述的行军帐篷：圆顶，中间一根杆 */
  const pavilion = (x, y, k, t = (c) => c, c = '#d9cba8', d = '#b5a47c') => put(x, y, k, () => { poly([[-26, 0], [-22, -20], [0, -36], [22, -20], [26, 0]], t(c)); poly([[6, 0], [4, -32], [22, -20], [26, 0]], t(d)); poly([[-7, 0], [0, -22], [7, 0]], t('#4a3a34')); limb([[0, -36], [0, -44]], t('#8a5a34'), 2); poly([[0, -44], [11, -41], [0, -38]], t('#b8433a')); });
  /** 营地：三排帐篷和营火，最近一排的脚在 y。fires 还亮着多少（1 → 0 一处接一处暗下去）；smoke 早上的炊烟；tents 0 = 拔营了 */
  const camp = (y, now, { time = 'night', fires = 1, smoke = 0, tents = 1, x0 = -420, x1 = 860 } = {}) => { const t = tone(time);
    for (const [r, dy, k, st] of [[0, -34, 0.34, 34], [1, -19, 0.52, 50], [2, 0, 0.78, 74]]) for (let x = x0, n = 0; x < x1; x += st, n++) {
      const q = (n * 7 + r * 53) % 400, px = x + RN[q] * 12; if (tents) pavilion(px, y + dy, k, t, n % 4 === 1 ? '#c9a878' : '#d9cba8'); else if (n % 3 === 0) oval(px, y + dy, 10 * k, 2.4 * k, t('#7d6a58'));
      const on = cl((fires * 1.25 - RN[q + 60]) * 5), fx = px + st * 0.46, fy = y + dy + 3 * k; if (fires < 1 || !tents) oval(fx, fy, 7 * k, 2 * k, t('#4a3f44'));
      if (on > 0.02) { if (r === 2 && n % 2 === 0) glow(fx, fy - 6, 34, 0.55 * on, '255,170,90'); else oval(fx, fy, 15 * k, 5 * k, `rgba(255,170,90,${0.28 * on})`); const h = (9 + Math.sin(now * 8 + n) * 1.6) * on; poly([[fx - 5 * k, fy], [fx + Math.sin(now * 6 + n) * 1.4, fy - h * 2 * k], [fx + 5 * k, fy]], '#ffc46a'); }
      else if (smoke && n % 2) for (let m = 0; m < 3; m++) { const u = (((now * 0.08 + m / 3 + RN[q]) % 1) + 1) % 1; oval(fx + u * 12, fy - u * 44, 3 + u * 6, 2.6 + u * 5, `rgba(240,234,224,${0.35 * smoke * (1 - u)})`); }
    } };
  /** 山顶上一座有城墙的城；(x, y) 山脚正中。temple 1 = 耶路撒冷（有圣殿）；lit 窗里的灯；ruin 城破了多少 */
  const hillcity = (x, y, k, now, { time = 'day', lit = 0, temple = 0, ruin = 0, hill = '#a99a68' } = {}) => put(x, y, k, () => { const t = tone(time), W = t('#d8c196'), D = t('#b39a6e');
    poly([[-250, 6], [-190, -14], [-128, -44], [128, -44], [196, -12], [260, 6]], t(hill)); poly([[40, 6], [90, -44], [128, -44], [196, -12], [260, 6]], t('#93865a')); for (let r = 0; r < 3; r++) limb([[-196 + r * 24, -10 - r * 11], [190 - r * 24, -10 - r * 11]], t('#8c7f56'), 1.6);
    for (let n = 0; n < 15; n++) block(-108 + n * 15 + RN[n] * 5, -58 - RN[n + 7] * 16 - (7 - Math.abs(n - 7)) * 2.4, 0.42 + RN[n + 20] * 0.12, { t, lit: RN[n + 33] < lit ? 1 : 0 });
    if (temple) { box(8, -128, 30, 62, t('#efe2c4')); box(4, -132, 38, 6, t('#f0b451')); box(16, -108, 14, 42, lit ? '#ffd890' : t('#8a5a34')); box(-2, -72, 50, 8, t('#d8c196')); }
    box(-128, -64, 256, 24, W); merlons(-128, 128, -63, 0.42, W); for (const u of [-128, -70, -24, 24, 70, 116]) { box(u - 6, -74, 15, 34, W); box(u + 4, -74, 5, 34, D); merlons(u - 6, u + 10, -73, 0.36, W); } box(-9, -56, 18, 16, ruin > 0.5 ? t('#3a2a26') : t('#6d3f27'), 1);
    if (ruin > 0.02) { poly([[44, -40], [50, -66], [60, -58], [70, -70], [82, -56], [92, -40]], t('#93865a')); for (let n = 0; n < 7; n++) box(46 + n * 8, -42 + (n % 3) * 4, 7, 5, W, 1); for (let n = 0; n < 10; n++) { const u = (((now * 0.06 + n / 10) % 1) + 1) % 1; oval(-30 + (n % 4) * 26 + u * 40, -80 - u * 92, 8 + u * 20, 7 + u * 13, `rgba(60,50,56,${0.5 * ruin * (1 - u)})`); } }
  });
  /** 城墙顶上往外看：人站 y = 240，矮墙上沿 y = 200，墙外是平地和营地 */
  const rampart = (v, now, { time = 'night', fires = 1, smoke = 0, tents = 1, far } = {}) => { const t = tone(time); sky(time, v, now, { sun: SN[time], hills: HL[time], y: 150 });
    lens(v, 0.55, () => { box(-1600, 152, 3600, 900, t('#a99a6c')); ridge(158, 8, t('#9a8c60'), 0.015, 2); if (far) far(t); camp(206, now, { time, fires, smoke, tents }); });
    lens(v, 1, () => { box(-1600, 236, 3600, 1100, t('#cdb48a')); limb([[-1600, 256], [2000, 256]], t('#b89d72'), 1.6); for (let x = -900; x < 1300; x += 92) limb([[x, 238], [x + (x - 200) * 0.5, 330]], t('#b89d72'), 1.4); box(-1600, 206, 3600, 34, t('#d9c197')); merlons(-1604, 1900, 208, 1.1, t('#d9c197')); for (let x = -890, n = 0; x < 1300; x += 40, n++) box(x + 4, 213 + (n % 2) * 11, 26, 6, t('#c2a679'), 2); limb([[-1600, 237], [2000, 237]], t('#a58a60'), 2); }); };
  /** 亚述王宫：石板浮雕、人头飞牛。王坐 x = 318、脚 y = 222，朝左（seat 30）；altar 1 = 换成神庙：没有宝座，右边一座神像的石座 */
  const palace = (v, now, { time = 'day', shrine = 0 } = {}) => { const t = tone(time);
    const bull = (x, f) => put(x, 238, 1, () => { box(-52, -8, 104, 8, t('#8f8474')); for (const [u, q] of [[-32, '#a89c88'], [-20, '#c9bda6'], [18, '#a89c88'], [32, '#c9bda6']]) limb([[u, -40], [u, -10]], t(q), 11); poly([[-42, -72], [28, -72], [40, -40], [-42, -38]], t('#c9bda6')); poly([[20, -70], [20, -108], [44, -108], [46, -50]], t('#c9bda6')); for (let n = 0; n < 5; n++) poly([[14 - n * 3, -62], [-6 - n * 15, -118 + n * 9], [-16 - n * 11, -108 + n * 10], [2 - n * 5, -54]], t(n % 2 ? '#b5a88f' : '#d8cdb6')); oval(33, -116, 13, 14, t('#c9bda6')); poly([[22, -112], [46, -112], [44, -86], [34, -80], [25, -88]], t('#8f8474')); box(20, -140, 26, 15, t('#d8cdb6'), 3); for (const e of [0, 1]) limb([[20, -126 + e * 5], [46, -126 + e * 5]], t('#b5a88f'), 2); }, 0, f);
    lens(v, 1, () => { box(-1600, -900, 3600, 1140, t('#7a4a42')); for (let x = -900; x < 1300; x += 74) { box(x, 96, 68, 128, t('#b5a88f'), 1); limb([[x + 14, 212], [x + 14, 150], [x + 26, 132], [x + 34, 112]], t('#998c74'), 4); limb([[x + 40, 212], [x + 40, 140]], t('#998c74'), 4); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) limb([[x + 40, 150 + r * 16], [x + 40 + e * 12, 142 + r * 16]], t('#998c74'), 2.6); } box(-1600, 88, 3600, 8, t('#2f4f86')); for (let x = -900; x < 1300; x += 26) for (let n = 0; n < 6; n++) { const a = n * Math.PI / 3; limb([[x, 78], [x + Math.cos(a) * 5, 78 + Math.sin(a) * 5]], t('#e9dcc0'), 2.6); } box(-1600, 60, 3600, 8, t('#2f4f86')); box(-1600, -900, 3600, 920, t('#3a2430')); for (let x = -900; x < 1300; x += 44) box(x, 14, 14, 10, t('#c98a3c'), 1);
      box(-1600, 236, 3600, 1100, t('#9c8872')); box(-1600, 236, 3600, 3, t('#5f4c40')); for (let x = -900; x < 1300; x += 88) limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], t('#84715d'), 1.4); limb([[-1600, 264], [2000, 264]], t('#84715d'), 1.4); poly([[-80, 245], [262, 245], [266, 257], [-96, 257]], t('#2f4f86')); for (const q of [246.6, 255.4]) limb([[-88, q], [264, q]], t('#e0b060'), 1.6);
      bull(24, 1); bull(446, -1);
      if (shrine) { box(262, 206, 110, 32, t('#8f8474'), 2); box(272, 196, 90, 12, t('#b5a88f'), 2); poly([[292, 196], [294, 120], [304, 104], [330, 104], [340, 120], [344, 196]], t('#c98a3c')); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) poly([[318 + e * 12, 128 + n * 8], [318 + e * 48, 112 + n * 16], [318 + e * 44, 122 + n * 16], [318 + e * 12, 140 + n * 8]], t(n % 2 ? '#a86c2a' : '#e0b060')); poly([[306, 104], [306, 82], [326, 78], [340, 90], [328, 104]], t('#e0b060')); }
      else { box(258, 230, 150, 9, t('#8f8474')); box(272, 222, 136, 9, t('#c9bda6')); box(330, 110, 12, 112, t('#8f5634'), 2); box(298, 192, 42, 30, t('#8f5634'), 2); for (const q of [302, 314, 326]) box(q, 198, 7, 18, t('#e0b060'), 1); box(296, 187, 46, 8, t('#b8433a'), 3); poly([[326, 112], [336, 96], [346, 112]], t('#e0b060')); }
      for (const x of [226, 392]) { if (shrine && x === 226) continue; limb([[x, 238], [x, 172]], t('#b8743a'), 4); poly([[x - 11, 168], [x + 11, 168], [x + 6, 178], [x - 6, 178]], t('#e0b060')); blaze(x, 168, 15, 20, now + x); }
    }); };
  /** 两轮车，(x, y) 轮子着地处；货堆满；驴在右边 */
  const cart = (x, y, k, now, { go = 0, face = 1, donkey = 1, gold = 1 } = {}) => put(x, y, k, () => { if (donkey) { S.donkey(74, 0, 1.15, now, { go }); limb([[20, -26], [66, -34]], '#6b4530', 3.4); } for (const [u, w, h, c] of [[-26, 22, 18, '#b98a5a'], [-4, 20, 22, '#8a5a34'], [16, 16, 16, '#c9a878']]) box(u - 4, -30 - h, w, h, c, 4); if (gold) { oval(-14, -50, 8, 5, '#f0c46a'); oval(-6, -53, 7, 5, '#ffdf8a'); S.jar(20, -44, 0.6, '#d9d6cf'); } poly([[-38, -34], [36, -34], [30, -20], [-32, -20]], '#7d5236'); limb([[-38, -34], [36, -34]], '#a8744a', 3); oval(-2, -15, 15, 15, '#4a2f24'); oval(-2, -15, 11.6, 11.6, '#a07850'); for (let n = 0; n < 6; n++) { const a = (go ? now * 4 : 0.3) + n * Math.PI / 3; limb([[-2, -15], [-2 + Math.cos(a) * 12, -15 + Math.sin(a) * 12]], '#4a2f24', 2.4); } oval(-2, -15, 3, 3, '#d9a55a'); }, 0, face);
  /** 远处走着的一个小人 */
  const dot = (x, y, k, c, now, n = 0) => { const b = Math.abs(Math.sin(now * 5 + n)) * 0.8 * k; box(x - 2.6 * k, y - 11 * k - b, 5.2 * k, 11 * k + b, c, 2 * k); oval(x + 0.4 * k, y - 13.6 * k - b, 2.5 * k, 2.7 * k, '#6f4a34'); };
  return { guard, pavilion, camp, hillcity, rampart, palace, cart, dot };
}
/** 王宫的库房（18、20 章同一间）：三排架子。full 1 满 → 0 搬空；room 0 银子金子，1 香料和油，2 兵器 */
export function treasury(S, G) {
  const { poly, limb, box, oval, glow, put, lens } = S;
  return (v, now, { full = 1, room = 0 } = {}) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, '#6b4c40'); for (let r = 0; r < 8; r++) for (let n = -14; n < 22; n++) if (RN[(n + 15) * 8 + r] > 0.45) box(n * 58 + (r % 2) * 26, 10 + r * 28, 50, 23, '#77584a', 3); box(-1600, -900, 3600, 906, '#33221f'); box(-1600, 4, 3600, 10, '#8f5634'); box(-1600, 236, 3600, 1100, '#8f755e'); box(-1600, 236, 3600, 3, '#4a342c'); for (let x = -900; x < 1300; x += 88) limb([[x, 239], [(x - 200) * 1.8 + 200, 360]], '#7d6450', 1.4);
    for (const x0 of [-430, -140, 150, 440]) for (const y of [96, 146, 196]) { box(x0, y, 250, 7, '#8f5634', 1); box(x0, y + 7, 250, 3, '#5d3a2c'); for (let n = 0; n < 9; n++) { const q = Math.abs(x0 + y + n * 37) % 300, x = x0 + 18 + n * 26; if (RN[q] > full * 1.02) { if (n % 3 === 0) oval(x, y - 1, 9, 1.6, 'rgba(220,200,170,.25)'); continue; }
      if (room === 2) { if (n % 3 === 0) { oval(x, y - 17, 15, 16, '#8a5a34'); oval(x, y - 17, 11, 12, '#c98a3c'); limb([[x, y - 28], [x, y - 6]], '#8a5a34', 2.4); limb([[x - 10, y - 17], [x + 10, y - 17]], '#8a5a34', 2.4); } else if (n % 3 === 1) { poly([[x - 9, y - 1], [x - 8, y - 14], [x, y - 22], [x + 8, y - 14], [x + 9, y - 1]], '#a9adb8'); limb([[x, y - 22], [x, y - 30]], '#b8433a', 3); } else { limb([[x - 8, y - 2], [x + 3, y - 34]], '#d9dbe0', 3.4); limb([[x - 9, y - 8], [x - 2, y - 6]], '#e0b060', 3); } }
      else if (room === 1) S.jar(x, y, 0.7 + RN[q + 9] * 0.25, ['#c2713f', '#e9dcc0', '#7f9f8a', '#a8544a'][n % 4]);
      else if (n % 3 === 0) { for (const [a, b] of [[-7, 0], [7, 0], [0, -9]]) poly([[x + a - 7, y + b], [x + a - 5, y + b - 8], [x + a + 5, y + b - 8], [x + a + 7, y + b]], y === 146 ? '#f0b451' : '#d5d9de'); } else if (n % 3 === 1) { poly([[x - 9, y - 24], [x + 9, y - 24], [x + 6, y - 8], [x - 6, y - 8]], y === 146 ? '#d5d9de' : '#f0b451'); limb([[x - 6, y - 1], [x + 6, y - 1]], '#c98a3c', 3); limb([[x, y - 8], [x, y - 2]], '#c98a3c', 3); } else { oval(x, y - 6, 11, 7, '#f0c46a'); oval(x - 3, y - 11, 7, 5, '#ffdf8a'); } }
      if (y === 96) for (const q of [x0, x0 + 244]) box(q, 60, 7, 178, '#6d3f27', 1); }
    if (room === 2) for (let n = 0; n < 5; n++) { const x = 405 + n * 7; limb([[x, 238], [x + 6, 40]], '#8a5a34', 3); poly([[x + 6, 22], [x + 2, 42], [x + 11, 42]], '#d9dbe0'); }
    if (full > 0.5 && room === 0) glow(270, 150, 150, 0.35 * full); limb([[118, 16], [118, 60]], '#a8843f', 2); S.oil(118, 72, 1.1, now); glow(118, 66, 170, 0.35, '255,190,110');
  });
}
