// 《约拿书》第 1 章故事版的画面：夜空、金线，不画人、不写字。
// 约拿 = 一点金光；水手 = 几点蓝白的光。西在左、东在右。经文没写的不画：没有雨、没有闪电；大鱼在第 2 章才出现。
// 一刻（beat）= 正文的一段。at 是那一段里的几个字（构建时核对）；set 是哪个布景；p 是这一刻要变到的样子，
// 同一个布景里从上一刻的样子慢慢变过去；只演一次的动作用 s（这一刻演了几秒，到 dur 为止）。画板 400×300。
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };
const ramp = (s, a, b) => ease((s - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2;
const GOLD = '231,191,106', PALE = '164,182,222', LAMP = '206,222,255';
const L = -420, R = 820; // 画到多宽：宽屏两边会露出来

const seeded = (n) => { let s = n; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const STARS = (() => { const r = seeded(7); return Array.from({ length: 150 }, () => [L + r() * (R - L), -120 + r() * 300, 0.4 + r() * 0.9, r() * TAU]); })();

export const BEATS = [
  { at: '的话传给了', set: 'land', dur: 3, p: { gold: 205, city: 0, cam: 0 }, voice: 1 },
  { at: '到尼尼微那座大城去', set: 'land', dur: 4, p: { gold: 205, city: 1, cam: 90 }, rise: 1 },
  { at: '却是要逃', set: 'land', dur: 4.5, p: { gold: 60, city: 0.55, cam: -104 }, flee: 1 },
  { at: '他下到约帕港', set: 'port', dur: 3.5, p: { gold: 345, ship: 150, lit: 1 } },
  { at: '他付了船钱', set: 'port', dur: 6, p: { gold: 345, ship: 150, lit: 1 }, board: 1 },

  { at: '向海上扔下一阵大风', set: 'sea', dur: 4, p: { storm: 0.42, clear: 0.55, x: 200, land: 0, gold: 0 }, gust: 1 },
  { at: '海里起了大风暴', set: 'sea', dur: 3.5, p: { storm: 1.15, clear: 0.05, x: 200, land: 0, gold: 0 }, gust: 0.9 },
  { at: '各人向自己的神呼求', set: 'sea', dur: 4.5, p: { storm: 0.8, clear: 0.1, x: 200, land: 0, gold: 0 }, pray: 'apart', gust: 0.5 },
  { at: '他们把船上的东西扔进海里', set: 'sea', dur: 4.5, p: { storm: 0.85, clear: 0.1, x: 200, land: 0, gold: 0 }, cargo: 1, gust: 0.5 },
  { at: '却下到船舱最里面', set: 'hold', dur: 4, p: { awake: 0, lamp: 0 }, enter: 1 },

  { at: '你怎么睡着了', set: 'hold', dur: 4, p: { awake: 1, lamp: 1 } },
  { at: '来，我们抽签', set: 'lots', dur: 3.5, p: { pick: 0, ask: 0 }, cast: 1 },
  { at: '他们就抽签', set: 'lots', dur: 3.5, p: { pick: 1, ask: 0 } },
  { at: '你做什么工作', set: 'lots', dur: 6, p: { pick: 1, ask: 1 }, ask: 1 },

  { at: '那位创造海和旱地的天上的上帝', set: 'sea', dur: 6, p: { storm: 0.7, clear: 0.5, x: 170, land: 0.7, gold: 1, crew: 1 }, made: 1 },
  { at: '那些人就大大地害怕', set: 'sea', dur: 3, p: { storm: 0.8, clear: 0.15, x: 190, land: 0, gold: 1, crew: 1, shy: 1 }, gust: 0.4 },
  { at: '我们该对你怎么做', set: 'sea', dur: 3.5, p: { storm: 1.08, clear: 0.05, x: 200, land: 0, gold: 1, crew: 1, shy: 0.6 }, gust: 0.8 },
  { at: '把我抬起来，扔进海里', set: 'sea', dur: 3.5, p: { storm: 1, clear: 0.05, x: 200, land: 0, gold: 1, crew: 1, shy: 0.6, edge: 1 }, gust: 0.5 },

  { at: '要把船划回旱地', set: 'sea', dur: 4.5, p: { storm: 0.92, clear: 0.1, x: 235, land: 1, gold: 1, oars: 1 }, gust: 0.4 },
  { at: '却不能。', set: 'sea', dur: 4, p: { storm: 1.3, clear: 0, x: 130, land: 0.3, gold: 1, oars: 1 }, gust: 1 },
  { at: '他们就向', set: 'sea', dur: 5, p: { storm: 1, clear: 0.15, x: 200, land: 0, gold: 1 }, pray: 'one', gust: 0.4 },

  { at: '抬起来，扔进海里。', set: 'sea', dur: 4.5, p: { storm: 0.95, clear: 0.1, x: 200, land: 0, gold: 0, edge: 1 }, thrown: 1, gust: 0.3 },
  { at: '海的怒涛就停了', set: 'sea', dur: 4, p: { storm: 0, clear: 1, x: 200, land: 0, gold: 0 } },
  { at: '献祭，又许了愿', set: 'fire', dur: 4, p: { fire: 1 } },
];
const START = { land: { gold: 205, city: 0, cam: 0 }, port: { gold: 372, ship: 150, lit: 0 }, sea: { storm: 0.05, clear: 1, x: 200, land: 0, gold: 0, crew: 0, shy: 0, edge: 0, oars: 0 }, hold: { awake: 0, lamp: 0 }, lots: { pick: 0, ask: 0 }, fire: { fire: 0 } };

export function createFilm(g, { still = false } = {}) {
  let i = -1, s = 0, now = 0, phase = 0, cut = 1, from = {}, p = {};
  const b = () => BEATS[i];

  // ── 画笔 ──
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); };
  const ink = (c, a, w = 1) => { g.strokeStyle = `rgba(${c},${cl(a)})`; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  const fill = (c) => { g.fillStyle = c; g.fill(); };
  const ring = (x, y, r, c, a, w = 1) => { if (r <= 0 || a <= 0) return; g.beginPath(); g.arc(x, y, r, 0, TAU); ink(c, a, w); };
  const seg = (x1, y1, x2, y2, c, a, w) => { path([[x1, y1], [x2, y2]]); ink(c, a, w); };
  const at = (x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
  const light = (x, y, r, c, a) => {
    if (a <= 0.01) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r * 6);
    q.addColorStop(0, `rgba(${c},${0.55 * a})`); q.addColorStop(0.3, `rgba(${c},${0.17 * a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r * 6, y - r * 6, r * 12, r * 12);
    g.beginPath(); g.arc(x, y, r, 0, TAU); fill(`rgba(${c === GOLD ? '255,226,158' : '232,240,255'},${a})`);
  };
  const jonah = (x, y, a = 1, r = 4) => light(x, y, r * (1 + 0.06 * Math.sin(now * 2.2)), GOLD, a);

  function sky(clear = 1) {
    const q = g.createLinearGradient(0, -100, 0, 250);
    q.addColorStop(0, '#070c1c'); q.addColorStop(1, clear > 0.5 ? '#1c2c50' : '#16223f');
    g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
    for (const [x, y, r, t] of STARS) { g.beginPath(); g.arc(x, y, r, 0, TAU); fill(`rgba(214,224,248,${clear * (0.45 + 0.3 * Math.sin(now * 1.3 + t))})`); }
  }
  /** 海面第 k 层在 x 处的高度。storm 越大浪越高、浪尖越尖 */
  const sea = (x, k, storm, base = 178) => {
    const amp = (1.3 + 31 * storm) * (0.72 + k * 0.07), a = Math.sin(x * 0.0165 + phase + k * 0.9), c = Math.sin(x * 0.037 - phase * 1.25 + k * 2.1);
    return base + k * 11 - amp * (lerp(a, 1 - 2 * Math.abs(Math.sin((x * 0.0165 + phase + k * 0.9) / 2)), storm * 0.55) + c * 0.32);
  };
  function water(k0, k1, storm, base, stop = R) {
    for (let k = k0; k <= k1; k++) {
      const pts = []; for (let x = L; x <= stop; x += 7) pts.push([x, sea(x, k, storm, base)]);
      path(pts); g.lineTo(stop, 700); g.lineTo(L, 700); g.closePath();
      fill(`rgb(${13 + k * 1.2},${22 + k * 1.8},${44 + k * 3})`);
      // 每层三条平行的排线，像版画的水纹
      for (let n = 0; n < 3; n++) { path(pts.map(([x, y]) => [x, y + n * 3.4])); ink(PALE, (n ? 0.2 : 0.55) - k * 0.025, n ? 0.6 : 1); }
    }
  }
  /** 船：原点在吃水线中间。oars 桨伸出多少，reach 桨划到哪 */
  function ship({ sail = 1, oars = 0 } = {}) {
    const hull = () => { g.beginPath(); g.moveTo(-60, -21); g.quadraticCurveTo(-52, 15, -27, 17); g.lineTo(29, 17); g.quadraticCurveTo(55, 13, 63, -27); g.quadraticCurveTo(44, -9, 0, -8); g.quadraticCurveTo(-40, -8, -60, -21); g.closePath(); };
    seg(0, -9, 0, -86, PALE, 0.95, 2.2);
    seg(-60, -21, 0, -84, PALE, 0.35, 0.7); seg(62, -26, 0, -84, PALE, 0.35, 0.7);
    // 帆：风平时张开，风暴里收起来卷在横杆上
    const h = lerp(5, 46, sail), belly = 9 * sail;
    g.beginPath(); g.moveTo(-31, -77); g.lineTo(31, -77); g.quadraticCurveTo(31 + belly, -77 + h / 2, 27, -77 + h); g.quadraticCurveTo(0, -77 + h + belly * 0.7, -27, -77 + h); g.quadraticCurveTo(-31 + belly, -77 + h / 2, -31, -77);
    fill('#22345c'); ink(PALE, 0.9, 1.1);
    if (sail > 0.3) for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(n * 11, -77); g.quadraticCurveTo(n * 11 + belly, -77 + h / 2, n * 10, -76 + h); ink(PALE, 0.28 * sail, 0.7); }
    seg(-35, -77, 35, -77, PALE, 0.95, 2);
    hull(); fill('#121c36'); ink(GOLD, 0.95, 1.5);
    g.save(); hull(); g.clip();
    for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-64, -13 + n * 7); g.quadraticCurveTo(0, 2 + n * 7, 66, -18 + n * 7); ink(GOLD, 0.32, 0.7); }
    g.restore();
    if (oars > 0.02) for (let n = 0; n < 5; n++) {
      const t = now * 3.1, a = Math.sin(t) * 0.42, x = -32 + n * 15, lift = Math.max(0, Math.cos(t)) * 7;
      const ex = x + Math.sin(a) * 34 * oars, ey = 1 + 33 * oars - lift;
      seg(x, 0, ex, ey, GOLD, 0.95 * oars, 1.5); seg(lerp(x, ex, 0.8), lerp(0, ey, 0.8), ex, ey, GOLD, oars, 3.4);
    }
  }
  /** 从天上扔下来的风：一束弯线冲向海面 */
  function wind(a) {
    if (a <= 0.02) return;
    for (let n = 0; n < 13; n++) {
      const t = (now * 0.55 + n * 0.381) % 1, x = 470 - n * 34, y = -70 + (n % 4) * 13, k0 = cl(t * 1.5 - 0.45), k1 = cl(t * 1.5);
      const pts = []; for (let k = k0; k <= k1 + 0.001; k += 0.04) pts.push([x - 165 * k + 26 * Math.sin(k * 5 + n), y + 235 * k * (0.75 + 0.25 * k)]);
      if (pts.length > 1) { path(pts); ink(n % 3 ? PALE : GOLD, a * 0.62 * Math.sin(Math.PI * t), 1.2); }
    }
  }

  const SETS = {
    land() {
      sky(1); g.save(); g.translate(-p.cam, 0);
      const B = b(), gy = 192;
      // 声音：一圈圈从上面落下来，不画来源
      if (B.voice || B.rise) for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(205, 40, 20 + t * 135, Math.PI * 0.2, Math.PI * 0.8); ink(GOLD, 0.6 * Math.sin(Math.PI * t) * (B.voice ? 1 : 0.5), 1.1); }
      // 尼尼微：在东边，城墙和塔
      if (p.city > 0.01) at(385, gy, 0, () => {
        g.globalAlpha = cl(p.city * 1.2); g.scale(0.75 + 0.25 * p.city, 0.75 + 0.25 * p.city);
        // 「它的恶已经上升」：墙里升起的暗线
        if (B.rise) for (let n = 0; n < 9; n++) { const h = 118 * ramp(s, 0.8 + n * 0.12, 3.4 + n * 0.06), x = -58 + n * 15, pts = []; for (let y = 0; y <= h; y += 4) pts.push([x + Math.sin(y * 0.055 + now * 1.1 + n) * (2 + y * 0.06), -44 - y]); if (pts.length > 1) { path(pts); ink('196,120,108', 0.7, 1.3); } }
        for (const [x, w, h] of [[-38, 30, 74], [2, 38, 96], [44, 26, 66]]) { g.beginPath(); g.rect(x - w / 2, -h, w, h); fill('#17233f'); ink(PALE, 0.7, 1); for (let y = 10; y < h - 34; y += 7) seg(x - w / 2 + 3, -h + y, x + w / 2 - 3, -h + y, PALE, 0.22, 0.6); }
        const wall = [[-90, 0]]; for (let x = -90; x < 90; x += 12) wall.push([x, -40], [x + 6, -40], [x + 6, -34], [x + 12, -34]); wall.push([90, 0]);
        path(wall); fill('#111b34'); ink(GOLD, 0.9, 1.2);
        for (let y = -28; y < 0; y += 6) seg(-88, y, 88, y, GOLD, 0.2, 0.6);
        g.beginPath(); g.moveTo(-10, 0); g.lineTo(-10, -18); g.arc(0, -18, 10, Math.PI, TAU); g.lineTo(10, 0); fill('#060a16'); ink(GOLD, 0.8, 1);
      });
      g.beginPath(); g.rect(L - 200, gy, R - L + 400, 500); fill('#0e1730');
      for (let n = 0; n < 9; n++) seg(L - 200, gy + n * (6 + n), R + 200, gy + n * (6 + n), PALE, n ? 0.16 : 0.75, n ? 0.6 : 1.1);
      // 逃：脚印朝西去，和城的方向相反
      if (B.flee) { for (let x = 200, n = 0; x > p.gold + 8; x -= 11, n++) { g.beginPath(); g.ellipse(x, 208 + (n % 2) * 6, 3, 1.6, 0.1, 0, TAU); fill(`rgba(${GOLD},${lerp(0.35, 0.9, (200 - x) / 150)})`); } }
      jonah(p.gold, 187); g.restore();
    },
    port() {
      const B = b(), go = B.board ? ramp(s, 3, 6) : 0, on = B.board ? ramp(s, 0.9, 2.6) : 0;
      sky(1);
      // 西沉的月：船要去的那一边
      ring(-10, 78, 19, GOLD, 0.8, 1.2); for (let n = 1; n < 6; n++) ring(-10, 78, 19 + n * 8, GOLD, 0.2 - n * 0.03, 0.6);
      const x = p.ship - go * 78; water(0, 1, 0.07, 184);
      at(x, sea(x, 1, 0.07, 184) - 6, Math.sin(now * 0.9) * 0.02, () => ship({ sail: go }));
      const gx = lerp(p.gold, x + 34, on), gy = lerp(171, sea(x, 1, 0.07, 184) - 24, on) - Math.sin(Math.PI * on) * 15;
      jonah(gx, gy); water(2, 8, 0.07, 184);
      // 码头在东边
      g.beginPath(); g.rect(262, 177, 600, 400); fill('#111b34'); seg(262, 177, 860, 177, GOLD, 0.9, 1.3);
      for (let n = 0; n < 12; n++) { seg(262, 184 + n * 8, 860, 184 + n * 8, PALE, 0.17, 0.6); } for (let n = 0; n < 5; n++) seg(270 + n * 38, 177, 270 + n * 38, 290, PALE, 0.4, 1.3);
      if (go < 0.05) { g.beginPath(); g.moveTo(262, 177); g.quadraticCurveTo(232, 184, x + 60, 158); ink(PALE, 0.8, 1); }
      // 船钱：几枚钱落在码头上
      if (B.board) for (let n = 0; n < 4; n++) { const t = ramp(s, 0.1 + n * 0.16, 0.7 + n * 0.16); if (t > 0) { g.beginPath(); g.ellipse(296 + n * 9, lerp(146, 173, t * t), 4, 2.4, 0, 0, TAU); fill('#2a2413'); ink(GOLD, t, 1.1); } }
    },
    sea() {
      const B = b(), st = p.storm, x = p.x, made = B.made;
      sky(p.clear);
      if (made) for (let n = 0; n < 7; n++) { const t = ramp(s, 3.6 + n * 0.12, 5 + n * 0.12); g.beginPath(); g.arc(200, 190, 105 + n * 17, Math.PI, Math.PI + Math.PI * t); ink(GOLD, 0.5 - n * 0.05, 0.9); } // 天
      wind((B.gust ?? 0) * (0.35 + 0.65 * ramp(s, 0, 1)));
      // 旱地：东边远处的岸
      if (p.land > 0.01) { const a = p.land * (made ? ramp(s, 2, 3.4) : 1); g.beginPath(); g.moveTo(300, 200); g.quadraticCurveTo(345, 142, 392, 150); g.quadraticCurveTo(450, 118, 540, 138); g.lineTo(R, 130); g.lineTo(R, 260); g.lineTo(300, 260); g.closePath(); g.globalAlpha = a; fill('#1a2848'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(302 + n * 6, 200 + n * 3); g.quadraticCurveTo(350, 143 + n * 9, 394, 151 + n * 9); g.quadraticCurveTo(450, 119 + n * 9, 540, 139 + n * 9); g.lineTo(R, 131 + n * 9); ink(GOLD, 0.26, 0.6); } g.globalAlpha = 1; }
      water(0, 3, st);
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
      water(4, 9, st);
      if (made) { const t = ramp(s, 0.3, 1.8) ; const pts = []; for (let q = L; q <= lerp(L, R, t); q += 7) pts.push([q, sea(q, 4, st)]); if (pts.length > 1) { path(pts); ink(GOLD, 0.95, 1.7); } } // 海
      if (splash) { const [bx, by, t] = splash; for (let n = 0; n < 5; n++) { const r = (t - n * 0.2) * 34; if (r > 0) { g.beginPath(); g.ellipse(bx, by + 5, r, r * 0.3, 0, 0, TAU); ink(GOLD, 0.95 - r / 95, 1.4); } } light(bx, by + 7 + t * 9, 3.6, GOLD, cl(1 - t * 0.4)); }
      if (st < 0.25) for (const [q, , r, t] of STARS.slice(0, 70)) { const yy = 200 + (t / TAU) * 95; seg(q - r * 4, yy, q + r * 4, yy, LAMP, (0.25 - st) * 2.2 * (0.6 + 0.4 * Math.sin(now + t)), 0.9); } // 星光落在平静的海上
    },
    hold() {
      const B = b(), sway = Math.sin(now * 1.15) * 0.06, sink = B.enter ? ramp(s, 0.2, 2.6) : 1;
      g.fillStyle = '#080d1c'; g.fillRect(L, -400, R - L, 1100);
      at(200, 150, sway, () => {
        // 船肋一道套一道，往里收：最里面
        for (let n = 7; n >= 0; n--) { const w = 62 + n * 38, h = 46 + n * 27; g.beginPath(); g.moveTo(-w, -h); g.bezierCurveTo(-w * 0.98, h * 0.72, -w * 0.5, h, 0, h); g.bezierCurveTo(w * 0.5, h, w * 0.98, h * 0.72, w, -h); g.closePath(); fill(`rgb(${12 + n * 2},${19 + n * 3},${39 + n * 5})`); ink(n ? PALE : GOLD, 0.2 + n * 0.055, 1 + n * 0.16); }
        for (let n = -3; n <= 3; n++) seg(n * 17, 46, n * 62, 235, PALE, 0.2, 0.7);
        // 舱口的光：船长下来了
        if (p.lamp > 0.01) { const q = g.createLinearGradient(0, -150, 0, 60); q.addColorStop(0, `rgba(${LAMP},${0.42 * p.lamp})`); q.addColorStop(1, `rgba(${LAMP},0)`); path([[-20, -165], [22, -165], [72, 52], [-60, 52]]); fill(q); light(lerp(58, 40, p.lamp), lerp(-130, -6, p.lamp), 3.6, LAMP, p.lamp); }
        g.beginPath(); g.moveTo(-42, 36); g.quadraticCurveTo(0, 42, 42, 36); g.lineTo(38, 43); g.quadraticCurveTo(0, 49, -38, 43); g.closePath(); fill('#1d2b4c'); ink(GOLD, 0.8, 1); for (let n = -4; n <= 4; n++) seg(n * 9, 39, n * 8.4, 45, GOLD, 0.4, 0.7); // 铺的席子
        const breath = 0.5 + 0.5 * Math.sin(now * 1.1), a = lerp(0.34 + 0.2 * breath, 1, p.awake);
        jonah(lerp(-60, -4, sink), lerp(-150, 30 - p.awake * 12, sink), lerp(1, a, sink), 4.2);
        if (B.enter && p.awake < 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.28 + n / 3) % 1; ring(-4, 30, 8 + t * 24, GOLD, 0.35 * (1 - t) * sink, 0.8); }
      });
    },
    lots() {
      const B = b(), roll = Math.sin(now * 0.9) * 0.025;
      g.fillStyle = '#0b1226'; g.fillRect(L, -400, R - L, 1100);
      at(200, 140, roll, () => {
        for (let n = -12; n < 14; n++) { seg(-640, n * 24, 640, n * 24, PALE, 0.32, 1); seg(-640, n * 24 + 8, 640, n * 24 + 9, PALE, 0.09, 0.6); seg(-640, n * 24 + 16, 640, n * 24 + 15, PALE, 0.09, 0.6); }
        // 签的样子经文没写，画成几颗小石子
        const POS = [[-88, -44], [-42, 38], [0, 0], [52, -54], [92, 26], [-104, 24], [34, 66]];
        POS.forEach(([x, y], n) => {
          const t = B.cast ? ramp(s, 0.4 + n * 0.12, 1.7 + n * 0.12) : 1, me = n === 2, px = lerp(-20 + n * 6, x, t), py = lerp(-190, y, t) - Math.abs(Math.sin(t * Math.PI * 2)) * 16 * (1 - t);
          const off = me ? 1 : 1 - 0.6 * p.pick;
          at(px, py, t * (2 + n) + n, () => { g.beginPath(); g.ellipse(0, 0, 13, 9.5, 0, 0, TAU); fill(me && p.pick > 0.5 ? '#3a2f16' : '#22335a'); ink(me ? (p.pick > 0.3 ? GOLD : PALE) : PALE, off, 1.5); g.beginPath(); g.ellipse(-1, -1, 8, 5, 0, 0.4, 2.8); ink(me && p.pick > 0.3 ? GOLD : PALE, 0.4 * off, 0.8); });
        });
        if (p.pick > 0.01) { jonah(0, 0, p.pick, 4.6); for (let n = 1; n < 5; n++) ring(0, 0, 12 + n * 9 * p.pick, GOLD, (0.62 - n * 0.12) * p.pick, 1); }
        // 五个问题，一个一个围上来
        if (B.ask) for (let n = 0; n < 5; n++) { const t = ramp(s, 0.3 + n * 0.9, 1.2 + n * 0.9), a = -Math.PI / 2 + (n * TAU) / 5, r = lerp(190, 112, t), x = Math.cos(a) * r * 1.12, y = Math.sin(a) * r * 0.9 + 4; light(x, y, 3.4, LAMP, t); const q = lerp(1, 0.52, ramp(s, 0.9 + n * 0.9, 1.7 + n * 0.9)); seg(x, y, x * q, y * q, LAMP, 0.7 * t, 1.2); }
      });
    },
    fire() {
      sky(1); water(0, 9, 0, 190);
      const f = p.fire, h = 58 * f * (1 + 0.05 * Math.sin(now * 7)), x = 200, y = 196;
      for (let n = -2; n <= 2; n++) { const pts = []; for (let k = 0; k <= f; k += 0.04) pts.push([x + n * (3 + k * 6) + Math.sin(k * 6 - now * 0.9 + n) * 7 * k, y - h * 0.9 - k * 190]); if (pts.length > 1) { path(pts); ink(PALE, 0.5 - Math.abs(n) * 0.1, 1); } }
      { const q = g.createRadialGradient(x, y - 20, 0, x, y - 20, 70); q.addColorStop(0, `rgba(${GOLD},${0.4 * f})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - 70, y - 90, 140, 140); }
      for (const [k, a] of [[1, 0.95], [0.7, 0.8], [0.42, 0.9]]) { const u = h * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + u * 0.42, y - u * 0.2, x + u * 0.24, y - u * 0.6, x + Math.sin(now * 5) * 2, y - u); g.bezierCurveTo(x - u * 0.24, y - u * 0.6, x - u * 0.42, y - u * 0.2, x, y); if (k < 0.5) fill(`rgba(${GOLD},0.75)`); ink(GOLD, a, 1.4); }
      seg(x - 26, y + 4, x + 24, y - 3, GOLD, 0.9, 3); seg(x - 24, y - 3, x + 26, y + 4, GOLD, 0.9, 3);
    },
  };

  return {
    get index() { return i; },
    get held() { return i >= 0 && s >= b().dur; },
    go(n) {
      if (n === i) return;
      const same = i >= 0 && BEATS[n].set === b().set && Math.abs(n - i) === 1;
      // 切布景：先摆成上一刻的样子（没有就用这个布景的起始样子），再演到这一刻
      if (!same) { const last = BEATS[n - 1]; p = { ...START[BEATS[n].set], ...(last?.set === BEATS[n].set ? last.p : {}) }; cut = still || i < 0 ? 1 : 0; }
      from = { ...p }; i = n; s = still ? b().dur : 0;
    },
    step(dt) {
      if (i < 0) return;
      const B = b();
      if (!still) { now += dt; s = Math.min(B.dur, s + dt); cut = Math.min(1, cut + dt / 0.45); }
      const k = still ? 1 : ease(s / Math.min(B.dur, 3.2)), base = START[B.set];
      for (const key of Object.keys(base)) p[key] = lerp(from[key] ?? base[key], B.p[key] ?? base[key], k);
      phase += still ? 0 : dt * (0.45 + 1.25 * (p.storm ?? 0));
    },
    /** 画到 W×H：中间 400×290 一定看得见，两边和上面露出更多背景 */
    paint(W, H) {
      if (i < 0) return;
      const z = Math.min(W / 400, H / 290);
      g.save(); g.translate(W / 2 - 200 * z, H - 290 * z); g.scale(z, z);
      SETS[b().set]();
      g.restore();
      if (cut < 1) { g.fillStyle = `rgba(7,12,28,${1 - ease(cut)})`; g.fillRect(0, 0, W, H); }
    },
  };
}
