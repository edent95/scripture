// 《路加福音》第 18 章故事版的画面：寡妇和法官、圣殿里的两个人、小孩子、很富有的官长、耶利哥路边的瞎子。
// 光的说法（照第 15–17 章）：耶稣 = 金，门徒 = 稍大的蓝白，彼得 = 橙，法利赛人 = 淡紫，税吏和来的人 = 蓝白，兵丁 = 红。
// 比喻里：寡妇 = 金，法官 = 青，对头 = 红。官长 = 大一点的蓝白，瞎子 = 暗的蓝白，看见以后亮起来。
// 上帝只画成光。受难只用暗下去的光、长矛和关上的墓；复活只画天亮、石头滚开。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ABRA, GRAIN, PHAR, RED, RND, SEEK, TEAL, curve, tools } from './luke-16.js';
import { more } from './luke-17.js';

const WOOD = '190,144,92';
const b = (at, set, dur = 6, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('常常祷告，不要灰心', 'pray', 6), b('求你替我主持公道', 'judge', 6), b('没完没了地来', 'again', 8), b('日夜向他呼求', 'cry', 7), b('在地上找得到这样的信吗', 'faith', 7),
  b('有两个人上圣殿去祷告', 'two', 6), b('我一个星期禁食两次', 'boast', 7), b('那税吏却远远地站着', 'afar', 6.5), b('抬高自己的，要被降低', 'levels', 7),
  b('有人连婴儿也抱来见耶稣', 'babies', 6), b('让小孩子到我这里来', 'come', 7), b('谁不像小孩子那样接受', 'enter', 7),
  b('我该做什么才能承受永生', 'ruler', 6), b('诫命你是知道的', 'law', 7), b('你还缺一样', 'lack', 8), b('他听了这话，非常忧愁', 'sad', 6), b('有钱的人进上帝的国是多么难', 'narrow', 6.5), b('骆驼穿过针眼', 'camel', 7), b('那么谁能得救呢', 'cliff', 5.5, { up: 0 }), b('在上帝却可能', 'cliff', 7, { up: 1 }), b('我们已经撇下自己所有的', 'left', 6.5), b('没有不在今世得到许多倍', 'many', 7),
  b('现在上耶路撒冷去', 'going', 6), b('他要被交给外族人', 'handed', 7), b('第三天他要复活', 'third', 8), b('这些话门徒一点也不明白', 'veil', 6),
  b('有一个瞎子坐在路边讨饭', 'blind', 6), b('他听见人群经过', 'hear', 6.5), b('大卫的子孙耶稣啊', 'shout', 6), b('他却喊得更响', 'louder', 6.5), b('你要我为你做什么', 'near', 6.5), b('他立刻就看见了', 'see', 8),
];
const START = { ...Object.fromEntries(BEATS.map((x) => [x.set, {}])), cliff: { up: 0 } };

