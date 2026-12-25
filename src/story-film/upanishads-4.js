// 《奥义书》第 4 章（羯陀奥义书下半），「讲成故事」：灯还亮着，死神一个比方接一个比方地讲：窗、钻木的火、城、借火的灯、倒长的树。最后灯灭了，结解开了，那支凯多回家。
// 宫门、厅堂、马车、父亲的院子和两个人的长相都在 upanishad-stage.js；这里只有本章自己的场面。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BOY, KATHA, YAMA, upStage } from './upanishad-stage.js';
import { RN, chain } from './people.js';

const H = { cx: 200, cy: 150, z: 1, say: 0, ask: 0, lean: 0, eyes: 0, dark: 0, chest: 0, thumb: 0, pour: 0, drill: 0, spark: 0, mirror: 0, flip: 0, own: 0, knots: 0, rope: 0, lamp: 1, pinch: 0 };
const START = {
  hall: { ...H }, eyes: { ...H, cx: 160, cy: 160, z: 1.6 }, face: { ...H, cx: 200, z: 1.3 }, drill: { ...H, cx: 250, cy: 190, z: 1.6 }, thumb: { ...H, cx: 140, cy: 180, z: 1.8 }, water: { ...H, cx: 200, cy: 180, z: 1.6 }, answer: { ...H, cx: 230, z: 1.2 },
  out: { ...H, cx: 200, cy: 170, z: 1.4 }, recall: { ...H, cx: 200, z: 1.2 }, mirror: { ...H, cx: 200, cy: 170, z: 1.4 }, sit: { ...H, cx: 150, cy: 170, z: 1.6, eyes: 0.4 }, rope: { ...H, cx: 220, cy: 180, z: 1.5, knots: 5, rope: 1 },
  windows: { cx: 200, cy: 150, z: 1, turn: 0, lit: 0 },
  net: { cx: 200, cy: 160, z: 1, drop: 0 },
  dream: { cx: 200, cy: 160, z: 1.1, night: 0 },
  sea: { cx: 200, cy: 150, z: 1, lit: 0 },
  sun: { cx: 200, cy: 160, z: 1, t: 0 },
  rain: { cx: 200, cy: 140, z: 1, run: 0 },
  city: { cx: 200, cy: 150, z: 0.9, gone: 0, breath: 0 },
  paths: { cx: 200, cy: 150, z: 1, go: 0 },
  doze: { cx: 200, cy: 160, z: 1.3, dream: 0 },
  lamps: { cx: 120, cy: 160, z: 1.2, n: 0, wind: 0 },
  puddle: { cx: 200, cy: 160, z: 1.1 },
  night: { cx: 200, cy: 150, z: 1.05, off: 0 },
  tree: { cx: 200, cy: 150, z: 0.9, shake: 0 },
  run: { cx: 200, cy: 150, z: 1, x: -40 },
  away: { cx: 200, cy: 140, z: 1 },
  again: { cx: 200, cy: 160, z: 1.1, go: 0 },
  still: { cx: 200, cy: 160, z: 1, stop: 0 },
  reed: { cx: 200, cy: 160, z: 1.2, pull: 0 },
  bye: { cx: 200, cy: 150, z: 1.1, bow: 0, x: 176 },
  walk: { cx: 200, cy: 130, z: 0.8, x: 150 },
  home: { cx: 96, cy: 170, z: 1.8 },
};
export const BEATS = chain(START, [
  ['那盏灯还亮着', 'hall', 8, { cx: 190, cy: 164, z: 1.35 }],
  ['窗子全朝着街', 'windows', 8, { cx: 200, cy: 158, z: 1.25 }],
  ['把眼睛转回来，看见了', 'windows', 8, { turn: 1, lit: 1, cx: 186, cy: 172, z: 1.8 }],
  ['那支凯多闭上了眼睛。里面是黑的', 'eyes', 8, { eyes: 1, dark: 0.9, cx: 130, cy: 184, z: 2.6 }],
  ['外面的东西总在叫人', 'net', 8, { drop: 1, cx: 204, cy: 160, z: 1.2 }],
  ['夜里闭着眼睛做梦', 'dream', 8, { night: 1, cx: 200, cy: 150, z: 1.2 }],
  ['死神说，凭的都是自我', 'face', 7, { say: 1, cx: 262, cy: 160, z: 2 }],
  ['在水之前就已经生出', 'sea', 8, { lit: 1, cx: 200, cy: 166, z: 1.25 }],
  ['他也没有躲', 'face', 7, { say: 0, lean: 0.6, cx: 200, cy: 172, z: 1.55 }],
  ['死神拿来两块木头', 'drill', 8, { drill: 1, cx: 246, cy: 196, z: 2 }],
  ['冒了一点烟，然后亮了', 'drill', 8, { drill: 1, spark: 1, cx: 232, cy: 206, z: 2.7 }],
  ['太阳也「从那里升起', 'sun', 9, { t: 0.87, cx: 200, cy: 150, z: 1.05 }],
  ['那支凯多伸出大拇指看了看', 'thumb', 8, { thumb: 1, chest: 1, cx: 134, cy: 190, z: 3 }],
  ['水顺着山坡四散流走', 'rain', 9, { run: 1, cx: 206, cy: 156, z: 1.2 }],
  ['死神拿起水壶', 'water', 8, { pour: 1, cx: 198, cy: 190, z: 2.3 }],
  ['死神又讲了一座城', 'city', 8, { cx: 200, cy: 156, z: 1.05 }],
  ['也是天上的天鹅', 'city', 8, { cx: 204, cy: 120, z: 1.5 }],
  ['有一天他走了，城门全开着', 'city', 9, { gone: 1, cx: 200, cy: 164, z: 1.15 }],
  ['那支凯多坐直了', 'answer', 8, { say: 0.8, ask: 0.3, cx: 200, cy: 166, z: 1.5 }],
  ['比如一棵草，一棵树', 'paths', 9, { go: 1, cx: 200, cy: 156, z: 1.12 }],
  ['看门的老人靠在柱子上睡着了', 'doze', 9, { dream: 1, cx: 206, cy: 154, z: 1.35 }],
  ['老人醒了，去点院子里的灯', 'lamps', 8, { n: 3, cx: 128, cy: 172, z: 1.45 }],
  ['就像唯一的火进入了世界', 'lamps', 9, { n: 9, cx: 200, cy: 150, z: 0.95 }],
  ['吹进帐子，就是帐子的形状', 'lamps', 8, { wind: 1, cx: 300, cy: 150, z: 1.4 }],
  ['太阳照着花，也照着泥水坑', 'puddle', 8, { cx: 206, cy: 176, z: 1.4 }],
  ['我要怎样才能认识它呢', 'out', 7, { ask: 0.5, cx: 180, cy: 176, z: 1.9 }],
  ['把灯捻灭了', 'out', 7, { ask: 0, pinch: 1, lamp: 0, dark: 0.7, cx: 214, cy: 186, z: 2.4 }],
  ['在那里，太阳不发光', 'night', 9, { off: 1, cx: 200, cy: 140, z: 1.15 }],
  ['那支凯多睁大眼睛，等着', 'out', 6, { lamp: 0, dark: 0.86, pinch: 0, cx: 160, cy: 176, z: 1.8 }],
  ['先是碗有了一道边', 'out', 9, { lamp: 0, dark: 1, own: 1, cx: 180, cy: 186, z: 1.8 }],
  ['它倒着长', 'tree', 9, { cx: 200, cy: 140, z: 1.05 }],
  ['树上每一片叶子都在颤', 'tree', 8, { shake: 1, cx: 196, cy: 180, z: 1.7 }],
  ['说出了最后一个，也是第五个', 'run', 9, { x: 262, cx: 214, cy: 146, z: 1.08 }],
  ['死神正好不在家', 'away', 7, { cx: 206, cy: 176, z: 1.6 }],
  ['就得再来一回', 'again', 8, { go: 1, cx: 206, cy: 164, z: 1.25 }],
  ['死神递给他一面铜镜', 'mirror', 8, { mirror: 1, cx: 152, cy: 186, z: 2.7 }],
  ['那支凯多把镜子翻过来', 'mirror', 8, { flip: 1, cx: 146, cy: 180, z: 2.2 }],
  ['现在，它们慢下来了', 'still', 9, { stop: 1, cx: 214, cy: 164, z: 1.15 }],
  ['觉也不再活动', 'still', 8, { cx: 128, cy: 176, z: 2 }],
  ['这一次，他没有睁开', 'sit', 9, { eyes: 1, chest: 1, dark: 0.55, cx: 132, cy: 186, z: 2.7 }],
  ['这样的人，正坐在他对面', 'sit', 8, { eyes: 0, chest: 0.5, dark: 0, say: 0.5, cx: 206, cy: 166, z: 1.45 }],
  ['死神把自己那条绳套放在桌上', 'rope', 9, { knots: 0, cx: 204, cy: 190, z: 2.3 }],
  ['教导就到此为止', 'rope', 6, { cx: 204, cy: 152, z: 1.05 }],
  ['一点一点往外抽', 'reed', 9, { pull: 1, cx: 206, cy: 160, z: 1.5 }],
  ['死神把他送到门口', 'bye', 9, { bow: 1, x: 128, cx: 172, cy: 160, z: 1.5 }],
  ['别人只要这样认识', 'walk', 8, { x: -60, cx: 120, cy: 132, z: 0.85 }],
  ['经文没有写他怎么走回家', 'home', 10, { cx: 214, cy: 156, z: 1.06 }],
]);

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more }), bare = { top: null, gown: 0 };
const FOLK = {
  dweller: P('#a26a44', '#241b20', '#e8dcc2', '#c9ba98', '#5f8f7a', { ...bare }), young: P('#a87048', '#1f1820', '#c94a68', '#a23753', '#f0b451', { bun: 1, top: '#d9647a' }), eager: P('#94603d', '#241b20', '#e9a53f', '#c4842a', '#3a979c', { ...bare, turban: '#e9b44c' }),
  indra: P('#c08a5a', '#241a22', '#f0b84a', '#cc942f', '#a8402f', { top: '#f7d271', crown: 1 }),
};

