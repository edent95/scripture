// 《马太福音》第 12 章，「讲成故事」：戴白头巾的法利赛人把一句背熟了的话又听了一遍，最后站在门槛外面。耶稣只画成一团光；鬼不画，只画人和空屋子。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, SYN, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 };
const START = {
  study: { ...C, open: 0 }, tidy: { ...C }, wheat: { ...C, px: -60, jx: 120, up: 0, turn: 0, away: 0 }, wheatB: { ...C, px: 96, jx: 236, up: 1, turn: 1, away: 0 },
  david: { ...C, in: 0, eat: 0 }, priests: { ...C },
  syn: { ...C, ask: 0, hide: 0, out: 0, open: 0 }, synB: { ...C, ask: 0, hide: 1, out: 0, open: 0 }, synC: { ...C, ask: 0, hide: 1, out: 1, open: 1 }, pit: { ...C, up: 0 }, wall: { ...C, near: 0 }, wallB: { ...C, near: 1 },
  follow: { ...C, x: 0 }, isa: { ...C, k: 0 }, quiet: { ...C, x: 60 }, reed: { ...C, k: 0 }, wick: { ...C, k: 0 }, nations: { ...C, k: 0 },
  heal: { ...C, k: 0, arms: 0 }, talk: { ...C, say: 0, turn: 0, feet: 0 }, brothers: { ...C, pull: 0, fall: 0 }, keep: { ...C, crack: 0 }, strong: { ...C, tie: 0, carry: 0 },
  tree: { ...C, k: 0 }, jar: { ...C, k: 0 }, sparks: { ...C, k: 0 }, fish: { ...C, deep: 0 }, nineveh: { ...C, k: 0 }, queen: { ...C, x: 0 }, wander: { ...C }, house7: { ...C, k: 0 },
  room: { ...C, tell: 0, point: 0, up: 0 }, door: { ...C, call: 0 }, lake: { ...C, k: 0 },
};
export const BEATS = chain(START, [
  ['把那卷书翻了出来', 'study', 8, { open: 1, cx: 186, cy: 166, z: 1.45 }],
  ['他念了三遍', 'study', 7, { cx: 196, cy: 196, z: 2.7 }],
  ['沿着麦田边上走', 'wheat', 7, { px: 30, cx: 90, cy: 156, z: 1.25 }],
  ['从麦田中间穿过去', 'wheat', 8, { jx: 236, cx: 250, cy: 164, z: 1.4 }],
  ['同伴们快步赶上去', 'wheat', 7, { px: 96, up: 1, turn: 1, cx: 166, cy: 154, z: 1.2 }],
  ['耶稣反过来问他们', 'wheat', 6, { cx: 200, cy: 164, z: 1.6 }],
  ['差一点笑出来', 'wheat', 6, { cx: 94, cy: 166, z: 2.5 }],
  ['大卫饿着肚子，进了上帝的殿', 'david', 9, { in: 1, eat: 1, cx: 200, cy: 158, z: 1.3 }],
  ['还有祭司自己呢', 'priests', 8, { cx: 200, cy: 150, z: 1.2 }],
  ['比圣殿更大的就在这里', 'wheatB', 6, { cx: 226, cy: 164, z: 1.9 }],
  ['然后，那句话又来了', 'wheatB', 7, { cx: 164, cy: 160, z: 1.4 }],
  ['他觉得，这句话是对着他说的', 'wheatB', 6, { cx: 100, cy: 160, z: 2.8 }],
  ['耶稣说完，往前走了', 'wheatB', 7, { away: 1, cx: 270, cy: 150, z: 1.1 }],
  ['手心里还剩几粒麦子', 'wheatB', 8, { cx: 330, cy: 186, z: 2.9 }],
  ['耶稣进了他们的会堂', 'syn', 7, { cx: 206, cy: 150, z: 1 }],
  ['法利赛人指着他，问耶稣', 'syn', 7, { ask: 1, cx: 130, cy: 164, z: 1.6 }],
  ['把袖子往下拉了拉', 'syn', 7, { ask: 0, hide: 1, cx: 196, cy: 178, z: 2.6 }],
  ['这羊在安息日掉进坑里', 'pit', 7, { cx: 200, cy: 176, z: 1.3 }],
  ['父亲趴在坑边', 'pit', 9, { up: 1, cx: 190, cy: 196, z: 1.8 }],
  ['人比羊贵重多了', 'synB', 6, { cx: 234, cy: 160, z: 1.4 }],
  ['他对那个人说：「把手伸出来', 'synB', 6, { out: 0.35, cx: 226, cy: 176, z: 2 }],
  ['那只手从袖子里出来了', 'synB', 9, { out: 1, open: 1, cx: 222, cy: 184, z: 3 }],
  ['在墙边压低了声音', 'wall', 9, { near: 1, cx: 200, cy: 158, z: 1.35 }],
  ['耶稣知道了，就离开了那里', 'follow', 8, { x: 1, cx: 200, cy: 146, z: 1 }],
  ['先知以赛亚写过这样一个人', 'isa', 7, { k: 1, cx: 200, cy: 160, z: 1.4 }],
  ['他不争吵，不喊叫', 'quiet', 8, { x: 200, cx: 190, cy: 150, z: 1.2 }],
  ['河边有一根芦苇', 'reed', 9, { k: 1, cx: 200, cy: 158, z: 1.5 }],
  ['灯芯只剩一点红', 'wick', 9, { k: 1, cx: 200, cy: 160, z: 1.6 }],
  ['把希望放在他的名上', 'nations', 7, { k: 1, cx: 200, cy: 146, z: 1.05 }],
  ['他又瞎又哑', 'heal', 9, { k: 1, cx: 186, cy: 168, z: 1.8 }],
  ['众人都很惊奇：「这人', 'heal', 6, { arms: 1, cx: 180, cy: 146, z: 1 }],
  ['无非是靠鬼王别西卜', 'talk', 7, { say: 1, cx: 96, cy: 164, z: 1.8 }],
  ['耶稣知道他们在想什么', 'talk', 6, { say: 0, turn: 1, cx: 190, cy: 156, z: 1.25 }],
  ['想一想两兄弟分家', 'brothers', 9, { pull: 1, fall: 1, cx: 200, cy: 156, z: 1.15 }],
  ['要是撒旦赶走撒旦', 'keep', 8, { crack: 1, cx: 200, cy: 146, z: 1.05 }],
  ['但我要是靠上帝的灵赶鬼', 'talk', 7, { cx: 250, cy: 156, z: 1.6 }],
  ['有个壮汉守着自己的家', 'strong', 9, { tie: 1, carry: 1, cx: 200, cy: 158, z: 1.2 }],
  ['他站在两群人的中间', 'talk', 8, { feet: 1, cx: 168, cy: 168, z: 1.3 }],
  ['一切罪和亵渎的话', 'talk', 8, { feet: 1, cx: 330, cy: 164, z: 1.9 }],
  ['看果子就能认出树来', 'tree', 8, { k: 1, cx: 200, cy: 146, z: 1.1 }],
  ['当着他们的面说的', 'talk', 6, { feet: 1, turn: 1, cx: 80, cy: 164, z: 1.7 }],
  ['罐子里装的是油', 'jar', 8, { k: 1, cx: 180, cy: 172, z: 1.5 }],
  ['人所说的每一句闲话', 'sparks', 9, { k: 1, cx: 200, cy: 136, z: 1 }],
  ['把自己说过的话想了一遍', 'wallB', 8, { cx: 316, cy: 162, z: 2.6 }],
  ['我们想看你显一个神迹', 'talk', 6, { feet: 1, say: 1, cx: 130, cy: 162, z: 1.6 }],
  ['再没有记号给它', 'talk', 5, { feet: 1, say: 0, turn: 1, cx: 200, cy: 150, z: 1.1 }],
  ['约拿怎样在大鱼的肚子里', 'fish', 10, { deep: 1, cx: 200, cy: 160, z: 1.1 }],
  ['约拿后来去了尼尼微', 'nineveh', 8, { k: 1, cx: 200, cy: 152, z: 1.1 }],
  ['还有南方的女王', 'queen', 8, { x: 1, cx: 200, cy: 146, z: 1 }],
  ['在没有水的地方转来转去', 'wander', 7, { cx: 210, cy: 146, z: 1 }],
  ['就带来七个比自己更恶的', 'house7', 9, { k: 1, cx: 200, cy: 150, z: 1.1 }],
  ['一向把自己收拾得很干净', 'tidy', 8, { cx: 170, cy: 162, z: 1.5 }],
  ['有人挤进去告诉他', 'room', 8, { tell: 1, cx: 120, cy: 156, z: 1.3 }],
  ['传话的人站在门口', 'room', 5, { cx: 200, cy: 164, z: 1.6 }],
  ['他伸手指着他的门徒', 'room', 7, { point: 1, cx: 246, cy: 166, z: 1.5 }],
  ['打鱼的，收税的', 'room', 7, { up: 1, cx: 304, cy: 176, z: 2 }],
  ['谁照我天上的父的心意去做', 'room', 6, { point: 0, cx: 210, cy: 146, z: 1 }],
  ['站在门槛外面，这句话', 'door', 7, { cx: 226, cy: 168, z: 2.1 }],
  ['同伴在巷子口叫他', 'door', 8, { call: 1, cx: 130, cy: 150, z: 1.05 }],
  ['坐到了湖边', 'lake', 9, { k: 1, cx: 200, cy: 146, z: 0.95 }],
]);

