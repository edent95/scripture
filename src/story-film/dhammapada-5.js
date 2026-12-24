// 《法句经》第 5 章（愚人品）十六首偈的画面。说法照前几章：一点光 = 一颗心，未定蓝白，愚人的贪与恶 红，清净 金；佛陀不画。
// 这一品的比喻：长夜和长路、尝不出汤味的勺子、苦果、蜜、草尖上的一点饭、不会马上凝结的牛奶、灰底下的火、两条路。器物用第 2 章的 shelf。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LAND, LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part, shelf } from './dhammapada-2.js';

export const BEATS = [
  { at: '睡不着的人觉得夜长', set: 'sleepless', dur: 7, p: {} },
  { at: '走累了的人', set: 'league', dur: 7, p: {} },
  { at: '不懂正法的愚人', set: 'rounds', dur: 7.5, p: {} },
  { at: '找不到比自己好', set: 'mates', dur: 6.5, p: {} },
  { at: '就坚定地一个人走', set: 'mates', dur: 7, p: { go: 1 } },
  { at: '我有儿子，我有钱财', set: 'mine', dur: 6.5, p: { hold: 1 } },
  { at: '连自己都不是自己的', set: 'mine', dur: 7.5, p: { hold: 1, none: 1 } },
  { at: '愚人如果知道自己愚', set: 'knows', dur: 7, p: {} },
  { at: '愚人却自以为聪明', set: 'proud', dur: 7, p: {} },
  { at: '就像汤勺尝不出汤的味道', set: 'spoon', dur: 7.5, p: {} },
  { at: '就像舌头一下就尝出汤的味道', set: 'taste', dur: 7, p: {} },
  { at: '把自己当仇人对待', set: 'sow', dur: 7.5, p: {} },
  { at: '会哭着、满脸泪水地承受', set: 'weep', dur: 7, p: {} },
  { at: '欢欢喜喜、心情愉快', set: 'glad', dur: 7, p: {} },
  { at: '愚人觉得它像蜜一样甜', set: 'honey', dur: 6.5, p: {} },
  { at: '等恶成熟了', set: 'honey', dur: 7, p: { ripe: 1 } },
  { at: '只用吉祥草', set: 'tip', dur: 7, p: {} },
  { at: '十六分之一', set: 'scale', dur: 7, p: {} },
  { at: '就像刚挤出的牛奶', set: 'milk', dur: 7, p: {} },
  { at: '它像埋在灰下的火', set: 'ember', dur: 7.5, p: {} },
  { at: '愚人得来的本事', set: 'stack', dur: 7, p: {} },
  { at: '愚人想要不实的名声', set: 'rank', dur: 7, p: {} },
  { at: '想在寺院里当主事', set: 'gifts', dur: 7, p: {} },
  { at: '他的欲望和傲慢越来越大', set: 'boast', dur: 7.5, p: {} },
  { at: '一条路通向利养', set: 'ways', dur: 6.5, p: {} },
  { at: '不要喜欢别人的恭敬供养', set: 'ways', dur: 7.5, p: { go: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { mates: { go: 0 }, mine: { hold: 0, none: 0 }, honey: { ripe: 0 }, ways: { go: 0 } });
/** 轮回的长路：一圈一圈往外绕，没有头 */
const COIL = Array.from({ length: 260 }, (_, n) => { const t = n / 259, a = t * TAU * 3.6 - 0.6, r = 16 + t * 330; return [200 + Math.cos(a) * r, 146 + Math.sin(a) * r * 0.36]; });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const S = shelf(K), { bowl, calm, cloth, dim, fire, flame, flower, glow, ground, hall, hoard, hut, lamp, mind, night, ox, pot, prints, rope, shape, smoke, talk, tree, tuft, tufts, woods } = S;
  const road = (y, h = 28) => { g.fillStyle = 'rgba(74,66,56,0.5)'; g.fillRect(L, y, R - L, h); seg(L, y, R, y, STRAW, 0.6, 1); seg(L, y + h, R, y + h, STRAW, 0.6, 1); };
  const steps = (x, y, m = 12, c = GOLD, d = 1) => prints(Array.from({ length: m }, (_, n) => [x - d * (18 + n * 17), y]), c, 0.75, 0.8);
  /** 路上一个大坑 */
  const pit = (x, y, w) => { ell(x, y, w, w * 0.26); fill('#04060e'); ink(STRAW, 0.9, 1.6); for (let n = 1; n < 4; n++) { g.beginPath(); g.ellipse(x, y + n * 3, w * (1 - n * 0.08), w * 0.26, 0, Math.PI * 1.05, Math.PI * 1.95); ink(STRAW, 0.45 - n * 0.1, 0.9); } };
  /** 果树：c 果子的颜色；thorn 带刺 */
  const orchard = (x, y, k, now, c, on, thorn) => { tree(x, y, k, now, thorn ? { c: '#2a2433', line: '190,120,130' } : {}); const F = [[-40, -66], [-24, -84], [-8, -70], [10, -92], [26, -76], [42, -68], [-14, -102], [18, -112], [-30, -60], [32, -58]]; F.forEach(([a, b], n) => { const r = 6.4 * k * ramp(on, n * 0.06, 0.4 + n * 0.06); ell(x + a * k, y + b * k, r, r * 1.12); fill(c); ink(thorn ? '255,150,130' : '255,236,180', 0.95, 1); }); if (thorn) for (let n = 0; n < 9; n++) { const yy = y - (8 + n * 4.6) * k, e = n % 2 ? 1 : -1; seg(x + e * 5 * k, yy, x + e * 13 * k, yy - 5 * k, '220,150,150', 0.95, 1.2); } };

  return {
    // 剖开的小屋里，一个人翻来覆去；外面月亮慢慢爬，夜怎么也过不完
    sleepless({ s, now }) {
      night(232, { clear: 1 }); const k = ramp(s, 0, 7); for (let n = 0; n < 7; n++) { const u = n / 6, a = Math.PI * (1.1 + u * 0.72); if (u < k - 0.08) ring(200 + Math.cos(a) * 190, 178 + Math.sin(a) * 146, 16, GOLD, 0.35, 1); } { const a = Math.PI * (1.1 + k * 0.72); moon(200 + Math.cos(a) * 190, 178 + Math.sin(a) * 146, 1); }
      for (const x of [-60, -180, -300, 470, 590, 710]) hut(x, 234, 0.8, now, 0.12); path([[112, 146], [200, 78], [288, 146], [288, 236], [112, 236]]); g.closePath(); fill('#0f1830'); ink(PALE, 0.8, 1.4); for (const e of [-1, 1]) for (let n = 0; n < 15; n++) { const x = 200 + e * n * 7.6, y = 74 + n * 5.9; path([[x - 4, y - 7], [x + 5, y - 6], [x + 6 + e * 3, y + 11], [x - 5 + e * 3, y + 10]]); g.closePath(); fill('#4a432f'); ink(STRAW, 0.7, 0.9); } for (const x of [112, 288]) { g.beginPath(); g.rect(x - 4, 146, 8, 90); fill('#2a3658'); ink(PALE, 0.9, 1.1); }
      lamp(256, 226, 0.9, now, 1 - k * 0.8); path([[136, 232], [148, 218], [238, 218], [228, 232]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.8, 1.1); const x = 188 + Math.sin(now * 1.3) * 24; for (let n = 1; n < 6; n++) light(188 + Math.sin(now * 1.3 - n * 0.22) * 24, 208, 7, LAMP, 0.16 - n * 0.02); for (const e of [-1, 1]) { g.beginPath(); g.arc(x, 208, 15, (e > 0 ? 0 : Math.PI) - 0.5, (e > 0 ? 0 : Math.PI) + 0.5); ink(LAMP, 0.7, 1.3); } mind(x, 208, 8, now);
    },
    // 走累了的人：路翻过一道一道山，那间屋子还是那么远
    league({ s, now }) {
      sky(0.9); moon(66, 44, 0.8); const lines = [[96, 0.012, 16], [130, 0.014, 18], [170, 0.011, 20], [214, 0.009, 16]], H = (n, x) => lines[n][0] + Math.sin(x * lines[n][1] + n * 2.1) * lines[n][2]; const W = [[318, 0], [250, 0], [170, 1], [262, 1], [330, 2], [200, 2], [110, 3], [196, 3]];
      hut(332, H(0, 332) + 3, 0.26, now, 1); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, H(n, x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#16213f', '#18243f', '#1b2747', '#202c4e'][n]); path(pts); ink(PALE, 0.55 + n * 0.1, 1.1); for (let m = 1; m < 4; m++) { path(pts.map(([x, y]) => [x, y + m * 6])); ink(PALE, 0.12, 0.6); } }
      const way = [[326, 0], [286, 0], [236, 0], [196, 1], [236, 1], [290, 1], [316, 2], [268, 2], [206, 2], [140, 3], [120, 3]].map(([x, n], i) => [x, H(n, x) + 5 + (i % 3) * 6]); const pts = []; for (let n = 0; n < way.length - 1; n++) for (let q = 0; q < 1; q += 0.1) pts.push([lerp(way[n][0], way[n + 1][0], ease(q)), lerp(way[n][1], way[n + 1][1], q)]); pts.push([84, 262]); pts.forEach(([x, y], n) => { if (n) seg(...pts[n - 1], x, y, STRAW, 0.75, 1.4 + (n / pts.length) * 9); });
      const x = lerp(92, 124, ramp(s, 0, 7)), y = lerp(248, 224, ramp(s, 0, 7)); glow(x, y, 50, 40, LAMP, 0.4); mind(x, y - Math.abs(Math.sin(now * 1.4)) * 3, 8.5, now, { a: lerp(1, 0.75, ramp(s, 1, 6)) }); for (let n = 0; n < 3; n++) { const q = mod(now * 0.7 + n / 3, 1); ell(x - 10 - q * 9, y - 9 + q * 13, 1.7, 2.5); fill(`rgba(${LAMP},${0.9 * (1 - q)})`); } // 汗
    },
    // 生了又死，死了又生：一段路亮着，灭了，又点起来，一圈一圈绕出去
    rounds({ s, now }) {
      sky(1); glow(200, 146, 320, 150, '90,80,130', 0.35); const k = ramp(s, 0.2, 7), at0 = lerp(24, 236, k); path(COIL); ink(STRAW, 0.32, 6); path(COIL.slice(0, Math.round(at0) + 1)); ink(STRAW, 0.75, 1.6);
      // 每一世：从一间亮灯的小屋开始，到一个空圈结束
      for (let n = 0; n < 13; n++) { const a = COIL[12 + n * 19], b = COIL[Math.min(259, 12 + n * 19 + 15)]; const on = ramp(at0, 12 + n * 19 - 4, 12 + n * 19 + 4), end = ramp(at0, 12 + n * 19 + 13, 12 + n * 19 + 17), q = 0.24 + n * 0.028; dim(0.35 + 0.65 * on, () => hut(a[0], a[1], q, now, on)); if (end > 0) { ring(b[0], b[1] - 5, 4 + n * 0.3, '176,184,212', end, 1.5); smoke(b[0], b[1] - 9, 18, now + n, end * 0.7); } }
      const i = Math.min(258, Math.floor(at0)), [x, y] = COIL[i], life = mod(at0 - 12, 19) / 19; glow(x, y - 5, 40, 34, LAMP, 0.5); mind(x, y - 5, 7.5, now, { a: 1 - 0.55 * ramp(life, 0.6, 0.85), red: 0.25 });
    },
    // 路边的几个：一个醉倒，一个只顾着抢，一个乱转。他看了看，自己往前走
    mates({ s, now, p }) {
      night(192, { clear: 0.95 }); woods(194, L, R, 0.36, now); road(228, 34); const o = p.go;
      dim(1 - o * 0.5, () => { at(66, 218, -1.4, () => pot(0, 0, 28)); light(92, 212, 7, RED, 0.7); path([[108, 220], [116, 209], [148, 209], [140, 220]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.9, 1); for (let m = 1; m < 4; m++) seg(108 + m * 8, 219, 116 + m * 8, 210, PALE, 0.4, 0.7); const a = now * 2.4; ell(178, 208, 22, 7); ink(RED, 0.5, 1); light(178 + Math.cos(a) * 22, 208 + Math.sin(a) * 7, 7, RED, 0.9); const j = Math.sin(now * 4) * 4; hoard(262, 222, 26, 0.6, now); light(240 + j, 208, 7, RED, 0.9); light(284 + j, 208, 7, RED, 0.9); });
      const x = o > 0.01 ? lerp(150, 340, ease(o)) : lerp(16, 150, ramp(s, 0, 4.6)); steps(x, 252); glow(x, 240, 70 + 30 * o, 50 + 20 * o, GOLD, 0.2 + 0.35 * o); mind(x, 238, 9.5, now, { gold: 0.45 + 0.55 * o });
    },
    // 我的儿子、我的钱、我的牛，一根根绳子都系在自己身上；后来绳子松了，连自己也留不住
    mine({ s, now, p }) {
      night(200, { clear: 0.9 }); hut(330, 204, 1, now); const n0 = p.none, X = 200, Y = 172, things = [[74, 214, 0], [118, 246, 1], [290, 244, 2], [338, 226, 3]];
      ox(338, 240, 0.72, 0.8); hoard(118, 256, 42, 0.9, now); for (const [a, b] of [[62, 214], [80, 222], [96, 212]]) light(a, b, 6, '255,220,200', 0.95); cloth(290, 256, 42, 3);
      for (const [x, y, n] of things) { const hold = ramp(p.hold, 0.1 + n * 0.15, 0.4 + n * 0.15), f = ramp(n0, n * 0.12, 0.45 + n * 0.12); if (f < 0.05) rope(part(curve(X, Y, (X + x) / 2, Math.min(Y, y) - 4, x, y - 8), hold), RED, 0.9, 3); else rope(curve(lerp(X, (X + x) / 2, f), lerp(Y, 256, f), (X + x) / 2 + 8, lerp(180, 264, f), x, y + 4), '150,90,84', 0.7, 2.4); }
      const go = n0 * ramp(s, 2.4, 7); glow(X, Y, 80, 70, RED, 0.45 * (1 - n0)); ring(X, Y, 11, '190,196,220', n0, 1.8); for (let n = 0; n < 18; n++) { const [q, w] = RND[n + 22], t = cl(go * 1.4 - q * 0.4); light(X + (q - 0.5) * 16 + Math.sin(t * 5 + n) * 14 * t, Y + (w - 0.5) * 14 - t * (70 + w * 90), 2.2, LAMP, n0 * (1 - t * 0.75)); } mind(X, Y, 10, now, { red: 0.55 * (1 - n0), a: 1 - go });
    },
    // 前面有坑。知道自己看不清的人，提着灯，慢慢绕过去
    knows({ s, now }) {
      night(196, { clear: 0.6, far: 0.5 }); road(204, 66); pit(214, 232, 54); const k = ramp(s, 0.4, 6.4), P = (u) => { const x = lerp(52, 344, u); return [x, 226 + 34 * Math.exp(-(((x - 214) / 62) ** 2))]; }, [x, y] = P(k); prints(Array.from({ length: 14 }, (_, n) => P(Math.max(0, k - 0.055 - n * 0.055))), GOLD, 0.8, 0.8); glow(x + 18, y - 10, 90, 60, ORA, 0.45); lamp(x + 20, y - 2, 1.1, now); mind(x, y - 14, 8, now, { gold: 0.55 });
    },
    // 自以为聪明的人不带灯，抬着头大步走，一脚踩空
    proud({ s, now }) {
      night(196, { clear: 0.6, far: 0.5 }); road(204, 66); pit(214, 232, 54); const k = ramp(s, 0.3, 3.6), f = ramp(s, 3.4, 5), x = lerp(40, 212, k), big = ramp(s, 0.2, 3) * (1 - f), y = lerp(206 - Math.abs(Math.sin(now * 3)) * 6 * (1 - f), 238, f * f); prints(Array.from({ length: 9 }, (_, n) => [x - 20 - n * 17, 234]).filter(([a]) => a < 156), RED, 0.8, 0.9);
      for (let n = 0; n < 4; n++) ring(x, y, 16 + n * 11 * big, ORA, 0.8 * big * (1 - n * 0.18), 1.6); glow(x, y, 90 * big, 90 * big, ORA, 0.45); g.save(); g.beginPath(); g.rect(L, -400, R - L, 632); g.ellipse(214, 232, 54, 14, 0, 0, TAU); g.clip(); light(x, y, 10, LAMP, 1 - f * 0.75); light(x, y, 10, RED, 0.35 * (1 - f)); g.restore(); if (f > 0.3) { for (let n = 0; n < 9; n++) { const [q, w] = RND[n], t = mod(now * 0.5 + q, 1); ell(168 + q * 92, 228 - Math.sin(Math.PI * t) * (14 + w * 24), 2.6, 2); fill(`rgba(${STRAW},${0.85 * (1 - t)})`); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); ell(214, 232, 20 + t * 60, 6 + t * 15); ink(RED, 0.6 * (1 - t), 1.2); } }
    },
    // 勺子天天泡在汤里，月亮圆了又缺，它还是一把干木头
    spoon({ s, now }) {
      night(238, { clear: 0.9 }); const m = ramp(s, 0, 7) * 6; for (let n = 0; n < 7; n++) { const on = cl(m - n + 0.4); if (on > 0) { const x = 50 + n * 50; dim(on, () => { ell(x, 34, 10, 10); fill('#e9d7a6'); ring(x, 34, 10, GOLD, 0.7, 1); }); } }
      fire(200, 248, 90, 30, now); shape([[126, 128], [134, 138], [66, 158, 78, 236, 168, 242], [232, 242], [322, 236, 334, 158, 266, 138], [274, 128]]); g.closePath(); fill('#2a2026'); ink(ORA, 1, 2.4); g.save(); g.clip(); const Y = 154; g.fillStyle = 'rgba(214,148,62,0.92)'; g.fillRect(80, Y, 240, 100); const q = g.createLinearGradient(0, Y, 0, 236); q.addColorStop(0, 'rgba(255,220,140,0.55)'); q.addColorStop(1, 'rgba(90,40,20,0.5)'); g.fillStyle = q; g.fillRect(80, Y, 240, 100); for (let n = 0; n < 16; n++) { const [a, b, e] = RND[n + 60]; ell(120 + a * 160 + Math.sin(now * 0.8 + n) * 8, 168 + b * 56, 4 + e * 5, 3 + e * 4); fill(['#a8562e', '#b98a3e', '#f0d28a'][n % 3]); } for (let n = 0; n < 8; n++) { const t = mod(now * 0.6 + n / 8, 1); ring(130 + n * 20, 230 - t * 74, 2 + t * 3, '255,240,200', 0.8 * (1 - t), 1); } g.restore();
      ell(200, 128, 74, 10); ink(ORA, 1, 2.4); for (let n = 0; n < 3; n++) smoke(160 + n * 40, 120, 60, now + n, 0.6); const a = Math.sin(now * 1.1) * 0.22; at(200, 120, a, () => { g.beginPath(); g.rect(-4.5, -86, 9, 150); fill('#5c4c42'); ink('206,190,172', 1, 1.4); for (const d of [-1.5, 1.5]) seg(d, -80, d, 50, '206,190,172', 0.35, 0.7); g.beginPath(); g.moveTo(-22, 62); g.quadraticCurveTo(-20, 92, 0, 93); g.quadraticCurveTo(20, 92, 22, 62); g.closePath(); fill('#5c4c42'); ink('206,190,172', 1, 1.7); ell(0, 62, 22, 6); fill('#3a302c'); ink('206,190,172', 1, 1.3); });
      light(44, 226, 8, GOLD, 1); mind(352, 226, 8, now); ring(44, 226, 13, GOLD, 0.6, 1);
    },
    // 只沾了一滴汤，整个人就亮起来
    taste({ s, now }) {
      night(238, { clear: 0.9 }); const d = ramp(s, 0.6, 2.2), k = ramp(s, 2.2, 5.4), X = 200, Y = 184; glow(X, Y, 60 + 200 * k, 50 + 110 * k, GOLD, 0.15 + 0.5 * k); at(140, 74, 0.62, () => { g.beginPath(); g.rect(-92, -14, 92, 7); fill('#5c4c42'); ink('206,190,172', 1, 1.3); at(16, -8, -0.5, () => { g.beginPath(); g.moveTo(-24, 0); g.quadraticCurveTo(-21, 28, 0, 29); g.quadraticCurveTo(21, 28, 24, 0); g.closePath(); fill('#5c4c42'); ink('206,190,172', 1, 1.6); ell(0, 0, 24, 6.5); fill('#e0a04c'); ink('255,226,158', 1, 1.2); }); });
      const dy = lerp(102, Y - 10, d * d); if (d < 1) { path([[178, dy - 12], [173, dy], [178, dy + 5], [183, dy]]); g.closePath(); fill('#e9b25a'); ink('255,240,200', 1, 1); } bowl(200, 248, 92); ell(200, 211, 38, 6.4); fill('#d6943e'); ink('255,226,158', 1, 1); for (let n = 0; n < 3; n++) smoke(176 + n * 24, 206, 26, now + n, 0.5);
      // 味道一层层传开
      for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU + 0.1, q = mod(now * 0.25 + RND[n][0], 1), r = 18 + q * 110; light(X + Math.cos(t) * r, Y + Math.sin(t) * r * 0.62, 2.6, [GOLD, ORA, LEAF][n % 3], k * Math.sin(Math.PI * q)); } mind(X, Y, lerp(9, 13, k), now, { gold: k }); light(330, 220, 8, GOLD, 1); ring(330, 220, 13, GOLD, 0.6, 1);
    },
    // 一路走一路撒坏种子，身后长出一棵棵带刺的树，结的果全归自己
    sow({ s, now }) {
      night(212, { clear: 0.8 }); road(228, 34); const x = lerp(30, 344, ramp(s, 0.2, 6.8)); for (const [n, a] of [60, 146, 232].entries()) orchard(a, 226, 0.78 * ramp(x, a + 26, a + 100), now, '#a03c3c', ramp(x, a + 70, a + 120), 1), void n; for (const a of [-70, -170, -280, -380]) orchard(a, 226, 0.78, now, '#a03c3c', 1, 1);
      steps(x, 250, 18, RED); for (let n = 0; n < 7; n++) { const t = mod(now * 0.8 + n / 7, 1); ell(x - 8 - t * 46, 232 - Math.sin(Math.PI * t) * 26 + t * 8, 3, 2.4); fill(`rgba(${RED},0.95)`); } glow(x, 230, 70, 50, RED, 0.5); mind(x, 230, 9.5, now, { red: 0.9 });
      // 刺也朝着自己
      for (let n = 0; n < 7; n++) { const a = (n / 7) * TAU + 0.3, q = 17 + Math.sin(now * 2 + n) * 1.5; path([[x + Math.cos(a) * 11, 230 + Math.sin(a) * 11], [x + Math.cos(a - 0.16) * q, 230 + Math.sin(a - 0.16) * q], [x + Math.cos(a + 0.16) * q, 230 + Math.sin(a + 0.16) * q]]); g.closePath(); fill(`rgba(${RED},0.95)`); }
    },
    // 坐在那棵带刺的树下，果子一颗颗砸下来，眼泪流成一滩
    weep({ s, now }) {
      night(222, { clear: 0.6 }); orchard(200, 226, 1.5, now, '#8a3036', 1, 1); const k = ramp(s, 0.4, 6), x = 262, y = 214; ell(x, 246, 30 + 62 * k, 5 + 10 * k); fill('rgba(74,112,170,0.8)'); ink(LAMP, 0.95, 1.2); for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); ell(x, 246, 20 + t * 60 * k, 4 + t * 9 * k); ink(LAMP, 0.6 * (1 - t), 0.9); }
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.28 + n / 5, 1), a = 150 + n * 30, b = lerp(150, 236, cl(t * 1.5) ** 2); ell(a, b, 8, 9); dim(t < 0.85 ? 1 : (1 - t) * 6, () => { ell(a, b, 8, 9); fill('#8a3036'); ink('255,150,130', 1, 1.2); }); } glow(x, y, 60, 50, LAMP, 0.35); mind(x, y, 10, now, { red: 0.25 }); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { const t = mod(now * 0.55 + n / 2 + (e > 0 ? 0.25 : 0), 1); ell(x + e * (7 + t * 3), y + 7 + t * 24, 2.2, 3.3); fill(`rgba(${LAMP},${0.95 * (1 - t * 0.5)})`); }
    },
    // 另一棵树，结的是金果子，落进篮子里
    glad({ s, now }) {
      night(222, { clear: 1 }); glow(200, 130, 260, 150, GOLD, 0.35); orchard(168, 226, 1.5, now, '#e0a040', ramp(s, 0, 2.6), 0); const k = ramp(s, 1.6, 6.6), x = 306, hop = Math.abs(Math.sin(now * 2.8)) * 12; at(250, 250, 0, () => { for (let n = 0; n < Math.round(k * 12); n++) { const r = Math.floor(n / 5); ell((n % 5 - 2 + (r % 2) * 0.5) * 12, -34 - r * 10, 7, 7.4); fill('#e0a040'); ink('255,240,200', 1, 1); } path([[-36, -34], [36, -34], [26, 0], [-26, 0]]); g.closePath(); fill('#4b3a22'); ink(STRAW, 1, 1.5); for (let r = 1; r < 4; r++) seg(-36 + r * 2.5, -34 + r * 8.5, 36 - r * 2.5, -34 + r * 8.5, STRAW, 0.7, 1); for (let n = -3; n <= 3; n++) seg(n * 10, -34, n * 7.4, 0, STRAW, 0.6, 1); });
      if (k > 0 && k < 1) for (let n = 0; n < 3; n++) { const t = mod(now * 0.6 + n / 3, 1); ell(210 + n * 20 + t * 14, lerp(120, 214, t * t), 7, 7.6); fill('#e0a040'); ink('255,240,200', 1, 1); } for (let n = 0; n < 8; n++) tuft(40 + n * 44, 252 + (n % 3) * 4, 0.9); glow(x, 226, 80, 60, GOLD, 0.6); mind(x, 230 - hop, 10.5, now, { gold: 1 }); calm(x, 246, now, 1, 60, 0.25);
    },
    // 蜜从蜂窝上滴下来，甜得很；等它熟透，蜜变黑，脚下的地塌了
    honey({ s, now, p }) {
      const r = p.ripe, f = r * ramp(s, 2, 5); night(214, { clear: 0.8 - 0.4 * r }); tree(76, 220, 1.55, now); g.beginPath(); g.moveTo(80, 118); g.quadraticCurveTo(150, 80, 236, 92); ink(PALE, 0.95, 8); g.beginPath(); g.moveTo(80, 118); g.quadraticCurveTo(150, 80, 236, 92); ink('44,53,87', 1, 5.4);
      const c = r > 0.5 ? RED : GOLD; glow(210, 124, 90, 80, c, 0.45); shape([[150, 96], [146, 134, 180, 158], [212, 180, 240, 156], [272, 132, 262, 94]]); g.closePath(); fill(r > 0.5 ? '#3a1418' : '#8a5a22'); ink(c, 1, 1.8); g.save(); g.clip(); for (let y = 0; y < 9; y++) for (let x = 0; x < 15; x++) { ring(146 + x * 9 + (y % 2) * 4.5, 98 + y * 8.4, 4.2, r > 0.5 ? '200,80,70' : '255,220,130', 0.85, 1.1); } g.restore();
      // 地裂开
      if (f > 0.01) { ell(210, 236, 76 * f, 21 * f); fill('#04060e'); ink(RED, 0.9, 1.6); for (let n = 0; n < 9; n++) { const a = 150 + n * 15; path([[a - 5, 256], [a, 256 - 26 * f], [a + 5, 256]]); g.closePath(); if (Math.abs(a - 210) < 66 * f) { fill('#3a1a22'); ink(RED, 0.9, 1); } } }
      const y = lerp(210, 238, ramp(s, 3.2, 5.6) * r); for (let n = 0; n < 5; n++) { const t = mod(now * 0.5 + n / 5, 1), yy = lerp(168, y - 9, t * t); path([[210, yy - 8 - t * 6], [206.6, yy], [210, yy + 4], [213.4, yy]]); g.closePath(); fill(r > 0.5 ? '#7a2024' : '#f0b850'); } glow(210, y, 60, 46, r > 0.5 ? RED : GOLD, 0.3); const hx = r > 0.01 ? 210 : lerp(96, 210, ramp(s, 0.2, 3.4)); if (r < 0.01) prints(Array.from({ length: 5 }, (_, n) => [hx - 20 - n * 17, 230]), LAMP, 0.6, 0.8); mind(hx, y, 10, now, { red: 0.3 + 0.6 * r, a: 1 - 0.35 * f }); if (r < 0.3 && s > 3) for (let n = 0; n < 6; n++) { const q = mod(now * 0.4 + n / 6, 1), a = n * 1.05; light(210 + Math.cos(a) * (14 + q * 24), 208 + Math.sin(a) * (10 + q * 14), 1.9, GOLD, Math.sin(Math.PI * q)); }
    },
    // 一片细草叶，尖上挑着一粒饭；月亮一个月一个月圆过去
    tip({ s, now }) {
      night(230, { clear: 1 }); const m = ramp(s, 0, 6.6) * 7; for (let n = 0; n < 7; n++) { const on = cl(m - n + 0.3); if (on > 0.02) { ell(44 + n * 52, 38 + Math.abs(n - 3) * 3, 12, 12); g.globalAlpha = on; fill('#e9d7a6'); ink(GOLD, 0.9, 1.1); g.globalAlpha = 1; } } for (const x of [40, 62, 330, 360, -50, -150, 470, 600]) for (const e of [-14, -5, 6, 15]) { g.beginPath(); g.moveTo(x, 244); g.quadraticCurveTo(x + e * 0.6, 196, x + e * 1.9, 170 + Math.abs(e)); ink(LEAF, 0.7, 1.3); }
      const w = Math.sin(now * 1.1) * 4, bx = 128, tx = 244 + w, ty = 128; path(curve(bx, 216, 150, 120, tx, ty)); ink(LEAF, 1, 4.6); path(curve(bx, 216, 150, 120, tx, ty)); ink('60,110,90', 1, 1.6); glow(tx, ty - 5, 26, 26, '240,226,182', 0.7); ell(tx + 1, ty - 5, 7, 4.6, -0.3); fill('#f6ebc8'); ink('255,255,255', 1, 1); glow(126, 222, 60, 46, LAMP, 0.35); mind(126, 222, lerp(9.5, 5.6, ramp(s, 0.6, 6.4)), now, { red: 0.2 }); bowl(296, 250, 54); for (let n = 0; n < 3; n++) seg(276 + n * 14, 240, 288 + n * 14, 243, PALE, 0.5, 1);
    },
    // 天平：这边是他和一大捆草，那边只放十六盏灯里的一盏，还是那边重
    scale({ s, now }) {
      night(238, { clear: 0.9 }); const k = ramp(s, 1.2, 4.6), a = lerp(0, 0.2, k) + Math.sin(now * 1.4) * 0.012, X = 200, Y = 92, lx = X - Math.cos(a) * 112, ly = Y - Math.sin(a) * 112, rx = X + Math.cos(a) * 112, ry = Y + Math.sin(a) * 112; for (const x of [22, 384]) { g.beginPath(); g.rect(x - 4, 30, 8, 212); fill('#2a3658'); ink(PALE, 0.9, 1.2); } g.beginPath(); g.rect(6, 32, 394, 8); fill('#2a3658'); ink(PALE, 0.9, 1.2); rope([[X, 36], [X, Y]], '208,172,120', 1, 4); seg(lx, ly, rx, ry, '58,44,34', 1, 7); seg(lx, ly - 3, rx, ry - 3, ORA, 1, 1.3); seg(lx, ly + 3, rx, ry + 3, ORA, 1, 1.3); ell(X, Y, 7, 7); fill('#5a4326'); ink(GOLD, 1, 1.4);
      for (const [x, y] of [[lx, ly], [rx, ry]]) { for (const e of [-1, 0, 1]) seg(x, y, x + e * 38, y + 66, STRAW, 0.9, 1.1); g.beginPath(); g.ellipse(x, y + 66, 42, 13, 0, 0, Math.PI); g.closePath(); fill('#5a4326'); ink(GOLD, 1, 1.5); seg(x - 42, y + 66, x + 42, y + 66, GOLD, 1, 1.5); }
      dim(ramp(s, 0.1, 0.9), () => { for (let n = 0; n < 26; n++) { const e = (n - 12.5) * 2.4; path(curve(lx + e * 0.8, ly + 65, lx + e, ly + 48, lx + e * 1.5, ly + 36 + Math.abs(e) * 0.5)); ink(LEAF, 0.95, 1.6); } mind(lx, ly + 38, 9, now, { red: 0.2 }); }); { const d = ramp(s, 0.8, 1.6); lamp(rx - 4, ry + 65 - (1 - d) * 26, 1.35, now, 1); }
      for (let n = 0; n < 15; n++) lamp(262 + (n % 5) * 27 + 3, 214 + Math.floor(n / 5) * 17, 0.62, now + n, 1);
    },
    // 刚挤的牛奶，坏事像一滴黑水落进去，奶面还是白的
    milk({ s, now }) {
      night(200, { clear: 0.9 }); ox(96, 232, 1.35, 0.8); hut(-90, 204, 1, now); hut(-220, 204, 0.9, now); hut(480, 204, 1, now); const X = 262, d = ramp(s, 1.8, 3), y = lerp(70, 196, d * d); glow(X, 200, 110, 60, '240,244,255', 0.35); g.beginPath(); g.moveTo(X - 66, 198); g.quadraticCurveTo(X - 58, 254, X, 254); g.quadraticCurveTo(X + 58, 254, X + 66, 198); g.closePath(); fill('#4a3428'); ink(ORA, 1, 1.8); ell(X, 198, 66, 15); fill('#eef2ff'); ink(ORA, 1, 1.8); for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); if (d >= 1) { ell(X, 198, 8 + t * 54, 2 + t * 11.6); ink('140,150,190', 0.8 * (1 - t), 1.2); } }
      if (d < 1) { path([[X, y - 14], [X - 6, y], [X, y + 6], [X + 6, y]]); g.closePath(); fill('#5a1620'); ink(RED, 1, 1.2); } else dim(1 - ramp(s, 3, 5) * 0.86, () => { ell(X, 198, 9, 2.6); fill('#5a1620'); ink(RED, 0.8, 1); }); glow(352, 170, 50, 44, RED, 0.4); mind(352, 172, 9, now, { red: 0.8 }); { const pr = 1 - ramp(s, 1.2, 1.7); if (pr > 0) { at(X - 30, 126, 1.05, () => dim(pr, () => pot(0, 24, 48))); dim(pr, () => { path(curve(X - 4, 128, X + 2, 150, X + 3, 198)); ink('240,244,255', 1, 6); }); } }
    },
    // 灰下的火看着灭了，却一路跟在脚后烧过来
    ember({ s, now }) {
      night(196, { clear: 0.6 }); woods(198, L, R, 0.34, now, 1); road(214, 48); const x = lerp(110, 330, ramp(s, 0.2, 7)), head = x - lerp(96, 26, ramp(s, 1.4, 6.6)), H = (a) => 238 - 5 * Math.sin(a * 0.05) - 4; const pts = []; for (let a = L; a <= head; a += 7) pts.push([a, H(a) - (4 + 3 * Math.sin(a * 0.23)) * cl((head - a) / 24)]); if (pts.length > 2) { path([...pts, [head, 250], [L, 250]]); g.closePath(); fill('#4a4a56'); path(pts); ink('176,178,192', 0.95, 1.4); }
      for (let n = 0; n < 62; n++) { const a = head - 4 - n * 11 - RND[n][0] * 6; if (a < L) break; const q = 0.4 + 0.6 * Math.abs(Math.sin(now * 1.3 + n * 1.9)); glow(a, 244, 13, 7, RED, 0.8 * q); path([[a - 5, 243], [a, 240 + RND[n][1] * 3], [a + 5, 244], [a + 1, 247]]); ink('255,160,90', q, 1.6); } for (let n = 0; n < 5; n++) smoke(head - 24 - n * 52, 230, 28, now + n, 0.5); flame(head, 246, 16 + 26 * ramp(s, 4, 7), now, 1); flame(head - 9, 246, 10 + 14 * ramp(s, 4, 7), now, 1, 2);
      mind(x, 228 - Math.abs(Math.sin(now * 2.8)) * 4, 9.5, now, { red: 0.45 });
    },
    // 本事一块一块往头顶上摞，摞到最高，塌下来砸碎的是自己那点好
    stack({ s, now }) {
      night(232, { clear: 0.8 }); const k = ramp(s, 0.2, 3.6) * 7, f = ramp(s, 4, 5.4), X = 200, Y = 216; glow(X, Y, 100, 70, f > 0.5 ? RED : GOLD, 0.4); for (let n = 0; n < 7; n++) { const on = cl(k - n); if (on <= 0) continue; const w = 26 + n * 5.5, y0 = Y - 20 - n * 21 - (1 - ease(on)) * 13, e = n % 2 ? 1 : -1, gx = X + e * (34 + n * 17), gy = 250 - (n % 3) * 4, sway = Math.sin(now * 2) * n * 0.7 * (1 - f); at(lerp(X + sway, gx, f), lerp(y0, gy, f * f), e * f * (1.2 + n * 0.3), () => { path([[-w, -5], [-w * 0.86, -16], [-w * 0.3, -20], [w * 0.5, -19], [w * 0.94, -12], [w, -3], [w * 0.6, 1], [-w * 0.7, 1]]); g.closePath(); fill(n % 2 ? '#3b4a72' : '#4a5882'); ink(LAMP, 1, 1.5); seg(-w * 0.5, -6, w * 0.3, -9, PALE, 0.4, 0.9); }); }
      if (f < 0.35) mind(X, Y, 12, now, { gold: 0.75 }); else { const q = ramp(f, 0.35, 1); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, d = 9 + q * 26; at(X + Math.cos(a) * d, Y + 8 + Math.sin(a) * d * 0.6, a + q, () => { path([[-6, -3], [5, -5], [3, 5]]); g.closePath(); fill('#ffe29e'); dim(q * 0.7, () => { fill('#6a4440'); }); ink('255,240,200', 1 - q * 0.4, 1); }); } light(X, Y + 4, 5, LAMP, 0.35); }
    },
    // 大家安安静静坐成一排，他从最后面一路挤到最前头
    rank({ s, now }) {
      night(200, { clear: 0.9 }); hall(60, 204, 130, 58, 1, { lit: 0.8, now }); for (const x of [250, 330, 430, 540, 660]) tree(x, 204, 0.72, now); const k = ramp(s, 0.6, 5.6), x = lerp(376, 112, k), push = (a) => { const d = a - x; return Math.abs(d) < 34 ? Math.sign(d || 1) * (34 - Math.abs(d)) * 0.55 : 0; };
      for (let r = 0; r < 2; r++) for (let n = 0; n < 7; n++) { const a = 150 + n * 34 + r * 12, y = r ? 252 : 222, xx = a + (r ? 0 : 0) + push(a), dy = r ? Math.abs(push(a)) * 0.35 : -Math.abs(push(a)) * 0.35; ell(xx, y + 9 + dy, 14, 4); fill('#8a5f2b'); ink('244,196,112', 0.9, 1); mind(xx, y + dy, 6, now + n, { gold: 0.35 }); } const big = lerp(8, 13, k); for (let n = 0; n < 4; n++) seg(x + 18 + n * 9, 232 + n * 4, x + 30 + n * 12, 232 + n * 4, RED, 0.7 * (1 - ramp(s, 5.4, 6.4)), 1.4); glow(x, 238, 80, 60, RED, 0.55); mind(x, 238, big, now, { red: 0.9 }); if (k > 0.95) for (const r of [19, 27]) ring(x, 238, r, RED, 0.7, 1.2);
    },
    // 坐到寺院正中间，别人家的布、饭、果子都要往这里送
    gifts({ s, now }) {
      night(204, { clear: 0.9 }); hall(200, 210, 190, 72, 1, { lit: 1, now }); for (const x of [30, 370, -80, -200, -320, 480, 600, 720]) hut(x, 208, 0.8, now); const k = ramp(s, 0.4, 6.4); path([[150, 214], [160, 200], [240, 200], [250, 214]]); g.closePath(); fill('#5a4326'); ink(GOLD, 1, 1.3); glow(200, 186, 110, 70, RED, 0.35 + 0.25 * k); mind(200, 184, lerp(9, 14, k), now, { red: 0.9 });
      const thing = (n, x, y) => { if (n % 3 === 0) bowl(x, y, 26); if (n % 3 === 1) cloth(x, y, 28, 2); if (n % 3 === 2) for (const [a, b] of [[-6, -5], [6, -5], [0, -14]]) { ell(x + a, y + b, 5.6, 5.4); fill('#c77a3a'); ink(ORA, 1, 1); } }; for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, t = cl(k * 1.5 - n * 0.045), x1 = 200 + e * (22 + Math.floor(n / 2) * 19), y1 = 236 + (n % 3) * 9, x0 = 200 + e * (190 + n * 12); if (t > 0) { const x = lerp(x0, x1, ease(t)); thing(n, x, y1); if (t < 1) light(x + e * 20, y1 - 8, 5, LAMP, 1); } } for (const e of [-1, 1]) talk(200, 184, e > 0 ? 0.35 : Math.PI - 0.35, now, RED, 0.9, 50);
    },
    // 房子是大家一块砖一块砖盖的；他站到前面说「是我做的」，越涨越大
    boast({ s, now }) {
      night(214, { clear: 0.8 }); hall(200, 218, 220, 46, 2, { lit: 0.5, now }); const k = ramp(s, 0.6, 7); for (const [n, x] of [26, 60, 340, 374, 92, 308].entries()) { const y = 232 + (n % 3) * 10; light(x, y, 6, LAMP, lerp(0.95, 0.5, k)); g.beginPath(); g.rect(x + (x < 200 ? 9 : -21), y - 4, 13, 8); fill('#6a4438'); ink(ORA, lerp(1, 0.5, k), 1); } for (const x of [-60, -160, 460, 560]) hut(x, 220, 0.8, now);
      const r = lerp(8, 46, k), Y = lerp(226, 190, k); glow(200, Y, r * 3, r * 2.6, RED, 0.5); const q = g.createRadialGradient(200 - r * 0.25, Y - r * 0.3, 1, 200, Y, r); q.addColorStop(0, 'rgba(255,190,150,0.95)'); q.addColorStop(1, 'rgba(196,72,56,0.85)'); g.beginPath(); for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, w = r * (1 + 0.02 * Math.sin(t * 5 + now * 3) * k); g.lineTo(200 + Math.cos(t) * w, Y + Math.sin(t) * w); } g.closePath(); g.fillStyle = q; g.fill(); ink('255,170,140', 1, 1.8); light(200, Y, 7, '255,226,200', 0.9); for (const a of [-0.3, Math.PI + 0.3]) for (let n = 0; n < 4; n++) { const t = mod(now * 0.5 + n / 4, 1); g.beginPath(); g.arc(200, Y, r + 8 + t * 60, a - 0.4, a + 0.4); ink(RED, 0.9 * (1 - t), 1.7); }
    },
    // 两条路：左边一路是供养，右边一路通向安静的林子
    ways({ s, now, p }) {
      sky(1); hills(166, L, R, 0.7); ground(168); const o = p.go; glow(340, 150, 160, 100, GOLD, 0.2 + 0.4 * o); for (const [n, x] of [288, 326, 364, 404, 460, 520, 590, 660, 740].entries()) tree(x, 176 + (n % 2) * 8, 0.62 + (n % 3) * 0.1, now); for (const [x, k] of [[36, 0.9], [-60, 0.8], [-170, 0.8], [-290, 0.8]]) hut(x, 176, k, now);
      for (const [ex, ey, c] of [[74, 184, ORA], [320, 184, GOLD]]) { const a = curve(186, 290, 184, 236, ex - 10, ey), b = curve(216, 290, 218, 236, ex + 10, ey).reverse(); path([...a, ...b]); g.closePath(); fill('rgba(74,66,56,0.75)'); path(a); ink(c, 0.8, 1.3); path(b); ink(c, 0.8, 1.3); }
      dim(1 - o * 0.5, () => { hoard(72, 200, 34, 1, now); bowl(38, 214, 30); bowl(108, 206, 28); cloth(34, 246, 46, 3); for (const [a, b] of [[60, 232], [78, 238], [94, 228]]) flower(a, b, 9, PINK, 6, a); for (let n = 0; n < 4; n++) light(-4 + n * 32, 184 - (n % 2) * 6, 5, LAMP, 0.95); });
      const u = ease(o), way = curve(201, 258, 200, 236, 320, 184, 40), i = Math.round(u * 36), x = way[i][0], y = way[i][1] + (o < 0.001 ? 46 * (1 - ramp(s, 0, 3)) : 0); prints(way.filter((_, n) => n % 4 === 0 && n < i - 2), GOLD, 0.85, 0.8); glow(x, y - 8, 70, 50, GOLD, 0.25 + 0.4 * o); mind(x, y - 10, lerp(10, 8.5, o), now, { gold: 0.3 + 0.7 * o }); calm(x, y, now, ramp(o, 0.8, 1), 90, 0.3); void fire;
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
