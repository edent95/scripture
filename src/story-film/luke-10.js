// 《路加福音》第 10 章，「讲成故事」的写法：两个两个出去的人；一个律法专家问「谁是我的邻人」，耶稣讲了一条下山的路，从躺在路边的那个人眼里看；最后是马大的厨房。
// 耶稣只画光。布景在 gospel-stage.js，耶路撒冷下耶利哥的山路、贴着地面看见的脚、客店写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, HILL, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap = (n) => ((n % 1) + 1) % 1;

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  pairs: { ...C0 }, reap: { ...C0, x: 170 }, wolves: { ...C0, u: 0 }, light: { ...C0, u: 0 }, knock: { ...C0, open: 0, x: 40 }, meal: { ...C0, u: 0 }, heal: { ...C0, u: 0 },
  shut: { ...C0, u: 0 }, lakes: { ...C0, fall: 0 }, home: { ...C0, u: 0 }, bolt: { ...C0, u: 0 }, stars: { ...C0, u: 0 }, joy: { ...C0, u: 0 }, kings: { ...C0, u: 0 },
  syn: { ...C0, up: 0, ask: 0, say: 0, read: 0, stare: 0, low: 0 },
  gorge: { ...C0, x: -10, rob: 0, down: 0, fly: 0, lev: 0, don: 0, stop: 0 }, feet: { ...C0, u: 0 }, dusk: { ...C0, near: 0, kneel: 0, pour: 0, bind: 0 }, ride: { ...C0, u: 0 }, night: { ...C0, x: 20 }, bed: { ...C0, u: 0 }, morn: { ...C0, pay: 0, go: 0 }, wake: { ...C0, u: 0 },
  back: { ...C0, u: 0 }, beth: { ...C0, m: 60, open: 1, cook: 0, slam: 0, talk: 0, soft: 0 }, pray: { ...C0 },
}, [
  ['七十二个人站好了', 'pairs', 7, { cx: 190, cy: 150, z: 0.95 }],
  ['要收的庄稼多，做工的人少', 'reap', 8, { x: 214, cx: 200, cy: 152, z: 1.05 }],
  ['看，我派你们出去，就像羊羔', 'wolves', 8, { u: 1, cx: 200, cy: 152, z: 1 }],
  ['钱袋不带，行囊不带', 'light', 7, { u: 1, cx: 200, cy: 158, z: 1.35 }],
  ['有两个人走到天黑', 'knock', 8, { open: 1, x: 168, cx: 214, cy: 164, z: 1.5 }],
  ['那家的女人端出豆子', 'meal', 7, { u: 1, cx: 200, cy: 188, z: 1.9 }],
  ['城里有病人，他们就去医治', 'heal', 7, { u: 1, cx: 214, cy: 164, z: 1.4 }],
  ['也有的城，一扇门也不开', 'shut', 8, { u: 1, cx: 200, cy: 156, z: 1.15 }],
  ['他望着湖边的那几个镇', 'lakes', 7, { cx: 200, cy: 146, z: 1 }],
  ['还有你，迦百农啊', 'lakes', 7, { fall: 1, cx: 96, cy: 150, z: 1.7 }],
  ['听你们的，就是听我', 'pairs', 6, { cx: 270, cy: 152, z: 1.6 }],
  ['七十二个人回来了，满脚是土', 'home', 7, { u: 1, cx: 190, cy: 154, z: 1.15 }],
  ['我看见撒旦像闪电一样', 'bolt', 7, { u: 1, cx: 200, cy: 130, z: 1 }],
  ['他给了他们权柄，蛇和蝎子', 'stars', 9, { u: 1, cx: 200, cy: 136, z: 1.05 }],
  ['耶稣在圣灵里十分欢乐', 'joy', 8, { u: 1, cx: 260, cy: 156, z: 1.35 }],
  ['他转过身来，私下对门徒说', 'kings', 8, { u: 1, cx: 200, cy: 146, z: 1.05 }],
  ['有个律法专家站了起来', 'syn', 6, { up: 1, cx: 160, cy: 150, z: 1.15 }],
  ['我要做什么，才能承受', 'syn', 5, { ask: 1, cx: 128, cy: 156, z: 2 }],
  ['律法上写的是什么', 'syn', 6, { ask: 0, read: 1, cx: 262, cy: 156, z: 1.6 }],
  ['这个他背得出来', 'syn', 7, { say: 1, cx: 134, cy: 150, z: 2.2 }],
  ['大家都看着他。答案他早就', 'syn', 6, { say: 0, stare: 1, cx: 180, cy: 146, z: 0.96 }],
  ['他想显得自己有理', 'syn', 7, { ask: 1, cx: 164, cy: 154, z: 1.7 }],
  ['从耶路撒冷到耶利哥，路一直', 'gorge', 8, { x: 176, cx: 200, cy: 144, z: 0.9 }],
  ['石头后面，站起来几个人', 'gorge', 6, { rob: 1, x: 200, cx: 220, cy: 164, z: 1.25 }],
  ['他们剥了他的衣服', 'gorge', 8, { rob: 2, down: 1, cx: 200, cy: 150, z: 1.05 }],
  ['他趴在路边，动不了', 'gorge', 7, { rob: 3, cx: 206, cy: 226, z: 2.3 }],
  ['后来有了脚步声', 'feet', 7, { u: 0.45, cx: 200, cy: 150, z: 1 }],
  ['那双脚停了一下', 'feet', 9, { u: 1, cx: 214, cy: 156, z: 1.06 }],
  ['影子慢慢挪了位置', 'gorge', 9, { fly: 1, lev: 1, cx: 214, cy: 178, z: 1.35 }],
  ['两个人都没有停下', 'gorge', 7, { cx: 200, cy: 142, z: 0.8 }],
  ['第三次来的，是驴蹄', 'dusk', 7, { near: 0.5, cx: 70, cy: 164, z: 1.25 }],
  ['那人勉强睁开眼睛', 'dusk', 6, { cx: 222, cy: 238, z: 2.9 }],
  ['蹄声停住了，没有往路的', 'dusk', 6, { near: 1, cx: 166, cy: 166, z: 1.25 }],
  ['他跪到地上，把油和酒', 'dusk', 8, { kneel: 1, pour: 1, cx: 202, cy: 200, z: 2.2 }],
  ['他解下自己的头巾', 'dusk', 8, { pour: 0, bind: 1, cx: 212, cy: 204, z: 2.7 }],
  ['他把那人扶上自己的驴', 'ride', 8, { u: 0.6, cx: 200, cy: 172, z: 1.75 }],
  ['太阳落下去了。路两边', 'ride', 7, { u: 1, cx: 214, cy: 146, z: 0.92 }],
  ['前面亮着一盏灯，是一家客店', 'night', 7, { x: 130, cx: 200, cy: 156, z: 1.2 }],
  ['守了他一夜', 'bed', 8, { u: 1, cx: 258, cy: 178, z: 1.42 }],
  ['第二天早上，他数出两个银币', 'morn', 7, { pay: 1, cx: 196, cy: 190, z: 2.6 }],
  ['请你照顾他，」他说', 'morn', 6, { cx: 214, cy: 168, z: 1.6 }],
  ['店主看看床上的人', 'morn', 7, { go: 1, cx: 170, cy: 154, z: 1.1 }],
  ['床上的人醒过来', 'wake', 8, { u: 1, cx: 186, cy: 182, z: 2.2 }],
  ['故事讲完了。耶稣问律法专家', 'syn', 6, { ask: 0, read: 0, stare: 0, cx: 190, cy: 150, z: 1.1 }],
  ['雅各和约翰站在旁边', 'syn', 6, { low: 1, cx: 316, cy: 160, z: 2.1 }],
  ['律法专家不肯说出', 'syn', 6, { ask: 0.3, cx: 126, cy: 154, z: 2.3 }],
  ['「你去，」耶稣说', 'syn', 6, { ask: 0, cx: 176, cy: 152, z: 1.45 }],
  ['他来的时候，问的是谁', 'back', 8, { u: 1, cx: 210, cy: 158, z: 1.3 }],
  ['他们往前走，进了一个村子', 'beth', 7, { cx: 80, cy: 152, z: 1.15 }],
  ['来了客人，什么都要现做', 'beth', 8, { m: 318, open: 0, cook: 1, cx: 316, cy: 172, z: 1.9 }],
  ['她喊马利亚来搭把手', 'beth', 5, { talk: 0.3, cx: 270, cy: 164, z: 1.5 }],
  ['她探出头去看', 'beth', 7, { m: 268, cx: 160, cy: 168, z: 1.55 }],
  ['马大回到灶前，把盘子', 'beth', 6, { m: 318, slam: 1, talk: 0, cx: 306, cy: 186, z: 2.4 }],
  ['她两手都是面，走到耶稣跟前', 'beth', 7, { m: 214, slam: 0, talk: 1, cx: 166, cy: 164, z: 1.7 }],
  ['「马大，马大，」主回答她', 'beth', 7, { talk: 0.5, cx: 160, cy: 160, z: 1.9 }],
  ['但需要的只有几样', 'beth', 7, { talk: 0, cx: 122, cy: 186, z: 2.2 }],
  ['马大没有说话。灶里的火', 'beth', 7, { soft: 1, cx: 214, cy: 186, z: 2.6 }],
  ['马利亚旁边，还空着一个位子', 'beth', 7, { cx: 170, cy: 150, z: 0.96 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const SCARF = '#f0c9a8', RAG = '#e8dcc2';
const MORE = {
  one: robe(FOLK.philip, '#c98a4a', '#a06c36', { gown: 1 }), two: robe(FOLK.brother2, '#5f8a94', '#48696f', { gown: 1 }),
  lawyer: robe(FOLK.pharisee, '#7a3f4f', '#5c2e3b', { sash: '#f0c46a', wrap: '#f3e6c8', band: '#7a3f4f', beard: '#4a3a30', edge: '#f4cf7d' }),
  // 路上的那个人：出门的样子、被剥了衣服、缠上布以后
  victim: robe(FOLK.isaac, '#7f9f8a', '#61806c', { sash: '#e0b060', beard: '#2f2019' }), stripped: { ...FOLK.isaac, top: null, gown: 0, cloth: RAG, shade: '#c4b894', sash: '#b5a582', beard: '#2f2019' }, bound: { ...FOLK.isaac, top: SCARF, gown: 0, cloth: RAG, shade: '#c4b894', sash: SCARF, beard: '#2f2019', edge: '#d9a982', wrap: SCARF, band: '#d9a982' },
  sambare: { ...FOLK.samaritan, wrap: undefined }, priest: robe(FOLK.zechariah, '#f4eedd', '#d3cbb5', { sash: '#4f6f9f', beard: '#8a8078', hair: '#8a8078' }), levite: robe(FOLK.eleazar, '#dfe3e6', '#b9c0c6', { sash: '#6f5a8f', turban: '#e9e2cf' }),
  robber: robe(FOLK.brother, '#4a3a44', '#362a32', { gown: 0, wrap: '#5f3a3a', band: '#2f2228' }), robber2: robe(FOLK.brother2, '#5a4a3a', '#43372b', { gown: 0, turban: '#6b3a34' }), keeper: robe(FOLK.nabal, '#8a7a4a', '#6b5e38', { sash: '#c9a26a', turban: '#e6d8b4', beard: '#8a8078' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil, rock, ridge, tree, bush, blaze } = S, { tone, mix, jesus, go } = X, { little, loaf, block } = X.A;
  const rim = (a) => ({ rim: 0.6 * a, rimC: LIGHT.rim }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, cross = { legs: 'cross', sit: 1, seat: 10 };

  const wolf = (x, y, k, now, f = 1) => put(x, y, k, () => { for (const u of [-16, -11, 11, 16]) limb([[u, -18], [u + 1, 0]], '#2c2a3c', 4); oval(0, -24, 22, 9, '#3a374c'); poly([[12, -30], [24, -40], [36, -33], [30, -24], [14, -20]], '#3a374c'); poly([[34, -36], [46, -31], [35, -27]], '#2c2a3c'); poly([[24, -38], [25, -48], [31, -38]], '#2c2a3c'); limb([[-20, -26], [-34, -14 + Math.sin(now * 2 + x) * 2]], '#3a374c', 6); oval(34, -34, 1.5, 1.2, '#f0c46a'); }, 0, f);
  /** 路上的老榜样：耶路撒冷下耶利哥的山路，往右边一路低下去 */
  const gorge = (v, now, time) => {
    sky(time, v, now, { sun: time === 'day' ? [250, 14, 17] : [320, 132, 21], hills: null });
    lens(v, 0.22, () => { box(-1600, 176, 3600, 900, tone('#c2b08f', time)); poly([[190, 186], [1900, 182], [1900, 210], [190, 206]], tone('#8fb2b4', time)); ridge(178, 16, tone('#b39c94', time), 0.012, 3); });
    lens(v, 0.5, () => { const a = tone('#c29a6e', time), b = tone('#a37a52', time); poly([[-1600, -60], [-120, -20], [-40, 40], [20, 62], [74, 128], [128, 158], [190, 214], [-1600, 420]], a); poly([[-120, -20], [-40, 40], [20, 62], [74, 128], [128, 158], [190, 214], [40, 214], [-30, 120], [-90, 80]], b); poly([[300, 214], [330, 150], [372, 122], [410, 66], [470, 40], [560, -10], [1900, -60], [1900, 420], [300, 420]], a); poly([[300, 214], [330, 150], [372, 122], [410, 66], [430, 130], [400, 160], [390, 214]], b); for (let r = 0; r < 6; r++) { limb([[-400, 20 + r * 30], [-90 + r * 18, 60 + r * 26]], 'rgba(100,62,40,.24)', 2.4); limb([[440 - r * 8, 80 + r * 24], [820, 30 + r * 30]], 'rgba(100,62,40,.24)', 2.4); } });
    lens(v, 1, () => { const e = (x) => 222 + (x - 200) * 0.012; poly([[-1600, e(-1600) - 2], [1900, e(1900) - 2], [1900, 1300], [-1600, 1300]], tone('#cda577', time)); poly([[-1600, 226], [1900, 236], [1900, 1300], [-1600, 1300]], tone('#e0c193', time)); limb([[-1600, 226], [1900, 236]], tone('#a87c52', time), 2.4); for (let n = 0; n < 70; n++) oval(-760 + RN[n] * 1900, 240 + RN[n + 60] * 64, 3 + RN[n + 90] * 10, 1.6 + RN[n + 90] * 1.8, tone(n % 2 ? '#bd9262' : '#ecd6ac', time)); for (const [x, k] of [[-110, 2.1], [420, 2.3], [560, 1.6], [-280, 1.8]]) rock(x, 238, k, tone('#b48a62', time), tone('#8f6a49', time)); });
  };
  const flies = (x, y, now, a) => { for (let n = 0; n < 5; n++) { const t = now * (3 + n * 0.4) + n * 2; oval(x + Math.cos(t) * (10 + n * 4), y + Math.sin(t * 1.4) * (5 + n), 1.2, 1, `rgba(40,30,34,${a})`); } };
  /** 趴在路边的那个人：头在左 */
  const fallen = (x, y, now, who = 'stripped', o = {}) => X.lying(who, x, y - 8, { face: -1, h1: [12, -104], h2: [17, -72], breath: Math.sin(now * 1.1) * 0.8, ...o });
  /** 驮着人的驴，和旁边用肩膀顶着他的人；(x, y) 是驴脚下 */
  const riding = (x, y, now, step, o = {}) => { S.donkey(x, y, 1.5, now, { go: step ? 1 : 0 }); person('bound', x - 8, y - 32, { sit: 1, seat: 30, lean: 0.4 + Math.sin(now * 2.4) * 0.03, nod: 0.45, h1: [30, -38], h2: [26, -36], ...o }); limb([[x + 50, y - 70], [x + 8, y - 40]], '#6b4a32', 1.8); person('sambare', x - 42, y + 5, { step: step ? now * 4.6 : null, lean: 0.16, h1: [33, -80], h2: [30, -66], ...o }); };
  const bandage = (x, y, w, r, n = 3) => { for (let q = 0; q < n; q++) limb([[x + q * 5 - 3, y - w], [x + q * 5, y + w]], q % 2 ? '#d9a982' : SCARF, r); };

  const syn = ({ now, p }) => {
    const v = cam(p, now); X.synagogue(v, now, { seated: 8 }); lens(v, 1, () => {
      const st = p.up > 0.5, q = Math.sin(now * 2.4); jesus(236, 250, now, { bright: 1.05, lean: -0.06, to: [334, 188], grip: p.read });
      person('james', 292, 248, { face: -1, nod: 0.5 * p.low, breath: br(now), ...rim(0.4) }); person('john', 324, 254, { face: p.low > 0.5 ? 1 : -1, nod: 0.5 * p.low, breath: br(now, 2), h1: p.low > 0.5 ? [9, -62] : undefined, ...rim(0.3) }); person('peter', 376, 250, { face: -1, breath: br(now, 3) });
      person('scribe', 30, 252, { breath: br(now, 4), h1: p.stare > 0.5 ? [30, -62] : undefined, nod: p.stare * 0.05 }); if (!st) { box(98, 224, 44, 18, '#a89484', 2); person('lawyer', 118, 246, { sit: 1, seat: 22 }); } else person('lawyer', 122, 254, { breath: br(now, 1), nod: p.say > 0.4 ? -0.16 : p.stare > 0.4 && p.ask < 0.4 ? 0.24 : 0.02, h1: p.say > 0.4 ? [12, -66] : p.ask > 0.6 ? [30, -68 + q * 4] : p.ask > 0.2 ? [15, -52] : [13, -44], h2: p.say > 0.4 ? [15, -63] : p.ask > 0.6 ? [18, -46] : [16, -42], ...rim(0.5) });
    });
  };

  const gorgeScene = ({ s, now, p, B }) => {
    const v = cam(p, now); gorge(v, now, 'day'); lens(v, 1, () => {
      const r = p.rob, up = ramp(r, 0, 0.8), run = ramp(r, 1.35, 2), dn = p.down > 0.5; const hide = (x, k, w, i) => { if (r >= 2.02 || run > 0.97) return; person(w, lerp(x, x + (i % 2 ? -280 : 300), run), lerp(250, 238, up), { face: run > 0.05 ? (i % 2 ? -1 : 1) : i % 2 ? 1 : -1, step: run > 0.05 ? now * 9 + i : null, lean: run > 0.05 ? 0.25 : 0.1, h1: run > 0.05 ? [22, -50] : [26, -88 + Math.sin(now * 4 + i) * 3] }); if (run < 0.05) limb([[x + (i % 2 ? 26 : -26), 150 + Math.sin(now * 4 + i) * 3], [x + (i % 2 ? 38 : -40), 116]], '#6b4530', 5); };
      if (up > 0.02) { g.save(); g.beginPath(); g.rect(-900, -200, 2400, 436); g.clip(); if (run < 0.05) for (const [x, w, i] of [[92, 'robber', 1], [318, 'robber2', 0], [356, 'robber', 2]]) hide(x, up, w, i); g.restore(); if (run >= 0.05) for (const [x, w, i] of [[92, 'robber', 1], [318, 'robber2', 0], [356, 'robber', 2]]) hide(x, up, w, i); }
      for (const [x, k] of [[92, 2], [334, 2.4]]) rock(x, 246, k, '#b48a62', '#8f6a49');
      if (!dn) { const st = going(p, B, 'x', now, 5); person('victim', p.x, 260, { step: st, lean: r > 0.4 ? -0.14 : 0.02, h1: r > 0.4 ? [18, -78] : [20, -56], h2: r > 0.4 ? [14, -74] : undefined }); if (r < 0.4) S.staff(p.x + 20, 262, 66); oval(p.x - 13, 212, 9, 11, '#8a5a3a'); }
      else { fallen(206, 272, now); if (r < 3 && run < 0.9) {} S.staff(290, 268, 0); limb([[268, 272], [318, 262]], '#8a5a34', 3); oval(142, 276, 9, 6, '#8a5a3a'); limb([[136, 274], [150, 282]], '#6b4028', 2); if (r > 2.4) { flies(166, 256, now, 0.8); } for (let n = 0; n < 3; n++) { const u = wrap(now * 0.2 + n / 3); limb(Array.from({ length: 13 }, (_, i) => [90 + n * 76 + i * 4, 204 - n * 5 - u * 10 + Math.sin(i * 0.8 + now * 3 + n) * 1.6]), `rgba(255,246,220,${0.34 * Math.sin(3.14 * u)})`, 1.8); } }
      // 利未人：走到跟前，看了看，绕到路的那一边
      if (p.lev > 0.01) { const L = B.at.startsWith('影子') ? Math.min(p.lev, s / 8) : p.lev, a = ramp(L, 0, 0.42), b = ramp(L, 0.56, 1), stand = L > 0.42 && L < 0.56; if (b < 0.995) { const x = b > 0 ? lerp(148, 500, b) : lerp(-60, 148, a), y = lerp(260, 238, ramp(b, 0, 0.3)); person('levite', x, y, { k: lerp(1, 0.93, ramp(b, 0, 0.3)), step: stand ? null : now * (b > 0 ? 6.6 : 4.6), lean: stand ? 0.2 : 0.03, nod: stand ? 0.4 : b > 0 ? -0.05 : 0.08, h1: stand ? [15, -56] : undefined }); } }
    });
  };

  return named(START, {
    syn, gorge: gorgeScene,
    pairs({ now, p }) {
      const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 0.86, () => { for (let n = 0; n < 24; n++) { const x = -330 + (n % 8) * 66 + Math.floor(n / 8) * 22, y = 226 + Math.floor(n / 8) * 9; for (const d of [0, 11]) little(x + d, y, 0.95, tone(['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#7f8f5a'][(n + d) % 6], 'dawn'), { wrap: (n + d) % 3 ? tone('#e6dcc4', 'dawn') : null, skin: '#94603d' }); } });
      lens(v, 1, () => { jesus(336, HILL.y(336) + 5, now, { bright: 1.1, lean: -0.08 }); for (const [w, x, f] of [['one', 238, 1], ['two', 268, 1], ['bearer1', 148, 1], ['hired2', 176, 1], ['man2', 54, 1]]) person(w, x, HILL.y(x) + 12, { breath: br(now, x), ...rim(0.6) }); person('peter', 390, HILL.y(390) + 8, { face: -1 }); person('andrew', 420, HILL.y(420) + 12, { face: -1 }); person('man', 84, HILL.y(84) + 12, { breath: br(now, 5) }); });
    },
    reap({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 122, 22], hills: ['#9a7a72', '#a8824c'] }); lens(v, 0.6, () => { ridge(206, 26, '#c99a3e', 0.008, 2); for (let n = 0; n < 90; n++) { const x = -500 + n * 16, y = 196 + RN[n] * 14; limb([[x, y], [x + Math.sin(now + n) * 1.5, y - 10]], '#e0b654', 1.8); } }); lens(v, 0.85, () => { flat(216, '#c4923a'); S.wheat(-900, 1300, 236, 46, now); }); lens(v, 1, () => { flat(246, '#a8743a'); const q = Math.sin(now * 2.6); S.wheat(-700, p.x + 24, 262, 48, now, p.x + 24); S.wheat(p.x + 34, 1200, 262, 52, now); person('farmer', p.x, 270, { lean: 0.72, nod: 0.1, h1: [44 + q * 5, -30], h2: [34, -34] }); g.beginPath(); g.arc(p.x + 52 + q * 5, 236, 11, 3.6, 6.6); g.strokeStyle = '#d5d9dc'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); for (const x of [40, 84, 128]) { limb([[x - 8, 272], [x, 252], [x + 9, 272]], '#e0b654', 7); limb([[x - 6, 261], [x + 6, 261]], '#8a6030', 3); } });
    },
    wolves({ now, p }) {
      const v = cam(p, now), o = lerp(-50, 34, p.u); sky('night', v, now, { sun: [310, 26, 14], hills: ['#2c3260', '#262b56'] }); lens(v, 1, () => { flat(226, '#3d4560'); box(-1600, 240, 3600, 22, '#565e7a'); for (let n = 0; n < 30; n++) limb([[-300 + n * 36, 236], [-298 + n * 36, 226 - RN[n] * 5]], '#59627c', 1.8); wolf(20, 232, 1.05, now, 1); wolf(76, 226, 0.85, now, 1); wolf(352, 230, 1.1, now, -1); wolf(404, 226, 0.9, now, -1); wolf(-34, 270, 1.3, now, 1); for (const [x, y] of [[150, 256], [196, 260]]) { S.sheep(x + o, y + Math.abs(Math.sin(now * 5 + x)) * -2, 0.95, now, '#f7f0e2'); } });
    },
    light({ now, p }) {
      const v = cam(p, now), o = lerp(-60, 30, p.u); X.road(v, now, { time: 'day', wheat: 1 }); lens(v, 1, () => { person('elder', 316, 246, { face: -1, h1: [30, -84 + Math.sin(now * 4) * 5], breath: br(now) }); [['one', 160], ['two', 122]].forEach(([w, x], i) => person(w, x + o, 258, { step: now * 5.4 + i * 2, lean: 0.07, h1: [20 + Math.sin(now * 5.4 + i * 2) * -8, -44], h2: [-10 + Math.sin(now * 5.4 + i * 2) * 8, -44] })); }); X.wheatFront(now, 300);
    },
    knock({ now, p, B }) {
      const v = cam(p, now), o = ramp(p.open, 0.45, 0.95); X.town(v, now, { time: 'night', open: o, lit: 0.25 + 0.75 * o }); lens(v, 1, () => { if (o > 0.15) { g.save(); g.beginPath(); g.rect(207 + 58 * (1 - o), 118, 58 * o + 2, 122); g.clip(); person('woman2', 240, 238, { face: -1, h1: [16, -66], breath: br(now) }); g.restore(); } const st = going(p, B, 'x', now, 5); person('one', p.x, 256, { step: st, h1: o < 0.3 && !st ? [34, -72] : [18, -58], ...(o > 0.3 ? { rim: 0.6, rimC: '255,206,134' } : {}) }); person('two', p.x - 34, 260, { step: st && st + 2, ...(o > 0.3 ? { rim: 0.4, rimC: '255,206,134' } : {}) }); });
    },
    meal({ now, p }) {
      const v = cam(p, now); X.house(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => { const e = Math.max(0, Math.sin(now * 2)); person('one', 132, 252, { ...cross, h1: [26, -30 - e * 14], h2: [22, -26] }); loaf(158, 224 - e * 14, 0.6); person('two', 92, 254, { ...cross, h1: [26, -26], nod: 0.12 }); X.A.matt(208, 262, 1.4); poly([[178, 246], [214, 246], [206, 258], [186, 258]], '#8a5236'); for (let n = 0; n < 9; n++) oval(183 + n * 3.4, 246 - (n % 2) * 2.4, 3, 2.6, n % 2 ? '#a5642f' : '#7a4a2a'); for (const [x, y] of [[228, 258], [246, 257], [237, 252]]) loaf(x, y, 0.85); person('woman2', lerp(340, 284, p.u), 258, p.u < 0.97 ? { face: -1, step: now * 5, h1: [28, -46], h2: [24, -44] } : { ...cross, face: -1, h1: [26, -24], h2: [22, -20] }); person('child', 322, 256, { ...cross, k: 0.72, face: -1, breath: br(now) }); oil(206, 240, 0.01, now, 0); });
    },
    heal({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.4, 0.8); X.town(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { X.A.matt(256, 262, 1.1); if (u < 0.5) person('paralytic', 246, 258, { ...cross, face: -1, h1: [30, -26], nod: 0.1 }); else person('paralytic', 246, 260, { face: -1, h1: [30, -62], h2: [14, -84], nod: -0.1, breath: br(now) }); person('one', 190, 256, { lean: lerp(0.45, 0.04, u), h1: [lerp(40, 34, u), lerp(-38, -62, u)], nod: 0.1 }); person('two', 150, 252, { breath: br(now) }); person('woman', 306, 254, { face: -1, h1: u > 0.5 ? [12, -76] : [14, -46], h2: u > 0.5 ? [6, -77] : undefined }); person('child', 334, 258, { k: 0.68, face: -1 }); });
    },
    /** 一条街，门全关着 */
    shut({ now, p }) {
      const v = cam(p, now), u = p.u, wipe = ramp(u, 0.5, 0.7) * (0.5 + 0.5 * Math.sin(now * 4.4)); sky('dusk', v, now, { sun: null }); lens(v, 0.9, () => { box(-1600, 86, 3600, 150, '#a88a78'); for (let n = -6; n < 14; n++) { const x = n * 92 - 10, h = 60 + RN[n + 20] * 44; box(x, 150 - h, 88, 90 + h, ['#b99a80', '#a88a78', '#c2a588'][(n + 60) % 3]); box(x - 3, 146 - h, 94, 9, '#8f7264', 1); box(x + 24, 158, 40, 76, '#5f4334', 2); box(x + 28, 162, 32, 72, '#7d5a42'); limb([[x + 44, 164], [x + 44, 232]], '#5f4334', 2); limb([[x + 28, 196], [x + 60, 196]], '#4a342a', 4); box(x + 34, 116 - h * 0.2, 18, 18, '#4a3840', 1); } }); lens(v, 1, () => { flat(236, '#b08c70'); for (let n = 0; n < 30; n++) oval(-500 + n * 48, 250 + (n % 4) * 11, 9, 2.4, 'rgba(110,74,60,.25)'); const x = lerp(60, 170, ramp(u, 0, 0.45)), wk = u > 0.02 && u < 0.45 ? now * 5 : null; person('two', x, 262, { step: wk, lean: u > 0.5 ? 0.62 : 0, nod: 0.1, h1: u > 0.5 ? [22 + wipe * 8, -26] : undefined, h2: u > 0.5 ? [26 + wipe * 8, -30] : undefined }); person('one', x + 54, 266, { step: wk && wk + 2, h1: u > 0.5 ? [24, -72 + Math.sin(now * 3) * 4] : undefined }); if (u > 0.5) for (let n = 0; n < 12; n++) { const k = wrap(now * 0.6 + n * 0.09); oval(x + 14 + (RN[n] - 0.3) * 40 * k, 266 - k * 14, 2 + k * 7, 1.6 + k * 3, `rgba(240,216,176,${0.55 * (1 - k)})`); } });
    },
    /** 从山坡上望下去，湖边三个镇 */
    lakes({ now, p }) {
      const v = cam(p, now), f = p.fall; X.hillside(v, now, { time: 'dusk', crowd: 0 }); lens(v, 0.6, () => { for (const [x0, n0, y] of [[-150, 5, 214], [40, 7, 208], [230, 4, 206]]) { const cap = x0 === 40; const dy = cap ? -34 * Math.sin(Math.PI * cl(f * 1.3)) + 16 * ramp(f, 0.6, 1) : 0; if (cap && f > 0.02) glow(x0 + 70, y + dy - 14, 90, 0.5 * Math.sin(Math.PI * cl(f * 1.3))); g.save(); g.beginPath(); g.rect(-900, -300, 2400, 300 + y + 3); g.clip(); for (let n = 0; n < n0; n++) block(x0 + n * 21, y + dy, 18, 14 + RN[n + x0 + 200] * 16, { time: 'dusk', seed: n, dome: n % 3 === 1, lit: cap ? 1 - f * 0.9 : 0.6 }); g.restore(); if (cap && f > 0.4) for (let n = 0; n < 6; n++) oval(x0 + n * 28, y + 3, 26, 5, `rgba(60,40,70,${0.5 * f})`); } });
      lens(v, 1, () => { jesus(330, HILL.y(330) + 5, now, { lean: -0.12 }); [['peter', 284, 1], ['andrew', 256, 1], ['john', 378, -1]].forEach(([w, x], i) => person(w, x, HILL.y(x) + 9, { face: -1, breath: br(now, i), nod: 0.12 })); });
    },
    home({ now, p }) {
      const v = cam(p, now), o = lerp(-150, 0, p.u), st = p.u < 0.97 ? now * 8 : null; X.road(v, now, { time: 'day' }); lens(v, 1, () => { jesus(312, 252, now, { bright: 1.15, lean: -0.1 }); person('peter', 364, 248, { face: -1, breath: br(now) }); [['one', 238, 260], ['two', 204, 252], ['bearer1', 162, 260], ['hired2', 130, 250], ['man2', 88, 260], ['man', 56, 252], ['bearer3', 14, 260], ['deaf', -18, 252]].forEach(([w, x, y], i) => person(w, x + o * (1 + i * 0.12), y, { step: st && st + i * 1.4, lean: st ? 0.16 : 0.02, h1: [i % 2 ? 18 : 26, -106 + Math.sin(now * 5 + i) * 6], h2: i % 3 ? undefined : [-14, -104], ...rim(i < 3 ? 0.5 : 0) })); S.dust(262, now, 0.2); });
    },
    bolt({ now, p }) {
      const v = cam(p, now), u = p.u, k = ramp(u, 0.15, 0.6), a = 1 - 0.75 * ramp(u, 0.75, 1); sky('night', v, now, { sun: null, hills: ['#2c3260', '#1f2450'], y: 214 }); const P = [[250, -140], [226, -70], [262, -44], [206, 34], [240, 54], [184, 128], [206, 142], [168, 206]]; lens(v, 0.4, () => { glow(210, 60, 240 * k, 0.5 * a * k); const m = k * (P.length - 1), Q = P.filter((_, i) => i <= m); if (m < P.length - 1 && Q.length) { const i = Math.floor(m), t = m - i; Q.push([lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]); } if (Q.length > 1) { limb(Q, `rgba(255,226,160,${0.4 * a})`, 11); limb(Q, `rgba(255,250,230,${a})`, 4); const e = Q.at(-1); glow(e[0], e[1], 50, 0.8 * a); } }); lens(v, 1, () => { flat(236, '#2a3152'); jesus(300, 256, now, { bright: 1.1 }); person('one', 108, 258, { nod: -0.2, h1: [15, -92], ...rim(0.3) }); person('two', 74, 262, { nod: -0.2 }); person('andrew', 250, 254, { face: -1, nod: -0.2, ...rim(0.6) }); });
    },
    /** 脚边的蛇和蝎子溜走了；抬头是满天的星，一颗一颗亮起来 */
    stars({ now, p }) {
      const v = cam(p, now), u = p.u; sky('night', v, now, { sun: null, hills: ['#2c3260', '#1f2450'], y: 220 }); lens(v, 0.4, () => { for (let n = 0; n < 72; n++) { const k = ramp(u, 0.2 + RN[n] * 0.6, 0.3 + RN[n] * 0.6); if (k < 0.02) continue; const x = 20 + (n % 12) * 32 + (RN[n + 30] - 0.5) * 22, y = -40 + Math.floor(n / 12) * 30 + (RN[n + 90] - 0.5) * 18; glow(x, y, RN[n + 150] > 0.25 ? 0 : 15, 0.7 * k, '255,240,200'); oval(x, y, 1.9 * k, 1.9 * k, '#fff4cf'); } }); lens(v, 1, () => { flat(238, '#2a3152'); [['bearer1', 84, 1], ['one', 142, 1], ['two', 176, 1], ['man2', 232, -1], ['hired2', 264, -1], ['man', 318, -1]].forEach(([w, x, f], i) => person(w, x, 258 + (i % 2) * 5, { face: f, nod: -0.34, breath: br(now, i), h1: i === 1 ? [24, -98] : undefined })); const e = ramp(u, 0, 0.5) * 120; limb(Array.from({ length: 14 }, (_, i) => [196 - e + i * 4, 274 + Math.sin(i * 0.9 + now * 6) * 3]), '#7f9a5a', 4); oval(194 - e, 274, 4, 2.8, '#7f9a5a'); put(300 + e, 278, 1, () => { oval(0, -4, 7, 3.6, '#a8683f'); for (const f of [-1, 1]) { limb([[3, -4], [11, -6 + f * 3]], '#a8683f', 2); for (const q of [-4, 0, 4]) limb([[q, -3], [q + f * 2, 1]], '#7d4a2a', 1.2); } g.beginPath(); g.moveTo(-6, -5); g.quadraticCurveTo(-18, -8, -11, -17); g.strokeStyle = '#a8683f'; g.lineWidth = 3; g.stroke(); }); });
    },
    joy({ now, p }) {
      const v = cam(p, now), u = p.u; X.hillside(v, now, { time: 'day', crowd: 24 }); lens(v, 1, () => { S.above(312, HILL.y(312) - 20, 0.8 * u, now); jesus(312, HILL.y(312) + 5, now, { h: 110, bright: 1 + 0.4 * u }); [['child', 216, 1, 0.7], ['boy', 246, 1, 0.76], ['girl', 372, -1, 0.72]].forEach(([w, x, f, k], i) => { const q = ramp(u, i * 0.08, 0.6 + i * 0.08), x1 = lerp(x - f * 120, x, q); person(w, x1, HILL.y(x1) + 12, { k, face: f, step: q < 0.98 ? now * 8 + i : null, h1: [26, -98 + Math.sin(now * 5 + i) * 6], h2: [-12, -96 - Math.sin(now * 5 + i) * 6], ...rim(0.8) }); }); person('scribe', 128, HILL.y(128) + 10, { nod: 0.36, h1: [22, -48], h2: [30, -48] }); put(156, HILL.y(156) - 40, 1, () => X.A.scroll(0, 0, 0.7, 1, 0.1)); person('two', 414, HILL.y(414) + 10, { face: -1, breath: br(now) }); });
    },
    /** 从前的先知和君王，站在远处的山头上往这边望 */
    kings({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6f5278', '#5a4468'], y: 196 }); lens(v, 0.55, () => { ridge(182, 26, '#4a3a60', 0.012, 2.2); fade(0.35 + 0.65 * p.u, () => { for (const [w, x, y, f] of [['davidking', 30, 172, 1], ['isaiah', 66, 176, 1], ['solomon', 106, 180, 1], ['elijah', 318, 172, -1], ['hezekiah', 356, 168, -1]]) { person(w, x, y, { k: 0.56, face: f, h1: [13, -101], nod: -0.05, breath: br(now, x) }); } }); }); lens(v, 1, () => { flat(228, '#6f5a5a'); jesus(204, 252, now, { bright: 1.05 }); [['peter', 152, 1], ['andrew', 118, 1], ['john', 256, -1], ['james', 290, -1]].forEach(([w, x, f], i) => person(w, x, 254 + (i % 2) * 6, { face: f, lean: 0.12, breath: br(now, i), nod: 0.06, ...rim(1) })); });
    },
    /** 贴着地面看：一双脚，一道白袍边。停一停，绕到那一边走远了 */
    feet({ s, now, p, B }) {
      const v = cam(p, now), u = B.p.u > 0.9 ? lerp(0.45, 1, cl(s / 8)) : p.u; sky('day', v, now, { sun: [120, 10, 20], hills: null }); lens(v, 0.4, () => { poly([[-900, -200], [-20, -160], [60, 60], [120, 150], [150, 196], [-900, 300]], '#b98f64'); poly([[300, 196], [340, 110], [400, 40], [480, -160], [1500, -200], [1500, 300], [300, 300]], '#c29a6e'); });
      lens(v, 1, () => { flat(192, '#e0c193'); limb([[-1600, 193], [1900, 193]], '#b48a5c', 3); for (let n = 0; n < 34; n++) { const d = RN[n + 7], y = 198 + d * d * 96; put(-300 + RN[n + 44] * 1000, y, 0.25 + d * d * 1.2, () => rock(0, 0, 1, '#c29c70', '#a07a52')); }
        const a = ramp(u, 0, 0.42), b = ramp(u, 0.62, 1), k = b > 0 ? lerp(1, 0.3, b) : lerp(0.86, 1, a), x = b > 0 ? lerp(216, 336, b) : lerp(-60, 216, a), y = b > 0 ? lerp(268, 203, b) : 268, mv = (a > 0 && a < 1) || (b > 0 && b < 1), ph = now * 4.6;
        put(x, y, k * 2.5, () => { const q = mv ? Math.sin(ph) : 0.35, l1 = mv ? Math.max(0, Math.cos(ph)) * 5 : 0, l2 = mv ? Math.max(0, -Math.cos(ph)) * 5 : 0; const foot = (fx, fy, c) => { limb([[fx - 2, -22 + fy], [fx, -5 + fy]], c, 8); poly([[fx - 6, -6 + fy], [fx + 4, -8 + fy], [fx + 17, -2 + fy], [fx + 17, 1 + fy], [fx - 6, 1 + fy]], c); limb([[fx - 7, 2 + fy], [fx + 18, 2 + fy]], '#6b4530', 3); limb([[fx - 5, -7 + fy], [fx + 8, -3 + fy]], '#8a5a3a', 2.4); limb([[fx + 2, 0 + fy], [fx + 5, -7 + fy]], '#8a5a3a', 2.4); }; oval(4, 4, 34, 3, 'rgba(90,54,40,.22)'); foot(-6 - q * 15, -l2, '#8f5c3c'); foot(4 + q * 15, -l1, '#ab7349'); const w = Math.sin(ph) * 3 * (mv ? 1 : 0); limb([[4, -176], [4, -190]], '#ab7349', 12); oval(5, -203, 15, 17, '#ab7349'); poly([[-14, -196], [-15, -212], [-4, -224], [12, -223], [21, -210], [2, -208], [-2, -186], [-19, -180]], '#e9e2cf'); limb([[-10, -166], [18, -166]], '#f7f1e2', 24); limb([[22, -164], [33, -132], [24, -104]], '#e3dac4', 13); oval(23, -99, 6, 6, '#ab7349'); poly([[-24, -170], [30, -170], [36 + w, -19], [-28 + w, -17]], '#f7f1e2'); poly([[-24, -170], [-8, -170], [-12 + w, -18], [-28 + w, -17]], '#d9d0b8'); for (const c of [6, 18]) limb([[c * 0.8, -150], [c + w, -22]], '#e3dac4', 1.8); limb([[-28 + w, -21], [36 + w, -23]], '#4f6f9f', 3); for (let n = 0; n < 4; n++) limb([[33 + w - n * 1.6, -20], [34 + w - n * 1.6, -11]], '#7f97b8', 1); });
        // 自己伸在地上的手
        const t = Math.sin(now * 1.6) * 1.4 - (u > 0.2 && u < 0.7 ? 8 : 0); limb([[-60, 312], [20, 296 + t * 0.4], [82, 276 + t]], '#a56d47', 25); for (let n = 0; n < 4; n++) limb([[84, 268 + n * 5 + t], [110 - Math.abs(n - 1) * 3, 262 + n * 7 + t]], '#b07850', 7); limb([[80, 266 + t], [92, 254 + t]], '#b07850', 7); oval(80, 274 + t, 14, 11, '#b07850');
      });
    },
    dusk({ now, p }) {
      const v = cam(p, now), n = p.near, kn = p.kneel > 0.5, dx = lerp(-150, 40, n); gorge(v, now, 'dusk'); lens(v, 1, () => {
        const mv = n < 0.97 && (n > 0.52 || n < 0.48 || p.kneel > 0); S.donkey(dx + 6, 258, 1.5, now, { go: mv ? 1 : 0, load: 1 }); const F = Math.sin(now * 9) * 1.6 * Math.max(0, Math.sin(now * 1.1)) * p.pour;
        if (kn) { const b = p.bind; person('stripped', 236, 272, { ...cross, face: -1, lean: -0.32 + F * 0.02, nod: 0.18, h1: b > 0.4 ? [32, -46] : [24, -24], h2: [-6, -6], breath: Math.sin(now * 2) }); if (b > 0.4) { bandage(214, 224, 6, 5, 3); }
          X.kneel(b > 0.3 ? 'sambare' : 'samaritan', 170, 270, { lean: 0.26, nod: 0.24, h1: b > 0.4 ? [39 + Math.sin(now * 3) * 3, -50 + Math.cos(now * 3) * 4] : p.pour > 0.2 ? [38, -68] : [32, -44], h2: b > 0.4 ? [36, -40] : [34, -38], ...rim(0) });
          if (p.pour > 0.25) { put(212, 200, 1, () => { oval(-2, -2, 9, 6, '#7a4a34', 0.5); limb([[4, 2], [9, 5]], '#7a4a34', 5); }); limb([[221, 205], [224, 214 + Math.sin(now * 8)], [226, 226]], '#a83a52', 2.4); } if (b > 0.4) { limb([[212 + Math.sin(now * 3) * 3, 220], [206, 236 + Math.cos(now * 2) * 3]], SCARF, 5); } jar(128, 276, 0.62, '#8f5a4a'); jar(146, 278, 0.5, '#d9a35c'); }
        else { fallen(226, 272, now, 'stripped', n > 0.45 && n < 0.7 ? { nod: -0.25 } : {}); person('samaritan', dx + 100, 262, { step: mv ? now * 4.6 : null, nod: n > 0.9 ? 0.36 : 0.04, lean: n > 0.9 ? 0.14 : 0.03, breath: br(now), h1: n > 0.9 ? [14, -62] : [14, -44] }); }
      });
    },
    ride({ now, p }) {
      const v = cam(p, now), nt = ramp(p.u, 0.62, 1), o = lerp(-60, 60, p.u); gorge(v, now, 'dusk'); if (nt > 0.01) X.dim(0.62 * nt, '16,18,56'); lens(v, 1, () => riding(206 + o * 0.7, 262, now, 1)); if (nt > 0.01) { X.dim(0.24 * nt, '16,18,56'); lens(v, 0.12, () => S.stars(nt, now)); }
    },
    night({ now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 20, 13], hills: ['#2c3260', '#262b56'] }); lens(v, 1, () => { flat(232, '#3d4366'); box(-1600, 242, 3600, 40, '#4c5276'); const x0 = 258; box(x0, 96, 230, 144, '#6a5f86'); for (let n = 0; n < 22; n++) box(x0 + 8 + RN[n] * 190, 108 + RN[n + 30] * 116, 24, 11, 'rgba(28,24,60,.2)', 2); box(x0 - 6, 88, 242, 13, '#857a9f', 2); box(x0 + 30, 150, 54, 90, '#ffcb7c'); box(x0 + 24, 144, 66, 8, '#4a3f63'); for (const x of [x0 + 118, x0 + 168]) { box(x, 130, 28, 30, '#ffcb7c', 1); limb([[x + 14, 130], [x + 14, 160]], '#4a3f63', 2.4); } glow(x0 + 57, 196, 150, 0.6); poly([[x0 + 30, 240], [x0 + 84, 240], [x0 + 70, 300], [x0 - 60, 300]], 'rgba(255,206,130,.25)'); limb([[x0 + 6, 118], [x0 - 14, 118]], '#4a3f63', 3); limb([[x0 - 12, 118], [x0 - 12, 126]], '#4a3f63', 2); oil(x0 - 13, 138, 1.1, now, 1); person('keeper', x0 + 58, 242, { face: -1, h1: [22, -58], breath: br(now) }); riding(p.x, 262, now, going(p, B, 'x', now, 4)); });
    },
    bed({ now, p }) {
      const v = cam(p, now); S.wash(['#2c2748', '#453a5c', '#5a4a66']); lens(v, 1, () => { box(-1600, 196, 3600, 46, '#3d3352'); box(60, 74, 46, 50, '#1a2350', 2); for (let n = 0; n < 5; n++) oval(66 + RN[n] * 34, 80 + RN[n + 9] * 36, 1, 1, '#f1ecd8'); limb([[83, 74], [83, 124]], '#5a4a66', 3); box(-1600, 240, 3600, 900, '#4a3d52'); limb([[-1600, 241], [1900, 241]], '#75658a', 2); X.couch(238, 250, 132, 'day', '#6f5a7f'); X.lying('bound', 238, 228, { flip: 1, h1: [6, -44], h2: [4, -40], breath: Math.sin(now * 1) * 1.2 }); box(196, 218, 68, 16, '#7f6a94', 6); const q = Math.sin(now * 0.8), dip = q > 0.2; person('sambare', 338, 256, { face: -1, sit: 1, seat: 22, lean: dip ? 0.34 : 0.12, nod: dip ? 0.16 : 0.24 + 0.1 * p.u, h1: dip ? [42, -36] : [24, -30], h2: [20, -28], rim: 0.6, rimC: '255,206,134' }); box(324, 236, 34, 7, '#7d5a3e', 1); for (const x of [328, 350]) box(x, 242, 5, 16, '#6b4a32'); X.basin(302, 262, 0.8, now); oil(140, 210, 1.2, now, 1); X.A.table(140, 236, 46); glow(150, 196, 150, 0.35); });
    },
    morn({ now, p, B }) {
      const v = cam(p, now), G = p.go; S.wash(['#c2a07e', '#d3b28c', '#dcc09a']); lens(v, 0.9, () => { const D = 44; g.save(); g.beginPath(); g.rect(D - 34, 116, 68, 130); g.clip(); box(D - 40, 100, 90, 150, '#f3cf9a'); glow(D, 150, 70, 0.6, '255,236,190'); box(D - 40, 214, 90, 60, '#cfa876'); g.restore(); box(D - 42, 108, 84, 9, '#8a5d3f', 2); for (const f of [-1, 1]) box(D + f * 38 - 4, 112, 8, 132, '#8a5d3f'); }); lens(v, 1, () => { box(-1600, 206, 1612, 34, '#b08a64'); box(82, 206, 1800, 34, '#b08a64'); box(-1600, 240, 3600, 900, '#a5805c'); limb([[-1600, 241], [1900, 241]], '#d2ab7c', 2); poly([[8, 242], [80, 242], [170, 300], [40, 300]], 'rgba(255,238,190,.3)'); X.couch(346, 250, 118, 'day', '#a5705a'); X.lying('bound', 344, 228, { flip: 1, breath: Math.sin(now) }); box(300, 218, 70, 16, '#d9b48c', 6);
        const gx = lerp(168, 44, G), st = going(p, B, 'go', now, 5) ?? (Math.abs(G - B.p.go) > 0.03 ? now * 5 : null); if (G > 0.3) S.donkey(gx - 44, 250, 1.35, now, { face: -1, go: st ? 1 : 0 }); person('sambare', gx, 256, { face: G > 0.05 ? -1 : 1, step: st, h1: G < 0.05 ? [lerp(16, 34, p.pay), -50] : [18, -54], h2: G < 0.05 ? [-8, -40] : undefined }); person('keeper', 232, 256, { face: G > 0.5 ? (Math.sin(now * 0.9) > 0 ? -1 : 1) : -1, h1: [30, -45], h2: [24, -44], nod: G < 0.1 ? 0.2 : 0, breath: br(now) }); if (p.pay > 0.4 && G < 0.05) for (const [x, y] of [[198, 206], [205, 208]]) { oval(x, y + 1, 5, 2.6, '#8f959c'); oval(x, y, 5, 2.4, '#e9edf0'); } });
    },
    wake({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.1, 0.8); S.wash(['#c2a07e', '#d3b28c', '#dcc09a']); lens(v, 1, () => { box(-1600, 206, 3600, 34, '#b08a64'); box(286, 84, 46, 56, '#8a5d3f', 2); box(291, 89, 36, 46, '#f7dfae'); poly([[291, 89], [327, 89], [230, 300], [110, 300]], 'rgba(255,240,196,.2)'); box(-1600, 240, 3600, 900, '#a5805c'); limb([[-1600, 241], [1900, 241]], '#d2ab7c', 2); X.couch(180, 250, 128, 'day', '#a5705a'); person('bound', 176, 252, { sit: 1, seat: 24, lean: lerp(-0.7, -0.06, u), nod: lerp(0, 0.12, u), h1: [lerp(24, 32, u), lerp(-30, -72, u)], h2: [lerp(20, 30, u), lerp(-26, -52, u)], breath: br(now) }); if (u > 0.5) { const sw = Math.sin(now * 1.6) * 2; for (let q = 0; q < 4; q++) limb([[191 + q * 4, 184 - q * 2.6], [195 + q * 4, 193 - q * 2.6]], q % 2 ? '#d9a982' : SCARF, 4.4); limb([[196, 192], [196 + sw, 204], [193 + sw * 1.6, 214]], SCARF, 3.6); } box(258, 232, 34, 6, '#8a5d3f', 1); for (const x of [262, 284]) box(x, 236, 4, 16, '#6b4a32'); X.cup(268, 232, 0.8, 0); loaf(282, 232, 0.6); });
    },
    /** 律法专家一个人回家，眼睛看着路的两边 */
    back({ now, p }) {
      const v = cam(p, now), x = lerp(80, 214, p.u); X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { person('blind', 318, 244, { ...cross, face: -1, nod: 0.2, h1: [26, -20] }); poly([[288, 242], [304, 242], [300, 249], [292, 249]], '#8a5a34'); person('lawyer', x, 262, { step: p.u < 0.97 ? now * 4 : null, nod: 0.16, lean: 0.05, h1: [14, -48] }); });
    },
    beth({ now, p, B }) {
      const v = cam(p, now), C = p.cook > 0.5, m = p.m, st = going(p, B, 'm', now, 6.5), t = p.talk, q = Math.sin(now * 5); X.bethany(v, now, { time: 'day', open: C ? 0.1 : 1, fire: lerp(0.5, 1, p.cook) }); lens(v, 1, () => {
        const J = 78, sit = C; X.A.matt(130, 260, 1.1); if (sit) { jesus(J, 254, now, { h: LIGHT.sit, bright: 1.05, lean: 0.1 }); person('peter', 26, 252, { ...cross, breath: br(now) }); person('john', -8, 256, { ...cross, breath: br(now, 2) }); person('james', -44, 252, { ...cross, breath: br(now, 3) }); person('marysis', 122, 258, { ...cross, face: -1, lean: 0.14, nod: -0.14, breath: br(now, 4), h1: [20, -22], h2: [16, -20], ...rim(1) }); poly([[150, 262], [156, 254], [188, 254], [194, 262]], '#c9566a'); limb([[153, 258], [191, 258]], '#f0c46a', 1.6); }
        else { jesus(-6, 252, now, { lean: 0.1 }); person('marysis', 118, 250, { face: -1, breath: br(now), ...rim(0.4) }); person('peter', -56, 250, { step: null }); }
        // 灶台前的桌子、锅
        X.A.table(296, 258, 74); if (C) { oval(280, 233, 14, 6, '#efe2c4'); loaf(306, 236, 0.8); for (let n = 0; n < 5; n++) oval(320 + (n % 3) * 5, 233 - Math.floor(n / 3) * 4, 3.4, 2.8, n % 2 ? '#7a9f4a' : '#c25b3a'); } put(368, 160, 1, () => { limb([[-24, -8], [24, -8]], '#3a2a30', 4); poly([[-21, -8], [21, -8], [16, 6], [-16, 6]], '#4a3a44'); for (let n = 0; n < 4; n++) { const u = wrap(now * 0.5 + n * 0.25); oval(-10 + n * 7 + Math.sin(now * 2 + n) * 3, -14 - u * 34, 4 + u * 7, 4 + u * 5, `rgba(255,248,236,${0.45 * (1 - u) * p.cook})`); } if (p.cook > 0.5) for (let n = 0; n < 3; n++) { const u = wrap(now * 0.8 + n / 3); oval(-20 + n * 20, -6 + u * 14, 2.6, 4, `rgba(236,214,170,${1 - u})`); } });
        if (p.slam > 0.3) for (let n = 0; n < 4; n++) oval(330, 232 - n * 4 - (n === 3 ? Math.max(0, Math.sin(now * 5)) * 16 : 0), 15, 3.6, n % 2 ? '#b8683c' : '#d9a35c');
        const hands = (f) => { if (C) for (const [a, b] of f) oval(a, b, 4.6, 4.4, '#fbf5e8'); }; const still = !st, y = 256;
        if (!C) person('martha', m, 254, { face: -1, h1: [32, -56], h2: [26, -50], breath: br(now), ...rim(0.5) });
        else if (still && m > 300) { const sl = p.slam > 0.3, a = sl ? [18, -40 - Math.max(0, q) * 16] : [-0, 0]; const h1 = sl ? a : [28, -34 + Math.abs(q) * 5], h2 = sl ? [12, -38 - Math.max(0, q) * 14] : [24, -32 + Math.abs(Math.cos(now * 5)) * 5]; person('martha', sl ? 306 : 318, 250, { face: sl ? 1 : -1, lean: sl ? 0.1 : 0.2, nod: 0.16, h1, h2 }); const X0 = sl ? 306 : 318, f = sl ? 1 : -1; hands([[X0 + f * h1[0], 250 + h1[1]]]); X.A.table(296, 258, 74); if (!sl) { oval(290, 233, 15, 6.4 + Math.abs(q) * 1.4, '#efe2c4'); } if (p.talk > 0.2) {} }
        else { const so = p.soft, h1 = still && t > 0.3 ? [24, -66 + Math.sin(now * 3) * 4] : so > 0.4 ? [18, -42] : [20, -50], h2 = still && t > 0.7 ? [-22, -72] : so > 0.4 ? [12, -40] : [16, -46]; person('martha', m, y, { face: -1, step: st, h1, h2, lean: m > 250 && still ? 0.2 : 0.04, nod: 0.05 + 0.2 * so, breath: br(now), ...rim(m < 230 ? 0.7 : 0) }); hands([[m - h1[0], y + h1[1]], [m - h2[0], y + h2[1]]].slice(0, h2[0] < 0 ? 1 : 2)); if (so > 0.3) for (let n = 0; n < 5; n++) { const u = wrap(now * 0.35 + n * 0.2); oval(m - 16 + n * 2, y - 38 + u * 34, 1.2, 1.2, `rgba(255,250,236,${(1 - u) * so})`); } }
      });
    },
    pray({ now, p }) {
      const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { X.olive(388, HILL.y(388) + 8, 1.2, now, 'dawn'); S.above(302, HILL.y(302) - 20, 0.35, now); jesus(302, HILL.y(302) + 5, now, { h: LIGHT.kneel, bright: 1.1 }); person('andrew', 168, HILL.y(168) + 12, { breath: br(now), h1: [12, -46], h2: [16, -44], nod: 0.06, ...rim(0.4) }); person('philipg', 90, HILL.y(90) + 12, { ...cross, breath: br(now, 2) }); person('john', 56, HILL.y(56) + 14, { ...cross, breath: br(now, 3) }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
