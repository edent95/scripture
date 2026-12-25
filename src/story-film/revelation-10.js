// 《启示录》第 10 章，「讲成故事」的写法：一脚踏海一脚踏地的天使；七个雷说话，约翰正要写，天上叫他不可写；他走过去把小书卷要来，吃了下去；空着的那一行留在那里，他从下一行接着写。
// 那位天使只画光：云、虹、像太阳的一团亮、两道火柱，没有人形。布景在 patmos-stage.js，巨大的天使、自己排行的书卷写在这里。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ISLE, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = { ...PATMOS_FOLK, prophet: { ...FOLK.elder, top: '#7a5a8a', cloth: '#7a5a8a', shade: '#5d4369', sash: '#e6d3a0', hair: '#5a4a40', beard: '#5a4a40' }, boy: { ...FOLK.child, hair: '#5a3a2a', top: '#7fa06a', cloth: '#7fa06a', shade: '#617d4f', gown: 1 } };
const START = {
  isle: { cx: 260, cy: 190, z: 1.4, cloud: 0 },
  giant: { cx: 200, cy: 60, z: 0.62, come: 0, arm: 0, roar: 0 },
  roar: { cx: 200, cy: 60, z: 0.7, come: 1, arm: 0, roar: 0 },
  steam: { cx: 90, cy: 210, z: 1.2 },
  small: { cx: 200, cy: 140, z: 0.9, near: 0 },
  sealed: { cx: 120, cy: 130, z: 1.05 },
  seven: { cx: 200, cy: 150, z: 0.9, on: 0 },
  grab: { cx: 260, cy: 180, z: 1.5, up: 0, pen: 0 },
  send: { cx: 200, cy: 170, z: 1, boat: 0 },
  stop: { cx: 130, cy: 110, z: 1.4, drop: 0 },
  gap: { cx: 120, cy: 120, z: 1.3 },
  alone: { cx: 210, cy: 190, z: 1.6 },
  oath: { cx: 200, cy: 40, z: 0.8, come: 1, arm: 0, roar: 0 },
  made: { cx: 200, cy: 20, z: 0.9 },
  nomore: { cx: 200, cy: 230, z: 1.5, come: 1, arm: 1, roar: 0 },
  altar: { cx: 200, cy: 200, z: 1.3, souls: 1, robes: 1 },
  row: { cx: 120, cy: 170, z: 1, last: 0 },
  news: { cx: 200, cy: 170, z: 1.1 },
  call: { cx: 250, cy: 180, z: 1.3, a: 0, up: 0 },
  walk: { cx: 260, cy: 180, z: 1.1, x: 250 },
  foot: { cx: 140, cy: 150, z: 0.9, x: 330 },
  ask: { cx: 200, cy: 190, z: 1.3, give: 0 },
  hold: { cx: 200, cy: 150, z: 1.2, turn: 0 },
  sweet: { cx: 200, cy: 180, z: 1.7, eat: 0 },
  eat: { cx: 196, cy: 176, z: 2, eat: 0.2 },
  ache: { cx: 170, cy: 180, z: 1.6, bend: 0, down: 0 },
  shore: { cx: 150, cy: 190, z: 1.4 },
  peoples: { cx: 60, cy: 160, z: 1.2 },
  taste: { cx: 140, cy: 210, z: 2, wipe: 0 },
  next: { cx: 90, cy: 110, z: 1.5, w: 0 },
};
export const BEATS = chain(START, [
  ['约翰还没有把笔拿起来', 'isle', 7, { cx: 200, cy: 150, z: 0.95, cloud: 1 }],
  ['云里下来一位天使', 'giant', 9, { cx: 200, cy: 40, z: 0.56, come: 1 }],
  ['海水碰到那只脚', 'steam', 8, { cx: 120, cy: 190, z: 0.95 }],
  ['这么大的一位，手里拿的', 'small', 7, { cx: 200, cy: 140, z: 1.6, near: 1 }],
  ['约翰见过另一卷书', 'sealed', 8, { cx: 204, cy: 134, z: 1 }],
  ['天使放开嗓子喊了一声', 'roar', 7, { cx: 190, cy: -40, z: 0.95, come: 1, roar: 1 }],
  ['天边有回音', 'seven', 9, { cx: 200, cy: 140, z: 0.8, on: 1 }],
  ['约翰一把抓过笔', 'grab', 7, { cx: 260, cy: 190, z: 2, up: 1, pen: 1 }],
  ['这就是他的差事', 'send', 8, { cx: 210, cy: 170, z: 1.15, boat: 0.85 }],
  ['笔尖刚要碰到书卷', 'stop', 7, { cx: 96, cy: 116, z: 1.9 }],
  ['一滴墨挂在笔尖上', 'stop', 7, { cx: 64, cy: 112, z: 3, drop: 1 }],
  ['约翰把笔收了回来', 'gap', 7, { cx: 116, cy: 104, z: 1.7 }],
  ['七个雷说了什么，他没有写', 'alone', 9, { cx: 170, cy: 150, z: 0.85 }],
  ['天使向天举起右手', 'oath', 7, { cx: 200, cy: -30, z: 0.66, arm: 1 }],
  ['天是那一位创造的', 'made', 9, { cx: 200, cy: 190, z: 0.95 }],
  ['不再耽延了！', 'nomore', 7, { cx: 200, cy: 90, z: 0.62 }],
  ['约翰记得有人问过这件事', 'altar', 8, { cx: 200, cy: 190, z: 1.7 }],
  ['天使说，等到第七位', 'row', 8, { cx: 320, cy: 160, z: 1.25, last: 0.5 }],
  ['那是早就告诉过众先知的', 'news', 8, { cx: 200, cy: 180, z: 1.4 }],
  ['天上那个声音又对约翰说话', 'call', 7, { cx: 250, cy: 176, z: 1.6, a: 1, up: 1 }],
  ['去？从石板到水边', 'foot', 8, { cx: 180, cy: 140, z: 0.82 }],
  ['他去了。越走脸上越热', 'walk', 9, { cx: 170, cy: 180, z: 1.1, x: 128 }],
  ['他仰起脸，请天使', 'ask', 7, { cx: 196, cy: 180, z: 1.9 }],
  ['天使弯下身，把手停在他面前', 'ask', 7, { cx: 206, cy: 184, z: 2.1, give: 1 }],
  ['吃？约翰把书卷翻过来', 'hold', 8, { cx: 200, cy: 150, z: 1.4, turn: 1 }],
  ['它会叫你肚子发苦', 'sweet', 6, { cx: 200, cy: 180, z: 1.5 }],
  ['他撕下一条，放进嘴里', 'sweet', 5, { cx: 204, cy: 186, z: 2.5, eat: 0.2 }],
  ['他一口接一口', 'eat', 8, { cx: 200, cy: 190, z: 1.8, eat: 1 }],
  ['没过多久，他弯下腰', 'ache', 7, { cx: 186, cy: 200, z: 1.9, bend: 1 }],
  ['他慢慢蹲到地上', 'ache', 7, { cx: 180, cy: 210, z: 1.4, bend: 1, down: 1 }],
  ['约翰坐在水边', 'shore', 8, { cx: 150, cy: 180, z: 1.05 }],
  ['你必须再一次', 'peoples', 9, { cx: 260, cy: 170, z: 0.95 }],
  ['再一次。约翰咽了一口', 'taste', 7, { cx: 146, cy: 214, z: 2.5, wipe: 1 }],
  ['他捡起手杖，撑着站起来', 'next', 10, { cx: 110, cy: 122, z: 1.65, w: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S;
  const m1 = (x) => ((x % 1) + 1) % 1, john = (x, y, o) => person('johnold', x, y, { rim: 0.3, rimC: '255,244,214', ...o });
  /** 天上的底色、玻璃海和海面的反光（离宝座远的地方用） */
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y) => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, y, 3600, 1300, q); };
  const shine = (now, y0 = 250) => { for (let n = 0; n < 12; n++) { const x = -300 + RN[n + 4] * 1000; limb([[x, y0 + n * 9], [x + 50 + RN[n] * 90, y0 + n * 9]], 'rgba(255,255,255,.28)', 1.4); } };
  const mix = R.mix, stick = (x, y, h) => limb([[x, y], [x + 1, y - h]], '#7a5232', 3.2);
  const puff = (x, y, k, a, now, c = '255,250,240') => { for (const [u, w, r] of [[-60, 6, 34], [-24, -10, 42], [22, -4, 46], [62, 8, 32], [0, 14, 60]]) oval(x + u * k + Math.sin(now * 0.4 + u) * 2 * k, y + w * k, r * k * 1.3, r * k * 0.56, `rgba(${c},${a})`); };
  /** 一道火柱，底中点 (x, y)，往上 h */
  const flame = (x, y, w, h, now, a = 1) => fade(a, () => { for (let n = 0; n < 4; n++) glow(x, y - h * (0.1 + n * 0.28), w * 2.1, 0.42, '255,150,70'); for (const [q, c] of [[1, '#ee7a34'], [0.76, '#f8a64a'], [0.48, '#ffd98c'], [0.2, '#fff6da']]) { const L = [], N = []; for (let i = 0; i <= 42; i++) { const u = i / 42, j = u * 14, e = w * 0.5 * q * (1 + 0.1 * Math.sin(j * 1.1 - now * 5 + q * 6) * (1.2 - q * 0.4)) * (1 + 0.25 * Math.pow(1 - u, 8)); L.push([x - e, y - h * u]); N.push([x + e * (1 + 0.05 * Math.sin(j * 1.4 - now * 6)), y - h * u]); } poly([...L, ...N.reverse()], c); } });
  const steam = (x, y, w, now, a = 1) => { for (let n = 0; n < 16; n++) { const u = m1(now * 0.16 + n / 16), s = (RN[n] - 0.5) * 2; oval(x + s * w * (0.6 + u * 0.7), y - u * w * 1.1, w * (0.14 + u * 0.24), w * (0.1 + u * 0.16), `rgba(255,252,246,${0.6 * a * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.08))})`); } };
  /** 那位大有力量的天使：一脚海一脚地，云披着，虹在上，脸的地方像太阳 */
  const HEAD = [190, -150];
  const giant = (now, { come = 1, arm = 0, roar = 0 } = {}) => { const dy = (1 - come) * -420, [hx, hy] = [HEAD[0], HEAD[1] + dy]; glow(hx, hy, 330, 0.6, '255,240,200'); flame(76, 262 + dy, 54, 290, now); flame(306, 232 + dy, 54, 262, now + 2);
    for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(hx, hy + 14, 112 - n * 8, Math.PI * 1.02, Math.PI * 1.98); g.strokeStyle = ['rgba(226,92,84,.62)', 'rgba(240,168,82,.62)', 'rgba(244,222,120,.62)', 'rgba(104,188,132,.62)', 'rgba(110,140,214,.62)'][n]; g.lineWidth = 8.4; g.lineCap = 'butt'; g.stroke(); }
    if (roar > 0.02) for (let n = 0; n < 16; n++) { const u = m1(now * 0.32 + n / 16), t = n * 0.3927 + 0.2, r = 70 + u * 220; limb([[hx + Math.cos(t) * r, hy + 20 + Math.sin(t) * r * 0.8], [hx + Math.cos(t) * (r + 34), hy + 20 + Math.sin(t) * (r + 34) * 0.8]], `rgba(255,248,216,${0.75 * roar * Math.sin(Math.PI * u)})`, 5); }
    for (const [x, y, k, c] of [[190, -70, 1.25, '214,222,240'], [188, -20, 1.5, '232,236,246'], [196, 28, 1.3, '214,222,240'], [130, 4, 0.9, '244,246,250'], [256, -6, 0.95, '244,246,250'], [190, -92, 0.8, '250,250,252']]) puff(x, y + dy, k, 0.5, now + x, c);
    if (arm > 0.02) { const ex = lerp(130, 44, arm), ey = lerp(-40, -330, arm) + dy; for (const [w, a] of [[34, 0.2], [20, 0.4], [9, 0.9]]) limb([[140, -52 + dy], [lerp(136, 74, arm), lerp(-44, -150, arm) + dy], [ex, ey]], `rgba(255,248,224,${a})`, w); glow(ex, ey, 60, 0.9 * arm, '255,250,226'); }
    glow(hx, hy, 130, 0.9, '255,236,170'); oval(hx, hy, 42, 42, '#fff3c4'); oval(hx, hy, 34, 34, '#fffbe8'); glow(hx, hy, 60, 0.9, '255,255,246'); };
  /** 小书卷：展开着，(x, y) 中点 */
  const tiny = (x, y, k, rot = 0, left = 1) => put(x, y, k, () => { const w = lerp(8, 24, left); box(-w, -9, w * 2, 18, '#f7ecca'); for (let n = 0; n < 4; n++) if (left > 0.5) limb([[-w + 6, -5 + n * 3.4], [w - 6 - (n % 2) * 6, -5 + n * 3.4]], 'rgba(110,80,56,.45)', 0.9); for (const u of left > 0.5 ? [-w, w] : [-w]) { box(u - 3, -10.5, 6, 21, '#e2cc98', 2); limb([[u, -13], [u, 13]], '#8a5a34', 2); } if (left <= 0.98) { const e = w; poly([[e, -9], [e + 3, -5], [e - 1, -2], [e + 4, 2], [e, 5], [e + 2, 9], [e - 4, 9], [e - 4, -9]], '#f7ecca'); } }, rot);
  const sea = (v, now, time = 'day') => { S.sky(time, v, now, { sun: null, hills: null }); lens(v, 1, () => { S.ridge(196, 40, R.tone('#93a2b4', time), 0.007, 2); for (let k = 0; k < 5; k++) { const c = R.waters[time][k]; box(-1700, 206 + k * 14, 3800, 1300, c); S.sea(k, now, { base: 192, c }); } poly([[250, 214], [300, 206], [420, 200], [620, 190], [1900, 170], [1900, 262], [600, 250], [420, 244], [300, 240], [262, 230]], R.tone('#b9a880', time)); for (let n = 0; n < 12; n++) S.bush(372 + n * 60, 226 + (n % 3) * 6, 0.5, R.tone('#7f8a5a', time)); }); };
  const islet = (x, y) => { poly([[x - 26, y + 6], [x - 20, y - 4], [x - 6, y - 8], [x + 4, y - 14], [x + 16, y - 9], [x + 26, y + 6]], '#94795f'); poly([[x + 4, y - 14], [x + 16, y - 9], [x + 26, y + 6], [x + 8, y + 6]], '#7d6652'); john(x - 9, y - 4, { k: 0.1, rim: 0 }); };
  const colossus = ({ now, p }) => { const v = cam(p, now); sea(v, now); lens(v, 1, () => { giant(now, p); steam(76, 268, 44, now, cl(p.come * 3 - 2)); limb(Array.from({ length: 9 }, (_, n) => [30 + n * 12, 268 + Math.sin(n + now * 2) * 2]), 'rgba(255,255,255,.7)', 4); islet(188, 290); }); };
  /** 自己排行的书卷近景：rows 每行写了多少；pen [x, y] 笔尖在哪 */
  const sheet = (v, now, rows, pen, drop = 0) => { wash(['#a08a72', '#8a745e']); lens(v, 1, () => { for (let n = 0; n < 50; n++) oval(-500 + RN[n] * 1500, -260 + RN[n + 80] * 760, 10 + RN[n + 160] * 26, 3 + RN[n + 200] * 4, n % 2 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.07)'); box(-404, 44, 1130, 176, 'rgba(40,24,20,.28)', 4); box(-400, 36, 1120, 176, '#efe1bb'); for (const x of [-400, 720]) { box(x - 14, 26, 28, 196, '#d9c28e', 8); box(x - 5, 14, 10, 220, '#8a5a34', 4); } const row = (x0, y, w, s) => { let x = x0; for (let n = 0; x < x0 + w; n++) { const u = 5 + RN[(s + n * 3) % 500] * 13; limb([[x, y + Math.sin(n + s) * 1.2], [x + u * 0.4, y - 2.4 + RN[(s + n) % 500] * 3], [x + u, y + Math.cos(n * 2 + s) * 1.4]], 'rgba(74,48,38,.82)', 1.9); x += u + 5; } }; for (const x0 of [-380, -190]) for (let r = 0; r < 9; r++) row(x0, 58 + r * 16, 150, x0 + 400 + r * 17); rows.forEach((u, r) => { if (u > 0.02) row(20, 58 + r * 16, 190 * u, r * 23 + 5); }); glow(150, 110, 230, 0.4, '255,244,206');
    if (pen) { const [hx, hy] = pen; if (drop > 0.02) { oval(hx, hy + 2 + drop * 2, 1.6 + drop * 0.9, 1.6 + drop * 2, '#2a1c1a'); } limb([[hx, hy], [hx + 34, hy - 40]], '#b98d5a', 3.4); limb([[hx, hy], [hx + 4, hy - 5]], '#2a1c1a', 2.4); const sk = '#a8714a'; limb([[hx + 150, hy + 150], [hx + 62, hy + 40]], '#7fa06a', 40); limb([[hx + 66, hy + 44], [hx + 44, hy + 16]], sk, 19); oval(hx + 32, hy + 4, 18, 14, sk, 0.7); limb([[hx + 24, hy - 4], [hx + 13, hy - 13]], sk, 7); limb([[hx + 30, hy - 10], [hx + 17, hy - 19]], sk, 7); limb([[hx + 20, hy + 9], [hx + 9, hy - 6]], '#94603d', 7); limb([[hx + 78, hy + 74], [hx + 56, hy + 44]], '#e8cf9a', 4); } }); };
  /** 岛的海边，左边海里立着那只火柱一样的脚 */
  const beach = (v, now, { w = 90, x = 24 } = {}) => { R.isle(v, now, { time: 'day' }); lens(v, 1, () => { flame(x, 276, w, 620, now); steam(x, 284, w > 150 ? 64 : w * 0.8, now); g.save(); g.translate(x + 60, 262); g.scale(1, 0.2); glow(0, 0, 170, 0.6, '255,190,110'); g.restore(); }); };

  return {
    isle({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'day' }); lens(v, 0.7, () => { const y = lerp(-190, 30, p.cloud); glow(110, y, 190, 0.6 * p.cloud, '255,244,206'); puff(110, y - 30, 1.5, 0.5, now, '226,230,240'); puff(60, y, 1.3, 0.6, now + 2, '244,246,250'); puff(170, y + 6, 1.4, 0.7, now + 4); }); lens(v, 1, () => { john(ISLE.seat, 246, { face: p.cloud > 0.4 ? -1 : 1, sit: 1, seat: 18, nod: -0.05, lean: 0.02 }); R.desk(now, {}); limb([[296, 206], [306, 204]], '#c99a5a', 2.4); }); },
    giant: colossus, roar: colossus, oath: colossus, nomore: colossus,
    steam({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: null, hills: ['#a9b9c4', '#8fa6b0'], y: 150 }); lens(v, 1, () => { for (let k = 0; k < 5; k++) { const c = R.waters.day[k]; box(-1700, 176 + k * 15, 3800, 1300, c); S.sea(k, now, { base: 162, c, storm: 0.12 }); if (k === 2) { flame(60, 236, 150, 620, now); steam(60, 240, 130, now); } } for (let n = 0; n < 5; n++) { const u = m1(now * 0.2 + n / 5); limb(Array.from({ length: 9 }, (_, i) => [60 + (i - 4) * (22 + u * 20), 244 + u * 34 + Math.sin(i * 1.4 + now * 2) * 2]), `rgba(255,255,255,${0.7 * (1 - u)})`, 3); } put(268, 250, 1.6, () => { poly([[-30, 8], [-24, -5], [-6, -9], [4, -16], [18, -10], [30, 8]], '#b39a80'); poly([[4, -16], [18, -10], [30, 8], [10, 8]], '#94795f'); poly([[-30, 8], [-24, -1], [2, 1], [12, 8]], '#d3bd97'); john(-12, 0, { k: 0.13, rim: 0 }); }); }); },
    small({ now, p }) { const v = cam(p, now); wash(['#8fb4d4', '#e6dcc8', '#f6dca0']); lens(v, 0.5, () => { puff(60, 60, 1.6, 0.5, now); puff(350, 220, 1.7, 0.5, now + 2); }); lens(v, 1, () => { glow(200, 140, 240, 0.9, '255,244,206'); for (const [w, a] of [[66, 0.18], [44, 0.3], [24, 0.6]]) limb([[620, 420], [380, 260], [222, 158]], `rgba(255,250,230,${a})`, w); for (let n = 0; n < 4; n++) limb([[238, 164], [206 - n * 3, 172 + (n - 1.5) * 9]], 'rgba(255,252,238,.6)', 12); tiny(200, 138 + Math.sin(now) * 1.5, 1.3 + p.near * 0.4, -0.06); }); },
    sealed({ now, p }) { const v = cam(p, now); wash(['#4a2f66', '#a86a8a', '#f0bca8']); lens(v, 1, () => { glow(110, 130, 180, 0.6, '255,240,220'); glow(300, 130, 180, 0.8, '255,244,206'); R.book(104, 130, 1.45, { rot: -0.04 }); tiny(304, 130 + Math.sin(now) * 1.4, 2.1, 0.03); }); },
    seven({ now, p }) { const v = cam(p, now), t = m1(now * 0.13) * 7; wash(['#2c3450', '#5a5f7a', '#b8a08a']); lens(v, 0.8, () => { for (let n = 0; n < 7; n++) { const x = -70 + n * 90, y = 70 + (n % 2) * 26, d = Math.abs(t - n), on = p.on * Math.max(0, 1 - d * 1.3) + p.on * 0.15; puff(x, y, 0.72, 0.85, now + n, '52,56,84'); if (on > 0.05) { glow(x, y + 6, 92, 0.9 * on, '255,240,190'); limb([[x, y + 20], [x + 12, y + 50], [x - 2, y + 60], [x + 14, y + 104]], `rgba(255,252,226,${cl(on * 1.3)})`, 3.4); } puff(x + 10, y - 14, 0.5, 0.7, now + n, '82,86,118'); } }); lens(v, 1, () => { for (let k = 0; k < 4; k++) { const c = R.waters.dusk[k + 1]; box(-1700, 216 + k * 14, 3800, 1200, c); S.sea(k, now, { base: 202, c, storm: 0.15 }); } islet(200, 268); }); },
    grab({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dusk' }); lens(v, 1, () => { glow(120, 90, 220, 0.4 * Math.max(0, Math.sin(now * 4)), '255,246,214'); john(ISLE.seat, 246, { sit: 1, seat: 18, lean: lerp(0.05, 0.3, p.pen), nod: 0.14, h1: [lerp(24, 52, p.pen), lerp(-40, -48, p.pen)], h2: [34, -36] }); R.desk(now, { time: 'dusk' }); const hx = ISLE.seat + lerp(60, 52, p.pen), hy = 246 - lerp(38, 48, p.pen); limb([[hx, hy + 6], [hx + 9, hy - 12]], '#d8aa6a', 2.6); }); },
    send({ now, p }) { const v = cam(p, now); R.strait(v, now, { time: 'day', boat: p.boat, lit: 0 }); lens(v, 1, () => john(24, 244, { k: 0.3, rim: 0 })); },
    stop({ now, p }) { const v = cam(p, now); sheet(v, now, [1, 1, 1], [26 + Math.sin(now * 9) * 0.5, 96 + Math.sin(now * 7) * 0.4], p.drop); },
    gap({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0.5, 2.6); sheet(v, now, [1, 1, 1], u < 0.98 ? [26 + u * 210, 96 + u * 130] : null); },
    next({ s, now, p }) { const v = cam(p, now), u = ramp(s, 3, 9.5) * 0.7; sheet(v, now, [1, 1, 1, 0, u], [24 + 190 * u + Math.sin(now * 7) * 1.4, 122 + Math.cos(now * 9)]); },
    alone({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dusk' }); lens(v, 0.6, () => { for (let n = 0; n < 7; n++) puff(-200 + n * 74, 60 + (n % 2) * 16, 0.4, 0.5, now + n, '90,74,112'); }); lens(v, 1, () => { john(204, 246, { face: -1, nod: 0.06, sit: 1, seat: 18, h1: [18, -34], h2: [16, -34] }); R.desk(now, { time: 'dusk' }); stick(160, 254, 50); }); },
    made({ now, p }) { const v = cam(p, now); wash(['#0f1540', '#3a5a9a', '#9fd0e0', '#f6e6c0'], -160, 170); lens(v, 0.6, () => { S.stars(0.9, now); glow(330, 20, 90, 0.8, '255,236,180'); oval(330, 20, 17, 17, '#fff0c0'); oval(60, -30, 11, 11, '#f1ecd8'); for (let n = 0; n < 7; n++) { const x = 40 + m1(n / 7 + now * 0.02) * 420, y = 92 + (n % 3) * 13, f = Math.sin(now * 5 + n) * 4; limb([[x - 8, y - f], [x, y], [x + 8, y - f]], '#3a4a6a', 2.2); } }); lens(v, 1, () => { S.ridge(178, 34, '#86a08a', 0.012, 1); poly([[-1600, 200], [-40, 194], [180, 204], [230, 226], [230, 1200], [-1600, 1200]], '#9ab564'); for (const [x, k] of [[-120, 1], [-30, 0.8], [70, 1.1]]) S.tree(x, 214, k * 0.8, '#5f8a52', '#4a7044'); S.sheep(120, 222, 0.9, now); S.sheep(150, 228, 0.8, now + 1, undefined, -1, 1); S.camel(8, 240, 0.6, now); box(226, 214, 3000, 1200, '#3f86a8'); S.sea(0, now, { base: 9999, c: '#3f86a8' }); const q = g.createLinearGradient(0, 210, 0, 330); q.addColorStop(0, '#4f9ab8'); q.addColorStop(1, '#1f4f78'); poly([[214, 208], [1900, 208], [1900, 1200], [196, 1200], [228, 250]], q); limb(Array.from({ length: 40 }, (_, i) => [214 + i * 18, 209 + Math.sin(i + now * 1.4) * 2]), 'rgba(255,255,255,.6)', 2.6); for (let n = 0; n < 8; n++) { const x = 250 + m1(RN[n] + now * 0.03) * 330, y = 232 + RN[n + 9] * 62; oval(x, y, 9, 4, n % 2 ? '#f0b46a' : '#cfe0e6'); poly([[x - 7, y], [x - 15, y - 5], [x - 15, y + 5]], n % 2 ? '#f0b46a' : '#cfe0e6'); } }); },
    altar({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(226); R.altar(200, 256, 1.05, now, { souls: p.souls, robes: p.robes, fire: 0.6 }); }); },
    row({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now, 270); for (let n = 0; n < 7; n++) { const x = -20 + n * 66, y = 252 + (n % 2) * 6, l = n === 6 ? p.last : 0; X.angel(x, y, now + n, { h: 104, a: n < 6 ? 0.3 : 1 }); fade(n < 6 ? 0.5 : 1, () => put(lerp(x + 15, x + 7, l), lerp(y - 26, y - 86, l), 0.95, () => { poly([[0, -1.8], [44, -3], [58, -11], [60, 0], [58, 11], [44, 3], [0, 1.8]], '#e6bd62'); poly([[0, -1.8], [44, -3], [58, -11], [59, -6], [44, -1.4], [0, -0.6]], '#fbe9b8'); limb([[12, -3], [12, 3]], '#b98a3a', 2.6); }, lerp(-Math.PI / 2, -0.5, l))); } }); },
    news({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#232a56', '#1c224a'], y: 206 }); lens(v, 1, () => { S.flat(236, '#2c2f55'); S.above(216, 250, 0.9, now); person('prophet', 176, 254, { sit: 1, seat: 14, legs: 'cross', nod: -0.14, lean: -0.04, h1: [30, -32], h2: [24, -26], rim: 0.5, rimC: '255,240,200' }); tiny(208, 230, 0.95, 0.05); S.rock(100, 252, 1.4, '#4a4a74', '#3a3a60'); S.house(338, 244, 0.8, 0.6, '#4a4a74', '#3a3a60'); }); },
    call({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { S.above(238, 246, 0.8 * p.a, now); john(ISLE.seat, 246, { sit: 1, seat: 18, lean: lerp(0.18, -0.04, p.up), nod: lerp(0.24, -0.14, p.up), h1: [32, -38], h2: [30, -36] }); R.desk(now, {}); limb([[300, 206], [310, 204]], '#c99a5a', 2.4); }); },
    foot({ now, p }) { const v = cam(p, now); beach(v, now, { w: 120, x: -6 }); lens(v, 1, () => { john(236, 246, { face: -1, lean: -0.06, nod: -0.08, h1: [22, -46] }); stick(213, 247, 58); R.desk(now, {}); }); },
    walk({ now, p }) { const v = cam(p, now), x = p.x, on = x > 130; beach(v, now, { w: 110, x: 6 }); lens(v, 1, () => { john(x, 250, { face: -1, step: on ? now * 3.2 : null, lean: 0.12, nod: on ? 0.1 : -0.12, h1: [22, -46], h2: x < 170 ? [20, -84] : null, rim: cl((230 - x) / 90), rimC: '255,190,110' }); stick(x - 23, 251, 58); }); },
    ask({ now, p }) { const v = cam(p, now), q = p.give; beach(v, now, { w: 210, x: 330 }); lens(v, 1, () => { box(-1600, 252, 3600, 1200, '#d3bd97'); for (let n = 0; n < 24; n++) oval(-100 + RN[n] * 600, 262 + RN[n + 30] * 50, 5 + RN[n] * 6, 2, n % 2 ? '#b9a27d' : '#c7b088'); if (q > 0.02) { for (const [w, a] of [[34, 0.25], [20, 0.4], [9, 0.8]]) { g.beginPath(); g.moveTo(300, -60); g.quadraticCurveTo(286, 90, lerp(300, 224, q), lerp(-60, 186, q)); g.strokeStyle = `rgba(255,250,230,${a})`; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); } const x = lerp(300, 218, q), y = lerp(-60, 188, q); glow(x, y, 60, 0.9, '255,250,226'); tiny(x, y, 0.95); } john(178, 264, { lean: -0.05, nod: -0.16, h1: [lerp(30, 36, q), lerp(-66, -70, q)], h2: [lerp(18, 32, q), lerp(-46, -66, q)], rim: 0.6, rimC: '255,214,150' }); if (q < 0.5) stick(196, 265, 56); }); },
    hold({ now, p }) { const v = cam(p, now), f = Math.cos(p.turn * Math.PI * 2), sk = '#a8714a'; wash(['#d9c4a0', '#c9a87c']); lens(v, 1, () => { glow(330, 40, 260, 0.6, '255,220,160'); put(200, 144, 1, () => { g.scale(1, Math.max(0.12, Math.abs(f))); if (f >= 0) tiny(0, 0, 4.4); else { box(-105, -40, 210, 80, '#ead9ae'); for (const x of [-105, 105]) { box(x - 13, -46, 26, 92, '#d9c28e', 6); limb([[x, -57], [x, 57]], '#8a5a34', 8.8); } } }); for (const s of [-1, 1]) { limb([[200 + s * 190, 340], [200 + s * 146, 200]], '#7fa06a', 42); limb([[200 + s * 146, 204], [200 + s * 134, 172]], sk, 19); oval(200 + s * 130, 160, 16, 20, sk); for (let n = 0; n < 4; n++) limb([[200 + s * 132, 146 + n * 8], [200 + s * 108, 143 + n * 8]], sk, 7.4); } }); },
    sweet({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { const e = p.eat > 0.05, ch = Math.sin(now * 6) * 0.02; john(190, 252, { nod: e ? 0.06 + ch : 0.2, lean: 0.03, h1: e ? [13, -86] : [27, -60], h2: [25, -58] }); tiny(e ? 214 : 217, 190, 0.8, e ? 0.12 : 0, e ? 0.8 : 1); if (e) box(201, 163, 6, 4.4, '#f7ecca', 1); }); },
    eat({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0.4, 7), b = Math.sin(now * 3.4); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { john(190, 252, { nod: 0.08 + Math.sin(now * 6) * 0.02, lean: 0.03, h1: b > 0 ? [13, -86] : [24, -62], h2: [22, -58] }); if (u < 0.97) tiny(214, 191, 0.8, 0.12, Math.max(0, 0.9 - u)); for (let n = 0; n < 7; n++) { const q = m1(now * 0.3 + n / 7); oval(206 + Math.sin(n * 2 + now) * 10, 166 - q * 34, 1.6, 1.6, `rgba(246,196,84,${0.9 * Math.sin(Math.PI * q)})`); } glow(200, 162, 40, 0.35, '255,214,110'); }); },
    ache({ now, p }) { const v = cam(p, now), b = p.bend, d = p.down, w = Math.sin(now * 2) * 0.03; R.isle(v, now, { time: 'dusk' }); lens(v, 1, () => { if (d < 0.05) john(176, 254, { lean: 0.62 * b + w, nod: 0.24 * b, h1: [lerp(8, 19, b), lerp(-44, -52, b)], h2: [lerp(-4, 16, b), lerp(-42, -48, b)] }); else john(176, 254, { sit: d, seat: lerp(47, 12, d), legs: d > 0.6 ? 'cross' : 'front', lean: 0.5 + w, nod: 0.26, h1: [lerp(19, 14, d), lerp(-52, -18, d)], h2: [lerp(16, 12, d), lerp(-48, -20, d)] }); limb([[120, 266], [178, 272]], '#7a5232', 3.2); }); },
    shore({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dusk' }); lens(v, 1, () => { john(150, 252, { face: -1, sit: 1, seat: 9, nod: 0.1, lean: 0.14, h1: [18, -26], h2: [22, -20] }); const u = 0.5 + 0.5 * Math.sin(now * 0.9); limb(Array.from({ length: 9 }, (_, i) => [84 + i * 8 + u * 12, 270 - i * 4.4 + Math.sin(i + now) * 1]), 'rgba(255,255,255,.75)', 3.4); limb([[170, 262], [226, 266]], '#7a5232', 3.2); }); },
    peoples({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#8a7090', '#6f5a7a'], y: 200 }); lens(v, 1, () => { glow(210, 190, 300, 0.6, '255,226,170'); S.flat(214, '#a98a76'); A.crowd(-420, 820, 220, 70, now, { time: 'dawn', k: 0.95, spread: 22 }); for (const [w, x, y, f] of [['pharaoh', 60, 268, 1], ['king', 130, 274, 1], ['sheba', 196, 270, -1], ['ahasuerus', 262, 274, -1], ['ninevehking', 330, 268, -1], ['solomon', 398, 272, -1], ['king2', 0, 272, 1]]) person(w, x, y, { face: f, k: 0.9, breath: Math.sin(now + x) }); }); },
    taste({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dusk' }); lens(v, 1, () => { john(150, 252, { face: -1, sit: 1, seat: 9, legs: 'front', nod: -0.02, lean: 0.06, h1: [lerp(18, 12, p.wipe), lerp(-26, -46, p.wipe)], h2: [22, -20] }); limb([[170, 262], [226, 266]], '#7a5232', 3.2); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
