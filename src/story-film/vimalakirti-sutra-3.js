// 《维摩诘所说经》第 3 章（方便品），「讲成故事」：替维摩诘看门的人想不通主人每天去哪里；赌场、酒馆、学堂都有他。有一天主人病了，全城的人来探病，他拿自己的身体说事。
// 看门人是虚构的旁观者。人物、城、宅子、屋子都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { ROOM, MANOR, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const START = {
  town: { cx: 200, cy: 150, z: 1, x: 90 },
  poor: { cx: 200, cy: 160, z: 1.1, give: 0 },
  family: { cx: 200, cy: 160, z: 1.1, still: 0 },
  leave: { cx: 230, cy: 150, z: 1, x: 236 },
  lane: { cx: 200, cy: 160, z: 1.2, x: 60 },
  dice: { cx: 200, cy: 170, z: 1.2 },
  tavern: { cx: 200, cy: 170, z: 1.2, up: 0 },
  curtain: { cx: 200, cy: 160, z: 1.1, turn: 0 },
  school: { cx: 200, cy: 170, z: 1.2 },
  cross: { cx: 200, cy: 160, z: 1.1 },
  trade: { cx: 200, cy: 170, z: 1.3, back: 0 },
  merchants: { cx: 110, cy: 170, z: 1.6 },
  warriors: { cx: 200, cy: 165, z: 1.3, sheath: 0 },
  brahmins: { cx: 200, cy: 170, z: 1.3, low: 0 },
  princes: { cx: 90, cy: 165, z: 1.5 },
  heaven: { cx: 200, cy: 150, z: 1.1, gone: 0 },
  many: { cx: 200, cy: 160, z: 1.1, n: 0 },
  shut: { cx: 200, cy: 150, z: 1, look: 0 },
  sick: { cx: 270, cy: 160, z: 1.4, point: 0, up: 0, folk: 0, nod: 0.1 },
  queue: { cx: 236, cy: 150, z: 1.2 },
  room: { cx: 180, cy: 156, z: 1.1, point: 0, up: 0, folk: 1, nod: 0 },
  foam: { cx: 200, cy: 170, z: 1.3 },
  bubble: { cx: 200, cy: 170, z: 1.4 },
  mirage: { cx: 200, cy: 170, z: 1.1, run: 0 },
  banana: { cx: 200, cy: 160, z: 1.2, peel: 0 },
  echo: { cx: 200, cy: 150, z: 1 },
  bolt: { cx: 200, cy: 140, z: 1 },
  inn: { cx: 200, cy: 160, z: 1.2 },
  well: { cx: 200, cy: 170, z: 1.3 },
  village: { cx: 60, cy: 170, z: 1.2 },
  wick: { cx: 200, cy: 160, z: 1.5, on: 1 },
  king: { cx: 130, cy: 160, z: 1.6, point: 0, up: 0, folk: 1, nod: 0.2 },
  sit: { cx: 230, cy: 160, z: 1.4, point: 0, up: 0, folk: 1, nod: 0.1 },
  deeds: { cx: 40, cy: 172, z: 1.7 },
  gather: { cx: 200, cy: 150, z: 1.1, up: 0 },
  end: { cx: 230, cy: 160, z: 1.3, point: 0, up: 1, folk: 1, nod: 0 },
  depart: { cx: 236, cy: 155, z: 1.2 },
  door: { cx: 200, cy: 160, z: 1.2, folk: 0, point: 0, up: 0, nod: 0.1 },
  close: { cx: 220, cy: 150, z: 1.4, shut: 0 },
};
export const BEATS = chain(START, [
  ['走到哪里都有人认得他', 'town', 7, { x: 170, cx: 200, cy: 156, z: 1.25 }],
  ['他那身白衣，是在家人的打扮', 'town', 7, { x: 210, cx: 214, cy: 150, z: 2.4 }],
  ['他的钱用也用不完', 'poor', 7, { give: 1, cx: 200, cy: 176, z: 1.7 }],
  ['家里有一大家子人', 'family', 7, { cx: 200, cy: 170, z: 1.35 }],
  ['像是一个人在山里静坐', 'family', 8, { still: 1, cx: 200, cy: 164, z: 1.7 }],
  ['到底去了哪里', 'leave', 7, { x: 372, cx: 266, cy: 160, z: 1.35 }],
  ['看门人提着灯出门', 'lane', 7, { x: 210, cx: 214, cy: 164, z: 1.5 }],
  ['骰子滚来滚去', 'dice', 9, { cx: 206, cy: 186, z: 1.7 }],
  ['第二夜，是在酒馆', 'tavern', 8, { up: 1, cx: 214, cy: 174, z: 1.55 }],
  ['看门人停在妓院门口', 'curtain', 8, { turn: 1, cx: 196, cy: 160, z: 1.4 }],
  ['坐在一群孩子中间', 'school', 7, { cx: 200, cy: 182, z: 1.55 }],
  ['都把他当朋友', 'cross', 7, { cx: 200, cy: 172, z: 1.45 }],
  ['什么生意都做', 'trade', 7, { back: 1, cx: 200, cy: 180, z: 1.9 }],
  ['主人坐在商人中间', 'merchants', 9, { cx: 420, cy: 172, z: 1.6 }],
  ['在脾气硬的武士中间', 'warriors', 8, { sheath: 1, cx: 200, cy: 170, z: 1.6 }],
  ['让他们把骄傲放下了', 'brahmins', 8, { low: 1, cx: 200, cy: 178, z: 1.6 }],
  ['王宫里的女子', 'princes', 9, { cx: 336, cy: 172, z: 1.55 }],
  ['连天上的神都敬重他', 'heaven', 9, { gone: 1, cx: 200, cy: 140, z: 1.05 }],
  ['看门人越想越糊涂', 'many', 7, { n: 5, cx: 214, cy: 164, z: 1.35 }],
  ['主人还没有出来', 'shut', 7, { look: 1, cx: 214, cy: 158, z: 1.5 }],
  ['他躺在床上，靠着枕头', 'sick', 8, { cx: 280, cy: 182, z: 2 }],
  ['国王来了，大臣来了', 'queue', 7, { cx: 196, cy: 172, z: 1.5 }],
  ['从来没见过这么长的队伍', 'queue', 7, { cx: 60, cy: 142, z: 0.92 }],
  ['这一回手里没有拿骰子', 'queue', 5, { cx: -50, cy: 176, z: 2 }],
  ['大家都等着听他哪里疼', 'room', 6, { cx: 176, cy: 166, z: 1.25 }],
  ['却把自己的手抬起来', 'room', 7, { point: 1, up: 0.5, cx: 262, cy: 176, z: 2.4 }],
  ['所以有智慧的人不应当依赖它', 'room', 5, { cx: 110, cy: 160, z: 1.7 }],
  ['河边洗衣服的人', 'foam', 8, { cx: 206, cy: 186, z: 2.3 }],
  ['这身体像水泡', 'bubble', 6, { cx: 200, cy: 172, z: 1.9 }],
  ['口渴的人跑过去', 'mirage', 8, { run: 1, cx: 214, cy: 170, z: 1.35 }],
  ['剥开一层，又是一层', 'banana', 9, { peel: 1, cx: 200, cy: 176, z: 1.7 }],
  ['像山谷里的回声', 'echo', 9, { cx: 180, cy: 156, z: 1.2 }],
  ['这身体像闪电', 'bolt', 7, { cx: 200, cy: 124, z: 1.12 }],
  ['没有人咳嗽了', 'room', 5, { point: 0.4, cx: 150, cy: 168, z: 1.45 }],
  ['土、水、火、风', 'inn', 9, { cx: 200, cy: 168, z: 1.55 }],
  ['这身体像一口老井', 'well', 8, { cx: 200, cy: 188, z: 1.9 }],
  ['像一个空无一人的村子', 'village', 8, { cx: 300, cy: 174, z: 1.45 }],
  ['唉，这身体终有尽头', 'wick', 8, { on: 0.12, cx: 200, cy: 172, z: 2 }],
  ['国王低下头，看着自己的手', 'king', 7, { nod: 0.5, cx: 142, cy: 176, z: 2.8 }],
  ['那我们还能指望什么呢', 'sit', 6, { cx: 100, cy: 160, z: 1.6 }],
  ['维摩诘在床上坐直了', 'sit', 8, { up: 1, point: 0.7, nod: -0.06, cx: 266, cy: 172, z: 2.1 }],
  ['递出去的一碗饭', 'deeds', 9, { cx: 368, cy: 174, z: 1.6 }],
  ['从无量的清净善业生', 'gather', 9, { up: 1, cx: 200, cy: 130, z: 1 }],
  ['你们应当向往这样的身体', 'end', 5, { point: 1, cx: 254, cy: 168, z: 1.9 }],
  ['他说，要去走那条通向觉悟的路', 'end', 6, { point: 0.5, cx: 176, cy: 160, z: 1.15 }],
  ['走的时候，成千上万的人', 'depart', 8, { cx: 170, cy: 160, z: 1.2 }],
  ['看门人靠在门边', 'door', 7, { cx: 146, cy: 166, z: 1.4 }],
  ['看门人把大门关上', 'close', 9, { shut: 1, cx: 186, cy: 142, z: 1.05 }],
]);

