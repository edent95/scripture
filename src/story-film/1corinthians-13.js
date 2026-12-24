// 《哥林多前书》第 13 章的画面：没有爱会怎样、爱是怎样的、什么会过去。没有情节，只画保罗自己举的东西和他说的关系。
// 从头到尾同一套说法：爱 = 金光；人（保罗说的「我」、众人）= 蓝白光；没有爱的人 = 中间空着一个黑洞；
// 发怒、恶、不义 = 红；信 = 蓝白，望 = 青；面对面的那一位只画一团很大的白光，不画样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { cursive, rollEnd } from './1corinthians-1.js';

export const BEATS = [
  { at: '这是一封信里的一段', set: 'letter', dur: 6.5, p: {} },
  { at: '人的方言和天使的方言', set: 'voices', dur: 6.5, p: {} },
  { at: '鸣响的铜器', set: 'brass', dur: 6, p: {} },
  { at: '也明白一切奥秘', set: 'scrolls', dur: 7, p: {} },
  { at: '能够把山挪开', set: 'mount', dur: 7.5, p: {} },
  { at: '都拿去给人吃', set: 'bread', dur: 7, p: {} },
  { at: '交出自己的身体', set: 'fire', dur: 6.5, p: {} },
  { at: '爱是长久忍耐', set: 'pair', dur: 8, p: {} },
  { at: '爱是仁慈', set: 'pair', dur: 6, p: { kind: 1 } },
  { at: '爱不嫉妒', set: 'row', dur: 6, p: { star: 1 } },
  { at: '不自夸，不自大', set: 'row', dur: 6, p: { puff: 1 } },
  { at: '不求自己的益处', set: 'table', dur: 7.5, p: {} },
  { at: '不轻易动怒', set: 'anger', dur: 6, p: {} },
  { at: '不记别人的恶', set: 'tablet', dur: 7.5, p: {} },
  { at: '却与真理一同欢喜', set: 'scale', dur: 7.5, p: {} },
  { at: '凡事包容', set: 'roof', dur: 7, p: {} },
  { at: '爱永不落空', set: 'pass', dur: 5, p: { up: 1 } },
  { at: '方言终要停止', set: 'pass', dur: 7.5, p: { up: 1, out: 1 } },
  { at: '我们知道的只是一部分', set: 'whole', dur: 5.5, p: { part: 1 } },
  { at: '等那完全的来到', set: 'whole', dur: 7, p: { part: 1, all: 1 } },
  { at: '我还是孩子的时候', set: 'child', dur: 6.5, p: {} },
  { at: '既长大成人', set: 'child', dur: 6, p: { grown: 1 } },
  { at: '对着镜子看', set: 'mirror', dur: 6, p: {} },
  { at: '面对面', set: 'mirror', dur: 6, p: { face: 1 } },
  { at: '完全知道', set: 'mirror', dur: 7, p: { face: 1, know: 1 } },
  { at: '信、望、爱这三样', set: 'three', dur: 6, p: { up: 1 } },
  { at: '最大的是爱', set: 'three', dur: 7, p: { up: 1, big: 1 } },
];
const START = { letter: { x: 0 }, voices: { x: 0 }, brass: { x: 0 }, scrolls: { x: 0 }, mount: { x: 0 }, bread: { x: 0 }, fire: { x: 0 }, pair: { kind: 0 }, row: { star: 0, puff: 0 }, table: { x: 0 }, anger: { x: 0 }, tablet: { x: 0 }, scale: { x: 0 }, roof: { x: 0 }, pass: { up: 0, out: 0 }, whole: { part: 0, all: 0 }, child: { grown: 0 }, mirror: { face: 0, know: 0 }, three: { up: 0, big: 0 } };

