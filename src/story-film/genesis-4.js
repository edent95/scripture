// 《创世记》第 4 章，「讲成故事」的写法：该隐的礼物没有被看中，他听见过警告，还是在田里杀了弟弟；种地的人从此没有了地。
// 杀人那一刻只画晃动的庄稼、惊飞的鸟和掉在地上的牧杖。上帝只画上面来的光；记号没有形状，只是落在他身上不散的一点光。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加老了的样子和该隐的后代。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const look = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const flatLook = (c, more = {}) => ({ skin: c, hair: c, top: c, edge: c, cloth: c, shade: c, sash: c, far: c, gown: 1, ...more });
/** 亚当、夏娃穿的还是第 3 章末尾那两件皮衣 */
const SKINS = { adam: { ...FOLK.adam, top: '#b98d5a', cloth: '#b98d5a', shade: '#94703f', sash: '#6b4a30', edge: '#ecdcb8', gown: 1 }, eve: { ...FOLK.eve, top: '#c9a878', cloth: '#c9a878', shade: '#a28352', sash: '#6b4a30', edge: '#efe2c4', gown: 1 } };
const MORE = {
  adam: SKINS.adam, eve: SKINS.eve, adamold: { ...SKINS.adam, hair: '#e2dace', beard: 1 }, eveold: { ...SKINS.eve, hair: '#cfc6ba' },
  cainold: { ...FOLK.cain, beard: '#2b2024' }, wife: look('#a8714a', '#2a1a18', '#8f7f9a', '#6f6079', '#d9b98a', { wrap: '#c3b4cc', band: '#8f7f9a' }),
  lamech: look('#96603c', '#17131a', '#8c2f35', '#6b2229', '#d9a24a', { beard: '#17131a', edge: '#f0b451' }), adah: look('#ad7449', '#2a1a18', '#4f8a86', '#3a6b68', '#e9dcc0', { wrap: '#a9cfc8', band: '#4f8a86' }), zillah: look('#a26a44', '#2a1a18', '#b9793f', '#955d2c', '#f0d9a0', { wrap: '#e9c08c', band: '#b9793f' }),
  jabal: look('#9a623f', '#2a1c1a', '#8a8f5a', '#6b7042', '#c98a4a', { beard: '#2a1c1a' }), jubal: look('#b07850', '#2f2019', '#c9823f', '#a3652c', '#3f6f8f'), piper: look('#a56b45', '#2a1c1a', '#4f7f9a', '#3b6279', '#e0b060'), tubal: look('#a26a44', '#1d1518', '#5b4a48', '#443736', '#a8662c', { gown: 0 }),
  seth: look('#a86f48', '#33221c', '#c9b06a', '#a58d4a', '#4f8a78'), enosh: look('#b57c55', '#2a1a18', '#7fa6b0', '#5f8690', '#e9dcc0'),
  far: flatLook('#5a4256'), ghost: flatLook('#c58f86'), shade: flatLook('#4a2a30'), row: flatLook('#6a4a66'), rowold: flatLook('#6a4a66', { beard: '#6a4a66' }),
};

