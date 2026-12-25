// 《楞伽经》第 2 章（罗婆那王劝请品），「讲成故事」：十个头的王坐花车去海边请佛上山；忽然多出数不清的山、数不清的佛和他自己，又全部不见，只剩他一个人在自己的宫殿里，问看见的人是谁；后来佛再现身，他亲口把问题问出来。
// 佛只画暖金色的光；大慧菩萨是一团青绿色的小光。罗婆那：深青上衣、金冠，正中一个头，两边九个小一些、也戴着冠的头排成一排（经文说他是「十首」）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 150, z: 1 };
const SHORE = { cx: 200, cy: 146, z: 0.8, gods: 0, look: 0, x: -400, car: 0, play: 0, bow: 0, hush: 0, near: 0 };
const TOP = { cx: 200, cy: 140, z: 0.9, many: 0, gone: 0, kx: 128, sit: 1, turn: 0, gift: 0, net: 0, laugh: 0, fly: 0, rain: 0, gods: 0, ask: 0, bow: 0 };
const HALL = { cx: 200, cy: 140, z: 0.85, x: 150, turn: 0, voice: 0, crown: 0, still: 0 };
const START = {
  isle: { cx: 200, cy: 120, z: 0.8, calm: 0, wave: 0 }, court: { cx: 250, cy: 140, z: 0.85, up: 0 }, shore: SHORE, fly: { cx: 200, cy: 130, z: 0.8, x: 0, back: 0 },
  brag: { cx: 60, cy: 130, z: 0.9 }, grove: { cx: 200, cy: 150, z: 0.9 }, top: TOP, hall: HALL, porch: { cx: 200, cy: 150, z: 0.9, x: 60 },
  road: { cx: 200, cy: 150, z: 1, x: 0 }, torch: { ...C, slow: 0 }, mind: { ...C, in: 0, flip: 0 }, two: { cx: 200, cy: 140, z: 0.8, palm: 0, ask: 0 },
  pot: { cx: 200, cy: 170, z: 1.4, hold: 0, show: 0 }, hare: { cx: 200, cy: 160, z: 1.2, up: 0, touch: 0 }, fires: { cx: 40, cy: 150, z: 1.1 }, seed: { cx: 200, cy: 190, z: 1.6, grow: 0 }, wall: { cx: 60, cy: 150, z: 1.1, x: 0 }, pool: { cx: 200, cy: 170, z: 1.2, reach: 0 },
};
Object.assign(START, {
  shoreAsk: { ...SHORE, x: 128, car: 1, gods: 1, near: 1, cx: 150, cy: 150, z: 1.3 }, flyBack: { cx: 200, cy: 130, z: 0.9, x: 0, back: 1 },
  topBack: { ...TOP, many: 0, cx: 128, cy: 150, z: 1.9 }, hallLate: { ...HALL, x: 236, cx: 236, cy: 140, z: 1.3 }, potLate: { cx: 200, cy: 170, z: 1.7, hold: 1, show: 1 }, isleCalm: { cx: 200, cy: 150, z: 1.2, calm: 1, wave: 0 },
});
export const BEATS = chain(START, [
  ['南方的大海上有一座岛', 'isle', 8, { cx: 200, cy: 96, z: 1.15 }],
  ['他有十个头、二十只眼睛', 'court', 8, { cx: 262, cy: 124, z: 1.75 }],
  ['这一天，佛从海里上了岸', 'shore', 8, { gods: 1, cx: 250, cy: 140, z: 0.95 }],
  ['露出微笑。从前的佛', 'shore', 7, { look: 1, cx: 262, cy: 128, z: 1.5 }],
  ['风一吹，海面就起浪', 'isle', 8, { wave: 1, cx: 80, cy: 190, z: 1.6 }],
  ['罗婆那远在山上', 'court', 7, { up: 1, cx: 250, cy: 132, z: 1.4 }],
  ['他有一座会飞的宫殿', 'fly', 8, { x: 1, cx: 200, cy: 134, z: 1.05 }],
  ['花车落在沙滩上', 'shoreAsk', 8, { x: 190, near: 0, cx: 200, cy: 144, z: 0.86 }],
  ['也要了一把琴', 'shoreAsk', 7, { x: 128, near: 1, play: 1, cx: 132, cy: 168, z: 2.7 }],
  ['他唱的是一个请求', 'shoreAsk', 7, { cx: 214, cy: 150, z: 1.35 }],
  ['自己弹，自己唱', 'shoreAsk', 7, { play: 2, cx: 40, cy: 172, z: 1.25 }],
  ['他换了调子', 'shoreAsk', 7, { play: 0, bow: 1, cx: 142, cy: 152, z: 2 }],
  ['在镶满宝石的山顶上讲过这部经', 'isle', 8, { cx: 226, cy: 62, z: 2.5, wave: 0 }],
  ['他夸起自己的城', 'brag', 9, { cx: 330, cy: 128, z: 1.15 }],
  ['然后他把自己有的东西数了出来', 'grove', 8, { cx: 236, cy: 172, z: 1.5 }],
  ['没有什么是我不能给的', 'shoreAsk', 6, { play: 0, bow: 0, cx: 128, cy: 138, z: 2.2 }],
  ['他用手按住琴弦', 'shoreAsk', 7, { hush: 1, bow: 0.4, cx: 140, cy: 172, z: 3 }],
  ['佛叫他夜叉王', 'shoreAsk', 7, { bow: 1, cx: 262, cy: 144, z: 1.7 }],
  ['去还是不去，佛没有说', 'shoreAsk', 7, { bow: 0, hush: 1, cx: 170, cy: 150, z: 0.8 }],
  ['花车飞回山上', 'flyBack', 8, { x: 1, cx: 210, cy: 120, z: 1.4 }],
  ['夜叉家的儿子、女儿都跑出来', 'top', 8, { net: 1, cx: 130, cy: 150, z: 1.05 }],
  ['王捧着镶宝石的项链', 'top', 8, { net: 0, sit: 0, kx: 246, gift: 1, cx: 262, cy: 150, z: 1.8 }],
  ['王还有想问的', 'top', 7, { gift: 0, kx: 130, turn: 0, cx: 184, cy: 152, z: 1.9 }],
  ['至于他自己', 'top', 7, { bow: 0.7, cx: 156, cy: 142, z: 2.4 }],
  ['山顶旁边多出了一座山', 'top', 9, { many: 1, bow: 0, cx: 200, cy: 96, z: 0.72 }],
  ['往对面的山顶看过去', 'top', 8, { turn: 1, cx: 6, cy: 96, z: 1.9 }],
  ['更远的地方', 'top', 8, { cx: 470, cy: 84, z: 2 }],
  ['十万颂的一部经', 'top', 8, { ask: 1, turn: 0, cx: 220, cy: 122, z: 1.05 }],
  ['然后，山没有了', 'top', 8, { ask: 0, many: 0, gone: 1, cx: 190, cy: 136, z: 1.15 }],
  ['看见自己站在自己的宫殿里', 'hall', 8, { cx: 200, cy: 150, z: 0.9 }],
  ['灯还点着', 'hall', 7, { cx: 322, cy: 176, z: 2.1 }],
  ['这是什么？这是谁', 'hall', 7, { turn: 1, cx: 150, cy: 140, z: 2.2 }],
  ['一直走到露台上', 'porch', 8, { x: 236, cx: 236, cy: 140, z: 1.15 }],
  ['这是一场梦', 'road', 9, { x: 1, cx: 210, cy: 158, z: 1.2 }],
  ['夜里有人抡火把', 'torch', 9, { slow: 1, cx: 200, cy: 150, z: 1.35 }],
  ['他不再往外面找了', 'hallLate', 7, { cx: 240, cy: 136, z: 2.3 }],
  ['两头都空了', 'hallLate', 7, { cx: 170, cy: 152, z: 0.95 }],
  ['心不再这样分的时候', 'mind', 8, { in: 0.35, cx: 200, cy: 142, z: 1.1 }],
  ['他一下子醒了', 'mind', 9, { in: 1, flip: 1, cx: 200, cy: 176, z: 1.2 }],
  ['空中有个声音', 'hallLate', 7, { voice: 1, cx: 236, cy: 104, z: 1.3 }],
  ['声音说，就照他刚才', 'hallLate', 7, { cx: 268, cy: 130, z: 1.9 }],
  ['罗婆那伸手扶了扶', 'hallLate', 7, { crown: 1, cx: 242, cy: 118, z: 3 }],
  ['最后，声音要他', 'hallLate', 7, { crown: 0, cx: 216, cy: 136, z: 1.05 }],
  ['罗婆那还是想见他', 'porch', 7, { x: 236, cx: 236, cy: 124, z: 2 }],
  ['宝山全回来了', 'topBack', 9, { many: 1, cx: 200, cy: 104, z: 0.8 }],
  ['像狮子王一样舒展身躯', 'topBack', 8, { laugh: 1, cx: 262, cy: 134, z: 1.3 }],
  ['像彩虹，像初升的太阳', 'topBack', 8, { laugh: 1.3, cx: 220, cy: 100, z: 0.78 }],
  ['天上的神都不明白', 'topBack', 7, { laugh: 0, gods: 1, cx: 170, cy: 92, z: 1.2 }],
  ['大慧记得王托他的事', 'topBack', 7, { ask: 1, gods: 0, cx: 230, cy: 144, z: 2 }],
  ['佛夸他问得好', 'topBack', 7, { cx: 236, cy: 142, z: 1.35 }],
  ['你问吧。」佛对王说', 'topBack', 7, { cx: 130, cy: 148, z: 2.4 }],
  ['罗婆那从山顶上站起来', 'topBack', 9, { sit: 0, fly: 1, rain: 1, cx: 170, cy: 36, z: 1 }],
  ['他落在第二座宝山上', 'two', 8, { cx: 190, cy: 140, z: 1.05 }],
  ['他问的是佛说过的一句话', 'two', 7, { ask: 1, cx: 90, cy: 142, z: 2 }],
  ['比如兔子头上的角', 'hare', 8, { up: 1, cx: 206, cy: 170, z: 1.7 }],
  ['佛先说火', 'fires', 9, { cx: 380, cy: 152, z: 1.15 }],
  ['一颗种子长出来', 'seed', 9, { grow: 1, cx: 200, cy: 142, z: 1.15 }],
  ['那么瓶子呢', 'pot', 9, { hold: 1, cx: 200, cy: 164, z: 1.9 }],
  ['兔子的角更好办', 'hare', 8, { up: 1, touch: 1, cx: 214, cy: 158, z: 1.4 }],
  ['罗婆那说过，这两个问题', 'two', 7, { ask: 1, cx: 206, cy: 138, z: 1.2 }],
  ['世上的人来来去去', 'wall', 9, { x: 1, cx: 250, cy: 150, z: 1.2 }],
  ['水里自己的影子', 'pool', 8, { reach: 1, cx: 208, cy: 196, z: 1.6 }],
  ['这里没有谁在听', 'two', 8, { ask: 0, cx: 84, cy: 136, z: 1.8 }],
  ['佛最后说到寂静', 'isleCalm', 9, { cx: 200, cy: 150, z: 0.86 }],
]);

