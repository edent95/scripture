// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《但以理书》第 6 章故事版的画面：改不了的禁令、朝着耶路撒冷的窗、封了口的一夜。
// 光的说法：但以理 = 金；大利乌王 = 紫，上面一顶小冠；要告他的总长和总督 = 红；别的人 = 蓝白。灭了的光只剩一圈。
// 上帝和他的使者没有样子，只有光。耶路撒冷在西边：窗外是落日的方向。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

const KING = '190,150,232', FOE = '232,112,88', SAND = '214,190,142', CYRUS = '136,200,206';

export const BEATS = [
  { at: '玛代人大利乌接受了王国', set: 'throne', dur: 5, p: {} },
  { at: '一百二十个总督', set: 'realm', dur: 7, p: { net: 1 } },
  { at: '他越来越出众', set: 'realm', dur: 5.5, p: { net: 1, rise: 1 } },
  { at: '一点错处也找不到', set: 'desk', dur: 7, p: { look: 1 }, sweep: 1 },
  { at: '除非在他的上帝的律法上找到', set: 'desk', dur: 5.5, p: { look: 1, law: 1 } },
  { at: '他们一起拥到王面前', set: 'hall', dur: 5, p: { foe: 1 } },
  { at: '向任何神或任何人祈求什么', set: 'ban', dur: 7, p: {} },
  { at: '在这份文书上签押了', set: 'seal', dur: 5.5, p: {} },
  { at: '窗户朝着耶路撒冷开着', set: 'upper', dur: 5.5, p: { home: 1 } },
  { at: '他每天三次，双膝跪下', set: 'upper', dur: 8, p: { home: 1 }, thrice: 1 },
  { at: '看见但以理正在', set: 'street', dur: 5.5, p: {} },
  { at: '你不是签押了一条禁令吗', set: 'court', dur: 5, p: { doc: 1 } },
  { at: '这时才说', set: 'court', dur: 6, p: { doc: 1, tell: 1 } },
  { at: '一直想办法，直到日落', set: 'dusk', dur: 7, p: { sun: 1 }, pace: 1 },
  { at: '那些人又拥到王面前', set: 'dusk', dur: 5, p: { sun: 1, foe: 1 } },
  { at: '扔进了狮子坑。', set: 'pit', dur: 5.5, p: { dan: 1 } },
  { at: '他会救你', set: 'pit', dur: 5, p: { dan: 1, z: 1 }, call: 1 },
  { at: '拿来一块石头', set: 'mouth', dur: 5, p: { stone: 1 } },
  { at: '贵族们的印把它封住', set: 'mouth', dur: 6, p: { stone: 1, seal: 1 } },
  { at: '他也睡不着', set: 'night', dur: 7, p: {} },
  { at: '天一亮，王就起身', set: 'dash', dur: 5.5, p: {} },
  { at: '用忧愁的声音喊', set: 'pitdawn', dur: 5.5, p: { dan: 1, stone: 1, dark: 1, day: 1 }, call: 1 },
  { at: '但以理对王说话了', set: 'pitdawn', dur: 5, p: { dan: 1, stone: 1, dark: 0.55, day: 1 }, reply: 1 },
  { at: '封住了狮子的口', set: 'lions', dur: 8, p: {} },
  { at: '从坑里拉上来', set: 'pitup', dur: 6.5, p: { dan: 0, day: 1 }, haul: 1 },
  { at: '把那些控告但以理的人', set: 'pitend', dur: 6, p: { day: 1 }, doom: 1 },
  { at: '说各种语言的人', set: 'letters', dur: 6.5, p: {} },
  { at: '因为他是活着的上帝', set: 'living', dur: 7, p: {} },
  { at: '脱离狮子的爪', set: 'paw', dur: 6.5, p: {} },
  { at: '和波斯人古列在位', set: 'reigns', dur: 8, p: {} },
];
const PIT = { z: 0, dan: 0, stone: 0, dark: 0, day: 0 };
const START = { throne: {}, realm: { net: 0, rise: 0 }, desk: { look: 0, law: 0 }, hall: { foe: 0 }, ban: {}, seal: {}, upper: { home: 0 }, street: {}, court: { doc: 0, tell: 0 }, dusk: { sun: 0, foe: 0 }, pit: PIT, mouth: { stone: 0, seal: 0 }, night: {}, dash: {}, pitdawn: { dan: 1, stone: 1, dark: 1, day: 1 }, lions: {}, pitup: { dan: 1, stone: 0, dark: 0.1, day: 1 }, pitend: PIT, letters: {}, living: {}, paw: {}, reigns: {} };

