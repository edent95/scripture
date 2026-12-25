// 《约翰福音》第 4 章，「讲成故事」的写法：正午一个人来打水的撒玛利亚女人，后来她丢下水罐跑回城；后半章是赶来迦拿求救的大臣。
// 耶稣只画成一团光。井边、井底、城门、两座山、青麦田、迦拿的院子、下湖边的路、水池都画在这里，其余用 gospel-stage。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const START = {
  north: { cx: 120, cy: 130, z: 0.8, x: 30 },
  well: { cx: 150, cy: 110, z: 0.72, jx: 420, jh: 104, wx: -330, bk: 0, br: 1, mx: -300, off: 0 },
  shaft: { cx: 200, cy: 110, z: 1, b: 0 },
  jacob: { cx: 200, cy: 130, z: 0.85 },
  days: { cx: 170, cy: 130, z: 0.95 },
  spring: { cx: 200, cy: 150, z: 1.1, up: 0 },
  doors: { cx: 0, cy: 150, z: 1.25 },
  mount: { cx: 200, cy: 120, z: 0.75, sx: 200, sa: 0 },
  run: { cx: 220, cy: 150, z: 1.2 },
  gate: { cx: 200, cy: 130, z: 0.85, wx: 470, st: 0 },
  field: { cx: 180, cy: 130, z: 0.85, u: 0, pale: 0 },
  sow: { cx: 200, cy: 130, z: 0.9 },
  market: { cx: 200, cy: 130, z: 1 },
  home: { cx: 180, cy: 130, z: 0.9 },
  cana: { cx: 160, cy: 130, z: 0.8, ox: 500, kn: 0, br: 1 },
  descent: { cx: 160, cy: 120, z: 0.8, d: 0, sx: 620, x: 60 },
  room: { cx: 200, cy: 130, z: 1, up: 0, fx: 460 },
  pool: { cx: 200, cy: 120, z: 0.8 },
};
/** 同 people.js 的 chain，但离开再回到同一个布景时，人留在上次的地方（给这一回另起一个名字「布景~次数」） */
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['往北回加利利去', 'north', 7, { x: 200, cx: 190, cy: 148, z: 1.1 }],
  ['「他必须经过撒玛利亚。」', 'mount', 7, { cx: 200, cy: 134, z: 0.95, solo: 1 }],
  ['走到这里，耶稣累了', 'well', 8, { cx: 240, cy: 150, z: 1.2, jx: 292, jh: 74 }],
  ['城门那边走来一个女人', 'well', 8, { cx: -50, cy: 150, z: 1.25, wx: -60, w: 'head', heat: 0 }],
  ['她的脚步慢了一下', 'well', 7, { cx: 170, cy: 156, z: 1.3, wx: 62 }],
  ['把绳子系到了桶上', 'well', 7, { cx: 146, cy: 180, z: 2.3, wx: 128, w: 'tie' }],
  ['「请给我水喝。」', 'well', 6, { cx: 276, cy: 186, z: 2.3, w: 'tie' }],
  ['她的手停住了', 'well', 7, { cx: 140, cy: 168, z: 2.8, w: 'freeze' }],
  ['怎么向我一个撒玛利亚女人要水喝呢', 'well', 7, { cx: 214, cy: 168, z: 1.65, w: 'ask' }],
  ['他要喝水，就只能喝她这只罐子里的', 'well', 7, { cx: 96, cy: 224, z: 3, w: 'stand' }],
  ['你要是知道上帝的恩赐', 'well', 8, { cx: 258, cy: 178, z: 2, w: 'stand', br: 1.2 }],
  ['她探头往井里看', 'shaft', 8, { cy: 640, z: 1.35 }],
  ['她把桶放了下去', 'shaft', 9, { b: 1, cy: 640, z: 1.2 }],
  ['我们的祖先雅各把这口井留给我们', 'jacob', 7, { cx: 206, cy: 152, z: 1.25 }],
  ['昨天来过，今天又来', 'days', 8, { cx: 200, cy: 150, z: 1.25 }],
  ['谁喝了我给他的水，就永远不渴', 'spring', 8, { up: 1, cx: 204, cy: 172, z: 1.5 }],
  ['请把这水给我', 'well', 7, { cx: 206, cy: 172, z: 1.8, w: 'plead' }],
  ['「去，叫你丈夫', 'well', 6, { cx: 282, cy: 178, z: 2.4, w: 'pull', br: 1 }],
  ['桶刚拉到井口', 'well', 6, { cx: 190, cy: 208, z: 3, w: 'pull', bk: 1 }],
  ['后面的话，她没有说', 'well', 6, { cx: 138, cy: 164, z: 2.5, w: 'pull', nod: 0.3 }],
  ['你有过五个丈夫', 'doors', 9, { cx: 420, cy: 156, z: 1.25 }],
  ['桶碰在石头上，响了一声', 'well', 7, { cx: 176, cy: 196, z: 2.6, w: 'pull', bk: 0.9, knock: 1 }],
  ['等下一句。她等着挨骂', 'well', 6, { cx: 200, cy: 140, z: 1.05, w: 'shame', knock: 0, nod: 0.45 }],
  ['第一次好好地看着他', 'well', 6, { cx: 142, cy: 162, z: 2.9, w: 'stand', nod: -0.04 }],
  ['她指着井后面的山', 'well', 8, { cx: 210, cy: 98, z: 0.95, w: 'point' }],
  ['那她该去哪里', 'mount', 7, { cx: 200, cy: 158, z: 1.45, solo: 0 }],
  ['既不在这座山上，也不在耶路撒冷', 'mount', 8, { cx: 200, cy: 124, z: 0.78 }],
  ['「我就是，正在和你说话的这一个。」', 'well', 8, { cx: 236, cy: 166, z: 1.45, w: 'awe', br: 1.2 }],
  ['路上传来说话声', 'well', 7, { cx: 60, cy: 152, z: 1.2, mx: 0, men: 1, br: 1.1, w: 'awe' }],
  ['没有人问「你要什么」', 'well', 7, { cx: -20, cy: 164, z: 2.2, glance: 1 }],
  ['拔腿就跑', 'well', 7, { cx: 20, cy: 152, z: 1.2, wx: -330, w: 'run', glance: 0 }],
  ['水罐还在井边', 'well', 6, { cx: 100, cy: 222, z: 3, w: 'gone' }],
  ['头巾滑到肩上', 'run', 8, { cx: 200, cy: 150, z: 1.55 }],
  ['城门口坐着许多人', 'gate', 8, { cx: 190, cy: 146, z: 1.15, wx: 262 }],
  ['一个人站了起来，又一个', 'gate', 8, { cx: 180, cy: 146, z: 1.1, st: 1, call: 2 }],
  ['「拉比，请吃吧。」', 'well', 7, { cx: 236, cy: 166, z: 1.7, mx: 236, men: 2, w: 'gone', br: 1 }],
  ['莫非有人拿东西给他吃了', 'well', 7, { cx: 150, cy: 184, z: 2.1, men: 3 }],
  ['彼得抬起眼睛', 'field', 9, { cx: 200, cy: 144, z: 1.15, u: 1, pale: 1, look: 1 }],
  ['一个人撒种，另一个人收割', 'sow', 8, { cx: 200, cy: 146, z: 1.15 }],
  ['彼得刚从那座城里回来', 'market', 7, { cx: 206, cy: 152, z: 1.5 }],
  ['许多撒玛利亚人信了', 'well', 7, { cx: 180, cy: 146, z: 1.1, men: 4, w: 'back', wx: 214, br: 1.2 }],
  ['同一只碗，从这双手传到那双手', 'home', 8, { cx: 190, cy: 176, z: 2 }],
  ['那女人坐在门边', 'home', 7, { cx: 100, cy: 146, z: 1.1, more: 1 }],
  ['我们亲自听见了', 'home', 7, { cx: 22, cy: 174, z: 2.4, turn: 1 }],
  ['第三天一早', 'well', 8, { cx: 120, cy: 146, z: 1.15, men: 5, w: 'fetch', wx: 70, time: 'dawn' }],
  ['他又来到迦拿', 'cana', 7, { cx: 54, cy: 162, z: 1.35 }],
  ['一个大臣赶到了', 'cana', 7, { cx: 258, cy: 156, z: 1.5, ox: 252 }],
  ['「回去吧，你的儿子活着。」', 'cana', 7, { cx: 172, cy: 168, z: 1.8, br: 1.2 }],
  ['他站了一会儿', 'cana', 9, { cx: 330, cy: 150, z: 1.2, ox: 560, empty: 0, leave: 1 }],
  ['路一直往下，通到湖边', 'descent', 9, { d: 1, cx: 180, cy: 134, z: 0.95, x: 170 }],
  ['有几个人朝他跑过来', 'descent', 7, { sx: 262, cx: 230, cy: 156, z: 1.4 }],
  ['他抓住第一个人的胳膊', 'descent', 7, { sx: 216, cx: 194, cy: 172, z: 2.5, grab: 1 }],
  ['他跑了起来', 'descent', 7, { grab: 0, race: 1, cx: 230, cy: 154, z: 1.25 }],
  ['两只手捧着碗，正在喝水', 'room', 8, { up: 1, drink: 1, fx: 292, cx: 214, cy: 174, z: 1.9 }],
  ['在耶路撒冷，有一个水池', 'pool', 9, { cx: 190, cy: 152, z: 1.3 }],
]);

