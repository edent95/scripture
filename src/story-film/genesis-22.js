// 《创世记》第 22 章，「讲成故事」的写法：安静、少字、长镜头。父子两人走三天，上山，回来。
// 往摩利亚走一律向右，山顶在右上方。镜头一直很慢地往前推（slow）。绳子和刀只拍物件，不拍动手。演员与布景在 bible-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const HOME = { cx: 200, cy: 150, z: 1.1, light: 0, up: 0, inn: 0, gone: 0 };
const TOP = { cx: 200, cy: 150, z: 1.1, stones: 0, wood: 0, lay: 0, knife: 0, light: 0, ram: 0, free: 0, fire: 0, up: 0, by: 0 };
const START = {
  day: { cx: 210, cy: 150, z: 1.1 },
  night: HOME, nightLate: { ...HOME, gone: 1 },
  pack: { cx: 200, cy: 160, z: 1.2, saddle: 0, chop: 0, all: 0 },
  way: { cx: 200, cy: 150, z: 1, d: 0 }, way2: { cx: 200, cy: 150, z: 1, d: 1 },
  camp: { cx: 200, cy: 180, z: 1.4 },
  far: { cx: 200, cy: 150, z: 1.1, stop: 0 },
  part: { cx: 200, cy: 155, z: 1.2, wood: 0, take: 0, go: 0 },
  climb: { cx: 200, cy: 150, z: 1, wind: 0, near: 0 },
  slope: { cx: 200, cy: 150, z: 1, u: 0 },
  top: TOP, topDone: { ...TOP, stones: 1, wood: 1, free: 1, by: 1, ram: 0, fire: 1 },
  heaven: { cx: 200, cy: 140, z: 1, on: 0 }, lands: { cx: 200, cy: 150, z: 1.2, on: 0 }, shore: { cx: 206, cy: 84, z: 1 },
  foot: { cx: 200, cy: 150, z: 1.1, back: 0 },
  home: { cx: 200, cy: 150, z: 1.1 },
  news: { cx: 200, cy: 155, z: 1.2 },
  girl: { cx: 200, cy: 155, z: 1.2 },
  last: { cx: 200, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['别是巴的那棵柽柳', 'day', 8, { z: 0.92, cx: 205, cy: 140 }],
  ['以撒是亚伯拉罕一百岁才有的儿子', 'day', 7, { cx: 176, cy: 176, z: 1.8 }],
  ['一天夜里，有声音叫亚伯拉罕', 'night', 7, { light: 0.8, cx: 218, cy: 146, z: 1.1 }],
  ['「我在这里。」亚伯拉罕说', 'night', 5, { up: 1, cx: 262, cy: 158, z: 1.9 }],
  ['带上你的儿子，你独一的儿子', 'night', 8, { light: 1, inn: 0.4, cx: 150, cy: 158, z: 1.3 }],
  ['在我要指给你的一座山上', 'night', 9, { inn: 0, cx: 230, cy: 132, z: 0.85 }],
  ['声音没有了', 'nightLate', 7, { light: 0, up: 0, cx: 112, cy: 214, z: 2.5 }],
  ['亚伯拉罕站在那里，听着', 'nightLate', 8, { cx: 215, cy: 142, z: 0.95 }],
  ['他给驴备好鞍', 'pack', 6, { saddle: 1, cx: 278, cy: 182, z: 1.9 }],
  ['他劈柴。一根，又一根', 'pack', 8, { chop: 1, cx: 138, cy: 206, z: 2.3 }],
  ['他带上两个仆人，带上以撒', 'pack', 7, { chop: 0, all: 1, cx: 210, cy: 146, z: 0.95 }],
  ['第一天，他们一直走', 'way', 9, { cx: 205, cy: 146, z: 0.84 }],
  ['以撒靠着父亲睡着了', 'camp', 9, { cx: 186, cy: 196, z: 2 }],
  ['第二天，他们一直走', 'way2', 9, { d: 1, cx: 220, cy: 132, z: 0.72 }],
  ['第三天，亚伯拉罕抬起眼睛', 'far', 9, { stop: 1, cx: 236, cy: 140, z: 0.95 }],
  ['你们和驴留在这里', 'part', 7, { cx: 214, cy: 152, z: 1.15 }],
  ['他把柴从驴背上解下来', 'part', 7, { wood: 1, cx: 236, cy: 178, z: 2.1 }],
  ['火和刀，他自己拿着', 'part', 6, { take: 1, cx: 190, cy: 192, z: 3 }],
  ['仆人和驴留在了后面', 'part', 9, { go: 1, cx: 262, cy: 146, z: 0.9 }],
  ['上山的路很静', 'climb', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['以撒开口了', 'climb', 6, { cx: 168, cy: 158, z: 2.1 }],
  ['「我儿，我在这里。」', 'climb', 5, { near: 1, cx: 250, cy: 142, z: 2.5 }],
  ['作燔祭的羊羔在哪里呢', 'climb', 9, { cx: 166, cy: 164, z: 2.6 }],
  ['亚伯拉罕手里的火歪了一下', 'climb', 6, { wind: 1, cx: 262, cy: 174, z: 3.1 }],
  ['上帝自己会预备作燔祭的羊羔', 'climb', 8, { wind: 0.3, cx: 212, cy: 134, z: 1.25 }],
  ['以撒没有再问', 'climb', 7, { wind: 0, cx: 192, cy: 186, z: 1.9 }],
  ['路越来越陡', 'slope', 10, { u: 1, cx: 212, cy: 142, z: 1.1 }],
  ['他们到了。', 'top', 6, { cx: 210, cy: 138, z: 0.9 }],
  ['亚伯拉罕搬来石头', 'top', 8, { stones: 1, cx: 226, cy: 184, z: 1.8 }],
  ['他把柴摆好', 'top', 6, { wood: 1, cx: 246, cy: 206, z: 2.7 }],
  ['他把以撒捆起来', 'top', 9, { lay: 1, cx: 214, cy: 128, z: 0.72 }],
  ['以撒说了什么', 'top', 8, { cx: 236, cy: 98, z: 1.08 }],
  ['亚伯拉罕伸出手，拿起了刀', 'top', 7, { knife: 1, cx: 190, cy: 176, z: 2.3 }],
  ['「亚伯拉罕！亚伯拉罕！」', 'top', 6, { light: 1, up: 1, cx: 212, cy: 138, z: 0.9 }],
  ['「我在这里。」他说', 'top', 5, { cx: 178, cy: 140, z: 2.2 }],
  ['不要对这孩子下手', 'top', 7, { cx: 218, cy: 160, z: 1.4 }],
  ['刀放下了', 'top', 6, { knife: 2, up: 0.5, cx: 152, cy: 212, z: 2.7 }],
  ['现在我知道你是敬畏上帝的了', 'top', 8, { up: 0.7, cx: 216, cy: 146, z: 1.05 }],
  ['后面的灌木丛在动', 'top', 6, { light: 0.2, ram: 1, up: 0, cx: 90, cy: 156, z: 1.2 }],
  ['两只角被枝条缠住了', 'top', 6, { cx: 26, cy: 206, z: 2.7 }],
  ['他解开了以撒身上的绳子', 'top', 8, { light: 0, free: 1, cx: 214, cy: 176, z: 1.9 }],
  ['他去把那只羊牵来', 'topDone', 7, { cx: 232, cy: 146, z: 1 }],
  ['以撒站在旁边', 'topDone', 7, { cx: 186, cy: 156, z: 1.9 }],
  ['亚伯拉罕给那地方起名叫', 'topDone', 8, { cx: 215, cy: 120, z: 0.72 }],
  ['天上第二次有声音叫他', 'heaven', 7, { cx: 190, cy: 160, z: 1.4 }],
  ['像天上的星，像海边的沙', 'shore', 10, { cx: 210, cy: 160, z: 1 }],
  ['地上所有的国都要因你的后代得福', 'lands', 9, { on: 1, cx: 214, cy: 140, z: 0.85 }],
  ['山脚下，驴还在那里', 'foot', 6, { cx: 230, cy: 156, z: 1.3 }],
  ['亚伯拉罕从山上下来了', 'foot', 8, { back: 1, cx: 190, cy: 146, z: 1 }],
  ['他们一同起身，回别是巴去', 'home', 9, { cx: 200, cy: 140, z: 0.8 }],
  ['有人从很远的地方带来口信', 'news', 7, { cx: 215, cy: 148, z: 1.05 }],
  ['是兄弟拿鹤那边的事', 'news', 6, { cx: 226, cy: 158, z: 1.9 }],
  ['最后一个叫彼土利', 'girl', 8, { cx: 206, cy: 154, z: 1.25 }],
  ['利百加还不知道有一个人叫以撒', 'girl', 7, { cx: 200, cy: 172, z: 2.1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { helper: { ...FOLK.brother2, beard: 0, gown: 0 }, girl: { ...FOLK.rebekah, wrap: null, bun: 0 } });
  const { person, poly, limb, box, oval, glow, fade, put, lens, sky, flat, tent, sheep, well, jar, bush, rock, blaze, dust, donkey, camel, above, altar, stars, ridge, house, palm } = S;
  /** 慢镜头：到位以后还一直很慢地往前推 */
  const slow = (p, now, s) => { const v = S.cam(p, now); v.z *= 1 + 0.009 * Math.max(0, s); return v; };
  const dark = (a, c = '14,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 3900, 2300); } };
  const shade = (x, y, w = 22) => oval(x, y + 1, w, 4, 'rgba(40,26,40,.2)');
  const man = (who, x, y, o) => { shade(x, y); person(who, x, y, o); };
  const ground = (y, c, d, o = 0) => { flat(y, c); for (let n = 0; n < 30; n++) oval(-300 + RN[n + o] * 1050, y + 12 + RN[n + 40 + o] * 90, 10, 2.4, d); };
  const A = 'abraham', I = 'isaac', IK = 0.84;
  /** 一捆柴，中心 (x, y) */
  const faggot = (x, y, k = 1, rot = 0) => put(x, y, k, () => { for (let n = 0; n < 7; n++) { const u = -9 + (n % 4) * 6, w = n > 3 ? -5 : 2; limb([[-24 + (n * 5) % 7, w + u * 0.4], [24 - (n * 3) % 8, w + u * 0.4 - 1]], n % 2 ? '#7a5236' : '#96683f', 5); oval(24 - (n * 3) % 8, w + u * 0.4 - 1, 2.2, 2.4, '#d6ab78'); } for (const u of [-11, 10]) limb([[u, -9], [u + 1, 8]], '#e0c890', 2.6); }, rot);
  /** 带火的陶碗，提在手里：手在 (x, y)；wind 火往后歪 */
  const firepot = (x, y, k, now, wind = 0) => put(x, y, k, () => { glow(0, 10, 30, 0.3, '255,170,90'); limb([[-7, 14], [0, 0], [7, 14]], '#5a3a2a', 1.6); g.save(); g.translate(0, 14); g.transform(1, 0, wind * 0.9, 1, 0, 0); for (const [q, c] of [[1, '#e8602c'], [0.72, '#f59a3a'], [0.4, '#ffe19a']]) { const h = (17 + Math.sin(now * 8) * 1.6) * q, w = 7 * q, t = Math.sin(now * 5 + q) * 1.4; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w, -h * 0.5, t, -h); g.quadraticCurveTo(w, -h * 0.5, w, 0); g.closePath(); g.fillStyle = c; g.fill(); } g.restore(); poly([[-10, 12], [10, 12], [6, 25], [-6, 25]], '#8f4a2a'); limb([[-10, 12], [10, 12]], '#d08a54', 2.4); });
  /** 刀：柄在 (x, y)，往前伸 */
  const knife = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[4, -2.6], [26, -3.4], [33, 0.6], [4, 3]], '#cfd4d6'); limb([[5, 2.4], [30, 0.8]], '#8e979c', 1.2); limb([[-7, 0], [4, 0]], '#5a3a2a', 5); }, rot);
  const tamarisk = (x, y, k, now, nt = 0) => { const c = nt ? ['#3f5a62', '#4f6c70', '#6f5f78'] : ['#7f9c82', '#9db594', '#c9a0a0'], b = nt ? '#2f2636' : '#6b4a3a'; put(x, y, k, () => {
    limb([[0, 0], [-4, -40], [5, -78], [0, -108]], b, 8); limb([[-3, -44], [-20, -104]], b, 5); limb([[4, -62], [24, -108]], b, 5);
    for (let n = 0; n < 26; n++) { const t = Math.PI * (0.04 + 0.92 * (n / 25)), r = 44 + RN[n] * 34, w = Math.sin(now * 0.9 + n) * 3, bx = -Math.cos(t) * 26, by = -96 - Math.sin(t) * 22, ex = -Math.cos(t) * r + w, ey = -92 - Math.sin(t) * r * 0.92 + 16; g.beginPath(); g.moveTo(bx * 0.5, by + 14); g.quadraticCurveTo(bx * 1.6, by - 18, ex, ey); g.strokeStyle = c[n % 2]; g.lineWidth = 8.5; g.lineCap = 'round'; g.stroke(); limb([[ex, ey], [ex - Math.cos(t) * 5 + w * 0.6, ey + 15]], c[n % 3], 5); }
    for (let n = 0; n < 9; n++) oval(-32 + n * 8, -108 - RN[n + 7] * 26, 14, 11, c[n % 2]); }); };
  /** 躺着的以撒，头朝左；(x, y) 是脚 */
  const asleep = (x, y, k, o = {}) => put(x, y, k, () => person(I, 0, 0, o), -Math.PI / 2);
  /** 走路的一队：亚伯拉罕、以撒、驴、两个仆人，往右；x 是亚伯拉罕 */
  const party = (x, Y, k, now, wood = 1, son = 1) => { const st = now * 5; person('helper', x - 158 * k, Y(x - 158 * k), { k: 0.94 * k, step: st + 2 }); person('servant', x - 122 * k, Y(x - 122 * k), { k: 0.94 * k, step: st + 1, h1: [24, -56] }); donkey(x - 78 * k, Y(x - 78 * k), 1.06 * k, now, { load: 1, go: 1 }); if (wood) faggot(x - 80 * k, Y(x - 80 * k) - 52 * k, 0.8 * k); if (son) person(I, x - 26 * k, Y(x - 26 * k), { k: IK * k, step: st + 3 }); person(A, x + 14 * k, Y(x + 14 * k), { k, step: st, h1: [20, -58] }); limb([[x + 34 * k, Y(x) - 60 * k], [x + 35 * k, Y(x + 35 * k)]], '#7a4f34', 3 * k); };

  return {
    /** 别是巴：长大了的树，长大了的以撒 */
    day({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: [330, 32, 17], hills: ['#a9a08c', '#968b70'] });
      lens(v, 1, () => { ground(220, '#c8a76c', 'rgba(110,80,50,.16)'); tent(20, 228, 1.8); well(400, 240, 1.1); for (const [x, y, f] of [[330, 234, 1], [360, 246, -1], [440, 252, -1], [306, 250, 1]]) sheep(x, y, 0.85, now, '#f2ead9', f, 0.9); oval(240, 251, 30, 5, '#96703f'); tamarisk(240, 251, 1.18, now); man(A, 150, 250, { nod: 0.05, h1: [30, -72] }); man(I, 192, 252, { k: IK, face: -1, nod: -0.04 + Math.sin(now) * 0.03, h1: [14, -46] }); });
    },
    /** 夜里的声音 */
    night({ now, p, s }) {
      const v = slow(p, now, s); sky('night', v, now, { sun: [350, 34, 13], hills: ['#2b3060', '#232650'] });
      lens(v, 1, () => {
        ground(220, '#37334f', 'rgba(14,10,34,.28)'); tent(100, 236, 2.3, 0.55); if (p.light > 0.02) above(262, 208, p.light, now);
        // 门里睡着的以撒
        poly([[93, 236], [187, 236], [183, 214], [99, 214]], '#5a4338'); const b = Math.sin(now * 1.3) * 0.012; put(177, 226, 0.6, () => person(I, 0, 0, { h1: [10, -52], nod: b * 2 }), -Math.PI / 2 + b * 0.3); poly([[136, 215 + b * 60], [178, 217], [180, 230], [134, 230]], '#8a5a5a'); limb([[138, 219], [178, 221]], '#c9946a', 2); if (p.inn > 0.02) glow(140, 220, 60, 0.7 * p.inn, '255,240,200');
        tamarisk(372, 244, 1.05, now, 1); const u = p.gone > 0.5 ? 0 : p.up;
        man(A, 262, 249, { face: p.gone > 0.5 ? -1 : 1, nod: p.gone > 0.5 ? 0.06 : lerp(0.06, -0.42, Math.max(u, p.light * 0.6)), h1: u > 0.4 && p.light < 0.95 ? [18, -58] : undefined });
      });
    },
    get nightLate() { return this.night; },
    /** 清早：备驴、劈柴、动身 */
    pack({ now, p, s }) {
      const v = slow(p, now, s); sky('dawn', v, now, { sun: null, hills: ['#6f5a80', '#5a4870'] });
      lens(v, 1, () => {
        ground(220, '#8f7068', 'rgba(50,30,50,.2)'); tent(20, 230, 1.9); tamarisk(486, 240, 1, now, 0.5);
        const ch = p.chop > 0.5, all = p.all > 0.5, sad = p.saddle > 0.4 && !ch && !all;
        donkey(296, 247, 1.15, now, { load: p.saddle > 0.4 || ch || all ? 1 : 0 }); if (all) faggot(294, 190, 0.9);
        // 柴堆和木墩
        box(146, 236, 34, 16, '#6d4a34', 4); oval(163, 236, 17, 4.4, '#c79a68'); for (let n = 0; n < 8; n++) limb([[188 + (n % 4) * 9, 251 - Math.floor(n / 4) * 6], [214 + (n % 4) * 7, 253 - Math.floor(n / 4) * 6]], n % 2 ? '#96683f' : '#7a5236', 5);
        if (ch) { const c = ((now * 0.42) % 1 + 1) % 1, up = c < 0.6 ? ramp(c, 0, 0.55) : 1 - ramp(c, 0.6, 0.7), hx = lerp(38, 20, up), hy = lerp(-34, -98, up); man(A, 112, 250, { lean: lerp(0.4, 0.02, up), nod: 0.14, h1: [hx, hy], h2: [hx - 6, hy + 3] }); const ax = 112 + hx, ay = 250 + hy, t = lerp(0.25, -1.5, up); put(ax, ay, 1, () => { limb([[-9, 0], [26, 0]], '#6b4a30', 3.6); poly([[21, -3], [31, -4], [33, 11], [20, 9]], '#8e979c'); }, t); if (up < 0.4) { limb([[156, 234], [150, 222]], '#b0814f', 6); limb([[170, 234], [177, 223]], '#b0814f', 6); } else limb([[163, 234], [163, 212]], '#a8784a', 9); }
        if (sad) { man(A, 252, 250, { lean: 0.16, h1: [36, -58 + Math.sin(now * 1.6) * 3], h2: [32, -50] }); }
        if (all) { man(A, 366, 249, { h1: [20, -58] }); limb([[386, 190], [387, 249]], '#7a4f34', 3); man(I, 222, 250, { k: IK, h1: [20, -50] }); man('servant', 122, 249, { k: 0.95, h1: [14, -46] }); man('helper', 86, 250, { k: 0.95 }); }
        if (!ch && !sad && !all) man(A, 200, 250, {});
      });
    },
    /** 路上。画面跟着人，山和地往后退。第一天近中午，第二天天色低 */
    way({ now, p, s, B }) {
      const v = slow(p, now, s), two = p.d > 0.5, W = 1200, X = (x, d) => ((((x - now * 17 * d) % W) + W) % W) - 420; sky(two ? 'dusk' : 'noon', v, now, { sun: two ? [84, 140, 20] : [260, 26, 18], hills: null });
      lens(v, 0.3, () => ridge(196, 44, two ? '#7a5078' : '#c4ab98', 0.009, now * 0.012)); lens(v, 0.5, () => ridge(208, 28, two ? '#65406a' : '#b3947a', 0.013, 3 + now * 0.03));
      lens(v, 1, () => { flat(222, two ? '#9a6656' : '#c9a474'); poly([[-1600, 240], [2000, 240], [2000, 264], [-1600, 264]], two ? '#b07a60' : '#ddbd8c'); for (let n = 0; n < 18; n++) { const x = X(n * 66, 1), y = n % 2 ? 232 : 274 + RN[n] * 34; if (n % 3) oval(x, y, 11, 2.8, two ? '#85543f' : '#b08a5a'); else (two ? rock(x, y, 0.7, '#8a5f58', '#704a48') : bush(x, y, 0.5, '#98995f')); } party(262, () => 252, 1, now); dust(256, now, 0.12); });
    },
    get way2() { return this.way; },
    /** 夜里的火；以撒靠着父亲 */
    camp({ now, p, s }) {
      const v = slow(p, now, s); sky('night', v, now, { sun: null, hills: ['#262b58', '#1f2248'] });
      lens(v, 1, () => { ground(220, '#2d2a46', 'rgba(10,8,28,.3)'); donkey(330, 236, 0.9, now, { face: -1 }); faggot(296, 244, 0.8); for (const [w, x] of [['servant', 420], ['helper', 440]]) put(x, 262 - (x - 420) * 0.6, 0.8, () => person(w, 0, 0, {}), Math.PI / 2, 1); blaze(236, 250, 26, 30, now); for (const [a, b] of [[218, 254], [222, 248]]) limb([[a, 252], [b, 251]], '#3a2620', 5); glow(180, 230, 120, 0.3, '255,170,100'); shade(160, 250, 40);
        person(I, 128, 250, { k: IK, sit: 1, seat: 11, legs: 'cross', lean: 0.36, nod: 0.5 + Math.sin(now * 1.2) * 0.015, h1: [20, -16], h2: [15, -14] }); person(A, 164, 250, { sit: 1, seat: 11, legs: 'cross', lean: 0.05, nod: 0.18, h1: [24, -18], h2: [-24, -36] }); });
    },
    /** 第三天：远远的那座山 */
    far({ now, p, s }) {
      const v = slow(p, now, s), u = p.stop; sky('dawn', v, now, { sun: [346, 104, 16], hills: null });
      lens(v, 0.25, () => { ridge(206, 20, '#a07890', 0.012, 1); poly([[196, 212], [262, 138], [286, 124], [306, 132], [334, 160], [404, 212]], '#8a6484'); poly([[286, 124], [306, 132], [334, 160], [404, 212], [312, 212], [298, 164]], '#775474'); }); lens(v, 0.5, () => ridge(212, 18, '#8d6470', 0.014, 2));
      lens(v, 1, () => { ground(226, '#b98a68', 'rgba(90,50,56,.18)'); const x = lerp(120, 206, u), st = u > 0.97; const step = st ? null : now * 5; person('helper', x - 176, 252, { k: 0.94, step }); person('servant', x - 138, 251, { k: 0.94, step: st ? null : now * 5 + 1, h1: [24, -56] }); donkey(x - 92, 251, 1.06, now, { load: 1, go: st ? 0 : 1 }); faggot(x - 94, 199, 0.8); man(I, x - 40, 252, { k: IK, step: st ? null : now * 5 + 2 }); man(A, x, 251, { step, nod: -0.16 * u, h1: [20, -58] }); limb([[x + 20, 192], [x + 21, 251]], '#7a4f34', 3); });
    },
    /** 留下驴和仆人，两个人往山上去 */
    part({ now, p, s }) {
      const v = slow(p, now, s), w = p.wood > 0.5, tk = p.take > 0.5, u = p.go; sky('day', v, now, { sun: [96, 40, 16], hills: ['#b3a694', '#a39480'] });
      lens(v, 0.6, () => { poly([[210, 230], [300, 150], [380, 86], [430, 60], [470, 74], [560, 150], [700, 230]], '#a08a7c'); poly([[430, 60], [470, 74], [560, 150], [700, 230], [500, 230], [452, 130]], '#8b7568'); });
      lens(v, 1, () => {
        ground(222, '#c4a075', 'rgba(110,70,50,.17)'); poly([[250, 262], [330, 262], [470, 214], [452, 212], [350, 230]], '#dcbf92'); rock(20, 236, 1);
        man('servant', 50, 247, { h1: [22, -56] }); donkey(92, 248, 1.1, now, { load: 1 }); if (!w) faggot(92, 194, 0.9); man('helper', 8, 249, { k: 0.95 });
        const k = lerp(1, 0.42, u), y = lerp(249, 219, u), st = u > 0.03 ? now * 5 : null, ax = u > 0.03 ? lerp(238, 420, u) : w ? 188 : 178, ix = u > 0.03 ? lerp(210, 402, u) : 236, step1 = st === null ? null : st + 1;
        if (u <= 0.03) shade(ix, y); person(I, ix, y + 1, { k: IK * k, face: u > 0.03 ? 1 : -1, step: step1, lean: w ? 0.18 : 0, nod: w ? 0.02 : 0.05, h1: w ? [12, -78] : undefined }); if (w) faggot(ix + (u > 0.03 ? -13 : 13) * k, y - 66 * k, 0.86 * k, (u > 0.03 ? -1 : 1) * 1.1);
        if (u <= 0.03) shade(ax, y); person(A, ax, y, { k, face: tk || w || u > 0.03 ? 1 : -1, step: st, nod: tk ? 0.25 : 0.05, lean: w && !tk ? 0.12 : 0, h1: u > 0.03 ? [22, -46] : tk ? [24, -52] : w ? [38, -70] : [30, -62], h2: tk && u <= 0.03 ? [-14, -44] : w && !tk ? [34, -58] : undefined });
        if (tk) { if (u > 0.03) firepot(ax + 22 * k, y - 46 * k, 0.9 * k, now); else { firepot(ax + 24, y - 52, 0.9, now); knife(ax - 14, y - 44, 0.95, 1.9); } }
      });
    },
    /** 上山：近的。地顺着坡往后退，两个人一直走 */
    climb({ now, p, s }) {
      const v = slow(p, now, s), Y = (x) => 246 - (x - 200) * 0.16; sky('day', v, now, { sun: [110, 34, 15], hills: null }); lens(v, 0.3, () => ridge(236, 26, '#a9a39c', 0.012, 2 + now * 0.01)); lens(v, 0.55, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 226 - (x - 200) * 0.1 - 8 * Math.sin(x * 0.02 + now * 0.1)]); q.push([1900, 900]); poly(q, '#b39c80'); });
      lens(v, 1, () => {
        poly([[-1500, 1200], [-1500, Y(-1500) - 4], [1900, Y(1900) - 4], [1900, 1200]], '#a98a66'); const W = 760; for (let n = 0; n < 24; n++) { const x = ((((n * 61 - now * 15) % W) + W) % W) - 180, o = n % 3 ? 10 + RN[n] * 60 : -2; if (n % 3) oval(x, Y(x) + o, 9, 2.6, '#8d7050'); else if (n % 2) rock(x, Y(x) + o, 0.42 + RN[n] * 0.3); else limb([[x, Y(x)], [x - 5 - p.wind * 9, Y(x) - 15]], '#8b8a55', 2.6); }
        const w = p.wind, ax = 238, ix = 172, st = now * 4.2; 
        person(I, ix, Y(ix) + 2, { k: IK, step: st + 1.4, lean: 0.2, nod: -0.06, h1: [12, -78] }); faggot(ix - 11, Y(ix) - 58, 0.9, -1.05);
        person(A, ax, Y(ax) + 2, { step: st, lean: 0.12, nod: 0.02 + 0.03 * Math.sin(now * 0.7) - p.near * 0.05, h1: [25, -54], h2: [-16, -46] }); knife(ax - 15, Y(ax) - 44, 0.9, 2); firepot(ax + 25, Y(ax) - 52 + Math.sin(st * 2) * 0.8, 0.95, now, -w);
        if (w > 0.05) for (let n = 0; n < 10; n++) { const u = (((RN[n] + now * 0.5) % 1) + 1) % 1, x = 420 - u * 480, y = 100 + RN[n + 9] * 130; limb([[x, y], [x - 34, y + 4]], `rgba(255,248,226,${0.5 * w * Math.sin(Math.PI * u)})`, 1.6); }
      });
    },
    /** 上山：最远的。两个小小的人在一整座山上 */
    slope({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: [70, 30, 14], hills: ['#a9a39c', '#9b9088'], y: 226 });
      lens(v, 1, () => {
        const P = [[-1500, 900], [-1500, 268], [-60, 262], [60, 236], [150, 190], [230, 140], [290, 88], [330, 66], [368, 74], [430, 130], [540, 200], [1900, 250], [1900, 900]]; poly(P, '#b0926e'); poly([[330, 66], [368, 74], [430, 130], [540, 200], [1900, 250], [1900, 900], [420, 900], [380, 180], [342, 110]], '#96795a');
        for (let n = 0; n < 16; n++) { const x = 60 + n * 24, y = 262 + RN[n] * 40 - n * 3; limb([[x, y], [x + 20, y - 9], [x + 34, y - 8]], 'rgba(90,60,44,.25)', 2.4); } for (const [x, y, k] of [[96, 240, 0.5], [262, 170, 0.4], [410, 160, 0.4], [340, 84, 0.3]]) bush(x, y, k, '#8b8f5c'); rock(200, 226, 0.7); rock(314, 128, 0.5);
        const Y = (x) => { for (let i = 2; i < 8; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], cl((x - P[i][0]) / (P[i + 1][0] - P[i][0]))); return 66; }; const x = lerp(140, 232, cl(s / 10)), k = 0.27, st = now * 4.2;
        person(I, x, Y(x) + 2, { k: IK * k, step: st + 1.4, lean: 0.24, h1: [12, -78] }); faggot(x - 3, Y(x) - 15, 0.26, -1); person(A, x + 15, Y(x + 15) + 2, { k, step: st, lean: 0.14, h1: [24, -54] }); glow(x + 22, Y(x + 22) - 10, 9, 0.7, '255,180,90');
      });
    },
    /** 山顶：坛在中间偏右，灌木丛在左边，亚伯拉罕背后 */
    top({ now, p, s, B }) {
      const v = slow(p, now, s), done = B.set === 'topDone', lay = p.lay > 0.5, kn = p.knife, fr = p.free; sky(done ? 'dusk' : 'day', v, now, { sun: done ? [330, 150, 18] : [330, 40, 15], hills: done ? ['#8a5f7c', '#754c6a'] : ['#a9a7ac', '#9a9290'], y: 232 });
      lens(v, 0.7, () => ridge(240, 12, done ? '#80545c' : '#a5927e', 0.02, 1));
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 330], [-240, 290], [-80, 246], [60, 234], [340, 234], [470, 250], [640, 300], [1900, 340], [1900, 900]], done ? '#9a6a54' : '#b8986f'); for (let n = 0; n < 20; n++) oval(-60 + RN[n] * 460, 246 + RN[n + 30] * 50, 9, 2.4, 'rgba(80,50,44,.18)'); rock(396, 244, 0.8); 
        // 灌木丛和公绵羊
        const sh = p.ram > 0.3 && !done ? Math.sin(now * 9) * 2.4 * (0.5 + 0.5 * Math.sin(now * 1.7)) : 0;
        for (const [a, b, c, d] of [[34, 246, 22, 200], [40, 246, 44, 190], [46, 246, 66, 204], [38, 240, 12, 214], [44, 232, 26, 206], [48, 238, 78, 220]]) limb([[a, b], [c + sh, d]], '#6b4d34', 3.2); for (let n = 0; n < 22; n++) { const q = n / 21, x = 12 + q * 78, y = 206 - Math.sin(q * Math.PI) * 26 + (n % 3) * 9; if (x < 40 && y > 208) continue; oval(x + sh * (0.6 + RN[n]), y, 9, 6, n % 2 ? '#7f8f5a' : '#69784a', RN[n] * 3); }
        if (p.ram > 0.2 && !done) { put(0, 249, 1.5, () => { sheep(0, 0, 1, now, '#efe4cd', 1, 0.1); for (const o of [0, 5]) { g.beginPath(); g.arc(13 + o, -24, 6.6, Math.PI * 0.6, Math.PI * 2.1); g.strokeStyle = o ? '#d6b684' : '#a5845a'; g.lineWidth = 3.6; g.stroke(); } }, sh * 0.012); for (const [a, b, c, d] of [[46, 236, 10, 204], [44, 222, 16, 216], [36, 240, 28, 196]]) limb([[a, b], [c + sh, d]], '#6b4d34', 2.8); for (const [x, y] of [[8, 202], [16, 216], [29, 194], [38, 226]]) oval(x + sh, y, 7, 4.6, '#7f8f5a', 0.4); }
        // 坛、柴、绳子
        const st = p.stones, ax0 = 262; shade(ax0, 249, 46 * st + 4); const B0 = [[-50, -18, 34, 18], [-15, -19, 32, 19], [18, -18, 34, 18], [-44, -36, 40, 18], [-3, -37, 46, 19]]; B0.forEach(([a, b, c, d], n) => { const q = ramp(st, n * 0.17, n * 0.17 + 0.2); if (q > 0.02) box(ax0 + a, 248 + b, c, d, ['#9a8876', '#ab9883', '#8e7c6b', '#a5917c', '#b3a08a'][n], 5); else rock(320 + n * 17, 250 + (n % 2) * 5, 0.5); });
        if (p.wood > 0.1) { for (let n = 0; n < 6; n++) limb([[ax0 - 42 + n * 4, 209 - (n % 3) * 4], [ax0 + 38 - n * 3, 208 - (n % 3) * 4]], n % 2 ? '#7a5236' : '#96683f', 5); } else if (!done) faggot(320, 236, 0.95);
        if (done) { blaze(ax0, 204, 62, 54, now); for (let n = 0; n < 8; n++) { const t = (((now * 0.09 + n / 8) % 1) + 1) % 1; oval(ax0 + Math.sin(t * 5 + n) * 12 + t * 30, 170 - t * 190, 9 + t * 26, 7 + t * 18, `rgba(222,206,204,${0.24 * (1 - t)})`); } }
        if (p.light > 0.02) above(210, 206, p.light, now);
        // 以撒：先站着看，后来在坛上，后来站回地上
        const down = fr > 0.6; if (lay && !down) { const b = Math.sin(now * 1.6) * 0.008; put(ax0 + 40, 196, IK, () => { person(I, 0, 0, { h1: [9, -58], h2: [7, -56] }); for (const [u, w] of [[-58, 13], [-61, 13], [-26, 9], [-29, 9]]) limb([[-w, u], [w + 1, u - 1]], '#e6cf98', 2.4); }, -Math.PI / 2 + b); } else if (done) man(I, 196, 251, { k: IK, nod: 0.04 }); else if (down) { man(I, 222, 252, { k: IK, face: -1, nod: 0.2 }); limb([[236, 206], [252, 212], [248, 226], [262, 232]], '#e6cf98', 2.6); } else if (!lay) man(I, st > 0.03 ? 344 : 196, 251, { k: IK, face: st > 0.03 ? -1 : 1, nod: 0.08 });
        // 亚伯拉罕；平放的刀和火在他脚边的石头上
        rock(138, 251, 0.62, '#a08a74', '#86725e'); if (!done) firepot(106, 226, 0.95, now); const kd = kn > 0.5 && kn < 1.5; if (!kd && !done) knife(124, 235, 0.95, 0.05);
        const build = st > 0.03 && st < 0.99, up = p.up, x = done ? 160 : down ? 184 : 196; if (done) man(A, 146, 250, { nod: 0.06 }); else if (kd) { man(A, 186, 250, { nod: lerp(0.24, -0.4, up), h1: [15, -46] }); knife(201, 206, 0.95, 1.45); }
        else if (kn > 1.5 && !down) man(A, 186, 250, { face: p.ram > 0.4 ? -1 : 1, nod: p.ram > 0.4 ? -0.06 : -0.35 * up, h1: [10, -40] });
        else if (down) man(A, 186, 250, { nod: 0.24, lean: 0.12, h1: [30, -56], h2: [26, -50] });
        else if (build) { const q = Math.sin(now * 1.8); man(A, 200, 250, { lean: 0.44 + q * 0.06, nod: 0.12, h1: [36, -42 + q * 4], h2: [32, -36 + q * 4] }); box(232, 196 + q * 5, 22, 13, '#b3a08a', 4); }
        else man(A, lay ? 186 : st > 0.5 ? 200 : 232, 250, { nod: lay ? 0.26 : 0.1, lean: st > 0.5 && !lay ? 0.3 : 0, h1: st > 0.5 && !lay ? [36, -46 + Math.sin(now * 1.5) * 2] : undefined, h2: st > 0.5 && !lay ? [32, -42] : undefined });
      });
    },
    get topDone() { return this.top; },
    /** 星空下的山顶；on 时远处一片片地上的灯一盏盏亮起来 */
    heaven({ now, p, s }) {
      const v = slow(p, now, s); this.starry(v, now);
      lens(v, 0.4, () => { ridge(214, 24, '#34315f', 0.011, 1); if (p.on > 0) for (let n = 0; n < 60; n++) oval(-220 + RN[n + 300] * 860, 206 + RN[n + 380] * 14, 1.3, 1.1, `rgba(255,214,140,${ramp(p.on, RN[n] * 0.7, RN[n] * 0.7 + 0.3)})`); }); lens(v, 0.6, () => { ridge(234, 18, '#29264f', 0.014, 3); if (p.on > 0) for (let n = 0; n < 60; n++) oval(-220 + RN[n + 100] * 860, 226 + RN[n + 180] * 22, 1.8, 1.5, `rgba(255,206,126,${ramp(p.on, RN[n + 9] * 0.7, RN[n + 9] * 0.7 + 0.3)})`); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 420], [-200, 330], [20, 262], [110, 246], [270, 246], [350, 268], [560, 330], [1900, 420], [1900, 900]], '#3b2f4e'); rock(96, 250, 0.6, '#54446a', '#453758'); above(176, 208, 0.6, now); altar(276, 252, 0.8); for (let n = 0; n < 6; n++) oval(262 + n * 5.4, 223 - (n % 2) * 2, 2.6, 1.8, `rgba(255,${120 + n * 12},60,${0.6 + 0.3 * Math.sin(now * 2 + n)})`); glow(276, 222, 40, 0.35, '255,150,80'); man(A, 170, 252, { k: 0.8, nod: -0.36 }); man(I, 214, 253, { k: IK * 0.8, nod: -0.32 }); });
    },
    get lands() { return this.heaven; },
    starry(v, now) {
      S.wash(['#070a22', '#141b48', '#3a3a72', '#6a5a86']); lens(v, 0.2, () => { stars(1, now); for (let n = 0; n < 220; n++) { const x = -300 + RN[n] * 1000, y = -150 + RN[n + 220] * 330, r = 0.5 + RN[n + 100] * 0.9; oval(x, y, r, r, `rgba(255,248,226,${0.35 + 0.45 * RN[n + 7]})`); } for (let n = 0; n < 9; n++) { const x = -60 + n * 66, y = -40 + RN[n + 3] * 120, q = 3 + Math.sin(now * 1.4 + n) * 1.2; limb([[x - q, y], [x + q, y]], 'rgba(255,250,232,.8)', 0.8); limb([[x, y - q], [x, y + q]], 'rgba(255,250,232,.8)', 0.8); } });
    },
    /** 先是星，镜头往下，是海和沙。没有人 */
    shore({ now, p, s }) {
      const v = { ...slow(p, now, 0), cy: lerp(84, 170, ramp(s, 2.5, 8)) }; this.starry(v, now);
      lens(v, 0.7, () => { box(-1600, 176, 3600, 90, '#2f4a78'); for (let n = 0; n < 34; n++) { const x = -260 + RN[n] * 940, y = 182 + RN[n + 20] * 34; limb([[x, y], [x + 18 + Math.sin(now + n) * 5, y]], 'rgba(206,220,246,.4)', 1.4); } });
      lens(v, 1, () => { const w = Math.sin(now * 0.6) * 4, e = (o) => [[-1500, 900], [-1500, 212 + o], [-100, 206 + o], [80, 214 + o], [240, 203 + o], [400, 212 + o], [1900, 206 + o], [1900, 900]]; poly(e(w), '#d3dcea'); poly(e(w + 5), '#8f7f86'); for (let n = 0; n < 560; n++) { const x = -260 + RN[n] * 920, d = RN[(n * 7 + 41) % 600], y = 222 + d * d * 150; oval(x, y, 0.8 + d * 1.6, 0.7 + d, n % 3 ? 'rgba(250,232,200,.8)' : 'rgba(96,80,96,.6)'); } });
    },
    /** 山脚下：等着的仆人和驴；两个人从山上下来 */
    foot({ now, p, s }) {
      const v = slow(p, now, s), u = p.back; sky('day', v, now, { sun: [330, 104, 17], hills: ['#b3a694', '#a39480'] });
      lens(v, 0.6, () => { poly([[-300, 232], [-160, 150], [-70, 84], [-20, 62], [30, 76], [110, 150], [230, 232]], '#a08a7c'); });
      lens(v, 1, () => { ground(222, '#c4a075', 'rgba(110,70,50,.17)'); poly([[60, 262], [150, 262], [60, 226], [-10, 212], [-30, 214], [30, 232]], '#dcbf92'); donkey(300, 248, 1.1, now, { face: -1, load: 1 }); if (u < 0.3) { person('servant', 238, 250, { sit: 1, seat: 12, legs: 'cross', face: -1, nod: 0.1 }); } else man('servant', 238, 250, { face: -1, h1: [14, -48] }); man('helper', 350, 250, { face: -1, k: 0.95, nod: 0.04 });
        const q = cl(u), x = lerp(-8, 150, q), y = lerp(216, 250, q), k = lerp(0.45, 1, q), st = u < 0.98 ? now * 5 : null; if (u > 0.02) { person(A, x, y, { k, step: st, h1: [20, -56] }); limb([[x + 20 * k, y - 58 * k], [x + 21 * k, y]], '#7a4f34', 3 * k); } });
    },
    /** 回家的路，往左走 */
    home({ now, p, s }) {
      const v = slow(p, now, s), u = cl(s / 9); sky('day', v, now, { sun: [330, 60, 17], hills: ['#a9a08c', '#968b70'] });
      lens(v, 1, () => { const Y = (x) => 246 + 8 * Math.sin(x * 0.012), q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x) - 6]); q.push([1900, 900]); poly(q, '#b98a68'); for (let n = 0; n < 16; n++) { const x = -200 + n * 56; oval(x, Y(x) + 16 + RN[n] * 40, 11, 2.6, 'rgba(90,50,56,.2)'); } tamarisk(-20, 244, 0.8, now); tent(-90, 238, 1.1); g.save(); g.translate(400, 0); g.scale(-1, 1); party(lerp(120, 240, u), (x) => Y(400 - x), 0.72, now, 0, 0); g.restore(); });
    },
    /** 带口信的人 */
    news({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: [90, 34, 17], hills: ['#a9a08c', '#968b70'] });
      lens(v, 1, () => { ground(220, '#c8a76c', 'rgba(110,80,50,.16)'); tent(20, 228, 1.8); tamarisk(120, 238, 1.12, now); camel(374, 246, 1.1, now, { face: -1, load: 1 }); poly([[128, 246], [222, 246], [236, 260], [114, 260]], '#b8574a'); limb([[122, 253], [230, 253]], '#ecc07a', 2.2); person(A, 172, 252, { sit: 1, seat: 12, legs: 'cross', nod: 0.04 + Math.sin(now * 0.9) * 0.04, h1: [22, -24] }); man('man2', 264, 250, { face: -1, lean: 0.08, h1: [26, -60 + Math.sin(now * 2.4) * 7], h2: [18, -50 - Math.sin(now * 2.4) * 5] }); man(I, 112, 250, { k: 0.9, nod: 0.05 }); });
    },
    /** 很远的地方：井边的小姑娘 */
    girl({ now, p, s }) {
      const v = slow(p, now, s); sky('dusk', v, now, { sun: [320, 130, 19], hills: ['#a0627a', '#8a4f66'] });
      lens(v, 1, () => { ground(220, '#b97f5a', 'rgba(90,44,50,.18)'); house(-10, 222, 1.2, 1); house(80, 218, 0.95, 1); house(420, 222, 1.1, 1); palm(350, 226, 1.1, now); well(256, 250, 1.3); man('girl', 188, 251, { k: 0.66, lean: 0.12, nod: 0.12, h1: [28, -54], h2: [24, -48] }); jar(212, 226 + Math.sin(now * 1.2) * 2, 0.62); jar(156, 254, 0.7); });
    },
    /** 帐篷门口坐着的撒拉，灯，天快黑 */
    last({ now, p, s }) {
      const v = slow(p, now, s); sky('dusk', v, now, { sun: [330, 160, 18], hills: ['#7a4f6e', '#633f60'] });
      lens(v, 1, () => { ground(220, '#8f5f56', 'rgba(50,24,44,.2)'); tent(130, 236, 2.3, 0.6); tamarisk(350, 246, 1.1, now, 1); person('sarah', 172, 246, { sit: 1, seat: 11, legs: 'cross', nod: 0.3 + Math.sin(now * 0.8) * 0.02, h1: [20, -18], h2: [15, -16] }); man(A, 262, 249, { face: -1, nod: 0.12, h1: [18, -52] }); limb([[243, 196], [242, 249]], '#7a4f34', 3); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
