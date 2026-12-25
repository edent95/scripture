// 《撒母耳记上》第 6 章，「讲成故事」的写法：以革伦的首领想知道，这场灾是那个箱子的上帝做的，还是碰巧。祭司想出一个办法：两头刚生了小牛、没拉过车的母牛，没有人赶，看它们自己往哪里走。
// 车停在伯示麦的麦田里，首领得到了答案；麦田里的高兴却很快变成哭声。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK, feathered, shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const f = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const GILT = { edge: '#f4cf7d', crown: 1 };
/** 非利士人：五个首领（以革伦的那一个是主角，青绿袍子）、大衮庙的老祭司、兵和城里人 */
const PHIL = {
  ekron: f('#a26a44', '#2a1c1a', '#2f7f7a', '#22605c', '#f0b451', { ...GILT, beard: '#2a1c1a' }), ashdod: f('#94603d', '#5a4a40', '#b0463c', '#8a332c', '#f4dca0', { ...GILT, beard: '#5a4a40' }), gaza: f('#a56b45', '#1d1518', '#4a5a9a', '#374578', '#f0b451', { ...GILT }), ashkelon: f('#9a623f', '#cfc6ba', '#c98f3a', '#a0702a', '#7a2f4a', { ...GILT, beard: '#cfc6ba' }), gath: f('#9a623f', '#1d1518', '#7a4a7f', '#5c3660', '#f0c46a', { ...GILT, beard: '#1d1518' }),
  keeper: f('#a8714a', '#efe9dd', '#efe4cc', '#cbbd9e', '#d9663f', { beard: 1, turban: '#d9663f' }), seer: f('#96603c', '#3a2a22', '#efe4cc', '#cbbd9e', '#2f7f7a', { beard: '#3a2a22', turban: '#2f7f7a' }), seer2: f('#a56d47', '#cfc6b4', '#5c4a7f', '#453661', '#d9b060', { beard: '#cfc6b4', turban: '#7a66a0' }),
  ph1: f('#94603d', '#1d1518', '#c9805a', '#a36242', '#2f5f7a', { gown: 0, turban: '#c9954a' }), ph2: f('#a56b45', '#2f211c', '#4f8a94', '#3a6b74', '#e8cf9a', { gown: 0, turban: '#c9954a' }), ph3: f('#a26a44', '#1d1518', '#d8b06a', '#b48c48', '#7a2f3a', { beard: '#1d1518' }), ph4: f('#a26a44', '#4a3024', '#8a9a5a', '#6a7842', '#e0b060', { beard: '#4a3024' }), pw1: f('#ad7449', '#2a1a18', '#c9566a', '#a13f52', '#f0c46a', { veil: '#e39aa4' }), pw2: f('#a26a44', '#2a1a18', '#5a7a9a', '#43607c', '#f0d9a0', { veil: '#a9c0d6' }),
};
const LORDS = ['ashdod', 'gaza', 'ekron', 'ashkelon', 'gath'];
const ov = (x) => ((x % 1) + 1) % 1;
const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
/** 本章的小工具：远一点的人（几笔画成，便宜）、夜色 */
const tools = (S) => {
  const { poly, limb, oval, box, put } = S, CL = ['#c9805a', '#4f8a94', '#d8b06a', '#8a9a5a', '#b0566a', '#6a7aa8', '#e0d2b0'], SK = ['#94603d', '#a56b45', '#8a563a', '#ad7449'];
  /** 一个人，约 100 高；up 0–1 举手；step 走路 */
  const mini = (x, y, k, n, { up = 0, step = null, bend = 0 } = {}) => put(x, y, k, () => { const c = CL[n % 7], q = SK[n % 4], w = step === null ? 0 : Math.sin(step) * 9; limb([[-4, -30], [-5 - w, -2]], q, 6); limb([[4, -30], [5 + w, -2]], q, 6); g2(bend, () => { poly([[-10, -80], [10, -80], [14, -12], [-14, -12]], c); limb([[-10, -78], [10, -78]], c, 7); limb([[-13, -14], [13, -14]], '#f0dcae', 2); box(-10, -52, 20, 5, n % 2 ? '#7a2f3a' : '#f0c46a'); oval(0, -95, 9, 11, n % 3 ? '#2a1c1a' : '#7a4a3a'); oval(2, -93, 7.4, 9, q); for (const e of [-1, 1]) limb([[e * 10, -76], [e * (up > 0.02 ? 19 : 14), lerp(-58, -94, up)], [e * (up > 0.02 ? 15 : 12), lerp(-44, -116 - Math.sin(n * 3) * 5, up)]], q, 6); }); });
  const g2 = (a, fn) => (a ? put(0, -12, 1, () => put(0, 12, 1, fn), a) : fn());
  const night = (a, c = '14,12,40') => { if (a > 0.01) box(-1600, -900, 3600, 2200, `rgba(${c},${a})`); };
  /** 抬腿：站着的人，前脚抬起 h */
  const lift = (who, x, y, k, h, c, skin, opt = {}) => { S.person(who, x, y, { k, ...opt }); const F = opt.face ?? 1; if (h > 1) put(x, y, k, () => { limb([[2, -46], [19, -30 - h * 0.6]], c, 15); limb([[19, -30 - h * 0.6], [22, -12 - h]], c, 12); limb([[22, -10 - h], [23, -3 - h]], skin, 6); limb([[23, -2 - h], [31, -2 - h]], skin, 5.4); }, 0, F); };
  return { mini, night, lift };
};
const LEVI = { levite: f('#a26a44', '#2a1c1a', '#efe6d2', '#cabfa4', '#4f6fa8', { beard: '#2a1c1a', wrap: '#e9e2d0', band: '#4f6fa8' }), levite2: f('#a56d47', '#cfc6b4', '#e6dcc4', '#beb294', '#4f6fa8', { beard: '#cfc6b4', wrap: '#efe9dd', band: '#4f6fa8' }), smith: f('#a56b45', '#1d1722', '#7c6a5a', '#63533f', '#c25b3a', { gown: 0, top: '#5d463c' }) };
const FIELD = { cx: 200, cy: 150, z: 0.8, lx: 20, mice: 0, night: 0, ring: 0, grass: 1 };
const ROOM = { cx: 200, cy: 150, z: 0.95, talk: 0, five: 0, turn: 0, shock: 0 };
const YARD = { cx: 200, cy: 150, z: 0.8, shut: 1, yoke: 1, load: 1, back: 1, look: 0, go: 0, build: 0 };
const WAY = { cx: 200, cy: 150, z: 0.9, fork: 0 };
const VAL = { cx: 200, cy: 150, z: 0.85, up: 0, cart: 0, joy: 0, mourn: 0 };
const STO = { cx: 200, cy: 140, z: 0.8, cart: 0, ark: 0, fire: 0, near: 0, far: 0, dusk: 0 };
const START = {
  field: FIELD, fieldN: { ...FIELD, night: 1, lx: 96 }, fieldR: { ...FIELD, ring: 1, lx: 84 },
  room: ROOM, roomB: { ...ROOM, turn: 1 }, forge: { cx: 200, cy: 150, z: 0.95, melt: 0 }, palm: { cx: 200, cy: 150, z: 0.9 }, egypt: { cx: 200, cy: 150, z: 0.9 },
  build: { ...YARD, shut: 0, yoke: 0, load: 0, build: 1 }, pasture: { cx: 200, cy: 150, z: 0.9, lead: 0 }, plan: { cx: 200, cy: 150, z: 0.9, way: 0.5 },
  yard: { ...YARD, shut: 0, yoke: 0, load: 0, back: 0 }, way: WAY, valley: VAL, valleyM: { ...VAL, mourn: 1 },
  stone: STO, stoneB: { ...STO, ark: 1, dusk: 1, cart: 2 }, stoneC: { ...STO, ark: 1, dusk: 1, cart: 2, far: 1 }, border: { cx: 200, cy: 150, z: 0.85, leave: 0 }, gold: { cx: 200, cy: 150, z: 0.9 },
  climb: { cx: 200, cy: 150, z: 0.85 }, hill: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['放了七个月', 'field', 6, { z: 1, cx: 230 }],
  ['没有一座城愿意留它', 'field', 6, { cx: 262, cy: 176, z: 2 }],
  ['老鼠一群一群从地里钻出来', 'field', 7, { cx: 130, cy: 206, z: 2.1, mice: 1 }],
  ['站得远远的', 'field', 7, { cx: 150, cy: 158, z: 1.15, lx: 60 }],
  ['他只想弄明白一件事', 'field', 7, { cx: 78, cy: 176, z: 2.5, mice: 0 }],
  ['首领们把祭司和占卜的人都叫来了', 'room', 8, { cx: 200, cy: 158, z: 1.05 }],
  ['「不可空着送去，」', 'room', 7, { cx: 130, cy: 166, z: 1.9, talk: 1 }],
  ['「五个金肿毒，五只金老鼠。」', 'room', 6, { cx: 110, cy: 160, z: 2.6, five: 1 }],
  ['首领以为自己听错了', 'room', 5, { cx: 278, cy: 170, z: 2.5, shock: 1, five: 0, talk: 0 }],
  ['现在要用金子照着样子做出来', 'forge', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['戒指和手镯丢进锅里', 'forge', 8, { cx: 236, cy: 176, z: 2.5, melt: 1 }],
  ['第一只老鼠做好了', 'palm', 7, { z: 1.25 }],
  ['也许他会把手从你们', 'roomB', 6, { cx: 150, cy: 164, z: 1.6, talk: 1, turn: 0 }],
  ['首领听见了这两个字', 'roomB', 5, { cx: 278, cy: 168, z: 2.8, talk: 0 }],
  ['你们为什么要硬着心', 'roomB', 7, { cx: 200, cy: 164, z: 1.35, talk: 1, turn: 1 }],
  ['那是很久以前的事', 'egypt', 8, { cx: 200, cy: 156, z: 1.12 }],
  ['造一辆新车，再找两头母牛', 'build', 7, { cx: 180, cy: 176, z: 1.5 }],
  ['要刚生了小牛的', 'pasture', 7, { cx: 200, cy: 174, z: 1.35 }],
  ['把母牛套在车上，把它们的小牛', 'pasture', 7, { cx: 216, cy: 162, z: 1.02, lead: 1 }],
  ['也没有人牵绳子', 'plan', 6, { cx: 200, cy: 214, z: 1.6 }],
  ['一定会掉头回家', 'plan', 7, { cx: 80, cy: 202, z: 1.6, way: 0 }],
  ['如果它走上通往它自己地界的路', 'plan', 8, { cx: 320, cy: 190, z: 1.6, way: 1 }],
  ['是他，还是碰巧？', 'fieldN', 8, { cx: 170, cy: 168, z: 1.45 }],
  ['小牛被关进了棚里', 'yard', 6, { cx: -140, cy: 176, z: 1.5, shut: 1 }],
  ['轭压到脖子上，它们使劲甩头', 'yard', 6, { cx: 346, cy: 200, z: 2, yoke: 1 }],
  ['抬的人一放手，就退得远远的', 'yard', 7, { cx: 206, cy: 162, z: 1.2, load: 1, back: 1 }],
  ['没有人举鞭子', 'yard', 5, { cx: 110, cy: 150, z: 0.72 }],
  ['一头母牛回过头去', 'yard', 6, { cx: 350, cy: 202, z: 2.3, look: 1 }],
  ['首领屏住了气', 'yard', 5, { cx: -10, cy: 178, z: 2.7 }],
  ['车轮动了一下', 'yard', 4, { cx: 176, cy: 220, z: 3.2, look: 0, go: 0.1 }],
  ['两头母牛迈开步子', 'yard', 7, { cx: 350, cy: 160, z: 0.95, go: 1 }],
  ['它们一面走，一面叫', 'way', 7, { cx: 290, cy: 172, z: 1.8 }],
  ['遇到岔路，它们没有拐', 'way', 8, { cx: 220, cy: 146, z: 0.82, fork: 1 }],
  ['五个首领跟在后面', 'way', 7, { cx: 30, cy: 162, z: 1.05 }],
  ['以革伦的首领听着牛叫了一路', 'way', 8, { cx: 34, cy: 176, z: 2.4 }],
  ['伯示麦人弯着腰，正在收割', 'valley', 6, { cx: 200, cy: 160, z: 1.1 }],
  ['有人听见牛叫，直起身来', 'valley', 5, { cx: 222, cy: 176, z: 1.9, up: 1 }],
  ['从非利士人那边过来了', 'valley', 7, { cx: 130, cy: 164, z: 1.35, cart: 1 }],
  ['镰刀掉在地上', 'valley', 7, { cx: 220, cy: 158, z: 1.05, joy: 1 }],
  ['在一块大石头旁边停住了', 'stone', 8, { cx: 190, cy: 156, z: 1.1, cart: 1 }],
  ['利未人把约柜和那箱金器抬下来', 'stone', 8, { cx: 262, cy: 158, z: 1.4, ark: 1 }],
  ['车劈成了柴', 'stone', 8, { cx: 180, cy: 150, z: 1.05, cart: 2, fire: 1 }],
  ['边界那边，五个首领也看见了', 'border', 7, { cx: 200, cy: 158, z: 1.1 }],
  ['他们一直站到看完', 'gold', 8, { cx: 200, cy: 200, z: 1.28 }],
  ['当天，他们就回以革伦去了', 'border', 8, { cx: 190, cy: 160, z: 1.25, leave: 1 }],
  ['伯示麦的高兴，没有留多久', 'stoneB', 6, { cx: 230, cy: 150, z: 1 }],
  ['有人走到大石头跟前', 'stoneB', 6, { cx: 280, cy: 156, z: 1.7, near: 1 }],
  ['耶和华击杀了他们', 'stoneC', 8, { cx: 290, cy: 160, z: 1.25 }],
  ['镰刀还丢在麦田里', 'valleyM', 8, { cx: 200, cy: 170, z: 1.25 }],
  ['谁能站在耶和华这位圣洁的上帝面前呢', 'stoneC', 8, { cx: 190, cy: 150, z: 0.95 }],
  ['非利士人也是这样，围着这个箱子', 'fieldR', 7, { cx: 230, cy: 160, z: 1.2 }],
  ['他们派人上山', 'climb', 7, { cx: 210, cy: 150, z: 1.15 }],
  ['山上的人站在门口', 'hill', 9, { cx: 210, cy: 156, z: 1.2 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, { ...SHILOH_FOLK, ...PHIL, ...LEVI }), ['ph1', 'ph2']), H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, wheat, bush, rock, house } = S, { mini, night } = tools(S);
  const AU = '#e9b44c', AU2 = '#b97f2c', AU3 = '#fbe2a0';
  /** 牛，头朝右，高约 66；look 1 回头看后面；low 低头吃草；calf 小牛 */
  const cow = (x, y, k, now, { face = 1, go = 0, look = 0, low = 0, calf = 0, c = '#b8764a', d = '#935936', toss = 0 } = {}) => put(x, y, k, () => {
    const L = (u, col, o) => { const q = go ? Math.sin(now * 4.4 + o) * 8 : 0; limb([[u, -32], [u + q * 0.4 + 1, -16], [u + q, -3]], col, 6.6); limb([[u + q, -2], [u + q + 3, -2]], '#3f2c26', 5); };
    L(-27, d, 0); L(20, d, 2.2); limb([[-38, -50], [-44, -34], [-42 + Math.sin(now * 1.8) * 3, -14]], d, 3); oval(-42 + Math.sin(now * 1.8) * 3, -13, 3, 5, '#4a3028');
    poly([[-38, -54], [-20, -58], [14, -57], [32, -52], [32, -30], [14, -26], [-24, -26], [-38, -32]], c); limb([[-36, -52], [-20, -55], [14, -54], [30, -49], [30, -32], [12, -28], [-22, -28], [-36, -33]], c, 7); poly([[-26, -40], [-8, -46], [4, -36], [-10, -28], [-24, -30]], '#efe0c4'); if (!calf) { oval(-17, -23, 8, 6, '#e2a58c'); limb([[-19, -19], [-19, -15]], '#e2a58c', 2.4); }
    L(-21, c, Math.PI); L(27, c, 5.2);
    const t = Math.sin(now * 5) * 0.16 * toss, hx = lerp(lerp(52, 47, look), 54, low), hy = lerp(lerp(-66, -90, look), -14, low) + Math.sin(now * 1.1 + x) * 1; limb([[27, -46], [hx - 6, hy + 5]], c, 15); limb([[27, -36], [hx - 9, hy + 12]], d, 6);
    put(hx, hy, 1, () => { limb([[-6, -4], [-14, -6]], d, 5); poly([[-9, -9], [5, -10], [19, 1], [20, 8], [13, 11], [-5, 7]], c); limb([[-6, -6], [4, -7], [15, 2]], c, 4); oval(17, 6, 5.4, 5.4, '#e8c9a8'); oval(19.6, 5, 1, 1.2, '#5a3a30'); if (!calf) { limb([[-3, -10], [2, -20], [9, -23]], '#f0e4cc', 3.2); } limb([[-7, -5], [-15, -9]], c, 5); }, lerp(0.1, 0.9, low) + t, look > 0.5 ? -1 : 1);
  }, 0, face);
  const calf = (x, y, now, o = {}) => cow(x, y, 0.56, now, { calf: 1, c: '#cd9262', d: '#a87044', ...o });
  const wheel = (x, y, r, a) => { oval(x, y, r, r, '#7a5030'); oval(x, y, r - 5, r - 5, '#d3a468'); for (let n = 0; n < 6; n++) { const t = a + n * Math.PI / 6 * 2; limb([[x, y], [x + Math.cos(t) * (r - 4), y + Math.sin(t) * (r - 4)]], '#7a5030', 3.6); } oval(x, y, 5, 5, '#5a3820'); };
  /** 新车，轮子着地点在 (x, y)；a 轮子转了多少；load 1 约柜和金器在上面 */
  const cart = (x, y, k, a, { load = 1, shine = 0.35 } = {}) => put(x, y, k, () => {
    wheel(6, -24, 23, a + 0.4); limb([[40, -40], [150, -44]], '#a87444', 5); if (load) { H.ark(4, -47, 0.78, { shine, pole: 60 }); chest(-62, -47, 0.62); }
    box(-84, -48, 134, 9, '#c9985c', 2); box(-84, -40, 134, 4, '#8f6238', 1); for (const u of [-80, -20, 44]) box(u, -56, 5, 10, '#a87444', 1); wheel(-8, -24, 24, a);
  });
  /** 装金器的箱子，底在 (x, y) */
  const chest = (x, y, k) => put(x, y, k, () => { box(-22, -28, 44, 28, '#7a4a34', 3); box(-24, -34, 48, 9, '#935c40', 3); box(-22, -16, 44, 3, AU); box(-4, -28, 8, 9, AU, 1); });
  /** 金老鼠，头朝右 */
  const mouse = (x, y, k, { c = AU, d = AU2, face = 1 } = {}) => put(x, y, k, () => { g.beginPath(); g.moveTo(-16, -4); g.quadraticCurveTo(-30, -2, -34, -10); g.quadraticCurveTo(-37, -17, -44, -13); g.strokeStyle = d; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); oval(-3, -9, 16, 9.4, c); oval(13, -9, 9, 6.6, c, 0.2); oval(21, -7, 2, 2, d); oval(8, -17, 5, 5.4, d); oval(8.6, -16.4, 3, 3.4, c); limb([[-9, -1], [-3, -1]], d, 3); limb([[7, -1], [13, -1]], d, 3); }, 0, face);
  const lump = (x, y, k) => put(x, y, k, () => { oval(0, -8, 14, 9, AU2); oval(-3, -11, 9, 7, AU); oval(5, -14, 5, 4.4, AU); oval(-5, -13, 3, 2, AU3); });
  const pair = (x, y, k, now, a, o = {}) => { cow(x + 14, y - 9, k, now, { c: '#8f5a40', d: '#70432f', ...o, look: 0 }); cow(x, y, k, now + 0.7, { ...o }); if (a > 0.02) { const Y = y - lerp(110, 62, a) * k; limb([[x + 27 * k, Y + 4], [x + 52 * k, Y - 5]], '#d3a468', 8 * k); for (const u of [34, 48]) limb([[x + u * k, Y], [x + (u + 1) * k, Y + 22 * k]], '#a87444', 3 * k); } };
  /** 五个首领一排。xs 位置 */
  const lords = (y, now, xs, o = () => ({})) => LORDS.forEach((w, n) => person(w, xs[n], y + (n % 2) * 4, { breath: br(now, n), ...o(n) }));
  const field = ({ s, now, p, B }) => {
    const v = cam(p, now), nt = p.night > 0.5; sky(nt ? 'night' : 'day', v, now, { sun: nt ? [320, 20, 12] : [90, 24, 15], hills: nt ? ['#2c3160', '#232650'] : ['#b9b487', '#a6a06a'], y: 190 });
    lens(v, 1, () => {
      flat(206, nt ? '#353a5c' : '#cdb870'); poly([[-700, 206], [1000, 206], [1200, 232], [-900, 232]], nt ? '#3d4266' : '#d8c684'); for (let n = 0; n < 60; n++) { const x = -420 + n * 22, y = 226 + RN[n] * 60; limb([[x, y], [x + 3 + Math.sin(now + n) * 1.5, y - 9 - RN[n + 60] * 8]], nt ? '#4f5676' : '#a89a4c', 2); }
      H.ark(290, 244, 0.95, { shine: nt ? 0.8 : 0.3 }); for (let n = 0; n < 13; n++) limb([[236 + n * 9, 250], [237 + n * 9 + Math.sin(now * 1.2 + n) * 2, 232 - RN[n + 7] * 12]], nt ? '#5a6280' : n % 2 ? '#8f9a4c' : '#a8a856', 2.6);
      if (!nt && !p.ring) { for (const [x, y, k] of [[126, 238, 1], [168, 246, 0.9]]) put(x, y, k, () => { poly([[-15, 0], [-18, -20], [-7, -32], [7, -32], [18, -20], [15, 0]], '#c9a878'); limb([[-8, -31], [8, -31]], '#8a6442', 3); poly([[8, -2], [15, -12], [15, 0]], '#7a5a3c'); }); for (let n = 0; n < 26; n++) oval(112 + RN[n] * 90, 244 + RN[n + 30] * 14, 1.8, 1.2, '#f0d58a'); }
      if (p.mice > 0.02) fade(p.mice, () => { for (let n = 0; n < 16; n++) { const u = ov(now * (0.1 + 0.02 * (n % 3)) + n * 0.213), d = n % 2 ? 1 : -1; mouse(d > 0 ? lerp(-60, 340, u) : lerp(340, -60, u), 244 + (n % 5) * 7 - Math.abs(Math.sin(now * 12 + n)) * 1.5, 0.42, { c: n % 3 ? '#7a6656' : '#8f7a66', d: '#54443a', face: d }); } });
      if (p.ring > 0.5) { const xs = [150, 186, 216, 372, 408]; lords(256, now, xs, (n) => ({ face: n < 3 ? 1 : -1, h1: n % 2 ? [14, -62] : null, nod: 0.14 })); } else { const wk = Math.abs(p.lx - B.p.lx) > 2; person('ekron', p.lx, 256, { step: wk ? now * 4.6 : null, h1: wk ? null : [12, -68], nod: 0.06, breath: br(now) }); }
    });
  };
  const room = ({ now, p, B }) => {
    const v = cam(p, now); wash(['#28454f', '#3f6d70', '#5f8a80']);
    lens(v, 0.8, () => { for (const x of [-330, -90, 150, 390, 630]) { box(x, 46, 100, 120, '#f3cf9a'); box(x, 116, 100, 50, '#d9a878'); box(x - 6, 38, 112, 9, '#e0b878'); box(x - 6, 164, 112, 8, '#e0b878'); } for (let x = -1410; x < 1900; x += 240) { box(x, -500, 30, 740, '#c96a4c'); box(x - 7, 14, 44, 12, '#e8c98a'); } });
    lens(v, 1, () => {
      flat(226, '#a8795a'); box(-1500, 246, 3500, 40, '#8a3f3c'); for (let x = -600; x < 1000; x += 26) limb([[x, 250], [x + 13, 282]], '#d9a24a', 2);
      const xs = [190, 234, 278, 322, 366]; LORDS.forEach((w, n) => { const x = xs[n]; box(x - 14, 214, 28, 26, '#6d4530', 2); box(x - 16, 210, 32, 7, '#e0b060', 2); person(w, x, 242 + (n % 2) * 2, { face: -1, sit: 1, seat: 29, lean: n === 2 ? -0.12 * p.shock : 0, h1: n === 2 && p.shock > 0.02 ? [lerp(17, 22, p.shock), lerp(-40, -58, p.shock)] : n === 1 ? [16, -58] : null, breath: br(now, n), nod: 0.04 }); });
      const t = Math.sin(now * 1.8) * 3; person('seer2', 58, 252, { face: 1, breath: br(now, 5), h1: [12, -58], h2: [9, -54] }); person('seer', 112, 256, { face: 1, h1: p.five > 0.02 ? [lerp(28, 22, p.five), lerp(-62, -92, p.five)] : p.talk > 0.02 ? [lerp(8, 32, p.talk), lerp(-42, -68 + t, p.talk)] : null, h2: p.talk > 0.4 ? [16, -56 - t] : null, breath: br(now) });
      if (p.five > 0.5) for (let n = 0; n < 5; n++) limb([[134, 163], [134 + Math.cos(-2.5 + n * 0.45) * (n ? 8 : 6), 163 + Math.sin(-2.5 + n * 0.45) * 8]], PHIL.seer.skin, 2);
    });
  };
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 16], hills: ['#a98a8c', '#8f7a74'], y: 196 });
    lens(v, 1, () => {
      flat(212, '#c9a670'); poly([[260, 222], [1900, 216], [1900, 262], [-200, 300], [-300, 262]], '#e0c48e'); const go = B.p.go > 0.5, X = 176 + (go ? 24 * ramp(s, 0, 1) + Math.max(0, s - 0.6) * 18 : B.p.go > 0.05 ? 6 * ramp(s, 1, 1.5) : p.go * 60);
      // 牛棚
      g.save(); g.translate(-170, 0); box(-72, 128, 116, 100, '#a87a52'); for (let n = 0; n < 6; n++) limb([[-70 + n * 22, 130], [-70 + n * 22, 226]], '#8a6040', 2); poly([[-90, 132], [-14, 92], [62, 132]], '#7a5238'); box(-44, 160, 62, 68, '#3a2822'); if (!p.build) { const cx0 = lerp(130, -14, ramp(p.shut, 0, 0.9)); for (const o of [0, 24]) { const inside = p.shut > 0.85; calf(inside ? -26 + o * 1.1 : cx0 + o, inside ? 226 : 236 + o * 0.3, now + o, { face: inside ? 1 : -1, go: p.shut < 0.9 ? 1 : 0 }); } if (p.shut < 0.95 && p.shut > 0.01) person('ph4', cx0 + 74, 246, { face: -1, step: now * 5, lean: 0.2, h1: [26, -44], h2: [22, -40] }); }
      if (p.shut > 0.85 && !p.build) { for (let n = 0; n < 4; n++) box(-44, 178 + n * 13, 62, 5, '#c9985c', 1); for (const u of [-46, -16, 14]) box(u, 164, 6, 64, '#a87444', 1); } g.restore();
      if (p.build > 0.5) { cart(200, 252, 1, 0, { load: 0 }); const h = Math.abs(Math.sin(now * 3)); person('ph3', 98, 258, { face: 1, lean: 0.36, h1: [28, -56 - h * 26], h2: [26, -44] }); limb([[126, 202 - h * 26], [136, 188 - h * 30]], '#7a5030', 4); box(129, 180 - h * 30, 15, 9, '#8f949c', 2); person('smith', 300, 260, { face: -1, lean: 0.5, h1: [30, -36], h2: [26, -30], breath: br(now) }); for (const [x, y] of [[330, 268], [350, 262]]) limb([[x, y], [x + 60, y - 3]], '#d3a468', 7); return; }
      lords(248, now, [-76, -46, -12, 22, 54], (n) => ({ face: 1, k: 0.96, h1: n === 2 && B.at.startsWith('首领屏') ? [14, -70] : null, breath: B.at.startsWith('首领屏') ? 0 : br(now, n) }));
      const roll = (X - 176) / 24, mv = go && s < B.dur, L = p.load > 0.95; cart(X, 266, 1, roll, { load: L ? 1 : 0 }); if (!L) { const u = ramp(p.load, 0, 0.95), Y = lerp(214, 178, u); H.ark(X + 4, Y + 40 - 40 * u + 0 * now, 0.78, { shine: 0.3, pole: 60 }); }
      pair(X + 150, 264, 1, now, p.yoke, { go: mv ? 1 : 0, look: p.look > 0.5 ? 1 : 0, toss: B.at.startsWith('轭') ? 1 : 0 });
      const bk = p.back; [['ph1', -46, 1], ['ph2', 62, -1]].forEach(([w, u, d]) => person(w, X + u + d * -1 * lerp(0, w === 'ph1' ? 250 : -30, bk), lerp(272, w === 'ph1' ? 274 : 226, bk), { k: lerp(1, 0.95, bk), face: w === 'ph1' ? 1 : -1, h1: bk < 0.5 ? [22, -74] : null, h2: bk < 0.5 ? [16, -70] : null, step: bk > 0.02 && bk < 0.98 ? -now * 5 : null, a: w === 'ph2' ? 1 - ramp(bk, 0.6, 1) : 1, breath: br(now) }));
    });
  };
  const valley = ({ s, now, p, B }) => {
    const v = cam(p, now), m = p.mourn > 0.5; sky(m ? 'dusk' : 'day', v, now, { sun: m ? [80, 150, 15] : [300, 26, 15], hills: m ? ['#7f5a80', '#6b4a70'] : ['#a3b07e', '#8fa069'], y: 194 });
    lens(v, 1, () => {
      flat(204, m ? '#a87a52' : '#d9b45c'); wheat(-600, 1000, 214, 26, now); flat(226, m ? '#b0825a' : '#e0c27a'); poly([[-900, 222], [96, 216], [130, 224], [-900, 240]], m ? '#c49468' : '#ead2a0');
      for (let n = 0; n < 46; n++) { const x = -420 + n * 24; limb([[x, 236 + (n % 3) * 12], [x + 1, 229 + (n % 3) * 12]], '#c49a48', 2.4); }
      const sheaf = (x, y, k) => put(x, y, k, () => { poly([[-14, 0], [-5, -20], [-15, -42], [15, -42], [5, -20], [14, 0]], '#d8a83e'); for (let q = -3; q < 4; q++) oval(q * 4.4, -44, 2.6, 6, '#f0cf74', q * 0.12); limb([[-6, -20], [6, -20]], '#8a5a34', 3.4); }); for (const [x, y, k] of [[-20, 236, 0.9], [352, 236, 1], [392, 246, 1], [-140, 246, 1], [520, 240, 1]]) sheaf(x, y, k);
      const sick = (x, y, r = 0) => put(x, y, 1, () => { g.beginPath(); g.arc(0, -11, 11, -1.3, 1.5); g.strokeStyle = '#c9ccd2'; g.lineWidth = 3.4; g.stroke(); limb([[1, 0], [1, 10]], '#7a5030', 3.6); }, r);
      if (m) { [['woman', 96, 0], ['man', 146, 1], ['elder', 236, 2], ['woman2', 290, 3], ['man2', 330, 4]].forEach(([w, x, n]) => person(w, x, 258 + (n % 2) * 6, { face: n < 2 ? 1 : -1, sit: 1, seat: 10, lean: 0.34 + 0.1 * Math.sin(now * 1.2 + n), nod: 0.4, h1: [15, -44], h2: [12, -42] })); sick(192, 268, 1.4); sick(60, 264, 1.7); return; }
      if (p.cart > 0.01) { const u = B.at.startsWith('从非') ? ramp(s, 0, 6.6) : 1, X = lerp(-150, 46, u), go = u < 0.99; pair(X + 0.62 * 150, 228, 0.62, now, 1, { go }); cart(X, 230, 0.62, X / 15, { shine: 0.8 }); }
      const J = p.joy * ramp(s, 0.3, 1.2), WK = [['man', 128, 1], ['woman', 236, -1], ['brother2', 338, -1], ['man2', 20, 1], ['woman2', 440, -1]];
      WK.forEach(([w, x, d], n) => { const up = n === 1 ? p.up : ramp(p.cart, 0.2 + n * 0.1, 0.5 + n * 0.1), swing = Math.sin(now * 2.6 + n * 1.4) * 8, X = x - 20 * J * (n % 2 ? 1 : 0.4), hop = J > 0.05 ? Math.abs(Math.sin(now * 4 + n)) * 5 * J : 0, fc = up > 0.4 ? -1 : d; person(w, X, 258 + (n % 2) * 8 - hop, { face: fc, lean: lerp(0.95, 0, up), nod: lerp(0.3, 0, up), h1: J > 0.02 ? [lerp(12, 20, J), lerp(-50, -116, J)] : [lerp(40 + swing * 0.5, 12, up), lerp(-20, -50, up)], h2: J > 0.02 ? [lerp(-4, -12, J), lerp(-44, -110, J)] : up < 0.4 ? [30 - swing * 0.4, -26] : null, breath: br(now, n) }); if (up < 0.4) sick(X + fc * (42 + swing * 0.5), 244 + (n % 2) * 8, fc > 0 ? 0.2 : 2.6); else sick(X + 26, 264 + (n % 2) * 6, 1.5); });
    });
  };
  const stone = ({ s, now, p, B }) => {
    const v = cam(p, now), k = p.dusk > 0.5; sky(k ? 'dusk' : 'day', v, now, { sun: k ? [60, 152, 16] : [70, 24, 15], hills: k ? ['#7f5a80', '#6b4a70'] : ['#a3b07e', '#8fa069'], y: 194 });
    lens(v, 1, () => {
      flat(204, k ? '#a87a52' : '#d9b45c'); wheat(-600, 1000, 212, 24, now); flat(224, k ? '#b0825a' : '#e0c27a'); for (let n = 0; n < 40; n++) { const x = -420 + n * 27; limb([[x, 234 + (n % 3) * 13], [x + 1, 227 + (n % 3) * 13]], '#c49a48', 2.4); }
      oval(304, 250, 92, 9, 'rgba(70,40,30,.2)'); poly([[222, 250], [230, 206], [252, 190], [350, 187], [376, 206], [390, 250]], '#a08c7c'); poly([[340, 250], [350, 187], [376, 206], [390, 250]], '#83705f'); poly([[230, 206], [252, 190], [350, 187], [334, 200], [250, 204]], '#bcaa98'); limb([[262, 222], [280, 230], [276, 244]], '#83705f', 2);
      const on = B.at.startsWith('利未') ? ramp(s, 1, 5) : p.ark; if (on > 0.98) { H.ark(296, 193, 0.86, { shine: k ? 0.8 : 0.45 }); chest(368, 200, 0.5); }
      const cu = B.at.startsWith('车走进') || B.at.startsWith('在一块') ? ramp(s, 0, 5) : 1, X = lerp(-210, 40, cu);
      if (p.cart > 1.02) { if (!k) { const fr = p.fire * ramp(s, 1.4, 3.6); for (const [x, y, r] of [[104, 262, 0.2], [120, 258, -0.24], [136, 264, 0.1], [118, 250, 0.05]]) limb([[x - 24, y - r * 30], [x + 24, y + r * 30]], '#a87444', 7); if (p.cart > 1.9) wheel(64, 244, 20, 0.3); if (fr > 0.02) { blaze(120, 256, 62, 62 * fr, now); smoke(120, 190, now, fr); } } } else if (p.cart > 0.01) { const go = cu < 0.99; cart(X, 268, 0.9, X / 21, { load: B.at.startsWith('利未') ? (on < 0.05 ? 1 : 0) : on < 0.5 ? 1 : 0 }); pair(X + 135, 262, 0.9, now, 1, { go, low: go ? 0 : 0.0 }); }
      if (on > 0.05 && on < 0.98) { const x = lerp(44, 296, on), y = lerp(226, 193, on) - 16 * Math.sin(Math.PI * on); person('levite2', x + 66, 268, { face: 1, step: now * 5, h1: [2, -86] }); H.ark(x, y, 0.86, { shine: 0.45 }); person('levite', x - 66, 270, { face: 1, step: now * 5 + 1, h1: [8, -80] }); } else if (!k && p.ark > 0.5) { person('levite', 196, 264, { face: 1, h1: [10, -100], h2: [2, -96], breath: br(now) }); person('levite2', 416, 262, { face: -1, breath: br(now, 2) }); }
      if (!k) [['man', -20, 1], ['woman', -56, 1], ['brother2', 450, -1], ['woman2', 484, -1], ['man2', 520, -1]].forEach(([w, x, d], n) => person(w, x, 262 + (n % 2) * 6, { face: d, h1: [16, -104 + Math.sin(now * 3 + n) * 4], breath: br(now, n) }));
      if (k && p.far < 0.5) { const nr = p.near; [['man', 160, 1], ['brother2', 116, 1], ['man2', 72, 1], ['woman', 20, 1], ['woman2', -20, 1]].forEach(([w, x, d], n) => { const X2 = x + (n < 3 ? 62 * nr : 0), wk = n < 3 && nr > 0.02 && nr < 0.98; person(w, X2, 266 - (n % 2) * 4, { face: d, step: wk ? now * 4.6 + n : null, lean: n < 2 ? 0.26 * nr : 0, h1: n < 3 && nr > 0.6 ? [26, -84] : p.near < 0.02 ? [14, -100 + Math.sin(now * 3 + n) * 4] : null, breath: br(now, n) }); }); }
      if (p.far > 0.5) { for (const [x, y] of [[196, 266], [150, 260], [234, 272]]) { put(x, y, 1, () => { g.beginPath(); g.arc(0, -6, 11, 0.2, 3); g.strokeStyle = '#c9ccd2'; g.lineWidth = 3.4; g.stroke(); limb([[11, -5], [22, -4]], '#7a5030', 3.6); }); } if (B.at.startsWith('谁能')) [['elder', 40, 1], ['woman', 4, 1], ['man', -32, 1], ['man2', 76, 1]].forEach(([w, x, d], n) => person(w, x, 268 - (n % 2) * 5, { face: d, lean: -0.08, h1: n === 3 ? [22, -70] : [12, -56], h2: [9, -52], nod: 0.16, breath: br(now, n) })); }
    }); if (B.at.startsWith('耶和华击')) night(0.34 * ramp(s, 0.4, 3)); if (B.at.startsWith('耶和华击')) lens(v, 1, () => glow(296, 165, 110, 0.5, '255,224,150'));
  };
  const smoke = (x, y, now, a = 1, k = 1) => { for (let n = 0; n < 9; n++) { const u = ov(now * 0.07 + n / 9); oval(x + Math.sin(u * 5 + n) * 10 * k + u * 40 * k, y - u * 210 * k, (10 + u * 34) * k, (9 + u * 24) * k, `rgba(236,228,220,${0.34 * a * Math.sin(Math.PI * u)})`); } };
  return {
    field, fieldN: field, fieldR: field, room, roomB: room, yard, build: yard, valley, valleyM: valley, stone, stoneB: stone, stoneC: stone,
    forge({ s, now, p, B }) {
      const v = cam(p, now); wash(['#2c1c28', '#5a3230', '#7a4636']);
      lens(v, 1, () => {
        box(-1600, 224, 3600, 700, '#4a2f2c'); for (let n = 0; n < 40; n++) box(-600 + RN[n] * 1600, -80 + RN[n + 40] * 290, 26, 5, 'rgba(20,8,14,.2)', 2); box(28, 128, 110, 7, '#8a5a3a', 2); for (let n = 0; n < 3; n++) S.jar(46 + n * 34, 128, 0.6, ['#b0653a', '#c98a4a', '#8f5a3a'][n]);
        box(196, 196, 88, 42, '#8c6a58', 5); box(190, 190, 100, 10, '#a88470', 3); blaze(240, 192, 60, 40, now); const m = p.melt * (B.at.startsWith('戒指') ? 1 : 0), Y = 168; limb([[206, 184], [196, 150]], '#5a4a48', 4); limb([[274, 184], [284, 150]], '#5a4a48', 4);
        // 锅，正面切开看得见里面的金子
        poly([[204, Y - 22], [276, Y - 22], [266, Y + 6], [214, Y + 6]], '#4a4044'); oval(240, Y - 22, 36, 8, '#5f5458'); const mm = m ? ramp(s, 3, 6) : 0; oval(240, Y - 21, 31, 6, mm > 0.02 ? `rgba(255,206,96,${mm})` : '#3a3034'); if (mm > 0.02) { glow(240, Y - 24, 64, 0.6 * mm, '255,200,100'); oval(232, Y - 22, 10, 2, `rgba(255,246,206,${mm})`); }
        if (m) for (let n = 0; n < 5; n++) { const t = cl((s - 0.2 - n * 0.4) / 0.7), sink = ramp(s, 2.6 + n * 0.3, 4.6 + n * 0.3), x = 220 + n * 10, y = lerp(92, Y - 28, t * t); if (t > 0 && sink < 0.98) put(x, y + sink * 8, 1, () => { g.beginPath(); g.ellipse(0, 0, n % 2 ? 7 : 4.6, (n % 2 ? 7 : 4.6) * (1 - 0.8 * sink), 0, 0, 6.3); g.strokeStyle = AU; g.lineWidth = 2.8; g.stroke(); }); }
        person('smith', 156, 256, { face: 1, lean: 0.12, h1: m && s < 2.6 ? [60, -112] : [40, -76 + Math.sin(now * 2) * 2], h2: [34, -66], breath: br(now) }); person('ekron', 372, 258, { face: -1, h1: [12, -66], breath: br(now, 2) }); person('seer', 336, 254, { face: -1, breath: br(now, 1) });
        box(60, 214, 56, 10, '#8a5a3a', 2); box(66, 224, 6, 30, '#6d4530'); box(104, 224, 6, 30, '#6d4530'); oval(82, 210, 9, 6, '#a8683f'); mouse(98, 214, 0.34, { c: '#a8683f', d: '#7d482a' });
      });
    },
    /** 手心里的第一只金老鼠 */
    palm({ now, p }) {
      const v = cam(p, now); wash(['#3a2028', '#7a3f30', '#b8683c']);
      lens(v, 1, () => { glow(200, 130, 230, 0.5, '255,190,100'); limb([[-260, 330], [40, 236]], '#5d463c', 86); const q = '#9a6240', d = '#7d4c30'; limb([[20, 242], [96, 214]], q, 58); poly([[84, 184], [250, 176], [284, 190], [270, 222], [120, 246], [82, 236]], q); limb([[92, 200], [250, 188]], q, 24); for (let n = 0; n < 4; n++) limb([[246, 190 + n * 10], [318 - n * 12, 180 + n * 13], [340 - n * 16, 172 + n * 15]], n % 2 ? d : q, 17); limb([[120, 186], [146, 158], [172, 150]], q, 18); limb([[130, 218], [240, 206]], d, 3);
        const b = Math.sin(now * 1.4) * 1; oval(206, 187 + b, 46, 6, 'rgba(60,20,10,.3)'); mouse(206, 186 + b, 2.5); oval(196, 150 + b, 14, 5, 'rgba(255,240,190,.7)', -0.1); for (let n = 0; n < 5; n++) { const u = ov(now * 0.3 + n / 5); limb([[176 + n * 16, 138 - u * 46], [180 + n * 16 + Math.sin(now * 2 + n) * 4, 122 - u * 46]], `rgba(255,226,170,${0.4 * Math.sin(Math.PI * u)})`, 2.4); } });
    },
    /** 从前的埃及：法老站在高台上，看以色列人走出去 */
    egypt({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [290, 130, 20], hills: null });
      lens(v, 0.5, () => { flat(196, '#c98f5e'); poly([[230, 198], [310, 116], [392, 198]], '#b0704e'); poly([[310, 116], [392, 198], [330, 198]], '#8f5742'); poly([[360, 198], [414, 146], [470, 198]], '#a8694a'); });
      lens(v, 1, () => { flat(222, '#d3a06a'); for (let n = 0; n < 22; n++) { const u = ov(now * 0.018 + n / 22), x = lerp(56, 470, u), k = lerp(0.72, 0.4, u); mini(x, lerp(268, 222, u), k, n, { step: now * 5 + n }); } box(-1500, 206, 1590, 200, '#e0bd84'); box(-1500, 200, 1600, 10, '#f0d8a4'); for (const x of [-60, -190]) { box(x, -400, 36, 604, '#d3a870'); box(x - 4, 184, 44, 16, '#b88a54'); box(x, 60, 36, 8, '#2f7fa0'); box(x, 72, 36, 5, '#c2413c'); } person('pharaoh', 46, 201, { k: 1.05, face: 1, h1: [18, -58], breath: br(now) }); });
    },
    pasture({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 26, 15], hills: ['#a9b57e', '#94a468'], y: 194 });
      lens(v, 1, () => { flat(206, '#a3b368'); flat(232, '#93a55a'); for (let n = 0; n < 50; n++) { const x = -420 + n * 25, y = 222 + RN[n] * 66; limb([[x, y], [x + 2, y - 7]], '#7f914a', 2); } S.tree(34, 222, 1.05); const L = ramp(p.lead, 0.05, 1) * (B.p.lead > 0.5 ? 1 : 0), w = B.p.lead > 0.5 ? s * 26 : 0; cow(262, 240, 1, now, { face: 1 }); cow(112, 250, 1, now + 1, { c: '#8f5a40', d: '#70432f', low: B.p.lead > 0.5 ? 0 : 0.9 }); const go = B.p.lead > 0.5 && s < B.dur; calf(176 + w + 30 * L, 268, now, { go, face: L > 0.02 ? 1 : 1 }); calf(252 + w + 30 * L, 272, now + 2, { go, face: L > 0.02 ? 1 : -1 }); if (B.p.lead > 0.5) { person('ph4', 330 + w, 274, { step: go ? now * 5 : null, face: 1, h1: [16, -48], h2: [-20, -46] }); limb([[310 + w, 228], [314 + w - 4, 240]], '#e8cf9a', 2); } });
    },
    /** 祭司说的那个办法：一条岔路，左边回家，右边去以色列 */
    plan({ s, now, p, B }) {
      const v = cam(p, now); wash(['#f0dcae', '#e6c48c', '#d9a86a']);
      lens(v, 0.6, () => { S.ridge(176, 22, '#cf9a60', 0.013, 2); });
      lens(v, 1, () => {
        flat(196, '#c98f56'); const R = (q, c, w) => limb(q, c, w); R([[200, 330], [200, 262], [150, 236], [70, 226], [10, 220]], '#f0d8a4', 26); R([[200, 330], [200, 262], [250, 226], [330, 200], [390, 178]], '#f0d8a4', 26);
        put(-4, 224, 0.62, () => { box(-50, -66, 100, 66, '#a87a52'); poly([[-66, -62], [0, -104], [66, -62]], '#7a5238'); box(-26, -42, 52, 42, '#3a2822'); }); calf(18, 238, now, { face: 1 }); calf(44, 246, now + 2, { face: 1 });
        for (const [x, y, k] of [[392, 178, 0.62], [430, 180, 0.7], [364, 172, 0.5], [416, 166, 0.55]]) house(x, y, k); 
        const w = p.way, H0 = w < 0.5, u = Math.abs(w - 0.5) * 2, x = H0 ? lerp(200, 134, u) : lerp(200, 300, u), y = H0 ? lerp(284, 238, u) : lerp(284, 220, u) , go = u > 0.02 && u < 0.98, wob = H0 ? Math.sin(now * 5) * 0.05 * (go ? 1 : 0) : 0, f1 = H0 && u > 0.02 ? -1 : 1; put(x, y + 6, 0.52, () => { cart(-60, 0, 1, (x - 200) / 12, { shine: 0.6 }); pair(90, -2, 1, now, 1, { go }); }, wob, f1);
      });
    },
    way({ s, now, p, B }) {
      const v = cam(p, now), sp = 26, o = now * sp; sky('day', v, now, { sun: [330, 30, 15], hills: ['#a9b07e', '#94a068'], y: 194 });
      lens(v, 1, () => {
        flat(208, '#b3b46a'); flat(232, '#e0c48e'); flat(276, '#b3b46a'); limb([[-1500, 248], [1900, 248]], '#c9a870', 3); limb([[-1500, 266], [1900, 266]], '#c9a870', 3);
        for (let n = 0; n < 44; n++) { const x = -640 + ov((n * 39 - o) / 1720) * 1720; if (n % 9 === 0) bush(x, 226, 0.9); else limb([[x, 232], [x + 3, 221]], '#8f9a4c', 2.6); limb([[x + 20, 290], [x + 24, 276]], '#8a9a4a', 3); }
        if (p.fork > 0.02) for (let n = 0; n < 4; n++) { const x = -640 + ov((n * 430 + 300 - o) / 1720) * 1720; poly([[x, 234], [x + 60, 234], [x + 190, 208], [x + 168, 208]], '#e0c48e'); }
        const X = 176; pair(X + 150, 260, 1, now, 1, { go: 1, toss: 0.25 }); cart(X, 262, 1, now * sp / 24); lords(262, now, [-88, -52, 34, -14, -128], (n) => ({ step: now * 4.6 + n * 1.3, nod: n === 2 ? 0.12 : 0.03 }));
        if (Math.sin(now * 1.1) > 0.2) for (let n = 0; n < 3; n++) { const a = (Math.sin(now * 1.1) - 0.2) * 0.8; limb([[388 + n * 9, 190 - n * 5], [394 + n * 11, 186 - n * 9]], `rgba(120,70,40,${a})`, 2.4); }
      }); S.dust(272, now, 0.08);
    },
    /** 边界的坡上：五个首领，远处麦田里一道烟 */
    border({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 30, 14], hills: ['#a3b07e', '#8fa069'], y: 184 });
      lens(v, 0.6, () => { flat(192, '#dcb95e'); for (let n = 0; n < 5; n++) house(300 + n * 26, 190 - (n % 2) * 4, 0.34); oval(214, 208, 11, 6, '#a08c7c'); glow(214, 202, 26, 0.7, '255,224,140'); blaze(186, 210, 9, 9, now); smoke(186, 200, now, 1.6, 0.5); });
      lens(v, 1, () => { poly([[-1500, 236], [-100, 232], [120, 240], [330, 252], [1900, 260], [1900, 900], [-1500, 900]], '#a3955c'); poly([[-1500, 252], [100, 250], [1900, 280], [1900, 900], [-1500, 900]], '#8f8350'); const lv = B.p.leave > 0.5, xs = [58, 98, 196, 246, 292], xl = xs.map((x, n) => (lv ? x - Math.max(0, s - (n === 2 ? 3 : 0)) * (n === 2 ? 14 : 24) : x)); lords(258, now, xl, (n) => { const m = lv && s > (n === 2 ? 3 : 0); return { face: m ? -1 : 1, step: m && s < B.dur ? now * 5 + n : null, h1: n === 2 && !m ? [12, -66] : null }; }); });
    },
    /** 石头上的箱子打开着，五座城的金器 */
    gold({ s, now, p }) {
      const v = cam(p, now); wash(['#8fb8c0', '#c9cfae', '#e8cf8a']);
      lens(v, 1, () => { wheat(-300, 700, 196, 60, now); box(-1600, 194, 3600, 800, '#a08c7c'); box(-1600, 190, 3600, 12, '#bcaa98'); for (let n = 0; n < 20; n++) limb([[-300 + n * 50, 226 + RN[n] * 40], [-280 + n * 50, 230 + RN[n] * 40]], '#83705f', 2); for (let n = 0; n < 5; n++) { const x = 72 + n * 64, a = ramp(s, 0.3 + n * 0.7, 0.9 + n * 0.7); if (a > 0.01) { oval(x, 213, 26, 5, 'rgba(50,30,20,.25)'); mouse(x + 6, 212 - (1 - a) * 30, 0.95 * a); lump(x, 246 - (1 - a) * 30, 0.95 * a); glow(x, 200, 34, 0.35 * a, '255,226,140'); } } });
    },
    climb({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 140, 16], hills: ['#7f5a80', '#6b4a70'], y: 200 });
      lens(v, 1, () => { poly([[-1500, 268], [40, 262], [330, 150], [560, 112], [1900, 100], [1900, 900], [-1500, 900]], '#8f7a5a'); limb([[-400, 274], [40, 270], [326, 160], [560, 122]], '#c9a87c', 15); for (const [x, y, k] of [[360, 144, 0.7], [410, 134, 0.8], [462, 124, 0.7], [300, 170, 0.5]]) house(x, y, k, 1, '#c9a07c', '#a37e60'); for (const [x, y] of [[170, 296], [312, 262], [10, 300]]) S.tree(x, y + 14, 0.6, '#5f7a4a', '#4a6238'); const u = cl(s / B.dur), X = lerp(60, 236, u), Y = (x) => lerp(268, 160, cl((x - 40) / 286)); ['man', 'brother2'].forEach((w, n) => { const x = X - n * 42; person(w, x, Y(x) + 2, { k: 0.72, step: s < B.dur ? now * 7.5 + n * 2 : null, lean: 0.3, h1: [18, -56], h2: [-10, -50] }); }); });
    },
    /** 基列耶琳：山上的人往下看 */
    hill({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 142, 15], hills: ['#7f5a80', '#6b4a70'], y: 186 });
      lens(v, 0.55, () => { flat(192, '#b8885c'); wheat(-200, 420, 206, 8, now); oval(120, 212, 9, 5, '#a08c7c'); glow(120, 206, 34, 0.9, '255,224,140'); oval(120, 206, 2.4, 2, '#fff0c0'); });
      lens(v, 1, () => { poly([[-1500, 300], [120, 282], [196, 244], [260, 234], [1900, 230], [1900, 900], [-1500, 900]], '#7d6a50'); for (const [x, k] of [[300, 1.5], [420, 1.7], [540, 1.5]]) house(x, 238, k, 1, '#c9a07c', '#a37e60'); [['elder', 212, 0], ['woman2', 250, 1], ['benjamin', 344, 2], ['man2', 386, 3]].forEach(([w, x, n]) => person(w, x, 252 + (n % 2) * 6, { face: -1, h1: n === 2 ? [16, -100] : n === 0 ? [14, -62] : null, breath: br(now, n) })); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
