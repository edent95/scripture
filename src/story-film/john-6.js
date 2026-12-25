// 《约翰福音》第 6 章「讲成故事」的画面：五千人吃饱的山坡、夜里的湖、迦百农会堂里越来越硬的话、一个接一个走掉的人、剩下的十二个。
// 规矩在 docs/told-story.md 与 docs/told-bible.md「四福音 · 共用规矩」：耶稣只画成一团光。从彼得的眼睛看：开头人多得数不过来，结尾数得清。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, LAKE, LIGHT, SUPPER, TWELVE, gospelStage } from './gospel-stage.js';

const SY = { cx: 200, cy: 140, z: 0.74, br: 1, hand: 0, mut: 0, up: 0, pf: 0, crumb: 0, jx: 292 };
const HI = { cx: 180, cy: 140, z: 0.74, come: 1, sit: 0, arms: 0, surge: 0, jx: 318, boy: 0, bas: 0, count: 0, bread: 0 };
const ST = { cx: 200, cy: 130, z: 0.8, jx: -260, storm: 0.85, oars: 1, look: 0, on: 0 };
const START = {
  hill: { ...HI, come: 0 }, seated: { ...HI, sit: 1, boy: 1, bas: 1 }, king: { ...HI, sit: 0 }, share: { cx: 60, cy: 160, z: 1.1, u: 0 }, gather: { cx: 200, cy: 150, z: 0.85 }, baskets: { cx: 60, cy: 190, z: 1.5 }, mount: { cx: 200, cy: 140, z: 0.8, u: 0 },
  shore: { cx: 200, cy: 145, z: 0.8, u: 0 }, storm: ST, calm: { ...ST, storm: 0.15, oars: 0, jx: 70, look: 1 }, land: { cx: 260, cy: 150, z: 0.9, u: 0 },
  empty: { cx: 120, cy: 145, z: 0.9 }, sail: { cx: 200, cy: 140, z: 0.8, u: 0 }, syn: SY, synLate: { ...SY, up: 1, br: 1 }, manna: { cx: 200, cy: 150, z: 0.8, a: 0 }, keep: { cx: 200, cy: 150, z: 0.8, u: 0 }, home: { cx: 200, cy: 160, z: 1 },
  cairns: { cx: 200, cy: 150, z: 0.8 }, loaf: { cx: 200, cy: 150, z: 1, half: 0 }, supper: { cx: 200, cy: 180, z: 1 }, leave: { ...SY, up: 1, u: 0 }, door: { cx: 200, cy: 150, z: 0.8, u: 0, pet: 0 }, doorLate: { cx: 200, cy: 150, z: 0.9, u: 1, pet: 1 },
  twelve: { cx: 200, cy: 140, z: 0.74, br: 1, pf: 0, pick: 0 }, road: { cx: 160, cy: 150, z: 0.8, u: 0 },
};

