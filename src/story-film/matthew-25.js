// 《马太福音》第 25 章，「讲成故事」的写法：橄榄山上，天黑下来，耶稣讲了三件事：关上的门、压着银子的石头、一堵有人缩着的墙。
// 耶稣和那位王只画光。橄榄山、路、光在 gospel-stage.js；比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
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
  mount: { ...C0, dark: 0, up: 0, br: 1 }, far: { ...C0, u: 0 }, girls: { ...C0, x: -40, walk: 1, sit: 0, wake: 0, fool: 1, near: 0, beg: 0, look: 0 }, shops: { ...C0, u: 0 }, wed: { ...C0, u: 0, open: 1, me: -80, knock: 0 },
  give: { ...C0, u: 0 }, leave: { ...C0, u: 0 }, trade: { ...C0, u: 0 }, hug: { ...C0, sh: -60 }, dig: { ...C0, u: 0, day: 0 }, acct: { ...C0, a: -90, b: -130, c: -170, pile: 0, put: 0, take: 0, down: 0, cross: 0 }, outer: { ...C0, u: 0 },
  throne: { ...C0, part: 0, br: 0.2 }, flock: { ...C0, u: 0 }, right: { ...C0, ask: 0, warm: 0 }, left: { ...C0, ask: 0 }, door: { ...C0, u: 0 }, bed: { ...C0, u: 0 }, wall: { ...C0, soup: 0, pass: 0 }, bars: { ...C0, u: 0 }, part: { ...C0, u: 0 }, city: { ...C0, u: 0 },
}, [
  ['橄榄山上，天快黑了', 'mount', 8, { cx: 200, cy: 140, z: 0.9 }],
  ['耶稣没有说日子', 'mount', 6, { cx: 236, cy: 166, z: 1.6, br: 1.15 }],
  ['有「十个少女」', 'girls', 7, { x: 0, cx: 190, cy: 160, z: 0.95 }],
  ['远远看过去，十盏灯', 'far', 6, { u: 1, cx: 200, cy: 146, z: 1.15 }],
  ['旁边叮当响', 'girls', 6, { x: 24, cx: 222, cy: 186, z: 2.4 }],
  ['带那个做什么？她想', 'girls', 6, { walk: 0, look: 1, cx: 214, cy: 164, z: 1.7 }],
  ['一会儿过去了，又一会儿', 'girls', 7, { look: 0, cx: 330, cy: 130, z: 0.92 }],
  ['她们一个靠着一个坐下来', 'girls', 8, { sit: 1, fool: 0.45, cx: 200, cy: 184, z: 1.35 }],
  ['半夜里，有人在路那头喊', 'girls', 6, { near: 1, fool: 0.2, cx: 300, cy: 146, z: 0.95 }],
  ['少女一下子坐起来', 'girls', 6, { wake: 1, cx: 190, cy: 208, z: 2.6 }],
  ['把你们的油分一点给我们吧', 'girls', 6, { sit: 0, beg: 1, cx: 214, cy: 170, z: 2 }],
  ['同伴看看自己的瓶子', 'girls', 7, { beg: 0.6, look: 1, cx: 200, cy: 164, z: 1.15 }],
  ['半夜，谁还在卖油', 'shops', 7, { u: 1, cx: 220, cy: 156, z: 1.05 }],
  ['就在这时候，新郎到了', 'wed', 8, { u: 1, cx: 220, cy: 146, z: 0.95 }],
  ['她跑回来的时候', 'wed', 7, { me: 196, open: 0, cx: 226, cy: 168, z: 1.3 }, { u: 1, open: 0 }],
  ['「主啊，主啊，给我们开门！」', 'wed', 5, { knock: 1, cx: 222, cy: 168, z: 2.1 }],
  ['唱歌的声音停了一下', 'wed', 6, { knock: 0, cx: 254, cy: 214, z: 2.8 }],
  ['耶稣的故事就停在这扇门外面', 'mount', 7, { dark: 0.5, cx: 180, cy: 164, z: 1.45, br: 1 }],
  ['有个主人要出远门', 'give', 6, { cx: 210, cy: 154, z: 1 }],
  ['一个领了五他连得', 'give', 8, { u: 1, cx: 190, cy: 172, z: 1.5 }],
  ['主人骑上驴走了', 'leave', 6, { u: 1, cx: 230, cy: 156, z: 1.1 }],
  ['领了五份的那个', 'trade', 8, { u: 1, cx: 200, cy: 160, z: 1.1 }],
  ['第三个仆人把自己那一袋', 'hug', 6, { cx: 196, cy: 172, z: 1.9 }],
  ['要是赔了呢', 'hug', 7, { sh: 420, cx: 230, cy: 150, z: 1.3 }],
  ['夜里，他扛着锄头出去', 'dig', 8, { u: 0.6, cx: 200, cy: 180, z: 1.5 }],
  ['他把土踩平，又推过', 'dig', 8, { u: 1, cx: 216, cy: 196, z: 1.9 }],
  ['主人回来了，把三个仆人', 'acct', 6, { a: 130, b: 74, c: 16, cx: 190, cy: 154, z: 1 }],
  ['头一个走上来', 'acct', 7, { a: 206, pile: 1, cx: 236, cy: 176, z: 1.55 }],
  ['「好，你这又好又忠心', 'acct', 6, { cx: 290, cy: 156, z: 1.9 }],
  ['第二个赚得少', 'acct', 6, { a: 420, b: 206, pile: 2, cx: 220, cy: 162, z: 1.2 }],
  ['轮到第三个了', 'acct', 6, { b: 440, c: 110, cx: 116, cy: 184, z: 2.2 }],
  ['「主人，我知道你是个严厉的人', 'acct', 7, { c: 200, cx: 220, cy: 166, z: 1.6 }],
  ['他把袋子放在桌上', 'acct', 6, { put: 1, cx: 244, cy: 200, z: 2.8 }],
  ['「你这又坏又懒的仆人！」', 'acct', 7, { cross: 1, cx: 290, cy: 150, z: 1.8 }],
  ['仆人看着那袋银子', 'acct', 5, { down: 1, cross: 0.4, cx: 214, cy: 178, z: 2.4 }],
  ['主人叫人把这一份拿走', 'acct', 7, { take: 1, cx: 260, cy: 164, z: 1.2 }],
  ['这个仆人被扔到', 'outer', 7, { u: 1, cx: 190, cy: 160, z: 1.1 }],
  ['山谷那一边，城里的人家', 'mount', 7, { dark: 1, cx: 150, cy: 118, z: 1.1, br: 0.85 }],
  ['耶稣这才说到那一天', 'throne', 8, { br: 1.3, cx: 200, cy: 128, z: 0.92 }],
  ['好像牧人把绵羊和山羊分开', 'flock', 8, { u: 1, cx: 200, cy: 164, z: 1.15 }],
  ['王对右边的人说', 'throne', 7, { part: 1, cx: 150, cy: 158, z: 1.3 }],
  ['因为我饿了，你们给我吃', 'door', 7, { u: 1, cx: 212, cy: 168, z: 1.55 }],
  ['我没有衣服穿，你们给我穿', 'bed', 7, { u: 1, cx: 200, cy: 182, z: 1.6 }],
  ['右边的人不明白', 'right', 6, { cx: 190, cy: 156, z: 1.15 }],
  ['「主啊，我们什么时候看见你饿了就给你吃', 'right', 6, { ask: 1, cx: 204, cy: 150, z: 2 }],
  ['她只记得一件小事', 'wall', 9, { soup: 1, cx: 196, cy: 176, z: 1.6 }],
  ['也有人去过一趟监牢', 'bars', 6, { u: 1, cx: 210, cy: 150, z: 1.9 }],
  ['「我实在告诉你们，」王说', 'throne', 7, { cx: 190, cy: 140, z: 1.05, br: 1.5 }],
  ['老妇人站在那里', 'right', 6, { ask: 0.3, warm: 1, cx: 212, cy: 142, z: 2.6 }],
  ['王又转向左边', 'throne', 7, { cx: 262, cy: 160, z: 1.35, br: 1.1 }],
  ['左边的人也吃了一惊', 'left', 7, { ask: 1, cx: 200, cy: 154, z: 1.45 }],
  ['两边的人，问的是同一句话', 'throne', 6, { cx: 200, cy: 150, z: 0.86, br: 1.2 }],
  ['那年冬天，从那堵墙边', 'wall', 8, { soup: 0, pass: 1, cx: 190, cy: 160, z: 1.05 }, { soup: 0 }],
  ['这些事你们既然没有做在', 'wall', 6, { cx: 206, cy: 210, z: 2.6 }],
  ['两边的人往两个方向走了', 'part', 8, { u: 1, cx: 200, cy: 150, z: 0.95 }],
  ['耶稣讲完了', 'mount', 7, { cx: 236, cy: 160, z: 1.7, br: 1 }],
  ['门徒站起来，拍掉', 'mount', 5, { up: 1, cx: 170, cy: 140, z: 0.95 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const GIRL = { ...FOLK.woman, wrap: undefined };
const MORE = {
  g0: robe(GIRL, '#c9704a', '#a35434', { sash: '#f4dca0' }), g1: robe(GIRL, '#4f8f9a', '#3a6f78', { sash: '#f0d9a0', skin: '#a26a44' }), g2: robe(GIRL, '#8f6fa8', '#6f5486', { sash: '#e9c27a' }), g3: robe(GIRL, '#d9a24a', '#b07f33', { sash: '#8a4a3a', skin: '#96603c' }), g4: robe(GIRL, '#7f9f6a', '#617f4e', { sash: '#f0d9a0' }), g5: robe(GIRL, '#c25a74', '#9a4259', { sash: '#f4cf7d' }),
  groom: robe(FOLK.isaac, '#f3ead2', '#d2c4a0', { sash: '#c2413c', turban: '#f0c46a', edge: '#f4cf7d' }),
  lord: robe(FOLK.boaz, '#5f4a8a', '#48376b', { sash: '#f0b451', edge: '#f4cf7d', wrap: undefined, turban: '#f0e2c0', beard: '#5a4a40' }),
  s1: robe(FOLK.brother, '#c08a3f', '#986a2c', { gown: 0, sash: '#5a3a2a' }), s2: robe(FOLK.brother2, '#4f8a7a', '#3b6b5e', { gown: 0, sash: '#f0d9a0' }), s3: robe(FOLK.servant, '#8f9ab0', '#6d778c', { gown: 0, sash: '#6b4a30', beard: '#3a2a22', hair: '#3a2a22' }),
  granny: robe(FOLK.woman, '#7f6a8f', '#625070', { wrap: '#d9cfe0', band: '#625070', hair: '#cfc6ba', sash: '#c9bfa8', skin: '#a8714a' }), tramp: robe(FOLK.man, '#8a7a64', '#6a5c4a', { hair: '#4a3a30', beard: '#4a3a30', sash: '#5a4636' }), haste: robe(FOLK.man, '#a8503f', '#83392c', { sash: '#f0b451', turban: '#e0c07a' }), haste2: robe(FOLK.man2, '#4f6f9f', '#3a547c', { wrap: '#d8dfea', band: '#3a547c' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, oil, jar } = S, { tone, mix } = X, { crowd, little, block, loaf } = X.A;
  const wrap1 = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  /** 一袋银子，底边中点 */
  const bag = (x, y, k = 1, mud = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-6, -23); g.quadraticCurveTo(-21, -10, -14, 0); g.lineTo(14, 0); g.quadraticCurveTo(21, -10, 6, -23); g.closePath(); g.fillStyle = '#c09a62'; g.fill(); poly([[5, -21], [16, -8], [14, 0], [4, 0]], '#9c7a48'); poly([[-6, -23], [6, -23], [10, -31], [-9, -30]], '#d3b27c'); limb([[-7, -23], [7, -23]], '#7a4a2a', 2.6); if (mud) { for (const [u, w, r] of [[-9, -4, 5], [3, -2, 6], [10, -9, 3.6], [-3, -14, 3]]) oval(u, w, r, r * 0.7, '#5f4530'); } });
  const flask = (x, y, k = 1) => put(x, y, k, () => { oval(0, -7, 6.4, 7.4, '#b8683c'); box(-2.4, -18, 4.8, 7, '#a85c34', 1); limb([[-4, -18], [4, -18]], '#f0d9a0', 2); oval(-2, -8, 2, 3, '#e9b478'); });

  /** 橄榄山坡，对面是城。dark 0 傍晚 → 1 夜 */
  const mount = ({ now, p, B }) => {
    const v = cam(p, now), d = p.dark, T = d > 0.4 ? 'night' : 'dusk'; sky(T, v, now, { sun: d > 0.4 ? [330, 22, 12] : [40, 128, 18], hills: d > 0.4 ? ['#262c5c', '#1f2450'] : ['#8a5a74', '#74496a'], y: 164 }); if (d < 0.4) X.dim(0.3 * d);
    lens(v, 0.34, () => { box(-1500, 160, 3400, 500, tone('#b99c74', T)); X.A.holy(96, 152, 0.8, T); box(-1500, 142, 3400, 22, tone('#d2b88c', T)); for (let n = -30; n < 44; n++) box(n * 40, 135, 23, 9, tone('#d2b88c', T)); for (let n = -9; n < 16; n++) block(n * 58, 150, 44, 18 + RN[n + 40] * 16, { time: T, lit: d > 0.7 ? (n % 3 ? 1 : 0.2) : 0.25, seed: n + 30 }); box(232, 140, 22, 26, d > 0.4 ? '#ffcb78' : '#5a3f40', 4); for (let n = 0; n < 16; n++) { const u = wrap1(n / 16 + now * 0.012); little(lerp(420, 243, u), 190 - u * 24, 0.42, tone(n % 2 ? '#c9b48a' : '#a86a7a', T), { face: -1 }); } });
    lens(v, 0.64, () => { poly([[-1500, 196], [-200, 190], [120, 206], [420, 188], [1900, 200], [1900, 1100], [-1500, 1100]], tone('#7f8450', T)); for (const [x, k] of [[-190, 0.8], [-60, 0.7], [420, 0.8], [560, 0.7]]) X.olive(x, 210, k, now, T); });
    lens(v, 1, () => {
      poly([[-1500, 236], [-100, 236], [150, 230], [330, 214], [600, 200], [1900, 180], [1900, 1300], [-1500, 1300]], tone('#a0a05a', T)); for (let n = 0; n < 70; n++) { const x = -500 + RN[n] * 1400, y = 246 + RN[n + 90] * 60; limb([[x, y], [x + Math.sin(now + n), y - 7]], tone(n % 2 ? '#7f8a48' : '#c0bd74', T), 1.8); } X.olive(372, 226, 1.5, now, T);
      const u = p.up, sit = { sit: 1 - u, seat: 10, legs: u > 0.5 ? 'front' : 'cross' }, w = u > 0.5 ? Math.sin(now * 7) * 3 : 0, rim = { rim: 0.5, rimC: LIGHT.rim };
      X.jesus(248, 246, now, { h: lerp(LIGHT.sit + 6, LIGHT.stand, u), bright: p.br }); person('andrew', 40, 254, { ...sit, breath: br(now, 1) }); person('james', 92, 246, { ...sit, breath: br(now, 2), ...rim }); person('peter', 146, 256, { ...sit, breath: br(now), ...rim, h1: u > 0.5 ? [10 + w, -36] : [22, -28], nod: u > 0.5 ? 0.35 : -0.05 }); person('judas', -10, 246, { ...sit, breath: br(now, 5), h1: u > 0.5 ? [8, -40 + w] : undefined }); person('john', 322, 250, { ...sit, face: -1, breath: br(now, 3), ...rim }); person('thomas', 372, 256, { ...sit, face: -1, breath: br(now, 4) });
    });
  };

  // ── 十个少女 ──
  const WHO = ['g2', 'g4', 'g3', 'g5', 'g0', 'g1', 'g3', 'g2', 'g4', 'g5'], FOOL = [1, 0, 1, 0, 1, 0, 1, 0, 0, 1]; // 4 号是没带油的主角，5 号是她带了瓶子的同伴
  const girls = ({ now, p, B }) => {
    const v = cam(p, now); X.road(v, now, { time: 'night' }); if (p.near > 0.02) lens(v, 0.86, () => { for (let n = 0; n < 7; n++) { const x = lerp(760, 440, p.near) + n * 22; little(x, 238 + (n % 2) * 4, 1.5, '#4a4668', { face: -1, arm: 1, skin: '#7a5444' }); if (n % 2 === 0) X.A.torch(x - 9, 196, 0.6, now, 1); } glow(lerp(760, 470, p.near), 200, 150, 0.5); });
    lens(v, 1, () => {
      const walk = p.walk > 0.5 ? now * 5.4 : null; for (let i = 0; i < 10; i++) {
        const me = i === 4, fr = i === 5, x = 14 + i * 38 + p.x + (i > 5 ? 8 : 0) - (p.beg > 0.01 && i < 4 ? 10 * p.beg : 0), y = 250 + (i % 2) * 6, f = p.sit > 0.5 ? (i % 2 ? -1 : 1) : p.beg > 0.4 ? (fr ? -1 : i > 5 ? (i % 2 ? -1 : 1) : 1) : fr && p.look > 0.5 ? -1 : 1, on = FOOL[i] ? p.fool : 1, s = p.sit * (me ? 1 : 1), awake = p.wake * (me ? 1 : 0.7), st = walk === null ? null : walk + i * 1.7;
        const lampUp = s < 0.5, bob = st === null ? 0 : Math.sin(st) * 1.4, lx = me && s > 0.5 && awake > 0.4 ? x + f * 26 : lampUp ? x + f * 25 : x + f * 30, ly = me && s > 0.5 && awake > 0.4 ? y - 38 : lampUp ? y - 55 + bob : y + 5;
        const giving = p.beg * (lampUp ? 1 : 0); person(WHO[i], x, y, { face: f, sit: s, seat: 9, legs: s > 0.5 ? 'cross' : 'front', step: st, nod: s > 0.5 ? lerp(0.62, -0.1, awake) : 0.05 + (fr && p.look > 0.5 && giving ? 0.35 : 0), lean: s > 0.5 ? lerp(0.24, 0, awake) : 0, breath: Math.sin(now * (s > 0.5 ? 0.8 : 1.3) + i) * 0.7, h1: s > 0.5 ? (me && awake > 0.4 ? [26, -34] : [16, -18]) : [25, -50 + bob], h2: me && giving > 0.2 ? [34, -62] : fr && giving > 0.2 ? [12, -46] : undefined });
        if (i === 5 || !FOOL[i]) { const k = fr ? 1 : 0.7; if (fr && giving > 0.2) flask(x + f * 13, y - 38, 1.05); else if (s < 0.5) { limb([[x + f * 8, y - 48], [x + f * 9, y - 40]], '#e9c27a', 1.6); flask(x + f * 9 + bob, y - 25, 0.95 * k); } }
        oil(lx, ly, fr || me ? 1 : 0.85, now, on);
      }
      if (p.sit > 0.5 && p.wake < 0.3) for (let n = 0; n < 6; n++) { const u = wrap1(now * 0.16 + n / 6); oval(-20 + n * 84 + Math.sin(now * 2 + n) * 14, 190 - u * 34, 1.7, 1.7, `rgba(214,240,150,${0.9 * Math.sin(Math.PI * u)})`); }
    });
  };
  /** 新人家的大门，夜里 */
  const wed = ({ now, p, B }) => {
    const v = cam(p, now), D = 262, o = p.open > 0.02 ? 1 - ramp(p.u, 0.82, 1) : 0; sky('night', v, now, { sun: [60, 24, 13] }); lens(v, 0.7, () => { flat(210, '#2b2f52'); for (let n = -7; n < 14; n++) block(n * 74, 220, 62, 60 + RN[n + 12] * 34, { time: 'night', seed: n + 9, lit: 0 }); });
    lens(v, 1, () => {
      flat(232, '#4a4666'); box(110, 34, 330, 204, '#7a6080'); box(100, 24, 350, 13, '#5c4766'); for (let n = 0; n < 34; n++) box(120 + RN[n] * 300, 48 + RN[n + 40] * 170, 22, 8, 'rgba(40,24,50,.16)', 2);
      for (const x of [150, 206, 326, 384]) { g.beginPath(); g.moveTo(x - 15, 96); g.lineTo(x - 15, 62); g.arc(x, 62, 15, Math.PI, 0); g.lineTo(x + 15, 96); g.closePath(); g.fillStyle = '#ffcf82'; g.fill(); glow(x, 74, 44, 0.45); const q = Math.sin(now * 2.6 + x) * 4; oval(x + q, 88, 5, 6, '#a5683c'); box(x + q - 6, 92, 12, 4, '#8f3f5a'); }
      for (let n = 0; n < 13; n++) { const x = 126 + n * 25, y = 108 + Math.sin((n / 12) * Math.PI * 3) ** 2 * 7; oval(x, y, 9, 5, '#5f8a5a'); oval(x + 6, y - 2, 4, 4, n % 2 ? '#f0c9a0' : '#d9566a'); }
      box(D - 46, 122, 92, 116, '#4a3044', 3); box(D - 38, 130, 76, 108, '#ffce82'); if (o > 0.03) { glow(D, 188, 150, 0.6 * o); poly([[D - 36, 240], [D + 36, 240], [D + 86, 330], [D - 120, 330]], `rgba(255,206,130,${0.3 * o})`); }
      const walk = now * 6; if (p.open > 0.02) ['groom', 'g1', 'g5', 'g2', 'g4', 'g3'].forEach((w, i) => { const x = lerp(20 - i * 46, D + 14, cl(p.u * 1.42 - i * 0.07)); if (x > D + 8) return; person(w, x, 248, { step: walk + i, h1: i ? [24, -54] : [14, -48], k: i ? 1 : 1.05 }); if (i) oil(x + 24, 194, 0.85, now, 1); });
      const w = lerp(38, 6, o); for (const f of [-1, 1]) { const x0 = f < 0 ? D - 38 : D + 38 - w; box(x0, 130, w, 108, '#7f5638'); if (w > 20) { for (const y of [150, 218]) box(x0 + 3, y, w - 6, 5, '#4a3038'); oval(D + f * 7, 188, 3, 3, '#e9c27a'); } } if (o < 0.1) { box(D - 38, 234, 76, 4, '#ffdc98'); glow(D, 240, 70, 0.7); limb([[D, 132], [D, 236]], '#ffd890', 1.6); } box(D - 54, 238, 108, 8, '#5f5474', 1);
      if (p.me > -70) { const s = going(p, B, 'me', now, 9), k = p.knock; person('g0', p.me, 254, { step: s, lean: s ? 0.16 : 0.06, h1: k > 0.3 ? [36, -72 + Math.sin(now * 11) * 6] : [30, -66], h2: [12, -48], breath: br(now) * 1.6 }); oil(p.me + 10, 206, 0.75, now, 0.3); ['g3', 'g4', 'g5', 'g2'].forEach((w2, i) => person(w2, p.me - 52 - i * 36, 256 - (i % 2) * 5, { step: s && s + i, breath: br(now, i), h1: i === 0 && k > 0.3 ? [22, -76] : undefined })); }
    });
  };

  // ── 银子 ──
  const hallBack = (v, now, wall = '#b98f78', low = '#8f6a58') => { S.wash([wall, wall]); lens(v, 0.9, () => { box(-1500, 170, 3400, 90, low); limb([[-1500, 170], [1900, 170]], 'rgba(255,240,210,.4)', 2); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1800, 24 + RN[n + 40] * 130, 24, 3, 'rgba(70,40,30,.12)', 1); box(-1500, -200, 3400, 190, '#5f4032'); for (let n = -14; n < 24; n++) box(n * 62 - 20, -12, 18, 16, '#4a3028', 2); for (const x of [40, 150, -180, 560]) { box(x - 24, 58, 48, 62, '#6b4630', 2); box(x - 19, 63, 38, 52, '#a9d0d4'); limb([[x, 63], [x, 115]], '#6b4630', 3); } box(232, 74, 118, 5, '#6b4630'); for (let n = 0; n < 6; n++) jar(244 + n * 19, 74, 0.55 + (n % 2) * 0.12, n % 2 ? '#d9a35c' : '#b8683c'); }); lens(v, 1, () => { flat(236, '#a07a5c'); for (let n = -12; n < 22; n++) limb([[n * 70, 238], [(n * 70 - 200) * 1.5 + 200, 330]], 'rgba(70,40,30,.16)', 1.6); }); };
  const deskAt = (x, y, w = 130) => { box(x - w / 2 + 6, y - 24, 8, 26, '#5f3f2c'); box(x + w / 2 - 14, y - 24, 8, 26, '#5f3f2c'); box(x - w / 2, y - 32, w, 9, '#9a6a44', 3); limb([[x - w / 2 + 3, y - 31], [x + w / 2 - 3, y - 31]], '#d3a069', 2); };
  const acct = ({ now, p, B }) => {
    const v = cam(p, now); hallBack(v, now); lens(v, 1, () => {
      person('lord', 316, 246, { face: -1, k: 1.08, lean: 0.06 + 0.1 * p.cross, nod: 0.06, h1: p.cross > 0.5 ? [36, -62 + Math.sin(now * 5) * 3] : [20, -48], h2: [14, -44], breath: br(now) });
      deskAt(290, 262, 150); const P = Math.min(1, p.pile), Q = cl(p.pile - 1); for (let n = 0; n < 10; n++) if (n / 10 < P) bag(300 + (n % 5) * 14 - (n > 4 ? 0 : 0), 231 - (n > 4 ? 17 : 0) + (n % 2), 0.62); if (Q > 0.1) for (let n = 0; n < 4; n++) bag(376 + n * 17, 254, 0.8);
      const go = (who, key, i) => { if (p[key] < -80 || p[key] > 418) return; const st = going(p, B, key, now, 5), third = who === 's3', out = p[key] < 90 ? 0 : 1; person(who, p[key], 256, { step: st, breath: br(now, i), nod: third ? 0.12 + 0.35 * p.down : 0.08, lean: third && p.put < 0.5 ? 0.2 : 0.04, h1: third ? (p.put > 0.5 ? (p.down > 0.5 ? [8, -40] : [30, -48]) : [20, -44]) : st === null && p[key] > 180 ? [28, -56] : undefined, h2: third && p.put < 0.5 ? [18, -36] : undefined }); void out; };
      if (p.pile > 0.02 && p.pile < 0.98) for (let n = 0; n < 2; n++) { const x = lerp(-40, 250, p.pile) - n * 44; person('hired', x, 262, { step: now * 6 + n, h1: [22, -46], h2: [18, -40] }); bag(x + 20, 226, 0.9); }
      go('s1', 'a', 1); go('s2', 'b', 2); go('s3', 'c', 3); const t = p.take; if (p.c > -80) { if (p.put < 0.5) bag(p.c + 21, 224, 0.86, 1); else bag(lerp(256, 388, t), 231 - Math.sin(t * Math.PI) * 30, 0.86, 1); } if (t > 0.02) person('s1', 384, 258, { face: -1, h1: [20, -50], h2: [16, -44] });
    });
  };

  // ── 那一天 ──
  const goat = (x, y, k, now, f = 1) => { S.sheep(x, y, k, now, '#5f4638', f); put(x, y, k, () => { limb([[15, -24], [10, -33], [4, -35]], '#d8c79a', 2.4); limb([[18, -24], [15, -34], [9, -37]], '#d8c79a', 2.4); limb([[21, -16], [21, -10]], '#3a2a22', 2.4); }, 0, f); };
  const gold = (v, now, b = 1) => { S.wash(['#6a4a7a', '#d98f62', '#f6d58f'], -160, 210); lens(v, 0.2, () => { for (let n = 0; n < 8; n++) { const x = -260 + ((n * 150 + now * 4) % 1100); oval(x, 60 + RN[n] * 90, 90, 13, 'rgba(255,240,210,.34)'); } }); };
  const throne = ({ now, p }) => {
    const v = cam(p, now), q = p.part; gold(v, now); lens(v, 0.8, () => { glow(200, 60, 260, 0.7 * p.br, '255,244,210'); for (let n = 0; n < 8; n++) { const x = 200 + (n - 3.5) * 58, y = 136 - Math.abs(n - 3.5) * -9 - 34; X.light(x, y + Math.sin(now * 0.8 + n) * 2, now + n, { h: 58, a: 0.6 * cl(p.br), bright: 0.9, c: ['196,214,255', '214,228,255', '232,240,255', '246,249,255', '255,255,255'], w: 0.14 }); } });
    lens(v, 1, () => { flat(206, '#c9a06c'); for (let n = 0; n < 4; n++) { box(150 - n * 15, 168 + n * 11, 100 + n * 30, 13, ['#fbeecb', '#f1dfb4', '#e4cd9c', '#d6bb88'][n], 1); limb([[150 - n * 15, 169 + n * 11], [250 + n * 15, 169 + n * 11]], '#fffaf0', 1.6); } box(168, 92, 64, 78, '#f0c46a', 6); box(174, 98, 52, 72, '#e0a850', 4); X.jesus(200, 170, now, { h: 84, bright: p.br });
      crowd(lerp(-60, -210, q), lerp(200, 128, q), 214, 34, now, { k: 1.15, seed: 4, spread: 60, face: 1 }); crowd(lerp(200, 272, q), lerp(460, 610, q), 214, 34, now, { k: 1.15, seed: 17, spread: 60, face: -1 }); if (q > 0.05) { glow(40, 230, 170, 0.28 * q, '255,240,190'); box(262, 200, 1300, 120, `rgba(50,24,60,${0.28 * q})`); } });
  };
  const RIGHT = [['man2', 40, 1], ['child', 82, 1], ['woman2', 118, 1], ['brother', 262, 1], ['widowp', 300, 1], ['elder', 344, 1]], LEFT = [['herodian', 40, -1], ['woman', 92, -1], ['haste', 162, -1], ['rich', 214, -1], ['haste2', 266, -1], ['scribe2', 320, -1], ['elder', 366, -1]];
  const people = (v, now, side) => { gold(v, now); lens(v, 0.8, () => { flat(206, '#b98f62'); crowd(-300, 700, 212, 30, now, { k: 1.2, seed: 8, spread: 10, face: side }); }); lens(v, 1, () => { flat(236, '#c9a06c'); }); };
  /** 冬天，雨里的一堵墙 */
  const wall = ({ s, now, p }) => {
    const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#3f4654', '#363c4a'] }); lens(v, 1, () => {
      box(-1500, 74, 3400, 166, '#8a8088'); for (let n = 0; n < 80; n++) box(-900 + RN[n] * 2200, 84 + RN[n + 80] * 146, 32, 11, 'rgba(50,44,60,.18)', 2); box(-1500, 66, 3400, 10, '#6a6270'); flat(238, '#5f5a68'); for (const [x, w] of [[80, 60], [290, 74], [430, 50]]) oval(x, 268, w, 5, 'rgba(170,184,204,.35)');
      box(262, 116, 62, 124, '#4a3a40', 2); const o = p.soup; box(268, 122, 50, 118, mix('#6a4a3a', '#ffce82', o)); if (o > 0.05) { glow(293, 180, 120, 0.5 * o); box(306, 122, 12, 118, '#6a4a3a'); poly([[268, 240], [318, 240], [300, 310], [180, 310]], `rgba(255,206,130,${0.24 * o})`); } box(120, 104, 100, 7, '#6a6270', 1);
      person('tramp', 166, 250, { face: 1, sit: 1, seat: 9, legs: 'cross', nod: lerp(0.5, -0.1, o), lean: lerp(0.3, 0.05, o), h1: [lerp(14, 27, o), lerp(-22, -36, o)], h2: [lerp(18, 24, o), lerp(-26, -30, o)], breath: Math.sin(now * 9) * 0.5 }); poly([[136, 254], [140, 214], [158, 196], [170, 206], [160, 254]], '#6f6458');
      if (o > 0.03) { const x = lerp(292, 218, o); person('granny', x, 252, { face: -1, step: o < 0.97 ? now * 5 : null, lean: 0.24, nod: 0.12, h1: [24, -46], h2: [20, -42] }); const bx = x - 25; poly([[bx - 10, 199], [bx + 10, 199], [bx + 6, 208], [bx - 6, 208]], '#a85c34'); oval(bx, 199, 10, 2.6, '#e0a850'); for (let n = 0; n < 3; n++) { const u = wrap1(now * 0.5 + n / 3); oval(bx + Math.sin(now * 2 + n) * 3, 194 - u * 26, 3 + u * 3, 5, `rgba(255,252,244,${0.5 * (1 - u)})`); } }
      if (p.pass > 0.02) [['haste', 0, 1], ['haste2', 0.34, 1], ['woman', 0.62, 1]].forEach(([w, o2, f], i) => { const u = wrap1(now * 0.17 + o2), x = lerp(-150, 560, u), near = Math.exp(-(((x - 170) / 80) ** 2)); person(w, x, 270 + i * 3, { face: f, step: now * (7 + 3 * near), lean: 0.12 + 0.08 * near, nod: near > 0.4 ? 0.3 : 0.12, h1: [14, -58], h2: [10, -52] }); });
      S.rain(now, 0.34);
    });
  };

  return named(START, {
    mount, girls, wed, acct, throne, wall,
    /** 远远的山路上十点灯 */
    far({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 30, 14], hills: ['#262c5c', '#1f2450'], y: 190 }); lens(v, 0.8, () => { poly([[-1500, 214], [60, 206], [260, 178], [520, 190], [1900, 180], [1900, 1100], [-1500, 1100]], '#242b50'); poly([[-1500, 236], [40, 224], [230, 196], [400, 196], [400, 203], [240, 206], [50, 238], [-1500, 256]], '#4a4a70'); for (const [x, y, k] of [[20, 214, 0.7], [330, 188, 0.6], [450, 190, 0.7]]) X.olive(x, y, k, now, 'night'); for (let n = 0; n < 10; n++) { const x = 40 + n * 19 + s * 5, y = lerp(233, 201, cl((x - 40) / 190)); little(x, y, 0.62, ['#7a5a6a', '#4f6a7a', '#6a5a80'][n % 3], { face: 1 }); glow(x + 5, y - 13, 15, 0.8); oval(x + 5, y - 13, 1.8, 1.8, '#fff0c0'); } }); lens(v, 1, () => { flat(262, '#161b3a'); for (let n = -4; n < 12; n++) S.bush(n * 60, 268, 1.2, '#1b2244'); });
    },
    /** 夜里拍一家一家的门 */
    shops({ now, p }) {
      const v = cam(p, now), u = p.u, x = lerp(-10, 268, u); sky('night', v, now, { sun: null }); lens(v, 1, () => {
        flat(230, '#3a3c5c'); for (let n = -5; n < 9; n++) { block(-60 + n * 100, 238, 92, 110 + RN[n + 9] * 40, { time: 'night', seed: n + 14, lit: 0 }); box(-60 + n * 100 + 32, 172, 34, 66, '#1e1c34', 2); box(-60 + n * 100 + 35, 175, 28, 63, '#4a4058'); } for (const X0 of [172]) { poly([[X0 - 44, 150], [X0 - 36, 134], [X0 + 36, 134], [X0 + 44, 150]], '#4a4a78'); for (let n = 0; n < 4; n++) jar(X0 - 30 + n * 20, 134, 0.4, '#5a4a5a'); }
        ['g5', 'g2', 'g4', 'g3'].forEach((w, i) => { const xx = x - 60 - i * 42; person(w, xx, 254 + (i % 2) * 5, { step: now * 9 + i, lean: 0.16, h1: [22, -54] }); oil(xx + 23, 202 + (i % 2) * 5, 0.7, now, 0.18); }); const st = u < 0.96 ? now * 9 : null; person('g0', x, 256, { step: st, lean: st ? 0.18 : 0.05, h1: st ? [24, -54] : [32, -70 + Math.sin(now * 12) * 6], h2: [16, -50] }); oil(x + (st ? 25 : 17), 204, 0.8, now, 0.2); });
    },
    /** 主人把银子分出去 */
    give({ now, p }) {
      const v = cam(p, now), u = p.u; hallBack(v, now, '#c0a084', '#96745c'); lens(v, 1, () => {
        const n1 = ramp(u, 0, 0.35), n2 = ramp(u, 0.3, 0.65), n3 = ramp(u, 0.6, 1); person('lord', 300, 248, { face: -1, k: 1.08, h1: [34, -56 + Math.sin(now * 1.6) * 2], breath: br(now) }); deskAt(330, 264, 110); for (let n = 0; n < 4; n++) if (u < 0.2 + n * 0.2) bag(306 + n * 18, 233, 0.7);
        person('s1', 216, 254, { breath: br(now, 1), h1: [24, -44], h2: [18, -38] }); for (let n = 0; n < 5; n++) if (n1 > n / 5) bag(lerp(290, 206 + (n % 3) * 17 - (n > 2 ? -8 : 0), n1), 262 - (n > 2 ? 18 : 0), 0.78);
        person('s2', 136, 254, { breath: br(now, 2), h1: [22, -46], h2: [16, -40] }); for (let n = 0; n < 2; n++) if (n2 > n / 2) bag(lerp(290, 134 + n * 18, n2), 262, 0.78);
        person('s3', 60, 254, { breath: br(now, 3), h1: n3 > 0.5 ? [20, -44] : [10, -44], h2: n3 > 0.5 ? [16, -36] : undefined, lean: 0.14 * n3 }); if (n3 > 0.05) bag(lerp(290, 80, n3), lerp(232, 224, n3), 0.86); });
    },
    leave({ s, now, p }) {
      const v = cam(p, now), x = 150 + s * 17; X.road(v, now, { time: 'day' }); lens(v, 1, () => { S.house(20, 244, 2.1); person('s1', 66, 254, { h1: [22, -80 + Math.sin(now * 5) * 4] }); person('s2', 96, 258, { breath: br(now, 1) }); person('s3', 126, 254, { breath: br(now, 2), h1: [14, -46] }); S.donkey(x + 46, 252, 1.35, now, { go: 1, load: 1 }); person('lord', x + 42, 208 + Math.abs(Math.sin(now * 5)) * 1.4, { sit: 1, seat: 4, k: 0.94, h1: [26, -24] }); person('hired', x + 118, 256, { step: now * 5.4 }); limb([[x + 102, 208], [x + 84, 190]], '#8a5a34', 2); });
    },
    trade({ s, now, p }) {
      const v = cam(p, now); X.A.city(v, now, { time: 'day', temple: 0, stalls: 0, folk: 1 }); lens(v, 1, () => {
        for (const [x, c] of [[60, '#b8563f'], [330, '#3f7f8a']]) { for (const u of [-56, 56]) limb([[x + u, 246], [x + u, 140]], '#6b4a32', 4); poly([[x - 70, 150], [x - 56, 122], [x + 56, 122], [x + 70, 150]], c); for (let n = 0; n < 3; n++) poly([[x - 52 + n * 40, 150], [x - 43 + n * 36, 122], [x - 30 + n * 36, 122], [x - 36 + n * 40, 150]], '#ecdcb8'); }
        for (let n = 0; n < 4; n++) box(14, 214 - n * 9, 74 - n * 4, 9, ['#c2566a', '#4f7ab0', '#e0b060', '#7f9f6a'][n], 2); box(8, 222, 90, 26, '#9a7048', 2); for (let n = 0; n < 3; n++) { const x = 296 + n * 32; box(x - 13, 218, 26, 28, '#c9a878', 5); oval(x, 217, 12, 5, '#e6bd58'); }
        const go = wrap1(s / 16); for (let n = 0; n < 3; n++) S.donkey(120 + n * 74 + go * 130, 262, 1.1, now + n, { go: 1, load: 1 }); person('s1', 190 + Math.sin(now * 0.9) * 12, 250, { face: 1, h1: [32, -62 + Math.sin(now * 4) * 4], h2: [20, -50] }); person('magus3', 242, 250, { face: -1, h1: [24, -54], breath: br(now) }); bag(216, 208 + Math.sin(now * 2) * 2, 0.72); person('s2', 382, 252, { face: -1, h1: [30, -46 + Math.sin(now * 3) * 3] }); });
    },
    /** 他抱着袋子，窗外有人影走过 */
    hug({ s, now, p, B }) {
      const v = cam(p, now); S.wash(['#4a3a58', '#6a4e5e']); lens(v, 1, () => {
        box(-1500, 190, 3400, 50, '#54404e'); flat(238, '#5f4a50'); box(218, 72, 84, 82, '#3a2a38', 2); box(225, 79, 70, 68, '#33407a'); g.save(); g.beginPath(); g.rect(225, 79, 70, 68); g.clip(); oval(278, 92, 7, 7, '#f1ecd8'); const x = p.sh > 0 && B.at.startsWith('要是') ? lerp(196, 324, wrap1(s / 4.4 + 0.12)) : 0; if (x > 0) { oval(x, 104, 9, 11, '#141a3a'); poly([[x - 17, 150], [x - 13, 118], [x + 13, 118], [x + 17, 150]], '#141a3a'); } g.restore(); limb([[260, 79], [260, 147]], '#3a2a38', 4); box(212, 152, 96, 6, '#8a6a62', 1);
        jar(330, 240, 1.1, '#8a5040'); box(76, 226, 90, 12, '#6b4a42', 3); oil(110, 226, 1, now); const t = Math.sin(now * 8) * 0.5, b = p.sh > 0; person('s3', 192, 250, { sit: 1, seat: 14, face: 1, lean: 0.24, nod: b ? -0.06 : 0.3, breath: t, h1: [24, -34], h2: [20, -26] }); box(168, 236, 40, 14, '#6b4a42', 3); bag(212, 238, 1.15); limb([[204, 214], [222, 219]], '#94603d', 6.5); oval(223, 220, 4, 4, '#94603d'); });
    },
    /** 夜里挖坑埋下去；后来草长满了 */
    dig({ s, now, p, B }) {
      const v = cam(p, now), u = p.u, late = B.at.startsWith('他把土踩平'), day = late ? ramp(s, 3.6, 5.6) : 0; sky('night', v, now, { sun: [80, 26, 13] }); if (day > 0.01) fade(day, () => sky('day', v, now, { sun: null })); const c = (a, b) => mix(a, b, day);
      lens(v, 0.7, () => { flat(206, c('#262e52', '#a9a468')); for (const x of [-120, 60, 420]) X.olive(x, 212, 0.9, now, day > 0.5 ? 'day' : 'night'); }); lens(v, 1, () => {
        flat(232, c('#3a3c50', '#b39a5e')); const cover = late ? ramp(s, 0.2, 1.4) : 0, stone = late ? ramp(s, 1.2, 2.8) : 0, deep = late ? 1 : ramp(s, 0.4, 5.6);
        oval(232, 254, 34 * deep, 9 * deep, c('#14121e', '#7a6040')); if (!late && s > 5.6) bag(232, 256, 0.8); if (cover < 0.98) { const h = (1 - cover) * deep; poly([[276, 258], [288, 258 - 20 * h], [306, 258 - 25 * h], [324, 258 - 14 * h], [334, 258]], '#5a4438'); } if (cover > 0.05) oval(232, 254, 36, 9, c('#4a3c40', '#a08250'));
        if (stone > 0.01) put(lerp(330, 232, stone), 257, 1.75, () => S.rock(0, 0, 1, c('#6a6880', '#a39f9c'), c('#504e68', '#77727a')), 0); if (day > 0.01) for (let n = 0; n < 34; n++) { const x = 176 + RN[n] * 112, y = 256 + RN[n + 40] * 9; limb([[x, y], [x + Math.sin(now * 1.3 + n) * 2, y - (12 + RN[n + 20] * 15) * day]], n % 2 ? '#7f8f48' : '#a9b060', 2.2); }
        if (day < 0.95) fade(1 - day, () => { const q = late ? 0 : Math.sin(now * 3.4); if (!late && s < 5.6) { person('s3', 178, 256, { lean: 0.3 + 0.16 * q, nod: 0.14, h1: [30, -52 - q * 12], h2: [22, -46 - q * 8] }); limb([[190, 206 - q * 6], [232, 236 - q * 16]], '#8a5a34', 3.6); poly([[226, 232 - q * 16], [240, 234 - q * 16], [236, 250 - q * 16], [228, 250 - q * 16]], '#8f959c'); for (let n = 0; n < 5; n++) { const w = wrap1(now * 0.54 + n * 0.07); oval(246 + w * 50, 246 - Math.sin(w * Math.PI) * 30, 2.6, 2, '#6a5040'); } } else person('s3', late ? lerp(300, 212, 1 - stone) + 64 * stone - 30 * (1 - stone) : 188, 256, { face: late ? -1 : 1, lean: 0.4, nod: 0.1, h1: [34, -34], h2: [30, -28], step: late && stone > 0.02 && stone < 0.98 ? now * 5 : null }); });
        limb([[120, 256], [150, 250]], '#8a5a34', 3); });
    },
    /** 外面的黑暗：一扇门在远处关上 */
    outer({ s, now, p }) {
      const v = cam(p, now), o = 1 - ramp(s, 2.2, 4.4); S.wash(['#07060f', '#120f20', '#1a1628']); lens(v, 0.9, () => { flat(222, '#0d0b18'); box(286, 116, 66, 108, '#1d1930', 2); if (o > 0.02) { box(292, 122, 54 * o, 102, '#ffce82'); glow(318, 176, 120 * o + 1, 0.55 * o); poly([[292, 224], [292 + 54 * o, 224], [200, 320], [120, 320]], `rgba(255,206,130,${0.22 * o})`); } }); lens(v, 1, () => { const u = ramp(s, 0, 2.4); person('s3', lerp(290, 150, u), 256, { face: s > 3 ? 1 : -1, step: u < 0.97 ? now * 7 : null, sit: ramp(s, 4.6, 6), seat: 10, nod: 0.5 * ramp(s, 4.4, 6), h1: s > 4.8 ? [14, -50] : undefined, h2: s > 4.8 ? [10, -46] : undefined, rim: 0.35, rimC: '150,160,220' }); });
    },
    flock({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [70, 138, 20] }); lens(v, 1, () => {
        flat(212, '#9a8f50'); for (const [a, b] of [[-260, 118], [282, 660]]) { for (let x = a; x < b; x += 24) S.rock(x, 218, 0.62, '#b09a80', '#8d7862'); }
        for (let n = 0; n < 9; n++) { const x0 = 90 + n * 27, y = 228 + (n % 3) * 16; S.sheep(lerp(x0, 104 - (n % 5) * 34, u), y, 1, now + n, '#f2ead9', u > 0.03 && u < 0.97 ? -1 : -1); } for (let n = 0; n < 8; n++) { const x0 = 104 + n * 27, y = 232 + (n % 3) * 15; goat(lerp(x0, 292 + (n % 5) * 34, u), y, 1, now + n, 1); }
        person('shepherd', 200, 262, { face: u > 0.5 ? 1 : -1, h1: [32, -66 + Math.sin(now * 2) * 4], h2: [-22, -46] }); S.staff(u > 0.5 ? 178 : 222, 262, 84, 1); });
    },
    door({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [60, 140, 18] }); lens(v, 1, () => { flat(236, '#b08a62'); block(216, 242, 190, 172, { time: 'dusk', seed: 3, lit: 0.6 }); box(244, 138, 62, 104, '#5a3f36', 2); box(250, 144, 50, 98, '#ffd58e'); glow(275, 192, 100, 0.5); person('woman2', lerp(276, 244, u), 252, { face: -1, h1: [32, -50], h2: [28, -58] }); loaf(lerp(243, 211, u), 203, 0.95); person('child', 288, 250, { face: -1, k: 0.86, h1: [22, -50] }); jar(270, 218, 0.62, '#b8683c'); person('tramp', lerp(120, 180, u), 254, { step: u < 0.97 ? now * 4 : null, lean: 0.14, h1: [28, -50], h2: [24, -44] }); limb([[lerp(120, 180, u) - 12, 204], [lerp(120, 180, u) - 22, 256]], '#8a5a34', 3.4); });
    },
    bed({ now, p }) {
      const v = cam(p, now), u = p.u; hallBack(v, now, '#8a7a94', '#695a74'); lens(v, 1, () => { X.dim(0.12); X.couch(200, 256, 150, 'day', '#7a6a8a'); X.lying('leperwell', 206, 226, {}); g.beginPath(); g.moveTo(lerp(280, 188, u), 238); g.lineTo(lerp(280, 188, u), 214); g.quadraticCurveTo(230, 206, 284, 220); g.lineTo(284, 238); g.closePath(); g.fillStyle = '#c98a4a'; g.fill(); limb([[lerp(280, 192, u), 214], [lerp(280, 192, u), 238]], '#f0d9a0', 2.4); person('bearer1', 300, 258, { face: -1, lean: 0.4, h1: [lerp(30, 40, u), -38], h2: [34, -32] }); person('woman', 104, 258, { lean: 0.34, nod: 0.12, h1: [38, -46 + Math.sin(now * 1.6) * 2], h2: [24, -36] }); X.basin(84, 262, 0.8, now); oil(330, 224, 0.9, now); });
    },
    bars({ now, p }) {
      const v = cam(p, now), u = p.u; S.wash(['#2a2438', '#3a3048']); lens(v, 1, () => { for (let r = 0; r < 10; r++) for (let n = -14; n < 24; n++) box(n * 56 + (r % 2) * 28, 4 + r * 24, 53, 21, ['#4a4258', '#433b50', '#524a60'][(n * 5 + r * 3 + 90) % 3], 2); flat(240, '#332b40'); box(196, 62, 116, 178, '#1a1526', 2); person('unclean', 254, 246, { face: -1, h1: [lerp(16, 34, u), lerp(-50, -64, u)], h2: [30, -78], nod: 0.06, breath: br(now) }); for (let n = 0; n < 7; n++) limb([[204 + n * 17, 62], [204 + n * 17, 240]], '#8a8590', 4.4); for (const y of [92, 204]) limb([[196, y], [312, y]], '#6c6876', 6); person('brother2', lerp(110, 176, u), 252, { step: u < 0.97 ? now * 5 : null, h1: [36, -66], h2: [12, -46] }); loaf(lerp(148, 214, u), 188, 0.8); glow(120, 120, 130, 0.5, '255,180,100'); X.A.torch(126, 140, 0.9, now, 1); });
    },
    right({ now, p }) {
      const v = cam(p, now); people(v, now, 1); lens(v, 1, () => { glow(440, 150, 260, 0.6 + 0.3 * p.warm, '255,244,206'); RIGHT.forEach(([w, x, f], i) => person(w, x, 250 + (i % 2) * 6, { face: i % 2 && p.warm < 0.5 && p.ask < 0.5 ? -f : f, breath: br(now, i), rim: 0.4, rimC: LIGHT.rim, h1: i % 3 === 0 ? [14, -56] : undefined, k: w === 'child' ? 0.8 : 1 })); person('granny', 206, 258, { nod: 0.06 - 0.12 * p.ask + 0.24 * p.warm, lean: 0.12, h1: [lerp(14, 30, p.ask), lerp(-46, -66, p.ask)], h2: [12, -44], rim: 0.6 + 0.4 * p.warm, rimC: LIGHT.rim, breath: br(now) }); });
    },
    left({ now, p }) {
      const v = cam(p, now); people(v, now, -1); lens(v, 1, () => { box(-1600, -400, 3600, 1200, 'rgba(60,26,66,.22)'); glow(-60, 150, 240, 0.6, '255,236,196'); LEFT.forEach(([w, x, f], i) => person(w, x, 250 + (i % 2) * 7, { face: f, breath: br(now, i), h1: p.ask > 0.3 && i % 2 === 0 ? [30, -64 + Math.sin(now * 3 + i) * 4] : [12, -46], h2: p.ask > 0.3 && i === 3 ? [26, -58] : undefined, nod: -0.05 })); });
    },
    /** 两群人往两边走 */
    part({ s, now, p }) {
      const v = cam(p, now), d = s * 9; S.wash(['#3a2a58', '#6a4a72', '#9a6a6a'], -160, 200); lens(v, 0.5, () => { glow(-60, 170, 300, 1, '255,244,206'); glow(-60, 170, 150, 0.9, '255,252,236'); glow(470, 200, 230, 0.8, '220,70,40'); }); lens(v, 0.8, () => { poly([[-1500, 206], [200, 206], [200, 1100], [-1500, 1100]], '#c9a878'); poly([[200, 206], [1900, 206], [1900, 1100], [200, 1100]], '#4a3448'); }); lens(v, 1, () => { poly([[-1500, 236], [200, 236], [200, 1100], [-1500, 1100]], '#d9ba86'); poly([[200, 236], [1900, 236], [1900, 1100], [200, 1100]], '#543a4c'); crowd(-120 - d, 140 - d, 226, 22, now, { k: 1.3, seed: 4, spread: 12, face: -1 }); crowd(262 + d, 540 + d, 226, 22, now, { k: 1.3, seed: 17, spread: 12, face: 1, time: 'dusk' }); const st = now * 4.6; [['granny', 130], ['man2', 88], ['widowp', 44], ['child', 160]].forEach(([w, x], i) => person(w, x - d, 262, { face: -1, step: st + i, k: w === 'child' ? 0.8 : 1, rim: 0.5, rimC: LIGHT.rim })); [['haste', 250], ['rich', 296], ['haste2', 344], ['herodian', 388]].forEach(([w, x], i) => person(w, x + d, 262, { step: st + i, nod: 0.3 })); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
