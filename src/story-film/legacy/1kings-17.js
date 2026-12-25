// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《列王纪上》第 17 章故事版的画面：以利亚说不会下雨，乌鸦送饼，寡妇的面和油用不完，孩子又活了。
// 光：以利亚 = 金，亚哈 = 紫加窄金额带，寡妇 = 淡粉，她的儿子 = 一盏暖白的小光。上帝不画样子，只有从上面来的金光。死只画灭掉的光。
//
// ── 以利亚、以利沙的共用件：prophets(K)，《列王纪上》12–22 章与《列王纪下》都从这一章 import ──
// const S = prophets(K)；S 里有 2samuel-1.js 的 kingdom(K) 全部零件，再加 exodus-32.js 的 sinai、trail、calf、plinth、cloud、pot、basket、shrub、tongue、sun，以及：
//   S.eli(x, y, r, now, a) / S.elisha(…)      以利亚（金）/ 以利沙（嫩绿）；S.king(x, y, r, now, 颜色, a) 戴窄金额带的王或王后（颜色用下面 export 的）
//   S.mantle(x, y, k)                          以利亚的毛外衣，平铺在地上。中间在 (x, y)，k=1 宽约 104；永远平放，不披在光上
//   S.mantleOn(x, y, k)                        外衣搭在一块石头上。石头脚在 (x, y)，k=1 宽约 96、高约 52
//   S.raven(x, y, k, t, dir, load)             飞着的乌鸦，嘴里叼 load：'bread' 饼、'meat' 肉、不给就是空的
//   S.samaria(x, y, k, now, { lit, ivory, wall })   撒玛利亚：宽圆的山，方石墙，山上是镶象牙的王宫。山脚中间在 (x, y)，k=1 宽 400、高 150
//   S.ivoryHall(now, { win, view, lit })       象牙宫的屋里，地面 206；S.couch(x, y, k) 镶象牙的榻，侧面看，底边中间在 (x, y)，宽 120
//   S.cherith(now, { flow, dayK })             基立溪的山沟，整幕；flow 1 有水 → 0 干了
//   S.coast(now, y)                            腓尼基海岸：y 是陆地边，上面是海；S.zarephath(x, y, k, now, lit) 海边的石头城
//   S.flourJar(x, y, k, level) / S.cruse(x, y, k, level)   剖开看得见面粉的瓮 / 看得见油的瓶，底在 (x, y)，k=1 高 100 / 70
//   S.section(now, { lamp, up })               寡妇家的剖面，整幕：楼下地面 236，楼上地面 132；S.STAIR(t) 外面楼梯，t 0 楼下 → 1 楼上
//   S.hut(now, 暖) 泥墙小屋里，整幕，地面 212；S.window(x, y, 窗外) 小窗；S.hearth(x, y, k, now, a) 石圈里的火；S.cakeOn(x, y, 宽, a, done) 一张圆饼
//   S.carmel(now, { y, k, green })             迦密山远景：左边是海，长长的山脊。山顶大约在 (214, y - 92k)
//   S.crag(now, { shake, lit, tint })          何烈山的洞口近景，整幕：洞口 x 142–258、y 112–222，前面的石台 222。远看的何烈山用 S.sinai
//   S.chariot(x, y, k, now, { dir, run, c, a, horses })     马车，轮子着地处在 (x, y)，k=1 连马宽约 150；run 0 站着、1 跑
//   S.stillHorse(x, y, k, coat, a)             站着的马，头朝右
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { EARTH, FOE, STONE, WOOD, kingdom } from './2samuel-1.js';
import { calfProps } from './exodus-32.js';

export { EARTH, FOE, STONE, WOOD };
export const AHAB = '186,140,238', JEZEBEL = '240,112,172', OBADIAH = '110,206,206', WIDOW = '250,208,216', BOY = '255,240,214', ELISHA = '150,230,150', BAAL = '226,104,80';
export const REHOBOAM = '170,160,244', JEROBOAM = '244,156,88', NABOTH = '206,214,110', BENHADAD = '236,96,72', JEHOSHAPHAT = '120,172,255', MICAIAH = '255,236,190';
export const IVORY = '246,236,212', BRONZE = '222,160,92', HAIR = '214,160,108';
const RND = (() => { const r = seeded(17017); return Array.from({ length: 1600 }, () => r()); })();