const Y = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const FOLK = {
  ravana: { skin: '#8a5640', hair: '#17131f', top: '#1f5a70', edge: '#f7d583', cloth: '#d99a3c', shade: '#b0752a', sash: '#a8313f', far: '#6c4232', crown: 1, bun: 1, gown: 1 },
  yaksha: Y('#7d5a48', '#1d1722', '#7a4a86', '#5d376a', '#f0b451', { gown: 0, turban: '#e0b05a' }), yaksha2: Y('#8a6350', '#241b20', '#3f7f6a', '#2f6453', '#f0b451', { gown: 0, turban: '#c2553f' }),
  yakshi: Y('#8f6450', '#1f1820', '#d9647a', '#b54a60', '#f4cf7d', { top: '#e98a94', bun: 1 }), yakshi2: Y('#84594a', '#1f1820', '#e0a040', '#bb7f2a', '#8a3f5a', { top: '#f0c068', bun: 1 }), kid: { skin: '#8f6450', hair: '#1f1820', top: null, edge: '#f4cf7d', cloth: '#5ab5a2', shade: '#40917f', sash: '#e0a040' },
  brother: Y('#74503f', '#1d1722', '#8a3a34', '#6c2a26', '#f0b451', { gown: 0, crown: 1 }), walkman: Y('#a26a44', '#241b20', '#e8dcc2', '#c9ba98', '#c25b3a', { top: null, gown: 0, turban: '#d9713f' }), boy: Y('#94603d', '#1f1820', '#e9b357', '#c9913d', '#5f8f7a', { top: null, gown: 0 }), girl: Y('#a87048', '#1f1820', '#5f97a8', '#477888', '#f0b451', { bun: 1 }),
};
const MAHA = '150,236,214', GEMS = ['#e2607a', '#4fb8c0', '#f2bf58', '#8f7ae0', '#5fc08a', '#f08a4a'];

