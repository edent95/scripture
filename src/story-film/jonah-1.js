// 《约拿书》第 1 章故事版的画面：夜空、金线，不画人、不写字。
// 约拿 = 一点金光；水手 = 几点蓝白的光。西在左、东在右。经文没写的不画：没有雨、没有闪电；大鱼在第 2 章才出现。
// 一刻（beat）= 正文的一段。at 是那一段里的几个字（构建时核对）；set 是哪个布景；p 是这一刻要变到的样子，
// 同一个布景里从上一刻的样子慢慢变过去；只演一次的动作用 s（这一刻演了几秒，到 dur 为止）。画板 400×300。
import { GOLD, L, LAMP, PALE, R, STARS, TAU, cl, lerp, ramp, makeFilm } from './kit.js';

export const BEATS = [
  { at: '的话传给了', set: 'land', dur: 3, p: { gold: 205, city: 0, cam: 0 }, voice: 1 },
  { at: '到尼尼微那座大城去', set: 'land', dur: 4, p: { gold: 205, city: 1, cam: 90 }, rise: 1 },
  { at: '却是要逃', set: 'land', dur: 4.5, p: { gold: 60, city: 0.55, cam: -104 }, flee: 1 },
  { at: '他下到约帕港', set: 'port', dur: 3.5, p: { gold: 308, ship: 150, lit: 1 } },
  { at: '他付了船钱', set: 'port', dur: 6, p: { gold: 308, ship: 150, lit: 1 }, board: 1 },

  { at: '向海上扔下一阵大风', set: 'voyage', dur: 4, p: { storm: 0.42, clear: 0.55, x: 200, land: 0, gold: 0 }, gust: 1 },
  { at: '海里起了大风暴', set: 'voyage', dur: 3.5, p: { storm: 1.15, clear: 0.05, x: 200, land: 0, gold: 0 }, gust: 0.9 },
  { at: '各人向自己的神呼求', set: 'voyage', dur: 4.5, p: { storm: 0.8, clear: 0.1, x: 200, land: 0, gold: 0 }, pray: 'apart', gust: 0.5 },
  { at: '他们把船上的东西扔进海里', set: 'voyage', dur: 4.5, p: { storm: 0.85, clear: 0.1, x: 200, land: 0, gold: 0 }, cargo: 1, gust: 0.5 },
  { at: '却下到船舱最里面', set: 'hold', dur: 4, p: { awake: 0, lamp: 0 }, enter: 1 },

  { at: '你怎么睡着了', set: 'hold', dur: 4, p: { awake: 1, lamp: 1 } },
  { at: '来，我们抽签', set: 'lots', dur: 3.5, p: { pick: 0, ask: 0 }, cast: 1 },
  { at: '他们就抽签', set: 'lots', dur: 3.5, p: { pick: 1, ask: 0 } },
  { at: '你做什么工作', set: 'lots', dur: 6, p: { pick: 1, ask: 1 }, ask: 1 },

  { at: '那位创造海和旱地的天上的上帝', set: 'voyage', dur: 6, p: { storm: 0.7, clear: 0.5, x: 170, land: 0.7, gold: 1, crew: 1 }, made: 1 },
  { at: '那些人就大大地害怕', set: 'voyage', dur: 3, p: { storm: 0.8, clear: 0.15, x: 190, land: 0, gold: 1, crew: 1, shy: 1 }, gust: 0.4 },
  { at: '我们该对你怎么做', set: 'voyage', dur: 3.5, p: { storm: 1.08, clear: 0.05, x: 200, land: 0, gold: 1, crew: 1, shy: 0.6 }, gust: 0.8 },
  { at: '把我抬起来，扔进海里', set: 'voyage', dur: 3.5, p: { storm: 1, clear: 0.05, x: 200, land: 0, gold: 1, crew: 1, shy: 0.6, edge: 1 }, gust: 0.5 },

  { at: '要把船划回旱地', set: 'voyage', dur: 4.5, p: { storm: 0.92, clear: 0.1, x: 235, land: 1, gold: 1, oars: 1 }, gust: 0.4 },
  { at: '却不能。', set: 'voyage', dur: 4, p: { storm: 1.3, clear: 0, x: 130, land: 0.3, gold: 1, oars: 1 }, gust: 1 },
  { at: '他们就向', set: 'voyage', dur: 5, p: { storm: 1, clear: 0.15, x: 200, land: 0, gold: 1 }, pray: 'one', gust: 0.4 },

  { at: '抬起来，扔进海里。', set: 'voyage', dur: 4.5, p: { storm: 0.95, clear: 0.1, x: 200, land: 0, gold: 0, edge: 1 }, thrown: 1, gust: 0.3 },
  { at: '海的怒涛就停了', set: 'voyage', dur: 4, p: { storm: 0, clear: 1, x: 200, land: 0, gold: 0 } },
  { at: '献祭，又许了愿', set: 'fire', dur: 4, p: { fire: 1 } },
];
const START = { land: { gold: 205, city: 0, cam: 0 }, port: { gold: 372, ship: 150, lit: 0 }, voyage: { storm: 0.05, clear: 1, x: 200, land: 0, gold: 0, crew: 0, shy: 0, edge: 0, oars: 0 }, hold: { awake: 0, lamp: 0 }, lots: { pick: 0, ask: 0 }, fire: { fire: 0 } };

