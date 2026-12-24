// 《路加福音》第 4 章故事版的画面：荒野里的三次试探、拿撒勒的会堂与山崖、迦百农的污鬼、太阳下山以后。
// 光的说法（全书一致）：耶稣 金，众人与病人 蓝白，约瑟 天蓝，西门（彼得）橙，西门的岳母 淡粉，天使 暖白的光。
// 魔鬼与污鬼没有样子，只是一团红黑的影（和一群发怒的人的红光不同：人是一点光，影是一团黑烟）。
// 这一章另加：以利亚、以利沙时候的先知 青绿；得了病的人，光是灰的，带着斑。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, JOHN, JOSEPH, KING, MARY, RND, STONE, WOOD, lukeProps } from './luke-3.js';

const SEER = '104,214,198', SICK = '150,150,166';

export const BEATS = [
  { at: '四十天，他受魔鬼的试探', set: 'forty', dur: 7.5, p: {} },
  { at: '吩咐这块石头变成饼', set: 'bread', dur: 6, p: { ask: 1 } },
  { at: '人活着不是单靠饼', set: 'bread', dur: 6, p: { ask: 1, ans: 1 } },
  { at: '一眨眼的工夫', set: 'realms', dur: 6, p: { show: 1 } },
  { at: '我愿意给谁就给谁', set: 'realms', dur: 6.5, p: { show: 1, give: 1 } },
  { at: '要拜主你的上帝', set: 'realms', dur: 6, p: { show: 1, give: 1, ans: 1 } },
  { at: '圣殿的最高处', set: 'height', dur: 6, p: {} },
  { at: '免得你的脚碰在石头上', set: 'height', dur: 6.5, p: { hands: 1 } },
  { at: '不可试探主你的上帝', set: 'height', dur: 5.5, p: { hands: 1, ans: 1 } },
  { at: '等候时机', set: 'leave', dur: 6.5, p: {} },
  { at: '他的名声传遍了', set: 'galilee', dur: 7, p: {} },
  { at: '站起来要诵读经书', set: 'hall', dur: 6.5, p: { read: 1 } },
  { at: '向贫穷的人传好消息', set: 'scroll', dur: 7, p: {} },
  { at: '被掳的得释放', set: 'free', dur: 8, p: {} },
  { at: '交还给会堂的差役', set: 'hall', dur: 6.5, p: { read: 1, sit: 1 } },
  { at: '在你们耳中应验了', set: 'hall', dur: 6, p: { read: 1, sit: 1, now: 1 } },
  { at: '这不是约瑟的儿子吗', set: 'hall', dur: 6, p: { read: 1, sit: 1, now: 1, son: 1 } },
  { at: '治好你自己吧', set: 'towns', dur: 7, p: {} },
  { at: '自己的家乡是受欢迎的', set: 'doors', dur: 7, p: {} },
  { at: '天闭塞了三年零六个月', set: 'drought', dur: 8, p: {} },
  { at: '许多患麻风的人', set: 'naaman', dur: 7, p: {} },
  { at: '个个怒气冲冲', set: 'hall', dur: 6, p: { read: 1, sit: 1, mad: 1 } },
  { at: '带他到山崖边', set: 'cliff', dur: 7, p: { edge: 1 } },
  { at: '从他们中间穿过去', set: 'cliff', dur: 7, p: { edge: 1, past: 1 } },
  { at: '耶稣下到迦百农', set: 'capern', dur: 7, p: {} },
  { at: '被污鬼的灵附着', set: 'demon', dur: 6, p: { cry: 1 } },
  { at: '从这人身上出来！', set: 'demon', dur: 5.5, p: { cry: 0, hush: 1 } },
  { at: '摔在众人中间', set: 'demon', dur: 6.5, p: { cry: 0, hush: 1, out: 1 } },
  { at: '彼此议论说', set: 'demon', dur: 5.5, p: { cry: 0, hush: 0, out: 1, talk: 1 } },
  { at: '传到了周围各处', set: 'news', dur: 7, p: {} },
  { at: '正发着高烧', set: 'home', dur: 6, p: { hot: 1 } },
  { at: '斥责那热病', set: 'home', dur: 6, p: { hot: 0, near: 1 } },
  { at: '立刻起来招待他们', set: 'home', dur: 6.5, p: { hot: 0, near: 0, up: 1 } },
  { at: '太阳下山了', set: 'dusk', dur: 8, p: { heal: 1 } },
  { at: '又有鬼从许多人身上出来', set: 'dusk', dur: 7, p: { heal: 1, out: 1 } },
  { at: '天亮以后', set: 'morning', dur: 7, p: {} },
  { at: '到别的城去传', set: 'onward', dur: 7, p: {} },
  { at: '各地的会堂里宣讲', set: 'halls', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { bread: { ask: 0, ans: 0 }, realms: { show: 0, give: 0, ans: 0 }, height: { hands: 0, ans: 0 }, hall: { read: 0, sit: 0, now: 0, son: 0, mad: 0 }, cliff: { edge: 0, past: 0 }, demon: { cry: 0, hush: 0, out: 0, talk: 0 }, home: { hot: 1, near: 0, up: 0 }, dusk: { heal: 0, out: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, palm, path, rage, ring, seg, sky } = K;
  const { angel, box, colonnade, crown, curve, day, descend, fade, far, folk, ground, haze, house, lamp, loaf, mat, olive, one, prints, quad, reeds, rings, road, rolled, room, say, scroll, shade, shape, stone, stones, stream, temple, tufts, village, wild } = lukeProps(K);
  /** 有病的人：灰的光，上面有斑。well 好了几成 */
  const ill = (x, y, r, now, well = 0) => { if (well > 0.02) one(x, y, LAMP, r, well, now); if (well < 0.98) fade(1 - well, () => { haze(x, y, r * 3.4, r * 3.4, 0.4, SICK); ell(x, y, r, r); fill('#8c8c9c'); ink('200,200,214', 0.8, 0.8); for (const [a, b] of [[-0.4, -0.3], [0.35, 0.1], [-0.1, 0.5]]) { ell(x + a * r, y + b * r, r * 0.24, r * 0.2); fill('#4c3f4e'); } }); };
  /** 会堂里面：靠墙的石头长凳、柱子、放书卷的木箱、灯。地面在 204 */
  const synagogue = (now, warm = 0) => {
    g.fillStyle = '#1c2442'; g.fillRect(L, -400, R - L, 1100); for (let y = -86, m = 0; y < 150; y += 16, m++) { seg(L, y, R, y, STONE, 0.13, 0.6); for (let x = L + (m % 2) * 22; x < R; x += 44) seg(x, y, x, y + 16, STONE, 0.1, 0.6); }
    box(L, 24, R - L, 9, '#5a4430', WOOD, 0.9, 1.2); for (let x = L + 12; x < R; x += 58) box(x - 5, 34, 10, 9, '#4a3826', WOOD, 0.9, 1);
    for (const x of [-300, -190, 410, 520, 640]) box(x, 66, 34, 40, '#0c1226', STONE, 0.8, 1.6); for (const x of [84, 292]) { box(x + 6, 58, 16, 32, '#0c1226', STONE, 0.9, 1.6); }
    for (let n = 0; n < 3; n++) box(L, 150 + n * 17, R - L, 17, ['#39425f', '#323b57', '#2b344f'][n], STONE, 0.7, 1);
    g.fillStyle = '#262a44'; g.fillRect(L, 200, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 200 + n * (6 + n), R, 200 + n * (6 + n), STONE, n ? 0.16 : 0.8, n ? 0.7 : 1.2); for (let n = -14; n < 20; n++) seg(200 + n * 40, 200, 200 + n * 74, 300, STONE, 0.12, 0.7);
    for (const x of [-250, -110, 30, 370, 510, 650]) { box(x - 9, 33, 18, 176, '#46506e', STONE, 0.95, 1.2); box(x - 14, 33, 28, 9, '#59607c', STONE, 0.95, 1); box(x - 14, 202, 28, 10, '#59607c', STONE, 0.95, 1); for (const e of [-3, 3]) seg(x + e, 46, x + e, 198, STONE, 0.25, 0.7); }
    if (warm) haze(200, 160, 260, 110, 0.5 * warm);
  };
  const pews = (now, f) => { for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 80], row = n % 3, x = 56 + ((n * 0.618 + a * 0.06) % 1) * 290, y = 144 + row * 17; if (Math.abs(x - 200) < 34 && row > 0) continue; f(x, y, n, b); } for (let n = 0; n < 30; n++) { const [a, , c] = RND[n + 120]; f(n % 2 ? -20 - a * 380 : 390 + a * 380, 144 + (n % 3) * 17, n + 26, c); } };

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    forty({ s, now }) {
      sky(0.95); wild(186); const t = ramp(s, 0.2, 6.6); // 四十天：太阳走过的弧上，一天一点
      for (let n = 0; n < 40; n++) { const a = Math.PI * (1.06 + (n / 39) * 0.88), x = 200 + Math.cos(a) * 178, y = 158 + Math.sin(a) * 122, k = cl(t * 40 - n); if (k > 0) { light(x, y, 3.1 * k, n % 2 ? '255,214,140' : GOLD, 0.95 * k); } else { ell(x, y, 1.4, 1.4); fill(`rgba(${PALE},0.5)`); } }
      stones(202, 84, 5, 34); const P = curve([-30, 214], [90, 288], [180, 190], [212, 236]); prints(P, 0.04 + t * 0.94, GOLD, 1, 0.026); const [x, y] = P(0.04 + t * 0.94); one(x, y - 3, GOLD, lerp(8.4, 6.4, t), lerp(1, 0.75, t), now); for (let n = 0; n < 2; n++) { const q = 1 - ((now * 0.24 + n / 2) % 1); ring(x, y - 3, 8 + q * 20, GOLD, 0.6 * t * (1 - q), 1); } // 往里收的圈：饿
      shade(332, 204 + Math.sin(now * 0.8) * 2, 1.05, now, ramp(s, 1.6, 4)); stone(304, 236, 1.6, 4); stone(366, 232, 1.4, 9);
    },
    bread({ s, now, p, B }) {
      sky(0.9); wild(170); stones(186, 90, 33, 22); const a = p.ans, w = 1 - a; descend(110, 186, a, now); one(110, 194, GOLD, lerp(6.6, 8.6, a), lerp(0.85, 1, a), now); rings(110, 194, 0.4 + a * 0.6, GOLD, 3, 13, now);
      shade(326, 178, lerp(1.35, 0.9, a), now, lerp(1, 0.6, a)); if (!B.p.ans) say(326, 178, Math.PI, now, FOE, p.ask, 70, 26, 0.5);
      // 地上一块石头，和它上面浮着的一个饼的影子
      stone(214, 240, 3.1, 2); const k = p.ask * w; if (k > 0.02) fade(k * (0.75 + 0.2 * Math.sin(now * 2)), () => { haze(214, 172, 60, 40, 0.8); g.setLineDash([4, 3]); ell(214, 172, 34, 15); fill('rgba(185,138,76,0.75)'); ink('250,222,168', 1, 1.6); g.setLineDash([]); for (const [u, v, q] of [[-15, -2, 4], [3, -6, 3], [14, 3, 4.4], [-3, 5, 3.4]]) { ell(214 + u, 172 + v, q, q * 0.55); fill('rgba(112,68,34,0.8)'); } for (let n = 0; n < 3; n++) { const q = [], x = 200 + n * 14; for (let m = 0; m <= 10; m++) q.push([x + Math.sin(m * 0.8 + now * 2 + n) * 3, 154 - m * 2.6]); path(q); ink('250,236,210', 0.6, 1.1); } });
      if (a > 0.3) fade((a - 0.3) * 1.4, () => rolled(48, 246, 1.6, -0.05));
    },
    realms({ s, now, p, B }) {
      sky(0.9); const a = p.ans, lit = p.show * (1 - a * 0.85), blink = B.p.give ? 1 : ramp(s, 0.9, 1.5); hills(156, L, R, 0.8); g.fillStyle = '#141d3a'; g.fillRect(L, 155, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 156 + n * (5 + n * 1.6), R, 156 + n * (5 + n * 1.6), PALE, 0.13, 0.6);
      haze(250, 190, 320, 90, 0.75 * lit * blink); if (!B.p.give) haze(250, 180, 400, 160, Math.max(0, 1 - Math.abs(s - 1.4) * 1.6), HOLY);
      // 天下的国：一座座城，各有各的样子
      const C = [[176, 176, 0.24, 0], [250, 172, 0.22, 1], [324, 176, 0.26, 2], [392, 182, 0.28, 0], [212, 204, 0.34, 2], [296, 208, 0.36, 0], [376, 220, 0.42, 1], [250, 244, 0.46, 0], [336, 256, 0.5, 2], [470, 196, 0.34, 1], [560, 220, 0.4, 0], [680, 200, 0.36, 2]];
      C.forEach(([x, y, k, kind], n) => { fade(0.25 + 0.75 * blink, () => { if (kind === 0) village(x, y, k, lit * blink, now, n); else if (kind === 1) { colonnade(x - 90 * k, x + 90 * k, y, 74 * k, 26 * k); path([[x - 98 * k, y - 78 * k], [x, y - 112 * k], [x + 98 * k, y - 78 * k]]); g.closePath(); fill('#333c5a'); ink(STONE, 0.95, 1.1); } else { quad([[x - 78 * k, y], [x - 62 * k, y - 60 * k], [x + 62 * k, y - 60 * k], [x + 78 * k, y]], '#2b3554', STONE, 0.95, 1.1); box(x - 40 * k, y - 104 * k, 80 * k, 44 * k, '#333c5a', STONE, 0.95, 1.1); box(x - 12 * k, y - 30 * k, 24 * k, 30 * k, `rgba(246,206,128,${lit * blink})`, GOLD, 0.8, 0.9); for (const e of [-26, 0, 26]) box(x + (e - 4) * k, y - 90 * k, 8 * k, 14 * k, `rgba(246,206,128,${lit * blink})`); } });
        const up = p.give * (1 - a), cy = y - 104 * k; crown(lerp(x, 176 + [0, 26, 52, 10, 38, 68, -4, 24, 50][n % 9], up), lerp(cy, [42, 34, 46, 62, 58, 66, 82, 80, 88][n % 9] + Math.sin(now + n) * 1.5, up) - Math.sin(up * Math.PI) * 18, 0.75, blink * (1 - a) * (n < 9 ? 1 : 1 - up)); });
      // 高处：一座山头
      const M = [[-60, 300], [-20, 214], [6, 190], [18, 150], [44, 118], [62, 112], [104, 110], [122, 122], [130, 158], [152, 196], [162, 232], [196, 300]]; path([[L, 300], [L, 250], [-150, 236], ...M]); g.closePath(); fill('#222c4a'); ink(STONE, 1, 1.5); for (const [x, y] of [[24, 160], [60, 140], [96, 150], [40, 200], [90, 196], [130, 220], [70, 230], [0, 220]]) { path([[x, y], [x + 8, y + 14], [x + 3, y + 30]]); ink(STONE, 0.3, 0.8); }
      descend(66, 96, a, now, HOLY, -140, 90); one(66, 100, GOLD, 7.4, 1, now); rings(66, 100, 0.5 + a * 0.5, GOLD, 3, 13, now); shade(116, 90 - a * 0, lerp(1, 0.6, a), now, lerp(1, 0.7, a)); if (!a && B.p.give) say(116, 90, Math.PI, now, FOE, 1, 20, 20, 0.6);
    },
    height({ s, now, p, B }) {
      sky(0.9); const a = p.ans, h = p.hands * (1 - a); hills(214, L, R, 0.7); ground(220, '#17203c'); village(326, 252, 0.44, 0.6, now, 3); village(430, 262, 0.5, 0.6, now, 6); village(-60, 240, 0.3, 0.5, now, 6); // 山谷里的房子
      // 圣殿外院的大墙，一直落到谷底
      box(L, 96, 176 - L, 400, '#2b3554', STONE, 1, 1.8); for (let y = 110, m = 0; y < 300; y += 16, m++) { seg(L, y, 176, y, STONE, 0.26, 0.8); for (let x = 176 - (m % 2) * 20; x > L; x -= 40) seg(x, y, x, y + 16, STONE, 0.22, 0.8); } box(L, 88, 186 - L, 9, '#4a4a56', GOLD, 0.95, 1.2); for (let x = 180; x > L; x -= 14) box(x - 8, 80, 8, 8, '#3a4462', STONE, 0.9, 0.9);
      temple(66, 90, 0.5, now, { glow: 0.8 }); for (const [x, k, n] of [[216, 1.8, 3], [250, 2.2, 8], [196, 1.4, 12], [286, 1.6, 5]]) stone(x, 266 + (n % 3) * 5, k, n);
      one(164, 70, GOLD, 7.4, 1, now); rings(164, 70, 0.5 + a * 0.5, GOLD, 3, 13, now); shade(120, 50, lerp(1.05, 0.6, a), now, lerp(1, 0.6, a)); if (!a) say(120, 50, 0.4, now, FOE, 1, 26, 20, 0.6);
      if (h > 0.01) fade(h, () => { g.setLineDash([3, 6]); seg(214, 78, 214, 172, GOLD, 0.6, 1.2); g.setLineDash([]); for (let n = 0; n < 5; n++) { const x = 214 + [-52, -28, 0, 28, 52][n], y = 206 - [22, 8, 2, 8, 22][n]; angel(x, y + Math.sin(now * 1.3 + n) * 2, now + n, 0.95, 0.3); } for (let n = 0; n < 3; n++) { ell(214, 172 + n * 7, 42 + n * 7, 16 + n * 4, 0, 0.25, Math.PI - 0.25); ink(HOLY, 0.85 - n * 0.2, 1.5); } g.setLineDash([2, 3]); ring(214, 176, 7, GOLD, 0.9, 1.3); g.setLineDash([]); });
      if (a > 0.02) descend(164, 68, a, now, HOLY, -140, 80);
    },
    leave({ s, now }) {
      day(0.5 * ramp(s, 2, 6.5)); wild(180); stones(196, 90, 60, 26); const t = ramp(s, 0.4, 5.6); one(128, 220, GOLD, 8, 1, now); rings(128, 220, 1, GOLD, 4, 13, now); 
      shade(lerp(180, 338, t), lerp(212, 190, t), lerp(1.25, 0.72, t), now); // 躲到大石头后面，没有走远
      stone(318, 212, 3, 7); stone(362, 214, 3.2, 2); tufts(200, 80, now, 22, '190,190,130');
    },
    galilee({ s, now }) {
      day(0.5); far(116); ground(122, '#1f2945'); shape([[210, 146], [250, 132, 322, 136], [380, 142, 372, 172], [352, 208, 288, 206], [212, 200, 210, 146]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 6; n++) seg(236 + n * 4, 150 + n * 9, 344 - n * 6, 150 + n * 9, LAMP, 0.35, 0.8); // 加利利湖
      const V = [[60, 158, 0.32], [140, 144, 0.26], [196, 232, 0.4], [330, 244, 0.42], [56, 226, 0.36], [392, 158, 0.3], [-90, 200, 0.4], [520, 210, 0.44], [660, 180, 0.4], [-240, 180, 0.4]]; const P = curve([-20, 262], [90, 240], [90, 200], [150, 190]), t = ramp(s, 0, 4.5), [x, y] = P(t); road(P, 15, 8); prints(P, t, GOLD, 0.9);
      V.forEach(([a, b, k], n) => { const q = ramp(s, 1.4 + n * 0.42, 2.8 + n * 0.42); village(a, b, k, 0.15 + 0.85 * q, now, n); haze(a, b - 16, 70 * k * 3, 50 * k * 3, 0.55 * q); }); for (let n = 0; n < 4; n++) { const q = (now * 0.14 + n / 4) % 1; ell(x, y, 12 + q * 230, 5 + q * 84); ink(GOLD, 0.65 * (1 - q) * ramp(s, 1, 3), 1.2); } one(x, y - 4, GOLD, 7, 1, now);
    },
    hall({ s, now, p, B }) {
      near(p.now * (1 - p.son), 222, 180, 1.7); synagogue(now, 0.6 + p.now * 0.6 - p.mad * 0.4); const sit = p.sit, m = p.mad; lamp(70, 126, now, 0.9, 1.1); lamp(322, 126, now, 0.9, 1.1);
      box(148, 206, 104, 10, '#4a4a5e', STONE, 1, 1.2); box(140, 216, 120, 9, '#3c4058', STONE, 0.9, 1.1); box(176, 184, 48, 22, `rgba(74,74,94,${sit})`, STONE, sit, 1.1); // 讲解的人坐的石凳
      box(280, 188, 46, 34, '#5a422c', WOOD, 1, 1.5); seg(280, 199, 326, 199, WOOD, 0.8, 1); rolled(296, 184, 0.6); rolled(312, 184, 0.6); // 装书卷的木箱
      pews(now, (x, y, n, b) => { const c = m > 0.5 ? FOE : LAMP, lean = p.now * (1 - m) * 0.03 + sit * (1 - m) * 0.05; const px = lerp(x, 200, lean), py = y - m * 7 * Math.abs(Math.sin(now * 3 + n)); light(px, py, 3.7, c, 1); if (m > 0.05 && n % 2) rage(px, py, m * 0.55); if (p.now > 0.05 && m < 0.5) ring(px, py, 6.5, GOLD, p.now * 0.8, 1); if (sit > 0.5 && !B.p.now && !m && Math.abs(x - 200) > 24) { const t = Math.atan2(180 - py, 200 - px); seg(px + Math.cos(t) * 6, py + Math.sin(t) * 6, px + Math.cos(t) * 12, py + Math.sin(t) * 12, HOLY, 0.9 * sit, 1.2); } });
      // 差役把书卷递过来，读完再还回去
      const go = B.p.sit ? 1 - sit : ramp(s, 0, 2.6), hx = lerp(284, 232, go), y = lerp(180, 176, sit); one(hx + 10, 196, SEER, 5.4, 1, now); if (B.p.sit) rolled(lerp(292, 146, go), lerp(190, 190, go), 0.9); else { const u = ramp(s, 3, 5.6); if (u < 0.05) rolled(lerp(hx, 146, ramp(s, 1.8, 3)), 188, 0.9); else scroll(146, 192, lerp(20, 74, u), 28, 1, 1, 3); }
      one(200, sit > 0.5 ? y - 2 : 176, GOLD, 8.4, 1, now); if (p.now > 0.02) for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ring(200, y, 12 + q * 170, GOLD, 0.8 * (1 - q) * p.now * (1 - m), 1.3); } else rings(200, sit > 0.5 ? y - 2 : 176, 0.8, GOLD, 3, 14, now);
      // 有人想起来：这不是约瑟家的孩子吗
      if (p.son > 0.02) fade(p.son, () => { haze(200, 78, 150, 62, 1, JOSEPH); ell(200, 80, 122, 44); fill('rgba(16,24,50,0.88)'); ink(JOSEPH, 0.7, 1.2); house(158, 108, 0.78, now); one(222, 92, JOSEPH, 6, 1, now); one(244, 98, GOLD, 4, 1, now); for (let n = 0; n < 3; n++) seg(268 + n * 5, 104 - n * 5, 296 + n * 3, 104 - n * 5, WOOD, 1, 3.4); for (const [a, b] of [[86, 160], [300, 176], [128, 144]]) say(a, b, a < 200 ? 0.1 : 3.0, now + a, LAMP, 1, 24, 7, 0.6); });
      if (m > 0.05) for (const [a, b] of [[80, 160], [136, 176], [270, 176], [330, 160]]) say(a, b, Math.atan2(172 - b, 200 - a), now + a, FOE, m, 46, 8, 0.5);
    },
    scroll({ s, now }) {
      sky(0.85); ground(206, '#1d2542'); const k = ramp(s, 0.6, 4); descend(200, 60, k, now, HOLY, -160, 130); one(200, 46, GOLD, 9.4, 1, now); rings(200, 46, 1, GOLD, 3, 16, now); scroll(200, 122, lerp(120, 250, ramp(s, 0, 2)), 76, 1, 1, 4); { const q = ramp(s, 1.4, 3.4); haze(200, 122, 100 * q, 40 * q, 0.5 * q); }
      // 贫穷的人：空碗旁边灰暗的光，好消息到了就亮起来
      for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 33], x = 30 + n * 42 + a * 8, y = 236 + b * 14, q = ramp(s, 2.6 + n * 0.28, 4.2 + n * 0.28); if (q > 0) haze(x, y, 30 * q, 26 * q, 0.8 * q); one(x, y, LAMP, lerp(3.4, 4.8, q), lerp(0.4, 1, q), now); shape([[x + 9, y + 4], [x + 11, y + 12, x + 17, y + 12], [x + 23, y + 12, x + 25, y + 4]]); g.closePath(); fill('#4a3826'); ink(WOOD, 0.95, 1); ell(x + 17, y + 4, 8, 2); fill('#1a1420'); ink(WOOD, 0.9, 0.9); }
      for (let n = 0; n < 4; n++) { const q = (now * 0.2 + n / 4) % 1; g.beginPath(); g.arc(200, 130, 60 + q * 110, 0.22 * Math.PI, 0.78 * Math.PI); ink(GOLD, 0.6 * Math.sin(Math.PI * q) * ramp(s, 2, 4), 1.2); }
    },
    free({ s, now }) {
      sky(0.75); far(178, 0.7); ground(184, '#1c2440'); const a = ramp(s, 0.4, 2.8), b = ramp(s, 2.8, 5), c = ramp(s, 5, 7.6);
      // 被掳的得释放：铁链断开
      haze(70, 190, 70 * a, 60 * a, 0.8 * a); one(lerp(70, 84, a), lerp(200, 180, a), LAMP, 6.4, lerp(0.6, 1, a), now); const link = (x, y, r, k = 1) => at(x, y, r, () => { ell(0, 0, 9, 5.4); ink('30,34,50', 1, 5); ell(0, 0, 9, 5.4); ink('176,184,204', k, 2.8); }); box(18, 150, 11, 64, '#4a4a5e', STONE, 1, 1.2); for (let n = 0; n < 6; n++) { const f = n < 3 ? 0 : a; link(lerp(34 + n * 13, 34 + n * 13 + (n < 3 ? 0 : 18), f), lerp(184 + Math.sin((n / 5) * Math.PI) * 14, n < 3 ? 190 + n * 10 : 228 + (n % 2) * 4, a), lerp((n % 2) * 0.9, n < 3 ? 1 : 0.2 * n, a)); } if (a > 0.2 && a < 0.95) for (let n = 0; n < 6; n++) { const t = n * 1.05; seg(74 + Math.cos(t) * 5, 196 + Math.sin(t) * 5, 74 + Math.cos(t) * 13, 196 + Math.sin(t) * 13, HOLY, 0.9, 1.4); }
      // 瞎眼的得看见：周围是黑的，然后看见了树、花和天
      fade(0.25 + 0.75 * b, () => { olive(166, 218, 1.05, now); palm(236, 218, 74, 1); for (let n = 0; n < 13; n++) { const x = 140 + n * 10, y = 224 + (n % 3) * 7; seg(x, y, x, y - 7, '150,206,186', 0.9, 1); ell(x, y - 8, 2.8, 2.8); fill(['#e8c46a', '#d9738a', '#e6ecff'][n % 3]); } }); haze(200, 176, 96 * b, 84 * b, 0.7 * b); if (b < 0.99) { const q = g.createRadialGradient(200, 192, 6, 200, 192, 86); q.addColorStop(0, `rgba(3,4,10,${1 - b})`); q.addColorStop(0.72, `rgba(3,4,10,${0.96 * (1 - b)})`); q.addColorStop(1, 'rgba(3,4,10,0)'); g.fillStyle = q; g.fillRect(114, 106, 172, 172); } one(200, 206, LAMP, 6.4, lerp(0.5, 1, b), now); rings(200, 206, b * 0.8, LAMP, 2, 12, now);
      // 受压迫的得自由：压在身上的重担卸下来
      haze(336, 200, 70 * c, 60 * c, 0.8 * c); { const y = lerp(184, 226, c), x = lerp(328, 374, c); at(x, y, lerp(0, 0.4, c), () => { for (const [u, v, w, h, d] of [[-17, 0, 19, 24, '#5a4a30'], [17, 0, 19, 24, '#54452e'], [0, -21, 20, 23, '#65533a']]) { shape([[u - w * 0.7, v], [u - w * 1.15, v - h * 0.6, u - 5, v - h], [u - 7, v - h - 6], [u + 7, v - h - 6], [u + 5, v - h], [u + w * 1.15, v - h * 0.6, u + w * 0.7, v]]); g.closePath(); fill(d); ink('222,190,132', 1, 1.4); seg(u - 5, v - h, u + 5, v - h, GOLD, 1, 2); } path([[-34, -3], [0, -46], [34, -3]]); ink(WOOD, 1, 1.8); }); one(328, lerp(196, 184, c), LAMP, lerp(4.8, 6.6, c), lerp(0.55, 1, c), now); if (c > 0.6) rings(328, 184, (c - 0.6) * 2.5, GOLD, 2, 12, now); }
    },
    towns({ s, now }) {
      day(0.4); far(150); ground(156, '#1c2542'); // 右边：湖边的迦百农，那里的病人好了；左边：山上的拿撒勒，等着看
      const k = ramp(s, 0.4, 3); g.save(); g.beginPath(); g.rect(250, 196, 700, 200); g.clip(); stream(196, 300, now); g.restore(); shape([[250, 300], [246, 240, 262, 210], [272, 196, 300, 196]]); ink(STONE, 0.8, 1.2); haze(322, 170, 110 * k, 60 * k, 0.9 * k); village(322, 192, 0.46, 0.2 + 0.8 * k, now, 1); for (let n = 0; n < 7; n++) { const q = ramp(s, 1 + n * 0.3, 2.4 + n * 0.3); ill(268 + n * 17, 206 + (n % 2) * 7, 3.8, now, q); if (q > 0.6) ring(268 + n * 17, 206 + (n % 2) * 7, 8, GOLD, 0.7 * q, 1); }
      village(74, 188, 0.62, 0.25, now, 4); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 9]; const x = 20 + n * 15 + a * 6, y = 214 + b * 14; if (n % 3) folk(x, y, 1, 3.4); else ill(x, y, 3.8, now, 0); } one(172, 220, GOLD, 7.6, 1, now); rings(172, 220, 0.8, GOLD, 3, 13, now); for (const [x, y] of [[64, 218], [110, 222], [140, 214]]) say(x, y, 0.05, now + x * 0.1, LAMP, ramp(s, 2.4, 4), 34, 7, 0.5);
      g.setLineDash([2, 5]); g.beginPath(); g.moveTo(300, 150); g.quadraticCurveTo(200, 78, 96, 126); ink(GOLD, 0.7 * ramp(s, 3, 5.4), 1.3); g.setLineDash([]);
    },
    doors({ s, now }) {
      sky(0.8); far(120, 0.7); ground(126, '#1b2440'); const t = ramp(s, 0, 5.6), P = curve([-10, 196], [120, 250], [230, 208], [326, 206]); road((q) => { const [x, y] = P(q * 1.3); return [x, y + 4]; }, 30, 22, 0.8);
      // 家乡的房子，他走过一家，门就关上一家；远处别的村子亮着
      for (const [x, y, k, q] of [[60, 176, 1.02, 0.14], [178, 176, 1.02, 0.4], [300, 176, 1.02, 0.7], [430, 176, 1.02, 1.5], [-70, 176, 1.02, 0], [560, 178, 1, 1.5], [690, 176, 1, 1.6], [-200, 176, 1, 0], [-330, 176, 1, 0]]) { const c = cl((t - q) * 6 + 0.5); house(x, y, k, now, { lit: 1 - c, stair: x % 4 ? -1 : 1 }); if (c > 0) at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-10, -32, 20 * c, 32); fill('#5a422c'); ink(WOOD, 1, 1.4); if (c > 0.9) for (const e of [-25, -8]) { box(-10, e - 2, 20, 4, '#7a5a3a', WOOD, 1, 0.9); } }); }
      for (const [x, y] of [[96, 124], [238, 122], [356, 124]]) village(x, y, 0.2, 1, now, x); const [x, y] = P(t); prints(P, t, GOLD, 1, 0.04); one(x, y - 2, GOLD, 7.4, 1, now); rings(x, y - 2, 0.7, GOLD, 2, 13, now);
    },
    drought({ s, now }) {
      { const q = g.createLinearGradient(0, -100, 0, 180); q.addColorStop(0, '#2a2438'); q.addColorStop(1, '#8a5a40'); g.fillStyle = q; g.fillRect(L, -400, R - L, 700); } haze(110, 34, 130, 120, 0.9, '255,190,110'); ell(110, 34, 13, 13); fill('#ffdf9e'); hills(140, L, R, 0.6); g.fillStyle = '#3a2c34'; g.fillRect(L, 139, R - L, 500);
      for (let n = 0; n < 62; n++) { const [a, b, c] = RND[n + 150], x = L + a * (R - L), y = 156 + b * 124, w = 7 + c * 13 + b * 8; if (x > 262) continue; path([[x - w, y], [x - w * 0.3, y - 4 - c * 3], [x + w * 0.4, y + 2], [x + w, y - 3]]); ink('26,16,24', 0.95, 1.5); path([[x - w * 0.3, y - 4 - c * 3], [x - w * 0.1, y - 11 - b * 4]]); ink('26,16,24', 0.95, 1.2); path([[x + w * 0.4, y + 2], [x + w * 0.2, y + 10]]); ink('26,16,24', 0.95, 1.2); } // 裂开的地
      // 许多寡妇的家，一个都没有进；过了海边的界，只到了一家
      const H = [[26, 168, 0.5], [92, 162, 0.44], [156, 166, 0.46], [40, 232, 0.62], [124, 226, 0.58], [204, 218, 0.52], [-70, 200, 0.5], [-160, 230, 0.6]]; for (const [x, y, k] of H) { house(x, y, k, now, { lit: 0.12, c: '#2c2c3e' }); one(x + 22 * k * 2, y + 6, PALE, 3.4, 0.7, now); }
      g.save(); g.beginPath(); g.rect(350, 150, 600, 300); g.clip(); stream(172, 300, now, '#24446c'); g.restore(); shape([[350, 300], [340, 230, 354, 200], [348, 180, 360, 172]]); ink(STONE, 0.9, 1.3); for (let n = 0; n < 9; n++) stone(262 + Math.sin(n) * 5, 158 + n * 15, 0.7 + n * 0.06, n);
      const t = ramp(s, 0.4, 6), P = curve([-40, 196], [110, 212], [190, 178], [300, 232]), [x, y] = P(t), k = ramp(s, 5.4, 7.4); prints(P, t, SEER, 1.1, 0.03); haze(312, 196, 60 * k, 50 * k, k); house(318, 218, 0.74, now, { lit: 0.12 + 0.88 * k }); one(326, 230, LAMP, 5, lerp(0.6, 1, k), now); jar(346, 240, 19, 0.6 + 0.4 * k); one(x, y - 3, SEER, 6.4, 1, now);
    },
    naaman({ s, now }) {
      day(0.4); far(140); ground(146, '#202844'); for (let n = 0; n < 10; n++) stone(252 + Math.sin(n * 1.3) * 6, 156 + n * 13, 0.75 + n * 0.05, n + 3); // 界石：这边是以色列，那边是叙利亚
      for (let n = 0; n < 23; n++) { const [a, b] = RND[n + 40], x = 14 + (n % 6) * 38 + a * 18, y = 172 + Math.floor(n / 6) * 24 + b * 10; ill(x, y, 5, now, 0); } for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 70]; ill(-20 - a * 380, 170 + b * 90, 5, now, 0); } village(120, 150, 0.24, 0.6, now, 1); village(356, 156, 0.3, 0.8, now, 5);
      const k = ramp(s, 2.4, 5.4), x = 322, y = 212; descend(x, y, ramp(s, 1.4, 4.4), now, HOLY, -140, 80); haze(x, y, 80 * k, 60 * k, k); ill(x, y, 7.4, now, k); if (k > 0.3) rings(x, y, k, GOLD, 3, 14, now);
    },
    cliff({ s, now, p, B }) {
      day(0.3); hills(196, L, R, 0.7); ground(240, '#141c36'); const t = p.past; village(20, 122, 0.62, 0.7, now, 4);
      // 山崖：拿撒勒建在山上，右边是断崖
      const C = [[L, 118], [-60, 120], [60, 128], [150, 134], [250, 138], [282, 142], [276, 164], [290, 188], [280, 214], [296, 240], [290, 300], [L, 300]]; path(C); g.closePath(); fill('#232c4a'); path(C.slice(0, 11)); ink(STONE, 1, 1.8); for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 120], x = -200 + a * 470, y = 164 + b * 110; path([[x, y], [x + 7, y + 9 + c * 9], [x + 2, y + 21 + c * 12]]); ink(STONE, 0.24, 0.8); } for (const [x, y, k] of [[310, 262, 1.8], [346, 268, 2.1], [384, 262, 1.5], [330, 250, 1]]) stone(x, y, k, x);
      // 先是一圈人把他逼到崖边；后来他从他们中间走过去，人往两边让开一条路
      const x = lerp(lerp(90, 262, p.edge), 14, t), y = lerp(126, 136, t); prints((q) => [lerp(262, 14, q), 134 + Math.sin(q * 6) * 2], t, GOLD, 1, 0.035);
      for (let n = 0; n < 32; n++) { const [a, b] = RND[n + 200], fx = lerp(8 + (n / 31) * 128 + a * 12, lerp(40, 62, t) + (n / 31) * lerp(190, 176, t) + a * 14, p.edge), near = Math.max(0, 1 - Math.abs(fx - x) / 70), up = n % 2 ? -1 : 1, fy = 112 + b * 28 + (fx / 200) * 8 + (t > 0.01 ? up * near * 20 : 0); light(fx, fy, 3.9, FOE, 1); if (n % 3 === 0) rage(fx, fy, lerp(0.8, 0.25, t)); } one(x, y, GOLD, 8, 1, now); rings(x, y, 0.9, GOLD, 3, 13, now);
      if (!B.p.past) for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(214, 128, 6 + q * 32, -0.5, 0.5); ink(FOE, 0.9 * Math.sin(Math.PI * q) * ramp(s, 3, 4), 1.5); }
    },
    capern({ s, now }) {
      day(0.5); far(128); stream(134, 184, now); g.fillStyle = '#1f2945'; g.fillRect(L, 184, R - L, 400); seg(L, 184, R, 184, STONE, 0.8, 1.1); for (const [x, y, k] of [[332, 160, 0.42], [250, 148, 0.28]]) at(x, y, Math.sin(now + x) * 0.03, () => { g.scale(k, k); shape([[-52, -12], [-40, 14, -20, 14], [22, 14], [42, 14, 56, -16], [20, -2, -52, -12]]); g.closePath(); fill('#3a2c26'); ink(GOLD, 1, 2.4); seg(0, 0, 0, -62, WOOD, 1, 3.4); seg(-26, -54, 26, -54, WOOD, 1, 3); }); // 湖上的小船
      // 会堂：黑石头砌的长方屋子，正面三个门
      at(214, 226, 0, () => { box(-92, -86, 184, 86, '#1c2440', STONE, 1, 1.6); for (let y = -76, m = 0; y < 0; y += 11, m++) { seg(-92, y, 92, y, STONE, 0.18, 0.6); for (let x = -92 + (m % 2) * 13; x < 92; x += 26) seg(x, y, x, Math.min(0, y + 11), STONE, 0.14, 0.6); } box(-98, -95, 196, 10, '#4a4a5e', STONE, 1, 1.3); for (const [x, w, h] of [[-58, 26, 42], [0, 34, 56], [58, 26, 42]]) { box(x - w / 2, -h, w, h, 'rgba(246,206,128,0.85)', GOLD, 1, 1.4); box(x - w / 2 - 5, -h - 7, w + 10, 7, '#59607c', STONE, 1, 1); } for (const x of [-88, -29, 29, 88]) box(x - 4, -86, 8, 86, '#39425f', STONE, 0.9, 1); });
      village(46, 210, 0.42, 0.9, now, 2); village(384, 214, 0.42, 0.9, now, 6); const P = curve([-30, 214], [40, 268], [130, 246], [214, 232]), t = ramp(s, 0, 4), [x, y] = P(t); prints(P, t, GOLD, 1); for (let n = 0; n < 22; n++) { const a = Math.PI * (0.02 + (n / 21) * 0.96), [u, v] = RND[n + 3], q = ramp(s, 1.4, 4.4), r = lerp(1.8, 1, q); folk(214 + Math.cos(a) * (96 + u * 30) * r, 236 + Math.sin(a) * (24 + v * 9) * r, 1, 3.4); } one(x, y - 6, GOLD, 7.8, 1, now); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; ell(x, y - 4, 12 + q * 96, 5 + q * 30); ink(GOLD, 0.8 * (1 - q) * ramp(s, 3.6, 5), 1.3); }
    },
    demon({ s, now, p, B }) {
      near(p.talk, 226, 188, 1.5); synagogue(now, 0.5); lamp(70, 126, now, 0.9, 1.1); lamp(322, 126, now, 0.9, 1.1); const o = p.out, X = lerp(264, 236, o), Y = lerp(206, 238, o);
      pews(now, (x, y, n) => { light(x + (p.cry ? (x > 200 ? 1 : -1) * p.cry * 7 : 0), y, 3.7, LAMP, 1); if (p.talk > 0.05 && n % 4 === 0) say(x, y, n % 8 ? 0 : Math.PI, now + n, LAMP, p.talk, 22, 7, 0.6); });
      one(124, 206, GOLD, 8.6, 1, now); rings(124, 206, 0.7, GOLD, 3, 14, now); if (p.hush > 0.05 && !B.p.out) say(124, 206, 0, now, GOLD, p.hush, 100, 14, 0.4);
      // 那个人的光，和缠在他身上的影
      if (o > 0.4) { ell(X, Y + 7, 22, 4); fill('rgba(6,10,22,0.6)'); } haze(X, Y, 50 * o, 40 * o, 0.8 * o, LAMP); one(X, Y, LAMP, lerp(5, 7, o), lerp(0.75, 1, o), now);
      const sx = lerp(X + 4, 372, o), sy = lerp(Y - 24, 60, o); shade(sx, sy, lerp(1.5, 0.95, Math.max(p.hush * 0.4, o)), now, (1 - Math.max(0, o - 0.6) * 1.5) * (1 - p.talk)); if (o < 0.3) fade(1 - o * 3, () => { for (let n = 0; n < 4; n++) { const q = []; for (let m = 0; m <= 20; m++) { const t = (m / 20) * TAU * 0.8 + n * 1.6; q.push([X + Math.cos(t + now * 0.4) * (10 + n * 3), Y + Math.sin(t + now * 0.4) * (7 + n * 2)]); } path(q); ink('200,70,60', 0.8, 1.6); } });
      if (p.cry > 0.05 && !B.p.hush) for (let n = 0; n < 5; n++) { const q = (now * 0.4 + n / 5) % 1, pts = []; for (let m = 0; m <= 48; m++) { const t = (m / 48) * TAU, r = 18 + q * 120 + (m % 2) * 7; pts.push([X + Math.cos(t) * r, Y - 14 + Math.sin(t) * r * 0.8]); } path(pts); ink(FOE, 0.75 * (1 - q) * p.cry, 1.3); }
    },
    news({ s, now }) {
      sky(0.95); hills(120, L, R, 0.6); ground(126, '#17203c'); const V = [[200, 200, 0.5], [62, 160, 0.34], [336, 158, 0.34], [44, 246, 0.44], [356, 246, 0.44], [196, 138, 0.24], [-80, 210, 0.44], [500, 200, 0.44], [630, 240, 0.5], [-220, 230, 0.5]];
      V.slice(1).forEach(([x, y, k], n) => { const q = ramp(s, 0.4 + n * 0.4, 2.8 + n * 0.4), P = curve([200, 206], [lerp(200, x, 0.3), 206 + (y > 200 ? 34 : -8)], [lerp(200, x, 0.7), y + (y > 200 ? 16 : 14)], [x, y + 4]); path(Array.from({ length: 21 }, (_, m) => P(m / 20))); ink(STONE, 0.4, 2.2); prints(P, q, LAMP, 0.9, 0.06); if (q > 0.02) for (const d of [0, 0.05]) { const [a, b] = P(Math.max(0, q - d)); folk(a, b - 4, 1, 3.4); } }); // 一条条路上，报信的人走出去
      V.forEach(([x, y, k], n) => { const q = n ? ramp(s, 2.6 + (n - 1) * 0.4, 3.6 + (n - 1) * 0.4) : 1; haze(x, y - 20 * k, 150 * k, 90 * k, 0.75 * q); village(x, y, k, 0.12 + 0.88 * q, now, n); }); one(200, 212, GOLD, 7, 1, now); rings(200, 212, 0.8, GOLD, 2, 12, now);
    },
    home({ s, now, p, B }) {
      room(now, { door: 44, open: 0.55 }); jar(344, 216, 40, 0.95); jar(372, 214, 28, 0.9); lamp(206, 122, now, 1, 1.2); box(188, 128, 34, 4, '#5a4430', WOOD, 1, 1); const h = p.hot, up = p.up, x = lerp(214, 244, up), y = lerp(224, 204, up);
      mat(232, 240, 74); for (let n = 0; n < 5; n++) { ell(178 + n * 3, 229 - n * 0.5, 17 - n * 3, 6 - n); fill(n % 2 ? '#8a7a9a' : '#6e6082'); } haze(x, y, 88 * h, 62 * h, h, '236,84,48'); for (let n = 0; n < 9; n++) { const pts = []; for (let m = 0; m <= 14; m++) pts.push([x - 32 + n * 8 + Math.sin(m * 0.7 + now * 3 + n) * 3.4, y - 10 - m * 4.2]); path(pts); ink('240,120,70', 0.75 * h * (0.6 + 0.4 * Math.sin(now * 2 + n)), 1.5); }
      one(x, y, MARY, lerp(6.4, 7.2, up), 1, now); if (h > 0.05) light(x, y, 6.4, '240,100,70', h * 0.85); if (!h || h < 0.3) rings(x, y, (1 - h) * 0.6, MARY, 2, 12, now);
      const gx = lerp(lerp(104, 168, p.near), 104, up), gy = lerp(lerp(188, 200, p.near), 214, up); one(gx, gy, GOLD, 8.2, 1, now); rings(gx, gy, 0.7, GOLD, 3, 14, now); if (B.p.near) say(gx, gy, 0.3, now, GOLD, p.near, 36, 13, 0.5); one(lerp(lerp(140, 118, p.near), 144, up), lerp(182, 226, up), JOHN, 5.8, 1, now); for (const [a, b] of [[70, 200], [86, 224]]) one(a, b, LAMP, 4.6, 1, now); if (!B.p.near && !up) say(136, 184, 3.0, now, JOHN, h, 24, 9, 0.6);
      if (up > 0.02) fade(up, () => { ell(140, 246, 44, 10); fill('#3a2c26'); ink(WOOD, 1, 1.4); for (let n = 0; n < 5; n++) loaf(114 + n * 13, 243 + (n % 2) * 4, 7); jar(180, 246, 17, 1); at(lerp(260, 196, ramp(s, 1.4, 4)), 220, 0, () => { ell(0, 0, 15, 5); fill('#5a422c'); ink(WOOD, 1, 1.3); for (const e of [-6, 1, 7]) { ell(e, -3, 3.6, 3.2); fill('#8a5a6e'); } }); });
    },
    dusk({ s, now, p, B }) {
      const low = B.p.out ? 1 : ramp(s, 0, 3.4), o = p.out; sky(0.4 + 0.5 * low); K.dawn(lerp(0.95, 0.4, low)); if (low < 0.98) { g.save(); g.beginPath(); g.rect(L, -300, R - L, 449); g.clip(); haze(66, lerp(112, 160, low), 150, 110, 1, '255,170,90'); ell(66, lerp(112, 160, low), 16, 16); fill('#ffd890'); g.restore(); } far(148, 0.9); ground(154, '#1e2541');
      house(294, 194, 1.36, now, { up: 1 }); // 西门的家；家家户户把病人抬到门口
      const N = 15, t = p.heal * (B.p.out ? 1 : ramp(s, 1.6, 8)); let gx = 262, gy = 206; for (let n = 0; n < N; n++) { const [a, b] = RND[n + 77], row = Math.floor(n / 5), x = 40 + (n % 5) * 48 + row * 9 + a * 8, y = 196 + row * 27 + b * 5, w = cl(t * N * 1.05 - (row % 2 ? row * 5 + 4 - (n % 5) : n)); mat(x, y + 8, 17); ill(x, y, 5.2, now, w); if (w > 0.6) ring(x, y, 9, GOLD, 0.6, 1); if (w > 0.02 && w < 0.999) { gx = x + 13; gy = y - 6; } if (o > 0.02 && n % 3 === 1) { const q = cl(o * 1.4 - (n % 5) * 0.08); shade(x + q * 26 + (n - 7) * 2, y - 14 - q * (112 + (n % 4) * 14), 0.72, now + n, cl(q * 4)); } }
      if (t > 0.99) { gx = 262; gy = 212; } one(gx, gy, GOLD, 8, 1, now); rings(gx, gy, 0.8, GOLD, 2, 13, now); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 180]; folk(280 + a * 110, 212 + b * 46, 1, 3.4); } if (o > 0.05) say(gx, gy, -1.9, now, GOLD, o, 70, 14, 0.6);
    },
    morning({ s, now }) {
      day(lerp(0.4, 1, ramp(s, 0, 4))); haze(330, 128, 170, 90, ramp(s, 0, 4), '255,196,120'); wild(168, '#262b46'); stones(180, 90, 90, 22); tufts(186, 84, now, 30); const P = curve([-10, 268], [60, 230], [120, 262], [196, 204]); prints(P, 1, GOLD, 1); one(204, 196, GOLD, 8.2, 1, now); rings(204, 196, 0.9, GOLD, 3, 14, now);
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 60], k = ramp(s, 1.2 + (n % 7) * 0.2, 5 + (n % 7) * 0.2), t = 0.5 + (n / 25) * 0.95, r = 30 + (n % 3) * 15 + a * 6, tx = 204 + Math.cos(t * Math.PI) * r * 1.5, ty = 204 + Math.sin(t * Math.PI * 0.8) * r * 0.75; folk(lerp(-60 - a * 160, tx, k), lerp(250 + b * 26, ty, k), 1, 3.5); } // 群众找来，围着他，不让他走
    },
    onward({ s, now }) {
      day(0.75); far(126, 0.9); ground(132, '#232a48'); tufts(146, 110, now, 50); const P = curve([92, 232], [190, 262], [206, 170], [330, 142]), t = ramp(s, 0.4, 6.4) * 0.72; road(P, 30, 6); for (const [q, x, y, k] of [[0, 148, 158, 0.32], [1, 236, 148, 0.26], [2, 352, 136, 0.28], [3, 300, 214, 0.44], [4, 470, 170, 0.4], [5, 590, 200, 0.44]]) { village(x, y, k, 0.7, now, q); haze(x, y - 10, 60 * k * 3, 34 * k * 3, 0.4); } g.beginPath(); g.moveTo(214, 208); g.quadraticCurveTo(250, 214, 268, 214); ink(GOLD, 0.6, 5 * 0.5);
      for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 30]; folk(18 + a * 84, 208 + b * 52, 1, 3.5); } village(12, 196, 0.4, 0.8, now, 9); for (const [x, y] of [[96, 224], [88, 244]]) say(x, y, -0.1, now + y, LAMP, 1 - t, 40, 8, 0.5); const [x, y] = P(t); prints(P, t, GOLD, 1); one(x, y - 5, GOLD, lerp(8, 6.4, t), 1, now); rings(x, y - 5, 0.8, GOLD, 2, 12, now);
    },
    halls({ s, now }) {
      sky(0.9); hills(118, L, R, 0.7); ground(124, '#17203c'); const H = [[66, 172, 0.62], [206, 156, 0.5], [340, 174, 0.62], [122, 246, 0.86], [292, 248, 0.86], [-90, 220, 0.8], [490, 214, 0.8], [640, 180, 0.6], [-240, 180, 0.6]]; const t = ramp(s, 0.2, 6.6) * 5, at5 = [[66, 180], [206, 162], [340, 182], [292, 256], [122, 254]], i = Math.min(3, Math.floor(t)), f = cl(t - i), lit = [0, 1, 2, 4, 3];
      path(at5); ink(STONE, 0.35, 2); // 一座会堂走到一座会堂
      H.forEach(([x, y, k], n) => { const o = lit.indexOf(n), q = o < 0 ? 0.5 : cl(t - o + 0.4); haze(x, y - 20, 90 * k, 60 * k, q); at(x, y, 0, () => { g.scale(k, k); box(-52, -46, 104, 46, '#1f2947', STONE, 1, 1.5); for (let yy = -37; yy < 0; yy += 9) seg(-52, yy, 52, yy, STONE, 0.18, 0.6); box(-57, -53, 114, 8, '#4a4a5e', STONE, 1, 1.2); for (const [e, w, h] of [[-32, 15, 24], [0, 20, 33], [32, 15, 24]]) box(e - w / 2, -h, w, h, `rgba(246,206,128,${0.15 + 0.8 * q})`, GOLD, 1, 1.2); for (const e of [-49, -16, 16, 49]) box(e - 2.4, -46, 4.8, 46, '#39425f', STONE, 0.8, 0.8); }); for (let m = 0; m < 7; m++) folk(x - 36 * k + m * 12 * k, y + 8 + (m % 2) * 5, lerp(0.6, 1, q), 2.4 + k); });
      const a = at5[i], b = at5[i + 1], x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f); one(x, y, GOLD, 7.4, 1, now); rings(x, y, 0.8, GOLD, 3, 12, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
