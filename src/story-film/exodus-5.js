// 《出埃及记》第 5 章故事版的画面：头一次见法老、不发草秆、砖却要照数交、工头挨打、摩西去问上帝。
// 摩西 金加一根杖，亚伦 橙，法老 大的红加冠，监工与埃及人 红，百姓 蓝白，工头 稍大的蓝白加一圈。砖坯「该交的数」画成虚线框，一直都是同一个大小。
// 布景从 exodus-1.js 来。最后一刻天上什么回答也没有：这一章停在摩西的问话上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, MUD, RED, SAND, STRAW, WOOD, exodusProps } from './exodus-1.js';

const RND = (() => { const r = seeded(5521); return Array.from({ length: 700 }, () => r()); })();

export const BEATS = [
  { at: '摩西和亚伦去见法老', set: 'ask', dur: 6.5, p: { come: 1, push: 0 } },
  { at: '我不认识耶和华', set: 'ask', dur: 6, p: { come: 1, push: 1 } },
  { at: '走三天的路到旷野里去', set: 'three', dur: 7, p: { on: 1 } },
  { at: '回去干你们的苦工', set: 'yard', dur: 6.5, p: { work: 1 } },
  { at: '不要再发草秆', set: 'nostraw', dur: 7, p: { on: 1 } },
  { at: '砖的数目却照旧', set: 'count', dur: 7, p: { on: 1 } },
  { at: '去捡麦茬当草秆', set: 'stubble', dur: 7, p: { on: 1 } },
  { at: '监工催逼他们', set: 'press', dur: 7, p: { on: 1 } },
  { at: '工头就挨了打', set: 'beaten', dur: 6, p: { on: 1 } },
  { at: '工头们去向法老呼求', set: 'plead', dur: 6, p: { near: 0 } },
  { at: '你们就是懒', set: 'plead', dur: 6, p: { near: 1 } },
  { at: '看出自己处境不妙', set: 'trouble', dur: 6.5, p: { on: 1 } },
  { at: '碰上摩西和亚伦', set: 'blame', dur: 6.5, p: { on: 1 } },
  { at: '把刀递到他们手里', set: 'sword', dur: 6.5, p: { on: 1 } },
  { at: '你到底为什么派我来', set: 'why', dur: 6.5, p: { wide: 0 } },
  { at: '你却一点也没有救', set: 'why', dur: 7.5, p: { wide: 1 } },
];
const START = {
  ask: { come: 0, push: 0 }, three: { on: 0 }, yard: { work: 0 }, nostraw: { on: 0 }, count: { on: 0 }, stubble: { on: 0 }, press: { on: 0 }, beaten: { on: 0 }, plead: { near: 0 }, trouble: { on: 0 }, blame: { on: 0 }, sword: { on: 0 }, why: { wide: 0 },
};

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const P = exodusProps(K), { basket, boss, box, column, curve, day, desert, drying, earth, elder, fade, far, foe, folk, glow, hall, house, longTent, moses, mould, mudpit, nile, one, palm, pharaoh, prints, pylon, pyramid, quad, rock, say, shape, stack, straw, sun, throne, tongue } = P;
  /** 该交的数：虚线框，框里是已经做好的。done 几成；左下角 (x, y)，cols × rows */
  const quota = (x, y, cols, rows, done, w = 22, h = 11, c = LAMP) => { const N = Math.round(cols * rows * cl(done)); for (let n = 0; n < N; n++) { const r = Math.floor(n / cols), q = n % cols; box(x + q * w, y - (r + 1) * h, w - 1, h - 0.6, (q + r) % 3 ? '#6b5a48' : '#5c4c3e', SAND, 0.95, 1); } g.setLineDash([6, 5]); box(x - 5, y - rows * h - 5, cols * w + 9, rows * h + 9, null, c, 0.95, 1.8); g.setLineDash([]); };
  const crew = (x, y, now, n, a = 1) => { const t = now * 0.5 + n * 1.05; folk(x + Math.cos(t) * 40, y - 4 + Math.sin(t) * 13 - Math.abs(Math.sin(now * 3 + n)) * 2, a, 4.2); };
  /** 法老的大殿：宝座在右边 */
  const court = (now, x = 284, shift = 0) => { hall(now, { shift }); throne(x, 206, 1.25); };

  return {
    ask({ s, now, p, B }) {
      // 两个人走进柱廊，对宝座说话；法老一口回绝，把话挡回来，他们往后退
      const u = p.push; court(now, 284, 0); for (let n = 0; n < 5; n++) foe(346 + n * 20, 222 + (n % 2) * 9, 1, 3.8); const x = lerp(-70, 146, p.come) - u * 62; prints((t) => [lerp(-300, x - 14, t), 240], 1 - u * 0.4, GOLD, 1.1, 0.05); one(x - 38, 230, AARON, 7.6, 1, now); moses(x, 226, 1.7); if (!B.p.push) say(x + 16, 214, -0.4, now, AARON, ramp(s, 2.8, 4), 72, 12, 0.45); pharaoh(284, 160, 1.6 + u * 0.35, 1, [362, 212]);
      if (u > 0.02) { glow(284, 160, 110, 0.4 * u, RED); say(268, 166, 2.72, now, RED, u, 126, 22, 0.5); say(268, 166, 2.72, now + 1.6, RED, u, 126, 22, 0.5); }
    },
    three({ s, now }) {
      // 他们求的那条路：出埃及，过三个夜，到旷野里献祭
      sky(0.9); K.dawn(0.25); desert(142, { n: 18 }); pylon(4, 166, 0.5); const Q = curve([24, 184], [120, 244], [230, 176], [336, 218]), t = ramp(s, 0.2, 6); path(Array.from({ length: 41 }, (_, n) => Q(n / 40))); ink(SAND, 0.4, 7); for (let n = 1; n <= 3; n++) { const [x, y] = Q(n * 0.27), a = ramp(t, n * 0.27 - 0.03, n * 0.27 + 0.05); glow(x, y - 20, 34, 0.5 * a, GOLD); longTent(x, y - 12, 0.5, 0.1 + 0.9 * a); }
      for (let n = 0; n < 34; n++) { const q = Math.max(0, t - 0.06 - (n / 34) * 0.24), [x, y] = Q(q); folk(x + (RND[n] - 0.5) * 9, y + (RND[n + 40] - 0.5) * 17, 1, 3); } const [ax, ay] = Q(Math.max(0, t - 0.05)), [mx, my] = Q(t); one(ax, ay - 2, AARON, 5.4, 1, now); moses(mx - 6, my - 2, 1.15); for (const [x, y, w] of [[356, 226, 17], [374, 227, 18], [362, 216, 18], [380, 217, 14], [368, 206, 20]]) rock(x, y, w + 2, 11, '#4a4660'); const f = ramp(s, 5.6, 6.8); glow(368, 190, 60, 0.6 * f); for (let n = 0; n < 4; n++) tongue(360 + n * 5, 196, 26 * f, 8, now * 3 + n * 2, f);
    },
    yard({ s, now, p }) {
      // 刚停下手里活的人，又被赶回泥坑和砖场
      const w = p.work; day(0.6); pylon(338, 134, 0.42); far(124, 0.6); earth(130, '#3a2c36', SAND, 0.55); pharaoh(338, 124, 0.9); say(328, 134, 2.5, now, RED, ramp(s, 0.2, 1.2), 90, 14, 0.4); mudpit(82, 200, 64, 25, now * (0.2 + w)); drying(214, 176, 6, 5, 1, 1); straw(24, 164, 1.1); straw(48, 168, 1);
      for (let n = 0; n < 18; n++) { const x0 = 128 + (n % 6) * 34 + RND[n] * 12, y0 = 150 + Math.floor(n / 6) * 10 + RND[n + 20] * 5, t = cl(w * 1.5 - RND[n + 40] * 0.5), a = now * 0.5 + n * 1.05, x1 = n < 7 ? 82 + Math.cos(a) * 44 : 128 + ((n - 7) % 4) * 22, y1 = n < 7 ? 196 + Math.sin(a) * 14 : 196 + Math.floor((n - 7) / 4) * 20; folk(lerp(x0, x1, t), lerp(y0, y1, t) - Math.abs(Math.sin(now * 3 + n)) * 2 * t, 1, 4.2); if (n >= 7 && t > 0.5) bale(lerp(x0, x1, t), lerp(y0, y1, t) - 4, 14, 8, (t - 0.5) * 2); }
      for (let n = 0; n < 3; n++) boss(lerp([300, 330, 360][n], [152, 214, 262][n], w), lerp(140, [172, 168, 162][n], w), 1.4, now, -1, 0.4);
    },
    nostraw({ s, now }) {
      // 一捆捆草秆被搬进仓里，砖坑边空了；坑里的泥也没有草
      day(0.55); far(124, 0.6); earth(130, '#3a2c36', SAND, 0.55); const c = ramp(s, 5.4, 6.8); box(256, 92, 124, 96, '#4a3a42', SAND, 1, 1.6); for (let r = 0; r < 12; r++) { seg(256, 100 + r * 8, 380, 100 + r * 8, MUD, 0.45, 0.7); for (let q = 6 + (r % 2) * 9; q < 124; q += 18) seg(256 + q, 92 + r * 8, 256 + q, 100 + r * 8, MUD, 0.4, 0.7); } box(250, 86, 136, 8, '#56444a', SAND, 1, 1.3); box(290, 118, 56, 70, '#0d0c18', WOOD, 1, 2);
      g.save(); g.beginPath(); g.rect(291, 119, 54, 69); g.clip(); for (let n = 0; n < 6; n++) { const a = ramp(s, 1.6 + n * 0.55, 2.3 + n * 0.55); straw(300 + (n % 3) * 18, 188 - Math.floor(n / 3) * 26, 0.85, a); } g.restore(); if (c > 0) { box(291, 119, 54 * c, 69, '#6a4a30', WOOD, 1, 1.6); for (let n = 1; n < 5; n++) seg(291 + 54 * c * n / 5, 120, 291 + 54 * c * n / 5, 187, WOOD, 0.7, 1); }
      mudpit(86, 222, 72, 28, now); ell(86, 222, 62, 22); fill('rgba(74,51,41,0.94)'); for (let n = 1; n < 4; n++) { ell(86, 222 + n, 62 - n * 15, 22 - n * 5, 0, n, n + 4); ink(MUD, 0.8, 1.1); } for (let n = 0; n < 7; n++) folk(20 + n * 24, 188 - Math.sin((n / 6) * Math.PI) * 8, 1, 4.6);
      for (let n = 0; n < 6; n++) { const t = ramp(s, 0.1 + n * 0.55, 2 + n * 0.55), x = lerp(28 + n * 21, 316, t), y = lerp(176, 192, t) - Math.sin(t * Math.PI) * 5; if (t < 0.98) { straw(x, y, 1); if (t > 0.02) foe(x + 15, y - 6, 1, 4.6); } } boss(236, 204, 1.5, now, 1, 0.25); boss(396, 204, 1.4, now, -1, 0.25);
    },
    count({ s, now }) {
      // 左边从前：有草，交这么多。右边现在：没有草，框还是一样大
      day(0.4); far(140, 0.6); earth(150, '#33293a', SAND, 0.55); const a = ramp(s, 0.2, 2.2), b = ramp(s, 2.4, 3.6); quota(34, 236, 6, 9, a); straw(20, 126, 0.01); fade(a, () => { straw(52, 134, 0.95); straw(78, 132, 1.05); straw(104, 134, 0.95); }); seg(203, 96, 203, 266, PALE, 0.8, 1.8); fade(b, () => { g.setLineDash([3, 5]); for (let n = 0; n < 3; n++) { path([[246 + n * 26, 134], [251 + n * 26, 116], [244 + n * 26, 98], [264 + n * 26, 98], [257 + n * 26, 116], [262 + n * 26, 134]]); g.closePath(); ink(STRAW, 0.6, 1.3); } g.setLineDash([]); }); fade(b, () => quota(236, 236, 6, 9, ramp(s, 3.6, 6.6) * 0.34, 22, 11, RED)); for (let n = 0; n < 5; n++) folk(44 + n * 26, 254, 1, 4.6); for (let n = 0; n < 5; n++) folk(246 + n * 26, 254 + Math.abs(Math.sin(now * 3 + n)) * -3, b, 4.6); fade(b, () => { boss(386, 226, 1.6, now, -1, 0.4); });
    },
    stubble({ s, now }) {
      // 人从中间的砖场散到四面的麦田里，弯腰捡麦茬，抱成一小把一小把
      day(0.62); far(112, 0.7); g.fillStyle = '#4a3c2a'; g.fillRect(L - 300, 116, R - L + 600, 600); seg(L, 116, R, 116, SAND, 0.8, 1.2); nile(120, 134, now); const k = ramp(s, 0.2, 5.6); for (let r = 0; r < 9; r++) { const y = 146 + r * 12 + r * r * 0.5, z = 0.6 + r * 0.09; for (let n = 0; n < 124 / z; n++) { const x = L + n * 10 * z + RND[(n * 7 + r * 31) % 600] * 5; if (Math.hypot((x - 200) / 1.7, y - 200) < 26) continue; seg(x, y, x + (RND[(n + r) % 500] - 0.5) * 3, y - 7 * z, STRAW, 0.72, 1.1); } }
      mudpit(200, 200, 34, 13, now); stack(178, 226, 3, 1); for (let n = 0; n < 44; n++) { const t = (n / 44) * TAU + RND[n] * 0.2, d = 0.35 + RND[n + 50] * 0.9, q = cl(k * 1.3 - RND[n + 100] * 0.3), x = 200 + Math.cos(t) * lerp(40, 60 + 250 * d, q), y = 200 + Math.sin(t) * lerp(14, 18 + 40 * d, q), b = ramp(q, 0.6, 1); prints((v) => [lerp(200 + Math.cos(t) * 42, x, v), lerp(200 + Math.sin(t) * 16, y, v) + 5], q, LAMP, 0.6, 0.16); folk(x, y, 1, 4); if (b > 0) fade(b, () => { for (const e of [-1.5, 0, 1.5]) seg(x + 6 + e, y + 5, x + 6 + e * 2.4, y - 7, STRAW, 1, 1.4); seg(x + 3.6, y, x + 8.6, y, WOOD, 1, 1.4); }); }
    },
    press({ s, now }) {
      // 太阳一路落下去，天要黑了，框里的砖还差一大截
      const k = ramp(s, 0, 6.4); sky(0.3 + 0.6 * k); K.dawn(0.85 * (1 - k * 0.75)); sun(lerp(150, 30, k), lerp(44, 136, k), 13, now, 1 - ramp(k, 0.9, 1) * 0.5); far(140, 0.9); earth(146, '#33293a', SAND, 0.55); quota(226, 240, 7, 8, 0.1 + 0.42 * k, 22, 12); mudpit(84, 216, 62, 24, now); for (let n = 0; n < 6; n++) crew(84, 216, now * 1.6, n); for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5) % 1, x = lerp(146, 224, t), y = 236 + (n % 2) * 8; folk(x, y, 1, 4.2); bale(x, y - 5, 15, 8, 1); } boss(150, 178, 1.6, now * 1.6, 1, 0.5); boss(206, 188, 1.6, now * 1.6, -1, 0.5); boss(20, 184, 1.6, now * 1.6, 1, 0.5); say(150, 178, 1.9, now, RED, 0.9, 34, 12, 0.5);
    },
    beaten({ s, now }) {
      // 差着数的砖堆前面，几个工头挨打；百姓远远站着
      day(0.3); far(130, 0.7); earth(136, '#2a2331', SAND, 0.5); for (let n = 0; n < 20; n++) folk(-60 + n * 26, 156 + RND[n] * 12, 0.75, 3); quota(250, 232, 6, 8, 0.46, 22, 12, RED); const H = [[70, 236], [128, 244], [188, 238]]; H.forEach(([x, y], n) => { const q = Math.max(0, Math.sin(s * 2.7 + n * 1.3)), low = ramp(s, 0.4, 4.6) * 9; elder(x + (1 - q) * 3, y + low * 0.6, 1 - ramp(s, 1, 5) * 0.3, 6); const bx = x - 34, by = y - 24; light(bx, by, 6.6, RED, 1); at(bx, by, lerp(0.7, 1.95, 1 - q), () => seg(0, 0, 0, -36, '214,140,100', 1, 3.8)); for (let m = 0; m < 4; m++) seg(x + 9 + m, y - 8 + m * 5, x + 17 + m, y - 13 + m * 7, LAMP, 0.75 * (1 - q), 1.6); });
    },
    plead({ s, now, p, B }) {
      // 工头们到宝座前求情；法老走近，红光压下来，他们缩成一团
      const u = p.near, z = lerp(1, 1.32, u); g.save(); g.translate(lerp(0, -92, u), lerp(0, -58, u)); g.scale(z, z); court(now, 284, 0); const px = lerp(284, 252, u), py = lerp(160, 196, u); glow(px, py, 130, 0.25 + 0.5 * u, RED); const come = B.p.near ? 1 : ramp(s, 0, 2.6); for (let n = 0; n < 5; n++) { const x = lerp(-90, 88 + (n % 3) * 30, come) - u * 4 + (n > 2 ? 14 : 0), y = 222 + Math.floor(n / 3) * 17 + RND[n + 9] * 8; elder(lerp(x, 128 + (x - 128) * 0.62, u), y + u * 5, 1 - u * 0.25, lerp(5.8, 4.4, u)); } if (!B.p.near) say(150, 216, -0.45, now, LAMP, ramp(s, 2.6, 3.8), 74, 14, 0.4); else { say(px - 14, py + 4, 2.85, now, RED, u, 74, 18, 0.55); say(px - 14, py + 4, 2.85, now + 1.6, RED, u, 74, 18, 0.55); } pharaoh(px, py, 1.6 + u * 0.5, 1, [lerp(362, 350, u), 214]); for (let n = 0; n < 4; n++) foe(346 + n * 20, 222 + (n % 2) * 9, 1, 3.8); g.restore();
    },
    trouble({ s, now }) {
      // 他们退出塔门，前面那堆该交的砖像墙一样高
      day(0.25); far(140, 0.7); earth(150, '#2a2331', SAND, 0.5); pylon(52, 182, 0.7); pharaoh(52, 172, 1); const a = ramp(s, 1.4, 5.6), x = lerp(62, 158, ramp(s, 0.2, 3)); g.setLineDash([]); const rows = 15; quota(216, 254, 7, rows, 0.16, 22, 11, RED); { const top = 254 - rows * 11 * a; g.fillStyle = 'rgba(226,104,80,0.1)'; g.fillRect(216, top, 154, 254 - top); for (let n = 0; n < 6; n++) quad([[214, 256], [214, 250 - n * 2], [150 - n * 12, 240 - n * 5], [128 - n * 12, 262 + n * 2]], `rgba(4,5,14,${0.13 * a})`); } for (let n = 0; n < 5; n++) elder(x - (n % 3) * 26 - (n > 2 ? 12 : 0), 224 + Math.floor(n / 3) * 18 + RND[n + 9] * 9, 1, 5.6 - a * 0.8);
    },
    blame({ s, now }) {
      // 摩西和亚伦在门外等着；工头们一出来就冲着他们说
      day(0.42); far(136, 0.7); earth(146, '#33293a', SAND, 0.55); pylon(70, 184, 0.86); palm(376, 178, 60, 0.9); palm(354, 182, 46, 0.8); const k = ramp(s, 0.2, 2.8), b = ramp(s, 3, 4.2); for (let n = 0; n < 5; n++) elder(lerp(70, 176, k) - (n % 3) * 25 - (n > 2 ? 12 : 0), lerp(186, 222, k) + (Math.floor(n / 3) * 17 + RND[n + 9] * 9) * k, 1, 6); say(190, 222, 0.02, now, LAMP, b, 66, 12, 0.42); say(190, 222, 0.02, now + 1.6, LAMP, b, 66, 12, 0.42); const x = 276 + b * 26; moses(x, 226, lerp(1.75, 1.45, b)); one(x + 36, 232, AARON, lerp(8, 6.6, b), 1, now);
    },
    sword({ s, now }) {
      // 一把埃及的青铜弯刀，从摩西、亚伦这边递到法老的红光手里，刀刃转过来对着百姓
      hall(now, { base: 176, top: 30, w: 26, lit: 0.5 }); const k = ramp(s, 0.3, 3), t = ramp(s, 3, 5.4), x = lerp(84, 312, k), y = lerp(158, 154, k) - Math.sin(k * Math.PI) * 20; pharaoh(330, 150, 1.9); for (let n = 0; n < 5; n++) foe(270 + n * 26, 184 + (n % 2) * 8, 1, 5); glow(x, y, 90, 0.3 * k, RED); one(34, 176, AARON, 7, 1, now); moses(62, 170, 1.5);
      at(x, y, lerp(-0.5, -Math.PI - 0.42, t), () => { g.scale(1.25, lerp(1.25, -1.25, ramp(t, 0.3, 0.6)) || 0.01); shape([[4, -4], [30, -4], [40, -4, 46, -12], [60, -28, 84, -22], [102, -16, 108, 4], [94, -8, 80, -10], [64, -12, 56, 0], [50, 6, 38, 5], [4, 5]]); g.closePath(); fill('#a87a48'); ink('255,226,170', 1, 1.6); shape([[46, -12], [60, -28, 84, -22], [102, -16, 108, 4]]); ink('255,246,222', 1, 2.2); quad([[-18, -4.5], [6, -4.5], [6, 5], [-18, 5]], '#5a4030', GOLD, 1, 1.4); for (let n = 0; n < 4; n++) seg(-13 + n * 5, -4.5, -13 + n * 5, 5, GOLD, 0.8, 1); }); for (let n = 0; n < 34; n++) folk(-60 + RND[n] * 330 - t * 14, 218 + RND[n + 50] * 40, 1 - t * 0.35, 4.4); for (let n = 0; n < 4; n++) elder(96 + n * 26 - t * 12, 208, 1, 5.6);
    },
    why({ s, now, p, B }) {
      // 夜里，他一个人对着天说话；镜头拉开，后面全是还在受苦的百姓，天上没有回答
      const w = p.wide; sky(1); far(lerp(176, 148, w), 0.8); earth(lerp(190, 156, w), '#1f1c2e', SAND, 0.45); if (w > 0.01) fade(w, () => { pylon(352, 168, 0.4); mudpit(296, 206, 40, 15, now); stack(-20, 184, 5, 4); stack(330, 262, 5, 3); for (let n = 0; n < 60; n++) { const x = -190 + RND[n] * 780, y = 172 + RND[n + 70] * 84; if (Math.hypot(x - 190, (y - 228) * 1.6) < 46) continue; folk(x, y, 0.75, 3.8); if (n % 2) bale(x, y - 4, 15, 8, 0.9); } for (const [x, y] of [[74, 182], [262, 176], [120, 250], [306, 236]]) boss(x, y, 1.4, now, x < 190 ? 1 : -1, 0.4); });
      const x = lerp(200, 190, w), y = lerp(224, 232, w), k = lerp(2.2, 1.6, w); moses(x, y, k); const a = B.p.wide ? 1 - ramp(s, 3.4, 6.4) : ramp(s, 0.4, 1.6); for (let n = 0; n < 7; n++) { const t = (now * 0.11 + n / 7) % 1, x0 = x + Math.sin(n * 2.3) * (5 + t * 26), y0 = y - 22 - t * 190, len = 13 + t * 12; g.beginPath(); for (let m = 0; m <= 10; m++) g.lineTo(x0 + Math.sin(m * 0.7 + n + now) * 3, y0 - (m / 10) * len); ink(GOLD, 0.95 * a * Math.min(1, t * 6) * (1 - t), 2.2); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
