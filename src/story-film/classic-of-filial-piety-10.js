// 《孝经》第 10 章的画面：侍奉父母的五件事（平时、奉养、生病、去世、祭祀），三样会害了自己的事（骄傲、作乱、争斗）。没有情节，只画经文说的事。
// 做儿女的 = 蓝白光，心里一点金 = 孝；父母 = 橙，去世的 = 一圈橙光；在上位的 = 紫；骄傲、作乱、争斗 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED } from './classic-of-filial-piety-kit.js';
import { MIN, RND, SIDE, WATER, WOOD, WOODLINE, tools } from './classic-of-filial-piety-8.js';

export const BEATS = [
  { at: '平常在家，要尽心恭敬', set: 'home', dur: 7.5, p: {} },
  { at: '供养吃穿，要高高兴兴', set: 'feed', dur: 7.5, p: {} },
  { at: '父母病了，要真心担忧', set: 'ill', dur: 8, p: {} },
  { at: '父母去世，要尽情哀痛', set: 'mourn', dur: 8, p: {} },
  { at: '要十分庄重', set: 'rite', dur: 8, p: {} },
  { at: '这五样都做到了', set: 'five', dur: 8, p: {} },
  { at: '身在上位不骄傲', set: 'high', dur: 7.5, p: {} },
  { at: '身在下位不作乱', set: 'rank', dur: 7.5, p: {} },
  { at: '在众人当中不与人争斗', set: 'well', dur: 8, p: {} },
  { at: '身在上位而骄傲', set: 'fall', dur: 8, p: {} },
  { at: '身在下位而作乱', set: 'cage', dur: 8, p: {} },
  { at: '就会动起刀枪', set: 'arms', dur: 8, p: {} },
  { at: '就算每天用牛、羊、猪', set: 'meat', dur: 7.5, p: {} },
  { at: '也还是不孝', set: 'meat', dur: 8, p: { gone: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.meat = { gone: 0 };
// 三只鼎，腹上各铸着里面盛的那一种：牛（一对弯角、高肩）、羊（卷角、一身卷毛）、猪（长嘴、圆肚、卷尾）
const BEAST = [
  [[-13, -4], [-10, -7], [-7, -7.5], [-3, -9.5], [3, -7.5], [10, -8], [12, -6], [12, 5], [9.5, 5], [9, -0.5], [-1, 0], [-1.6, 5], [-4, 5], [-5, -1], [-8, -1.5], [-12, -1.5]],
  [[-12, -5], [-9, -8], [-6, -7], [-3.5, -7.4], [-1, -8.4], [1.5, -7.2], [4, -8.4], [6.5, -7], [9, -7], [10.5, -4], [9.5, -1], [9, 5], [7, 5], [6.5, 0], [-2, 0], [-2.6, 5], [-4.6, 5], [-5, -1.5], [-8, -3], [-11, -3]],
  [[-14, -1], [-14, -3], [-9, -5.5], [-7.6, -8.4], [-5.6, -6.2], [0, -8], [6, -7.4], [10, -4.6], [10.4, -1], [8.6, 1], [8.2, 5], [6, 5], [5.4, 1.8], [-3, 1.8], [-3.6, 5], [-5.8, 5], [-6.4, 0.6], [-9, -0.4]],
];
// 鼎里切好的肉块：牛肉深、羊肉浅、猪肉带一层肥
const MEAT = [
  [['#7c4238', [[-13, -21], [-12, -33], [0, -36], [3, -21]]], ['#8c4c40', [[0, -21], [2, -31], [12, -29], [13, -21]]]],
  [['#a5674f', [[-13, -21], [-10, -29], [-3, -30], [-1, -21]]], ['#96583f', [[-4, -21], [-2, -35], [7, -33], [6, -21]]], ['#a5674f', [[4, -21], [6, -28], [13, -27], [13, -21]]]],
  [['#c98474', [[-13, -21], [-13, -30], [4, -34], [5, -21]]], ['#b87264', [[2, -21], [4, -29], [13, -31], [13, -21]]]],
];

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, path, rage, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, dim, bez, tree, hut, hall, mat, rect, poly, plain, land, who, elders, flow, care, dome, low, gone, lamp, room, dais, table, bowl, ding, tablet, stove, spear, steps, cloth, sun } = T;
  const bad = (x, y, r, now, c = LAMP, a = 1) => { who(x, y, r, now, { c, a }); ring(x, y, r * 2.7, RED, a, 1.8); };
  /** 一口井：石头井栏，上面架子和绳子吊着陶罐 */
  const well = (x, y, now, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) seg(e * 25, 0, e * 20, -62, WOODLINE, 1, 3.4); seg(-28, -61, 28, -61, WOODLINE, 1, 4); const d = Math.sin(now * 0.8) * 5; seg(0, -60, 0, -38 + d, PALE, 0.9, 1.2); jar(0, -18 + d, 20, 1); path([[-24, 2], [-21, -16], [21, -16], [24, 2]]); g.closePath(); fill('#39435f'); ink(PALE, 0.95, 1.4); seg(-22, -7, 22, -7, PALE, 0.5, 0.8); for (const q of [-12, 0, 12]) seg(q, -16, q, -7, PALE, 0.5, 0.8); ell(0, -16, 21, 5); fill('#0b1430'); ink(PALE, 0.95, 1.3); });

  return {
    home({ s, now }) {
      const F = 208, up = ramp(s, 0, 5), k = ramp(s, 1.6, 5), x = lerp(20, 116, ramp(s, 0, 2.4)); sky(1 - 0.5 * up); dawn(0.42 * up); sun(350, lerp(230, 116, up), 11, now, up); hills(F - 14, L, R, 1); plain(F - 14); for (const [X, z] of SIDE) tree(X, F - 6, z, now);
      // 清早，父母坐在上座；孩子端着水盆进来，在下面恭恭敬敬问安
      room(now, { X: 176, F, w: 118, h: 104, win: false, warm: 0.35, top: WOODLINE }); dais(206, F - 18, 40, 1, 18); mat(206, F - 22, 32); elders(206, F - 35, 9.6, 1, 2.9); glow(206, F - 32, 74, 24, GOLD, 0.95 * k); flow(bez(x, F, 140, F - 50, 186, F - 38), k, now, 0.9, 1.5); who(x, F + 10, 8, now, { gold: k }); low(x, F + 25, k, 20); path([[x + 17, F + 20], [x + 21, F + 30], [x + 39, F + 30], [x + 43, F + 20]]); g.closePath(); fill('#54603c'); ink(GOLD, 1, 1.3); ell(x + 30, F + 20, 13, 4); fill('#2c5a80'); ink(GOLD, 1, 1.4);
    },

    feed({ s, now }) {
      const F = 206, k = ramp(s, 1, 4.6), y = F + 16 - Math.abs(Math.sin(now * 3)) * 5 * k; land(F - 14, SIDE, now); room(now, { F, w: 148, h: 122, win: false, warm: 0.5, top: WOODLINE }); lamp(74, F, now, 1); stove(326, F, now, 0.9);
      // 一桌热饭，一叠新衣料；孩子端上去，高高兴兴的
      mat(200, F - 4, 42); glow(200, F - 20, 120, 60, GOLD, 0.5 * k); elders(200, F - 19, 10.5, 1, 3); table(200, F + 26, 120, 16); for (let n = 0; n < 4; n++) { const q = ramp(s, 0.2 + n * 0.7, 1.4 + n * 0.7); if (q > 0.02) bowl(lerp(110, 158 + n * 28, q), lerp(F + 20, F + 9, q) - Math.sin(Math.PI * q) * 22, 8, now + n, q); } if (s > 0.6) cloth(290, F + 26, 30); care(108, F + 16, 188, F - 22, k, now, 26, 3, 1, 1.6); who(106, y, 8.4, now, { gold: k }); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ring(106, y, 20 + q * 16, GOLD, 0.8 * k * (1 - q), 1.4); }
    },

    ill({ s, now }) {
      const F = 206, go = cl(s / 7.4), t = 2.4 + s * 1.05, X = (u) => 210 + Math.cos(u) * 78, Y = (u) => F + 26 + Math.sin(u) * 9; land(F - 14, SIDE, now); moon(lerp(40, 360, go), 40 - Math.sin(Math.PI * go) * 18, 1);
      // 夜很深了，父亲病倒在席上，光很弱；孩子熬着药，在旁边来来回回地走，不睡
      room(now, { F, w: 148, h: 90, win: false, warm: 0.16, top: WOODLINE }); lamp(300, F, now, 1, 36); mat(204, F + 4, 60); glow(196, F - 4, 40, 28, ORA, 0.4); light(196, F - 3, 9.6, ORA, 0.42 + 0.12 * Math.sin(now * 1.6)); for (let n = 0; n < 4; n++) rect(226 + (n % 2), F - 2 - n * 4.4, 28 - (n % 2) * 2, 4.4, '#5b4252', '255,190,170', 0.95, 1.1); // 被子叠好放在席子一头
      light(130, F - 9, 8.6, ORA, 0.9);
      stove(84, F + 2, now, 0.62); jar(84, F - 13, 16, 1); for (let n = 0; n < 6; n++) { const q = (now * 0.25 + n / 6) % 1; ell(84 + Math.sin(q * 8 + n) * 3, F - 32 - q * 30, 1.5 + q * 2, 1.5 + q * 2); fill(`rgba(${LAMP},${0.5 * Math.sin(Math.PI * q)})`); }
      for (let q = 0.25; q < Math.min(s * 1.05, 4.2); q += 0.13) { ell(X(t - q), Y(t - q) + 7 + (Math.round(q / 0.13) % 2 ? 2.4 : -2.4), 3, 1.6); fill(`rgba(${PALE},0.75)`); } flow(bez(X(t), Y(t) - 6, (X(t) + 196) / 2, F - 56, 196, F - 12, 20), 0.9, now, 0.7, 1.2); who(X(t), Y(t), 8, now, { gold: 0.7, a: 0.9 });
    },

    mourn({ s, now }) {
      const F = 208, out = ramp(s, 0.6, 3.2), k = ramp(s, 2.6, 5.6), x = lerp(132, 158, out), y = lerp(F + 6, F + 18, out); sky(0.55); hills(F - 14, L, R, 1); plain(F - 14); for (const [X, z] of SIDE) at(X, F - 6, 0, () => { g.scale(z, z); for (const [a, b, c, d] of [[0, 0, 0, -30], [0, -18, -11, -36], [0, -22, 10, -40], [0, -30, -4, -46], [-6, -27, -15, -29], [6, -32, 15, -33]]) seg(a, b, c, d, PALE, 0.7, 2); });
      // 席子上那点光灭了，只剩一圈；屋里挂起白麻布，孩子伏在旁边，泪一滴一滴落下来
      room(now, { F, w: 138, h: 116, win: false, warm: 0.14 * (1 - out), top: PALE }); for (const e of [-1, 1]) for (const n of [0, 1]) { const X = 200 + e * (124 - n * 26), h = 62 - n * 22, w = Math.sin(now * 0.9 + n + e) * 2; if (k > 0.02) poly([[X - 9, F - 114], [X + 9, F - 114], [X + 9 + w, F - 114 + h * k], [X - 9 + w, F - 114 + h * k]], '#8d99b8', LAMP, k, 1); }
      mat(214, F + 4, 48, PALE); light(214, F - 11, 12, ORA, 1 - out); gone(214, F - 11 - 10 * out, 13, out, now); bowl(270, F + 22, 7, now, 0); who(x, y, 8, now, { a: lerp(1, 0.6, k), gold: 0.4 }); for (let n = 0; n < 9; n++) { const t = (now * 0.3 + n / 9) % 1, q = x + (RND[n] - 0.5) * 24, Y = y + 4 + t * 22; g.beginPath(); g.moveTo(q, Y); g.quadraticCurveTo(q - 3.4, Y + 7, q, Y + 8.5); g.quadraticCurveTo(q + 3.4, Y + 7, q, Y); fill(`rgba(${WATER},${k * Math.sin(Math.PI * t)})`); } ell(x, y + 32, 22 * k, 5 * k); ink(WATER, 0.8 * k, 1.2);
    },

    rite({ s, now }) {
      const F = 210, k = ramp(s, 0.4, 3), up = ramp(s, 3, 6), y = lerp(F + 34, F + 10, k); land(F - 14, SIDE, now); room(now, { F, w: 156, h: 136, win: false, warm: 0.25 + 0.2 * up });
      // 祭祀：灯、鼎、碗左右对称，摆得端端正正；孩子一步一步，慢慢走到木牌前
      table(200, F - 16, 190, 30, GOLD); for (const e of [-1, 1]) { lamp(200 + e * 128, F, now, k, 50); ding(200 + e * 72, F - 46, 9, 1); bowl(200 + e * 42, F - 46, 7.5, now, up); tablet(200 + e * 14, F - 46, 8.4, 0.4 + 0.6 * up); gone(e < 0 ? 184 : 217, e < 0 ? F - 113 : F - 96, e < 0 ? 11 : 8.6, 0.15 + 0.85 * up, now); }
      poly([[176, F], [224, F], [236, F + 40], [164, F + 40]], '#2b2f58', GOLD, 0.8, 1.2); for (let q = F + 38; q > y + 14; q -= 7) for (const e of [-5, 5]) { ell(200 + e, q, 3, 1.6); fill(`rgba(${GOLD},0.95)`); } who(200, y, 8.6, now, { gold: 0.5 + 0.5 * up }); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) who(200 + e * (62 + n * 42), F + 22, 5.6, now, { gold: 0.4 + 0.5 * up });
    },

    five({ s, now }) {
      land(150, SIDE, now); const P = [[76, 156], [200, 156], [324, 156], [138, 240], [262, 240]];
      // 五间小屋，五件事，一间一间亮起来：问安、热饭、病床、白布、供桌
      P.forEach(([X, Y], n) => { const q = ramp(s, 0.2 + n * 1.1, 1.6 + n * 1.1); dim(0.32 + 0.68 * q, () => { g.save(); g.beginPath(); g.rect(X - 66, Y - 90, 132, 104); g.clip(); room(now, { X, F: Y, w: 44, h: 50, warm: 0.4 * q, win: false, top: n < 3 ? WOODLINE : PALE }); g.restore(); glow(X, Y - 8, 60, 34, GOLD, 0.5 * q); who(X - 27, Y - 1, 5, now, { gold: q });
        if (n === 0) { mat(X + 12, Y - 2, 15); elders(X + 12, Y - 12, 6); glow(X + 12, Y - 10, 44, 15, GOLD, 0.95 * q); } if (n === 1) { elders(X + 14, Y - 18, 6); table(X + 14, Y + 2, 44, 10); for (const d of [0, 14, 28]) bowl(X + d, Y - 8, 4.6, now, 1); } if (n === 2) { mat(X + 12, Y - 2, 22); light(X + 8, Y - 5, 5.6, ORA, 0.6); for (let d = 0; d < 3; d++) rect(X + 20, Y - 7 - d * 3, 11 - d, 3, '#5b4252', '255,190,170', 0.95, 0.8); } if (n === 3) { for (const d of [-34, 34]) rect(X + d - 5, Y - 49, 10, 27, '#8d99b8', LAMP, 1, 0.9); mat(X + 12, Y - 2, 17, PALE); gone(X + 12, Y - 13, 7, 1, now); } if (n === 4) { table(X + 12, Y, 52, 12, GOLD); for (const d of [5, 19]) tablet(X + d, Y - 12, 4.4, 1); ding(X - 7, Y - 12, 3.4); ding(X + 31, Y - 12, 3.4); } }); });
    },

    high({ s, now }) {
      const F = 214, k = ramp(s, 0.8, 4.4), x = lerp(200, 236, k), y = lerp(F - 100, F, k), N = 6; land(F - 24, SIDE, now);
      // 他坐在高高的台上，却自己走下来，和下面的人站在一样高的地方
      for (let n = 0; n < N; n++) rect(200 - (88 - n * 9), F - 24 - (n + 1) * 10, (88 - n * 9) * 2, 10, '#2a2f58', PALE, 0.85, 1.1); mat(200, F - 87, 22); for (let q = 0; q < k * 9; q++) { ell(lerp(204, 234, q / 9) + (q % 2 ? 4 : -4), F - 78 + q * 8, 3, 1.6); fill(`rgba(${GOLD},0.95)`); } glow(x, y, 60, 46, GOLD, 0.6 * k);
      for (const [X, Y] of [[160, F], [198, F + 18], [276, F + 16], [312, F], [120, F + 18], [80, F], [350, F + 18], [40, F + 16], [394, F], [440, F + 18], [490, F], [-10, F], [-60, F + 18], [540, F + 16], [-110, F]]) { const q = ramp(k * 1.4 - Math.abs(X - 236) * 0.002, 0.3, 1); if (Math.abs(X - 236) < 80) care(x, y, X, Y, q, now, 12, 1); who(X, Y, 6.4, now, { a: 0.65 + 0.35 * q, gold: q }); } who(x, y, 9, now, { c: KING, gold: 0.4 + 0.6 * k });
    },

    rank({ s, now }) {
      const F = 156, k = ramp(s, 0.6, 5); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); hall(200, F + 4, 1.1); glow(200, F - 30, 60, 34, KING, 0.45); who(200, F - 31, 7, now, { c: KING, gold: 0.6 });
      // 堂前，在下位的人一排一排站好，各守自己的位置
      [[192, 0.85], [220, 1], [250, 1.12]].forEach(([y, z], m) => { for (let n = -11; n <= 11; n++) { const x = 200 + n * 52 * z, j = (1 - k) * (RND[(n + 11) * 3 + m] - 0.5), q = ramp(k * 1.5 - Math.abs(n) * 0.05, 0, 1); ell(x, y + 11 * z, 15 * z, 4 * z); ink(GOLD, 0.8 * q, 1.2); who(x + j * 34, y + j * 18, 6 * z, now, { c: n % 3 ? LAMP : MIN, a: 0.6 + 0.4 * q, gold: q }); } });
    },

    well({ s, now }) {
      const F = 190, k = ramp(s, 1.6, 4.4), x = lerp(256, 244, k), y = lerp(F + 14, F + 54, k), X = lerp(298, 262, k); land(F - 22, SIDE, now); for (const [a, z] of [[62, 1.1], [344, 1.1], [-104, 1], [506, 1]]) hut(a, F - 14, z, 0.8);
      // 村里一口井，大家都来打水。他本来排在最前面，却退开一步，让后面的人先来；大家也不挤，一个接一个
      well(200, F + 14, now, 1.15); for (let n = 0; n < 9; n++) { const a = X + n * 40; if (n === 0) dome(a, F + 13, k, 17); jar(a + 17, F + 25, 19, 1); who(a, F + 14, 6.4, now, { gold: 0.4 + 0.6 * k }); }
      glow(x, y, 60, 40, GOLD, 0.7 * k); flow(bez(x - 4, y - 10, x - 22, F + 34, X - 14, F + 18, 20), k, now, 0.9, 1.5); jar(x + 18, y + 12, 21, 1); who(x, y, 8.6, now, { gold: 0.9 }); for (const [a, b] of [[142, F + 14], [104, F + 36], [60, F + 16], [18, F + 38], [-30, F + 14], [-80, F + 36]]) { jar(a - 16, b + 11, 19, 1); who(a, b, 6, now, { gold: 0.4 + 0.6 * k }); }
    },

    fall({ s, now }) {
      const F = 220, up = ramp(s, 0, 2.6), down = ramp(s, 3.4, 5.6), lean = ramp(s, 2.4, 3.6), N = 9, H = 17; sky(0.8); hills(F - 20, L, R, 1); plain(F - 20); for (const [x, z] of SIDE) tree(x, F - 12, z, now); for (const x of [40, 360]) hut(x, F - 8, 1, 0.5);
      // 他坐在上面，越垒越高、越来越大；台子歪了，塌成一堆，那点光也灭了
      const shake = Math.sin(now * 14) * 1.6 * (1 - down) * lean; for (let n = 0; n < N; n++) { const q = cl(up * (N - 2) + 2 - n), w = 56 - n * 3.4; if (q < 0.03) continue; const t = ease(cl(down * 1.5 - (N - n) * 0.05)), z = lerp(1, 0.55, t); at(lerp(200 + shake * n * 0.6 + n * n * 0.35 * lean, 200 + (RND[n + 3] - 0.5) * 150, t), lerp(F - 8 - n * H, F + 6 - RND[n + 20] * 20, t), t * (RND[n + 40] - 0.5) * 1.8, () => rect(-w * z, -H * q, w * 2 * z, H * q, n % 2 ? '#3a2844' : '#2d2340', RED, 0.75, 1.2)); }
      const x = lerp(200 + 28 * lean, 252, down), y = lerp(F - 20 - up * N * H, F + 14, ease(down)), dead = ramp(down, 0.5, 1); if (down < 0.96) { glow(x, y, 90, 60, RED, 0.6 * (1 - down)); who(x, y, lerp(8, 13, up), now, { c: KING, a: 1 - down }); rage(x, y, up * (1 - down)); } if (dead > 0) { ring(x, y, 10, KING, 0.9 * dead, 1.8); for (let n = 0; n < 12; n++) { ell(200 + Math.cos(n) * (70 + RND[n] * 40), F - 4 - RND[n + 60] * 34, 7 + RND[n + 30] * 9, 4 + RND[n + 30] * 5); fill(`rgba(${PALE},${0.12 * dead})`); } }
    },

    cage({ s, now }) {
      const F = 196, go = ramp(s, 0.2, 2.4), shut = ramp(s, 3, 5), x = lerp(40, 172, go), y = F + 18; sky(0.85); hills(F - 12, L, R, 1); ground(F); for (const [X, z] of SIDE) tree(X, F + 4, z, now); hall(318, F + 4, 1.05); glow(318, F - 28, 50, 34, KING, 0.4); who(318, F - 28, 7, now, { c: KING, gold: 0.5 });
      // 他带头往上冲，要推倒上面的人；粗木头的笼子从上面落下来，把他关住了
      steps(20, x - 46, F + 32, 1, RED); for (let n = 0; n < 5; n++) { const X = x - 66 - n * 32 - shut * 40, Y = y + (n % 2 ? 12 : -8); who(X, Y, 5.6, now, { a: 0.6 }); ring(X, Y, 15, RED, 0.6 * (1 - shut), 1.2); } bad(x, y, 8.6, now, LAMP, 1); rage(x, y, 1 - shut);
      if (shut > 0.01) at(x, F + 44 + lerp(-160, 0, shut * shut), 0, () => { rect(-42, -78, 84, 9, WOOD, WOODLINE, 1, 1.4); rect(-42, -6, 84, 9, WOOD, WOODLINE, 1, 1.4); for (let n = 0; n < 7; n++) rect(-41 + n * 12.8, -70, 5.4, 66, WOOD, WOODLINE, 1, 1.2); });
    },

    arms({ s, now }) {
      const F = 176, a = ramp(s, 0.2, 2), k = ramp(s, 2.4, 6), w = Math.sin(now * 8) * 3; sky(0.7); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of SIDE) tree(x, F + 4, z, now); for (const x of [30, 118, 282, 370, -60, 460]) hut(x, F + 4, 1, 0.6 * (1 - k)); glow(200, 214, 150, 70, RED, 0.4 * a);
      // 人群里两个人吵起来，旁边的人也跟着动手；一转眼，长矛一支支举起来，对着彼此
      for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * (62 + n * 46), y = 222 + (n % 2) * 18, q = ramp(k * 1.8 - n * 0.09, 0, 0.6); if (q > 0.02) spear(x - e * 12, y + 12, -e * lerp(0.05, 0.62, q), 1.05 * q, RED, q); who(x, y, 6.2, now, { a: 0.75 }); ring(x, y, 16, RED, q, 1.5); }
      for (const e of [-1, 1]) { const x = 200 + e * (24 - w * 0.4), y = 214; for (let n = -1; n <= 1; n++) seg(x - e * 13, y + n * 5, 200 + w * 0.3, y + n * 3, RED, a, 2); if (k > 0.02) spear(x + e * 14, y + 24, -e * lerp(0.05, 0.4, k), 1.2 * k, RED, k); bad(x, y, 8, now); rage(x, y, a); }
    },

    meat({ s, now, p, B }) {
      const caul = (x, y, n) => at(x, y, 0, () => { for (const e of [-1, 0, 1]) seg(e * 12, -9, e * 14, 0, GOLD, 1, 3.2); for (const e of [-1, 1]) { path([[e * 18, -31], [e * 18, -39], [e * 11, -39], [e * 11, -31]]); ink(GOLD, 1, 1.5); } g.beginPath(); g.moveTo(-23, -31); g.lineTo(23, -31); g.bezierCurveTo(24, -12, 14, -6, 0, -6); g.bezierCurveTo(-14, -6, -24, -12, -23, -31); g.closePath(); fill('#46522f'); ink(GOLD, 1, 1.5); seg(-22, -28.4, 22, -28.4, GOLD, 0.6, 0.8);
        at(0, -16, 0, () => { poly(BEAST[n], '#f0cf86', '255,240,200', 1, 0.6); if (n === 0) for (const e of [0, 2.6]) { g.beginPath(); g.moveTo(-10 + e, -6.6); g.quadraticCurveTo(-13 + e * 1.6, -10, -9.4 + e, -11.4); ink('255,240,200', 1, 1.4); } if (n === 1) { g.beginPath(); g.arc(-8, -6.6, 2.6, -2.4, 2.6); ink('90,70,40', 1, 1.3); } if (n === 2) { g.beginPath(); g.arc(12, -5, 1.8, 2.6, 7.6); ink('255,240,200', 1, 1.1); } }); });
      const F = 208, G = !!B.p.gone, k = G ? 1 : ramp(s, 0.4, 3.4), d = G ? ramp(s, 2.6, 6) : 0; land(F - 14, SIDE, now); room(now, { F, w: 158, h: 130, win: false, warm: 0.42 * (1 - 0.8 * d) });
      // 父母面前三只大鼎，装着牛、羊、猪三种肉，天天这样丰盛。孩子身上却还带着那三样红的东西；他出了事，人不在了，父母对着一桌好菜，没了依靠
      dais(222, F - 24, 52, 1, 36); mat(222, F - 40, 42); elders(222, F - 56, 10, lerp(1, 0.5, d), 3); table(222, F + 26, 196, 16, GOLD); [156, 222, 288].forEach((x, n) => { const q = G ? 1 : ramp(s, 0.2 + n * 0.8, 1.6 + n * 0.8), y = F + 10; dim(q, () => { for (const [c, P] of MEAT[n]) { poly(P.map(([a, b]) => [x + a * 1.25, y + b - 9]), c, ORA, 1, 1.2); if (n) seg(x + P[0][0] + 2, y + P[0][1] - 14, x + P.at(-1)[0] - 2, y + P.at(-1)[1] - 14, n > 1 ? '255,226,206' : ORA, 0.8, n > 1 ? 2 : 1); } for (const e of [-8, 1, 9]) { const S = []; for (let u = 0; u <= 10; u++) S.push([x + e + Math.sin(u * 0.7 - now * 2 + e) * (0.6 + u * 0.24), y - 50 - u * 2.4]); path(S); ink(LAMP, 0.6, 1.1); } caul(x, y, n); }); });
      const x = lerp(84, -70, p.gone), y = F + 16; if (G) { steps(76, Math.max(-60, x + 14), y + 14, 0.9, RED); g.setLineDash?.([4, 5]); ring(84, y, 11, PALE, d, 1.6); g.setLineDash?.([]); } mat(84, y + 14, 18, G ? PALE : GOLD); if (x > -60) { who(x, y, 8, now, { gold: 0.2 * k }); for (let n = 0; n < 3; n++) { const t = now * 0.7 + (n / 3) * TAU; light(x + Math.cos(t) * 29, y + Math.sin(t) * 11, 3.6, RED, k); } }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
