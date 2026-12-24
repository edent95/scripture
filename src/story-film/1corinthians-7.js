// 《哥林多前书》第 7 章的画面：保罗回答来信问的事：夫妻、独身、各人蒙召时的身份、时候不多了。没有情节，只画他自己举的东西和他说的关系。
// 光色同第 13、5 章：保罗 橙加一圈，主 金；这一章男人 蓝白，女人 淡粉，不信的那一方 淡紫（光弱一些），撒旦 只有红黑的影。物件从第 5 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, RED, ROSE, props } from './1corinthians-5.js';

export const BEATS = [
  { at: '说到你们信上写的事', set: 'letter', dur: 7, p: {} },
  { at: '各有自己的妻子', set: 'street', dur: 7, p: {} },
  { at: '对妻子要尽本分', set: 'oil', dur: 7.5, p: {} },
  { at: '暂时分开', set: 'pray', dur: 8, p: {} },
  { at: '得的恩赐', set: 'gifts', dur: 7, p: {} },
  { at: '没有结婚的人和寡妇', set: 'alone', dur: 6.5, p: {} },
  { at: '欲火中烧', set: 'burn', dur: 7.5, p: {} },
  { at: '妻子不可离开丈夫', set: 'home', dur: 6.5, p: {} },
  { at: '就和丈夫和好', set: 'home', dur: 7.5, p: { back: 1 } },
  { at: '愿意和他一起生活', set: 'mixed', dur: 6.5, p: {} },
  { at: '因着妻子成了圣洁', set: 'mixed', dur: 7, p: { holy: 1 } },
  { at: '就让他离开吧', set: 'mixed', dur: 7, p: { go: 1 } },
  { at: '能不能救你的丈夫', set: 'after', dur: 7, p: {} },
  { at: '照上帝召他时的情形', set: 'call', dur: 7.5, p: {} },
  { at: '要紧的是遵守', set: 'mark', dur: 7, p: {} },
  { at: '是奴隶吗', set: 'fetter', dur: 7.5, p: {} },
  { at: '主所释放的自由人', set: 'bonds', dur: 7, p: {} },
  { at: '不要作人的奴隶', set: 'post', dur: 7.5, p: {} },
  { at: '眼前的艰难', set: 'storm', dur: 7, p: {} },
  { at: '有妻子拴着吗', set: 'tied', dur: 7, p: {} },
  { at: '肉身要受苦难', set: 'climb', dur: 7.5, p: {} },
  { at: '时候不多了', set: 'clock', dur: 7.5, p: {} },
  { at: '哭泣的要像不哭泣', set: 'loose', dur: 8, p: {} },
  { at: '样子正在过去', set: 'pass', dur: 8, p: {} },
  { at: '挂虑主的事，想着', set: 'care', dur: 6, p: {} },
  { at: '他就分了心', set: 'care', dur: 7, p: { split: 1 } },
  { at: '没有丈夫的女人和童女', set: 'women', dur: 7, p: {} },
  { at: '不是要拿绳套', set: 'noose', dur: 7.5, p: {} },
  { at: '让他们结婚好了', set: 'wedding', dur: 7.5, p: {} },
  { at: '他心里坚定', set: 'firm', dur: 7, p: {} },
  { at: '丈夫活着的时候', set: 'widow', dur: 7.5, p: {} },
  { at: '更有福', set: 'widow', dur: 7, p: { stay: 1 } },
];
const START = { letter: { x: 0 }, street: { x: 0 }, oil: { x: 0 }, pray: { x: 0 }, gifts: { x: 0 }, alone: { x: 0 }, burn: { x: 0 }, home: { back: 0 }, mixed: { holy: 0, go: 0 }, after: { x: 0 }, call: { x: 0 }, mark: { x: 0 }, fetter: { x: 0 }, bonds: { x: 0 }, post: { x: 0 }, storm: { x: 0 }, tied: { x: 0 }, climb: { x: 0 }, clock: { x: 0 }, loose: { x: 0 }, pass: { x: 0 }, care: { split: 0 }, women: { x: 0 }, noose: { x: 0 }, wedding: { x: 0 }, firm: { x: 0 }, widow: { stay: 0 } };