const START = {
  soil: { cx: 190, cy: 140, z: 1, full: 1 },
  home: { cx: 190, cy: 150, z: 1, f: 0, hold: 1 },
  farm: { cx: 240, cy: 150, z: 0.8, abel: 1, kx: 170, ax: 500 },
  offer: { cx: 200, cy: 150, z: 0.9, kx: -40, ax: 440, down: 0, gl: 0, low: 0 },
  door: { cx: 180, cy: 150, z: 0.9, kx: -20, b: 0, ab: 0, nod: 0.45, turn: 0 },
  grain: { cx: 200, cy: 150, z: 0.95, kx: 60, ax: 150, sh: 0, dk: 0 },
  staff: { cx: 200, cy: 150, z: 1.1 },
  path: { cx: 200, cy: 140, z: 0.8, x: 420 },
  ask: { cx: 200, cy: 150, z: 0.8, ab: 0, kx: 300, kn: 0, nod: 0.2, dry: 0, open: 0, mark: 0 },
  road: { cx: 200, cy: 130, z: 0.7, x: 120, far: 0, mark: 0 },
  nod: { cx: 200, cy: 150, z: 1, w: 0.15, c: 0 },
  town: { cx: 60, cy: 150, z: 1.1 },
  boast: { cx: 200, cy: 150, z: 0.95, sh: 0, arm: 0 },
  call: { cx: 200, cy: 150, z: 1.2, up: 0 },
  line: { cx: 60, cy: 140, z: 1.1 },
};
export const BEATS = chain(START, [
  ['该隐的手上总有土', 'soil', 6, { cx: 186, cy: 146, z: 1.35 }],
  ['和得到的得读音相近', 'home', 7, { m: 'baby', sky: 'dawn', cx: 214, cy: 168, z: 1.7 }],
  ['该隐有弟弟了', 'home', 6, { m: 'two', sky: 'day', cx: 240, cy: 172, z: 1.75 }],
  ['弟弟学走路，摔倒了', 'home', 7, { m: 'fall', sky: 'day', cx: 240, cy: 188, z: 1.95, f: 1 }],
  ['羊走到哪里，他跟到哪里', 'farm', 7, { sky: 'day', cx: 500, cy: 140, z: 1.25 }],
  ['那片地，他一垄一垄都认得', 'farm', 7, { cx: 170, cy: 168, z: 1.5 }],
  ['该隐装了满满一筐', 'offer', 7, { kx: 96, cx: 110, cy: 158, z: 1.35 }],
  ['他带来的是羊群里头一胎生的羊', 'offer', 7, { kx: 96, ax: 318, down: 1, cx: 290, cy: 160, z: 1.4 }],
  ['两兄弟把礼物放下', 'offer', 6, { cx: 206, cy: 128, z: 0.85 }],
  ['耶和华看中了亚伯', 'offer', 7, { gl: 1, cx: 276, cy: 150, z: 1.25 }],
  ['该隐的那一筐，没有', 'offer', 6, { cx: 116, cy: 186, z: 2.1 }],
  ['他非常生气，脸沉了下来', 'offer', 7, { low: 1, cx: 100, cy: 146, z: 2.7 }],
  ['该隐一个人往家走', 'door', 7, { kx: 110, cx: 190, cy: 146, z: 0.8 }],
  ['不就可以抬起头来吗', 'door', 7, { kx: 110, ab: 1, nod: 0.12, cx: 124, cy: 140, z: 1.6 }],
  ['罪就趴在门口', 'door', 7, { b: 1, ab: 0.7, cx: 220, cy: 158, z: 1.15 }],
  ['像一头野兽，伏低了身子', 'door', 6, { cx: 296, cy: 196, z: 2.4 }],
  ['事情还没有发生', 'door', 7, { cx: 190, cy: 160, z: 1.35, ab: 0.35, nod: 0, turn: 1 }],
  ['跟他说了话', 'farm', 6, { sky: 'day', talk: 1, kx: 446, ax: 500, cx: 474, cy: 140, z: 1.7 }],
  ['这里只留下一个空白', 'farm', 6, { cx: 420, cy: 80, z: 0.62 }],
  ['庄稼长得很高', 'grain', 7, { kx: 190, ax: 280, cx: 226, cy: 150, z: 1.15 }],
  ['扑向他弟弟亚伯', 'grain', 7, { sh: 1, dk: 1, kx: 262, ax: 286, cx: 260, cy: 120, z: 0.8 }],
  ['亚伯的牧杖掉在地上', 'staff', 6, { cx: 200, cy: 176, z: 1.6 }],
  ['羊群还在坡上', 'farm', 6, { sky: 'dusk', abel: 0, kx: -900, cx: 540, cy: 140, z: 1.2 }],
  ['从田里走回来的', 'path', 7, { x: 190, cx: 200, cy: 146, z: 1 }],
  ['你弟弟亚伯在哪里', 'ask', 6, { kx: 206, ab: 0.7, cx: 206, cy: 110, z: 0.72 }],
  ['该隐停住了', 'ask', 7, { ab: 0.8, cx: 206, cy: 152, z: 1.6, nod: 0.05 }],
  ['难道我是看守我弟弟的人吗', 'ask', 7, { away: 1, cx: 200, cy: 142, z: 2.4, nod: 0.25 }],
  ['羊在黑地里叫', 'ask', 6, { away: 1, cx: -40, cy: 140, z: 1.1, ab: 0.2 }],
  ['你弟弟的血从土地里向我呼喊', 'ask', 7, { away: 0, cx: 206, cy: 140, z: 1.15, ab: 1, nod: 0.1 }],
  ['这是他天天翻的土', 'ask', 6, { cx: 212, cy: 230, z: 2.9, nod: 0.6, ab: 0.8 }],
  ['这土地张开了口', 'ask', 7, { open: 1, cx: 240, cy: 190, z: 1.5, nod: 0.5 }],
  ['它不会再把它的力气给你', 'ask', 8, { dry: 1, cx: 170, cy: 156, z: 0.85, nod: 0.3 }],
  ['他蹲下去，抓起一把土', 'soil', 7, { dusk: 1, full: 0, cx: 192, cy: 158, z: 1.5 }],
  ['我的罪罚太重', 'ask', 6, { hold: 1, dry: 1, open: 1, kx: 206, kn: 1, nod: 0.4, ab: 0.8, cx: 210, cy: 180, z: 1.8 }],
  ['他望着外面那一大片空地', 'road', 7, { x: 124, cx: 220, cy: 116, z: 0.66 }],
  ['在田野里遇上一个人', 'road', 7, { far: 1, x: 124, cx: 244, cy: 156, z: 1.15 }],
  ['要受七倍的报应。」', 'ask', 7, { hold: 1, dry: 1, open: 1, kx: 206, kn: 1, nod: -0.15, ab: 1, cx: 206, cy: 132, z: 1.05 }],
  ['耶和华给该隐立了一个记号', 'ask', 7, { mark: 1, nod: 0.15, cx: 208, cy: 186, z: 2.3 }],
  ['该隐把锄头留在地头', 'ask', 7, { leave: 1, kn: 0, kx: 372, ab: 0.2, cx: 304, cy: 172, z: 1.35, nod: 0.15 }],
  ['他离开耶和华的面前', 'road', 8, { x: 330, mark: 1, cx: 300, cy: 140, z: 0.9 }],
  ['该隐有了妻子', 'nod', 7, { m: 'family', cx: 232, cy: 176, z: 1.6 }],
  ['他把石头一块一块垒起来', 'nod', 7, { w: 0.55, cx: 120, cy: 172, z: 1.8 }],
  ['他建了一座城', 'nod', 8, { w: 1, c: 1, cx: 210, cy: 120, z: 0.7 }],
  ['城里有一个人叫拉麦', 'town', 7, { m: 'lamech', cx: 196, cy: 152, z: 1.3 }],
  ['拉麦有三个儿子', 'town', 8, { cx: 456, cy: 156, z: 1 }],
  ['还有一个打铜，打铁', 'town', 7, { cx: 790, cy: 164, z: 1.5 }],
  ['侧耳听我的话', 'boast', 7, { cx: 206, cy: 160, z: 1.25, sh: 0.3, arm: 0.6 }],
  ['屋里很静，只有火在响', 'boast', 6, { cx: 292, cy: 178, z: 2, arm: 0 }],
  ['杀拉麦的就要受七十七倍', 'boast', 7, { sh: 1, arm: 1, cx: 200, cy: 118, z: 0.8 }],
  ['当年是耶和华说的', 'road', 7, { x: 330, mark: 1, cx: 326, cy: 170, z: 1.9 }],
  ['又只剩下两个人', 'home', 7, { m: 'old', sky: 'dusk', cx: 220, cy: 136, z: 0.95 }],
  ['跟给字读音相近', 'home', 6, { m: 'seth', sky: 'dawn', cx: 216, cy: 172, z: 1.9 }],
  ['她的三个儿子都在', 'home', 7, { m: 'three', sky: 'dawn', cx: 212, cy: 118, z: 1 }],
  ['人开始呼求耶和华的名', 'call', 8, { up: 1, cx: 200, cy: 118, z: 0.9 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, stars, ridge, flat, sky, above, tent, bush, rock, sheep, staff, house } = S;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 3900, 2400); } };
  const frac = (x) => ((x % 1) + 1) % 1;
  const mixc = (a, b, k) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], cl(k)))).join(',')})`;
  /** 锄头：柄从 a 到 b，头在 b。以人的脚底为原点，跟着人的朝向 */
  const hoe = (x, y, f, a, b, turn = 1) => put(x, y, 1, () => { limb([a, b], '#8a5a34', 3.4); const t = Math.atan2(b[1] - a[1], b[0] - a[0]) + 1.5 * turn; poly([[b[0] - 2, b[1] - 3], [b[0] + 3, b[1] + 2], [b[0] + Math.cos(t) * 19 + 4, b[1] + Math.sin(t) * 19 + 1], [b[0] + Math.cos(t) * 19 - 4, b[1] + Math.sin(t) * 19 - 2]], '#6b5a50'); }, 0, f);
  const FRUIT = ['#c9563f', '#e0a040', '#7a9a4a', '#8a4a6a', '#d9b45a'];
  const basket = (x, y, k, full = 1) => put(x, y, k, () => { if (full) { for (let n = -2; n <= 2; n++) { limb([[n * 5, -14], [n * 8, -38 + Math.abs(n) * 3]], '#cfa24a', 2); oval(n * 8, -42 + Math.abs(n) * 3, 2.6, 6, '#f0cf74', n * 0.15); } for (let n = 0; n < 7; n++) oval(-15 + n * 5, -18 - (n % 2) * 5, 5.4, 5.2, FRUIT[n % 5]); } poly([[-22, -17], [22, -17], [16, 4], [-16, 4]], '#a8743f'); for (let n = 0; n < 3; n++) limb([[-20 + n * 2, -11 + n * 5], [20 - n * 2, -11 + n * 5]], '#855827', 1.8); limb([[-22, -17], [22, -17]], '#d3a363', 3.4); });
  const bundle = (x, y, k = 1, c = '#efe3c8', d = '#d2c19c', rot = -0.25) => put(x, y, k, () => { oval(0, 0, 14, 8, c); poly([[-12, -2], [2, 7], [-6, 8]], d); limb([[-4, -7], [3, 6]], d, 2); oval(12, -4, 6, 6, '#b57c55'); g.beginPath(); g.arc(12, -4, 6.6, Math.PI * 0.9, Math.PI * 1.9); g.strokeStyle = c; g.lineWidth = 3.4; g.stroke(); }, rot);
  /** 亚当一家的屋子：石头垒的墙、草顶；door 门里亮多少 */
  const cabin = (x, y, k, lit = 0, dk = 0) => put(x, y, k, () => {
    const c = mixc([184, 150, 112], [70, 62, 92], dk), d = mixc([150, 118, 86], [54, 48, 76], dk), r = mixc([202, 164, 92], [84, 74, 100], dk), r2 = mixc([168, 130, 66], [66, 58, 84], dk);
    box(-74, -92, 148, 92, c, 4); for (let n = 0; n < 16; n++) box(-68 + RN[n + 5] * 116, -84 + RN[n + 25] * 72, 18, 8, d, 4);
    poly([[-94, -84], [-52, -134], [54, -134], [96, -84]], r); for (let n = 0; n < 10; n++) limb([[-50 + n * 11, -132], [-84 + n * 19, -86]], r2, 2.4); limb([[-94, -84], [96, -84]], r2, 5);
    box(-22, -72, 50, 72, lit > 0.02 ? mixc([44, 32, 40], [255, 200, 118], lit) : '#2c2028', 4); limb([[-23, 0], [-23, -73], [29, -73], [29, 0]], '#5d3d2c', 5); if (lit) glow(3, -34, 110, 0.5 * lit, '255,190,110');
  });
  /** 高高的庄稼。tall 高，sh 晃得多厉害，at 从哪里晃开 */
  const crop = (x0, x1, y, tall, now, sh = 0, at = 0, c = ['#c9983a', '#dfb452', '#f0cf74']) => { for (let x = x0; x < x1; x += 8) { const i = Math.abs(Math.round(x / 8)) % 200, near = Math.exp(-(((x - at) / 70) ** 2)) * sh, w = Math.sin(now * 1.2 + x * 0.025) * 6 + near * Math.sin(now * 15 + x) * 17, h = tall * (0.82 + RN[i] * 0.3), yy = y + RN[i + 50] * 7; limb([[x, yy], [x + w * 0.35, yy - h * 0.5], [x + w, yy - h]], c[i % 2], 2.8); oval(x + w, yy - h - 5, 3, 7.4, c[2], 0.2 + w * 0.02); } };
  /** 地里一垄一垄的苗；dry 1 枯死 */
  const rows = (x0, x1, dry, now, skip = [-999, -999]) => { for (let r = 0; r < 3; r++) for (let x = x0; x < x1; x += 26) { const i = Math.abs(Math.round(x / 26 + r * 7)) % 150, X = x + r * 9, y = 238 + r * 17; if (X > skip[0] && X < skip[1]) continue; const k = 0.8 + r * 0.2, h = lerp(24, 11, dry) * k * (0.8 + RN[i] * 0.4), b = lerp(Math.sin(now * 1.1 + x) * 1.6, 11 * k, dry), c = mixc([98, 140, 74], [142, 108, 70], dry), d = mixc([124, 166, 88], [162, 126, 82], dry); oval(X, y + 1, 14, 3, 'rgba(60,36,28,.28)'); limb([[X, y], [X + b * 0.4, y - h], [X + b, y - h * lerp(1.15, 0.55, dry)]], c, 2.6); for (const q of [-1, 1]) oval(X + q * 6 * k + b * 0.4, y - h * 0.62, 6.4 * k, lerp(2.8, 1.4, dry) * k, d, q * lerp(-0.5, 0.9, dry)); } };
  /** 只写成一笔的野兽，伏着，头朝左 */
  const beast = (x, y, k, now, a) => fade(a, () => put(x, y, k, () => { const b = Math.sin(now * 1.5) * 1.6; g.beginPath(); g.moveTo(-84, 0); g.quadraticCurveTo(-86, -7, -74, -7); g.lineTo(-54, -8); g.quadraticCurveTo(-74, -7, -76, -13); g.lineTo(-73, -19); g.lineTo(-52, -27); g.lineTo(-30, -38); g.lineTo(-37, -27); g.quadraticCurveTo(-26, -48 - b, -8, -48 - b); for (const [x, y] of [[-5, -51], [-2, -46], [2, -48], [5, -42], [9, -43], [12, -37], [16, -37], [20, -32]]) g.lineTo(x, y - b); g.bezierCurveTo(30, -28 - b, 50, -50 - b, 60, -16); g.quadraticCurveTo(74, -2, 96, -14 + Math.sin(now * 1.1) * 4); g.quadraticCurveTo(102, -17, 100, -10); g.quadraticCurveTo(82, 5, 58, 0); g.closePath(); g.fillStyle = '#17101c'; g.fill(); }));
  /** 立着的牧杖在手里 */
  const crook = (x, y, h) => staff(x, y, h, 1);
  const birds = (x, y, now, s, a) => { if (a <= 0.02) return; for (let n = 0; n < 9; n++) { const u = s * (34 + RN[n] * 26), X = x + (RN[n + 9] - 0.4) * 70 + u * (RN[n + 20] - 0.35) * 2, Y = y - u - RN[n + 30] * 26, w = Math.sin(now * 13 + n * 2) * 5; limb([[X - 8, Y - w], [X, Y], [X + 8, Y - w]], `rgba(40,28,44,${a})`, 2.6); } };
  /** 落在人身上不散的光：记号没有形状 */
  const marked = (x, y, a) => { glow(x, y - 62, 84, 0.6 * a, '255,232,176'); };
  /** 夏娃披在背后的长发，和第 2、3 章同一种画法 */
  const hairOn = (x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, breath = 0 } = {}, front = 1, col = '#3a221c', shine = '#54342a') => put(x, y, k, () => {
    const hip = [-4 * sit, lerp(-47, -seat, sit)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], t = lean * 0.55 + nod, hd = [sh[0] + Math.sin(t) * 15, sh[1] - Math.cos(t) * 15], c = Math.cos(lean), s = Math.sin(lean);
    const at = (u, w) => [lerp(hip[0], sh[0], u) + c * w, lerp(hip[1], sh[1], u) + s * w], h = (a, b) => [hd[0] + a * Math.cos(t) - b * Math.sin(t), hd[1] + a * Math.sin(t) + b * Math.cos(t)];
    const curve = (p) => { g.beginPath(); g.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const q = p[(i + 1) % p.length]; g.quadraticCurveTo(...p[i], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } g.closePath(); g.fillStyle = col; g.fill(); };
    curve([h(-6, -6), h(-14, 2), at(1, -15), at(0.4, -15), at(-0.05, -11), at(0.1, -4), at(0.8, -6), h(-3, 8)]);
    if (front) { curve([h(-6, 4), at(1.18, 0), at(1.05, 13), at(0.7, 14.5), at(0.3, 12), at(-0.06, 9), at(-0.02, 0), at(0.3, -6), at(0.8, -9)]); limb([at(1, 5), at(0.6, 9), at(0.12, 5)], shine, 1.3); limb([at(1, -2), at(0.6, 2), at(0.1, -2)], shine, 1.3); }
  }, 0, face);
  const eveAt = (w, x, y, o = {}) => { person(w, x, y, o); const old = w === 'eveold'; hairOn(x, y, o, 0, old ? '#cfc6ba' : '#3a221c', old ? '#e6dfd4' : '#54342a'); };
  return {
    /** 近看：一只捧着土的手 */
    soil({ now, p, B }) {
      const v = cam(p, now), dk = B.p.dusk ? 1 : 0; wash(dk ? ['#2f2352', '#7d4672', '#c47a5e'] : ['#7fb4cc', '#c3d6cc', '#ecdcae']);
      lens(v, 0.5, () => { ridge(150, 20, dk ? '#5f3d5c' : '#8aa57e', 0.012, 2); flat(158, dk ? '#5a3f42' : '#9a6f4a'); for (let r = 0; r < 5; r++) limb([[-700, 172 + r * 22], [1100, 168 + r * 25]], dk ? '#4a3338' : '#855c3b', 5 + r); });
      lens(v, 1, () => {
        const sk = FOLK.cain.skin, dkk = '#7a4c30', b = Math.sin(now * 1.1) * 1.4, f = p.full;
        put(0, b, 1, () => {
          for (let n = 0; n < 34; n++) { const u = frac(now * 0.75 + RN[n]), on = dk ? cl(f * 1.6) : 0; if (on > 0.03) oval(168 + RN[n + 40] * 58, 180 + u * 130, 2 + RN[n + 80] * 2, 2.4 + RN[n + 80] * 2, `rgba(82,54,42,${on * (1 - u * 0.5)})`); }
          // 袖口和前臂
          limb([[-60, 236], [92, 172]], sk, 38); poly([[-190, 236], [-34, 180], [-12, 236], [-160, 330]], FOLK.cain.cloth); limb([[-34, 180], [-12, 236]], '#e8cf9a', 5);
          // 另一侧的手指，在土后面
          for (let n = 0; n < 4; n++) limb([[196 + n * 9, 160], [232 + n * 6, 146 - n * 4]], dkk, 14);
          if (f > 0.02) { g.beginPath(); g.moveTo(122, 160); g.quadraticCurveTo(146, 160 - 44 * f, 176, 160 - 50 * f); g.quadraticCurveTo(214, 160 - 44 * f, 236, 158); g.closePath(); g.fillStyle = '#5a3a2c'; g.fill(); for (let n = 0; n < 14; n++) oval(142 + RN[n + 100] * 76, 156 - RN[n + 120] * 28 * f, 4, 3, n % 2 ? '#704a36' : '#48302a'); }
          // 手掌，手心朝上
          g.beginPath(); g.moveTo(84, 154); g.quadraticCurveTo(120, 158, 150, 164); g.quadraticCurveTo(200, 174, 238, 152); g.quadraticCurveTo(252, 144, 256, 153); g.quadraticCurveTo(254, 172, 226, 186); g.quadraticCurveTo(180, 206, 130, 200); g.quadraticCurveTo(104, 194, 84, 194); g.closePath(); g.fillStyle = sk; g.fill();
          limb([[206, 176], [240, 160]], dkk, 2); limb([[198, 186], [230, 174]], dkk, 2); limb([[122, 168], [146, 154], [166, 154]], sk, 15); limb([[130, 176], [150, 164], [166, 162]], dkk, 1.8);
          for (let n = 0; n < 20; n++) oval(96 + RN[n + 150] * 140, 172 + RN[n + 170] * 20, 1 + RN[n] * 2.2, 1.2 + RN[n], 'rgba(66,42,32,.6)'); // 沾着的土
          if (!dk) { limb([[178, 114], [180, 92], [176, 78]], '#6f9a4a', 4); oval(166, 80, 13, 5.6, '#86b45c', 0.5); oval(188, 74, 13, 5.6, '#7aa650', -0.6); }
        });
      });
    },
    /** 亚当和夏娃的家门口 */
    home({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, k = B.p.sky, br = Math.sin(now * 1.2) * 0.5, old = m === 'old' || m === 'seth' || m === 'three';
      sky(k, v, now, { sun: m === 'three' ? [204, 128, 15] : k === 'day' ? [320, 30, 14] : k === 'dusk' ? [340, 150, 15] : [330, 120, 15], hills: k === 'day' ? ['#9db59a', '#8aa57e'] : ['#8a6480', '#6e5068'], y: 200 });
      if (m === 'three') lens(v, 0.55, () => { person('ghost', 92, 206, { k: 1.05, face: -1, step: now * 1.6, nod: 0.25, lean: 0.1 }); person('ghost', 316, 206, { k: 1.05, face: 1 }); limb([[336, 206], [336, 112]], '#c58f86', 3.4); g.beginPath(); g.arc(342, 112, 6, Math.PI, TAU + 0.6); g.strokeStyle = '#c58f86'; g.lineWidth = 3.4; g.stroke(); });
      lens(v, 1, () => {
        flat(216, k === 'day' ? '#b99b6c' : k === 'dusk' ? '#8a6456' : '#b58a68'); if (m !== 'three') poly([[60, 234], [150, 234], [420, 320], [40, 320]], k === 'dusk' ? '#9a7260' : '#cbad7c'); for (const [x, q] of [[-120, 1.2], [-60, 0.8], [410, 1], [470, 1.4], [560, 1]]) bush(x, 226, q, k === 'day' ? '#7a9a5c' : '#6b7452');
        if (m !== 'three') cabin(96, 234, 1, k === 'dusk' ? 0.55 : 0); rock(366, 238, 0.9);
        if (m !== 'fall' && m !== 'three') { box(178, 222, 70, 14, '#7a5338', 6); oval(180, 229, 5, 7, '#a87a50'); }
        const A = old ? 'adamold' : 'adam', E = old ? 'eveold' : 'eve';
        if (m === 'baby' || m === 'two' || m === 'seth') {
          eveAt(E, 204, 240, { sit: 1, seat: 20, nod: 0.32, h1: [23, -34 + br], h2: [18, -30 + br], breath: br }); bundle(223, 202 + br * 0.6 - 2, 1);
          if (m === 'two') { person('cain', 252, 240, { k: 0.56, face: -1, nod: 0.05, h1: [34, -62], breath: br }); person(A, 298, 240, { face: -1, nod: 0.16, h1: [20, -46], h2: [16, -42], breath: br }); }
          else person(A, m === 'seth' ? 268 : 270, 240, { face: -1, lean: 0.16, nod: 0.26, h1: [28, -46], breath: br });
        }
        if (m === 'fall') { // 小的坐在地上，大的拉他起来
          const u = p.f, ax = 296, up = ramp(u, 0.45, 1), kx = lerp(214, 256, ramp(u, 0, 0.5)), kk = 0.68, ak = 0.46, seat = lerp(9, 47, up), hand = [lerp(272, 280, up), lerp(214, 206, up)];
          person('abel', ax, 242, { k: ak, face: -1, sit: 1 - up, seat: lerp(9, 14, up), h1: [(ax - hand[0]) / ak, (hand[1] - 242) / ak], breath: br }); void seat;
          person('cain', kx, 242, { k: kk, face: 1, lean: 0.3, nod: 0.16, step: u < 0.45 ? now * 7 : null, h1: u > 0.35 ? [(hand[0] - kx) / kk, (hand[1] - 242) / kk] : null, breath: br }); eveAt(E, 176, 238, { face: 1, nod: 0.12, h1: [16, -56], h2: [14, -52], breath: br });
        }
        if (m === 'old') { eveAt(E, 232, 240, { sit: 1, seat: 20, face: -1, nod: 0.3, breath: br }); person(A, 326, 244, { face: 1, nod: 0.14, breath: br }); hoe(326, 244, 1, [16, 0], [12, -78], -1); }
        if (m === 'three') { box(178, 222, 70, 14, '#7a5338', 6); eveAt(E, 208, 240, { sit: 1, seat: 20, nod: -0.04, h1: [23, -34 + br], h2: [18, -30 + br], breath: br }); bundle(227, 200 + br * 0.6, 1); }
        if (k === 'dusk') dim(0.16);
      });
    },
    /** 该隐的地在左边，亚伯放羊的坡在右边 */
    farm({ s, now, p, B }) {
      const v = cam(p, now), dusk = B.p.sky === 'dusk', br = Math.sin(now * 1.2) * 0.5, talk = B.p.talk;
      sky(dusk ? 'dusk' : 'day', v, now, { sun: dusk ? [330, 128, 15] : [250, 20, 15], hills: dusk ? ['#7a4a68', '#5f3d5c'] : ['#a3bba0', '#8fab84'], y: 198 });
      lens(v, 1, () => {
        const hy = (x) => 226 - 40 * ramp(x, 360, 560) - Math.sin(x * 0.02) * 3;
        const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, hy(x)]); q.push([1900, 1200]); poly(q, dusk ? '#5d5a50' : '#8fae68');
        const f = [[-1500, 1200], [-1500, 228]]; f.push([300, 228], [350, 240], [380, 300], [420, 1200]); poly(f, dusk ? '#5a3f3c' : '#94663f'); for (let r = 0; r < 4; r++) limb([[-1500, 246 + r * 17], [330 + r * 14, 246 + r * 17]], dusk ? '#4b3334' : '#7f5433', 4);
        rows(-420, 330, 0, now, [150, 262]);
        for (const [x, y, k] of [[62, 234, 0.8], [84, 237, 0.7], [74, 226, 0.6], [102, 236, 0.5]]) rock(x, y, k);
        for (let n = 0; n < 40; n++) { const x = 400 + RN[n] * 520, y = hy(x) + 8 + RN[n + 40] * 60; limb([[x - 2, y], [x, y - 6], [x + 2, y]], dusk ? '#6f6b5a' : '#a9c47e', 1.6); }
        const flock = [[430, 20, 0.95, 1], [566, 12, 1, -1], [604, 28, 1.05, 1], [640, 8, 0.9, -1], [686, 24, 1, 1], [742, 10, 0.95, -1], [470, 40, 1.05, 1]];
        flock.forEach(([x, o, k, d], i) => { const up = dusk ? 1 : 0; sheep(x + (up || talk ? 0 : Math.sin(now * 0.3 + i) * 6), hy(x) + o, k, now, dusk ? '#c9b4b4' : '#f2ead9', up ? -1 : d, up ? 0.05 : i % 3 === 2 ? 0 : 0.9 + 0.1 * Math.sin(now * 2 + i)); });
        if (p.abel > 0.5 && !dusk) { person('abel', p.ax, hy(p.ax) + 14, { face: talk ? -1 : 1, step: talk ? null : now * 2.4, h1: [20, -50], breath: br }); const d = talk ? -1 : 1; crook(p.ax + 20 * d, hy(p.ax) + 14, 84); if (!talk) sheep(p.ax + 58, hy(p.ax + 58) + 16, 0.7, now, '#fbf5e8', 1, 0); }
        if (!dusk) {
          if (talk) person('cain', p.kx, hy(p.kx) + 16, { face: 1, nod: 0.02, step: B.p.kx - p.kx > 3 ? now * 7 : null, h1: [24, -56 + Math.sin(now * 2) * 3], breath: br });
          else { const t = Math.sin(now * 2), u = Math.max(0, t); const a = [lerp(17, 14, u), lerp(-34, -60, u)], b = [lerp(46, 40, u), lerp(-4, -84, u)]; hoe(p.kx, 242, 1, [lerp(8, 2, u), lerp(-44, -50, u)], b); person('cain', p.kx, 242, { face: 1, lean: lerp(0.62, 0.2, u), nod: 0.12, h1: [lerp(30, 24, u), lerp(-21, -66, u)], h2: a }); if (t < 0) for (let n = 0; n < 5; n++) oval(p.kx + 46 + (n - 2) * 5, 240 + t * -10 * -RN[n] * 1.4, 2, 2, '#5a3a2c'); }
        }
        if (dusk) dim(0.18);
      });
    },
    /** 两份礼物，两块平石 */
    offer({ now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5, gl = p.gl;
      sky('dawn', v, now, { hills: ['#a88496', '#8a6a80'], y: 206 });
      lens(v, 1, () => {
        const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 228 + ((x - 200) / 420) ** 2 * 22 + Math.sin(x * 0.03) * 1.5]); q.push([1900, 1200]); poly(q, '#a8875f'); for (let n = 0; n < 30; n++) { const x = -260 + RN[n] * 920, y = 250 + RN[n + 30] * 50; limb([[x - 2, y], [x, y - 6], [x + 2, y]], '#8f9a5c', 1.8); }
        const slab = (x) => { box(x - 28, 214, 56, 26, '#8c7a6a', 6); box(x - 33, 206, 66, 12, '#b5a28c', 5); };
        slab(150); slab(262);
        const kw = Math.abs(p.kx - B.p.kx) > 2, aw = Math.abs(p.ax - B.p.ax) > 2, set = p.down > 0.9 && p.kx > 90;
        above(276, 236, gl, now); if (gl > 0.02) glow(270, 196, 90, 0.5 * gl, '255,236,190');
        // 亚伯的：一只小羊，一碗脂油
        const ay = 240, there = p.ax < 324; if (!aw && there) { put(242, 206, 1, () => { oval(0, -5, 13, 5, '#f7ecca'); poly([[-14, -6], [14, -6], [8, 0], [-8, 0]], '#9a5a3c'); }); }
        sheep(there && !aw ? 274 : p.ax - 44, there && !aw ? 206 : 242, 0.95, now, '#fbf5e8', -1, 0);
        person('abel', p.ax, ay, { face: -1, step: aw ? now * 6 : null, nod: gl > 0.3 ? -0.12 : 0.1, h1: aw ? [24, -46] : [16, -46 - 6 * gl], h2: aw ? null : [13, -42 - 6 * gl], breath: br }); if (aw) put(p.ax - 25, ay - 48, 1, () => { oval(0, -5, 12, 5, '#f7ecca'); poly([[-13, -6], [13, -6], [8, 0], [-8, 0]], '#9a5a3c'); });
        // 该隐的：一筐
        const L = p.low; if (set) basket(150, 203, 1); else basket(p.kx + 31, 194 + (kw ? Math.abs(Math.cos(now * 6)) * -1.6 : 0), 0.95);
        person('cain', p.kx, 240, { face: 1, step: kw ? now * 6 : null, lean: 0.05 + 0.1 * L, nod: 0.06 + 0.5 * L, h1: set ? [lerp(16, 9, L), lerp(-46, -36, L)] : [30, -46], h2: set ? [lerp(13, 2, L), lerp(-42, -34, L)] : [24, -40], breath: br + L * Math.sin(now * 3.2) * 0.8 });
        if (L > 0.02) { oval(p.kx + 9, 204, 4.8 * L, 4.8 * L, FOLK.cain.skin); }
      });
      // 光照着右边，左边暗下去
      if (gl > 0.02) { const X = 200 + (200 - v.cx) * v.z, q = g.createLinearGradient(X - 170 * v.z, 0, X + 60 * v.z, 0); q.addColorStop(0, `rgba(40,26,54,${0.42 * gl})`); q.addColorStop(1, 'rgba(40,26,54,0)'); g.fillStyle = q; g.fillRect(-1700, -900, 3900, 2400); }
    },
    /** 夜里，家门口 */
    door({ now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.6, mv = Math.abs(p.kx - B.p.kx) > 2;
      sky('night', v, now, { sun: [20, 4, 11], hills: ['#3d3a66', '#332f58'], y: 204 });
      lens(v, 1, () => {
        flat(218, '#4b4568'); poly([[-1500, 240], [300, 234], [330, 240], [250, 300], [-1500, 330]], '#5f5878'); for (const [x, k] of [[-90, 1.1], [30, 0.8], [440, 1.3], [500, 1]]) bush(x, 228, k, '#3b4a5e');
        cabin(300, 238, 1.12, 0.92, 1); poly([[276, 240], [332, 240], [330, 292], [196, 292]], 'rgba(255,200,118,.2)');
        beast(312, 246, 0.86, now, p.b);
        above(p.kx, 238, p.ab, now, '255,212,136');
        person('cain', p.kx, 242, { face: 1, step: mv ? now * 4.6 : null, nod: p.nod, lean: 0.06, breath: br, h1: p.turn > 0.02 ? [lerp(6, 13, p.turn), lerp(-40, -50, p.turn)] : null });
      });
      dim(0.1);
    },
    /** 高庄稼里的两个人 */
    grain({ s, now, p, B }) {
      const v = cam(p, now), k = p.dk, hit = B.p.sh > 0, sink = hit ? ramp(s, 1.5, 2.5) * 130 : 0, mid = 284;
      sky('noon', v, now, { sun: [96, 18, 15], hills: ['#b7b88e', '#a3a576'], y: 190 }); if (k > 0.01) fade(k * 0.9, () => sky('storm', v, now, { hills: ['#4a4a52', '#3e3e48'], y: 190 }));
      const sh = hit ? ramp(s, 0.5, 1.2) * (1 - ramp(s, 4.2, 6)) : 0;
      lens(v, 1, () => {
        flat(214, '#b98f45'); crop(-420, 900, 240, 62, now, sh, mid);
        const br = Math.sin(now * 1.3) * 0.4;
        if (sink < 128) { person('abel', p.ax, 250 + sink, { face: hit && s > 0.9 ? -1 : 1, step: hit ? null : now * 4.6, lean: hit ? -0.25 * ramp(s, 1, 1.8) : 0.03, h1: [18, -56] }); if (!hit) crook(p.ax + 18, 250, 92); person('cain', p.kx, 250 + sink, { face: 1, step: hit && s > 1.2 ? null : now * (hit ? 8 : 4.6), lean: hit ? 0.35 * ramp(s, 0.4, 1.4) : 0.1, nod: hit ? 0.1 : 0.22, h1: hit ? [lerp(12, 34, ramp(s, 0.4, 1.2)), lerp(-44, -76, ramp(s, 0.4, 1.2))] : null, h2: hit ? [lerp(4, 30, ramp(s, 0.4, 1.2)), lerp(-40, -66, ramp(s, 0.4, 1.2))] : null, breath: br }); }
        flat(268, '#a67c38'); crop(-430, 900, 276, 66, now + 0.7, sh, mid, ['#d3a240', '#e8bf5e', '#f7da88']);
        if (hit) birds(mid, 180, now, Math.max(0, s - 1.1), ramp(s, 1.1, 1.4));
      });
      dim(0.28 * k, '24,20,44');
    },
    /** 近看：牧杖倒在压弯的庄稼上 */
    staff({ s, now, p }) {
      const v = cam(p, now); wash(['#3a4456', '#6a6a70', '#93876c']); lens(v, 0.6, () => { flat(150, '#8a6c3c'); crop(-420, 900, 186, 84, now, 0, 0, ['#8f7236', '#a5853f', '#bd9c52']); });
      lens(v, 1, () => {
        flat(190, '#7d5c36'); for (let n = 0; n < 60; n++) { const x = -160 + RN[n] * 720, y = 200 + RN[n + 60] * 70, r = (RN[n + 120] - 0.5) * 0.9; put(x, y, 1, () => { limb([[-24, 0], [0, -3], [24, 0]], n % 2 ? '#b38f45' : '#9d7a38', 3); oval(29, 0, 7, 3, '#cdac5c'); }, r); }
        const u = ramp(s, 0.1, 1), bounce = Math.sin(ramp(s, 1, 1.5) * Math.PI) * 6;
        put(118, 222 - bounce, 1, () => { oval(74, 8 + bounce, 84 * u, 5, 'rgba(40,26,24,.3)'); limb([[0, 0], [154, 0]], '#6b4226', 8); limb([[0, -1], [154, -1]], '#a9713f', 5); g.beginPath(); g.arc(154, -15, 15, Math.PI * 0.5, -Math.PI * 0.85, true); g.strokeStyle = '#6b4226'; g.lineWidth = 8; g.stroke(); g.strokeStyle = '#a9713f'; g.lineWidth = 5; g.stroke(); for (const x of [58, 66, 74]) limb([[x, -5], [x + 3, 5]], '#e6d8ba', 3); }, lerp(-1.15, -0.1, u * u));
        for (let n = 0; n < 9; n++) { const x = 70 + n * 34, w = Math.sin(now + n) * 3; limb([[x, 300], [x + w * 0.5, 268], [x + 8 + w, 244]], '#c39c4a', 3.4); oval(x + 9 + w, 240, 3.6, 8, '#dcb965', 0.3); }
      });
      dim(0.12);
    },
    /** 傍晚的田间路，回来一个人 */
    path({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(p.x - B.p.x) > 1; sky('dusk', v, now, { sun: [300, 158, 20], hills: ['#7a4a68', '#5f3d5c'], y: 206 });
      lens(v, 1, () => { flat(222, '#6b4a42'); crop(230, 900, 236, 56, now, 0, 0, ['#7d5638', '#8f6440', '#a87a4c']); poly([[-1500, 238], [1900, 236], [1900, 262], [-1500, 276]], '#9a6f58'); person('cain', p.x, 254, { face: -1, step: now * (mv ? 5 : 4), nod: 0.32, lean: 0.12 }); poly([[p.x + 4, 256], [p.x - 6, 256], [p.x - 96, 286], [p.x - 66, 288]], 'rgba(40,20,40,.35)'); flat(284, '#4f3636'); crop(-430, 60, 292, 58, now + 1, 0, 0, ['#5a3a34', '#6b4638', '#7d5542']); });
      dim(0.1);
    },
    /** 天黑了的田：上面来的光，和该隐 */
    ask({ s, now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.4) * 0.6, go = B.p.leave, H = B.p.hold, d = H ? 1 : p.dry, O = H ? 1 : p.open, X = go ? lerp(206, 372, ramp(s, 0.9, 4.6)) : H ? B.p.kx : p.kx, kn = go ? 1 - ramp(s, 0, 0.9) : H ? 1 : p.kn, mv = go ? s > 0.8 && s < 4.5 : !H && Math.abs(p.kx - B.p.kx) > 2;
      sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 206 });
      lens(v, 1, () => {
        poly([[-1500, 1200], [-1500, 150], [-260, 168], [-60, 196], [60, 224], [90, 1200]], '#4d5266'); for (const [x, y, k, f] of [[-150, 190, 0.95, 1], [-96, 200, 1, -1], [-46, 214, 0.9, 1], [-190, 186, 0.85, 1], [-10, 226, 0.95, 1], [-250, 182, 0.9, -1]]) sheep(x, y, k, now, '#b9b2cc', f, 0);
        poly([[-1500, 1200], [-1500, 236], [40, 228], [1900, 228], [1900, 1200]], mixc([92, 66, 66], [118, 96, 92], d)); for (let r = 0; r < 4; r++) limb([[-1500, 246 + r * 17], [1900, 246 + r * 17]], mixc([76, 53, 58], [100, 80, 80], d), 4); rows(-420, 900, d, now, [150, 270]);
        if (d > 0.02) for (let n = 0; n < 14; n++) { const x = -200 + n * 62, y = 246 + (n % 3) * 16; limb([[x, y], [x + 12 * d, y + 5], [x + 20 * d, y + 1], [x + 34 * d, y + 7]], `rgba(44,28,36,${0.8 * d})`, 2); }
        if (O > 0.01) { const o = O, X = 262, Y = 256; poly([[X - 40 * o - 6, Y], [X - 22, Y - 4 * o], [X - 6, Y - 1 - 7 * o], [X + 16, Y - 4 * o], [X + 40 * o + 10, Y - 1], [X + 20, Y + 5 * o], [X + 2, Y + 3 * o], [X - 16, Y + 8 * o]], '#221620'); for (const [a, b, c, e] of [[-40, 0, -62, -8], [44, -1, 66, 6], [16, -4, 30, -14]]) limb([[X + a * o, Y + b], [X + c * o, Y + e * o]], '#221620', 2.6); }
        above(go ? 206 : X, 240, p.ab, now, '255,212,136'); if (p.mark > 0.01) marked(X, lerp(240, 262, kn), p.mark);
        // 插在土里的锄头
        limb([[300, 250], [306, 168]], '#8a5a34', 4); poly([[303, 170], [309, 164], [326, 172], [323, 179]], '#8c7a72'); oval(300, 251, 11, 3.4, '#3f2b33');
        const aw = B.p.away && !mv; person('cain', X, lerp(244, 248, kn), { face: mv && !go ? -1 : aw ? -1 : 1, sit: kn, seat: 13, legs: 'cross', step: mv ? now * 5 : null, nod: p.nod, lean: 0.05 + 0.24 * kn, breath: br, h1: kn > 0.05 ? [lerp(6, 24, kn), lerp(-40, -8 - 12 * p.mark, kn)] : aw ? [20, -52] : null, h2: kn > 0.05 ? [lerp(-5, 16, kn), lerp(-40, -6 - 12 * p.mark, kn)] : null });
      });
      dim(0.14);
    },
    /** 往东的荒地 */
    road({ s, now, p, B }) {
      const v = cam(p, now), day = B.p.mark > 0.5, mv = Math.abs(p.x - B.p.x) > 1 || day;
      sky(day ? 'dawn' : 'dusk', v, now, { sun: day ? [330, 138, 16] : null, hills: day ? ['#a88496', '#8a6a80'] : ['#7a4a68', '#5f3d5c'], y: 204 });
      lens(v, 0.7, () => { for (const [x, k] of [[-110, 1.4], [30, 1], [470, 1.7], [600, 1.2]]) rock(x, 222, k, day ? '#9a7a78' : '#6b4a5e', day ? '#836468' : '#573a50'); });
      lens(v, 1, () => {
        flat(224, day ? '#b8926c' : '#7d5a58'); poly([[-1500, 244], [1900, 240], [1900, 262], [-1500, 272]], day ? '#cfac84' : '#93706a'); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1400; oval(x, 236 + RN[n + 40] * 60, 4 + RN[n + 80] * 6, 2, day ? 'rgba(110,76,60,.35)' : 'rgba(60,36,50,.4)'); } S.dust(236, now, 0.1);
        if (p.far > 0.01) fade(1, () => { const X = lerp(560, 352, p.far); for (const [o, k, f] of [[0, 0.98, -1], [40, 1.02, -1], [76, 0.94, -1]]) { person('far', X + o, 246, { k, face: f, step: p.far < 0.97 ? now * 4 + o : null, h1: [20, -58] }); limb([[X + o - 20 * k, 246], [X + o - 20 * k, 246 - 104 * k]], '#5a4256', 3); } });
        if (p.mark > 0.01) marked(p.x, 252, p.mark);
        person('cain', p.x, 252, { face: 1, step: mv ? now * 4.4 : null, nod: day ? 0.2 : 0.02, lean: day ? 0.1 : p.far * -0.1, h1: p.far > 0.02 ? [lerp(6, 14, p.far), lerp(-40, -60, p.far)] : null, breath: Math.sin(now * 1.6) * 0.6 }); poly([[p.x - 6, 254], [p.x + 8, 254], [p.x - 60, 280], [p.x - 92, 278]], 'rgba(50,26,40,.22)');
      });
    },
    /** 挪得：垒墙，长成一座城 */
    nod({ s, now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5, fam = B.p.m === 'family' && p.w < 0.2;
      sky('noon', v, now, { sun: [330, 20, 15], hills: ['#c4a88a', '#b09270'], y: 204 });
      lens(v, 0.8, () => { const c = p.c; [[-190, 1.5], [-110, 1.2], [-40, 1.7], [40, 1.35], [110, 1.8], [184, 1.4], [256, 1.9], [330, 1.3], [396, 1.6], [470, 1.2], [540, 1.5]].forEach(([x, k], i) => { const u = ramp(c, i * 0.06, i * 0.06 + 0.35); if (u > 0.01) { g.save(); g.beginPath(); g.rect(-1500, -600, 3400, 824); g.clip(); house(x, 222 + (1 - u) * 130, k); g.restore(); } }); });
      lens(v, 1, () => {
        flat(222, '#c9a276'); poly([[-1500, 250], [1900, 246], [1900, 300], [-1500, 310]], '#d9b88a');
        // 墙：一层一层
        const lay = p.w * 5.2; for (let r = 0; r < 6; r++) for (let n = 0; n < 19; n++) { const i = r * 19 + n, x = -240 + n * 21 + (r % 2) * 10, on = lay - r - (p.c > 0.5 ? 0 : Math.abs(n - 13) * 0.05); if (on <= 0 || x > 128 - r * (1 - p.c) * 12) continue; box(x, 230 - r * 13 - (1 - cl(on * 4)) * 5, 20, 12, ['#a88e74', '#b89e82', '#99806a'][Math.floor(RN[i] * 3)], 4); }
        if (p.c > 0.02) for (let r = 0; r < 6; r++) for (let n = 0; n < 24; n++) { const on = p.c * 7 - r - n * 0.04; if (on > 0) box(318 + n * 21 + (r % 2) * 10, 230 - r * 13, 20, 12, ['#a88e74', '#b89e82', '#99806a'][Math.floor(RN[r * 24 + n] * 3)], 4); }
        for (const [x, y, k] of [[196, 256, 0.6], [214, 259, 0.5], [180, 260, 0.45]]) rock(x, y, k);
        if (fam) { blaze(262, 250, 20, 20, now); person('wife', 302, 252, { face: -1, sit: 1, seat: 14, nod: 0.3, h1: [22, -30 + br], h2: [17, -26 + br], breath: br }); bundle(283, 222 + br * 0.6, 1, '#efe3c8', '#d2c19c', 0.25); person('cainold', 208, 252, { face: 1, sit: 1, seat: 14, nod: 0.18, h1: [27, -36 + br], breath: br }); }
        else {
          const t = now * 1.5, u = Math.max(0, Math.sin(t)), ty = 222 - lay * 13; person('cainold', 158, 250, { face: -1, lean: lerp(0.5, 0.12, u), nod: 0.12, h1: [lerp(30, 32, u), lerp(-22, Math.max(-86, ty - 250 + 4), u)], h2: [lerp(26, 28, u), lerp(-18, Math.max(-80, ty - 250 + 8), u)] }); box(158 - lerp(41, 44, u), 250 + lerp(-24, Math.max(-88, ty - 250), u) - 10, 21, 13, '#b89e82', 4);
          person('wife', 292, 250, { face: -1, nod: 0.1, h1: [15, -44], breath: br }); person('child', 254, 254, { k: 0.56, face: -1, h1: [28, -46 + Math.sin(now * 3) * 6] });
        }
      });
    },
    /** 几代以后的城里：拉麦一家、帐棚和琴、打铁的炉子 */
    town({ now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; sky('day', v, now, { sun: [120, 14, 14], hills: ['#c0a68c', '#ab8f74'], y: 200 });
      lens(v, 0.8, () => { for (const [x, k] of [[-60, 1.6], [30, 1.9], [130, 1.5], [220, 2], [310, 1.6], [590, 1.7], [680, 2.1], [770, 1.6], [860, 1.9]]) house(x, 226, k, 0, RN[Math.abs(x) % 90] > 0.5 ? '#d8bd92' : '#cbae86'); });
      lens(v, 1, () => {
        flat(224, '#c7a579'); poly([[-1500, 244], [1900, 244], [1900, 330], [-1500, 330]], '#d8ba8c');
        person('lamech', 196, 250, { face: 1, step: now * 3.4, nod: -0.06, h1: [16, -54] }); limb([[212, 250], [212, 142]], '#7a5030', 3.4); poly([[208, 144], [216, 144], [212, 124]], '#c98a4a'); person('adah', 138, 252, { face: 1, step: now * 3.4 + 1 }); person('zillah', 92, 250, { face: 1, step: now * 3.4 + 2 });
        // 雅八的帐棚、牲畜
        tent(404, 238, 1.1); sheep(330, 266, 1.05, now, '#8a6a54', 1, 0.8); sheep(300, 246, 1, now, '#f2ead9', -1, 0); S.donkey(376, 244, 0.8, now, { face: -1 }); person('jabal', 440, 252, { face: -1, h1: [18, -52], breath: br }); crook(422, 252, 86);
        // 犹八弹琴，另一个人吹笛
        rock(520, 254, 0.9); person('jubal', 520, 252, { face: 1, sit: 1, seat: 20, nod: 0.18, h1: [31, -46 + Math.sin(now * 5) * 7], h2: [22, -34] }); put(552, 210, 1, () => { g.beginPath(); g.moveTo(-14, -25); g.quadraticCurveTo(-19, 4, -10, 12); g.lineTo(12, 12); g.quadraticCurveTo(20, 4, 15, -25); g.strokeStyle = '#8a4f2a'; g.lineWidth = 5; g.stroke(); limb([[-18, -24], [19, -27]], '#8a4f2a', 4); for (let n = 0; n < 5; n++) limb([[-9 + n * 4.4, -24], [-7 + n * 4, 10 ]], '#fbf0d2', 1); }); person('jubal', 520, 252, { face: 1, sit: 1, seat: 20, nod: 0.18, h1: [31, -46 + Math.sin(now * 5) * 7], h2: [22, -34] });
        person('piper', 616, 252, { face: -1, nod: 0.05, h1: [29, -70 + Math.sin(now * 6) * 1.5], h2: [22, -76], breath: br }); limb([[604, 169], [582, 184]], '#d8b777', 3.6);
        // 打铁的炉子
        box(716, 196, 58, 56, '#8a6a58', 5); box(708, 190, 74, 9, '#6f5346', 3); box(728, 212, 34, 26, '#ffb45c', 5); blaze(745, 238, 26, 24, now); glow(745, 222, 120, 0.4 + 0.08 * Math.sin(now * 7), '255,150,70');
        box(812, 238, 24, 16, '#6b4a34', 3); poly([[798, 226], [846, 226], [838, 238], [810, 238]], '#5b565e'); limb([[806, 223], [836, 223]], '#ff9a4a', 5); const u = Math.max(0, Math.sin(now * 4.2)), hx = lerp(832, 850, u), hy = lerp(214, 164, u);
        person('tubal', 870, 254, { face: -1, lean: lerp(0.3, 0.05, u), nod: 0.14, h1: [870 - hx, hy - 254], h2: [38, -36] }); limb([[hx, hy], [hx - 13, hy - 1 - 6 * u]], '#8a5a34', 3.6); box(hx - 21, hy - 8 - 6 * u, 12, 16, '#4a464e', 2); if (u < 0.12) for (let n = 0; n < 8; n++) { const r = -0.3 - n * 0.36, d = 10 + RN[n] * 20; oval(820 + Math.cos(r) * d, 220 + Math.sin(r) * d, 1.8, 1.8, '#ffe19a'); }
      });
    },
    /** 夜里，拉麦的屋子：火把他的影子照在墙上 */
    boast({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5, fl = Math.sin(now * 7) * 0.012; wash(['#3a2028', '#6b3a34', '#7d4a3c']);
      lens(v, 1, () => {
        for (let n = 0; n < 60; n++) box(-700 + RN[n] * 1800, -220 + RN[n + 60] * 430, 26, 5, 'rgba(50,24,28,.22)', 2); glow(120, 210, 300, 0.6, '255,150,76');
        const k = lerp(1.35, 2.7, p.sh) * (1 + fl); person('shade', lerp(236, 262, p.sh), 236 + 20 * p.sh, { k, face: 1, h1: [lerp(16, 24, p.arm), lerp(-50, -104, p.arm)], h2: [8, -42] });
        flat(232, '#5a3430'); limb([[-1600, 232], [1900, 232]], '#472826', 3); poly([[60, 240], [420, 240], [440, 272], [40, 272]], '#8c3f3a'); for (let n = 0; n < 14; n++) limb([[64 + n * 27, 266], [70 + n * 27, 272]], '#e0b060', 2.4);
        limb([[72, 252], [118, 244]], '#3a2220', 7); limb([[74, 243], [116, 253]], '#3a2220', 7); blaze(95, 248, 38, 46, now);
        person('lamech', 182, 250, { face: 1, nod: -0.1, lean: -0.05, h1: [lerp(16, 24, p.arm), lerp(-50, -104, p.arm)], breath: br });
        const sc = p.sh; person('adah', 296 + 8 * sc, 254, { face: -1, sit: 1, seat: 14, nod: 0.1 + 0.2 * sc, lean: -0.05 * sc, h1: [20, -30], h2: [17, -26], breath: br }); person('zillah', 346 + 8 * sc, 256, { face: -1, sit: 1, seat: 14, nod: 0.22 + 0.15 * sc, h1: [16, -40], h2: [14, -34], breath: br });
      });
    },
    /** 清早，山头上的人举起手 */
    call({ now, p }) {
      const v = cam(p, now), u = p.up, br = Math.sin(now * 1.2) * 0.5; sky('dawn', v, now, { sun: [200, 176, 20], hills: ['#a88496', '#8a6a80'], y: 208 });
      lens(v, 1, () => {
        above(200, 220, 0.35 + 0.5 * u, now); const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 236 + ((x - 200) / 300) ** 2 * 16]); q.push([1900, 1200]); poly(q, '#9a7a5c'); for (let n = 0; n < 26; n++) { const x = -140 + RN[n] * 680, y = 262 + RN[n + 30] * 40; limb([[x - 2, y], [x, y - 6], [x + 2, y]], '#8f9a5c', 1.8); }
        const y0 = (x) => 240 + ((x - 200) / 300) ** 2 * 16, one = (w, x, f, k = 1, t = 0) => { const a = cl(u * 1.4 - t); (w === 'eveold' ? eveAt : person)(w, x, y0(x), { k, face: f, nod: -0.22 * a, h1: [lerp(8, 24, a), lerp(-40, -98, a)], h2: [lerp(4, 14, a), lerp(-40, -96, a)], breath: br }); };
        one('eveold', 74, 1, 1, 0.3); one('adamold', 116, 1, 1, 0.25); one('seth', 172, 1, 1, 0); one('enosh', 222, -1, 0.66, 0.1); one('wife', 268, -1, 1, 0.15); one('man', 318, -1, 1, 0.35); one('woman', 358, -1, 1, 0.4);
      });
    },
    /** 一代一代：山脊上的一行人，最后一个是挪亚 */
    line({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 18], hills: ['#a5607a', '#8a4f6e'], y: 206 });
      lens(v, 1, () => {
        const y = (x) => 238 - Math.sin(x * 0.009) * 7; const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y(x)]); q.push([1900, 1200]); poly(q, '#4f3550');
        for (let n = 0; n < 9; n++) { const x = 20 + n * 62; person(n % 2 ? 'row' : 'rowold', x, y(x) + 3, { k: 0.92 + RN[n + 3] * 0.12, face: 1, step: now * 2 + n * 1.7, nod: 0.08, h1: n % 3 === 0 ? [18, -50] : null }); if (n % 3 === 0) limb([[x + 17, y(x) + 3], [x + 17, y(x) - 74]], '#6a4a66', 3); }
        const X = 612; glow(X, y(X) - 56, 90, 0.45, '255,214,150'); person('noah', X, y(X) + 3, { k: 1, face: 1, nod: -0.12, h1: [16, -50], breath: Math.sin(now * 1.2) * 0.5 }); staff(X + 16, y(X) + 3, 80);
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
