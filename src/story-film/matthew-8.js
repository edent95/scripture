// 《马太福音》第 8 章，「讲成故事」：一个总往后退的年轻门徒，一天一夜里听见几次「一句话」。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 };
const START = {
  down: { ...C, go: 0, part: 0, lep: -190, kn: 0, grip: 0 }, well: { ...C, off: 0, leave: 0 },
  streetB: { ...C, ct: 222, bow: 0.4, turn: 1, back: 0, go: 0 }, streetC: { ...C, ct: 222, bow: 0.2, turn: 0.4, back: 1, go: 0 }, own: { ...C }, shoreB: { ...C, scr: 168, say: 1, yx: 96, ab: 0, rope: 0 }, gadB: { ...C, wx: 246, cry: 0, yb: 1, sat: 0 },
  street: { ...C, ct: 330, bow: 0, turn: 1, back: 0, go: 0 }, barracks: { ...C, run: 0 }, feast: { ...C, come: 0 }, outer: { ...C, shut: 0 }, bed: { ...C, up: 0 },
  mother: { ...C, grip: 0, up: 0, fire: 0 }, door: { ...C, more: 0, heal: 0 },
  shore: { ...C, scr: -60, say: 0, yx: 96, ab: 0, rope: 0 }, plea: { ...C, say: 0, look: 0, wade: 0, ab: 0 }, den: { ...C, fly: 0 },
  wave: { ...C, rise: 0 }, storm: { ...C, storm: 1, wake: 0, craw: 40, up: 0 }, calm: { ...C, let: 0 },
  gad: { ...C, wx: 400, cry: 0, yb: 0, sat: 0 }, pigs: { ...C, run: 0 }, folk: { ...C, come: 0, side: 0, beg: 0 }, leave: { ...C, jump: 0, hand: 0 }, lift: { ...C, up: 0 },
};
export const BEATS = chain(START, [
  ['下山以前，家里捎来一句话', 'down', 8, { cx: 290, cy: 150, z: 1.9 }],
  ['跟着耶稣往山下走', 'down', 7, { go: 1, cx: 214, cy: 146, z: 1 }],
  ['前面的人忽然往两边躲', 'down', 7, { part: 1, lep: -40, cx: 110, cy: 160, z: 1.2 }],
  ['年轻人也往后退，退得比谁都快', 'down', 6, { cx: 296, cy: 160, z: 1.9 }],
  ['那个人走进来，跪下', 'down', 8, { lep: 150, kn: 1, cx: 176, cy: 178, z: 1.6 }],
  ['耶稣没有退', 'down', 7, { grip: 1, cx: 170, cy: 198, z: 2.6 }],
  ['我肯，', 'down', 6, { cx: 200, cy: 160, z: 1.15 }],
  ['那个人把手举到眼前', 'well', 8, { off: 1, cx: 160, cy: 170, z: 2.1 }],
  ['耶稣叮嘱他', 'well', 6, { cx: 200, cy: 158, z: 1.3 }],
  ['那个人走远了', 'well', 8, { leave: 1, cx: 300, cy: 176, z: 2 }],
  ['街上站着一个罗马军官', 'street', 7, { cx: 214, cy: 146, z: 1.02 }],
  ['有一个把脸转了过去', 'street', 6, { cx: 58, cy: 170, z: 1.8 }],
  ['低下了头', 'street', 7, { ct: 222, bow: 1, cx: 190, cy: 166, z: 1.6 }],
  ['年轻人愣住了', 'street', 6, { cx: 118, cy: 172, z: 2.1 }],
  ['我去治好他', 'street', 5, { bow: 0, cx: 184, cy: 160, z: 1.3 }],
  ['先开口拦住他的', 'street', 8, { bow: 0.4, cx: 226, cy: 170, z: 2.2 }],
  ['他上头有长官', 'barracks', 9, { run: 1, cx: 190, cy: 150, z: 1.1 }],
  ['耶稣听了很惊奇', 'streetB', 8, { bow: 0.2, back: 1, turn: 0.4, cx: 150, cy: 156, z: 1.3 }],
  ['许多人从东方、西方来', 'feast', 9, { come: 1, cx: 200, cy: 150, z: 1 }],
  ['赶到外面的黑暗里去', 'outer', 8, { shut: 1, cx: 190, cy: 156, z: 1.2 }],
  ['百夫长什么也没有再问', 'streetC', 7, { bow: 0, go: 1, back: 0, cx: 262, cy: 152, z: 1.2 }],
  ['已经掀开被子', 'bed', 8, { up: 1, cx: 206, cy: 180, z: 1.7 }],
  ['发着烧躺在床上', 'mother', 7, { cx: 230, cy: 158, z: 1.3 }],
  ['下床生火，招待客人', 'mother', 9, { grip: 1, up: 1, fire: 1, cx: 240, cy: 176, z: 1.7 }],
  ['天一黑，门口就站满了人', 'door', 8, { more: 1, cx: 190, cy: 146, z: 1 }],
  ['凡是生病的，他都治好了', 'door', 7, { heal: 1, cx: 170, cy: 176, z: 1.6 }],
  ['年轻人端着灯站在门边', 'door', 6, { cx: 302, cy: 168, z: 2.2 }],
  ['渡到湖对岸去', 'shore', 6, { cx: 230, cy: 146, z: 0.95 }],
  ['有个文士挤到前面来', 'shore', 7, { scr: 168, say: 1, cx: 190, cy: 172, z: 1.7 }],
  ['狐狸有洞', 'den', 9, { fly: 1, cx: 200, cy: 150, z: 1.05 }],
  ['文士没有再开口', 'shoreB', 6, { say: 0, cx: 168, cy: 166, z: 2 }],
  ['缆绳解开了', 'shoreB', 6, { rope: 1, cx: 210, cy: 156, z: 1.15 }],
  ['请准我先回去埋葬', 'plea', 7, { say: 1, cx: 172, cy: 174, z: 1.9 }],
  ['回家的路就在他背后', 'plea', 8, { look: 1, cx: 14, cy: 152, z: 1.2 }],
  ['耶稣对他说：「跟从我', 'plea', 7, { look: 0, say: 0, cx: 186, cy: 160, z: 1.5 }],
  ['水一下一下漫到他的脚边', 'plea', 7, { wade: 1, cx: 150, cy: 200, z: 2.2 }],
  ['年轻人最后一个上了船', 'plea', 9, { ab: 1, cx: 330, cy: 150, z: 1.05 }],
  ['浪比船还高', 'wave', 8, { rise: 1, cx: 200, cy: 142, z: 1 }],
  ['年轻人抱住桅杆，满嘴是水', 'storm', 7, { cx: 214, cy: 160, z: 1.9 }],
  ['浪盖过了船帮，他还在睡', 'storm', 7, { cx: 112, cy: 166, z: 2 }],
  ['彼得和几个人爬过去叫他', 'storm', 7, { craw: -34, wake: 0.3, cx: 150, cy: 160, z: 1.5 }],
  ['浪还在打，风还在吼', 'storm', 7, { wake: 1, cx: 170, cy: 150, z: 1.15 }],
  ['年轻人抓着桅杆，听见了', 'storm', 6, { cx: 216, cy: 156, z: 2.3 }],
  ['斥责风，斥责湖', 'storm', 8, { up: 1, storm: 0.02, cx: 190, cy: 140, z: 0.9 }],
  ['水从帆绳上滴下来', 'calm', 8, { cx: 200, cy: 140, z: 0.95 }],
  ['有人小声说', 'calm', 6, { cx: 270, cy: 164, z: 1.9 }],
  ['年轻人慢慢松开了桅杆', 'calm', 8, { let: 1, cx: 212, cy: 160, z: 2 }],
  ['船靠了对岸', 'gad', 7, { wx: 400, cx: 236, cy: 140, z: 0.95 }],
  ['两个人从坟洞里冲了出来', 'gad', 7, { wx: 292, yb: 1, cx: 250, cy: 156, z: 1.25 }],
  ['大声喊叫：「上帝的儿子', 'gad', 7, { wx: 246, cry: 1, cx: 236, cy: 174, z: 1.8 }],
  ['时候还没到，你就到这里', 'gad', 7, { cx: 212, cy: 132, z: 1.2 }],
  ['耶稣只说了一声', 'gad', 5, { cry: 0, cx: 184, cy: 170, z: 1.7 }],
  ['整群猪忽然跑起来', 'pigs', 8, { run: 1, cx: 210, cy: 150, z: 1 }],
  ['坟地里也静了', 'gadB', 7, { sat: 1, cx: 262, cy: 190, z: 2 }],
  ['不多久，全城的人都出来了', 'folk', 7, { come: 1, cx: 240, cy: 146, z: 1 }],
  ['年轻人往旁边让', 'folk', 6, { side: 1, cx: 120, cy: 166, z: 1.8 }],
  ['看了看空了的山坡', 'folk', 7, { beg: 1, cx: 270, cy: 168, z: 1.5 }],
  ['昨天有一个人说', 'own', 7, { cx: 222, cy: 166, z: 1.6 }],
  ['年轻人第一个跳了上去', 'leave', 9, { jump: 1, hand: 1, cx: 190, cy: 164, z: 1.4 }],
  ['有几个人正抬起一张床铺', 'lift', 9, { up: 1, cx: 200, cy: 150, z: 1.15 }],
]);

