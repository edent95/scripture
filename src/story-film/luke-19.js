// 《路加福音》第 19 章，「讲成故事」的写法：矮个子的税吏长爬上树，被叫了名字；一锭包在手巾里的银子；驴驹走在衣服上；看见城的时候，他哭了。
// 耶稣只画光。布景在 gospel-stage.js，树、王的大厅、橄榄山上看见的城写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? { ...C0, ...BASE[set] }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步；朝哪边走就朝哪边看 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const G = GOSPEL_FOLK, robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const RIM = { rim: 0.5, rimC: LIGHT.rim };

const { START, BEATS: ROWS } = visits({
  tip: { x: 110, hop: 0 }, run: { x: 60 }, syc: { up: 0, jx: -170, look: 0, down: 0, wob: 0 }, grum: { u: 0 }, feast: { stand: 0, book: 0, arm: 0, near: 0 },
  walk: { x: 90 }, give: { u: 0 }, chase: { u: 0 }, throne: { who: 0, x: -90, pour: 0, mad: 0, take: 0, dim: 0, open: 0 }, peek: { u: 0 },
  climb: { x: 120, send: 0 }, colt: { x: -90, untie: 0, own: 0, ok: 0 }, ride: { x: 40, lay: 0, sing: 0, ph: 0 }, view: { x: 60, joy: 1, weep: 0, talk: 0 }, siege: { u: 0, fall: 0 }, wall: {},
  court: { tip: 0, jx: -60, out: 0, pray: 0 }, teach: { }, porch: { u: 0 },
}, [
  ['踮着脚的那个人叫撒该', 'tip', 6, { hop: 1, cx: 196, cy: 160, z: 1.3 }],
  ['他往左边挤，左边的人', 'tip', 7, { x: 172, cx: 190, cy: 186, z: 2.1 }],
  ['撒该提起袍子就跑', 'run', 6, { x: 270, cx: 250, cy: 158, z: 1.25 }],
  ['路边有一棵野无花果树', 'syc', 7, { up: 1, cx: 220, cy: 142, z: 1.1 }],
  ['他趴在叶子中间', 'syc', 6, { jx: -40, cx: 222, cy: 104, z: 2 }],
  ['人群走近了，走到了树底下', 'syc', 7, { jx: 176, look: 1, cx: 200, cy: 142, z: 1.15 }],
  ['他叫的是名字', 'syc', 5, { wob: 1, cx: 222, cy: 112, z: 2.3 }],
  ['他滑下树干，袍子刮破了', 'syc', 7, { wob: 0, down: 1, cx: 214, cy: 164, z: 1.6 }],
  ['街上的人都不高兴了', 'grum', 6, { u: 1, cx: 200, cy: 154, z: 1.2 }],
  ['撒该家的门很大', 'feast', 6, { cx: 200, cy: 150, z: 1.05 }],
  ['门外的话，屋里听得见', 'feast', 6, { stand: 1, cx: 262, cy: 160, z: 1.7 }],
  ['主啊，你看，我把我财产', 'feast', 6, { arm: 1, cx: 224, cy: 158, z: 1.4 }],
  ['他又搬来了账本', 'feast', 7, { arm: 0.3, book: 1, cx: 262, cy: 184, z: 2.2 }],
  ['今天救恩到了这一家', 'feast', 6, { near: 1, cx: 210, cy: 152, z: 1.15 }],
  ['撒该爬上树去找他', 'feast', 7, { cx: 214, cy: 164, z: 2 }],
  ['从耶利哥再走一天', 'walk', 7, { x: 230, cx: 210, cy: 150, z: 1.05 }],
  ['临走前，他叫来十个仆人', 'give', 8, { u: 1, cx: 200, cy: 156, z: 1.15 }],
  ['他前脚刚走，他本国的人后脚', 'chase', 7, { u: 1, cx: 210, cy: 150, z: 1.1 }],
  ['过了很久，他回来了', 'throne', 6, { x: 60, cx: 240, cy: 148, z: 1.02 }],
  ['第一个人把袋子往桌上一倒', 'throne', 7, { x: 176, pour: 1, cx: 214, cy: 176, z: 1.9 }],
  ['好，你这好仆人', 'throne', 5, { cx: 286, cy: 146, z: 1.8 }],
  ['第二个人的一锭赚了五锭', 'throne', 6, { who: 1, pour: 0.5, cx: 224, cy: 160, z: 1.45 }],
  ['轮到另一个了', 'throne', 6, { who: 2, pour: 0, x: 150, cx: 180, cy: 164, z: 1.6 }, { who: 2, pour: 0, x: 20 }],
  ['他把手巾打开', 'throne', 6, { open: 1, x: 168, cx: 192, cy: 190, z: 2.9 }],
  ['这些日子，他天天夜里', 'peek', 7, { u: 1, cx: 200, cy: 180, z: 1.6 }],
  ['主人的脸沉了下来', 'throne', 6, { mad: 1, dim: 0.4, cx: 250, cy: 152, z: 1.5 }],
  ['主人叫人把那一锭拿过来', 'throne', 7, { take: 1, mad: 0.6, cx: 150, cy: 162, z: 1.5 }],
  ['至于那些不要他作王的人', 'throne', 6, { dim: 1, cx: 296, cy: 144, z: 1.7 }],
  ['故事到这里就停了', 'throne', 6, { dim: 0.6, mad: 0, cx: 186, cy: 186, z: 2.4 }],
  ['说完，耶稣走在前面', 'climb', 6, { x: 210, cx: 220, cy: 146, z: 1 }],
  ['快到山边的村子，他叫来两个', 'climb', 6, { send: 1, cx: 236, cy: 156, z: 1.5 }],
  ['村口第一家的门边', 'colt', 7, { x: 120, cx: 200, cy: 158, z: 1.3 }],
  ['他们刚解开绳结', 'colt', 6, { x: 150, untie: 1, own: 1, cx: 246, cy: 160, z: 1.7 }],
  ['主人看看他们，又看看驴驹', 'colt', 6, { ok: 1, cx: 226, cy: 158, z: 1.3 }],
  ['门徒把自己的外衣搭在驴驹背上', 'ride', 7, { x: 120, lay: 0.1, cx: 150, cy: 160, z: 1.6 }],
  ['有人脱下外衣，铺在路上', 'ride', 8, { x: 190, lay: 1, cx: 250, cy: 172, z: 1.3 }],
  ['到了下坡的地方，所有的门徒', 'ride', 7, { x: 240, sing: 1, cx: 220, cy: 146, z: 1 }],
  ['人群里有几个法利赛人', 'ride', 6, { ph: 1, x: 252, sing: 0.7, cx: 318, cy: 160, z: 1.7 }],
  ['要是这些人不出声', 'ride', 6, { x: 256, cx: 262, cy: 222, z: 2.6 }],
  ['转过一个弯，整座城', 'view', 7, { x: 104, cx: 214, cy: 140, z: 0.98 }],
  ['欢呼的声音更大了', 'view', 6, { weep: 1, cx: 124, cy: 158, z: 1.8 }],
  ['离他最近的人先看见了', 'view', 6, { joy: 0, cx: 86, cy: 164, z: 1.9 }],
  ['要是你在今天也知道', 'view', 7, { talk: 1, cx: 250, cy: 138, z: 1.3 }],
  ['他说，有一天仇敌要在城外', 'siege', 8, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['上帝来看顾它的时候', 'siege', 7, { fall: 1, cx: 200, cy: 156, z: 1.35 }],
  ['城里的炊烟照样升起来', 'wall', 7, { cx: 200, cy: 148, z: 1.05 }],
  ['耶稣进了圣殿', 'court', 7, { jx: 10, cx: 200, cy: 150, z: 1 }],
  ['他动手把做买卖的人赶了出去', 'court', 8, { tip: 1, jx: 190, out: 1, cx: 200, cy: 134, z: 1.05 }],
  ['摊子搬空了', 'court', 7, { pray: 1, cx: 278, cy: 170, z: 1.6 }, { tip: 1, jx: 190, out: 1 }],
  ['从那天起，他天天在圣殿里', 'teach', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['廊子里站着另一些人', 'porch', 7, { cx: 180, cy: 158, z: 1.4 }],
  ['他们在廊子里商量了很久', 'porch', 7, { u: 1, cx: 214, cy: 154, z: 1.15 }],
]);
export const BEATS = ROWS;

const MORE = {
  noble: robe(FOLK.solomon, '#a03f4a', '#7a2e38', { crown: 0, turban: '#f0d9a0', beard: '#2a1c1a', hair: '#2a1c1a', sash: '#f0b451' }), king: robe(FOLK.solomon, '#a03f4a', '#7a2e38', { crown: 1, beard: '#2a1c1a', hair: '#2a1c1a', sash: '#f0b451' }),
  s1: robe(FOLK.servant, '#5f8f6a', '#476e50', { gown: 1, sash: '#e9c27a' }), s2: robe(FOLK.servant, '#4f7f9f', '#3a617b', { gown: 1, sash: '#e9c27a', beard: '#1d1518' }), s3: robe(FOLK.servant, '#a3977c', '#7f755e', { gown: 1, sash: '#6b5a44' }),
  envoy: robe(FOLK.elder, '#6a5a8a', '#50436a', {}), mum: robe(FOLK.woman, '#c2708a', '#9a5369', { wrap: '#efc9d2', band: '#c2708a' }), chiefm: robe(FOLK.nicodemus, '#7a4a3a', '#5d372a', { wrap: '#efe4c8', band: '#7a4a3a' }), envoy2: robe(FOLK.man2, '#8f6a4a', '#6d5037', {}), owner: robe(FOLK.nabal, '#7f8f5a', '#616e42', { turban: '#e6d8b4' }), guest1: robe(G.taxman, '#b0703f', '#88532c', {}), guest2: robe(G.taxman2, '#8a5a8a', '#69436a', { turban: '#e6d8b4' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, rock, palm } = S, { tone } = X, { crowd, little, block, loaf, holy, pillar } = X.A;
  const CLO = ['#b8433a', '#3f6f9f', '#d9a03f', '#5f8a5a', '#8f4f7f', '#c9704a', '#4f8f8a', '#e0c27a'], DK = ['#8f322b', '#2f557c', '#ad7d2c', '#476a43', '#6d3a61', '#a35434', '#3a6f6b', '#b89c5a'];
  const mina = (x, y, k = 1) => put(x, y, k, () => { oval(0, 1.6, 11, 5, '#7f868c'); oval(0, -1, 11, 5, '#c9d0d4'); oval(-2, -2, 6, 2.2, '#eef3f4'); });
  const minas = (x, y, n) => { for (let i = 0; i < n; i++) mina(x + (i % 5) * 9 - 18 + (Math.floor(i / 5) % 2) * 4, y - Math.floor(i / 5) * 5, 0.62); };
  /** 耶利哥的街 */
  const town = (v, now, time = 'day') => { sky(time, v, now, { sun: time === 'day' ? [330, 28, 17] : null, hills: [tone('#c2a58c', time), tone('#b08f6c', time)] }); lens(v, 0.72, () => { for (let n = -6; n < 13; n++) block(n * 76, 224, 70, 62 + RN[n + 7] * 48, { time, seed: n + 7, dome: n % 4 === 0, door: n % 2, lit: time === 'dusk' ? 0.7 : 0 }); for (const x of [-80, 150, 420]) palm(x, 228, 1.05, now); }); lens(v, 1, () => { flat(230, tone('#d3b88c', time)); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 238 + RN[n + 60] * 60, 5 + RN[n + 90] * 8, 1.7, tone(n % 2 ? '#bd9f72' : '#e6d0a4', time)); }); };
  const zac = (x, y, now, o = {}) => person('zacchaeus', x, y, { k: 0.76, breath: Math.sin(now * 1.4) * 0.5, ...o });
  /** 驴驹，背上搭着衣服；rider 时光坐在上面 */
  const mount = (x, y, now, go, lit = 1, sad = 0) => { S.donkey(x, y, 1.35, now, { go, c: '#8f827c' }); poly([[x - 22, y - 57], [x + 14, y - 57], [x + 20, y - 34], [x + 2, y - 38], [x - 8, y - 32], [x - 26, y - 36]], '#3f6f9f'); poly([[x - 14, y - 59], [x + 10, y - 59], [x + 13, y - 42], [x - 18, y - 44]], '#b8433a'); if (lit) X.jesus(x - 3, y - 54 + (go ? Math.abs(Math.sin(now * 5)) * -1.4 : 0), now, { h: lerp(78, 66, sad), lean: 0.22 * sad, bright: lerp(1.08, 0.72, sad) }); };

  /** 王的大厅 */
  const hall = (v, now) => { S.wash(['#4f3a5a', '#7a5468']); lens(v, 1, () => { box(-1500, 178, 3400, 70, '#5f4058'); limb([[-1500, 178], [1900, 178]], '#e0b060', 2.4); for (const x of [-250, -60, 120, 420, 620]) pillar(x, 238, 280, 26, '#cbb0a4'); for (const x of [30, 214]) { box(x - 20, 40, 40, 86, '#c9743f'); poly([[x - 20, 126], [x + 20, 126], [x, 142]], '#c9743f'); limb([[x - 26, 40], [x + 26, 40]], '#e0b060', 4); } flat(238, '#8a6460'); for (let n = -10; n < 20; n++) limb([[n * 74, 239], [(n * 74 - 200) * 1.6 + 200, 340]], 'rgba(50,24,40,.18)', 1.5); poly([[-900, 250], [270, 250], [270, 276], [-900, 276]], '#a03f4a'); limb([[-900, 252], [270, 252]], '#e0b060', 2); limb([[-900, 274], [270, 274]], '#e0b060', 2); for (let n = 0; n < 3; n++) box(268 + n * 12, 240 - n * 10, 400, 60, ['#b08a80', '#c29c8e', '#d3b09c'][n]); box(338, 104, 50, 118, '#8a3440', 6); limb([[338, 108], [388, 108]], '#f0b451', 5); for (const x of [340, 386]) oval(x, 102, 6, 6, '#f0b451'); box(312, 190, 60, 10, '#c98a3c', 2); for (const x of [314, 366]) box(x, 198, 6, 24, '#a86c2c'); }); };

  return named(START, {
    /** 人群的后背；撒该在后面踮脚 */
    tip({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 6), hop = p.hop * Math.abs(Math.sin(now * 2.2)) * 6; town(v, now); lens(v, 1, () => { glow(262, 160, 110, 0.5, '255,226,150'); const W = [['man2', 224], ['woman', 256], ['brother', 288], ['fatherb', 320], ['elder', 352], ['woman2', 384], ['brother2', 416]]; for (const [w, x] of W) person(w, x, 246 + (x % 3) * 2, { nod: 0.02, h1: x % 64 === 0 ? [18, -104 + Math.sin(now * 3 + x) * 4] : undefined }); person('levi', 40, 244, {}); if (B.p.x > 150) { person('man', 130, 250, { h1: [30, -56], nod: 0.1 }); person('cyrene', 210, 256, { face: -1, h1: [24, -56], lean: 0.08 }); } zac(p.x, 262 - (st ? 0 : hop), now, { step: st, nod: -0.24, h1: st ? undefined : [12, -96], h2: st ? undefined : [-4, -70] }); });
    },
    run({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 10); town(v, now); lens(v, 0.86, () => { crowd(-300, 60, 236, 24, now, { k: 1.9, seed: 9, face: 1, spread: 10 }); glow(-60, 190, 80, 0.8, '255,226,150'); }); lens(v, 1, () => { zac(p.x, 260, now, { step: st ?? now * 10, lean: 0.3, h1: [8, -36], h2: [2, -36] }); for (let n = 0; n < 6; n++) { const q = wrap1(now * 1.2 + n / 6); oval(p.x - 16 - q * 46, 260 - q * 8, 4 + q * 9, 2.4 + q * 4, `rgba(236,214,170,${0.55 * (1 - q)})`); } person('woman2', 376, 246, { face: -1, h1: [14, -76] }); person('boy', 344, 256, { k: 0.66, face: -1, h1: [30, -96] }); });
    },
    /** 野无花果树：撒该在低枝上，光走到树底下 */
    syc({ now, p, B }) {
      const v = cam(p, now), js = going(p, B, 'jx', now, 4.6), w = Math.sin(now * 0.8) * 1.4, d = p.down; town(v, now); lens(v, 1, () => {
        for (let n = 0; n < 30; n++) { const a = RN[n + 3] * 6.283, q = Math.sqrt(RN[n + 63]); oval(262 + Math.cos(a) * q * 150 + w, 46 + Math.sin(a) * q * 46, 26, 18, ['#4f7a42', '#648f4c', '#3f6838'][n % 3]); } poly([[270, 252], [286, 210], [282, 160], [262, 128], [292, 118], [304, 146], [322, 100], [340, 106], [328, 160], [332, 214], [352, 252]], '#9a8a76'); poly([[312, 252], [314, 160], [328, 160], [332, 214], [352, 252]], '#7f705f'); limb([[290, 152], [240, 134], [180, 130], [130, 118]], '#9a8a76', 12); limb([[214, 132], [196, 104], [170, 84]], '#8a7a68', 7); limb([[322, 130], [372, 96]], '#8a7a68', 9);
        const u = p.up, wb = p.wob * Math.sin(now * 9) * 0.12; if (d < 0.02) { if (u < 0.35) zac(lerp(150, 262, u / 0.35), 256, now, { step: now * 8, lean: 0.1 }); else if (u < 0.75) { const q = (u - 0.35) / 0.4; zac(268 - 10 * q, lerp(252, 158, q), now, { lean: 0.1, h1: [18, -92 + Math.sin(now * 8) * 8], h2: [16, -84 - Math.sin(now * 8) * 8], step: now * 6 }); } else { const q = (u - 0.75) / 0.25; zac(lerp(258, 226, q), 144, now, { face: -1, sit: 1, seat: 12, lean: 0.5 + wb, nod: 0.22, h1: p.wob > 0.3 ? [30, -34 + Math.sin(now * 9) * 6] : [36, -10], h2: [26, -8] }); } } else { const q = ramp(d, 0, 0.5); zac(lerp(262, 232, ramp(d, 0.45, 0.9)), lerp(150, 256, q), now, { face: -1, h1: d > 0.6 ? [30, -78 + Math.sin(now * 3) * 3] : [-12, -80], h2: d > 0.6 ? [26, -68] : undefined, nod: -0.1, ...(d > 0.5 ? RIM : {}) }); }
        for (let n = 0; n < 46; n++) { const x = 120 + RN[n + 120] * 270 + w, y = 66 + RN[n + 170] * 34 - (x > 190 && x < 256 ? 16 : 0); oval(x, y, 15, 9.5, ['#6f9a4c', '#587f42', '#86ad58'][n % 3]); } for (let n = 0; n < 9; n++) oval(140 + n * 26, 112 + (n % 3) * 6 - (n > 1 && n < 5 ? 20 : 0), 4, 4.6, '#c98a5a');
        const x = p.jx; X.jesus(x, 252, now, { lean: js ? 0.14 : 0.1 * p.look, bright: 1.08 }); person('peter', x - 52, 250, { step: js, nod: -0.16 * p.look }); person('john', x - 90, 252, { step: js && js + 1, nod: -0.16 * p.look }); for (const [w0, u0] of [['man2', -126], ['woman', -162], ['brother', -196]]) person(w0, x + u0, 254, { step: js && js + u0, nod: -0.16 * p.look, h1: w0 === 'woman' && p.look > 0.5 ? [26, -92] : undefined }); if (p.look > 0.6) { person('elder', 366, 254, { face: -1, nod: -0.1, h1: [18, -86] }); } });
    },
    /** 街上的人对着那扇大门嘀咕 */
    grum({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 3) * 3; town(v, now, 'dusk'); lens(v, 1, () => { block(196, 244, 240, 180, { time: 'dusk', c: '#e6d0a8', seed: 5, lit: 0.9 }); for (const x of [222, 330]) pillar(x, 244, 124, 14, '#efe2c6', 'dusk'); box(240, 132, 72, 112, '#5a3a30', 2); box(246, 138, 60, 106, '#ffce82'); glow(276, 190, 120, 0.5); box(232, 238, 88, 9, '#c2a27c', 1); if (p.u > 0) { g.save(); g.beginPath(); g.rect(246, 138, 60, 106); g.clip(); X.jesus(276, 246, now, { a: 1 - 0.0 * p.u, h: 92 }); g.restore(); } person('pharisee', 172, 254, { face: -1, h1: [-16, -70], nod: 0.04 }); person('man2', 124, 256, { h1: [36, -72 + t] }); person('woman', 84, 252, { h1: [22, -62 - t], nod: 0.08 }); person('elder', 42, 256, { h1: [16, -50] }); person('brother', 6, 254, {}); });
    },
    /** 撒该家的晚饭 */
    feast({ now, p, B }) {
      const v = cam(p, now), s = p.stand, a = p.arm; S.wash(['#4f5f5a', '#7a8a72']); lens(v, 1, () => { box(-1500, 180, 3400, 70, '#5f6b58'); limb([[-1500, 180], [1900, 180]], '#e0c27a', 2.4); for (const x of [-120, 66, 330, 520]) { box(x - 26, 58, 52, 74, '#3f4a44', 2); box(x - 21, 63, 42, 64, '#2f3160'); if (x === 66 && s > 0.02 && p.near < 0.5) { g.save(); g.beginPath(); g.rect(x - 21, 63, 42, 64); g.clip(); person('man2', x - 8, 152, { k: 0.72, h1: [20, -84] }); person('elder', x + 14, 154, { k: 0.72, face: -1 }); g.restore(); } } for (const x of [130, 200, 270]) { limb([[x, -60], [x, 46]], '#3a4038', 1.6); oil(x, 56, 1.1, now, 1); } flat(238, '#94785a'); poly([[-20, 246], [420, 246], [460, 288], [-60, 288]], '#8f3f3a'); limb([[-24, 251], [424, 251]], '#e0b060', 2);
        for (const x of [64, 116, 348]) { box(x - 25, 216, 50, 24, '#a8683f', 5); box(x - 25, 208, 50, 12, '#ecd9b0', 5); } person('guest1', 58, 240, { sit: 1, seat: 19, h1: [26, -44] }); person('peter', 110, 240, { sit: 1, seat: 19, nod: 0.05 }); person('guest2', 354, 240, { face: -1, sit: 1, seat: 19, h1: [26, -44] }); X.jesus(188, 242, now, { h: 86, lean: 0.1 * p.near, bright: 1.05 + 0.2 * p.near, to: [250, 190], grip: 0.75 * p.near });
        zac(268, lerp(240, 244, s), now, { face: -1, sit: 1 - s, seat: 19, h1: a > 0.5 ? [40, -76 + Math.sin(now * 2) * 3] : s > 0.5 ? [22, -58] : [26, -40], h2: a > 0.5 ? [-30, -76] : undefined, ...RIM });
        box(20, 232, 360, 9, '#9a6a44', 3); for (const x of [40, 352]) box(x, 240, 8, 26, '#6b4636'); for (let n = 0; n < 6; n++) { const x = 44 + n * 62; if (x > 220 && x < 320 && p.book > 0.1) continue; n % 2 ? X.cup(x, 232, 0.9) : loaf(x, 232, 0.9); } if (p.book > 0.05) fade(p.book, () => { X.A.scroll(262, 224, 1.05, 1, -0.05); X.A.scroll(312, 226, 0.8, 0, 0.1); X.A.scroll(328, 226, 0.8, 0, -0.1); X.A.scroll(320, 216, 0.8, 0); }); if (a > 0.1) { X.coins(226, 228, 7, 1, 30, 7); poly([[208, 232], [204, 218], [212, 208], [222, 208], [228, 218], [226, 232]], '#a8743f'); limb([[210, 210], [224, 210]], '#6b4530', 3); } void B; });
    },
    walk({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 5), t = Math.sin(now * 5) * 4, x = p.x; X.desert(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(-300, 250, 236, 26, now, { k: 1.5, seed: 14, face: 1, spread: 8, arms: 0.35 })); lens(v, 1, () => { X.jesus(x + 56, 254, now, { lean: st ? 0.16 : 0.05 }); person('peter', x, 254, { step: st, h1: [26, -72] }); person('john', x - 38, 250, { step: st && st + 1 }); person('brother', x - 78, 256, { step: st && st + 2, h1: [24, -108 + t] }); person('woman2', x - 116, 252, { step: st && st + 3, h1: [30, -80 - t] }); person('blind', x + 108, 256, { step: st && st + 1, face: st ? 1 : -1, h1: [30, -88 + t] }); person('fatherb', x - 152, 256, { step: st && st + 4 }); });
    },
    /** 贵族临走：十个仆人排成一排，一人一锭 */
    give({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.1, 1), nx = lerp(20, 262, u); sky('dawn', v, now, { sun: [60, 130, 18] }); lens(v, 1, () => { box(-1500, 96, 3400, 146, '#d2b48c'); box(-1500, 86, 3400, 12, '#a88660'); for (let n = -10; n < 20; n++) { const x = n * 90 + 30; g.beginPath(); g.moveTo(x - 24, 240); g.lineTo(x - 24, 150); g.arc(x, 150, 24, Math.PI, 0); g.lineTo(x + 24, 240); g.closePath(); g.fillStyle = '#8a6452'; g.fill(); } flat(238, '#c9a880'); const W = ['s1', 's2', 'hired', 'hired2', 'page9', 's3', 'servant', 'bearer1', 'bearer2', 'bearer4']; W.forEach((w, i) => { const x = 40 + i * 33, got = nx > x - 22; person(w === 'page9' ? 'jamesalph' : w, x, 246, { face: x > nx + 20 ? -1 : 1, nod: got ? 0.24 : 0.04, h1: got ? [20, -50] : undefined }); if (got) mina(x + (x > nx + 20 ? -20 : 20), 193, 0.6); }); person('noble', nx - 8, 262, { step: p.u < 0.97 ? now * 4 : null, h1: [34, -62], k: 1.04 }); mina(nx + 27, 196, 0.7); S.camel(410, 256, 1.1, now, { load: 1 }); });
    },
    /** 主人的骆驼走远了，使者在后面追 */
    chase({ now, p }) {
      const v = cam(p, now), u = p.u; sky('day', v, now, { sun: [330, 30, 17], hills: ['#c2a58c', '#b08f6c'] }); lens(v, 0.6, () => { flat(200, '#c9ab7a'); box(-300, 150, 260, 56, '#d8bd92'); for (let n = 0; n < 7; n++) box(-300 + n * 38, 142, 24, 9, '#d8bd92'); }); lens(v, 1, () => { flat(228, '#d3b686'); box(-1600, 236, 3600, 40, '#e0c898'); const x = lerp(250, 312, u); S.camel(x, 240, 0.8, now, { go: 1, load: 1 }); person('noble', x, 192, { k: 0.72, sit: 1, seat: 10 }); S.camel(x + 80, 238, 0.74, now + 1, { go: 1, load: 1 }); for (const [w, d] of [['envoy', 0], ['envoy2', -44], ['owner', -86]]) person(w, lerp(40, 150, u) + d, 260, { step: now * 8 + d, lean: 0.18, h1: [30, -96 + Math.sin(now * 5 + d) * 5] }); S.dust(262, now, 0.2); });
    },
    throne({ now, p, B }) {
      const v = cam(p, now), who = Math.round(p.who), st = going(p, B, 'x', now, who === 2 ? 3 : 4.6), m = p.mad; hall(v, now); lens(v, 1, () => { person('king', 344, 222, { face: -1, sit: 1, seat: 30, lean: 0.1 * m, nod: 0.05 + 0.08 * m, h1: m > 0.4 ? [40, -76 + Math.sin(now * 5) * 2] : who < 2 && p.pour > 0.4 ? [34, -58] : [20, -46] }); for (const [w, x] of [['envoy2', 410], ['scribe', 440]]) person(w, x, 224, { face: -1 });
        if (who === 0) { person('s2', 62 - 30 * p.pour, 256, {}); person('s3', 26 - 30 * p.pour, 256, { nod: 0.2 }); } else { person('s1', who === 2 ? 66 : 98, 256, { nod: 0.02, h1: p.take > 0.5 && who === 2 ? [18, -56] : undefined }); if (who === 2) person('s2', 28, 256, {}); else person('s3', 40, 256, { nod: 0.3 }); }
        if (who === 0 || who === 1) { box(196, 218, 62, 7, '#9a6a44', 2); for (const x of [202, 248]) box(x, 224, 5, 38, '#6b4636'); if (p.pour > 0.3) minas(228, 215, who ? 6 : 11); person(who ? 's2' : 's1', who ? 166 : p.x, 260, { step: who ? null : st, h1: p.pour > 0.2 ? [38, -58] : [20, -46], h2: [32, -54], nod: 0.06 }); if (p.pour > 0.2) put((who ? 166 : p.x) + 44, 204, 1, () => { poly([[-12, -8], [2, -12], [10, -2], [4, 6], [-10, 4]], '#a8743f'); }); }
        else { const tk = ramp(p.take, 0.2, 0.8); person('s3', p.x, 260, { step: st, nod: 0.24 + 0.1 * p.open, lean: 0.06, h1: [28, -52], h2: [22, -48] }); const hx = p.x + 27, hy = 207; if (p.open < 0.3) { poly([[hx - 12, hy], [hx - 9, hy - 9], [hx + 10, hy - 9], [hx + 13, hy]], '#efe6d2'); limb([[hx - 10, hy - 4], [hx + 11, hy - 4]], '#b8a98a', 1.2); } else { poly([[hx - 18, hy - 2], [hx - 4, hy - 8], [hx + 18, hy - 4], [hx + 14, hy + 9], [hx + 4, hy + 4], [hx - 4, hy + 11], [hx - 14, hy + 5]], '#efe6d2'); limb([[hx - 14, hy], [hx - 12, hy + 5]], '#b8a98a', 1.2); if (p.take < 0.5) { glow(hx, hy - 5, 26, 0.6, '236,244,250'); mina(hx, hy - 5, 0.85); } } if (tk > 0.02) { const ux = lerp(236, 116, tk); person('envoy', ux, 270, { face: -1, step: tk < 0.97 ? now * 4 : null, h1: [28, -58] }); mina(ux - 28, 210, 0.75); } } });
      X.dim(0.44 * p.dim, '22,10,30');
    },
    /** 夜里：那个仆人又爬起来看手巾里的银子 */
    peek({ now, p }) {
      const v = cam(p, now); S.wash(['#2a2648', '#453c60']); lens(v, 1, () => { box(-1500, 206, 3400, 60, '#352f52'); flat(240, '#3a3354'); box(262, 70, 58, 58, '#1c1a38', 2); box(268, 76, 46, 46, '#4a5596'); oval(300, 92, 7, 7, '#f1ecd8'); limb([[291, 76], [291, 122]], '#1c1a38', 3); X.couch(300, 256, 120, 'night', '#5f5688'); poly([[150, 252], [214, 252], [214, 262], [150, 262]], '#2a2440'); oil(238, 254, 1, now, 1); X.kneel('s3', 134, 256, { nod: 0.42, lean: 0.3, h1: [40, -22], h2: [34, -18], rim: 0.35, rimC: '255,206,130' }); poly([[158, 236], [176, 228], [200, 232], [206, 242], [186, 248], [164, 246]], '#efe6d2'); glow(182, 234, 34, 0.7, '236,244,250'); mina(182, 235, 0.95); void p; });
    },
    /** 往橄榄山上走 */
    climb({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.4), s = p.send; sky('day', v, now, { sun: [330, 24, 17], hills: ['#b0ab84', '#a09c70'] }); lens(v, 0.7, () => { poly([[-1500, 900], [-1500, 210], [80, 200], [300, 150], [520, 120], [1900, 110], [1900, 900]], '#a8a468'); for (const [x, y] of [[330, 152], [380, 142], [426, 134]]) house(x, y, 0.7); for (const [x, y] of [[180, 190], [250, 172], [470, 128]]) X.olive(x, y, 0.55, now); }); const y = (x) => 262 - Math.max(0, x - 60) * 0.1; lens(v, 1, () => { poly([[-1500, 1000], [-1500, 246], [60, 246], [460, 206], [1900, 190], [1900, 1000]], '#d3bd88'); for (let n = 0; n < 30; n++) { const x = -300 + RN[n] * 900; oval(x, y(x) + 6 + RN[n + 30] * 40, 6, 2, '#b89d68'); } X.olive(60, 246, 1, now); const x = p.x; X.jesus(x, y(x), now, { lean: st ? 0.18 : -0.04 }); for (const [w, u] of [['peter', -56], ['levi', -92], ['thomas', -126], ['andrew', -160]]) person(w, x + u, y(x + u), { step: st && st + u }); const a = lerp(-198, 50, ramp(s, 0, 0.7)), b = lerp(-232, 86, ramp(s, 0, 0.7)); if (s > 0.02) { person('philipg', x + b, y(x + b), { face: s > 0.6 ? -1 : 1, step: s < 0.7 ? now * 6 : null, nod: 0.05 }); person('john', x + a, y(x + a), { face: s > 0.6 ? -1 : 1, step: s < 0.7 ? now * 6 : null, h1: s > 0.7 ? [16, -56] : undefined }); } });
    },
    colt({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 5), u = p.untie, o = p.own; sky('day', v, now, { sun: [60, 28, 16], hills: ['#b0ab84', '#a09c70'] }); lens(v, 0.8, () => { for (const [x, k] of [[-60, 1.2], [40, 1], [130, 1.3]]) house(x, 226, k); X.olive(200, 226, 0.8, now); }); lens(v, 1, () => { flat(230, '#cdb27c'); block(300, 246, 170, 140, { seed: 6 }); box(322, 166, 46, 80, '#4a352c', 2); box(268, 172, 6, 80, '#6b4a32'); S.donkey(232, 256, 1.1, now, { c: '#8f827c' }); g.beginPath(); g.moveTo(266, 204); if (u < 0.5) g.quadraticCurveTo(272, 226, 271, 206); else g.quadraticCurveTo(230, 236, p.x + 30, 212); g.strokeStyle = '#d9c08a'; g.lineWidth = 2.4; g.stroke(); person('john', p.x, 262, { step: st, lean: 0.12 * u, h1: u > 0.3 ? [32, -50] : undefined, nod: 0.05 }); person('philipg', p.x - 44, 258, { step: st && st + 1, h1: p.ok > 0.1 ? [28, -64] : undefined }); if (o > 0.05) { const x = lerp(346, 312, ramp(o, 0.2, 0.9)); person('owner', x, 256, { face: -1, step: o < 0.95 ? now * 5 : null, h1: p.ok > 0.5 ? [16, -44] : [34, -84 + Math.sin(now * 5) * 3], nod: p.ok > 0.5 ? 0.14 : 0 }); person('mum', x + 46, 252, { face: -1 }); } });
    },
    /** 橄榄山的坡：驴驹走在衣服上 */
    ride({ now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 0.6 ? 1 : 0, l = p.lay, s = p.sing; sky('day', v, now, { sun: [60, 24, 17], hills: ['#b0ab84', '#a09c70'] }); lens(v, 0.8, () => { flat(204, '#a8a468'); for (const [x, k] of [[-120, 0.9], [20, 0.8], [190, 0.9], [350, 0.8], [520, 0.9]]) X.olive(x, 214, k, now); if (s > 0.05) crowd(-240, 460, 226, 26, now, { k: 1.45, seed: 17, spread: 6, arms: 0.7 * s }); }); lens(v, 1, () => { flat(228, '#b9b070'); box(-1600, 238, 3600, 42, '#dcc294'); for (let n = 0; n < 12; n++) { const q = ramp(l, 0.04 + n * 0.06, 0.22 + n * 0.06); if (n < 2 || q > 0.02) X.cloak(90 + n * 46, 262 + (n % 3) * 6 - (1 - q) * 30 * (n < 2 ? 0 : 1), 0.76, CLO[n % 8], DK[n % 8]); } rock(296, 278, 0.5); rock(250, 280, 0.34); rock(212, 279, 0.42);
        const t = Math.sin(now * 5) * 4, up = (i) => (s > 0.4 ? [18, -114 + t * (i % 2 ? 1 : -1)] : undefined); person('andrew', p.x - 96, 250, { step: go ? now * 5 : null, h1: up(0), h2: s > 0.4 ? [2, -114 - t] : undefined }); person('levi', p.x - 134, 252, { step: go ? now * 5 + 1 : null, h1: up(1) }); if (p.ph < 0.5) { [['hired', 316, 0], ['woman', 354, 1], ['brother', 392, 2]].forEach(([w, x, i]) => person(w, x, 247, { face: -1, lean: s < 0.4 && l > 0.05 && l < 0.97 ? 0.5 : 0, h1: s > 0.4 ? up(i) : l < 0.97 && l > 0.05 ? [38, -28 + Math.sin(now * 3 + i) * 8] : undefined })); } else { person('pharisee', 330, 250, { face: -1, h1: [38, -74 + t * 0.5] }); person('scribe', 368, 248, { face: -1, h1: [14, -50] }); person('scribe2', 402, 250, { face: -1 }); }
        mount(p.x, 264, now, go); person('john', p.x + 74, 258, { step: go ? now * 5 : null, h1: [-14, -52] }); });
    },
    /** 转过弯，城在眼前 */
    view({ now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 0.6 ? 1 : 0, w = p.weep, j = p.joy, t = Math.sin(now * 5) * 4; sky('noon', v, now, { sun: [60, 14, 16], hills: ['#c9b08c', '#b89c74'], y: 170 }); lens(v, 0.55, () => { flat(182, '#b5a872'); poly([[120, 214], [150, 158], [520, 150], [640, 214]], '#cdb68a'); box(140, 168, 460, 40, '#efe2c6'); for (let n = 0; n < 20; n++) box(140 + n * 23, 160, 14, 9, '#efe2c6'); for (let n = 0; n < 12; n++) block(330 + n * 24, 166, 21, 14 + RN[n + 5] * 18, { c: '#f0ddb8', seed: n, dome: n % 4 === 1 }); holy(250, 168, 0.72, 'day'); glow(250, 110, 90, 0.5, '255,236,170'); box(420, 178, 18, 30, '#6b5648', 8); }); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 236], [160, 240], [250, 254], [330, 290], [420, 1000]], '#a89f62'); poly([[-1500, 262], [150, 258], [236, 270], [-1500, 286]], '#dcc294'); for (let n = 0; n < 4; n++) X.cloak(20 + n * 40, 268, 0.7, CLO[n + 2], DK[n + 2]);
        const up = (i) => (j > 0.5 ? [18, -114 + t * (i % 2 ? 1 : -1)] : [16, -40]); [['levi', -140, 252], ['woman2', -102, 256], ['andrew', -64, 250]].forEach(([n, u, y], i) => person(n, p.x + u, y, { step: go ? now * 5 + i : null, h1: up(i), h2: j > 0.5 ? [2, -112 - t] : undefined, nod: 0.3 * (1 - j) })); if (j < 0.6) put(p.x - 46, 214, 0.4, () => X.cloak(0, 0, 1, '#d9a03f', '#ad7d2c'), 1.5);
        mount(p.x, 264, now, go, 1, w); if (w > 0.3) for (let n = 0; n < 5; n++) { const q = wrap1(now * 0.28 + n / 5); oval(p.x + 12 + (n % 3) * 5, 176 + q * q * 62, 1.9, 3, `rgba(255,244,214,${0.95 * Math.sin(Math.PI * q)})`); } person('john', p.x + 76, 258, { step: go ? now * 5 : null, h1: [-14, -52], face: 1, nod: 0.2 * (1 - j) }); });
    },
    /** 他说的那一天：土垒围起来，石头落下来；没有人 */
    siege({ now, p }) {
      const v = cam(p, now), u = p.u, f = p.fall; sky('dusk', v, now, { sun: null, hills: ['#6f4a60', '#573a50'] }); X.dim(0.3, '24,12,34'); lens(v, 1, () => { flat(214, '#7a5a54'); const COL = ['#c9ad94', '#b89a84', '#d8bfa4']; let i = 0; for (let r = 0; r < 6; r++) for (let n = 0; n < 15; n++) { i++; const q = ramp(f, 0.04 + RN[i] * 0.5, 0.4 + RN[i] * 0.6), x = 92 + n * 15 + (r % 2) * 6, y = 226 - r * 13; put(lerp(x, x + (RN[i + 90] - 0.5) * 130, q), lerp(y, 236 + RN[i + 180] * 24, q * q), 1, () => box(-7, -12, 14, 11.5, COL[i % 3], 1), q * (RN[i + 40] - 0.5) * 5); } if (f < 0.4) { const a = 1 - f * 2.5; fade(a, () => holy(200, 152, 0.6, 'dusk')); }
        const h = 34 * u; for (const [a, b, d] of [[-160, 74, 1], [326, 560, -1]]) { poly([[a, 262], [a + 20, 250 - h], [b - 20, 250 - h], [b, 262]], '#5a3f40'); for (let n = 0; n < 12; n++) limb([[a + 24 + n * 17, 250 - h], [a + 24 + n * 17, 236 - h]], '#3f2a30', 3.4); void d; } poly([[-300, 300], [-280, 268 - h * 0.3], [680, 268 - h * 0.3], [700, 300]], '#4a3338'); for (let n = 0; n < 40; n++) limb([[-260 + n * 23, 268 - h * 0.3], [-260 + n * 23, 256 - h * 0.3]], '#33222a', 3.2); if (f < 0.5) for (const [x, k] of [[-40, 1], [30, 1], [360, 1], [430, 1]]) { S.banner(x, 236 - h, 34 * k, '#8c2f3a', now); } if (f > 0.05) for (let n = 0; n < 8; n++) oval(70 + n * 38, 240 - RN[n] * 26 * f, 44, 14, `rgba(190,160,150,${0.2 * Math.sin(Math.PI * Math.min(1, f * 0.9))})`); });
    },
    /** 城里照常：炊烟，城墙上的人往外听 */
    wall({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 24, 17], hills: ['#b0ab84', '#a09c70'], y: 150 }); lens(v, 0.6, () => { poly([[-1500, 900], [-1500, 190], [40, 180], [150, 132], [300, 126], [420, 170], [1900, 186], [1900, 900]], '#a8a468'); limb([[210, 130], [230, 148], [190, 164], [214, 184]], '#e0c898', 6); crowd(190, 236, 146, 14, now, { k: 0.5, seed: 4, spread: 20, arms: 0.6 }); glow(212, 148, 24, 1, '255,240,190'); for (const x of [90, 330, 380]) X.olive(x, 176, 0.4, now); }); lens(v, 1, () => { for (let n = -5; n < 11; n++) { const x = -20 + n * 74; block(x, 300, 66, 62 + RN[n + 6] * 26, { seed: n + 6, dome: n % 3 === 0 }); if (n % 2 === 0) for (let m = 0; m < 5; m++) { const q = wrap1(now * 0.1 + m / 5 + n * 0.13); oval(x + 40 + Math.sin(q * 5 + n) * 8 * q, 226 - q * 90, 4 + q * 10, 5 + q * 7, `rgba(250,246,238,${0.42 * (1 - q)})`); } } box(-1500, 214, 3400, 28, '#d8c49c'); limb([[-1500, 215], [1900, 215]], '#efe2c6', 3); for (let n = -22; n < 32; n++) box(n * 44, 200, 26, 16, '#e3d2ac'); person('tguard', 130, 216, { h1: [26, -88] }); limb([[106, 216], [106, 104]], '#7a5030', 3.4); person('tguard', 268, 216, { face: -1, k: 0.98 }); });
    },
    court({ now, p, B }) {
      const v = cam(p, now), js = going(p, B, 'jx', now, 5), o = p.out, q = p.pray; X.court(v, now, { time: 'day', stalls: 1, tipped: p.tip, crowd: q > 0.02 ? 3 : 16 }); lens(v, 1, () => { if (o < 0.98) { const d = o * 260, st = o > 0.02 ? now * 8 : null; person('taxman', 96 - d, 246, { face: o > 0.02 ? -1 : 1, step: st, h1: o > 0.02 ? [30, -88] : [32, -50] }); person('nabal', 300 + d, 246, { face: o > 0.02 ? 1 : -1, step: st, lean: o > 0.02 ? 0.2 : 0, h1: [28, -60] }); person('herodian', 372 + d, 248, { face: o > 0.02 ? 1 : -1, step: st }); person('woman2', 134 - d, 252, { face: -1, step: st, h1: [20, -58] }); person('captain', -40 - d, 250, { step: st, face: o > 0.02 ? -1 : 1, h1: [26, -72 + Math.sin(now * 4) * 4] }); }
        X.jesus(p.jx, 254, now, { lean: js ? 0.22 : 0, bright: 1.12 + 0.2 * Math.sin(Math.PI * p.tip) }); if (q > 0.02) { X.kneel('widowp', 300, 256, { face: -1, nod: 0.3 }); X.kneel('blind', 348, 258, { face: -1, nod: 0.25 }); person('mum', 392, 254, { face: -1, nod: 0.3 }); } });
    },
    teach({ now, p }) {
      const v = cam(p, now); X.court(v, now, { time: 'dawn', crowd: 0 }); lens(v, 0.88, () => crowd(20, 420, 234, 22, now, { k: 1.4, seed: 23, spread: 6, sit: 1 })); lens(v, 1, () => { X.jesus(204, 248, now, { bright: 1.1 }); for (const [w, x, f] of [['man2', 60, 1], ['woman2', 98, 1], ['fatherb', 136, 1], ['woman', 274, -1], ['elder', 316, -1], ['brother', 356, -1]]) person(w, x, 262, { face: f, sit: 1, seat: 10, legs: 'cross', h1: [18, -22], nod: -0.06, ...(Math.abs(x - 204) < 90 ? RIM : {}) }); person('child', 164, 268, { k: 0.62, sit: 1, seat: 10, legs: 'cross' }); person('mum', 20, 254, { h1: [20, -56] }); loaf(118, 268, 0.7); loaf(296, 268, 0.7); void p; });
    },
    /** 廊子的阴影里 */
    porch({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 2) * 3; X.court(v, now, { time: 'day', crowd: 0 }); lens(v, 0.8, () => { glow(262, 200, 70, 0.9, '255,232,160'); X.jesus(262, 226, now, { h: 62 }); crowd(180, 350, 230, 22, now, { k: 1.15, seed: 23, spread: 6, sit: 1 }); }); lens(v, 1, () => { box(-1500, -200, 3400, 240, '#5f4f5a'); box(-1500, 34, 3400, 14, '#8a7680'); poly([[-1500, 246], [1900, 246], [1900, 1000], [-1500, 1000]], '#7f6c72'); for (const x of [-150, 40, 356, 540]) pillar(x, 250, 208, 34, '#8f7d84'); person('highpriest', 118, 258, { face: u > 0.5 ? 1 : 1, h1: [24, -60 + t] }); person('scribe', 166, 260, { face: -1, nod: 0.12, h1: [20, -58 - t] }); person('nicodemus', 84, 262, { nod: 0.14 }); person('scribe2', lerp(210, 232, u), 258, { face: u > 0.4 ? 1 : -1, step: u > 0.05 && u < 0.95 ? now * 4 : null, h1: u > 0.5 ? [28, -66] : undefined }); person('chiefm', 300, 260, { face: -1, nod: 0.05, h1: [16, -50] }); });
      X.dim(0.08, '20,14,40');
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
