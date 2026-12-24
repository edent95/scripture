// 《哥林多前书》第 2 章的画面：保罗当初怎样到哥林多、藏着的智慧、灵把它显明。
// 保罗 = 橙光；众人 = 蓝白光；上帝的智慧、大能与灵 = 金光，不画样子；掌权的人 = 紫光加冠。布景的画法从第 1 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, FAIR, PAUL, WOOD, scatter, tools } from './1corinthians-1.js';

export const BEATS = [
  { at: '没有用高超的言语', set: 'arrive', dur: 7, p: {} },
  { at: '在你们当中不知道别的', set: 'only', dur: 6.5, p: {} },
  { at: '又战战兢兢', set: 'weak', dur: 6, p: {} },
  { at: '靠灵（上帝的灵）和大能的明证', set: 'weak', dur: 6.5, p: { power: 1 } },
  { at: '好让你们的信不是凭着人的智慧', set: 'stand', dur: 7, p: {} },
  { at: '他们是正在被废掉的', set: 'thrones', dur: 6.5, p: {} },
  { at: '向来隐藏着的', set: 'hidden', dur: 6.5, p: {} },
  { at: '在万世以前就预先定下', set: 'before', dur: 7.5, p: {} },
  { at: '没有一个认识这智慧', set: 'rulers', dur: 6.5, p: {} },
  { at: '眼睛没有见过', set: 'door', dur: 6, p: {} },
  { at: '借着灵向我们显明了', set: 'door', dur: 6.5, p: { open: 1 } },
  { at: '连上帝深处的事也探究', set: 'deep', dur: 7, p: {} },
  { at: '除了在人里面的那人的灵', set: 'inside', dur: 7, p: {} },
  { at: '好让我们知道上帝白白赐给我们的是什么', set: 'gifts', dur: 7.5, p: {} },
  { at: '而是灵所教的话', set: 'words', dur: 6.5, p: {} },
  { at: '不接受上帝的灵的事', set: 'read', dur: 6.5, p: {} },
  { at: '属灵的人能察验一切', set: 'read', dur: 6.5, p: { lit: 1 } },
  { at: '谁知道主的心思', set: 'mind', dur: 6.5, p: {} },
  { at: '我们却有基督的心思', set: 'mind', dur: 6.5, p: { have: 1 } },
];
const START = { arrive: {}, only: {}, weak: { power: 0 }, stand: {}, thrones: {}, hidden: {}, before: {}, rulers: {}, door: { open: 0 }, deep: {}, inside: {}, gifts: {}, words: {}, read: { lit: 0 }, mind: { have: 0 } };