const sets = (K) => {
  const S = upStage(K, FOLK), { g } = K, { poly, limb, box, oval, glow, put, wash, lens, person, blaze, oil, tree, arch, cam, curve, shape, flat, sky, u1, self, black, jug, stool, yard, gateway, hall, talk, car5 } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const boy = (x, y, now, o = {}) => person('naci', x, y, { k: BOY, breath: br(now, 1), ...o });
  const yama = (x, y, now, o = {}) => person('yama', x, y, { k: YAMA, breath: br(now), rim: 0.3, rimC: '255,206,150', ...o });
  /** 天鹅，头朝右 */
  const goose = (x, y, k, now) => put(x, y, k, () => { const w = Math.sin(now * 5); poly([[-14, 0], [-28, -4], [-26, 5], [-12, 5]], '#e2dcd0'); shape('#d9d2c4', () => { g.moveTo(-8, -2); g.quadraticCurveTo(-14, -14 * w - 8, -26, -30 * w - 6); g.quadraticCurveTo(0, -20 * w - 6, 6, -2); }); oval(0, 0, 17, 7.4, '#fffaf0'); curve('#fffaf0', 5.4, () => { g.moveTo(13, -2); g.quadraticCurveTo(26, -4, 33, -13); }); oval(35, -15, 5, 4, '#fffaf0'); poly([[39, -17], [47, -14], [39, -12]], '#e8a23c'); shape('#fffdf6', () => { g.moveTo(-9, -3); g.quadraticCurveTo(-6, -18 * w - 8, -16, -38 * w - 8); g.quadraticCurveTo(8, -24 * w - 8, 9, -3); }); });

  /** 厅堂：所有两个人的场面共用，用参数区分 */
  const room = ({ now, p }) => {
    const v = cam(p, now); hall(v, now, { lamp: p.lamp });
    lens(v, 1, () => {
      const Y = 208, pour = p.pour, dr = p.drill, sp = p.spark, mi = p.mirror;
      let hand, hand2, bhand; if (pour > 0.05) { hand = [lerp(18, 50, pour), lerp(-45, -62, pour)]; hand2 = [lerp(12, 46, pour), lerp(-42, -58, pour)]; }
      if (dr > 0.05) { const t = Math.sin(now * 9) * 3 * (1 - sp); hand = [47, -34 + t]; hand2 = [44, -30 - t]; } if (p.pinch > 0.05) hand = [lerp(18, 60, p.pinch), lerp(-45, -45, p.pinch)]; if (mi > 0.05) bhand = [30, -46]; if (p.thumb > 0.05) bhand = [lerp(24, 12, p.thumb), lerp(-60, -46, p.thumb)]; if (p.rope > 0.05 && p.knots > 0.3) hand = [48, -40 + Math.sin(now * 3) * 1.6];
      const D = dr > 0.05;
      talk(now, { say: p.say, ask: p.ask, lean: Math.max(p.lean, pour * 0.6, dr * 1.1, p.pinch * 0.9, p.rope && p.knots > 0.3 ? 0.55 : 0), eyes: p.eyes, chest: p.chest, hand, hand2, bhand, lamp: p.lamp, table: 0 });
      // 矮桌和桌上的东西
      stool(KATHA.table, 242, D || p.rope ? 86 : 72, 34, '#b57c46', '#7d4d28');
      if (D) { box(188, 203, 50, 7, '#8a5a34', 2); oval(213, 204, 4, 1.6, '#4a2f22'); const jx = Math.sin(now * 9) * 1.4 * (1 - sp); limb([[213 + jx * 0.4, 204], [215 - jx, 168]], '#74482c', 5.4); for (let n = 0; n < 5; n++) { const u = u1(now * 0.35 + n / 5), a = Math.sin(u * Math.PI) * ramp(sp, 0, 0.4) * (1 - 0.6 * ramp(sp, 0.7, 1)); oval(212 + Math.sin(now + n * 2) * 5 * u, 200 - u * 44, 3 + u * 6, 2.4 + u * 5, `rgba(240,232,220,${0.45 * a})`); } if (sp > 0.5) blaze(203, 204, 12 * ramp(sp, 0.5, 1), 17 * ramp(sp, 0.5, 1), now); oil(172, 208, 0.9, now, p.lamp); }
      else { const BX = pour > 0.02 ? 201 : 174; oil(p.rope || pour > 0.02 ? 170 : 198, Y, p.rope ? 0.9 : 1.15, now, p.lamp); if (!p.rope) { S.bowl(BX, Y + 1, 0.9, 1); if (pour > 0.1) { oval(BX, Y - 9.4, 9.4, 2.4, '#a9d8e6'); } } }
      if (pour > 0.1) { const hx = 284 - 50 * YAMA, hy = 236 - 62 * YAMA; jug(hx + 5, hy + 10, 0.72, -1.15 * pour); if (pour > 0.7) { limb([[207, 163], [202 + Math.sin(now * 9) * 0.4, Y - 9]], '#bfe4f0', 2.6); for (let n = 0; n < 3; n++) { const u = u1(now * 0.8 + n / 3); oval(201 + (n - 1) * 4, Y - 9.4, 3 * u, 0.9 * u, `rgba(255,255,255,${0.8 * (1 - u)})`); } } }
      if (p.rope) S.noose(214, 209, 0.92, p.knots, 0);
      if (mi > 0.05) { const f = p.flip, sx = Math.abs(1 - 2 * f), x = 128 + 32 * BOY + 3, y = 238 - 58 * BOY; put(x, y, 1, () => { limb([[0, 12], [0, 25]], '#8a5a34', 4); g.save(); g.scale(Math.max(0.08, sx), 1); oval(0, 0, 14, 16, '#c98a3c'); oval(0, 0, 11.6, 13.6, f > 0.5 ? '#a86f30' : '#f2d08a'); if (f <= 0.5) { g.beginPath(); g.ellipse(0, 0, 11.4, 13.4, 0, 0, TAU); g.save(); g.clip(); oval(1, 1, 6.6, 7.2, '#1f1820'); oval(-0.6, 2.2, 5.4, 6.2, '#b57c55'); oval(2, -7, 3, 3, '#1f1820'); box(-6, 9, 12, 8, '#b57c55', 3); poly([[-9, 12], [-4, -16], [0, -16], [-5, 14]], 'rgba(255,255,255,.4)'); g.restore(); } g.restore(); }); }
      if (p.thumb > 0.3) { const x = 128 + 13 * BOY, y = 238 - 47 * BOY; limb([[x - 1, y], [x - 1, y - 6]], '#b57c55', 3); }
      if (p.dark > 0.01) { const o = p.own; black(p.dark * lerp(1, 0.72, o), 134, 188, 24 + 30 * o); if (o > 0.02 || p.eyes > 0.2 || p.lamp < 0.1) {
        // 黑里先显出来的边：碗、桌子、手
        const a = ramp(o, 0.05, 0.35), b = ramp(o, 0.35, 0.65), c = ramp(o, 0.65, 1); if (a > 0) { glow(174, 200, 34, 0.55 * a, '255,232,170'); curve(`rgba(255,238,190,${a})`, 1.8, () => { g.moveTo(162.4, 199); g.quadraticCurveTo(164, 209, 174, 209); g.quadraticCurveTo(184, 209, 185.6, 199); g.closePath(); }); } if (b > 0) { glow(200, 212, 60, 0.35 * b, '255,232,170'); curve(`rgba(255,230,170,${b})`, 1.8, () => { g.moveTo(164, 209); g.lineTo(236, 209); g.moveTo(170, 216); g.lineTo(172, 242); g.moveTo(230, 216); g.lineTo(228, 242); }); } if (c > 0) { glow(140, 206, 56, 0.6 * c, '255,232,170'); boy(128, 238, now, { sit: 1, seat: 27, a: c, nod: 0.2, h1: [22, -44], h2: [28, -40] }); self(126, 200, 4.4, now, c); } if (p.chest > 0.02) self(126, 200, 4.6, now, p.chest); } }
    });
  };

  const court = (v, now) => {
    sky('night', v, now, { sun: [66, 34, 15], hills: null }); lens(v, 0.8, () => { box(-1500, 86, 3400, 146, '#4d3f70'); for (let n = -7; n < 12; n++) { const x = n * 96 + 8; box(x, 86, 18, 140, '#6a5a90'); box(x + 12, 86, 6, 140, '#58497c'); arch(x + 57, 226, 28, 100, '#332a56'); } box(-1500, 74, 3400, 14, '#6a5a90'); limb([[-1500, 88], [1900, 88]], '#d9a850', 3); });
    lens(v, 1, () => { flat(222, '#5f4c72'); for (let n = 0; n < 16; n++) limb([[-500 + n * 90, 224], [-640 + n * 108, 420]], '#6d5982', 2); });
  };

  return {
    hall: room, eyes: room, face: room, drill: room, thumb: room, water: room, answer: room, out: room, recall: room, mirror: room, sit: room, rope: room,
    /** 一间屋子，窗子全朝着街 */
    windows({ now, p }) {
      const v = cam(p, now), t = p.turn; wash(['#2b2340', '#4a3450', '#6e4a54'], -40, 230);
      lens(v, 1, () => { flat(228, '#54394a'); for (const x of [-116, 40, 196, 352]) { g.save(); g.beginPath(); g.rect(x, 70, 112, 104); g.clip(); put(x, 0, 1, () => { box(0, 60, 112, 120, '#9fd6d8'); oval(56, 84, 8, 8, '#fff3c4'); box(0, 128, 112, 60, '#f0cf98'); S.townhouse(8, 146, 44, 52, (x + 200) % 5 | 0); S.townhouse(62, 148, 46, 60, 1 + ((x + 200) % 3 | 0)); for (let n = 0; n < 4; n++) S.mini(-20 + u1(now * 0.05 * (n % 2 ? 1 : -1) + n * 0.27) * 150, 172, 0.86, n * 3 + x, n === 1 ? 0.6 : 0); }); g.restore(); const c = '#a8693c'; box(x - 6, 64, 124, 8, c); box(x - 6, 172, 124, 9, c); box(x - 6, 64, 7, 112, c); box(x + 111, 64, 7, 112, c); poly([[x, 181], [x + 112, 181], [x + 90, 262], [x - 40, 262]], 'rgba(255,226,170,.13)'); }
        self(224, 206, 7, now, p.lit); if (p.lit > 0.05) oval(224, 236, 40, 5, `rgba(255,220,140,${0.35 * p.lit})`);
        person('dweller', 160, 240, { face: t > 0.5 ? 1 : -1, nod: t > 0.5 ? 0.14 : -0.1, lean: t > 0.5 ? 0.06 : 0.12, breath: br(now), h1: t > 0.5 ? [20, -54] : [30, -66], h2: t > 0.5 ? undefined : [26, -62] }); });
    },
    /** 追着外面的东西跑，走进网里 */
    net({ now, p }) {
      const v = cam(p, now), d = p.drop; S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => {
        for (let n = 0; n < 5; n++) { const x = 270 + n * 15 + Math.sin(now * 2 + n * 2) * 7, y = 150 + (n % 3) * 17 + Math.cos(now * 2.4 + n) * 6, w = Math.abs(Math.sin(now * 9 + n)); glow(x, y, 15, 0.7, '255,220,130'); oval(x - 3.4 * w, y, 4 * w + 1, 5, '#ffd76a'); oval(x + 3.4 * w, y, 4 * w + 1, 5, '#f59a5a'); }
        [['kidA', 214, 0.98, 'eager'], ['kidB', 164, 0.94, 'young'], ['kidC', 116, 0.98, 'dweller']].forEach(([, x, k, w], n) => person(w, x + Math.sin(now * 1.4 + n) * 5, 240 + n * 2, { k, step: now * 5 + n * 1.4, lean: 0.22, nod: -0.2, h1: [36, -80], h2: [32, -72] }));
        // 网：从上面张着落下来
        const y0 = lerp(-150, 66, d); for (let r = 0; r <= 7; r++) curve('rgba(235,210,160,.85)', 2, () => { for (let n = 0; n <= 14; n++) { const u = n / 14, x = 40 + u * 300, y = y0 + r * 24 - Math.sin(u * Math.PI) * 42 * (1 - r / 9) + Math.sin(now * 1.5 + n) * 1.5; n ? g.lineTo(x, y) : g.moveTo(x, y); } }); for (let n = 0; n <= 14; n++) curve('rgba(235,210,160,.85)', 2, () => { const u = n / 14, x = 40 + u * 300; for (let r = 0; r <= 7; r++) { const y = y0 + r * 24 - Math.sin(u * Math.PI) * 42 * (1 - r / 9) + Math.sin(now * 1.5 + n) * 1.5; r ? g.lineTo(x, y) : g.moveTo(x, y); } }); });
    },
    /** 夜里闭着眼睛，也看得见 */
    dream({ now, p }) {
      const v = cam(p, now); wash(['#1a1c48', '#34305e', '#5a4670'], -40, 226); lens(v, 0.9, () => { arch(330, 224, 30, 112, '#4a4070'); arch(330, 224, 25, 104, '#2a3a74'); for (let n = 0; n < 7; n++) oval(312 + RN[n] * 36, 136 + RN[n + 9] * 60, 1, 1, '#f0ecff'); }); lens(v, 1, () => {
        flat(222, '#3f3560'); S.couch(200, 240, 1.1, '#8a6aa0', '#6a4c80'); S.sleeper('dweller', 200, 201, 0.98, now);
        const a = p.night; if (a < 0.03) return; glow(200, 96, 130 * a, 0.45 * a, '255,226,170'); g.save(); g.beginPath(); g.ellipse(202, 92, 118 * a, 60 * a, 0, 0, TAU); g.clip(); wash(['#8fd0cc', '#fbe6b0'], 40, 130); flat(122, '#8fc27a'); S.blossom(120, 130, 0.5, now); S.blossom(286, 130, 0.56, now, '#f9dc9a', '#e9bf70'); person('dweller', 200 + Math.sin(now * 0.7) * 30, 136, { k: 0.5, step: now * 4, face: Math.cos(now * 0.7) > 0 ? 1 : -1, h1: [22, -90], h2: [-18, -84] }); for (let n = 0; n < 4; n++) goose(110 + u1(now * 0.06 + n * 0.25) * 200, 62 + (n % 2) * 12, 0.36, now + n); g.restore(); for (const [x, y, r] of [[156, 158, 7], [150, 174, 4.4]]) oval(x, y, r * a, r * 0.8 * a, 'rgba(255,240,200,.8)'); });
    },
    /** 水还没有的时候，洞里已经亮着 */
    sea({ now, p }) {
      const v = cam(p, now), a = p.lit; wash(['#04050f', '#0b0f2a', '#182048'], -60, 230); lens(v, 0.4, () => { for (let n = 0; n < 7; n++) oval(-160 + n * 120, 120 + Math.sin(now * 0.3 + n * 2) * 14, 110, 16, 'rgba(70,80,140,.16)'); }); lens(v, 1, () => {
        shape('#1b2048', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 210); g.quadraticCurveTo(40, 190, 110, 120); g.quadraticCurveTo(190, 50, 280, 112); g.quadraticCurveTo(360, 190, 1900, 214); g.lineTo(1900, 900); }); shape('#07091c', () => { g.moveTo(146, 232); g.quadraticCurveTo(142, 142, 200, 136); g.quadraticCurveTo(258, 142, 254, 232); }); oval(200, 232, 54, 8, '#0f1434'); self(200, 194, 6 + 7 * a, now, 0.3 + 0.7 * a);
        for (let k = 0; k < 4; k++) { const y0 = lerp(330, 244 + k * 12, ramp(a, 0.4, 1)); curve(`rgba(120,150,220,${0.75 - k * 0.12})`, 2, () => { for (let x = -500; x <= 900; x += 14) { const y = y0 + Math.sin(x * 0.03 + now * 1.2 + k) * 3; x === -500 ? g.moveTo(x, y) : g.lineTo(x, y); } }); } });
    },
    /** 日出到日落 */
    sun({ now, p }) {
      const v = cam(p, now), t = p.t, a = Math.PI * (1 - t), x = 200 + Math.cos(a) * 170, y = 206 - Math.sin(a) * 160, h = Math.sin(a), m = (A, B) => `rgb(${A.map((q, i) => Math.round(lerp(q, B[i], h))).join(',')})`; wash([m([52, 44, 98], [90, 163, 196]), m([190, 96, 106], [170, 214, 208]), m([250, 186, 120], [242, 230, 191])]); lens(v, 0.6, () => { glow(x, y, 120, 0.8, '255,236,180'); oval(x, y, 20, 20, '#fff3cc'); }); lens(v, 0.7, () => S.ridge(204, 14, m([96, 66, 110], [130, 160, 160]), 0.012, 2)); lens(v, 1, () => { S.river(208, 300, now); poly([[x - 16, 210], [x + 16, 210], [x + 46, 290], [x - 46, 290]], 'rgba(255,244,200,.4)'); shape('#5f7f58', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 246); g.lineTo(70, 240); g.quadraticCurveTo(170, 244, 220, 270); g.lineTo(300, 900); }); boy(110, 246, now, { nod: lerp(-0.1, -0.32, h) }); yama(62, 248, now, { nod: -0.14, h1: [34, lerp(-60, -92, h)] }); });
    },
    rain({ now, p }) {
      const v = cam(p, now), r = p.run; wash(['#4a5a78', '#8496a4', '#b9c2ba']); lens(v, 0.3, () => S.ridge(214, 30, '#7f8f9c', 0.012, 1)); lens(v, 1, () => { flat(226, '#6f8f62'); shape('#7d7a74', () => { g.moveTo(-40, 236); g.lineTo(60, 160); g.lineTo(110, 148); g.lineTo(170, 60); g.lineTo(206, 40); g.lineTo(250, 74); g.lineTo(290, 150); g.lineTo(350, 178); g.lineTo(450, 236); }); shape('#696660', () => { g.moveTo(206, 40); g.lineTo(250, 74); g.lineTo(290, 150); g.lineTo(350, 178); g.lineTo(450, 236); g.lineTo(230, 236); g.lineTo(222, 120); });
        const ways = [[[204, 46], [176, 84], [120, 154], [66, 172], [-10, 238], [-90, 262]], [[204, 46], [190, 100], [164, 160], [150, 200], [96, 246], [60, 290]], [[208, 46], [214, 110], [204, 168], [220, 210], [206, 250], [214, 296]], [[210, 48], [244, 90], [262, 160], [270, 200], [316, 244], [346, 292]], [[210, 48], [256, 86], [296, 156], [360, 186], [430, 238], [500, 264]]];
        ways.forEach((w, n) => { const q = r * (w.length - 1), pts = [w[0]]; for (let i = 1; i < w.length; i++) { const u = cl(q - i + 1); if (u <= 0) break; pts.push([lerp(w[i - 1][0], w[i][0], u), lerp(w[i - 1][1], w[i][1], u)]); } if (pts.length > 1) { limb(pts, '#a9d3e6', 6); limb(pts, '#e4f4fa', 2.2); } if (r > 0.9) { const i = Math.floor(u1(now * 0.3 + n * 0.2) * 5), u = u1(u1(now * 0.3 + n * 0.2) * 5); oval(lerp(w[i][0], w[i + 1][0], u), lerp(w[i][1], w[i + 1][1], u), 3, 3, '#ffffff'); } });
        [['dweller', 34, 258, -1], ['young', 176, 268, -1], ['eager', 372, 262, 1]].forEach(([w, x, y, f], n) => { if (r > 0.6) person(w, x + f * Math.sin(now * 0.8 + n) * 16, y, { k: 0.56, face: f, step: now * 7 + n, lean: 0.3, h1: [36, -70] }); });
        for (let n = 0; n < 60; n++) { const u = u1(RN[n] + now * (1 + RN[n + 60] * 0.5)), x = -200 + RN[n + 120] * 800 - u * 30, y = -120 + u * 420; limb([[x, y], [x - 4, y + 15]], 'rgba(226,238,248,.5)', 1.5); } });
    },
    /** 十一道门的城 */
    city({ now, p }) {
      const v = cam(p, now), go = p.gone, b = Math.sin(now * 1.3); sky(go > 0.5 ? 'night' : 'dusk', v, now, { sun: go > 0.5 ? [330, 30, 13] : [320, 130, 19], y: 198, hills: go > 0.5 ? ['#2a3166', '#262a58'] : ['#8a5580', '#6f4872'] });
      lens(v, 1, () => { const n0 = go > 0.5 ? 1 : 0, [w, d, e] = n0 ? ['#5d5688', '#4a4472', '#8a7a9a'] : ['#e0b88c', '#c49468', '#f0c868'], lit = 1 - ramp(go, 0.2, 0.7); flat(224, n0 ? '#2f3460' : '#b59a72'); S.mansion(200, 160, 0.78, { night: n0, lit: lit * 0.9 }); for (const x of [104, 296]) S.townhouse(x - 26, 160, 52, 52, x % 4, { night: n0, lit: lit * n0 });
        box(20, 146, 360, 90, w); box(20, 150, 360, 5, e); for (let x = 20; x < 380; x += 20) box(x, 136, 12, 12, w, 2); box(20, 188, 360, 4, d); for (const x of [8, 356]) { box(x, 118, 36, 118, w); box(x + 24, 118, 12, 118, d); S.vault(x - 2, x + 38, 118, 16, '#a8543a', '#84402c'); }
        for (let n = 0; n < 11; n++) { const up = n < 6, x = up ? 62 + n * 55.2 : 88 + (n - 6) * 56, y = up ? 186 : 236, h = up ? 28 : 38, hw = up ? 9 : 13; arch(x, y, hw + 3, h + 5, d); arch(x, y, hw, h, lit > 0.05 ? '#ffcf82' : '#1b1a40'); if (lit > 0.05) glow(x, y - h * 0.4, 26, 0.45 * lit); const o = go, l = hw * 0.9 * (1 - 0.72 * o); if (go < 0.98 && lit > 0.5) { poly([[x - hw * 0.86, y - h * 0.7], [x - hw * 0.86 + l * 0.35, y - h * 0.68], [x - hw * 0.86 + l * 0.35, y], [x - hw * 0.86, y]], '#8a4a34'); poly([[x + hw * 0.86, y - h * 0.7], [x + hw * 0.86 - l * 0.35, y - h * 0.68], [x + hw * 0.86 - l * 0.35, y], [x + hw * 0.86, y]], '#8a4a34'); } else { for (const s of [-1, 1]) poly([[x + s * hw * 0.86, y - h * 0.7], [x + s * hw * 1.7, y - h * 0.62], [x + s * hw * 1.7, y + 3], [x + s * hw * 0.86, y]], '#6a4050'); } }
        // 住在城中间的那一位；走的时候从最上面出去
        const y = lerp(66, -120, ramp(go, 0.25, 1)); self(200, y, 9, now, 1); if (go < 0.3) for (let n = 0; n < 5; n++) { const u = u1(now * 0.24 + n / 5), out = b > 0; oval(200 + (n - 2) * 9, lerp(136, 90, u), 2, 2, `rgba(255,236,180,${0.7 * Math.sin(u * Math.PI) * (out ? 1 : 0.6)})`); }
        if (go < 0.4) { goose(150 + Math.sin(now * 0.3) * 16, 32, 0.9, now); for (let n = 0; n < 7; n++) S.mini(60 + u1(n * 0.15 + now * 0.012) * 280, 262 + (n % 2) * 6, 0.9, n * 3 + 1); } else for (let n = 0; n < 6; n++) { const u = u1(now * 0.12 + n / 6); put(20 + u * 360, 256 + Math.sin(u * 9 + n) * 6, 1, () => oval(0, 0, 4, 2, '#8a7a9a'), now * 2 + n); } });
    },
    /** 走的人：有的又进了人家，有的成了草木 */
    paths({ now, p }) {
      const v = cam(p, now), q = p.go; sky('dawn', v, now, { sun: [204, 150, 20], y: 186, hills: ['#a0788c', '#8a7f84'] }); lens(v, 1, () => { flat(200, '#94a672'); poly([[186, 300], [226, 300], [120, 214], [84, 214]], '#e2c496'); poly([[186, 300], [226, 300], [330, 214], [294, 214]], '#cdbb8a');
        S.townhouse(44, 214, 74, 68, 0, { lit: 1 }); S.townhouse(-40, 214, 74, 60, 2, { lit: 1 }); person('young', 124, 226, { k: 0.72, nod: 0.3, breath: br(now), h1: [16, -48], h2: [13, -44] }); const t = ramp(q, 0.55, 1); tree(316, 226, 0.7 + 0.5 * t); tree(372, 220, 0.9); for (let n = 0; n < 16; n++) { const x = 256 + n * 9, h = (10 + RN[n] * 12) * (0.6 + 0.6 * t); limb([[x, 240 + (n % 3) * 6], [x + Math.sin(now * 1.4 + n) * 3, 240 + (n % 3) * 6 - h]], '#5d8f4c', 2.6); }
        const L = [[130, 192, 0], [122, 196, 0.35], [316, 168, 0.15], [290, 232, 0.5]]; L.forEach(([tx, ty, o], n) => { const u = u1(now * 0.09 + o), w = Math.min(q * 1.6, 1), x = lerp(206, tx, u), y = lerp(284, ty, u) - Math.sin(u * Math.PI) * 34; self(x, y, 5, now + n, w * Math.sin(u * Math.PI) ** 0.5); }); });
    },
    /** 看门的老人在打瞌睡 */
    doze({ now, p }) {
      const v = cam(p, now), a = p.dream; hall(v, now, { lamp: 0.3 }); lens(v, 1, () => { box(124, 60, 30, 172, '#8a5668'); box(144, 60, 10, 172, '#6e4258'); box(116, 222, 46, 14, '#5e3750', 2); person('keeper', 172, 238, { k: 0.98, sit: 1, seat: 14, legs: 'front', lean: -0.14, nod: 0.62 + Math.sin(now * 0.9) * 0.05, breath: Math.sin(now * 1) * 0.9 }); oil(236, 238, 0.9, now, 0.6);
        if (a > 0.03) { for (const [x, y, r] of [[204, 146, 4], [218, 132, 6.4]]) oval(x, y, r * a, r * 0.8 * a, 'rgba(255,240,200,.85)'); glow(290, 96, 110 * a, 0.5 * a, '255,226,170'); g.save(); g.beginPath(); g.ellipse(290, 96, 86 * a, 46 * a, 0, 0, TAU); g.clip(); wash(['#9fd6d8', '#fbe6b0'], 50, 130); flat(120, '#a8cc86'); tree(236, 128, 0.44); const j = Math.abs(Math.sin(now * 3)) * 5; person('keeper', 290, 132, { k: 0.5, step: now * 3, h1: [24, -84] }); person('naci', 326, 132 - j, { k: 0.34, face: -1, h1: [22, -92], h2: [-16, -90] }); S.lotus(262, 131, 0.5); g.restore(); } });
    },
    /** 院子里的灯，都从一根火把借火 */
    lamps({ now, p, B }) {
      const v = cam(p, now), mv = moving(p, B, 'n', 0.05), w = p.wind; court(v, now); lens(v, 1, () => { const X = (n) => 66 + n * 34, one = (n) => { const on = cl(p.n - n), x = X(n), f = 14 * on, sway = Math.sin(now * 5 + n) * (1 + 3 * w); if (on > 0.05) glow(x, 196, 46, 0.42 * on); let y = 226; if (n % 4 === 0) { S.lampstand(x, 238, 0.86, now, 0); y = 238 - 63 * 0.86; } else if (n % 4 === 1) { oval(x, 230, 13, 9, '#c9803a'); box(x - 6, 218, 12, 6, '#e0a848', 2); y = 217; } else if (n % 4 === 2) { box(x - 15, 226, 30, 9, '#a8643a', 3); for (const u of [-9, 0, 9]) if (on > 0.05) flame(x + u, 226, f * 0.7, sway); y = null; } else { poly([[x - 5, 238], [x + 5, 238], [x + 10, 206], [x - 10, 206]], '#3a979c'); y = 206; } if (y !== null && on > 0.05) flame(x + (n % 4 === 0 ? 7 : 0), y, f, sway); }; for (let n = 0; n < 9; n++) one(n);
        if (w > 0.02) { const s = Math.sin(now * 1.6); limb([[330, 70], [330, 236]], '#8a5f34', 5); limb([[430, 70], [430, 236]], '#8a5f34', 5); limb([[324, 74], [436, 74]], '#d9a850', 4); shape('#c25a78', () => { g.moveTo(332, 76); g.lineTo(428, 76); g.bezierCurveTo(428 - 40 * w, 120, 428 - 66 * w + s * 6, 160, 420 - 40 * w + s * 8, 214); g.lineTo(336 - 46 * w + s * 8, 206); g.bezierCurveTo(336 - 70 * w + s * 6, 160, 332 - 44 * w, 120, 332, 76); }); for (let n = 1; n < 4; n++) curve('#a23f5c', 2, () => { const x = 332 + n * 24; g.moveTo(x, 78); g.bezierCurveTo(x - 40 * w, 120, x - 66 * w + s * 6, 160, x - 43 * w + s * 8, 208); }); tree(238 + s * 2, 232, 1.25, '#2f6b67', '#255650'); for (let n = 0; n < 8; n++) { const u = u1(now * 0.4 + n / 8); curve(`rgba(220,226,255,${0.6 * w * Math.sin(u * Math.PI)})`, 2, () => { const x = 450 - u * 300, y = 90 + n * 15; g.moveTo(x + 40, y); g.quadraticCurveTo(x + 10, y - 8, x - 26, y + 2); }); oval(300 - u * 140, 110 + n * 12 + Math.sin(u * 8) * 8, 4, 2, '#3f8a78'); } }
        const kx = X(Math.min(8.4, Math.max(0, p.n - 0.6))) + 6; if (w < 0.5) { person('keeper', kx, 250, { k: 0.96, face: -1, step: mv ? now * 5 : null, lean: 0.12, breath: br(now, 2), h1: [30, -62] }); limb([[kx - 29, 250 - 58], [kx - 34, 250 - 82]], '#8a5a34', 4); blaze(kx - 35, 250 - 82, 11, 20, now); } }); },
    /** 太阳照着花，也照着泥水坑 */
    puddle({ now, p }) {
      const v = cam(p, now); S.street(v, now, { time: 'day', deck: 0 }); lens(v, 1, () => { glow(300, 40, 120, 0.8, '255,240,190'); oval(300, 40, 18, 18, '#fff3c4'); for (let n = 0; n < 4; n++) poly([[292 + n * 5, 52], [298 + n * 5, 52], [214 + n * 46, 260], [160 + n * 46, 260]], 'rgba(255,244,196,.16)'); oval(236, 250, 74, 13, '#8a6a48'); oval(236, 250, 66, 10, '#a07e58'); oval(250, 249, 12, 3.4, '#fff3c4'); glow(250, 249, 26, 0.6, '255,244,200'); for (let n = 0; n < 4; n++) oval(200 + n * 21, 251 + (n % 2) * 3, 8, 1.6, '#7a5c3e'); for (let n = 0; n < 5; n++) { const x = 104 + n * 15, y = 240 - (n % 2) * 9; limb([[x, 250], [x, y - 14]], '#5d9a52', 2.6); S.lotus(x, y - 9, 0.7, ['#f09aac', '#f3b84a'][n % 2], '#fbe3da'); } person('dweller', 338, 246, { face: -1, k: 0.96, sit: 1, seat: 12, legs: 'cross', nod: 0.24, h1: [15, -64], h2: [18, -26], breath: br(now) }); }); },
    /** 太阳、月亮、星星、闪电、火，一样一样暗下去 */
    night({ now, p }) {
      const v = cam(p, now), o = p.off, a = (n) => 1 - [0.94, 0.94, 1, 0.8][n] * ramp(o, 0.1 + n * 0.17, 0.26 + n * 0.17); wash(['#0a0e2c', '#1c2050', '#38305e']); g.fillStyle = `rgba(3,3,12,${0.9 * o})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.4, () => { S.stars(a(1), now); glow(96, 60, 90, 0.8 * a(0), '255,226,160'); if (a(0) > 0.02) oval(96, 60, 21, 21, `rgba(255,236,180,${a(0)})`); glow(300, 60, 70, 0.6 * a(1), '210,222,255'); if (a(1) > 0.02) oval(300, 60, 16, 16, `rgba(240,240,250,${a(1)})`); }); lens(v, 1, () => { const l = a(2) * (0.5 + 0.5 * Math.sin(now * 5) ** 2); if (l > 0.02) { limb([[214, -20], [196, 34], [214, 44], [190, 110]], `rgba(226,232,255,${l})`, 3.4); limb([[204, 60], [226, 88]], `rgba(226,232,255,${l * 0.8})`, 2); } flat(232, `rgb(${Math.round(lerp(48, 10, o))},${Math.round(lerp(44, 9, o))},${Math.round(lerp(84, 24, o))})`); const f = a(3); limb([[180, 234], [222, 228]], '#4a3230', 6); limb([[182, 228], [220, 234]], '#4a3230', 6); if (f > 0.02) blaze(201, 230, 34 * f, 56 * f, now); }); },
    /** 根朝上、枝朝下的树 */
    tree({ now, p }) {
      const v = cam(p, now), h = p.shake; wash(['#fff0c0', '#f0b98a', '#9a6a92', '#4a4078'], -120, 240); lens(v, 0.4, () => { glow(200, -30, 260, 0.9, '255,246,210'); for (let n = 0; n < 8; n++) oval(-140 + n * 100, 190 + RN[n] * 34, 60, 8, 'rgba(255,230,220,.2)'); }); const q = h * Math.sin(now * 26) * 1.3; lens(v, 1, () => put(200 + q * 0.4, 0, 1, () => { for (const [x, y, w] of [[-120, -50, 7], [-72, -70, 8], [-28, -84, 9], [22, -84, 9], [70, -68, 8], [122, -46, 7]]) curve('#8a5f4a', w, () => { g.moveTo(x * 0.12, 34); g.quadraticCurveTo(x * 0.3, -14, x, y); }); shape('#8a5f4a', () => { g.moveTo(-26, 14); g.quadraticCurveTo(-13, 40, -14, 96); g.lineTo(16, 96); g.quadraticCurveTo(14, 40, 28, 14); }); for (const [x, y, w] of [[-108, 132, 9], [-56, 164, 10], [2, 176, 11], [60, 162, 10], [112, 130, 9]]) curve('#7a5240', w, () => { g.moveTo(0, 84); g.quadraticCurveTo(x * 0.3, 120, x, y); }); for (const [x, y, r, c] of [[-116, 146, 34, '#3a7a5c'], [118, 144, 34, '#3a7a5c'], [-62, 176, 38, '#3a7a5c'], [66, 174, 38, '#3a7a5c'], [0, 192, 40, '#4f9566'], [-90, 160, 28, '#4f9566'], [92, 158, 28, '#4f9566'], [-30, 172, 28, '#66ab74'], [34, 174, 28, '#66ab74']]) oval(x, y, r * 1.2, r, c); for (let n = 0; n < 54; n++) { const x = -146 + RN[n + 200] * 292, y = 134 + RN[n + 260] * 84 - Math.abs(x) * 0.1; put(x + h * Math.sin(now * 31 + n * 2) * 1.8, y, 1, () => { shape(n % 3 ? '#8cc98a' : '#f0dc8c', () => { g.moveTo(0, -5); g.bezierCurveTo(-6, -4, -5, 4, 0, 10); g.bezierCurveTo(5, 4, 6, -4, 0, -5); }); }, Math.sin(now * (1.2 + 22 * h) + n) * (0.14 + 0.2 * h)); } }));
      if (h > 0.05) lens(v, 1, () => { for (let n = 0; n < 7; n++) { const u = u1(now * 0.2 + n / 7); put(70 + n * 42 + Math.sin(now + n) * 8, 190 + u * 90, 1, () => oval(0, 0, 4, 2.4, '#8cc98a'), now * 2 + n); } }); },
    /** 火在烧，太阳在发热，风在跑，死神也在跑 */
    run({ now, p }) {
      const v = cam(p, now); wash(['#4a2f5e', '#a8506a', '#f0a060']); lens(v, 0.3, () => { const s = 1 + 0.05 * Math.sin(now * 6); glow(306, 66, 120, 0.9, '255,220,150'); oval(306, 66, 25 * s, 25 * s, '#fff0b8'); }); lens(v, 0.6, () => S.ridge(214, 18, '#6a3a62', 0.013, 3)); lens(v, 1, () => { flat(226, '#54345a'); for (let n = 0; n < 9; n++) { const u = u1(now * 0.7 + n / 9); curve(`rgba(255,232,220,${0.55 * Math.sin(u * Math.PI)})`, 2.4, () => { const x = -140 + u * 660, y = 80 + n * 15; g.moveTo(x - 60, y); g.quadraticCurveTo(x - 10, y - 9, x + 40, y + 2); }); } for (const x of [-60, 26, 392, 470]) blaze(x, 238, 30, 60, now + x); person('indra', p.x - 158, 236, { k: 1.02, step: now * 8, lean: 0.24, h1: [28, -70], h2: [-10, -40] }); const X = p.x - 158 + 30; limb([[X - 14, 168], [X + 16, 156]], '#fff0c0', 5); for (const s of [-1, 1]) poly([[X + 1 + s * 14, 162 - s * 6], [X + 1 + s * 24, 151 - s * 6], [X + 1 + s * 28, 162 - s * 8], [X + 1 + s * 24, 168 - s * 6]], '#f0b451'); yama(p.x - 30, 242, now, { step: now * 7.4, lean: 0.26, nod: 0.02, h1: [30, -58], h2: [-14, -42] }); }); },
    /** 那三天：门槛上的孩子，门里空着的座位 */
    away({ now, p }) { const v = cam(p, now); gateway(v, now, { open: 1, lit: 0.7 }); lens(v, 1, () => { put(232, 226, 0.5, () => { stool(0, 0, 66, 42, '#c08a5a', '#8a5a40'); box(-24, -92, 48, 52, '#8f3f50', 6); limb([[-24, -92], [24, -92]], '#d9a850', 4); }); boy(186, 243, now, { face: -1, sit: 1, seat: 24, lean: 0.16, nod: 0.24, h1: [24, -22], h2: [21, -18] }); }); },
    /** 再来一回：身体换了一件又一件 */
    again({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { oval(200, 242, 190, 9, 'rgba(230,190,140,.4)'); const who = [['dweller', 0.98], ['young', 0.94], ['eager', 0.98], ['keeper', 0.98]]; who.forEach(([w, k], n) => person(w, 62 + n * 84, 240, { k, step: now * 3.4 + n, breath: br(now, n) })); const u = p.go * 3, i = Math.min(2, Math.floor(u)), t = u - i, x = 62 + (i + t) * 84, y = 178 - Math.sin(t * Math.PI) * 74; self(x, y, 7, now, 1); }); },
    /** 五匹马停下来 */
    still({ now, p }) { const v = cam(p, now), q = p.stop, s = 1 - q, roll = now * 30 * (s > 0.05 ? 1 : 0); sky('dawn', v, now, { sun: [320, 120, 19], y: 192, hills: ['#a08a9c', '#8f8a84'] }); lens(v, 0.6, () => { flat(200, '#b8b47c'); for (let n = -6; n < 13; n++) tree(n * 96 + RN[n + 12] * 30, 207, 0.5, '#7f9f74', '#6a8a62'); }); lens(v, 1, () => { flat(218, '#a9ac72'); box(-1600, 224, 3600, 44, '#e0bd8a'); limb([[-1600, 224], [2000, 224]], '#c9a26c', 3); car5(132, 248, 0.94, s > 0.05 ? now * lerp(0.7, 1.2, s) : now * 0.4, { go: s > 0.05 ? s : 0, roll, light: 1 + 0.2 * q }); if (s > 0.05) for (let n = 0; n < 6; n++) { const u = u1(now * 0.8 + n / 6); oval(70 - u * 70, 248 - u * 14, 6 + u * 10, 4 + u * 6, `rgba(240,216,176,${0.5 * s * (1 - u)})`); } }); },
    /** 从草里抽出草芯 */
    reed({ now, p }) { const v = cam(p, now), q = p.pull; gateway(v, now, { open: 1, lit: 0.8, day: 0.7 }); lens(v, 1, () => { for (let n = 0; n < 22; n++) { const x = 20 + n * 5.4 + RN[n] * 6, h = 60 + RN[n + 30] * 44, w = Math.sin(now * 1.2 + n) * 5; curve(n % 2 ? '#a9a860' : '#8a8f52', 3, () => { g.moveTo(x, 252); g.quadraticCurveTo(x + w * 0.3, 252 - h * 0.6, x + w + 6, 252 - h); }); if (n % 3 === 0) oval(x + w + 6, 252 - h - 5, 3, 8, '#e2cfa0', 0.2); }
      boy(176, 250, now, { k: 0.98, nod: 0.24, h1: [30, lerp(-56, -92, q)], h2: [27, -48] }); const X = 176 + 30, y0 = 250 - 48 * 0.98; curve('#8fa552', 7, () => { g.moveTo(X - 3, y0 + 46); g.lineTo(X - 2, y0 - 16); }); curve('#b7c878', 2, () => { g.moveTo(X - 4.4, y0 + 44); g.lineTo(X - 3.4, y0 - 15); }); const ty = lerp(y0 - 22, y0 - 62, q); glow(X, ty + 10, 30, 0.7 * q, '255,246,210'); limb([[X - 1.6, y0 - 14], [X, ty - 10]], '#fffbe8', 3.4); }); },
    bye({ now, p, B }) { const v = cam(p, now), mv = moving(p, B, 'x', 2), b = p.bow; gateway(v, now, { open: 1, lit: 0.8, day: 0.9 }); lens(v, 1, () => { person('keeper', 262, 228, { k: 0.94, face: -1, nod: 0.24, lean: 0.12, breath: br(now, 2), h1: [16, -50], h2: [13, -47] }); yama(216, 238, now, { face: -1, lean: 0.04 + 0.6 * b, nod: 0.1 + 0.2 * b, h1: b > 0.4 ? [30, -52] : undefined, h2: b > 0.4 ? [27, -50] : undefined }); boy(p.x, 250, now, { face: mv ? -1 : 1, step: mv ? now * 5 : null, nod: 0.24, lean: mv ? 0 : 0.16, h1: mv ? undefined : [18, -56], h2: mv ? undefined : [15, -53] }); self(p.x, 250 - 55 * BOY, 3.6, now, 0.9); }); },
    walk({ now, p }) { const v = cam(p, now); gateway(v, now, { open: 1, lit: 0.6, day: 1 }); lens(v, 1, () => { yama(222, 236, now, { face: -1 }); const x = p.x; S.footprints(150, x + 14, 252, 60, 'rgba(110,70,90,.45)'); boy(x, 250, now, { face: -1, step: now * 5.4 }); self(x, 250 - 55 * BOY, 3.6, now, 0.9); }); },
    /** 天快亮，院门开着，灯还没有熄 */
    home({ now, p }) { const v = cam(p, now); yard(v, now, { time: 'dawn', fire: 0, lamp: 1 }); lens(v, 1, () => { person('father', 96, 238, { nod: 0.02, breath: br(now), h1: [30, -72], h2: undefined }); const x = 334; S.footprints(560, x + 14, 246, 40, 'rgba(120,84,56,.4)'); boy(x, 244, now, { face: -1, nod: 0.02 }); }); },
  };
  function flame(x, y, h, sway = 0) { if (h < 1) return; shape('#ffb04a', () => { g.moveTo(x + sway, y - h * 1.5); g.quadraticCurveTo(x + h * 0.55, y - h * 0.4, x, y); g.quadraticCurveTo(x - h * 0.55, y - h * 0.4, x + sway, y - h * 1.5); }); shape('#ffeeb0', () => { g.moveTo(x + sway * 0.6, y - h * 0.9); g.quadraticCurveTo(x + h * 0.28, y - h * 0.3, x, y); g.quadraticCurveTo(x - h * 0.28, y - h * 0.3, x + sway * 0.6, y - h * 0.9); }); }
};
export function createFilm(g, opts) { return makeFilm(g, { beats: BEATS, start: START, sets }, opts); }
