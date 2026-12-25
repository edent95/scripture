// 《列王纪下》第 18 章，「讲成故事」的写法：希西家砸碎铜蛇，背叛亚述；亚述王来了，他把圣殿门上的金子都剥下来给了，他们还是不走，在城墙下当着百姓喊话。
// 人是平涂的（people.js），布景在 kings-stage.js、david-stage.js；攻城只画山头的火和烟。
import { lerp, makeFilm, ramp } from './kit.js';
import { RN } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { ASSYRIANS, assyria, treasury } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const MORE = {
  ...KINGS_FOLK, ...ASSYRIANS,
  eliakim: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#4f8f7a', top: '#4f8f7a', shade: '#3b6e5d', sash: '#f0b451', edge: '#f4cf7d', wrap: '#dfe8dc', band: '#3b6e5d' }),
  shebna: Q('man', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#c98a4a', top: '#c98a4a', shade: '#a06a34', sash: '#6b3a4a', edge: '#f4cf7d' }),
  joah: Q('elder', { cloth: '#8a86a8', top: '#8a86a8', shade: '#6a6686', sash: '#e0c07a', wrap: '#e6e2f0', band: '#6a6686' }),
  hammer: Q('servant', { cloth: '#a87a4a', top: '#a87a4a', shade: '#855d34' }),
};
const king = { hezekiah: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH } };
const three = { eliakim: { x: 186, f: -1 }, shebna: { x: 222, f: -1 }, joah: { x: 256, f: -1 } };
const BASE = {
  hills: { fall: 0 }, serpent: { hit: 0 }, court: { time: 0 }, wallday: { smoke: 0 }, wallnight: { near: 0 }, lachish: { ask: 0 }, store: { full: 1 }, door: { peel: 0 }, leave: {},
  foot: { reed: 0, crowd: 1 }, horses: {}, folk: { sweet: 0 }, vine: { gone: 0 }, idols: {}, torn: { rip: 0 },
};
const { BEATS, START, paint } = storyboard(BASE, [
  ['南边的犹大换了新的王', 'court', 7, { cx: 268, cy: 130, z: 1.15, cast: { ...king, a: { w: 'courtier', x: 60, f: 1, nod: 0.3 }, b: { w: 'courtier2', x: 106, f: 1, nod: 0.3 }, c: { w: 'kguard', x: 150, f: 1 } } }],
  ['他做的第一批事，是叫人上山', 'hills', 8, { cx: 196, cy: 150, z: 1.0, cast: { h: { w: 'hammer', x: 150, f: 1, h1: [30, -72], h2: [26, -66], lean: 0.2 }, h2: { w: 'man2', x: 318, f: -1, h1: [28, -34], h2: [24, -40], lean: 0.4 }, h3: { w: 'hammer', x: 60, f: 1 } } }],
  ['还剩一样东西，他们不敢碰', 'serpent', 7, { cx: 206, cy: 140, z: 0.95, cast: { hezekiah: { x: 316, f: -1 }, h: { w: 'hammer', x: 356, f: -1 } } }],
  ['它前面摆着香炉', 'serpent', 7, { cx: 176, cy: 162, z: 1.6, cast: { a: { w: 'woman', x: 124, f: 1, bow: 1 }, b: { w: 'man', x: 72, f: 1, bow: 1 } } }],
  ['希西家看了很久', 'serpent', 7, { cx: 252, cy: 142, z: 1.95, cast: { hezekiah: { x: 268, nod: -0.12 }, a: null, b: null } }],
  ['锤子落下去', 'serpent', 7, { cx: 212, cy: 206, z: 1.9, hit: 1, cast: { hezekiah: { x: 292 }, h: { x: 236, f: -1, h1: [30, -30], h2: [26, -34], lean: 0.6 } } }],
  ['起先，事事都顺', 'wallday', 7, { cx: 200, cy: 150, z: 0.95, cast: { hezekiah: { x: 200, f: 1 }, k: { w: 'kguard', x: 300, f: 1 } } }],
  ['不低了', 'court', 7, { cx: 230, cy: 140, z: 1.05, cast: { hezekiah: { ...king.hezekiah, h1: [38, -80] }, r: { w: 'rabenvoy', x: 150, from: 190, t: 3, f: 1, d: 0.6 }, g: { w: 'assyrian', x: 96, f: 1 } } }, true],
  ['北边的山后面起了烟', 'wallday', 7, { cx: 230, cy: 158, z: 1.3, smoke: 1, cast: { hezekiah: { x: 176, f: 1, h1: [22, -60] } } }, true],
  ['希西家站在城墙上往北看', 'wallday', 7, { cx: 206, cy: 146, z: 1.9, smoke: 0, dusk: 1, cast: { hezekiah: { x: 176, f: 1 } } }, true],
  ['新的亚述王叫西拿基立', 'march', 8, { cx: 200, cy: 140, z: 0.95 }],
  ['一座，又一座', 'wallday', 8, { cx: 220, cy: 146, z: 1.1, smoke: 1, dusk: 1, cast: { k: { w: 'kguard', x: 120, f: 1 }, k2: { w: 'kguard', x: 60, f: 1 } } }],
  ['希西家怕了', 'lachish', 7, { cx: 200, cy: 150, z: 1.05, cast: { sennacherib: { x: 280, f: -1, sit: 1, seat: 28 }, e: { w: 'courtier', x: 170, from: 60, t: 3, f: 1, bow: 1 } } }],
  ['亚述王开了价', 'lachish', 7, { cx: 262, cy: 156, z: 1.75, cast: { sennacherib: { x: 280, h1: [34, -74] } } }],
  ['王宫的库房搬空了', 'store', 8, { cx: 200, cy: 146, z: 0.98, full: 0.12, cast: { a: { w: 'servant', x: 330, from: 60, t: 6, f: 1, carry: 1, h1: [24, -54], h2: [20, -50] }, b: { w: 'hammer', x: 90, from: 260, t: 6, f: -1, carry: 1, h1: [24, -54], h2: [20, -50] } } }],
  ['还不够。希西家走到圣殿的大门前', 'door', 7, { cx: 190, cy: 142, z: 1.0, cast: { hezekiah: { x: 128, from: 30, t: 4, f: 1 } } }],
  ['他叫人一片一片剥下来', 'door', 8, { cx: 232, cy: 146, z: 1.5, peel: 1, cast: { h: { w: 'hammer', x: 196, from: 176, t: 1.4, f: 1, h1: [28, -78], h2: [26, -58] } } }],
  ['车队出了城', 'leave', 8, { cx: 176, cy: 130, z: 0.92, cast: { hezekiah: { x: 356, y: 146, f: -1 } } }],
  ['来了「一大队人马」', 'foot', 8, { cx: 100, cy: 130, z: 0.8, cast: { rabshakeh: { x: 92, from: -60, t: 5, f: 1 } } }],
  ['领头说话的', 'foot', 7, { cx: 92, cy: 146, z: 1.75, cast: { rabshakeh: { x: 92, nod: -0.3, h1: [24, -86] } } }],
  ['城门开了一道缝', 'foot', 7, { cx: 206, cy: 150, z: 1.35, open: 0.6, cast: { rabshakeh: { x: 92, nod: 0, h1: null }, eliakim: { x: 186, from: 230, t: 2.4, f: -1 }, shebna: { x: 222, from: 230, t: 2, d: 0.7, f: -1 }, joah: { x: 256, from: 232, t: 2, d: 1.4, f: -1 } } }],
  ['城墙上坐满了人', 'foot', 6, { cx: 382, cy: 104, z: 1.6, open: 0.6 }],
  ['拉伯沙基一开口就问', 'foot', 6, { cx: 146, cy: 158, z: 1.45, open: 0, cast: { rabshakeh: { x: 100, h1: [28, -70], lean: 0.08 }, ...three } }, true],
  ['是埃及吗？他弯下腰', 'foot', 7, { cx: 118, cy: 174, z: 2.4, reed: 1, cast: { rabshakeh: { x: 100, lean: 0, h1: [27, -68], h2: [20, -62] } } }],
  ['是你们的上帝吗', 'hills2', 7, { cx: 200, cy: 150, z: 1.1, cast: { hezekiah: { x: 128, f: 1, h1: [28, -72] }, h: { w: 'hammer', x: 172, f: 1, h1: [30, -40], h2: [26, -46], lean: 0.4 } } }],
  ['他笑了起来', 'horses', 8, { cx: 200, cy: 146, z: 1.0 }],
  ['三个人站着，没有话说', 'foot', 6, { cx: 220, cy: 160, z: 1.9, reed: 1, cast: { rabshakeh: { x: 100, h1: [27, -68] }, eliakim: { x: 186, f: -1, nod: 0.2 }, shebna: { x: 222, f: -1, nod: 0.35 }, joah: { x: 256, f: -1, nod: 0.25 } } }, true],
  ['然后他说了最重的一句', 'foot', 7, { cx: 130, cy: 138, z: 1.1, cast: { rabshakeh: { x: 116, h1: [18, -104], nod: -0.15 } } }],
  ['城墙上有人抓紧了石头', 'folk', 7, { cx: 208, cy: 172, z: 1.9 }],
  ['以利亚敬往上看了一眼', 'foot', 6, { cx: 192, cy: 142, z: 1.75, cast: { rabshakeh: { x: 116, f: 1 }, ...three, eliakim: { x: 172, f: 1, nod: -0.4 } } }, true],
  ['请你用亚兰话对你的仆人们说', 'foot', 7, { cx: 146, cy: 162, z: 2.2, cast: { eliakim: { x: 160, f: -1, nod: 0.12, lean: 0.14, h1: [24, -62], h2: [20, -56] } } }],
  ['拉伯沙基听懂了他怕什么', 'foot', 7, { cx: 118, cy: 144, z: 1.5, cast: { rabshakeh: { x: 116, nod: -0.32, h1: [22, -94] }, eliakim: { x: 190, h1: null, h2: null, lean: 0 } } }],
  ['他往前跨了一步，仰起头', 'foot', 8, { cx: 170, cy: 122, z: 0.82, cast: { rabshakeh: { x: 140, f: 1, nod: -0.35, lean: -0.08, h1: [20, -98], h2: [30, -84] }, eliakim: { x: 200, f: -1, nod: 0.3 }, shebna: { x: 232, f: -1, nod: 0.3 }, joah: { x: 262, f: -1, nod: 0.3 } } }, true],
  ['出来到我这里；各人就可以', 'vine', 8, { cx: 196, cy: 156, z: 1.15 }],
  ['咽了一下口水', 'folk', 6, { cx: 268, cy: 188, z: 2.4, sweet: 1 }],
  ['可是后面还有半句', 'vine', 8, { cx: 200, cy: 146, z: 1.0, gone: 1 }, true],
  ['他又扳着手指头数', 'idols', 8, { cx: 200, cy: 146, z: 1.0 }],
  ['难道耶和华能救耶路撒冷', 'foot', 7, { cx: 200, cy: 112, z: 0.7, cast: { rabshakeh: { x: 140, f: 1, nod: -0.35, h1: [28, -90], h2: [-20, -84] }, ...three } }, true],
  ['百姓都静默', 'folk', 7, { cx: 200, cy: 150, z: 1.05 }, true],
  ['风吹过城墙', 'foot', 7, { cx: 330, cy: 116, z: 1.0, wind: 1, cast: { rabshakeh: { x: 140, f: 1 }, ...three } }, true],
  ['三个人转身走回城里', 'torn', 8, { cx: 200, cy: 158, z: 1.4, rip: 1, cast: { eliakim: { x: 200, f: 1, h1: [10, -72], h2: [14, -66] }, shebna: { x: 142, f: 1, nod: 0.4 }, joah: { x: 264, f: -1, nod: 0.35 } } }],
  ['他们就这样去见希西家', 'court', 7, { cx: 206, cy: 140, z: 1.0, time: 1, rag: 1, cast: { ...king, eliakim: { x: 160, from: 40, t: 4, f: 1, nod: 0.2 }, shebna: { x: 122, from: 0, t: 4, f: 1, nod: 0.3 }, joah: { x: 84, from: -40, t: 4, f: 1, nod: 0.3 } } }, true],
  ['希西家从宝座上站了起来', 'court', 7, { cx: 292, cy: 116, z: 1.7, cast: { hezekiah: { x: 298, y: COURT.dais, f: -1, sit: 0 } } }],
  ['城外的人还在问那个问题', 'wallnight', 8, { cx: 200, cy: 140, z: 0.9, near: 2 }, true],
]);
export { BEATS };

