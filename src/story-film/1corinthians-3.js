// 《哥林多前书》第 3 章的画面：奶和干粮、栽种和浇水、根基和火、你们就是殿。都是保罗自己打的比方。
// 保罗 = 橙光，亚波罗 = 青，矶法 = 淡紫，众人 = 蓝白光；上帝给的、耶稣基督 = 金光；纷争 = 红。布景的画法从第 1 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { APOL, BRONZE, CEPH, CLAY, FAIR, PAUL, RED, WOOD, scatter, tools } from './1corinthians-1.js';

export const BEATS = [
  { at: '当作在基督里的婴孩', set: 'baby', dur: 6, p: {} },
  { at: '我给你们喝的是奶', set: 'baby', dur: 6.5, p: { milk: 1 } },
  { at: '既然有嫉妒、纷争', set: 'quarrel', dur: 6, p: {} },
  { at: '一个说「我是属保罗的」', set: 'quarrel', dur: 6, p: { side: 1 } },
  { at: '不过是仆人', set: 'field', dur: 6, p: { stage: 0 } },
  { at: '我栽种了', set: 'field', dur: 6.5, p: { stage: 1 } },
  { at: '亚波罗浇了水', set: 'field', dur: 6.5, p: { stage: 2 } },
  { at: '但使它生长的是上帝', set: 'field', dur: 7, p: { stage: 3 } },
  { at: '照自己的劳苦得自己的工钱', set: 'wage', dur: 6.5, p: {} },
  { at: '你们是上帝的田地', set: 'both', dur: 7, p: {} },
  { at: '像一个内行的建筑师傅', set: 'base', dur: 7, p: {} },
  { at: '没有人能另立根基', set: 'base', dur: 6, p: { glow: 1 } },
  { at: '有人用金、银、宝石', set: 'works', dur: 7, p: {} },
  { at: '这火要试验', set: 'works', dur: 6.5, p: { fire: 1 } },
  { at: '工程存得住', set: 'works', dur: 6.5, p: { fire: 0, ash: 1 } },
  { at: '只是像从火里经过', set: 'through', dur: 7, p: {} },
  { at: '你们是上帝的殿', set: 'temple', dur: 7.5, p: {} },
  { at: '如果有人毁坏上帝的殿', set: 'temple', dur: 6.5, p: { harm: 1 } },
  { at: '他就该变成愚蠢的', set: 'down', dur: 7, p: {} },
  { at: '落在他们自己的诡计里', set: 'trap', dur: 7, p: {} },
  { at: '主知道智慧人的想法', set: 'vapor', dur: 6.5, p: {} },
  { at: '不要拿人来夸口', set: 'yours', dur: 6.5, p: {} },
  { at: '是现在的事，是将来的事', set: 'all', dur: 8, p: {} },
  { at: '基督是属上帝的', set: 'belong', dur: 7.5, p: {} },
];
const START = { baby: { milk: 0 }, quarrel: { side: 0 }, field: { stage: 0 }, wage: {}, both: {}, base: { glow: 0 }, works: { fire: 0, ash: 0 }, through: {}, temple: { harm: 0 }, down: {}, trap: {}, vapor: {}, yours: {}, all: {}, belong: {} };

