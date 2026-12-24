// 《金刚经》全经的画面。前面一小段有情节（进城讨饭、回来坐下、须菩提发问），后面全是问答：只画经文自己举的东西，不加人、不加事。
// 从头到尾同一套说法（和《心经》一致）：佛、菩萨 = 金光（不画样子，佛多两圈），须菩提 = 带一圈的蓝白光，比丘和别的人 = 小的蓝白光；
// 「智慧的圆满」= 中间空着的金色光环；东西实在的样子 = 蓝白线、实心，看穿了 = 只剩一圈金色的虚线；
// 抓着不放 = 红线，烦恼、怨恨 = 红色的火苗和尖线（涅槃 = 熄灭）；四句偈 = 四道短金线。
// 只演一次的刻用 s（这一刻演了几秒）排先后，倒回来看也从头演，停住时一定是演完的样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', LEAF = '150,196,176', WARM = '236,158,96';
const GEMS = ['231,191,106', '206,222,255', '96,140,226', '240,240,250', '226,104,120', '236,158,96', '120,200,160'];
const BLOOM = ['236,96,110', '240,200,90', '170,120,230', '240,150,80', '250,250,250'];

export const BEATS = [
  { at: '礼敬尊贵', set: 'bow', dur: 5, p: { om: 1 } },
  { at: '走进舍卫大城', set: 'city', dur: 6, p: { go: 1 } },
  { at: '洗了脚', set: 'grove', dur: 6, p: { home: 1 } },
  { at: '向右绕他三圈', set: 'grove', dur: 7.5, p: { home: 1, monks: 1 }, circle: 1 },
  { at: '右膝跪地', set: 'grove', dur: 5.5, p: { home: 1, monks: 1, ask: 1 } },
  { at: '卵生的', set: 'beings', dur: 6, p: { on: 1 } },
  { at: '其实并没有任何一个众生', set: 'beings', dur: 7, p: { on: 1, out: 1 } },
  { at: '把东西给人', set: 'give', dur: 7, p: {} },
  { at: '东方虚空', set: 'space', dur: 6, p: { on: 1 } },
  { at: '像筏子一样', set: 'raft', dur: 8, p: {} },
  { at: '哪怕只取一首四句偈', set: 'jewel', dur: 8, p: {} },
  { at: '一连问了四种圣者', set: 'fruits', dur: 7, p: {} },
  { at: '不依附任何地方而生心', set: 'free', dur: 7, p: {} },
  { at: '就有多少条恒河', set: 'ganges', dur: 7, p: {} },
  { at: '塔庙一样的圣地', set: 'shrine', dur: 7, p: {} },
  { at: '流下泪来', set: 'weep', dur: 6, p: {} },
  { at: '迦利王', set: 'kali', dur: 7, p: {} },
  { at: '走进黑暗里', set: 'see', dur: 6, p: { dark: 1 } },
  { at: '太阳升起时', set: 'see', dur: 6.5, p: { dark: 0, sun: 1 } },
  { at: '多得数不清的佛', set: 'many', dur: 7.5, p: {} },
  { at: '年轻人，你在未来世', set: 'dipa', dur: 7, p: {} },
  { at: '有天眼吗', set: 'eyes', dur: 7.5, p: {} },
  { at: '过去的心找不到', set: 'minds', dur: 8, p: {} },
  { at: '循着声音来找我', set: 'seek', dur: 7.5, p: {} },
  { at: '不往任何地方去', set: 'still', dur: 7, p: {} },
  { at: '磨成粉末', set: 'dust', dur: 7, p: {} },
  { at: '星星、眼翳', set: 'like', dur: 6, p: {}, k: 0 },
  { at: '幻术、露水', set: 'like', dur: 6, p: {}, k: 1 },
  { at: '梦、闪电', set: 'like', dur: 6, p: {}, k: 2 },
  { at: '欢喜赞叹', set: 'joy', dur: 7, p: {} },
];
const START = {
  bow: { om: 0 }, city: { go: 0 }, grove: { home: 0, monks: 0, ask: 0 }, beings: { on: 0, out: 0 }, give: {}, space: { on: 0 }, raft: {}, jewel: {}, fruits: {}, free: {},
  ganges: {}, shrine: {}, weep: {}, kali: {}, see: { dark: 0, sun: 0 }, many: {}, dipa: {}, eyes: {}, minds: {}, seek: {}, still: {}, dust: {}, like: {}, joy: {},
};

