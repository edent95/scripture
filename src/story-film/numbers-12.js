// 《民数记》第 12 章，「讲成故事」的写法。米利暗和亚伦说摩西的不是；云离开以后；她在营外七天，全营停下来等。
// 长相在 bible-stage.js，山和营地在 sinai-stage.js，会幕与约柜在 shiloh-stage.js；上帝只有云和光。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';

const START = {
  outside: { cx: 200, cy: 150, z: 0.95 }, called: { cx: 200, cy: 150, z: 0.9 }, over: { cx: 220, cy: 150, z: 1 }, whisper: { cx: 200, cy: 170, z: 1.3 }, cush: { cx: 200, cy: 160, z: 1.2 }, drum: { cx: 200, cy: 150, z: 0.95 }, humble: { cx: 200, cy: 170, z: 1.3 },
  walk3: { cx: 200, cy: 160, z: 1.05 }, meet: { cx: 200, cy: 150, z: 0.9, pillar: 0, come: 0 }, dream: { cx: 200, cy: 150, z: 1 }, inlight: { cx: 200, cy: 150, z: 1, bow: 0 }, dark: { cx: 200, cy: 150, z: 0.95, rise: 0, turn: 0, hide: 0 }, plead: { cx: 200, cy: 170, z: 1.3, bow: 0 }, pray: { cx: 200, cy: 150, z: 1.1, beam: 0, low: 0 },
  leave: { cx: 200, cy: 150, z: 0.95, go: 0 }, out: { cx: 200, cy: 150, z: 0.95 }, packed: { cx: 200, cy: 170, z: 1.2, un: 0 }, still: { cx: 200, cy: 180, z: 1.5 }, ask: { cx: 200, cy: 160, z: 1.1, look: 0 }, stone: { cx: 200, cy: 160, z: 1, put: 0 }, edge: { cx: 200, cy: 150, z: 0.9 }, river: { cx: 200, cy: 150, z: 0.95 }, edgeNear: { cx: 200, cy: 170, z: 1.6 },
  night: { cx: 200, cy: 150, z: 1, turn: 0 }, sit: { cx: 200, cy: 150, z: 1 }, back: { cx: 200, cy: 150, z: 0.95, near: 0 }, hand: { cx: 200, cy: 170, z: 1.6, give: 0 }, horns: { cx: 200, cy: 150, z: 1.1 }, pack: { cx: 200, cy: 180, z: 1.4 }, go: { cx: 200, cy: 140, z: 0.85 }, view: { cx: 200, cy: 130, z: 0.85 },
};
export const BEATS = chain(START, [
  ['营地停在哈洗录', 'outside', 7, { cx: 214, cy: 160, z: 1.2 }],
  ['说话的是米利暗和亚伦', 'whisper', 7, { cx: 200, cy: 176, z: 1.6 }],
  ['他们在说摩西的不是', 'cush', 7, { cx: 206, cy: 168, z: 1.45 }],
  ['说着说着', 'whisper', 7, { cx: 164, cy: 170, z: 2.2, m: 'say' }],
  ['米利暗记得过了海', 'drum', 8, { cx: 214, cy: 166, z: 1.3 }],
  ['这话，耶和华听见了', 'outside', 6, { cx: 214, cy: 90, z: 0.75, m: 'light' }],
  ['摩西没有来争辩', 'humble', 8, { cx: 196, cy: 178, z: 1.7 }],
  ['忽然有声音叫他们', 'called', 6, { cx: 200, cy: 150, z: 1 }],
  ['三个人都出来了', 'walk3', 7, { cx: 206, cy: 168, z: 1.4 }],
  ['云像一根柱子降下来', 'meet', 7, { cx: 214, cy: 124, z: 0.85, pillar: 1 }],
  ['光里只叫了两个名字', 'meet', 7, { cx: 190, cy: 160, z: 1.2, pillar: 1, come: 1 }],
  ['耶和华说，你们中间要是', 'dream', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['我的仆人摩西却不是这样', 'inlight', 7, { cx: 112, cy: 168, z: 1.7 }],
  ['我和他说话是口对口', 'inlight', 7, { cx: 200, cy: 134, z: 0.95 }],
  ['米利暗站在光里', 'inlight', 7, { cx: 252, cy: 160, z: 2.4, bow: 0.6 }],
  ['怎么竟不害怕呢', 'inlight', 6, { cx: 262, cy: 160, z: 1.5, bow: 1 }],
  ['云从会幕上面升走了', 'dark', 7, { cx: 210, cy: 110, z: 0.8, rise: 1 }],
  ['亚伦转过身去看', 'dark', 6, { cx: 230, cy: 166, z: 1.6, turn: 1 }],
  ['她把手举到眼前', 'dark', 7, { cx: 200, cy: 166, z: 2.5, hide: 1 }],
  ['亚伦走到摩西面前', 'plead', 7, { cx: 176, cy: 176, z: 1.5, bow: 1 }],
  ['他求摩西，别让米利暗', 'plead', 7, { cx: 206, cy: 140, z: 0.95 }],
  ['摩西转过身，对着空了的天', 'pray', 7, { cx: 200, cy: 120, z: 0.9 }],
  ['只有这一句', 'pray', 6, { cx: 196, cy: 170, z: 2 }],
  ['耶和华回答他。做女儿的', 'pray', 7, { cx: 206, cy: 124, z: 0.95, beam: 1 }],
  ['七天。然后，接回来', 'pray', 7, { cx: 200, cy: 168, z: 1.7, beam: 0.2, low: 1 }],
  ['米利暗拿了一条毯子', 'leave', 8, { cx: 236, cy: 156, z: 1.1, go: 1 }],
  ['她的帐篷搭在外面', 'out', 7, { cx: 226, cy: 150, z: 1 }],
  ['第一天，营里已经有人', 'packed', 7, { cx: 200, cy: 180, z: 1.45 }],
  ['可是号没有响', 'still', 6, { cx: 200, cy: 184, z: 1.55 }],
  ['有人来问，什么时候走', 'ask', 8, { cx: 226, cy: 156, z: 1.2, look: 1 }],
  ['捆好的铺盖，又一家一家', 'packed', 7, { cx: 214, cy: 190, z: 1.8, un: 1, m: 'untie' }],
  ['第二天，第三天', 'stone', 8, { cx: 212, cy: 160, z: 1.1, put: 1 }],
  ['每天傍晚，摩西', 'edge', 8, { cx: 200, cy: 138, z: 0.88 }],
  ['很久以前，在埃及', 'river', 9, { cx: 196, cy: 168, z: 1.25 }],
  ['那个婴儿就是他', 'river', 6, { cx: 116, cy: 206, z: 2.4 }],
  ['轮到他远远站着', 'edgeNear', 7, { cx: 206, cy: 168, z: 1.45 }],
  ['第五天夜里', 'night', 7, { cx: 280, cy: 168, z: 1.6 }],
  ['她回过头。灯火', 'night', 8, { cx: 180, cy: 134, z: 0.8, turn: 1 }],
  ['几十万人停在原地', 'over', 8, { cx: 200, cy: 130, z: 0.8 }],
  ['那天夜里，她没有再背对', 'sit', 7, { cx: 240, cy: 172, z: 1.5 }],
  ['第七天过去了', 'back', 8, { cx: 190, cy: 154, z: 1.05, near: 1 }],
  ['走到跟前，她停住了', 'hand', 8, { cx: 200, cy: 174, z: 1.9, give: 1 }],
  ['第二天早上，号响了', 'horns', 6, { cx: 200, cy: 156, z: 1.3 }],
  ['帐篷一顶一顶收起来', 'pack', 7, { cx: 200, cy: 194, z: 1.9 }],
  ['他们从哈洗录起行', 'go', 8, { cx: 220, cy: 160, z: 1.15 }],
  ['再往前，就是上帝应许', 'view', 7, { cx: 230, cy: 120, z: 0.85 }],
  ['那里到底是什么样子', 'view', 7, { cx: 130, cy: 164, z: 1.7 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const un = (t) => ((t % 1) + 1) % 1;
const CREW = {
  cohen: { ...FOLK.eleazar }, cohen2: { ...FOLK.eleazar, hair: '#5a4636', beard: '#5a4636', sash: '#a8543a' },
  levi1: { ...FOLK.man, cloth: '#e0d4b4', top: '#e0d4b4', shade: '#b9ab88', sash: '#3f6f8f' }, levi2: { ...FOLK.man2, cloth: '#d2c49c', top: '#d2c49c', shade: '#a99c78', sash: '#8f5a3a', wrap: '#efe6d0', band: '#8f5a3a' },
  oldwife: { ...FOLK.woman2, cloth: '#8a7a96', top: '#8a7a96', shade: '#6a5c76', wrap: '#cbbfd4', band: '#6a5c76' },
};
/** 三章共用的零件：地、会幕与云、小人影、帐棚倒下来、号 */
const desert = (K, S, Z, H) => {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person } = S;
  const GROUND = { day: ['#d8b286', '#cba375', '#b48d60'], dawn: ['#c9977a', '#b98768', '#97694f'], dusk: ['#ad7560', '#9c6654', '#7c4d44'], night: ['#363a64', '#2e3158', '#24264a'] };
  /** 天和地。mt 远处有没有西奈山；far 远山的颜色 */
  const land = (v, now, time = 'day', { mt = 0, y = 226, go = 0, sun, cloud = 0 } = {}) => {
    const G = GROUND[time], sky = { day: 'day', dawn: 'dawn', dusk: 'dusk', night: 'night' }[time], hills = { day: ['#b9927f', '#a67d68'], dawn: ['#a87a80', '#8f6468'], dusk: ['#7d5272', '#67425c'], night: ['#2b2f5c', '#23264c'] }[time];
    S.sky(sky, v, now, { sun: sun === undefined ? { day: [330, 0, 13], dawn: [330, 150, 14], dusk: [60, 150, 15], night: [320, 14, 12] }[time] : sun, hills, y: y - 18 });
    if (mt) lens(v, 0.5, () => Z.mount(now, { x: 200, y: y - 4, k: mt, tone: time, cloud }));
    lens(v, 1, () => { S.flat(y - 8, G[0]); S.flat(y + 20, G[1]); for (let n = 0; n < 36; n++) { const x = -640 + ((((n * 53 - go) % 1760) + 1760) % 1760), yy = y + 2 + RN[n + 11] * 66; if (n % 6 === 0) S.rock(x, yy, 0.3 + RN[n + 9] * 0.3, G[2], G[1]); else oval(x, yy, 7, 1.6, G[2]); } });
  };
  /** 一根小人影，约 30 高 */
  const mini = (x, y, k, i, now, { walk = 0, load = 0, face = 1, sit = 0 } = {}) => { const c = ['#a8543a', '#5f7f8f', '#c9b48a', '#a86a7a', '#7a8f5a', '#c98a4a', '#8a7a96', '#e0cfa4'][((i % 8) + 8) % 8], st = walk ? now * 6 + i * 1.7 : 0, b = walk ? Math.abs(Math.sin(st)) * 1.2 : 0, w = walk ? Math.sin(st) * 2 : 0; put(x, y - b * k, k, () => { if (sit) { poly([[-6, 0], [-4, -14], [4, -14], [9, -1]], c); oval(1, -18, 3.8, 4.4, '#e0d2b2'); oval(2.2, -17.4, 2.6, 3.2, '#a26a44'); return; } limb([[-2, -8], [-2 - w, 0]], '#6b4a38', 2.2); limb([[2, -8], [2 + w, 0]], '#6b4a38', 2.2); poly([[-4, -24], [4, -24], [6 + w * 0.5, -4], [-6 + w * 0.5, -4]], c); oval(0, -28, 4, 4.8, i % 3 ? '#e0d2b2' : '#3a2a22'); oval(1.2, -27.4, 2.8, 3.6, '#a26a44'); if (load) oval(-5, -21, 5, 7, '#8a6a4a'); }, 0, face); };
  /** 一队小人影，前后错开；x 是带头的，往左排 */
  const file = (x, y, n, now, { k = 0.8, gap = 15, walk = 1, load = 1, o = 0, face = 1 } = {}) => { for (let i = n - 1; i >= 0; i--) mini(x - face * i * gap, y + ((i * 5) % 3) * 4, k * (0.9 + RN[i + o] * 0.2), i + o, now, { walk, load: load && i % 2 === 0, face }); };
  /** 帐棚；down 0 立着 → 1 塌成一堆 */
  const tent = (x, y, k, { lit = 0, down = 0, flip = 1, c = '#5a4448', d = '#40313a' } = {}) => { g.save(); g.translate(x, y); g.scale(flip * lerp(1, 0.86, down), lerp(1, 0.16, down)); S.tent(0, 0, k, lit, c, d); g.restore(); };
  /** 会幕，(x, y) 门口的地；cl0 云有多浓，rise 云升起来多少 */
  const meeting = (v, now, { x = 230, y = 226, k = 0.62, night = 0, lit = 0.4, cloud = 1, rise = 0, pillar = 0, shine = 0, fence = 1 } = {}) => {
    if (fence) { for (let u = -330; u <= 330; u += 34) { if (Math.abs(u) < 20) continue; } H.fence(x - 420 * k, x + 420 * k, y - 2, night); }
    H.tabernacle(x, y, k, { now, open: 1, lit, night });
    const c = night > 0.5 ? '#6a7098' : '#f6f0e2', d = night > 0.5 ? '#454a74' : '#d3cdc2';
    if (cloud > 0.02) { const cy = y - 218 * k - rise * 130; if (shine) glow(x, cy, 170, 0.8 * shine, '255,236,180'); Z.cloudBank(x + rise * 40, cy, 250 * k * (1 + rise * 0.5), 58 * k, now, cloud, c, d); }
    if (pillar > 0.02) { const h = 218 * k; glow(x, y - h * 0.5, 130, 0.8 * pillar, '255,240,200'); const top = y - h * 1.02, bot = lerp(top + 10, y - 2, pillar), L1 = [], R1 = []; for (let n = 0; n <= 10; n++) { const u = n / 10, w = 25 + 1.6 * Math.sin(n * 0.9 + now * 0.9) + (1 - u) * 16; L1.push([x - w, lerp(top, bot, u)]); R1.unshift([x + w, lerp(top, bot, u)]); } poly([...L1, ...R1], 'rgba(255,250,236,.8)'); poly([...L1.map(([q, r]) => [q + 16, r]), ...R1.map(([q, r]) => [q - 16, r])], 'rgba(255,255,250,.7)'); for (let n = 0; n < 6; n++) oval(x + (n - 2.5) * 13, bot, 13, 7, 'rgba(250,244,228,.85)'); glow(x, y - 50, 70, 0.6 * pillar, '255,250,226'); }
  };
  /** 一枝长号，嘴口在 (x, y)，朝 rot 的方向；long / short 吹出来的声音：长的是一条条长线，短的是一段段短线 */
  const horn = (x, y, k, rot, now, { long = 0, short = 0, face = 1 } = {}) => put(x, y, k, () => {
    limb([[0, 0], [50, 0]], '#8f98a6', 5); limb([[0, -0.8], [50, -0.8]], '#e6ebf0', 3); poly([[46, -2], [58, -9], [62, -10], [62, 10], [58, 9], [46, 2]], '#c5ccd6'); poly([[46, -2], [58, -9], [62, -10], [62, -2]], '#f3f6f8'); oval(62, 0, 2.6, 10, '#7a8492'); oval(0, 0, 2.4, 3.4, '#d9dee4'); for (const u of [16, 33]) box(u, -3.4, 3, 6.8, '#aab3c0', 1);
    if (long > 0.02) for (const u of [-11, 0, 11]) { const p = []; for (let n = 0; n <= 14; n++) p.push([74 + n * 11 * long, u * (1 + n * 0.12) + Math.sin(n * 0.7 - now * 5 + u) * 2.4]); limb(p, `rgba(255,248,220,${0.8 * long})`, 2.6); }
    if (short > 0.02) for (const u of [-11, 0, 11]) for (let n = 0; n < 5; n++) { const q = un(n / 5 + now * 0.9), x0 = 72 + q * 165; limb([[x0, u * (1 + q * 1.8)], [x0 + 15, u * (1 + q * 1.8 + 0.12)]], `rgba(255,214,120,${short * Math.min(1, (1 - q) * 2.4)})`, 3.4); }
  }, rot * face, face);
  /** 吹号的祭司；up 0 号垂在身边 → 1 举起来吹 */
  const blower = (who, x, y, k, face, now, { up = 1, long = 0, short = 0 } = {}) => { const o = [lerp(20, 32, up), lerp(-48, -99, up)]; person(who, x, y, { k, face, nod: -0.12 * up, h1: o, h2: [lerp(12, 20, up), lerp(-44, -93, up)], breath: Math.sin(now * (short ? 9 : 2)) * 0.8 }); horn(x + face * k * lerp(16, 12, up), y + k * lerp(-66, -93, up), 0.86 * k, lerp(1.25, -0.16, up), now, { long, short, face }); };
  /** 竖着拿的旗：没有字，只有颜色 */
  const flag = (x, y, h, c, d, now) => { limb([[x, y], [x, y - h]], '#8a5a34', 3.2); const w = (u) => Math.sin(now * 3.4 - u * 0.09) * 3.4 * (u / 46); const top = [], bot = []; for (let u = 0; u <= 46; u += 6) { top.push([x - u, y - h + 3 + w(u)]); bot.unshift([x - u, y - h + 34 + w(u)]); } poly([...top, ...bot], c); limb(top, d, 3); limb(bot, d, 3); oval(x, y - h - 2, 3.4, 3.4, '#f0c46a'); };
  const bundle = (x, y, k = 1, c = '#8a5f4a', d = '#6b463a') => put(x, y, k, () => { box(-24, -18, 48, 18, c, 9); oval(23, -9, 5, 9, d); oval(23, -9, 2.4, 5, c); for (const u of [-12, 9]) limb([[u, -18], [u, 0]], '#e0c48a', 2.4); });
  return { land, mini, file, tent, meeting, horn, blower, flag, bundle, GROUND };
};
const MORE = { ...CREW,
  cushite: { ...FOLK.woman, skin: '#5a3622', hair: '#17131a', cloth: '#d9a03f', top: '#d9a03f', shade: '#b07f2c', sash: '#7a2f5a', wrap: '#f0d08a', band: '#7a2f5a' },
  miriampale: { ...FOLK.miriam, skin: '#ecdfd6', far: '#d8cac4' }, girl: { ...FOLK.miriam, wrap: undefined, gown: 1 }, asker: { ...FOLK.elder, cloth: '#7a8f5a', top: '#7a8f5a', shade: '#5d7042' },
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), D = desert(K, S, Z, H);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, above, donkey, staff, blaze, oil, jar } = S, { land, mini, file, tent, meeting, blower, flag, bundle } = D;
  const NC = { c: '#454160', d: '#312f50' }, DC = { c: '#6b5250', d: '#4d3a42' };
  const camp = (v, now, o = {}, d = 0.8) => lens(v, d, () => Z.camp(now, { x0: -800, x1: 1200, y: 226, rows: 2, k: 0.72, people: 0.4, ...DC, ...o }));
  /** 营外的小帐棚 */
  const lonely = (x, y, k, night = 0, lit = 0) => tent(x, y, k, { lit, flip: 1, ...(night ? NC : { c: '#5f6f78', d: '#46545c' }) });
  /** 会幕前：摩西留在后面（左边），两个人走上前；光柱在门口 */
  const court = (v, now, o) => { land(v, now, o.time ?? 'dusk', { sun: null }); lens(v, 1, () => meeting(v, now, { x: 300, y: 224, k: 0.74, night: o.night ?? 0, cloud: o.cloud ?? 1, rise: o.rise ?? 0, pillar: o.pillar ?? 0, shine: o.pillar ?? 0, lit: 0.3 })); };

  return {
    /** 傍晚，帐棚里有灯和两个人影 */
    outside({ now, p, B }) { const v = cam(p, now); land(v, now, 'dusk', {}); camp(v, now, { lit: 0.7, smoke: 1 }); lens(v, 1, () => { if (B.p.m === 'light') above(214, 236, 0.7, now); tent(196, 240, 1.8, { lit: 0.9 }); const t = 0.5 + 0.5 * Math.sin(now * 1.7); person('miriam', 214, 242, { k: 0.6, h1: [22, -62 + t * 6] }); person('aaron', 252, 243, { k: 0.6, face: -1, nod: 0.12, h1: [14, -46] }); mini(20, 246, 1.4, 3, now, { sit: 1 }); jar(350, 248, 0.8); }); },
    /** 帐棚里面。m：say 米利暗在说 */
    whisper({ now, p, B }) {
      const v = cam(p, now), q = Math.sin(now * 2.2), say = B.p.m === 'say'; S.wash(['#2f2030', '#4a3038', '#5c3c3c']); lens(v, 0.8, () => { for (let n = -14; n < 22; n++) { const x = n * 46; poly([[200 + (x - 200) * 0.35, -160], [200 + (x - 180) * 0.35, -160], [x + 24, 232], [x, 232]], '#44303a'); } limb([[-1500, 60], [1900, 60]], '#7d5a48', 2); });
      lens(v, 1, () => { S.flat(230, '#5f4038'); poly([[60, 238], [340, 238], [386, 292], [14, 292]], '#8f3f3c'); for (const y of [246, 264, 282]) limb([[56 - (y - 238) * 0.8, y], [344 + (y - 238) * 0.8, y]], '#c9964e', 2); glow(200, 190, 190, 0.5, '255,190,110'); box(186, 236, 28, 6, '#6b4530', 2); oil(198, 235, 1.1, now, 1); person('miriam', 130, 256, { sit: 1, seat: 18, lean: 0.1, nod: say ? -0.04 : 0.08, h1: say ? [34, -58 + q * 3] : [26, -34], h2: say ? [28, -46 - q * 2] : [22, -26] }); person('aaron', 272, 256, { face: -1, sit: 1, seat: 18, lean: 0.12, nod: say ? 0.06 + Math.max(0, q) * 0.1 : 0.08, h1: [24, -30], h2: [20, -26] }); jar(56, 244, 1); jar(350, 244, 0.9, '#8f5a3c'); });
    },
    /** 摩西和他娶的古实女人 */
    cush({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', {}); camp(v, now, { lit: 0.6 }); lens(v, 1, () => { tent(340, 240, 1.5, { flip: -1, lit: 0.6 }); person('mosesold', 158, 252, { nod: 0.08, h1: [30, -58], h2: [22, -50] }); person('cushite', 232, 252, { face: -1, nod: 0.06, h1: [32, -58], h2: [26, -54] }); jar(194, 201, 0.72); }); },
    /** 过了海那天的手鼓 */
    drum({ now, p }) {
      const v = cam(p, now), b = Math.abs(Math.sin(now * 5)), st = now * 5; S.sky('day', v, now, { sun: [80, 20, 14], hills: null }); lens(v, 0.5, () => { S.sea(0, now, { base: 170 }); S.sea(2, now, { base: 176 }); }); lens(v, 1, () => { S.flat(222, '#dcb98a'); S.flat(244, '#cda676'); });
      lens(v, 1, () => { ['woman2', 'oldwife', 'woman', 'woman2', 'woman'].forEach((w, i) => person(w, 176 - i * 46, 246 + (i % 2) * 8 - Math.abs(Math.sin(st + i)) * 5, { step: st + i, h1: [22 + Math.sin(st + i) * 5, -104], h2: [4, -112] })); const y = 252 - b * 6; person('miriam', 252, y, { step: st, nod: -0.14, h1: [24, -100], h2: [30, -78 + b * 10] }); put(252 + 27, y - 112, 1, () => { oval(0, 0, 9, 16, '#8a4a34', 0.2); oval(2, 0, 7, 14, '#f3e2bc', 0.2); for (const u of [-13, 0, 13]) oval(-7 + Math.abs(u) * 0.1, u, 2.2, 2.2, '#f0c46a'); }); S.dust(262, now, 0.14); });
    },
    /** 摩西一个人，把别人家掉下来的铺盖捡起来放好 */
    humble({ now, p }) { const v = cam(p, now), q = 0.5 + 0.5 * Math.sin(now * 1.1); land(v, now, 'dusk', {}); camp(v, now, { lit: 0.7 }); lens(v, 1, () => { tent(320, 240, 1.3, { lit: 0.6, flip: -1 }); person('mosesold', 166, 252, { lean: 0.32, nod: 0.2, h1: [36, -44 + q * 6], h2: [31, -40 + q * 6] }); put(208, 214 + q * 6, 1, () => bundle(0, 8, 0.7)); person('child', 246, 254, { k: 0.64, face: -1, h1: [30, -62], h2: [26, -56], nod: -0.1 }); }); },
    /** 忽然被叫到：三个人各在自己的帐棚门口抬起头 */
    called({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', {}); camp(v, now, { lit: 0.6 }); lens(v, 1, () => { [40, 176, 312].forEach((x) => tent(x, 236, 1.1, { lit: 0.6 })); above(200, 236, 0.8, now); person('mosesold', 74, 250, { nod: -0.24, h1: [16, -48] }); person('aaron', 206, 252, { face: -1, nod: -0.24, h1: [16, -60] }); person('miriam', 332, 250, { face: -1, nod: -0.24, h1: [16, -62] }); }); },
    walk3({ now, p }) { const v = cam(p, now), st = now * 3.4; land(v, now, 'dusk', { go: now * 15 }); lens(v, 0.8, () => { g.save(); g.translate(-((now * 12) % 78), 0); Z.camp(now, { x0: -900, x1: 1500, y: 226, rows: 1, k: 1, lit: 0.6, people: 0, ...DC }); g.restore(); }); lens(v, 1, () => { for (const [x, i] of [[40, 1], [352, 4]]) mini(x, 238, 1.7, i, now, { face: x < 200 ? 1 : -1 }); person('miriam', 132, 252, { step: st, nod: 0.16 }); person('aaron', 200, 252, { step: st + 1.4, nod: 0.12 }); person('mosesold', 268, 252, { step: st + 2.6, nod: 0.04, h1: [18, -56] }); staff(286, 252, 92); }); },
    /** 会幕门口，云柱降下来，两个人走上前 */
    meet({ now, p }) { const v = cam(p, now), c = p.come, go = c > 0.03 && c < 0.97; court(v, now, { pillar: p.pillar }); lens(v, 1, () => { person('mosesold', 60, 252, { nod: -0.08 }); person('aaron', lerp(110, 210, c), 254, { step: go ? now * 5 : null, nod: -0.06 }); person('miriam', lerp(152, 250, c), 254, { step: go ? now * 5 + 1 : null, nod: -0.06 }); }); },
    /** 先知在梦里看见的：一个睡着的人，上面浮着看不清的东西 */
    dream({ now, p }) { const v = cam(p, now); land(v, now, 'night', { sun: null }); lens(v, 1, () => { tent(338, 240, 1.4, { ...NC, flip: -1 }); H.sleeper(150, 250, 1.15, now, { hair: '#5a4a40', beard: 1, blanket: '#6f5a8f', edge: '#cbbfe0' }); const D1 = (x, y, a, f) => fade(a, () => put(x, y + Math.sin(now * 0.7 + x) * 4, 1, f)); for (let n = 0; n < 9; n++) oval(114 + n * 5 + Math.sin(now * 0.8 + n) * 5, 214 - n * 11, 2 + n * 0.8, 2 + n * 0.8, 'rgba(226,220,255,.3)'); for (const [x, y, w, h] of [[120, 86, 60, 24], [200, 70, 84, 34], [282, 88, 62, 24], [200, 104, 104, 26]]) oval(x + Math.sin(now * 0.4 + x) * 5, y, w, h, 'rgba(206,204,246,.16)');
      D1(130, 92, 0.6, () => { limb([[-10, 18], [-10, -14]], '#e6e0ff', 3); limb([[10, 18], [10, -14]], '#e6e0ff', 3); for (const u of [-8, 2, 12]) limb([[-10, u], [10, u]], '#e6e0ff', 3); }); D1(204, 84, 0.6, () => { limb([[0, 20], [0, -16]], '#e6e0ff', 3); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) oval(e * 6, -14 + n * 9, 3, 6, '#e6e0ff', e * 0.6); }); D1(272, 92, 0.6, () => { oval(0, 0, 16, 7, '#e6e0ff'); poly([[-14, 0], [-26, -8], [-26, 8]], '#e6e0ff'); }); }); },
    /** 光柱前。bow 米利暗低头 */
    inlight({ now, p }) { const v = cam(p, now), b = p.bow; court(v, now, { pillar: 1 }); lens(v, 1, () => { person('mosesold', 104, 252, { nod: -0.1, h1: [24, -62], h2: [18, -54], breath: Math.sin(now * 1.4), rim: 0.8, rimC: '255,238,190' }); person('aaron', 210, 256, { nod: 0.36 * b, lean: 0.1 * b }); person('miriam', 256, 254, { nod: 0.42 * b, lean: 0.08 * b, h1: [16, -46], h2: [12, -46], breath: Math.sin(now * 1.6) }); }); },
    /** 云走了，天暗了。turn 亚伦转身；hide 手收进袖子 */
    dark({ now, p, s, B }) { const v = cam(p, now), h = B.p.hide ? cl((s - 3.6) / 1.6) : 0, up = B.p.hide ? 1 - h : B.p.turn ? 0.35 : 0; court(v, now, { time: 'night', night: 1, rise: p.rise * 1.6, cloud: 1 - p.rise * 0.45 }); lens(v, 1, () => { glow(200, 150, 160, 0.16, '190,205,255'); person('mosesold', 96, 252, {}); person('aaron', 262, 256, { face: -1, nod: 0.06, h1: [lerp(8, 30, p.turn), lerp(-42, -60, p.turn)] }); const hx = lerp(8, 25, up), hy = lerp(-42, -88, up); person('miriampale', 200, 254, { nod: lerp(0.3, 0.12, up), h1: [hx, hy], h2: [lerp(4, 14, h), lerp(-42, -44, h)] }); if (h > 0.05) limb([[205, 200], [lerp(205, 217, h), lerp(200, 208, h)]], '#4f8f8a', 10 * h); }); },
    /** 亚伦弯着腰求他的弟弟 */
    plead({ now, p }) { const v = cam(p, now), b = p.bow || 1, q = Math.sin(now * 2) * 2; land(v, now, 'night', {}); camp(v, now, { lit: 0.5, ...NC }); lens(v, 1, () => { person('mosesold', 120, 252, { h1: [lerp(10, 30, b), lerp(-42, -56, b)], nod: 0.16 }); person('aaron', 196, 254, { face: -1, lean: 0.55 * b, nod: 0.2, h1: [36, -44 + q], h2: [30, -38 - q] }); person('miriampale', 320, 250, { face: 1, nod: 0.4, lean: 0.06, h1: [14, -48], h2: [10, -46] }); }); },
    /** 对着空了的天喊 */
    pray({ now, p }) { const v = cam(p, now), c = p.beam, q = Math.sin(now * 2.2) * 2 * (1 - c); land(v, now, 'night', { sun: [80, 10, 11] }); lens(v, 0.6, () => camp({ ...v, z: 1, cx: 200, cy: 138 }, now, { lit: 0.4, k: 0.5, ...NC })); lens(v, 1, () => { above(196, 236, c, now); person('mosesold', 190, 250, { nod: lerp(-0.3, 0.12, p.low), lean: -0.05, h1: [lerp(30, 20, p.low), lerp(-104 + q, -54, p.low)], h2: [lerp(18, 16, p.low), lerp(-110 - q, -50, p.low)], breath: Math.sin(now * 1.8) }); person('miriampale', 330, 246, { k: 0.86, face: -1, sit: 1, seat: 18, nod: 0.5, h1: [18, -44], h2: [14, -40] }); person('aaron', 384, 246, { k: 0.88, face: -1, nod: 0.3 }); }); },
    /** 一个人走出营去 */
    leave({ now, p }) { const v = cam(p, now), u = p.go; land(v, now, 'dawn', {}); lens(v, 0.8, () => Z.camp(now, { x0: -800, x1: 130, y: 226, rows: 3, k: 0.72, people: 0, ...DC })); lens(v, 1, () => { for (let n = 0; n < 8; n++) mini(20 + n * 15, 236 + (n % 2) * 8, 1.4, n, now); person('mosesold', 76, 252, {}); const x = lerp(170, 290, u); person('miriam', x, 252, { step: u < 0.97 ? now * 3.6 : null, nod: 0.3, h1: [16, -56], h2: [-14, -44] }); put(x + 16, 206, 1, () => { box(-10, -6, 20, 13, '#7f9fb8', 5); limb([[-9, 0], [9, 0]], '#c9d8e2', 2); }); jar(x - 14, 224, 0.7); }); },
    /** 营外，背对着营地 */
    out({ now, p }) { const v = cam(p, now); land(v, now, 'day', {}); lens(v, 0.7, () => Z.camp(now, { x0: -900, x1: 110, y: 222, rows: 3, k: 0.6, smoke: 1, ...DC })); lens(v, 1, () => { lonely(220, 240, 1.05); person('miriam', 316, 252, { sit: 1, seat: 16, nod: 0.4, h1: [20, -30], h2: [16, -28], breath: Math.sin(now) }); jar(348, 254, 0.7); }); },
    /** 捆好的铺盖；un 又解开 */
    packed({ now, p, B }) { const v = cam(p, now), un1 = B.p.m === 'untie' ? p.un : 0, q = Math.sin(now * 3) * 3; land(v, now, 'day', {}); camp(v, now, { smoke: 1 }); lens(v, 1, () => { tent(40, 240, 1.2); donkey(352, 256, 1.2, now, { face: -1, load: un1 < 0.5 }); if (un1 < 0.05) { bundle(210, 254, 1.05); bundle(258, 256, 0.9, '#5f7f8f', '#48626f'); bundle(232, 237, 0.85, '#7a8f5a', '#5d7042'); } else { poly([[186, 257], [190, 250], [lerp(220, 300, un1), 250], [lerp(224, 312, un1), 258]], '#8a5f4a'); limb([[192, 253], [lerp(220, 302, un1), 253]], '#e0c48a', 2); oval(lerp(222, 306, un1), 250, lerp(11, 5, un1), lerp(10, 5, un1), '#6b463a'); bundle(258, 240, 0.7, '#7a8f5a', '#5d7042'); } person('man', 150, 254, { sit: 1, seat: 22, lean: 0.36, nod: 0.16, h1: [40, -26 + q], h2: [36, -20 - q] }); person('woman2', 296, 252, { face: -1, lean: 0.2, nod: 0.1, h1: [30, -46], h2: [24, -42] }); }); },
    /** 两枝号搁在布上，没有人吹 */
    still({ now, p }) { const v = cam(p, now); land(v, now, 'day', {}); lens(v, 1, () => { H.fence(-900, 1300, 226); box(150, 240, 100, 6, '#7a5a3a', 2); for (const u of [158, 238]) box(u, 246, 6, 14, '#5c432c'); poly([[146, 238], [254, 238], [258, 246], [142, 246]], '#3f6aa8'); D.horn(166, 234, 1.05, 0, now); D.horn(156, 227, 1.05, 0, now); person('cohen', 112, 256, { sit: 1, seat: 18, nod: 0.16, h1: [24, -26], h2: [20, -24] }); person('cohen2', 292, 256, { face: -1, sit: 1, seat: 18, nod: 0.2, h1: [24, -26], h2: [20, -24] }); }); },
    /** 问的人跟着摩西的眼睛望过去 */
    ask({ now, p }) { const v = cam(p, now), l = p.look; land(v, now, 'day', {}); lens(v, 0.75, () => lonely(344, 224, 0.6)); lens(v, 1, () => { tent(-20, 240, 1.2); for (let n = 0; n < 5; n++) mini(6 + n * 16, 246, 1.5, n, now); person('asker', 116, 252, { nod: lerp(0.06, -0.02, l), h1: [lerp(30, 14, l), lerp(-66, -46, l)] }); person('mosesold', 190, 252, { h1: [18, -56], breath: Math.sin(now * 1.2) }); staff(208, 252, 92); }); },
    /** 半路的石头：放下的人退回去，她出来拿 */
    stone({ now, p, s }) { const v = cam(p, now), u = cl((s - 1) / 2.4), w = cl((s - 3.6) / 2.2); land(v, now, 'dawn', {}); lens(v, 0.8, () => Z.camp(now, { x0: -800, x1: 40, y: 226, rows: 2, k: 0.7, smoke: 1, ...DC })); lens(v, 1, () => { lonely(400, 236, 0.9); S.rock(206, 250, 1.3, '#a98468', '#8a694f'); if (w < 0.95) { jar(198, 224, 0.66); oval(218, 224, 11, 3.6, '#8f4f2c'); oval(218, 221.6, 9, 3, '#f7efd2'); } person('woman', lerp(150, 60, u), 252, { face: u > 0.02 ? -1 : 1, step: u > 0.02 && u < 0.98 ? now * 5 : null, h1: u > 0.02 ? null : [30, -46] }); person('miriam', lerp(352, 250, w), 252, { face: -1, step: w > 0.02 && w < 0.98 ? now * 4 : null, nod: 0.2, h1: w > 0.95 ? [34, -36] : [14, -46], h2: w > 0.95 ? [28, -32] : null }); }); },
    /** 傍晚：摩西站在营边，远远看着那顶小帐棚 */
    edge({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', { sun: [330, 150, 14] }); lens(v, 0.85, () => { Z.camp(now, { x0: -800, x1: 60, y: 226, rows: 3, k: 0.72, lit: 0.6, people: 0.3, ...DC }); lonely(360, 226, 0.5, 0, 0.5); mini(392, 230, 1.1, 1, now, { sit: 1 }); }); lens(v, 1, () => { person('mosesold', 116, 252, { h1: [18, -56], breath: Math.sin(now * 1.2) }); staff(134, 252, 92); }); },
    edgeNear({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', { sun: [330, 150, 14] }); lens(v, 0.85, () => { lonely(300, 228, 0.6, 0, 0.6); mini(336, 232, 1.2, 1, now, { sit: 1 }); }); lens(v, 1, () => { person('mosesold', 140, 252, { nod: 0.04, h1: [18, -56], h2: [20, -50], breath: Math.sin(now * 1.2) }); staff(158, 252, 92); }); },
    /** 尼罗河边：篮子在芦苇里，姐姐远远站着 */
    river({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { hills: null, sun: [250, 150, 14] }); lens(v, 0.5, () => { S.flat(182, '#c49a70'); for (const x of [-60, 60, 300, 420, 560]) S.palm(x, 188, 0.6, now); }); lens(v, 1, () => { box(-1600, 200, 3600, 900, '#4f8f9a'); for (let n = 0; n < 26; n++) { const x = -400 + ((n * 61 + now * 5) % 900); limb([[x, 208 + RN[n] * 50], [x + 22, 208 + RN[n] * 50]], 'rgba(230,244,240,.4)', 1.6); } poly([[240, 1200], [226, 262], [250, 236], [300, 226], [1900, 220], [1900, 1200]], '#c08e62'); poly([[226, 262], [250, 236], [300, 226], [1900, 220], [1900, 228], [306, 234], [262, 242], [240, 266]], '#d8ab7a');
        const reed = (x, y, h, i) => { const w = Math.sin(now * 0.9 + i) * 4; limb([[x, y], [x + w * 0.4, y - h * 0.5], [x + w, y - h]], i % 2 ? '#5f8a4a' : '#4a7440', 3); if (i % 3 === 0) oval(x + w, y - h - 5, 3, 8, '#8a5f3a'); }; for (let i = 0; i < 12; i++) reed(60 + i * 10, 226, 50 + RN[i] * 36, i);
        const b = Math.sin(now * 1.2) * 1.6; put(116, 232 + b, 1, () => { oval(0, -10, 22, 7, '#5a3d2a'); oval(-2, -12, 15, 5, '#f1e6cf'); oval(-12, -14, 5.4, 5.2, '#b57c55'); oval(-14, -16.6, 4.6, 3, '#2a1a18'); poly([[-24, -10], [24, -10], [17, 4], [-17, 4]], '#a87840'); for (const u of [-6, -1]) limb([[-22, u], [22, u]], '#80562c', 1.6); limb([[-24, -10], [24, -10]], '#c99a5a', 3); }); for (let i = 0; i < 9; i++) reed(38 + i * 9 + (i > 4 ? 66 : 0), 246, 34 + RN[i + 20] * 30, i + 5);
        person('girl', 316, 242, { k: 0.74, face: -1, lean: 0.12, nod: 0.06, h1: [14, -60], h2: [10, -44] }); for (let i = 0; i < 6; i++) reed(270 + i * 8, 244, 26 + RN[i + 40] * 16, i + 2); });
    },
    /** 夜里她走出帐棚，回头，灯一片也没有少 */
    night({ now, p }) { const v = cam(p, now), t = p.turn > 0.5; land(v, now, 'night', { sun: [60, 6, 11] }); lens(v, 0.8, () => { for (let q = 0; q < 4; q++) Z.camp(now, { x0: -900 - q * 13, x1: 226 - q * 6, y: 196 + q * 13, rows: 1, k: 0.4 + q * 0.09, lit: 1, people: 0.2, ...NC }); }); lens(v, 1, () => { lonely(376, 240, 1.05, 1, 0.5); person('miriam', 286, 252, { face: t ? -1 : 1, nod: t ? -0.04 : 0.26, h1: t ? [15, -80] : [12, -46], breath: Math.sin(now * 1.5), rim: t ? 0.5 : 0, rimC: '255,200,130' }); }); },
    /** 从高处看：整片营地的灯，远远一盏 */
    over({ now, p }) { const v = cam(p, now); land(v, now, 'night', { sun: [330, 10, 11], y: 150 }); lens(v, 0.85, () => { for (let q = 0; q < 7; q++) Z.camp(now, { x0: -900 - q * 17, x1: 262 + q * 4, y: 156 + q * 16, rows: 1, k: 0.28 + q * 0.06, lit: 1, people: 0.4, ...NC }); lonely(364, 216, 0.42, 1, 0.9); }); },
    sit({ now, p }) { const v = cam(p, now); land(v, now, 'night', { sun: [320, 6, 11] }); lens(v, 0.8, () => { for (let q = 0; q < 3; q++) Z.camp(now, { x0: -900 - q * 13, x1: 200 - q * 6, y: 204 + q * 13, rows: 1, k: 0.44 + q * 0.09, lit: 1, people: 0, ...NC }); }); lens(v, 1, () => { lonely(400, 238, 1, 1, 0.4); person('miriam', 296, 254, { face: -1, sit: 1, seat: 16, nod: 0.02, h1: [24, -28], h2: [20, -26], breath: Math.sin(now * 1.1), rim: 0.5, rimC: '255,200,130' }); poly([[276, 248], [316, 240], [326, 254], [270, 256]], '#7f9fb8'); }); },
    /** 第七天之后，她走回来 */
    back({ now, p }) { const v = cam(p, now), n1 = p.near; land(v, now, 'dawn', {}); lens(v, 0.8, () => { Z.camp(now, { x0: -800, x1: 60, y: 226, rows: 3, k: 0.72, people: 0, ...DC }); }); lens(v, 0.7, () => lonely(420, 222, 0.5)); lens(v, 1, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) mini(-70 + n * 17 + r * 8, 234 + r * 10, 1.5, n + r * 4, now); person('aaron', 90, 252, { h1: [14, -46] }); person('mosesold', 140, 254, { h1: [18, -50] }); person('miriam', lerp(350, 236, n1), 252, { face: -1, step: n1 < 0.97 ? now * 3.4 : null, nod: 0.24, h1: [12, -46] }); }); },
    /** 摩西伸出手 */
    hand({ now, p }) { const v = cam(p, now), q = p.give; land(v, now, 'dawn', {}); camp(v, now, { x1: 120 }); lens(v, 1, () => { person('aaron', 96, 252, { nod: 0.05, h1: [12, -46] }); person('mosesold', 164, 254, { lean: 0.06 * q, h1: [lerp(8, 37, q), lerp(-42, -62, q)], h2: [lerp(-4, 26, q), lerp(-42, -56, q)] }); person('miriam', 236, 253, { face: -1, nod: lerp(0.4, 0.12, q), h1: [lerp(8, 34, cl(q * 2 - 1)), lerp(-42, -61, cl(q * 2 - 1))] }); }); },
    horns({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', {}); lens(v, 1, () => { H.fence(-900, 1300, 224); blower('cohen2', 182, 242, 1, 1, now, { short: 1 }); blower('cohen', 92, 250, 1, 1, now + 0.4, { short: 1 }); }); },
    /** 两个女人一起拉紧绳子 */
    pack({ now, p }) { const v = cam(p, now), q = Math.sin(now * 2.4) * 3; land(v, now, 'dawn', {}); camp(v, now, {}); lens(v, 1, () => { tent(20, 240, 1.3, { down: 0.7 }); tent(390, 240, 1.3, { down: 1 }); person('miriam', 142, 256, { sit: 1, seat: 22, lean: 0.24, nod: 0.12, h1: [40 - q, -30], h2: [36 - q, -26] }); person('woman', 264, 256, { face: -1, sit: 1, seat: 22, lean: 0.24, nod: 0.12, h1: [40 - q, -30], h2: [36 - q, -26] }); bundle(203, 256, 1.25); limb([[182 - q, 226], [203, 232], [224 + q, 226]], '#e0c48a', 2.6); }); },
    /** 一起上路 */
    go({ now, p }) { const v = cam(p, now), st = now * 4.4; land(v, now, 'day', { go: now * 22 }); lens(v, 0.6, () => Z.cloudBank(300, 36, 280, 50, now, 1, '#f8f2e4', '#d8d2c6')); lens(v, 0.75, () => file(560, 222, 48, now, { k: 0.85, gap: 17 })); lens(v, 1, () => { file(90, 240, 9, now, { k: 1.3, gap: 22 }); donkey(120, 250, 1.1, now, { load: 1, go: 1 }); person('aaron', 186, 252, { step: st + 2 }); person('miriam', 246, 252, { step: st + 1, h1: [16, -52], nod: 0.04 }); person('mosesold', 304, 252, { step: st, h1: [18, -56] }); staff(322, 252, 92); S.dust(262, now, 0.2); }); },
    /** 巴兰旷野：前面一道道山，后面是没有见过的地方 */
    view({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [270, 120, 16], hills: null }); lens(v, 0.3, () => S.ridge(168, 40, '#9a6a78', 0.012, 2)); lens(v, 0.45, () => S.ridge(186, 30, '#7f5468', 0.015, 5)); lens(v, 0.6, () => { S.ridge(208, 22, '#6f7a5a', 0.013, 1); for (let n = 0; n < 9; n++) S.bush(180 + n * 34, 206 - RN[n] * 10, 0.3, '#56693f'); }); lens(v, 1, () => { S.flat(236, '#9c6654'); poly([[-1500, 1200], [-1500, 216], [20, 228], [150, 240], [210, 262], [260, 1200]], '#7c4d44'); person('miriam', 58, 246, { h1: [12, -46] }); person('mosesold', 124, 250, { h1: [34, -76], nod: -0.04, breath: Math.sin(now * 1.3) }); person('joshua', 0, 244, {}); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
