// 《路得记》第 4 章，「讲成故事」的写法：城门口，那个更近的亲人先说要，又说不要，脱下一只鞋；波阿斯拿着那只鞋去敲门；孩子放进拿俄米空了很久的手里。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加那个没有名字的亲人、十位长老和少年大卫。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const old = (cloth, shade, sash, wrap) => ({ ...FOLK.elder, top: cloth, cloth, shade, sash, wrap, band: sash });
const MORE = {
  kin: { ...FOLK.man, skin: '#9c6540', top: '#94567c', cloth: '#94567c', shade: '#74405f', sash: '#e9c878', edge: '#f0d9a0', wrap: '#ecd9b4', band: '#74405f' },
  e1: old('#8c97a0', '#6d7780', '#4c5560', '#e2e2da'), e2: old('#b08a5c', '#8d6c44', '#5f4630', '#ead9b8'), e3: old('#7f8c6a', '#626e50', '#4a4030', '#e0dcc2'), e4: old('#a4766a', '#835b50', '#543a34', '#ecd6c4'),
  // 祝福里的两姐妹：不用橙、绿头巾，免得看成路得和俄珥巴
  rachel4: { ...FOLK.rachel, top: '#7b5a9c', cloth: '#7b5a9c', shade: '#5f447c', sash: '#e8cf9a', wrap: '#c9b2dc', band: '#5f447c' }, leah4: { ...FOLK.leah, top: '#b98a3c', cloth: '#b98a3c', shade: '#936a28', sash: '#6b4a30', wrap: '#f0e2bd', band: '#936a28' },
  david: { ...FOLK.child, hair: '#7a3a1e', top: '#d9824a', cloth: '#e9dcc0', shade: '#c8b890', sash: '#7a5a3a', gown: 0 },
};
const GRAIN = '#e2b95c', GRAIN2 = '#c4953f', SKIN = FOLK.naomi.skin;