const sets = ({ g, at, bale, clouds, coil, ell, fill, foam, hills, ink, jar, jonah, light, moon, palm, path, ring, sea, seg, ship, sky, water, wind, city }) => ({
  land({ s, now, p, B }) {
    sky(1); g.save(); g.translate(-p.cam, 0);
    const gy = 192;
    hills(gy, L - 200, R + 300);
    // 声音：一圈圈从上面落下来，不画来源
    if (B.voice || B.rise) for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(205, 40, 20 + t * 135, Math.PI * 0.2, Math.PI * 0.8); ink(GOLD, 0.6 * Math.sin(Math.PI * t) * (B.voice ? 1 : 0.5), 1.1); }
    // 尼尼微：在东边，城墙和塔
    if (p.city > 0.01) at(385, gy, 0, () => { g.globalAlpha = cl(p.city * 1.2); g.scale(0.75 + 0.25 * p.city, 0.75 + 0.25 * p.city); city({ rise: B.rise ? s : 0 }); g.globalAlpha = 1; });
    g.beginPath(); g.rect(L - 200, gy, R - L + 400, 500); fill('#0e1730');
    for (let n = 0; n < 9; n++) seg(L - 200, gy + n * (6 + n), R + 200, gy + n * (6 + n), PALE, n ? 0.16 : 0.75, n ? 0.6 : 1.1);
    // 近处的地：一条路、石头、草
    for (const d of [0, 15]) { g.beginPath(); g.moveTo(L - 200, 203 + d); for (let x = L - 200; x < R + 200; x += 20) g.lineTo(x, 203 + d + Math.sin(x * 0.03 + d) * 1.6); ink(GOLD, 0.3, 0.8); }
    for (let n = 0; n < 60; n++) { const x = L - 60 + n * 23 + ((n * 37) % 17), y = 226 + ((n * 53) % 41), q = 2 + (n % 4); if (n % 3) { for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x + d, y); g.quadraticCurveTo(x + d * 2, y - q * 1.6, x + d * 4 + Math.sin(now + n), y - q * 2.4); ink(PALE, 0.42, 0.7); } } else { ell(x, y, q * 1.5, q * 0.8, 0, Math.PI, TAU); ink(PALE, 0.55, 0.8); seg(x - q * 1.5, y, x + q * 1.9, y, PALE, 0.35, 0.6); } }
    palm(20, 197, 44, 0.8); palm(36, 198, 31, 0.6); palm(-150, 198, 40, 0.75);
    // 逃：脚印朝西去，和城的方向相反
    if (B.flee) { for (let x = 200, n = 0; x > p.gold + 8; x -= 11, n++) { g.beginPath(); g.ellipse(x, 208 + (n % 2) * 6, 3, 1.6, 0.1, 0, TAU); fill(`rgba(${GOLD},${lerp(0.35, 0.9, (200 - x) / 150)})`); } }
    jonah(p.gold, 187); g.restore();
  },
  port({ s, now, p, B }) {
    const go = B.board ? ramp(s, 3, 6) : 0, on = B.board ? ramp(s, 0.9, 2.6) : 0;
    sky(1);
    // 西沉的月：船要去的那一边
    moon(38, 58, 1);
    hills(184, -60, 230, 0.8);
    const x = p.ship - go * 78; water(0, 1, 0.07, 184);
    // 远处泊着的两条小船
    for (const [bx, k] of [[-70, 0.4], [226, 0.34]]) at(bx, 186 + Math.sin(now * 0.8 + bx) * 0.8, 0, () => { g.globalAlpha = 0.6; g.scale(k, k); ship({ sail: 0 }); g.globalAlpha = 1; });
    at(x, sea(x, 1, 0.07, 184) - 6, Math.sin(now * 0.9) * 0.02, () => ship({ sail: go }));
    const gx = lerp(p.gold, x + 34, on), gy = lerp(171, sea(x, 1, 0.07, 184) - 24, on) - Math.sin(Math.PI * on) * 15;
    jonah(gx, gy); water(2, 8, 0.07, 184);
    for (let n = 0; n < 12; n++) { const w = (5 + n * 1.6) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)); seg(38 - w, 206 + n * 6, 38 + w, 206 + n * 6, GOLD, 0.6 - n * 0.04, 1); }
    // 约帕的房子：平顶，几扇亮着的窗
    for (const [hx, w, h, m] of [[402, 40, 34, 2], [446, 34, 50, 1], [486, 46, 30, 3], [532, 38, 44, 2], [368, 30, 22, 1], [580, 44, 34, 2], [640, 50, 48, 3]]) { g.beginPath(); g.rect(hx - w / 2, 177 - h, w, h); fill('#17233f'); ink(PALE, 0.7, 1); seg(hx - w / 2 - 2, 177 - h, hx + w / 2 + 2, 177 - h, PALE, 0.8, 1.6); for (let y = 6; y < h; y += 5) seg(hx - w / 2 + 2, 177 - h + y, hx + w / 2 - 2, 177 - h + y, PALE, 0.15, 0.5); for (let q = 0; q < m; q++) { g.beginPath(); g.rect(hx - w / 2 + 6 + q * 11, 185 - h, 5, 7); fill(`rgba(${GOLD},${0.6 + 0.2 * Math.sin(now * 1.3 + hx + q)})`); } }
    // 码头在东边
    g.beginPath(); g.rect(262, 177, 600, 400); fill('#111b34'); seg(262, 177, 860, 177, GOLD, 0.9, 1.3);
    for (let n = 0; n < 12; n++) { seg(262, 184 + n * 8, 860, 184 + n * 8, PALE, 0.17, 0.6); } for (let n = 0; n < 12; n++) { const q = 266 + n * 38; seg(q, 177, q, 290, PALE, 0.5, 1.2); seg(q + 6, 177, q + 6, 290, PALE, 0.3, 0.8); ell(q + 3, 200 + (n % 2) * 9, 5, 2); ink(GOLD, 0.45, 0.8); }
    for (let n = 0; n < 30; n++) seg(268 + n * 17, 177, 268 + n * 17, 182, GOLD, 0.5, 0.7);
    g.beginPath(); g.roundRect(262, 166, 7, 12, 2); fill('#1a2747'); ink(GOLD, 0.9, 1); coil(281, 176, 7);
    bale(392, 177, 22, 15); bale(411, 177, 17, 12); bale(400, 162, 18, 11); jar(361, 177, 18); jar(350, 177, 14); jar(376, 177, 21);
    if (go < 0.05) { g.beginPath(); g.moveTo(262, 177); g.quadraticCurveTo(232, 184, x + 60, 158); ink(PALE, 0.8, 1); }
    // 船钱：几枚钱落在码头上
    if (B.board) for (let n = 0; n < 4; n++) { const t = ramp(s, 0.1 + n * 0.16, 0.7 + n * 0.16); if (t > 0) { g.beginPath(); g.ellipse(318 + n * 7, lerp(146, 173, t * t), 4, 2.4, 0, 0, TAU); fill('#2a2413'); ink(GOLD, t, 1.1); } }
  },
  voyage({ s, now, p, B }) {
    const st = p.storm, x = p.x, made = B.made;
    sky(p.clear);
    if (made) for (let n = 0; n < 7; n++) { const t = ramp(s, 3.6 + n * 0.12, 5 + n * 0.12); g.beginPath(); g.arc(200, 190, 105 + n * 17, Math.PI, Math.PI + Math.PI * t); ink(GOLD, 0.5 - n * 0.05, 0.9); } // 天
    if (!made) moon(318, 52, cl((p.clear - 0.7) * 3.4), 0);
    clouds(cl(1.15 - p.clear * 1.3) * (made ? 0.5 : 1));
    wind((B.gust ?? 0) * (0.35 + 0.65 * ramp(s, 0, 1)));
    // 旱地：东边远处的岸
    if (p.land > 0.01) { const a = p.land * (made ? ramp(s, 2, 3.4) : 1); g.beginPath(); g.moveTo(300, 200); g.quadraticCurveTo(345, 142, 392, 150); g.quadraticCurveTo(450, 118, 540, 138); g.lineTo(R, 130); g.lineTo(R, 260); g.lineTo(300, 260); g.closePath(); g.globalAlpha = a; fill('#1a2848'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(302 + n * 6, 200 + n * 3); g.quadraticCurveTo(350, 143 + n * 9, 394, 151 + n * 9); g.quadraticCurveTo(450, 119 + n * 9, 540, 139 + n * 9); g.lineTo(R, 131 + n * 9); ink(GOLD, 0.26, 0.6); } g.globalAlpha = 1; }
    water(0, 3, st); foam(1, st); foam(3, st);
    const y = Math.min(sea(x, 3, st) - 7, sea(x, 4, st) - 4, sea(x - 40, 4, st) + 10, sea(x + 40, 4, st) + 10), // 前面的浪再高也不把船整个盖住
       tilt = Math.atan((sea(x + 34, 3, st) - sea(x - 34, 3, st)) / 68) * 1.05;
    const deck = (dx, dy) => [x + dx * Math.cos(tilt) - dy * Math.sin(tilt), y + dx * Math.sin(tilt) + dy * Math.cos(tilt)];
    at(x, y, tilt, () => ship({ sail: cl(1 - st * 2.6), oars: p.oars }));
    const crew = Math.max(p.crew, B.pray ? 1 : 0, B.thrown ? 1 : 0);
    if (crew > 0.02) for (let n = 0; n < 5; n++) {
      const [cx, cy] = deck(lerp(-38 + n * 12, -46 + n * 8, p.shy), -20 - (n % 2) * 3);
      light(cx, cy, 2.2, LAMP, crew * 0.9);
      if (B.pray) { // 各人求各人的神：五条线各走各的；后来向耶和华呼求：五条线并到一处
        const one = B.pray === 'one', len = ramp(s, 0.4 + n * 0.25, 2.8 + n * 0.25), tx = one ? 200 : [-20, 70, 185, 320, 440][n], ty = one ? 34 : [50, 5, 14, -5, 60][n], pts = [];
        for (let k = 0; k <= len + 0.001; k += 0.04) pts.push([lerp(cx, tx, k) + (one ? 0 : Math.sin(k * 5 + n * 2 + now * 0.7) * 9 * k), lerp(cy, ty, k)]);
        if (pts.length > 1) { path(pts); ink(one ? GOLD : LAMP, 0.75, 1.3); if (!one) light(...pts.at(-1), 1.8, LAMP, 0.8); }
        if (one && n === 4) { const t = ramp(s, 3, 4.6); for (let m = 1; m < 5; m++) ring(200, 34, m * 8 * t, GOLD, 0.6 - m * 0.11, 1); }
      }
    }
    if (p.gold > 0.02) { const [gx, gy] = deck(lerp(28, 50, p.edge), lerp(-19, -29, p.edge)); jonah(gx, gy, p.gold); }
    let splash = null;
    if (B.thrown) {
      const t = cl((s - 0.7) / 1.5), [ax, ay] = deck(50, -29), bx = 312, by = sea(312, 5, st);
      if (t < 1) jonah(lerp(ax, bx, t), lerp(ay, by, t * t) - 62 * Math.sin(Math.PI * t) * (1 - t * 0.4));
      else splash = [bx, by, s - 2.2];
    }
    if (B.cargo) for (let n = 0; n < 5; n++) {
      const t = cl((s - 0.3 - n * 0.6) / 1.5); if (t <= 0) continue;
      const dir = n % 2 ? 1 : -1, [ax, ay] = deck(dir * 30, -20), tx = x + dir * (92 + n * 14), cx = lerp(ax, tx, t), cy = lerp(ay, sea(tx, 4, st) - 3, t * t) - 74 * Math.sin(Math.PI * t) * (1 - t * 0.3);
      at(cx, cy, dir * t * 3.6 + (t >= 1 ? Math.sin(now * 1.4 + n) * 0.12 : 0), () => {
        if (n % 2) { g.beginPath(); g.rect(-9, -7, 18, 14); fill('#1a2747'); ink(GOLD, 1, 1.2); seg(-9, 0, 9, 0, GOLD, 0.7, 0.8); seg(0, -7, 0, 7, GOLD, 0.7, 0.8); }
        else { g.beginPath(); g.moveTo(-4, -11); g.lineTo(4, -11); g.lineTo(3, -7); g.quadraticCurveTo(12, 0, 0, 13); g.quadraticCurveTo(-12, 0, -3, -7); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.2); seg(-6, -2, 6, -2, GOLD, 0.6, 0.8); }
      });
    }
    water(4, 9, st); foam(4, st); foam(6, st);
    if (!made) for (let n = 0; n < 13; n++) { const w = (5 + n * 1.6) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)); seg(318 - w, 192 + n * 6.4, 318 + w, 192 + n * 6.4, GOLD, cl((p.clear - 0.7) * 3.4) * (0.6 - n * 0.036), 1); }
    if (made) { const t = ramp(s, 0.3, 1.8) ; const pts = []; for (let q = L; q <= lerp(L, R, t); q += 7) pts.push([q, sea(q, 4, st)]); if (pts.length > 1) { path(pts); ink(GOLD, 0.95, 1.7); } } // 海
    if (splash) { const [bx, by, t] = splash; for (let n = 0; n < 5; n++) { const r = (t - n * 0.2) * 34; if (r > 0) { g.beginPath(); g.ellipse(bx, by + 5, r, r * 0.3, 0, 0, TAU); ink(GOLD, 0.95 - r / 95, 1.4); } } light(bx, by + 7 + t * 9, 3.6, GOLD, cl(1 - t * 0.4)); }
    if (st < 0.25) for (const [q, , r, t] of STARS.slice(0, 70)) { const yy = 200 + (t / TAU) * 95; seg(q - r * 4, yy, q + r * 4, yy, LAMP, (0.25 - st) * 2.2 * (0.6 + 0.4 * Math.sin(now + t)), 0.9); } // 星光落在平静的海上
  },
  hold({ s, now, p, B }) {
    const sway = Math.sin(now * 1.15) * 0.06, sink = B.enter ? ramp(s, 0.2, 2.6) : 1;
    g.fillStyle = '#080d1c'; g.fillRect(L, -400, R - L, 1100);
    at(200, 150, sway, () => {
      // 船肋一道套一道，往里收：最里面
      for (let n = 7; n >= 0; n--) { const w = 62 + n * 38, h = 46 + n * 27; g.beginPath(); g.moveTo(-w, -h); g.bezierCurveTo(-w * 0.98, h * 0.72, -w * 0.5, h, 0, h); g.bezierCurveTo(w * 0.5, h, w * 0.98, h * 0.72, w, -h); g.closePath(); fill(`rgb(${12 + n * 2},${19 + n * 3},${39 + n * 5})`); ink(n ? PALE : GOLD, 0.2 + n * 0.055, 1 + n * 0.16); }
      for (let n = -3; n <= 3; n++) seg(n * 17, 46, n * 62, 235, PALE, 0.2, 0.7);
      for (const [n, w] of [[2, 138], [4, 214], [6, 290]]) for (let q = -w + 14; q < w; q += 26) { ell(q, -46 - n * 27 + 5, 1, 1); fill(`rgba(${GOLD},0.5)`); }
      for (const d of [-1, 1]) for (let n = 1; n < 8; n++) for (let q = 0; q < 6; q++) { const w = 62 + n * 38, y = -46 - n * 27 + 24 + q * 17; ell(d * (w - 3 - q * q * 0.6), y, 0.9, 0.9); fill(`rgba(${GOLD},0.42)`); }
      // 靠着船壁堆的货，梯子，吊着的灯（没点）
      for (const [x, y, h] of [[-112, 62, 34], [-93, 67, 28], [-128, 52, 26], [104, 62, 30]]) jar(x, y, h, 0.75);
      bale(128, 58, 32, 22, 0.7); bale(122, 36, 26, 18, 0.65); coil(82, 68, 13); bale(-150, 40, 26, 24, 0.55);
      seg(66, -112, 88, 58, PALE, 0.65, 1.6); seg(82, -114, 104, 56, PALE, 0.65, 1.6); for (let n = 0; n < 10; n++) seg(67.5 + n * 2.2, -100 + n * 17, 83.5 + n * 2.2, -102 + n * 17, PALE, 0.6, 1.2);
      at(-46, -72, -sway * 3.4, () => { seg(0, 0, 0, 30, PALE, 0.6, 0.8); g.beginPath(); g.moveTo(-8, 30); g.quadraticCurveTo(0, 42, 11, 31); g.closePath(); fill('#141f3b'); ink(GOLD, 0.75, 1); });
      // 舱口漏下来一团柔光，顺着梯子淡下去：船长下来了
      if (p.lamp > 0.01) { for (const [x, y, r, c] of [[74, -118, 74, 0.5], [82, -62, 62, 0.22], [60, -10, 56, 0.16]]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${LAMP},${c * p.lamp})`); q.addColorStop(0.5, `rgba(${LAMP},${c * 0.34 * p.lamp})`); q.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } light(lerp(58, 40, p.lamp), lerp(-130, -6, p.lamp), 3.6, LAMP, p.lamp); }
      g.beginPath(); g.moveTo(-42, 36); g.quadraticCurveTo(0, 42, 42, 36); g.lineTo(38, 43); g.quadraticCurveTo(0, 49, -38, 43); g.closePath(); fill('#1d2b4c'); ink(GOLD, 0.8, 1); for (let n = -4; n <= 4; n++) seg(n * 9, 39, n * 8.4, 45, GOLD, 0.4, 0.7); // 铺的席子
      const breath = 0.5 + 0.5 * Math.sin(now * 1.1), a = lerp(0.34 + 0.2 * breath, 1, p.awake);
      jonah(lerp(-60, -4, sink), lerp(-150, 30 - p.awake * 12, sink), lerp(1, a, sink), 4.2);
      if (B.enter && p.awake < 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.28 + n / 3) % 1; ring(-4, 30, 8 + t * 24, GOLD, 0.35 * (1 - t) * sink, 0.8); }
    });
  },
  lots({ s, now, p, B }) {
    const roll = Math.sin(now * 0.9) * 0.025;
    g.fillStyle = '#0b1226'; g.fillRect(L, -400, R - L, 1100);
    at(200, 140, roll, () => {
      for (let n = -12; n < 14; n++) { seg(-640, n * 24, 640, n * 24, PALE, 0.32, 1); seg(-640, n * 24 + 8, 640, n * 24 + 9, PALE, 0.09, 0.6); seg(-640, n * 24 + 16, 640, n * 24 + 15, PALE, 0.09, 0.6); }
      for (const [x, y, k] of [[-150, -84, 1], [142, -12, 1.2], [-56, 84, 0.9], [96, 108, 1], [10, -108, 1.1], [250, 60, 1.3], [-250, 12, 1.2]]) for (let n = 1; n < 5; n++) { ell(x, y, n * 5.4 * k, n * 1.9 * k); ink(PALE, 0.34 - n * 0.05, 0.7); }
      for (let n = -12; n < 14; n++) { const q = ((n * 97) % 160) - 40; for (const x of [q - 200, q, q + 200]) { seg(x, n * 24, x, n * 24 + 24, PALE, 0.35, 0.9); for (const d of [-5, 5]) for (const e of [6, 18]) { ell(x + d, n * 24 + e, 1.1, 1.1); fill(`rgba(${GOLD},0.6)`); } } for (let m = 0; m < 9; m++) { const x = -330 + m * 78 + ((n * 41) % 50); seg(x, n * 24 + 4 + (m % 4) * 4.6, x + 34, n * 24 + 4 + (m % 4) * 4.6, PALE, 0.16, 0.5); } }
      coil(-172, 92, 24, 0.75); g.beginPath(); g.moveTo(-150, 96); g.bezierCurveTo(-120, 104, -124, 74, -98, 84); g.bezierCurveTo(-76, 92, -90, 112, -60, 118); ink(PALE, 0.7, 1.8);
      // 签的样子经文没写，画成几颗小石子
      const POS = [[-88, -44], [-42, 38], [0, 0], [52, -54], [92, 26], [-104, 24], [34, 66]];
      POS.forEach(([x, y], n) => {
        const t = B.cast ? ramp(s, 0.4 + n * 0.12, 1.7 + n * 0.12) : 1, me = n === 2, px = lerp(-20 + n * 6, x, t), py = lerp(-190, y, t) - Math.abs(Math.sin(t * Math.PI * 2)) * 16 * (1 - t);
        const off = me ? 1 : 1 - 0.6 * p.pick;
        if (me && p.pick > 0.01) { const q = g.createRadialGradient(0, 0, 0, 0, 0, 58); q.addColorStop(0, `rgba(${GOLD},${0.5 * p.pick})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(-58, -58, 116, 116); } // 抽中的那颗整块发亮
        at(px, py, t * (2 + n) + n, () => { g.beginPath(); g.ellipse(0, 0, 13, 9.5, 0, 0, TAU); g.save(); g.rotate(-(t * (2 + n) + n)); g.translate(3, 4); ell(0, 0, 13, 9, 0); fill('rgba(4,7,16,0.55)'); g.restore(); ell(0, 0, 13, 9.5); fill('#22335a'); if (me) { ell(0, 0, 13, 9.5); fill(`rgba(236,190,96,${p.pick})`); } ink(me ? (p.pick > 0.3 ? GOLD : PALE) : PALE, off, 1.5); g.beginPath(); g.ellipse(-1, -1, 8, 5, 0, 0.4, 2.8); ink(PALE, 0.4 * off * (me ? 1 - p.pick : 1), 0.8); for (let q = 0; q < 7; q++) { ell(-7 + ((q * 5) % 15), -4 + ((q * 7) % 9), 0.6, 0.6); fill(me && p.pick > 0.3 ? 'rgba(120,84,30,0.8)' : `rgba(${PALE},${0.7 * off})`); } });
      });
      
      // 五个问题，一个一个围上来
      if (B.ask) for (let n = 0; n < 5; n++) { const t = ramp(s, 0.3 + n * 0.9, 1.2 + n * 0.9), a = -Math.PI / 2 + (n * TAU) / 5, r = lerp(190, 112, t), x = Math.cos(a) * r * 1.12, y = Math.sin(a) * r * 0.9 + 4; light(x, y, 3.4, LAMP, t); const q = lerp(1, 0.52, ramp(s, 0.9 + n * 0.9, 1.7 + n * 0.9)); seg(x, y, x * q, y * q, LAMP, 0.7 * t, 1.2); }
    });
  },
  fire({ s, now, p, B }) {
    sky(1); moon(318, 52, 1, 0); water(0, 9, 0, 190);
    const f = p.fire, h = 58 * f * (1 + 0.05 * Math.sin(now * 7)), x = 200, y = 196;
    for (let n = -2; n <= 2; n++) { const pts = []; for (let k = 0; k <= f; k += 0.04) pts.push([x + n * (3 + k * 6) + Math.sin(k * 6 - now * 0.9 + n) * 7 * k, y - h * 0.9 - k * 190]); if (pts.length > 1) { path(pts); ink(PALE, 0.5 - Math.abs(n) * 0.1, 1); } }
    { const q = g.createRadialGradient(x, y - 20, 0, x, y - 20, 70); q.addColorStop(0, `rgba(${GOLD},${0.4 * f})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - 70, y - 90, 140, 140); }
    for (const [k, a] of [[1, 0.95], [0.7, 0.8], [0.42, 0.9]]) { const u = h * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + u * 0.42, y - u * 0.2, x + u * 0.24, y - u * 0.6, x + Math.sin(now * 5) * 2, y - u); g.bezierCurveTo(x - u * 0.24, y - u * 0.6, x - u * 0.42, y - u * 0.2, x, y); if (k < 0.5) fill(`rgba(${GOLD},0.75)`); ink(GOLD, a, 1.4); }
    for (let n = 0; n < 14; n++) { const t = (now * 0.3 + n * 0.0713 * 3) % 1; ell(x + Math.sin(n * 2.4 + t * 5) * (8 + t * 22), y - 30 - t * 120, 1.2 * (1 - t) + 0.3, 1.2 * (1 - t) + 0.3); fill(`rgba(${GOLD},${f * (1 - t)})`); } // 火星
    for (let n = 0; n < 11; n++) { const w = (22 - n * 1.3) * (0.6 + 0.4 * Math.sin(now * 2.3 + n * 1.7)); seg(x - w, y + 20 + n * 6, x + w, y + 20 + n * 6, GOLD, f * (0.5 - n * 0.04), 1); } // 水里的火光
    for (const [q, h2, w] of [[-34, 11, 10], [-20, 13, 11], [-4, 14, 12], [13, 13, 11], [30, 11, 10]]) { ell(x + q, y + 11, w, h2 * 0.62); fill('#17233f'); ink(PALE, 0.8, 1); ell(x + q - 1, y + 10, w * 0.6, h2 * 0.32, 0, 3.4, 5.6); ink(PALE, 0.4, 0.6); }
    seg(x - 26, y + 4, x + 24, y - 3, GOLD, 0.9, 3); seg(x - 24, y - 3, x + 26, y + 4, GOLD, 0.9, 3);
  },
});

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
