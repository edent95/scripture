// 《以斯帖记》第 8 章，「讲成故事」的写法：哈曼死了，他的信还贴在每一座城的墙上，谁也收不回来；以斯帖再去求王，得到的是第二封信。
// 信上只画横线，没有字。王宫布景在 esther-stage.js。镜头：p 里的 cx、cy、z。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, FLOOR, GATE, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';
import { RN } from './people.js';

const SHADE = { skin: '#141430', hair: '#141430', top: '#141430', edge: '#141430', cloth: '#141430', shade: '#101028', sash: '#141430', far: '#141430', gown: 1 };
const MORE = {
  shadowm: { ...SHADE, turban: '#141430' }, shadown: { ...SHADE, wrap: '#141430' },
};

/** 同一个布景每回来一次就当成一个新的（名字后面加号码），人接着上一次的样子，不会从头再演一遍；第五格是回来时镜头从哪里推 */
const acts = (BASE, rows) => {
  const last = {}, start = {}, list = []; let base, name, n = 0;
  for (const [at, set, dur, q, from] of rows) { if (set !== base) { base = set; name = `${set}_${n++}`; last[set] = { ...BASE[set], ...last[set] }; start[name] = { ...last[set], ...from }; } last[set] = { ...last[set], ...q }; list.push({ at, set: name, dur, p: last[set] }); }
  return { start, list };
};

