// 《约翰一书》第 2 章的画面：替我们说话的那一位、旧命令也是新命令、孩子父老年轻人、世界正在过去、从我们中间出去的人、膏抹。
// 光色与布景照第 1 章（johnKit）：写信的人 珊瑚杏，众人 蓝白，耶稣 金，上帝 没有边的金光，说谎的 灰里带暗红，那恶者与敌基督 红黑的影子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './legacy/luke-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, WARM, WRITER, flock, johnKit } from './1john-1.js';

export const BEATS = [
  { at: '我的孩子们', set: 'step', dur: 7, p: {} },
  { at: '替我们说话的', set: 'plead', dur: 7.5, p: {} },
  { at: '献上的赎罪祭', set: 'altar', dur: 8, p: {} },
  { at: '遵守他的命令，由此就知道', set: 'keep', dur: 7, p: {} },
  { at: '「我认识他」', set: 'claim', dur: 7, p: {} },
  { at: '真的在这人里面成全了', set: 'full', dur: 7, p: {} },
  { at: '所行的去行', set: 'steps', dur: 7.5, p: {} },
  { at: '从起初就有的旧命令', set: 'old', dur: 7, p: {} },
  { at: '黑暗正在过去', set: 'dawn', dur: 7.5, p: {} },
  { at: '到现在还在黑暗里', set: 'still', dur: 7, p: {} },
  { at: '没有使人绊倒的东西', set: 'smooth', dur: 7, p: {} },
  { at: '不知道自己往哪里去', set: 'blind', dur: 7.5, p: {} },
  { at: '孩子们，我写给你们', set: 'kids', dur: 7, p: {} },
  { at: '父老们，我写给你们', set: 'elders', dur: 7.5, p: {} },
  { at: '年轻人，我写给你们', set: 'young', dur: 7, p: {} },
  { at: '同样的话他又说一遍', set: 'three', dur: 7.5, p: {} },
  { at: '也不要爱世界上的东西', set: 'goods', dur: 7, p: {} },
  { at: '眼睛的欲望', set: 'want', dur: 8, p: {} },
  { at: '世界和它的欲望正在过去', set: 'pass', dur: 8, p: {} },
  { at: '最后的时刻了。你们听说过', set: 'last', dur: 7.5, p: {} },
  { at: '从我们中间出去的', set: 'leave', dur: 7.5, p: {} },
  { at: '受了膏抹', set: 'oil', dur: 8, p: {} },
  { at: '没有一样虚谎', set: 'source', dur: 7.5, p: {} },
  { at: '否认耶稣是基督的吗', set: 'away', dur: 7.5, p: {} },
  { at: '承认子的', set: 'toward', dur: 7.5, p: {} },
  { at: '要让它留在你们里面', set: 'inside', dur: 8, p: {} },
  { at: '他亲自应许给我们的', set: 'ever', dur: 8.5, p: {} },
  { at: '引入歧途的人', set: 'astray', dur: 7.5, p: {} },
  { at: '用不着谁来教你们', set: 'taught', dur: 7.5, p: {} },
  { at: '他显现的时候', set: 'come', dur: 7.5, p: {} },
  { at: '凡行公义的人都是从他生的', set: 'born', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FEW = flock(61, 8, 60, 340, 222, 262, 34), WIDE = flock(37, 26, L, R, 222, 266, 34, (x) => x < 20 || x > 380);

/** 这一章起添的几样东西，后面几章也用：荆棘、衣料、钱、羊、老人的杖 */
export const things = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K, J = johnKit(K), { shape } = J;
  const bramble = (x, y, k, seed = 0) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 9; n++) { const [u, v, w] = RND[(seed * 5 + n) % 400], x0 = (u - 0.5) * 40, x1 = x0 + (v < 0.5 ? -1 : 1) * (26 + v * 36), y1 = -2 - w * 20, P = (t) => { const i = 1 - t; return [i * i * x0 + 2 * i * t * (x0 + (v - 0.5) * 10) + t * t * x1, 2 * i * t * (y1 - 34 - w * 16) + t * t * y1]; }, pts = []; for (let t = 0; t <= 1.001; t += 0.1) pts.push(P(t)); path(pts); ink('176,150,160', 0.95, 1.5); for (let t = 0.15, e = 1; t < 1; t += 0.14, e = -e) { const [a, b] = P(t); seg(a, b, a + e * 5, b - 4, '176,150,160', 0.9, 1.1); } } });
  const cloth = (x, y, k, c, line) => at(x, y, 0, () => { g.scale(k, k); for (let m = 0; m < 3; m++) { const b = -m * 6, a = m * 1.6; shape([[24 - a, b - 0.5], [-20 + a, b - 0.5], [-27 + a, b - 0.5, -27 + a, b - 3.2], [-27 + a, b - 6, -20 + a, b - 6], [0, b - 7.4, 24 - a, b - 6], [25 - a, b - 3, 24 - a, b - 0.5]]); g.closePath(); fill(c); ink(line, 1, 1.1); for (const q of [-14, -10, 12, 16]) seg(q, b - 6, q + 0.6, b - 0.8, line, 0.75, 1.1); for (let n = 0; n < 3; n++) seg(24 - a, b - 1.4 - n * 1.7, 29 - a, b - 1 - n * 1.7, line, 0.9, 0.9); } }); // 叠好的一摞布，边上有流苏
  const coins = (x, y, n = 9) => { for (let m = 0; m < n; m++) { const [u, v] = RND[m + 210]; ell(x + (u - 0.5) * n * 4.4, y + (v - 0.5) * 9, 4.2, 2.6, (v - 0.5) * 0.6); fill('#b98a4c'); ink(WARM, 1, 0.9); } };
  const sheep = (x, y, k, now, face = 1) => at(x, y, 0, () => { g.scale(k * face, k); for (const q of [-9, -4, 6, 10]) seg(q, -6, q + 0.5, 0, PALE, 1, 1.8); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; ell(Math.cos(t) * 11, -13 + Math.sin(t) * 5, 4.6, 4.6); fill('#8f97b4'); } ell(0, -13, 13, 7); fill('#aab2cc'); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(-9 + n * 3.8, -13 + (n % 2) * 4 - 2, 2.4, 3.4, 6); ink('70,80,112', 0.7, 0.8); } shape([[13, -19], [22, -18, 24, -10], [20, -7, 14, -11]]); g.closePath(); fill('#4d5878'); ink(PALE, 1, 0.9); seg(14, -18, 10, -15, PALE, 1, 1.6); });
  const staff = (x, y, h) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y - h * 0.55, x + 5, y - h); ink('150,112,72', 1, 3); g.beginPath(); g.moveTo(x + 5, y - h); g.quadraticCurveTo(x + 7, y - h - 5, x + 1, y - h - 6); ink('150,112,72', 1, 3); seg(x + 0.4, y - h * 0.6, x + 4, y - h * 0.66, '150,112,72', 1, 1.6); };
  /** 没凿过的石头垒的坛，柴上有火，中间在 (200, 256) */
  const stoneAltar = (now, k = 1) => { for (let c = 0; c < 4; c++) for (let n = 0; n < 6 - c; n++) J.rock(200 + (n - (5 - c) / 2) * 19 + (c % 2) * 3, 256 - c * 12, 13 - c * 0.6, c * 7 + n, c % 2 ? '#414b69' : '#39425f'); for (const e of [-1, 1]) seg(200 - e * 24, 213, 200 + e * 22, 207, WOOD, 1, 5); for (let n = 0; n < 8; n++) { const x = 200 + (n - 3.5) * 6.4, h = (26 + RND[n][0] * 20) * (0.6 + 0.4 * k) * (1 + 0.14 * Math.sin(now * 6 + n * 2)); J.shape([[x - 5, 208], [x - 6, 208 - h * 0.5, x + Math.sin(now * 4 + n) * 2, 208 - h], [x + 6, 208 - h * 0.5, x + 5, 208]]); fill(n % 2 ? 'rgba(255,214,130,0.9)' : 'rgba(236,140,72,0.85)'); } };
  return { bramble, cloth, coins, sheep, staff, stoneAltar };
};

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky, dawn } = K, J = johnKit(K);
  const { bowl, box, core, day, fade, far, gloom, god, ground, haze, house, jesus, lamp, land, liar, loaf, mat, olive, one, prints, rock, rolled, room, shade, shape, sheet, stains, tufts, village, words } = J;
  const { bramble, cloth, coins, sheep, staff, stoneAltar } = things(K);
  const lure = (n, x, y, now) => {
    if (n === 0) { mat(x, y + 14, 54); ell(x - 2, y + 4, 27, 7); fill('#5b4334'); ink(CLAY, 1, 1.3); for (let m = 0; m < 5; m++) loaf(x - 2 + Math.sin(m * 2) * 3, y + 1 - m * 4, 16 - m * 0.6); jar(x + 38, y + 8, 34, 1); for (let m = 0; m < 9; m++) { ell(x - 38 + (m % 3) * 5 - (m > 5 ? 2 : 0), y + 4 - Math.floor(m / 3) * 5, 3, 3); fill('#6c4a86'); ink('206,176,236', 1, 0.8); } seg(x - 34, y - 9, x - 32, y - 15, LEAF, 1, 1.4); }
    else if (n === 1) { cloth(x - 12, y + 8, 1.15, '#55307a', '214,170,246'); cloth(x + 6, y - 9, 0.8, '#8a3440', '250,170,160'); for (let m = 0; m < 15; m++) { const t = (m / 14) * Math.PI; ell(x + 36 + Math.cos(t) * 13, y + Math.sin(t) * 10, 2, 2); fill(m % 3 ? `rgb(${GOLD})` : '#7ad0c8'); } coins(x + 4, y + 22, 8); }
    else { house(x, y + 4, 0.86, now, { up: 1 }); jar(x + 54, y + 10, 26, 1); jar(x - 56, y + 12, 22, 1); }
  };
  const herd = (x, y, now) => [[0, 0], [22, 7], [-20, 9], [44, 1]].forEach(([a, b], n) => sheep(x + a, y + b, 0.72, now, n % 2 ? -1 : 1));

  return {
    step({ s, now }) {
      const H = 200; land(H, 0.7); const out = ramp(s, 0, 2.4), back = ramp(s, 3.8, 6.8), x = lerp(lerp(150, 266, out), 176, back), y = 230;
      shape([[L, 236], [60, 226, 210, 224], [270, 224, 300, 234], [270, 250, 210, 250], [60, 254, L, 262]]); g.closePath(); fill('rgba(92,86,104,0.7)'); ink(STONE, 0.6, 1);
      shade(372, 226, 70, 70, now, 1, 2); for (const [a, b, k, n] of [[312, 236, 1.2, 1], [352, 250, 1.4, 4], [296, 262, 1, 7], [380, 232, 1.2, 9], [450, 246, 1.5, 3], [540, 240, 1.4, 6]]) bramble(a, b, k, n); gloom(230, 420, 0.7);
      // 一步步走向黑地里的荆棘，信上的话赶到了，他掉头回来
      one(46, 198, WRITER, 8, 1, now); words(54, 194, x - 9, y - 8, ramp(s, 1.6, 4), now, WRITER, { n: 15, bend: -40, r: 2.1 });
      prints((t) => [lerp(110, 266, t), y + 12], out * 0.95, LAMP, 1, 0.1); one(x, y, LAMP, 8, lerp(1, 0.55, out * (1 - back)), now); core(x, y, 8, back); one(84, 246, LAMP, 5.5, 0.9, now); one(110, 258, LAMP, 5.5, 0.9, now);
    },
    plead({ s, now }) {
      const H = 216; land(H, 0.7); god(322, 58, 260, now, 1); const j = ramp(s, 0.4, 2.2), m = ramp(s, 4.4, 7.2), x = 100, y = 238;
      one(x, y, LAMP, 9, 0.4 + 0.6 * m, now); stains(x, y, 9, 1 - m, 2); haze(x, y, 90 * m + 1, 60 * m + 1, 0.9 * m);
      // 有一位站到他和那光中间，替他开口
      jesus(lerp(256, 180, j), lerp(140, 178, j), now, 1, 11); words(190, 168, 300, 76, ramp(s, 1.6, 3.6), now, WARM, { n: 17, bend: -26, r: 2.2 });
      if (m > 0) for (let n = 0; n < 12; n++) { const t = (now * 0.4 + n / 12) % 1, u = 1 - t; ell(u * u * 300 + 2 * u * t * 150 + t * t * x, u * u * 84 + 2 * u * t * 90 + t * t * (y - 8), 2.2, 2.2); fill(`rgba(${WARM},${m * Math.sin(Math.PI * t)})`); }
      one(40, 252, LAMP, 5, 0.7, now); one(62, 262, LAMP, 5, 0.7, now); rock(350, 252, 16, 6);
    },
    altar({ s, now }) {
      const H = 190; land(H, 0.8); const k = ramp(s, 1.2, 7); haze(200, 214, 620 * k + 1, 130 * k + 1, 1.2 * k);
      [[52, H + 10, 0.42, 3], [346, H + 8, 0.46, 4], [-120, H + 14, 0.55, 5], [520, H + 14, 0.55, 5.6], [-300, H + 12, 0.5, 6.4], [690, H + 12, 0.5, 6.4]].forEach(([a, b, z, t], n) => village(a, b, z, ramp(s, t - 0.6, t + 1), now, n * 0.13));
      stoneAltar(now, ramp(s, 0, 1.5)); haze(200, 180, 150, 110, 0.9);
      [[118, 240], [96, 256], [140, 262], [280, 242], [304, 256], [262, 262]].forEach(([a, b], n) => { const h = ramp(s, 0.8 + n * 0.12, 2.6 + n * 0.12); one(a, b, LAMP, 6, 0.4 + 0.6 * h, now + n); core(a, b, 6, h); }); WIDE.forEach(([a, b], n) => { const h = ramp(s, 1.6 + Math.abs(a - 200) / 130, 3 + Math.abs(a - 200) / 130); one(a, b, LAMP, 4.5, 0.3 + 0.7 * h, now + n); core(a, b, 5, h); });
    },
    keep({ s, now }) {
      const H = 204; land(H, 0.8); house(318, H + 6, 1, now, { stair: 1 }); olive(26, H + 12, 1.1, now); jesus(76, 206, now, 1, 9);
      words(84, 200, 138, 218, ramp(s, 0, 1), now, WARM, { n: 8, bend: -22, a: 1 - ramp(s, 2, 3.4) }); const k = ramp(s, 1, 4.8), x = lerp(146, 250, k), y = 228, d = ramp(s, 4.8, 5.8);
      prints((t) => [lerp(146, 250, t), y + 12], k, LAMP, 1.1, 0.12); one(300, 236, LAMP, 5.5, 0.35 + 0.65 * ramp(s, 5, 6.8), now); bowl(284, 254, 1.1, ramp(s, 5, 6.4));
      one(x, y, LAMP, 8.5, 1, now); core(x, y, 8.5, ramp(s, 2, 6)); loaf(lerp(x + 15, 284, d), lerp(y + 2, 240, d) - Math.sin(Math.PI * d) * 12, 10); // 听见了就去做：把饼送到缺的人手里
    },
    claim({ s, now }) {
      const H = 204; land(H, 0.6); house(318, H + 6, 1, now, { stair: 1, lit: 0.35 }); olive(26, H + 12, 1.1, now); const k = ramp(s, 0.2, 6.6), x = lerp(80, 366, k), y = 226;
      words(x, y - 9, x - 26, 84, 1, now, WARM, { n: 15, bend: -6, loose: 12, r: 2.1 }); prints((t) => [lerp(60, 366, t), y + 12], k, GREY, 1.1, 0.06);
      rolled(112, 252, 0.95, 0.14); one(300, 244, LAMP, 5.5, 0.35, now); bowl(280, 260, 1.1, 0); liar(x, y, 9, now, ramp(s, 0, 4)); // 嘴里往天上说，信卷丢在地上，从空碗旁边走了过去
    },
    full({ s, now }) {
      sky(0.7); far(226, 0.7); ground(228); const k = ramp(s, 0.3, 6.6), x = 200, y = 150; words(200, 6, x, y - 40, 1, now, WARM, { n: 14, bend: 0, loose: 26, r: 2.4 });
      haze(x, y, 210, 170, 0.6 * (1 - k * 0.6), LAMP); haze(x, y, 260 * k + 1, 200 * k + 1, 1.2 * k); const q = g.createRadialGradient(x, y, 0, x, y, 60); q.addColorStop(0, '#f2f6ff'); q.addColorStop(0.7, '#c3d2f6'); q.addColorStop(1, 'rgba(170,190,240,0)'); g.fillStyle = q; g.fillRect(x - 60, y - 60, 120, 120);
      const rr = lerp(6, 58, k), G = g.createRadialGradient(x, y, 0, x, y, rr); G.addColorStop(0, 'rgba(255,238,190,1)'); G.addColorStop(0.5, 'rgba(255,214,130,0.9)'); G.addColorStop(1, 'rgba(255,206,110,0)'); g.fillStyle = G; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      for (let n = 0; n < 20; n++) { const [u, , w] = RND[n + 40], t = (now * 0.12 + w) % 1; ell(x + Math.cos(u * TAU) * (50 + t * 90), y + Math.sin(u * TAU) * (50 + t * 70), 1.5, 1.5); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); }
      WIDE.concat(FEW.filter(([, b]) => b > 236)).forEach(([a, b], n) => one(a, b + 6, LAMP, 4, 0.5, now + n));
    },
    steps({ s, now }) {
      const H = 176; land(H, 0.8, '#1c2544'); tufts(H + 6, 90, now, 80); olive(330, H + 40, 1.2, now); rock(292, 262, 14, 9); rock(170, H + 24, 12, 3); village(84, H + 4, 0.36, 0.7, now);
      const P = (t) => [lerp(20, 262, t) + Math.sin(t * 7) * 46, lerp(276, 184, t)], k = ramp(s, -1.4, 5.6), f = ramp(s, 0.6, 7), [jx, jy] = P(k), z = (t) => lerp(3, 1.2, t);
      for (let t = 0.02, n = 0; t < k - 0.03; t += 0.052, n++) { const [x, y] = P(t), e = n % 2 ? 4 : -4, w = z(t), done = t < f * 0.86; ell(x, y + e * 0.4 * w, 3 * w, 1.6 * w, -0.3); fill(`rgba(${done ? LAMP : WARM},0.95)`); if (done) { ell(x, y + e * 0.4 * w, 3.9 * w, 2.3 * w, -0.3); ink(WARM, 0.95, 1.1); } }
      jesus(jx, jy - 8, now, 1, 8); const [bx, by] = P(f * 0.86); one(bx, by - 11, LAMP, lerp(9, 6.5, f), 1, now); core(bx, by - 11, 8, 0.4 + 0.5 * f);
    },
    old({ s, now }) {
      room(now, { FY: 208 }); shape([[26, 182], [24, 110], [64, 84, 104, 110], [102, 182]]); g.closePath(); fill('#0d1430'); ink(STONE, 1, 1.8); seg(20, 184, 108, 184, WOOD, 1, 6); jar(50, 181, 50, 1); jar(84, 181, 36, 1); lamp(330, 118, now, 1, 1.1); seg(310, 126, 352, 126, WOOD, 1, 5);
      const k = ramp(s, 0.2, 2.4), o = ramp(s, 2.2, 4.4); if (o < 0.02) rolled(lerp(50, 200, k), lerp(122, 140, k) - Math.sin(Math.PI * k) * 22, 1.2, -1.4 * (1 - k)); else { g.save(); g.beginPath(); g.rect(200 - 88 * o - 8, 60, 176 * o + 16, 160); g.clip(); sheet(200, 140, 168, 104, 1); g.fillStyle = 'rgba(92,58,34,0.25)'; g.fillRect(116, 88, 168, 104); g.restore(); if (o < 1) for (const e of [-1, 1]) { g.beginPath(); g.roundRect(200 + e * 88 * o - 5, 86, 10, 108, 5); fill('#a88f60'); ink('255,240,204', 1, 1.1); } }
      one(306, 200, WRITER, 7.5, 1, now); words(298, 194, 200, 222, ramp(s, 3.6, 5), now, WRITER, { n: 10, bend: 10 }); [[110, 236], [148, 250], [246, 246], [292, 238], [330, 252], [74, 254], [196, 256]].forEach(([a, b], n) => { const h = ramp(s, 3.6 + n * 0.25, 5.4 + n * 0.25); one(a, b, LAMP, 5.5, 0.4 + 0.6 * h, now + n); });
    },
    dawn({ s, now }) {
      const H = 200, k = ramp(s, 0.2, 7); day(0.9 * k); far(H - 2, 0.9); ground(H, '#2a3150'); village(120, H + 6, 0.62, 1 - k * 0.5, now, 0.2); olive(300, H + 14, 1.2, now); olive(262, H + 8, 0.8, now); tufts(H + 10, 60, now, 70); FEW.concat(WIDE).forEach(([a, b], n) => one(a, b, LAMP, 5, 0.95, now + n));
      god(356, 126, lerp(60, 330, k), now, 1); const e = lerp(330, -330, k), q = g.createLinearGradient(e - 170, 0, e + 130, 0); q.addColorStop(0, 'rgba(3,5,14,0.96)'); q.addColorStop(1, 'rgba(3,5,14,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); // 黑暗往左边退
    },
    still({ s, now }) {
      const H = 200; day(0.8); far(H - 2, 0.9); ground(H, '#2a3150'); god(356, 126, 330, now, 1); village(330, H + 6, 0.5, 0.6, now); tufts(H + 10, 60, now, 70); const k = ramp(s, 0, 5.4), x = 132, y = 232;
      [[262, 226], [292, 246], [330, 240], [240, 256]].concat(WIDE).forEach(([a, b], n) => { one(a, b, LAMP, 5.5, 1, now + n); core(a, b, 5.5, 0.8); });
      for (let n = 0; n < 15; n++) { const [u, v, w] = RND[n + 70], px = x - 96 + u * 176 + Math.sin(now * 0.4 + n) * 5, py = y + 14 - v * 74 * (1 - Math.abs(u - 0.5)), m = 46 + w * 34, G = g.createRadialGradient(px, py, 0, px, py, m); G.addColorStop(0, `rgba(3,5,14,${0.8 * k})`); G.addColorStop(0.6, `rgba(4,6,16,${0.5 * k})`); G.addColorStop(1, 'rgba(4,6,16,0)'); g.fillStyle = G; g.fillRect(px - m, py - m, m * 2, m * 2); } // 天都亮了，只有他身边还裹着一团黑
      one(186, 236, LAMP, 5.5, 0.8, now); liar(x, y, 9, now, ramp(s, 0.4, 3.4)); words(x - 4, y - 10, x - 24, y - 92, 1, now, WARM, { n: 9, bend: 0, loose: 10 }); for (let n = 0; n < 9; n++) { const t = (now * 0.7 + n / 9) % 1; seg(x + 12 + t * 30, y + 1 + Math.sin(n * 3) * 4, x + 17 + t * 30, y + 1 + Math.sin(n * 3) * 4, EVIL, ramp(s, 2, 4) * Math.sin(Math.PI * t), 1.8); } // 对着弟兄发出的恨
    },
    smooth({ s, now }) {
      const H = 184; land(H, 0.9, '#232c4c'); god(330, 140, 280, now, 1); tufts(H + 8, 90, now, 80); shape([[L, 236], [100, 222, 230, 216], [330, 210, R, 206], [R, 228], [330, 240, 230, 248], [100, 256, L, 274]]); g.closePath(); fill('rgba(108,98,112,0.75)'); ink(STONE, 0.8, 1.1);
      const k = cl(s / 6.6), x = lerp(60, 296, k); [[118, 234, 104, 268, 13, 2], [178, 232, 196, 272, 15, 5], [240, 228, 230, 200, 12, 8]].forEach(([a, b, c, d, z, m]) => { const q = ramp(x, a - 44, a - 8); rock(lerp(a, c, q), lerp(b, d, q) - Math.sin(Math.PI * q) * 12, z, m, '#46506e'); });
      prints((t) => [lerp(-60, x, t), 246 - t * 10], 1, WARM, 1, 0.08); haze(x - 16, 228, 80, 46, 0.9); one(x, 226, LAMP, 8, 1, now); core(x, 226, 8, 1); one(x - 34, 232, LAMP, 7, 1, now); core(x - 34, 232, 7, 0.8);
    },
    blind({ s, now }) {
      const H = 186; land(H, 0.4); const P = (t) => [200 + Math.sin(t * 9.4) * (30 + t * 86), 226 + Math.cos(t * 11) * (10 + t * 22)], k = cl(s / 7); for (const [a, b, z] of [[96, 224, 18], [300, 214, 17], [318, 256, 20], [128, 262, 14], [206, 200, 12], [-40, 240, 22], [450, 236, 24]]) rock(a, b, z, a & 7);
      prints(P, k, GREY, 1.2, 0.028); const [x, y] = P(k), r = lerp(260, 62, ramp(s, 0, 5.4)), q = g.createRadialGradient(x, y, r * 0.25, x, y, r); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, 'rgba(3,5,14,0.8)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); liar(x, y - 7, 9, now, 1);
    },
    kids({ s, now }) {
      const H = 206; land(H, 0.9); house(74, H + 6, 1.05, now, { stair: 1 }); house(-70, H + 6, 0.9, now); house(380, H + 6, 0.9, now); olive(296, H + 8, 1.1, now); jar(150, H + 14, 26, 1); sheep(332, H + 46, 0.9, now, -1); one(46, 236, WRITER, 7, 1, now); words(54, 230, 170, 232, ramp(s, 0, 1.6), now, WRITER, { n: 12, bend: -36 });
      const c = ramp(s, 1.4, 5.4); haze(222, 238, 110 * c + 1, 50 * c + 1, 0.8 * c); for (let n = 0; n < 7; n++) { const [u, v] = RND[n + 7], a = 168 + n * 18 + Math.sin(now * (0.8 + u) + n) * 12 * c, b = 226 + v * 30 - Math.abs(Math.sin(now * (2 + u) + n)) * 9 * c; one(a, b, LAMP, 5.4, 0.85 + 0.15 * c, now + n); stains(a, b, 5.2, 0.8 * (1 - c), n); } // 小光点身上的黑斑没了，蹦跳起来
    },
    elders({ s, now }) {
      const H = 210; land(H, 1); const a = Math.PI * (1 + 0.02 + (cl(s / 7.5) * 2.26) % 0.96); moon(200 + Math.cos(a) * 230, 230 + Math.sin(a) * 206, 0.9 * cl(Math.sin(-a) * 4)); god(206, 108, 230, now, 1); olive(76, H + 22, 2.4, now); mat(200, 266, 84);
      // 月亮一趟趟过去，他们望着的那光一直没有动
      [[136, 236, 30], [176, 246, 34], [222, 248, 32], [262, 238, 30]].forEach(([c, y, h], n) => { const k = ramp(s, n * 0.5, 3.4 + n * 0.5), x = lerp(c - 130 - n * 26, c, k); if (k < 1) prints((t) => [lerp(c - 200, x - 8, t), y + 12], 1, GREY, 1, 0.07); staff(x + 12, y + 12, h); one(x, y, '232,226,214', 7, 0.9, now + n); core(x, y, 7, ramp(s, 3 + n * 0.6, 5 + n * 0.6)); }); one(330, 246, WRITER, 7, 1, now);
    },
    young({ s, now }) {
      const H = 200; land(H, 0.7); const k = ramp(s, 0.6, 6.4), f = lerp(190, 390, k); rock(56, 252, 14, 2); rock(286, 264, 12, 5); olive(20, H + 12, 1.1, now); shade(f + 110, 250, 140, 190, now, 1, 3); shade(f + 280, 246, 170, 220, now, 1, 6); shade(f + 460, 250, 170, 200, now, 1, 9);
      [[0, 214], [-20, 236], [6, 254], [-44, 222], [-52, 250]].forEach(([a, b], n) => { const x = lerp(96, 296, k) + a + Math.sin(now * 2 + n) * 1.5; prints((t) => [lerp(60 + a, x - 10, t), b + 10], 1, LAMP, 1, 0.09); haze(x + 6, b, 60, 46, 0.7, LAMP); one(x, b, LAMP, 8.5, 1, now + n); core(x, b, 8.5, 0.9); });
    },
    three({ s, now }) {
      sky(0.9); god(200, 24, 260, now, 1); far(190, 0.7); [[132, 176, '#1b2646'], [96, 212, '#1f2b4e'], [40, 250, '#253257']].forEach(([w, y, c], n) => { const pts = [[L, y + 30]]; for (let x = L; x <= R; x += 20) pts.push([x, y + 30 * cl((w - x) / 90) + 30 * cl((x - 400 + w) / 90) + Math.sin(x * 0.05 + n) * 1.6]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); ink(STONE, 0.7, 1.2); });
      const A = ramp(s, 0, 1.8), B = ramp(s, 1.6, 3.6), C = ramp(s, 3.4, 5.6); [150, 172, 196, 222, 246].forEach((x, n) => { const y = 170 - Math.abs(Math.sin(now * 2.6 + n)) * 4 * A; one(x, y, LAMP, 4.4, 0.3 + 0.7 * A, now + n); core(x, y, 5, A); });
      [122, 172, 226, 278].forEach((x, n) => { staff(x + 11, 211, 28); one(x, 202, '232,226,214', 6.5, 0.3 + 0.7 * B, now + n); core(x, 202, 7, B); }); [78, 138, 200, 262, 322].forEach((x, n) => { haze(x, 236, 50, 40, 0.8 * C); one(x, 236, LAMP, 8.5, 0.3 + 0.7 * C, now + n); words(200, 60, x, 230, C, now + n * 0.2, WARM, { n: 7, bend: 0, a: 0.9 }); core(x, 236, 9, C); }); one(26, 236, WRITER, 7, 1, now);
    },
    goods({ s, now }) {
      const H = 204; land(H, 0.7); const k = ramp(s, 0.2, 6), x = lerp(96, 238, k), y = 230; god(30, 96, 230, now, 1 - 0.75 * k); haze(310, 220, 120, 70, 0.5 + 0.7 * k, '236,150,110');
      jar(270, 238, 34, 1); jar(356, 236, 46, 1); cloth(312, 228, 1.2, '#55307a', '214,170,246'); cloth(292, 250, 0.9, '#8a3440', '250,170,160'); coins(330, 254, 13); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 17], q = Math.abs(Math.sin(now * 1.7 + u * 9)), a = 270 + u * 90, b = 222 + v * 34; seg(a - 3 * q, b, a + 3 * q, b, WARM, q, 1); seg(a, b - 3 * q, a, b + 3 * q, WARM, q, 1); }
      prints((t) => [lerp(70, x - 10, t), y + 12], 1, LAMP, 1, 0.1); one(x, y, LAMP, 9, 1 - 0.45 * k, now); core(x, y, 9, 1 - k); // 越走近那堆东西，心里那一点金就越小
    },
    want({ s, now }) {
      const H = 196; land(H, 0.8); [[74, 226], [200, 228], [326, 212]].forEach(([x, y], n) => { const k = ramp(s, 0.1 + n * 2, 1.9 + n * 2), w = ramp(s, 1 + n * 2, 2.8 + n * 2); fade(k, () => { haze(x, y, 80, 56, 0.8, '236,150,110'); lure(n, x, y + 10 * (1 - k), now); }); one(x + lerp(-6, 0, w), lerp(284, 262, w), LAMP, 7 + (n === 2 ? 3 * w : 0), 0.35 + 0.5 * k, now + n); }); fade(ramp(s, 4.6, 6), () => { herd(420, 240, now); herd(560, 250, now); });
    },
    pass({ s, now }) {
      const H = 196; land(H, 0.8); [[74, 226], [200, 228], [326, 212]].forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 1.1, 3.4 + n * 1.1); fade(1 - k, () => lure(n, x + k * 6, y + 10 * k, now)); for (let m = 0; m < 44; m++) { const [u, v, w] = RND[(m * 3 + n * 40) % 150], q = cl(k * 1.9 - u * 0.9); if (q <= 0 || q >= 1) continue; ell(x + (u - 0.5) * 100 + q * (60 + v * 120), y + 8 - v * 40 - Math.sin(q * 3) * 16, 1.3 + w, 1.3 + w); fill(`rgba(${STONE},${0.95 * Math.sin(Math.PI * q)})`); } fade(k * 0.8, () => { shape([[x - 40, y + 16], [x - 8, y + 8, x + 44, y + 16]]); g.closePath(); fill('#3a3a50'); }); });
      const k = ramp(s, 1.5, 7); god(200, 236, 60 + 200 * k, now, 0.9 * k); one(200, 258, LAMP, 10, 1, now); core(200, 258, 10, 1); // 样样都成了沙，他还站在那里
    },
    last({ s, now }) {
      const H = 208, k = ramp(s, 0, 5.4), y = lerp(150, 200, k); sky(0.2 + 0.4 * k); dawn(0.9 * (1 - k * 0.72)); g.save(); g.beginPath(); g.rect(L, -200, R - L, 200 + H - 14); g.clip(); haze(200, y, 200, 110, 1.3 - 0.5 * k, '244,150,90'); ell(200, y, 22, 22); fill('#f2a862'); g.restore(); far(H - 2, 1); ground(H, '#141a34');
      [[64, 226, 46, 92, 1.4], [340, 224, 50, 104, 2.2], [132, 218, 36, 74, 3], [276, 218, 36, 70, 3.6], [-70, 230, 70, 120, 2.4], [480, 230, 70, 120, 2.8], [-240, 230, 80, 130, 3.4], [640, 230, 80, 130, 3.8]].forEach(([a, b, w, h, t], n) => { const q = ramp(s, t - 1.2, t + 2.4); shade(a, b + 6, w, h * q + 1, now, q, n + 1); }); [[176, 250], [200, 260], [226, 250], [204, 238]].forEach(([a, b], n) => { one(a, b, LAMP, 6, 1, now + n); core(a, b, 6, 0.8); });
    },
    leave({ s, now }) {
      room(now, { FY: 206, door: 330 }); for (const [a, b] of [[318, 128], [336, 140], [326, 152]]) { ell(a, b, 1, 1); fill('#dfe8ff'); }
      haze(150, 224, 190, 90, 0.8); mat(150, 252, 110); lamp(150, 232, now, 1, 1.3); jar(56, 226, 30, 1); [[86, 226], [70, 246], [118, 214], [186, 216], [212, 250], [104, 262]].forEach(([a, b], n) => { one(a, b, LAMP, 6.5, 1, now + n); core(a, b, 6.5, 0.9); }); one(150, 208, WRITER, 7.5, 1, now);
      [[232, 226, 0], [226, 240, 1.1], [180, 262, 2.1], [250, 256, 3]].forEach(([a, b, t], n) => { const k = cl((s - t - 0.1) / 3.6), P = (q) => q < 0.75 ? [lerp(a, 330, q / 0.75), lerp(b, 212, q / 0.75)] : [330 + (n - 1.5) * 4 * ((q - 0.75) / 0.25), lerp(212, 184, (q - 0.75) / 0.25)], [x, y] = P(k), f = k > 0.75 ? lerp(1, 0.45, (k - 0.75) / 0.25) : 1; prints((q) => [P(q)[0], Math.max(212, P(q)[1] + 9)], Math.min(k, 0.76), GREY, 1.1, 0.09); liar(x, y, 7 * f, now, k); });
    },
    oil({ s, now }) {
      const H = 212; land(H, 0.8); god(200, 8, 250, now, 1); const X = [80, 140, 200, 260, 320], hx = lerp(54, 330, cl((s - 0.3) / 6.6));
      X.forEach((x, n) => { const k = ramp(hx, x - 26, x + 22), y = 238 + (n % 2) * 9; haze(x, y, 60 * k + 1, 46 * k + 1, k); one(x, y, LAMP, 9, 0.5 + 0.5 * k, now + n); if (k > 0) { const G = g.createLinearGradient(0, y - 11, 0, y + 9); G.addColorStop(0, `rgba(255,200,92,${k})`); G.addColorStop(0.45, `rgba(255,212,124,${0.85 * k})`); G.addColorStop(1, 'rgba(255,220,150,0)'); ell(x, y, 9.4, 9.4); g.fillStyle = G; g.fill(); } });
      if (s > 0.3 && s < 7.9) for (const [w, c, a] of [[6, GOLD, 0.85], [2.2, WARM, 1]]) { g.beginPath(); g.moveTo(hx + 1, 150); g.quadraticCurveTo(hx + 12, 158, hx + 11 + Math.sin(now * 5) * 0.6, 226); ink(c, a, w); }
      at(hx - 10, 138, lerp(2.0, 0.25, ramp(s, 6.8, 7.6)), () => { shape([[-3.6, -23], [-3, -13], [-13, -9, -13, 3], [-12, 14, -5, 15], [5, 15], [12, 14, 13, 3], [13, -9, 3, -13], [3.6, -23]]); g.closePath(); fill('#6b4a34'); ink(CLAY, 1, 1.4); seg(-5.4, -23, 5.4, -23, CLAY, 1, 2.6); g.beginPath(); g.moveTo(3.6, -19); g.quadraticCurveTo(15, -19, 11, -5); ink(CLAY, 1, 2); for (const q of [-3, 0, 6]) seg(-11, q, 11, q, CLAY, 0.45, 0.9); }); // 一小瓶油，挨个往头上倒
    },
    source({ s, now }) {
      const H = 200; land(H, 0.7); god(50, 90, 230, now, 1); shade(356, 236, 70, 110, now, 1, 4); gloom(280, 520, 0.5);
      [[176, 226], [206, 244], [168, 258], [226, 220]].forEach(([a, b], n) => { words(62, 100, a, b - 6, 1, now + n * 0.2, WARM, { n: 9, bend: -34, r: 2 }); one(a, b, LAMP, 7, 1, now + n); core(a, b, 7, 1); });
      // 虚谎也飘到跟前；一路倒查回去，它的来处不是那光
      const k = ramp(s, 0, 2.2), b = ramp(s, 2.8, 6.8); for (let m = 0; m < 3; m++) for (let n = 0; n < 15; n++) { const t = (n + 0.5) / 15; if (t > k) continue; ell(lerp(352, 250, t), 206 - m * 14 + Math.sin(t * 6 + m * 2 + now * 0.7) * 6 - Math.sin(Math.PI * t) * 26, 3.2 - t, 2.6 - t); fill(`rgba(${EVIL},${1 - t > b ? 0.6 : 1})`); }
      if (b > 0) { const t = 1 - b, x = lerp(352, 250, t), y = 192 - Math.sin(Math.PI * t) * 26; haze(x, y, 44, 36, 1, LAMP); light(x, y, 5, LAMP, 1); }
    },
    away({ s, now }) {
      const H = 204; land(H, 0.7); const k = ramp(s, 0.3, 6.6); god(286, 90, lerp(270, 200, k), now, 1 - 0.6 * k); jesus(258, 214, now, 1 - 0.45 * k, 11); const x = lerp(218, 40, k), y = 230; prints((t) => [lerp(224, x + 10, t), y + 12], 1, GREY, 1.1, 0.07); const q = g.createLinearGradient(20, 0, 250, 0); q.addColorStop(0, `rgba(3,5,14,${0.95 * k})`); q.addColorStop(1, 'rgba(3,5,14,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); liar(x, y, 10, now, ramp(k, 0, 0.5)); rock(330, 256, 15, 6); rock(84, 262, 13, 3);
    },
    toward({ s, now }) {
      const H = 204; land(H, 0.7); const k = ramp(s, 0.2, 4), m = ramp(s, 3.2, 7); god(260, 104, 330 * m + 1, now, m); haze(200, 220, 360 * m + 1, 90 * m + 1, m); jesus(236, 214, now, 1, 11); const x = lerp(56, 206, k), y = 220; prints((t) => [lerp(30, x - 10, t), y + 13], 1, WARM, 1.1, 0.08); one(x, y, LAMP, 9.5, 1, now); core(x, y, 9.5, m); words(x + 6, y - 9, 230, 200, ramp(s, 0.4, 1.8), now, LAMP, { n: 9, bend: -22, a: 1 - m * 0.6 }); rock(330, 256, 15, 6); rock(84, 262, 13, 3); // 到了子跟前，父的光也在这里
    },
    inside({ s, now }) {
      const H = 204; land(H, 0.6); const k = ramp(s, 2.4, 7), F = [[158, 226], [188, 246], [222, 224], [252, 244], [204, 262]]; olive(28, H + 12, 1.2, now); rock(350, 250, 18, 5); god(204, 226, 330 * k + 1, now, k); haze(204, 238, 170 * k + 1, 64 * k + 1, 1.4 * k); one(40, 246, WRITER, 7, 1, now);
      F.forEach(([x, y], n) => { const h = ramp(s, 0.6 + n * 0.3, 2.4 + n * 0.3); one(x, y, LAMP, 9, 0.6 + 0.4 * h, now + n); core(x, y, 9, h); }); jesus(204, 206, now, k, 11);
      for (let n = 0; n < 5; n++) { const t = cl((s - n * 0.3) / 2); if (t < 1) { ell(lerp(48, F[n][0], t), lerp(240, F[n][1], t) - Math.sin(Math.PI * t) * 34, 3, 3); fill(`rgba(${WARM},1)`); } } // 听见的话各人收在心里，人也就在子和父的光里
    },
    ever({ s, now }) {
      const H = 216, t = cl(s / 8.5), a = Math.PI * (1.02 + (t * 2.2) % 0.96), d = cl(-Math.sin(a) * 1.5); sky(1 - d * 0.8); dawn(d * 0.75); { const x = 200 + Math.cos(a) * 230, y = 226 + Math.sin(a) * 180; haze(x, y, 60, 50, 1, WARM); ell(x, y, 13, 13); fill('#ffe7ae'); } far(H - 2, 0.9); ground(H, '#20294a');
      const u = ramp(t, 0, 0.5), v = ramp(t, 0.6, 0.9), z = 0.35 + 1.9 * u; fade(1 - v, () => olive(300, H + 14, z, now)); fade(v, () => at(300, H + 14, 0, () => { g.scale(z, z); shape([[-7, 0], [-4, -5, -5, -10], [-3, -8], [0, -13], [2, -8], [5, -10], [4, -5, 8, 0]]); g.closePath(); fill('#4a4038'); ink(STONE, 0.9, 0.8); for (const q of [-2.4, 0.4, 3]) seg(q, -7, q - 0.6, -1, STONE, 0.45, 0.6); for (let n = 0; n < 9; n++) { ell(-16 + n * 4, 2 + (n % 3) * 1.6, 1.8, 0.8, n); fill('rgba(150,130,96,0.9)'); } })); // 树长大、老了、只剩一截树桩
      haze(136, 226, 110, 80, 1); one(136, 232, LAMP, 11, 1, now); core(136, 232, 11, 1); tufts(H + 10, 40, now, 40);
    },
    astray({ s, now }) {
      const k = ramp(s, 0, 4.4), m = ramp(s, 3, 6.6); sky(0.5); far(206, 0.6); g.fillStyle = '#03050c'; g.fillRect(200, 223, 260, 600); shape([[L, 226], [120, 218, 254, 222], [264, 224, 260, 236], [250, 256, 262, 276], [252, 296, 258, 700], [L, 700]]); g.closePath(); fill('#232b48'); ink(STONE, 0.9, 1.4); shape([[372, 214], [360, 240, 374, 262], [364, 280, 370, 700], [R, 700], [R, 212]]); g.closePath(); fill('#1a2140'); ink(STONE, 0.7, 1.1);
      for (const [a, b, c, d] of [[254, 234, 246, 250], [250, 254, 240, 268], [246, 240, 236, 246], [366, 232, 376, 246], [370, 256, 382, 268]]) seg(a, b, c, d, STONE, 0.6, 1.1);
      const f = [lerp(170, 392, k), 212 - 14 * Math.sin(k * 3)]; haze(...f, 60, 46, 0.8, EVIL); liar(...f, 8, now, 1); [0, 1, 2].forEach((n) => { const b = [0, 4, -2][n], x = Math.min(236 - n * 27, lerp(140, 260, k) - n * 30); prints((t) => [lerp(-20, x - 8, t), 233 + b], 1, LAMP, 1, 0.07); one(x, 214 + b, LAMP, 7, 1, now + n); core(x, 214 + b, 7, m); });
      gloom(200, 330, 0.75 * (1 - m)); haze(230, 226, 190 * m + 1, 90 * m + 1, 1.2 * m, WRITER); if (s > 1.4) one(60, 170, WRITER, 8, ramp(s, 1.4, 2.8), now); words(68, 168, 226, 206, m, now, WRITER, { n: 15, bend: -34, r: 2.1 }); // 信到了，才看见前面是断崖
    },
    taught({ s, now }) {
      const H = 224; land(H, 0.9); const cut = (x, w, n, top) => { box(x - w / 2, top, w, H - top + 14, '#2b3554', STONE, 1, 1.6); for (let y = top + 9, m = 0; y < H + 8; y += 9, m++) for (const e of [-1, 1]) seg(x + e * (w / 2 - 1), y, x + e * (w / 2 - 6 - (m % 2) * 2), y, STONE, 0.6, 0.9); shape([[x - w / 2 + 9, H + 10], [x - w / 2 + 8, top + 18], [x, top + 10, x + w / 2 - 8, top + 18], [x + w / 2 - 9, H + 10]]); g.closePath(); fill('#141c38'); ink(STONE, 0.6, 1); for (let m = 0; m < w / 6; m++) seg(x - w / 2 + 4 + m * 6, top + 1, x - w / 2 + 1 + m * 6 + RND[m][0] * 5, top + 9, WOOD, 0.8, 1.3); seg(x - w / 2 - 5, top, x + w / 2 + 5, top, WOOD, 1, 4); const k = ramp(s, 0.3 + n * 0.9, 2.7 + n * 0.9); haze(x, 200, w * 0.75, 60, 1.2 * k); mat(x, 232, w * 0.32); one(x, 212, LAMP, 8.5, 0.5 + 0.5 * k, now + n); core(x, 212, 8.5, k); if (n % 2) loaf(x + w * 0.24, 230, 8); else jar(x - w * 0.3, 233, 22, 0.95); };
      cut(56, 104, 0, 142); cut(166, 92, 1, 116); cut(268, 88, 2, 150); cut(-66, 116, 2.4, 124); cut(-200, 112, 2.6, 146); house(490, H + 8, 1, now); const w = ramp(s, 3, 7), x = lerp(336, 384, w); words(x - 6, 238, x - 44, 214, 1, now, EVIL, { n: 8, bend: -10, a: 1 - ramp(s, 4, 6.6) }); prints((t) => [lerp(336, x - 6, t), 258], w, GREY, 1, 0.2); liar(x, 246, 8, now, 1); // 各家里面自己有光；外头来教的喊了一阵，走了
    },
    come({ s, now }) {
      const H = 206, k = ramp(s, 0.2, 5), h = ramp(s, 1.6, 5.4), m = ramp(s, 2.4, 5.6); day(0.6 * k); far(H - 2, 0.9); ground(H, '#232c4c'); god(200, 170, 120 + 300 * k, now, 0.4 + 0.6 * k); jesus(200, lerp(206, 180, k), now, k, 13); [[150, 246], [184, 256], [222, 254], [256, 244], [120, 254]].forEach(([a, b], n) => { const x = lerp(a, lerp(a, 200, 0.12), m); one(x, b - 14 * m, LAMP, 8, 1, now + n); core(x, b - 14 * m, 8, 0.9); });
      const x = lerp(292, 346, h), y = lerp(244, 252, h); one(x, y, LAMP, lerp(7.5, 5, h), 1 - 0.55 * h, now); rock(340, 272, 20, 4, '#1f2746'); rock(318, 274, 30, 8, '#1a2140'); prints((t) => [lerp(292, x - 6, t), 258], h, GREY, 1, 0.18);
    },
    born({ s, now }) {
      const H = 200; land(H, 0.9); god(200, 92, 190, now, 0.8); jesus(200, 92, now, 1, 12); const k = (n) => ramp(s, 0.3 + n * 1.5, 2.9 + n * 1.5);
      [[78, 232], [200, 240], [318, 232]].forEach(([a, b], n) => { const q = k(n); for (let m = 0; m < 9; m++) { const t = (now * 0.35 + m / 9) % 1; if (t > q * 1.1) continue; ell(lerp(200, a, t), lerp(104, b - 8, t), 1.9, 1.9); fill(`rgba(${WARM},${q * Math.sin(Math.PI * t)})`); } haze(a, b, 60 * q + 1, 46 * q + 1, 0.8 * q); one(a, b, LAMP, 9.5, 1, now + n); core(a, b, 10, q); });
      one(126, 246, LAMP, 5, 0.4 + 0.6 * k(0), now); bowl(104, 268, 1.4, 0); shape([[86, 252], [104, 252 - 26 * k(0), 122, 252]]); g.closePath(); fill('#c79a4e'); ink(WARM, k(0), 1); // 量粮食，量得满满的
      one(262, 252, LAMP, 5, 0.4 + 0.6 * k(1), now); at(222, 244, 0.95 * k(1), () => jar(0, 12, 26, 1)); bowl(246, 270, 1.1, k(1)); if (k(1) > 0.6) { g.beginPath(); g.moveTo(235, 242); g.quadraticCurveTo(246, 246, 246, 258); ink('150,196,246', 1, 2.2); }
      sheep(lerp(430, 344, k(2)), 266, 1, now, -1); one(lerp(456, 370, k(2)), 246, LAMP, 5.5, 1, now); // 走丢的羊送回来
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
