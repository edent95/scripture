// 《路加福音》第 15 章，「讲成故事」的写法：没人愿意挨着的收税人坐在圈子里，听耶稣讲丢了的羊、丢了的银币、两个儿子；故事停在门外。
// 耶稣只画光；比方里的父亲和两个儿子都画成人。父亲的家（院门在右，路往左）、屋里、猪圈都写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  circle: { ...C0, tx: 270, sit: 0, nod: 0, wipe: 0, grum: 0, dis: 0 }, count: { ...C0, go: 0 }, ravine: { ...C0, x: 40, find: 0 }, carry: { ...C0, x: 60 }, cheer: { ...C0, sky: 0 },
  room: { ...C0, lamp: 0, sweep: 0, down: 0, found: 0, join: 0 }, den: { ...C0, ask: 0, split: 0, mode: 0 }, yard: { ...C0, go: 0, far: 0, dad: 296, robe: 0, son: 0, calf: 0 },
  revel: { ...C0, morn: 0 }, famine: { ...C0, sold: 0, x: 60 }, pen: { ...C0, sit: 0, hand: 0, talk: 0, up: 0, x: 120 }, walk: { ...C0, x: 60 }, run: { ...C0, son: 96, dad: 420, hug: 0, call: 0, bare: 0 }, field: { ...C0 },
  night: { ...C0, el: -40, serv: 0, dad: 0, point: 0, shake: 0, plead: 0, down: 0 },
}, [
  ['有一个税吏，走到哪里', 'circle', 7, { cx: 230, cy: 152, z: 1.05 }],
  ['今天他挤到了最前面', 'circle', 6, { tx: 186, cx: 160, cy: 160, z: 1.6 }],
  ['来的不止他一个', 'circle', 6, { sit: 1, cx: 200, cy: 152, z: 0.95 }],
  ['圈子外面站着几个法利赛人', 'circle', 6, { cx: 398, cy: 154, z: 1.55 }],
  ['这个人接待罪人', 'circle', 5, { grum: 1, cx: 412, cy: 150, z: 2.3 }],
  ['收税的人听见了。他低下头', 'circle', 6, { grum: 0, nod: 1, tx: 206, cx: 206, cy: 196, z: 2.4 }],
  ['天快黑了，牧人在数羊', 'count', 7, { cx: 230, cy: 150, z: 0.95 }],
  ['把那九十九只留在荒野里', 'count', 7, { go: 1, cx: 240, cy: 152, z: 1.05 }],
  ['牧人提着灯往回走', 'ravine', 8, { x: 150, cx: 180, cy: 150, z: 1.1 }],
  ['后来他听见很小的一声', 'ravine', 6, { x: 250, find: 1, cx: 312, cy: 200, z: 2.3 }],
  ['他没有骂它，也没有赶它', 'carry', 8, { x: 230, cx: 214, cy: 160, z: 1.5 }],
  ['一到家，他就把朋友和邻居都叫来', 'cheer', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['同样，一个罪人悔改', 'cheer', 7, { sky: 1, cx: 200, cy: 92, z: 0.9 }],
  ['有个女人攒了十个银币', 'room', 6, { cx: 156, cy: 188, z: 2 }],
  ['屋子又小又暗', 'room', 7, { lamp: 1, sweep: 1, cx: 206, cy: 152, z: 1.1 }],
  ['灰里有个东西亮了一下', 'room', 5, { sweep: 0, down: 1, found: 1, cx: 276, cy: 232, z: 3.4 }],
  ['上帝的天使面前也有这样的欢喜', 'cheer', 6, { sky: 1.4, cx: 200, cy: 40, z: 0.85 }],
  ['收税的人又坐近了一点', 'circle', 6, { nod: -0.1, tx: 172, cx: 176, cy: 164, z: 1.5 }],
  ['有一个人有两个儿子', 'den', 7, { cx: 200, cy: 152, z: 1 }],
  ['小儿子坐不住，老往窗外', 'den', 6, { ask: 1, cx: 290, cy: 160, z: 1.7 }],
  ['他把产业分给了两个儿子', 'den', 6, { split: 1, cx: 200, cy: 194, z: 2.1 }],
  ['大儿子站在旁边，手里还拿着锄头', 'den', 5, { cx: 96, cy: 160, z: 2 }],
  ['小儿子就把自己那一份全收拾好', 'yard', 8, { go: 0.36, cx: 170, cy: 152, z: 1 }],
  ['父亲站在门口，一直站到路上', 'yard', 7, { go: 1, cx: 276, cy: 162, z: 1.9 }],
  ['那个地方很远，没有人认识他', 'revel', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['酒没有断过，灯天天亮到半夜', 'revel', 6, { cx: 208, cy: 174, z: 2 }],
  ['他把钱袋倒过来抖了抖', 'revel', 7, { morn: 1, cx: 204, cy: 170, z: 1.7 }],
  ['他去敲朋友的门', 'famine', 7, { x: 218, cx: 210, cy: 154, z: 1.15 }],
  ['他卖了新袍子，后来又卖了鞋', 'famine', 6, { sold: 1, x: 120, cx: 100, cy: 160, z: 1.6 }],
  ['最后他投靠了当地的一个人', 'pen', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['猪拱着豆荚，吃得很香', 'pen', 6, { sit: 1, cx: 200, cy: 196, z: 1.7 }],
  ['有一天，他看着自己的手', 'pen', 6, { hand: 1, cx: 146, cy: 206, z: 3.3 }],
  ['我父亲有多少雇工，粮食吃不完', 'den', 6, { mode: 1, cx: 200, cy: 168, z: 1.3 }, { mode: 1 }],
  ['他对着猪，把要说的话练了一遍', 'pen', 7, { hand: 0, talk: 1, cx: 180, cy: 176, z: 1.4 }],
  ['他站了起来，往家的方向走', 'pen', 7, { talk: 0, up: 1, sit: 0, x: 20, cx: 110, cy: 150, z: 1 }],
  ['来的时候他牵着驴，穿着鞋', 'walk', 7, { x: 170, cx: 166, cy: 220, z: 2.5 }],
  ['家里的屋顶出现在山坡上', 'run', 7, { cx: 190, cy: 140, z: 0.95 }],
  ['父亲站在门口，正往路上看', 'yard', 6, { cx: 262, cy: 160, z: 1.7, far: 1 }, { go: 2, far: 1 }],
  ['他离家还远，父亲就看见了他', 'yard', 7, { cx: 140, cy: 158, z: 1.15 }],
  ['那个人瘦得走了样', 'run', 6, { cx: 96, cy: 172, z: 2.2 }],
  ['父亲跑了起来', 'run', 7, { dad: 250, bare: 0, d0: 405, d1: 236, cx: 260, cy: 152, z: 1.15 }],
  ['他把袍子撩到膝盖上', 'run', 5, { dad: 156, bare: 1, d0: 236, d1: 156, cx: 214, cy: 172, z: 1.9 }],
  ['小儿子看见有人朝他冲过来', 'run', 6, { dad: 130, hug: 1, d0: 0, cx: 112, cy: 160, z: 1.5 }],
  ['他身上还带着猪圈的气味', 'run', 6, { cx: 112, cy: 172, z: 2.8 }],
  ['最后那一句，当雇工的那一句', 'run', 6, { hug: 0.5, call: 1, cx: 150, cy: 156, z: 1.4 }],
  ['快把最好的袍子拿出来给他穿上', 'yard', 7, { far: 0, dad: 226, son: 1, robe: 0.5, cx: 220, cy: 156, z: 1.3 }, { go: 2, far: 0, dad: 226, son: 1 }],
  ['袍子披上来，把破衣服全盖住了', 'yard', 7, { robe: 1, cx: 190, cy: 198, z: 3.1 }],
  ['把那头养肥的小牛牵来宰了', 'yard', 6, { calf: 1, cx: 300, cy: 168, z: 1.3 }],
  ['因为我这个儿子死了又活过来', 'yard', 6, { cx: 204, cy: 172, z: 2.5 }],
  ['灯都点起来了，有人打鼓', 'den', 8, { mode: 2, cx: 200, cy: 154, z: 1.1 }, { mode: 2 }],
  ['这时候，大儿子还在田里', 'field', 6, { cx: 200, cy: 158, z: 1.35 }],
  ['他天亮就出门，天黑了才扛着', 'night', 8, { el: 118, cx: 190, cy: 150, z: 1 }],
  ['今天是什么日子', 'night', 5, { cx: 122, cy: 160, z: 2.2 }],
  ['他叫来一个仆人', 'night', 7, { serv: 1, cx: 160, cy: 158, z: 1.7 }],
  ['门里的灯光一直照到他脚尖前面', 'night', 6, { serv: 0, down: 1, cx: 138, cy: 222, z: 2.7 }],
  ['门开了，父亲走了出来', 'night', 7, { dad: 1, cx: 220, cy: 152, z: 1.15 }],
  ['父亲劝他。大儿子没有叫父亲', 'night', 6, { plead: 1, cx: 160, cy: 160, z: 2 }],
  ['他指着门里', 'night', 6, { plead: 0, point: 1, cx: 210, cy: 154, z: 1.5 }],
  ['他的声音在抖', 'night', 5, { point: 0, shake: 1, cx: 118, cy: 172, z: 3 }],
  ['父亲一直听他说完', 'night', 6, { shake: 0, plead: 1, cx: 172, cy: 162, z: 2.3 }],
  ['你这个弟弟死了又活过来', 'night', 6, { plead: 0.4, cx: 260, cy: 156, z: 1.4 }],
  ['门开着，里面的人在唱歌', 'night', 6, { plead: 0, cx: 160, cy: 206, z: 1.8 }],
  ['大儿子进去了没有', 'night', 8, { cx: 190, cy: 140, z: 0.8 }],
  ['圈子里面，收税的人用袖子', 'circle', 6, { wipe: 1, nod: 0.3, tx: 172, cx: 260, cy: 152, z: 1 }],
  ['过了一会儿，耶稣转向门徒', 'circle', 6, { wipe: 0, nod: 0, dis: 1, cx: 80, cy: 156, z: 1.4 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const FATHER = robe(FOLK.elder, '#d9ae62', '#b58c45', { sash: '#7a3f2f', wrap: '#f6eeda', band: '#7a3f2f' }), YOUNG = robe(FOLK.joseph, '#5f9f86', '#467d68', { skin: '#b07850', hair: '#4a2c1e', sash: '#e9dcc0', edge: '#e8cf9a' });
const MORE = {
  father: FATHER, fatherbare: { ...FATHER, wrap: undefined }, fatherrun: { ...FATHER, gown: 0 }, fatherrunbare: { ...FATHER, wrap: undefined, gown: 0 }, younger: YOUNG, youngrich: { ...YOUNG, top: '#a83f7a', cloth: '#a83f7a', shade: '#83305e', sash: '#f0c46a', edge: '#f4cf7d' }, ragged: { ...YOUNG, top: '#8f8270', cloth: '#8f8270', shade: '#6f6455', sash: '#5f5346', edge: '#8f8270', gown: 0 }, robed: { ...YOUNG, top: '#c2413c', cloth: '#c2413c', shade: '#9a302d', sash: '#f4cf7d', edge: '#f4cf7d' },
  eldest: robe(FOLK.brother, '#6f7a45', '#545d32', { skin: '#a56b45', hair: '#2a1c1a', beard: '#2a1c1a', sash: '#c9a26a', turban: '#d8c79a', gown: 0 }), hand1: robe(FOLK.servant, '#c9b28a', '#a48f69', { sash: '#5f7a8a' }), hand2: robe(FOLK.servant, '#a8b0a0', '#848c7d', { sash: '#8a5a34', beard: '#2a1c1a' }), hand3: robe(FOLK.sailor2, '#c08a5a', '#986a42'),
  coinwoman: robe(FOLK.woman, '#6f86a8', '#546885', { wrap: '#c9d6e6', band: '#546885', sash: '#f0c46a' }), owner: robe(FOLK.captain, '#6a5a7a', '#50435d', { turban: '#d8b06a' }), pal1: robe(FOLK.brother2, '#3f8f8a', '#2e6c68', { beard: undefined, sash: '#f0c46a' }), pal2: robe(FOLK.brother, '#d08a3c', '#a86c2a', { sash: '#7a2f5a' }), pal3: robe(FOLK.woman, '#8f5fae', '#6f4789', { wrap: '#e0c5ee', band: '#f0c46a', sash: '#f0c46a' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, tree, sheep, rock, bush } = S, { tone } = X, { loaf, block } = X.A;
  const rim = (a) => ({ rim: a, rimC: LIGHT.rim }), low = { sit: 1, seat: 10, legs: 'cross' }, frac = (x) => ((x % 1) + 1) % 1;
  const hoe = (x, y, dx, dy, k = 1) => { limb([[x, y], [x + dx, y + dy]], '#7a5236', 3.6 * k); const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; poly([[x + dx - uy * 3, y + dy + ux * 3], [x + dx + uy * 14, y + dy - ux * 14], [x + dx + uy * 16 + ux * 9, y + dy - ux * 16 + uy * 9], [x + dx + ux * 7, y + dy + uy * 7]], '#7f8890'); };
  const shoes = (x, y, face, st) => { const w = st === null ? 0 : Math.sin(st), c = st === null ? 0 : Math.cos(st); for (const [u, h] of [[-4 - w * 13, Math.max(0, -c)], [4 + w * 13, Math.max(0, c)]]) { const X0 = x + face * u, y0 = y - h * (st === null ? 0 : 5); limb([[X0 - 3 * face, y0 + 2.6], [X0 + 9 * face, y0 + 2.6]], '#5a3426', 2.6); limb([[X0 + 1 * face, y0 - 3], [X0 + 5 * face, y0 + 2]], '#5a3426', 1.8); } };
  /** 破衣服的口子和补丁 */
  const rags = (x, y, face) => { for (const [u, w, c] of [[-4, -58, '#6b5f50'], [5, -30, '#a89a84'], [-6, -24, '#6b5f50']]) poly([[x + u * face, y + w], [x + (u + 8) * face, y + w + 2], [x + (u + 5) * face, y + w + 10], [x + (u - 1) * face, y + w + 8]], c); };
  const donkeyLoad = (x, y, now, f, go) => S.donkey(x, y, 1.12, now, { face: f, load: 1, go });
  const pig = (x, y, k, now, c = '#c98f82', f = 1) => put(x, y, k, () => { const b = Math.sin(now * 4 + x) * 2; for (const u of [-18, -11, 10, 17]) limb([[u, -12], [u, -1]], '#a8705f', 5); oval(0, -22, 28, 15, c); oval(-4, -28, 18, 7, '#d9a598'); oval(25, -16 + b, 12, 10.5, c); oval(36, -12 + b, 5, 5.6, '#b87768'); oval(37.4, -13 + b, 1, 1.4, '#7a4840'); oval(37.4, -10 + b, 1, 1.4, '#7a4840'); poly([[18, -26 + b], [15, -36 + b], [27, -28 + b]], '#a8705f'); oval(28, -19 + b, 1.3, 1.4, '#3a2224'); g.beginPath(); g.arc(-30, -26, 4.4, 0.6, 5); g.strokeStyle = '#a8705f'; g.lineWidth = 2.4; g.stroke(); for (const [u, w] of [[-12, -16], [4, -14]]) oval(u, w, 6, 2.6, 'rgba(90,60,46,.4)'); }, 0, f);
  const pod = (x, y, r = 0, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(0, -8, 11, -1); g.quadraticCurveTo(0, -2, -11, 0); g.closePath(); g.fillStyle = '#6b3f26'; g.fill(); limb([[-10, 0], [0, -4.4], [10, -1]], '#8a5836', 3); }, r);
  const dish = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, -8], [13, -8], [7, 0], [-7, 0]], '#8a4f34'); for (let n = 0; n < 6; n++) oval(-8 + n * 3.2, -9 - (n % 2) * 2.4, 3, 2.8, n % 2 ? '#7a8f4a' : '#8f3f5a'); });

  /** 圈子：左边是光和门徒，挨着坐的是收税的和罪人，右边远一点站着法利赛人 */
  const circle = ({ now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.3); X.road(v, now, { time: 'day' }); lens(v, 1, () => {
      X.olive(330, 236, 1.7, now); X.jesus(120, 250, now, { bright: 1.1, lean: p.dis > 0.5 ? -0.12 : 0.08 }); person('peter', 56, 246, { ...low, ...rim(0.3), nod: -0.1 }); person('john', 18, 250, { ...low, ...rim(0.3), nod: -0.12 }); person('andrew', -22, 246, { ...low, nod: -0.1 });
      const sd = p.sit, others = [['magdalene', 250, 244], ['taxman2', 292, 250], ['unclean', 226, 264], ['woman2', 272, 268]];
      if (sd < 0.5) { person('woman2', 40 + 300, 250, { face: 1, nod: 0.1 }); }
      others.forEach(([w, x, y], i) => { const u = ramp(sd, i * 0.15, i * 0.15 + 0.5); if (u > 0.02) person(w, lerp(x + 150, x, u), y, { face: -1, sit: ramp(u, 0.75, 1), seat: 10, legs: u > 0.9 ? 'cross' : 'front', step: u < 0.95 ? now * 5 : null, nod: 0.03 * t }); });
      const st = going(p, B, 'tx', now, 5), s1 = sd; person('taxman', p.tx, 254, { face: -1, sit: s1, seat: 10, legs: s1 > 0.8 ? 'cross' : 'front', step: s1 < 0.3 ? st : null, nod: 0.45 * p.nod + 0.02 * t, ...rim(0.5), h1: p.wipe > 0.5 ? [13, -62 + t * 2] : undefined });
      person('pharisee', 384, 252, { face: -1, h1: [6, -56], h2: [12, -50], lean: -0.05 }); person('scribe', 418, 254, { face: -1, h1: p.grum > 0.5 ? [34, -66 + t * 3] : [7, -54], lean: 0.05 * p.grum }); person('scribe2', 456, 252, { face: p.grum > 0.5 ? -1 : -1, h1: [8, -56], lean: 0.12 * p.grum });
    });
  };

  /** 女人的小屋：门开着一条缝，灯一点才亮 */
  const room = ({ now, p }) => {
    const v = cam(p, now), L0 = p.lamp, c = (a, b) => X.mix(a, b, L0), t = Math.sin(now * 3.2); S.wash([c('#2c2230', '#7a5644'), c('#2c2230', '#8f6a50')]); lens(v, 1, () => {
      for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 10 + RN[n + 60] * 210, 30, 11, 'rgba(20,10,20,.14)', 2); box(-1500, -200, 3400, 214, c('#1f1722', '#54382e')); flat(232, c('#3a2c34', '#9a7454'));
      for (let r = 0; r < 4; r++) for (let n = -8; n < 18; n++) { const x = n * 58 + (r % 2) * 28, y = 240 + r * 16; limb([[x, y], [x + 50, y], [x + 54, y + 13]], c('#2a2028', '#6b4a38'), 2); }
      box(-20, 92, 62, 140, c('#1a1420', '#4a3028'), 3); box(-6, 98, 12, 132, '#c5d4d2'); poly([[-6, 230], [6, 230], [70, 268], [30, 272]], 'rgba(220,232,226,.18)');
      if (L0 > 0.03) glow(330, 160, 250, 0.6 * L0, '255,190,100'); box(306, 168, 48, 7, '#6b4530', 2); oil(328, 167, 1.2, now, L0);
      const mv = ramp(p.down + p.found, 0, 1); jar(lerp(262, 398, mv), 246, 1.05, c('#6f4030', '#b8683c')); jar(lerp(296, 430, mv), 250, 0.85, c('#6f4030', '#c98a5a')); poly([[60, 240], [150, 240], [lerp(168, 130, mv), 262], [44, 262]], c('#5a4a48', '#b89a68')); if (mv > 0.2) poly([[130, 262], [150, 240], [128, 236], [106, 254]], '#9a7c4c');
      const f = p.found, dn = p.down, jn = p.join, sw = p.sweep > 0.4 ? 1 : 0, x = lerp(150, 236, Math.max(sw * 0.7, dn, jn * 0.6));
      const coin = () => { if (f <= 0.02 || jn >= 0.5) return; glow(276, 254, 26 + 5 * t, 0.9 * f, '255,240,190'); oval(276, 254, 6, 3, '#f3e6b8'); oval(276, 253.4, 4, 1.9, '#fffbe6'); for (let n = 0; n < 8; n++) oval(262 + RN[n] * 30, 250 + RN[n + 9] * 9, 2.4, 1.2, '#7a6456'); };
      person('coinwoman', x, 256, { sit: dn > 0.1 ? dn : L0 < 0.5 ? 1 - L0 * 2 : 0, seat: 12, lean: dn > 0.5 ? 0.62 : sw ? 0.34 + 0.06 * t : 0.05, nod: dn > 0.5 ? 0.3 : L0 < 0.4 ? 0.4 : 0.15, h1: jn > 0.5 ? [22, -94 + t * 2] : dn > 0.5 ? [lerp(38, 20, f), -5] : sw ? [28 + t * 5, -40] : L0 < 0.4 ? [24, -30] : undefined, h2: sw ? [18 + t * 3, -54] : dn > 0.5 ? [30, -8] : undefined });
      coin(); if (L0 < 0.45) { poly([[164, 236], [190, 234], [194, 246], [162, 248]], '#b88a6a'); for (let n = 0; n < 9; n++) { oval(168 + (n % 5) * 5, 238 + Math.floor(n / 5) * 5, 2.7, 1.6, '#e6ead8'); } }
      if (sw && dn < 0.5) { const hx = x + 28 + t * 5, hy = 216; limb([[hx - 8, hy - 18], [hx + 14, hy + 32]], '#8a6238', 3.4); for (let n = -3; n <= 3; n++) limb([[hx + 12, hy + 28], [hx + 16 + n * 3 + t * 2, hy + 46]], '#d9b45e', 2); for (let n = 0; n < 6; n++) { const q = frac(now * 0.8 + n / 6); oval(hx + 26 + q * 26, hy + 42 - q * 14, 5 + q * 5, 3 + q * 2, `rgba(220,190,150,${0.35 * (1 - q)})`); } }
      if (jn > 0.05) { oval(x + 22, 160 + t * 2, 5, 5, '#f3e6b8'); glow(x + 22, 160, 30, 0.9 * jn, '255,240,190'); [['woman2', 64, 1], ['maid', 104, 1], ['widow', 288, -1], ['motherlaw', 330, -1]].forEach(([w, X0, fc], i) => { const u = ramp(jn, i * 0.1, 0.6 + i * 0.1), sx = -60 - i * 16; person(w, lerp(sx, X0, u), 258, { face: u < 0.98 ? 1 : fc, step: u < 0.98 ? now * 6 : null, h1: u > 0.98 ? [i % 2 ? 12 : 26, -76 + Math.sin(now * 4 + i) * 5] : undefined, h2: u > 0.98 ? [i % 2 ? 18 : 22, -70 - Math.sin(now * 4 + i) * 5] : undefined }); }); }
    });
  };

  /** 父亲家里：窗在右边，看得见路。mode 0 一家人在桌边 · 1 雇工吃饭 · 2 庆祝 */
  const den = ({ now, p, B }) => {
    const v = cam(p, now), m = p.mode, n8 = m > 1.5, t = Math.sin(now * 1.4); S.wash(n8 ? ['#a8703f', '#b8804a'] : ['#d9b98a', '#d2ae7c']); lens(v, 1, () => {
      for (let n = 0; n < 40; n++) box(-600 + RN[n] * 1600, 30 + RN[n + 40] * 140, 26, 3, 'rgba(90,50,30,.13)', 1); box(-1500, -200, 3400, 202, '#6b4a34'); for (let n = -10; n < 20; n++) box(n * 64 - 8, 0, 14, 12, '#54382a', 2); box(-1500, 186, 3400, 60, n8 ? '#8f5c38' : '#b98f62'); flat(236, n8 ? '#8a5a3c' : '#a87e58');
      box(300, 74, 92, 84, '#6b4630', 3); box(307, 81, 78, 70, n8 ? '#1f2654' : '#a9d3dc'); if (!n8) { poly([[307, 128], [340, 118], [385, 124], [385, 151], [307, 151]], '#b5b274'); poly([[332, 151], [354, 151], [349, 122], [345, 122]], '#ecd9b0'); } else for (let n = 0; n < 8; n++) oval(312 + RN[n] * 68, 86 + RN[n + 8] * 50, 1, 1, '#f3f0ff'); box(294, 156, 104, 7, '#e6d3ac', 1);
      limb([[60, 84], [150, 84]], '#6b4530', 5); for (const x of [76, 104, 132]) jar(x, 83, 0.6); if (n8) for (const x of [30, 170, 256, 420]) { limb([[x, 0], [x, 44]], '#54382a', 1.6); oil(x, 54, 1.1, now); }
      poly([[20, 246], [380, 246], [430, 282], [-30, 282]], n8 ? '#8f2f3a' : '#6f7f6a'); limb([[-28, 278], [428, 278]], '#e0b060', 2);
      if (m < 0.5) {
        const sp = p.split, a = p.ask; person('eldest', 92, 252, { h1: [16, -56], nod: 0.12 }); hoe(108, 252, 0, -98); person('father', 206, 242, { sit: 1, seat: 16, nod: 0.1 + 0.14 * sp + t * 0.02, h1: sp > 0.5 ? [28, -34] : undefined }); person('younger', lerp(332, 296, a), 254, { face: a > 0.4 ? -1 : 1, step: going(p, B, 'ask', now, 1) ? now * 5 : null, h1: a > 0.6 && sp < 0.5 ? [36, -58 + t * 2] : sp > 0.5 ? [38, -44] : [18, -74] });
        X.A.table(222, 262, 130); if (sp < 0.5) { loaf(196, 239, 0.8); dish(238, 239); } else { X.coins(184, 236, 12, 1.3, 26, 3); X.coins(256, 236, 9, 1.3, 26, 12); X.A.scroll(222, 235, 0.5, 0.5); }
      } else if (!n8) {
        [['hand1', 78, 1], ['hand3', 134, 1], ['hand2', 268, -1], ['hired2', 326, -1]].forEach(([w, x, f], i) => person(w, x, 244, { face: f, sit: 1, seat: 16, h1: [i % 2 ? 30 : 16, (i % 2 ? -38 : -62) + Math.sin(now * 2 + i * 2) * 4] })); person('father', 202, 238, { h1: [26, -52], nod: 0.1 }); X.A.table(202, 264, 270); for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) loaf(156 + n * 24 + r * 12, 240 - r * 9, 0.95); dish(96, 241, 1.1); dish(306, 241, 1.1); loaf(268, 241, 0.8);
      } else {
        const dn = now * 5; [['hand1', -14, 0], ['maid', 26, 1.6], ['hand3', 66, 3.1]].forEach(([w, x, o], i) => person(w, x, 244 - Math.abs(Math.sin(dn + o)) * 5, { face: i % 2 ? -1 : 1, step: dn + o, h1: [24, -96 + Math.sin(dn + o) * 5], h2: [-20, -92 - Math.sin(dn + o) * 5] }));
        person('hand2', 344, 252, { face: -1, sit: 1, seat: 14, h1: [26, -34 + Math.sin(now * 10) * 6], h2: [22, -30 - Math.sin(now * 10) * 6] }); oval(312, 236, 15, 9, '#a8502f'); oval(312, 232, 15, 6, '#efdcb4'); person('woman2', 392, 252, { face: -1, h1: [22, -70 + Math.sin(now * 5) * 3], h2: [20, -66 - Math.sin(now * 5) * 3] });
        person('father', 162, 244, { sit: 1, seat: 16, h1: [36, -44], nod: 0.06 }); person('robed', 222, 244, { face: -1, sit: 1, seat: 16, nod: 0.26, h1: [22, -36], h2: [17, -34] }); loaf(201, 210, 0.7); X.A.table(196, 268, 150); dish(150, 245); loaf(178, 245, 0.9); X.cup(212, 245, 0.9); dish(240, 245);
      }
    });
  };

  /** 父亲家门口：房子在右，路从左边远处弯过来 */
  const homestead = (v, now, time) => {
    const T = (c) => tone(c, time), nt = time === 'night'; sky(time, v, now, { sun: nt ? [70, 24, 13] : [66, 40, 17], hills: [T('#a9a582'), T('#97926c')], y: 176 });
    lens(v, 1, () => {
      flat(194, T('#b7b272')); for (let n = 0; n < 8; n++) bush(-420 + n * 86, 200 + RN[n] * 5, 0.6 + RN[n + 5] * 0.4, T('#7f9058')); for (const [x, y, k] of [[-250, 216, 0.8], [-120, 208, 0.6]]) X.olive(x, y, k, now, time);
      flat(236, T('#cdb283')); poly([[20, 196], [30, 196], [56, 208], [40, 222], [250, 258], [60, 330], [-120, 330], [-10, 250], [-6, 222], [36, 208]], T('#e3cb9c'));
      block(256, 244, 260, 148, { c: '#dcc094', time, seed: 4 }); block(326, 98, 130, 56, { c: '#e2c9a0', time, seed: 9, lit: nt ? 1 : 0 }); for (let n = 0; n < 5; n++) limb([[268 + n * 48, 98], [268 + n * 48, 88]], T('#7a5a3e'), 5);
      box(270, 142, 62, 102, T('#6b4630'), 3); box(277, 149, 48, 95, nt ? '#ffcb78' : T('#5a3c2e')); box(262, 240, 82, 8, T('#b89a70'), 1); for (const x of [382, 440]) { box(x, 166, 26, 30, nt ? '#ffcb78' : T('#5a3c2e'), 3); if (nt) glow(x + 13, 181, 56, 0.4); }
      limb([[250, 132], [350, 126]], T('#7a5a3e'), 5); limb([[252, 132], [252, 240]], T('#7a5a3e'), 5); for (let n = 0; n < 9; n++) { oval(252 + n * 12, 128 + Math.sin(n * 2) * 4, 9, 7, T(n % 2 ? '#6f8f4a' : '#5a7a3e')); if (n % 3 === 1) for (let q = 0; q < 4; q++) oval(252 + n * 12 + (q % 2) * 4, 137 + q * 3, 2.6, 2.6, T('#6f3f6a')); } jar(360, 250, 1.1, T('#c2713f'));
      for (const [x, w] of [[-560, 420]]) box(x, 226, w, 10, T('#a8977c'), 3);
    });
  };
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.4); homestead(v, now, 'day'); lens(v, 1, () => {
      const G0 = cl(p.go), dst = going(p, B, 'dad', now, 6); if (p.far > 0.02) { oval(28, 211, 5, 1.4, 'rgba(80,60,30,.3)'); person('ragged', 28, 211, { k: 0.2, step: null }); }
      if (p.go < 0.985) { const x = lerp(220, -190, G0) - (B.p.go < 0.9 ? s * 7 : 60), st = now * 6; donkeyLoad(x - 62, 258, now, -1, 1); person('younger', x, 260, { face: -1, step: st, h1: [32, -46], nod: -0.05 }); shoes(x, 260, -1, st); limb([[x - 32, 214], [x - 92, 206]], '#8a6a44', 1.8); }
      if (p.calf > 0.05) { const c = lerp(470, 356, p.calf); put(c, 262, 1, () => { limb([[-16, -20], [-16, -1]], '#7a4a30', 5); limb([[15, -20], [15, -1]], '#7a4a30', 5); oval(0, -30, 27, 14, '#a8683f'); oval(-28, -40, 10, 8.6, '#a8683f'); oval(-36, -37, 5, 4.4, '#d9b08c'); oval(4, -34, 10, 6, '#f1e2c4'); limb([[-22, -46], [-18, -51]], '#7a4a30', 4); limb([[-20, -34], [-6, -40]], '#b8433a', 3); }); person('hand2', c + 46, 262, { face: -1, step: p.calf < 0.97 ? now * 5 : null, h1: [30, -44] }); }
      const sn = p.son, rb = p.robe; if (sn > 0.5) { const w = rb > 0.8 ? 'robed' : 'ragged'; person(w, 184, 258, { nod: rb > 0.8 && p.z > 2.5 ? 0.45 : 0.16, h1: rb > 0.8 ? [22, -46] : undefined }); if (w === 'ragged') rags(184, 258, 1); else { shoes(184, 258, 1, null); oval(205.6, 212, 3.6, 3.6, '#b07850'); limb([[203, 209.4], [207.4, 215]], '#ffd97a', 1.8); oval(206.6, 209.4, 1.7, 1.7, '#e2574a'); glow(206, 211, 13, 0.7, '255,236,170'); } }
      person(sn > 0.5 ? 'fatherbare' : 'father', p.dad, sn > 0.5 ? 258 : 252, { face: -1, step: dst, h1: sn > 0.5 ? (p.calf > 0.4 && p.z < 1.6 ? [-30, -72] : [32, -76 + t]) : G0 > 0.02 && p.go < 1.5 ? [18, lerp(-86, -56, ramp(G0, 0.6, 1)) + t * 3] : [10, -88] });
      if (sn > 0.5 && rb < 0.98) { const u = ramp(rb, 0, 0.5); person('maid', lerp(300, 128, u), 262, { face: u < 0.95 ? -1 : 1, step: u < 0.95 ? now * 7 : null, h1: [32, -66], h2: [30, -58] }); const f = u < 0.95 ? -1 : 1, bx = lerp(300, 128, u) + f * 32; poly([[bx - 12, 192], [bx + 13, 192], [bx + 17, 236], [bx - 15, 238]], '#c2413c'); limb([[bx - 15, 237], [bx + 17, 235]], '#f4cf7d', 3); person('hand1', lerp(330, 270, u), 262, { face: -1, step: u < 0.95 ? now * 7 : null, h1: [30, -52] }); const hx = lerp(330, 270, u) - 30; limb([[hx - 8, 208], [hx + 5, 208]], '#5a3426', 4); limb([[hx - 6, 203], [hx + 7, 203]], '#7a4a34', 3); }
    });
  };

  /** 路上：右边高处是家；父亲从右边跑下来，小儿子从左边来 */
  const run = ({ s, now, p, B }) => {
    const go = B.p.d0 > 0, d = go ? lerp(B.p.d0, B.p.d1, s / B.dur) : p.dad, v = cam(go ? { ...p, cx: d - 26 } : p, now), t = Math.sin(now * 1.6); sky('day', v, now, { sun: [80, 60, 18], hills: ['#b3a985', '#a19a70'], y: 176 }); lens(v, 0.8, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 206 - 46 * ramp(x, 210, 420) + Math.sin(x * 0.02) * 3]); q.push([1900, 1100]); poly(q, '#b5b06c'); poly([[366, 172], [376, 172], [330, 214], [250, 240], [190, 240], [310, 206]], '#e6d0a0'); house(396, 170, 1.05, 0); house(446, 172, 0.8); X.olive(350, 176, 0.5, now); X.olive(490, 174, 0.6, now); for (let n = 0; n < 6; n++) bush(-300 + n * 88, 210, 0.7, '#8a9a58'); });
    lens(v, 1, () => {
      flat(230, '#a9a45c'); box(-1600, 238, 3600, 36, '#e0c795'); for (let n = 0; n < 50; n++) oval(-560 + RN[n] * 1500, 243 + RN[n + 50] * 26, 5 + RN[n + 90] * 8, 1.7, n % 2 ? '#c9ab78' : '#efdcb4'); for (let n = 0; n < 40; n++) limb([[-400 + n * 28, 284], [-398 + n * 28 + t, 274 - RN[n] * 8]], '#8f9450', 2);
      const h = p.hug, mv = go || (Math.abs(d - B.p.dad) > 0.8 && d < 415), st = go && s > B.dur ? B.dur * 11 : mv ? now * 11 : null; // 跑到了停在跨步的样子
      if (p.bare > 0.15 && d < 240) { put(lerp(d + 20, 226, ramp(p.bare, 0.2, 0.8)), lerp(170, 262, ramp(p.bare, 0.15, 0.7)), 1, () => { poly([[-20, 0], [-12, -10], [6, -8], [20, -12], [26, 2], [4, 6]], '#f6eeda'); limb([[-14, -4], [20, -5]], '#7a3f2f', 2.4); }); }
      const cl2 = h > 0.6, sx = p.son; person('ragged', sx, 254, { lean: cl2 ? 0.2 : 0.06, nod: cl2 ? 0.34 : h > 0.3 ? 0.42 : 0.14, h1: cl2 ? [20, -48] : h > 0.3 ? [24, -52] : undefined }); rags(sx, 254, 1);
      if (d < 418) { const q = mv ? 0.34 : 0, c = p.call; person((mv ? 'fatherrun' : 'father') + (p.bare > 0.15 ? 'bare' : ''), d, 254, { face: c > 0.5 ? 1 : -1, step: st, lean: cl2 ? 0.16 : q, nod: cl2 ? 0.2 : 0, h1: c > 0.5 ? [30, -96 + t * 3] : cl2 ? [40, -66] : mv ? [36, -74] : [32, -62], h2: c > 0.5 ? [-30, -66] : cl2 ? [36, -54] : mv ? [12, -30] : [28, -56] }); if (mv) { const sw = Math.sin(st) * 6; poly([[d - 12, 208], [d + 11, 206], [d + 13 + sw, 226], [d - 16 + sw, 228]], '#d9ae62'); for (let n = 0; n < 5; n++) { const u = frac(now * 1.4 + n / 5); oval(d + 16 + u * 40, 254 - u * 10, 5 + u * 8, 3 + u * 4, `rgba(236,214,170,${0.55 * (1 - u)})`); } } if (cl2) { limb([[d - 24, 190], [d - 40, 186]], '#a8714a', 7); oval(d - 41, 186, 4, 4, '#a8714a'); } }
    });
  };

  /** 晚上，同一扇门：灯光从门里铺出来 */
  const night = ({ now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.5), sh = p.shake * Math.sin(now * 23) * 0.9; homestead(v, now, 'night'); lens(v, 1, () => {
      glow(300, 196, 130, 0.5); poly([[277, 244], [325, 244], [258, 284], [128, 280]], 'rgba(255,206,120,.5)');
      g.save(); g.beginPath(); g.rect(277, 149, 48, 95); g.clip(); for (let n = 0; n < 3; n++) { const x = 286 + n * 17 + Math.sin(now * 2.4 + n * 2) * 8; person(['hand1', 'maid', 'hand3'][n], x, 246 - Math.abs(Math.sin(now * 5 + n)) * 4, { k: 0.74, face: n % 2 ? -1 : 1, step: now * 5 + n, h1: [20, -98], h2: [-18, -94] }); } box(277, 149, 48, 95, 'rgba(255,190,100,.35)'); g.restore();
      const st = going(p, B, 'el', now, 4), x = p.el + sh, dn = p.down; person('eldest', x, 262, { step: st, lean: 0.03 + 0.08 * p.point, nod: 0.08 + 0.12 * p.shake, h1: p.point > 0.5 ? [38, -78] : p.shake > 0.5 ? [18, -44] : dn > 0.4 ? undefined : [12, -72], h2: p.point > 0.5 ? [-8, -44] : undefined, rim: 0.3, rimC: '255,206,120' });
      if (dn < 0.4) hoe(x + 14, 200, -44, -32); else { limb([[x - 34, 268], [x + 26, 272]], '#7a5236', 3.6); poly([[x + 24, 266], [x + 38, 268], [x + 36, 278], [x + 24, 276]], '#7f8890'); }
      if (p.serv > 0.03) { const u = p.serv, sx = lerp(296, 172, u); person('hand1', sx, 262, { face: B.p.serv > 0.5 ? -1 : 1, step: u < 0.97 ? now * 6 : null, h1: u > 0.9 ? [-24, -68 + t * 4] : undefined }); }
      if (p.dad > 0.03) { const u = p.dad, dx = lerp(300, 196, u); person('fatherbare', dx, 262, { face: -1, step: u < 0.98 ? now * 5 : null, nod: 0.08, lean: 0.08 * p.plead, h1: p.plead > 0.6 ? [36, -62 + t * 2] : p.plead > 0.2 ? [-28, -66] : u > 0.9 ? [14, -46] : undefined, h2: p.plead > 0.6 ? [30, -52 - t * 2] : undefined, rim: 0.4, rimC: '255,206,120' }); }
    });
  };

  return named(START, {
    circle, room, den, yard, run, night,
    /** 天快黑，羊在荒野里 */
    count({ now, p }) {
      const v = cam(p, now), u = p.go; sky('dusk', v, now, { sun: [330, 140, 20] }); lens(v, 1, () => {
        flat(206, '#8a7448'); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) sheep(176 + n * 40 + (r % 2) * 18, 228 + r * 13, 0.72 + r * 0.07, now + n + r, r % 3 ? '#e9d9c4' : '#dccab2', (n + r) % 3 ? 1 : -1, (n * 7 + r) % 4 ? 0 : 1);
        const x = lerp(108, -120, u), ct = Math.sin(now * 3.4); person('shepherd', x, 262, { face: u > 0.02 ? -1 : 1, step: u > 0.02 && u < 0.98 ? now * 6 : null, h1: u > 0.02 ? [26, -58] : [36, -66 + ct * 5], h2: [-6, -50] }); if (u < 0.02) S.staff(x - 8, 262, 112, 1); else { S.staff(x - 26, 262, 112, 1); }
      });
    },
    ravine({ now, p, B }) {
      const v = cam(p, now), x = p.x, lit = lerp(1, 0.7, ramp(x, 60, 240)); sky('night', v, now, { sun: null, hills: ['#262b52', '#1e2244'] }); lens(v, 0.8, () => { poly([[-1500, 1100], [-1500, 60], [-60, 90], [30, 170], [70, 230], [80, 1100]], '#2c2f55'); poly([[1900, 1100], [1900, 40], [470, 80], [390, 150], [350, 230], [340, 1100]], '#2a2c50'); }); lens(v, 1, () => {
        flat(240, '#34365a'); for (const [q, k] of [[-20, 1.6], [96, 0.9], [188, 0.7], [420, 1.9]]) rock(q, 250, k, '#4a4a70', '#3a3a5c'); for (let n = 0; n < 7; n++) { const u = frac(now * 0.35 + n / 7); limb([[-100 + u * 560, 90 + n * 18], [-60 + u * 560, 86 + n * 18]], `rgba(190,200,240,${0.35 * Math.sin(Math.PI * u)})`, 1.4); }
        const st = going(p, B, 'x', now, 5), f = p.find; glow(x + 30, 208, 120 * lit, 0.75); person('shepherd', x, 260, { step: st, lean: 0.5 * f, h1: [32, lerp(-54, -34, f)], h2: x > 180 && f < 0.3 && !st ? [14, -84] : [-4, -50], rim: 0.3, rimC: '255,206,120' }); oil(x + 32, lerp(204, 224, f), 1, now, lit); if (f < 0.6) S.staff(x - 8, 260, 104, 1);
        sheep(326, 262, 1, now, '#d8cbb8', -1, 0.6); if (f > 0.3) glow(322, 246, 60, 0.4 * f); for (let n = 0; n < 15; n++) { const a = 292 + n * 5.4, h = 26 + RN[n] * 32; limb([[a, 266], [a + 9 - RN[n + 4] * 26, 266 - h * 0.6], [a + 16 - RN[n + 9] * 34, 266 - h]], n % 2 ? '#4f4450' : '#63525a', 2.6); limb([[a + 3, 266 - h * 0.5], [a + 9, 262 - h * 0.6]], '#7a6668', 1.6); }
        if (f > 0.4) for (let n = 0; n < 3; n++) { const u = frac(now * 0.5 + n / 3); limb([[300 - u * 30, 238 - n * 5], [292 - u * 30, 236 - n * 6]], `rgba(255,240,210,${0.7 * (1 - u)})`, 2); }
      });
    },
    carry({ now, p, B }) {
      const v = cam(p, now), x = p.x, st = now * 5, b = Math.abs(Math.cos(st)) * 1.6; sky('night', v, now, { sun: [300, 34, 14], hills: ['#3a3f70', '#2f3460'] }); lens(v, 1, () => {
        flat(228, '#454a6a'); poly([[-1500, 246], [1900, 240], [1900, 276], [-1500, 284]], '#6a6a88'); house(420, 236, 1.5, 1); for (let n = 0; n < 8; n++) bush(-120 + n * 74, 236, 0.8, '#36455a'); glow(x + 6, 170, 90, 0.45); put(x + 6, 180 - b, 1.35, () => { oval(-4, -2, 25, 11, '#f2ead9'); for (const [a, c] of [[-20, -6], [-8, -10], [6, -10], [16, -5]]) oval(a, c, 9, 7, '#f2ead9'); oval(26, -7, 7, 5.6, '#6a5346'); oval(21, -11, 4, 2.2, '#5a463c', 0.5); });
        person('shepherd', x, 264, { step: st, lean: 0.12, h1: [20, -78], h2: [12, -72] });
        put(x + 6, 180 - b, 1.35, () => { for (const [a, c] of [[14, 20], [19, 18]]) limb([[a - 2, 4], [a, c]], '#5a463c', 3.2); for (const [a, c] of [[-14, 18], [-9, 19]]) limb([[a, 4], [a + 4, c]], '#5a463c', 3.2); }); oval(x + 21, 190 - b, 4.4, 4.4, '#a26a44');
      });
    },
    /** 门口：把邻居都叫起来；往上看，整片天都亮 */
    cheer({ now, p }) {
      const v = cam(p, now), q = p.sky, t = Math.sin(now * 4); sky('night', v, now, { sun: null, hills: ['#3a3f70', '#2f3460'] }); if (q > 0.02) lens(v, 0.4, () => { glow(200, -30, 330, 0.75 * cl(q), '255,226,160'); glow(200, 20, 200, 0.55 * cl(q), '255,244,214'); for (let n = 0; n < 90; n++) { const r = 1 + RN[n] * 1.9, u = 0.5 + 0.5 * Math.sin(now * 2 + n); oval(-160 + RN[n + 90] * 720, -130 + RN[n + 190] * 270, r, r, `rgba(255,246,214,${cl(q) * (0.4 + 0.6 * u)})`); } });
      if (q > 1.01) lens(v, 1, () => { for (let n = 0; n < 7; n++) X.angel(52 + n * 50, 96 - Math.sin((n / 6) * Math.PI) * 26 + Math.sin(now + n) * 3, now + n, { h: 62, a: cl((q - 1) * 3) }); });
      lens(v, 1, () => { flat(226, '#4a4866'); house(330, 240, 2, 1); house(40, 232, 1.5, 1); glow(210, 220, 150, 0.5); person('shepherd', 214, 258, { face: -1, h1: [26, -92 + t * 2], h2: [-22, -92 - t * 2] }); sheep(258, 260, 1.05, now, '#f2ead9', -1); [['farmer', 146, 1], ['woman', 104, 1], ['man2', 306, -1], ['child', 176, 1], ['elder', 66, 1]].forEach(([w, x, f], i) => person(w, x, 260 + (i % 2) * 3, { k: w === 'child' ? 0.7 : 1, face: f, h1: [22, -84 + Math.sin(now * 5 + i) * 7], h2: i % 2 ? [16, -80 - Math.sin(now * 5 + i) * 7] : undefined })); });
    },
    /** 远方：夜夜请客；早上屋里只剩他一个 */
    revel({ now, p }) {
      const v = cam(p, now), m = p.morn, dn = m > 0.35; S.wash(dn ? ['#9a8a94', '#c9b8ac'] : ['#4a2450', '#7a3558']); lens(v, 1, () => {
        const W0 = dn ? '#a8979a' : '#6b2f55'; box(-1500, -200, 3400, 440, W0); for (const x of [-60, 80, 320, 460]) { box(x - 11, 40, 22, 200, dn ? '#c9bab0' : '#b8743f'); box(x - 16, 30, 32, 12, dn ? '#d9cabc' : '#f0b451', 2); } for (const x of [10, 200, 390]) { box(x - 34, 60, 68, 90, dn ? '#dfe6e2' : '#1c1f4c'); for (const f of [-1, 1]) poly([[x + f * 46, 52], [x + f * 12, 54], [x + f * 32, 110], [x + f * 44, 164]], dn ? '#8a6f7a' : '#c2413c'); } flat(236, dn ? '#8f7a72' : '#7a3f3a'); poly([[0, 246], [400, 246], [460, 286], [-60, 286]], dn ? '#7a5f6a' : '#a02f4f');
        if (!dn) { for (const x of [106, 294]) { limb([[x, -60], [x, 34]], '#f0b451', 1.6); oil(x, 44, 1.3, now); } [['pal1', 44, 1], ['pal3', 102, 1], ['pal2', 292, -1], ['woman', 350, -1]].forEach(([w, x, f], i) => person(w, x, 246, { face: f, sit: 1, seat: 14, lean: 0.06, h1: [28, -58 + Math.sin(now * 2.6 + i * 1.7) * 7] })); person('youngrich', 200, 244, { h1: [22, -92 + Math.sin(now * 2) * 4], h2: [-22, -54] }); X.cup(223, 156 + Math.sin(now * 2) * 4, 0.9); X.A.table(196, 268, 270); for (const x of [90, 170, 250, 310]) { X.cup(x, 245, 0.9); } dish(130, 245, 1.2); dish(212, 245, 1.2); loaf(280, 245, 0.9); oval(170, 216, 6, 7, '#c98a3c'); } else {
          X.A.table(300, 268, 150); X.cup(262, 245, 0.9, 0); put(322, 244, 0.9, () => X.cup(0, -4, 1, 0), 1.5); X.cup(120, 276, 0.9, 0); poly([[40, 266], [90, 260], [100, 272], [50, 278]], '#c2413c'); const k = Math.sin(now * 7) * 2; person('youngrich', 190, 258, { nod: 0.3, h1: [25, -58 + k], h2: [19, -53 + k] }); put(218, 206 + k, 1, () => { poly([[-7, -8], [7, -8], [12, -22], [7, -30], [-7, -30], [-12, -22]], '#c98a3c'); limb([[-8, -10], [8, -10]], '#7a4a24', 2.6); poly([[-9, -4], [9, -4], [7, -10], [-7, -10]], '#a86c2a'); }); for (let n = 0; n < 4; n++) { const u = frac(now * 0.7 + n / 4); oval(214 + n * 2, 190 + u * 60, 1.2, 1.2, `rgba(240,226,200,${0.7 * (1 - u)})`); } }
      });
    },
    /** 饥荒的城：关上的门；当掉袍子和鞋 */
    famine({ now, p, B }) {
      const v = cam(p, now), so = p.sold; S.wash(['#c9a87a', '#e6cc98', '#d9b67c']); lens(v, 0.14, () => { glow(280, 20, 120, 0.7, '255,240,200'); oval(280, 20, 17, 17, '#fff3cc'); }); lens(v, 1, () => {
        flat(228, '#b98f5f'); for (let n = -4; n < 9; n++) { const x = -30 + n * 100; block(x, 240, 92, 116 + RN[n + 6] * 40, { c: '#cfa878', seed: n + 11 }); box(x + 32, 172, 34, 68, '#5f4030', 2); for (let r = 0; r < 2; r++) limb([[x + 34, 192 + r * 26], [x + 64, 192 + r * 26]], '#7f5a40', 3); } for (let n = 0; n < 26; n++) { const x = -420 + n * 42 + RN[n] * 20, y = 250 + RN[n + 20] * 40; limb([[x, y], [x + 11, y + 5], [x + 20, y + 1], [x + 27, y + 8]], '#8f6a42', 1.8); }
        limb([[330, 250], [324, 196], [308, 172]], '#6b5040', 6); limb([[324, 200], [344, 174]], '#6b5040', 4); limb([[314, 182], [298, 180]], '#6b5040', 3); const st = going(p, B, 'x', now, 4), w = so > 0.45 ? 'ragged' : 'youngrich', kn = Math.sin(now * 9) * 4, f = B.p.sold > 0.5 ? -1 : 1; person(w, p.x, 258, { face: f, step: st, nod: 0.16, h1: B.p.sold > 0.5 ? [28, -48] : p.x > 210 ? [26, -66 + kn] : undefined }); if (w === 'ragged') rags(p.x, 258, f); else shoes(p.x, 258, f, st);
        if (B.p.sold > 0.5) { person('oldman', 58, 258, { h1: [32, -56], h2: [26, -50] }); if (so > 0.45) { poly([[76, 196], [100, 194], [104, 232], [74, 234]], '#a83f7a'); limb([[74, 233], [104, 231]], '#f4cf7d', 2.6); } box(-14, 240, 40, 20, '#7a5a3e', 2); limb([[-6, 237], [8, 237]], '#5a3426', 4); limb([[10, 236], [22, 236]], '#5a3426', 4); X.coins(p.x - 24, 209, 2, 0.8, 7); }
      });
    },
    /** 猪圈 */
    pen({ now, p, B }) {
      const v = cam(p, now), h = p.hand, sd = p.sit, x = p.x, t = Math.sin(now * 2.4); S.wash(['#8f9aa0', '#c9c2a8', '#c7ad80']); lens(v, 0.5, () => { S.ridge(196, 22, '#a8966c', 0.012, 2); for (let n = 0; n < 5; n++) { const a = -160 + n * 170; limb([[a, 200], [a + 3, 172], [a - 10, 156]], '#7a6650', 3); limb([[a + 3, 176], [a + 14, 160]], '#7a6650', 2.4); } }); lens(v, 1, () => {
        flat(214, '#a88a5c'); poly([[60, 238], [900, 232], [1200, 330], [20, 330]], '#7a5f48'); for (let n = 0; n < 12; n++) oval(110 + RN[n] * 420, 250 + RN[n + 12] * 34, 26, 5, n % 2 ? '#6a503c' : '#8a6d52'); box(330, 186, 120, 54, '#8a6a4c'); poly([[318, 190], [390, 156], [464, 190]], '#6b4f3a'); box(360, 206, 40, 34, '#3a2a28', 3);
        for (let n = 0; n < 8; n++) { const a = 150 + n * 54; box(a, 200, 6, 40, '#7a5a40'); } for (const y of [208, 224]) limb([[150, y], [540, y - 2]], '#8a6a4c', 5); pig(330, 250, 0.9, now, '#b98476', -1); pig(268, 246, 0.8, now + 2, '#c98f82', 1);
        if (B.p.sit < 0.5 && B.p.up < 0.5) { person('owner', 66, 250, { h1: [38, -70] }); }
        const st = going(p, B, 'x', now, 4.5), up = p.up > 0.1 && B.p.up > 0.5; person('ragged', x, 262, { face: up ? -1 : 1, sit: sd, seat: 11, legs: sd > 0.6 ? 'cross' : 'front', step: up ? st : null, lean: 0.16 * sd, nod: lerp(0.12, 0.42, cl(h)) - 0.1 * p.talk, h1: p.talk > 0.5 ? [32, -40 + t * 4] : h > 0.3 ? [27, -30] : sd > 0.5 ? [28, -20] : up ? undefined : [14, -46], h2: p.talk > 0.5 ? [28, -34 - t * 4] : undefined }); if (sd < 0.4) rags(x, 262, up ? -1 : 1);
        if (h > 0.3) { if (h < 0.8) pod(x + 34, 230, -0.3, 1); else for (let n = 0; n < 4; n++) oval(x + 27 + Math.cos(n * 0.55 - 0.8) * 3.5, 232 + Math.sin(n * 0.55 - 0.8) * 3.5, 1, 0.7, '#3f2a20', n * 0.55 - 0.8); }
        poly([[176, 262], [262, 262], [252, 276], [186, 276]], '#6b4a34'); limb([[174, 262], [264, 262]], '#8f6a4a', 3.4); for (let n = 0; n < 11; n++) pod(186 + n * 7, 260 - (n % 3) * 3, n * 0.7, 0.8); pig(296, 276, 1.05, now + 1, '#d19a8c', -1); pig(228, 296, 1, now + 3, '#bd8474', 1);
      });
    },
    /** 光着的脚，走了许多天的路 */
    walk({ now, p, B }) {
      const v = cam(p, now), st = now * 4.2, off = now * 46, n0 = (n, w) => ((((n * w - off) % 900) + 900) % 900) - 260; sky('noon', v, now, { sun: null, hills: ['#c9b48a', '#bda478'] }); lens(v, 1, () => { flat(222, '#d3b27c'); box(-1600, 240, 3600, 44, '#e6cfa0'); for (let n = 0; n < 40; n++) { const x = n0(n, 23), y = 246 + RN[n] * 34; oval(x, y, 5 + RN[n + 40] * 7, 2, n % 2 ? '#c4a26e' : '#f1dfb8'); } for (let n = 0; n < 7; n++) rock(n0(n, 131), 238, 0.6, '#b09070', '#8d7052'); for (let n = 1; n < 9; n++) oval(p.x - n * 25, 257 + (n % 2) * 6, 7, 2.4, `rgba(150,112,70,${0.6 - n * 0.06})`); person('ragged', p.x, 258, { step: st, lean: 0.1, nod: 0.2 }); rags(p.x, 258, 1); for (let n = 0; n < 4; n++) { const u = frac(now * 1.3 + n / 4); oval(p.x - 10 - u * 22, 257 - u * 6, 3 + u * 5, 2 + u * 3, `rgba(240,220,176,${0.6 * (1 - u)})`); } });
    },
    /** 大儿子在田里，太阳快落了 */
    field({ now, p }) {
      const v = cam(p, now), a = Math.sin(now * 2.2) * 0.5 + 0.5; sky('dusk', v, now, { sun: [70, 142, 22] }); lens(v, 1, () => { flat(210, '#8a6a42'); for (let n = -9; n < 18; n++) poly([[200 + (n * 60) * 0.5, 212], [200 + (n * 60 + 24) * 0.5, 212], [200 + (n * 60 + 24) * 1.7, 340], [200 + n * 60 * 1.7, 340]], '#74552f'); for (let n = 0; n < 24; n++) limb([[230 + n * 14, 226 + (n % 3) * 4], [231 + n * 14, 214 + (n % 3) * 4]], '#a8a04a', 2.4); house(366, 208, 0.7, 1); person('eldest', 190, 258, { lean: lerp(0.15, 0.5, a), nod: 0.15, h1: [34, lerp(-78, -38, a)], h2: [22, lerp(-70, -34, a)] }); hoe(202, lerp(196, 224, a), lerp(38, 56, a), lerp(-46, 34, a)); for (let n = 0; n < 5; n++) oval(256 + n * 9, 262 + (n % 2) * 4, 7, 3, '#5f4426'); });
    },
  });
};
Object.assign(MORE, { oldman: robe(FOLK.elder, '#7a6f8a', '#5d5469') });

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
