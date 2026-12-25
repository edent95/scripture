// 《奥义书》第 3 章（羯陀奥义书上半），「讲成故事」：父亲把没用的老牛送人，一句气话把儿子也「送给死神」。那支凯多真的去了，等了三夜，换来三个愿望，第三个死神求他换一个。
// 院子、宫门、厅堂、马车和两个人的长相都在 upanishad-stage.js；这里只有本章自己的场面（床、洞、桥、瞎子的路……）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BOY, KATHA, YAMA, upStage } from './upanishad-stage.js';
import { RN, chain } from './people.js';

const hallAt = { cx: 200, cy: 150, z: 1, say: 0, ask: 0, lean: 0, up: 0, cup: 0, om: 0, kid: 0, glow1: 0, chest: 0 };
const START = {
  yard: { cx: 200, cy: 150, z: 0.9, haul: 0, cow: 0, bx: 122, back: 0, touch: 0, turn: 0, arm: 0, out: 0 },
  leave: { cx: 230, cy: 150, z: 1.05, go: 0 },
  grain: { cx: 200, cy: 160, z: 1.05, t: 0 },
  arrive: { cx: 160, cy: 120, z: 0.62, x: -130 },
  gate: { cx: 200, cy: 150, z: 1, lit: 1, open: 0, kx: 232, wind: 0, day: 0, yx: -120, bow: 0, stand: 0, pour: 0 },
  think: { cx: 214, cy: 160, z: 1.2 }, sleep: { cx: 150, cy: 160, z: 1.1 },
  heaven: { cx: 200, cy: 150, z: 0.95 },
  hall: { ...hallAt }, hallB: { ...hallAt, cx: 250, z: 1.4 }, hallC: { ...hallAt }, hallD: { ...hallAt, cx: 250, z: 1.5, say: 1 }, hallE: { ...hallAt },
  court: { cx: 200, cy: 160, z: 1, build: 0, fire: 0, tell: 0, gift: 0 },
  bed: { cx: 200, cy: 160, z: 1 },
  doors: { cx: 200, cy: 150, z: 1, d1: 0, d2: 0, d3: 0, dx: 230, girls: 0 },
  shut: { cx: 200, cy: 150, z: 1, d1: 1, d2: 1, d3: 1, x: 118 },
  oldcow: { cx: 200, cy: 170, z: 1.2, old: 0 },
  sink: { cx: 200, cy: 170, z: 1.1, down: 0 },
  blind: { cx: 200, cy: 160, z: 1.3, ring: 0 },
  crowd: { cx: 200, cy: 160, z: 1 },
  cave: { cx: 200, cy: 150, z: 0.9, x: 40, lit: 0 },
  pot: { cx: 200, cy: 160, z: 1.2, fall: 0 }, blade: { cx: 200, cy: 150, z: 1.2, cut: 0 },
  vast: { cx: 130, cy: 170, z: 1.5, far: 0 },
  books: { cx: 160, cy: 170, z: 1.3, pick: 0 },
  rice: { cx: 200, cy: 170, z: 1.5, pour: 0 },
  bridge: { cx: 170, cy: 160, z: 1.1, x: 60 },
  car: { cx: 200, cy: 160, z: 0.95, wild: 0, go: 0 }, carB: { cx: 200, cy: 160, z: 1.1, wild: 0, go: 1 },
  end: { cx: 200, cy: 150, z: 1.2, far: 0 },
  tower: { cx: 200, cy: 200, z: 1.2, n: 0 },
  razor: { cx: 170, cy: 170, z: 1.4, len: 0 }, razorB: { cx: 200, cy: 150, z: 0.9, len: 1 },
  tell: { cx: 200, cy: 170, z: 1.1 },
};
export const BEATS = chain(START, [
  ['祭火烧了一整天', 'yard', 8, { haul: 1, cx: 214, cy: 150, z: 0.98 }],
  ['他的儿子那支凯多站在', 'yard', 7, { cx: 150, cy: 172, z: 1.9 }],
  ['最后牵出来的是牛', 'yard', 8, { cow: 1, cx: 200, cy: 164, z: 1.08 }],
  ['奶已经挤干了', 'yard', 8, { touch: 1, cx: 156, cy: 194, z: 2.2 }],
  ['爸爸，你要把我送给谁', 'yard', 8, { touch: 0, cow: 2, bx: 186, cx: 216, cy: 172, z: 1.9 }],
  ['父亲猛地转过身', 'yard', 6, { turn: 1, arm: 1, back: 1, cx: 214, cy: 156, z: 1.35 }],
  ['那支凯多没有哭', 'yard', 7, { arm: 0.3, cx: 186, cy: 178, z: 2.7 }],
  ['凡人像庄稼一样成熟', 'grain', 9, { t: 1, cx: 200, cy: 152, z: 1.2 }],
  ['父亲说过的话，要算数', 'leave', 7, { go: 1, cx: 262, cy: 156, z: 0.95 }],
  ['后来路上没有人了', 'arrive', 9, { x: 112, cx: 190, cy: 122, z: 0.72 }],
  ['开门的是个看门的老人', 'gate', 8, { open: 1, cx: 214, cy: 158, z: 1.3 }],
  ['第一夜', 'gate', 7, { open: 0, lit: 0.9, cx: 190, cy: 184, z: 2.3 }],
  ['第二夜', 'gate', 7, { lit: 0.08, wind: 1, cx: 196, cy: 172, z: 1.7 }],
  ['看门的老人坐不住了', 'gate', 7, { lit: 1, wind: 0, open: 1, cx: 212, cy: 164, z: 1.5 }],
  ['远处有了脚步声', 'gate', 8, { yx: 58, kx: 118, cx: 122, cy: 148, z: 1.12, day: 0.4 }],
  ['弯下了腰', 'gate', 7, { yx: 116, bow: 1, kx: 252, cx: 154, cy: 168, z: 1.75, day: 0.6 }],
  ['他亲手给孩子倒了水', 'gate', 8, { yx: 120, bow: 0.55, pour: 1, cx: 170, cy: 184, z: 2.6, day: 0.7 }],
  ['是院子里父亲的背影', 'think', 7, { cx: 250, cy: 164, z: 1.7 }],
  ['他夜里会睡得安稳', 'sleep', 7, { cx: 108, cy: 178, z: 1.8 }],
  ['一点恐惧也没有', 'heaven', 8, { cx: 200, cy: 158, z: 1.15 }],
  ['用什么砖', 'court', 9, { build: 1, cx: 204, cy: 180, z: 1.6 }],
  ['从头说了一遍', 'court', 7, { tell: 1, cx: 150, cy: 180, z: 1.9 }],
  ['火点着了', 'court', 7, { tell: 0, fire: 1, cx: 200, cy: 146, z: 0.95 }],
  ['收下这条五颜六色的链子吧', 'court', 8, { gift: 1, cx: 214, cy: 156, z: 1.7 }],
  ['那支凯多没有马上开口', 'hall', 8, { ask: 0.6, cx: 138, cy: 186, z: 2.4 }],
  ['一张床空了', 'bed', 8, { cx: 190, cy: 176, z: 1.6 }],
  ['死神手里的杯子停住了', 'hallB', 8, { cup: 1, cx: 268, cy: 160, z: 2.1 }],
  ['死神在求一个孩子', 'hallB', 8, { cup: 0, lean: 1, say: 0.9, cx: 200, cy: 168, z: 1.45 }],
  ['推开了厅堂里的第一道门', 'doors', 8, { d1: 1, dx: 142, cx: 96, cy: 164, z: 1.9 }],
  ['第二道门里', 'doors', 8, { d2: 1, dx: 262, cx: 206, cy: 162, z: 2 }],
  ['第三道门里响起了琴声', 'doors', 8, { d3: 1, dx: 398, girls: 1, cx: 300, cy: 164, z: 1.5 }],
  ['三道门全开着', 'doors', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['想起了院子里的老牛', 'oldcow', 8, { old: 1, cx: 200, cy: 180, z: 1.5 }],
  ['把第一道门关上了', 'shut', 7, { d1: 0, cx: 104, cy: 166, z: 1.8 }],
  ['第二道门也关上了', 'shut', 8, { d2: 0, d3: 0, x: 312, cx: 226, cy: 152, z: 1.05 }],
  ['厅堂里只剩下那一盏灯', 'hallC', 7, { cx: 186, cy: 168, z: 1.5 }],
  ['好的是一回事，舒服的是另一回事', 'hallC', 7, { say: 1, cx: 252, cy: 162, z: 1.85 }],
  ['许多人都沉没在里面', 'sink', 8, { down: 1, cx: 200, cy: 180, z: 1.35 }],
  ['看不清的人是什么样子', 'blind', 8, { cx: 220, cy: 166, z: 1.45 }],
  ['走在最前面的那个，眼睛也看不见', 'blind', 9, { ring: 1, cx: 200, cy: 190, z: 1.12 }],
  ['很多人连听都听不到它', 'crowd', 8, { cx: 216, cy: 172, z: 1.35 }],
  ['那支凯多想着那个洞', 'cave', 8, { x: 226, lit: 1, cx: 246, cy: 172, z: 1.55 }],
  ['那支凯多的屋门是敞开的', 'hallD', 7, { glow1: 1, cx: 150, cy: 160, z: 1.25 }],
  ['这个音在厅堂里响起来', 'hallD', 8, { ask: 0, om: 1, cx: 200, cy: 146, z: 1.02 }],
  ['那支凯多等的那一句来了', 'pot', 8, { fall: 1, cx: 200, cy: 180, z: 1.6 }],
  ['杀人的人以为自己杀了人', 'blade', 8, { cut: 1, cx: 200, cy: 156, z: 1.5 }],
  ['低头看自己的胸口', 'hallE', 7, { chest: 1, cx: 132, cy: 190, z: 3 }],
  ['坐着，却走到远方', 'vast', 9, { far: 1, cx: 220, cy: 140, z: 0.9 }],
  ['那么用功去学呢', 'books', 9, { pick: 1, cx: 214, cy: 172, z: 1.15 }],
  ['死亡是浇在饭上的汤汁', 'rice', 8, { pour: 1, cx: 200, cy: 186, z: 1.9 }],
  ['死神又说起刚才那堆火', 'bridge', 8, { x: 210, cx: 226, cy: 160, z: 1.2 }],
  ['死神讲了一辆马车', 'car', 9, { go: 1, cx: 200, cy: 168, z: 1.2 }],
  ['车夫要是打瞌睡', 'car', 9, { go: 1, wild: 1, cx: 214, cy: 168, z: 1.32 }],
  ['另一辆车，车夫醒着', 'carB', 8, { cx: 186, cy: 170, z: 1.75 }],
  ['能走到路的尽头', 'end', 8, { far: 1, cx: 200, cy: 140, z: 1 }],
  ['路的尽头在哪里', 'tower', 9, { n: 6, cx: 200, cy: 70, z: 0.74 }],
  ['死神忽然站了起来', 'hallE', 6, { chest: 0, up: 1, kid: 1, say: 1, cx: 230, cy: 142, z: 1.35 }],
  ['一条细细的亮光', 'razor', 9, { len: 1, cx: 230, cy: 150, z: 1.02 }],
  ['很久以后，还有人在祭祖的晚上', 'tell', 8, { cx: 200, cy: 180, z: 1.45 }],
  ['可是那天夜里，故事还没有完', 'razorB', 8, { cx: 128, cy: 168, z: 1.75 }],
]);

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more }), bare = { top: null, gown: 0 };
const FOLK = {
  girl: P('#c08a62', '#231a20', '#f3c25a', '#d39c38', '#c2413c', { top: '#e8736a', bun: 1, veil: '#fbe3c0' }), girl2: P('#b57c55', '#1f1820', '#7cc4c0', '#5a9f9c', '#f0b451', { top: '#3a979c', bun: 1 }), girl3: P('#c08a62', '#2a1c20', '#e98aa0', '#c46a82', '#f4cf7d', { top: '#c94a68', bun: 1 }),
  lead: P('#a26a44', '#241b20', '#7a5a8a', '#5e446c', '#f0b451', { turban: '#e9b44c', top: '#8f6aa0' }), blind2: P('#94603d', '#5a4a42', '#c9a26a', '#a8824e', '#5f8f7a', { ...bare, beard: '#5a4a42' }), blind3: P('#a87048', '#1f1820', '#c94a68', '#a23753', '#f0b451', { veil: '#e8909e', bun: 1 }), blind4: P('#a26a44', '#241b20', '#dccba0', '#b8a678', '#8a5a34', { ...bare, turban: '#b9763f' }),
  sage: P('#a56d47', '#f3efe6', '#e7d6ae', '#c4b083', '#c9803a', { ...bare, robe: 1, beard: 1, bun: 1 }), kid2: P('#a87048', '#1f1820', '#e9b357', '#c9913d', '#5f8f7a', { ...bare }), kid3: P('#9a633f', '#1f1820', '#4a86a8', '#366a88', '#f0b451', { bun: 1 }),
  wife: P('#a87048', '#2a2024', '#8fa6b8', '#6f8698', '#e8dcc2', { veil: '#c9d6de', bun: 1 }), son: P('#9a623f', '#241b20', '#d9c49a', '#b8a276', '#7a5a4a', { ...bare }),
  scholar: P('#ab7349', '#8d857f', '#f2e8d2', '#cfc3a6', '#8c3340', { ...bare, beard: '#8d857f', bun: 1, robe: 1 }), scholar2: P('#9a623f', '#241b20', '#e6d3a4', '#c2ad7c', '#2f6b8f', { ...bare, bun: 1, robe: 1 }), farmer2: P('#a56b45', '#241b20', '#dccba0', '#b8a678', '#4f8a62', { ...bare, turban: '#e7d6ae' }),
};