const RND = (() => { const r = seeded(627); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
// 一百二十个总督，撒在全国；每人归三个总长里的一个管
const SATRAPS = (() => { const r = seeded(120), out = []; for (let gap = 1; out.length < 120; gap *= 0.998) { const x = 6 + r() * 388, u = r(), y = 176 + u * 84; if (!out.some((o) => Math.hypot((o[0] - x) / 25, (o[1] - y) / 14) < gap)) out.push([x, y, r(), cl(Math.floor((x + (r() - 0.5) * 30) / 134), 0, 2)]); } return out; })();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const { ground, haze, lion, shape } = props(K);
  const gold = (x, y, a = 1, r = 5) => light(x, y, r, GOLD, a), foe = (x, y, a = 1, r = 3.4) => light(x, y, r, FOE, a), folk = (x, y, a = 1, r = 2.8) => light(x, y, r, LAMP, a);
  const crown = (x, y, k, c = GOLD, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = cl(a); path([[-13, 0], [-13.8, -8.4], [13.8, -8.4], [13, 0]]); g.closePath(); fill('#5a4526'); ink(c, 1, 1.7); seg(-12, -3.4, 12, -3.4, c, 0.8, 0.9); for (const [u, v] of [[-7.5, -6], [0, -6], [7.5, -6]]) { ell(u, v, 2, 2); fill('rgb(255,226,158)'); } });
  const king = (x, y, a = 1, r = 6) => { if (a <= 0.01) return; light(x, y, r, KING, a); crown(x, y - r - 3.5, r / 11, GOLD, a); };
  const rings = (x, y, a, c = GOLD, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const gone = (x, y, a = 1, r = 4) => { ring(x, y, r, PALE, 0.7 * a, 1.1); ring(x, y, r * 1.8, PALE, 0.22 * a, 0.7); };
  const wave = (x, y, dir, now, c, a = 1, n = 4, far = 60, wide = 0.7) => { if (a <= 0.01) return; if (Math.abs(Math.sin(dir)) > 0.8) { for (let m = 0; m < n * 6; m++) { const q = (now * 0.32 * 0.7 + m * 0.618) % 1, e = dir + (((m * 7) % 11) / 5 - 1) * Math.min(wide, 0.8) * 0.8, d = 12 + q * far; ell(x + Math.cos(e) * d, y + Math.sin(e) * d, 1.9 - q * 0.6, 1.9 - q * 0.6); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * Math.min(1, q + 0.1))})`); } return; } /* 往上往下的声音画成散开的细点，不画叠弧 */ for (let m = 0; m < n; m++) { const q = (now * 0.32 + m / n) % 1; g.beginPath(); g.arc(x, y, 9 + q * far, dir - wide, dir + wide); ink(c, 0.95 * Math.sin(Math.PI * Math.min(1, q + 0.15)) * a, 1.4); } };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const prints = (P, t, c, k = 1, gap = 0.05) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.5 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.3, 0.85, q / Math.max(0.05, t))})`); } };
  const sun = (x, y, r, a = 1) => { haze(x, y, r * 5, r * 5, 0.9 * a); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; seg(x + Math.cos(t) * r * 1.25, y + Math.sin(t) * r * 1.25, x + Math.cos(t) * r * (n % 2 ? 1.5 : 1.85), y + Math.sin(t) * r * (n % 2 ? 1.5 : 1.85), '255,226,158', 0.9 * a, 1.2); } g.globalAlpha = a; ell(x, y, r, r); fill('#f6d592'); g.globalAlpha = 1; };

  /** 石柱：柱身有直槽，柱头两层 */
  const column = (x, y0, y1, w = 13) => { g.beginPath(); g.rect(x - w, y0, w * 2, y1 - y0); fill('#1f2a4d'); ink(PALE, 0.9, 1.2); for (let n = -2; n <= 2; n++) seg(x + n * w * 0.36, y0 + 14, x + n * w * 0.36, y1 - 8, PALE, 0.28, 0.8); g.beginPath(); g.rect(x - w - 5, y0 - 9, w * 2 + 10, 9); fill('#2b3762'); ink(GOLD, 0.95, 1.3); g.beginPath(); g.moveTo(x - w - 4, y0); g.quadraticCurveTo(x - w, y0 + 12, x - w, y0 + 14); g.lineTo(x + w, y0 + 14); g.quadraticCurveTo(x + w, y0 + 12, x + w + 4, y0); g.closePath(); fill('#2b3762'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.rect(x - w - 4, y1 - 8, w * 2 + 8, 8); fill('#2b3762'); ink(GOLD, 0.9, 1.1); };
  /** 王宫大殿：两排柱子，地上铺石板 */
  const palace = (now, open = 0) => {
    if (open) { /* 天从柱子之间看得见 */ } else { g.fillStyle = '#10172f'; g.fillRect(L, -400, R - L, 1100); for (let y = -120, m = 0; y < 206; y += 16, m++) { seg(L, y, R, y, PALE, 0.13, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, y + 16, PALE, 0.1, 0.6); } }
    g.fillStyle = '#1a2242'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, GOLD, 0.85, 1.4); for (let n = 1; n < 8; n++) seg(L, 206 + n * (5 + n), R, 206 + n * (5 + n), PALE, 0.22, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 40, 206, 200 + n * 74, 300, PALE, 0.2, 0.7);
    g.fillStyle = '#26305a'; g.fillRect(L, 8, R - L, 22); seg(L, 8, R, 8, GOLD, 0.9, 1.6); seg(L, 30, R, 30, GOLD, 0.9, 1.6); for (let x = L; x < R; x += 22) { ell(x + 11, 19, 4.4, 4.4); ink(GOLD, 0.7, 1); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(x + 11 + Math.cos(t) * 6.6, 19 + Math.sin(t) * 6.6, 1, 1); fill(`rgba(${GOLD},0.6)`); } }
    for (const x of [-340, -240, -140, -40, 48, 352, 440, 540, 640, 740]) column(x, 40, 206);
  };
  /** 王座：台阶、高背、脚凳；(x, y) 是座面中间 */
  const throne = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(-52 - n * 14, 34 + n * 9, 104 + n * 28, 9); fill(['#36406e', '#2d3762', '#252f56'][n]); ink(GOLD, 0.9, 1.1); } path([[-24, 34], [-24, -74], [24, -74], [24, 34]]); g.closePath(); fill('#3a2c52'); ink(GOLD, 1, 1.7); path([[-17, 0], [-17, -66], [17, -66], [17, 0]]); g.closePath(); fill('#4b3768'); ink(GOLD, 0.6, 0.9); for (let n = 0; n < 5; n++) for (let m = 0; m < 3; m++) { ell(-10 + m * 10, -56 + n * 11, 1.5, 1.5); fill(`rgba(${GOLD},0.75)`); } for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 30 - 5, 0, 10, 34); fill('#36406e'); ink(GOLD, 1, 1.2); ell(e * 30, -2, 7, 4.5); fill('#4a5688'); ink(GOLD, 1, 1.2); ell(e * 24, -77, 4.6, 4.6); fill('#8a6a32'); ink(GOLD, 1, 1.2); } g.beginPath(); g.rect(-25, 8, 50, 9); fill('#6a3a4a'); ink(GOLD, 1, 1.2); });
  /** 文书：一卷展开的皮纸，只有一行行短线，没有字。red 是印 */
  const doc = (x, y, k, { a = 1, seals = 0, lit = 0 } = {}) => at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k, k); if (lit) haze(0, 0, 110, 100, lit); g.beginPath(); g.rect(-34, -44, 68, 88); fill('#c9b588'); ink('110,84,50', 1, 1.2); for (let n = 0; n < 8; n++) { const r = RND[n + 80]; let q = -27; for (let m = 0; m < 5 && q < 24; m++) { const w = 5 + RND[n * 5 + m][0] * 9; seg(q, -33 + n * 7.6, Math.min(27, q + w), -33 + n * 7.6, '92,68,44', 0.85, 1.7); q += w + 4; } } for (const e of [-1, 1]) { g.beginPath(); g.rect(-35, e * 45 - 5, 70, 10); fill('#ddca9c'); ink('110,84,50', 1, 1.2); seg(-33, e * 45 + 1.8, 33, e * 45 + 1.8, '110,84,50', 0.5, 0.8); ell(35, e * 45, 2.4, 5); fill('#efe0b8'); ink('110,84,50', 1, 1.1); ell(35, e * 45, 1, 2.2); ink('110,84,50', 1, 0.8); /* 皮卷两头自己卷起来，没有木轴 */ } if (seals > 0) sealMark(0, 33, 10 * seals, KING); g.globalAlpha = was; });
  /** 印：一块蜡或泥，中间压出一只站着的兽 */
  function sealMark(x, y, r, c = KING) { at(x, y, 0, () => { g.beginPath(); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, q = r * (1.08 + 0.08 * Math.sin(n * 2.7)); g.lineTo(Math.cos(t) * q, Math.sin(t) * q); } g.closePath(); fill('#6d3446'); ink(c, 1, Math.max(1, r * 0.1)); ell(0, 0, r * 0.76, r * 0.76); ink('255,226,158', 0.9, Math.max(0.7, r * 0.06)); path([[-0.42, 0.42], [-0.36, -0.02], [0.2, -0.1], [0.3, -0.44], [0.5, -0.3], [0.34, 0.06], [0.36, 0.42]].map(([a, b]) => [a * r, b * r])); ink('255,226,158', 1, Math.max(0.9, r * 0.12)); path([[-0.36, 0], [-0.56, -0.16], [-0.5, -0.4]].map(([a, b]) => [a * r, b * r])); ink('255,226,158', 1, Math.max(0.7, r * 0.07)); }); }
  /** 刻了印的戒指，印面朝下 */
  const signet = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, -24, 17, 17); ink(GOLD, 1, 6); ell(0, -24, 17, 17); ink('120,86,40', 1, 2); g.beginPath(); g.rect(-13, -8, 26, 9); fill('#b98f46'); ink('255,226,158', 1, 1.5); });
  /** 伏着的狮子，头朝右。open 张嘴，shut 嘴上那一圈光，rest 头放低 */
  const lying = (x, y, k, dir, now, { open = 0, shut = 0, rest = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const Y = '#32467a', D = '#263660', E = LAMP; shape([[-62, -8], [-88, -2, -92, -20], [-94, -32, -86 + Math.sin(now * 1.3) * 3, -38]]); ink(E, 1, 2.6); ell(-86 + Math.sin(now * 1.3) * 3, -41, 5, 6.5, 0.4); fill('#8a6430'); ink(GOLD, 1, 1);
    shape([[24, -12], [52, -18, 80, -13], [88, -10, 86, -2], [70, 1, 24, 0]]); g.closePath(); fill(D); ink(E, 1, 1.3);
    shape([[-66, -4], [-72, -32, -46, -40], [-12, -47, 24, -44], [46, -38, 46, -12], [40, 0, 10, 0], [-40, 1, -66, -4]]); g.closePath(); fill(Y); ink(E, 1, 1.6); for (let n = 0; n < 8; n++) seg(-34 + n * 8, -38 + (n % 3), -38 + n * 8, -28, E, 0.25, 0.8);
    shape([[-62, -3], [-66, -30, -44, -31], [-24, -30, -24, -10], [-24, 0, -44, 0]]); g.closePath(); fill(Y); ink(E, 0.95, 1.3); shape([[-46, -1], [-34, -9, -16, -7], [-10, -2, -18, 0]]); g.closePath(); fill(Y); ink(E, 1, 1.3);
    shape([[26, -16], [50, -14, 72, -10], [84, -8, 82, 0], [66, 3, 26, 2]]); g.closePath(); fill(Y); ink(E, 1, 1.4); for (const d of [72, 77]) seg(d, -7, d + 1, 0, E, 0.8, 0.9);
    at(46, -46 + rest * 20, rest * 0.16 - open * 0.1, () => {
      for (const [r, c, m] of [[31, '#5e4424', 24], [23, '#76552b', 18]]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.1, q = r + Math.sin(now * 1.2 + n) * 1.1; shape([[Math.cos(t - 0.2) * 10, Math.sin(t - 0.2) * 10], [Math.cos(t - 0.16) * q * 0.8, Math.sin(t - 0.16) * q * 0.8, Math.cos(t + 0.12) * q, Math.sin(t + 0.12) * q], [Math.cos(t + 0.26) * q * 0.7, Math.sin(t + 0.26) * q * 0.7, Math.cos(t + 0.3) * 10, Math.sin(t + 0.3) * 10]]); g.closePath(); fill(c); ink(GOLD, 0.9, 0.9); }
      const jaw = () => { shape([[2, 5], [16, 9, 29, 7], [32, 12, 26, 16], [12, 19, 1, 13]]); g.closePath(); };
      if (open > 0.03) { path([[6, 5], [31, 3], [30, 5 + open * 22], [8, 10 + open * 9]]); g.closePath(); fill('#3a0f14'); }
      at(4, 6, open * 0.62, () => { g.translate(-4, -6); jaw(); fill(Y); ink(E, 1, 1.3); if (open > 0.2) for (const d of [17, 26]) { path([[d - 2.4, 8], [d, 1], [d + 2.4, 8]]); g.closePath(); fill('#f6ecd2'); } });
      shape([[-10, -12], [0, -20, 13, -15], [18, -9, 30, -6], [37, -2, 33, 5], [20, 9, 4, 8], [-12, 6, -10, -12]]); g.closePath(); fill(Y); ink(E, 1, 1.5); if (open > 0.2) for (const d of [19, 29]) { path([[d - 2.4, 5], [d, 13], [d + 2.4, 5]]); g.closePath(); fill('#f6ecd2'); }
      ell(-5, -16, 4.6, 4.6); fill(D); ink(E, 1, 1.2); shape([[28, -7], [36, -6, 33, -1]]); g.closePath(); fill('#1a1016'); if (rest > 0.6) { g.beginPath(); g.arc(14, -8, 3, 0.2, 2.9); ink(E, 1, 1.4); } else { ell(14, -8.5, 2.2, 1.8); fill(`rgb(${GOLD})`); ell(14.6, -8.5, 0.9, 1.5); fill('#1a1016'); }
      if (shut > 0.01) { haze(25, 3, 24, 22, shut); ell(23, 3.5, 3.6, 13.5, -0.08); ink('255,226,158', shut, 2.6); }
    });
  });
  /** 朝西的窗，外面有山有路。k：0 早晨、1 中午、2 日落（太阳只在下午才照得进来） */
  const window = (x, y, w, h, now, k) => { const F = () => { g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w, y - h); g.arc(x, y - h, w, Math.PI, TAU); g.lineTo(x + w, y); g.closePath(); }; g.save(); F(); g.clip(); const q = g.createLinearGradient(0, y - h - w, 0, y); const c = (a, b, d) => `rgb(${a.map((v, n) => Math.round(k < 1 ? lerp(v, b[n], k) : lerp(b[n], d[n], k - 1))).join()})`; q.addColorStop(0, c([86, 98, 140], [92, 138, 196], [58, 44, 90])); q.addColorStop(1, c([214, 178, 140], [190, 210, 228], [240, 150, 84])); g.fillStyle = q; g.fillRect(x - w, y - h - w, w * 2, h + w);
    if (k > 1) { const sy = lerp(y - 92, y - 26, k - 1); haze(x + 14, sy, 70, 60, 1, '255,206,130'); ell(x + 14, sy, 11, 11); fill('#ffdf9c'); }
    path([[x - w, y - 22], [x - w * 0.5, y - 31], [x - w * 0.1, y - 24], [x + w * 0.4, y - 34], [x + w, y - 25], [x + w, y], [x - w, y]]); g.closePath(); fill('#4a4258'); ink(SAND, 0.8, 1); g.fillStyle = '#5c4c50'; g.fillRect(x - w, y - 14, w * 2, 14); shape([[x - 16, y], [x - 6, y - 9, x + 8, y - 14], [x + 15, y - 19, x + 12, y - 25]]); ink(SAND, 1, 1.6); g.restore(); F(); ink(GOLD, 1, 3); seg(x - w - 8, y, x + w + 8, y, GOLD, 1, 4); for (const e of [-1, 1]) { path([[x + e * w, y - h - 4], [x + e * (w + 26), y - h + 6], [x + e * (w + 26), y + 8], [x + e * w, y]]); g.closePath(); fill('#4b3a2c'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 8; n++) seg(x + e * (w + 3), y - h + n * h / 8, x + e * (w + 23), y - h + 8 + n * h / 8, GOLD, 0.4, 0.8); } };

  /** 狮子坑的剖面：地面在 y=100，坑口窄、下面宽 */
  const CAVE = [[176, 100], [172, 128], [150, 146, 104, 158], [70, 176, 72, 214], [70, 250, 92, 252], [312, 252], [334, 250, 332, 214], [332, 172, 298, 158], [252, 146, 228, 128], [224, 100]];
  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  const pit = ({ s, now, p, B }) => {
    near(p.z ?? 0, 228, 155, 1.5, 200, 140);
    if (p.day > 0.02) { sky(1 - p.day * 0.8); dawn(p.day * 0.85); if (p.day > 0.5) sun(-60, 74, 13, p.day); } else sky(1); hills(98, L, R, 0.7);
    g.fillStyle = '#2a2433'; g.fillRect(L, 99, R - L, 600); for (let n = 0; n < 120; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = 112 + b * 168; ell(x, y, 5 + c * 9, 3 + c * 4, (a - 0.5) * 0.6); ink(SAND, 0.2, 0.8); } seg(L, 100, R, 100, SAND, 1, 1.8); for (let n = 0; n < 70; n++) { const x = L + n * 18; if (Math.abs(x - 200) > 36) seg(x, 100, x + 3, 95, '150,206,186', 0.5, 0.9); }
    shape(CAVE); g.closePath(); g.save(); g.clip(); const lit = 1 - p.dark, q = g.createLinearGradient(0, 100, 0, 252); q.addColorStop(0, '#1a1c34'); q.addColorStop(1, '#0a0b18'); g.fillStyle = q; g.fillRect(60, 98, 290, 160); if (p.stone < 0.5) { for (let e = 1; e > 0.3; e -= 0.1) { path([[201 - 22 * e, 100], [201 + 22 * e, 100], [200 + 86 * e, 252], [200 - 86 * e, 252]]); g.closePath(); fill(`rgba(${p.day > 0.5 ? GOLD : LAMP},${0.022 * lit})`); } /* 井口漏下来的天光，边是软的 */ }
    for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 120], x = 76 + a * 250, y = 150 + b * 90; path([[x, y], [x + 7 + c * 8, y - 4], [x + 18 + c * 8, y + 1]]); ink(PALE, 0.22, 0.8); } g.fillStyle = '#211c2e'; g.fillRect(60, 244, 290, 20); seg(60, 244, 350, 244, SAND, 0.7, 1.1);
    for (let n = 0; n < 9; n++) { const x = 88 + n * 27; at(x, 247, n * 1.3, () => { seg(-5, 0, 5, 0, '226,220,204', 0.7, 1.8); for (const e of [-5, 5]) { ell(e, 0, 1.6, 1.6); fill('rgba(226,220,204,0.75)'); } }); } // 地上的骨头
    const LI = [[112, 245, 0.46, 1], [296, 245, 0.46, -1], [148, 247, 0.54, 1], [262, 247, 0.54, -1]], gy = lerp(84, 226, p.dan); if (p.dark < 0.98) { g.globalAlpha = 1 - p.dark * 0.92; for (const [x, y, k, d] of LI) at(x, y, 0, () => { g.scale(d, 1); lion(0, 0, k, now + x); }); g.globalAlpha = 1; }
    if (B.reply) { haze(200, 226, 120, 60, ramp(s, 0.4, 2.4)); wave(200, 222, -Math.PI / 2, now, GOLD, ramp(s, 0.6, 2), 5, 120, 0.42); }
    if (p.dark > 0.02) { g.fillStyle = `rgba(4,5,12,${0.8 * p.dark})`; g.fillRect(60, 98, 290, 160); }
    if (B.reply) gold(200, 226, ramp(s, 0.2, 1.8), 5.4); g.restore(); shape(CAVE); ink(SAND, 1, 2);
    if (p.stone > 0.02) { const x = lerp(316, 200, p.stone); ell(x, 95, 41, 11); fill('#4a4a62'); ink(LAMP, 1, 1.6); ell(x, 91, 34, 7); ink(PALE, 0.5, 0.9); if (p.stone > 0.95) for (const [e, c] of [[-22, KING], [22, SAND]]) sealMark(200 + e, 97, 5, c); }
    // 坑边上的人
    const kx = 262; if (B.doom) king(280, 88, 1, 5.8); else king(kx, 87, 1, 6);
    if (!p.day) for (let n = 0; n < 9; n++) foe(140 - n * 11, 90 - (n % 2) * 4, 1, 3); for (const x of [312, 324, 336]) folk(x, 91, 0.9, 2.6);
    if (B.call) { wave(kx, 88, p.stone > 0.5 ? Math.PI * 0.86 : Math.PI * 0.8, now, KING, 1, 4, 54); wave(200, 96, Math.PI / 2, now, KING, 1, 5, 104, 0.5); }
    if (B.haul) { ell(112, 94, 41, 9); fill('#4a4a62'); ink(LAMP, 1, 1.6); ell(112, 91, 34, 5.6); ink(PALE, 0.5, 0.9); const y = gy; seg(236, 82, 204, 84, SAND, 1, 2); seg(200, 86, 200, y - 4, SAND, 1, 2); for (let q = 90; q < y - 6; q += 6) seg(198.6, q, 201.6, q + 3, '90,66,40', 0.9, 0.9); const e = ramp(s, 3, 5.6); if (e > 0) { haze(200, y, 130 * e, 90 * e, e); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(200 + Math.cos(t) * 13, y + Math.sin(t) * 13, 200 + Math.cos(t) * lerp(13, n % 2 ? 23 : 30, e), y + Math.sin(t) * lerp(13, n % 2 ? 23 : 30, e), GOLD, e, 1.4); } } for (let n = 0; n < 5; n++) folk(236 + n * 5, 86 - (n % 2) * 4, 0, 2.4); }
    if (!B.reply && !B.doom && (p.dark < 0.9)) gold(200, gy, 1 - p.dark, 5.8);
    if (B.doom) for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 40], t = cl((s - 0.4 - n * 0.24) / 1.7), x = lerp(150 - n * 7, 186 + a * 28, cl(t * 2.4)), y = t < 0.42 ? 90 - Math.sin(t * 7) * 6 : lerp(92, 140 + b * 46, (t - 0.42) / 0.58), o = cl((t - 0.72) * 5); if (o < 1) foe(x, y, 1 - o, 3.2); if (o > 0) gone(x + (a - 0.5) * 40 * o, y, o * 0.9, 3.2); } // 还没落到坑底，光就灭了
  };

  return {
    throne({ s, now }) {
      palace(now); const k = ramp(s, 0.4, 3.2); haze(200, 110, 170, 130, 0.35 + 0.35 * k, KING); throne(200, 156, 1.15); light(200, 142, 8, KING, 1); crown(200, lerp(20, 128, k), 1.05); rings(200, 142, k, GOLD, 3, 20, now); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (86 + Math.floor(n / 2) * 13), 238 + (n % 3) * 7, 1, 2.8); }
      for (const x of [92, 308]) { seg(x, 206, x, 150, GOLD, 0.95, 2.6); shape([[x - 11, 150], [x, 161, x + 11, 150]]); g.closePath(); fill('#5a4526'); ink(GOLD, 1, 1.3); const f = 17 + Math.sin(now * 7 + x) * 2; shape([[x - 6, 150], [x - 5, 142, x, 150 - f], [x + 5, 142, x + 6, 150]]); g.closePath(); fill('rgba(255,214,140,0.95)'); haze(x, 142, 60, 60, 0.6); }
    },
    realm({ s, now, p }) {
      sky(1); hills(160, L, R, 0.7); ground(166, '#16203d'); for (let n = 0; n < 6; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 180 + n * 17 + Math.sin(x * 0.012 + n * 1.9) * 7]); path(pts); ink(SAND, 0.2, 0.8); }
      const T = [[66, 104], [200, 104], [334, 104]], r = p.rise, H = [T[0], [200, lerp(108, 84, r)], T[2]], k = p.net;
      if (r > 0.02) { haze(200, H[1][1], 250 * r, 170 * r, r); }
      // 总督 → 总长：一点一点往上报
      SATRAPS.forEach(([x, y, u, m], n) => { const a = cl(k * 1.9 - u * 0.8), [tx, ty] = H[m]; if (n % 3 === 0 && a > 0.4) { const c = m === 1 ? GOLD : FOE, b = (a - 0.4) * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(lerp(x, tx, 0.2), lerp(y, ty, 0.7), tx, ty + 8); ink(c, 0.26 * b, 0.8); const q = (now * 0.2 + u) % 1, v = 1 - q, cx = lerp(x, tx, 0.2), cy = lerp(y, ty, 0.7); ell(v * v * x + 2 * v * q * cx + q * q * tx, v * v * y + 2 * v * q * cy + q * q * (ty + 8), 1.5, 1.5); fill(`rgba(${c},${b})`); } light(x, y, 2, LAMP, a * 0.95); });
      foe(...T[0], k, 6); foe(...T[2], k, 6); gold(...H[1], k, lerp(6, 10, r)); king(200, 30, 1, lerp(6.5, 7.5, r)); rings(...H[1], r, GOLD, 4, 17, now);
      if (r > 0.3) { const q = (r - 0.3) / 0.7; for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, a = H[1][1]; seg(200 + Math.cos(t) * 44, a + Math.sin(t) * 44, 200 + Math.cos(t) * lerp(44, n % 2 ? 54 : 64, q), a + Math.sin(t) * lerp(44, n % 2 ? 54 : 64, q), GOLD, 0.8 * q, 1.2); } }
    },
    desk({ s, now, p, B }) {
      g.fillStyle = '#10162c'; g.fillRect(L, -400, R - L, 1100); g.fillStyle = '#1a2242'; g.fillRect(L, 226, R - L, 500); seg(L, 226, R, 226, GOLD, 0.8, 1.4); for (let n = 1; n < 6; n++) seg(L, 226 + n * (5 + n), R, 226 + n * (5 + n), PALE, 0.2, 0.7);
      // 一架子的国务文书：没查的是暗的，红光查过一格亮一格，全是干净的；查完了，红光空手退到一边
      const w = p.law, scan = B.sweep ? cl((s - 0.1) / 4.4) : 1, front = lerp(-140, 560, scan), back = B.sweep ? ramp(s, 4.6, 6.6) : 1; for (let r = -4; r < 4; r++) for (let c = -9; c < 17; c++) { const x = 20 + c * 36, y = 36 + r * 47, hole = c >= 3 && c <= 6 && (r === 1 || r === 2); g.globalAlpha = 1 - 0.55 * w; g.beginPath(); g.rect(x, y, 36, 47); fill('#1c1826'); ink('150,116,76', 0.95, 1.6); if ((!hole || w < 0.02) && !(r === 3 && (c === 4 || c === 5))) { const m = (c + 9) * 8 + r + 4, ok = scan >= 1 ? 1 : cl((front - x - 14) / 24); if (ok > 0) { g.fillStyle = `rgba(${GOLD},${0.13 * ok})`; g.fillRect(x + 1, y + 1, 34, 45); } for (let n = 0; n < 5; n++) { const [a, b] = RND[(m * 3 + n) % 250], q = x + 7 + (n % 3) * 11 + (n > 2 ? 5 : 0), v = y + 40 - (n > 2 ? 9 : 0); ell(q, v, 5, 5); fill(ok > 0.5 ? (a > 0.5 ? '#f0dfae' : '#e2cd98') : '#4a4348'); ink(ok > 0.5 ? '255,248,226' : '150,130,112', 0.9, 0.9); ell(q, v, 2, 2); ink(ok > 0.5 ? '150,116,70' : '30,24,34', 0.9, 0.9); } } g.globalAlpha = 1; }
      const N = 7; for (let n = 0; n < N; n++) {
        const a = (n / N) * TAU + 0.5, fx = lerp(front + Math.sin(n * 2.3) * 13, 292 + (n % 4) * 26, back), fy = lerp(44 + n * 27 + Math.sin(s * 3 + n) * 5, 243 + Math.floor(n / 4) * 15 + (n % 2) * 4, back), x = lerp(fx, 200 + Math.cos(a) * 104, w), y = lerp(fy, 128 + Math.sin(a) * 82, w), on = 1 - back;
        if (on > 0.02) { haze(x, y, 34, 34, 0.6 * on, FOE); ring(x, y, 19, FOE, 0.85 * on, 1.6); } foe(x, y, lerp(1, 0.6, back * (1 - w)), 4.4); if (w > 0.05) wave(x, y, a + Math.PI, now + n * 0.2, FOE, w * 0.8, 2, 24, 0.5); }
      // 但以理：在下面照常做事，光一直是稳的
      if (w < 0.98) { const a = 1 - w; g.globalAlpha = a; g.beginPath(); g.rect(150, 236, 100, 9); fill('#4b3a2c'); ink(GOLD, 1, 1.4); for (const x of [158, 242]) seg(x, 245, x, 268, GOLD, 1, 2.4); g.beginPath(); g.rect(178, 229, 44, 7); fill('#c9b588'); ink('255,226,158', 1, 1); g.globalAlpha = 1; haze(200, 214, 90, 60, 0.6 * back * a); gold(200, 214, a, 6.8); rings(200, 214, a, '120,82,40', 3, 12, now); }
      if (w > 0.02) doc(200, 128, 0.95 * lerp(0.4, 1, w), { a: w, lit: w });
    },
    hall({ s, now, p }) {
      palace(now); throne(200, 150, 0.95); haze(200, 130, 120, 90, 0.5, KING); king(200, 138, 1, 7); const k = p.foe; for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], e = n % 2 ? 1 : -1, t = cl(k * 1.5 - c * 0.5), x1 = 200 + e * (16 + a * 122), y1 = 222 + b * 34; foe(lerp(200 + e * 290, x1, t), lerp(252, y1, t), 1, 3 + c); } if (k > 0.7) for (const x of [128, 200, 272]) wave(x, 226, -Math.PI / 2 + (200 - x) * 0.006, now + x, FOE, (k - 0.7) * 3, 3, 46, 0.6);
    },
    ban({ s, now }) {
      sky(1); hills(214, L, R, 0.6); ground(220, '#141c36'); const cut = ramp(s, 2.4, 4), bend = ramp(s, 4, 6.4), Y = 108; king(200, 50, 1, 8); haze(200, 50, lerp(50, 130, bend), lerp(50, 90, bend), 0.7, KING);
      // 各人求各人的神、求别人：线各走各的。禁令一压下来，全断了，只准朝王去
      for (let n = 0; n < 13; n++) { const [a, b, c] = RND[n + 9], x = 20 + n * 30, y = 236 + (n % 3) * 9, tx = x + (a - 0.5) * 120, g1 = ramp(s, 0.1 + c * 0.6, 1.6 + c * 0.6), top = lerp(20 - b * 50, Y + 5, cut), pts = []; const m = cl((y - top) / (y - (20 - b * 50))) * g1; for (let q = 0; q <= m + 0.001; q += 0.04) pts.push([lerp(x, tx, q) + Math.sin(q * 5 + n + now * 0.6) * 8 * q, lerp(y, 20 - b * 50, q)]); if (pts.length > 1 && bend < 0.98) { path(pts); ink(LAMP, 0.85 * (1 - bend), 1.4); if (cut < 0.1) light(...pts.at(-1), 1.8, LAMP, 0.9); }
        if (bend > 0.01) { const P = []; for (let q = 0; q <= bend + 0.001; q += 0.05) { const u = 1 - q; P.push([u * u * x + 2 * u * q * lerp(x, 200, 0.35) + q * q * 200, u * u * y + 2 * u * q * 150 + q * q * 62]); } if (P.length > 1) { path(P); ink(KING, 0.9, 1.5); } } folk(x, y, 1, 3); }
      // 三十天：三十颗珠子，连成一道压下来的横杠
      if (cut > 0.01) { const y = lerp(-60, Y, cut); g.globalAlpha = lerp(1, 0.9, bend); g.beginPath(); g.rect(L, y - 7, 540 - 200 + 80, 0.1); g.fillStyle = '#3a1c26'; for (const [x0, x1] of [[L, 200 - 22 * bend], [200 + 22 * bend, R]]) { g.fillRect(x0, y - 7, x1 - x0, 14); seg(x0, y - 7, x1, y - 7, FOE, 1, 1.6); seg(x0, y + 7, x1, y + 7, FOE, 1, 1.6); } for (let n = 0; n < 30; n++) { const x = n < 15 ? 12 + n * 11.4 : 228 + (n - 15) * 11.4; ell(x, y, 3.2, 3.2); fill('#f0cf86'); } g.globalAlpha = 1; }
    },
    seal({ s, now }) {
      g.fillStyle = '#161427'; g.fillRect(L, -400, R - L, 1100); for (let n = -6; n < 14; n++) { seg(L, n * 34, R, n * 34 + 3, SAND, 0.2, 1); seg(L, n * 34 + 11, R, n * 34 + 12, SAND, 0.08, 0.7); seg(L, n * 34 + 22, R, n * 34 + 21, SAND, 0.08, 0.7); } // 桌面
      const down = ramp(s, 0.6, 2.2), up = ramp(s, 2.8, 4.4); haze(200, 120, 200, 180, 0.6, KING); doc(200, 118, 2.05, { a: 1 }); ell(200, 186, 21, 18); fill('#6d3446'); ink(KING, 1, 1.5);
      if (s > 2.2) { sealMark(200, 186, 23, KING); for (let n = 0; n < 3; n++) ring(200, 186, 30 + n * 14 + ramp(s, 2.2, 4) * 16, KING, 0.7 - n * 0.2, 1.6); } const y = lerp(-10, 184, down) - up * 60, x = 200 + up * 104; signet(x, y, 1.7); king(352, 34, 1, 8); haze(352, 34, 60, 50, 0.6, KING); for (let n = 0; n < 7; n++) foe(26 + (n % 2) * 16, 60 + n * 28, 1, 4);
    },
    upper({ s, now, p, B }) {
      const k = B.thrice ? lerp(0, 2, cl((s - 0.3) / 7)) : 2 - 0.5 * (1 - p.home) - 0.35, t = B.thrice ? s : 0; g.fillStyle = '#1a1d38'; g.fillRect(L, -400, R - L, 1100); for (let y = -80, m = 0; y < 208; y += 15, m++) { seg(L, y, R, y, PALE, 0.16, 0.6); for (let x = L + (m % 2) * 19; x < R; x += 38) seg(x, y, x, y + 15, PALE, 0.13, 0.6); } g.fillStyle = '#262a4c'; g.fillRect(L, 208, R - L, 500); seg(L, 208, R, 208, GOLD, 0.85, 1.4); for (let n = 1; n < 7; n++) seg(L, 208 + n * (5 + n), R, 208 + n * (5 + n), PALE, 0.22, 0.7); seg(L, 14, R, 14, GOLD, 0.8, 2.4); for (let x = L; x < R; x += 54) { g.beginPath(); g.rect(x, 14, 13, 11); fill('#4b3a2c'); ink(GOLD, 0.8, 0.9); }
      window(150, 158, 44, 62, now, cl(k, 0, 2)); // 窗里的光铺到地上
      path([[112, 208], [190, 208], [262, 272], [140, 272]]); g.closePath(); fill(`rgba(${k > 1 ? '246,176,104' : '224,214,190'},0.2)`); jar(44, 208, 34, 0.9); jar(66, 210, 25, 0.9); g.beginPath(); g.rect(300, 176, 74, 32); fill('#4b3a2c'); ink(GOLD, 1, 1.4); for (let n = 0; n < 4; n++) { ell(312 + n * 14, 170, 6, 6); fill('#b39a66'); ink('250,222,168', 1, 1); ell(312 + n * 14, 170, 2, 2); ink('90,66,40', 1, 0.8); }
      for (let n = 0; n < 6; n++) { g.beginPath(); g.rect(338 + n * 14, 262 - n * 9 - 18, 90, 9); fill('#22284a'); ink(PALE, 0.75, 0.9); } // 上楼的台阶
      g.beginPath(); g.ellipse(208, 243, 42, 8, 0, 0, TAU); fill('#5a3444'); ink(GOLD, 0.9, 1.2); ell(208, 243, 33, 5.4); ink(GOLD, 0.4, 0.8);
      let y = 214, x = 208, dip = 0; if (B.thrice) { for (const c of [1.3, 3.8, 6.4]) dip = Math.max(dip, c > 6 ? ramp(t, 5.4, 6.4) : Math.sin(Math.PI * cl((t - c + 1) / 2)) ** 0.7 || 0); y = lerp(214, 234, dip); } else { x = lerp(372, 208, p.home); y = lerp(196, 214, p.home) - Math.abs(Math.sin(s * 5)) * 3 * (1 - p.home); }
      if (B.thrice) for (let m = 0; m < 3; m++) { const q = ramp(t, 0.8 + m * 2.5, 2.4 + m * 2.5); if (q <= 0) continue; const pts = []; for (let e = 0; e <= q + 0.001; e += 0.05) { const u = 1 - e; pts.push([u * u * 204 + 2 * u * e * (196 - m * 8) + e * e * (152 + (m - 1) * 17), u * u * 228 + 2 * u * e * (150 - m * 8) + e * e * (104 + Math.abs(m - 1) * 7)]); } path(pts); ink(GOLD, 0.95, 1.8); light(...pts.at(-1), 2.4, GOLD, 1); } // 一天三次，三道光从窗口出去
      haze(x, y, 60, 50, 0.6); gold(x, y, 1, 6.6); rings(x, y, 0.4 + 0.6 * dip, GOLD, 3, 12, now);
    },
    street({ s, now }) {
      sky(1); hills(196, L, R, 0.5); ground(212, '#141b34'); // 一条街，但以理家楼上的窗开着
      for (const [x, w, h] of [[-330, 90, 90], [-220, 100, 120], [-110, 92, 84], [-10, 86, 104], [400, 96, 96], [508, 90, 124], [610, 110, 86], [730, 90, 110]]) { g.beginPath(); g.rect(x - w / 2, 212 - h, w, h); fill('#151d3a'); ink(PALE, 0.7, 1.1); seg(x - w / 2 - 3, 212 - h, x + w / 2 + 3, 212 - h, PALE, 0.9, 1.8); for (let y = 10; y < h; y += 10) seg(x - w / 2, 212 - h + y, x + w / 2, 212 - h + y, PALE, 0.13, 0.5); for (const e of [-0.25, 0.2]) { g.beginPath(); g.rect(x + e * w, 212 - h + 18, 9, 12); fill('#0a1022'); ink(PALE, 0.8, 0.9); } }
      g.beginPath(); g.rect(110, 44, 176, 168); fill('#1c2549'); ink(PALE, 1, 1.6); for (let y = 54, m = 0; y < 212; y += 11, m++) { seg(110, y, 286, y, PALE, 0.16, 0.5); for (let x = 110 + (m % 2) * 13; x < 286; x += 26) seg(x, y, x, Math.min(212, y + 11), PALE, 0.13, 0.5); } seg(104, 44, 292, 44, GOLD, 1, 2.6); seg(110, 132, 286, 132, GOLD, 0.9, 1.8); g.beginPath(); g.moveTo(232, 212); g.lineTo(232, 172); g.arc(246, 172, 14, Math.PI, TAU); g.lineTo(260, 212); g.closePath(); fill('#4b3a2c'); ink(GOLD, 1, 1.4);
      const W = () => { g.beginPath(); g.moveTo(154, 122); g.lineTo(154, 88); g.arc(182, 88, 28, Math.PI, TAU); g.lineTo(210, 122); g.closePath(); }; W(); fill('#e8b970'); haze(182, 100, 110, 80, 0.8); W(); ink(GOLD, 1, 2.4); for (const e of [-1, 1]) { path([[182 + e * 28, 84], [182 + e * 46, 92], [182 + e * 46, 128], [182 + e * 28, 122]]); g.closePath(); fill('#4b3a2c'); ink(GOLD, 1, 1.2); } jar(200, 122, 17, 1); gold(172, 115, 1, 6); for (let n = -1; n <= 1; n++) { const pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([170 + n * (6 + q * 16) - q * 50, 104 - q * 70 + Math.sin(q * 5 + now + n) * 2]); path(pts); ink(GOLD, 0.8, 1.4); }
      const k = ramp(s, 0.2, 3.2); for (let n = 0; n < 17; n++) { const [a, b, c] = RND[n + 70], e = n % 2 ? 1 : -1, x1 = 176 + (n - 8) * 11.5 + (a - 0.5) * 6; foe(lerp(200 + e * 300, x1, cl(k * 1.4 - c * 0.4)), 228 + b * 24, 1, 3.4); } if (k > 0.8) for (const x of [130, 176, 224]) { const q = (k - 0.8) * 5; g.setLineDash([2, 5]); seg(x, 222, lerp(x, 182, 0.72), lerp(222, 122, 0.82 * q), FOE, 0.8 * q, 1.2); g.setLineDash([]); }
    },
    court({ s, now, p }) {
      palace(now); throne(200, 158, 0.8); haze(200, 142, 100, 80, 0.5, KING); const w = p.tell; king(200 + Math.sin(now * 9) * 1.2 * w, 148, 1, 6.6); doc(200, lerp(20, 66, p.doc), 0.52, { a: p.doc * (1 - w), seals: 1 });
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n], e = n % 2 ? 1 : -1; foe(200 + e * (26 + a * 128), 224 + b * 34, 1, 3 + c); } for (const x of [120, 280]) wave(x, 222, -Math.PI / 2 + (200 - x) * 0.007, now + x * 0.01, FOE, 1, 3, 56, 0.55);
      if (w > 0.02) { // 他们说的那件事：开着的窗，一天三次
        g.globalAlpha = w; haze(200, 60, 150, 70, 0.8, FOE); g.beginPath(); g.roundRect(112, 14, 176, 92, 8); fill('#141a33'); ink(FOE, 1, 2); for (let m = 0; m < 3; m++) { const x = 141 + m * 59, F = () => { g.beginPath(); g.moveTo(x - 19, 92); g.lineTo(x - 19, 52); g.arc(x, 52, 19, Math.PI, TAU); g.lineTo(x + 19, 92); g.closePath(); }, on = ramp(s, 1 + m * 1.1, 2 + m * 1.1); F(); fill(['#8f8a98', '#7ea2cc', '#d98a58'][m]); ink(GOLD, 1, 1.6); if (m === 2) { ell(x + 7, 62, 4.8, 4.8); fill('#ffe6ad'); } gold(x, 84, on, 4.6); } g.globalAlpha = 1; }
    },
    dusk({ s, now, p, B }) {
      const k = B.pace ? cl(s / 6.4) * 0.8 : lerp(0.8, 1, p.foe), sy = lerp(60, 226, k), sx = lerp(268, 128, k); sky(k); dawn(lerp(0.75, 0.85, Math.sin(k * Math.PI)) * (1 - ramp(k, 0.8, 1) * 0.72)); sun(sx, sy, 17, 1 - ramp(k, 0.9, 1)); hills(196, L, R, 0.9); g.fillStyle = '#121c38'; g.fillRect(L, 195, R - L, 40); palace(now, 1);
      // 王走来走去，每一头都是那份改不了的文书
      const x = B.pace ? 200 + Math.sin(s * 1.75) * 104 * (1 - ramp(s, 5.8, 7)) : 200, y = 226; if (B.pace) for (let n = 0; n < 24; n++) { const q = s - n * 0.16; if (q > 0) { const e = 200 + Math.sin(q * 1.75) * 104 * (1 - ramp(q, 5.8, 7)); ell(e, y + 10 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${KING},${0.8 - n * 0.03})`); } }
      for (const e of [92, 308]) doc(e, 176, 0.5, { seals: 1 }); king(x, y, 1, 7); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.25 + n / 3) % 1); ring(x, y, 9 + q * 26, KING, 0.6 * (1 - q), 1.2); }
      if (p.foe > 0.01) { for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n], t = -0.1 * Math.PI + (n / 23) * Math.PI * 1.2, r = lerp(3.4, 1, cl(p.foe * 1.4 - c * 0.4)); foe(200 + Math.cos(t) * (58 + a * 26) * r, 228 + Math.sin(t) * (20 + b * 14) * r, 1, 3.4); } doc(200, lerp(-60, 104, p.foe), 1.25, { seals: 1 }); }
    },
    pit, pitdawn: pit, pitup: pit, pitend: pit,
    mouth({ s, now, p, B }) {
      sky(1); hills(140, L, R, 0.8); ground(146, '#1f1d30'); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n]; ell(L + a * (R - L), 156 + b * 110, 3 + c * 6, 2 + c * 2.4); ink(SAND, 0.35, 0.8); }
      // 坑口：一圈石头，中间是黑的
      ell(200, 206, 96, 34); fill('#34324a'); ink(SAND, 1, 1.6); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU; seg(200 + Math.cos(t) * 74, 206 + Math.sin(t) * 24, 200 + Math.cos(t) * 96, 206 + Math.sin(t) * 34, SAND, 0.7, 1.1); } ell(200, 206, 74, 24); fill('#04050c'); ink(SAND, 1, 1.4); if (p.stone < 0.6) { haze(200, 212, 34, 14, 0.7 * (1 - p.stone)); }
      const x = lerp(440, 200, p.stone), roll = (1 - p.stone) * 3; if (p.stone > 0.01) { ell(x, 208, 88, 30); fill('#2a2a40'); shape([[x - 86, 200], [x - 92, 176, x - 54, 168], [x - 10, 158, x + 46, 166], [x + 92, 174, x + 87, 200], [x + 60, 226, x, 228], [x - 64, 226, x - 86, 200]]); g.closePath(); fill('#55566f'); ink(LAMP, 1, 1.8); shape([[x - 80, 196], [x - 40, 210, x, 210], [x + 48, 210, x + 80, 194]]); ink(PALE, 0.6, 1); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 30]; path([[x - 66 + a * 124, 174 + b * 26], [x - 60 + a * 124, 172 + b * 26], [x - 54 + a * 124 + c * 6, 176 + b * 26]]); ink(PALE, 0.5, 1); } }
      const k = p.seal; if (k > 0.01) { const X = (e, q) => { const x = 200 - e * 90 + e * 180 * q; return [x, 219 - 40 * q - Math.sin(Math.PI * q) * 5]; }; for (const e of [-1, 1]) for (const [c, w] of [['90,62,36', 7], [SAND, 3.6]]) { const pts = []; for (let q = 0; q <= k + 0.001; q += 0.05) pts.push(X(e, Math.min(q, k))); if (pts.length > 1) { path(pts); ink(c, 1, w); } } // 两根绳子交叉绑住
        const m = [[200, 194, 18, KING, 2], [131, 214, 10, FOE, 3], [269, 214, 10, SAND, 3.6]]; for (const [a, b, r, c, t] of m) if (B.seal !== 0 && s > t) { sealMark(a, b, r, c); ring(a, b, r + 5 + ramp(s, t, t + 1.6) * 12, c, 0.8 * (1 - ramp(s, t, t + 2.6) * 0.6), 1.4); } }
      king(lerp(120, 200, k), lerp(178, 140, k) - 14, 1, 7); if (p.stone < 0.98 || !k) for (let n = 0; n < 4; n++) folk(x + 92 + n * 10, 200 + (n % 2) * 9, 1 - k, 3); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1; foe(200 + e * ((e > 0 ? 140 : 112) + Math.floor(n / 2) * 12), 166 + ((n * 5) % 7) * 7, 1, 3.4); }
    },
    night({ s, now }) {
      sky(1); { const t = cl(s / 6.8), mx = lerp(120, 292, t), my = 78 - Math.sin(Math.PI * t) * 24; g.setLineDash([2, 6]); g.beginPath(); for (let q = 0; q <= 1; q += 0.05) g.lineTo(lerp(120, 292, q), 78 - Math.sin(Math.PI * q) * 24); ink(PALE, 0.5, 1); g.setLineDash([]); moon(mx, my, 1); } hills(196, L, R, 0.7); g.fillStyle = '#121c38'; g.fillRect(L, 195, R - L, 40); palace(now, 1);
      // 床空着；饭菜没有动；琴盖着
      g.beginPath(); g.rect(226, 214, 106, 17); fill('#4b3768'); ink(GOLD, 1, 1.4); shape([[226, 214], [280, 205, 332, 214]]); g.closePath(); fill('#6a5490'); ink(GOLD, 0.9, 1.1); for (const x of [230, 326]) seg(x, 231, x, 244, GOLD, 1, 3); g.beginPath(); g.roundRect(306, 203, 24, 10, 4); fill('#c9b9de'); ink(GOLD, 1, 1.1);
      ell(104, 234, 40, 9); fill('#4b3a2c'); ink(GOLD, 1, 1.4); for (const e of [-26, 26]) seg(104 + e, 240, 104 + e, 254, GOLD, 1, 2.2); jar(126, 232, 22, 1); shape([[84, 224], [84, 233, 98, 233], [112, 233, 112, 224]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.2); for (const [a, b] of [[90, 222], [98, 219], [106, 222]]) { ell(a, b, 5, 4.4); fill('#a8583e'); ink('250,200,150', 1, 0.9); }
      const x = 184 + Math.sin(s * 1.5) * 30, y = 246; for (let n = 1; n < 26; n++) { const q = s - n * 0.15; if (q > 0) { ell(184 + Math.sin(q * 1.5) * 30, y + 8 + (n % 2) * 3, 2.4, 1.3); fill(`rgba(${KING},${0.7 - n * 0.025})`); } } king(x, y - 2, 0.9, 6.6); ring(x, y - 2, 13 + Math.sin(now * 2), KING, 0.6, 1.1);
    },
    dash({ s, now }) {
      const k = ramp(s, 0, 5); sky(1 - k * 0.7); dawn(0.25 + 0.65 * k); sun(352, lerp(190, 146, k), 15, k); far(172, 0.8); ground(178, '#2a2740'); // 王宫在西，太阳从东边出来
      at(10, 190, 0, () => { g.scale(0.62, 0.62); g.beginPath(); g.rect(-150, -120, 230, 120); fill('#1c2549'); ink(PALE, 1, 1.8); g.beginPath(); g.rect(-160, -134, 250, 14); fill('#2b3762'); ink(GOLD, 1, 1.8); for (let x = -130; x < 80; x += 38) column(x, -108, 0, 8); g.beginPath(); g.rect(-52, -58, 26, 58); fill('#c98f52'); ink(GOLD, 1, 1.5); });
      const P = (t) => [lerp(30, 268, t), 204 + Math.sin(t * Math.PI) * 26], t = lerp(0, 0.9, cl(s / 5)), [x, y] = P(t); prints(P, t, KING, 1.2, 0.045); for (let n = 0; n < 6; n++) seg(x - 16 - n * 3, y - 10 + n * 3, x - 30 - (n % 3) * 9, y - 10 + n * 3, KING, 0.75 * (1 - ramp(s, 4.6, 5.4)), 1.3); king(x, y - 5 - Math.abs(Math.sin(s * 8)) * 4 * (1 - ramp(s, 4.6, 5.2)), 1, 7);
      ell(312, 214, 50, 16); fill('#34324a'); ink(SAND, 1, 1.5); shape([[270, 208], [268, 190, 300, 187], [350, 184, 356, 206], [340, 220, 310, 221], [280, 220, 270, 208]]); g.closePath(); fill('#55566f'); ink(LAMP, 1, 1.6); seg(272, 214, 352, 194, SAND, 1, 2.6); seg(274, 194, 352, 214, SAND, 1, 2.6); sealMark(312, 204, 9, KING);
    },
    lions({ s, now }) {
      g.fillStyle = '#0b0c1c'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = -90 + b * 300; path([[x, y], [x + 12 + c * 14, y - 7], [x + 32 + c * 14, y + 2]]); ink(SAND, 0.2, 0.9); } g.fillStyle = '#1d1a2c'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, SAND, 0.6, 1.1);
      const k = ramp(s, 1.4, 4), rest = ramp(s, 4.6, 7.2); // 先是张着的口；光下来；口合上，封住
      if (k > 0) { haze(200, 30, 200 * k, 190 * k, 0.9 * k, '255,236,190'); /* 只有软边的柔光 */ for (let n = 0; n < 16; n++) { const m = (now * 0.12 + RND[n][0]) % 1; ell(130 + RND[n][1] * 140, -70 + m * 280, 1.6, 1.6); fill(`rgba(255,246,220,${k * Math.sin(m * Math.PI)})`); } }
      const o = 1 - k, sh = ramp(s, 3, 4.6), O = (n) => ({ open: o * (0.8 + 0.2 * Math.sin(now * 3 + n)), shut: sh, rest: rest * 0.8 }); lying(-120, 214, 1.05, 1, now, O(3)); lying(520, 214, 1.05, -1, now, O(4)); lying(70, 206, 0.86, 1, now, O(0)); lying(330, 206, 0.86, -1, now, O(1)); gold(200, 206, 1, 7.6); rings(200, 206, 0.4 + 0.6 * k, GOLD, 3, 14, now); lying(46, 272, 1.12, 1, now + 1, O(2)); lying(354, 272, 1.12, -1, now + 2, O(5));
    },
    letters({ s, now }) {
      sky(0.9); dawn(0.35); hills(186, L, R, 0.7); ground(192, '#18203e'); const cx = 200, cy = 118; // 各族各国：一群一群，颜色和住的地方都不一样
      const G = [[52, 150, '150,206,196', 0], [348, 150, '236,158,96', 1], [36, 226, '226,160,190', 2], [140, 246, LAMP, 0], [262, 246, '180,160,226', 1], [366, 226, '222,200,120', 2], [-90, 190, '150,206,196', 1], [490, 190, LAMP, 2], [-220, 230, '236,158,96', 0], [620, 230, '226,160,190', 0]];
      at(cx, cy, 0, () => { g.scale(0.7, 0.7); throne(0, 0, 1); }); haze(cx, cy - 10, 90, 80, 0.7, KING); king(cx, cy - 8, 1, 7);
      G.forEach(([x, y, c, kind], n) => { if (kind === 0) { shape([[x - 25, y + 6], [x, y - 32], [x + 25, y + 6]]); g.closePath(); fill('#22284a'); ink(c, 0.9, 1.3); seg(x, y - 32, x - 5, y + 6, c, 0.7, 1); seg(x, y - 32, x + 5, y + 6, c, 0.7, 1); } else if (kind === 1) { for (const [e, h] of [[-20, 20], [0, 30], [19, 17]]) { g.beginPath(); g.rect(x + e - 10, y + 6 - h, 20, h); fill('#22284a'); ink(c, 0.9, 1.2); g.beginPath(); g.rect(x + e - 3, y + 11 - h, 5, 6); fill(`rgba(${GOLD},0.8)`); } } else { for (const e of [-17, 15]) { g.beginPath(); g.arc(x + e, y + 6, 15, Math.PI, TAU); g.closePath(); fill('#22284a'); ink(c, 0.9, 1.2); seg(x + e, y - 9, x + e, y + 6, c, 0.4, 0.8); } }
        for (let m = 0; m < 6; m++) light(x - 24 + m * 9.6, y + 14 + (m % 2) * 6, 2.8, c, 1); const t = ramp(s, 0.5 + (n % 6) * 0.5, 2.8 + (n % 6) * 0.5); if (t > 0) { const ty = y - 44, sx = lerp(cx, x, t), sy = lerp(cy + 20, ty, t) - Math.sin(Math.PI * t) * 40; for (let q = 0; q < t; q += 0.07) { ell(lerp(cx, x, q), lerp(cy + 20, ty, q) - Math.sin(Math.PI * q) * 40, 1, 1); fill(`rgba(${GOLD},0.6)`); } doc(sx, sy, 0.24, { seals: 1 }); } });
    },
    living({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 4), y = 172; haze(200, y, 460 * k, 270 * k, 1.25 * k); // 光在地平线那一边，没有样子，也没有边
      for (let n = 0; n < 44; n++) { const a = Math.PI * (1 + (n + 0.5) / 44), q = (n % 2 ? 0.75 : 1) * 620 * k; seg(200 + Math.cos(a) * 60, y + Math.sin(a) * 46, 200 + Math.cos(a) * (60 + q), y + Math.sin(a) * (46 + q), GOLD, 0.34 * k, 1.2); } for (let n = 0; n < 6; n++) { const q = (now * 0.08 + n / 6) % 1; g.beginPath(); g.ellipse(200, y, 60 + q * 420, 46 + q * 300, 0, Math.PI, TAU); ink('255,240,200', 0.55 * Math.sin(Math.PI * q) * k, 1.4); }
      g.fillStyle = '#141b34'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, '255,240,200', 0.4 + 0.6 * k, 2); for (let n = 1; n < 8; n++) seg(L, y + n * (6 + n), R, y + n * (6 + n), GOLD, 0.24 * k, 0.8);
      for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n], x = L + 40 + a * (R - L - 80), v = 184 + b * 84, sh = Math.sin(now * 11 + n * 2.1) * 0.9 * k, c1 = [LAMP, '150,206,196', '236,178,120', '216,160,200'][n % 4]; if (Math.hypot(x - 200, v - 226) < 22) continue; light(x + sh, v + k * 3, 2.2 + b * 1.4, c1, 0.95); } king(200, lerp(222, 230, k), 1, 6.6);
    },
    paw({ s, now }) {
      const k = ramp(s, 0.8, 5); sky(1); g.fillStyle = '#17152a'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, SAND, 0.8, 1.3); haze(200, lerp(216, 66, k), 170, 150, 0.4 + 0.7 * k);
      for (let n = 0; n < 24; n++) { const [a, b] = RND[n], x = 40 + a * 320, y = -50 + b * 200; light(x, y, 1.6 + b * 1.6, n % 3 ? LAMP : GOLD, k * (0.6 + 0.4 * Math.sin(now * 2 + n))); }
      const X = 200, Y = lerp(214, 66, k); for (let n = 0; n < 16; n++) { const u = RND[n + 40][0], v = (RND[n + 40][1] + now * 0.05) % 1, yy = lerp(Y + 26, 214, v); if (yy > Y + 20) { ell(X + (u - 0.5) * lerp(10, 46, v), yy, 1.6, 1.6); fill(`rgba(255,226,150,${0.8 * k * (1 - v)})`); } } gold(X, Y, 1, 8); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; seg(X + Math.cos(t) * 16, Y + Math.sin(t) * 16, X + Math.cos(t) * lerp(16, n % 2 ? 27 : 36, k), Y + Math.sin(t) * lerp(16, n % 2 ? 27 : 36, k), GOLD, k, 1.4); }
      // 两只狮子的前爪，爪子抓了个空
      for (const e of [-1, 1]) at(X + e * lerp(38, 74, k), 252, e * lerp(-0.05, 0.12, k), () => { g.scale(e, 1); const C = '#32467a', E = LAMP; shape([[10, 60], [2, 20, -14, 6], [-34, -4, -36, -20], [-36, -36, -20, -38], [0, -46, 24, -34], [74, -22, 110, 60]]); g.closePath(); fill(C); ink(E, 1, 2); for (let n = 0; n < 4; n++) { const x = -26 + n * 13, y = -20 - n * 4.4; ell(x, y, 10, 13, -0.2); fill(C); ink(E, 1, 1.7); shape([[x - 6, y - 9], [x - 12, y - 20, x - 13, y - 29], [x - 4, y - 23, x + 2, y - 11]]); g.closePath(); fill('#f4ead0'); ink('90,66,40', 1, 1); } for (let n = 0; n < 9; n++) seg(24 + n * 8, -18 + n * 5, 20 + n * 8, -8 + n * 5, E, 0.4, 0.9); });
    },
    reigns({ s, now }) {
      // 一个王过去，又一个王过去；但以理的窗一直亮着，一直朝西开着
      const t = cl(s / 7), k = ramp(s, 0, 7); sky(0.9); dawn(0.45); far(182, 0.8); ground(188, '#1a2142'); const A = (q) => [lerp(-40, 440, q), 92 - Math.sin(Math.PI * cl(q)) * 42]; g.setLineDash([3, 6]); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(...A(q)); ink(GOLD, 0.6, 1.1); g.setLineDash([]);
      const a = A(lerp(0.36, 0.84, k)), b = A(lerp(-0.12, 0.4, k)); light(a[0], a[1], 8, KING, 1 - 0.45 * k); crown(a[0], a[1] - 12, 1, GOLD, 1 - 0.45 * k); light(b[0], b[1], 8, CYRUS, k); crown(b[0], b[1] - 12, 1, CYRUS, Math.max(0.02, k));
      at(200, 214, 0, () => { g.beginPath(); g.rect(-62, -112, 124, 112); fill('#1f2950'); ink(PALE, 1, 1.6); for (let y = -102, m = 0; y < 0; y += 10, m++) { seg(-62, y, 62, y, PALE, 0.16, 0.5); for (let x = -62 + (m % 2) * 11; x < 62; x += 22) seg(x, y, x, Math.min(0, y + 10), PALE, 0.13, 0.5); } seg(-68, -112, 68, -112, GOLD, 1, 2.6); seg(-62, -50, 62, -50, GOLD, 0.9, 1.6); g.beginPath(); g.moveTo(20, 0); g.lineTo(20, -26); g.arc(33, -26, 13, Math.PI, TAU); g.lineTo(46, 0); g.closePath(); fill('#4b3a2c'); ink(GOLD, 1, 1.4); const W = () => { g.beginPath(); g.moveTo(-34, -58); g.lineTo(-34, -80); g.arc(-10, -80, 24, Math.PI, TAU); g.lineTo(14, -58); g.closePath(); }; W(); fill('#e8b970'); W(); ink(GOLD, 1, 2.2); for (const e of [-1, 1]) { path([[-10 + e * 24, -84], [-10 + e * 40, -78], [-10 + e * 40, -52], [-10 + e * 24, -58]]); g.closePath(); fill('#4b3a2c'); ink(GOLD, 1, 1.2); } });
      haze(190, 142, lerp(60, 170, k), lerp(50, 110, k), 0.7 + 0.4 * k); jar(204, 156, 17, 1); gold(180, 149, 1, 6.4); palm(96, 216, 62 + 10 * k, 1); palm(118, 218, 44 + 8 * k, 0.9); palm(306, 216, 56 + 10 * k, 1); palm(-60, 214, 56, 0.8); palm(470, 214, 60, 0.8); for (let n = 0; n < 20; n++) { const [u, v] = RND[n + 12]; folk(30 + u * 340, 232 + v * 26, k, 2.6); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
