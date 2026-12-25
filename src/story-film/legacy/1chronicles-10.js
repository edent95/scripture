// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《历代志上》第 10 章故事版的画面：扫罗死在基利波山，雅比的勇士，和这卷书说的「他为什么死」。
// 光照《撒母耳记》：扫罗 = 紫加窄金额带，约拿单 = 青绿，另外两个儿子 = 浅天青，大卫 = 金，以色列人与雅比人 = 蓝白，非利士人 = 红。
// 上帝不画样子，只有从上面来的金光。死只画灭了的光剩一圈，不画尸体、不画头、不画刀怎样落下。非利士人在左（西），雅比在约旦河东边（右）。
//
// ── 第 10–20 章共用：chron(K)，后面各章从这一章 import ──
// S = chron(K) 里有 2samuel-1 的 kingdom(K) 和 2samuel-10 的 ammon(K) 的全部零件（撞名时用 kingdom 的），再加：
//   S.bull、S.ram（exodus-29）、S.water 水盆、S.flood(y0, y1, now) 一条横着的河面
//   S.words(x0, y0, x1, y1, c, now, a) 一句话像光点一样递过去；S.gone(x, y, r, c, a) 灭了的光
//   S.borne(x, y, k, now, glow, step) 利未人用杠抬着的约柜；S.trumpet / S.cymbals / S.harp / S.drum 乐器；S.play(x, y, now, a, dir) 从乐器散开的短声弧
//   S.log、S.bread、S.meat、S.raisin、S.foes(点, now, a, r)
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { riteProps } from '../exodus-29.js';
import { EARTH, FOE, JON, SAUL, STONE, WOOD, kingdom } from './2samuel-1.js';
import { ammon } from './2samuel-10.js';

const SONS = '156,206,236';
const RND = (() => { const r = seeded(11010); return Array.from({ length: 1400 }, () => r()); })();