export function prophets(K) {
  const { g, at, ell, fill, horse, ink, light, path, ring, seg, sky, spokes } = K;
  const S = kingdom(K), C = calfProps(K), { box, crown, day, fade, haze, land, one, quad, rock, shape, who } = S;
  const eli = (x, y, r, now, a = 1) => { haze(x, y, r * 7, r * 6, 0.55 * a); one(x, y, GOLD, r, a, now); };
  const elisha = (x, y, r, now, a = 1) => who(x, y, r, now, ELISHA, a);
  const king = (x, y, r, now, c = AHAB, a = 1) => { who(x, y, r, now, c, a); crown(x, y - r * 1.2, r / 8.5, a); };

  // ── 外衣 ──
  const HEM = [[-50, 8], [-40, -13], [-14, -16], [16, -14], [44, -15], [54, 4], [40, 15], [12, 13], [-18, 17]];
  const furs = (n, x0, x1, y0, y1, seed) => { for (let m = 0; m < n; m++) { const x = lerp(x0, x1, RND[m + seed]), y = lerp(y0, y1, RND[m + seed + 90]); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y + 3, x - 1 + RND[m + seed + 50] * 4, y + 6); ink(HAIR, 0.3 + 0.5 * RND[m + seed + 30], 0.9); } };
  const mantle = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); path(HEM.map(([u, v]) => [u + 2, v + 4])); g.closePath(); fill('rgba(4,6,16,0.6)'); path(HEM); g.closePath(); fill('#5c432f'); ink('240,196,144', 1, 1.5); g.save(); path(HEM); g.closePath(); g.clip(); furs(80, -52, 52, -18, 14, 10); for (const [a, b, c, d] of [[-30, -14, -24, 15], [2, -15, 8, 13], [30, -14, 30, 14]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 6, (b + d) / 2, c, d); ink('48,30,20', 0.8, 1.4); } g.restore(); for (let n = 0; n < 24; n++) { const t = n / 23, X = lerp(-46, 48, t), Y = 13 + Math.sin(t * 9) * 2.5; seg(X, Y, X + (RND[n + 300] - 0.5) * 5, Y + 6 + RND[n + 330] * 4, HAIR, 0.9, 1); } }));
  const boulder = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const P = () => { path([[-62, 3], [-66, -14], [-54, -34], [-30, -39], [-10, -46], [22, -42], [46, -45], [62, -30], [58, -14], [66, 3]]); g.closePath(); }; P(); fill('#4d5573'); ink(STONE, 1, 1.5); for (const [a, b, c, d] of [[-36, -24, -42, -8], [38, -22, 40, -6], [-44, -4, -30, -2], [30, -5, 44, -3]]) seg(a, b, c, d, STONE, 0.4, 0.9); });
  const mantleOn = (x, y, k) => { boulder(x, y, k); at(x, y, 0, () => { g.scale(k, k); const P = () => { path([[-26, -39], [-10, -47], [22, -44], [46, -47], [64, -32], [61, -14], [70, 4], [86, 11], [62, 15], [40, 9], [30, -10], [12, -20], [-4, -17], [-20, -25]]); g.closePath(); }; P(); fill('#5c432f'); ink('240,196,144', 1, 1.5); g.save(); P(); g.clip(); furs(110, -26, 84, -48, 12, 700); for (const [a, b, d] of [[2, 0, -18], [22, 26, -10], [40, 54, 12]]) { g.beginPath(); g.moveTo(a, -46); g.quadraticCurveTo(a + 8, -24, b, d); ink('48,30,20', 0.8, 1.4); } g.restore(); }); };

  // ── 乌鸦 ──
  const raven = (x, y, k, t, dir = 1, load = '') => at(x, y, 0, () => {
    g.scale(k * dir, k); const w = Math.sin(t), c = '#2c3460', q = '206,218,252';
    const wing = (o, back) => { const v = -w * 26 + 2; shape([[8 + o, -5], [4 + o, v * 0.7 - 6, -8 + o, v * 1.25 - 6], [-17 + o, v * 1.25 - 3], [-15 + o, v + 1], [-24 + o, v * 1.05 + 1], [-20 + o, v * 0.75 + 4], [-28 + o, v * 0.75 + 6], [-20 + o, v * 0.4 + 7], [-24 + o, v * 0.35 + 11], [-10 + o, 7, 2 + o, 4]]); g.closePath(); fill(back ? '#12162c' : c); ink(q, back ? 0.6 : 1, 1.1); if (!back) for (let n = 0; n < 4; n++) seg(-6 - n * 3.6, 0, -12 - n * 4, v * 0.7 + 2 + n, q, 0.45, 0.8); };
    wing(6, 1); shape([[22, -6], [16, -14, 7, -9], [-6, -9, -18, -2], [-36, -2], [-33, 4], [-37, 9], [-18, 8], [0, 17, 13, 7], [20, 3, 22, -1]]); g.closePath(); fill(c); ink(q, 1, 1.2); shape([[21, -6], [30, -5, 34, 0], [27, 0, 21, 0]]); g.closePath(); fill('#3a3f5e'); ink(q, 1, 1); ell(16.5, -4.4, 1.1, 1.1); fill('rgb(236,240,255)'); wing(0, 0);
    if (load === 'bread') { ell(37, 4, 11, 6, 0.15); fill('#c79a58'); ink('255,232,180', 1, 1.2); for (const [a, b] of [[31, 3], [37, 6], [42, 3], [37, 1]]) { ell(a, b, 1.1, 0.8); fill('#8a6232'); } } else if (load === 'meat') { shape([[29, 0], [34, -4, 42, 0], [49, 5, 43, 11], [35, 14, 29, 8], [26, 4, 29, 0]]); g.closePath(); fill('#a8615a'); ink('250,206,190', 1, 1.2); shape([[32, 3], [38, 3, 43, 8]]); ink('250,226,210', 0.8, 1.4); }
  });

  // ── 撒玛利亚与象牙宫 ──
  const ashlar = (x0, x1, y, rows, h, seed = 0, w0 = 2.4) => { for (let r = 0; r < rows; r++) for (let q = x0, n = 0; q < x1; n++) { const w = Math.min(x1 - q, h * (w0 + ((n * 3 + r + seed) % 3) * 0.35)); box(q, y - h * (r + 1), Math.max(0.4, w), h, (n + r) % 2 ? '#525a78' : '#5b6482', IVORY, 0.55, 0.7); q += w; } };
  /** 象牙小片：一扇张开的棕叶。中间在 (x, y)，w 宽 h 高 */
  const inlay = (x, y, w, h) => { box(x - w / 2, y - h / 2, w, h, '#a2967e', IVORY, 0.8, 1); for (let n = -2; n <= 2; n++) { shape([[x, y + h * 0.36], [x + n * w * 0.1, y - h * 0.05, x + n * w * 0.19, y - h * (0.34 - Math.abs(n) * 0.09)]]); ink('112,84,52', 0.95, Math.max(0.7, w * 0.055)); } seg(x - w * 0.3, y + h * 0.38, x + w * 0.3, y + h * 0.38, '112,84,52', 0.9, 0.9); };
  const samaria = (x, y, k, now, { lit = 0.7, ivory = 1, wall = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -110, 180, 80, 0.5 * lit); shape([[-206, 5], [-160, -8, -132, -46], [-108, -82, -84, -84], [84, -84], [110, -82, 134, -46], [160, -8, 206, 5]]); g.closePath(); fill('#223050'); ink(PALE, 0.7, 1.2);
    for (let r = 0; r < 4; r++) { const v = -12 - r * 17, w = 176 - r * 21; shape([[-w, v + 6], [0, v + 10, w, v + 6]]); ink('176,196,170', 0.35, 1); for (let n = 0; n < 11; n++) { const u = lerp(-w + 12, w - 12, (n + RND[n + r * 13] * 0.6) / 10.6); ell(u, v + 1, 5.5, 4.2); fill('#24523f'); ink('142,202,166', 0.7, 0.7); } }
    for (const [a, b, w, h] of [[-72, 0, 22, 16], [-50, -2, 20, 20], [74, 0, 20, 17], [52, -3, 22, 22]]) { box(a - w / 2, -92 + b - h, w, h, '#2a3860', PALE, 0.7, 1); seg(a - w / 2, -92 + b - h, a + w / 2, -92 + b - h, STONE, 0.9, 1.5); box(a - 3, -92 + b - h + 5, 5, 6, `rgba(255,206,122,${lit})`); }
    fade(ivory, () => { ashlar(-50, 46, -88, 5, 8.4); seg(-50, -130.6, 46, -130.6, IVORY, 1, 1.8); ashlar(0, 46, -130, 3, 7.4, 4); seg(0, -152.6, 46, -152.6, IVORY, 1, 1.8); for (let n = 0; n < 9; n++) box(-46 + n * 11, -127, 3.2, 3.2, '#7a5a3a', WOOD, 0.9, 0.7); for (const u of [-30, -15, 15, 30]) inlay(u, -112, 9, 15); box(-6, -114, 12, 26, `rgba(255,216,150,${0.35 + 0.6 * lit})`, WOOD, 1, 1.2); for (const u of [13, 32]) box(u - 3.5, -146, 7, 10, `rgba(255,222,160,${0.2 + 0.75 * lit})`, IVORY, 1, 1.4); });
    if (wall > 0.01) fade(wall, () => { ashlar(-104, -13, -80, 2, 7.6); ashlar(13, 104, -80, 2, 7.6, 2); for (const e of [-106, -13, 13, 106]) { ashlar(e - 8, e + 8, -78, 3, 7.2, 1); seg(e - 8, -100, e + 8, -100, IVORY, 1, 1.6); } box(-6, -96, 12, 16, `rgba(255,206,122,${0.4 + 0.5 * lit})`); });
  });
  const ivoryHall = (now, { win = null, view = null, lit = 1 } = {}) => {
    g.fillStyle = '#2a2f4a'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) box(L + n * 54 + (r % 2) * 27, 60 + r * 16.2, 54, 16.2, null, IVORY, 0.13, 0.8);
    for (let n = 0; n < 34; n++) inlay(L + 18 + n * 37 + (n % 2) * 5, 42, n % 2 ? 18 : 26, 30); box(L, 18, R - L, 8, '#7a5a3a', WOOD, 1, 1.2); box(L, 58, R - L, 6, '#7a5a3a', WOOD, 1, 1.2); for (let n = 0; n < 27; n++) { ell(L + n * 47, 10, 7, 7); fill('#5a3f2a'); ink(WOOD, 1, 1.1); }
    g.fillStyle = '#322a3e'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, IVORY, 0.8, 1.3); for (let n = 1; n < 8; n++) seg(L, 206 + n * (5 + n), R, 206 + n * (5 + n), IVORY, 0.13, 0.7); haze(200, 120, 300, 120, 0.35 * lit);
    if (win !== null) { g.save(); g.beginPath(); g.rect(win - 28, 78, 56, 62); fill('#0a1022'); g.clip(); view?.(); g.restore(); box(win - 28, 78, 56, 62, null, IVORY, 1, 3.4); box(win - 35, 139, 70, 7, '#cfc3a8', IVORY, 1, 1); }
  };
  const couch = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-52, 46]) { shape([[e, -20], [e + 1, -8, e - 2, 0], [e + 7, 0], [e + 6, -8, e + 8, -20]]); g.closePath(); fill('#b5a98f'); ink(IVORY, 1, 1); } box(-58, -32, 116, 13, '#6a4a30', WOOD, 1, 1.2); for (let n = 0; n < 9; n++) inlay(-49 + n * 12.3, -25.5, 10, 10); shape([[-56, -32], [-60, -44, -48, -42], [0, -40, 54, -41], [60, -38, 57, -32]]); g.closePath(); fill('#5c3f78'); ink('206,176,240', 1, 1.2); shape([[46, -40], [50, -50, 62, -52], [67, -46, 60, -32], [52, -34]]); g.closePath(); fill('#6a4a30'); ink(WOOD, 1, 1.3); });

  // ── 基立溪 ──
  const BROOK = (q) => [200 + Math.sin(q * 5.4) * 46 * (0.35 + q * 0.75) - 4, lerp(140, 312, q)];
  const cherith = (now, { flow = 1, dayK = 0.4 } = {}) => {
    day(dayK); land(128); const wall = (e) => { const X = (u) => 200 + e * u; rock([[X(620), 330], [X(620), 0], [X(300), 8], [X(214), 26], [X(170), 20], [X(134), 66], [X(100), 82], [X(84), 120], [X(52), 138], [X(66), 168], [X(104), 196], [X(136), 238], [X(190), 330]], { c: e < 0 ? '#38304a' : '#3e3450', line: EARTH, n: 26, seed: e < 0 ? 0 : 40 }); for (let n = 0; n < 6; n++) { const v = 52 + n * 24; g.beginPath(); for (let m = 0; m <= 12; m++) { const u = lerp(118 + Math.abs(n - 2) * 12 + n * 4, 520, m / 12); g.lineTo(X(u), v + Math.sin(m * 1.3 + n) * 3 + m * 1.2); } ink(EARTH, 0.24, 1); } };
    const strip = (w0, w1, c, line, a) => { const A = [], B = []; for (let n = 0; n <= 34; n++) { const [x, y] = BROOK(n / 34), w = lerp(w0, w1, n / 34) * (1 + 0.12 * Math.sin(n * 1.1)); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.slice().reverse()]); g.closePath(); fill(c); path(A); ink(line, a, 1.2); path(B); ink(line, a, 1.2); };
    g.fillStyle = '#3a3040'; g.fillRect(L, 138, R - L, 400); wall(-1); wall(1); strip(20, 52, '#4c3e46', EARTH, 0.7);
    if (flow > 0.02) { strip(12 * flow, 38 * flow, '#2a5e8c', LAMP, 0.95); for (let n = 0; n < 26; n++) { const q = (((n / 26 + now * 0.05) % 1) + 1) % 1, [x, y] = BROOK(q), w = lerp(12, 38, q) * flow, u = (RND[n + 420] - 0.5) * 1.1 * w; shape([[x + u - w * 0.3, y], [x + u, y - 2.4, x + u + w * 0.3, y]]); ink(LAMP, 0.75 * Math.sin(Math.PI * q) + 0.1, 1); } }
    if (flow < 0.6) fade(1 - flow / 0.6, () => { for (let n = 0; n < 30; n++) { const q = 0.06 + 0.92 * (n / 30), [x, y] = BROOK(q), w = lerp(12, 38, q), u = (RND[n + 460] - 0.5) * 1.6 * w; path([[x + u - w * 0.34, y + 2], [x + u - w * 0.06, y - 3], [x + u + w * 0.1, y + 2], [x + u + w * 0.4, y - 1]]); ink('24,18,28', 1, 1.5); if (n % 3 === 0) seg(x + u - w * 0.06, y - 3, x + u - w * 0.02, y - 8, '24,18,28', 1, 1.2); } });
    for (let n = 0; n < 20; n++) { const q = 0.08 + 0.9 * (n / 20), [x, y] = BROOK(q), e = n % 2 ? 1 : -1, w = lerp(24, 60, q), r = lerp(3, 9, q) * (0.7 + RND[n + 500] * 0.6); shape([[x + e * w - r, y + 3], [x + e * w - r, y - r * 0.8, x + e * w, y - r], [x + e * w + r * 1.1, y - r * 0.7, x + e * w + r, y + 3]]); g.closePath(); fill('#565064'); ink(STONE, 0.8, 1); }
  };

  // ── 腓尼基海岸、寡妇家 ──
  const coast = (now, y = 170) => { g.fillStyle = '#1d4a74'; g.fillRect(L, y - 46, R - L, 60); seg(L, y - 46, R, y - 46, LAMP, 0.8, 1.1); for (let n = 0; n < 44; n++) { const v = y - 43 + (n % 8) * 5.4, x = L + RND[n + 540] * (R - L) + Math.sin(now * 0.5 + n) * 6, w = 8 + (n % 8) * 2.6; shape([[x - w, v], [x, v - 2, x + w, v]]); ink(LAMP, 0.36, 0.9); } const P = []; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.021) * 3.4 + Math.sin(x * 0.05) * 1.6]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#3a3244'); path(P); ink('250,232,196', 0.95, 1.8); for (let n = 1; n < 7; n++) { path(P.map(([a, b]) => [a, b + n * (7 + n * 2)])); ink(EARTH, 0.13, 0.8); } };
  const zarephath = (x, y, k, now, lit = 0.7) => S.town(x, y, k, now, lit);
  const JAR = () => { shape([[-22, -98], [22, -98], [20, -86], [46, -74, 42, -42], [38, -10, 20, 0], [-20, 0], [-38, -10, -42, -42], [-46, -74, -20, -86]]); g.closePath(); };
  const flourJar = (x, y, k, level = 0.2) => at(x, y, 0, () => { g.scale(k, k); JAR(); fill('#6d4433'); ink('244,190,150', 1, 2); for (const v of [-80, -76]) seg(-27, v, 27, v, '244,190,150', 0.6, 1); g.save(); shape([[-24, -70], [-34, -52, -31, -36], [-27, -12, -16, -7], [16, -7], [27, -12, 31, -36], [34, -52, 24, -70], [0, -75, -24, -70]]); g.closePath(); fill('#140f1c'); ink('244,190,150', 0.9, 1.2); g.clip(); const v = lerp(-7, -68, level); shape([[-44, 4], [-44, v + 5], [-20, v + 3, -6, v - 5], [4, v - 7, 14, v], [28, v + 5, 44, v + 4], [44, 4]]); g.closePath(); fill('#e9dfc8'); ink('255,250,236', 1, 1.2); for (let n = 0; n < 40; n++) { const q = lerp(v + 6, -8, RND[n + 640]); ell(lerp(-30, 30, RND[n + 600]), q, 1, 0.8); fill('rgba(170,146,112,0.8)'); } g.restore(); });
  const cruse = (x, y, k, level = 0.2) => at(x, y, 0, () => { g.scale(k, k); shape([[-6, -68], [6, -68], [5, -48], [28, -40, 26, -20], [24, -2, 10, 0], [-10, 0], [-24, -2, -26, -20], [-28, -40, -5, -48]]); g.closePath(); fill('#7c5236'); ink('250,206,160', 1, 2); shape([[5, -62], [24, -64, 20, -42]]); ink('250,206,160', 1, 3); g.save(); shape([[-10, -38], [-20, -32, -19, -19], [-17, -6, -8, -5], [8, -5], [17, -6, 19, -19], [20, -32, 10, -38], [0, -42, -10, -38]]); g.closePath(); fill('#140f1c'); ink('250,206,160', 0.9, 1.1); g.clip(); const v = lerp(-5, -35, level); box(-24, v, 48, 40, '#d9a13a'); ell(0, v, 20, 2.6); fill('#ffe08a'); g.restore(); });
  const STAIR = (t) => { const n = cl(t); return [lerp(70, 158, n), lerp(236, 132, n)]; };
  const section = (now, { lamp = 1, up = 1, dayK = 0.2 } = {}) => {
    day(dayK); land(150); g.fillStyle = '#2c2838'; g.fillRect(L, 236, R - L, 500); seg(L, 236, R, 236, EARTH, 0.9, 1.4); for (let n = 1; n < 6; n++) seg(L, 236 + n * (6 + n), R, 236 + n * (6 + n), EARTH, 0.16, 0.8);
    for (let n = 0; n < 11; n++) { const [x, y] = STAIR(n / 11); box(x - 4, y - 9.6, 172 - x, 9.6, '#46415a', STONE, 0.9, 1.1); }
    box(158, 142, 214, 94, '#3f3548', '244,190,150', 1, 4); box(210, 44, 162, 88, '#453a4c', '244,190,150', 1, 4); box(150, 131, 230, 11, '#7a5a3a', WOOD, 1, 1.4); for (let n = 0; n < 11; n++) { ell(162 + n * 20.6, 137, 4, 4); fill('#4a3424'); ink(WOOD, 1, 0.8); } box(202, 34, 178, 10, '#7a5a3a', WOOD, 1, 1.4);
    haze(290, 196, 110, 60, 0.6 * lamp); haze(300, 92, 90, 52, 0.75 * up); g.fillStyle = '#5a4a4c'; g.fillRect(160, 229, 210, 7); g.fillRect(212, 126, 158, 6); box(205, 84, 9, 48, '#191d36', WOOD, 1, 1.4); box(154, 178, 9, 58, '#191d36', WOOD, 1, 1.4); box(322, 62, 24, 20, '#0d1430', WOOD, 1, 2.2);
  };

  /** 寡妇家的屋里：泥砖墙，地面 212 */
  const hut = (now, warm = 0.6) => { g.fillStyle = '#33293c'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const x = L + RND[n + 1200] * (R - L), y = 50 + RND[n + 1290] * 156, w = 14 + RND[n + 1380] * 26; shape([[x, y], [x + w * 0.5, y - 3 + RND[n] * 6, x + w, y + 1]]); ink('244,190,150', 0.17, 1); } box(L, 26, R - L, 9, '#6a4a30', WOOD, 1, 1.2); for (let n = 0; n < 24; n++) { ell(L + n * 53, 41, 7, 7); fill('#4a3424'); ink(WOOD, 1, 1); } g.fillStyle = '#2b2434'; g.fillRect(L, 212, R - L, 500); seg(L, 212, R, 212, '244,190,150', 0.8, 1.3); for (let n = 1; n < 7; n++) seg(L, 212 + n * (6 + n), R, 212 + n * (6 + n), '244,190,150', 0.13, 0.8); for (const [x, h, q] of [[-250, 20, 1], [-120, 26, 0], [8, 22, 1], [382, 25, 0], [520, 20, 1], [650, 26, 0]]) { shape([[x - 17, 116], [x - 19, 86, x - 6, 82], [x + 16, 78, x + 17, 116]]); g.closePath(); fill('#181427'); ink('244,190,150', 0.7, 1.2); C.pot(x + (q ? -3 : 3), 115, h, 0.9); } haze(200, 170, 260, 120, warm, '255,190,120'); };
  const window = (x, y, f) => { const P = () => { shape([[x - 19, y + 18], [x - 23, y - 4, x - 16, y - 17], [x, y - 23, 0 + x + 15, y - 18], [x + 23, y - 2, x + 20, y + 17], [x, y + 21, x - 19, y + 18]]); g.closePath(); }; g.save(); P(); g.clip(); f(); g.restore(); P(); ink('110,78,72', 1, 7); P(); ink('244,190,150', 0.8, 1.2); };
  const hearth = (x, y, k, now, a = 1) => { for (let n = 0; n < 7; n++) { const t = Math.PI * (0.02 + n * 0.16); ell(x + Math.cos(t) * 34 * k, y + Math.sin(t) * 11 * k, 9 * k, 6 * k); fill('#4c465c'); ink(STONE, 0.9, 1); } if (a > 0.02) S.fire(x, y + 2, k, now, a); };
  const cakeOn = (x, y, w, a = 1, done = 1) => fade(a, () => { ell(x, y + 2, w, w * 0.38); fill('#7a5230'); ell(x, y, w, w * 0.36); fill(done > 0.5 ? '#cfa060' : '#e6dcc4'); ink('255,236,190', 1, 1.3); for (let n = 0; n < 8; n++) { ell(x + (RND[n + 1100] - 0.5) * w * 1.4, y + (RND[n + 1120] - 0.5) * w * 0.4, 1.4, 1); fill(done > 0.5 ? '#8a6232' : '#c9bb9c'); } });

  // ── 迦密山、何烈山的洞 ──
  const carmel = (now, { y = 206, k = 1, green = 1 } = {}) => { g.fillStyle = '#1d4a74'; g.fillRect(L, y - 34, 560, 260); seg(L, y - 34, 90, y - 34, LAMP, 0.8, 1.1); for (let n = 0; n < 40; n++) { const v = y - 30 + (n % 9) * 8, x = L + RND[n + 760] * 440 + Math.sin(now * 0.5 + n) * 6, w = 9 + (n % 9) * 2; shape([[x - w, v], [x, v - 2.4, x + w, v]]); ink(LAMP, 0.4, 0.9); }
    const P = [[44, y + 10], [66, y - 6 * k], [80, y - 40 * k], [98, y - 62 * k], [118, y - 70 * k], [140, y - 84 * k], [190, y - 91 * k], [240, y - 92 * k], [300, y - 78 * k], [380, y - 70 * k], [480, y - 56 * k], [620, y - 40 * k], [R, y - 30 * k]]; const Q = () => { g.beginPath(); g.moveTo(...P[0]); for (let n = 1; n < P.length - 1; n++) g.quadraticCurveTo(...P[n], (P[n][0] + P[n + 1][0]) / 2, (P[n][1] + P[n + 1][1]) / 2); g.lineTo(...P.at(-1)); }; Q(); g.lineTo(R, 700); g.lineTo(-120, 700); g.quadraticCurveTo(30, y + 40, 44, y + 10); g.closePath(); fill(green > 0.5 ? '#25423f' : '#433a3e'); Q(); ink(green > 0.5 ? '160,206,170' : EARTH, 1, 1.6);
    for (let n = 0; n < 90; n++) { const u = RND[n + 800], v = RND[n + 900], x = lerp(104 - v * 50, R, u ** 1.4), top = y - 84 * k + Math.max(0, x - 260) * 0.12 * k + Math.max(0, 170 - x) * 0.4 * k, yy = lerp(top + 14, y + 74, v), r = 3 + v * 3.4; ell(x, yy, r * 1.4, r); fill(green > 0.5 ? '#2f5c4a' : '#5a4a44'); ink(green > 0.5 ? '150,206,166' : EARTH, 0.5, 0.7); } };
  const MOUTH = [[142, 222], [134, 200], [146, 180], [139, 158], [160, 146], [166, 124], [190, 126], [204, 110], [222, 118], [230, 138], [250, 142], [246, 168], [262, 184], [255, 204], [260, 222]];
  const crag = (now, { shake = 0, lit = 0, tint = 0 } = {}) => {
    const d = (n) => Math.sin(now * 31 + n * 2.1) * 3.4 * shake; g.fillStyle = tint > 0.5 ? '#4a3038' : '#2f2b42'; g.fillRect(L, -400, R - L, 1100);
    for (let r = 0; r < 9; r++) for (let n = 0; n < 17; n++) { const x = L + n * 78 + (r % 2) * 36 + (RND[r * 17 + n] - 0.5) * 30 + d(n + r), y = -150 + r * 46 + (RND[r * 17 + n + 160] - 0.5) * 18, w = 74 + RND[r * 17 + n + 320] * 26, h = 46; path([[x, y + 4], [x + w * 0.3, y - 5], [x + w * 0.76, y], [x + w, y + 12], [x + w * 0.95, y + h * 0.8], [x + w * 0.5, y + h], [x + w * 0.05, y + h * 0.86]]); g.closePath(); fill(tint > 0.5 ? ['#553842', '#4e343e', '#5d3d44'][(n + r) % 3] : ['#363250', '#322e48', '#3c3654'][(n + r) % 3]); ink(EARTH, 0.32, 1); if (n % 3 === 0) path([[x + w * 0.3, y + 4], [x + w * 0.38, y + h * 0.5], [x + w * 0.3, y + h * 0.8]]), ink(EARTH, 0.24, 0.9); }
    const X = d(1); path(MOUTH.map(([a, b]) => [a + X, b])); g.closePath(); fill('#080a16'); ink('246,214,170', 1, 2.2); if (lit > 0.01) { g.save(); path(MOUTH.map(([a, b]) => [a + X, b])); g.closePath(); g.clip(); haze(200, 196, 84, 70, lit); g.restore(); }
    path([[L, 226], [60, 224], [150, 222], [262, 222], [340, 226], [R, 224], [R, 700], [L, 700]]); g.closePath(); fill('#3b3450'); path([[L, 226], [60, 224], [150, 222], [262, 222], [340, 226], [R, 224]]); ink('246,214,170', 0.9, 1.5); for (let n = 0; n < 24; n++) { const x = L + RND[n + 1000] * (R - L), y = 236 + RND[n + 1030] * 56; seg(x, y, x + 14 + RND[n] * 20, y + 2, EARTH, 0.25, 0.9); }
  };

  // ── 马与车 ──
  const plain = (c) => [c[0], c[1], '104,92,118']; // 马头上的饰带压暗，免得看成长角
  const stillHorse = (x, y, k, coat = ['#4a3c4c', LAMP, GOLD], a = 1) => { coat = plain(coat); fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (const [e, c] of [[-20, 0.7], [-14, 1], [13, 0.7], [20, 1]]) { path([[e, -26], [e + (e < 0 ? -2 : 1), -13], [e, 0]]); ink(coat[1], c, 4.6); path([[e, -26], [e + (e < 0 ? -2 : 1), -13], [e, 0]]); ink('30,30,54', 1, 2.4); seg(e - 1, 0, e + 4, 0, GOLD, 0.9, 1.7); } })); g.save(); g.beginPath(); g.rect(x - 60 * k, y - 90 * k, 130 * k, 66 * k); g.clip(); horse(x, y, k, 0, a, coat); g.restore(); };
  const chariot = (x, y, k, now, { dir = 1, run = 1, c = '#5a3c66', line = GOLD, coat = ['#4a3c4c', LAMP, GOLD], a = 1, horses = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); if (horses) for (const [e, v] of [[80, -6], [70, 0]]) if (run) horse(e, v, 0.86, now * 8 * run + e, a, plain(coat)); else stillHorse(e, v, 0.86, coat, a);
    fade(a, () => { seg(4, -16, 58, -30, WOOD, 1, 3); shape([[-26, -12], [-27, -30, -21, -36], [-14, -38, -8, -34], [4, -46, 13, -42], [17, -30, 15, -12]]); g.closePath(); fill(c); ink(line, 1, 2); shape([[-22, -18], [-8, -22, 12, -20]]); ink(line, 0.6, 1); for (const [u, v] of [[-18, -28], [-6, -28], [6, -33]]) { ell(u, v, 2, 2); ink(line, 0.9, 1); } seg(-28, -12, 18, -12, WOOD, 1, 3.4); spokes(-6, -14, 14, now * 6 * run, line, 1); });
  });
  return { ...S, cakeOn, hearth, hut, window, ...Object.fromEntries(['sinai', 'trail', 'calf', 'plinth', 'cloud', 'pot', 'basket', 'shrub', 'tongue', 'hoop', 'nile', 'sun'].map((k) => [k, C[k]])), STAIR, ashlar, boulder, carmel, chariot, cherith, coast, couch, crag, cruse, eli, elisha, flourJar, inlay, ivoryHall, king, mantle, mantleOn, raven, samaria, section, stillHorse, zarephath };
}

