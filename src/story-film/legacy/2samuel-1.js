// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 1 章故事版的画面：大卫听到扫罗的死讯，唱「弓」。
// 光：大卫 = 金，扫罗 = 紫加窄金额带，约拿单 = 青绿，报信的亚玛力人 = 砖橙，以色列人与大卫的人 = 蓝白，以色列的女儿们 = 淡粉，非利士人 = 红。
// 上帝不画样子，只有从上面来的金光。死只画灭掉的光、落在地上的物件。哀歌照诗句一句一刻。
//
// ── 全卷共用：kingdom(K)，第 2–24 章都从这一章 import ──
// const S = kingdom(K)；S 里有《撒母耳记上》的全部零件（土地 land、day、town 小石城、village、house、ark、tears、saul、spear、shield、tamarisk、oak、stoneAltar、cart 牛车、arrow、bow、lyre、sword、robe、folded、
//   mount 高坡、sleeper 睡着的人、kingSpear、horn 盛油的角、gust 灵、mouth 洞口、vision 想到的画面、wisp……），再加下面这些：
//   S.who(x, y, r, now, c, a)            一个人：光加一层柔光，c 用下面 export 的颜色
//   S.dav(x, y, r, now, { a, crown })    大卫；第 2 章受膏以后 crown: 1（窄金额带）
//   S.ish / S.nathan(x, y, r, now, a)    伊施波设（浅紫加额带）/ 拿单（暖黄加一圈细光）
//   S.pts(n, cx, cy, rx, ry, seed)       椭圆里散开的 n 个点；S.folks(点, now, { r, c, a }) 画成一群人
//   S.hebron(x, y, k, now, { lit, gate })        希伯仑：山岗上的石头城，两座门楼。门脚下的中间在 (x, y)，k=1 宽 390、高 130
//   S.zion(x, y, k, now, { lit, wall, house, tent, gate })   耶路撒冷（大卫城）：窄山脊上的小城，坡上一层层石墙。山脚中间在 (x, y)，k=1 宽 420、高 125；
//        house 王的木屋盖了几成，tent 约柜的帐篷搭了几成；山脊顶在 y - 84k
//   S.cedarHouse(x, y, k, now, { lit, built, win })   王的屋子：石头墙里夹一层层香柏木，平顶，楼上一个窗。底边中间在 (x, y)，k=1 宽 170、高 118；楼上的窗在 (x + 40k, y - 98k)
//   S.cedarRoom(now, { win, view, door, open })       王的屋里：香柏木板墙、木梁，地面 206
//   S.gateway(now, { lit })              城门洞的近景：两边门楼，中间是深深的过道。地面 214，过道 x 132–268
//   S.pool(x, y, rx, ry, now)            石头砌边的水池；S.tomb(x, y, k, { shut }) 山边的坟，方石板关上几成
//   S.armlet、S.shofar(x, y, k, rot, blow)、S.rent(x, y, k, t, c, line)（撕开的布，平铺在地）、S.rough(x, y, k)（叠好的粗麻布）、S.gazelle(x, y, k, t, dir)、S.bough（香脂树）
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';
import { FOE } from './1samuel-1.js';
import { BRICK, CLAY, STONE, WOOD } from './1samuel-5.js';
import { farm } from './1samuel-6.js';
import { JON, SAUL } from './1samuel-10.js';
import { bethlehem } from './1samuel-16.js';
import { MICHAL, WOMEN, court } from './1samuel-18.js';
import { outlaw } from './1samuel-22.js';
import { ABISHAI, ABNER, HITTITE } from './1samuel-26.js';
import { gath } from './1samuel-27.js';
import { ABIATHAR, ABIGAIL, AHINOAM, EARTH, last } from './1samuel-30.js';

// 全卷的人物颜色
export { ABIATHAR, ABIGAIL, ABISHAI, ABNER, AHINOAM, BRICK, CLAY, EARTH, FOE, HITTITE, JON, MICHAL, SAUL, STONE, WOMEN, WOOD };
export const JOAB = '196,120,150', NATHAN = '255,236,190', BATHSHEBA = '250,206,218', URIAH = HITTITE, MEPHI = '150,226,200', ABSALOM = '255,150,90';
export const ASAHEL = '126,214,244', ISH = '214,198,246', AMALEK = '232,142,98', RAIDERS = '176,128,96'; // 亚撒黑、伊施波设、亚玛力人、杀伊施波设的两个头目
const RND = (() => { const r = seeded(20101); return Array.from({ length: 1600 }, () => r()); })();