const START = {
  hall: { cx: 200, cy: 146, z: 0.9, ex: 200, bow: 0, eh: 0, en: 0, mx: -300, kh: 0, rod: 0, weep: 0, ks: 1 },
  house: { cx: 200, cy: 140, z: 0.9, x: 40 },
  gate: { cx: 200, cy: 146, z: 1, mode: 0, go: 0 },
  hand: { cx: 200, cy: 150, z: 1, who: 0, on: 1 },
  wall: { cx: 200, cy: 146, z: 1.05, away: 0, lift: 0, fresh: 0, mode: 0, day: 0, girl: 1, reach: 0 },
  two: { cx: 200, cy: 146, z: 1.05, open: 0, seal: 0, near: 0, hot: 0, empty: 0 },
  scribes: { cx: 200, cy: 146, z: 1, x: 120 },
  lands: { cx: 200, cy: 140, z: 0.9, pan: 0 },
  write: { cx: 200, cy: 150, z: 1.05 },
  seal: { cx: 200, cy: 150, z: 1.1, done: 0 },
  people: { cx: 200, cy: 150, z: 1.05, up: 0 },
  night: { cx: 210, cy: 120, z: 0.85, lit: 0 },
  feast: { cx: 200, cy: 150, z: 1.05, guests: 0 },
  window: { cx: 292, cy: 120, z: 2 },
};
const { start, list } = acts(START, [
  ['王把他的家赐给了王后以斯帖', 'hall', 6, { kh: 1, cx: 262, cy: 150, z: 1.4 }],
  ['好大的一座房子', 'house', 7, { x: 118, cx: 190, cy: 150, z: 1.15 }],
  ['以斯帖把另一件藏着的事也告诉了王', 'hall', 7, { kh: 0, eh: 1, cx: 246, cy: 152, z: 1.75 }],
  ['末底改来到了王面前', 'hall', 7, { mx: 118, eh: 0, cx: 170, cy: 150, z: 1.2 }, { mx: -210, cx: 10, cy: 150, z: 1.1 }],
  ['王从手上摘下一枚戒指', 'hand', 7, { who: 0, on: 0, cx: 214, cy: 146, z: 1.2 }],
  ['现在，它戴在了末底改手上', 'hand', 6, { who: 1, on: 1, cx: 224, cy: 152, z: 1.35 }, { who: 1, on: 0, cx: 200, cy: 150, z: 1 }],
  ['仇人不在了', 'hall', 6, { cx: 214, cy: 136, z: 0.95 }, { cx: 200, cy: 150, z: 1.2 }],
  ['可是她笑不出来', 'hall', 5, { cx: 204, cy: 152, z: 2.8, en: 0.35 }],
  ['哈曼死了，他的信还在', 'wall', 7, { cx: 236, cy: 134, z: 1.9, girl: 0 }, { girl: 0 }],
  ['很远的一座城里，有个犹大人的小女孩', 'wall', 7, { cx: 200, cy: 162, z: 1.4, girl: 1 }, { girl: 1, cx: 150, cy: 140, z: 0.8 }],
  ['母亲没有回答', 'wall', 6, { away: 1, cx: 150, cy: 158, z: 1.05 }],
  ['以斯帖又到王面前去', 'hall', 7, { ex: 214, bow: 1, weep: 1, en: 0, mx: 60, cx: 254, cy: 174, z: 1.7 }, { ex: 150, mx: 60, cx: 190, cy: 150, z: 1.1 }],
  ['大殿里只听见她一个人的哭声', 'hall', 6, { cx: 190, cy: 110, z: 0.7 }],
  ['这是第二次了', 'hall', 8, { rod: 1, cx: 282, cy: 156, z: 1.9 }],
  ['以斯帖擦了眼泪', 'hall', 6, { bow: 0, weep: 0, eh: 0.6, rod: 0.5, cx: 236, cy: 152, z: 1.45 }],
  ['「王若觉得好，我若蒙王喜爱', 'hall', 7, { rod: 0, eh: 0.3, cx: 222, cy: 150, z: 2.2 }],
  ['就请王下令写信', 'two', 7, { hot: 1, empty: 1, cx: 156, cy: 150, z: 1.6 }, { empty: 1 }],
  ['说到这里，她的声音又抖了', 'people', 8, { cx: 204, cy: 164, z: 1.5 }],
  ['末底改站在她后面', 'hall', 6, { eh: 1, mx: 124, cx: 150, cy: 154, z: 1.8 }, { mx: 124, cx: 220, cy: 150, z: 1.6 }],
  ['她把话说完了，等着', 'hall', 5, { eh: 0, cx: 214, cy: 128, z: 0.82 }],
  ['王对他们两个人说', 'hall', 6, { kh: 0.6, cx: 318, cy: 134, z: 2 }],
  ['以斯帖没有动', 'hall', 5, { kh: 0, cx: 218, cy: 150, z: 2.6, en: -0.04 }],
  ['王接着说', 'hall', 7, { kh: 1, cx: 246, cy: 146, z: 1.3 }],
  ['那哈曼的那一封呢', 'wall', 5, { girl: 0, lift: 1, cx: 256, cy: 130, z: 2.4 }, { girl: 0, away: 0, cx: 220, cy: 140, z: 1.2 }],
  ['因为奉王的名写的', 'hall', 7, { kh: 0.5, cx: 322, cy: 136, z: 2.5 }, { cx: 270, cy: 146, z: 1.5 }],
  ['旧的那一封，谁也撕不掉', 'wall', 8, { day: 3, lift: 0.4, cx: 210, cy: 128, z: 0.95 }, { girl: 0, day: 0, cx: 240, cy: 134, z: 1.5 }],
  ['他们能做的，是再写一封', 'two', 7, { hot: 0, empty: 0, open: 1, cx: 214, cy: 150, z: 1.1 }, { hot: 0, empty: 0, cx: 130, cy: 150, z: 1.5 }],
  ['末底改低头看手上的戒指', 'hall', 6, { kh: 0, cx: 124, cy: 158, z: 2.7 }, { mx: 124, cx: 160, cy: 150, z: 1.6 }],
  ['替王抄写的人都被召来了', 'scribes', 7, { cx: 206, cy: 150, z: 0.95 }, { cx: 160, cy: 150, z: 1.4 }],
  ['末底改说一句，他们写一句', 'scribes', 7, { x: 236, cx: 226, cy: 158, z: 1.7 }],
  ['波斯很大，从印度直到古实', 'lands', 9, { pan: 1, z: 1 }],
  ['有人用笔写在皮卷上', 'write', 8, { cx: 206, cy: 156, z: 1.2 }],
  ['也有写给犹大人的', 'scribes', 6, { cx: 330, cy: 180, z: 2.2 }],
  ['末底改拿起戒指', 'seal', 8, { cx: 206, cy: 160, z: 1.3 }],
  ['院子里，马在刨地', 'gate', 6, { mode: 1, cx: 170, cy: 166, z: 1.35 }],
  ['信上说，王准犹大人在每一座城里聚集', 'people', 7, { up: 1, cx: 204, cy: 156, z: 1.15 }],
  ['后面的话很重', 'two', 8, { open: 1, seal: 1, hot: 1, cx: 290, cy: 152, z: 1.75 }, { open: 1, hot: 0, seal: 1, cx: 250, cy: 146, z: 1.2 }],
  ['和哈曼那封信上的一模一样', 'two', 6, { cx: 200, cy: 148, z: 1.05 }],
  ['日子也一样，就在亚达月', 'two', 6, { near: 1, cx: 200, cy: 146, z: 1.45 }],
  ['骑马的人被王的命令催着', 'gate', 7, { mode: 2, go: 1, cx: 190, cy: 150, z: 1.05 }, { mode: 2, go: 0, cx: 230, cy: 150, z: 1.25 }],
  ['过河，翻山，一站接一站', 'lands', 8, { pan: 2, z: 0.85, cy: 136 }, { pan: 1 }],
  ['现在，马要跑得更快', 'lands', 6, { pan: 3, z: 1.9, cx: 206, cy: 184 }],
  ['末底改从王宫里走出来', 'gate', 7, { mode: 3, cx: 176, cy: 156, z: 1.4 }, { mode: 3, cx: 200, cy: 146, z: 1 }],
  ['今天他穿着蓝色和白色的朝服', 'gate', 7, { mode: 4, go: 1, cx: 252, cy: 156, z: 1.9 }, { mode: 4, go: 0, cx: 262, cy: 130, z: 1.3 }],
  ['全城都喊了起来', 'gate', 6, { cx: 180, cy: 140, z: 0.85 }],
  ['天黑了，犹大人住的巷子', 'night', 8, { lit: 1, cx: 200, cy: 134, z: 1 }],
  ['信送到哪一座城', 'feast', 7, { cx: 196, cy: 158, z: 1.35 }],
  ['母亲把小女孩抱起来', 'wall', 7, { day: 0, lift: 0, fresh: 1, girl: 1, away: 0, reach: 1, cx: 274, cy: 146, z: 1.55 }, { fresh: 1, reach: 1, girl: 1, away: 0, day: 0, lift: 0, cx: 200, cy: 146, z: 1 }],
  ['那地上有许多别族的人', 'feast', 7, { guests: 1, cx: 330, cy: 160, z: 1.5 }, { cx: 220, cy: 150, z: 1 }],
  ['以斯帖在王宫里，也听得见', 'window', 6, { cx: 286, cy: 100, z: 2.7 }, { cx: 230, cy: 130, z: 1.1 }],
  ['两道命令，都盖着王的印', 'two', 7, { open: 1, seal: 1, near: 0.4, hot: 0, cx: 200, cy: 152, z: 1.3 }, { hot: 0, near: 0, cx: 200, cy: 140, z: 1 }],
  ['那一天到了，拿着刀的人', 'wall', 9, { mode: 1, fresh: 1, girl: 0, reach: 0, cx: 210, cy: 146, z: 0.95 }, { mode: 1, fresh: 1, girl: 0, reach: 0, cx: 240, cy: 130, z: 1.7 }],
]);
export const BEATS = list;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, ...MORE }), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, GOLD = '#f0b451';
  /** 这一刻开始了多久；演完了也接着走，来回走的人不会原地踏步 */
  let born = 0; const since = (s, now, B) => { if (s < B.dur - 0.01) born = now - s; return Math.max(0, now - born); };
  /** 很近的一只手，手背朝上搁着，手指朝右。ring 1 戴着戒指、0 只剩一圈浅印子 */
  const bigHand = (x, y, k, { skin = '#a26a44', dark = '#7f4f31', sleeve = '#5f3f8f', trim = GOLD, ring = 0, f = 1 }) => put(x, y, k, () => {
    limb([[-230, 16], [-74, 4]], sleeve, 78); limb([[-66, -34], [-62, 42]], trim, 9); limb([[-52, 3], [-26, 1]], skin, 38); limb([[-22, 0], [2, 0]], skin, 52);
    limb([[-18, -18], [8, -37], [30, -40]], dark, 15); limb([[-18, -18], [8, -38], [30, -42]], skin, 13);
    [[24, -19, 78], [27, -6, 90], [26, 7, 84], [20, 19, 66]].forEach(([u, w, e], i) => { limb([[2, w * 0.9], [u, w], [e, w * 1.25 + 3]], dark, 13.4); limb([[2, w * 0.9], [u, w], [e, w * 1.25 + 1]], skin, 11.6); oval(e + 1, w * 1.25 + 0.6, 3.6, 3.2, '#d9a988'); if (i === 2) { if (ring > 0.5) { limb([[42, w - 5], [43, w + 8]], '#c4822c', 6); limb([[41, w - 5], [42, w + 8]], GOLD, 4); oval(42, w + 1, 9, 8, '#c4822c'); oval(42, w + 0.4, 7.4, 6.4, GOLD); E.lion(43, w + 4.2, 0.13, '#a8691f', '#a8691f'); } else limb([[41, w - 5], [42, w + 8]], '#d9a988', 4.4); } });
  }, 0, f);
  const notice = E.notice;
  /** 坐着或跪着的人，头在哪、歪多少（和 people.js 的算法一样） */
  const headAt = ({ seat, lean = 0, nod = 0 }) => { const q = lean * 0.55 + nod; return [-4 + Math.sin(lean) * 35 + Math.sin(q) * 15, -seat - Math.cos(lean) * 35 - Math.cos(q) * 15, q]; };
  const walk = (x, to, now) => (Math.abs(x - to) > 3 ? now * 6 : null);
  /** 快跑的马和骑马送信的人，头朝右；t 跑到第几步 */
  const runner = (x, y, k, t, c = '#c98a52', d = '#9a6236', coat = '#a83f3c') => put(x, y - Math.abs(Math.sin(t)) * 6 * k, k, () => {
    const a = Math.sin(t), b = Math.sin(t + 0.7), leg = (u, q, col, fore) => { const kx = u + q * 17 + (fore ? 5 : -3), ky = -24; limb([[u, -42], [kx, ky], [kx + q * 13 - (fore ? 6 : 5) * (1 - q), -5 - Math.max(0, -q) * 10]], col, 5.6); limb([[kx + q * 13 - (fore ? 6 : 5) * (1 - q), -5 - Math.max(0, -q) * 10], [kx + q * 13 + 4 - (fore ? 6 : 5) * (1 - q), -4 - Math.max(0, -q) * 10]], '#3a2a2a', 5); };
    leg(-24, -b, d, 0); leg(22, b, d, 1); limb([[-32, -52], [-50, -54 + a * 4], [-66, -46 + a * 7]], '#3a2620', 6); oval(0, -48, 36, 13.5, c, -0.04); leg(-20, -a, c, 0); leg(26, a, c, 1);
    poly([[16, -58], [44, -80], [54, -76], [36, -42]], c); limb([[48, -77], [68, -68]], c, 11); poly([[44, -82], [46, -92], [52, -82]], c); poly([[14, -58], [34, -82], [44, -84], [30, -62]], '#3a2620'); for (let n = 0; n < 3; n++) limb([[38 - n * 8, -80 + n * 8], [22 - n * 8, -84 + n * 9 + a * 3]], '#3a2620', 4); limb([[60, -74], [57, -64]], '#a83f3c', 2);
    poly([[-14, -61], [12, -61], [15, -44], [-16, -44]], '#6a4590'); limb([[-16, -44], [15, -44]], GOLD, 2);
    limb([[0, -62], [12, -46], [6, -30]], '#e4d6ba', 9); limb([[6, -30], [13, -29]], '#5a3a2a', 5); poly([[-9, -60], [8, -60], [18, -92], [4, -95]], coat); limb([[-9, -60], [8, -60], [18, -92], [4, -95], [-9, -60]], coat, 3); limb([[-8, -62], [8, -62]], GOLD, 4); poly([[4, -94], [-26, -84 + a * 5], [-32, -72 + a * 6], [-4, -72]], coat); limb([[14, -88], [26, -74], [40, -74]], '#a26a44', 6); limb([[40, -74], [58, -66]], '#5a3a2a', 1.6); oval(18, -102, 8, 9.4, '#a26a44'); oval(15.6, -107, 10, 6.4, '#ecdcb8', -0.15); poly([[8, -106], [-6, -100 + a * 3], [-4, -94 + a * 3], [10, -100]], '#ecdcb8'); box(-13, -80, 12, 16, '#7a4a34', 3); limb([[-12, -76], [-2, -76]], GOLD, 1.6); oval(-7, -82, 3.4, 4.6, '#f3e6c4');
  });
  const dustUp = (x, y, now) => { for (let n = 0; n < 6; n++) { const u = (((now * 1.1 + n / 6) % 1) + 1) % 1; oval(x - 20 - u * 60, y - 3 - u * 10, 5 + u * 12, 3 + u * 6, `rgba(240,214,170,${0.4 * (1 - u)})`); } };
  const all = {
    /** 宝座大殿：王在右边，以斯帖在中间，末底改在她后面 */
    hall({ s, now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5; E.hall(v, now, { queen: 0 });
      lens(v, 1, () => {
        E.guard(-104, 234, { k: 0.96 }); E.guard(8, 233, { k: 0.95 });
        const r = p.rod, ph = r > 0.02 ? [lerp(18, 38, r), lerp(-52, -62, r)] : [lerp(18, 35, p.kh), lerp(-50, -68 + Math.sin(now * 2) * 2, p.kh)];
        person('ahasuerus', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH + 1, h1: ph, h2: [13, -44], lean: 0.02 + 0.16 * r, nod: 0.08 + 0.1 * r, breath: br }); E.scepter(HALL.seat - ph[0] - 1, HALL.dais + ph[1], 62, lerp(-0.12, -1.42, r));
        if (p.mx > -260) { const st = walk(p.mx, B.p.mx, now), look = B.at.startsWith('末底改低头'); person('mordecai', p.mx, 240, { step: st, nod: look ? 0.42 : 0.08, h1: look ? [25, -64] : st === null ? [10, -44] : null, h2: look ? [16, -52] : st === null ? [7, -42] : null, breath: br }); if (look) { oval(p.mx + 26, 175, 3, 2.6, GOLD); glow(p.mx + 26, 175, 16, 0.5); } }
        const st = p.bow < 0.05 ? walk(p.ex, B.p.ex, now) : null, wipe = B.at.startsWith('以斯帖擦') ? 1 - ramp(s, 2.6, 3.8) : 0, X = p.ex + (p.weep > 0.5 ? Math.sin(now * 9) * 0.5 : 0), gave = B.at.startsWith('王把他的家');
        if (p.bow > 0.04) E.bowing('estherqueen', X, 241, ramp(p.bow, 0.3, 1), { h1: null }); else person('estherqueen', X, 241, { step: st, nod: p.en + 0.2 * wipe, h1: wipe > 0.02 ? [lerp(12, 13, wipe), lerp(-60, -90, wipe)] : gave ? [16, -46] : p.eh > 0.03 ? [lerp(8, 27, p.eh), lerp(-42, -66 + Math.sin(now * 1.8) * 2, p.eh)] : [9, -43], h2: p.eh > 0.5 ? [22, -60] : [6, -41], breath: Math.sin(now * 1.7) * 0.7 });
        if (p.weep > 0.4) for (let n = 0; n < 2; n++) { const u = (((now * 0.8 + n / 2) % 1) + 1) % 1; oval(p.ex + 40 + n * 5, 224 + u * 15, 1.4, 2, `rgba(205,232,245,${1 - u * 0.6})`); }
      });
    },
    /** 哈曼的家，天黑了，一盏灯也没有；以斯帖提着灯走进院子 */
    house({ now, p, B }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: [96, 34, 12], hills: ['#2f3264', '#262a58'] });
      lens(v, 1, () => {
        box(-1600, 224, 3600, 900, '#3a3660'); const W = '#544c78', D = '#403a64', K0 = '#171736'; box(170, 40, 330, 190, W); box(170, 40, 330, 10, D); E.merlons(170, 500, 40, 1.3, W); box(250, -40, 180, 82, W); E.merlons(250, 430, -40, 1.1, W); box(250, 28, 180, 8, D);
        for (const [x, y] of [[272, -18], [318, -18], [364, -18], [402, -18], [196, 74], [366, 74], [412, 74], [458, 74], [240, 74]]) { box(x - 3, y - 3, 26, 40, D, 2); box(x, y, 20, 34, K0, 1); }
        box(292, 112, 64, 118, D, 2); box(300, 120, 48, 110, K0); poly([[300, 120], [312, 126], [312, 226], [300, 230]], '#5a3a34'); box(500, 150, 1400, 80, D); box(-1600, 160, 1640, 70, D); box(40, 140, 20, 90, W); for (const x of [-60, -180]) E.cypress(x, 226, 1.1, '#22344e', '#1a2740'); for (const x of [388, 440]) E.flowers(x, 230, 0.9, '#6a5a84', '#2c4a52');
        const st = walk(p.x, B.p.x, now); person('eunuch', p.x - 44, 238, { step: st, k: 0.96, h1: [10, -44] }); person('estherqueen', p.x, 240, { step: st, h1: [28, -62], nod: -0.1 }); glow(p.x + 30, 172, 90, 0.7); S.oil(p.x + 29, 178, 0.95, now, 1);
      });
    },
    /** 朝门。mode 1 快马等着；2 冲出去；3 从前穿着麻布的末底改；4 穿着朝服走出来 */
    gate({ s, now, p, B }) {
      const m = B.p.mode, v = cam(p, now); E.gate(v, now, { time: 'day', bench: m === 3 ? 1 : 0 });
      lens(v, 1, () => {
        if (m === 1) { for (const [x, k, c, d] of [[196, 1.05, '#8a5a3c', '#6a4028'], [92, 1.1, '#f0e8da', '#d0c4b0']]) S.steed(x, 246, k, now, c, d); const q = Math.max(0, Math.sin(now * 4)); limb([[222, 212], [230 + q * 12, 222], [226 + q * 10, 244 - q * 6]], '#8a5a3c', 6.6); for (let n = 0; n < 4; n++) { const u = (((now * 1.3 + n / 4) % 1) + 1) % 1; oval(226 - u * 26, 246 - Math.sin(u * 3) * 9, 2, 1.6, '#a07a58'); } person('servant', 262, 246, { face: -1, h1: [18, -64], h2: [12, -50] }); person('servant', 40, 246, { h1: [10, -44] }); person('scribe', 140, 252, { h1: [28, -62], h2: [24, -58] }); E.scroll(170, 190, 0.7, 0, 1.57, 1); return; }
        if (m === 2) { E.guard(356, 236, { face: -1 }); const T = since(s, now, B); for (let n = 0; n < 4; n++) { let t = T - 0.5 - n * 1.35; if (t < 0) continue; t %= 5.4; const x = 262 - Math.max(0, t - 0.5) * 165, k = lerp(0.5, 1.12, ramp(t, 0, 1.1)), y = lerp(226, 252, ramp(t, 0, 1.1)); if (x < -900) continue; put(0, 0, 1, () => { g.translate(2 * x, 0); g.scale(-1, 1); dustUp(x, y, now + n); runner(x, y, k, now * 11 + n * 2, ['#c98a52', '#f0e8da', '#7a4a34', '#b0764a'][n], ['#9a6236', '#d0c4b0', '#5a3424', '#8a5630'][n], ['#a83f3c', '#2f5f8f', '#a83f3c', '#3f7a6a'][n]); }); } return; }
        if (m === 3) { E.guard(342, 236, { face: -1 }); E.guard(196, 234, { face: -1 }); person('mordsack', 132, 244, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: 0.35, nod: 0.35 + Math.sin(now * 1.6) * 0.06, h1: [18, -58], h2: [14, -54] }); for (let n = 0; n < 7; n++) oval(120 + RN[n] * 56, 246 + RN[n + 9] * 6, 5, 1.8, '#8f8478'); for (const [w, x] of [['noble', 54], ['man2', 18]]) person(w, x, 238, { face: 1, nod: 0.2, k: 0.96 }); return; }
        const far = p.go, go = ramp(far, 0, 1); for (const [w, x, y, f] of [['man', -46, 240, 1], ['woman', 2, 246, 1], ['noble', 48, 238, 1], ['man2', 96, 248, 1], ['woman2', 142, 240, 1], ['noble2', 398, 246, -1], ['elder', 448, 240, -1], ['woman', 494, 248, -1], ['man', -98, 246, 1]]) { const up = 0.5 + 0.5 * Math.sin(now * 5 + x), h = B.at.startsWith('全城') ? 1 : 0; person(w, x, y - h * Math.max(0, up - 0.5) * 7, { face: f, k: 0.96, h1: h ? [18, -100 - up * 6] : [10, -44], h2: h ? [-6, -102 - up * 5] : null, nod: h ? -0.2 : 0 }); }
        E.guard(346, 234, { face: -1 }); glow(262 - 14 * go, 190, 90, 0.4 * go); person('mordlord', 262 - 14 * go, lerp(228, 250, go), { face: -1, k: lerp(0.72, 1.08, go), step: Math.abs(p.go - B.p.go) > 0.03 ? now * 5 : null, h1: [15, -46] });
      });
    },
    /** 很近的手。who 0 王正把戒指摘下来，1 末底改戴着它 */
    hand({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.who > 0.5; wash(['#1f3763', '#335a8a', '#6a7f98'], -100, 200); lens(v, 0.5, () => { E.frieze(v, 0.5, 30, 24); glow(300, 60, 160, 0.35); });
      lens(v, 1, () => {
        const t = m ? 1 - ramp(s, 0.7, 2.2) : ramp(s, 0.8, 2.8), y = 152; oval(180, y + 70, 150, 14, 'rgba(20,20,50,.25)');
        const o = m ? { skin: '#a56b45', dark: '#7f4f31', sleeve: '#7f8a94', trim: '#c9a26a' } : {}; bigHand(170, y, 1.3, { ...o, ring: 0 });
        const rx = 170 + 1.3 * (42 + t * 78), ry = y + 1.3 * 8 - Math.sin(t * Math.PI) * 4 - t * 6; const other = m ? { skin: '#a26a44', sleeve: '#5f3f8f' } : { skin: '#a26a44', sleeve: '#5f3f8f' };
        const show = m ? s < 2.6 ? 1 : 1 - ramp(s, 2.6, 3.6) : 1; if (show > 0.01) { const sx = (1 - show) * 260, c = other.skin; limb([[rx + 250 + sx, ry - 130], [rx + 92 + sx, ry - 46]], other.sleeve, 74); limb([[rx + 98 + sx, ry - 84], [rx + 66 + sx, ry - 20]], GOLD, 9); limb([[rx + 74 + sx, ry - 38], [rx + 44 + sx, ry - 20]], c, 40); limb([[rx + 40 + sx, ry - 30], [rx + 12 + sx, ry - 16]], '#7f4f31', 15); limb([[rx + 40 + sx, ry - 32], [rx + 12 + sx, ry - 17]], c, 13); limb([[rx + 46 + sx, ry - 6], [rx + 14 + sx, ry + 11]], '#7f4f31', 15); limb([[rx + 46 + sx, ry - 8], [rx + 14 + sx, ry + 9]], c, 13); }
        glow(rx, ry, 44, 0.45); limb([[rx - 1, ry - 9], [rx, ry + 9]], '#c4822c', 8); limb([[rx - 2, ry - 9], [rx - 1, ry + 9]], GOLD, 5); oval(rx, ry, 12, 10.6, '#c4822c'); oval(rx, ry - 0.6, 10, 8.6, GOLD); E.lion(rx + 1, ry + 4.6, 0.18, '#a8691f', '#a8691f');
      });
    },
    /** 很远的一座城，一道土墙，信贴在上面。mode 1 那一天的早晨，拿刀的人站在墙前 */
    wall({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.mode > 0.5, day = p.day, t = ((day % 1) + 1) % 1, dark = day > 0.01 && day < 2.99 ? Math.max(0, -Math.cos(t * TAU)) : 0; S.sky(m ? 'dusk' : 'noon', v, now, { hills: m ? ['#5a4066', '#46325a'] : ['#c9a88a', '#b8936f'], sun: day > 0.01 ? null : m ? [330, 150, 17] : [330, 30, 14] });
      if (day > 0.01) { fade(dark, () => S.sky('night', v, now, { hills: ['#3a3a68', '#2e2e58'] })); lens(v, 0.14, () => { const a = t * TAU, su = (t + 0.5) % 1, X = -60 + su * 520, Y = 120 - Math.sin(su * Math.PI) * 120, mu = t; glow(X, Y, 80, 0.5 * (1 - dark)); oval(X, Y, 14, 14, `rgba(255,238,189,${Math.max(0, Math.min(1, Math.cos(a) + 0.4))})`); oval(-60 + mu * 520, 120 - Math.sin(mu * Math.PI) * 120, 11, 11, `rgba(241,236,216,${cl(-Math.cos(a) + 0.3)})`); }); }
      const N = (a, b) => E.mix(a, b, m ? 0.55 : dark * 0.75);
      lens(v, 0.7, () => { for (const [x, k] of [[-190, 1.1], [-110, 0.9], [-30, 1.15], [470, 1], [560, 1.2]]) S.house(x, 220, k, m || dark > 0.5 ? 1 : 0, N('#dcc198', '#4a4270'), N('#b3946a', '#383258')); S.palm(20, 222, 1.2, now); S.palm(500, 222, 1.05, now); });
      lens(v, 1, () => {
        box(-1600, 222, 3600, 900, N('#d6b383', '#3c365e')); box(140, 66, 270, 166, N('#cfa474', '#4c4472')); box(396, 66, 14, 166, N('#a87f55', '#383258')); E.merlons(140, 410, 66, 1.2, N('#cfa474', '#4c4472')); for (let n = 0; n < 26; n++) box(150 + RN[n] * 226, 76 + Math.floor(RN[n + 30] * 9) * 16, 24, 9, N('#bd9263', '#423b68'), 2); box(132, 222, 286, 10, N('#a87f55', '#383258'));
        const flap = p.lift * Math.sin(now * 7) * 0.035; put(252, 92, 0.86, () => notice(0, 0, 1, { old: 1, hot: p.lift > 0.5 ? 0 : 0 }), flap); if (p.fresh > 0.5) { glow(330, 134, 70, 0.4); notice(330, 90, 0.9); }
        if (p.girl > 0.5) {
          const a = p.away, x = 186 - a * 190, st = a > 0.02 && a < 0.98 ? now * 6 : null, f = a > 0.02 ? -1 : 1;
          if (p.reach > 0.5) { person('woman2', 282, 240, { face: 1, h1: [24, -66], h2: [22, -58], nod: -0.08 }); person('child', 304, 191, { k: 0.56, face: 1, sit: 1, seat: 14, h1: [28, -58 + Math.sin(now * 2.4) * 3], nod: -0.12 }); limb([[290, 172], [306, 182], [312, 186]], '#a26a44', 6.6); } else { person('woman2', x, 240, { face: f, step: st, h2: a > 0.02 ? [-14, -46] : [10, -44], h1: a > 0.02 ? null : [9, -44], nod: a > 0.02 ? 0.12 : 0.02, lean: a > 0.02 ? 0.12 : 0 }); person('child', x + 32, 242, { k: 0.58, face: f, step: st === null ? null : st * 1.3, h1: a > 0.02 ? [26, -76] : [24, -112 + Math.sin(now * 2) * 4], h2: a > 0.02 ? null : [-26, -80], nod: a > 0.02 ? 0.1 : -0.22 }); }
        }
        if (m) for (const [w, x, y, f, k, n] of [['shadowm', 96, 250, 1, 1.05, 0], ['shadown', 152, 258, 1, 1.1, 1], ['shadowm', 40, 256, 1, 1.08, 2], ['shadown', 406, 254, -1, 1.06, 3], ['shadowm', 456, 260, -1, 1.12, 4]]) { person(w, x, y, { k, face: f, nod: -0.08, h1: [18, -44], breath: Math.sin(now * 1.2 + n) * 0.6 }); const hx = x + f * 18 * k, hy = y - 44 * k; limb([[hx - f * 3, hy + 5], [hx + f * 4, hy - 7]], '#141430', 5); poly([[hx + f * 2, hy - 8], [hx + f * 7, hy - 5], [hx + f * 24, hy - 42], [hx + f * 18, hy - 40]], '#8a90b0'); }
      });
    },
    /** 桌上两封信：左边旧的，右边新的。open 新的摊开写好；seal 盖了印；near 靠到一起；empty 只有旧的 */
    two({ s, now, p, B }) {
      const v = cam(p, now); wash(['#5f3a34', '#7d4c3a', '#94603f'], -140, 320);
      lens(v, 1, () => {
        for (let n = -7; n < 12; n++) limb([[-900, n * 34 + 8], [1400, n * 34 + 12]], 'rgba(60,28,20,.22)', 2.4); glow(200, 130, 260, 0.45); S.oil(200 - 176, 60, 1.7, now, 1);
        const nx = p.near * 24; put(118 + nx, 66, 1.45, () => notice(0, 0, 1, { old: 1, hot: p.hot }), -0.05 * (1 - p.near));
        if (p.empty < 0.5) { const o = p.open; put(288 - nx, 66, 1.45, () => { if (o > 0.96) notice(0, 0, 1, { hot: B.at.startsWith('后面的话') || p.hot > 0.5 ? p.hot : 0, seal: p.seal > 0.5 ? 1 : 0 }); else { const h = 8 + 80 * o; poly([[-35, -2], [34, -2], [34, h], [-35, h]], '#f6ead0'); for (let n = 0; n < 9; n++) { const y = 13 + n * 7; if (y < h - 6) limb([[-28, y], [-28 + 50 * ramp(o, 0.12 + n * 0.09, 0.24 + n * 0.09), y]], '#a08a66', 1.7); } box(-39, h - 5, 78, 11, '#dcc79a', 5); limb([[-43, h], [43, h]], '#8a5a34', 2.4); } }, 0.05 * (1 - p.near)); if (o < 0.96) { const u = now * 6; limb([[330 + Math.sin(u) * 14, 84 + o * 96], [364 + Math.sin(u) * 14, 40 + o * 96]], '#5a3a2a', 4); } }
      });
    },
    /** 书记们的屋子：有的写皮卷，有的压泥板，末底改走着念 */
    scribes({ now, p, B }) {
      const v = cam(p, now); wash(['#3a2c4c', '#6a4a5c', '#a8705a']);
      lens(v, 0.7, () => { E.frieze(v, 0.7, 4, 15, '#2b3a6c'); for (const x of [-140, 70, 310, 520]) { box(x, 52, 74, 90, '#d9b27c', 3); for (let r = 0; r < 3; r++) { box(x + 5, 58 + r * 28, 64, 23, '#4a3040'); for (let n = 0; n < 5; n++) oval(x + 13 + n * 12, 74 + r * 28, 5, 5, n % 2 ? '#ecdcb8' : '#cdb68a'); } } });
      lens(v, 1, () => {
        E.slabs(v, 226, '#a5765a'); for (const x of [18, 208, 386]) E.lamp(x, 230, now, 1, 96); const st = walk(p.x, B.p.x, now);
        person('mordecai', p.x, 236, { step: st, h1: [28, -72 + Math.sin(now * 2) * 5], h2: [14, -50], nod: 0.05 }); E.scroll(p.x + 18, 184, 0.5, 1, 0.1);
        const wr = (w, x, y, f, clay, n) => { const q = Math.sin(now * 5 + n * 2) * 3; person(w, x, y, { sit: 1, seat: 14, legs: 'cross', face: f, lean: 0.3, nod: 0.3, h1: [27 + q, -29], h2: [22, -20] }); const X = x + f * 27, Y = y - 19; if (clay) { box(X - 13, Y - 6, 26, 17, '#b98a62', 4); for (let k = 0; k < 6; k++) poly([[X - 9 + (k % 3) * 7, Y - 2 + Math.floor(k / 3) * 6], [X - 5 + (k % 3) * 7, Y - 1 + Math.floor(k / 3) * 6], [X - 9 + (k % 3) * 7, Y + 1 + Math.floor(k / 3) * 6]], '#8a5f3e'); } else { box(X - 15, Y - 3, 30, 14, '#f3e6c4', 2); for (let k = 0; k < 3; k++) limb([[X - 11, Y + 1 + k * 3.4], [X + 9 - k * 4, Y + 1 + k * 3.4]], '#a08a66', 1); box(X - 18, Y + 8, 36, 5, '#d9c393', 2); } limb([[x + f * (27 + q), y - 29], [x + f * (34 + q), y - 44]], clay ? '#e0c79c' : '#5a3a2a', 2.4); };
        wr('scribe', 62, 246, 1, 0, 0); wr('noble', 128, 254, 1, 1, 1); wr('man2', 352, 252, -1, 0, 2); wr('scribe', 424, 246, -1, 1, 3); wr('scribe', -10, 256, 1, 1, 4); for (const [x, y] of [[240, 262], [256, 264], [248, 257]]) box(x - 14, y - 4, 28, 8, '#e6d3a4', 4);
      });
    },
    /** 从印度到古实：雪山、大河、沙漠，马一路跑过去 */
    lands({ s, now, p, B }) {
      const fast = B.p.pan > 2.5, v = cam(p, now), run = now * (fast ? 330 : B.p.pan < 1.5 ? 70 : 170); S.sky(B.p.pan < 1.5 ? 'day' : 'dawn', v, now, { hills: null, sun: [96, 46, 14] });
      const loop = (x, w, m) => ((((x - m) % w) + w) % w) - w * 0.42;
      lens(v, 0.35, () => { for (let n = 0; n < 8; n++) { const x = loop(n * 190, 1520, run * 0.12), h = 90 + RN[n] * 60; poly([[x - 130, 210], [x, 210 - h], [x + 130, 210]], '#8a93b8'); poly([[x, 210 - h], [x + 130, 210], [x + 20, 210]], '#7580a8'); poly([[x - 34, 210 - h * 0.74], [x, 210 - h], [x + 34, 210 - h * 0.74], [x + 14, 210 - h * 0.8], [x, 210 - h * 0.68], [x - 14, 210 - h * 0.8]], '#f4f4f6'); } box(-1600, 200, 3600, 300, '#b9a878'); });
      lens(v, 0.62, () => { box(-1600, 212, 3600, 300, '#c9b07c'); for (let n = 0; n < 9; n++) { const x = loop(n * 200, 1800, run * 0.4), q = n % 4; if (q === 0) { S.palm(x, 220, 0.9, now); S.palm(x + 34, 222, 0.7, now); S.house(x + 82, 222, 0.8, 0, '#e2c79c', '#b99b70'); } else if (q === 1) E.citadel(x, 222, 0.34); else if (q === 2) { poly([[x - 46, 222], [x, 176], [x + 46, 222]], '#d8bd88'); poly([[x, 176], [x + 46, 222], [x + 8, 222]], '#b99a66'); poly([[x + 38, 222], [x + 66, 194], [x + 94, 222]], '#d8bd88'); } else { S.tent(x, 222, 0.5); S.camel(x + 70, 224, 0.5, now); } } });
      lens(v, 1, () => {
        box(-1600, 226, 3600, 900, '#d9b982'); { const x = loop(300, 1500, run); if (B.p.pan > 1.5) { poly([[x - 60, 226], [x + 70, 226], [x + 150, 420], [x - 130, 420]], '#5f9fb8'); for (let n = 0; n < 5; n++) limb([[x - 50 + n * 22, 236 + n * 9], [x - 26 + n * 22, 236 + n * 9]], 'rgba(240,250,250,.6)', 2); } } for (let n = 0; n < 12; n++) { const x = loop(n * 125, 1500, run); if (n % 3 === 0) S.bush(x, 234, 0.7, '#8f9a5a'); else S.rock(x, 270 + (n % 2) * 14, 0.4, '#bd9868', '#a07c50'); }
        if (B.p.pan < 1.5) { S.camel(120, 246, 0.95, now, { load: 1, go: 1 }); person('man2', 196, 248, { step: now * 5, h1: [18, -56] }); S.camel(300, 248, 0.95, now + 1, { load: 1, go: 1 }); return; }
        dustUp(160, 250, now); runner(200, 252, 1, now * (fast ? 15 : 11)); if (!fast) { dustUp(20, 246, now + 0.4); runner(56, 246, 0.86, now * 11 + 2, '#f0e8da', '#d0c4b0', '#2f5f8f'); dustUp(300, 246, now + 0.7); runner(340, 246, 0.86, now * 11 + 4, '#7a4a34', '#5a3424', '#3f7a6a'); } else for (let n = 0; n < 8; n++) { const u = (((now * 1.6 + RN[n]) % 1) + 1) % 1; limb([[420 - u * 520, 130 + RN[n + 9] * 110], [450 - u * 520, 130 + RN[n + 9] * 110]], 'rgba(255,248,226,.5)', 1.6); }
      });
    },
    /** 近看两只手：一只拿笔写皮卷，一只拿小木棒压泥板 */
    write({ s, now, p }) {
      const v = cam(p, now); wash(['#5f3a34', '#7d4c3a', '#94603f'], -140, 320);
      lens(v, 1, () => {
        for (let n = -7; n < 12; n++) limb([[-900, n * 34 + 8], [1400, n * 34 + 12]], 'rgba(60,28,20,.22)', 2.4); glow(200, 110, 240, 0.45);
        const k = cl(s / 7) * 5.99, r = Math.floor(k), u = k - r;
        put(104, 72, 1, () => { box(-72, 0, 144, 168, '#f3e6c4', 3); box(-78, -8, 156, 14, '#d9c393', 7); box(-78, 162, 156, 14, '#d9c393', 7); for (let n = 0; n < 9; n++) { const y = 24 + n * 15, d = n < 3 ? 1 : n - 3 < r ? 1 : n - 3 === r ? u : 0; if (d > 0) limb([[58, y], [58 - 112 * d, y]], '#5a4a3a', 2.4); } const hx = 58 - 112 * (r < 6 ? u : 1), hy = 24 + (r + 3) * 15; limb([[hx, hy], [hx + 34, hy - 38]], '#5a3a2a', 4); });
        { const hx = 162 - 112 * u, hy = 96 + (r + 3) * 15; limb([[hx + 150, hy + 120], [hx + 62, hy + 32]], '#4f6388', 44); limb([[hx + 74, hy + 20], [hx + 48, hy + 46]], '#d8cfb8', 7); limb([[hx + 52, hy + 24], [hx + 34, hy + 8]], '#a26a44', 28); limb([[hx + 32, hy - 2], [hx + 14, hy - 12]], '#7f4f31', 11); limb([[hx + 32, hy - 3], [hx + 14, hy - 13]], '#a26a44', 9.6); limb([[hx + 24, hy + 12], [hx + 8, hy - 2]], '#a26a44', 9.6); }
        put(304, 84, 1, () => { box(-56, 4, 116, 146, '#8a5f3e', 14); box(-58, -2, 116, 146, '#c2936a', 14); const m = 18 + r * 4 + Math.floor(u * 4); for (let n = 0; n < Math.min(45, m); n++) { const x = -44 + (n % 6) * 16, y = 14 + Math.floor(n / 6) * 18, w = RN[n] > 0.5; poly(w ? [[x, y], [x + 9, y + 1], [x, y + 5]] : [[x, y], [x + 5, y], [x + 2, y + 10]], '#7a4f32'); } const n = Math.min(44, m), x = -44 + (n % 6) * 16, y = 14 + Math.floor(n / 6) * 18, dn = Math.abs(Math.sin(now * 5)) * 7; limb([[x + 4, y - dn], [x + 38, y - 40 - dn]], '#ecdcb8', 6); limb([[x + 130, y - 120 - dn], [x + 66, y - 56 - dn]], '#a83f3c', 42); limb([[x + 72, y - 40 - dn], [x + 50, y - 64 - dn]], GOLD, 7); limb([[x + 54, y - 46 - dn], [x + 42, y - 36 - dn]], '#94603d', 27); limb([[x + 34, y - 42 - dn], [x + 20, y - 28 - dn]], '#7a4c2f', 11); limb([[x + 42, y - 26 - dn], [x + 23, y - 20 - dn]], '#a56e48', 10); });
      });
    },
    /** 末底改用那只戒指封信 */
    seal({ s, now, p }) {
      const v = cam(p, now), dn = ramp(s, 0.8, 1.9), up = ramp(s, 3.2, 4.8), y = 168 - 58 * (1 - dn) - 74 * up, x = 214 + 40 * up; wash(['#4a3a50', '#7a5a58', '#a8765a']); lens(v, 0.4, () => { E.frieze(v, 0.4, 40, 18, '#2b3a6c'); });
      lens(v, 1, () => {
        box(-1600, 206, 3600, 900, '#7d4c34'); box(-1600, 206, 3600, 4, '#d29a62'); for (let n = 0; n < 5; n++) limb([[-900, 224 + n * 15], [1400, 226 + n * 15]], 'rgba(60,30,20,.2)', 2); glow(90, 150, 190, 0.45); S.oil(66, 208, 2, now, 1);
        for (const [x0, y0, r] of [[352, 214, 0.05], [372, 192, -0.04], [396, 214, 0.02]]) put(x0, y0, 1, () => { box(-46, -12, 92, 24, '#f0e0ba', 9); oval(-46, 0, 6, 12, '#c9b07c'); oval(0, 0, 9, 9, '#b55a48'); }, r);
        box(104, 178, 196, 44, '#f6ead0', 16); box(104, 206, 196, 16, '#dcc79a', 8); oval(106, 200, 10, 22, '#d2bc8a'); oval(106, 200, 5, 12, '#a88c5a'); limb([[196, 179], [196, 221]], '#2f5f8f', 4); limb([[212, 179], [212, 221]], '#2f5f8f', 4);
        oval(204, 194, 27, 17 - 3 * dn, '#8f3f34'); oval(204, 192, 23, 13 - 3 * dn, '#b55a48'); if (up > 0.02) { glow(204, 192, 50, 0.4 * up); fade(up, () => { oval(204, 191, 16, 8.6, '#93402f'); E.lion(206, 197, 0.34, '#d98a70', '#c2705a'); }); }
        limb([[x + 260, y - 170], [x + 46, y - 44]], '#7f8a94', 62); limb([[x + 66, y - 74], [x + 34, y - 22]], '#c9a26a', 10); limb([[x + 34, y - 38], [x + 14, y - 24]], '#a56b45', 38); box(x - 30, y - 46, 50, 38, '#a56b45', 15); for (let n = 0; n < 4; n++) limb([[x - 25 + n * 12, y - 14], [x - 23 + n * 12, y - 32]], '#7f4f31', 2); limb([[x + 14, y - 14], [x - 12, y - 24]], '#b57c55', 12); limb([[x - 14, y - 8], [x + 4, y - 8]], GOLD, 7); poly([[x - 16, y - 6], [x + 5, y - 6], [x + 8, y + 5], [x - 19, y + 5]], '#c4822c'); box(x - 20, y + 3, 29, 6, GOLD, 2);
      });
    },
    /** 她的族人。up 0 坐在地上低着头；1 一起站起来 */
    people({ s, now, p, B }) {
      const v = cam(p, now), u = B.p.up > 0.5 ? ramp(s, 0.8, 3) : 0, D = B.p.up > 0.5; E.street(v, now, { time: D ? 'day' : 'dusk', lit: 0 });
      lens(v, 1, () => {
        if (!D) { E.dim(0.34, '26,14,44'); glow(200, 230, 170, 0.3); }
        [['man2', 30, 236, 1, 1], ['elder', 82, 240, 1, 0.98], ['woman2', 134, 238, 1, 0.96], ['woman', 262, 238, -1, 0.96], ['man', 316, 240, -1, 1], ['brother', 368, 236, -1, 0.98], ['brother2', -26, 240, 1, 1], ['woman2', 420, 240, -1, 0.95]].forEach(([w, x, y, f, k], n) => { const q = 1 - ramp(u, n * 0.06, 0.5 + n * 0.06); person(w, x, y, { face: D ? 1 : f, k, sit: q, seat: 14, legs: 'cross', nod: 0.35 * q, lean: 0.14 * q, h1: q > 0.5 ? [18, -26] : [12, -48], breath: Math.sin(now * 1.2 + n) * 0.6 }); });
        for (const [w, x, f] of [['child', 176, 1], ['esthergirl', 218, -1]]) person(w, x, 246, { k: 0.6, face: D ? 1 : f, sit: 1 - u, seat: 14, legs: 'cross', nod: 0.3 * (1 - u), h1: u > 0.5 ? [10, -44] : [17, -30] });
      });
    },
    /** 书珊城的夜，窗子一扇一扇亮 */
    night({ s, now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { hills: ['#2f3264', '#262a58'], sun: [90, 26, 12] }); lens(v, 0.4, () => E.citadel(210, 176, 1, '#4a4270', '#383258', s > 1 ? 1 : 0));
      const row = (d, y, step, k, o, c, e) => lens(v, d, () => { box(-1600, y - 6, 3600, 900, e); for (let n = -9; n < 14; n++) { const i = (n * 7 + o + 900) % 90, on = s > 0.6 + RN[i] * 5; S.house(n * step + (o % 30), y, k * (0.95 + 0.3 * RN[i + 100]), 0, c, e); const X = n * step + (o % 30), q = on ? cl((s - 0.6 - RN[i] * 5) * 2) : 0, kk = k * (0.95 + 0.3 * RN[i + 100]); if (q > 0) { fade(q, () => { put(X, y, kk, () => { box(-10, -30, 18, 30, '#ffcf82', 2); box(-28, -42, 10, 11, '#ffcf82', 1); }); }); if (n % 2 === 0) glow(X, y - 20 * kk, 50 * kk, 0.45 * q); } } });
      row(0.55, 200, 72, 0.8, 11, '#46406e', '#38335c'); row(0.75, 222, 86, 1.05, 37, '#544c78', '#403a64'); row(1, 256, 112, 1.35, 71, '#625a88', '#48426e');
    },
    /** 院子里摆开的筵席。guests 别族的人站在右边门口 */
    feast({ s, now, p, B }) {
      const v = cam(p, now); S.sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'] }); lens(v, 0.7, () => { for (const [x, k] of [[-130, 1.2], [-40, 1], [60, 1.25], [150, 1.05], [246, 1.2], [340, 1], [440, 1.25], [540, 1]]) S.house(x, 216, k, 1, '#a8806a', '#84604f'); });
      lens(v, 1, () => {
        box(-1600, 218, 3600, 900, '#8a6250'); for (let n = 0; n < 9; n++) { const x = -60 + n * 58, y = 74 + Math.sin(n * 0.9) * 7; if (n < 8) limb([[x, y - 8], [x + 29, y + 4], [x + 58, 66 + Math.sin((n + 1) * 0.9) * 7]], '#4a3040', 1.4); glow(x, y, 34, 0.55); oval(x, y, 4.6, 6, '#ffe3a0'); }
        const q = (n) => Math.sin(now * 3 + n * 1.7); [['man', 20], ['woman', 66], ['elder', 112], ['woman2', 158], ['brother', 204], ['man2', 250]].forEach(([w, x], n) => person(w, x, 232, { face: n % 2 ? -1 : 1, sit: 1, seat: 24, h1: n % 3 === 0 ? [24, -80 + q(n) * 4] : [22, -46], nod: -0.05 + q(n) * 0.04 }));
        box(-20, 214, 306, 8, '#c98a5a', 2); box(-20, 214, 306, 3, '#f0c98a'); box(-14, 222, 294, 22, '#e9dcc0'); for (let n = 0; n < 6; n++) limb([[6 + n * 50, 224], [6 + n * 50, 242]], '#cbb994', 2); for (let n = 0; n < 6; n++) { const x = 6 + n * 50; oval(x, 212, 14, 3.4, '#ecdcb8'); for (const [a, b, c] of [[-6, -4, '#c2713f'], [2, -5, '#e0a040'], [7, -3, '#8f4a7a']]) oval(x + a, 212 + b, 5, 4, c); if (n % 2) S.jar(x + 24, 214, 0.55); else E.goblet(x + 24, 214, 0.9, n, '#c2713f', '#8f4a2a'); }
        person('child', 300 + q(0) * 6, 250, { k: 0.6, face: -1, step: now * 6, h1: [20, -90] });
        box(356, 96, 12, 134, '#5f4038'); box(452, 96, 12, 134, '#5f4038'); box(350, 88, 120, 11, '#6f4a3e'); if (p.guests > 0.02) { for (const [w, x, y, k] of [['noble', 392, 240, 1], ['maid', 428, 238, 0.96], ['noble2', 470, 242, 1], ['captain', 512, 240, 1]]) person(w, x, y, { face: -1, k, h1: [11, -46], h2: [8, -44], nod: 0.28 }); person('elder', 330, 244, { face: 1, h1: [30, -62], h2: [16, -54] }); }
      });
    },
    /** 以斯帖在二楼的窗前 */
    window({ now, p }) {
      const v = cam(p, now); E.court(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => { const [x] = COURT.window; g.save(); g.beginPath(); g.rect(x - 23, 61, 46, 60); g.clip(); box(x - 23, 61, 46, 60, 'rgba(110,50,60,.45)'); person('estherqueen', x + 4, 164, { face: -1, k: 0.92, nod: 0.1, h1: [16, -56], h2: [12, -54], breath: Math.sin(now * 1.2) * 0.6 }); g.restore(); limb([[x - 26, 121], [x + 26, 121]], '#caa878', 4); });
      lens(v, 1, () => { for (let n = 0; n < 6; n++) { const u = (((now * 0.12 + n / 6) % 1) + 1) % 1; oval(60 + n * 34 + Math.sin(now + n) * 10, 210 - u * 160, 1.8, 1.8, `rgba(255,214,140,${0.8 * Math.sin(u * Math.PI)})`); } });
    },
  };
  return Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((n) => [n, all[n.split('_')[0]]]));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start, sets }, opt);
