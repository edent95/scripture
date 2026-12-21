// 《路得记》四章共用的布景件：伯利恒、麦田、麦捆、麦堆、屋子、远山。画笔与规矩见 kit.js。
// 路得 = 金光，拿俄米 = 蓝白光，波阿斯 = 橙光（稍大），俄珥巴 = 淡紫光，别人 = 小的蓝白光。人死了 = 光灭，只剩一圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, seeded } from './kit.js';

export const BOAZ = '236,158,96', ORPAH = '196,170,226', GRAIN = '222,190,112', KIN = '150,200,190';
const TOWN = (() => { const r = seeded(41), out = []; for (let k = 0; k < 3; k++) for (let x = -92 + k * 12; x < 86 - k * 12; x += 17 + r() * 8) out.push([x, -k * 17, 17 + r() * 10, 15 + r() * 11, r() * TAU]); return out.reverse(); })();
const EARS = (() => { const r = seeded(9); return Array.from({ length: 560 }, (_, n) => [L + (n % 140) * 9 + r() * 7, Math.floor(n / 140), r() * TAU, 0.8 + r() * 0.4]); })();

export const props = ({ g, at, ell, fill, ink, jar, light, path, ring, seg, sky, dawn, hills: ridge }) => {
  /** 远山，山脚往下填实，不让天色从山和地之间露出来 */
  const hills = (y, ...a) => { ridge(y, ...a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ruth = (x, y, a = 1, r = 4.4) => light(x, y, r, GOLD, a), naomi = (x, y, a = 1, r = 4.2) => light(x, y, r, LAMP, a), boaz = (x, y, a = 1, r = 5) => light(x, y, r, BOAZ, a);
  const ground = (y, c = '#101a35') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) seg(L - 300, y + n * (4 + n), R + 300, y + n * (4 + n), PALE, n ? 0.16 : 0.8, n ? 0.6 : 1.1); };
  /** 傍晚或白天的天 */
  const day = (k) => { sky(1 - k * 0.85); dawn(k); };
  /** 伯利恒：山坡上一层层的平顶小房子，中间一个城门。原点在城门脚下 */
  function town(lit = 1, now = 0, gate = 1) {
    g.beginPath(); g.moveTo(-150, 4); g.quadraticCurveTo(-90, -40, 0, -44); g.quadraticCurveTo(90, -40, 150, 4); g.closePath(); fill('#131e3b'); ink(PALE, 0.45, 0.9);
    for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(-150 + n * 7, 4); g.quadraticCurveTo(-88 + n * 4, -38 + n * 6, 0, -42 + n * 7); g.quadraticCurveTo(88 - n * 4, -38 + n * 6, 150 - n * 7, 4); ink(PALE, 0.16, 0.5); }
    for (const [x, y, w, h, t] of TOWN) { const by = y - 12; g.beginPath(); g.rect(x, by - h, w, h + 6); fill('#18233f'); ink(PALE, 0.75, 0.9); seg(x - 1.5, by - h, x + w + 1.5, by - h, PALE, 0.9, 1.4); for (let q = 4; q < h; q += 4) seg(x + 1.5, by - h + q, x + w - 1.5, by - h + q, PALE, 0.13, 0.4); g.beginPath(); g.rect(x + w * 0.35, by - h + 5, 4, 5.5); fill(`rgba(${GOLD},${lit * (0.7 + 0.2 * Math.sin(now * 1.3 + t))})`); }
    if (gate) { g.beginPath(); g.rect(-96, -17, 192, 19); fill('#17223f'); ink(GOLD, 0.8, 1); for (let y = -12; y < 1; y += 4.5) seg(-94, y, 94, y, GOLD, 0.2, 0.5); for (let x = -96; x < 94; x += 8) { g.beginPath(); g.rect(x, -21, 4.5, 4); ink(GOLD, 0.7, 0.7); } for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 5, -30, 10, 32); fill('#1a2747'); ink(GOLD, 0.95, 1.1); } g.beginPath(); g.moveTo(-9, 2); g.lineTo(-9, -12); g.arc(0, -12, 9, Math.PI, TAU); g.lineTo(9, 2); g.closePath(); fill('#070b17'); ink(GOLD, 0.95, 1); }
  }
  /** 一茎麦子，根在 (x, y) */
  const ear = (x, y, h, sway = 0, a = 0.9, c = GRAIN) => { const tx = x + sway, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(c, a * 0.7, 0.8); for (let n = 0; n < 4; n++) { const q = ty + n * 2.7; g.beginPath(); g.moveTo(tx, q + 2.6); g.lineTo(tx - 2.6, q - 0.6); g.moveTo(tx, q + 2.6); g.lineTo(tx + 2.6, q - 0.6); ink(c, a, 0.9); } seg(tx, ty, tx + sway * 0.3, ty - 5, c, a * 0.7, 0.6); };
  /** 一片麦田，从 x0 到 x1，四排，近的高 */
  const field = (x0, x1, y, now, a = 1, h = 24) => { g.globalAlpha = a; const q = g.createLinearGradient(0, y - 20, 0, y + 70); q.addColorStop(0, 'rgba(96,78,44,0.55)'); q.addColorStop(1, 'rgba(40,36,34,0.2)'); g.fillStyle = q; g.fillRect(x0, y - 12, x1 - x0, 90); for (const [x, k, t, s] of EARS) if (x > x0 && x < x1) ear(x, y + k * 13 + 4, (h - 6 + k * 3) * s, 3 + Math.sin(now * 1.1 + x * 0.03 + t * 0.2) * 3, 0.6 + k * 0.12); g.globalAlpha = 1; };
  /** 割过的地：一截截麦茬 */
  const stubble = (x0, x1, y) => { for (const [x, k, , s] of EARS) if (x > x0 && x < x1) seg(x, y + k * 13 + 4, x + 1, y + k * 13 - 1 * s, GRAIN, 0.45, 0.9); };
  /** 立着的麦捆，底在 (x, y) */
  const sheaf = (x, y, k = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(-3, -13, -13, -29); g.lineTo(13, -29); g.quadraticCurveTo(3, -13, 11, 0); g.closePath(); fill('#3a3222'); ink(GRAIN, 0.95, 1.1); for (let n = -4; n <= 4; n++) { g.beginPath(); g.moveTo(n * 2.4, 0); g.quadraticCurveTo(n * 0.7, -13, n * 2.9, -29); ink(GRAIN, 0.55, 0.6); ear(n * 2.9, -27, 9 - Math.abs(n) * 0.5, n * 0.9, 0.95); } seg(-4.5, -13, 4.5, -13, GOLD, 1, 2.2); g.globalAlpha = 1; });
  /** 一堆麦粒，底在 (x, y)，宽 w 高 h */
  const pile = (x, y, w, h, a = 1) => { if (h < 0.5) return; g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * 0.22, y - h * 0.8, x, y - h); g.quadraticCurveTo(x + w * 0.22, y - h * 0.8, x + w / 2, y); g.closePath(); g.globalAlpha = a; fill('#4a3d24'); ink(GRAIN, 0.95, 1.2); g.save(); g.clip(); for (let r = 0; r * 4 < h; r++) for (let q = -w / 2 + (r % 2) * 2.6; q < w / 2; q += 5.2) { ell(x + q, y - 2 - r * 4, 1.7, 1, 0.5); fill(`rgba(${GRAIN},${0.45 + 0.35 * Math.abs(Math.sin(q * 3 + r))})`); } g.restore(); g.globalAlpha = 1; };
  /** 屋子里：墙、门、窗、灯。门在右边，外面的天从门里看得见 */
  function room(now, { open = 1, lamp = 1, dayK = 0 } = {}) {
    g.fillStyle = '#0c1429'; g.fillRect(L, -400, R - L, 1100);
    for (let y = -80; y < 206; y += 13) for (let x = L + (Math.round((y + 80) / 13) % 2) * 17, n = 0; x < R; x += 34, n++) { g.beginPath(); g.rect(x, y, 34, 13); ink(PALE, 0.075, 0.6); }
    g.fillStyle = '#121c37'; g.fillRect(L, 206, R - L, 600); for (let n = 0; n < 8; n++) seg(L, 206 + n * (4 + n), R, 206 + n * (4 + n), PALE, n ? 0.15 : 0.7, n ? 0.6 : 1.1);
    for (let n = -5; n < 9; n++) { g.beginPath(); g.rect(n * 62, 26, 11, 9); fill('#22304f'); ink(GOLD, 0.55, 0.8); } seg(L, 26, R, 26, GOLD, 0.65, 1.6); // 梁
    g.beginPath(); g.moveTo(296, 206); g.lineTo(296, 98); g.arc(326, 98, 30, Math.PI, TAU); g.lineTo(356, 206); g.closePath(); g.save(); g.clip(); const q = g.createLinearGradient(0, 60, 0, 206); q.addColorStop(0, dayK > 0.5 ? '#5a5a78' : '#0a1226'); q.addColorStop(1, dayK > 0.5 ? '#c08a52' : '#22335a'); g.fillStyle = q; g.fillRect(290, 60, 80, 150); if (dayK < 0.5) for (let n = 0; n < 9; n++) { ell(300 + ((n * 23) % 52), 76 + ((n * 31) % 70), 0.9, 0.9); fill(`rgba(${LAMP},0.8)`); } at(326, 197, 0, () => { g.scale(0.32, 0.32); town(1, now); }); seg(290, 197, 370, 197, PALE, 0.6, 0.8); if (!open) { g.fillStyle = '#2a2430'; g.fillRect(290, 60, 80, 150); for (let n = 0; n < 6; n++) seg(296 + n * 12, 66, 296 + n * 12, 206, GOLD, 0.4, 0.8); } g.restore();
    g.beginPath(); g.moveTo(296, 206); g.lineTo(296, 98); g.arc(326, 98, 30, Math.PI, TAU); g.lineTo(356, 206); ink(GOLD, 0.95, 1.6);
    seg(66, 112, 122, 112, GOLD, 0.8, 1.6); for (const [x, h] of [[76, 17], [92, 13], [108, 19]]) jar(x, 112, h, 0.8); jar(58, 208, 30, 0.8); jar(80, 210, 23, 0.8);
    if (lamp) { seg(200, 26, 200, 74, PALE, 0.6, 0.8); g.beginPath(); g.moveTo(189, 74); g.quadraticCurveTo(200, 86, 213, 75); g.closePath(); fill('#22304f'); ink(GOLD, 0.95, 1.1); const f = 9 + Math.sin(now * 8) * 0.8; g.beginPath(); g.moveTo(212, 75); g.quadraticCurveTo(217, 70, 212, 75 - f); g.quadraticCurveTo(208, 70, 212, 75); fill(`rgba(${GOLD},0.95)`); const w = g.createRadialGradient(212, 72, 0, 212, 72, 150); w.addColorStop(0, `rgba(${GOLD},${0.24 * lamp})`); w.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = w; g.fillRect(62, -78, 300, 300); }
  }
  /** 灭了的光：只剩一圈 */
  const gone = (x, y, a = 1) => { ring(x, y, 4.6, PALE, 0.6 * a, 1); ring(x, y, 8, PALE, 0.22 * a, 0.7); };
  /** 一道看得见的连线：一点一点的 */
  const dots = (x0, y0, x1, y1, k, c = GOLD, bow = 0) => { for (let n = 0; n <= 22 * k; n++) { const t = n / 22; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * bow, 1.2, 1.2); fill(`rgba(${c},0.85)`); } };
  const steps = (x0, x1, y, c, k = 1) => { const d = Math.sign(x1 - x0); for (let x = x0, n = 0; d * (x1 - x) > 6; x += d * 10, n++) { ell(x, y + (n % 2) * 5, 2.7, 1.5); fill(`rgba(${c},${lerp(0.25, 0.85, Math.abs(x - x0) / Math.max(1, Math.abs(x1 - x0))) * k})`); } };
  const sun = (x, y, a = 1, now = 0) => { light(x, y, 14, GOLD, 0.8 * a); g.globalAlpha = a; ell(x, y, 15, 15); fill('#f0cf86'); g.globalAlpha = 1; for (let n = 0; n < 28; n++) { const t = (n / 28) * TAU + now * 0.03, k = n % 2 ? 26 : 34; seg(x + Math.cos(t) * 19, y + Math.sin(t) * 19, x + Math.cos(t) * k, y + Math.sin(t) * k, GOLD, 0.75 * a, 1); } };
  /** 打谷场：圆圆一块压平的地，边上一圈石头 */
  const floor = () => { ell(200, 214, 176, 30); fill('#1c2440'); ink(GOLD, 0.8, 1.2); for (let n = 1; n < 6; n++) { ell(200, 214, 176 - n * 26, 30 - n * 4.6); ink(GOLD, 0.2, 0.6); } for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU; ell(200 + Math.cos(t) * 181, 214 + Math.sin(t) * 32, 6, 3.6); fill('#22304f'); ink(PALE, 0.65, 0.8); } };
  return { hills, ruth, naomi, boaz, ground, day, town, ear, field, stubble, sheaf, pile, room, gone, dots, steps, sun, floor };
};
