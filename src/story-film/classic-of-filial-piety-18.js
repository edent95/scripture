// 《孝经》第 18 章的画面（全书最后一章）：父母去世，哀痛要真，但活着的人不能垮；然后安葬、立庙、一年四季想着他们。没有情节，只画经文说的事。
// 做儿女的 = 蓝白，一点干净的光；守丧时旁边地上叠着一件粗麻衣，压着一条麻绳；父亲 = 橙，母亲 = 桃粉；去世以后光只剩一圈；祖先的木牌里是橙光；孝 = 金光。
// 丧事只画器物：棺、衣被、祭器、龟甲、墓，不画遗体。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ORA, RED } from './classic-of-filial-piety-kit.js';
import { BRONZE, GREEN, MOM, RND, SOIL, TREES, WOOD, WOODLINE, tools } from './classic-of-filial-piety-14.js';

export const BEATS = [
  { at: '孝顺的儿女失去了父母', set: 'lose', dur: 7.5, p: {} },
  { at: '哭起来顾不上拖长声调', set: 'cry', dur: 7, p: {} },
  { at: '穿好看的衣服', set: 'robes', dur: 7.5, p: {} },
  { at: '听到音乐', set: 'music', dur: 7.5, p: {} },
  { at: '吃好吃的东西', set: 'food', dur: 7, p: {} },
  { at: '三天以后就要吃东西', set: 'three', dur: 8, p: {} },
  { at: '伤害活着的人', set: 'hold', dur: 8, p: {} },
  { at: '守丧不超过三年', set: 'years', dur: 8, p: {} },
  { at: '为父母准备棺材', set: 'coffin', dur: 8, p: {} },
  { at: '摆上盛饭食的祭器', set: 'offer', dur: 7, p: {} },
  { at: '哀伤地送父母出殡', set: 'road', dur: 8, p: {} },
  { at: '占卜选好墓地', set: 'grave', dur: 8, p: {} },
  { at: '为他们立宗庙', set: 'temple', dur: 8, p: {} },
  { at: '一年四季按时祭祀', set: 'seasons', dur: 8, p: {} },
  { at: '用爱和敬侍奉他们', set: 'both', dur: 7, p: {} },
  { at: '用哀痛料理他们的后事', set: 'both', dur: 7.5, p: { after: 1 } },
  { at: '做人的根本，到这里就尽到了', set: 'root', dur: 8, p: {} },
  { at: '孝顺的儿女侍奉父母，到这里就完成了', set: 'done', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { both: { after: 0 } });
const ASH = '150,154,172', HEMP = '#6b6350', HEMPLINE = '226,214,180';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, mat, rect, plain, who, elders, flow, care, dome, open, roof, room, lamp, table, steam, bowl, gui, fu, sun, steps, slips } = tools(K);
  /** 祖先的木牌：平顶方角、窄长，立在小座上；亮起来是木头自己变暖，不在里面嵌光（圆头加光会像墓碑、像眼睛） */
  const tablet = (x, y, w, h, on, c = ORA) => { rect(x - w / 2, y - h, w, h - 3, '#5a4238', WOODLINE, 0.95, 1.1); if (on > 0.02) dim(0.6 * on, () => rect(x - w / 2 + 1.5, y - h + 1.5, w - 3, h - 6, `rgb(${c})`, c, 1, 0.8)); seg(x, y - h + 5, x, y - 8, WOODLINE, 0.6, 0.9); rect(x - w * 0.75, y - 3, w * 1.5, 3, '#5a4238', WOODLINE, 0.95, 1); };
  /** 儿女跪着的地方，地上一抹淡淡的光 */
  const low = (x, y, a, r = 21) => glow(x, y, r * 1.5, r * 0.4, LAMP, 0.5 * a);
  /** 叠好的一件粗麻丧服，领口朝上，上面压着一圈麻绳。放在人旁边的地上，底边中点在 (x, y) */
  const linen = (x, y, k = 1, a = 1) => { if (a > 0.02) at(x, y, 0, () => dim(a, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { const Y = -n * 4.2, w = 15 - n * 0.7; path([[-w, Y], [-w - 1.2, Y - 2.2], [-w + 0.6, Y - 4.4], [w - 0.6, Y - 4.4], [w + 1.4, Y - 2.4], [w, Y]]); g.closePath(); fill(HEMP); ink(HEMPLINE, 0.95, 1); } path([[-13, -12.8], [-10, -21], [10, -21], [13, -12.8]]); g.closePath(); fill('#7d7460'); ink(HEMPLINE, 1, 1.1); for (let n = -4; n <= 4; n++) seg(n * 2.7, -13.2, n * 2.1, -20.6, HEMPLINE, 0.32, 0.6); path([[-5, -21], [0, -15.4], [5, -21]]); ink(HEMPLINE, 1, 1.7); for (let n = 0; n < 5; n++) seg(-12 + n * 6, 0, -12.6 + n * 6, 2.4, HEMPLINE, 0.85, 0.8); ell(7, -15.6, 5, 2.1); ink('246,236,206', 1, 1.6); ell(7, -15.6, 2.4, 0.9); ink('246,236,206', 0.9, 1); path([[11.6, -15], [17, -11], [18, -4], [21, 0.6]]); ink('246,236,206', 1, 1.6); })); };
  /** 去世的父母：光只剩一圈，两圈相扣（分开并排会像一双眼睛） */
  const gone = (x, y, r, a = 1, gap = 2.8) => { gap *= 0.42; for (const [e, c, z] of [[-0.5, ORA, 1], [0.5, MOM, 0.92]]) { const X = x + e * r * gap; glow(X, y, r * 3, r * 3, c, 0.25 * a); ring(X, y, r * 1.1 * z, c, 0.95 * a, 1.7); } };
  /** 孩子哭的时候身子在抖 */
  const sob = (now, a = 1) => Math.sin(now * 9) * 1.1 * a * (0.5 + 0.5 * Math.sin(now * 1.7));
  const tears = (x, y, now, a = 1) => { for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; ell(x + (n % 2 ? 11 : -11), y + 2 + t * 22, 1.8, 3); fill(`rgba(${LAMP},${0.95 * a * Math.sin(Math.PI * t)})`); } };
  /** 交领长衣，下摆中点在 (x, y) */
  const robe = (x, y, k, body, line, { fancy = 0, a = 1, rot = 0 } = {}) => at(x, y, rot, () => dim(a, () => { g.scale(k, k); path([[-9, -74], [-46, -56], [-41, -34], [-18, -44], [-23, 0], [23, 0], [18, -44], [41, -34], [46, -56], [9, -74], [0, -64]]); g.closePath(); fill(body); ink(line, 1, 1.5); path([[-9, -74], [7, -46], [7, -40]]); ink(line, 1, 3); path([[9, -74], [-4, -52]]); ink(line, 1, 3); seg(-18, -40, 18, -40, line, 1, 3.4); for (const q of [-1, 1]) seg(q * 45, -55, q * 40, -36, line, 1, 3); seg(-22, -3, 22, -3, line, 1, 3); if (fancy) for (let n = 0; n < 9; n++) { const X = -12 + (n % 3) * 12, Y = -31 + Math.floor(n / 3) * 10; path([[X - 3.4, Y], [X, Y - 3.4], [X + 3.4, Y], [X, Y + 3.4]]); g.closePath(); ink(GOLD, 0.95, 1.1); } else for (let n = 0; n < 12; n++) seg(-16 + n * 2.9, -36 + RND[n] * 4, -17 + n * 3.1, -7, line, 0.35, 0.7); }));
  /** 棺：长方的木箱，斜着看。k 大小，lid 盖子抬起多高 */
  const box = (x, y, w, h, c, line, { lid = 0, deep = 12, top = 1 } = {}) => { rect(x - w / 2, y - h, w, h, c, line, 1, 1.5); for (let n = 1; n < 4; n++) seg(x - w / 2 + 2, y - (h * n) / 4, x + w / 2 - 2, y - (h * n) / 4, line, 0.35, 0.8); path([[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2 - 9, y - h - deep], [x - w / 2 + 9, y - h - deep]]); g.closePath(); fill('#0d1020'); ink(line, 0.95, 1.2); if (top) { const Y = y - h - lid; path([[x - w / 2 - 3, Y + 2], [x + w / 2 + 3, Y + 2], [x + w / 2 - 7, Y - deep], [x - w / 2 + 7, Y - deep]]); g.closePath(); fill(c); ink(line, 1, 1.5); rect(x - w / 2 - 3, Y + 1, w + 6, 5, c, line, 1, 1.3); } };
  const mound = (x, y, k, a = 1) => { g.beginPath(); g.moveTo(x - 62 * k, y); g.quadraticCurveTo(x - 34 * k, y - 46 * k, x, y - 48 * k); g.quadraticCurveTo(x + 34 * k, y - 46 * k, x + 62 * k, y); g.closePath(); fill('#3a2f3a'); ink(WOODLINE, 0.95 * a, 1.5); for (let n = 1; n < 5; n++) { const q = 1 - n * 0.17; g.beginPath(); g.moveTo(x - 62 * k * q, y - 2); g.quadraticCurveTo(x, y - 92 * k * q, x + 62 * k * q, y - 2); ink(WOODLINE, 0.26 * a, 0.7); } };
  const leaves = (x, y, k, season, now) => { // 一棵树的四季：0 春 花，1 夏 绿，2 秋 黄，3 冬 空枝和雪
    at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -30, PALE, 0.95, 2.8); for (const [bx, by] of [[-15, -46], [14, -47], [0, -57], [-8, -52], [8, -53]]) { seg(0, -26, bx, by, PALE, 0.9, 1.4); seg(bx * 0.6, lerp(-26, by, 0.6), bx * 0.6 + (bx > 0 ? 7 : -7), lerp(-26, by, 0.6) - 5, PALE, 0.8, 1); } const c = ['244,178,200', GREEN, '236,170,84', '236,242,255'][season]; if (season === 3) { for (const [bx, by] of [[-15, -47], [14, -48], [0, -58]]) { ell(bx, by, 5, 1.7); fill(`rgba(${c},0.95)`); } ell(0, 0, 20, 3.4); fill(`rgba(${c},0.8)`); } else for (let n = 0; n < 34; n++) { const t = RND[n] * TAU, r = Math.sqrt(RND[n + 40]) * 21; ell(Math.cos(t) * r + Math.sin(now + n) * 0.5, -44 + Math.sin(t) * r * 0.75, 3.1, 2.4, t); fill(`rgba(${c},0.9)`); } if (season === 2 || season === 3) for (let n = 0; n < 6; n++) { const u = (now * 0.16 + n / 6) % 1; ell(-26 + n * 10 + Math.sin(now + n) * 4, -46 + u * 46, 1.9, 1.5, now + n); fill(`rgba(${c},${Math.sin(Math.PI * u)})`); } }); };

  return {
    lose({ s, now }) {
      const F = 214, k = ramp(s, 1.4, 5), cut = ramp(s, 3.6, 6); room(now, { warm: 0.4 * (1 - 0.7 * k) }); lamp(344, F + 4, now, 1 - 0.75 * k, 50); rect(196, 226, 124, 10, WOOD, WOODLINE, 0.95, 1.3); for (const x of [204, 312]) seg(x, 236, x, 248, WOODLINE, 0.95, 3); mat(258, 221, 52); path([[208, 220], [312, 220], [318, 228], [204, 228]]); g.closePath(); fill('#3b4468'); ink(PALE, 0.7, 1);
      // 两点光慢慢暗下去，只剩两个圈；孩子连过去的金线，一根根断了
      const r = 9.6; if (k < 0.99) elders(258, 206, r, 1 - k, 3.4); gone(258, 206, r, k, 3.4); for (let n = 0; n < 4; n++) { const P = bez(126, 230, 186, 176 - n * 15, 244 + n * 7, 202, 28), q = cl(cut * 1.6 - n * 0.2); if (q < 0.02) flow(P, 1, now, 0.95 - n * 0.1, 1.6); else { const m = Math.round(lerp(14, 6, q)); path(P.slice(0, m).map(([x, y], i) => [x, y + q * i * 1.6])); ink(ASH, 0.8, 1.4); path(P.slice(29 - m).map(([x, y], i) => [x, y + q * (m - i) * 1.4])); ink(ASH, 0.55, 1.2); } }
      const x = 124 + sob(now, cut); linen(66, 260, 1.25, cut); low(124, 252, 1, 24); who(x, 236, 10 - cut, now, { a: 1 - 0.25 * cut, gold: 0.7 }); if (cut > 0.5) tears(x, 236, now, cut);
    },

    cry({ s, now }) {
      const F = 214, k = ramp(s, 0.2, 2), fall = ramp(s, 1, 3.6); room(now, { warm: 0.15, win: false }); lamp(352, F + 4, now, 0.4, 46);
      // 一口气一口气地哭，声音发抖，断成一截一截；礼服和帽子掉在地上没有整理，竹简上只有寥寥几笔
      const x = 200 + sob(now), burst = 0.5 + 0.5 * Math.sin(now * 5.2); for (let n = 0; n < 11; n++) { const u = (now * 0.4 + RND[n + 60]) % 1, t0 = Math.PI * (1.08 + 0.84 * ((n * 0.382 + 0.1) % 1)), len = 0.2 + RND[n + 90] * 0.34, r = 25 + u * 50, pts = []; for (let m = 0; m <= 16; m++) { const t = t0 + (m / 16 - 0.5) * len, z = r + Math.sin(m * 1.25 + now * 15 + n * 2) * (1.6 + 2 * burst); pts.push([x + Math.cos(t) * z, 234 + Math.sin(t) * z]); } path(pts); ink(LAMP, k * 1.3 * Math.sin(Math.PI * u) * (0.6 + 0.4 * burst), 2.4 - u); }
      robe(76, lerp(250, 256, fall), 0.92, '#2c3a64', PALE, { rot: lerp(-0.95, -1.15, fall) }); at(lerp(124, 136, fall), lerp(250, 254, fall), 0.5 * fall, () => { path([[-14, 0], [-11, -13], [11, -13], [14, 0]]); g.closePath(); fill('#1b2747'); ink(PALE, 1, 1.5); rect(-18, -17, 36, 4, '#2a3960', PALE, 1, 1.2); seg(-12, 0, -9, 14, PALE, 0.8, 1); seg(12, 0, 9, 14, PALE, 0.8, 1); });
      for (let n = 0; n < 7; n++) { rect(270 + n * 11, 214, 9.6, 46, '#8a744e', '244,220,170', 0.95, 1); if (n === 1 || n === 2) for (let m = 0; m < 2 - (n - 1); m++) seg(273.5 + n * 11, 222 + m * 9, 276.5 + n * 11, 224 + m * 9, '40,34,40', 1, 2.2); } for (const y of [219, 254]) seg(269, y, 347, y, RED, 0.8, 1.2);
      glow(200, 236, 60, 40, LAMP, 0.35); linen(250, 264, 1, 1); low(200, 256, 1, 25); who(x, 238, 10, now, { a: 0.9, gold: 0.5 }); tears(x, 238, now);
    },

    robes({ s, now }) {
      const F = 214, on = ramp(s, 0.4, 2) , off = ramp(s, 3, 5.6); room(now, { warm: 0.2, win: false }); for (const x of [96, 304]) { for (const e of [-54, 54]) { seg(x + e, 122, x + e, F + 14, WOODLINE, 0.95, 3); seg(x + e - 7, F + 14, x + e + 7, F + 14, WOODLINE, 0.95, 3); } seg(x - 58, 122, x + 58, 122, WOODLINE, 0.95, 3); }
      // 左边是绣花的好衣服，披上就坐立不安；放下它，换上粗麻布的
      robe(96, 206, 1.14, '#5a2f52', '244,178,120', { fancy: 1, a: 1 - 0.6 * off }); robe(304, 206, 1.14, HEMP, HEMPLINE, { a: 0.5 + 0.5 * off }); const X = lerp(lerp(200, 128, on), 272, off), worry = on * (1 - off), x = X + Math.sin(now * 13) * 2.4 * worry; for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.2, r = 23 + 3 * Math.sin(now * 11 + n * 2); seg(x + Math.cos(t) * r, 240 + Math.sin(t) * r * 0.9, x + Math.cos(t + 0.16) * (r + 9), 240 + Math.sin(t + 0.16) * (r + 9) * 0.9, RED, worry, 1.7); }
      if (off > 0.9) glow(304, 160, 70, 70, GOLD, (off - 0.9) * 4); steps([[134, 260], [262, 260]], off, 1, PALE, 0.7); low(X, 256, 1, 22); who(x, 240, 9.4, now, { gold: 0.5 });
    },

    music({ s, now }) {
      const F = 214, k = ramp(s, 0.2, 2.4); room(now, { warm: 0.15, win: false }); for (const x of [40, 192]) { seg(x, 98, x, F + 10, WOODLINE, 0.95, 4); seg(x - 11, F + 10, x + 11, F + 10, WOODLINE, 0.95, 4); } for (const y of [104, 154]) rect(32, y - 4, 168, 7, WOOD, WOODLINE, 0.95, 1.1);
      const bell = (x, y, h, n) => at(x, y, Math.sin(now * 2.6 + n * 1.3) * 0.08 * k, () => { const w = h * 0.4; seg(0, 0, 0, 7, WOODLINE, 1, 2.4); g.beginPath(); g.moveTo(-w * 0.72, 7); g.lineTo(w * 0.72, 7); g.lineTo(w, 7 + h); g.quadraticCurveTo(0, h * 0.78 + 5, -w, 7 + h); g.closePath(); fill(BRONZE); ink(GOLD, 1, 1.3); for (const q of [0.25, 0.42]) seg(-w * 0.76, 7 + h * q, w * 0.76, 7 + h * q, GOLD, 0.6, 0.8); }); for (let n = 0; n < 6; n++) bell(56 + n * 24, 107, 22 + n, n); for (let n = 0; n < 4; n++) bell(62 + n * 36, 157, 32 + n * 2, n + 9);
      // 每口钟底下散开一层层声弧，往他那边去；还没到他身边就淡了、断了，进不去
      const X = 316; for (const [bx, by] of [[80, 206], [116, 208], [152, 210], [172, 212]].slice(0, 3)) for (let n = 0; n < 3; n++) { const u = (now * 0.35 + n / 3 + bx * 0.01) % 1; g.beginPath(); g.arc(bx - 1, by - 20, 14 + u * 22, Math.PI * 0.2, Math.PI * 0.8); ink(GOLD, 0.8 * k * Math.sin(Math.PI * u), 1.5); }
      for (let n = 0; n < 6; n++) { const u = (now * 0.12 + n / 6) % 1, r = 98 + u * 92, a = k * Math.min(1, u * 6) * (1 - u) ** 0.8; if (u < 0.55) { g.beginPath(); g.arc(112, 158, r, -0.44, 0.4); ink(GOLD, 0.95 * a, 2); } else for (let m = 0; m < 6; m++) { g.beginPath(); g.arc(112, 158, r, -0.44 + m * 0.14, -0.44 + m * 0.14 + 0.14 * (1.3 - u)); ink(ASH, 1.4 * a, 1.6); } }
      linen(366, 262, 1.15); low(X, 256, 1, 23); who(X, 238, 9.8, now, { a: 0.85, gold: 0.45 }); tears(X, 238, now);
    },

    food({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 2.6), push = ramp(s, 3, 5); room(now, { warm: 0.2 }); table(236, 248, 188, 22); for (const [x, f] of [[164, 0], [208, 1], [252, 0], [298, 1]]) (f ? fu : gui)(x, 226, 1.02); for (const x of [164, 208, 252, 298]) steam(x, 186, now, 1, 38, GOLD);
      // 满桌热腾腾的好菜；香气飘到他面前就散了，碗里的饭一口没动
      for (let n = 0; n < 4; n++) { const P = bez(168 + n * 26, 176 - n * 8, 130, 150 - n * 11, 98 + n * 5, 204, 24); path(P.slice(0, Math.round(17 * k))); ink(GOLD, 0.8, 1.5); if (k > 0.8) { path(P.slice(17)); ink(ASH, 0.6, 1.1); } } bowl(lerp(112, 140, push), 262, 10.5); const x = 72 + sob(now); linen(24, 263, 0.95); low(72, 257, 1, 23); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(72, 236, 27 + n * 7, -Math.PI * 0.42, Math.PI * 0.3); ink(ASH, (0.95 - n * 0.3) * k, 1.9); } who(x, 238, 9.8, now, { a: 0.85, gold: 0.45 }); tears(x, 238, now);
    },

    three({ s, now }) {
      const F = 214, d = cl((s - 0.3) / 4.2) * 3, eat = ramp(s, 5, 7.4); room(now, { warm: 0.12 + 0.35 * eat, win: false });
      // 墙上开着三扇窗：第一天、第二天、第三天的太阳先后升起来；第三天过了，他端起一碗粥
      for (let n = 0; n < 3; n++) { const X = 112 + n * 88, q = cl(d - n); rect(X - 32, 88, 64, 60, '#0b1226', PALE, 0.95, 1.5); g.save(); g.beginPath(); g.rect(X - 31, 89, 62, 58); g.clip(); if (q > 0.02) { g.fillStyle = `rgba(206,150,86,${0.5 * q})`; g.fillRect(X - 31, 89, 62, 58); sun(X, lerp(158, 116, q), 9.5, now, q); } g.restore(); rect(X - 37, 148, 74, 5, WOOD, WOODLINE, 0.95, 1.1); }
      const by = lerp(248, 226, eat); if (d > 2.6) { glow(238, by - 6, 50, 34, GOLD, 0.7 * eat); bowl(lerp(284, 226, ramp(s, 4.2, 5.6)), by, 13); steam(lerp(284, 226, ramp(s, 4.2, 5.6)), by - 24, now, 1, 26); } linen(132, 266, 1.25); low(192, 260, 1, 25); care(222, 218, 196, 232, eat, now, 14, 2, 0.95, 1.5); who(192, 240, lerp(7, 11, eat), now, { a: 0.45 + 0.55 * eat, gold: eat });
    },

    hold({ s, now }) {
      const F = 200, drain = ramp(s, 0.2, 2.6), wall = ramp(s, 2.8, 4.8), back = ramp(s, 4.6, 7.2); sky(1); hills(F - 14, L, R, 1); plain(F - 14); for (const [x, q] of [[372, 1.4], ...TREES]) tree(x, F - 4, q, now); mound(82, F + 6, 1.1); gone(82, F - 66, 9.6, 1, 3.6);
      // 孩子的光被一缕缕抽向走了的人，越来越小；圣人的规矩写在竹简上，在中间的地上横着展开，抽走的线断了，他的光回来了
      const X = 292; for (let n = 0; n < 7; n++) { const P = bez(X, 226 + (n - 3) * 2, 200, 120 + n * 19, 92 + (n % 2) * 12, F - 60 + (n % 3) * 6, 30); if (wall < 0.6) { path(part(P, drain)); ink(LAMP, 0.7 * drain, 1.4); const u = (now * 0.3 + n / 7) % 1; light(...P[Math.floor(u * 29)], 2.2, LAMP, drain); } else { path(P.slice(20)); ink(ASH, 0.45, 1); } }
      if (wall > 0.02) { glow(196, 222, 90, 40, GOLD, 0.7 * wall); slips(196, 204, 11, 10, 40, wall); }
      glow(X, 230, 110 * back + 10, 70 * back + 8, GOLD, 0.65 * back); hut(346, F + 2, 1.1, 0.15 + 0.85 * back); linen(348, 258, 1.2); low(X, 252, 1, 24); who(X, 234, lerp(lerp(10.5, 5, drain), 11.5, back), now, { a: lerp(1 - 0.5 * drain, 1, back), gold: 0.3 + 0.7 * back }); if (back > 0.05) for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(X + Math.cos(t) * 28, 234 + Math.sin(t) * 28, X + Math.cos(t) * 36, 234 + Math.sin(t) * 36, GOLD, 0.9 * back, 1.4); }
    },

    years({ s, now }) {
      const F = 200, k = cl((s - 0.3) / 6.8), pos = lerp(74, 352, k); sky(1); hills(F - 14, L, R, 1); plain(F - 14); mound(46, F + 2, 0.7); gone(46, F - 46, 6.6, 1, 3.4);
      // 三棵树，三个年头：每一年叶子绿了又落。他一年一年走过去，走到头是亮着灯的家
      rect(L, 232, R - L, 26, '#26325a', PALE, 0.7, 1.1); for (let n = 0; n < 3; n++) { const X = 130 + n * 76, q = cl((pos - X + 46) / 76), done = q >= 1; g.beginPath(); g.arc(X, F - 28, 34, -Math.PI / 2, -Math.PI / 2 + TAU * q); ink(done ? GOLD : HEMPLINE, 0.95, 2.4); ring(X, F - 28, 34, PALE, 0.3, 1); leaves(X, F + 2, 0.86, q <= 0 ? 3 : Math.min(3, Math.floor(q * 3.99)), now); }
      const home = ramp(s, 5.6, 7.6); hut(366, F + 6, 1.2, home); glow(360, F, 80, 60, GOLD, 0.6 * home); for (const [x, q] of TREES.filter(([x]) => x > 440 || x < -100)) tree(x, F, q, now); linen(300, 228, 0.95, home); steps([[74, 246], [pos - 12, 246]], 1, 1, k > 0.9 ? GOLD : HEMPLINE); who(pos, 234, 9, now, { gold: 0.3 + 0.7 * home });
    },

    coffin({ s, now }) {
      const F = 214, a = ramp(s, 0.3, 2.6), b = ramp(s, 2.4, 4.4), c = ramp(s, 4.4, 6.6); room(now, { warm: 0.2, win: false }); for (const x of [46, 354]) lamp(x, F + 4, now, 1, 54);
      // 外面的大棺在后，里面的棺放在前；衣服和被子叠好放进去，两个光圈也落进去，再盖上盖
      box(200, 200, 226, 48, '#33283a', WOODLINE, { top: 0, deep: 16 }); const y = 234; box(200, y, 156, 38, '#54403a', '244,196,140', { lid: lerp(52, 0, c), deep: 13, top: c > 0.01 }); if (a < 0.98) { dim(1 - ramp(a, 0.75, 1), () => { for (let n = 0; n < 4; n++) rect(146 + (n % 2), lerp(144, 194, a) - n * 5, 40 - (n % 2) * 2, 5, '#2c3a64', PALE, 1, 1.2); }); at(236, lerp(150, 200, a), 0, () => dim(1 - ramp(a, 0.75, 1), () => { rect(-30, -22, 60, 22, '#4b5a86', PALE, 1, 1.4); for (const q of [-15, 0, 15]) seg(q, -22, q, 0, PALE, 0.6, 1); seg(-30, -11, 30, -11, PALE, 0.6, 1); })); }
      if (c < 0.7) gone(200, lerp(104, 188, b), 8.6, 1 - ramp(b, 0.9, 1) * 0.6 - c, 4); if (c > 0.9) { const q = (c - 0.9) * 10; glow(200, 206, 120, 40, ORA, 0.45 * q); }
      for (const [x, n] of [[92, 0], [308, 1]]) { linen(n ? 354 : 46, 268, 1.05); low(x, 262, 1, 20); who(x + sob(now + n), 246, 8.6, now, { a: 0.95, gold: 0.5 }); tears(x, 246, now + n * 0.4); }
    },

    offer({ s, now }) {
      const F = 214, k = (n) => ramp(s, 0.2 + n * 0.45, 1.4 + n * 0.45), e = ramp(s, 3.6, 6); room(now, { warm: 0.22, win: false }); for (const x of [46, 354]) lamp(x, F + 4, now, 1, 54); mat(200, 160, 60); 
      // 方的、圆的祭器，一样一样摆好，冒着热气；对面的席子空着，只有两个淡淡的光圈
      gone(200, 138, 9.4, 0.35 + 0.6 * e, 5); table(200, 236, 236, 26); [[104, 0], [152, 1], [200, 0], [248, 1], [296, 0]].forEach(([x, f], n) => { const q = k(n); if (q > 0.02) { (f ? fu : gui)(x, lerp(190, 210, q), 0.98, q); steam(x, 172, now, q, 24); } }); linen(256, 278, 1.1); low(200, 272, 1, 25); for (const q of [-1, 1]) { path(part(bez(200 + q * 10, 252, 200 + q * 150, 216, 200 + q * 40, 142, 24), e)); ink(HEMPLINE, 0.8, 1.4); } who(200 + sob(now), 255, 9.4, now, { a: 0.95, gold: 0.5 }); tears(200, 255, now);
    },

    road({ s, now }) {
      const F = 176, go = lerp(18, 42, ramp(s, 0, 7.4)); sky(1); moon(330, 30, 1); hills(F, L, R, 1); plain(F); for (const [x, q] of [[60, 1.2], [180, 1], [300, 1.2], [386, 1], ...TREES]) tree(x, F + 6, q, now); rect(L, 214, R - L, 50, '#26325a', PALE, 0.7, 1.1);
      // 棺放在车上，前面的人牵着绳，儿女跟在后面，一步一停，捶着胸跺着脚
      const X = 176 + go, roll1 = (go - 18) / 17; for (const y of [226, 232, 238]) { seg(X + 70, 222, X + 168, y, HEMPLINE, 0.9, 1.6); } for (let n = 0; n < 6; n++) light(X + 96 + n * 15, 229 + (n % 2 ? 9 : -5), 5, LAMP, 0.95);
      rect(X - 76, 216, 152, 8, WOOD, WOODLINE, 1, 1.4); box(X, 216, 128, 30, '#54403a', '244,196,140', { deep: 11 }); for (const e of [-1, 1]) { seg(X + e * 70, 216, X + e * 70, 146, WOODLINE, 0.95, 2.2); } path([[X - 80, 148], [X - 62, 134], [X + 62, 134], [X + 80, 148]]); g.closePath(); fill(HEMP); ink(HEMPLINE, 1, 1.4); for (let x = -76; x < 80; x += 12) { seg(X + x, 148, X + x + Math.sin(now * 2 + x) * 1.6, 158, HEMPLINE, 0.9, 2); } gone(X, 180, 7.6, 0.9, 4); for (const e of [-46, 46]) K.spokes(X + e, 236, 17, roll1);
      for (let n = 0; n < 4; n++) { const x = X - 95 - n * 21, hop = Math.abs(Math.sin(now * 4 + n * 1.3)), y = 238 - hop * 7 + (n % 2) * 6; for (let m = 0; m < 6; m++) { const t = Math.PI * (1.1 + m * 0.16); seg(x + Math.cos(t) * 19, y + Math.sin(t) * 19, x + Math.cos(t) * (22 + 8 * hop), y + Math.sin(t) * (22 + 8 * hop), LAMP, 0.95, 1.6); } seg(x - 12 + hop * 4, 260, x + 12 - hop * 4, 260, LAMP, 0.6, 1.4); who(x, y, 8, now, { a: 0.95, gold: 0.5 }); tears(x, y, now + n * 0.3); }
    },

    grave({ s, now }) {
      const F = 164, crack = ramp(s, 0.2, 2.4), pick = ramp(s, 3.2, 4.2), down = ramp(s, 4.2, 6.2), up = ramp(s, 5.6, 7.6); sky(1); hills(F, L, R, 1); g.fillStyle = SOIL; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, WOODLINE, 0.95, 1.7); for (let n = 0; n < 150; n++) { ell(L + RND[n] * (R - L), F + 8 + RND[n + 200] * 110, 1.4 + RND[n + 400] * 2, 1.1 + RND[n + 400]); ink(WOODLINE, 0.32, 0.8); } for (const [x, q] of [[388, 1.2], ...TREES]) tree(x, F + 2, q, now);
      // 先近看案上平放的龟甲，烧出裂纹；退开来，光从裂纹指到一块地；棺下到土里，上面堆起土
      const far = ramp(s, 2.4, 3.6), hx = lerp(200, 62, far), hy = lerp(222, F + 8, far), hk = lerp(2.5, 1.05, far);
      const shell = () => at(hx, hy, 0, () => { g.scale(hk, hk); rect(-56, -24, 112, 5, WOOD, WOODLINE, 1, 1.2); for (const x of [-48, 48]) seg(x, -19, x, 0, WOODLINE, 1, 2.6); glow(0, -40, 60, 34, ORA, 0.5 * crack); const Y = -38, on = (t, rx, ry) => [Math.cos(t) * rx, Y + Math.sin(t) * ry]; ell(0, Y + 6, 45, 17); fill('#4d4030'); ink(HEMPLINE, 0.9, 1); ell(0, Y, 46, 18); fill('#8f7a56'); ink(HEMPLINE, 1, 1.4); ell(0, Y, 37, 13); fill('#a48c62'); ink('60,46,40', 0.95, 1.1); for (let n = 0; n < 24; n++) { const t = ((n + 0.5) / 24) * TAU; seg(...on(t, 37, 13), ...on(t, 46, 18), '60,46,40', 0.9, 1); }
        for (let n = -2; n <= 2; n++) { const x = n * 12.6, w = 6.3, h = n % 2 ? 4.6 : 5; path([[x - w, Y - h * 0.5], [x, Y - h * 1.1], [x + w, Y - h * 0.5], [x + w, Y + h * 0.5], [x, Y + h * 1.1], [x - w, Y + h * 0.5]]); g.closePath(); fill('#b59c6e'); ink('60,46,40', 1, 1.1); for (const e of [-1, 1]) seg(x, Y + e * h * 1.1, x * 1.08, Y + e * 13 * Math.sqrt(Math.max(0, 1 - ((x * 1.08) / 37) ** 2)), '60,46,40', 0.95, 1.1); }
        if (crack > 0.02) for (const P of [[[-20, Y - 8], [-15, Y - 2], [-19, Y + 7]], [[-15, Y - 2], [-5, Y - 1]], [[7, Y - 9], [10, Y], [6, Y + 9]], [[10, Y], [22, Y - 3], [28, Y + 2]]]) { path(part(P.flatMap((a, n) => (P[n + 1] ? Array.from({ length: 6 }, (_, m) => [lerp(a[0], P[n + 1][0], m / 5), lerp(a[1], P[n + 1][1], m / 5)]) : [])), crack)); ink('220,60,40', 1, 1.7); } });
      if (pick > 0.02) { flow(bez(hx, hy - 40, 140, F - 96, 200, F - 4, 26), pick, now, 0.95 * (1 - 0.6 * up), 2); glow(200, F, 90, 30, GOLD, 0.7 * pick * (1 - 0.5 * up)); } path([[128, F], [128, F + 86], [272, F + 86], [272, F]]); g.closePath(); g.save(); dim(pick, () => { fill('#0c0f1e'); ink(WOODLINE, 0.95, 1.6); }); g.restore(); const y = lerp(F - 4, F + 80, down); if (s > 3.8) { for (const x of [158, 242]) if (down < 0.98) seg(x, F - 30, x, y - 34, HEMPLINE, 0.9, 1.6); box(200, y, 116, 28, '#54403a', '244,196,140', { deep: 9 }); } if (down > 0.9) gone(200, F + 26, 6.6, (down - 0.9) * 9, 4); if (up > 0.02) mound(200, F + 1, 1.2 * up + 0.02);
      for (const [x, n] of [[306, 0], [350, 1]]) { low(x, F + 14, 1, 17); who(x + sob(now + n), F - 4, 8, now, { gold: 0.6 }); } shell();
    },

    temple({ s, now }) {
      const F = 222, a = ramp(s, 0.2, 2), b = ramp(s, 1.6, 3.4), c = ramp(s, 3.4, 5.2), k = ramp(s, 5, 7.4); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of [[18, 1.3], [382, 1.3], ...TREES]) tree(x, F + 3, q, now);
      // 立起柱子，盖上屋顶，摆进木牌；两个空空的光圈，在木牌上方重新亮成橙色
      rect(74, F - 10, 252, 14, '#26345a', PALE, 0.95, 1.3); if (b > 0.5) { rect(96, 112, 208, F - 122, '#161f3a', PALE, 0.3 * b, 0.8); glow(200, 160, 120, 70, ORA, 0.15 + 0.5 * k); } for (const [n, x] of [94, 150, 250, 306].entries()) { const h = (F - 122) * ramp(a, n * 0.14, 0.55 + n * 0.14); rect(x - 4, F - 10 - h, 8, h, WOOD, WOODLINE, 0.95, 1.2); } if (b > 0.02) { g.save(); g.globalAlpha = b; g.translate(0, -34 * (1 - b)); rect(84, 106, 232, 7, WOOD, WOODLINE, 0.95, 1.1); roof(200, 106, 138, 40); g.restore(); }
      if (c > 0.02) dim(c, () => { rect(166, 176, 68, 5, WOOD, WOODLINE, 0.95, 1.2); for (const x of [172, 228]) seg(x, 181, x, F - 10, WOODLINE, 0.95, 2.2); tablet(186, 176, 17, 38, k); tablet(216, 176, 15, 30, k, MOM); gui(124, F - 10, 0.72); fu(276, F - 10, 0.72); }); gone(200, lerp(76, 160, c), 8, (1 - k) * (s > 1 ? 1 : ramp(s, 0, 1)), 4); if (k > 0.05) { glow(200, 156, 60, 40, ORA, 0.6 * k); light(168, 127, 5.4, ORA, k); light(231, 136, 4.6, MOM, k); }
      low(200, 266, 1, 25); for (const e of [-1, 1]) flow(bez(200 + e * 6, 248, 200 + e * 26, 212, 200 + e * 16, 170, 22), k, now, 0.95, 1.5); who(200, 251, 9.4, now, { gold: 0.4 + 0.6 * k });
    },

    seasons({ s, now }) {
      const F = 212, t = cl((s - 0.3) / 6.4) * 4; sky(1); hills(F - 8, L, R, 1); ground(F); open(200, F, 54, 70, { warm: 0.6 }); tablet(188, F - 18, 14, 30, 1); tablet(213, F - 18, 12, 24, 1, MOM); rect(170, F - 18, 60, 4, WOOD, WOODLINE, 0.95, 1); for (const x of [176, 224]) seg(x, F - 14, x, F - 3, WOODLINE, 0.95, 2);
      // 庙的两边是春、夏、秋、冬四棵树；每到一季他都来，供上一份，那一季就亮起来
      const S = [[42, 0], [110, 1], [290, 2], [358, 3]]; S.forEach(([x, n]) => { const q = cl(t - n); glow(x, F - 40, 60, 56, GOLD, 0.55 * q); dim(0.32 + 0.68 * q, () => leaves(x, F + 4, 1.22, n, now)); if (q > 0.3) { gui(x, F + 33, 0.6, ramp(q, 0.3, 0.8)); steam(x, F + 6, now, ramp(q, 0.5, 1) * 0.8, 16); } flow(bez(x, F + 20, (x + 200) / 2, F + 50, 200 + (x < 200 ? -14 : 14), F - 24, 24), ramp(q, 0.4, 1), now, 0.95, 1.5); }); for (const [x, n] of [[-46, 3], [-124, 2], [-202, 1], [-280, 0], [-358, 3], [446, 0], [524, 1], [602, 2], [680, 3], [758, 0]]) leaves(x, F + 4, 1.1, n, now);
      const i = Math.min(3, Math.floor(t)), u = ramp(t - i, 0, 0.45), from = i ? S[i - 1][0] : 42, X = t >= 3.98 ? lerp(358, 200, ramp(s, 6.6, 7.8)) : lerp(from, S[i][0], u); low(X, 270, 1, 21); who(X, 256, 8.6, now, { gold: 0.7 });
    },

    both({ s, now, p, B }) {
      const F = 206, a = B.p.after ? 1 : ramp(s, 0.6, 3.6), b = B.p.after ? ramp(s, 1.6, 5) : 0, z = p.after; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of TREES) tree(x, F + 3, q, now); 
      // 左边是活着的时候：爱是弯弯的金线，敬是头上的金弧。右边是去世以后：同一个孩子，跪在墓前
      const cx = lerp(200, 100, z), k = lerp(1.35, 0.92, z); dim(lerp(1, 0.8, z), () => { g.save(); g.translate(cx, F + 34); g.scale(k, k); g.translate(-200, -(F + 34)); hut(256, F + 2, 1.9, 1); glow(222, 226, 110, 60, GOLD, 0.55 * a); mat(236, 246, 34); elders(238, 230, 9, 1, 3.2); glow(238, 232, 76, 25, GOLD, 0.95 * a); care(164, 234, 236, 224, a, now, 24, 4, 1, 1.7); low(162, 252, a, 20); who(162, 236, 9, now, { gold: a }); g.restore(); });
      if (z > 0.02) dim(z, () => { for (let y = 120; y < 296; y += 9) seg(200, y, 200, y + 4, PALE, 0.7, 1.3); mound(318, F + 26, 0.98); gone(318, F - 42, 8.4, 0.95, 3.6); tree(376, F + 6, 1.1, now); glow(290, 226, 80, 50, ORA, 0.4 * b); bowl(270, 256, 8); steam(270, 238, now, 0.8, 16); for (let n = 0; n < 4; n++) flow(bez(240, 236, 254 + n * 6, 176 - n * 14, 304 + n * 9, F - 38, 24), b, now, 0.95 - n * 0.14, 1.6, HEMPLINE); linen(296, 276, 1); low(238, 257, 1, 18); who(238 + sob(now), 242, 8.4, now, { gold: 0.8 }); tears(238, 242, now); });
    },

    root({ s, now }) {
      const F = 172, a = ramp(s, 0.2, 2.8), b = ramp(s, 2.4, 5), c = ramp(s, 4.6, 7.4); sky(1); hills(F, L, R, 1); g.fillStyle = SOIL; g.fillRect(L, F, R - L, 500); glow(200, 230, 260, 80, GOLD, 0.5 * a); seg(L, F, R, F, WOODLINE, 0.95, 1.7); for (let n = 0; n < 150; n++) { ell(L + RND[n] * (R - L), F + 8 + RND[n + 200] * 110, 1.4 + RND[n + 400] * 2, 1.1 + RND[n + 400]); ink(WOODLINE, 0.3, 0.8); } for (const [x, q] of TREES) tree(x, F + 2, q, now);
      // 第一章说孝是德行的根：根全亮了，树长满了；左半圈是活着的日子，右半圈是去世以后，合成完整的一圈
      for (let n = -5; n <= 5; n++) { const P = bez(200 + n * 2, F - 2, 200 + n * 13, F + 18, 200 + n * 25, F + 88 - Math.abs(n) * 9, 26); path(part(P, a)); ink(GOLD, 0.95, 3.4 - Math.abs(n) * 0.4); for (const e of [-1, 1]) { const [x, y] = P[15]; path(part(bez(x, y, x + e * 8, y + 12, x + e * 15 + n * 2, y + 26, 12), cl(a * 2 - 1))); ink(GOLD, 0.8, 1.3); } if (a > 0.95) light(...P[25 - Math.floor(((now * 0.22 + (n + 5) * 0.17) % 1) * 25)], 2, GOLD, 0.95); }
      path([[192, F + 2], [196, 128], [204, 128], [208, F + 2]]); g.closePath(); fill('#4a4a6a'); ink(PALE, 0.95, 1.5); for (const [x, y] of [[164, 104], [236, 104], [180, 84], [220, 84], [200, 76]]) { g.beginPath(); g.moveTo(200, 134); g.quadraticCurveTo(200 + (x - 200) * 0.3, 112, lerp(200, x, b), lerp(134, y, b)); ink(PALE, 0.95 * b, 2.4); } for (let n = 0; n < 130; n++) { const t = RND[n] * TAU, r = Math.sqrt(RND[n + 130]), q = cl(b * 1.6 - RND[n + 260] * 0.6); if (q > 0.02) { ell(200 + Math.cos(t) * r * 56, 92 + Math.sin(t) * r * 34 + Math.sin(now + n) * 0.6, 5.4 * q, 3.8 * q, t); fill(n % 6 ? '#2f6654' : 'rgba(231,191,106,0.95)'); ink(GREEN, 0.75 * q, 0.8); } }
      const arc = (a0, a1, c1) => { g.beginPath(); g.arc(200, 146, 108, a0, a1); ink(c1, 0.22, 9); g.beginPath(); g.arc(200, 146, 108, a0, a1); ink(c1, 0.98, 2.8); }; if (c > 0.02) { const q = cl(c * 2), v = cl(c * 2 - 1); arc(Math.PI / 2, Math.PI / 2 + Math.PI * q, GOLD); if (v > 0.02) arc(-Math.PI / 2, -Math.PI / 2 + Math.PI * v, ORA); const t = v > 0 ? -Math.PI / 2 + Math.PI * v : Math.PI / 2 + Math.PI * q; who(200 + Math.cos(t) * 108, 146 + Math.sin(t) * 108, 7.6, now, { gold: 1 }); elders(92, 146, 6 * ramp(c, 0.25, 0.4), ramp(c, 0.25, 0.4), 3); gone(308, 146, 6.4, ramp(c, 0.75, 0.9), 3); }
    },

    done({ s, now }) {
      const F = 176, k = cl(s / 5.4), end = ramp(s, 5, 7.4); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of TREES) tree(x, F + 3, q, now); 
      // 一条路走到头：家、墓、宗庙，一处一处亮起来；最后把这卷书卷好，系上绳
      const X = lerp(42, 330, k), on = (x) => cl((X - x + 34) / 50); hut(56, F + 4, 1.45, on(56)); mound(194, F + 6, 0.82); gone(194, F - 48, 6.4, on(194), 3.4); at(0, 0, 0, () => { open(334, F + 4, 40, 58, { warm: 0.6 * on(334) }); tablet(326, F - 8, 11, 24, on(334)); tablet(345, F - 8, 10, 19, on(334), MOM); rect(312, F - 8, 44, 3, WOOD, WOODLINE, 0.95, 1); }); for (const x of [56, 194, 334]) glow(x, F - 16, 70, 56, GOLD, 0.5 * on(x)); if (on(56) > 0.5) elders(56, F + 18, 5.4, 1, 3); rect(L, F + 28, R - L, 22, '#26325a', PALE, 0.7, 1.1); steps([[40, F + 40], [X - 12, F + 40]], 1, 1); who(X, F + 34, 9, now, { gold: 0.4 + 0.6 * k }); glow(X, F + 34, 60, 44, GOLD, 0.6 * end);
      { const Y = 221, op = 1 - end, W = 13, n = Math.max(3, Math.round(16 * op)); glow(200, Y + 24, 130, 44, GOLD, 0.45 + 0.3 * end); for (let m = 0; m < n; m++) { const x = 200 - (n * W) / 2 + m * W; rect(x, Y + 3, W - 1.4, 44, '#8a744e', '244,220,170', 0.98, 1); for (let q = 0; q < 4; q++) seg(x + 4, Y + 10 + q * 9, x + 7 + RND[m * 4 + q] * 2, Y + 11 + q * 9, '40,34,40', 0.95, 1.7); } const x = 200 + (n * W) / 2, r = lerp(5, 17, end); rect(x - 2, Y + 3 , r * 1.5, 44, '#6f5c3c', '244,220,170', 1, 1.2); ell(x - 2 + r * 0.75, Y + 3, r * 0.75, r * 0.34); fill('#a08a5e'); ink('244,220,170', 1, 1.2); for (const q of [0.62, 0.3]) { if (r > 7) { ell(x - 2 + r * 0.75, Y + 3, r * 0.75 * q, r * 0.34 * q); ink('90,70,50', 1, 1); } } for (const y of [13, 37]) seg(200 - (n * W) / 2, Y + y, x + r * 1.4 - 2, Y + y, RED, 0.9, 1.6); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
