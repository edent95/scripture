// 《维摩诘所说经》第 7 章（观众生品），「讲成故事」：说到无路可说的时候下起了花；花粘在大弟子身上抖不掉。舍利弗和撒花的天女一问一答，每问一句就被问回来，还被换了一回样子；最后那朵花还在袖子上，他不抖了。
// 佛、文殊、菩萨是光；维摩诘、舍利弗、天女是人。换样子只是两个人的长相对调，动作各是各的。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const HALL = { cx: 200, cy: 150, z: 1, up: 0.6, point: 0, man: 214, god: 0, fly: 0, rain: 0, stuck: 0, shake: 0, stand: 0, swap: 0, think: 0, arm: 0, ask: 0, hush: 0, gold: 0 };
const FLOWER = { ...HALL, man: 452, god: 1, stuck: 1, stand: 1, rain: 0.15, cx: 150, cy: 160, z: 1.5 };
const START = {
  talk: HALL,
  moon: { cx: 200, cy: 170, z: 1.2 },
  magic: { cx: 150, cy: 160, z: 1.2 },
  frog: { cx: 200, cy: 150, z: 1 },
  wake: { cx: 90, cy: 165, z: 1.3 },
  teach: { cx: 200, cy: 170, z: 1.2 },
  give: { cx: 200, cy: 160, z: 1.2 },
  dig: { cx: 200, cy: 60, z: 1, deep: 0, hole: 0 },
  still: { ...HALL, cx: 170, cy: 150, z: 1.3 },
  bloom: { ...HALL, man: 452, cx: 200, cy: 90, z: 1.1 },
  floor: { cx: 420, cy: 160, z: 1.3 },
  stick: { ...FLOWER, stand: 0, god: 1, fly: 1, rain: 1, stuck: 0, cx: 40, cy: 165, z: 1.5 },
  ans: FLOWER,
  road: { cx: 120, cy: 160, z: 1.2, x: 60 },
  grove: { cx: 120, cy: 150, z: 1.1, x: 60 },
  gold: { cx: 90, cy: 160, z: 1.2 },
  hoard: { cx: 200, cy: 165, z: 1.2 },
  empty: { ...FLOWER, gold: 0.4 },
  turn: FLOWER,
  frame: { cx: 200, cy: 160, z: 1.2 },
  same: { cx: 90, cy: 160, z: 1.3 },
  back: { ...FLOWER, swap: 1 },
  sand: { cx: 200, cy: 170, z: 1.2 },
  serve: { cx: 120, cy: 150, z: 1.1 },
  end: FLOWER,
};
export const BEATS = chain(START, [
  ['舍利弗也松了一口气', 'talk', 6, { cx: 60, cy: 160, z: 1.45 }],
  ['菩萨应当怎样看待一切众生', 'talk', 6, { cx: 266, cy: 160, z: 1.6 }],
  ['伸手去捞，碎了', 'moon', 9, { cx: 212, cy: 186, z: 1.7 }],
  ['就像在镜子里看自己的脸', 'magic', 9, { cx: 262, cy: 166, z: 1.5 }],
  ['用青蛙毛织成的斗篷', 'frog', 8, { cx: 226, cy: 176, z: 1.7 }],
  ['青蛙哪里有毛', 'talk', 5, { think: 1, cx: 108, cy: 150, z: 2.5 }],
  ['文殊替大家问了出来', 'talk', 7, { think: 0, cx: 240, cy: 156, z: 1.7 }],
  ['正因为看清楚了', 'talk', 6, { point: 1, up: 0.8, cx: 336, cy: 158, z: 2.4 }],
  ['看见有人还在睡，就去叫醒他', 'wake', 10, { cx: 330, cy: 170, z: 1.45 }],
  ['会的本事，全教出去', 'teach', 7, { cx: 206, cy: 184, z: 1.8 }],
  ['施舍之后心里欢喜', 'give', 8, { cx: 196, cy: 172, z: 1.5 }],
  ['文殊还要往下问', 'talk', 6, { point: 0, up: 0.7, cx: 256, cy: 150, z: 1.4 }],
  ['像有人在大树底下挖土', 'dig', 8, { deep: 0.25, cx: 200, cy: 160, z: 1.25 }],
  ['再往下，是乱想', 'dig', 8, { deep: 0.6, cx: 200, cy: 330, z: 1.35 }],
  ['颠倒认知的根本是无所依住', 'dig', 6, { deep: 0.85, cx: 200, cy: 440, z: 1.7 }],
  ['挖土的人一锹下去', 'dig', 8, { hole: 1, deep: 0.94, cx: 200, cy: 520, z: 1.2 }],
  ['哪里还会有什么根本呢', 'still', 6, { hush: 1, up: 0.8, point: 0.4, cx: 326, cy: 158, z: 2.2 }],
  ['再没有地方可以下锹了', 'still', 5, { hush: 1, point: 0, cx: 170, cy: 120, z: 0.8 }],
  ['下起了花', 'bloom', 5, { rain: 1, cx: 190, cy: 60, z: 1.1 }],
  ['空中站着一位天女', 'bloom', 9, { god: 1, fly: 1, cx: 200, cy: 66, z: 1.9 }],
  ['一滑，就掉到地上去了', 'floor', 7, { cx: 452, cy: 172, z: 1.8 }],
  ['落在大弟子身上的，粘住了', 'stick', 6, { stuck: 1, stand: 1, cx: 66, cy: 160, z: 1.7 }],
  ['舍利弗抖了抖袖子，花没有掉', 'stick', 9, { shake: 1, stand: 1, cx: 60, cy: 168, z: 1.35 }],
  ['天女看了一会儿', 'ans', 7, { ask: 1, cx: 156, cy: 162, z: 1.7 }],
  ['所以我要把它们去掉', 'ans', 6, { shake: 0.4, ask: 0, cx: 112, cy: 162, z: 2.5 }],
  ['花没有觉得自己合不合规矩', 'ans', 6, { shake: 0, ask: 1, cx: 124, cy: 184, z: 2.9 }],
  ['走夜路的人越怕', 'road', 9, { x: 250, cx: 240, cy: 160, z: 1.4 }],
  ['舍利弗放下袖子，换了一个问题', 'ans', 6, { ask: 0, cx: 150, cy: 164, z: 1.6 }],
  ['那么天女，你在这屋里住得不久吧', 'ans', 5, { cx: 122, cy: 156, z: 2.1 }],
  ['那长老的圣者解脱又有多久了呢', 'ans', 5, { ask: 1, cx: 184, cy: 152, z: 2.3 }],
  ['舍利弗张了张嘴，又合上了', 'ans', 5, { ask: 0, hush: 1, cx: 108, cy: 148, z: 3 }],
  ['长老怎么现在沉默了', 'ans', 6, { ask: 1, cx: 150, cy: 140, z: 1.2 }],
  ['这个回答总不会错', 'ans', 6, { ask: 0, arm: 1, hush: 0, cx: 114, cy: 158, z: 2.2 }],
  ['解脱不在里面，不在外面', 'frame', 9, { cx: 206, cy: 172, z: 1.5 }],
  ['舍利弗忍不住了', 'ans', 6, { arm: 1, cx: 136, cy: 160, z: 1.75 }],
  ['所以才有这样的辩才', 'ans', 6, { arm: 0, ask: 0.6, cx: 196, cy: 146, z: 2.7 }],
  ['走进瞻卜树林的人', 'grove', 8, { x: 230, cx: 226, cy: 156, z: 1.4 }],
  ['一直亮着金色的光', 'gold', 9, { cx: 214, cy: 164, z: 1.4 }],
  ['屋里还有四个大宝藏', 'hoard', 8, { cx: 200, cy: 176, z: 1.5 }],
  ['他进来的时候，只看见一间空屋子', 'empty', 6, { gold: 1, think: 1, cx: 110, cy: 130, z: 1.15 }],
  ['他还有一件事想不通', 'turn', 7, { arm: 0.6, cx: 150, cy: 160, z: 1.8 }],
  ['却始终找不到', 'turn', 6, { arm: 0, ask: 1, cx: 190, cy: 156, z: 2.2 }],
  ['忽然觉得袖子变长了', 'turn', 5, { ask: 0, swap: 1, cx: 118, cy: 174, z: 2.7 }],
  ['身上是粉红的纱', 'turn', 7, { think: -1, cx: 112, cy: 164, z: 2.5 }],
  ['对面站着一个穿橙黄袈裟的光头和尚', 'turn', 7, { think: 0, cx: 184, cy: 158, z: 1.9 }],
  ['那个「舍利弗」开口问他', 'turn', 7, { ask: 1, cx: 158, cy: 160, z: 1.6 }],
  ['我不知道要转变什么', 'turn', 6, { ask: 0, arm: 0.6, cx: 112, cy: 152, z: 2.8 }],
  ['长老看起来是女人，却不是女人', 'same', 9, { cx: 300, cy: 164, z: 1.45 }],
  ['袖子又短了', 'back', 7, { swap: 0, ask: 1, cx: 156, cy: 162, z: 1.8 }],
  ['舍利弗摸了摸自己的光头', 'back', 7, { ask: 0, arm: -1, cx: 108, cy: 148, z: 2.7 }],
  ['你还要多久才能证得菩提', 'end', 6, { arm: 0.6, cx: 140, cy: 156, z: 1.5 }],
  ['等到长老变回具有凡夫特质的人时', 'end', 6, { arm: 0, ask: 1, cx: 192, cy: 152, z: 2.4 }],
  ['觉悟不是一个地方', 'end', 6, { ask: 0.5, cx: 160, cy: 110, z: 0.95 }],
  ['像恒河里的沙那么多', 'sand', 8, { cx: 200, cy: 214, z: 1.45 }],
  ['她反过来问他', 'end', 6, { ask: 1, cx: 170, cy: 160, z: 1.9 }],
  ['刚说完，舍利弗自己先停住了', 'end', 6, { ask: 0, hush: 1, cx: 106, cy: 150, z: 3 }],
  ['这位天女供养过九十二亿尊佛', 'serve', 9, { cx: 238, cy: 160, z: 1.2 }],
  ['这一次，他没有去抖', 'end', 8, { think: -1, hush: 0, rain: 0.4, cx: 122, cy: 178, z: 3 }],
  ['文殊又有话要问维摩诘了', 'end', 6, { think: 0, cx: 340, cy: 130, z: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = vimalaStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, buddha, bodhi, highseat, bowl } = S;
  const lamp = (x, y, now) => { limb([[x, y - 16], [x, y - 4]], '#8a5a34', 2); S.oil(x, y + 6, 1, now, 1); };
  /** 天花：五瓣，(x, y) 是花心 */
  const bloom = (x, y, k, r = 0, c = '#f58fae', d = '#fff0f3') => put(x, y, k, () => { for (let n = 0; n < 5; n++) { const t = r + (n / 5) * TAU; oval(Math.cos(t) * 4.6, Math.sin(t) * 4.6, 4.2, 3, n % 2 ? c : d, t); } oval(0, 0, 2.4, 2.4, '#f3b84a'); });
  /** 往下飘的花，从 x0 到 x1，最低到 y1 */
  const shower = (now, a, x0 = -160, x1 = 560, m = 30, y1 = 246) => { if (a > 0.02) for (let n = 0; n < m * a; n++) { const u = u1(RN[n + 21] + now * (0.09 + RN[n] * 0.05)), x = lerp(x0, x1, RN[n + 90]) + Math.sin(now * 0.9 + n * 2) * 9; bloom(x, -110 + u * (y1 + 110), 0.75 + RN[n + 9] * 0.4, now * 0.7 + n, ['#f58fae', '#f7c35a', '#c9a3ea'][n % 3], ['#fff0f3', '#fff6dc', '#f6ecff'][n % 3]); } };
  const landed = (x0, x1, m, o = 0) => { for (let n = 0; n < m; n++) bloom(lerp(x0, x1, RN[n + 130 + o]), 238 + RN[n + 160 + o] * 40, 0.8, n, ['#f58fae', '#f7c35a', '#c9a3ea'][n % 3], ['#fff0f3', '#fff6dc', '#f6ecff'][n % 3]); };
  const TEAM = [['subhuti', -114], ['kashyapa', -44], ['mulian', 26], ['shariputra', 96]];
  /** 变大了的屋子：弟子坐在左边的大座上，病床在右，天女站在中间 */
  const LIFT = 40, tall = (x, i, now) => { S.plinth(x, 234, 0.62, i, LIFT); highseat(x, 234 - LIFT, 0.62, now, i); };
  const hall = ({ now, p }) => {
    const v = cam({ ...p, cy: p.cy - LIFT * (1 - p.stand) * cl((150 - p.cx) / 40) * cl((p.z - 1) / 0.4) }, now); S.room(v, now, { empty: 1, bed: 0, big: 0.5 });
    lens(v, 1, () => {
      if (p.gold > 0.02) { g.fillStyle = `rgba(255,214,110,${0.26 * p.gold})`; g.fillRect(-1500, -900, 3400, 2000); glow(200, 90, 320, 0.6 * p.gold, '255,226,140'); }
      TEAM.forEach(([, x], n) => tall(x, [2, 1, 0, 2][n], now)); [428, 498, 568].forEach((x, n) => tall(x, n + 1, now)); [['rose', 498], ['violet', 568]].forEach(([c, x]) => bodhi(x, 140 - LIFT, now, { c, r: 9 }));
      S.devas(160, 26, 0.7, now, 9, 56);
      const man = p.man; bodhi(man, man > 400 ? 138 - LIFT : 150, now, { c: 'manjushri', r: 13 });
      S.sickbed(330, 236, 1, now, { up: p.up, point: p.point }); if (p.hush > 0.1 && !p.god) glow(200, 120, 200, 0.18 * p.hush, '255,250,230');
      // 弟子们：坐着 / 跳下来抖花
      const sw = p.swap > 0.5, sh = p.shake;
      TEAM.forEach(([w, x], n) => {
        const me = w === 'shariputra', st = me ? p.stand : p.shake > 0.5 ? p.stand : p.stand * (sh > 0.05 ? 1 : 0), ph = now * 9 + n * 1.7, hop = sh * Math.max(0, Math.sin(ph * 0.7)) * (n % 2 ? 11 : 5), y = st > 0.5 ? 246 : 199 - LIFT, jx = sh * Math.sin(ph) * 2.6, who = me && sw ? 'goddess' : w;
        let h1, h2, nod = 0.05 + 0.03 * Math.sin(now * 0.8 + n), lean = 0;
        if (sh > 0.05 && st > 0.5) { h1 = [lerp(12, 26, sh) + Math.sin(ph) * 7, lerp(-44, -60, sh) + Math.cos(ph) * 9 * sh]; h2 = [-6 + Math.sin(ph + 2) * 6, -58 + Math.cos(ph + 1) * 9]; lean = Math.sin(ph) * 0.09 * sh; }
        else if (me && p.think > 0.5) { h1 = [17, -84]; h2 = [14, -56]; nod = -0.14; }
        else if (me && p.think < -0.5) { h1 = [27, -57]; h2 = [20, -46]; nod = 0.42; }
        else if (me && p.arm < -0.5) { h1 = [6 + Math.sin(now * 3) * 3, -104]; nod = 0.12; }
        else if (me && p.arm > 0.3) { h1 = [28, -58 - Math.sin(now * 2) * 3]; h2 = [22, -50]; }
        else if (me && p.hush > 0.5 && st > 0.5) { h1 = [13, -58]; nod = 0.14; }
        const sit = st > 0.5 ? 0 : 1; if (sit && h1 && !(me && p.think > 0.5)) h1 = undefined; if (sit && me && p.think > 0.5) { h1 = [22, -60]; h2 = undefined; }
        person(who, x + (st > 0.5 ? 6 : -4) + jx, y - hop, { sit, seat: 23, nod, lean, h1, h2, step: hop > 2 ? 0.7 : null, breath: Math.sin(now * 1.2 + n) * 0.6 });
        // 粘住的花
        const q = p.stuck, bx = x + (st > 0.5 ? 6 : -4) + jx, by = y - hop - (sit ? 0 : 24); if (q > 0.03) for (const [u, w2, k, i] of [[-3, -50, 0.62, 0], [9, -38, 0.6, 1], [-7, -30, 0.56, 2], [-8, -87, 0.56, 3], [6, -14, 0.56, 4]]) if (q > i * 0.17) bloom(bx + u, by + w2, k, i + n, ['#f58fae', '#f7c35a', '#c9a3ea'][(i + n) % 3], ['#fff0f3', '#fff6dc', '#f6ecff'][(i + n) % 3]);
        if (me && q > 0.5 && st > 0.5 && sh < 0.05) { const e = h1 ?? [6, -39.5]; bloom(bx + e[0] * 0.72 + 1, y - hop + lerp(-72, e[1], 0.66), 0.72, 1, '#f58fae', '#fff0f3'); }
      });
      if (p.swap > 0.04 && p.swap < 0.96) for (const x of [102, 200]) { const q = Math.sin(Math.PI * p.swap); glow(x, 190, 74, 0.9 * q, '255,240,200'); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now; oval(x + Math.cos(t) * 40 * q, 190 + Math.sin(t) * 54 * q, 2.4, 2.4, `rgba(255,250,220,${q})`); } }
      // 天女
      if (p.god > 0.02) { const f = p.fly, gx = 200, gy = lerp(246, 96, f) - (1 - p.god) * 70 + Math.sin(now * 1.3) * 3 * f; if (f > 0.1) { glow(gx, gy - 56, 110, 0.7 * p.god * f, '255,220,226'); for (const [u, w, r, c] of [[-20, 4, 26, '#fdf6f0'], [14, 6, 28, '#fff'], [0, 9, 34, '#fbe9ea']]) oval(gx + u, gy + w, r * p.god, 8 * p.god, c); }
        const thr = f > 0.5 ? Math.sin(now * 2.4) : 0, ak = p.ask; person(sw ? 'shariputra' : 'goddess', gx, gy, { face: f > 0.5 && now % 6 > 3.6 ? 1 : -1, h1: f > 0.5 ? [30 + thr * 5, -66 - thr * 16] : ak > 0.3 ? [lerp(16, 30, ak), lerp(-44, -60 - Math.sin(now * 1.8) * 3, ak)] : [14, -46], h2: f > 0.5 ? [-16, -54] : [11, -44], nod: 0.04 + ak * 0.06 * Math.sin(now * 1.6), breath: Math.sin(now * 1.1) * 0.6 });
        if (f < 0.5 && !sw) bowlOf(gx - 13, gy - 44, now); if (f > 0.5) for (let n = 0; n < 10; n++) { const u = u1(now * 0.5 + n / 10), t = n * 1.9; bloom(gx + Math.cos(t) * u * 130, gy - 66 + u * u * 150 - Math.sin(Math.PI * u) * 24, 0.8, n + now, ['#f58fae', '#f7c35a', '#c9a3ea'][n % 3], '#fff6f0'); } }
      if (p.stuck > 0.1 || p.rain > 0.5) landed(230, 620, Math.round(14 * Math.max(p.stuck, 0.2)));
      shower(now, p.rain);
    });
  };
  /** 天女手里的小花篮 */
  const bowlOf = (x, y, now) => { poly([[x - 10, y], [x + 10, y], [x + 7, y + 11], [x - 7, y + 11]], '#d8a045'); for (const [u, w, n] of [[-6, -2, 0], [1, -4, 1], [7, -2, 2]]) bloom(x + u, y + w, 0.6, n, ['#f58fae', '#f7c35a', '#c9a3ea'][n], '#fff6f0'); };
  const own = {
    moon({ s, now, p }) {
      const v = cam(p, now), t = u1(s / 5.4), d = ramp(t, 0.3, 0.45) * (1 - ramp(t, 0.8, 1)); S.wild(v, now, { time: 'night', sun: [250, 52, 17] });
      lens(v, 1, () => { box(156, 236, 1700, 400, '#22356e'); limb([[156, 236], [1850, 236]], '#6f86c8', 2); const mx = 226, my = 264; glow(mx, my, 60, 0.6, '230,236,255'); if (d < 0.05) oval(mx, my, 21, 10, '#fbf6e4'); else for (let n = 0; n < 9; n++) { const y = my - 11 + n * 3, w = 21 * Math.sqrt(Math.max(0.05, 1 - ((n - 4) / 4.6) ** 2)); oval(mx + Math.sin(now * 5 + n * 2) * 12 * d, y, w * (1 - 0.35 * d), 1.4, '#fbf6e4'); } for (let n = 0; n < 3; n++) { const u = u1(now * 0.6 + n / 3); g.beginPath(); g.ellipse(212, 258, 8 + u * 60, 3 + u * 16, 0, 0, TAU); g.strokeStyle = `rgba(190,206,250,${0.7 * (1 - u) * d})`; g.lineWidth = 1.6; g.stroke(); }
        shape('#2c3f62', () => { g.moveTo(-900, 232); g.lineTo(154, 232); g.quadraticCurveTo(168, 250, 160, 300); g.lineTo(150, 700); g.lineTo(-900, 700); }); person('man', 136, 244, { sit: 1, seat: 14, lean: lerp(0.35, 0.95, d), nod: 0.34, h1: [lerp(38, 66, d), lerp(-32, 6, d)], h2: [lerp(18, 40, d), -8] }); });
    },
    /** 左边照镜子的人；右边变戏法的人变出一个人来 */
    magic({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: 40, stalls: 0 }); const a = 0.5 + 0.5 * Math.sin(now * 1.1);
      lens(v, 1, () => { person('lady', 96, 242, { h1: [28, -76], h2: [16, -50], nod: 0.04 }); limb([[125, 168], [122, 184]], '#d8a045', 4); oval(127, 156, 5.5, 13, '#d8a045', 0.14); oval(125.4, 156, 3.4, 10.6, '#dff0f0', 0.14); person('ascetic', 236, 242, { h1: [30, -72 - Math.sin(now * 4) * 6], h2: [22, -56] }); limb([[266, 168 - Math.sin(now * 4) * 6], [284, 150 - Math.sin(now * 4) * 9]], '#8a5a34', 3); bowl(322, 246, 1, 0); for (let n = 0; n < 8; n++) { const u = u1(now * 0.4 + n / 8); oval(322 + Math.sin(u * 6 + n) * 14, 236 - u * 100, 5 + u * 9, 4 + u * 7, `rgba(236,228,250,${0.55 * (1 - u)})`); } fade(0.25 + 0.6 * a, () => person('licchavi2', 322, 234, { face: -1, h1: [22, -62] })); person('child', 384, 246, { k: 0.66, face: -1, h1: [18, -92], h2: [12, -90] }); });
    },
    /** 天上一串鸟的脚印；石头上一只披毛斗篷的青蛙 */
    frog({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [70, 26, 15] });
      lens(v, 1, () => { const bx = 110 + u1(now * 0.09) * 260, q = Math.sin(now * 9); for (let n = 0; n < 9; n++) { const x = bx - 20 - n * 24; if (x > 60) put(x, 96 + (n % 2) * 7, 1, () => { for (const t of [-0.5, 0, 0.5]) limb([[0, 0], [Math.cos(t) * 8, Math.sin(t) * 8]], `rgba(110,90,120,${0.75 - n * 0.08})`, 1.8); }); } put(bx, 88, 1, () => { oval(0, 0, 11, 6, '#fdf6e6'); oval(10, -4, 5, 4.6, '#fdf6e6'); poly([[14, -5], [21, -3], [14, -1.6]], '#e8873c'); poly([[-3, -2], [6, -2], [-4, -16 * q]], '#dcd2c0'); });
        S.pond(230, 262, 150, 20, now); S.rock(236, 256, 1.7); put(238, 220, 1.35, () => { const b = Math.sin(now * 2) * 0.8; shape('#8a6a4a', () => { g.moveTo(-2, -26); g.quadraticCurveTo(-30, -22, -34, 4); g.lineTo(14, 5); g.quadraticCurveTo(12, -18, 6, -26); }); for (let n = 0; n < 26; n++) { const x = -31 + (n % 9) * 5.2, y = 4 - Math.floor(n / 9) * 8; limb([[x + Math.floor(n / 9) * 3, y - 3], [x - 3 + Math.floor(n / 9) * 3, y + 5]], n % 2 ? '#a8855c' : '#6d5036', 2); } oval(14, -4, 13, 9 + b, '#7fb35e'); oval(16, -18, 15, 10, '#7fb35e'); oval(20, -13, 11, 4.4, '#cfe0a0'); for (const u of [9, 22]) { oval(u, -27, 5, 5, '#7fb35e'); oval(u + 1, -27, 2.4, 2.6, '#2a2a2a'); } limb([[10, 4], [24, 5]], '#639448', 5); limb([[-4, -24], [6, -20]], '#d8a045', 3); }); S.lotus(320, 262, 0.7); });
    },
    /** 左：叫醒睡着的人；右：接过一段重担 */
    wake({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 5.6, 7.4); S.wild(v, now, { time: 'dawn' });
      lens(v, 1, () => { S.mango(40, 236, 1.5, now); S.sleeper('farmer', 78, 246, 0.9, now); person('woman2', 142, 246, { face: -1, lean: 0.6, nod: 0.2, h1: [44, -34 + Math.sin(now * 6) * 3], h2: [30, -30] }); poly([[210, 236], [1900, 236], [1900, 300], [180, 300]], '#e6cfa0'); const w = now * 3.4, x = 316 + Math.sin(now * 0.3) * 4; person('oldman', x, 250, { step: w, lean: lerp(0.5, 0.08, t), nod: lerp(0.2, 0, t), h1: [20, -40] }); person('licchavi3', x + 62, 250, { step: w + 1, lean: lerp(0.05, 0.4, t), face: 1, h1: t > 0.5 ? [12, -64] : [-20, -56], h2: t > 0.5 ? [4, -66] : undefined }); const bx = lerp(x + 4, x + 60, t), by = lerp(166, 160, t) - Math.sin(t * Math.PI) * 26; put(bx, by, 1, () => { shape('#a8693c', () => { g.moveTo(-26, 14); g.quadraticCurveTo(-32, -14, -8, -20); g.lineTo(8, -20); g.quadraticCurveTo(30, -14, 25, 14); }); limb([[-8, -19], [8, -19]], '#f0c25c', 4); limb([[-14, 12], [-8, -16]], '#8a5330', 2); }, 0.1); });
    },
    /** 老师把手张开 */
    teach({ now, p }) {
      const v = cam(p, now), a = 0.5 + 0.5 * Math.sin(now * 1.3); S.wild(v, now, { time: 'day', sun: [320, 28, 15] });
      lens(v, 1, () => { S.mango(80, 236, 1.7, now); person('oldman', 140, 244, { sit: 1, seat: 13, legs: 'cross', nod: 0.16, h1: [38, -34], h2: [16, -20] }); put(180, 210, 1, () => { for (const t of [-0.9, -0.45, 0, 0.4]) limb([[0, 0], [Math.cos(t) * 7, Math.sin(t) * 7 - 1]], '#a56d47', 2.8); }); glow(186, 198, 54, 0.75); for (let n = 0; n < 6; n++) { const u = u1(now * 0.35 + n / 6); oval(lerp(188, 226 + (n % 3) * 40, u), lerp(200, 204, u) - Math.sin(Math.PI * u) * 26, 2.8, 2.8, `rgba(255,236,150,${Math.sin(Math.PI * u)})`); } [['child', 232], ['licchavi', 274], ['child', 318]].forEach(([w, x], n) => person(w, x, 246, { k: w === 'child' ? 0.68 : 0.95, face: -1, sit: 1, seat: 11, legs: 'cross', h1: [27, -30], h2: [23, -26], nod: 0.04 * a })); });
    },
    /** 一篮子芒果分光了，她还在笑着招手 */
    give({ s, now, p }) {
      const v = cam(p, now), left = Math.max(0, 7 - Math.floor(s * 1.1)); S.market(v, now, { shift: 170, stalls: 0 });
      lens(v, 1, () => { person('woman', 128, 242, { h1: [34, -58 - Math.sin(now * 3) * 3], h2: [26, -44], nod: 0.04 }); box(134, 214, 46, 28, '#c98a4e', 4); for (let n = 0; n < 5; n++) limb([[138 + n * 9, 216], [138 + n * 9, 240]], '#a8693c', 1.6); for (let n = 0; n < left; n++) oval(142 + (n % 4) * 10, 212 - Math.floor(n / 4) * 7, 6, 7, n % 2 ? '#f0b03c' : '#e8873c'); [['poorwoman', 212, 1], ['child', 250, 0.66], ['poorman', 292, 1], ['oldman', 334, 1]].forEach(([w, x, k], n) => { person(w, x, 244, { k, face: -1, h1: [24, -50], h2: [19, -48], nod: 0.06 }); oval(x - 25 * k, 244 - 55 * k, 5.4, 6.6, n % 2 ? '#f0b03c' : '#e8873c'); }); });
    },
    /** 往下挖：一条根底下还有一条；最后底下是空的 */
    dig({ now, p }) {
      const v = cam(p, now), D = lerp(96, 520, p.deep), hole = p.hole, t = Math.sin(now * 3.2); S.sky('night', v, now, { hills: null });
      lens(v, 1, () => {
        const top = 90, end = 548; box(-1600, -900, 3600, top + 900, '#a3d2d0'); g.save(); g.beginPath(); g.rect(-1600, top, 3600, end - top); g.clip(); ['#8a5f3f', '#7a5236', '#69452f', '#5a3a2a', '#4a2f26'].forEach((c, n) => box(-1600, top + n * 92, 3600, 600, c)); g.restore();
        flat2(top); for (let n = 0; n < 46; n++) oval(-500 + RN[n] * 1400, top + 26 + RN[n + 50] * 410, 5 + RN[n + 90] * 8, 4 + RN[n + 90] * 5, 'rgba(255,230,190,.13)'); for (let n = 0; n < 60; n++) { const x = -900 + n * 40; poly([[x - 24, end - 2], [x + 24, end - 2], [x + 8, end + 10 + RN[n] * 22]], '#4a2f26'); }
        S.tree(292, top + 4, 2.1, '#4f8f5a', '#3a7348'); for (const [y, f] of [[170, 1], [262, -1], [354, 1], [446, -1]]) { curve('#c9a06a', 11, () => { g.moveTo(292, top + 6); g.bezierCurveTo(320 + f * 20, y - 40, 300, y - 20, 262, y); }); if (D < y - 8) curve('#c9a06a', 9, () => { g.moveTo(262, y); g.quadraticCurveTo(200, y + 12, 130, y - 6); }); curve('#c9a06a', 7, () => { g.moveTo(138, y - 6); g.quadraticCurveTo(80, y - 10, 30, y + 16); }); }
        box(146, top - 2, 108, D - top + 4, '#3a241d'); for (const y of [170, 262, 354, 446]) if (D > y + 6) { oval(256, y, 6, 6, '#f0d9a0'); oval(144, y - 4, 5, 5, '#f0d9a0'); } if (hole > 0.02) { box(150, D - 2, 100, (end + 26 - D) * hole, '#383a70'); for (let n = 0; n < 9; n++) oval(158 + RN[n] * 84, D + 6 + RN[n + 9] * 40 * hole, 1.2, 1.2, `rgba(250,246,255,${hole})`); }
        shape('#8a5f3f', () => { g.moveTo(40, top + 4); g.quadraticCurveTo(88, top - 34 - p.deep * 26, 136, top + 4); }); if (D > 200) { limb([[236, top - 10], [236, D - 14]], '#a8834e', 3); for (let y = top + 10; y < D - 20; y += 18) limb([[228, y], [246, y]], '#a8834e', 3); } glow(214, D - 62, 90, 0.5); S.oil(238, D - 58, 0.9, now, 1);
        const b = hole > 0.4 ? 1 : 0; if (b) box(146, D - 1, 46, 6, '#5a3a2a'); person('farmer', 172, D, { lean: b ? 0.42 : 0.28 + t * 0.12, nod: b ? 0.4 : 0.2, h1: b ? [32, -30] : [30, -34 + t * 9], h2: b ? [24, -44] : [22, -50 + t * 9] }); const sy = b ? 14 : t * 9; limb([[194, D - 54 + sy], [212, D - 18 + sy]], '#c98a4e', 4); poly([[206, D - 20 + sy], [219, D - 24 + sy], [226, D - 3 + sy], [214, D + 2 + sy]], '#b9c4ca');
      });
    },
    /** 花落在菩萨的光上，滑下去 */
    floor({ now, p }) {
      const v = cam(p, now); S.room(v, now, { empty: 1, bed: 0, big: 0.5 });
      lens(v, 1, () => { [350, 450, 550].forEach((x, n) => { highseat(x, 234, 0.62, now, n); bodhi(x, 142, now, { c: ['manjushri', 'rose', 'violet'][n], r: 14 }); for (let m = 0; m < 5; m++) { const u = u1(now * 0.24 + m / 5 + n * 0.13), f = m % 2 ? 1 : -1, c = ['#f58fae', '#f7c35a', '#c9a3ea'][m % 3]; if (u < 0.4) bloom(x + f * 4, lerp(-60, 122, u / 0.4), 0.95, now + m, c); else if (u < 0.6) { const q = (u - 0.4) / 0.2; bloom(x + f * (4 + 20 * Math.sin((q * Math.PI) / 2)), 122 + 26 * (1 - Math.cos((q * Math.PI) / 2)), 0.95, now * 2 + m, c); } else { const q = (u - 0.6) / 0.4; bloom(x + f * (24 + q * 12), 148 + q * q * 94, 0.95, now + m, c); } } }); landed(310, 600, 20); });
    },
    /** 夜路：他越怕，影子越像东西 */
    road({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(B.p.x - p.x) > 2; S.forest(v, now, { time: 'night', deep: 0.2 });
      lens(v, 1, () => { for (const [x, k] of [[110, 1], [196, 1.2], [320, 1.35], [396, 1.1]]) { const q = Math.sin(now * 1.3 + x) * 3; put(x, 234, k, () => { shape('#0e1430', () => { g.moveTo(-22, 0); g.quadraticCurveTo(-34, -70, -10, -104); g.lineTo(-16 + q, -126); g.lineTo(-2, -110); g.lineTo(9 + q, -128); g.lineTo(12, -104); g.quadraticCurveTo(34, -66, 22, 0); }); for (const f of [-1, 1]) { limb([[f * 18, -72], [f * 40, -92 + q], [f * 46, -110 + q]], '#0e1430', 5); limb([[f * 40, -92 + q], [f * 54, -96 + q]], '#0e1430', 3); } oval(-5, -90, 2.4, 3, '#f0d070'); oval(7, -90, 2.4, 3, '#f0d070'); }); } const j = Math.sin(now * 17) * 0.8; person('man2', p.x + j, 246, { step: mv ? now * 5 : null, lean: -0.14, nod: 0.14, h1: [24, -54 + j], h2: [10, -66] }); lamp(p.x + 24 + j, 202, now); });
    },
    /** 瞻卜树林：一树一树的黄花 */
    grove({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(B.p.x - p.x) > 2; S.sky('day', v, now, { sun: [330, 26, 15], hills: ['#a8c4b8', '#8fb79a'], y: 192 });
      lens(v, 0.6, () => { flat(204, '#a3c98a'); for (let n = -6; n < 13; n++) S.blossom(n * 62 + 20, 216, 0.9, now, '#f7d777', '#e6b94a'); }); lens(v, 1, () => { flat(226, '#8cb873'); for (const x of [-110, 40, 180, 330, 470]) S.blossom(x, 236, 1.5, now, '#f9d862', '#eab43c'); for (let n = 0; n < 24; n++) oval(-160 + RN[n] * 720, 240 + RN[n + 30] * 40, 4, 2, '#fbe08a'); person('woman2', p.x, 250, { step: mv ? now * 4.4 : null, nod: mv ? 0 : -0.16, h1: [20, -62] }); S.petals(now, 1, ['#fbe08a', '#f7c84a', '#fff3c4'], 22); });
    },
    /** 金光的屋子：头上顶着乌云的人，一进门云就没了 */
    gold({ now, p }) {
      const v = cam(p, now); S.room(v, now, { empty: 1, bed: 0, big: 0.4 });
      lens(v, 1, () => { box(-1500, -400, 1590, 1000, '#4a4672'); box(-1500, 232, 1590, 500, '#38335c'); oval(24, 60, 11, 11, '#d8d4e4'); g.fillStyle = 'rgba(255,214,110,.3)'; g.fillRect(90, -900, 1800, 2000); glow(270, 110, 230, 0.9, '255,226,140'); box(82, -400, 14, 640, '#c4633f'); for (let n = 0; n < 5; n++) { const w = ['farmer', 'woman', 'merchant', 'poorman', 'lady3'][n], x = -60 + u1(now * 0.045 + n / 5) * 420, a = cl((96 - x) / 26); person(w, x, 244, { step: now * 3.6 + n, nod: lerp(-0.04, 0.34, a), lean: 0.1 * a }); if (a > 0.02) fade(a, () => { for (const [u, h, r, q] of [[0, 0, 19, 9], [-9, -7, 11, 8], [7, -8, 12, 9]]) oval(x + 6 + u, 122 + h, r, q, '#2a2648'); }); } });
    },
    /** 四个大宝藏：拿走多少，还是那么满 */
    hoard({ now, p }) {
      const v = cam(p, now); S.room(v, now, { empty: 1, bed: 0, big: 0.4 });
      lens(v, 1, () => { [56, 152, 248, 344].forEach((x, i) => { glow(x, 196, 60, 0.6); for (let n = 0; n < 15; n++) { const r = n < 6 ? 0 : n < 11 ? 1 : 2, m = [6, 5, 4][r], j = n - [0, 6, 11][r]; oval(x + (j - (m - 1) / 2) * 11, 206 - r * 8, 6.4, 5.4, [['#f0c25c', '#d8a045'], ['#7fd6e0', '#3a979c'], ['#f58fae', '#c2413c'], ['#fdf6e6', '#c9a3ea']][i][n % 2]); } box(x - 38, 208, 76, 32, '#8a5a34', 3); box(x - 38, 208, 76, 6, '#f0c25c', 2); oval(x, 224, 5, 5, '#f0c25c'); }); for (let n = 0; n < 4; n++) { const x = 380 - u1(now * 0.05 + n / 4) * 400; person(['poorman', 'poorwoman', 'farmer', 'oldman'][n], x, 254, { face: -1, step: now * 4 + n, h1: [22, -48], h2: [17, -46], nod: 0.04 }); for (let m = 0; m < 3; m++) oval(x - 26 + m * 6, 202 - (m % 2) * 4, 4.4, 4, ['#f0c25c', '#7fd6e0', '#f58fae'][m]); } });
    },
    /** 草地上一扇孤零零的门：他走进去，又走出来，两边一样 */
    frame({ s, now, p }) {
      const v = cam(p, now), t = s < 4.4 ? ramp(s, 0.3, 3) : 1 - ramp(s, 5, 8) , x = lerp(128, 292, t), mv = t > 0.02 && t < 0.98, f = s < 4 ? 1 : -1; S.wild(v, now, { time: 'day', sun: [80, 28, 15] });
      lens(v, 1, () => { const jamb = (a) => box(a, 118, 13, 122, '#a8693c'); poly([[236, 122], [236, 240], [262, 252], [262, 128]], '#c98a4e'); oval(256, 190, 2.4, 2.4, '#f0c25c'); jamb(228); if (x > 0) person('man', x, 246, { face: mv ? f : Math.sin(now * 2.4) > 0 ? 1 : -1, step: mv ? now * 5 : null, nod: mv ? 0 : -0.06, h1: mv ? undefined : [15, -84] }); jamb(178); box(168, 106, 84, 14, '#8a5330', 3); for (let n = 0; n < 8; n++) S.lotus(60 + n * 42, 262 + (n % 2) * 6, 0.35, n % 2 ? '#f3b84a' : '#f09aac'); });
    },
    /** 街上的女人和男人，心里亮的是同一种光 */
    same({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: 130, stalls: 0 });
      lens(v, 1, () => { [['woman', 40], ['farmer', 92], ['lady', 146], ['merchant', 200], ['woman2', 254], ['bhikkhu', 306], ['poorwoman', 358], ['licchavi4', 410]].forEach(([w, x], n) => { person(w, x, 244, { face: n % 2 ? -1 : 1, nod: 0.05 * Math.sin(now * 0.9 + n), breath: Math.sin(now * 1.1 + n) * 0.6 }); glow(x, 178, 30, 0.85, '255,240,190'); oval(x, 178, 4.6, 4.6, '#fffbe6'); }); });
    },
    /** 恒河的沙：每一粒都亮着 */
    sand({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk', sun: [300, 90, 20], ground: '#d9b98a' });
      lens(v, 1, () => { S.river(222, 22, now); for (let n = 0; n < 420; n++) { const r = n % 14, y = 250 + r * 5 + RN[n % 590] * 5, x = -360 + (n * 97.3) % 1120, b = 0.45 + 0.55 * Math.sin(now * 1.7 + n * 2.3); oval(x, y, 1.9 + r * 0.09, 1.5 + r * 0.07, b > 0.3 ? `rgba(255,250,214,${b})` : 'rgba(170,126,80,.7)'); } for (let n = 0; n < 6; n++) glow(40 + n * 64, 262 + (n % 3) * 16, 26, 0.5 + 0.3 * Math.sin(now + n)); });
    },
    /** 她一尊佛一尊佛地供养过来，光一直排到远处 */
    serve({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { hills: null });
      lens(v, 1, () => { for (let n = 26; n > 0; n--) { const q = n / 26, x = 210 + n * 24 + n * n * 0.1, y = 168 - q * 78 + Math.sin(n * 1.3) * 5, r = 13 * (1 - q * 0.82); if (n < 11) glow(x, y, r * 4.4, 0.7, '255,214,130'); oval(x, y, r, r, '#ffe6a4'); oval(x, y, r * 0.66, r * 0.66, '#fffaf0'); } buddha(232, 160, now, { r: 17 }); for (let n = -6; n < 13; n++) { oval(n * 66, 262, 60, 17, '#4a4f86'); oval(30 + n * 66, 276, 66, 22, '#3a3f74'); } S.lotus(232, 252, 1.5); person('goddess', 126, 256, { lean: 0.14, nod: 0.16, h1: [34, -58], h2: [28, -56] }); for (const [u, w, n] of [[0, 0, 0], [7, -3, 1], [3, -8, 2]]) bloom(160 + u, 196 + w, 0.8, n + now * 0.2, ['#f58fae', '#f7c35a', '#c9a3ea'][n], '#fff6f0'); for (let n = 0; n < 7; n++) { const u = u1(now * 0.22 + n / 7); bloom(lerp(166, 226, u), lerp(190, 214, u) - Math.sin(Math.PI * u) * 26, 0.7, now + n, n % 2 ? '#f58fae' : '#f7c35a', '#fff6f0'); } });
    },
  };
  function flat2(top) { box(-1600, top, 3600, 7, '#6fae6a'); }
  for (const k of ['talk', 'still', 'bloom', 'stick', 'ans', 'empty', 'turn', 'back', 'end']) own[k] = hall;
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