export function chron(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K;
  const A = ammon(K), T = riteProps(K), S = { ...A, ...kingdom(K) }, { ark, box, haze, one, shape, spear } = S;
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.16 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * up, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  const gone = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.95 * a, 1.6); ring(x, y, r * 1.7, c, 0.32 * a, 1); };
  const foes = (P, now, a = 1, r = 4.8) => P.forEach(([x, y], n) => { one(x, y, FOE, r, a, now); if (n % 4 === 0) spear(x + 7, y + 7, 28, 0.9 * a); });
  const borne = (x, y, k, now, glow = 1, step = 0) => { const b = -Math.abs(Math.sin(step)) * 2; ark(x, y - 16 * k + b, k, now, { glow }); for (const e of [-1, 1]) for (const d of [0, 1]) one(x + e * (74 + d * 5) * k, y - 21 * k + d * 9 * k + b, LAMP, 6.4 * k + 1.4, 1, now); };
  /** 银号：直的一根长管，管口张开。吹口在 (x, y)，朝右 */
  const trumpet = (x, y, k, rot = -0.2, a = 1) => S.fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[0, -1.6], [46, -2.4], [54, -4, 62, -10], [62, 10], [54, 4, 46, 2.4], [0, 1.6]]); g.closePath(); fill('#8a94b0'); ink('236,242,255', 1, 1.2); ell(62, 0, 2.6, 10); fill('#2a3350'); ink('236,242,255', 1, 1.2); for (const e of [6, 30]) seg(e, -2.6, e, 2.6, GOLD, 1, 2); }));
  const cymbals = (x, y, k, open) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { ell(e * (4 + open * 7), 0, 4.6, 15, e * 0.18); fill('#a8743e'); ink('255,222,160', 1, 1.5); ell(e * (7 + open * 7), 0, 2.4, 4.6, e * 0.18); fill('#c8924e'); ink('255,222,160', 1, 1); } });
  const drum = (x, y, k, t = 0) => at(x, y, -0.35 + t, () => { g.scale(k, k); ell(3, 0, 15, 18); fill('#5c4028'); ink('206,150,96', 1, 1.4); ell(-2, 0, 14, 17); fill('#b99a72'); ink('255,226,170', 1, 1.5); ell(-2, 0, 10, 12.6); ink('255,240,210', 0.35, 0.8); });
  /** 瑟：比琴高，两根弯臂，弦更多。底边中间在 (x, y) */
  const harp = (x, y, k, now = 0, play = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-17, 0], [-20, -12, -16, -16], [16, -16], [20, -12, 17, 0]]); g.closePath(); fill('#6e4a2c'); ink('236,186,128', 1, 1.3); for (const e of [-1, 1]) { shape([[e * 14, -15], [e * 24, -34, e * 16, -58]]); ink('110,74,44', 1, 5); shape([[e * 14, -15], [e * 24, -34, e * 16, -58]]); ink('236,186,128', 1, 1.6); } box(-22, -61, 44, 5, '#8a5a36', '255,222,160', 1, 1.1); for (let n = -5; n <= 5; n++) { const w = play * Math.sin(now * 30 + n * 2) * 0.9; shape([[n * 2.6, -56], [n * 2.5 + w, -34, n * 2.2, -9]]); ink('255,240,206', 0.85, 0.7); } });
  /** 从乐器散开的声音：几道短弧，朝 dir */
  const play = (x, y, now, a = 1, dir = -1.57, c = GOLD, reach = 40) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const q = (now * 0.5 + n / 4) % 1; g.beginPath(); g.arc(x, y, 10 + q * reach, dir - 0.42, dir + 0.42); ink(c, 0.85 * a * Math.sin(Math.PI * q), 1.5); } };
  /** 从乐器飘开的声音：零散的光点朝 dir 散开，越远越淡（弧线叠在一起会看成 Wi-Fi）。参数和 play 一样 */
  const airs = (x, y, now, a = 1, dir = -1.57, c = GOLD, reach = 40) => { if (a <= 0.01) return; const o = Math.abs(Math.round(x * 7 + y * 3)); for (let n = 0; n < 9; n++) { const q = (now * 0.16 + n / 9 + RND[(o + n) % 1400] * 0.08) % 1, d = 2 + q * reach * 1.35, b = dir + (RND[(o + n * 5 + 40) % 1400] - 0.5) * 1.7, r = 1.1 + RND[(o + n * 3 + 90) % 1400] * 1.1; ell(x + Math.cos(b) * d, y + Math.sin(b) * d, r, r); fill(`rgba(${c},${a * Math.min(1, 1.5 * Math.sin(Math.PI * q))})`); } };
  const log = (x, y, w, k = 1) => { box(x, y - 8 * k, w, 8 * k, '#7a4e30', '232,172,112', 1, 1.1); seg(x + 6, y - 5 * k, x + w * 0.6, y - 5 * k, '232,172,112', 0.45, 0.8); ell(x + w, y - 4 * k, 3 * k, 4 * k); fill('#a87448'); ink('255,214,160', 1, 1); ell(x + w, y - 4 * k, 1.2 * k, 1.8 * k); ink('120,76,44', 0.9, 0.7); };
  const bread = (x, y, k = 1) => { ell(x, y, 11 * k, 5 * k); fill('#a8743e'); ink('255,222,160', 1, 1.2); for (const e of [-4, 1, 5]) seg(x + e * k - 2, y - 2 * k, x + e * k + 1, y + 1.4 * k, '255,222,160', 0.6, 0.9); };
  const meat = (x, y, k = 1) => { shape([[x - 9 * k, y + 3 * k], [x - 11 * k, y - 6 * k, x - k, y - 6 * k], [x + 11 * k, y - 6 * k, x + 9 * k, y + 3 * k], [x, y + 6 * k, x - 9 * k, y + 3 * k]]); g.closePath(); fill('#8a5040'); ink('240,186,150', 1, 1.2); };
  const raisin = (x, y, k = 1) => { for (let n = 0; n < 17; n++) { const q = n * 2.4, d = Math.sqrt(n / 17); ell(x + Math.cos(q) * 10 * d * k, y + Math.sin(q) * 5.4 * d * k, 2.7 * k, 2.2 * k, q); fill(n % 2 ? '#5e4236' : '#7a5644'); ink('226,186,150', 0.7, 0.7); } };
  return { ...S, bull: T.bull, ram: T.ram, water: T.water, flood: T.nile, words, gone, foes, borne, trumpet, cymbals, drum, harp, play, airs, log, bread, meat, raisin };
}