// 固定种子的散点：树、比丘的座位、众生、宝石、要看的东西、心念、沙、尘
const TREES = (() => { const r = seeded(23), out = []; for (let x = L + 20; x < R; x += 58) { const tx = x + r() * 30, k = 1.25 + r() * 0.7; if (Math.abs(tx - 200) > 66) out.push([tx, 229 + r() * 4, k]); } return out; })();
const MONKS = (() => { const r = seeded(11), out = []; for (let row = 0; row < 3; row++) for (let c = -18; c < 9; c++) out.push([30 + c * 14 + row * 5 + (r() - 0.5) * 9, 240 + row * 7 + (r() - 0.5) * 4, r()]); return out; })();
const HOUSES = (() => { const r = seeded(47), out = []; for (let x = 246; x < R; x += 30 + r() * 12) out.push([x, 20 + r() * 9, 16 + r() * 30]); return out; })();
const BEINGS = (() => { const r = seeded(61), out = []; for (let n = 0; n < 96; n++) out.push([n < 44 ? 24 + r() * 352 : L + r() * (R - L), 206 + r() * 52, n % 5, 2.6 + r() * 1.8, r()]); return out.sort((a, b) => a[1] - b[1]); })();
const GEMPTS = (() => { const r = seeded(91), out = []; while (out.length < 120) { const x = r() * 2 - 1, y = r() * 2 - 1; if (x * x + y * y < 0.84) out.push([x, y, Math.floor(r() * 7)]); } return out.sort((a, b) => b[1] - a[1]); })();
const SEEN = (() => { const r = seeded(71); return Array.from({ length: 56 }, (_, n) => [L + ((((n * 23) % 56) + r()) / 56) * (R - L), 40 + r() * 222]); })();
const FLOW = (() => { const r = seeded(13); return Array.from({ length: 58 }, () => [r(), r(), r()]); })();
const SAND = (() => { const r = seeded(5); return Array.from({ length: 64 }, () => [r(), r()]); })();
const GRAINS = (() => { const r = seeded(29); return Array.from({ length: 460 }, () => { const t = r() * TAU, q = Math.sqrt(r()) * 68; return [Math.cos(t) * q, Math.sin(t) * q, L + r() * (R - L), 12 + r() * 262, r()]; }); })();
const FLOWERS = (() => { const r = seeded(37); return Array.from({ length: 44 }, (_, n) => [L + r() * (R - L), 232 + r() * 22, n % 5]); })();
const GUESTS = (() => { const r = seeded(83); return Array.from({ length: 21 }, (_, n) => [n % 3, r(), r(), r()]); })();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, horse, ink, jar, light, palm, path, rage, ring, seg, shout, sky, water } = K;
  const dim = (a, f) => { const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const dash = (d, f) => { g.setLineDash(d); f(); g.setLineDash([]); };
  const ground = (y) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.75, 1.2); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, r, a) => { if (a <= 0.01 || r <= 1) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${GOLD},${cl(a)})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 佛：金光加两圈，不画样子 */
  const buddha = (x, y, now, a = 1, r = 5) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); ring(x, y, r + 6, GOLD, 0.6 * a, 0.9); ring(x, y, r + 12, GOLD, 0.28 * a, 0.8); };
  /** 须菩提：蓝白光加一圈 */
  const elder = (x, y, a = 1) => { light(x, y, 4.2, LAMP, a); ring(x, y, 8.5, LAMP, 0.55 * a, 0.9); };
  const seat = (x, y) => { g.beginPath(); g.roundRect(x - 24, y, 48, 8, 2); fill('#1b2748'); ink(GOLD, 0.8, 1); for (let n = -3; n <= 3; n++) seg(x + n * 6, y + 2, x + n * 6, y + 6, GOLD, 0.35, 0.6); seg(x - 29, y + 8, x + 29, y + 8, PALE, 0.6, 1); };
  const bowl = (x, y, k = 1, a = 1) => { g.beginPath(); g.arc(x, y, 5.5 * k, 0, Math.PI); g.closePath(); fill('#1a2747'); ink(GOLD, a, 1); ell(x, y, 5.5 * k, 1.4 * k); ink(GOLD, 0.7 * a, 0.7); };
  const tree = (x, y, k, now) => {
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * 2.2 * k, y); g.quadraticCurveTo(x + d * 0.8 * k, y - 14 * k, x + d * 5 * k, y - 26 * k); ink(PALE, 0.8, 1.2); }
    for (const [dx, dy, r] of [[-11, -30, 10], [11, -31, 11], [0, -41, 13], [-2, -27, 8]]) { const w = Math.sin(now * 0.7 + x + dx) * 0.6; ell(x + dx * k + w, y + dy * k, r * k, r * 0.8 * k); fill('#152b44'); ink(LEAF, 0.7, 0.9); for (let n = 1; n < 3; n++) { ell(x + dx * k + w, y + dy * k + n * 1.5 * k, r * k * (1 - n * 0.28), r * 0.8 * k * (1 - n * 0.28), 0, Math.PI * 1.05, TAU - 0.15); ink(LEAF, 0.4, 0.6); } }
  };
  /** 「智慧的圆满」：中间空着的金色光环（和《心经》同一个） */
  const wisdom = (x, y, k, a, now) => {
    if (a <= 0.01) return;
    const q = g.createRadialGradient(x, y, 9 * k, x, y, 62 * k); q.addColorStop(0, `rgba(${GOLD},0)`); q.addColorStop(0.2, `rgba(${GOLD},${0.3 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - 62 * k, y - 62 * k, 124 * k, 124 * k);
    ring(x, y, 16 * k, '255,226,158', a, 2.2); ring(x, y, 20 * k, GOLD, 0.6 * a, 0.9); ring(x, y, 24.5 * k, GOLD, 0.35 * a, 0.7);
    for (let n = 0; n < 36; n++) { const t = (n / 36) * TAU + now * 0.02, r0 = 28 * k, r1 = r0 + (n % 2 ? 4 : 9) * k; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, GOLD, 0.5 * a, 0.8); }
  };
  const flame = (x, y, h, now, n, a = 1, c = RED) => { if (h < 1 || a <= 0.02) return; const sw = Math.sin(now * 5 + n * 2.1) * h * 0.14; for (const k of [1, 0.55]) { g.beginPath(); g.moveTo(x - h * 0.3 * k, y); g.quadraticCurveTo(x - h * 0.4 * k, y - h * 0.5 * k, x + sw * k, y - h * k); g.quadraticCurveTo(x + h * 0.4 * k, y - h * 0.5 * k, x + h * 0.3 * k, y); g.closePath(); fill(`rgba(${c},${0.22 * a})`); ink(k < 1 ? '250,200,130' : c, a, 1.1); } };
  const smoke = (x, y, a, now, n, h = 22) => { if (a <= 0.02) return; const pts = []; for (let q = 0; q <= h; q += 2) pts.push([x + Math.sin(q * 0.3 + now * 1.2 + n) * (1 + q * 0.14), y - q]); path(pts); ink(PALE, 0.45 * a, 0.8); };
  /** 四句偈：四道短金线 */
  const verse = (x, y, a, w = 16) => { for (let n = 0; n < 4; n++) seg(x - w / 2, y + n * 4.6, x + w / 2 - (n % 2) * 3, y + n * 4.6, '255,226,158', a, 1.6); };
  const motes = (x, y, w, h, a, now, c = GOLD, n0 = 7) => { if (a <= 0.02) return; for (let n = 0; n < n0; n++) { const t = (now * 0.2 + n / n0 + x * 0.013) % 1; ell(x + Math.sin(n * 2.3 + x) * w, y - t * h, 0.95, 0.95); fill(`rgba(${c},${0.8 * a * Math.sin(Math.PI * t)})`); } };

  /** 一个众生：五种样子（卵生、胎生、湿生、化生、没有形体），see 看穿了多少 */
  const being = (x, y, kind, r, a, see) => dim(a, () => {
    const shape = () => { if (kind === 0) ell(x, y, r * 0.76, r * 1.05); else if (kind === 1) ell(x, y, r * 1.1, r * 0.8); else if (kind === 2) ell(x, y, r * 0.62, r * 0.62); else if (kind === 3) { g.beginPath(); for (let q = 0; q < 8; q++) { const t = (q / 8) * TAU, k = q % 2 ? r * 0.5 : r * 1.2; g.lineTo(x + Math.cos(t) * k, y + Math.sin(t) * k); } g.closePath(); } else ell(x, y, r * 1.15, r * 1.15); };
    if (see < 0.99) { shape(); fill(`rgba(64,90,150,${(1 - see) * (kind === 4 ? 0.12 : 0.95)})`); shape(); ink(LAMP, (1 - see) * 0.95, 1); }
    if (see > 0.01) dash([1.1, 2.3], () => { shape(); ink(GOLD, see * 0.9, 0.9); });
  });

  /** 祇陀林：树、铺好的座位、佛、比丘们。home 佛回来坐下，m 比丘来了、绕三圈、坐下，ask 须菩提上前，tear 流泪，joy 大家欢喜 */
  const SUB = [160, 241, 0.5];
  const where = ([sx, sy, f], m, near) => {
    if (!near) return [lerp(sx - 240, sx, ease(ramp(m, 0, 0.6))), sy];
    const th = f * TAU + TAU * 3 * cl((m - 0.1) / 0.62), ox = 200 + Math.cos(th) * (72 + f * 16), oy = 226 + Math.sin(th) * (15 + f * 5);
    if (m < 0.72) { const k = ease(ramp(m, 0, 0.1)); return [lerp(sx - 190, ox, k), lerp(sy, oy, k)]; }
    const k = ease(ramp(m, 0.72, 1)); return [lerp(ox, sx, k), lerp(oy, sy, k)];
  };
  const grove = (now, { home = 1, m = 1, ask = 0, tear = 0, joy = 0 }) => {
    sky(0.95); hills(232, L, R, 0.6); ground(236);
    for (const [x, y, k] of TREES) tree(x, y, k, now);
    const a = ramp(m, 0, 0.07), pts = MONKS.map((q) => where(q, m, q[0] > 24)), u0 = where(SUB, m, true);
    if (joy > 0.01) for (let n = -13; n <= 13; n++) { const x = 200 + n * 44 + Math.sin(n * 1.9) * 9, y = 84 + Math.sin(n * 2.7) * 16 + (1 - ease(joy)) * -30; light(x, y, 2.6 + 0.4 * Math.sin(now * 2 + n), '236,240,255', joy * 0.95); ring(x, y, 6.5, LAMP, 0.4 * joy, 0.7); } // 天神、乾闼婆：天上的白光
    pts.forEach(([x, y], n) => { if (y < 226) light(x, y, 2.4, PALE, a * 0.85); });
    if (u0[1] < 226 && ask < 0.01) elder(u0[0], u0[1], a);
    seat(200, 222);
    const bx = lerp(340, 200, ease(home)), by = lerp(226, 209, ramp(home, 0.72, 1)), put = ramp(home, 0.8, 1);
    jar(240, 236, 14, 0.8);
    if (put > 0.01) dim(put, () => { ell(256, 234, 8.5, 2.4); fill('#1a2747'); ink(GOLD, 0.8, 0.9); for (let n = 0; n < 2; n++) { const t = (now * 0.5 + n / 2) % 1; ell(256, 234, 2 + t * 5.5, 0.6 + t * 1.5); ink(LAMP, 0.7 * (1 - t), 0.6); } bowl(278, 231); for (let n = 0; n < 3; n++) seg(290, 235 - n * 2.4, 306, 235 - n * 2.4, WARM, 0.8, 1.7); }); // 洗脚的水盆、收好的钵和外衣
    if (put < 0.99) bowl(bx + 9, by + 3, 0.8, 1 - put);
    if (joy > 0.01) { shout(200, 209, 0.55 * joy, 170); glow(200, 209, 60 + joy * 80, 0.22 * joy); }
    buddha(bx, by, now, 1, 5 + joy * 0.8);
    pts.forEach(([x, y], n) => { if (y >= 226) light(x, y, 2.4 * (1 + joy * 0.22 * Math.sin(now * 3 + n)), PALE, a); });
    // 须菩提：从人群里出来，跪在座位前面
    const e = ease(ask), ux = lerp(u0[0], 160, e) + (tear ? Math.sin(now * 9) * 0.5 * tear : 0), uy = lerp(u0[1], 233, e);
    if (u0[1] >= 226 || ask >= 0.01) elder(ux, uy, a);
    if (ask > 0.05 && !tear && !joy) for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1; ring(lerp(ux, 196, t), lerp(uy - 7, 214, t), 2 + t * 2.4, LAMP, ask * 0.9 * Math.sin(Math.PI * t), 1); } // 三个问题
    if (tear > 0.01) { for (let n = 0; n < 3; n++) { const t = (now * 0.55 + n / 3) % 1; ell(ux - 5 + n * 5, uy + 7 + t * 20, 1.7, 3.4); fill(`rgba(${LAMP},${tear * 0.95 * (1 - t)})`); } for (let n = 0; n < 2; n++) ring(ux, uy, 13 + n * 6 + Math.sin(now * 1.4 + n), GOLD, tear * (0.6 - n * 0.2), 0.9); }
  };

  /** 看得见的各种东西；c 天亮以后的颜色有多少 */
  const things = (c, now) => {
    g.beginPath(); g.rect(54, 184, 60, 44); fill('#222d4a'); dim(c, () => fill('rgba(168,112,82,0.9)')); ink(PALE, 0.9, 1.2);
    path([[46, 184], [84, 160], [122, 184]]); g.closePath(); fill('#1a2442'); dim(c, () => fill('rgba(176,84,64,0.92)')); ink(PALE, 0.9, 1.2);
    g.beginPath(); g.rect(77, 204, 14, 24); fill('#080d1c'); ink(GOLD, 0.7, 0.9);
    tree(150, 228, 1.75, now); dim(c, () => { for (const [dx, dy, r] of [[-11, -30, 10], [11, -31, 11], [0, -41, 13]]) { ell(150 + dx * 1.75, 228 + dy * 1.75, r * 1.75, r * 1.4); fill('rgba(70,160,96,0.55)'); } });
    tree(-90, 228, 1.5, now); tree(470, 228, 1.9, now); tree(600, 230, 1.4, now); tree(-260, 230, 1.8, now);
    jar(238, 228, 28, 0.9); dim(c, () => { ell(238, 213, 8.5, 9.5); fill('rgba(214,128,72,0.75)'); });
    bale(284, 228, 24, 16, 0.9); dim(c, () => { g.beginPath(); g.rect(273, 213, 22, 14); fill('rgba(76,120,214,0.6)'); });
    for (const [x, y, k] of FLOWERS) { seg(x, y, x, y - 8, PALE, 0.5, 0.7); ell(x, y - 9, 2.3, 2.3); fill(`rgba(${PALE},${0.6 * (1 - c)})`); dim(c, () => fill(`rgba(${BLOOM[k]},0.95)`)); }
  };

  // 像星星、眼翳、灯火……九样东西，三样一组；vis(off) 忽隐忽现
  const LIKE = [
    (vis, now) => {
      { const v = vis(0.3), x = 96, y = 128; light(x, y, 2.8, LAMP, v); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU, r = (n % 2 ? 9 : 20) * (0.85 + 0.15 * Math.sin(now * 3 + n)); seg(x + Math.cos(t) * 5, y + Math.sin(t) * 5, x + Math.cos(t) * r, y + Math.sin(t) * r, LAMP, 0.8 * v, 0.9); } } // 星
      { const v = vis(0.55), x = 200, y = 142; ring(x, y, 37, PALE, 0.75, 1.2); g.save(); ell(x, y, 36, 36); g.clip(); for (let n = 0; n < 6; n++) { const fx = x + Math.sin(now * 0.31 + n * 2) * 21, fy = y + Math.cos(now * 0.23 + n * 1.3) * 20; ell(fx, fy, 5 + n * 1.3, 3 + n * 0.7, n); fill(`rgba(${PALE},${0.3 * v})`); g.beginPath(); g.moveTo(fx - 9, fy + 6); g.quadraticCurveTo(fx, fy - 8 + n, fx + 10, fy + 4); ink(LAMP, 0.55 * v, 0.7); } g.restore(); } // 眼翳：眼前飘的虚影
      { const v = vis(0.8), x = 304; seg(x, 222, x, 231, WARM, 0.9, 2); ell(x, 232, 9, 2.2); fill('#5b4334'); ink(WARM, 0.9, 0.9); g.beginPath(); g.moveTo(x - 15, 213); g.quadraticCurveTo(x, 229, x + 15, 213); g.closePath(); fill('#5b4334'); ink(WARM, 0.95, 1.1); flame(x, 213, 20 * v, now, 1, v, GOLD); light(x, 204, 2.2 * v, GOLD, v * 0.9); smoke(x, 212, (1 - v) * 0.9, now, 2); } // 灯火
    },
    (vis, now) => {
      { const v = vis(0.3); for (const [x, r] of [[120, 2.6], [127, 2], [133, 2.8]]) { ell(x, 231 - r, r, r * 0.8); fill('#263761'); ink(PALE, 0.8, 0.8); } horse(88, 231, 0.6, now * 4, v * 0.85); } // 幻术：木头和石子上变出一匹马
      { const v = vis(0.55); for (let n = 0; n < 5; n++) { const x = 180 + n * 10, tx = x + (n - 2) * 7, ty = 200 + Math.abs(n - 2) * 6; g.beginPath(); g.moveTo(x, 232); g.quadraticCurveTo(x, 212, tx, ty); ink(LEAF, 0.85, 1.1); ell(tx, ty + 3 * v, 3.5 * v, 3.9 * v); fill(`rgba(${LAMP},${0.75 * v})`); ring(tx, ty + 3 * v, 3.5 * v, '255,255,255', 0.7 * v, 0.6); } } // 露水
      { for (let n = 0; n < 3; n++) { ell(306, 229 + n * 3, 32 - n * 6, 2.6); ink(PALE, 0.6 - n * 0.15, 0.8); } for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4 + 0.1) % 1, x = 288 + n * 12 + Math.sin(now + n) * 2, y = 226 - t * 50, r = 3 + t * 6; if (t < 0.82) { ring(x, y, r, LAMP, 0.9, 1); g.beginPath(); g.arc(x, y, r * 0.6, 3.5, 4.6); ink('255,255,255', 0.8, 0.7); } else for (let q = 0; q < 7; q++) { const w = (q / 7) * TAU, k = (t - 0.82) / 0.18; seg(x + Math.cos(w) * r * (1 + k * 0.4), y + Math.sin(w) * r * (1 + k * 0.4), x + Math.cos(w) * r * (1.3 + k), y + Math.sin(w) * r * (1.3 + k), LAMP, 0.9 * (1 - k), 0.8); } } } // 水泡：升上来，破掉
    },
    (vis, now) => {
      { const v = vis(0.3); at(16, 0, 0, () => { g.beginPath(); g.roundRect(50, 228, 60, 4, 2); fill('#22304f'); ink(PALE, 0.8, 0.9); light(66, 223, 3, PALE, 0.8); ell(70, 211, 2, 2); ink(PALE, 0.8 * v, 0.8); ell(74, 201, 3.2, 3.2); ink(PALE, 0.8 * v, 0.8); dash([1.6, 3], () => { ell(84, 166, 34, 25); ink(LAMP, 0.95 * v, 1.1); }); g.beginPath(); g.rect(70, 164, 28, 16); ink(GOLD, v, 1.1); path([[66, 164], [84, 150], [102, 164]]); ink(GOLD, v, 1.1); g.beginPath(); g.rect(81, 171, 6, 9); ink(GOLD, 0.9 * v, 0.8); }); } // 梦：睡着的人头上一座屋子
      { const t = (now * 0.5 + 0.08) % 1, f = 0.2 + 0.8 * (t < 0.6 ? (1 - t / 0.6) ** 1.4 : 0), Z = [[214, 24], [197, 82], [209, 90], [188, 142], [201, 150], [183, 212]]; glow(198, 110, 120, 0.2 * (f - 0.2)); path(Z); ink(GOLD, 0.35 * f, 5); path(Z); ink('240,244,255', f, 2); path([[197, 82], [176, 104], [181, 110], [166, 128]]); ink(LAMP, 0.8 * f, 1.1); path([[188, 142], [212, 166], [208, 172], [220, 190]]); ink(LAMP, 0.7 * f, 1); } // 闪电
      { const v = vis(0.8), x = 306 + Math.sin(now * 0.2) * 8; for (const [dx, dy, k] of [[-24, 7, 0.6], [24, 8, 0.55], [0, 0, 0.95]]) { const w = 27 * k * (0.5 + 0.5 * v); ell(x + dx, 124 + dy, w, w * 0.58); fill(`rgba(14,23,48,${v})`); for (let n = 0; n < 4; n++) { ell(x + dx, 124 + dy + n * 1.5, w * (1 - n * 0.2), w * 0.58 * (1 - n * 0.2), 0, n ? 0.3 : 0.1, Math.PI - (n ? 0.5 : 0.1)); ink(PALE, (n ? 0.3 : 0.75) * v, n ? 0.6 : 1); } } } // 云
    },
  ];

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    // 经题与礼敬：只有那个光环
    bow({ now, p }) {
      sky(1); hills(248, L, R, 0.7); ground(250);
      if (p.om > 0.01) { shout(200, 130, p.om, 150); for (let n = 0; n < 4; n++) ring(200, 130, 62 + n * 22, GOLD, p.om * (0.42 - n * 0.09), 0.8); }
      wisdom(200, 130, 1.9, 1, now);
    },
    // 上午，拿着钵从园林走进舍卫大城
    city({ now, p, half }) {
      sky(1); dawn(0.42); hills(228, L, 240, 0.7); ground(230);
      for (const [x, k] of [[-330, 1.5], [-236, 1.9], [-150, 1.4], [-70, 1.8], [8, 1.5], [52, 1.2]]) tree(x, 228, k, now);
      const xr = Math.min(R, 200 + half + 44);
      g.save(); g.translate(-28, 0);
      for (const [x, w, h] of HOUSES) { if (x > xr) continue; g.beginPath(); g.rect(x, 186 - h, w, h + 2); fill('#17233f'); ink(PALE, 0.65, 0.9); seg(x - 2, 186 - h, x + w + 2, 186 - h, PALE, 0.8, 1.2); for (let q = 0; q < 2; q++) if (h > 14) { g.beginPath(); g.rect(x + 5 + q * (w - 13), 186 - h + 6, 3, 4.5); fill(`rgba(${GOLD},${0.5 + 0.2 * Math.sin(now * 1.3 + x + q)})`); } }
      palm(352, 188, 44, 0.6); palm(520, 188, 38, 0.5);
      g.beginPath(); g.rect(236, 186, R - 236, 44); fill('#121c36'); seg(236, 186, xr, 186, GOLD, 0.9, 1.2); seg(236, 186, 236, 230, GOLD, 0.9, 1.2);
      for (let x = 238; x < xr; x += 11) { g.beginPath(); g.rect(x, 181, 6, 5); fill('#121c36'); ink(GOLD, 0.6, 0.7); }
      for (let y = 192, m = 0; y < 230; y += 6, m++) { seg(237, y, xr, y, GOLD, 0.2, 0.5); for (let x = 240 + (m % 2) * 6; x < xr; x += 12) seg(x, y, x, y + 6, GOLD, 0.16, 0.5); }
      for (const x of [264, 316]) { g.beginPath(); g.rect(x - 8, 166, 16, 64); fill('#15203d'); ink(GOLD, 0.85, 1); for (let y = 174; y < 228; y += 6) seg(x - 6, y, x + 6, y, GOLD, 0.22, 0.5); for (const q of [-8, -2, 4]) { g.beginPath(); g.rect(x + q, 161, 4, 5); ink(GOLD, 0.7, 0.7); } }
      g.beginPath(); g.moveTo(276, 230); g.lineTo(276, 207); g.arc(290, 207, 14, Math.PI, TAU); g.lineTo(304, 230); g.closePath(); fill('#060a16'); ink(GOLD, 0.85, 1.1); g.beginPath(); g.arc(290, 207, 17.5, Math.PI, TAU); ink(GOLD, 0.5, 0.7);
      g.restore();
      for (let x = 40; x < 250; x += 11) { ell(x, 241 - (x - 40) * 0.03, 1.1, 0.6); fill(`rgba(${PALE},0.4)`); } // 路
      const x = lerp(92, 262, ease(p.go)), y = 221;
      bowl(x + 9, y + 4, 0.8); buddha(x, y, now, 1, 4.4);
    },
    // 回到园林：收钵、洗脚、坐下；比丘们来了，向右绕三圈，在一旁坐下；须菩提出来发问
    grove({ s, now, p, B }) { near(p.ask, 180, 214, 2.2); grove(now, { home: p.home, m: B.circle ? cl(s / (B.dur - 0.5)) : p.monks, ask: p.ask }); },
    weep({ s, now }) { grove(now, { ask: 1, tear: ramp(s, 0.2, 1.6) }); },
    joy({ s, now }) { grove(now, { ask: 1, joy: ramp(s, 0.3, 3) }); },
    // 发愿让一切众生进入涅槃（火一朵朵熄了）；其实没有一个众生被度（实心的样子只剩一圈虚线）
    beings({ now, p }) {
      sky(0.9); hills(192, L, R, 0.6); ground(194);
      const on = p.on, out = p.out, line = 1 - ramp(out, 0.45, 0.85);
      for (const [x, y, kind, r, d] of BEINGS) {
        const a = ramp(on * 1.7, d * 0.7, d * 0.7 + 0.6); if (a <= 0.01) continue;
        const dead = ramp(out * 2.6, d, d + 0.8), see = ramp(out * 2.6, 1.3 + d * 0.4, 2.2 + d * 0.4);
        seg(200, 108, x, y - r, GOLD, 0.2 * a * line, 0.5);
        flame(x, y - r - 2, 8 * (1 - dead), now, x, a * (1 - dead)); smoke(x, y - r - 2, dead * (1 - see), now, x, 16);
        being(x, y, kind, r, a, see);
      }
      buddha(200, 100, now, 1, 5.4);
    },
    // 布施：东西一件件送过去，抓着它的红线松开
    give({ s, now }) {
      sky(0.9); hills(226, L, R, 0.6); ground(228);
      const free = ramp(s, 1.8, 4.8), G = [110, 204];
      for (const [x, y] of [[296, 208], [318, 217], [278, 220], [338, 208], [356, 219]]) light(x, y, 2.8, PALE, 0.95);
      for (let n = 0; n < 4; n++) {
        const t = (now * 0.15 + n / 4) % 1, x = lerp(128, 282, t), y = 206 - Math.sin(Math.PI * t) * 54, a = Math.sin(Math.PI * t) ** 0.5;
        if (free < 0.99) { g.beginPath(); g.moveTo(G[0], G[1]); g.quadraticCurveTo((G[0] + x) / 2, Math.max(G[1], y) + 8 + free * 34, x, y); ink(RED, a * (1 - free) * 0.95, 1.2); ring(x, y, 11, RED, a * (1 - free) * 0.9, 1.1); }
        dim(a, () => (n % 2 ? bale(x, y + 5, 12, 9, 0.95) : jar(x, y + 7, 14, 0.95)));
      }
      dim(free, () => { jar(304, 232, 12, 0.9); bale(326, 234, 11, 8, 0.9); jar(346, 233, 11, 0.9); }); // 送到了的，留在那边
      for (let n = 0; n < 3; n++) ring(G[0], G[1], 18 + n * 8 + Math.sin(now * 1.2 + n), GOLD, free * (0.42 - n * 0.11), 0.8);
      buddha(G[0], G[1], now, 1, 4.8);
    },
    // 十个方向的虚空：尺子一格一格量出去，量不到头
    space({ now, p }) {
      sky(1);
      const o = ease(p.on), base = now * 9, k0 = Math.floor(base / 14);
      for (let n = 1; n < 7; n++) ring(200, 150, n * 62 * o, GOLD, 0.15 * o, 0.6);
      for (let d = 0; d < 10; d++) {
        const t = (d / 10) * TAU - Math.PI / 2, c = Math.cos(t), q = Math.sin(t), far = 14 + o * 720;
        seg(200 + c * 14, 150 + q * 14, 200 + c * far, 150 + q * far, GOLD, 0.6, 0.8);
        for (let r = 20 + (base % 14), m = 0; r < far; r += 14, m++) { const w = (((m - k0) % 5) + 5) % 5 ? 2.4 : 5.5; seg(200 + c * r - q * w, 150 + q * r + c * w, 200 + c * r + q * w, 150 + q * r - c * w, GOLD, 0.5, 0.7); }
      }
      buddha(200, 150, now, 1, 4.8);
    },
    // 筏子：坐着它过河，到了对岸把它留在水边，自己走
    raft({ s, now }) {
      sky(1); hills(160, L, R, 0.9);
      const far = []; for (let x = L; x <= R; x += 12) far.push([x, 161 + Math.sin(x * 0.02) * 1.6]);
      path([...far, [R, 174], [L, 174]]); g.closePath(); fill('#1a2747'); path(far); ink(PALE, 0.7, 1);
      water(0, 6, 0.03, 171);
      const bank = []; for (let x = L; x <= R; x += 10) bank.push([x, 250 + Math.sin(x * 0.012 + 1) * 4]);
      path([...bank, [R, 400], [L, 400]]); g.closePath(); fill('#111a33'); path(bank); ink(PALE, 0.8, 1.3); for (let n = 1; n < 4; n++) { path(bank.map(([x, y]) => [x, y + n * n * 3])); ink(PALE, 0.2, 0.6); }
      const go = ease(ramp(s, 0.4, 4.4)), walk = ease(ramp(s, 4.7, 7.6)), rx = lerp(116, 252, go), ry = lerp(240, 177, go), k = lerp(1.15, 0.82, go);
      if (go > 0.02 && go < 0.98) for (let q = 0; q < 3; q++) { const t = (now * 0.5 + q / 3) % 1; ell(rx, ry + 2, (26 + t * 18) * k, (3 + t * 4) * k); ink(PALE, 0.5 * (1 - t), 0.8); }
      at(rx, ry, 0, () => { g.scale(k, k); path([[-26, 0], [20, 0], [28, -8], [-18, -8]]); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.2); for (let n = 1; n < 5; n++) seg(-26 + n * 1.6, -n * 1.6, 20 + n * 1.6, -n * 1.6, PALE, 0.5, 0.7); for (const x of [-13, 9]) seg(x, 0, x + 8, -8, GOLD, 0.9, 1.5); const up = 1 - ramp(s, 4.4, 4.9); seg(10, -4, lerp(27, 16, up), lerp(-6, -36, up), GOLD, 0.9, 1.3); });
      const lx = lerp(rx - 2 * k, 326, walk), ly = lerp(ry - 13 * k, 156, walk);
      if (walk > 0.02) for (let q = 0; q < 7; q++) { const t = q / 7; if (t < walk) { ell(lerp(254, 326, t), lerp(166, 157, t) + 3, 1.1, 0.6); fill(`rgba(${GOLD},0.55)`); } }
      light(lx, ly, lerp(4.6, 3.6, go) * (1 + 0.06 * Math.sin(now * 2.2)), GOLD, 1); ring(lx, ly, lerp(9, 7, go), GOLD, 0.4 + 0.3 * walk, 0.8);
    },
    // 七宝装满一个世界；另一边一个人把四句偈讲给另一个人，那边的光大得多
    jewel({ s, now }) {
      sky(0.9);
      const full = ramp(s, 0.2, 3), say = ramp(s, 3, 4.2), big = ease(ramp(s, 4, 7.4)), X = 102, Y = 148, Q = 60;
      glow(298, 190, 50 + big * 300, 0.42 * big);
      for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; ring(298, 196, 18 + t * (40 + big * 300), GOLD, big * 0.6 * (1 - t), 1.1); }
      dim(lerp(1, 0.55, big), () => {
        ell(X, Y, Q, Q); fill('#0d1530'); ring(X, Y, Q, PALE, 0.9, 1.5); ring(X, Y, Q + 4, PALE, 0.3, 0.7);
        GEMPTS.slice(0, Math.round(full * GEMPTS.length)).forEach(([u, v, c], n) => { const x = X + u * Q, y = Y + v * Q, q = 2.9; path([[x, y - q], [x + q, y], [x, y + q], [x - q, y]]); g.closePath(); fill(`rgba(${GEMS[c]},${0.8 + 0.2 * Math.sin(now * 2 + n)})`); });
      });
      light(264, 206, 3.6, LAMP, 1); light(334, 210, 3, PALE, 1);
      if (say > 0.01) { verse(264, 178, say, 18); const t = (now * 0.26) % 1; verse(lerp(270, 328, ease(t)), 188 - Math.sin(Math.PI * t) * 10, say * 0.9 * Math.sin(Math.PI * t) ** 0.5, 13); ring(334, 210, 8 + big * 3, GOLD, big * 0.8, 0.9); }
    },
    // 四种圣者站在四级台上：头上那一圈「我已经得到」成不了形，散了
    fruits({ s, now }) {
      sky(0.9); hills(246, L, R, 0.5); ground(248);
      for (let n = 0; n < 4; n++) {
        const x = 76 + n * 84, y = 236 - n * 20, x1 = n === 3 ? R : x + 46;
        g.beginPath(); g.rect(x - 38, y, x1 - x + 38, 262 - y); fill('#131d38'); seg(x - 38, y, x1, y, PALE, 0.8, 1.2); seg(x - 38, y, x - 38, y + 20, PALE, 0.6, 1); for (let q = 1; q < 4; q++) seg(x - 38, y + q * 4, x1, y + q * 4, PALE, 0.14, 0.5);
        const up = ramp(s, 0.3 + n * 0.45, 1.1 + n * 0.45), gone = ramp(s, 2.6 + n * 0.5, 4.6 + n * 0.5), cy = y - 31 - gone * 15;
        if (gone < 0.5) ring(x, cy, 9.5, GOLD, up * (1 - gone * 2), 1.8);
        dash([1.4, 3.2], () => ring(x, cy, 9.5 + gone * 5, GOLD, up * gone * 0.5, 1));
        motes(x, cy + 6, 9, 30, gone * 0.9, now);
        light(x, y - 9, 3 + n * 0.4, LAMP, 1); if (n === 3) ring(x, y - 9, 8.5, LAMP, 0.55, 0.9);
      }
    },
    // 心拴在六样东西上（样子、声音、气味、味道、触感、念头）；线松了，心不靠在任何地方
    free({ s, now }) {
      sky(0.95); hills(250, L, R, 0.5); ground(252);
      const loose = ramp(s, 1.6, 4.6), cx = 200, cy = lerp(158, 148, ease(loose));
      for (let n = 0; n < 6; n++) {
        const t = (n / 6) * TAU - Math.PI / 2 + 0.52, x = 200 + Math.cos(t) * 122, y = 150 + Math.sin(t) * 72;
        if (loose < 0.99) { const ex = lerp(cx, x, loose * 0.8), ey = lerp(cy, y, loose * 0.8); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + ex) / 2, (y + ey) / 2 + loose * 30, ex, ey); ink(RED, (1 - loose) * 0.95, 1.3); }
        dim(lerp(1, 0.62, loose), () => {
          if (n === 0) jar(x, y + 11, 21, 0.95);
          else if (n === 1) { ell(x - 9, y, 2.2, 2.2); fill(`rgba(${LAMP},0.9)`); for (let q = 0; q < 3; q++) { g.beginPath(); g.arc(x - 9, y, 6 + q * 5 + Math.sin(now * 3 + q) * 0.8, -0.85, 0.85); ink(LAMP, 0.95 - q * 0.2, 1.2); } }
          else if (n === 2) for (const d of [-4, 4]) { const pts = []; for (let q = 0; q <= 20; q += 2) pts.push([x + d + Math.sin(q * 0.42 + now * 1.3 + d) * 3, y + 10 - q]); path(pts); ink(LAMP, 0.9, 1.1); }
          else if (n === 3) { g.beginPath(); g.moveTo(x, y - 11); g.bezierCurveTo(x + 9, y + 1, x + 6, y + 9, x, y + 9); g.bezierCurveTo(x - 6, y + 9, x - 9, y + 1, x, y - 11); fill('#22345c'); ink(LAMP, 0.95, 1.2); }
          else if (n === 4) { path([[x - 11, y - 7], [x + 11, y - 7], [x + 8, y + 8], [x - 8, y + 8]]); g.closePath(); fill('#22304f'); ink(LAMP, 0.95, 1.2); for (let q = -2; q <= 2; q++) seg(x + q * 4, y - 6, x + q * 3, y + 7, LAMP, 0.35, 0.6); }
          else { dash([1.4, 2.8], () => ring(x, y, 9, LAMP, 0.95, 1.1)); ring(x - 12, y + 9, 2.6, LAMP, 0.8, 0.8); ring(x - 17, y + 15, 1.5, LAMP, 0.7, 0.8); }
        });
      }
      glow(cx, cy, 30 + loose * 34, 0.3 * loose);
      for (let n = 0; n < 3; n++) ring(cx, cy, 20 + n * 10 + Math.sin(now * 1.2 + n) * 1.2, GOLD, loose * (0.55 - n * 0.14), 0.9);
      buddha(cx, cy, now, 1, lerp(4.4, 5.6, loose));
    },
    // 恒河和河边的沙；退远了看，每一粒沙是一条恒河
    ganges({ s, half }) {
      sky(0.3);
      const z = lerp(1, 0.2, ease(ramp(s, 1.5, 6))), D = 300, W = 15, x0 = -(half + 12) / z, x1 = (half + 12) / z, step = 6 / z, N = Math.ceil(170 / (D * z));
      const gap = 7 * 2 ** Math.max(0, Math.ceil(Math.log2(8 / (7 * z)))), sz = Math.max(0.8, 1.5 * z);
      for (let j = -N; j <= N; j++) {
        const wy = (x) => j * D + Math.sin(x * 0.011 + j * 1.7) * 12 + Math.sin(x * 0.029 + j * 0.6) * 4 * cl(z * 3 - 0.4), top = [], bot = [];
        for (let x = Math.floor(x0 / step) * step; x <= x1 + step; x += step) { const y = wy(x); top.push([200 + x * z, 150 + (y - W) * z]); bot.push([200 + x * z, 150 + (y + W) * z]); }
        path([...top, ...bot.slice().reverse()]); g.closePath(); fill('#1c2d58'); path(top); ink(PALE, 0.8, Math.max(0.5, z * 1.2)); path(bot); ink(PALE, 0.8, Math.max(0.5, z * 1.2));
        if (z > 0.4) for (const e of [-0.5, 0, 0.5]) { path(top.map(([x, y]) => [x, y + (W + e * W) * z])); ink(PALE, 0.22, 0.6); }
        for (let x = Math.floor(x0 / gap) * gap; x <= x1; x += gap) { const q = SAND[((Math.round(x / 7) % 64) + 64) % 64]; for (const e of [-1, 1]) { g.fillStyle = `rgba(${GOLD},${0.55 + 0.4 * q[1]})`; g.fillRect(200 + (x + q[0] * 7) * z, 150 + (wy(x) + e * (W + 5 + q[e > 0 ? 1 : 0] * 26)) * z, sz, sz); } }
      }
    },
    // 讲四句偈的地方成了塔庙一样的圣地：金线的塔升起来，天神、人、阿修罗都来了
    shrine({ s, now }) {
      sky(1); hills(232, L, R, 0.6); ground(234);
      const up = ease(ramp(s, 0.8, 3.8)), come = ramp(s, 2.6, 6.4);
      glow(200, 196, 110 * up, 0.2 * up);
      g.save(); g.beginPath(); g.rect(L, 234 - 112 * up, R - L, 400); g.clip();
      g.beginPath(); g.rect(146, 218, 108, 16); fill(`rgba(${GOLD},0.08)`); ink(GOLD, 0.9, 1.2);
      g.beginPath(); g.arc(200, 218, 46, Math.PI, TAU); g.closePath(); fill(`rgba(${GOLD},0.07)`); ink(GOLD, 0.95, 1.4);
      for (let n = 1; n < 4; n++) { g.beginPath(); g.arc(200, 218, 46 - n * 9, Math.PI, TAU); ink(GOLD, 0.2, 0.6); }
      g.beginPath(); g.rect(190, 160, 20, 12); ink(GOLD, 0.9, 1.1); seg(200, 160, 200, 128, GOLD, 0.9, 1.4); for (let n = 0; n < 3; n++) { ell(200, 150 - n * 8, 13 - n * 3.4, 2.2); ink(GOLD, 0.9, 1); }
      for (let x = 130; x <= 270; x += 7) seg(x, 223, x, 234, GOLD, 0.55, 0.8); seg(128, 224, 272, 224, GOLD, 0.7, 0.9); seg(128, 229, 272, 229, GOLD, 0.5, 0.7);
      g.restore();
      verse(200, 190, 1, 20); light(200, 246, 3.6, LAMP, 1); seg(200, 240, 200, 212, GOLD, 0.3, 0.7);
      for (const [kind, u, v, d] of GUESTS) {
        const k = ease(ramp(come * 1.6, d * 0.6, d * 0.6 + 1)); if (k <= 0.01) continue;
        if (kind === 0) { const x = 60 + u * 280, y = lerp(-30, 88 + v * 44, k); light(x, y, 2.8, '236,240,255', k); ring(x, y, 6.5, LAMP, 0.4 * k, 0.7); }
        else { const left = kind === 1, tx = left ? 40 + u * 96 : 264 + u * 96, x = lerp(left ? tx - 200 : tx + 200, tx, k), y = 242 + v * 16; light(x, y, 2.7, left ? PALE : WARM, k); }
      }
    },
    // 忍辱仙人：王的怒气像刀一样的红线过来，到他那里就散了，他那边一点红也没有
    kali({ s, now }) {
      sky(0.8); hills(230, L, R, 0.6); ground(234);
      for (const [x, k] of [[322, 1.9], [366, 1.4], [450, 1.7], [-60, 1.6], [-180, 1.9], [560, 1.5]]) tree(x, 232, k, now);
      const A = [92, 204], S = [264, 210], calm = ramp(s, 2.4, 6);
      ell(S[0], 224, 22, 5); fill('#1b2748'); ink(PALE, 0.7, 1);
      for (let n = 0; n < 6; n++) {
        const t = (now * 0.4 + n / 6) % 1, e = (n % 3) - 1, x = lerp(A[0] + 16, S[0] - 14, t), y = lerp(A[1], S[1], t) + e * 15 * Math.sin(Math.PI * t), a = t < 0.8 ? Math.min(1, t * 6) : 0;
        seg(x - 15, y - 3 * e, x + 3, y, RED, a, 2.2); seg(x - 24, y - 4.5 * e, x - 15, y - 3 * e, RED, a * 0.5, 1.1);
        if (t >= 0.8) { const k = (t - 0.8) / 0.2; for (let q = 0; q < 6; q++) { const w = 2.2 + q * 0.5; ell(S[0] - 16 - Math.cos(w) * k * 16, S[1] + e * 5 + Math.sin(w) * k * 16, 1, 1); fill(`rgba(${RED},${0.8 * (1 - k)})`); } }
      }
      light(A[0], A[1], 5.6, RED, 1); ring(A[0], A[1], 11, RED, 0.6, 1); rage(A[0], A[1], 0.95);
      glow(S[0], S[1], 34 + calm * 26, 0.25 + 0.15 * calm);
      for (let n = 0; n < 3; n++) ring(S[0], S[1], 17 + n * 9 + Math.sin(now * 0.9 + n), GOLD, 0.3 + 0.28 * calm - n * 0.08, 0.9);
      dash([1.4, 3], () => ring(S[0], S[1], 10.5, GOLD, 0.85, 1));
      light(S[0], S[1], 4.8, GOLD, 1);
    },
    // 走进黑暗，什么也看不见；天亮了，太阳升起，看见各种各样的形色
    see({ now, p }) {
      const sun = ease(p.sun), dk = p.dark;
      sky(1 - sun * 0.7); dawn(sun * 0.85);
      if (sun > 0.01) { const sy = lerp(262, 150, sun); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.05; seg(318 + Math.cos(t) * 21, sy + Math.sin(t) * 21, 318 + Math.cos(t) * (n % 2 ? 29 : 37), sy + Math.sin(t) * (n % 2 ? 29 : 37), GOLD, 0.7 * sun, 1); } light(318, sy, 15, GOLD, sun); }
      hills(226, L, R, 0.8); ground(228); things(sun, now);
      if (dk > 0.01) { g.fillStyle = `rgba(3,5,12,${0.95 * dk})`; g.fillRect(L, -400, R - L, 1100); }
      const px = lerp(26, 196, Math.max(ease(dk), sun)), py = 246;
      if (dk > 0.3) for (let n = 0; n < 2; n++) { const t = (now * 0.4 + n / 2) % 1; dash([1.4, 3], () => ring(px, py, 8 + t * 16, PALE, dk * 0.45 * (1 - t), 0.8)); }
      light(px, py, 3.4, LAMP, 1);
    },
    // 从前侍奉过的佛，多得望不到头；后世拿着这部经的一个人，光比他们全部还大
    many({ s, now, half }) {
      sky(1); ground(146);
      const big = ease(ramp(s, 3.2, 6.8));
      dim(lerp(1, 0.5, big), () => {
        for (let r = 0; r < 9; r++) {
          const y = 151 + 74 * (r / 8) ** 1.5, gap = 22 + r * 7, a = ramp(s, 0.2 + (8 - r) * 0.22, 1.1 + (8 - r) * 0.22), q = seeded(100 + r), n0 = Math.ceil((half + 24) / gap);
          if (a > 0.01) for (let n = -n0; n <= n0; n++) { const x = 200 + (n + (r % 2) * 0.5) * gap + (q() - 0.5) * gap * 0.4; if (r > 6 && Math.abs(x - 200) < 20) continue; light(x, y + (q() - 0.5) * 3, 1.3 + r * 0.3, GOLD, a * (0.62 + r * 0.045)); }
        }
      });
      glow(200, 244, 30 + big * 330, 0.5 * big);
      for (let n = 0; n < 4; n++) { const t = (now * 0.15 + n / 4) % 1; ring(200, 244, 14 + t * (30 + big * 330), GOLD, big * 0.65 * (1 - t), 1.2); }
      g.beginPath(); g.roundRect(183, 229, 34, 7, 1.5); fill('#2a3350'); ink(GOLD, 0.95, 1); for (let n = 0; n < 2; n++) for (let x = 187; x < 214; x += 4) seg(x, 231.2 + n * 2.6, x + 2.4, 231.2 + n * 2.6, GOLD, 0.8, 0.7); // 抄下来的经（一片贝叶）
      light(200, 247, 3.8, LAMP, 1);
    },
    // 燃灯如来对年轻人预言；递过去的那一圈里面什么也没有
    dipa({ s, now }) {
      sky(1); hills(234, L, R, 0.6); ground(236);
      const D = [112, 205], Y = [284, 226], fut = ease(ramp(s, 3, 6.4)), ang = Math.atan2(Y[1] - D[1], Y[0] - D[0]);
      seat(D[0], 220);
      for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, r1 = 21 + 8 * Math.abs(Math.sin(now * 2.3 + n * 1.9)); seg(D[0] + Math.cos(t) * 15, D[1] + Math.sin(t) * 15, D[0] + Math.cos(t) * r1, D[1] + Math.sin(t) * r1, GOLD, 0.8, 1); }
      for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(D[0], D[1], 26 + t * 140, ang - 0.3, ang + 0.3); ink(GOLD, 0.7 * Math.sin(Math.PI * t), 1.1); }
      { const t = (now * 0.17) % 1; dash([1.5, 3], () => ring(lerp(D[0] + 24, Y[0] - 10, t), lerp(D[1], Y[1], t) - Math.sin(Math.PI * t) * 26, 7, LAMP, 0.9 * Math.sin(Math.PI * t), 1)); }
      glow(Y[0], Y[1], 20 + fut * 40, 0.3 * fut);
      for (let n = 0; n < 2; n++) ring(Y[0], Y[1], 10 + n * 7 + Math.sin(now * 1.3 + n), GOLD, fut * (0.65 - n * 0.25), 0.9);
      light(Y[0], Y[1], lerp(2.8, 4.6, fut), GOLD, 1);
      buddha(D[0], D[1], now, 1, 6.4);
    },
    // 五种眼：一圈比一圈看得远，圈里的东西亮起来
    eyes({ s, now }) {
      sky(0.85); hills(238, L, R, 0.5); ground(240);
      let reach = 0;
      [30, 60, 98, 146, 520].forEach((r, n) => { const k = ease(ramp(s, 0.3 + n * 1.2, 1.5 + n * 1.2)); if (k <= 0.01) return; reach = Math.max(reach, r * k); ring(200, 174, r * k, GOLD, (0.85 - n * 0.1) * (n === 4 ? 1 - k * 0.5 : 1), 1.4 - n * 0.12); ring(200, 174, r * k - 3, GOLD, 0.25, 0.6); });
      glow(200, 174, reach, 0.14);
      for (const [x, y] of SEEN) { if (Math.abs(x - 200) < 34 && Math.abs(y - 180) < 30) continue; if (Math.hypot(x - 200, y - 174) < reach) light(x, y, 1.7, LAMP, 0.95); else ring(x, y, 1.7, PALE, 0.4, 0.7); }
      seat(200, 188); buddha(200, 175, now, 1, 5.2);
    },
    // 心念像一条流；去找过去的、未来的、现在的，圈里都是空的
    minds({ s, now }) {
      sky(0.9);
      const fy = (x) => 172 + Math.sin(x * 0.016 + 1) * 13, RINGS = [92, 308, 200].map((x, n) => [x, ease(ramp(s, 1.2 + n * 1.9, 2.6 + n * 1.9))]);
      const hid = (x) => RINGS.reduce((a, [rx, k]) => a * (Math.abs(x - rx) < 31 ? 1 - k : 1), 1);
      for (let m = -1; m <= 1; m++) for (let x = L; x < R; x += 8) { const a = hid(x + 4); if (a > 0.02) seg(x, fy(x) + m * 8, x + 8, fy(x + 8) + m * 8, PALE, 0.42 * a, 0.8); }
      for (const [u, v, sp] of FLOW) { const x = L + ((u * 1240 + now * (24 + sp * 22)) % 1240); light(x, fy(x) + (v - 0.5) * 24, 1.4 + sp, PALE, 0.9 * hid(x)); }
      for (const [x, k] of RINGS) if (k > 0.01) { const y = lerp(64, fy(x), k); seg(200, 56, x, y - 32, GOLD, 0.25 * k, 0.7); ell(x, y, 31, 31); fill(`rgba(9,14,30,${0.55 * k})`); ring(x, y, 32, GOLD, k, 1.5); dash([1.4, 3], () => ring(x, y, 26, GOLD, 0.6 * k, 0.9)); }
      buddha(200, 46, now, 1, 4.6);
    },
    // 凭形色、循着声音去找：人都围过去了，那两样散了；中间没有样子的光没有人看
    seek({ s, now }) {
      sky(0.9); hills(238, L, R, 0.6); ground(240);
      const go = ramp(s, 0.4, 3.2), gone = ramp(s, 3.4, 6.6), F = [86, 140], V = [314, 140];
      glow(200, 150, 84, 0.1 + 0.3 * gone);
      dim(1 - gone * 0.8, () => dash(gone > 0.4 ? [1.4, 3.4] : [], () => {
        ring(F[0], F[1], 11, '255,226,158', 1, 2); ring(F[0], F[1], 17, GOLD, 0.8, 1);
        for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.03; g.beginPath(); g.moveTo(F[0] + Math.cos(t - 0.16) * 20, F[1] + Math.sin(t - 0.16) * 20); g.quadraticCurveTo(F[0] + Math.cos(t) * 38, F[1] + Math.sin(t) * 38, F[0] + Math.cos(t + 0.16) * 20, F[1] + Math.sin(t + 0.16) * 20); ink(n % 2 ? LAMP : GOLD, 0.9, 1); }
        ring(F[0], F[1], 36, LAMP, 0.7, 1); for (let n = 0; n < 32; n++) { const t = (n / 32) * TAU; ell(F[0] + Math.cos(t) * 41, F[1] + Math.sin(t) * 41, 1.2, 1.2); fill(`rgba(${GOLD},0.9)`); }
      }));
      dim(1 - gone * 0.85, () => { ell(V[0], V[1], 2.6, 2.6); fill(`rgba(${LAMP},0.9)`); for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; ring(V[0], V[1], 6 + t * 40, LAMP, 0.85 * (1 - t), 1.3); } });
      motes(F[0], F[1] + 10, 30, 60, gone, now, GOLD, 12); motes(V[0], V[1] + 10, 30, 60, gone, now, LAMP, 12);
      for (let n = 0; n < 18; n++) { const left = n % 2 === 0, m = n >> 1, k = ease(ramp(go * 1.5, m * 0.05, m * 0.05 + 1)), tx = (left ? 44 : 272) + (m % 5) * 21 + (m > 4 ? 10 : 0), ty = 208 + (m > 4 ? 13 : 0) + (m % 2) * 4; light(lerp(72 + n * 15, tx, k), lerp(250 + (n % 3) * 5, ty, k), 2.6, PALE, 0.95); }
    },
    // 不从哪里来，也不往哪里去：来去的脚印淡了，光一直在那里
    still({ s, now }) {
      sky(1); hills(232, L, R, 0.6); ground(236);
      const tr = ramp(s, 0.2, 1.1) * (1 - ramp(s, 2.6, 5.2)), calm = ramp(s, 2.6, 6);
      for (let x = L + ((now * 12) % 28), n = 0; x < R; x += 14, n++) { if (Math.abs(x - 200) < 30) continue; ell(x, 246 + (n % 2) * 6, 3, 1.4); fill(`rgba(${PALE},${0.7 * tr + 0.04})`); }
      for (let n = 0; n < 5; n++) { ell(200, 231, 40 + n * 26, 5 + n * 3.4); ink(GOLD, calm * (0.5 - n * 0.09), 0.8); }
      glow(200, 209, 40 + calm * 50, 0.2 * calm);
      seat(200, 222); buddha(200, 209, now, 1, 5.2);
    },
    // 世界磨成微尘：一整团散成点，原来那一圈只剩虚线
    dust({ s, now }) {
      sky(1);
      const w = 1 - ramp(s, 1.1, 2.8), a = ramp(s, 0.9, 1.5);
      if (w > 0.01) dim(w, () => { ell(200, 150, 70, 70); fill('#16234a'); ring(200, 150, 70, PALE, 0.95, 1.6); for (const n of [-0.66, -0.33, 0, 0.33, 0.66]) { ell(200, 150 + n * 70, 70 * Math.sqrt(1 - n * n), 7 * Math.sqrt(1 - n * n), 0, 0, Math.PI); ink(PALE, 0.4, 0.7); ell(200, 150, 70 * Math.abs(n) + 1, 70, 0, 0, TAU); ink(PALE, 0.22, 0.6); } });
      dash([1.6, 3.6], () => ring(200, 150, 70, GOLD, 0.6 * (1 - w), 1.1));
      for (const [x, y, ex, ey, q] of GRAINS) { const k = ease(ramp(s, 1.1 + q * 1.2, 3.6 + q * 2.2)); g.fillStyle = `rgba(${q > 0.7 ? GOLD : LAMP},${a * (0.62 + 0.36 * Math.sin(now * 2 + q * 40))})`; const d = 1.3 + k * 0.9; g.fillRect(lerp(200 + x, ex, k), lerp(150 + y, ey, k), d, d); }
    },
    // 最后一首偈：九样东西，都是一会儿有、一会儿没有
    like({ s, now, B }) {
      sky(0.95); hills(230, L, R, 0.5); ground(232);
      const a = ramp(s, 0.2, 1);
      dim(a, () => at(200, 232, 0, () => { g.scale(1.32, 1.32); g.translate(-200, -232); LIKE[B.k]((off) => a * (0.06 + 0.94 * Math.sin(Math.PI * ((now * 0.19 + off) % 1)) ** 0.6), now); }));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
