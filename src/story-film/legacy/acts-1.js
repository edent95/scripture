// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 1 章故事版的画面：接着写第二卷、四十天、一朵云、楼上的屋子、抽签补上一个人。
// ── 全书的光（二十八章一致；彼得、约翰、保罗沿用路加、约翰福音与腓立比书）──
//   耶稣 金 GOLD；彼得 橙 PETER；约翰（使徒）蓝白、稍大、带一层蓝的柔光 john()；别的门徒、信的人 蓝白 LAMP；马利亚与妇女 淡粉；祭司长、长老、文士 淡紫 PHAR；
//   司提反 薄荷绿 STEPHEN；腓利（第 6、8、21 章那一位）天蓝 PHILIP；巴拿巴 青 BARNABAS（同哥林多前书）；西拉 雪青 SILAS；提摩太 淡绿 TIM（同腓立比书）；哥尼流 珊瑚红 CORNELIUS；
//   扫罗信主以前 暗橙 SAUL，信主以后就是保罗 PAUL（书信里那个橙，用 paul() 画，身边多一粒跟着走的小金光，和彼得分得开）；
//   亚拿尼亚 沙黄 ANANIAS，撒非喇 浅陶粉 SAPPHIRA；迦玛列 大一点的淡紫；天使 一团暖白 angel()；兵丁差役 红 FOE；掌权的 紫加窄金额带 ruler()；圣灵 只画风和光点 breath()，火舌 tongue() 落在光的右上方，不碰着光。
//   人死了 = 光灭成一个空圈 hollow()；不画人、不画身体。
//
// ── actsProps(K)：全书公用的零件 ──
// 用法：从这个文件 import { actsProps, PETER, … }；在 sets(K) 里 const A = actsProps(K)，const { porch, upper, … } = A。
// A 里已经并好 john-18.js 的 trialProps（= 路加、约翰的房子 house、耶路撒冷 jerusalem、圣殿 temple、柱廊 colonnade、屋里 room、书卷 scroll、灯 lamp、饼 loaf、席 mat、病铺 pallet、橄榄树 olive、说话 say、脚印 prints、路 road、
// 石头 stone、铜钱 coin、钱袋 purse、火把 torch、矛 spear、十字架 cross、光 one……，haze 的参数是 (x, y, 横半径, 竖半径, 浓淡, 颜色)）。
// A.W 是腓立比书的 letterProps（罗马大路 W.road、监里 W.cell、木门 W.door、铁链 W.chain、看守 W.guard、海船 W.voyage、殖民城 W.colony、瓦顶小屋 W.tileHouse、柱式神庙 W.temple、蒲草纸 W.papyrus；它的 haze 参数是 (x, y, r, 浓淡, 颜色)）。
// 这里另加的（底边中间都在 (x, y)，k 是大小，a 是浓淡）：
//   peter(x, y, now, r, a)、john(…)、paul(…)、crowd(点表, now, { a, c, r })、walkers(P, t, [[落后多少, 上下, 颜色, 半径]…], now) 一队人沿 P 走
//   breath(now, k, x, y, { w, dir }) 圣灵：从上面吹下来、绕着 (x, y) 散开的风和光点；tongue(x, y, k, now) 一条火舌；hollow(x, y, r, a) 灭了的光；snuff(x, y, c, r, k, now) 一点光灭掉，k 0→1
//   judas(x, y, now, dark, r, a) 犹大；shade(x, y, k, now, a) 恶念：没有轮廓的暗红软烟，垫在光后面，不要线条
//   porch(now, { day }) 圣殿的所罗门廊（近看，地在 y=206，人站 212–262）；beautiful(x, y, k, now, open) 圣殿的「美门」，两扇包铜的门；court(now, { day }) 圣殿院子，远处是殿
//   upper(now, { open, night }) 楼上的屋子里面（地在 y=196）；loft(x, y, k, now, lit) 那座房子的外面，屋外石阶通楼上，stairs(x, y, k)(t) 给出上楼的路
//   council(now, { come, press }) 公会（三级半圆石座，当中空地在 (200, 232) 上下）；jail(now, { open, glow, bar }) 公家监牢的外面，门在 x=200；cell(now, { dawn, half }) 监牢里面
//   cityGate(x, y, k, now, { lit }) 城门；outside(now, { day }) 耶路撒冷城外：城墙、城门在左边 x=70，石头地
//   harbour(now, { sail, day, ship }) 地中海的港口：左边石码头、货、拴船石，船在 x=290；voyage 用 A.W.voyage
//   highway(now, { day }) 罗马大路穿过原野，HWY(t) 是路的中线；foreign(now, { day, idol }) 外邦城的街：瓦顶屋、一座有柱子的神庙、祭坛
//   pile(x, y, k, n) 一小堆铜钱；tableTop(y) 桌面；fold(x, y, k, c) 叠好的外衣；replay(create, BEATS, n, 标识) 把别的章现成的一刻原样演在这里：sets 里写 name: replay(…)
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, trialProps } from './john-18.js';
import { HOLY, JOHN, KING, MARY, PHAR, RND, STONE, WOOD } from './john-1.js';
import { PAUL, TIM, letterProps, scatter } from '../philippians-1.js';

export { FOE, HOLY, KING, MARY, PAUL, PHAR, RND, STONE, TIM, WOOD, scatter };
export const PETER = JOHN, STEPHEN = '150,240,204', PHILIP = '116,190,250', BARNABAS = '112,208,200', SILAS = '158,170,255', CORNELIUS = '240,132,128', SAUL = '158,96,52', ANANIAS = '214,200,150', SAPPHIRA = '230,184,176', WOMAN = '250,208,216', BRONZE = '222,156,96';
const FIELD = scatter(30, L, R, 236, 268, 515, 26);

