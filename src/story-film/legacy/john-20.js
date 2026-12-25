// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 20 章故事版的画面：天还黑着的园子、两个人赛跑、平摊的细麻布和另外卷着的头巾、「马利亚！」、关着的门、多马。
// 布景和光色照第 18、19 章。抹大拉的马利亚 淡粉，多马 天蓝，天使 暖白。没认出来的时候，耶稣的光外面罩着一层灰蓝。
// 手和肋旁的印记只画成三处透光的小缺口。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, JOHN, RND, STONE, WOOD } from './john-1.js';
import { LEAF, LINEN, WOMAN, passionProps } from './john-19.js';

export const THOMAS = '120,196,240';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('天还黑着', 'dark', 7.5),
  b('有人把主从墓里挪走了', 'knock', 7),
  b('两个人一起跑', 'race', 7),
  b('他弯腰往里看', 'inside', 6.5, { peep: 1 }),
  b('另外卷着放在一处', 'inside', 7.5, { peep: 1, peter: 1 }),
  b('他看见，就信了', 'inside', 6.5, { peep: 1, peter: 1, trust: 1 }),
  b('又回自己的住处去了', 'back', 6.5),
  b('站在墓外面哭', 'weep', 6.5),
  b('两个穿白衣的天使', 'angels', 7),
  b('却不知道那是耶稣', 'garden', 7, { turn: 1 }),
  b('她以为是管园子的人', 'garden', 6.5, { turn: 1, tools: 1 }),
  b('「马利亚！」', 'garden', 6.5, { turn: 1, tools: 1, name: 1 }),
  b('拉波尼', 'garden', 6, { turn: 1, tools: 1, name: 1, near: 1 }),
  b('不要拉住我', 'father', 7.5),
  b('我看见主了', 'told', 6.5),
  b('门都关着，因为他们怕', 'room', 6.5, { shut: 1 }),
  b('站在他们当中，对他们说', 'room', 6.5, { shut: 1, here: 1 }),
  b('把手和肋旁给他们看', 'marks', 7.5),
  b('我也照样派你们', 'send', 7),
  b('向他们吹了一口气', 'breath', 7.5),
  b('意思是双生子', 'absent', 6.5),
  b('别的门徒对他说', 'doubt', 6.5, { say: 1 }),
  b('我绝不信', 'doubt', 7, { say: 1, nail: 1 }),
  b('过了八天', 'eight', 8),
  b('站在他们当中，说', 'thomas', 6, { here: 1 }),
  b('不要不信，要信', 'thomas', 7, { here: 1, come: 1, z: 1 }),
  b('我的主，我的上帝', 'thomas', 6.5, { here: 1, come: 1, lord: 1 }),
  b('那些没有看见就信的人有福了', 'unseen', 8),
  b('没有记在这本书里', 'signs', 7),
  b('就因他的名得到生命', 'life', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { inside: { peep: 0, peter: 0, trust: 0 }, garden: { turn: 0, tools: 0, name: 0, near: 0 }, room: { shut: 0, here: 0 }, doubt: { say: 0, nail: 0 }, thomas: { here: 0, come: 0, lord: 0, z: 0 } });

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = passionProps(K), { angel, beams, bend, boat, box, coals, cross, curve, day, dis, fade, far, fish, flowers, ground, haze, house, jerusalem, lamb, lamp, loaf, loved, night, olive, one, prints, quad, road, room, rope, say, scroll, shape, stoneJar, strip, sun, tomb, tufts, wom } = T;
  const gold = (x, y, now, r = 11, a = 1) => { haze(x, y, r * 11, r * 8, a); one(x, y, GOLD, r, a, now); for (const q of [7, 15]) ring(x, y, r + q, GOLD, 0.55 * a, 1.1); };
  const thom = (x, y, now, a = 1, r = 6.4) => one(x, y, THOMAS, r, a, now), pet = (x, y, now, a = 1, r = 6.4) => one(x, y, JOHN, r, a, now);
  /** 卷起来的头巾：一小卷布，一头看得见一圈圈，布角搭下来 */
  const face = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); haze(0, -8, 44, 28, 0.7, LINEN); quad([[-20, -16], [16, -16], [16, 0], [-20, 0]], '#e2dbc8', LINEN, 1, 1.4); for (const q of [-12, -7, -3]) seg(-20, q, 15, q, '130,120,104', 0.5, 0.9); ell(17, -8, 6, 8); fill('#efe9d8'); ink(LINEN, 1, 1.4); ell(17, -8, 3.6, 5.2); ink('130,120,104', 0.9, 1.1); ell(17, -8, 1.4, 2.2); ink('130,120,104', 0.9, 1); quad([[-20, -3], [-34, 1], [-30, 6], [-14, 0]], '#d2cab4', LINEN, 1, 1.1); });
  /** 墓里：左边靠墙一条石台，右边一个矮门洞，外面是天光。麻布条平摊在石台上 */
  const cave = (now, lit = 1) => {
    g.fillStyle = '#161d36'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const [a, c, d, e] = RND[n + 100], x = L + a * (R - L), y = -80 + c * 280; path([[x, y], [x + 8 + d * 14, y - 5 - e * 5], [x + 24 + d * 14, y + 1]]); ink(STONE, 0.17, 0.8); }
    shape([[L, 44], [0, 26, 200, 34], [420, 24, R, 46]]); ink(STONE, 0.6, 1.4); g.fillStyle = '#232a45'; g.fillRect(L, 212, R - L, 500); seg(L, 212, R, 212, STONE, 0.75, 1.2); for (let n = 1; n < 7; n++) seg(L, 212 + n * (6 + n), R, 212 + n * (6 + n), STONE, 0.13, 0.7);
    { const q = g.createLinearGradient(0, 112, 0, 212); q.addColorStop(0, `rgba(116,120,150,${0.85 * lit})`); q.addColorStop(1, `rgba(250,206,150,${lit})`); box(318, 122, 60, 90, '#070b17'); box(318, 122, 60, 90, q, STONE, 1, 2.2); quad([[318, 212], [378, 212], [352, 262], [250, 262]], `rgba(250,216,150,${0.13 * lit})`); }
    box(24, 96, 240, 72, '#0d1328', STONE, 0.8, 1.5); quad([[22, 154], [262, 154], [278, 190], [4, 190]], '#4a5070', STONE, 1, 1.4); box(8, 190, 266, 24, '#343b58', STONE, 0.85, 1.2); for (let n = 0; n < 16; n++) seg(20 + n * 16, 194 + (n % 3) * 3, 26 + n * 16, 208, STONE, 0.22, 0.8);
    // 细麻布一整幅平摊在石台上（照马可 15 章）；头巾另外卷着放在右边
    quad([[34, 161], [192, 161], [200, 182], [22, 182]], '#d6cfbb', LINEN, 1, 1.3); for (let n = 1; n < 7; n++) seg(34 + n * 22.6, 162, 22 + n * 25.4, 181, '130,120,104', 0.55, 1);
    face(232, 178, 1.05);
  };
  /** 晚上的屋子；门在左墙上，闩着 */
  const upper = (now, shut = 1, win = 1) => { room(now, { FY: 178, win: win ? 332 : null, view: () => { sky(1); } }); box(26, 74, 68, 106, '#0a0f1f', WOOD, 1, 2); if (shut > 0 && shut < 1) box(28 + 64 * shut, 76, 64 * (1 - shut), 102, 'rgba(120,140,190,0.9)'); if (shut) { g.save(); g.beginPath(); g.rect(26, 74, 68 * Math.min(1, shut * 1.4), 106); g.clip(); for (let n = 0; n < 5; n++) box(29 + n * 12.6, 77, 12, 101, n % 2 ? '#5a4430' : '#634c36', WOOD, 0.9, 0.9); for (const y of [92, 160]) box(29, y, 62, 5, '#3a2c22', WOOD, 1, 0.9); g.restore(); const bar = ramp(shut, 0.7, 1); if (bar > 0) box(18, lerp(96, 122, bar), 84, 11, '#8a6440', '236,196,140', 1, 1.5); for (const x of [16, 96]) box(x, 118, 8, 19, '#4a3626', WOOD, 1, 1.2); } lamp(176, 112, now, 1, 1); box(154, 118, 46, 5, '#5a4430', WOOD, 1, 1.1); lamp(270, 116, now, 1, 0.9); box(250, 121, 42, 5, '#5a4430', WOOD, 1, 1.1); };
  const RING = [[150, 206], [124, 222], [118, 242], [146, 256], [184, 262], [222, 262], [262, 256], [290, 240], [286, 220], [262, 206]];
  const eleven = (now, { warm = 0, push = 0 } = {}) => RING.forEach(([x, y], n) => { const X = 205 + (x - 205) * (1 + push), Y = 234 + (y - 234) * (1 + push * 0.3); n === 0 ? pet(X, Y, now, 1, 6.4) : n === 9 ? loved(X, Y, now, 1, 5.6) : dis(X, Y, now, 1, 5.4); if (warm) { haze(X, Y, 22, 18, warm); } });
  const field = (now, d) => { sky(1 - d * 0.6); K.dawn(0.1 + 0.6 * d); far(150, 0.9); ground(164, '#1a2a3c'); tufts(180, 80, now, 60); };

  return {
    dark({ s, now }) {
      // 天还黑着：她提着灯来，石头已经滚开了，墓口空着
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 5, 7); sky(1); K.moon(60, 44, 0.8); K.dawn(0.14); far(150, 0.8); ground(160, '#142034'); shape([[-60, 162], [-14, 126, 14, 124], [50, 128, 90, 162]]); g.closePath(); fill('#131a33'); ink(PALE, 0.5, 1); for (const [x, h] of [[-6, 20], [14, 27], [34, 20]]) cross(x, 127, h, 0.7); tomb(262, 214, 1.15, now, { open: 1 }); olive(70, 212, 1.3, now); olive(398, 240, 1.5, now); flowers(-120, 420, 232, 30, now, 0.55, 40); const P = curve([-40, 268], [60, 262], [130, 256], [206, 244]), [x, y] = P(t); prints(P, t, WOMAN, 1.1); wom(x, y - 6, now, 1, 7.6); lamp(x + 16, y - 6, now, 1, 0.9); haze(262, 192, 40, 34, k * 0.6, '170,190,240'); for (let n = 0; n < 7; n++) { const u = n / 7; if (u < k) { ell(lerp(x + 24, 258, u), lerp(y - 14, 200, u), 1.7, 1.7); fill(`rgba(${WOMAN},0.8)`); } }
    },
    knock({ s, now }) {
      const t = ramp(s, 0, 4), k = ramp(s, 3.8, 5.6); night(now, 330, 44, 0.7); K.dawn(0.18); far(150, 0.7); ground(160, '#16203a'); house(284, 216, 2, now, { stair: 1, lit: 0.8, up: 1 }); house(-120, 200, 1.2, now, { stair: 1, lit: 0 }); const P = curve([-60, 214], [40, 268], [130, 262], [224, 240]), [x, y] = P(t); road(P, 14, 20); for (let n = 1; n < 7; n++) seg(x - 10 - n * 9, y - 8 + (n % 3) * 4 - n, x - 18 - n * 11, y - 8 + (n % 3) * 4 - n, WOMAN, (1 - n / 8) * (1 - k), 1.5); prints(P, t, WOMAN, 1.1); wom(x, y - 6, now, 1, 7.6); say(x, y - 6, -0.1, now, WOMAN, k, 38, 11, 0.45); pet(lerp(300, 286, k), lerp(222, 236, k), now, k, 7); loved(lerp(310, 314, k), lerp(222, 230, k), now, k, 6.4);
    },
    race({ s, now }) {
      // 两个人一起跑；那个门徒跑在前头
      const t = ramp(s, 0, 6.6), P = curve([-60, 262], [70, 206], [170, 268], [292, 224]); field(now, 0.25); tomb(326, 210, 0.72, now, { open: 1 }); olive(30, 196, 1, now); olive(210, 190, 1, now); road(P, 26, 12); const run = (u, f, c) => { const [x, y] = P(u), hop = Math.abs(Math.sin(now * 8 + (c === JOHN ? 1 : 0))) * 4 * (1 - ramp(s, 6, 6.6)); for (let n = 1; n < 6; n++) { const [a, d] = P(Math.max(0, u - n * 0.028)); seg(a - 4, d - 12 + (n % 3) * 5, a - 14, d - 11 + (n % 3) * 5, c, (1 - n / 6.5) * (1 - ramp(s, 6, 6.6)), 1.6); } prints(P, u, c, 1.1); f(x, y - 7 - hop, now, 1, 7); }; run(Math.min(0.62, 0.05 + t * 0.6), pet, JOHN); run(0.05 + t * 0.92, loved, LAMP); wom(lerp(-90, 10, t), 250, now, 0.9, 6);
    },
    inside({ s, now, p, B }) {
      cave(now); const q = B.p.peter ? 1 : ramp(s, 0.4, 3.4), k = B.p.trust ? 1 : B.p.peter ? ramp(s, 0.2, 3.2) : 0, f = B.p.peter && !B.p.trust ? ramp(s, 3, 6) : B.p.trust ? 1 - p.trust : 0, r = p.trust;
      const lx = lerp(396, 336, q) - (B.p.trust ? 62 * ramp(s, 0.2, 3) : B.p.peter ? -30 * ramp(s, 0, 1.4) : 0), ly = lerp(168, 190, q) + (B.p.trust ? 46 * ramp(s, 0.2, 3) : 0); if (!B.p.peter) for (let n = 0; n < 10; n++) { const u = (n + ((now * 0.5) % 1)) / 10; ell(lerp(lx - 12, 200, u), lerp(ly, 172, u) - Math.sin(u * Math.PI) * 12, 1.8, 1.8); fill(`rgba(${LAMP},${ramp(s, 3, 4.6) * Math.sin(Math.PI * u)})`); }
      if (k > 0.01) { const px = lerp(350, 252, k), py = lerp(200, 238, k) - (B.p.trust ? 0 : 0); pet(px - r * 60, py, now, 1, 8); haze(238, 170, 70 * f, 46 * f, f, HOLY); for (let n = 0; n < 8; n++) { const u = n / 8; if (u < f) { ell(lerp(px, 240, u), lerp(py - 10, 182, u), 1.8, 1.8); fill(`rgba(${JOHN},0.85)`); } } } loved(lx, ly, now, 1, 6.6 + r * 2.4); if (r > 0.01) { const z = B.p.trust ? ramp(s, 2.8, 5.6) : 0; haze(lx, ly, 130 * z, 90 * z, 1.1 * z); beams(lx, ly, z, 17, 36, 18); light(lx, ly, 8 * z + 0.1, '255,226,158', z); }
    },
    back({ s, now }) {
      const t = ramp(s, 0.2, 6); field(now, 0.45); tomb(286, 210, 0.9, now, { open: 1 }); jerusalem(-20, 176, 0.62, now, { lit: 0.5 }); const P = curve([226, 236], [160, 268], [90, 250], [20, 184]); road(P, 22, 6); const [x, y] = P(t), [x2, y2] = P(Math.max(0, t - 0.12)); prints(P, t, LAMP, 1); pet(x, y - 6, now, 1, lerp(7, 4.6, t)); loved(x2, y2 - 8, now, 1, lerp(6.6, 4.6, t)); wom(262, 238, now, 1, 7.6); flowers(300, 460, 236, 26, now, 0.8, 16); // 她留了下来
    },
    weep({ s, now }) {
      const k = ramp(s, 0, 5); field(now, 0.45); tomb(248, 214, 1.5, now, { open: 1 }); olive(20, 220, 1.4, now); const x = lerp(170, 238, ramp(s, 0, 3.4)), y = 240; prints((u) => [lerp(150, x - 10, u), 254], 1, WOMAN, 1.1, 0.14); haze(x, y, 90, 60, 0.7, WOMAN); wom(x, y, now, 1, 10); for (let n = 0; n < 7; n++) { const q = (now * 0.4 + n / 7) % 1, X = x + (n - 3) * 5, Y = y + 11 + q * 17; shape([[X, Y - 5], [X + 3.4, Y, X, Y + 2.6], [X - 3.4, Y, X, Y - 5]]); fill(`rgba(170,210,250,${k * Math.sin(Math.PI * q)})`); } for (const e of [-1, 1]) { shape([[x + e * 15, y - 12], [x + e * 25, y, x + e * 18, y + 15]]); ink(WOMAN, 0.6 + 0.3 * Math.sin(now * 3), 1.6); }
    },
    angels({ s, now }) {
      cave(now, 0.9); const a = ramp(s, 0.6, 3), c = ramp(s, 1.6, 4), w = ramp(s, 0, 2.4); angel(34, 146, now, a, 0.95); angel(262, 146, now, c, 0.95); const x = lerp(400, 338, w); wom(x, 190, now, 1, 8.4); for (const [tx, d] of [[262, 3.6], [34, 4.4]]) { const q = ramp(s, d, d + 1.6); if (q > 0) for (let n = 0; n < 7; n++) { const u = (n + ((now * 0.5) % 1)) / 7; ell(lerp(x - 12, tx + 18, u), lerp(186, 142, u) - Math.sin(u * Math.PI) * (tx < 100 ? 46 : 8), 1.8, 1.8); fill(`rgba(${WOMAN},${q * Math.sin(Math.PI * u)})`); } }
    },
    garden({ s, now, p, B }) {
      const n0 = p.name, d = 0.5 + 0.4 * n0; field(now, d); tomb(96, 208, 0.9, now, { open: 1 }); olive(366, 206, 1.7, now); olive(222, 178, 0.8, now); flowers(170, 430, 226, 34, now, 0.7 + 0.3 * n0, 34); flowers(-300, 60, 226, 34, now, 0.8, 24); const jx = 286, jy = 204, a = B.p.tools ? 1 : ramp(s, 0.6, 5);
      // 没认出来：光外面罩着一层灰蓝
      gold(jx, jy, now, lerp(8, 14, n0), a * lerp(0.42, 1, n0)); if (n0 < 0.98) { haze(jx, jy, 60, 54, a * (1 - n0), '150,166,200'); for (let n = 0; n < 5; n++) { const t = now * 0.3 + n * 1.3; ell(jx + Math.cos(t) * 9, jy + Math.sin(t * 1.2) * 8, 17, 13); fill(`rgba(96,112,150,${0.2 * a * (1 - n0)})`); } ring(jx, jy, 22, '170,186,220', 0.6 * a * (1 - n0), 1.3); } if (n0 > 0.01) { beams(jx, jy, B.p.near ? 1 : ramp(s, 0.4, 3), 22, 56, 26); }
      const kt = p.tools; if (kt > 0.01) fade(kt * lerp(1, 0.22, n0), () => { const q = B.p.name ? 1 : ramp(s, 0.4, 4); haze(334, 224, 60, 50, 0.6, LEAF); seg(330, 246, 346, 178, '40,28,20', 1, 5.4); seg(330, 246, 346, 178, '160,120,76', 1, 3.4); path([[344, 176], [350, 176], [338, 160], [318, 160], [322, 167], [334, 168]]); g.closePath(); fill('#7d859c'); ink('224,230,246', 1, 1.2); at(306, 250, 0, () => { shape([[-17, -14], [-15, 4, 0, 5], [15, 4, 17, -14]]); g.closePath(); fill('#7a5a34'); ink('236,196,140', 1, 1.4); for (const e of [-8, -2, 4]) seg(-16, e, 16, e, '236,196,140', 0.5, 0.9); for (let n = 0; n < 7; n++) { ell(-12 + n * 4, -16 - (n % 2) * 4, 4.4, 3.6); fill(n % 2 ? '#7fae6c' : '#5c9264'); } }); for (let n = 0; n < 5; n++) { const x = 356 + n * 13, h = 13 * ramp(q, n * 0.12, n * 0.12 + 0.5); shape([[x - 8, 254], [x, 247, x + 8, 254]]); fill('#4a3a30'); seg(x, 250, x, 250 - h, LEAF, 1, 1.4); for (const e of [-1, 1]) { ell(x + e * 3.4, 250 - h * 0.8, 3.4 * h / 13 + 0.1, 1.7); fill('#7fae6c'); } } });
      const nr = p.near, t = B.p.tools ? 1 : ramp(s, 0.2, 3), wx = lerp(lerp(130, 176, t), 240, nr), wy = lerp(234, 216, nr); wom(wx, wy, now, 1, 8.4); if (nr > 0.01) prints((u) => [lerp(170, wx - 8, u), lerp(246, wy + 13, u)], 1, WOMAN, 1, 0.16); if (kt > 0.02 && n0 < 0.5) say(wx, wy, -0.24, now, WOMAN, kt * (1 - n0 * 2), 72, 12, 0.32); if (n0 > 0.01) { say(jx, jy, Math.PI - 0.24, now, GOLD, n0 * (1 - nr), 80, 20, 0.3); haze(wx, wy, 60 * n0, 46 * n0, n0); } if (nr > 0.02) say(wx, wy, -0.24, now, WOMAN, nr, 30, 12, 0.4);
    },
    father({ s, now }) {
      // 他要往上去；她往弟兄们那里去
      const k = ramp(s, 0.4, 5), t = ramp(s, 2.6, 7.2); field(now, 0.9); haze(262, -30, 330, 170, 0.5 + 0.7 * k); jerusalem(-30, 180, 0.62, now, { lit: 0.7 }); olive(372, 210, 1.5, now); flowers(180, 430, 226, 34, now, 1, 34); const x = 262, y = 196; for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 8], q = (now * 0.12 + a) % 1; if (q < k) { ell(x + (c - 0.5) * lerp(20, 90, q), lerp(y - 18, -20, q), 2.2, 2.6); fill(`rgba(${HOLY},${Math.sin(Math.PI * cl(q + 0.08)) * 0.95})`); } } gold(x, y, now, 13); beams(x, y, 0.8, 20, 40, 20); const P = curve([232, 214], [180, 262], [110, 256], [24, 190]), [wx, wy] = P(t); road(P, 22, 8); prints(P, t, WOMAN, 1.1); wom(wx, wy - 6, now, 1, lerp(8.4, 6, t)); for (let n = 0; n < 6; n++) dis(-12 + n * 13, 176 + (n % 2) * 7, now, ramp(s, 1, 3), 3.8);
    },
    told({ s, now }) {
      const t = ramp(s, 0, 3), k = ramp(s, 2.6, 5.6); upper(now, 0, 1); { const q = g.createLinearGradient(0, 74, 0, 178); q.addColorStop(0, 'rgba(120,150,210,0.8)'); q.addColorStop(1, 'rgba(255,220,160,0.9)'); box(28, 76, 64, 102, q); } const x = lerp(50, 116, t), y = lerp(176, 222, t); haze(x, y, 110, 80, 0.6 + 0.6 * k); wom(x, y, now, 1, 9); prints((u) => [lerp(40, x - 6, u), lerp(180, y + 13, u)], 1, WOMAN, 1.1, 0.2); say(x, y, 0.1, now, '255,222,170', k, 80, 14, 0.42); [[214, 206], [236, 226], [222, 248], [262, 212], [270, 240], [292, 224], [306, 250], [324, 216], [342, 240], [256, 260], [360, 222]].forEach(([a, c], n) => { const q = ramp(s, 3 + n * 0.16, 4.6 + n * 0.16), X = a - q * 14; n === 0 ? pet(X, c, now, 1, 6.6) : n === 1 ? loved(X, c, now, 1, 5.8) : dis(X, c, now, 1, 5.4); haze(X, c, 26 * q, 22 * q, q); });
    },
    room({ s, now, p, B }) {
      const h = p.here, sh = B.p.here ? 1 : ramp(s, 0.2, 4.6); upper(now, Math.max(0.04, sh), 1); eleven(now, { push: -0.16 * (1 - h) + h * 0.12, warm: h }); if (h < 0.5) for (const [x, y] of RING) { g.beginPath(); g.arc(205 + (x - 205) * 0.84, 234 + (y - 234) * 0.95, 9.5, -2.5, -0.6); ink('150,170,220', (1 - h * 2) * sh * (0.6 + 0.3 * Math.sin(now * 6 + x)), 1.3); } // 他站在当中：门闩没有动
      if (h > 0.01) { gold(205, 230, now, lerp(3, 13, h), h); beams(205, 230, B.p.here ? ramp(s, 1.4, 4.6) : 0, 21, 42, 20); haze(205, 236, 150 * h, 60 * h, h); }
    },
    marks({ s, now }) {
      // 三处小缺口：两只手的地方各一处，肋旁一处；更亮的光从那里透出来
      room(now, { FY: 196 }); for (const [a, c, r] of [[170, 270, 0.14], [226, 274, -0.12]]) at(a, c, r, () => { path([[-7, -2.2], [16, 0], [-7, 2.2]]); g.closePath(); fill('#7d8396'); ink('214,218,232', 1, 1); box(-11, -5, 4.6, 10, '#8f95a8', '232,236,246', 1, 1.1); }); const x = 200, y = 128; haze(x, y, 230, 150, 1); haze(x, y, 140, 100, 1); { const q = g.createRadialGradient(x, y, 8, x, y, 96); q.addColorStop(0, `rgba(${GOLD},0.85)`); q.addColorStop(0.7, `rgba(${GOLD},0.42)`); q.addColorStop(1, `rgba(${GOLD},0)`); ell(x, y, 96, 88); fill(q); } gold(x, y - 8, now, 14); [[-84, -34, 0.5, 0], [86, 2, -0.4, 1.1], [34, 50, 0.7, 2.2]].forEach(([a, c, r, d], m) => { const q = ramp(s, 0.4 + d, 2 + d), t = Math.atan2(c, a); if (q < 0.01) return; haze(x + a, y + c, 50, 44, q, HOLY); haze(x + a, y + c, 22, 20, q, '255,255,250'); for (let n = 0; n < 9; n++) { const [e, f] = RND[n + m * 14], z = (now * 0.22 + e) % 1, u = t + (f - 0.5) * 1.2; ell(x + a + Math.cos(u) * (8 + z * 54), y + c + Math.sin(u) * (8 + z * 44), 1.8, 1.8); fill(`rgba(255,250,232,${q * Math.sin(Math.PI * z)})`); } at(x + a, y + c, r, () => { const h = m === 2 ? 14 : 9; shape([[0, -h * q], [4, -3, 3, 1], [3.4, 5, 0, h * q], [-4, 4, -3, -1], [-3.4, -5, 0, -h * q]]); g.closePath(); fill('#fffaf0'); ink('150,104,44', 0.9, 1.3); }); }); [[36, 226], [14, 250], [66, 254], [98, 236], [128, 262], [274, 262], [304, 236], [336, 254], [366, 226], [390, 250]].forEach(([a, c], n) => { const q = ramp(s, 2.6 + n * 0.15, 5.6 + n * 0.15), u = lerp(a, 200 + (a - 200) * 0.84, q), v = c - q * 8 - q * 3 * Math.abs(Math.sin(now * 2.4 + n)); n === 3 ? pet(u, v, now, 1, 7) : n === 6 ? loved(u, v, now, 1, 6) : dis(u, v, now, 1, 6); haze(u, v, 30 * q, 24 * q, q); });
    },
    send({ s, now }) {
      // 从上面派来的；他也照样派他们：门开了，路往四面八方去
      const k = ramp(s, 0.2, 2.2), t = ramp(s, 1.8, 6.6); sky(0.8); K.dawn(0.4); far(140); ground(148, '#1b2442'); haze(200, -40, 300, 150, 1); for (let n = 0; n < 16; n++) { const q = (now * 0.15 + n / 16) % 1; ell(200 + (RND[n][0] - 0.5) * 34 * (1 - q), lerp(-30, 144, q), 2, 2.6); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } house(-60, 164, 0.6, now, { lit: 0.8, stair: 1 }); house(456, 166, 0.6, now, { lit: 0.8, stair: 1 }); T.village(60, 158, 0.42, 0.7, now); T.village(340, 158, 0.42, 0.7, now); const E = [[-60, 176], [20, 172], [96, 168], [150, 162], [250, 162], [304, 168], [380, 172], [460, 176], [-90, 238], [490, 238]]; E.forEach(([a, c], n) => { const P = curve([200, 196], [lerp(200, a, 0.3), 226], [lerp(200, a, 0.7), lerp(226, c, 0.6)], [a, c]); path([...Array(16)].map((_, m) => P(m / 15))); ink('236,206,150', 0.28, 5); prints(P, t * 0.86, n ? LAMP : JOHN, 0.9, 0.09); const [x, y] = P(0.1 + t * 0.76); n === 0 ? pet(x, y - 5, now, 1, 5.6) : n === 5 ? loved(x, y - 5, now, 1, 5) : dis(x, y - 5, now, 1, 5); haze(x, y - 5, 22, 18, t); }); gold(200, 184, now, 12); say(200, 184, Math.PI / 2, now, GOLD, k, 40, 18, 0.9);
    },
    breath({ s, now }) {
      upper(now, 1, 1); const x = 205, y = 226, k = ramp(s, 0.4, 4.4); gold(x, y, now, 13); haze(x, y + 4, 170 * k, 76 * k, 0.8 * k, '210,226,255'); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 9], q = (now * 0.22 + a) % 1, t = c * TAU + d * 0.4; if (q < k) for (let m = 0; m < 4; m++) { const u = q - m * 0.022; if (u < 0) continue; const w = t + Math.sin(u * 5) * 0.16; ell(x + Math.cos(w) * (18 + u * 122), y + Math.sin(w) * (9 + u * 60), 2 - m * 0.4, 1.7 - m * 0.35); fill(`rgba(236,242,255,${Math.sin(Math.PI * q) * (0.95 - m * 0.22)})`); } } eleven(now, { push: 0.14 }); RING.forEach(([a, c], n) => { const q = ramp(s, 2 + n * 0.22, 4 + n * 0.22), X = x + (a - x) * 1.14, Y = 234 + (c - 234) * 1.04; haze(X, Y, 32 * q, 26 * q, 1.1 * q, HOLY); light(X, Y, 5.6 * q + 0.1, '255,232,176', q); });
    },
    absent({ s, now }) {
      // 他们在屋里的那个晚上，他一个人在外面
      const t = ramp(s, 0.2, 6); night(now, 60, 48); far(148, 0.6); ground(158, '#141c36'); house(108, 210, 1.9, now, { stair: -1, lit: 1, up: 1 }); haze(108, 170, 130, 90, 0.9); for (let n = 0; n < 6; n++) dis(84 + n * 10, 196 + (n % 2) * 6, now, 0.75, 3); house(470, 196, 1, now, { stair: 1, lit: 0 }); const P = curve([200, 240], [250, 262], [300, 236], [352, 240]), [x, y] = P(t); prints(P, t, THOMAS, 1.2); haze(x, y - 8, 60, 46, 0.7, THOMAS); thom(x, y - 8, now, 1, 8.4);
    },
    doubt({ s, now, p, B }) {
      room(now, { FY: 178 }); lamp(70, 112, now, 1, 1); box(48, 118, 46, 5, '#5a4430', WOOD, 1, 1.1); const q = B.p.nail ? 1 : ramp(s, 0.4, 4), nl = p.nail; [[60, 210], [84, 232], [56, 250], [108, 212], [118, 246], [140, 226]].forEach(([a, c], n) => { const X = a + q * 18; n === 3 ? pet(X, c, now, 1, 6.8) : n === 5 ? loved(X, c, now, 1, 6) : dis(X, c, now, 1, 5.8); haze(X, c, 24, 20, 0.9); if (n % 2) say(X, c, 0, now + n, '255,222,170', q * (1 - nl * 0.7), 78, 11, 0.3); }); const x = lerp(400, 300, q) + nl * 22; if (!B.p.nail) prints((u) => [lerp(420, x + 12, u), 242], 1, THOMAS, 1, 0.1); thom(x, 228, now, lerp(1, 0.75, nl), 9); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(x, 228, 17 + n * 6, Math.PI - 0.8, Math.PI + 0.8); ink(THOMAS, nl * (0.95 - n * 0.35), 2.4); }
      // 他要看的：钉子留下的洞，和长矛
      if (nl > 0.01) { const k = B.p.nail ? ramp(s, 0.2, 2.4) : 0, w = ramp(s, 2.2, 4.6); haze(252, 92, 150 * k, 74 * k, 0.9 * k, '150,170,214'); fade(k, () => { box(190, 78, 74, 26, '#5a4230', WOOD, 1, 1.5); for (const e of [84, 91, 98]) seg(193, e, 261, e, WOOD, 0.4, 0.8); ell(227, 91, 5.6, 5.6); fill('#080a14'); ink('226,196,150', 1, 1.2); const y = lerp(58, 77, k); path([[224.4, y - 22], [229.6, y - 22], [228, y + 6], [227, y + 13], [226, y + 6]]); g.closePath(); fill('#8f95a8'); ink('232,236,246', 1, 1); box(219, y - 28, 16, 6, '#8f95a8', '232,236,246', 1, 1.1); }); fade(w, () => at(318, 90, -0.7, () => { seg(-40, 0, 26, 0, '40,28,22', 1, 5); seg(-40, 0, 26, 0, '150,112,72', 1, 3.2); path([[24, -5], [46, 0], [24, 5], [20, 0]]); g.closePath(); fill('#aab4d0'); ink('240,245,255', 1, 1.1); })); }
    },
    eight({ s, now }) {
      // 八天：太阳升起来八次
      const k = ramp(s, 0.2, 7.2) * 8, n = Math.min(7, Math.floor(k)), f = k >= 8 ? 1 : k - n, u = n === 7 ? Math.min(f, 0.5) : f, a = Math.sin(Math.PI * u); sky(1 - 0.7 * a); K.dawn(0.2 + 0.7 * a); if (a > 0.02) sun(lerp(-40, 440, u), 150 - a * 124, 12, now, cl(a * 4)); far(156, 0.8); ground(164, '#1a2240'); house(200, 226, 2.1, now, { stair: 1, lit: 1 - a * 0.5, up: 1 }); for (let m = 0; m < 8; m++) { const q = cl(k - m), x = 74 + m * 36; if (q > 0.02) { haze(x, 248, 26 * q, 20 * q, q); K.light(x, 250, 5 * q, GOLD, q); } } thom(lerp(384, 226, ramp(s, 3, 7.4)), lerp(240, 230, ramp(s, 3, 7.4)), now, 1, 7);
    },
    thomas({ s, now, p, B }) {
      push(p.z, 232, 214, 1.9); upper(now, 1, 1); const h = B.p.come ? 1 : ramp(s, 0.4, 3), c = B.p.lord ? 1 : B.p.come ? ramp(s, 1, 5) : 0, l = B.p.lord ? ramp(s, 0.6, 4.6) : 0, x = 196, y = 206; eleven(now, { push: 0.3, warm: h * 0.7 }); haze(x, y, 190 * h, 130 * h, h); gold(x, y, now, 4 + 10 * h, h); beams(x, y, B.p.come ? 0.7 : h * 0.7, 22, 42, 20);
      if (p.come > 0.01) for (const [a, d, r, z] of [[-40, -14, 0.5, 8], [40, -20, -0.4, 8], [14, 24, 0.7, 11]]) { haze(x + a, y + d, 26, 22, p.come, HOLY); at(x + a, y + d, r, () => { shape([[0, -z], [4, -3, 3, 1], [3, 4, 0, z], [-4, 3, -3, -1], [-3, -4, 0, -z]]); g.closePath(); fill(`rgba(255,250,240,${p.come})`); ink('150,104,44', p.come, 1.2); }); }
      const tx = lerp(352, 256, c) , ty = lerp(226, 222, c) + l * 24; haze(tx, ty, 60, 46, 0.7, THOMAS); thom(tx, ty, now, 1, 8.6); if (l > 0.01) { haze(tx, ty, 80 * l, 60 * l, 1.2 * l); light(tx, ty, 9 * l + 0.1, GOLD, l); say(tx, ty, Math.PI + 0.45, now, GOLD, l, 44, 14, 0.4); } if (c > 0.01 && l < 0.5) prints((u) => [lerp(360, tx + 8, u), 240], 1, THOMAS, 1.1, 0.13);
    },
    unseen({ s, now }) {
      // 那些没有看见的人：远远近近，一盏一盏亮起来
      const k = ramp(s, 0.4, 7.4); sky(1); K.dawn(0.22 * k); far(118, 0.9); ground(126, '#141c36'); haze(200, 130, 330, 90, 0.5 * k); for (let n = 0; n < 7; n++) { const y = 136 + n * n * 2.6 + n * 5; path([...Array(32)].map((_, m) => [L + m * 40, y + Math.sin(m * 0.5 + n * 2) * (3 + n)])); ink(STONE, 0.18, 0.8); } for (const [x, y, z] of [[-240, 150, 0.4], [60, 146, 0.36], [324, 148, 0.38], [560, 150, 0.4], [-100, 176, 0.55], [200, 182, 0.6], [470, 180, 0.6]]) T.village(x, y, z, k, now); const H = [[40, 236, 0.9], [330, 240, 0.95], [-140, 238, 0.9], [590, 238, 0.9]]; for (const [x, y, z] of H) house(x, y, z, now, { lit: k, stair: 1 }); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 60], x = L + ((a * 1240 + n * 71) % 1240), y = 142 + c * c * 124, q = ramp(s, 0.4 + d * 4.4, 1.8 + d * 4.8), z = 1.6 + (y - 140) / 40; light(x, y, z, LAMP, 0.3 * (1 - q)); haze(x, y, z * 7 * q, z * 5.4 * q, 0.9 * q); light(x, y, z * 1.15, '255,222,150', q); }
    },
    signs({ s, now }) {
      // 书卷边上放不下的许多神迹：水缸、饼和鱼、湖上的船、亮起来的灯
      room(now, { FY: 206 }); haze(200, 130, 280, 150, 0.7); scroll(200, 126, 132, 82, 1, 1, 3); const A = [[62, 150, 0.6, () => { T.sack(0, 22, 1.35, '#c9a24a'); ell(0, -24, 11, 3.4); fill('#a83a48'); }], [338, 152, 1.4, () => { boat(0, 14, 0.72, now); for (const q of [0, 1]) seg(-40 + q * 8, 25 + q * 5, 40 - q * 8, 25 + q * 5, LAMP, 0.8, 1.3); }], [58, 66, 2.2, () => { for (const [a, c] of [[-20, 8], [0, 10], [20, 8], [-10, 0], [11, 0]]) loaf(a, c, 12); fish(-8, 24, 0.6, now); fish(18, 26, 0.6, now); }], [340, 66, 3, () => { lamp(0, 10, now, 1, 1.5); }], [130, 236, 3.8, () => { quad([[-34, -7], [30, -7], [38, 8], [-26, 8]], '#8a6a48', '236,196,140', 1, 1.4); for (let n = 0; n < 6; n++) seg(-28 + n * 10, -6, -21 + n * 10, 7, '60,40,28', 0.6, 1.2); ell(34, 0, 5, 8); fill('#a8835a'); ink('236,196,140', 1, 1.2); }], [276, 236, 4.6, () => { tomb(0, 14, 0.42, now, { open: 1, glow: 0.8 }); }]]; for (const [x, y, d, f] of A) { const q = ramp(s, d, d + 1.8); if (q > 0.01) fade(q, () => { haze(x, y, 62, 50, 0.8); at(lerp(200, x, q), lerp(126, y, q), 0, f); }); }
    },
    life({ s, now }) {
      // 写下来的这些，是要让人信，信了就得生命：书卷亮着，枯枝发芽，读的人一个个亮起来
      const k = ramp(s, 0.4, 4), t = ramp(s, 2, 7.4); sky(0.5); K.dawn(0.8); haze(200, 110, 330 * k + 40, 190 * k + 30, 1.1 * k + 0.2); far(168, 0.8); ground(176, '#1c2c44'); beams(200, 108, k, 84, 150, 34); scroll(200, 108, 128, 74, 1, 1, 3); for (const e of [-1, 1]) at(200 + e * 148, 222, 0, () => { g.scale(e * 1.2, 1.2); shape([[-5, 0], [-2, -34, -6, -58]]); ink('110,88,66', 1, 7); shape([[-3, -34], [14, -44, 20, -66]]); ink('110,88,66', 1, 4); shape([[-5, -46], [-20, -58, -22, -76]]); ink('110,88,66', 1, 3.4); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 12], [X, Y] = [[-6, -62], [20, -66], [-22, -76]][n % 3], q = ramp(t, a * 0.5, a * 0.5 + 0.4); ell(X + (c - 0.5) * 34, Y + (d - 0.5) * 30, 6 * q + 0.1, 4 * q + 0.1); fill(n % 2 ? `rgba(110,170,110,${q})` : `rgba(150,206,150,${q})`); } }); flowers(-180, 580, 226, 40, now, t, 60); for (let n = 0; n < 16; n++) { const x = 92 + n * 14.6 + RND[n][0] * 9, y = 220 + RND[n + 7][1] * 34, q = ramp(s, 2 + Math.abs(n - 7.5) * 0.3, 3.8 + Math.abs(n - 7.5) * 0.3); light(x, y, 5, LAMP, 1 - q); light(x, y, 5.8, '255,222,150', q); haze(x, y, 24 * q, 20 * q, q); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
