// 《约拿书》第 3 章故事版的画面：约拿进尼尼微，全城悔改，灾祸没有降。约拿 = 金光，城里的人 = 蓝白的小光，王 = 稍大的一点。
// 牲畜不画，只画空着的槽和倒扣的碗。上帝不画样子，「看见」只画云散开。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';

export const BEATS = [
  { at: '第二次传给约拿', set: 'road', dur: 3.5, p: { gold: 150, cam: 0, city: 0 }, voice: 1, twice: 1 },
  { at: '对它宣告我对你说的话', set: 'road', dur: 4, p: { gold: 150, cam: 70, city: 1 }, voice: 0.6 },
  { at: '约拿就起来', set: 'road', dur: 5, p: { gold: 268, cam: 90, city: 1.12 }, walk: 1 },
  { at: '要走三天的路程', set: 'town', dur: 5, p: { zoom: 0.62, lit: 0.6, gold: -150 }, days: 1 },
  { at: '再过四十天', set: 'town', dur: 6, p: { zoom: 1, lit: 0.6, gold: 0 }, cry: 1 },
  { at: '尼尼微人就信了上帝', set: 'town', dur: 5, p: { zoom: 0.85, lit: 1, gold: 0, folk: 1 }, believe: 1 },
  { at: '从最大的到最小的', set: 'cloth', dur: 5.5, p: { on: 1 } },
  { at: '从宝座上站起来', set: 'throne', dur: 7, p: { base: 1 } },
  { at: '不可吃草，也不可喝水', set: 'fast', dur: 4.5, p: { empty: 1 } },
  { at: '从自己的恶道上回头', set: 'turn', dur: 6, p: { on: 1 } },
  { at: '谁知道呢', set: 'over', dur: 5, p: { cloud: 1, lit: 0.7, pray: 1 } },
  { at: '上帝看见他们所做的', set: 'over', dur: 5, p: { cloud: 0.6, lit: 0.9, pray: 1, open: 1 } },
  { at: '他就改变了心意', set: 'over', dur: 5, p: { cloud: 0, lit: 1, pray: 0, open: 0.35 } },
];
const START = { road: { gold: 150, cam: 0, city: 0 }, town: { zoom: 0.55, lit: 0.6, gold: -210, folk: 0 }, cloth: { on: 0 }, throne: { base: 0 }, fast: { empty: 0 }, turn: { on: 0 }, over: { cloud: 0.8, lit: 0.7, pray: 0, open: 0 } };
// 城里一片房子：[x, 层, 宽, 高]
const HOUSES = (() => { const r = seeded(23), out = []; for (let k = 0; k < 3; k++) for (let x = -640; x < 660; x += 27 + r() * 16) out.push([x, k, 24 + r() * 19, 24 + r() * (62 - k * 14), Math.floor(r() * 3), r() * TAU]); return out; })();

