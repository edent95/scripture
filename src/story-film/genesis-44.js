// 《创世记》第 44 章，「讲成故事」的写法：银杯在便雅悯的袋子里搜出来，犹大担的保到了要还的时候；当年出主意卖掉弟弟的人，求约瑟让他代替弟弟留下。
// 镜头：p 里的 cx、cy、z。约瑟的大厅、麻袋、银杯在 egypt-stage.js；没有名字的哥哥和第 43 章同一排人。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage, coatCloth } from './egypt-stage.js';
import { RN } from './people.js';

/** 哥哥们，从大到小；和 43 章同一排人 */
const MORE = { ...EGYPT_FOLK, ...BROTHERS };
const TEN = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun'], NINE = TEN.filter((w) => w !== 'simeon'), ELEVEN = [...TEN, 'benjamin'];

const START = {
  night: { cx: 270, cy: 150, z: 1, talk: 0, cup: 0 },
  store: { cx: 160, cy: 150, z: 1, cup: 0 },
  asleep: { cx: 160, cy: 150, z: 1 },
  road: { cx: 240, cy: 140, z: 0.9, go: 0, line: 0, chase: 0, down: 0, open: 0, sx: 520, bend: 0, cup: 0, tear: 0, back: 0, up: 0 },
  door: { cx: 200, cy: 150, z: 1.1, night: 0, ben: 0, two: 0, count: 0, sag: 0 },
  hall: { cx: 200, cy: 150, z: 0.95, lone: 0, bow: 1, jr: 0, jx: 118, jf: 1, talk: 0, guard: 0, offer: 0, up: 0, grip: 0, lean: 0, nod: 0 },
  robe: { cx: 200, cy: 160, z: 1.2 },
  sold: { cx: 120, cy: 150, z: 0.9, go: 0 },
};
/** 和 people.js 的 chain 一样，只是离开一个布景再回来时，人还在上次的地方（犹大站起来以后就一直站着） */
const follow = (rows) => { const last = {}; return rows.map(([at, set, dur, q]) => { const p = { ...(last[set] ?? START[set]), ...q }; last[set] = p; return { at, set, dur, p }; }); };
export const BEATS = follow([
  ['客人都睡下了', 'night', 7, { cx: 292, cy: 150, z: 1.35 }],
  ['把这些人的袋子装满粮食', 'night', 6, { cx: 306, cy: 148, z: 1.9, talk: 1 }],
  ['银子又要悄悄退回去', 'store', 7, { cx: 130, cy: 178, z: 1.5 }],
  ['然后他拿起杯子，递过去', 'night', 7, { cx: 284, cy: 160, z: 2.9, talk: 0, cup: 1 }],
  ['最小的那个，是便雅悯', 'asleep', 8, { cx: 236, cy: 192, z: 1.55 }],
  ['仓房里点着一盏灯', 'store', 9, { cx: 262, cy: 174, z: 2, cup: 1 }],
  ['早晨天一亮，十一个人', 'road', 7, { cx: 210, cy: 136, z: 0.8, go: 0.5 }],
  ['犹大走在便雅悯旁边', 'road', 7, { cx: 420, cy: 156, z: 1.75, go: 1 }],
  ['他在父亲面前为这个弟弟作了保', 'door', 7, { cx: 190, cy: 158, z: 1.5 }],
  ['约瑟在城里对管家说', 'hall', 6, { cx: 296, cy: 150, z: 1.6, lone: 1, talk: 1 }],
  ['路上起了尘土', 'road', 7, { cx: 520, cy: 142, z: 1, go: 1, chase: 1 }],
  ['有一只杯子不见了', 'road', 6, { cx: 484, cy: 156, z: 2, up: 0 }],
  ['你的仆人们绝不会做这样的事', 'road', 6, { cx: 360, cy: 148, z: 1.25, up: 1 }],
  ['他们一点也不怕', 'road', 5, { cx: 426, cy: 154, z: 2.2 }],
  ['用不着那么多人', 'road', 6, { cx: 512, cy: 152, z: 1.8, up: 0 }],
  ['十一只袋子赶紧卸到地上', 'road', 7, { cx: 236, cy: 150, z: 0.86, line: 1, down: 1, open: 1, sx: -20 }],
  ['管家从老大搜起', 'road', 7, { cx: 58, cy: 182, z: 1.6, sx: 74, bend: 1 }],
  ['只剩最后一只了', 'road', 8, { cx: 372, cy: 176, z: 1.45, sx: 420 }],
  ['管家的手伸进便雅悯的袋子', 'road', 8, { cx: 452, cy: 158, z: 2.1, sx: 478, bend: 0, cup: 1 }],
  ['便雅悯站在那里，一句话', 'road', 5, { cx: 438, cy: 156, z: 3 }],
  ['嘶的一声，有人撕开了', 'road', 7, { cx: 250, cy: 150, z: 1.3, tear: 1 }],
  ['没有一个人走', 'road', 8, { cx: 170, cy: 136, z: 0.8, tear: 1, back: 1, down: 0, open: 0, cup: 0, sx: 520 }],
  ['约瑟还在家里', 'hall', 7, { cx: 140, cy: 150, z: 0.95, lone: 0, talk: 0, bow: 1 }],
  ['你们做的这是什么事', 'hall', 6, { cx: 300, cy: 146, z: 1.9, talk: 1, lean: 0.12 }],
  ['我们还能对我主说什么呢', 'hall', 6, { cx: 134, cy: 176, z: 1.9, jr: 1, talk: 0, up: 1, lean: 0 }],
  ['上帝已经查出了你仆人们的罪过', 'hall', 6, { cx: 126, cy: 188, z: 3, up: 0.3 }],
  ['他们瞒了父亲二十多年', 'robe', 8, { cx: 232, cy: 176, z: 1.7 }],
  ['他们全都留下作奴仆', 'hall', 6, { cx: 60, cy: 168, z: 1.15, up: 0 }],
  ['我绝不会这样做', 'hall', 7, { cx: 318, cy: 142, z: 2.2, talk: 1 }],
  ['犹大想起站在帐篷门口的那个老人', 'door', 7, { cx: 130, cy: 156, z: 1.9 }],
  ['两个兵走过来', 'hall', 6, { cx: 176, cy: 158, z: 1.6, guard: 1, talk: 0 }],
  ['犹大站了起来', 'hall', 8, { cx: 220, cy: 146, z: 1.15, jr: 2, jx: 250 }],
  ['求你让仆人说一句话给我主听', 'hall', 7, { cx: 292, cy: 150, z: 1.9, up: 1 }],
  ['第一次见面，是这位大官先问', 'hall', 6, { cx: 262, cy: 144, z: 2.7, up: 0.4 }],
  ['他母亲生的只剩下他一个', 'door', 7, { cx: 176, cy: 172, z: 1.7, ben: 1 }],
  ['那个死了的哥哥，就坐在', 'hall', 6, { cx: 322, cy: 148, z: 2.9, up: 0 }],
  ['他一离开，父亲就会死', 'hall', 6, { cx: 226, cy: 144, z: 1.05, up: 0.6 }],
  ['那天父亲说的话，犹大都记得', 'door', 7, { cx: 180, cy: 172, z: 1.5, ben: 0, two: 1 }],
  ['他一定是被撕碎了', 'robe', 7, { cx: 268, cy: 188, z: 2.5 }],
  ['约瑟坐着，一动不动', 'hall', 6, { cx: 306, cy: 152, z: 2.1, up: 0, nod: 0.2 }],
  ['后来父亲说', 'door', 8, { cx: 170, cy: 150, z: 1.2, night: 1, two: 0, sag: 1 }],
  ['犹大回头看了一眼便雅悯', 'hall', 6, { cx: 216, cy: 150, z: 1.6, jf: -1, nod: 0.1 }],
  ['一个一个地数走回来的人', 'door', 8, { cx: 220, cy: 144, z: 0.95, night: 0, sag: 0, count: 1 }],
  ['仆人在父亲面前为这孩子作了保', 'hall', 5, { cx: 262, cy: 146, z: 2.4, jf: 1, up: 0.8 }],
  ['当年说把弟弟卖掉的，是他', 'sold', 7, { cx: 82, cy: 156, z: 1.7, go: 0.4 }],
  ['现在求你让仆人留下', 'hall', 7, { cx: 280, cy: 150, z: 1.5, up: 1 }],
  ['他把两只手并在一起', 'hall', 6, { cx: 298, cy: 174, z: 3.2, up: 0, offer: 1, lean: 0 }],
  ['孩子不和我在一起，我怎么能', 'hall', 7, { cx: 232, cy: 146, z: 1.35 }],
  ['他说完了。大厅里没有', 'hall', 6, { cx: 200, cy: 124, z: 0.68, offer: 0.5 }],
  ['站在两旁的埃及人等着', 'hall', 8, { cx: 312, cy: 170, z: 3.4, grip: 1, nod: 0.25 }],
]);