const RED = '226,104,80', TEAL = '112,208,200', BRONZE = '222,156,96', FAIR = '255,240,212', LAND = '#111a33', BODY = '#1a2748';
const VOICES = [LAMP, '176,166,232', TEAL, '240,176,130', '170,212,140', '226,160,190'];
// 众人：随手站着，不排成队
const CROWD = (() => { const q = seeded(47), out = []; for (let t = 0; t < 4000 && out.length < 34; t++) { const x = L + q() * (R - L), y = 214 + q() * 34; if (Math.abs(x - 200) < 62 || x > 388 && x < 412 || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.6) < 25)) continue; out.push([x, y, q() * 9]); } return out.sort((a, b) => Math.abs(a[0] - 200) - Math.abs(b[0] - 200)); })();
// 卷轴里一行行的字：长短不一的短笔画，认不出是什么字
const LINES = (() => { const q = seeded(29); return Array.from({ length: 12 }, () => { const out = []; let x = 0; while (x < 1) { const w = 0.03 + q() * 0.07; out.push([x, Math.min(1, x + w), q()]); x += w + 0.025; } return out; }); })();
const MARKS = (() => { const q = seeded(63); return Array.from({ length: 38 }, (_, n) => [q() * 3 - 1.5, q() * 4 - 2, n]); })();
const GUST = (() => { const q = seeded(17); return Array.from({ length: 46 }, () => [q(), q(), q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, rage, ring, seg, shout, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha = cl(a); f(); g.restore(); };
  /** 没有爱的「我」：蓝白光，中间是空的。gone 1 = 只剩一圈 */
  const hollow = (x, y, r = 9, gone = 0) => { haze(x, y, r * 2.4, 0.5 * (1 - gone), LAMP); for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + 0.3; g.beginPath(); g.arc(x, y, r, a, a + (n % 2 ? 0.45 : 0.75)); ink(LAMP, lerp(1, 0.55, gone), 2.2); } }; // 空的光：只剩断断续续的一圈边，中间什么也没有
  const love = (x, y, r, now, a = 1) => { haze(x, y, r * 7, 0.45 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  const loaf = (x, y, z = 1, a = 1) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = a; ell(0, -4, 9, 5.4); fill('#6d4a2c'); ink('240,196,140', 0.95, 1.1); for (const d of [-4, 0, 4]) seg(d - 1.2, -7.4, d + 1.2, -3, '240,196,140', 0.8, 0.8); g.globalAlpha = 1; });
  /** 一卷摊开的纸草：中心在 (x, y)，open 摊开多少，write 写了多少行 */
  const scroll = (x, y, w, h, open, a = 1, write = 1, kind = 0) => fade(a, () => {
    const k = Math.max(0.04, open), W = (w / 2) * k;
    g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); fill('#3a3650'); ink(FAIR, 0.85, 1.1);
    for (let n = 0; n < 9; n++) seg(x - W, y - h / 2 + (n + 0.5) * (h / 9), x + W, y - h / 2 + (n + 0.5) * (h / 9), FAIR, 0.07, 0.5);
    g.save(); g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); g.clip();
    if (kind === 1) { const S = [[-0.32, 0.2], [-0.16, -0.2], [0.02, 0.02], [0.17, -0.28], [0.34, 0.1], [0.06, 0.33]]; path(S.slice(0, 5).map(([a1, b]) => [x + a1 * w, y + b * h])); ink(GOLD, 0.7, 0.9); S.forEach(([a1, b]) => { ell(x + a1 * w, y + b * h, 2.6, 2.6); fill(`rgba(${FAIR},1)`); }); }
    else if (kind === 2) { for (const [u, v, r] of [[-0.36, -0.2, 2], [-0.27, 0.22, 1.5], [-0.17, -0.05, 2.8], [-0.05, 0.28, 1.6], [-0.02, -0.28, 1.8], [0.09, 0.04, 2.2], [0.2, -0.18, 1.5], [0.26, 0.24, 2.6], [0.37, -0.02, 1.8]]) { const X = x + u * w, Y = y + v * h; if (r > 2.1) for (const [c, d] of [[1, 0], [0, 1]]) seg(X - c * r * 2.4, Y - d * r * 2.4, X + c * r * 2.4, Y + d * r * 2.4, GOLD, 0.8, 0.9); ell(X, Y, r, r); fill(`rgba(${FAIR},1)`); } }
    else { const rows = Math.max(3, Math.floor((h - 14) / 11)), pad = w * 0.12; for (let n = 0; n < rows; n++) for (const [a1, b1, t] of LINES[n % 12]) { if ((n + a1) / rows > write) continue; const x0 = x - w / 2 + pad + a1 * (w - pad * 2), x1 = x - w / 2 + pad + b1 * (w - pad * 2), yy = y - h / 2 + 12 + n * 11; g.beginPath(); cursive(g, x0, yy + 1, x1 - x0, n * 3 + a1 * 11, 1.35); ink(LAMP, 0.9, 1); } }
    g.restore();
    rollEnd(K, x + W, y, h, lerp(7.5, 5.5, k), '#5a5070');
  });
  /** 一股说话声：从 a 到 b 的波浪线 */
  const strand = (ax, ay, bx, by, k, now, c, a, amp, f, w = 1.6) => { const d = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / d, ny = (bx - ax) / d, pts = []; for (let m = 0; m <= 44; m++) { const t = (m / 44) * k, e = Math.sin(Math.PI * cl(t)) ** 0.6 * amp * Math.sin(t * d * f - now * 3.2); pts.push([lerp(ax, bx, t) + nx * e, lerp(ay, by, t) + ny * e]); } path(pts); ink(c, a * 0.2, w * 3.4); path(pts); ink(c, a, w); };
  const flame = (x, y, h, w, t, c, a) => { const d = Math.sin(t) * w * 0.35; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.3, y - h * 0.45, x - w * 0.2 + d, y - h * 0.5, x + d * 1.6, y - h); g.bezierCurveTo(x + w * 0.5 + d, y - h * 0.55, x + w * 1.3, y - h * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${a})`); };
  const basket = (x, y, w) => { g.beginPath(); g.moveTo(x - w, y - w * 0.62); g.quadraticCurveTo(x - w * 0.86, y, x - w * 0.6, y); g.lineTo(x + w * 0.6, y); g.quadraticCurveTo(x + w * 0.86, y, x + w, y - w * 0.62); g.closePath(); fill('#2a2f4c'); ink(GOLD, 0.95, 1.4); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let n = -8; n < 9; n++) seg(x + n * 8 + (r % 2) * 4, y - r * 6 - 2, x + n * 8 + 5 + (r % 2) * 4, y - r * 6 - 4, GOLD, 0.5, 0.9); g.restore(); };

  return {
    letter({ s, now }) {
      sky(0.7); const H = 218; ground(H);
      const k = ramp(s, 0, 1.8), w = cl((s - 1.4) / 4.6);
      haze(312, 176, 150, 0.5, '244,176,96');
      scroll(182, 143, 196, 140, k, 1, w);
      // 芦苇笔跟着写到哪里
      const rows = 11, r = Math.min(rows - 0.02, w * rows), x = 182 - 98 + 23.5 + (r % 1) * 149, y = 143 - 70 + 12 + Math.floor(r) * 11;
      if (k > 0.98 && w < 1) { seg(x, y, x + 17, y - 30, GOLD, 1, 2.6); seg(x, y, x + 3, y - 5, FAIR, 1, 1.2); } else if (w >= 1) seg(196, H + 12, 236, H + 6, GOLD, 1, 2.8);
      // 陶油灯、墨水罐
      at(318, H + 4, 0, () => { g.beginPath(); g.moveTo(-26, -10); g.quadraticCurveTo(-20, 0, 0, 0); g.quadraticCurveTo(20, 0, 24, -9); g.quadraticCurveTo(12, -16, -4, -15); g.quadraticCurveTo(-18, -16, -26, -10); g.closePath(); fill('#5b4334'); ink('240,196,140', 0.95, 1.3); g.beginPath(); g.arc(25, -10, 6, -2, 2); ink('240,196,140', 0.95, 1.4); flame(-24, -10, 20, 4, now * 5, '244,164,80', 0.95); flame(-24, -10, 11, 2.2, now * 5 + 1, '255,236,190', 1); });
      jar(42, H + 14, 24, 0.9); jar(-60, H + 8, 50, 0.7); jar(-96, H + 14, 36, 0.7); jar(470, H + 10, 54, 0.7); jar(512, H + 16, 38, 0.7);
    },
    voices({ s, now }) {
      const H = 222; sky(0.8); hills(H - 4, L, R, 0.6); ground(H - 2);
      const X = 200, Y = 156;
      // 下面是人的话，一种颜色一种话；上面是天使的话，往高处去，听的只画成高处的光
      const men = [[42, 206], [104, 238], [358, 206], [296, 238], [-60, 226], [460, 226]], up = [[66, 58], [130, 34], [200, 24], [270, 34], [334, 58]];
      men.forEach(([x, y], n) => { strand(X, Y, x, y - 4, ramp(s, 0.2 + n * 0.25, 2 + n * 0.25), now, VOICES[n], 0.95, 6, 0.17 + n * 0.035); light(x, y, 4.5, LAMP, 0.9); });
      up.forEach(([x, y], n) => { const k = ramp(s, 2 + n * 0.3, 4 + n * 0.3); strand(X, Y, x, y, k, now * 0.7, FAIR, 0.75, 10, 0.075 + n * 0.008, 1.3); haze(x, y, 32, 0.8 * k, FAIR); light(x, y, 4, FAIR, k); });
      hollow(X, Y, 11);
    },
    brass({ s, now }) {
      const H = 228; sky(0.5); hills(H - 6, L, R, 0.5); ground(H - 4);
      const k = ramp(s, 0.6, 2), hit = Math.abs(Math.sin(now * 2.7)), sw = Math.sin(now * 5.4) * 0.05;
      // 乱响：一圈圈毛刺，没有调子
      const noise = (x, y, r0, ph) => { for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4 + ph) % 1, r = r0 + t * 70; g.beginPath(); for (let m = 0; m <= 72; m++) { const a = (m / 72) * TAU, q = r + (m % 2 ? 4 : -4) * (0.5 + 0.5 * Math.sin(m * 1.7 + n)); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ink(BRONZE, 0.95 * (1 - t) * k, 1.4); } };
      fade(k, () => {
        noise(112, 140, 52, 0); noise(296, 132, 40, 0.4);
        for (const x of [48, 176]) seg(x, 66, x, H + 4, PALE, 0.95, 3); seg(38, 66, 186, 66, PALE, 0.95, 3.4);
        at(112, 66, sw, () => { seg(-22, 0, -20, 34, PALE, 0.9, 1.2); seg(22, 0, 20, 34, PALE, 0.9, 1.2); ell(0, 74, 47, 47); fill('#4a3428'); ink(BRONZE, 1, 2.2); for (const r of [41, 33, 24]) ring(0, 74, r, BRONZE, 0.6, 0.9); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(Math.cos(a) * 34, 74 + Math.sin(a) * 34, Math.cos(a) * 40, 74 + Math.sin(a) * 40, BRONZE, 0.4, 0.8); } ell(0, 74, 13, 13); fill('#060a16'); ink(BRONZE, 0.9, 1.2); });
        for (const e of [-1, 1]) at(296 + e * (10 + 20 * hit), 132, e * 0.2, () => { ell(0, 0, 13, 48); fill('#4a3428'); ink(BRONZE, 1, 2.1); ell(e * 2, 0, 8.5, 36); ink(BRONZE, 0.55, 0.9); ell(e * 7, 0, 7, 13); fill('#5c4230'); ink(BRONZE, 0.95, 1.2); g.beginPath(); g.arc(e * 19, 0, 6, 0, TAU); ink(PALE, 0.85, 1.3); });
        if (hit < 0.25) for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU; seg(296 + Math.cos(a) * 14, 132 + Math.sin(a) * 52, 296 + Math.cos(a) * 26, 132 + Math.sin(a) * 66, FAIR, 0.9, 1.3); }
      });
      // 说话的那个人，变成了这些响铜
      fade(1 - k, () => hollow(200, 190 - 30 * k, 11));
    },
    scrolls({ s, now }) {
      const H = 228; sky(1); hills(H - 6, L, R, 0.5); ground(H - 4);
      [[78, 108, 0], [322, 108, 1], [-56, 124, 2], [456, 124, 0], [-190, 112, 1], [590, 112, 2]].forEach(([x, y, kind], n) => { const k = ramp(s, 1 + n * 0.5, 2.8 + n * 0.5); haze(x, y, 90, 0.35 * k, FAIR); scroll(x, y, 98, 88, k, 1, k, kind); });
      scroll(200, 70, 96, 62, ramp(s, 2.6, 4.6), 1, 1, 2);
      // 替上帝传话：光点从上面落到他身上，再从他那里传给旁边的人
      fade(ramp(s, 0, 1), () => { for (let n = 0; n < 12; n++) { const t = (now * 0.14 + n / 12) % 1; ell(200 + Math.sin(n * 2.4) * 12 * (1 - t), lerp(108, 190, t), 1.8, 1.8); fill(`rgba(${FAIR},${0.4 + 0.6 * t})`); } for (const [x, y] of [[120, 236], [146, 246], [262, 246], [286, 235]]) for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1; ell(lerp(x < 200 ? 187 : 213, x, t), lerp(206, y - 5, t) - Math.sin(Math.PI * t) * 14, 1.5, 1.5); fill(`rgba(${LAMP},${0.9 * (1 - t * 0.6)})`); } });
      hollow(200, 206, 11);
      for (const [x, y] of [[120, 236], [146, 246], [262, 246], [286, 235]]) light(x, y, 4, LAMP, 0.85);
    },
    mount({ s, now }) {
      const H = 222; sky(1); hills(H, L, R, 0.45); ground(H);
      const k = ramp(s, 0.6, 5.2), x = lerp(150, 280, k), sh = s > 0.5 && s < 5.2 ? Math.sin(now * 31) * 0.9 : 0;
      const M = [[-98, 0], [-74, -34], [-60, -30], [-34, -88], [-22, -80], [0, -136], [16, -108], [26, -114], [52, -58], [64, -62], [98, 0]];
      // 山原来的地方：只剩一个坑
      g.beginPath(); g.ellipse(150, H + 2, 92, 12, 0, 0, TAU); fill('#070b18'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 9; n++) seg(80 + n * 17, H + 3, 86 + n * 17, H + 9, PALE, 0.3, 0.8);
      at(x + sh, H + 4, 0, () => { path(M); g.closePath(); fill(BODY); ink(LAMP, 1, 1.9); g.save(); path(M); g.closePath(); g.clip(); for (let n = 0; n < 17; n++) seg(4 + n * 4.6, -130 + n * 8, 16 + n * 6.4, -96 + n * 8.5, PALE, 0.42, 0.9); for (let n = 0; n < 8; n++) seg(-6 - n * 10, -116 + n * 14, -12 - n * 10, -96 + n * 14, PALE, 0.26, 0.8); path([[0, -136], [-6, -96], [6, -66], [-8, -30], [2, 0]]); ink(PALE, 0.5, 1); g.restore(); });
      const dust = Math.sin(Math.PI * cl((s - 0.4) / 5)); if (dust > 0.02) for (let n = 0; n < 26; n++) { const t = (now * 0.5 + n * 0.137) % 1; ell(x - 90 + (n * 37) % 180 - t * 24, H + 6 - Math.sin(Math.PI * t) * (8 + (n % 5) * 5), 2 + t * 3, 2 + t * 3); fill(`rgba(${PALE},${0.4 * dust * (1 - t)})`); }
      // 山挪开了，他自己却只剩一圈
      hollow(34, H - 14, 12, ramp(s, 4.8, 7));
    },
    bread({ s, now }) {
      const H = 224; sky(0.9); hills(H - 14, L, R, 0.7); ground(H - 14);
      const P = CROWD.slice(0, 18), N = P.length, gone = (n) => cl((s - 0.8 - n * 0.24) / 1.2);
      for (let n = N - 1; n >= 0; n--) { if (gone(n) > 0) continue; const row = n < 7 ? 0 : n < 13 ? 1 : 2, i = n - [0, 7, 13][row], m = [7, 6, 5][row]; loaf(200 + (i - (m - 1) / 2) * 11, 200 - row * 8, 1); }
      basket(200, 234, 46);
      P.forEach(([x, y], n) => { const k = gone(n); light(x, y, 4 + 1.6 * ramp(k, 0.8, 1), LAMP, lerp(0.45, 1, ramp(k, 0.8, 1))); if (k > 0) loaf(lerp(200, x + 11, ease(k)), lerp(200, y + 5, ease(k)) - Math.sin(Math.PI * k) * 58, 0.85); });
      hollow(200, 142, 12);
    },
    fire({ s, now }) {
      const H = 232; sky(0.5); hills(H - 14, L, R, 0.4); ground(H - 12); const k = ramp(s, 0.3, 3);
      haze(200, 176, 190, 0.65 * k, '238,128,64');
      for (let n = 0; n < 7; n++) at(200 + (n - 3) * 17, H + 2 - (n % 2) * 9, (n % 2 ? -1 : 1) * 0.22, () => { g.beginPath(); g.roundRect(-34, -5, 68, 10, 5); fill('#3a2a26'); ink('240,176,120', 0.8, 1.1); ell(-31, 0, 3, 4.4); ink('240,176,120', 0.8, 0.9); });
      for (let n = 0; n < 11; n++) { const x = 200 + (n - 5) * 13, h = (118 - Math.abs(n - 5) * 13) * k * (0.86 + 0.14 * Math.sin(now * 4 + n * 2)); flame(x, H - 8, h, 13, now * 3 + n * 1.9, '226,104,60', 0.5); }
      for (let n = 0; n < 8; n++) { const x = 200 + (n - 3.5) * 13, h = (76 - Math.abs(n - 3.5) * 10) * k * (0.86 + 0.14 * Math.sin(now * 5 + n)); flame(x, H - 8, h, 9, now * 4 + n * 2.3, '248,190,100', 0.6); }
      for (let n = 0; n < 18; n++) { const t = (now * 0.24 + n * 0.173) % 1; ell(200 + Math.sin(n * 4.7 + t * 5) * (24 + t * 30), H - 60 - t * 150, 1.3, 1.3); fill(`rgba(248,190,100,${k * (1 - t)})`); }
      hollow(200, 160, 13, ramp(s, 3.6, 6));
    },
    pair({ s, now, p, B }) {
      const H = 216; sky(1); hills(H - 12, L, R, 0.7); ground(H - 10);
      const later = !!B.p.kind, t = later ? 1 : cl(s / 7), a = lerp(Math.PI * 1.12, Math.PI * 1.8, t);
      moon(200 + Math.cos(a) * 160, 190 + Math.sin(a) * 146, 1);
      // 路：后面的那一点走走停停，前面的金光一直等着
      g.beginPath(); g.moveTo(L, H + 22); g.bezierCurveTo(20, H + 30, 120, H + 4, R, H + 14); ink(PALE, 0.5, 1); g.beginPath(); g.moveTo(L, H + 6); g.bezierCurveTo(20, H + 14, 120, H - 6, R, H + 2); ink(PALE, 0.5, 1);
      const go = later ? 1 : cl((t * 5 + Math.sin(t * 5 * TAU) * 0.15) / 5), x = lerp(34, 208, go), stumble = later ? 0 : Math.abs(Math.sin(t * 5 * Math.PI)) * 5;
      for (let n = 0; n < 9; n++) { const q = 34 + n * 20; if (q < x - 8) { ell(q, H + 9 - (n % 2) * 3, 2, 1.1); fill(`rgba(${LAMP},0.55)`); } }
      const gx = 254, gy = H - 8, k = p.kind;
      if (k > 0.01) { haze(231, H - 6, 96, 0.55 * k); for (let n = 0; n < 26; n++) { const q = (now * 0.3 + n / 26) % 1; ell(lerp(gx, x, q), lerp(gy, H - 2, q) - Math.sin(Math.PI * q) * (44 + (n % 3) * 9), 2.4, 2.4); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * q)})`); } }
      light(x, H - 1 - stumble, lerp(6, 9.5, k), LAMP, lerp(0.85, 1, k)); if (k > 0.01) ring(x, H - 1, 13, GOLD, 0.85 * k, 1.3);
      love(gx, gy, 9, now);
    },
    row({ s, now, p }) {
      const H = 214; sky(0.9); hills(H - 6, L, R, 0.7); ground(H - 4);
      const st = p.star, pf = p.puff, sy = lerp(H - 12, 96, st);
      // 有一点光升得比谁都亮：别人发红、扭开；金光照样，还替它高兴
      if (st > 0.01) { haze(284, sy, 110, 0.8 * st, LAMP); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.1; seg(284 + Math.cos(a) * 20, sy + Math.sin(a) * 20, 284 + Math.cos(a) * (n % 2 ? 34 : 46), sy + Math.sin(a) * (n % 2 ? 34 : 46), LAMP, 0.85 * st, 1.4); } }
      const N = [[-250, 0], [-120, 0], [-40, 0], [30, 0], [104, 1], [352, 0], [470, 1], [580, 0], [660, 0]];
      N.forEach(([x, big], n) => {
        const lean = (x < 284 ? -1 : 1) * 7 * st, r = 5.5, X = x + lean, Y = H - 12;
        if (big && pf > 0.01) { // 吹胀了：皮很薄，里面是空的
          const q = lerp(r, 58 + Math.sin(now * 1.8 + n) * 2, pf), cy = H - 8 - q; haze(x, cy, q * 1.5, 0.3 * pf, LAMP); ell(x, cy, q, q); fill(`rgba(20,32,62,${0.75 * pf})`); ink(LAMP, 0.95, 1.5); g.beginPath(); g.arc(x, cy, q * 0.78, 3.5, 4.4); ink(FAIR, 0.9 * pf, 2.4); g.beginPath(); g.arc(x, cy, q * 0.78, 0.5, 1.1); ink(FAIR, 0.5 * pf, 1.4); light(x, cy + q * 0.84, 3, LAMP, 1);
          return;
        }
        light(X, Y, r, LAMP, 1 - st); light(X, Y, r, RED, 0.9 * st); if (st > 0.5) rage(X, Y, (st - 0.5) * 1.1);
      });
      light(284, sy, lerp(5.5, 11, st), LAMP, 1);
      if (st > 0.3) for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; ring(204, H - 14, 12 + t * 34, GOLD, 0.8 * (1 - t) * st, 1.3); }
      love(204, H - 14 - 5 * st * Math.abs(Math.sin(now * 2.4)), 9, now);
    },
    table({ s, now }) {
      const H = 172; sky(0.8); hills(H - 18, L, R, 0.7); ground(H - 18);
      ell(200, 190, 132, 44); fill('#26304f'); ink(LAMP, 0.9, 1.6); ell(200, 190, 122, 38); ink(LAMP, 0.35, 0.8); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU; seg(200 + Math.cos(a) * 132, 190 + Math.sin(a) * 44, 200 + Math.cos(a) * 139, 190 + Math.sin(a) * 48, LAMP, 0.55, 0.9); }
      jar(200, 180, 36, 0.95); jar(-40, 214, 60, 0.75); jar(-76, 222, 42, 0.75); jar(446, 216, 58, 0.75);
      // 饼先到金光手边，它一只一只往外递；最后别人都有了，它自己面前是空的
      const seat = [3.95, 5.47, 3.25, 6.17, 2.5, 0.64].map((a) => [200 + Math.cos(a) * 148, 186 + Math.sin(a) * 56, 200 + Math.cos(a) * 100, 192 + Math.sin(a) * 30]);
      seat.forEach(([x, y, bx, by], n) => { const k = cl((s - 0.5 - n * 0.85) / 1.3), q = ease(k); light(x, y, lerp(4.5, 7, ramp(k, 0.7, 1)), LAMP, lerp(0.5, 1, ramp(k, 0.7, 1))); if (k > 0) loaf(lerp(200, bx, q), lerp(222, by, q) - Math.sin(Math.PI * k) * 26, 1.15); else loaf(200 + (n - 3) * 13, 226 - (n % 2) * 5, 1); });
      ell(200, 222, 13, 4); ink(GOLD, 0.7 * ramp(s, 5.4, 6.6), 1.2);
      love(200, 246, 9, now);
    },
    anger({ s, now }) {
      const H = 224; sky(0.6); hills(H - 6, L, R, 0.6); ground(H - 4); const X = 92, Y = 158, gx = 278, k = ramp(s, 0, 1.2);
      haze(X, Y, 90, 0.5 * k, RED); light(X, Y, 11, RED, 1); rage(X, Y, k); at(X, Y, 0.2, () => { g.scale(1.7, 1.7); rage(0, 0, 0.8 * k); });
      // 尖刺一根根射过来，到了跟前就化成金色的水纹
      for (let n = 0; n < 9; n++) { const t = (now * 0.42 + n / 9) % 1, y0 = Y + Math.sin(n * 2.4) * 34, x = lerp(X + 26, gx - 42, t), y = lerp(y0, Y + (y0 - Y) * 0.8, t), a = k * cl((1 - t) * 4) * cl(t * 6); path([[x - 24, y], [x, y]]); ink(RED, a, 2); path([[x - 7, y - 4], [x + 1, y], [x - 7, y + 4]]); ink(RED, a, 2); }
      for (let n = 0; n < 4; n++) { const t = (now * 0.32 + n / 4) % 1; g.beginPath(); g.arc(gx, Y, 44 - t * 24, Math.PI * 0.68, Math.PI * 1.32); ink(GOLD, 0.9 * Math.sin(Math.PI * t), 1.6); }
      ring(gx, Y, 45, GOLD, 0.55, 1.1); love(gx, Y, 12, now);
    },
    tablet({ s, now }) {
      sky(0.7); hills(236, L, R, 0.5); ground(238);
      // 记账用的蜡板：一笔一笔红的划痕，被金光慢慢抹平
      g.beginPath(); g.roundRect(82, 44, 236, 168, 7); fill('#4a3428'); ink(BRONZE, 0.95, 1.8); g.beginPath(); g.roundRect(97, 59, 206, 138, 3); fill('#141a30'); ink(BRONZE, 0.7, 1.1); for (const y of [90, 166]) { ell(89.5, y, 2.6, 2.6); fill('#060a16'); ink(BRONZE, 0.8, 0.9); }
      const w = ramp(s, 3, 6.8), sx = lerp(92, 312, w);
      if (w > 0.01) { g.save(); g.beginPath(); g.rect(97, 59, Math.max(0, sx - 97), 138); g.clip(); haze(200, 128, 170, 0.5 * w); g.restore(); }
      for (const [d, e, n] of MARKS) { const row = Math.floor(n / 13), i = n % 13, five = i % 5 === 4, x = 116 + i * 14 + (five ? -30 : 0), y = 82 + row * 46, k = cl((s - n * 0.055) * 5); if (k <= 0) continue; const x1 = five ? x + 46 : x + d, y1 = five ? y - 12 : y + 15 + e, x0 = x, y0 = five ? y + 12 : y - 15; const a = lerp(0.12, 1, 1 - cl((sx - x + 4) / 12 * (w > 0 ? 1 : 0))); seg(x0, y0, lerp(x0, x1, k), lerp(y0, y1, k), RED, a, 2.4); }
      if (s > 2.4) { if (w < 1) seg(sx, 60, sx, 196, GOLD, 0.8, 1.6); love(lerp(60, 336, ramp(s, 2.4, 7)), 128, 10, now); } else love(60, 128, 10, now);
    },
    scale({ s, now }) {
      const H = 226; sky(0.8); hills(H - 6, L, R, 0.6); ground(H - 4);
      const off = ramp(s, 2.6, 3.8), lev = ramp(s, 3.2, 4.8), a = -0.24 * (1 - lev) + Math.sin(now * 2.2) * 0.012, top = 82, joy = ramp(s, 4.6, 6);
      haze(200, top, 150, 0.55 * joy);
      seg(200, top, 200, H, PALE, 0.95, 3.6); path([[164, H + 6], [178, H - 4], [222, H - 4], [236, H + 6]]); g.closePath(); fill(BODY); ink(PALE, 0.95, 1.5);
      const e = (d) => [200 + d * 88 * Math.cos(a), top + d * 88 * Math.sin(a)];
      seg(...e(-1), ...e(1), LAMP, 1, 3.4); ell(200, top, 5, 5); fill(BODY); ink(LAMP, 1, 1.5);
      for (const d of [-1, 1]) { const [x, y] = e(d), py = y + 66; for (const q of [-28, 0, 28]) seg(x, y, x + q, py, PALE, 0.75, 0.9); g.beginPath(); g.ellipse(x, py, 32, 11, 0, 0, Math.PI); g.closePath(); fill('#26365f'); ink(LAMP, 1, 1.5); for (const q of [-10, 10, 0]) loaf(x + q, py - (q ? 0 : 7), 1); }
      // 两边一样重，左边底下却有东西在暗暗往下拉
      const [lx, ly] = e(-1); if (off < 0.99) { const y = ly + 100; fade(1 - off, () => { seg(lx, ly + 77, lx, y, RED, 1, 1.8); light(lx - 40 * off, y + 6, 7, RED, 1); }); }
      // 秤不公的时候金光站在一边，暗着；秤平了，它和大家一起跳起来
      const hop = (n) => -Math.abs(Math.sin(now * 3 + n * 1.3)) * 11 * joy;
      [[30, 238], [62, 248], [338, 248], [372, 236], [-30, 240], [-90, 246], [436, 246], [500, 238]].forEach(([x, y], n) => light(x, y + hop(n), 5, LAMP, lerp(0.45, 1, joy)));
      const gx = lerp(338, 200, lev), gy = lerp(196, top - 26, lev); if (joy > 0) shout(gx, gy, joy, 70); love(gx, gy + hop(0) * 0.5, lerp(7, 11, joy), now, lerp(0.45, 1, joy));
    },
    roof({ s, now }) {
      const H = 232; sky(0.5); hills(H - 4, L, R, 0.5); ground(H - 2);
      // 四个「凡事」：四幅帐幕布一幅一幅撑开，合成一顶帐篷；外面的风刮不进来
      const TOP = H - 100, out = 136;
      for (const [q, v, z] of GUST) { const t = (now * (0.22 + z * 0.16) + q) % 1, y = -10 + v * 236, x = 640 - t * 900, len = 46 + z * 40, mid = Math.abs(x + len / 2 - 200) < Math.sqrt(Math.max(0, (out + 6) ** 2 - (H - y) ** 2)) + len / 2; const pts = []; for (let m = 0; m <= 10; m++) { const px = x + (m / 10) * len, d = Math.hypot(px - 200, y - H), push = d < out + 34 ? 1 : 0; pts.push(push && d > 1 ? [200 + ((px - 200) / d) * Math.max(d, out + z * 34), H + ((y - H) / d) * Math.max(d, out + z * 34)] : [px, y]); } path(pts); ink(mid ? LAMP : PALE, 0.6 * Math.sin(Math.PI * t), 1 + z * 0.8); }
      haze(200, H, 134, 0.75 * ramp(s, 0.2, 5));
      // 布从顶上往两边放下来：外左、内左、内右、外右；中间敞着口
      [[-140, -98], [-98, -62], [62, 98], [98, 140]].forEach(([a, b], n) => { const k = ramp(s, 0.3 + n * 1.3, 1.6 + n * 1.3); if (k <= 0) return; const X = (e) => 200 + e * lerp(0.6, 1, k), Y = lerp(TOP, H + 2, k), T = (e) => 200 + e * 0.6, side = (e, up) => g.quadraticCurveTo(lerp(T(e), X(e), 0.3), lerp(TOP, Y, 0.6), up ? T(e) : X(e), up ? TOP : Y); g.beginPath(); g.moveTo(T(a), TOP); side(a, 0); g.lineTo(X(b), Y); side(b, 1); g.closePath(); fill(n % 3 ? '#5e4a3c' : '#4a3c3a'); ink(GOLD, 0.95, 1.6); for (let m = 1; m < 4; m++) { const e = lerp(a, b, m / 4); g.beginPath(); g.moveTo(T(e), TOP); side(e, 0); ink(GOLD, 0.28, 0.8); } if (n % 3 === 0) { const e = a < 0 ? a : b; seg(T(e), TOP, 200 + e * 1.34, H + 6, GOLD, 0.6 * k, 1); } });
      seg(110, TOP, 290, TOP, GOLD, 0.9 * ramp(s, 0.2, 1), 3.4);
      [[156, 222], [178, 236], [200, 220], [224, 237], [246, 223], [212, 206], [188, 204]].forEach(([x, y], n) => light(x, y + Math.sin(now * 1.2 + n) * 1, 4.6, LAMP, 1));
      love(200, TOP + 34, lerp(6, 10, ramp(s, 0.3, 5.5)), now); // 爱在帐篷里面，照着他们
    },
    pass({ s, now, p, B }) {
      const H = 232; sky(0.9); hills(H - 6, L, R, 0.6); ground(H - 4);
      // 前面出现过的三样：预言（上面落下来的声音）、方言（一股股说话声）、知识（卷轴），一样一样过去；金光一直在原处
      const off = (n) => (B.p.out ? ramp(s, 0.6 + n * 1.7, 2.4 + n * 1.7) : 0), on = (n) => (B.p.out ? 1 : ramp(s, 0.4 + n * 1.2, 1.8 + n * 1.2));
      const dust = (x, y, k) => { if (k <= 0 || k >= 1) return; for (let n = 0; n < 22; n++) { ell(x + Math.sin(n * 7.1) * 42, y + Math.cos(n * 3.3) * 26 + k * 44, 1.6, 1.6); fill(`rgba(${LAMP},${0.8 * Math.sin(Math.PI * k)})`); } };
      const love_ = 0.6 + 0.4 * p.up; haze(200, 88, 170, 0.6 * love_);
      fade(on(0) * (1 - off(0)), () => { for (let n = 0; n < 16; n++) { const t = (now * 0.12 + n / 16) % 1; ell(72 + Math.sin(n * 2.4) * (4 + 20 * (1 - t)), lerp(104, 196, t), 1.8, 1.8); fill(`rgba(${FAIR},${0.25 + 0.75 * t})`); } light(72, 206, 6, LAMP, 1); }); dust(72, 176, off(0));
      fade(on(1) * (1 - off(1)), () => { [[150, 172], [166, 154], [234, 154], [250, 172]].forEach(([x, y], n) => strand(200, 212, x, y, 1, now, VOICES[n], 1, 5, 0.22 + n * 0.04, 1.8)); light(200, 212, 6, LAMP, 1); }); dust(200, 186, off(1));
      fade(1 - off(2), () => scroll(334, 180, 92, 74, lerp(1, 0.05, off(2)), on(2), 1, 0)); dust(334, 180, off(2));
      // 过去了，只留下一圈
      for (const [x, y, n] of [[72, 206, 0], [200, 212, 1], [334, 204, 2]]) ring(x, y, 7, LAMP, 0.9 * off(n), 1.4);
      for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(200 + Math.cos(a) * 24, 88 + Math.sin(a) * 24, 200 + Math.cos(a) * (n % 2 ? 36 : 48), 88 + Math.sin(a) * (n % 2 ? 36 : 48), GOLD, 0.8 * p.up, 1.3); }
      love(200, 88, 14, now);
    },
    whole({ now, p }) {
      const H = 244; sky(0.8); ground(H); const X = 200, Y = 134, all = p.all;
      haze(X, Y, 190, 0.65 * all);
      ell(X, Y, 107, 107); fill(`rgba(16,26,52,${0.9 * all})`);
      // 一整幅圆的花样，先只看得见一小角
      const reach = all * 128; haze(X + 52, Y - 50, 84, 0.6 * p.part * (1 - all), LAMP);
      for (let r = 0; r < 7; r++) { const r0 = 14 + r * 13, r1 = r0 + 11, m = 8 + r * 4; for (let n = 0; n < m; n++) {
        const t0 = (n / m) * TAU + (r % 2) * (Math.PI / m), t1 = t0 + TAU / m - 0.05, mid = (((t0 + t1) / 2 + Math.PI) % TAU) - Math.PI, piece = r >= 2 && mid > -1.3 + (r % 3) * 0.12 && mid < -0.05 + (r % 2) * 0.14;
        const k = Math.max(piece ? p.part : 0, cl((reach - r0) / 16)); if (k <= 0.01) continue; const lit = cl((reach - r0) / 16), odd = (n + r) % 2, c = lit > 0.5 ? (odd ? GOLD : FAIR) : LAMP;
        g.beginPath(); g.arc(X, Y, r1, t0, t1); g.arc(X, Y, r0, t1, t0, true); g.closePath(); fill(lit > 0.5 ? `rgba(${odd ? '150,112,58' : '58,66,104'},${k})` : `rgba(${odd ? '72,96,150' : '36,52,92'},${k})`); ink(c, 0.95 * k, 1.1);
      } }
      if (all > 0.01) { for (const r of [107, 111]) ring(X, Y, r, GOLD, all, r === 107 ? 2 : 0.9); light(X, Y, 9 * all, GOLD, all); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.2; at(X, Y, a, () => { g.beginPath(); g.moveTo(15, 0); g.quadraticCurveTo(38, -13, 62, 0); g.quadraticCurveTo(38, 13, 15, 0); fill(`rgba(120,86,40,${all})`); ink(FAIR, all * 0.95, 1.6); }); } }
      if (all < 0.99) { ring(X, Y, 107, PALE, 0.4 * (1 - all), 1); }
      [[36, 236], [66, 248], [-20, 244], [334, 248], [364, 236], [424, 246], [-84, 238], [490, 238]].forEach(([x, y], n) => light(x, y + Math.sin(now + n) * 0.8, 5, LAMP, lerp(0.6, 1, all)));
    },
    child({ now, p }) {
      const H = 218, gk = p.grown; sky(0.9); hills(H - 8, L, R, 0.7); ground(H - 6);
      const T = lerp(1, 0.42, gk), y = H + 12;
      // 泥塑的小马带轮子、陀螺、皮球、石子：当时孩子玩的东西
      fade(T, () => {
        const roll = gk > 0.02 ? 0 : Math.sin(now * 1.3) * 8;
        at(82 + roll, y, 0, () => { g.scale(1.5, 1.5); path([[-20, -12], [-20, -30], [8, -31], [14, -48], [20, -50], [30, -41], [27, -36], [20, -37], [19, -12], [12, -12], [11, -21], [-11, -21], [-12, -12]]); g.closePath(); fill('#5b4334'); ink('240,196,140', 1, 1.2); path([[-20, -30], [-28, -22]]); ink('240,196,140', 1, 1.6); ell(20, -44, 1.1, 1.1); fill(`rgba(${FAIR},1)`); for (const q of [-8, 0]) seg(q, -30, q + 1, -22, '240,196,140', 0.6, 0.9); for (const q of [-16, 15]) { ell(q, -7, 7, 7); fill('#2a2f4c'); ink(GOLD, 1, 1.3); for (let n = 0; n < 4; n++) { const a = (n / 4) * TAU + roll * 0.14; seg(q, -7, q + Math.cos(a) * 6, -7 + Math.sin(a) * 6, GOLD, 0.8, 0.9); } } });
        const spin = gk > 0.5 ? 0.9 : Math.sin(now * 3) * 0.12; at(180, y + 2, spin, () => { path([[0, 0], [-17, -20], [-13, -27], [13, -27], [17, -20]]); g.closePath(); fill('#33446f'); ink(LAMP, 1, 1.5); seg(-15, -20, 15, -20, LAMP, 0.7, 1); seg(0, -27, 0, -36, LAMP, 1, 2.2); });
        const hop = gk > 0.02 ? 0 : Math.abs(Math.sin(now * 2.6)) * 34; at(238, y - 12 - hop, now * (gk > 0.02 ? 0 : 1), () => { ell(0, 0, 13, 13); fill('#4a3428'); ink(BRONZE, 1, 1.5); ell(0, 0, 5, 13); ink(BRONZE, 0.8, 1); ell(0, 0, 13, 5); ink(BRONZE, 0.8, 1); });
        for (const [x, d] of [[128, 8], [140, 13], [210, 14]]) { ell(x, H + d + 10, 4.6, 3.2); fill('#33446f'); ink(PALE, 0.9, 1); }
      });
      // 孩子：小小一点，跳来跳去；长大了：大了、稳了，走开了
      const kx = 160 + Math.sin(now * 1.1) * 78, ky = 146 - Math.abs(Math.sin(now * 3.1)) * 30, x = lerp(kx, 330, gk), Y = lerp(ky, 150, gk);
      if (gk < 0.9) for (let n = 1; n < 9; n++) { const t = now - n * 0.07; ell(160 + Math.sin(t * 1.1) * 78, 146 - Math.abs(Math.sin(t * 3.1)) * 30, 2 - n * 0.16, 2 - n * 0.16); fill(`rgba(${LAMP},${(0.6 - n * 0.06) * (1 - gk)})`); }
      if (gk > 0.05) { haze(x, Y, 80, 0.6 * gk, LAMP); for (let n = 0; n < 7; n++) { ell(lerp(236, 316, n / 6), lerp(214, 176, n / 6), 1.6, 1.6); fill(`rgba(${LAMP},${0.6 * ramp(gk, 0.4, 1)})`); } }
      light(x, Y, lerp(5.5, 12, gk), LAMP, 1);
    },
    mirror({ now, p }) {
      const H = 236, f = p.face, k = p.know; sky(0.8); hills(H - 6, L, R, 0.6); ground(H - 4);
      const mx = lerp(96, 112, f), my = 134, X = 272, Y = 126;
      // 面对面的那一位：只有光，没有样子
      if (f > 0.01) { haze(X, Y, 150, 0.95 * f, FAIR); haze(X, Y, 70, 0.9 * f, FAIR); light(X, Y, 24 * f, FAIR, f); for (let n = 0; n < 3; n++) ring(X, Y, 34 + n * 13 + Math.sin(now * 1.3 + n) * 2, FAIR, f * (0.6 - n * 0.15), 1.1); }
      // 磨光的铜镜：里面只有一团晃来晃去的影子
      fade(1 - ramp(f, 0.1, 0.8), () => at(X - 4, Y + 4 + 90 * f, 0.12 + f * 0.4, () => {
        g.beginPath(); g.roundRect(-6, 62, 12, 48, 5); fill('#4a3428'); ink(BRONZE, 1, 1.6); ring(0, 114, 6, BRONZE, 1, 1.6);
        ell(0, 0, 66, 66); fill('#4a3428'); ink(BRONZE, 1, 2.4); for (let n = 0; n < 36; n++) { const a = (n / 36) * TAU; ell(Math.cos(a) * 61, Math.sin(a) * 61, 1.5, 1.5); fill(`rgba(${BRONZE},0.9)`); }
        ell(0, 0, 56, 56); fill('#2b2a3c'); ink(BRONZE, 0.8, 1.1); g.save(); ell(0, 0, 55, 55); g.clip();
        for (let n = 0; n < 6; n++) haze(Math.sin(now * 0.8 + n * 1.9) * 22, Math.cos(now * 0.66 + n * 2.6) * 20, 34, 0.42, n % 2 ? BRONZE : FAIR);
        for (let n = 0; n < 11; n++) { const yy = -50 + n * 10; g.beginPath(); for (let x = -56; x <= 56; x += 7) g.lineTo(x, yy + Math.sin(x * 0.09 + now * 1.4 + n) * 3.4); ink(BRONZE, 0.4, 0.9); }
        g.restore();
      }));
      // 从只认得一线，到整个都看得见；那边的光早就把他整个罩住了
      if (f > 0.5) { const q = (f - 0.5) * 2; for (let n = 0; n < 15; n++) { const o = n - 7, a = o === 0 ? q : k * cl(k * 9 - Math.abs(o)); if (a <= 0.01) continue; g.beginPath(); g.moveTo(mx + 12, my); g.quadraticCurveTo((mx + X) / 2, lerp(my, Y, 0.5) + o * 21, X - 22, Y + o * 3); ink(o ? GOLD : FAIR, 0.85 * a, o ? 1.2 : 1.8); const t = (now * 0.35 + n * 0.37) % 1, u = 1 - t; ell(u * u * (mx + 12) + 2 * u * t * ((mx + X) / 2) + t * t * (X - 22), u * u * my + 2 * u * t * ((my + Y) / 2 + o * 21) + t * t * (Y + o * 3), 1.8, 1.8); fill(`rgba(${FAIR},${a * Math.sin(Math.PI * t)})`); } }
      haze(mx, my, 70, 0.8 * k, FAIR); ring(mx, my, 24, FAIR, k, 1.6); ring(mx, my, 31, GOLD, 0.7 * k, 1);
      light(mx, my, lerp(9, 13, k), LAMP, 1);
    },
    three({ s, now, p }) {
      const H = 218, b = p.big; sky(lerp(1, 0.7, b));
      const gy = lerp(116, 104, b); haze(200, gy, lerp(80, 300, b), lerp(0.3, 0.8, b));
      hills(H - 6, L, R, 0.8); ground(H - 4);
      if (b > 0.01) { g.save(); g.translate(200, H + 4); g.scale(3.4, 0.3); haze(0, 0, 110, 0.75 * b); g.restore(); for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU + now * 0.03, r0 = 30, r1 = (n % 2 ? 52 : 74) + Math.sin(now * 1.4 + n) * 3; seg(200 + Math.cos(a) * r0, gy + Math.sin(a) * r0, 200 + Math.cos(a) * lerp(r0, r1, b), gy + Math.sin(a) * lerp(r0, r1, b), GOLD, 0.85 * b, 1.4); } }
      const up = (n) => (p.big ? 1 : ramp(s, 0.2 + n * 1.2, 1.8 + n * 1.2)), one = (x, y, r, c, n) => { const k = up(n); haze(x, y, r * 6, 0.5 * k, c); light(x, lerp(H, y, k), r, c, k); ring(x, y, r + 8, c, 0.7 * k, 1.2); ring(x, y, r + 13, c, 0.3 * k, 0.8); };
      one(82, 146, 10, LAMP, 0); one(318, 146, 10, TEAL, 1); one(200, gy, lerp(10, 21, b), GOLD, 2);
      for (const [x, y, t] of CROWD) light(x, y + 4, 3.6, b > 0.5 ? '240,214,160' : LAMP, lerp(0.35, 0.9, b) + 0.05 * Math.sin(now + t));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