export const BEATS = chain(START, [
  ['彼得数不过来', 'hill', 8, { cx: 170, cy: 135, z: 0.82, come: 1 }],
  ['人还是追来了', 'hill', 7, { cx: 20, cy: 170, z: 1.35 }],
  ['我们从哪里买饼给这些人吃呢', 'hill', 7.5, { cx: 270, cy: 150, z: 1.4 }],
  ['腓力真的算了起来', 'hill', 7.5, { cx: 262, cy: 150, z: 2, count: 1 }],
  ['领着一个孩子走过来', 'hill', 7.5, { cx: 190, cy: 160, z: 1.25, boy: 1, count: 0 }],
  ['没有往后退', 'hill', 6.5, { cx: 200, cy: 170, z: 1.4 }],
  ['「叫大家坐下', 'seated', 6.5, { cx: 150, cy: 140, z: 0.9 }],
  ['耶稣拿起饼来', 'seated', 8, { cx: 290, cy: 160, z: 1.8, bread: 1 }],
  ['彼得捧着饼往下走', 'share', 7.5, { cx: 110, cy: 180, z: 1.25, u: 0.4 }],
  ['第十个，第一百个', 'share', 7.5, { cx: 290, cy: 180, z: 1.15, u: 1 }],
  ['把剩下的碎块收起来', 'gather', 7, { cx: 180, cy: 180, z: 1.3 }],
  ['装满了十二个篮子', 'baskets', 8, { cx: 330, cy: 200, z: 1.35 }],
  ['这真是那位要到世界上来的先知', 'king', 7.5, { cx: 80, cy: 160, z: 1.15, arms: 0.7 }],
  ['他们要拉他去作王', 'king', 7, { cx: 190, cy: 140, z: 0.85, arms: 1, surge: 1 }],
  ['耶稣已经一个人退到山上', 'mount', 7.5, { cx: 220, cy: 125, z: 1, u: 1 }],
  ['到了傍晚，门徒下到湖边', 'shore', 7.5, { cx: 270, cy: 160, z: 1, u: 1 }],
  ['湖上刮起了大风', 'storm', 7, { cx: 250, cy: 140, z: 0.85 }],
  ['胳膊快抬不起来', 'storm', 7, { cx: 230, cy: 170, z: 1.6 }],
  ['看见有人在湖面上走', 'storm', 7, { cx: 120, cy: 150, z: 0.95, jx: -90, look: 0.4 }],
  ['桨停了，船自己在浪里转', 'storm', 7, { cx: 225, cy: 160, z: 1.5, oars: 0, look: 1, storm: 0.55 }],
  ['「是我，不要怕', 'storm', 7, { cx: 70, cy: 165, z: 1.6, jx: 62, storm: 0.35 }],
  ['他们愿意接他上船了', 'calm', 7.5, { cx: 200, cy: 150, z: 1.05, on: 1, jx: 160, storm: 0.06 }],
  ['船底轻轻响了一声', 'land', 7.5, { cx: 290, cy: 165, z: 1.05, u: 1 }],
  ['对岸的人发现耶稣不见了', 'empty', 7.5, { cx: 120, cy: 165, z: 1.15 }],
  ['你什么时候到这里来的', 'syn', 7.5, { cx: 190, cy: 145, z: 0.9 }],
  ['而是因为吃了饼，吃饱了', 'syn', 7.5, { cx: 235, cy: 160, z: 1.2, pf: 0 }],
  ['上面还沾着昨天的饼屑', 'syn', 7, { cx: 178, cy: 195, z: 2.5, crumb: 1 }],
  ['我们该做什么，才算', 'syn', 7, { cx: 130, cy: 165, z: 1.4, crumb: 0 }],
  ['这就是上帝的工作', 'syn', 7, { cx: 290, cy: 165, z: 1.7, br: 1.2 }],
  ['那么你行什么神迹', 'syn', 6.5, { cx: 110, cy: 165, z: 1.6, hand: 0.4, br: 1 }],
  ['彼得差一点叫出来', 'syn', 6.5, { cx: 238, cy: 160, z: 2.1, pf: -1, hand: 0 }],
  ['他们又说起祖先', 'manna', 8.5, { cx: 190, cy: 170, z: 1.1 }],
  ['而是我父把从天上来的真粮', 'manna', 8, { cx: 200, cy: 125, z: 0.85, a: 1 }],
  ['有人把手伸了出来', 'syn', 7, { cx: 180, cy: 165, z: 1.3, hand: 1, pf: 0 }],
  ['我是生命的粮', 'syn', 8, { cx: 285, cy: 160, z: 1.6, br: 1.2 }],
  ['你们虽然看见了我', 'syn', 7, { cx: 200, cy: 140, z: 0.85, hand: 0 }],
  ['派他来的那一位，要他做什么', 'keep', 8.5, { cx: 210, cy: 165, z: 1.1, u: 1 }],
  ['后面有人在嘀咕', 'syn', 7.5, { cx: 60, cy: 170, z: 1.8, mut: 1 }],
  ['耶稣也听得见', 'syn', 7, { cx: 250, cy: 155, z: 1.1, mut: 0 }],
  ['还是死了。', 'cairns', 7, { cx: 200, cy: 165, z: 1.05 }],
  ['他以为自己听错了', 'syn', 6.5, { cx: 245, cy: 162, z: 2, pf: 0 }],
  ['是为了世界的生命而赐的', 'loaf', 7.5, { cx: 200, cy: 158, z: 1.35, half: 1 }],
  ['坐在石凳上的人都站了起来', 'synLate', 7, { cx: 170, cy: 150, z: 0.95 }],
  ['这个人怎么能把他的肉', 'synLate', 7, { cx: 100, cy: 165, z: 1.5, hand: 0.6 }],
  ['彼得等着耶稣说一句缓和的话', 'synLate', 7, { cx: 262, cy: 160, z: 1.7, hand: 0 }],
  ['住在我里面，我也住在他里面', 'synLate', 7.5, { cx: 292, cy: 160, z: 1.4, br: 1.2 }],
  ['桌上的饼和杯', 'supper', 8, { cx: 204, cy: 215, z: 2 }],
  ['这话太硬了', 'leave', 7, { cx: 110, cy: 165, z: 1.4 }],
  ['这话让你们跌倒吗', 'leave', 8, { cx: 270, cy: 160, z: 1.2 }],
  ['第一个走的人什么也没有说', 'leave', 7.5, { cx: 60, cy: 160, z: 1.1, u: 0.1 }],
  ['然后是第二个，第三个', 'leave', 8, { cx: 130, cy: 145, z: 0.85, u: 1 }],
  ['门外的路上，全是往回走的人', 'door', 8.5, { cx: 200, cy: 150, z: 1.05, u: 1 }],
  ['耶稣转过来，对着那十二个', 'twelve', 7, { cx: 215, cy: 160, z: 1.35, br: 1.15 }],
  ['彼得看了一眼门口', 'doorLate', 7.5, { cx: 200, cy: 155, z: 1.15 }],
  ['他把头转了回来', 'twelve', 7.5, { cx: 190, cy: 160, z: 2, br: 1 }],
  ['也知道你是上帝的圣者', 'twelve', 7.5, { cx: 205, cy: 165, z: 1.4, br: 1.2 }],
  ['你们当中有一个是魔鬼', 'twelve', 7, { cx: 215, cy: 140, z: 0.85, br: 0.9 }],
  ['彼得看看左边，又看看右边', 'twelve', 7, { cx: 120, cy: 165, z: 1.5, pf: -1 }],
  ['犹大也站在里面', 'twelve', 7.5, { cx: 355, cy: 162, z: 1.8, pf: 1 }],
  ['十二个人跟着他走出门去', 'road', 8.5, { cx: 220, cy: 160, z: 0.95, u: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, judas: { ...GOSPEL_FOLK.judas, top: '#8c4550', cloth: '#8c4550', shade: '#6a333d' } /* 约翰福音里犹大穿酒红，和穿绿的约翰分开 */, philip: GOSPEL_FOLK.philipg }), X = gospelStage(S, K), { g } = K, { A, tone } = X, { person, limb, box, oval, poly, glow, fade, put, lens, sky } = S, br = (now, n) => Math.sin(now * 1.2 + n) * 0.6;
  const lit = (o = {}) => ({ rim: 0.35, rimC: LIGHT.rim, ...o });
  /** 平坐在草地上的人（近处的一排） */
  const sitter = (who, x, y, now, n, o = {}) => person(who, x, y, { sit: 1, seat: 8, legs: 'cross', breath: br(now, n), ...o });
  const hill = (now, p, time = 'day') => {
    const v = S.cam(p, now); X.hillside(v, now, { crowd: 0, time });
    lens(v, 0.68, () => A.crowd(-520 + lerp(-120, 0, p.come), 250 + lerp(-120, 0, p.come), 204, 84, now * lerp(2.4, 1, p.come), { k: 0.56, time, seed: 41, spread: 15, face: 1, sit: p.sit > 0.5 ? 1 : 0, arms: p.arms }));
    lens(v, 0.86, () => { const dx = lerp(-190, 0, p.come) + 34 * p.surge - 70; if (p.sit > 0.5) A.crowd(-430, 110, 226, 58, now, { k: 0.92, time, seed: 3, spread: 24, face: 1, sit: 1 }); else A.crowd(-330 + dx, 190 + dx, 224 - 5 * p.surge, 58, now * lerp(2.4, 1, p.come), { k: 0.95, time, seed: 3, spread: 26, face: 1, arms: p.arms }); });
    lens(v, 1, () => { const bx = lerp(20, 160, p.boy);
      if (p.arms < 0.05) X.jesus(p.jx, HILL.y(p.jx) + 2, now, { h: LIGHT.sit + 6, bright: 1 + 0.3 * p.bread, to: [p.jx - 28, 168], grip: p.bread });
      if (p.bread > 0.05) fade(p.bread, () => { A.loaf(p.jx - 28, 172, 1); }); if (p.bas > 0.5) X.basket(p.jx - 34, HILL.y(p.jx - 34) + 5, 0.95, { loaf: 5, fish: p.bread > 0.5 ? 2 : 0 });
      person('philip', 268, HILL.y(268) + 1, lit({ k: 0.94, breath: br(now, 1), face: p.arms > 0.05 ? -1 : 1, h1: p.count > 0.05 ? [lerp(8, 19, p.count), lerp(-42, -58, p.count)] : undefined, h2: p.count > 0.05 ? [lerp(8, 24 + Math.sin(now * 4) * 2, p.count), lerp(-42, -54 + Math.sin(now * 4) * 3, p.count)] : undefined }));
      person('peter', 212, HILL.y(212) + 1, { k: 0.94, breath: br(now, 2), face: p.arms > 0.05 ? (p.cx > 205 && p.z > 1.4 ? 1 : -1) : p.boy > 0.05 ? -1 : 1 });
      if (p.boy > 0.02 && p.bas < 0.5) { const w = p.boy < 0.98; person('andrew', bx - 36, HILL.y(bx - 36) + 1, { k: 0.94, step: w ? now * 6 : null, breath: br(now, 3), h1: [28, -52] }); person('boy', bx, HILL.y(bx) + 2, { k: 0.66, step: w ? now * 7 : null, breath: br(now, 4), h1: [22, -40], h2: [18, -38] }); X.basket(bx + 11, HILL.y(bx) - 14, 0.62, { loaf: 5 }); X.fish(bx + 5, HILL.y(bx) - 32, 0.55, -0.35); X.fish(bx + 18, HILL.y(bx) - 33, 0.55, -0.6); limb([[bx + 1, HILL.y(bx) - 32], [bx + 15, HILL.y(bx) - 21]], '#8fae9f', 5); oval(bx + 16, HILL.y(bx) - 20, 2.8, 2.8, '#b57c55'); }
      else if (p.bas > 0.5) { person('andrew', 170, HILL.y(170) + 1, { k: 0.94, breath: br(now, 3) }); person('boy', 140, HILL.y(140) + 1, { k: 0.66, breath: br(now, 4) }); } });
  };
  const GRASS = ['man', 'woman2', 'elder', 'child', 'man2', 'woman', 'farmer', 'brother', 'motherlaw', 'boy'];
  const meadow = (v, now, time = 'day') => { X.hillside(v, now, { crowd: 0, time }); lens(v, 0.8, () => A.crowd(-420, 620, 216, 50, now, { k: 1.1, time, seed: 14, spread: 18, sit: 1 })); lens(v, 1, () => { S.flat(230, tone('#b3b466', time)); for (let n = 0; n < 70; n++) { const x = -500 + RN[n] * 1300, y = 236 + RN[n + 100] * 60; limb([[x, y], [x + Math.sin(now * 1.2 + n) * 1.4, y - 9]], tone(n % 2 ? '#8f9a4c' : '#cfcb80', time), 1.8); } }); };
  /** 湖上：船在 x = 262，光从左边走来 */
  const rowers = (now, p) => { const q = p.oars > 0.3 ? Math.sin(now * 2.2) * 0.22 : 0, O = (n) => ({ k: BOAT.k, sit: 1, seat: 18, breath: br(now, n), lean: p.oars > 0.3 ? 0.12 + q : -0.1 * p.look, face: p.look > 0.5 ? -1 : 1, h1: p.oars > 0.3 ? [30 + q * 30, -38] : p.look > 0.5 ? [24, -46] : undefined, h2: p.oars > 0.3 ? [27 + q * 30, -36] : undefined, rim: 0.4 * p.look, rimC: LIGHT.rim }); if (p.on > 0.5) X.jesus(-66, -28, now, { h: LIGHT.sit }); ['james', 'peter', 'andrew', 'john', 'thomas'].forEach((w, n) => person(w, [-82, -30, 40, 74, 104][n] + (p.on > 0.5 && n === 0 ? 76 : 0), -8, O(n))); };
  const lakeSet = ({ now, p }) => { const v = S.cam(p, now); X.afloat(v, now, { storm: p.storm, time: 'night', oars: p.oars, x: 262, crew: () => rowers(now, p), walk: () => { if (p.on < 0.5 && p.jx > -240) X.jesus(p.jx, 226, now, { lean: 0.14, bright: 1.1 }); } }); if (p.storm > 0.6) S.rain(now, 0.3 * p.storm); };
  // ── 会堂 ──
  const ASK = [['fatherb', 182], ['scribe2', 142], ['farmer', 102], ['man2', 62], ['elder', 24]], UPX = [186, 148, 10, 78, 112]; // UPX：站起来以后，第一个要走的人在最外面，身边是空的
  const syn = ({ now, p }, u = 0) => {
    const v = S.cam(p, now); X.synagogue(v, now, { seated: p.up > 0.5 ? 0 : 7 });
    if (p.up > 0.5) lens(v, 0.92, () => { ['elder', 'man', 'scribe', 'zebedee', 'man2', 'brother'].forEach((w, n) => { const x = [62, 100, 134, 330, 372, 414][n], q = cl(u * 1.75 - 0.45 - (n % 3) * 0.14); if (u > 0.02 && n < 3) { if (q < 0.985) X.go(w, x, -330, q, 226, now, { k: 0.88 }); } else person(w, x, 226, { k: 0.88, face: n > 2 ? -1 : 1, breath: br(now, n), lean: u > 0.02 ? 0 : 0.1, h1: u < 0.02 && n % 2 ? [30, -72] : undefined }); }); });
    lens(v, 1, () => {
      X.jesus(p.jx, 243, now, { bright: p.br });
      ASK.forEach(([w, x0], n) => { const x = p.up > 0.5 ? UPX[n] : x0, go = cl((u * 1.45 - [0.55, 0.42, 0, 0.12, 0.28][n]) / 0.5), h = p.hand, m = p.mut; if (go > 0.985) return; if (go > 0.015) { X.go(w, x, -330, go, 243, now, { nod: n % 2 ? 0.3 : 0.05 }); if (n === 2) { const sx = lerp(x, -330, go); S.staff(sx - 14, 243, 78); } return; } const wh = m > 0.05 && n > 2;
        person(w, x, 243, lit({ breath: br(now, n), rim: 0.35 - n * 0.06, face: wh && n === 3 ? -1 : 1, lean: wh ? 0.16 * m : 0.04, nod: n === 0 ? 0.5 * p.crumb : 0, h1: n === 0 && p.crumb > 0.05 ? [lerp(8, 13, p.crumb), lerp(-42, -57 + Math.sin(now * 6) * 2, p.crumb)] : h > 0.05 && n < 4 ? [lerp(8, 34, h), lerp(-42, -54 - n * 2, h)] : wh ? [10, -78] : undefined, h2: h > 0.6 && n < 2 ? [28, -48] : undefined }));
        if (n === 0 && p.crumb > 0.05) { for (let c = 0; c < 8; c++) { const t = (((now * 0.5 + c * 0.13) % 1) + 1) % 1, c0 = c < 5; oval(x + 4 + RN[c] * 12, c0 ? 190 - RN[c + 9] * 14 : 192 + t * 46, 1.5, 1.2, `rgba(240,212,150,${p.crumb * (c0 ? 1 : 1 - t)})`); } } });
      person('peter', 236, 243, lit({ breath: br(now, 7), face: p.pf < -0.3 || u > 0.02 ? -1 : 1, h1: p.pf < -0.3 ? [24, -64] : undefined })); person('john', 404, 242, { face: -1, breath: br(now, 8) });
    });
  };
  const synSet = (a) => syn(a), rowSet = ({ now, p }) => { const v = S.cam(p, now); X.synagogue(v, now, { seated: 0 }); lens(v, 1, () => { const XS = { bartholomew: -28, levi: 4, thomas: 36, andrew: 68, philipg: 102, james: 136, peter: 176, john: 286, jamesalph: 322, judas: 356, thaddaeus: 392, simonz: 426 }; const back = ['levi', 'andrew', 'james', 'jamesalph', 'thaddaeus']; X.jesus(232, 243, now, { bright: p.br }); for (const w of [...back, ...TWELVE.filter((q) => !back.includes(q))]) { const x = XS[w], b = back.includes(w); person(w, x, b ? 237 : 244, lit({ k: b ? 0.96 : 1, rim: 0.3, breath: br(now, x), face: w === 'peter' && Math.abs(p.pf) > 0.4 ? Math.sign(p.pf) : x < 232 ? 1 : -1, h1: w === 'peter' && p.z > 1.3 && Math.abs(p.pf) < 0.4 ? [18, -62] : undefined })); } }); };
  /** 从会堂里往门外看：一条路通到湖边，人越走越小 */
  const doorSet = ({ now, p }) => {
    const v = S.cam(p, now); sky('dusk', v, now, { sun: [150, 120, 16], hills: null });
    lens(v, 0.5, () => { S.ridge(166, 24, '#8a5f7a', 0.009, 2); box(-1500, 164, 3400, 24, '#8a6a8e'); for (let n = 0; n < 14; n++) limb([[40 + n * 26, 168 + (n % 3) * 5], [54 + n * 26, 168 + (n % 3) * 5]], 'rgba(255,214,170,.6)', 1.3); box(-1500, 184, 3400, 700, '#b08a72'); if (p.pet > 0.5) X.boat(262, 186, 0.26, { now, time: 'dusk' }); });
    lens(v, 0.8, () => { box(-1500, 216, 3400, 700, '#b58f70'); poly([[212, 180], [224, 180], [250, 206], [214, 232], [290, 330], [90, 330], [168, 232], [220, 206]], '#dcb98e'); const P = [[176, 268], [192, 236], [226, 210], [232, 196], [217, 183]], CO = ['#8a9a8f', '#a86a7a', '#b89a5f', '#5a8a94', '#8a7a9a', '#a5653f', '#c9b48a'];
      for (let n = 0; n < 7; n++) { const t = p.pet > 0.5 ? 1 + n : cl(p.u) * (4.2 - n * 0.48) + 0.05 * n; if (p.pet > 0.5) continue; const i = Math.min(3, Math.floor(t)), f = cl(t - i), x = lerp(P[i][0], P[i + 1][0], f) + (n % 3 - 1) * 14 * (1 - t / 5), y = lerp(P[i][1], P[i + 1][1], f), k = lerp(2.5, 0.36, cl(t / 4)); A.little(x, y + Math.abs(Math.sin(now * 5 + n)) * -1.2 * k, k, CO[n], { face: n % 2 ? 1 : -1, wrap: n % 2 ? '#e6dcc4' : '#6a5a50', skin: n % 2 ? '#cbb89a' : '#5a4a42' }); } });
    lens(v, 1, () => { const D = [86, 300], c = '#4a3448'; box(-1600, -900, D[0] + 1600, 2200, c); box(D[1], -900, 1800, 2200, c); box(-1600, -900, 3600, 936, c); for (const [x, w] of [[D[0] - 16, 18], [D[1] - 2, 18]]) box(x, 30, w, 260, '#7d6070'); box(D[0] - 26, 18, D[1] - D[0] + 52, 20, '#8f7080', 2); for (let n = 0; n < 10; n++) for (const s of [-1, 1]) limb([[s < 0 ? -200 : 330, 20 + n * 27], [s < 0 ? 62 : 640, 20 + n * 27]], 'rgba(20,10,30,.22)', 1.6); box(-1600, 262, 3600, 700, '#54404f'); poly([[D[0], 262], [D[1], 262], [D[1] + 60, 340], [D[0] - 60, 340]], '#a3796a');
      if (p.pet > 0.5) { person('peter', 122, 268, { k: 1.25, breath: br(now, 0) }); } });
  };
  return {
    hill: ({ now, p }) => hill(now, p), seated: ({ now, p }) => hill(now, p), king: ({ now, p }) => hill(now, p, 'day'),
    share: ({ now, p }) => { const v = S.cam(p, now); meadow(v, now); lens(v, 1, () => { const x = lerp(-60, 330, p.u); for (let n = 0; n < 10; n++) { const u = -30 + n * 48, got = x > u + 4; sitter(GRASS[n], u, 238 + (n % 2) * 3, now, n, { k: GRASS[n] === 'child' || GRASS[n] === 'boy' ? 0.64 : 0.88, face: got && n % 3 ? -1 : 1, h1: got ? [18, -34 - 3 * Math.abs(Math.sin(now * 2 + n))] : [24, -40] }); if (got) A.loaf(u + (n % 3 ? -1 : 1) * 17, 210 + (n % 2) * 3, 0.55); } X.go('peter', -60, 330, p.u, 254, now, { h1: [24, -56], h2: [18, -52] }); for (const [a, b] of [[14, 0], [26, 0], [20, -7], [32, -6]]) A.loaf(x + a, 204 + b, 0.72); }); },
    gather: ({ now, p }) => { const v = S.cam(p, now); meadow(v, now, 'day'); lens(v, 1, () => { sitter('elder', 30, 238, now, 1, { k: 0.88 }); sitter('woman', 330, 238, now, 2, { k: 0.88, face: -1 }); [['peter', 96, 1], ['thomas', 188, 1], ['levi', 300, -1]].forEach(([w, x, f], n) => { const q = 0.5 + 0.5 * Math.sin(now * 1.5 + n * 2); person(w, x, 252, { face: f, lean: 0.95, nod: 0.15, h1: [lerp(38, 46, q), lerp(-26, -8, q)], h2: [32, -20], breath: br(now, n) }); X.basket(x + f * 62, 256, 0.9, { loaf: 4 + n }); for (let c = 0; c < 4; c++) A.loaf(x + f * (28 + c * 7), 258 + (c % 2) * 3, 0.3); }); }); },
    baskets: ({ now, p }) => { const v = S.cam(p, now); meadow(v, now, 'day'); lens(v, 1, () => { person('andrew', 392, 236, { face: -1, breath: br(now, 1) }); person('peter', 352, 236, { face: -1, breath: br(now, 2), h1: [16, -66] }); for (let n = 0; n < 12; n++) X.basket(2 + n * 38 + (n % 2) * 4, 250 + (n % 2) * 14, 0.92, { loaf: 5 + (n % 2) }); }); },
    mount: ({ now, p }) => { const v = S.cam(p, now); sky('dusk', v, now, { sun: [70, 146, 20], hills: ['#8a5f7a', '#7a5068'], y: 190 }); lens(v, 0.6, () => { poly([[-1500, 1100], [-200, 250], [20, 210], [110, 150], [170, 128], [230, 64], [292, 36], [350, 70], [440, 130], [560, 190], [900, 230], [1900, 1100]], '#8f7460'); poly([[292, 36], [350, 70], [440, 130], [560, 190], [900, 230], [1900, 1100], [360, 1100], [300, 160]], '#755d52'); limb([[60, 232], [140, 200], [120, 176], [200, 150], [190, 128], [244, 100]], '#b8987a', 6); const u = p.u, x = lerp(140, 226, u), y = lerp(200, 112, u); X.jesus(x, y, now, { h: lerp(46, 30, u), lean: 0.15 }); }); lens(v, 0.9, () => { box(-1500, 240, 3400, 900, '#7d6a4c'); A.crowd(-200, 520, 238, 26, now, { k: 1.1, time: 'dusk', seed: 5, spread: 14, arms: 0.4 }); }); },
    shore: ({ now, p }) => { const v = S.cam(p, now); X.lake(v, now, { time: 'dusk', nets: 0, lit: 0.6 }); lens(v, 1, () => { ['thomas', 'andrew', 'peter'].forEach((w, n) => X.go(w, -60 + n * 44, 130 + n * 44, p.u, 250, now, {})); person('john', 316, 246, { face: -1, breath: br(now, 5) }); person('james', 356, 250, { face: 1, lean: 0.3, h1: [36, -44], breath: br(now, 6) }); }); },
    storm: lakeSet, calm: lakeSet,
    land: ({ now, p }) => { const v = S.cam(p, now); X.lake(v, now, { time: 'dawn', nets: 1, lit: 0.4 }); lens(v, 1, () => { X.jesus(lerp(276, 180, p.u), 250, now, { lean: -0.15 }); person('peter', 236, 252, lit({ face: -1, breath: br(now, 1) })); person('andrew', 306, 250, { face: -1, breath: br(now, 2) }); person('john', 344, 252, { face: -1, breath: br(now, 3), lean: 0.2, h1: [30, -44] }); }); },
    empty: ({ now, p }) => { const v = S.cam(p, now); X.hillside(v, now, { crowd: 0 }); lens(v, 0.72, () => A.crowd(-260, 120, 212, 15, now, { k: 0.7, seed: 3, spread: 14 })); lens(v, 1, () => { [['man2', 70, -1], ['farmer', 112, 1], ['fatherb', 170, -1], ['woman2', 214, -1]].forEach(([w, x, f], n) => person(w, x, HILL.y(x) + 2, { k: 0.95, face: f, breath: br(now, n), h1: n === 0 ? [34, -70] : n === 2 ? [10, -86] : undefined })); for (let n = 0; n < 6; n++) A.loaf(-20 + n * 62, 262 + (n % 3) * 5, 0.3); }); },
    sail: ({ now, p }) => { const v = S.cam(p, now); A.voyage(v, now, { storm: 0, time: 'day', coast: 0.6 }); lens(v, 0.7, () => { for (const [x, k, f] of [[-60, 0.44, 1], [90, 0.38, 1]]) X.boat(x + p.u * 70, 206, k, { sail: 1, now, crew: () => ['man', 'woman', 'elder'].forEach((w, n) => person(w, -60 + n * 56, -8, { k: 0.9, breath: br(now, n + f) })) }); }); lens(v, 1, () => { X.boat(lerp(90, 210, p.u), 226 + Math.sin(now) * 2, 0.9, { sail: 1, now, crew: () => ['farmer', 'man2', 'fatherb', 'scribe2'].forEach((w, n) => person(w, [-92, -44, 52, 96][n], -6, { k: 0.86, breath: br(now, n), h1: n === 3 ? [36, -72] : undefined })) }); A.swell(now, 0, 'day'); }); },
    syn: synSet, synLate: synSet, leave: (a) => syn(a, a.p.u),
    manna: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'dawn' }); lens(v, 0.72, () => { for (const [x, k] of [[-120, 0.8], [40, 0.7], [330, 0.8], [470, 0.7]]) S.tent(x, 214, k, 0); }); if (p.a > 0.02) lens(v, 0.9, () => S.above(200, 170, p.a, now)); lens(v, 1, () => { for (let n = 0; n < 130; n++) oval(-260 + RN[n] * 920, 236 + RN[n + 140] * 52, 2.6, 1.5, '#fffaf0'); for (let n = 0; n < 24; n++) { const u = (((RN[n] + now * 0.08) % 1) + 1) % 1; oval(20 + RN[n + 50] * 370, 40 + u * 196, 1.8, 1.8, `rgba(255,250,236,${0.9 * p.a * Math.sin(Math.PI * u)})`); } [['woman', 110, 1], ['brother', 214, 1], ['child', 178, -1], ['woman2', 318, -1]].forEach(([w, x, f], n) => { const q = 0.5 + 0.5 * Math.sin(now * 1.4 + n * 2), up = p.a; person(w, x, 250, { k: w === 'child' ? 0.66 : 1, face: f, lean: lerp(0.9, 0.05, up), nod: -0.3 * up, h1: [lerp(lerp(34, 42, q), 26, up), lerp(lerp(-24, -8, q), -58, up)], breath: br(now, n) }); if (n !== 2) S.jar(x + f * 56, 256, 0.7, '#b8683c'); }); }); },
    keep: ({ now, p }) => { const v = S.cam(p, now); X.road(v, now, { time: 'night' }); lens(v, 1, () => { const x = lerp(150, 310, p.u), go = p.u < 0.985 ? now * 6 : null; X.jesus(x, 252, now, { lean: 0.15, bright: 1.2 }); [['john', -44, 1], ['elder', -86, 1], ['woman', -128, 1], ['boy', -160, 0.66], ['withered', -196, 1], ['motherlaw', -238, 1]].forEach(([w, dx, k], n) => { person(w, x + dx, 253 + (n % 2) * 3, { k, step: go === null ? null : go + n, breath: br(now, n), lean: w === 'elder' ? 0.2 : 0.04, rim: 0.5 - n * 0.05, rimC: LIGHT.rim }); if (w === 'elder') S.staff(x + dx + 18, 253, 62); }); }); },
    home: ({ now, p }) => { const v = S.cam(p, now); X.house(v, now, {}); lens(v, 1, () => { box(236, 206, 92, 8, '#8a6442', 2); for (const u of [246, 314]) box(u, 212, 6, 30, '#6b4a32'); limb([[250, 202], [312, 202]], '#c49a64', 7); person('josephn', 214, 243, { lean: 0.22, h1: [40 + Math.sin(now * 3) * 7, -46], h2: [32, -44], breath: br(now, 0) }); box(246 + Math.sin(now * 3) * 7, 192, 18, 7, '#6b4a32', 1); person('mary', 142, 243, { breath: br(now, 1), h1: [18, -52], h2: [14, -46] }); X.basket(160, 206, 0.55, { loaf: 3 }); }); },
    cairns: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'dusk', wind: 0.5 }); lens(v, 0.74, () => { for (let n = 0; n < 9; n++) S.rock(-160 + n * 88 + RN[n] * 20, 220, 0.6, '#8d6a68', '#6f5056'); }); lens(v, 1, () => { [[70, 1], [180, 1.3], [300, 1.05], [392, 0.9]].forEach(([x, k]) => put(x, 252, k, () => { for (const [u, w, h, r, c] of [[-22, 0, 24, 14, '#8d6a62'], [2, 0, 26, 15, '#a07c70'], [-12, -13, 24, 13, '#95726a'], [-2, -25, 16, 10, '#ab877a']]) box(u, w - r, h, r, c, 5); })); }); },
    loaf: ({ now, p }) => { const v = S.cam(p, now); S.wash(['#3f2f45', '#6b4c50', '#8a6450'], -120, 220); lens(v, 1, () => { glow(200, 150, 230, 0.7 + 0.25 * p.half, '255,214,130'); const o = lerp(14, 34, p.half); X.jesus(200, 226, now); for (const f of [-1, 1]) put(200 + f * (p.half < 0.04 ? 0 : o * 0.7 * p.half), 252, 2.8, () => { const Q = f > 0 ? [-1.57, 1.57] : [1.57, 4.71]; g.beginPath(); g.ellipse(0, -4, 15, 8, 0, ...Q); g.closePath(); g.fillStyle = '#b97d3e'; g.fill(); g.beginPath(); g.ellipse(0, -5.6, 13, 6, 0, ...Q); g.closePath(); g.fillStyle = '#d9a35c'; g.fill(); if (p.half > 0.05) limb([[0, -11], [f * 1.2, -7], [-f * 0.6, -3], [f, 3]], '#f3dcae', 1.7); limb([[f * 6, -9], [f * 8, -4]], '#a86c32', 1.2); }, f * 0.14 * p.half); for (let n = 0; n < 7; n++) oval(186 + RN[n] * 30, 250 + RN[n + 9] * 14 * p.half, 1.8, 1.4, `rgba(240,212,150,${p.half})`); }); },
    supper: ({ now, p }) => { const v = S.cam(p, now); X.supper(v, now, { guests: () => { X.jesus(SUPPER.x, SUPPER.seat, now, { h: LIGHT.sit + 8 }); [['peter', 128, 1], ['judas', 84, 1], ['john', 268, -1], ['thomas', 312, -1]].forEach(([w, x, f], n) => person(w, x, SUPPER.seat, { sit: 1, seat: 12, face: f, breath: br(now, n) })); } }); },
    door: doorSet, doorLate: doorSet, twelve: rowSet,
    road: ({ now, p }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { const x = lerp(230, 380, p.u), go = p.u < 0.985; X.jesus(x, 252, now, { lean: 0.15 }); TWELVE.forEach((w, n) => person(w, x - 38 - n * 27, 251 + (n % 3) * 4, { k: 0.86, step: go ? now * 6 + n * 1.3 : null, breath: br(now, n), rim: 0.3 - n * 0.02, rimC: LIGHT.rim })); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
