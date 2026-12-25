// 《启示录》「讲成故事」共用的布景：拔摩岛、岛和对岸七座城的远景、写字的石板、七个金灯台、天上的宝座与玻璃海、四个活物、二十四位长老、封着七印的书卷、四匹马、祭坛。剧情线见 docs（启示录一节）。
// 规矩：上帝、耶稣、羔羊、使者只画光；活物照经文画，庄重不吓人，翅膀上的「眼睛」画成细长的金色闪光；骑马的是披斗篷的影子，不指任何国家和人。
// 用法：import { PATMOS_FOLK, ISLE, HEAVEN, patmosStage } from './patmos-stage.js'；const S = bibleStage(K, { ...PATMOS_FOLK, 自己的配角 }), R = patmosStage(S, K)；
//   const v = S.cam(p, now); R.isle(v, now, {…}); S.lens(v, 1, () => { 画人 });
// 布景（都画满背景）：
//   isle   岛的海边。海在左、岩壁在右。脚底 ISLE.floor；约翰朝左看对岸，背后（右边）是岩壁。写字的石板在 x ISLE.desk，坐在 x ISLE.seat 朝右；山洞 x ISLE.cave。time 'dawn'|'day'|'dusk'|'night'；door 0–1 天上开的门（R.DOOR 的位置）
//   strait 从海上高处看：左前是岛，右后是亚西亚的岸，七座城的灯 lit 0–7；boat 0–1 船从岛到对岸
//   lamps  七个金灯台；lit 0–1；左四右三，中间 x LAMPS.mid 空着给那团光
//   heaven 天上：light 宝座的光、bow 虹、seats 长老的座位浮现、kneel 长老俯伏、cast 冠冕放到宝座前、fires 七盏火灯、living 四个活物、flash 闪电、host 千万使者的光点、book 宝座右手的书卷（broken 揭开几个印）。脚底 HEAVEN.floor，是玻璃海面
//   page   低头看写字：lines 0–1 写了多少，hand 1 有手和笔，light 照在上面的光
// 零件：the(x, y, now, {…}) 像人子的那一位（白光）；seven(x, y, now, a) 七颗星；stand 灯台；lamb(x, y, now, {k,a}) 羔羊（一小团暖光）；creature('lion'|'calf'|'man'|'eagle', x, y, k, now)；elder(x, y, k, {bow,crown,dir})；
//   book(x, y, k, {broken, open}) 封着七印的书卷；rider('white'|'red'|'black'|'pale', x, y, k, now)；altar(x, y, k, now, {souls, robes})；X = gospelStage（angel、jesus、olive…），A = 使徒行传那套（crowd、little、tone、dim、bowing…）
import { cl, lerp, ramp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { gospelStage } from './gospel-stage.js';

export const ISLE = { floor: 242, shore: 96, seat: 236, desk: 284, slab: 212, cave: 440 };
export const LAMPS = { floor: 246, mid: 206 };
export const HEAVEN = { floor: 262, x: 200, throne: 196, light: 122, creatures: [['lion', 74, 236], ['calf', 122, 214], ['man', 278, 214], ['eagle', 326, 236]] };
export const DOOR = [128, 62];
export const PATMOS_FOLK = {
  johnold: { ...FOLK.john, hair: '#efe9dd', beard: 1, skin: '#a8714a' },
  elder24: { ...FOLK.elder, top: '#f8f3e6', cloth: '#f8f3e6', shade: '#d9d1be', sash: '#e6bd62', edge: '#f4cf7d', wrap: undefined, band: undefined, crown: 1, beard: 1 },
  elderbare: { ...FOLK.elder, top: '#f8f3e6', cloth: '#f8f3e6', shade: '#d9d1be', sash: '#e6bd62', edge: '#f4cf7d', wrap: undefined, band: undefined, beard: 1 },
};

export function patmosStage(S, K) {
  if (!K?.g) throw new Error('patmosStage(S, K)：K 要一起传');
  const { g } = K, X = gospelStage(S, K), A = X.A, { tone, mix } = A, { poly, limb, box, oval, glow, fade, put, wash, lens, blaze, sky, stars, ridge } = S;
  const m1 = (x) => ((x % 1) + 1) % 1, GOLD = '#e6bd62', HI = '#fbe9b8', DK = '#b98a3a';
  const curve = (pts, c) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.quadraticCurveTo(...q); g.closePath(); g.fillStyle = c; g.fill(); };

  // ── 光 ──
  const WHITE = ['206,216,255', '226,232,255', '255,246,224', '255,252,244', '255,255,255'];
  const the = (x, y, now, o = {}) => X.light(x, y, now, { h: 124, bright: 1.35, c: WHITE, w: 0.2, ...o });
  const star = (x, y, r, a = 1, now = 0) => { const q = r * (1 + 0.12 * Math.sin(now * 2 + x)); glow(x, y, q * 5, 0.6 * a, '255,240,200'); const P = []; for (let n = 0; n < 8; n++) { const t = n * Math.PI / 4 - Math.PI / 2, d = n % 2 ? q * 0.34 : q * 1.5; P.push([x + Math.cos(t) * d, y + Math.sin(t) * d]); } fade(a, () => poly(P, '#fffbe8')); };
  /** 七颗星，松松地散在 (x, y) 一带 */
  const seven = (x, y, now, a = 1, k = 1) => { for (const [n, [u, w]] of [[-24, 3], [-15, -11], [-5, 5], [2, -17], [11, -4], [21, -15], [26, 6]].entries()) star(x + u * k, y + w * k + Math.sin(now * 0.8 + n) * 1.2, 3.4 * k, a, now + n); };
  const lamb = (x, y, now, { k = 1, a = 1 } = {}) => X.babe(x, y, now, { k: 1.35 * k, a });

  // ── 岛 ──
  const waters = { day: ['#5f9fb8', '#4a8aa8', '#397898', '#2c6788', '#235a7a'], dawn: ['#c08f92', '#8f7f9a', '#64709a', '#48608c', '#35527c'], dusk: ['#a86a78', '#77587f', '#554d7a', '#3f416c', '#30365e'], night: ['#28406c', '#22385f', '#1c3054', '#172848', '#12203c'] };
  const surf = (v, now, time, base = 158, storm = 0) => { const c = waters[time]; for (let k = 0; k < 5; k++) lens(v, 0.5 + k * 0.12, () => { box(-1700, base + 12 + k * 13, 3800, 1200, c[k]); S.sea(k, now, { base, c: c[k], storm }); }); };
  /** 天上开着的门：两扇往外开，里面是光 */
  const door = (x, y, k, now, open = 1, a = 1) => { if (a <= 0.01) return; fade(a, () => { glow(x, y, 150 * k, 0.5 * open, '255,240,204'); const q = g.createLinearGradient(0, y + 30 * k, 0, y + 230 * k); q.addColorStop(0, `rgba(255,246,216,${0.4 * open})`); q.addColorStop(1, 'rgba(255,246,216,0)'); poly([[x - 20 * k, y + 34 * k], [x + 20 * k, y + 34 * k], [x + 74 * k, y + 230 * k], [x - 40 * k, y + 230 * k]], q); put(x, y, k, () => {
    const w = 25; for (const s of [-1, 1]) for (let n = 0; n < 3; n++) oval(s * (30 + n * 17), 40 + (n % 2) * 5 + Math.sin(now * 0.5 + n) * 1.5, 24, 9, 'rgba(255,252,244,.55)');
    g.beginPath(); g.moveTo(-w - 7, 38); g.lineTo(-w - 7, -18); g.quadraticCurveTo(-w - 7, -48, 0, -48); g.quadraticCurveTo(w + 7, -48, w + 7, -18); g.lineTo(w + 7, 38); g.closePath(); g.fillStyle = GOLD; g.fill();
    g.beginPath(); g.moveTo(-w, 38); g.lineTo(-w, -17); g.quadraticCurveTo(-w, -41, 0, -41); g.quadraticCurveTo(w, -41, w, -17); g.lineTo(w, 38); g.closePath(); g.fillStyle = '#fffaf0'; g.fill(); glow(0, 0, 60, 0.8, '255,252,240');
    for (const s of [-1, 1]) { const e = lerp(0, 30, open), i = lerp(0, w, open); poly([[s * i, 38], [s * (i + (open > 0.05 ? e : 0)), 46], [s * (i + e), -24], [s * i, -30]], '#caa050'); if (open > 0.4) for (const u of [-14, 6, 24]) limb([[s * (i + 5), u], [s * (i + e - 5), u + 3]], HI, 1.6); if (open <= 0.05) box(s < 0 ? -w : 0, -34, w, 72, '#caa050'); } }); }); };
  function isle(v, now, { time = 'day', door: d = 0, still = 0 } = {}) {
    const t = (c) => tone(c, time), kind = time; sky(kind, v, now, { sun: time === 'day' ? [70, 20, 13] : time === 'night' ? [90, 6, 12] : [60, 138, 17], hills: null });
    lens(v, 0.2, () => ridge(158, 17, t('#a9b6c4'), 0.012, 2)); lens(v, 0.28, () => ridge(160, 9, t('#8a9db0'), 0.019, 5));
    if (d > 0.01) lens(v, 0.5, () => door(DOOR[0], DOOR[1], 0.72, now, d, cl(d * 3)));
    surf(v, now * (1 - still * 0.9), time);
    lens(v, 1, () => {
      // 岩壁与山洞
      const c = t('#b39a80'), e = t('#94795f'), f = t('#c9b294');
      poly([[318, 246], [330, 204], [316, 168], [344, 132], [338, 86], [376, 44], [420, 16], [500, -24], [640, -54], [900, -100], [1900, -170], [1900, 1200], [318, 1200]], c);
      poly([[330, 204], [316, 168], [344, 132], [358, 150], [350, 190], [364, 246], [318, 246]], f); poly([[338, 86], [376, 44], [392, 76], [372, 112], [384, 150], [358, 150], [344, 132]], e);
      poly([[420, 16], [500, -24], [520, 30], [488, 70], [500, 120], [462, 96], [440, 50]], f); poly([[520, 30], [640, -54], [700, 10], [660, 90], [600, 70]], e); poly([[700, 10], [900, -100], [960, 40], [820, 120]], f); poly([[960, 40], [1200, -110], [1300, 60], [1100, 140]], e);
      curve([[396, 246], [390, 160, 440, 156], [496, 158, 490, 246]], t('#3c3036')); curve([[410, 246], [406, 178, 442, 174], [482, 176, 478, 246]], t('#2a2229')); if (time === 'night' || time === 'dusk') S.oil(424, 244, 0.9, now, 1);
      // 沙石滩，左边伸进水里
      g.beginPath(); g.moveTo(-60, 330); for (let n = 0; n <= 10; n++) g.lineTo(-40 + n * 15, 292 - n * 5.2 + Math.sin(now * 0.9 * (1 - still) + n) * 1.2); g.lineTo(150, 237); g.lineTo(1900, 236); g.lineTo(1900, 1300); g.lineTo(-60, 1300); g.closePath(); g.fillStyle = t('#d3bd97'); g.fill();
      limb(Array.from({ length: 11 }, (_, n) => [-40 + n * 15, 290 - n * 5.2 + Math.sin(now * 0.9 * (1 - still) + n) * 1.2]), 'rgba(255,255,255,.65)', 3);
      for (let n = 0; n < 34; n++) { const x = 60 + RN[n + 9] * 700, y = 252 + RN[n + 60] * 60; oval(x, y, 4 + RN[n] * 6, 2, t(n % 2 ? '#b9a27d' : '#c7b088')); }
      for (const [x, y, k] of [[134, 244, 0.42], [362, 246, 0.9], [548, 246, 1.2], [690, 250, 1.6], [60, 268, 0.6]]) S.rock(x, y, k, c, e);
      S.bush(516, 246, 0.8, t('#7f8a5a')); S.bush(350, 128, 0.42, t('#7f8a5a'));
      // 写字的石板
      poly([[256, 212], [318, 210], [322, 219], [254, 221]], f); poly([[262, 220], [314, 219], [306, 244], [270, 244]], e); poly([[222, 230], [250, 229], [254, 244], [218, 244]], e); poly([[220, 226], [252, 225], [252, 232], [220, 232]], f);
    });
  }
  /** 石板上摊开的书卷、墨水、笔 */
  const desk = (now, { open = 1, time = 'day' } = {}) => { A.scroll(286, 206, 0.8, open); put(310, 210, 1, () => { oval(0, -4, 5, 5, tone('#4a3a36', time)); oval(0, -8, 3.6, 1.4, '#1c1820'); }); };
  function strait(v, now, { time = 'day', lit = 0, boat = 0 } = {}) {
    const t = (c) => tone(c, time); sky(time, v, now, { sun: time === 'night' ? [320, -10, 12] : [330, 30, 13], hills: null });
    lens(v, 0.3, () => { ridge(112, 34, t('#9aa6b8'), 0.009, 1); ridge(122, 20, t('#8a8f98'), 0.014, 3); });
    lens(v, 0.6, () => { box(-1700, 138, 3800, 1300, waters[time][1]); poly([[-1500, 140], [-60, 141], [60, 144], [150, 150], [260, 147], [380, 156], [520, 152], [700, 160], [1900, 156], [1900, 118], [-1500, 118]], t('#b9a880'));
      for (let n = 0; n < 7; n++) { const x = 32 + n * 56, y = 140 + (n % 3) * 4, on = cl(lit - n); for (let q = 0; q < 6; q++) { const w = 6 + RN[n * 7 + q] * 5, h = 7 + RN[n * 9 + q] * 9; box(x - 18 + q * 6, y - h, w, h, t(q % 2 ? '#e6d3ae' : '#cdb58c')); } poly([[x - 7, y - 16], [x + 1, y - 21], [x + 9, y - 16]], t('#b8704f')); if (on > 0.02) { glow(x, y - 7, 34, 0.85 * on, '255,206,120'); for (const u of [-11, 0, 10]) box(x + u, y - 7, 2.6, 3.4, `rgba(255,236,170,${on})`); } } });
    for (let k = 1; k < 5; k++) lens(v, 0.64 + k * 0.08, () => { box(-1700, 162 + k * 16, 3800, 1200, waters[time][k]); S.sea(k, now, { base: 146 + k * 3, c: waters[time][k] }); });
    if (boat > 0.001) lens(v, 1, () => { const x = lerp(96, 330, boat), y = lerp(226, 176, boat), k = lerp(0.42, 0.2, boat); S.ship(x, y, k, { sail: 1, now, rot: Math.sin(now * 1.2) * 0.03 }); });
    lens(v, 1, () => { const c = t('#a98f72'), e = t('#8a7058'); poly([[-1500, 500], [-1500, 170], [-420, 176], [-260, 160], [-170, 186], [-96, 170], [-40, 196], [12, 210], [44, 232], [80, 250], [70, 500]], c); poly([[-260, 160], [-170, 186], [-150, 260], [-240, 300]], e); poly([[-96, 170], [-40, 196], [-30, 270], [-86, 300]], e); for (const [x, y] of [[-60, 214], [-6, 226], [-130, 210], [24, 244]]) S.bush(x, y, 0.42, t('#7f8a5a')); });
  }
  /** 低头看写字的石板 */
  function page(v, now, { lines = 0, hand = 1, light = 0.4, time = 'day', head = 0 } = {}) {
    const t = (c) => tone(c, time); wash([t('#a08a72'), t('#8a745e')]); lens(v, 1, () => {
      for (let n = 0; n < 60; n++) oval(-500 + RN[n] * 1500, -260 + RN[n + 80] * 760, 10 + RN[n + 160] * 26, 3 + RN[n + 200] * 4, n % 2 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.07)');
      box(-404, 44, 1130, 176, 'rgba(40,24,20,.28)', 4); box(-400, 36, 1120, 176, t('#efe1bb')); for (const x of [-400, 720]) { box(x - 14, 26, 28, 196, t('#d9c28e'), 8); box(x - 5, 14, 10, 220, t('#8a5a34'), 4); }
      const row = (x0, y, w, a, s) => { let x = x0; for (let n = 0; x < x0 + w; n++) { const u = 5 + RN[(s + n * 3) % 500] * 13; limb([[x, y + Math.sin(n + s) * 1.2], [x + u * 0.4, y - 2.4 + RN[(s + n) % 500] * 3], [x + u, y + Math.cos(n * 2 + s) * 1.4]], `rgba(74,48,38,${a})`, 1.9); x += u + 5; } };
      for (const x0 of [-380, -190]) for (let r = 0; r < 9; r++) row(x0, 58 + r * 16, 150, 0.6, x0 + 400 + r * 17);
      const tot = lines * 9, cur = Math.min(8, Math.floor(tot)); for (let r = 0; r < 9; r++) { const u = cl(tot - r); if (u > 0.02) row(20, 58 + r * 16, 190 * u, 0.85, r * 23 + 5); }
      if (light > 0) glow(170, 96, 230, 0.55 * light, '255,244,206');
      if (hand > 0.02) { const u = lines >= 1 ? 1 : cl(tot - cur), hx = 24 + 190 * u + Math.sin(now * 7) * 1.4, hy = 58 + cur * 16 + Math.cos(now * 9) * 1; limb([[hx, hy], [hx + 34, hy - 40]], '#b98d5a', 3.4); limb([[hx, hy], [hx + 4, hy - 5]], '#2a1c1a', 2.4); const sk = '#a8714a'; limb([[hx + 150, hy + 150], [hx + 62, hy + 40]], '#7fa06a', 40); limb([[hx + 66, hy + 44], [hx + 44, hy + 16]], sk, 19); oval(hx + 32, hy + 4, 18, 14, sk, 0.7); limb([[hx + 24, hy - 4], [hx + 13, hy - 13]], sk, 7); limb([[hx + 30, hy - 10], [hx + 17, hy - 19]], sk, 7); limb([[hx + 20, hy + 9], [hx + 9, hy - 6]], '#94603d', 7); limb([[hx + 78, hy + 74], [hx + 56, hy + 44]], '#e8cf9a', 4); }
      if (head) oval(420, 240, 150, 60, 'rgba(30,20,30,.2)');
      put(-440, 120, 1, () => {});
    });
  }

  // ── 灯台 ──
  const stand = (x, y, h, now, lit = 1, a = 1) => fade(a, () => { if (lit > 0.02) glow(x, y - h - 6, h * 0.62, 0.7 * lit, '255,206,120'); poly([[x - h * 0.17, y], [x + h * 0.17, y], [x + h * 0.05, y - h * 0.09], [x - h * 0.05, y - h * 0.09]], DK); limb([[x, y - h * 0.08], [x, y - h * 0.9]], GOLD, h * 0.05); limb([[x - h * 0.008, y - h * 0.1], [x - h * 0.008, y - h * 0.88]], HI, h * 0.014); for (const u of [0.3, 0.56, 0.78]) oval(x, y - h * u, h * 0.055, h * 0.03, HI); poly([[x - h * 0.11, y - h * 0.95], [x + h * 0.11, y - h * 0.95], [x + h * 0.04, y - h * 0.86], [x - h * 0.04, y - h * 0.86]], GOLD); limb([[x - h * 0.11, y - h * 0.95], [x + h * 0.11, y - h * 0.95]], HI, h * 0.02); if (lit > 0.02) { const f = Math.sin(now * 5 + x) * h * 0.008, q = h * 0.17 * lit; curve([[x + f, y - h * 0.96 - q], [x + h * 0.06, y - h * 1.0, x, y - h * 0.955], [x - h * 0.06, y - h * 1.0, x + f, y - h * 0.96 - q]], '#fff0b8'); } });
  const SPOTS = [[-74, 252, 132], [0, 240, 118], [64, 232, 106], [122, 227, 98], [288, 228, 98], [348, 234, 108], [420, 246, 124]];
  /** 七个灯台；only 不为空时只亮某几个（0–6） */
  function lamps(v, now, { lit = 1, warm = 1, only = null } = {}) {
    wash(['#120f2a', '#2a2148', mix('#4a3658', '#7a5668', cl(warm))]); lens(v, 0.12, () => stars(0.7, now)); lens(v, 1, () => { box(-1600, 226, 3600, 1300, mix('#2c2242', '#4a3650', cl(warm))); for (const [x, y, h] of SPOTS) if (lit > 0) { g.save(); g.translate(x, y); g.scale(1, 0.16); glow(0, 0, h * 0.8, 0.4 * lit, '255,206,120'); g.restore(); } SPOTS.forEach(([x, y, h], n) => stand(x, y, h, now, only ? (only.includes(n) ? lit : 0.12) : lit)); });
  }

  // ── 活物 ──
  /** 一扇翅膀：从 (0,0) 往角度 t 张开；翅膀上是细长的金色闪光 */
  const wing = (x, y, len, t, c, d, now, n = 7, sp = 0.115) => { for (let i = n - 1; i >= 0; i--) { const u = t + (i - (n - 1) / 2) * sp, l = len * (1 - Math.abs(i - n * 0.35) * 0.055), cx = Math.cos(u), cy = Math.sin(u), w = len * 0.1, ex = x + cx * l, ey = y + cy * l; curve([[x, y], [x + cx * l * 0.6 - cy * w, y + cy * l * 0.6 + cx * w, ex, ey], [x + cx * l * 0.6 + cy * w, y + cy * l * 0.6 - cx * w, x, y]], i % 2 ? c : d); } for (let i = 0; i < n; i++) { const u = t + (i - (n - 1) / 2) * sp; for (const q of [0.5, 0.74]) { const r = len * (q + (i % 2) * 0.07), k = 0.55 + 0.45 * Math.sin(now * 1.7 + i * 2.3 + q * 9 + x); oval(x + Math.cos(u) * r, y + Math.sin(u) * r, len * 0.032, len * 0.012, `rgba(255,232,150,${0.35 + 0.6 * k})`, u); } } };
  const HUE = { lion: ['#f0cf8a', '#d9ab5c'], calf: ['#e6b79a', '#c98f70'], man: ['#dfe4f6', '#b9c3e4'], eagle: ['#c9a57c', '#a07c54'] };
  const face = { // 头，中心 (0, 0)，半径约 17
    lion: () => { for (let n = 0; n < 12; n++) { const t = n * Math.PI / 6; oval(Math.cos(t) * 15, Math.sin(t) * 16, 8, 8, n % 2 ? '#8a4a26' : '#a05c30'); } oval(0, 0, 18, 18, '#8a4a26'); oval(-10, -13, 4.4, 4.4, '#d99c4c'); oval(10, -13, 4.4, 4.4, '#d99c4c'); oval(0, -1, 12.6, 13, '#e0a850'); oval(0, 6, 8, 6.4, '#f0cf90'); poly([[-3.4, 1.6], [3.4, 1.6], [0, 5]], '#4a2a20'); limb([[0, 5], [0, 8]], '#8a5a30', 1.2); limb([[-4, 9.4], [0, 8], [4, 9.4]], '#8a5a30', 1.3); for (const s of [-1, 1]) limb([[s * 3.4, -3.6], [s * 7.6, -4.4]], '#3a2220', 1.8); },
    calf: () => { for (const s of [-1, 1]) { oval(s * 17, -5, 8, 4, '#a05c3c', s * 0.35); oval(s * 17, -4.6, 5, 2.2, '#e0a890', s * 0.35); curve([[s * 6, -13], [s * 13, -16, s * 12, -24], [s * 8, -17, s * 3, -14]], '#f3e6c8'); } oval(0, -4, 11.6, 13, '#b9704a'); oval(0, 9, 8.6, 9, '#b9704a'); oval(0, -9, 5, 6, '#e9c3a4'); oval(0, 12, 8.8, 6.6, '#f0d4bc'); for (const s of [-1, 1]) { oval(s * 3, 11, 1.4, 1.9, '#6a3f34'); limb([[s * 4.6, -2], [s * 8.4, -2.6]], '#3a2220', 1.8); } },
    man: () => { oval(0, -3, 14.4, 16, '#3a2a28'); oval(0, 1, 11, 13.4, '#c08a60'); poly([[-12, -4], [-7, -13], [7, -13], [12, -4], [4, -8], [-4, -8]], '#3a2a28'); limb([[-12.6, -6.4], [0, -10.4], [12.6, -6.4]], '#f4cf7d', 2.6); },
    eagle: () => { curve([[-13, 14], [-17, -12, 0, -15], [15, -14, 13, 14]], '#f3ead6'); oval(0, 0, 12.6, 14, '#f8f1e0'); curve([[3, -5], [20, -7, 19, 7], [13, 1, 4, 4]], '#e6a838'); limb([[4, 0], [15, 0]], '#b9781f', 1.1); limb([[0, -6.4], [5.4, -4.6]], '#3a2220', 2); for (let n = 0; n < 5; n++) limb([[-10 + n * 4.6, 9], [-11 + n * 5, 15]], '#d9c8a4', 1.6); },
  };
  /** 一个活物，底在 (x, y)，高约 120k：六个翅膀，两只向上、两只向两边、两只垂下来遮住身子 */
  const creature = (kind, x, y, k = 1, now = 0, { a = 1, spread = 1 } = {}) => { if (a <= 0.01) return; fade(a, () => put(x, y + Math.sin(now * 0.8 + x) * 1.6, k, () => { const [c, d] = HUE[kind], f = Math.sin(now * 1.1 + x) * 0.06, w = kind === 'eagle' ? 1.18 : 1; glow(0, -62, 92, 0.42, '255,232,180'); for (const s of [-1, 1]) { const m = (t) => (s > 0 ? t : Math.PI - t); wing(s * 8, -62, 66 * w, m(-1.12 + f), d, c, now, 7, 0.12); wing(s * 9, -54, 74 * w * lerp(0.6, 1, spread), m(-0.22 - f), c, d, now + 1, 7, 0.11); } curve([[-13, -66], [-22, -30, -15, -4], [0, 4, 15, -4], [22, -30, 13, -66]], d); for (const s of [-1, 1]) wing(s * 5, -58, 60, s > 0 ? 1.36 + f : Math.PI - 1.36 - f, c, d, now + 2, 6, 0.13); put(0, -76, 1, face[kind]); })); };

  // ── 长老 ──
  const crown = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-8, 0], [8, 0], [9, -9], [4, -5], [0, -11], [-4, -5], [-9, -9]], '#f0c04a'); limb([[-8, -1], [8, -1]], HI, 1.8); }, rot);
  /** 远处的一位长老，底 (x, y)；dir 朝哪边俯下去 */
  const elder = (x, y, k = 1, { bow = 0, crown: c = 1, dir = 1, seat = 1, harp = 0 } = {}) => put(x, y, k, () => { if (seat) { box(-12, -46, 24, 46, DK, 4); box(-10, -44, 20, 40, GOLD, 3); oval(-10, -47, 2.6, 2.6, HI); oval(10, -47, 2.6, 2.6, HI); } const q = cl(bow), hx = lerp(0, 24, q), hy = lerp(-39, -7, q); if (q > 0.04) curve([[lerp(-9, -6, q), 0], [lerp(-9, -4, q), lerp(-30, -16, q), hx - 2, hy + 3], [lerp(8, 20, q), lerp(-22, -6, q), lerp(11, 26, q), 0]], '#fbf7ec'); else { poly([[-8, -31], [8, -31], [11, 0], [-11, 0]], '#fbf7ec'); poly([[-8, -31], [-2, -31], [-4, 0], [-11, 0]], '#ddd5c4'); limb([[-7, -30], [7, -30]], '#fbf7ec', 4); limb([[-9, -16], [9, -16]], '#e6bd62', 2.4); } oval(hx, hy, 5, 5.6, '#a8714a'); oval(hx - 0.6, hy - 2.4, 5.2, 4, '#efe9dd'); oval(hx + 0.8, hy + 4, 3.6, 4.4, '#efe9dd'); if (harp && q < 0.4) { curve([[9, -26], [20, -30, 19, -10], [13, -8, 9, -12]], DK); for (let n = 0; n < 3; n++) limb([[11 + n * 2.6, -24], [11 + n * 2.6, -12]], HI, 0.8); } if (c > 0.02) fade(c, () => crown(hx, hy - 5, 0.62)); }, 0, dir);
  const SEATS = []; for (let r = 0; r < 2; r++) for (let j = 0; j < 6; j++) for (const s of [-1, 1]) SEATS.push([200 + s * (152 + j * 30 + r * 14), 196 + j * 7 + r * 24, 0.8 + r * 0.14 + j * 0.025, s]);
  SEATS.sort((a, b) => a[1] - b[1]);

  // ── 封着七印的书卷 ──
  /** 中点 (x, y)，长约 84k。broken 0–7 揭开了几个；open 0–1 展开 */
  const book = (x, y, k = 1, { broken = 0, open = 0, a = 1, rot = 0 } = {}) => { if (a <= 0.01) return; fade(a, () => { glow(x, y, 70 * k, 0.4, '255,240,200'); put(x, y, k, () => { const h = 11 + open * 40; if (open > 0.01) { box(-42, 0, 84, h, '#f4e8c8'); for (let n = 0; n * 7 + 14 < h; n++) limb([[-34, 13 + n * 7], [32 - (n % 3) * 9, 13 + n * 7]], 'rgba(96,66,48,.45)', 1.4); box(-44, h - 4, 88, 10, '#dcc694', 5); } box(-44, -11, 88, 22, '#ecdcb2', 10); box(-44, 1, 88, 10, '#d3bb86', 5); for (let n = 0; n < 9; n++) limb([[-36 + n * 9, -6], [-31 + n * 9, -6.4]], 'rgba(96,66,48,.4)', 1.2); for (const s of [-1, 1]) { box(s * 44 - 3, -8, 6, 16, '#8a5a34', 2); oval(s * 49, 0, 3.4, 4.4, '#b98d5a'); } for (let n = 0; n < 7; n++) { const u = -33 + n * 11, q = cl(broken - n); if (q < 0.98) { limb([[u, -11], [u, 11]], '#8a4a34', 1.8); put(u, 2 + q * 26, 1, () => { oval(-q * 5, 0, 4.8, 5.2, '#b8322c'); if (q < 0.02) { oval(-1, -1.2, 2.6, 2.6, '#d9584a'); } else oval(q * 6, 2, 2.6, 3, '#d9584a'); }, q * 1.2); } } }, rot); }); };

  // ── 天上 ──
  function heaven(v, now, { light = 1, bow = 1, seats = 1, kneel = 0, cast = 0, fires = 1, living = 1, flash = 0, host = 0, book: b = 0, broken = 0, harps = 0, back = 0 } = {}) {
    const { x: X0, throne: ty, light: ly } = HEAVEN; wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => stars(0.9, now));
    lens(v, 0.3, () => { for (let n = 0; n < 16; n++) oval(-560 + n * 104 + Math.sin(now * 0.2 + n) * 5, 168 + (n % 3) * 13, 104, 24, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); });
    if (host > 0.02) lens(v, 0.7, () => { for (let n = 0; n < 200; n++) { const u = m1(n * 0.618034), r = Math.floor(n / 25), x = 200 + (u - 0.5) * 1300, y = 150 - r * 25 + Math.sin(u * Math.PI * 5 + r) * 8 - Math.abs(x - 200) * 0.05, q = ramp(host, (r / 8) * 0.7, (r / 8) * 0.7 + 0.3); if (q > 0.02 && Math.hypot((x - 200), (y - 90)) > 70) { oval(x, y, 2.5, 6.4, `rgba(255,250,232,${q * (0.6 + 0.35 * Math.sin(now * 1.5 + n))})`); if (n % 14 === 0) glow(x, y, 32, 0.4 * q, '255,248,224'); } } });
    lens(v, 1, () => {
      // 玻璃海
      const q = g.createLinearGradient(0, 200, 0, 420); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, 204, 3600, 1300, q); g.save(); g.translate(X0, 214); g.scale(1, 0.55); glow(0, 0, 230, 0.75 * light, '255,250,230'); g.restore();
      for (let n = 0; n < 30; n++) { const y = 212 + Math.pow(RN[n + 11], 1.6) * 150, x = -420 + RN[n + 41] * 1240, w = 16 + RN[n] * 60; limb([[x - w, y], [x + w, y]], `rgba(255,255,255,${0.16 + 0.12 * Math.sin(now * 0.7 + n)})`, 1.2 + RN[n + 5] * 1.6); }
      if (seats > 0.02) SEATS.forEach(([x, y, k, s], n) => { const u = ramp(seats, (n / 24) * 0.6, (n / 24) * 0.6 + 0.4); if (u > 0.02) fade(u, () => elder(x, y, k, { bow: kneel, crown: cast > 0.02 ? 0 : 1, dir: -s, harp: harps })); });
      glow(X0, ly, 190, 0.5 * light, '255,214,190');
      // 虹：像绿宝石，一整道立着
      if (bow > 0.02) for (const [r, c, w] of [[132, '38,158,98', 11], [122, '64,196,128', 10], [113, '132,232,172', 8]]) { g.beginPath(); g.arc(X0, ty + 10, r, Math.PI, Math.PI * (1 + cl(bow))); g.strokeStyle = `rgba(${c},.72)`; g.lineWidth = w; g.lineCap = 'butt'; g.stroke(); }
      // 宝座：台阶、椅背，坐着的那一位只有光
      for (let n = 0; n < 3; n++) box(X0 - 66 + n * 10, 204 - n * 8, 132 - n * 20, 9, ['#c99a4a', '#dcb25e', '#efcd84'][n], 2);
      box(X0 - 36, 92, 72, 98, DK, 6); box(X0 - 31, 97, 62, 88, '#a8433f', 4); for (const s of [-1, 1]) { box(X0 + s * 40 - 5, 84, 10, 104, GOLD, 3); box(X0 + s * 40 - 1.6, 88, 2.4, 96, HI); oval(X0 + s * 40, 80, 7, 7, GOLD); oval(X0 + s * 40 - 1.6, 78, 2.2, 2.2, HI); box(X0 + s * 46 - 8, 146, 16, 8, HI, 3); box(X0 + s * 46 - 5, 152, 10, 34, GOLD, 2); } poly([[X0 - 38, 94], [X0, 66], [X0 + 38, 94]], GOLD); box(X0 - 44, 176, 88, 13, GOLD, 3);
      if (light > 0.02) { g.save(); g.translate(X0, ly); g.scale(0.62, 1); glow(0, 0, 120, 0.7 * light, '255,196,170'); glow(0, 0, 100, 0.95 * light, '255,244,226'); glow(0, 0, 72, light, '255,255,255'); g.restore(); }
      if (flash > 0.02) for (let n = 0; n < 4; n++) { const s = n % 2 ? 1 : -1, on = Math.max(0, Math.sin(now * 2.6 + n * 1.7)); if (on > 0.55) { const P = [[X0 + s * 30, 100 - n * 6]]; for (let i = 1; i < 6; i++) P.push([X0 + s * (30 + i * 34), 100 - n * 14 - i * 13 + (i % 2 ? 15 : -9)]); limb(P, `rgba(255,250,210,${flash * on})`, 2.8); } }
      if (fires > 0.02) for (let n = 0; n < 7; n++) { const u = cl(fires * 7 - n), x = X0 + (n - 3) * 20, y = 226 - Math.abs(n - 3) * 2; if (u > 0) stand(x, y, 30, now + n, u); }
      if (cast > 0.02) SEATS.forEach(([x, y, k, s], n) => { const u = ramp(cast, RN[n] * 0.3, 0.7 + RN[n] * 0.3), tx = X0 + (((n * 7) % 24) - 11.5) * 7.2, tyy = 233 + (n % 3) * 7; crown(lerp(x - s * 20 * k, tx, u), lerp(y - 8, tyy, u) - Math.sin(Math.PI * u) * 14, 0.62); });
      if (living > 0.02) HEAVEN.creatures.forEach(([c, x, y], n) => creature(c, x, y, 0.62, now, { a: ramp(living, n * 0.2, n * 0.2 + 0.4) }));
      if (b > 0.02) book(X0 + 44, 138, 0.42, { a: b, broken });
    });
  }

  // ── 马 ──
  const COAT = { white: ['#f7f2e8', '#d9d0c2', '#fffaf0', '#b9a992'], red: ['#c8472f', '#9c3322', '#f08a4a', '#6f2218'], black: ['#332c3c', '#221d2a', '#5a5068', '#17131d'], pale: ['#aec49a', '#89a278', '#d3e0c0', '#66805c'] };
  /** 一匹奔跑的马和骑马的（披斗篷的影子），头朝右，脚底约 (x, y)。go 0 站着 1 跑；horse 颜色决定手里的东西：弓 / 大刀 / 天平 / 空手。item 0–1 那样东西出来多少，crownOn 头上的冠 */
  const rider = (kind, x, y, k = 1, now = 0, { go = 1, item = 1, crownOn = 0, a = 1, tip = 0 } = {}) => { if (a <= 0.01) return; const [c, d, h, m] = COAT[kind], t = now * 7, bob = go * Math.sin(t) * 3; fade(a, () => put(x, y - go * 4 + bob, k, () => {
    const leg = (hx, ph, front, col) => { const s = Math.sin(t + ph) * go, u = Math.max(0, Math.cos(t + ph)) * go; const kx = hx + s * 17 + (front ? 5 : -2), ky = -27 - u * 7, fx = hx + s * 30 + (front ? u * 7 : -u * 9), fy = -3 - u * 14; limb([[hx, -52], [kx, ky]], col, 11); limb([[kx, ky], [fx, fy]], col, 7); limb([[fx - 1, fy], [fx + 5, fy + 1]], m, 6); };
    leg(-30, 0.4, 0, d); leg(30, 3.4, 1, d);
    const w = (n) => Math.sin(now * 5 + n) * 4; curve([[-44, -66], [-74, -78 + w(0), -96, -52 + w(1)], [-76, -56 + w(2), -84, -40 + w(3)], [-58, -44, -42, -54]], m);
    oval(-2, -60, 47, 19, c); oval(-30, -62, 21, 20, c); oval(28, -62, 20, 19, c); limb([[-32, -46], [18, -44]], d, 5); curve([[14, -72], [34, -100, 52, -114], [66, -112, 62, -98], [54, -78, 46, -52], [30, -48, 14, -72]], c);
    curve([[48, -110], [62, -120, 72, -106], [86, -94, 88, -84], [84, -76, 76, -78], [66, -86, 56, -90], [48, -96, 48, -110]], c); poly([[52, -112], [54, -126], [61, -114]], c); limb([[76, -80], [85, -82]], d, 2); limb([[66, -102], [70, -101]], '#17131d', 2.6);
    for (let n = 0; n < 6; n++) { const u = n / 5, px = lerp(54, 16, u), py = lerp(-114, -74, u); curve([[px, py], [px - 10, py - 12 + w(n) * 0.6, px - 25, py - 4 + w(n)], [px - 12, py + 4, px - 3, py + 11]], n % 2 ? m : d); }
    limb([[62, -96], [74, -88]], '#8a5a34', 2); limb([[70, -88], [40, -78], [12, -84]], '#8a5a34', 1.8);
    leg(-20, 2.2, 0, c); leg(38, 5.1, 1, c); poly([[-16, -76], [16, -76], [20, -58], [-20, -58]], kind === 'pale' ? '#6f7f6a' : '#7a3f4a');
    // 骑马的：斗篷往后飘，没有脸
    const K0 = kind === 'white' ? '#5a5f86' : kind === 'red' ? '#4a2430' : kind === 'black' ? '#6a5f7a' : '#56645a', K1 = mix(K0, '#141020', 0.4); curve([[2, -118], [-34, -112 + w(1), -62, -84 + w(2)], [-48, -76 + w(3), -56, -62 + w(4)], [-22, -68, -8, -70]], K1); limb([[4, -76], [18, -58], [12, -40]], K1, 11); poly([[-9, -72], [13, -72], [12, -112], [-6, -114]], K0); limb([[-4, -108], [9, -108]], K0, 10); oval(5, -126, 9.6, 11, K0); poly([[-6, -128], [-10, -112], [4, -112]], K0); oval(8, -125, 6, 8, '#1a1522');
    if (crownOn > 0.02) fade(crownOn, () => { glow(5, -140, 30, 0.6); crown(5, -134, 0.95); });
    limb([[4, -106], [20, -92], [32, -96]], K0, 7); oval(33, -96, 4, 4, K1);
    if (item > 0.02) fade(item, () => { if (kind === 'white') S.heldBow(35, -98, 62); else if (kind === 'red') put(33, -98, 1, () => { limb([[0, 5], [0, -4]], '#4a2a20', 5); limb([[-8, -5], [8, -5]], '#e0b060', 3.6); poly([[-4.4, -7], [4.4, -7], [4, -56], [0, -66], [-4, -56]], '#dfe6ee'); limb([[0, -8], [0, -56]], '#a9b6c6', 1.4); }, 0.5); else if (kind === 'black') put(34, -100, 1, () => { limb([[0, 6], [0, -10]], '#e0b060', 3); put(0, -10, 1, () => { limb([[-25, 0], [25, 0]], '#f0c86a', 3); }, tip * 0.25); for (const s of [-1, 1]) { const ex = s * 25 * Math.cos(tip * 0.25), ey = -10 + s * 25 * Math.sin(tip * 0.25); limb([[ex - 9, ey + 22], [ex, ey], [ex + 9, ey + 22]], '#e0b060', 1.2); curve([[ex - 11, ey + 22], [ex, ey + 33, ex + 11, ey + 22]], '#f0c86a'); } }); });
  })); };
  /** 一条马路上的尘土，跟在马后面 */
  const trail = (x, y, now, c = '220,190,150', a = 0.4) => { for (let n = 0; n < 10; n++) { const u = m1(now * 0.9 + n / 10); oval(x - 40 - u * 170, y - 4 - u * 16 + (n % 3) * 4, 10 + u * 24, 5 + u * 9, `rgba(${c},${a * (1 - u)})`); } };

  // ── 祭坛 ──
  /** 天上的祭坛，底中点 (x, y)。souls 0–1 底下亮起的小光；robes 0–1 白袍降下来盖住每一点光 */
  const altar = (x, y, k = 1, now = 0, { souls = 0, robes = 0, fire = 1 } = {}) => put(x, y, k, () => { glow(0, -84, 150, 0.45, '255,214,150');
    box(-78, -96, 156, 14, HI, 3); box(-70, -84, 140, 12, GOLD, 2); for (const s of [-1, 1]) { curve([[s * 78, -96], [s * 92, -104, s * 86, -122], [s * 78, -112, s * 62, -96]], GOLD); box(s * 62 - 9, -74, 18, 74, GOLD, 3); box(s * 62 - 6, -70, 4, 66, HI); } box(-54, -74, 108, 74, '#2a2140'); box(-88, -2, 176, 10, DK, 3); if (fire > 0.02) blaze(0, -96, 62, 34 * fire, now);
    g.save(); g.beginPath(); g.rect(-54, -74, 108, 74); g.clip(); for (let n = 0; n < 22; n++) { const u = -45 + (n % 8) * 12 + (n > 15 ? 14 : n > 7 ? 6 : 0), w = -14 - Math.floor(n / 8) * 20, on = ramp(souls, (n / 22) * 0.6, (n / 22) * 0.6 + 0.4), q = ramp(robes, (n / 22) * 0.6, (n / 22) * 0.6 + 0.4); if (on < 0.02) continue; const f = Math.sin(now * 2 + n * 1.7); glow(u, w, 15, 0.6 * on, '255,226,170'); if (q < 0.98) curve([[u, w - 9 - f], [u + 5, w + 1, u, w + 4], [u - 5, w + 1, u, w - 9 - f]], `rgba(255,240,200,${on * (1 - q)})`); if (q > 0.02) fade(q, () => { const dy = -(1 - q) * 70; poly([[u - 3, w - 9 + dy], [u + 3, w - 9 + dy], [u + 6, w + 7 + dy], [u - 6, w + 7 + dy]], '#fffaf0'); limb([[u - 7, w - 3 + dy], [u, w - 8 + dy], [u + 7, w - 3 + dy]], '#fffaf0', 3); }); } g.restore(); });

  return { X, A, the, star, seven, lamb, door, isle, desk, strait, page, stand, SPOTS, lamps, wing, creature, crown, elder, SEATS, book, heaven, rider, trail, altar, waters, surf, tone, mix, curve };
}
