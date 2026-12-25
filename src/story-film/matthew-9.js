// 《马太福音》第 9 章，「讲成故事」：收税的马太看见一个人起来、自己也起来，后来又看见一个小姑娘起来。戴白头巾的法利赛人第一次听见那句「去学学」。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, TOWN, TWELVE, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 };
const START = {
  quay: { ...C, boat: 620, jx: 372, bed: -120, set: 0, up: 0, off: 0, ang: 0 }, quayB: { ...C, boat: 372, jx: 262, bed: 200, set: 1, up: 0, off: 0, ang: 0 },
  call: { ...C, jx: 262, bow: 0.3, up: 0, go: 0 },
  meal: { ...C, full: 0, give: 0, ph: 0, ask: 0, down: 0 }, mealB: { ...C, full: 1, give: 1, ph: 1, ask: 0, down: 1 }, lane: { ...C, x: 300 }, john: { ...C, in: 0, ask: 0, feel: 0, hush: 0 }, ruler: { ...C, run: 0, up: 0 },
  wedding: { ...C, gone: 0 }, mend: { ...C, tear: 0 }, wine: { ...C, burst: 0 },
  way: { ...C, wx: 40, hem: 0, turn: 0, well: 0 }, home: { ...C, x: 200 }, yard: { ...C, laugh: 0, out: 0, near: 0 }, yardB: { ...C, laugh: 0, out: 1, near: 1 }, girl: { ...C, grip: 0, up: 0 }, feet: { ...C, down: 0 },
  blind: { ...C, x: -90, touch: 0, open: 0, off: 0 }, mute: { ...C, free: 0, say: 0, part: 0 }, villages: { ...C, x: 0, out: 0 }, sheep: { ...C, run: 0 }, field: { ...C, x: 0 }, fieldB: { ...C, x: 0 }, vast: { ...C, cx: 300, cy: 166, z: 1.5 }, twelve: { ...C, call: 0 },
};
export const BEATS = chain(START, [
  ['马太坐在税关里', 'quay', 8, { cx: 150, cy: 150, z: 1.15 }],
  ['又有一条船靠了岸', 'quay', 7, { boat: 372, cx: 230, cy: 146, z: 0.95 }],
  ['从桌子前面跑过去', 'quay', 7, { bed: 60, jx: 290, cx: 96, cy: 176, z: 1.6 }],
  ['他们一直跑到耶稣跟前', 'quay', 7, { bed: 200, set: 1, jx: 262, cx: 170, cy: 158, z: 1.15 }],
  ['耶稣看见他们的信心', 'quayB', 7, { cx: 220, cy: 194, z: 1.9 }],
  ['岸边站着几个文士', 'quayB', 7, { ang: 1, cx: 338, cy: 172, z: 1.9 }],
  ['或者说『起来走吧』', 'quayB', 6, { cx: 206, cy: 214, z: 2.3 }],
  ['拿起你的床铺，回家去吧', 'quayB', 8, { cx: 220, cy: 160, z: 1.15 }],
  ['他把床铺扛在肩上', 'quayB', 9, { up: 1, off: 0.3, cx: 206, cy: 168, z: 1.45 }],
  ['留下一行脚印', 'quayB', 8, { off: 1, cx: 60, cy: 200, z: 1.7 }],
  ['走到税关前面，站住了', 'call', 7, { jx: 176, cx: 140, cy: 156, z: 1.3 }],
  ['跟从我。', 'call', 6, { cx: 120, cy: 172, z: 1.9 }],
  ['耶稣没有看桌上的账本', 'call', 7, { bow: 0, cx: 100, cy: 186, z: 2.6 }],
  ['他起来了。', 'call', 6, { up: 1, cx: 116, cy: 168, z: 1.7 }],
  ['笔还搁在账本上', 'call', 9, { go: 1, cx: 190, cy: 156, z: 1.1 }],
  ['耶稣在屋里吃饭', 'meal', 9, { full: 1, cx: 206, cy: 150, z: 1 }],
  ['有个门徒把饼掰开', 'meal', 6, { give: 1, cx: 142, cy: 206, z: 2.4 }],
  ['门口来了几个法利赛人', 'meal', 7, { ph: 1, cx: 58, cy: 170, z: 1.7 }],
  ['他把门徒叫到门边', 'meal', 7, { ask: 1, cx: 74, cy: 172, z: 2.1 }],
  ['一屋子的人都听见了', 'meal', 6, { ask: 0, down: 1, cx: 170, cy: 196, z: 1.7 }],
  ['你们去学学这句话', 'meal', 8, { cx: 100, cy: 160, z: 1.45 }],
  ['戴白头巾的人愣了一下', 'meal', 6, { cx: 40, cy: 160, z: 2.6 }],
  ['我来不是要召义人', 'mealB', 6, { cx: 220, cy: 176, z: 1.5 }],
  ['走到巷子口', 'lane', 9, { x: 120, cx: 160, cy: 166, z: 1.6 }],
  ['施洗的约翰的门徒', 'john', 8, { in: 1, ask: 1, cx: 150, cy: 160, z: 1.3 }],
  ['新郎还和宾客在一起', 'john', 5, { ask: 0, cx: 196, cy: 184, z: 1.8 }],
  ['灯都挂起来了', 'wedding', 9, { cx: 200, cy: 146, z: 1.05 }],
  ['新郎要从他们那里被带走', 'wedding', 8, { gone: 1, cx: 206, cy: 168, z: 1.5 }],
  ['补上一块没缩过水的新布', 'mend', 9, { tear: 1, cx: 210, cy: 146, z: 1.25 }],
  ['新酒还在发', 'wine', 9, { burst: 1, cx: 200, cy: 158, z: 1.25 }],
  ['马太摸了摸自己的袖子', 'john', 6, { feel: 1, in: 1, cx: 126, cy: 208, z: 2.6 }],
  ['一个首领冲进来', 'ruler', 7, { run: 1, cx: 140, cy: 160, z: 1.25 }],
  ['我的女儿刚刚死了', 'ruler', 7, { cx: 146, cy: 196, z: 2.1 }],
  ['耶稣就起来跟他去', 'way', 7, { wx: 60, cx: 200, cy: 150, z: 1 }],
  ['所以那只手，他看见了', 'way', 7, { wx: 130, cx: 120, cy: 172, z: 1.8 }],
  ['她从后面赶上来，伸出手去', 'way', 8, { wx: 196, hem: 1, cx: 224, cy: 200, z: 2.5 }],
  ['她把手缩回去，不敢抬头', 'way', 6, { hem: 0, turn: 1, cx: 220, cy: 176, z: 1.7 }],
  ['你的信救了你', 'way', 6, { cx: 200, cy: 158, z: 1.25 }],
  ['走在路中间', 'home', 8, { x: 60, cx: 130, cy: 160, z: 1.4 }],
  ['到了首领家', 'yard', 7, { cx: 200, cy: 146, z: 1 }],
  ['哭的人停下来，嘲笑他', 'yard', 7, { laugh: 1, cx: 300, cy: 170, z: 1.7 }],
  ['拉着小姑娘的手', 'girl', 8, { grip: 1, cx: 214, cy: 186, z: 1.8 }],
  ['小姑娘就起来了', 'girl', 8, { up: 1, cx: 220, cy: 170, z: 1.5 }],
  ['两只小脚踩到了地上', 'feet', 7, { down: 1, cx: 198, cy: 182, z: 1.75 }],
  ['他把起来的人一个一个数了一遍', 'yardB', 7, { cx: 118, cy: 176, z: 2 }],
  ['两个瞎子跟在后面喊', 'blind', 8, { x: 120, cx: 130, cy: 154, z: 1.2 }],
  ['耶稣摸了摸他们的眼睛', 'blind', 7, { touch: 1, cx: 156, cy: 164, z: 2.5 }],
  ['两个人摸惯了对方的脸', 'blind', 8, { touch: 0, open: 1, cx: 118, cy: 166, z: 2.4 }],
  ['他们一出门', 'blind', 7, { off: 1, cx: 120, cy: 152, z: 1.15 }],
  ['又有人带来一个哑巴', 'mute', 9, { free: 1, cx: 200, cy: 164, z: 1.5 }],
  ['众人都很惊奇', 'mute', 7, { say: 1, cx: 220, cy: 146, z: 0.95 }],
  ['他是靠鬼王赶鬼的', 'mute', 7, { cx: 352, cy: 168, z: 1.9 }],
  ['耶稣走遍各城各村', 'villages', 9, { x: 1, cx: 200, cy: 146, z: 1 }],
  ['每到一处，人都从屋里出来', 'villages', 8, { out: 1, cx: 250, cy: 154, z: 1.2 }],
  ['像没有牧人的羊', 'sheep', 9, { run: 1, cx: 200, cy: 150, z: 1.05 }],
  ['耶稣转过来，对门徒说', 'field', 6, { cx: 130, cy: 162, z: 1.5 }],
  ['从这边的山脚', 'vast', 9, { cx: 270, cy: 150, z: 0.95 }],
  ['所以你们要求庄稼的主人', 'fieldB', 6, { cx: 150, cy: 154, z: 1.2 }],
  ['马太看了看自己的手', 'fieldB', 7, { x: 1, cx: 74, cy: 176, z: 2.6 }],
  ['耶稣把十二个人叫到跟前', 'twelve', 9, { call: 1, cx: 200, cy: 150, z: 0.95 }],
]);