const PLANTS = scatter(23, 78, L, R, 206, 252, 17).sort((a, b) => a[1] - b[1]);
const INNER = scatter(17, 22, -58, 58, -50, 50, 19, (x, y) => Math.hypot(x, y * 1.1) < 58);
// 由人站成的殿：台阶、柱子、横梁，一共八十来个人
const TEMPLE = (() => { const out = []; for (let n = 0; n < 15; n++) out.push([92 + n * 15.4, 226]); for (let n = 0; n < 13; n++) out.push([108 + n * 15.4, 212]); for (const x of [120, 160, 240, 280]) for (let n = 0; n < 7; n++) out.push([x, 198 - n * 15]); for (let n = 0; n < 13; n++) out.push([108 + n * 15.4, 92]); for (let n = 0; n < 12; n++) out.push([115 + n * 15.4, 77]); const q = seeded(3); return out.map(([x, y]) => [x + (q() - 0.5) * 7, y + (q() - 0.5) * 6, L + q() * (R - L), 222 + q() * 30, q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, rage, ring, seg, sky } = K;
  const T = tools(K), { haze, ground, fade, poly, rays, flame, lamp, roll, house, feet } = T;
  const loaf = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); ell(0, -5, 12, 7); fill('#6d4a2c'); ink(CLAY, 0.95, 1.2); for (const d of [-5, 0, 5]) seg(d - 1.5, -9.5, d + 1.5, -4, CLAY, 0.85, 0.9); });
  /** 一株麦子：k 长到多高（0 种子 … 1 抽穗） */
  const wheat = (x, y, h, k, now, n = 0) => { if (k <= 0.02) return; const H = h * k, sw = Math.sin(now * 1.1 + n) * 2.4 * k, tx = x + sw; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.6, tx, y - H); ink(k > 0.75 ? GOLD : '170,212,140', 0.95, 1.4); for (const [t, e] of [[0.3, 1], [0.5, -1]]) { g.beginPath(); g.moveTo(x, y - H * t); g.quadraticCurveTo(x + e * 6, y - H * t - 7, x + e * 9 * k, y - H * t - 2); ink('170,212,140', 0.85, 1.1); } if (k > 0.6) { const m = cl((k - 0.6) / 0.4); for (let j = 0; j < 5; j++) for (const e of [-1, 1]) { ell(tx + e * 2.4, y - H - j * 4 + 6, 1.7 * m, 3 * m, e * 0.5); fill(`rgba(${GOLD},0.95)`); } } };
  /** 一块块石头砌的墙基 */
  const footing = (y, x0, x1, rows, k, gold) => { const w = 34, h = 16, total = rows * Math.ceil((x1 - x0) / w); let i = 0; for (let r = 0; r < rows; r++) for (let x = x0 - (r % 2) * w * 0.5; x < x1; x += w, i++) { const q = cl(k * (total + 2) * 1.1 - i), a = Math.max(x, x0), b = Math.min(x + w, x1); if (q <= 0 || b - a < 3) continue; const dy = (1 - ease(q)) * -70; g.beginPath(); g.rect(a, y - (r + 1) * h + dy, b - a - 1.5, h - 1.5); fill(gold > 0.4 ? '#6b5630' : '#2a3862'); ink(gold > 0.2 ? GOLD : LAMP, 0.95 * q, 1.3); if (b - a > 14) seg(a + 4, y - r * h - 5 + dy, b - 8, y - r * h - 5 + dy, gold > 0.2 ? GOLD : LAMP, 0.35 * q, 0.8); } };
  return {
    baby({ s, now, p }) {
      sky(0.6); const H = 214; ground(H); const sw = Math.sin(now * 1.2) * 0.05, m = p.milk;
      // 屋里一只编的摇篮，睡着很小的一点光
      lamp(56, H + 14, 0.9, now); haze(200, 180, 110, 0.6, LAMP);
      at(200, H + 8, sw, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 40 - 12, -7); g.quadraticCurveTo(e * 40, 7, e * 40 + 12, -7); ink(CLAY, 1, 3); } g.beginPath(); g.moveTo(-62, -52); g.quadraticCurveTo(-52, -8, -40, -8); g.lineTo(40, -8); g.quadraticCurveTo(52, -8, 62, -46); g.quadraticCurveTo(0, -26, -62, -52); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.7); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let n = -9; n < 10; n++) seg(n * 8 + (r % 2) * 4, -12 - r * 6, n * 8 + 5 + (r % 2) * 4, -14 - r * 6, CLAY, 0.55, 1); g.restore(); g.beginPath(); g.moveTo(-48, -42); g.quadraticCurveTo(0, -58, 52, -40); g.quadraticCurveTo(0, -24, -48, -42); fill('#3c4670'); ink(LAMP, 0.9, 1.2); });
      light(174 + sw * 200, H - 46, 5 + m * 1.4 * ramp(s, 3, 5), LAMP, 1);
      // 奶一口口喂给他；饼还放在高架子上，够不着
      fade(m, () => {
        poly([[288, 122], [288, 116], [382, 116], [382, 122]], WOOD, CLAY, 1, 1.3); seg(296, 122, 296, 136, CLAY, 0.9, 1.6); seg(374, 122, 374, 136, CLAY, 0.9, 1.6); loaf(312, 116, 1.15); loaf(338, 116, 1.15); loaf(325, 104, 1.15); jar(364, 116, 26);
        const k = ramp(s, 0.4, 2), jx = 126, jy = H - 78; at(jx, jy, 0.95 * k, () => { g.beginPath(); g.moveTo(-15, -16); g.quadraticCurveTo(-24, 12, -8, 16); g.lineTo(8, 16); g.quadraticCurveTo(22, 10, 13, -16); g.lineTo(22, -20); g.lineTo(-11, -20); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.6); g.beginPath(); g.arc(-19, -2, 8, 1.4, 4.9); ink(CLAY, 1, 1.6); });
        if (k > 0.8) { const x0 = jx + 28, y0 = jy + 5; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 13, y0 + 4, 170, H - 53); ink('246,244,236', 0.95, 2.6); for (let n = 0; n < 4; n++) { const q = (now * 1.5 + n / 4) % 1; ell(lerp(x0, 170, q), lerp(y0, H - 53, q * q), 1.8, 1.8); fill('rgba(255,255,250,0.95)'); } }
        light(98, H - 84, 8, PAUL, 1);
      });
    },
    quarrel({ s, now, p }) {
      const k = p.side; sky(0.6); const H = 208; hills(H - 6, L, R, 0.6); ground(H - 4); house(-90, H + 4, 70, 50); house(480, H + 4, 76, 54);
      // 中间裂开一道口子
      if (k > 0.02) { const pts = []; for (let n = 0; n < 9; n++) pts.push([200 + (n % 2 ? 4 : -4) + (n % 3) * 4, H - 4 + n * 11]); path(pts); ink('5,8,18', k, 7 * k); path(pts); ink(RED, 0.7 * k, 1); }
      // 一张桌子边的人，先是互相瞪眼，再分成两边
      fade(1 - k, () => { ell(200, 222, 62, 19); fill('#26304f'); ink(LAMP, 0.9, 1.5); jar(222, 226, 24); loaf(168, 224); loaf(184, 229); });
      const M = [[124, 214], [140, 238], [170, 249], [106, 236], [92, 220]], N = [[276, 214], [260, 238], [230, 249], [294, 236], [308, 220]], q = Math.sin(now * 8) * 1.4;
      [[M, PAUL, -1], [N, APOL, 1]].forEach(([list, c, e]) => { haze(200 + e * (100 + 30 * k), 226, 80, 0.6 * k, c); list.forEach(([x, y], n) => { const X = x + e * 34 * k + q * (n % 2 ? 1 : -1), fl = n < 3 ? 0.5 + 0.5 * ramp(s, 0.5, 3) : 0; light(X, y, 6, LAMP, (1 - k) * (1 - fl)); light(X, y, 6, RED, (1 - k) * fl); light(X, y, 6.2, c, k); if (n < 3) { const z = []; for (let m = 0; m < 5; m++) z.push([X - e * (11 + m * 5), y - 4 + (m % 2 ? 4 : -4)]); path(z); ink(RED, cl(s) * (0.5 + 0.5 * (1 - k)), 1.5); } }); });
    },
    field({ s, now, p, B }) {
      const st = p.stage, wet = cl(st - 1), grow = cl(st - 2), S = B.p.stage, w = ramp(s, 0.3, 5.4), H = 196; sky(0.9 + 0.1 * grow); hills(H - 4, L, R, 0.9); ground(H - 2, 0.6);
      g.fillStyle = '#2a2a38'; g.fillRect(L, H + 2, R - L, 400); haze(200, 30, 230, 0.85 * grow); haze(200, 226, 240, 0.4 * grow);
      for (let r = 0; r < 6; r++) { const y = H + 6 + r * 10 + r * r * 0.7, row = (d) => Array.from({ length: 63 }, (_, n) => [L + n * 20, y + d + Math.sin(n * 1.3 + r) * 1.5]); path(row(0)); ink('150,126,108', 0.75, 1.6); path(row(3)); ink('96,80,82', 0.8, 2.4); if (wet > 0) { path(row(6)); ink('96,150,214', 0.45 * wet, 2); } }
      PLANTS.forEach(([x, y, t], n) => { const f = (x - 20) / 360, on = S > 1 || (S === 1 && f < w); if (on && grow < 0.95) { ell(x, y + 1, 2.4, 1.6); fill(`rgba(255,226,158,${0.95 * (1 - grow)})`); } if (S === 2 && f < w) wheat(x, y, 40, 0.13, now, n); if (S === 3) wheat(x, y, 46 + t * 16, 0.13 + 0.87 * grow * (0.8 + 0.2 * t), now, n); });
      // 栽种的走一趟，浇水的走一趟；然后两个人都站到边上去
      const hoe = (x, y) => { seg(x + 7, y + 12, x + 15, y - 26, CLAY, 1, 2.2); path([[x + 15, y - 26], [x + 26, y - 22], [x + 25, y - 18]]); ink(LAMP, 1, 2.4); };
      const come = S === 0 ? 1 - ramp(s, 0.2, 3.4) : 0, px = S === 0 ? 142 - 130 * come : S === 1 ? lerp(18, 372, w) : 34, ax = S === 2 ? lerp(18, 350, w) : S < 2 ? 250 + 130 * come : 366, ay = S === 2 ? 218 : 213;
      if (S === 1 && w < 1) for (let n = 0; n < 6; n++) { const t = (now * 1.1 + n / 6) % 1; ell(px - 4 - n * 2 + Math.sin(n * 3) * 9, 216 + t * 18, 1.9, 1.9); fill(`rgba(255,226,158,${1 - t * 0.3})`); }
      light(px, 212, 8.5, PAUL, 1); if (S !== 1) hoe(px, 212);
      light(ax, ay, 8.5, APOL, S === 1 ? 0.35 : 1);
      if (S === 0) jar(ax + 20, 228, 30); else if (S === 2) { at(ax + 21, ay - 12, 1.9, () => jar(0, 13, 30)); for (let n = 0; n < 16; n++) { const t = (now * 1.3 + n / 16) % 1; ell(ax + 38 + t * 9 + Math.sin(n * 4) * 5, ay - 9 + t * t * 40, 1.7, 2.4); fill(`rgba(150,200,250,${1 - 0.5 * t})`); } } else if (S === 3) jar(ax - 20, 228, 28);
      if (grow > 0.01) for (let n = 0; n < 40; n++) { const t = (now * 0.2 + n * 0.381) % 1; ell(L + ((n * n * 137 + n * 197) % (R - L)), lerp(10, 200, t), 1.7, 1.7); fill(`rgba(255,226,158,${0.85 * grow * Math.sin(Math.PI * t)})`); }
    },
    wage({ s, now }) {
      sky(0.9); const H = 208; hills(H - 4, L, R, 0.8); ground(H - 2); haze(200, 30, 170, 0.6);
      // 收割完的田：两个人并排站着，各人面前是自己的工钱
      const sheaf = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (let n = -6; n <= 6; n++) { g.beginPath(); g.moveTo(n * 2.6, 0); const hy = -48 + n * n * 0.42; g.quadraticCurveTo(n * 0.6, -20, n * 2.9, hy); ink(GOLD, 0.9, 1.2); for (let j = 0; j < 3; j++) { ell(n * 2.9 + (j % 2 ? 1.5 : -1.5), hy - j * 4, 1.5, 2.8); fill(`rgba(${GOLD},0.95)`); } } seg(-9, -20, 9, -20, CLAY, 1, 3); });
      [[36, 222, 1.1], [88, 210, 0.85], [314, 210, 0.85], [366, 222, 1.1], [-40, 216, 1], [-110, 208, 0.8], [442, 216, 1], [516, 208, 0.85], [590, 216, 1]].forEach((a) => sheaf(...a));
      const j = ramp(s, 0.2, 1.8); haze(200, 200, 90, 0.7 * j); light(lerp(150, 184, j), 200 + Math.sin(now * 1.3), 10, PAUL, 1); light(lerp(250, 216, j), 200 + Math.sin(now * 1.3), 10, APOL, 1);
      for (const [x, cnt] of [[150, 11], [250, 8]]) for (let n = 0; n < cnt; n++) { const k = ramp(s, 1.6 + n * 0.32, 2.4 + n * 0.32); if (k <= 0) continue; const cx = x - 30 + (n % 3) * 22 + (n % 2) * 2, cy = 250 - Math.floor(n / 3) * 5, yy = cy - (1 - k) * 80; ell(cx, yy + 2, 9.5, 4); fill('#59617e'); ell(cx, yy, 9.5, 4); fill('#aab2ca'); ink(LAMP, k, 1.2); }
    },
    both({ s, now }) {
      sky(1); const H = 206; hills(H - 6, L, R, 0.8); ground(H - 4); haze(200, 40, 220, 0.6);
      // 左边是长着麦子的田，右边是正在起的房子；田里、墙边都是他们这些人
      const k = ramp(s, 0.3, 4); PLANTS.forEach(([x, y, t], n) => { if (x < 186) wheat(x, y, 44 + t * 14, k * (0.85 + 0.15 * t), now, n); });
      footing(H + 40, 222, 392, 7, ramp(s, 0.6, 5.4), 0); footing(H + 40, 424, 700, 5, 1, 0);
      fade(ramp(s, 5.2, 6.6), () => { g.beginPath(); g.rect(290, H + 1, 34, 39); fill('#0a1022'); ink(GOLD, 1, 1.4); haze(307, H + 20, 40, 0.8); });
      [[40, 246], [84, 238], [126, 248], [164, 240], [-60, 242], [-120, 236], [240, 255], [276, 258], [342, 257], [378, 254], [460, 256], [540, 256]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 1));
      light(186, 226, 7, PAUL, 1); light(208, 232, 7, APOL, 1);
    },
    base({ s, now, p, B }) {
      const q = p.glow, late = !!B.p.glow, k = late ? 1 : ramp(s, 0.2, 5.2), H = 188; sky(0.9); hills(H - 6, L, R, 0.7); ground(H - 4);
      // 剖开的地：根基一块块放进挖好的沟里
      poly([[58, H - 2], [70, 246], [330, 246], [342, H - 2]], '#0a1022', PALE, 0.8, 1.3); for (let n = 0; n < 40; n++) { const x = L + n * 31; if (x > 36 && x < 352) continue; seg(x, H + 12 + (n % 4) * 9, x + 12, H + 16 + (n % 4) * 9, CLAY, 0.28, 1.1); }
      haze(200, 222, 210, 0.9 * q); footing(246, 74, 326, 3, k, q);
      if (q > 0.3) for (let n = 0; n < 9; n++) { const x = 80 + n * 30; seg(x, 192, x, 170 - 14 * Math.abs(Math.sin(now * 0.9 + n)), GOLD, 0.8 * (q - 0.3), 1.5); }
      // 拉直的绳子和铅锤：内行的师傅
      seg(48, H - 34, 48, H, CLAY, 1, 2.6); seg(352, H - 34, 352, H, CLAY, 1, 2.6); seg(48, H - 28, 352, H - 28, CLAY, 0.9, 1.1); const sw = Math.sin(now * 1.6) * 3; seg(200, H - 28, 200 + sw, H - 6, CLAY, 0.9, 1); poly([[196 + sw, H - 6], [204 + sw, H - 6], [200 + sw, H + 5]], '#7a5638', BRONZE, 1, 1.2);
      light(28, H - 9, 8.5, PAUL, 1); const o = late ? 1 : ramp(s, 4.6, 6.4); [[372, H - 8], [388, H - 14], [404, H - 7], [428, H - 9]].forEach(([x, y]) => light(x, y, 5.6, LAMP, 0.25 + 0.75 * o));
      // 别人在上面起墙
      fade(o, () => { for (const x of [86, 238]) for (let r = 0; r < 2; r++) for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(x + n * 26, 184 - r * 14, 24, 13); fill('#26345e'); ink(LAMP, 0.95, 1.1); } });
    },
    works({ s, now, p, B }) {
      const f = p.fire, a = p.ash, S = !!B.p.fire, A = !!B.p.ash, X = [40, 104, 168, 232, 296, 360], H = 222; sky(0.8 - 0.3 * f); hills(H - 14, L, R, 0.5); ground(H + 2);
      g.beginPath(); g.rect(L, H, R - L, 14); fill('#6b5630'); ink(GOLD, 1, 1.4); for (let n = 0; n < 32; n++) seg(L + n * 40, H, L + n * 40, H + 14, GOLD, 0.6, 1); haze(200, H + 8, 200, 0.35); haze(200, 160, 260, 0.6 * f, '238,128,64');
      const burn = A ? 1 : S ? ramp(s, 3, 6.2) * 0.7 : 0;
      X.forEach((x, n) => {
        const k = S || A ? 1 : ramp(s, 0.2 + n * 0.75, 1.4 + n * 0.75), y = H, lost = n > 2 ? burn : 0;
        fade(k * (1 - lost), () => at(x, y, 0, () => {
          g.scale(1, 1 - lost * 0.7);
          if (n < 2) { const c = n ? '222,232,250' : GOLD, d = n ? '#76809c' : '#8a6a2c'; for (let r = 0; r < 5; r++) for (let m = 0; m < 2; m++) { const bx = -24 + m * 24 + (r % 2 ? 4 : 0); g.beginPath(); g.rect(bx, -16 - r * 16, 21, 14); fill(d); ink(c, 1, 1.5); seg(bx + 4, -12 - r * 16, bx + 14, -12 - r * 16, FAIR, 0.8, 1.2); } }
          if (n === 2) { const C = ['206,92,108', '92,188,158', '98,142,232', '188,150,238', '226,190,110']; for (let r = 0; r < 4; r++) for (let m = 0; m < 2; m++) { const u = r * 2 + m, cx = -12 + m * 23 + (r % 2 ? 3 : -2), cy = -10 - r * 19, c = C[u % 5], z = [1.1, 0.8, 0.9, 1.15][u % 4]; if (u % 3 === 1) { ell(cx, cy, 10 * z, 8 * z); fill(`rgba(${c},0.6)`); ink(c, 1, 1.4); g.beginPath(); g.arc(cx, cy, 6 * z, 3.4, 4.8); ink(FAIR, 0.9, 1.3); continue; } poly([[cx - 10, cy], [cx - 5, cy - 9], [cx + 5, cy - 9], [cx + 10, cy], [cx + 5, cy + 9], [cx - 5, cy + 9]], `rgba(${c},0.55)`, c, 1, 1.4); seg(cx - 5, cy - 9, cx, cy, FAIR, 0.6, 0.8); seg(cx + 5, cy - 9, cx, cy, FAIR, 0.6, 0.8); seg(cx, cy, cx, cy + 9, FAIR, 0.5, 0.8); } }
          if (n === 3) for (let r = 0; r < 6; r++) { g.beginPath(); g.roundRect(-27, -13 - r * 13, 54, 11.5, 5); fill('#4a3428'); ink(BRONZE, 1, 1.4); ell(r % 2 ? 23 : -23, -7 - r * 13, 3.4, 4.6); ink(BRONZE, 1, 1); seg(-14, -9 - r * 13, 14, -8 - r * 13, BRONZE, 0.5, 0.8); }
          if (n === 4) { const q = seeded(9); for (let m = 0; m < 64; m++) { const u = q() * 2 - 1, h = (30 + q() * 44) * (1 - Math.abs(u) * 0.45); g.beginPath(); g.moveTo(u * 24, 0); g.quadraticCurveTo(u * 25, -h * 0.6, u * 30 + (q() - 0.5) * 12, -h); ink(m % 3 ? '120,176,104' : '170,220,144', 0.95, 1.5); } }
          if (n === 5) for (const [bx, by] of [[-13, 0], [13, 0], [0, -34]]) { for (let m = -4; m <= 4; m++) seg(bx + m * 2.4, by, bx + m * 3 + (m % 2), by - 32, '236,208,132', 0.95, 1.4); seg(bx - 11, by - 15, bx + 11, by - 15, CLAY, 1, 2.4); }
        }));
        if (lost > 0.05) { g.beginPath(); g.ellipse(x, y, 28, 8 * lost, 0, Math.PI, TAU); fill('#3a3d4c'); ink(PALE, 0.7 * lost, 1); for (let m = 0; m < 5; m++) { const t = (now * 0.2 + m / 5 + n * 0.1) % 1; ell(x + Math.sin(m * 3 + t * 4) * 12, y - 8 - t * 60, 2 + t * 5, 2 + t * 4); fill(`rgba(${PALE},${0.16 * lost * (1 - t)})`); } }
        if (f > 0.02) for (let m = 0; m < 4; m++) { const h = (52 + (m % 2) * 20) * (n > 2 ? 1.3 : 0.6) * f * (0.85 + 0.15 * Math.sin(now * 5 + m * 2 + n)); flame(x - 21 + m * 14, y, h, 9, now * 4 + m + n, '232,110,60', 0.6); flame(x - 21 + m * 14, y, h * 0.6, 5.5, now * 5 + m * 2 + n, '250,200,110', 0.7); }
        const c = a * ramp(s, 0.8, 3); light(x, 247, 6, LAMP, 1 - (n < 3 ? c : 0.55 * a)); if (n < 3) { light(x, 247, 7, GOLD, c); haze(x, y - 40, 60, 0.6 * a); }
      });
    },
    through({ s, now }) {
      sky(0.4); const H = 224; hills(H - 10, L, R, 0.4); ground(H - 6); const k = ramp(s, 0.6, 5.6), x = lerp(116, 326, k); haze(190, 166, 190, 0.7, '238,128,64');
      // 背后是烧成灰的工程；他自己空着手，从火里走了出来
      for (const [a, b, h] of [[34, 14, 22], [66, 20, 36], [92, 12, 16], [-30, 18, 26], [-80, 14, 18]]) poly([[a - b, H + 4], [a - b * 0.8, H - h], [a - b * 0.2, H - h * 0.55], [a + b * 0.3, H - h * 0.9], [a + b, H + 4]], '#20222f', PALE, 0.55, 1);
      const F = (lo, hi, z, al) => { for (let n = lo; n < hi; n++) { const fx = 138 + n * 13, h = (128 - Math.abs(n - 5) * 11) * z * (0.86 + 0.14 * Math.sin(now * 4 + n * 2)); flame(fx, H, h, 13, now * 3 + n * 1.9, '226,104,60', al); flame(fx, H, h * 0.55, 8, now * 4 + n * 2.3, '248,190,100', al); } };
      F(0, 11, 1, 0.5); haze(x, 200, 60, 0.9 * cl((k - 0.75) * 4)); light(x, 200, 10, LAMP, 1); light(x, 200, 10, GOLD, ramp(k, 0.8, 1)); F(1, 10, 0.5, 0.38); feet(100, x - 8, H + 18, 1, 0.75);
      for (let n = 0; n < 22; n++) { const t = (now * 0.24 + n * 0.173) % 1; ell(200 + Math.sin(n * 4.7 + t * 5) * (44 + t * 40), H - 60 - t * 150, 1.4, 1.4); fill(`rgba(248,190,100,${1 - t})`); }
    },
    temple({ s, now, p, B }) {
      const h = p.harm, late = !!B.p.harm, k = late ? 1 : ramp(s, 0.2, 4), lit = late ? 1 : ramp(s, 4, 6.4), H = 232; sky(0.9); hills(H - 12, L, R, 0.6); ground(H - 8);
      // 一个个人走到一起，站成了一座殿；里面住着金光
      if (h > 0.01) { haze(200, 156, 300, h); fade(h, () => rays(200, 150, 128, 176, now, 0.8)); }
      haze(200, 156, 180, 0.9 * lit); fade(lit, () => rays(200, 156, 22, 46, now, 0.9)); light(200, 156, 15, GOLD, lit);
      fade((k - 0.8) * 5, () => { for (const x of [120, 160, 240, 280]) { g.beginPath(); g.rect(x - 10, 100, 20, 106); fill('#25345e'); ink(LAMP, 0.6, 1); for (const d of [-4, 4]) seg(x + d, 102, x + d, 204, LAMP, 0.25, 0.7); } for (const [x, y, w, hh] of [[98, 68, 204, 33], [98, 205, 204, 14], [82, 219, 236, 14]]) { g.beginPath(); g.rect(x, y, w, hh); fill('#25345e'); ink(LAMP, 0.6, 1); } });
      TEMPLE.forEach(([x, y, x0, y0, t]) => { const q = ease(cl(k * 1.5 - t * 0.5)); light(lerp(x0, x, q), lerp(y0, y, q) - Math.sin(Math.PI * q) * 14, 3.2 + t * 1.6, LAMP, 1); });
      // 要毁坏它的，撞上去，自己碎了
      if (h > 0.02) for (const [e, y, d] of [[-1, 130, 0], [1, 170, 0.8], [-1, 196, 1.5]]) { const t = s - 0.4 - d, a = cl(t / 1.4), b = cl((t - 1.4) / 1.6), hx = 200 + e * 106, x = lerp(200 + e * 230, hx, a * a); if (a > 0 && b <= 0) { light(x, y, 11, RED, h); at(x, y, 0, () => { g.scale(1.4, 1.4); rage(0, 0, h); }); } if (b > 0) { ring(200 + e * (140 + d * 28), 236 + d * 11, 9 * b, RED, b, 2); if (b > 0) for (let n = 0; n < 14; n++) { const u = e > 0 ? -1.3 + n * 0.2 : Math.PI - 1.3 + n * 0.2, r = (18 + (n % 4) * 11) * ease(b); ell(hx + Math.cos(u) * r, y + Math.sin(u) * r + b * b * (232 - y) * 0.6, 3.8, 3); fill(`rgba(${RED},${lerp(1, 0.8, b)})`); } } }
    },
    down({ s, now }) {
      sky(0.8); const H = 224; hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.8, 4.2), v = ramp(s, 4, 6.4);
      // 站在自己那堆学问上的人，一级一级走下来，走到地上，才亮成金色
      for (let n = 0; n < 6; n++) poly([[60, H + 4 - n * 20], [60, H - 16 - n * 20], [258 - n * 28, H - 16 - n * 20], [258 - n * 28, H + 4 - n * 20]], '#22305a', LAMP, 0.85, 1.2);
      for (const [x, y] of [[76, 0], [104, 0], [90, 11]]) roll(x, H - 122 - y, 26, 5, 1);
      const V = [[90, H - 148], [130, H - 105], [158, H - 85], [186, H - 65], [214, H - 45], [242, H - 25], [296, H + 8]], t = k * 6, i = Math.min(5, Math.floor(t)), fr = cl(t - i);
      const x = lerp(V[i][0], V[i + 1][0], fr), y = lerp(V[i][1], V[i + 1][1], fr * fr) - Math.sin(Math.PI * fr) * 5; haze(x, y, 110, 0.9 * v); light(x, y, 9, LAMP, 1 - v); light(x, y, 10, GOLD, v); fade(v, () => rays(x, y, 17, 31, now, 0.8));
      [[340, 246], [364, 236], [388, 247], [262, 250], [-50, 240], [450, 240], [500, 248]].forEach(([a, b]) => light(a, b, 5, LAMP, 0.9));
    },
    trap({ s }) {
      sky(0.6); const H = 176; hills(H - 6, L, R, 0.7); g.fillStyle = '#17223f'; g.fillRect(L, H - 4, R - L, 400); seg(L, H - 4, R, H - 4, PALE, 0.8, 1.2); for (let n = 0; n < 50; n++) { const x = L + n * 25; if (x < 136 || x > 256) seg(x, H + 14 + ((n * 7) % 5) * 13, x + 10, H + 17 + ((n * 7) % 5) * 13, CLAY, 0.22, 1); }
      // 他挖了坑，铺上树枝等别人；绕了一圈，自己掉进去
      poly([[148, H - 4], [158, 250], [242, 250], [252, H - 4]], '#070b18', PALE, 0.9, 1.4); const lay = ramp(s, 0.2, 1.8), fall = ramp(s, 3.7, 4.7), br = cl((s - 3.7) / 0.6);
      for (let n = 0; n < 9; n++) { const q = cl(lay * 9 - n), x = 146 + n * 12.5, d = br * (n % 2 ? 1 : -1); if (q <= 0) continue; at(x + 5, lerp(H - 5, 236 - (n % 3) * 7, br * br), d * (0.5 + n * 0.12), () => { seg(-15, 0, 15, -2, CLAY, 0.95 * q, 2.2); seg(-4, 0, -9, -6, CLAY, 0.9 * q, 1.3); seg(5, -1, 9, -8, CLAY, 0.9 * q, 1.3); ell(9, -8, 3.6, 1.8, -0.7); fill(`rgba(120,164,112,${0.95 * q})`); ell(-9, -6, 3.6, 1.8, 0.7); fill(`rgba(120,164,112,${0.95 * q})`); }); }
      const x = s < 2.7 ? lerp(268, 312, ramp(s, 1.9, 2.7)) : lerp(312, 200, ramp(s, 2.8, 3.8)), y = lerp(H - 14, 226, fall * fall); feet(312, 250, H + 6, ramp(s, 2.8, 3.6), 0.8); light(x, y, 9, LAMP, 1);
      for (let n = 0; n < 9; n++) { const t = cl((s - 4.6) / 1.6); if (t > 0 && t < 1) { ell(200 + (n - 4) * 9 * (0.6 + t), 236 - Math.sin(Math.PI * t) * 26, 2.4, 2.4); fill(`rgba(${PALE},${0.6 * (1 - t)})`); } }
      // 挖坑的铲子还插在边上
      seg(346, H - 8, 352, H - 58, CLAY, 1, 2.6); poly([[339, H - 16], [353, H - 14], [349, H + 2], [341, H]], '#4a5a8a', LAMP, 1, 1.3); g.beginPath(); g.ellipse(296, H - 3, 24, 13, 0, Math.PI, TAU); fill('#2b3350'); ink(CLAY, 0.8, 1.1);
    },
    vapor({ s, now }) {
      sky(0.9); const H = 220; hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.3, 2.4), blow = ramp(s, 2.6, 6);
      haze(200, 10, 210, 0.75); rays(200, 6, 30, 62, now, 0.7); light(200, 6, 17, GOLD, 1);
      // 他们的念头：头上升起一缕缕烟，风一过就散
      [[84, 0], [200, 1], [316, 2], [-60, 1], [460, 0]].forEach(([x, m]) => {
        light(x, H + 8, 9, LAMP, 1); roll(x + 24, H + 16, 26, 4.5); const q = seeded(m + 3);
        for (let n = 0; n < 7; n++) { const d = q(), ph = q() * 9, sp = (n - 3) * 7, b = cl(blow * 1.6 - d * 0.6), pts = []; for (let v = 0; v <= 1.001; v += 0.04) { const u = v * k; pts.push([x + sp * u + Math.sin(u * 7 + ph - now * 0.9) * (4 + u * 17) + b * u * (90 + d * 70), H - 6 - u * (112 + d * 26) + b * u * 26]); } path(pts); ink('150,166,206', 0.13 * (1 - b), 9); path(pts); ink(PALE, 0.8 * (1 - b), 1.4); }
      });
    },
    yours({ s, now }) {
      sky(0.9); const H = 206; hills(H - 6, L, R, 0.7); ground(H - 4); const k = ramp(s, 0.6, 4), C = [[PAUL, 92], [APOL, 200], [CEPH, 308]];
      // 三位老师不站在台上了：从高处走下来，各提一盏灯，照着大家
      C.forEach(([, x]) => { poly([[x - 23, H + 4], [x - 23, H - 62], [x + 23, H - 62], [x + 23, H + 4]], '#1f2c52', PALE, 0.7, 1.1); poly([[x - 29, H - 62], [x - 29, H - 69], [x + 29, H - 69], [x + 29, H - 62]], '#2b3b68', PALE, 0.8, 1.1); });
      [[38, 240], [60, 250], [122, 250], [164, 252], [236, 240], [262, 252], [280, 246], [378, 250], [394, 238], [-40, 244], [-90, 238], [440, 244], [500, 238]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 0.55 + 0.45 * k));
      C.forEach(([c, x], n) => { const q = ramp(s, 0.6 + n * 0.5, 3 + n * 0.5), X = x + Math.sin(q * Math.PI / 2) * 42, y = lerp(H - 80, 232, q * q); haze(X, y, 74, 0.7 * q, c); fade(q, () => lamp(X + 22, 243, 0.6, now, q)); light(X, y, 9.5, c, 1); });
    },
    all({ s, now }) {
      sky(1); const H = 186, d = ramp(s, 5.2, 7.4), X = [44, 122, 204, 284, 364]; haze(364, H - 6, 70 + 60 * d, 0.95 * d);
      if (d > 0) fade(d, () => { light(X[4], H - 14, 16, GOLD, 1); for (let n = 0; n < 11; n++) { const t = Math.PI + (n + 0.5) / 11 * Math.PI; seg(X[4] + Math.cos(t) * 24, H - 14 + Math.sin(t) * 24, X[4] + Math.cos(t) * 40, H - 14 + Math.sin(t) * 40, GOLD, 0.9, 1.4); } });
      hills(H, L, R, 1); ground(H - 2, 0.7);
      // 山和海（世界）、发芽的树（生）、石头封口的坟（死）、眼前的灯（现在）、天边要出来的太阳（将来）
      const on = (n, f) => { const q = ramp(s, 0.2 + n * 1.1, 1.6 + n * 1.1); haze(X[n], H + 10, 58, 0.55 * q); fade(0.15 + 0.85 * q, () => f(X[n], q)); };
      on(0, () => { poly([[8, H + 14], [30, H - 32], [40, H - 20], [54, H - 46], [82, H + 14]], '#25345e', LAMP, 1, 1.5); for (let n = 0; n < 3; n++) { const pts = []; for (let x = 4; x <= 88; x += 6) pts.push([x, H + 20 + n * 6 + Math.sin(x * 0.18 + now * 2 + n) * 2]); path(pts); ink('120,176,240', 1, 1.5); } });
      on(1, (x, q) => { const y = H + 32, h = 24 + 30 * q; seg(x, y, x, y - h, '170,212,140', 1, 2.6); for (const [t, e] of [[0.35, 1], [0.5, -1], [0.68, 1], [0.82, -1], [1, 0.4]]) { const lx = x + e * 11, ly = y - h * t - 5; seg(x, y - h * t, lx, ly, '170,212,140', 1, 1.4); ell(lx + e * 4, ly - 2, 8, 4, -e * 0.5); fill('#3c6a48'); ink('170,212,140', 1, 1.2); } ell(x, y + 2, 20, 5); fill('#4a3a38'); ink(CLAY, 0.8, 1); });
      on(2, (x) => { const y = H + 34; g.beginPath(); g.moveTo(x - 40, y); g.quadraticCurveTo(x - 34, y - 52, x, y - 54); g.quadraticCurveTo(x + 36, y - 52, x + 40, y); g.closePath(); fill('#222f56'); ink(LAMP, 1, 1.5); poly([[x - 14, y], [x - 14, y - 32], [x + 10, y - 32], [x + 10, y]], '#050812', LAMP, 1, 1.3); ell(x + 11, y - 15, 16, 16); fill('#3a4770'); ink(LAMP, 1, 1.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x + 11, y - 15, 11 - n * 3.4, 0.4 + n, 2.2 + n); ink(LAMP, 0.55, 0.9); } });
      on(3, (x, q) => lamp(x + 3, H + 34, 1, now, q));
      [[60, 246], [98, 252], [142, 246], [180, 253], [222, 246], [262, 253], [300, 247], [340, 252], [374, 245], [-40, 242], [-100, 236], [440, 242], [500, 236]].forEach(([x, y]) => light(x, y, 5.6, LAMP, 1));
    },
    belong({ s, now }) {
      sky(1); const H = 238; hills(H - 6, L, R, 0.6); ground(H - 4); const a = ramp(s, 0.3, 2.6), b = ramp(s, 3, 6), X = 200, Y = 146;
      // 一层在一层里面：众人在金光里，金光在更大的白光里
      haze(X, Y, 330 * b, 0.95 * b, FAIR); for (let n = 0; n < 44; n++) { const t = (now * 0.12 + n * 0.381) % 1; ell(L + ((n * n * 137 + n * 311) % (R - L)), lerp(-40, 236, t), 2, 2); fill(`rgba(${FAIR},${0.9 * b * Math.sin(Math.PI * t)})`); } haze(X, 84, 300, 0.8 * b, FAIR); haze(X, Y, 40 + 110 * a, 0.95 * a); light(X, 92, 13, GOLD, a); fade(a, () => rays(X, 92, 22, 38, now, 0.8));
      INNER.forEach(([x, y, t], n) => { const q = ease(cl(a * 1.6 - t * 0.6)); light(lerp(X + (n - 11) * 34, X + x * 1.7, q), lerp(246, 172 + y * 0.72, q), 5, LAMP, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