export function kingdom(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const S = last(K), C = court(K), F = farm(K), O = outlaw(K), G = gath(K), B = bethlehem(K);
  const { box, crown, fade, haze, one, quad, shape, village } = S;
  const who = (x, y, r, now, c = LAMP, a = 1) => { haze(x, y, r * 6, r * 5, 0.42 * a, c); one(x, y, c, r, a, now); };
  const dav = (x, y, r, now, { a = 1, crown: k = 0 } = {}) => { haze(x, y, r * 7, r * 6, 0.55 * a); one(x, y, GOLD, r, a, now); if (k > 0.01) crown(x, y - r * 1.2, r / 8.5, k * a); };
  const ish = (x, y, r, now, a = 1) => { who(x, y, r, now, ISH, a); crown(x, y - r * 1.2, r / 8.5, a); };
  const nathan = (x, y, r, now, a = 1) => { who(x, y, r, now, NATHAN, a); ring(x, y, r * 1.7, NATHAN, 0.55 * a, 1); };
  const pts = (n, cx, cy, rx, ry, seed = 0) => Array.from({ length: n }, (_, m) => { const q = m * 2.39996 + seed, d = Math.sqrt((m + 0.5) / n); return [cx + Math.cos(q) * rx * d + (RND[(m + seed * 7) % 1500 | 0] - 0.5) * 9, cy + Math.sin(q) * ry * d + (RND[(m + seed * 7 + 60) % 1500 | 0] - 0.5) * 5]; }).sort((a, b) => a[1] - b[1]);
  const folks = (P, now, { r = 5, c = LAMP, a = 1 } = {}) => P.forEach(([x, y]) => one(x, y, c, r, a, now));
  /** 一段大小不一的石头墙，底在 y，rows 层 */
  const courses = (x0, x1, y, rows, h = 10, seed = 0) => { for (let r = 0; r < rows; r++) for (let q = x0, n = 0; q < x1; n++) { const w = Math.min(x1 - q, h * (1.3 + RND[(n * 7 + r * 31 + seed) % 900])); g.beginPath(); g.roundRect(q, y - h * (r + 1), Math.max(0.5, w - 0.8), h - 0.6, h * 0.3); fill((n + r) % 2 ? '#39425f' : '#424c6a'); ink(STONE, 0.7, 0.8); q += w; } };
  const tower = (x, y, w, h) => { box(x - w / 2, y - h, w, h, '#454f6e', STONE, 1, 1.2); for (let q = 9, m = 0; q < h; q += 9, m++) { seg(x - w / 2, y - q, x + w / 2, y - q, STONE, 0.3, 0.6); seg(x + (m % 2 ? -0.2 : 0.2) * w, y - q, x + (m % 2 ? -0.2 : 0.2) * w, y - q + 9, STONE, 0.3, 0.6); } seg(x - w / 2 - 2.5, y - h, x + w / 2 + 2.5, y - h, STONE, 1, 2.6); };
  const doorway = (x, y, w, h, lit) => { box(x - w / 2, y - h, w, h, '#0a1022'); const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(196,130,76,${lit})`); q.addColorStop(1, `rgba(255,216,150,${lit})`); box(x - w / 2, y - h, w, h, q); box(x - w / 2 - 5, y - h - 8, w + 10, 8, '#6a4a2e', WOOD, 1, 1.2); };
  const hebron = (x, y, k, now, { lit = 0.7, gate = 0.7 } = {}) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 230, 100, 0.4 * lit); village(0, -24, 1.02, lit, now, 0.4); courses(-182, -34, 0, 4); courses(34, 182, 0, 4, 10, 40); for (const e of [-182, -108, 108, 182]) tower(e, 1, 26, 54); for (const e of [-34, 34]) tower(e, 2, 30, 70); doorway(0, 2, 38, 44, gate); });
  const HOMES = [[-54, -17, 22, 15], [-28, -20, 24, 16], [0, -22, 22, 18], [27, -19, 24, 14], [52, -17, 20, 14], [-70, 0, 22, 14], [-45, -1, 22, 18], [-19, 0, 24, 15], [9, -1, 24, 19], [37, 0, 22, 15], [64, 0, 24, 17]];
  const tentTop = (x, y, k, now, a) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -10, 50, 34, 0.9); shape([[-24, 0], [-22, -16], [0, -21, 22, -16], [24, 0]]); g.closePath(); fill('#6e4a34'); ink('255,222,160', 1, 1.4); for (const e of [-12, 0, 12]) seg(e, -18, e * 1.05, 0, '255,222,160', 0.45, 0.9); box(-5, -13, 10, 13, 'rgba(255,226,158,0.95)'); }));
  const cedarHouse = (x, y, k, now, { lit = 0.8, built = 1, win = 0.8 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -50, 130, 90, 0.4 * lit * built); const hh = 74 * cl(built / 0.75), up = ramp(built, 0.75, 1);
    g.save(); g.beginPath(); g.rect(-100, -hh, 200, hh + 4); g.clip(); box(-85, -74, 170, 74, '#39425f', STONE, 1, 1.5); for (let r = 0; r < 4; r++) { courses(-85, 85, -r * 18.5, 1, 11.5, r * 9); box(-85, -r * 18.5 - 18.5, 170, 6.4, '#8a5a36', '232,172,112', 1, 1); for (let n = 0; n < 9; n++) seg(-80 + n * 19 + r * 5, -r * 18.5 - 15.6, -70 + n * 19 + r * 5, -r * 18.5 - 15.2, '232,172,112', 0.5, 0.7); }
    doorway(-14, 0, 32, 46, lit); for (const e of [-58, 46]) box(e - 6, -52, 12, 14, `rgba(255,206,122,${0.85 * lit})`, WOOD, 1, 1.5); g.restore();
    if (built > 0.72) fade(ramp(built, 0.72, 0.8), () => { for (let n = 0; n < 12; n++) { ell(-79 + n * 14.4, -70, 3, 3); fill('#7a4e30'); ink('232,172,112', 1, 0.9); } seg(-89, -75, 89, -75, STONE, 1, 3); });
    fade(up, () => { box(6, -114, 70, 39, '#424c6a', STONE, 1, 1.3); for (const v of [-88, -103]) box(6, v, 70, 5, '#8a5a36', '232,172,112', 1, 0.9); box(32, -107, 16, 19, win > 0.02 ? `rgba(255,206,122,${win})` : '#0a1022', WOOD, 1, 1.8); seg(2, -115, 80, -115, STONE, 1, 3); });
  });
  const zion = (x, y, k, now, { lit = 0.7, wall = 1, house = 0, tent = 0, gate = 0.6 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -96, 170, 80, 0.45 * lit);
    shape([[-214, 5], [-166, -6, -140, -36], [-120, -72, -98, -84], [98, -84], [120, -72, 140, -36], [166, -6, 214, 5]]); g.closePath(); fill('#1c2747'); ink(PALE, 0.7, 1.2); for (let n = 0; n < 15; n++) { const q = -1 + n / 7; shape([[q * 94, -84], [q * 116, -50, q * 190, 3]]); ink(PALE, 0.16, 0.8); }
    for (const [a, b, v, n] of [[-150, -66, -7, 2], [-52, 44, -4, 2], [62, 156, -9, 2], [-138, -20, -27, 1], [-8, 82, -24, 2], [96, 140, -31, 1], [-124, -74, -44, 2], [-60, 34, -41, 1], [48, 126, -46, 2], [-108, 10, -62, 1], [24, 112, -64, 1]]) fade(0.35 + 0.65 * wall, () => at(0, v, (a + b) * 0.00012, () => courses(a, b, 0, n, 6.4, a + 160))); // 坡上一层层挡土的石墙
    for (const [a, b, w, h] of HOMES) { const on = RND[(a * 3 + b + 400) | 0] < lit; box(a - w / 2, -92 + b - h, w, h, b < -5 ? '#1f2b4c' : '#26345a', PALE, 0.6, 1); seg(a - w / 2 - 2, -92 + b - h, a + w / 2 + 2, -92 + b - h, STONE, 0.95, 1.7); box(a - 3, -92 + b - h + 5, 5.5, 7, on ? `rgba(255,206,122,${0.85 + 0.12 * Math.sin(now * 1.4 + a)})` : '#0a1022'); }
    if (house > 0.01) at(-34, -92, 0, () => cedarHouse(0, 0, 0.42, now, { built: house, lit, win: lit })); tentTop(58, -94, 1.05, now, tent);
    courses(-96, -14, -82, 2, 7); courses(14, 96, -82, 2, 7, 50); for (const e of [-97, 97]) tower(e, -80, 15, 27); for (const e of [-17, 17]) tower(e, -80, 13, 33); doorway(0, -80, 19, 21, gate);
  });
  const cedarRoom = (now, { win = null, view = null, door = null, open = 0.8 } = {}) => {
    g.fillStyle = '#33232a'; g.fillRect(L, -400, R - L, 1100); for (let x = L; x < R; x += 22) { seg(x, -100, x, 206, '232,172,112', 0.2, 0.9); const q = RND[(x - L) % 90]; shape([[x + 8, 60 + q * 60], [x + 14, 74 + q * 60, x + 8, 92 + q * 60]]); ink('232,172,112', 0.14, 0.9); }
    box(L, 24, R - L, 9, '#7a4e30', '232,172,112', 1, 1.2); for (let n = -9; n < 18; n++) { ell(n * 46 + 6, 39, 6, 6); fill('#5a3a26'); ink('232,172,112', 1, 1); } box(L, 192, R - L, 14, '#424c6a', STONE, 0.9, 1);
    g.fillStyle = '#2b2636'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, 206 + n * (5 + n), R, 206 + n * (5 + n), STONE, 0.14, 0.7);
    if (win !== null) { g.save(); g.beginPath(); g.rect(win - 22, 74, 44, 54); fill('#0a1022'); g.clip(); view?.(); g.restore(); box(win - 22, 74, 44, 54, null, '232,172,112', 1, 3); box(win - 28, 127, 56, 6, '#7a4e30', '232,172,112', 1, 1.2); }
    if (door !== null) doorway(door, 206, 48, 92, open);
  };
  /** 近看城门洞：地面 214 */
  const gateway = (now, { lit = 0.6 } = {}) => {
    K.sky(0.9); S.land(150); box(132, 40, 136, 174, '#0a0f20'); for (const [x0, x1, y0, c] of [[144, 256, 58, '#141b33'], [158, 242, 76, '#1a2340'], [172, 228, 92, '#0b1122']]) box(x0, y0, x1 - x0, 214 - y0 - (x0 - 132) * 0.55, c, STONE, 0.5, 1); { const q = g.createLinearGradient(0, 92, 0, 192); q.addColorStop(0, `rgba(120,100,100,${lit})`); q.addColorStop(1, `rgba(236,190,130,${lit})`); box(172, 92, 56, 100, q); }
    for (const e of [-1, 1]) for (const [a, h] of [[146, 60], [160, 78]]) { const u = e < 0 ? a - 1 : 400 - a - 9; box(u, h + 24, 10, 206 - h - 34 - (a - 146) * 0.5, '#0a0f20', STONE, 0.7, 1); }
    for (const e of [-1, 1]) { const a = e < 0 ? 20 : 268; courses(e < 0 ? L : 380, e < 0 ? 20 : R, 214, 9, 14, 30); box(a, 14, 112, 200, '#424c6a', STONE, 1, 1.6); courses(a, a + 112, 214, 14, 14.2, e * 5 + 20); seg(a - 5, 14, a + 117, 14, STONE, 1, 4); } box(124, 24, 152, 18, '#6a4a2e', WOOD, 1, 1.5); for (let n = 0; n < 8; n++) seg(130 + n * 18, 30 + (n % 3) * 3, 142 + n * 18, 31 + (n % 3) * 3, WOOD, 0.6, 0.8);
    S.ground(214, '#1f2440');
  };
  /** 水池：不规则的石头边 */
  const pool = (x, y, rx, ry, now, { a = 1 } = {}) => fade(a, () => { const P = (k, dy = 0) => { g.beginPath(); for (let m = 0; m <= 40; m++) { const t = (m / 40) * TAU, w = 1 + 0.05 * Math.sin(t * 3 + 1) + 0.03 * Math.sin(t * 5); g.lineTo(x + Math.cos(t) * rx * k * w, y + dy + Math.sin(t) * ry * k * w); } g.closePath(); }; P(1.13); fill('#39425f'); ink(STONE, 1, 1.3); for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU; seg(x + Math.cos(t) * rx * 1.01, y + Math.sin(t) * ry * 1.01, x + Math.cos(t) * rx * 1.12, y + Math.sin(t) * ry * 1.12, STONE, 0.6, 0.9); } P(1); fill('#0c1730'); ink(STONE, 0.9, 1.1); g.save(); P(1); g.clip(); P(1, ry * 0.2); fill('#22507e'); for (let n = 0; n < 13; n++) { const v = y - ry * 0.6 + ry * 1.6 * RND[n + 30], u = x + (RND[n + 50] - 0.5) * rx * 1.5 + Math.sin(now * 0.8 + n) * 5, w = 8 + RND[n + 70] * 22; shape([[u - w, v], [u, v - 2.4, u + w, v]]); ink(LAMP, 0.55, 1.1); } g.restore(); });
  /** 山边的坟：岩壁上凿出的低门，方石板推过来关上 */
  const tomb = (x, y, k, { shut = 0, line = EARTH } = {}) => at(x, y, 0, () => { g.scale(k, k); O.rock([[-120, 4], [-104, -40], [-70, -72], [-20, -92], [34, -88], [80, -64], [108, -30], [126, 4]], { n: 13, line }); shape([[-23, 0], [-24, -44], [-20, -49], [20, -50], [24, -45], [23, 0]]); g.closePath(); fill('#060914'); ink(line, 1, 1.8); box(-32, -58, 64, 9, '#46506c', STONE, 1, 1.2); const u = lerp(64, 0, shut); shape([[u - 27, 2], [u - 29, -46], [u - 21, -52], [u + 22, -51], [u + 28, -44], [u + 27, 2]]); g.closePath(); fill('#565e78'); ink(STONE, 1, 1.6); for (const [a, b] of [[-14, -36], [4, -28], [-8, -14], [12, -10]]) seg(u + a, b, u + a + 9, b - 2, STONE, 0.4, 0.9); });
  /** 臂镯：一圈没有合拢的金环，两头粗一点 */
  const armlet = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 26, 20, 0.6); for (const [c, w] of [['120,84,34', 6], ['224,180,92', 4.2], ['255,240,204', 1]]) { ell(0, 0, 13, 7.5, 0, -1.15, 4.0); ink(c, 1, w); } for (const t of [-1.15, 4.0]) { ell(Math.cos(t) * 13, Math.sin(t) * 7.5, 3.2, 3.2); fill('#e0b45c'); ink('255,240,204', 1, 0.9); } }));
  /** 公羊角号：吹口在 (x, y)，角口朝右上；blow 声音，一颗颗散开的光点 */
  const shofar = (x, y, k, rot = 0, blow = 0, now = 0) => { at(x, y, rot, () => { g.scale(k, k); shape([[0, -2], [22, -6, 34, -14], [48, -24, 50, -44], [64, -46], [66, -20, 48, -2], [30, 9, 0, 3]]); g.closePath(); fill('#8a6a42'); ink('255,226,170', 1, 1.6); for (let n = 1; n < 7; n++) seg(n * 7, -3 - n * n * 0.32, n * 7.6, 4 - n * n * 0.16, '255,226,170', 0.5, 1); ell(57, -45, 7.4, 2.8, -0.05); fill('#2a1e14'); ink('255,226,170', 1, 1.4); }); if (blow > 0.01) S.motes(x + (57 * Math.cos(rot) + 45 * Math.sin(rot)) * k, y + (57 * Math.sin(rot) - 45 * Math.cos(rot)) * k, 8, 130, -2.5 + rot, -0.5 + rot, now, blow, { n: 40, flow: 0.22, k: 1.5 }); };
  /** 撕开的布，平铺在地上：t 撕开几成 */
  const rent = (x, y, k, t, c = '#4a5480', line = PALE) => at(x, y, 0, () => { g.scale(k, k); const J = Array.from({ length: 9 }, (_, n) => [(RND[n + 610] - 0.5) * 9 - (n - 4) * 1.6, -22 + n * 5.5]), d = 17 * t; for (const e of [-1, 1]) at(e * d * 0.6, 0, e * 0.1 * t, () => { path([[e < 0 ? -46 : 46 + 8, -22], ...J.map(([u, v]) => [u + 4 + e * (1 - v / 40) * d * 0.4, v]), [e < 0 ? -58 : 44, 22]]); g.closePath(); fill(c); ink(line, 1, 1.4); for (let n = 1; n < 4; n++) seg(e * (12 + n * 9) + 4 - e * 2, -20, e * (12 + n * 9) - 4 - e * 2, 20, line, 0.25, 0.8); for (let n = 0; n < 7; n++) seg(e * (8 + n * 6.4) - 5, 22, e * (8 + n * 6.4) - 6.4, 28, line, 0.9, 1.1); }); });
  /** 叠好的粗麻布 */
  const rough = (x, y, k) => { C.folded(x, y, k, '#5a4a3c', '196,166,130'); };
  /** 羚羊，头朝 dir，t 腿的动作 */
  const gazelle = (x, y, k, t, dir = 1) => at(x, y - Math.abs(Math.sin(t)) * 7 * k, 0, () => { g.scale(k * dir, k); const c = '#8a6446', q = '246,214,170'; for (const [e, ph, f] of [[-17, 0, -1], [-13, 0.5, -1], [13, 2.9, 1], [16, 3.4, 1]]) { const w = Math.sin(t + ph); path([[e, -24], [e + w * 9, -13], [e + w * 17 + f, -2 - Math.max(0, w) * 4]]); ink(q, 1, 2.6); path([[e, -24], [e + w * 9, -13], [e + w * 17 + f, -3 - Math.max(0, w) * 4]]); ink('110,76,52', 1, 1); } shape([[-22, -33], [-6, -38, 12, -34], [20, -40, 24, -52], [28, -58, 36, -55], [44, -51, 43, -48], [36, -47, 33, -46], [30, -34, 20, -25], [2, -19, -18, -23], [-26, -28, -22, -33]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[-16, -25], [0, -20, 16, -26]]); ink('255,246,226', 0.9, 2.4); for (const d of [0, 4]) { shape([[27 + d, -56], [22 + d, -66, 27 + d, -72], [31 + d, -78, 27 + d, -84]]); ink('70,50,40', 1, 2.6); shape([[27 + d, -56], [22 + d, -66, 27 + d, -72], [31 + d, -78, 27 + d, -84]]); ink(q, 0.9, 1); } shape([[26, -55], [17, -60, 16, -56], [20, -51, 26, -53]]); g.closePath(); fill(c); ink(q, 1, 1.1); ell(35, -53, 1.2, 1.2); fill('#141020'); shape([[-22, -32], [-29, -31, -28, -24]]); ink(q, 1, 2.2); });
  /** 香脂树：分叉的矮干，一团团叶子；rustle 树梢上的动静 */
  const bough = (x, y, k, now, rustle = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-7, 0], [-3, -16, -5, -34], [-16, -46, -20, -56], [-14, -58], [-2, -46], [2, -62], [7, -62], [5, -44], [16, -56], [21, -53], [8, -34], [4, -16, 9, 0]]); g.closePath(); fill('#4a3a30'); ink(WOOD, 1, 1.2); for (const [a, b, r] of [[-26, -60, 15], [27, -60, 15], [-12, -76, 17], [15, -77, 17], [0, -64, 15], [1, -90, 13]]) { const w = Math.sin(now * (1 + 6 * rustle) + a) * (0.7 + 3 * rustle); ell(a + w, b, r, r * 0.8); fill('#2a5140'); ink('172,216,160', 0.9, 1.1); for (let n = 0; n < 6; n++) { const u = a + w * 1.3 + (RND[n + 40 + b + 100] - 0.5) * r * 1.4, v = b + (RND[n + 60 + a + 100] - 0.5) * r; shape([[u - 3, v], [u, v - 3.4, u + 3, v], [u, v + 1.6, u - 3, v]]); fill('rgba(150,206,150,0.75)'); } } });
  return { ...S, arrow: C.arrow, blade: O.blade, bow: C.bow, cart: F.cart, dust: C.dust, flask: G.flask, folded: C.folded, gust: B.gust, horn: B.horn, idol: C.idol, kingSpear: G.kingSpear, lyre: C.lyre, mount: G.mount, mouth: O.mouth, deadLamp: O.deadLamp, robe: C.robe, sheaf: F.sheaf, sleeper: G.sleeper, sword: C.sword, tree: O.tree, vine: O.vine, vision: G.vision, wheat: F.wheat, wheel: F.wheel, wild: G.wild, wisp: G.wisp,
    armlet, bough, cedarHouse, cedarRoom, courses, dav, doorway, folks, gateway, gazelle, hebron, ish, nathan, pool, pts, rent, rough, shofar, tentTop, tomb, tower, who, zion };
}

const BRONZE = '222,160,92';

export const BEATS = [
  { at: '在洗革拉住了两天', set: 'ziklag', dur: 7, p: {} },
  { at: '他到了大卫面前，扑倒在地', set: 'comer', dur: 7, p: {} },
  { at: '我从以色列的营里逃出来的', set: 'escaped', dur: 7, p: {} },
  { at: '军队从战场上逃了', set: 'told', dur: 7.5, p: {} },
  { at: '看见扫罗靠在他的矛上', set: 'leaning', dur: 7.5, p: {} },
  { at: '扫罗回头看见他', set: 'who', dur: 7, p: {} },
  { at: '扫罗求他杀了自己', set: 'plea', dur: 7.5, p: {} },
  { at: '臂上的镯子', set: 'crown', dur: 7, p: {} },
  { at: '把它撕裂了', set: 'tear', dur: 7, p: {} },
  { at: '不吃东西，直到晚上', set: 'weep', dur: 7.5, p: {} },
  { at: '大卫又问那个年轻人是哪里人', set: 'alien', dur: 7, p: {} },
  { at: '竟伸手害死耶和华的受膏者', set: 'anointed', dur: 7.5, p: {} },
  { at: '叫他上前去', set: 'struck', dur: 6.5, p: {} },
  { at: '你的血归在你自己头上', set: 'mouth', dur: 7, p: {} },
  { at: '唱了一首哀歌', set: 'song', dur: 7.5, p: {} },
  { at: '以色列的荣耀', set: 'heights', dur: 7.5, p: {} },
  { at: '不要在迦特报告', set: 'gath', dur: 7.5, p: {} },
  { at: '愿你们那里没有露水', set: 'dry', dur: 7.5, p: {} },
  { at: '勇士的盾牌在那里被玷污了', set: 'shield', dur: 7, p: {} },
  { at: '约拿单的弓没有退回', set: 'bow', dur: 7, p: {} },
  { at: '死了也没有分开', set: 'together', dur: 7.5, p: {} },
  { at: '他们比鹰快', set: 'swift', dur: 7, p: {} },
  { at: '以色列的女儿们哪', set: 'scarlet', dur: 7.5, p: {} },
  { at: '勇士怎么在战斗当中倒下了', set: 'jonathan', dur: 7.5, p: {} },
  { at: '我为你心里难受', set: 'brother', dur: 7, p: {} },
  { at: '你对我的爱奇妙', set: 'love', dur: 7.5, p: {} },
  { at: '战争的兵器怎么毁灭了', set: 'end', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, horse, ink, jar, light, moon, path, ring, seg, sky, spokes } = K;
  const S = kingdom(K), N = props(K), { above, armlet, arrow, bow, box, circlet, curve, dav, day, drop, dry, fade, fire, folks, haze, hebron, horn, kingSpear, land, lyre, mat, one, out, ph, prints, pts, quad, rent, road, ruin, saul, say, shape, shield, smoke, spear, sword, tufts, veil, village, vision, who, wisp } = S;
  /** 基利波山，照上一卷第 31 章 */
  const gilboa = (x, top, w, y, { c = '#1c2747', line = PALE, green = 0 } = {}) => { const Q = () => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.62, y - 8, x - w * 0.5, top + 8, x - w * 0.24, top + 4); g.quadraticCurveTo(x - w * 0.08, top - 6, x + w * 0.06, top); g.bezierCurveTo(x + w * 0.4, top + 8, x + w * 0.56, y - 14, x + w, y); g.closePath(); }; Q(); fill(c); if (green > 0.01) fade(green, () => { Q(); fill('#1f4a40'); }); ink(line, 0.9, 1.5); g.save(); Q(); g.clip(); for (let n = 0; n < 22; n++) { const q = -0.96 + (n / 21) * 1.92; g.beginPath(); g.moveTo(x + q * w * 0.28, top); g.bezierCurveTo(x + q * w * 0.4, lerp(top, y, 0.35), x + q * w * 0.72 + Math.sin(n * 2.1) * 8, lerp(top, y, 0.6), x + q * w, y); ink(line, 0.1 + RND[n] * 0.16, 0.9); } g.restore(); };
  const slope = (px, x, top, w, y) => { const q = Math.abs(px - x) / w; return q < 0.22 ? top + 4 : lerp(top + 4, y, 0.5 - 0.5 * Math.cos(Math.PI * cl((q - 0.2) / 0.66))); };
  const chariot = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); horse(46, 0, 0.62, now * 7 + x, 1, ['#3a2a3c', FOE, GOLD]); seg(-8, -12, 34, -18, WOOD, 1, 2); shape([[-24, -10], [-26, -34, -10, -34], [6, -32, 6, -10]]); g.closePath(); fill('#5c3030'); ink(FOE, 1, 1.6); spokes(-8, -2, 11, now * 5, GOLD, 1); light(-8, -41, 4.6, FOE, 1); });
  /** 狮子，头朝左，照上一卷第 17 章 */
  const lion = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[34, 0], [27, 1], [-14, 2.8], [-22, 3.6]]) { const w = Math.sin(t + ph) * 8; path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink(BRONZE, 1, 5.4); path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink('92,58,36', 1, 3); } g.beginPath(); g.moveTo(42, -36); g.bezierCurveTo(58, -40, 60, -56, 70, -56 + Math.sin(t * 0.6) * 3); ink(BRONZE, 1, 2); ell(72, -57 + Math.sin(t * 0.6) * 3, 4.6, 3, -0.5); fill('#7a4a28'); ink(BRONZE, 1, 1);
    g.beginPath(); g.moveTo(42, -40); g.bezierCurveTo(48, -30, 42, -20, 32, -19); g.bezierCurveTo(14, -15, -4, -15, -22, -18); g.lineTo(-26, -42); g.bezierCurveTo(-4, -48, 20, -44, 42, -40); g.closePath(); fill('#6a4228'); ink(BRONZE, 1, 1.6); for (let n = 0; n < 9; n++) seg(-8 + n * 5.4, -22, -4 + n * 5.4, -30, BRONZE, 0.45, 0.8);
    const M = []; for (let n = 0; n <= 26; n++) { const a = (n / 26) * TAU, r = (n % 2 ? 20 : 26) + Math.sin(n * 5) * 1.5; M.push([-31 + Math.cos(a) * r * 0.95, -40 + Math.sin(a) * r]); } path(M); g.closePath(); fill('#4e2f22'); ink(BRONZE, 1, 1.5); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU; g.beginPath(); g.moveTo(-31 + Math.cos(a) * 11, -40 + Math.sin(a) * 11); g.quadraticCurveTo(-31 + Math.cos(a + 0.25) * 17, -40 + Math.sin(a + 0.25) * 17, -31 + Math.cos(a) * 21, -40 + Math.sin(a) * 22); ink(BRONZE, 0.6, 0.9); }
    g.beginPath(); g.moveTo(-22, -50); g.bezierCurveTo(-34, -56, -46, -50, -50, -42); g.lineTo(-59, -39); g.quadraticCurveTo(-62, -35, -57, -33); g.lineTo(-45, -31); g.lineTo(-56, -26); g.quadraticCurveTo(-48, -21, -38, -23); g.bezierCurveTo(-26, -26, -20, -38, -22, -50); g.closePath(); fill('#7d5030'); ink(BRONZE, 1, 1.5); ell(-26, -53, 4.4, 4.4); fill('#6a4228'); ink(BRONZE, 1, 1.2); ell(-59.4, -37, 2.2, 1.6); fill('rgba(30,18,14,1)'); });
  const man = (x, y, r, now, a = 1) => { who(x, y, r, now, AMALEK, a); };
  /** 一阵土：从光点头上落下来 */
  const soil = (x, y, k, now, a = 1) => { for (let n = 0; n < 12; n++) { const q = (((now * 0.35 + n / 12) % 1) + 1) % 1; ell(x + Math.sin(n * 12.9) * 13 * k, y + (-23 + q * 34) * k, 1.8 * k, 1.4 * k); fill(`rgba(206,160,112,${0.95 * a * Math.sin(Math.PI * q)})`); } };
  /** 小鼓似的一群蓝白，围着一圈（不画辐条） */
  const circle = (cx, cy, rx, ry, n, now, r = 6.4, a = 0.9, c = LAMP) => { for (let m = 0; m < n; m++) { const t = -0.35 + (m / (n - 1)) * (Math.PI + 0.7); one(cx + Math.cos(t) * rx * (1 + (RND[m] - 0.5) * 0.12), cy + Math.sin(t) * ry * (1 + (RND[m + 20] - 0.5) * 0.2), c, r, a, now); } };
  return {
    ziklag({ now, s }) {
      const t = ramp(s, 0, 4.6), n = cl((s - 1.2) / 5.4); day(0.25 + 0.25 * Math.sin(n * TAU * 1 - 1.2)); dry(176, now); ruin(252, 184, 0.86, now, { embers: 0.35, smo: 0.45 }); { const q = (n * 2) % 1.0001, u = n >= 1 ? 1 : q; haze(lerp(30, 330, u), 74 - Math.sin(u * Math.PI) * 44, 34, 34, 0.8); ell(lerp(30, 330, u), 74 - Math.sin(u * Math.PI) * 44, 9, 9); fill('#ffc27a'); } // 太阳过去两趟
      const P = curve([-80, 262], [40, 266], [90, 226], [176, 224]); prints(P, t, GOLD, 1.2, 0.05); for (let m = 30; m > 0; m--) { const q = t - m * 0.018, [x, y] = P(Math.max(-0.1, q)); one(x + (RND[m] - 0.5) * 20, y + 8 + (RND[m + 40] - 0.5) * 34, LAMP, 4.4, 0.95, now); if (m % 5 === 0) spear(x + 6, y + 14, 26, 0.9); } dav(...P(t), 10, now);
    },
    comer({ now, s }) {
      const t = ramp(s, 0, 4.2), f = ramp(s, 4.4, 5.8); day(0.42); dry(170, now); ruin(330, 178, 0.6, now, { embers: 0.2, smo: 0.4 }); const P = curve([-60, 190], [40, 196], [110, 236], [196, 232]); prints(P, t, '196,150,110', 1.4, 0.045); dav(288, 224, 12, now); for (const [x, y] of [[324, 206], [346, 226], [330, 246], [366, 210], [372, 240]]) one(x, y, LAMP, 6, 1, now); const [x, y] = P(t), Y = y + 22 * f; man(x, Y, lerp(9.5, 8, f), now, lerp(1, 0.8, f)); soil(x, Y - 4, 1, now); rent(x - 58, Y + 14, 0.52, 1, '#7a4a3a', AMALEK);
    },
    escaped({ now, s }) {
      const t = ramp(s, 0.8, 3), u = ramp(s, 2.6, 6.4); sky(0.9); land(196); dav(80, 232, 12, now); say(80, 232, -0.1, now, GOLD, 1 - t, 50, 18, 0.35); man(320, 236, 9.5, now); wisp(316, 226, 270, 168, t, AMALEK); vision(196, 96, 150, 78, t, () => { g.fillStyle = '#141d3c'; g.fillRect(0, 100, 400, 100); K.hills(102, 0, 400, 1); for (let n = 0; n < 7; n++) S.booth(82 + (n % 4) * 52 + (n > 3 ? 26 : 0), 124 + (n > 3 ? 26 : 0), 0.62, lerp(0.8, 0.02, ramp(s, 2 + n * 0.3, 3 + n * 0.3))); haze(60, 90, 90, 70, 0.9, FOE); const P = (q) => [lerp(190, 330, q), lerp(140, 158, q)]; prints(P, u, AMALEK, 1.1, 0.07); one(...P(u), AMALEK, 6.4, 1, now); });
    },
    told({ now, s }) {
      day(0.16); land(204); const G = [206, 52, 300, 216]; gilboa(...G); for (let n = 0; n < 62; n++) { const x = 40 + RND[n + 200] * 330, y = slope(x, ...G) + 12 + RND[n + 300] * 90; if (y > 200) continue; const d = ramp(s, 0.2 + RND[n + 400] * 3.4, 1 + RND[n + 400] * 3.4), run = n % 3 === 0; if (run) one(x + d * 150, y + d * 40, LAMP, 4.2, 1 - d, now); else { one(x, y, LAMP, 4.6, 1 - d, now); if (d > 0.1) ring(x, y, 4.2, LAMP, 0.5 * d, 1); } }
      const a = ramp(s, 4, 5.4), b = ramp(s, 5, 6.4); saul(196, 84, 12, now, { a: 1 - a }); ring(196, 84, 12, SAUL, a, 1.8); who(246, 104, 11, now, JON, 1 - b); ring(246, 104, 11, JON, b, 1.8); dav(110, 244, 10, now, { a: lerp(1, 0.6, b) }); man(282, 246, 8.5, now); say(282, 246, Math.PI, now, AMALEK, 1 - 0.6 * b, 60, 16, 0.3);
    },
    leaning({ now, s }) {
      const t = ramp(s, 0, 6); day(0.24); { const q = g.createLinearGradient(-20, 0, 220, 0); q.addColorStop(0, 'rgba(140,44,34,0.5)'); q.addColorStop(1, 'rgba(140,44,34,0)'); g.fillStyle = q; g.fillRect(L, -300, 640, 760); } land(200); gilboa(290, 118, 330, 292, { c: '#20294a' }); const x = lerp(-120, 44, t); for (const [a, b, k] of [[0, 210, 0.86], [-84, 222, 0.9], [40, 250, 1], [-70, 262, 1.02]]) chariot(x + a, b, k, now); for (let n = 0; n < 10; n++) one(x + 96 + RND[n] * 50, 210 + RND[n + 20] * 48, FOE, 4.6, 0.95, now); kingSpear(296, 206, 104, 0.24); saul(278, lerp(158, 166, t), 14, now, { a: lerp(1, 0.75, t) });
    },
    who({ now, s }) {
      const t = ramp(s, 1, 4.4); day(0.18); land(188); gilboa(170, 118, 360, 300, { c: '#20294a' }); kingSpear(150, 212, 92, 0.2); const sx = lerp(130, 144, ramp(s, 0, 1.4)); saul(sx, 172, 14, now, { a: 0.85 }); say(150, 172, 0.12, now, SAUL, 1 - ramp(s, 4, 5), 70, 20, 0.35); const P = (q) => [lerp(384, 244, q), lerp(222, 196, q)]; prints(P, t, AMALEK, 1.3, 0.09); man(...P(t), 10.5, now); say(240, 196, Math.PI, now, AMALEK, ramp(s, 4.4, 5.2), 50, 18, 0.35);
    },
    plea({ now, s }) {
      // 紫光一阵一阵地亮（命还在身上），后来灭了；矛倒下。不画他怎样动手
      const k = ramp(s, 4.2, 6), sh = Math.sin(now * 17) * 1.6 * (1 - k); day(0.1 * (1 - k)); land(192); gilboa(200, 142, 420, 330, { c: '#1a2342' }); haze(176, 178, 130, 90, 0.9 * (1 - k), SAUL); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + RND[n + 9]) % 1; ell(176 + (RND[n + 29] - 0.5) * 60, 186 + q * 40, 1.5, 1.5); fill(`rgba(${SAUL},${0.8 * (1 - k) * Math.sin(Math.PI * q)})`); } saul(176 + sh, 178, 16, now, { a: (0.65 + 0.3 * Math.sin(now * 5)) * (1 - k), king: 0 }); ring(176, 178, 15, SAUL, k, 2); ring(176, 178, 25, SAUL, 0.35 * k, 1); circlet(176, 168 - 2 * (1 - k) - 10 + 58 * k * k, 1.7); kingSpear(212, 240, 100, lerp(0.08, 1.36, ramp(s, 4.6, 6) ** 2)); man(lerp(312, 270, ramp(s, 0.4, 2.4)), 208, 11, now); veil(0.24 * k);
    },
    crown({ now, s }) {
      const t = ramp(s, 0.2, 3.4); day(0.3); dry(150, now); ruin(200, 156, 0.62, now, { embers: 0.2, smo: 0.3 }); mat(206, 252, 86); dav(318, 206, 13, now); man(lerp(24, 86, t), lerp(236, 216, t), 10.5, now); const x = lerp(56, 182, t), y = lerp(232, 246, t) - Math.sin(Math.PI * t) * 26; haze(206, 226, 120, 60, 0.6 * t); circlet(x, y, 2.5); armlet(x + 58, y - 9, 1.5);
      say(86, 216, 0.3, now, AMALEK, ramp(s, 3.6, 4.6) * 0.8, 40, 16, 0.4);
    },
    tear({ now, s }) {
      const t = ramp(s, 1, 4.6); day(0.24); dry(164, now); ruin(200, 170, 0.6, now, { embers: 0.1, smo: 0.3 }); dav(200, 196, 13, now, { a: lerp(1, 0.75, t) }); rent(200, 250, 1.16, t, '#7a5a34', '255,226,158'); for (const [x, y, d] of [[60, 206, 0.8], [116, 194, 0.4], [288, 194, 0.6], [346, 208, 1]]) { one(x, y, LAMP, 7.4, lerp(1, 0.75, t), now); rent(x, y + 32, 0.5, ramp(s, 1.4 + d, 4 + d)); }
    },
    weep({ now, s }) {
      const t = ramp(s, 0.2, 7); day(lerp(0.6, 0.04, t)); { const x = lerp(140, 28, t), y = lerp(56, 172, t); haze(x, y, 60, 50, 0.9, '255,170,100'); ell(x, y, 12, 12); fill('#ffc27a'); } dry(166, now); ruin(232, 172, 0.66, now, { embers: 0.1, smo: 0.2 }); circle(200, 214, 148, 38, 15, now, 6.6, lerp(0.95, 0.62, t)); dav(200, 206, 12, now, { a: lerp(0.95, 0.65, t) }); for (const [x, n] of [[70, 0], [122, 1], [200, 2], [276, 3], [330, 4]]) drop(x - 5, 222 + (n % 3) * 8, 250, now + n * 0.7, 1); for (const [x, y] of [[128, 222], [160, 230], [246, 230], [274, 220]]) S.bowl(x, y, 0.72, 0); // 空的碗
    },
    alien({ now, s }) {
      const t = ramp(s, 0.6, 3); sky(0.85); dry(184, now); dav(84, 226, 12.5, now, { a: 0.9 }); say(84, 226, -0.05, now, GOLD, 1 - t, 80, 18, 0.3); man(306, 232, 10.5, now); wisp(302, 220, 262, 166, t, AMALEK); vision(200, 100, 140, 70, t, () => { box(0, 116, 400, 90, '#232a4c'); village(124, 124, 0.36, 0.8, now, 0.2); fade(ramp(s, 2.6, 4), () => { S.booth(262, 138, 1.1, 0.7); one(220, 142, AMALEK, 7, 1, now); }); });
    },
    anointed({ now, s }) {
      const t = ramp(s, 0.6, 2.2), u = ramp(s, 2.2, 4), v = ramp(s, 4.6, 6.6); sky(0.7); land(206); dav(64, 240, 12, now); say(64, 240, -0.1, now, GOLD, 0.9, 80, 18, 0.3); man(334, 242, 9.5, now, lerp(1, 0.6, v)); wisp(72, 228, 146, 172, t); haze(200, 60, 200, 120, 0.9 * t); above(206, 0.9 * t, now, -110); fade(t, () => { horn(268, 86, 0.8, lerp(-0.5, -1.72, u), lerp(1, 0.4, u)); if (u > 0.6) { shape([[186, 74], [184, 100, 186, 124]]); ink('255,226,150', ramp(u, 0.6, 0.9), 4); } saul(186, 146, 17, now, { king: ramp(s, 3.4, 4.4) }); }); fade(v, () => { const q = g.createLinearGradient(214, 0, 334, 0); q.addColorStop(0, 'rgba(226,104,80,0)'); q.addColorStop(1, 'rgba(226,104,80,0.75)'); quad([[222, 150], [326, 226], [330, 236], [220, 160]], q); });
    },
    struck({ now, s }) {
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 3, 4.8); sky(0.55); dry(186, now); dav(76, 212, 12, now, { a: 0.8 }); const x = lerp(130, 206, t); one(x, 222, LAMP, 9.5, 1, now); sword(x + 24, 240, 1, lerp(-0.1, 1.5, ramp(s, 3.4, 4.8))); man(330, 220, 11, now, 1 - k); ring(330, 220, 11, AMALEK, k, 1.8); ring(330, 220, 19, AMALEK, 0.35 * k, 1); veil(0.22 * k);
    },
    mouth({ now, s }) {
      // 他说过的话，一颗一颗散着升上去，又一颗一颗落回他身上；旁边是他带来的冠和镯子
      const t = ramp(s, 0.2, 6.4); sky(0.6); dry(196, now); dav(82, 208, 13, now, { a: 0.85 }); ring(290, 226, 13, AMALEK, 0.95, 1.8); ring(290, 226, 22, AMALEK, 0.35, 1); for (let n = 0; n < 11; n++) { const q = cl(t * 1.5 - n * 0.05), x = 290 + (RND[n + 70] - 0.5) * 120 * Math.sin(Math.PI * q), y = 222 - Math.sin(Math.PI * q) * (90 + RND[n + 90] * 60); if (q <= 0) continue; haze(x, y, 11, 11, 0.6, AMALEK); ell(x, y, 2.8, 2.8); fill('rgba(255,196,156,1)'); } circlet(176, 254, 1.7); armlet(224, 246, 1.05);
    },
    song({ now, s }) {
      const t = ramp(s, 1, 5.6); sky(1); moon(326, 44, 0.9, 0); dry(180, now); village(330, 186, 0.42, 0.2 + 0.7 * t, now, 0.4); dav(128, 214, 13, now); lyre(172, 244, 1.3, now, 1); bow(66, 226, 1.25, 0.1); S.motes(172, 196, 20, 190, -0.75, 0.35, now, 1, { n: 44, flow: 0.09, k: 1.5 }); const P = pts(22, 308, 236, 72, 26, 3); P.forEach(([x, y], n) => one(x, y, LAMP, 5, lerp(0.35, 1, ramp(t, n / 30, n / 30 + 0.25)), now));
    },
    heights({ now, s }) {
      const k = ramp(s, 2.6, 6.4); sky(1); land(214); gilboa(200, 72, 330, 300, { c: '#1a2342' }); haze(200, 80, lerp(230, 90, k), lerp(170, 60, k), lerp(1.4, 0.25, k)); one(200, 62, '255,240,204', 15, 1 - k, now); ring(200, 62, 14, GOLD, k, 1.6); for (const [x, y, d, c] of [[120, 116, 0, SAUL], [282, 118, 0.4, JON], [88, 152, 0.8, LAMP], [160, 124, 1.1, LAMP], [240, 126, 1.4, LAMP], [320, 156, 1.7, LAMP], [196, 150, 2, LAMP]]) { const q = ramp(s, 1.4 + d, 2.8 + d); one(x, y, c, 8, 1 - q, now); if (q > 0.05) ring(x, y, 7.6, c, 0.9 * q, 1.5); spear(x + 14, y + 13, 34, 1, lerp(0.05, 1.5, q)); }
    },
    gath({ now, s }) {
      const t = ramp(s, 0, 4), k = ramp(s, 3.6, 6.4); sky(0.8); land(150); ph.sea(152, 290, 40, now); ph.town(126, 190, 0.62, now, { lit: 0.4, gate: 0.4 }); ph.town(296, 232, 0.72, now, { lit: 0.4, gate: 0.4, seed: 2 }); for (const [cx, cy] of [[126, 206], [296, 250]]) for (let n = 0; n < 9; n++) one(cx - 56 + n * 14, cy + (n % 2) * 8, WOMEN, 4.6, 0.7, now); // 消息走到半路停住，那两座城静静的
      dav(344, 74, 11, now); const P = curve([330, 74], [300, 70], [270, 80], [238, 96]); for (let n = 0; n < 11; n++) { const q = cl(t * 1.3 - n * 0.09), [x, y] = P(q), v = y + k * k * (24 + RND[n] * 20); if (q <= 0) continue; ell(x, v, 2.8, 2.8); fill(`rgba(255,226,158,${lerp(0.95, 0.2, k)})`); }
    },
    dry({ now, s }) {
      const k = ramp(s, 1.6, 6); sky(1); land(222); gilboa(200, 66, 320, 296, { c: lerp(0, 1, k) > 0.5 ? '#33303c' : '#2c3040', green: 1 - k, line: k > 0.5 ? EARTH : PALE }); for (let n = 0; n < 6; n++) { const e = n < 3 ? -1 : 1, x = 200 + e * (20 + (n % 3) * 46) + e * k * 260, y = 14 + (n % 3) * 10; ell(x, y, 38, 13); fill('rgba(120,136,180,0.55)'); if (k < 0.7) for (let m = 0; m < 7; m++) { const q = (now * 0.8 + RND[n * 8 + m]) % 1; seg(x - 28 + m * 9, y + 12 + q * 60, x - 30 + m * 9, y + 19 + q * 60, '176,206,246', (1 - k * 1.4) * Math.sin(Math.PI * q), 1.3); } }
      for (let n = 0; n < 60; n++) { const x = 20 + RND[n + 500] * 360, y = slope(x, 200, 66, 320, 296) + 14 + RND[n + 560] * 90; if (y > 262) continue; const d = cl(k * 1.6 - RND[n + 620] * 0.6), h = 17 * (1 - 0.45 * d); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h, x + 13 * d, y - h * (1 - 0.35 * d)); ink(d > 0.5 ? '170,136,96' : '150,214,150', 0.95, 1.5); if (n % 2) { ell(x + 13 * d, y - h * (1 - 0.35 * d), 2.2, 4); fill(d > 0.5 ? 'rgba(150,116,80,0.9)' : 'rgba(230,214,120,1)'); } } fade(ramp(s, 4, 6), () => { for (const [x, y] of [[120, 190], [220, 150], [290, 210], [180, 230]]) { path([[x, y], [x + 9, y + 11], [x + 3, y + 22], [x + 14, y + 34]]); ink('20,16,24', 0.9, 2.4); path([[x + 9, y + 11], [x + 22, y + 15]]); ink('20,16,24', 0.9, 1.8); } });
    },
    shield({ now, s }) {
      const t = ramp(s, 0.2, 1.6), k = ramp(s, 1.8, 6); day(0.1); land(170); gilboa(200, 96, 420, 330, { c: '#33303c', line: EARTH }); at(160, lerp(172, 200, t), lerp(-0.3, 0.32, t), () => { g.scale(4.2, 4.2); const O = () => { shape([[-13, -4], [-13, -15, 0, -16], [13, -15, 14, -3], [14, 14, 1, 16], [-14, 15, -13, -4]]); g.closePath(); }; O(); fill('#7a5236'); ink('226,176,120', 1, 0.7); g.save(); O(); g.clip(); fade(1 - k, () => { shape([[-9, -6], [-7, -12, 1, -12.5]]); ink('255,240,206', 0.95, 1.7); haze(-3, -4, 13, 13, 0.9); }); for (let n = 0; n < 90; n++) { if (RND[n + 700] > k) continue; const y = 15 - RND[n + 720] ** 1.6 * 27, r = 0.5 + RND[n + 740] * 1.1; ell(-13 + RND[n + 760] * 26, y, r, r * 0.7, n); fill('rgba(120,104,96,0.95)'); } g.restore(); for (let n = 0; n < 20; n++) { const q = (n / 20) * TAU; seg(Math.cos(q) * 11.4, Math.sin(q) * 13.4, Math.cos(q + 0.12) * 12.8, Math.sin(q + 0.12) * 15, '240,206,150', 0.9, 0.6); } ell(0, 0, 3.4, 3.8); fill('#94643c'); ink('240,206,150', 1, 0.5); }); horn(290, 246, 0.6, 1.2, 0.2); haze(296, 238, 40, 26, 0.4); ring(276, 128, 11, SAUL, 0.9, 1.6);
    },
    bow({ now, s }) {
      const f = (s * 0.55) % 1.0001; day(0.14); land(206); for (let n = 0; n < 24; n++) one(330 + RND[n + 90] * 90, 150 + RND[n + 120] * 90, FOE, 4.6, lerp(1, 0.3, ramp(s, 1, 6)), now); who(70, 132, 12, now, JON); bow(108, 132, 1.35, 0, s < 6 ? 0.5 + 0.5 * Math.cos(f * TAU) : 0.3); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.6 + n * 0.8, 2 + n * 0.8); if (q > 0) arrow(lerp(150, 306 - n * 7, q), 132 + (n - 2) * 13 * q - Math.sin(q * Math.PI) * 14, 0.9, lerp(-0.12, 0.12, q)); } saul(70, 226, 13, now); sword(lerp(112, 210, ramp(s, 0.8, 5)), 232, 1.5, 1.35);
    },
    together({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3.4, 6.4); sky(1); land(186); tufts(196, 60, now, 40); const a = [lerp(110, 184, t), lerp(208, 200, t)], b = [lerp(290, 208, t), lerp(208, 220, t)]; // 两个圈一高一低、扣在一起，并排摆会像一双眼睛
      haze(200, 206, 120, 80, 0.7, '214,236,226'); saul(a[0], a[1], 14, now, { a: 1 - k }); who(b[0], b[1], 13, now, JON, 1 - k); prints((q) => [lerp(96, a[0] - 18, q), 236], 1, SAUL, 1.2, 0.2); prints((q) => [lerp(304, b[0] + 18, q), 236], 1, JON, 1.2, 0.2); ring(a[0], a[1], 13.5, SAUL, k, 2); ring(b[0], b[1], 13.5, JON, k, 2); fade(ramp(s, 1.6, 3), () => { kingSpear(148, 250, 92, -0.1); bow(252, 212, 1.2, 0.1); });
    },
    swift({ now, s }) {
      const t = cl(s / 7); day(0.3); land(196); tufts(204, 60, now, 60, '190,180,130'); N.eagle(lerp(20, 300, ramp(s, 0, 6.4)), lerp(96, 46, ramp(s, 0, 6.4)), 1.05, now, 0.35); who(lerp(-10, 262, ramp(s, 0, 6)), lerp(148, 118, t), 9, now, JON); for (let n = 1; n < 9; n++) { const q = ramp(s, 0, 6) - n * 0.05; if (q > 0) { ell(lerp(-10, 262, q), lerp(148, 118, q), 2, 2); fill(`rgba(${JON},${0.7 - n * 0.07})`); } } lion(lerp(330, 262, t), 258, 1.05, s * 3.4); saul(lerp(170, 116, t), 226, 15, now); haze(116, 226, 110, 80, 0.7 * ramp(s, 2, 6), SAUL);
    },
    scarlet({ now, s }) {
      const t = ramp(s, 0.4, 3.6); day(0.24); land(176); village(330, 182, 0.4, 0.6, now, 0.3); mat(200, 254, 150); [[96, 244], [170, 250], [246, 244]].forEach(([x, y], n) => { const a = ramp(s, 0.4 + n * 0.8, 1.6 + n * 0.8); fade(a, () => S.folded(x, y - (1 - a) * 20, 1.18, '#b03a34', '255,176,156')); }); // 叠好的鲜红衣服，上面一样样金饰
      [[96, 206, 0], [170, 214, 1], [246, 206, 0], [306, 238, 2]].forEach(([x, y, m], n) => fade(ramp(s, 3 + n * 0.6, 3.8 + n * 0.6), () => { haze(x, y, 26, 18, 0.8); if (m === 0) armlet(x, y, 0.85); else if (m === 1) for (let q = 0; q < 11; q++) { ell(x - 20 + q * 4, y + Math.sin(q * 1.3) * 3, 2.3, 2.3); fill('#f0c868'); ink('255,246,214', 1, 0.6); } else for (const e of [-9, 8]) { ell(x + e, y, 5.4, 6.4); ink('255,222,140', 1, 2.6); ell(x + e, y + 9, 2.4, 3); fill('#f0c868'); } })); for (const [x, y, n] of [[34, 218, 0], [46, 246, 1], [366, 224, 2], [356, 252, 3], [120, 168, 4], [200, 160, 5], [282, 168, 6]]) { who(x, y, 6.6, now, WOMEN, 0.95); drop(x - 5, y + 8, y + 27, now + n * 0.6, ramp(s, 4, 5.4)); }
    },
    jonathan({ now, s }) {
      const k = ramp(s, 2.2, 5); sky(0.85); land(216); gilboa(200, 104, 330, 300, { c: '#1a2342' }); for (let n = 0; n < 30; n++) { const x = 30 + RND[n + 800] * 340, y = slope(x, 200, 104, 330, 300) + 18 + RND[n + 840] * 60; if (Math.abs(x - 200) < 50 && y < 150) continue; ring(x, y, 4.2, LAMP, 0.5, 1); if (n % 4 === 0) spear(x + 8, y + 4, 26, 0.9, 1.45); } haze(196, 94, 130, 90, lerp(1, 0.25, k), JON); one(196, 92, JON, 15, 1 - k, now); ring(196, 92, 15, JON, k, 2.2); ring(196, 92, 25, JON, 0.4 * k, 1.1); bow(240, lerp(92, 108, k), 1.15, lerp(0, 1.42, k)); veil(0.16 * k);
    },
    brother({ now, s }) {
      const t = ramp(s, 0.6, 5.6); sky(1); dry(188, now); dav(134, 214, 15, now, { a: 0.85 }); drop(128, 230, 258, now, 1); drop(142, 232, 260, now + 1.7, 1); ring(270, 214, 14, JON, 0.9, 1.8); haze(270, 214, 70, 54, 0.5, JON); for (let n = 0; n < 15; n++) { const q = (n + 1) / 16, x = lerp(150, 254, q), y = 214 - Math.sin(Math.PI * q) * 16; ell(x, y, 2, 2); fill(`rgba(${q > 0.5 ? JON : GOLD},${ramp(t, q * 0.8, q * 0.8 + 0.12) * 0.95})`); }
    },
    love({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.4, 6); sky(1); dry(196, now); dav(72, 236, 13, now, { a: 0.9 }); wisp(80, 224, 142, 172, t); vision(220, 104, 140, 86, t, () => { box(0, 150, 420, 60, '#1b2747'); who(138, 112, 11, now, JON); one(304, 116, GOLD, 11, 1, now); mat(222, 178, 62); S.folded(lerp(158, 200, k), lerp(150, 168, k), 1.15, '#1f5a58', JON); bow(lerp(176, 254, k), lerp(128, 146, k), 1, 0.15); }); ring(330, 238, 12, JON, 0.9, 1.6); haze(330, 238, 60, 44, 0.5, JON);
    },
    end({ now, s }) {
      const k = ramp(s, 0.4, 6.8); day(0.3 * (1 - k)); land(172); gilboa(290, 116, 260, 190, { c: '#1a2342' }); [[70, 246, 60, 1.35], [150, 226, 52, -1.3], [236, 256, 62, 1.5], [330, 236, 50, 1.2]].forEach(([x, y, h, r], n) => { const f = ramp(s, 0.3 + n * 0.5, 1.8 + n * 0.5); spear(x, y, h * 0.55, 1, r * f); at(x + Math.sin(r * f) * h * 0.6, y - Math.cos(r * f) * h * 0.6, r * f + 0.6 * f, () => { seg(0, 0, 0, -h * 0.4, '206,150,96', 1, 1.9); path([[-3, -h * 0.4], [0, -h * 0.4 - 10], [3, -h * 0.4]]); g.closePath(); fill('rgba(176,188,210,1)'); }); }); shield(112, 252, 1.3, 1.1 * ramp(s, 0.8, 2.2)); shield(288, 222, 1.1, -1.2 * ramp(s, 1.4, 2.8)); sword(196, 250, 1, lerp(0.2, 1.5, ramp(s, 1, 2.6))); bow(256, 226, 0.85, 1.3); for (let n = 0; n < 54; n++) { const x = -60 + n * 9.8, y = 226 + RND[n + 900] * 46, h = (9 + RND[n + 930] * 12) * ramp(s, 3 + RND[n + 960] * 1.6, 6 + RND[n + 960] * 1.2); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + Math.sin(now * 0.8 + n) * 3, y - h); ink('130,176,156', 0.9, 1.4); } for (let n = 0; n < 20; n++) { const a = ramp(s, 2.5 + n * 0.16, 3.6 + n * 0.16); ell(RND[n + 1000] * 400, -50 + RND[n + 1030] * 130, 1.4, 1.4); fill(`rgba(232,240,255,${a})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