/** 离开一会儿又回到同一个布景：人和东西接着上次的样子演，不从头来；FLAG 是有或没有的，直接换 */
const FLAG = new Set(['night', 'ben', 'two', 'count', 'face', 'jf', 'lone']);
const keep = (o) => {
  const { B, s, p } = o, i = BEATS.indexOf(B); if (i < 1) return o; const q = { ...p }; for (const k of FLAG) if (k in q) q[k] = B.p[k];
  if (BEATS[i - 1].set !== B.set) { let j = i - 1; while (j >= 0 && BEATS[j].set !== B.set) j--; if (j >= 0) for (const k of Object.keys(q)) if (!FLAG.has(k) && !['cx', 'cy', 'z'].includes(k)) q[k] = lerp(BEATS[j].p[k], B.p[k], ramp(s, 0, Math.min(B.dur, 3.2))); }
  return { ...o, p: q };
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, ridge, flat, sky, tent, bush, rock, camel, donkey, dust } = S;
  const dim = E.dim, br = (now, i = 0) => Math.sin(now * 1.2 + i * 1.7) * 0.5;
  /** 父亲给约瑟的彩衣，摊在手上，下摆破了 */
  const coat = (x, y, k) => put(x, y, k, () => { const q = [[-20, 0], [20, -2], [24, 18], [19, 40], [12, 32], [6, 44], [-2, 34], [-9, 45], [-15, 33], [-23, 41], [-25, 18]]; g.save(); g.beginPath(); q.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.clip(); put(0, 51, 1, () => box(-30, -56, 60, 56, coatCloth(g, 1))); poly([[3, 14], [9, 20], [5, 27], [10, 36], [2, 29], [-1, 21]], '#2a1c22'); g.restore(); limb([[-20, 0], [20, -2]], '#f4dca0', 3); });
  const SETS = {
    /** 夜里的大厅，只有约瑟和管家 */
    night({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { night: 1 }); const c = p.cup, tk = p.talk;
      lens(v, 1, () => {
        for (const x of [160, 404]) { limb([[x, 228], [x, 150]], '#8a5a34', 3); limb([[x - 9, 228], [x + 9, 228]], '#8a5a34', 3); oil(x, 150, 1, now); }
        box(276, 204, 30, 5, '#a8703f', 2); for (const x of [279, 299]) box(x, 208, 4, 16, '#7a4a2c');
        person('steward', lerp(232, 246, c), 240, { face: 1, lean: 0.08 + 0.1 * c, nod: 0.14, breath: br(now, 3), h1: c > 0.02 ? [lerp(10, 33, c), lerp(-42, -46, c)] : [12, -44], h2: c > 0.02 ? [lerp(6, 28, c), lerp(-42, -42, c)] : null });
        const hx = lerp(lerp(24, 30, tk), 37, c), hy = lerp(lerp(-40, -60, tk) + Math.sin(now * 1.7) * 2 * tk, -44, c); E.lord(HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.06 + 0.12 * c, nod: 0.06, breath: br(now), h1: [hx, hy] });
        if (c > 0.05) { E.cup(HALL.seat - hx - 1, HALL.dais + hy + 8, 0.9); oval(HALL.seat - hx + 5, HALL.dais + hy + 1, 4.6, 4, FOLK.josephlord.skin); } else E.cup(290, 204, 0.85);
      });
      dim(0.26, '20,16,50'); lens(v, 1, () => { for (const x of [160, 404]) glow(x, 144, 130, 0.36, '255,196,110'); });
    },
    /** 仓房：一排袋子，管家把银杯按进最后一只 */
    store({ s, now, p, B }) {
      const v = cam(p, now); wash(['#2c2338', '#4a3a48', '#6a5048']);
      lens(v, 1, () => {
        for (let r = 0; r < 9; r++) for (let n = -14; n < 26; n++) box(n * 58 + (r % 2) * 29, -60 + r * 32, 54, 28, 'rgba(230,190,140,.05)', 3); box(-1500, 226, 3400, 600, '#6d5240'); box(-1500, 40, 3400, 14, '#3a2a30');
        poly([[-420, 230], [-330, 130], [-200, 110], [-90, 150], [-20, 230]], '#c4953f'); poly([[-400, 230], [-320, 142], [-210, 122], [-110, 160], [-50, 230]], '#e2b95c');
        limb([[214, 54], [214, 98]], '#c9a86c', 2); oil(214, 106, 1.3, now); glow(214, 120, 230, 0.35, '255,190,110');
        const pushing = B.p.cup > 0.5, t = pushing ? ramp(s, 1.2, 4.6) : 0, tie = pushing ? ramp(s, 5.2, 6.6) : 0;
        for (let n = 0; n < 10; n++) { const x = -96 + n * 33, y = 236 + (n % 2) * 8; E.sack(x, y, 1, { open: 1, c: n % 3 ? '#b8925e' : '#a8845a' }); E.silver(x, y - 38, 0.62); }
        if (pushing) { const cy = lerp(-74, -34, t); person('steward', 252, 246, { face: 1, lean: 0.24, nod: 0.3, breath: br(now), h1: [37, cy - 4], h2: [31, lerp(-52, -42, t)] }); E.silver(300, 212, 0.62); g.save(); g.beginPath(); g.rect(150, 0, 300, 207); g.clip(); E.cup(290, 246 + cy + 14, 0.95); g.restore(); oval(287, 246 + cy - 2, 4.4, 4, EGYPT_FOLK.steward.skin); E.sack(290, 248, 1.12, { open: tie < 0.5 ? 1 : 0 }); if (tie >= 0.5) limb([[289, 241 + cy], [286, 205]], EGYPT_FOLK.steward.skin, 5); }
        else { person('egyptman', 262, 246, { face: -1, lean: 0.34, nod: 0.2, h1: [30, -56], h2: [24, -44] }); E.sack(214, 246, 1.05, { open: 1 }); poly([[238, 186], [222, 178], [216, 190], [230, 200]], '#8a5a3a'); for (let n = 0; n < 14; n++) { const u = (((now * 1.6 + n / 14) % 1) + 1) % 1; oval(218 - u * 3 + Math.sin(n * 2) * 2.4, 188 + u * 18, 1.6, 2.4, '#f3d58a'); } person('steward', 318, 246, { face: -1, breath: br(now), h1: [18, -52] }); }
      });
    },
    /** 十一个人睡着了，便雅悯在最边上 */
    asleep({ now, p }) {
      const v = cam(p, now); wash(['#171a40', '#262a58', '#383868']);
      lens(v, 1, () => { E.frieze(-1500, 1900, 58, 0.9); box(-1500, 210, 3400, 600, '#4f4660'); box(250, 84, 46, 50, '#2f4a86', 2); for (const [x, y] of [[262, 96], [280, 110], [270, 122]]) oval(x, y, 1.2, 1.2, '#f1ecd8'); for (let n = 1; n < 4; n++) limb([[250 + n * 11.5, 84], [250 + n * 11.5, 134]], '#262a58', 3); poly([[250, 134], [296, 134], [340, 262], [200, 262]], 'rgba(190,205,255,.13)');
        const row = [['judah', 196, 222, 1], ['simeon', 60, 222, 2], ['asher', 72, 244, 4], ['reuben', -64, 222, 3], ['naphtali', -60, 246, 5], ['benjamin', 214, 248, 6]];
        for (const [w, x, y, i] of row) { box(x - 8, y + 2, 122, 7, '#8a7a94', 3); oval(x + 4, y - 2, 13, 6, '#c9bcd0'); put(x + 104, y, 1, () => person(w, 0, 0, { breath: Math.sin(now * 0.9 + i) * 0.9, h1: [9, -58], h2: [4, -44] }), -Math.PI / 2); const c = ['#5c3650', '#6f2e2c', '#5f704e', '#55632c', '#8a5833', '#6e905a'][i % 6], b = Math.sin(now * 0.9 + i) * 0.9; g.beginPath(); g.moveTo(x + 40, y + 6); g.bezierCurveTo(x + 36, y - 14, x + 50, y - 19 - b, x + 66, y - 17 - b); g.bezierCurveTo(x + 86, y - 15, x + 104, y - 18, x + 110, y + 6); g.closePath(); g.fillStyle = c; g.fill(); limb([[x + 42, y + 5], [x + 109, y + 5]], '#d9c9a0', 1.8); }
      });
      dim(0.2, '14,16,56');
    },
    /** 城外的路：走，被追上，搜袋子，撕衣服，回城 */
    road({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 90, 16], hills: null }); lens(v, 0.12, () => glow(330, 90, 200, 0.4, '255,236,190')); E.skyline(v, now, 198);
      lens(v, 0.8, () => { flat(212, '#d9b782'); });
      lens(v, 1, () => {
        flat(220, '#cfa873'); poly([[-1500, 228], [1900, 228], [1900, 286], [-1500, 286]], '#e2c290');
        // 城墙在左边
        box(-620, 96, 400, 128, '#e6d2a8'); box(-620, 88, 400, 12, '#cfb588'); for (let n = 0; n < 12; n++) box(-618 + n * 34, 76, 20, 14, '#e6d2a8'); box(-300, 60, 96, 168, '#efe0bc'); box(-306, 50, 108, 14, '#c9a86c'); box(-276, 130, 48, 98, '#3a2c44'); box(-290, 74, 76, 16, '#2f7f8a');
        for (const [x, k] of [[-120, 1.2], [610, 1.4], [700, 1]]) S.palm(x, 226, k, now); for (const x of [300, 560]) rock(x, 226, 0.6);
        const walking = (B.p.back > 0.5) || (B.p.chase < 0.5), bk = p.back, dx = p.go * 40 - bk * 90;
        const pos = (i) => { const w = ELEVEN[i]; let x = 20 + i * 40; if (w === 'judah') x = lerp(392, 140, p.line); else if (i > 3 && i < 10) x = lerp(20 + (i - 1) * 40 - 0, x, p.line); if (w === 'benjamin') x = lerp(436, 420, p.line); return x + dx - 40 * p.line; };
        // 驴：走的时候在人前面一点，卸袋子的时候退到人后面
        const herd = () => { for (let i = 1; i < 11; i += 3) donkey(pos(i) - 14, lerp(266, 228, cl(p.down * 2)), 0.86, now + i, { load: p.down < 0.5, go: walking, face: bk > 0.5 ? -1 : 1 }); }; if (p.down > 0.35) herd();
        const sliding = Math.abs(p.line - B.p.line) > 0.03;
        ELEVEN.forEach((w, i) => {
          const x = pos(i), y = 240 + (i % 2) * 4, tr = ramp(p.tear, 0.05 + ((i * 5) % 11) * 0.05, 0.4 + ((i * 5) % 11) * 0.05), up = p.up * (i > 1 ? 1 : 0.4), f = bk > 0.5 ? -1 : 1, bag = p.down > 0.5 && p.down < 0.999;
          person(w, x, y, { face: f, k: w === 'benjamin' ? 0.96 : 1, step: walking || (sliding && i > 2) ? now * 5 + i * 1.7 : null, breath: br(now, i), nod: 0.06 + 0.24 * tr + (w === 'benjamin' ? 0.12 * p.cup : 0), lean: bag ? 0.3 : 0,
            h1: tr > 0.05 ? (bk > 0.5 ? null : [lerp(9, 17, tr), lerp(-44, -66 + Math.sin(now * 3 + i) * 1.5, tr)]) : up > 0.05 ? [lerp(8, w === 'judah' ? 30 : 24, up), lerp(-40, w === 'judah' ? -62 : -54, up)] : bag ? [28, -36] : null, h2: tr > 0.05 && bk < 0.5 ? [lerp(2, -1, tr), lerp(-44, -64, tr)] : null });
          if (tr > 0.05) put(x, y - (walking ? Math.abs(Math.cos(now * 5 + i * 1.7)) * 1.6 : 0), w === 'benjamin' ? 0.96 : 1, () => { poly([[-3, -84], [6, -84], [lerp(3, 7, tr), -66], [3, lerp(-80, -50, tr)], [-1, -64]], MORE[w]?.skin ?? FOLK[w].skin); limb([[-3, -84], [-1, -64], [3, lerp(-80, -50, tr)], [7, -66], [6, -84]], '#f4e6c4', 1.5); }, 0, f);
        });
        if (p.down <= 0.35) herd();
        if (p.down > 0.03) ELEVEN.forEach((w, i) => { const t = ramp(p.down, i * 0.04, 0.5 + i * 0.045), x = pos(i) + 20; if (t > 0.02) { E.sack(x, lerp(214, 262, t) + (i % 2) * 3, 0.95, { open: p.open > 0.6 ? 1 : 0, c: i % 3 ? '#b8925e' : '#a8845a' }); } });
        // 管家和两个兵追上来
        if (p.chase > 0.01 && bk < 0.5) {
          const ch = p.chase, run = ch < 0.98, X0 = lerp(760, B.p.sx > 500 && p.down < 0.05 ? 520 : p.sx, ch), mv = run || Math.abs(p.sx - B.p.sx) > 4, bd = p.bend, cu = p.cup;
          if (run) dust(236, now * 6, 0.3); for (const d of [58, 88]) { const gx = lerp(820, 520 + d, ch); person('guard', gx, 238 + (d - 58) * 0.2, { face: -1, step: run ? now * 9 + d : null, lean: run ? 0.2 : 0, h1: [18, -56] }); limb([[gx - 18, 240], [gx - 18, 112]], '#8a5a34', 3); poly([[gx - 22, 114], [gx - 18, 98], [gx - 14, 114]], '#d9a24a'); }
          const sy = lerp(244, 268, ramp(p.down, 0.3, 1)), srch = bd > 0.05 ? Math.sin(now * 5) * 4 : 0;
          person('steward', X0, sy, { face: -1, step: mv ? now * (run ? 9 : 6) : null, lean: 0.08 + 0.5 * bd + (run ? 0.14 : 0), nod: 0.12 * bd, breath: br(now, 6), h1: cu > 0.02 ? [lerp(34, 26, cu), lerp(-34, -86, cu)] : bd > 0.05 ? [lerp(24, 38, bd), lerp(-52, -38 + srch, bd)] : [30, -60], h2: bd > 0.05 ? [30, -34 - srch * 0.5] : null });
          if (cu > 0.3) { const hx = X0 - lerp(34, 26, cu), hy = sy + lerp(-34, -86, cu); E.cup(hx, hy + 1, 0.95); glow(hx, hy - 10, 30, 0.5 * cu * (0.8 + 0.2 * Math.sin(now * 3)), '255,250,230'); const q = 9 + 3 * Math.sin(now * 3); limb([[hx + 5 - q, hy - 17], [hx + 5 + q, hy - 17]], 'rgba(255,255,255,.9)', 1.3); limb([[hx + 5, hy - 17 - q], [hx + 5, hy - 17 + q]], 'rgba(255,255,255,.9)', 1.3); }
        } });
    },
    /** 父亲在帐篷门口。ben 便雅悯靠着他坐；two 从前两个儿子都在；count 数走回来的人；night 只剩他一个 */
    door({ now, p, s }) {
      const v = cam(p, now), n = p.night, Y = (x) => 232 + Math.max(0, x - 150) * 0.11; sky(n > 0.5 ? 'night' : p.two > 0.5 ? 'day' : 'dusk', v, now, { sun: n > 0.5 ? null : [330, p.two > 0.5 ? 50 : 150, 16], hills: n > 0.5 ? ['#2c2f5c', '#24264c'] : p.two > 0.5 ? ['#9db59a', '#8aa57e'] : ['#8a5a6e', '#73495e'], y: 200 });
      lens(v, 1, () => {
        poly([[-1500, 222], [150, 222], [1900, 404], [1900, 1300], [-1500, 1300]], n > 0.5 ? '#4a4560' : p.two > 0.5 ? '#a5ad6e' : '#a8825e'); poly([[120, 238], [1900, 420], [1900, 450], [90, 256]], n > 0.5 ? '#5a5470' : '#cba67a'); for (const [x, k] of [[-120, 1], [420, 0.9]]) bush(x, Y(x) + 2, k, n > 0.5 ? '#38405a' : '#7f7a50');
        tent(70, 238, 1.75, n > 0.5 ? 0.25 : 0);
        if (p.ben > 0.5 || p.two > 0.5) { const two = p.two > 0.5; box(148, 214, 40, 24, '#8a6a52', 5);
          person('jacobold', 166, 240, { face: 1, sit: 1, seat: 26, lean: 0.12, nod: 0.24, breath: br(now), h1: two ? [32, -52] : [28, -40], h2: two ? [24, -34] : [22, -30] });
          if (two) { person('josephp', 212, 242, { face: -1, k: 0.86, h1: [22, -48], breath: br(now, 1) }); person('child', 240, 244, { face: -1, k: 0.54, h1: [24, -62 + Math.sin(now * 2.2) * 3], nod: -0.15, breath: br(now, 2) }); S.sheep(320, 252, 0.9, now, '#f2ead9', -1, 1); }
          else person('benjamin', 204, 246, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.05, breath: br(now, 1), h1: [22, -26] });
        } else person('jacobold', 140, 242, { face: 1, lean: 0.05 + p.sag * 0.24, nod: p.sag * 0.42, breath: br(now), h1: p.sag > 0.3 ? [17, -40] : [18, p.count > 0.5 ? -88 : -84], h2: p.sag > 0.3 ? [13, -40] : null }); if (p.sag > 0.3) limb([[157, 200], [159, 246]], '#8a5a34', 3);
        if (p.count > 0.5) { const t = ramp(s, 0, 6), W = ELEVEN.filter((w) => w !== 'benjamin'); W.reverse().forEach((w, i) => { const j = W.length - 1 - i, x = 560 - t * 330 + j * 34; person(w, x, Y(x) + 12, { face: -1, k: 0.8, nod: 0.26, step: t < 0.99 ? now * 4.6 + i * 1.6 : null, breath: br(now, i) }); }); }
        if (n < 0.5 && !(p.ben > 0.5) && !(p.two > 0.5)) dust(246, now, 0.1);
      });
      if (n > 0.5) dim(0.18);
    },
    /** 约瑟的大厅。lone 1 只有他和管家；jr 犹大：0 伏着 1 跪直 2 站着 */
    hall({ s, now, p, B }) {
      const v = cam(p, now); E.hall(v, now);
      lens(v, 1, () => {
        const watch = [['scribe', 420, 0], ['interp', 444, 1], ['guard', 472, 2]];
        for (const [w, x, i] of watch) person(w, x, 230 + i * 3, { face: -1, breath: br(now, i + 20), h1: i === 1 ? [14, -44] : null, h2: i === 1 ? [10, -42] : null }); for (const [w, x] of [['guard', -70], ['egyptman', -100]]) if (p.lone < 0.5) person(w, x, 228, { face: 1, k: 0.98, breath: br(now, x) });
        if (p.lone > 0.5) { const go = ramp(s, 3, 6), sx = lerp(262, 130, go); person('steward', sx, 240, { face: go > 0.02 ? -1 : 1, step: go > 0.02 && go < 0.98 ? now * 7 : null, nod: 0.14, lean: 0.08, breath: br(now, 3), h1: go > 0.02 ? null : [14, -44] }); }
        else {
          const row = ELEVEN.filter((w) => w !== 'judah' && w !== 'benjamin');
          row.forEach((w, i) => E.bowing(w, 78 - i * 25, 237 + (i % 2 ? 0 : 12), 1, { face: 1, breath: br(now, i) }));
          // 便雅悯：伏着，后来跪直，两边站着兵
          const gd = p.guard; if (gd > 0.02) for (const [d, i] of [[-26, 0], [30, 1]]) { const gx = lerp(-40 + d, 168 + d, gd); person('guard', gx, 234, { face: i ? -1 : 1, step: gd < 0.97 ? now * 7 + i : null, h1: i ? [-14, -58] : [-12, -58], breath: br(now, i + 9) }); const px = gx + (i ? 14 : -12); limb([[px, 234], [px, 112]], '#8a5a34', 3); poly([[px - 4, 114], [px, 98], [px + 4, 114]], '#d9a24a'); }
          const kb = gd, W = 'benjamin'; if (kb < 0.03) E.bowing(W, 160, 248, 1, { face: 1, k: 0.96 }); else person(W, 168, 248, { face: 1, k: 0.96, sit: 1, seat: 15, legs: 'cross', lean: lerp(1.3, 0.06, kb), nod: lerp(0.4, 0.2, kb), h1: [lerp(44, 15, kb), lerp(-4, -26, kb)], breath: br(now, 9) });
          // 犹大
          const jr = p.jr, of = p.offer, up = p.up, tk = up * Math.sin(now * 1.8) * 2, mv = Math.abs(p.jx - B.p.jx) > 3;
          if (jr < 0.03) E.bowing('judah', p.jx, 246, 1, { face: 1 });
          else if (jr <= 1.02) person('judah', p.jx, 246, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: lerp(1.3, 0.04, cl(jr)), nod: lerp(0.4, -0.1, cl(jr)), breath: br(now, 4), h1: jr < 0.9 ? [lerp(44, 16, jr), lerp(-4, -26, jr)] : [lerp(16, 32, up), lerp(-26, -44 + tk, up)], h2: jr < 0.9 ? null : [lerp(12, 24, up), lerp(-26, -40 - tk, up)] });
          else { const st = cl(jr - 1); person('judah', p.jx, 246, { face: B.p.jf < 0 ? -1 : 1, sit: 1 - st, seat: lerp(15, 40, st), step: mv && st > 0.3 ? now * 6 : null, lean: 0.04 + 0.05 * of, nod: 0.02 + of * 0.1, breath: br(now, 4), h1: of > 0.02 ? [lerp(8, 34, of), lerp(-40, -60, of)] : up > 0.02 ? [lerp(8, 30, up), lerp(-40, -60 + tk, up)] : null, h2: of > 0.02 ? [lerp(4, 30, of), lerp(-40, -56, of)] : null }); if (of > 0.6) { const hx = p.jx + 35, hy = 246 - 59; oval(hx, hy, 5.4, 4, FOLK.judah.skin, -0.2); oval(hx - 1, hy + 4, 5.4, 4, '#8f5c3c', -0.2); } }
        }
        // 约瑟
        const tk = p.talk, gp = p.grip; E.lord(HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.04 + p.lean, nod: p.nod, breath: br(now) + gp * Math.sin(now * 5) * 0.35, h1: gp > 0.02 ? [lerp(17, 15, gp), lerp(-38, -47, gp)] : [lerp(17, 32, tk), lerp(-38, -62 + Math.sin(now * 1.7) * 2 * tk, tk)] });
        if (gp > 0.5) { const hx = HALL.seat - 15, hy = HALL.dais - 46; limb([[hx - 6, hy + 4], [hx + 25, hy + 2]], '#8a5a3a', 5); limb([[hx - 5, hy + 5], [hx - 5, hy + 20]], '#6d4530', 4); oval(hx, hy + 1, 5, 4.2, FOLK.josephlord.skin); for (const u of [-3.6, -0.6, 2.4]) limb([[hx + u, hy], [hx + u - 0.6, hy + 7]], '#9a653f', 2.6); }
      });
    },
    /** 二十多年前，父亲认出那件彩衣；儿子们站在旁边，谁也不说 */
    robe({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6d4a6c', '#573a5a'], y: 200 });
      lens(v, 1, () => { flat(218, '#8a6a58'); tent(400, 232, 1.4, 0.3); for (const [x, k] of [[-120, 1], [20, 0.7]]) bush(x, 226, k, '#4f5a4c');
        ['naphtali', 'levi', 'simeon', 'reuben'].forEach((w, i) => person(w, 30 + i * 32, 238 + (i % 2) * 6, { face: 1, nod: 0.3, breath: br(now, i) })); person('judah', 176, 246, { face: -1, nod: 0.34, breath: br(now, 5), h1: [12, -46], h2: [8, -44] });
        const sh = Math.sin(now * 2.4) * 0.8; person('jacobold', 258, 246, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: 0.3, nod: 0.5, breath: sh, h1: [36, -40 + sh], h2: [20, -38 + sh] }); coat(287, 207 + sh, 0.86); for (const [x, y] of [[272, 207], [300, 206]]) oval(x, y + sh, 4.4, 4, FOLK.jacobold.skin); });
      dim(0.16);
    },
    /** 二十多年前：商队带走约瑟，犹大手里接过银子 */
    sold({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#8a5a6e', '#73495e'], y: 200 });
      lens(v, 1, () => { flat(216, '#b98a62'); for (const [x, k] of [[-90, 1], [20, 0.7], [440, 0.9]]) rock(x, 226, k); const t = p.go * 40;
        // 坑：空了
        oval(-10, 252, 34, 8, '#8a6446'); oval(-10, 252, 27, 5.6, '#2c1c22');
        ['reuben', 'simeon', 'levi'].forEach((w, i) => w !== 'reuben' && person(w, -58 - i * 6 + (i - 1) * 32, 236, { face: 1, nod: 0.1, breath: br(now, i) })); person('naphtali', 34, 232, { face: 1, k: 0.96, breath: br(now, 3) });
        person('judah', 66, 240, { face: 1, h1: [30, -48], h2: [16, -44], breath: br(now) }); E.silver(98, 194, 0.95);
        person('man2', 128, 240, { face: -1, h1: [27, -50] });
        const w = now * 4.2; camel(262 + t, 236, 1, now, { load: 1, go: 1 }); camel(364 + t, 232, 0.95, now + 1, { load: 1, go: 1, c: '#b98a56', d: '#977045' });
        person('josephp', 196 + t, 240, { k: 0.88, face: 1, step: w, nod: 0.3, h1: [24, -46], h2: [22, -44] }); limb([[196 + t + 22, 198], [228 + t, 200], [240 + t, 190]], '#e8d2a0', 2); dust(238, now, 0.14); });
      dim(0.12);
    },
  };
  return Object.fromEntries(Object.entries(SETS).map(([k, f]) => [k, (o) => f(keep(o))]));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