const fr = (x) => ((x % 1) + 1) % 1;
const sets = (K) => {
  const S = bibleStage(K, { ...MORE, rabenvoy: { ...MORE.rabshakeh, turban: '#8a86a8', cloth: '#6a4a3a', top: '#6a4a3a', shade: '#503629' } }), G = kingsStage(S), A = assyria(S, G), vault = treasury(S, G);
  const { poly, limb, box, oval, glow, put, wash, lens, person, blaze, cam, flat, ridge, sky, above, rock, jar, tree, dust, steed } = S, { tone, players } = G; void above;
  const pillar = (x, y, h, t, rot = 0) => put(x, y, 1, () => { poly([[-11, 0], [-9, -h], [-2, -h - 9], [7, -h - 3], [11, 0]], t('#b9aa90')); poly([[2, 0], [2, -h - 7], [7, -h - 3], [11, 0]], t('#978872')); }, rot);
  const hammerIn = (x, y, F, up = 1) => { limb([[x - F * 4, y + 12], [x + F * 8, y - 24 * up]], '#6b4530', 4); box(x + F * 8 - 11, y - 24 * up - 8, 22, 14, '#7a7a86', 2); };
  /** 撕开的衣襟：露出胸口一条，边上挂着线 */
  const slit = (X, Y, F, k = 1, a = 1) => { if (a < 0.03) return; put(X, Y, k, () => { const e = lerp(-82, -48, a), w = 7 * a; poly([[-3 - w * 0.4, -85], [5 + w * 0.4, -86], [6, lerp(-82, -62, a)], [2, e], [-3, lerp(-82, -60, a)]], '#a56f4a'); poly([[5 + w * 0.4, -86], [13, -80], [9 + w * 0.6, lerp(-82, -58, a)], [6, lerp(-82, -62, a)]], '#e8dcc0'); poly([[-3 - w * 0.4, -85], [-9, -78], [-7 - w * 0.5, lerp(-82, -56, a)], [-3, lerp(-82, -60, a)]], '#d6c8a8'); limb([[2, e], [4, e + 9 * a]], 'rgba(40,24,24,.5)', 1.6); limb([[-7 - w * 0.5, lerp(-82, -56, a)], [-9, lerp(-82, -49, a)]], '#d6c8a8', 1.4); }, 0, F); };
  /** 城墙上的人：先画人，再用墙盖住下半身 */
  const onwall = (x0, list, now, wind = 0) => { list.forEach(([w, x, f, k = 0.92, y = 148], n) => person(w, x0 + x, y, { k, face: f, nod: 0.24, breath: Math.sin(now * 1.2 + n) * 0.5, h1: n % 2 ? [20, -60] : null, lean: 0.06 + wind * 0.02 * Math.sin(now * 3 + n) })); };
  const WALLERS = [['man', 6, 1], ['woman', 38, 1], ['elder', 70, 1], ['child', 96, 1, 0.66, 134]], WALLERS2 = [['woman2', 4, -1], ['man2', 34, -1], ['child', 58, -1, 0.66, 134], ['man', 82, -1], ['elder', 112, -1], ['woman', 144, -1], ['servant', 174, -1]];

  const hillset = (time, extra) => ({ s, now, p, B }) => {
    const v = cam(p, now), t = tone(time), f = ramp(s, 1.2, 2.6); sky(time, v, now, { sun: [330, 40, 14], hills: ['#a9b596', '#8c9f78'], y: 190 });
    lens(v, 1, () => { ridge(236, 12, t('#a5a864'), 0.006, 1.2); flat(236, t('#9a9a58')); tree(400, 240, 1.4, t('#4f8a4a'), t('#3b6f3c'));
      if (extra) { box(206, 206, 62, 34, '#a08c78', 2); box(200, 200, 74, 9, '#c2ae96', 2); for (let n = 0; n < 4; n++) put(lerp(226 + n * 10, 236 + n * 26, f), lerp(200, 244, f) - Math.sin(Math.PI * f) * 30, 1, () => box(-8, -8, 16, 12, '#c2ae96', 2), f * (1 + n)); }
      else { pillar(200, 244, 58, t, f * 1.45); box(190, 238, 22, 8, t('#978872'), 2); for (let n = 0; n < 6; n++) rock(222 + n * 9, 246 + (n % 2) * 4, 0.2 + RN[n] * 0.2 * f, '#b9aa90', '#978872');
        limb([[284, 244], [284, 224]], '#7d5236', 9); put(284, 226, 1, () => { limb([[0, 0], [0, -66]], '#7d5236', 8); for (let n = 0; n < 3; n++) limb([[-6, -18 - n * 16], [6, -18 - n * 16]], '#c98a4a', 3); poly([[-11, -62], [0, -84], [11, -62]], '#5f8a4a'); }, -ramp(s, 2.4, 4.2) * 1.42); pillar(20, 248, 44, t, -1.4); rock(100, 250, 0.7, '#b9aa90', '#978872'); }
      players(B.p, s, now, { after: (id, x, y, F) => { if (id === 'h') hammerIn(x, y, F); if (id === 'h2') { limb([[x - F * 6, y + 8], [x + F * 14, y - 4]], '#6b4530', 3.6); poly([[x + F * 10, y - 12], [x + F * 22, y - 8], [x + F * 18, y + 6]], '#9a9aa4'); } if (id === 'h3') limb([[x, y - 20], [x + F * 6, y + 34]], '#6b4530', 3); } }); });
    if (f > 0 && f < 1) dust(246, now, 0.2);
  };
  const plain = (v, now, { dusk, smoke }) => A.rampart(v, now, { time: dusk ? 'dusk' : 'day', tents: 0, fires: 0, far: (t) => { for (let r = 0; r < 4; r++) for (let n = -8; n < 16; n++) box(n * 62 + r * 20, 164 + r * 11, 44, 8, t(['#c9b45a', '#8fa05a', '#b5a860'][(n + r + 24) % 3]), 2); if (smoke > 0.02) for (let n = 0; n < 14; n++) { const u = fr(now * 0.045 + n / 14); oval(300 + u * 60 + Math.sin(n) * 6, 150 - u * 130, 9 + u * 30, 8 + u * 20, `rgba(58,48,56,${0.55 * smoke * (1 - u)})`); } } });

  return paint({
    court({ s, now, p, B }) { const v = cam(p, now); G.court(v, now, { time: p.time ? 'dusk' : 'day' }); lens(v, 1, () => players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => { if (B.p.rag && ['eliakim', 'shebna', 'joah'].includes(id)) slit(X, Y, F, k); } })); },
    hills: hillset('day', 0), hills2: hillset('day', 1),
    /** 圣殿院子里的铜蛇 */
    serpent({ s, now, p, B }) {
      const v = cam(p, now); G.temple(v, now, { time: 'day', smoke: 0.3, sea: 0 }); const h = p.hit > 0.01 ? ramp(s, 1.2, 2) * p.hit : 0;
      lens(v, 1, () => {
        const X = 196; box(X - 22, 230, 44, 12, '#a08c78', 2); if (h < 0.98) put(X, 232, 1, () => { limb([[0, 0], [0, -108]], '#7d5236', 6); limb([[-22, -96], [22, -96]], '#7d5236', 5); const q = []; for (let n = 0; n <= 40; n++) { const u = n / 40; q.push([Math.sin(u * 13) * 14, -18 - u * 84]); } limb(q, '#8a5228', 8.4); limb(q, '#d08f4c', 5.4); const [hx, hy] = q[40]; limb([[hx, hy], [hx - 14, hy - 14], [hx - 24, hy - 10]], '#d08f4c', 7); oval(hx - 26, hy - 9, 7, 4.8, '#e0a860', -0.2); limb([[hx - 32, hy - 8], [hx - 38, hy - 6]], '#b8433a', 1.6); }, h * -1.35);
        else for (const [u, w, r] of [[-64, 0, 0.3], [-34, 6, -0.7], [-14, -4, 1.3], [20, 5, 0.2], [-88, 6, -0.4], [44, 0, 0.8]]) put(X + u, 246 + w, 1, () => { const q = [[-9, 2], [-3, -4], [4, -3], [9, 3]]; limb(q, '#8a5228', 8); limb(q, '#d08f4c', 5); limb([[-9, 2], [-8, 1]], '#f0c08a', 4); }, r);
        if (h >= 0.98) { limb([[X, 232], [X + 3, 214]], '#7d5236', 6); put(X - 116, 248, 1, () => { limb([[0, 0], [12, -3]], '#d08f4c', 6); oval(-4, 0, 7, 4.6, '#e0a860'); }, 0.2); }
        if (!p.hit) { box(142, 226, 22, 16, '#8a5228', 2); poly([[138, 226], [168, 226], [163, 216], [143, 216]], '#c98444'); glow(153, 214, 20, 0.6, '255,160,80'); for (let n = 0; n < 6; n++) { const u = fr(now * 0.1 + n / 6); oval(153 + Math.sin(u * 5 + n) * 7, 212 - u * 90, 3 + u * 8, 3 + u * 7, `rgba(238,230,220,${0.42 * (1 - u)})`); } }
        players(B.p, s, now, { after: (id, x, y, F) => { if (id === 'h') hammerIn(x, y, F, p.hit > 0.5 && s < 1.6 ? 1 : p.hit > 0.5 ? -0.2 : 0.6); } });
      });
    },
    wallday({ s, now, p, B }) { const v = cam(p, now); plain(v, now, { dusk: B.p.dusk, smoke: p.smoke }); lens(v, 1, () => players(B.p, s, now)); },
    /** 夜里，山头的火一晚比一晚近 */
    wallnight({ s, now, p, B }) {
      const v = cam(p, now); if (B.p.near === 2) { A.rampart(v, now, { time: 'night' }); lens(v, 1, () => players(B.p, s, now)); return; }
      const e = ramp(s, 0.5, 6); A.rampart(v, now, { time: 'night', tents: 0, fires: 0, far: () => { for (const [y, h, c, o] of [[176, 26, '#232a52', 1], [192, 22, '#1c2246', 3], [214, 16, '#161b3a', 5]]) ridge(y, h, c, 0.012, o); [[330, 146, 0.5, 0], [250, 144, 0.55, 0.12], [390, 158, 0.6, 0.24], [170, 162, 0.7, 0.4], [300, 172, 0.85, 0.55], [226, 184, 1.1, 0.7], [370, 188, 1.2, 0.82]].forEach(([x, y, k, a]) => { const f = ramp(e, a, a + 0.12); if (f > 0.02) { glow(x, y - 4, 27 * k, 0.55 * f, '255,140,70'); blaze(x, y, 11 * k, 18 * k * f, now + x); } }); } }); lens(v, 1, () => players(B.p, s, now));
    },
    /** 行军：西拿基立的大军沿着山谷过来 */
    march({ now, p }) {
      const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: [80, 120, 19], hills: ['#7f4d68', '#64405f'], y: 170 }); lens(v, 0.5, () => A.hillcity(310, 196, 0.66, now, { time: 'dusk', ruin: 1 }));
      lens(v, 0.75, () => { flat(196, t('#a8925e')); for (let r = 0; r < 2; r++) for (let n = 0; n < 30; n++) { const x = fr((n * 26 + now * 16) / 780) * 780 - 200; S.soldier(x, 210 + r * 9, 0.9, '#75634a', '#9a9aa4'); } });
      lens(v, 1, () => { flat(224, t('#b8a070')); for (let n = 0; n < 5; n++) A.guard(fr(n / 5 + now * 0.03) * 620 - 110, 246, { step: now * 4.4 + n }); G.chariot(lerp(20, 60, Math.sin(now * 0.2) * 0.5 + 0.5), 268, 1.05, now, { c: '#7a2438', rider: () => person('sennacherib', 0, 0, { k: 0.92, h1: [26, -56] }) }); dust(262, now, 0.2); });
    },
    /** 拉吉城外，亚述王的大帐篷前面 */
    lachish({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 14], hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 0.5, () => A.hillcity(110, 200, 0.6, now, { ruin: 1 })); lens(v, 0.8, () => { flat(196, '#b8a46c'); A.camp(222, now, { time: 'day', fires: 0, smoke: 1 }); });
      lens(v, 1, () => { flat(228, '#c8ac7c'); poly([[208, 236], [222, 104], [300, 66], [386, 104], [400, 236]], '#a8384a'); poly([[232, 236], [244, 118], [300, 90], [362, 118], [374, 236]], '#5a1828'); for (let n = 0; n < 7; n++) poly([[222 + n * 23, 104 - (3 - Math.abs(n - 3)) * 11], [245 + n * 23, 104 - (3 - Math.abs(n - 3)) * 11], [234 + n * 23, 122 - (3 - Math.abs(n - 3)) * 11]], '#e0b060'); box(262, 212, 40, 28, '#8f5634', 2); box(260, 207, 44, 7, '#e0b060', 2); box(298, 150, 8, 90, '#8f5634', 2); oval(276, 243, 80, 5, 'rgba(90,60,40,.3)'); A.guard(352, 242, { face: -1 }); A.guard(36, 244, {}); players(B.p, s, now); });
    },
    store({ s, now, p, B }) { const v = cam(p, now); vault(v, now, { full: p.full }); lens(v, 1, () => players(B.p, s, now, { after: (id, x, y) => { box(x - 14, y - 16, 28, 18, '#7d5236', 2); oval(x, y - 16, 12, 5, id === 'a' ? '#d5d9de' : '#f0c46a'); } })); },
    /** 圣殿的大门：一片片金叶剥下来，露出木头 */
    door({ s, now, p, B }) {
      const v = cam(p, now); wash(['#8fb8c8', '#d8d0b0', '#e6d6b4']);
      lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#dccba6'); for (let r = 0; r < 10; r++) for (let n = -10; n < 20; n++) if (RN[(n + 11) * 10 + r] > 0.45) box(n * 66 + (r % 2) * 30, -30 + r * 28, 58, 23, '#e8dabb', 3); flat(238, '#c9b487'); box(178, 224, 180, 16, '#c4ac84'); box(166, 232, 204, 10, '#e2d2ae');
        box(192, 24, 152, 202, '#6d3f27'); box(202, 34, 132, 192, '#8f5634'); for (const x of [214, 232, 250, 284, 302, 320]) limb([[x, 36], [x, 224]], '#7a4428', 1.6); limb([[268, 34], [268, 226]], '#4a2a1c', 3);
        for (let n = 0; n < 16; n++) { const c = n % 4, r = Math.floor(n / 4), x = 204 + c * 32 + (c > 1 ? 2 : 0), y = 36 + r * 47, o = ((r * 4 + (3 - c)) * 7) % 16, g = p.peel < 0.01 ? 0 : ramp(s, 0.3 + o * 0.42, 1.3 + o * 0.42) * p.peel; if (g > 0.99) continue; put(x + 15 - g * 26, y + 22 + g * g * (196 - y), 1, () => { box(-15, -22, 30, 45, '#e0a23c', 1); limb([[-13, -20], [13, -20], [13, 20], [-13, 20], [-13, -20]], '#fbe3a0', 1.6); limb([[0, 15], [0, -8]], '#fbe3a0', 2); for (const e of [-1, 0, 1]) limb([[0, -6], [e * 8, -13 + Math.abs(e) * 5]], '#fbe3a0', 2); }, -g * 1.1); }
        if (p.peel > 0.05) for (let n = 0; n < Math.floor(ramp(s, 1.5, 7) * 6); n++) put(172 - (n % 3) * 22, 244 - Math.floor(n / 3) * 6, 1, () => box(-18, -3, 36, 6, n % 2 ? '#e0a23c' : '#f0b451', 1), (n % 2) * 0.1);
        players(B.p, s, now, { after: (id, x, y, F) => { if (id === 'h') { limb([[x - 8 * F, y], [x + 10 * F, y - 3]], '#9a9aa4', 3); } } }); });
    },
    /** 车队离开城门，王在城墙上看着 */
    leave({ s, now, p, B }) {
      const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); const e = ramp(s, 0, 9) * 150; lens(v, 1, () => { players(B.p, s, now); box(338, 92, 66, 60, '#dcc7a0'); G.merlons(336, 404, 93, 1.2, '#dcc7a0'); A.cart(236 - e, 252, 0.86, now, { go: 1, face: -1 }); A.cart(110 - e, 262, 1, now, { go: 1, face: -1 }); person('servant', 160 - e, 258, { face: -1, step: now * 5 }); dust(262, now, 0.12); });
    },
    /** 城墙下、水沟旁的大路 */
    foot({ s, now, p, B }) {
      const v = cam(p, now); G.gate(v, now, { time: 'day', open: p.open ?? 0, inside: 1 });
      lens(v, 1, () => {
        onwall(14, WALLERS, now, p.wind); onwall(346, WALLERS2, now, p.wind); for (const [a, b] of [[-14, 128], [334, 560]]) { box(a, 93, b - a, 62, '#dcc7a0'); G.merlons(a + 2, b, 94, 0.9, '#dcc7a0'); for (let n = 0; n < 8; n++) if (RN[n + a + 60] > 0.4) box(a + 6 + (n % 4) * 34, 106 + Math.floor(n / 4) * 24, 28, 18, '#bfa67c', 3); }
        for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) S.soldier(-330 + n * 22 + r * 7, 232 + r * 7, 1.15 + r * 0.3, ['#75634a', '#6a5a44', '#806c50'][r], '#9a9aa4'); for (let n = 0; n < 4; n++) S.banner(-300 + n * 84, 232, 92, n % 2 ? '#a8384a' : '#5b3a72', now); A.guard(-4, 246, {}); A.guard(40, 244, {});
        // 上池的水沟
        poly([[-1600, 262], [2000, 262], [2000, 290], [-1600, 290]], '#a58a60'); box(-1600, 266, 3600, 18, '#5f9ab0'); for (let n = 0; n < 30; n++) limb([[-420 + n * 40 + fr(now * 0.3) * 40, 271 + (n % 3) * 4], [-402 + n * 40 + fr(now * 0.3) * 40, 271 + (n % 3) * 4]], 'rgba(236,248,248,.6)', 1.6); limb([[-1600, 263], [2000, 263]], '#dcc7a0', 4);
        players(B.p, s, now, { after: (id, x, y, F) => { if (id === 'rabshakeh' && p.reed > 0.3) { const k = 1; limb([[x - 4, y + 36], [x + 2, y - 8]], '#a8a05a', 3.4 * k); limb([[x + 2, y - 8], [x + F * 22, y + 4]], '#a8a05a', 3.2 * k); oval(x + F * 27, y + 6, 6, 2.6, '#8a5a34', 0.4); limb([[x - 1, y - 6], [x + 5, y - 12]], '#d8cf8a', 1.6); } } });
        for (const x of [-60, 62, 74, 88, 420, 436]) { const w = Math.sin(now * 1.3 + x) * 2.5, h = 40 + (Math.abs(x) % 5) * 5; limb([[x, 290], [x + w, 290 - h]], '#7f8a4a', 2.6); oval(x + w, 286 - h, 2.8, 8, '#8a5a34'); }
        if (p.wind) for (let n = 0; n < 6; n++) oval(fr(now * 0.13 + n * 0.17) * 560 - 40, 60 + n * 24 + Math.sin(now * 2 + n) * 8, 4, 1.6, '#b0a070', now + n);
      });
    },
    /** 一排排没有人骑的马 */
    horses({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 126, 22], hills: ['#7f4d68', '#64405f'], y: 178 }); const t = tone('dusk'); lens(v, 0.6, () => { flat(196, t('#a8925e')); for (let n = -9; n < 24; n++) steed(n * 34, 212, 0.4, now, t('#b89a7a'), t('#93785c')); }); lens(v, 0.8, () => { for (let n = -4; n < 12; n++) steed(n * 64 - 20, 232, 0.72, now, t('#a87a54'), t('#845c3e')); }); lens(v, 1, () => { flat(236, t('#b8a070')); for (let n = -3; n < 6; n++) { steed(n * 112 + 10, 262, 1.1, now, t(['#c9b8a0', '#8a5a3c', '#5a4038'][(n + 3) % 3]), t(['#a8967e', '#6b442c', '#42302a'][(n + 3) % 3])); box(n * 112 - 4, 202, 26, 8, t('#b8433a'), 3); } });
    },
    /** 城墙顶上的人 */
    folk({ s, now, p }) {
      const v = cam(p, now); A.rampart(v, now, { time: 'day', smoke: 1, fires: 0 }); lens(v, 1, () => { [['elder', 60], ['man2', 116], ['woman', 164], ['man', 214], ['child', 262], ['woman2', 306], ['servant', 356], ['elder', 408]].forEach(([w, x], n) => { const grip = x === 214, ch = w === 'child'; person(w, x, 242, { k: ch ? 0.72 : 1, face: 1, nod: ch ? (p.sweet ? 0.12 * Math.max(0, Math.sin(Math.max(0, s - 2.4) * 3)) : 0) : 0.2, lean: grip ? 0.16 : 0.05, h1: grip ? [23, -38] : ch ? [22, -50] : n % 3 === 0 ? [16, -44] : null, h2: grip ? [14, -38] : ch ? [17, -48] : null, breath: Math.sin(now * 1.2 + n) * 0.5 }); }); });
    },
    /** 自己的葡萄树、无花果树；后来是一条越走越远的路 */
    vine({ s, now, p }) {
      const v = cam(p, now), t = tone(p.gone ? 'dusk' : 'dawn'); if (p.gone) sky('dusk', v, now, { sun: [330, 126, 18], hills: ['#7f4d68', '#64405f'], y: 180 }); else sky('dawn', v, now, { sun: [80, 60, 16], hills: ['#a9b596', '#8c9f78'], y: 184 });
      lens(v, 1, () => { flat(228, t('#c4a878')); if (p.gone) { for (let n = 0; n < 30; n++) { const u = fr(n / 30 + now * 0.006); A.dot(lerp(110, 700, u), 230 - Math.sin(u * 3) * 5, 1, t(['#a08058', '#7f8a90', '#b08a6a', '#8f6f7a'][n % 4]), now, n); } box(-1600, 236, 3600, 26, t('#dcc594')); ['man', 'woman', 'child', 'elder'].forEach((w, n) => person(w, 130 + n * 44 + Math.min(s, 9) * 7, 252, { k: w === 'child' ? 0.62 : 0.95, step: now * 4 + n * 2, nod: 0.3, lean: 0.06, h1: w === 'child' ? [22, -62] : null })); G.vine(350, 244, 1.2, 0, t, now); S.house(52, 238, 1.1, 0, t('#d8bd92'), t('#b99b70')); return; }
        S.house(330, 236, 1.6); G.vine(96, 244, 1.55, 1, t, now); G.vine(30, 246, 1.4, 1, t, now); tree(240, 238, 1.15, '#5f8a4a', '#4b763f'); for (let n = 0; n < 8; n++) oval(214 + RN[n] * 54, 122 + RN[n + 20] * 40, 4, 5, '#6b3a5f'); person('man', 170, 244, { sit: 1, seat: 12, h1: [26, lerp(-28, -46, 0.5 + 0.5 * Math.sin(now))], h2: [16, -24] }); oval(170 + 28, 244 - lerp(28, 46, 0.5 + 0.5 * Math.sin(now)) - 5, 4.6, 5.4, '#6b3a5f'); S.well(262, 252, 0.8); jar(300, 254, 0.8); person('child', 130, 250, { k: 0.62, h1: [22, -70], face: -1 }); });
    },
    /** 倒在废墟里的别国的神像 */
    idols({ s, now, p }) {
      const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: null, hills: ['#7f4d68', '#64405f'], y: 180 }); lens(v, 0.5, () => A.hillcity(200, 206, 0.8, now, { time: 'dusk', ruin: 1 }));
      lens(v, 1, () => { flat(228, t('#a8925e')); [[50, 0.4, '#c98a3c'], [178, 1.8, '#a89c88'], [306, 3.2, '#b8743a']].forEach(([x, d, c], n) => { const f = ramp(s, d, d + 1.1), e = f * f; box(x - 30, 230, 60, 16, t('#8f8474'), 2); box(x - 24, 222, 48, 9, t('#b5a88f'), 2); put(x + 12 * e, 223 + 18 * e, 0.88, () => { poly([[-15, 0], [-19, -52], [19, -52], [15, 0]], t(c)); oval(0, -66, 14, 15, t(c)); poly([[-15, -72], [-8, -94], [0, -80], [8, -94], [15, -72]], t('#e0b060')); limb([[-19, -40], [19, -40]], t('#6b4a2c'), 3); limb([[-17, -20], [17, -20]], t('#6b4a2c'), 3); }, e * 1.42); if (e > 0.95) for (let m = 0; m < 4; m++) rock(x - 34 + m * 22, 254 + (m % 2) * 5, 0.3, t('#b5a88f'), t('#8f8474')); }); dust(252, now, 0.12); });
    },
    /** 王宫门口：撕开衣服 */
    torn({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'day', open: 0.2 }); lens(v, 1, () => players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => slit(X, Y, F, k, ramp(s, id === 'eliakim' ? 1.4 : id === 'shebna' ? 3 : 4, id === 'eliakim' ? 2.4 : id === 'shebna' ? 3.8 : 4.8)) })); },
  });
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
