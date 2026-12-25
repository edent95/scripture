// 《历代志上》第 16 章，「讲成故事」的写法：约柜进城那天，山坡上一个从北边来的小女孩。她领到一整份饼；亚萨第一次在约柜前面唱那首歌；歌讲的是数得过来的几个人，她数山坡上的人，数到三十就乱了；回家的路上她和父亲还在哼。
// 山坡、帐篷和分饼用同一片景。亚伯拉罕一家和海是歌里的画面。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const LEV = C(FOLK.servant, '#efe6d2', '#cabfa4', { sash: '#3f6aa8', turban: '#e9dcc0' });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, davidlin: { ...FOLK.david, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6aa8', gown: 1 }, lev: LEV, lev2: { ...LEV, cloth: '#e2d6ba', top: '#e2d6ba', shade: '#bcae8c', sash: '#7a4a8c', turban: '#d8c9a8', hair: '#3a231c' }, levy: { ...LEV, turban: undefined, hair: '#2a1c1a', skin: '#b57c55', sash: '#c25b3a' }, lev4: { ...LEV, beard: '#3a2a22', hair: '#3a2a22', skin: '#94603d', sash: '#5f7f4a' },
  asaph: { ...LEV, gown: 1, beard: '#4a3024', hair: '#4a3024', sash: '#b8743a', turban: undefined, wrap: '#e2d6bb', band: '#b8743a' }, obedlin: C(FOLK.man, '#efe6d2', '#cabfa4', { sash: '#c25b3a', wrap: '#e6d8b4', band: '#626f37', hair: '#5a4636', beard: '#5a4636' }),
  girl: C(FOLK.child, '#d9604a', '#b04436', { sash: '#f0d08a', gown: 1, hair: '#2a1a18' }), dad: C(FOLK.man, '#4f7f8a', '#3b626b', { sash: '#d9b86a', wrap: '#e3d6b4', band: '#a8543a', hair: '#3a2a22', beard: '#3a2a22' }), gran: C(FOLK.elder, '#8a6a86', '#6b5068', { beard: undefined, wrap: '#e8dcea' }),
  abram: C(FOLK.elder, '#9a6a4a', '#785038', { sash: '#e6d3a0' }), sarai: C(FOLK.woman, '#7f8f9a', '#64727c', { wrap: '#dfe6ea', band: '#64727c' }), king: C(FOLK.man, '#7f3f5a', '#5f2c44', { crown: 1, edge: '#f4cf7d', sash: '#e0a94c' }),
};
const BASE = { hill: { up: 0, sing: 0, folk: 1 }, give: { half: 0, cake: 0 }, wander: { go: 1 }, kings: { light: 0 }, sea: {}, trees: { wind: 0 }, daily: {}, gibeon: {}, home: {}, walk: { night: 0 } };
const GD = { g: { w: 'girl', x: 118, y: 250, k: 0.58, f: 1 }, d: { w: 'dad', x: 82, y: 246, f: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['约柜抬进了帐篷。外面的山坡', 'hill', 7, { cx: 200, cy: 142, z: 0.8, up: 1 }],
  ['大卫献完祭，转过身来', 'hill', 7, { cx: 262, cy: 154, z: 1.6, up: 0, cast: { d: { w: 'davidlin', x: 238, y: 246, f: -1, h1: [26, -92], h2: [-18, -90] } } }],
  ['接着分吃的，「从男人到女人', 'give', 7, { cx: 206, cy: 154, z: 1.1, cast: { ...GD, a: { w: 'lev', x: 252, y: 246, f: -1, h1: [28, -52], h2: [22, -48] }, b: { w: 'woman', x: 30, y: 248, f: 1 }, c: { w: 'man2', x: -14, y: 246, f: 1 } } }],
  ['有个小女孩跟着父亲', 'give', 8, { cx: 184, cy: 184, z: 1.9, cast: { g: { x: 192, from: 130, t: 2, h1: [32, -62] }, d: { x: 146, from: 90, t: 2 }, a: { hold: 'loaf', lean: 0.16, h1: [26, -46] } } }],
  ['发饼的人等她把另一只手', 'give', 6, { cx: 206, cy: 196, z: 2.6, cast: { g: { h1: [30, -56], h2: [24, -52], full: 1 }, a: { hold: undefined, lean: 0.22, h1: [30, -40], h2: [24, -36] } } }],
  ['她把葡萄饼掰开', 'give', 8, { cx: 128, cy: 204, z: 2.7, cake: 1, cast: { g: { w: 'girl', x: 124, y: 250, k: 0.62, f: 1, sit: 1, seat: 14, legs: 'cross', h1: [24, -42], h2: [18, -40], halves: 1, nod: 0.24 }, d: { w: 'dad', x: 74, y: 252, f: 1, sit: 1, seat: 14, legs: 'cross' } } }, true],
  ['帐篷旁边，大卫正在跟一个人说话', 'hill', 7, { cx: 300, cy: 156, z: 1.7, cast: { d: { w: 'davidlin', x: 312, y: 250, f: -1, h1: [24, -56], hold: 'list' }, a: { w: 'asaph', x: 258, y: 250, f: 1, h1: [22, -54] } } }],
  ['亚萨从头到尾默念了一遍', 'hill', 7, { cx: 160, cy: 148, z: 0.95, cast: { d: { x: 356, h1: undefined, hold: undefined }, a: { x: 244, f: -1, h1: [18, -56], hold: 'list' } } }],
  ['他举起铜钹，敲了一下', 'hill', 6, { cx: 236, cy: 152, z: 2, sing: 1, cast: { a: null } }],
  ['「你们要称谢耶和华', 'hill', 7, { cx: 200, cy: 150, z: 1.2, sing: 2, cast: { d: null, a: { w: 'asaph', x: 236, y: 250, f: -1, h1: [22, -78], h2: [-14, -70], nod: -0.16 } } }],
  ['第二句，琴进来了', 'hill', 7, { cx: 296, cy: 158, z: 1.6, sing: 3 }],
  ['上帝说，要把迦南这片地', 'wander', 7, { cx: 214, cy: 146, z: 1, go: 0, cast: { a: { w: 'abram', x: 206, y: 250, f: 1, nod: -0.18, hold: 'staff', h1: [18, -58] } } }],
  ['一家老小，几头骆驼', 'wander', 8, { cx: 128, cy: 152, z: 0.85, go: 1, cast: {} }, true],
  ['到哪里都是外人', 'kings', 7, { cx: 200, cy: 146, z: 1.05, cast: { a: { w: 'abram', x: 96, y: 250, f: 1, hold: 'staff', h1: [18, -58] }, s: { w: 'sarai', x: 58, y: 246, f: 1 }, k: { w: 'king', x: 262, y: 240, f: -1, sit: 0 } } }],
  ['可是上帝对那些王说', 'kings', 6, { cx: 226, cy: 146, z: 1.6, light: 1, cast: { k: { x: 288, t: 2, h1: [14, -84], nod: 0.2 } } }],
  ['小女孩转过头去数', 'hill', 8, { cx: 112, cy: 168, z: 1.5, sing: 3, cast: { g: { w: 'girl', x: 112, y: 262, k: 0.62, f: -1, h1: [30, -78], count: 1 }, d: { w: 'dad', x: 152, y: 264, f: 1 }, a: { w: 'asaph', x: 236, y: 250, f: -1, h1: [22, -78], h2: [-14, -70] } } }, true],
  ['「愿天欢喜，愿地快乐', 'hill', 7, { cx: 270, cy: 148, z: 1.3, sing: 4, cast: { g: null, d: null } }],
  ['「愿海和海里所充满的', 'hill', 6, { cx: 124, cy: 200, z: 2.6, sing: 4, cast: { g: { w: 'girl', x: 112, y: 262, k: 0.62, f: 1, h1: [16, -60], nod: -0.3 }, d: { w: 'dad', x: 150, y: 264, f: -1, nod: 0.3, lean: 0.14 } } }],
  ['铜钹轰的一声滚过山坡', 'sea', 8, { cx: 200, cy: 146, z: 1 }],
  ['「那时，树林里的树木', 'trees', 9, { cx: 200, cy: 146, z: 1.05, wind: 1, cast: { g: { w: 'girl', x: 120, y: 262, k: 0.62, f: 1, nod: -0.24 } } }],
  ['后来有一句，听一遍就会了', 'hill', 7, { cx: 230, cy: 150, z: 1.1, sing: 3, up: 0.4, cast: { a: { w: 'asaph', x: 236, y: 250, f: -1, h1: [28, -72], h2: [-14, -70] } } }],
  ['亚萨唱一遍，前排跟一遍', 'hill', 8, { cx: 136, cy: 190, z: 2, sing: 3, up: 0.7, cast: { g: { w: 'girl', x: 118, y: 262, k: 0.62, f: 1, h1: [22, -96], h2: [-16, -94], nod: -0.2 }, d: { w: 'dad', x: 158, y: 264, f: 1, h1: [22, -84], nod: -0.1 } } }],
  ['唱完了，全山坡的人', 'hill', 8, { cx: 180, cy: 138, z: 0.72, sing: 5, up: 1.4, cast: { g: null, d: null } }],
  ['大卫没有让歌只唱这一天', 'daily', 7, { cx: 200, cy: 148, z: 1.1, cast: { a: { w: 'asaph', x: 98, y: 250, f: 1, h1: [22, -76] } } }],
  ['守门的里面有俄别以东', 'daily', 7, { cx: 272, cy: 158, z: 1.9, cast: { o: { w: 'obedlin', x: 288, y: 250, f: -1, h1: [18, -56], hold: 'staff' } } }],
  ['还有一座更老的帐幕', 'gibeon', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['「众百姓各回各家', 'home', 7, { cx: 200, cy: 146, z: 1, cast: { d: { w: 'davidlin', x: 246, from: 90, y: 248, f: 1, t: 7, pace: 5 }, w: { w: 'woman', x: 318, y: 240, f: -1 }, k: { w: 'child', x: 292, y: 246, k: 0.6, f: -1, h1: [22, -80] } } }],
  ['小女孩趴在父亲背上', 'walk', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['她快睡着了，嘴里还在哼', 'walk', 9, { cx: 206, cy: 162, z: 1.9, night: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), H = shilohStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, sky, ridge, tent } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0) => { const c = COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, SKINS[n % 3]); oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动，up 举手 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, slope = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - (x - x0) * slope - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0); } };
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const drum = (x, y, k) => put(x, y, k, () => { oval(0, 0, 13, 13, '#8a4a2a'); oval(0, 0, 10.5, 10.5, '#f0dfbe'); });
  /** 银号，嘴在 (x, y)，往 f 那边斜着朝上 */
  const horn = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[0, 0], [38, -14]], '#d9dee0', 3); poly([[34, -10], [47, -25], [52, -11], [36, -15]], '#eef1f0'); limb([[18, -7], [18, -1]], '#a83f4c', 2.4); }, 0, f);
  const shofar = (x, y, f = 1) => put(x, y, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(20, 4, 30, -20); g.lineTo(39, -14); g.quadraticCurveTo(28, 14, 0, 3); g.closePath(); g.fillStyle = '#e6cf9c'; g.fill(); limb([[22, -4], [29, 1]], '#8a5a34', 2); }, 0, f);
  const disc = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 4, 11.4, '#c98a34'); oval(-0.8, 0, 2.6, 9.4, '#f0c46a'); });
  /** 乐手：kind lyre 琴、harp 瑟、drum 鼓、cym 钹、horn 号、shofar 羊角号；play 在奏 */
  const player = (kind, who, x, y, now, { f = 1, k = 1, step = null, play = 1, nod = 0 } = {}) => { const q = play * Math.sin(now * 6 + x * 0.05); put(x, y, k, () => {
    if (kind === 'cym') { const w = 5 + 5 * q; person(who, 0, 0, { step, h1: [22 + w, -80], h2: [20 - w, -78], nod: nod - 0.06 * play }); disc(23 + w, -82); disc(19 - w, -80); }
    else if (kind === 'horn' || kind === 'shofar') { person(who, 0, 0, { step, h1: [26, -88], h2: [18, -84], nod: nod - 0.14 }); (kind === 'horn' ? horn : shofar)(13, -90); }
    else if (kind === 'drum') { drum(20, -62, 1); person(who, 0, 0, { step, h1: [12 + 6 * q, -56], h2: [24, -52], nod }); }
    else { if (kind === 'harp') G.harp(20, -42, 0.95, 0.12); else lyre(20, -44, 0.9, now, play, 0.12); person(who, 0, 0, { step, h1: [15 + 4 * q, -60], h2: [13, -48], nod: nod + 0.08 * play * Math.sin(now * 3.4 + x) }); } }, 0, f); };
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x - f * 3, y - 8 + n * 3], [x - f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  /** 大卫给约柜搭的帐篷：素色细麻布，一道蓝边；wind 风，lit 灯，open 门帘掀开；has 里面有没有约柜 */
  const arkTent = (x, y, k, now, { lit = 0, wind = 0.4, open = 0, night = 0, has = 1 } = {}) => put(x, y, k, () => {
    const c = night ? '#8f8aa6' : '#e9dcbe', d = night ? '#6f6a8a' : '#cbb994', w = (n) => Math.sin(now * 3.1 + n * 1.3) * 3.4 * wind; if (lit) glow(0, -40, 130, 0.55 * lit, '255,206,130');
    for (const u of [-66, 66]) limb([[u, -52], [u * 1.42, 2]], night ? '#5a4a5c' : '#a8875a', 1.6); poly([[-66, 0], [-66, -56], [0, -88], [66, -56], [66, 0]], c);
    poly([[-66, 0], [-66 + w(1), -28], [-66, -56], [-40, -69], [-42 + w(2), -30], [-40, 0]], d); poly([[40, 0], [42 + w(3), -30], [40, -69], [66, -56], [66 + w(4), -28], [66, 0]], d);
    const o = lerp(3, 22, open); poly([[-o, 0], [-o, -54], [0, -62], [o, -54], [o, 0]], lit ? '#f6c878' : night ? '#2a2444' : '#5a4440'); if (open > 0.3 && has) H.ark(0, -4, 0.42, { shine: 0.4, pole: 50 });
    for (const f of [-1, 1]) poly([[f * o, -56], [f * (o + 9), -60], [f * (o + 11) + w(5), -26], [f * (o + 7) + w(6) * 1.4, 0], [f * o + w(6), 0]], night ? '#4a5c94' : '#4f78b4');
    limb([[-70, -54], [0, -89], [70, -54]], night ? '#56689c' : '#4f78b4', 4); for (let n = 0; n < 9; n++) { const u = -64 + n * 16, yy = -54 - (1 - Math.abs(u) / 66) * 33; if (Math.abs(u) > 1) limb([[u, yy + 3], [u + w(n) * 0.6, yy + 10]], '#e0a94c', 1.8); } limb([[0, -88], [0, -98]], '#a8742e', 3);
  });
  const flock = (list, now) => { for (const [x, y, k, f, gr] of list) S.sheep(x, y, k, now, '#f2ead9', f, gr); };
  const loaf2 = (x, y) => { oval(x, y, 9, 4.6, '#c98a45'); oval(x - 1, y - 1.2, 7, 3, '#e6b066'); };
  const cake = (x, y, k = 1, half = 0) => put(x, y, k, () => { g.save(); if (half) { g.beginPath(); g.rect(half < 0 ? -12 : 0.6, -10, 11.4, 20); g.clip(); } oval(0, 0, 9, 5.4, '#6f3347'); oval(0, -1.2, 8, 4.2, '#8a4a5a'); for (const [u, w] of [[-5, -1], [-2, -3], [2, -1], [5, -2], [0, 1]]) oval(u, w, 1.3, 1.1, '#4a2338'); g.restore(); });
  const extra = (now, s) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => {
    if (c.full) { oval(x + f * 1, y - 4, 8, 4.4, '#c98a45'); oval(x, y - 5, 6.4, 3, '#e6b066'); cake(x + f * 3, y - 10, 0.66); oval(x - f * 4, y - 9, 4.4, 2.6, '#a8543a'); }
    if (c.halves) { const u = ramp(s, 1, 2.4), e = ramp(s, 3.4, 5) ; cake(x - 6 - 5 * u, y - 5 - 9 * e, 0.8 * (1 - ramp(s, 4.8, 6.2)), u > 0.02 ? -1 : 0); if (u > 0.02) cake(x + 3 + 4 * u, y - 5, 0.8, 1); if (e > 0) poly([[x - 6, y - 1], [x + 18, y - 1], [x + 14, y + 8], [x - 2, y + 8]], '#efe6d2'); }
    if (c.count) { const n = Math.floor(s * 2.2); limb([[x, y], [x + f * 7, y - 3 - (n % 2) * 3]], '#a26a44', 3); }
    f0(id, x, y, f, k, c, X, Y); }; };
  const all = (B, s, now) => G.players(B.p, s, now, { after: extra(now, s) });
  return paint({
    hill({ s, now, p, B }) { // 帐篷在右，山坡上的人在左。sing 1 一击 2 独唱 3 琴 4 号和钹 5 阿们
      const v = cam(p, now), sg = B.p.sing; sky('day', v, now, { sun: [70, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 190 });
      lens(v, 1, () => { poly([[-1600, 60], [-200, 120], [40, 200], [180, 240], [1900, 240], [1900, 1100], [-1600, 1100]], '#a3aa68'); poly([[-1600, 110], [-200, 158], [20, 226], [140, 252], [1900, 250], [1900, 1100], [-1600, 1100]], '#b5a46c');
        for (let r = 0; r < 6; r++) for (let i = 0; i < 23; i++) { const x = -330 + i * 23 + (r % 2) * 11, y0 = 246 + r * 5 - Math.max(0, 150 - x) * (0.3 - r * 0.024), q = RN[i + r * 23]; if (x > 170 - r * 12 || (x > 60 && r > 2)) continue; tiny(x + q * 5, y0 - (sg > 2 ? Math.abs(Math.sin(now * 3 + q * 6)) * 1.4 : 0), 1.6 + r * 0.1, i * 3 + r, p.up > 0.1 && q > 0.25 ? Math.min(1.6, p.up) * (0.7 + 0.3 * Math.sin(now * 3 + i)) : 0); }
        arkTent(362, 246, 1.3, now, { open: 0.9, wind: 0.5 });
        if (sg) { if (sg === 1) { const u = s < 2 ? lerp(1, 0, ramp(s, 1.4, 2)) : ramp(s, 2.1, 3), w = 3 + u * 15; person('asaph', 236, 250, { face: -1, h1: [22 + w * 0.6, -88], h2: [20 - w * 0.6, -86], nod: -0.1 }); disc(236 - 22 - w, -88 + 250); disc(236 - 20 + w, -86 + 250); if (s > 2) for (let n = 0; n < 7; n++) { const a = -2.6 + n * 0.35, r = 26 + ramp(s, 2, 3.4) * 26; limb([[215 + Math.cos(a) * r, 160 + Math.sin(a) * r], [215 + Math.cos(a) * (r + 8), 160 + Math.sin(a) * (r + 8)]], `rgba(255,232,160,${0.9 * (1 - ramp(s, 2.2, 3.8))})`, 2.4); } }
          if (sg >= 2) { const pl = sg >= 3 && sg < 5 ? 1 : 0; player('harp', 'lev4', 282, 250, now, { play: pl, f: -1 }); player('lyre', 'lev2', 326, 254, now + 1, { play: pl, f: -1 }); player('lyre', 'levy', 370, 250, now + 2, { play: pl, f: -1 }); if (sg === 4) { player('cym', 'lev', 202, 258, now, { f: -1 }); player('horn', 'levy', 416, 254, now, { f: -1 }); } } }
        all(B, s, now); });
    },
    give({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 1 }); lens(v, 1, () => { for (let i = 0; i < 16; i++) tiny(-260 + i * 20, 236 + (i % 3) * 4, 2, i); if (!B.p.cake) { box(276, 214, 118, 32, '#8f6644', 2); poly([[272, 206], [398, 206], [394, 226], [276, 226]], '#efe6d2'); for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) loaf2(290 + i * 15 + r * 7, 203 - r * 7); for (let i = 0; i < 3; i++) cake(376 + (i % 2) * 7, 203 - i * 5, 0.8); } all(B, s, now); }); },
    wander({ s, now, p, B }) { // 歌里的亚伯拉罕一家
      const v = cam(p, now), t = B.p.go ? 'dusk' : 'night'; sky(t, v, now, { sun: B.p.go ? [80, 128, 19] : [320, 30, 10], hills: B.p.go ? ['#7f4d68', '#64405f'] : ['#28305a', '#20274b'], y: 196 }); const T = G.tone(t); lens(v, 1, () => { ridge(222, 10, T('#c49c68'), 0.012, 1); box(-1600, 238, 3600, 1100, T('#c9a572')); if (!B.p.go) { tent(320, 242, 1, 1, '#6a5a6a', '#524454'); tent(76, 240, 0.8, 1, '#6a5a6a', '#524454'); glow(206, 232, 130, 0.2, '255,214,150'); } else { const X = lerp(-20, 70, ramp(s, 0, 8)), st = now * 4.4; S.camel(X + 40, 250, 0.95, now, { face: 1, load: 1, go: 1 }); S.camel(X - 70, 252, 0.95, now + 1, { face: 1, load: 1, go: 1, c: '#b98a55', d: '#98703f' }); for (const [w, x, y, k] of [['abram', 190, 254, 1], ['sarai', 156, 250, 1], ['servant', 118, 262, 1], ['child', 90, 264, 0.62], ['servant', -120, 258, 1]]) person(w, X + x - 40, y, { k, face: 1, step: st + x, h1: w === 'abram' ? [18, -58] : undefined }); limb([[X + 168, 254], [X + 168, 164]], '#8a5a34', 3); flock([[X - 30, 268, 1, 1, 0], [X - 8, 272, 1.05, 1, 0], [X + 24, 270, 1, 1, 0]], now); S.dust(120, now, 0.12); } all(B, s, now); });
    },
    kings({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'dusk' }); lens(v, 1, () => { if (!B.p.light) { for (const x of [206, 318]) { person('servant', x, 246, { face: -1, h1: [18, -56] }); limb([[x - 18, 248], [x - 18, 132]], '#8a5a34', 3); poly([[x - 23, 134], [x - 18, 114], [x - 13, 134]], '#dfe5e8'); } } else S.above(176, 200, 0.95 * ramp(s, 0.4, 2), now); all(B, s, now); }); },
    sea({ s, now, p }) { // 她想象里的海
      const v = cam(p, now); sky('day', v, now, { sun: [80, 44, 16], y: 150 }); lens(v, 1, () => { box(-1600, 150, 3600, 1200, '#3f86a8'); for (let r = 0; r < 6; r++) { const y0 = 160 + r * 23, a = 4 + r * 5.4, c = ['#4a90b0', '#4488aa', '#3c7ea2', '#357498', '#2f6a8e', '#295f84'][r]; g.beginPath(); g.moveTo(-1600, y0); for (let x = -460; x <= 900; x += 12) { const q = Math.sin(x * (0.03 - r * 0.0022) + now * (1.1 + r * 0.14) + r * 2); g.lineTo(x, y0 - a * q); } g.lineTo(1900, y0); g.lineTo(1900, 1300); g.lineTo(-1600, 1300); g.closePath(); g.fillStyle = c; g.fill(); const W = (x) => y0 - a * Math.sin(x * (0.03 - r * 0.0022) + now * (1.1 + r * 0.14) + r * 2); for (let x = -440; x < 880; x += 12) { if (y0 - W(x) > a * 0.72) limb([[x - 6.5, W(x - 6.5)], [x + 6.5, W(x + 6.5)]], 'rgba(240,250,252,.9)', 2 + r * 0.6); } }
        for (let n = 0; n < 5; n++) { const u = md(now * 0.24 + n / 5), x = 60 + n * 70, h = Math.sin(u * Math.PI); if (u < 0.6) put(x + u * 60, 214 + (n % 2) * 24 - h * 30, 0.9, () => { g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -12, 14, 0); g.quadraticCurveTo(0, 5, -14, 0); g.closePath(); g.fillStyle = '#c9d8dc'; g.fill(); poly([[-13, 0], [-22, -6], [-20, 6]], '#a9bcc2'); }, -0.7 + u * 2.2); } });
    },
    trees({ s, now, p, B }) { // 坡顶的橄榄树，风一来叶子翻出银白的一面
      const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 190 }); const w = ramp(s, 1.6, 4); lens(v, 1, () => { poly([[-1600, 240], [60, 226], [240, 200], [420, 206], [1900, 230], [1900, 1100], [-1600, 1100]], '#a3aa68'); poly([[-1600, 262], [60, 250], [260, 236], [1900, 250], [1900, 1100], [-1600, 1100]], '#b5a46c'); for (const [x, y, k] of [[-120, 238, 0.9], [170, 214, 1], [262, 206, 1.25], [366, 210, 1.05], [500, 214, 1.1]]) put(x, y, k, () => { const lean = w * (3 + 2 * Math.sin(now * 2 + x)); g.beginPath(); g.moveTo(-8, 2); g.quadraticCurveTo(-2, -20, -14, -40); g.lineTo(-7, -42); g.quadraticCurveTo(2, -26, 12, -44); g.lineTo(17, -40); g.quadraticCurveTo(6, -18, 9, 2); g.closePath(); g.fillStyle = '#6f5844'; g.fill(); for (const [u, h, r] of [[-22, -52, 17], [20, -54, 19], [0, -66, 21], [-34, -42, 11], [36, -44, 12]]) oval(u + lean, h, r, r * 0.76, '#6f8462'); for (let n = 0; n < 34; n++) { const a = RN[n] * 6.28, r = Math.sqrt(RN[n + 40]), u = Math.cos(a) * r * 38 + lean * 1.2, h = -55 + Math.sin(a) * r * 20, f = w * (0.5 + 0.5 * Math.sin(now * 7 + n * 1.7)); limb([[u - 3, h], [u + 3, h - 2]], f > 0.4 ? '#e6efe4' : '#8ea07e', 2.2); } }); for (let n = 0; n < 7; n++) { const u = md(now * 0.35 + n / 7), x = -60 + u * 520, y = 110 + n * 14; if (w > 0.1) limb([[x, y], [x + 26, y - 2]], `rgba(255,255,255,${0.4 * w * Math.sin(u * Math.PI)})`, 1.8); } all(B, s, now); });
    },
    daily({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1 }); lens(v, 1, () => { arkTent(214, 246, 1.35, now, { open: 0.9, lit: 0.7 }); player('lyre', 'lev2', 60, 254, now, { f: 1 }); if (B.p.cast.o) S.oil(322, 236, 1, now, 1); all(B, s, now); }); },
    gibeon({ s, now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 118, 17], hills: ['#a8909a', '#8c7f7c'], y: 190 }); lens(v, 1, () => { ridge(214, 10, '#a89a72', 0.012, 2); box(-1600, 236, 3600, 1100, '#bda27a'); H.tabernacle(250, 238, 1, { now, open: 1, lit: 0.6 }); G.hornaltar(96, 246, 0.95, { fire: 1, now }); person('zadok', 46, 250, { face: 1, h1: [24, -80], nod: -0.1 }); player('lyre', 'lev', 146, 256, now, { f: 1 }); }); },
    home({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'dusk', open: 1 }); lens(v, 1, () => all(B, s, now)); },
    walk({ s, now, p, B }) { // 往北的路上，背着
      const nt = B.p.night, v = cam(p, now); G.hills(v, now, { time: nt ? 'night' : 'dusk', village: 1 }); lens(v, 1, () => { const X = lerp(nt ? 160 : 150, nt ? 226 : 226, ramp(s, 0, nt ? 9 : 7)), st = now * 4.2, b = Math.abs(Math.sin(st)) * 1.6; for (const [x, k] of nt ? [] : [[-150, 2.3], [-120, 2.4], [-90, 2.2], [150, 2.1], [176, 2.2]]) tiny(X + x, 246 - b, k, x + 200);
        const Y = 256; person('dad', X, Y, { face: 1, step: st, lean: 0.12, h1: [-8, -46], h2: [-10, -44] }); person('girl', X - 17, Y - 36 - b, { k: 0.62, face: 1, sit: 1, seat: 12, h1: [26, -56], h2: [24, -52], nod: nt ? 0.42 : 0.1, lean: 0.12 }); limb([[X - 4, Y - 66], [X - 13, Y - 52], [X - 4, Y - 43 - b]], '#3b626b', 8); oval(X - 2, Y - 42 - b, 4.4, 4, '#a26a44'); put(X + 15, Y - 38 - b, 0.9, () => { oval(0, 0, 8, 6, '#efe6d2'); poly([[-3, -5], [0, -11], [4, -5]], '#d8cba8'); }); if (nt) for (let n = 0; n < 3; n++) { const u = md(now * 0.25 + n / 3); oval(X + 20 + u * 40, Y - 100 - u * 34, 2.2, 1.8, `rgba(255,232,170,${0.8 * (1 - u)})`); } });
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
