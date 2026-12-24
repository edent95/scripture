// 《薄伽梵歌》第 4 章故事版的画面：失传的瑜伽、一次次降生、行动里的不行动、各种祭祀、知识的船与火与剑。
// 阿周那 = 金光，黑天 = 青蓝光加一圈细环（不画样子），智者与教导的人 = 银白光，真我与知识 = 暖白、不摇的小火；怀疑与无知 = 灰紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SATTVA, SELF, SILVER, TAMAS, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '战车还停在两军之间', set: 'talk', dur: 5, p: { on: 1 } },
  { at: '传给了太阳神毗婆薮', set: 'chain', dur: 6.5, p: { on: 1 } },
  { at: '在世上失传了', set: 'chain', dur: 7.5, p: { on: 1, far: 1 }, back: 1 },
  { at: '你出生在后', set: 'age', dur: 5.5, p: { on: 1 } },
  { at: '都已经过了许多次出生', set: 'births', dur: 6.5, p: { on: 1 } },
  { at: '凭自己的幻力降生', set: 'descend', dur: 6, p: { on: 1 } },
  { at: '每当正法衰微', set: 'ages', dur: 7.5, p: { on: 1 } },
  { at: '人们怎样归向我', set: 'paths', dur: 6.5, p: { on: 1 } },
  { at: '行动沾染不了我', set: 'still', dur: 5.5, p: { on: 1 } },
  { at: '古时求解脱的人', set: 'road', dur: 6, p: { on: 1 } },
  { at: '什么叫行动，什么叫不行动', set: 'see', dur: 6, p: { on: 1 } },
  { at: '他抛开对结果的执着', set: 'fruit', dur: 6.5, p: { on: 1 } },
  { at: '献供这件事是梵', set: 'offer', dur: 7, p: { on: 1 } },
  { at: '把听觉等感官投进自制之火', set: 'senses', dur: 6.5, p: { on: 1 } },
  { at: '以财物为祭', set: 'kinds', dur: 6, p: { on: 1 } },
  { at: '把呼气投入吸气', set: 'breath', dur: 6, p: { on: 1 } },
  { at: '知识之祭胜过财物之祭', set: 'better', dur: 6, p: { on: 1 } },
  { at: '你要通过顶礼、请教和侍奉', set: 'teach', dur: 7, p: { on: 1 } },
  { at: '一切众生都在真我之中', set: 'within', dur: 7, p: { on: 1 } },
  { at: '知识之船渡过一切罪恶', set: 'boat', dur: 7, p: { on: 1 } },
  { at: '把木柴化为灰烬', set: 'ash', dur: 7.5, p: { on: 1 } },
  { at: '在自己心中找到它', set: 'heart', dur: 6, p: { on: 1 } },
  { at: '满心怀疑的人', set: 'doubt', dur: 6, p: { on: 1 } },
  { at: '用知识之剑斩断', set: 'sword', dur: 6.5, p: { on: 1 } },
];
const START = { talk: { on: 0 }, chain: { on: 0, far: 0 }, age: { on: 0 }, births: { on: 0 }, descend: { on: 0 }, ages: { on: 0 }, paths: { on: 0 }, still: { on: 0 }, road: { on: 0 }, see: { on: 0 }, fruit: { on: 0 }, offer: { on: 0 }, senses: { on: 0 }, kinds: { on: 0 }, breath: { on: 0 }, better: { on: 0 }, teach: { on: 0 }, within: { on: 0 }, boat: { on: 0 }, ash: { on: 0 }, heart: { on: 0 }, doubt: { on: 0 }, sword: { on: 0 } };