const sets = ({ g, at, bale, city, clouds, ell, fill, hills, ink, jar, jonah, light, moon, palm, path, ring, seg, shout, sky, voice }) => {
  const ground = (y, c = '#0e1730') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 10; n++) seg(L - 300, y + n * (5 + n), R + 300, y + n * (5 + n), PALE, n ? 0.16 : 0.75, n ? 0.6 : 1.1); };
  const feet = (x0, x1, y) => { for (let x = x0, n = 0; x < x1 - 8; x += 11, n++) { ell(x, y + (n % 2) * 6, 3, 1.6); fill(`rgba(${GOLD},${lerp(0.35, 0.9, (x - x0) / Math.max(1, x1 - x0))})`); } };
  return {
    road({ s, now, p, B }) {
      sky(1); g.save(); g.translate(-p.cam, 0); hills(192, L - 200, R + 300); moon(70, 44, 1, 0);
      if (B.voice) voice(p.gold, 187, B.voice);
      if (B.twice) for (const n of [0, 1]) { const t = ramp(s, 0.3 + n * 1.2, 1.1 + n * 1.2); ring(p.gold, 187, 15 + n * 9, GOLD, 0.85 * t, 1.3); } // 第二次：两圈
      if (p.city > 0.01) at(400, 192, 0, () => { g.globalAlpha = cl(p.city * 1.2); g.scale(0.75 + 0.25 * p.city, 0.75 + 0.25 * p.city); city({ lit: 1 }); g.globalAlpha = 1; });
      ground(192); palm(20, 198, 44, 0.8); palm(37, 199, 31, 0.6); palm(300, 197, 28, 0.6);
      for (let n = 0; n < 40; n++) { const x = -120 + n * 23 + ((n * 37) % 17), y = 230 + ((n * 53) % 41); for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x + d, y); g.quadraticCurveTo(x + d * 2, y - 4, x + d * 4 + Math.sin(now + n), y - 7); ink(PALE, 0.4, 0.7); } }
      if (B.walk) feet(154, p.gold, 208);
      jonah(p.gold, 187); g.restore();
    },
    town({ s, now, p, B }) {
      sky(0.9); moon(330, 40, 1, 0);
      at(200, 214, 0, () => {
        g.scale(p.zoom, p.zoom);
        at(-150, -46, 0, () => { g.scale(1.05, 1.05); g.globalAlpha = 0.75; for (let n = 0; n < 7; n++) { const w = 132 - n * 18, y = -n * 17; g.beginPath(); g.rect(-w / 2, y - 17, w, 17); fill('#15203c'); ink(PALE, 0.75, 1); for (let q = 5; q < w; q += 7) seg(-w / 2 + q, y - 14, -w / 2 + q, y - 3, PALE, 0.22, 0.5); } path([[-8, 0], [-3, -119], [3, -119], [8, 0]]); ink(GOLD, 0.7, 0.9); for (let n = 1; n < 16; n++) seg(-7.6 + n * 0.3, -n * 7.4, 7.6 - n * 0.3, -n * 7.4, GOLD, 0.5, 0.6); g.globalAlpha = 1; });
        for (const [x, k, w, h, m, t] of HOUSES) {
          const y = -38 + k * 19; g.beginPath(); g.rect(x, y - h, w, h + 40); fill(['#131d38', '#16223f', '#1a2747'][k]); ink(PALE, 0.55 + k * 0.12, 1);
          seg(x - 1.5, y - h, x + w + 1.5, y - h, PALE, 0.8, 1.5); for (let q = 6; q < h; q += 5.5) seg(x + 2, y - h + q, x + w - 2, y - h + q, PALE, 0.13, 0.5);
          if (m === 1) for (let q = 0; q < w - 3; q += 6) { g.beginPath(); g.rect(x + q, y - h - 4, 3.4, 4); ink(PALE, 0.6, 0.7); }
          // 信了：灯从约拿站的地方往外，一家家亮起来
          const near = cl(p.lit - (B.believe ? cl((Math.abs(x) / 620 - ramp(s, 0.2, 4.4)) * 6) * 0.8 : 0) - (m === 2 && !B.believe ? 0.35 : 0));
          for (let q = 0; q < 2; q++) { g.beginPath(); g.rect(x + 5 + q * (w * 0.42), y - h + 8, 4.4, 6.4); fill(`rgba(${GOLD},${near * (0.7 + 0.2 * Math.sin(now * 1.4 + t + q))})`); }
          if (B.believe && near > 0.5 && k === 2) light(x + w / 2, y + 19, 2.4, LAMP, near * p.folk);
        }
        // 街
        g.fillStyle = '#0e1730'; g.fillRect(-1000, 22, 2000, 700); for (let n = 0; n < 9; n++) seg(-1000, 22 + n * (4 + n), 1000, 22 + n * (4 + n), PALE, n ? 0.2 : 0.8, n ? 0.6 : 1.1); for (let r = 0; r < 5; r++) for (let x = -640; x < 640; x += 26 + r * 5) seg(x + r * 9, 22 + r * (4 + r), x + r * 9 - 3, 22 + (r + 1) * (5 + r), PALE, 0.2, 0.6);
        jar(-96, 30, 17, 0.8); jar(-84, 30, 13, 0.8); bale(104, 30, 22, 15); bale(120, 30, 15, 11); palm(-178, 24, 50, 0.7); palm(196, 24, 44, 0.7);
        if (B.cry) shout(p.gold, 24, 1, 190);
        jonah(p.gold, 24, 1, 4.6 / Math.max(0.7, p.zoom));
      });
      if (B.days) for (let n = 0; n < 3; n++) { const t = ramp(s, 0.6 + n * 1.2, 1.5 + n * 1.2), x0 = 46 + n * 80; g.beginPath(); g.arc(x0 + 40, 66, 36, Math.PI, Math.PI + Math.PI * t); ink(GOLD, 0.9, 1.3); if (t > 0.9) { ell(x0 + 40, 30, 5, 5); fill(`rgba(${GOLD},0.9)`); } } // 三天：三道日头走过的弧
      if (B.cry) for (let n = 0; n < 40; n++) { const t = ramp(s, 0.6 + n * 0.11, 1 + n * 0.11), x = 128 + (n % 10) * 16, y = 22 + Math.floor(n / 10) * 14; ell(x, y, 3, 3); ink(GOLD, 0.35 + 0.6 * t, 1); if (t > 0) { ell(x, y, 3 * t, 3 * t); fill(`rgba(${GOLD},${0.85 * t})`); } } // 四十天：四十个小点
    },
    cloth({ s, now }) {
      sky(0.7); hills(200, L, R, 0.7); ground(200);
      // 从最大的到最小的：一排光，一个比一个小，依次披上粗麻布
      for (let n = 0; n < 9; n++) { const k = 1.5 - n * 0.125, x = 30 + n * 45 - n * n * 0.8, y = 206, t = ramp(s, 0.4 + n * 0.45, 1.5 + n * 0.45), h = 42 * k;
        light(x, y - h * 0.62, 5 * k, LAMP, 1 - 0.45 * t);
        g.save(); g.globalAlpha = t; g.translate(0, -(1 - t) * 34);
        g.beginPath(); g.moveTo(x - 4 * k, y - h); g.quadraticCurveTo(x, y - h - 5 * k, x + 4 * k, y - h); g.quadraticCurveTo(x + 11 * k, y - h * 0.5, x + 16 * k, y); for (let q = 0; q < 8; q++) g.lineTo(x + 16 * k - (q + 0.5) * 4 * k, y + (q % 2 ? 0 : 4 * k)); g.lineTo(x - 16 * k, y); g.quadraticCurveTo(x - 11 * k, y - h * 0.5, x - 4 * k, y - h); g.closePath(); fill('rgba(52,46,48,0.9)'); ink('176,152,120', 0.95, 1.2);
        g.clip(); for (let q = -9; q < 18; q++) { seg(x + q * 4.2 * k - 18 * k, y - h - 6, x + q * 4.2 * k + 8 * k, y + 6, '176,152,120', 0.32, 0.6); seg(x - q * 4.2 * k + 18 * k, y - h - 6, x - q * 4.2 * k - 8 * k, y + 6, '176,152,120', 0.32, 0.6); }
        g.restore(); }
      for (let n = 0; n < 7; n++) seg(L, 246 + n * 7, R, 246 + n * 7, PALE, 0.08 + 0.02 * Math.sin(now + n), 0.6);
    },
    throne({ s, now }) {
      g.fillStyle = '#0a1124'; g.fillRect(L, -400, R - L, 1100);
      // 宫殿：柱子、墙上一排排的砖
      for (let y = -60; y < 200; y += 11) { seg(L, y, R, y, PALE, 0.1, 0.5); for (let x = L + (((y + 60) / 11) % 2) * 13; x < R; x += 26) seg(x, y, x, y + 11, PALE, 0.09, 0.5); }
      for (const x of [-120, 20, 380, 520]) { g.beginPath(); g.rect(x - 13, -140, 26, 344); fill('#17233f'); ink(PALE, 0.8, 1.2); for (let q = -8; q <= 8; q += 4) seg(x + q, -120, x + q, 196, PALE, 0.28, 0.6); g.beginPath(); g.rect(x - 19, 194, 38, 9); fill('#1d2b4c'); ink(GOLD, 0.8, 1); for (const q of [0, 6, 12]) seg(x - 13, 20 + q, x + 13, 20 + q, GOLD, 0.7, 1); }
      for (const x of [70, 330]) { seg(x, 200, x, 122, GOLD, 0.8, 1.6); g.beginPath(); g.moveTo(x - 12, 118); g.quadraticCurveTo(x, 130, x + 12, 118); g.closePath(); fill('#1d2b4c'); ink(GOLD, 0.9, 1.2); const h = 15 + Math.sin(now * 8 + x) * 1.5; g.beginPath(); g.moveTo(x, 118); g.bezierCurveTo(x + 8, 112, x + 4, 108, x, 118 - h); g.bezierCurveTo(x - 4, 108, x - 8, 112, x, 118); fill(`rgba(${GOLD},0.75)`); light(x, 110, 4, GOLD, 0.3); }
      g.fillStyle = '#0e1730'; g.fillRect(L, 203, R - L, 600); for (let n = 0; n < 9; n++) seg(L, 203 + n * (4 + n), R, 203 + n * (4 + n), PALE, n ? 0.18 : 0.8, n ? 0.6 : 1.1);
      for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(134 + n * 9, 194 - n * 9, 132 - n * 18, 9); fill('#1a2747'); ink(GOLD, 0.8, 1); }
      // 宝座
      g.beginPath(); g.moveTo(176, 167); g.lineTo(176, 76); g.quadraticCurveTo(200, 54, 224, 76); g.lineTo(224, 167); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.6); g.beginPath(); g.moveTo(182, 130); g.lineTo(182, 80); g.quadraticCurveTo(200, 63, 218, 80); g.lineTo(218, 130); ink(GOLD, 0.6, 0.8); for (let n = 1; n < 5; n++) ring(200, 96, n * 3.6, GOLD, 0.8 - n * 0.12, 0.8); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(200 + Math.cos(t) * 15, 96 + Math.sin(t) * 15, 200 + Math.cos(t) * 19, 96 + Math.sin(t) * 19, GOLD, 0.7, 0.8); }
      g.beginPath(); g.rect(168, 134, 64, 10); fill('#22335a'); ink(GOLD, 1, 1.2); for (const x of [168, 224]) { g.beginPath(); g.rect(x, 116, 8, 51); fill('#22335a'); ink(GOLD, 0.95, 1.1); }
      // 灰堆
      g.beginPath(); g.moveTo(244, 222); g.quadraticCurveTo(272, 200, 292, 206); g.quadraticCurveTo(318, 202, 344, 222); g.closePath(); fill('#2a2d38'); ink('168,166,170', 0.8, 1); for (let n = 0; n < 60; n++) { ell(252 + ((n * 47) % 84), 220 - ((n * 13) % 13) * (1 - Math.abs(((n * 47) % 84) - 42) / 50), 0.9, 0.7); fill('rgba(190,188,192,0.6)'); }
      // 站起来 → 脱下朝服 → 披上麻布 → 坐在灰里
      const up = ramp(s, 0.4, 1.4), off = ramp(s, 1.7, 2.7), down = ramp(s, 3, 4.8), sit = ramp(s, 4.9, 5.7), x = lerp(200, 294, down), y = lerp(lerp(124, 108, up), 186, down) + sit * 12;
      const robe = (rx, ry, a) => { if (a <= 0.02) return; g.globalAlpha = a; g.beginPath(); g.moveTo(rx - 5, ry - 6); g.lineTo(rx + 5, ry - 6); g.quadraticCurveTo(rx + 14, ry + 14, rx + 19, ry + 32); g.lineTo(rx - 19, ry + 32); g.quadraticCurveTo(rx - 14, ry + 14, rx - 5, ry - 6); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.3); for (let n = -2; n <= 2; n++) seg(rx + n * 2, ry, rx + n * 7, ry + 30, GOLD, 0.6, 0.7); seg(rx - 17, ry + 27, rx + 17, ry + 27, GOLD, 0.9, 1.2); g.globalAlpha = 1; };
      if (off < 0.98) robe(x, y, 1 - off);
      if (off > 0.02) { g.globalAlpha = off; g.beginPath(); g.moveTo(178, 134); g.quadraticCurveTo(200, 124, 224, 135); g.quadraticCurveTo(236, 152, 230, 168); g.quadraticCurveTo(214, 158, 204, 170); g.quadraticCurveTo(190, 156, 178, 134); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.2); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(184 + n * 9, 133); g.quadraticCurveTo(198 + n * 7, 146, 204 + n * 7, 162); ink(GOLD, 0.5, 0.7); } g.globalAlpha = 1; } // 朝服搭在宝座上
      const sack = ramp(s, 2.8, 3.8); if (sack > 0.02) { g.globalAlpha = sack; g.beginPath(); g.moveTo(x - 4, y - 5); g.lineTo(x + 4, y - 5); g.lineTo(x + 15 + sit * 3, y + 24 - sit * 7); g.lineTo(x - 15 - sit * 3, y + 24 - sit * 7); g.closePath(); fill('#3a3436'); ink('176,152,120', 0.95, 1.2); for (let n = -3; n <= 3; n++) seg(x + n, y - 2, x + n * 4.4, y + 22 - sit * 7, '176,152,120', 0.5, 0.6); g.globalAlpha = 1; }
      light(x, y - 11, 5.4, LAMP, 1 - 0.3 * sit);
    },
    fast({ s, now, p }) {
      sky(0.8); hills(150, L, R, 0.7); g.fillStyle = '#121c37'; g.fillRect(L, 150, R - L, 700); seg(L, 150, R, 150, PALE, 0.7, 1.1); for (let n = 1; n < 18; n++) seg(L, 150 + n * 9, R, 150 + n * 9, PALE, 0.1, 0.6);
      // 栅栏、空的食槽、倒扣的碗、干的水罐
      for (let x = L; x < R; x += 34) { seg(x, 118, x, 160, PALE, 0.65, 2); } for (const y of [126, 142]) seg(L, y, R, y, PALE, 0.55, 1.4);
      at(150, 208, 0, () => { path([[-72, -30], [72, -30], [58, 6], [-58, 6]]); g.closePath(); fill('#17233f'); ink(GOLD, 0.95, 1.5); path([[-64, -26], [64, -26], [56, -12], [-56, -12]]); g.closePath(); fill('#070b17'); ink(GOLD, 0.6, 0.8); for (let n = 0; n < 5; n++) seg(-60 + n * 3, -24 + n * 6 + 8, 60 - n * 3, -24 + n * 6 + 8, GOLD, 0.28, 0.6); for (const e of [-1, 1]) { seg(e * 46, 6, e * 54, 24, GOLD, 0.9, 2); seg(e * 38, 6, e * 32, 24, GOLD, 0.9, 2); }
        const a = 1 - ramp(s, 0.5, 2.4); if (a > 0.02) for (let n = 0; n < 34; n++) { const x = -54 + n * 3.3; seg(x, -16, x + Math.sin(n * 2.3) * 7, -32 - ((n * 7) % 9), '176,190,120', 0.85 * a, 1); } }); // 草没有了
      const flip = ramp(s, 1.4, 2.8);
      [[262, 214, 1], [300, 222, 0.85], [334, 212, 0.95]].forEach(([x, y, k]) => at(x, y - 7 * k, flip * Math.PI, () => { g.scale(k, k); g.beginPath(); g.moveTo(-16, -7); g.quadraticCurveTo(-13, 9, 0, 9); g.quadraticCurveTo(13, 9, 16, -7); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.3); ell(0, -7, 16, 3.6); fill('#0a1022'); ink(GOLD, 0.95, 1); seg(-12, 1, 12, 1, GOLD, 0.5, 0.7); }));
      jar(238, 206, 34, 0.9); at(372, 214, 1.45, () => jar(0, 0, 32, 0.9)); jar(-30, 206, 30, 0.8); palm(-90, 152, 50, 0.6); palm(432, 152, 46, 0.6);
      for (let n = 0; n < 5; n++) light(60 + n * 70 + Math.sin(now * 0.4 + n) * 2, 176, 2.6, LAMP, 0.55 * p.empty);
    },
    turn({ s, now }) {
      // 从上往下看的路：一条条往左走远，再掉过头来往右、往上
      g.fillStyle = '#0c142a'; g.fillRect(L, -400, R - L, 1100);
      for (let n = 0; n < 26; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) { const y = -30 + n * 14 + Math.sin(x * 0.012 + n * 0.8) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(PALE, 0.1, 0.6); }
      for (let n = 0; n < 6; n++) {
        const y = 34 + n * 32, t = ramp(s, 0.2 + n * 0.35, 3.6 + n * 0.35), r = 9 + (n % 3) * 2, far = 96 + ((n * 47) % 70), pts = [];
        for (let x = 420; x > far; x -= 6) pts.push([x, y]); for (let a = 0; a <= Math.PI; a += 0.25) pts.push([far - Math.sin(a) * r, y - r + Math.cos(a) * r]); for (let x = far; x < 430; x += 6) pts.push([x, y - 2 * r - Math.max(0, x - 250) * 0.0]);
        const m = Math.floor((pts.length - 1) * t), turnAt = Math.round((420 - far) / 6);
        for (let q = 0; q <= m; q += 2) { const [x, yy] = pts[q], back = q > turnAt + 6; ell(x, yy + (q % 4 ? 1.6 : -1.6), 2.6, 1.5); fill(`rgba(${back ? GOLD : '196,120,108'},${back ? 0.95 : 0.6})`); }
        light(...pts[m], 3.2, m > turnAt + 6 ? GOLD : LAMP, 1);
        // 走到掉头的地方，把手里的刀放下
        if (m > turnAt) at(far - r - 16, y - r, 0.5 + n, () => { const a = ramp(s, 1.6 + n * 0.35, 2.4 + n * 0.35); g.globalAlpha = a; path([[-9, -1.4], [5, -1.8], [10, 0], [5, 1.8], [-9, 1.4]]); g.closePath(); fill('#24304f'); ink(PALE, 0.9, 0.9); seg(-9, -3.6, -9, 3.6, PALE, 0.9, 1.2); seg(-9, 0, -14, 0, PALE, 0.9, 1.8); g.globalAlpha = 1; });
      }
      light(200, -60, 3, GOLD, 0.1 + 0.02 * Math.sin(now));
    },
    over({ s, now, p, B }) {
      sky(1 - p.cloud * 0.9); if (p.cloud < 0.5) moon(318, 40, cl(1 - p.cloud * 2), 0); hills(204, L, R, 0.8);
      // 悬在城上的灾祸：压低的云，里面有暗红的线；散开以后就没有了
      if (p.cloud > 0.02) { g.save(); g.translate(0, 26 * p.cloud); clouds(p.cloud * 1.3, p.open * 92); for (let n = 0; n < 13; n++) { const x0 = -40 + n * 40, x = x0 + (x0 < 200 ? -92 : 92) * p.open, pts = []; for (let k = 0; k <= 1.001; k += 0.1) pts.push([x + Math.sin(k * 7 + n + now) * 5, 14 + k * (24 + (n % 3) * 9)]); path(pts); ink('206,112,96', 0.62 * p.cloud, 1.3); } g.restore(); }
      if (p.open > 0.02) { const q = g.createLinearGradient(0, -40, 0, 200); q.addColorStop(0, `rgba(${GOLD},${0.32 * p.open})`); q.addColorStop(1, `rgba(${GOLD},0)`); path([[186, -120], [214, -120], [lerp(210, 316, p.open), 204], [lerp(190, 84, p.open), 204]]); g.closePath(); fill(q); }
      at(200, 206, 0, () => { g.scale(1.12, 1.12); city({ lit: p.lit }); });
      for (const [x, k] of [[-40, 0.6], [440, 0.62]]) at(x, 206, 0, () => { g.scale(k, k); g.globalAlpha = 0.55; city({ lit: p.lit }); g.globalAlpha = 1; });
      ground(206);
      if (p.pray > 0.02) for (let n = 0; n < 13; n++) { const x = 86 + n * 19, len = p.pray * ramp(s, 0.2 + n * 0.08, 2.6 + n * 0.08), y1 = B.open ? 20 : 74, pts = []; light(x, 214, 2.4, LAMP, p.pray); for (let k = 0; k <= len; k += 0.05) pts.push([lerp(x, 200 + (x - 200) * 0.55, k) + Math.sin(k * 5 + n + now * 0.6) * 3, lerp(210, y1 + Math.abs(n - 6) * 5, k)]); if (pts.length > 1) { path(pts); ink(LAMP, 0.42 * p.pray, 0.9); } }
      else for (let n = 0; n < 13; n++) light(86 + n * 19, 214, 2.4, LAMP, 0.9);
      for (let n = 0; n < 12; n++) seg(40 + n * 27, 232 + (n % 3) * 8, 54 + n * 27, 232 + (n % 3) * 8, PALE, 0.3, 0.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
