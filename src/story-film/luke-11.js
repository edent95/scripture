// 《路加福音》第 11 章，「讲成故事」的写法：一个不知道有没有人在听的门徒，学了几句祷告，听了半夜敲门的故事；后来在法利赛人的饭桌边，看见拿着钥匙却不开门的人。
// 耶稣只画光，鬼不画。布景在 gospel-stage.js，半夜的街和比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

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
/** 还在走就迈步；朝要去的那一边 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const C0 = { cx: 200, cy: 150, z: 1 };

const { START, BEATS: ROWS } = visits({
  pray: { ...C0, ask: 40, stand: 0, jk: 1, dark: 0, talk: 0, bow: 0 }, guest: { ...C0, u: 0 }, knock: { ...C0, k: 0, wake: 0, open: 0 }, sonny: { ...C0, u: 0 },
  square: { ...C0, voice: 0, mock: 0, n: 0, shout: 0, up: 0, talk: 0 }, split: { ...C0, u: 0 }, strong: { ...C0, u: 0 }, empty: { ...C0, u: 0 },
  jonah: { ...C0, u: 0 }, queen: { ...C0, u: 0 }, lamp: { ...C0, cover: 0, on: 0, eye: 0 },
  dine: { ...C0, x: 250, talk: 0, law: 0, gone: 0, look: 0 }, cup: { ...C0, u: 0 }, mint: { ...C0, u: 0 }, tombs: { ...C0, u: 0 }, load: { ...C0, u: 0 }, shutdoor: { ...C0, u: 0 }, out: { ...C0, x: 120, press: 0, many: 0 },
}, [
  ['耶稣在一个地方祷告', 'pray', 7, { cx: 210, cy: 146, z: 1.02 }],
  ['门徒们都看着他', 'pray', 7, { cx: 56, cy: 178, z: 2.3 }],
  ['耶稣停下来，有个门徒就走了过去', 'pray', 7, { stand: 1, ask: 196, jk: 0, cx: 222, cy: 156, z: 1.45 }],
  ['「父啊，愿你的名被尊为圣', 'pray', 7, { talk: 1, bow: 1, cx: 200, cy: 126, z: 1 }],
  ['这样就完了。一共没有几句', 'pray', 5, { talk: 0.2, cx: 188, cy: 150, z: 2.5 }],
  ['耶稣接着讲了一个故事', 'guest', 7, { cx: 180, cy: 152, z: 1.2 }],
  ['主人掀开饼篮子', 'guest', 6, { u: 1, cx: 276, cy: 190, z: 2.5 }],
  ['整条街都黑了', 'knock', 7, { k: 1, cx: 120, cy: 150, z: 1.05 }],
  ['「朋友，借给我三个饼', 'knock', 6, { cx: 150, cy: 162, z: 2 }],
  ['里面一家人挤在一张席子上', 'knock', 8, { k: 0, wake: 0.2, cx: 316, cy: 206, z: 1.75 }],
  ['外面静了一会儿', 'knock', 5, { k: 1, cx: 170, cy: 158, z: 2.5 }],
  ['一个孩子坐了起来', 'knock', 6, { wake: 1, cx: 300, cy: 180, z: 1.9 }],
  ['门闩响了一声，门开了', 'knock', 7, { k: 0, open: 1, cx: 200, cy: 160, z: 1.7 }],
  ['「你们求，就会给你们；', 'knock', 6, { cx: 190, cy: 148, z: 1 }],
  ['耶稣又说到家里的事', 'sonny', 7, { u: 1, cx: 200, cy: 166, z: 1.7 }],
  ['有一天，耶稣给一个哑巴赶鬼', 'square', 7, { cx: 200, cy: 152, z: 1.25 }],
  ['出来的是声音。他自己', 'square', 6, { voice: 1, cx: 192, cy: 142, z: 2.6 }],
  ['大家都很惊奇。可是人群里', 'square', 6, { mock: 1, cx: 336, cy: 152, z: 1.8 }],
  ['还有人说这不算，要他从天上', 'square', 6, { up: 1, cx: 214, cy: 148, z: 1.15 }],
  ['一座城，外面没有敌人', 'split', 8, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['「但我要是靠上帝的手指赶鬼', 'square', 6, { talk: 1, mock: 0.3, up: 0, cx: 246, cy: 150, z: 1.6 }],
  ['他又打了个比方。有个壮汉', 'strong', 7, { cx: 214, cy: 158, z: 1.35 }],
  ['「可是有一个比他更强的', 'strong', 8, { u: 1, cx: 190, cy: 154, z: 1.12 }],
  ['赶走了还没有完', 'empty', 7, { cx: 200, cy: 152, z: 1.15 }],
  ['出去的那个找不到歇脚的地方', 'empty', 7, { u: 1, cx: 130, cy: 158, z: 1.5 }],
  ['有个女人在人群里听着', 'square', 6, { n: 1, shout: 1, talk: 0, mock: 0, cx: 82, cy: 158, z: 1.9 }],
  ['人越聚越多，都伸着脖子', 'square', 6, { shout: 0, up: 1, n: 2, cx: 200, cy: 142, z: 0.92 }],
  ['约拿走进尼尼微的时候', 'jonah', 8, { u: 1, cx: 200, cy: 152, z: 1.15 }],
  ['南方的女王，从地极', 'queen', 8, { u: 1, cx: 200, cy: 150, z: 1.08 }],
  ['「看，比所罗门更大的就在这里！」', 'square', 7, { talk: 1, cx: 232, cy: 146, z: 1.4 }],
  ['天黑了，家家户户都在点灯', 'lamp', 7, { on: 1, cx: 196, cy: 154, z: 1.35 }],
  ['要是真的拿斗扣上呢', 'lamp', 6, { cover: 1, cx: 224, cy: 158, z: 1.5 }],
  ['「你的眼睛是身体的灯。」', 'lamp', 7, { cover: 0, eye: 1, cx: 172, cy: 146, z: 2.3 }],
  ['话还没有说完，有个法利赛人', 'dine', 7, { x: 30, cx: 120, cy: 150, z: 1.1 }, { x: -90 }],
  ['门口摆着一缸水', 'dine', 7, { x: 226, look: 1, cx: 200, cy: 158, z: 1.3 }],
  ['「你们法利赛人把杯子和盘子', 'dine', 6, { talk: 1, cx: 262, cy: 160, z: 1.7 }],
  ['主人手里正好拿着一只杯子', 'cup', 7, { cx: 200, cy: 144, z: 1.05 }],
  ['「造外面的，不也造了里面吗', 'cup', 6, { u: 1, cx: 206, cy: 140, z: 1.3 }],
  ['他们连园子里的薄荷也要数', 'mint', 8, { u: 1, cx: 210, cy: 158, z: 1.4 }],
  ['他又说，他们「像没有记号的坟墓', 'tombs', 7, { cx: 76, cy: 206, z: 1.5 }],
  ['桌边有个律法专家坐不住了', 'dine', 6, { law: 1, talk: 0, look: 0, cx: 338, cy: 152, z: 1.8 }],
  ['「你们律法专家也有祸了！」', 'load', 7, { u: 1, cx: 200, cy: 156, z: 1.35 }],
  ['他们给古时候的先知修坟', 'tombs', 7, { u: 1, cx: 318, cy: 142, z: 1.3 }],
  ['「你们拿走了知识的钥匙', 'shutdoor', 7, { cx: 200, cy: 154, z: 1.35 }],
  ['饭没有人再吃了', 'dine', 7, { x: -80, gone: 1, talk: 0, cx: 170, cy: 150, z: 1.05 }],
  ['文士和法利赛人一路追出来', 'out', 7, { x: 200, press: 1, cx: 190, cy: 154, z: 1.45 }],
  ['前面的路口黑压压的一片', 'out', 7, { press: 0.5, x: 280, many: 1, cx: 262, cy: 140, z: 0.92 }],
]);
export const BEATS = ROWS;

const MORE = {
  asker: robe(FOLK.isaac, '#5f8f7f', '#466f62', { sash: '#e9dcc0', hair: '#3a241c' }), hosty: robe(FOLK.brother, '#b8864a', '#916634', { sash: '#5a7a8a' }), trav: robe(FOLK.man2, '#8a7a6a', '#695b4e', {}),
  sleeper: robe(FOLK.peter, '#c9b48a', '#a6916a', { hair: '#3a2a22', beard: '#3a2a22', sash: '#8a5a4a' }), sleepw: robe(FOLK.woman, '#7f6a8a', '#61506a', { wrap: undefined, hair: '#2a1a18' }), kid1: robe(FOLK.child, '#c9785a', '#a35c42'), kid2: robe(FOLK.child, '#7fa06a', '#617d4f'),
  mute: robe(FOLK.man, '#c08a5a', '#986a42', { sash: '#4f6f7f', beard: '#3a2a22' }), crier: robe(FOLK.woman, '#c9566a', '#a13f52', { wrap: '#f0c9a0', band: '#a13f52' }),
  phost: robe(FOLK.pharisee, '#4f5f8f', '#3b486f', { sash: '#f0b451' }), lawyer: robe(FOLK.elder, '#6f3f4f', '#54303c', { wrap: '#e9e0cc', band: '#6f3f4f', beard: '#8a8078' }),
  strongm: robe(FOLK.goliath, '#7a5a3f', '#5d432e', { armour: 1, gown: 0, crown: 0, turban: '#b8863f' }), stronger: robe(FOLK.david, '#e9dfc8', '#c4b898', { gown: 0, sash: '#c2413c', armour: 1, crown: 0 }),
  porter: robe(FOLK.man, '#9a8f7a', '#776d5a', { gown: 0 }), farm: robe(FOLK.woman2, '#8a9a5a', '#697640', { wrap: '#e6d8b4', band: '#697640' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil } = S, { tone, mix } = X;
  const rim = { rim: 0.6, rimC: LIGHT.rim };
  /** 剖开看的屋子：泥墙、木梁、地 y = 240。lit 0–1 */
  const room = (v, lit, { x0 = -1600, x1 = 2000, c = '#c9a27a' } = {}) => { const dm = (q) => mix(q, '#1c1838', lerp(0.72, 0.12, lit)); lens(v, 1, () => { box(x0, -700, x1 - x0, 942, dm(c)); box(x0, 200, x1 - x0, 42, dm('#a87c58')); box(x0, -40, x1 - x0, 44, dm('#7a5238')); for (let n = Math.ceil(x0 / 78); n < x1 / 78; n++) oval(n * 78 + 20, 8, 7, 7, dm('#6b452f')); for (let n = 0; n < 40; n++) { const x = -640 + RN[n] * 1700; if (x > x0 && x < x1 - 20) box(x, 26 + RN[n + 40] * 160, 18, 2.6, 'rgba(80,46,34,.16)', 1); } box(x0, 240, x1 - x0, 900, dm('#9a7350')); limb([[x0, 240], [x1, 240]], dm('#c9a070'), 2); }); return dm; };
  /** 盖着毯子躺在席子上的人，头在左 */
  const asleep = (who, x, y, k, c, now) => { put(x, y, k, () => { X.lying(who, 0, 0, {}); poly([[-26, 3], [-22, -11 - Math.sin(now * 1.2 + x) * 0.8], [30, -12], [58, -7], [62, 4]], c); }); };
  const tomb = (x, y, k) => put(x, y, k, () => { box(-46, -84, 92, 84, '#f4ede0', 2); poly([[-54, -84], [0, -118], [54, -84]], '#e6dcc8'); box(-54, -88, 108, 7, '#fffaf0', 1); g.beginPath(); g.moveTo(-15, 0); g.lineTo(-15, -40); g.arc(0, -40, 15, Math.PI, 0); g.lineTo(15, 0); g.closePath(); g.fillStyle = '#8f8478'; g.fill(); for (const u of [-34, 34]) A.pillar(u, 0, 78, 11, '#fbf5e8'); });

  return named(START, {
    pray({ now, p, B }) {
      const v = cam(p, now), nt = p.dark > 0.5, st = p.stand, w = going(p, B, 'ask', now, 5), t = Math.sin(now * 1.3); if (nt) X.garden(v, now, { moon: 1 }); else { sky('dusk', v, now, { sun: [330, 138, 20], hills: ['#8a5f78', '#6f4c66'] }); lens(v, 0.7, () => { flat(212, '#7f7a4c'); for (const [x, k] of [[-160, 0.9], [-40, 0.75], [120, 0.8], [440, 0.9]]) X.olive(x, 218, k, now, 'dusk'); }); }
      lens(v, 1, () => {
        if (!nt) { flat(238, '#8f8a52'); for (let n = 0; n < 40; n++) limb([[-500 + n * 32, 262], [-498 + n * 32 + t, 252 - RN[n] * 6]], '#6f7440', 2); X.olive(372, 250, 1.5, now, 'dusk'); }
        X.jesus(nt ? 250 : 288, 252, now, { h: nt ? LIGHT.sit : lerp(LIGHT.stand, LIGHT.kneel, p.jk), bright: 1 + 0.2 * p.talk }); if (p.talk > 0.5) S.above(240, 236, 0.5 * p.talk, now);
        for (const [q, x, y] of nt ? [['peter', 330, 250], ['john', 362, 256]] : [['peter', 2, 250], ['james', -42, 256], ['john', 82, 256]]) person(q, x, y, { face: nt ? -1 : 1, sit: 1, seat: 11, legs: 'cross', nod: 0.12 + (p.bow > 0.5 ? 0.25 : 0), h1: [18, -24] });
        if (nt) { for (const o of [-9, 0, 9]) limb([[128 + o, 258], [146 - o * 0.4, 253]], '#4a332c', 4); S.blaze(138, 256, 24, 30, now); }
        const s = 1 - st; person('asker', p.ask, 252, { sit: s, seat: 11, legs: s > 0.5 ? 'cross' : 'front', step: w && st > 0.4 ? w : null, nod: p.bow > 0.5 ? 0.45 : s > 0.5 ? (nt ? 0.12 : -0.05) : 0.05, h1: p.bow > 0.5 ? [16, -58] : s > 0.5 ? [16, -26 + t] : [24, -58], h2: p.bow > 0.5 ? [13, -56] : undefined, ...(nt || st > 0.3 ? rim : {}) });
      });
    },
    /** 半夜来了客人，饼篮子空了 */
    guest({ now, p }) {
      const v = cam(p, now), u = p.u; const dm = room(v, 0.62); lens(v, 1, () => { box(24, 104, 74, 138, dm('#5a3a28'), 3); box(32, 112, 58, 130, '#1a2148'); for (let n = 0; n < 6; n++) oval(38 + RN[n] * 46, 120 + RN[n + 9] * 60, 1, 1, '#e8ecff'); A.matt(150, 262, 1.2, 0, 'dusk'); oil(326, 150, 1.1, now, 1); box(300, 150, 52, 6, dm('#6b452f'), 1); glow(320, 150, 190, 0.3);
        person('trav', 142, 256, { sit: 1, seat: 12, legs: 'cross', nod: 0.35, lean: 0.12, h1: [18, -22] }); limb([[112, 258], [104, 176]], '#8a5a34', 3); person('hosty', 250, 252, { lean: 0.25 + 0.15 * u, nod: 0.3, h1: [38, lerp(-46, -56, u)], h2: [30, -36] });
        box(270, 214, 66, 30, dm('#7a5238'), 2); oval(303, 200, 27, 8, '#8a6236'); poly([[277, 200], [329, 200], [320, 217], [286, 217]], '#b98a4e'); oval(303, 200, 23, 5.6, '#4a3324'); for (let n = 0; n < 5; n++) limb([[282 + n * 10, 203], [286 + n * 8, 216]], '#8a6236', 1.6); if (u < 0.96) poly([[276, 200 - u * 16], [300, 192 - u * 30], [330 - u * 14, 200 - u * 24], [326 - u * 26, 208 - u * 12], [290, 206 - u * 12]], '#ecdcb8'); if (u > 0.5) for (let n = 0; n < 4; n++) oval(294 + n * 6, 200 + (n % 2), 1.3, 1, '#d9a866'); });
    },
    /** 左边是黑的街，右边是剖开的屋子，中间一扇门 */
    knock({ now, p }) {
      const v = cam(p, now), kn = p.k > 0.5 ? Math.max(0, Math.sin(now * 7)) * (Math.sin(now * 1.3) > -0.5 ? 1 : 0) : 0, op = p.open, wk = p.wake, t = Math.sin(now * 1.4); sky('night', v, now, { sun: [60, 26, 13], hills: null }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) A.block(-560 + n * 88, 226, 82, 70 + RN[n] * 40, { time: 'night', seed: n * 3, door: n % 2 }); });
      lens(v, 1, () => { box(-1600, 238, 3600, 900, '#343055'); for (let n = 0; n < 18; n++) oval(-300 + RN[n] * 500, 246 + RN[n + 20] * 40, 9, 2, '#2a2648'); }); const dm = room(v, 0.3 + 0.3 * op, { x0: 206, x1: 470 }); lens(v, 1, () => {
        box(462, 0, 1500, 242, '#4a4360'); box(196, -10, 1766, 14, '#5a4f6a'); box(196, 4, 14, 116, '#5a4f6a'); // 屋顶、门上的墙
        oil(408, 142, 0.8, now, 0.75); box(392, 142, 40, 5, dm('#6b452f'), 1); glow(400, 150, 150, 0.22 + 0.15 * op);
        if (op < 0.5) { box(198, 120, 12, 122, '#8a5f3c', 1); box(210, 176, 5, 20, '#4a3024', 1); } else { box(208, 120, 46 * op, 122, dm('#7a5238'), 1); poly([[208, 240], [208, 122], [90, 262], [60, 300], [208, 300]], 'rgba(255,206,130,.16)'); }
        poly([[256, 262], [462, 262], [470, 274], [246, 274]], dm('#b99a5e')); if (op < 0.4) asleep('sleeper', 304, 258, 0.92, dm('#8f4f45'), now); if (wk < 0.6) asleep('kid1', 366, 262, 0.62, dm('#5f7f8a'), now); else person('kid1', 352, 262, { k: 0.66, face: -1, sit: 1, seat: 9, legs: 'cross', h1: [14, -62 + t * 2] }); asleep('sleepw', 408, 260, 0.86, dm('#6f7f4f'), now); asleep('kid2', 372, 272, 0.55, dm('#b98a4a'), now);
        if (op > 0.4) { person('sleeper', 244, 254, { face: -1, nod: 0.1, h1: [22, -52], h2: [16, -46] }); for (let n = 0; n < 6; n++) A.loaf(216 + (n % 3) * 10, 206 - Math.floor(n / 3) * 7, 0.72); }
        person('hosty', 170, 254, { lean: 0.08, h1: op > 0.4 ? [28, -56] : [26 + kn * 6, -80], h2: op > 0.4 ? [22, -50] : [12, -46], nod: op > 0.4 ? 0.15 : 0 }); if (kn > 0.6) for (const a of [-0.7, 0, 0.7]) limb([[196 - Math.cos(a) * 9, 170 - Math.sin(a) * 9 - 10], [196 - Math.cos(a) * 16, 170 - Math.sin(a) * 16 - 10]], 'rgba(255,238,190,.85)', 1.8);
        if (wk > 0.5) { put(66, 262, 0.95, () => { for (const u of [-13, -8, 9, 14]) limb([[u, -14], [u, 0]], '#6b5348', 3); oval(0, -18, 18, 7.5, '#7d6254'); limb([[14, -22], [22, -34 - kn * 2]], '#7d6254', 7); oval(25, -36 - kn * 2, 7.4, 5.4, '#7d6254'); limb([[29, -35 - kn * 2], [35, -36 - kn * 4]], '#7d6254', 4); poly([[19, -39], [17, -48], [24, -42]], '#6b5348'); limb([[-17, -21], [-27, -32 + t * 3]], '#7d6254', 3); }); }
      });
    },
    /** 儿子要鱼，父亲给他鱼 */
    sonny({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.15, 0.7); X.lake(v, now, { time: 'day', boat: 0, nets: 0 }); lens(v, 1, () => { X.basket(262, 254, 1.05, { fish: 5 }); person('fatherb', 226, 254, { face: -1, lean: 0.24, nod: 0.25, h1: [lerp(24, 38, u), lerp(-44, -50, u)], h2: [16, -42] }); person('boy', 158, 256, { k: 0.76, h1: [32, -62], h2: [28, -58], nod: -0.1 }); X.fish(lerp(202, 188, u), lerp(212, 206, u), 1.05, 0.2); for (const [x, y] of [[120, 262], [136, 266]]) oval(x, y, 5, 3.6, '#f1e6cc'); });
    },
    square({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 1.6), up = p.up > 0.5; X.town(v, now, { time: 'day', crowd: 8 + p.n * 8 }); lens(v, 1, () => {
        for (const [w, x, y] of [['pharisee', 338, 250], ['scribe', 372, 254], ['scribe2', 404, 248]]) person(w, x, y, { face: -1, nod: up ? -0.3 : 0.05, lean: p.mock > 0.5 && x === 338 ? 0.16 : 0, h1: up && x !== 372 ? [26, -98] : p.mock > 0.5 ? (x === 338 ? [34, -78 + t * 2] : [15, -66]) : [14, -44] });
        X.jesus(256, 252, now, { bright: 1 + 0.2 * p.talk, lean: p.voice < 0.5 ? -0.3 : p.talk > 0.5 ? 0.12 : 0, to: [214, 172], grip: 1 - cl(p.voice * 1.4) });
        const vv = p.voice; person('mute', 192, 252, { nod: vv > 0.5 && !up && p.n < 1 ? -0.14 + 0.05 * Math.sin(now * 5) : 0.12, h1: vv > 0.5 && p.n < 1 ? [15, -68 + t] : [16, -46], h2: [10, -44], ...rim }); if (vv > 0.3 && p.mock < 0.5 && p.n < 1) for (let n = 0; n < 4; n++) { const u = wrap1(now * 0.5 + n / 4); oval(208 + u * 34, 156 - u * 16 + Math.sin(u * 8) * 3, 2.4 * (1 - u) + 0.8, 2.4 * (1 - u) + 0.8, `rgba(255,240,196,${0.9 * (1 - u)})`); }
        person('asker', 142, 256, { nod: up ? -0.05 : 0, h1: [12, -46] }); person('peter', 112, 250, {}); if (p.n > 0.4) { person('crier', 74, 254, { h1: p.shout > 0.5 ? [22, -96 + t * 3] : [14, -48], h2: p.shout > 0.5 ? [8, -66] : undefined, nod: p.shout > 0.5 ? -0.2 : up ? -0.3 : 0 }); person('woman2', 38, 258, { nod: up ? -0.3 : 0.05 }); person('man2', 4, 252, { nod: up ? -0.3 : 0, h1: up ? [24, -98] : undefined }); person('elder', -34, 256, { nod: up ? -0.28 : 0 }); }
      });
    },
    /** 自己人打自己人的城 */
    split({ now, p }) {
      const v = cam(p, now), u = p.u, f = ramp(u, 0.55, 1), sh = f > 0 && f < 1 ? Math.sin(now * 34) * 1.6 : 0; sky('fire', v, now, { sun: null, hills: ['#5a2f34', '#472630'] }); lens(v, 0.8, () => { for (let n = 0; n < 6; n++) A.block(76 + n * 42, 214, 38, 46 + RN[n] * 36, { time: 'dusk', seed: n * 7, lit: 0.8 }); S.blaze(120, 170, 24, 34 * u, now, u); S.blaze(276, 166, 22, 30 * u, now, u); });
      lens(v, 1, () => { flat(224, '#7a5548'); for (const f0 of [-1, 1]) { put(200 + f0 * 116 + sh, 238, 1, () => { box(-26, -128, 52, 128, '#b08a6c'); for (let n = 0; n < 3; n++) box(-28 + n * 20, -140, 14, 14, '#b08a6c'); for (let n = 0; n < 9; n++) box(-20 + RN[n + 3] * 28, -116 + n * 12, 14, 3, 'rgba(70,40,34,.25)'); }, f0 * 0.5 * f); for (let n = 0; n < 7; n++) box(200 + f0 * (150 + n * 32) - 16, 168, 33, 70, n % 2 ? '#a07a5e' : '#96715a'); }
        for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) for (const f0 of [-1, 1]) S.soldier(200 + f0 * (14 + n * 14 + r * 6 + Math.max(0, Math.sin(now * 5 + n)) * 5), 246 + r * 12, 1.65, f0 > 0 ? '#8c2f3a' : '#3f5f8f', '#8f5c3c'); for (let n = 0; n < 4; n++) { const q = Math.sin(now * 6 + n * 2); limb([[190 + n * 6, 224 + q * 6], [204 + n * 4, 214 - q * 6]], '#e8eef0', 2); } S.dust(266, now, 0.24); if (f > 0) for (let n = 0; n < 12; n++) box(60 + n * 24, 254 + RN[n] * 14, 13 * f, 8 * f, '#96715a', 1); });
    },
    /** 壮汉守着院子；更强的来了 */
    strong({ now, p }) {
      const v = cam(p, now), u = p.u, done = u > 0.55, k = ramp(u, 0, 0.5), h = ramp(u, 0.6, 0.95), t = Math.sin(now * 1.3); sky('dusk', v, now, { sun: null, hills: ['#7a5670', '#64465e'] }); lens(v, 1, () => { flat(234, '#a5805c'); box(110, 120, 1500, 116, '#c2a07a'); box(104, 112, 1500, 12, '#9a7a5c'); for (let n = 0; n < 22; n++) box(126 + RN[n] * 340, 132 + RN[n + 30] * 90, 22, 4, 'rgba(110,70,50,.17)');
        const gone = Math.floor(h * 4.2), pile = [() => S.jar(318, 252, 1.2), () => jar(348, 254, 0.95, '#d9a35c'), () => { box(370, 224, 48, 30, '#7a4a30', 3); box(370, 234, 48, 4, '#e0b060'); }, () => { poly([[300, 232], [318, 206], [342, 214], [350, 236]], '#a8483f'); }]; pile.forEach((f, i) => { if (i >= gone) f(); }); X.coins(330, 256, 9, 1.1, 60, 5);
        person('strongm', done ? 268 : 236, done ? 256 : 252, { k: done ? 1.05 : 1.24, face: -1, sit: done ? 1 : 0, seat: 11, legs: done ? 'cross' : 'front', nod: done ? 0.5 : -0.02, h1: done ? [18, -20] : [26, -66 + t], h2: done ? [12, -18] : undefined }); if (!done) limb([[204, 254], [204, 128]], '#5a3d2c', 4); if (!done) { poly([[200, 134], [204, 114], [208, 134]], '#d8dce2'); }
        const sx = lerp(-40, 168, k); if (u > 0.02) { person('stronger', sx, 254, { k: 1.18, step: k < 0.99 && k > 0.01 ? now * 5 : null, face: done ? -1 : 1, h1: done ? [34, -66] : [30, -84] }); if (done) { put(sx - 42, 176, 1, () => { oval(0, 0, 17, 20, '#a56a2a'); oval(0, 0, 12, 15, '#d9a24a'); }); } else limb([[sx + 35, 156], [sx + 60, 128]], '#e8eef0', 4); }
        if (h > 0.1) for (const [w, x, o] of [['widowp', 84, 0], ['boy', 44, 1], ['man2', 6, 2]]) fade(1, () => { person(w, lerp(x - 160, x, cl(h * 1.5)), 256, { k: w === 'boy' ? 0.74 : 1, step: h < 0.66 ? now * 5 : null, h1: [28, -56], h2: [24, -52] }); if (gone > o) (o === 1 ? () => A.loaf(x + 22, 212, 0.7) : () => jar(x + 26, 208, 0.7, o ? '#d9a35c' : '#c2713f'))(); }); });
    },
    /** 打扫干净、空着的屋子；灯灭了，门外一片黑 */
    empty({ now, p }) {
      const v = cam(p, now), u = p.u, lit = 1 - u * 0.85, sw = Math.sin(now * 9) * 3 * u; const dm = room(v, lit * 0.85); lens(v, 1, () => { box(26, 104, 80, 138, dm('#5a3a28'), 3); box(34, 112, 64, 130, mix('#8fb0c0', '#0b0a1c', u)); if (u > 0.05) { for (let n = 0; n < 8; n++) { const q = ramp(u, n * 0.08, n * 0.08 + 0.4); poly([[34, 240], [98, 240], [98 + q * (110 + n * 12), 300], [34 - q * 10, 300]], 'rgba(8,6,22,.10)'); } for (let n = 0; n < 9; n++) { const q = wrap1(now * 0.5 + RN[n]); limb([[70 + q * 190, 140 + n * 10 + Math.sin(q * 9) * 5], [92 + q * 190, 138 + n * 10 + Math.sin(q * 9 + 1) * 5]], `rgba(150,160,210,${0.5 * u * Math.sin(q * 3.14)})`, 2); } }
        poly([[34, 112], [58, 118 + sw], [58, 244 + sw], [34, 242]], dm('#8a5f3c')); box(200, 214, 90, 7, dm('#8a5f3c'), 1); for (const x of [206, 278]) box(x, 220, 6, 26, dm('#6b452f')); jar(226, 214, 0.6, dm('#c2713f')); jar(252, 214, 0.5, dm('#d9a35c')); X.couch(366, 250, 96, u > 0.5 ? 'night' : 'day', '#7f8f6a'); limb([[318, 248], [330, 150]], dm('#a8844c'), 3.4); for (let n = 0; n < 6; n++) limb([[317, 236], [306 + n * 5, 256]], dm('#d9b060'), 2); box(196, 138, 40, 5, dm('#6b452f'), 1); oil(214, 138, 0.9, now, 1 - ramp(u, 0.2, 0.5)); if (u > 0.4) for (let n = 0; n < 3; n++) { const q = wrap1(now * 0.35 + n / 3); oval(222 + Math.sin(q * 8) * 4, 122 - q * 34, 2 + q * 4, 3 + q * 4, `rgba(190,190,210,${0.35 * (1 - q)})`); } });
    },
    /** 约拿走进尼尼微，全城的人低下头 */
    jonah({ now, p }) {
      const v = cam(p, now), u = p.u, x = lerp(60, 190, ramp(u, 0, 0.55)), b = ramp(u, 0.5, 0.85); sky('noon', v, now, { sun: [70, 26, 16], hills: null }); lens(v, 0.6, () => { flat(204, '#cbb07c'); box(-700, 96, 2200, 116, '#c98f5a'); for (let n = -10; n < 24; n++) box(n * 62 - 60, 82, 34, 16, '#c98f5a'); for (let n = -10; n < 24; n++) box(n * 62 - 48, 116, 10, 24, '#a87040'); box(150, 50, 130, 162, '#b87a48'); for (let n = 0; n < 4; n++) box(150 + n * 36, 36, 22, 18, '#b87a48'); g.beginPath(); g.moveTo(184, 212); g.lineTo(184, 118); g.arc(215, 118, 31, Math.PI, 0); g.lineTo(246, 212); g.closePath(); g.fillStyle = '#5a3a34'; g.fill(); for (let n = 0; n < 9; n++) box(152 + n * 14.2, 66, 8, 8, n % 2 ? '#3f7f8f' : '#f0c46a', 1); });
      lens(v, 1, () => { flat(230, '#d8bd8c'); const W = [['ninevehking', 300], ['woman', 336], ['captain', 372], ['man2', 408], ['sailor2', 264]]; for (const [w, q] of W) { if (b > 0.5) person(w, q, 252 + (q % 3) * 3, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.55 * b, nod: 0.35, h1: [32, -8], h2: [28, -6] }); else person(w, q, 252 + (q % 3) * 3, { face: -1 }); } person('jonah', x, 256, { step: u > 0.01 && u < 0.54 ? now * 5 : null, h1: u > 0.5 ? [24, -84] : undefined }); person('man', -10, 250, { nod: 0.4 * b }); person('woman2', -46, 254, { nod: 0.4 * b }); });
    },
    queen({ now, p }) {
      const v = cam(p, now), x = lerp(-130, 0, p.u); sky('dusk', v, now, { sun: [310, 138, 22], hills: ['#a8685a', '#8a5450'] }); lens(v, 0.6, () => { S.ridge(212, 18, '#c98a5a', 0.012, 2); fade(0.9, () => { X.A.holy(352, 206, 0.5, 'dusk'); for (let n = 0; n < 6; n++) A.block(300 + n * 26, 208, 22, 18 + RN[n] * 12, { time: 'dusk', seed: n, lit: 1 }); }); }); lens(v, 1, () => { S.ridge(240, 8, '#d99a62', 0.014, 1); S.camel(x + 210, 258, 1.05, now, { go: 1 }); person('sheba', x + 208, 204, { k: 0.86, sit: 1, seat: 18, h1: [22, -34] }); S.camel(x + 70, 252, 0.95, now + 1, { go: 1, load: 1 }); S.camel(x - 60, 256, 0.95, now + 2, { go: 1, load: 1 }); person('ethiopian', x + 296, 260, { step: now * 5, h1: [22, -60] }); limb([[x + 318, 200], [x + 318, 262]], '#8a5a34', 3); person('servant', x + 138, 262, { step: now * 5 + 1 }); S.dust(262, now, 0.2); });
    },
    /** 点灯；扣上斗；一双眼睛望着火 */
    lamp({ now, p }) {
      const v = cam(p, now), c = ramp(p.cover, 0.35, 0.8), l = p.on * (1 - c); const dm = room(v, 0.12 + 0.75 * l); lens(v, 1, () => { box(66, 92, 48, 56, dm('#5a3a28'), 2); box(71, 97, 38, 46, '#1f2a5c'); oval(96, 108, 4, 4, '#f1ecd8'); X.lampstand(246, 252, 74, now, p.on > 0.05 ? 1 - c : 0); glow(250, 166, 230, 0.4 * l); jar(330, 250, 1.1, dm('#c2713f'));
        const cy = lerp(60, 0, p.cover); person('farm', 186, 252, { nod: 0.06 - 0.1 * p.eye, h1: p.cover > 0.05 ? [44, -96 - cy * 0.15] : [36, -74], h2: p.cover > 0.05 ? [40, -88 - cy * 0.15] : p.eye > 0.5 ? [16, -56] : undefined, rim: 0.8 * l }); person('kid2', 142, 256, { k: 0.7, nod: -0.12, h1: [14, -44], rim: 0.8 * l }); if (p.cover > 0.05) put(250, 184 - cy, 1, () => { poly([[-20, 0], [20, 0], [15, -34], [-15, -34]], dm('#8a5a34')); for (const y of [-6, -28]) limb([[-19 - y * 0.12, y], [19 + y * 0.12, y]], dm('#5a3a24'), 2.4); }); if (c > 0.5) { limb([[232, 185], [268, 185]], `rgba(255,214,130,${0.8 * c})`, 1.8); glow(250, 188, 34, 0.5 * c); } });
    },
    /** 法利赛人家里的饭桌；门在左边，水缸在门口 */
    dine({ now, p, B }) {
      const v = cam(p, now), w = going(p, B, 'x', now, 5), t = Math.sin(now * 1.5), sat = !w && p.x > 200 && p.gone < 0.5; S.wash(['#8fa09a', '#b8bda8']); lens(v, 0.94, () => { box(-1500, 178, 3400, 80, '#7f8f86'); limb([[-1500, 178], [1900, 178]], '#e6dcc0', 2.4); for (const x of [130, 260, 390, 560, -210]) { box(x - 24, 62, 48, 68, '#6f7f78', 2); box(x - 19, 67, 38, 58, '#cfe2de'); for (const f of [-1, 1]) poly([[x + f * 34, 54], [x + f * 14, 56], [x + f * 23, 104], [x + f * 33, 134]], '#4f5f8f'); limb([[x - 40, 54], [x + 40, 54]], '#4a3a34', 3); } box(-1500, -200, 3400, 200, '#5a4a40'); box(-72, 92, 78, 150, '#5a4a40', 3); box(-64, 100, 62, 142, '#cfe2de'); });
      lens(v, 1, () => { A.paving(236, '#cfc3a8', 'day', 70); poly([[150, 248], [440, 248], [470, 282], [120, 282]], '#4f5f8f'); limb([[146, 252], [444, 252]], '#e0b060', 2); jar(66, 250, 1.7, '#c9bba0'); X.basin(100, 256, 0.75, now); 
        for (const x of [210, 268, 322, 380]) { box(x - 26, 216, 52, 24, '#8f4f45', 4); box(x - 26, 209, 52, 11, '#ecd9b0', 4); }
        X.jesus(p.x, sat ? 244 : 252, now, { h: sat ? 82 : 104, bright: 1 + 0.25 * p.talk, lean: w ? (p.gone > 0.5 ? -0.14 : 0.14) : 0.1 * p.talk });
        person('phost', 274, 240, { face: p.look > 0.5 && p.talk < 0.5 ? -1 : -1, sit: 1, seat: 18, lean: 0.06, nod: p.look > 0.5 && p.talk < 0.5 ? 0.12 : -0.02, h1: [24, -46], h2: [18, -40] }); X.cup(250, 196, 0.8); person('scribe2', 390, 240, { face: -1, sit: 1, seat: 18, h1: [22, -36], nod: 0.08 });
        const lw = p.law > 0.5 && p.gone < 2; person('lawyer', 332, lw ? 246 : 240, { face: -1, sit: lw ? 0 : 1, seat: 18, lean: lw ? 0.12 : 0, h1: lw ? [34, -72 + Math.sin(now * 5) * 3] : [22, -38] });
        box(222, 232, 196, 9, '#7a5238', 3); for (const x of [234, 400]) box(x, 240, 7, 24, '#5a3a28'); for (const [x, f] of [[244, 0], [286, 1], [320, 0], [352, 1], [392, 0]]) if (f) X.cup(x, 232, 0.72); else A.loaf(x, 232, 0.72); if (p.x < 120 || p.gone < 0.5) person('asker', p.gone > 0.5 ? 24 : lerp(-20, 24, ramp(p.x, -90, 0)), 252, { nod: 0.1, h1: [14, -46] }); void t; });
    },
    /** 近看一只杯子：外面发亮，里面黑 */
    cup({ now, p }) {
      const v = cam(p, now), u = p.u, tl = lerp(0, 0.55, u), rx = 58, ry = lerp(9, 30, u); S.wash(['#8fa09a', '#c9c3a8']); lens(v, 0.8, () => { box(-1500, 196, 3400, 900, '#7a5238'); limb([[-1500, 197], [1900, 197]], '#b98a5a', 3); }); lens(v, 1, () => { glow(200, 130, 170, 0.3, '255,244,214'); put(200, 128, 1, () => { g.beginPath(); g.moveTo(-rx, -34); g.bezierCurveTo(-56, 40, -30, 58, -10, 62); g.lineTo(-10, 84); g.lineTo(-34, 98); g.lineTo(34, 98); g.lineTo(10, 84); g.lineTo(10, 62); g.bezierCurveTo(30, 58, 56, 40, rx, -34); g.closePath(); g.fillStyle = '#d9b05a'; g.fill(); g.save(); g.clip(); poly([[12, -40], [70, -40], [50, 110], [4, 110]], '#b0853a'); poly([[-46, -40], [-32, -40], [-20, 60], [-30, 60]], '#fff0bc'); const s = -60 + wrap1(now * 0.16) * 170; poly([[s, -40], [s + 9, -40], [s - 6, 100], [s - 15, 100]], 'rgba(255,255,240,.5)'); g.restore(); limb([[-49, 6], [49, 6]], '#8f6a2c', 3); limb([[-45, 16], [45, 16]], '#8f6a2c', 1.6);
        oval(0, -34, rx + 2, ry + 3, '#f4dc94'); oval(0, -34, rx - 3, ry, '#2a1a20'); if (u > 0.2) fade(u, () => { for (let n = 0; n < 16; n++) { const a = RN[n] * 6.283, r = 0.35 + RN[n + 20] * 0.5; oval(Math.cos(a) * (rx - 8) * r, -34 + Math.sin(a) * (ry - 5) * r, 7 + RN[n + 5] * 8, 3 + RN[n + 6] * 3, n % 2 ? '#4a2c26' : '#3a2f22'); } }); }, tl * 0.18);
        limb([[420, 260], [300, 190], [250, 150]], '#4f5f8f', 46); limb([[322, 202], [262, 158]], '#a2704c', 30); for (let n = 0; n < 4; n++) limb([[264 - n * 1, 146 + n * 13], [234 - n * 3, 142 + n * 13]], n % 2 ? '#a2704c' : '#ab7853', 12); });
    },
    /** 一片一片数薄荷；墙外站着受了冤屈的人 */
    mint({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 2.6), n0 = Math.floor(ramp(p.u, 0.1, 1) * 9); sky('day', v, now, { sun: [80, 28, 16], hills: ['#a9a582', '#97926c'] }); lens(v, 1, () => { flat(236, '#b99a68'); box(-1500, 176, 1590, 64, '#c9ae86'); box(-1500, 170, 1594, 9, '#a88a62'); person('widowp', 42, 214, { h1: [28, -58], nod: 0.2 }); box(-1500, 176, 1590, 64, '#c9ae86'); for (let q = 0; q < 14; q++) box(-200 + RN[q] * 270, 184 + RN[q + 9] * 46, 24, 4, 'rgba(120,86,56,.2)');
        for (let q = 0; q < 9; q++) { const x = 330 + (q % 3) * 26, y = 250 + Math.floor(q / 3) * 7; for (let m = 0; m < 5; m++) { limb([[x, y], [x + (m - 2) * 4, y - 24 - (m % 2) * 7]], '#4f7a45', 1.8); oval(x + (m - 2) * 4.4, y - 22 - (m % 2) * 8, 4.6, 3, m % 2 ? '#6fa35c' : '#5a8f4f', 0.5); } } box(170, 214, 130, 8, '#8a5f3c', 2); for (const x of [178, 286]) box(x, 220, 7, 36, '#6b452f');
        person('phost', 290, 256, { face: -1, lean: 0.2, nod: 0.3, h1: [36 + t * 3, -48], h2: [20, -46] }); for (let q = 0; q < n0; q++) { put(262 - q * 6.4 - (q > 7 ? 14 : 0), 212, 1, () => { oval(0, 0, 4.8, 2.6, q % 2 ? '#6fa35c' : '#5a8f4f', -0.5); limb([[-3, 1.6], [4, -2]], '#3f6a38', 0.8); }); } poly([[172, 208], [196, 208], [192, 214], [176, 214]], '#d9b05a'); oval(184, 206, 4.8, 2.6, '#6fa35c', -0.4); });
    },
    /** 没有记号的坟，人从上面走过；刷白了的先知的坟 */
    tombs({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 3), at = (o) => lerp(-114, 236, wrap1(now * 0.05 + o)); sky('dusk', v, now, { sun: [60, 140, 20], hills: ['#9a6a72', '#7f5560'] }); lens(v, 1, () => { flat(230, '#8f8a55'); poly([[-1600, 268], [1900, 268], [1900, 1300], [-1600, 1300]], '#7a5a44'); limb([[-1600, 268], [1900, 268]], '#6f7440', 4); for (const x of [10, 104, 196]) { poly([[x - 32, 282], [x + 32, 282], [x + 32, 304], [x - 32, 304]], '#4a3634'); limb([[x - 32, 282], [x + 32, 282]], '#b0a08c', 4); } for (let n = 0; n < 50; n++) limb([[-500 + n * 26, 268], [-498 + n * 26 + Math.sin(now + n) * 1.6, 258 - RN[n] * 6]], '#a5a562', 2);
        person('trav', at(0.5), 266, { step: now * 5 }); person('woman', at(0.36), 266, { step: now * 5 + 1 }); person('boy', at(0.25), 266, { k: 0.72, step: now * 6 }); person('man2', at(0.95), 266, { step: now * 5 + 2 }); tomb(338, 262, 1.1); person('lawyer', 268, 266, { h1: [40, -80 + t * 7] }); limb([[306, 184 + t * 7], [316, 170 + t * 7]], '#fffaf0', 6); person('scribe2', 412, 266, { face: -1, h1: [30, -88 - t * 5], k: 1 }); poly([[286, 252], [304, 252], [302, 266], [288, 266]], '#e6dcc8'); });
    },
    /** 担子压在别人身上，自己一根指头也不碰 */
    load({ now, p }) {
      const v = cam(p, now), x = lerp(70, 206, p.u), st = p.u < 0.99 ? now * 2.8 : null; sky('noon', v, now, { sun: [330, 22, 17], hills: ['#c2ac8c', '#a9946c'] }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) A.block(-460 + n * 106, 222, 90, 60 + RN[n] * 40, { seed: n * 3, door: 1 }); }); lens(v, 1, () => { flat(230, '#d3b88a'); for (let n = 0; n < 34; n++) oval(-500 + RN[n] * 1300, 240 + RN[n + 40] * 50, 8, 2, 'rgba(120,86,56,.2)');
        person('porter', x, 256, { lean: 0.72, nod: 0.1, step: st, h1: [18, -64], h2: [10, -70] }); put(x + 6, 176, 1, () => { poly([[-44, 6], [-38, -34], [-6, -46], [30, -38], [42, 2], [6, 14]], '#a07a4c'); poly([[-6, -46], [30, -38], [42, 2], [6, 14]], '#86643c'); box(-34, -64, 46, 24, '#7a4a30', 3); limb([[-40, -10], [40, -14]], '#4a3324', 3); limb([[-10, -46], [-6, 12]], '#4a3324', 3); }, 0.2); person('lawyer', 300, 254, { face: -1, h1: [32, -74 + Math.sin(now * 2) * 2], h2: [-12, -48] }); person('scribe2', 340, 256, { face: -1, h1: [10, -48], h2: [8, -44] }); });
    },
    /** 锁着的门：钥匙在他手里 */
    shutdoor({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 1.6); S.wash(['#5a4a5a', '#8a6f66']); lens(v, 1, () => { box(-1500, 0, 3400, 242, '#a8917a'); for (let r = 0; r < 9; r++) for (let n = -12; n < 20; n++) box(n * 74 + (r % 2) * 37, 6 + r * 27, 71, 24, (n + r) % 3 ? '#b09a82' : '#a48d76', 1); flat(240, '#7f6a5c'); g.beginPath(); g.moveTo(256, 242); g.lineTo(256, 108); g.arc(306, 108, 50, Math.PI, 0); g.lineTo(356, 242); g.closePath(); g.fillStyle = '#5a3a28'; g.fill(); for (let n = 1; n < 6; n++) limb([[256 + n * 16.6, 64], [256 + n * 16.6, 242]], '#452a1e', 2); for (const y of [118, 200]) limb([[258, y], [354, y]], '#8a8f94', 4); limb([[306, 60], [306, 242]], 'rgba(255,220,140,.75)', 2.4); glow(306, 160, 70, 0.3); box(296, 158, 20, 26, '#8a8f94', 2);
        person('lawyer', 256, 254, { face: -1, h1: [30, -86 + t], h2: [16, -48] }); put(226, 166 + t, 1, () => { g.beginPath(); g.arc(0, -2, 7, 0, 6.283); g.strokeStyle = '#f0c46a'; g.lineWidth = 3.4; g.stroke(); limb([[0, 5], [0, 34]], '#f0c46a', 3.6); limb([[0, 26], [8, 26]], '#f0c46a', 3); limb([[0, 33], [9, 33]], '#f0c46a', 3); }); person('scribe', 356, 254, { face: -1, h1: [14, -50] }); person('kid1', 172, 258, { k: 0.74, nod: -0.2, h1: [22, -52] }); person('crier', 134, 256, { nod: 0.1, h1: [20, -50] }); person('mute', 94, 254, {}); });
    },
    out({ now, p, B }) {
      const v = cam(p, now), w = going(p, B, 'x', now, 4.6), m = p.many, t = Math.sin(now * 3); sky('dusk', v, now, { sun: [330, 136, 21], hills: ['#8a5f78', '#6f4c66'] }); lens(v, 0.7, () => { flat(206, '#a08258'); for (let n = 0; n < 7; n++) A.block(-460 + n * 92, 216, 82, 56 + RN[n] * 34, { time: 'dusk', seed: n * 5, lit: 0.8, door: 1 }); if (m > 0.02) fade(cl(m * 2), () => A.crowd(270, 900, 206, 60, now, { k: 0.8, time: 'dusk', spread: 22, seed: 30, face: -1 })); }); lens(v, 1, () => { flat(234, '#a98660'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1400, 246 + RN[n + 40] * 50, 9, 2, 'rgba(80,50,44,.25)'); if (m > 0.02) fade(cl(m * 2), () => A.crowd(400, 1100, 244, 26, now, { k: 1.7, time: 'dusk', spread: 20, seed: 60, face: -1 }));
        X.jesus(p.x, 254, now, { lean: w ? 0.12 : 0 }); const q = p.press; [['phost', -46, 1], ['lawyer', 48, -1], ['scribe', -82, 1], ['scribe2', 84, -1]].forEach(([k, o, f], i) => { if (m > 0.5 && f < 0) return; person(k, p.x + o * lerp(1.5, 1, q), 256 + (i % 2) * 4, { face: f, step: w ? w * f : null, lean: 0.14 * q, h1: i % 2 ? [32, -78 + t * 3] : [34, -66 - t * 3], ...rim }); }); person('asker', p.x - 184, 256, { step: w, nod: 0.25, h1: [14, -54], h2: [11, -52] }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