/** 第 4、5 章共用的东西 */
export const props = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, dawn } = K, G = gita(K);
  /** 一粒火苗，底在 (x, y)，高 h。sway 摇多少：真我与知识的火是 0 */
  const flame = (x, y, h, c = SELF, a = 1, now = 0, sway = 0) => {
    if (a <= 0.01 || h <= 0.5) return; const w = Math.sin(now * 5 + x) * h * 0.16 * sway;
    const tongue = (k, col, o) => { const H = h * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - H * 0.52, y - H * 0.14, x - H * 0.06 + w * 0.5, y - H * 0.5, x + w, y - H); g.bezierCurveTo(x + H * 0.09 + w * 0.5, y - H * 0.5, x + H * 0.52, y - H * 0.14, x, y); fill(`rgba(${col},${o * a})`); };
    light(x, y - h * 0.3, Math.min(h * 0.17, 9), c, a * 0.85); tongue(1, c, 0.45); tongue(0.74, c, 0.75); tongue(0.44, '255,252,240', 0.95);
  };
  /** 一堆火：底宽 w、高 h */
  const fire = (x, y, w, h, now, a = 1, c = RAJAS) => { if (a <= 0.01 || h < 1) return; light(x, y - h * 0.35, h * 0.26, c, a * 0.8); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4, k = (1 - Math.abs(u) * 0.55) * (0.78 + 0.22 * Math.sin(now * (4 + (n % 3)) + n * 2.1)); flame(x + u * w * 0.5, y, h * k, n % 2 ? c : GOLD, a * 0.6, now + n, 1); } for (let n = 0; n < 7; n++) { const t = (now * 0.35 + n / 7) % 1; ell(x + Math.sin(n * 2.3 + t * 4) * w * 0.4, y - h * (0.6 + t * 0.9), 1.1, 1.1); fill(`rgba(${GOLD},${a * (1 - t)})`); } };
  /** 砖砌的祭火坛，火在 (x, y) 上面 */
  const altar = (x, y, k = 1) => { for (let n = 0; n < 3; n++) { const w = (54 + n * 20) * k, h = 9 * k, t = y + n * h; g.beginPath(); g.rect(x - w / 2, t, w, h); fill(['#4a3040', '#3c2a3c', '#302438'][n]); ink(GOLD, 0.9, 1.1); for (let m = 1; m < 5 + n; m++) { const u = x - w / 2 + (w * (m - (n % 2) * 0.4)) / (5 + n); seg(u, t + 1, u, t + h - 1, GOLD, 0.35, 0.7); } } };
  /** 太阳 */
  const sun = (x, y, r, now, a = 1) => { const q = g.createRadialGradient(x, y, r * 0.5, x, y, r * 5); q.addColorStop(0, `rgba(255,210,130,${0.5 * a})`); q.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = q; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.05, l = n % 2 ? 1.75 : 1.45; seg(x + Math.cos(t) * r * 1.2, y + Math.sin(t) * r * 1.2, x + Math.cos(t) * r * l, y + Math.sin(t) * r * l, GOLD, a * 0.85, 1.2); } ell(x, y, r, r); fill(`rgba(255,222,150,${a})`); ink(GOLD, a, 1.4); for (let n = 1; n < 4; n++) ring(x, y, r * (1 - n * 0.2), '190,130,60', 0.35 * a, 0.7); };
  const flower = (x, y, r, a = 1, c = '232,150,170', open = 1) => { for (const [m, k] of [[7, 1], [6, 0.62]]) for (let n = 0; n < m; n++) { const t = -Math.PI / 2 + ((n - (m - 1) / 2) / m) * TAU * open; at(x, y, t + Math.PI / 2, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 0.44 * k, -r * 0.4 * k, -r * 0.3 * k, -r * 0.9 * k, 0, -r * k); g.bezierCurveTo(r * 0.3 * k, -r * 0.9 * k, r * 0.44 * k, -r * 0.4 * k, 0, 0); fill(`rgba(${k < 1 ? '122,60,86' : '86,44,70'},${a})`); ink(c, a, 1); }); } ell(x, y, r * 0.16, r * 0.16); fill(`rgba(${GOLD},${a})`); };
  const bell = (x, y, k, a = 1, now = 0) => at(x, y, Math.sin(now * 2.4) * 0.16, () => { g.scale(k, k); g.globalAlpha = a; ring(0, -17, 3.6, GOLD, 1, 1.4); g.beginPath(); g.moveTo(-4, -13); g.bezierCurveTo(-11, -10, -9, 4, -15, 11); g.lineTo(15, 11); g.bezierCurveTo(9, 4, 11, -10, 4, -13); g.closePath(); fill('#6a4a20'); ink(GOLD, 1, 1.4); for (const y1 of [-3, 6]) seg(-9 - (y1 > 0 ? 3 : 0), y1, 9 + (y1 > 0 ? 3 : 0), y1, GOLD, 0.6, 0.8); ell(0, 14, 3, 3); fill(`rgb(${GOLD})`); g.globalAlpha = 1; });
  const lamp = (x, y, k, a = 1, now = 0) => { g.globalAlpha = a; at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(0, 17, 13, 4); g.lineTo(20, -2); g.quadraticCurveTo(2, 3, -15, 0); g.closePath(); fill('#6a4030'); ink(GOLD, 1, 1.3); seg(-5, 10, 5, 10, GOLD, 1, 2); }); flame(x + 18 * k, y - 1, 14 * k, GOLD, 1, now, 0.6); g.globalAlpha = 1; };
  const mango = (x, y, k, a = 1) => at(x, y, 0.4, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(13, -12, 13, 10, 0, 12); g.bezierCurveTo(-13, 11, -9, -10, 0, -11); g.closePath(); fill('#a8702e'); ink(GOLD, 1, 1.2); g.beginPath(); g.moveTo(0, -11); g.quadraticCurveTo(8, -20, 15, -15); g.quadraticCurveTo(8, -9, 0, -11); fill('#2e5a48'); ink('142,200,170', 1, 0.9); g.globalAlpha = 1; });
  const cloth = (x, y, k, a = 1, now = 0) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; const w = Math.sin(now * 1.6) * 2; g.beginPath(); g.moveTo(-15, -11); g.quadraticCurveTo(0, -17 + w, 15, -11); g.quadraticCurveTo(11 + w, 2, 16, 14); g.quadraticCurveTo(6, 9 - w, 0, 14); g.quadraticCurveTo(-8, 9 + w, -16, 13); g.quadraticCurveTo(-11, 1, -15, -11); g.closePath(); fill('#3c3468'); ink('190,172,230', 1, 1.2); for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(n * 7, -13); g.quadraticCurveTo(n * 7 + 3 + w, 0, n * 8, 11); ink('190,172,230', 0.55, 0.8); } g.globalAlpha = 1; });
  /** 感官追着跑的五样东西：声、色、香、味、触 */
  const FIVE = [[bell, GOLD], [lamp, '255,206,130'], [(x, y, k, a) => flower(x, y + 9 * k, 22 * k, a), '232,150,170'], [mango, '238,170,90'], [cloth, '190,172,230']];
  /** 结果子的树；(x, y) 是树根。返回每个果子的位置 */
  const fruitTree = (x, y, k, now, hang = 1, gone = () => 0) => {
    g.beginPath(); g.moveTo(x - 9 * k, y); g.quadraticCurveTo(x - 3 * k, y - 34 * k, x - 7 * k, y - 66 * k); g.lineTo(x + 6 * k, y - 66 * k); g.quadraticCurveTo(x + 3 * k, y - 30 * k, x + 11 * k, y); g.closePath(); fill('#3a2c34'); ink(GOLD, 0.9, 1.2); for (let n = 0; n < 5; n++) seg(x - 3 * k, y - (8 + n * 11) * k, x + 2 * k, y - (13 + n * 11) * k, GOLD, 0.4, 0.8);
    for (const [u, v, r] of [[-38, -84, 28], [38, -86, 29], [-20, -110, 29], [22, -112, 28], [0, -88, 32]]) { ell(x + u * k, y + v * k, r * k * 1.1, r * k * 0.86); fill('#17352f'); ink('142,200,170', 0.6, 1); for (let n = 0; n < 9; n++) { const t = n * 2.4, d = r * k * (0.25 + (n % 4) * 0.19); g.beginPath(); g.arc(x + u * k + Math.cos(t) * d, y + v * k + Math.sin(t) * d * 0.8, 3.4 * k, 0.4, 2.8); ink('142,200,170', 0.5, 0.7); } }
    const out = [[-54, -72], [-30, -62], [-34, -100], [-6, -72], [-4, -118], [20, -66], [28, -104], [48, -74], [58, -96]].map(([u, v], n) => [x + u * k + Math.sin(now * 0.9 + n) * 0.8, y + v * k]);
    out.forEach(([u, v], n) => { const o = hang * (1 - gone(n)); if (o > 0.02) { seg(u, v - 9 * k, u, v - 4 * k, '142,200,170', o, 1); light(u, v, 4.6 * k, GOLD, o); } }); return out;
  };
  /** 车上：弓在车板上，两边是两军 */
  const cart = (s, now, day = 0.55) => { sky(0.5); dawn(day); G.hills(120, L, R, 0.8); G.ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 27; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65); G.cockpit(); G.gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) G.arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); };
  /** 一个人说给另一个人听：一串点子走过去 */
  const say = (x0, y0, x1, y1, s, c, bow = 24, from = 0.4) => { for (let n = 0; n < 15; n++) { const u = ramp(s, from + n * 0.12, from + 0.9 + n * 0.12), t = (n + 1) / 16; ell(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * bow, 1.9, 1.9); fill(`rgba(${c},${0.95 * u})`); } };
  const rings = (x, y, c, now, a = 1, m = 6, d = 13) => { for (let n = 0; n < m; n++) ring(x, y, 18 + n * d + ((now * 6) % d), c, a * (0.8 - (n * 0.72) / m), 1.2); };
  return { ...G, flame, fire, altar, sun, flower, bell, lamp, mango, cloth, FIVE, fruitTree, cart, say, rings };
};

