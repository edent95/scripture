// 《哥林多前书》第 12 章的画面：恩赐不同，灵是同一位；一个身体许多肢体。没有情节，只画保罗自己举的东西。
// 光色照第 13 章：保罗 橙，众人 蓝白，上帝的灵与基督 只有金光，咒诅、受苦 红；说话的声音 = 波浪线，别国话五颜六色。
// 身体不画成人形：手、脚、眼睛、耳朵各是一件陶土色的东西，金线把它们连到当中一点金光上。
// 本书第 14、15、16 章共用的布景（tools）也写在这里。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const PAUL = '240,160,92', RED = '226,104,80', TEAL = '112,208,200', BRONZE = '222,156,96', FAIR = '255,240,212', CLAY = '240,196,140', GREEN = '170,212,140', LAND = '#111a33', BODY = '#1a2748', MUD = '#4a3a3c';
export const VOICES = [LAMP, '176,166,232', TEAL, '240,176,130', GREEN, '226,160,190'];
/** 随手站着的人：避开中间 gap 宽的一段 */
export const crowd = (seed, n, gap, y0 = 236, y1 = 262, x0 = L, x1 = R) => { const q = seeded(seed), out = []; for (let t = 0; t < 6000 && out.length < n; t++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0); if (Math.abs(x - 200) < gap || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.6) < 22)) continue; out.push([x, y, q() * 9]); } return out.sort((a, b) => a[1] - b[1]); };
const LINES = (() => { const q = seeded(29); return Array.from({ length: 12 }, () => { const out = []; let x = 0; while (x < 1) { const w = 0.03 + q() * 0.07; out.push([x, Math.min(1, x + w), q()]); x += w + 0.025; } return out; }); })();

export const tools = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const land = (H, k = 0.9) => { sky(k); hills(H - 2, L, R, 0.6); ground(H); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const one = (x, y, r = 5, c = LAMP, a = 1) => light(x, y, r, c, a);
  /** 金光：上帝的灵、基督。没有样子 */
  const glow = (x, y, r, now, a = 1) => { haze(x, y, r * 7, 0.45 * a); light(x, y, Math.max(0.1, r * (1 + 0.05 * Math.sin(now * 2))), GOLD, a); };
  const rays = (x, y, r0, r1, a, now, n = 20, c = GOLD) => { for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.04, q = m % 2 ? r1 : lerp(r0, r1, 0.62); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, c, a, 1.3); } };
  const flame = (x, y, h, w, t, c, a) => { const d = Math.sin(t) * w * 0.35; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.3, y - h * 0.45, x - w * 0.2 + d, y - h * 0.5, x + d * 1.6, y - h); g.bezierCurveTo(x + w * 0.5 + d, y - h * 0.55, x + w * 1.3, y - h * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 陶油灯，底在 (x, y) */
  const lamp = (x, y, z, now, on = 1) => { haze(x - 24 * z, y - 18 * z, 60 * z, 0.5 * on, PAUL); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-26, -10); g.quadraticCurveTo(-20, 0, 0, 0); g.quadraticCurveTo(20, 0, 24, -9); g.quadraticCurveTo(12, -16, -4, -15); g.quadraticCurveTo(-18, -16, -26, -10); g.closePath(); fill('#5b4334'); ink(CLAY, 0.95, 1.3); g.beginPath(); g.arc(25, -10, 6, -2, 2); ink(CLAY, 0.95, 1.4); if (on > 0.02) { flame(-24, -10, 20 * on, 4, now * 5, '244,164,80', 0.95); flame(-24, -10, 11 * on, 2.2, now * 5 + 1, '255,236,190', 1); } }); };
  const loaf = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, -4, 9, 5.4); fill('#6d4a2c'); ink(CLAY, 0.95, 1.1); for (const d of [-4, 0, 4]) seg(d - 1.2, -7.4, d + 1.2, -3, CLAY, 0.8, 0.8); }));
  const basket = (x, y, w) => { g.beginPath(); g.moveTo(x - w, y - w * 0.62); g.quadraticCurveTo(x - w * 0.86, y, x - w * 0.6, y); g.lineTo(x + w * 0.6, y); g.quadraticCurveTo(x + w * 0.86, y, x + w, y - w * 0.62); g.closePath(); fill('#2a2f4c'); ink(GOLD, 0.95, 1.4); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let n = -8; n < 9; n++) seg(x + n * 8 + (r % 2) * 4, y - r * 6 - 2, x + n * 8 + 5 + (r % 2) * 4, y - r * 6 - 4, GOLD, 0.5, 0.9); g.restore(); };
  /** 一卷摊开的纸草，中心在 (x, y)。open 摊开多少，write 写到哪里 */
  const scroll = (x, y, w, h, open = 1, write = 1, a = 1) => fade(a, () => {
    const k = Math.max(0.04, open), W = (w / 2) * k; g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); fill('#3a3650'); ink(FAIR, 0.85, 1.1);
    g.save(); g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); g.clip();
    const gap = Math.max(6, Math.min(11, h / 6)), rows = Math.max(2, Math.floor((h - gap) / gap)), pad = w * 0.12; for (let n = 0; n < rows; n++) for (const [a1, b1, t] of LINES[n % 12]) { if ((n + a1) / rows > write) continue; const p0 = x - w / 2 + pad + a1 * (w - pad * 2), p1 = x - w / 2 + pad + b1 * (w - pad * 2), yy = y - h / 2 + gap + n * gap; path([[p0, yy + 2], [lerp(p0, p1, 0.35), yy - 2.4 * t - 0.6], [lerp(p0, p1, 0.65), yy + 2.2 * t], [p1, yy - 1]]); ink(LAMP, 0.9, 1.1); }
    g.restore(); const r = Math.min(4.5, h * 0.09); for (const e of [-1, 1]) { g.beginPath(); g.roundRect(x + e * W - r, y - h / 2 - r, r * 2, h + r * 2, r); fill('#4a4460'); ink(FAIR, 0.95, 1.2); for (const q of [-1, 1]) { ell(x + e * W, y + q * (h / 2 + r * 1.5), r * 0.55, r * 0.65); fill(`rgba(${GOLD},0.95)`); } }
  });
  /** 一股说话声：从 a 到 b 的波浪线。jag 1 = 刺耳的锯齿 */
  const strand = (ax, ay, bx, by, k, now, c, a, amp = 5, f = 0.2, w = 1.6, jag = 0) => { if (k <= 0.01 || a <= 0.01) return; const d = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / d, ny = (bx - ax) / d, pts = [], N = Math.max(16, Math.round(d / 4)); for (let m = 0; m <= N; m++) { const t = (m / N) * k, e = Math.max(0, Math.sin(Math.PI * cl(t))) ** 0.6 * amp * (jag ? (m % 2 ? 1 : -1) * (0.6 + 0.4 * Math.sin(m * 1.7 - now * 6)) : Math.sin(t * d * f - now * 3.2)); pts.push([lerp(ax, bx, t) + nx * e, lerp(ay, by, t) + ny * e]); } path(pts); ink(c, a * 0.2, w * 3.4); path(pts); ink(c, a, w); };
  /** 细金线 */
  const thread = (x1, y1, x2, y2, bend, k, c, a, w = 1.2) => { if (k <= 0.01 || a <= 0.01) return; const mx = (x1 + x2) / 2 + bend * (y2 - y1) * 0.01, my = (y1 + y2) / 2 - bend * (x2 - x1) * 0.01, pts = []; for (let m = 0; m <= 20; m++) { const t = (m / 20) * cl(k), u = 1 - t; pts.push([u * u * x1 + 2 * u * t * mx + t * t * x2, u * u * y1 + 2 * u * t * my + t * t * y2]); } path(pts); ink(c, a, w); };
  const staff = (x, y, h, a = 1) => { seg(x, y, x + h * 0.06, y - h, CLAY, a, 2.4); g.beginPath(); g.arc(x + h * 0.06 - 4, y - h, 4, Math.PI, TAU); ink(CLAY, a, 2.2); };
  const stone = (x, y, w, h, c = PALE, a = 0.8) => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(BODY); ink(c, a, 1.2); for (let n = 0; n < w / 7; n++) seg(x - w / 2 + 3 + n * 7, y - 2, x - w / 2 + 6 + n * 7, y - h * 0.4, c, a * 0.25, 0.6); };
  /** 希腊柱子：底在 (x, y) */
  const column = (x, y, h, a = 0.7, w = 16) => { stone(x, y, w * 1.5, 5, PALE, a); stone(x, y - h, w * 1.7, 5, PALE, a); g.beginPath(); g.moveTo(x - w / 2, y - 5); g.lineTo(x - w * 0.42, y - h); g.lineTo(x + w * 0.42, y - h); g.lineTo(x + w / 2, y - 5); g.closePath(); fill(BODY); ink(PALE, a, 1.1); for (const d of [-0.25, 0, 0.25]) seg(x + d * w, y - 6, x + d * w * 0.85, y - h, PALE, a * 0.45, 0.7); };
  /** 屋里的厅：两排柱子、横梁、地砖 */
  const hall = (H, k = 0.7) => { sky(0.6); g.fillStyle = 'rgba(12,19,40,0.72)'; g.fillRect(L, 26, R - L, H - 26); ground(H); seg(L, 26, R, 26, PALE, 0.7 * k, 1.4); seg(L, 14, R, 14, PALE, 0.5 * k, 1); for (let x = -400; x < R; x += 20) seg(x, 14, x, 26, PALE, 0.3 * k, 0.7); for (const x of [-376, -232, -88, 24, 376, 488, 632, 776]) column(x, H, H - 26, k, 17); };
  const wreath = (x, y, r, k = 1, a = 1) => { for (let n = 0; n < 22; n++) { const q = n / 22; if (q > k) break; for (const e of [-1, 1]) { const t = Math.PI / 2 + e * (0.12 + q * (Math.PI - 0.4)), px = x + Math.cos(t) * r, py = y + Math.sin(t) * r; at(px, py, t + e * (Math.PI / 2 - 0.55 * (n % 2 ? 1 : -1)), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.16, -r * 0.13, r * 0.36, 0); g.quadraticCurveTo(r * 0.16, r * 0.13, 0, 0); fill(`rgba(64,96,62,${a})`); ink(GREEN, a, 0.9); }); } } };

  // ── 肢体：陶土色，原点在中间，大约 50 高 ──
  const PART = {
    hand: (c, a, body) => { const F = [[-11, -4, -15, -25], [-4, -8, -5.5, -33], [4, -8, 4.5, -32], [11, -5, 14, -24], [11, 9, 24, -4]]; for (const [w, col, al] of [[10.4, c, a], [7.6, null, 1]]) { for (const q of F) { path([[q[0], q[1]], [q[2], q[3]]]); if (col) ink(col, al, w); else { g.strokeStyle = body; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); } } g.beginPath(); g.roundRect(-16 + (col ? 0 : 1.4), -9 + (col ? 0 : 1.4), 32 - (col ? 0 : 2.8), 30 - (col ? 0 : 2.8), 10); if (col) fill(`rgba(${col},${al})`); else fill(body); } g.beginPath(); g.moveTo(-10, 3); g.quadraticCurveTo(0, -3, 11, 1); ink(c, a * 0.55, 0.9); g.beginPath(); g.moveTo(6, -2); g.quadraticCurveTo(-3, 6, 1, 17); ink(c, a * 0.55, 0.9); },
    foot: (c, a, body) => { g.beginPath(); g.moveTo(-15, -30); g.quadraticCurveTo(-12, -14, -19, -2); g.quadraticCurveTo(-23, 11, -12, 13); g.quadraticCurveTo(4, 9, 14, 13); g.lineTo(27, 13); g.quadraticCurveTo(34, 9, 27, 3); g.quadraticCurveTo(10, -4, 5, -30); g.closePath(); fill(body); ink(c, a, 1.5); for (const x of [17, 21.5, 26]) { g.beginPath(); g.moveTo(x, 12.5); g.quadraticCurveTo(x + 2.5, 8, x + 0.5, 4.5); ink(c, a * 0.8, 1); } g.beginPath(); g.arc(-6, -10, 3.6, 2.2, 5.6); ink(c, a * 0.7, 1); },
    ear: (c, a, body) => { g.beginPath(); g.moveTo(-9, -8); g.bezierCurveTo(-13, -30, 17, -32, 17, -9); g.bezierCurveTo(17, 5, 7, 8, 6, 18); g.bezierCurveTo(4, 28, -9, 26, -8, 14); g.quadraticCurveTo(-10, 4, -9, -8); g.closePath(); fill(body); ink(c, a, 1.6); g.beginPath(); g.moveTo(-3, -10); g.bezierCurveTo(-4, -24, 12, -23, 11, -9); g.bezierCurveTo(10, 0, 2, 2, 3, 10); ink(c, a * 0.85, 1.2); g.beginPath(); g.moveTo(-6, 4); g.quadraticCurveTo(2, -1, 1, -9); ink(c, a * 0.7, 1); },
    eye: (c, a, body) => { g.beginPath(); g.moveTo(-27, 2); g.quadraticCurveTo(-3, -23, 27, 0); g.quadraticCurveTo(2, 19, -27, 2); g.closePath(); fill(body); ink(c, a, 1.6); ell(0, -1, 10, 10); fill('#22345c'); ink(c, a, 1.3); ell(0, -1, 4.4, 4.4); fill('#060a16'); ell(3, -4, 1.7, 1.7); fill(`rgba(${FAIR},${a})`); g.beginPath(); g.moveTo(-28, -7); g.quadraticCurveTo(-3, -32, 28, -9); ink(c, a * 0.6, 1.1); },
  };
  const part = (name, x, y, z = 1, rot = 0, { c = CLAY, a = 1, hz = 0, hc = GOLD, body = MUD, flip = 1 } = {}) => { haze(x, y, 56 * z, hz, hc); fade(a, () => at(x, y, rot, () => { g.scale(z * flip, z); PART[name](c, 1, body); })); };
  return { haze, ground, land, fade, one, glow, rays, flame, lamp, loaf, basket, scroll, strand, thread, staff, stone, column, hall, wreath, part };
};

