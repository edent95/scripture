// 《使徒行传》第 21 章，「讲成故事」：人人都劝他别去耶路撒冷，他还是去了；一条腰带说中的事成了真，他却在营房门口转过身来要求说话。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, BARRACKS_FOLK, STREET, actsStage, barracks, fortress, handAt, headAt, landing, onStair, roomSet } from './acts-stage.js';
import { RN, chain } from './people.js';

const W3 = (n, m) => ((n % m) + m) % m;
const C = { cx: 200, cy: 146, z: 1 };
const START = {
  sail: { ...C, x: 236, coast: 1, isle: 0 }, deck: { ...C, turn: 0 }, tyre: { ...C, px: 60, warn: 0, pack: 0 }, beach: { ...C, x: 60, kneel: 0, gone: 0 },
  philip: { ...C, ax: -40, belt: 0, sit: 0, up: 0, beg: 0, still: 0, back: 0 }, bound: { ...C, chain: 0 }, bound2: { ...C, chain: 1 }, hills: { ...C, x: -40 }, night: { ...C, x: 60 },
  james: { ...C, px: 60, tell: 0, praise: 0, worry: 0 }, jamesB: { ...C, px: 128, tell: 0, praise: 0, worry: 1 }, rumor: { ...C, pass: 0 }, coins: { ...C, drop: 0 },
  court: { ...C, px: -30, day: 0, ax: 440, point: 0, grab: 0 }, courtB: { ...C, px: 150, day: 1, ax: 252, point: 1, grab: 1 }, walk: { ...C, x: 60 }, run: { ...C, on: 0 },
  drag: { ...C, x: 220, shut: 0 }, ring: { ...C, stop: 0, tx: 420, lock: 0, ask: 0 }, ringB: { ...C, stop: 1, tx: 272, lock: 1, ask: 0 },
  fort: { ...C, run: 0, up: 0.8 }, lift: { ...C, x: 150, up: 1 }, land: { ...C, face: 1, talk: 0, hand: 0, up: 1, hush: 0 }, egypt: { ...C, x: 0 }, landB: { ...C, face: 1, talk: 1, hand: 0, up: 1, hush: 0 },
};
export const BEATS = chain(START, [
  ['船帆升起来了', 'sail', 7, { x: 150, coast: 0.75, cx: 210, z: 1.05 }],
  ['他要去耶路撒冷', 'deck', 7, { cx: 178, cy: 172, z: 1.55 }],
  ['我们从一个岛到下一个岛', 'sail', 8, { x: 200, coast: 0, isle: 1, z: 0.85 }],
  ['我们上岸去找', 'tyre', 7, { px: 150, cx: 190, cy: 160, z: 1.2 }],
  ['这话是他们', 'tyre', 6, { px: 150, warn: 1, cx: 214, cy: 164, z: 1.75 }],
  ['第七天，保罗还是', 'tyre', 5, { px: 176, warn: 0, pack: 1, cx: 176, cy: 182, z: 2.1 }],
  ['大家在沙子上跪下来祷告', 'beach', 8, { x: 200, kneel: 1, cx: 200, cy: 170, z: 1.15 }],
  ['沙子上留下一片膝盖的印子', 'beach', 7, { gone: 1, cx: 190, cy: 176, z: 1.4 }],
  ['船到该撒利亚', 'philip', 7, { cx: 214, cy: 156, z: 1.05 }],
  ['门口来了一个从犹太来的人', 'philip', 6, { ax: 20, cx: 90, cy: 160, z: 1.35 }],
  ['把保罗腰上的带子解了下来', 'philip', 6, { ax: 124, belt: 1, cx: 146, cy: 172, z: 2 }],
  ['先捆自己的脚', 'philip', 6, { sit: 1, cx: 150, cy: 178, z: 1.55 }],
  ['他举起捆住的两只手', 'philip', 7, { up: 1, cx: 130, cy: 184, z: 2.4 }],
  ['那条腰带大家都认得', 'bound', 5, { z: 1.12 }],
  ['屋里一下子全是声音', 'philip', 7, { beg: 1, back: 1, cx: 196, cy: 158, z: 1.25 }],
  ['保罗的眼睛也红了', 'philip', 6, { beg: 0.7, cx: 178, cy: 150, z: 2.3 }],
  ['就是死在耶路撒冷也准备好了', 'philip', 6, { beg: 0.4, cx: 176, cy: 164, z: 1.6 }],
  ['我们又劝了一阵', 'philip', 6, { beg: 0, still: 1, cx: 206, cy: 152, z: 1 }],
  ['我们往山上走', 'hills', 7, { x: 150, cx: 200, cy: 146, z: 1 }],
  ['这一晚，我们住在一个老门徒', 'night', 7, { x: 210, cx: 250, cy: 164, z: 1.25 }],
  ['保罗同我们去见雅各', 'james', 6, { px: 128, cx: 204, cy: 158, z: 1.05 }],
  ['保罗从头讲起', 'james', 7, { tell: 1, cx: 150, cy: 160, z: 1.75 }],
  ['他们听着，连声赞美上帝', 'james', 6, { tell: 0, praise: 1, cx: 262, cy: 164, z: 1.35 }],
  ['犹太人当中信了的有好几万', 'james', 6, { praise: 0, worry: 1, cx: 236, cy: 168, z: 2 }],
  ['这些人听到了传言', 'rumor', 8, { pass: 1, cx: 150, cy: 160, z: 1.15 }],
  ['他们一定会听说你来了', 'jamesB', 5, { cx: 186, cy: 162, z: 1.55 }],
  ['长老们已经想好了一个办法', 'jamesB', 6, { cx: 520, cy: 164, z: 1.35 }],
  ['替他们出费用', 'jamesB', 6, { cx: 330, cy: 156, z: 0.86 }],
  ['他把钱袋解下来', 'coins', 7, { drop: 1, z: 1.12 }],
  ['他带着四个人进了圣殿', 'court', 7, { px: 150, cx: 170, cy: 158, z: 1.1 }],
  ['头几天平平安安地过去了', 'court', 7, { day: 1, cx: 210, cy: 128, z: 0.8 }],
  ['院子里有个人站住了', 'court', 6, { ax: 268, cx: 246, cy: 160, z: 1.6 }],
  ['以色列人哪，来帮忙', 'court', 6, { point: 1, grab: 1, cx: 196, cy: 160, z: 1.35 }],
  ['他还把希腊人带进圣殿', 'court', 5, { cx: 262, cy: 146, z: 2.2 }],
  ['其实没有这回事', 'walk', 7, { x: 170, cx: 176, cy: 164, z: 1.25 }],
  ['可是喊声已经传出去了', 'run', 7, { on: 1, cx: 176, cy: 150, z: 1.15 }],
  ['保罗被人拖着', 'drag', 7, { x: 150, cx: 176, cy: 156, z: 1.2 }],
  ['身后的殿门就关上了', 'drag', 6, { x: 140, shut: 1, cx: 214, cy: 126, z: 1.1 }],
  ['圣殿旁边有一座高高的营房', 'fort', 6, { cx: 330, cy: 60, z: 0.8 }],
  ['带着兵从台阶上跑下来', 'fort', 6, { run: 1, cx: 236, cy: 150, z: 1.15 }],
  ['举着的拳头才放下来', 'ring', 6, { stop: 1, tx: 272, cx: 214, cy: 160, z: 1.2 }],
  ['叫人拿铁链来', 'ring', 6, { lock: 1, cx: 226, cy: 176, z: 1.8 }],
  ['亚迦布捆着双手坐在地上', 'bound2', 6, { z: 1.12 }],
  ['他是什么人？做了什么事', 'ringB', 6, { ask: 1, cx: 176, cy: 150, z: 1.05 }],
  ['兵索性把保罗抬了起来', 'lift', 7, { x: 232, cx: 232, cy: 110, z: 1.5 }],
  ['下面一直在喊', 'lift', 6, { x: 262, cx: 180, cy: 146, z: 0.95 }],
  ['营房的门就在眼前了', 'land', 5, { cx: 352, cy: 112, z: 1.4 }],
  ['保罗偏在这时候开口', 'land', 6, { talk: 1, cx: 326, cy: 112, z: 2 }],
  ['他还以为抓到的是一个埃及人', 'egypt', 7, { x: 1, z: 1 }],
  ['是基利家的大数人', 'landB', 6, { cx: 318, cy: 104, z: 2.2 }],
  ['他的衣服撕破了', 'landB', 6, { cx: 312, cy: 122, z: 2.6 }],
  ['千夫长想了一会儿', 'landB', 6, { talk: 0, cx: 300, cy: 128, z: 1.2 }],
  ['保罗在台阶上转过身', 'landB', 6, { face: -1, cx: 226, cy: 148, z: 0.95 }],
  ['他举起一只手', 'landB', 6, { hand: 1, cx: 292, cy: 104, z: 2 }],
  ['喊声一点一点低下去', 'landB', 8, { up: 0, hush: 1, cx: 216, cy: 146, z: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...BARRACKS_FOLK }), A = actsStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, sky } = S, { go, roman, kneel, mob, veil, fist } = barracks(S, A, K), fort = fortress(S, A, g), room = roomSet(S, A), landSet = landing(S, A, K, fort);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, belt = '#e9dcc0';
  /** 长头发披在背后 */
  const longhair = (x, y, o, c) => { const [hx, hy] = headAt(x, y, o), f = o.face ?? 1, k = o.k ?? 1; poly([[hx - f * 11 * k, hy - 4 * k], [hx - f * 2 * k, hy - 6 * k], [hx - f * 5 * k, hy + 40 * k], [hx - f * 17 * k, hy + 38 * k]], c); };
  const vows = (x, y, dx, now, o = {}) => ['vow1', 'vow2', 'vow3', 'vow4'].forEach((w, i) => { const q = { ...o, k: 0.97 + (i % 2) * 0.04, breath: br(now, i) }; longhair(x + i * dx, y + (i % 2) * 5, q, BARRACKS_FOLK[w].hair); person(w, x + i * dx, y + (i % 2) * 5, q); longhair(x + i * dx - (q.face ?? 1) * 1, y + (i % 2) * 5, q, BARRACKS_FOLK[w].hair); });
  const sailSet = ({ now, p }) => {
    const v = cam(p, now); A.voyage(v, now, { coast: p.coast });
    if (p.coast > 0.05) { lens(v, 0.4, () => { g.globalAlpha = cl(p.coast); A.crowd(268, 356, 176, 15, now, { k: 0.72, arms: 0.7, spread: 6, face: -1, seed: 12 }); g.globalAlpha = 1; }); }
    if (p.isle > 0.02) lens(v, 0.5, () => { const x = lerp(520, -110, p.isle); for (const [u, k, c, d] of [[0, 1, '#9aa07a', '#7d845f'], [500, 1.5, '#a89a78', '#8a7c5c']]) { poly([[x + u - 80 * k, 214], [x + u - 46 * k, 186], [x + u - 10 * k, 160 - 14 * k], [x + u + 30 * k, 176], [x + u + 90 * k, 214]], c); poly([[x + u + 4 * k, 214], [x + u - 10 * k, 160 - 14 * k], [x + u + 30 * k, 176], [x + u + 90 * k, 214]], d); for (let n = 0; n < 6; n++) box(x + u - 46 * k + n * 13, 198 - (n % 3) * 4, 9, 9, '#efe2c4'); } box(-1600, 212, 3600, 14, '#4189a6'); });
    lens(v, 1, () => { const y = 208 + Math.sin(now * 1.1) * 2; A.bigship(p.x, y, 0.72, { now, rot: Math.sin(now * 0.8) * 0.012, deck: () => { for (const [w, x, f] of [['paulold', -106, p.isle > 0.3 ? 1 : 1], ['luke', -76, 1], ['mate', -58, 1], ['seaman', 52, 1], ['seaman', 86, -1]]) person(w, x, w === 'paulold' ? -30 : 0, { k: 0.52, face: f, breath: br(now, x) }); } }); A.swell(now); });
  };
  const wrists = ({ now, p }) => {
    const v = cam(p, now), iron = p.chain > 0.5; g.fillStyle = iron ? '#cdb48c' : '#a87a52'; g.fillRect(-1700, -1000, 3900, 2600);
    lens(v, 1, () => {
      for (let n = -9; n < 15; n++) limb([[n * 74 - 40, -300], [n * 74 + 20, 700]], iron ? 'rgba(90,60,50,.16)' : 'rgba(70,40,34,.16)', 3); if (iron) for (let n = -2; n < 6; n++) limb([[-1500, n * 78 - 20], [1900, n * 78 - 20]], 'rgba(90,60,50,.16)', 3); glow(200, 130, 250, 0.35, iron ? '255,236,190' : '255,206,140');
      const w = Math.sin(now * 1.4) * 1.6, sk = iron ? '#a26a44' : '#a8714a', sl = iron ? '#8f6a3f' : '#7d8a6a';
      if (iron) { fist(20, 330, 128, 176 + w, sk, sl, 0.94); fist(380, 330, 272, 176 - w, sk, sl, 0.94); const cuff = (x, y, t) => put(x, y, 1, () => { box(-9, -21, 18, 42, '#4e525c', 6); box(-6, -20, 6, 40, '#8b909a', 3); }, t); cuff(110, 202 + w, -0.96); cuff(290, 202 - w, Math.PI + 0.96); const links = (a, b, c, d, s) => { for (let n = 0; n < 12; n++) { const u = (n + 0.5) / 12, x = lerp(a, c, u), y = lerp(b, d, u) + s * 4 * u * (1 - u); g.beginPath(); g.ellipse(x, y, n % 2 ? 11 : 6, 6.4, Math.atan2(d - b + s * 4 * (1 - 2 * u), c - a), 0, 6.283); g.strokeStyle = n % 2 ? '#8b909a' : '#5c606b'; g.lineWidth = 4.4; g.stroke(); } }; links(98, 186 + w, -60, 90, 34); links(302, 186 - w, 460, 90, 34); } else {
        fist(16, 316, 172, 156 + w, sk, sl, 0.96); fist(384, 316, 228, 158 + w, sk, sl, 0.96); for (let n = 0; n < 4; n++) limb([[138 + n * 7, 204 - n * 10 + w], [200, 214 - n * 11 + w], [262 - n * 7, 206 - n * 10 + w]], n % 2 ? '#d8c8a4' : belt, 10); poly([[196, 190 + w], [212, 190 + w], [226, 262 + w * 2], [210, 268 + w * 2]], belt); poly([[190, 192 + w], [202, 190 + w], [184, 252 + w * 2], [172, 246 + w * 2]], '#d8c8a4'); oval(200, 190 + w, 12, 9, '#cdbb94');
      }
    });
  };
  const jamesSet = ({ now, p, B }) => {
    const v = cam(p, now); A.upper(v, now, { time: 'day' });
    lens(v, 1, () => {
      for (let n = 0; n < 3; n++) { box(560 + n * 0, 60, 1, 1, '#a9764f'); }
      vows(462, 236, 42, now, { face: -1 });
      person('jbrother', 268, 240, { sit: 1, seat: 24, face: -1, lean: lerp(-0.02, 0.2, p.worry), h1: p.praise > 0.3 ? [26, -84] : p.worry > 0.3 ? [32, -52 + Math.sin(now * 2) * 2] : null, breath: br(now) }); box(244, 218, 40, 22, '#7a5236', 2);
      ['elder', 'councillor2', 'gamaliel'].forEach((w, i) => { const x = 316 + i * 40; box(x - 18, 220, 36, 20, '#6b452f', 2); person(w, x, 241, { sit: 1, seat: 22, face: -1, lean: 0.05, nod: 0.1, h1: p.praise > 0.3 ? [22 + i * 3, -80 - i * 3] : null, h2: p.praise > 0.3 ? [12, -84] : null, breath: br(now, i) }); });
      person('luke', p.px - 68, 238, { breath: br(now, 5) }); person('mate', p.px - 100, 240, { breath: br(now, 6) });
      const t = p.tell; person('paulold', p.px, 242, { k: 1.03, step: go(p, B, 'px', now), lean: 0.04, h1: t > 0.2 ? [32, lerp(-44, -78, 0.5 + 0.5 * Math.sin(now * 1.7))] : null, h2: t > 0.2 ? [24, lerp(-44, -66, 0.5 + 0.5 * Math.sin(now * 1.7 + 2))] : null, breath: br(now, 2) });
    });
  };
  const courtSet = ({ s, now, p, B }) => {
    const v = cam(p, now), slow = B.at.startsWith('头几天') ? s : 0; A.portico(v, now, { time: 'day' });
    lens(v, 0.45, () => { for (let n = 0; n < 9; n++) { const u = W3(now * 0.09 + n / 9, 1); oval(214 + Math.sin(u * 5 + n) * 10 * u + u * 16, 184 - u * 130, 5 + u * 17, 4 + u * 12, `rgba(240,234,224,${0.4 * (1 - u)})`); } A.crowd(120, 260, 194, 8, now, { k: 0.6, seed: 80, spread: 6 }); });
    lens(v, 1, () => {
      const P = p.px, st = go(p, B, 'px', now), grab = p.grab; if (grab < 0.5) vows(P - 162, 238, 38, now, { step: st }); else vows(P - 176, 236, 34, now, { lean: -0.12, h1: [20, -58] });
      const w = grab * Math.sin(now * 6) * 3;
      if (grab > 0.05) { person('man2', lerp(-60, P - 34, grab), 240, { lean: 0.2, step: grab < 0.95 ? now * 9 : null, h1: [36, -70], h2: [32, -60] }); person('councillor2', lerp(500, P + 62, grab), 238, { face: -1, step: grab < 0.95 ? now * 9 : null, h1: [34, -76], h2: [36, -58] }); }
      person('paulold', P + w, 242, { k: 1.03, step: st, nod: 0.1 * (1 - grab), lean: -0.1 * grab, h1: grab > 0.4 ? [26, -76] : null, h2: grab > 0.4 ? [-18, -70] : null, breath: br(now) });
      if (grab > 0.05) person('asian2', lerp(560, P + 36, grab), 244, { face: -1, lean: 0.18, step: grab < 0.95 ? now * 9 : null, h1: [30, -74], h2: [28, -60] });
      person('asian', p.ax + grab * 26, 246, { k: 1.06, face: -1, step: go(p, B, 'ax', now), lean: 0.1 * p.point, h1: p.point > 0.2 ? [38, -88 + Math.sin(now * 5) * 2] : null, h2: p.point > 0.2 ? [-14, -108] : null });
    }); void slow;
  };
  const ringSet = ({ now, p, B }) => {
    const v = cam(p, now); A.gate(v, now, { open: 0 });
    lens(v, 1, () => {
      const q = p.stop, tx = p.tx, st = go(p, B, 'tx', now), sh = p.ask * Math.sin(now * 5) * 3;
      for (const [w, x, y, f, i] of [['councillor2', -6, 236, 1, 0], ['man2', 34, 240, 1, 1], ['asian', 66, 242, 1, 2], ['asian2', 98, 246, 1, 3]]) { const X = x - q * 26, up = Math.max(1 - q, p.ask); person(w, X, y, { face: f, lean: lerp(0.24, -0.1, q) + p.ask * 0.16, h1: [lerp(16, 24, up), lerp(-44, -104 + Math.sin(now * 6 + i) * 6, up)], h2: p.ask > 0.3 && i % 2 ? [36, -84 + sh] : null }); }
      if (q < 0.98) for (const [w, x, i] of [['man', 246, 4], ['councillor', 286, 5]]) person(w, x + q * 260, 242, { face: q > 0.05 ? 1 : -1, step: q > 0.05 ? now * 9 : null, lean: 0.2, h1: [20, lerp(-100 + Math.sin(now * 6 + i) * 6, -50, q)] });
      const lk = p.lock, up = p.ask, X = 172, o = { face: 1, nod: 0.24, h1: [lerp(20, 24, lk), -46], h2: [lerp(12, 14, lk), -44], breath: br(now) };
      if (lk > 0.45 || up > 0.1) person('paulold', X, 246, o); else { kneel('paulold', X, 246, { ...o, lean: 0.3, h1: [30, -28], h2: [20, -26] }); }
      roman('legion', tx + 96, 238, { face: -1, step: st }, { shield: 1, spear: 1 }); roman('legion', tx + 140, 240, { face: -1, step: st }, { shield: 1, spear: 1 });
      const c1 = { face: -1, step: st, h1: lk > 0.3 ? [26, -46] : null }, m = tx + 52; roman('cent', m, 240, c1);
      if (lk > 0.45) { const h = lk > 0.45 ? 246 : 270, a = handAt(X, h, o.h1, o), b = handAt(X, h, o.h2, { ...o, o: -4 }), r = handAt(m, 240, [26, -46], c1); A.chainOf(a[0], a[1], r[0], r[1], 22); A.chainOf(b[0], b[1], X - 40, 226, 16); roman('legion', X - 52, 244, { face: 1, h1: [20, -30] }); for (const u of [a, b]) oval(u[0], u[1] + 2, 5, 3, '#5c606b'); }
      roman('trib', tx - 34 + up * 6, 247, { k: 1.04, face: -1, step: st, lean: 0.08, h1: lk > 0.05 && up < 0.3 ? [30, -62] : up > 0.3 ? [30, -84] : [20, -60] });
      if (p.ask > 0.2) mob(v, -520, 118, 262, now, { up: p.ask, rows: 2, seed: 9 });
    });
  };
  return {
    sail: sailSet, bound: wrists, bound2: wrists, james: jamesSet, jamesB: jamesSet, court: courtSet, courtB: courtSet, land: landSet, landB: landSet, ring: ringSet, ringB: ringSet,
    deck({ now, p }) { const v = cam(p, now); A.deck(v, now, { coast: 0.8, crew: () => { person('seaman', 300, 232, { face: 1, h1: [26, -90], h2: [20, -80] }); limb([[326, 142], [262, -28]], '#5a3d2c', 2); person('mate', 92, 234, { h1: [24, -56], breath: br(now, 3) }); person('luke', 126, 238, { breath: br(now, 1), h1: [18, -48] }); A.scroll(148, 190, 0.7, 0.9, 0.1); person('paulold', 184, 240, { k: 1.04, h1: [26, -50], breath: br(now) }); } }); },
    tyre({ now, p, B }) {
      const v = cam(p, now); A.city(v, now, { sea: 1, temple: 0, stalls: 1 });
      lens(v, 1, () => {
        const w = p.warn, X = p.px, pk = p.pack; if (w > 0.03) { glow(226, 84, 190, 0.45 * w, '255,240,200'); S.above(236, 190, 0.5 * w, now); }
        person('woman2', 312, 238, { face: -1, k: 0.95, h1: [24, -56 - 12 * w], breath: br(now, 4) }); person('child', 340, 240, { k: 0.62, face: -1, h1: [18, -50] }); person('man', 276, 238, { face: -1, h1: [30, -60], h2: w > 0.3 ? [22, -70] : null, lean: 0.06, breath: br(now, 2) }); person('citizen2', 240, 243, { face: -1, k: 1.02, lean: 0.08 * w, h1: [lerp(24, 36, w), -66], h2: [lerp(14, 32, w), -54], breath: br(now, 1) });
        person('luke', X - 52, 240, { step: go(p, B, 'px', now), breath: br(now, 5) }); if (pk > 0.3) { limb([[X + 18, 176], [X - 26, 150]], '#8a5a34', 3); oval(X - 28, 162, 12, 14, '#c9a878'); poly([[X - 35, 152], [X - 20, 152], [X - 27, 158]], '#a68555'); }
        person('paulold', X, 244, { k: 1.03, step: go(p, B, 'px', now), h1: pk > 0.3 ? [17, -70] : [27, -58], nod: 0.06, breath: br(now) });
      });
    },
    beach({ s, now, p, B }) {
      const v = cam(p, now), out = p.gone, last = B.at.startsWith('沙子上'), kn = last ? 0 : ramp(s, 2.9, 4); sky('dawn', v, now, { sun: [330, 128, 18], hills: null });
      lens(v, 0.5, () => { box(-1500, 158, 3400, 200, '#6f8fae'); for (let n = 0; n < 26; n++) limb([[-500 + n * 50, 166 + (n % 4) * 6], [-484 + n * 50, 166 + (n % 4) * 6]], 'rgba(255,230,200,.5)', 1.4); put(lerp(330, 380, out), 178, 0.46, () => A.bigship(0, 0, 1, { now, sail: 0.3 + out * 0.7, time: 'dawn', deck: out > 0.5 ? () => { person('paulold', -110, -30, { k: 0.52, face: -1, h1: [12, -106] }); } : null })); box(-1500, 188, 3400, 40, '#5f82a4'); });
      lens(v, 1, () => {
        const tide = last ? lerp(196, 252, ramp(s, 2.4, 6.4)) : 200; poly([[-1500, 200], [100, 196], [260, 201], [1900, 197], [1900, 1100], [-1500, 1100]], '#e3c592'); poly([[-1500, 216], [120, 214], [280, 219], [1900, 214], [1900, 1100], [-1500, 1100]], '#d9b780');
        if (last) for (let n = 0; n < 17; n++) { const x = 30 + n * 22 + RN[n] * 8, y = 226 + (n % 3) * 9, a = cl((y + 4 - tide) / 8); for (const u of [-4, 4]) oval(x + u, y, 4.6, 2.3, `rgba(150,108,70,${0.75 * a})`); }
        { const q = [[-1500, 190]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, tide + Math.sin(x * 0.03 + now * 1.4) * 2.6]); q.push([1900, 190]); poly(q, 'rgba(110,156,180,.9)'); limb(q.slice(1, -1), 'rgba(255,246,232,.85)', 3); }
        if (!last) { const W = [['man', -92, 0, 1], ['woman2', -64, 4, 0.95], ['child', -40, 6, 0.6], ['citizen2', -16, -2, 1], ['paulold', 26, 6, 1.03], ['luke', 56, 0, 1], ['woman', 88, 4, 0.95], ['child', 112, 8, 0.58], ['man2', 138, 0, 1], ['rhoda', 164, 5, 0.94]]; for (const [w, x, y, k] of W) { const X = p.x + x - 20, o = { k, face: w === 'paulold' || x < 26 ? 1 : -1 }; if (kn > 0.4) kneel(w, X, 240 + y, { ...o, nod: 0.32, lean: 0.12, h1: [20, -62], h2: [17, -60], breath: br(now, x) }); else person(w, X, 240 + y, { ...o, face: 1, step: go(p, B, 'x', now), h1: w.startsWith('woman') ? [24, -36] : null }); } }
      });
    },
    philip({ now, p, B }) {
      const v = cam(p, now); room(v, now, { win: 'sea', door: 1, dx: -20, wall: '#d6bf9a', low: '#a9805a', rug: '#4f7a7a' });
      lens(v, 1, () => {
        const b = p.beg, st = p.still, X = 178; const girls = [['woman', 246, 0.95], ['rhoda', 274, 0.94], ['woman2', 302, 0.96], ['citywoman', 330, 0.92]]; girls.forEach(([w, x, k], i) => person(w, x - b * (18 - i * 2), 236, { k, face: -1, nod: 0.1 + st * 0.3, lean: b * 0.12, h1: b > 0.2 ? (i % 2 ? [16, -88] : [34, -70 + Math.sin(now * 3 + i) * 4]) : i === 0 ? [22, -46] : null, breath: br(now, i) }));
        person('philip', 368, 240, { face: -1, beard: 1, nod: st * 0.3, h1: b > 0.2 ? [34, -66] : null, breath: br(now, 7) }); person('luke', 104 - b * 0 - p.sit * 30, 236, { nod: st * 0.3, lean: b * 0.1, h1: b > 0.2 ? [36, -72] : null, breath: br(now, 8) }); person('mate', 62 - p.sit * 14, 238, { nod: st * 0.3, h1: b > 0.4 ? [34, -78 + Math.sin(now * 3) * 4] : null, breath: br(now, 9) });
        if (b > 0.05) person('citizen2', lerp(330, 218, b), 246, { face: -1, k: 1.02, lean: 0.12, h1: [34, -64], h2: [30, -52] });
        person('paulold', X, 242, { k: 1.03, face: -1, nod: 0.12 + (p.sit > 0.4 && b < 0.2 ? 0.14 : 0), h1: b > 0.2 ? [22, lerp(-44, -66, b)] : null, breath: br(now) }); if (p.belt > 0.4 && st < 0.6) { limb([[X - 9, 192], [X + 9, 192]], '#7a5a36', 7); poly([[X - 13, 194], [X - 3, 194], [X - 7, 222], [X - 15, 220]], '#8f6a3f'); }
        const ax = p.ax, sit = p.sit, gone = p.back, up = p.up;
        if (gone > 0.5) { person('agabus', 20, 240, { nod: 0.24, breath: br(now, 3) }); if (st < 0.6) { limb([[128, 246], [140, 242], [150, 247], [162, 243]], belt, 5); } } else { const o = { face: 1, k: 1, sit, seat: 13, lean: sit * lerp(0.42, 0.02, up), nod: sit * lerp(0.3, -0.04, up), step: go(p, B, 'ax', now), h1: sit > 0.4 ? [lerp(34, 32, up), lerp(-16, -70, up)] : p.belt > 0.15 ? [34, -54] : null, h2: sit > 0.4 ? [lerp(30, 29, up), lerp(-18, -71, up)] : p.belt > 0.15 ? [30, -52] : null }; person('agabus', ax, 243, o); const [hx, hy] = handAt(ax, 243, o.h1 ?? [30, -50], o);
          if (sit > 0.4) { for (const u of [0, 4]) limb([[ax + 18, 234 + u], [ax + 30, 233 + u]], belt, 3.4); limb([[ax + 27, 235], [hx + 6, lerp(238, 214, up)], [hx, hy + 6]], belt, 3.6); for (const u of [3, 7]) limb([[hx - 7, hy + u + 1], [hx + 5, hy + u]], belt, 3.4); } else if (p.belt > 0.4) limb([[hx, hy], [hx + 4, hy + 16], [hx - 2, hy + 34]], belt, 4.6); }
      });
    },
    hills({ now, p, B }) {
      const v = cam(p, now); A.skyline(v, now, 'day', 0, 262); lens(v, 0.5, () => { poly([[-1500, 220], [-200, 204], [60, 186], [240, 192], [420, 206], [1900, 216], [1900, 900], [-1500, 900]], '#a8986a'); });
      lens(v, 1, () => { poly([[-1500, 262], [-100, 246], [120, 232], [320, 222], [1900, 214], [1900, 1100], [-1500, 1100]], '#c2a878'); poly([[-400, 1100], [-40, 254], [210, 232], [330, 223], [352, 224], [290, 240], [260, 262], [420, 1100]], '#dcc596'); for (const [x, y, k] of [[-60, 246, 1], [320, 232, 0.8], [400, 240, 1.1], [60, 272, 0.9]]) { S.bush(x, y, k, '#7f8f5a'); } S.rock(260, 270, 0.8); const st = go(p, B, 'x', now); [['mate', -106], ['luke', -72], ['man', -140]].forEach(([w, x], i) => person(w, p.x + x, 246 + i * 2, { step: st, breath: br(now, i) })); S.staff(p.x + 24, 236, 62); person('paulold', p.x, 240, { k: 1.03, step: st, h1: [23, -50], nod: -0.05, breath: br(now) }); });
    },
    night({ now, p, B }) {
      const v = cam(p, now); A.street(v, now, { time: 'night', lit: 1, open: 1 });
      lens(v, 1, () => { const Y = STREET.step; glow(STREET.door, 176, 110, 0.5, '255,196,110'); person('elder', 338, Y, { k: 0.95, face: -1, h1: [32, -74], h2: [26, -56], breath: br(now) }); person('woman', 378, Y, { k: 0.92, face: -1, h1: [24, -52] }); S.jar(355, Y - 42, 0.55); person('man2', 300, Y, { k: 0.95, face: -1, lean: 0.08, h1: [32, -56] }); const st = go(p, B, 'x', now); person('mate', p.x - 96, 246, { step: st }); person('luke', p.x - 58, 244, { step: st }); person('paulold', p.x, 246, { k: 1.03, step: st, h1: [28, -58] }); });
    },
    rumor({ s, now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'day' });
      lens(v, 1, () => { const W = [['asian2', -76, 1], ['man', -40, -1], ['councillor2', 12, 1], ['woman2', 48, -1], ['man2', 104, 1], ['elder', 142, -1], ['councillor', 196, 1], ['man', 232, -1]], n = Math.min(7, Math.floor(s * 1.25)); W.forEach(([w, x, f], i) => { const on = n === i, hear = Math.floor(n / 2) === Math.floor(i / 2) && !on; person(w, x, 240 + (i % 3) * 4, { face: on || hear || n < i ? f : -f, lean: on ? 0.22 : hear ? 0.12 : 0.02, nod: hear ? 0.12 : 0, h1: on ? [17, -88] : n > i ? [20, -58] : null, breath: br(now, i) }); }); void p; });
    },
    coins({ now, p }) {
      const v = cam(p, now); g.fillStyle = '#8a5d3f'; g.fillRect(-1700, -1000, 3900, 2600);
      lens(v, 1, () => { for (let n = -6; n < 12; n++) { limb([[-1500, n * 46], [1900, n * 46 + 8]], 'rgba(50,26,24,.28)', 3); } glow(210, 150, 240, 0.4); const d = p.drop, w = Math.sin(now * 1.6) * 1.5;
        for (let n = 0; n < 17; n++) { const on = cl(d * 20 - n), a = [118 + RN[n + 4] * 160, 196 + RN[n + 24] * 34], y = lerp(118, a[1], on * on); if (on > 0) { oval(a[0] + 2, a[1] + 4, 14, 6, 'rgba(40,20,20,.3)'); oval(a[0], y, 14, 7.5, n % 4 ? '#c9ccd2' : '#e0b04c'); oval(a[0], y - 1.6, 11, 5.4, n % 4 ? '#e6e8ec' : '#f4d078'); } }
        fist(-60, 20, 116, 96 + w, '#a26a44', '#8f6a3f', 0.95); put(150, 122 + w, 1, () => { poly([[-20, -26], [16, -30], [34, 6], [18, 22], [-8, 16], [-28, 0]], '#7a4a34'); limb([[-22, -20], [18, -26]], '#e0b060', 4); poly([[14, 18], [34, 4], [40, 16], [26, 26]], '#5a3426'); });
        fist(480, 330, 330, 226 - w, '#a8714a', '#f0dc98', 0.95); });
    },
    walk({ now, p, B }) {
      const v = cam(p, now); A.street(v, now, { time: 'dusk', lit: 0.3 });
      lens(v, 1, () => { const st = go(p, B, 'x', now); person('asian', -8, 238, { h1: [32, -80], lean: 0.06 }); person('asian2', -42, 240, { lean: 0.14, h1: [16, -86] }); person('greek', p.x + 44, 243, { face: st ? 1 : -1, step: st, h1: [24, -58] }); person('paulold', p.x, 245, { k: 1.03, step: st, h1: [24, -62 + Math.sin(now * 2) * 3] }); });
    },
    run({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'day', 0, 176);
      lens(v, 0.7, () => { box(-1500, 200, 3400, 900, '#cbb088'); for (let n = -10; n < 16; n++) A.block(n * 74, 214, 54, 30 + RN[n + 70] * 18, { door: 1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#cfb385' }); });
      lens(v, 1, () => { box(-1600, 224, 3600, 900, '#d2b98e'); poly([[150, 214], [206, 214], [330, 420], [40, 420]], '#e2cda2'); for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const f = n % 2 ? 1 : -1, u = W3(RN[n + r * 20] + now * 0.09 * p.on * (0.8 + RN[n + 90] * 0.5), 1), x = 178 - f * lerp(330, 14, u), y = 226 + r * 20 + lerp(10, 0, u), k = 1.02 + r * 0.22, w = Math.sin(now * 13 + n) * 3 * k; limb([[x - w, y], [x, y - 11 * k], [x + w, y]], '#7f4f34', 2.4 * k); put(x, y - 4 * k + Math.abs(Math.sin(now * 13 + n)) * -2, 1, () => A.little(0, 0, k, ['#c9b48a', '#5a8a94', '#a86a7a', '#b98a4a', '#8a7a9a'][(n + r) % 5], { face: f, arm: n % 3 ? 0 : 1, wrap: n % 2 ? '#e6dcc4' : null }), f * 0.14); } S.dust(236, now, 0.2); });
    },
    drag({ s, now, p, B }) {
      const v = cam(p, now), sh = p.shut; A.gate(v, now, { open: 1 - ramp(sh, 0.35, 1) });
      lens(v, 1, () => { const X = p.x, m = go(p, B, 'x', now) ? now * 6 : now * 3; person('asian2', X - 62, 246, { face: 1, step: m, lean: -0.24, h1: [38, -62], h2: [36, -54] }); person('man2', X + 46, 242, { face: -1, step: m, lean: 0.16, h1: [34, -76], h2: [30, -62] }); put(X, 246, 1, () => person('paulold', 0, 0, { k: 1.03, face: 1, lean: -0.14, nod: 0.24, h1: [22, -84], h2: [-24, -66] }), -0.34); limb([[X + 6, 248], [X + 70, 249]], 'rgba(120,84,60,.5)', 3); limb([[X + 14, 252], [X + 60, 253]], 'rgba(120,84,60,.4)', 2.4); person('asian', X + 86, 240, { face: -1, h1: [24, -104 + Math.sin(now * 6) * 5], step: m }); for (const [w, u, i] of [['councillor', -104, 1], ['man', -138, 2]]) person(w, X + u, 242, { h1: [22, -102 + Math.sin(now * 6 + i) * 6], lean: 0.1 }); mob(v, -520, X - 66, 268, now, { up: 0.9, rows: 2, seed: 5 }); mob(v, X + 86, 900, 268, now, { up: 0.9, rows: 2, seed: 60 }); }); void s;
    },
    fort({ s, now, p, B }) {
      const v = cam(p, now), r = p.run; fort(v, now, { open: 1 });
      lens(v, 1, () => { if (r < 0.03) { const u = cl(s / 3.4), x = lerp(520, 404, u); person('legion', x, 168, { face: -1, step: u < 1 ? now * 9 : null, lean: 0.1 }); roman('legion', x, 168, { face: -1, step: u < 1 ? now * 9 : null, lean: 0.1 }); roman('legion', 330, 168, { face: -1 }, { shield: 1, spear: 1 }); } else [['legion', 470, 1], ['legion', 424, 1], ['cent', 378, 0], ['legion', 332, 1], ['trib', 286, 0]].forEach(([w, x], i) => { const X = x - r * 130 + Math.sin(now) * 0, mv = r < 0.97 ? now * 9 + i * 2 : null; roman(w, X, onStair(X), { face: -1, step: mv, lean: 0.12, h1: w === 'trib' ? [32, -78] : null }, { spear: w === 'legion', shield: w === 'legion' }); }); mob(v, -520, 90, 240, now, { up: p.up, rows: 3 }); }); void B;
    },
    lift({ now, p, B }) {
      const v = cam(p, now); fort(v, now, { open: 0.9 });
      lens(v, 1, () => { const X = p.x, st = go(p, B, 'x', now) ?? null, y = (x) => onStair(x); roman('legion', 330, 168, { face: -1 }, { shield: 1, spear: 1 }); roman('trib', X + 104, y(X + 104), { face: -1, h1: [30, -70] }); const a = { face: 1, step: st, h1: [16, -112], h2: [6, -114] }, Y = Math.min(y(X - 26), y(X + 28)) - 92; roman('legion', X + 30, y(X + 30), a); put(X + 2, Y, 1, () => person('paulold', 0, 14, { sit: 1, seat: 14, legs: 'front', lean: -0.12, h1: [24, -34], h2: [-22, -14] }), -0.1); roman('legion', X - 28, y(X - 28), a); roman('legion', X - 74, y(X - 74), { face: -1, h1: [30, -70] }, { shield: 1 }); mob(v, -520, X - 60, 236, now, { up: p.up, rows: 4 }); mob(v, X - 60, 240, 262, now, { up: p.up, rows: 2, seed: 40 }); });
    },
    egypt({ now, p }) {
      const v = cam({ ...p, cx: lerp(150, 236, p.x) }, now); sky('dusk', v, now, { sun: [92, 146, 24], hills: ['#8a5560', '#6d4152'] });
      lens(v, 0.8, () => { poly([[-1500, 220], [0, 198], [240, 206], [1900, 190], [1900, 1100], [-1500, 1100]], '#a8674e'); for (let n = 0; n < 46; n++) { const x = -240 + n * 12 + RN[n] * 8 + W3(now * 5, 12), y = 206 + (n % 5) * 4; A.little(x, y, 0.72 + (n % 5) * 0.06, ['#4a3540', '#5a3a3a', '#3f3448'][n % 3], { wrap: n % 2 ? '#7a4a44' : '#2a1c22' }); } });
      lens(v, 1, () => { poly([[-1500, 246], [60, 232], [320, 238], [1900, 226], [1900, 1100], [-1500, 1100]], '#8a4f42'); person('egyptj', 292, 240, { k: 1.06, step: now * 3, h1: [30, -92] }); S.staff(322, 238, 96); for (const [x, i] of [[212, 0], [168, 1], [124, 2]]) { const o = { step: now * 3 + i, h1: [18, -44] }; person('thug', x, 242 + i * 2, o); const [a, b] = handAt(x, 242 + i * 2, o.h1, o); limb([[a, b], [a + 13, b - 5]], '#d8dce2', 3); limb([[a - 3, b + 1], [a + 1, b]], '#5a3426', 5); } S.dust(246, now, 0.16, '240,180,140'); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