const sets = (K) => {
  const T = tools(K), { lamp, temple } = more(K, T);
  const { g, at, bale, coin, crowd, dawn, day, ell, fade, far, fill, folk, gaze, gold, ground, haze, heap, house, ink, jar, jesus, light, loaf, mat, moon, path, phar, plant, pool, prints, purse, ring, rings, road, robe, rolled, room, sack, scroll, seek, seg, shape, sky, tomb } = T;
  /** 说话：一把小光点往那边飘，不画弧 */
  const say = (x, y, dir, c, a, now, reach = 34, w = 0.62) => { if (a > 0.01) for (let m = 0; m < 11; m++) { const q = (now * 0.3 + m * 0.618) % 1, t = dir + (((m * 0.755) % 1) - 0.5) * 2 * w * 0.8, d = 11 + q * reach, r = 2.1 - q * 0.6; ell(x + Math.cos(t) * d, y + Math.sin(t) * d, r, r); fill(`rgba(${c},${0.95 * Math.min(1, a) * Math.sin(Math.PI * q)})`); } };
  const teal = (x, y, a = 1, r = 6) => light(x, y, r, TEAL, a), gone = (x, y, r, a = 1) => { g.setLineDash([3, 3]); ring(x, y, r, PALE, a, 1.4); g.setLineDash([]); };
  const bowl = (x, y, k, full = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-19, -18], [-17, 0, 0, 0], [17, 0, 19, -18]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.5); ell(0, -18, 19, 5); fill('#0a0c16'); ink(GOLD, 1, 1.5); if (full) for (const [a, c] of [[-8, -20], [6, -21], [-1, -25]]) loaf(a, c, 8); });
  /** 襁褓里的婴儿：布包成一小卷，上头一点小光 */
  const babe = (x, y, k = 1) => light(x - 2 * k, y, 3.2 * k, ABRA, 1);
  /** 骆驼，头朝右，蹄在 y=0 */
  const camel = (x, y, k, now, step = 0) => at(x, y, 0, () => { g.scale(k, k); const C = '#8a6a44', E = '250,226,178'; for (const [lx, ph, c] of [[-26, 2, '#6a5034'], [26, 4, '#6a5034'], [-34, 0, C], [34, 1, C]]) { const w = Math.sin(step + ph) * 5; shape([[lx - 5, -40], [lx - 3 + w * 0.4, -20], [lx - 3 + w, 0], [lx + 5 + w, 0], [lx + 3 + w * 0.4, -20], [lx + 6, -40]]); g.closePath(); fill(c); ink(E, 1, 1.4); } g.beginPath(); g.moveTo(-42, -50); g.quadraticCurveTo(-52, -40, -48 + Math.sin(now * 1.4) * 2, -26); ink(E, 1, 2); shape([[-43, -46], [-42, -60, -24, -62], [-14, -92, 4, -88], [16, -84, 20, -62], [34, -62, 44, -52], [54, -48, 58, -66], [60, -88, 70, -100], [80, -106, 92, -98], [102, -94, 100, -88], [90, -84, 80, -86], [76, -74, 72, -60], [66, -34, 44, -32], [10, -26, -30, -32], [-46, -34, -43, -46]]); g.closePath(); fill(C); ink(E, 1, 1.8); shape([[70, -100], [66, -108, 73, -107], [76, -103, 74, -100]]); g.closePath(); fill(C); ink(E, 1, 1.2); ell(82, -96, 1.5, 1.5); fill('#1a1420'); ell(98, -91, 1, 0.8); fill('#1a1420'); for (let n = 0; n < 6; n++) seg(-10 + n * 5, -78 + Math.abs(n - 2) * 3, -12 + n * 5, -68 + Math.abs(n - 2) * 2, E, 0.4, 1); });
  /** 发光的门：石头门框，里头是光 */
  const gate = (x, y, w, h, a = 1) => { haze(x, y - h * 0.5, w * 2.4, h * 1.3, a); g.beginPath(); g.rect(x - w / 2 - 12, y - h - 12, w + 24, h + 12); fill('#33406a'); ink(PALE, 1, 1.5); g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#f6d68c'); ink(GOLD, 1, 1.8); haze(x, y - h * 0.45, w * 0.8, h * 0.6, 0.9, ABRA); seg(x - w / 2 - 17, y - h - 12, x + w / 2 + 17, y - h - 12, GOLD, 1, 3); };
  /** 山上的耶路撒冷：城墙、平顶房子、圣殿 */
  const city = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); temple(30, -40, 0.52, now); for (const [a, c, w, h] of [[-90, -28, 26, 24], [-62, -34, 24, 28], [-34, -30, 24, 34], [-8, -32, 20, 24], [76, -30, 24, 26], [100, -26, 22, 22]]) { g.beginPath(); g.rect(a - w / 2, c - h, w, h + 8); fill('#26335a'); ink(PALE, 0.9, 1.1); g.beginPath(); g.rect(a - 3, c - h + 7, 5, 7); fill(`rgba(${GOLD},0.9)`); } g.beginPath(); g.rect(-122, -32, 250, 34); fill('#1f2a4a'); ink(GOLD, 0.95, 1.5); for (let q = -16, m = 0; q < 2; q += 8, m++) for (let e = -122 + (m % 2) * 8; e < 128; e += 16) seg(e, q - 8, e, q, PALE, 0.25, 0.6); for (const e of [-122, -58, 60, 116]) { g.beginPath(); g.rect(e - 2, -42, 14, 44); fill('#26335a'); ink(GOLD, 0.95, 1.2); } g.beginPath(); g.rect(-9, -24, 18, 26); fill('#e6bd74'); ink(GOLD, 1, 1.2); });
  const spear = (x, y, h, a) => at(x, y, a, () => { seg(0, 0, 0, -h, WOOD, 1, 2.2); path([[-3.6, -h], [0, -h - 14], [3.6, -h]]); g.closePath(); fill('#8b97bd'); ink(LAMP, 1, 1.1); });
  /** 耶利哥路边：枣椰树、房子、一条横着的路 */
  const jericho = (now, dim = 0) => { day(0.6); far(140); ground(146, '#1d2542'); for (const [x, y, k] of [[-120, 170, 0.7], [26, 164, 0.62], [346, 164, 0.62], [476, 170, 0.7]]) house(x, y, k, now + x); for (const [x, y, k] of [[88, 172, 1.4], [270, 168, 1.2], [410, 178, 1.5], [-46, 180, 1.5], [556, 182, 1.6]]) plant('palm', x, y, k, now); g.fillStyle = 'rgba(86,78,88,0.7)'; g.fillRect(L, 186, R - L, 40); for (const y of [186, 226]) seg(L, y, R, y, GOLD, 0.5, 1); if (dim) { g.fillStyle = `rgba(5,7,16,${dim})`; g.fillRect(L, -400, R - L, 1100); } };
  /** 声音：一串小光粒从 (x, y) 飘到 (x2, y2)，越远越淡（以前是一叠弧线，看着像信号图标） */
  const motes = (x, y, x2, y2, c, a, now, n = 7, z = 1.7) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.3 + m / n) % 1, w = Math.sin(q * 7 + x) * 2.4; ell(lerp(x, x2, q) + w, lerp(y, y2, q) + w * 0.4, z * (1 - q * 0.4), z * (1 - q * 0.4)); fill(`rgba(${c},${a * cl(q * 6) * (1 - q * 0.75)})`); } };
  return {
    pray({ s, now }) {
      sky(1); dawn(0.4 + 0.4 * Math.sin(now * 0.8)); far(158, 0.6); ground(164, '#161f3b'); house(80, 182, 0.9, now); house(332, 184, 0.8, now); jesus(200, 196, now); // 夜里白天，一直祷告
      for (let n = 0; n < 9; n++) { const t = Math.PI * (-0.02 + n * 0.13), x = 200 + Math.cos(t) * 116, y = 200 + Math.sin(t) * 44; folk(x, y, 1, 4); motes(x, y - 7, x, y - 46, GOLD, 0.95, now * 0.7 + n * 0.3, 5, 1.5); }
    },
    judge({ s, now }) {
      day(0.5); far(150); ground(156, '#1a2340'); // 城门口，法官坐在石座上
      for (const [a, z] of [[L, 80], [330, R]]) { g.beginPath(); g.rect(a, 60, z - a, 108); fill('#222c4c'); ink(PALE, 1, 1.4); for (let y = 73, m = 0; y <= 168; y += 13, m++) { seg(a, y, z, y, PALE, 0.18, 0.6); for (let x = a + (m % 2) * 15; x < z; x += 30) seg(x, y - 13, x, y, PALE, 0.15, 0.6); } } seg(L, 60, 86, 60, GOLD, 1, 2.6); seg(324, 60, R, 60, GOLD, 1, 2.6);
      for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(92 + n * 9, 192 - n * 13, 108 - n * 18, 13); fill('#3a466c'); ink(LAMP, 0.95, 1.2); } g.beginPath(); g.rect(124, 122, 44, 44); fill('#465280'); ink(LAMP, 1, 1.4); teal(146, 144, 1, 8); rings(146, 144, 0.7, TEAL, 2, 15, now); rolled(106, 187, 22);
      const k = ramp(s, 0.4, 3), x = lerp(290, 214, k); gold(x, 226, 1, 5.6); prints((q) => [lerp(330, 214, q), 238], lerp(0.3, 1, k), GOLD, 1, 0.08); say(x, 226, -2.3, GOLD, k, now, 56, 0.45); light(346, 214, 6.4, RED, 1); rings(346, 214, 0.6, RED, 2, 12, now); purse(372, 236, 1, 1);
    },
    again({ s, now }) {
      day(0.35); far(146); ground(152, '#1a2340'); house(92, 180, 1.35, now, { open: 0.15 + 0.85 * ramp(s, 5.8, 6.8) }); // 一趟又一趟，路都踩出来了
      const N = 7, t = Math.min(N - 0.001, s * 1.15), i = Math.floor(t); let gx = 330, gy = 220; for (let n = 0; n <= i; n++) { const u = n < i ? 1 : cl(t - i), X = (q) => lerp(400, 116, q), Y = (q) => lerp(204 + n * 10, 200 + n * 3.4, q) + Math.sin(q * 6 + n) * 3; for (let q = 0; q < u; q += 0.045) { ell(X(q), Y(q), 2.6, 1.5); fill(`rgba(${GOLD},${n === i ? 0.95 : 0.6})`); } if (n === i) { gx = X(u); gy = Y(u) - 6; } }
      const k = ramp(s, 6, 7.6), tx = lerp(92, 82, k), ty = lerp(168, 204, k); teal(tx, ty, 1, 7); if (k < 0.5) for (let n = 0; n < 10; n++) { const a = -0.5 + n * 0.12, q = 13 + 5 * Math.abs(Math.sin(now * 4 + n * 1.7)); seg(92 + Math.cos(a) * 11, 168 + Math.sin(a) * 11, 92 + Math.cos(a) * q, 168 + Math.sin(a) * q, TEAL, 0.9, 1.2); } gold(gx, gy, 1, 6.4); if (k < 0.3) say(gx, gy, Math.PI, GOLD, 1, now, 40, 0.45); if (k > 0) { say(gx, gy - 2, -0.35, TEAL, k, now, 90, 0.3); light(lerp(300, 392, k), 176, 6, RED, 1 - k * 0.5); }
    },
    cry({ s, now }) {
      sky(1); { const q = g.createLinearGradient(110, 0, 330, 0); q.addColorStop(0, 'rgba(176,132,96,0)'); q.addColorStop(1, 'rgba(176,132,96,0.8)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 700); } far(170, 0.6); ground(176, '#18213c'); moon(74, 62, 1); T.sun(326, 62, 15, now); // 左边是夜，右边是昼
      crowd(200, 236, 170, 22, 26, now); for (let n = 0; n < 11; n++) { const x = 40 + n * 32, y = 212 + (n % 3) * 12; folk(x, y, 1, 4); motes(x, y - 8, x + (200 - x) * 0.1, y - 66 - (n * 7 % 4) * 7, n < 5 ? LAMP : GOLD, 1, now + n * 0.37, 7); }
      const k = ramp(s, 2.4, 4.4); if (k > 0) { haze(200, 200, 260 * k, 90 * k, 1.5 * k); haze(200, lerp(-60, 150, k), 90, 130, 1.1 * k); }
    },
    faith({ s, now }) {
      sky(0.8); far(150, 0.5); ground(156, '#0f172c'); const k = ramp(s, 0.4, 6), x = lerp(20, 330, k); haze(x, 116, 150, 120, 1.1); light(x, 104, 9, GOLD, 1); rings(x, 104, 0.8, GOLD, 3, 16, now);
      // 光从一座座黑着的房子上头照过去，找。经文没有回答，门口的灯都没点着
      for (const [row, y, z] of [[0, 178, 0.5], [1, 214, 0.72]]) for (let n = -5; n < 9; n++) { const X = n * (row ? 128 : 92) + (row ? 40 : 84), near = cl(1 - Math.abs(X - x) / 110); house(X, y, z, now, { lit: 0.04, open: 0 }); haze(X, y - 24, 70 * z, 46 * z, 0.9 * near); if (row) { lamp(X + 46, y + 28, 1.5, 0, now); if (near > 0.2) ring(X + 46, y + 28, 24, GOLD, near * 0.8, 1.2); } }
    },
    two({ s, now }) {
      day(0.55); far(150); ground(156, '#1b2542'); const Q = curve([170, 330], [230, 250], [180, 210], [200, 168]); road(Q, 90, 26); temple(200, 172, 1.05, now); const t = ramp(s, 0.2, 5.6), [ax, ay] = Q(0.3 + t * 0.6), [bx, by] = Q(0.24 + t * 0.4); prints((q) => { const [x, y] = Q(0.24 + q * 0.4); return [x + 16, y + 8]; }, t, LAMP, 1, 0.1); prints((q) => { const [x, y] = Q(0.3 + q * 0.6); return [x - 10, y + 8]; }, t, PHAR, 1, 0.08); phar(ax - 10, ay, 1, lerp(7, 5.4, t)); folk(bx + 16, by, 1, lerp(6.4, 5.4, t));
    },
    boast({ s, now }) {
      room(200); // 七天里两天的碗是空的；十份里拿出一份
      seg(L, 100, R, 100, WOOD, 1, 4); for (let n = 0; n < 7; n++) { const k = ramp(s, 0.4 + n * 0.25, 1 + n * 0.25), no = n === 1 || n === 4; fade(0.15 + 0.85 * k, () => bowl(50 + n * 50, 98, 0.95, !no)); if (no && k > 0.8) { path([[50 + n * 50 - 21, 107], [50 + n * 50 + 21, 107]]); ink(PHAR, 1, 3); } }
      for (let n = 0; n < 10; n++) { const k = ramp(s, 2.6 + n * 0.16, 3.2 + n * 0.16), last = n === 9, u = last ? ramp(s, 4.4, 6) : 0; if (k > 0) fade(k, () => { if (last && u > 0.4) haze(lerp(322, 350, u), 178, 40, 40, 1.4 * u); sack(44 + n * 29 + 38 * u, 194 - 6 * u, 1); }); }
      phar(200, 236, 1, 9); for (let n = 0; n < 22; n++) { const t = n * 0.95 + now * 0.5, q = (now * 0.12 + n * 0.618) % 1, d = lerp(62, 14, q); ell(200 + Math.cos(t) * d, 236 + Math.sin(t) * d * 0.4, 1.9, 1.9); fill(`rgba(${PHAR},${0.95 * Math.sin(Math.PI * q)})`); } // 话绕着自己转
    },
    afar({ s, now }) {
      sky(0.9); far(160, 0.5); ground(166, '#1a2340'); for (let n = 0; n < 8; n++) { seg(L, 172 + n * 15, R, 172 + n * 15, PALE, 0.3, 0.9); for (let x = L + (n % 2) * 24; x < R; x += 48) seg(x, 172 + n * 15, x, 187 + n * 15, PALE, 0.2, 0.7); } temple(296, 172, 1.05, now); phar(296, 186, 1, 7); say(296, 186, -Math.PI / 2, PHAR, 1, now, 44, 0.5);
      const y = lerp(224, 240, ramp(s, 0.4, 2.4)); ell(62, 251, 24, 5); fill('rgba(4,7,16,0.6)'); haze(62, y, 60, 44, 0.8, LAMP); light(62, y, 6.4, LAMP, 0.85); for (let n = 0; n < 16; n++) { const q = (now * 0.6 + (n % 2) * 0.5) % 1, t = n * 0.393 + 0.2, d = lerp(27, 10, q), e = d + 5; seg(62 + Math.cos(t) * d, y + Math.sin(t) * d, 62 + Math.cos(t) * e, y + Math.sin(t) * e, LAMP, 0.9 * Math.sin(Math.PI * q), 1.5); } gaze(62, y + 4, 108, 262, LAMP, 1, 7); // 一下一下往自己心口捶，眼睛看着地
    },
    levels({ s, now }) {
      sky(1); far(196, 0.5); ground(202, '#161f3b'); const k = ramp(s, 1, 5.4), A = lerp(96, 214, k), B = lerp(228, 104, k); haze(296, B - 20, 140 * k, 110 * k, 1.4); const block = (x, y) => { g.beginPath(); g.rect(x - 52, y, 104, 320 - y); fill('#2a3558'); ink(PALE, 1, 1.5); seg(x - 57, y, x + 57, y, GOLD, 1, 3); for (let q = y + 13, m = 0; q < 300; q += 13, m++) { seg(x - 52, q, x + 52, q, PALE, 0.25, 0.7); for (let u = x - 52 + (m % 2) * 13; u < x + 52; u += 26) seg(u, q - 13, u, q, PALE, 0.2, 0.6); } }; block(104, A); block(296, B);
      phar(104, A - 14, lerp(1, 0.65, k), lerp(9, 6, k)); light(296, B - 14, lerp(5, 10, k), LAMP, lerp(0.7, 1, k)); rings(296, B - 14, k, GOLD, 3, 18, now);
    },
    babies({ s, now }) {
      day(0.6); far(150); ground(156, '#1d2745'); plant('round', 340, 186, 2, now); plant('round', 30, 176, 1.4, now); jesus(320, 212, now); for (let n = 0; n < 6; n++) { const y = 178 + n * 15; light(lerp(262, 238, ramp(s, 1.6, 3)) - Math.abs(n - 2.5) * 3, y, 4.4, LAMP, 1); } say(226, 212, Math.PI, LAMP, ramp(s, 2, 3.4), now, 36, 0.8); // 门徒拦在中间
      for (let n = 0; n < 7; n++) { const x = lerp(-70, [30, 66, 104, 142, 48, 90, 132][n], ramp(s, 0, 2.4 + n * 0.1)), y = [196, 206, 192, 204, 238, 246, 234][n]; folk(x, y, 1, 5); babe(x + 14, y + 3, 1.2); }
    },
    come({ s, now }) {
      day(0.75); far(150); ground(156, '#1f2947'); plant('round', 340, 180, 1.8, now); for (let n = 0; n < 26; n++) plant(n % 3 ? 'grass' : 'flower', -400 + n * 47, 176 + (n * 37 % 80), 0.7, now, n); const k = ramp(s, 0.4, 4); haze(200, 206, 150 * k, 80 * k, 1.1 * k); jesus(200, 200, now);
      for (let n = 0; n < 6; n++) { const e = n < 3 ? -1 : 1; light(200 + e * lerp(40, 148, k), 190 + (n % 3) * 22, 4.4, LAMP, 0.9); } for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + now * 0.12, r = lerp(1.9, 1, ramp(s, 0.6 + n * 0.2, 3 + n * 0.2)), x = 200 + Math.cos(t) * 76 * r, y = 212 + Math.sin(t) * 34 * r - (n % 3 ? Math.abs(Math.sin(now * 3 + n)) * 6 : 0); if (n % 3 === 0) babe(x, y, 1.2); else light(x, y, 3.4, ABRA, 1); }
    },
    enter({ s, now }) {
      sky(1); far(168, 0.5); ground(174, '#161f3b'); gate(250, 190, 58, 92); { const q = g.createLinearGradient(250, 190, 150, 270); q.addColorStop(0, 'rgba(246,206,128,0.6)'); q.addColorStop(1, 'rgba(246,206,128,0)'); path([[222, 190], [278, 190], [250, 280], [110, 280]]); g.closePath(); fill(q); }
      for (let n = 0; n < 8; n++) { const t = ramp(s, 0.3 + n * 0.45, 3 + n * 0.45), x = lerp(60 + (n % 4) * 26, 232 + (n % 4) * 12, t), y = lerp(236 + (n % 3) * 12, 182 - (n % 3) * 6, t) - Math.abs(Math.sin(s * 4 + n)) * 7 * (1 - t); light(x, y, lerp(3.6, 3, t), n % 2 ? '255,250,236' : LAMP, 1); } const u = ramp(s, 1, 4), X = lerp(400, 338, u); light(X, 218, 8, LAMP, 0.7); seg(X - 20, 194, X - 20, 236, LAMP, 0.9 * u, 3);
    },
    ruler({ s, now }) {
      day(0.55); far(146); ground(152, '#1b2542'); house(316, 174, 1.35, now); robe(206, 108, 0.62, '#2f6a86', '180,220,236'); for (const x of [184, 228]) seg(x, 104, x, 172, WOOD, 1, 2.4); jesus(96, 204, now); for (let n = 0; n < 6; n++) { const t = Math.PI * (0.55 + n * 0.18); folk(96 + Math.cos(t) * 64, 206 + Math.sin(t) * 34, 1, 3.8); }
      const t = ramp(s, 0, 2.6), x = lerp(300, 186, t); prints((q) => [lerp(300, 186, q), 226], t, LAMP, 1, 0.1); light(x, 212, 7.4, LAMP, 1); rings(x, 212, 0.7, LAMP, 2, 14, now); say(x, 212, Math.PI, LAMP, ramp(s, 2, 3), now, 40, 0.5);
    },
    law({ s, now }) {
      room(200); haze(200, 0, 260, 110, 1.1); scroll(200, 116, 210, 120, { rows: 5, cols: 1, glow: 0.7 }); for (let n = 0; n < 5; n++) { const k = ramp(s, 0.8 + n * 0.9, 1.6 + n * 0.9), y = 68 + n * 21.4; if (k > 0) { haze(200, y + 4, 120 * k, 14, 1.3 * k, '255,190,90'); ell(82, y + 4, 3.6, 3.6); fill(`rgba(255,226,158,${k})`); } }
      jesus(92, 236, now); light(308, 236, 7, LAMP, 1); say(92, 236, 0, GOLD, 1, now, 60, 0.35);
    },
    lack({ s, now }) {
      day(0.4); far(160, 0.6); ground(166, '#1a2340'); house(44, 184, 1, now); const k = ramp(s, 4.6, 7.4); // 说的是：卖掉、分给穷人；天上就有财宝
      haze(210, 40, 200 * k, 80 * k, 1.5 * k); fade(k, () => { for (const [x, y, r] of [[150, 44, 5], [176, 30, 6], [206, 24, 8], [236, 32, 6], [264, 46, 5], [192, 50, 5], [222, 52, 5]]) light(x, y, r, ABRA, 1); });
      for (let n = 0; n < 6; n++) { const px = 214 + n * 31, py = 206 + (n % 2) * 28, t = ramp(s, 0.8 + n * 0.55, 2 + n * 0.55), X = lerp(40 + n * 14, px, t), Y = lerp(254, py + 24, t) - Math.sin(Math.PI * t) * 34; gone(40 + n * 14, 248, 6, t * 0.7); folk(px, py - 6, lerp(0.55, 1, t), 4.6); if (n % 3 === 0) sack(X, Y, 0.78); else if (n % 3 === 1) jar(X, Y, 22, 1); else purse(X, Y, 0.8, 1); }
      jesus(152, 198, now); light(100, 212, 7, LAMP, 1); say(152, 198, 2.8, GOLD, 1, now, 30, 0.5);
    },
    sad({ s, now }) {
      room(196); const k = ramp(s, 0.2, 3.6); // 满屋子的东西，中间一点暗下去的光
      for (const [x, h] of [[-90, 70], [-40, 54], [12, 78], [52, 52], [348, 74], [390, 56], [440, 70], [490, 50]]) jar(x, 214, h, 0.95); robe(104, 92, 0.86, '#2f6a86', '180,220,236'); robe(172, 92, 0.86); robe(240, 92, 0.86, '#7a3444', '236,170,170'); seg(60, 89, 284, 89, WOOD, 1, 3.4); for (const x of [60, 284]) seg(x, 89, x, 200, WOOD, 1, 3); heap(84, 250, 6, 9); heap(318, 252, 6, 9); sack(140, 216, 1.1); sack(300, 206, 1.1); bale(262, 210, 30, 22, 1);
      g.fillStyle = `rgba(6,8,18,${0.5 * k})`; g.fillRect(L, -400, R - L, 1100); const y = lerp(222, 240, k); haze(200, y, 50, 36, 0.8, LAMP); light(200, y, lerp(8, 5.8, k), LAMP, lerp(1, 0.75, k)); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.22 + n / 3) % 1); ring(200, y, 8 + q * 30, LAMP, 0.7 * (1 - q) * k, 1.2); }
    },
    narrow({ s, now }) {
      sky(0.9); far(164, 0.5); ground(170, '#161f3b'); gate(312, 194, 28, 62); const t = ramp(s, 0.2, 3.4), j = s > 3.4 ? Math.sin(s * 9) * 2 * Math.max(0, 1 - (s - 3.4) / 2.6) : 0, x = lerp(20, 206, t) + j; prints((q) => [lerp(-20, 206, q), 254], t, LAMP, 1, 0.07); // 带着的东西比门大好几倍
      at(x, 226, 0, () => { bale(-34, 12, 46, 30, 1); bale(32, 12, 46, 30, 1); bale(-14, -18, 56, 30, 1); sack(32, -18, 1.3); jar(-32, -48, 34, 1); sack(0, -48, 1.1); }); light(x, 244, 7, LAMP, 1);
    },
    camel({ s, now }) {
      day(0.7); far(168); ground(174, '#2a2434'); // 一根骨针，针眼就那么一点
      path([[315, 62], [315, 212], [322, 262], [329, 212], [329, 62], [328, 50], [325, 44], [322, 42], [319, 44], [316, 50]]); g.closePath(); fill('#cbbd9c'); ink('255,244,220', 1, 1.6); ell(322, 74, 2.8, 11); fill('#141a2e'); ink('90,72,50', 1, 1.2); { const p = []; for (let q = 0; q <= 1.001; q += 0.05) p.push([lerp(322, 396, q), 74 + Math.sin(q * 5) * 12 + q * 172]); path(p); ink(RED, 0.95, 1.8); path([[322, 74], [312, 82], [304, 104], [307, 124]]); ink(RED, 0.95, 1.8); }
      const t = ramp(s, 0, 3.6); camel(lerp(-40, 150, t), 250, 1.2, now, s < 3.6 ? s * 5 : 0.6); gaze(272, 136, 322, 80, GOLD, ramp(s, 3.6, 5), 7);
    },
    cliff({ s, now, p }) {
      sky(1); const u = p.up; haze(300, 50, 190, 120, 0.8 + 0.6 * u); shape([[196, 300], [204, 240, 196, 206], [214, 150, 206, 120], [220, 98, 232, 94], [R, 86], [R, 320], [196, 320]]); g.closePath(); fill('#2a3558'); ink(PALE, 1, 1.6); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 10], x = 222 + a * 420, y = 110 + c * 160; path([[x, y], [x + 6 + d * 6, y + 12], [x + 2, y + 24]]); ink(PALE, 0.3, 0.9); } gate(306, 92, 30, 40);
      // 本来没有路的崖上，光铺下来一条路
      const S = [[128, 240], [176, 226], [212, 206], [250, 188], [222, 166], [262, 146], [240, 124], [282, 106], [306, 95]]; if (u > 0.01) fade(u, () => { path(S); ink('150,112,62', 1, 13); path(S); ink(GOLD, 0.5, 9); }); if (u > 0.01) for (let n = S.length - 1; n >= 0; n--) { const q = cl(u * 1.4 * S.length - (S.length - 1 - n)); if (q > 0) { haze(S[n][0], S[n][1], 34, 18, q); fade(q, () => { path([[S[n][0] - 20, S[n][1] - 3], [S[n][0] + 20, S[n][1] - 3], [S[n][0] + 17, S[n][1] + 4], [S[n][0] - 17, S[n][1] + 4]]); g.closePath(); fill('#e6bd74'); ink('255,240,200', 1, 1.2); }); } }
      for (let n = 0; n < 9; n++) { const x0 = 24 + (n % 5) * 30 + (n > 4 ? 14 : 0), y0 = n > 4 ? 258 : 232, w = u > 0.5 ? ramp(s, 2.6 + n * 0.3, 6.8) * Math.max(0, 7.4 - n * 1.3) : 0, i = Math.min(7, Math.floor(w)), f = w - i; if (w > 0.02) folk(lerp(i ? S[i][0] : x0, S[i + 1][0], f), lerp(i ? S[i][1] - 9 : y0, S[i + 1][1] - 9, f), 1, 4); else folk(x0, y0, 1, 4); if (u < 0.5 && n === 2) gaze(x0, y0, 290, 84, LAMP, (u > 0 ? 1 : ramp(s, 0.4, 3)) * (1 - u * 2), 11); }
    },
    left({ s, now }) {
      day(0.65); far(146, 0.5); pool(158, now, '#1d3a66', 0.5); shape([[L, 330], [L, 214], [60, 204, 180, 214], [300, 204, R, 190], [R, 330]]); g.closePath(); fill('#2a2a3e'); ink(GRAIN, 0.9, 1.5); // 船、网都留在岸边
      at(74, 206, -0.05, () => { shape([[-52, -18], [-40, 10, 0, 10], [40, 10, 54, -20], [20, -9, 0, -9], [-24, -9, -52, -18]]); g.closePath(); fill('#3a2c22'); ink(GRAIN, 1, 1.6); for (const q of [-30, -10, 12, 32]) seg(q, -10, q * 0.9, 6, GRAIN, 0.5, 1); seg(4, -10, 4, -66, WOOD, 1, 2.6); seg(-20, -58, 28, -58, WOOD, 1, 2.4); for (let n = 0; n < 5; n++) { ell(-15 + n * 9.6, -55, 5, 3.6); fill('#6a5a40'); ink(GRAIN, 0.9, 0.9); } }); shape([[20, 246], [44, 226, 74, 238], [102, 230, 118, 250], [70, 258, 20, 246]]); g.closePath(); fill('rgba(120,104,76,0.5)'); ink(GRAIN, 1, 1.2); for (let n = 0; n < 9; n++) { seg(28 + n * 10, 250, 38 + n * 9, 234, GRAIN, 0.7, 0.9); seg(38 + n * 9, 250, 28 + n * 10, 235, GRAIN, 0.7, 0.9); }
      const t = ramp(s, 0.2, 6), Q = curve([150, 232], [220, 256], [280, 240], [372, 212]); jesus(...Q(0.42 + t * 0.44), now); prints((q) => { const [a, c] = Q(q); return [a, c + 9]; }, 0.1 + t * 0.5, SEEK, 1); { const [x, y] = Q(0.14 + t * 0.42); seek(x, y, 1, 7); say(x, y, -0.2, SEEK, 1, now, 32, 0.5); } for (let n = 0; n < 6; n++) { const [x, y] = Q(cl(0.04 + t * 0.36 - n * 0.045)); folk(x - 6, y + (n % 2 ? 13 : -9), 1, 4); }
    },
    many({ s, now }) {
      sky(1); const k = ramp(s, 2, 6.4); dawn(0.7 * k); far(156, 0.7); ground(162, '#1b2542'); haze(200, 160, 420 * k, 130 * k, 1); // 撇下一间，后来到处是家、是亲人
      if (s < 1.4) fade(1 - ramp(s, 0.2, 1.4), () => house(200, 186, 0.8, now)); if (s < 2.4) { g.setLineDash([4, 4]); g.beginPath(); g.rect(150, 140, 100, 46); ink(PALE, 1 - ramp(s, 1.4, 2.4), 1.4); g.setLineDash([]); } [[200, 186, 0.8], [104, 180, 0.66], [296, 180, 0.66], [20, 186, 0.7], [382, 186, 0.7], [-70, 180, 0.7], [470, 182, 0.7], [560, 188, 0.7], [-160, 188, 0.7]].forEach(([x, y, z], n) => { const q = ramp(s, 1.4 + n * 0.4, 2.8 + n * 0.4); if (q > 0.02) house(x, lerp(y + 6, y, q), z * q, now + n); }); for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 33], q = ramp(s, 1.6 + c * 3.4, 2.8 + c * 3.4), x = 200 + (a - 0.5) * 380, y = 210 + (n % 5) * 12; if (Math.hypot(x - 200, y - 226) < 26) continue; light(x, y, 3.6, n % 4 ? LAMP : ABRA, q); } folk(200, 226, 1, 6.4); rings(200, 226, 0.4 + 0.6 * k, GOLD, 3, 14, now);
    },
    going({ s, now }) {
      day(0.6); far(130); ground(136, '#1d2745'); shape([[-420, 330], [-60, 236, 60, 180], [150, 122, 216, 118], [320, 112, 420, 118], [600, 132, R, 170], [R, 330]]); g.closePath(); fill('#25315a'); ink(PALE, 0.9, 1.4); const Q = curve([-20, 330], [120, 230], [210, 210], [262, 124]); road(Q, 70, 10); city(268, 122, 0.86, now); const [x, y] = Q(0.42 + ramp(s, 0, 6) * 0.1), X = x + 70, Y = y + 4; // 带到路边说
      jesus(X, Y, now); for (let n = 0; n < 12; n++) { const a = Math.PI * (-0.1 + n * 0.11); folk(X + Math.cos(a) * 68, Y + 8 + Math.sin(a) * 34, 1, 4); } say(X, Y, Math.PI / 2, GOLD, 1, now, 26, 0.8);
    },
    handed({ s, now }) {
      g.fillStyle = '#130f1c'; g.fillRect(L, -400, R - L, 1100); haze(200, 180, 260, 150, 0.7, '160,60,50'); const k = ramp(s, 0.4, 4.4); for (let y = 24, m = 0; y < 196; y += 16, m++) { seg(L, y, R, y, '150,110,120', 0.2, 0.7); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, Math.min(196, y + 16), '150,110,120', 0.16, 0.7); } ground(196, '#1d1726');
      // 外族的兵围上来：长矛，只有光暗下去
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), x = 200 + e * lerp(190, 50 + r * 28, k), y = 214 + (r % 2) * 20; spear(x + e * 9, y + 10, 78, -e * (0.1 + 0.22 * k)); light(x, y, 5, RED, 1); if (r < 3) say(x, y, e > 0 ? Math.PI : 0, RED, k, now + n * 0.3, 22, 0.5); } at(178, 256, 0.05, () => { seg(-16, 0, 6, 0, WOOD, 1, 4); for (const d of [-7, 0, 7]) { g.beginPath(); g.moveTo(6, 0); g.quadraticCurveTo(24, d - 4, 44, d); ink('190,140,110', 1, 1.6); } });
      gold(200, 224, lerp(1, 0.55, k), lerp(7.4, 5.6, k)); ring(200, 224, 15, GOLD, 0.7, 1.2);
    },
    third({ s, now }) {
      sky(1); // 两夜过去，第三天天亮
      const d = s < 4.4 ? 0.36 * Math.max(0, Math.sin((s / 4.4) * TAU * 1.5 - 1.6)) * (1 - ramp(s, 3.8, 4.4)) : 0, k = ramp(s, 4.4, 7.2); dawn(Math.max(d, k)); far(170); ground(196, '#1f2742'); haze(200, 172, 260 * k, 170 * k, 1.5 * k); tomb(200, 202, 1.35, 1 - k, k); if (k > 0) { haze(200, 180, 90 * k, 90 * k, 1.5 * k, ABRA); gold(200, lerp(180, 230, k), k, 8.6 * k); rings(200, 230, k * k, GOLD, 3, 16, now); }
    },
    veil({ s, now }) {
      sky(0.8); far(150, 0.5); ground(156, '#161f3b'); jesus(66, 200, now); say(66, 200, 0, GOLD, 1, now, 74, 0.5); const k = ramp(s, 0.4, 3); // 话到了那里，被一层布帘挡住
      for (const x of [166, 234]) seg(x, 56, x, 256, WOOD, 1, 3.4); seg(160, 60, 240, 60, WOOD, 1, 4); fade(0.3 + 0.7 * k, () => { path([[172, 62], [228, 62], [230, 250], [170, 250]]); g.closePath(); fill('#46506f'); ink(LAMP, 1, 1.6); for (let n = 0; n < 7; n++) { const p = []; for (let q = 0; q <= 10; q++) p.push([177 + n * 8 + Math.sin(q * 0.7 + now * 0.8 + n) * 1.4, 64 + q * 18.2]); path(p); ink(LAMP, 0.4, 1.2); } });
      for (let n = 0; n < 12; n++) folk(264 + (n % 4) * 32 + (Math.floor(n / 4) % 2) * 12, 184 + Math.floor(n / 4) * 28, 0.75, 4.4);
    },
    blind({ s, now }) {
      jericho(now); mat(176, 256, 76); bowl(238, 256, 0.9, 0); light(180, 238, 6.4, LAMP, 0.45); ring(180, 238, 12, PALE, 0.6, 1.2); seg(128, 262, 152, 200, WOOD, 1, 3); for (let n = 0; n < 4; n++) { const q = (now * 0.05 + n * 0.27) % 1; folk(-60 + q * 520, 200 + (n % 2) * 12, 0.95, 4); } if (s > 3) coin(238, 239, 3.6, 0.5);
    },
    hear({ s, now }) {
      g.fillStyle = '#05070f'; g.fillRect(L, -400, R - L, 1100); // 他那边是黑的，只有声音和脚步
      const k = ramp(s, 0.2, 4.6); light(200, 238, 6.6, LAMP, 0.55); ring(200, 238, 13, PALE, 0.6, 1.2); for (let n = 0; n < 60; n++) { const [a, c] = RND[n + 5], x = -260 + a * 860, y = 126 + c * 46, on = cl(k * 1.8 - ((x + 260) / 860) * 0.8); if (on > 0) { ell(x, y, 5, 2.4); fill(`rgba(${LAMP},${0.7 * on})`); ell(x + 10, y + 6, 5, 2.4); fill(`rgba(${LAMP},${0.5 * on})`); } } for (let n = 0; n < 5; n++) { const x = 40 + n * 80; motes(x, 176, lerp(x, 200, 0.8), 224, LAMP, k * 0.9, now + n * 0.5, 8); }
    },
    shout({ s, now }) {
      g.save(); g.translate(60, 262); g.scale(1.3, 1.3); g.translate(-60, -262);
      jericho(now, 0.25); const k = ramp(s, 0.4, 2); for (let n = 0; n < 12; n++) folk(96 + n * 22 + s * 4, 198 + (n % 3) * 8, 1, 4); const x = lerp(232, 256, ramp(s, 0, 6)); gold(x, 204, 1, 6.4); rings(x, 204, 1, GOLD, 3, 13, now); mat(70, 256, 70); light(74, 238, 7, LAMP, 0.65); for (let n = 0; n < 4; n++) motes(86, 235, x - 16, 196 + n * 6, LAMP, k, now + n * 0.77, 11, 1.8); g.restore();
    },
    louder({ s, now }) {
      g.save(); g.translate(200, 262); g.scale(1.3, 1.3); g.translate(-200, -262);
      jericho(now, 0.25); const k = ramp(s, 1.8, 4), stop = ramp(s, 3.4, 5.4); mat(196, 262, 76); for (let n = 0; n < 7; n++) { const x = 126 + n * 24, y = 214 + Math.abs(n - 3) * 5; folk(x, y, lerp(1, 0.8, k), 4.6); motes(x, y + 6, lerp(x, 200, 0.6), lerp(y, 246, 0.6), LAMP, 1 - k * 0.6, now + n * 0.2, 3, 1.2); } // 前面的人叫他别出声，他的声音盖过去
      light(200, 246, 7.4, LAMP, 0.8); const x = lerp(286, 306, ramp(s, 0, 3)); for (let n = 0; n < 9; n++) { const t = -2.75 + n * 0.29, z = 54 + (n * 17 % 23); motes(200 + Math.cos(t) * 14, 246 + Math.sin(t) * 14, 200 + Math.cos(t) * z * 1.5, 246 + Math.sin(t) * z, LAMP, 0.7 * k, now + n * 0.43, 5, 1.6); } for (let n = 0; n < 6; n++) motes(212, 240, x - 14, 186 + n * 5, n % 2 ? LAMP : '255,240,204', k, now * 1.2 + RND[n + 40][0], 10, 2); gold(x, 194, 1, 6.6); rings(x, 194, 0.5 + 0.5 * stop, GOLD, 4, 13, now); g.restore();
    },
    near({ s, now }) {
      jericho(now, 0.12); const t = ramp(s, 0.2, 3), x = lerp(60, 166, t), y = lerp(238, 214, t); mat(50, 258, 64); prints((q) => [lerp(60, 166, q), lerp(252, 226, q)], t, LAMP, 1, 0.09); light(x, y, 7, LAMP, 0.65); ring(x, y, 13, PALE, 0.7, 1.2); for (const e of [-1, 1]) if (t < 1) folk(x + e * 15, y + 4, 1 - t, 4); jesus(244, 208, now); say(244, 208, Math.PI, GOLD, ramp(s, 2.4, 3.6), now, 50, 0.45); for (let n = 0; n < 14; n++) { const a = -1.3 + n * 0.2; folk(222 + Math.cos(a) * 128 + (n % 2) * 12, 210 + Math.sin(a) * 40, 1, 3.8); }
    },
    see({ s, now }) {
      const k = ramp(s, 0.8, 3.4); jericho(now, 0.78 * (1 - k)); haze(140, 214, 260 * k, 150 * k, 1.2 * k); if (k > 0.3) for (let n = 0; n < 24; n++) plant('flower', -400 + n * 52, 240 + (n * 29 % 24), 0.7 * k, now, n); const t = ramp(s, 3.4, 7.6), jx = lerp(214, 300, t), x = lerp(140, 230, t); mat(56, 256, 60); jesus(jx, 204, now); prints((q) => [lerp(140, 230, q), 226], t, LAMP, 1, 0.09); light(x, 210, lerp(6, 9.4, k), LAMP, lerp(0.5, 1, k)); rings(x, 210, k, LAMP, 3, 17, now); for (const e of [-9, 0, 9]) motes(x + e, 194, x + e * 2, 132 + Math.abs(e), LAMP, ramp(s, 4, 5), now + e, 7); for (let n = 0; n < 16; n++) { const X = 20 + n * 25, y = 244 + (n % 2) * 12 - Math.abs(Math.sin(now * 3 + n)) * 5 * t; folk(X, y, 0.4 + 0.6 * k, 4); if (n % 3 === 0) motes(X, y - 7, X, y - 42, GOLD, t, now + n * 0.3, 5, 1.5); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