const LILAC = '178,160,226', IRON = '150,166,206';
const SIDE = [[-300, 40, 46], [-236, 52, 62], [-176, 36, 40], [470, 44, 52], [530, 36, 40], [592, 56, 66], [660, 42, 48]];
const GUST = (() => { const q = seeded(17); return Array.from({ length: 46 }, () => [q(), q(), q()]); })();
const GRAIN = (() => { const q = seeded(83); return Array.from({ length: 190 }, () => [q(), q(), q()]); })();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, ship, sky } = K, P = props(K);
  const { box, haze, ground, fade, love, paul, flame, lamp, loaf, scroll, house, room, scale, coin, steps } = P;
  const town = (y, a = 0.4) => { for (const [x, w, h] of SIDE) house(x, y, w, h, a); };
  const land = (H, clear = 0.9, t = true) => { sky(clear); hills(H - 6, L, R, 0.6); ground(H - 4); if (t) town(H); };
  const man = (x, y, r = 8, a = 1) => light(x, y, r, LAMP, a), woman = (x, y, r = 8, a = 1) => light(x, y, r, ROSE, a);
  const shelf = (x, y, w, H) => { box(x - w / 2, y, w, 7, '#4a3428', CLAY, 1, 1.2); for (const d of [-1, 1]) seg(x + d * (w / 2 - 9), y + 7, x + d * (w / 2 - 9), H, CLAY, 0.85, 2.4); };
  /** 从一点往另一点流过去的细光 */
  const flow = (ax, ay, bx, by, lift, now, a, c, n = 9) => { for (let m = 0; m < n; m++) { const t = (now * 0.3 + m / n) % 1; ell(lerp(ax, bx, t), lerp(ay, by, t) - Math.sin(Math.PI * t) * lift, 2, 2); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  /** 松松系着两个人的一条绳 */
  const tie = (ax, ay, bx, by, sag, a = 1, c = CLAY) => fade(a, () => { g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + sag, bx, by); ink(c, 1, 2.6); ink('70,46,34', 0.7, 0.8); });
  /** 一只铁脚镣，open 开了多少 */
  const cuff = (x, y, r, open, c = IRON) => at(x, y, 0, () => { for (const d of [-1, 1]) at(0, r, d * open * 0.7, () => { g.beginPath(); g.arc(0, -r, r, d > 0 ? -Math.PI / 2 : Math.PI / 2, d > 0 ? Math.PI / 2 : Math.PI * 1.5); ink(c, 1, 5); ink('#1a2748', 0, 1); g.beginPath(); g.arc(0, -r, r, d > 0 ? -Math.PI / 2 : Math.PI / 2, d > 0 ? Math.PI / 2 : Math.PI * 1.5); ink('30,42,74', 1, 1.6); }); ell(0, r, 3.4, 3.4); fill(`rgba(${c},1)`); });
  const links = (pts, c = IRON) => pts.forEach(([x, y, r], n) => { ell(x, y, 6.4, n % 2 ? 2 : 4, r); ink(c, 1, 2); });
  const wall = (x, y, w, h) => { box(x, y - h, w, h, '#1b2440', PALE, 0.85, 1.2); for (let r = 0; r * 9 < h - 8; r++) for (let q = 5 + (r % 2) * 9; q < w - 8; q += 18) seg(x + q, y - h + 8 + r * 9, x + q + 8, y - h + 8 + r * 9, PALE, 0.22, 0.7); };

  return {
    // 他们的来信摊在保罗桌上；信里问的：男人和女人，隔开着
    letter({ s, now }) {
      const H = 218; sky(0.6); hills(H - 6, L, R, 0.4); ground(H); const k = ramp(s, 0, 2); haze(330, 180, 150, 0.4, '244,176,96'); scroll(186, 138, 176, 140, k, 1); lamp(336, H + 8, 1.1, now); paul(336, 120, 10); jar(286, H + 16, 22, 0.9);
      const a = ramp(s, 2, 5), d = lerp(18, 128, a); fade(ramp(s, 1.6, 2.8), () => { man(186 - d, 234, 8); woman(186 + d * 0.7, 234, 8); for (let n = 0; n < 7; n++) seg(186 - 20 + n * 6, 232, 186 - 18 + n * 6, 236, PALE, 0.4 * a, 1); }); jar(-70, H + 16, 54, 0.8); jar(476, H + 14, 50, 0.8);
    },
    // 夜里一条街，一家一家亮起来，每一家都是两点光
    street({ s }) {
      const H = 232; sky(1); hills(H - 30, L, R, 0.7); ground(H - 6);
      [[-330, 74, 70, 6], [-240, 80, 92, 4], [-150, 78, 74, 2], [-62, 74, 88, 1.4], [36, 84, 96, 0.2], [134, 88, 78, 1.2], [234, 86, 104, 2.2], [336, 92, 84, 3.2], [436, 80, 96, 2.6], [526, 74, 76, 3.6], [614, 84, 92, 4.4], [708, 76, 80, 5]].forEach(([x, w, h, t]) => { const k = ramp(s, t * 0.9, t * 0.9 + 1.5); wall(x - w / 2, H, w, h); seg(x - w / 2 - 3, H - h, x + w / 2 + 3, H - h, CLAY, 0.9, 2.4); box(x - 21, H - 46, 42, 46, '#0a0e1c', PALE, 0.8, 1.1); haze(x, H - 20, 46, 0.9 * k, '244,176,96'); box(x + w * 0.24, H - h + 14, 11, 12, `rgba(244,186,104,${0.15 + 0.7 * k})`, PALE, 0.6, 0.8); man(x - 9, H - 12, 5.6, k); woman(x + 9, H - 12, 5.6, k); });
    },
    // 两盏灯互相添油：各人有的，是给对方的
    oil({ s, now }) {
      const H = 226; sky(0.6); hills(H - 6, L, R, 0.5); ground(H - 4); town(H, 0.3); room(40, 360, 54, H, 0, 0.5); shelf(200, 186, 260, H);
      const k = ramp(s, 0.8, 3.6), l = lerp(0.45, 1, k); lamp(126, 186, 1.5, now, LAMP, l); at(274, 0, 0, () => { g.scale(-1, 1); lamp(0, 186, 1.5, now + 1, ROSE, l); });
      // 两只小油瓶，倒向对面那盏
      const pour = (x, d, c, t0) => { const t = ramp(s, t0, t0 + 1.2); at(x, lerp(182, 124, t), d * 1.95 * t, () => { jar(0, 12, 28, 1); }); if (t > 0.95) { const ex = x + d * 14; for (let n = 0; n < 7; n++) { const u = (now * 0.9 + n / 7) % 1; ell(ex + d * 5 * u, lerp(130, 168, u), 1.7, 2.8); fill(`rgba(${c},0.95)`); } } }; pour(186 - 34, -1, ROSE, 0.6); pour(214 + 34, 1, LAMP, 1.6);
      man(70, 214, 8); woman(330, 214, 8);
    },
    // 说好了暂时分开，各自祷告；之后又回到一处。红黑的影在门外打转
    pray({ s, now }) {
      const H = 234; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4); town(H, 0.3); room(44, 356, 62, H, 1, 0.7); const out = ramp(s, 0.2, 1.8), inn = ramp(s, 5, 7.2), d = lerp(14, 98, out * (1 - inn)), up = out * (1 - inn);
      lamp(208, 128, 1, now); box(176, 128, 58, 5, '#4a3428', CLAY, 1, 1); for (const x of [200 - d, 200 + d]) { for (let n = 0; n < 12; n++) { const t = (now * 0.16 + n / 12) % 1; ell(x + Math.sin(t * 9 + n) * 5, 206 - t * 124, 1.7, 1.7); fill(`rgba(${GOLD},${up * 0.95 * Math.sin(Math.PI * t)})`); } ell(x, 226, 15, 4); ink(GOLD, 0.7 * up, 1.1); } haze(200, 214, 62, 0.8 * inn, '244,176,96'); man(200 - d * lerp(1, 0.7, inn), 216 - 9 * inn, 8.5); woman(200 + d * lerp(1, 0.7, inn), 216 + 6 * inn, 8.5);
      const a = lerp(1, 0.35, inn), x = 380 + inn * 60; haze(x, 206, 46, 1.2 * a, '10,2,6'); for (let n = 0; n < 6; n++) { const pts = []; for (let m = 0; m <= 16; m++) { const q = n + now * 0.7 + m * 0.14; pts.push([x + Math.cos(q) * (5 + n * 2.6), 204 + Math.sin(q) * (5 + n * 2.4)]); } path(pts); ink(RED, 0.7 * a, 1.2); }
    },
    // 上面给下来的各不一样：一个人得一盏单嘴的灯，两个人得一盏双嘴的灯
    gifts({ s, now }) {
      land(226, 1); haze(200, -30, 190, 0.9, FAIR); const one = (x, t, z, two) => { const k = ramp(s, t, t + 2.6), y = lerp(-20, 178, k); for (let n = 1; n < 9; n++) { ell(x, y - 24 - n * 10, 1.4, 3); fill(`rgba(${FAIR},${(0.6 - n * 0.06) * (1 - 0.7 * k)})`); } if (two) at(x, 0, 0, () => { lamp(0, y, z, now, '244,176,96', lerp(0.4, 1, k)); flame(24 * z, y - 10 * z, 22 * z * lerp(0.4, 1, k), 4.4 * z, now * 5 + 2, '244,176,96', 0.95); haze(24 * z, y - 18 * z, 60 * z, 0.6 * k, '244,176,96'); }); else lamp(x, y, z, now, '244,176,96', lerp(0.4, 1, k)); };
      shelf(104, 178, 84, 232); shelf(292, 178, 104, 232); one(108, 0.4, 1.35); one(292, 1.8, 1.35, true); man(104, 214, 8.5); man(280, 214, 8.5); woman(304, 214, 8.5); paul(40, 210, 9);
    },
    // 一个人住的：保罗自己，没结婚的，寡妇（搭着一块深色的布），各守一盏稳稳的灯
    alone({ s, now }) {
      land(226, 0.9); [[78, 0], [200, 1], [322, 2]].forEach(([x, n]) => { const k = ramp(s, 0.3 + n * 1.1, 1.7 + n * 1.1); wall(x - 48, 226, 96, 124); box(x - 30, 146, 60, 80, '#0a0e1c', CLAY, 0.9, 1.3); seg(x - 52, 102, x + 52, 102, CLAY, 1, 3); haze(x, 190, 60, 0.7 * k, '244,176,96'); shelf(x, 182, 50, 226); lamp(x + 4, 182, 0.85, now + n, '244,176,96', 0.35 + 0.65 * k); if (n === 0) paul(x, 212, 8); else if (n === 1) man(x, 212, 8); else { woman(x, 212, 8); g.beginPath(); g.moveTo(x + 31, 112); g.lineTo(x + 45, 112); g.lineTo(x + 47, 172); g.quadraticCurveTo(x + 38, 178, x + 29, 172); g.closePath(); fill('#080b16'); ink(LILAC, 0.9, 1.2); for (const q of [35, 40]) seg(x + q, 116, x + q, 172, LILAC, 0.4, 0.8); } });
    },
    // 火裹着他烧；进了那间有人同住的屋，火就下去了
    burn({ s, now }) {
      const H = 232; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4); room(196, 372, 74, H, -1, lerp(0.3, 0.9, ramp(s, 4.6, 6.6))); lamp(330, 140, 0.9, now); box(300, 140, 54, 5, '#4a3428', CLAY, 1, 1);
      const k = ramp(s, 2.8, 5.8), x = lerp(92, 272, k), f = 1 - ramp(s, 3.8, 6); haze(x, 196, 110, 0.75 * f, '238,110,60'); for (let n = 0; n < 9; n++) { const o = (n - 4) * 9; flame(x + o, 232, (104 - Math.abs(n - 4) * 15) * f * (0.86 + 0.14 * Math.sin(now * 5 + n * 2)), 10, now * 5 + n * 1.9, '226,96,60', 0.55); } for (let n = 0; n < 5; n++) flame(x + (n - 2) * 10, 232, (62 - Math.abs(n - 2) * 12) * f, 8, now * 6 + n, '248,190,100', 0.6); steps(100, 238, 262, 238, 8, k); haze(284, 212, 62, 0.8 * (1 - f), '244,176,96'); man(x, 214 - 9 * (1 - f), 9); woman(lerp(292, 306, f), 214 + 7 * (1 - f), 8.5);
    },
    // 夫妻同在一屋，主的金光在上；离开了的，再走回来
    home({ s, now, B }) {
      const H = 234; sky(0.9); hills(H - 6, L, R, 0.6); ground(H - 4); for (const [x, w, h] of SIDE) if (x < 0 || x > 520) house(x, H, w, h, 0.4); room(40, 246, 66, H, 1, 0.8); lamp(84, 136, 0.9, now); box(58, 136, 48, 5, '#4a3428', CLAY, 1, 1); const bk = !!B.p.back;
      if (!bk) { const go = ramp(s, 0.6, 2.2) * (1 - ramp(s, 2.8, 4.8)), x = lerp(166, 224, go); tie(134, 208, x - 8, 220, 10); man(126, 206, 9); woman(x, 221, 9); haze(146, 100, 80, 0.8); love(146, 104, 10, now); flow(146, 116, 146, 204, 0, now, 0.8, GOLD, 5); return; }
      const k = ramp(s, 2, 6.2), x = lerp(356, 152, k); steps(262, 226, 350, 232, 5, 1, ROSE); if (k > 0) steps(346, 246, 166, 240, 10, k, ROSE); moon(330, 52, 1); haze(138, 214, 62, 0.9 * ramp(k, 0.8, 1), '244,176,96'); man(126, 206, 9); woman(x - 4 * k, lerp(224, 221, k), 9);
    },
    // 一个信，一个不信（淡紫）：愿意同住，就同住；光从这一个传到那一个，也到孩子；要走的，让他走
    mixed({ s, now, p, B }) {
      const H = 236, go = B.p.go ? ramp(s, 1, 5.4) : 0, h = p.holy * (1 - p.go); sky(0.9); hills(H - 6, L, R, 0.6); ground(H - 4); town(H, 0.3); room(44, 300, 62, H, 1, lerp(0.8, 0.6, go)); ell(166, 206, 52, 13); fill('#4a3428'); ink(CLAY, 1, 1.4); seg(130, 214, 126, H, CLAY, 0.9, 2.6); seg(202, 214, 206, H, CLAY, 0.9, 2.6); loaf(152, 206, 1.3); loaf(178, 207, 1.3); jar(166, 202, 22, 1); lamp(90, 124, 0.85, now); box(66, 124, 46, 5, '#4a3428', CLAY, 1, 1);
      const come = B.p.holy || B.p.go ? 1 : ramp(s, 0.4, 4.4), x = lerp(lerp(336, 244, come), 368, go), y = lerp(lerp(222, 196, come), 220, go); if (come < 1) steps(346, 230, 256, 226, 6, come, LILAC); haze(90, 196, 60, 0.5 + 0.4 * h, LAMP); man(90, 196, 10); light(x, y, 9, LILAC, 0.8); if (h > 0.01) { haze(244, 196, 60, 0.7 * h); ring(244, 196, 15, GOLD, h, 1.6); flow(100, 190, 236, 190, 44, now, h, GOLD, 13); }
      for (const [cx, cy, n] of [[140, 230, 0], [166, 234, 1], [190, 229, 2]]) { const a = Math.max(p.holy, 0); light(cx, cy, 4.6, h > 0.5 ? GOLD : FAIR, 0.9 * a); if (h > 0.01) ring(cx, cy, 8, GOLD, 0.8 * h * ramp(s, 2 + n * 0.5, 3.4 + n * 0.5), 1); }
      if (go > 0) { steps(256, 226, 360, 230, 6, go, LILAC); g.beginPath(); g.moveTo(102, 202); g.bezierCurveTo(130, 224, 190, 246, lerp(236, 250, go), lerp(200, 240, go)); ink(CLAY, 1, 2.4); if (B.p.go) moon(346, 50, 1); }
    },
    // 走了的那一个在远处的黑里；留下的在门口点着灯，不知道他会不会回头
    after({ s, now }) {
      const H = 228; sky(1); hills(H - 6, L, R, 0.7); ground(H - 4); house(66, H + 2, 116, 120, 0.8); box(40, 158, 40, 72, '#0a0e1c', CLAY, 1, 1.3); haze(60, 200, 50, 0.8, '244,176,96'); shelf(158, 200, 50, H + 4); const k = ramp(s, 0.6, 4); lamp(164, 200, 1.1, now, '244,176,96', 1); haze(138, 184, lerp(60, 220, k), 0.5, '244,176,96'); woman(84, 214, 9.5);
      const x = 338 + Math.sin(now * 0.45) * 9; steps(110, 240, x - 14, 212, 13, 1, LILAC); light(x, 204, 7, LILAC, 0.75 + 0.15 * Math.sin(now * 0.9)); for (let n = 0; n < 11; n++) { const t = (n + 0.5) / 11, a = cl(k * 13 - n) * (1 - t) ** 0.7; ell(lerp(142, x, t), lerp(172, 200, t) - Math.sin(Math.PI * t) * 26, 2.2, 2.2); fill(`rgba(${GOLD},${a})`); } palm(420, 226, 60); palm(270, 214, 40, 0.5);
    },
    // 上面的声音落到各人在的地方：织布的、打鱼的、种地的、做陶的，各在原处亮起来
    call({ s, now }) {
      const H = 220; sky(1); hills(H - 8, L, R, 0.7); ground(H - 6); haze(200, -20, 200, 0.9);
      const X = [52, 150, 250, 350], a = (n) => ramp(s, 0.8 + n * 1.1, 2.2 + n * 1.1); X.forEach((x, n) => { for (let m = 0; m < 15; m++) { const t = (now * 0.1 + m / 15) % 1; if (t > a(n)) continue; ell(lerp(200 + (n - 1.5) * 16, x, t ** 1.3), lerp(-14, 114 + (n % 2) * 6, t), 1.9, 1.9); fill(`rgba(${GOLD},${0.35 + 0.65 * t})`); } }); // 一人一条光点，从上面落下来
      // 织机
      for (const d of [-26, 26]) seg(52 + d, 150, 52 + d, 230, CLAY, 1, 3); seg(20, 152, 84, 152, CLAY, 1, 3.4); for (let n = 0; n < 9; n++) { seg(32 + n * 5, 154, 32 + n * 5, 212, LAMP, 0.7, 0.9); ell(32 + n * 5, 215, 2.2, 3); fill(`rgba(${CLAY},0.9)`); } for (let n = 0; n < 7; n++) seg(31, 157 + n * 4, 73, 157 + n * 4, ROSE, 0.9, 2.4);
      // 晾着的渔网
      for (const d of [-32, 32]) seg(150 + d, 160, 150 + d, 230, CLAY, 1, 2.6); const nt = (u, v) => [118 + u * 64, 164 + Math.sin(Math.PI * u) * 12 + v * 42]; for (let n = 0; n <= 8; n++) { path([0, 0.25, 0.5, 0.75, 1].map((v) => nt(cl(n / 8 + (n % 2 ? v : -v) * 0.18), v))); ink(LAMP, 0.7, 0.8); } for (let v = 0; v <= 4; v++) { path([0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => nt(u, v / 4))); ink(LAMP, 0.75, 0.8); }
      // 木犁和一垄垄的地
      for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(214, 226 + n * 7); g.quadraticCurveTo(250, 220 + n * 7, 290, 226 + n * 7); ink(CLAY, 0.6, 1.2); } path([[222, 176], [240, 212], [262, 222]]); ink(CLAY, 1, 4); path([[240, 212], [296, 186]]); ink(CLAY, 1, 3.4); path([[256, 216], [274, 226], [252, 226]]); g.closePath(); fill('#4a5478'); ink(LAMP, 1, 1.2);
      // 陶匠的罐
      jar(328, 230, 40, 1); jar(356, 232, 54, 1); jar(384, 228, 34, 1);
      X.forEach((x, n) => { const y = 136 + (n % 2) * 6, k = a(n); haze(x, y, 60, 0.7 * k); n % 2 ? man(x, y, 9, lerp(0.4, 1, k)) : woman(x, y, 9, lerp(0.4, 1, k)); ring(x, y, 15, GOLD, k, 1.5); });
    },
    // 有记号的、没有记号的，天平上一样轻重；亮的是刻着诫命的那块泥板
    mark({ s, now }) {
      const H = 240; land(H, 0.8); const k = ramp(s, 0.2, 2.4), q = ramp(s, 2.8, 5.2), [a, b] = scale(200, 58, 182, Math.sin(now * 1.4) * 0.02 + 0.16 * (1 - k) * Math.cos(s * 3), 0.98); man(a[0], a[1] - 9, 8.5, lerp(1, 0.55, q)); ring(a[0], a[1] - 9, 13, CLAY, 0.9, 2); man(b[0], b[1] - 9, 8.5, lerp(1, 0.55, q));
      haze(200, 214, 130, 0.9 * q); for (const d of [-1, 1]) { const x0 = 200 + (d < 0 ? -62 : 16); path([[x0 + 1, d < 0 ? 191 : 188], [x0 + 45, d < 0 ? 188 : 192], [x0 + 48, 250], [x0 - 2, 250]]); g.closePath(); fill('#5b4334'); ink(q > 0.5 ? GOLD : CLAY, 1, 1.8); for (let n = 0; n < 5; n++) for (let m = 0; m < 4; m++) { const x = 200 + (d < 0 ? -55 : 23) + m * 9, y = 204 + n * 9; if ((n * 3 + m) % 5 === 4) continue; path([[x, y], [x + 5, y + 1.6], [x + 1, y + 3]]); ink(q > 0.5 ? FAIR : CLAY, lerp(0.6, 1, q), 1.2); } }
    },
    // 脚镣锁着；能得自由的时候，镣开了，门也开着
    fetter({ s, now }) {
      const H = 230, k = ramp(s, 3, 5.2), go = ramp(s, 4.6, 7); sky(0.8); hills(H - 6, L, R, 0.6); ground(H - 4); wall(L, H, 660, 170); seg(L, 60, 240, 60, CLAY, 1, 3); box(238, 60, 12, 170, '#26304f', PALE, 0.9, 1.2); box(168, 122, 54, 108, k > 0.05 ? '#1c2c50' : '#0a0e1c', CLAY, 1, 1.6); haze(195, 176, 60, 0.8 * k, FAIR); at(168, 0, 0, () => { const w = lerp(54, 15, k); box(0, 122, w, 108, '#4a3428', CLAY, 1, 1.4); for (let n = 1; n < 4; n++) seg((w * n) / 4, 124, (w * n) / 4, 228, CLAY, 0.5, 0.9); for (const y of [142, 208]) seg(2, y, w - 2, y, IRON, 0.95, 2.6); });
      ell(34, 176, 8, 8); ink(IRON, 1, 3); links(Array.from({ length: 9 }, (_, n) => [44 + n * 8, 184 + Math.sin((n / 8) * Math.PI) * lerp(26, 44, k) + n * lerp(2.4, 5, k), n % 2 ? 0.3 : 0.7])); cuff(lerp(118, 122, k), lerp(198, 222, k), 15, k); const x = lerp(118, 296, go), y = lerp(198, 206, go); if (go > 0) steps(140, 240, 286, 240, 7, go); haze(x, y, 70, 0.4 + 0.3 * go, LAMP); man(x, y, 9.5, lerp(0.7, 1, k)); if (go > 0.8) moon(336, 60, (go - 0.8) * 5);
    },
    // 左边：作奴隶的，镣落了，主放了他；右边：本来自由的，如今有一条金绳系在主那里
    bonds({ s, now }) {
      const H = 230; land(H, 1); const k = ramp(s, 0.8, 3), m = ramp(s, 3, 5.6); haze(200, 70, 150, 0.8); love(200, 70, 16, now); cuff(74, lerp(178, 226, k), 14, k); links(Array.from({ length: 6 }, (_, n) => [92 + n * 9, lerp(180, 236, k) + (n % 2) * 2, 0.2]), IRON); const y = lerp(178, 156, k); haze(74, y, 60, 0.6 * k, LAMP); man(74, y, 10, lerp(0.6, 1, k)); ring(74, y, 17, GOLD, k, 1.6); flow(186, 78, 86, y - 8, 14, now, k, GOLD, 9);
      man(326, 170, 10); g.beginPath(); for (let n = 0; n <= 30 * m; n++) { const t = n / 30; g.lineTo(lerp(214, 314, t), lerp(80, 164, t) + Math.sin(Math.PI * t) * 22); } ink(GOLD, 0.3, 7); ink(GOLD, 1, 2.6); if (m > 0.95) for (const q of [-4, 3]) { ell(326, 170 + q, 14, 4.6); ink(GOLD, 1, 2); }
    },
    // 重价已经付了：钱在桌上，拴在木桩上的绳断开，他不再归人
    post({ s, now }) {
      const H = 230; land(H, 0.9); shelf(86, 188, 128, H + 4); const n0 = Math.floor(ramp(s, 0.2, 2.8) * 24); for (let n = 0; n < n0; n++) { const c = n % 6, r = Math.floor(n / 6); coin(42 + c * 17 + (r % 2) * 4, 186 - r * 5, 1.5, n % 3 ? LAMP : GOLD); } haze(86, 176, 70, 0.6 * ramp(s, 1.4, 3)); const cut = ramp(s, 3.4, 4.6), up = ramp(s, 4.4, 7); box(306, 130, 14, 104, '#4a3428', CLAY, 1, 1.5); for (const y of [150, 156, 162]) seg(304, y, 322, y - 2, CLAY, 1, 2.6); const x = lerp(228, 206, up), y = lerp(196, 118, up);
      if (cut <= 0) { g.beginPath(); g.moveTo(306, 158); g.quadraticCurveTo(268, 196, 240, 196); ink(CLAY, 1, 3); for (const q of [-4, 4]) { ell(228, 196 + q, 13, 4.4); ink(CLAY, 1, 2.6); } } else { g.beginPath(); g.moveTo(306, 158); g.quadraticCurveTo(300, 200, lerp(268, 292, cut), lerp(190, 232, cut)); ink(CLAY, 1, 3); g.beginPath(); g.moveTo(206, lerp(196, 238, cut)); g.quadraticCurveTo(228, lerp(204, 246, cut), 256, lerp(190, 236, cut)); ink(CLAY, 1, 3); }
      haze(x, y, lerp(40, 100, up), 0.6, LAMP); man(x, y, 10); ring(x, y, 17, GOLD, up, 1.6); love(206, 44, 12, now, ramp(s, 4, 6)); flow(206, 54, x, y - 14, 0, now, up, GOLD, 5);
    },
    // 大风刮着，树都弯了；各人守在自己的屋里不动
    storm({ s, now }) {
      const H = 228, k = ramp(s, 0, 2); sky(0.4); hills(H - 6, L, R, 0.5); ground(H - 4); for (const [q, v, z] of GUST) { const t = (now * (0.3 + z * 0.2) + q) % 1, y = v * 226, x = 640 - t * 900, pts = []; for (let m = 0; m <= 10; m++) pts.push([x + m * (5 + z * 5), y + Math.sin(m * 0.5 + now * 3 + q * 9) * 4]); path(pts); ink(PALE, 0.65 * k * Math.sin(Math.PI * t), 1 + z); }
      for (const [x, h] of [[24, 70], [214, 84], [386, 74], [-90, 76], [476, 82]]) at(x, H + 2, -0.34 * k - Math.sin(now * 3 + x) * 0.05, () => palm(0, 0, h, 0.85));
      [[96, 86, 80, 0], [296, 92, 88, 1], [-180, 80, 70, 2], [580, 84, 76, 3]].forEach(([x, w, h, n]) => { wall(x - w / 2, H + 2, w, h); seg(x - w / 2 - 4, H + 2 - h, x + w / 2 + 4, H + 2 - h, CLAY, 1, 3); box(x - 24, H - 52, 48, 54, '#0a0e1c', CLAY, 0.9, 1.3); haze(x, H - 18, 52, 0.95, '244,176,96'); if (n % 2) { man(x - 10, H - 14, 7); woman(x + 10, H - 14, 7); } else woman(x, H - 14, 7); });
    },
    // 有绳系着的一对，不去解；没有绳的一个，不去找
    tied({ s, now }) {
      const H = 226; land(H, 1); moon(200, 40, 1); g.beginPath(); g.moveTo(40, 236); g.quadraticCurveTo(200, 206, 360, 236); ink(PALE, 0.4, 1); const k = ramp(s, 0.4, 2); const kn = 90 + Math.sin(now * 0.8) * 2; tie(60, 184, 122, 184, 34, 1, GOLD); for (const d of [-1, 1]) { ell(kn + 1 + d * 6, 201, 6, 4, d * 0.4); ink(GOLD, 1, 2.2); } ell(kn + 1, 202, 3, 3); fill(`rgba(${GOLD},1)`); man(54, 182, 10); woman(128, 182, 10); haze(91, 186, 80, 0.4 * k);
      const c = ramp(s, 2.6, 4.4); man(310, 182, 10); haze(310, 182, 60, 0.6 * c, LAMP); shelf(346, 206, 46, 232); lamp(350, 206, 0.85, now, '244,176,96', 0.3 + 0.7 * c); ring(310, 182, 24, LAMP, 0.4 * c, 1);
    },
    // 成了家的两个，扛着重担走上坡路
    climb({ s, now }) {
      const H = 236; sky(0.7); hills(H - 40, L, R, 0.5); const gy = (x) => 246 - cl((x + 20) / 440) * 104 + Math.sin(x * 0.09) * 3; const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, x < 420 ? gy(x) : gy(420) + 0]); path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#16213f'); path(pts); ink(PALE, 0.95, 1.5); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * n * 3.2])); ink(PALE, 0.2, 0.7); } for (let n = 0; n < 13; n++) { const x = 20 + n * 31, y = gy(x) + 8 + (n * 7) % 16; ell(x, y, 5 + (n % 3) * 2, 3.4); fill('#33446f'); ink(PALE, 0.85, 1); }
      const k = cl(s / 7.2), x = lerp(70, 268, k), b = Math.abs(Math.sin(now * 2.6)) * 2.4, load = (X, c, n) => { const y = gy(X) - 11 - b * (n ? 1 : 0.6); at(X, y - 12, -0.23, () => { bale(0, 0, 38, 26, 1); if (n) jar(3, -26, 22, 1); else bale(-2, -26, 28, 17, 1); }); light(X, y, 9, c, 1); }; load(x, LAMP, 0); load(x + 56, ROSE, 1); tie(x + 9, gy(x) - 9, x + 48, gy(x + 56) - 9, 14, 1, GOLD); for (let n = 0; n < 4; n++) { const t = (now * 0.6 + n / 4) % 1; ell(x + (n % 2) * 56 - 6, gy(x) - 16 + t * 14 - (n % 2) * 12, 1.2, 2); fill(`rgba(${LAMP},${0.8 * Math.sin(Math.PI * t)})`); }
    },
    // 滴水计时的陶罐：上面的水快滴完了
    clock({ s, now }) {
      const H = 240; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4); town(H, 0.3); const k = ramp(s, 0.2, 7), pot = (y, w, h, lv) => { const shape = () => { g.beginPath(); g.moveTo(200 - w, y - h); g.quadraticCurveTo(200 - w * 0.92, y - 6, 200 - w * 0.62, y); g.lineTo(200 + w * 0.62, y); g.quadraticCurveTo(200 + w * 0.92, y - 6, 200 + w, y - h); g.closePath(); }; shape(); fill('#2a2230'); g.save(); shape(); g.clip(); g.fillStyle = 'rgba(92,142,214,0.85)'; g.fillRect(200 - w, y - h * lv, w * 2, h); seg(200 - w, y - h * lv, 200 + w, y - h * lv, LAMP, 1, 1.6); g.restore(); shape(); ink(CLAY, 1, 2.4); seg(200 - w - 5, y - h, 200 + w + 5, y - h, CLAY, 1, 4); };
      box(112, 122, 176, 9, '#4a3428', CLAY, 1, 1.3); for (const x of [122, 270]) box(x, 131, 9, 111, '#4a3428', CLAY, 1, 1.2); pot(122, 62, 84, lerp(0.8, 0.09, k)); g.beginPath(); g.moveTo(194, 122); g.lineTo(197, 138); g.lineTo(203, 138); g.lineTo(206, 122); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.2); pot(240, 50, 60, lerp(0.14, 0.82, k)); for (let n = 0; n < 4; n++) { const t = (now * 1.1 + n / 4) % 1; ell(200, lerp(140, 238 - 60 * lerp(0.14, 0.82, k), t * t), 1.9, 3.4); fill(`rgba(${LAMP},0.95)`); } lamp(66, 246, 0.9, now); man(340, 226, 7); woman(362, 232, 7);
    },
    // 四样东西：成对的灯、眼泪、笛子、买来的货；人都松开了手，不抓着
    loose({ s, now }) {
      const H = 224; land(H, 0.9); const X = [54, 150, 250, 348]; X.forEach((x, n) => { const k = ramp(s, 0.6 + n * 1.4, 2.6 + n * 1.4), y = lerp(168, 112, k); shelf(x, 200, 76, H + 8); for (const d of [-1, 1]) { const px = x + d * 10; g.beginPath(); g.moveTo(lerp(px, x + d * 34, k), lerp(y + 6, 198, k)); g.quadraticCurveTo(lerp(px + d * 6, x + d * 38, k), 190, x + d * lerp(16, 30, k), 198); ink(CLAY, 1, 2.2); } haze(x, y, 50, 0.3 + 0.5 * k, LAMP); n % 2 ? woman(x, y, 9) : man(x, y, 9); ring(x, y, 15, GOLD, 0.8 * k, 1.2); });
      lamp(48, 200, 0.62, now, LAMP, 1); lamp(76, 200, 0.62, now + 1, ROSE, 1);
      ell(150, 194, 18, 6); fill('#26365f'); ink(LAMP, 1, 1.4); ell(150, 193, 13, 3.4); fill('rgba(120,160,226,0.95)'); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; g.beginPath(); const y = lerp(150, 190, t); g.moveTo(150, y - 6); g.quadraticCurveTo(154, y, 150, y + 1.6); g.quadraticCurveTo(146, y, 150, y - 6); fill(`rgba(${LAMP},${Math.sin(Math.PI * t)})`); }
      for (const d of [-1, 1]) at(250, 194, d * 0.13, () => { box(-28, -2.6, 56, 5.2, '#8a6a46', CLAY, 1, 1.2, 2); for (let n = 0; n < 5; n++) { ell(-8 + n * 7, 0, 1.2, 1.2); fill('#1a1420'); } });
      bale(338, 200, 26, 20, 1); jar(364, 200, 26, 1);
    },
    // 这世界的样子：一座热闹的城，慢慢化成沙被风带走
    pass({ s, now }) {
      const H = 222, k = ramp(s, 1.2, 7.6); sky(1); dawn(0.35 * (1 - k)); hills(H - 6, L, R, 0.6); ground(H - 4); const C = [[-330, 60, 84], [-250, 70, 110], [-170, 56, 76], [-96, 66, 120], [-20, 60, 90], [50, 70, 128], [128, 62, 92], [204, 76, 148], [286, 66, 104], [360, 64, 126], [436, 70, 92], [512, 60, 116], [590, 72, 84], [670, 62, 104]];
      // 从右往左一格一格散掉
      C.forEach(([x, w, h]) => { const a = 1 - ramp(k, 0.62 - ((x + 330) / 1000) * 0.6, 0.98 - ((x + 330) / 1000) * 0.55); if (a > 0.01) { fade(a, () => { house(x, H + 2, w, h, 1); }); } if (a < 1) { g.save(); g.setLineDash([3, 6]); g.beginPath(); g.rect(x - w / 2, H + 2 - h, w, h); ink(PALE, 0.35 * (1 - a), 1); g.setLineDash([]); g.restore(); } const b = Math.sin(Math.PI * cl(a)); for (let n = 0; n < 26; n++) { const [u, v, z] = GRAIN[(n + Math.abs(x)) % 190]; ell(x - w / 2 + u * w - (1 - a) * (60 + z * 120), H - v * h - (1 - a) * z * 30 + Math.sin(now * 2 + n) * 2, 1.6 + z, 1.2 + z * 0.6); fill(`rgba(${CLAY},${0.9 * Math.max(b, a < 1 ? 0.35 * (1 - a) : 0)})`); } });
      for (const [x, y] of [[70, 238], [130, 246], [210, 240], [290, 248], [340, 238]]) light(x, y, 5, LAMP, 1); love(200, 40, 9, now, ramp(k, 0.6, 1));
    },
    // 没结婚的只望着一处；结了婚的两头牵着，心分成两半
    care({ s, now, p, B }) {
      const H = 228, k = p.split; land(H, 0.9, false); const sw = k * Math.sin(now * 1.3) * 16, X = 176 + sw, Y = 170, up = B.p.split ? 1 : ramp(s, 0.4, 3.6); haze(200, 50, 140, 0.7); love(200, 50, 14, now);
      fade(k, () => { house(346, H + 4, 88, 96, 1); jar(284, H + 10, 34, 1); loaf(262, H + 10, 1.6); loaf(250, H + 6, 1.6); woman(328, 206, 9); g.beginPath(); g.moveTo(X + 10, Y + 4); g.quadraticCurveTo(268, 214, 318, 204); ink(ROSE, 1, 2.2); flow(X + 10, Y + 4, 318, 204, -16, now, 1, ROSE, 6); });
      g.beginPath(); for (let n = 0; n <= 30 * up; n++) { const u = n / 30, v = 1 - u; g.lineTo(v * v * X + 2 * u * v * lerp(188, 170, k) + u * u * 199, v * v * (Y - 10) + 2 * u * v * 112 + u * u * 66); } ink(GOLD, 0.3, 7); ink(GOLD, 1, 2.4); flow(X, Y - 10, 199, 66, 0, now, ramp(up, 0.8, 1), FAIR, 7); haze(X, Y, 60, 0.6, LAMP);
      const d = 7 * k; for (const e of [-1, 1]) { g.save(); g.beginPath(); g.rect(e < 0 ? X - 200 : X, Y - 40, 200, 80); g.clip(); light(X + e * 0.01, Y, 0.1, LAMP, 0.1); ell(X, Y, 11, 11); fill(`rgba(232,240,255,${1 - k})`); g.restore(); if (k > 0) { g.beginPath(); g.arc(X + e * d, Y + e * d * 0.4, 11, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); fill(`rgba(${e < 0 ? '232,240,255' : '240,200,214'},${k})`); } } if (!k) ring(X, Y, 17, LAMP, 0.6 * ramp(s, 1, 3), 1.2);
    },
    // 女人也一样：左边独自一个，只有一条线往上；右边成了家的，好几条线往家里牵
    women({ s, now }) {
      const H = 228; land(H, 0.9, false); haze(130, 44, 120, 0.7); love(130, 44, 13, now); const a = ramp(s, 0.2, 2), b = ramp(s, 2, 5); woman(76, 176, 11); haze(76, 176, 60, 0.6, ROSE); seg(80, 164, lerp(80, 124, a), lerp(164, 60, a), GOLD, 1, 2.6); flow(80, 164, 124, 60, 0, now, a, FAIR, 7); ring(76, 176, 18, GOLD, a, 1.4);
      woman(238, 168, 11); g.beginPath(); g.moveTo(232, 158); g.quadraticCurveTo(200, 90, 142, 54); ink(GOLD, 0.45 * a, 1.3); house(352, 190, 72, 78, 1); shelf(300, 226, 150, 246); jar(250, 226, 26, 1); loaf(284, 226, 1.4); loaf(300, 226, 1.4); lamp(342, 226, 0.75, now); man(340, 172, 8); [[250, 202], [290, 216], [330, 210], [332, 172]].forEach(([x, y], n) => { const q = cl(b * 4 - n); g.beginPath(); g.moveTo(244, 174); g.quadraticCurveTo(lerp(244, x, 0.5) + 6, lerp(174, y, 0.5) - 10, lerp(244, x, q), lerp(174, y, q)); ink(n === 3 ? LAMP : CLAY, q, 1.8); }); jar(-60, 240, 50, 0.8); palm(470, 230, 70);
    },
    // 绳套丢在地上；路是直的，一步一步走到金光那里
    noose({ s, now }) {
      const H = 200; sky(1); hills(H, L, R, 0.7); ground(H); const X = 318, k = ramp(s, 2.6, 7); path([[150, 420], [X - 6, H], [X + 6, H], [292, 420]]); haze(X, 172, 130, 0.9); love(X, 172, 13, now);
      const dn = ramp(s, 0.4, 2.2), y = lerp(96, 236, dn); at(92, y, 0, () => { ell(0, 0, lerp(24, 34, dn), lerp(32, 9, dn)); ink(CLAY, 1, 4); ell(0, 0, lerp(24, 34, dn), lerp(32, 9, dn)); ink('90,60,40', 0.9, 1.1); const e = lerp(32, 9, dn); for (let n = 0; n < 4; n++) seg(lerp(-6, 30, dn), lerp(-e - 4 - n * 5, -4 + n * 3, dn), lerp(6, 40, dn), lerp(-e - 6 - n * 5, -6 + n * 3, dn), CLAY, 1, 3); g.beginPath(); g.moveTo(lerp(0, 38, dn), lerp(-e - 22, 2, dn)); g.quadraticCurveTo(lerp(4, 70, dn), lerp(-90, -8, dn), lerp(0, 96, dn), lerp(-150, 8, dn)); ink(CLAY, 1, 4); });
      const x = lerp(186, X - 26, k), Y = lerp(232, 186, k); steps(150, 246, X - 34, 194, 11, 1); for (let n = 0; n < 5; n++) seg(lerp(160, X, n / 5), lerp(240, 188, n / 5), lerp(160, X, (n + 0.6) / 5), lerp(240, 188, (n + 0.6) / 5), GOLD, 0.35, 1.2); haze(x, Y, 50, 0.6, LAMP); man(x, Y, lerp(10, 7, k));
    },
    // 迎亲：一路提着灯，把新娘送到挂了花环的门口
    wedding({ s, now }) {
      const H = 232; land(H, 1, false); house(322, H, 132, 138, 1); box(286, 142, 56, 90, '#0a0e1c', CLAY, 1, 1.6); haze(314, 200, 70, 0.95, '244,176,96'); g.beginPath(); g.moveTo(276, 134); g.quadraticCurveTo(314, 164, 352, 134); ink('150,200,140', 1, 3); for (let n = 0; n <= 10; n++) { const t = n / 10, x = lerp(276, 352, t), y = 134 + 30 * 2 * t * (1 - t); ell(x, y, 3.6, 3.6); fill(n % 2 ? `rgba(${ROSE},1)` : `rgba(${GOLD},1)`); }
      const k = ramp(s, 0.2, 6.2), x = lerp(28, 284, k); const j = ramp(k, 0.9, 1); haze(316, 206, 74, 0.7 * j, '244,176,96'); man(328, 199, 8.5); woman(x + 20, lerp(210, 218, j), 10.5); for (let n = 0; n < 8; n++) { const X = x - 26 - n * 27, y = 222 + (n % 2) * 14; light(X, y, 5, LAMP, 1); const F = X + 13.5; seg(F, y + 14, F, y - 32, CLAY, 1, 2.2); flame(F, y - 32, 17, 4.4, now * 5 + n, '244,176,96', 1); haze(F, y - 40, 32, 0.8, '244,176,96'); } moon(80, 44, 1);
    },
    // 风再吹，他那盏灯的火不歪；女子照旧守着自己的灯
    firm({ s, now }) {
      const H = 232; land(H, 0.9, false); for (const [q, v, z] of GUST.slice(0, 26)) { const t = (now * (0.24 + z * 0.14) + q) % 1, y = 20 + v * 180, x = 640 - t * 900; seg(x, y, x + 36 + z * 30, y + 2, PALE, 0.45 * Math.sin(Math.PI * t), 1 + z * 0.6); }
      { const b = ramp(s, 0, 2.4); at(204, H + 2, -0.42 * b - Math.sin(now * 3) * 0.06 * b, () => palm(0, 0, 92, 1)); } wall(20, H, 156, 96); wall(232, H, 148, 96); seg(14, 136, 182, 136, CLAY, 1, 3); seg(226, 136, 386, 136, CLAY, 1, 3); box(62, 160, 72, 72, '#0a0e1c', CLAY, 1, 1.3); box(270, 160, 72, 72, '#0a0e1c', CLAY, 1, 1.3); const k = ramp(s, 0.6, 3); haze(98, 98, 110, 0.75 * k); at(130, 134, 0, () => { g.scale(1.6, 1.6); lamp(0, 0, 1, 0, '244,176,96', 1); }); haze(98, 206, 50, 0.7, '244,176,96'); man(98, 208, 10); haze(306, 206, 50, 0.7, '244,176,96'); woman(306, 208, 10); lamp(328, 134, 1, 0, ROSE, 1); ring(98, 208, 17, GOLD, k, 1.6);
    },
    // 绳系着两个人；他的光熄了，只剩一圈，绳就松开。她愿意就这样守着，金光在上面
    widow({ s, now, p, B }) {
      const H = 230, st = p.stay, out = B.p.stay ? 1 : ramp(s, 2, 4.2), fall = B.p.stay ? 1 : ramp(s, 4, 6); land(H, 0.9); shelf(110, 200, 60, H + 4); man(118, 178, 10 * (1 - out * 0.4), 1 - out); ring(118, 178, 12, LAMP, 0.9 * out * (1 - st * 0.5), 1.6); const wx = lerp(230, 246, fall); haze(wx, 178, 60, 0.6, ROSE); woman(wx, 178, 10.5); if (fall < 0.02) tie(128, 180, 220, 180, 32, 1, GOLD); else { g.beginPath(); g.moveTo(130, lerp(190, 236, fall)); g.bezierCurveTo(150, lerp(200, 226, fall), 180, 246, 212, lerp(196, 236, fall)); ink(GOLD, 1, 2.6); }
      if (st > 0.01) { haze(246, 74, 130, 0.9 * st); love(246, 74, 14, now, st); flow(246, 90, 246, 164, 0, now, st, FAIR, 6); ring(246, 178, 18, GOLD, st, 1.6); lamp(300, 214, 1, now, '244,176,96', st); shelf(296, 214, 64, H + 6); paul(48, 204, 9, st); fade(st, () => { haze(48, 128, 40, 0.9, FAIR); light(48, 128, 5, FAIR, 1); flow(48, 136, 48, 192, 0, now, 1, FAIR, 6); }); } else if (fall > 0.3) steps(262, 238, 360, 232, 6, (fall - 0.3) * 1.4, ROSE);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