export function actsProps(K) {
  const { g, at, bale, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water } = K;
  const T = trialProps(K), W = letterProps(K), { angel, box, colonnade, day, fade, far, ground, haze, house, jerusalem, lamp, mat, olive, one, prints, quad, room, shape, stone, temple, tiers, wall } = T;
  const peter = (x, y, now, r = 6.4, a = 1) => one(x, y, PETER, r, a, now), john = (x, y, now, r = 5.4, a = 1) => { haze(x, y, r * 6.4, r * 5.2, 0.9 * a, '96,150,255'); one(x, y, LAMP, r * 1.12, a, now); };
  const paul = (x, y, now, r = 6.6, a = 1) => { one(x, y, PAUL, r, a, now); light(x + r * 1.7 + Math.sin(now * 1.3) * 1.2, y - r * 1.1, 1.9, GOLD, a); };
  /** 心里起了恶念：垫在光后面、没有轮廓的暗红软烟，不画线。参数同 john-18 的 shade 与 luke-22 的 judas */
  const shade = (x, y, k, now, a = 1) => { if (a <= 0.02) return; haze(x, y, 62 * k, 40 * k, 0.9 * a, '150,30,34'); for (let n = 0; n < 7; n++) { const m = n * 2.4 + now * 0.16; haze(x + Math.cos(m) * 20 * k, y + Math.sin(m * 1.3) * 9 * k, (24 + (n % 3) * 6) * k, (17 + (n % 3) * 4) * k, 0.55 * a, n % 2 ? '168,40,40' : '92,14,24'); } };
  const judas = (x, y, now, dark = 1, r = 4.4, a = 1) => { shade(x, y, r / 5, now, dark * a); light(x, y, r, dark > 0.5 ? '222,142,150' : LAMP, a * lerp(1, 0.9, dark)); };
  const crowd = (pts, now, { a = 1, c = LAMP, r = 4 } = {}) => pts.forEach(([x, y, t], n) => light(x, y + Math.sin(now * 0.9 + (t ?? n)) * 0.7, r * (0.86 + ((n * 0.618) % 1) * 0.28), c, a));
  const walkers = (P, t, who, now) => who.forEach(([back, dy, c, r], n) => { const q = t - back; if (q <= 0) return; const [x, y] = P(Math.min(1, q)); one(x, y + dy - (q < 1 ? Math.abs(Math.sin(now * 5 + n)) * 1.6 : 0), c, r ?? 5, ramp(q, 0, 0.04), now); });
  const hollow = (x, y, r = 6, a = 1) => { ring(x, y, r, '150,160,190', 0.85 * a, 1.4); ring(x, y, r * 0.55, '150,160,190', 0.25 * a, 0.8); };
  const snuff = (x, y, c, r, k, now) => { if (k < 0.99) one(x, y, c, r * (1 - k * 0.35), 1 - k, now); hollow(x, y, r, k); if (k > 0.05) for (let n = 0; n < 5; n++) { const q = (now * 0.12 + n / 5) % 1; ell(x + Math.sin(n * 2 + q * 4) * 4, y - 8 - q * 26, 1.3, 1.3); fill(`rgba(170,180,208,${0.45 * k * (1 - q)})`); } };
  /** 圣灵：一缕缕从上面吹下来、贴着人散开的风，和风里的光点。没有别的样子 */
  const breath = (now, k, x, y, { w = 170, top = -90, n = 15 } = {}) => { if (k <= 0.01) return; haze(x, y - 40, w * 1.3 * k, 110 * k, 0.6 * k, HOLY); for (let m = 0; m < n; m++) { const [a, b, c] = RND[m + 170], e = m % 2 ? 1 : -1, x0 = x + (a - 0.5) * w * 0.9, x1 = x + e * w * (0.45 + b * 0.75), y1 = y - 34 + (c - 0.5) * 62, P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * (x0 + (a - 0.5) * 60) + t * t * x1, u * u * top + 2 * u * t * (y1 + 34) + t * t * y1]; }; const q0 = (now * 0.13 + m * 0.618) % 1; for (let h = 0; h < 16; h++) { const t = q0 * 1.35 - h * 0.022; if (t <= 0 || t >= k) continue; seg(...P(Math.max(0, t - 0.022)), ...P(t), m % 3 ? HOLY : LAMP, 0.8 * k * (1 - h / 16) * Math.min(1, t * 6), 1.7 - h * 0.06); } for (let h = 0; h < 3; h++) { const t = (now * 0.16 + h / 3 + m * 0.37) % 1; if (t < k) { const [u, v] = P(t); light(u, v, 1.5, HOLY, 0.95 * Math.sin(Math.PI * t) * k); } } } };
  /** 一条像火的舌头：斜着的小焰，画在光的右上方，不碰着光 */
  const tongue = (x, y, k, now) => { if (k <= 0.02) return; const h = 17 * k, w = 4.6 * k, d = Math.sin(now * 6 + x) * 1.6 * k; haze(x + 11, y - 13, 20 * k, 20 * k, 0.8, '248,160,80'); shape([[x + 9, y - 7], [x + 9 - w, y - 9 - h * 0.35, x + 13 + d, y - 8 - h], [x + 14 + w, y - 9 - h * 0.35, x + 12.5, y - 7]]); g.closePath(); fill('rgb(244,140,66)'); shape([[x + 10, y - 8], [x + 9.4 - w * 0.3, y - 9 - h * 0.25, x + 12.4 + d * 0.6, y - 8 - h * 0.62], [x + 13 + w * 0.3, y - 9 - h * 0.25, x + 12, y - 8]]); g.closePath(); fill('rgb(255,236,180)'); };
  const paving = (y, c = '#262c48') => { g.fillStyle = c; g.fillRect(L * 2, y, 2500, 500); seg(L, y, R, y, STONE, 0.85, 1.3); for (let n = 1; n < 7; n++) seg(L, y + n * (6 + n * 1.6), R, y + n * (6 + n * 1.6), STONE, 0.17, 0.8); for (let n = -14; n < 26; n++) seg(200 + n * 36, y, 200 + n * 66, y + 90, STONE, 0.13, 0.8); };
  /** 所罗门廊：近处几根大石柱，柱子之间望出去是圣殿的院子 */
  const PIL = [-292, -180, -68, 44, 156, 268, 380, 492, 604, 716];
  const porch = (now, { day: d = 0.45 } = {}) => { day(d); box(L, 128, R - L, 80, '#1c2646'); colonnade(L, R, 168, 40, 26, 0.7); temple(212, 190, 0.6, now, { door: 0.3, smoke: 0.5, glow: 0.6 }); paving(196); g.fillStyle = 'rgba(8,12,28,0.35)'; g.fillRect(L, 196, R - L, 12); for (const x of PIL) { box(x - 13, -400, 26, 596, '#414b6a', STONE, 0.95, 1.4); for (const e of [-7, 0, 7]) seg(x + e, 34, x + e, 186, STONE, 0.28, 0.9); box(x - 20, 186, 40, 12, '#59607c', STONE, 1, 1.2); box(x - 19, 16, 38, 11, '#59607c', STONE, 1, 1.2); } box(L * 2, -420, 2500, 430, '#262e4c'); box(L * 2, 4, 2500, 13, '#4a4a56', GOLD, 0.9, 1.3); for (let n = -9; n < 18; n++) box(n * 48 + 4, -14, 12, 17, '#5a4430', WOOD, 0.9, 1); };
  /** 圣殿院子，殿在后面 */
  const court = (now, { day: d = 0.5 } = {}) => { day(d); far(150); ground(156, '#1d2643'); colonnade(L, 96, 166, 58); colonnade(304, R, 166, 58); temple(200, 186, 0.98, now, { door: 0.4, smoke: 0.6, glow: 0.9 }); };
  /** 美门：高墙当中两扇包铜的高门。open 开多少 */
  const beautiful = (x, y, k, now, open = 0) => at(x, y, 0, () => { g.scale(k, k); wall(-62, -158, 124, 158, '#313b5c', 12); box(-70, -166, 140, 10, '#59607c', STONE, 1, 1.4); box(-40, -128, 80, 128, '#0a0f1f', GOLD, 1, 1.6); if (open > 0.01) { const q = g.createLinearGradient(0, -128, 0, 0); q.addColorStop(0, `rgba(190,140,86,${open})`); q.addColorStop(1, `rgba(255,226,158,${open})`); box(-39, -127, 78, 127, q); at(0, -8, 0, () => { g.scale(0.36, 0.36); temple(0, 0, 1, now, { door: 0.5 }); }); } for (const e of [-1, 1]) { const w = lerp(39, 11, open); const X = e < 0 ? -40 : 40 - w; box(X, -128, w, 128, '#7a4e2c', BRONZE, 1, 1.5); for (let n = 0; n < 4; n++) { box(X + w * 0.14, -122 + n * 31, w * 0.72, 24, '#94643a', '255,206,140', 0.95, 1); if (open < 0.6) { ell(X + w / 2, -110 + n * 31, 5, 5); ink('255,220,160', 0.9, 1); for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU; ell(X + w / 2 + Math.cos(t) * 5, -110 + n * 31 + Math.sin(t) * 5, 1.5, 1.5); fill('rgba(255,220,160,0.9)'); } } } } box(-50, -138, 100, 11, '#8a6c38', GOLD, 1, 1.4); for (let n = 0; n < 4; n++) box(-66 - n * 8, n * 5, 132 + n * 16, 5.4, '#39425f', STONE, 0.9, 0.9); });
  const roofs = (now, d = 0) => { if (d) day(d); else sky(1); for (const [x, y, k] of [[42, 124, 0.3], [70, 122, 0.26], [88, 126, 0.3]]) house(x, y, k, now, { stair: 0, lit: d ? 0.2 : 0.9 }); };
  /** 楼上的屋子里面 */
  const upper = (now, { open = 0.2, day: d = 0 } = {}) => { room(now, { FY: 196, door: 352, open, win: 60, view: () => roofs(now, d) }); jar(18, 206, 36, 0.95); jar(-8, 210, 28, 0.9); jar(-60, 208, 34, 0.9); box(178, 124, 46, 5, '#5a4430', WOOD, 1, 1.1); lamp(200, 118, now, 1, 1); for (const x of [-170, 520, 700]) { box(x, 124, 46, 5, '#5a4430', WOOD, 1, 1.1); lamp(x + 22, 118, now, 1, 1); } };
  /** 那座房子的外面：下面一层、楼上一间，屋外一道石阶 */
  const loft = (x, y, k, now, lit = 1) => at(x, y, 0, () => { g.scale(k, k); wall(-76, -62, 152, 62, '#22304f', 10); seg(-80, -62, 80, -62, STONE, 1, 3); wall(-30, -118, 98, 56, '#263558', 10); seg(-35, -118, 73, -118, STONE, 1, 3); haze(24, -90, 90, 54, 0.8 * lit); for (const e of [6, 38]) { box(e, -106, 18, 24, `rgba(246,206,128,${0.15 + 0.8 * lit})`, GOLD, 1, 1.2); } box(-24, -98, 18, 36, `rgba(246,206,128,${0.1 + 0.85 * lit})`, GOLD, 1, 1.2); box(26, -38, 20, 38, '#0a1022', WOOD, 1, 1.4); for (let n = 0; n < 9; n++) box(-76 - (9 - n) * 8, -6.9 * (n + 1), 8 * (9 - n) + 2, 6.9, '#2f3b5c', STONE, 0.85, 0.9); for (let e = -68; e < 76; e += 14) { ell(e, -56, 2.4, 2.4); fill('#7a5a3a'); } });
  const stairs = (x, y, k) => (t) => t < 0.25 ? [x + lerp(-230, -152, t / 0.25) * k, y + lerp(16, -2, t / 0.25) * k] : t < 0.75 ? [x + lerp(-152, -72, (t - 0.25) / 0.5) * k, y + lerp(-2, -68, (t - 0.25) / 0.5) * k] : [x + lerp(-72, -15, (t - 0.75) / 0.25) * k, y - 72 * k];
  /** 公会 */
  const council = (now, { come = 1, press = 0 } = {}) => { g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 330, '#1d2747', 20); for (const x of [-250, -140, -30, 430, 540, 650]) { box(x - 11, -200, 22, 370, '#39425f', STONE, 0.9, 1.3); box(x - 17, 160, 34, 11, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#23294a'; g.fillRect(L * 2, 170, 2500, 500); seg(L, 170, R, 170, STONE, 0.8, 1.2); for (const x of [40, 360]) { box(x - 18, 92, 36, 5, '#5a4430', WOOD, 1, 1); lamp(x, 86, now, 1, 0.9); } tiers(now, come, press); T.priest(200, 118, come, 7.4); };
  /** 公家的监牢外面。门在 x=200，底在 y=214 */
  const jail = (now, { open = 0, glow = 0, bar = 1, day: d = 0 } = {}) => { if (d) day(d); else sky(1); wall(L, 40, 1240, 174, '#27314f', 18); box(L, 30, 1240, 11, '#4a5170', STONE, 1, 1.4); for (const x of [-230, -90, 62, 338, 480, 620]) { box(x - 13, 84, 26, 22, '#070b18', STONE, 1, 1.5); for (const e of [-5, 4]) seg(x + e, 84, x + e, 106, '176,186,212', 1, 1.8); } W.door(200, 214, 70, 112, { open, glow }); if (open < 0.1) { box(158, 158, 84, 9, '#7a5a38', '240,196,140', bar, 1.4); for (const e of [160, 232]) box(e, 152, 8, 20, '#4a5170', STONE, bar, 1.2); } paving(214, '#1f2644'); };
  const cell = (now, o = {}) => { W.cell(224, o); W.wallRing(34, 128); W.wallRing(366, 128); };
  /** 城门：两边方塔，方的门洞，一条大横石 */
  const cityGate = (x, y, k, now, { lit = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-62, 26]) { wall(e, -122, 36, 122, '#364264', 12); for (const d of [0, 13, 26]) box(e + d, -130, 9, 9, '#364264', STONE, 0.95, 1); box(e + 15, -92, 6, 14, '#0a1022', GOLD, 0.7, 0.9); } wall(-26, -104, 52, 104, '#2f3a5a', 12); const q = g.createLinearGradient(0, -70, 0, 0); q.addColorStop(0, `rgba(150,110,76,${lit})`); q.addColorStop(1, `rgba(246,206,140,${lit})`); box(-20, -70, 40, 70, '#070b17'); box(-20, -70, 40, 70, q, GOLD, 1, 1.5); box(-27, -80, 54, 11, '#59607c', STONE, 1, 1.3); });
  const outside = (now, { day: d = 0.5 } = {}) => { day(d); far(150, 0.8); wall(L, 104, 480, 92, '#2b3554', 14); for (let e = L; e < 58; e += 20) box(e, 95, 12, 10, '#2b3554', STONE, 0.9, 1); at(-150, 104, 0, () => { g.scale(0.62, 0.62); for (const [x, k] of [[-190, 1], [-60, 1.1], [80, 0.95]]) house(x, 0, k, now, { stair: 0, lit: 0.4 }); }); cityGate(70, 200, 0.96, now); g.fillStyle = '#212a48'; g.fillRect(L * 2, 194, 2500, 500); seg(L, 194, R, 194, STONE, 0.7, 1.2); T.stones(204, 70, 21, 34, 0.7); };
  /** 地中海的港口 */
  const harbour = (now, { sail = 0.05, day: d = 0.5, ship: sh = 1, x = 290 } = {}) => { day(d); hills(168, 120, R + 200, 0.6); water(0, 6, 0.06, 172); if (sh) W.voyage(x, 206, 1.05, now, sail); quad([[L * 2, 196], [120, 196], [146, 214], [146, 330], [L * 2, 330]], '#2c3654', STONE, 0.95, 1.4); for (let n = 0; n < 4; n++) { seg(L, 216 + n * 17, 146, 216 + n * 17, STONE, 0.3, 0.8); for (let x0 = L + (n % 2) * 20; x0 < 140; x0 += 40) seg(x0, 216 + n * 17, x0, 233 + n * 17, STONE, 0.22, 0.8); } for (const [x0, k] of [[-300, 1.1], [-160, 1], [-30, 0.95]]) house(x0, 196, k, now, { lit: 0.6 }); bale(56, 200, 26, 18); bale(76, 200, 18, 13); jar(96, 202, 26, 1); jar(108, 204, 22, 1); at(126, 200, 0, () => { box(-6, -15, 12, 16, '#59607c', STONE, 1, 1.2); ell(0, -15, 8, 3); fill('#6a718c'); ink(STONE, 1, 1.1); }); };
  const HWY = (t) => [lerp(-60, 470, t), 246 - 52 * ease(t) + Math.sin(t * 7) * 6];
  const highway = (now, { day: d = 0.5 } = {}) => { day(d); far(160, 0.9); ground(166, '#1b2544'); T.tufts(176, 90, now, 50); for (const [x, y, k] of [[60, 190, 0.8], [230, 184, 0.6], [350, 262, 1]]) olive(x, y, k, now); W.road((t) => [lerp(L, R, t), 246 - 52 * ease((lerp(L, R, t) + 60) / 530) + Math.sin(((lerp(L, R, t) + 60) / 530) * 7) * 6], (t) => lerp(20, 10, cl(t * 1.1)), { n: 46 }); W.milestone(128, 218, 34); };
  const foreign = (now, { day: d = 0.4, idol = 1 } = {}) => { day(d); far(140, 0.7); ground(150, '#1c2542'); W.temple(200, 178, 150, 96, 1); for (const [x, y, w, h] of [[-330, 190, 100, 50], [-210, 194, 92, 46], [-96, 192, 96, 50], [22, 196, 92, 50], [376, 196, 92, 50], [492, 192, 96, 48], [610, 194, 100, 50], [730, 192, 96, 48]]) W.tileHouse(x, y, w, h, 0.8); paving(200, '#232b48'); if (idol) W.altar(200, 206, 34, 26, now, 0.8); };
  const pile = (x, y, k = 1, n = 9) => { haze(x, y - 3 * k, 26 * k, 15 * k, 0.7); for (let m = 0; m < n; m++) { const [a, b] = RND[m + 33], row = m < n * 0.55 ? 0 : m < n * 0.85 ? 1 : 2; T.coin(x + (a - 0.5) * (34 - row * 11) * k, y - row * 4 * k + (b - 0.5) * 5 * k, 5.6 * k); } };
  const tableTop = (y) => { g.fillStyle = '#3a2c26'; g.fillRect(L * 2, y, 2500, 500); seg(L, y, R, y, WOOD, 1, 2.2); for (let n = 1; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 20) pts.push([x, y + n * (5 + n * 0.8) + Math.sin(x * 0.02 + n * 2) * 1.6]); path(pts); ink(WOOD, 0.24, 0.8); } };
  /** 叠好放在地上的外衣 */
  const fold = (x, y, k = 1, c = 0) => at(x, y, 0, () => { g.scale(k, k); const [a, b] = [['#5a4a6e', '214,196,240'], ['#6a4a3a', '236,196,150'], ['#3f5a5e', '176,220,214'], ['#5e5638', '232,216,150']][c % 4]; shape([[-22, 0], [-24, -5, -19, -8], [19, -9], [24, -5, 22, 0]]); g.closePath(); fill(a); ink(b, 1, 1.2); shape([[-19, -8], [-20, -13, -14, -15], [16, -15], [20, -12, 19, -9]]); g.closePath(); fill(a); ink(b, 1, 1.2); for (const e of [-9, 9]) seg(e, -15, e - 1, -1, b, 0.75, 2); });
  /** 把别的章现成的一刻原样演在这里。create、beats 从那一章 import，n 是第几刻；o 是标识 */
  const replay = (create, beats, n) => { let f = null, last = 0, t = 0; const same = n > 0 && beats[n - 1].set === beats[n].set; return ({ s, now, half }) => { if (!f || s < last - 0.2 || now < t) { f = create(g, {}); if (same) { f.go(n - 1); for (let m = 0; m < 60; m++) f.step(0.2); } f.go(n); f.step(Math.max(0.001, s)); } else f.step(Math.max(0, now - t)); last = s; t = now; const h = Math.max(200, half); g.save(); g.translate(200 - h, 0); f.paint(h * 2, 290); g.restore(); }; };
  return { ...T, W, HWY, beautiful, breath, cell, cityGate, council, court, crowd, fold, foreign, harbour, highway, hollow, jail, john, judas, loft, outside, paul, paving, peter, pile, porch, replay, shade, snuff, stairs, tableTop, tongue, upper, walkers };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('一个叫提阿非罗的人', 'desk', 6.5),
  b('我写的前一卷书', 'former', 8),
  b('四十天之久', 'forty', 8),
  b('上帝的国的事', 'kingdom', 6.5),
  b('他和他们一同吃饭', 'meal', 6.5),
  b('约翰是用水施洗', 'bapt', 7.5),
  b('为以色列复兴国家吗', 'realm', 6.5),
  b('定下的时候和日期', 'times', 7.5),
  b('直到地的尽头', 'ends', 8),
  b('他就被举了上去', 'rise', 7.5, { up: 1 }),
  b('两个穿白衣的人', 'rise', 6, { up: 1, two: 1 }),
  b('他也要怎样回来', 'rise', 6.5, { up: 1, two: 1, back: 1, cu: 1 }),
  b('那座山叫橄榄山', 'olivet', 7.5),
  b('他们住的那间楼上的屋子', 'stairs', 7),
  b('不住地祷告', 'pray', 7),
  b('约有一百二十人', 'many', 7),
  b('捉拿耶稣的人带路', 'guide', 7),
  b('买了一块地', 'field', 7.5),
  b('没有人住在里面', 'waste', 7.5),
  b('从约翰施洗起', 'along', 8),
  b('于是大家推出两个人', 'two', 6, { out: 1 }),
  b('你知道所有人的心', 'two', 7, { out: 1, know: 1 }),
  b('为这两个人抽签', 'lots', 7),
  b('就和那十一个使徒算在一起', 'twelve', 7),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), rise: { up: 0, two: 0, back: 0 }, two: { out: 0, know: 0 } };
