// 《马太福音》第 21 章，「讲成故事」的写法：跟着一个祭司长走。山那边的两头驴、铺满外衣的路、翻倒的桌子、一树叶子、问不出口的权柄、两个儿子、葡萄园、草里的那块石头。耶稣只画光。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { ACTS_FOLK } from './acts-stage.js';
import { mix } from './exodus-stage.js';
import { GOSPEL_FOLK, LIGHT, HILL, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = { ...(seen[set] ?? BASE[set]), ...from }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const frac = (x) => ((x % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
/** 院子里坐满、站满的人：back 远处，front 镜头前面 */
const throng = (X, now, n = 14, time = 'day', arms = 0) => { X.A.crowd(-190, 118, 236, n, now, { k: 1.25, seed: 23, spread: 8, time, face: 1, arms }); X.A.crowd(420, 720, 236, n, now, { k: 1.25, seed: 71, spread: 8, time, face: -1, arms }); };
/** 从上往下摊开的一座城墙和门；门在 (x, y) */
const cityWall = (S, x, y, c = '#cbb088') => { const { box, g } = S; box(-1500, y - 150, 3400, 150, c); for (let n = -22; n < 30; n++) box(n * 60 + 10, y - 166, 34, 18, c); for (let n = 0; n < 120; n++) box(-900 + (n % 40) * 58 + (Math.floor(n / 40) % 2) * 24, y - 138 + Math.floor(n / 40) * 46, 46, 32, 'rgba(110,74,60,.12)', 3); for (const u of [x - 82, x + 46]) box(u, y - 200, 36, 200, '#bfa27a'); for (const u of [x - 88, x + 40]) box(u, y - 212, 48, 14, '#d6bd94', 1); };
const arch = (g, x, y, w, h, c) => { g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w, y - h * 0.6); g.quadraticCurveTo(x, y - h * 1.35, x + w, y - h * 0.6); g.lineTo(x + w, y); g.closePath(); g.fillStyle = c; g.fill(); };
const { START, BEATS: ROWS } = visits({
  wall: { ...C0, pr: 0, n: 16, look: 0, grip: 0, down: 0 }, hill: { ...C0, go: 0 }, donkeys: { ...C0, two: -60, put: 0, on: 0 }, kings: { ...C0, u: 0 }, ride: { ...C0, x: 60, cloth: 0, cheer: 0 }, gate: { ...C0, x: 30, stir: 0 },
  court: { ...C0, lx: -120, tip: 0, flee: 0, coin: 0, sick: 0, heal: 0, kids: 0, px: 300, talk: 0 }, gold: C0, eve: { ...C0, lx: 160 }, fig: { ...C0, lx: 40, dry: 0, near: 0 }, mount: { ...C0, m: 0 }, night: { ...C0, net: 0.2 },
  ask: { ...C0, hud: 0, net: 0, arm: 0, turn: 0, bow: 0, gd: 0 }, jordan: { ...C0, who: 0 }, home: { ...C0, who: 1, roll: 0, up: 0, stand: 0 }, lane: { ...C0, x: 40, s: -70 }, shade: C0, door: { ...C0, u: 0 },
  vine: { ...C0, build: 1, ripe: 0, serv: -160, n: 0, sx: -200, up: 0, shut: 0, cloak: 0, own: 0 }, owner: { ...C0, x: 210 }, stone: { ...C0, turn: 0, toss: 0, h: 0.35, fit: 0 },
}, [
  ['祭司长站在圣殿的高墙上', 'wall', 8, { cx: 190, cy: 150, z: 1.15 }],
  ['再过几天就是逾越节', 'wall', 7, { n: 34, cx: 262, cy: 176, z: 1.8 }],
  ['城东是橄榄山', 'wall', 6, { look: 1, cx: 300, cy: 90, z: 1.5 }],
  ['耶稣正在那里，叫过来两个门徒', 'hill', 7, { go: 0, cx: 200, cy: 160, z: 1.5 }],
  ['驴真的在那里', 'donkeys', 7, { two: 96, cx: 190, cy: 186, z: 1.55 }],
  ['很久以前，有个先知写过一句话', 'kings', 8, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['别的王进城，骑的是大马', 'donkeys', 8, { put: 1, on: 1, cx: 210, cy: 164, z: 1.5 }, { two: 96 }],
  ['路上的人看见了，把外衣脱下来', 'ride', 8, { x: 130, cloth: 1, cx: 200, cy: 170, z: 1.2 }],
  ['奉主的名来的那一位', 'ride', 7, { x: 200, cheer: 1, cx: 214, cy: 150, z: 1.05 }],
  ['喊声翻过山谷', 'wall', 7, { pr: 0.7, grip: 1, cx: 234, cy: 166, z: 1.5 }],
  ['这几个字是不能乱喊的', 'gate', 6, { cx: 150, cy: 176, z: 1.9 }],
  ['驴走进了城门', 'gate', 8, { x: 196, stir: 1, cx: 200, cy: 156, z: 1.2 }],
  ['圣殿的院子里摆满了桌子', 'court', 7, { cx: 210, cy: 166, z: 1.15 }],
  ['耶稣走进来，把做买卖的人都往外赶', 'court', 7, { lx: 176, tip: 1, flee: 1, cx: 190, cy: 160, z: 1.2 }],
  ['有一个滚到祭司长的脚边', 'court', 6, { coin: 1, cx: 280, cy: 226, z: 3 }],
  ['卖鸽子的凳子也被他', 'court', 6, { cx: 190, cy: 96, z: 1.2 }],
  ['我的殿要称为祷告的殿', 'court', 6, { cx: 196, cy: 176, z: 1.7 }],
  ['换钱的人跑了，另外一些人走了进来', 'court', 9, { sick: 1, heal: 1, cx: 140, cy: 176, z: 1.7 }],
  ['有个瞎子睁开眼睛', 'gold', 7, { cx: 190, cy: 130, z: 1.4 }],
  ['几个小孩在柱子中间跑来跑去', 'court', 7, { kids: 1, cx: 200, cy: 160, z: 1.15 }],
  ['祭司长忍不住了', 'court', 6, { px: 246, talk: 1, cx: 220, cy: 176, z: 2 }],
  ['听见了，」耶稣说', 'court', 6, { cx: 186, cy: 160, z: 1.6 }],
  ['耶稣转身出城', 'eve', 7, { lx: -60, cx: 170, cy: 156, z: 1.15 }],
  ['路边有一棵无花果树', 'fig', 7, { cx: 230, cy: 150, z: 1.15 }],
  ['他走到树下找', 'fig', 7, { lx: 176, near: 1, cx: 236, cy: 150, z: 1.8 }],
  ['那棵树立刻就枯了', 'fig', 8, { dry: 1, cx: 220, cy: 156, z: 1.3 }],
  ['门徒都看呆了', 'fig', 5, { cx: 96, cy: 176, z: 1.9 }],
  ['你们要是有信心，不疑惑', 'mount', 8, { m: 1, cx: 200, cy: 146, z: 1.05 }],
  ['祭司长一夜没有睡好', 'night', 7, { net: 0.6, cx: 200, cy: 166, z: 1.5 }],
  ['你凭什么权柄做这些事', 'ask', 7, { arm: 0.4, cx: 210, cy: 160, z: 1.35 }],
  ['说是自己给的，那就是狂妄', 'night', 7, { net: 1, cx: 210, cy: 186, z: 2.2 }],
  ['约翰的洗礼是从哪里来的', 'jordan', 8, { cx: 200, cy: 170, z: 1.3 }],
  ['几个人退到柱子旁边', 'ask', 7, { arm: 0, hud: 1, cx: 366, cy: 170, z: 2.1 }],
  ['祭司长回头看了一眼', 'ask', 6, { turn: 1, cx: 230, cy: 166, z: 1.1 }],
  ['想了一夜的网，套在他自己头上了', 'ask', 7, { net: 1, turn: 0, cx: 340, cy: 170, z: 2.3 }],
  ['我们不知道。', 'ask', 6, { hud: 0, net: 0, bow: 1, cx: 216, cy: 166, z: 1.6 }],
  ['父亲走到第一个那里', 'home', 7, { roll: 1, cx: 210, cy: 176, z: 1.6 }],
  ['躺了一会儿，他坐了起来', 'home', 6, { up: 1, cx: 250, cy: 166, z: 2 }],
  ['他从墙上拿下另一把锄头', 'lane', 7, { x: 280, s: 210, cx: 230, cy: 166, z: 1.35 }],
  ['第二个站得很直', 'home', 6, { cx: 220, cy: 176, z: 1.8 }, { who: 2, stand: 1 }],
  ['到了中午，他还坐在树荫底下', 'shade', 7, { cx: 200, cy: 170, z: 1.6 }],
  ['这两个儿子，哪一个照父亲的意思做了', 'ask', 6, { bow: 0, arm: 0, cx: 196, cy: 160, z: 1.4 }],
  ['税吏和妓女要比你们先进上帝的国', 'door', 8, { u: 1, cx: 210, cy: 156, z: 1.25 }],
  ['约翰来的时候，那些人信了他', 'jordan', 6, { cx: 180, cy: 180, z: 1.7 }, { who: 1 }],
  ['有一个从前就是收税的', 'ask', 6, { bow: 2, cx: 66, cy: 176, z: 2.4 }],
  ['有个园主开辟了一个葡萄园', 'vine', 9, { build: 1, cx: 216, cy: 156, z: 1.1 }, { build: 0, own: 1 }],
  ['葡萄熟了。他派了三个仆人', 'vine', 9, { ripe: 1, own: 0, serv: -20, cx: 130, cy: 170, z: 1.4 }],
  ['他又派了一批，比头一次还多', 'vine', 7, { n: 1, serv: -30, up: 1, cx: 90, cy: 156, z: 1.1 }, { serv: -260 }],
  ['园主身边还剩一个人', 'owner', 7, { x: 236, cx: 200, cy: 170, z: 1.8 }],
  ['儿子一个人沿着篱笆走过来', 'vine', 8, { sx: 0, cx: 130, cy: 150, z: 1.2 }, { serv: -900, n: 0, up: 0, sx: -190 }],
  ['这是继承人。来', 'vine', 6, { up: 1, cx: 300, cy: 96, z: 2.3 }],
  ['园门又关上了', 'vine', 9, { shut: 1, up: 0, cloak: 1, cx: 24, cy: 232, z: 2 }, { sx: -900, up: 0, cloak: 1 }],
  ['耶稣停了下来，看着他们', 'ask', 5, { bow: 0, cx: 190, cy: 160, z: 1.5 }],
  ['他会狠狠地除掉那些恶人', 'ask', 6, { arm: 1, cx: 276, cy: 172, z: 2.1 }],
  ['盖房子的人把一块石头翻过来看看', 'stone', 8, { turn: 1, toss: 1, cx: 170, cy: 176, z: 1.5 }],
  ['有人想起了草里的那一块', 'stone', 9, { h: 1, fit: 1, cx: 220, cy: 160, z: 1.3 }],
  ['祭司长站着不动', 'ask', 7, { arm: 0, bow: 1, cx: 252, cy: 166, z: 2.7 }],
  ['他抬起手，要叫圣殿的守卫', 'ask', 5, { arm: 1.6, bow: 0, gd: 1, cx: 268, cy: 160, z: 1.8 }],
  ['院子里站满了人，坐着的', 'ask', 7, { arm: 0, cx: 200, cy: 156, z: 0.95 }],
  ['这一回，他讲的是一场没有人来的婚宴', 'ask', 9, { cx: 150, cy: 160, z: 1.5 }],
]);
export const BEATS = ROWS;

const CAST = {
  watch: robe(ACTS_FOLK.tguard, '#4f7a94', '#3a5d73', { beard: undefined, hair: '#4a2f22', turban: '#e8c06a', sash: '#e8c06a' }),
  priest: robe(FOLK.highpriest, '#3f5f9f', '#2e477a'), ld2: robe(FOLK.nicodemus, '#7a4a5f', '#5c3546', { band: '#5c3546' }), blindwell: robe(FOLK.man, '#9a8a70', '#776a54'),
  dad: robe(FOLK.elder, '#8a7a4a', '#6b5d36', { gown: 0 }), son1: robe(FOLK.brother, '#b5623a', '#8f492a', { gown: 0, beard: undefined }), son2: robe(FOLK.john, '#4f7f9a', '#3b6178', { sash: '#f0b451' }),
  owner: robe(FOLK.elder, '#6a7f4f', '#50623a', { wrap: '#efe4c8', band: '#50623a' }), heir: robe(FOLK.john, '#d9a33f', '#b0802a', { sash: '#8f3f5a' }), ten1: robe(FOLK.brother2, '#6f5a4a', '#544236', { gown: 0 }), ten2: robe(FOLK.man2, '#7a6a5a', '#5c4f43', { gown: 0, wrap: undefined }), ten3: robe(FOLK.brother, '#5f5560', '#483f49', { gown: 0 }),
  sv1: robe(FOLK.servant, '#d8c9a8', '#b5a582'), sv2: robe(FOLK.servant, '#a9bfae', '#849b8a'), sv3: robe(FOLK.brother, '#c9a08a', '#a57d68', { gown: 0, beard: undefined }), wom: robe(FOLK.woman, '#b8506a', '#923b52', { wrap: '#e6a9b4', band: '#923b52' }), seer: robe(FOLK.elder, '#a88f6a', '#836d4d'),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...CAST }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, rock } = S, { crowd, little, pillar, scroll } = X.A, R = LIGHT.rim;
  /** 光骑在一头驴上，另一头跟在旁边 */
  const rider = (x, y, now, go = 1, on = 1, cloth = 1) => { S.donkey(x - 62, y - 3, 1.02, now + 1, { go, c: '#b3a298' }); if (cloth) poly([[x - 76, y - 47], [x - 50, y - 47], [x - 46, y - 27], [x - 80, y - 27]], '#5f8fa0'); S.donkey(x, y, 1.4, now, { go }); if (cloth) { poly([[x - 21, y - 62], [x + 17, y - 62], [x + 23, y - 34], [x - 27, y - 34]], '#b8503f'); limb([[x - 27, y - 34], [x + 23, y - 34]], '#e8cf9a', 2); } if (on > 0.02) X.jesus(x - 2, y - 56, now, { h: 76, a: on }); };
  const path = [[430, 84], [352, 104], [404, 130], [306, 156], [352, 184], [292, 214]], along = (u) => { const q = cl(u) * 4.999, i = Math.floor(q), f = q - i; return [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f)]; };
  const hoe = (x, y, r = 0.5) => put(x, y, 1, () => { limb([[-40, 0], [30, 0]], '#8a5a34', 3.4); poly([[26, -2], [38, -2], [36, 13], [28, 13]], '#8d959c'); }, r);
  const yard = (time) => ({ now, p, B }) => {
    const v = cam(p, now), st = going(p, B, 'px', now), fl = p.flee; X.court(v, now, { time, stalls: 1, tipped: p.tip, crowd: 16 });
    lens(v, 1, () => { pillar(-40, 246, 190, 26, '#e9dfcb', time); pillar(452, 246, 190, 26, '#e9dfcb', time);
      if (fl < 0.98) { const w = fl > 0.02 ? now * 8 : null; person('taxman2', 34 - 260 * fl, 246, { face: fl > 0.02 ? -1 : 1, step: w, h1: [22, -58] }); person('rich', 366 + 260 * fl, 246, { face: fl > 0.02 ? 1 : -1, step: w, h1: [22, -58] }); person('man2', 172 - 330 * fl, 250, { face: -1, step: w }); person('widowp', 108 - 300 * fl, 254, { face: -1, step: w }); }
      if (p.kids > 0.02) [['child', 0], ['girl', 1.5], ['boy', 3.1], ['child', 4.6]].forEach(([w, o], i) => { const a = now * 0.8 + o, x = 200 + Math.sin(a) * (140 + i * 8), f = Math.cos(a) > 0 ? 1 : -1; person(w, x, 238 + i * 2, { k: 0.6, face: f, step: now * 9 + o, h1: [16, -104 + 5 * Math.sin(now * 7 + o)], h2: [-12, -100] }); });
      X.jesus(p.lx, 246, now, { lean: 0.2 * cl(Math.abs(p.lx - B.p.lx) / 60), to: p.sick > 0.5 ? [116, 156] : null, grip: p.heal * (1 - cl(p.kids * 2)) });
      if (p.sick > 0.02) { const u = p.sick, w = u < 0.97 ? now * 5 : null, h = p.heal; person(h > 0.7 ? 'blindwell' : 'blind', lerp(-110, 102, u), 250, { step: w, h1: h > 0.7 ? [20, -92] : [34, -66], nod: h > 0.7 ? -0.2 : 0.12, rim: 0.6 * h, rimC: R }); person('paralytic', lerp(-190, 52, u), 254, { step: w, lean: 0.22 * (1 - h), h1: h > 0.8 ? [24, -88] : [26, -46], rim: 0.6 * h, rimC: R }); if (h < 0.8) limb([[lerp(-190, 52, u) + 27, 254], [lerp(-190, 52, u) + 24, 204]], '#8a5a34', 3.4); else limb([[4, 256], [40, 259]], '#8a5a34', 3.4); person('woman2', lerp(-250, 8, u), 250, { step: w, rim: 0.4 * h, rimC: R }); }
      person('priest', p.px, 250, { face: -1, step: st, nod: p.coin > 0.5 && p.sick < 0.5 ? 0.42 : p.talk ? -0.04 : 0.14, h1: p.talk > 0.4 ? [32, -84] : undefined }); person('ld2', p.px + 44, 252, { face: -1, step: st });
      if (p.coin > 0.01 && p.sick < 0.5) { const u = p.coin, x = lerp(150, 268, u), a = u > 0.97 ? 0 : 1, sp = Math.abs(Math.cos(u * 16)); if (a) { oval(x, 259, 6, 1.6, 'rgba(60,40,40,.35)'); oval(x, 252, 1.6 + 5.4 * sp, 7, '#b98f3a'); oval(x + 0.6, 252, 1 + 4.2 * sp, 5.6, '#e9c96f'); } else { oval(268, 259.4, 7.6, 3.2, '#a37c30'); oval(268, 258, 7.6, 3, '#e9c96f'); oval(268, 258, 5, 1.8, '#d3ab4e'); } } });
  };
  return named(START, {
    /** 墙头：墙外是山谷和下山的路。pr 那团光走到哪 */
    wall({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 30, 17], hills: ['#b9b08c', '#a5a472'], y: 176 }); lens(v, 0.6, () => { g.beginPath(); g.moveTo(-1500, 900); g.lineTo(-1500, 210); g.quadraticCurveTo(160, 220, 270, 120); g.quadraticCurveTo(400, 40, 560, 74); g.quadraticCurveTo(900, 120, 1900, 110); g.lineTo(1900, 900); g.closePath(); g.fillStyle = '#a3a468'; g.fill(); for (let n = 0; n < 16; n++) { const x = 330 + RN[n] * 330, y = 96 + RN[n + 20] * 104; X.olive(x, y, 0.3 + (y - 90) * 0.0022, now); } const P = []; for (let n = 0; n <= 30; n++) P.push(along(n / 30)); limb(P, '#e2cda0', 9);
        const N = Math.round(p.n); for (let n = 0; n < N; n++) { const u = frac(RN[n + 7] + now * 0.012), [x, y] = along(u), up = p.pr > 0.05 && Math.abs(u - p.pr) < 0.35; little(x + (RN[n + 60] - 0.5) * 12, y + 3, 0.42 + u * 0.24, ['#a86a7a', '#5a8a94', '#c98a4a', '#8a7a9a', '#e0d3b4'][n % 5], { arm: up ? 0.6 + 0.4 * Math.sin(now * 5 + n) : 0 }); }
        if (p.pr > 0.02) { const [x, y] = along(p.pr); glow(x, y - 8, 40, 0.9); X.jesus(x, y + 2, now, { h: 24 }); for (let n = 0; n < 9; n++) { const a = x + (n - 4) * 8, b = y + 4 + (n % 2) * 4; limb([[a, b - 12], [a + Math.sin(now * 5 + n) * 4, b - 24]], '#5f8a4a', 2.2); } }
        box(262, 208, 64, 200, '#c9ae86'); arch(g, 292, 262, 14, 40, '#4a3a3a'); for (const x of [274, 312]) { limb([[x, 232], [x, 210]], '#a83f3a', 6); oval(x, 206, 3.4, 3.8, '#b8a070'); limb([[x + 6, 234], [x + 6, 194]], '#6b4a32', 1.6); } });
      lens(v, 1, () => { box(-1500, 246, 3400, 900, '#cdb48a'); box(-1500, 246, 3400, 5, '#e6d3ae'); for (let n = -30; n < 6; n++) box(n * 46 + (n % 2) * 2, 214, 34, 34, n % 2 ? '#d8c19a' : '#cfb68c', 2); for (let n = 0; n < 60; n++) box(-760 + (n % 30) * 52 + (n > 29 ? 24 : 0), 258 + Math.floor(n / 30) * 26, 42, 18, 'rgba(110,74,60,.13)', 2);
        const d = p.down, x = lerp(150, 40, d); if (d < 0.02) box(170, 200, 40, 48, '#cfb68c', 2); person('priest', x, 250, { face: d > 0.02 ? -1 : 1, step: d > 0.02 && d < 0.97 ? now * 6 : null, nod: 0.1 - 0.1 * p.look, h1: d > 0.02 ? undefined : p.grip > 0.5 ? [30, -52] : [22, -50], h2: p.grip > 0.5 && d < 0.02 ? [26, -50] : undefined, lean: 0.12 * p.grip * (1 - d) }); person('tguard', 70 - 60 * d, 250, { step: d > 0.02 && d < 0.97 ? now * 6 : null, face: d > 0.02 ? -1 : 1 }); });
    },
    hill({ now, p }) { const v = cam(p, now); X.road(v, now, { city: 0, sunX: 330 }); lens(v, 1, () => { X.olive(30, 236, 1.5, now); X.olive(396, 238, 1.3, now + 2); X.jesus(164, 252, now, { lean: 0.2 }); person('philipg', 226, 254, { face: -1, nod: 0.06, rim: 0.6, rimC: R }); person('thaddaeus', 266, 256, { face: -1, h1: [20, -56], rim: 0.5, rimC: R }); person('peter', 104, 254, { rim: 0.4, rimC: R }); person('john', 66, 258, { rim: 0.3, rimC: R }); }); },
    /** 村口：拴着的母驴和驴驹；put 外衣搭上去，on 光骑上去 */
    donkeys({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'two', now), t = Math.sin(now * 1.4); X.road(v, now, { sunX: 60 }); lens(v, 1, () => { S.house(330, 240, 2.1); S.house(438, 236, 1.8, 0, '#cdb088', '#ab8f68'); box(300, 176, 6, 74, '#7a5236', 1);
        if (p.put > 0.02) { rider(222, 254, now, 0, p.on, p.put > 0.5 ? 1 : 0); person('philipg', 124, 256, { h1: [30, -72], rim: 0.5, rimC: R }); person('thaddaeus', 296, 258, { face: -1, h1: [30, -70], rim: 0.5, rimC: R }); if (p.put <= 0.5) put(170, 190, 0.7, () => X.cloak(0, 0, 1, '#b8503f', '#8f3b2e')); }
        else { limb([[276, 194], [290, 208], [302, 196]], '#d9c08c', 2); S.donkey(236, 254, 1.4, now); put(188, 256, 1, () => S.donkey(0, 0, 0.92, now + 1, { c: '#b3a298' }), 0.03 * t); person('philipg', p.two, 256, { step: st, h1: st ? undefined : [34, -58] }); person('thaddaeus', p.two - 40, 260, { step: st }); } });
    },
    /** 先知写下的那句话；上面是两种进城的王 */
    kings({ now, p }) {
      const v = cam(p, now), u = p.u; S.wash(['#2b2348', '#6a4668', '#c98a62']); lens(v, 0.8, () => { const m = lerp(520, 250, u); glow(m - 60, 90, 190, 0.35); box(-1500, 134, 3400, 5, 'rgba(255,220,160,.5)'); S.donkey(m, 134, 1.15, now, { go: 1, c: '#e8d3b0' }); X.jesus(m - 2, 88, now, { h: 60 }); for (let n = 0; n < 9; n++) little(m - 200 + n * 24 - (n > 5 ? -90 : 0), 134, 1, '#7a5670', { arm: 0.6 + 0.4 * Math.sin(now * 4 + n) }); });
      lens(v, 1, () => { flat(240, '#5a3d44'); box(92, 196, 150, 9, '#8a6040', 2); for (const x of [102, 228]) box(x, 204, 7, 44, '#6b4a32'); scroll(168, 187, 1.5, 1); oil(S, 226, 194, now); person('seer', 74, 252, { sit: 1, seat: 22, nod: 0.24, h1: [70 + Math.sin(now * 3) * 4, -62], h2: [30, -50], rim: 0.6, rimC: '255,190,110' }); box(52, 230, 40, 20, '#6b4a32', 2); limb([[143 + Math.sin(now * 3) * 4, 190], [152 + Math.sin(now * 3) * 4, 168]], '#f3ead2', 2.4); });
    },
    /** 下山的路：外衣、树枝、喊声 */
    ride({ now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 0.6 ? 1 : 0.4, c = p.cheer, arm = (n) => -92 - 8 * Math.sin(now * 5 + n); X.road(v, now, { city: 1, sunX: 70 }); lens(v, 1, () => { crowd(-160, 560, 238, 26, now, { k: 1.3, seed: 12, spread: 6, arms: 0.3 + 0.7 * c }); S.palm(24, 244, 1.25, now); person('boy', 34, 176, { k: 0.62, h1: [14, -66], sit: 1, seat: 14 });
        const C = ['#b8503f', '#5f8fa0', '#d9a33f', '#7a5a8f', '#8a9a55']; for (let n = 0; n < 5; n++) { const q = ramp(p.cloth, n * 0.18, n * 0.18 + 0.25); if (q > 0.02) put(120 + n * 66, 266 - 40 * (1 - q), 0.8 * q + 0.1, () => X.cloak(0, 0, 1, C[n], mix(C[n], '#2a1c2a', 0.3))); } for (let n = 0; n < 8; n++) if (p.cloth > n * 0.1 + 0.1) put(90 + n * 46, 272 + (n % 2) * 5, 0.8, () => { limb([[-20, 0], [20, -3]], '#6f8a4a', 2.6); for (let m = 0; m < 6; m++) limb([[-14 + m * 6, -1], [-9 + m * 6, m % 2 ? 6 : -8]], '#5f8a4a', 3); });
        rider(p.x, 260, now, go); [['woman2', 292, 0], ['man2', 330, 1], ['farmer', 372, 2]].forEach(([w, x, n]) => { person(w, x + 20 * c, 254, { face: -1, h1: [14, arm(n)], h2: c > 0.5 ? [-8, arm(n + 2)] : undefined, lean: 0.1 * (1 - c), rim: 0.3, rimC: R }); limb([[x + 20 * c - 14, 254 + arm(n)], [x + 20 * c - 24 + 5 * Math.sin(now * 5 + n), 226 + arm(n)]], '#5f8a4a', 4); }); person('child', 256, 268, { k: 0.66, face: -1, h1: [12, arm(4)], h2: [-10, arm(5)] }); });
    },
    /** 城门 */
    gate({ now, p, B }) {
      const v = cam(p, now), s = p.stir; sky('day', v, now, { sun: [60, 14, 15], hills: null, y: 180 }); lens(v, 1, () => { cityWall(S, 250, 240); arch(g, 250, 240, 46, 104, '#3b2f3a'); flat(238, '#d3b98e'); crowd(-240, 170, 244, 14, now, { k: 1.35, seed: 5, spread: 6, face: 1, arms: 0.8 }); crowd(320, 640, 244, 14, now, { k: 1.35, seed: 44, spread: 6, face: -1, arms: s * 0.6 }); person('gsoldier', 186, 250, { face: -1, h1: [18, -70], nod: 0.04 }); limb([[168, 252], [168, 136]], '#6b4a32', 3); poly([[164, 138], [172, 138], [168, 122]], '#c9ced2'); person('gsoldier', 318, 250, { face: -1, h1: [18, -70] }); limb([[300, 252], [300, 136]], '#6b4a32', 3); poly([[296, 138], [304, 138], [300, 122]], '#c9ced2'); rider(p.x, 268, now, Math.abs(p.x - B.p.x) > 0.6 ? 1 : 0.3); if (s > 0.3) { person('man2', 300, 274, { face: -1, h1: [28, -84] }); person('woman', 344, 276, { face: -1, h1: [12, -74] }); } });
    },
    court: yard('day'), 
    gold({ now, p }) { const v = cam(p, now); X.court(v, now, { crowd: 10 }); lens(v, 0.4, () => { glow(200, 60, 170, 0.6 + 0.1 * Math.sin(now)); for (let n = 0; n < 6; n++) { const q = 0.5 + 0.5 * Math.sin(now * 2 + n * 1.9), x = 140 + n * 24, y = 30 + (n % 3) * 14; limb([[x - 6 * q, y], [x + 6 * q, y]], '#fffbe6', 1.6); limb([[x, y - 6 * q], [x, y + 6 * q]], '#fffbe6', 1.6); } }); lens(v, 1, () => { person('blindwell', 120, 252, { nod: -0.24, h1: [18, -92], h2: [10, -60], rim: 0.7, rimC: R }); X.jesus(40, 250, now); }); },
    eve({ now, p, B }) { const v = cam(p, now); X.court(v, now, { time: 'dusk', crowd: 4 }); lens(v, 1, () => { pillar(-40, 246, 190, 26, '#e9dfcb', 'dusk'); pillar(452, 246, 190, 26, '#e9dfcb', 'dusk'); X.jesus(p.lx, 248, now, { lean: -0.15 }); const st = going(p, B, 'lx', now, 5); ['peter', 'john', 'levi'].forEach((w, i) => person(w, p.lx + 44 + i * 34, 252, { face: -1, step: st === null ? null : st + i, rim: 0.4, rimC: R })); person('priest', 340, 252, { face: -1, nod: 0.12 }); [['child', 0], ['girl', 2], ['boy', 4]].forEach(([w, o], i) => { const a = now * 0.8 + o; person(w, 236 + Math.sin(a) * 62, 266 + i * 4, { k: 0.66, face: Math.cos(a) > 0 ? 1 : -1, step: now * 9 + o, h1: [16, -102], h2: [-12, -98] }); }); }); },
    /** 无花果树：dry 枯 */
    fig({ now, p, B }) {
      const v = cam(p, now), d = p.dry, st = going(p, B, 'lx', now, 5); X.road(v, now, { time: 'dawn', city: 1, sunX: 90 }); lens(v, 1, () => { const x = 290, y = 252; put(x, y, 1.5, () => { const w = '#6f5a4a'; limb([[0, 0], [-2, -40]], w, 12); for (const [a, b, c] of [[-34, -76, 6], [30, -80, 6], [-4, -92, 6], [-50, -56, 4], [48, -58, 4]]) { limb([[-1, -36], [a * 0.5, (b - 36) / 2 - 4], [a, b]], w, c); limb([[a * 0.7, b * 0.78], [a * 1.24, b * 0.86]], w, 2.6); }
          const G = mix('#4f8a4a', '#a8814a', cl(d * 1.6)); for (let n = 0; n < 130; n++) { const a = RN[n] * 6.283, r = Math.sqrt(RN[n + 140]), lx = Math.cos(a) * r * 62, ly = -76 + Math.sin(a) * r * 38, off = cl(d * 2.2 - 0.5 - RN[n + 280] * 1.1), k = 1 - 0.45 * d; put(lx + off * (Math.sin(now * 2 + n) * 9 + 10), lerp(ly, 2 + RN[n + 300] * 10, off * off), k, () => { poly([[0, 6], [-7, 0], [-5, -7], [0, -9], [5, -7], [7, 0]], n % 3 ? G : mix(G, '#223018', 0.22)); limb([[0, 6], [0, -5]], mix(G, '#f0e8b0', 0.35), 0.8); }, RN[n + 90] * 2 - 1 + off * 3); } });
        X.jesus(p.lx, 256, now, { to: [246, 158], grip: p.near * (1 - d) }); ['peter', 'james', 'andrew'].forEach((w, i) => person(w, Math.min(118, p.lx - 44) - i * 34 + (d > 0.4 ? 6 : 0), 258 + i * 2, { step: st === null ? null : st + i, lean: d > 0.5 ? -0.1 : 0, h1: d > 0.5 && i !== 1 ? [16, -84] : undefined, nod: d > 0.5 ? -0.08 : 0, rim: 0.4, rimC: R })); });
    },
    /** 挪到海里去的山 */
    mount({ now, p }) { const v = cam(p, now), m = p.m, e = m * m * (3 - 2 * m), x = lerp(130, 300, e), y = lerp(212, 226, ramp(m, 0.6, 1)) - 70 * Math.sin(Math.PI * cl(m * 1.1)); sky('dawn', v, now, { sun: [330, 130, 18], hills: null }); lens(v, 1, () => { box(-1500, 196, 3400, 900, '#4a7f96'); for (let n = 0; n < 36; n++) { const q = 204 + n * 3.4, a = frac(RN[n] + now * 0.02) * 900 - 200; limb([[a, q], [a + 34, q]], 'rgba(230,240,235,.3)', 1.8); } oval(128, 214, 150, 12, '#a8915f'); put(x, y, 1, () => { poly([[-104, 0], [-62, -52], [-30, -84], [0, -112], [22, -92], [58, -46], [106, 0], [40, 14], [-30, 18]], '#8f8a62'); poly([[0, -112], [22, -92], [58, -46], [106, 0], [40, 14], [10, -40]], '#746f4e'); for (let n = 0; n < 9; n++) S.bush(-66 + n * 16, -6 - (n % 3) * 14, 0.6, '#5f7a4a'); if (m > 0.05 && m < 0.9) for (let n = 0; n < 10; n++) { const q = frac(now * 0.8 + n / 10); oval(-70 + n * 15, 14 + q * 44, 3.4 * (1 - q) + 0.6, 3.4 * (1 - q) + 0.6, '#7d6652'); } }, 0.05 * Math.sin(now * 1.6) * m * (1 - m) * 4); if (m > 0.75) { const q = (m - 0.75) * 4; for (let n = 0; n < 14; n++) { const u = frac(now * 0.6 + n / 14); oval(200 + n * 15, 232 - Math.sin(Math.PI * u) * 46 * q, 5 - u * 3, 6 - u * 3, 'rgba(236,246,248,.85)'); } box(170, 226, 260, 40, 'rgba(74,127,150,.85)', 8); } }); },
    /** 祭司长的夜：灯下结一张网 */
    night({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2.4), n1 = p.net; S.wash(['#1d1a38', '#33284a']); lens(v, 1, () => { box(-1500, -200, 3400, 444, '#4a3b56'); for (let n = 0; n < 50; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 60] * 200, 44, 14, 'rgba(20,12,40,.16)', 2); flat(242, '#382c40'); box(50, 60, 70, 86, '#2a2140', 4); box(56, 66, 58, 74, '#141a40'); oval(96, 90, 10, 10, '#f3ecd0'); box(296, 188, 60, 6, '#8a6040', 2); box(322, 194, 8, 50, '#6b4a32'); oil(S, 326, 186, now, 1.3); box(166, 224, 52, 20, '#6b4a48', 3); const w = 130 * n1; for (let r = 0; r <= 6; r++) limb(Array.from({ length: 12 }, (_, i) => { const u = i / 11; return [236 - 14 + (u - 0.5) * w + r * 3, 202 + r * 7 + 9 * Math.sin(u * 3.1) * (r / 6) + (r === 0 ? 0 : Math.sin(u * 20 + r) * 1.4)]; }), '#d9c99a', 1.3); for (let i = 0; i < 12; i++) { const u = i / 11, x = 222 + (u - 0.5) * w; limb([[x, 202], [x + 18, 244 + 9 * Math.sin(u * 3.1)]], '#d9c99a', 1.3); } person('priest', 190, 246, { sit: 1, seat: 22, nod: 0.26, h1: [36 + t * 4, -46 - t * 3], h2: [24 - t * 3, -44 + t * 3], rim: 0.7, rimC: '255,190,110' }); }); },
    /** 院子里：光和门徒在左，祭司长和长老在右 */
    ask({ now, p }) {
      const v = cam(p, now), h = p.hud, a = p.arm; X.court(v, now, { crowd: 22 }); lens(v, 1, () => { throng(X, now, 13); pillar(418, 248, 190, 30); pillar(-60, 248, 190, 30); box(-28, 240, 200, 10, '#e6d6b2', 2);
        person('levi', 44, 242, { nod: p.bow > 1.5 ? 0.5 : 0.04, rim: 0.45, rimC: R }); person('peter', 84, 242, { rim: 0.6, rimC: R }); person('john', 8, 244, { rim: 0.3, rimC: R }); X.jesus(144, 244, now, { lean: 0.05 });
        const px = lerp(252, 352, h), w = h > 0.03 && h < 0.97 ? now * 6 : null, bw = p.bow > 0.5 && p.bow < 1.5 ? 0.34 : 0; person('elder', lerp(300, 322, h), 252, { face: h > 0.5 ? 1 : -1, step: w, lean: 0.16 * h, nod: 0.12 * h, h1: h > 0.6 ? [14, -74] : undefined }); person('ld2', lerp(342, 388, h), 252, { face: -1, step: w, lean: 0.16 * h, nod: 0.12 * h });
        if (p.gd > 0.02) { const gx = lerp(150, 204, p.gd); person('watch', gx, 252, { a: cl(p.gd * 2), h1: [15, -60], nod: -0.06 }); S.fade(cl(p.gd * 2), () => { limb([[gx + 15, 252], [gx + 15, 128]], '#8a5a34', 2.8); poly([[gx + 11, 130], [gx + 15, 114], [gx + 19, 130]], '#d7dee4'); }); }
        person('priest', px, 256, { face: p.turn > 0.5 || h < 0.5 ? -1 : 1, step: w, nod: bw + 0.1 * h, h1: a > 1.2 ? [16, -112] : a > 0.2 ? [34, -78 + 3 * Math.sin(now * 3)] : undefined, rim: 0.2, rimC: R });
        if (p.net > 0.02) { const q = p.net, y0 = lerp(20, 146, q); for (let r = 0; r <= 6; r++) limb(Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * Math.PI; return [px - Math.cos(t) * (8 + r * 5.6), y0 + r * 15 + Math.sin(t) * (3 + r * 1.6) + Math.sin(now * 1.4 + i) * 0.6]; }), '#efe0b0', 1.5); for (let i = 0; i < 11; i++) { const t = (i / 10) * Math.PI; limb(Array.from({ length: 7 }, (_, r) => [px - Math.cos(t) * (8 + r * 5.6), y0 + r * 15 + Math.sin(t) * (3 + r * 1.6)]), '#efe0b0', 1.5); } }
        [['blindwell', -20, 1], ['woman2', 196, 1], ['farmer', 236, -1]].forEach(([q, x, f]) => { if (q !== 'blindwell' && v.z > 1.2) return; person(q, x, 300, { face: f, sit: 1, seat: 9, legs: 'cross' }); }); if (v.z < 1.2) { person('mourner', 90, 306, { sit: 1, seat: 9, legs: 'cross' }); person('child', 118, 300, { k: 0.66 }); person('hired', 330, 304, { face: -1, sit: 1, seat: 9, legs: 'cross' }); person('boy', 430, 214, { k: 0.62, face: -1, h1: [-14, -66] }); } });
    },
    jordan({ now, p }) { const v = cam(p, now), w = p.who > 0.5 ? ['taxman', 'taxman2', 'wom'] : ['man2', 'farmer', 'woman2'], t = Math.sin(now * 1.2); X.jordan(v, now, { crowd: 10, wade: () => { person('baptist', 214, 262, { face: -1, h1: [30, -72 + t * 4], h2: [22, -60] }); person(w[0], 170, 264, { nod: 0.3, h1: [12, -60], h2: [8, -56] }); } }); lens(v, 1, () => { person(w[1], 74, 234, { h1: [16, -58] }); person(w[2], 34, 236, {}); }); },
    /** 两个儿子的家 */
    home({ now, p }) {
      const v = cam(p, now), one = p.who < 1.5, u = p.up; S.wash(['#b58f66', '#a57f58']); lens(v, 1, () => { box(-1500, -200, 3400, 440, '#c09a70'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 60] * 200, 34, 10, 'rgba(110,70,50,.14)', 2); flat(238, '#8a6448'); box(196, 84, 72, 74, '#8a6448', 3); box(202, 90, 60, 62, '#9fcbd6'); box(202, 128, 60, 24, '#b9b374'); poly([[202, 152], [232, 128], [240, 128], [262, 152]], '#e2cda0'); oval(248, 102, 6, 6, '#fff0b8'); if (u > 0.4) { person('dad', 230, 150, { k: 0.26, step: now * 5 }); limb([[222, 128], [240, 124]], '#8a5a34', 1.6); }
        for (const [x, r] of [[330, 1.5], [360, 1.5]]) if (x === 360 || (one && u < 2)) hoe(x, 136, r); 
        if (one) { box(214, 232, 136, 12, '#7a5a6a', 4); box(328, 220, 26, 14, '#e6dcc4', 5); if (u < 0.5) { X.lying('son1', 278, 236, { flip: 1, nod: p.roll > 0.5 ? 0.1 : -0.2, h1: p.roll > 0.5 ? [16, -50] : [-6, -60] }); poly([[216, 240], [222, 220], [286, 216], [296, 240]], '#5f8fa0'); limb([[222, 220], [286, 216]], '#e8cf9a', 2); } else { person('son1', 280, 246, { face: -1, sit: 1, seat: 18, nod: -0.06, h1: [18, -20], h2: [22, -26] }); poly([[216, 242], [220, 230], [262, 232], [268, 242]], '#5f8fa0'); } if (u < 0.5) person('dad', 150, 250, { h1: [34, -66], nod: 0.14 }); }
        else { person('dad', 158, 250, { h1: [30, -62] }); person('son2', 236, 250, { face: -1, h1: [6, -66], nod: 0.16 + 0.08 * Math.sin(now * 2), lean: 0.06 }); } });
    },
    lane({ now, p, B }) { const v = cam(p, now); X.road(v, now, { time: 'day', sunX: 210 }); lens(v, 1, () => { for (let n = 0; n < 6; n++) vineAt(S, 330 + n * 46, 236, 0.8, 1); person('dad', p.x, 256, { step: going(p, B, 'x', now, 5), h1: [12, -74] }); hoe(p.x - 2, 178, 0.36); person('son1', p.s, 260, { step: going(p, B, 's', now, 8), h1: [12, -74], lean: 0.08 }); hoe(p.s - 2, 182, 0.36); }); },
    shade({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'noon', sunX: 300 }); lens(v, 1, () => { oval(150, 256, 110, 9, 'rgba(60,70,40,.35)'); S.tree(120, 252, 1.9, '#5f8a4f', '#4a6f40'); person('son2', 170, 256, { sit: 1, seat: 9, legs: 'cross', lean: -0.2, nod: -0.1, h1: [22, -44 + 3 * Math.sin(now * 2)] }); X.basket(212, 262, 1, { loaf: 3 }); for (let n = 0; n < 5; n++) vineAt(S, 330 + n * 46, 236, 0.8, 1); person('dad', 352, 260, { lean: 0.4, h1: [34, -40 + 14 * Math.abs(Math.sin(now * 2.4))], h2: [24, -34] }); hoe(384, 236 + 12 * Math.abs(Math.sin(now * 2.4)), 0.9); }); },
    /** 先走进去的人 */
    door({ now, p }) { const v = cam(p, now), u = p.u; S.wash(['#1d1a40', '#4a3868', '#8a5a70']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => { flat(228, '#54425e'); glow(330, 130, 230, 0.75, '255,230,170'); box(284, 34, 96, 196, '#c2aeb4', 6); arch(g, 332, 230, 36, 170, '#fff2cc'); poly([[296, 230], [368, 230], [320, 310], [110, 310]], 'rgba(255,236,180,.24)'); [['taxman', 60, 316], ['wom', 24, 268], ['taxman2', -16, 222], ['woman', -54, 180]].forEach(([w, a, b], i) => person(w, lerp(a, b, u), 252 + (i % 2) * 5, { step: u > 0.02 && u < 0.97 ? now * 5 + i : null, rim: 0.7, rimC: R, h1: i % 2 ? [20, -62] : undefined })); person('priest', 100, 270, { nod: 0.05 }); person('elder', 62, 274, {}); }); },
    /** 葡萄园：篱笆、榨酒池、守望楼 */
    vine({ now, p, B }) {
      const v = cam(p, now), b = p.build, f = ramp(b, 0, 0.35), w = ramp(b, 0.3, 0.6), T = ramp(b, 0.5, 1), t = Math.sin(now * 2); sky(p.shut > 0.3 ? 'dusk' : 'day', v, now, { sun: p.shut > 0.3 ? [120, 142, 18] : [60, 26, 16], hills: ['#a5a08c', '#94936a'], y: 180 });
      lens(v, 1, () => { flat(206, '#a8a060'); poly([[-1500, 254], [84, 250], [84, 300], [-1500, 330]], '#dcc294'); for (let r = 0; r < 2; r++) for (let n = 0; n < 7; n++) vineAt(S, 96 + n * 44 + r * 16, 220 + r * 18, 0.7 + r * 0.14, ramp(b, 0.05 + n * 0.05, 0.3 + n * 0.05), p.ripe);
        if (w > 0.02) { oval(196, 254, 36 * w, 9 * w, '#8f8070'); oval(196, 253, 28 * w, 6 * w, p.ripe > 0.5 ? '#6d2246' : '#5c5048'); oval(244, 260, 15 * w, 5 * w, '#8f8070'); oval(244, 259, 11 * w, 3.4 * w, p.ripe > 0.5 ? '#6d2246' : '#5c5048'); }
        const rows = Math.round(9 * T); for (let r = 0; r < rows; r++) for (let n = 0; n < 4; n++) box(298 + r * 1.2 + n * (19 - r * 0.6), 242 - (r + 1) * 14, 18 - r * 0.6, 13, (n + r) % 2 ? '#cbb490' : '#bca27c', 2); if (T > 0.97) { box(294, 110, 84, 7, '#8a6442', 1); for (const u of [300, 368]) box(u, 78, 4, 34, '#7a5236'); poly([[290, 80], [336, 60], [382, 80]], '#a88a4a'); box(326, 210, 18, 32, '#4a3a34', 2); }
        if (p.own < 0.5 && T > 0.9) { const alarm = p.up; person('ten1', 334, 112, { k: 0.72, face: -1, h1: alarm > 0.4 ? [34, -78] : [14, -84] }); if (p.serv > -400 || p.sx > -400) { person('ten2', 132, 250, { face: -1, h1: [20, -92 - t * 4], lean: 0.1 }); limb([[112, 158 - t * 4], [104, 118 - t * 4]], '#6b4a32', 5); person('ten3', 172, 252, { face: -1, h1: [22, -80 + t * 4] }); limb([[150, 172 + t * 4], [142, 132 + t * 4]], '#6b4a32', 5); } }
        if (p.own > 0.5) { const e = b < 0.97; person('owner', lerp(120, 270, b), 256, { step: null, lean: e ? 0.26 : 0, h1: e ? [32, -46 + 12 * t] : [24, -84] }); }
        for (let n = 0; n < 20; n++) { const q = cl(f * 20 - n); if (q > 0.02) { box(84 + n * 24, 272 - 20 * q, 23, 20 * q, n % 2 ? '#b09a80' : '#a08a72', 3); limb([[88 + n * 24, 254], [98 + n * 24, 244], [106 + n * 24, 254]], `rgba(96,80,56,${q})`, 2); } } if (f > 0.05) { for (const x of [46, 80]) box(x, 196, 8, 76, '#7a5236', 1); const o = p.shut; for (let n = 0; n < 4; n++) box(lerp(82, 54, o) + n * 7 * (0.25 + 0.75 * o), 206, 6 * (0.4 + 0.6 * o), 60, '#94663f', 1); }
        const s = p.serv; if (s > -400) { const st = going(p, B, 'serv', now), N = p.n > 0.5 ? 7 : 3; for (let i = 0; i < N; i++) person(['sv1', 'sv2', 'sv3'][i % 3], s - i * 34, 268 + (i % 3) * 5, { step: st === null ? null : st + i, h1: i === 0 ? [28, -58] : undefined, lean: st === null ? -0.08 : 0 }); }
        if (p.sx > -400) person('heir', p.sx, 270, { step: going(p, B, 'sx', now, 5), h1: [24, -58] }); if (p.cloak > 0.02) { X.cloak(4, 280, 0.9, '#d9a33f', '#b0802a'); limb([[-6, 274], [14, 277]], '#8f3f5a', 3); for (let n = 0; n < 4; n++) { const u = frac(now * 0.14 + n / 4); limb([[-200 + u * 400, 262 + n * 8], [-184 + u * 400, 260 + n * 8]], 'rgba(230,205,160,.5)', 1.6); } } });
    },
    owner({ now, p, B }) { const v = cam(p, now); X.road(v, now, { sunX: 300 }); lens(v, 1, () => { S.house(76, 246, 2.3); person('owner', 166, 256, { h1: [34, -76], h2: [20, -66] }); person('heir', p.x, 258, { step: going(p, B, 'x', now, 4), face: p.x > 230 ? 1 : -1 }); S.staff(p.x + 24, 262, 70, 0); }); },
    /** 盖房子的人和那块石头 */
    stone({ now, p }) {
      const v = cam(p, now), h = p.h, u = p.toss, f = p.fit, t = Math.sin(now * 3); sky('day', v, now, { sun: [70, 30, 17], hills: ['#a5a08c', '#94936a'], y: 184 }); lens(v, 1, () => { flat(222, '#a8a060'); poly([[190, 236], [1900, 236], [1900, 300], [170, 300]], '#d3b98e'); const R0 = Math.round(8 * h); for (let r = 0; r < R0; r++) for (let n = 0; n < 9; n++) { if (n === 0 && r === 4) continue; if (r === 5 && n === 0 && f < 0.95 && h < 0.97) continue; box(232 + n * 34 + (r % 2 && n ? 8 : 0), 244 - (r + 1) * 17, r % 2 && n === 0 ? 40 : 32, 16, (n * 2 + r) % 3 ? '#d6c19a' : '#c3ab82', 2); } if (R0 > 4 && f < 0.96) box(233, 244 - 5 * 17, 30, 16, '#5a4a48', 1);
        for (let n = 0; n < 40; n++) { const x = -60 + RN[n] * 190, y = 250 + RN[n + 40] * 22; limb([[x, y], [x + 3 * Math.sin(now * 1.3 + n), y - 13]], n % 2 ? '#7f8f48' : '#939f58', 2.2); }
        let x, y, a; if (f < 0.02) { const q = ramp(u, 0.35, 1); x = lerp(176, 62, q); y = lerp(186, 254, q * q) - 60 * Math.sin(Math.PI * q); a = -2.6 * q + p.turn * 0.4; } else { const q = ramp(f, 0.25, 1); x = lerp(62, 248, q); y = lerp(254, 167, q) - 34 * Math.sin(Math.PI * q); a = lerp(-2.6, 0, q); } put(x, y, 1, () => { poly([[-17, -8], [15, -8], [16, 8], [-16, 8]], '#e6d2a4'); poly([[4, -8], [15, -8], [16, 8], [6, 8]], '#c9b080'); limb([[-10, -2], [-2, 1]], '#a8906a', 1.4); }, a); if (f < 0.25 && u > 0.95) for (let n = 0; n < 7; n++) limb([[44 + n * 6, 264], [45 + n * 6 + 2 * Math.sin(now + n), 246]], '#8a9850', 2.4); if (f > 0.97) glow(248, 167, 60, 0.8);
        person('bearer1', 146, 254, { h1: f > 0.3 ? [44, -78] : u < 0.4 ? [28, -66 + 2 * t] : [-22, -70], h2: u < 0.4 ? [24, -60] : undefined, face: f > 0.02 && f < 0.3 ? -1 : 1 }); person('bearer3', 196, 256, { h1: [28, -58 + 6 * t] }); });
    },
  });
};
const oil = (S, x, y, now, k = 1) => S.oil(x, y, k, now, 1);
/** 一株葡萄：w 长出多少，r 熟了没有 */
const vineAt = (S, x, y, k, w, r = 0) => { if (w < 0.03) return; S.put(x, y, k * w, () => { S.limb([[0, 0], [-3, -18], [2, -40]], '#6b4a36', 4); S.limb([[-22, -38], [24, -38]], '#8a6a4a', 2); for (const [a, b, c] of [[-16, -40, 10], [0, -46, 12], [16, -40, 10], [-7, -30, 8], [10, -30, 8]]) S.oval(a, b, c, c * 0.8, a % 3 ? '#6a8f4a' : '#55783c'); for (const u of [-12, 10]) for (let n = 0; n < 6; n++) S.oval(u + ((n % 3) - 1) * 4 * (n > 2 ? 0.5 : 1), -24 + Math.floor(n / 3) * 5, 2.9, 3, r > 0.5 ? '#6b2f6a' : '#a9bf6a'); }); };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