const F = GOSPEL_FOLK;
const MORE = { jdisc: { ...F.zebedee, wrap: undefined, hair: '#2a1c1a', beard: '#2a1c1a', top: '#8a6236', cloth: '#8a6236', shade: '#694a28', sash: '#3a2a22' }, groom: { ...FOLK.john, hair: '#2a1a18', beard: '#2a1a18', top: '#f7f1e2', cloth: '#f7f1e2', shade: '#d8cdb4', sash: '#c2503f', edge: '#f0b451', turban: '#f0b451' }, piper: { ...F.mourner, wrap: undefined, bun: 0 }, bleederwell: { ...F.bleeder }, blind2: { ...F.blind, top: '#7d8f86', cloth: '#7d8f86', shade: '#5f6f67', wrap: undefined, hair: '#4a3a30', beard: '#4a3a30' }, sinner: { ...FOLK.magdalene, wrap: undefined, top: '#c9704a', cloth: '#c9704a', shade: '#a35434' } };
const sets = (K) => {
  const S = bibleStage(K, { ...F, ...MORE }), X = gospelStage(S, K);
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat } = S, { tone, crowd, little, matt, loaf, torch } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const moving = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const sit = (w, x, y, face, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), ...o });

  // ── 码头边的税关 ──
  const Q = 254;
  const awning = (now) => { for (const x of [18, 172]) limb([[x, 246], [x, 120]], '#6b4a32', 6); const n6 = 6, a = 4, b = 188, c = 20, d = 172; for (let n = 0; n < n6; n++) poly([[lerp(a, b, n / n6), 130], [lerp(c, d, n / n6), 104], [lerp(c, d, (n + 1) / n6), 104], [lerp(a, b, (n + 1) / n6), 130]], n % 2 ? '#efdcb4' : '#b8503f'); for (let n = 0; n < n6; n++) { const x = lerp(a, b, (n + 0.5) / n6); g.beginPath(); g.arc(x, 130, 15.3, 0, Math.PI); g.fillStyle = n % 2 ? '#e2cda2' : '#a24434'; g.fill(); } };
  const desk = (now, pen = 0) => {
    box(74, 208, 92, 7, '#a87c50', 2); for (const u of [80, 154]) box(u, 214, 6, 34, '#6b4a32'); box(86, 214, 68, 22, '#8a6040');
    poly([[82, 207], [88, 200], [114, 200], [112, 207]], '#f0e2bd'); for (let n = 0; n < 3; n++) limb([[89, 202 + n * 1.8], [108 - n * 3, 202 + n * 1.8]], 'rgba(90,60,44,.6)', 0.8); if (pen) limb([[96, 203], [110, 197]], '#5a3a2a', 1.8);
    for (let n = 0; n < 4; n++) for (let m = 0; m < 2 + (n % 3); m++) oval(122 + n * 10, 206 - m * 2.8, 5, 2.1, m % 2 ? '#e3e6e8' : '#b4bac0'); put(160, 208, 0.8, () => { limb([[0, 0], [0, -34]], '#8a6a3c', 3); const q = Math.sin(now) * 2; limb([[-16, -31 + q], [16, -31 - q]], '#c9a04a', 2.4); for (const f of [-1, 1]) { const y = -31 - f * q; limb([[f * 16 - 6, y + 14], [f * 16, y], [f * 16 + 6, y + 14]], '#c9a04a', 1); oval(f * 16, y + 15, 7.4, 2.4, '#c9a04a'); } });
  };
  const levi = (now, o = {}) => { box(34, 224, 26, 24, '#7d5a3e', 2); person('levi', 48, 250, { sit: 1, seat: 26, face: 1, breath: br(now), ...o }); };
  const prints = (now, x0, x1) => { for (let x = x0, n = 0; x > x1; x -= 19, n++) oval(x, 268 + (n % 2) * 7, 5.4, 2.5, 'rgba(120,84,52,.55)'); };
  const litter = (x, y, now, run, who) => { X.lying(who, x, y - 9, {}); poly([[x - 54, y], [x + 54, y], [x + 60, y + 7], [x - 60, y + 7]], '#c4a166'); limb([[x - 74, y + 4], [x + 74, y + 4]], '#7d5a3e', 4); };
  function quay({ now, p, B }) {
    const v = cam(p, now); X.lake(v, now, { boat: 0, nets: 0, far: 2 });
    lens(v, 0.9, () => crowd(430, 700, 232, 10, now, { k: 1.6, seed: 14, spread: 8, face: -1 }));
    lens(v, 1, () => {
      X.boat(p.boat, 222, 1, { now, rot: -0.02, sail: ramp(p.boat, 400, 560), crew: () => { if (p.boat > 376) { X.jesus(-20, -4, now, { h: 92 }); person('andrew', 60, -4, { k: 0.86, face: -1 }); person('peter', -70, -4, { k: 0.86, face: -1 }); } } });
      const ang = p.ang, off = p.off, up = p.up; limb([[176, 248], [176, 214]], '#6b4a32', 6);
      if (p.boat < 376) { person('peter', 304, Q - 6, { face: -1, breath: br(now, 2), ...RIM }); person('andrew', 404, Q - 6, { face: -1, breath: br(now, 5) }); for (const [w, x, n] of [['scribe', 336, 0], ['elder', 372, 1]]) person(w, x, Q + 2 + n * 4, { face: -1, nod: 0.12 * ang, h1: ang > 0.3 && !n ? [6, -52] : [lerp(12, 20, ang * n), lerp(-44, -64, ang * n)], h2: ang > 0.3 && !n ? [15, -55] : null, breath: br(now, n) }); X.jesus(p.jx, Q, now, { h: LIGHT.stand, lean: B.p.ang > 0.5 && up < 0.1 ? 0.12 : -0.12 }); }
      awning(now); levi(now, { nod: off > 0.6 ? 0.24 : -0.02, lean: p.set > 0.1 && off < 0.6 ? 0.26 : 0.1, h1: [36, -48 + (p.set ? 0 : Math.sin(now * 5) * 1.4)], h2: [24, -42] }); limb([[86, 200], [94, 188]], '#5a3a2a', 1.8); desk(now);
      const run = moving(p, B, 'bed', now);
      if (up < 0.12) { const h = lerp(204, 256, ramp(p.set, 0.6, 1)), x = p.bed, L = p.set > 0.9 ? 0 : 0.1; for (const [w, d, y] of [['bearer1', -72, -6], ['bearer2', 72, -6]]) person(w, x + (p.set > 0.9 ? d * 0.34 - 6 : d), Q + y - (p.set > 0.9 ? 6 : 0), { face: 1, step: run && run * 1.4 + d, lean: L, h1: p.set > 0.9 ? [8, -44] : [8, h - Q + 10], h2: p.set > 0.9 ? null : [2, h - Q + 10], breath: br(now, d) * 2 }); litter(x, h, now, run, 'paralytic'); for (const [w, d, y] of [['bearer3', -84, 12], ['bearer4', 62, 12]]) if (p.set < 0.9) person(w, x + d, Q + y, { face: 1, step: run && run * 1.4 + d + 1.5, lean: L, h1: [8, h - Q - 6], h2: [2, h - Q - 6] }); }
      else { const x = lerp(200, -70, ramp(off, 0.05, 1)), st = ramp(up, 0.12, 0.85), bend = 1 - st, w = off > 0.32 && off < 0.99 ? now * 6 : null; prints(now, 196, Math.max(x, -60)); for (const [q, d, y] of [['bearer1', -84, -6], ['bearer2', 88, -6]]) if (off < 0.5) person(q, 200 + d * 0.34 - 6, Q + y - 6, { face: 1, h1: [14, -80 - st * 8], h2: [10, -76], nod: -0.05, breath: br(now, d) }); if (st < 0.55) person('paralytic', x, Q + 10, { sit: 1 - st * 0.8, seat: 14 + st * 20, face: 1, lean: 0.4 * bend, h1: [20, -10], h2: [14, -8], ...RIM }); else { person('paralytic', x, Q + 10, { face: off > 0.02 ? -1 : 1, step: w, h1: [12, -90], h2: [6, -46], lean: 0.06, breath: br(now), ...RIM }); put(x - (off > 0.02 ? 6 : -6), Q - 86, 1, () => { oval(-28, 0, 8, 8, '#a88650'); box(-28, -8, 58, 16, '#c4a166', 4); oval(30, 0, 5, 8, '#9c7c49'); for (const u of [-12, 12]) limb([[u, -8], [u, 8]], '#7a5a3a', 2.4); }, off > 0.02 ? 0.08 : -0.08); } if (st < 0.55) matt(200, 266, 1.3); }
    });
  }
  function call({ now, p, B }) {
    const v = cam(p, now), u = p.up, go = p.go; X.lake(v, now, { boat: 1, nets: 0, far: 2 }); lens(v, 0.9, () => crowd(430, 700, 232, 8, now, { k: 1.6, seed: 14, spread: 8, face: -1 }));
    lens(v, 1, () => {
      prints(now, 196, -60); const jx = p.jx + 150 * go; awning(now); person('peter', 330 + go * 40, Q - 6, { face: -1, breath: br(now, 2), step: go > 0.02 && go < 0.95 ? now * 6 : null, ...RIM });
      if (u < 0.5 && go < 0.02) { levi(now, { nod: 0.5 * p.bow, lean: 0.16 * p.bow + 0.5 * ramp(u, 0, 0.5), h1: [34, -46], h2: [26, -44], ...(p.jx < 200 ? RIM : {}) }); desk(now, 1); }
      else { box(34, 224, 26, 24, '#7d5a3e', 2); const x = go > 0.01 ? lerp(66, 262, go) : 58; if (go < 0.12) { person('levi', x, 250, { face: 1, h1: [24, -44], h2: [14, -44], lean: 0.1 * (1 - ramp(u, 0.5, 1)), breath: br(now), ...RIM }); desk(now, 1); } else { desk(now, 1); person('levi', x, Q + 8, { face: 1, step: go < 0.98 ? now * 6 : null, breath: br(now), ...RIM }); } }
      X.jesus(jx, Q + 6, now, { h: LIGHT.stand, lean: go > 0.02 ? 0.14 : -0.14 });
    });
  }

  // ── 屋里的席面 ──
  const spread = (y, now) => { oval(200, y + 6, 132, 9, 'rgba(60,30,30,.25)'); poly([[78, y - 10], [322, y - 10], [336, y + 4], [64, y + 4]], '#a5764a'); box(64, y + 4, 272, 5, '#7d5436', 1); for (const [x, k] of [[96, 0.8], [168, 0.9], [240, 0.8], [306, 0.85]]) loaf(x, y - 1, k); for (const x of [120, 216, 280]) { oval(x, y - 4, 12, 3.4, '#b8743f'); oval(x, y - 5, 9, 2.2, '#7f8a4a'); } for (const x of [144, 194, 262]) X.cup(x, y - 1, 0.8); S.oil(224, y - 2, 0.8, now, 1); };
  function table(v, now, { full = 1, down = 0, give = 1, reach = 0, feel = 0, rise = 0, laugh = 1 } = {}) {
    const f = HOUSE.floor, q = laugh * Math.max(0, Math.sin(now * 2.4)) * 0.1, arr = (n) => ramp(full, n * 0.1, 0.5 + n * 0.1);
    X.jesus(200, f + 4, now, { h: LIGHT.sit + 12 }); const who = [['taxman', 252, -1, 0], ['sinner', 292, -1, 1], ['taxman2', 330, -1, 2], ['deaf', 368, -1, 4]];
    for (const [w, x, d, n] of who) { const k = arr(n); if (k > 0.96) { if (rise > 0.3) person(w, x + 10, f + 2, { face: d, breath: br(now, x) }); else sit(w, x, f + 4, d, now, { ...RIM, nod: -q * ((n + 1) % 2) + 0.2 * down, h1: n === 1 && !down ? [26, -38] : null }); } else if (k > 0.02) { const px = lerp(40, x, k); person(w, px, f + 2, { face: 1, step: now * 6, nod: 0.16 }); } }
    sit('peter', 160, f + 4, 1, now, { ...RIM }); if (rise < 0.3) sit('andrew', 106, f + 14, 1, now, { ...RIM, h1: give > 0.05 ? [lerp(20, 34, give), -34] : [20, -30] }); else person('andrew', 50, f + 4, { face: 1, breath: br(now, 1), ...RIM });
    spread(f + 26, now);
    const lx = 138; if (give > 0.3 && !feel) { if (down > 0.5) loaf(lx + 24, f + 24, 0.62); else loaf(lx + 24, f - 6, 0.62); } sit('levi', lx, f + 26, 1, now, { ...RIM, nod: 0.3 * down + 0.2 * feel, h1: feel > 0.2 ? [15, -34 + Math.sin(now * 2) * 2] : down > 0.5 ? [16, -20] : [24, -30], h2: feel > 0.2 ? [24, -24] : [18, -26] });
  }
  const DUSK = { time: 'dusk', lit: 0.8 };
  function meal({ now, p, B }) {
    const v = cam(p, now), f = HOUSE.floor, ph = p.ph, ask = p.ask; X.house(v, now, DUSK);
    lens(v, 1, () => {
      if (ph > 0.02) { g.save(); g.beginPath(); g.rect(0, 100, 60, 142); g.clip(); person('scribe', lerp(-60, 10, ph), f - 4, { face: 1, step: ph < 0.97 ? now * 6 : null, breath: br(now, 3) }); person('pharisee', lerp(-30, 38, ph), f, { face: 1, step: ph < 0.97 ? now * 6 : null, lean: 0.14 * ask, h1: ask > 0.1 ? [lerp(12, 20, ask), lerp(-44, -84, ask)] : [14, -48], nod: B.p.cx === 40 ? 0.12 : 0, breath: br(now) }); g.restore(); }
      if (ask > 0.02 || (ph > 0.9 && !p.down)) person('john', lerp(100, 74, ask), f + 2, { face: -1, breath: br(now, 4), nod: 0.08, h1: ask > 0.5 ? [14, -52] : null }); table(v, now, { full: p.full, down: p.down, give: p.give, laugh: p.full > 0.9 && p.down < 0.1 && p.ph < 0.1 ? 1 : 0 });
    });
  }
  function lane({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor; X.town(v, now, { time: 'dusk', open: 1, lit: 1 }); lens(v, 1, () => { person('pharisee', p.x, f + 8, { face: -1, step: moving(p, B, 'x', now) ? now * 4.6 : null, nod: 0.24, h1: [14, -76 + Math.sin(now * 3) * 2], h2: [8, -48], breath: br(now) }); });
  }
  function john({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, DUSK);
    lens(v, 1, () => { const m = p.in < 0.97 ? now * 6 : null; person('jamesalph', lerp(-30, 34, p.in), f - 2, { face: 1, step: m, breath: br(now, 2) }); person('jdisc', lerp(-10, 72, p.in), f + 4, { face: 1, step: m && m + 1, h1: [lerp(12, 28, p.ask), lerp(-44, -66, p.ask)], breath: br(now) }); table(v, now, { feel: p.feel, laugh: 0 }); });
  }
  function ruler({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, r = p.run; X.house(v, now, DUSK);
    lens(v, 1, () => { table(v, now, { laugh: 0, rise: r > 0.75 ? 1 : 0, down: 1 }); const x = lerp(10, 88, ramp(r, 0, 0.6)), k = ramp(r, 0.6, 0.9); if (k < 0.1) person('jairus', x, f + 14, { face: 1, step: now * 10, lean: 0.24, h1: [26, -62], h2: [20, -58] }); else X.kneel('jairus', x + 6, f + 34, { face: 1, lean: 0.24 + 0.1 * Math.sin(now * 1.6), nod: 0.14, h1: [32, -44], h2: [27, -40], ...RIM }); });
  }
  /** 喜酒 */
  function wedding({ now, p }) {
    const v = cam(p, now), u = p.gone; sky('night', v, now, { sun: [330, 22, 13], hills: ['#232a56', '#1c224a'], y: 180 }); const by = (n) => Math.abs(Math.sin(now * 3 + n));
    lens(v, 0.8, () => { flat(206, '#4a3a4a'); box(-1500, 150, 3400, 62, '#6a4a48'); limb([[-1500, 150], [1900, 150]], '#8a645a', 5); crowd(-160, 90, 212, 10, now, { k: 1.8, seed: 30, spread: 6, arms: 0.7 * (1 - u) }); crowd(330, 560, 212, 9, now, { k: 1.8, seed: 5, spread: 6, arms: 0.7 * (1 - u) }); });
    lens(v, 1, () => {
      flat(236, '#6b4c48'); poly([[60, 242], [340, 242], [374, 284], [26, 284]], '#8f3f4a'); limb([[54, 249], [346, 249]], '#f0b451', 2); limb([[34, 277], [366, 277]], '#f0b451', 2);
      for (const [a, b] of [[-160, 60], [60, 340], [340, 560]]) { const P = []; for (let n = 0; n <= 8; n++) P.push([lerp(a, b, n / 8), 74 + Math.sin((n / 8) * Math.PI) * 26]); limb(P, '#3a2a34', 1.6); for (let n = 1; n < 8; n += 2) S.oil(P[n][0], P[n][1] + 14, 0.9, now, 1 - 0.35 * u); }
      poly([[128, 236], [128, 118], [200, 96], [272, 118], [272, 236]], 'rgba(192,80,64,.5)'); limb([[128, 238], [128, 118], [200, 96], [272, 118], [272, 238]], '#e0a84c', 4); box(150, 214, 104, 24, '#7d5a3e', 3); box(154, 206, 96, 10, '#c2503f', 4);
      person('woman', 224, 240, { sit: 1, seat: 28, face: -1, nod: 0.05 + 0.25 * u, breath: br(now) }); if (u < 0.05) person('groom', 178, 240, { sit: 1, seat: 28, face: 1, h1: [26, -58 - by(0) * 4], breath: br(now, 2) }); else { const x = lerp(178, -190, u); person('groom', x, 246, { face: -1, step: u < 0.98 ? now * 6 : null }); person('herodian', x - 30, 250, { face: -1, step: now * 6 }); person('man2', x + 34, 250, { face: -1, step: now * 6 + 1, h1: [20, -60] }); }
      sit('hired', 320, 262, -1, now, { h1: [24, -26 - by(0) * 10 * (1 - u)], h2: [16, -26 - by(1.5) * 10 * (1 - u)], nod: 0.2 * u }); put(300, 266, 1, () => { poly([[-14, -20], [14, -20], [8, 0], [-8, 0]], '#8a5a34'); oval(0, -20, 14, 4, '#ecdcb8'); }); sit('bearer3', 84, 262, 1, now, { h1: u > 0.5 ? [16, -16] : [30, -48 - by(0.7) * 5], nod: 0.25 * u }); if (u < 0.5) X.cup(114, 214 - by(0.7) * 5, 0.8);
    });
  }
  /** 旧袍子上的新补丁 */
  function mend({ now, p }) {
    const v = cam(p, now), t = ramp(p.tear, 0.35, 1), sw = Math.sin(now * 0.9) * 2; X.bethany(v, now, { time: 'day' });
    lens(v, 1, () => {
      limb([[60, 62], [360, 62]], '#7a5a3a', 3); const c = '#8d7f78', d = '#6f625d'; poly([[158, 62], [262, 62], [306, 122], [286, 138], [262, 110], [270 + sw, 236], [150 + sw, 236], [158, 110], [134, 138], [114, 122]], c); poly([[236, 62], [262, 62], [306, 122], [286, 138], [262, 110], [270 + sw, 236], [240 + sw, 236]], d); poly([[192, 60], [228, 60], [210, 82]], '#5a4e4a'); limb([[152 + sw, 230], [268 + sw, 230]], '#5a4e4a', 3); for (const [x, y] of [[170, 214], [246, 206], [174, 92]]) for (let n = 0; n < 3; n++) limb([[x + n * 4, y], [x + n * 4 + 1, y + 8]], '#5a4e4a', 1.2);
      const cx = 208, cy = 158, h = lerp(26, 17, t), o = lerp(0, 17, t); if (t > 0.02) { const P = []; for (let n = 0; n < 18; n++) { const a = (n / 18) * 6.283, r = h + 4 + o * (n % 2 ? 1 : 0.55); P.push([cx + Math.cos(a) * r * 1.1, cy + Math.sin(a) * r]); } poly(P, '#3a2c2c'); for (const [a, l] of [[0.5, 42], [2.5, 38], [4.1, 34]]) poly([[cx + Math.cos(a - 0.2) * h, cy + Math.sin(a - 0.2) * h], [cx + Math.cos(a) * (h + l * t), cy + Math.sin(a) * (h + l * t)], [cx + Math.cos(a + 0.2) * h, cy + Math.sin(a + 0.2) * h]], '#3a2c2c'); }
      poly([[cx - h, cy - h], [cx + h, cy - h + t * 3], [cx + h - t * 3, cy + h], [cx - h + t * 2, cy + h - t * 3]], '#4f9ab4'); for (let n = 0; n < 6; n++) { const u = -h + 4 + (n * (h * 2 - 8)) / 5; if (n % 2 === 0 || t < 0.4) { limb([[cx + u, cy - h - 4], [cx + u, cy - h + 4]], '#f4ecd9', 1.6); limb([[cx + u, cy + h - 4], [cx + u, cy + h + 4]], '#f4ecd9', 1.6); } }
      const q = t < 0.05 ? Math.sin(now * 3) * 5 : 0; person('woman2', 330, 246, { face: -1, h1: t > 0.4 ? [22, -78] : [64, -84 + q], h2: t > 0.4 ? [12, -50] : [40, -70], nod: 0.1, breath: br(now), lean: 0.08 });
    });
  }
  /** 皮袋：旧的撑破，新的装得住 */
  function wine({ now, p }) {
    const v = cam(p, now), b = ramp(p.burst, 0.45, 0.8), sw = p.burst < 0.6 ? 1 + 0.18 * ramp(p.burst, 0, 0.45) : 1; X.house(v, now, { time: 'day' });
    const skin = (x, c, d, k, flat_) => put(x, 0, 1, () => { limb([[0, 62], [0, 96]], '#6b4a32', 3); g.beginPath(); g.moveTo(-8, 96); g.bezierCurveTo(-20 * k, 110, -52 * k, 150, -44 * k, lerp(200, 170, flat_)); g.quadraticCurveTo(0, lerp(228, 196, flat_), 44 * k, lerp(200, 170, flat_)); g.bezierCurveTo(52 * k, 150, 20 * k, 110, 8, 96); g.closePath(); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(8, 96); g.bezierCurveTo(20 * k, 110, 52 * k, 150, 44 * k, lerp(200, 170, flat_)); g.quadraticCurveTo(26 * k, lerp(216, 184, flat_), 14 * k, lerp(210, 178, flat_)); g.quadraticCurveTo(34 * k, 150, 8, 96); g.fillStyle = d; g.fill(); box(-9, 90, 18, 9, '#5a3a2a', 2); for (const s of [-1, 1]) limb([[s * 40 * k, lerp(198, 168, flat_)], [s * 52 * k, lerp(212, 186, flat_)]], c, 9); });
    lens(v, 1, () => {
      limb([[60, 60], [350, 60]], '#7d5a3e', 7); const s = lerp(sw, 0.72, b), pulse = 1 + 0.02 * Math.sin(now * 5) * (1 - b); skin(136, '#7a6a5c', '#5f5146', s * pulse, b * 0.4); for (let n = 0; n < 7; n++) limb([[112 + n * 8, 140 + (n % 3) * 14], [116 + n * 8, 150 + (n % 3) * 14]], '#4a3e36', 1.4);
      if (b > 0.02) { poly([[126, 150], [140, 160], [132, 172], [150, 190], [120, 192], [112, 170]], '#3a1420'); for (let n = 0; n < 12; n++) { const u = W1(now * 0.8 + n / 12); oval(130 + (RN[n] - 0.5) * 40 * u * 2 + (n % 2 ? 1 : -1) * 6, 180 + u * u * 70, 3.4, 5, `rgba(122,31,56,${b})`); } oval(136, 256, 74 * b, 11 * b, '#7a1f38'); oval(120, 254, 26 * b, 3 * b, 'rgba(240,180,190,.4)'); } else for (let n = 0; n < 6; n++) { const u = W1(now * 0.5 + n / 6); oval(136 + (RN[n] - 0.5) * 12, 90 - u * 16, 2.4 * (1 - u) + 0.4, 2.4 * (1 - u) + 0.4, '#b85a70'); }
      skin(270, '#b9804a', '#94622f', 1 + 0.07 * p.burst + 0.03 * Math.sin(now * 2.2), 0); glow(270, 160, 80, 0.25 * b); person('zebedee', 356, 246, { face: -1, h1: b > 0.3 ? [16, -88] : [28, -60], nod: 0.05, breath: br(now) });
    });
  }

  // ── 街上的女人 ──
  function way({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, t = p.turn, h = p.hem, wm = moving(p, B, 'wx', now), go = B.p.cx === 200 && !t && B.p.wx === 60 ? now * 6 : null; X.town(v, now, { time: 'dusk', crowd: 5, lit: 0.4 });
    lens(v, 1, () => {
      const jx = 258; person('jairus', 336, f + 4, { face: t > 0.5 ? -1 : 1, step: go, breath: br(now, 1), h1: t > 0.5 ? null : [26, -60] }); person('peter', 300, f + 2, { face: t > 0.5 ? -1 : 1, step: go && go + 1, breath: br(now, 2), ...RIM }); person('andrew', 380, f, { face: 1, step: go && go + 2, breath: br(now, 5) });
      const hd = B.p.cx === 92, x = p.wx; person('bleeder', x, f - 1, { face: 1, step: wm && wm * 0.9, lean: h > 0.02 ? 0.62 * h : 0.12 + 0.24 * t, nod: h > 0.3 ? 0.1 : 0.2 + 0.24 * t, h1: h > 0.02 ? [lerp(12, 56, h), lerp(-46, -22, h)] : t > 0.3 ? [6, -62] : [10, -62], h2: t > 0.3 ? [12, -58] : [14, -56], breath: br(now, 3) * (1 + t), ...(x > 150 ? RIM : {}) });
      X.jesus(jx, f + 4, now, { h: LIGHT.stand, lean: go ? 0.14 : -0.16 * t }); if (h > 0.02) { glow(x + 56, f - 22, 26 * h, 1, '255,250,226'); } 
      person('john', 26, f + 6, { face: 1, step: go && go + 3, breath: br(now, 6) }); person('levi', 92, f + 10, { face: 1, step: go && go + 4, nod: hd ? 0.12 : 0.02, h1: hd ? [15, -58] : null, breath: br(now), ...RIM });
    });
  }
  function home({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor; X.town(v, now, { time: 'dusk', crowd: 8, lit: 0.8, open: 0 }); lens(v, 1, () => { person('man2', 318, f - 2, { face: -1, breath: br(now, 1) }); person('woman2', 354, f, { face: -1, breath: br(now, 2) }); person('bleederwell', p.x, f + 16, { face: -1, step: moving(p, B, 'x', now) ? now * 6 : null, nod: -0.06, breath: br(now), rim: 0.8, rimC: '255,214,150' }); });
  }
  // ── 首领家 ──
  const flute = (x, y, f) => limb([[x + f * 14, y - 84], [x + f * 38, y - 66]], '#d9b478', 3.4);
  function yard({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, o = p.out, L = p.laugh, late = B.set === 'yardB'; X.town(v, now, { time: 'dusk', open: 1, lit: 1, crowd: o > 0.5 ? 0 : 9 });
    lens(v, 1, () => {
      if (!late) { X.jesus(170, f + 2, now, { h: LIGHT.stand }); person('jairus', 132, f, { face: 1, nod: 0.2, breath: br(now, 1), ...RIM });
        for (const [n, [w, x]] of [['mourner', 280], ['piper', 318], ['piper', 350], ['woman2', 384], ['mourner', 420]].entries()) { const pp = w === 'piper', a = L > 0.5; person(w, x, f + (n % 2) * 6, { face: -1, lean: a ? -0.1 + 0.1 * Math.sin(now * 6 + n) : 0.1, nod: a ? -0.16 : pp ? 0.05 : 0.2 + 0.1 * Math.sin(now * 2 + n), h1: pp && !a ? [28, -76] : a ? (n % 2 ? [30, -76] : [12, -50]) : [12, -82], h2: pp && !a ? [20, -82] : a ? [8, -48] : [6, -80], breath: br(now, n) }); if (pp && !a) flute(x, f + (n % 2) * 6, -1); } }
      else for (const [x, y, r] of [[266, 262, 0.2], [318, 270, -0.3], [352, 260, 0.1]]) put(x, y, 1, () => limb([[-13, 0], [13, 0]], '#d9b478', 3.4), r);
      const cnt = late ? 1 : 0; person('levi', late ? 116 : 60, f + 8, { face: 1, nod: cnt * 0.2, h1: cnt ? [20, -62] : null, h2: cnt ? [16 + Math.sin(now * 2.4) * 2, -58] : null, breath: br(now), ...RIM }); if (cnt) for (let n = 0; n < 3; n++) limb([[135, f - 56 + n * 1.5], [140 + n * 2, f - 64 + n * 3]], '#b07850', 2.4); person('peter', late ? 62 : 20, f + 4, { face: 1, breath: br(now, 3) });
    });
  }
  function girl({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, u = p.up; X.house(v, now, { time: 'dusk', lit: 0.7 });
    lens(v, 1, () => {
      box(0, 120, 60, 120, '#6e4a34'); for (const u2 of [15, 30, 45]) limb([[u2, 122], [u2, 238]], '#523524', 1.6); X.couch(236, f + 6, 118, 'dusk', '#a86a7a'); person('jairuswife', 330, f + 4, { face: -1, nod: 0.2 * (1 - u), h1: u > 0.5 ? [30, -60] : [12, -78], h2: u > 0.5 ? [24, -56] : [8, -74], breath: br(now, 2) }); person('jairus', 364, f + 2, { face: -1, breath: br(now, 1) }); 
      const s = ramp(u, 0.1, 0.45), st = ramp(u, 0.65, 0.95); if (s < 0.05) put(232, f - 26, 0.74, () => { X.lying('girl', 0, 0, { flip: 0 }); }); else if (st < 0.05) put(236, f + 6, 0.74, () => person('girl', 0, 0, { sit: 1, seat: 37, face: -1, lean: lerp(-0.8, 0, s), h1: [28, -58], breath: br(now) })); else person('girl', lerp(222, 206, st), f + 12, { k: 0.74, face: -1, h1: [24, -66], breath: br(now), ...RIM });
      if (s < 0.05) poly([[214, f - 18], [218, f - 34], [262, f - 34], [286, f - 26], [288, f - 16]], '#d9c9a4'); X.jesus(152, f + 8, now, { h: LIGHT.stand, lean: 0.3 * p.grip * (1 - st), to: st > 0.05 ? [188, f - 38] : [208, f - 38], grip: p.grip });
    });
  }
  /** 从院子里隔着门看：两只小脚 */
  function feet({ now, p }) {
    const v = cam(p, now), u = ramp(p.down, 0.15, 0.7); lens(v, 0.85, () => { box(-1600, -900, 3600, 2400, '#b98a5e'); box(-1600, 206, 3600, 900, '#a5805c'); poly([[150, 212], [300, 212], [324, 236], [130, 236]], '#a8604a'); glow(150, 120, 180, 0.75, '255,226,150'); X.couch(262, 214, 120, 'day', '#a86a7a'); });
    lens(v, 0.85, () => { person('girl', 244, lerp(212, 219, u), { k: 0.98, sit: 1, seat: 29, face: -1, lean: lerp(-0.2, 0.06, u), nod: 0.24 * u, h1: [30, -46], h2: [8, -30], breath: br(now) }); if (u > 0.9) glow(224, 222, 40, 0.4, '255,240,200'); X.jesus(150, 226, now, { h: 150, to: [214, 172], grip: 1 }); });
    lens(v, 1.15, () => { const c = '#4a4048'; g.beginPath(); g.rect(-1600, -900, 3600, 2400); g.moveTo(126, 260); g.lineTo(126, 60); g.lineTo(312, 60); g.lineTo(312, 260); g.closePath(); g.fillStyle = c; g.fill('evenodd'); for (let n = 0; n < 60; n++) { const x = -260 + (n % 12) * 76, y = -60 + Math.floor(n / 12) * 72; if (x > 60 && x < 330) continue; box(x, y, 66, 62, n % 3 ? '#554a52' : '#41383f', 6); } box(112, 50, 214, 13, '#6d6462', 2); box(110, 256, 220, 12, '#6d6462', 2); });
    lens(v, 1.25, () => person('levi', 116, 270, { k: 1.25, face: 1, nod: 0.1, breath: br(now), rim: 0.5, rimC: LIGHT.rim }));
  }

  // ── 两个瞎子、哑巴 ──
  function blind({ now, p, B }) {
    const v = cam(p, now), f = HOUSE.floor, m = moving(p, B, 'x', now), o = p.open, off = p.off; X.house(v, now, { time: 'day' });
    lens(v, 1, () => {
      person('peter', 286, f + 2, { face: -1, breath: br(now, 2), ...RIM }); person('levi', 324, f + 4, { face: -1, breath: br(now), ...RIM }); const ox = off > 0.02 ? -210 * off : 0, w = off > 0.02 && off < 0.98 ? now * 9 : m;
      const face = o > 0.4 && off < 0.02; person('blind2', p.x - 36 + ox, f + 2, { face: off > 0.02 ? -1 : 1, step: w && w + 1, h1: face ? [30, -84] : off > 0.02 ? [22, -92 + Math.sin(now * 8) * 5] : [32, -80], h2: null, nod: face ? 0 : -0.06, breath: br(now, 1), ...RIM });
      person('blind', p.x + 14 + ox * 0.8, f + 6, { face: off > 0.02 || face ? -1 : 1, step: w, h1: m ? [34, -58 + Math.sin(now * 3) * 4] : off > 0.02 ? [22, -90 - Math.sin(now * 8) * 5] : face ? [26, -86] : [16, -50], nod: -0.04, breath: br(now, 3), ...RIM });
      const tk = p.touch; X.jesus(204, f + 6, now, { h: LIGHT.stand, lean: -0.16 * tk, to: [p.x + 27, f - 90], grip: tk }); if (tk > 0.3) glow(p.x + 27, f - 90, 34 * tk, 0.8, '255,248,220');
    });
  }
  function mute({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, u = ramp(p.free, 0.3, 0.75), t = ramp(p.free, 0.8, 1); X.town(v, now, { crowd: 8, open: 1 });
    lens(v, 1, () => {
      person('peter', 36, f - 2, { face: 1, breath: br(now, 2) }); person('levi', 78, f + 4, { face: 1, nod: 0.04, h1: [15, -56], breath: br(now), ...RIM }); X.jesus(142, f + 4, now, { h: LIGHT.stand, lean: 0.2 * (1 - t), to: [196, f - 82], grip: Math.sin(Math.PI * cl(p.free)) });
      person('deaf', 206, f + 8, { face: t > 0.5 ? 1 : -1, nod: lerp(0.4, -0.04, u), lean: lerp(0.24, t > 0.5 ? -0.08 : 0, u), h1: t > 0.2 ? [15, -80] : [12, -46], h2: t > 0.2 ? [10, -58] : [6, -44], breath: br(now, 1) * (1 + t), ...RIM }); person('brother', 246, f, { face: -1, h1: u < 0.4 ? [30, -62] : p.say > 0.3 ? [22, -92] : [14, -52], breath: br(now, 4) }); person('woman', 280, f + 6, { face: -1, h1: p.say > 0.3 ? [12, -84] : null, h2: p.say > 0.3 ? [8, -80] : null, breath: br(now, 5) });
      person('scribe', 336, f - 1, { face: 1, h1: [16, -66 + Math.sin(now * 2.6) * 4], h2: [12, -48], breath: br(now, 6) }); person('scribe2', 370, f + 4, { face: -1, nod: 0.12, h1: [10, -50], breath: br(now, 7) }); person('pharisee', 406, f + 2, { face: -1, breath: br(now, 8), nod: 0.02 });
    });
  }

  // ── 各城各村 ──
  function villages({ now, p }) {
    const v = cam(p, now), f = 252, o = p.out; X.road(v, now, { time: 'day' });
    lens(v, 0.72, () => { for (const [x, k] of [[-330, 1.1], [-240, 1], [-120, 1.15], [30, 1], [330, 1.2], [420, 1], [560, 1.1], [660, 1]]) S.house(x - 60 * p.x, 222, k, 0, '#cbb79a', '#a8947a'); });
    lens(v, 0.92, () => { crowd(lerp(470, 262, o), lerp(760, 560, o), 236, 4 + Math.round(16 * o), now, { k: 1.9, seed: 9, spread: 8, face: -1, arms: 0.2 }); });
    lens(v, 1, () => { const x = lerp(60, 170, p.x), m = p.x < 0.98 ? now * 6 : null; X.jesus(x + 46, f, now, { h: LIGHT.stand, lean: m ? 0.14 : 0 }); ['peter', 'levi', 'andrew', 'james', 'john'].forEach((w, n) => person(w, x - n * 36 - 4, f + (n % 2) * 6, { face: 1, step: m && m + n, breath: br(now, n), ...(n < 2 ? RIM : {}) })); if (o > 0.02) for (const [n, [w, d, k]] of [['widowp', 290, 1], ['cyrene', 326, 1], ['boy', 262, 0.72], ['motherlaw', 362, 1]].entries()) person(w, d + (1 - o) * 220, f + (n % 2) * 5, { k, face: -1, step: o < 0.97 ? now * 6 + n : null, lean: n === 0 || n === 3 ? 0.16 : 0, h1: n % 2 ? [26, -58] : null, breath: br(now, n) }); });
  }
  /** 没有牧人的羊 */
  function sheep({ now, p }) {
    const v = cam(p, now); sky('dusk', v, now, { sun: [320, 130, 18], hills: ['#7a5a62', '#8a6a5a'], y: 176 }); lens(v, 0.6, () => S.ridge(206, 26, '#9a8a58', 0.012, 2));
    lens(v, 1, () => { flat(222, '#a89a5c'); for (let n = 0; n < 60; n++) { const x = -600 + RN[n] * 1600, y = 232 + RN[n + 70] * 66; limb([[x, y], [x + 1, y - 6]], '#8a8048', 1.8); } for (const [x, y, k] of [[60, 244, 1.2], [342, 252, 1.4], [220, 230, 0.7]]) S.rock(x, y, k, '#a08c78', '#7d6a58'); for (let m = 0; m < 9; m++) limb([[300 + m * 5, 268], [290 + m * 9, 246 - (m % 3) * 6]], '#6a5a3c', 2.2);
      const r = p.run; for (let n = 0; n < 15; n++) { const a = RN[n + 4] * 6.283, d = (40 + ((n * 0.618) % 1) * 190) * (0.5 + 0.75 * r), x = 200 + Math.cos(a) * d * 1.05, y = 256 + Math.sin(a) * d * 0.16, down = n % 5 === 0, f = n % 3 ? (Math.cos(a) > 0 ? 1 : -1) : (Math.cos(a) > 0 ? -1 : 1); if (down) put(x, y, 0.95, () => { for (const [u, w, q] of [[-9, -7, 8], [0, -9, 9], [9, -7, 8]]) oval(u, w, q, q * 0.8, '#e6dcc4'); oval(17, -3, 5.4, 4, '#6a5346'); }, 0, f); else S.sheep(x, y - (r > 0.02 && r < 0.98 ? Math.abs(Math.sin(now * 9 + n)) * 3 : 0), 0.95 + (y - 232) * 0.006, now, n % 4 ? '#f2ead9' : '#ddd0b8', f, n % 4 === 1 ? 0.7 : 0); }
    });
  }
  /** 一望无边的麦田，一个人一把镰刀 */
  function field({ now, p, B }) {
    const v = cam(p, now), b = p.x; sky('day', v, now, { sun: [90, 20, 15], hills: ['#a5a08c', '#94936a'], y: 150 });
    lens(v, 0.5, () => { flat(158, '#d9b04e'); for (let r = 0; r < 5; r++) for (let n = 0; n < 60; n++) { const x = -640 + n * 27 + r * 9; limb([[x, 166 + r * 9], [x + Math.sin(now + n) * 1.4, 158 + r * 9]], n % 2 ? '#e8c462' : '#c99a3a', 2); } });
    lens(v, 0.8, () => { box(-1500, 206, 3400, 900, '#cfa142'); S.wheat(-560, 960, 224, 34, now); const x = 330; person('farmer', x, 232, { k: 0.62, face: -1, lean: 0.55, nod: 0.1, h1: [40 + Math.sin(now * 2.6) * 8, -26], h2: [28, -30] }); limb([[x - 25 - Math.sin(now * 2.6) * 5, 216], [x - 38 - Math.sin(now * 2.6) * 5, 210], [x - 44 - Math.sin(now * 2.6) * 5, 218]], '#dfe3e6', 2.2); S.wheat(-560, 960, 250, 34, now); });
    if (B.set === 'vast') return lens(v, 1, () => S.wheat(-560, 960, 300, 54, now));
    lens(v, 1, () => { poly([[-1500, 236], [120, 236], [300, 262], [420, 330], [-1500, 900]], '#dcc294'); limb([[-1500, 236], [120, 236], [300, 262]], '#a89660', 2.4); X.jesus(166, 256, now, { h: LIGHT.stand, lean: -0.08 }); person('peter', 118, 254, { face: 1, breath: br(now, 2), ...RIM }); person('levi', 74, 260, { face: 1, nod: 0.34 * b, h1: [lerp(6, 24, b), lerp(-40, -62, b)], h2: [lerp(-5, 19, b), lerp(-40, -56, b)], breath: br(now), ...RIM }); person('john', 34, 256, { face: 1, breath: br(now, 5) }); person('andrew', -4, 262, { face: 1, breath: br(now, 6) }); S.wheat(260, 900, 330, 60, now); });
  }
  function twelve({ now, p }) {
    const v = cam(p, now), Y = HILL.y; X.hillside(v, now, { time: 'dawn', crowd: 0 });
    lens(v, 1, () => { X.jesus(322, Y(322), now, { h: LIGHT.stand + 4, lean: -0.08 }); TWELVE.filter((w) => w !== 'levi').forEach((w, n) => { const x = 272 - n * 25 + (n % 2) * 4, k = ramp(p.call, n * 0.05, 0.45 + n * 0.05); person(w, x - (1 - k) * 120, Y(x) + (n % 2) * 9 - 2, { face: 1, k: 0.96, step: k > 0.01 && k < 0.98 ? now * 6 + n : null, breath: br(now, n), ...(n < 4 ? RIM : {}) }); }); const k = ramp(p.call, 0.4, 1); person('levi', lerp(-140, -26, k), Y(-26) + 12, { face: 1, step: k < 0.97 ? now * 6 : null, nod: -0.02, h1: k > 0.95 ? [14, -56] : null, breath: br(now), rim: 0.6, rimC: LIGHT.rim }); });
  }
  return { quay, quayB: quay, call, meal, mealB: meal, lane, john, ruler, wedding, mend, wine, way, home, yard, yardB: yard, girl, feet, blind, mute, villages, sheep, field, fieldB: field, vast: field, twelve };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
