// 《彼得后书》第 3 章的画面：从水里出来的地、一天如同千年、等人回头的门、像贼一样的日子、天地被火烧去、新天新地、保罗难懂的信。
// 光色照 1peter-1.js 开头；保罗 比彼得亮的橘 '246,146,66'，旁边总有一卷信。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { stoneKit } from './1peter-2.js';
import { CLAY, EVIL, GREY, LEAF, PETER, RND, SEER, STONE, WARM, WOOD, peterKit } from './1peter-1.js';

const PAUL = '246,146,66', FIRE = '236,104,54';
export const BEATS = [
  { at: '写给你们的第二封信', set: 'second', dur: 7.5, p: {} },
  { at: '好讥笑的人带着讥笑出来', set: 'scoff', dur: 8, p: {} },
  { at: '从水里出来、借着水成形的地', set: 'rise', dur: 8, p: {} },
  { at: '被水淹没', set: 'drown', dur: 7.5, p: {} },
  { at: '留给火', set: 'ember', dur: 7.5, p: {} },
  { at: '一天如同千年', set: 'years', dur: 9, p: {} },
  { at: '愿意人人都来悔改', set: 'patient', dur: 8, p: {} },
  { at: '像贼一样来到', set: 'thief', dur: 8, p: {} },
  { at: '天要轰的一声过去', set: 'burn', dur: 9, p: {} },
  { at: '等候并且催促上帝的日子来到', set: 'wait', dur: 7.5, p: {} },
  { at: '等候新天新地', set: 'fresh', dur: 9, p: {} },
  { at: '没有污点、没有瑕疵', set: 'white', dur: 7.5, p: {} },
  { at: '亲爱的弟兄保罗', set: 'paul', dur: 8, p: {} },
  { at: '稳固的地步上掉下去', set: 'firm', dur: 7.5, p: {} },
  { at: '不断长进', set: 'wheat', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const HILL = (x) => 196 - 46 * Math.exp(-(((x - 120) / 90) ** 2)) - 30 * Math.exp(-(((x - 300) / 70) ** 2)) - 8 * Math.sin(x * 0.021);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky, water } = K, P = peterKit(K), { block } = stoneKit(K);
  const { blaze, bowl, box, bramble, coins, core, dark, day, fade, far, folk, god, ground, hamlet, haze, house, lamp, land, loaf, mat, olive, one, prints, quad, road, rock, rolled, room, shape, sheep, sheet, smoke, tufts, village, walk, words } = P;
  const hills = (dy, c, line, a) => { const p = []; for (let x = L; x <= R; x += 8) p.push([x, HILL(x) + dy]); path(p); g.lineTo(R, 800); g.lineTo(L, 800); g.closePath(); fill(c); path(p); ink(line, a, 1.4); };
  /** 太阳 */
  const sun = (x, y, r, a = 1) => { haze(x, y, r * 6, r * 6, a, '255,214,140'); light(x, y, r, '255,226,160', a); };
  return {
    second({ s, now }) {
      room(now, { FY: 196 }); const k = ramp(s, 0.4, 2.6), v = ramp(s, 2.6, 6.2); lamp(330, 138, now, 1, 1.1); box(312, 145, 38, 5, '#5a4230', WOOD, 1, 1); box(116, 236, 148, 8, '#5a4230', WOOD, 1, 1.3); for (const x of [130, 250]) seg(x, 244, x, 266, WOOD, 1, 5);
      // 第一封信早就卷好放在桌上；第二封又送到了，摊开来念
      rolled(148, 228, 1.1, 0); one(lerp(40, 92, k), 214, '150,196,240', 9, 1, now); if (k < 1) rolled(lerp(64, 200, k), 218, 1, -0.2); else sheet(208, 234, 62, 50, v); [[58, 246], [94, 256], [284, 250], [320, 240], [352, 254]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 0.45 + 0.55 * v, now + n); core(a, b, 8, v); words(208, 208, a, b - 6, v, now + n * 0.3, WARM, { n: 7, bend: -22, r: 2.2 }); }); [[120, 104], [170, 88], [222, 88], [272, 104]].forEach(([a, b], n) => { one(a, b, SEER, 7, 0.9 * v, now + n); words(a, b + 6, 208, 196, v, now + n, SEER, { n: 6, bend: 0, r: 1.9 }); });
    },
    scoff({ s, now }) {
      const H = 184, q = cl(s / 8) * 2 % 1, a = Math.PI * (1 - q); sky(1); day(0.55 * Math.sin(Math.PI * q)); sun(200 + Math.cos(a) * 190, 190 - Math.sin(a) * 140, 9); far(H, 0.9); ground(H); olive(40, 200, 1.1, now);
      // 太阳升了又落，落了又升，祖先的坟一直在那里；几个人指着它们笑，等候的人不作声
      path([[232, 222], [238, 200], [256, 186], [284, 180], [318, 184], [346, 178], [376, 190], [388, 208], [396, 222]]); g.closePath(); fill('#28325a'); ink(STONE, 0.95, 1.5); for (const x of [262, 304, 348]) { box(x - 9, 200, 18, 20, '#070a14', STONE, 0.9, 1.2); rock(x + 15, 221, 8, x % 7, '#46527c'); } [[236, 238], [270, 250], [306, 240], [338, 254]].forEach(([x, y], n) => { one(x, y - Math.abs(Math.sin(now * 5 + n)) * 4, EVIL, 8.5, 1, now + n); words(x, y - 5, 92 + (n % 2) * 20, 236, 1, now + n * 0.3, EVIL, { n: 9, bend: -40, r: 2.3 }); }); [[64, 238], [92, 250], [120, 238]].forEach(([x, y], n) => { one(x, y, LAMP, 8.5, 1, now + n); core(x, y, 8.5, 1); });
    },
    rise({ s, now }) {
      const k = ramp(s, 1.4, 6.2); sky(1); god(200, 26, 240, now, 1); const dy = lerp(96, 0, k); water(0, 3, 0, 206); hills(dy, '#1c2a4a', PALE, 0.95); if (k > 0.3) for (let n = 0; n < 90; n++) { const [u, w] = RND[n + 10], x = L + u * (R - L), q = cl((k - 0.4) * 2.2 - w * 0.5); if (q > 0) seg(x, HILL(x) + dy + 3 + w * 14, x + 2, HILL(x) + dy + 3 + w * 14 - 7 * q, LEAF, 0.9, 1.3); } water(3, 8, 0, 208);
      // 什么都没有，只有水；话从上头落下来，地就从水里一点点升起来
      for (let n = 0; n < 50; n++) { const [u, w, z] = RND[n + 60], q = (now * 0.24 + z) % 1; ell(200 + (u - 0.5) * (40 + 260 * q), lerp(46, 200, q), 2.2, 2.6); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 10; n++) { const x = 20 + n * 40, y = Math.min(206, HILL(x) + dy); if (dy > 1 && y < 206) { ell(x, 206, 14, 2.4); fill(`rgba(${LAMP},${0.6 * (1 - k)})`); } }
    },
    drown({ s, now }) {
      const k = ramp(s, 0, 5), Y = lerp(216, 120, k); sky(0.4); K.clouds(1, 0); hills(0, '#1c2a4a', PALE, 0.9); for (const [x, z] of [[110, 0.7], [196, 0.55], [300, 0.7]]) hamlet(x, HILL(x) + 6, z, now, 1 - cl((HILL(x) - Y) / -14 + 1)); olive(250, HILL(250) + 4, 1, now); g.fillStyle = 'rgba(28,52,96,0.94)'; g.fillRect(L, Y, R - L, 700); water(0, 9, 0.5, Y);
      // 还是那块地；雨下来，水漫过村子，漫过山顶
      g.beginPath(); for (let n = 0; n < 240; n++) { const [u, w, z] = RND[n + 60], t = (now * 1.4 + z) % 1, X = L + u * (R - L), y = -80 + t * (Y + 80); g.moveTo(X + 8, y - 18); g.lineTo(X, y); } ink('160,186,230', 0.7, 1.1);
    },
    ember({ s, now }) {
      const v = ramp(s, 0.8, 5.6); sky(1); K.moon(320, 50, 0.9, 0); hills(0, '#1a2442', PALE, 0.9); for (const [x, z] of [[110, 0.7], [300, 0.7]]) hamlet(x, HILL(x) + 6, z, now, 0.9); 
      // 上面还是平平静静的夜；地底下存着火，一直被一道光按着，还没到时候
      for (let n = 0; n < 22; n++) { const [u, w, z] = RND[n + 40], x = -60 + n * 25; for (let m = 0; m < 3; m++) { const [p, q, o] = RND[n * 3 + m + 100], X = x + p * 24, y = 252 + q * 26; at(X, y, o * 3, () => { shape([[-6, 2], [-5, -5, 1, -5], [7, -4, 6, 2], [2, 6, -6, 2]]); g.closePath(); fill(`rgba(214,${Math.round(74 + 60 * Math.abs(Math.sin(now + n + m)))},50,${v})`); ink('255,190,110', 0.7 * v, 0.8); }); } haze(x, 264, 46, 34, 0.8 * v, FIRE); } for (let n = 0; n < 60; n++) { const x = L + n * 21, y = HILL(x) * 0.3 + 162; ell(x, y + Math.sin(now + n) * 1.2, 2, 2); fill(`rgba(${WARM},${0.95 * v})`); }
    },
    years({ s, now }) {
      const H = 208, k = cl((s - 0.2) / 8.2), a = Math.PI * (1 - k); sky(1); day(0.7 * Math.sin(Math.PI * k)); sun(200 + Math.cos(a) * 180, 200 - Math.sin(a) * 160, 11); far(H - 14, 0.8); ground(H - 10);
      // 太阳才走过一趟，树苗已经长成老树，新砌的房子已经塌成一堆
      const t = ease(k); K.at(118, 214, 0, () => { const z = 0.25 + 2.6 * t; olive(0, 0, z, now); }); const N = 5; for (let r = 0; r < N; r++) for (let n = 0; n < 6; n++) { const up = cl(k * 4.4 - r * 0.32), dn = cl((k - 0.52) * 3.2 - (N - 1 - r) * 0.22 - RND[r * 6 + n][0] * 0.3); if ((n === 2 || n === 3) && r < 3 || up <= 0) continue; const x = 236 + n * 21, y = 216 - (r + 1) * 15, g1 = 218 - RND[r * 6 + n + 40][1] * 12; K.at(x + 10 + (RND[r * 6 + n][1] - 0.5) * 50 * dn, lerp(y + 7, g1, dn * dn), dn * (RND[r * 6 + n][2] - 0.5) * 4, () => { block(-10, -7, 20, 14, { seed: r * 6 + n, a: up }); }); } if (k > 0.7) for (let n = 0; n < 14; n++) { const x = 234 + n * 10; seg(x, 222, x + 2, 222 - 12 * cl((k - 0.7) * 3.4), LEAF, 1, 1.4); }
    },
    patient({ s, now }) {
      const H = 190; land(H, 0.8); const k = cl((s + 0.4) / 8); road((t) => [lerp(-120, 296, t), 250 - t * 36], 40, 20); house(318, 214, 1.7, now, { lit: 1 }); haze(318, 206, 130, 70, 1.3, '255,214,140'); god(318, 60, 150, now, 0.9);
      // 门一直开着，灯一直点着；人一个个从黑处转回来，最远那个，也还在等他
      [[0, 0], [0.11, 1], [0.24, 0], [0.4, 1], [0.58, 0]].forEach(([d, side], n) => { const q = ease(cl((k - d) * 2.1)), x = lerp(-10 + n * 18, 296 - n * 8 + (n > 2 ? -26 : 0), q), y = lerp(252, 214, cl((x + 120) / 416)) + (side ? 9 : -2) + (n > 2 ? 14 : 0); if (q > 0 && q < 1) prints((t) => [lerp(-20, x - 8, t), lerp(262, y + 10, t)], 1, LAMP, 0.8, 0.08); one(x, y, n === 4 ? GREY : LAMP, 8, 0.4 + 0.6 * q, now + n); core(x, y, 8, q); });
    },
    thief({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 3), v = ramp(s, 3.2, 6.4); sky(0.8); far(H - 10, 0.5); ground(H - 6); box(96, 104, 220, 110, '#5e4c44', CLAY, 0.95, 1.5); box(110, 116, 192, 96, '#141226'); for (let n = 0; n < 14; n++) { ell(104 + n * 16, 110, 3.6, 3.6); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } mat(218, 210, 70);
      // 一屋子人都睡了，灯也灭了；墙被悄悄挖开一个洞，罐里的钱没了，谁也没听见
      [[190, 198], [222, 202], [254, 198]].forEach(([a, b], n) => one(a, b, LAMP, 8, 0.3 + 0.06 * Math.sin(now * 1.2 + n), now * 0.3)); shape([[96, 212], [93, 212 - 14 * k], [97, 212 - 23 * k], [106, 212 - 21 * k], [114, 212 - 26 * k], [121, 212 - 12 * k], [120, 212]]); g.closePath(); fill('#05060d'); ink(STONE, k, 1.3); for (let n = 0; n < 9; n++) { const [u, w] = RND[n + 9]; ell(76 + u * 26, 214 + w * 8, 4 * k, 2.6 * k); fill('#6a564a'); } jar(136, 210, 28, 1); fade(1 - ramp(s, 4.2, 4.8), () => coins(162, 206, 5)); const x = v < 0.45 ? lerp(48, 150, v / 0.45) : lerp(150, 6, (v - 0.45) / 0.55); if (s > 0.4) { haze(x, 202, 30, 26, 1.4, '10,8,20'); smoke(x, 212, 26, 28, now, 1, 3); one(x, 200, EVIL, 7, 0.5, now); if (v > 0.45) coins(x + 10, 206, 3); }
    },
    burn({ s, now }) {
      const k = cl((s - 0.4) / 7.8), f = ramp(s, 0.6, 3.4); sky(1 - k); { const q = g.createLinearGradient(0, -100, 0, 230); q.addColorStop(0, `rgba(120,30,24,${0.75 * f})`); q.addColorStop(0.7, `rgba(236,120,60,${0.8 * f})`); q.addColorStop(1, `rgba(255,200,120,${0.9 * f})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1000); }
      // 天像一幅布从中间烧开，边上卷着火往两旁退；星星一颗颗掉，山和城都化了
      const o = 480 * ease(cl((s + 0.3) / 6)); for (const d of [-1, 1]) { const E = []; for (let n = 0; n <= 26; n++) { const y = -60 + n * 11; E.push([200 + d * (o * (0.72 + 0.34 * RND[n + (d > 0 ? 40 : 80)][0]) + Math.sin(n * 0.8 + now * 1.4 + d) * 5 + (RND[n + (d > 0 ? 120 : 160)][1] - 0.5) * 16), y]); } path([...E, [200 + d * 700, 240], [200 + d * 700, -400], [200, -400]]); g.closePath(); fill('#0c1430'); path(E); ink('255,190,110', f, 3.2); path(E.map(([x, y]) => [x + d * 6, y])); ink(FIRE, 0.8 * f, 5); }
      for (let n = 0; n < 26; n++) { const [u, w, z] = RND[n + 14], q = cl((s - 1 - z * 4.6) / 1.4), x = -40 + u * 480, y = -10 + w * 90; if (q >= 1) continue; const yy = lerp(y, 220, q * q); if (q > 0) seg(x, yy, x + 4, yy - 26 * q, WARM, 0.9, 2); ell(x, yy, 2.4, 2.4); fill(`rgba(255,246,220,${1 - q * 0.3})`); } const m = ramp(s, 3.4, 8.2); { const p = []; for (let x = L; x <= R; x += 6) p.push([x, lerp(HILL(x), 212 + Math.sin(x * 0.05 + now) * 4, m)]); path(p); g.lineTo(R, 800); g.lineTo(L, 800); g.closePath(); fill(m > 0.5 ? '#3a1a1c' : '#1a1c36'); path(p); ink('255,170,90', 0.4 + 0.6 * f, 2); } for (let n = 0; n < 16; n++) { const x = -40 + n * 33; blaze(x, lerp(HILL(x), 214, m) + 4, 34, 46 + 20 * Math.sin(n), now + n, f * (1 - 0.6 * m), 3); }
    },
    wait({ s, now }) {
      const H = 186, v = ramp(s, 1, 6); sky(1); { const q = g.createRadialGradient(320, H, 0, 320, H, 60 + 200 * v); q.addColorStop(0, `rgba(255,190,110,${0.8 * v})`); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(L, -300, R - L, 300 + H); } far(H, 1); ground(H);
      // 夜里他们一人守着一盏灯，互相添油，分饼，朝着天边等
      [[60, 236], [116, 250], [172, 236], [228, 250], [284, 236]].forEach(([a, b], n) => { const h = ramp(s, 0.2 + n * 0.7, 1.6 + n * 0.7); one(a, b, LAMP, 9, 0.45 + 0.55 * h, now + n); core(a, b, 9, h); lamp(a + 26, b + 8, now + n, h, 0.95); haze(a + 26, b - 2, 40 * h + 1, 34 * h + 1, h); }); const q = cl((s - 0.2) / 4.4) * 4; if (q < 4) at(lerp(86, 310, q / 4), 214 + Math.sin(q * 6) * 3, 0.9, () => jar(0, 0, 22, 1)); loaf(200, 262, 12); loaf(144, 264, 10);
    },
    fresh({ s, now }) {
      const H = 178, v = ramp(s, 0.8, 5.4), w = ramp(s, 2.6, 7.6); sky(1 - v); { const q = g.createLinearGradient(0, -60, 0, H); q.addColorStop(0, `rgba(70,120,190,${0.75 * v})`); q.addColorStop(1, `rgba(255,226,170,${0.9 * v})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + H); } god(200, 70, 120 + 220 * v, now, v); g.fillStyle = '#12182c'; g.fillRect(L, H, R - L, 600); const gr = g.createLinearGradient(0, H, 0, 280); gr.addColorStop(0, `rgba(66,130,98,${w})`); gr.addColorStop(1, `rgba(30,74,66,${w})`); g.fillStyle = gr; g.fillRect(L, H, R - L, 600); shape([[L, H], [-60, H - 34, 80, H - 6], [220, H - 30, 330, H - 8], [560, H - 38, R, H]]); g.closePath(); fill(`rgba(52,106,98,${0.4 + 0.6 * w})`); ink(LEAF, w, 1.2);
      // 灰黑的地重新变绿；一条清水从光那里流下来，树、羊、村子，到处都是亮的
      shape([[196, H], [176, 206, 208, 222], [230, 240, 176, 290], [262, 290], [280, 238, 244, 216], [214, 200, 206, H]]); g.closePath(); fill(`rgba(150,200,244,${0.95 * w})`); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; ell(202 + Math.sin(q * 5) * 14 + q * 16, H + q * 90, 8 + q * 6, 1.3); fill(`rgba(255,255,255,${0.8 * w * Math.sin(Math.PI * q)})`); } fade(1 - w, () => { for (const [x, y, h] of [[52, 210, 40], [116, 200, 24], [316, 204, 34], [372, 220, 46], [-120, 214, 40], [520, 212, 40]]) { shape([[x - 4, y], [x - 2, y - h * 0.6, x - 5, y - h], [x + 2, y - h * 0.8], [x + 4, y - h * 0.4, x + 5, y]]); g.closePath(); fill('#241c20'); ink(CLAY, 0.8, 1.1); smoke(x, y - h, 30, 60, now, 0.7, Math.round(h)); } for (let n = 0; n < 40; n++) { const [u, q] = RND[n + 8]; ell(L + u * (R - L), H + 10 + q * 80, 3.4, 1.4); fill(`rgba(${FIRE},${0.35 + 0.3 * Math.sin(now * 2 + n)})`); } }); for (const [x, y, z, t] of [[52, 210, 1.7, 3], [116, 200, 1.1, 3.6], [316, 204, 1.5, 4], [372, 220, 1.9, 4.6], [-120, 214, 1.8, 3], [-260, 206, 1.4, 4], [520, 212, 1.8, 3.4], [680, 208, 1.5, 4.2]]) { const q = ramp(s, t, t + 2.6); if (q > 0.02) olive(x, y, z * q, now); } fade(w, () => { village(270, H + 5, 0.42, 1, now, 0.2); sheep(96, 246, 0.6, now, 1); sheep(130, 256, 0.55, now + 1, -1); tufts(H + 12, 80, now, 80); }); [[300, 238], [328, 250], [356, 240], [284, 256]].forEach(([a, b], n) => { one(a, b, LAMP, 8, w, now + n); core(a, b, 8, w); });
    },
    white({ s, now }) {
      const H = 178, v = cl((s - 0.8) / 5.4); land(H, 0.9); god(330, 30, 180, now, 0.6 + 0.4 * v); olive(362, 196, 1.3, now); shape([[L, 236], [60, 228, 200, 240], [320, 250, R, 238], [R, 300], [L, 300]]); g.closePath(); fill('#2a4a86'); for (let n = 0; n < 14; n++) { const q = (now * 0.12 + n / 14) % 1; seg(lerp(-40, 440, q), 246 + (n % 3) * 7, lerp(-40, 440, q) + 26, 246 + (n % 3) * 7, LAMP, 0.7, 1.2); }
      // 溪边洗布：布上的污点一处处洗掉，挂起来，干干净净
      for (const x of [96, 304]) seg(x, 236, x, 128, WOOD, 1, 5); g.beginPath(); g.moveTo(96, 134); g.quadraticCurveTo(200, 146, 304, 134); ink('214,196,160', 1, 2); const w = Math.sin(now * 1.1) * 4; shape([[112, 137], [200, 146, 288, 137], [292 + w, 180, 286 + w, 216], [200 + w, 224, 116 + w, 216], [108 + w * 0.5, 180, 112, 137]]); g.closePath(); const c = Math.round(lerp(120, 226, v)); fill(`rgb(${c},${c + 4},${Math.min(255, c + 18)})`); ink(LAMP, 1, 1.4); for (const x of [146, 182, 220, 256]) { g.beginPath(); g.moveTo(x, 142); g.quadraticCurveTo(x + 4 + w * 0.5, 180, x + w, 217); ink('130,144,186', 0.6, 1); } for (let n = 0; n < 6; n++) { const [, , r] = RND[n + 21], [u, z] = [[0.02, 0.9], [0.2, 0.1], [0.5, 0.75], [0.72, 0.2], [0.98, 0.8], [0.9, 0]][n], q = 1 - ramp(s, 1 + n * 0.45, 2.2 + n * 0.45); haze(130 + u * 140, 152 + z * 52, 16 + r * 12, 9 + r * 7, 2.2 * q, '40,32,48'); } [[70, 222], [330, 224], [48, 210]].forEach(([a, b], n) => { one(a, b, LAMP, 9, 0.6 + 0.4 * v, now + n); core(a, b, 9, v); });
    },
    paul({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 2, 6.6); lamp(200, 116, now, 1, 1.1); box(182, 123, 38, 5, '#5a4230', WOOD, 1, 1); one(200, 158, PAUL, 11, 1, now); sheet(200, 216, 60, 40, 1); 
      // 同一封信里抽出一行行字：左边的人顺着念，字是直的；右边的人硬扭，扭成一团死结
      for (let r = 0; r < 4; r++) { const y0 = 186 + r * 8; g.beginPath(); for (let n = 0; n <= 20; n++) { const t = n / 20; g.lineTo(lerp(168, 70, t), lerp(y0, 214 + r * 9, t) + Math.sin(t * 5 + now) * 1.2); } ink(WARM, 0.95, 1.8); g.beginPath(); for (let n = 0; n <= 80; n++) { const t = n / 80, w = v * cl(t * 2 - 0.5), a = t * (16 + r * 3) + r * 1.7, x = lerp(232, 336, t), y = lerp(y0, 214 + r * 9, t); g.lineTo(lerp(x, 312 + Math.cos(a) * (20 - r * 3) + Math.sin(a * 0.37) * 6, w), lerp(y, 222 + Math.sin(a * 1.31) * (17 - r * 2), w)); } ink(v > 0.5 ? EVIL : WARM, 0.95, 1.8); }
      [[44, 218], [60, 246], [92, 256]].forEach(([a, b], n) => { one(a, b, LAMP, 9, 0.55 + 0.45 * v, now + n); core(a, b, 9, v); }); [[362, 216], [346, 250], [292, 258]].forEach(([a, b], n) => one(a, b, EVIL, 9, 1 - 0.65 * ramp(s, 5, 7.4), now + n));
    },
    firm({ s, now }) {
      const Y = 206, v = ramp(s, 1, 4), H = 176; sky(0.7); far(H, 0.7); water(0, 3, 0.3 + 0.5 * v, Y - 14); // 大水冲过来，漂着的人和木头都被带走；站在磐石上的几个，互相拉着，没有掉下去
      for (let n = 0; n < 6; n++) { const q = (now * 0.16 + n / 6) % 1, x = lerp(-60, 470, q), y = 232 + (n % 3) * 9 + Math.sin(now * 2 + n) * 3; if (n % 2) at(x, y, Math.sin(now + n) * 0.3, () => seg(-16, 0, 16, 0, WOOD, 0.9 * v, 5)); else one(x, y, EVIL, 7, 0.7 * v, now + n); } path([[96, 270], [112, 244], [118, 214], [140, 204], [150, 186], [184, 188], [240, 184], [258, 198], [274, 200], [284, 226], [302, 240], [312, 270]]); g.closePath(); fill('#2c375c'); ink(STONE, 1, 1.8); for (const [a, b, c, d] of [[166, 200, 158, 236], [206, 190, 212, 230], [240, 200, 250, 240]]) seg(a, b, c, d, PALE, 0.5, 1.2);
      water(3, 9, 0.3 + 0.5 * v, Y); for (let n = 0; n < 22; n++) { const [u, w] = RND[n + 18], q = (now * 0.8 + w) % 1; ell(130 + u * 24 - q * 20, 214 - Math.sin(Math.PI * q) * 34 * v, 2.4, 2.4); fill(`rgba(226,236,255,${0.9 * v * (1 - q)})`); } [[176, 178], [200, 170], [224, 174], [212, 188]].forEach(([a, b], n) => { one(a, b, LAMP, 8.5, 0.75 + 0.25 * v, now + n); core(a, b, 8.5, 0.4 + 0.6 * v); }); haze(200, 176, 80 * v + 1, 44 * v + 1, 1.1 * v);
    },
    wheat({ s, now }) {
      const H = 178, k = ramp(s, 0.4, 6), v = ramp(s, 3.6, 7.6); sky(1 - 0.5 * v); day(0.8 * v); far(H, 0.9); god(200, 60, 100 + 200 * v, now, 0.4 + 0.6 * v); ground(H, '#2a2630');
      // 一田的苗，从刚冒尖长到抽穗；光也从一点长到满天
      for (let r = 0; r < 4; r++) for (let n = 0; n < 62; n++) { const [u, w] = RND[(r * 62 + n) % 400], x = L + n * 20.5 + u * 12, y = H + 16 + r * 22, h = (8 + (34 + w * 14) * k) * (0.7 + r * 0.13), b = Math.sin(now * 1.2 + x * 0.02) * 3 * k, c = k > 0.7 ? '226,186,104' : LEAF; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + b, y - h); ink(c, 0.95, 1.4); if (k > 0.55) for (let m = 0; m < 4; m++) { const q = cl((k - 0.55) * 2.6); ell(x + b + (m % 2 ? 2 : -2) * q, y - h + m * 3.4, 1.8 * q, 2.8 * q); fill(`rgb(${c})`); } } [[80, 236], [158, 250], [242, 236], [320, 250]].forEach(([a, b], n) => { one(a, b, LAMP, 6 + 3.5 * k, 0.6 + 0.4 * k, now + n); core(a, b, 6 + 3.5 * k, k); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