export const BEATS = [
  { at: '被杀的人倒在基利波山上', set: 'rout', dur: 7.5, p: {} },
  { at: '杀了约拿单、亚比拿达', set: 'sons', dur: 7.5, p: {} },
  { at: '弓箭手发现了他', set: 'archers', dur: 7, p: {} },
  { at: '拿兵器的人不愿意', set: 'bearer', dur: 7, p: {} },
  { at: '扫罗就拿起刀', set: 'fallen', dur: 7.5, p: {} },
  { at: '还有他全家，一起死了', set: 'house', dur: 7.5, p: {} },
  { at: '就丢下自己的城逃走', set: 'valley', dur: 8, p: {} },
  { at: '非利士人来剥死人的衣物', set: 'strip', dur: 7.5, p: {} },
  { at: '打发人走遍非利士地', set: 'news', dur: 7.5, p: {} },
  { at: '放在他们的神的庙里', set: 'temple', dur: 7.5, p: {} },
  { at: '听见了非利士人对扫罗做的', set: 'heard', dur: 7.5, p: {} },
  { at: '他们中间所有的勇士就起来', set: 'carry', dur: 8, p: {} },
  { at: '葬在雅比的橡树下', set: 'oak', dur: 7.5, p: {} },
  { at: '他们又禁食七天', set: 'fast', dur: 8, p: {} },
  { at: '写这卷书的人在这里停下来', set: 'word', dur: 8, p: {} },
  { at: '求问招亡灵的人', set: 'medium', dur: 7.5, p: {} },
  { at: '他没有求问耶和华', set: 'unasked', dur: 7.5, p: {} },
  { at: '所以耶和华使他死了', set: 'turned', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky } = K;
  const S = chron(K), { above, arrow, bow, bowl, box, circlet, curve, dav, day, dry, fade, folks, foes, gone, haze, idol, jordan, kingSpear, lamp, land, mat, mount, oak, one, prints, pts, road, saul, shape, shield, smoke, spear, sword, town, veil, village, who, words } = S;
  /** 斜坡：从左下往右上；h(x) 是坡面的高度 */
  const h = (x) => lerp(262, 78, cl((x + 40) / 520)) + Math.sin(x * 0.03) * 5;
  const ridge = (c = '#1c2747') => { const P = []; for (let x = L; x <= R; x += 10) P.push([x, h(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(PALE, 0.9, 1.5); for (let n = 0; n < 44; n++) { const x = L + n * 29, y = h(x) + 8 + RND[n] * 110; shape([[x, y], [x + 9, y - 6, x + 21, y - 8]]); ink(PALE, 0.22, 1); } };
  /** 平放在地上的刀 */
  const flat = (x, y, k) => { ell(x, y + 5, 46 * k, 4); fill('rgba(6,8,20,0.5)'); sword(x + 38 * k, y + 1, 1.7 * k, -1.42); };
  return {
    rout({ now, s }) {
      const t = ramp(s, 0, 7); day(0.36); land(150); ridge();
      for (let n = 0; n < 22; n++) { const x = 70 + RND[n + 30] * 230, y = h(x) + 16 + RND[n + 60] * 62, a = ramp(t, 0.25 + RND[n + 90] * 0.5, 0.35 + RND[n + 90] * 0.5); if (y < 262) { gone(x, y, 5, LAMP, 0.9 * a); if (n % 3 === 0) fade(a, () => shield(x + 15, y + 5, 0.8, 0.7)); if (n % 4 === 1) spear(x + 10, y + 6, 32, a, 1.4); } }
      for (let n = 0; n < 60; n++) { const u = lerp(40, 330, t) + RND[n + 200] * 170, v = h(u) + 6 + RND[n + 300] * 56; one(u, v, LAMP, 4.6, 1, now); }
      foes(Array.from({ length: 74 }, (_, n) => { const u = lerp(-60, 178, t) - RND[n + 400] ** 1.4 * 260; return [u, h(u) + 4 + RND[n + 500] * 72]; }), now, 1, 4.6);
    },
    sons({ now, s }) {
      const t = ramp(s, 0, 6.6); day(0.24); land(140); mount(330, 96, 130, 168, '#1c2747', PALE); const P = curve([-50, 262], [90, 262], [180, 220], [352, 176]); road(P, 46, 26, 0.6);
      const X = [[0.36, JON, 1.6], [0.52, SONS, 3], [0.68, SONS, 4.4]]; prints(P, 0.34 + 0.6 * t, SAUL, 1.3, 0.05);
      X.forEach(([stop, c, w], n) => { const q = Math.min(stop, 0.18 + n * 0.1 + t * 0.7), [x, y] = P(q), d = ramp(s, w, w + 1.1); who(x, y - 4, 10.5, now, c, 1 - d); if (d > 0.02) gone(x, y - 4, 10.5, c, d); if (n) spear(x + 17, y + 12, 42, 1, lerp(0, 1.5, d)); else bow(x + 21, lerp(y - 6, y + 12, d), 1.1, lerp(0, 1.45, d)); });
      foes(Array.from({ length: 40 }, (_, n) => { const [x, y] = P(cl(lerp(-0.25, 0.3, t) - RND[n + 20] * 0.25)); return [x - 20 + (RND[n] - 0.5) * 30 - (1 - t) * 90 * RND[n + 60], y + (RND[n + 40] - 0.5) * 46]; }), now, 1, 5); const [x, y] = P(0.5 + t * 0.5); saul(x, y - 8, 10, now);
    },
    archers({ now, s }) {
      const d = ramp(s, 2.8, 6); day(0.14); { const q = g.createLinearGradient(-60, 0, 230, 0); q.addColorStop(0, 'rgba(140,44,34,0.55)'); q.addColorStop(1, 'rgba(140,44,34,0)'); g.fillStyle = q; g.fillRect(L, -300, 650, 760); } dry(168, now);
      for (let n = 0; n < 4; n++) { const x = 6 + (n % 2) * 62 + (n > 1 ? 16 : 0), y = 186 + (n > 1 ? 46 : 0) + (n % 2) * 6; who(x, y, 7, now, FOE); bow(x + 17, y - 2, 1.25, 0, 0.4 + 0.4 * Math.sin(s * 2 + n)); }
      kingSpear(338, 236, 84, 0.12); for (let n = 0; n < 9; n++) { const k = cl((s - 0.4 - n * 0.5) / 1); if (k <= 0) continue; const X = [250, 236, 214, 334, 318, 244, 356, 226, 272][n], Y = [222, 206, 232, 220, 240, 240, 236, 252, 236][n], C = (q) => [lerp(90, X, q), lerp(200, Y, q) - Math.sin(Math.PI * q) * 86], [a, b] = C(k), [e, f] = C(Math.max(0, k - 0.05)); arrow(a, b, 1.15, k >= 1 ? 1.05 : Math.atan2(b - f, a - e)); }
      saul(288, 178 + d * 7, 16, now, { a: lerp(1, 0.5, d) }); gone(288, 178 + d * 7, 17, SAUL, 0.5 * d);
    },
    bearer({ now, s }) {
      const t = ramp(s, 1.4, 5.4), sh = Math.sin(now * 13) * 1.4 * t; day(0.1); { const q = g.createLinearGradient(-60, 0, 90, 0); q.addColorStop(0, 'rgba(150,44,34,0.7)'); q.addColorStop(1, 'rgba(150,44,34,0)'); g.fillStyle = q; g.fillRect(L, -300, 510, 760); } dry(170, now); for (let n = 0; n < 16; n++) one(lerp(-70, -8, ramp(s, 0, 6)) + RND[n] * 40, 186 + RND[n + 40] * 66, FOE, 4.4, 1, now);
      saul(106, 200, 15, now, { a: 0.7 }); flat(196, 238, 1); S.say(106, 200, 0.2, now, SAUL, 1 - 0.7 * t, 56, 22, 0.4); const x = lerp(246, 340, t); prints((q) => [lerp(246, x - 10, q), 226], t > 0.03 ? 1 : 0, LAMP, 1.3, 0.13); who(x + sh, 200, 11, now, LAMP, 0.95); for (const e of [-1, 1]) { const u = x + sh + e * 19; shape([[u, 188], [u + e * 4, 194, u, 200], [u - e * 4, 206, u, 212]]); ink(LAMP, 0.8 * t, 1.4); }
    },
    fallen({ now, s }) {
      const d = ramp(s, 0.4, 2.6), f = ramp(s, 1.2, 3.2), k = ramp(s, 3.6, 5.6); sky(0.8); K.clouds(0.8 * d); dry(176, now); kingSpear(84, 250, 128, 0.02); haze(168, 196, 130, 80, 1 - d, SAUL); one(168, 196, SAUL, 16, 1 - d, now); gone(168, 196, 15, SAUL, d); at(lerp(168, 196, f), lerp(178, 254, f * f), 0.4 * f, () => circlet(0, 0, 2)); who(300, 200, 11, now, LAMP, 1 - k); gone(300, 200, 11, LAMP, k); shield(332, 236, 1.5, lerp(0.1, 1.1, k)); spear(352, 254, 70, 1, lerp(0.05, 1.2, k)); veil(0.2 * k);
    },
    house({ now, s }) {
      // 一家人的屋子，四个窗，一盏接一盏灭
      sky(0.95); land(170); mount(200, 176, 270, 262, '#1c2747', PALE); at(200, 214, 0, () => { g.scale(1.5, 1.5); box(-96, -62, 192, 62, '#26345a', STONE, 1, 1.2); for (let r = 0; r < 6; r++) for (let n = 0; n < 12; n++) seg(-96 + n * 17 + (r % 2) * 8, -52 + r * 10, -88 + n * 17 + (r % 2) * 8, -52 + r * 10, STONE, 0.22, 0.7); seg(-101, -62, 101, -62, STONE, 1, 3.4); box(-34, -90, 68, 28, '#2c3a63', STONE, 1, 1.1); seg(-38, -90, 38, -90, STONE, 1, 2.8); });
      [[80, 160, JON, 0.6], [140, 160, SONS, 1.9], [260, 160, SONS, 3.2], [200, 108, SAUL, 4.5]].forEach(([x, y, c, w]) => { const a = 1 - ramp(s, w, w + 1); haze(x, y, 60, 50, 0.9 * a, c); box(x - 11, y - 12, 22, 24, '#0a1022', WOOD, 1, 2); fade(a, () => { box(x - 10, y - 11, 20, 22, `rgba(${c},0.9)`); }); }); { const a = 1 - ramp(s, 5.4, 6.6); box(186, 170, 28, 44, '#0a1022', WOOD, 1, 2); fade(a, () => box(187, 171, 26, 43, 'rgba(255,214,140,0.85)')); haze(200, 200, 60, 50, 0.6 * a); }
    },
    valley({ now, s }) {
      const t = ramp(s, 0, 7.4); day(0.32); land(120); mount(40, 84, 90, 150, '#1c2747', PALE); [[106, 176, 0.42], [214, 214, 0.5], [306, 162, 0.36]].forEach(([x, y, k], n) => { const out = ramp(s, 0.6 + n * 0.7, 2.6 + n * 0.7), into = ramp(s, 4.2 + n * 0.7, 5.6 + n * 0.7); town(x, y, k, now, lerp(0.95 * (1 - out), 0.8, into)); haze(x, y - 16, 110 * k * 2, 50, 0.95 * into, FOE);
        for (let m = 0; m < 11; m++) { const q = cl(ramp(s, 0.4 + n * 0.7, 6 + n * 0.5) * 1.25 - RND[m + n * 20] * 0.25), P = curve([x, y + 6], [x + 50, y + 34], [x + 130, y + 24], [470, y + 30 + m * 2]); const [u, v] = P(q); if (q > 0.01 && q < 0.99) one(u, v + (RND[m + 40] - 0.5) * 14, LAMP, m % 3 ? 4.4 : 3.2, 1, now); }
        for (let m = 0; m < 9; m++) { const q = cl(ramp(s, 1.8 + n * 0.8, 6.2 + n * 0.5) * 1.15 - RND[m + 60 + n * 20] * 0.15), P = curve([-120, y + 40], [0, y + 44], [x - 70, y + 30], [x + (m - 4) * 11, y + 7 + (m % 2) * 7]); const [u, v] = P(q); one(u, v, FOE, 4.6, 1, now); } });
    },
    strip({ now, s }) {
      // 早晨：几圈熄了的光还在坡上；兵器一样样拿到坡下，堆在一起
      const t = ramp(s, 0, 2); day(0.78); haze(420, 90, 210, 120, 1, '255,196,120'); land(150); ridge('#2a3050'); [[312, 0, SAUL, 12], [262, 24, JON, 10], [350, 26, SONS, 10], [302, 48, SONS, 10]].forEach(([x, d, c, r]) => gone(x, h(x) + 8 + d, r, c)); const G = [[shield, 104, 240, 1.7, 0.3], [(x, y, k, rot) => sword(x, y, k, rot + 1.3), 40, 250, 1.4, 0]]; const from = [[300, 122], [270, 150], [340, 140]];
      G.forEach(([f, x, y, k, r], n) => { const q = ramp(s, 1 + n * 1.2, 3 + n * 1.2), u = lerp(from[n][0], x, q), v = lerp(from[n][1], y, q); f(u, v, k, r + (1 - q) * 0.5); if (q > 0 && q < 1) one(u + 18, v - 6, FOE, 6, 1, now); }); { const q = ramp(s, 4.2, 6); kingSpear(lerp(326, 160, q), lerp(150, 256, q), 84, lerp(0.9, 0.5, q)); if (q < 1 && q > 0) one(lerp(340, 178, q), lerp(140, 236, q), FOE, 6, 1, now); }
      for (let n = 0; n < 12; n++) { const x = lerp(-90, 6, t) + RND[n + 800] * 150 + (n > 7 ? 190 : 0), y = n > 7 ? h(x) + 44 + RND[n + 840] * 30 : 172 + RND[n + 820] * 40; one(x, y, FOE, 6, 1, now); }
    },
    news({ now, s }) {
      const t = ramp(s, 0, 4.6), u = ramp(s, 3.8, 6.4); day(0.3); land(140); mount(384, 92, 70, 160, '#1c2747', PALE); const P = curve([372, 170], [320, 240], [250, 254], [170, 238]); road(P, 12, 26, 0.7); S.ph.town(96, 208, 0.74, now, { lit: lerp(0.3, 1, u), gate: lerp(0.3, 1, u) }); S.ph.town(262, 164, 0.3, now, { lit: lerp(0.2, 1, ramp(s, 2.4, 4)), gate: 0.6, seed: 3 }); prints(P, t, FOE, 1.1, 0.05); for (let n = 0; n < 5; n++) { const [x, y] = P(cl(t - n * 0.05)); one(x, y - 4, FOE, 6, 1, now); } { const [x, y] = P(t); at(x + 12, y + 6, -0.3, () => kingSpear(0, 0, 48, 0)); }
      box(20, 238, 60, 12, '#5a4a52', STONE, 1, 1.2); idol(50, 238, 1.3, 0); for (const x of [16, 84]) S.fire(x, 240, 0.5, now + x, 0.3 + 0.7 * u); folks(pts(14, 120, 256, 60, 7, 3), now, { r: 5, c: FOE, a: lerp(0.5, 1, u) }); words(166, 226, 60, 214, FOE, now, u, 12, 18); 
    },
    temple({ now, s }) {
      // 只画大衮的庙和放进去的兵器；头颅的事经文写了，画面不画
      const t = ramp(s, 0.2, 4), k = ramp(s, 4.4, 7); S.ph.hall(now, { day: lerp(0.8, 0.15, k), seat: 0 }); box(156, 192, 78, 16, '#6a5a60', STONE, 1, 1.4); S.ph.dagon(195, 192, 1.05); S.ph.censer(256, 214, now, 0.9); const X = lerp(200, 0, t); fade(cl(s * 2), () => { kingSpear(60 + X, 232, 116, lerp(0.3, 0.06, t)); shield(100 + X, 222, 1.7, 0.1); sword(18 + X, 230, 1.5, 0.2); }); for (const [a, b] of [[34, 248], [84, 252], [124, 246]]) one(a + X, b, FOE, 7, lerp(1, 0.6, k), now); veil(0.36 * k);
    },
    heard({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.4, 6.6); S.gateway(now, { lit: 0.5 }); const m = lerp(-40, 142, t); prints((q) => [lerp(-60, m - 8, q), 252], t, LAMP, 1.4, 0.08); who(m, 236, 10, now); words(m + 12, 230, 236, 206, LAMP, now, ramp(s, 2.2, 3.2) * (1 - ramp(s, 6.4, 7.4) * 0.6), 13, 16);
      [[186, 204], [212, 200], [236, 208], [262, 204], [198, 222], [228, 226], [256, 224], [288, 220], [318, 232], [276, 244], [346, 222], [306, 252]].forEach(([x, y], n) => { const a = ramp(k, n * 0.06, n * 0.06 + 0.2); who(x, lerp(184, y, a), 7.4, now, LAMP, a); if (n % 3 === 1) spear(x + 10, y + 12, 52, a); if (n % 3 === 2) lamp(x + 12, y + 14, now + n, a, 0.6); });
    },
    carry({ now, s }) {
      // 夜里过约旦河往东走：四点微光，各有两盏灯护着
      const t = ramp(s, 0, 7.6); sky(1); K.moon(68, 40, 0.8, 0); land(146); mount(-20, 92, 90, 176, '#1c2747', PALE); jordan(196, 150, now, 34); town(336, 160, 0.46, now, 0.5); const P = curve([-40, 236], [110, 266], [250, 262], [330, 176]); road(P, 28, 14, 0.5); prints(P, lerp(0.3, 0.98, t), LAMP, 1, 0.035);
      [SAUL, JON, SONS, SONS].forEach((c, n) => { const q = lerp(0.36, 0.95, t) - n * 0.135, [x, y] = P(q), z = lerp(1.1, 0.6, q); haze(x, y - 6, 46 * z, 34 * z, 0.9, c); light(x, y - 8 * z, 5 * z, c, 0.65); for (const e of [-1, 1]) { one(x + e * 19 * z, y - 2, LAMP, 5.6 * z, 1, now); lamp(x + e * 19 * z, y + 14 * z, now + n + e, 1, 0.5 * z); } });
    },
    oak({ now, s }) {
      const t = ramp(s, 0.4, 3.2), k = ramp(s, 3.2, 6.4); day(0.22); land(160); town(44, 164, 0.5, now, 0.35); oak(236, 224, 1.75, now); const X = 150, Y = 238; ell(X, Y, 40, 10); fill('#070a16'); ink(EARTH, 1, 1.5); g.save(); g.beginPath(); g.rect(X - 60, -200, 120, Y + 200); g.ellipse(X, Y, 40, 10, 0, 0, Math.PI); g.clip(); if (k < 0.9) fade(1 - ramp(k, 0.5, 0.9), () => { const y = lerp(196, 256, t); haze(X, y - 14, 44, 34, 0.7, SAUL); jar(X, y, 36, 1); }); g.restore();
      for (let n = 0; n < 12; n++) { const a = cl(k * 12 - n), row = n < 6 ? 0 : n < 10 ? 1 : 2, x = X - 38 + (n < 6 ? n * 15 : n < 10 ? 8 + (n - 6) * 15 : 22 + (n - 10) * 16), y = Y + 2 - row * 9 - (1 - a) * 14; if (a > 0.02) fade(a, () => { ell(x, y, 9, 6); fill(n % 2 ? '#46506c' : '#565e78'); ink(STONE, 1, 1.1); }); } for (const [x, y] of [[78, 226], [92, 250], [212, 252], [300, 246], [326, 232], [356, 246]]) one(x, y, LAMP, 6.6, 0.85, now);
    },
    fast({ now, s }) {
      // 七个日头过去，碗一直是空的
      const T = cl((s - 0.2) / 7) * 7, q = T >= 7 ? 1 : T % 1; day(0.12 + 0.34 * Math.sin(Math.PI * q)); land(164); if (T < 7) { const x = lerp(20, 380, q), y = 96 - Math.sin(Math.PI * q) * 60; haze(x, y, 44, 40, 1); ell(x, y, 11, 11); fill('#ffd692'); } oak(200, 206, 1.3, now); for (let n = 0; n < 7; n++) { const a = cl(T - n), x = 74 + n * 42; bowl(x, 250, 1.05, 0); ell(x, 242, 12, 3.4); fill('#120f18'); ink('240,196,140', 1, 1.1); if (a > 0) { haze(x, 268, 20, 12, a); ell(x, 266, 3.6, 3.6); fill(`rgba(255,226,158,${a})`); } }
      [[60, 214], [92, 226], [124, 212], [148, 230], [252, 230], [278, 212], [308, 226], [340, 214]].forEach(([x, y]) => one(x, y, LAMP, 6.4, lerp(0.95, 0.5, T / 7), now));
    },
    word({ now, s }) {
      // 话从上面落下来，落在一条弯弯的土路上；他从旁边走开了
      const t = ramp(s, 0.2, 3.4), k = ramp(s, 2.8, 7.2); sky(1); land(150); above(150, 0.9 * t, now); const G = curve([84, 330], [60, 232], [262, 214], [208, 151]), D = curve([118, 252], [150, 220], [250, 236], [356, 250]); fade(t, () => { const A = [], B = []; for (let m = 0; m <= 24; m++) { const [x, y] = G(m / 24), w = lerp(40, 4, (m / 24) ** 0.6); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#5c4e46'); path(A); ink('206,170,130', 0.7, 1.2); path(B); ink('206,170,130', 0.7, 1.2); for (let n = 0; n < 26; n++) { const q = RND[n + 200], [x, y] = G(q), w = lerp(40, 4, q ** 0.6); ell(x + (RND[n + 240] - 0.5) * w * 1.4, y, lerp(3, 1, q), lerp(1.4, 0.6, q)); fill('rgba(206,170,130,0.45)'); } }); for (let n = 0; n < 30; n++) { const q = (now * 0.12 + RND[n + 10]) % 1, [x, y] = G(RND[n + 50]); ell(lerp(150 + (RND[n + 90] - 0.5) * 90, x, q), lerp(-60, y, q), 2, 2); fill(`rgba(255,232,170,${t * Math.sin(Math.PI * q)})`); }
      prints(D, k, SAUL, 1.4, 0.05); const [x, y] = D(k); haze(380, 230, 130, 90, 0.8 * k, '14,14,30'); saul(x, y - 10, 13, now, { a: lerp(1, 0.6, k) });
    },
    medium({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(0.7); land(168); mount(286, 88, 130, 214, '#241f38', EARTH); S.house(276, 216, 1.15, now, { lit: 0.35 }); haze(276, 200, 70, 60, 0.6 + 0.2 * Math.sin(now), '120,170,160'); smoke(300, 168, 80, now, 0.55, 0.8); jar(334, 222, 22, 0.8); jar(352, 226, 16, 0.8); const P = curve([-20, 236], [70, 262], [170, 258], [244, 230]); prints(P, t, SAUL, 1.3, 0.05); const [x, y] = P(t); saul(x, y - 8, 12.5, now, { a: 0.75, king: 0 }); village(64, 176, 0.32, 0.12, now, 0.4); veil(0.14);
    },
    unasked({ now, s }) {
      // 上面的光一直在，席子空着，没有人来问
      const t = ramp(s, 0, 5.8); sky(1); land(164); above(118, 0.95, now); haze(118, 214, 110, 70, 0.9); mat(118, 248, 104); S.stoneAltar(62, 224, 0.7, now, { fire: 0.7, smoke: 0.5 }); S.quad([[128, 226], [134, 206], [178, 206], [172, 226]], '#5a4a34', '214,176,130', 1, 1.2); at(153, 215, 0.1, () => { g.scale(1, 0.8); S.ephod(0, -13, 0.52, 0, 1); }); const P = curve([210, 262], [270, 262], [330, 230], [398, 190]); prints(P, t, SAUL, 1.3, 0.06); const [x, y] = P(t * 0.86); saul(x, y - 10, lerp(13, 9, t), now, { a: lerp(0.95, 0.55, t) });
    },
    turned({ now, s }) {
      const d = ramp(s, 0.2, 2), t = ramp(s, 2.2, 5.6), k = ramp(s, 5.2, 7.2); sky(1); land(168); mount(66, 118, 100, 212, '#1c2747', PALE); above(lerp(76, 312, t), 0.9, now); one(70, 146, SAUL, 12, 1 - d, now); gone(70, 146, 12, SAUL, d); S.hebron(316, 176, 0.42, now, { lit: lerp(0.4, 1, k), gate: 0.8 }); const x = lerp(70, 308, t), y = lerp(134, 196, t) - Math.sin(Math.PI * t) * 92; if (k < 0.5) circlet(x, y, 1.9, 1 - ramp(k, 0, 0.5)); if (t > 0 && t < 1) for (let n = 1; n < 10; n++) { const q = cl(t - n * 0.025); ell(lerp(70, 308, q), lerp(130, 192, q) - Math.sin(Math.PI * q) * 92, 2, 2); fill(`rgba(255,232,170,${0.8 - n * 0.07})`); } dav(308, 216, lerp(12, 15, k), now, { crown: k }); folks(pts(16, 306, 250, 80, 10, 5), now, { r: 5, a: lerp(0.4, 1, k) }); for (const [u, v] of [[218, 240], [236, 250]]) S.sheep(u, v, 0.7, now, 0);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