const F = GOSPEL_FOLK;
const MORE = {
  handman: { ...F.withered }, father12: { ...FOLK.elder, hair: '#5a4a40', beard: '#5a4a40', wrap: undefined, top: '#6f7f8a', cloth: '#6f7f8a', shade: '#54626c' }, boy12: { ...FOLK.child, top: '#5f7598', cloth: '#5f7598', shade: '#475a78' },
  mute12: { ...FOLK.man, top: '#a38f7f', cloth: '#a38f7f', shade: '#7f6e60', sash: '#5a4a40', hair: '#3a2a22', beard: '#3a2a22' }, bro1: { ...FOLK.brother, top: '#b0603c', cloth: '#b0603c', shade: '#8a482b' }, bro2: { ...FOLK.brother2 }, strongm: { ...FOLK.goliath, armour: 0, top: '#7a4a3a', cloth: '#7a4a3a', shade: '#5c3629', turban: undefined, sash: '#c9a24a' }, thief: { ...FOLK.servant, top: '#8a9a8f', cloth: '#8a9a8f', shade: '#6a7a70' },
};
const sets = (K) => {
  const S = bibleStage(K, { ...F, ...MORE }), X = gospelStage(S, K);
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little, scroll, loaf } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const moving = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const sit = (w, x, y, face, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), ...o });
  const grains = (x, y, n = 6) => { for (let q = 0; q < n; q++) oval(x + (q % 3) * 3.4 - 3, y - Math.floor(q / 3) * 2.2, 2, 1.3, '#f3d98a', 0.4); };

  // ── 家里的书卷 ──
  function study({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'night', lit: 0.8 });
    lens(v, 1, () => {
      box(0, 120, 60, 120, '#6e4a34'); for (const u of [15, 30, 45]) limb([[u, 122], [u, 238]], '#523524', 1.6);
      sit('pharisee', 166, f + 10, 1, now, { lean: 0.16, nod: 0.26, h1: [42, -29], h2: [33, -29], rim: 0.5, rimC: '255,206,130' });
      box(192, f - 14, 66, 5, '#8a6040', 2); for (const u of [198, 248]) box(u, f - 10, 5, 22, '#6b4a32'); scroll(222, f - 25, 1.1, p.open, -0.06); S.oil(262, f - 14, 0.9, now, 1); limb([[254, f - 13], [270, f - 13]], '#8a6040', 4); limb([[262, f - 12], [262, f + 12]], '#6b4a32', 4);
      for (const [x, y] of [[300, f + 8], [316, f + 9], [308, f - 3]]) put(x, y, 0.9, () => { box(-14, -8, 28, 12, '#f0e2bd', 5); for (const u of [-14, 14]) limb([[u, -10], [u, 6]], '#8a5a34', 2.4); });
    });
  }
  function tidy({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'dusk', lit: 0.5 });
    lens(v, 1, () => { for (let n = 0; n < 4; n++) S.jar(236 + n * 20, f + 2, 0.72, '#b8683c'); put(330, f + 4, 1, () => { limb([[0, 0], [14, -80]], '#8a6040', 3); for (let n = 0; n < 7; n++) limb([[1, -8], [-9 + n * 3, 8]], '#c9a04a', 2); }); person('pharisee', 160, f + 8, { face: 1, nod: 0.12, h1: [12, -66], h2: [8, -44], breath: br(now), rim: 0.3, rimC: '255,206,130' }); });
  }

  // ── 麦田 ──
  function wheat({ now, p, B }) {
    const v = cam(p, now), late = B.set === 'wheatB'; sky('day', v, now, { sun: [320, 18, 15], hills: ['#a5a08c', '#94936a'], y: 170 });
    lens(v, 0.6, () => { flat(190, '#c9a850'); S.wheat(-560, 960, 206, 24, now); for (const [x, k] of [[-120, 0.7], [470, 0.8]]) X.olive(x, 204, k, now); });
    lens(v, 1, () => {
      flat(218, '#c79c46'); S.wheat(-560, 960, 236, 44, now); poly([[-1500, 236], [100, 232], [130, 262], [170, 330], [-1500, 900]], '#dcc294'); limb([[-1500, 236], [100, 232]], '#a89660', 2.4); const m = moving(p, B, 'jx', now), aw = p.away, w = aw > 0.02 && aw < 0.97 ? now * 6 : m, d = aw * 90, T = p.turn;
      X.jesus(p.jx + d, 250, now, { h: LIGHT.stand, lean: m || w ? 0.14 : -0.12 * T }); const pick = Math.max(0, Math.sin(now * 2)), eat = B.p.cx === 330;
      person('john', p.jx + 100 + d * 0.8, 250, { face: 1, step: w && w + 1, h1: [24, -46], h2: [14, -76 * pick - 44 * (1 - pick)], breath: br(now, 1) });
      const lx = p.jx + 56 + (late ? aw * 42 : 0); person('levi', lx, 252, { face: T && !eat ? -1 : 1, step: w && w + 2, h1: eat ? [26, -64] : T ? [14, -54] : [lerp(30, 14, pick), lerp(-46, -80, pick)], h2: eat ? [18, lerp(-66, -86, pick)] : null, nod: eat ? 0.3 : 0, breath: br(now), ...RIM }); if (eat) grains(lx + 27, 252 - 68, 6);
      person('andrew', p.jx - 48 + d * 0.3, 252, { face: T ? -1 : 1, step: w && w + 3, h1: T ? [15, -56] : [lerp(28, 13, 1 - pick), lerp(-44, -78, 1 - pick)], breath: br(now, 3), ...RIM });
      S.wheat(152, 960, 284, 42, now); const pm = moving(p, B, 'px', now), U = p.up;
      person('scribe2', p.px - 74, 254, { face: 1, step: pm, breath: br(now, 5), nod: 0.05 }); person('scribe', p.px + (U ? 46 * U : -36), 252, { face: 1, step: pm && pm + 1, h1: U > 0.3 && !late ? [lerp(12, 37, U), lerp(-44, -74, U)] : null, breath: br(now, 6) }); const front = B.p.cx === 94 || B.p.cx === 100; person('pharisee', p.px, 260, { face: 1, step: pm && pm + 2, nod: late && B.p.cx === 100 ? 0.2 : pm ? 0.14 : 0, h1: front && !late ? [15, -84] : [12, -46], breath: br(now) * (front ? 1.6 : 1) });
    });
  }
  /** 大卫进殿拿饼 */
  function david({ now, p }) {
    const v = cam(p, now), i = p.in, e = ramp(p.eat, 0.6, 1), f = 244; S.wash(['#3a2430', '#6a3c3a', '#8a5a44'], -120, 220);
    lens(v, 1, () => {
      for (let n = -20; n < 26; n++) poly([[n * 56, -60], [n * 56 + 56, -60], [n * 56 + 52 + Math.sin(now * 0.6 + n) * 2, 226], [n * 56 + 4, 226]], ['#7a3a4a', '#4f4a7a', '#8a5a3a'][((n % 3) + 3) % 3]); box(-1600, 8, 3600, 7, '#f0b451'); flat(224, '#8a6446');
      box(212, 190, 118, 9, '#f0b451', 2); for (const u of [218, 318]) box(u, 198, 7, 46, '#c9923a'); for (const y of [0, 1]) for (let n = 0; n < 5; n++) if (!(y === 1 && n < 2 && i > 0.75)) loaf(230 + n * 20, 191 - y * 9, 0.75); put(364, 244, 1, () => { limb([[0, 0], [0, -96]], '#e0a640', 5); limb([[-14, 0], [14, 0]], '#e0a640', 5); for (const u of [10, 20, 30]) { g.beginPath(); g.arc(0, -96, u, 0, Math.PI); g.strokeStyle = '#e0a640'; g.lineWidth = 3; g.stroke(); } for (let u = -3; u <= 3; u++) S.oil(u * 10, -96, 0.45, now, 1); });
      const x = lerp(-20, 178, cl(i * 1.35)), bk = e; person('david', lerp(x, 122, bk), f + 4, { face: bk > 0.05 ? -1 : 1, step: i < 0.72 || (bk > 0.03 && bk < 0.96) ? now * 6 : null, h1: i > 0.7 ? [bk > 0.05 ? 28 : 34, -58] : null, h2: i > 0.7 ? [20, -54] : null, nod: 0.08, breath: br(now) }); if (i > 0.78) { const hx = lerp(x, 122, bk) + (bk > 0.05 ? -28 : 34); loaf(hx, f - 56, 0.8); loaf(hx + 6, f - 64, 0.8); }
      for (const [n, [w, a]] of [['joab', 72], ['uriah', 28], ['brother', -14]].entries()) person(w, a - (1 - cl(i * 1.3)) * 120, f + (n % 2) * 5, { face: 1, step: i < 0.7 ? now * 6 + n : null, h1: e > 0.7 ? [14, -80] : [26, -56], nod: 0.06, breath: br(now, n) });
    });
  }
  function priests({ now, p }) {
    const v = cam(p, now), f = COURT.floor; X.court(v, now, { crowd: 10 });
    lens(v, 1, () => { S.altar(210, f + 2, 1.7, now, 36); for (let n = 0; n < 7; n++) { const u = W1(now * 0.11 + n / 7); oval(210 + Math.sin(u * 5 + n) * 14 * u, f - 90 - u * 170, 10 + 20 * u, 8 + 12 * u, `rgba(236,226,214,${0.4 * (1 - u)})`); } const q = Math.sin(now * 2); person('eleazar', 128, f + 4, { face: 1, lean: 0.14, h1: [34, -56 + q * 4], h2: [28, -50 + q * 4], breath: br(now) }); limb([[148, f - 40 + q * 4], [184, f - 64 + q * 4]], '#7a5236', 7); person('zechariah', 296, f + 4, { face: -1, h1: [26, -72], h2: [20, -68], breath: br(now, 2) }); X.basin(330, f + 8, 0.8, now); const w = W1(now * 0.09); person('aaron', 420 - w * 60, f + 8, { face: -1, step: now * 5, h1: [22, -52], h2: [16, -50] }); X.A.loaf(420 - w * 60 - 22, f - 44, 0.8); });
  }

  // ── 会堂 ──
  function syn({ now, p, B }) {
    const v = cam(p, now), f = SYN.floor, o = p.out, q = p.open, hd = p.hide; X.synagogue(v, now, { seated: 6 });
    lens(v, 1, () => {
      X.jesus(278, f + 6, now, { h: LIGHT.stand, lean: -0.14 }); const done = o > 0.97;
      person('handman', 196, f + 8, { face: 1, nod: lerp(0.26, 0.06, o), h1: [lerp(9, 34, o), lerp(-43, -64, o)], h2: done ? [30, -53] : [lerp(5, 16, hd), lerp(-40, -46, hd)], breath: br(now), ...RIM });
      const x = lerp(205, 230, o), y = lerp(f - 35, f - 56, o); // 袖子和那只手
      if (o < 0.96) { limb([[lerp(204, 214, o), lerp(f - 47, f - 58, o)], [x + 1, y]], '#a8a07a', 12); if (o > 0.2) { const k = 0.4 + 0.3 * q; oval(x + 7, y, 4.4 * k + 2, 3.4 * k + 2, '#8f6a52'); for (let n = 0; n < 4; n++) limb([[x + 8, y - 1], [x + 12, y + 1 + n * 1.6]], '#8f6a52', 1.8); } }
      else { limb([[212, f - 62], [222, f - 58]], '#a8a07a', 11); oval(231, f - 56, 5.4, 4.8, '#a26a44'); for (let n = 0; n < 5; n++) { const a = -1.25 + n * 0.52, l = lerp(5, 11, q); limb([[232, f - 56], [232 + Math.cos(a) * l, f - 56 + Math.sin(a) * l]], '#a26a44', 2.7); } glow(234, f - 56, 34, 0.5, LIGHT.rim); }
      person('scribe', 118, f + 4, { face: 1, h1: p.ask > 0.05 ? [lerp(12, 38, p.ask), lerp(-44, -66, p.ask)] : null, breath: br(now, 1) }); person('scribe2', 74, f + 8, { face: 1, breath: br(now, 2), nod: 0.04, h1: [12, -52] }); person('pharisee', 34, f + 6, { face: 1, breath: br(now, 3) }); person('peter', 334, f + 10, { face: -1, breath: br(now, 4), ...RIM }); person('levi', 372, f + 12, { face: -1, breath: br(now, 5) });
    });
  }
  /** 坑里的羊 */
  function pit({ now, p }) {
    const v = cam(p, now), u = p.up; sky('dusk', v, now, { sun: [90, 134, 18], hills: ['#7a5a62', '#8a6a5a'], y: 178 }); lens(v, 0.6, () => { flat(200, '#94885a'); S.house(330, 210, 1, 0.8, '#c4a27c', '#9f8060'); X.olive(40, 210, 0.8, now, 'dusk'); });
    lens(v, 1, () => {
      const G = 224; flat(G, '#a08c58'); poly([[176, G], [292, G], [280, 330], [190, 330]], '#5a4034'); poly([[176, G], [196, G], [206, 330], [190, 330]], '#7a5a44'); for (const [x, y] of [[214, 262], [262, 276], [240, 250], [272, 246]]) oval(x, y, 5, 3, '#6e5040'); limb([[172, G], [296, G]], '#c2ae74', 3);
      const sy = lerp(282, G - 2, u), q = Math.sin(now * 5) * (1 - u); S.sheep(lerp(236, 226, u), sy, 1.15, now, '#f2ead9', -1); // 羊
      put(176, G - 2, 1, () => { const L = 0.05; limb([[-88, -5], [-46, -8]], '#54626c', 13); limb([[-86, -4], [-94, -2]], '#a8714a', 6); limb([[-50, -11], [-8, -13]], '#6f7f8a', 21); limb([[-52, -10], [-52, -4]], '#c9a878', 6); oval(5, -19 + L, 10.6, 11, '#5a4a40'); oval(9, -16, 8.6, 9.6, '#a8714a'); poly([[12, -12], [19, -14], [17, -2], [10, -5]], '#5a4a40'); const hy = sy - G - 14; for (const d of [0, 7]) { limb([[-10 + d, -10], [18 + d, lerp(6, -14, u) + q], [36 + d, hy + 2]], d ? '#a8714a' : '#8f5c3c', 7); } limb([[-12, -11], [2, -5]], '#6f7f8a', 11); });
      person('boy12', 122, 262, { k: 0.72, face: 1, h1: u > 0.7 ? [16, -92] : [14, -76], h2: u > 0.7 ? [8, -90] : [10, -74], breath: br(now, 2) });
    });
  }
  function wall({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, late = B.set === 'wallB'; X.town(v, now, { time: late ? 'dusk' : 'day' });
    lens(v, 1, () => { if (!late) { person('scribe', 150, f + 2, { face: 1, lean: 0.18, h1: [22, -64 + Math.sin(now * 2.2) * 4], breath: br(now) }); person('scribe2', 206, f + 4, { face: -1, lean: 0.18, h1: [12, -56], breath: br(now, 1) }); person('elder', 178, f - 4, { face: 1, nod: 0.1, breath: br(now, 2) }); person('herodian', 240, f, { face: -1, lean: 0.12, breath: br(now, 3) }); } person('pharisee', 322, f + 4, { face: late ? 1 : -1, nod: 0.12 + 0.12 * p.near, h1: late ? [12, -76] : [13, -48], h2: late ? [9, -46] : [9, -46], breath: br(now, 4) }); });
  }

  // ── 以赛亚写的那个仆人 ──
  function follow({ now, p }) {
    const v = cam(p, now), Y = HILL.y, m = p.x < 0.98 ? now * 6 : null, d = lerp(-90, 0, p.x); X.hillside(v, now, { time: 'day', crowd: 0 });
    lens(v, 0.9, () => crowd(-420 + d, 110 + d, 226, 26, now, { k: 1.4, seed: 17, spread: 14, face: 1 })); lens(v, 1, () => { const jx = 280 + d; X.jesus(jx, Y(jx) + 2, now, { h: LIGHT.stand, lean: 0.14 }); for (const [n, [w, a]] of [['peter', 232], ['levi', 196], ['blind', 154], ['bleeder', 116], ['deaf', 78], ['widowp', 38]].entries()) person(w, a + d, Y(a + d) + (n % 2) * 7, { face: 1, step: m && m + n, breath: br(now, n), h1: n === 2 ? [28, -58] : null, ...(n < 2 ? RIM : {}) }); });
  }
  function isa({ now, p }) {
    const v = cam(p, now); X.house(v, now, { time: 'night', lit: 0.4 }); lens(v, 1, () => { box(0, 120, 60, 120, '#5e4234'); S.above(196, 200, 0.8 * p.k, now); person('isaiah', 170, 250, { sit: 1, seat: 22, face: 1, lean: 0.12, nod: -0.12, h1: [46, -46 + Math.sin(now * 4) * 1.4], h2: [36, -40], breath: br(now), rim: 0.6 * p.k, rimC: '255,240,200' }); box(142, 228, 40, 24, '#7d5a3e', 2); box(200, 212, 74, 6, '#8a6040', 2); for (const u of [206, 262]) box(u, 218, 6, 32, '#6b4a32'); scroll(236, 203, 1.1, 1); limb([[216, 203], [224, 190]], '#4a3a30', 2); });
  }
  function quiet({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor; X.town(v, now, { time: 'night', lit: 0.8, open: 0 }); lens(v, 1, () => { limb([[300, f + 14], [326, f + 14]], '#5a4a48', 1); put(306, f + 12, 1, () => { oval(0, -6, 17, 7, '#8a7a6a'); oval(15, -9, 6, 5, '#8a7a6a'); poly([[12, -13], [14, -19], [18, -13]], '#6a5c50'); limb([[-15, -5], [-24, -2]], '#8a7a6a', 3); }); X.jesus(p.x, f + 10, now, { h: LIGHT.stand, lean: 0.12, bright: 0.9 }); person('peter', p.x - 50, f + 8, { face: 1, step: moving(p, B, 'x', now) ? now * 5 : null, breath: br(now), ...RIM }); person('levi', p.x - 86, f + 12, { face: 1, step: moving(p, B, 'x', now) ? now * 5 + 1 : null, breath: br(now, 1), ...RIM }); });
  }
  function reed({ now, p }) {
    const v = cam(p, now), k = ramp(p.k, 0.3, 1); sky('dawn', v, now, { sun: [90, 130, 18], hills: ['#a08a8c', '#8f8a68'], y: 176 }); lens(v, 0.6, () => { box(-1500, 188, 3400, 500, '#7f93a8'); X.ripples(192, 220, now, 'dawn', 0.5, 24); });
    lens(v, 1, () => {
      flat(236, '#a08a5a'); const R = (x, h, n) => { const w = Math.sin(now * 0.9 + n) * 4; limb([[x, 262], [x + w * 0.4, 262 - h * 0.5], [x + w, 262 - h]], n % 2 ? '#7f9a50' : '#6a8646', 4); limb([[x + w * 0.3, 262 - h * 0.4], [x + 16 + w, 262 - h * 0.66]], '#8faa5c', 3); if (n % 3 === 0) oval(x + w, 262 - h - 9, 4, 12, '#8a5f3c'); }; for (let n = 0; n < 9; n++) R(-60 + n * 19, 118 + RN[n] * 34, n); for (let n = 0; n < 9; n++) R(300 + n * 19, 110 + RN[n + 9] * 40, n + 1);
      const a = lerp(1.75, 0.28, k), bx = 200, by = 206, w = Math.sin(now * 0.9) * 2, ex = bx + Math.sin(a) * 84 + w, ey = by - Math.cos(a) * 84; limb([[200, 262], [199, 236], [bx, by]], '#7f9a50', 6); limb([[bx, by], [lerp(bx, ex, 0.5) + 2, lerp(by, ey, 0.5)], [ex, ey]], '#7f9a50', 5.4); put(ex, ey, 1, () => oval(0, -9, 5, 14, '#8a5f3c'), a); for (const u of [-4, 0, 4]) limb([[bx - 4, by + u], [bx + 5, by + u + 2]], '#c9b06a', 1.6); limb([[199, 244], [172, 226]], '#8faa5c', 4);
      const tx = lerp(ex, bx, 0.45), ty = lerp(ey, by, 0.45); X.jesus(108, 266, now, { h: 118, lean: 0.25, to: [tx, ty + 6], grip: ramp(p.k, 0.05, 0.4) });
    });
  }
  function wick({ now, p }) {
    const v = cam(p, now), k = p.k, on = 0.05 + 0.75 * ramp(k, 0.55, 1); S.wash([X.mix('#0c0a18', '#2c1c2a', k), X.mix('#17121f', '#4a2e30', k)], -100, 220);
    lens(v, 1, () => { box(-1600, 214, 3600, 700, X.mix('#2a1f26', '#6b452f', k)); limb([[-1600, 214], [1900, 214]], X.mix('#4a3a3a', '#a57648', k), 3); glow(206, 176, 170, 0.6 * on); put(196, 216, 3, () => { poly([[-13, -8], [12, -9], [7, 0], [-7, 0]], X.mix('#5a3c30', '#c07a45', k)); limb([[-13, -8], [12, -9]], X.mix('#7a5a44', '#f0b451', k), 1.2); limb([[4, -8], [10, -11]], '#2a1c1a', 1.6); oval(10, -11.4, 1.5, 1.5, '#ff6a3a'); if (on > 0.2) { const h = 13 * on + Math.sin(now * 7) * 0.5; g.beginPath(); g.moveTo(10, -11 - h); g.quadraticCurveTo(14, -14, 10, -10.6); g.quadraticCurveTo(6, -14, 10, -11 - h); g.fillStyle = '#ffe3a0'; g.fill(); } });
      if (on < 0.6) { const q = []; for (let n = 0; n <= 12; n++) q.push([227 + Math.sin(now * 1.2 + n * 0.6) * n * 1.1, 178 - n * 9]); fade(0.5 * (1 - on), () => limb(q, '#a89ca0', 3)); }
      X.jesus(92, 250, now, { h: 150, bright: 0.85, lean: 0.12, to: [186, 158], grip: ramp(k, 0.05, 0.5), to2: [240, 134], grip2: ramp(k, 0.15, 0.6) }); });
  }
  function nations({ now, p }) {
    const v = cam(p, now), k = p.k; sky('dawn', v, now, { sun: null, hills: ['#a08a8c', '#a5865c'], y: 178 }); lens(v, 0.35, () => { glow(300, 150, 200 * k, 0.8 * k, '255,232,170'); X.jesus(300, 186, now, { h: 62, a: ramp(k, 0, 0.3), bright: 1.2 }); });
    lens(v, 1, () => { flat(226, '#b8955e'); poly([[250, 226], [330, 226], [170, 330], [-120, 330]], '#d8ba84'); for (const [n, [w, x, y]] of [['magus2', 40, 258], ['cyrene', 82, 250], ['foreign', 124, 262], ['magus3', 162, 250], ['centurion', 200, 262], ['samaritan', 236, 252]].entries()) person(w, x - (1 - k) * 60, y, { face: 1, step: k < 0.97 ? now * 5 + n : null, nod: -0.04, breath: br(now, n), rim: 0.7, rimC: LIGHT.rim }); });
  }

  // ── 街上的争论 ──
  function heal({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, u = ramp(p.k, 0.35, 0.8), a = p.arms; X.town(v, now, { crowd: 6, open: 0 });
    lens(v, 1, () => { X.jesus(238, f + 6, now, { h: LIGHT.stand, lean: -0.2 * Math.sin(Math.PI * p.k), to: [184, f - 84], grip: Math.sin(Math.PI * cl(p.k)) }); person('mute12', 168, f + 8, { face: 1, nod: lerp(0.34, -0.08, u), lean: lerp(0.12, 0, u), h1: u > 0.5 ? [26, -88] : [30, -56], h2: u > 0.5 ? [20, -84] : [22, -52], breath: br(now), ...RIM }); const m = u > 0.7; person('mourner', 126, f + 4, { face: 1, h1: m ? [12, -82] : [30, -62], h2: a > 0.4 ? [8, -80] : null, breath: br(now, 1) }); person('hired2', 88, f + 6, { face: 1, h1: a > 0.4 ? [18, -92 + Math.sin(now * 5) * 3] : null, breath: br(now, 2) }); person('woman', 50, f, { face: 1, h1: a > 0.4 ? [24, -76] : null, breath: br(now, 3) }); person('boy', 24, f + 8, { k: 0.72, face: 1, h1: a > 0.4 ? [18, -96] : null, breath: br(now, 4) }); person('peter', 292, f + 4, { face: -1, breath: br(now, 5), ...RIM }); person('john', 330, f + 2, { face: -1, breath: br(now, 6) }); });
  }
  function talk({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, ft = p.feet, T = p.turn; X.town(v, now, { crowd: 5, open: 0 });
    lens(v, 1, () => {
      const ex = B.p.cx === 74; person('scribe2', 26, f + 2, { face: 1, breath: br(now, 1), nod: 0.04 }); person('scribe', 66, f + 6, { face: ex ? -1 : 1, h1: p.say > 0.05 ? [lerp(12, 32, p.say), lerp(-44, -70, p.say) + Math.sin(now * 3) * 3 * p.say] : null, breath: br(now, 2) }); person('elder', 104, f + 1, { face: ex ? -1 : 1, h1: [12, -54], breath: br(now, 3) }); person('pharisee', lerp(140, 178, ramp(ft, 0, 1)), f + 12, { face: 1, nod: B.p.cx === 168 ? 0.32 : 0.04, step: ft > 0.03 && ft < 0.95 ? now * 5 : null, breath: br(now, 4) });
      X.jesus(252, f + 6, now, { h: LIGHT.stand, lean: -0.14 * T }); person('peter', 306, f + 4, { face: -1, breath: br(now, 5), ...RIM }); person('levi', 340, f + 8, { face: -1, breath: br(now, 6) * (B.p.cx === 330 ? 3 : 1), ...RIM }); person('mute12', 376, f + 4, { face: -1, h1: [12, -56], breath: br(now, 7) }); person('woman', 412, f + 6, { face: -1, breath: br(now, 8) });
    });
  }
  /** 两兄弟拆房子 */
  function brothers({ now, p }) {
    const v = cam(p, now), u = ramp(p.pull, 0, 0.6), d = ramp(p.fall, 0.55, 0.95), sh = u > 0.05 && d < 0.05 ? Math.sin(now * 16) * 1.6 : 0; sky('dusk', v, now, { sun: [60, 130, 18], hills: ['#7a5a62', '#8a6a5a'], y: 180 });
    lens(v, 1, () => {
      flat(236, '#b39468'); const W = '#cdb08a', D = '#a88c68'; box(150, 130 + d * 74, 100, 108 - d * 74, '#5a4038'); for (const f of [-1, 1]) put(200 + f * 58, 238, 1, () => { box(-15, -108, 30, 108, f > 0 ? D : W); for (let n = 0; n < 5; n++) limb([[-13, -20 - n * 20], [13, -20 - n * 20]], 'rgba(90,64,48,.35)', 1.6); }, f * (0.05 * u + 1.0 * d * 0.32)); 
      const by = lerp(126, 220, d); for (const f of [-1, 1]) { limb([[200 + f * 6 + sh, by + d * 6], [200 + f * (112 + 12 * u), lerp(148, 216, Math.max(u * 0.55, d))]], '#6b4a32', 9); } put(200 + sh, by - 6, 1, () => { poly([[-86, 6], [-80, -8], [80, -8], [86, 6]], '#a58a50'); for (let n = 0; n < 12; n++) limb([[-78 + n * 14, 4], [-74 + n * 14, 13]], '#7d6838', 2); if (u > 0.2) poly([[-4, -10], [6, -10], [2, 0], [8, 8], [-6, 8], [-1, 0]], '#4a3430'); }, d * 0.08);
      for (const [w, f, x] of [['bro1', 1, 78], ['bro2', -1, 322]]) if (d < 0.5) person(w, x - f * 10 * u, 250, { face: f, lean: -0.36 * u, h1: [30, lerp(-60, -72, u) + sh], h2: [24, lerp(-52, -64, u) + sh], breath: br(now, x) * 2 }); else person(w, x - f * 18, 254, { sit: 1, seat: 12, legs: 'cross', face: f, nod: 0.3, h1: [10, -46], breath: br(now, x) });
      if (d > 0.02) { for (let n = 0; n < 10; n++) box(120 + n * 17, 232 - RN[n] * 12 * d, 13, 10, n % 2 ? W : D, 2); for (let n = 0; n < 9; n++) { const q = Math.sin(Math.PI * cl(d)) * 0.6 + 0.15; oval(120 + n * 20, 222 - RN[n] * 40 * d, 30 * d + 2, 16 * d + 1, `rgba(214,188,150,${q * 0.7})`); } }
    });
  }
  /** 一座黑城从中间裂开 */
  function keep({ now, p }) {
    const v = cam(p, now), c = p.crack; S.wash(['#120f1e', '#3a1c2a', '#7a3a34'], -120, 210); lens(v, 0.4, () => S.ridge(196, 26, '#241a2c', 0.012, 1));
    lens(v, 0.8, () => { flat(214, '#1a1424'); for (const f of [-1, 1]) put(200 + f * 13 * c, 222, 1, () => { const X1 = (x) => f * x; box(Math.min(0, X1(96)), -110, 96, 110, '#2e2638'); for (let n = 0; n < 4; n++) box(X1(12 + n * 24) - 8, -122, 15, 14, '#2e2638'); box(X1(82) - 20, -154, 40, 154, '#383044'); for (let n = 0; n < 3; n++) box(X1(82) - 20 + n * 15, -165, 10, 12, '#383044'); for (const [x, y] of [[82, -124], [82, -90], [36, -84], [60, -52]]) box(X1(x) - 4, y, 8, 13, 'rgba(232,110,60,.75)', 3); poly([[0, 0], [0, -110], ...[-92, -70, -46, -22, 0].map((y, n) => [f * (n % 2 ? 9 : 2) * c, y])], '#120f1e'); }, f * 0.12 * c); if (c > 0.2) glow(200, 170, 90 * c, 0.6 * c, '232,96,50'); for (let n = 0; n < 10; n++) { const u = W1(now * 0.35 + RN[n]); if (c > 0.15) box(196 + (RN[n + 4] - 0.5) * 40, 120 + u * 100, 6, 6, '#3a3246', 1); } });
  }
  function strong({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, t = ramp(p.tie, 0.15, 0.45), c = ramp(p.carry, 0.45, 1); X.house(v, now, { time: 'day' });
    const chest = (x, y, k = 1) => put(x, y, k, () => { box(-22, -20, 44, 20, '#8a5a34', 2); g.beginPath(); g.ellipse(0, -20, 22, 10, 0, Math.PI, 0); g.fillStyle = '#a5703f'; g.fill(); for (const u of [-14, 0, 14]) limb([[u, -26], [u, 0]], '#e0b060', 2); box(-4, -18, 8, 8, '#f0c46a', 1); });
    lens(v, 1, () => {
      person('strongm', 236, f + 6, { k: 1.18, face: -1, sit: t, seat: lerp(30, 14, t), legs: t > 0.5 ? 'cross' : 'front', nod: 0.24 * t, h1: t > 0.3 ? [2, -22] : [24, -56], h2: t > 0.3 ? [-6, -22] : [10, -54], lean: 0.05 + 0.04 * Math.sin(now * 5) * t, breath: br(now) * 2 }); if (t < 0.3) { limb([[208, f + 8], [208, f - 116]], '#7a5236', 5); oval(208, f - 118, 8, 10, '#5a3a2a'); } if (t > 0.4) for (let n = 0; n < 5; n++) limb([[222, f - 18 - n * 7], [254, f - 15 - n * 7]], n % 2 ? '#d9c08a' : '#b99b60', 3.6);
      for (const [x, y] of [[310, f + 6], [356, f + 6], [334, f - 24]]) if (!(x === 310 && c > 0.02)) chest(x, y); const x = lerp(310, 34, c); if (c > 0.02) { const m = c < 0.97 ? now * 6 : null; person('thief', x + 30, f + 14, { face: -1, step: m, h1: [18, -56], h2: [10, -56], lean: -0.04 }); person('bearer4', x - 34, f + 14, { face: 1, step: m && m + 1, h1: [18, -56], h2: [10, -56] }); chest(x, f - 38, 1); } else if (t > 0.05) { person('thief', 290, f + 16, { face: -1, lean: 0.2, h1: [30, -50], h2: [24, -44], breath: br(now) }); }
    });
  }
  /** 好树坏树 */
  function tree({ now, p }) {
    const v = cam(p, now), k = p.k; sky('day', v, now, { sun: [200, 20, 15], hills: ['#a5a08c', '#94936a'], y: 180 });
    lens(v, 1, () => { flat(226, '#a9a85e'); const T = (x, good) => { limb([[x, 248], [x + (good ? 2 : -6), 196], [x, 150]], good ? '#7a5438' : '#5f5048', 15); limb([[x, 186], [x - 36, 148]], good ? '#7a5438' : '#5f5048', 7); limb([[x, 178], [x + 36, 138]], good ? '#7a5438' : '#5f5048', 7); for (const [a, b, r] of [[-44, 128, 30], [42, 120, 32], [0, 104, 38], [-18, 146, 24], [22, 148, 24]]) if (good || a !== 0) oval(x + a + Math.sin(now * 0.8 + a) * 1.2, b, r * (good ? 1.1 : 0.78), r * (good ? 0.86 : 0.55), good ? (a > 0 ? '#5f9a4c' : '#76b05a') : a > 0 ? '#8a8450' : '#7a7448'); for (const [n, [a, b]] of [[-50, 134], [-24, 116], [6, 96], [30, 118], [54, 128], [-8, 142], [34, 148]].entries()) { if (!good && n === 2) continue; const fell = !good && n % 3 === 0 ? ramp(k, 0.2, 0.7) : 0; oval(x + a, lerp(b, 250, fell), 6.4, 6.4, good ? '#d9413a' : '#6a4a3a'); if (good) oval(x + a - 2, b - 2, 1.8, 1.8, '#f6b0a0'); else oval(x + a + 1, lerp(b, 250, fell) + 1, 2.6, 2.6, '#2e2224'); } }; T(98, 1); T(306, 0);
      const h = ramp(k, 0.3, 0.7); person('farmer', 200, 254, { face: -1, breath: br(now), h1: [28, lerp(-50, -66, h)], h2: [22, lerp(-48, -60, h)], nod: 0.08 }); if (h > 0.3) { oval(170, 187, 7, 7, '#d9413a'); } }); 
  }
  /** 罐子：装的是什么，倒出来就是什么 */
  function jar({ now, p }) {
    const v = cam(p, now), k = ramp(p.k, 0.05, 0.4), k2 = ramp(p.k, 0.5, 0.85); X.bethany(v, now, { time: 'day' });
    lens(v, 1, () => { box(90, 214, 220, 8, '#9a6d47', 2); for (const u of [100, 292]) box(u, 220, 8, 36, '#6b4a32'); const J = (x, q, c, liquid) => { oval(x + 34, 210, 20, 5, '#e6d3ae'); oval(x + 34, 208.6, 16, 3.4 * cl(q * 2), liquid); if (q > 0.7) limb([[x + 27, 178], [x + 33, 190], [x + 33, 208]], liquid, 4 + Math.sin(now * 9) * 0.6); put(x, 206 - 16 * q, 1.3, () => { S.jar(0, 0, 1, c); }, 0.95 * q); }; J(128, k, '#c2713f', '#e9b93f'); J(228, k2, '#8f5a4a', '#7a2f3f'); person('woman2', 76, 252, { face: 1, h1: [lerp(24, 38, k), -58], h2: [20, -52], nod: 0.1, breath: br(now) }); });
  }
  /** 井边闲谈：每一句话变成一点亮，升上去，不散 */
  function sparks({ now, p }) {
    const v = cam(p, now), k = p.k; S.wash(['#171a44', '#4a3560', '#b8645a', '#eba56c'], -120, 206); lens(v, 0.4, () => S.ridge(190, 20, '#5a4058', 0.012, 2)); lens(v, 0.7, () => { flat(208, '#6e5060'); for (let n = 0; n < 9; n++) S.house(-260 + n * 90, 212, 0.9 + (n % 3) * 0.15, 0.7, '#8a6a64', '#6e5250'); });
    lens(v, 1, () => { flat(232, '#8a6a58'); S.well(200, 256, 1.25); const F4 = [['woman', 148, 1], ['woman2', 252, -1], ['man2', 100, 1], ['man', 300, -1], ['hired2', 342, -1]]; for (const [n, [w, x, d]] of F4.entries()) person(w, x, 254 + (n % 2) * 6, { face: d, h1: [22, -56 - Math.max(0, Math.sin(now * 2.4 + n * 1.7)) * 16], nod: 0.05 * Math.sin(now * 3 + n), breath: br(now, n) }); for (let n = 0; n < 60; n++) { const t = k * 1.25 - (n / 60) * 0.9; if (t <= 0) continue; const [, x, d] = F4[n % 5], u = cl(t * 2.6), tx = -40 + ((n * 0.618034) % 1) * 480, ty = -10 + RN[n + 20] * 110; const X0 = lerp(x + d * 14, tx, u * u), Y0 = lerp(158, ty, Math.sqrt(u)); oval(X0, Y0, 1.9, 1.9, '#ffe2a0'); if (n % 4 === 0) glow(X0, Y0, 11, 0.6); } });
  }

  // ── 约拿、尼尼微、南方的女王 ──
  function fish({ now, p }) {
    const v = cam(p, now), d = p.deep, u = ramp(d, 0.55, 0.85); if (u < 0.98) { S.wash(['#1d5a7a', '#123a5a', '#0a1f3a'], -120, 260); lens(v, 0.6, () => { for (let n = 0; n < 5; n++) poly([[60 + n * 70, -200], [90 + n * 70, -200], [30 + n * 60, 330], [-20 + n * 60, 330]], 'rgba(160,214,226,.07)'); });
      lens(v, 1, () => { const y = 150 + Math.sin(now * 0.7) * 5, t = Math.sin(now * 1.4) * 10; g.beginPath(); g.moveTo(56, y + 6); g.bezierCurveTo(70, y - 74, 210, y - 92, 296, y - 24); g.quadraticCurveTo(326, y - 6, 352, y - 34 + t); g.quadraticCurveTo(360, y - 2, 350, y + 30 + t); g.quadraticCurveTo(320, y + 8, 292, y + 20); g.bezierCurveTo(210, y + 74, 80, y + 70, 56, y + 6); g.fillStyle = '#2f4f74'; g.fill(); g.beginPath(); g.moveTo(58, y + 14); g.bezierCurveTo(90, y + 66, 210, y + 70, 290, y + 21); g.bezierCurveTo(210, y + 40, 110, y + 40, 58, y + 14); g.fillStyle = '#8fa9ba'; g.fill(); oval(92, y - 12, 5, 5, '#e8f0f0'); oval(91, y - 12, 2.6, 2.6, '#14202d'); poly([[150, y + 40], [196, y + 44], [180, y + 78 + t * 0.6]], '#26425f'); g.beginPath(); g.ellipse(196, y - 2, 62, 38, 0, 0, 6.283); g.fillStyle = '#1a2a44'; g.fill(); for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(160 + n * 18, y - 2, 34, -1, 1); g.strokeStyle = 'rgba(140,164,190,.25)'; g.lineWidth = 2.6; g.stroke(); } glow(196, y + 6, 62, 0.6, '255,206,130'); person('jonah', 190, y + 32, { k: 0.56, sit: 1, seat: 12, legs: 'cross', face: 1, lean: 0.3, nod: 0.3, h1: [24, -44], h2: [18, -40], breath: br(now) }); for (let n = 0; n < 12; n++) { const q = W1(now * 0.16 + RN[n]); oval(50 + RN[n + 5] * 300 + Math.sin(now + n) * 4, 280 - q * 330, 1.6 + RN[n] * 2, 1.6 + RN[n] * 2, 'rgba(200,232,240,.45)'); } }); }
    if (u > 0.02) fade(u, () => { S.wash(['#2a1f26', '#1c151d', '#120e15'], -120, 260); lens(v, 1, () => { box(-1600, -900, 3600, 940, '#4a3a5a'); poly([[-1600, 44], [1900, 44], [1900, 20], [260, 34], [120, 22], [-1600, 30]], '#5a4a3a'); for (let n = 0; n < 34; n++) { const x = -200 + RN[n] * 800, y = 66 + RN[n + 40] * 200; if (Math.hypot(x - 200, y - 184) > 76) poly([[x - 14, y + 5], [x - 8, y - 8], [x + 9, y - 9], [x + 15, y + 4], [x + 2, y + 10]], n % 2 ? '#33272e' : '#3b2e33'); } for (let n = 0; n < 3; n++) limb([[-300, 90 + n * 66], [60, 82 + n * 66], [340, 96 + n * 66], [700, 86 + n * 66]], 'rgba(120,96,84,.16)', 3); g.beginPath(); g.ellipse(200, 190, 72, 40, 0, 0, 6.283); g.fillStyle = '#0c0910'; g.fill(); X.jesus(200, 214, now, { h: 92, sleep: 1, bright: 0.75 }); }); });
  }
  function nineveh({ now, p }) {
    const v = cam(p, now), k = p.k; sky('dusk', v, now, { sun: [70, 120, 18], hills: ['#7a5a62', '#8a6a5a'], y: 180 });
    lens(v, 0.6, () => { box(-1500, 96, 3400, 120, '#b98a62'); for (let n = -30; n < 44; n++) box(n * 40, 84, 24, 14, '#b98a62'); for (const x of [100, 300]) { box(x - 28, 44, 56, 172, '#c99a6c'); for (let n = 0; n < 3; n++) box(x - 28 + n * 21, 32, 14, 14, '#c99a6c'); limb([[x - 28, 70], [x + 28, 70]], '#4f7f9a', 6); limb([[x - 28, 84], [x + 28, 84]], '#e0b060', 3); } poly([[160, 216], [160, 128], [180, 104], [220, 104], [240, 128], [240, 216]], '#4a322e'); });
    lens(v, 1, () => { flat(228, '#c09a6c'); person('jonah', 112, 252, { face: 1, h1: [28, -84], breath: br(now) }); for (const [n, w] of ['foreign', 'magus3', 'servant', 'woman', 'hired'].entries()) { const x = 196 + n * 40, q = ramp(k, 0.1 + n * 0.12, 0.5 + n * 0.12); if (q < 0.1) person(w, x, 250 + (n % 2) * 8, { face: -1, breath: br(now, n) }); else X.kneel(w, x, 250 + (n % 2) * 8, { face: -1, lean: 0.4 * q, nod: 0.4 * q, h1: [lerp(22, 14, q), lerp(-40, -48, q)], h2: [lerp(18, 10, q), lerp(-36, -46, q)] }); } person('ninevehking', 404, 246, { face: -1, nod: 0.4 * k, h1: [12, -52], breath: br(now, 9) }); for (let n = 0; n < 14; n++) { const u = W1(now * 0.25 + RN[n]); oval(200 + RN[n + 3] * 190, 160 + u * 90, 1.8, 1.8, `rgba(120,110,110,${0.6 * k})`); } });
  }
  function queen({ now, p }) {
    const v = cam(p, now), x = lerp(-60, 60, p.x); X.desert(v, now, { time: 'dusk', wind: 1 }); lens(v, 0.4, () => { X.A.holy(420, 200, 0.34, 'dusk'); });
    lens(v, 1, () => { for (const [d, k] of [[200, 1.15], [78, 1.1], [-44, 1.1], [-160, 1.05]]) S.camel(x + d, 252, k, now + d, { go: 1, load: d === 200 ? 0 : 1 }); person('sheba', x + 196, 178, { k: 0.8, sit: 1, seat: 12, face: 1, h1: [22, -34], breath: br(now) }); limb([[x + 178, 176], [x + 178, 74]], '#8a5a34', 3); poly([[x + 146, 86], [x + 180, 62], [x + 230, 86]], '#b8433a'); limb([[x + 146, 86], [x + 230, 86]], '#f0c46a', 3); person('ethiopian', x + 262, 254, { face: 1, step: now * 5, breath: br(now, 2) }); S.staff(x + 278, 254, 92); person('magus2', x + 18, 258, { face: 1, step: now * 5 + 1 }); });
  }
  function wander({ now, p }) {
    const v = cam(p, now); X.desert(v, now, { time: 'day', wind: 1 }); lens(v, 1, () => { for (let m = 0; m < 3; m++) { const cx = 96 + m * 110 + Math.sin(now * 0.4 + m * 2) * 26, b = 250 - (m % 2) * 8; for (let n = 0; n < 8; n++) { const u = n / 8, w = 4 + u * 20; g.beginPath(); g.ellipse(cx + Math.sin(now * 2 + n * 0.7 + m) * 5 * u, b - u * 92, w, w * 0.24, 0, now * 5 + n, now * 5 + n + 4.4); g.strokeStyle = `rgba(150,112,76,${0.65 - u * 0.4})`; g.lineWidth = 2.6; g.stroke(); } } put(330, 252, 0.95, () => { oval(0, -24, 30, 8, '#8c7660'); box(-30, -24, 60, 24, '#a89078', 4); oval(0, -24, 23, 5, '#d8b482'); }); });
  }
  /** 打扫干净的空屋子，门开了，暗进来 */
  function house7({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, k = ramp(p.k, 0.45, 1), o = ramp(p.k, 0.3, 0.5); X.house(v, now, { time: 'dusk', lit: 1 - k });
    lens(v, 1, () => { put(330, f + 4, 1, () => { limb([[0, 0], [14, -80]], '#8a6040', 3); for (let n = 0; n < 7; n++) limb([[1, -8], [-9 + n * 3, 8]], '#c9a04a', 2); }); if (o < 0.97) { box(0, 120, 60 * (1 - o), 120, '#6e4a34'); } if (k > 0.01) for (let n = 0; n < 8; n++) { const u = cl(k * 1.5 - n * 0.07); if (u > 0.02) poly([[5 + n * 7, f - 2], [9 + n * 7, f - 2], [lerp(9 + n * 7, 76 + n * 44, u), lerp(f, f + 52, u)], [lerp(5 + n * 7, 46 + n * 44, u), lerp(f, f + 52, u)]], 'rgba(10,5,20,.8)'); } }); X.dim(0.42 * k, '12,8,26');
  }

  // ── 屋里屋外 ──
  function room({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, t = p.tell; X.house(v, now, { time: 'day' });
    lens(v, 1, () => {
      g.save(); g.beginPath(); g.rect(0, 100, 60, 142); g.clip(); person('jbrother', 4, f - 6, { face: 1, breath: br(now, 1) }); person('mary', 36, f, { face: 1, breath: br(now), h1: [13, -52], nod: -0.04 }); g.restore();
      person('hired2', lerp(66, 128, t), f + 4, { face: 1, step: t > 0.02 && t < 0.97 ? now * 7 : null, lean: 0.14, h1: [-20, -66], breath: br(now, 2) }); X.jesus(194, f + 6, now, { h: LIGHT.stand, lean: 0.16 * p.point, to: [252, f - 60], grip: p.point });
      const u = p.up; for (const [n, [w, x, y]] of [['andrew', 252, 2], ['john', 292, 3], ['thomas', 334, 1], ['james', 372, 4]].entries()) sit(w, x, f + y, -1, now, { ...RIM, nod: -0.06 * u }); for (const [w, x] of [['peter', 272], ['levi', 316]]) sit(w, x, f + 24, -1, now, { ...RIM, nod: -0.08 * u, h1: u > 0.3 ? [10, -52] : null }); for (const [w, x] of [['woman2', 84], ['deaf', 128]]) sit(w, x, f + 26, 1, now, { ...RIM });
    });
  }
  function door({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, D = TOWN.door, c = p.call; X.town(v, now, { time: 'dusk', open: 1, lit: 1, crowd: 0 });
    lens(v, 1, () => { g.save(); g.beginPath(); g.rect(D - 24, 118, 53, 120); g.clip(); X.jesus(D + 14, f - 10, now, { h: 92 }); person('andrew', D - 10, f - 2, { k: 0.8, sit: 1, seat: 12, legs: 'cross', face: 1 }); g.restore();
      const back = c > 0.3 && Math.sin(now * 0.8) > 0.2; person('pharisee', 186, f + 8, { face: back ? -1 : 1, nod: 0.05, h1: [12, -50], breath: br(now), ...RIM });
      for (const [n, [w, x]] of [['scribe', -8], ['scribe2', -48]].entries()) person(w, x, f + 4 + n * 4, { face: n && c < 0.5 ? -1 : 1, h1: n ? null : [24, -84 + Math.sin(now * 4) * 6 * c], breath: br(now, n + 2) }); });
  }
  function lake({ now, p }) {
    const v = cam(p, now), k = p.k; X.lake(v, now, { boat: 1, nets: 1 }); lens(v, 0.9, () => { crowd(lerp(-500, -260, k), lerp(-200, 90, k), 232, 8 + Math.round(16 * k), now, { k: 1.5, seed: 4, spread: 9, face: 1 }); crowd(lerp(620, 350, k), lerp(900, 640, k), 232, 6 + Math.round(12 * k), now, { k: 1.5, seed: 31, spread: 9, face: -1 }); });
    lens(v, 1, () => { X.jesus(210, LAKE.floor + 4, now, { h: lerp(LIGHT.stand, LIGHT.sit, ramp(k, 0.1, 0.5)) }); const m = k < 0.95 ? now * 6 : null; for (const [n, [w, a, b, d]] of [['peter', 150, 158, 1], ['levi', 90, 116, 1], ['woman', -80, 72, 1], ['boy', 420, 262, -1], ['widowp', 480, 300, -1], ['shepherd', 520, 344, -1]].entries()) { const x = lerp(a, b, k); if (m) person(w, x, 252 + (n % 2) * 6, { k: w === 'boy' ? 0.72 : 1, face: d, step: n > 1 ? m + n : null, breath: br(now, n), ...(n < 2 ? RIM : {}) }); else sit(w, x, 256 + (n % 2) * 6, d, now, { k: w === 'boy' ? 0.72 : 1, ...RIM }); } });
  }
  return { study, tidy, wheat, wheatB: wheat, david, priests, syn, synB: syn, synC: syn, pit, wall, wallB: wall, follow, isa, quiet, reed, wick, nations, heal, talk, brothers, keep, strong, tree, jar, sparks, fish, nineveh, queen, wander, house7, room, door, lake };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