const sets = (K) => {
  const S = upStage(K, FOLK), { g } = K, { poly, limb, box, oval, glow, put, wash, lens, person, blaze, oil, tree, arch, cam, curve, shape, flat, sky, u1, self, cow, jug, stool, bed, yard, gateway, hall, talk, car5 } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const beads = (pts, a = 1) => { const C = ['#c2413c', '#3a979c', '#f0b451', '#8a62a8', '#6f9f5a', '#fdf3de']; for (let n = 0; n <= 16; n++) { const t = n / 16, [a0, a1, a2] = pts, x = (1 - t) ** 2 * a0[0] + 2 * t * (1 - t) * a1[0] + t * t * a2[0], y = (1 - t) ** 2 * a0[1] + 2 * t * (1 - t) * a1[1] + t * t * a2[1]; oval(x, y, 3 * a, 3 * a, C[n % 6]); } };
  const father = (x, now, o = {}) => person('father', x, 236, { breath: br(now), ...o });
  const boy = (x, y, now, o = {}) => person('naci', x, y, { k: BOY, breath: br(now, 1), ...o });

  /** 门里的三样：牲口金子 / 土地 / 歌舞 */
  const riches = (now) => { wash(['#f6d58e', '#e9a858'], -120, 0); box(-40, -30, 80, 40, '#c98a4a'); put(-8, -22, 0.7, () => S.tusker(0, 0, 1, '#8b86a0')); put(7, -8, 0.36, () => S.kanthaka(0, 0, 1, now, { saddle: 0, rein: 0 })); for (let n = 0; n < 16; n++) oval(-26 + (n % 6) * 8 + (n > 5) * 4 + (n > 10) * 4, -2 - Math.floor(n / 6) * 5, 5, 3, n % 2 ? '#ffd76a' : '#f0b030'); for (let n = 0; n < 5; n++) oval(-24 + n * 12, -9 - (n % 2) * 6 + Math.sin(now * 3 + n * 2), 1.3, 1.3, '#fffbe0'); };
  const land = (now) => { wash(['#7fc0cc', '#f7dca0'], -120, -50); oval(16, -92, 8, 8, '#fff3c4'); for (let r = 0; r < 6; r++) poly([[-40, -56 + r * 10], [40, -60 + r * 10], [40, 10], [-40, 10]], ['#9cbf7a', '#d9b654', '#e9c66a', '#c9a044', '#e2b850', '#b98f3c'][r]); poly([[-4, -58], [2, -58], [18, 6], [-16, 6]], '#f3e0b0'); for (const [x, y, k] of [[-20, -46, 0.16], [24, -42, 0.2], [-24, -22, 0.3]]) tree(x, y, k, '#d9803a', '#b9602c'); };
  const music = (now) => { wash(['#c25a78', '#f3b08a'], -120, 0); for (let n = 0; n < 5; n++) oval(-24 + n * 12, -96 + (n % 2) * 9 + Math.sin(now * 1.5 + n), 3.4, 4.4, '#ffe3a0'); box(-40, -5, 80, 12, '#8f3f50'); };
  const doorView = (now) => [() => riches(now), () => land(now), () => music(now)];
  const girls = (now, a) => { if (a <= 0.02) return; [['girl', 330, 300], ['girl2', 318, 262], ['girl3', 326, 344]].forEach(([w, x0, x1], n) => { const q = ramp(a, n * 0.12, 0.7 + n * 0.12), x = lerp(x0, x1, q), y = lerp(222, 240, q), sw = Math.sin(now * 2 + n * 2), mv = q > 0.02 && q < 0.98; if (q <= 0.01) return; person(w, x, y, { k: 0.86, face: n === 2 ? 1 : -1, step: mv ? now * 4 : null, lean: sw * 0.05, h1: n === 1 ? [20, -58] : [26, -88 + sw * 6], h2: n === 1 ? [26, -50] : [-20, -72 - sw * 6] }); if (n === 1) S.harp(x - 22, y - 38, 0.86, -1); }); };
  const swordAt = (x, y, h, r) => S.sword(x, y, h, r);

  const road = (v, now, roll, { t = 'day' } = {}) => {
    sky(t, v, now, { sun: [310, t === 'day' ? 34 : 128, 18], y: 192, hills: ['#9fb8b8', '#8fae8e'] });
    lens(v, 0.6, () => { flat(200, '#b8c284'); const w = 96, j = Math.floor((roll * 0.5) / w), r = (((roll * 0.5) % w) + w) % w; for (let n = -7; n < 14; n++) tree(n * w - r + RN[(((n + j) % 50) + 50) % 50] * 30, 207, 0.5, '#6f9f74', '#5a8862'); });
    lens(v, 1, () => { flat(218, '#a9b872'); box(-1600, 224, 3600, 44, '#e0bd8a'); limb([[-1600, 224], [2000, 224]], '#c9a26c', 3); for (let n = 0; n < 50; n++) { const x = -700 + ((((n * 71.3 - roll) % 1800) + 1800) % 1800); oval(x, 230 + RN[n] * 34, 7, 1.8, '#cda776'); if (n % 2) limb([[x, 219], [x + 3, 210]], '#7f9a52', 2.4); } });
  };

  const seat = (alias = 0) => ({ now, p, B }) => {
    const v = cam(p, now); hall(v, now, { lamp: 1, shake: p.om, open: [p.glow1, 0, 0], inside: [() => { wash(['#fff1c0', '#ffd27a'], -120, 0); }] });
    lens(v, 1, () => { if (p.glow1 > 0.02) { poly([[46, 226], [110, 226], [170, 262], [30, 262]], `rgba(255,226,150,${0.34 * p.glow1})`); glow(78, 170, 110, 0.5 * p.glow1, '255,230,160'); }
      talk(now, { say: p.say, ask: p.ask, lean: p.lean, up: p.up, cup: p.cup, kid: p.kid, shake: p.om, chest: p.chest, eyes: p.chest, bx: KATHA.boy + 7 * p.ask });
      if (p.om > 0.02) for (let n = 0; n < 34; n++) { const u = u1(RN[n] + now * (0.05 + RN[n + 40] * 0.05)), x = -60 + RN[n + 80] * 520 + Math.sin(now * 5 + n) * 2.4; oval(x, 232 - u * 210, 1.7, 1.7, `rgba(255,226,160,${p.om * Math.sin(u * Math.PI) * 0.9})`); } });
  };

  return {
    yard({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'bx', 2), T = p.turn; yard(v, now, { time: 'day', fire: 1, stuff: 1 - p.haul * 0.7 });
      lens(v, 1, () => {
        person('priestA', 346, 236, { face: -1, breath: br(now, 2), h1: [24, -56] }); person('priestB', 382, 238, { face: -1, breath: br(now, 3) });
        // 搬东西的人一趟一趟往右走
        const h = u1(now * 0.05 + 0.15); if (p.cow < 0.5) for (let n = 0; n < 2; n++) { const u = u1(h + n * 0.5), x = lerp(130, 520, u); person(n ? 'son' : 'farmer2', x, 246, { k: 0.95, step: now * 4 + n, h1: [15, -92], h2: [8, -92] }); jug(x + 11, 246 - 88, 1); }
        const fx = 244; if (T < 0.5) father(fx, now, { face: 1, nod: 0.12, h1: [26, -52 + Math.sin(now * 2) * 3], h2: [20, -48] }); else father(fx, now, { face: -1, lean: 0.1 * p.arm, h1: [lerp(8, 40, p.arm), lerp(-40, -74, p.arm)] });
        // 牛一头接一头走过去；最后一头停在他旁边
        const c = p.cow, nx = [0.1, 0.05, 0]; if (c > 0.01) for (let n = 0; n < 3; n++) { const x = c <= 1 ? lerp(-150, [364, 270, 176][n], c) : lerp([364, 270, 176][n], [640, 560, 490][n], c - 1), mv = moving(p, B, 'cow', 0.02); cow(x, 250 + n * 1.5, [0.92, 0.96, 1.05][n], now + n, { go: mv ? 1 : 0, nod: 0.35 + nx[n], c: ['#c9b49a', '#b9a58e', '#d3c6b0'][n], d: ['#a08a72', '#8f7c68', '#a89a84'][n] }); }
        boy(p.bx, p.bx > 150 ? 242 : 236, now, { step: go ? now * 6 : null, nod: p.touch > 0.4 ? 0.12 : -0.12, lean: 0.14 * p.touch, h1: p.touch > 0.05 ? [lerp(6, 33, p.touch), lerp(-40, -50 + Math.sin(now * 1.2) * 2, p.touch)] : undefined });
      });
    },
    leave({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'go', 0.02), x = lerp(206, 470, p.go); yard(v, now, { time: 'dusk', fire: 0.35 });
      lens(v, 1, () => { father(244, now, { face: 1, nod: 0.3, lean: 0.06 }); person('priestA', 150, 236, { face: 1, breath: br(now, 2) }); boy(x, 246, now, { step: go ? now * 6 : now * 6 }); });
    },
    grain({ now, p }) {
      const v = cam(p, now), t = p.t; sky('day', v, now, { sun: [lerp(60, 330, t), 60 - Math.sin(t * Math.PI) * 34, 18], y: 184 }); lens(v, 0.7, () => flat(196, '#b5c284'));
      lens(v, 1, () => { flat(214, '#8a5f40'); const cut = ramp(t, 0.42, 0.62), up = ramp(t, 0.66, 1), ripe = ramp(t, 0.05, 0.35);
        for (let r = 0; r < 4; r++) for (let n = -14; n < 32; n++) { const x = n * 19 + r * 7 + RN[(n + 20) * 4 + r] * 7, y = 220 + r * 15, k = 0.8 + r * 0.16, gone = cut > (n + 14) / 46, h = (gone ? 34 * up : 52) * k, w = Math.sin(now * 1.3 + n * 0.5) * 5 * k; if (gone) limb([[x, y], [x, y - 6]], '#c9a26c', 2.4); if (h > 2) { const q = gone ? 0 : ripe, c = `rgb(${Math.round(lerp(118, 226, q))},${Math.round(lerp(172, 180, q))},${Math.round(lerp(76, 78, q))})`; limb([[x, y], [x + w * 0.4, y - h * 0.6], [x + w + 5 * q, y - h]], c, 2.6 * k); if (!gone) for (let m = 0; m < 4; m++) oval(x + w + 5 * q + (m % 2 ? 2.6 : -2.6) * k, y - h + m * 4 * k, 2.6 * k, 3.4 * k, c); else if (up > 0.3) limb([[x, y - h * 0.5], [x + 7 * k, y - h * 0.9]], c, 2.2 * k); } }
        boy(196, 236, now, { nod: -0.08, h1: [26, -56] }); father(158, now, { face: 1, k: 1, nod: 0.12 }); });
    },
    arrive({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2); gateway(v, now, { open: 0, lit: 0.6 }); lens(v, 1, () => { boy(p.x, 246, now, { step: go ? now * 6 : null, nod: go ? 0 : -0.24 }); S.footprints(-380, p.x - 14, 248, 60, 'rgba(50,36,70,.45)'); });
    },
    gate({ now, p, B }) {
      const v = cam(p, now); gateway(v, now, { open: p.open, lit: p.lit, day: p.day });
      lens(v, 1, () => {
        const kg = moving(p, B, 'kx', 2), yg = moving(p, B, 'yx', 2);
        if (p.open > 0.3) person('keeper', p.kx, p.kx < 200 ? 244 : 228, { k: 0.94, face: -1, step: kg ? now * 5 : null, lean: 0.12, nod: 0.16, breath: br(now, 2), h1: p.kx < 200 && !kg ? [30, -62 + Math.sin(now * 3) * 3] : [18, -48], h2: [14, -46] });
        const st = p.stand, w = p.wind; boy(lerp(186, 178, st), lerp(243, 246, st), now, { face: -1, sit: 1 - st, seat: 24, lean: 0.12 + 0.16 * w, nod: p.yx > 0 ? -0.18 : 0.24 + 0.14 * w, h1: p.pour > 0.1 ? [32, -46] : st > 0.5 ? [28, -60] : p.yx > 0 ? undefined : [24, -22], h2: p.pour > 0.1 ? [28, -44] : p.yx > 0 ? undefined : [21, -18] });
        if (p.yx > -110) { const b = p.bow, po = p.pour; person('yama', p.yx, 248, { k: YAMA, step: yg ? now * 4 : null, lean: 0.04 + 0.62 * b, nod: 0.1 + 0.2 * b, breath: br(now), rim: 0.35, rimC: '255,196,150', h1: po > 0.1 ? [lerp(14, 32, po), lerp(-40, -54, po)] : b > 0.5 ? [30, -52] : undefined, h2: po > 0.1 ? [25, -50] : b > 0.5 ? [27, -50] : undefined }); if (po > 0.1) { const jx = p.yx + 39, jy = 248 - 66; jug(jx + 1, jy + 10, 0.74, 1.05 * po); S.bowl(163.6, 216, 0.72); if (po > 0.7) limb([[162 + Math.sin(now * 9) * 0.4, 187], [163.6, 207]], '#bfe4f0', 2.4); } }
        if (w > 0.03) for (let n = 0; n < 7; n++) { const u = u1(now * 0.45 + n / 7); curve(`rgba(214,214,255,${0.6 * w * Math.sin(Math.PI * u)})`, 1.8, () => { const x = 250 - u * 190, y = 196 + (n % 4) * 11; g.moveTo(x + 34, y); g.quadraticCurveTo(x + 14, y - 6, x - 16, y + 1); }); }
      });
    },
    think({ now, p }) { const v = cam(p, now); yard(v, now, { time: 'dusk', fire: 0.2 }); lens(v, 1, () => father(256, now, { face: 1, nod: 0.36, lean: 0.12 })); },
    sleep({ now, p }) { const v = cam(p, now); yard(v, now, { time: 'night', fire: 0, lamp: 1 }); lens(v, 1, () => { box(66, 232, 112, 7, '#b08a5c', 2); S.sleeper('father', 122, 233, 0.96, now); }); },
    heaven({ now, p }) {
      const v = cam(p, now); wash(['#79bfd0', '#c8e6d8', '#fff0c4']); lens(v, 0.12, () => { glow(200, 20, 260, 0.9, '255,246,206'); }); lens(v, 0.4, () => { for (let n = 0; n < 12; n++) { const x = -320 + n * 96, y = 178 + RN[n] * 26; oval(x, y, 74, 17, 'rgba(255,255,255,.75)'); oval(x + 26, y - 14, 40, 17, 'rgba(255,255,255,.75)'); } });
      lens(v, 1, () => { oval(200, 420, 1500, 194, '#a8d29a'); oval(200, 430, 1500, 194, '#8fc28a'); for (const [x, k, c, d] of [[20, 1.1, '#f7c3c0', '#e8a3a4'], [386, 1.2, '#f9dc9a', '#e9bf70']]) S.blossom(x, 238, k, now, c, d); S.petals(now, 1, undefined, 16);
        const q = Math.sin(now * 2.2); person('sage', 118, 240, { lean: q * 0.05, h1: [22, -86 + q * 6], h2: [-20, -74 - q * 6], step: now * 2.2 }); person('kid2', 164, 242, { k: 0.66, step: now * 5, h1: [20, -88], h2: [-18, -84] }); person('girl', 236, 240, { k: 0.96, face: -1, lean: -q * 0.05, h1: [26, -84 - q * 5], h2: [-18, -70 + q * 6] }); person('farmer2', 288, 242, { face: -1, k: 0.98, step: now * 2.2 + 1, h1: [24, -78 + q * 5] }); });
    },
    hall: seat(), hallB: seat(), hallC: seat(), hallD: seat(), hallE: seat(),
    /** 死神家的院子：一块一块砌祭坛 */
    court({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [66, 34, 15], hills: null });
      lens(v, 0.8, () => { box(-1500, 86, 3400, 146, '#4d3f70'); for (let n = -7; n < 12; n++) { const x = n * 96 + 8; box(x, 86, 18, 140, '#6a5a90'); box(x + 12, 86, 6, 140, '#58497c'); arch(x + 57, 226, 28, 100, '#332a56'); oil(x + 57, 196, 0.6, now, 0.8); } box(-1500, 74, 3400, 14, '#6a5a90'); limb([[-1500, 88], [1900, 88]], '#d9a850', 3); });
      lens(v, 1, () => { flat(222, '#5f4c72'); for (let n = 0; n < 16; n++) limb([[-500 + n * 90, 224], [-640 + n * 108, 420]], '#6d5982', 2);
        const N = 21, rows = [7, 6, 5, 3], done = Math.floor(p.build * N + 0.01); let i = 0; rows.forEach((m, r) => { for (let n = 0; n < m; n++, i++) if (i < done) { const x = 200 - m * 9 + n * 18; box(x, 230 - r * 11, 17, 10, r % 2 ? '#c4694a' : '#b05a3e', 1.5); limb([[x + 2, 231.6 - r * 11], [x + 15, 231.6 - r * 11]], '#e08a64', 1.2); } }); for (let n = 0; n < Math.min(9, N - done); n++) box(300 + (n % 3) * 19, 238 - Math.floor(n / 3) * 11, 17, 10, '#b05a3e', 1.5);
        if (p.fire > 0.02) blaze(200, 198, 34 * p.fire, 62 * p.fire, now);
        const w = p.build < 0.98 && p.build > 0.02, yx = 266, t = Math.sin(now * 3); person('yama', yx, 242, { k: YAMA, face: -1, lean: lerp(w ? 0.34 : 0.06, 0.2, p.gift), nod: 0.14, breath: br(now), rim: 0.35, rimC: '255,190,130', h1: p.gift > 0.05 ? [lerp(14, 44, p.gift), lerp(-40, -58, p.gift)] : w ? [36, -38 + t * 6] : [20, -48] }); if (w) box(yx - 36 * YAMA - 9, 242 + (-38 + t * 6) * YAMA - 2, 17, 10, '#c4694a', 1.5);
        const bt = p.gift, bx = lerp(128, 158, bt); boy(bx, 246, now, { nod: bt > 0.4 ? -0.14 : 0.06, h1: bt > 0.05 ? [lerp(8, 34, bt), lerp(-40, -66, bt)] : p.tell > 0.05 ? [lerp(8, 34, p.tell), lerp(-40, -52 + Math.sin(now * 2.6) * 9, p.tell)] : undefined });
        if (bt > 0.3) { const ax = bx + 34 * BOY, ay = 246 - 66 * BOY, hx = yx - 44 * YAMA, hy = 242 - 58 * YAMA; beads([[ax, ay], [(ax + hx) / 2, Math.max(ay, hy) + 32], [hx, hy]], ramp(bt, 0.3, 0.7)); glow((ax + hx) / 2, ay + 12, 40, 0.4 * bt); } });
    },
    bed({ now, p }) {
      const v = cam(p, now); wash(['#3f3350', '#7a5560', '#b58a70'], -20, 226); lens(v, 0.9, () => { arch(66, 224, 26, 96, '#2a2540'); arch(66, 224, 22, 90, '#5a6a9a'); oval(70, 156, 7, 7, '#f3eedb'); for (let n = -12; n < 22; n++) limb([[n * 40, -200], [n * 40, 222]], 'rgba(60,40,56,.16)', 3); limb([[-1500, 52], [1900, 52]], '#5e4048', 7); });
      lens(v, 1, () => { flat(222, '#7a5548'); bed(214, 240, 1.25); stool(118, 240, 30, 34); oil(116, 206, 1.1, now, 1); person('wife', 92, 242, { nod: 0.34, lean: 0.12, breath: br(now), h1: [20, -40], h2: [17, -38] }); person('son', 328, 244, { face: -1, nod: 0.36, lean: 0.24, breath: br(now, 1), h1: [28, -44], h2: [24, -42] }); S.sandals(328 - 30, 200, 1.1); });
    },
    /** 三道门打开 */
    doors({ now, p, B }) {
      const v = cam(p, now), mv = moving(p, B, 'dx', 2); hall(v, now, { lamp: 0.7, open: [p.d1, p.d2, p.d3], inside: doorView(now) });
      lens(v, 1, () => { for (const [x, a, c] of [[90, p.d1, '255,220,130'], [200, p.d2, '255,240,180'], [312, p.d3, '255,170,150']]) glow(x, 190, 74, 0.45 * a, c);
        girls(now, p.girls); if (p.dx < 480) person('yama', p.dx, 234, { k: YAMA, face: -1, step: mv ? now * 4 : null, lean: 0.05, nod: 0.1, breath: br(now), rim: 0.3, rimC: '255,206,150', h1: mv ? undefined : [36, -62] });
        stool(192, 254, 40, 20); boy(196, 254, now, { sit: 1, seat: 27, nod: 0.1 }); });
    },
    shut({ now, p, B }) {
      const v = cam(p, now), mv = moving(p, B, 'x', 2); hall(v, now, { lamp: 0.8, open: [p.d1, p.d2, p.d3], inside: doorView(now) });
      lens(v, 1, () => { for (const [x, a, c] of [[90, p.d1, '255,220,130'], [200, p.d2, '255,240,180'], [312, p.d3, '255,170,150']]) glow(x, 190, 74, 0.45 * a, c); stool(KATHA.yama + 5, 240, 66, 42, '#8a5a40', '#5e3a34'); person('yama', 392, 240, { k: YAMA, face: -1, nod: 0.12, breath: br(now), rim: 0.3, rimC: '255,206,150' }); const at = p.x < 130; boy(p.x, 240, now, { face: at ? -1 : 1, step: mv ? now * 6 : null, h1: mv ? undefined : at ? [30, -62] : [26, -62], h2: at && !mv ? [25, -56] : undefined }); });
    },
    oldcow({ now, p }) {
      const v = cam(p, now), o = p.old; sky(o > 0.5 ? 'dusk' : 'day', v, now, { sun: [320, o > 0.5 ? 126 : 40, 18], y: 196, hills: ['#a8b8b0', '#9aa888'] }); lens(v, 0.7, () => { flat(202, '#a9b874'); for (let n = -4; n < 10; n++) tree(n * 98 + 20, 210, 0.54); });
      lens(v, 1, () => { flat(220, o > 0.5 ? '#b0a066' : '#9cc06c'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000, y = 226 + RN[n + 40] * 50; limb([[x, y], [x + 3, y - 9]], o > 0.5 ? '#c2b070' : '#6fa352', 2.2); } cow(200, 242, 1.55, now, { fine: o > 0.5 ? 0 : 1, nod: lerp(0, 0.55, o) }); if (o < 0.5) for (let n = 0; n < 5; n++) S.lotus(110 + n * 9, 238 + (n % 2) * 6, 0.5, '#f7c3c0', '#fff4e6'); });
    },
    /** 金链子：抓着它的人往水里沉 */
    sink({ now, p }) {
      const v = cam(p, now), W = 206; sky('dusk', v, now, { sun: null, y: 176, hills: ['#7a5070', '#5f4060'] });
      const who = ['merchant', 'lead', 'girl3', 'farmer2'], pts = [40, 122, 204, 286]; lens(v, 1, () => {
        box(-1600, 190, 3600, 30, '#5a4a7a'); who.forEach((w, n) => { const d = (18 + n * 17) * p.down + 8; person(w, pts[n], W + d + 12, { nod: 0.24, lean: 0.1, breath: br(now, n), h1: [28, -72], h2: [22, -66] }); });
        const c = (x) => W - 60 + (18 + ((x - 40) / 82) * 17) * p.down + 8 + Math.sin(x * 0.03) * 3; for (let x = -40, n = 0; x < 372; x += 9, n++) { const y = c(x) + 6; if (n % 2) S.curve('#ffd76a', 3, () => g.ellipse(x, y, 6, 3.6, 0.16, 0, TAU)); else S.curve('#e0a030', 3, () => g.ellipse(x, y, 5, 2.2, 0.16, 0, TAU)); } for (let n = 0; n < 6; n++) { const x = 10 + n * 62; oval(x, c(x) + 13, 6, 6, ['#c2413c', '#3a979c', '#f0b030'][n % 3]); oval(x - 1.6, c(x) + 11, 1.8, 1.8, '#fff6d8'); }
        const q = g.createLinearGradient(0, W, 0, W + 70); q.addColorStop(0, '#4a5f92'); q.addColorStop(1, '#26305e'); g.fillStyle = q; g.fillRect(-1600, W, 3600, 700); limb([[-1600, W], [2000, W]], '#8fa6d0', 2); for (let n = 0; n < 26; n++) { const x = -300 + u1(RN[n] + now * 0.02) * 1000, y = W + 6 + RN[n + 30] * 66; limb([[x, y], [x + 20, y]], 'rgba(170,190,235,.5)', 1.8); } pts.forEach((x) => oval(x, W + 3, 26 + Math.sin(now * 2 + x) * 2, 3, 'rgba(210,222,250,.4)')); });
    },
    /** 瞎子领着瞎子 */
    blind({ now, p }) {
      const v = cam(p, now), R = p.ring; sky('pale', v, now, { sun: [80, 40, 16], hills: ['#a8a890', '#98987c'], y: 176 }); lens(v, 1, () => {
        flat(182, '#c2b07c'); for (let n = 0; n < 34; n++) oval(-400 + RN[n] * 1200, 190 + RN[n + 34] * 100, 12, 2.6, '#b39f6c'); if (R > 0.4) { S.curve(`rgba(150,122,78,${R})`, 10, () => g.ellipse(200, 226, 148, 34, 0, 0, TAU)); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU; oval(200 + Math.cos(t) * 148 + (n % 2) * 5, 226 + Math.sin(t) * 34, 4, 1.8, 'rgba(100,76,48,.7)'); } }
        const who = ['lead', 'blind2', 'blind3', 'blind4', 'son'], k0 = 0.88, D = who.map((w, n) => { const a = now * 0.22 - n * 0.42 + 1.2, xr = 200 + Math.cos(a) * 148, yr = 226 + Math.sin(a) * 34, xs = 296 - n * 38, ys = 238; return { w, n, x: lerp(xs, xr, R), y: lerp(ys, yr, R), f: R > 0.5 ? (Math.sin(a) > 0 ? -1 : 1) : 1 }; }).sort((a, b) => a.y - b.y);
        for (const { w, n, x, y, f } of D) { const k = k0 * lerp(1, 0.7 + (y - 190) / 170, R); person(w, x, y, { k, face: f, step: now * 4 + n * 1.3, lean: n ? 0.1 : -0.06, nod: n ? 0.05 : -0.16, h1: n ? [38, -78] : [30, -46], h2: n ? undefined : [12, -46] }); if (!n) limb([[x + f * 30 * k, y - 46 * k], [x + f * (44 + Math.sin(now * 5) * 5) * k, y]], '#8a5a34', 2.8); const hx = x + f * (2 + (n ? 6 : -1)) * k, hy = y - 98 * k - (Math.abs(Math.cos(now * 4 + n * 1.3)) * 1.6) * k; limb([[hx - 7 * k * f, hy + 0.5], [hx + 9.5 * k * f, hy + 1]], '#f3ead9', 4.2 * k); }
      });
    },
    /** 街上人来人往，树下的人在讲，没有几个听见 */
    crowd({ now, p }) {
      const v = cam(p, now); S.street(v, now, { time: 'day', deck: 0 }); lens(v, 1, () => { tree(300, 236, 1.35); box(256, 224, 88, 10, '#c9a26c', 4); person('sage', 296, 226, { face: -1, k: 0.9, sit: 1, seat: 10, legs: 'cross', breath: br(now), h1: [30, -52 + Math.sin(now * 1.7) * 4] }); boy(238, 240, now, { k: 0.66, sit: 1, seat: 10, legs: 'cross', nod: -0.1 });
        ['merchant', 'woman', 'man2', 'girl2', 'farmer2'].forEach((w, n) => { const f = n % 2 ? -1 : 1, x = -130 + u1(n * 0.21 + now * 0.03 * f) * 660; person(w, x, 262 + (n % 3) * 5, { k: 0.96, face: f, step: now * 4.6 + n, h1: n === 0 ? [20, -52] : undefined }); }); });
    },
    cave({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2), l = p.lit; sky('late', v, now, { sun: null, hills: ['#1f2752', '#232c56'], y: 214 });
      lens(v, 1, () => { flat(228, '#38406c'); shape('#4a4a78', () => { g.moveTo(60, 240); g.quadraticCurveTo(130, 60, 250, 24); g.quadraticCurveTo(330, 0, 400, 90); g.quadraticCurveTo(470, 170, 560, 240); }); shape('#3c3d68', () => { g.moveTo(330, 240); g.quadraticCurveTo(360, 120, 320, 14); g.quadraticCurveTo(400, 30, 470, 150); g.lineTo(560, 240); }); for (let n = 0; n < 9; n++) curve('#5a5a8a', 2.6, () => { const x = 120 + n * 26, y = 190 - n * 15; g.moveTo(x, y); g.lineTo(x + 18, y - 8); });
        shape('#131431', () => { g.moveTo(226, 238); g.quadraticCurveTo(222, 158, 276, 152); g.quadraticCurveTo(328, 156, 324, 238); }); shape('#1d1c42', () => { g.moveTo(246, 238); g.quadraticCurveTo(246, 178, 280, 174); g.quadraticCurveTo(312, 178, 308, 238); }); self(282, 214, 3 + 5 * l, now, 0.25 + 0.75 * l); if (l > 0.3) poly([[262, 238], [302, 238], [250, 270], [180, 270]], `rgba(255,220,140,${0.2 * l})`);
        const s = ramp(p.x, 150, 215); boy(p.x, 248, now, { step: go ? now * 5 : null, lean: 0.55 * s, nod: 0.1 - 0.2 * s, h1: s > 0.3 ? [34, -44] : undefined }); });
    },
    /** 陶灯掉在地上碎了，火光还在 */
    pot({ now, p }) {
      const v = cam(p, now), f = p.fall, q = ramp(f, 0.12, 0.45), y = lerp(150, 236, q * q), hit = f > 0.44 ? ramp(f, 0.44, 0.7) : 0; wash(['#1f1a3c', '#43305a', '#7a4a5c'], -40, 230); lens(v, 1, () => { flat(228, '#5a3a4a'); for (let n = 0; n < 12; n++) limb([[-300 + n * 80, 232], [-360 + n * 92, 420]], '#4e3040', 2); stool(150, 232, 70, 78, '#8a5a40', '#5e3a34');
        const x = lerp(162, 206, ramp(f, 0, 0.4)); if (!hit) { put(x, y, 1, () => { shape('#c9803a', () => { g.moveTo(-17, -14); g.quadraticCurveTo(-15, 4, 0, 5); g.quadraticCurveTo(15, 4, 17, -14); }); limb([[-17, -14], [17, -14]], '#f0c070', 3); }, q * 1.1); } else for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU, d = (14 + RN[n] * 34) * hit; put(206 + Math.cos(t) * d, 238 + Math.sin(t) * d * 0.24 - Math.sin(hit * Math.PI) * RN[n + 9] * 24, 1, () => poly([[-7, 2], [-2, -6], [7, -3], [5, 4]], n % 2 ? '#c9803a' : '#a8643a'), n + hit * 2); } self(lerp(x, 206, q), lerp(y - 22, 186, hit), 9, now); oval(206, 242, 44, 5, `rgba(255,220,140,${0.4 * hit})`); });
    },
    blade({ now, p }) {
      const v = cam(p, now), a = lerp(-1.5, 2.6, ramp(p.cut, 0.15, 0.85)); wash(['#2a1a34', '#6a2f42', '#b5604a'], -60, 230); lens(v, 0.5, () => { S.ridge(212, 16, '#43243c', 0.013, 1); for (let n = 0; n < 9; n++) S.banner(-60 + n * 66, 214, 60 + RN[n] * 26, '#5a2438', now); }); lens(v, 1, () => { flat(228, '#3f2438'); self(200, 160, 13, now); oval(200, 236, 60, 6, 'rgba(255,214,130,.3)'); put(200, 262, 1, () => { swordAt(0, -62, 82, 0); }, a); if (p.cut > 0.2 && p.cut < 0.75) S.curve(`rgba(236,240,255,${0.5 * Math.sin(ramp(p.cut, 0.2, 0.75) * Math.PI)})`, 6, () => g.arc(200, 262, 136, -Math.PI / 2 - 1.1, -Math.PI / 2 + Math.min(a, 1.4))); });
    },
    /** 坐着，却走到远方 */
    vast({ now, p }) {
      const v = cam(p, now), f = p.far; sky('night', v, now, { sun: [330, 20, 14], snow: 1, y: 176, hills: ['#2a3166', '#262a58'] }); lens(v, 0.8, () => { S.river(178, 50, now, 1); }); lens(v, 1, () => { shape('#2c3f62', () => { g.moveTo(-1500, 300); g.lineTo(-1500, 236); g.quadraticCurveTo(60, 214, 120, 214); g.quadraticCurveTo(200, 218, 330, 260); g.lineTo(1900, 268); g.lineTo(1900, 900); g.lineTo(-1500, 900); }); boy(112, 222, now, { sit: 1, seat: 10, legs: 'cross', nod: 0.06, h1: [20, -22], h2: [15, -19] }); self(110, 186, 4, now, 1); const N = 24; for (let n = 0; n < N; n++) { const t = n / N; if (t > f) break; const x = 116 + t * 300 + Math.sin(t * 7) * 14, y = 184 - t * 110 - Math.sin(t * Math.PI) * 26; oval(x, y, 2.2, 2.2, `rgba(255,226,150,${0.35 + 0.5 * t})`); } const x = 116 + f * 300 + Math.sin(f * 7) * 14, y = 184 - f * 110 - Math.sin(f * Math.PI) * 26; if (f > 0.03) self(Math.min(x, 330 + 0 * x), y, 6, now, f); });
    },
    books({ now, p }) {
      const v = cam(p, now), q = p.pick; S.wild(v, now, { time: 'dawn', sun: [70, 120, 19] }); lens(v, 1, () => {
        const leaf = (x, y, m) => { for (let n = 0; n < m; n++) { box(x - 24 + (n % 2) * 3, y - 5 - n * 5, 48, 4.4, n % 2 ? '#e2c894' : '#d1b478', 1); } limb([[x, y], [x, y - m * 5]], '#a8402f', 2.2); }; leaf(94, 240, 11); leaf(148, 242, 7); leaf(34, 240, 5);
        person('scholar', 60, 240, { sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [30, -34], h2: [26, -30] }); box(74, 202, 38, 5, '#e2c894', 1); person('scholar2', 186, 242, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now), h1: [32, -58 + Math.sin(now * 3) * 6] });
        person('farmer2', 306, 242, { face: -1, breath: br(now, 1), nod: lerp(0.1, -0.1, q), h1: q > 0.7 ? [24, -58] : [16, -46], h2: q > 0.7 ? [19, -55] : undefined }); limb([[326, 242], [326, 172]], '#8a5a34', 3.6); const t = ramp(q, 0.1, 0.85), x = lerp(120, 284, t), y = lerp(120, 176, t) - Math.sin(t * Math.PI) * 34; self(x, y, 7, now, 1); });
    },
    /** 一碗饭：汤浇下来；后面是死神的袍子 */
    rice({ now, p }) {
      const v = cam(p, now); hall(v, now, { lamp: 1 }); lens(v, 1, () => { person('yama', 262, 236, { k: YAMA, face: -1, sit: 1, seat: 34, lean: 0.16, nod: 0.12, breath: br(now), rim: 0.3, rimC: '255,206,150', h1: [lerp(24, 38, p.pour), lerp(-50, -62, p.pour)] }); box(120, 212, 160, 10, '#b57c46', 3); limb([[122, 213], [278, 213]], '#dba765', 2); box(130, 222, 10, 40, '#7d4d28'); box(260, 222, 10, 40, '#7d4d28');
        put(196, 212, 2.1, () => { shape('#b8743f', () => { g.moveTo(-16, -12); g.quadraticCurveTo(-13, 0, 0, 0); g.quadraticCurveTo(13, 0, 16, -12); }); shape('#fffaf0', () => { g.moveTo(-15, -12); g.quadraticCurveTo(-8, -23, 0, -23); g.quadraticCurveTo(8, -23, 15, -12); }); for (let n = 0; n < 12; n++) oval(-10 + RN[n] * 20, -13.5 - RN[n + 12] * 5, 1.5, 0.8, '#e6dcc4', n); const s = ramp(p.pour, 0.4, 1); if (s > 0.02) { shape('#8a3f28', () => { g.moveTo(-8 * s, -20); g.quadraticCurveTo(0, -25, 8 * s, -20); g.quadraticCurveTo(12 * s, -14, 9 * s, -12); g.quadraticCurveTo(5 * s, -17, 1, -12 + s); g.quadraticCurveTo(-4 * s, -17, -9 * s, -12); }); } limb([[-16, -12], [16, -12]], '#e0b060', 1.4); });
        const hx = 262 - 38 * p.pour * YAMA - 24 * (1 - p.pour), hy = 236 - lerp(50, 62, p.pour) * YAMA; jug(hx - 2, hy + 8, 0.62, -1.2 * p.pour); if (p.pour > 0.4) limb([[197, hy + 5], [197 + Math.sin(now * 9) * 0.5, 166]], '#8a3f28', 3); oil(142, 212, 0.9, now, 1); boy(92, 238, now, { sit: 1, seat: 27, lean: 0.1, nod: 0.02 + Math.sin(now * 0.8) * 0.16 }); stool(88, 238, 40, 20); });
    },
    bridge({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2); sky('late', v, now, { sun: null, y: 190, hills: null }); lens(v, 0.5, () => { glow(420, 170, 240, 0.8, '255,214,140'); }); lens(v, 1, () => { const X = p.x, Y = (x) => 214 - Math.sin(cl((x - 60) / 280) * Math.PI) * 34; S.river(222, 200, now, 1); shape('#3a3c64', () => { g.moveTo(-1500, 420); g.lineTo(-1500, 212); g.lineTo(60, 212); g.quadraticCurveTo(84, 230, 70, 420); }); shape('#d8b878', () => { g.moveTo(1900, 420); g.lineTo(1900, 208); g.lineTo(344, 212); g.quadraticCurveTo(318, 230, 332, 420); }); for (const [x, k] of [[380, 0.9], [440, 1.2], [520, 1]]) S.blossom(x, 212, k, now, '#f9dc9a', '#e9bf70'); for (let r = 0; r < 2; r++) for (let n = 0; n < 19; n++) { const x = 56 + n * 16; put(x, Y(x) + 5 + r * 9, 1, () => box(-8, -4, 15, 8, (n + r) % 2 ? '#c4694a' : '#b05a3e', 1.5), -Math.cos(((x - 60) / 280) * Math.PI) * 0.36); } for (let n = 0; n < 8; n++) { const x = 72 + n * 37; blaze(x, Y(x) - 2, 11, 18, now + n, 0.95); oval(x, 232 + Math.sin(now * 2 + n) * 2, 13, 3, 'rgba(255,190,110,.4)'); } boy(X, Y(X) - 2, now, { step: go ? now * 5 : null }); });
    },
    car({ now, p }) { const v = cam(p, now), r = now * lerp(40, 16, p.wild); road(v, now, p.wild > 0.4 ? 0 : r); lens(v, 1, () => { if (p.wild > 0.4) S.curve('rgba(150,116,74,.7)', 7, () => { g.ellipse(200, 246, 190, 14, 0, 0, TAU); g.moveTo(330, 250); g.ellipse(214, 248, 116, 9, 0, 0, TAU); }); for (const [x, a] of [[326, 1], [300, 1], [246, 1]]) if (p.wild > 0.5) for (let n = 0; n < 5; n++) limb([[x + n * 5, 248], [x + n * 5 + (n - 2) * 2, 236]], '#6fa352', 2.6 * a); car5(132, 248, 0.94, now, { go: 1, roll: r, wild: ramp(p.wild, 0.2, 1), doze: ramp(p.wild, 0, 0.6), light: lerp(1, 0.7, p.wild) }); }); },
    carB({ now, p }) { const v = cam(p, now), r = now * 90; road(v, now, r, { t: 'dawn' }); lens(v, 1, () => car5(120, 248, 0.98, now * 1.3, { go: 1, roll: r })); },
    /** 路的尽头 */
    end({ now, p }) {
      const v = cam(p, now), f = p.far; wash(['#5a78b0', '#f0b48a', '#ffe9b0'], -80, 180); lens(v, 0.3, () => { glow(200, 150, 220, 1, '255,244,200'); oval(200, 150, 30, 30, '#fffbe6'); }); lens(v, 0.45, () => { for (let n = 0; n < 8; n++) oval(-160 + n * 104, 78 + RN[n] * 50, 54, 7, 'rgba(255,246,220,.55)'); });
      lens(v, 1, () => { flat(168, '#a9a868'); poly([[196, 168], [204, 168], [330, 420], [70, 420]], '#f0d29a'); for (let n = 0; n < 11; n++) for (const s of [-1, 1]) { const t = (n / 11) ** 1.6, y = 170 + t * 120, x = 200 + s * (18 + t * 190); tree(x, y, 0.12 + t * 0.95, '#7f9f62', '#6a8a52'); } const k = lerp(0.62, 0.2, f), y = lerp(250, 178, f); car5(200 - 40 * k, y, k, now, { go: 1, roll: now * 60 }); });
    },
    /** 一层一层往上 */
    tower({ now, p }) {
      const v = cam(p, now); sky('late', v, now, { sun: null, hills: ['#232c60', '#20264f'], y: 214 }); lens(v, 1, () => { flat(226, '#2c3560'); for (let n = 0; n < 6; n++) { const y = 230 - n * 56, w = 150 - n * 21, a = cl(p.n - n), c = `rgb(${Math.round(lerp(64, 150 + n * 14, a))},${Math.round(lerp(64, 104 + n * 18, a))},${Math.round(lerp(108, 110 + n * 4, a))})`; box(200 - w, y - 50, w * 2, 50, c); box(200 + w * 0.6, y - 50, w * 0.4, 50, 'rgba(30,22,60,.22)'); box(200 - w - 8, y - 56, w * 2 + 16, 8, a > 0.5 ? '#f0c070' : '#5a5a8a', 2); const m = 7 - n; for (let q = 0; q < m; q++) arch(200 + (q - (m - 1) / 2) * ((w * 1.7) / m), y, 9, 34, a > 0.4 ? '#ffe0a0' : '#2a2a54'); if (a > 0.1) glow(200, y - 24, 60 + w * 0.5, 0.28 * a); } self(200, -128, 13, now, cl(p.n - 5)); boy(318, 250, now, { face: -1, nod: -0.32 }); person('yama', 384, 246, { k: YAMA, face: -1, nod: -0.2, rim: 0.4, rimC: '200,180,255', h1: [32, -92] }); });
    },
    razor({ now, p }) { edge(now, p, 1); }, razorB({ now, p }) { edge(now, p, 0); },
    tell({ now, p }) {
      const v = cam(p, now); yard(v, now, { time: 'night', fire: 0, lamp: 1 }); lens(v, 1, () => { glow(200, 220, 120, 0.7, '255,190,110'); person('scholar', 150, 240, { sit: 1, seat: 14, legs: 'cross', breath: br(now), h1: [32, -58 + Math.sin(now * 1.7) * 5] }); blaze(204, 240, 20, 26, now); [['kid2', 246, 0.62], ['kid3', 276, 0.68], ['naci2', 308, 0.58]].forEach(([w, x, k], n) => person(w === 'naci2' ? 'son' : w, x, 242, { k, face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.12, breath: br(now, n) })); person('wife', 346, 242, { k: 0.9, face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.1, breath: br(now) }); for (const x of [96, 112]) S.bowl(x, 244, 0.8); oil(80, 246, 0.8, now, 1); });
    },
  };
  function edge(now, p, both) {
    const v = cam(p, now), L = p.len; wash(['#07061a', '#12102e', '#241c44'], -60, 240); lens(v, 0.15, () => S.stars(0.35, now)); lens(v, 1, () => {
      shape('#2f2650', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 232); g.lineTo(136, 232); g.quadraticCurveTo(156, 236, 148, 260); g.quadraticCurveTo(130, 330, 142, 900); }); limb([[-1500, 232], [136, 232]], '#5a4a80', 3);
      const X = (t) => 140 + t * 300, Y = (t) => 232 - t * 66 - Math.sin(t * Math.PI) * 10, pts = []; for (let n = 0; n <= 26; n++) { const t = (n / 26) * L; pts.push([X(t), Y(t)]); } if (L > 0.02) { limb(pts, 'rgba(255,214,130,.28)', 9); limb(pts, '#fff4d0', 2.2); const [ex, ey] = pts[26]; glow(ex, ey, 34, 0.8, '255,236,180'); const u = u1(now * 0.3); glow(X(u * L), Y(u * L), 12, 0.8, '255,255,240'); }
      boy(116, 233, now, { nod: both ? 0.06 : 0.02, h1: both ? [18, -50] : [13, -56], h2: both ? undefined : [9, -52] }); if (!both) glow(116, 190, 34, 0.45); person('yama', 48, 234, { k: YAMA, nod: 0.1, breath: br(now), rim: 0.55, rimC: '150,130,230', h1: both ? [36, -62] : undefined });
    });
  }
};
export function createFilm(g, opts) { return makeFilm(g, { beats: BEATS, start: START, sets }, opts); }