const F = GOSPEL_FOLK;
const MORE = {
  youth: { ...F.john ?? FOLK.john, hair: '#2f1f1a', top: '#f0e4c8', cloth: '#f0e4c8', shade: '#cdbd98', sash: '#c2503f', edge: '#c2503f' },
  leperfree: { ...F.leperwell, skin: '#a97550' }, cservant: { ...FOLK.servant, top: '#b9cdd0', cloth: '#b9cdd0', shade: '#93abae', sash: '#7a5a3a' },
  wild1: { ...F.graveman }, wild2: { ...F.graveman, cloth: '#7a5f4a', shade: '#5c4636', hair: '#4a3024', beard: '#4a3024' },
};
const sets = (K) => {
  const S = bibleStage(K, { ...F, ...MORE }), X = gospelStage(S, K);
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little, bowing } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const moving = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const youth = (x, y, now, o = {}) => person('youth', x, y, { breath: br(now, 3), ...o });

  // ── 下山的路 ──
  const slope = (v, now) => X.hillside(v, now, { crowd: 0, lake: 1 });
  function down({ now, p, B }) {
    const v = cam(p, now); slope(v, now); const w = p.go < 0.98 && p.go > 0.01 ? now * 6 : null, P = p.part, jx = lerp(268, 222, p.go), Y = (x) => HILL.y(x);
    lens(v, 0.92, () => { crowd(300, 640, 206, 16, now, { k: 1.15, seed: 7, spread: 12, face: -1 }); if (P > 0) for (const [n, c] of [[0, '#8a9a8f'], [1, '#a86a7a'], [2, '#c9b48a'], [3, '#5a8a94']]) little(-30 - n * 24, 226 + (n % 2) * 4, 2.5, c, { face: 1, wrap: n % 2 ? '#e6dcc4' : null, arm: 0.5 }); });
    lens(v, 1, () => {
      for (const [who, a, b] of [['man2', 128, -110], ['woman2', 92, -140]]) if (P < 0.98) { const x = lerp(a, b, P); person(who, x, Y(x) - 6, { face: P > 0.01 ? -1 : -1, step: w || P > 0.01 ? now * 8 + a : null, breath: br(now, a) }); }
      const by = lerp(330, 386, P); person('andrew', by + 22, Y(by + 22), { face: -1, step: w && w + 1, breath: br(now, 1) }); person('james', lerp(372, 356, P), Y(360) + 4, { face: -1, step: w && w + 2, breath: br(now, 5) });
      person('peter', lerp(306, 276, p.go) + P * 26, Y(290), { face: -1, step: w, breath: br(now, 2), ...RIM });
      const yx = lerp(262, 246, p.go) + P * 72, q = P > 0.02 && P < 0.97; if (p.go < 0.02) person('hired', 300, Y(300) + 5, { face: -1, lean: 0.12, h1: [22, -72], h2: [14, -50], breath: br(now) });
      X.jesus(jx, Y(jx) + 2, now, { h: LIGHT.stand, lean: p.go < 0.9 ? -0.16 : -0.3 * p.grip, to: p.grip > 0.02 ? [p.lep + 22, 206] : null, grip: p.grip });
      youth(p.go < 0.02 ? 266 : yx, Y(yx) + 6, now, { face: p.go < 0.02 ? 1 : -1, step: q ? now * 9 : w, lean: P > 0.5 ? -0.14 : 0, nod: p.go < 0.02 ? 0.16 : 0, h1: P > 0.5 ? [-15, -40] : null, h2: P > 0.5 ? [-17, -36] : null, ...RIM });
      if (p.lep > -180) { const y = Y(p.lep) + 6; if (p.kn > 0.25) X.kneel('leper', p.lep, y + 2, { face: 1, lean: 0.62 * p.kn, nod: 0.5 * p.kn, h1: [34, -8], h2: [28, -6], breath: br(now) }); else person('leper', p.lep, y, { face: 1, step: moving(p, B, 'lep', now), lean: 0.16, h1: [18, -50], breath: br(now) }); if (p.grip > 0.02) glow(p.lep + 24, 208, 60, 0.7 * p.grip, LIGHT.rim); }
    });
  }
  function well({ now, p }) {
    const v = cam(p, now), u = p.leave, Y = HILL.y; slope(v, now); lens(v, 0.92, () => { crowd(330, 640, 206, 12, now, { k: 1.15, seed: 7, spread: 12, face: -1 }); for (const [n, c] of [[0, '#8a9a8f'], [1, '#a86a7a'], [2, '#c9b48a']]) little(-60 - n * 26, 228, 2.5, c, { face: 1, wrap: n % 2 ? '#e6dcc4' : null }); });
    lens(v, 1, () => {
      const lx = lerp(150, 10, u), o = p.off, tw = 0.5 + 0.5 * Math.sin(now * 1.2);
      if (o < 0.5) person('leper', lx, Y(lx) + 6, { face: 1, nod: 0.24, h1: [20, -68], h2: [17, -62], breath: br(now), ...RIM }); else person('leperfree', lx, Y(lx) + 6, { face: u > 0.02 ? -1 : 1, step: u > 0.02 && u < 0.98 ? now * 6 : null, nod: 0.26, h1: [21 + tw * 3, -70], h2: [15, -64], breath: br(now), ...RIM });
      if (o > 0.1 && u < 0.02) { const L = 1 + 4 * ramp(o, 0.1, 0.9), P = []; for (let n = 0; n <= 10; n++) P.push([168 + Math.sin(n * 0.9 + now * 2) * 5, 182 + n * L * 1.5]); limb(P, '#d8cdb8', 5); } if (o > 0.9) limb([[138, 254], [150, 250], [158, 256], [172, 251], [180, 256]], '#d8cdb8', 5);
      X.jesus(222, Y(222) + 2, now, { h: LIGHT.stand, lean: -0.1 }); person('peter', 366, Y(366), { face: -1, breath: br(now, 2) }); person('andrew', 404, Y(404), { face: -1, breath: br(now, 1) });
      const k = ramp(u, 0.55, 1); youth(314, Y(314) + 6, now, { face: -1, nod: 0.34 * k, h1: [lerp(-15, 20, k), lerp(-40, -58, k)], h2: [lerp(-17, 14, k), lerp(-36, -54, k)], ...RIM });
    });
  }

  // ── 百夫长 ──
  const cent = (x, y, now, { face = -1, nod = 0, step = null, h1 = null, lean = 0 } = {}) => {
    const sw = step === null ? Math.sin(now * 1.1) * 2 : Math.sin(step) * 5; put(x, y, 1, () => { poly([[-10, -84], [2, -86], [-8, -8], [-24 - sw, -10], [-19 - sw * 0.4, -46]], '#7a1f22'); limb([[-24 - sw, -10], [-8, -8]], '#e0b060', 2); }, 0, face);
    person('centurion', x, y, { face, nod, step, lean, breath: br(now, 7), h1: h1 ?? [12, -42], h2: [9, -48], rim: 0.35, rimC: LIGHT.rim });
    put(x, y, 1, () => { limb([[-4, -48], [-13, -18]], '#5a3a2a', 5); limb([[-4, -48], [-2, -53]], '#e0b060', 4); if (!h1) { g.beginPath(); g.arc(14, -44, 9, Math.PI * 0.95, Math.PI * 2.1); g.closePath(); g.fillStyle = '#c9a24a'; g.fill(); box(4, -45, 20, 4, '#e6c878', 2); g.beginPath(); g.ellipse(13, -55, 11, 4.6, 0, Math.PI, 0); g.fillStyle = '#b8302f'; g.fill(); } }, 0, face);
  };
  function street({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, u = p.go; X.town(v, now, { crowd: 7 });
    lens(v, 1, () => {
      person('james', 26, f + 2, { face: p.turn > 0.5 ? -1 : 1, nod: p.turn > 0.5 ? -0.05 : 0.34 * (1 - p.turn), breath: br(now, 1), h1: p.turn > 0.5 ? [6, -52] : null, h2: p.turn > 0.5 ? [14, -54] : null });
      person('peter', 66, f - 2, { face: 1, breath: br(now, 2) }); X.jesus(160, f + 4, now, { h: LIGHT.stand, lean: lerp(0.08, -0.12, p.back) }); youth(108, f + 6, now, { face: 1, nod: 0.05 + 0.16 * p.back, h1: p.back > 0.5 ? [14, -56] : null, ...RIM });
      const cx = u > 0.01 ? lerp(222, 430, u) : p.ct; cent(cx, f + 4, now, { face: u > 0.01 ? 1 : -1, nod: 0.44 * p.bow, lean: 0.1 * p.bow, step: u > 0.01 ? (u < 0.98 ? now * 7 : null) : moving(p, B, 'ct', now) });
    });
  }
  /** 百夫长自己的家门口：他和好了的仆人站在屋檐下 */
  function own({ now, p }) {
    const v = cam(p, now), f = TOWN.floor; X.town(v, now, { time: 'dawn', open: 1, lit: 0.5 }); lens(v, 1, () => { person('cservant', 262, f, { face: -1, breath: br(now, 2), h1: [18, -52] }); cent(196, f + 4, now, { face: -1, nod: -0.05 }); });
  }
  /** 兵营的院子：一声「去」，一声「来」 */
  function barracks({ now, p }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: [310, 130, 18], hills: ['#a08a90', '#96826e'], y: 176 });
    lens(v, 0.55, () => { box(-1500, 160, 3400, 60, '#b59a78'); for (let n = -24; n < 34; n++) box(n * 44, 150, 26, 14, '#b59a78'); for (const x of [60, 340]) { box(x - 26, 116, 52, 100, '#c4a884'); for (let n = 0; n < 3; n++) box(x - 26 + n * 19, 106, 13, 12, '#c4a884'); box(x - 5, 134, 10, 18, '#5a4640', 4); S.banner(x + 20, 110, 40, '#a83f3a', now); } });
    lens(v, 0.8, () => { flat(208, '#c6a87e'); for (let r = 0; r < 3; r++) for (let n = 0; n < 14; n++) S.soldier(190 + n * 17 + r * 5, 214 + r * 8, 1.7, '#a83f3a', '#9a6a48'); });
    lens(v, 1, () => {
      flat(232, '#d2b68a'); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 238 + RN[n + 60] * 66, 5 + RN[n + 90] * 10, 1.8, n % 2 ? '#b99b70' : '#e2c99e'); for (const x of [-60, -190]) { poly([[x - 52, 236], [x, 168], [x + 52, 236]], '#a8503f'); poly([[x - 12, 236], [x, 186], [x + 12, 236]], '#4a2a28'); }
      const t = W1(now * 0.16), out = p.run > 0.5 ? 1 : cl(t * 2.4), inn = p.run > 0.5 ? 0 : ramp(t, 0.5, 0.88);
      if (p.run < 0.5) { const x = lerp(176, 420, out); if (x < 416) person('roman', x, 246, { face: 1, step: t > 0.02 ? now * 11 : null, lean: 0.16, h1: [20, -56] }); if (inn > 0.01) { const y = lerp(430, 196, inn); person('gsoldier', y, 250, { face: -1, step: inn < 0.97 ? now * 9 : null, breath: br(now) }); limb([[y - 15, 250], [y - 15, 128]], '#8a6a3c', 2.6); } }
      else lens({ cx: 200, cy: 138, z: 1 }, 1, () => { const x = 236 + W1(now * 0.12) * 260; person('roman', x, 236, { k: 0.8, face: 1, step: now * 11, lean: 0.16 }); });
      const go = p.run < 0.5 && t < 0.34, come = p.run < 0.5 && t > 0.46 && t < 0.8; cent(112, 248, now, { face: p.run > 0.5 ? -1 : 1, h1: go ? [34, -78] : come ? [20 + Math.sin(now * 7) * 6, -86] : [12, -50] });
    });
  }
  /** 一张很长的桌子，东边西边都有人走来 */
  function feast({ now, p }) {
    const v = cam(p, now); S.wash(['#2a2152', '#7d4672', '#e79a5c', '#f8d692'], -120, 210); lens(v, 0.12, () => S.stars(0.6, now)); lens(v, 0.4, () => { S.ridge(196, 22, '#8a5a68', 0.01, 1); glow(200, 190, 330, 0.6, '255,226,160'); });
    lens(v, 0.8, () => { flat(206, '#9a7a56'); const k = p.come; crowd(lerp(-560, -160, k), lerp(-300, 40, k), 214, 13, now, { k: 1.5, seed: 12, spread: 8, face: 1 }); crowd(lerp(700, 360, k), lerp(960, 560, k), 214, 13, now, { k: 1.5, seed: 44, spread: 8, face: -1 }); });
    lens(v, 1, () => {
      flat(232, '#a8845c'); for (const [w, x, f] of [['jacobold', 262, -1], ['isaacold', 200, 1], ['abraham', 138, 1]]) person(w, x, 236, { sit: 1, seat: 16, face: f, nod: 0.03, h1: [24, -34], breath: br(now, x) });
      const m = p.come < 0.97 ? now * 6 : null; for (const [w, a, b, f] of [['magus2', -110, 78, 1], ['magus3', 520, 324, -1], ['foreign', -170, 30, 1], ['cyrene', 590, 372, -1]]) { const x = lerp(a, b, p.come); if (m) person(w, x, 236, { face: f, step: m + a, breath: br(now) }); else person(w, x, 236, { sit: 1, seat: 16, face: f, h1: [24, -34], breath: br(now, a) }); }
      box(-420, 236, 1240, 9, '#efe4cc', 2); box(-420, 244, 1240, 12, '#d9c8a4'); for (let n = 0; n < 11; n++) limb([[-400 + n * 122, 256], [-400 + n * 122, 282]], '#6b4a32', 6); for (let n = 0; n < 16; n++) { const x = -210 + n * 52; if (n % 3 === 0) S.oil(x, 236, 0.9, now, 1); else if (n % 3 === 1) X.A.loaf(x, 237, 0.85); else X.cup(x, 237, 0.8); }
    });
  }
  /** 门外的黑暗 */
  function outer({ now, p }) {
    const v = cam(p, now), o = 1 - 0.8 * p.shut; S.wash(['#05060f', '#0a0c1c', '#121428'], -120, 220);
    lens(v, 0.7, () => { flat(212, '#0e1020'); box(248, 60, 1300, 160, '#1c1a30'); box(240, 48, 1300, 14, '#25223c'); box(300, 104, 70, 108, '#ffd58c'); glow(335, 158, 150 * (0.4 + o), 0.7 * o); for (let n = 0; n < 5; n++) if (o > 0.4) little(306 + n * 13, 212, 1.5, '#a8623c', { face: 1 }); box(300, 104, 70 * p.shut * 0.92, 108, '#3a2a30'); poly([[300 + 70 * p.shut * 0.92, 212], [370, 212], [330, 330], [130 + 130 * p.shut, 330]], `rgba(255,212,140,${0.2 * o + 0.06})`); });
    lens(v, 1, () => { flat(240, '#0b0d1b'); const R = { rim: 0.9, rimC: '236,190,130' }; person('elder', 70, 250, { sit: 1, seat: 12, legs: 'cross', nod: 0.4, lean: 0.3, h1: [16, -56], h2: [12, -50], face: 1, ...R }); person('man', 142, 252, { face: 1, nod: 0.3, lean: 0.14, h1: [10 + Math.max(0, Math.sin(now * 3)) * 9, -76], h2: [8, -60], ...R }); person('scribe', 208, 250, { face: 1, h1: [30, -84], nod: -0.1, ...R }); });
    X.dim(0.12, '6,6,20');
  }
  /** 百夫长家里 */
  function bed({ now, p }) {
    const v = cam(p, now), u = p.up; S.wash(['#d9b98a', '#d2ab7a'], -120, 220);
    lens(v, 1, () => {
      for (let n = -9; n < 12; n++) { box(n * 170 - 60, 30, 120, 130, '#e2c79c', 2); limb([[n * 170 - 60, 30], [n * 170 + 60, 30], [n * 170 + 60, 160], [n * 170 - 60, 160], [n * 170 - 60, 30]], '#a83f3a', 3); } box(-1600, 176, 3600, 58, '#a8503f'); limb([[-1600, 176], [1900, 176]], '#f0d9a0', 3);
      box(322, 66, 54, 62, '#8a5d3f', 2); box(327, 71, 44, 52, '#a9cdd2'); poly([[326, 124], [372, 124], [250, 262], [150, 262]], 'rgba(255,240,200,.2)'); limb([[58, 54], [58, 108]], '#7a5a3a', 3); put(58, 82, 1.5, () => { g.beginPath(); g.arc(0, 0, 15, 0, 6.283); g.fillStyle = '#a83f3a'; g.fill(); g.strokeStyle = '#e0b060'; g.lineWidth = 3; g.stroke(); poly([[-3, -13], [3, -13], [3, 13], [-3, 13]], '#e0b060'); poly([[-13, -3], [13, -3], [13, 3], [-13, 3]], '#e0b060'); });
      flat(232, '#b98a62'); X.couch(196, 248, 150, 'day', '#5f7f98'); const q = ramp(u, 0.35, 0.8);
      if (u < 0.36) { X.lying('cservant', 192, 218, { nod: 0.08 }); poly([[176, 226], [180, 206], [236, 208], [268, 218], [270, 228]], '#8f4a4a'); } else { person('cservant', 206, 250, { sit: 1, seat: 27, face: 1, lean: lerp(-0.7, 0, q), nod: 0.1, h1: [20, -40 - q * 6], h2: [14, -44], breath: br(now) }); poly([[128, 230], [132, 216], [170, 212], [186, 230], [168, 248], [138, 246]], '#8f4a4a'); limb([[132, 218], [168, 214]], '#c98a7a', 2); }
      person('maid', lerp(330, 300, q), 248, { face: -1, h1: u > 0.4 ? [20, -84] : [20, -52], h2: [16, -52], nod: 0.06, breath: br(now, 2) }); if (u < 0.4) X.basin(302, 200, 0.6, now); else put(286, 252, 0.7, () => X.basin(0, 0, 1, now));
    });
  }

  // ── 彼得家 ──
  function mother({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor, u = p.up; X.house(v, now, { time: 'dusk', lit: 0.4 });
    lens(v, 1, () => {
      for (const n of [0, 1, 2]) oval(352 + n * 16, f + 4, 9, 6, '#6d6462'); if (p.fire > 0.3) S.blaze(368, f + 4, 26, 24 * ramp(p.fire, 0.6, 1), now); put(368, f - 14, 1, () => { oval(0, 0, 20, 14, '#4a4038'); oval(0, -12, 17, 4.6, '#2f2822'); });
      X.couch(262, f + 6, 120, 'dusk', '#7f8a5a'); const st = ramp(u, 0.75, 1);
      if (u < 0.3) { X.lying('motherlaw', 258, f - 26, { flip: 0, nod: 0.05 }); poly([[238, f - 16], [242, f - 38], [300, f - 36], [324, f - 26], [326, f - 14]], '#b98a4a'); } else if (st < 0.03) person('motherlaw', 268, f + 6, { sit: 1, seat: 27, face: 1, h1: [6, -78], h2: [4, -74], breath: br(now) }); else { const x = lerp(290, 334, st); person('motherlaw', x, f + 10, { face: 1, step: st < 0.97 ? now * 6 : null, lean: 0.2 * st, h1: [30, -46], h2: [24, -40], breath: br(now) }); }
      X.jesus(176, f + 6, now, { h: LIGHT.stand, lean: 0.35 * p.grip * (1 - u), to: u < 0.6 ? [238, f - 34] : null, grip: p.grip * (1 - ramp(u, 0.3, 0.6)) }); person('peter', 112, f + 8, { face: 1, breath: br(now, 2), h1: [14, -54], h2: [10, -52], ...RIM }); youth(70, f + 10, now, { face: 1, ...RIM });
    });
  }
  function door({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, m = p.more, h = p.heal; X.town(v, now, { time: 'night', open: 1, lit: 1, crowd: 6 + 14 * m });
    lens(v, 1, () => {
      X.jesus(236, f - 2, now, { h: LIGHT.stand, lean: -0.1, to: h > 0.02 ? [168, f - 50] : null, grip: h }); const w = m < 0.97 ? now * 5 : null, X0 = (x) => x - (1 - m) * 190;
      person('deaf', X0(20), f + 2, { face: 1, step: w, lean: 0.16, h1: [18, -58] }); person('girl', X0(8), f - 34, { k: 0.72, face: 1, sit: 1, seat: 14, h1: [20, -44], nod: 0.25 });
      person('blind', X0(64), f + 6, { face: 1, step: w && w + 1, h1: h > 0.6 ? [16, -86] : [28, -62], nod: h > 0.6 ? -0.1 : 0, breath: br(now, 1), ...RIM }); person('woman2', X0(98), f, { face: 1, step: w && w + 2, breath: br(now, 2), h1: [18, -54] });
      if (h > 0.55) person('graveman', X0(152), f + 8, { face: 1, breath: br(now), h1: [18, -50], ...RIM }); else X.kneel('graveman', X0(152), f + 10, { face: 1, nod: 0.3 + Math.sin(now * 5) * 0.08, lean: 0.3, h1: [6, -66], h2: [2, -62], ...RIM });
      youth(300, f + 6, now, { face: -1, nod: 0.05, h1: [22, -62], h2: [10, -44], ...RIM }); S.oil(276, f - 58, 1, now, 1); person('peter', 352, f + 2, { face: -1, breath: br(now, 4) });
    });
  }

  // ── 夜里的湖边。路在左边，船在右边 ──
  const BX = 402, BY = 222, inBoat = [['peter', 40], ['james', 72], ['john', -26], ['andrew', 100]];
  function beach(v, now) {
    X.lake(v, now, { time: 'night', boat: 0, nets: 0, far: 1, lit: 0.8 });
    lens(v, 1, () => {
      poly([[-1500, 60], [-420, 96], [-230, 150], [-90, 214], [10, 246], [-60, 330], [-1500, 900]], '#3b3a58'); poly([[-1500, 60], [-420, 96], [-230, 150], [-90, 214], [-60, 224], [-260, 176], [-460, 124], [-1500, 90]], '#4a486a');
      poly([[96, 300], [30, 262], [-20, 240], [-62, 218], [-92, 200], [-84, 188], [-104, 178], [-150, 168], [-150, 163], [-98, 172], [-72, 186], [-78, 200], [-44, 216], [6, 234], [74, 256], [190, 300]], '#7d7084'); X.olive(-122, 172, 0.85, now, 'night'); for (let n = 0; n < 7; n++) bush(-330 + n * 30, 160 + n * 9, 0.5, '#30344e');
    });
  }
  /** 船：ab 上了几成。每个人先走沙地，再跨进船尾 */
  const board = (now, ab, jx, folk) => { const at = (u) => (u < 0.55 ? [lerp(jx, 246, u / 0.55), 250] : null); X.boat(BX, BY, 1, { now, time: 'night', rot: -0.02, crew: () => { folk.forEach(([w, bx], n) => { const u = cl(ab * folk.length * 0.72 - n * 0.6); if (u < 0.55) return; const q = ramp(u, 0.55, 1), x = lerp(-152, bx, q), y = lerp(20, BOAT.floor, cl(q * 3)); if (w === 'light') X.jesus(x, y - 2, now, { h: 90 }); else person(w, x, y, { k: 0.92, face: u < 0.98 ? 1 : -1, step: u < 0.98 ? now * 6 : null, breath: br(now, bx), ...RIM }); }); } }); return at; };
  function shore({ now, p, B }) {
    const v = cam(p, now); beach(v, now); const f = LAKE.floor;
    lens(v, 0.9, () => crowd(-60, 130, 232, 12, now, { k: 1.5, time: 'night', seed: 8, spread: 8, face: 1 }));
    lens(v, 1, () => {
      X.boat(BX, BY, 1, { now, time: 'night', rot: -0.02 }); const r = p.rope; if (r < 0.5) limb([[268, 188], [262, 224], [250, 250]], '#8a7050', 2.4); limb([[250, 236], [250, 254]], '#5a4636', 6);
      person('james', 330, f + 6, { face: -1, breath: br(now, 5), ...RIM }); person('peter', 284, f + 5, { face: r > 0.5 ? 1 : -1, lean: 0.34 * r, nod: 0.1 * r, h1: r > 0.05 ? [26, -54 + Math.sin(now * 3) * 4] : null, h2: r > 0.05 ? [20, -46] : null, breath: br(now, 2), ...RIM });
      X.jesus(222, f + 4, now, { h: LIGHT.stand, lean: -0.06 });
      youth(p.yx - 20, f + 8, now, { face: 1, nod: 0.1, h1: [16, -56], h2: [12, -52], ...RIM }); if (p.scr > -50) { const x = p.scr; person('scribe', x, f + 3, { face: 1, step: moving(p, B, 'scr', now), h1: [lerp(14, 28, p.say), lerp(-44, -74, p.say)], nod: 0.2 * (1 - p.say) * ramp(x, 100, 168), breath: br(now), ...RIM }); }
    });
  }
  function plea({ now, p }) {
    const v = cam(p, now), f = LAKE.floor, ab = p.ab, wd = p.wade; beach(v, now);
    lens(v, 0.9, () => crowd(-40, 90, 232, 7, now, { k: 1.5, time: 'night', seed: 8, spread: 8, face: 1 }));
    lens(v, 1, () => {
      const folk = [['light', -84], ['peter', 40], ['james', 74], ['john', -20], ['youth', 104]]; board(now, ab, 0, folk);
      const S0 = [206, 300, 336, 262, 148]; folk.forEach(([w], n) => { const u = cl(ab * folk.length * 0.72 - n * 0.6); if (u >= 0.55) return; const q = u / 0.55, x = lerp(S0[n], 247, q), go = q > 0.01, y = f + 5 + (n % 2) * 2; if (w === 'light') return X.jesus(x, y, now, { h: LIGHT.stand, lean: -0.08 }); if (w === 'youth') return; person(w, x, y, { face: x > 250 ? -1 : 1, step: go ? now * 6 + n : null, breath: br(now, n), ...RIM }); });
      const uy = cl(ab * 5 * 0.72 - 4 * 0.6); if (uy < 0.55) { const x = lerp(148, 247, uy / 0.55), L = p.look; if (wd > 0.05 && uy < 0.02) { const t = 0.5 + 0.5 * Math.sin(now * 1.1), e = (q) => 230 + (9 + 20 * t) * wd * Math.max(0, Math.sin(cl((q - 30) / 210) * Math.PI)); const E = []; for (let q = 30; q <= 240; q += 10) E.push([q, e(q)]); poly([[30, 226], ...E, [240, 226]], '#33457c'); limb(E, 'rgba(206,220,250,.85)', 2.4); for (let n = 0; n < 5; n++) limb([[80 + n * 26, 230 + 9 * t], [94 + n * 26, 230 + 9 * t]], 'rgba(180,200,245,.5)', 1.4); } youth(x, f + 8, now, { face: L > 0.5 ? -1 : 1, step: uy > 0.01 ? now * 6 : null, nod: 0.12 * wd - 0.05, h1: p.say > 0.1 ? [lerp(12, 24, p.say), lerp(-44, -62, p.say)] : null, h2: p.say > 0.1 ? [lerp(10, 19, p.say), lerp(-44, -58, p.say)] : null, ...RIM }); }
    });
  }
  /** 狐狸洞、鸟窝 */
  function den({ now, p }) {
    const v = cam(p, now); sky('dusk', v, now, { sun: [120, 140, 20], hills: ['#6e4a62', '#7f5a4c'], y: 184 });
    lens(v, 1, () => {
      poly([[-1500, 250], [-100, 244], [60, 216], [150, 206], [230, 226], [320, 238], [1900, 232], [1900, 1200], [-1500, 1200]], '#8a6a48'); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1400; limb([[x, 262 + RN[n + 9] * 30], [x + 2, 252 + RN[n + 9] * 30]], '#6f7a3f', 2); }
      g.beginPath(); g.ellipse(112, 240, 34, 23, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#2a1a1e'; g.fill(); limb([[76, 241], [82, 222], [104, 214], [130, 216], [146, 230], [149, 241]], '#a5825a', 5);
      const f = Math.sin(now * 1.4) * 2; put(112, 240, 1.15, () => { g.beginPath(); g.moveTo(-4, -1); g.quadraticCurveTo(-32, 2, -26, -12); g.quadraticCurveTo(-18, -8, -2, -8); g.fillStyle = '#c4602c'; g.fill(); oval(-23, -8, 5, 5, '#f4e6cc'); oval(4, -7, 15, 8, '#d0702f'); oval(18, -10 + f * 0.3, 7.4, 6.4, '#d8783a'); poly([[22, -12], [33, -7], [22, -5]], '#f4e6cc'); oval(33, -7, 1.7, 1.7, '#2a1a1e'); for (const u of [13, 19]) poly([[u, -14], [u + 2, -24], [u + 6, -14]], '#a84a20'); });
      limb([[330, 250], [322, 170], [334, 90], [326, -40]], '#5d4038', 18); limb([[330, 132], [290, 112], [236, 110]], '#5d4038', 8); limb([[330, 90], [370, 60], [410, 56]], '#5d4038', 8); for (const [x, y, r] of [[330, 20, 60], [276, 34, 40], [390, 26, 48], [232, 98, 18], [214, 108, 13], [420, 50, 26]]) oval(x, y, r * 1.15, r * 0.8, '#5a6a48'); 
      for (let n = 0; n < 12; n++) limb([[248 + n * 3, 104 + (n % 3) * 2], [262 + n * 3, 108 - (n % 4) * 2]], n % 2 ? '#a8844c' : '#7d5f38', 2.4); for (const u of [262, 272, 282]) { oval(u, 98, 4, 4, '#4a3a44'); const o = 2 + Math.max(0, Math.sin(now * 8 + u)) * 3; poly([[u - 1, 96 - o], [u - 7, 95], [u - 1, 96]], '#f0b04a'); poly([[u - 1, 97], [u - 7, 98], [u - 1, 99]], '#f0b04a'); }
      const k = p.fly, x = lerp(40, 244, k), y = lerp(10, 92, k) - Math.sin(k * 3.1) * 20, w = k < 0.98 ? Math.sin(now * 12) * 13 : 3; put(x, y, 1.1, () => { for (const s of [-1, 1]) if (k < 0.98) poly([[-5, -4], [s * 8 - 6, -15 - w], [6, -3]], '#3a4a78'); oval(0, 0, 12, 6, '#46568a'); oval(3, 2, 8, 3.6, '#e9c9a0'); poly([[-10, -1], [-23, -5], [-21, 2]], '#3a4a78'); oval(11, -5, 5, 4.8, '#46568a'); poly([[15, -6], [22, -4], [15, -3]], '#f0b04a'); });
    });
  }

  // ── 风暴 ──
  /** 远看：一道浪站起来，比船高 */
  function wave({ now, p }) {
    const v = cam(p, now), r = p.rise; S.wash(['#0b0f1a', '#1c2533', '#36434f'], -120, 200); lens(v, 0.2, () => { for (let n = 0; n < 9; n++) oval(-280 + n * 110 + Math.sin(now * 0.3 + n) * 12, 4 + RN[n] * 50, 110, 24, 'rgba(8,11,20,.45)'); });
    lens(v, 0.6, () => S.sea(0, now, { storm: 0.5, base: 176, c: '#2c3f52' }));
    lens(v, 1, () => {
      const tip = lerp(150, 34, r), sw = Math.sin(now * 0.9) * 5; g.beginPath(); g.moveTo(-1500, 300); g.lineTo(-1500, 200); g.quadraticCurveTo(-160, 206, 10, tip + 30); g.quadraticCurveTo(70, tip - 14, 134 + sw, tip + 8); g.quadraticCurveTo(168 + sw, tip + 24, 158 + sw, tip + 50); g.quadraticCurveTo(130, tip + 26, 112, tip + 60); g.quadraticCurveTo(96, 200, 250, 232); g.lineTo(1900, 236); g.lineTo(1900, 1000); g.lineTo(-1500, 1000); g.closePath(); g.fillStyle = '#24394c'; g.fill();
      for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-190 + n * 34, 214 + n * 3); g.quadraticCurveTo(-30 + n * 22, 196, 40 + n * 13, tip + 50 + n * 11); g.strokeStyle = 'rgba(150,186,204,.35)'; g.lineWidth = 2.6; g.stroke(); } { const E = [], I = []; for (let n = 0; n <= 16; n++) { const u = n / 16, x = lerp(4, 160 + sw, u), y = tip + 30 * (1 - u) * (1 - u) + 44 * u * u * u - 8 * Math.sin(Math.PI * u); E.push([x, y - 2]); I.push([x - 4 - u * 8, y + 5 + 12 * Math.sin(Math.PI * u) * (0.6 + RN[n] * 0.8) + (n % 2) * 6 * u]); } poly([...E, ...I.reverse()], 'rgba(214,228,238,.85)'); for (let n = 0; n < 22; n++) { const u = RN[n + 40]; oval(lerp(20, 176 + sw, u), tip - 6 + 34 * (1 - u) * (1 - u) + 46 * u * u * u - RN[n + 70] * 14 + Math.sin(now * 3 + n) * 2, 1.4 + RN[n] * 2.2, 1.4 + RN[n] * 2.2, 'rgba(226,238,246,.8)'); } } for (let n = 0; n < 16; n++) { const u = W1(now * 0.6 + RN[n]); oval(150 + RN[n + 20] * 50 + u * 26, tip + 40 + u * 110, 2.6 * (1 - u) + 0.5, 3.4 * (1 - u) + 0.5, 'rgba(226,240,246,.8)'); }
      put(236, 214 + Math.sin(now * 1.6) * 6, 0.42, () => X.boat(0, 0, 1, { now, time: 'night', wet: 1, rot: 0, crew: () => { X.jesus(-96, -30, now, { h: 96, sleep: 1 }); for (const [w, x] of [['peter', 60], ['james', 92], ['youth', 4], ['john', -36]]) person(w, x, BOAT.floor, { k: 0.86, lean: 0.3, face: 1 }); } }), -0.24 - 0.05 * Math.sin(now * 1.3)); S.sea(3, now, { storm: 0.7, base: 200, c: '#182737' }); S.sea(4, now, { storm: 0.8, base: 216, c: '#111d2b' });
    }); S.rain(now, 0.32);
  }
  function crew(now, { sleep = 1, up = 0, craw = 40, st = 1, talk = 0 } = {}) {
    const f = BOAT.floor, sh = Math.sin(now * 7) * 1.2 * st; X.jesus(-98, lerp(BOAT.stern[1], BOAT.stern[1], up), now, { h: lerp(78, 100, up), sleep, bright: 1.1 });
    const mv = st > 0.5; person('james', 88, f, { k: 0.86, face: st > 0.4 ? 1 : -1, lean: 0.34 * st, h1: [26, -44], breath: br(now, 1) }); person('andrew', 118, f - 2, { k: 0.86, face: -1, lean: 0.3 * st, nod: 0.2 * st, breath: br(now, 4) }); person('john', craw + 34 - (1 - st) * 0, f, { k: 0.86, face: -1, lean: 0.4 * st, h1: [24, -46], breath: br(now, 2), ...RIM });
    if (st > 0.3) X.kneel('peter', craw, f + 2, { k: 0.86, face: -1, lean: 0.5, h1: [36, -44 + sh * 2], h2: [28, -14], ...RIM }); else person('peter', craw, f, { k: 0.86, face: -1, breath: br(now, 2), ...RIM });
  }
  function storm({ now, p, B }) {
    const v = cam(p, now), st = p.storm; X.afloat(v, now, { storm: st, time: 'night', crew: () => { crew(now, { sleep: 1 - p.wake, up: p.up, craw: p.craw, st }); hug(now, 0, st); } });
  }
  /** 年轻人抱着桅杆：let 松开 */
  const hug = (now, let_, st = 1) => { person('youth', -4, BOAT.floor, { k: 0.88, face: let_ > 0.8 ? -1 : 1, lean: lerp(0.12 + 0.06 * Math.sin(now * 5) * st, 0, let_), nod: 0.2 * (1 - let_), h1: let_ > 0.8 ? [14, -48] : [lerp(24, 13, let_), lerp(-66, -46, let_)], h2: let_ > 0.8 ? null : [lerp(23, 10, let_), lerp(-50, -42, let_)], breath: br(now, 6), ...RIM }); if (let_ < 0.6) limb([[14, -62], [22, -59]], '#a56b45', 7); };
  function calm({ now, p }) {
    const v = cam(p, now); X.afloat(v, now, { storm: 0, time: 'dawn', coast: 0.8, crew: () => {
      X.jesus(-98, BOAT.stern[1], now, { h: 100 }); person('john', -44, BOAT.floor, { k: 0.86, face: -1, breath: br(now, 2), ...RIM }); hug(now, p.let, 0); person('peter', 46, BOAT.floor, { k: 0.86, face: 1, lean: 0.12, nod: 0.08, h1: [16, -70], breath: br(now, 1) }); person('james', 82, BOAT.floor, { k: 0.86, face: -1, lean: 0.1, nod: 0.06, breath: br(now, 3) }); person('andrew', 114, BOAT.floor - 2, { k: 0.86, face: -1, breath: br(now, 4) });
      for (const [x, y] of [[-58, -112], [-20, -138], [72, -106], [44, -128], [-52, -152], [80, -152]]) { const u = W1(now * 0.45 + x * 0.013); oval(x, y + u * u * (-18 - y), 1.6, 2.6, `rgba(226,240,250,${0.95 * (1 - u * 0.4)})`); }
    } });
  }

  // ── 加大拉的坟地 ──
  const pig = (x, y, k, now, run = 0, c = '#d9a08f', f = -1, rot = 0) => put(x, y, k, () => { for (const [n, u] of [-9, -5, 7, 11].entries()) limb([[u, -8], [u + run * Math.sin(now * 15 + n * 1.7 + x) * 5, 0]], '#a8705f', 3); oval(0, -13, 15, 8.4, c); oval(15, -12 + (1 - run) * 6, 6.8, 5.8, c); box(19, -14 + (1 - run) * 6, 5, 5, '#b8786a', 2); limb([[-15, -15], [-19, -19]], c, 1.8); }, rot, f);
  /** 坡顶高度：左边是崖，崖下是湖 */
  const farTop = (x) => 154 - 10 * Math.sin((x - 120) * 0.012);
  function gadBack(v, now, pigsOn) {
    sky('day', v, now, { sun: [90, 30, 15], hills: null }); lens(v, 0.3, () => { S.ridge(176, 20, '#a89a9c', 0.01, 2); box(-1500, 176, 3400, 300, '#4f9ab4'); });
    lens(v, 0.5, () => { X.ripples(182, 206, now, 'day', 0.5, 20); const q = [[118, 214], [126, 176], [122, 156]]; for (let x = 130; x <= 1900; x += 30) q.push([x, farTop(x)]); q.push([1900, 400], [118, 400]); poly(q, '#a8a866'); poly([[118, 214], [126, 176], [122, 156], [140, 156], [150, 190], [146, 214]], '#a08468'); if (pigsOn) for (let n = 0; n < 20; n++) { const x = 168 + n * 12 + RN[n] * 8; pig(x, farTop(x) + 6 + (n % 3) * 6, 0.42, now + n, 0, n % 3 ? '#d9a08f' : '#b98a7a', n % 2 ? -1 : 1); } });
    lens(v, 0.85, () => { box(-1500, 206, 1610, 900, '#3f86a8'); for (let n = 0; n < 7; n++) limb([[-420 + n * 70, 212 + (n % 3) * 7], [-392 + n * 70, 212 + (n % 3) * 7]], 'rgba(236,248,248,.5)', 1.6); });
    lens(v, 1, () => { poly([[-1500, 262], [-20, 250], [60, 232], [1900, 226], [1900, 1200], [-1500, 1200]], '#cfb48a'); limb([[-1500, 262], [-20, 250], [60, 232]], 'rgba(255,250,236,.85)', 3); for (let n = 0; n < 46; n++) oval(20 + RN[n] * 1500, 238 + RN[n + 60] * 60, 5 + RN[n + 90] * 9, 2, n % 2 ? '#b3946a' : '#e0c99e');
      poly([[318, 240], [330, 150], [360, 96], [430, 70], [560, 60], [1900, 30], [1900, 240]], '#b8a68c'); poly([[318, 240], [330, 150], [360, 96], [372, 100], [350, 160], [346, 240]], '#d6c6a8'); for (const [x, y, k] of [[396, 238, 1.15], [470, 238, 1], [548, 238, 1.1], [430, 140, 0.6], [520, 132, 0.62]]) put(x, y, k, () => { g.beginPath(); g.moveTo(-28, 0); g.lineTo(-28, -40); g.arc(0, -40, 28, Math.PI, 0); g.lineTo(28, 0); g.closePath(); g.fillStyle = '#e2d4b8'; g.fill(); g.beginPath(); g.moveTo(-21, 0); g.lineTo(-21, -40); g.arc(0, -40, 21, Math.PI, 0); g.lineTo(21, 0); g.closePath(); g.fillStyle = '#2e2530'; g.fill(); }); rock(338, 248, 1, '#c9b89a', '#a08d72'); });
  }
  const prow = (now, crewF) => X.boat(-116, 240 + Math.sin(now * 0.8) * 1.6, 1, { now, crew: crewF });
  function gad({ now, p, B }) {
    const v = cam(p, now), f = 246; gadBack(v, now, B.p.sat < 0.5); const run = moving(p, B, 'wx', now), sat = p.sat;
    lens(v, 1, () => {
      prow(now); person('james', 34, f + 4, { face: 1, breath: br(now, 1) }); person('peter', 78, f + 2, { face: 1, breath: br(now, 2), lean: p.yb > 0.5 ? -0.08 : 0 });
      const yx = lerp(116, 54, p.yb); youth(yx, f + 10, now, { face: 1, step: p.yb > 0.02 && p.yb < 0.97 ? now * 8 : null, lean: -0.1 * p.yb * (1 - sat), h1: p.yb > 0.5 && sat < 0.5 ? [-24, -48] : null, h2: p.yb > 0.5 && sat < 0.5 ? [-28, -44] : null, ...RIM }); X.jesus(168, f + 6, now, { h: LIGHT.stand, lean: 0.06 });
      for (const [w, d, y] of [['wild2', 44, 2], ['wild1', 0, 10]]) { const x = p.wx + d; if (sat > 0.45) X.kneel(w, x, f + y + 4, { face: w === 'wild1' ? 1 : -1, nod: 0.05, lean: 0.12, h1: [18, -24], h2: [12, -22], breath: br(now, d) * 2.4 }); else if (p.wx < 390) person(w, x, f + y, { face: -1, step: run && run * 1.4 + d, lean: run ? 0.26 : 0.18 + 0.05 * Math.sin(now * 5 + d), nod: -0.2 * p.cry, h1: run ? [26, -78 + Math.sin(now * 12) * 6] : [lerp(20, 12, p.cry), lerp(-60, -92, p.cry)], h2: run ? [20, -70 - Math.sin(now * 12) * 6] : [lerp(16, 6, p.cry), lerp(-56, -90, p.cry)], breath: br(now, d) * 3 }); }
    });
  }
  function pigs({ now, p, s }) {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 24, 15], hills: null }); lens(v, 0.3, () => { S.ridge(150, 22, '#a89a9c', 0.01, 2); box(-1500, 150, 3400, 400, '#4f9ab4'); X.ripples(158, 200, now, 'day', 0.5, 30); });
    lens(v, 1, () => {
      const top = (x) => 126 - (x - 170) * 0.12, W = 252; poly([[150, 400], [146, 230], [160, 190], [148, 160], [164, 126], [1900, top(1900)], [1900, 1200], [150, 1200]], '#9aa35c'); poly([[150, 400], [146, 230], [160, 190], [148, 160], [164, 126], [196, 126], [190, 180], [204, 240], [200, 400]], '#a08468');
      box(-1500, W, 1660, 900, '#3a7f9f'); for (let n = 0; n < 9; n++) { const u = -200 + n * 38, w = W + 8 + (n % 4) * 9; limb([[u + Math.sin(now + n) * 6, w], [u + 24 + Math.sin(now + n) * 6, w]], 'rgba(236,248,248,.5)', 1.8); }
      const T = Math.max(0, s - 0.9) * (p.run > 0 ? 1 : 0); for (let n = 0; n < 30; n++) { const x0 = 184 + n * 11 + RN[n] * 12, r = (n % 4) * 9, x = x0 - T * (74 + RN[n + 9] * 20), c = n % 3 ? '#d9a08f' : '#b98a7a'; if (x > 164) pig(x, top(x) + 8 + r, 0.92, now + n, T > 0 ? 1 : 0, c); else { const f = (164 - x) / 74, y = 130 + r * 0.5 + f * 24 + f * f * 80; if (y < W) pig(156 - f * 44, y, 0.92, now + n, 1, c, -1, -Math.min(1.2, f * 1.3)); else { const u = cl((y - W) / 260), sx = 156 - f * 0 - 52 - (n % 5) * 9; if (u < 1) for (let m = 0; m < 5; m++) oval(sx + (m - 2) * 11 * (0.4 + u), W + 3 - Math.sin(Math.PI * u) * (24 + (m % 2) * 14), 4.4 * (1 - u) + 0.5, 6 * (1 - u) + 0.5, `rgba(240,250,252,${0.9 * (1 - u)})`); } } }
      person('hired', 360, 214, { face: T > 0.6 ? 1 : -1, step: T > 1 ? now * 9 : null, h1: [16, -92], h2: [10, -88], k: 0.92 }); 
    });
  }
  function folk({ now, p }) {
    const v = cam(p, now), f = 246, u = p.come, w = u < 0.97 ? now * 6 : null; gadBack(v, now, false);
    lens(v, 0.92, () => crowd(lerp(560, 300, u), lerp(900, 620, u), 232, 22, now, { k: 1.9, seed: 21, spread: 9, face: -1 }));
    lens(v, 1, () => {
      prow(now); person('james', 24, f + 4, { face: 1, breath: br(now, 1) }); person('peter', 62, f + 2, { face: 1, breath: br(now, 2) }); const q = p.side; youth(lerp(140, 104, q), f + 10, now, { face: q > 0.9 || q < 0.02 ? 1 : -1, step: q > 0.02 && q < 0.95 ? now * 6 : null, h1: q > 0.9 && p.beg < 0.5 ? [30, -56] : null, ...RIM }); X.jesus(178, f + 6, now, { h: LIGHT.stand });
      X.kneel('wild1', 226, f + 16, { face: 1, breath: br(now), h1: [18, -26] }); 
      for (const [n, [who, x]] of [['zebedee', 286], ['woman', 322], ['hired', 356], ['man', 394], ['foreign', 430]].entries()) person(who, x + (1 - u) * 300, f + (n % 2) * 6, { face: -1, step: w && w + n, breath: br(now, n), h1: p.beg > 0.3 && n % 2 === 0 ? [28, lerp(-46, -66, p.beg) + Math.sin(now * 2.4 + n) * 3] : null, h2: p.beg > 0.3 && n % 2 === 0 ? [22, lerp(-44, -60, p.beg)] : null, nod: n % 2 ? 0.06 : 0.1 * p.beg });
    });
  }
  function leave({ now, p }) {
    const v = cam(p, now), j = p.jump, h = ramp(p.hand, 0.55, 1); gadBack(v, now, false); lens(v, 0.92, () => crowd(330, 700, 232, 20, now, { k: 1.8, seed: 21, spread: 9, face: -1 }));
    lens(v, 1, () => { const bx = 74, by = 240, q = ramp(j, 0.1, 0.62), yx = lerp(232, 150, q), up = Math.sin(Math.PI * ramp(j, 0.4, 0.62)) * 22;
      X.boat(bx, by, 1, { now, rot: 0.01, crew: () => { if (q > 0.6) person('youth', yx - bx, lerp(10, -6, ramp(q, 0.6, 1)) - up, { face: 1, lean: 0.3 * h, h1: [lerp(16, 40, h), lerp(-60, -56, h)], h2: q > 0.98 ? [8, -44] : [20, -70], breath: br(now), ...RIM }); } });
      if (q <= 0.6) youth(yx, 256, now, { face: -1, step: j > 0.05 ? now * 10 : null, lean: 0.12, ...RIM }); person('peter', lerp(284, 218, ramp(j, 0.5, 0.95)), 256, { face: -1, step: j > 0.5 && j < 0.95 ? now * 6 : null, h1: h > 0.1 ? [lerp(12, 28, h), lerp(-44, -62, h)] : null, breath: br(now, 2), ...RIM }); X.jesus(268 + (1 - j) * 30, 254, now, { h: LIGHT.stand, lean: -0.1 }); person('john', 316 + (1 - j) * 30, 254, { face: -1, breath: br(now, 5), ...RIM });
    });
  }
  /** 对岸的城：几个人抬起一张床铺 */
  function lift({ now, p }) {
    const v = cam(p, now), u = ramp(p.up, 0.2, 0.8), f = TOWN.floor; X.town(v, now, { time: 'dawn', open: 1 }); const y = lerp(f + 8, f - 40, u);
    lens(v, 1, () => { const L = 0.5 * (1 - u); person('bearer2', 128, f, { face: 1, lean: L, h1: [16, y - f - 2], h2: [10, y - f - 2] }); person('bearer4', 268, f, { face: -1, lean: L, h1: [16, y - f - 2], h2: [10, y - f - 2] }); X.lying('paralytic', 198, y - 9, {}); poly([[140, y], [256, y], [262, y + 7], [134, y + 7]], '#c4a166'); for (const e of [122, 262]) limb([[e, y + 4], [e + 14, y + 4]], '#7d5a3e', 5); person('bearer1', 116, f + 10, { face: 1, lean: L, h1: [18, y - f - 5], h2: [12, y - f - 5], breath: br(now, 1) }); person('bearer3', 280, f + 10, { face: -1, lean: L, h1: [18, y - f - 5], h2: [12, y - f - 5], breath: br(now, 2) }); });
  }
  return { down, well, street, streetB: street, streetC: street, own, shoreB: shore, gadB: gad, barracks, feast, outer, bed, mother, door, shore, plea, den, wave, storm, calm, gad, pigs, folk, leave, lift };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
