// 《马太福音》第 15 章故事版的画面：没洗的手和作废的诫命、从心里出来的、连根拔掉、瞎子领瞎子、一直跟在后面喊的迦南妇人、放在他脚前的人、七个饼。
// 光的说法与共用布景见 matthew-12.js。迦南妇人 浅桃，她的女儿 一点小的暖白；从心里出来的恶事只画成红黑的影。
// 「人里面」画成剖开的一间屋：楼上的灯是心，楼下是肚子，食物从楼下过去，碰不到灯。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, JOHN, PHAR, RND, STONE, WOOD } from './luke-3.js';
import { DISC, EARTH, GRAIN, PEACH } from './luke-8.js';
import { GREEN, SIN, mt } from './matthew-12.js';

const CHILD = '255,244,220', WAN = '134,140,170', ELDER = '214,196,150', MOTHER = '244,190,206';

export const BEATS = [
  { at: '从耶路撒冷来到耶稣那里', set: 'come', dur: 7, p: {} },
  { at: '他们吃饭的时候不洗手', set: 'meal', dur: 7, p: {} },
  { at: '要孝敬父亲和母亲', set: 'honour', dur: 7.5, p: {} },
  { at: '已经许给上帝的东西', set: 'gift', dur: 8, p: {} },
  { at: '把上帝的话作废了', set: 'void', dur: 7, p: {} },
  { at: '用嘴唇尊敬我', set: 'lips', dur: 7.5, p: {} },
  { at: '进到嘴里的，不能使人不洁净', set: 'inout', dur: 7.5, p: {} },
  { at: '听了这话很反感', set: 'offend', dur: 6.5, p: {} },
  { at: '都要连根拔掉', set: 'uproot', dur: 7.5, p: {} },
  { at: '瞎子领瞎子', set: 'pit', dur: 8, p: {} },
  { at: '请把这个比喻给我们讲明白', set: 'peter', dur: 6, p: {} },
  { at: '都是到肚子里去', set: 'house', dur: 8, p: { food: 1 } },
  { at: '是从心里出来的，这些才', set: 'house', dur: 7, p: { out: 1 } },
  { at: '偷盗、作假见证', set: 'seven', dur: 8, p: {} },
  { at: '至于不洗手吃饭', set: 'dust', dur: 7, p: {} },
  { at: '退到推罗和西顿一带去', set: 'coast', dur: 7.5, p: {} },
  { at: '我的女儿被鬼附着', set: 'cry', dur: 7.5, p: {} },
  { at: '一句话也不回答她', set: 'silent', dur: 7, p: {} },
  { at: '她一直跟在我们后面喊', set: 'silent', dur: 7, p: { send: 1 } },
  { at: '以色列家迷失的羊', set: 'lost', dur: 7.5, p: {} },
  { at: '主啊，帮帮我', set: 'bow', dur: 6.5, p: {} },
  { at: '拿儿女的饼丢给小狗', set: 'dogs', dur: 7, p: {} },
  { at: '从主人桌子上掉下来的碎渣', set: 'dogs', dur: 8, p: { crumb: 1, z: 1.75, cx: 200, cy: 206 } },
  { at: '你的信心真大', set: 'bow', dur: 7.5, p: { great: 1 } },
  { at: '她的女儿就好了', set: 'girl', dur: 7.5, p: {} },
  { at: '他上了山，坐在那里', set: 'hill', dur: 7, p: {} },
  { at: '把他们放在他脚前', set: 'hill', dur: 8, p: { lay: 1 } },
  { at: '把荣耀归给以色列的上帝', set: 'glory', dur: 7.5, p: {} },
  { at: '已经三天，没有东西吃了', set: 'three', dur: 8, p: {} },
  { at: '在这荒野里', set: 'desert', dur: 7, p: {} },
  { at: '七个，还有几条小鱼', set: 'loaves', dur: 7, p: {} },
  { at: '他吩咐人群坐在地上', set: 'share', dur: 8, p: {} },
  { at: '并且吃饱了', set: 'full', dur: 7, p: {} },
  { at: '装满了七个筐子', set: 'baskets', dur: 7.5, p: {} },
  { at: '来到马加丹地区', set: 'magadan', dur: 7.5, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { house: { food: 0, out: 0 }, silent: { send: 0 }, bow: { great: 0 }, dogs: { crumb: 0, ...CAM }, hill: { lay: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, M = mt(K);
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const { X, boat, box, bread, curve, cut, day, fade, far, flock, gold, ground, haze, house, jerusalem, lamp, mat, olive, one, prints, quad, road, room, roots, sack, say, shape, soil, stone, stones, temple, thorny, town, tree, tub, tufts } = M;
  const phar = (x, y, now, r = 5.8, a = 1) => one(x, y, PHAR, r, a, now);
  const wife = (x, y, now, r = 9, a = 1) => { haze(x, y, 44, 34, 0.7 * a, PEACH); one(x, y, PEACH, r, a, now); };
  /** 恶事与压着人的影：一缕缕往上散的黑红烟，没有硬边 */
  const shade = (x, y, k, now, a = 1) => { if (a <= 0.01 || k <= 0.02) return; const w = 31 * k, h = 27 * k, v = y - 3 * k; haze(x, v, w * 2.1, h * 2.1, 1.5 * a, '150,34,40'); for (let n = 0; n < 5; n++) { const q = n * 1.26 + now * 0.25; haze(x + Math.cos(q) * w * 0.55, v + Math.sin(q) * h * 0.45, w, h * 0.85, 1.5 * a, '10,4,10'); } for (let n = 0; n < 3; n++) { const q = (now * 0.13 + n / 3) % 1; haze(x + Math.sin(q * 5 + n * 2.3) * w * 0.5, v - h * (0.3 + q * 1.3), w * (0.6 - q * 0.2), h * 0.42, 1.5 * a * Math.sin(Math.PI * q), '22,7,13'); } haze(x, v, w * 0.85, h * 0.75, 1.8 * a, '8,3,8'); };
  /** 矮桌：上面有饼 */
  const board = (x, y, w, n = 4) => { box(x - w, y, w * 2, 8, '#6a4a3a', WOOD, 1, 1.4); for (const e of [-0.86, 0.86]) seg(x + e * w, y + 8, x + e * w, y + 24, WOOD, 1, 4); for (let m = 0; m < n; m++) bread(x + (m - (n - 1) / 2) * ((w * 1.6) / n), y - 4, 11); };
  /** 两块石板，上面刻着字：上帝的诫命 */
  const slabs = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { box(e * 18 - 16, -28, 32, 52, '#4a5170', STONE, 1, 1.5); for (let n = 0; n < 6; n++) for (let m = 0; m < 3; m++) { const [a] = RND[n * 3 + m + 9]; seg(e * 18 - 11 + m * 8, -20 + n * 7.6, e * 18 - 7 + m * 8 + a * 2, -20 + n * 7.6, GOLD, 0.2 + 0.8 * lit, 1.7); } } });
  /** 小狗，头朝 dir，脚在 y=0；eat 头低下去 */
  const dog = (x, y, k, dir, now, eat = 0, c = '#8a6a48') => at(x, y, 0, () => { g.scale(k * dir, k); const ln = '244,214,166'; for (const lx of [-13, -8, 9, 14]) { seg(lx, -11, lx, 0, ln, 1, 4); seg(lx, -11, lx, -0.6, '120,88,58', 1, 2.2); } shape([[-16, -18], [-26, -20, -27, -31 + Math.sin(now * 9) * 3]]); ink(ln, 1, 3); shape([[-17, -12], [-19, -23, -8, -22], [2, -21, 9, -24], [17, -24, 17, -14], [10, -7, 0, -9], [-10, -7, -17, -12]]); g.closePath(); fill(c); ink(ln, 1, 1.4); at(14, -20, eat * 1.15, () => { shape([[-3, 3], [-4, -9, 4, -12], [11, -13, 13, -7], [22, -5, 21, -1], [14, 2, 9, 2], [3, 6, -3, 3]]); g.closePath(); fill(c); ink(ln, 1, 1.4); shape([[2, -11], [-5, -9, -4, 0], [2, 0, 5, -9]]); g.closePath(); fill('#5e442e'); ink(ln, 1, 1.1); ell(10, -7, 1.3, 1.3); fill('#1a1420'); }); });
  const slim = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-11, 0], [-18, -5], [-17, 0], [-18, 5], [-11, 0]]); g.closePath(); fill('#7f93b0'); ink('226,236,250', 1, 1); shape([[-12, 0], [-2, -6, 13, 0], [-2, 6, -12, 0]]); g.closePath(); fill('#8ea4c4'); ink('226,236,250', 1, 1.1); ell(8, -0.8, 1, 1); fill('#0a1022'); });
  const waste = (y) => { hills(y - 6, L, R, 0.8); g.fillStyle = '#4a3a34'; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, EARTH, 0.9, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[(n * 3) % 320], x = L + ((n * 0.618 + a * 0.02) % 1) * 1240, v = y + 8 + b * b * 140; seg(x, v, x + 6 + c * 9, v, EARTH, 0.35, 1.1); } };
  const water = (y, now, c = '#1d3e6a') => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, y + 3 + n * (5 + n) + Math.sin(x * 0.04 + now + n * 1.7) * (1 + n * 0.2)]); path(pts); ink(LAMP, n ? 0.24 : 0.85, 1); } };
  /** 「人里面」的屋：楼上一盏灯（心），楼下空的（肚子），左边进，右边出 */
  const within = (now, dark) => { box(104, 66, 192, 148, '#1b2442', STONE, 1, 1.8); for (let r = 1; r < 14; r++) seg(104, 66 + r * 10.6, 296, 66 + r * 10.6, STONE, 0.12, 0.7); box(96, 56, 208, 10, '#4a4a60', STONE, 1, 1.5); box(104, 138, 192, 8, '#6a4e34', WOOD, 1, 1.3); box(92, 164, 22, 50, '#0a0f20', GOLD, 1, 1.4); box(286, 164, 22, 50, '#0a0f20', GOLD, 1, 1.4); box(268, 84, 36, 36, '#0a0f20', GOLD, 1, 1.5); haze(180, 104, 90, 44, 1 - dark * 0.6); if (dark > 0) haze(180, 104, 90, 46, dark, '150,36,34'); box(160, 124, 40, 14, '#5a4430', WOOD, 1, 1.2); lamp(180, 120, now, 1, 1.9); };

  return {
    come({ s, now }) {
      day(0.5); far(116, 0.9); ground(122, '#26304a'); jerusalem(330, 128, 0.66, now, { lit: 1 }); const P = curve([322, 134], [250, 176], [330, 206], [146, 224]); road(P, 8, 26, 0.9); tufts(134, 120, now, 70); olive(40, 170, 0.8, now); const k = ramp(s, 0, 6.6); for (let n = 7; n >= 0; n--) { const t = 0.12 + k * 0.8 - n * 0.055; if (t < 0.02) continue; const [x, y] = P(t); phar(x + (n % 2 ? 7 : -7) * t, y - 4 - (n % 2) * 5 * t, now, 3 + 3.4 * t); } gold(74, 224, now, 12, 3); for (let n = 0; n < 6; n++) one(28 + (n % 3) * 18, 236 + Math.floor(n / 3) * 12, n === 1 ? JOHN : LAMP, 5, 1, now); say(136, 220, Math.PI, now, PHAR, ramp(s, 5.6, 6.8), 34, 9, 0.4);
    },
    meal({ s, now }) {
      room(now, { FY: 172 }); lamp(60, 106, now, 1, 1.4); box(48, 112, 36, 6, '#5a4430', WOOD, 1, 1); haze(150, 200, 150, 70, 0.8); gold(148, 188, now, 11, 3); board(148, 210, 88, 5); for (let n = 0; n < 9; n++) { const x = 46 + n * 25.5, y = 246 + (n % 2) * 7; one(x, y, n === 2 ? JOHN : LAMP, 6, 1, now); for (let m = 0; m < 4; m++) { const [a, b] = RND[n * 4 + m]; ell(x - 9 + a * 18, y - 10 + b * 5, 1.5, 1.2); fill('#b08a5c'); } const q = (now * 0.35 + n * 0.23) % 1; if (n % 2) bread(x, lerp(204, y - 10, q), 5, Math.sin(Math.PI * q)); } jar(292, 246, 46, 1); shape([[306, 236], [312, 248, 330, 248], [346, 248, 352, 236]]); g.closePath(); fill('#6a4430'); ink('214,150,90', 1, 1.5); ell(329, 236, 23, 5); fill('#2a5a92'); ink('214,150,90', 1, 1.4); const k = ramp(s, 0.6, 2.6); for (let n = 0; n < 5; n++) phar(lerp(430, 292 + (n % 3) * 34, k), 180 + Math.floor(n / 3) * 24, now, 6.2); for (let n = 0; n < 2; n++) say(286, 188, Math.PI, now + n * 0.5, PHAR, ramp(s, 2.4, 3.6), 62, 12, 0.4); // 旁边放着洗手的水和盆，没有人动过
    },
    honour({ s, now }) {
      sky(1); far(186, 0.6); ground(192, '#1c2542'); const k = ramp(s, 0.4, 5.6); haze(200, 60, 200 * k + 40, 130 * k + 20, 0.9, HOLY); slabs(200, 86, 1.36, k); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; light(200 + (n - 4) * 14, lerp(128, 206, q), 1.8, GOLD, k * Math.sin(Math.PI * q)); } haze(200, 222, 80, 44, k); one(184, 218, ELDER, 8.6, 1, now); one(214, 220, MOTHER, 8, 1, now); for (let n = 0; n < 4; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(130, 48, k) + (n > 1 ? 22 : 0), y = 238 + (n > 1 ? 8 : 0); one(x, y, LAMP, 6, 1, now); } bread(200, lerp(268, 242, k), 11, k); // 儿女靠近年老的父母，把饼端过来
    },
    gift({ s, now }) {
      sky(0.7); far(176, 0.6); ground(182, '#1c2542'); temple(322, 184, 0.5, now, { door: 0.5, smoke: 0.5 }); house(74, 192, 0.86, now, { lit: 0.12 }); const k = ramp(s, 1, 5.4), dim = 1 - 0.55 * k; one(58, 224, ELDER, 8, dim, now); one(84, 228, MOTHER, 7.6, dim, now); for (const x of [50, 90]) { ell(x + 2, 246, 10, 3); fill('#1c1620'); ink(GRAIN, 0.8, 1.2); } const x = lerp(146, 262, k); one(x, 226, LAMP, 8, 1, now); sack(x + 24, 236, 1.25); bread(x + 50, 238, 9); bread(x + 58, 232, 8); say(x, 224, Math.PI, now, LAMP, ramp(s, 0, 1) * (1 - ramp(s, 3, 4)), 40, 11, 0.45); prints((q) => [lerp(112, x - 14, q), 242], 1, LAMP, 1, 0.1); for (let n = 0; n < 5; n++) phar(258 + n * 23, 256 + (n % 2) * 5, now, 5.4); // 本该给父母的，说一句「这是供物」就带走了，碗是空的
    },
    void({ s, now }) {
      sky(0.5); ground(214, '#1c1e36'); const k = ramp(s, 0.5, 6); haze(200, 140, 130 * (1 - k) + 10, 110 * (1 - k) + 10, 1); slabs(200, 168, 1.7, 1 - 0.9 * k); for (let n = 0; n < 26; n++) { const c = n % 6, r = Math.floor(n / 6), [a, b, d] = RND[n + 30], q = cl(k * 1.7 - n * 0.028); if (q <= 0) continue; const x = 128 + c * 29 + (r % 2) * 10 + (a - 0.5) * 16, y = 206 - r * 21 + (b - 0.5) * 9; at(lerp(x + (a - 0.5) * 120, x, q), lerp(-30, y, q * q), (1 - q) * 2 + (d - 0.5) * 0.9, () => { shape([[-21, -13], [-6, -16, 6, -12], [14, -10, 22, -14], [19, 0, 22, 12], [8, 9, -4, 14], [-14, 15, -20, 11], [-23, 0, -21, -13]]); g.closePath(); fill(n % 3 ? '#d8bd86' : '#c9a873'); ink('120,90,60', 1, 1.2); for (let m = 0; m < 3; m++) seg(-11, -5 + m * 4.4, 8 + b * 5, -5 + m * 4.4, '104,72,48', 0.9, 1.1); }); } for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1; phar(200 + e * (118 + Math.floor(n / 2) * 24), 226 + (n % 3) * 9, now, 6); } // 人定的规条一张张盖上去，刻着的字看不见了
    },
    lips({ s, now }) {
      sky(0.9); ground(188, '#1a2040'); const k = ramp(s, 0.4, 6); temple(110, 190, 0.86, now, { door: 1, smoke: 0.6, glow: 0.8 }); for (let n = 0; n < 9; n++) { const x = 46 + n * 17, y = 214 + (n % 2) * 12; ring(x, y, 5.6, PHAR, 0.9, 1.3); if (n % 2 === 0) say(x, y - 4, -Math.PI / 2, now + n * 0.2, PHAR, 1, 40, 9, 0.5); const q = cl(k * 1.4 - n * 0.04), X0 = lerp(x, 306 + (n % 3) * 34, q), Y0 = lerp(y, 236 + Math.floor(n / 3) * 12, q) - Math.sin(q * 3.1) * 16; one(X0, Y0, PHAR, 5.4, 1, now); if (q > 0.1) for (let u = 0.2; u < 0.9; u += 0.16) { ell(lerp(x + 8, X0 - 8, u), lerp(y, Y0, u) - Math.sin(u * 3.1) * 6, 1, 1); fill(`rgba(${PHAR},0.35)`); } } // 嘴边的声音留在殿前，里面的光早走远了
    },
    inout({ s, now }) {
      day(0.45); far(120, 0.8); ground(126, '#1e2744'); const k = ramp(s, 0.4, 3), o = ramp(s, 3.6, 6.6); flock(200, 252, 230, 20, 40, now, { r: 3.8, a: 0.8 }); for (let n = 0; n < 3; n++) { const q = cl(k * 1.4 - n * 0.16); bread(lerp(40, 146, q), 176 - n * 3 - Math.sin(q * 3.1) * 20, 10, 1 - cl((q - 0.75) * 4)); } haze(158, 190, 60, 46, 0.8); one(158, 190, LAMP, 15, 1, now); one(300, 180, LAMP, 15, 1 - 0.4 * o, now); if (o > 0) { haze(300, 180, 70 * o, 54 * o, o, '150,36,34'); for (let n = 0; n < 7; n++) { const [a] = RND[n + 40], q = (now * 0.2 + n / 7) % 1; haze(lerp(312, 400, q), 178 - q * 26 + (a - 0.5) * 40 * q, 16 + 30 * q, 11 + 20 * q, o * 1.3 * Math.sin(Math.PI * Math.min(1, q + 0.12)), '120,30,34'); } ell(300, 180, 15, 15); fill(`rgba(58,20,34,${0.72 * o})`); } gold(66, 160, now, 12, 3); say(66, 160, 0.3, now, GOLD, 1 - k, 40, 16, 0.6); // 吃进去的弄不脏人；说出来的，把自己染黑了
    },
    offend({ s, now }) {
      day(0.35); far(116, 0.8); ground(122, '#1c2442'); const k = ramp(s, 0.6, 5); gold(96, 200, now, 12, 3); for (let n = 0; n < 4; n++) { const x = 134 + (n % 2) * 18, y = 194 + n * 12; one(x, y, n === 1 ? JOHN : LAMP, 5.8, 1, now); if (n < 2) say(x, y, Math.PI, now + n * 0.4, LAMP, ramp(s, 1, 2.4), 26, 9, 0.5); } haze(322, 204, 90, 66, 0.9 * k, FOE); for (let n = 0; n < 9; n++) { const x = lerp(222 + (n % 3) * 24, 296 + (n % 3) * 26, k), y = 178 + Math.floor(n / 3) * 24 + (n % 2) * 5; phar(x, y, now, 6); if (n % 2 === 0) say(x, y, -Math.PI / 2, now + n * 0.2, FOE, k, 20, 7, 0.6); } prints((q) => [lerp(230, 296, q), 254], k, PHAR, 1, 0.14);
    },
    uproot({ s, now }) {
      day(0.75); K.dawn(0.4); far(148, 0.8); soil(196, '#3e2a20'); const k = ramp(s, 1, 6); for (const x of [58, 128, 330]) { tree(x, 196, 0.7, now, { fruit: '#6a4468' }); roots(x, 197, 1, 7, EARTH, 0.7); } const y = lerp(196, 128, k); haze(234, 20, 120 * k + 1, 110 * k + 1, k, HOLY); if (k > 0.03) { shape([[206, 196], [214, 218, 232, 222], [252, 220, 262, 196]]); g.closePath(); fill('#1a1216'); ink(EARTH, 1, 1.5); } at(234, y, 0.34 * k, () => { for (const [e, h] of [[-1, 60], [1, 68], [-0.4, 78], [0.6, 48], [-1.5, 40]]) { const p = []; for (let u = 0; u <= 1.001; u += 0.08) p.push([e * Math.sin(u * 3) * 24, -u * h]); thorny(p, '150,110,120', 2.6); } for (let m = 0; m < 9; m++) { const e = (m / 8) * 2 - 1; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(e * 9, 12, e * 26, 16, e * 28 + Math.sin(now * 2 + m) * 2 * k, 40 - Math.abs(e) * 14); ink('196,160,110', 1, 1.6); } }); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 40], q = (now * 0.7 + a) % 1; if (k > 0.05 && k < 0.98) { ell(234 + (b - 0.5) * 56, lerp(y + 30, 200, q), 2, 1.6); fill(`rgba(${EARTH},${1 - q})`); } } // 父种的树还好好的，不是他种的那一丛被连根拔起
    },
    pit({ s, now }) {
      sky(0.35); far(140, 0.6); soil(176, '#33261f'); const k = ramp(s, 0.4, 5), f = ramp(s, 5, 7); shape([[238, 176], [234, 220, 244, 264], [290, 274, 334, 262], [342, 220, 336, 176]]); g.closePath(); fill('#06070f'); ink(EARTH, 1, 2); for (let n = 0; n < 6; n++) stone(230 - n * 2 + (n % 2) * 114, 190 + n * 12, 0.6, n); { const A = [], drop = (n) => cl(f * 1.6 - n * 0.4); for (let n = 0; n < 2; n++) { const q = drop(n), x0 = lerp(88, 256, k) - n * 62; A.push([lerp(x0, 304 - n * 40, q), lerp(158 + Math.sin(now * 3 + n * 2) * 2, 252 - n * 34, q * q)]); } shape([[A[1][0], A[1][1]], [(A[0][0] + A[1][0]) / 2, Math.max(A[0][1], A[1][1]) + 14, A[0][0], A[0][1]]]); ink('206,170,110', 0.9 * (1 - cl(f * 3)), 2); A.forEach(([x, y], n) => { fade(0.62, () => one(x, y, n ? '120,126,150' : PHAR, n ? 7 : 9, 1, now)); if (drop(n) < 0.4) seg(x + 8, y + 1, x + 24 + Math.sin(now * 5 + n) * 3, 175, WOOD, 1, 2.2); }); } prints((q) => [lerp(-60, lerp(20, 222, k), q), 172], 1, PHAR, 0.8, 0.05); // 前一个眼前也是黑的，拉着后一个，一起掉下去
    },
    peter({ s, now }) {
      room(now, { FY: 170, door: 1, open: 0.5 }); lamp(330, 106, now, 1, 1.5); box(318, 112, 36, 6, '#5a4430', WOOD, 1, 1); haze(200, 204, 130, 60, 0.9); gold(246, 202, now, 13, 3); for (let n = 0; n < 11; n++) one(28 + (n % 6) * 19, 204 + Math.floor(n / 6) * 26 + (n % 2) * 6, LAMP, 5, 0.75, now); const x = lerp(110, 184, ramp(s, 0.4, 2)); haze(x, 212, 44, 34, 0.9, JOHN); one(x, 212, JOHN, 9, 1, now); for (let n = 0; n < 2; n++) say(x, 210, -0.14, now + n * 0.5, JOHN, ramp(s, 1.6, 2.8), 44, 12, 0.5);
    },
    house({ s, now, p, B }) {
      sky(0.6); ground(214, '#1c1e36'); within(now, p.out); if (B.p.food) { shape([[332, 214], [338, 232, 356, 234], [374, 232, 380, 214]]); g.closePath(); fill('#0c0a10'); ink(EARTH, 1, 1.4); for (let n = 0; n < 5; n++) { const q = (now * 0.13 + n / 5) % 1, [x, y] = curve([0, 206], [130, 204], [300, 200], [356, 226])(q); if (n % 2) { ell(x, y, 6, 5); fill('#a8643c'); ink('255,232,190', 1, 1.1); } else bread(x, y, 9); } } if (p.out > 0.02) { for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1, [x, y] = curve([184, 100], [240, 84], [290, 100], [400, 132])(q); shade(x, y + (n % 3) * 7 - 6, 0.16 + 0.42 * q, now + n * 2, p.out * Math.min(1, (1 - q) * 5)); } haze(330, 120, 90 * p.out, 70 * p.out, p.out, '150,36,34'); } // 食物从楼下过去，碰不到灯；从灯那里出来的，才把屋子弄黑
    },
    seven({ s, now }) {
      sky(0.35); ground(222, '#1a1424'); haze(200, 180, 210, 120, 0.7, '150,36,34'); box(120, 174, 160, 50, '#1b2442', STONE, 1, 1.6); box(112, 165, 176, 10, '#4a4a60', STONE, 1, 1.4); box(180, 184, 40, 40, '#0a0610', SIN, 1, 1.6); one(200, 206, FOE, 9, 0.7, now); for (let n = 0; n < 7; n++) { const t = Math.PI * (1.04 + (n / 6) * 0.92), q = ramp(s, 0.3 + n * 0.8, 1.8 + n * 0.8), x = lerp(200, 200 + Math.cos(t) * 162, q), y = lerp(204, 176 + Math.sin(t) * 122, q); if (q <= 0) continue; shade(x, y, lerp(0.2, 0.95, q), now + n * 1.7, 1); } // 一样一样从里面出来，正好七样
    },
    dust({ s, now }) {
      room(now, { FY: 178 }); lamp(330, 112, now, 1, 1.4); box(318, 118, 36, 6, '#5a4430', WOOD, 1, 1); const k = ramp(s, 0.6, 5.6); haze(200, 206, 110 + 80 * k, 60 + 40 * k, 0.7 + 0.5 * k); gold(200, 182, now, 11, 3); board(200, 206, 96, 5); for (let n = 0; n < 7; n++) { const x = 70 + n * 43, y = 244 + (n % 2) * 6; one(x, y, k > 0.5 ? '255,248,226' : n === 2 ? JOHN : LAMP, 8, 1, now); if (k > 0.3) haze(x, y, 34 * k, 26 * k, k); for (let m = 0; m < 6; m++) { const [a, b] = RND[n * 6 + m + 9], u = cl(k * 1.4 - b * 0.4); ell(x - 13 + a * 26, y - 12 + b * 9 + u * 26, 2, 1.5); fill(`rgba(190,150,104,${1 - 0.8 * u})`); } } // 手上不过是一点灰，里面的光还是干净的
    },
    coast({ s, now }) {
      day(0.7); K.dawn(0.55); water(118, now, '#24508a'); boat(300, 134, 0.42, 0.02, { sail: 1 }); boat(182, 128, 0.3, -0.02, { sail: 1 }); shape([[340, 170], [350, 146, 400, 140], [520, 130, R, 136], [R, 700], [480, 700], [420, 220, 340, 170]]); g.closePath(); fill('#5a4a3c'); ink(EARTH, 1, 1.4); town(410, 152, 0.6, 1, now); shape([[L, 150], [-60, 146, 20, 158], [120, 176, 200, 214], [260, 244, 280, 300], [L, 700]]); g.closePath(); fill('#5a4a3c'); ink(EARTH, 1, 1.6); town(40, 164, 0.62, 1, now); const P = curve([-70, 286], [40, 276], [130, 244], [124, 194]); road(P, 26, 10, 0.8); const t = lerp(0.1, 0.9, ramp(s, 0, 7)); for (let n = 11; n >= 0; n--) { const q = t - 0.07 - n * 0.022; if (q < 0) continue; const [x, y] = P(q); one(x + (n % 2) * 11, y - 3, n === 1 ? JOHN : LAMP, 4.8, 1, now); } const [x, y] = P(t); gold(x, y - 4, now, 10, 3); // 地中海边的两座外族城，海上有船
    },
    cry({ s, now }) {
      day(0.45); far(124, 0.8); ground(130, '#26304a'); road((q) => [lerp(-80, 480, q), 226], 32, 32, 0.8); gold(68, 218, now, 11, 3); for (let n = 0; n < 6; n++) one(20 + (n % 3) * 15, 212 + Math.floor(n / 3) * 15, n === 1 ? JOHN : LAMP, 4.8, 1, now); const k = ramp(s, 0, 2.6), m = ramp(s, 2.6, 4.6), x = lerp(306, 190, k); cut(278, 178, 104, 72, 0.3); box(278, 140, 20, 38, '#0a0f20', GOLD, 1, 1.4); mat(344, 172, 20); one(344, 164, CHILD, 5.6, 0.75, now); shade(344, 146, 0.78 * m + 0.05, now, m); haze(340, 146, 60 * m + 1, 44 * m + 1, m, '150,36,34'); prints((q) => [lerp(292, x, q), 232], 1, PEACH, 1, 0.08); wife(x, 216, now, 10); for (let n = 0; n < 4; n++) say(x, 214, Math.PI + (n - 1.5) * 0.14, now + n * 0.27, PEACH, ramp(s, 2, 3.2), 72, 13, 0.4); // 家里那个小的正受着苦，她在路上喊
    },
    silent({ s, now, p, B }) {
      const go = B.p.send ? lerp(0.45, 0.8, ramp(s, 0, 7)) : lerp(0, 0.45, ramp(s, 0, 7)); const z = lerp(1, 1.55, p.send); g.save(); g.translate(200 - lerp(200, 236, p.send) * z, 210 - 210 * z); g.scale(z, z); day(0.4); far(116, 0.8); ground(122, '#26304a'); for (let n = -5; n < 12; n++) olive(n * 92 - go * 160, 146, 0.62, now); road((q) => [lerp(-440, 840, q), 214], 42, 42, 0.8); const gx = 316; gold(gx, 208, now, 12, 2); for (let n = 0; n < 8; n++) one(gx - 40 - (n % 4) * 17, 200 + Math.floor(n / 4) * 20 + (n % 2) * 4, n === 1 ? JOHN : LAMP, 5, 1, now); const wx = 122 + Math.sin(now * 1.4) * 5; prints((q) => [lerp(-420, wx, q), 230], 1, PEACH, 1, 0.03); wife(wx, 214, now, 9.5); for (let n = 0; n < 5; n++) { const q = (now * 0.32 + n / 5) % 1, x = lerp(wx + 14, gx - 24, q); shape([[x, 200 - q * 6], [x + 6, 210, x, 222 + q * 4]]); ink(PEACH, Math.sin(Math.PI * q) * 0.95, 1.8); } if (p.send > 0.02) for (let n = 0; n < 3; n++) { const x = gx - 40 - n * 8, y = 198 + n * 11; say(x, y, 0, now + n * 0.3, LAMP, p.send, 26, 9, 0.5); say(x - 40, y + 3, Math.PI, now + n * 0.4, FOE, p.send * 0.9, 28, 8, 0.5); } g.restore(); // 他一直没有作声；她还是跟着喊
    },
    lost({ s, now }) {
      sky(0.8); hills(128, L, R, 0.9); shape([[L, 150], [-20, 130, 80, 152], [180, 176, 260, 150], [350, 124, R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#263a40'); ink(GREEN, 0.8, 1.5); tufts(160, 100, now, 90); for (const [x, y, z] of [[20, 246, 1.2], [84, 216, 0.8], [300, 192, 0.9], [366, 240, 1.3]]) stone(x, y, z, x); const k = ramp(s, 0.6, 7), S = [[62, 184, 0.7], [142, 206, 0.86], [292, 170, 0.6], [338, 214, 0.9], [250, 238, 1], [30, 226, 0.9]]; const x = lerp(200, 210, k), y = lerp(252, 196, k); haze(x, y, 120 + 60 * k, 70 + 30 * k, 1); S.forEach(([a, b, z], n) => { const q = cl(k * 1.6 - n * 0.14), X0 = lerp(a, lerp(a, x, 0.34), q), Y0 = lerp(b, lerp(b, y + 12, 0.34), q); if (q > 0) haze(X0, Y0 - 12, 34 * q, 24 * q, q); X.sheep(X0, Y0, z, now * 2 + n, q > 0 ? 0 : n % 2); }); gold(x, y, now, 12, 3); // 散在各处的羊，他一只一只去找
    },
    bow({ s, now, p, B }) {
      day(0.4 + 0.2 * p.great); far(136, 0.8); ground(142, '#26304a'); const k = B.p.great ? 1 : ramp(s, 0.2, 2.6), gr = p.great * (B.p.great ? ramp(s, 1, 5.4) : 0); for (let n = 0; n < 10; n++) one(286 + (n % 5) * 24, 182 + Math.floor(n / 5) * 22 + (n % 2) * 5, n === 1 ? JOHN : LAMP, 5, 0.85, now); gold(236, 196, now, 14, 3); const x = lerp(70, 172, k), y = lerp(206, 232, k) - gr * 16; haze(x, y, 60 + 150 * gr, 44 + 100 * gr, 0.8 + 0.5 * gr, gr > 0.4 ? '255,226,180' : PEACH); prints((q) => [lerp(-60, x - 12, q), 246], 1, PEACH, 1, 0.07); one(x, y, PEACH, 10 + 9 * gr, 1, now); if (gr > 0.05) { const q = ramp(s, 4, 7); if (q > 0 && q < 1) light(lerp(236, -30, q), lerp(180, 60, q) - Math.sin(q * 3) * 20, 5, GOLD, 1); } else for (let n = 0; n < 2; n++) say(x + 4, y - 4, -0.5, now + n * 0.5, PEACH, ramp(s, 2.4, 3.6) * (1 - p.great), 40, 11, 0.5);
    },
    dogs({ s, now, p, B }) { aim(p);
      room(now, { FY: 186 }); lamp(46, 104, now, 1, 1.5); box(34, 110, 36, 6, '#5a4430', WOOD, 1, 1); haze(200, 160, 170, 70, 0.8); for (let n = 0; n < 5; n++) one(108 + n * 46, 148 - (n % 2) * 4, n % 2 ? '255,236,200' : CHILD, n === 2 ? 8 : 5.6, 1, now); box(76, 172, 248, 10, '#6a4a3a', WOOD, 1, 1.6); for (const x of [92, 308]) seg(x, 182, x, 246, WOOD, 1, 6); for (let n = 0; n < 6; n++) bread(102 + n * 39, 168, 13); const c = B.p.crumb, k = c ? ramp(s, 0.4, 7) : 0; for (const [x, d, z] of [[146, 1, 1.05], [252, -1, 0.95]]) dog(x, 252, z * 1.1, d, now, c ? ramp(s, 2.6, 4) * (0.8 + 0.2 * Math.sin(now * 6)) : 0); if (c) { for (let n = 0; n < 26; n++) { const [a, b, e] = RND[n + 20], q = cl((k - a * 0.55) / 0.24), x = 130 + b * 140, y = lerp(178, 249 + e * 5, q * q); if (q <= 0) continue; at(x, y, a * 5, () => { quad([[-2.6, -1.4], [1.6, -2.4], [2.8, 1], [-1, 2.2]], '#e2b878', '255,240,206', 1, 0.8); }); } haze(200, 246, 110 * k, 24 * k, k, PEACH); } // 桌上是儿女的；掉在地上的碎渣，桌底下的小狗也有一口
      g.restore();
    },
    girl({ s, now }) {
      sky(0.7); ground(222, '#1c1a30'); const k = ramp(s, 1.2, 3.6), w = ramp(s, 4.4, 7); cut(70, 222, 260, 140, 0.25 + 1.1 * k); box(284, 142, 46, 80, '#0a0f20', GOLD, 1, 1.6); lamp(110, 126, now, 1, 1.5); box(98, 132, 36, 6, '#6a4e34', WOOD, 1, 1); jar(98, 220, 34, 1); mat(186, 214, 34); if (k < 1) shade(lerp(186, 330, k), lerp(180, 40, k), 1.25 * (1 - k * 0.4), now, 1 - k * 0.9); haze(186, 200, 30 + 80 * k, 24 + 60 * k, 0.4 + k); one(lerp(186, 238, w), 206 - 12 * k - Math.abs(Math.sin(now * 5)) * 7 * w, CHILD, 8, 0.6 + 0.4 * k, now); if (w > 0) { wife(lerp(380, 264, w), 204, now, 9.5); haze(252, 200, 80 * w, 60 * w, w); } const e = ramp(s, 0, 1.3); if (e < 1) light(lerp(-30, 180, e), lerp(60, 190, e), 5, GOLD, 1); // 影子离开了，女儿起来，母亲回到家
    },
    hill({ s, now, p, B }) {
      day(0.65); far(144, 0.8); water(150, now); shape([[L, 262], [-40, 246, 60, 200], [120, 160, 170, 128], [202, 112, 238, 130], [290, 160, 350, 206], [430, 246, R, 262], [R, 700], [L, 700]]); g.closePath(); fill('#2c4a3c'); ink(GREEN, 0.9, 1.7); const up = B.p.lay ? 1 : ramp(s, 0, 5.6), P = curve([20, 246], [120, 246], [250, 200], [202, 124]), [x, y] = P(up); if (!B.p.lay) prints(P, up, GOLD, 1, 0.06); haze(x, y - 8, 80, 60, 1); gold(x, y - 8, now, 12, 3); if (p.lay > 0.02) for (let n = 0; n < 26; n++) { const r = Math.floor(n / 9), t = Math.PI * (0.1 + ((n % 9) / 8) * 0.8), X1 = 202 + Math.cos(t) * (66 + r * 44), Y1 = 152 + Math.sin(t) * (18 + r * 34), q = cl(ramp(s, 0, 4) * 1.6 - n * 0.022), X0 = lerp(n % 2 ? 460 : -60, X1, q), Y0 = lerp(262, Y1, q), sick = n % 2 === 0, w = sick ? ramp(s, 4 + r * 0.9, 5.2 + r * 0.9) : 1; if (sick) mat(X0, Y0 + 6, 12); one(X0, Y0 - 1, w > 0.5 ? (sick ? '255,244,214' : LAMP) : WAN, sick ? 5.2 : 4.4, sick ? 0.65 + 0.35 * w : 0.9, now); if (sick && w > 0) { haze(X0, Y0, 22 * w, 16 * w, w); if (w < 1) ring(X0, Y0, 5 + w * 13, GOLD, 1 - w, 1.5); } }
    },
    glory({ s, now }) {
      sky(1); hills(178, L, R, 0.7); ground(184, '#1f3a3a'); const k = ramp(s, 0.4, 6.4); haze(200, -20, 340 * k + 10, 190 * k + 10, k); gold(200, 178, now, 11, 3); for (let n = 0; n < 60; n++) { const [u, v, w] = DISC[n], x = 200 + u * 215, y = 222 + v * 36; one(x, y - Math.abs(Math.sin(now * 3 + n)) * 5 * k, n % 3 ? LAMP : '255,244,214', 4 + w, 1, now); const q = (now * 0.17 + w) % 1; if (n % 2) light(lerp(x, 200 + (x - 200) * 0.7, q), lerp(y - 10, 4, q), 1.8, n % 3 ? LAMP : GOLD, k * Math.sin(Math.PI * q)); } [[52, 218], [148, 236], [252, 236], [348, 218]].forEach(([x, y], n) => { const q = cl(k * 1.8 - n * 0.24); haze(x, y, 34 * q + 1, 28 * q + 1, q); one(x, y, '255,248,226', 9, 0.4 + 0.6 * q, now); if (n === 0) say(x, y - 4, -Math.PI / 2, now, '255,244,214', q, 40, 14, 0.6); else if (n === 1) ring(x, y, 15, GOLD, q, 1.8); else if (n === 2) prints((u) => [lerp(x - 60, x - 12, u), y + 14], q, GOLD, 1.2, 0.16); else haze(x, y - 14, 60 * q + 1, 54 * q + 1, q, '255,240,200'); }); // 说话的、好了的、走路的、看见的
    },
    three({ s, now }) {
      sky(0.9); waste(164); const k = ramp(s, 0.2, 6.6), d = k * 3; for (let n = 0; n < 3; n++) { const q = cl(d - n), x = 72 + n * 128, pts = []; for (let u = 0; u <= q; u += 0.05) pts.push([x - 48 + u * 96, 134 - Math.sin(u * Math.PI) * 80]); pts.forEach(([a, b], m) => { if (m % 2 === 0) { ell(a, b, 1.3, 1.3); fill(`rgba(${GOLD},0.6)`); } }); if (q > 0) { const X0 = x - 48 + q * 96, Y0 = 134 - Math.sin(q * Math.PI) * 80; fade(q < 1 ? 1 : 0.22, () => { haze(X0, Y0, 34, 28, 0.9); ell(X0, Y0, 8, 8); fill('#ffe0a0'); }); } } haze(74, 212, 70 + 30 * k, 50, 0.7); gold(74, 212, now, 11, 3); for (let n = 0; n < 4; n++) one(36 + (n % 2) * 16, 226 + Math.floor(n / 2) * 13, n === 1 ? JOHN : LAMP, 5, 1, now); for (let n = 0; n < 64; n++) { const [u, v, w] = DISC[n]; one(256 + u * 138, 218 + v * 34 + 3 * k, LAMP, 4 + w * 0.6, lerp(1, 0.45, k), now * (1 - k * 0.6)); } for (const x of [170, 238, 320]) tub(x, 262, 12, 13, 0); // 太阳走了三趟，人的光弱下去，篮子空了
    },
    desert({ s, now }) {
      day(0.8); K.dawn(0.5); waste(112); const k = ramp(s, 0.4, 5.4); stones(126, 130, 0, 40, 1); for (const [x, y] of [[40, 170], [350, 150]]) at(x, y, 0, () => { seg(0, 0, 1, -34, '140,110,90', 1, 3.4); for (const [a, b, c, d] of [[1, -20, 15, -34], [1, -24, -13, -38], [1, -32, 9, -46], [1, -32, -6, -46]]) seg(a, b, c, d, '140,110,90', 1, 1.8); }); flock(200, 142, 360, 14, 120, now, { r: 2.8, a: 0.7 }); gold(200, 206, now, 12, 3); for (let n = 0; n < 12; n++) { const t = (n / 12) * 6.283 + 0.42 + (n % 3 ? 0 : (RND[n + 3][0] - 0.5) * 0.5), r = lerp(38, 104 + RND[n + 5][1] * 50, n % 3 ? k * 0.35 : k), x = 200 + Math.cos(t) * r, y = 212 + Math.sin(t) * r * 0.38; if (n % 3 === 0 && k > 0.1) for (let u = 0.35; u < 0.95; u += 0.12) { ell(lerp(200, x, u), lerp(218, y + 8, u), 1.7, 1.1); fill(`rgba(${LAMP},0.7)`); } one(x, y, n === 1 ? JOHN : LAMP, 5.4, 1, now); } // 四面都是石头和沙，往哪里找饼
    },
    loaves({ s, now }) {
      sky(0.8); waste(96); flock(200, 118, 360, 11, 90, now, { r: 2.6, a: 0.55 }); const k = ramp(s, 0.2, 5); haze(200, 200, 180, 80, 0.5 + 0.4 * k); path([[96, 166], [304, 166], [340, 248], [60, 248]]); g.closePath(); fill('rgba(110,86,70,0.9)'); ink(GRAIN, 0.8, 1.3); for (let n = 0; n < 7; n++) { const q = cl(k * 1.7 - n * 0.12), r = n < 3 ? 0 : 1; bread(r ? 116 + (n - 3) * 56 : 144 + n * 56, (r ? 208 : 184) - (1 - q) * 30, 21, q); } for (let n = 0; n < 4; n++) fade(cl(k * 1.7 - 0.6 - n * 0.1), () => slim(130 + n * 48, 234 + (n % 2) * 3, 0.95, (n - 1.5) * 0.08)); one(34, 214, LAMP, 7, 1, now); one(28, 238, JOHN, 7, 1, now); gold(366, 196, now, 12, 3); say(366, 200, Math.PI, now, GOLD, 1 - ramp(s, 1, 2), 30, 14, 0.5);
    },
    share({ s, now }) {
      day(0.6); waste(104); const k = ramp(s, 0.4, 7.4); haze(74, 180, 120 + 200 * k, 70 + 70 * k, 0.7 + 0.4 * k); gold(56, 172, now, 13, 3); for (let n = 0; n < 4; n++) bread(38 + n * 15, 198 + (n % 2) * 6, 9); [[112, 136], [128, 164], [134, 194], [122, 226], [100, 252]].forEach(([x, y], n) => { one(x, y, n === 1 ? JOHN : LAMP, 6, 1, now); const u = (now * 0.5 + n * 0.21) % 1; if (k > 0.05) bread(lerp(70, x, u), lerp(182, y, u) - Math.sin(u * 3) * 8, 5, Math.sin(Math.PI * u)); for (let m = 0; m < 22; m++) { const [a, b] = RND[n * 22 + m + 7], X0 = x + 34 + m * 22 + a * 8, Y0 = lerp(y, 130 + n * 30, 0.6) + (b - 0.5) * 14, q = cl(k * 1.9 - Math.min(m, 9) * 0.1 - 0.15); one(X0, Y0, q > 0.6 ? '255,240,208' : LAMP, 4.4, 1, now); if (q > 0 && q < 1) bread(lerp(x, X0, q), lerp(y, Y0 - 5, q) - Math.sin(q * 3) * 12, 5); if (q >= 1) bread(X0, Y0 + 8, 4); } }); // 从他手边一路传下去，传到最远的一排
    },
    full({ s, now }) {
      day(0.5); K.dawn(0.5); waste(128); const k = ramp(s, 0.2, 5.4); haze(200, 214, 240, 100, 0.4 + 0.8 * k); for (let r = 0; r < 4; r++) for (let n = 0; n < 26; n++) { const [a, b] = RND[r * 26 + n], x = -340 + n * 42 + (r % 2) * 20 + a * 9, y = 160 + r * 32 + b * 6, kid = (n + r) % 4 === 1, q = cl(k * 1.6 - a * 0.5); one(x, y, q > 0.5 ? '255,240,208' : LAMP, (kid ? 3.4 : 5.4) + r * 0.3, 0.55 + 0.45 * q, now); if (q > 0.1) haze(x, y, 22 * q, 16 * q, q * 0.9); if (!kid) bread(x + 11, y + 6, 7 * (1 - 0.55 * q)); } gold(200, 138, now, 11, 3);
    },
    baskets({ s, now }) {
      sky(1); waste(92); flock(200, 112, 380, 12, 120, now, { r: 2.6, a: 0.8, c: '255,240,208' }); const k = ramp(s, 0.2, 6.6); haze(200, 200, 230, 90, 0.4 + 0.6 * k); for (let n = 0; n < 7; n++) { const back = n < 3, x = back ? 104 + n * 96 : 56 + (n - 3) * 96, y = back ? 186 : 252, q = cl(k * 1.8 - n * 0.12), W = back ? 29 : 34, H = back ? 38 : 44; tub(x, y, W, H, 0); for (let m = 0; m < 14; m++) { const w = cl(q * 2.2 - m * 0.1), r = m < 6 ? 0 : m < 11 ? 1 : 2, c = m < 6 ? m - 2.5 : m < 11 ? m - 8 : m - 12, px = x + c * (W * 0.3), py = y - H - 1 - r * 8; if (w > 0) at(px, py - (1 - w) * 44, m * 0.6, () => { shape([[-7, 1], [-7, -6, 0, -6], [7, -5, 6, 2], [2, 5, -1, 2], [-3, 5, -7, 1]]); g.closePath(); fill('#c0914f'); ink('250,222,168', w, 1); }); } } for (let n = 0; n < 5; n++) one(20 + n * 90, 216 + (n % 2) * 6, n === 1 ? JOHN : LAMP, 5.6, 1, now); // 七个大筐
    },
    magadan({ s, now }) {
      const k = ramp(s, 0, 7.2); day(0.5); K.dawn(0.4 * (1 - k)); far(100, 0.9); water(108, now); shape([[L, 210], [20, 214, 70, 238], [100, 256, 110, 300], [L, 700]]); g.closePath(); fill('#4a3a34'); ink(EARTH, 0.9, 1.5); shape([[R, 150], [420, 146, 350, 164], [318, 176, 330, 196], [380, 216, R, 214]]); g.closePath(); fill('#33482f'); ink(GREEN, 0.9, 1.5); town(382, 168, 0.5, 0.5 + 0.5 * k, now); for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 60]; one(lerp(20 + a * 50, -80 - a * 200, cl(k * 1.3 - b * 0.3)), 246 + b * 30, LAMP, 3.8, 1, now); } const x = lerp(120, 278, k); boat(x, lerp(200, 178, k), lerp(1.1, 0.82, k), Math.sin(now) * 0.03, { sail: 0.7, people: () => { gold(-26, -22, now, 8, 2); for (let n = 0; n < 5; n++) one(12 + n * 9, -18 - (n % 2) * 5, n === 1 ? JOHN : LAMP, 4.2, 1, now); } }); for (let n = 0; n < 5; n++) seg(x - 70 - n * 22, 214 - k * 20 + n * 2, x - 84 - n * 22, 215 - k * 20 + n * 2, LAMP, 0.6 - n * 0.1, 1.2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