const sets = (K) => {
  const { g, at, bale, ell, fill, foam, ink, jar, light, palm, path, ring, sea, seg, sky, water, dawn } = K;
  const { hills, ground, arjuna, krishna, dots, flame, fire, altar, sun, FIVE, fruitTree, cart, say, rings } = props(K);
  const crown = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; path([[-12, 5], [-12.8, -3.4], [12.8, -3.4], [12, 5]]); g.closePath(); fill('#6a4a1e'); ink(GOLD, 1, 1.4); seg(-12, 8, 12, 8, GOLD, 1, 1.6); g.globalAlpha = 1; });
  const logs = (x, y, k, burn) => { for (let r = 0; r < 4; r++) for (let n = 0; n < (r % 2 ? 4 : 5 - (r > 1 ? 1 : 0)); n++) { const gone = cl(burn * 1.6 - r * 0.12 - RND[r * 7 + n] * 0.35); if (gone >= 1) continue; const h = 11 * k * (1 - gone), yy = y - r * 11 * k * (1 - burn * 0.7); if (r % 2) { g.beginPath(); g.roundRect(x - 62 * k + r * 4 * k, yy - h - n * 0.6, (124 - r * 8) * k, h * 0.55, 3); fill(`rgb(${lerp(92, 24, gone)},${lerp(60, 20, gone)},${lerp(44, 28, gone)})`); ink(gone > 0.3 ? RAJAS : GOLD, 0.9 * (1 - gone), 1); break; } const u = x + (n - 2 + (r > 1 ? 0.5 : 0)) * 25 * k; ell(u, yy - h / 2, 9.5 * k * (1 - gone * 0.4), h / 2 + 1); fill(`rgb(${lerp(106, 24, gone)},${lerp(70, 20, gone)},${lerp(48, 28, gone)})`); ink(gone > 0.3 ? RAJAS : GOLD, 1 - gone, 1.2); for (const q of [0.62, 0.3]) { ell(u, yy - h / 2, 9.5 * k * q, (h / 2) * q); ink(GOLD, 0.6 * (1 - gone), 0.7); } } };

  return {
    talk({ s, now }) { cart(s, now); arjuna(150, 224, 0.95, 9); krishna(276, 178, 1, 11); rings(276, 178, KRISHNA, now, 0.9, 7); say(262, 182, 164, 216, s, KRISHNA); },
    chain({ s, now, p, B }) {
      sky(0.8); const off = -330 * p.far, k = B.back ? 9 : s; g.save(); g.translate(off * 0.25, 0); hills(214, L, R + 120, 0.7); g.restore(); ground(224); g.save(); g.translate(off, 0);
      const P = [[78, 84], [182, 128], [282, 168]]; for (let n = 0; n < 6; n++) P.push([336 + n * 40, 192 + (n % 2) * 6]);
      const drop = B.back ? ramp(s, 1, 3.6) : 0; // 越往后越淡，到最后断了
      P.forEach(([x, y], n) => { if (!n) return; const t = ramp(k, 0.6 + n * 1.05, 1.7 + n * 1.05), [a, b] = P[n - 1], dim = 1 - drop * cl((n - 2) / 5.4); for (let m = 0; m <= 26 * t; m++) { const u = m / 26; if (drop * cl((n - 3) / 4) > RND[n * 26 + m]) continue; ell(lerp(a, x, u), lerp(b, y, u) - Math.sin(u * Math.PI) * 13, 1.7, 1.7); fill(`rgba(${GOLD},${dim})`); } });
      sun(...P[0], 23, now); light(...P[1], 8, SATTVA, ramp(k, 1.5, 2.2)); ring(...P[1], 15, SATTVA, 0.7 * ramp(k, 1.5, 2.2), 1);
      for (let n = 2; n < 9; n++) { const t = ramp(k, 1.4 + (n - 1) * 1.05, 2 + (n - 1) * 1.05) * (1 - drop * cl((n - 3) / 5.6)); if (t > 0.02) { light(...P[n], n > 2 ? 5 : 7, GOLD, t); crown(P[n][0], P[n][1] - (n > 2 ? 14 : 19), n > 2 ? 0.72 : 1.05, t); } }
      if (B.back) { const t = ramp(s, 3.6, 4.8), [x, y] = [660, 92]; krishna(x, y, t, 10); rings(x, y, KRISHNA, now, t * 0.7, 4); dots(x - 4, y + 16, 650, 196, ramp(s, 4.6, 6.4), GOLD, 0); arjuna(648, 206, ramp(s, 3.8, 5), 6 + 3 * ramp(s, 6, 7.2)); }
      else krishna(18, 34, 1, 7), dots(28, 42, 58, 66, ramp(s, 0, 0.9), GOLD, 0);
      g.restore();
    },
    age({ s, now }) {
      sky(0.7); hills(206, L, R, 0.6); ground(216); // 一道弧 = 一次出生：太阳的在很久以前，黑天的就在眼前；从这里往回数，数不到那么远
      for (const [x, r, c, t] of [[62, 74, GOLD, 1], [330, 27, KRISHNA, ramp(s, 0.4, 1.6)]]) { g.beginPath(); g.arc(x, 216, r, Math.PI, TAU); ink(c, 0.95 * t, 1.8); g.beginPath(); g.arc(x, 216, r - 6, Math.PI, TAU); ink(c, 0.4 * t, 0.9); } sun(62, 142, 22, now); krishna(330, 189, 1, 9); arjuna(258, 206, 1, 8); say(264, 196, 316, 186, s, GOLD, 14, 0);
      for (let n = 0; n < 15; n++) { const x = 296 - n * 5 - n * n * 0.62, t = ramp(s, 1.6 + n * 0.15, 2.2 + n * 0.15); ell(x, 230, 2.1, 1.5); fill(`rgba(${GOLD},${t * (1 - n / 16)})`); } const t = ramp(s, 2, 4.4); for (let n = 0; n < 26 * t; n++) { const u = n / 25; ell(lerp(324, 178, u), 168 - Math.sin(u * Math.PI * 0.62) * 70, 1.9, 1.9); fill(`rgba(${GOLD},${(1 - u) ** 0.7})`); }
    },
    births({ s, now }) {
      sky(0.75); for (const [y, c, all] of [[128, KRISHNA, 1], [226, GOLD, 0]]) {
        seg(L - 300, y, R + 300, y, PALE, 0.55, 1); for (let n = 1; n < 4; n++) seg(L - 300, y + n * 4, R + 300, y + n * 4, PALE, 0.2 - n * 0.04, 0.6);
        for (let n = 0; n < 13; n++) { const x = 330 - n * 58, seen = n === 0 ? 1 : all ? ramp(s, 0.4 + n * 0.38, 1 + n * 0.38) : 0; // 一道弧 = 一生
          g.beginPath(); g.arc(x, y, 25, Math.PI, TAU); ink(seen > 0.02 ? c : PALE, seen > 0.02 ? 0.3 + 0.7 * seen : 0.35, seen > 0.5 ? 1.7 : 1); if (seen > 0.02) { g.beginPath(); g.arc(x, y, 19, Math.PI, TAU); ink(c, 0.4 * seen, 0.8); light(x, y - 25, n ? 5 : 7.5, c, seen); if (all) ring(x, y - 25, n ? 10 : 13, c, 0.75 * seen, 1); } else light(x, y - 25, 3, TAMAS, 0.9) }
      }
    },
    descend({ s, now }) {
      sky(0.9); hills(218, L, R, 0.7); ground(226); const t = ramp(s, 1, 4); light(200, 42, 12, KRISHNA, 1); for (let n = 0; n < 5; n++) ring(200, 42, 21 + n * 8, KRISHNA, 0.7 - n * 0.12, 1); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + now * 0.04; seg(200 + Math.cos(a) * 58, 42 + Math.sin(a) * 58, 200 + Math.cos(a) * (n % 2 ? 66 : 74), 42 + Math.sin(a) * (n % 2 ? 66 : 74), KRISHNA, 0.55, 1); } // 上面那一位没有动
      for (let n = 0; n < 12; n++) { const pts = [], y = 126 + n * 3.6; for (let x = L; x <= R; x += 9) pts.push([x, y + Math.sin(x * 0.03 + n * 0.5 + now * 0.7) * 6 + Math.sin(x * 0.011 - n * 0.7) * 7]); path(pts); ink([SATTVA, RAJAS, '160,142,200'][n % 3], 0.62, 1); } // 原质织成的一层纱
      const y = lerp(60, 204, t); const q = g.createLinearGradient(0, 60, 0, y); q.addColorStop(0, `rgba(${KRISHNA},0.05)`); q.addColorStop(1, `rgba(${KRISHNA},0.5)`); path([[195, 58], [205, 58], [211, y], [189, y]]); g.closePath(); g.fillStyle = q; g.fill(); krishna(200, y, 1, 9); if (t > 0.98) { for (let n = 0; n < 4; n++) { ell(200, 214, 22 + n * 15 + ((now * 5) % 15), 5 + n * 3); ink(KRISHNA, 0.6 - n * 0.14, 1); } } for (let n = 0; n < 14; n++) { const x = 200 + (n % 2 ? 1 : -1) * (54 + n * 9.5); light(x, 230 + (n % 3) * 7, 3, n % 3 ? LAMP : GOLD, 0.85); }
    },
    ages({ s, now, half }) {
      sky(0.65); const sweep = lerp(20, 460, ramp(s, 0, 6.6)), W = 140; g.fillStyle = '#1c1526'; g.fillRect(L, 224, R - L, 500); seg(L, 224, R, 224, PALE, 0.5, 1); const dip = (x) => { const u = ((x - 60) / W) - Math.round((x - 60) / W); return Math.exp(-((u * 4.6) ** 2)); }, line = (x) => 118 + dip(x) * 46;
      for (let c = Math.ceil((L - 60) / W); c <= (R - 60) / W; c++) { const x0 = 60 + c * W, up = x0 < 0 || x0 > 420 ? 1 : ramp(sweep, x0 - 66, x0 - 14); if (Math.abs(x0 - 200) > half + 70) continue; for (let n = 0; n < 9; n++) { const u = (n - 4) / 4, h = (1 - u * u * 0.75) * 56 * up * (0.85 + 0.15 * Math.sin(now * 3 + n * 1.9)); path([[x0 + u * 42 - 7, 224], [x0 + u * 38 + Math.sin(now * 2 + n) * 2, 224 - h], [x0 + u * 42 + 7, 224]]); g.closePath(); fill('rgba(112,40,48,0.85)'); ink(RED, 0.85 * up, 1); }
        const d = x0 < 0 || x0 > 420 ? 1 : ramp(sweep, x0 - 8, x0 + 44); if (d > 0) { const y = lerp(-20, 146, d); for (let n = 0; n < 9; n++) seg(x0 - 5 + n * 1.25, y - 64 - (n % 3) * 13, x0 - 3 + n * 0.75, y - 6, KRISHNA, 0.34, 1); krishna(x0, y, 1, 8); } }
      const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, line(x)]); for (const [d, a, w] of [[0, 1, 2.2], [6, 0.7, 1.2]]) { path(pts.map(([x, y]) => [x, y + d])); ink(SATTVA, a, w); } for (let x = L + 4; x < R; x += 14) seg(x, line(x), x + dip(x) * 5, line(x) + 15, SATTVA, 0.55, 1);
    },
    paths({ s, now }) {
      sky(0.75); const C = [200, 122], N = 18, col = [GOLD, LAMP, '232,150,170', '142,200,170', '190,172,230', RAJAS]; ell(200, 128, 520, 190); for (let n = 0; n < 3; n++) ring(C[0], C[1], 150 + n * 90, PALE, 0.12, 0.8);
      for (let n = 0; n < N; n++) { const a = (n / N) * TAU + 0.1, far = 400 + 40 * RND[n], b = (n % 2 ? 1 : -1) * (0.45 + RND[n + 40] * 0.5), P = (u) => { const r = lerp(24, far, u), t = a + b * Math.sin(u * 5.2) * 0.42 * cl(u * 3); return [C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r * 0.86]; }; const pts = []; for (let u = 0; u <= 1; u += 0.02) pts.push(P(u)); path(pts); ink(col[n % 6], 0.42, 1); const back = ramp(s, 1.2 + (n % 5) * 0.2, 3.6 + (n % 5) * 0.2), m = Math.floor(pts.length * 0.3 * back); if (m > 1) { path(pts.slice(0, m)); ink(KRISHNA, 0.95, 2); } for (let q = 0; q < 3; q++) light(...P(cl(lerp(0.5 + q * 0.2, 0.17 + q * 0.13 + RND[n + q * 20] * 0.05, ramp(s, 0, 5.6)))), 3.6 - q * 0.4, col[(n + q) % 6], 1); } // 从哪边来，就从哪边迎
      krishna(...C, 1, 12); for (let n = 0; n < 4; n++) ring(...C, 24 + n * 6, KRISHNA, 0.6 - n * 0.13, 1);
    },
    still({ s, now }) {
      sky(0.7); const C = [200, 136], k = ramp(s, 0, 2.6); for (let n = -13; n <= 13; n++) { const y0 = n * 13 + 6, e = y0 < 0 ? -1 : 1, Y = (x) => { return C[1] + e * Math.abs(y0) + Math.sin(x * 0.02 + now * 0.9 + n) * 3; }, far = (x, y) => Math.hypot(x - C[0], y - C[1]) > 68 * k, pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y(x)]); const c = [RAJAS, LAMP, '160,142,200'][(n + 15) % 3]; for (const run of pts.every(([x, y]) => far(x, y)) ? [pts] : [pts.filter(([x, y]) => x < C[0] && far(x, y)), pts.filter(([x, y]) => x >= C[0] && far(x, y))]) { path(run); ink(c, 0.4, 0.9); } for (let m = 0; m < 12; m++) { const x = L + ((now * (24 + (n & 3) * 6) + m * 104 + RND[n + 20] * 100) % (R - L)); if (!far(x, Y(x))) continue; ell(x, Y(x), 2, 2); fill(`rgba(${c},0.95)`); } }
      const q = g.createRadialGradient(...C, 8, ...C, 66); q.addColorStop(0, `rgba(${KRISHNA},0.4)`); q.addColorStop(1, `rgba(${KRISHNA},0)`); g.fillStyle = q; g.fillRect(130, 66, 140, 140); krishna(...C, 1, 13); for (const r of [40, 60]) ring(...C, r, KRISHNA, 0.75 * k, 1.1);
    },
    road({ s, now }) {
      sky(0.7); dawn(0.35); hills(122, L, R, 1); ground(132, '#1d2138'); const X = (t) => 200 + Math.sin(t * 4.4 + 0.5) * 52 * t + (1 - t) * 26, Y = (t) => 128 + t * t * 170; for (const e of [-1, 1]) { const pts = []; for (let t = 0; t <= 1.02; t += 0.03) pts.push([X(t) + e * (3 + t * 46), Y(t)]); path(pts); ink(GOLD, 0.85, 1.4); } for (let n = 0; n < 15; n++) { const t = n / 15; seg(X(t) - (2 + t * 38), Y(t), X(t) + 2 + t * 38, Y(t), GOLD, 0.13, 0.8); }
      const go = ramp(s, 0.4, 5) * 0.05; for (let n = 0; n < 11; n++) { const t = Math.max(0.03, 0.67 - n * 0.062 - go); light(X(t) + (n % 2 ? -1 : 1) * t * 14, Y(t) - 3 * t, 1.6 + t * 6, SILVER, 1); for (const e of [-1, 1]) if (n % 2) { const x = X(t) + e * (7 + t * 58), y = Y(t); seg(x, y, x, y - 34 * t, PALE, 0.8, 1 + t); flame(x, y - 34 * t, 5 + 16 * t, GOLD, 1, now + n, 0.5); } }
      const t = ramp(s, 1.6, 4.8); arjuna(lerp(74, X(0.8), t), lerp(236, Y(0.8) - 4, t), 1, 9); dots(74, 240, X(0.8), Y(0.8), t, GOLD, 0);
    },
    see({ s, now }) {
      sky(0.7); hills(228, L, R, 0.5); ground(236); const k = ramp(s, 0.4, 2.6), A = [0, 0], C = [0, 0]; // 一大一小、一高一低，不然像两只眼睛。左：外面忙，里面静。右：外面静，里面忙
      at(122, 112, 0, () => { g.scale(1.12, 1.12); for (let n = 0; n < 30; n++) { const r = 34 + (n % 6) * 7.4, a = now * (1.7 - (n % 6) * 0.16) + n * 2.4; g.beginPath(); g.arc(...A, r, a, a + 0.75); ink(n % 3 ? RAJAS : GOLD, 0.95, 1.7); const x = A[0] + Math.cos(a + 0.75) * r, y = A[1] + Math.sin(a + 0.75) * r; ell(x, y, 2, 2); fill(`rgba(${GOLD},1)`); } ell(...A, 27, 27); fill('#0d1630'); ring(...A, 27, SELF, 0.9 * k, 1.3); flame(A[0], A[1] + 14, 32, SELF, k); });
      at(316, 172, 0, () => { g.scale(0.66, 0.66); for (let n = 0; n < 5; n++) ring(...C, 76 - n * 4.5, LAMP, 0.85 - n * 0.15, 1.1); ell(...C, 44, 44); fill('#0d1630'); ring(...C, 44, LAMP, 0.8, 1.2); for (let n = 0; n < 22; n++) { const r = 9 + (n % 6) * 5, a = -now * (3.4 - (n % 5) * 0.3) + n * 1.9; g.beginPath(); g.arc(...C, r, a, a + 0.8); ink(n % 3 ? RED : RAJAS, k, 2.4); } });
      light(56, 224, 8, SILVER, 1); for (let n = 0; n < 3; n++) ring(56, 224, 15 + n * 7, SILVER, ramp(s, 3.2, 5) * (0.7 - n * 0.2), 1);
    },
    fruit({ s, now }) {
      sky(0.8); hills(222, L, R, 0.6); ground(232, '#182236'); const cut = (n) => ramp(s, 2 + n * 0.3, 2.9 + n * 0.3), F = fruitTree(236, 232, 1.32, now), H = [88, 196]; // 线一根根松开，果子留在树上，手上的活照做
      F.forEach(([x, y], n) => { const c = cut(n), m = 20; g.beginPath(); for (let q = 0; q <= m; q++) { const u = q / m, sag = Math.sin(u * Math.PI) * lerp(6, 10, c); const X = lerp(H[0], x, u), Yy = lerp(H[1], y, u) + sag + c * c * u * (228 - lerp(H[1], y, u) - 6); q ? g.lineTo(X, Yy) : g.moveTo(X, Yy); } ink(GOLD, 0.85 * (1 - c * 0.85), 1.2); });
      light(...H, 10, SILVER, 1); for (let n = 0; n < 3; n++) ring(...H, 18 + n * 8, SILVER, 0.6 * ramp(s, 4, 5.6) * (1 - n * 0.28), 1.1);
      at(130, 206, 0.95, () => jar(0, 14, 30, 1)); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(143, 201 + n * 0.8); g.quadraticCurveTo(168 + n * 2, 203, 178 + n * 4, 233); ink(LAMP, 0.85, 1.2); } for (let n = 0; n < 14; n++) { const t = (now * 0.9 + n / 14) % 1; ell(146 + t * 42 + (n % 3) * 3, 202 + t * t * 32, 1.3, 1.3); fill(`rgba(${LAMP},${1 - t * 0.4})`); } for (let n = 0; n < 4; n++) { ell(200, 239, 30 + n * 14, 3 + n * 1.6); ink(LAMP, 0.6 - n * 0.13, 0.9); }
    },
    offer({ s, now }) {
      sky(0.7); hills(236, L, R, 0.5); ground(244, '#1c1b2c'); const one = ramp(s, 3.2, 5.8), mix = (a) => a.split(',').map((v, n) => Math.round(lerp(+v, +SELF.split(',')[n], one))).join(), y = 214; if (one > 0.02) { const q = g.createRadialGradient(200, 160, 10, 200, 160, 190); q.addColorStop(0, `rgba(${SELF},${0.42 * one})`); q.addColorStop(1, `rgba(${SELF},0)`); g.fillStyle = q; g.fillRect(0, -40, 400, 400); }
      altar(200, y); fire(200, y, 44, 74, now, 1, mix(RAJAS)); const T = ramp(s, 0.2, 1.4);
      at(lerp(330, 262, T), lerp(96, 118, T), -0.34, () => { const c = mix(GOLD); g.beginPath(); g.roundRect(18, -4, 150, 7, 3.5); fill('#5a3a28'); ink(c, 1, 1.4); for (let n = 0; n < 6; n++) seg(30 + n * 8, -3, 30 + n * 8, 2, c, 0.8, 1); g.beginPath(); g.moveTo(-34, -7); g.quadraticCurveTo(-26, 17, -4, 16); g.quadraticCurveTo(16, 14, 20, -4); g.closePath(); fill('#6a4630'); ink(c, 1, 1.6); ell(-7, -6, 26, 4.6); fill(`rgba(${mix('238,206,110')},1)`); ink(c, 1, 1.1); });
      const x0 = 233, y0 = 128, q = ramp(s, 1.2, 2.2); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(x0 - 3 + n * 1.2, y0); g.quadraticCurveTo(x0 - 18 + n * 1.5, y0 + 10, lerp(x0, 208, q) + n * 1.4, lerp(y0, 186, q)); ink(mix('244,212,120'), 0.95, 2); }
      light(352, 92, 9, mix(LAMP), 1); for (const [x, yy, r] of [[200, 180, 70], [262, 118, 46], [352, 92, 26]]) for (let n = 0; n < 2; n++) ring(x, yy, r + n * 7, SELF, one * (0.75 - n * 0.3), 1.2); // 勺子、酥油、火、倒的人，都成了同一种光
    },
    senses({ s, now }) {
      sky(0.7); hills(236, L, R, 0.5); ground(244, '#1c1b2c'); altar(200, 214); fire(200, 214, 38, 48 + 18 * ramp(s, 3, 5.6), now, 1, RAJAS); const back = ramp(s, 1.8, 5.2);
      FIVE.forEach(([draw, c], n) => { const a = Math.PI * (1.06 + n * 0.22), x = 200 + Math.cos(a) * 148, y = 196 + Math.sin(a) * 138; draw(x, y, 1.45, lerp(1, 0.85, back), now); const k = n === 0 || n === 4 ? 0.8 : 0.78, tip = lerp(k, 0.1, cl(back * 1.3 - Math.abs(n - 2) * 0.1)), P = (u) => [lerp(200, x, u) + Math.sin(u * 7 + now * 2 + n) * 5 * u, lerp(196, y, u) + Math.cos(u * 6 + now * 1.7) * 3 * u]; const pts = []; for (let u = 0; u <= tip; u += 0.03) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(c, 1, 2.2); } light(...P(tip), 5, c, 1); for (let u = tip + 0.05; u < k; u += 0.055) { ell(...P(u), 1.1, 1.1); fill(`rgba(${c},0.5)`); } if (n === 0) for (let m = 0; m < 3; m++) { const t = (now * 0.5 + m / 3) % 1; ring(x, y, 22 + t * 26, GOLD, 0.6 * (1 - t) * (1 - back * 0.5), 1); } }); // 伸出去的五根线，收回来，投进火里
    },
    kinds({ s, now }) {
      sky(0.7); hills(232, L, R, 0.5); ground(240, '#1c1b2c'); [56, 152, 248, 344].forEach((x, n) => { const t = ramp(s, 0.3 + n * 0.7, 1.8 + n * 0.7), y = 214; altar(x, y, 0.72); fire(x, y, 24, 22 + 22 * t, now + n * 3, 1, n === 3 ? '255,214,140' : RAJAS); const Y = lerp(96, 124, t), W = (k) => Y + k; for (let m = 0; m < 9; m++) { ell(x, 142 + m * 4, 1.2, 1.2); fill(`rgba(${GOLD},${0.7 * t})`); }
        if (n === 0) { bale(x + 12, W(4), 26, 22, 1); for (let m = 0; m < 9; m++) { ell(x - 14 + (m % 3) * 8, W(2 - Math.floor(m / 3) * 5), 4.6, 2.4); fill('#8a6428'); ink(GOLD, 1, 1); } ring(x - 12, W(-22), 8, GOLD, 1, 1.8); light(x - 12, W(-31), 3, '232,110,120', 1); } // 财物
        if (n === 1) { g.beginPath(); g.moveTo(x - 25, W(-14)); g.quadraticCurveTo(x - 20, W(8), x, W(8)); g.quadraticCurveTo(x + 20, W(8), x + 25, W(-14)); g.closePath(); fill('#4a3430'); ink(GOLD, 1, 1.5); ell(x, W(-14), 25, 6); fill('#0c1022'); ink(GOLD, 1, 1.4); for (const e of [-1, 1]) seg(x + e * 8, W(8), x + e * 10, W(12), GOLD, 1, 1.4); } // 空碗
        if (n === 2) { for (let m = 0; m < 3; m++) { ell(x, W(6 - m * 3), 30 - m * 2, 7); fill('#2e4a3e'); ink('142,200,170', 1, 1); } for (let m = 0; m < 12; m++) seg(x - 26 + m * 4.7, W(4), x - 22 + m * 3.9, W(9), '142,200,170', 0.7, 0.8); flame(x, W(-3), 26, SELF, 1); ring(x, W(-14), 22, SELF, 0.5, 1); } // 静坐的草垫
        if (n === 3) for (let m = 0; m < 5; m++) { const e = (m - 2) * 0.09; at(x, W(-8), e, () => { g.beginPath(); g.roundRect(-31, -17 + m * 7, 62, 6, 1.5); fill('#7a6238'); ink(GOLD, 1, 1); for (let q = 0; q < 11; q++) seg(-26 + q * 4.7, -14 + m * 7, -23.4 + q * 4.7, -14 + m * 7, '50,34,30', 0.9, 1.3); ell(0, -14 + m * 7, 1.6, 1.6); fill('#0c1022'); }); } }); // 贝叶上的经
    },
    breath({ s, now }) {
      sky(0.7); hills(238, L, R, 0.5); ground(246); const C = [200, 138], calm = ramp(s, 1.2, 5.4), W = lerp(420, 132, calm), mix = (k) => LAMP.split(',').map((v, n) => Math.round(lerp(+v, +RAJAS.split(',')[n], cl(k)))).join(); // 上面一股往里吸，下面一股往外呼；各自走到中间就倒进对方、换成对方的颜色，最后短下来，停在小火两旁
      for (const e of [-1, 1]) { const y0 = C[1] + e * 46, Y = (x, m) => y0 + (m - 2) * lerp(8, 5, calm) + Math.sin(x * 0.028 + e * now * lerp(1.6, 0.3, calm) + m * 0.35) * lerp(13, 1.5, calm), tint = (x) => mix((x - 200) / 110 + 0.5);
        for (let m = 0; m < 5; m++) { const pts = [], o = 0.9 - Math.abs(m - 2) * 0.2, f = 60 / (W * 2), q = g.createLinearGradient(200 - W, 0, 200 + W, 0); for (const u of [0, f, 0.5 - 40 / (W * 2), 0.5 + 40 / (W * 2), 1 - f, 1]) q.addColorStop(u, `rgba(${tint(200 - W + u * W * 2)},${u % 1 ? o : 0})`); for (let x = 200 - W; x <= 200 + W; x += 6) pts.push([x, Y(x, m)]); path(pts); ink(PALE, 0, 1.5); g.strokeStyle = q; g.stroke(); }
        for (let n = 0; n < 8; n++) { const t = (now * lerp(0.1, 0.02, calm) + n / 8) % 1, x = 200 + e * W * (1 - 2 * t), a = cl((W - Math.abs(x - 200)) / 60); for (let k = 9; k >= 0; k--) { const u = x + e * k * 2.6; ell(u, Y(u, 2), 3.6 - k * 0.32, 3.6 - k * 0.32); fill(`rgba(${tint(u)},${a * (1 - k / 10)})`); } light(x, Y(x, 2), 3.4, tint(x) === LAMP ? LAMP : tint(x) === RAJAS ? RAJAS : SELF, a); } }
      const q = 1 + 0.06 * Math.sin(now * 1.1) * (1 - calm); flame(C[0], C[1] + 21 * q, 46 * q, SELF, 1); ring(...C, 30, SELF, 0.35 + 0.4 * calm, 1.1);
    },
    better({ s, now }) {
      sky(0.75); hills(232, L, R, 0.6); ground(240, '#1c1b2c'); const t = ramp(s, 0.6, 4); altar(96, 214, 0.95); fire(96, 206, 26, 20, now, 0.9); for (const [x, y, w] of [[76, 214, 26], [118, 214, 24], [98, 200, 24]]) bale(x, y, w, 15, 1); jar(58, 240, 26, 1); jar(142, 240, 24, 1); for (let n = 0; n < 9; n++) { ell(80 + (n % 5) * 8, 184 - Math.floor(n / 5) * 4, 4.6, 2.2); fill('#8a6428'); ink(GOLD, 1, 0.9); }
      altar(290, 214, 0.95); const h = lerp(26, 148, t); const q = g.createRadialGradient(290, 160, 10, 290, 160, 150); q.addColorStop(0, `rgba(${SELF},${0.4 * t})`); q.addColorStop(1, `rgba(${SELF},0)`); g.fillStyle = q; g.fillRect(140, 10, 300, 300); flame(290, 214, h, SELF, 1); for (let n = 0; n < 3; n++) ring(290, 156, 74 + n * 13, SELF, t * (0.6 - n * 0.17), 1.1);
      for (let n = 0; n < 4; n++) { const e = [84 + n * 9, 172], pts = []; for (let u = 0; u <= t; u += 0.04) pts.push([lerp(e[0], 280, u), lerp(e[1], 176 - (n % 4) * 14, u) - Math.sin(u * Math.PI) * (44 + n * 8) + Math.sin(u * 9 + now + n) * 3]); if (pts.length > 1) { path(pts); ink(PALE, 0.6, 1.3); } } // 一切行动的烟，最后都汇到这一簇
    },
    teach({ s, now }) {
      sky(0.75); hills(214, L, R, 0.7); ground(224, '#182236'); const X = 116; for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(X - 16 + n * 5, 224); g.quadraticCurveTo(X - 10 + n * 3, 170, X - 20 + n * 7, 108); ink(GOLD, 0.85, 2.2); } for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const x = X + e * (32 + n * 15), y0 = 96 + n * 3; seg(x, y0, x + Math.sin(now * 0.7 + n) * 2.4, y0 + 46 + RND[n + (e > 0 ? 9 : 0)] * 66, GOLD, 0.6, 1); } // 榕树，垂着气根
      for (const [u, v, r] of [[-86, 84, 36], [88, 84, 36], [-48, 58, 40], [50, 56, 40], [0, 44, 44], [0, 82, 44]]) { ell(X + u, v, r * 1.2, r * 0.72); fill('#17352f'); ink('142,200,170', 0.55, 1); for (let n = 0; n < 10; n++) { const t = n * 2.4, d = r * (0.2 + (n % 4) * 0.2); g.beginPath(); g.arc(X + u + Math.cos(t) * d * 1.1, v + Math.sin(t) * d * 0.6, 4, 0.4, 2.8); ink('142,200,170', 0.45, 0.7); } }
      g.beginPath(); g.roundRect(X + 22, 200, 66, 20, 5); fill('#2b3a5e'); ink(PALE, 0.9, 1.2); const T = [X + 54, 184], low = ramp(s, 0.2, 1.4), S = [286, lerp(192, 212, low)]; light(...T, 10, SILVER, 1); flame(T[0], T[1] + 8, 18, SELF, 1); for (let n = 0; n < 3; n++) ring(...T, 20 + n * 9, SILVER, 0.6 - n * 0.17, 1); const got = ramp(s, 4.6, 6.6); arjuna(...S, 1, 8 + 2 * got); for (let n = 0; n < 3; n++) { ell(S[0], S[1] + 8, 18 + n * 9, 4 + n * 2); ink(GOLD, 0.6 * low * (1 - n * 0.28), 1.1); } // 俯身
      say(S[0] - 10, S[1] - 6, T[0] + 14, T[1], s, GOLD, 12, 1.2); const w = ramp(s, 3.2, 5.4); for (let q = 0; q < 4; q++) { const pts = []; for (let u = 0; u <= w; u += 0.05) pts.push([lerp(T[0] + 8, S[0], u), lerp(T[1] - 10, S[1] - 12, u) - Math.sin(u * Math.PI) * (44 + q * 9)]); if (pts.length > 1) { path(pts); ink(SELF, 0.95 - q * 0.18, 1.7); } } flame(S[0], S[1] + 6, 17, SELF, got); jar(336, 234, 40, 1);
    },
    within({ s, now }) {
      sky(0.8); const a = ramp(s, 0, 2.2), b = ramp(s, 3.4, 5.6), C = [200, 134], r0 = 82, disc = (r, c, k) => { const q = g.createRadialGradient(...C, r * 0.1, ...C, r); q.addColorStop(0, `rgba(${c},${k})`); q.addColorStop(1, `rgba(${c},${k * 0.12})`); g.fillStyle = q; g.beginPath(); g.arc(...C, r, 0, TAU); g.fill(); }; if (b > 0) { disc(126, KRISHNA, 0.5 * b); for (let n = 0; n < 4; n++) ring(...C, 126 - n * 9, KRISHNA, b * (1 - n * 0.24), n ? 1 : 2.4); }
      disc(r0, SELF, 0.55 * a); ring(...C, r0, SELF, a, 2); ring(...C, r0 - 5, SELF, 0.4 * a, 0.9); flame(C[0], C[1] + 19, 48, SELF, a);
      for (let n = 0; n < 46; n++) { const ang = n * 2.4, d = 34 + 40 * Math.sqrt(RND[n]), t = ramp(s, 0.2 + RND[n + 120] * 1.8, 2 + RND[n + 120] * 2), r = lerp(230 + RND[n + 60] * 60, d, t); light(C[0] + Math.cos(ang) * r, C[1] + Math.sin(ang) * r + Math.sin(now * 1.2 + n) * 0.8, 3, [LAMP, RED, LAMP, '142,200,170', RED][n % 5], 0.95); } arjuna(C[0], C[1] + 34, 1, 6); // 两边的人、别的生灵，先都在真我的光里，再一起在他的光里
    },
    boat({ s, now }) {
      sky(0.35); g.fillStyle = 'rgba(40,30,60,0.35)'; g.fillRect(L, -400, R - L, 1100); const t = ramp(s, 0, 6.6), x = lerp(60, 172, t), base = 176, st = 0.3; for (let n = 0; n < 5; n++) { const q = 1 - n * 0.18; ell(346, 176, 120 * q, 62 * q, 0, Math.PI, TAU); fill(`rgba(${SELF},0.1)`); } g.beginPath(); g.moveTo(276, 186); g.quadraticCurveTo(318, 150, 400, 146); g.lineTo(R, 140); g.lineTo(R, 200); g.lineTo(276, 200); g.closePath(); fill('#2a3450'); ink(SELF, 0.9, 1.3); palm(328, 158, 42, 1); palm(358, 151, 30, 0.85); // 对岸
      water(0, 1, st, base); const y = sea(x, 2, st, base) + 3, r = Math.atan2(sea(x + 20, 2, st, base) - sea(x - 20, 2, st, base), 40) * 0.6;
      at(x, y, r, () => { const q = g.createRadialGradient(0, -34, 4, 0, -34, 120); q.addColorStop(0, `rgba(${SELF},0.42)`); q.addColorStop(1, `rgba(${SELF},0)`); g.fillStyle = q; g.fillRect(-120, -154, 240, 200); g.beginPath(); g.moveTo(-66, -18); g.quadraticCurveTo(-46, 12, 0, 12); g.quadraticCurveTo(46, 12, 70, -24); g.quadraticCurveTo(36, -6, 0, -6); g.quadraticCurveTo(-36, -6, -66, -18); g.closePath(); fill('#5a4030'); ink(SELF, 1, 1.8); for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(-58 + n * 5, -13 + n * 5); g.quadraticCurveTo(0, 4 + n * 3, 60 - n * 6, -17 + n * 6); ink(SELF, 0.45, 0.8); } seg(0, -6, 0, -40, SELF, 1, 2); ell(0, -40, 10, 3); fill('#5a4030'); ink(SELF, 1, 1.2); flame(0, -42, 30, SELF, 1); ring(0, -56, 26, SELF, 0.6, 1); seg(46, -40, 78, 26, GOLD, 0.8, 1.8); });
      arjuna(x - 30, y - 20, 1, 7); water(3, 6, st, base); foam(3, 0.5);
    },
    ash({ s, now }) {
      sky(0.75); hills(222, L, R, 0.6); ground(232, '#1c1b2c'); const burn = ramp(s, 1, 6), up = Math.sin(cl(burn * 1.02) * Math.PI) ** 0.7; for (let n = 0; n < 3; n++) { const w = (96 - n * 26) * burn; ell(200, 233 - n * 4 * burn, w, (13 - n * 2.4) * burn, 0, Math.PI, TAU); fill(['#3c4258', '#4c5268', '#5e647a'][n]); ink(PALE, 0.7 * burn, 0.9); } for (let n = 0; n < 40 * burn; n++) { ell(200 + (RND[n] - 0.5) * 150, 231 - RND[n + 50] * 12 * (1 - Math.abs(RND[n] - 0.5) * 1.8), 1.3, 0.9); fill(n % 6 ? 'rgba(186,196,222,0.8)' : `rgba(${RAJAS},${0.6 + 0.4 * Math.sin(now * 2 + n)})`); }
      logs(200, 232, 1.15, burn); fire(200, 226 - 14 * (1 - burn), 104, 30 + 104 * up, now, cl(1.25 - ramp(s, 5.4, 7.2) * 1.25)); const c = ramp(s, 5.4, 7); flame(200, 218, 92 * c, SELF, c); for (let n = 0; n < 3; n++) ring(200, 176, 50 + n * 12, SELF, c * (0.55 - n * 0.16), 1); for (let n = 0; n < 16; n++) { const t = (now * 0.1 + n / 16) % 1; ell(200 + Math.sin(n * 3 + t * 5) * (40 + t * 60), 216 - t * 190, 1.4, 1); fill(`rgba(170,180,206,${burn * 0.7 * Math.sin(Math.PI * t)})`); }
    },
    heart({ s, now }) {
      sky(0.85); const C = [200, 118], t = ramp(s, 0.4, 4.6), base = 214; const q = g.createRadialGradient(...C, 6, ...C, 150); q.addColorStop(0, `rgba(${GOLD},${0.2 + 0.25 * t})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(50, -40, 300, 320);
      K.water(0, 6, 0, base); for (let n = 0; n < 12; n++) { const w = (30 - n * 1.6) * (0.75 + 0.25 * Math.sin(now * 1.1 + n * 1.9)); seg(200 - w, base + 6 + n * 5.4, 200 + w, base + 6 + n * 5.4, SELF, t * (0.8 - n * 0.06), 1.2); }
      ell(...C, 76, 76); fill('rgba(16,24,48,0.85)'); for (let n = 0; n < 3; n++) ring(...C, 76 + n * 5, GOLD, 0.95 - n * 0.3, n ? 0.9 : 1.8); flame(200, 156, 66, SELF, 0.12 + 0.88 * t); ring(...C, 48, SELF, 0.55 * t, 1);
      for (let n = 0; n < 90; n++) { const a = RND[n] * TAU, r = 70 * Math.sqrt(RND[n + 100]), x = 200 + Math.cos(a + now * 0.1) * r, y = 118 + Math.sin(a + now * 0.1) * r, yb = 118 + Math.sqrt(Math.max(0, 72 * 72 - (x - 200) ** 2)) - RND[n + 200] * 6, k = cl(t * 1.5 - RND[n + 300] * 0.5); ell(x, lerp(y, Math.max(y, yb), k * k), 3.4 - k * 2, 2.6 - k * 1.7); fill(`rgba(${TAMAS},${0.95 - 0.35 * k})`); } // 里面的尘沉下去，火一直在那里
    },
    doubt({ s, now }) {
      sky(0.55); const t = ramp(s, 1.4, 5), a = 1 - 0.7 * t; g.fillStyle = '#10152a'; g.fillRect(L, 226, R - L, 500); seg(L, 226, R, 226, PALE, 0.4, 1);
      const dash = (on) => g.setLineDash?.(on ? [3, 5] : []); dash(t > 0.5); g.globalAlpha = a;
      for (const x of [L + 330, 66]) { g.beginPath(); g.moveTo(x - 90, 226); g.quadraticCurveTo(x - 40, 178, x + 6, 184); g.quadraticCurveTo(x + 50, 190, x + 76, 226); g.closePath(); fill('#1c3040'); ink('142,200,170', 1, 1.4); path([[x - 20, 184], [x - 20, 162], [x - 2, 148], [x + 16, 162], [x + 16, 184]]); g.closePath(); fill('#3a2c34'); ink(GOLD, 1, 1.3); g.beginPath(); g.rect(x - 7, 168, 10, 15); fill(`rgba(${GOLD},0.8)`); palm(x - 46, 198, 40, 1); for (let n = 0; n < 5; n++) seg(x + 24 + n * 9, 192 + n * 5, x + 30 + n * 9, 188 + n * 5, '142,200,170', 0.8, 1); } // 这个世界
      for (const x of [334, 720]) { for (const [u, v, r] of [[-34, 98, 20], [34, 98, 20], [0, 94, 30], [-12, 104, 20], [16, 104, 20]]) { ell(x + u, v, r, r * 0.5); fill('#26345a'); ink(LAMP, 0.9, 1.1); } for (let n = 0; n < 3; n++) { const w = 40 - n * 11; g.beginPath(); g.rect(x - w / 2, 76 - n * 13, w, 13); fill('#33457a'); ink(LAMP, 1, 1.2); } path([[x - 9, 50], [x, 34], [x + 9, 50]]); g.closePath(); fill('#33457a'); ink(LAMP, 1, 1.2); light(x, 30, 3.4, SATTVA, 1); } // 另一个世界
      g.globalAlpha = 1; dash(0); const w = Math.sin(now * 1.7) * 11; for (let n = 0; n < 7; n++) { g.beginPath(); for (let u = 0; u < 5.6; u += 0.3) { const r = 14 + n * 5.4 + Math.sin(u * 3 + now + n) * 4, q = u + n * 1.3 + now * (n % 2 ? 0.4 : -0.5); u ? g.lineTo(200 + w + Math.cos(q) * r, 178 + Math.sin(q) * r * 0.8) : g.moveTo(200 + w + Math.cos(q) * r, 178 + Math.sin(q) * r * 0.8); } ink('150,134,180', 0.4 + 0.5 * t, 1.5); } light(200 + w, 178, 8, GOLD, 0.95 - 0.5 * t); for (const [e, x, y] of [[-1, 104, 196], [1, 306, 118]]) for (let n = 0; n < 9; n++) { ell(lerp(200 + e * 48, x, n / 8), lerp(178, y, n / 8), 1.7, 1.7); fill(`rgba(${GOLD},${cl(1.4 - t * 1.4 - n * 0.1 + 0.15) * 0.9})`); }
    },
    sword({ s, now }) {
      sky(0.6); dawn(0.35); hills(212, L, R, 0.8); ground(222, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 2; r++) for (let n = 0; n < 25; n++) light(200 + e * (164 + n * 20 + r * 9), 234 + r * 13, 2.6, e < 0 ? LAMP : RED, 0.75);
      const cut = ramp(s, 2, 2.9), open = ramp(s, 2.5, 5), C = [200, 134], ang = -0.62; const q = g.createRadialGradient(...C, 6, ...C, 150); q.addColorStop(0, `rgba(${GOLD},${0.15 + 0.4 * open})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(50, -20, 300, 310); arjuna(...C, 0.6 + 0.4 * open, 9 + 4 * open);
      for (const e of [-1, 1]) { g.save(); const nx = -Math.sin(ang) * e, ny = Math.cos(ang) * e; g.translate(nx * 48 * open, ny * 48 * open + open * 10); g.beginPath(); { const X = Math.cos(ang) * 260, Y = Math.sin(ang) * 260; g.moveTo(C[0] - X, C[1] - Y); g.lineTo(C[0] + X, C[1] + Y); g.lineTo(C[0] + X + nx * 260, C[1] + Y + ny * 260); g.lineTo(C[0] - X + nx * 260, C[1] - Y + ny * 260); } g.closePath(); g.clip(); for (let n = 0; n < 17; n++) { g.beginPath(); for (let u = 0; u <= 6.6; u += 0.22) { const r = 28 + (n % 6) * 6.5 + Math.sin(u * 3 + n * 1.7) * 9, t = u + n * 1.1 + Math.sin(now * 0.4) * 0.1; u ? g.lineTo(C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r) : g.moveTo(C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r); } ink(n % 3 ? '136,120,168' : TAMAS, 0.95 - 0.35 * open, 2.2); } g.restore(); }
      const rest = s > 3.5, d = lerp(-190, 330, ramp(s, 1.7, 3.3)); if (cut > 0.3 && s < 4.4) seg(C[0] - Math.cos(ang) * 120, C[1] - Math.sin(ang) * 120, C[0] + Math.cos(ang) * 120, C[1] + Math.sin(ang) * 120, SELF, 1 - ramp(s, 3.2, 4.4), 2.4); // 剑一挥而过，断的是缠着他的结，光没有伤到；之后剑立在旁边
      at(rest ? 318 : C[0] - Math.cos(ang) * d, rest ? 146 : C[1] - Math.sin(ang) * d, rest ? -Math.PI / 2 : ang + Math.PI, () => { if (rest) g.scale(0.62, 0.62); g.globalAlpha = rest ? ramp(s, 3.5, 4.6) : ramp(s, 0.2, 1); const w = g.createLinearGradient(0, -22, 0, 22); w.addColorStop(0, `rgba(${SELF},0)`); w.addColorStop(0.5, `rgba(${SELF},0.55)`); w.addColorStop(1, `rgba(${SELF},0)`); g.fillStyle = w; g.fillRect(-110, -22, 210, 44); path([[-104, -6], [92, -8], [118, 0], [92, 8], [-104, 6]]); g.closePath(); fill('#cfd9f2'); ink(SELF, 1, 1.6); seg(-104, 0, 100, 0, '90,104,150', 0.8, 1.1); g.beginPath(); g.roundRect(-110, -19, 8, 38, 3); fill('#8a5a2a'); ink(GOLD, 1, 1.4); g.beginPath(); g.roundRect(-142, -4.6, 32, 9.2, 3); fill('#5a3140'); ink(GOLD, 1, 1.4); for (let n = 0; n < 5; n++) seg(-137 + n * 6, -4, -134 + n * 6, 4, GOLD, 0.8, 1); ell(-147, 0, 6, 6); fill('#8a5a2a'); ink(GOLD, 1, 1.4); g.globalAlpha = 1; });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
