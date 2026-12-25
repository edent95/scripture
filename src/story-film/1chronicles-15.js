// 《历代志上》第 15 章，「讲成故事」的写法：第二次接约柜，先把规矩念清楚。大卫说「我们」没有照规定；利未人先扛一根木头练；唱歌的人站好；俄别以东也在名单里；四个人把约柜抬过门槛；大卫和抬柜的人穿一样的衣服；米甲在窗里看的是大卫。
// 约柜照示罗的舞台；俄别以东一家和第 13 章一样；帐篷和王宫的窗照撒母耳记下第 6 章。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const LEV = C(FOLK.servant, '#efe6d2', '#cabfa4', { sash: '#3f6aa8', turban: '#e9dcc0' });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, davidlin: { ...FOLK.david, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6aa8', gown: 1 },
  lev: LEV, lev2: { ...LEV, cloth: '#e2d6ba', top: '#e2d6ba', shade: '#bcae8c', sash: '#7a4a8c', turban: '#d8c9a8', hair: '#3a231c' }, levy: { ...LEV, turban: undefined, hair: '#2a1c1a', skin: '#b57c55', sash: '#c25b3a' }, lev4: { ...LEV, beard: '#3a2a22', hair: '#3a2a22', skin: '#94603d', sash: '#5f7f4a' },
  chen: C(FOLK.elder, '#e6dcc6', '#c2b698', { sash: '#8c3a5a', wrap: '#f1ead8', band: '#8c3a5a' }), obed: C(FOLK.man, '#7f8f4a', '#626f37', { sash: '#c25b3a', wrap: '#e6d8b4', band: '#626f37', hair: '#5a4636', beard: '#5a4636' }), obedlin: C(FOLK.man, '#efe6d2', '#cabfa4', { sash: '#c25b3a', wrap: '#e6d8b4', band: '#626f37', hair: '#5a4636', beard: '#5a4636' }),
  wife: C(FOLK.woman2, '#b8705a', '#935443', { wrap: '#eed9b8', band: '#935443' }), kid1: C(FOLK.child, '#c9a04a', '#a17d34', { gown: 0 }), kid2: C(FOLK.child, '#5f8f9a', '#48707a', { gown: 0 }), kid3: C(FOLK.child, '#d98a72', '#b06a55', {}), ot: C(FOLK.elder, '#7f6a4a', '#614f35', {}),
};
const BASE = { tent: { in: 0 }, home: { step: 0 }, study: {}, heads: {}, rings: {}, drill: {}, band: { play: 0 }, start: { out: 0 }, gifts: {}, parade: { x: 0 }, window: { look: 0 } };
const HEADS = { d: { w: 'davidking', x: 286, y: 246, f: -1, h1: [26, -50] }, a: { w: 'lev', x: 206, y: 246, f: 1 }, b: { w: 'lev2', x: 168, y: 242, f: 1 }, c: { w: 'chen', x: 130, y: 248, f: 1 }, e: { w: 'lev4', x: 92, y: 242, f: 1 }, h: { w: 'ot', x: 54, y: 248, f: 1 }, i: { w: 'lev', x: 18, y: 243, f: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['大卫城里搭好了一座帐篷', 'tent', 7, { cx: 200, cy: 142, z: 1.1 }],
  ['它在等上帝的约柜', 'home', 7, { cx: 200, cy: 158, z: 1.4, cast: { o: { w: 'obed', x: 306, y: 246, f: -1, nod: 0.1 } } }],
  ['这三个月，大卫让祭司', 'study', 7, { cx: 190, cy: 152, z: 1.25, cast: { p: { w: 'zadok', x: 150, y: 246, f: 1, h1: [28, -58], h2: [22, -54], hold: 'list' }, d: { w: 'davidking', x: 246, y: 246, f: -1, sit: 1, seat: 24, h1: [16, -62] } } }],
  ['写得清清楚楚，也不许', 'study', 7, { cx: 188, cy: 172, z: 2.3, cast: { d: { lean: 0.3, h1: [38, -52], nod: 0.14, sit: 0, x: 226 } } }],
  ['利未支派来了六家人', 'heads', 7, { cx: 160, cy: 148, z: 1.02, cast: HEADS }],
  ['他没有提乌撒的名字', 'heads', 7, { cx: 262, cy: 150, z: 2, cast: { d: { h1: [10, -62], nod: 0.24 } } }],
  ['约柜的脚上有四个金环', 'rings', 8, { cx: 200, cy: 162, z: 1.7 }],
  ['练的时候，他们先扛', 'drill', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['上一次，琴声断在半路上', 'band', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['教唱的老师叫基拿尼雅', 'band', 9, { cx: 190, cy: 156, z: 1.4, play: 1, cast: { c: { w: 'chen', x: 300, from: 74, y: 268, f: 1, t: 8, pace: 5, h1: [6, -92], nod: 0.1 } } }],
  ['点名的时候，念到一个名字', 'band', 7, { cx: 330, cy: 158, z: 1.7, play: 2, cast: { c: null, o: { w: 'obed', x: 356, y: 254, f: -1, h1: [12, -52], hold: 'lyre' } } }],
  ['约柜在他家住了三个月。现在', 'home', 7, { cx: 190, cy: 160, z: 1.55, cast: { o: { w: 'obed', x: 284, y: 246, f: -1, sit: 1, seat: 18, h1: [22, -40], h2: [12, -36], hold: 'lyre' } } }],
  ['早上，俄别以东家的门', 'start', 7, { cx: 250, cy: 152, z: 1.3, cast: { w: { w: 'wife', x: 356, y: 242, f: -1 }, k: { w: 'kid3', x: 276, y: 250, k: 0.46, f: 1, h1: [24, -52], hold: 'flower' }, a: { w: 'kid1', x: 248, y: 246, k: 0.68, f: 1 }, b: { w: 'kid2', x: 226, y: 250, k: 0.6, f: 1 } } }],
  ['四个利未人蹲下去', 'home', 8, { cx: 200, cy: 158, z: 1.35, step: 1, cast: {} }, true],
  ['柜子晃了一下', 'home', 7, { cx: 270, cy: 156, z: 2.3, step: 2 }],
  ['它自己停稳了', 'start', 9, { cx: 190, cy: 150, z: 1.05, out: 1, cast: { w: { w: 'wife', x: 382, y: 240, f: -1 }, k: { w: 'kid3', x: 400, y: 254, k: 0.46, f: -1, h1: [24, -52], hold: 'flower' } } }, true],
  ['书上说，是「上帝帮助', 'gifts', 7, { cx: 200, cy: 150, z: 1 }],
  ['基拿尼雅把手一抬', 'parade', 8, { cx: 200, cy: 152, z: 1, x: 1 }],
  ['大卫也在队伍里', 'parade', 9, { cx: 230, cy: 158, z: 1.35, x: 2 }],
  ['王宫的一扇窗户里', 'window', 7, { cx: 180, cy: 146, z: 1.1 }],
  ['她的父亲站在人群里', 'parade', 7, { cx: 214, cy: 164, z: 2, x: 3 }],
  ['她「在心里轻看他', 'window', 6, { cx: 150, cy: 176, z: 2, look: 1 }],
  ['约柜正从她的窗下经过', 'window', 7, { cx: 196, cy: 150, z: 1.35, look: 2 }],
  ['歌声转过街角', 'parade', 8, { cx: 200, cy: 142, z: 0.8, x: 4 }],
  ['队伍的最后面，俄别以东', 'tent', 9, { cx: 214, cy: 152, z: 1.3, in: 1, cast: { o: { w: 'obedlin', x: 262, from: 60, y: 250, f: 1, t: 5.5, pace: 6, h1: [14, -52], hold: 'lyre' } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), H = shilohStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, sky } = S;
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
  const merlons = (x0, x1, y, k, c) => { for (let x = x0; x < x1 - 6 * k; x += 20 * k) box(x, y - 12 * k, 12 * k, 13 * k, c, 1); };
  const palace = (x, now, { on = 1, lit = 0, night = 0 } = {}) => { const c = night ? '#4c4668' : '#dcc7a0', d = night ? '#3a3556' : '#bfa67c', e = night ? '#2f2238' : '#8f5634'; box(x, 20, 150, 200, c); merlons(x - 6, x + 158, 10, 1, c); box(x - 8, 10, 166, 13, e, 1); for (let n = 0; n < 6; n++) box(x + n * 27, 12, 11, 8, night ? '#3f3048' : '#b9774a', 1); box(x + 112, 23, 38, 197, d); for (let n = 0; n < 16; n++) box(x + 6 + RN[n] * 90, 34 + RN[n + 20] * 170, 20, 3, 'rgba(100,72,44,.2)', 1); box(x + 26, 50, 60, 66, night ? '#2c2846' : '#8a5a3c', 3); box(x + 32, 56, 48, 56, lit ? '#f6c878' : '#2a1f2c'); if (on) { g.save(); g.beginPath(); g.rect(x + 32, 40, 48, 72); g.clip(); person('michal', x + 58, 168, { k: 0.95, face: -1, nod: 0.2, h1: [16, -52] }); g.restore(); } box(x + 24, 112, 64, 7, night ? '#5c5678' : '#a87a50', 1); };
  const FOUR = ['lev', 'levy', 'lev2', 'lev4'];
  const all = (B, s, now) => G.players(B.p, s, now, { after: heldBy(now) });
  const city = (v, now, time = 'day') => { sky(time, v, now, { sun: [80, 40, 15], hills: ['#a3a488', '#8f9270'] }); lens(v, 1, () => { for (const [x, k] of [[-330, 1.6], [-220, 1.9], [-100, 1.5], [10, 1.8], [560, 1.7], [690, 1.5], [810, 1.9]]) S.house(x, 214, k, 0, '#d8bd92', '#b99b70'); box(-1600, 212, 3600, 1100, '#d0b483'); box(-1600, 228, 3600, 1100, '#dcc394'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1500, 240 + RN[n + 40] * 50, 14, 2, '#c4a878'); }); };
  /** 会跳的大卫 */
  const dancer = (x, y, now, k = 1) => { const t = now * 3.2, f = Math.cos(t), hop = Math.abs(Math.sin(now * 6)) * 9; oval(x, y + 2, 17 * k, 3, 'rgba(60,30,30,.16)'); person('davidlin', x, y - hop * k, { k, face: f < 0 ? -1 : 1, step: now * 6, h1: [22, -92 + Math.sin(now * 6) * 5], h2: [-20, -90 - Math.sin(now * 6) * 5], lean: 0.08 * Math.sin(now * 3), nod: -0.12 }); };
  return paint({
    tent({ s, now, p, B }) { const v = cam(p, now), i = B.p.in; G.hills(v, now, { time: i ? 'dusk' : 'dawn', village: 1 }); lens(v, 1, () => { arkTent(200, 244, 1.45, now, { lit: i ? 1 : 0, open: 0.85, has: i, wind: i ? 0.5 : 0.8 }); if (i) for (let n = 0; n < 8; n++) tiny(-140 + n * 26, 236 + (n % 2) * 5, 2, n, 0.6 * Math.max(0, Math.sin(now * 4 + n))); all(B, s, now); }); },
    home({ s, now, p, B }) { // 俄别以东家：约柜；step 1 蹲下去抬起来，2 站着，晃了一下
      const v = cam(p, now); G.cottage(v, now, { time: B.p.step ? 'dawn' : 'day', lamp: 0, fire: 0 }); lens(v, 1, () => { const st = B.p.step; if (!st) { H.ark(172, 240, 1, { shine: 0.5 }); all(B, s, now); return; }
        const u = st === 1 ? ramp(s, 3, 5.6) : 1, w = st === 2 ? Math.sin(now * 5) * 0.05 * (1 - ramp(s, 1.5, 4.5)) : 0, Y = lerp(242, 180, u), X = 200, seat = lerp(16, 46, u); const P = (n, x, y) => person(FOUR[n], x, y, u > 0.97 ? { face: 1, h1: [4, -76], h2: [n === 0 ? 8 : 2, n === 0 ? -72 : -70], nod: st === 2 && n === 0 ? 0.1 : 0 } : { face: 1, sit: 1, seat, lean: 0.12 * (1 - u), h1: [6, lerp(-48, -76, u)], h2: [3, lerp(-44, -70, u)] });
        P(2, X - 78, 238); P(3, X + 64, 238); put(X, Y, 1, () => H.ark(0, 0, 1, { shine: 0.5, pole: 96 }), w); P(0, X + 90, 244); P(1, X - 94, 244);
        if (st === 2) for (let n = 0; n < 2; n++) { const q = md(now * 0.45 + n / 2); oval(X + 101, 148 + q * 13, 1.5, 2.3, `rgba(200,235,240,${1 - q * 0.5})`); } });
    },
    study({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => { box(238, 222, 40, 18, '#8f5634', 3); for (let n = 0; n < 5; n++) G.scroll(330 + (n % 3) * 15 - (n > 2 ? -8 : 0), 232 - (n > 2 ? 13 : 0), 0.7, 0, 1.57); box(306, 238, 66, 6, '#6d3f27', 2); all(B, s, now); }); },
    heads({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
    rings({ s, now, p }) { // 金环和杠子，近看
      const v = cam(p, now), u = ramp(s, 1.4, 5.5); wash(['#6b4a3a', '#8a6148', '#a87a56']); lens(v, 1, () => { box(-1600, 240, 3600, 1100, '#7a5642'); glow(200, 150, 220, 0.4, '255,222,150'); H.ark(200, 236, 1.7, { shine: 0.5, pole: -40 }); const x1 = lerp(-60, 330, u); for (const [y, c, w] of [[210, '#a8742e', 8]]) { limb([[x1 - 270, y], [x1, y]], c, w); limb([[x1 - 270, y - 2], [x1, y - 2]], '#c9923f', 2.4); } for (const x of [142, 258]) { g.beginPath(); g.ellipse(x, 210, 5, 10, 0, 0, 6.28); g.strokeStyle = '#fbe3a0'; g.lineWidth = 4; g.stroke(); limb([[x, 200], [x, 194]], '#e0a94c', 5); g.beginPath(); g.ellipse(x, 210, 5, 10, 0, -1.57, 1.57); g.strokeStyle = '#e0a94c'; g.stroke(); }
        const hx = x1 - 262; if (u < 1) { limb([[hx - 60, 250], [hx - 6, 214]], '#efe6d2', 20); limb([[hx - 14, 218], [hx + 8, 211]], '#a26a44', 13); } else { limb([[20, 262], [62, 218]], '#efe6d2', 20); limb([[56, 222], [70, 211]], '#a26a44', 13); } });
    },
    drill({ s, now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 1 }); lens(v, 1, () => { const X = lerp(110, 215, ramp(s, 0, 8)), st = (n) => now * 4 + n * 1.5, Y = 184 - Math.abs(Math.sin(now * 4)); person('lev2', X - 78, 243, { k: 0.96, face: 1, step: st(2), h1: [4, -78] }); person('lev4', X + 64, 243, { k: 0.96, face: 1, step: st(3), h1: [4, -78] }); limb([[X - 118, Y - 12], [X + 118, Y - 12]], '#7a5236', 15); limb([[X - 112, Y - 16], [X + 100, Y - 16]], '#94694a', 3); oval(X + 119, Y - 12, 4.6, 7.4, '#d8b27a'); oval(X + 119, Y - 12, 2.2, 4, '#b98a55'); limb([[X - 30, Y - 14], [X - 38, Y - 26]], '#7a5236', 6); person('lev', X + 90, 250, { face: 1, step: st(0), h1: [4, -76] }); person('levy', X - 94, 250, { face: 1, step: st(1), h1: [4, -76] }); person('ot', 366, 250, { face: -1, h1: [26, -74 + Math.sin(now * 4) * 6] }); }); },
    band({ s, now, p, B }) { // 站位：钹在前，瑟、琴在后；play 2 大家回头
      const v = cam(p, now), pl = B.p.play; G.tentyard(v, now, { time: 'day', fire: 0 }); lens(v, 1, () => { const f = pl === 2 ? 1 : 1, q = pl === 1 ? 1 : 0, inn = pl === 0 ? 1 - ramp(s, 0, 4) : 0, st = (n) => (inn > 0.01 ? now * 5 + n : null); player('lyre', 'levy', 126 - inn * 150, 240, now, { play: q, f, step: st(1) }); player('lyre', 'lev2', 76 - inn * 160, 244, now + 1, { play: q, f, step: st(2) }); player('harp', 'lev4', 180 - inn * 150, 240, now + 2, { play: q, f, step: st(3) }); player('harp', 'lev', 232 - inn * 140, 244, now + 3, { play: q, f, step: st(4) }); player('cym', 'lev2', 286 - inn * 130, 250, now, { play: q, f, step: st(5) }); if (pl !== 2) player('cym', 'levy', 336 - inn * 120, 252, now + 1, { play: q, f, step: st(6) }); all(B, s, now); });
    },
    start({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'dawn' }); lens(v, 1, () => { if (B.p.out) { const X = lerp(330, 96, ramp(s, 0.4, 8.6)); g.save(); g.beginPath(); g.rect(-1600, -300, 1942, 900); g.clip(); H.carried(X, 252, now, { k: 0.9, face: -1, shine: 0.55, who: ['lev', 'levy', 'lev2', 'lev4'] }); g.restore(); } all(B, s, now); }); },
    gifts({ s, now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 1 }); lens(v, 1, () => { G.hornaltar(200, 244, 1.1, { fire: 1, now }); for (let n = 0; n < 7; n++) { const u = md(now * 0.1 + n / 7); oval(200 + Math.sin(u * 4 + n) * 16 * u, 178 - u * 170, 10 + u * 20, 8 + u * 14, `rgba(232,226,214,${0.36 * (1 - u)})`); } person('zadok', 116, 248, { face: 1, h1: [24, -84], h2: [-16, -80], nod: -0.14 }); person('lev', 290, 248, { face: -1, h1: [26, -62] }); person('lev2', 330, 244, { face: -1 }); person('levy', 72, 244, { face: 1 }); for (let i = 0; i < 9; i++) tiny(-190 + i * 26, 238 + (i % 2) * 5, 2, i); for (let i = 0; i < 9; i++) tiny(380 + i * 26, 238 + (i % 2) * 5, 2, i); }); },
    parade({ s, now, p, B }) { // x 1 起奏 2 大卫在队伍里 3 近看 4 走远，进城
      const v = cam(p, now), m = B.p.x; city(v, now); lens(v, 1, () => { palace(350, now, { on: 1 }); crowd(-420, 340, 222, 2, now, { rows: 2, gap: 21, bob: 1, up: 1 }); crowd(520, 900, 224, 2, now, { rows: 2, gap: 21, bob: 1, up: 1 });
        const X = m === 1 ? lerp(-180, -60, ramp(s, 0, 8)) : m === 2 ? lerp(20, 60, ramp(s, 0, 9)) : m === 3 ? lerp(40, 70, ramp(s, 0, 7)) : lerp(60, 270, ramp(s, 0, 8)), st = now * 5; H.carried(X, 252, now, { k: 0.86, shine: 0.55, who: FOUR }); dancer(X + 160, 262, now); player('harp', 'lev4', X + 206, 252, now, { step: st }); player('lyre', 'lev2', X + 252, 256, now, { step: st + 1 }); player('horn', 'levy', X + 300, 250, now, { step: st + 2 }); player('cym', 'lev', X + 352, 258, now, { step: st + 3 }); person('chen', X + 400, 256, { face: -1, h1: [24, -90 + Math.sin(now * 5) * 6], h2: [-18, -84], step: st }); if (m !== 3) player('shofar', 'lev', X - 134, 256, now, { step: st }); if (m === 4) player('lyre', 'obedlin', X - 190, 258, now, { step: st + 2 }); });
    },
    window({ s, now, p, B }) { // 从屋里往窗外看：米甲在左，队伍在下面
      const v = cam(p, now), L = B.p.look; sky('day', v, now, { sun: [300, 40, 14], hills: ['#a3a488', '#8f9270'], y: 150 }); lens(v, 0.92, () => { box(-1600, 150, 3600, 900, '#d0b483'); for (const [x, k] of [[150, 0.9], [214, 1.05], [280, 0.95], [340, 1.1]]) S.house(x, 158, k, 0, '#d8bd92', '#b99b70'); box(-1600, 158, 3600, 900, '#dcc394'); for (let i = 0; i < 22; i++) tiny(110 + i * 13, 168 + (i % 2) * 3, 0.95, i, 0.6); const X = L === 2 ? lerp(172, 214, ramp(s, 0, 7)) : L === 1 ? lerp(126, 160, ramp(s, 0, 6)) : lerp(100, 160, ramp(s, 0, 7)); H.carried(X, 194, now, { k: 0.4, shine: 0.7, who: FOUR }); dancer(X + 66, 197, now, 0.44); for (let i = 0; i < 4; i++) player(['harp', 'lyre', 'cym', 'horn'][i], FOUR[i], X + 90 + i * 21, 194 + (i % 2) * 3, now, { k: 0.42, step: now * 5 + i }); for (let i = 0; i < 24; i++) tiny(104 + i * 13, 214 + (i % 2) * 3, 1.15, i + 3, 0.6); });
      lens(v, 1, () => { const WL = '#b98f6a', a = 116, b = 322, t0 = 44, bt = 206; box(-1600, -900, 1600 + a, 2200, WL); box(b, -900, 1700, 2200, WL); box(a - 1, -900, b - a + 2, 900 + t0, WL); box(a - 1, bt, b - a + 2, 1100, WL); box(-1600, -900, 3600, 912, '#4c2f26'); box(-1600, 10, 3600, 10, '#8f5634'); box(-1600, 262, 3600, 900, '#7a5440'); for (const x of [a - 10, b]) box(x, t0 - 8, 10, bt - t0 + 14, '#8f5634'); box(a - 10, t0 - 10, b - a + 20, 11, '#8f5634'); box(a - 18, bt, b - a + 36, 10, '#a9744a', 2); poly([[b + 6, t0 - 20], [b + 60, t0 - 20], [b + 52, 240], [b + 14, 240]], '#7a3f5a'); limb([[b - 6, t0 - 22], [b + 72, t0 - 22]], '#e0a94c', 4); poly([[a, bt + 10], [b, bt + 10], [b - 60, 330], [a - 60, 330]], 'rgba(255,240,200,.12)');
        person('michal', 98, 268, { k: 1.16, face: 1, h1: L === 1 ? [10, -58] : [28, -56], h2: L === 1 ? [16, -54] : [22, -52], nod: L ? 0.16 : 0.1, lean: L === 1 ? -0.05 : 0.06 }); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