/** 本章的配角：赌场里的人；青年王子 */
const EXTRA = {
  gambler: { skin: '#9a623f', hair: '#1d1722', top: '#7a3f4a', cloth: '#8a6a4a', shade: '#6c5238', sash: '#e0a040', edge: '#f0b451', turban: '#d9713f' },
  gambler2: { skin: '#a26a44', hair: '#241b20', top: '#3f6a5a', cloth: '#c9b88a', shade: '#a5966c', sash: '#c25b3a', edge: '#f0b451', beard: '#241b20' },
  prince: { skin: '#a87048', hair: '#1f1820', top: '#4a76b0', cloth: '#f3ead9', shade: '#d3c4a4', sash: '#c2413c', edge: '#f4cf7d', crown: 1 },
  warrior: { skin: '#a0653f', hair: '#1d1722', top: '#8a3a34', cloth: '#c98a3c', shade: '#a56c2a', sash: '#2f4a5a', edge: '#f4cf7d', armour: 1, beard: '#1d1722' },
  warrior2: { skin: '#a26a44', hair: '#1d1722', top: '#3a5578', cloth: '#d9cba4', shade: '#b8a87e', sash: '#8a3a34', edge: '#f4cf7d', armour: 1, turban: '#8a3a34' },
  wife: { skin: '#ad7449', hair: '#6a5a5a', top: '#76a79b', cloth: '#5f8f86', shade: '#467069', sash: '#f0c46a', edge: '#f4cf7d', veil: '#e6efe2', bun: 1, gown: 1 },
};
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, sky, buddha, mango, bowl, throne } = S;
  const lamp = (x, y, now) => { limb([[x, y - 16], [x, y - 4]], '#8a5a34', 2); S.oil(x, y + 6, 1, now, 1); };
  const cloud = (x, y, k, a = 0.95, c = '255,252,244') => put(x, y, k, () => { const q = `rgba(${c},${a})`; oval(0, 0, 46, 11, q); oval(-15, -8, 21, 13, q); oval(11, -12, 24, 17, q); oval(29, -3, 17, 9, q); });
  const plain = (v, now, time = 'day', ground = '#8cb873') => { S.wild(v, now, { time, ground }); };
  /** 盘腿坐成一圈说话的人 */
  const company = (now, folk, x, y, o = {}) => folk.forEach(([w, dx, f], n) => person(w, x + dx, y, { face: f, sit: 1, seat: 10, legs: 'cross', nod: 0.06, breath: Math.sin(now + n) * 0.6, h1: w === 'vimala' ? [26, -34 - Math.sin(now * 1.6) * 3] : undefined, ...o[w] }));
  const VIS = [['raja', 40, 0.98], ['minister', 82, 0.95], ['sudatta', 122, 0.95], ['brahmin', 4, 0.92], ['householder', -34, 0.95], ['farmer', -72, 0.95]];
  /** 病人的屋子：folk 有没有人来 */
  const chamber = ({ now, p, B }) => {
    const v = cam(p, now); S.room(v, now, { empty: 0.0, bed: 0 });
    lens(v, 1, () => { S.sickbed(ROOM.bed, 230, 1, now, { up: p.up, point: p.point, nod: p.nod * 0.4 }); if (p.folk > 0.5) { ['woman', 'man2', 'gambler', 'householder2', 'woman2'].forEach((w, n) => person(w, -52 + n * 45, 226, { k: 0.84, breath: Math.sin(now + n) * 0.5 })); VIS.forEach(([w, x, k], n) => { const king = B.set === 'king' && w === 'raja'; person(w, king ? 142 : x + (B.set === 'king' ? -30 : 0), 238, { k, nod: king ? p.nod : 0.04 + 0.05 * Math.sin(now * 0.7 + n), breath: Math.sin(now * 1.2 + n) * 0.6, h1: king ? [24, -54] : undefined, h2: king ? [14, -48] : undefined }); }); if (B.set === 'king') { oval(168.6, 183.4, 2, 2, '#ffe08a'); oval(168.6, 181.6, 1.6, 1.6, '#c2413c'); } } });
    if (B.set === 'door') lens(v, 1, () => { person('porter', 92, 238, { nod: 0.12, lean: -0.04, breath: Math.sin(now) * 0.6 }); box(56, 60, 22, 182, '#c4633f'); box(72, 60, 6, 182, '#9f4a30'); });
  };
  const own = {
    town({ now, p, B }) { const v = cam(p, now); S.market(v, now, { shift: 40 }); const mv = Math.abs(B.p.x - p.x) > 1; lens(v, 1, () => { person('woman2', 60, 236, { h1: [24, -66 - Math.sin(now * 3) * 4], h2: undefined }); person('merchant', 318, 236, { face: -1, lean: 0.16, h1: [18, -62], h2: [17, -60] }); person('child', 272, 240, { k: 0.66, face: -1, h1: [14, -96 - Math.sin(now * 5) * 5] }); person('man', 366, 236, { face: -1, h1: [18, -62], h2: [17, -60] }); person('vimala', p.x, 238, { step: mv ? now * 5 : null, h1: mv ? undefined : [22, -56], breath: Math.sin(now) * 0.5 }); }); },
    /** 门口给穷人 */
    poor({ now, p }) { const v = cam(p, now); S.manor(v, now); lens(v, 1, () => { person('porter', 300, 236, { face: -1 }); person('vimala', 238, 238, { face: -1, lean: 0.14 * p.give, h1: [lerp(14, 34, p.give), lerp(-42, -54, p.give)], h2: [22, -48] }); person('poorman', 172, 240, { lean: 0.1, h1: [26, -48], h2: [20, -46] }); person('poorwoman', 128, 240, { h1: [16, -44] }); person('child', 98, 242, { k: 0.64 }); const x = lerp(222, 201, p.give); put(x, lerp(196, 190, p.give), 1, () => { shape('#a8693c', () => { g.moveTo(-9, 0); g.quadraticCurveTo(-11, -13, -3, -15); g.lineTo(3, -15); g.quadraticCurveTo(11, -13, 9, 0); }); limb([[-4, -14], [4, -14]], '#f0c25c', 2.6); }); for (const [q, a] of [[122, 0], [150, 1]]) bowl(q + 24, 200 + a * 5, 0.001, 1); }); },
    /** 一屋子的热闹；他坐在中间，身后像是山 */
    family({ now, p }) {
      const v = cam(p, now), q = p.still; S.room(v, now, { bed: 0 });
      lens(v, 1, () => { fade(1 - q * 0.72, () => { person('wife', 96, 236, { h1: [26, -52], h2: [20, -50] }); bowl(124, 188, 0.7, 1); const c = Math.sin(now * 5); person('child', 298 + Math.sin(now * 1.4) * 12, 240, { k: 0.66, face: Math.cos(now * 1.4) > 0 ? 1 : -1, step: now * 7, h1: [16, -80 + c * 5] }); person('servant', 344, 236, { face: -1, h1: [22, -54], h2: [20, -52] }); person('licchavi3', 52, 236, {}); }); });
      if (q > 0.02) { g.save(); const px = 200 + (200 - v.cx) * v.z, py = 138 + (186 - v.cy) * v.z; g.beginPath(); g.ellipse(px, py, 150 * q * v.z * 0.8, 112 * q * v.z * 0.86, 0, 0, TAU); g.clip(); sky('dawn', v, now, { snow: 1, sun: [250, 96, 14], y: 214 }); lens(v, 1, () => { flat(228, '#7f9a7a'); S.rock(120, 240, 1); S.rock(290, 242, 1.2); }); g.restore(); }
      lens(v, 1, () => { oval(200, 240, 40, 7, '#a8404a'); person('vimala', 200, 238, { sit: 1, seat: 10, legs: 'cross', nod: 0.05, h1: [14, -14], h2: [11, -13], breath: Math.sin(now * 0.9) * 0.7 }); });
    },
    leave({ now, p, B }) { const v = cam(p, now); S.manor(v, now, { time: 'dawn' }); lens(v, 1, () => { const mv = Math.abs(B.p.x - p.x) > 1.5; person('vimala', p.x, 240, { step: mv ? now * 5 : null }); person('porter', 176, 238, { nod: 0, h1: p.x > 300 ? [12, -78] : undefined, breath: Math.sin(now) * 0.5 }); }); },
    lane({ now, p }) { const v = cam(p, now); S.market(v, now, { time: 'night', shift: now * 26 }); lens(v, 1, () => { const x = p.x; glow(x + 28, 178, 120, 0.7); person('porter', x, 238, { step: now * 5.2, h1: [26, -56], lean: 0.06 }); lamp(x + 27, 190, now); }); },
    /** 赌场：别人看骰子，他看人 */
    dice({ now, p }) {
      const v = cam(p, now); S.room(v, now, { time: 'night', bed: 0, empty: 1, lamp: 0 });
      lens(v, 1, () => { limb([[206, -100], [206, 86]], '#8a5a34', 2); S.oil(206, 100, 1.4, now, 1); glow(206, 150, 190, 0.45); person('gambler2', 118, 240, { sit: 1, seat: 12, lean: 0.42, nod: 0.36, h1: [40, -24], h2: [30, -20] }); person('gambler', 318, 240, { face: -1, sit: 1, seat: 12, lean: 0.42, nod: 0.36, h1: [38, -34 - Math.abs(Math.sin(now * 3)) * 9], h2: [30, -20] }); person('man2', 160, 232, { k: 0.95, sit: 1, seat: 12, lean: 0.3, nod: 0.46 }); person('vimala', 262, 231, { face: -1, k: 0.98, sit: 1, seat: 12, nod: -0.02, breath: Math.sin(now) * 0.5, h1: [18, -20] }); oval(206, 240, 60, 11, '#7a3f34'); oval(206, 237, 60, 10.6, '#a8604a'); oval(206, 237, 50, 8, '#2f6b5a'); const u = u1(now * 0.36); for (let n = 0; n < 3; n++) { const q = Math.min(1, u * 1.7), x = lerp(250, 184 + n * 18, q), y = 234 + n % 2 * 3 - Math.abs(Math.sin(q * Math.PI * 2.5)) * 22 * (1 - q); put(x, y, 1, () => { box(-4.6, -4.6, 9.2, 9.2, '#fdf6e6', 1.6); for (const [a, b] of [[-1.8, -1.8], [1.8, 1.8], [0, 0]].slice(0, 1 + n)) oval(a, b, 1, 1, '#7a2f3a'); }, q * 9 + n); } for (const x of [150, 262]) for (let n = 0; n < 4; n++) oval(x, 238 - n * 2.4, 6, 2.4, n % 2 ? '#f0c25c' : '#d8a045'); });
    },
    /** 酒馆：扶起一个醉倒的人 */
    tavern({ s, now, p }) {
      const v = cam(p, now), up = ramp(s, 1.6, 4.4); S.room(v, now, { time: 'night', bed: 0, empty: 1, lamp: 0 });
      lens(v, 1, () => { for (const [x, k, c] of [[40, 1.6, '#92481c'], [76, 1.3, '#b8652f'], [350, 1.6, '#b8652f'], [386, 1.3, '#92481c']]) put(x, 234, k, () => { oval(0, -16, 15, 17, c); box(-7, -38, 14, 9, c, 2); limb([[-9, -38], [9, -38]], '#e0b060', 2.4); }); S.lampstand(312, 232, 1, now, 1); box(146, 206, 108, 7, '#8a5a34', 2); for (const x of [156, 244]) limb([[x, 212], [x, 238]], '#6d452a', 5); person('man2', 128, 240, { sit: 1, seat: 16, lean: lerp(0.95, 0.12, up), nod: lerp(0.6, -0.04, up), h1: [lerp(46, 26, up), -34], h2: [lerp(38, 22, up), -34] }); person('vimala', 270, 240, { face: -1, lean: 0.12, h1: [46, lerp(-40, -44, up)], h2: [24, -46], nod: 0.14 }); put(lerp(196, 214, up), 206, 1, () => { oval(0, -5, 6, 5, '#d8a045'); limb([[-6, -9], [6, -9]], '#f0c25c', 2); }); person('gambler', 90, 234, { k: 0.95, face: 1, sit: 1, seat: 16, nod: 0.12, h1: [20, -58], h2: undefined }); });
    },
    /** 妓院门口：看门人背过身；帘子后面，他坐着和她们说话 */
    curtain({ now, p }) {
      const v = cam(p, now); S.market(v, now, { time: 'night', stalls: 0 });
      lens(v, 1, () => { box(176, 60, 220, 178, '#7a4a66'); S.vault(168, 404, 60, 26, '#4b355e', '#3a294a', '#d8a045'); box(206, 108, 150, 126, '#ffcf8a'); glow(282, 170, 130, 0.6); g.save(); g.beginPath(); g.rect(206, 108, 150, 126); g.clip(); person('lady', 320, 234, { face: -1, sit: 1, seat: 18, nod: 0.24 }); person('lady4', 344, 230, { face: -1, k: 0.95, nod: 0.15 }); person('vimala', 262, 234, { sit: 1, seat: 18, h1: [27, -44 - Math.sin(now * 1.7) * 4] }); g.restore(); S.curtain(206, 108, 150, 126, now, { open: 0.82, c: '#b8506a', d: '#8f3a52' }); limb([[200, 236], [362, 236]], '#d8a045', 4); const t = p.turn > 0.5; person('porter', 142, 240, { face: t ? -1 : 1, nod: t ? 0.24 : 0, h1: [22, t ? -54 : -60], h2: t ? [12, -82] : undefined }); lamp(142 + (t ? -23 : 23), t ? 192 : 186, now); });
    },
    school({ now, p }) {
      const v = cam(p, now); plain(v, now, 'day');
      lens(v, 1, () => { mango(200, 232, 1.9, now); person('vimala', 200, 238, { sit: 1, seat: 10, legs: 'cross', nod: 0.12, h1: [27, -30 - Math.sin(now * 2) * 4], h2: [18, -22] }); [[112, 1], [146, 1], [262, -1], [296, -1], [78, 1], [330, -1]].forEach(([x, f], n) => { person('child', x, 244 + (n % 2) * 4, { k: 0.66, face: f, sit: 1, seat: 10, legs: 'cross', nod: n % 2 ? 0.25 : -0.12, h1: n === 1 ? [16, -92] : [26, -26 + Math.sin(now * 4 + n) * 3], h2: [20, -20] }); if (n !== 1) put(x + f * 17, 232 + (n % 2) * 4, 1, () => { poly([[-8, 0], [6, 0], [9, -9], [-5, -9]], '#8a5a34'); for (let q = 0; q < 2; q++) limb([[-4 + q, -2.6 - q * 3], [4 + q, -2.6 - q * 3]], '#f3e6c8', 1); }, 0, f); }); });
    },
    cross({ now, p }) { const v = cam(p, now); S.market(v, now, { shift: 180 }); lens(v, 1, () => { person('oldman', 96, 238, { h1: [27, -52] }); limb([[122, 186], [126, 238]], '#8a5a34', 3); person('woman', 56, 234, { h1: [20, -70 - Math.sin(now * 3) * 3] }); person('vimala', 192, 238, { face: Math.sin(now * 0.7) > 0 ? 1 : -1, h1: [22, -58] }); person('child', 244, 242, { k: 0.66, face: -1, h1: [18, -88 - Math.sin(now * 5) * 5], h2: [10, -84] }); person('farmer', 300, 238, { face: -1, h1: [18, -62], h2: [17, -60] }); person('licchavi2', 344, 235, { face: -1, h1: [20, -70 - Math.sin(now * 3 + 2) * 3] }); }); },
    /** 多出来的钱推回去 */
    trade({ now, p }) { const v = cam(p, now); S.market(v, now, { stalls: 0, shift: 90 }); lens(v, 1, () => { person('vimala', 122, 238, { lean: 0.12, h1: [lerp(34, 62, p.back), -48], h2: [24, -46] }); person('merchant', 286, 238, { face: -1, lean: 0.1, nod: 0.1, h1: [30, -50], h2: [22, -48] }); box(138, 196, 130, 8, '#a8693c', 2); box(142, 204, 122, 34, '#c98a4e'); for (let n = 0; n < 3; n++) box(144 + n * 5, 184 - n * 10, 34, 11, ['#c94a68', '#5b86b4', '#f3ead9'][n], 3); const x = lerp(196, 234, p.back); for (let n = 0; n < 9; n++) oval(x + (n % 3) * 8 - 8, 194 - Math.floor(n / 3) * 3, 5.4, 2.4, n % 2 ? '#f0c25c' : '#d8a045'); for (let n = 0; n < 3; n++) oval(188, 194 - n * 3, 5.4, 2.4, n % 2 ? '#f0c25c' : '#d8a045'); }); },
    /** 一路摇过去：商人堆里，大臣堆里 */
    merchants({ now, p }) { const v = cam(p, now); S.palace(v, now); lens(v, 1, () => { company(now, [['merchant', -66, 1], ['householder', -26, 1], ['vimala', 26, -1], ['sudatta', 68, -1]], 110, 238); for (let n = 0; n < 5; n++) oval(96 + (n % 3) * 7, 240 - Math.floor(n / 3) * 3, 5, 2.4, '#f0c25c'); company(now, [['minister', -64, 1], ['raja', -24, 1], ['vimala', 30, -1], ['householder2', 74, -1]], 416, 238); }); },
    warriors({ now, p }) { const v = cam(p, now), q = p.sheath; S.terrace(v, now, { time: 'dusk', lamps: 0 }); lens(v, 1, () => { person('warrior', 112, 238, { lean: lerp(0.14, 0, q), h1: [lerp(34, 18, q), lerp(-70, -40, q)] }); S.sword(112 + lerp(34, 18, q), 238 - lerp(70, 40, q), 52, lerp(0.7, 2.85, q)); person('warrior2', 300, 238, { face: -1, lean: lerp(0.14, 0, q), h1: [lerp(34, 18, q), lerp(-70, -40, q)] }); S.sword(300 - lerp(34, 18, q), 238 - lerp(70, 40, q), 52, lerp(-0.7, -2.85, q)); person('vimala', 206, 238, { face: -1, h1: [34, -56], h2: [-22, -56], breath: Math.sin(now) * 0.5 }); }); },
    brahmins({ now, p }) { const v = cam(p, now), q = p.low; S.garden(v, now, { pondAt: null }); lens(v, 1, () => { box(174, 230, 52, 8, '#b9805a', 2); S.blaze(200, 231, 26, 30, now); [['brahmin', 92, 1], ['priest', 134, 1], ['brahmin', 318, -1]].forEach(([w, x, f], n) => person(w, x, 240, { face: f, sit: 1, seat: 11, legs: 'cross', lean: lerp(-0.12, 0.2, q), nod: lerp(-0.34, 0.22, q), h1: q > 0.5 ? [20, -34] : [14, -14], h2: q > 0.5 ? [19, -32] : undefined, breath: Math.sin(now + n) * 0.5 })); person('vimala', 266, 240, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.1, h1: [25, -30 - Math.sin(now * 1.6) * 3] }); }); },
    princes({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'dusk' }); lens(v, 1, () => { throne(24, 230, 1); person('prince', 86, 238, { sit: 1, seat: 10, legs: 'cross', nod: 0.1 }); person('licchavi4', 128, 240, { sit: 1, seat: 10, legs: 'cross' }); person('vimala', 206, 238, { face: Math.sin(now * 0.8) > 0 ? 1 : -1, sit: 1, seat: 12, legs: 'cross', h1: [24, -34 - Math.sin(now * 1.7) * 3] }); [['lady', 286], ['lady3', 326], ['lady2', 366], ['lady5', 406]].forEach(([w, x], n) => person(w, x, 239 + (n % 2) * 4, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.04 + 0.05 * Math.sin(now + n) })); }); },
    /** 天上：帝释的宫殿慢慢散成云 */
    heaven({ now, p }) { const v = cam(p, now), q = p.gone; sky('dawn', v, now, { hills: null }); lens(v, 0.5, () => { fade(1 - q * 0.94, () => { S.mansion(200, 206, 1.35, { floors: 3 }); S.mansion(80, 210, 0.8, { floors: 2 }); S.mansion(320, 210, 0.8, { floors: 2 }); }); if (q > 0.05) for (let n = 0; n < 9; n++) cloud(60 + n * 34 + Math.sin(now * 0.4 + n) * 10, 200 - (n % 4) * 34 - q * 20, 0.9, 0.55 * q); }); lens(v, 1, () => { for (let n = -2; n < 9; n++) cloud(-60 + n * 78, 250 + (n % 2) * 9, 1.6); person('shakra', 258, 240, { face: -1, nod: 0.1 + 0.16 * q, h1: [18, -60], h2: [17, -58] }); person('nymph', 306, 238, { face: -1, k: 0.95 }); person('vimala', 160, 240, { h1: [32, lerp(-54, -86, q)], nod: -0.1 * q }); }); },
    /** 看门人坐在门槛上想：这么多种人都是他 */
    many({ now, p }) { const v = cam(p, now); S.manor(v, now, { time: 'dusk', open: 0.3 }); lens(v, 1, () => { [[250, 1], [286, -1], [322, 1], [358, -1], [394, 1]].forEach(([x, f], n) => { const a = cl(p.n - n); if (a < 0.02) return; fade(a, () => person('vimala', x, 236 - (1 - a) * 12, { k: 0.8, face: f, breath: Math.sin(now + n) * 0.5, h1: [[26, -52], [30, -70], [18, -58], [24, -40], [20, -74]][n] })); const hx = x + f * 0.8 * [26, 30, 18, 24, 20][n], hy = 236 + 0.8 * [-52, -70, -58, -40, -74][n]; fade(a, () => { if (n === 0) { oval(hx, hy, 6, 7, '#a8693c'); } else if (n === 1) S.sword(hx, hy, 34, f * 0.3); else if (n === 2) { for (let q = 0; q < 8; q++) oval(hx + Math.cos(q * 0.785) * 5.4, hy + 6 + Math.sin(q * 0.785) * 7, 1.6, 1.6, '#8a4a2a'); } else if (n === 3) put(hx, hy, 0.7, () => { box(-9, -5, 18, 11, '#8a5a34', 1); }); else S.lotus(hx, hy, 0.6); }); }); person('porter', 176, 240, { sit: 1, seat: 14, nod: 0.22 + 0.06 * Math.sin(now * 0.8), h1: [19, -58], h2: [22, -16] }); }); },
    shut({ now, p }) { const v = cam(p, now); S.manor(v, now, { open: 0 }); lens(v, 1, () => { person('porter', 176, 240, { face: 1, nod: -0.16 * p.look, h1: p.look > 0.4 ? [14, -84] : undefined, breath: Math.sin(now) * 0.6 }); oval(140, 242, 3, 2, '#c9a87a'); }); },
    queue({ now, p }) { const v = cam(p, now); S.manor(v, now); lens(v, 1, () => { person('porter', 292, 238, { face: -1, nod: 0.05, h1: [8, -90] }); for (let n = 0; n < 34; n++) S.mini(-60 - n * 15 + RN[n] * 8, 232 + (n % 3) * 3, 0.86, n * 3); [['raja', 216], ['minister', 176], ['prince', 138], ['brahmin', 98], ['merchant', 60], ['woman', 22], ['gambler', -30], ['gambler2', -68], ['farmer', -112]].forEach(([w, x], n) => person(w, x, 242, { step: n < 6 ? null : null, breath: Math.sin(now * 1.2 + n) * 0.7, nod: 0.03 * Math.sin(now + n), h1: w === 'gambler' ? [20, -46] : undefined, h2: w === 'gambler' ? [17, -44] : undefined })); }); },
    foam({ s, now, p }) {
      const v = cam(p, now), c = ramp(s, 4, 5.4), up = ramp(s, 1, 2.6); plain(v, now, 'day'); lens(v, 1, () => { S.river(234, 90, now); S.rock(134, 244, 1.1); person('woman', 150, 238, { sit: 1, seat: 14, lean: 0.2, nod: 0.16, h1: [52, lerp(-10, -40, up)], h2: [46, lerp(-9, -37, up)] }); const x = 202, y = lerp(228, 198, up), k = (1 - c) * lerp(0.6, 1, up); if (k > 0.03) for (let n = 0; n < 16; n++) { const t = RN[n] * TAU, r = RN[n + 20] * 14 * k; oval(x + Math.cos(t) * r, y - 6 * k + Math.sin(t) * r * 0.6, (3 + RN[n + 40] * 4) * k, (3 + RN[n + 40] * 4) * k, n % 3 ? '#fdfdfa' : '#e2f1f3'); } if (c > 0.2) { limb([[200, 199], [205, 197]], '#a87048', 8); for (let n = 0; n < 3; n++) { const u = u1(now * 0.6 + n / 3); oval(x + n * 2 - 2, y + 4 + u * 28, 1.4, 2.4, `rgba(226,244,248,${1 - u})`); } } for (let n = 0; n < 9; n++) oval(214 + n * 9, 240 + (n % 3) * 4, 6, 3, 'rgba(255,255,255,.8)'); });
    },
    bubble({ now, p }) {
      const v = cam(p, now); sky('pale', v, now, { hills: null }); lens(v, 1, () => { box(-1600, 170, 3600, 600, '#5aa0ac'); box(-1600, 170, 3600, 3, '#d9efe6'); for (let n = 0; n < 22; n++) { const x = -260 + RN[n] * 900, y = 184 + RN[n + 20] * 80; limb([[x, y], [x + 22, y]], 'rgba(230,248,246,.4)', 1.6); } const B1 = (x, y, r, a) => { oval(x, y, r, r, `rgba(226,246,250,${0.35 * a})`); g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = `rgba(250,255,255,${0.95 * a})`; g.lineWidth = 1.8; g.stroke(); oval(x - r * 0.35, y - r * 0.4, r * 0.24, r * 0.16, `rgba(255,255,255,${a})`, -0.6); }; for (let n = 0; n < 6; n++) { const u = u1(now * 0.2 + n / 6), x = 120 + n * 32, r = 5 + RN[n] * 9; if (u < 0.86) B1(x, 178 - r * 0.5 - cl(u * 2 - 0.7) * 26, r * cl(u * 3), 1); else for (let q = 0; q < 6; q++) { const t = (q / 6) * TAU, d = r + (u - 0.86) * 60; oval(x + Math.cos(t) * d, 150 - r * 0.5 + Math.sin(t) * d, 1.3, 1.3, `rgba(255,255,255,${1 - (u - 0.86) / 0.14})`); } } const big = 1 + 0.04 * Math.sin(now * 2); B1(214, 146, 24 * big, 1); });
    },
    mirage({ s, now, p }) {
      const v = cam(p, now), r = ramp(s, 0.6, 7); sky('day', v, now, { sun: [206, 28, 21], hills: ['#d8bf98', '#cfae80'], y: 196 }); lens(v, 1, () => { flat(206, '#e6c78c'); poly([[190, 206], [214, 206], [420, 420], [-60, 420]], '#f0d8a4'); const wx = lerp(238, 332, r), a = 1 - ramp(s, 5.6, 7.2); for (let n = 0; n < 6; n++) { const w = 58 - n * 6, q = Math.sin(now * 2.4 + n * 1.3) * 6; oval(wx + q, 214 + n * 3, w, 2.6, `rgba(120,190,214,${(0.75 - n * 0.06) * a})`); } for (const [x, k] of [[36, 0.7], [380, 0.9]]) { S.rock(x, 238, k, '#cdae7c', '#b08e5e'); } person('man2', lerp(110, 254, r), 242, { step: r < 0.98 ? now * 9 : null, lean: r < 0.98 ? 0.24 : 0.3, nod: r < 0.98 ? 0 : 0.36, h1: [30, -52], h2: [22, -46] }); for (let n = 0; n < 6; n++) curve(`rgba(255,250,230,${0.35 + 0.2 * Math.sin(now + n)})`, 1.6, () => { const x = 60 + n * 56; g.moveTo(x, 200); g.quadraticCurveTo(x + 6 * Math.sin(now * 2 + n), 188, x, 176); }); });
    },
    banana({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.8, 7.6) * 5; plain(v, now, 'day'); lens(v, 1, () => { const down = ramp(u, 4.1, 5); g.save(); g.translate(200, 106 + down * 124); g.rotate(-down * 0.5); g.scale(1, 1 - down * 0.55); g.translate(-200, -106); for (let n = 0; n < 7; n++) { const t = -Math.PI * (0.08 + 0.14 * n), w = Math.sin(now * 0.8 + n) * 3, d = n === 3 ? 0.7 : 1; shape(n % 2 ? '#6fb05e' : '#549a4e', () => { g.moveTo(200, 104); g.quadraticCurveTo(200 + Math.cos(t) * 50 - 12, 86 + Math.sin(t) * 60 * d, 200 + Math.cos(t) * 100 + w, 116 + Math.sin(t) * 62 * d); g.quadraticCurveTo(200 + Math.cos(t) * 52 + 12, 104 + Math.sin(t) * 40 * d, 200, 112); }); } g.restore();
        const L = Math.floor(u), f = u - L; const w0 = 26 - Math.min(5, u) * 4.6; if (w0 > 3.2) { shape('#b9cf8a', () => { g.moveTo(200 - w0, 240); g.quadraticCurveTo(200 - w0 * 0.8, 170, 200 - w0 * 0.62, 100); g.lineTo(200 + w0 * 0.62, 100); g.quadraticCurveTo(200 + w0 * 0.8, 170, 200 + w0, 240); }); limb([[200 - w0 * 0.3, 238], [200 - w0 * 0.2, 104]], '#97b369', 2); limb([[200 + w0 * 0.45, 238], [200 + w0 * 0.3, 104]], '#cfe0a4', 2); } else { oval(200, 236, 14, 4, '#6f8a50'); glow(200, 170, 40, 0.35, '255,250,220'); } for (let n = 0; n <= Math.min(4, L); n++) { const q = n < L ? 1 : f, d = n % 2 ? 1 : -1; if (q < 0.02) continue; const lean = q * (1.05 + n * 0.09); put(200 + d * (24 - n * 3), 240, 1, () => shape(n % 2 ? '#a8c47a' : '#c4d898', () => { g.moveTo(-6, 0); g.quadraticCurveTo(-4 + d * 10, -60, d * 4, -128 + n * 8); g.quadraticCurveTo(6 + d * 14, -60, 7, 0); }), d * lean); } if (w0 <= 3.2) limb([[200, 238], [200, 232]], '#97b369', 3); person('farmer', 118, 242, { lean: 0.14, nod: 0.1, h1: [48, -56 - Math.sin(now * 2) * 10], h2: [40, -44] }); });
    },
    /** 山谷里喊一声，过一会儿回来一声；喊的是一群小鸟似的光点 */
    echo({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { snow: 1, sun: [214, 146, 18], y: 226 }); lens(v, 1, () => { shape('#6a5068', () => { g.moveTo(-1500, 176); g.lineTo(110, 176); g.quadraticCurveTo(136, 178, 132, 210); g.lineTo(150, 420); g.lineTo(-1500, 420); }); shape('#54405a', () => { g.moveTo(330, 420); g.lineTo(318, 200); g.lineTo(334, 96); g.lineTo(380, 60); g.lineTo(1900, 40); g.lineTo(1900, 420); }); person('man', 82, 176, { lean: 0.12, nod: -0.1, h1: [14, -84], h2: [10, -80] }); const T0 = u1(now * 0.2); for (let n = 0; n < 9; n++) { const u = T0 - n * 0.012, go = cl(u / 0.45), bk = cl((u - 0.5) / 0.45), y = 100 + (n % 5) * 8 - 16; if (u > 0 && go < 1) oval(lerp(104, 318, go), y - Math.sin(go * Math.PI) * 18, 3.2, 2, `rgba(255,236,176,${0.95 * Math.sin(Math.PI * go) + 0.05})`); if (bk > 0 && bk < 1) oval(lerp(318, 104, bk), y + 10 + Math.sin(bk * Math.PI) * 14, 2.6, 1.6, `rgba(214,226,255,${0.7 * Math.sin(Math.PI * bk)})`); } });
    },
    bolt({ s, now, p }) {
      const v = cam(p, now), hit = (t) => ramp(s, t, t + 0.25) * (1 - ramp(s, t + 0.35, t + 1.5)), a = Math.max(hit(1.6), hit(5.2)); S.vaishali(v, now, { time: 'night', folk: 0 }); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) cloud(-200 + n * 104, 14 + (n % 3) * 18, 1.9, 0.96, '52,54,92'); if (a > 0.02) { const P1 = [[226, 24], [204, 62], [222, 76], [190, 118], [208, 130], [184, 172]]; glow(206, 90, 190, 0.6 * a, '210,220,255'); limb(P1, `rgba(236,240,255,${a})`, 4.4); limb([[222, 76], [246, 104], [240, 124]], `rgba(236,240,255,${a * 0.8})`, 2.6); } });
    },
    /** 四样东西借住在一座小房子里：土、水、火、风 */
    inn({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dusk', '#8a7f5c'); lens(v, 1, () => { box(132, 96, 136, 142, '#f0d3a4'); box(248, 96, 20, 142, '#d2ae7c'); S.vault(124, 276, 96, 26, '#b0563c', '#8f4530'); const W = [[166, 158], [226, 158], [166, 226], [226, 226]]; W.forEach(([x, y], n) => { S.arch(x, y, 24, 56, '#5f3a44'); g.save(); g.beginPath(); g.rect(x - 20.5, y - (n === 2 ? 40 : 56), 41, n === 2 ? 39 : 55); g.clip(); if (n === 0) { oval(x, y + 2, 26, 22, '#a8784a'); oval(x - 5, y - 5, 13, 9, '#c4935f'); limb([[x + 4, y - 19], [x + 4, y - 29]], '#6fae5c', 2.4); oval(x + 8, y - 30, 5, 2.6, '#6fae5c', -0.4); } else if (n === 1) { box(x - 26, y - 25 + Math.sin(now * 1.6) * 1.6, 52, 40, '#4fa3b4'); for (let q = 0; q < 3; q++) curve('#bfe6ea', 1.8, () => { const yy = y - 18 + q * 8, w = Math.sin(now * 2 + q) * 3; g.moveTo(x - 20, yy); g.quadraticCurveTo(x - 8, yy - 5 + w, x, yy); g.quadraticCurveTo(x + 8, yy + 5 - w, x + 20, yy); }); } else if (n === 2) S.blaze(x, y, 26, 36, now); else { S.arch(x, y, 24, 56, '#8fbfc4'); for (let q = 0; q < 4; q++) { const u = u1(now * 0.45 + q / 4); curve(`rgba(255,255,255,${0.9 * Math.sin(Math.PI * u)})`, 2.2, () => { const x0 = x - 26 + u * 26, yy = y - 42 + q * 10; g.moveTo(x0, yy); g.quadraticCurveTo(x0 + 9, yy - 5, x0 + 19, yy); }); oval(x - 20 + u * 40, y - 12 - q * 9, 3.4, 1.7, '#7fae5c', u * 6); } } g.restore(); limb([[x - 25, y], [x + 25, y]], '#b0563c', 4); }); mango(60, 238, 0.9, now); mango(346, 238, 1, now); });
    },
    well({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk', ground: '#a08a64' }); lens(v, 1, () => { limb([[156, 236], [162, 120]], '#6d4a34', 7); limb([[246, 238], [236, 132]], '#6d4a34', 7); limb([[152, 122], [250, 132]], '#7d5840', 6); const w = Math.sin(now * 1.1) * 3; limb([[200, 126], [200 + w, 176]], '#d9c39a', 2); put(200 + w, 176, 1, () => { poly([[-10, 0], [10, 0], [7, 17], [-7, 17]], '#8a5a34'); limb([[-10, 5], [10, 5]], '#c9a26a', 1.6); }, w * 0.03); shape('#8f8274', () => { g.moveTo(150, 208); g.quadraticCurveTo(146, 232, 156, 248); g.lineTo(246, 250); g.quadraticCurveTo(254, 230, 246, 212); g.lineTo(226, 214); g.lineTo(218, 222); g.lineTo(206, 212); }); oval(196, 210, 46, 9, '#6d6258'); oval(196, 211, 38, 6.4, '#241f2c'); for (const [x, y, m] of [[164, 226, 18], [188, 236, 22], [218, 230, 18], [228, 244, 16], [168, 244, 18]]) limb([[x - m / 2, y], [x + m / 2, y + 1]], '#6d6258', 2); limb([[214, 218], [220, 232], [213, 240], [220, 250]], '#453c3a', 2.4); const u = u1(now * 0.3); put(236 + u * 10, 216 + u * u * 34, 1, () => S.rock(0, 0, 0.24, '#8f8274', '#6d6258'), u * 5); S.rock(262, 252, 0.5, '#8f8274', '#6d6258'); S.rock(132, 252, 0.4, '#8f8274', '#6d6258'); for (const x of [146, 250, 160]) limb([[x, 250], [x - 4, 238], [x + 3, 250], [x + 6, 240]], '#7f8a56', 2); });
    },
    village({ now, p }) { const v = cam(p, now); S.market(v, now, { time: 'dusk', poor: 1 }); lens(v, 1, () => { for (let n = -1; n < 5; n++) { const x = n * 112 + 8 + RN[n + 19] * 14 + 32, h = (62 + RN[n + 49] * 16) * 0.62, w = 9 + 7 * Math.sin(now * 0.9 + n * 2); poly([[x, 224 - h], [x - w, 226 - h], [x - w, 229], [x, 225]], '#8a6a48'); } for (let n = 0; n < 10; n++) { const u = u1(RN[n] + now * 0.14); oval(-60 + u * 560, 226 + RN[n + 9] * 22 - Math.abs(Math.sin(u * 14)) * 9, 4, 2, ['#c99a5a', '#a8784a'][n % 2], u * 14); } oval(196, 246, 11, 6, '#92481c'); box(204, 241, 8, 8, '#7a3a18', 2); }); S.dusky(0.5); },
    wick({ now, p }) { const v = cam(p, now); S.room(v, now, { time: 'night', bed: 0, empty: 1, lamp: 0 }); lens(v, 1, () => { box(160, 206, 80, 7, '#6d452a', 2); for (const x of [168, 232]) limb([[x, 212], [x, 238]], '#5a3822', 5); S.oil(200, 204, 2.1, now, p.on); if (p.on < 0.4) for (let n = 0; n < 3; n++) curve(`rgba(220,214,236,${0.5 * (0.4 - p.on) * 2.4})`, 1.8, () => { const w = Math.sin(now * 1.4 + n) * 4; g.moveTo(215, 172); g.bezierCurveTo(212 + w, 156, 222 - w, 146, 214 + n * 3, 128 - n * 6); }); }); S.dusky(0.9 * (1 - p.on)); },
    /** 三件小事：一碗饭，一句忍住的话，一个安静的早晨 */
    deeds({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { person('woman2', 14, 238, { lean: 0.12, h1: [36, -52], h2: [30, -50] }); person('poorman', 78, 238, { face: -1, lean: 0.12, h1: [28, -48], h2: [22, -46] }); bowl(49, 190, 0.8, 1); person('man2', 178, 238, { lean: 0.16, h1: [32, -72 - Math.sin(now * 5) * 4], h2: [26, -40] }); person('man', 240, 238, { face: -1, nod: 0.26, h1: [11, -76], h2: [14, -44] }); mango(368, 234, 1.2, now); S.seated('bhikkhu', 368, 240, { nod: 0.1, h1: [14, -14] }); for (const [x, y] of [[49, 180], [230, 160], [374, 186]]) glow(x, y, 40, 0.6); }); },
    /** 全城一点一点的亮光升起来，合成一团 */
    gather({ now, p }) { const v = cam(p, now), q = p.up; S.vaishali(v, now, { time: 'night', folk: 0 }); lens(v, 1, () => { for (let n = 0; n < 46; n++) { const u = u1(RN[n + 7] + now * 0.09), x0 = -40 + RN[n + 57] * 480, e = u * u, x = lerp(x0, 200, e), y = lerp(214 - RN[n + 107] * 30, 64, u); oval(x, y, 1.6 + RN[n] * 1.6, 1.6 + RN[n] * 1.6, `rgba(255,232,170,${q * Math.min(1, 5 * u) * (1 - e * 0.5)})`); } buddha(200, 62, now, { r: 6 + 18 * q, a: 0.3 + 0.7 * q, bright: 0.6 + 0.7 * q }); }); },
    depart({ now, p }) { const v = cam(p, now); S.manor(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { person('porter', 300, 238, { face: -1, nod: 0.04 }); for (let n = 0; n < 20; n++) S.mini(-40 - n * 19 - u1(now * 0.05) * 19 + RN[n] * 5, 233 + (n % 3) * 3 - Math.abs(Math.sin(now * 4 + n)) * 1.4, 0.86, n * 3 + 2); [['farmer', 30], ['gambler', 76], ['woman', 118], ['minister', 160], ['raja', 204]].forEach(([w, x], n) => { const xx = x - ((now * 7) % 44); person(w, xx, 243, { face: -1, step: now * 4.4 + n * 1.5, nod: 0.12 }); glow(xx - 2, 182, 20, 0.55, '255,236,180'); }); }); },
    close({ s, now, p }) { const v = cam(p, now), q = ramp(s, 0.6, 3.4); S.manor(v, now, { time: 'night', open: 1 - q }); lens(v, 0.6, () => { glow(6, 150, 120, 0.6 * ramp(s, 3.6, 6.5), '255,214,130'); }); lens(v, 1, () => { person('porter', 184, 240, { face: s > 4 ? -1 : 1, h1: s > 4 ? [24, -56] : [lerp(34, 40, q), -58], h2: s > 4 ? undefined : [30, -54], nod: 0 }); if (s > 4) lamp(160, 190, now); }); },
  };
  for (const k of ['sick', 'room', 'king', 'sit', 'end', 'door']) own[k] = chamber;
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