// 十一个使徒围着坐：第 0 个彼得，第 1 个约翰
export const ELEVEN = [[142, 226], [112, 214], [86, 232], [108, 250], [146, 260], [186, 264], [226, 260], [262, 256], [290, 242], [302, 222], [274, 212]];
const LIST = scatter(120, -30, 436, 204, 276, 1201, 13), GUESTS = scatter(14, 40, 330, 206, 222, 87, 20), NEAR = scatter(11, 40, 168, 214, 256, 61, 20);

const sets = (K) => {
  const A = actsProps(K), { g, at, clouds, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K;
  const { W, angel, bird, boat, box, breath, bread, cross, crowd, curve, day, fade, far, ground, haze, hollow, house, jerusalem, jesus, john, jordan, kdoor, lamp, loaf, loft, mat, ox, olive, one, peter, prints, quad, reeds, road, rolled, room, scroll, shape, stairs, stone, tableTop, torch, tufts, upper, village, walkers, wet, wild, coin, purse, judas, troop, fish } = A;
  const eleven = (now, f = (x, y) => [x, y], a = 1) => ELEVEN.forEach(([x, y], n) => { const [u, v] = f(x, y, n); if (n === 0) peter(u, v, now, 6, a); else if (n === 1) john(u, v, now, 5, a); else one(u, v, LAMP, 5, a, now); });
  /** 橄榄山顶：右边近处是山，左边远处是城 */
  const mount = (now, d = 0.6) => { day(d); far(150, 0.8); jerusalem(52, 168, 0.36, now, { lit: 0.6 }); shape([[L, 214], [40, 214, 130, 210], [220, 200, 420, 196], [R, 192], [R, 700], [L, 700]]); g.closePath(); fill('#1f2b48'); ink(PALE, 0.7, 1.2); tufts(222, 60, now, 60); for (const [x, y, k] of [[372, 204, 1.1], [330, 200, 0.8], [440, 208, 1.2], [560, 206, 1], [-60, 220, 1], [-180, 222, 1.1], [24, 226, 0.9]]) olive(x, y, k, now); };
  return {
    desk({ s, now }) {
      g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); A.wall(L, -120, 1240, 280, '#1b2443', 20); tableTop(160); haze(70, 140, 170, 120, 0.8); lamp(44, 176, now, 1, 1.7);
      // 前一卷已经卷好，绑着；新的一卷才写了开头
      rolled(104, 224, 1.7, -0.08); const d = lerp(0.03, 0.74, cl(s / 6.4)); scroll(246, 206, 208, 80, d, 1, 4); const rows = 11, q = d * rows * 4, c = Math.floor(q / rows), r = Math.floor(q % rows), x = 246 + 96 - c * 48 - 40 * (q % 1), y = 206 - 34 + r * 6; seg(x, y, x + 24, y - 42, '226,206,150', 1, 3.2); seg(x, y, x + 5, y - 8, '60,40,28', 1, 2.4); one(x + 34, y - 52, LAMP, 7, 1, now); at(370, 236, 0, () => { ell(0, 0, 14, 6); fill('#3a4462'); ink(STONE, 1, 1.2); ell(0, -2, 8, 3); fill('#05070e'); });
    },
    former({ s, now }) {
      // 上一卷讲过的事排在一条路上：河边、湖上、饼、十字架；金光走过去，最后往上
      day(0.4); far(140, 0.8); ground(146, '#1c2644'); A.stream(150, 172, now); reeds(20, 178, 0.9, now); reeds(44, 182, 0.7, now); reeds(-90, 180, 1, now); boat(104, 170, 0.62, now); g.fillStyle = '#1f2946'; g.fillRect(L, 184, R - L, 300); seg(L, 184, R, 184, STONE, 0.6, 1);
      house(196, 214, 0.72, now, { stair: 1 }); for (const e of [168, 184, 200]) loaf(e, 236 - (e % 3), 8); shape([[262, 214], [280, 182, 304, 180], [328, 182, 350, 214]]); g.closePath(); fill('#27314f'); ink(STONE, 0.8, 1.2); cross(304, 184, 60);
      const t = ramp(s, 0.2, 7.4), P = (q) => (q < 0.75 ? [lerp(16, 344, q / 0.75), 254 - Math.sin((q / 0.75) * Math.PI) * 10] : [lerp(344, 366, (q - 0.75) / 0.25), lerp(254, 74, ((q - 0.75) / 0.25) ** 1.2)]); prints(P, Math.min(t, 0.75), GOLD, 1.2, 0.035); if (t > 0.75) haze(362, 90, 110, 120, (t - 0.75) * 4); const [x, y] = P(t); jesus(x, y - 6, now, 7); NEAR.slice(0, 6).forEach(([u, v], n) => { const q = P(Math.min(0.72, t * 0.94)); light(q[0] - 16 - n * 9 - RND[n][0] * 6, 254 + (n % 3) * 7 - RND[n][1] * 5, 4, LAMP, ramp(s, 1, 2)); });
    },
    forty({ s, now }) {
      // 太阳一回回起落，石墙上的记号添到四十道；他一直在他们中间
      const k = cl(s / 7.2), T0 = k * 5, ph = T0 % 1, up = k >= 1 ? 0.75 : Math.max(0, Math.sin(Math.PI * ph)); day(0.7 * up); const t = k >= 1 ? 0.4 : ph; far(146, 0.9); if (up > 0.02) { const x = lerp(10, 390, t), y = 150 - Math.sin(Math.PI * t) * 112; haze(x, y, 80, 70, 0.8 * up); ell(x, y, 11, 11); fill('#ffe09a'); ink('255,244,214', 1, 1); }
      ground(150, '#1d2744'); olive(28, 206, 1.1, now); olive(-90, 210, 1.2, now); olive(480, 212, 1.2, now); shape([[232, 208], [226, 170, 240, 136], [244, 112, 276, 114], [318, 98, 350, 108], [386, 106, 388, 140], [402, 176, 394, 208]]); g.closePath(); fill('#39435f'); ink(STONE, 1, 1.5); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 9]; seg(248 + a * 120, 126 + c * 70, 258 + a * 120, 124 + c * 70, STONE, 0.3, 0.8); }
      for (let n = 0; n < 40; n++) { const q = ramp(k * 40, n, n + 1), x = 252 + (n % 10) * 13 + RND[n][0] * 3, y = 130 + Math.floor(n / 10) * 19; seg(x, y, x + 1.4, lerp(y, y + 12, q), '255,232,176', q, 2); }
      jesus(142, 228, now, 8.4); NEAR.slice(0, 11).forEach(([, ], n) => { const a = n * 0.5712 + 0.2 + RND[n][0] * 0.3, x = 142 + Math.cos(a) * (50 + RND[n][1] * 30), y = 234 + Math.sin(a) * (20 + RND[n][2] * 14); n === 0 ? peter(x, y, now, 5.6) : one(x, y, LAMP, 4.8, 1, now); });
    },
    kingdom({ s, now }) {
      const k = ramp(s, 0.4, 5); sky(1); far(160, 0.8); ground(166, '#17203c'); kdoor(268, 178, 1.02, lerp(0.05, 1, k), now); jesus(150, 208, now, 8); A.say(150, 208, -0.5, now, GOLD, 1, 70, 14, 0.4); [[54, 214], [78, 236], [40, 246], [104, 250], [134, 258], [70, 262], [168, 254], [22, 226], [198, 246], [100, 222], [10, 256]].forEach(([x, y], n) => { haze(x, y, 20 * k, 14 * k, k); n === 1 ? peter(x, y, now, 5.6) : one(x, y, LAMP, 4.8, 1, now); });
    },
    meal({ s, now }) {
      room(now, { FY: 178, win: 60, door: 344, open: 0.2 }); lamp(200, 108, now, 1, 1); box(178, 114, 46, 5, '#5a4430', WOOD, 1, 1); haze(200, 214, 180, 70, 0.8); ell(200, 222, 104, 25); fill('#5a4a34'); ink('226,190,132', 1, 1.4); ell(200, 222, 94, 21); ink('226,190,132', 0.5, 0.8);
      // 饼一块块传开
      A.fish(240, 219, 0.36, now, 0); A.fish(150, 226, 0.34, now, 0); [[132, 220], [164, 232], [246, 232], [272, 218], [196, 238], [168, 210], [234, 208]].forEach(([x, y], n) => { const k = ramp(s, 0.4 + n * 0.45, 1.8 + n * 0.45); loaf(lerp(200, x, k), lerp(200, y, k) - Math.sin(Math.PI * k) * 12, 9); }); jar(300, 210, 24, 1); jesus(200, 184, now, 8.6);
      [[104, 196], [70, 212], [80, 238], [116, 256], [156, 264], [206, 268], [250, 262], [292, 250], [322, 232], [330, 208], [296, 194]].forEach(([x, y], n) => (n === 0 ? peter(x, y, now, 5.8) : n === 1 ? john(x, y, now) : one(x, y, LAMP, 5, 1, now)));
    },
    bapt({ s, now }) {
      // 左边约旦河，约翰用水；右边那座屋子，风从上面下来
      const k = ramp(s, 2.8, 6.4), c = 1 - ramp(s, 3, 6) * 0.45; day(0.35); far(150, 0.8); ground(156, '#1c2643'); g.save(); shape([[L, 186], [90, 184, 170, 178], [196, 210, 186, 300], [L, 300]]); g.closePath(); g.clip(); A.pool(178, now, '#24457a'); g.restore(); reeds(24, 188, 0.9, now); reeds(176, 206, 0.9, now); reeds(186, 246, 1, now);
      fade(c, () => { one(70, 214, JOHN, 7.4, 1, now); wet(70, 218, now, 1, JOHN); [[108, 226], [132, 212]].forEach(([x, y], n) => { const d = Math.sin(cl(s / 3 - n * 0.4) * Math.PI) * 6; one(x, y + d, LAMP, 5, 1, now); wet(x, y + 5, now, 1, LAMP); }); });
      loft(306, 232, 0.86, now, 0.3 + 0.7 * k); breath(now, k, 320, 150, { w: 90 }); for (const [x, y] of [[272, 244], [300, 252], [330, 246], [356, 254]]) one(x, y, LAMP, 4.6, 1, now);
    },
    realm({ s, now }) {
      // 他们望着城，想的是从前大卫的王位和冠
      const k = ramp(s, 0.6, 4.4); mount(now, 0.5); haze(120, 86, 130 * k, 70 * k, 0.9 * k); fade(k, () => { A.seat(120, 118, 1.25); A.circlet(120, 48, 1.2); }); jesus(282, 226, now, 8.2); [[220, 238], [196, 226], [170, 244], [206, 256], [240, 256], [150, 228], [128, 246], [176, 262], [262, 262], [232, 222], [110, 232]].forEach(([x, y], n) => { n === 0 ? peter(x, y, now, 5.8) : n === 1 ? john(x, y, now) : one(x, y, LAMP, 4.8, 1, now); }); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; ell(lerp(204, 128, q), lerp(226, 122, q) - Math.sin(Math.PI * q) * 14, 1.7, 1.7); fill(`rgba(${LAMP},${0.8 * k * Math.sin(Math.PI * q)})`); }
    },
    times({ s, now }) {
      // 月亮圆了又缺，日子一天天排到远处；云合上，后面看不见
      const k = ramp(s, 2, 6.4); sky(1); far(176, 0.8); ground(182, '#17203c'); for (let n = 0; n < 7; n++) { const x = 40 + n * 53, y = 92 - Math.sin((n / 6) * Math.PI) * 38, f = 1 - Math.abs(n - 3) / 3.3, q = ramp(s, n * 0.22, 0.7 + n * 0.22); fade(q, () => { haze(x, y, 34, 30, 0.5 * f); ell(x, y, 13, 13); fill('#2a3350'); ink(PALE, 0.6, 0.8); g.save(); ell(x, y, 13, 13); g.clip(); ell(x + (n < 3 ? 1 : -1) * 26 * (1 - f), y, 13, 13); fill('#e9d7a6'); g.restore(); }); }
      haze(200, -30, 330, 120, 0.8 * k); g.save(); g.translate(0, 58); clouds(k, lerp(260, 0, k)); g.translate(46, 34); clouds(k * 0.95, lerp(260, 0, k)); g.restore(); jesus(200, 222, now, 8); [[90, 230], [120, 246], [60, 250], [150, 256], [250, 256], [284, 244], [312, 230], [340, 250], [104, 262], [222, 266], [178, 264]].forEach(([x, y], n) => (n === 0 ? peter(x, y, now, 5.6) : one(x, y, LAMP, 4.8, 1, now)));
    },
    ends({ s, now }) {
      // 从耶路撒冷出去：犹太的山、撒玛利亚的村子、海、再过去的岸
      const k = ramp(s, 0.2, 7.4); sky(1); hills(96, L, R, 0.6); g.fillStyle = '#121c38'; g.fillRect(L, 95, R - L, 20); g.save(); g.beginPath(); g.rect(L * 2, 104, 2500, 60); g.clip(); water(0, 4, 0.03, 108); g.restore(); W.voyage(252, 126, 0.32, now, 1); shape([[L, 160], [60, 146, 150, 152], [260, 160, 420, 146], [R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#1b2644'); ink(PALE, 0.6, 1); village(300, 180, 0.42, k > 0.4 ? 1 : 0.1, now, 0.2); olive(236, 206, 0.6, now); olive(212, 200, 0.5, now); jerusalem(110, 240, 0.52, now); 
      const P = (t) => (t < 0.45 ? [lerp(120, 290, t / 0.45), lerp(248, 188, t / 0.45) + Math.sin((t / 0.45) * Math.PI) * 16] : t < 0.75 ? [lerp(290, 250, (t - 0.45) / 0.3), lerp(188, 118, (t - 0.45) / 0.3)] : [lerp(250, 70, (t - 0.75) / 0.25), lerp(118, 90, (t - 0.75) / 0.25)]); for (let q = 0; q < k; q += 0.014) { const [x, y] = P(q); ell(x, y, 1.6, 1.3); fill(`rgba(${GOLD},0.9)`); } const [x, y] = P(k); light(x, y, 4, GOLD, 1); [[70, 88, 0.96], [20, 90, 0.97], [130, 88, 0.92], [180, 90, 0.9], [330, 90, 0.98], [-60, 90, 0.98], [470, 92, 0.99], [380, 88, 0.99]].forEach(([u, v, d]) => { const q = ramp(k, d - 0.1, d); haze(u, v, 30 * q, 18 * q, q); light(u, v, 3, GOLD, q); });
    },
    rise({ s, now, p }) {
      const y = lerp(204, -34, p.up), c = ramp(p.up, 0.35, 0.9); mount(now, 0.62); haze(214, lerp(190, 40, p.up), 150, 110, 0.9 * (1 - 0.4 * c)); const E = [[214 - 74, 236], [168, 254], [112, 252], [196, 262], [228, 264], [262, 258], [292, 246], [306, 228], [88, 236], [250, 236], [130, 226]];
      if (p.up < 0.97) { for (let n = 1; n < 12; n++) { ell(214 + Math.sin(n * 1.7) * 3, y + n * 13, 1.9, 1.9); fill(`rgba(${GOLD},${(0.75 - n * 0.06) * cl(p.up * 4)})`); } one(214, y, GOLD, 8.6, 1, now); }
      // 一朵云把他接走：云从两边合过来
      fade(c, () => { for (const [dx, dy, w] of [[-104, 16, 26], [92, 20, 30], [-66, 6, 34], [58, 8, 38], [-18, -4, 40], [24, 14, 44], [-44, 20, 32]]) { const x = 214 + dx + Math.sign(dx) * (1 - c) * 90 + Math.sin(now * 0.4 + dx) * 2, v = 46 + dy; ell(x, v, w, w * 0.46); fill('#33436e'); for (let n = 0; n < 4; n++) { ell(x, v + n * 1.5, w * (1 - n * 0.18), w * 0.46 * (1 - n * 0.18), 0, Math.PI * 1.02, Math.PI * 1.98); ink(n ? LAMP : HOLY, n ? 0.3 : 0.95, n ? 0.8 : 1.5); } } haze(214, 34, 120, 50, 0.7, HOLY); });
      if (p.back > 0.01) for (let n = 0; n < 20; n++) { const q = n / 20; if (q < p.back) { const u = (now * 0.12 + q) % 1; ell(214 + Math.sin(u * 8) * 3, lerp(70, 206, u), 2.8, 2.8); fill(`rgba(${GOLD},${0.85 * Math.sin(Math.PI * u)})`); } } if (p.back > 0.01) { haze(214, 208, 90 * p.back, 34 * p.back, p.back); haze(214, 52, 150, 70, p.back); }
      E.forEach(([x, v], n) => { const d = p.two * 0; (n === 0 ? peter(x, v + d, now, 6) : n === 1 ? john(x, v, now) : one(x, v, LAMP, 5, 1, now)); }); angel(58, 214, now, p.two, 0.62); angel(356, 226, now, p.two, 0.62);
    },
    olivet({ s, now }) {
      // 山在东（右），城在西（左），中间一道谷；十一个人走下来
      day(0.45); far(134, 0.8); shape([[196, 238], [250, 150, 330, 134], [420, 122, 520, 150], [R, 190], [R, 700], [L, 700], [L, 250], [120, 252, 196, 238]]); g.closePath(); fill('#22304e'); ink(PALE, 0.75, 1.2); jerusalem(92, 214, 0.62, now); for (const [x, y, k] of [[300, 168, 0.7], [334, 156, 0.8], [368, 172, 0.9], [392, 150, 0.8], [352, 200, 0.9], [272, 196, 0.6], [470, 180, 1], [560, 200, 1], [420, 206, 1]]) olive(x, y, k, now);
      const P = curve([322, 146], [316, 236], [240, 268], [112, 220]); road(P, 9, 15); const t = 0.12 + 0.88 * ramp(s, 0, 7); prints(P, Math.max(0.02, t - 0.26), LAMP, 0.9, 0.04); walkers(P, t, Array.from({ length: 11 }, (_, n) => [n * 0.024, (n % 3) * 4 - 7, n === 0 ? PETER : LAMP, n ? 4.4 : 5.4]), now);
    },
    stairs({ s, now }) {
      sky(1); moon(60, 50, 0.9); far(168, 0.7); for (const [x, k] of [[-300, 1], [-180, 1.1], [-60, 0.9], [420, 1], [540, 1.1], [660, 1]]) house(x, 232, k, now, { lit: 0.4 }); ground(234, '#1a2340'); loft(236, 236, 1.3, now, 0.5 + 0.5 * ramp(s, 2, 6)); const P = stairs(236, 236, 1.3), t = 0.3 + cl(s / 6.6) * 1.12; for (let n = 0; n < 11; n++) { const q = t - n * 0.036; if (q <= 0 || q >= 1) continue; const [x, y] = P(q); n === 0 ? peter(x, y - 6, now, 6) : n === 1 ? john(x, y - 6, now) : one(x, y - 6, LAMP, 5, 1, now); } [[246, 118], [286, 116], [264, 124]].forEach(([x, y], n) => light(x, y, 3.4, n ? LAMP : PETER, ramp(t, 1 + n * 0.08, 1.1 + n * 0.08))); 
    },
    pray({ s, now }) {
      upper(now); const k = ramp(s, 1, 4.6); haze(200, 224, 200, 70, 0.3 + 0.7 * k); mat(200, 240, 100); eleven(now, (x, y) => [200 + (x - 200) * lerp(1.45, 1, k), y]); [[202, 214], [226, 224], [180, 236], [244, 238], [212, 244]].forEach(([x, y], n) => one(x, y, n ? WOMAN : MARY, n ? 4.6 : 6, 1, now)); [[330, 246], [344, 226], [58, 252], [48, 224]].forEach(([x, y]) => one(x, y, '214,226,180', 4.8, 1, now));
      [...ELEVEN, [202, 214], [226, 224], [330, 246], [58, 252]].forEach(([x, y], n) => { for (let m = 0; m < 4; m++) { const q = (now * 0.12 + m / 4 + n * 0.17) % 1; ell(lerp(x, 200 + (x - 200) * 0.5, q) + Math.sin(q * 6 + n) * 3, y - 10 - q * 150, 1.7, 1.7); fill(`rgba(255,236,190,${0.85 * k * Math.sin(Math.PI * q)})`); } });
    },
    many({ s, now }) {
      upper(now, { open: 0.5 }); LIST.forEach(([x, y, t], n) => { if (Math.hypot(x - 200, (y - 232) * 1.6) < 30) return; const k = ramp(s, (n % 40) * 0.07, 1.4 + (n % 40) * 0.07); light(lerp(352, x, k), lerp(196, y, k), n % 7 === 3 ? 3.4 : 3.7, n % 7 === 3 ? WOMAN : LAMP, k); }); const q = ramp(s, 3, 5); haze(200, lerp(236, 214, q), 80, 46, q, PETER); peter(200, lerp(240, 216, q), now, lerp(6, 9.5, q)); A.say(200, 216, -0.3, now, PETER, q, 90, 16, 0.5); A.say(200, 216, Math.PI + 0.3, now + 1, PETER, q, 90, 16, 0.5);
    },
    guide({ s, now }) {
      sky(1); moon(330, 44, 1); far(160, 0.7); ground(166, '#161f3a'); jerusalem(20, 178, 0.34, now, { lit: 0.7 }); for (const [x, y, k] of [[300, 192, 1.1], [344, 200, 1.2], [386, 190, 1], [270, 184, 0.8], [450, 200, 1.2], [540, 196, 1]]) olive(x, y, k, now); const x = lerp(20, 176, ramp(s, 0, 6)); troop(x - 66, 232, now, { n: 13, w: 116, walk: 1 }); judas(x + 24, 236, now, 1, 6); one(342, 236, GOLD, 7.6, 1, now); haze(342, 236, 70, 40, 0.7); for (const [u, v] of [[372, 246], [318, 250], [388, 226]]) one(u, v, LAMP, 4.4, 1, now);
    },
    field({ s, now }) {
      // 钱换来一块地；光在那块地上灭了，钱袋空着
      const k = ramp(s, 0.4, 3), d = ramp(s, 3.6, 5.6); day(0.22 * (1 - d)); far(142, 0.8); ground(148, '#1b2340'); jerusalem(330, 160, 0.3, now, { lit: 0.6 }); quad([[70, 184], [312, 178], [372, 262], [18, 268]], d > 0 ? '#3a2430' : '#3a3038', '206,150,120', 0.9, 1.4); for (let n = 1; n < 9; n++) seg(lerp(70, 18, n / 9), lerp(184, 268, n / 9), lerp(312, 372, n / 9), lerp(178, 262, n / 9), '206,150,120', 0.4, 1.2); for (const [x, y, q] of [[70, 184, 1], [312, 178, 1], [372, 262, 1.3], [18, 268, 1.3]]) stone(x, y + 4, q, Math.round(x));
      purse(56, 230, 1.1, 1 - k * 0.85); for (let n = 0; n < 9; n++) { const q = ramp(k, n * 0.08, 0.3 + n * 0.08), [a, c] = RND[n + 80], x = lerp(60, 112 + a * 80, q), y = lerp(214, 206 + c * 44, q) - Math.sin(Math.PI * q) * 30; coin(x, y, 5, 0.42, q > 0.02 ? 1 : 0); } A.snuff(256, 224, '222,142,150', 7, d, now); haze(256, 230, 100, 40, 0.8 * d, '120,24,30');
    },
    waste({ s, now }) {
      // 从前有人住的院子：灯灭了，门板倒了，荆棘长上来
      const k = ramp(s, 0.4, 6.2); day(0.3 * (1 - k)); far(156, 0.8); ground(162, '#1a213c'); house(206, 224, 1.9, now, { lit: 1 - ramp(s, 0.2, 2), stair: 1 }); at(170, 226, lerp(0, -1.18, ramp(s, 1.4, 3.4)), () => { box(-2, -58, 34, 58, '#5a4430', WOOD, 1, 1.4); for (const e of [8, 18]) seg(e, -56, e, -2, '30,20,18', 0.8, 1); }); g.fillStyle = `rgba(20,28,52,${0.5 * k})`; g.fillRect(100, 128, 210, 96); for (const [x, y] of [[112, 128], [128, 126], [286, 126], [300, 130]]) { ell(x, y - 2, 12 * k, 6 * k); fill('#1a213c'); }
      for (let n = 0; n < 22; n++) { const [a, c, e] = RND[n + 120], x = 66 + n * 13 + a * 8, y = 232 + c * 24, h = (22 + e * 34) * ramp(s, 2 + a * 2.4, 5 + a * 1.4), w = (a - 0.5) * 22; if (h < 1) continue; shape([[x, y], [x + w * 0.2, y - h * 0.6, x + w, y - h]]); ink('150,160,120', 1, 1.6); for (let m = 1; m < 6; m++) { const q = m / 6, u = x + w * q * q, v = y - h * q; seg(u, v, u + (m % 2 ? 5 : -5), v - 4, '176,186,140', 0.9, 1.1); } } jar(330, 236, 30, 0.7); seg(322, 214, 336, 226, '20,28,52', k, 3);
    },
    along({ s, now }) {
      // 从约旦河边到升天的那座山：金脚印旁边，一直有另外的脚印陪着
      const t = ramp(s, 0.2, 7.4); day(0.45); far(140, 0.9); ground(146, '#1c2745'); g.save(); shape([[L, 176], [60, 178, 96, 196], [110, 226, 70, 300], [L, 300]]); g.closePath(); g.clip(); A.pool(174, now, '#24457a'); g.restore(); reeds(92, 204, 0.9, now); reeds(20, 184, 0.7, now); village(214, 176, 0.4, 0.5, now); shape([[270, 224], [320, 166, 366, 162], [430, 160, 520, 210], [R, 216], [R, 300], [270, 300]]); g.closePath(); fill('#25324f'); ink(PALE, 0.7, 1.1); olive(392, 182, 0.8, now); olive(316, 204, 0.6, now);
      const P = curve([70, 214], [140, 300], [250, 260], [362, 166]), Q = (q) => { const [x, y] = P(q); return [x + 3, y + 16 - q * 5]; }; prints(P, t, GOLD, 1.5, 0.045); prints(Q, t, LAMP, 1.3, 0.045); const [x, y] = P(t), [u, v] = Q(Math.max(0.01, t - 0.04)), e = ramp(s, 6, 7.6); if (e > 0) haze(362, 60, 90, 80, e); jesus(x, lerp(y - 8, 66, e), now, 6.6); one(u, v - 6, LAMP, 5.6, 1, now); one(Q(Math.max(0.01, t - 0.1))[0], Q(Math.max(0.01, t - 0.1))[1] - 3, LAMP, 5.2, 1, now);
    },
    two({ s, now, p }) {
      upper(now); GUESTS.forEach(([x, y], n) => light(x, y - 2, 3.4, n % 4 === 2 ? WOMAN : LAMP, 0.7)); eleven(now, (x, y, n) => [200 + (x - 200) * 1.5, y + 2]); const y = lerp(204, 242, p.out), d = lerp(16, 58, p.out); haze(200, 246, 130 * p.out, 40 * p.out, 0.9 * p.out); if (p.know > 0.01) { for (const e of [-1, 1]) { haze(200 + e * d, y, 64, 44, 0.9 * p.know, HOLY); for (let n = 0; n < 12; n++) { const q = (now * 0.16 + n / 12) % 1; light(200 + e * d + (RND[n + (e > 0 ? 20 : 0)][0] - 0.5) * 64 * (1 - q * 0.8), lerp(30, y - 8, q), 1.5, HOLY, 0.95 * p.know * Math.sin(Math.PI * q)); } } } for (const e of [-1, 1]) { one(200 + e * d, y, '214,232,255', lerp(5, 8.4, p.out), 1, now); light(200 + e * d, y, 3.6 * p.know, HOLY, p.know); }
    },
    lots({ s, now }) {
      // 罐子里两块石子，摇，掉出来一块
      upper(now); mat(200, 252, 96); const sh = 1 - ramp(s, 2.2, 2.8), w = Math.sin(s * 14) * 0.09 * sh, k = ramp(s, 2.8, 4.4); at(176, 238, w, () => { shape([[-26, -46], [-46, -26, -34, -4], [-18, 2, 0, 2], [18, 2, 34, -4], [46, -26, 26, -46]]); g.closePath(); fill('#6a4632'); ink('240,196,140', 1, 1.6); ell(0, -46, 26, 8); fill('#1a1218'); ink('240,196,140', 1, 1.5); for (const q of [-30, -24]) seg(-38, q, 38, q, '240,196,140', 0.5, 1); });
      const P = (t) => [lerp(182, 252, t), lerp(192, 246, t) - Math.sin(Math.PI * t) * 40]; if (s > 2.7) { const [x, y] = P(k); haze(x, y, 44 * k, 26 * k, k); at(x, y, k * 5, () => { quad([[-10, 3], [-8, -6], [2, -8], [11, -3], [9, 6], [-4, 8]], '#8a94b0', '255,236,190', 1, 1.8); }); }
      one(110, 222, '214,232,255', 7, lerp(1, 0.75, k), now); one(300, 222, '214,232,255', lerp(7, 9, k), 1, now); haze(300, 222, 70 * k, 44 * k, k); for (let n = 0; n < 8; n++) { const q = n / 8; if (q < ramp(s, 4.2, 5.8)) light(lerp(258, 292, q), lerp(240, 226, q), 1.7, GOLD, 1); } [[42, 220], [60, 244], [338, 250], [356, 226], [78, 210], [24, 250]].forEach(([x, y], n) => (n ? one(x, y, LAMP, 5, 1, now) : peter(x, y, now)));
    },
    twelve({ s, now }) {
      upper(now); haze(200, 236, 190, 60, 0.8); const k = ramp(s, 0.6, 4), S = Array.from({ length: 12 }, (_, n) => { const t = Math.PI * (0.62 + (n / 12) * 2); return [200 + Math.cos(t) * 122, 236 + Math.sin(t) * 30]; }); S.forEach(([x, y], n) => { if (n === 9) return; n === 2 ? peter(x, y, now, 6) : n === 3 ? john(x, y, now) : one(x, y, LAMP, 5.2, 1, now); });
      const [x, y] = S[9], u = lerp(200, x, k), v = lerp(206, y, k); haze(x, y, 40 * k, 24 * k, k); one(u, v, k > 0.96 ? LAMP : '214,232,255', lerp(8, 5.6, k), 1, now); for (let n = 0; n < 9; n++) { const q = n / 9; if (q < k * 0.86) light(lerp(200, x, q), lerp(206, y, q), 1.6, GOLD, 0.9); }
    },
  };
};
// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const CLOSE = { rise: [1.12, 207, 150, 130] };
for (const n of Object.keys(CLOSE)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(CLOSE)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
