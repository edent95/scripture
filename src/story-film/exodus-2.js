// 《出埃及记》第 2 章，「讲成故事」的写法：不能哭的孩子、芦苇里的箱子、远远站着的姐姐；长大以后两边都不是自己人的摩西，逃到一口井边。
// 埃及人被打死只画：左右看、扬起来的沙、抹平的沙。上帝只用上面来的光。镜头：p 里的 cx、cy、z。摩西在埃及穿细麻布（mosesE），到了米甸换回 FOLK.moses。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const girl = (top, shade, wrap) => ({ ...FOLK.zipporah, top, cloth: top, shade, wrap, band: shade, sash: '#e8cf9a' });
const MORE = {
  ...EGYPT_FOLK,
  mom: { ...FOLK.woman, skin: '#ad7449', hair: '#2a1a18', top: '#c98f3f', cloth: '#c98f3f', shade: '#a4722d', sash: '#7a3f3a', wrap: '#e9d8b4', band: '#a4722d' },
  dad: { ...FOLK.man, top: '#7a6a8a', cloth: '#7a6a8a', shade: '#5f516d', sash: '#d9c49a', beard: '#2a1c1a' },
  mosesE: { ...FOLK.moses, top: '#f5efe0', cloth: '#f5efe0', shade: '#d3cbb5', sash: '#a8543a', edge: '#f0b451', wrap: undefined }, mosesK: { ...FOLK.child, top: '#f5efe0', cloth: '#f5efe0', shade: '#d3cbb5', sash: '#a8543a', hair: '#3a2a22' },
  maid: { ...EGYPT_FOLK.scribe, top: '#f1ead8', sash: '#2f8f8a' }, maid2: { ...EGYPT_FOLK.scribe, top: '#e6efe6', cloth: '#e6efe6', shade: '#c2d0c4', sash: '#b8433a' },
  worker: { ...FOLK.servant, skin: '#94603d', top: '#c2b08b', cloth: '#d8c39a', shade: '#b39d74', sash: '#8a5a3a', beard: '#1d1518' }, worker2: { ...FOLK.servant, skin: '#a56b45', top: '#a69070', cloth: '#b9a07c', shade: '#957e5c', sash: '#5a4636', wrap: '#d8cfb8', band: '#8a5a3a' },
  g1: girl('#8f4a5f', '#6f3748', '#d9a9b4'), g2: girl('#4f7f8f', '#3b626f', '#b4d0d8'), g3: girl('#7f8f4a', '#626f37', '#d0d8a4'), herd: { ...FOLK.man, top: '#5a4a44', cloth: '#5a4a44', shade: '#433632', sash: '#a87a3c', wrap: '#8a7a68', band: '#3a2a22' },
};

