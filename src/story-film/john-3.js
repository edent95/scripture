// 《约翰福音》第 3 章，「讲成故事」的写法：夜里提着灯来的尼哥底母，屋顶上的风；后半章是约旦河边的施洗约翰，他把自己说成新郎的朋友。
// 耶稣只画成一团光。夜里的屋顶、巷子、书房、婚礼的门、印都画在这里，其余用 gospel-stage。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, JORDAN, SYN, gospelStage } from './gospel-stage.js';

const START = {
  alley: { cx: 120, cy: 120, z: 0.75, x: 96 },
  noon: { cx: 120, cy: 130, z: 0.85, x: 60 },
  class: { cx: 200, cy: 130, z: 0.85 },
  roof: { cx: 170, cy: 100, z: 0.72, nx: -60, sit: 0, up: 0, lx: 0, wind: 0.05, br: 1, look: 0 },
  hands: { cx: 200, cy: 120, z: 0.95 },
  study: { cx: 200, cy: 130, z: 0.85, n: 0 },
  cradle: { cx: 200, cy: 130, z: 0.9 },
  trees: { cx: 160, cy: 130, z: 0.9 },
  snake: { cx: 200, cy: 140, z: 0.8, rise: 0 },
  world: { cx: 200, cy: 60, z: 0.8, d: 0, y: -150 },
  lane: { cx: 60, cy: 130, z: 0.8, lx: -170, hide: 0 },
  leave: { cx: 160, cy: 130, z: 0.95, x: 0 },
  other: { cx: 160, cy: 130, z: 0.8 },
  river: { cx: 160, cy: 130, z: 0.8, n: 6, bx: 206, out: 0, ax: 0 },
  wed: { cx: 220, cy: 130, z: 0.9, gx: -170, open: 0, fx: 214 },
  far: { cx: 220, cy: 130, z: 0.9 },
  seal: { cx: 200, cy: 130, z: 0.95, dn: 0 },
  north: { cx: 120, cy: 130, z: 0.8, x: 30 },
};
/** 同 people.js 的 chain，但离开再回到同一个布景时，人留在上次的地方（给这一回另起一个名字「布景~次数」） */
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['街上没有人了', 'alley', 7, { cx: 130, cy: 144, z: 1.1, x: 140 }],
  ['人人都向他行礼', 'noon', 7, { cx: 190, cy: 146, z: 1.15, x: 190 }],
  ['现在他用袖子护着一盏灯', 'alley', 7, { cx: 270, cy: 164, z: 1.8, x: 280 }],
  ['别人有不懂的，都来问他', 'class', 7, { cx: 236, cy: 152, z: 1.25 }],
  ['他爬上屋外的石阶', 'roof', 8, { cx: 160, cy: 130, z: 0.92, nx: 104, up: 1 }],
  ['我们知道你是从上帝那里来作老师的', 'roof', 8, { cx: 180, cy: 166, z: 1.6, nx: 136, sit: 1, lx: 1 }],
  ['可是上来的，只有他一个', 'roof', 6, { cx: 200, cy: 90, z: 0.72 }],
  ['他还没有问，耶稣已经答了', 'roof', 8, { cx: 236, cy: 184, z: 2.1 }],
  ['胡子垂到胸口', 'hands', 7, { cy: 150, z: 1.2 }],
  ['难道能再进母亲的肚子里', 'roof', 7, { cx: 140, cy: 180, z: 2.4, talk: 1 }],
  ['一年一年攒下来的', 'study', 8, { n: 1, cx: 206, cy: 146, z: 1.2 }],
  ['人要是不从水和灵生', 'roof', 7, { cx: 196, cy: 178, z: 1.7, talk: 0, br: 1.15 }],
  ['从肉身生的就是肉身', 'cradle', 7, { cx: 196, cy: 172, z: 1.8 }],
  ['老人说不出话', 'roof', 6, { cx: 152, cy: 174, z: 2.6 }],
  ['灯火忽然歪到一边', 'roof', 5, { cx: 188, cy: 214, z: 3, wind: 0.8 }],
  ['屋顶上晾着的一块布', 'roof', 7, { cx: 296, cy: 146, z: 1.3, wind: 1 }],
  ['风随着自己的意思吹', 'trees', 8, { cx: 230, cy: 140, z: 1.05 }],
  ['只有黑黑的屋顶', 'roof', 6, { cx: 96, cy: 148, z: 1.5, look: 1 }],
  ['布落了下来', 'roof', 7, { cx: 250, cy: 158, z: 1.3, wind: 0.05, look: 0 }],
  ['这些事怎么能有呢', 'roof', 6, { cx: 128, cy: 172, z: 2.9, nod: 0.2 }],
  ['还不明白这些事吗', 'roof', 6, { cx: 214, cy: 172, z: 1.9, nod: 0.3 }],
  ['他把灯放到两人中间', 'roof', 7, { cx: 190, cy: 196, z: 2.4, nx: 156, lx: 1.24, nod: 0.05 }],
  ['我对你们说地上的事', 'roof', 7, { cx: 200, cy: 60, z: 0.85 }],
  ['摩西做了一条铜蛇', 'snake', 9, { rise: 1, cx: 204, cy: 138, z: 1.05 }],
  ['不知道教过别人多少遍', 'class', 6, { cx: 300, cy: 156, z: 1.7, point: 1 }],
  ['也必须照样被举起来', 'snake', 7, { cx: 214, cy: 84, z: 2 }],
  ['举起来？举到哪里去', 'roof', 6, { cx: 158, cy: 160, z: 2.5, nod: -0.3 }],
  ['好让一切信的人在他里面', 'roof', 7, { cx: 200, cy: 176, z: 1.6, br: 1.2, nod: -0.05 }],
  ['屋顶上只剩那一点灯火', 'roof', 6, { cx: 196, cy: 212, z: 3 }],
  ['上帝爱世界，爱到把独生的儿子', 'world', 9, { y: 150, cy: 118, z: 0.95, d: 0.08 }],
  ['儿子到世界上来', 'world', 7, { cy: 160, z: 1.5, d: 0.16, y: 168 }],
  ['半夜里，有人提着灯', 'lane', 8, { lx: 30, cx: 110, cy: 146, z: 1.1, hide: 1 }],
  ['凡是作恶的人都恨光', 'lane', 6, { cx: 196, cy: 172, z: 2.2, lx: 60 }],
  ['巷子另一头，有个人摸着黑', 'lane', 8, { cx: 340, cy: 154, z: 1.35, lx: 262, hide: 1, mend: 1 }],
  ['那天夜里，尼哥底母后来说了什么', 'roof', 7, { cx: 200, cy: 108, z: 0.78, nod: 0, br: 1 }],
  ['他走下石阶的时候', 'leave', 9, { x: 1, cx: 176, cy: 168, z: 1.3 }],
  ['这以后，耶稣和门徒到了', 'other', 7, { cx: 176, cy: 146, z: 1.1 }],
  ['另一处水边，约翰也在给人施洗', 'river', 7, { cx: 170, cy: 150, z: 1.15, dip: 1 }],
  ['那时约翰还没有被关进监牢', 'river', 6, { cx: 200, cy: 178, z: 2.2, dip: 1 }],
  ['在岸上排成长队', 'river', 7, { cx: 40, cy: 146, z: 1, n: 1 }],
  ['争起了用水洗净的规矩', 'river', 8, { cx: -10, cy: 160, z: 1.6, dip: 0, argue: 1 }],
  ['大家都到他那里去了', 'river', 8, { cx: 104, cy: 158, z: 1.4, argue: 2, ax: 1 }],
  ['等他生气', 'river', 5, { cx: 196, cy: 172, z: 2.8 }],
  ['拧了拧袖子', 'river', 7, { cx: 100, cy: 166, z: 1.9, bx: 92, out: 1, wring: 1 }],
  ['你们自己可以为我作证', 'river', 7, { cx: 76, cy: 160, z: 2.4, wring: 0, tell: 1 }],
  ['然后他讲了一场婚礼', 'wed', 8, { cx: 240, cy: 146, z: 1.2 }],
  ['巷子那头，有人说话', 'wed', 6, { cx: 60, cy: 148, z: 1.2, gx: 10, hear: 1 }],
  ['新郎的朋友站在旁边听着', 'wed', 7, { cx: 204, cy: 164, z: 2.4, gx: 90, joy: 1 }],
  ['门开了，新郎走了进去', 'wed', 8, { cx: 246, cy: 152, z: 1.4, gx: 300, open: 1, joy: 2 }],
  ['约翰望着远处的路', 'far', 8, { cx: 200, cy: 142, z: 1.05 }],
  ['他必定兴旺，我必定衰微', 'far', 7, { cx: 120, cy: 160, z: 2 }],
  ['从上面来的，在万有之上', 'world', 8, { cy: 60, z: 0.72, d: 1, y: 168 }],
  ['就像拿起自己的印', 'seal', 7, { dn: 1, cy: 156, z: 1.25 }],
  ['父爱子，已经把一切都交在他手里', 'other', 7, { cx: 206, cy: 168, z: 2, near: 1 }],
  ['岸上只剩一个人在等', 'river', 8, { cx: 150, cy: 158, z: 1.35, bx: 186, out: 0, tell: 0, argue: 3, last: 1, time: 'dusk' }],
  ['耶稣离开了犹太，往北走', 'north', 9, { x: 200, cx: 236, cy: 148, z: 1.1 }],
]);

