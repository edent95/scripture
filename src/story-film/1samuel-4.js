// 《撒母耳记上》第 4 章故事版的画面：约柜被夺走。
// 非利士人 = 红，在左（西，海边平原）；以色列人 = 蓝白，在右（东，山地）；示罗在最右边。以利 橙，他的两个儿子 黄绿，约柜 金箱加光。
// 报信的便雅悯人 = 稍大的蓝白光，拖着撕裂的衣服和尘土；非尼哈的妻子 = 藕紫，她的孩子 = 很淡的蓝白。死 = 光灭了，只剩一圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELI, FOE, SONS, shiloh } from './1samuel-1.js';

const STONE = '222,204,170', WOOD = '196,150,100', IRON = '176,188,210', BRONZE = '222,160,92', WIFE = '222,150,214', BABY = '214,230,250';
const RND = (() => { const r = seeded(1404); return Array.from({ length: 700 }, () => r()); })();

export const BEATS = [
  { at: '以色列人出去迎战非利士人', set: 'camps', dur: 6.5, p: {} },
  { at: '在战场上被杀了约四千人', set: 'clash', dur: 7, p: {} },
  { at: '以色列的长老', set: 'elders', dur: 7, p: {} },
  { at: '百姓就派人到示罗', set: 'carry', dur: 7.5, p: {} },
  { at: '全以色列人就大声欢呼', set: 'shout', dur: 6.5, p: {} },
  { at: '希伯来人的营里这样大声欢呼', set: 'hear', dur: 6.5, p: {} },
  { at: '用各样灾祸击打埃及', set: 'egypt', dur: 7.5, p: {} },
  { at: '非利士人哪，要坚强', set: 'brave', dur: 6.5, p: {} },
  { at: '各人逃回自己的帐棚', set: 'flee', dur: 7, p: {} },
  { at: '上帝的约柜被夺走了，以利', set: 'taken', dur: 7.5, p: {} },
  { at: '他的衣服撕裂了，头上有土', set: 'runner', dur: 7, p: {} },
  { at: '以利正坐在路边的椅子上张望', set: 'gatev', dur: 7, p: {} },
  { at: '这喧闹的声音是怎么回事', set: 'uproar', dur: 7, p: {} },
  { at: '报信的回答说', set: 'news', dur: 8, p: {} },
  { at: '以利就从椅子上向后倒', set: 'fall', dur: 7, p: {} },
  { at: '阵痛突然临到她', set: 'labour', dur: 7, p: {} },
  { at: '不要怕，你生了一个儿子', set: 'born', dur: 7, p: {} },
  { at: '她给孩子起名叫以迦博', set: 'empty', dur: 7, p: {} },
  { at: '荣耀离开以色列了', set: 'gone', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, jar, light, moon, palm, path, rage, ring, seg, sky } = K;
  const S = shiloh(K), { ark, bowl, box, curve, day, fade, fire, haze, house, inside, lamp, land, mat, olive, one, prints, rings, road, room, say, seat, shape, smoke, swaddled, tabernacle, tufts, village, FY } = S;
  const folk = (x, y, r = 3.2, a = 1) => light(x, y, r, LAMP, a), foe = (x, y, r = 3.2, a = 1) => light(x, y, r, FOE, a);
  const out = (x, y, r = 3.6, c = LAMP, a = 1) => { ring(x, y, r, c, 0.8 * a, 1); ring(x, y, r * 1.75, c, 0.24 * a, 0.7); };
  /** 帐棚，照第 17 章 */
  const tent = (x, y, k = 1, lit = 0.5, c = GOLD) => { path([[x - 17 * k, y], [x, y - 20 * k], [x + 17 * k, y]]); g.closePath(); fill('#1d2948'); ink(c, 0.9, 1.1); for (let n = 1; n < 6; n++) seg(x, y - 20 * k, x - 17 * k + n * 5.7 * k, y, c, 0.3, 0.5); path([[x - 4 * k, y], [x, y - 11 * k], [x + 4 * k, y]]); g.closePath(); fill(`rgba(${GOLD},${lit})`); };
  const spear = (x, y, h, a = 1, rot = 0, c = '206,150,96') => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.7); path([[-2.6, -h], [0, -h - 9], [2.6, -h]]); g.closePath(); fill(`rgba(${IRON},${a})`); });
  const shield = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); ell(0, 0, 11, 13); fill('#5a3c22'); ink(BRONZE, 1, 1.5); ell(0, 0, 4, 4.8); fill('#8a5c30'); ink(BRONZE, 1, 1); });
  /** 战场：左边是平原，右边慢慢高起来 */
  const field = (gy = 170) => { sky(0.75); K.hills(gy, 210, R + 200, 1); S.ground(gy, '#1b2240'); g.beginPath(); g.moveTo(230, gy + 1); g.quadraticCurveTo(380, gy - 8, 470, gy - 34); g.lineTo(R, gy - 60); g.lineTo(R, gy + 30); g.lineTo(230, gy + 2); g.closePath(); fill('#1c2a50'); ink(PALE, 0.5, 1); };
  /** 抬着约柜走：杠子两头各两个人，底在 (x, y) */
  const borne = (x, y, k, now, c, a = 1) => { const b = Math.sin(now * 5) * 1.2; ark(x, y - 16 * k + b, k * 0.78, now, { a }); for (const e of [-1, 1]) for (const d of [0, 1]) one(x + e * (52 + d * 11) * k, y - 18 * k + d * 7 * k + b, c, 6 * k, a, now); };
  /** 示罗城：石头矮墙、木门柱的城门，墙里的平顶屋。门脚下的中间在 (x, y) */
  const town = (x, y, k, now, lit = 0.6) => at(x, y, 0, () => { g.scale(k, k); village(30, -20, 0.62, lit, now, 0.2); for (const [a, b] of [[-230, -26], [26, 270]]) for (let r = 0; r < 4; r++) for (let q = a, n = 0; q < b; n++) { const w = Math.min(b - q, 14 + RND[(n * 7 + r * 31) % 600] * 10); g.beginPath(); g.roundRect(q, -10 * (r + 1), w - 0.8, 9.4, 3); fill((n + r) % 2 ? '#39425f' : '#424c6a'); ink(STONE, 0.75, 0.8); q += w; } for (const e of [-1, 1]) box(e * 23 - 5, -58, 10, 58, '#6a4a2e', WOOD, 1, 1.3); box(-34, -66, 68, 10, '#6a4a2e', WOOD, 1, 1.3); box(-18, -56, 36, 56, `rgba(255,214,140,${0.25 + 0.4 * lit})`); });
  /** 哭喊：从城里一道道往外 */
  const rise = (x, y, now, a, { n = 7, dx = 20, fan = 0.16, reach = 80, c = LAMP } = {}) => { for (let k = 0; k < n; k++) { const e = k - (n - 1) / 2, dir = Math.sin(e * fan), up = -Math.cos(e * fan); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + k * 0.37 + m / 3) % 1, r = q * reach, l = 13, X = x + e * dx + dir * r, Y = y + up * r, w = k % 2 ? 2.4 : -2.4; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + dir * l * 0.5 + w, Y + up * l * 0.5, X + dir * l, Y + up * l); ink(k % 2 ? c : LAMP, 0.95 * a * Math.sin(Math.PI * q), 1.6); } } }; // 声音顺着各个方向散出去：一根根短线，不画一叠弧线（像 Wi-Fi）
  const outcry = (x, y, now, a, reach = 120) => rise(x, y - 52, now, a, { n: 11, dx: 11, fan: 0.22, reach: reach * 0.6 });
  /** 报信的人：光后面拖着撕裂的布条，头上落着土 */
  const messenger = (x, y, now, k = 1, run = 1) => { at(x - 31 * k, y + lerp(17, 7, run) * k, -0.2 * run + Math.sin(now * 7) * 0.08 * run, () => { g.scale(k, k); path([[-15, -4], [-4, -6], [11, -5], [14, -1], [9, 1], [15, 4], [6, 6], [2, 3], [-3, 8], [-7, 4], [-16, 6], [-12, 1]]); g.closePath(); fill('#465482'); ink('176,190,226', 1, 1.2); for (const e of [-9, -2, 5]) seg(e, -4, e - 1, 3, '176,190,226', 0.5, 0.8); }); for (let n = 0; n < 12; n++) { const q = (((now * 0.35 + n / 12) % 1) + 1) % 1, u = Math.sin(n * 12.9) * 13; ell(x + u * k, y + (-23 + q * 17) * k, 1.7 * k, 1.3 * k); fill(`rgba(196,156,112,${0.95 * Math.sin(Math.PI * q)})`); } one(x, y, LAMP, 7 * k, 1, now); };
  return {
    camps({ now, s }) {
      field(164); for (let n = 0; n < 8; n++) tent(-150 + n * 38, 178 + (n % 3) * 7, 0.85, 0.5, FOE); for (let n = 0; n < 9; n++) tent(262 + n * 40, 170 + (n % 3) * 7 - n * 3, 0.85, 0.5, GOLD); const t = ramp(s, 0.2, 5); for (let n = 0; n < 84; n++) { const y = 196 + (RND[n] + RND[n + 420]) * 34, q = RND[n + 60] ** 0.8, e = 26 * RND[n + 500] + Math.sin(y * 0.13) * 9, fx = lerp(20 - q * 330, 164 - e - q * 300, t), bx = lerp(392 + q * 330, 236 + e + q * 300, t); foe(fx, y, 3.4); folk(bx, y, 3.4); if (n % 4 === 0) { spear(fx + 5, y + 6, 26, 0.9); spear(bx - 5, y + 6, 26, 0.9, 0, PALE); } }
    },
    clash({ now, s }) {
      field(150); const t = ramp(s, 0.2, 2), w = ramp(s, 2, 6); for (let n = 0; n < 90; n++) { const y = 172 + (RND[n] + RND[n + 420]) * 46, q = RND[n + 90], ed = (RND[n + 500] - 0.5) * 34 + Math.sin(y * 0.11) * 12, jx = Math.sin(now * 8 + n) * 2 * t * (1 - w * 0.6); foe(lerp(120 - q * 220, 206 + ed - q * 270, t) + w * 74 + jx, y, 3.3, 0.95); if (n % 5 === 0) spear(lerp(120 - q * 220, 206 + ed - q * 270, t) + w * 74 + 6, y + 4, 26, 0.9, 0.7); const down = RND[n + 200] < 0.42, bx = lerp(280 + q * 220, 206 + ed + q * 240, t); if (down) { const d = ramp(s, 1.8 + RND[n + 300] * 2.6, 2.6 + RND[n + 300] * 2.6); folk(bx + jx, y, 3.3, 1 - d); out(bx, y, 3.6, LAMP, d); } else folk(bx + w * (90 + q * 60) + jx, y, 3.3); } for (let n = 0; n < 10; n++) { const q = (now * 1.3 + RND[n + 400]) % 1, x = 200 + w * 60 + (RND[n + 410] - 0.5) * 70, y = 176 + RND[n + 420] * 70; for (const a of [0.4, 1.7, 2.9]) seg(x + Math.cos(a) * 3 * q, y - Math.sin(a) * 3, x + Math.cos(a) * 11 * q, y - Math.sin(a) * 11 * q, '255,232,190', (1 - q) * t, 1.3); }
    },
    elders({ now, s }) {
      sky(1); land(176); for (let n = 0; n < 8; n++) { const x = -170 + n * 96 + (n % 2) * 12; tent(x, 190 + (n % 2) * 6, 1, 0.35); } fire(170, 254, 1.05, now); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.2; one(170 + Math.cos(a) * 78, 240 + Math.sin(a) * 20, LAMP, n % 2 ? 6 : 7, 1, now); } for (const [x, r] of [[36, 1.3], [300, -1.2]]) { shield(x, 262, 0.95, r); spear(x + 16, 268, 30, 1, r); } // 吃了败仗：盾和矛丢在地上
      const t = ramp(s, 1.2, 3), k = ramp(s, 3, 6), P = curve([236, 214], [270, 130], [310, 110], [322, 84]); say(214, 226, -0.7, now, LAMP, 1, 40, 14); haze(316, 66, 90, 70, 0.8 * t); fade(0.95 * t, () => ark(316, 88, 0.72, now, { glow: 0.8, poles: 1 })); for (let n = 0; n < 15; n++) { const [x, y] = P(n / 15); ell(x, y, 1.6, 1.6); fill(`rgba(${GOLD},${t > n / 15 ? 0.85 : 0})`); } for (let n = 0; n < 3; n++) { const q = cl(k * 1.4 - n * 0.2); if (q > 0 && q < 1) { const [x, y] = P(1 - q); one(x, y, GOLD, 3.4, 0.9, now); } }
    },
    carry({ now, s }) {
      day(0.35); land(158); tabernacle(352, 170, 0.62, now, { open: 0.9, glow: 0.4 }); const P = curve([330, 186], [330, 236], [250, 232], [128, 244]), t = ramp(s, 0, 6.4); road((q) => P(q * 1.4), 18, 46); tufts(208, 70, now, 50); for (let n = 0; n < 4; n++) tent(-20 + n * 30 - (n % 2) * 6, 192 + (n % 2) * 8, 0.8, 0.5); for (let n = 0; n < 10; n++) folk(-30 + RND[n] * 80, 210 + RND[n + 20] * 34, 3.6); const [x, y] = P(t), k = lerp(0.45, 1.25, t); prints(P, t, LAMP, 1.2, 0.06); borne(x, y + 6, k, now, LAMP); one(x + 82 * k, y - 2, SONS, 6.5 * k, 1, now); one(x + 98 * k, y + 8, SONS, 6.5 * k, 1, now);
    },
    shout({ now, s }) {
      sky(0.9); const a = ramp(s, 0.6, 2.4), j = Math.sin(now * 34) * 1.3 * a; g.save(); g.translate(0, j); land(172); for (let n = 0; n < 11; n++) { const x = -200 + n * 76 + (n % 2) * 14; if (Math.abs(x - 200) > 78) tent(x, 186, 1, 0.6); } haze(200, 180, 190, 130, 1.1 * a); ark(200, 214, 1.05, now); for (let n = 0; n < 90; n++) { const q = RND[n] * TAU, r = 1 + RND[n + 100] * 1.6, x = 200 + Math.cos(q) * 104 * r, y = 226 + Math.sin(q) * 21 * r; if (Math.abs(x - 200) < 76 && y < 226) continue; folk(x, y - Math.abs(Math.sin(now * 6 + n)) * 5 * a, 3.6); } for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const pts = []; let x = 200 + e * (60 + n * 60), y = 236 + n * 5; for (let m = 0; m < 5; m++) { pts.push([x, y]); x += e * 13; y += m % 2 ? 9 : -3; } path(pts); ink(LAMP, 0.75 * a, 1.3); } g.restore(); // 大地震响
      for (const e of [-1, 1]) rise(200 + e * 122, 200, now + e, a, { n: 11, dx: 16, fan: 0.09, reach: 130, c: GOLD });
    },
    hear({ now, s }) {
      sky(1); land(174); for (let n = 0; n < 8; n++) tent(-214 + n * 58, 190 + (n % 2) * 8, 1.05, 0.5, FOE); for (let n = 0; n < 9; n++) say(330 - (n % 3) * 74 + RND[n] * 30, 92 + n * 8.5, Math.PI + 0.06 * (n % 3 - 1), now + n * 0.41, LAMP, 0.95, 70, 13, 0.5); const k = ramp(s, 3, 5.4); K.hills(174, 300, R, 1); haze(374, 150, 80, 60, 1.2 * k); fade(k, () => ark(374, 166, 0.42, now)); for (let n = 0; n < 44; n++) { const t = ramp(s, 0.4 + RND[n] * 1.6, 1.8 + RND[n] * 1.6), x = -120 + RND[n + 50] * 330, y = 206 + RND[n + 100] * 54; foe(x + t * 34, y - Math.sin(Math.PI * t) * 7, 3.7); } for (let n = 0; n < 13; n++) { const q = n / 12; ell(lerp(250, 352, q), lerp(222, 166, q), 1.6, 1.6); fill(`rgba(${FOE},${k > q ? 0.9 : 0})`); }
    },
    egypt({ now, s }) {
      // 上半是他们听说过的埃及：河水变红、蛙、蝗虫、冰雹、黑暗；下半是挤在一起发抖的非利士人
      sky(0.35); const D = ramp(s, 4.2, 6); K.hills(132, L - 200, R + 200, 0.3); box(L, 128, R - L, 44, '#3a3040'); for (const [x, w] of [[118, 62], [206, 42]]) { path([[x - w, 136], [x, 136 - w * 1.1], [x + w, 136]]); g.closePath(); fill('#5a4636'); ink(STONE, 0.95, 1.3); for (let n = 1; n < 7; n++) seg(x - w + (n * w) / 7, 136 - (n * w * 1.1) / 7, x + w - (n * w) / 7, 136 - (n * w * 1.1) / 7, STONE, 0.28, 0.7); } palm(330, 142, 48, 1); palm(24, 142, 40, 0.9); const r = ramp(s, 0.3, 1.8); box(L, 146, R - L, 17, `rgb(${Math.round(lerp(40, 142, r))},${Math.round(lerp(80, 42, r))},${Math.round(lerp(138, 52, r))})`); seg(L, 146, R, 146, r > 0.5 ? FOE : LAMP, 0.9, 1.1); for (let n = 0; n < 22; n++) seg(-400 + n * 56 + Math.sin(now + n) * 5, 154, -380 + n * 56 + Math.sin(now + n) * 5, 154, r > 0.5 ? '240,150,140' : LAMP, 0.6, 1);
      const f = ramp(s, 1.4, 2.6); for (let n = 0; n < 9; n++) fade(f, () => at(30 + n * 42 + RND[n] * 14, 170 - Math.abs(Math.sin(now * 2.4 + n)) * 6, 0, () => { ell(0, 0, 5.4, 3.8); fill('#3f7a5a'); ink('168,226,178', 1, 1); for (const e of [-1, 1]) { shape([[e * 4, 1], [e * 11, -5, e * 8, 4]]); ink('168,226,178', 1, 1.5); ell(e * 2.4, -4, 1.7, 1.7); fill('#a8e2b2'); } })); const b = ramp(s, 2.4, 4); for (let n = 0; n < 46; n++) { const x = 200 + (RND[n] - 0.5) * 460 * b + Math.sin(now * 2 + n) * 7, y = 26 + RND[n + 60] * 70 + Math.cos(now * 2.6 + n) * 5; fade(b, () => { seg(x - 4, y, x + 4, y, '214,196,120', 1, 2.2); seg(x + 1, y, x - 5, y - 5, '214,196,120', 0.8, 1); seg(x + 2, y, x - 1, y + 4, '214,196,120', 0.8, 1); }); } for (let n = 0; n < 24; n++) { const q = (now * 0.9 + RND[n + 120]) % 1; ell(RND[n + 140] * 420 - 10, lerp(-20, 126, q), 2.2, 2.6); fill(`rgba(232,240,255,${0.9 * ramp(s, 3.2, 4.4)})`); } { const q = g.createLinearGradient(0, -60, 0, 100); q.addColorStop(0, `rgba(2,3,8,${0.92 * D})`); q.addColorStop(1, 'rgba(2,3,8,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 500); }
      g.fillStyle = '#141a34'; g.fillRect(L, 180, R - L, 500); seg(L, 180, R, 180, PALE, 0.8, 1.1); for (let n = 0; n < 40; n++) { const a = RND[n + 200] * TAU, q = Math.sqrt(RND[n + 250]), w = lerp(1.7, 0.85, ramp(s, 0.6, 4)); foe(200 + Math.cos(a) * q * 104 * w + Math.sin(now * 17 + n) * 1.7, 230 + Math.sin(a) * q * 27 + Math.cos(now * 19 + n) * 1, 4); }
    },
    brave({ now, s }) {
      sky(0.6); land(168); for (let n = 0; n < 10; n++) tent(-190 + n * 62, 180, 0.85, 0.5, FOE); const t = ramp(s, 0.6, 3.8); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const m = r * 11 + n, x = lerp(200 + (RND[m] - 0.5) * 190, -30 + n * 46 + r * 15, t), y = lerp(236 + (RND[m + 40] - 0.5) * 50, 206 + r * 25, t); spear(x + 9, y + 9, 44, t, lerp(1.3, 0.05, t)); foe(x, y, lerp(4, 5.6, t)); if (r === 2) fade(t, () => shield(x - 9, y + 5, 0.72)); } one(200, 190, FOE, 10, 1, now); for (let n = 0; n < 3; n++) { const q = (now * 0.32 + n / 3) % 1; ring(200, 190, 14 + q * 90, FOE, 0.8 * (1 - q) * t, 1.4); }
    },
    flee({ now, s }) {
      field(156); const t = ramp(s, 0.2, 6); for (let n = 0; n < 7; n++) tent(236 + n * 46, 178 + (n % 2) * 10, 1.1, lerp(0.7, 0.15, ramp(s, 3, 6))); haze(60, 200, 190, 110, 0.7, FOE); for (let n = 0; n < 130; n++) { const y = 186 + RND[n] * 80, q = RND[n + 130]; if (n % 3) { const x = lerp(60 + q * 330, 90 + q * 330, t), d = ramp(s, 0.4 + (q * 3.4), 1.4 + (q * 3.4)); folk(x, y, 3.2, 1 - d); out(x, y, 3.4, LAMP, d); } else { const u = cl(t * 1.3 - q * 0.2), i = n % 7; const x = lerp(120 + q * 200, 236 + i * 46, u), yy = lerp(y, 182 + (i % 2) * 10, u); folk(x, yy, 3.4, 1 - ramp(u, 0.92, 1)); } } for (let n = 0; n < 70; n++) { const x = lerp(-240, 40, t) + RND[n + 300] * 220, y = 184 + RND[n + 380] * 84; foe(x, y, 3.4); if (n % 4 === 0) spear(x + 5, y + 4, 28, 0.95, 0.6); } for (const [x, y, a] of [[250, 262, 1], [318, 246, -0.8], [190, 268, 1.7]]) shield(x, y, 0.75, a);
    },
    taken({ now, s }) {
      field(156); dawn(0.18); const t = ramp(s, 0.6, 6.6), x = lerp(280, 116, t); for (let n = 0; n < 60; n++) out(170 + RND[n] * 330, 196 + RND[n + 60] * 70, 3.6, LAMP, 0.75); const d = ramp(s, 0.4, 2); for (const [a, b] of [[306, 226], [336, 242]]) { light(a, b, 9.5, SONS, 1 - d); out(a, b, 10, SONS, d); } prints((q) => [lerp(280, x + 50, q), 262], t, FOE, 1.6, 0.06); for (let n = 0; n < 34; n++) foe(x - 70 - RND[n + 200] * 190, 200 + RND[n + 240] * 56, 3.8); borne(x, 256, 1.3, now, FOE); for (let n = 0; n < 12; n++) { const a = x + 70 + RND[n + 300] * 50, b = 212 + RND[n + 320] * 40; foe(a, b, 3.8); if (n % 2) spear(a + 5, b + 6, 34, 1); }
    },
    runner({ now, s }) {
      day(0.5); land(166, 1); const P = curve([-40, 236], [110, 262], [200, 216], [330, 186]), t = lerp(0.2, 0.84, ramp(s, 0, 6.6)); haze(-10, 196, 100, 60, 0.8, FOE); road(P, 34, 14); town(362, 188, 0.66, now, 0.6); tufts(206, 70, now, 50); for (const [x, y, k] of [[92, 200, 0.7], [226, 272, 1.05], [-110, 216, 0.9]]) olive(x, y, k, now); const [x, y] = P(t), k = lerp(1.35, 0.85, t); prints(P, t, '176,136,96', 1.5, 0.035); for (let n = 0; n < 15; n++) { const q = (now * 0.9 + n / 15) % 1; ell(x - 12 - q * 46, y + 4 - q * 13 + Math.sin(n) * 4, 2 + q * 6, 1.6 + q * 4); fill(`rgba(176,146,116,${0.42 * (1 - q)})`); } messenger(x, y - 9, now, k);
    },
    gatev({ now, s }) {
      day(0.4); land(170, 0.8); const a = ramp(s, 3.4, 5); road((q) => [lerp(-60, 268, q), lerp(262, 214, q)], 50, 30); town(268, 212, 1.12, now, lerp(0.6, 0.95, a)); seat(140, 256, 1.15); one(140, 211 + Math.sin(now * 13) * 0.8, ELI, 10, 1, now); for (let n = 0; n < 9; n++) { const q = n / 8; ell(lerp(124, 6, q), lerp(212, 236, q), 1.5, 1.5); fill(`rgba(${ELI},${0.5 + 0.4 * Math.sin(now * 3 + n)})`); } const t = ramp(s, 0.2, 3.6); if (t < 0.99) messenger(lerp(-30, 268, t), lerp(262, 206, t), now, 1); prints((q) => [lerp(-30, 262, q), lerp(274, 216, q)], t, '176,136,96', 1.2, 0.07); outcry(290, 180, now, a, 130); for (let n = 0; n < 16; n++) folk(196 + RND[n] * 190, 128 + RND[n + 20] * 44, 3, a);
    },
    uproar({ now, s }) {
      day(0.35); land(170, 0.8); town(300, 210, 1.05, now, 0.9); outcry(330, 176, now, 1, 150); seat(110, 262, 1.4); one(110, 207, ELI, 12.5, 1, now); { const q = g.createRadialGradient(110, 200, 18, 110, 200, 84); q.addColorStop(0, 'rgba(150,158,180,0)'); q.addColorStop(0.45, 'rgba(120,128,152,0.34)'); q.addColorStop(1, 'rgba(120,128,152,0)'); g.fillStyle = q; g.fillRect(20, 100, 190, 190); } for (let n = 0; n < 4; n++) { g.beginPath(); for (let x = 58; x <= 162; x += 6) g.lineTo(x, 180 + n * 14 + Math.sin(x * 0.07 + now * 0.7 + n) * 4); ink('186,194,214', 0.6, 1.6); } // 眼前只有一层雾
      const t = ramp(s, 1.4, 4.2), x = lerp(296, 204, t); prints((q) => [lerp(296, 212, q), lerp(222, 256, q)], t, '176,136,96', 1.2, 0.1); messenger(x, lerp(208, 236, t), now, 1.15, 1 - t); say(110, 207, 0.25, now, ELI, ramp(s, 4, 5.2), 50, 17);
    },
    news({ now, s }) {
      sky(0.7); land(210); const A = (n) => ramp(s, 0.5 + n * 1.45, 1.6 + n * 1.45); messenger(168, 246, now, 1.2, 0); seat(250, 272, 1.1); one(250, 229, ELI, 10, 1, now); say(168, 246, -0.2, now, LAMP, 1, 40, 16);
      const spot = (x, y, r, a, c) => haze(x, y, r * 1.7, r * 1.4, 0.55 * a, c); { const a = A(0); spot(52, 146, 46, a, LAMP); for (let n = 0; n < 9; n++) { folk(44 + n * 7 + a * 14, 136 + RND[n] * 24, 3.2, a); foe(4 + RND[n + 9] * 28 + a * 8, 136 + RND[n + 18] * 24, 3.2, a); } } { const a = A(1); spot(130, 88, 46, a, LAMP); for (let n = 0; n < 17; n++) out(92 + RND[n + 30] * 74, 68 + RND[n + 50] * 40, 3.8, LAMP, a); } { const a = A(2); spot(228, 76, 42, a, SONS); for (const [x, y] of [[208, 90], [250, 66]]) { out(x, y, 8, SONS, a); fade(a, () => shield(x + 17, y + 9, 0.6, 1.2)); } } { const a = A(3); spot(332, 132, 60, a, GOLD); fade(a, () => { borne(332, 164, 0.82, now, FOE); }); }
      for (const [x, y, n] of [[72, 176, 0], [136, 128, 1], [216, 112, 2], [292, 172, 3]]) for (let m = 1; m < 5; m++) { const q = m / 5; ell(lerp(174, x, q), lerp(228, y, q), 1.3, 1.3); fill(`rgba(${LAMP},${0.7 * A(n)})`); }
    },
    fall({ now, s }) {
      day(0.15); land(176, 0.8); town(262, 216, 1.2, now, 0.45); const t = ramp(s, 1.2, 2.4), d = ramp(s, 2.6, 4.4); at(118, 262, 0, () => at(t * 4, 0, t * 1.45, () => seat(0, 0, 1.25))); const x = lerp(118, 186, t), y = lerp(213, 256, t * t); light(x, y, 12, ELI, 1 - d); ring(x, y, 13, ELI, d, 2.4); ring(x, y, 22, ELI, 0.45 * d, 1.1); if (t > 0.9) for (let n = 0; n < 9; n++) { const a = Math.PI * (1 + n / 8), r = 18 + ramp(s, 2.3, 3.4) * 22; ell(x + Math.cos(a) * r, y + 10 + Math.sin(a) * r * 0.4, 3.2, 2); fill(`rgba(176,146,116,${0.8 * (1 - ramp(s, 2.6, 4.2))})`); } messenger(56, 246, now, 1, 0); const k = ramp(s, 4, 6); haze(x, y, 60, 46, 0.7 * d, ELI); for (let n = 0; n < 13; n++) folk(lerp(262, 252 + RND[n + 7] * 140, k), lerp(200, 232 + RND[n + 33] * 34, k), 4.6, k); // 城里的人出来
    },
    labour({ now, s }) {
      room(now, { FY: 192, door: 344, open: 0.35 }); lamp(80, 134, now); box(68, 136, 28, 4, '#6a4e34', WOOD, 1, 1); mat(186, 264, 120); const t = ramp(s, 0.4, 2.4), b = ramp(s, 4.2, 6.4), a = 0.6 + 0.4 * Math.sin(now * 2.6); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ring(344, 170, 14 + q * 60, LAMP, 0.7 * (1 - q) * (1 - t * 0.5), 1.3); } one(186, lerp(204, 238, t), WIFE, 11, 1, now); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(186, 242, 24 + n * 13 + a * 5, Math.PI * 1.12, Math.PI * 1.88); ink(WIFE, t * (0.95 - n * 0.2) * a, 2); } light(192, lerp(244, 254, b), lerp(3, 5, b), BABY, 0.6 + 0.4 * b); g.beginPath(); g.arc(192, 248, 13, 0.1, Math.PI - 0.1); ink(WIFE, 0.9, 1.5); jar(330, 248, 32); bowl(290, 258, 1, 0);
    },
    born({ now, s }) {
      room(now, { FY: 192 }); lamp(80, 134, now, 0.8); box(68, 136, 28, 4, '#6a4e34', WOOD, 1, 1); mat(196, 268, 150); const d = ramp(s, 1.6, 6); one(lerp(118, 104, d), 246, WIFE, 10.5, 1 - 0.68 * d, now); ring(lerp(118, 104, d), 246, 15, WIFE, 0.6 * d, 1.1); const t = ramp(s, 0.3, 2.6); swaddled(lerp(260, 226, t), 238, 1.05, BABY, now); for (const [x, y] of [[176, 204], [220, 194], [266, 202], [304, 224]]) one(x, y, LAMP, 7, 1, now); say(176, 206, 2.6, now, LAMP, 1 - 0.4 * d, 44, 14);
    },
    empty({ now, s }) {
      // 圣所里间：幔子开着，原来放约柜的地方空了，只剩地上一圈淡淡的印子
      const t = ramp(s, 0.6, 4.4), vx = 236; inside(now, { vx, part: 0.75, lx: 96, lamp: lerp(0.8, 0.25, t), dark: 0.45, arkGlow: 0.001 }); const w = lerp(66, 14, 0.75), a = vx - 66 + w, W = 132 - w * 2; g.fillStyle = '#04060e'; g.fillRect(a, 52, W, FY - 52); fade(1 - t, () => { ark(vx, FY - 12, 0.92, now, { poles: 0 }); }); seg(a, FY, a + W, FY, STONE, 0.9, 1.3); for (const e of [-34, 34]) { ell(vx + e, FY - 5, 6, 2); ink(GOLD, 0.9 * t, 1.3); } g.setLineDash?.([3, 5]); box(vx - 37, FY - 52, 74, 40, null, GOLD, 0.55 * t, 1.1); g.setLineDash?.([]); swaddled(236, 246, 0.95, BABY, now); light(150, 246, 8, WIFE, 0.32); ring(150, 246, 13, WIFE, 0.55, 1.1); say(152, 244, -0.1, now, WIFE, 1 - 0.5 * t, 34, 13);
    },
    gone({ now, s }) {
      // 约柜是在战场上被夺的：从中间那片空营往西（左）越走越远；右边是示罗，灯暗下去
      const t = ramp(s, 0.4, 7), P = curve([214, 246], [150, 250], [100, 190], [24, 154]); sky(1); land(162, 1); fade(lerp(1, 0.6, t), () => tabernacle(372, 196, 0.66, now, { open: lerp(0.8, 0.05, t), glow: 0.6 * (1 - t) })); road(P, 30, 5); for (const [x, y, a] of [[196, 206, 0.12], [236, 216, -0.2], [166, 196, 0]]) at(x, y, a, () => tent(0, 0, 0.95, 0.05)); for (let n = 0; n < 17; n++) out(150 + RND[n + 80] * 110, 224 + RND[n + 100] * 44, 3.4, LAMP, 0.6);
      const [x, y] = P(t), k = lerp(0.8, 0.24, t); haze(x, y - 20 * k, lerp(170, 110, t), lerp(120, 80, t), 1.2); for (let n = 0; n < 12; n++) { const [a, b] = P(cl(t + 0.05 + RND[n] * 0.12)); foe(a - 10 * k, b + (RND[n + 20] - 0.5) * 24 * k, 4.4 * k + 0.6, 0.95); } prints(P, t, GOLD, 1.2, 0.05); borne(x, y + 4, k, now, FOE); for (let n = 0; n < 13; n++) folk(300 + RND[n + 40] * 130, 216 + RND[n + 60] * 28, 3.8, lerp(1, 0.4, t)); swaddled(330, 260, 0.5, BABY, now); light(300, 258, 5.5, WIFE, lerp(0.5, 0.2, t)); ring(300, 258, 9, WIFE, 0.6, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