export const BEATS = [
  { at: '关于属灵的事', set: 'letter', dur: 6.5, p: {} },
  { at: '不会出声的偶像', set: 'idols', dur: 7, p: {} },
  { at: '耶稣是该受咒诅的', set: 'say', dur: 6.5, p: {} },
  { at: '也没有人能说', set: 'say', dur: 6.5, p: { yes: 1 } },
  { at: '恩赐有分别', set: 'vessels', dur: 7, p: { fill: 1 } },
  { at: '服事有分别', set: 'work', dur: 7, p: {} },
  { at: '为了大家的益处', set: 'share', dur: 7, p: {} },
  { at: '智慧的言语', set: 'words', dur: 7, p: {} },
  { at: '医病的恩赐，有人能行神迹', set: 'heal', dur: 7, p: {} },
  { at: '分辨各样的灵', set: 'tell', dur: 7.5, p: {} },
  { at: '还有人能翻译方言', set: 'tongue', dur: 7, p: {} },
  { at: '分给各人', set: 'give', dur: 7, p: {} },
  { at: '身体是一个，却有许多肢体', set: 'body', dur: 7, p: { join: 1 } },
  { at: '是奴隶还是自由人', set: 'bath', dur: 8, p: {} },
  { at: '也都喝了这一位灵', set: 'drink', dur: 6.5, p: {} },
  { at: '假如脚说', set: 'apart', dur: 6.5, p: { ft: 1 } },
  { at: '假如耳朵说', set: 'apart', dur: 6.5, p: { er: 1 } },
  { at: '如果全身都是眼睛', set: 'same', dur: 6, p: {} },
  { at: '如果全身都是听觉', set: 'same', dur: 6, p: { ears: 1 } },
  { at: '一个一个安放在身体上了', set: 'place', dur: 8, p: {} },
  { at: '眼睛不能对手说', set: 'need', dur: 7, p: {} },
  { at: '头也不能对脚说', set: 'walk', dur: 7, p: {} },
  { at: '看起来比较软弱的肢体', set: 'weak', dur: 7.5, p: {} },
  { at: '加上更多的体面', set: 'cloth', dur: 7, p: {} },
  { at: '免得身体里有分裂', set: 'mend', dur: 7, p: {} },
  { at: '一个肢体受苦', set: 'feel', dur: 7, p: { hurt: 1 } },
  { at: '一个肢体得荣耀', set: 'feel', dur: 7, p: { joy: 1 } },
  { at: '你们就是基督的身体', set: 'you', dur: 7, p: {} },
  { at: '第一是使徒', set: 'three', dur: 7, p: {} },
  { at: '然后是行神迹的', set: 'five', dur: 7, p: {} },
  { at: '难道都是使徒吗', set: 'all', dur: 7.5, p: {} },
  { at: '远远超过这些的路', set: 'way', dur: 7, p: {} },
];
const START = Object.fromEntries(['letter', 'idols', 'work', 'share', 'words', 'heal', 'tell', 'tongue', 'give', 'bath', 'drink', 'place', 'need', 'walk', 'weak', 'cloth', 'mend', 'you', 'three', 'five', 'all', 'way'].map((k) => [k, { x: 0 }]));
Object.assign(START, { say: { yes: 0 }, vessels: { fill: 0 }, body: { join: 0 }, apart: { ft: 0, er: 0 }, same: { ears: 0 }, feel: { hurt: 0, joy: 0 } });