export const KING = '178,150,238';
const FOLK = scatter(53, 36, L, R, 224, 250, 25);
const STAR = (() => { const q = seeded(37); return Array.from({ length: 150 }, () => [q() * TAU, 30 + q() * 460, 0.6 + q() * 1.1]); })();

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const T = tools(K), { haze, ground, fade, poly, rays, lamp, scroll, roll, cross, house, column, stoa, feet } = T;
  const crown = (x, y, a = 1) => fade(a, () => { path([[x - 11, y], [x - 13, y - 14], [x - 6, y - 7], [x, y - 18], [x + 6, y - 7], [x + 13, y - 14], [x + 11, y]]); g.closePath(); fill('#453a68'); ink(KING, 1, 1.5); });
  return {
    arrive({ s, now }) {
      sky(0.9); const H = 208; hills(H - 4, L, R, 0.8); stoa(116, H, 128, 66, 6, 0.8); stoa(560, H, 190, 110, 6, 0.7); ground(H - 2);
      // 城里演说家的石台：上面的人滔滔不绝，话像花藤一样卷着
      for (let m = 0; m < 3; m++) poly([[232 + m * 12, H + 30 - m * 11], [232 + m * 12, H + 19 - m * 11], [352 - m * 12, H + 19 - m * 11], [352 - m * 12, H + 30 - m * 11]], '#25345e', LAMP, 0.9, 1.1);
      light(292, H - 14, 8, LAMP, 1); const k = ramp(s, 0.3, 2.4);
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q <= 1.001 * k; q += 0.03) { const r = 7 + n * 3; pts.push([292 + e * (14 + q * 52 + Math.cos(q * 9 + n) * r * q), H - 20 - n * 22 - q * 20 + Math.sin(q * 9 + n + now) * r * q]); } if (pts.length > 1) { path(pts); ink(n % 2 ? LAMP : FAIR, 0.85, 1.3); } }
      [[222, 246], [246, 254], [340, 254], [366, 246], [392, 238]].forEach(([x, y]) => light(x, y, 4.6, LAMP, 0.9));
      // 保罗从路那头走进来，没有台子，也没有花哨的话
      house(40, H + 8, 54, 40, 0.7); house(-50, H + 10, 60, 48, 0.7);
      const w = ramp(s, 0.6, 5.6), x = lerp(-10, 136, w); feet(-60, 136, H + 32, (x + 60) / 196, 0.75, PAUL); light(x, H + 22 - Math.abs(Math.sin(now * 5)) * 1.6 * (w < 1 ? 1 : 0), 7.5, PAUL, 1);
    },
    only({ s, now }) {
      sky(0.7); const H = 220; hills(H - 6, L, R, 0.5); ground(H - 4);
      // 别的都卷起来放下；只留一样
      const S = [[58, 92], [342, 92], [40, 166], [360, 166], [-70, 110], [470, 110], [-190, 140], [590, 140]];
      S.forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 0.3, 2.2 + n * 0.3), fy = H + 10 + (n % 2) * 9; if (k < 0.99) scroll(x, lerp(y, fy - 8, k), 74, 54 * lerp(1, 0.3, k), { open: 1 - k * 0.8, a: 1 - k }); roll(x, lerp(y, fy, k), 58, 5.5, 0.62 * k); });
      cross(200, H + 6, 158, { lit: ramp(s, 1.6, 4.6), now }); light(128, H + 14, 8, PAUL, 1);
    },
    weak({ s, now, p }) {
      const P = p.power; sky(0.5 + 0.4 * P); const H = 222;
      // 夜里又高又黑的街，他只是小小的一点，一直在抖
      const W = [[-330, 130, 120], [-190, 120, 138], [-60, 112, 120], [52, 96, 146], [348, 96, 140], [462, 118, 126], [590, 122, 140], [722, 124, 120]];
      W.forEach(([x, w, h], n) => { g.beginPath(); g.rect(x - w / 2, H - h, w, h + 4); fill('#121b36'); ink(PALE, 0.7, 1.1); g.beginPath(); g.rect(x - w / 2 - 3, H - h - 6, w + 6, 6); fill('#1c2a50'); ink(PALE, 0.7, 1); for (let y = 9; y < h; y += 9) seg(x - w / 2 + 2, H - h + y, x + w / 2 - 2, H - h + y, PALE, 0.09, 0.5); g.beginPath(); g.rect(x - 9, H - 38, 18, 40); fill('#070b18'); ink(BRONZE, 0.6, 1.1); for (let m = 0; m < 2; m++) { const wx = x - w * 0.3 + m * w * 0.42, wy = H - h + 26, on = P * cl(s * 0.7 - m * 0.4 - (n % 3) * 0.2); g.beginPath(); g.rect(wx, wy, 14, 17); fill(on > 0.02 ? `rgba(255,214,140,${0.1 + 0.9 * on})` : '#070b18'); ink(PALE, 0.6, 0.9); if (on > 0.1) haze(wx + 7, wy + 9, 34, 0.6 * on); } });
      ground(H, 0.7); const j = 1 - P, sx = (Math.sin(now * 23) * 1.9 + Math.sin(now * 37) * 1.2) * j, x = 200 + sx - (P > 0 ? 0 : (1 - ramp(s, 0.2, 4.4)) * 74), y = 206 + Math.sin(now * 29) * 1.2 * j;
      if (P > 0.01) { haze(200, 150, 220, 0.75 * P); for (let n = 0; n < 34; n++) { const t = (now * 0.24 + n * 0.381) % 1; ell(200 + Math.sin(n * 3.1) * 118 + Math.sin(t * 4 + n) * 6, lerp(4, 214, t), 2, 2); fill(`rgba(255,226,158,${P * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 4; n++) { const t = (now * 0.26 + n / 4) % 1; ell(200, 216, 16 + t * 170, 4 + t * 24); ink(GOLD, 0.95 * P * (1 - t), 1.5); } }
      // 抖出来的重影
      for (const [d, a] of [[-6, 0.4], [6, 0.4], [-11, 0.2], [11, 0.2]]) light(x + d, y + Math.sin(now * 31 + d) * 1.5, 4.6, PAUL, a * j); light(x, y, 5.5 + 2 * P, PAUL, 1);
      const k = ramp(s, 1.4, 4) * P; [[118, 236], [146, 246], [254, 246], [284, 237], [172, 240], [230, 238]].forEach(([a, b]) => { light(a, b, 4.6, LAMP, 0.5 * (1 - P) + (1 - k) * P); light(a, b, 5.4, GOLD, k); });
    },
    stand({ s, now }) {
      sky(0.8); const H = 222; hills(H - 6, L, R, 0.6); ground(H - 4);
      // 左边站在一摞书卷上，摞子散了；右边站在金色的磐石上，稳稳的
      const f = ramp(s, 1.8, 4.2), q = seeded(5);
      for (let n = 0; n < 9; n++) { const col = n % 3 - 1, row = Math.floor(n / 3), d = q() - 0.5, x0 = 96 + col * 32 + (row % 2) * 7, y0 = H - 2 - row * 12; at(lerp(x0, 96 + (col * 1.25 + d * 0.9) * 56, f), lerp(y0, H + 8 + d * 18, f), f * d * 1.8 + (1 - f) * Math.sin(now * 6 + n) * 0.03 * cl(s), () => roll(0, 0, 32, 5.5)); }
      [[72, 0], [96, 1], [120, 2]].forEach(([x, n]) => light(lerp(x, x + (n - 1) * 22, f), lerp(H - 42, H + 24 + n * 3, f) + Math.sin(now * 9 + n) * 1.2 * (1 - f), 6, LAMP, 1 - 0.45 * f));
      haze(300, H - 34, 130, 0.75); poly([[236, H + 8], [244, H - 26], [262, H - 40], [332, H - 42], [352, H - 28], [362, H + 8]], '#6b5630', GOLD, 1, 1.8); path([[262, H - 40], [276, H - 16], [268, H + 8]]); ink(GOLD, 0.6, 1); path([[276, H - 16], [352, H - 28]]); ink(GOLD, 0.6, 1); path([[318, H - 22], [326, H + 8]]); ink(GOLD, 0.5, 1);
      [[276, 0], [298, 1], [320, 2]].forEach(([x]) => light(x, H - 49, 6.4, LAMP, 1));
    },
    thrones({ s, now }) {
      sky(0.6); const H = 216; hills(H - 8, L, R, 0.4); for (const x of [-300, -190, 590, 700]) column(x, H, 26, 150, 0.7); ground(H - 4);
      // 有冠的宝座，从底下一点点碎成沙
      [[84, 0.5, 0.9], [200, 0, 1.15], [316, 1, 0.9], [-70, 0.8, 0.8], [470, 0.3, 0.8]].forEach(([x, d, z], n) => {
        const k = ramp(s, 1 + d, 5 + d) * 0.86, y = H + 12, sink = 60 * k;
        at(x, y + sink * z, 0, () => {
          g.save(); g.scale(z, z); g.beginPath(); g.rect(-70, -300, 140, 300 - sink); g.clip(); g.rotate((n % 2 ? 0.1 : -0.1) * k);
          poly([[-26, -34], [-26, -104], [-14, -116], [14, -116], [26, -104], [26, -34]], '#2a2850', KING, 0.95, 1.5); poly([[-34, 0], [-34, -40], [34, -40], [34, 0]], '#322f5c', KING, 0.95, 1.5); poly([[-42, 0], [-42, -8], [42, -8], [42, 0]], '#2a2850', KING, 0.9, 1.2); for (const e of [-1, 1]) { poly([[e * 34, -40], [e * 34, -58], [e * 25, -58], [e * 25, -40]], '#322f5c', KING, 0.95, 1.2); seg(e * 16, -104, e * 16, -44, KING, 0.4, 0.8); }
          if (k > 0.05) { path([[-20, -104], [-8, -80], [-18, -62], [-4, -40], [-12, -16]]); ink('8,12,26', cl(k * 3), 3); path([[18, -110], [10, -76], [22, -52], [8, -22]]); ink('8,12,26', cl(k * 3 - 0.4), 3); }
          light(0, -58, 9, KING, 1 - 0.75 * k); crown(0, -70, 1 - 0.5 * k); g.restore();
        });
        if (k > 0.02) { g.beginPath(); g.ellipse(x, y + 4, 58 * z * cl(k * 1.3), 15 * z * k, 0, Math.PI, TAU); fill('#3c3866'); ink(KING, 0.7 * k, 1); for (let m = 0; m < 26; m++) { const t = (now * 0.5 + m * 0.137) % 1, ex = Math.sin(m * 5.3 + n) * 44 * z; ell(x + ex * (0.6 + t * 0.6), y - (1 - t) * 34 * z, 1.7, 1.3); fill(`rgba(${KING},${0.8 * cl(k * 4) * t})`); } }
      });
    },
    hidden({ s, now }) {
      sky(0.8); const H = 92; hills(H + 2, L, R, 0.7);
      // 地面上的人走来走去；一层层土底下，封着口的罐子里有金光
      const lay = (n, x) => H + n * 25 + Math.sin(x * 0.013 + n * 1.7) * 6 + Math.sin(x * 0.031 + n) * 2.5;
      ['#19254a', '#162042', '#131b39', '#101732', '#0d132b', '#0b1024', '#090d1e'].forEach((c, n) => { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, n ? lay(n, x) : H]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(PALE, n ? 0.42 - n * 0.03 : 0.8, n ? 0.9 : 1.3); });
      const q = seeded(71); for (let n = 0; n < 70; n++) { const x = L + q() * (R - L), y = H + 12 + q() * 150, a = 2 + q() * 5, b = 1.4 + q() * 2.6, r = q(); if (Math.hypot(x - 200, y - 206) < 48) continue; ell(x, y, a, b, r); ink(PALE, 0.28, 0.8); }
      const k = ramp(s, 1.2, 4); haze(200, 212, 110, 0.35 + 0.6 * k); jar(200, 244, 62, 1); haze(200, 216, 30, 0.9 * k); ell(200, 181, 12, 4.5); fill(WOOD); ink(CLAY, 1, 1.5); seg(188, 186, 212, 186, CLAY, 0.9, 1.8);
      for (let n = 0; n < 12; n++) { const t = n / 12 * TAU + 0.2, a = k * (0.6 + 0.4 * Math.sin(now * 2 + n)); seg(200 + Math.cos(t) * 40, 214 + Math.sin(t) * 40, 200 + Math.cos(t) * 52, 214 + Math.sin(t) * 52, GOLD, 0.8 * a, 1.2); }
      house(66, H, 40, 30, 0.8); house(330, H, 46, 34, 0.8); house(-120, H, 50, 34, 0.8); house(520, H, 50, 36, 0.8);
      for (let n = 0; n < 9; n++) { const w = R - L, x = L + (((n * 143 + now * (n % 2 ? 7 : -6)) % w) + w) % w; light(x, H - 6, 4.6, LAMP, 0.95); }
    },
    before({ s, now }) {
      // 世界还没有的时候：没有山，没有地，没有星；只有金光。后来星星、地、人才一样样有了，那条金线早就画好了
      g.fillStyle = '#04060f'; g.fillRect(L, -400, R - L, 1100); const st = ramp(s, 2.6, 5), gd = ramp(s, 3.6, 5.6), H = 224; fade(gd, () => sky(0.4));
      for (const [a, r, z] of STAR) { const x = 92 + Math.cos(a + now * 0.012) * r * (0.5 + 0.5 * st), y = 78 + Math.sin(a + now * 0.012) * r * (0.5 + 0.5 * st); if (Math.hypot(x - 92, y - 78) < 36) continue; ell(x, y, z, z); fill(`rgba(214,224,248,${0.8 * st})`); }
      fade(gd, () => { hills(H - 6, L, R, 0.7); ground(H - 4); });
      haze(92, 78, 170, 0.85); rays(92, 78, 26, 54, now, 0.9); light(92, 78, 15, GOLD, 1);
      const k = ramp(s, 0.6, 3), pts = []; for (let m = 0; m <= 40 * k; m++) { const t = m / 40; pts.push([lerp(104, 306, t), 84 + 142 * t + Math.sin(t * TAU) * 24]); } if (pts.length > 1) { path(pts); ink(GOLD, 0.25, 6); path(pts); ink(GOLD, 1, 1.8); const [x, y] = pts.at(-1); if (k < 1) light(x, y, 3.4, GOLD, 1); }
      const c = ramp(s, 5, 7); haze(306, 228, 70, 0.7 * c); [[306, 228], [284, 236], [328, 236], [268, 226], [346, 225], [306, 246]].forEach(([x, y]) => { light(x, y, 5, LAMP, gd * (1 - c)); light(x, y, 6, GOLD, c); });
    },
    rulers({ s, now }) {
      sky(0.55); const H = 214; hills(H - 6, L, R, 0.6); ground(H - 4);
      g.beginPath(); g.moveTo(70, H); g.quadraticCurveTo(150, H - 46, 206, H - 44); g.quadraticCurveTo(270, H - 42, 336, H); g.closePath(); fill('#182445'); ink(PALE, 0.8, 1.2);
      cross(202, H - 38, 140, { lit: ramp(s, 1.8, 5) * 0.85, now });
      // 掌权的人就在跟前，却一个个往外走开，没有一个认出来
      const w = ramp(s, 1, 5.5); [[96, 226, -1], [62, 240, -1], [134, 244, -1], [276, 244, 1], [312, 226, 1], [346, 241, 1], [-40, 232, -1], [450, 232, 1]].forEach(([x, y, e]) => { const X = x + e * 26 * w; feet(x, X, y + 12, w, 0.8, KING); light(X, y, 8, KING, 1); crown(X, y - 11); });
    },
    door({ s, now, p }) {
      const O = p.open, H = 224; sky(0.7); hills(H - 6, L, R, 0.5); ground(H - 4);
      // 一扇关着的大门，光从门缝里漏出来：里面预备了什么，没有人见过
      if (O > 0.01) { haze(200, 140, 250, 0.9 * O); const q = g.createLinearGradient(0, H - 4, 0, H + 60); q.addColorStop(0, `rgba(255,222,150,${0.75 * O})`); q.addColorStop(1, 'rgba(255,222,150,0)'); path([[156, H - 4], [244, H - 4], [200 + 150 * O, H + 60], [200 - 150 * O, H + 60]]); g.closePath(); g.fillStyle = q; g.fill(); }
      for (const x of [92, 308]) { g.beginPath(); g.rect(x - 52, 62, 104, H - 62); fill('#16213f'); ink(PALE, 0.7, 1.2); for (let y = 0; y < 10; y++) { seg(x - 52, 62 + y * 16, x + 52, 62 + y * 16, PALE, 0.28, 0.7); for (let m = 0; m < 4; m++) seg(x - 38 + m * 28 + (y % 2) * 12, 62 + y * 16, x - 38 + m * 28 + (y % 2) * 12, Math.min(H, 78 + y * 16), PALE, 0.22, 0.6); } }
      for (const [x0, x1] of [[L, 40], [360, R]]) { g.beginPath(); g.rect(x0, 92, x1 - x0, H - 92); fill('#131d39'); ink(PALE, 0.5, 1); for (let y = 0; y < 8; y++) seg(x0, 92 + y * 16, x1, 92 + y * 16, PALE, 0.18, 0.6); }
      g.beginPath(); g.rect(144, 44, 112, 22); fill('#22315a'); ink(LAMP, 0.95, 1.5); g.beginPath(); g.rect(150, 66, 100, H - 70); fill(`rgb(${Math.round(lerp(20, 255, O))},${Math.round(lerp(16, 226, O))},${Math.round(lerp(14, 160, O))})`); ink(LAMP, 0.95, 1.5);
      const lw = 48 * (1 - 0.82 * O); for (const e of [-1, 1]) { const x0 = 200 + e * 49; poly([[x0, 68], [x0 - e * lw, 68 + 12 * O], [x0 - e * lw, H - 5 + 9 * O], [x0, H - 5]], '#4a3428', BRONZE, 1, 1.5); for (const t of [0.33, 0.66]) seg(x0 - e * lw * t, 68 + 12 * O * t, x0 - e * lw * t, H - 5 + 9 * O * t, BRONZE, 0.5, 0.8); for (const y of [96, 190]) seg(x0, y, x0 - e * lw, y + 4 * O, BRONZE, 0.95, 2.4); ring(x0 - e * lw * 0.8, 146, 5 * (1 - 0.5 * O), CLAY, 0.95, 1.5); }
      const f = (0.75 + 0.25 * Math.sin(now * 2)) * (1 - O) * ramp(s + O * 9, 0.3, 2); seg(200, 70, 200, H - 6, GOLD, f, 2.4); seg(152, H - 5, 248, H - 5, GOLD, f, 2.6); seg(152, 67, 248, 67, GOLD, f, 1.8); haze(200, 150, 90, 0.55 * f); haze(200, H, 70, 0.6 * f);
      const w = O * ramp(s, 1, 4); [[150, 246], [176, 252], [226, 252], [252, 246], [122, 238], [282, 238], [96, 248], [308, 248], [-40, 244], [450, 244]].forEach(([x0, y]) => { const x = x0 + (O > 0 ? 0 : (1 - ramp(s, 0.4, 4.6)) * (x0 < 200 ? -70 : 70)); light(x, y, 5, LAMP, 1 - w); light(x, y, 6, GOLD, w); });
    },
    deep({ s, now }) {
      sky(1); const H = 62; hills(H, L, R, 0.7); moon(330, 18, 0.9);
      const q = g.createLinearGradient(0, H, 0, 280); q.addColorStop(0, '#1d3460'); q.addColorStop(0.5, '#0e1b38'); q.addColorStop(1, '#050812'); g.fillStyle = q; g.fillRect(L, H, R - L, 600);
      for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, H + n * 6 + Math.sin(x * 0.04 + now + n) * 2]); path(pts); ink(LAMP, 0.7 - n * 0.16, 1); }
      // 一点光往水的最深处去，照到哪里，哪里的礁石和贝壳才看得见
      const k = ramp(s, 0.5, 5.8), x = 200 + Math.sin(k * 7) * 26 * (1 - k * 0.6), y = lerp(H + 2, 206, k); haze(x, y, 118, 0.85);
      const see = (a, b) => cl(1.35 - Math.hypot(a - x, b - y) / 120) * 0.92 + 0.08;
      for (const [a, h, w] of [[34, 92, 26], [84, 58, 22], [128, 34, 18], [268, 40, 20], [318, 74, 26], [372, 106, 30], [-60, 110, 34], [-150, 80, 30], [460, 90, 32], [560, 120, 36]]) { const v = see(a, 236 - h * 0.6); poly([[a - w, 260], [a - w * 0.6, 236 - h * 0.6], [a - w * 0.16, 240 - h], [a + w * 0.3, 236 - h * 0.7], [a + w, 260]], '#15233f', LAMP, v, 1.3); for (let m = 0; m < 4; m++) seg(a - w * 0.1 + m * 4, 244 - h * 0.7, a + m * 6, 256, LAMP, 0.35 * v, 0.8); }
      { const pts = []; for (let a = L; a <= R; a += 12) pts.push([a, 244 + Math.sin(a * 0.05) * 4]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#0a1122'); path(pts); ink(LAMP, 0.4, 1.1); }
      for (const [a, b, z] of [[160, 243, 9], [236, 246, 11], [208, 252, 8], [104, 248, 8], [300, 250, 9]]) { const v = see(a, b); g.beginPath(); g.moveTo(a - z, b); g.arc(a, b, z, Math.PI, TAU); g.closePath(); fill('#5a4636'); ink(CLAY, v, 1.2); for (let m = -2; m < 3; m++) seg(a, b, a + m * z * 0.36, b - z * (0.92 - Math.abs(m) * 0.14), CLAY, 0.7 * v, 0.8); }
      for (let n = 0; n < 16; n++) { const t = (now * 0.2 + n / 16) % 1; ell(x + Math.sin(n * 2.7 + t * 5) * 9, lerp(y - 6, H + 6, t * k), 1.4 + (n % 3) * 0.6, 1.4 + (n % 3) * 0.6); ink(LAMP, 0.7 * (1 - t), 0.8); }
      light(x, y, 8.5, GOLD, 1);
    },
    inside({ s, now }) {
      sky(0.9); const H = 222; hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 1.6, 4.4);
      // 一间关着门窗的屋子。外面的人只看得见墙；里面的那一点光，屋里有什么都照得见
      house(-90, H + 6, 74, 54, 0.3); house(500, H + 6, 80, 58, 0.3);
      g.beginPath(); g.rect(94, 78, 212, H - 74); fill('#18244a'); ink(LAMP, 0.95, 1.7); g.beginPath(); g.rect(88, 68, 224, 11); fill('#25345e'); ink(LAMP, 0.95, 1.4);
      fade(1 - k, () => { for (let y = 0; y < 9; y++) { seg(94, 94 + y * 16, 306, 94 + y * 16, PALE, 0.3, 0.7); for (let m = 0; m < 7; m++) seg(108 + m * 30 + (y % 2) * 15, 78 + y * 16, 108 + m * 30 + (y % 2) * 15, 94 + y * 16, PALE, 0.22, 0.6); } poly([[180, H + 3], [180, 156], [220, 156], [220, H + 3]], WOOD, BRONZE, 1, 1.5); seg(193, 158, 193, H + 2, BRONZE, 0.5, 0.8); seg(207, 158, 207, H + 2, BRONZE, 0.5, 0.8); for (const x of [124, 256]) { poly([[x, 128], [x, 104], [x + 22, 104], [x + 22, 128]], WOOD, BRONZE, 1, 1.3); seg(x + 11, 104, x + 11, 128, BRONZE, 0.8, 0.9); } });
      fade(k, () => { g.beginPath(); g.rect(102, 86, 196, H - 88); fill('#0e1630'); ink(LAMP, 0.6, 1); haze(200, 150, 112, 0.85, FAIR); poly([[104, 152], [104, 147], [150, 147], [150, 152]], WOOD, CLAY, 1, 1.2); jar(116, 147, 22); jar(134, 147, 17); poly([[232, 188], [232, 182], [292, 182], [292, 188]], WOOD, CLAY, 1, 1.3); for (const x of [238, 286]) seg(x, 188, x, H - 4, CLAY, 1, 2); roll(262, 176, 38, 5); bale(130, H - 3, 38, 26); seg(236, 112, 292, 112, CLAY, 0.95, 1.5); path([[244, 112], [244, 142], [280, 139], [280, 112]]); g.closePath(); fill('#3c4670'); ink(LAMP, 0.9, 1.1); seg(256, 112, 256, 140, LAMP, 0.4, 0.8); seg(268, 112, 268, 140, LAMP, 0.4, 0.8); });
      light(200, 158 + Math.sin(now * 1.4) * 1.5, lerp(3, 10, k), FAIR, k);
      [[40, 234], [62, 246], [338, 246], [362, 234], [22, 250], [384, 250]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 0.85));
    },
    gifts({ s, now }) {
      sky(0.8); const H = 218; hills(H - 6, L, R, 0.6); ground(H - 4);
      // 身边本来就摆着的东西，在黑里看不见；光来了，才知道给了什么
      const X = [54, 126, 200, 274, 346, -40, 440, -130, 530], see = (n) => ramp(s, 1.6 + (n % 5) * 0.7, 3 + (n % 5) * 0.7);
      X.forEach((x, n) => {
        const k = see(n), dn = ramp(s, 0.4 + (n % 5) * 0.7, 2 + (n % 5) * 0.7), y = H + 24; haze(x, y - 14, 58, 0.75 * k);
        fade(0.14 + 0.86 * k, () => {
          const m = n % 5;
          if (m === 0) for (const [a, b] of [[-11, 0], [11, 0], [0, -9]]) { ell(x + a, y + b - 4, 11, 6.5); fill('#6d4a2c'); ink(CLAY, 1, 1.3); for (const d of [-4, 0, 4]) seg(x + a + d - 1, y + b - 8, x + a + d + 1.5, y + b - 3, CLAY, 0.9, 0.9); }
          if (m === 1) jar(x, y, 40, 1);
          if (m === 2) lamp(x, y, 0.95, now, k);
          if (m === 3) { seg(x, y - 34, x + 3, y - 41, '150,176,112', 1, 2); for (const [a, b] of [[-9, -30], [0, -30], [9, -30], [-5, -22], [5, -22], [0, -14], [-9.5, -21], [9.5, -21], [0, -6]]) { ell(x + a, y + b, 5, 5); fill('#5a4584'); ink('206,184,244', 1, 1); } }
          if (m === 4) { ell(x, y - 5, 27, 7); fill('#33416e'); ink(LAMP, 1, 1.3); for (const [dx, dy, e] of [[-2, -10, 1], [3, -17, -1]]) at(x + dx, y + dy, 0, () => { g.scale(e, 1); poly([[14, 0], [23, -6], [21, 0], [23, 6]], '#5a7aa0', LAMP, 1, 1.1); g.beginPath(); g.moveTo(-19, 0); g.quadraticCurveTo(-3, -10, 15, 0); g.quadraticCurveTo(-3, 10, -19, 0); fill('#5a7aa0'); ink(LAMP, 1, 1.3); for (const q of [-6, 0, 6]) { g.beginPath(); g.arc(q - 3, 0, 4, -1, 1); ink(LAMP, 0.7, 0.8); } }); } // 一盘鱼
        });
        const py = 168; light(x, py, 6, LAMP, 1); const gy = lerp(24, py, dn); if (dn > 0 && dn < 1) { light(x, gy, 4, GOLD, 1); for (let m = 1; m < 6; m++) { ell(x + Math.sin(m) * 1.5, gy - m * 7, 1.8 - m * 0.22, 1.8 - m * 0.22); fill(`rgba(255,226,158,${0.8 - m * 0.13})`); } } light(x, py, 7, GOLD, ramp(dn, 0.9, 1));
      });
    },
    words({ s, now }) {
      sky(0.8); const H = 220; hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.4, 3.6);
      // 从上面领受的话，变成一句句金色的话，再到听的人心里
      haze(84, 24, 110, 0.7); for (let n = 0; n < 12; n++) { const t = (now * 0.3 + n / 12) % 1; ell(84 + Math.sin(n * 2 + t * 4) * 5, lerp(16, 186, t), 2, 2); fill(`rgba(255,226,158,${Math.sin(Math.PI * t)})`); }
      light(84, 204, 10, PAUL, 1); const Y = 204;
      [[268, 206], [306, 220], [338, 204], [288, 240], [372, 222], [340, 244], [450, 214], [490, 236], [560, 220]].forEach(([x, y], n) => { const top = 46 + (n % 6) * 20, pts = []; for (let m = 0; m <= 46 * k; m++) { const t = m / 46; pts.push([lerp(98, x, t), lerp(Y - 6, y - 8, t) - Math.sin(Math.PI * t) * (Y - 40 - top) * 0.8 + Math.sin(t * 24 - now * 3 + n) * 3.4 * Math.sin(Math.PI * t)]); } if (pts.length > 1) { path(pts); ink(GOLD, 0.16, 5); path(pts); ink(GOLD, 0.95, 1.5); } const c = ramp(s, 3 + n * 0.12, 4.6 + n * 0.12); light(x, y, 6.4, LAMP, 1 - c); light(x, y, 6.8, GOLD, c); });
    },
    read({ s, now, p }) {
      const k = p.lit; sky(0.7); const H = 226; hills(H + 2, L, R, 0.4); ground(H);
      // 同一卷书：黑里看是一片空白；有了那点光，一行行金色的字就显出来
      const x = 206, y = 126, w = 214, h = 142; haze(x, y, 210, 0.85 * k);
      scroll(x, y, w, h, { write: -1 });
      if (k > 0.01) { const q = seeded(29); for (let n = 0; n < 11; n++) { let a = 0; while (a < 1) { const b = 0.03 + q() * 0.07, t = q(), x0 = x - w / 2 + 26 + a * (w - 52), x1 = x - w / 2 + 26 + Math.min(1, a + b) * (w - 52), yy = y - h / 2 + 15 + n * 11.4, on = cl(k * 3.2 - Math.hypot(x0 - 116, yy - 126) / 80); if (on > 0) { path([[x0, yy + 2], [lerp(x0, x1, 0.35), yy - 2.4 * t - 0.6], [lerp(x0, x1, 0.65), yy + 2.2 * t], [x1, yy - 1]]); ink(GOLD, on, 1.4); } a += b + 0.025; } } }
      // 看不懂的人看了看，转身走开；另一个人心里有光，走到跟前读
      const away = ramp(s, 2.4, 5.4); if (k < 0.5) { feet(66, 22, H + 18, away, 0.8 * (1 - 2 * k)); }
      light(lerp(66, k > 0 ? 22 : lerp(66, 22, away), 1), H + 8, 8, LAMP, k > 0 ? 0.35 : 1);
      light(lerp(130, 72, k), lerp(H + 20, 176, k), 10, GOLD, k);
      if (k > 0.5) for (let n = 0; n < 8; n++) { const t = (now * 0.35 + n / 8) % 1; ell(lerp(82, 112, t), lerp(170, 120 + (n % 4) * 14, t), 1.6, 1.6); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }
      jar(368, H + 14, 34, 0.8); jar(-70, H + 12, 60, 0.7); jar(-112, H + 16, 40, 0.7); jar(480, H + 14, 56, 0.7);
    },
    mind({ s, now, p }) {
      const k = p.have; sky(1); const H = 226; hills(H - 30, L, R, 1); ground(H - 4);
      // 天那么大的一团光；山顶上那一点人，够不着
      haze(200, 24, 260, 0.95); rays(200, 24, 36, 92, now, 0.9, GOLD, 40); light(200, 24, 24, GOLD, 1);
      poly([[104, H], [150, H - 54], [168, H - 50], [198, H - 86], [226, H - 58], [244, H - 62], [298, H]], '#1a2748', LAMP, 0.95, 1.5); for (let n = 0; n < 9; n++) seg(200 + n * 7, H - 74 + n * 7, 208 + n * 9, H - 54 + n * 6, PALE, 0.34, 0.8);
      const y0 = H - 94, up = Math.max(0, Math.sin(now * 2.2)) * 9 * (1 - k) * cl(s); { const c = k > 0 ? 1 : ramp(s, 0.3, 4.6), t = c * 4, V = [[112, H - 12], [146, H - 60], [170, H - 57], [186, H - 78], [198, y0]], i = Math.min(3, Math.floor(t)); light(lerp(V[i][0], V[i + 1][0], t - i), lerp(V[i][1], V[i + 1][1], t - i) - (c > 0.99 ? up : 0), 5.5, LAMP, 1 - k); } light(198, y0, 6, GOLD, k);
      // 够不着的那一位，自己把光给了每一个人
      const c = k * ramp(s, 0.6, 3.6); FOLK.forEach(([x, y, t], n) => { light(x, y + 4, 4.6 + t, LAMP, 0.9 * (1 - c)); if (c > 0.01) { light(x, y + 4, (5 + t) * (1 + 0.1 * Math.sin(now * 2)), GOLD, c); for (let m = 0; m < 2; m++) { const q = (now * 0.2 + m / 2 + n * 0.19) % 1; ell(lerp(200, x, q), lerp(40, y, q), 1.6, 1.6); fill(`rgba(255,226,158,${0.8 * c * Math.sin(Math.PI * q)})`); } } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
