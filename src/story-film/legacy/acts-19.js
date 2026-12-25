// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 19 章故事版的画面：十二个门徒、推喇奴的讲堂、七兄弟、烧书、银匠底米丢、戏园里的两个小时。
// 光色照第 1、15–18 章。这一章另加：以拉都 浅青 ERASTUS，七兄弟 淡紫（祭司家），银匠 银灰 SMITH，该犹 / 亚里达古 暖白，书记官 浅绿 CLERK。
// 亚底米不画像：只画她的大庙和银匠做的小银龛（空的龛）。邪灵只画一团没有边的暗红烟。戏园里的人按乱数散在石阶上，不排队。
// ephesus(K, A)：shrine 小银龛、bigTemple 多排柱的大庙、theatre 依山的石头剧场、seats 剧场里散开的座位、scrolls 一堆书卷、dark 暗烟
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, PAUL, PHAR, RND, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { PLACE, WARM, roadProps } from './acts-15.js';
import { corinth } from './acts-18.js';

export const ERASTUS = '150,214,226', CLERK = '176,236,190', SMITH = '206,212,226', SILVER = '232,238,250';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('他遇见几个门徒', 'meet', 7.5),
  b('连有圣灵都没听说过', 'ask', 7),
  b('是约翰的洗', 'john', 7),
  b('要信那在他以后来的那一位', 'after', 7),
  b('圣灵就降到他们身上', 'spirit', 8.5),
  b('一共大约十二个人', 'ask', 6.5, { lit: 1 }),
  b('一连三个月', 'three', 8),
  b('推喇奴的讲堂', 'hall', 7.5),
  b('这样持续了两年', 'asia', 8),
  b('贴身用过的手巾', 'cloth', 8),
  b('我奉保罗所宣讲的耶稣命令你们出来', 'seven', 7),
  b('你们又是谁', 'seven', 6.5, { back: 1 }),
  b('赤着身子、带着伤', 'flee', 7),
  b('主耶稣的名就被尊为大', 'known', 7.5),
  b('当着众人烧掉', 'burn', 8.5),
  b('大有能力地传开', 'grow', 7.5),
  b('也必须去看看罗马', 'plan', 8),
  b('提摩太和以拉都', 'sent', 7),
  b('做亚底米银龛的', 'smith', 7.5),
  b('召集起来', 'called', 7.5),
  b('大女神亚底米的庙', 'temple', 7.5),
  b('怒气填胸', 'rage', 6.5),
  b('一齐冲进了剧场', 'rush', 7.5),
  b('门徒却不让他去', 'held', 7),
  b('聚集的人乱成一团', 'crowd', 7),
  b('喊了大约两个小时', 'hours', 8.5),
  b('让群众安静了下来', 'quiet', 8),
  b('没有抢劫庙宇', 'safe', 7),
  b('有开庭的日子', 'lawful', 7),
  b('被控告闹事的危险', 'danger', 7),
  b('叫聚集的人散了', 'home', 8),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), ask: { lit: 0 }, seven: { back: 0 } };
const TWELVE = [[120, 222], [146, 236], [170, 250], [104, 242], [132, 256], [84, 228], [262, 224], [286, 238], [246, 246], [310, 226], [326, 246], [276, 258]];
const BENCH = [[24, 160], [66, 158], [132, 160], [158, 173], [244, 172], [268, 159], [334, 160], [378, 158], [40, 174], [92, 172], [316, 174], [358, 172], [-60, 160], [-100, 173], [454, 160], [506, 173]];
const YARD = scatter(30, -40, 440, 212, 264, 191, 20), STREET = scatter(44, -140, 540, 214, 264, 193, 19), LAND = scatter(90, 40, 780, 10, 280, 195, 26);
/** 戏园的座位：角度、排数都打散 */
const SEATS = Array.from({ length: 118 }, (_, n) => { const [a, c, d] = RND[(n * 7 + 3) % RND.length], u = (n * 0.6180339 + a * 0.05) % 1, v = (n * 0.7548777 + c * 0.1) % 1; return [Math.PI * (1.04 + 0.92 * u), 0.3 + 6.4 * v, d]; });
const tier = (a, v) => [200 + Math.cos(a) * (92 + v * 33), 218 + Math.sin(a) * (22 + v * 19)];