const FOLK = crowd(47, 26, 150), NEAR = crowd(31, 12, 0, 240, 262, 40, 360);
// 身体的各部分在哪里：[什么, x, y, 大小, 转多少, 左右翻]；当中一点金光在 HEART
const HEART = [200, 134];
const PARTS = [['eye', 160, 48, 0.95, 0, 1], ['ear', 244, 48, 0.95, 0, 1], ['hand', 76, 128, 1.05, -0.5, 1], ['hand', 324, 128, 1.05, 0.5, -1], ['foot', 152, 220, 1.05, 0, -1], ['foot', 250, 220, 1.05, 0, 1]];

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, palm, path, ring, seg, shout, sky, voice } = K, V = tools(K);
  const { haze, ground, land, fade, one, glow, rays, flame, lamp, loaf, basket, scroll, strand, thread, staff, stone, column, hall, wreath, part } = V;
  const folk = (a = 0.7, dy = 0) => FOLK.forEach(([x, y, t]) => one(x, y + dy, 4.2, LAMP, a + 0.06 * Math.sin(t * 3)));
  /** 金线从当中连到每一部分。k(n) 连到哪里，off(n) 那一部分挪开多少 */
  const veins = (k, now, { off = () => [0, 0], c = () => GOLD, a = 1 } = {}) => PARTS.forEach(([, x, y], n) => { const [dx, dy] = off(n), q = k(n); if (q <= 0.01) return; for (const b of [-26, 0, 26]) thread(HEART[0], HEART[1], x + dx, y + dy, b, q, c(n), a * (b ? 0.55 : 0.95), b ? 0.9 : 1.6); const t = (now * 0.4 + n * 0.19) % 1; if (q > 0.99) { ell(lerp(HEART[0], x + dx, t), lerp(HEART[1], y + dy, t), 2, 2); fill(`rgba(${FAIR},${a * Math.sin(Math.PI * t)})`); } });
  const parts = (f = () => ({})) => PARTS.forEach(([name, x, y, z, r, flip], n) => { const o = f(n) ?? {}; part(o.name ?? name, x + (o.dx ?? 0), y + (o.dy ?? 0), z * (o.z ?? 1), o.name ? 0 : r, { flip, ...o }); });
  const crutch = (x, y, h, rot = 0, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, CLAY, a, 2.4); seg(-7, -h, 7, -h, CLAY, a, 3); });
  // 装油的小陶瓶：带一只把手、一个小底座
  const flask = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(3, -23); g.bezierCurveTo(13, -25, 14, -14, 7, -12); ink(CLAY, 1, 1.6); g.beginPath(); g.moveTo(-3, -25); g.lineTo(-2.4, -18); g.bezierCurveTo(-10, -15, -9, -5, -3, -2); g.lineTo(-5, 0); g.lineTo(5, 0); g.lineTo(3, -2); g.bezierCurveTo(9, -5, 10, -15, 2.4, -18); g.lineTo(3, -25); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.3); seg(-4.6, -25, 4.6, -25, CLAY, 1, 2); for (const y of [-13, -11, -7]) seg(-7.4, y, 7.4, y, CLAY, 0.6, 0.7); });
  // 写字用的蜡板：两片木板用绳子穿在一起，摊开
  const slate = (x, y, z = 1, rot = 0) => at(x, y, rot, () => { g.scale(z, z); for (const e of [-1, 1]) at(e * 10.5, 0, e * 0.07, () => { g.beginPath(); g.rect(-9.5, -14, 19, 28); fill('#4a3428'); ink(BRONZE, 1, 1.3); g.beginPath(); g.rect(-6.5, -11, 13, 22); fill('#141a30'); ink(BRONZE, 0.6, 0.7); for (let n = 0; n < 4; n++) path([[-4.5, -7 + n * 5], [-1.5, -8.5 + n * 5], [1, -6 + n * 5], [4 - (n * 3) % 4, -7.5 + n * 5]]), ink(LAMP, 0.85, 0.9); }); for (const q of [-7, 7]) { ell(0, q, 3, 2); ink(CLAY, 1, 1.1); } });
  const branch = (x, y, k, now) => at(x, y, 0, () => { path([[0, 0], [2, -24], [-3, -50], [4, -76]]); ink(CLAY, 1, 2.6); const T = [[2, -22, 24, -38], [0, -34, -24, -52], [-2, -48, 22, -66], [0, -60, -16, -80], [4, -76, 10, -92]]; T.forEach(([a, b, c, d], n) => { seg(a, b, c, d, CLAY, 1, 1.5); for (let m = 0; m < 3; m++) { const q = cl(k * 5 - n - m * 0.4), px = lerp(a, c, 0.4 + m * 0.3), py = lerp(b, d, 0.4 + m * 0.3); if (q <= 0) continue; for (const e of [-1, 1]) { ell(px + e * 4 * q, py - 3 * q + Math.sin(now * 1.4 + n) * 0.6, 4.4 * q, 2.1 * q, e * 0.6); fill(`rgba(96,140,84,${q})`); ink(GREEN, q, 0.8); } } if (k > 0.8) { light(c, d, 2.6 * (k - 0.8) * 5, FAIR, 1); } }); });

  return {
    letter({ s, now }) {
      const H = 224; hall(H); const k = ramp(s, 0.2, 2);
      haze(200, 110, 170, 0.5 * k, PAUL); scroll(200, 104, 190, 112, k, cl((s - 1) / 4));
      one(68, 62, 9, PAUL); haze(68, 62, 60, 0.5, PAUL); strand(78, 66, 108, 82, k, now, PAUL, 0.95, 4, 0.3);
      // 信摊开了，读信的人围过来，一个个亮了
      NEAR.forEach(([x, y, t], n) => one(x, y, 5.5, LAMP, lerp(0.35, 1, ramp(s, 1.6 + n * 0.25, 2.8 + n * 0.25)))); folk(0.5); lamp(330, H + 4, 0.8, now); lamp(-140, H + 6, 0.8, now); lamp(560, H + 6, 0.8, now);
    },
    idols({ s, now }) {
      const H = 220; land(H, 0.7);
      // 三座像：石牛、鹰、刻了头冠的石柱。绳子牵着人过来；人喊，像不应
      const base = (x, w) => { stone(x, H + 6, w, 16); stone(x, H - 10, w * 0.82, 10); };
      base(200, 104); at(200, H - 20, 0, () => { path([[-34, 0], [-34, -30], [-40, -44], [-26, -52], [16, -52], [26, -66], [40, -66], [48, -52], [42, -44], [34, -44], [30, -28], [30, 0], [20, 0], [18, -22], [-20, -22], [-22, 0]]); g.closePath(); fill('#26304f'); ink(PALE, 1, 1.8); for (const e of [0, 9]) { g.beginPath(); g.moveTo(28 + e, -66); g.quadraticCurveTo(20 + e * 2.4, -80, 30 + e * 1.6, -88); ink(PALE, 1, 2); } for (let n = 0; n < 7; n++) seg(-28 + n * 8, -48, -30 + n * 8, -26, PALE, 0.35, 0.8); path([[-38, -44], [-46, -26], [-42, -10]]); ink(PALE, 0.9, 1.4); });
      for (const x of [78, 322]) { base(x, 56); if (x < 200) { g.beginPath(); g.moveTo(x - 12, H - 20); g.lineTo(x - 15, H - 84); g.lineTo(x + 15, H - 84); g.lineTo(x + 12, H - 20); g.closePath(); fill('#26304f'); ink(PALE, 1, 1.6); for (let n = 0; n < 5; n++) seg(x - 9, H - 30 - n * 11, x + 9, H - 30 - n * 11, PALE, 0.4, 0.8); path([[x - 17, H - 84], [x - 19, H - 104], [x - 9, H - 94], [x, H - 108], [x + 9, H - 94], [x + 19, H - 104], [x + 17, H - 84]]); g.closePath(); fill('#33446f'); ink(PALE, 1, 1.5); } else { at(x, H - 20, 0, () => { g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-16, -30, -6, -50); g.quadraticCurveTo(0, -62, 9, -54); g.lineTo(17, -48); g.lineTo(8, -46); g.quadraticCurveTo(15, -22, 6, 0); g.closePath(); fill('#26304f'); ink(PALE, 1, 1.6); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -40); g.quadraticCurveTo(e * 38, -62, e * 32, -14); g.quadraticCurveTo(e * 20, -14, e * 9, -20); g.closePath(); fill('#33446f'); ink(PALE, 0.95, 1.3); for (let n = 0; n < 3; n++) seg(e * (14 + n * 6), -40 + n * 2, e * (15 + n * 5), -20 + n * 3, PALE, 0.5, 0.8); } }); } }
      const go = ease(cl(s / 4.4)); // 被牵着走，路是歪的
      [[-60, 252, 40, 246], [-30, 266, 92, 262], [460, 252, 356, 248], [440, 268, 300, 262], [-190, 256, -44, 252], [600, 256, 446, 254]].forEach(([x0, y0, x1, y1], n) => { const x = lerp(x0, x1, go) + Math.sin(go * 9 + n) * 5, y = lerp(y0, y1, go), e = x0 < 200 ? 1 : -1, tx = e > 0 ? 78 : 322, d = tx - x; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 0.5, y + 12 * (1 - go) + 4, tx, H - 4); ink(CLAY, 0.85, 1.3); one(x, y, 5.5, LAMP, 0.8); shout(x, y, 0.5 * ramp(s, 3.6, 5), 42, LAMP); });
    },
    say({ s, now, p, B }) {
      const H = 226; land(H, 0.7); const y = p.yes; glow(200, 58, 13, now); rays(200, 58, 22, 40, 0.75, now, 18); folk(0.55);
      const who = (x, on, k) => { one(x, 196, 10, LAMP); haze(x, 196, 60, 0.5 * on); fade(on, () => { flame(x, 201, 15, 4.4, now * 4 + x, '248,186,84', 1); flame(x, 201, 8, 2.2, now * 5 + x, '255,240,200', 1); }); };
      const k = B.p.yes ? 1 : ramp(s, 0.4, 2.6);
      strand(104, 182, 184, 70, k, now, GOLD, 0.95, 5, 0.22, 2);
      // 右边那一个里面没有那点火：说出来的是带刺的红，到不了；火落下来以后，说的就变了
      const bad = (B.p.yes ? 1 : ramp(s, 1.4, 3.4)) * (1 - ramp(y, 0, 0.35)); if (bad > 0.02) { strand(298, 182, lerp(298, 246, bad), lerp(182, 104, bad), 1, now, RED, bad, 7, 0.2, 2, 1); for (let n = 0; n < 7; n++) { const t = (now * 0.5 + n / 7) % 1; ell(244 + Math.sin(n * 5) * 9 + t * 8, 104 + t * 34, 1.6, 1.6); fill(`rgba(${RED},${bad * (1 - t)})`); } }
      const drop = ramp(y, 0.2, 0.7); if (B.p.yes) { if (drop > 0 && drop < 1) flame(lerp(214, 300, drop), lerp(74, 196, drop), 16, 4.4, now * 5, '255,214,130', 1); strand(296, 182, 216, 70, ramp(y, 0.75, 1), now, GOLD, 0.95, 5, 0.22, 2); }
      who(100, 1); who(300, B.p.yes ? ramp(y, 0.65, 0.8) : 0);
    },
    vessels({ s, now, p }) {
      const H = 222; land(H, 0.8); glow(200, 40, 13, now); rays(200, 40, 21, 36, 0.8, now, 18);
      // 同一位灵，倒进样子都不一样的器皿：高瓶、碗、罐、杯、盆
      const S = [[46, 72, [[-7, 0], [-13, -8], [-15, -40], [-6, -56], [-9, -70], [9, -70], [6, -56], [15, -40], [13, -8], [7, 0]]], [122, 28, [[-9, 0], [-24, -10], [-29, -26], [29, -26], [24, -10], [9, 0]]], [200, 50, [[-12, 0], [-25, -18], [-22, -36], [-11, -48], [11, -48], [22, -36], [25, -18], [12, 0]]], [276, 40, [[-11, 0], [-3, -4], [-3, -14], [-15, -20], [-17, -38], [17, -38], [15, -20], [3, -14], [3, -4], [11, 0]]], [352, 22, [[-20, 0], [-34, -20], [34, -20], [20, 0]]]];
      S.forEach(([x, h, P], n) => { const k = ramp(s, 0.4 + n * 0.55, 2.2 + n * 0.55), lv = ramp(s, 1.6 + n * 0.55, 4 + n * 0.55), y = H + 14 - (n % 2) * 6;
        thread(200, 52, x, y - h + 2, (x - 200) * -0.12, k, GOLD, 0.9, 3); thread(200, 52, x, y - h + 2, (x - 200) * -0.12, k, FAIR, 0.8, 1.1);
        at(x, y, 0, () => { path(P); g.closePath(); fill('#2a2433'); g.save(); path(P); g.closePath(); g.clip(); g.fillStyle = `rgba(${GOLD},0.8)`; const t = -(h - 5) * lv; g.fillRect(-40, t + Math.sin(now * 2 + n), 80, 90); seg(-40, t + Math.sin(now * 2 + n), 40, t + Math.sin(now * 2 + n), FAIR, lv > 0 ? 1 : 0, 1.4); g.restore(); path(P); g.closePath(); ink(CLAY, 1, 1.8); }); haze(x, y - h * 0.5, 44, 0.45 * lv); });
      folk(0.5);
    },
    work({ s, now }) {
      const H = 216; land(H, 0.8); glow(200, 36, 12, now); rays(200, 36, 20, 34, 0.75, now, 16);
      const W = [[46, 236], [148, 238], [252, 238], [352, 236]];
      // 四个人各做各的：提水、织布、烤饼、添灯油；同一道金光在每个人里面动
      jar(24, H + 24, 40, 0.95);
      at(140, H + 18, 0, () => { for (const x of [-26, 26]) seg(x, 0, x * 0.9, -74, CLAY, 1, 2.6); seg(-28, -72, 28, -72, CLAY, 1, 3); for (let n = -7; n <= 7; n++) seg(n * 3, -70, n * 3, -12, LAMP, 0.55, 0.8); const k = 12 + 24 * ramp(s, 0.5, 6.5); for (let y = 0; y < k; y += 3.2) seg(-22, -68 + y, 22, -68 + y, n2(y), 0.95, 2.4); for (let n = -3; n <= 3; n++) { ell(n * 7, -9, 2.6, 3.4); fill('#5b4334'); ink(CLAY, 0.9, 0.9); } });
      at(262, H + 16, 0, () => { g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(-30, -44, 0, -46); g.quadraticCurveTo(30, -44, 30, 0); g.closePath(); fill('#3a2c30'); ink(CLAY, 1, 1.6); for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) seg(-22 + n * 10 + (r % 2) * 5, -10 - r * 11, -15 + n * 10 + (r % 2) * 5, -10 - r * 11, CLAY, 0.35, 0.8); g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-13, -20, 0, -21); g.quadraticCurveTo(13, -20, 13, 0); g.closePath(); fill('#2a120c'); ink(PAUL, 1, 1.2); for (const x of [-6, 0, 6]) flame(x, 0, 13, 4, now * 5 + x, '244,150,70', 0.9); }); loaf(300, H + 26, 1.1); loaf(290, H + 20, 1.1);
      stone(358, H + 16, 34, 34); lamp(358, H - 18, 0.85, now, 0.4 + 0.6 * ramp(s, 1, 4));
      function n2(y) { return y % 6.4 < 3 ? BRONZE : '176,166,232'; }
      W.forEach(([x, y], n) => { const k = ramp(s, 0.3 + n * 0.5, 2 + n * 0.5); thread(200, 48, x, y - 6, (x - 200) * -0.1, k, GOLD, 0.7, 1.4); const t = (now * 0.4 + n * 0.25) % 1; if (k > 0.99) { ell(lerp(200, x, t), lerp(48, y - 6, t), 1.8, 1.8); fill(`rgba(${FAIR},${Math.sin(Math.PI * t)})`); } one(x + Math.sin(now * 1.5 + n) * 4, y, 6.5, LAMP); fade(k, () => light(x + Math.sin(now * 1.5 + n) * 4, y, 2.8, GOLD, 1)); });
      FOLK.forEach(([x, y]) => (x < -20 || x > 420) && one(x, y, 4, LAMP, 0.5)); palm(-110, H + 6, 70); palm(500, H + 6, 78);
    },
    share({ s, now }) {
      const H = 210; land(H, 0.8);
      // 三个人各捧着自己的一份，都往当中倒；水顺着渠流到每个人那里
      const k = ramp(s, 0.4, 2.4), f = ramp(s, 1.6, 4.4);
      ell(200, 226, 118, 26); fill('#1c2744'); ink(CLAY, 1, 2); ell(200, 226, 110, 22); fill('#0d1430'); g.save(); ell(200, 226, 110, 22); g.clip(); fade(f, () => { ell(200, 226, 110 * lerp(0.4, 1, f), 22 * lerp(0.4, 1, f)); fill(`rgba(200,156,76,0.85)`); for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ell(200, 226, t * 110, t * 22); ink(FAIR, 0.8 * (1 - t), 1.2); } }); g.restore();
      haze(200, 222, 150, 0.45 * f);
      [[104, 128, 1], [200, 104, 1], [296, 128, -1]].forEach(([x, y, e], n) => { const q = ramp(s, 0.3 + n * 0.4, 1.6 + n * 0.4), ex = x + e * 26, ey = y + 4; g.beginPath(); if (q > 0.6) { thread(ex, ey, ex + e * 14, 220, e * 10, ramp(s, 1.2 + n * 0.4, 2.6 + n * 0.4), GOLD, 0.9, 4); thread(ex, ey, ex + e * 14, 220, e * 10, ramp(s, 1.2 + n * 0.4, 2.6 + n * 0.4), FAIR, 0.9, 1.4); } at(x, y + 6, e * 1.35 * q, () => jar(0, 18, 44, 1)); haze(x, y, 40, 0.4); one(x - e * 24, y - 6, 7, LAMP); fade(1, () => light(x - e * 24, y - 6, 3, GOLD, 1)); });
      for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + 0.26, x = 200 + Math.cos(a) * 146, y = 230 + Math.sin(a) * 36, q = ramp(s, 3 + (n % 5) * 0.3, 5 + (n % 5) * 0.3); one(x, y, 4.6 + 1.6 * q, LAMP, lerp(0.35, 1, q)); if (q > 0.1) light(x, y, 2.4 * q, GOLD, q); }
      FOLK.forEach(([x, y]) => (x < 20 || x > 380) && one(x, y, 4, LAMP, lerp(0.35, 0.9, f)));
    },
    words({ s, now }) {
      const H = 218; land(H, 0.8); folk(0.5); const k = (n) => ramp(s, 0.3 + n * 1.1, 2 + n * 1.1);
      // 左：一句话，听的人都亮了；中：摊开的书卷；右：刮大风，那一点站在石头上不动
      fade(0.25 + 0.75 * k(0), () => { one(70, 150, 8, LAMP); light(70, 150, 3.4, GOLD, k(0)); [[30, 226], [70, 240], [112, 228]].forEach(([x, y], n) => { strand(70, 160, x, y - 8, k(0), now, GOLD, 0.9, 3.4, 0.24, 1.6); one(x, y, 5, LAMP, lerp(0.4, 1, k(0))); }); });
      fade(0.25 + 0.75 * k(1), () => { scroll(200, 118, 88, 76, k(1), ramp(s, 1.6, 4)); one(200, 200, 8, LAMP); light(200, 200, 3.4, GOLD, k(1)); });
      fade(0.25 + 0.75 * k(2), () => { path([[288, H + 22], [300, 190], [314, 176], [346, 174], [362, 192], [374, H + 22]]); g.closePath(); fill(BODY); ink(PALE, 1, 1.6); for (let n = 0; n < 5; n++) seg(308 + n * 11, 188 + n * 3, 302 + n * 12, 214, PALE, 0.35, 0.8); for (let n = 0; n < 12; n++) { const t = (now * 0.55 + n * 0.17) % 1, y = 110 + (n * 23) % 78, x = 412 - t * 130; path([[x, y], [x - 14, y - 3], [x - 32, y + 1]]); ink(PALE, 0.8 * Math.sin(Math.PI * t), 1.2); } one(330, 162, 8, LAMP); flame(330, 167, 13, 3.6, 0, '248,186,84', 1); haze(330, 160, 50, 0.4); });
    },
    heal({ s, now }) {
      const H = 218; land(H, 0.8); folk(0.5); const k = ramp(s, 1.2, 3.6), b = ramp(s, 2.6, 6);
      // 左：躺在席子上的人起来了，拐杖倒在一边；右：枯枝发芽
      at(94, H + 22, 0, () => { path([[-52, 0], [-40, -14], [52, -14], [40, 0]]); g.closePath(); fill('#3a3046'); ink(CLAY, 0.95, 1.4); for (let n = 1; n < 9; n++) seg(-52 + n * 10.4, 0, -40 + n * 10.4, -14, CLAY, 0.4, 0.8); });
      crutch(lerp(34, 118, k), lerp(H + 16, H + 40, k), 66, lerp(-0.2, -1.5, ramp(s, 1.6, 3.2)));
      const y = lerp(H + 10, 142, k); haze(96, y, 60, 0.6 * k); one(96, y, lerp(5, 9, k), LAMP, lerp(0.35, 1, k)); light(96, y, 3.8 * k, GOLD, k); one(150, 196, 7, LAMP); light(150, 196, 3.2, GOLD, 1); thread(150, 196, 96, H + 8, 26, ramp(s, 0.3, 1.4), GOLD, 0.9 * (1 - ramp(s, 3, 4)), 1.8);
      haze(296, 160, 90, 0.4 * b); branch(296, H + 14, b, now); one(248, H + 18, 7, LAMP); light(248, H + 18, 3.2, GOLD, 1); thread(248, H + 18, 294, H - 10, 22, ramp(s, 1.6, 2.8), GOLD, 0.8, 1.6);
    },
    tell({ s, now }) {
      const H = 222; land(H, 0.7); folk(0.5);
      // 左：声音从上面来，他再对人讲出去
      at(80, 178, 0, () => { g.scale(0.7, 0.9); voice(0, 0, 1.5, FAIR); }); one(80, 176, 8, LAMP); light(80, 176, 3.4, GOLD, 1); [[34, 240], [80, 250], [126, 240]].forEach(([x, y]) => { strand(80, 186, x, y - 7, ramp(s, 0.8, 2.4), now, FAIR, 0.9, 3, 0.24, 1.5); one(x, y, 5, LAMP, lerp(0.4, 1, ramp(s, 1.6, 2.8))); });
      // 右：四团看起来一样的火，金圈照过去才看得出哪一团是真的
      const X = [196, 246, 296, 346], q = lerp(170, 372, ramp(s, 1.6, 5.8)); X.forEach((x, n) => { const k = cl((q - x + 4) / 16), good = n === 0 || n === 2, c = good ? '248,200,104' : RED; stone(x, 172, 24, 26); fade(1 - k, () => flame(x, 146, 34, 9, now * 4 + n * 2, '214,224,248', 0.9)); fade(k, () => { haze(x, 130, 44, 0.6, good ? GOLD : RED); flame(x, 146, good ? 42 : 34, 10, now * 4 + n * 2, c, 1); flame(x, 146, good ? 24 : 0, 5, now * 5 + n, '255,240,200', 1); if (!good) { for (let m = 0; m < 3; m++) { const t = (now * 0.4 + m / 3) % 1; ell(x + Math.sin(t * 6 + m) * 7, 116 - t * 46, 4 + t * 7, 3 + t * 5); fill(`rgba(20,12,18,${0.8 * (1 - t)})`); ink(RED, 0.5 * (1 - t), 0.8); } } }); });
      if (s < 6) { ring(q, 130, 26, GOLD, 0.95, 2); ring(q, 130, 30, GOLD, 0.4, 0.9); } one(272, 232, 8, LAMP); light(272, 232, 3.4, GOLD, 1); seg(272, 222, lerp(272, q, 0.55), lerp(222, 156, 0.8), GOLD, s < 6 ? 0.7 : 0, 1);
    },
    tongue({ s, now }) {
      const H = 224; land(H, 0.8); folk(0.4); const Y = 136;
      one(48, Y, 9, LAMP); light(48, Y, 3.8, GOLD, 1);
      VOICES.forEach((c, n) => { const o = (n - 2.5) * 15; strand(58, Y + o * 0.2, 190, Y + o * 0.1, ramp(s, 0.2 + n * 0.12, 2 + n * 0.12), now * (1 + n * 0.16), c, 0.95, 26 + n * 3, 0.07 + n * 0.016, 1.8); });
      haze(200, Y, 60, 0.6 * ramp(s, 1.8, 3)); one(200, Y, 10, LAMP); light(200, Y, 4.4, GOLD, 1); ring(200, Y, 17, GOLD, 0.8 * ramp(s, 1.8, 3), 1.4);
      [[330, 84], [352, 118], [360, 152], [346, 188]].forEach(([x, y], n) => { const k = ramp(s, 2.6 + n * 0.2, 4.4 + n * 0.2); thread(214, Y, x - 9, y, 0, k, GOLD, 0.95, 2); one(x, y, 7, LAMP, lerp(0.35, 1, k)); if (k > 0.9) ring(x, y, 12, GOLD, (k - 0.9) * 8, 1.2); });
    },
    give({ s, now }) {
      const H = 214; land(H, 0.8); glow(200, 44, 15, now); rays(200, 44, 24, 44, 0.85, now, 22);
      // 前面几样都到齐了：书卷、药瓶、拐杖、灯、发芽的枝、写字板
      const X = [36, 104, 168, 234, 298, 364]; X.forEach((x, n) => { const y = 238 + (n % 2) * 14, k = ramp(s, 0.4 + n * 0.6, 2 + n * 0.6), b = (x - 200) * -0.14; thread(200, 58, x, y - 42, b, k, GOLD, 0.9, 1.7); const t = (now * 0.4 + n * 0.17) % 1; if (k > 0.99) { ell(lerp(200, x, t), lerp(58, y - 42, t), 2, 2); fill(`rgba(${FAIR},${Math.sin(Math.PI * t)})`); }
        fade(ramp(k, 0.7, 1), () => { haze(x, y - 26, 34, 0.45); [() => scroll(x, y - 28, 34, 30), () => flask(x, y - 12, 1.35), () => slate(x, y - 32, 0.85), () => lamp(x + 6, y - 14, 0.75, now), () => { at(x, y - 12, 0, () => { g.scale(0.42, 0.42); branch(0, 0, 1, now); }); }, () => loafs(x, y - 14)][n](); }); one(x, y, 6, LAMP, lerp(0.45, 1, k)); });
      function loafs(x, y) { basket(x, y, 17); loaf(x - 7, y - 9, 0.8); loaf(x + 7, y - 9, 0.8); loaf(x, y - 14, 0.8); }
      FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4, LAMP, 0.55));
    },
    body({ s, now, p }) {
      const k = p.join, H = 252; sky(0.9); ground(H); haze(...HEART, 150, 0.55 * k);
      const D = [[-70, 34], [84, 20], [-48, -58], [40, -70], [-80, 18], [92, 22]], o = (n) => [D[n][0] * (1 - k), D[n][1] * (1 - k)];
      veins((n) => ramp(s, 1.6 + n * 0.35, 3.4 + n * 0.35), now, { off: o });
      parts((n) => ({ dx: o(n)[0], dy: o(n)[1] + Math.sin(now * 0.8 + n) * 3 * (1 - k), a: lerp(0.55, 1, k), hz: 0.3 * k })); glow(...HEART, lerp(3, 13, k), now, Math.max(0.2, k)); FOLK.forEach(([x, y]) => (x < 40 || x > 360) && one(x, y + 8, 4, LAMP, 0.5));
    },
    bath({ s, now }) {
      sky(0.8); K.hills(168, L, R, 0.7); const W = 184; g.fillStyle = LAND; g.fillRect(L, 166, R - L, 500); seg(L, 166, R, 166, PALE, 0.6, 1);
      // 水：四个人从左边带着各自的记号下去，从右边上来都一样
      const M = [['scroll', 0], ['column', 1], ['chain', 2], ['ring', 3]];
      g.beginPath(); g.moveTo(70, W); g.quadraticCurveTo(110, 262, 200, 264); g.quadraticCurveTo(290, 262, 330, W); g.closePath(); fill('#142a50'); ink(LAMP, 0.9, 1.6); for (let n = 0; n < 6; n++) { const pts = [], w = 118 - n * 14; for (let x = -w; x <= w; x += 6) pts.push([200 + x, W + 6 + n * 12 + Math.sin(x * 0.08 + now * 1.4 + n) * 1.6]); path(pts); ink(LAMP, 0.55 - n * 0.06, 1); } haze(200, 214, 120, 0.4);
      for (let n = 0; n < 3; n++) { stone(66 - n * 22, W + 12 - n * 8, 24, 10); stone(334 + n * 22, W + 12 - n * 8, 24, 10); }
      const mark = (kind, x, y) => { if (kind === 'scroll') scroll(x, y - 27, 32, 30); else if (kind === 'column') wreath(x, y - 27, 15); else if (kind === 'chain') { for (let m = 0; m < 4; m++) { ell(x - 14 + m * 9, y - 20 + Math.abs(m - 1.5) * -3, 6.4, 4, m % 2 ? 0.6 : -0.6); ink(PALE, 1, 2.2); } } else { ring(x, y - 21, 8.5, GOLD, 1, 2.8); ell(x, y - 31, 4.4, 3.4); fill(`rgba(${RED},1)`); } };
      M.forEach(([kind, n]) => { const t = cl((s - 0.2 - n * 1.15) / 3.9), x0 = 20 - n * 4 - (1 - 0) * 0, a = [-8 + n * 42, 158], q = t < 0.5 ? t * 2 : (t - 0.5) * 2, end = [286 + n * 32, 156 - (n % 2) * 14]; const x = t < 0.5 ? lerp(a[0], 200, ease(q)) : lerp(200, end[0], ease(q)), y = t < 0.5 ? lerp(a[1], 232, q ** 1.6) : lerp(232, end[1], 1 - (1 - q) ** 1.6), wet = ramp(t, 0.35, 0.6); fade(1 - wet, () => mark(kind, x, y)); one(x, y, 6.5, LAMP); light(x, y, 3.2 * wet, GOLD, wet); ring(x, y, 11, GOLD, 0.9 * ramp(t, 0.8, 1), 1.4);
        if (n && t >= 1) { const p0 = [286 + (n - 1) * 32, 156 - ((n - 1) % 2) * 14]; seg(p0[0] + 11, p0[1], x - 11, y, GOLD, 0.9, 1.6); } });
      // 记号留在水底
      fade(ramp(s, 3, 4.5) * 0.45, () => { mark('chain', 182, 264); mark('ring', 220, 262); mark('scroll', 144, 252); mark('column', 256, 254); });
    },
    drink({ s, now }) {
      const H = 210; land(H, 0.8);
      // 石头里一道泉，大家用各样的杯子接同一股水
      const k = ramp(s, 0.2, 1.8); path([[132, H + 10], [140, 150], [158, 112], [186, 96], [220, 98], [246, 118], [258, 154], [270, H + 10]]); g.closePath(); fill(BODY); ink(PALE, 1, 1.8); for (let n = 0; n < 8; n++) seg(150 + n * 13, 122 + (n * 17) % 26, 146 + n * 14, 150 + (n * 17) % 30, PALE, 0.4, 0.9); ell(200, 128, 13, 7); fill('#060a16'); ink(PALE, 0.8, 1.1);
      for (let n = -2; n <= 2; n++) { thread(200 + n * 3, 130, 200 + n * 9, H + 18, n * 2, k, n % 2 ? FAIR : GOLD, 0.95, 2.6); } haze(200, 170, 90, 0.5 * k); ell(200, H + 24, 76, 15); fill('#6f5a34'); ink(GOLD, 0.95, 1.4); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ell(200, H + 24, t * 74, t * 14); ink(FAIR, 0.8 * (1 - t), 1.1); }
      [[34, 218], [70, 240], [104, 256], [296, 256], [332, 240], [368, 218], [-30, 236], [430, 236], [-96, 246], [500, 246]].forEach(([x, y], n) => { const q = ramp(s, 1.4 + (n % 6) * 0.45, 3 + (n % 6) * 0.45), e = x < 200 ? 1 : -1, cx = x + e * 15; at(cx, y + 3, 0, () => { path([[-6, -10], [-4, 0], [4, 0], [6, -10]]); g.closePath(); fill(q > 0.5 ? '#a8823e' : '#2a2433'); ink(CLAY, 1, 1.3); }); one(x, y, 6, LAMP, lerp(0.4, 1, q)); light(x, y, 3 * q, GOLD, q); });
    },
    apart({ now, p }) {
      const H = 254; sky(0.85); ground(H); const f = p.ft, e = p.er, pull = 1 + 0.05 * Math.sin(now * 2.4);
      const o = (n) => (n === 4 ? [-92 * f * pull, 8 * f] : n === 1 ? [104 * e * pull, -8 * e] : [0, 0]);
      haze(...HEART, 130, 0.5); veins(() => 1, now, { off: o });
      // 走开的那一个暗下去、转过身；线拉得老长，没有断
      parts((n) => { const away = n === 4 ? f : n === 1 ? e : 0, like = n === 2 ? f : n === 0 ? e : 0; return { dx: o(n)[0], dy: o(n)[1], hz: like * 0.8 + 0.12, c: away > 0.5 ? LAMP : CLAY, body: away > 0.5 ? '#26304f' : MUD, z: 1 + like * 0.16 }; });
      for (const [k, x, y] of [[f, 60, 228], [e, 348, 40]]) if (k > 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ring(x, y, 34 + t * 22, LAMP, 0.6 * (1 - t) * (k - 0.5) * 2, 1); }
      glow(...HEART, 13, now);
    },
    same({ s, now, p, B }) {
      const H = 254, e = p.ears; sky(0.8); ground(H); haze(...HEART, 110, 0.3); veins(() => 1, now, { a: 0.6 });
      for (const [name, a] of [['eye', cl(1 - e * 2.6)], ['ear', cl(e * 1.7 - 0.7)]]) parts((n) => ({ name, a, dy: n > 3 ? -14 : 0, z: 1.05 }));
      // 笛声从左边来，满身眼睛，没有一个听得见；花香过来，满身耳朵，没有一个闻得到
      fade(1 - e, () => { at(12, 196, -0.5, () => { g.beginPath(); g.roundRect(-6, -4, 70, 8, 3); fill('#5b4334'); ink(CLAY, 1, 1.5); for (let n = 0; n < 5; n++) { ell(16 + n * 9, 0, 1.6, 1.6); fill('#060a16'); } }); for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1; g.beginPath(); g.arc(66, 166, 16 + t * 330, -1, 0.7); ink(TEAL, 0.95 * (1 - t), 1.8); } });
      fade(e, () => { at(26, 236, 0, () => { for (let n = 0; n < 5; n++) { const a = -1.5 + (n - 2) * 0.4, x = Math.cos(a) * 44, y = Math.sin(a) * (44 + (n % 2) * 12); g.beginPath(); g.moveTo(0, 14); g.quadraticCurveTo(x * 0.3, y * 0.6, x, y); ink(GREEN, 1, 1.6); for (let m = 0; m < 6; m++) { const q = (m / 6) * TAU; ell(x + Math.cos(q) * 5, y + Math.sin(q) * 5, 4, 2.6, q); fill('rgba(226,160,190,0.95)'); } ell(x, y, 2.6, 2.6); fill(`rgba(${GOLD},1)`); } }); jar(26, 262, 30, 1); for (let n = 0; n < 5; n++) { const pts = []; for (let m = 0; m <= 40; m++) { const t = m / 40; pts.push([30 + t * 380, 190 - n * 16 - Math.sin(t * 7 - now * 1.2 + n) * 11 * t - t * 26]); } path(pts); ink('226,160,190', 0.6, 1.5); } });
    },
    place({ s, now }) {
      const H = 254; sky(0.9); ground(H); const O = [2, 4, 0, 3, 1, 5], t = (n) => 0.4 + O.indexOf(n) * 0.85, d = (n) => ramp(s, t(n), t(n) + 1.1);
      haze(...HEART, 150, 0.5 * ramp(s, 5, 7)); PARTS.forEach(([, x, y], n) => ring(x, y, 33, PALE, 0.4 * (1 - d(n)), 1)); // 空着的位置
      veins((n) => ramp(s, t(n) + 0.9, t(n) + 1.8), now); parts((n) => ({ dx: (200 - PARTS[n][1]) * (1 - d(n)), dy: (-40 - PARTS[n][2]) * (1 - d(n)), a: cl(d(n) * 4), hz: 0.7 * Math.sin(Math.PI * cl((s - t(n)) / 2)) + 0.15 })); glow(...HEART, 13, now); FOLK.forEach(([x, y]) => (x < 40 || x > 360) && one(x, y + 8, 4, LAMP, 0.5));
    },
    need({ s, now }) {
      const H = 200; land(H, 0.8);
      // 眼睛看得见桌上的饼，拿不起来；手伸过来，才拿到
      const k = ramp(s, 2.2, 4), up = ramp(s, 4.2, 6), bx = 232, by = 184 - 62 * up; at(236, 0, 0, () => { g.beginPath(); g.rect(-86, 188, 172, 10); fill('#4a3428'); ink(CLAY, 1, 1.6); for (const x of [-72, 72]) { g.beginPath(); g.rect(x - 5, 198, 10, 48); fill('#3a2a26'); ink(CLAY, 0.9, 1.3); } }); jar(296, 188, 38, 0.95);
      part('eye', 84, 78, 1.7, 0, { hz: 0.4, hc: LAMP }); const m = (now * 0.6) % 1; for (let n = 0; n < 15; n++) { const t = (n + m) / 15; ell(lerp(134, bx - 12, t), lerp(84, by - 4, t), 1.6, 1.6); fill(`rgba(${LAMP},${0.95 * Math.sin(Math.PI * t) ** 0.5})`); }
      loaf(bx, by, 2.1); haze(bx, by - 8, 50, 0.6 * up); part('hand', lerp(430, 258, k), lerp(40, by - 26, k), 1.5, -2.5, { flip: -1, hz: 0.3, a: cl(s) }); if (k > 0.5) loaf(bx, by, 2.1);
      thread(118, 104, lerp(430, 270, k), lerp(20, by - 50, k), -40, ramp(s, 1.4, 3), GOLD, 0.8, 1.5); FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4, LAMP, 0.5));
    },
    walk({ s, now }) {
      const H = 226; land(H, 0.9); const k = ease(cl((s - 0.8) / 5.2)), x = lerp(62, 252, k), st = k > 0 && k < 1 ? Math.sin(s * 5.4) : 0.35;
      // 头在上面看得见前面的屋子，要脚才走得到
      at(352, H + 12, 0, () => { g.beginPath(); g.rect(-34, -72, 90, 72); fill('#1c2744'); ink(CLAY, 1, 1.6); seg(-38, -73, 60, -73, CLAY, 1, 3); for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) seg(-30 + n * 15 + (r % 2) * 7, -8 - r * 11, -20 + n * 15 + (r % 2) * 7, -8 - r * 11, CLAY, 0.22, 0.7); g.beginPath(); g.rect(-22, -44, 24, 44); fill('#5e4220'); ink(GOLD, 1, 1.4); haze(-10, -20, 50, 0.6, PAUL); });
      for (let n = 0; n < 14; n++) { const q = 30 + n * 17; if (q < x - 34) { ell(q, H + 24 + (n % 2) * 9, 6, 2.6, -0.1); fill(`rgba(${PALE},0.55)`); } }
      thread(x, 74, x - 20, 176, 16, 1, GOLD, 0.9, 1.6); thread(x, 74, x + 20, 176, -16, 1, GOLD, 0.9, 1.6); part('eye', x + 18, 48, 0.95, 0, { hz: 0.3 }); part('ear', x - 32, 50, 0.95, 0, { flip: -1, hz: 0.3 }); thread(x, 74, x - 30, 74, 0, 1, GOLD, 0.9, 1.6); thread(x, 74, x + 18, 64, 0, 1, GOLD, 0.9, 1.6); glow(x, 126, 8, now);
      part('foot', x - 22 + st * 14, H - 8 - Math.max(0, st) * 12, 1.05, -Math.max(0, st) * 0.3, { hz: 0.35 }); part('foot', x + 22 - st * 14, H - 2 - Math.max(0, -st) * 12, 1.05, -Math.max(0, -st) * 0.3, { hz: 0.35 });
      FOLK.forEach(([q, y]) => (q < -20 || q > 430) && one(q, y, 4, LAMP, 0.5));
    },
    weak({ s, now }) {
      const H = 254; sky(0.85); ground(H); const dim = Math.min(ramp(s, 1.2, 2.2), 1 - ramp(s, 3.8, 5.2)), on = 1 - dim, big = ramp(s, 4.4, 6.4), X = 200, Y = 196;
      // 当中最不起眼的小小一点：它一灭，别的全暗；它一亮，别的才亮
      haze(...HEART, 130, 0.5 * on); veins(() => 1, now, { c: () => (on > 0.4 ? GOLD : PALE), a: lerp(0.3, 1, on) }); thread(...HEART, X, Y, 0, 1, on > 0.4 ? GOLD : PALE, lerp(0.35, 1, on), 1.8); PARTS.forEach(([, x, y]) => thread(X, Y, x, y, 30, big, GOLD, 0.75, 1.3));
      parts((n) => ({ a: lerp(0.28, 1, on), hz: 0.25 * on })); glow(...HEART, 13, now, lerp(0.35, 1, on)); haze(X, Y, 60, 0.9 * big, FAIR); light(X, Y, lerp(3, 7, big), LAMP, Math.max(0.12, on)); ring(X, Y, 14, FAIR, 0.35 + 0.6 * big, 1.3);
    },
    cloth({ s, now }) {
      const H = 254; sky(0.85); ground(H); const k = ramp(s, 1, 4.2); haze(200, 200, 110, 0.5 * k);
      // 手、脚、眼、耳露在外面，用不着遮；当中要遮的那一处，围上有金边的长布
      veins(() => 1, now, { a: 0.8 }); one(200, 186, 7, LAMP, 0.55); parts(() => ({ hz: 0.12 })); glow(...HEART, 13, now);
      const top = 152, sx = 300 * (1 - k), P = () => { g.beginPath(); g.moveTo(152, top); g.quadraticCurveTo(200, top + 13, 248, top - 3); g.quadraticCurveTo(252, top + 30, 262, top + 60); g.quadraticCurveTo(244, top + 69, 226, top + 62); g.quadraticCurveTo(204, top + 74, 182, top + 64); g.quadraticCurveTo(160, top + 71, 139, top + 58); g.quadraticCurveTo(150, top + 28, 152, top); g.closePath(); };
      at(sx, 0, 0, () => { P(); fill('#4a3a6e'); ink(GOLD, 1, 1.8); g.save(); P(); g.clip(); for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(156 + n * 11, top); g.quadraticCurveTo(168 + n * 9, top + 34, 142 + n * 15 + Math.sin(now + n), top + 72); ink('190,176,240', 0.6, 1.1); } g.beginPath(); g.moveTo(140, top + 48); g.quadraticCurveTo(200, top + 64, 262, top + 49); ink(GOLD, 1, 3); g.beginPath(); g.moveTo(143, top + 40); g.quadraticCurveTo(200, top + 56, 259, top + 41); ink(GOLD, 0.8, 1); g.beginPath(); g.moveTo(150, top + 6); g.quadraticCurveTo(200, top + 19, 250, top + 3); ink(GOLD, 0.9, 1.4); g.restore();
        // 斜搭过去的那一角
        g.beginPath(); g.moveTo(248, top - 3); g.quadraticCurveTo(214, top + 26, 178, top + 40); g.lineTo(190, top + 52); g.quadraticCurveTo(232, top + 34, 256, top + 22); g.closePath(); fill('#5c4a86'); ink(GOLD, 0.95, 1.4); });
    },
    mend({ s, now }) {
      const H = 254; sky(0.85); ground(H); const k = ramp(s, 2.2, 5), gap = 30 * (1 - k);
      const o = (n) => [n === 0 || n === 2 || n === 4 ? -gap : gap, 0]; haze(...HEART, 150, 0.6 * k);
      // 当中一道红的裂缝，金线一针一针缝起来
      veins(() => 1, now, { off: o, a: lerp(0.35, 1, k), c: () => (k > 0.4 ? GOLD : PALE) }); parts((n) => ({ dx: o(n)[0], a: lerp(0.6, 1, k), hz: n === 4 ? 0.8 * k : 0.2 * k, z: n === 4 ? lerp(0.7, 1, k) : 1 })); glow(...HEART, 13, now, lerp(0.35, 1, k));
      const Z = [0, 9, -7, 8, -9, 6, -8, 7, -5, 0].map((d, n) => [200 + d, 14 + n * 25]); if (k < 0.98) { g.beginPath(); Z.forEach(([x, y], n) => (n ? g.lineTo(x - gap * 0.5, y) : g.moveTo(x - gap * 0.5, y))); [...Z].reverse().forEach(([x, y]) => g.lineTo(x + gap * 0.5, y)); g.closePath(); fill(`rgba(8,8,18,${0.95 * (1 - k)})`); ink(RED, 1 - k, 1.8); }
      path(Z); ink(GOLD, 0.9 * k, 1.3);
      for (let n = 0; n < 11; n++) { const y = 22 + n * 20, q = cl((s - 1 - n * 0.22) * 3); if (q <= 0) continue; const w = gap * 0.6 + 9, e = n % 2 ? 1 : -1; seg(200 - e * w, y - 5, lerp(200 - e * w, 200 + e * w, q), lerp(y - 5, y + 5, q), GOLD, 1, 2.4); }
    },
    feel({ s, now, p, B }) {
      const H = 254, hurt = !!B.p.hurt; sky(0.8); ground(H); const from = hurt ? 5 : 2, c = hurt ? RED : GOLD, d = [1, 1, 1, 1, 1, 1].map((_, n) => (n === from ? 0 : 1)), q = (n) => (d[n] ? ramp(s, 2.4 + n * 0.45, 3.6 + n * 0.45) : ramp(s, 0.5, 1.4)), all = ramp(s, 1.6, 2.6);
      haze(...HEART, 140, 0.6 * all, c); veins(() => 1, now, { c: (n) => (q(n) > 0.4 ? c : GOLD), a: 0.95 });
      parts((n) => ({ hz: q(n) * 0.95, hc: c, c: q(n) > 0.4 ? (hurt ? '244,140,116' : '255,226,158') : CLAY, dx: hurt ? Math.sin(now * 16 + n) * 1.1 * q(n) : 0, dy: hurt ? 0 : -Math.abs(Math.sin(now * 3 + n)) * 6 * q(n), body: q(n) > 0.4 ? (hurt ? '#5a2a2a' : '#6a5230') : MUD }));
      light(...HEART, 13, all > 0.5 && hurt ? RED : GOLD, 1);
      if (hurt) { for (let n = 0; n < 7; n++) { const a = -0.3 - n * 0.42, x = 262 + n * 7, L0 = n === 2 ? 0 : 9 + (n * 5) % 8; seg(x, 252, x + Math.cos(a) * L0, 252 - L0, GREEN, 0.9, 1.6); } seg(246, 253, 330, 251, GREEN, 1, 2.6); path([[268, 252], [264, 226]]); ink(RED, 1, 2.6); } // 踩到了荆棘
      else wreath(70, 90 - 5 * Math.abs(Math.sin(now * 3 + 2)), 25, ramp(s, 0.2, 1.4));
    },
    you({ s, now }) {
      const H = 254; sky(0.9); ground(H); const k = ramp(s, 1.2, 3.6); haze(...HEART, 190, 0.7 * k); veins(() => 1, now);
      parts(() => ({ a: 1 - k, hz: 0.2 })); // 手、脚、眼、耳，一个个变成了人
      PARTS.forEach(([, x, y], n) => { for (let m = 0; m < 5; m++) { const a = (m / 5) * TAU + n, r = m ? 19 : 0; one(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8 + Math.sin(now * 1.2 + m + n), m ? 5 : 7.5, LAMP, k); if (m) thread(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 0, k, GOLD, 0.7, 1); } }); glow(...HEART, 14 + 3 * k, now); rays(...HEART, 27, 48, 0.8 * k, now, 22);
    },
    three({ s, now }) {
      const H = 226; land(H, 0.8); const k = (n) => ramp(s, 0.2 + n * 1.4, 1.6 + n * 1.4); FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4, LAMP, 0.45));
      // 使徒：带着杖和行囊走远路；先知：把上面来的声音传下去；教师：拿着写字板，前面坐着学的人
      stone(68, H + 22, 104, 58); stone(200, H + 22, 104, 42); stone(332, H + 22, 104, 26);
      fade(0.2 + 0.8 * k(0), () => { const y = 190; staff(88, y, 96); one(64, y - 18, 11, LAMP); light(64, y - 18, 4.6, GOLD, k(0)); for (let n = 0; n < 6; n++) { ell(4 - n * 24, H + 14 + (n % 2) * 8, 6, 2.6); fill(`rgba(${PALE},0.7)`); } });
      fade(0.2 + 0.8 * k(1), () => { at(200, 190, 0, () => { g.scale(1, 1.05); voice(0, 0, 1.5, FAIR); }); one(200, 188, 11, LAMP); light(200, 188, 4.6, GOLD, k(1)); shout(200, 188, 0.7, 46, FAIR); });
      fade(0.2 + 0.8 * k(2), () => { slate(354, 178, 1.6); one(306, 206, 11, LAMP); light(306, 206, 4.6, GOLD, k(2)); [[296, 264], [336, 272], [376, 264]].forEach(([x, y]) => { thread(350, 214, x, y - 5, 10, k(2), GOLD, 0.7, 1.2); one(x, y, 5, LAMP); }); });
    },
    five({ s, now }) {
      const H = 216; land(H, 0.8); const k = (n) => ramp(s, 0.2 + n * 0.8, 1.4 + n * 0.8), X = [38, 116, 200, 286, 364];
      // 行神迹：枯枝发芽；医病：药瓶；帮助：替人扛起重担；管事：一排陶罐和写字板；方言：五颜六色的声音
      const F = [() => at(X[0], H + 6, 0, () => { g.scale(1.15, 1.25); branch(0, 0, k(0), now); }), () => { flask(X[1], H + 4, 3.1); haze(X[1], H - 32, 60, 0.4); }, () => { const u = 58 * k(2); jar(X[2], H + 14 - u, 66, 1); one(X[2] - 22, H + 20, 7, LAMP); one(X[2] + 22, H + 20, 9, LAMP); light(X[2] + 22, H + 20, 4, GOLD, 1); if (u > 20) for (const e of [-22, 22]) seg(X[2] + e, H + 12, X[2] + e, H + 16 - u, GOLD, 0.8, 1.8); }, () => { for (let n = 0; n < 3; n++) jar(X[3] - 25 + n * 25, H + 6, 42, 1); slate(X[3], H - 62, 1.4); }, () => { VOICES.slice(0, 5).forEach((c, n) => strand(X[4], H + 14, X[4] - 32 + n * 15, 86 + Math.abs(n - 2) * 12, k(4), now, c, 1, 5, 0.15 + n * 0.02, 2.2)); }];
      F.forEach((f, n) => fade(0.18 + 0.82 * k(n), f)); X.forEach((x, n) => { if (n === 2) return; one(x, H + 32, 7.5, LAMP, 0.4 + 0.6 * k(n)); light(x, H + 32, 3.4, GOLD, k(n)); }); FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4, LAMP, 0.5));
    },
    all({ s, now }) {
      const H = 218; land(H, 0.8);
      // 先是人人都拿一样的杖；再变成各拿各的
      const X = [40, 118, 196, 274, 352], D = [() => flask(14, 0, 2.7), () => scroll(20, -34, 54, 56), () => staff(12, 0, 104), () => lamp(22, 0, 1.25, now), () => slate(24, -26, 1.6)];
      X.forEach((x, n) => { const k = n === 2 ? 0 : ramp(s, 2.6 + Math.abs(n - 2) * 0.5, 3.8 + Math.abs(n - 2) * 0.5), y = H + 20 + (n % 2) * 12; fade(1 - k, () => staff(x + 12, y, 104)); fade(k, () => { haze(x + 14, y - 30, 56, 0.4); at(x, y, 0, D[n]); }); one(x - 16, y - 14, 9, LAMP); light(x - 16, y - 14, 4 * (n === 2 ? ramp(s, 2.6, 3.8) : k), GOLD, n === 2 ? ramp(s, 2.6, 3.8) : k); });
      FOLK.forEach(([x, y]) => (x < -10 || x > 430) && one(x, y, 4, LAMP, 0.55));
    },
    way({ s, now }) {
      const H = 176; sky(0.9); const k = ramp(s, 0.6, 4.4); haze(200, H - 8, 260, 0.85 * k); K.hills(H, L, R, 0.9); ground(H);
      // 一条往天边去的路，尽头越来越亮；路边是刚才那些东西，人往前走
const mid = (t) => 200 + Math.sin(t * 5.2) * 46 * t, wide = (t) => 3 + 44 * t * t, Y = (t) => H + 128 * t ** 1.5, E = (e) => Array.from({ length: 31 }, (_, n) => [mid(n / 30) + e * wide(n / 30), Y(n / 30)]);
      path([...E(-1), ...E(1).reverse()]); g.closePath(); fill(`rgba(${lerp(30, 74, k)},${lerp(38, 60, k)},${lerp(66, 56, k)},1)`); for (const e of [-1, 1]) { path(E(e)); ink(GOLD, 0.25 + 0.75 * k, 1.9); } for (const e of [-0.4, 0.4]) { path(E(e)); ink(GOLD, 0.35 * k, 1); }
      glow(200, H - 18, lerp(3, 17, k), now, Math.max(0.15, k)); rays(200, H - 18, 28, 70, 0.8 * k, now, 26);
      staff(52, 246, 50); flask(24, 250, 1.4); scroll(330, 226, 40, 34); lamp(372, 254, 0.8, now);
      for (let n = 0; n < 8; n++) { const t = 1 - cl(n / 9 + 0.14 * ease(s / 7)); one(mid(t) + ((n * 37) % 11 / 5 - 1) * wide(t) * 0.55, Y(t) - 2, lerp(2.6, 7, t), LAMP); }
      FOLK.forEach(([x, y]) => (x < -10 || x > 420) && one(x, y - 10, 4, LAMP, 0.6));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