const base = (K) => {
  const { g } = K, L = (from, cloth, shade, more) => ({ ...GOSPEL_FOLK[from], top: cloth, cloth, shade, ...more });
  const S = bibleStage(K, { ...GOSPEL_FOLK, groom: L('hired', '#f3ead6', '#cfc3a4', { hair: '#241a1a', sash: '#c2413c', gown: 1, edge: '#f4cf7d', beard: '#241a1a', garland: 1 }), bride: L('motherlaw', '#c2413c', '#96302d', { wrap: '#f0b0a0', band: '#f4cf7d', sash: '#f0c46a', edge: '#f4cf7d' }), friend: L('hired', '#4f8a7a', '#3a695d', { hair: '#3a241c', sash: '#f0b451', gown: 1, edge: '#f4dca0', beard: undefined }), niconew: L('motherlaw', '#5f4f7f', '#483b63', { skin: '#ad7449', hair: '#2a1c1a', wrap: undefined, band: undefined, sash: '#e9c27a', edge: '#e8cf9a' }), thief: L('graveman', '#4a4058', '#352d42', { top: '#4a4058', wrap: '#352d42', band: '#4a4058', hair: '#1d1518' }), bdisc1: L('hired', '#a8643a', '#824a28', { top: '#a8643a', gown: 1, beard: '#2a1c1a' }), bdisc2: L('hired', '#5a7a94', '#435d72', { top: '#5a7a94', gown: 1, beard: undefined }), mother: L('motherlaw', '#a86a7a', '#86505f', { hair: '#2a1a18', wrap: '#e6c4cc', band: '#86505f' }), moses: GOSPEL_FOLK.mosesold });
  const X = gospelStage(S, K), { A, tone, mix } = X, { poly, limb, box, oval, glow, fade, put, lens, person, cam, wash, sky, jar, oil, palm, flat, tree } = S;
  const fr = (x) => ((x % 1) + 1) % 1, stepOf = (x, on) => (on ? x * 0.15 : null), N = (c, k = 0.5) => mix(c, '#1c1c46', k);
  /** 手里那盏小灯：人在 (x, y)、朝 f，灯在胸前 */
  const carry = (x, y, f, now, k = 1) => put(x + f * 25 * k, y - 58 * k, 1, () => oil(0, 0, 0.9 * k, now, 1), 0, f);

  // ── 夜里的街 ──
  function street(v, now, night) {
    sky(night ? 'night' : 'day', v, now, { sun: night ? [310, 20, 13] : [60, 14, 15], hills: null }); const t = (c, k) => (night ? N(c, k) : c);
    lens(v, 0.4, () => { box(-1500, 176, 3400, 500, t('#cbb184')); A.holy(330, 178, 0.8, night ? 'night' : 'day'); for (let n = -14; n < 22; n++) A.block(n * 62, 190, 56, 36 + RN[n + 20] * 40, { time: night ? 'night' : 'day', seed: n + 20, dome: n % 4 === 0 }); });
    lens(v, 1, () => { for (const [x, w, h, c] of [[-560, 190, 176, '#d3b484'], [-364, 150, 140, '#dcc59c'], [-208, 170, 190, '#cdb184'], [-32, 210, 160, '#e2cca4'], [184, 150, 196, '#d3b484'], [340, 190, 150, '#dcc59c'], [536, 160, 184, '#cdb184'], [702, 220, 150, '#e2cca4']]) { box(x, 236 - h, w, h, t(c, 0.55)); box(x + w - 26, 236 - h, 26, h, t('#a88c62', 0.55)); box(x - 4, 230 - h, w + 8, 11, t('#b89c70', 0.55), 2); for (let n = 0; n < 7; n++) box(x + 10 + RN[n + 30] * (w - 60), 250 - h + RN[(n + w) % 500] * (h - 40), 15, 2.2, 'rgba(60,40,40,.2)'); box(x + 24, 168, 34, 68, t('#6b4a34', 0.55), 2); box(x + 18, 162, 46, 7, t('#8f7450', 0.55), 1); if (w > 160) { box(x + 96, 150, 24, 28, t('#4a352e', 0.6), 2); for (const u of [104, 112]) limb([[x + u, 150], [x + u, 178]], t('#8f7450', 0.55), 2); } } A.paving(236, night ? '#4a4a72' : '#cbb088', 'day', 76); });
  }
  function alley({ now, p, s }) {
    const v = cam(p, now), x = p.x; street(v, now, 1);
    lens(v, 1, () => { const open = ramp(s, 0, 0.6) * (1 - ramp(s, 2.4, 3.2)); if (x < 150) { box(-8, 168, 34, 68, '#f0b468', 2); box(-8, 168, 34 * (1 - open * 0.8), 68, N('#7a5438', 0.4), 1); glow(9, 206, 60, 0.4 * open); } glow(x + 26, 190, 130, 0.45); person('nicodemus', x, 252, { face: 1, step: stepOf(x, s < 3), lean: 0.08, h1: [23, -58], h2: [27, -70], nod: 0.06, rim: 0.5, rimC: '255,206,130' }); carry(x, 252, 1, now); oval(x + 26, 254, 60, 5, 'rgba(255,206,130,.2)'); });
  }
  function noon({ now, p, s }) {
    const v = cam(p, now), x = p.x; street(v, now, 0); lens(v, 0.86, () => A.crowd(-300, 560, 240, 16, now, { k: 1.6, seed: 12, spread: 4 }));
    lens(v, 1, () => { const b = Math.sin(now * 1.2) * 0.03; person('man', 306, 250, { face: -1, lean: 0.42 + b, nod: 0.3, h1: [13, -50] }); person('woman2', 350, 247, { face: -1, lean: 0.34 - b, nod: 0.3, h1: [12, -56] }); person('hired', 88, 250, { face: 1, lean: 0.4 - b, nod: 0.3, h1: [13, -50] }); person('elder', 48, 247, { face: 1, lean: 0.3 + b, nod: 0.24, h1: [12, -54] }); person('nicodemus', x, 254, { face: 1, step: stepOf(x, s < 3), h1: [13, -56] }); });
  }
  function klass({ now, p, B }) {
    const v = cam(p, now); X.synagogue(v, now, { seated: 5 });
    lens(v, 1, () => { ['child', 'girl', 'boy', 'child', 'boy'].forEach((w, n) => person(w, 128 + n * 30, 250 + (n % 2) * 8, { k: 0.7, face: 1, sit: 1, seat: 12, legs: 'cross', nod: -0.12, h1: n === 2 ? [16, -88 + Math.sin(now * 3) * 4] : undefined })); person('nicodemus', 312, 248, { face: -1, h1: B.p.point ? [26, -92 + Math.sin(now * 2) * 3] : [28, -66 + Math.sin(now * 2) * 5], h2: [10, -54], nod: 0.1 }); }); void SYN;
  }
  // ── 屋顶 ──
  function roofBack(v, now, wind, lampX, on = 1) {
    sky('night', v, now, { sun: [306, 34, 15], hills: ['#232a56', '#1c224a'], y: 176 });
    lens(v, 0.36, () => { box(-1500, 172, 3400, 500, '#232a50'); A.holy(70, 174, 0.72, 'night'); for (let n = -14; n < 20; n++) A.block(n * 60, 194, 54, 30 + RN[n + 20] * 34, { time: 'night', lit: n % 6 === 0 ? 0.8 : 0, seed: n + 20, dome: n % 5 === 0 }); });
    lens(v, 0.62, () => { for (let n = -9; n < 14; n++) A.block(n * 88 - 10, 240, 78, 56 + RN[n + 60] * 34, { time: 'night', seed: n + 60, lit: 0 }); for (const [x, k] of [[-150, 1], [30, 0.9], [420, 1.1], [540, 0.8]]) { const w = Math.sin(now * (1 + wind * 4) + x) * (1.5 + wind * 5) + wind * 8; put(x, 246, k, () => { limb([[0, 0], [w * 0.2, -50]], '#2a2440', 7); for (const [a, b, r] of [[-22, -62, 21], [22, -64, 22], [0, -84, 26]]) oval(a + w, b, r * 1.2, r, a ? '#263a52' : '#2f4860'); }); } });
    lens(v, 1, () => {
      const c = '#4d4668', d = '#3a3554', e = '#655c82'; box(-1500, 300, 3400, 900, '#1c1c3a'); box(60, 238, 560, 800, d); box(52, 196, 576, 26, c); limb([[52, 197], [628, 197]], e, 3); for (let n = 0; n < 15; n++) box(66 + n * 38, 202, 30, 13, 'rgba(24,20,48,.22)', 2); box(52, 220, 576, 60, '#5a5276'); limb([[52, 221], [628, 221]], 'rgba(20,16,44,.35)', 2); box(52, 276, 576, 10, e); for (let n = 0; n < 20; n++) box(70 + RN[n + 14] * 520, 296 + RN[n + 44] * 90, 18, 2.4, 'rgba(20,16,44,.4)');
      // 屋外的石阶
      for (let n = 0; n < 12; n++) { box(48 - n * 15, 240 + n * 13, 16, 400, n % 2 ? '#443e60' : '#4d4668'); box(48 - n * 15, 240 + n * 13, 16, 3, e); }
      // 晾着的布
      for (const x of [318, 424]) limb([[x, 246], [x, 132]], '#6b4a3a', 4.4); limb([[318, 136], [371, 142], [424, 136]], '#b9a98a', 1.6); const W = (t, h) => [326 + t * 88 + wind * h * (30 + 9 * Math.sin(now * 5 + t * 4)), 139 + 5 * Math.sin(t * Math.PI) + h * (76 - wind * 32) + Math.sin(now * (1.2 + wind * 6) + t * 6) * (1 + wind * 8) * h]; const P = []; for (let i = 0; i <= 10; i++) P.push(W(i / 10, 0)); for (let i = 10; i >= 0; i--) P.push(W(i / 10, 1)); poly(P, '#a9a3c4'); for (const h of [0.72, 0.84]) limb(Array.from({ length: 11 }, (_, i) => W(i / 10, h)), '#6f7fae', 3); for (const t of [0.3, 0.62]) limb([W(t, 0.05), W(t + 0.02, 0.5), W(t, 0.95)], 'rgba(60,56,100,.4)', 2);
      jar(476, 246, 1.1, '#7a4f4a'); jar(498, 248, 0.8, '#6b4444'); poly([[96, 250], [312, 250], [330, 266], [80, 266]], '#6d4058'); limb([[92, 254], [316, 254]], '#b98a6a', 1.6);
      if (lampX) flame(lampX, 256, now, wind, on);
    });
  }
  /** 放在地上的灯，火会被风吹歪 */
  const flame = (x, y, now, w, on = 1) => { glow(x, y - 10, 120, 0.5 * on); poly([[x - 11, y - 6], [x + 13, y - 7], [x + 7, y + 1], [x - 6, y + 1]], '#c07a45'); limb([[x - 11, y - 6], [x + 13, y - 7]], '#f0b451', 1.6); const b = w * 15 + Math.sin(now * (7 + w * 8)) * (1 + w * 2.4), h = 17 - w * 5; for (const [q, c] of [[1, '#f59a3a'], [0.62, '#ffe9b0']]) { g.beginPath(); g.moveTo(x + 9 - 4 * q, y - 7); g.quadraticCurveTo(x + 4 + b * 0.2, y - 7 - h * 0.5 * q, x + 9 + b * q, y - 7 - h * q); g.quadraticCurveTo(x + 15 + b * 0.5, y - 7 - h * 0.4 * q, x + 9 + 4 * q, y - 7); g.fillStyle = c; g.fill(); } };
  function roof({ s, now, p, B }) {
    const v = cam(p, now), q = B.p, nx = p.nx, ny = nx < 62 ? 252 + (62 - nx) * 0.86 : 252, walk = s < 3 && Math.abs(nx - q.nx) > 2, lx = p.lx > 0.6 ? lerp(172, 196, cl((p.lx - 1) / 0.24)) : 0; roofBack(v, now, p.wind, lx);
    lens(v, 1, () => {
      X.jesus(246, 256, now, { h: LIGHT.sit, bright: p.br, lean: -0.1 }); const st = p.sit;
      const h1 = !lx ? [23, -58] : q.talk ? [28, -52 + Math.sin(now * 3) * 3] : q.nod === 0.05 && s < 2.6 ? [36, -14] : undefined;
      person('nicodemus', nx, ny, { face: p.look > 0.5 ? -1 : 1, sit: st, seat: 14, legs: st > 0.5 ? 'cross' : 'front', step: walk && st < 0.5 ? nx * 0.15 : null, nod: q.nod ?? 0.02, lean: q.nod === 0.05 ? 0.16 : 0.03, h1, rim: 0.5, rimC: LIGHT.rim, breath: Math.sin(now * 1.4) * 0.6 }); if (!lx) carry(nx, ny, 1, now);
      if (p.wind > 0.3) for (let n = 0; n < 7; n++) { const u = fr(now * 0.5 + n * 0.143), x = -120 + u * 620, y = 120 + n * 19; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 34, y - 7, x + 68, y + 2); g.strokeStyle = `rgba(214,222,250,${0.4 * p.wind * Math.sin(Math.PI * u)})`; g.lineWidth = 1.8; g.stroke(); }
    });
  }
  function leave({ now, p, s }) {
    const v = cam(p, now), x = lerp(150, -70, cl(s / 7.4)), y = x < 62 ? 252 + (62 - x) * 0.86 : 252; roofBack(v, now, 0.05, 196); lens(v, 1, () => { X.jesus(246, 256, now, { h: LIGHT.sit }); person('nicodemus', x, y, { face: -1, step: stepOf(x, s < 7.4), nod: 0.1, rim: 0.3, rimC: LIGHT.rim }); });
  }
  // ── 一双老人的手 ──
  function hands({ now, p }) {
    const v = cam(p, now); wash(['#1d1b40', '#3a3058', '#5a4668'], -80, 260); lens(v, 0.8, () => { glow(360, 170, 260, 0.6); glow(40, 210, 110, 0.35); });
    lens(v, 1, () => {
      poly([[-60, 420], [-20, 190], [70, 120], [330, 120], [420, 190], [460, 420]], '#5f4f7f'); poly([[-60, 420], [-20, 190], [30, 150], [70, 420]], '#483b63'); poly([[60, 236], [340, 236], [400, 420], [0, 420]], '#54467a'); limb([[60, 236], [340, 236]], '#e9c27a', 5); // 袍子、膝上
      poly([[132, -80], [268, -80], [258, 60], [232, 128], [204, 162], [172, 124], [144, 60]], '#d9d2c2'); for (let n = 0; n < 9; n++) limb([[146 + n * 13.5, -60], [152 + n * 12, 40], [168 + n * 8.4 + Math.sin(now + n) * 1.4, 112 - Math.abs(n - 4) * 9]], n % 2 ? '#c0b8a6' : '#efe9dd', 2.6);
      for (const f of [-1, 1]) put(200 + f * 64, 210, 1, () => { // 手背朝上，指头往里
        const sk = '#a56d47', dk = '#7f4f32'; limb([[92, -66], [52, -22]], '#5f4f7f', 58); limb([[60, -34], [48, -20]], '#e9c27a', 60); limb([[46, -16], [16, 4]], sk, 40); oval(4, 10, 36, 25, sk, -0.25); for (let n = 0; n < 4; n++) { const t = Math.sin(now * 0.9 + n * 0.6) * 1.2; limb([[-16 + n * 8, 12 + n * 3], [-42 + n * 9, 24 + n * 7], [-55 + n * 13, 44 + n * 5 + t]], sk, 14); limb([[-46 + n * 10, 25 + n * 7], [-38 + n * 10, 31 + n * 6]], dk, 1.8); limb([[-43 + n * 10, 21 + n * 7], [-35 + n * 10, 27 + n * 6]], dk, 1.5); oval(-55 + n * 13, 47 + n * 5 + t, 4, 3.4, '#e0bfa0'); } limb([[6, -8], [-22, -8], [-40, 4]], sk, 14);
        for (const [a, b, c2, d2] of [[-8, 0, 20, -12], [-4, 8, 26, -4], [2, 17, 30, 6], [-14, 6, -2, 20], [10, 24, 28, 14]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c2) / 2, (b + d2) / 2 - 5, c2, d2); g.strokeStyle = dk; g.lineWidth = 2; g.stroke(); } for (const [a, b] of [[6, 6], [16, 14], [0, 18]]) oval(a, b, 2.6, 2, '#8a5838');
      }, 0, f);
    });
  }
  // ── 一年一年攒下来的书卷 ──
  function study({ now, p }) {
    const v = cam(p, now), n = p.n * 42; wash(['#4a3a50', '#7a5a56', '#96705c'], -100, 240);
    lens(v, 0.92, () => { for (let r = 0; r < 4; r++) { const y = 74 + r * 40; box(-600, y, 1700, 6, '#5a3d2c'); for (const x of [16, 128, 240, 352, -96, 464]) box(x, 30, 6, 210, '#6b4a34'); } let k = 0; for (let r = 3; r >= 0; r--) for (let c = 0; c < 4; c++) for (let m = 0; m < 3; m++, k++) { if (k > n * 1.15) continue; const x = 32 + ((c * 5 + r) % 4) * 112 - 80 + 80 * (c >= 0) + m * 26 - (c > 2 ? 0 : 0), y = 74 + r * 40 - 7; const a = cl(n * 1.15 - k); fade(a, () => { oval(x + 9, y - 1, 9, 6, '#d9c08f'); oval(x + 9, y - 1, 5, 3.2, '#a88a58'); limb([[x + 9, y - 1], [x + 9.5, y - 1]], '#5a3d2c', 2.4); if (m < 2) { oval(x + 21, y - 12, 9, 6, '#e6d2a6'); oval(x + 21, y - 12, 5, 3.2, '#a88a58'); } }); } });
    lens(v, 1, () => {
      flat(238, '#7a5644'); limb([[-1500, 239], [1900, 239]], '#a87c5c', 2.4); const old = cl((p.n - 0.4) * 3); A.table(224, 252, 150); oil(286, 229, 1, now, 1); A.scroll(216, 219, 1.25, 1);
      const o = { sit: 1, seat: 24, face: 1, nod: 0.22, lean: 0.14, h1: [36 + Math.sin(now * 1.5) * 5, -34], h2: [26, -34], breath: Math.sin(now * 1.3) * 0.5 }; if (old < 0.5) fade(1 - old * 2, () => person('niconew', 150, 250, o)); else person('nicodemus', 150, 250, { ...o, lean: 0.24, nod: 0.3 }); box(128, 226, 36, 26, '#6b4a34', 2);
    });
  }
  // ── 刚出生的孩子 ──
  function cradle({ now, p }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'night', lit: 1, fire: 0.7 }); lens(v, 1, () => { box(158, 222, 48, 24, '#5f4336', 3); person('mother', 186, 246, { sit: 1, seat: 24, face: 1, nod: 0.36, h1: [26, -42], h2: [30, -36], breath: Math.sin(now * 1.3) * 0.7 }); const r = Math.sin(now * 1.3) * 0.05; put(210, 204, 1, () => { oval(0, 0, 19, 10, '#f3ead6'); limb([[-12, -5], [2, 8]], '#d9cba6', 2); limb([[0, -8], [12, 6]], '#d9cba6', 2); oval(15, -5, 7.4, 7, '#c08a62'); oval(17, -8, 7, 4.4, '#3a241c', 0.4); }, -0.2 + r); person('motherlaw', 276, 248, { face: -1, lean: 0.3, nod: 0.2, h1: [32, -46] }); });
  }
  // ── 树和屋顶上的风 ──
  function trees({ now, p }) {
    const v = cam(p, now), gust = (x) => 0.55 + 0.45 * Math.sin(now * 1.5 - x * 0.008); sky('night', v, now, { sun: [300, 30, 15], hills: ['#232a56', '#1c224a'], y: 180 });
    lens(v, 0.4, () => { for (let n = -14; n < 20; n++) A.block(n * 60, 200, 54, 34 + RN[n + 30] * 36, { time: 'night', seed: n + 30, dome: n % 5 === 0 }); });
    const big = (x, y, k) => put(x, y, k, () => { const w = gust(x) * 26 + Math.sin(now * 5 + x) * 3; g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-3, -50, w * 0.5 - 4, -88); g.lineTo(w * 0.5 + 5, -88); g.quadraticCurveTo(6, -46, 10, 0); g.closePath(); g.fillStyle = '#3a2f4a'; g.fill(); for (const [a, b, r, c] of [[-32, -92, 27, '#27405a'], [30, -96, 28, '#27405a'], [0, -120, 33, '#355670'], [-16, -100, 26, '#355670'], [18, -106, 25, '#3f6680']]) oval(a + w * (1 + (-b - 80) * 0.012), b + Math.abs(w) * 0.12 + Math.sin(now * 7 + a) * 1.6, r * 1.2, r * 0.9, c, 0.12); for (let n = 0; n < 9; n++) { const a = -40 + RN[n + 9] * 84, b = -132 + RN[n + 39] * 56; limb([[a + w * 1.2, b], [a + w * 1.2 + 8, b + 1.4]], '#7f9fb8', 2.2); } });
    lens(v, 0.8, () => { for (let n = -8; n < 13; n++) if (n % 3) A.block(n * 96 - 30, 250, 88, 62 + RN[n + 60] * 34, { time: 'night', seed: n + 60, door: 1 }); big(-120, 252, 1); big(110, 252, 0.95); big(372, 252, 1.05); big(640, 252, 1); });
    lens(v, 1, () => { flat(248, '#33365a'); big(236, 262, 1.4); big(20, 268, 1.2); big(486, 266, 1.3); for (let n = 0; n < 11; n++) { const u = fr(now * 0.34 + n * 0.091), x = -140 + u * 700, y = 60 + ((n * 47) % 150); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 40, y - 12, x + 70, y + 10, x + 112, y - 3); g.strokeStyle = `rgba(220,228,252,${0.42 * Math.sin(Math.PI * u)})`; g.lineWidth = 2; g.stroke(); } for (let n = 0; n < 12; n++) { const u = fr(now * 0.42 + RN[n]), x = -120 + u * 660, y = 80 + RN[n + 20] * 130 + Math.sin(now * 3 + n) * 12; oval(x, y, 4.6, 2.2, n % 2 ? '#7f9fb8' : '#5f8098', now * 4 + n); } });
  }
  // ── 摩西的铜蛇 ──
  function snake({ now, p, s }) {
    const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 0.7, () => { for (const [x, k] of [[-150, 0.8], [-20, 0.7], [350, 0.8], [480, 0.9]]) S.tent(x, 224, k, 0.3); A.crowd(-240, 560, 230, 18, now, { k: 1.3, time: 'dusk', seed: 17, spread: 4, arms: 0.3 }); });
    const viper = (x, y, k, f, c = '#6d5a3a') => put(x, y, k, () => { const q = Array.from({ length: 13 }, (_, i) => [-26 + i * 4, Math.sin(i * 0.9 + now * 4) * 3.4]); limb(q, c, 4.4); oval(28, q[12][1] - 1, 5, 3, c); }, 0, f);
    lens(v, 1, () => { const top = lerp(196, 52, p.rise); glow(206, top + 26, 100, 0.5 * p.rise, '255,196,110'); limb([[206, 250], [206, top]], '#6b4a32', 7); limb([[184, top + 14], [228, top + 14]], '#6b4a32', 5.4); const co = Array.from({ length: 34 }, (_, i) => { const u = i / 33; return [206 + Math.sin(u * 13) * (13 - u * 3), top + 66 - u * 66]; }); limb(co, '#8a4f1e', 9); limb(co, '#d98f3c', 6.4); limb(co.slice(4).map(([x, y]) => [x - 1.4, y - 1.2]), '#f7cf80', 1.8); const [hx, hy] = co[33]; oval(hx + 7, hy - 2, 9, 5.6, '#d98f3c', 0.2); limb([[hx + 15, hy], [hx + 22, hy + 2]], '#8a4f1e', 1.6);
      person('moses', 160, 252, { face: 1, h1: [40, lerp(-44, -88, p.rise)], h2: [36, lerp(-34, -66, p.rise)], nod: -0.1 }); const w = ramp(s, 3, 5); person('man', 268, 256, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.35, -0.3, w), lean: lerp(0.25, -0.05, w), h1: lerp(0, 1, w) > 0.5 ? [22, -70] : [16, -10] }); person('woman', 316, 252, { face: -1, nod: -0.26, h1: [20, -86] }); person('child', 296, 258, { k: 0.6, face: -1, nod: -0.3 }); person('hired2', 92, 256, { face: 1, nod: -0.28 }); viper(236, 270, 0.9, 1); viper(130, 274, 0.8, -1, '#7a4f3a'); viper(352, 272, 0.8, -1); });
  }
  // ── 整个世界，一点光下来 ──
  function world({ now, p }) {
    const v = cam(p, now), d = p.d, m = (a, b) => mix(a, b, cl(d)); wash([m('#070b24', '#3f6fa8'), m('#141c44', '#b98a9a'), m('#2e3564', '#f6cf94')], -240, 190); fade(1 - d * 0.9, () => lens(v, 0.1, () => S.stars(1, now)));
    lens(v, 0.5, () => { S.ridge(176, 34, m('#1e2550', '#a08aa0'), 0.009, 2); S.ridge(190, 20, m('#1a2046', '#8f8a80'), 0.014, 5); });
    lens(v, 0.8, () => { S.ridge(212, 20, m('#1b2244', '#8a9a62'), 0.01, 1); box(-1600, 222, 3600, 900, m('#171d3c', '#7f9458')); poly([[120, 214], [250, 212], [420, 300], [40, 300]], m('#2a3a6a', '#7fb0c0')); for (let n = -13; n < 21; n++) { if (n === 2 || n === 3) continue; const x = n * 58, y = 214 + (Math.abs(n * 7) % 3) * 14; A.block(x, y, 30, 18 + RN[n + 30] * 14, { time: d > 0.7 ? 'dawn' : 'night', lit: d > 0.7 ? 0.2 : cl(cl((p.y + 40) / 160) * 1.6 - Math.abs(x - 200) / 620), seed: n + 30 }); if (n % 3 === 0) S.bush(x + 42, y + 3, 0.7, m('#22304a', '#5f8050')); } A.crowd(-560, 900, 262, 40, now, { k: 0.9, seed: 31, spread: 40, time: d > 0.7 ? 'dawn' : 'night' }); });
    lens(v, 0.8, () => { const y = p.y, x = 200; const q = g.createLinearGradient(0, y - 420, 0, y); q.addColorStop(0, 'rgba(255,232,180,0)'); q.addColorStop(1, 'rgba(255,236,190,.42)'); poly([[x - 5, y - 420], [x + 5, y - 420], [x + 16, y], [x - 16, y]], q); X.babe(x, y, now, { k: 1.4 }); glow(x, y, lerp(100, 170, cl((y + 40) / 200)), 0.32, '255,206,120'); });
  }
  // ── 提着灯进巷子 ──
  function lane({ s, now, p, B }) {
    const v = cam(p, now), lx = p.lx, near = (x) => cl(1.25 - Math.abs(x - lx) / 190); street(v, now, 1);
    lens(v, 1, () => {
      glow(lx + 20, 176, 190, 0.75); oval(lx + 20, 256, 130, 9, 'rgba(255,214,140,.26)');
      // 塞东西的人
      const hx = lerp(150, 196, p.hide); if (!B.p.mend) { box(208, 168, 34, 68, '#15132c', 2); person('thief', hx, 252, { face: s < 1.4 && !p.hide ? 1 : 1, lean: 0.4, nod: 0.3, h1: [23, -40], h2: [18, -44], step: stepOf(hx, s < 3 && p.hide < 0.98), rim: 0.35 * near(hx), rimC: LIGHT.rim }); put(hx + 27, 244, 1, () => { oval(0, -12, 17, 16, '#7a6448'); poly([[-8, -24], [8, -24], [5, -34], [-7, -33]], '#7a6448'); limb([[-7, -25], [7, -25]], '#4a3a2c', 2.4); oval(8, -37, 7, 4, '#e0b060'); }); }
      // 修门的人
      if (B.p.mend) { const up = ramp(s, 2.6, 3.8), mx = lerp(364, 344, up); put(392, 236, 1, () => { box(-28, -78, 50, 78, '#1c1a34', 2); box(-24, -74, 44, 74, '#8a6442', 1); for (const u of [-10, 4]) limb([[u, -72], [u, -2]], '#5a3d2c', 1.8); limb([[-22, -54], [18, -50]], '#c49a6a', 5); }, 0.09); person('bearer1', mx, 253, { face: up > 0.3 ? -1 : 1, lean: lerp(0.35, 0, up), nod: lerp(0.2, 0, up), h1: up > 0.3 ? [24, -72] : [26, -52 + Math.abs(Math.sin(now * 6)) * -10], rim: 0.6 * near(mx), rimC: LIGHT.rim }); limb([[420, 252], [452, 250]], '#8a6442', 5); }
      person('friend', lx, 254, { face: 1, step: s < 3 && Math.abs(lx - B.p.lx) > 2 ? lx * 0.15 : null, h1: [26, -64], rim: 0.5, rimC: LIGHT.rim }); limb([[lx + 26, 190], [lx + 26, 200]], '#8a6a3c', 1.6); put(lx + 26, 216, 1, () => { oval(0, -7, 8, 10, '#ffe6ac'); limb([[-7, -15], [7, -15]], '#8a6a3c', 3); limb([[-7, 2], [7, 2]], '#8a6a3c', 3); });
    });
  }
  // ── 河边 ──
  function other({ now, p, B }) {
    const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 26, wade: () => { if (!B.p.near) { person('andrew', 258, JORDAN.bed, { face: -1, lean: 0.2, h1: [26, -56 + Math.sin(now) * 8] }); person('woman2', 226, JORDAN.bed + 2, { face: 1, nod: 0.2 }); } } });
    lens(v, 1, () => { const b = !!B.p.near; X.jesus(b ? 206 : 76, b ? 258 : 238, now, { bright: b ? 1.15 : 1 }); if (b) { person('woman', 158, 262, { face: 1, nod: -0.05, rim: 0.6, rimC: LIGHT.rim, h1: [26, -66] }); person('child', 244, 262, { k: 0.62, face: -1, h1: [28, -70], rim: 0.6, rimC: LIGHT.rim }); person('elder', 274, 262, { face: -1, rim: 0.4, rimC: LIGHT.rim }); person('hired', 126, 260, { face: 1 }); } else { [['peter', 28], ['hired', -14], ['woman', -48], ['elder', -86], ['bearer3', -122], ['man2', -160]].forEach(([w, x], n) => person(w, x, 238 + (n % 2) * 5, { face: 1, h1: n % 3 === 1 ? [22, -72] : undefined })); person('child', 108, 244, { k: 0.6, face: -1 }); } });
  }
  function river({ s, now, p, B }) {
    const q = B.p, v = cam(p, now), time = q.time ?? 'day', dip = q.dip ? 0.5 + 0.5 * Math.sin(now * 1.1) : 0, bx = p.bx, out = p.out > 0.5 || bx < 126, w = s < 3 && Math.abs(bx - q.bx) > 2;
    X.jordan(v, now, { time, crowd: q.last ? 0 : 4, wade: () => { if (!out) person('baptist', bx, JORDAN.bed, { face: -1, lean: q.dip ? 0.12 + dip * 0.16 : 0.02, h1: q.dip ? [32, -72 + dip * 22] : q.last ? [38, -70] : undefined, h2: q.dip ? [28, -66 + dip * 22] : undefined, step: w ? now * 5 : null }); if (q.dip) person('man2', bx - 38, JORDAN.bed + dip * 20, { face: -1, nod: 0.25, lean: 0.1, h1: [10, -58] }); if (q.last) { person('hired', 134, 258, { face: 1, h1: [27, -66], step: s < 2 ? now * 3 : null }); } } });
    lens(v, 1, () => {
      const Q = ['bearer2', 'woman', 'elder', 'bearer3', 'woman2', 'hired']; if (!q.last && !(q.bx < 126)) Q.forEach((c, n) => { const gone = cl((n + 1 - p.n) * 1); if (gone < 0.98 && !(q.argue && n > 0)) { const x = 82 - n * 38 - gone * 420; person(c, x, 238 + (n % 2) * 4, { face: gone > 0.02 ? -1 : 1, step: gone > 0.02 && s < 3.1 ? now * 7 : null }); } });
      if (q.argue === 1) { const a = Math.sin(now * 4); person('bdisc1', -50, 242, { face: 1, h1: [28, -74 + a * 8], lean: 0.12 }); person('bdisc2', -84, 240, { face: 1, h1: [22, -60 - a * 5] }); person('elder', 8, 242, { face: -1, h1: [27, -70 - a * 8], lean: 0.1 }); jar(-22, 250, 1.1, '#b8683c'); X.basin(-22, 264, 0.8, now); }
      if (q.argue === 2 && !(q.bx < 126)) { const o = (1 - p.ax) * -150, go = s < 3 && p.ax < 0.97; person('bdisc1', 40 + o, 240, { face: 1, step: stepOf(o, go), h1: go ? undefined : [30, -72 + Math.sin(now * 3) * 4], lean: 0.12 }); person('bdisc2', 2 + o, 243, { face: 1, step: stepOf(o + 5, go), h1: go ? undefined : [-18, -70] }); }
      if (q.bx < 126) { person('bdisc1', 34, 242, { face: 1, nod: 0.04, h1: [9, -46] }); person('bdisc2', -6, 240, { face: 1, nod: 0.1 }); }
      if (out) { const tw = Math.sin(now * 5) * 3; person('baptist', Math.min(bx, 96), 242, { face: -1, h1: q.wring && !w ? [24, -52 + tw] : q.tell ? [27, -66 + Math.sin(now * 2.4) * 4] : undefined, h2: q.wring && !w ? [17, -54 - tw] : undefined, nod: q.wring ? 0.24 : 0.02, step: w ? now * 5 : null }); for (let n = 0; n < 5; n++) { const u = fr(now * 0.6 + n * 0.2); oval(Math.min(bx, 96) - 20 + n * 5, 194 + u * u * 46, 1.5, 2.6, `rgba(214,238,244,${0.95 - u * 0.5})`); } }
      if (q.last) X.A.dim(0.05);
    });
  }
  // ── 约翰望着远处 ──
  function far({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'day', city: 0 }); lens(v, 0.6, () => { glow(330, 196, 130, 0.7, '255,226,160'); X.jesus(332, 212, now, { h: 44, bright: 1.3 }); for (let n = 0; n < 34; n++) { const u = fr(n / 34 + now * 0.006), x = lerp(-420, 316, u); A.little(x, 226 - u * 12 + (n % 3) * 3, 1.5 - u * 0.5, ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a'][n % 5], { face: 1, wrap: n % 2 ? '#e6dcc4' : null }); } });
    lens(v, 1, () => { person('baptist', 128, 262, { face: 1, breath: Math.sin(now * 1.2) * 0.7, nod: -0.02 }); person('bdisc1', 76, 262, { face: 1, nod: 0.12 }); person('bdisc2', 40, 260, { face: 1, nod: 0.06 }); });
  }
  // ── 婚礼那一夜 ──
  function wed({ s, now, p, B }) {
    const v = cam(p, now), q = B.p, walk = s < 3 && Math.abs(p.gx - q.gx) > 2; street(v, now, 1);
    lens(v, 1, () => {
      box(190, 44, 200, 194, N('#d9bd90', 0.34)); box(182, 34, 216, 13, N('#efdcb4', 0.3), 2); const D = 306; for (const x of [222, 366]) { box(x - 13, 92, 26, 32, '#ffcf84', 2); limb([[x, 92], [x, 124]], '#7a5438', 2.4); glow(x, 108, 60, 0.45); } box(D - 34, 146, 68, 94, N('#8f6a48', 0.3), 2); box(D - 27, 154, 54, 86, '#ffd48c'); glow(D, 196, 120, 0.4 + 0.4 * p.open); person('bride', D + 6, 240, { k: 0.8, face: -1, nod: 0.1 }); const w = 54 * (1 - p.open); if (w > 1) { box(D - 27, 154, w, 86, N('#9a6a44', 0.25)); for (let n = 1; n < 4; n++) if (w > 14) limb([[D - 27 + (w * n) / 4, 156], [D - 27 + (w * n) / 4, 238]], N('#64402a', 0.3), 1.8); }
      for (let i = 0; i <= 16; i++) { const t = Math.PI * (i / 16); oval(D - Math.cos(t) * 42, 152 - Math.sin(t) * 26, 6, 4.4, i % 2 ? '#5f8f55' : '#7aa566', t); if (i % 3 === 0) oval(D - Math.cos(t) * 42, 153 - Math.sin(t) * 26, 4, 4, i % 2 ? '#f3e6d0' : '#d9503f'); }
      if (p.open > 0.3) poly([[D - 26, 242], [D + 26, 242], [D + 70, 320], [D - 90, 320]], `rgba(255,214,140,${0.3 * p.open})`);
      const gx = p.gx, inn = gx > 284; // 新郎和举火把的人
      [[-34, 'hired2'], [-68, 'hired'], [-100, 'bearer3']].forEach(([o, c], n) => { const x = Math.min(gx + o, 150 + o * 0.6 + 34); person(c, x, 250 + (n % 2) * 5, { face: 1, step: walk && gx < 190 ? x * 0.15 : null, h1: [16, -84], rim: 0.4, rimC: LIGHT.rim }); A.torch(x + 16, 250 + (n % 2) * 5 - 74, 0.9, now, 1); });
      if (!inn || p.open > 0.4) person('groom', Math.min(gx, 300), inn ? 243 : 254, { k: inn ? 0.88 : 1, face: 1, step: walk ? gx * 0.15 : null, h1: walk ? undefined : [20, -80], rim: 0.4, rimC: LIGHT.rim });
      const joy = q.joy ?? 0, fx = p.fx; person('friend', fx, 256, { face: joy === 2 ? 1 : q.hear || joy ? -1 : 1, h1: joy === 2 ? [12, -40] : [24, -70], h2: joy === 1 ? [16, -92 + Math.sin(now * 5) * 3] : joy === 2 ? [15, -58] : undefined, nod: joy ? -0.1 : 0.02, lean: q.hear && !joy ? 0.12 : 0, breath: Math.sin(now * (joy ? 4 : 1.4)) * 0.9, rim: 0.5, rimC: LIGHT.rim }); const f = joy === 2 ? 1 : q.hear || joy ? -1 : 1; oil(fx + f * (joy === 2 ? 13 : 25), 256 - (joy === 2 ? 36 : 68), 0.95, now, 1);
    });
  }
  // ── 按下去的印 ──
  function seal({ now, p, s }) {
    const v = cam(p, now); wash(['#6b4a3a', '#8a6248', '#a5785a'], -80, 260); lens(v, 1, () => {
      for (let n = -4; n < 8; n++) limb([[-900, 30 + n * 44], [1300, 30 + n * 44]], 'rgba(60,34,28,.22)', 2); glow(330, 60, 200, 0.45); put(196, 190, 1, () => { box(-150, -42, 300, 84, '#c9ab74', 10); box(-150, -42, 300, 74, '#efdcb0', 10); oval(150, -5, 13, 37, '#d9bd84'); oval(150, -5, 6, 20, '#a88a58'); limb([[-20, -42], [-20, 32]], '#8a5a3a', 6); limb([[24, -42], [24, 32]], '#8a5a3a', 6); }, -0.06);
      const pr = ramp(s, 1.6, 2.6) * (1 - ramp(s, 4.4, 5.6)), done = ramp(s, 2.4, 2.8), y = lerp(56, 150, pr); oval(200, 182, 33 + done * 5, 24 + done * 3, '#7a2f22'); oval(200, 179, 31 + done * 4, 22 + done * 2, '#b85a3c'); if (done > 0.5) { oval(200, 179, 21, 14.5, '#94422c'); for (let n = 0; n < 5; n++) { const t = -1.57 + (n - 2) * 0.5; limb([[200, 187], [200 + Math.cos(t) * 14, 185 + Math.sin(t) * 14]], '#d98a68', 3); } }
      put(200, y, 1, () => { box(-15, -44, 30, 58, '#8f8a86', 5); box(3, -44, 12, 58, '#6f6a68', 4); box(-20, 12, 40, 14, '#a8a29c', 3); limb([[90, -120], [46, -62]], '#7fa06a', 44); limb([[50, -66], [38, -50]], '#e9dcc0', 45); limb([[36, -48], [14, -34]], '#a8714a', 28); for (let n = 0; n < 3; n++) limb([[16, -42 + n * 14], [-16, -38 + n * 14]], n % 2 ? '#a8714a' : '#9a653f', 13); limb([[14, -46], [-6, -58]], '#a8714a', 12); }); });
  }
  // ── 往北的路，前面一口井 ──
  function north({ now, p, s }) {
    const v = cam(p, now); X.road(v, now, { time: 'noon' }); lens(v, 0.5, () => { for (const [x, w, h] of [[330, 190, 96], [520, 160, 74]]) poly([[x - w, 206], [x - w * 0.4, 206 - h * 0.8], [x, 206 - h], [x + w * 0.5, 206 - h * 0.6], [x + w, 206]], '#a59a68'); }); const x = p.x, go = s < 3.1;
    lens(v, 1, () => { S.well(372, 262, 1.4); X.jesus(x, 258, now, { lean: go ? 0.2 : 0.05 }); [['peter', -46], ['andrew', -84], ['philipg', -124]].forEach(([w, o], n) => person(w, x + o, 256 + (n % 2) * 6, { face: 1, step: stepOf(x + o, go), lean: 0.06 })); });
  }
  void tree; void palm;
  return { alley, noon, class: klass, roof, hands, study, cradle, trees, snake, world, lane, leave, other, river, wed, far, seal, north };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