const HUT = { cx: 180, cy: 155, z: 1.15, night: 0, hush: 0, pound: 0, steps: 0, chest: 0, pitch: 0, fam: 1 };
const BANK = { cx: 160, cy: 160, z: 1, dawn: 0, mx: 900, mk: 0, chx: 104, sx: -150, sc: 0, px: 900, mdx: 900, land: 0, open: 0, pk: 0, held: 0, run: 0 };
const WORK = { cx: 200, cy: 150, z: 1, mx: -60, dusk: 0, above: 0, look: 0 };
const WALL = { cx: 200, cy: 155, z: 1.2, mx: 60, beat: 1, look: 0, bury: 0, gust: 0, brush: 0 };
const WELL = { cx: 190, cy: 155, z: 0.95, mx: 44, ms: 1, gx: 0, hx: 900, draw: 0, arm: 0, hot: 0 };
const CAMP = { cx: 200, cy: 150, z: 1, night: 0, gx: 0, eat: 0, wed: 0, baby: 0, up: 0 };
const START = {
  hut: { ...HUT, z: 1.4 }, hutD: { ...HUT, pound: 1 }, hutN: { ...HUT, night: 1, steps: 1 }, hutC: { ...HUT, night: 1, fam: 0, chest: 0.05, cx: 230, z: 1.6 },
  bank: { ...BANK, dawn: 1, mx: 420, chx: 128 }, bankD: BANK, bankP: { ...BANK, px: 620, sc: 0.3 }, bankM: { ...BANK, px: 300, mdx: 250, sc: 1 }, bankO: { ...BANK, px: 262, mdx: 330, land: 1, pk: 1, sc: 1, chx: 214, cx: 220, z: 1.6 }, bankS: { ...BANK, px: 262, mdx: 330, land: 1, open: 1, pk: 1, sc: 0.2, chx: 214, run: 1 }, bankW: { ...BANK, px: 262, mdx: 340, land: 1, open: 1, pk: 0, held: 1, sx: 40, mx: 60, chx: 330 },
  dune: { cx: 120, cy: 150, z: 1, x: 60 }, palace: { cx: 10, cy: 145, z: 0.95, x: -170, stay: 0 }, palaceB: { cx: 190, cy: 160, z: 1.4, x: 120, stay: 1 },
  work: WORK, workX: { ...WORK, mx: 88, cx: 140, z: 1.6 }, fight: { cx: 200, cy: 155, z: 1.1, mx: -30, part: 0, stare: 0 }, groan: { ...WORK, mx: 900, dusk: 0.8, cx: 300, z: 0.9 },
  wall: WALL, throne: { cx: 270, cy: 145, z: 1.1, go: 0 }, flee: { cx: 120, cy: 150, z: 1.1, x: 60, wild: 0 }, wild: { cx: 80, cy: 140, z: 0.8, x: 40, wild: 1 },
  well: { ...WELL, mx: -160, ms: 0 }, wellG: WELL, wellS: { ...WELL, hx: 560, draw: 1 }, wellR: { ...WELL, hx: 500, gx: 60, ms: 0, mx: 140, draw: 1, cx: 330 }, wellW: { ...WELL, gx: 0, ms: 0, mx: 130, draw: 1 }, wellE: { ...WELL, gx: 900 },
  camp: { ...CAMP, gx: 220 }, campW: { ...CAMP, night: 0.6, eat: 1, gx: 0 }, campB: { ...CAMP, night: 1, wed: 1, baby: 1, cx: 170, z: 1.4 },
  fathers: { cx: 200, cy: 150, z: 0.9 }, hill: { cx: 160, cy: 145, z: 1, x: 80 }, hillE: { cx: 220, cy: 150, z: 1.5, x: 120 },
};
export const BEATS = chain(START, [
  ['孩子生下来了，是个男孩', 'hut', 6, { cx: 262, cy: 178, z: 1.9 }],
  ['希伯来人的男婴，要扔进尼罗河', 'hut', 7, { cx: 196, cy: 150, z: 1.1 }],
  ['母亲抱起他', 'hut', 7, { cx: 268, cy: 184, z: 2.7 }],
  ['孩子可以藏，哭声怎么藏', 'hutD', 8, { cx: 170, cy: 156, z: 1.25, pound: 1, hush: 1 }],
  ['脚步声停在了门外', 'hutN', 8, { cx: 150, cy: 162, z: 1.35, steps: 1, hush: 1 }],
  ['她没法再藏了', 'hutN', 6, { cx: 268, cy: 180, z: 2.5, steps: 0 }],
  ['她抱回一捆纸莎草', 'hutC', 8, { cx: 246, cy: 182, z: 1.9, chest: 0.85 }],
  ['涂上沥青和柏油', 'hutC', 7, { cx: 226, cy: 204, z: 2.9, chest: 1, pitch: 1 }],
  ['天还没亮，她抱着箱子下到水边', 'bank', 8, { cx: 150, cy: 188, z: 1.75, mx: 166, mk: 1, chx: 128 }],
  ['她松开手，走了', 'bank', 7, { cx: 250, cy: 156, z: 1, mx: 380, mk: 0, chx: 104, dawn: 0.7 }],
  ['姐姐没有走', 'bankD', 7, { cx: -20, cy: 160, z: 1.05, dawn: 0.4 }],
  ['箱子在芦苇中间轻轻地晃', 'bankD', 7, { cx: 104, cy: 214, z: 2.4, dawn: 0 }],
  ['远处有人说笑', 'bankP', 7, { cx: 330, cy: 160, z: 1, px: 400 }],
  ['走在前面的那一位，头上戴着金子', 'bankP', 6, { cx: 330, cy: 172, z: 1.8, px: 320 }],
  ['姐姐的心往下一沉', 'bankP', 6, { cx: -130, cy: 196, z: 2.1, sc: 1 }],
  ['公主停住了', 'bankM', 8, { cx: 200, cy: 170, z: 1.2, px: 300, mdx: 150 }],
  ['这一回，没有人去关窗', 'bankO', 8, { cx: 214, cy: 224, z: 3.2, open: 1 }],
  ['公主看了他很久', 'bankO', 7, { cx: 240, cy: 190, z: 1.9 }],
  ['姐姐在草丛里，眼睛一眨不眨', 'bankO', 6, { cx: 58, cy: 180, z: 0.78 }],
  ['那双手没有把盖子盖回去', 'bankO', 7, { cx: 246, cy: 190, z: 2.4, held: 1 }],
  ['姐姐从草丛里站起来', 'bankS', 6, { cx: 170, cy: 168, z: 1.25, sx: 160, sc: 0, held: 1 }],
  ['她没有说这是她弟弟', 'bankS', 6, { cx: 206, cy: 186, z: 2, sx: 178, sc: 0, held: 1, run: 0 }],
  ['她转过土坡，拼命地跑起来', 'dune', 7, { cx: 290, cy: 146, z: 1.15, x: 300 }],
  ['母亲站在公主面前', 'bankW', 6, { cx: 190, cy: 170, z: 1.5, mx: 186, sx: 130 }],
  ['现在他又回到她怀里', 'bankW', 7, { cx: 190, cy: 178, z: 2.2, mx: 186, sx: 146, held: -1 }],
  ['有一天，她牵着他的手', 'palace', 8, { cx: 60, cy: 145, z: 1.05, x: 60 }],
  ['公主给他起名叫摩西', 'palaceB', 7, { cx: 232, cy: 166, z: 1.75 }],
  ['许多年过去，摩西长大了', 'work', 7, { cx: 170, cy: 142, z: 0.9, mx: 40 }],
  ['背砖的人见到他的衣服', 'work', 7, { cx: 160, cy: 158, z: 1.5, mx: 88 }],
  ['摩西想说，我和你们是一样的人', 'workX', 6, { cx: 108, cy: 156, z: 2.4, mx: 92 }],
  ['墙那边传来一声喊', 'wall', 6, { cx: 240, cy: 158, z: 1.4, mx: 70 }],
  ['摩西「左右看了看', 'wall', 6, { cx: 96, cy: 150, z: 2.4, mx: 96, look: 1 }],
  ['埋在沙里', 'wall', 7, { cx: 220, cy: 160, z: 1.15, mx: 206, look: 0, beat: 0, bury: 1, gust: 1 }],
  ['风吹过来，沙子又平了', 'wall', 7, { cx: 214, cy: 176, z: 2.3, bury: 1, brush: 1, gust: 0.3 }],
  ['第二天他又去了', 'fight', 7, { cx: 210, cy: 152, z: 1.15, mx: 60 }],
  ['他把他们拉开', 'fight', 6, { cx: 216, cy: 158, z: 1.7, mx: 196, part: 1 }],
  ['那人盯着他身上的细麻布', 'fight', 6, { cx: 246, cy: 152, z: 2.3 }],
  ['旁边的人都放下了砖', 'fight', 7, { cx: 200, cy: 140, z: 0.82, stare: 1 }],
  ['王宫也知道了', 'throne', 6, { cx: 226, cy: 146, z: 1.2, go: 1 }],
  ['他逃了。没有人', 'flee', 7, { cx: 260, cy: 150, z: 1.05, x: 270 }],
  ['走过沙漠，走过石头山', 'wild', 8, { cx: 250, cy: 130, z: 0.72, x: 280 }],
  ['来了七个姑娘', 'wellG', 7, { cx: 220, cy: 156, z: 0.95, draw: 0.6 }],
  ['她们一桶一桶地打水', 'wellG', 7, { cx: 190, cy: 178, z: 1.7, draw: 1 }],
  ['挥着棍子，把姑娘们和羊都赶开', 'wellS', 7, { cx: 360, cy: 150, z: 0.86, hx: 306, gx: 262 }],
  ['摩西坐在那里看着', 'wellS', 6, { cx: 56, cy: 172, z: 2.2 }],
  ['摩西却站起来救了她们', 'wellS', 7, { cx: 296, cy: 156, z: 1.15, ms: 0, mx: 222, arm: 1 }],
  ['那几个牧羊人走了', 'wellR', 6, { cx: 330, cy: 150, z: 0.82, hx: 640, gx: 0 }],
  ['然后他拿起桶', 'wellW', 7, { cx: 190, cy: 172, z: 1.55, mx: 176, draw: 1, arm: 0 }],
  ['姑娘们到家的时候', 'camp', 7, { cx: 220, cy: 152, z: 1.1, gx: 0 }],
  ['有一个埃及人救我们', 'camp', 7, { cx: 216, cy: 158, z: 1.75 }],
  ['井边，那个人还坐在那里', 'wellE', 6, { cx: 90, cy: 158, z: 1.4 }],
  ['他去了，就住了下来', 'campW', 7, { cx: 190, cy: 166, z: 1.35, night: 0.8 }],
  ['他脱下埃及的细麻布', 'hillE', 7, { cx: 210, cy: 156, z: 1.7, x: 190 }],
  ['后来，他们有了儿子', 'campB', 7, { cx: 176, cy: 160, z: 1.9, up: 1 }],
  ['我在外国的土地上成了寄居的人', 'campB', 7, { cx: 190, cy: 110, z: 0.75, up: 0.3 }],
  ['砖还是要做，墙还是要砌', 'groan', 7, { cx: 260, cy: 150, z: 1.1 }],
  ['那哭声没有散掉', 'groan', 8, { cx: 240, cy: 90, z: 0.78, above: 0.6 }],
  ['他记起从前和亚伯拉罕', 'fathers', 8, { cx: 200, cy: 156, z: 1.3 }],
  ['上帝看见了以色列人', 'groan', 8, { cx: 240, cy: 120, z: 0.8, above: 1, dusk: 1 }],
  ['很远的地方，摩西赶着羊', 'hill', 8, { cx: 250, cy: 130, z: 0.75, x: 250 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, cam, stars, ridge, flat, sky, wash, jar, palm, sheep, rock, tent, well, staff, dust } = S;
  const mod = (x, m = 1) => ((x % m) + m) % m;
  const babe = (x, y, k = 1, rot = 0, f = 1) => put(x, y, k, () => { oval(3, 0, 16, 7.6, '#d9c9a4'); oval(2, -1.2, 15, 6.4, '#f3e8cc'); oval(-11, -1.6, 8, 7.6, '#f3e8cc'); oval(-11.6, -2.6, 5.4, 5.4, '#b57c55'); for (const u of [-1, 5, 11]) limb([[u, -7], [u + 3.4, 5]], '#cdb98c', 1.5); }, rot, f);
  const COL = ['#e2cfa4', '#c98a5a', '#8fa3b0', '#b8735f', '#a9b083', '#d9b560', '#94788f'];
  const mini = (x, y, k, i, bob = 0) => { poly([[x - 2.2 * k, y - 15 * k - bob], [x + 2.2 * k, y - 15 * k - bob], [x + 4 * k, y], [x - 4 * k, y]], COL[i % 7]); oval(x, y - 17.6 * k - bob, 2.8 * k, 3.1 * k, i % 3 ? '#7a4a30' : '#ddd0b0'); };
  const reed = (x, y, h, now, i = 0) => { const w = Math.sin(now * 0.9 + x * 0.05 + i) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); g.strokeStyle = i % 2 ? '#4f8a4f' : '#3f7448'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); for (let n = -3; n <= 3; n++) limb([[x + w, y - h], [x + w + n * 5.4, y - h - 15 + Math.abs(n) * 3]], i % 2 ? '#93b563' : '#7ba155', 1.8); };
  /** 纸莎草编的箱子，底中点 (x, y)。built 编了多高；pitch 涂了多少沥青；open 盖子掀开多少，掀开看得见孩子 */
  const chest = (x, y, k, { built = 1, pitch = 1, open = 0, rot = 0, now = 0, empty = 0 } = {}) => put(x, y, k, () => {
    const h = 22 * built, c = '#c9a75c', d = '#a5843f';
    if (open > 0.02) { poly([[-26, -h], [26, -h], [22, -h - 7], [-22, -h - 7]], '#5a3f2a'); if (!empty) { oval(4, -h - 2, 17, 6, '#f3e8cc'); oval(-13, -h - 4, 6.4, 6.4, '#b57c55'); oval(-14, -h - 8, 5, 3, '#2a1a18'); const q = Math.sin(now * 5); limb([[-5, -h - 3], [-3 + q * 2, -h - 15 + q * 2]], '#b57c55', 3.6); limb([[2, -h - 3], [6 - q * 2, -h - 14 - q * 2]], '#b57c55', 3.6); } }
    poly([[-28, -h], [28, -h], [24, 0], [-24, 0]], c); for (let r = 0; r < Math.ceil(h / 5.5); r++) for (let n = 0; n < 8; n++) box(-25 + n * 6.4 + (r % 2) * 3.2, -h + r * 5.5 + 1, 3.4, 3, d, 1);
    if (built < 0.95) for (let n = 0; n < 9; n++) limb([[-25 + n * 6.2, -h], [-27 + n * 6.8 + Math.sin(now + n), -h - 16 + (n % 3) * 3]], '#8fa858', 1.8);
    if (pitch > 0.02) { g.save(); g.beginPath(); g.rect(-30, -h - 2, 60 * pitch, h + 3); g.clip(); poly([[-27.4, -h * 0.72], [27.4, -h * 0.72], [24.4, 1], [-24.4, 1]], '#3a2a28'); limb([[-24, -h * 0.5], [22, -h * 0.5]], 'rgba(200,170,150,.3)', 1.6); g.restore(); }
    if (built > 0.98) put(-26, -h, 1, () => { g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(26, -17, 55, 0); g.closePath(); g.fillStyle = '#d8b769'; g.fill(); limb([[-3, 0], [55, 0]], d, 3); for (let n = 1; n < 6; n++) limb([[n * 9, -1], [n * 9, -7 + Math.abs(n - 3) * 1.6]], d, 1.6); }, -1.75 * open);
  }, rot);
  const inside = (v, night, hush, steps, now) => {
    wash(['#6f5240', '#8d6a4e', '#a07a58']);
    lens(v, 1, () => {
      box(-1600, 236, 3600, 700, '#6b4c38'); limb([[-1600, 236], [1900, 236]], '#573b2c', 3); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 280, 24, 4, 'rgba(70,46,34,.2)', 2); for (let k = -6; k < 10; k++) box(k * 150 - 30, -400, 20, 450, '#5a3f2e'); box(-1600, 40, 3600, 14, '#4e3627');
      box(176, 74, 48, 44, '#4e3627', 3); box(181, 79, 38, 34, night > 0.5 ? '#1a2350' : '#a8d2d8', 1); box(181, 79, lerp(5, 38, hush), 34, '#8a5f3c', 1); if (hush > 0.6) for (const x of [190, 200, 210]) limb([[x, 81], [x, 111]], '#6b4730', 1.6);
      const open = night < 0.5; if (open) poly([[4, 236], [48, 236], [130, 290], [30, 290]], 'rgba(255,226,170,.22)'); box(-2, 108, 56, 128, '#4e3627', 3); box(4, 114, 44, 122, open ? '#ecd49c' : '#7a5238', 2); if (open) { box(4, 114, 44, 70, '#a8d2d8', 1); box(4, 114, 9, 122, '#7a5238', 1); } else for (const y of [140, 190]) limb([[6, y], [46, y]], '#573b2c', 3);
      if (steps > 0.02) fade(steps, () => { glow(26, 232, 56, 0.8, '255,190,110'); box(5, 228, 42, 6, '#ffcf82'); for (const x of [15, 30]) box(x + Math.sin(now * 0.7) * 1.5, 227, 9, 8, '#241822', 2); });
      box(330, 152, 62, 7, '#4e3627', 2); jar(346, 152, 0.7, '#b0653a'); jar(372, 152, 0.56, '#c98a4a');
    });
  };
  function hut({ now, p }) {
    const v = cam(p, now), n = p.night, br = Math.sin(now * 1.3) * 0.5, st = p.steps; inside(v, n, p.hush, st, now);
    lens(v, 1, () => {
      box(204, 239, 170, 6, '#8a5a4a', 3); E.dim(0.34 * n + 0.12 * st, '20,12,40'); glow(318, 170, 220, (0.62 - 0.25 * st) * n, '255,186,104'); if (n > 0.3) oil(352, 150, 0.9, now, 1 - 0.45 * st);
      if (p.fam > 0.5) {
        const pd = p.pound > 0.5 ? Math.abs(Math.sin(now * 3.4)) : 0;
        if (st < 0.5 && n < 0.5) { person('miriam', 100, 244, { k: 0.72, face: -1, lean: 0.12 + 0.1 * (1 - pd), h1: p.pound > 0.5 ? [20, -54 - pd * 20] : [14, -46], h2: p.pound > 0.5 ? [16, -48 - pd * 20] : null }); if (p.pound > 0.5) { limb([[84, 212 - pd * 14], [84, 236 - pd * 14]], '#8a5a34', 5); poly([[72, 224], [96, 224], [92, 247], [76, 247]], '#9a7a5a'); oval(84, 224, 12, 3.4, '#6b4c38'); } }
        else person('miriam', 226, 246, { k: 0.72, face: st > 0.3 ? -1 : 1, lean: st > 0.3 ? -0.08 : 0.06, h1: [12, -50], breath: st > 0.3 ? 0 : br });
        person('dad', p.hush > 0.5 && st < 0.5 && n < 0.5 ? 172 : 178, 240, { face: st > 0.3 || n > 0.5 ? -1 : 1, h1: st > 0.3 || n > 0.5 ? [16, -56] : p.hush > 0.05 ? [24, lerp(-60, -118, cl(p.hush * 2))] : [16, -48], breath: st > 0.3 ? 0 : br });
        const c = n > 0.5 ? 5 : 0; person('mom', 288, 242, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.14, nod: st > 0.3 ? 0.1 : 0.42, breath: st > 0.3 ? 0 : br, h1: [26 - c, -33 - c], h2: [16 - c, -31 - c] }); babe(270 + c, 204 - c + br * 0.6, 1.1, 0.16 + (p.pound > 0.5 ? Math.sin(now * 7) * 0.06 : 0)); oval(264 + c, 209 - c, 4, 3.6, MORE.mom.skin); oval(276 + c, 209 - c, 4, 3.6, MORE.mom.skin);
        if (p.pound > 0.5) for (let k = 0; k < 3; k++) { const u = mod(now * 0.9 + k / 3); limb([[252 - u * 12, 196 - k * 5 - u * 6], [246 - u * 14, 194 - k * 7 - u * 7]], `rgba(255,236,190,${0.8 * (1 - u)})`, 2.2); }
      } else {
        // 灯下编箱子、涂沥青
        const w = Math.sin(now * 2.6), pt = p.pitch; person('mom', 286, 242, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.3, nod: 0.3, h1: [36 + w * 3 - pt * 2, -26 - w * 3], h2: [28 - w * 3, -30 + w * 2] });
        chest(222, 244, 1.05, { built: p.chest, pitch: pt, now }); if (pt > 0.05) { limb([[250 - w * 3, 215 - w * 3], [238 - w * 3, 224 - w * 3]], '#8a5a34', 3.4); oval(237 - w * 3, 225 - w * 3, 4, 3, '#2a1c1e'); put(178, 248, 1, () => { poly([[-13, -13], [13, -13], [9, 2], [-9, 2]], '#a8623c'); oval(0, -13, 13, 3.6, '#241822'); }); } else { for (let k = 0; k < 9; k++) limb([[150 + k * 2.4, 248 - (k % 3) * 3], [196 + k * 2, 244 - (k % 3) * 3]], k % 2 ? '#8fa858' : '#a9bf6e', 3); limb([[172, 238], [176, 250]], '#c9a26a', 3); }
        put(338, 238, 1, () => babe(0, 0, 0.95, 0));
      }
    });
  }
  /** 尼罗河边：前面一条岸，箱子浮在芦苇里 */
  function bank({ now, p, B }) {
    const v = cam(p, now), d = p.dawn; sky('day', v, now, { sun: [330, 46, 14], hills: ['#d8b98c', '#c9a675'], y: 166 }); fade(d, () => sky('dusk', v, now, { sun: null, hills: ['#5f4a78', '#4c3d68'], y: 166 }));
    const br = Math.sin(now * 1.3) * 0.5;
    lens(v, 0.5, () => { box(-1500, 168, 3500, 14, d > 0.5 ? '#4c4460' : '#a9b56a'); for (let k = -9; k < 15; k++) palm(k * 104 + 30, 174, 0.5, now); });
    lens(v, 0.8, () => { box(-1600, 178, 3700, 900, d > 0.5 ? '#4f5580' : '#5aa0b4'); for (let k = 0; k < 40; k++) { const y = 184 + RN[k] * 70, x = -560 + mod(RN[k + 50] * 1500 + now * 7, 1500), w = 8 + (y - 180) * 0.4; limb([[x - w, y], [x + w, y]], `rgba(240,250,250,${0.18 + RN[k + 90] * 0.3})`, 1.7); } });
    lens(v, 1, () => {
      for (let k = 0; k < 30; k++) { const x = -330 + k * 33 + RN[k] * 14; if (x > 205 && x < 600) continue; reed(x, 240, 46 + RN[k + 30] * 40, now, k); }
      const bob = Math.sin(now * 1.5) * 1.6, onLand = p.land > 0.5;
      if (p.mdx < 800 && !onLand) { const go = Math.abs(p.mdx - B.p.mdx) > 2; person('maid2', p.mdx, 264, { face: -1, step: go ? now * 4 : null, lean: p.mdx < 170 ? 0.35 : 0.08, h1: [32, -38] }); }
      if (!onLand) { put(p.chx, 246 + bob, 1, () => chest(0, 0, 0.92, { now }), Math.sin(now * 1.1) * 0.05); }
      box(-1600, 245, 3700, 30, d > 0.5 ? '#46507c' : '#4f95aa'); for (let k = 0; k < 14; k++) limb([[-300 + k * 60 + Math.sin(now + k) * 6, 250 + (k % 2) * 5], [-276 + k * 60 + Math.sin(now + k) * 6, 250 + (k % 2) * 5]], 'rgba(240,250,250,.4)', 1.8);
      for (const [x, i, h] of [[60, 1, 58], [76, 0, 70], [140, 1, 54], [40, 2, 78], [154, 3, 40]]) if (!(onLand && x > 130)) reed(x, 262, h, now, i);
      poly([[-1500, 262], [-200, 258], [100, 262], [300, 256], [2000, 258], [2000, 1200], [-1500, 1200]], d > 0.5 ? '#6a5a68' : '#cfae78'); poly([[-1500, 266], [-200, 262], [100, 266], [300, 260], [2000, 262], [2000, 1200], [-1500, 1200]], d > 0.5 ? '#75646c' : '#dcbd86');
      // 公主和侍女
      if (p.px < 800) {
        const go = Math.abs(p.px - B.p.px) > 2, st = go ? now * 5 : null, X = p.px, PK = p.pk, h = Math.max(0, p.held);
        if (!onLand) [['maid', 52], ['maid2', 100], ['maid', 150]].forEach(([w, o], i) => (i === 1 && p.mdx < 800 ? 0 : person(w, X + o, 262 + (i % 2) * 6, { face: -1, step: st ? st + i * 1.4 : null, h1: i ? [20, -56] : null })));
        else { person('maid2', 346, 264, { face: -1, nod: 0.2, h1: [18, -54], breath: br }); person('maid', 400, 266, { face: -1, nod: 0.15, breath: br }); chest(p.chx, 270, 1, { open: p.open, now, empty: p.held > 0.5 || p.held < 0 ? 1 : 0 }); }
        const hh = h > 0.02 ? [lerp(34, 26, h), lerp(-22, lerp(-56, -36, PK), h)] : p.held < -0.02 ? [30, -54] : PK > 0.5 ? [36, -24] : [18, -50];
        person('princess', X, 268, { face: -1, step: st, sit: PK, seat: 14, legs: PK > 0.5 ? 'cross' : 'front', lean: PK * 0.3, nod: 0.3 * PK, breath: br, h1: hh, h2: h > 0.02 ? [hh[0] - 9, hh[1] + 2] : null });
        if (h > 0.5) { const bx = X - hh[0] + 6, by = 268 + hh[1] - 5; babe(bx, by, 1, 0.12 + Math.sin(now * 2) * 0.03); oval(bx - 4, by + 6, 4, 3.4, FOLK.princess.skin); }
      }
      if (p.mx < 800) {
        const go = Math.abs(p.mx - B.p.mx) > 2, first = B.set === 'bank', away = first && p.mk < 0.5 && B.p.mk < 0.5, f = first ? (away ? 1 : -1) : 1, k = p.mk, own = p.held < -0.5;
        person('mom', p.mx, 270, { face: f, step: go && k < 0.3 ? now * 5 : null, sit: k, seat: 14, legs: k > 0.5 ? 'cross' : 'front', lean: 0.08 + 0.35 * k, nod: away ? 0.4 : own ? 0.4 : 0.1, h1: first && !away ? [lerp(24, 38, k), lerp(-54, -24, k)] : own ? [22, -56] : null, h2: first && !away ? [lerp(16, 32, k), lerp(-52, -22, k)] : own ? [12, -54] : null });
        if (own) { babe(p.mx + 15, 270 - 62, 1, 0.1); oval(p.mx + 19, 270 - 56, 4, 3.4, MORE.mom.skin); }
      }
      // 姐姐
      if (B.set !== 'bank' || p.mx > 0) { const go = Math.abs(p.sx - B.p.sx) > 2, C = p.sc; person('miriam', p.sx, 268, { k: 0.74, face: 1, sit: C, seat: 16, step: go ? now * 9 : null, lean: 0.05 + 0.2 * C + (go ? 0.15 : 0), h1: B.set === 'bankS' && !go ? [26, -60] : [14, -46 + C * 18] }); }
      for (const [x, i, h] of [[-196, 0, 60], [-112, 1, 46], [-98, 2, 62], [-214, 1, 84], [470, 1, 80], [496, 0, 100]]) reed(x, 282, h, now, i);
    });
  }
  const load = (x, y, rot = 0.4) => put(x, y, 1, () => { for (let r = 0; r < 3; r++) box(-22, -8 - r * 9, 30, 8, r % 2 ? '#d9a06c' : '#c4854f', 1); }, rot);
  const bricks = (x0, top, d) => { box(x0, top, 1600, 236 - top, d ? '#a06e4c' : '#c18d5c'); for (let r = 0; r < Math.floor((232 - top) / 15); r++) for (let k = 0; k < 30; k++) box(x0 + 4 + k * 27 + (r % 2) * 13, 220 - r * 15, 24, 12, (r * 3 + k) % 4 ? (d ? '#8f6042' : '#b07c4e') : d ? '#a87552' : '#cd9a68', 1); };
  const site = (v, now, d) => { sky('noon', v, now, { sun: [280, 10, 17], hills: ['#dcbf90', '#cda877'], y: 196 }); fade(d, () => sky('dusk', v, now, { hills: ['#9a6a68', '#7d5560'], y: 196 })); lens(v, 0.6, () => { flat(206, d > 0.5 ? '#a87c62' : '#d9b983'); for (const x of [-220, -90, 120]) palm(x, 210, 0.7, now); }); };
  /** 工地：前面一队背砖的人，后面是城墙 */
  function work({ now, p, B }) {
    const v = cam(p, now), d = p.dusk, dk = d > 0.5; site(v, now, d);
    lens(v, 1, () => {
      flat(228, dk ? '#b98a66' : '#dcb981'); bricks(330, 110, dk); bricks(470, 60, dk); poly([[210, 236], [380, 112], [404, 112], [404, 236]], dk ? '#a87c5a' : '#cda06a');
      for (let k = 0; k < 7; k++) { const u = mod(now * 0.05 + k / 7), x = lerp(226, 390, u), y = lerp(228, 114, u); mini(x, y, 1.5, k); box(x - 5, y - 38, 11, 6, '#9a6440', 1); } for (let k = 0; k < 12; k++) mini(410 + k * 34, k < 2 ? 110 : 60, 1.4, k + 2, Math.abs(Math.sin(now * 2 + k)));
      if (dk) { for (let k = 0; k < 46; k++) mini(-240 + RN[k] * 700, 240 + RN[k + 40] * 26, 1.8 + RN[k + 9] * 0.5, k, Math.abs(Math.sin(now * 2 + k)) * 1.2); for (const [w, x, f] of [['worker', 180, 1], ['elder', 250, -1], ['woman', 310, 1], ['worker2', 372, -1]]) person(w, x, 264, { face: f, sit: 1, seat: 15, legs: 'cross', nod: -0.3 + Math.sin(now + x) * 0.05, h1: [24, -62 - Math.sin(now * 1.2 + x) * 3], h2: [18, -56] }); S.above(250, 250, p.above, now); return; }
      [['worker', 178, 0], ['worker2', 236, 1], ['worker', 300, 2]].forEach(([w, x, i]) => { person(w, x, 246 + i * 3, { face: -1, lean: 0.46, nod: 0.5, step: i ? now * 3 + i : null, h1: [6, -72], h2: [-6, -66] }); load(x - 6, 174 + i * 3, -0.4); });
      const go = Math.abs(p.mx - B.p.mx) > 2; person('mosesE', p.mx, 250, { step: go ? now * 4.6 : null, nod: 0.12, h1: B.set === 'workX' ? [22, -56] : null, breath: Math.sin(now * 1.2) * 0.5 });
      dust(264, now, 0.2);
    });
  }
  /** 墙后面 */
  function wall({ now, p, B }) {
    const v = cam(p, now), u = 0.5 + 0.5 * Math.sin(now * 3), bu = p.bury, br = Math.sin(now * 1.4) * 0.6; site(v, now, 0);
    lens(v, 1, () => {
      flat(228, '#e0c08a'); box(-1600, 90, 3600, 146, '#c18d5c'); for (let r = 0; r < 9; r++) for (let k = -14; k < 42; k++) box(k * 27 + (r % 2) * 13, 222 - r * 15, 24, 12, (((r * 3 + k) % 4) + 4) % 4 ? '#b07c4e' : '#cd9a68', 1); box(-1600, 82, 3600, 10, '#dcb27a'); poly([[-1500, 240], [2000, 236], [2000, 1200], [-1500, 1200]], '#e6c891');
      oval(300, 262, 190, 12, '#d8b679'); if (bu > 0.02) { oval(262, 254, 66 * bu, 11 * bu, '#d2ae70'); oval(258, 251, 52 * bu, 8 * bu, '#eed3a0'); limb([[330, 258], [372, 252]], '#7a4a2c', 4); }
      if (p.beat > 0.5) { person('worker2', 336, 252, { face: -1, sit: 0.75, seat: 16, lean: 0.5, nod: 0.4, h1: [20, -62], h2: [12, -66] }); load(376, 252, 0.1); person('taskmaster', 282, 248, { face: 1, lean: 0.15, h1: [26, -92 - u * 6], h2: [-8, -46] }); limb([[308, 160 - u * 6], [lerp(330, 312, u), lerp(128, 112, u)]], '#7a4a2c', 4); }
      const L = p.look, f = L > 0.5 && Math.sin(now * 1.5) < 0 ? -1 : 1, go = Math.abs(p.mx - B.p.mx) > 2 && bu < 0.1;
      if (p.brush > 0.02) { const q = Math.sin(now * 6) * 3; person('mosesE', p.mx, 250, { face: 1, nod: 0.45, lean: 0.12, h1: [26, -52 + q], h2: [24, -48 - q], breath: br }); for (let k = 0; k < 7; k++) { const t = mod(now * 0.9 + k / 7); oval(p.mx + 26 + Math.sin(k * 4) * 5, 204 + t * 44, 1.2, 1.6, `rgba(240,214,160,${1 - t})`); } }
      else person('mosesE', p.mx, 250, { face: f, step: go ? now * 5 : null, sit: bu, seat: 16, legs: bu > 0.5 ? 'cross' : 'front', lean: 0.06 + bu * 0.7, h1: bu > 0.3 ? [46 + Math.sin(now * 3) * 5, -8] : null, h2: bu > 0.3 ? [38 + Math.sin(now * 3) * 5, -8] : null, breath: br });
      if (p.gust > 0.02) for (let k = 0; k < 9; k++) oval(40 + mod(RN[k] * 460 + now * 70, 460), 170 + RN[k + 20] * 84, 50 + RN[k] * 34, 9 + RN[k + 5] * 8, `rgba(236,208,154,${0.34 * p.gust})`);
      for (let k = 0; k < 24; k++) { const x = -100 + mod(RN[k] * 700 + now * 46, 700); limb([[x, 262 + RN[k + 30] * 20], [x + 12, 261 + RN[k + 30] * 20]], 'rgba(255,240,205,.6)', 1.4); }
    });
  }
  function court({ now, p, B }) {
    const v = cam(p, now), th = B.set === 'throne', br = Math.sin(now * 1.2) * 0.5; E.hall(v, now, { royal: th ? 1 : 0, seat: th });
    lens(v, 1, () => {
      if (th) { person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.16, h1: [lerp(18, 42, p.go), lerp(-44, -66, p.go)], h2: [14, -44], breath: br }); person('scribe', 236, 240, { face: 1, nod: 0.35, lean: 0.12, h1: [16, -48] }); [[200, 0], [160, 1], [120, 2]].forEach(([x, i]) => { const X = x - p.go * 130; person('guard', X, 242 + i * 2, { face: -1, step: p.go > 0.02 && p.go < 0.98 ? now * 6 + i : null, h1: [16, -52] }); limb([[X - 16, 242], [X - 16, 108]], '#c9a26a', 3); poly([[X - 21, 110], [X - 16, 92], [X - 11, 110]], '#e8dcc0'); }); return; }
      const X = p.x, go = Math.abs(X - B.p.x) > 2, st = go ? now * 3.6 : null;
      if (p.stay < 0.5) { person('mom', X, 242, { face: 1, step: st, nod: 0.22, h1: [18, -44] }); person('mosesK', X + 30, 244, { k: 0.52, face: 1, step: st ? st * 1.7 : null, h2: [-16, -78], h1: [16, -48] }); person('princess', 210, 240, { face: -1, h1: [26, -52], h2: [18, -50], breath: br }); person('maid', 262, 238, { face: -1, breath: br }); }
      else { person('mom', X, 242, { face: 1, nod: 0.34, h1: [12, -48], h2: [6, -46], breath: br }); person('mosesK', 214, 244, { k: 0.52, face: 1, h1: [28, -72], nod: -0.25 }); person('princess', 254, 242, { face: -1, lean: 0.3, nod: 0.28, h1: [30, -40], h2: [20, -38], breath: br }); person('maid', 312, 238, { face: -1, breath: br }); }
    });
  }
  function fight({ now, p, B }) {
    const v = cam(p, now), t = p.part, q = Math.sin(now * 7) * (1 - t); site(v, now, 0);
    lens(v, 1, () => {
      flat(228, '#dcb981'); bricks(420, 80, 0);
      const s = p.stare; [['worker2', -10], ['worker', 40], ['worker', 356], ['worker2', 400], ['servant', 448]].forEach(([w, x], i) => { const f = x < 200 ? 1 : -1; person(w, x, 238 + (i % 2) * 4, { face: s > 0.4 || i % 2 ? f : -f, lean: 0.35 * (1 - s), h1: s > 0.4 ? null : [6, -72], breath: Math.sin(now + i) * 0.5 }); if (s < 0.4) load(x + 6 * (i % 2 ? f : -f), 168 + (i % 2) * 4, 0.35 * (i % 2 ? f : -f)); else load(x + 26 * f, 252, 0); });
      person('servant', lerp(188, 142, t) + q * 3, 250, { face: 1, lean: lerp(0.3, -0.05, t), nod: 0.1, h1: [lerp(30, 14, t), lerp(-72, -46, t) + q * 5], h2: [lerp(26, 8, t), lerp(-58, -44, t)] });
      person('worker', lerp(236, 268, t) - q * 3, 252, { face: -1, lean: lerp(0.32, 0.02, t), h1: [lerp(30, 32, t), lerp(-84 + q * 9, -66 - 3 * Math.sin(now * 2.2), t)], h2: [lerp(24, -6, t), lerp(-60, -42, t)] });
      const go = Math.abs(p.mx - B.p.mx) > 2; person('mosesE', p.mx, 256, { face: 1, step: go ? now * 6 : null, lean: s > 0.4 ? -0.08 : 0.04, h1: t > 0.1 && s < 0.4 ? [30, -62] : null, h2: t > 0.1 && s < 0.4 ? [-28, -58] : null });
      if (t < 0.5) for (let k = 0; k < 6; k++) oval(186 + RN[k] * 60, 250 + RN[k + 4] * 10, 22, 6, 'rgba(240,214,160,.5)');
    });
  }
  /** 逃：wild 0 夜里离开埃及，1 旷野 */
  function flee({ now, p }) {
    const v = cam(p, now), w = p.wild, x = p.x;
    if (w < 0.5) { sky('night', v, now, { sun: [90, 26, 12], hills: null }); fade(0.6, () => E.skyline(v, now, 196)); lens(v, 0.7, () => { for (const k of [-260, -190, -110, -20]) S.house(k, 226, 1.3, k === -110 ? 1 : 0, '#7d7088', '#635872'); }); } else sky('dawn', v, now, { sun: [330, 70, 18], hills: ['#b98a78', '#9a6a5c'], y: 196 });
    lens(v, 1, () => {
      if (w < 0.5) { flat(226, '#6a5c6c'); poly([[-1500, 250], [2000, 244], [2000, 268], [-1500, 276]], '#7d6d7c'); } else { poly([[-1500, 230], [-100, 224], [200, 232], [500, 220], [2000, 230], [2000, 1200], [-1500, 1200]], '#dcae7c'); for (const [a, b, k] of [[-120, 150, 3], [470, 130, 3.8], [620, 190, 3]]) rock(a, 240, k * 1.3, '#b07a5c', '#8f5f48'); rock(90, 270, 0.9); rock(360, 262, 0.7); for (let k = 0; k < 10; k++) limb([[x - 26 - k * 22, 256 + (k % 2) * 4], [x - 20 - k * 22, 256 + (k % 2) * 4]], 'rgba(120,76,54,.6)', 3); }
      person('mosesE', x, 256, { step: now * (w < 0.5 ? 7.4 : 3.6), lean: w < 0.5 ? 0.26 : 0.2, nod: w < 0.5 ? 0 : 0.3 }); if (w < 0.5) E.dim(0.12); else dust(262, now, 0.26);
    });
  }
  /** 米甸的井：石头井在左，水槽在右 */
  function wellset({ now, p, B }) {
    const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5, hot = B.set === 'wellE'; if (hot) sky('dusk', v, now, { sun: [330, 130, 18], hills: ['#8a5a68', '#6d4658'], y: 194 }); else sky('noon', v, now, { sun: [330, 20, 17], hills: ['#c9a08a', '#b58a72'], y: 194 });
    lens(v, 1, () => {
      poly([[-1500, 226], [200, 222], [2000, 228], [2000, 1200], [-1500, 1200]], hot ? '#b98462' : '#dcb584'); rock(-60, 232, 1.5, '#b98f70', '#997258'); rock(520, 232, 1.9, '#b98f70', '#997258'); palm(-120, 236, 1.05, now);
      const girls = p.gx < 800, GX = p.gx, who = ['zipporah', 'g1', 'g2', 'g3', 'g1', 'g2', 'g3'], sc = GX > 5 && GX < 800 && B.set !== 'wellR';
      if (girls) { for (let k = 3; k < 7; k++) person(who[k], 352 + (k - 3) * 30 + GX * 0.8, 236, { k: 0.86, face: sc && k % 2 ? 1 : -1, breath: br, h1: k % 2 ? [16, -50] : null }); }
      well(110, 252, 1.05); limb([[78, 240], [78, 170]], '#7a5236', 5); limb([[142, 240], [142, 170]], '#7a5236', 5); limb([[70, 172], [150, 172]], '#7a5236', 6);
      // 水槽
      poly([[196, 238], [346, 238], [340, 258], [202, 258]], '#a08c78'); poly([[196, 238], [346, 238], [342, 244], [200, 244]], '#7d6c5c'); if (p.draw > 0.05) { box(201, 239, 140, 4.4, '#7fc4d8', 2); }
      const mine = B.set === 'wellR'; for (let k = 0; k < 6; k++) sheep(218 + k * 27 + (girls ? GX * (sc ? 1 : 0) : 900), 274 + (k % 2) * 7, 1, now, k % 3 ? '#f2ead9' : '#cdbfa6', k % 2 ? 1 : -1, !sc && p.draw > 0.7 ? 0.35 : 0);
      if (p.hx < 800) { for (let k = 0; k < 5; k++) sheep(p.hx - 116 + k * 30, 272 + (k % 2) * 7, 1, now, '#a89584', mine ? 1 : -1, 0); }
      if (girls) {
        const w = Math.sin(now * 2);
        const aside = B.set === 'wellW' || B.set === 'wellR'; person('zipporah', aside ? 44 : 164 + GX * 1.05, 250, { face: aside ? 1 : -1, lean: sc ? -0.1 : aside ? 0 : 0.2, h1: sc ? [14, -58] : aside ? [16, -48] : [34, -44 + w * 6], h2: sc || aside ? null : [28, -48 - w * 6], breath: br }); if (!sc && !aside) { limb([[131, 206 + w * 6], [116, 226]], '#d8c79a', 2); }
        person('g1', 226 + GX, 236, { face: sc ? -1 : 1, lean: sc ? 0 : 0.25, h1: sc ? null : [28, -46], breath: br }); if (!sc && p.draw > 0.1 && B.set !== 'wellW') { put(256, 194, 1, () => { poly([[-9, -9], [9, -9], [7, 7], [-7, 7]], '#8a5a34'); }, 0.9); for (let k = 0; k < 6; k++) { const u = mod(now * 1.3 + k / 6); oval(266 + u * 5, 198 + u * 40, 2, 3.2, '#a5dcea'); } }
        person('g2', 290 + GX * 0.95, 234, { face: -1, breath: br, h1: sc ? [18, -60] : [18, -46] });
      }
      if (p.hx < 800) { const back = B.set === 'wellR', go = Math.abs(p.hx - B.p.hx) > 2, up = p.arm > 0.3 ? 0 : 1; for (const [o, k] of [[0, 0], [46, 1], [-36, 2]]) { const x = p.hx + o * (B.set === 'wellR' ? 1.2 : 1) + p.arm * 24, f = back ? 1 : -1, hy = up && !back ? -88 + Math.sin(now * 4 + k) * 6 : -56, flip = f; const ff = B.set === 'wellS' && !back && p.gx > 160 && p.arm < 0.1 && k === 1 ? 1 : flip; person('herd', x, 250 + k * 4, { face: ff, step: go ? now * 5.6 + k : null, lean: p.arm > 0.3 ? -0.12 : 0.1, h1: [24, hy] }); limb([[x + 24 * ff, 250 + k * 4 + hy + 16], [x + 30 * ff, 250 + k * 4 + hy - 44]], '#7a4a2c', 4); } }
      const M = p.mx, go = Math.abs(M - B.p.mx) > 2, sit = p.ms, pour = B.set === 'wellW'; if (sit > 0.3) rock(44, 262, 1.1, '#a88468', '#8a6a52');
      person('mosesE', M, 262, { face: 1, step: go && sit < 0.3 ? now * 5.5 : null, sit, seat: 22, nod: sit * 0.24, lean: pour && !go ? 0.25 : 0.08 * sit, breath: br, h1: p.arm > 0.05 ? [lerp(6, 33, p.arm), lerp(-40, -72, p.arm)] : pour ? [30, -50] : null, h2: pour ? [24, -46] : null });
      if (pour) { const a = go ? 0.1 : 1; put(M + 36, 210, 1, () => { poly([[-9, -9], [9, -9], [7, 8], [-7, 8]], '#8a5a34'); limb([[-9, -9], [9, -9]], '#c9a26a', 2.4); }, a); if (!go) for (let k = 0; k < 9; k++) { const u = mod(now * 1.3 + k / 9); oval(M + 46 + u * 6, 212 + u * 28, 2.2, 3.4, '#a5dcea'); } }
      if (hot) { const x = 340 - 170 * ramp(p.z, 0.95, 1.4); person('g2', x, 258, { k: 0.86, face: -1, step: p.z < 1.38 ? now * 8 : null, lean: 0.12, h1: [28, -66] }); }
    });
  }
  /** 流珥的帐棚 */
  function camp({ now, p, B }) {
    const v = cam(p, now), n = p.night, br = Math.sin(now * 1.3) * 0.5; sky('day', v, now, { sun: [330, 30, 15], hills: ['#c9a08a', '#b58a72'], y: 196 }); fade(n, () => sky('night', v, now, { sun: [320, 26, 12], hills: ['#3d3a66', '#332f58'], y: 196 }));
    lens(v, 1, () => {
      flat(226, n > 0.5 ? '#6a586a' : '#dcb584'); tent(66, 238, 1.7, n > 0.3 ? 1 : 0, n > 0.5 ? '#54424e' : '#5a464c', n > 0.5 ? '#3c303c' : '#43343a'); tent(470, 232, 1.1, n > 0.5 ? 0.7 : 0); for (let k = 0; k < 5; k++) sheep(350 + k * 26, 246 + (k % 2) * 6, 0.85, now, n > 0.5 ? '#a89fb0' : '#f2ead9', k % 2 ? 1 : -1, 0.3);
      if (p.wed > 0.5) {
        blaze(238, 262, 26, 30, now); person('zipporah', 128, 258, { face: 1, sit: 1, seat: 14, legs: 'cross', nod: -0.12, h1: [20, -30], breath: br }); const u = p.up, hy = lerp(-52, -92, u) + Math.sin(now * 1.5) * 2 * u; person('moses', 190, 256, { face: -1, nod: lerp(0.35, -0.3, u), breath: br, h1: [lerp(22, 24, u), hy], h2: [lerp(13, 14, u), hy + 1] }); babe(190 - lerp(18, 20, u), 256 + hy - 6, 1.05, 0.08); oval(190 - 23, 256 + hy, 4, 3.4, FOLK.moses.skin); oval(190 - 13, 256 + hy + 1, 4, 3.4, FOLK.moses.skin); return;
      }
      if (p.eat > 0.5) {
        blaze(196, 250, 30, 40, now); poly([[136, 252], [256, 252], [270, 262], [122, 262]], '#a8543a'); for (const x of [160, 184, 216]) { oval(x, 254, 11, 4.4, '#e2b978'); oval(x, 252.6, 8, 2.6, '#f0d29a'); }
        person('jethro', 112, 262, { face: 1, sit: 1, seat: 14, legs: 'cross', h1: [36, -34], breath: br }); person('mosesE', 272, 264, { face: -1, sit: 1, seat: 14, legs: 'cross', h1: [28, -46 + Math.sin(now * 1.4) * 5], nod: 0.15, breath: br }); person('zipporah', 66, 252, { face: 1, h1: [24, -52], h2: [18, -50], breath: br }); jar(94, 212, 0.55); person('g1', 320, 254, { face: -1, sit: 1, seat: 14, legs: 'cross', breath: br }); person('g3', 22, 250, { k: 0.9, face: 1 }); return;
      }
      person('jethro', 150, 250, { face: 1, sit: 1, seat: 22, breath: br, h1: [30, -56 - Math.sin(now * 1.8) * 4], lean: 0.12 }); box(134, 228, 30, 22, '#8a6a4c', 3);
      ['zipporah', 'g2', 'g1', 'g3', 'g1', 'g2', 'g3'].forEach((w, i) => { const x = 226 + i * 34 + p.gx, go = p.gx > 3; person(w, x, 248 + (i % 2) * 7, { k: i > 2 ? 0.88 : 0.98, face: -1, step: go ? now * 6 + i : null, breath: br, h1: i === 0 ? [28, -62 + Math.sin(now * 2.4) * 5] : i === 2 ? [-26, -66] : null }); });
    });
  }
  function hill({ now, p, B }) {
    const v = cam(p, now), x = p.x, y = (u) => 238 + Math.sin(u * 0.008) * 10, st = now * 3.4, e = B.set === 'hillE' ? 'dawn' : 'day'; sky(e, v, now, { sun: [330, 40, 16], hills: ['#b98a78', '#9a6a5c'], y: 200 });
    lens(v, 0.45, () => { if (e === 'day') poly([[170, 212], [226, 176], [262, 168], [300, 132], [326, 138], [360, 98], [384, 104], [410, 86], [446, 118], [470, 116], [512, 158], [560, 164], [640, 212]], '#8a5c56'); if (e === 'day') { poly([[410, 86], [446, 118], [470, 116], [512, 158], [560, 164], [640, 212], [470, 212], [452, 170], [424, 140]], '#754a4a'); poly([[300, 132], [326, 138], [346, 178], [330, 212], [306, 170]], '#7d5250'); }; });
    lens(v, 1, () => { const q = [[-1500, 1200]]; for (let u = -1500; u <= 2000; u += 25) q.push([u, y(u)]); q.push([2000, 1200]); poly(q, '#d8a878'); for (const u of [-80, 60, 330, 480, 610]) S.bush(u, y(u) + 4, 0.7 + RN[Math.abs(u) % 50] * 0.4, '#8a9a62'); rock(150, y(150) + 40, 0.8); rock(420, y(420) + 6, 1.1); for (let k = 0; k < 9; k++) { const u = x + 46 + k * 25; sheep(u, y(u) + 14 + (k % 3) * 8, 1, now, k % 4 ? '#f2ead9' : '#b8a48c', 1, 0.5 + 0.5 * Math.sin(now * 0.6 + k)); } person('moses', x, y(x) + 16, { step: st, lean: 0.06, h1: [24, -58] }); staff(x + 24, y(x) + 18, 92, 0); });
  }
  return {
    hut, hutD: hut, hutN: hut, hutC: hut, bank, bankD: bank, bankP: bank, bankM: bank, bankO: bank, bankS: bank, bankW: bank, palace: court, palaceB: court, throne: court, work, workX: work, groan: work, wall, fight, flee, wild: flee, well: wellset, wellG: wellset, wellS: wellset, wellR: wellset, wellW: wellset, wellE: wellset, camp, campW: camp, campB: camp, hill, hillE: hill,
    /** 姐姐跑回家去叫母亲 */
    dune({ now, p }) {
      const v = cam(p, now), x = p.x, y = (u) => 244 - 22 * Math.exp(-(((u - 120) / 90) ** 2)); sky('day', v, now, { sun: [330, 40, 14], hills: ['#d8b98c', '#c9a675'], y: 190 });
      lens(v, 0.7, () => { for (let k = 0; k < 6; k++) S.house(270 + k * 78, 222, 1.2 + RN[k] * 0.3, 0); palm(230, 222, 0.9, now); });
      lens(v, 1, () => { const q = [[-1500, 1200]]; for (let u = -1500; u <= 2000; u += 20) q.push([u, y(u)]); q.push([2000, 1200]); poly(q, '#dcbd86'); for (const [u, i] of [[-60, 0], [-20, 1], [10, 2]]) reed(u, y(u) + 6, 60 + i * 9, now, i); person('miriam', x, y(x) + 8, { k: 0.78, step: now * 11, lean: 0.3, h1: [26 * Math.sin(now * 11), -52], h2: [-26 * Math.sin(now * 11), -52] }); for (let k = 0; k < 5; k++) { const u = mod(now * 1.4 + k / 5); oval(x - 16 - u * 34, y(x) + 8 - u * 9, 4 + u * 9, 3 + u * 4, `rgba(245,224,178,${0.6 * (1 - u)})`); } });
    },
    /** 从前立约的三位祖先，站在星空底下 */
    fathers({ now, p }) {
      const v = cam(p, now), br = Math.sin(now) * 0.5; sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 200 }); lens(v, 0.2, () => stars(1, now + 3));
      lens(v, 1, () => { flat(232, '#5c5070'); poly([[-1500, 250], [40, 238], [200, 230], [360, 238], [2000, 250], [2000, 1200], [-1500, 1200]], '#6b5d78'); S.above(200, 240, 0.75, now); person('abraham', 128, 246, { face: 1, nod: -0.25, h1: [20, -56], breath: br }); staff(148, 248, 88); person('isaacold', 200, 242, { face: 1, nod: -0.28, h1: [18, -58], h2: [10, -56], breath: br }); person('jacobold', 272, 246, { face: -1, nod: -0.22, h1: [22, -54], breath: br }); staff(250, 248, 80); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