const GATE = { cx: 240, cy: 150, z: 0.8, bs: 1, kx: 300, ks: 1, el: 1, crowd: 1, beard: 0, talk: 0, ktalk: 0, off: 0, give: 0, raise: 0, leave: 0, still: 0, nod: 0 };
const HOME = { cx: 220, cy: 160, z: 1.3, rx: 268, rs: 1, open: 0, come: 0 };
const ROOM = { cx: 230, cy: 150, z: 1.1, give: 0, rx: 280, baby: 1, joy: 0, look: 0 };
const START = {
  // 同一个地方分两个名字，只为了换回来时不从头演
  gate: { ...GATE, kx: 560, ks: 0, el: 0, crowd: 0 }, gateB: GATE, gateC: { ...GATE, bs: 0, off: 1, give: 1, leave: 1, kx: 760 },
  land: { cx: 200, cy: 150, z: 0.9, heir: 0 }, home: HOME,
  stones: { cx: 160, cy: 150, z: 1.2 }, glean: { cx: 150, cy: 160, z: 1.3 }, bless: { cx: 200, cy: 150, z: 1.1 },
  wed: { cx: 200, cy: 150, z: 0.85 }, room: ROOM, road: { cx: 200, cy: 150, z: 1 }, hands: { cx: 200, cy: 150, z: 1, baby: 1 },
  line: { cx: 40, cy: 140, z: 0.9, on: 0, ruth: 0 }, hill: { cx: 180, cy: 130, z: 0.8 }, last: { cx: 220, cy: 130, z: 0.7 },
};
export const BEATS = chain(START, [
  ['一早，城门口就有人进进出出', 'gate', 6, { cx: 216, cy: 140, z: 0.72 }],
  ['波阿斯坐在那里，看着每一个', 'gate', 6, { cx: 214, cy: 176, z: 1.7 }],
  ['他等的那个人，正好走过来了', 'gate', 6, { cx: 296, cy: 160, z: 1.15, kx: 360 }],
  ['某某人，你过来，坐在这里', 'gate', 6, { cx: 262, cy: 172, z: 1.5, kx: 300, ks: 1, talk: 1 }],
  ['波阿斯又从城里请来十位长老', 'gate', 6, { cx: 200, cy: 150, z: 0.78, el: 1, talk: 0 }],
  ['十二个人坐在门边', 'gate', 6, { cx: 226, cy: 138, z: 0.62, crowd: 1 }],
  ['现在要卖我们的兄弟以利米勒的那块田', 'land', 8, { cx: 230, cy: 142, z: 1.1 }],
  ['有田，怎么还要靠捡麦穗过日子', 'glean', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['你如果肯赎回，就赎回', 'gateB', 6, { cx: 246, cy: 172, z: 1.55, talk: 1 }],
  ['那个人摸了摸胡子', 'gateB', 6, { cx: 300, cy: 168, z: 2.4, talk: 0, beard: 1 }],
  ['「我来赎回。」', 'gateB', 5, { cx: 262, cy: 166, z: 1.35, beard: 0, ktalk: 1 }],
  ['路得还坐在家里', 'home', 7, { cx: 236, cy: 176, z: 1.75 }],
  ['他的话还没有说完', 'gateB', 5, { cx: 218, cy: 172, z: 2.4, ktalk: 0 }],
  ['也要娶路得，就是摩押女子', 'gateB', 7, { cx: 256, cy: 168, z: 1.6, talk: 1 }],
  ['那个人的手停在胡子上', 'gateB', 5, { cx: 298, cy: 166, z: 2.9, talk: 0, beard: 1, still: 1 }],
  ['等孩子长大，田却是别人家的', 'land', 8, { cx: 200, cy: 158, z: 1.25, heir: 1 }],
  ['我不能赎回，恐怕毁了我自己的产业', 'gateB', 6, { cx: 280, cy: 168, z: 1.8, beard: 0, ktalk: 1, nod: 0.1, still: 0 }],
  ['他看看两边坐着的长老', 'gateB', 6, { cx: 226, cy: 144, z: 0.8, ktalk: 0.6 }],
  ['那个人弯下腰，解开鞋带', 'gateB', 6, { cx: 290, cy: 206, z: 2.3, off: 1, ktalk: 0 }],
  ['一只鞋，沾着路上的土', 'gateB', 7, { cx: 257, cy: 192, z: 2.8, give: 1, off: 1 }],
  ['那个人光着一只脚走进人群', 'gateB', 7, { cx: 330, cy: 168, z: 1.15, leave: 1, ks: 0, kx: 470 }],
  ['波阿斯站起来，把那只鞋举高', 'gateC', 6, { cx: 224, cy: 128, z: 1.15, raise: 1 }],
  ['父亲，和两个儿子', 'stones', 7, { cx: 200, cy: 158, z: 1.5 }],
  ['免得死者的名从他的族人中', 'gateC', 7, { cx: 214, cy: 142, z: 1.75, raise: 1 }],
  ['长老们说。城门口的人也都跟着说', 'gateC', 7, { cx: 200, cy: 150, z: 0.68, raise: 0.4, joy: 1 }],
  ['像拉结和利亚二人一样', 'bless', 8, { cx: 200, cy: 150, z: 1.3 }],
  ['跟在别人后面捡麦穗的女人', 'glean', 7, { cx: 190, cy: 176, z: 1.75 }],
  ['路得在屋里听见了脚步声', 'home', 6, { cx: 280, cy: 156, z: 1.5, rs: 0, rx: 262 }],
  ['手里还拿着一只鞋', 'home', 8, { cx: 306, cy: 158, z: 1.7, open: 1, come: 1, rs: 0, rx: 256 }],
  ['波阿斯娶了路得', 'wed', 7, { cx: 200, cy: 152, z: 1.25 }],
  ['伯利恒的女人们都来了', 'room', 6, { cx: 210, cy: 146, z: 0.98 }],
  ['耶和华是应当称颂的', 'room', 6, { cx: 150, cy: 162, z: 1.6, joy: 0.6 }],
  ['比七个儿子还好', 'room', 6, { cx: 276, cy: 156, z: 2, joy: 0.3 }],
  ['路得低下头，看看怀里的孩子', 'room', 6, { cx: 236, cy: 166, z: 1.8, rx: 222, joy: 0 }],
  ['拿俄米伸出手，把孩子接过来', 'room', 7, { cx: 190, cy: 180, z: 2.4, give: 1 }],
  ['一只很小的手，抓住了她的手指', 'hands', 7, { cx: 200, cy: 146, z: 1.25 }],
  ['从摩押回来的时候，这双手是空的', 'road', 7, { cx: 206, cy: 182, z: 2.2 }],
  ['拿俄米得了一个儿子', 'room', 7, { cx: 190, cy: 146, z: 1.15, give: 1, joy: 1, rx: 222 }],
  ['书的最后，是一串名字', 'line', 7, { cx: 230, on: 2.4, z: 0.95 }],
  ['希斯仑，兰，亚米拿达', 'line', 9, { cx: 590, on: 7.3, z: 1.05 }],
  ['俄备得长大，有了儿子', 'line', 7, { cx: 740, on: 8.4, z: 1.25, cy: 152 }],
  ['就在伯利恒的山坡上放羊', 'hill', 8, { cx: 214, cy: 158, z: 1.35 }],
  ['名单里没有路得', 'line', 8, { cx: 590, cy: 160, z: 1.7, on: 9.5, ruth: 1 }],
  ['眼下，又到了割大麦的时候', 'last', 7, { cx: 210, cy: 142, z: 0.95 }],
  ['孩子在她怀里睡着了', 'last', 9, { cx: 130, cy: 186, z: 2.2 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, cam, flat, sky, house, jar, bush, rock, wheat, sheep } = S;
  const ov = (x) => ((x % 1) + 1) % 1;
  const heap = (x, y, w, h) => { const hump = (k, c) => { g.beginPath(); g.moveTo(x - (w / 2) * k, y); g.bezierCurveTo(x - w * 0.24 * k, y - h * 0.25 * k, x - w * 0.16 * k, y - h * k, x, y - h * k); g.bezierCurveTo(x + w * 0.16 * k, y - h * k, x + w * 0.24 * k, y - h * 0.25 * k, x + (w / 2) * k, y); g.closePath(); g.fillStyle = c; g.fill(); }; hump(1, GRAIN2); hump(0.86, GRAIN); for (let n = 0; n < 22; n++) { const u = RN[n + 100] * 2 - 1, q = 1 - Math.abs(u); oval(x + u * w * 0.34, y - 2 - h * q * 0.75 * RN[n + 130], 2, 1.1, n % 2 ? '#f3d58a' : '#b98936', 0.4); } };
  const basket = (x, y, k, full = 0) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, -14, 17, 17, 0, Math.PI, 0); g.strokeStyle = '#7a5230'; g.lineWidth = 3; g.stroke(); if (full) oval(0, -13, 15, 7 * full + 1, GRAIN); poly([[-18, -13], [18, -13], [13, 6], [-13, 6]], '#a8743f'); for (let n = 0; n < 3; n++) limb([[-17 + n, -9 + n * 5], [17 - n, -9 + n * 5]], '#855827', 1.6); limb([[-18, -13], [18, -13]], '#d3a363', 3); });
  /** 一只鞋，侧面看，鞋头朝右；中间在 (x, y) */
  const shoe = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-13, 1], [-13, -6], [-10, -7], [-7, 0]], '#8a4f2a'); g.beginPath(); g.moveTo(-14, 0); g.lineTo(12, -1); g.quadraticCurveTo(19, 0, 15, 4.4); g.lineTo(-13, 5); g.quadraticCurveTo(-16, 3, -14, 0); g.fillStyle = '#b87a48'; g.fill(); g.beginPath(); g.moveTo(1, 1); g.quadraticCurveTo(3, -8, 8, -7); g.quadraticCurveTo(12, -6, 12, 0); g.closePath(); g.fillStyle = '#8a4f2a'; g.fill(); limb([[-11, -5], [-3, -5], [3, -4]], '#8a4f2a', 2); limb([[-3, -5], [-5, -10]], '#8a4f2a', 1.6); limb([[-3, -5], [0, -9]], '#8a4f2a', 1.6); limb([[-12, 5], [13, 4.4]], '#5a321c', 1.8); }, rot);
  /** 包着的婴儿，头朝右；中间在 (x, y) */
  const babe = (x, y, k = 1, rot = 0, now = 0) => put(x, y, k, () => { const b = Math.sin(now * 1.6) * 0.4; oval(-3, 0, 17, 8.4 + b, '#f4ead2'); poly([[-19, 0], [-15, 6], [4, 9], [10, 4]], '#dccfae'); for (const u of [-10, -3, 4]) limb([[u - 3, -7], [u + 3, 7]], '#c9bb96', 1.4); oval(14, -2.4, 7.6, 7.4, '#f4ead2'); oval(15.4, -2.6, 5.7, 5.6, FOLK.child.skin); poly([[10, -5], [13, -8.4], [19, -7.4], [15, -5.4]], '#3a241a'); }, rot);
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const ELD = [['e1', -86], ['e2', -50], ['elder', -14], ['e3', 22], ['e4', 58], ['e2', 346], ['e3', 382], ['e1', 418], ['e4', 454], ['elder', 490]];
  const gate = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [250, 66, 15], hills: ['#a9b095', '#94a27c'], y: 200 });
    lens(v, 1, () => {
      flat(226, '#c8a878'); poly([[142, 226], [268, 226], [350, 380], [40, 380]], '#dcc394');
      for (const [x0, x1] of [[-1400, 118], [292, 1800]]) { box(x0, 92, x1 - x0, 138, '#d8bb8e'); box(x0, 82, x1 - x0, 12, '#b99a6c'); for (let x = Math.floor(Math.max(x0, -450) / 34) * 34; x < Math.min(x1, 900); x += 34) { if (x < x0) continue; box(x, 66, 20, 17, '#d8bb8e'); for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 104 + r * 31, 22, 11, 'rgba(110,76,46,.15)', 2); } }
      // 进出城门的人：从门柱后面走过去
      const pass = B.set === 'gate' ? 1 - Math.max(p.crowd, p.el) : 0;
      if (pass > 0.02) fade(pass, () => { [['woman2', 0.1, 1], ['servant', 0.6, 1], ['man', 0.35, -1]].map(([w, o, d], n) => { const u = ov(now * 0.045 + o); return [w, d, n, d > 0 ? u : 1 - u]; }).sort((p1, p2) => p2[3] - p1[3]).forEach(([w, d, n, q]) => { const x = lerp(168, 152, q) + (d > 0 ? 0 : -12), y = lerp(231, 217, q), k = lerp(0.92, 0.3, q); fade(ramp(q, 0, 0.05) * (1 - ramp(q, 0.94, 1)), () => { person(w, x, y, { k, face: -d, step: now * 4.4 + n }); if (w === 'servant') limb([[x - 9 * k, y - 82 * k], [x + 18 * k, y - 58 * k]], '#8a5a34', 3 * k); }); }); });
      for (const x of [94, 268]) { box(x, 34, 48, 196, '#c9a679'); box(x + 32, 34, 16, 196, '#b08c60'); box(x - 5, 26, 58, 11, '#a08055'); } box(136, 48, 138, 24, '#b08c60'); box(136, 70, 138, 6, '#86643f');
      for (const [x0, w] of [[-110, 200], [326, 196]]) { box(x0, 214, w, 20, '#a88d6e', 4); box(x0, 211, w, 7, '#cdb592', 3); }
      if (pass > 0.02) { const X = lerp(620, -320, ov(now * 0.03 + 0.62)); fade(pass, () => { S.donkey(X, 244, 0.95, now, { face: -1, load: 1, go: 1 }); person('man2', X + 46, 245, { face: -1, step: now * 5, k: 0.97 }); }); }
      const joy = (B.p.joy ?? 0) * ramp(s, 0.6, 1.8), HI = (n) => (joy > 0.02 ? [lerp(8, 20, joy), lerp(-42, -84 - Math.sin(now * 5 + n) * 4, joy)] : null);
      if (p.crowd > 0.02) fade(p.crowd, () => [['man', 152, 1], ['woman', 178, 1], ['servant', 124, 1], ['man2', 96, 1], ['woman2', -140, 1], ['brother', 544, -1]].forEach(([w, x, f], n) => person(w, x, 233 + (n % 2) * 2, { k: 0.94, face: f, h1: HI(n), breath: br(now, n) })));
      ELD.forEach(([w, x], n) => { const a = ramp(p.el, n * 0.06, n * 0.06 + 0.35); if (a > 0.01) fade(a, () => { const f = x < 200 ? 1 : -1; person(w, x, 240, { k: 0.94, face: f, sit: 1, seat: 27, breath: br(now, n), nod: 0.04, h1: joy > 0.02 ? [lerp(17, 24, joy), lerp(-38, -76, joy)] : n % 3 === 0 ? [26, -40] : null }); if (n % 3 === 0) limb([[x + 25 * f, 240], [x + 25 * f, 178]], '#8a5a34', 3); }); });
      // 波阿斯和那个亲人
      oval(212, 256, 30, 6, 'rgba(70,40,30,.18)'); box(196, 232, 30, 24, '#a88d6e', 5); box(194, 229, 34, 7, '#cdb592', 3); box(292, 232, 30, 24, '#a88d6e', 5); box(290, 229, 34, 7, '#cdb592', 3);
      const bs = ramp(p.bs, 0, 1), giveT = p.give, one = giveT > 0.02 && p.raise < 0.02 && p.leave < 0.5, rz = p.raise;
      const bh = rz > 0.02 ? [lerp(20, 17, rz), lerp(-52, -114, rz)] : giveT > 0.02 ? (p.leave > 0.02 ? [lerp(35, 24, p.leave), lerp(-46, -40, p.leave)] : [lerp(17, 35, giveT), lerp(-37, -46, giveT)]) : p.talk > 0.02 ? [lerp(17, 31, p.talk), lerp(-37, -52 - Math.sin(now * 1.6) * 2, p.talk)] : null; void one;
      person('boaz', 212, 256, { face: 1, sit: bs, seat: 26, lean: 0.05 + giveT * 0.1 * bs, h1: bh, breath: br(now) });
      if (giveT >= 0.98 || rz > 0.02) shoe(212 + bh[0] + 3, 256 + bh[1] - 4, 1.05, -0.12);
      const kw = Math.abs(p.kx - B.p.kx) > 3, kf = p.leave > 0.02 ? 1 : -1, bare = p.off > 0.5, X = p.kx, untie = B.at.startsWith('那个人弯') ? ramp(s, 0.3, 1.8) : 0;
      if (X < 700) {
        const ks = p.ks, kh = untie > 0.02 && s < 4.4 ? [lerp(17, 34, untie), lerp(-37, -8, untie)] : untie > 0.02 ? [lerp(34, 30, ramp(s, 4.4, 5.4)), lerp(-8, -36, ramp(s, 4.4, 5.4))] : giveT > 0.02 && p.leave < 0.02 ? [lerp(30, 38, giveT), lerp(-36, -46, giveT)] : p.beard > 0.02 ? [lerp(17, 23, p.beard), lerp(-37, -62 + (p.still > 0.5 ? 0 : Math.sin(now * 2.2) * 5), p.beard)] : p.ktalk > 0.02 ? [lerp(17, 30, p.ktalk), lerp(-37, -50 - Math.sin(now * 1.6) * 2, p.ktalk)] : null;
        const bend = untie * (1 - ramp(s, 4.4, 5.4));
        person('kin', X, 256, { face: kf, sit: ks, seat: 26, lean: 0.05 + bend * 0.75, nod: p.nod + 0.2 * bend, step: kw ? now * 6 : null, h1: kh, h2: untie > 0.02 && bend > 0.05 ? [lerp(12, 28, bend), lerp(-34, -7, bend)] : null, breath: br(now, 2) });
        // 脚上的鞋：脱了以后，前面那只脚是光的
        if (ks > 0.9) { shoe(X + kf * 23, 254, 0.62, 0); if (!bare && untie < 0.9) shoe(X + kf * 29, 255, 0.72, 0); }
        if (untie >= 0.9 && B.at.startsWith('那个人弯')) shoe(X - kh[0], 256 + kh[1] + 3, 1, 0.1);
        if (giveT > 0.02 && giveT < 0.98 && p.leave < 0.02) shoe(lerp(X - 30, 249, giveT), lerp(222, 208, giveT), 1.05, 0);
      }
    });
  };
  const all = {
    gate, gateB: gate, gateC: gate,
    /** 要卖的那块田；heir 1：孩子站在田里，出钱的人站在田外 */
    land({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 34, 14], hills: ['#9db59a', '#8aa57e'], y: 188 });
      lens(v, 1, () => {
        flat(196, '#b9a56e'); poly([[60, 206], [360, 206], [440, 270], [-20, 270]], '#8a6a42'); for (let n = 0; n < 9; n++) limb([[74 + n * 34, 208], [0 + n * 52, 268]], '#7a5a36', 3); poly([[-600, 206], [30, 206], [-60, 270], [-700, 270]], '#a9b06a'); poly([[392, 206], [1000, 206], [1100, 270], [480, 270]], '#a9b06a');
        for (let r = 0; r < 3; r++) for (let n = 0; n < 12; n++) { const x = 60 + n * 26 - r * 14 + n * r * 3, y = 214 + r * 19, h = 7 + 5 * RN[n + r * 12] + p.heir * 14; limb([[x, y], [x + Math.sin(now + n) * 1.4, y - h]], '#7f9a4a', 2.2); if (p.heir > 0.4) oval(x + Math.sin(now + n) * 1.4, y - h - 3, 2.2, 5 * p.heir, '#e6c25e'); }
        for (const [x, y, k] of [[50, 208, 0.8], [372, 208, 0.8], [-26, 274, 1.1], [446, 274, 1.1]]) rock(x, y, k); tree(410, 204, 0.8);
        if (p.heir > 0.02) {
          fade(ramp(s, 0.2, 1.2), () => { person('kin', 60, 262, { face: 1, nod: 0.14, h1: [28, -46], h2: [24, -40], breath: br(now) }); });
          for (let n = 0; n < 6; n++) { const u = ov(now * 0.28 + n / 6); fade(Math.sin(Math.PI * u), () => { oval(92 + u * 74, 212 - Math.sin(Math.PI * u) * 34 + u * 18, 4.2, 3.4, '#dfe3e6'); oval(91 + u * 74, 211 - Math.sin(Math.PI * u) * 34 + u * 18, 2.4, 1.8, '#ffffff'); }); }
          const gr = ramp(s, 2, 6.4); person('child', 262, 250, { k: lerp(0.45, 0.95, gr), face: 1, h1: [22, -62], breath: br(now) });
        } else { person('naomi', 196, 236, { face: 1, nod: 0.16, breath: br(now), h1: [14, -46], h2: [11, -44] }); }
      });
    },
    /** 拿俄米的屋子，地上还是那堆大麦 */
    home({ s, now, p, B }) {
      const v = cam(p, now); wash(['#8d6a4c', '#b08a63', '#c19a70']);
      lens(v, 1, () => {
        box(-1600, 228, 3600, 700, '#7d5a40'); limb([[-1600, 228], [1900, 228]], '#694832', 3); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 270, 24, 4, 'rgba(90,60,38,.18)', 2); for (let k = -5; k < 9; k++) box(k * 150 - 30, -400, 20, 460, '#7a5338'); box(-1600, 46, 3600, 15, '#6b4730');
        box(28, 168, 62, 7, '#5f4130', 2); jar(46, 168, 0.72, '#b0653a'); jar(72, 168, 0.6, '#c98a4a'); limb([[178, 72], [178, 84]], '#4a3020', 3); basket(178, 113, 1);
        const o = ramp(p.open, 0.1, 0.7);
        g.save(); g.beginPath(); g.roundRect(324, 104, 76, 126, 10); g.clip(); box(300, 90, 120, 150, '#a9d0dc'); box(300, 180, 120, 60, '#cdb080'); oval(384, 184, 30, 8, '#a9b06a'); g.restore();
        glow(362, 170, 130, 0.4 * o, '255,236,190');
        g.save(); g.beginPath(); g.rect(300, 90, 120, 144); g.clip(); const w = lerp(76, 9, o); if (o < 0.98) { box(324, 104, w, 128, '#7a5236'); for (let n = 1; n < 4; n++) limb([[324 + (w * n) / 4, 106], [324 + (w * n) / 4, 230]], '#64412a', 2); oval(324 + w * 0.82, 170, 3, 3, '#e8cf9a'); } else box(324, 104, 9, 128, '#64412a'); g.restore();
        g.beginPath(); g.roundRect(324, 104, 76, 126, 10); g.strokeStyle = '#5f4130'; g.lineWidth = 7; g.stroke(); poly([[326, 231], [398, 231], [360, 264], [236, 264]], `rgba(255,224,160,${0.34 * o})`);
        if (p.come > 0.02) person('boaz', lerp(392, 346, ramp(p.come, 0.3, 1)), 236, { face: -1, a: ramp(p.open, 0.62, 0.85), step: p.come < 0.97 ? now * 6 : null, h1: [27, -56], breath: br(now) });
        if (p.come > 0.6) shoe(lerp(392, 346, ramp(p.come, 0.3, 1)) - 29, 236 - 61, 1.05, 0.1);
        if (o < 0.5) { box(116, 96, 22, 26, '#a9d0dc', 3); poly([[116, 122], [138, 122], [232, 238], [178, 238]], 'rgba(255,230,170,.16)'); }
        box(100, 230, 176, 7, '#9a5a4a', 3); heap(200, 240, 84, 29);
        person('naomi', 130, 234, { k: 0.98, sit: 1, seat: 13, lean: 0.08, breath: br(now, 1), nod: 0.05 });
        person('ruth', p.rx, 236, { face: p.rs > 0.5 ? -1 : 1, sit: p.rs, seat: 13, lean: 0.06, nod: p.rs > 0.5 ? 0.22 : 0, breath: br(now), h1: p.rs < 0.5 ? [lerp(10, 14, p.open), lerp(-44, -62, p.open)] : null });
      });
    },
    /** 摩押的山坡，三块石头 */
    stones({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 196 });
      lens(v, 1, () => { flat(214, '#6b4a56'); S.dust(222, now, 0.08); for (const [x, k, h] of [[150, 1.15, 0], [208, 0.95, 0], [258, 0.9, 0]]) { oval(x, 233 + h, 30 * k, 6, 'rgba(30,14,30,.35)'); put(x, 232, k, () => { poly([[-20, 0], [-22, -20], [-14, -38], [4, -43], [17, -30], [20, 0]], '#a08a8c'); poly([[4, 0], [6, -42], [17, -30], [20, 0]], '#7f6a72'); }); } for (let n = 0; n < 24; n++) { const x = -140 + n * 28, q = Math.sin(now * 1.3 + n) * 3; limb([[x, 240], [x + q, 226]], '#94707a', 1.8); limb([[x + 5, 241], [x + 7 + q, 230]], '#7f5c68', 1.8); } });
    },
    /** 田里：她跟在收割的人后面 */
    glean({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 36, 15], hills: ['#9db59a', '#8aa57e'], y: 196 });
      lens(v, 1, () => { flat(212, '#d8b565'); wheat(-420, 900, 226, 44, now, 300); flat(230, '#c9a052'); for (let n = 0; n < 60; n++) { const x = -480 + RN[n] * 1300, y = 236 + RN[n + 60] * 60; limb([[x, y], [x + 2, y - 7]], '#e6c878', 2); }
        for (const [w, x, o] of [['servant', 300, 0], ['man2', 352, 1.4]]) { const q = Math.sin(now * 2.2 + o); person(w, x, 234, { face: 1, lean: 0.6, h1: [36 + q * 6, -40], h2: [30, -36] }); limb([[x + 38 + q * 6, 195], [x + 52 + q * 6, 200], [x + 58 + q * 6, 210]], '#cfd6da', 3); }
        const d = Math.max(0, Math.sin(now * 1.5)); person('ruth', 180, 240, { face: 1, lean: 0.86 + 0.1 * d, h1: [40, -8 - 10 * d], h2: [16, -32] }); for (let n = 0; n < 4; n++) { limb([[210 + n * 9, 243], [220 + n * 9, 240]], '#a87a2c', 2); oval(222 + n * 9, 240, 4.4, 2.2, '#f0cf74'); } basket(146, 242, 0.85, 0.7); });
    },
    /** 祝福里说的那个大家庭：两个女人，十二个孩子 */
    bless({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 150, 20], hills: ['#a86a78', '#7f5068'], y: 204 });
      lens(v, 1, () => { flat(222, '#8a6a50'); S.tent(-10, 230, 1.25, 1); S.tent(410, 230, 1.3, 1, '#5a4048', '#432f38'); const W = ['child', 'benjamin', 'brother2', 'child', 'jacob', 'simeon'];
        person('leah4', 172, 232, { face: 1, h1: [20, -58], breath: br(now) }); person('rachel4', 228, 232, { face: -1, h1: [20, -58], breath: br(now, 1) });
        for (let n = 0; n < 12; n++) { const side = n % 2 ? 1 : -1, r = Math.floor(n / 2), a = ramp(s, 0.8 + n * 0.3, 1.5 + n * 0.3); fade(a, () => person(W[r], 200 + side * (62 + r * 25), 238 + (r % 2) * 9, { k: 0.5 + r * 0.05, face: -side, breath: br(now, n), h1: r % 3 === 0 ? [18, -64] : null })); } });
    },
    /** 娶亲的晚上 */
    wed({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 200 });
      lens(v, 1, () => { flat(226, '#7d5a50'); house(20, 230, 2.2, 1, '#c39a76', '#a07a5c'); house(392, 230, 2.2, 1, '#c39a76', '#a07a5c');
        for (const x of [136, 312]) { limb([[x, 238], [x, 134]], '#5f4130', 4); box(x - 9, 131, 18, 5, '#5f4130', 2); oil(x, 130, 1, now, 1); }
        glow(200, 190, 170, 0.35, '255,206,130'); const c = Math.sin(now * 3);
        person('boaz', 176, 240, { face: 1, h1: [24, -48], breath: br(now) }); person('ruth', 224, 240, { face: -1, h1: [24, -48], nod: 0.08, breath: br(now, 1) }); for (let n = 0; n < 7; n++) oval(214 + n * 4, 133 + Math.abs(n - 3) * 1.4 + 6, 2.6, 2.6, n % 2 ? '#f4d27a' : '#e88a7a');
        for (const [w, x, f] of [['woman', 104, 1], ['man', 74, 1], ['woman2', 296, -1], ['man2', 328, -1]]) person(w, x, 240, { k: 0.95, face: f, h1: [22 + c * 2, -62], h2: [24 - c * 2, -58] }); person('naomi', 266, 246, { k: 0.96, face: -1, h1: [14, -56], h2: [12, -54], breath: br(now) }); });
    },
    /** 孩子出生后：一屋子的女人 */
    room({ now, p }) {
      const v = cam(p, now), G0 = p.give, joy = p.joy; wash(['#a87850', '#cf9f70', '#e0b888']);
      lens(v, 1, () => {
        box(-1600, 228, 3600, 700, '#94684a'); limb([[-1600, 228], [1900, 228]], '#7a5238', 3); for (let k = -6; k < 10; k++) box(k * 130 - 10, -400, 18, 452, '#8a5e40'); box(-1600, 42, 3600, 14, '#7a5238');
        for (const x of [-190, 190, 520]) { box(x, 84, 46, 50, '#bfe0e4', 6); g.strokeStyle = '#7a5238'; g.lineWidth = 5; g.beginPath(); g.roundRect(x, 84, 46, 50, 6); g.stroke(); poly([[x, 134], [x + 46, 134], [x + 30, 240], [x - 60, 240]], 'rgba(255,240,196,.2)'); } poly([[300, 56], [372, 56], [362, 150], [340, 200], [306, 220]], '#c9566a'); for (let n = 0; n < 3; n++) limb([[316 + n * 18, 58], [312 + n * 16, 190 - n * 24]], '#a13f52', 2);
        box(20, 230, 330, 8, '#b8574a', 3); for (let k = 0; k < 16; k++) limb([[30 + k * 20, 231], [30 + k * 20, 237]], '#f0cf8a', 2);
        const hi = (n) => (joy > 0.02 ? [lerp(8, 19, joy), lerp(-42, -78 - Math.sin(now * 4 + n) * 6, joy)] : null);
        [['woman', 52, 1], ['woman2', 84, 1], ['orpahy', 18, 1], ['woman2', 340, -1], ['woman', 372, -1], ['leahy', 404, -1]].forEach(([w, x, f], n) => person({ orpahy: 'egyptwoman', leahy: 'hagar' }[w] ?? w, x, 234 + (n % 2) * 3, { k: 0.95 + (n % 3) * 0.02, face: f, h1: hi(n), breath: br(now, n) }));
        // 拿俄米坐着；路得抱着孩子走过来
        glow(168, 190, 100, 0.55 * G0, '255,240,190'); box(132, 218, 40, 20, '#a5683a', 4); const near = p.rx < 240, r = G0;
        const mv = p.rx > 224 && p.rx < 278; person('ruth', p.rx, 240, { face: -1, nod: near ? 0.34 : 0.26, lean: near ? 0.14 + 0.12 * r : 0.02, step: mv ? now * 5 : null, h1: r > 0.6 ? [16, -48] : [lerp(16, 34, r), lerp(-55, -46, r)], h2: r > 0.6 ? null : [lerp(20, 36, r), lerp(-50, -44, r)], breath: br(now) });
        person('naomi', 152, 242, { sit: 1, seat: 22, face: 1, nod: 0.1 + 0.24 * r, lean: 0.06, h1: [lerp(17, 24, ramp(p.rx, 240, 222)), lerp(-33, -40, ramp(p.rx, 240, 222))], h2: [lerp(12, 20, r), lerp(-30, -38, r)], breath: br(now, 1) });
        if (r < 0.02) babe(p.rx - 13, 240 - 58 - (mv ? Math.abs(Math.cos(now * 5)) * 1.6 : 0), 0.95, -0.14, now); else { babe(lerp(p.rx - 13, 170, r), lerp(182, 199, r), 0.95, lerp(-0.14, -0.2, r), now); limb([[lerp(p.rx - 22, 166, r), lerp(186, 204, r)], [lerp(p.rx - 14, 178, r), lerp(188, 204, r)]], r > 0.5 ? SKIN : FOLK.ruth.skin, 6); }
      });
    },
    /** 她回来那一天，两手空空 */
    road({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 30, 14], hills: ['#a8a08a', '#94886a'], y: 200 });
      lens(v, 1, () => { flat(216, '#c4a878'); for (const [x, k] of [[330, 1.35], [410, 1.1], [480, 1.4], [-150, 1.1]]) house(x, 222, k); poly([[-1500, 236], [1900, 232], [1900, 290], [-1500, 294]], '#dcc394'); wheat(-420, 40, 226, 34, now);
        person('ruth', 128, 244, { face: 1, nod: 0.12, h1: [14, -52], breath: br(now) }); person('naomi', 192, 248, { face: 1, lean: 0.14, nod: 0.36, h1: [31, -48 + br(now)], h2: [23, -40 + br(now)], breath: br(now) }); person('woman', 284, 244, { face: -1, h1: [18, -66], breath: br(now, 1) }); person('woman2', 318, 240, { face: -1, k: 0.97 }); });
    },
    /** 近看：很小的手抓住一根手指 */
    hands({ s, now }) {
      const v = { cx: 200, cy: 150, z: lerp(1, 1.2, ramp(s, 0, 5)) }, t = ramp(s, 1, 2.6), b = Math.sin(now * 1.4) * 1.4; wash(['#6a6f8f', '#5b5f80', '#4f5472']);
      lens(v, 1, () => {
        for (let n = 0; n < 9; n++) limb([[-300 + n * 100, -300], [-250 + n * 92, 500]], 'rgba(40,44,74,.35)', 9); glow(220, 140, 210, 0.3, '255,230,180');
        // 襁褓和孩子的脸（不画五官）：头在右上，身子往右下包着
        const C = '#e3ad88', D = '#bd7f5c', H = '#5a3a2a'; g.beginPath(); g.moveTo(262, 172); g.bezierCurveTo(250, 214, 270, 268, 330, 310); g.lineTo(470, 420); g.lineTo(800, 420); g.lineTo(800, 60); g.lineTo(392, 84); g.bezierCurveTo(340, 96, 280, 124, 262, 172); g.closePath(); g.fillStyle = '#f4ead2'; g.fill(); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(300 + n * 46, 128 - n * 8); g.quadraticCurveTo(276 + n * 56, 214, 330 + n * 60, 306); g.strokeStyle = '#d6c8a4'; g.lineWidth = 4; g.stroke(); }
        oval(322, 84, 50, 47, '#f4ead2', -0.2); oval(315, 88, 39, 38, C, -0.2); poly([[288, 62], [300, 48], [324, 46], [346, 60], [326, 57], [312, 64], [304, 57]], H); oval(296, 101, 8, 5.6, '#ec9f86');
        // 拿俄米的手：从左边伸来，一根手指伸直
        limb([[-120, 250], [30, 206]], '#4f5472', 92); limb([[18, 160], [44, 250]], '#e8cf9a', 9); limb([[40, 204], [96, 184]], SKIN, 58); oval(112, 178, 40, 32, SKIN, -0.3);
        for (const [x, y, e] of [[118, 198, 34], [106, 212, 28]]) limb([[x, y], [x + e, y + 12], [x + e - 20, y + 24]], '#935f3e', 17); limb([[126, 164], [170, 152], [228, 146 + b]], SKIN, 18); limb([[104, 158], [130, 130], [150, 126]], SKIN, 17); limb([[222, 141 + b], [232, 141 + b]], '#d9a982', 5); limb([[166, 146], [168, 157]], '#935f3e', 2);
        // 孩子的手：短短一截手臂、圆圆的小拳头，四根小指头握在她的指尖上
        const hx = lerp(246, 219, t), hy = lerp(128, 147, t) + b; limb([[272, 169], [262, 160 + b * 0.5], [hx + 15, hy + 3]], C, 23); limb([[268, 151 + b * 0.5], [264, 171 + b * 0.5]], D, 1.8); oval(280, 172, 18, 18, '#f4ead2'); oval(hx + 6, hy + 1, 14.5, 13.5, C); for (let n = 0; n < 4; n++) { const x = hx - 8 + n * 6.2; limb([[x, hy - 7], [x - 5 * (1 - t), lerp(hy - 20, hy + 8, t)]], n % 2 ? '#d89f7a' : C, 6.4); } limb([[hx + 8, hy + 9], [lerp(hx - 8, hx - 4, t), hy + 13]], C, 7);
      });
    },
    /** 一串名字：从法勒斯到大卫，十代人站在山脊上，光一个一个走过去 */
    line({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 160, 18], hills: ['#8a5470', '#66405f'], y: 196 });
      const WHO = [['abraham', 1], ['judah', 1], ['simeon', 1], ['brother', 1], ['e2', 1], ['reuben', 1], ['boaz', 1], ['child', 0.66], ['e3', 1], ['david', 0.8]];
      lens(v, 1, () => { flat(228, '#5a3d52'); for (let n = 0; n < 60; n++) limb([[-300 + n * 24, 238 + (n % 3) * 9], [-297 + n * 24, 230 + (n % 3) * 9]], '#7a566a', 2); glow(20 + p.on * 90, 180, 120, 0.7, '255,214,140');
        WHO.forEach(([w, k], n) => { const x = 20 + n * 90, lit = cl(p.on - n + 1); fade(0.16 + 0.84 * lit, () => person(w, x, 236, { k, face: 1, breath: br(now, n), h1: n === 7 ? [18, -60] : null })); if (n < 9) fade(0.3 + 0.5 * cl(p.on - n), () => limb([[x + 24, 240], [x + 64, 240]], '#f4cf7d', 2)); });
        if (p.ruth > 0.02) { glow(604, 180, 90, 0.5 * p.ruth, '255,236,190'); person('ruth', 604, 240, { a: p.ruth, face: 1, h1: [24, -46], nod: 0.12, breath: br(now, 3) }); fade(p.ruth, () => basket(630, 208, 0.75, 0.8)); }
        sheep(890, 240, 0.9, now); });
    },
    /** 大卫在山坡上放羊 */
    hill({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 120, 20], hills: ['#a8869a', '#8a7a86'], y: 190 });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.6], [96, 0.7], [134, 0.55], [30, 0.5]]) house(x, 196, k, 0, '#c9a88a', '#a88a70'); });
      lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 260); g.bezierCurveTo(-400, 250, 60, 226, 240, 214); g.bezierCurveTo(420, 204, 800, 230, 1900, 250); g.lineTo(1900, 1000); g.lineTo(-1500, 1000); g.closePath(); g.fillStyle = '#7f9a5e'; g.fill(); for (let n = 0; n < 60; n++) { const x = -400 + RN[n] * 1200, y = 246 + RN[n + 60] * 50; limb([[x, y], [x + 3, y - 7]], '#9ab574', 2); }
        for (const [x, y, k, f, q] of [[88, 242, 0.95, 1, 1], [134, 250, 1.05, 1, 0], [290, 232, 0.9, -1, 1], [336, 244, 1.05, -1, 0], [30, 256, 1, 1, 1], [392, 236, 0.9, 1, 1]]) sheep(x, y, k, now, n0(x), f, q ? 0.5 + 0.5 * Math.sin(now * 0.7 + x) : 0);
        person('david', 214, 228, { k: 0.82, face: 1, h1: [24, -56], breath: br(now) }); S.staff(214 + 24 * 0.82, 228, 84, 1); });
    },
    /** 又到割大麦的时候 */
    last({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 150, 22], hills: ['#c08a78', '#a08a62'], y: 194 });
      lens(v, 1, () => { flat(208, '#d8a850'); wheat(-420, 900, 224, 46, now, 280); flat(230, '#c4934a'); for (let n = 0; n < 60; n++) { const x = -480 + RN[n] * 1300, y = 240 + RN[n + 60] * 60; limb([[x, y], [x + 2, y - 7]], '#e6bd68', 2); }
        const q = Math.sin(now * 2); person('servant', 312, 236, { face: 1, lean: 0.6, h1: [36 + q * 6, -40], h2: [30, -36] }); person('boaz', 262, 238, { face: -1, h1: [20, -50], breath: br(now) }); person('ruth', 214, 240, { face: -1, nod: 0.12, h1: [18, -52], breath: br(now, 1) }); basket(196, 206, 0.75, 0.9);
        tree(56, 238, 1.5, '#6f8a4e', '#587040'); oval(118, 250, 60, 8, 'rgba(90,50,30,.22)'); glow(124, 206, 90, 0.4, '255,236,180'); rock(110, 250, 0.95, '#b09070', '#8f7258'); person('naomi', 112, 252, { sit: 1, seat: 18, lean: 0.12, nod: 0.36, h1: [23, -30 + br(now)], h2: [15, -29], breath: br(now) }); babe(130, 217 + br(now), 0.95, -0.2, now); limb([[121, 223 + br(now)], [136, 223 + br(now)]], SKIN, 6); });
    },
  };
  const n0 = (x) => (x > 380 ? '#cdbfae' : '#f2ead9');
  return all;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