const sets = (K) => {
  const { g } = K, S = lotusStage(K, FOLK), { poly, limb, box, oval, glow, fade, put, wash, lens, person, buddha, bodhisattva, cam, stars, flat, curve, shape, u1, mansion, vault, blossom, seat, sitter, lotus } = S;

  // ── 十个头的王 ──
  const OFF = [17, 31, 43.5, 54.5, 64], SC = [0.82, 0.74, 0.67, 0.6, 0.53];
  const crownlet = (k) => { poly([[-9.4 * k, -6 * k], [11 * k, -7.6 * k], [11.4 * k, -12.6 * k], [6 * k, -17 * k], [4 * k, -22 * k], [1 * k, -16.6 * k], [-9 * k, -10.8 * k]], '#f4cf7d'); oval(3.4 * k, -12 * k, 1.8 * k, 1.8 * k, '#c2413c'); };
  /** 罗婆那。(x, y) 脚底；其余照 person。side 1 画两边的九个头 */
  const king = (x, y, o = {}) => {
    const { k = 1, face = 1, sit = 0, seat: st = 14, lean = 0, nod = 0, step = null, breath = 0, a = 1 } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6;
    const sx = lerp(0, -4, sit) + Math.sin(lean) * 35, sy = lerp(-47, -st, sit) - bob - Math.cos(lean) * 35 - breath, t = lean * 0.55 + nod, hx = sx + Math.sin(t) * 15, hy = sy - Math.cos(t) * 15;
    fade(a, () => {
      put(x, y, k, () => put(hx, hy, 1, () => {
        const c = ['#935e46', '#8c5842', '#85533e', '#7e4e3b', '#774a38'];
        for (let n = 4; n >= 0; n--) for (const d of n === 4 ? [-1] : [-1, 1]) { const q = SC[n]; put(d * OFF[n], n * 1.3 + 1, 1, () => { limb([[-1, 6 * q], [-1.5, 17 - n * 0.6]], '#5f3a2c', 7.4 * q); put(0, 0, q, () => { oval(-2.4, -1.4, 10.4, 11.4, '#17131f'); oval(-4, 7, 4, 5, '#17131f'); oval(1.8, 1.4, 9, 10.8, c[n]); poly([[-9, 0], [-6, -9], [2, -11], [10, -6.4], [3, -5.4], [-3, -1], [-4.4, 5]], '#17131f'); put(0, -2.4, 1, () => crownlet(1)); oval(-3.8, 7, 1.9, 1.9, '#f4cf7d'); }); }, 0, d); }
        curve('#e0a94e', 3.4, () => { g.moveTo(-68, 18); g.quadraticCurveTo(-4, 26, 58, 17.6); }); for (let n = 0; n < 12; n++) { const u = n / 11; oval(lerp(-66, 56, u), 18 + 15 * u * (1 - u), 2.4, 2.6, n % 2 ? '#c2413c' : '#4fb8c0'); } // 一条金项圈把十个头连成一排
      }, t), 0, face);
      person('ravana', x, y, { ...o, a: 1 });
      put(x, y, k, () => put(hx, hy, 1, () => { oval(-3, -14, 5.6, 5.4, '#e0a94e'); crownlet(1.12); limb([[-7, -9], [-12, 4 + Math.sin((o.now ?? 0) * 1.7) * 1.4]], '#f4cf7d', 1.8); oval(-12, 6 + Math.sin((o.now ?? 0) * 1.7) * 1.4, 2.2, 2.6, '#4fb8c0'); }, t), 0, face);
    });
  };
  /** 远处的一个小罗婆那，高约 40×k */
  const mini10 = (x, y, k, face = 1) => { for (let n = -5; n <= 4; n++) { oval(x + n * 4.6 * k, y - 32 * k + Math.abs(n) * 0.7 * k, 2.7 * k, 3.2 * k, n ? '#754837' : '#8a5640'); poly([[x + (n * 4.6 - 2.6) * k, y - (34 - Math.abs(n) * 0.7) * k], [x + n * 4.6 * k, y - (40 - Math.abs(n) * 0.9) * k], [x + (n * 4.6 + 2.6) * k, y - (34 - Math.abs(n) * 0.7) * k]], '#f4cf7d'); } poly([[x - 6 * k, y - 28 * k], [x + 6 * k, y - 28 * k], [x + 9 * k, y], [x - 9 * k, y]], '#d99a3c'); box(x - 6 * k, y - 28 * k, 12 * k, 13 * k, '#1f5a70', 3 * k); oval(x + face, y - 32 * k, 3.4 * k, 4 * k, '#8a5640'); };

  // ── 琴：琴杆蓝宝石，垂着淡黄的布 ──
  /** (x, y) 琴身中心，琴杆朝 rot；strum 弦在颤 */
  const lute = (x, y, k, now, { rot = -0.5, strum = 0, hang = 1 } = {}) => {
    put(x, y, k, () => {
      limb([[8, 0], [62, 0]], '#1f3f8f', 7); limb([[8, -1.4], [62, -1.4]], '#4f86e0', 2.6); for (let n = 0; n < 6; n++) limb([[20 + n * 7.4, -3.4], [20 + n * 7.4, 3.4]], '#f4cf7d', 1.5); oval(63, 0, 5, 5, '#f0b451'); for (const u of [54, 59]) { limb([[u, -2], [u - 1, -8]], '#f0b451', 2); oval(u - 1, -9, 2, 2, '#5fc08a'); }
      oval(-3, 0, 18, 13.5, '#8a4326'); oval(-3, -1, 15.6, 11.2, '#c9743a'); oval(-1, -1, 4, 4, '#6a321e'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; oval(-3 + Math.cos(t) * 16.6, Math.sin(t) * 12.2, 1.5, 1.5, n % 2 ? '#d8574a' : '#f7e7c8'); }
      for (let n = 0; n < 4; n++) curve('#fff3cf', 0.8, () => { const y0 = -2.7 + n * 1.8, q = Math.sin(now * 34 + n * 2) * 1.5 * strum; g.moveTo(-12, y0); g.quadraticCurveTo(22, y0 + q, 60, y0 * 0.7); });
    }, rot);
    if (hang) { const ax = x + Math.cos(rot) * 26 * k, ay = y + Math.sin(rot) * 26 * k, q = Math.sin(now * 1.6) * 3 * (strum + 0.15); put(ax, ay, k, () => { shape('#f6e08a', () => { g.moveTo(-6, 2); g.lineTo(8, 0); g.quadraticCurveTo(12 + q, 18, 9 + q, 40); g.lineTo(-7 + q, 42); g.quadraticCurveTo(-3 + q, 20, -6, 2); }); curve('#d9bb58', 1.4, () => { g.moveTo(1, 4); g.quadraticCurveTo(5 + q, 20, 1 + q, 38); }); limb([[-7 + q, 41], [9 + q, 39.4]], '#f0b451', 2.4); }); }
  };
  /** 弹琴的王：play 弹得多快，hush 1 手掌按在弦上 */
  const player = (x, y, now, { play = 0, hush = 0, bow = 0, k = 1 } = {}) => {
    const lean = 0.05 + bow * 0.42, st = Math.sin(now * (play > 1.4 ? 13 : 7)) * 6 * cl(play), sx = Math.sin(lean) * 35, sy = -47 - Math.cos(lean) * 35, bx = sx + 10, by = sy + 27;
    king(x, y, { k, lean, nod: bow * 0.2 + 0.08 * cl(play) * Math.sin(now * 3), now, breath: Math.sin(now * 1.4) * 0.5, h1: [bx + 2, by - 2 + st], h2: [bx + 28, by - 14] });
    put(x, y, k, () => { lute(bx, by, 0.78, now, { rot: -0.46, strum: cl(play) * (1 - hush) }); const hy = by - 2 + st, hxx = bx + 3 + hush * 5; limb([[sx + 5, sy + 6], [bx - 13, by - 3], [hxx, hy]], '#1f5a70', 8); limb([[bx - 9, by - 3 + st * 0.3], [hxx, hy]], '#8a5640', 6); limb([[bx - 7, by - 3 + st * 0.35], [bx - 5, by - 3 + st * 0.4]], '#f7d583', 7); oval(hxx, hy, lerp(4, 5.6, hush), 3.8, '#8a5640'); oval(bx + 27, by - 13, 3.8, 4, '#8a5640'); });
  };

  // ── 花车：会飞的宫殿 ──
  /** 底边中点 (x, y)，宽约 230×k，高约 190×k；over() 画里面的人（原点在地板中点） */
  const flower = (x, y, k, now, over, air = 1) => put(x, y + (air ? Math.sin(now * 1.3) * 2.4 : 0), k, () => {
    glow(0, -60, 190, 0.35, '255,226,150'); if (air) for (const [u, w, r] of [[-86, 46, 12], [-30, 62, 17], [40, 62, 16], [92, 44, 11]]) oval(u + Math.sin(now * 0.6 + u) * 4, 8, w, r, 'rgba(255,248,236,.75)');
    box(-84, -122, 168, 96, '#8a3f5a'); for (const u of [-56, 0, 56]) S.arch(u, -26, 22, 84, '#f3c7a0'); over?.();
    for (const u of [-88, -28, 28, 88]) { limb([[u, -22], [u, -124]], '#f0b451', 6); limb([[u + 1.6, -24], [u + 1.6, -122]], '#c98a3c', 2); }
    vault(-100, 100, -122, 28, '#c4633f', '#9f4a30'); box(-40, -166, 80, 20, '#fdf3de', 2); for (const u of [-26, 0, 26]) S.arch(u, -147, 7, 16, '#8a4a5a'); vault(-46, 46, -166, 24, '#e07a4a', '#b95a34'); limb([[0, -190], [0, -204]], '#f0b451', 3); oval(0, -206, 4, 4, '#fff0c0');
    for (const d of [-1, 1]) S.banner?.(d * 100, -122, 54, d > 0 ? '#3a979c' : '#e0a040', now);
    shape('#e58a9c', () => { g.moveTo(-112, -28); g.quadraticCurveTo(-94, 14, 0, 16); g.quadraticCurveTo(94, 14, 112, -28); }); for (let n = 0; n < 9; n++) { const u = -88 + n * 22; shape(n % 2 ? '#f6b9c2' : '#fbd9dc', () => { g.moveTo(u - 13, -24); g.quadraticCurveTo(u - 10, 4, u, 12 - Math.abs(u) * 0.06); g.quadraticCurveTo(u + 10, 4, u + 13, -24); }); }
    limb([[-114, -28], [114, -28]], '#f0b451', 5); for (let n = 0; n <= 16; n++) oval(-106 + n * 13.2, -20 + Math.sin((n / 16) * Math.PI * 4) * 3, 4, 4, ['#f3b84a', '#fff4e6', '#e8736a'][n % 3]);
  });

  // ── 山顶的城 ──
  /** 一座宝山：山顶中点 (x, y)，山高 h、底半宽 w；i 换宝石的位置 */
  const gem = (x, y, w, h, i, now, { c = '#5d7fa8', d = '#3f5c88', e = '#86a8c8' } = {}) => {
    const t = w * 0.34; poly([[x - w, y + h], [x - w * 0.72, y + h * 0.5], [x - t * 1.25, y + h * 0.2], [x - t, y], [x + t, y], [x + t * 1.3, y + h * 0.24], [x + w * 0.7, y + h * 0.52], [x + w, y + h]], c); poly([[x + t * 0.2, y], [x + t, y], [x + t * 1.3, y + h * 0.24], [x + w * 0.7, y + h * 0.52], [x + w, y + h], [x + w * 0.24, y + h], [x + w * 0.36, y + h * 0.4]], d); poly([[x - t, y], [x - t * 0.2, y], [x - t * 0.7, y + h * 0.34], [x - t * 1.25, y + h * 0.2]], e);
    for (let n = 0; n < 11; n++) { const v = 0.12 + RN[n + i * 13] * 0.8, px = x + (RN[n + i * 17 + 40] - 0.5) * 2 * lerp(t, w * 0.86, v), py = y + h * v, q = (2 + RN[n + i * 7] * 3) * Math.min(1.5, w / 60), tw = 0.75 + 0.25 * Math.sin(now * 2 + n + i); poly([[px, py - q * 1.5], [px + q, py], [px, py + q * 1.3], [px - q, py]], GEMS[(n + i) % 6]); poly([[px - q * 0.4, py - q * 0.3], [px, py - q * 1.1], [px + q * 0.3, py - q * 0.2]], `rgba(255,255,255,${0.75 * tw})`); }
  };
  /** 山顶上小小的一场法会：佛的光、大慧的光、十个头的王 */
  const tiny = (x, y, k, now, a = 1) => { glow(x + 13 * k, y - 22 * k, 46 * k, 0.8 * a, '255,214,130'); oval(x + 13 * k, y - 21 * k, 6.4 * k, 8.6 * k, `rgba(255,248,220,${a})`); oval(x, y - 13 * k, 2.8 * k, 3.6 * k, `rgba(${MAHA},${a})`); if (k > 0.55) king(x - 15 * k, y + 1, { k: 0.36 * k }); else mini10(x - 14 * k, y, 0.62 * k); };
  /** 小城：几座楼和无忧树 */
  const town = (x, y, k, now, night = 0) => put(x, y, k, () => { for (const [u, q] of [[-74, 0.62], [74, 0.62], [-34, 0.84], [36, 0.84], [0, 1.1]]) mansion(u, 0, q, { night, lit: night }); for (const u of [-108, -54, 56, 106]) ashoka(u, 3, 0.4, now, night); for (let n = 0; n < 9; n++) oval(-96 + n * 24, 2, 3.4, 3, GEMS[n % 6]); });
  const ashoka = (x, y, k, now, night = 0) => blossom(x, y, k, now, night ? '#a8603f' : '#ee8a3f', night ? '#7f452f' : '#cf6a2c');
  /** 宝石网做成的天篷，从 y 挂下来 */
  const net = (x0, x1, y, sag, now, m = 10, a = 1) => fade(a, () => { const w = (x1 - x0) / m; for (let r = 0; r < 3; r++) for (let n = 0; n < m; n++) { const x = x0 + n * w + (r % 2) * w * 0.5, yy = y + r * sag * 0.6, q = Math.sin(now * 0.9 + n + r) * 1.4; curve('rgba(255,226,160,.85)', 1.2, () => { g.moveTo(x, yy); g.quadraticCurveTo(x + w / 2, yy + sag * 1.5 + q, x + w, yy); }); oval(x + w / 2, yy + sag * 0.75 + q * 0.5, 2.6, 3, GEMS[(n + r * 2) % 6]); oval(x, yy, 1.7, 1.7, '#fff4d0'); } });

  function isle({ now, p }) {
    const v = cam(p, now), calm = p.calm > 0.5;
    const mount = (wy, now2) => { put(200, wy, 1, () => { poly([[-250, 20], [-190, -16], [-120, -48], [-84, -104], [-46, -122], [58, -122], [92, -92], [130, -44], [214, -14], [270, 20]], '#5f8a72'); poly([[58, -122], [92, -92], [130, -44], [214, -14], [270, 20], [80, 20], [40, -50], [18, -122]], '#44705f'); poly([[-46, -122], [58, -122], [66, -112], [-54, -112]], '#e2cfa6'); for (let n = 0; n < 20; n++) { const a = -150 + n * 17, h = -8 - Math.max(0, 96 - Math.abs(a) * 0.72) * (0.3 + RN[n] * 0.6); poly([[a, h - 6], [a + 4, h], [a, h + 5], [a - 4, h]], GEMS[n % 6]); } for (let n = 0; n < 9; n++) S.palm(-210 + n * 52 + RN[n] * 14, 14, 0.36, now2, '#3f7a5a', '#2f6448'); town(4, -120, 0.42, now2); }); };
    if (calm) {
      wash(['#33406e', '#8a6a92', '#f0b08a', '#fbdca6'], -140, 176); lens(v, 0.14, () => { glow(300, 120, 120, 0.6); oval(300, 120, 17, 17, '#fff0c4'); });
      lens(v, 1, () => { mount(180, now); const q = g.createLinearGradient(0, 180, 0, 420); q.addColorStop(0, '#d99a8c'); q.addColorStop(0.5, '#7a6796'); q.addColorStop(1, '#39406e'); g.fillStyle = q; g.fillRect(-1600, 188, 3600, 1300); g.save(); g.beginPath(); g.rect(-1600, 188, 3600, 900); g.clip(); fade(0.5, () => { g.save(); g.translate(0, 376); g.scale(1, -1); mount(180, now); g.restore(); }); g.restore(); for (let n = 0; n < 12; n++) { const x = -500 + RN[n + 3] * 1400, y = 196 + RN[n + 9] * 90; limb([[x, y], [x + 40 + RN[n] * 50, y]], 'rgba(255,232,206,.28)', 1.1); } limb([[-1600, 188], [1900, 188]], 'rgba(255,236,206,.5)', 1.4); });
      return;
    }
    S.ocean(v, now, { time: 'day', storm: 0.42 * p.wave, on: () => mount(196, now) });
    if (p.wave > 0.05) lens(v, 1, () => { for (let n = 0; n < 9; n++) { const u = u1(now * 0.22 + RN[n]), x = 520 - u * 800, y = 60 + n * 13; curve(`rgba(255,255,255,${0.4 * p.wave * Math.sin(Math.PI * u)})`, 1.6, () => { g.moveTo(x, y); g.quadraticCurveTo(x - 40, y - 8, x - 80, y + 3); }); } });
  }
  function court({ now, p }) {
    const v = cam(p, now); S.palace(v, now, { time: 'day' });
    lens(v, 1, () => {
      for (const [w, x, f] of [['yaksha', -40, 1], ['yakshi', 16, 1], ['yaksha2', 70, 1], ['yakshi2', 420, -1], ['yaksha', 470, -1]]) person(w, x, 240, { face: f, breath: Math.sin(now * 1.2 + x) * 0.6, nod: 0.1 });
      put(280, 236, 1, () => { box(-78, -10, 150, 12, '#c98a3c', 2); box(-64, -20, 122, 11, '#e0a040', 2); });
      if (p.up < 0.5) { S.lionseat(284, 216, 1.12, now, -1); king(286, 202, { face: -1, sit: 1, seat: 27, now, breath: Math.sin(now * 1.3) * 0.6, nod: 0.06 }); }
      else { S.lionseat(300, 216, 1.12, now, -1); const u = p.up; king(lerp(290, 238, u), lerp(216, 236, cl(u * 1.5)), { face: -1, now, breath: Math.sin(now * 1.3) * 0.6, h1: [lerp(12, 34, u), lerp(-44, -78, u)], nod: -0.12 * u }); }
    });
  }

  // ── 海滩 ──
  function shore({ now, p }) {
    const v = cam(p, now); S.ocean(v, now, { time: 'day' });
    lens(v, 0.4, () => { poly([[-420, 214], [-330, 120], [-280, 66], [-196, 66], [-150, 118], [-60, 214]], '#7fae9a'); put(-238, 68, 0.34, () => town(0, 0, 1, now)); });
    if (p.gods > 0.02) lens(v, 0.8, () => { S.devas(250, lerp(-40, 42, p.gods), p.gods, now, 7, 54); });
    lens(v, 1, () => {
      for (const [x, i] of [[372, 0], [424, 1], [482, 2], [548, 3], [560, 1], [-190, 2]]) { const y = 224 + Math.sin(now * 1.2 + x) * 2; person(i % 2 ? 'yakshi' : 'girl', x, y + 34, { k: 0.8, face: x > 300 ? -1 : 1, h1: [18, -66], h2: [15, -64] }); } // 龙女站在浪里
      shape('#f1ddb0', () => { g.moveTo(-1600, 236); for (let x = -1600; x <= 1900; x += 60) g.lineTo(x, 226 + Math.sin(x * 0.02) * 3 + Math.sin(now * 0.9 + x * 0.01) * 1.6); g.lineTo(1900, 1400); g.lineTo(-1600, 1400); }); for (let n = 0; n < 24; n++) { const x = -560 + RN[n + 4] * 1500, y = 240 + RN[n + 44] * 46; limb([[x, y], [x + 16, y + 1]], '#dcc48e', 1.8); } for (const [x, y] of [[20, 262], [268, 268], [356, 256], [-120, 256]]) { oval(x, y, 4, 2.6, '#f7f0e6'); limb([[x - 3, y], [x + 3, y - 1]], '#e0a8a0', 1); }
      if (p.car > 0.5) { flower(-110, 232, 0.92, now, null, 0); for (const [w, x, f] of [['yaksha', -14, 1], ['yakshi2', 24, 1]]) { person(w, x, 244, { k: 0.92, face: f, breath: Math.sin(now * 1.3 + x) * 0.6, h1: [18, -56 + Math.sin(now * (p.play > 1.4 ? 11 : 6) + x) * 5 * cl(p.play)], h2: [13, -52] }); } S.drum(0, 246, 0.82); S.drum(43, 246, 0.72, '#3a979c'); person('yaksha2', -176, 246, { k: 0.92, breath: Math.sin(now) * 0.5 }); }
      buddha(300, 152, now, { r: 21 }); lotus(300, 226, 1.1); lotus(286, 228, 0.7); lotus(314, 228, 0.7);
      if (p.car > 0.5) { if (p.near > 0.55 || p.play > 0) player(p.x, 238, now, { play: p.play, hush: p.hush, bow: p.bow }); else { const go = cl((190 - p.x) / 62), wx = lerp(40, 128, go); king(wx, 238, { now, step: go > 0.02 && go < 0.98 ? now * 5 : null, lean: 0.1 + 0.18 * p.bow, h1: [17, -70], h2: [15, -68] }); } }
    });
    if (p.look > 0.02) lens(v, 1, () => { for (let n = 0; n < 7; n++) { const u = u1(now * 0.12 + n / 7); oval(lerp(284, 60, u), lerp(146, 60, u), 1.6, 1.6, `rgba(255,244,206,${p.look * Math.sin(Math.PI * u)})`); } });
  }
  function fly({ now, p }) {
    const v = cam(p, now), back = p.back > 0.5, T = now * 34 * (back ? -1 : 1); wash(back ? ['#3a3f70', '#a0688c', '#f3a884', '#fbdca6'] : ['#4f9cc0', '#a3d6d4', '#f6ecc8'], -140, 220);
    lens(v, 0.14, () => { glow(330, 40, 120, 0.55); oval(330, back ? 110 : 36, 17, 17, '#fff0c4'); });
    lens(v, 0.4, () => { flat(206, back ? '#7a6796' : '#5fb0b8'); for (let n = 0; n < 26; n++) { const x = -700 + u1(RN[n] - T / 1800) * 1800; limb([[x, 212 + RN[n + 20] * 60], [x + 24, 212 + RN[n + 20] * 60]], 'rgba(255,250,236,.45)', 1.8); } const mx = back ? lerp(-60, 90, p.x) : lerp(120, -140, p.x), my = 206; poly([[mx - 190, my], [mx - 100, my - 70], [mx - 60, my - 122], [mx + 40, my - 122], [mx + 90, my - 66], [mx + 190, my]], back ? '#6a6a86' : '#5f9a80'); town(mx - 10, my - 120, 0.36, now); });
    lens(v, 0.7, () => { for (let n = 0; n < 9; n++) { const x = -500 + u1(n / 9 - T / 1500) * 1500, y = 70 + RN[n] * 120; oval(x, y, 60, 9, 'rgba(255,252,244,.55)'); oval(x + 20, y - 9, 34, 11, 'rgba(255,252,244,.5)'); } });
    lens(v, 1, () => flower(200, 206 - Math.sin(p.x * Math.PI) * 6, 0.92, now, () => {
      if (back) { buddha(56, -72, now, { r: 13 }); bodhisattva(MAHA, 16, -58, now, { r: 6, seat: 0 }); for (const [x, y, c] of [[-14, -54, '255,190,190'], [-2, -80, '214,186,255'], [28, -92, '200,226,255']]) bodhisattva(c, x, y, now, { r: 4, seat: 0, bright: 0.7 }); king(-52, -26, { k: 0.66, now, h1: [15, -64], h2: [13, -62] }); }
      else { king(8, -26, { k: 0.72, now, h1: [30, -66], breath: Math.sin(now) * 0.5 }); person('yakshi', -58, -26, { k: 0.66 }); person('yaksha', 62, -26, { k: 0.66, face: -1 }); }
    }));
    if (back) lens(v, 1, () => { for (const [x, y, i] of [[18, 150, 0], [382, 146, 1], [-60, 196, 1]]) { const t = Math.sin(now * 2.4 + x); person(i ? 'yakshi2' : 'yakshi', x + t * 5, y + 30 + Math.sin(now * 1.8 + x) * 4, { k: 0.68, face: x < 200 ? 1 : -1, lean: t * 0.12, h1: [20 + t * 6, -96], h2: [22, -58 - t * 14], step: now * 3 }); curve('#fbd3da', 3, () => { g.moveTo(x - 22, y - 32 + t * 8); g.quadraticCurveTo(x, y - 64, x + 26, y - 30 - t * 8); }); } S.petals(now, 1); });
  }
  /** 他夸的城：山坡台地、宝石网、等着听的人 */
  function brag({ now, p }) {
    const v = cam(p, now); S.sky('day', v, now, { sun: [80, 20, 16], hills: ['#a3c8c0', '#83b39c'], y: 190 });
    lens(v, 0.6, () => { flat(196, '#8fbf8a'); for (const [x, k] of [[-160, 0.8], [40, 1.05], [250, 0.9], [440, 1.15], [640, 0.8], [820, 0.9]]) mansion(x, 212, k); for (let n = -8; n < 18; n++) if (n % 2) ashoka(n * 62, 214, 0.6, now); });
    lens(v, 1, () => { for (const [y, c, d] of [[214, '#d9c391', '#b99e68'], [240, '#e6d2a4', '#c4a972']]) { box(-1500, y, 3400, 400, c); box(-1500, y, 3400, 6, d); } net(-560, 960, 14, 17, now, 24); for (const x of [-300, -60, 180, 420, 660, 900]) { limb([[x, 250], [x, 8]], '#f0b451', 5); oval(x, 6, 6, 6, '#fff0c0'); }
      for (const [w, x, k, f] of [['yakshi', 30, 0.95, 1], ['kid', 62, 0.6, 1], ['yaksha', 110, 0.98, 1], ['yakshi2', 250, 0.95, 1], ['kid', 284, 0.56, 1], ['brother', 356, 1.32, 1], ['yaksha2', 470, 0.98, 1], ['yakshi', 520, 0.94, 1]]) person(w, x, 250, { k, face: f, breath: Math.sin(now * 1.2 + x) * 0.7, h1: w === 'kid' ? [14, -66] : undefined }); });
  }
  function grove({ now, p }) {
    const v = cam(p, now); S.sky('day', v, now, { sun: [330, 24, 16], hills: ['#a8c8b8', '#8fbf9a'], y: 190 });
    lens(v, 0.55, () => { flat(196, '#8fbf82'); for (let n = -8; n < 14; n++) ashoka(n * 58 + RN[n + 9] * 18, 212, 0.78, now); mansion(120, 212, 0.9); });
    lens(v, 1, () => { flat(222, '#a5c97f'); oval(210, 256, 380, 34, '#b9d68e'); for (const [x, k] of [[-70, 1.4], [420, 1.45], [-240, 1.6], [600, 1.5]]) ashoka(x, 232, k, now); S.chest(150, 256, 1.05, 0); S.chest(226, 262, 1.2, 1); S.chest(304, 256, 1.05, 2); S.jewels(188, 274, 1); for (const [w, x, f] of [['yakshi', 76, 1], ['yakshi2', 372, -1]]) { const t = Math.sin(now * 2 + x); person(w, x, 252, { face: f, lean: t * 0.1, h1: [22 + t * 5, -100], h2: [24, -60 - t * 10] }); } S.petals(now, 0.9, ['#ee8a3f', '#f7b45c', '#e2607a']); });
  }

  // ── 山顶的法会 ──
  const FAR = [[-250, 120, 74, 0.86], [62, 84, 58, 0.62], [340, 62, 60, 0.66], [610, 122, 78, 0.9], [-90, 40, 46, 0.5], [200, 32, 40, 0.42], [-420, 70, 66, 0.7], [470, 96, 56, 0.6], [760, 76, 66, 0.7], [-570, 110, 74, 0.86], [930, 110, 74, 0.86], [-190, 74, 40, 0.42], [420, 20, 34, 0.36], [80, 10, 30, 0.32]];
  function top({ s, now, p }) {
    const v = cam(p, now), m = p.many, mg = cl(m * 1.3);
    wash(['#4a90b4', '#a6d4cc', '#f8e8bc'], -140, 200); if (mg > 0.02) { const q = g.createLinearGradient(0, -140, 0, 220); q.addColorStop(0, `rgba(26,22,80,${0.94 * mg})`); q.addColorStop(0.6, `rgba(92,62,132,${0.88 * mg})`); q.addColorStop(1, `rgba(238,150,130,${0.7 * mg})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.12, () => stars(mg, now)); }
    if (m < 0.98) lens(v, 0.3, () => { flat(190, `rgba(96,176,186,${1 - mg})`); });
    // 多出来的山，一座一座从雾里升上来
    if (m > 0.01) for (const near of [0, 1]) { lens(v, near ? 0.6 : 0.42, () => { FAR.forEach(([x, y, w, k], i) => { if ((k > 0.61 ? 1 : 0) !== near) return; const u = ramp(m, i / 20, i / 20 + 0.32); if (u <= 0.01) return; const yy = lerp(250, y, u); gem(x, yy, w * 1.75, 250, i, now, near ? {} : { c: '#7a6fa8', d: '#5d5490', e: '#9c90c4' }); if (i === 2 || i === 8) put(x, yy, 0.3, () => town(-4, 0, 1, now)); if (u > 0.3) tiny(x + (i === 2 || i === 8 ? -26 : 0), yy + (i === 2 || i === 8 ? 8 : 0), k * (near ? 1.05 : 0.95), now, u); }); for (let n = 0; n < 12; n++) { const x = -640 + n * 140 + Math.sin(now * 0.2 + n) * 9; oval(x, 224 + RN[n] * 14, 92, 20, `rgba(250,226,222,${0.5 * mg})`); } }); }
    const lit = 1 - p.gone;
    lens(v, 0.8, () => { if (p.gods > 0.02) S.devas(170, lerp(-40, 34, p.gods), p.gods, now, 7, 58); });
    lens(v, 1, () => {
      for (const [x, k] of [[-190, 1.2], [650, 1.3], [-330, 1.5], [800, 1.5]]) ashoka(x, 226, k, now);
      if (m < 0.5) fade(1 - m * 2, () => { mansion(-70, 224, 0.95); mansion(452, 224, 1); });
      shape('#e2cfa6', () => { g.moveTo(-1600, 222); g.lineTo(1900, 222); g.lineTo(1900, 1400); g.lineTo(-1600, 1400); }); box(-1500, 219, 3400, 6, '#f3e6c6'); for (let n = 0; n < 30; n++) { const x = -640 + n * 60 + RN[n] * 24, y = 238 + RN[n + 40] * 62, q = 3 + RN[n + 9] * 3; poly([[x, y - q], [x + q * 1.5, y], [x, y + q], [x - q * 1.5, y]], GEMS[n % 6]); }
      for (const x of [-120, 402]) { limb([[x, 226], [x, -22]], '#f0b451', 6); oval(x, -26, 7, 7, '#fff0c0'); } net(-120, 402, -20, 15, now, 13, 1);
      if (p.laugh > 0.02) { const c = ['255,150,130', '255,196,110', '255,240,150', '170,236,170', '140,220,240', '170,176,255', '236,170,240']; for (let n = 0; n < 14; n++) S.beam(312, 142, (n / 14) * TAU + now * 0.06, 330 * cl(p.laugh), 64, cl(p.laugh), c[n % 7], 0.5); glow(312, 142, 190, 0.55 * cl(p.laugh), '255,220,140'); }
      if (lit > 0.02) { seat(312, 232, 0.95); buddha(312, 142, now, { r: 21 + 3 * p.laugh * (0.5 + 0.5 * Math.sin(now * 5)), a: lit, bright: 1 + 0.3 * p.laugh, still: p.gone > 0.4 ? 1 : 0 }); bodhisattva(MAHA, 216, 168, now, { r: 10 + 1.6 * p.ask * (0.5 + 0.5 * Math.sin(now * 3)), a: lit }); for (const [x, y, c] of [[392, 178, '255,190,190'], [424, 164, '214,186,255'], [456, 182, '200,226,255'], [242, 202, '240,226,140']]) bodhisattva(c, x, y, now, { r: 5.6, seat: 0, a: lit, bright: 0.7 }); }
      if (p.ask > 0.02) for (let n = 0; n < 8; n++) { const u = u1(n / 8 + now * 0.16); oval(lerp(222, 298, u), lerp(164, 146, u) - Math.sin(u * Math.PI) * 10, 1.8, 1.8, `rgba(${MAHA},${p.ask * Math.sin(Math.PI * u)})`); }
      for (const [w, x, k] of [['yaksha', -88, 0.9], ['yakshi', -44, 0.9], ['yaksha2', 4, 0.9], ['yakshi2', 44, 0.9]]) if (p.gone < 0.7) fade(1 - p.gone / 0.7, () => { const c = w[5] === 'i'; person(w, x, 244, { k, sit: p.net > 0.3 && x > 0 ? 0 : 1, seat: 9, legs: 'cross', breath: Math.sin(now * 1.2 + x) * 0.5, h1: p.net > 0.3 && x > 0 ? [20, -78] : [13, -36], h2: p.net > 0.3 && x > 0 ? [17, -76] : [12, -34] }); });
      if (p.net > 0.05 && p.gift < 0.3 && m < 0.1 && p.kx < 160) { net(182, 288, 160, 8, now, 5, p.net); for (const x of [190, 238, 280]) person('kid', x, 254, { k: 0.66, face: 1, step: now * 5, h1: [12, -92], h2: [9, -90] }); }
      const fy = 240 - p.fly * 214, moving = p.sit < 0.5 && p.fly < 0.01 && Math.abs(p.kx - 246) > 4 && Math.abs(p.kx - 130) > 4, bw = p.bow, hold = p.gift > 0.3;
      if (p.fly > 0.02) for (const [u, w, r] of [[-26, 30, 9], [0, 40, 12], [28, 30, 9]]) oval(p.kx + u, fy + 4, w, r, `rgba(255,248,236,${0.85 * p.fly})`);
      king(p.kx, fy, { now, face: p.turn > 0.5 ? -1 : 1, sit: p.sit, seat: 9, legs: 'cross', lean: 0.03 + bw * 0.4, step: moving ? now * 5 : null, breath: Math.sin(now * 1.2) * 0.5, h1: p.fly > 0.3 ? [30, -88] : hold ? [26, -66] : bw > 0.1 ? [27, -70] : p.sit > 0.5 ? [14, -34] : undefined, h2: p.fly > 0.3 ? [-24, -90] : hold ? [22, -62] : bw > 0.1 ? [25, -68] : p.sit > 0.5 ? [13, -32] : undefined });
      if (hold) { const x = p.kx + 27, y = 240 - 64; curve('#f4cf7d', 3, () => { g.moveTo(x - 9, y); g.quadraticCurveTo(x - 1, y + 34, x + 9, y); }); for (let n = 0; n <= 6; n++) { const u = n / 6; oval(x - 9 + u * 18, y + 4 * u * (1 - u) * 17, 2.7, 2.7, GEMS[n % 6]); } glow(x, y + 10, 26, 0.2); }
    });
    if (p.rain > 0.02) lens(v, 1, () => { S.petals(now * 1.6, p.rain); for (let n = 0; n < 16; n++) { const u = u1(RN[n + 21] + now * 0.09), x = p.kx + (RN[n + 60] - 0.5) * 430 + 30, y = 30 + u * 210, a = p.rain * Math.sin(Math.PI * u); if (a < 0.02) continue; if (n % 4 === 0) fade(a, () => S.parasol(x, y + 40, 40, 0.5, now + n)); else if (n % 4 === 1) fade(a, () => { curve('#f4cf7d', 2, () => { g.moveTo(x - 7, y); g.quadraticCurveTo(x, y + 20, x + 7, y); }); oval(x, y + 11, 2.6, 2.6, GEMS[n % 6]); }); else if (n % 4 === 2) fade(a, () => S.drum(x, y, 0.5, GEMS[n % 6])); else fade(a, () => lotus(x, y, 0.8)); } });
  }

  // ── 自己的宫殿，夜里 ──
  function hall({ now, p }) {
    const v = cam(p, now); S.palace(v, now, { time: 'night' });
    lens(v, 1, () => {
      S.lionseat(420, 232, 1.1, now, -1); lute(322, 208, 0.95, now, { rot: -1.82, strum: 0 });
      if (p.voice > 0.02) { for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.07), x = 236 + (RN[n + 30] - 0.5) * 150 * (1 - u * 0.5), y = -40 + u * 180; oval(x, y, 1.6, 2.6, `rgba(255,240,200,${p.voice * 0.9 * Math.sin(Math.PI * u)})`); } glow(236, 10, 150, 0.4 * p.voice, '255,232,176'); poly([[196, -300], [276, -300], [330, 236], [142, 236]], `rgba(255,236,186,${0.1 * p.voice})`); }
      const c = p.crown; king(p.x, 238, { now, face: p.turn > 0.5 ? -1 : 1, breath: Math.sin(now * 1.1) * 0.6, nod: p.voice > 0.3 ? -0.12 : 0.1, h1: c > 0.05 ? [lerp(8, 13, c), lerp(-44, -100, c)] : undefined }); oval(p.x + 2, 240, 34, 4, 'rgba(10,6,30,.35)');
      if (c > 0.3) oval(p.x + 13, 238 - lerp(44, 100, c), 4.4, 4.2, '#8a5640');
    });
  }
  function porch({ now, p }) {
    const v = cam(p, now); S.terrace(v, now, { time: 'night' });
    lens(v, 1, () => { const go = Math.abs(p.x - 236) > 6; king(p.x, 238, { now, step: go ? now * 5 : null, breath: Math.sin(now * 1.1) * 0.6, nod: go ? 0 : -0.1, h1: go ? undefined : [23, -62], h2: go ? undefined : [20, -60] }); });
  }
  /** 热天的路：前面一片水光，走近了退成干土 */
  function road({ s, now, p }) {
    const v = cam(p, now); S.wildroad(v, now, { shift: s * 26 });
    lens(v, 1, () => { const far = lerp(0.2, 1, cl(1 - p.x)), a = cl(1.15 - p.x * 1.1); if (a > 0.02) { for (let n = 0; n < 7; n++) oval(330 + Math.sin(now * 2 + n) * 5, 232 + n * 2.6, (96 - n * 9) * (0.7 + 0.3 * far), 2.6, `rgba(${n % 2 ? '226,248,250' : '140,206,222'},${0.85 * a})`); limb([[322, 226], [324, 214]], `rgba(226,246,248,${0.5 * a})`, 9); } for (let n = 0; n < 7; n++) { const q = cl(p.x * 1.6 - 0.6); limb([[280 + n * 20, 236 + (n % 3) * 7], [292 + n * 20, 233 + (n % 2) * 9], [302 + n * 20, 240]], `rgba(110,70,46,${0.8 * q})`, 1.8); }
      person('walkman', 150, 246, { step: s < 6.6 ? now * 5 : null, lean: 0.12, h1: [24, -92 + Math.sin(now) * 1], breath: 0 }); limb([[134, 250], [128, 190]], '#8a5a34', 3); });
  }
  /** 抡火把的孩子：slow 0 是一个火圈 → 1 只剩一点火 */
  function torch({ now, p }) {
    const v = cam(p, now); S.wild(v, now, { time: 'late' });
    lens(v, 1, () => { const cx = 246, cy = 136, r = 40, sl = cl(p.slow * 1.25 - 0.15), end = Math.PI * 1.72, an = lerp(now * 13, Math.round((now * 13) / TAU) * TAU + end, ramp(sl, 0.82, 1)), tail = lerp(TAU, 0.2, sl);
      for (let n = 0; n < 30; n++) { const u = n / 30, t = an - u * tail; limb([[cx + Math.cos(t) * r, cy + Math.sin(t) * r], [cx + Math.cos(t - tail / 30) * r, cy + Math.sin(t - tail / 30) * r]], `rgba(255,${Math.round(210 - u * 90)},${Math.round(130 - u * 70)},${(1 - u * 0.75) * cl(1.2 - sl * 1.1)})`, 7 - u * 3); }
      const fx = cx + Math.cos(an) * r, fy = cy + Math.sin(an) * r; glow(cx, cy, 130, 0.4 * (1 - sl * 0.6), '255,160,80');
      const ax = 201, ay = 174, dd = Math.hypot(fx - ax, fy - ay), hq = Math.min(34, dd * 0.6) / dd, px = lerp(ax, fx, hq), py = lerp(ay, fy, hq);
      person('boy', 196, 248, { k: 0.94, h1: [(px - 196) / 0.94, (py - 248) / 0.94], breath: 0 }); limb([[px, py], [fx, fy]], '#8a5a34', 3.4); oval(px, py, 3.8, 3.8, '#94603d'); S.flames(fx, fy + 5, 13, 22, now); glow(fx, fy, 40, 0.7, '255,190,100');
      person('girl', 330, 250, { k: 0.86, face: -1 }); person('kid', 366, 252, { k: 0.72, face: -1 }); });
  }
  /** 心：那些山都收回到他站的地方；脚下是一面静水。in 0 → 1 收进去，flip 倒影显出来 */
  function mind({ now, p }) {
    const v = cam(p, now), q = p.in; wash(['#0d1032', '#241f58', '#54407e'], -140, 230); lens(v, 0.12, () => stars(1, now));
    lens(v, 1, () => {
      const hill = () => { [[-190, 60, 1.25], [190, 54, 1.25], [-120, -10, 0.95], [122, -14, 0.95], [0, -46, 0.8], [-262, -20, 0.9], [262, -24, 0.9]].forEach(([dx, dy, k], i) => { const u = ramp(q, i * 0.07, 0.5 + i * 0.07), t = Math.sin(now * 0.5 + i) * 4, x = 200 + dx * (1 - u) * 0.86, y = 150 + dy * (1 - u) + t * (1 - u), z = k * (1 - u); if (z < 0.05) return; put(x, y, z, () => { gem(0, 0, 40, 62, i, now, { c: '#6f86c0', d: '#52659c', e: '#9cb2dc' }); if (z > 0.3) tiny(0, 0, 0.9, now, 1); poly([[-42, 60], [42, 60], [20, 78], [-16, 82]], '#46568a'); }); }); };
      const man = () => { if (q > 0.2) glow(202, 176, 130, 0.75 * ramp(q, 0.3, 1), '255,226,160'); king(200, 238, { now, breath: Math.sin(now * 0.9) * 0.5, h1: [15, -66], h2: [13, -64] }); };
      hill(); man(); const z = g.createLinearGradient(0, 238, 0, 420); z.addColorStop(0, '#4a4380'); z.addColorStop(1, '#141338'); g.fillStyle = z; g.fillRect(-1600, 238, 3600, 1300);
      if (p.flip > 0.02) { g.save(); g.beginPath(); g.rect(-1600, 239, 3600, 900); g.clip(); fade(0.55 * p.flip, () => { g.save(); g.translate(0, 477); g.scale(1, -1); man(); g.restore(); }); g.restore(); }
      for (let n = 0; n < 9; n++) { const w = (30 + n * 30) * (1 - p.flip * 0.4); limb([[200 - w, 241 + n * 7], [200 + w, 241 + n * 7]], `rgba(190,190,240,${0.35 * (1 - p.flip) + 0.05})`, 1.2); }
    });
  }

  /** 两座宝山隔着云对坐：左边是王，右边是佛 */
  function two({ now, p }) {
    const v = cam(p, now); S.sky('dawn', v, now, { hills: null }); lens(v, 0.3, () => flat(214, '#c08a94')); lens(v, 0.45, () => { for (const [x, y, w] of [[-190, 130, 60], [560, 124, 64], [-360, 110, 70], [730, 110, 70]]) { gem(x, y, w, 240, Math.abs(x) % 9, now, { c: '#a988ac', d: '#8a6a94', e: '#c9a9c4' }); tiny(x, y, 0.7, now, 0.9); } });
    lens(v, 0.75, () => { for (let n = 0; n < 12; n++) oval(-640 + n * 150 + Math.sin(now * 0.25 + n) * 10, 244 + RN[n] * 14, 110, 26, 'rgba(255,238,226,.75)'); });
    lens(v, 1, () => {
      for (const [x, i] of [[84, 2], [318, 5]]) { gem(x, 214, 210, 330, i, now, { c: '#7f9cc4', d: '#5d7aa6', e: '#b4cbe2' }); box(x - 72, 210, 144, 9, '#f3e6c6', 3); for (let n = 0; n < 10; n++) oval(x - 64 + n * 14.2, 215, 3, 2.6, GEMS[(n + i) % 6]); }
      seat(318, 212, 0.9); buddha(318, 126, now, { r: 21 }); bodhisattva(MAHA, 262, 176, now, { r: 7.5 }); seat(84, 212, 0.9);
      king(84, 180, { now, sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now * 1.1) * 0.5, lean: 0.03 + p.ask * 0.12, h1: [lerp(14, 30, p.ask), lerp(-26, -46, p.ask)], h2: [12, -24] });
      for (let n = 0; n < 10; n++) oval(200 + (n - 4.5) * 26 + Math.sin(now * 0.4 + n) * 6, 262 + RN[n] * 16, 44, 13, 'rgba(255,244,234,.8)');
    });
  }
  const jar = (x, y, k) => put(x, y, k, () => { shape('#b5603a', () => { g.moveTo(-10, -62); g.quadraticCurveTo(-9, -52, -20, -44); g.quadraticCurveTo(-34, -24, -13, 0); g.lineTo(13, 0); g.quadraticCurveTo(34, -24, 20, -44); g.quadraticCurveTo(9, -52, 10, -62); }); shape('#8f4528', () => { g.moveTo(4, -56); g.quadraticCurveTo(12, -50, 20, -44); g.quadraticCurveTo(34, -24, 13, 0); g.lineTo(3, 0); g.quadraticCurveTo(20, -26, 4, -50); }); limb([[-12, -62], [12, -62]], '#d98a5a', 5); for (let n = 0; n < 7; n++) { const u = -21 + n * 7; poly([[u, -36], [u + 3.5, -30], [u + 7, -36]], '#f3d9a8'); } limb([[-24, -28], [24, -28]], '#f3d9a8', 1.8); });
  /** 桌上的瓶子和一双手：hold 0 紧抓着 → 1 松开 */
  function pot({ now, p }) {
    const v = cam(p, now), o = p.hold; S.palace(v, now, { time: 'dusk', lamps: 0 });
    lens(v, 1, () => { box(-1500, 226, 3400, 400, '#5a3040'); box(60, 214, 280, 14, '#a8653a', 3); box(60, 226, 280, 6, '#7f4828'); for (const x of [78, 322]) box(x - 6, 230, 12, 80, '#8a5230'); glow(200, 180, 110, 0.35 + 0.35 * o, '255,226,160'); jar(200, 214, 1);
      for (const d of [-1, 1]) { const hx = 200 + d * lerp(25, 66, o), hy = lerp(184, 208, o); limb([[200 + d * 150, 262], [200 + d * lerp(78, 112, o), 226], [hx + d * 6, hy]], '#1f5a70', 17); limb([[200 + d * lerp(62, 98, o), lerp(210, 218, o)], [hx, hy]], '#8a5640', 11); limb([[200 + d * lerp(68, 102, o), lerp(213, 220, o)], [200 + d * lerp(64, 98, o), lerp(211, 218, o)]], '#f7d583', 13); for (let n = 0; n < 4; n++) limb([[hx, hy - 3 + n * 3], [hx - d * lerp(13, 9, o), hy - 9 + n * 6 + o * 4]], '#8a5640', 4.4); } });
  }
  /** 月亮底下的兔子：两只耳朵远看像一对角 */
  function hare({ now, p }) {
    const v = cam(p, now); S.wild(v, now, { time: 'late', sun: [214, 62, 38] });
    lens(v, 1, () => { shape('#3f5a72', () => { g.moveTo(-60, 250); g.quadraticCurveTo(200, 176, 470, 250); g.lineTo(1900, 262); g.lineTo(1900, 900); g.lineTo(-1600, 900); g.lineTo(-1600, 262); }); const X = 210, Yy = 214, t = Math.sin(now * 1.3) * 1.2, e = lerp(0.9, 0.18, p.up);
      put(X, Yy, 1.25, () => { oval(-20, -6, 6, 6, '#fbf4e6'); oval(-6, -13, 20, 13, '#b98d68'); oval(-10, -4, 13, 5, '#a27850'); limb([[8, -4], [16, -1]], '#b98d68', 5); oval(13, -27 + t * 0.4, 9.4, 8.4, '#c79c76'); for (const [u, c, r] of [[7, '#a27850', -e * 1.2], [12, '#c79c76', -e + 0.12]]) put(u, -32, 1, () => { oval(0, -13, 3.6, 14, c); oval(0.6, -12, 1.7, 10, '#e8b8a4'); }, r); oval(17, -28, 1.3, 1.5, '#2a1f24'); oval(22, -25, 1.6, 1.3, '#d98a80'); });
      for (let n = 0; n < 14; n++) { const x = 90 + n * 18 + RN[n] * 8; limb([[x, 222 + Math.abs(x - 205) * 0.09], [x + 3, 212 + Math.abs(x - 205) * 0.09]], '#6f93a0', 2); }
      if (p.touch > 0.02) { person('boy', lerp(400, 316, p.touch), 244, { k: 0.8, face: -1, step: p.touch < 0.95 ? now * 5 : null, h1: [lerp(10, 36, p.touch), lerp(-50, -66, p.touch)], lean: 0.12 }); } });
  }
  /** 同一团火：小屋、宫殿、园子 */
  function fires({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: [90, 30, 14], hills: ['#2a3166', '#262a58'], y: 196 });
    lens(v, 1, () => { flat(222, '#2c3f58'); for (const x of [-300, -190, 150, 620, 760]) S.tree(x, 226, 0.9, '#26485a', '#1f3a4c'); S.leafhut(20, 230, 1.35, 1); S.oil(20, 226, 0.7, now); person('walkman', 82, 242, { k: 0.8, face: -1, sit: 1, seat: 14, h1: [26, -30] });
      mansion(300, 230, 1.35, { night: 1, lit: 1 }); for (const x of [204, 398]) S.lampstand(x, 236, 1.1, now, 1); box(420, 226, 260, 6, '#3a5266'); ashoka(560, 232, 1.25, now, 1); S.blaze(490, 244, 44, 56, now); for (const u of [-14, 0, 14]) limb([[490 + u - 14, 247], [490 + u + 14, 242]], '#6a4030', 5); person('girl', 440, 248, { k: 0.86, h1: [22, -44] }); person('kid', 536, 250, { k: 0.7, face: -1, h1: [22, -48] }); });
  }
  /** 一颗种子长成一棵开花结果的树：grow 0 → 1 */
  function seedling({ now, p }) {
    const v = cam(p, now), q = p.grow; S.sky('pale', v, now, { sun: [80, 40, 16], hills: ['#a9bfae', '#8fb08c'], y: 200 });
    lens(v, 1, () => { flat(214, '#a8c07c'); box(-1600, 226, 3600, 1300, '#8a5f42'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 238 + RN[n + 30] * 60, 4, 2.4, '#75492f'); limb([[-1600, 226], [1900, 226]], '#6f8f4e', 5);
      const h = 150 * ramp(q, 0.12, 0.8); for (const [a, b] of [[-26, 26], [0, 34], [24, 24], [-12, 32]]) { const u = ramp(q, 0.05, 0.5); curve('#e2c69a', 2.4, () => { g.moveTo(200, 246); g.quadraticCurveTo(200 + a * 0.3 * u, 246 + b * 0.6 * u, 200 + a * u, 246 + b * u); }); } oval(200, 244, 7, 5.4, '#e0a860'); oval(198, 242.6, 3, 2, '#f7d8a0');
      if (h > 1) { const sw = Math.sin(now * 0.9) * 2; curve('#6a8a42', lerp(3, 7, q), () => { g.moveTo(200, 243); g.quadraticCurveTo(196, 230 - h * 0.5, 200 + sw, 230 - h); });
        for (let n = 0; n < 9; n++) { const u = (n + 1) / 10, a = ramp(q, 0.2 + u * 0.4, 0.45 + u * 0.45); if (a < 0.03) continue; const d = n % 2 ? 1 : -1, y = 230 - h * u * 0.94, x = 200 - 3 * Math.sin(u * 3); limb([[x, y], [x + d * 24 * a, y - 13 * a]], '#6a8a42', 3); put(x + d * 26 * a, y - 14 * a, a * (1.15 - u * 0.3), () => { shape(n % 3 ? '#5f9f56' : '#78b563', () => { g.moveTo(0, 0); g.quadraticCurveTo(6, -15, 24, -12); g.quadraticCurveTo(18, 4, 0, 0); }); limb([[1, -1], [18, -9]], '#4a8244', 1.2); }, 0, d); if (n === 3 || n === 6) { const f = ramp(q, 0.82, 1); oval(x + d * 20 * a, y + 4, 6.4 * f, 7.4 * f, '#e2604a'); oval(x + d * 20 * a - 2, y + 1.6, 2 * f, 2 * f, '#ffc2a6'); } }
        const f = ramp(q, 0.72, 1); put(200 + sw, 230 - h, f, () => { for (let n = 0; n < 7; n++) put(0, 0, 1, () => oval(0, -13, 6, 11, n % 2 ? '#f7b7c0' : '#f090a2'), (n / 7) * TAU); oval(0, 0, 6, 6, '#f3b84a'); }); } });
  }
  /** 画在墙上的人像，和墙前面走过去的人 */
  function wall({ s, now, p }) {
    const v = cam(p, now); wash(['#8a5a44', '#c98f62'], -140, 220);
    lens(v, 1, () => { box(-1500, -500, 3400, 730, '#e6c794'); box(-1500, 30, 3400, 8, '#a8543a'); box(-1500, 206, 3400, 10, '#a8543a'); for (let x = -900; x < 1400; x += 26) oval(x, 211, 3, 3, '#f3d9a8'); for (let n = -7; n < 16; n++) { const x = n * 74 + 20, d = n % 2 ? 1 : -1, c = ['#b4553c', '#4f7f78', '#c98a3a', '#7d5a7a'][((n % 4) + 4) % 4]; put(x, 196, 1.18, () => { limb([[-6, -40], [-13, -18], [-6, 0]], c, 9); limb([[4, -40], [15, -20], [20, 0]], c, 9); poly([[-11, -78], [11, -78], [9, -38], [-9, -38]], c); limb([[9, -74], [24, -60], [27, -84]], c, 6); limb([[-9, -74], [-20, -58], [-14, -44]], c, 6); oval(1, -92, 9, 10.5, c); oval(-6, -99, 5, 5, c); limb([[-10, -56], [10, -56]], '#e6c794', 2); limb([[-6, -72], [6, -72]], '#e6c794', 1.6); }, 0, d); } for (let n = 0; n < 9; n++) { const x = -260 + n * 120 + RN[n] * 40, y = 60 + RN[n + 9] * 110; limb([[x, y], [x + 8, y + 12], [x + 4, y + 24]], '#c9a26a', 1.4); }
      flat(230, '#a5744e'); limb([[-1500, 230], [1900, 230]], '#7f5236', 3); const X = 40 + s * 24; for (const [w, dx, k, f] of [['walkman', 0, 1, 1], ['girl', -56, 0.95, 1], ['kid', -92, 0.66, 1]]) person(w, X + dx, 254, { k, face: f, step: now * 5.4 + dx }); for (const [w, dx] of [['yaksha2', 0], ['yakshi', 50]]) person(w, 430 - s * 20 + dx, 262, { k: 1.04, face: -1, step: now * 5 + dx }); });
  }
  /** 水边的人看见自己的影子，伸手去捞 */
  function pool({ now, p }) {
    const v = cam(p, now), r = p.reach; S.wild(v, now, { time: 'day', sun: [80, 20, 16] });
    lens(v, 1, () => { box(-1600, 236, 3600, 1300, '#3f8fa0'); box(-1600, 236, 3600, 5, '#d3ecdc'); const ripple = Math.sin(now * 5) * 2.4 * r, girl = (a) => person('girl', 190, 232, { sit: 1, seat: 24, legs: 'none', lean: 0.55 + 0.12 * r, nod: 0.3, a, h1: [lerp(30, 47, r), lerp(-16, -1, r)], h2: [22, -10] }), skirt = () => { shape('#477888', () => { g.moveTo(170, 206); g.lineTo(196, 206); g.quadraticCurveTo(212, 222, 204, 233); g.lineTo(158, 233); g.quadraticCurveTo(164, 216, 170, 206); }); };
      fade(0.6, () => { g.save(); g.translate(ripple, 472); g.scale(1, -1); skirt(); girl(1); g.restore(); }); for (let n = 0; n < 9; n++) limb([[90 + RN[n] * 60 + ripple * 2, 246 + n * 9], [200 + RN[n + 9] * 90 + ripple * 2, 246 + n * 9]], 'rgba(220,244,240,.35)', 1.6);
      if (r > 0.5) for (const w of [14, 26]) { g.beginPath(); g.ellipse(238, 240, w * (0.8 + 0.2 * Math.sin(now * 3)), 3.2, 0, 0, Math.PI); g.strokeStyle = 'rgba(240,252,246,.7)'; g.lineWidth = 1.6; g.stroke(); }
      poly([[-1600, 226], [214, 226], [204, 238], [-1600, 238]], '#8fb274'); poly([[-1600, 236], [206, 236], [198, 244], [-1600, 244]], '#7a6a4a'); skirt(); girl(1); S.bush(90, 230, 1); S.bush(20, 230, 1.4); for (const x of [330, 350, 372]) limb([[x, 262], [x + 3, 200]], '#4f8a5a', 3.4); lotus(300, 258, 1); lotus(420, 270, 1.2); });
  }
  return { isle, isleCalm: isle, court, shore, shoreAsk: shore, fly, flyBack: fly, brag, grove, top, topBack: top, hall, hallLate: hall, porch, road, torch, mind, two, pot, potLate: pot, hare, fires, seed: seedling, wall, pool };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