export const BEATS = [
  { at: '有一天，从基列来的', set: 'court', dur: 7, p: {} },
  { at: '若不是照我的话', set: 'drought', dur: 8, p: {} },
  { at: '往东走，藏到约旦河东边', set: 'east', dur: 7.5, p: {} },
  { at: '早晨，乌鸦给他叼来', set: 'morning', dur: 7, p: {} },
  { at: '到了晚上，乌鸦又叼来', set: 'evening', dur: 7.5, p: {} },
  { at: '溪水也干了', set: 'dryup', dur: 7.5, p: {} },
  { at: '到海边西顿的撒勒法去', set: 'shore', dur: 7.5, p: {} },
  { at: '看见一个寡妇正在拾柴火', set: 'sticks', dur: 7, p: {} },
  { at: '请你也拿一小块饼来给我', set: 'ask', dur: 7, p: {} },
  { at: '只有瓮里一把面粉', set: 'little', dur: 7, p: {} },
  { at: '吃完，我们就死', set: 'lastmeal', dur: 7, p: {} },
  { at: '先用那点面给我做一个小饼', set: 'cake', dur: 7.5, p: {} },
  { at: '直到耶和华把雨降在地面上的那一天', set: 'until', dur: 8, p: {} },
  { at: '吃了许多日子', set: 'days', dur: 8, p: {} },
  { at: '到最后，他没有了气息', set: 'ill', dur: 7.5, p: {} },
  { at: '是要提起我的罪孽', set: 'accuse', dur: 7, p: {} },
  { at: '他从她怀里接过孩子', set: 'carry', dur: 7.5, p: {} },
  { at: '害死她的儿子吗', set: 'cry', dur: 7, p: {} },
  { at: '他三次伏在孩子身上', set: 'thrice', dur: 8, p: {} },
  { at: '孩子的生命回来了', set: 'alive', dur: 7, p: {} },
  { at: '下楼交给他的母亲', set: 'given', dur: 7.5, p: {} },
  { at: '现在我知道你是上帝的人', set: 'truth', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { ell, fill, g, ink, moon, path, seg, sky } = K;
  const S = prophets(K), { above, box, cakeOn, cherith, coast, cruse, curve, day, drop, dry, eli, fade, fire, flourJar, haze, hearth, hut, king, land, mat, motes, olive, one, out: ringOut, prints, raven, section, STAIR, say, shape, tears, vision, who, window, zarephath } = S;
  const widow = (x, y, r, now, a = 1) => who(x, y, r, now, WIDOW, a), boy = (x, y, r, now, a = 1) => { haze(x, y, r * 7, r * 6, 0.5 * a, BOY); one(x, y, BOY, r, a, now); };
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.35 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  const stick = (x, y, len, rot, k = 1) => K.at(x, y, rot, () => { shape([[-len / 2, 1], [-len * 0.1, -3, len / 2, 0]]); ink('214,166,112', 1, 4 * k); shape([[-len / 2, 1], [-len * 0.1, -3, len / 2, 0]]); ink('92,62,42', 1, 2 * k); seg(len * 0.1, -1.4, len * 0.22, -7 * k, '214,166,112', 1, 1.8 * k); });
  const upper = (now) => { hut(now, 0.35); window(80, 104, () => sky(1)); mat(262, 236, 116); };
  return {
    court({ now, s }) {
      S.ivoryHall(now, { win: 116, view: () => { S.day(0.5); land(126); } }); S.couch(290, 238, 1.15); king(286, 180, 12, now, AHAB); const t = ramp(s, 0, 4.2), x = lerp(-30, 142, t); prints((q) => [lerp(-60, x - 10, q), 246], 1, GOLD, 1.2, 0.09); eli(x, 226, 11, now); say(x + 4, 222, -0.25, now, GOLD, ramp(s, 4, 5.4), 90, 18, 0.42);
    },
    drought({ now, s }) {
      const t = ramp(s, 1.6, 6.8); day(0.35 + 0.3 * t); land(156); fade(t, () => dry(156, now, 1.8)); for (let n = 0; n < 5; n++) fade((1 - ramp(s, 1 + n * 0.5, 3.6 + n * 0.5)) * 0.95, () => S.cloud([90, 190, 300, 10, 390][n], [54, 34, 58, 30, 36][n], 62, 22, now, 0, 1, 26, n * 9));
      for (const [x, y, k] of [[70, 196, 1.15], [180, 186, 0.95], [286, 194, 1.1], [386, 188, 1], [-50, 196, 1.2], [480, 196, 1.2], [560, 190, 1], [-150, 190, 1]]) { fade(1 - t, () => olive(x, y, k * 1.5, now)); fade(t, () => { shape([[x - 3, y], [x, y - 20 * k, x - 1, y - 32 * k]]); ink('150,120,100', 1, 3.4); for (const [a, b] of [[-20, -50], [-8, -60], [10, -58], [22, -46], [16, -34], [-18, -32]]) { shape([[x - 1, y - 28 * k], [x + a * 0.3 * k, y - 40 * k, x + a * k, y + b * k]]); ink('150,120,100', 1, 1.5); } }); }
      for (let n = 0; n < 60; n++) { const x = -160 + RND[n] * 720, y = 206 + RND[n + 60] * 80, a = 1 - ramp(s, 0.6 + RND[n + 120] * 3, 2.4 + RND[n + 120] * 3); seg(x, y, x - 3, y - 11, t > 0.5 ? '190,164,116' : '140,206,166', 0.9, 1.2); seg(x, y, x + 4, y - 9, t > 0.5 ? '190,164,116' : '140,206,166', 0.9, 1.2); if (a > 0.02) one(x + 4, y - 11, '186,226,255', 2.2, a, now); }
      fade(t, () => { for (let n = 0; n < 18; n++) { const x = -160 + n * 42 + RND[n] * 20, y = 218 + RND[n + 30] * 60; path([[x, y], [x + 12, y + 5], [x + 20, y - 1], [x + 34, y + 4]]); ink('16,10,18', 1, 1.7); seg(x + 12, y + 5, x + 9, y + 13, '16,10,18', 1, 1.4); } }); eli(136, 238, 10, now); // 云散了，草尖的露水干了，树叶落光
    },
    east({ now, s }) {
      day(0.55); haze(372, 126, 120, 80, 1.1, '255,190,110'); S.wild(138); { const H = [[330, 330], [336, 200], [352, 158], [384, 136], [440, 112], [520, 90], [R, 60], [R, 330]]; S.rock(H, { c: '#38304a', n: 14 }); } S.jordan(168, 138, now, 34); S.tufts(170, 90, now, 60);
      const P = curve([-60, 252], [80, 262], [170, 206], [312, 212]), t = ramp(s, 0, 6.6); prints(P, t, GOLD, 1.3, 0.04); const [x, y] = P(t); eli(x, y - 8, 10, now); // 渡过约旦河，往日出的那一边走
    },
    morning({ now, s }) {
      cherith(now, { dayK: 0.85 }); haze(200, 118, 190, 70, 0.9, '255,196,120'); const t = ramp(s, 0, 4.4); S.boulder(112, 272, 0.62); eli(72, 246, 11, now); [[curve([420, 20], [330, 30], [230, 90], [166, 214]), 'bread', 0], [curve([470, 80], [380, 60], [300, 120], [262, 176]), 'meat', 0.7]].forEach(([P, c, d], n) => { const [x, y] = P(ramp(s, d, 4.6 + d)); raven(x, y + Math.sin(now * 3 + n) * 3, 1.25 - n * 0.2, now * 7 + n * 2, -1, c); }); fade(t, () => 0);
    },
    evening({ now, s }) {
      cherith(now, { dayK: 0.12 }); moon(200, 66, 1); S.boulder(112, 272, 0.62); { ell(106, 243, 11, 5); fill('#c79a58'); ink('255,232,180', 1, 1.2); } const t = ramp(s, 0, 3), k = ramp(s, 3, 5.4); [[curve([-60, 30], [40, 20], [120, 70], [132, 150]), 'bread', 0], [curve([-90, 90], [10, 60], [60, 100], [66, 176]), 'meat', 0.5]].forEach(([P, c, d], n) => { const [x, y] = P(ramp(s, d, 4 + d)); raven(x, y + Math.sin(now * 3 + n) * 3, 1.15 - n * 0.15, now * 7 + n * 2, 1, c); }); const x = lerp(72, 164, k), y = lerp(246, 262, k); eli(x, y, 11, now); for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; ell(206, 268, 8 + q * 26, 2.6 + q * 8); ink(LAMP, 0.8 * (1 - q) * k, 1.2); } fade(t, () => 0);
    },
    dryup({ now, s }) {
      cherith(now, { dayK: 0.6, flow: 1 - ramp(s, 0.4, 6) }); { const a = ramp(s, 0, 6.6), x = lerp(120, 262, a), y = 74 - Math.sin(a * Math.PI) * 26; haze(x, y, 80, 70, 1, '255,200,120'); S.sun(x, y, 14, now); } S.boulder(112, 272, 0.62); eli(lerp(164, 84, ramp(s, 2, 5)), lerp(262, 246, ramp(s, 2, 5)), 11, now, 0.9);
    },
    shore({ now, s }) {
      day(0.7); haze(150, 118, 160, 50, 1, '255,186,110'); coast(now, 176); zarephath(334, 214, 0.92, now, 0.8); const P = curve([-70, 236], [40, 262], [130, 222], [262, 236]), t = ramp(s, 0, 6.6); prints(P, t, GOLD, 1.3, 0.04); const [x, y] = P(t); eli(x, y - 9, 10.5, now); S.palm(40, 206, 62, 0.9); S.palm(66, 210, 46, 0.8);
    },
    sticks({ now, s }) {
      day(0.55); coast(now, 158); zarephath(292, 216, 1.5, now, 0.7); const T = [[108, 262, 34, 0.2], [150, 246, 30, -0.3]], k = [ramp(s, 1.2, 2.4), ramp(s, 3.2, 4.6)], w = curve([232, 236], [120, 234], [96, 262], [186, 250])(ramp(s, 0, 5)); for (const [x, y, l, r] of [[330, 266, 22, 0.4], [40, 276, 20, -0.2], [374, 250, 18, -0.3]]) stick(x, y, l, r, 0.7); T.forEach(([x, y, l, r], n) => { if (k[n] < 0.02) stick(x, y, l, r); else stick(lerp(x, w[0] + 32, k[n]), lerp(y, w[1] + 14 + n * 6, k[n]), l, lerp(r, 0.05 + n * 0.12, k[n])); }); widow(...w, 11, now); eli(lerp(-40, 66, ramp(s, 2.4, 6)), 232, 10.5, now);
    },
    ask({ now, s }) {
      day(0.55); coast(now, 158); zarephath(316, 216, 1.5, now, 0.7); const k = ramp(s, 0.4, 2.4), b = ramp(s, 3.2, 4.4); eli(70, 236, 11, now); say(70, 236, -0.1, now, GOLD, 1, 110, 18, 0.4); vision(164, 106, 104, 38, k, () => { S.bowl(114, 128, 1.7, 0, 1); ell(114, 113, 21, 3.6); fill('#3f86bd'); ink(LAMP, 1, 1); if (b > 0) S.fade(b, () => cakeOn(208, 112, 24)); }); widow(lerp(170, 262, ramp(s, 1, 3)) - 20 * b, 236, 11, now);
    },
    little({ now, s }) {
      hut(now, 0.25 + 0.4 * ramp(s, 0.6, 3)); const t = ramp(s, 0.2, 3.6); flourJar(142, 250, 1.62, 0.1); cruse(272, 250, 1.5, 0.12); S.lamp(338, 214, now, t, 1.8); widow(lerp(-30, 40, t), 226, 11, now);
    },
    lastmeal({ now, s }) {
      hut(now, 0.2); window(320, 96, () => sky(1)); const t = ramp(s, 0.4, 2.4), k = ramp(s, 3.4, 6.6); stick(188, 236, 66, 0.22, 1.5); stick(196, 238, 60, -0.3, 1.5); if (t > 0.02) fire(193, 230, 0.8 * t * (1 - 0.35 * k), now, t); { ell(286, 240, 30, 8); fill('#39405c'); ink(STONE, 1, 1.3); cakeOn(286, 236, 17); } for (const [x, y, R0, c] of [[108, 226, 11, WIDOW], [142, 246, 6.6, BOY]]) { if (k > 0.3) out(x, y, R0, c, (k - 0.3) * 1.3); } widow(108, 226, 12, now, 1 - 0.85 * k); boy(142, 246, 7, now, 1 - 0.85 * k); S.veil(0.26 * k);
    },
    cake({ now, s }) {
      hut(now, 0.7); hearth(262, 226, 1.35, now); const a = ramp(s, 0.4, 2), b = ramp(s, 2.6, 5.6), P = curve([262, 196], [220, 160], [170, 190], [128, 246]); eli(76, 224, 12, now); widow(338, 226, 11, now); boy(368, 248, 6.4, now); if (b < 0.02) { ell(262, 204, 30, 7); fill('#39405c'); ink(STONE, 1, 1.4); } else { ell(262, 204, 30, 7); fill('#39405c'); ink(STONE, 1, 1.4); } const [x, y] = b > 0 ? P(b) : [262, 198]; cakeOn(x, y, lerp(7, 21, a), 1, ramp(s, 1.6, 2.8)); fade(ramp(s, 5, 6.6), () => { cakeOn(252, 199, 11, 1, 0); cakeOn(274, 200, 11, 1, 0); }); // 第一个小饼先给以利亚
    },
    until({ now, s }) {
      const t = ramp(s, 3.6, 7); day(0.6 - 0.45 * t); dry(150, now, 1.6 * (1 - t * 0.6)); fade(t, () => { for (let n = 0; n < 6; n++) S.cloud(-120 + n * 128, 34 + (n % 2) * 14, 86, 26, now, 0, 1, 26, n * 9); for (let n = 0; n < 130; n++) { const q = (now * 0.9 + RND[n]) % 1, x = -200 + RND[n + 140] * 820; seg(x - q * 12, 62 + q * 220, x - q * 12 - 1.5, 74 + q * 220, LAMP, 0.6 * Math.sin(Math.PI * q), 1.2); } }); { const q = cl(s / 3.8), u = (q * 3) % 1; if (q < 1) { S.sun(-60 + u * 520, 112 - Math.sin(u * Math.PI) * 78, 13, now); } } haze(200, 216, 150, 80, 0.8); flourJar(158, 258, 1.2, 0.42); cruse(250, 258, 1.2, 0.5); // 一天又一天，面一直在，直到下雨
    },
    days({ now, s }) {
      hut(now, 0.75); const d = s / 8 * 4, u = s >= 8 ? 0.5 : d % 1; window(206, 92, () => { g.fillStyle = `rgb(${Math.round(lerp(20, 96, Math.sin(u * Math.PI)))},${Math.round(lerp(28, 110, Math.sin(u * Math.PI)))},${Math.round(lerp(60, 150, Math.sin(u * Math.PI)))})`; g.fillRect(170, 60, 80, 70); ell(178 + u * 56, 104 - Math.sin(u * Math.PI) * 18, 7, 7); fill('#ffd28a'); }); const w = 0.62 - 0.12 * Math.sin(u * Math.PI); flourJar(62, 236, 1.05, w); cruse(338, 236, 1.05, w); eli(150, 218, 11, now); widow(252, 218, 11, now); boy(202, 212, 7, now); { ell(202, 256, 74, 15); fill('#4a3a34'); ink(WOOD, 1, 1.2); } for (let n = 0; n < Math.min(6, 1 + Math.floor(d * 1.5)); n++) cakeOn(152 + (n % 3) * 50 + (n > 2 ? 14 : 0), 252 + (n > 2 ? 8 : 0), 15); // 窗外日出日落，面和油还是满的
    },
    ill({ now, s }) {
      const k = ramp(s, 1, 5.6); section(now, { lamp: 1 - 0.6 * k, up: 0.4, dayK: 0.3 * (1 - k) }); mat(288, 226, 88); eli(262, 112, 9, now, 0.8); widow(222, 208, 10, now, 1 - 0.3 * k); if (k < 0.98) boy(288, 214, lerp(8, 3, k), now, 1 - k); if (k > 0.75) out(288, 214, 6, BOY, (k - 0.75) * 4);
    },
    accuse({ now, s }) {
      hut(now, 0.2); mat(290, 250, 90); const t = ramp(s, 0.2, 2.2); out(276, 234, 7, BOY); widow(lerp(300, 246, t), 214, 12.5, now); tears(248, 214, 250, now, 0.9); eli(104, 216, 12, now, 1 - 0.25 * t); say(236, 212, Math.PI, now, WIDOW, ramp(s, 1.4, 2.8), 84, 20, 0.42);
    },
    carry({ now, s }) {
      section(now, { lamp: 0.6, up: 0.9, dayK: 0.1 }); mat(306, 128, 62); const t = ramp(s, 1.2, 5.2), a = ramp(s, 0, 1.2), b = ramp(s, 5.2, 6.8); let [x, y] = STAIR(t); y -= 14; if (a < 1) { x = lerp(170, 72, a); y = 218; } if (b > 0) { x = lerp(x, 262, b); y = lerp(118, 110, b); } prints((q) => STAIR(q), t, GOLD, 1.1, 0.09); widow(222, 212, 10, now, 0.75); eli(x, y, 9.5, now); if (b < 1) out(x + 17, y + 3, 5.4, BOY); else out(306, 112, 5.4, BOY);
    },
    cry({ now, s }) {
      upper(now); const t = ramp(s, 0.2, 2.4); out(262, 222, 9, BOY); eli(lerp(120, 178, t), 214, 13, now); motes(lerp(120, 178, t), 210, 20, 230, -Math.PI * 0.78, -Math.PI * 0.32, now, ramp(s, 1.6, 3.2), { n: 34, flow: 0.07 });
    },
    thrice({ now, s }) {
      upper(now); const n = cl(s / 7.2) * 3, u = n >= 3 ? 0 : Math.sin((n % 1) * Math.PI), c = Math.floor(Math.min(2.99, n)) + 1; eli(lerp(184, 262, u), lerp(214, 196, u), 13, now); haze(262, 222, 60 + 26 * c, 34 + 12 * c, 0.3 * c + 0.7 * u); out(262, 222, 9, BOY); for (let m = 0; m < 3; m++) { const a = ramp(n, m + 0.45, m + 0.8); if (a > 0.01) { haze(222 + m * 40, 236, 26, 16, 2.2 * a); ell(222 + m * 40, 237, 13 * a, 4.6 * a); fill('rgba(255,222,140,0.85)'); } } },
    // 三次伏下去，席子上留下三处暖意
    alive({ now, s }) {
      upper(now); const t = ramp(s, 0, 2.6), k = ramp(s, 2.2, 5.4); above(262, t, now); haze(262, 222, 150, 80, 1.1 * k); if (k < 0.4) out(262, 222, 9, BOY, 1 - k * 2.4); boy(262, lerp(222, 206, k), lerp(2, 11.5, k), now, k); eli(178, 214, 13, now);
    },
    given({ now, s }) {
      section(now, { lamp: 0.5 + 0.7 * ramp(s, 4.6, 6.6), up: 0.8, dayK: 0.5 }); mat(306, 128, 62); const a = ramp(s, 0, 1), t = ramp(s, 1, 4), b = ramp(s, 4, 5.4), d = ramp(s, 5.2, 6.6); let [x, y] = STAIR(1 - t); y -= 14; if (a < 1) { x = lerp(270, 158, a); y = 112; } if (b > 0) { x = lerp(x, 206, b); y = lerp(222, 210, b); } eli(x, y, 9.5, now); const w = 284; haze(w, 208, 80, 50, d, WIDOW); widow(w, 208, lerp(9.5, 11.5, d), now); boy(lerp(x + 17, w - 26, d), lerp(y + 3, 216, d), 6.4, now);
    },
    truth({ now, s }) {
      day(0.12); dry(170, now, 1); S.house(262, 226, 2, now, { lit: 1 }); const t = ramp(s, 0.4, 3); haze(200, 226, 230, 90, 0.9 * t); eli(96, 238, 12, now); widow(lerp(256, 192, t), 240, 11, now); boy(lerp(270, 222, t), 252, 6.6, now); say(192, 240, Math.PI, now, WIDOW, ramp(s, 2.4, 3.8), 60, 18, 0.4); motes(96, 230, 24, 120, -Math.PI * 0.9, -Math.PI * 0.1, now, ramp(s, 3.4, 5.6), { n: 26, flow: 0.05 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