const base = (K) => {
  const { g } = K, L = (from, cloth, shade, more) => ({ ...GOSPEL_FOLK[from], top: cloth, cloth, shade, ...more }), F = K; void F;
  const SAM = { skin: '#a26a44', hair: '#2a1a18', top: '#c0744a', edge: '#e8cf9a', cloth: '#c0744a', shade: '#985835', sash: '#4f7f8f', gown: 1 };
  const S = bibleStage(K, { ...GOSPEL_FOLK, samopen: SAM, samaritan: { ...SAM, wrap: '#8fc4c6', band: '#2f6472' }, /* 头巾原来的颜色太像肤色，这里换成青的 */ official: L('rich', '#6a3f8a', '#50306a', { hair: '#2a1c1a', beard: '#2a1c1a', sash: '#f0b451', edge: '#f4cf7d', turban: '#e6c77a' }), pale1: L('hired', '#efe6d0', '#cbbf9f', { top: '#efe6d0', gown: 1, beard: '#3a2a22', sash: '#8a9a55' }), pale2: L('motherlaw', '#f3ecdc', '#d0c6ae', { hair: '#2a1a18', wrap: '#e6dcc4', band: '#c0744a', sash: '#c0744a' }), pale3: L('elder', '#f1ead8', '#cdc3a8', { sash: '#5f7f8f' }), pale4: L('hired2', '#ece2c8', '#c6ba98', { top: '#ece2c8', gown: 1, sash: '#a8503f' }), jac: L('elder', '#5f8fae', '#456f8c', { wrap: '#c5d6e0', band: '#456f8c' }), mum: L('motherlaw', '#4f7f9f', '#3b617b', { hair: '#2a1a18', wrap: '#c5d8e4', band: '#3b617b', edge: '#f4cf7d' }) });
  const X = gospelStage(S, K), { A, tone, mix } = X, { poly, limb, box, oval, glow, fade, put, lens, person, cam, wash, sky, jar, sheep, palm, flat, rock, bush } = S;
  const fr = (x) => ((x % 1) + 1) % 1, stepOf = (x, on) => (on ? x * 0.15 : null);
  const bucket = (x, y, k = 1, tilt = 0) => put(x, y, k, () => { limb([[-9, -16], [0, -27], [9, -16]], '#5a3d2c', 1.8); poly([[-10, -17], [10, -17], [7.5, 0], [-7.5, 0]], '#8a6040'); limb([[-10, -17], [10, -17]], '#c49a6a', 2.4); limb([[-8.6, -8], [8.6, -8]], '#5a3d2c', 1.8); }, tilt);
  /** 一片麦子：cols 秆两色 + 穗 */
  const corn = (x0, x1, y, h, now, cols, gap = 8) => { for (let x = x0; x < x1; x += gap) { const i = Math.abs(Math.round(x / gap)) % 200, k = 0.85 + RN[i] * 0.3, w = Math.sin(now * 1.3 + x * 0.03) * 5 * k, yy = y + RN[i + 50] * 6; limb([[x, yy], [x + w * 0.4, yy - h * k * 0.5], [x + w, yy - h * k]], cols[i % 2], 2.6); oval(x + w, yy - h * k - 4, 2.6, 6, cols[2], 0.2); } };
  const GREEN = ['#7f9f45', '#94b055', '#b5c56a'];
  const hillTown = (x, y, k, time) => put(x, y, k, () => { for (const [u, d, w, h] of [[-120, 6, 50, 40], [-74, -4, 46, 48], [-30, -10, 52, 60], [22, -6, 46, 46], [66, 6, 50, 40], [-98, 22, 44, 30], [-10, 16, 50, 34], [44, 24, 44, 30]]) A.block(u, d + 20, w, h, { time, door: 1, seed: Math.abs(u) + 3, dome: h > 55 }); box(-134, 26, 262, 26, tone('#cdb184', time)); for (let n = 0; n < 11; n++) box(-134 + n * 24, 20, 14, 8, tone('#cdb184', time)); box(-16, 24, 26, 28, tone('#5a463c', time), 8); });

  // ── 井边 ──
  function plain(v, now, time) {
    sky(time, v, now, { sun: time === 'noon' ? [206, 0, 19] : [60, 150, 20], hills: [tone('#a5a08c', time), tone('#9a9a72', time)], y: 178 });
    lens(v, 0.34, () => { poly([[120, 200], [190, 128], [250, 84], [318, 58], [372, 66], [430, 112], [520, 150], [640, 200]], tone('#a39a68', time)); poly([[318, 58], [372, 66], [430, 112], [520, 150], [640, 200], [380, 200], [350, 120]], tone('#8a8257', time)); for (let n = 0; n < 14; n++) bush(180 + RN[n] * 320, 190 - RN[n + 20] * 70, 0.35, tone('#7f8a50', time)); for (let n = 0; n < 4; n++) box(312 + n * 13, 50 + (n % 2) * 3, 7, 14, tone('#e2d2ac', time)); box(306, 62, 58, 5, tone('#e2d2ac', time)); });
    lens(v, 0.5, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 204 - 26 * Math.exp(-(((x + 110) / 150) ** 2))]); q.push([1900, 900]); poly(q, tone('#b5ae6c', time)); hillTown(-110, 158, 0.72, time); });
    lens(v, 0.8, () => { box(-1600, 212, 3600, 900, tone('#8fa650', time)); corn(-760, 1100, 230, 30, now, GREEN.map((c) => tone(c, time)), 11); poly([[-1600, 236], [1900, 236], [1900, 900], [-1600, 900]], tone('#a9a45e', time)); });
    lens(v, 1, () => { flat(234, tone('#d8bf8e', time)); limb([[-1600, 235], [1900, 235]], tone('#a89660', time), 2.4); for (let n = 0; n < 70; n++) oval(-760 + RN[n] * 1900, 240 + RN[n + 60] * 60, 4 + RN[n + 90] * 10, 1.5 + RN[n + 90] * 1.4, tone(n % 2 ? '#bfa474' : '#ead6ac', time)); for (let n = 0; n < 40; n++) { const x = -640 + RN[n] * 1640; limb([[x, 240], [x + Math.sin(now + n) * 1.5, 230]], tone('#9aa050', time), 2); } X.olive(442, 240, 1.15, now, time); rock(-150, 252, 1, tone('#b7a184', time), tone('#94805f', time)); });
  }
  const WELL = 206, Y = 250;
  function well({ s, now, p, B }) {
    const q = B.p, v = cam(p, now), time = q.time ?? 'noon', w = q.w, men = q.men ?? 0; plain(v, now, time);
    lens(v, 1, () => {
      const wx = p.wx, mv = s < 3 && Math.abs(wx - q.wx) > 2, st = stepOf(wx, mv), rimW = wx > 60 && wx < 260 ? 0.45 : 0.1, O = { rim: rimW * (time === 'dawn' ? 0 : 1), rimC: LIGHT.rim, breath: Math.sin(now * 1.4) * 0.5 }, nod = q.nod ?? 0;
      // 远一点的人
      if (men === 4) { A.crowd(-190, 420, 236, 26, now, { k: 1.8, seed: 23, spread: 3 }); }
      // 耶稣坐在井边的石头上
      box(p.jx - 24, 238, 48, 14, '#a89078', 4); if (men !== 5) X.jesus(p.jx, p.jh < 90 ? 243 : 252, now, { h: p.jh, bright: p.br, lean: q.heat ? 0.12 : -0.08 });
      if (men === 4) { [['pale3', 262, -1], ['pale1', 334, -1], ['pale2', 366, -1], ['pale4', 150, 1], ['pale1', 116, 1], ['man2', 82, 1]].forEach(([c, x, f], n) => person(c, x, 252 + (n % 2) * 6, { face: x > p.jx ? -1 : 1, nod: 0.06, rim: 0.3, rimC: LIGHT.rim, h1: n % 3 === 0 ? [20, -58] : undefined })); person('peter', -14, 256, { face: 1 }); person('andrew', 28, 252, { face: s > 2 ? -1 : 1 }); }
      // 她在井后面 / 井前面
      const woman = (who, o) => person(who, wx, Y + 2, { face: 1, ...O, ...o }); const jarX = 98;
      if (w === 'head') { woman('samaritan', { step: st, h1: [9, -112], h2: [19, -34], nod: 0.03 }); bucket(wx + 20, Y - 8, 0.85); jar(wx + 1, Y - 102 - (st === null ? 0 : Math.abs(Math.cos(st)) * 1.6), 0.95, '#b8683c'); }
      else if (w !== 'gone' && w !== 'run' && w !== 'back' && w !== 'fetch' && w) jar(jarX, 254, 1, '#b8683c');
      if (w === 'gone' || w === 'run' || men === 4) jar(jarX, 254, 1, '#b8683c');
      if (w === 'tie') { const t = Math.sin(now * 3) * 3; woman('samaritan', { lean: 0.2, nod: 0.24, step: st, h1: [27, -47 + t], h2: [30, -42 - t] }); limb([[wx + 27, Y - 44 + t], [wx + 22, Y - 20], [wx + 6, Y - 4], [wx - 8, Y]], '#d9c39a', 2.2); bucket(wx + 32, Y - 12, 0.95); }
      if (w === 'freeze') { woman('samaritan', { lean: 0.08, nod: s < 2.4 ? 0.02 : -0.02, face: s > 1.6 && s < 3.2 ? -1 : 1, h1: [25, -48], h2: [28, -44] }); if (!(s > 1.6 && s < 3.2)) bucket(wx + 30, Y - 14, 0.95); else bucket(wx - 30, Y - 14, 0.95); }
      if (w === 'ask' || w === 'stand') bucket(wx + 32, Y + 4, 0.95);
      if (w === 'ask') woman('samaritan', { h1: [24, -66 + Math.sin(now * 2.4) * 3], h2: [12, -46], nod: 0.02 }); if (w === 'stand') woman('samaritan', { nod, h1: [10, -46] }); if (w === 'heart') woman('samaritan', { nod: 0.18, h1: [9, -64], h2: [12, -60] }); if (w === 'plead') woman('samaritan', { lean: 0.12, h1: [32, -62], h2: [29, -58], rim: 0.7 }); if (w === 'shame') woman('samaritan', { nod, lean: 0.08, h1: [11, -47], h2: [13, -45] }); if (w === 'point') woman('samaritan', { nod: -0.1, h1: [30, -100], h2: [8, -46] }); if (w === 'awe') woman('samaritan', { lean: men ? 0 : -0.04, h1: [9, -66], rim: 0.9 });
      if (w === 'pull') { const y = lerp(26, -40, p.bk), k = q.knock ? Math.sin(now * 9) * Math.exp(-s * 0.7) * 0.3 : 0; woman('samaritan', { nod: nod || 0.12, lean: 0.12, h1: [36, -58], h2: [32, -50] }); limb([[wx + 40, Y - 56], [WELL - 14, Y - 40], [WELL - 6, Y - 34]], '#d9c39a', 2.2); if (p.bk <= 0.75) { g.save(); g.beginPath(); g.rect(-900, -900, 2600, 900 + Y - 34); g.clip(); limb([[wx + 40, Y - 56], [WELL - 12, Y + y - 26]], '#d9c39a', 2.2); bucket(WELL - 12 + k * 20, Y + y, 1.05, k); g.restore(); } if (p.bk > 0.5 && p.bk <= 0.75) for (let n = 0; n < 5; n++) { const u = fr(now * 0.7 + n * 0.2); oval(WELL - 18 + n * 3.4, Y + y + u * u * 20, 1.2, 2.4, `rgba(150,206,224,${1 - u * 0.5})`); } }
      S.well(WELL, 262, 1.4);
      if (w === 'pull' && p.bk > 0.75) { const k = q.knock ? Math.sin(now * 9) * Math.exp(-s * 0.7) * 0.3 : 0; bucket(WELL - 12 + k * 20, Y - 24, 1.05, k); limb([[wx + 40, Y - 56], [WELL - 12 + k * 14, Y - 52]], '#d9c39a', 2.2); for (let n = 0; n < 5; n++) { const u = fr(now * 0.6 + n * 0.2); oval(WELL - 19 + n * 3.4, Y - 23 + u * u * 26, 1.2, 2.6, `rgba(150,206,224,${1 - u * 0.4})`); } }
      if (w === 'run') { person('samaritan', wx, Y + 8, { face: -1, step: wx * 0.13, lean: 0.24, h1: [22, -62], h2: [-18, -54] }); }
      if (w === 'back') { person('samaritan', wx + 28, 266, { face: 1, rim: 0.5, rimC: LIGHT.rim, h1: [24, -64], nod: 0.02 }); }
      if (w === 'fetch') { person('samaritan', wx, 256, { face: 1, step: st, h1: [24, -62], nod: 0.02 }); jar(jarX + 26, 256, 1, '#b8683c'); [['pale2', -40], ['woman2', -78], ['widowp', -120]].forEach(([c, o], n) => { person(c, wx + o, 254 + (n % 2) * 5, { face: 1, step: stepOf(wx + o + n * 9, mv), h1: n < 2 ? [9, -112] : [20, -60] }); if (n < 2) jar(wx + o + 1, 254 + (n % 2) * 5 - 104, 0.9, n ? '#a85c34' : '#c98a5a'); }); }
      if (q.heat) for (let n = 0; n < 4; n++) { const y = 206 - fr(now * 0.16 + n * 0.25) * 40, a = Math.sin(Math.PI * fr(now * 0.16 + n * 0.25)) * 0.5; limb(Array.from({ length: 9 }, (_, i) => [164 + i * 11, y + Math.sin(i * 0.9 + now * 3 + n) * 2.6]), `rgba(255,250,226,${a})`, 1.6); }
      // 门徒
      if (men >= 1 && men <= 3) { const mx = p.mx, go = s < 3 && Math.abs(mx - q.mx) > 2, gl = q.glance;
        const bread = (x, y, f) => { for (const [a, b] of [[14, -50], [24, -51], [19, -58]]) A.loaf(x + f * a, y + b + 4, 0.75); };
        if (men === 1) [['peter', 12, 256], ['andrew', -34, 252], ['philipg', -80, 257], ['john', -120, 252]].forEach(([c, o, y], n) => { const f = gl && n === 0 && s > 1.2 ? -1 : 1; person(c, mx + o, y, { face: f, step: stepOf(mx + o + n * 7, go), h1: [27, -46], h2: [24, -44], nod: gl && n === 1 && s > 2.4 ? 0.4 : 0 }); if (n < 3) bread(mx + o, y, f); });
        if (men >= 2) { person('peter', 246, 270, { face: 1, lean: men === 2 ? 0.2 : 0, h1: men === 2 ? [30, -58] : undefined, rim: 0.5, rimC: LIGHT.rim }); if (men === 2) A.loaf(280, 216, 0.9, 1); const wh = men === 3 ? Math.sin(now * 3) * 2 : 0; person('andrew', 166, 266, { face: men === 3 ? -1 : 1, lean: men === 3 ? 0.14 : 0, h1: men === 3 ? [14, -72 + wh] : [24, -48] }); person('philipg', 128, 268, { face: 1, lean: men === 3 ? 0.16 : 0, h1: men === 3 ? undefined : [22, -48] }); person('john', 350, 262, { face: -1, h1: [24, -48] }); X.basket(60, 266, 0.9, { loaf: 4 }); } }
    });
  }
  // ── 井底：从旁边剖开看 ──
  function shaft({ s, now, p }) {
    const v = { ...cam(p, now) }; const b = p.b > 0.001 ? cl((s - 0.8) / 6.2) : 0, by = lerp(70, 742, b); if (p.b > 0.001) { v.cy = lerp(110, 650, cl((s - 1) / 6)); v.z = 1.2; } else { v.cy = lerp(110, 650, ramp(s, 0.8, 5.5)); }
    sky('noon', v, now, { sun: null, hills: null });
    lens(v, 1, () => {
      box(-1600, 96, 3600, 1400, '#9a7450'); for (const [y, c] of [[190, '#8a6446'], [330, '#7a563e'], [470, '#694936'], [610, '#573b30'], [740, '#46302a']]) { const P = [[-1600, 1500]]; for (let x = -1600; x <= 1900; x += 40) P.push([x, y + Math.sin(x * 0.02 + y) * 9]); P.push([1900, 1500]); poly(P, c); } for (let n = 0; n < 60; n++) { const x = n % 2 ? -260 + RN[n] * 360 : 290 + RN[n] * 380; oval(x, 120 + RN[n + 70] * 700, 7 + RN[n + 140] * 12, 5 + RN[n + 140] * 6, n % 3 ? 'rgba(40,24,24,.24)' : 'rgba(236,206,160,.14)'); }
      box(-1600, 90, 3600, 12, '#8fa650'); for (let n = 0; n < 60; n++) limb([[-500 + n * 24, 92], [-498 + n * 24 + Math.sin(now + n) * 1.5, 82]], '#a9b85a', 2);
      const q = g.createLinearGradient(0, 80, 0, 740); q.addColorStop(0, '#6f6268'); q.addColorStop(0.3, '#3d3448'); q.addColorStop(1, '#14122a'); g.fillStyle = q; g.fillRect(148, 60, 104, 716);
      for (let r = 0; r < 40; r++) for (const f of [-1, 1]) { const y = 62 + r * 18, w = 20 + RN[r + (f > 0 ? 50 : 0)] * 9, d = cl(r / 46); box(f < 0 ? 148 - w : 252, y, w, 16.4, mix(RN[r * 3 + 9] > 0.5 ? '#b8a284' : '#a08a70', '#2a2036', d * 0.7), 3); }
      box(120, 48, 28, 50, '#b8a284', 4); box(252, 48, 28, 50, '#a08a70', 4); poly([[150, 62], [250, 62], [226, 420], [196, 420]], 'rgba(255,246,214,.16)');
      // 水
      const w0 = 744; box(148, w0, 104, 40, '#2f5a7a'); glow(200, w0 + 4, 60, 0.35, '190,226,240'); for (let n = 0; n < 3; n++) limb([[172 + n * 7 + Math.sin(now * 1.4 + n) * 4, w0 + 5 + n * 7], [222 - n * 7 + Math.sin(now * 1.4 + n) * 4, w0 + 5 + n * 7]], `rgba(224,242,246,${0.85 - n * 0.22})`, 2.6); limb([[150, w0], [250, w0]], '#7fb0c4', 2.4); box(148, w0 + 34, 104, 60, '#241c2c');
      person('samaritan', 116, 94, { face: 1, lean: 0.42, nod: 0.36, h1: [36, -44], h2: [30, -46], k: 0.92 });
      if (p.b > 0.001) { limb([[150, 53], [200, 46], [200, by - 26]], '#e6d2a6', 2.4); bucket(200, by, 1.25); if (b >= 0.98) for (let n = 0; n < 8; n++) { const u = cl((s - 7) * 1.1 - n * 0.03); if (u > 0 && u < 1) oval(200 + (n - 3.5) * 11 * u, w0 - Math.sin(u * Math.PI) * (22 + (n % 3) * 9), 2.4, 2.8, '#d6eef2'); } }
    });
  }
  // ── 从前雅各带着儿子和牲口来喝水 ──
  function jacob({ now, p }) {
    const v = cam(p, now); plain(v, now, 'dusk'); lens(v, 1, () => { S.camel(330, 248, 1, now); person('jac', 150, 254, { face: 1, h1: [34, -52], lean: 0.14 }); person('hired', 92, 256, { face: 1, h1: [22, -56] }); person('hired2', 278, 254, { face: -1, lean: 0.25, h1: [34, -50 + Math.sin(now * 2) * 5], h2: [28, -44] }); person('child', 120, 264, { k: 0.62, face: 1, h1: [24, -56] }); S.well(WELL, 262, 1.4); box(236, 256, 84, 14, '#8f7a64', 3); box(241, 258, 74, 5, '#4f86a0', 2); for (const [x, f] of [[232, 1], [330, -1], [358, -1], [48, 1], [16, 1]]) sheep(x, 278, 1, now, x % 4 ? '#f2ead9' : '#d9c9b0', f, x > 200 ? 0.8 : 0); });
  }
  // ── 一天又一天 ──
  function days({ now, p }) {
    const v = cam(p, now), t = fr(now / 2.6), day = cl(Math.sin(t * Math.PI) * 1.7 - 0.12); wash([mix('#141a44', '#5a9ac8', day), mix('#3f3a6a', '#b5d3d0', day), mix('#7a5a70', '#f3e3b8', day)]); lens(v, 0.14, () => { const a = Math.PI * (1.08 - t * 1.16), x = 200 + Math.cos(a) * 190, y = 176 - Math.sin(a) * 150; glow(x, y, 120, 0.6 * day + 0.2, '255,226,160'); oval(x, y, 17, 17, '#ffeebd'); });
    const n = (c) => mix(c, '#1c1c46', (1 - day) * 0.55); lens(v, 0.5, () => { S.ridge(196, 26, n('#a39a68'), 0.009, 1); hillTown(20, 164, 0.62, day < 0.35 ? 'night' : 'day'); }); lens(v, 0.8, () => { box(-1600, 216, 3600, 900, n('#8fa650')); corn(-600, 1000, 232, 26, now, GREEN.map(n), 12); });
    lens(v, 1, () => { flat(236, n('#d8bf8e')); const o = fr(now * 0.35) * 90; for (let i = 0; i < 30; i++) oval(-460 + i * 45 - o, 250 + RN[i % 2 + 5] * 26, 9, 2, n('#bfa474')); const st = now * 5.2, x = 196; person('samaritan', x, 256, { face: 1, step: st, h1: [9, -112], nod: 0.08 }); jar(x + 1, 152 - Math.abs(Math.cos(st)) * 1.6, 0.98, n('#b8683c')); });
  }
  // ── 自己往上涌的泉 ──
  function spring({ now, p }) {
    const v = cam(p, now), u = p.up; sky('dawn', v, now, { sun: [300, 120, 18], hills: ['#a89a8c', '#96866e'], y: 184 }); lens(v, 1, () => { flat(214, mix('#cfae7c', '#a9b060', u)); for (let n = 0; n < 60; n++) oval(-600 + RN[n] * 1600, 222 + RN[n + 60] * 80, 8 + RN[n + 90] * 14, 2, mix('#b8966a', '#8f9f4c', u)); limb([[90, 262], [130, 250], [150, 262]], `rgba(120,86,60,${0.7 * (1 - u)})`, 2); limb([[270, 270], [310, 256], [350, 266]], `rgba(120,86,60,${0.7 * (1 - u)})`, 2);
      const w = 92 * u; oval(204, 238, w + 5, 18 * u + 2, '#8a7450'); oval(204, 238, w, 16 * u, '#4f9ab4'); oval(204, 236, w * 0.76, 11 * u, '#7fc0cf'); poly([[204 - 26 * u, 248], [204 + 30 * u, 248], [204 + 150 * u, 420], [204 + 40 * u, 420]], '#4f9ab4'); for (let n = 0; n < 3; n++) { const t = fr(now * 0.4 + n / 3); g.beginPath(); g.ellipse(204, 237, (10 + t * 74) * u, (3 + t * 11) * u, 0, 0, 6.2832); g.strokeStyle = `rgba(240,252,250,${0.7 * (1 - t) * u})`; g.lineWidth = 1.8; g.stroke(); }
      glow(204, 214, 90 * u, 0.5, '255,240,200'); for (const f of [-1, -0.45, 0, 0.45, 1]) { const h = (36 - Math.abs(f) * 14) * u * (1 + 0.1 * Math.sin(now * 4 + f * 5)); g.beginPath(); g.moveTo(204 + f * 4, 238); g.quadraticCurveTo(204 + f * 12, 238 - h * 1.7, 204 + f * 30 * u, 236); g.strokeStyle = 'rgba(214,240,244,.9)'; g.lineWidth = 4.6 * u + 0.2; g.lineCap = 'round'; g.stroke(); } for (let n = 0; n < 10; n++) { const t = fr(now * 0.7 + n * 0.1); oval(204 + (n - 4.5) * 9 * t, 220 - Math.sin(t * Math.PI) * 32 * u, 1.9, 2.3, `rgba(240,252,252,${u * (1 - t * 0.4)})`); }
      for (let n = 0; n < 26; n++) { const f = n % 2 ? 1 : -1, x = 204 + f * (62 + RN[n + 9] * 170), y = 236 + RN[n + 39] * 40, k = ramp(u, 0.3 + RN[n] * 0.4, 0.8 + RN[n] * 0.2), h = (15 + RN[n + 70] * 14) * k; if (k < 0.03) continue; limb([[x, y], [x + Math.sin(now + n) * 1.6, y - h]], '#6f9a4a', 2.4); limb([[x, y - h * 0.4], [x + 6 * k, y - h * 0.7]], '#7fae55', 2.4); if (n % 3) oval(x + Math.sin(now + n) * 1.6, y - h, 4 * k, 4 * k, ['#d9503f', '#f3e6c0', '#e9b44c'][n % 3]); } });
  }
  // ── 五扇关上的门 ──
  function doors({ now, p, s }) {
    const v = cam(p, now); v.cx = lerp(0, 470, cl(s / 7.6)); sky('dusk', v, now, { sun: null, hills: null }); const D = (c) => mix(c, '#2a1c48', 0.3); lens(v, 0.5, () => { for (let n = -12; n < 20; n++) A.block(n * 62, 196, 56, 96 + RN[n + 20] * 44, { time: 'dusk', seed: n + 20 }); });
    lens(v, 1, () => { [['#d3b484', '#7a4f3a'], ['#dcc59c', '#4f6f7a'], ['#cdb184', '#8a5a3a'], ['#e2cca4', '#6a4a5a'], ['#d3b484', '#5a6a48']].forEach(([c, d], n) => { const x = -40 + n * 122, h = 150 + (n % 3) * 22; box(x - 58, 240 - h, 118, h, D(c)); box(x - 62, 234 - h, 126, 11, D('#b89c70'), 2); box(x + 34, 240 - h, 26, h, D('#a88c62')); box(x - 26, 150, 52, 90, D('#8f7450'), 2); const shut = ramp(s, 0.4 + n * 1.3, 1.3 + n * 1.3), w = lerp(12, 42, shut); box(x - 21, 156, 42, 84, mix('#ffcf84', '#2a2036', shut)); box(x - 21, 156, w, 84, D(d)); for (let m = 1; m < 3; m++) limb([[x - 21 + (w * m) / 3, 158], [x - 21 + (w * m) / 3, 238]], 'rgba(30,18,30,.4)', 1.6); if (shut < 0.9) glow(x, 200, 60, 0.5 * (1 - shut)); });
      box(566, 80, 130, 160, D('#dcc59c')); box(600, 150, 52, 90, D('#8f7450'), 2); box(605, 156, 42, 84, '#c98a5a'); box(605, 156, 20, 84, D('#7a5236')); A.paving(240, D('#cbb088'), 'day', 76); const x = lerp(40, 520, cl(s / 7.6)); person('samaritan', x, 258, { face: 1, step: s < 7.6 ? x * 0.15 : null, nod: 0.26, h1: [11, -48], h2: [13, -46] }); });
  }
  // ── 两座山 ──
  function mount({ now, p, B, s }) {
    const v = cam(p, now), a = p.sa; sky('day', v, now, { sun: null, hills: ['#b0ac9a', '#a5a684'], y: 184 });
    lens(v, 0.6, () => { poly([[-260, 230], [-110, 150], [-10, 92], [50, 84], [110, 112], [170, 170], [230, 230]], '#a39a68'); poly([[50, 84], [110, 112], [170, 170], [230, 230], [90, 230]], '#8a8257'); poly([[190, 230], [250, 170], [310, 116], [390, 100], [470, 118], [560, 170], [640, 230]], '#c2ab78'); poly([[390, 100], [470, 118], [560, 170], [640, 230], [430, 230]], '#a8915f'); 
      for (let n = 0; n < 5; n++) { const h = [22, 14, 26, 8, 18][n]; box(0 + n * 17, 88 - h - (n > 2 ? 2 : 0), 8, h, '#eadcb8'); } box(-10, 84, 92, 6, '#d6c49a'); box(34, 80, 14, 6, '#c2ae84'); // 山上旧殿的残柱
      for (let n = 0; n < 7; n++) A.block(306 + n * 26, 128 + (n % 2) * 6, 24, 16 + RN[n + 9] * 10, { seed: n }); A.holy(390, 106, 0.34); });
    lens(v, 0.8, () => { box(-1600, 226, 3600, 900, '#a9b064'); for (let n = 0; n < 16; n++) bush(-420 + n * 84, 234 + (n % 3) * 4, 0.5, '#7f9050'); corn(-560, 960, 246, 16, now, GREEN, 13); });
    lens(v, 1, () => { flat(248, '#c9b57c'); poly([[196, 248], [208, 248], [290, 420], [130, 420]], '#e0cb9a'); for (const f of [-1, 1]) limb([[200 + f * 6, 252], [200 + f * 70, 250], [200 + f * 160, 244]], '#e0cb9a', 6);
      if (B.p.solo) { X.jesus(206, 262, now, { h: 58 }); [['peter', 180], ['andrew', 160], ['philipg', 140]].forEach(([c, x], n) => person(c, x, 262 + n, { k: 0.56, face: 1, step: now * 4 + n })); } else { const sx = B.p.seek ? lerp(-60, 200, ramp(s, 0.6, 4.6)) : 200; if (a > 0.02) { S.above(sx, 236, a * 0.9, now); oval(sx, 263, 46, 6, `rgba(255,244,206,${0.55 * a})`); } person('samaritan', 200, 264, { k: 0.62, face: B.p.seek ? -1 : Math.sin(now * 0.9) > 0 ? 1 : -1, nod: B.p.seek ? -0.16 : 0, h1: [10, -48], rim: a > 0 ? ramp(s, 3.4, 4.8) : 0, rimC: LIGHT.rim }); } });
  }
  // ── 往城里跑 ──
  const shawl = (x, y, f) => put(x, y, 1, () => { poly([[-15, -84], [-4, -90], [8, -87], [12, -78], [2, -74], [-12, -70], [-20, -52], [-26, -56]], '#8fc4c6'); limb([[-14, -80], [2, -78], [11, -80]], '#2f6472', 1.8); }, 0, f);
  function run({ now, p }) {
    const v = cam(p, now), o = now * 130; sky('noon', v, now, { sun: [300, 10, 17], hills: ['#a5a08c', '#9a9a72'], y: 180 }); lens(v, 0.5, () => { flat(200, '#b5ae6c'); hillTown(60, 164, 0.95, 'day'); });
    lens(v, 1, () => { box(-1600, 214, 3600, 900, '#8fa650'); g.save(); g.translate(fr(o * 0.7 / 1800) * 1800 % 1800 - 0, 0); for (const b of [-1800, 0]) { g.save(); g.translate(b, 0); corn(-700, 1100, 234, 40, now, GREEN, 9); g.restore(); } g.restore(); box(-1600, 236, 3600, 900, '#dcc294'); for (let n = 0; n < 26; n++) oval(-400 + fr((n * 47 + o) / 1222) * 1222, 246 + RN[n] * 40, 9, 2, '#c4a878');
      const x = 206, st = now * 9; for (let n = 0; n < 5; n++) { const t = fr(now * 1.4 + n * 0.2); oval(x + 16 + t * 60, 256 - t * 10, 5 + t * 9, 3 + t * 5, `rgba(236,214,170,${0.6 * (1 - t)})`); } person('samopen', x, 258 - Math.abs(Math.sin(st)) * 3, { face: -1, step: st, lean: 0.26, nod: -0.16, h1: [Math.sin(st) * -18 + 6, -56], h2: [Math.sin(st) * 18 + 4, -56] }); put(x, 258 - Math.abs(Math.sin(st)) * 3, 1, () => { poly([[2, -80], [14, -84], [20, -72], [-2, -66], [-26, -62 + Math.sin(now * 8) * 4], [-44, -66 + Math.sin(now * 8 + 1) * 6], [-30, -74]], '#8fc4c6'); limb([[-40, -65 + Math.sin(now * 8 + 1) * 6], [-26, -66 + Math.sin(now * 8) * 4], [0, -70]], '#2f6472', 1.8); }, 0, -1); });
  }
  // ── 城门口 ──
  function gate({ s, now, p, B }) {
    const v = cam(p, now), wx = p.wx, mv = s < 3 && Math.abs(wx - B.p.wx) > 2, call = B.p.call ?? 0; sky('noon', v, now, { sun: [330, 8, 16], hills: ['#a5a08c', '#9a9a72'], y: 184 }); lens(v, 0.6, () => { flat(206, '#a9b064'); corn(260, 1000, 222, 22, now, GREEN, 11); for (let n = -10; n < 4; n++) A.block(n * 66 - 20, 130, 58, 56 + RN[n + 30] * 34, { seed: n + 30, dome: n % 4 === 0 }); });
    lens(v, 1, () => { flat(236, '#d8bf8e'); box(-1600, 66, 1866, 172, '#dcc59c'); box(-1600, 58, 1874, 13, '#efdfba', 1); for (let n = -36; n < 7; n++) box(n * 40 - 4, 42, 24, 18, '#dcc59c'); for (let r = 0; r < 6; r++) { limb([[-1500, 90 + r * 26], [264, 90 + r * 26]], 'rgba(120,88,60,.22)', 1.5); for (let n = -24; n < 5; n++) limb([[n * 58 + (r % 2) * 29, 90 + r * 26], [n * 58 + (r % 2) * 29, 116 + r * 26]], 'rgba(120,88,60,.18)', 1.5); } box(206, 34, 70, 204, '#cdb184'); box(200, 26, 82, 12, '#efdfba', 1);
      box(-24, 96, 76, 142, '#b89c70', 2); g.beginPath(); g.moveTo(-12, 238); g.lineTo(-12, 142); g.arc(14, 142, 26, Math.PI, 0); g.lineTo(40, 238); g.closePath(); g.fillStyle = '#8a6a54'; g.fill(); box(-6, 170, 40, 68, '#e6d0a0'); // 门
      poly([[-1600, 238], [276, 238], [250, 262], [-1600, 262]], 'rgba(70,50,80,.22)'); box(62, 224, 142, 16, '#b8a07c', 3);
      const Q = [['elder', 84], ['man2', 120], ['pale1', 156], ['woman2', 188]]; Q.forEach(([c, x], n) => { const k = cl(p.st * 5 - n * 1.1), go = B.p.st && s > 4 ? 1 : 0; person(c, x + k * 6, 246 + k * 6, { face: 1, sit: 1 - k, seat: 22, h1: B.p.st ? undefined : s < 2.4 && !call && B.p.wx < 300 && c !== 'elder' ? [22, -40 + Math.sin(now * 4 + n) * 4] : [18, -34], nod: call === 0 && wx > 300 ? 0.24 : -0.04, lean: 0.03, a: 1 }); void go; }); person('pale3', 28, 256, { face: 1, h1: [15, -56] }); person('hired', -40, 258, { face: 1, h1: [9, -48] }); jar(214, 252, 0.9, '#a85c34'); X.basket(56, 262, 0.8, { loaf: 3 });
      const pant = Math.sin(now * 5) * 1.6, f = call === 2 && s > 3 ? 1 : -1; person('samopen', wx, 258, { face: f, step: mv ? wx * 0.12 : null, lean: mv ? 0.22 : 0.05, breath: pant, h1: call === 1 ? [30, -82 + Math.sin(now * 5) * 5] : call === 2 ? (s > 3 ? [34, -76] : [20, -70]) : mv ? undefined : [9, -58], h2: call === 1 ? [-20, -72] : undefined }); shawl(wx, 258, f); });
  }
  // ── 麦田中间来的人 ──
  function field({ now, p, B, s }) {
    const v = cam(p, now); sky('noon', v, now, { sun: [330, 10, 17], hills: ['#a5a08c', '#9a9a72'], y: 178 }); lens(v, 0.45, () => { flat(196, '#b5ae6c'); hillTown(110, 160, 0.72, 'day'); });
    lens(v, 0.7, () => { box(-1600, 206, 3600, 900, '#8fa650'); corn(-700, 1100, 222, 26, now, GREEN, 10); }); const u = p.u;
    lens(v, 0.86, () => { if (u > 0.02) { for (let n = 25; n >= 0; n--) { const x = 214 - n * 21 + (u - 1) * 130, w = now * 5 + n; if (x < -420) continue; A.little(x, 236 - Math.abs(Math.sin(w)) * 1.4 + (n % 3) * 2, 1.75, ['#f3ecdc', '#efe6d0', '#fbf6ea', '#e9dfc6'][n % 4], { face: 1, wrap: n % 2 ? '#fbf6ea' : null }); } } });
    lens(v, 1, () => { box(-1600, 240, 3600, 900, '#8fa650'); if (u > 0.02) { const x0 = 244 + (u - 1.25) * 160, go = 1; [['pale3', -128], ['pale4', -98], ['pale2', -68], ['pale1', -38]].forEach(([c, o], n) => person(c, x0 + o, 252 + (n % 2) * 4, { k: 0.66, face: 1, step: now * 5 + n * 1.3 })); person('samopen', x0, 256, { k: 0.7, face: 1, step: now * 5.4 * go, lean: 0.08, h1: [30, -72] }); put(x0, 256, 0.7, () => shawl(0, 0, 1)); } corn(-560, 960, 284, 38, now, GREEN, 8);
      if (B.p.u < 1.2) { X.jesus(372, 286, now, { h: LIGHT.stand }); person('peter', 318, 296, { face: -1, nod: B.p.look ? -0.06 : 0.02, h1: B.p.look && s > 1 ? [12, -104] : undefined, rim: 0.4, rimC: LIGHT.rim }); person('andrew', 420, 296, { face: -1 }); } });
  }
  // ── 撒种的和收割的 ──
  function sow({ now, p }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: [200, 140, 20], hills: ['#a89a8c', '#96866e'], y: 184 }); lens(v, 1, () => { flat(214, '#a5764a'); for (let n = 0; n < 7; n++) limb([[-1500, 222 + n * 12], [1900, 222 + n * 12]], 'rgba(80,46,34,.25)', 3); poly([[200, 214], [1900, 214], [1900, 900], [240, 900]], '#d8b04e'); corn(212, 1100, 234, 56, now, ['#e6cf86', '#f0dfa0', '#fbf2cc'], 8);
      const t = fr(now * 0.45), a = Math.sin(t * 6.283); person('farmer', 96, 256, { face: 1, step: now * 2.4, h1: [30 + a * 8, -64 - a * 16], h2: [8, -46] }); poly([[84, 196], [108, 196], [112, 216], [82, 216]], '#e6d8b4'); for (let n = 0; n < 12; n++) { const u = fr(t + n * 0.03), x = 128 + u * (30 + n * 4), y = 190 - Math.sin(u * 3) * 16 + u * u * 74; oval(x, y, 1.9, 1.9, '#f0cf74'); }
      const c = Math.sin(now * 2.6); person('hired', 292, 260, { face: 1, lean: 0.5, nod: 0.1, h1: [36 + c * 5, -36], h2: [30, -50] }); g.beginPath(); g.arc(338 + c * 5, 222, 13, -1.2, 1.7); g.strokeStyle = '#c4ccd2'; g.lineWidth = 3.4; g.stroke(); for (const x of [250, 232, 264]) put(x, 268, 1, () => { for (let n = 0; n < 7; n++) limb([[(n - 3) * 2, 0], [(n - 3) * 1.2, -18], [(n - 3) * 4.4, -38]], n % 2 ? '#e6cf86' : '#f0dfa0', 2.6); limb([[-6, -18], [6, -18]], '#a8763a', 3); }); corn(340, 1100, 282, 52, now, ['#e6cf86', '#f0dfa0', '#fbf2cc'], 8); });
  }
  // ── 彼得买饼 ──
  function market({ now, p, s }) {
    const v = cam(p, now); A.city; sky('noon', v, now, { sun: null, hills: null }); lens(v, 0.6, () => { flat(206, '#cbb088'); for (let n = -9; n < 14; n++) A.block(n * 76, 214, 70, 84 + RN[n + 20] * 50, { door: 1, seed: n + 20, dome: n % 4 === 0 }); A.crowd(-200, 600, 224, 16, now, { k: 1.4, seed: 41, spread: 6 }); });
    lens(v, 1, () => { A.paving(236, '#cbb088', 'day', 76); for (const x of [190, 330]) limb([[x, 250], [x, 120]], '#6b4a32', 5); person('woman2', 270, 246, { face: -1, h1: [30, -56], nod: 0.04 }); box(196, 212, 130, 8, '#a5764a', 2); box(200, 220, 122, 32, '#8a6040', 2); for (let n = 0; n < 6; n++) A.loaf(212 + n * 19, 212, 0.95); for (let n = 0; n < 4; n++) A.loaf(222 + n * 19, 203, 0.95); poly([[178, 126], [344, 126], [354, 146], [168, 146]], '#c0744a'); for (let n = 0; n < 5; n++) poly([[186 + n * 34, 126], [203 + n * 34, 126], [202 + n * 36, 146], [184 + n * 36, 146]], '#f0dcb8');
      const back = s > 3.4; person('peter', 150, 254, { face: back ? -1 : 1, nod: back ? 0.1 : 0.16, h1: back ? [20, -48] : [38, -50], h2: [18, -46] }); A.loaf(150 + (back ? -20 : 20), 208, 0.85); A.loaf(150 + (back ? -13 : 13), 201, 0.85); if (!back) X.coins(204, 210, 3, 0.7, 24); person('pale4', 92, 252, { face: 1, h1: [12, -50] }); });
  }
  // ── 撒玛利亚人的家 ──
  function home({ now, p, B }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'dusk', lit: 1, fire: 0.6, open: 1 }); lens(v, 1, () => {
      if (B.p.more) [['pale4', 52], ['widowp', 88], ['pale2', 296]].forEach(([c, x], n) => person(c, x, 238, { face: x > 200 ? -1 : 1, k: 0.96, nod: 0.05 * n }));
      box(-34, 222, 40, 20, '#7d5a3e', 3); const tn = B.p.turn; person('samaritan', -12, 246, { face: 1, sit: 1, seat: 20, h1: tn ? [9, -46] : [18, -36], nod: tn ? 0 : 0.04, rim: 0.3, rimC: LIGHT.rim, breath: Math.sin(now * 1.4) * 0.6 }); if (tn) person('pale3', 52, 252, { face: -1, h1: [22, -62 + Math.sin(now * 2.4) * 3], nod: 0.04 });
      X.jesus(202, 246, now, { h: LIGHT.sit, bright: 1.1 }); person('peter', 142, 250, { sit: 1, seat: 12, face: 1, rim: 0.4, rimC: LIGHT.rim, h1: [32, -44], lean: 0.08 }); person('pale1', 262, 250, { sit: 1, seat: 12, face: -1, rim: 0.4, rimC: LIGHT.rim, h1: [32, -44], lean: 0.08 }); person('andrew', 312, 254, { sit: 1, seat: 12, face: -1, rim: 0.2, rimC: LIGHT.rim }); if (!tn) person('elder', 98, 254, { sit: 1, seat: 12, face: 1, rim: 0.2, rimC: LIGHT.rim });
      A.table(202, 262, 116, 'dusk'); A.loaf(186, 240, 0.8); A.loaf(226, 240, 0.8); const u = 0.5 - 0.5 * Math.cos(now * 1.1), x = lerp(176, 228, cl(u * 1.4 - 0.2)), y = 204 - Math.sin(cl(u * 1.4 - 0.2) * Math.PI) * 7; put(x, y, 1, () => { poly([[-13, -8], [13, -8], [8, 1], [-8, 1]], '#a8683c'); oval(0, -8, 13, 3.4, '#8a4f2a'); oval(0, -7.6, 10.6, 2.4, '#8fc0cc'); limb([[-11, -4], [11, -4]], '#e0b478', 1.4); }); });
  }
  // ── 迦拿的院子（白天） ──
  const urn = (x, y, k) => put(x, y, k, () => { const c = '#d6ccba', d = '#aaa092'; g.beginPath(); g.moveTo(-15, -44); g.quadraticCurveTo(-23, -24, -13, -2); g.lineTo(13, -2); g.quadraticCurveTo(23, -24, 15, -44); g.closePath(); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(4, -44); g.quadraticCurveTo(12, -24, 3, -2); g.lineTo(13, -2); g.quadraticCurveTo(23, -24, 15, -44); g.closePath(); g.fillStyle = d; g.fill(); for (const v of [-34, -29]) limb([[-18, v], [18, v]], 'rgba(90,74,80,.35)', 1.4); oval(0, -44, 17, 5, '#ece4d4'); oval(0, -44, 13.4, 3.6, '#4a3f48'); });
  function cana({ s, now, p, B }) {
    const lv = B.p.leave, v = cam(p, now), ox = lv ? lerp(226, 420, cl((s - 1.4) / 8)) : p.ox, mv = lv ? s > 1.4 && s < 9 : s < 3 && Math.abs(ox - B.p.ox) > 2; sky('day', v, now, { sun: [80, 16, 16], hills: null }); lens(v, 0.45, () => { box(-1600, 172, 3600, 600, '#b39c78'); for (let n = -13; n < 18; n++) A.block(n * 66, 180, 58, 40 + RN[n + 20] * 34, { seed: n + 20 }); for (const x of [-180, 60, 330, 540]) palm(x, 178, 0.9, now); });
    lens(v, 0.92, () => { box(-1600, 92, 2010, 160, '#e2be92'); box(-1600, 82, 2018, 13, '#f3dcb4', 1); box(-1600, 196, 2010, 40, '#bf8c62'); for (let n = 0; n < 24; n++) box(-700 + n * 46, 104 + RN[n + 8] * 80, 17, 2.4, 'rgba(110,60,50,.16)', 1); box(120, 124, 40, 46, '#8a5a40', 2); box(125, 129, 30, 36, '#6a4a44'); box(396, 74, 34, 172, '#d3a878', 2); box(390, 64, 46, 13, '#f3dcb4', 2); box(560, 74, 34, 172, '#d3a878', 2); box(554, 64, 46, 13, '#f3dcb4', 2); limb([[404, 84], [586, 84]], '#8a6442', 7); box(600, 92, 1400, 160, '#e2be92'); });
    lens(v, 1, () => { flat(238, '#cfa87c'); limb([[-1600, 238], [1900, 238]], '#ecca9c', 2); for (let n = 0; n < 50; n++) oval(-600 + RN[n] * 1600, 246 + RN[n + 60] * 60, 9 + RN[n + 90] * 14, 2.2, n % 2 ? '#b8926a' : '#dfbd92'); for (const [x, y] of [[-50, 238], [-8, 238], [34, 238], [-70, 252], [-28, 252], [14, 252]]) urn(x, y, 1);
      X.jesus(140, 254, now, { bright: p.br }); person('peter', 92, 250, { face: 1, rim: 0.3, rimC: LIGHT.rim }); const k = p.kn, f = lv && s > 1.3 ? 1 : -1, go = mv; person('official', ox, lerp(254, 256, k), { face: f, sit: k * 0.85, seat: 22, lean: mv && f < 0 ? 0.2 : k * 0.16, nod: B.p.empty ? 0.4 : k * 0.02, step: go && k < 0.5 ? ox * 0.14 : null, breath: Math.sin(now * 4) * (B.p.ox > 400 ? 0.3 : 1.2), h1: B.p.empty ? [22, -48] : k > 0.5 ? [30, -56 + Math.sin(now * 3) * 2] : undefined, h2: B.p.empty ? [15, -45] : k > 0.5 ? [26, -52] : undefined, rim: 0.35 * p.br, rimC: LIGHT.rim }); if (mv && B.p.ox < 400) for (let n = 0; n < 5; n++) { const t = fr(now * 1.2 + n * 0.2); oval(ox + 16 + t * 50, 252 - t * 12, 5 + t * 9, 3 + t * 5, `rgba(240,216,176,${0.6 * (1 - t)})`); } });
  }
  // ── 往湖边下去的路 ──
  function descent({ s, now, p, B }) {
    const v = cam(p, now), d = p.d, tm = d < 0.5 ? 'night' : 'dawn', m = (a, b) => mix(a, b, cl(d)); wash([m('#0b0f2c', '#3f5f98'), m('#1a2350', '#b98a9a'), m('#3a3f70', '#f9d9a0')]); fade(1 - d, () => lens(v, 0.12, () => S.stars(1, now))); lens(v, 0.14, () => { const y = lerp(230, 128, d); glow(330, y, 130, 0.6 * d); oval(330, y, 19, 19, `rgba(255,236,186,${d})`); });
    lens(v, 0.3, () => { S.ridge(178, 26, m('#232a56', '#a8909a'), 0.009, 2); box(-1600, 178, 3600, 60, m('#26345f', '#8fa0b8')); for (let n = 0; n < 12; n++) limb([[120 + RN[n] * 420, 184 + n * 3], [150 + RN[n] * 420, 184 + n * 3]], `rgba(255,232,180,${0.2 + 0.5 * d})`, 1.6); }); lens(v, 0.45, () => { for (let n = 0; n < 7; n++) A.block(320 + n * 30, 212 + (n % 2) * 4, 27, 18 + RN[n] * 10, { time: tm, seed: n, lit: d < 0.5 ? 0.7 : 0 }); });
    const hy = (x) => 214 + cl((x + 100) / 620) * 52; lens(v, 0.75, () => { const q = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 40) q.push([x, 196 + cl((x + 160) / 700) * 40 + Math.sin(x * 0.02) * 3]); q.push([1900, 1300]); poly(q, m('#232a4c', '#a0a064')); for (const [x, k] of [[-120, 0.9], [60, 0.7], [470, 0.7]]) X.olive(x, 206 + cl((x + 160) / 700) * 40, k, now, tm); });
    lens(v, 1, () => { const q = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 30) q.push([x, hy(x)]); q.push([1900, 1300]); poly(q, m('#2f3560', '#c9b57c')); limb(Array.from({ length: 60 }, (_, i) => [-600 + i * 30, hy(-600 + i * 30) + 15]), m('#454a78', '#e6d2a2'), 24); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1300; oval(x, hy(x) + 34 + RN[n + 50] * 40, 9, 2.4, m('#262c54', '#a89a62')); }
      const race = B.p.race, x = race ? lerp(170, 336, cl(s / 5.5)) : p.x, walk = !B.p.grab && (race || B.p.sx > 300); if (race) v.cx = x + 24; person('official', x, hy(x) + 16, { face: 1, step: race ? now * 9 : walk ? now * 4.4 : null, lean: race ? 0.24 : 0.05, nod: walk && !race ? 0.12 : 0, h1: B.p.grab ? [34, -66] : undefined, h2: B.p.grab ? [30, -58] : undefined, breath: Math.sin(now * 4) * 0.8 });
      if (p.sx < 600 || race) [['servant', 0], ['hired', 40], ['hired2', 78]].forEach(([c, o], n) => { const u = race ? 216 + o * 0.7 + Math.min(s, 6) * 12 - 150 : p.sx + o, run = race || (s < 3.1 && Math.abs(p.sx - B.p.sx) > 2); person(c, u, hy(u) + 17 + (n % 2) * 5, { face: race ? 1 : -1, step: run ? now * 8 + n : null, lean: run ? 0.18 : 0, h1: !race && !B.p.grab ? [18, -108 + Math.sin(now * 6 + n) * 4] : B.p.grab && !n ? [22, -70 + Math.sin(now * 3) * 4] : undefined }); }); });
  }
  // ── 孩子的屋子 ──
  function room({ s, now, p, B }) {
    const v = cam(p, now), u = B.p.drink ? 1 : ramp(s, 2, 3.2); X.bethany(v, now, { time: 'day', open: B.p.drink ? 1 : 0 }); lens(v, 1, () => {
      X.couch(200, 252, 136, 'day', '#4f7a8f'); if (u < 0.5) { oval(156, 219, 11, 10, '#b57c55'); poly([[146, 218], [150, 208], [162, 208], [167, 213], [156, 213]], '#2a1c1a'); poly([[168, 229], [170, 217], [200, 212], [244, 216], [262, 229]], '#e6d8b4'); limb([[176, 217], [204, 214], [240, 218]], '#c0744a', 3); } else { person('boy', 170, 230, { k: 0.86, face: 1, sit: 1, seat: 6, h1: B.p.drink ? [15, -48 + Math.sin(now * 1.6) * 1.5] : [18, -22], h2: B.p.drink ? [13, -46] : undefined, nod: B.p.drink ? -0.16 : 0.02, breath: Math.sin(now * 1.5) * 0.5 }); poly([[166, 230], [172, 219], [204, 211], [246, 217], [262, 230]], '#e6d8b4'); limb([[180, 218], [206, 214], [244, 219]], '#c0744a', 3); if (B.p.drink) put(185, 190 + Math.sin(now * 1.6) * 1.5, 0.8, () => { poly([[-13, -8], [13, -8], [8, 2], [-8, 2]], '#a8683c'); oval(0, -8, 13, 3.4, '#8fc0cc'); limb([[-11, -3], [11, -3]], '#e0b478', 1.6); }, -0.35); }
      person('mum', 104, 252, { face: 1, sit: 1, seat: 20, lean: u < 0.5 ? 0.3 : 0.12, nod: u < 0.5 ? 0.3 : 0.02, h1: u < 0.5 ? [36, -46] : [34, -58] }); if (B.p.drink) { const go = s < 3; person('official', p.fx, 256, { face: -1, step: stepOf(p.fx, go), lean: go ? 0.18 : 0.1, h1: go ? [24, -60] : [36, -54], h2: go ? undefined : [32, -48], breath: Math.sin(now * 4) }); } else glow(170, 190, 90, 0.4 * u, '255,240,200'); });
  }
  // ── 下一章的水池 ──
  function pool({ now, p }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: [300, 140, 18], hills: null }); lens(v, 0.5, () => { box(-1600, 174, 3600, 500, '#c7a97c'); for (let n = -13; n < 18; n++) A.block(n * 64, 184, 56, 34 + RN[n + 30] * 34, { time: 'dawn', seed: n + 30, dome: n % 4 === 0 }); });
    lens(v, 0.8, () => { box(-1600, 206, 3600, 900, '#cdb08c'); box(-1600, 78, 3600, 15, '#e6cfa8'); box(-1600, 70, 3600, 9, '#f3e2c0'); for (let n = -9; n < 13; n++) A.pillar(n * 104 + 40, 212, 122, 18, '#ecdcb8', 'dawn'); });
    const lie = (x, y, c, k = 1, f = 1) => put(x, y, k, () => { A.matt(0, 2, 1.05, 0, 'dawn'); oval(-30, -10, 8.4, 8, '#a06a46'); poly([[-39, -11], [-35, -19], [-25, -18], [-21, -13], [-31, -13]], '#3a2a22'); poly([[-23, -4], [-22, -13], [0, -17], [28, -11], [40, -3]], c); limb([[-10, -14], [2, -6]], 'rgba(255,240,210,.3)', 2); }, 0, f);
    lens(v, 1, () => { A.paving(226, '#d3b892', 'day', 82); lie(20, 240, '#8a9a8f'); lie(330, 238, '#a86a7a', 1, -1); lie(420, 246, '#b98a4a'); lie(-80, 246, '#5a8a94', 1, -1); person('widowp', 80, 240, { sit: 1, seat: 8, legs: 'cross', nod: 0.2 }); person('blind', 276, 238, { sit: 1, seat: 8, legs: 'cross', face: -1, nod: 0.1 }); box(-60, 250, 520, 6, '#f0dfba'); box(-52, 256, 504, 200, '#4f8a9f'); for (let n = 0; n < 14; n++) limb([[-30 + RN[n] * 450 + Math.sin(now + n) * 5, 263 + n * 4], [2 + RN[n] * 450 + Math.sin(now + n) * 5, 263 + n * 4]], 'rgba(255,232,190,.55)', 1.8); lie(178, 246, '#c2a06a', 1.2); });
  }
  function north({ now, p, s }) {
    const v = cam(p, now); X.road(v, now, { time: 'day' }); const x = p.x, go = s < 3.1; lens(v, 1, () => { X.jesus(x, 258, now, { lean: go ? 0.2 : 0.05 }); [['peter', -46], ['andrew', -84], ['philipg', -122], ['john', -160]].forEach(([w, o], n) => person(w, x + o, 256 + (n % 2) * 6, { face: 1, step: stepOf(x + o, go), lean: 0.06 })); });
  }
  return { north, well, shaft, jacob, days, spring, doors, mount, run, gate, field, sow, market, home, cana, descent, room, pool };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