export function ephesus(K, A) {
  const { g, at, ell, fill, ink, path, seg } = K, { H, box, day, far, ground, haze, quad, shape } = A;
  /** 银匠做的小银龛：三级台、两根柱、三角顶，里面空着 */
  const shrine = (x, y, k = 1, a = 1) => A.fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -20, 30, 30, 0.4, SILVER); box(-17, -4, 34, 4, '#7c88a8', SILVER, 1, 1); box(-14, -8, 28, 4, '#8c98b8', SILVER, 1, 1); box(-9, -30, 18, 22, '#141c36', SILVER, 0.7, 0.8); for (const e of [-13, 8]) box(e, -30, 5, 22, '#a4b0cc', SILVER, 1, 1); quad([[-17, -30], [0, -43], [17, -30]], '#98a4c2', SILVER, 1, 1.2); ell(0, -34.4, 1.8, 1.8); fill(`rgba(${SILVER},1)`); }));
  /** 亚底米的大庙：高台阶、前后两排八根大柱、三角顶。lit 亮多少 */
  const bigTemple = (x, y, k = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 200, 100, 0.6 * lit, SILVER); for (let n = 0; n < 5; n++) box(-150 + n * 5, -5 - n * 5, 300 - n * 10, 5.4, '#4a567e', STONE, 1, 1); box(-122, -92, 244, 67, '#0d142a'); for (let n = 0; n < 9; n++) { const u = -112 + n * 28; box(u - 4, -90, 8, 65, '#2b3659', STONE, 0.5, 0.9); } box(-16, -74, 32, 49, `rgba(255,214,150,${0.12 + 0.5 * lit})`, STONE, 0.6, 1); for (let n = 0; n < 8; n++) { const u = -126 + n * 36; quad([[u - 7, -25], [u - 5.4, -90], [u + 5.4, -90], [u + 7, -25]], '#66739c', STONE, 1, 1.2); for (const e of [-2.4, 0, 2.4]) seg(u + e, -30, u + e * 0.8, -88, STONE, 0.4, 0.7); box(u - 9, -30, 18, 5, '#76839e', STONE, 1, 1); box(u - 9, -95, 18, 5, '#76839e', STONE, 1, 1); } box(-140, -106, 280, 11, '#5a668e', STONE, 1, 1.3); quad([[-146, -106], [0, -146], [146, -106]], '#46527a', STONE, 1, 1.6); path([[-118, -110], [0, -141], [118, -110], [-118, -110]]); ink(STONE, 0.6, 1); });
  /** 依着山的石头剧场：一圈圈半圆石阶，几道上下的台阶，前面一块平地 */
  const theatre = (now, d = 0.5) => { day(d); far(80, 0.6); shape([[L, 176], [-160, 120, -80, 88], [60, 40, 200, 40], [340, 40, 480, 88], [560, 120, R, 176], [R, 300], [L, 300]]); g.closePath(); fill('#1c2644'); ink(STONE, 0.6, 1.2); for (let v = 7; v >= 0; v--) { g.beginPath(); g.ellipse(200, 218, 92 + v * 33, 22 + v * 19, 0, Math.PI, TAU); g.closePath(); fill(v % 2 ? '#2a3558' : '#313d63'); ink(STONE, 0.75, 1.1); } for (const a of [1.12, 1.27, 1.42, 1.58, 1.73, 1.88]) for (let v = 0; v < 7; v += 0.5) { const [x, y] = tier(Math.PI * a, v); seg(x - 5, y, x + 5, y, STONE, 0.7, 1); } g.fillStyle = '#26304f'; g.fillRect(L * 2, 218, 2500, 500); seg(L, 218, R, 218, STONE, 0.9, 1.4); g.beginPath(); g.ellipse(200, 218, 92, 22, 0, Math.PI, TAU); g.closePath(); fill('#26304f'); };
  const seats = (f) => SEATS.forEach(([a, v, d], n) => { const [x, y] = tier(a, v); f(x + (d - 0.5) * 16, Math.min(212, y + (((n * 0.37) % 1) - 0.5) * 15), n, d); });
  /** 一堆书卷 */
  const scrolls = (x, y, k, n) => at(x, y, 0, () => { g.scale(k, k); for (let m = 0; m < n; m++) { const row = m < 6 ? 0 : m < 11 ? 1 : m < 15 ? 2 : 3, i = m - [0, 6, 11, 15][row], w = [6, 5, 4, 3][row]; H.letter((i - (w - 1) / 2) * 24 + (row % 2) * 3, -6 - row * 11, 30, (RND[m][0] - 0.5) * 0.6, 0.95); } });
  /** 没有边的暗烟 */
  const dark = (x, y, k, now) => { if (k <= 0.01) return; for (let n = 0; n < 7; n++) { const a = n * 0.9 + now * 0.5; haze(x + Math.cos(a) * 14 * k, y + Math.sin(a * 1.3) * 10 * k, 34 * k, 28 * k, 0.9, '70,16,30'); } haze(x, y, 20 * k, 18 * k, 0.9, '20,6,16'); };
  const town = (now, d = 0.5) => { day(d); far(140, 0.7); ground(148, '#1c2541'); H.colony(206, 186, 1, 0.7); for (const [x, y, w] of [[-20, 186, 84], [-110, 184, 96], [-210, 187, 90], [-310, 185, 96], [410, 186, 84], [500, 184, 96], [600, 187, 90], [700, 185, 96]]) H.tileHouse(x, y, w, 50, 0.7); A.paving(188, '#232b48'); };
  return { bigTemple, dark, scrolls, seats, shrine, theatre, town };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { H, along, atlas, box, breath, cloth, curve, day, far, flat, ground, haze, lamp, mat, merchant, mobTorch, olive, one, paul, paving, prints, quad, road, room, ruler, say, scroll, seaDay, shape, spot, syn, tongue, wall, warm } = A;
  const E = ephesus(K, A), C = corinth(K, A), hot = '248,160,110';
  const jordan = (now) => { sky(1); far(150, 0.8); ground(156, '#18213d'); shape([[150, 158], [176, 186, 140, 214], [110, 250, 130, 300], [290, 300], [276, 250, 300, 218], [320, 186, 270, 158]]); g.closePath(); fill('#1c4a78'); ink('150,206,250', 0.9, 1.5); for (let n = 0; n < 11; n++) { const y = 168 + n * 11; path(Array.from({ length: 12 }, (_, i) => [166 + Math.sin(n) * 8 + i * 8, y + Math.sin(i * 1.2 + now * 1.6 + n) * 1.4])); ink('150,206,250', 0.45, 1); } for (const [x, y, z] of [[60, 206, 1.2], [370, 200, 1.2], [-60, 220, 1.3], [470, 214, 1.3], [590, 206, 1.2]]) olive(x, y, z, now); };
  const workshop = () => { g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 318, '#1d2748', 20); flat(198, '#262b46'); };
  const shelf = (x, y, w) => { box(x, y, w, 6, '#5a4430', WOOD, 1, 1.1); for (const e of [x + 8, x + w - 12]) seg(e, y + 6, e, y + 16, WOOD, 0.9, 2); };
  return {
    meet({ s, now }) {
      // 从内陆的山路下来，海边是以弗所；城外一小群人，光淡淡的
      const t = ramp(s, 0.2, 6), P = curve([420, 150], [330, 196], [300, 236], [206, 232]); day(0.45); K.water(0, 5, 0.05, 150); shape([[R * 2, 110], [420, 116, 330, 136], [250, 156, 150, 168], [40, 176, L * 2, 172], [L * 2, 320], [R * 2, 320]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.8, 1.3); H.colony(56, 186, 0.92, 0.7); road((q) => (q < 0.3 ? [lerp(R, 420, q / 0.3), 150] : P((q - 0.3) / 0.7)), 7, 16); for (const [x, y, k] of [[280, 170, 0.8], [356, 220, 1.2], [460, 200, 1.1], [560, 220, 1.3], [-60, 236, 1.2]]) olive(x, y, k, now); const [x, y] = P(t); prints(P, t, PAUL, 1, 0.05); paul(x, y - 8, now, 8); TWELVE.forEach(([u, v], n) => one(u * 0.62 + 24, 232 + (v - 236) * 0.8, LAMP, 4.8, 0.7, now + n)); haze(130, 236, 80, 30, 0.7 * ramp(s, 5, 7), PAUL);
    },
    ask({ s, now, p }) {
      // 院子里十二盏没有点着的灯；末了，十二盏都着了
      const l = p.lit; day(0.2); far(140, 0.7); wall(L, 96, 1240, 104, '#25304f', 16); box(L, 88, 1240, 9, '#4a5170', STONE, 1, 1.2); H.door(330, 200, 40, 64, { open: 0.3, glow: 0.3 }); for (const x of [40, -160, 500]) olive(x, 206, 1.7, now); flat(200, '#222b49'); haze(200, 236, 160 * l, 60 * l, 0.9 * l); TWELVE.forEach(([x, y], n) => { const f = l * ramp(s, n * 0.32, 0.6 + n * 0.32); warm(x, y, f, now + n, 5.6); lamp(x + 15, y + 8, now + n, f, 0.95); }); const q = 1 - l; paul(lerp(200, lerp(330, 200, ramp(s, 0.1, 1.8)), l > 0.01 ? 0 : 1), lerp(226, lerp(210, 226, ramp(s, 0.1, 1.8)), l > 0.01 ? 0 : 1), now, 9); if (l < 0.01 && s > 1.8) { const u = cl((s - 1.8) / 4.6) * 11.99, m = Math.floor(u), [x, y] = TWELVE[m]; if (s < 6.4) { haze(x + 24, y, 30, 24, 1); light(x + 24, y - 2, 3, GOLD, 1); } for (let n = 0; n <= m; n++) for (let e = 0; e < 4; e++) { const [a, c] = TWELVE[n], z = (now * 0.22 + e / 4) % 1; ell(a + 22 + Math.sin(z * 5 + n) * 3, c - 2 - z * 26, 1.8, 1.8); fill(`rgba(196,204,228,${0.75 * (1 - z)})`); } } for (const [x, y, d] of [[200, 226, Math.PI - 0.05], [200, 226, 0.05]]) say(x, y, d, now, PAUL, q * ramp(s, 1.6, 2.2) * (1 - ramp(s, 3, 4)), 74, 10, 0.6); for (const [x, y] of [[146, 236], [262, 224]]) say(x, y, x < 200 ? -0.15 : Math.PI, now, LAMP, q * ramp(s, 3.6, 4.6), 44, 9, 0.6);
    },
    john({ s, now }) {
      // 约旦河：河里一点光，人一个个下水又上岸
      const k = ramp(s, 0.2, 6.4); jordan(now); one(206, 206, '236,214,150', 7.6, 1, now); for (const r of [14, 24, 34]) ring(206, 214, r, '190,226,255', 0.7 - r * 0.014, 1.2); for (let n = 0; n < 12; n++) { const u = cl(k * 1.7 - n * 0.06), [a, c] = RND[n + 14], x = u < 0.5 ? lerp(30 + a * 80, 214 + (a - 0.5) * 30, u * 2) : lerp(214 + (a - 0.5) * 30, 310 + a * 70, u * 2 - 1), y = lerp(222 + c * 34, 232, 1 - Math.abs(u * 2 - 1)); one(x, y, LAMP, 5, 1, now + n); }
    },
    after({ s, now }) {
      // 从河边伸出一条路，路那头有一点金光走近；水边的光都转向它
      const k = ramp(s, 0.4, 5.6); jordan(now); const P = curve([R, 176], [560, 190], [430, 240], [330, 236]), [x, y] = P(k); road(P, 6, 18); haze(x, y - 8, 90, 60, 1); one(x, y - 10, GOLD, lerp(5, 11, k), 1, now); one(236, 222, '236,214,150', 7, lerp(1, 0.6, k), now); say(236, 222, 0, now, '236,214,150', 1, 90, 10, 0.4); [[60, 236], [84, 250], [40, 252], [108, 238], [96, 222], [24, 232], [66, 220]].forEach(([u, v], n) => warm(lerp(u, u + 10, k), v, ramp(k, 0.5, 1), now + n, 5));
    },
    spirit({ s, now }) {
      // 水池边：先受了洗，再有风和光点降下来，十二处火舌
      const w = ramp(s, 0.2, 2.6), k = ramp(s, 3, 7.4); day(0.3); far(140, 0.7); H.tileHouse(40, 196, 120, 68, 0.6); H.tileHouse(360, 196, 120, 68, 0.6); H.tileHouse(-120, 196, 110, 62, 0.6); H.tileHouse(520, 196, 110, 62, 0.6); flat(196, '#222b49'); shape([[60, 238], [64, 212, 200, 208], [336, 212, 340, 238], [336, 264, 200, 266], [64, 264, 60, 238]]); g.closePath(); fill('#1c4a78'); ink(STONE, 1, 3); for (let n = 0; n < 5; n++) { const y = 220 + n * 8; path(Array.from({ length: 24 }, (_, i) => [100 + (n % 2) * 6 + i * 8.6, y + Math.sin(i * 1.1 + now * 1.6 + n) * 1.2])); ink('150,206,250', 0.5, 1); } breath(now, k, 200, 196, { w: 170, n: 16 }); TWELVE.forEach(([x, y], n) => { const X = lerp(x < 200 ? x - 90 : x + 90, x, w), Y = lerp(y, 214 + (y - 222) * 1.05, w); warm(X, Y, k, now + n, 5.4); if (n % 2 === 0) tongue(X, Y, 0.9 * ramp(k, n * 0.05, n * 0.05 + 0.4), now); }); paul(200, 200, now, 8.4);
    },
    three({ s, now }) {
      // 会堂窗外，月亮圆了三回；听的人里，有的亮起来，有的转紫往外退
      const t = cl(s / 7) * 3, n = Math.min(2, Math.floor(t)), k = t / 3; syn(now, { read: lerp(0.4, 1, k) }); box(22, 52, 72, 72, '#0a1022', STONE, 1, 2.6); box(16, 124, 84, 7, '#6a718c', STONE, 1, 1.2); g.save(); g.beginPath(); g.rect(24, 54, 68, 68); g.clip(); { const u = t >= 3 ? 0.5 : t - n; K.moon(lerp(10, 106, u), 90 - Math.sin(Math.PI * u) * 14, 1, 1); } g.restore(); paul(172, 214, now, 8.4); for (const d of [0.4, Math.PI - 0.4]) say(172, 212, d, now, GOLD, 1, 100, 14, 0.5); BENCH.forEach(([x, y], m) => (m % 4 === 1 ? one(x, y - 2, PHAR, 4.8, 1, now + m) : warm(x, y - 2, m % 2 ? 0 : k, now + m, 4.7))); YARD.forEach(([x, y], m) => { if (Math.abs(x - 190) < 56 && y < 244) return; m % 5 === 1 ? one(x + 30 * k, y, PHAR, 4.8, 1, now) : warm(x, y, m % 2 ? k : 0, now + m, 4.7); });
    },
    hall({ s, now }) {
      // 讲堂：半圆的石凳，高窗；他带着一群人从门口进来坐下
      const k = ramp(s, 0.3, 5); room(now, { FY: 178 }); for (const x of [-220, -100, 20, 140, 260, 380, 500, 620]) { box(x - 8, 40, 16, 138, '#39425f', STONE, 0.9, 1.3); box(x - 13, 40, 26, 8, '#4a5170', STONE, 1, 1.1); } for (const x of [-160, 80, 200, 320, 560]) { box(x - 18, 62, 36, 46, 'rgba(255,220,150,0.75)', STONE, 1, 1.8); haze(x, 90, 50, 50, 0.5); } for (let v = 3; v >= 0; v--) { g.beginPath(); g.ellipse(200, 252, 104 + v * 30, 30 + v * 15, 0, Math.PI, TAU); g.closePath(); fill(v % 2 ? '#323d60' : '#3a466c'); ink(STONE, 0.85, 1.2); } g.beginPath(); g.ellipse(200, 252, 104, 30, 0, Math.PI, TAU); g.closePath(); fill('#262b46'); g.fillStyle = '#262b46'; g.fillRect(L * 2, 252, 2500, 200); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 31], t = Math.PI * (1.06 + 0.88 * ((n * 0.618) % 1)), v = 0.3 + 3 * ((n * 0.755 + a * 0.1) % 1), f = ramp(s, n * 0.12, 2 + n * 0.12), x = 200 + Math.cos(t) * (104 + v * 30), y = 250 + Math.sin(t) * (30 + v * 15); one(lerp(440, x, f), lerp(220, y + (c - 0.5) * 4, f), n % 4 === 1 ? WOMAN : WARM, 4.9, cl(f * 6), now + n); } paul(lerp(420, 200, k), 240, now, 9); for (const d of [-0.3, Math.PI + 0.3]) say(200, 238, d, now, PAUL, ramp(s, 4.8, 6), 84, 14, 0.6);
    },
    asia({ s, now }) {
      // 亚西亚地图：从以弗所一圈圈亮出去，内陆一处处点着
      const k = ramp(s, 0.4, 7.2), P = atlas({ lon: 28.2, lat: 38.2, z: 74 }), [ex, ey] = P(PLACE.eph); haze(ex, ey, 300 * k, 200 * k, 0.8 * k); LAND.forEach(([x, y], n) => { const d = Math.hypot(x - ex, y - ey); if (x < ex + 6 || x > ex + 330) return; const f = ramp(k * 400, d, d + 50); warm(x, y, f, now + n, lerp(2.4, 4.8, f)); }); for (const [lon, lat] of [[27.14, 38.42], [27.18, 39.12], [27.84, 38.92], [28.04, 38.49], [28.52, 38.35], [29.11, 37.84]]) { const q = P([lon, lat]), d = Math.hypot(q[0] - ex, q[1] - ey); spot(q, ramp(k * 400, d, d + 50), 1); } spot([ex, ey], 1, 1.9); paul(ex + 4, ey - 8, now, 7);
    },
    cloth({ s, now }) {
      // 他做工的地方晾着几块布；一块一块被拿走，盖到垫子旁，暗的光就亮了
      const k = ramp(s, 0.4, 3.6), q = ramp(s, 3.6, 7); room(now, { FY: 196, door: 200, open: 0.9 }); seg(16, 92, 150, 92, WOOD, 1, 3); for (const e of [20, 146]) seg(e, 92, e, 206, WOOD, 1, 3); for (const [x, c] of [[40, '#8c8672'], [118, '#6a4a3a']]) quad([[x - 14, 94], [x + 14, 94], [x + 12, 134], [x - 13, 132]], c, '244,232,204', 1, 1.2); fadeCloth(1 - ramp(s, 0.2, 0.8), 79); paul(80, 222, now, 8.4); for (const [x, y, n] of [[262, 224, 0], [356, 244, 1], [470, 226, 2], [-90, 236, 3]]) { mat(x, y + 10, 70); const f = ramp(q, n * 0.12, n * 0.12 + 0.5); E.dark(x + 6, y - 14 - f * 90, (1 - f) * 0.9, now + n); warm(x + 14, y + 2, f, now, lerp(4.4, 6.4, f)); haze(x, y, 50 * f, 30 * f, f); } const X = lerp(90, 240, k), Y = lerp(120, 232, k) - Math.sin(Math.PI * k) * 14; cloth(X, Y, 0.72, 0); one(X - 14, Y + 12 - 18 * k, LAMP, 5.4, 1, now); cloth(334, 252, 0.72 * ramp(s, 2.6, 3.4) + 0.001, 1);
      function fadeCloth(a, x) { A.fade(a, () => quad([[x - 14, 94], [x + 14, 94], [x + 12, 134], [x - 13, 132]], '#8c8672', '244,232,204', 1, 1.2)); }
    },
    seven({ s, now, p }) {
      // 屋里：七点光围着一点被暗烟罩住的光念；烟胀起来，把他们的话全顶回去
      const r = p.back; room(now, { FY: 196, door: 60, open: 0.2 }); lamp(330, 112, now, 1 - 0.7 * r, 1); box(306, 118, 48, 5, '#5a4430', WOOD, 1, 1); mat(262, 250, 130); E.dark(262, 214, lerp(0.8, 1.9, r), now); one(262, 224, LAMP, 6, 0.55, now); const shake = r * Math.sin(now * 14) * 1.2; [[146, 214], [122, 230], [150, 244], [98, 218], [92, 246], [128, 258], [70, 234]].forEach(([x, y], n) => { one(x - 26 * r + shake, y, PHAR, 6.2, 1, now + n); if (n < 4) say(x + 4, y, 0, now + n, GOLD, (1 - r) * ramp(s, 0.3 + n * 0.4, 1 + n * 0.4), 86, 10, 0.4); }); for (const d of [-0.3, 0, 0.3]) say(236, 218, Math.PI + d, now, '236,70,80', r * ramp(s, 0.5, 1.6), 130, 12, 0.4);
    },
    flee({ s, now }) {
      // 门撞开，七点光带着伤往街上逃，外衣丢在门口
      const k = ramp(s, 0.6, 5.6), f = ramp(s, 0.2, 0.9); day(0.3); far(140, 0.7); ground(148, '#1c2541'); H.tileHouse(96, 208, 170, 94, 0.3); H.door(120, 208, 42, 66, { open: f, glow: 0 }); E.dark(120, 178, 1.3 * f, now); for (const [x, w] of [[300, 110], [430, 110], [560, 110], [-90, 110]]) H.tileHouse(x, 206, w, 60, 0.6); paving(208, '#232b48'); for (let n = 0; n < 7; n++) { const u = cl(k * 1.35 - n * 0.055), [a, c] = RND[n + 41]; if (u <= 0) continue; const x = lerp(124, 250 + n * 24 + a * 20, u), y = lerp(206, 220 + c * 38, cl(u * 2)) - Math.abs(Math.sin(now * 8 + n)) * 2 * (k < 1); one(x, y, PHAR, 5.8, lerp(1, 0.6, u), now); light(x + 3, y + 3, 1.8, FOE, 0.9); for (let m = 1; m < 4; m++) seg(x - m * 9 - 4, y + 5, x - m * 9, y + 5, STONE, 0.6 * (1 - k) + 0.1, 1); } [[150, 236, 0], [186, 248, 1], [116, 254, 3], [224, 260, 0]].forEach(([x, y, c], n) => A.fade(ramp(k, 0.1 + n * 0.14, 0.24 + n * 0.14), () => cloth(x, y, 0.72, c)));
    },
    known({ s, now }) {
      // 消息从那座屋子传遍全城；城上的金光越来越大
      const k = ramp(s, 0.3, 6.6); sky(1); far(120, 0.6); haze(200, 60, 320 * k, 130 * k, 1.1 * k); light(200, 56, 11 * k, GOLD, 1); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; seg(200 + Math.cos(t) * 24 * k, 56 + Math.sin(t) * 24 * k, 200 + Math.cos(t) * (40 + (n % 2) * 18) * k, 56 + Math.sin(t) * (40 + (n % 2) * 18) * k, GOLD, 0.6 * k, 1.4); } ground(140, '#161e39'); H.colony(200, 180, 0.94, 0.3 + 0.7 * k); for (const [x, y, w] of [[-10, 181, 84], [-100, 180, 96], [-200, 182, 90], [-300, 180, 96], [410, 181, 84], [500, 180, 96], [600, 182, 90], [700, 180, 96]]) H.tileHouse(x, y, w, 50, 0.2 + 0.7 * k); flat(182, '#1b2441'); STREET.concat(YARD).forEach(([x, y], n) => { const Y = 192 + (y - 212) * 1.2, d = Math.hypot(x - 80, (Y - 220) * 2); warm(x, Y, ramp(k * 640, d, d + 90), now + n, 4.6); });
    },
    burn({ s, now }) {
      // 书卷一卷卷丢进火里；旁边的银币越算越高
      const k = ramp(s, 0.2, 5), q = ramp(s, 3.6, 7.8); E.town(now, 0.14); haze(170, 196, 190, 110, 0.6 + 0.5 * k, '250,150,70'); E.scrolls(170, 244, 0.95, Math.max(4, Math.round(k * 18))); for (let n = 0; n < 5; n++) { const u = (s * 0.55 + n / 5) % 1; if (s < 5.4) at(lerp(n % 2 ? 30 : 320, 170, u), lerp(230, 200, u) - Math.sin(Math.PI * u) * 60, u * 5, () => H.letter(0, 0, 30, 0, 0.9)); } for (let n = 0; n < 11; n++) { const x = 170 + (n - 5) * 13, h = (54 - Math.abs(n - 5) * 7) * (0.35 + 0.65 * k) * (0.86 + 0.14 * Math.sin(now * 7 + n * 2)); H.flame(x, 238 - (n % 3) * 9, h, 9, now * 5 + n, n % 2 ? '250,150,70' : '255,206,110', 0.78); } for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 9], t = (now * 0.24 + c) % 1; ell(170 + (a - 0.5) * 120 + Math.sin(t * 6) * 8, lerp(196, 40, t), 1.5, 1.5); fill(`rgba(255,190,110,${(1 - t) * k})`); }
      STREET.forEach(([x, y], n) => { if (x > 62 && x < 372) return; warm(x, y, n % 3 ? 1 : 0, now + n, 5); }); [[86, 256], [60, 236], [40, 252]].forEach(([x, y], n) => warm(x, y, 1, now + n, 5.4)); for (let m = 0; m < 34; m++) { const col = m % 6, row = Math.floor(m / 6), f = ramp(q, m / 38, m / 38 + 0.06); if (f > 0) { const x = 290 + col * 13 + (row % 2) * 2, y = lerp(180, 256 - row * 5, f); ell(x, y, 6.4, 3); fill('#8a96b4'); ink(SILVER, 1, 1.1); } } haze(322, 244, 60 * q, 34 * q, 0.7 * q, SILVER);
    },
    grow({ s, now }) {
      // 一粒撒下去，满地都是：麦子从中间往两边长开，一直到城边
      const k = ramp(s, 0.2, 6.6); day(0.3 + 0.4 * k); far(140, 0.7); ground(150, '#1f2a46'); H.colony(200, 172, 0.6, 0.8); haze(200, 160, 300 * k, 80 * k, 0.8 * k); for (let r = 0; r < 4; r++) for (let n = 0; n < 52; n++) { const x = L + n * 24 + (r % 2) * 12 + RND[(n * 3 + r) % 90][0] * 8, y = 206 + r * 19, d = Math.abs(x - 200), f = ramp(k * 720, d + r * 14, d + r * 14 + 90); if (f > 0.04) H.wheat(x, y, (22 + r * 6) * f, now + n); else { ell(x, y, 1.6, 1.2); fill('rgba(210,180,130,0.6)'); } }
    },
    plan({ s, now }) {
      // 他心里的路：过海到马其顿、亚该亚，回到耶路撒冷，再往西，一直指到地图外面
      const k = ramp(s, 0.2, 5.4), q = ramp(s, 5.4, 7.6), P = atlas({ lon: 28.4, lat: 36, z: 25 }), W = [PLACE.eph, PLACE.troas, PLACE.phil, PLACE.thess, PLACE.berea, [22.9, 38.8], PLACE.corinth, [24.2, 36.6], [28, 35.4], [32, 33.6], PLACE.jeru].map(P), f = along(W); for (const [n, t] of [['eph', 0], ['phil', 0.24], ['thess', 0.32], ['corinth', 0.5], ['jeru', 0.98]]) spot(P(PLACE[n]), t ? ramp(k, t - 0.03, t + 0.02) : 1, 1); for (let n = 0; n < 70 * k; n++) { const [x, y] = f(n / 70); ell(x, y, 1.7, 1.5); fill(`rgba(${GOLD},0.95)`); } const [jx, jy] = P(PLACE.jeru), [rx, ry] = P([12.5, 41.9]), T = curve([jx, jy], [240, 270], [90, 250], [Math.max(30, rx), Math.max(70, ry)]); for (let n = 0; n < 60 * q; n++) { const [x, y] = T(n / 60); ell(x, y, 1.9, 1.6); fill('rgba(214,184,255,0.95)'); } haze(...T(1), 90 * q, 70 * q, 1.2 * q, '176,140,236'); if (q > 0.5) ruler(...T(1), 8, q); const [ex, ey] = P(PLACE.eph); paul(ex + 8, ey - 10, now, 7);
    },
    sent({ s, now }) {
      // 码头：两点光上船往北，他留在岸上
      const k = ramp(s, 1.6, 6.8), m = ramp(s, 0.2, 1.6); seaDay(now, { day: 0.5, y: 168 }); H.colony(330, 180, 0.9, 0.8); quad([[R * 2, 200], [250, 200], [226, 216], [226, 330], [R * 2, 330]], '#2c3654', STONE, 0.95, 1.4); for (let n = 0; n < 4; n++) for (let q = 6; q < 26; q++) seg(q * 40 + (n % 2) * 20, 204 + n * 16, q * 40 + (n % 2) * 20, 217 + n * 16, STONE, 0.26, 0.8); const X = lerp(180, 62, k), Y = lerp(208, 192, k), z = lerp(0.9, 0.58, k); merchant(X, Y, z, now, lerp(0.1, 1, k), -1); one(lerp(256, X - 6, m), lerp(212, Y - 14 * z, m), TIM, 6, 1, now); one(lerp(272, X + 9, m), lerp(218, Y - 13 * z, m), ERASTUS, 6, 1, now); paul(278, 222, now, 8.6); [[312, 226], [332, 240], [352, 222], [300, 246], [420, 232]].forEach(([x, y], n) => warm(x, y, 1, now + n, 5)); for (let n = 0; n < 13 * k; n++) { ell(216 - n * 11, 222 - n * 1.5, 1.8, 1.1); fill(`rgba(${GOLD},0.8)`); }
    },
    smith({ s, now }) {
      // 银匠铺：炉火、铁砧、小锤；架子上一座座小银龛，桌上的钱越堆越多
      const k = ramp(s, 0.4, 6.6), hit = s < 6.4 ? Math.abs(Math.sin(s * 4)) : 0.2; workshop(); H.brazier(50, 236, 1.05, now, 1); shelf(120, 104, 250); shelf(-240, 104, 200); shelf(440, 104, 250); for (let n = 0; n < 6; n++) E.shrine(144 + n * 40, 104, 0.92, ramp(k, n * 0.14, n * 0.14 + 0.16)); for (const x of [-220, -170, -120, -70, 470, 520, 570, 620]) E.shrine(x, 104, 0.92); box(128, 214, 60, 14, '#4a4f66', STONE, 1, 1.4); quad([[140, 228], [176, 228], [182, 252], [134, 252]], '#6a4c30', WOOD, 1, 1.4); E.shrine(156, 214, 0.8); at(196 + hit * 8, 188 - hit * 12, 0.7 + hit * 0.5, () => { box(-2.4, -4, 5, 32, '#6a4a30', '240,196,140', 1, 1); box(-10, -12, 21, 10, '#4a5170', STONE, 1, 1.2); }); if (hit > 0.02 && hit < 0.3) for (let n = 0; n < 6; n++) seg(172, 186, 172 + Math.cos(n) * 12, 186 + Math.sin(n) * 12, '255,226,170', 0.9, 1.2); one(214, 236, SMITH, 8.4, 1, now); H.table(320, 238, 96, 22); for (let m = 0; m < 26; m++) { const row = Math.floor(m / 7), f = ramp(k, m / 28, m / 28 + 0.05); if (f > 0) { ell(290 + (m % 7) * 10 + (row % 2) * 3, lerp(200, 235 - row * 4.4, f), 5.4, 2.6); fill('#a9803c'); ink(GOLD, 1, 1); } }
    },
    called({ s, now }) {
      // 工匠们从两边聚拢；他的话一出口，一个个银灰的光转红
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.8, 6.8); workshop(); H.brazier(200, 196, 1, now, lerp(0.5, 1.2, q)); shelf(20, 104, 120); shelf(262, 104, 120); shelf(-240, 104, 200); shelf(440, 104, 250); for (const x of [46, 80, 114, 288, 322, 356, -210, -150, -90, 470, 530, 590]) E.shrine(x, 104, 0.92); haze(200, 226, 180 * q, 70 * q, 0.7 * q, FOE); one(200, 226, SMITH, 9 , 1 - q * 0.6, now); one(200, 226, FOE, 9, q, now); for (const d of [0, Math.PI]) say(200, 226, d, now, hot, ramp(s, 2.6, 3.6), 130, 16, 0.6); STREET.forEach(([x, y], n) => { if (Math.abs(x - 200) < 34) return; const X = x + Math.sign(x - 200) * 180 * (1 - k), d = Math.abs(x - 200), f = ramp(q * 420, d, d + 80); one(X, y, SMITH, 5, 1 - f, now + n); one(X, y, FOE, 5.2, f, now + n); });
    },
    temple({ s, now }) {
      // 多排大柱的庙；他说的是怕它有一天没人来：灯暗下去，路上的人一个个走开
      const k = ramp(s, 2, 6.8); day(0.36); far(150, 0.7); ground(170, '#1d2643'); E.bigTemple(200, 206, 1.12, 1 - 0.95 * k); for (const [x, y, z] of [[-60, 206, 1.4], [450, 206, 1.4], [-160, 214, 1.5], [560, 214, 1.5]]) olive(x, y, z, now); flat(206, '#222b49'); STREET.forEach(([x, y], n) => { const f = ramp(k, (n % 10) * 0.07, (n % 10) * 0.07 + 0.36), e = x < 200 ? -1 : 1; one(lerp(200 + (x - 200) * 0.6, x + e * 90, f), y, LAMP, 4.8, 1 - f * 0.9, now + n); }); E.shrine(200, 262, 0.9); g.fillStyle = `rgba(8,12,28,${0.3 * k})`; g.fillRect(L, 60, R - L, 146);
    },
    rage({ s, now }) {
      // 街上：火把一支支举起来，喊声往四面冲
      const k = ramp(s, 0.2, 4.4); E.town(now, 0.1); haze(200, 226, 320 * k, 80 * k, 0.8 * k, FOE); mobTorch(STREET.map(([x, y], n) => [x, y, n]), now, 1, lerp(4, 5.4, k)); STREET.forEach(([x, y], n) => { if (n % 5 === 0) say(x, y, -Math.PI / 2 + ((n % 3) - 1) * 0.5, now + n, hot, k, 70, 9, 0.5); }); at(200, 212, 0, () => E.shrine(0, -8 * k, 1.1));
    },
    rush({ s, now }) {
      // 大路直通山边的戏园，人潮拥进去，当中拖着两点暖光
      const k = ramp(s, 0.2, 6.6); E.theatre(now, 0.4); const P = curve([420, 270], [330, 262], [280, 240], [210, 222]); [[0.0, WARM], [0.06, WARM]].forEach(([d, c], n) => { const [x, y] = P(cl(k - d)); one(x, y - 4 + n * 6, c, 7, 1, now); }); const T = STREET.length; STREET.forEach(([, y], n) => { const u = cl(k * 1.5 - (n / T) * 0.55 + 0.06), [a, v, d] = SEATS[(n * 5) % SEATS.length], [sx, sy] = tier(a, v), side = n % 2 ? 350 + (n % 7) * 26 : 50 - (n % 7) * 26, x = u < 0.5 ? lerp(side, 200 + (d - 0.5) * 120, u * 2) : lerp(200 + (d - 0.5) * 120, sx, u * 2 - 1), v2 = u < 0.5 ? lerp(y, 228 + d * 26, u * 2) : lerp(228 + d * 26, sy, u * 2 - 1); if (Math.hypot(x - P(k)[0], v2 - P(k)[1]) < 16) return; n % 6 === 1 && u < 0.6 ? mobTorch([[x, v2, 1], [x, v2 + 90, 1]].slice(0, 1), now, 1, 5) : one(x, v2, FOE, 5, 1, now + n); }); seg(L, 232, 100, 232, STONE, 0.3, 1);
    },
    held({ s, now }) {
      // 门口：他往外走，一圈光挡在前面；外头又有人送信来劝
      const k = ramp(s, 0.4, 3), q = ramp(s, 3, 6); room(now, { FY: 198, door: 300, open: 0.9 }); H.door(300, 198, 52, 84, { open: 1, glow: 0.5 }); haze(300, 160, 70, 60, 0.7, FOE); lamp(110, 112, now, 1, 1); box(86, 118, 48, 5, '#5a4430', WOOD, 1, 1); const X = lerp(110, 206, k) - 34 * q; paul(X, 226, now, 9.4); prints((e) => [lerp(110, 206, e), 240], k, PAUL, 1, 0.12); [[246, 214], [240, 232], [250, 248], [268, 222], [266, 240]].forEach(([x, y], n) => warm(lerp(x - 90 + n * 8, x, k), lerp(y + 6, y, k), 1, now + n, 6.2)); for (const y of [214, 238]) say(240, y, Math.PI, now + y, WARM, k, 40, 8, 0.6); [[340, 214], [362, 226]].forEach(([x, y]) => one(lerp(x + 90, x, q), y, '176,140,236', 6, 1, now)); if (q > 0.02) H.letter(lerp(420, 322, q), 206, 26, -0.2, 0.9);
    },
    crowd({ s, now }) {
      // 戏园：喊什么的都有，一处一个方向；多数光还是蓝白的，只在乱转
      const k = ramp(s, 0.2, 3); E.theatre(now, 0.4); E.seats((x, y, n, d) => { const j = Math.sin(now * 2.4 + n * 1.7) * 3 * k, m = (Math.floor((x + 90) / 74) + Math.floor(y / 58)) % 4, c = [hot, '120,170,255', '240,224,120', '196,140,250'][m], f = ramp(s, 0.4 + (n % 9) * 0.4, 1.6 + (n % 9) * 0.4), X = x + j + (d - 0.5) * 30 * f; one(X, y + Math.cos(now * 2 + n) * 2 * k, LAMP, 4, 1 - f, now + n); one(X, y + Math.cos(now * 2 + n) * 2 * k, c, 4.6, f, now + n); if (n % 9 === 0) say(x, y, d * TAU, now + n, [hot, '120,170,255', '240,224,120', '196,140,250'][(Math.floor((x + 90) / 74) + Math.floor(y / 58)) % 4], k, 60, 8, 0.5); }); [[70, 240], [100, 254], [140, 236], [262, 246], [300, 236], [340, 254], [30, 252], [380, 240], [-60, 244], [460, 246]].forEach(([x, y], n) => one(x + Math.sin(now * 2 + n) * 5 * k, y, n % 3 ? LAMP : FOE, 5, 1, now)); one(190, 240, WARM, 6.4, 1, now); one(212, 246, WARM, 6.4, 1, now);
    },
    hours({ s, now }) {
      // 一点光被推到前面，还没开口，整座戏园就喊成一片；日头从左走到右
      const k = ramp(s, 1.2, 3.4), t = ramp(s, 1, 8.2), X = lerp(40, 360, t), Y = 40 - Math.sin(Math.PI * t) * 14; E.theatre(now, 0.5); haze(X, Y, 80, 60, 1); light(X, Y, 9, '255,226,160', 1); for (let n = 0; n <= 12 * t; n++) { ell(40 + n * 26.7, 40 - Math.sin((Math.PI * n) / 12) * 14, 1.8, 1.8); fill('rgba(255,226,160,0.7)'); } E.seats((x, y, n) => { one(x, y - Math.abs(Math.sin(now * 5 + n * 0.1)) * 2.4 * k, FOE, 4.2, k, now); one(x, y, LAMP, 4, 1 - k, now); if (n % 9 === 0) say(x, y, Math.atan2(232 - y, 200 - x), now + n, hot, k, 60, 9, 0.35); }); haze(200, 170, 320 * k, 110 * k, 0.5 * k, FOE); one(lerp(120, 200, ramp(s, 0, 1.2)), 240, PHAR, 8, lerp(1, 0.6, k), now);
    },
    quiet({ s, now }) {
      // 书记官站到当中，一圈圈静下来，红的褪回蓝白
      const k = ramp(s, 0.6, 6.4); E.theatre(now, 0.5); haze(200, 236, 120 * k, 44 * k, 0.9 * k, CLERK); one(200, 238, CLERK, 10, 1, now); E.seats((x, y, n) => { const d = Math.hypot((x - 200) * 0.7, y - 232), f = ramp(k * 260, d, d + 50); one(x, y - (1 - f) * Math.abs(Math.sin(now * 5 + n)) * 2.4, FOE, 4.2, 1 - f, now); one(x, y, LAMP, 4.2, f, now + n); }); for (const d of [-0.5, Math.PI + 0.5, -Math.PI / 2]) say(200, 236, d, now, CLERK, 1 - ramp(s, 6, 7.6) * 0.6, 100, 12, 0.6); [[150, 246], [132, 238]].forEach(([x, y]) => one(x, y, WARM, 6, 1, now));
    },
    safe({ s, now }) {
      // 大庙的门关得好好的，银龛一座没少；那两点光干干净净站在外面
      const k = ramp(s, 0.4, 5); day(0.45); far(150, 0.7); ground(170, '#1d2643'); g.save(); g.translate(200, 0); g.scale(1.5, 1.5); g.translate(-200, -72); E.bigTemple(200, 206, 1, 1); H.door(200, 181, 30, 48, { open: 0, glow: 0.2 }); g.restore(); flat(202, '#222b49'); for (const [x, n] of [[70, 0], [110, 1], [290, 2], [330, 3], [-60, 4], [460, 5]]) { box(x - 18, 216, 36, 16, '#3a4566', STONE, 1, 1.2); E.shrine(x, 216, 0.9); haze(x, 200, 34, 30, 0.8 * ramp(k, n * 0.14, n * 0.14 + 0.2), SILVER); } haze(200, 240, 70 * k, 34 * k, k); one(186, 238, WARM, 7.4, 1, now); one(214, 242, WARM, 7.4, 1, now); [[96, 240], [120, 252], [70, 250], [142, 238], [276, 240], [300, 252], [326, 242], [350, 254], [40, 240], [-30, 246], [430, 246]].forEach(([x, y], n) => { const f = ramp(k, n * 0.06, n * 0.06 + 0.34), X = x + Math.sign(x - 200) * 26 * f; one(X, y, FOE, 5.4, 1 - f, now); one(X, y, LAMP, 5.2, f, now); });
    },
    lawful({ s, now }) {
      // 白天的审判台：椅子摆着，两边的人各站一边，各拿一卷，等着被叫到
      const k = ramp(s, 0.4, 4.4); C.bema(now, 0.7); const sun = lerp(110, 70, k); haze(60, sun, 80, 60, 1); light(60, sun, 8, '255,226,160', 1); one(lerp(20, 130, k), 226, SMITH, 7, 1, now); one(lerp(0, 108, k), 240, SMITH, 6, 1, now); one(lerp(-20, 86, k), 226, SMITH, 6, 1, now); warm(lerp(390, 270, k), 226, 1, now, 7); warm(lerp(410, 294, k), 240, 1, now, 6); warm(lerp(430, 316, k), 226, 1, now, 6); H.letter(lerp(20, 130, k) + 14, 244, 28, 0.1, 0.9); H.letter(lerp(390, 270, k) - 14, 244, 28, -0.1, 0.9); say(214, 138, Math.PI / 2 + 0.5, now, '206,176,250', ramp(s, 4, 5.4), 90, 12, 0.5); say(214, 138, Math.PI / 2 - 0.5, now, '206,176,250', ramp(s, 4, 5.4), 90, 12, 0.5);
    },
    danger({ s, now }) {
      // 城外的大路上，一队枪尖和火把正往城门来
      const k = ramp(s, 0.2, 6); day(0.14); far(140, 0.8); ground(148, '#18213d'); A.gate(76, 208, 1.3, 0.8); wall(L, 130, 400, 78, '#2b3554', 14); wall(166, 150, 30, 58, '#2b3554', 14); A.gate(76, 208, 1.3, 0.8); flat(208, '#1f2845'); road((q) => [lerp(90, R + 40, q), lerp(222, 240, q)], 26, 34); for (let n = 0; n < 11; n++) { const x = lerp(470, 200, k) + n * 25 + RND[n][0] * 8, y = 226 + (n % 3) * 9; A.spear(x + 9, y + 10, 0.72, 0.06); if (n % 4 === 1) A.torch(x - 9, y + 4, 0.9, now + n, 0.05); one(x, y, FOE, 5.6, 1, now + n); } ruler(lerp(448, 178, k), 228, 8); haze(110, 230, 60, 30, 0.6); [[96, 232], [118, 244], [74, 242], [54, 230], [36, 246]].forEach(([x, y], n) => one(x - 10 * k, y, LAMP, 5, lerp(1, 0.6, k), now + n));
    },
    home({ s, now }) {
      // 天晚了，戏园空下来，人往两边散
      const k = ramp(s, 0.3, 7); E.theatre(now, lerp(0.5, 0.06, k)); E.seats((x, y, n, d) => { const u = cl(k * 1.6 - (n % 30) * 0.02), e = x < 200 ? -1 : 1; const X = u < 0.5 ? lerp(x, 200 + e * (40 + d * 60), u * 2) : lerp(200 + e * (40 + d * 60), 200 + e * (240 + d * 330), u * 2 - 1), Y = u < 0.5 ? lerp(y, 232 + d * 26, u * 2) : 232 + d * 26; one(X, Y, LAMP, 4.2, 1 - 0.75 * ramp(u, 0.6, 1), now + n); }); one(200, 236, CLERK, 8, 1 - 0.5 * k, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
