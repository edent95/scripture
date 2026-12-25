// 《但以理书》第 8 章，「讲成故事」的写法：但以理在异象里站在书珊的河边，看公山羊撞倒公绵羊，看一只小角长到星星那里。有人讲给他听了，他还是病了好几天，然后起来办事。
// 羊照字面画；加百列和圣者只画成光。名字只用经文自己说出来的那几个。人物长相在 bible-stage.js，屋子在 babylon-stage.js。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, babylonStage } from './babylon-stage.js';

const START = {
  home: { cx: 150, cy: 160, z: 1.3, up: 0, dream: 1, nod: 0 },
  bank: { cx: 200, cy: 140, z: 0.85, turn: 0, look: 0, ram: 0, butt: 0, big: 1, run: 0, dot: 0, goat: 0, hit: 0, down: 0, gx: -700 },
  horns: { cx: 200, cy: 150, z: 1, great: 1, four: 0, small: 0 },
  high: { cx: 200, cy: 130, z: 0.9, grow: 0, dark: 0, fall: 0 },
  altar: { cx: 200, cy: 150, z: 1.1, fire: 1, down: 0 },
  river: { cx: 200, cy: 145, z: 1, voices: 0, gab: 0, gx: 40, fall: 0, day: 0 },
  after: { cx: 200, cy: 145, z: 1.1, voices: 0, gab: 1, gx: 190, fall: 0, day: 0 },
  count: { cx: 200, cy: 130, z: 0.8 },
  two: { cx: 200, cy: 150, z: 1, m: 0 },
  realm: { cx: 200, cy: 150, z: 0.95, one: 1, four: 0 },
  king: { cx: 200, cy: 150, z: 1.1, k: 0.6, light: 0, gone: 0 },
  stone: { cx: 200, cy: 150, z: 1.1, x: 0 },
  sick: { cx: 150, cy: 160, z: 1.2, up: 0, tray: 0, day: 0.5 },
  work: { cx: 200, cy: 150, z: 1.1, hand: 0 },
  wall: { cx: 200, cy: 130, z: 0.9, w: 0 },
  scroll: { cx: 160, cy: 160, z: 1.3, day: 1.6 },
};
export const BEATS = chain(START, [
  ['伯沙撒作王第三年', 'home', 7, { cx: 180, cy: 150, z: 1.15 }],
  ['自己已经在书珊了', 'bank', 8, { cx: 220, cy: 130, z: 0.78 }],
  ['脚边有流水的声音', 'bank', 7, { cx: 330, cy: 160, z: 1.6, look: 1 }],
  ['有一只公绵羊站在河边', 'bank', 7, { cx: 260, cy: 150, z: 1, ram: 1, look: 0 }],
  ['那更高的是后长出来的', 'bank', 7, { cx: 178, cy: 130, z: 1.9, ram: 1 }],
  ['往西撞，往北撞，往南撞', 'bank', 8, { cx: 170, cy: 152, z: 0.95, butt: 1, run: 1 }],
  ['它随着自己的心意行事', 'bank', 7, { cx: 200, cy: 128, z: 0.85, butt: 0, big: 1.28 }],
  ['西边的天底下出现了一个小点', 'bank', 7, { cx: -60, cy: 130, z: 1.05, dot: 1, run: 3 }],
  ['脚不沾地', 'bank', 8, { cx: -90, cy: 138, z: 0.9, goat: 1, gx: -120 }],
  ['长着一只显眼的大角', 'bank', 7, { cx: -72, cy: 110, z: 1.9, goat: 1, gx: -110 }],
  ['使足了劲向它冲去', 'bank', 6, { cx: 60, cy: 146, z: 1, goat: 1, gx: 40 }],
  ['两只角都断了', 'bank', 6, { cx: 140, cy: 132, z: 1.4, goat: 1, gx: 78, hit: 1 }],
  ['公绵羊倒在地上', 'bank', 7, { cx: 170, cy: 158, z: 1.15, goat: 1, gx: 70, hit: 1, down: 1 }],
  ['也没有谁能从公绵羊那里', 'bank', 7, { cx: 330, cy: 160, z: 1.7, look: 1 }],
  ['公山羊是最大的了', 'horns', 7, { cx: 200, cy: 146, z: 0.85 }],
  ['那只大角折断了', 'horns', 7, { cx: 232, cy: 86, z: 1.7, great: 0 }],
  ['朝着天的四方', 'horns', 7, { cx: 232, cy: 90, z: 1.5, great: 0, four: 1 }],
  ['又长出一只小的', 'horns', 8, { cx: 246, cy: 70, z: 2, small: 1, four: 1, great: 0 }],
  ['它一直长到了天上', 'high', 8, { cx: 200, cy: 60, z: 0.8, grow: 1, fall: 1 }],
  ['连圣所的根基也抛倒了', 'altar', 8, { cx: 200, cy: 146, z: 1.05, fire: 0, down: 1 }],
  ['它把真理抛在地上', 'high', 7, { cx: 200, cy: 150, z: 1.05, grow: 1, fall: 1, dark: 1 }],
  ['黑下来的天底下', 'river', 6, { cx: 280, cy: 150, z: 1.35 }],
  ['有一位圣者在问另一位', 'river', 8, { cx: 190, cy: 120, z: 0.85, voices: 1 }],
  ['到两千三百个晚上和早晨', 'count', 9, { cx: 200, cy: 136, z: 0.95 }],
  ['可是他不明白', 'river', 6, { cx: 292, cy: 156, z: 1.9, voices: 0 }],
  ['亮得他不敢细看', 'river', 7, { cx: 180, cy: 142, z: 1, gab: 1, gx: 60 }],
  ['使这个人明白这个异象', 'river', 8, { cx: 180, cy: 132, z: 0.85, voices: 1, gab: 1 }],
  ['加百列朝他走过来', 'river', 7, { cx: 230, cy: 160, z: 1.3, gx: 180, fall: 1, voices: 0 }],
  ['这个异象是关乎末期的', 'river', 7, { cx: 250, cy: 176, z: 1.7, gx: 190, fall: 1 }],
  ['扶他站起来', 'after', 7, { cx: 240, cy: 152, z: 1.4, gx: 214, day: 0.2 }],
  ['就是玛代和波斯的诸王', 'two', 8, { cx: 200, cy: 150, z: 0.95, m: 0 }],
  ['就是希腊的王', 'two', 8, { cx: 200, cy: 142, z: 1.05, m: 1 }],
  ['坐在王位上的还是巴比伦的伯沙撒', 'wall', 7, { cx: 290, cy: 150, z: 1.5 }],
  ['大角断了，长出四只', 'realm', 8, { cx: 200, cy: 146, z: 0.85, one: 0, four: 1 }],
  ['还有那只小角', 'king', 7, { cx: 200, cy: 150, z: 1.15, k: 1 }],
  ['他的力量很大', 'king', 7, { cx: 200, cy: 128, z: 0.75, k: 1.7 }],
  ['不经人手就被折断', 'king', 8, { cx: 200, cy: 146, z: 1.05, k: 1.7, light: 1, gone: 1 }],
  ['梦里有一块石头', 'stone', 7, { cx: 190, cy: 158, z: 1.3, x: 1 }],
  ['你要把这个异象封起来', 'after', 7, { cx: 230, cy: 148, z: 1.25, day: 0.6, gx: 190 }],
  ['河不见了', 'sick', 7, { cx: 190, cy: 150, z: 1.1 }],
  ['饭端上来，又端下去', 'sick', 7, { cx: 160, cy: 160, z: 1.4, tray: 1, up: 0.5 }],
  ['后来他起来了', 'work', 7, { cx: 200, cy: 146, z: 1 }],
  ['桌上的泥板堆得老高', 'work', 7, { cx: 170, cy: 166, z: 1.8, hand: 1 }],
  ['他还是惊讶', 'work', 7, { cx: 150, cy: 150, z: 2.4, hand: 1 }],
  ['有一只手在宫里的墙上写了字', 'wall', 8, { cx: 190, cy: 122, z: 0.95, w: 1 }],
  ['在一卷旧书里', 'scroll', 8, { cx: 146, cy: 170, z: 1.8 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, BABYLON_FOLK), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, sky, above } = S;
  const old = (x, y, o) => person('danielold', x, y, o);
  /** 弯角：从 (0,0) 往上长 h，往后弯 */
  const horn = (x, y, h, c = '#d9c08c', d = '#a88c58', w = 7, bend = -0.35, rot = 0) => put(x, y, 1, () => { g.beginPath(); g.moveTo(-w, 3); g.quadraticCurveTo(-w * 1.1 + h * bend * 0.3, -h * 0.6, h * bend, -h); g.quadraticCurveTo(w * 0.9 + h * bend * 0.2, -h * 0.55, w, 3); g.closePath(); g.fillStyle = c; g.fill(); for (let n = 1; n < 5; n++) { const u = n / 6; limb([[-w * (1 - u) + h * bend * u * u, -h * u], [w * (1 - u) + h * bend * u * u, -h * u + 2]], d, 2); } }, rot);
  const legs = (us, y0, c, w, now, go) => us.forEach((u, i) => { const q = go ? Math.sin(now * 8 + i * 1.7) * 15 : 0; limb([[u, y0], [u + q * 0.5, y0 * 0.5], [u + q, -4]], c, w); limb([[u + q, -3], [u + q + 4, -3]], '#4a3a34', w * 0.9); });
  /** 公绵羊，头朝右。low 低头去撞；hit 角断了；lie 倒下 */
  const ram = (x, y, k, now, { face = 1, low = 0, hit = 0, lie = 0, go = 0 } = {}) => put(x, y, k, () => {
    const c = '#efe4cb', d = '#d3c4a2', s = '#7a5c48', by = lerp(-56, -24, lie); if (lie < 0.5) legs([-30, 22], -40, s, 8, now, go); else limb([[-26, -8], [6, -4]], s, 8); for (const [u, v, r] of [[-34, 0, 20], [-16, -10, 22], [6, -10, 22], [24, -2, 20], [-8, 6, 28], [-26, 10, 18], [16, 10, 18]]) oval(u, by + v, r, r * 0.86, (u + v) % 3 ? c : d); if (lie < 0.5) legs([-22, 30], -40, '#8a6a54', 8, now + 0.6, go); else limb([[20, -8], [46, -4]], '#8a6a54', 8);
    put(44, by - 20 + low * 24 + lie * 12, 1, () => { oval(-12, 6, 18, 18, d); poly([[-14, -16], [8, -18], [30, 0], [28, 12], [2, 14]], s); oval(28, 6, 6, 6, '#5c4436'); limb([[-10, -8], [-24, -2]], '#8a6a54', 6); limb([[10, -6], [15, -5]], '#2a1c1a', 2.4); if (hit < 0.5) { horn(-7, -14, 38, '#bfa36a', '#8a6e40', 6.4, -0.95); horn(9, -15, 66, '#e8d4a2', '#a88c58', 7.6, -0.12); } else { poly([[-9, -14], [5, -14], [2, -24], [-3, -20], [-6, -25]], '#cdb27a'); poly([[2, -14], [15, -14], [12, -26], [7, -21], [4, -27]], '#e2cc98'); } }, low * 0.7 + lie * 0.35);
  }, 0, face);
  /** 公山羊，头朝右。great 大角还在多少；four 四只角；small 小角 */
  const goat = (x, y, k, now, { face = 1, go = 0, low = 0, great = 1, four = 0, small = 0 } = {}) => put(x, y, k, () => {
    const c = '#6b4a3c', d = '#523629', e = '#8a6450'; limb([[-44, -70], [-56, -84 + Math.sin(now * 3) * 3]], d, 8); legs([-32, 24], -46, d, 9, now, go); oval(-4, -62, 46, 23, c); for (let n = 0; n < 9; n++) poly([[-44 + n * 10, -52], [-34 + n * 10, -52], [-41 + n * 10 + Math.sin(now * 2 + n) * 2, -30 - (n % 2) * 6]], n % 2 ? c : d); legs([-24, 34], -46, c, 9, now + 0.7, go); limb([[28, -68], [48, -92]], c, 26);
    put(56, -100 + low * 22, 1, () => { poly([[-16, -14], [6, -18], [32, 4], [30, 16], [0, 14]], c); oval(30, 10, 6.6, 6.6, d); poly([[4, 13], [20, 15], [10, 38 + Math.sin(now * 2) * 2]], e); limb([[-12, -4], [-30, 2]], d, 6); limb([[10, -4], [16, -3]], '#f0dcb0', 2.6); if (great > 0.02) horn(4, -14, 74 * great, '#f0d89c', '#b8964e', 9, 0.12); if (great < 0.4 && four < 0.5) poly([[-5, -13], [13, -13], [10, -25], [5, -19], [0, -26]], '#f0d89c'); if (four > 0.02) { horn(-8, -13, 50 * four, '#e2cc98', '#a88c58', 6, -0.75); horn(0, -15, 56 * four, '#f0d89c', '#b8964e', 6, -0.28); horn(9, -14, 56 * four, '#e2cc98', '#a88c58', 6, 0.26); horn(17, -10, 50 * four, '#f0d89c', '#b8964e', 6, 0.72); } if (small > 0.02) { glow(26, -26, 30, 0.4 * small, '255,170,90'); horn(25, -7, 36 * small, '#d98a4a', '#9a5626', 4.6, 0.25); } }, low * 0.6);
  }, 0, face);
  /** 书珊的城堡和乌莱河；人站在 y 246 的岸上。n 暗下来多少 */
  const susa = (v, now, n = 0) => { sky(n > 0.6 ? 'night' : n > 0.3 ? 'dusk' : 'day', v, now, { sun: n > 0.6 ? null : [320, 34, 13], hills: n > 0.6 ? ['#1c2450', '#161c3e'] : ['#a8a08c', '#8f8f74'], y: 176 }); const q = (c) => Y.mix(c, '#1a2048', 0.78 * n);
    lens(v, 0.45, () => { box(150, 92, 330, 90, q('#d6b07c')); Y.teeth(150, 480, 92, q('#d6b07c'), 11); for (const [x, h] of [[142, 112], [250, 128], [352, 112], [452, 124]]) { box(x, 182 - h, 44, h, q('#c99d68')); Y.teeth(x, x + 44, 182 - h, q('#c99d68'), 9); box(x + 30, 182 - h, 14, h, 'rgba(80,50,40,.14)'); } box(150, 116, 330, 8, q('#3f8f8a')); box(288, 138, 34, 44, q('#6b4a36'), 14); for (let i = -7; i < 14; i++) S.palm(i * 118 + 20, 184, 0.5 + RN[i + 20] * 0.25, now); });
    lens(v, 0.8, () => { box(-1500, 178, 3400, 46, q('#5a9db4')); for (let i = 0; i < 40; i++) { const x = -800 + ((i * 97 + now * 12) % 2000); limb([[x, 186 + (i % 5) * 7], [x + 18, 186 + (i % 5) * 7]], n > 0.6 ? 'rgba(130,150,210,.4)' : 'rgba(230,244,246,.6)', 1.8); } });
    lens(v, 1, () => { flat(216, q('#a3a866')); box(-1500, 214, 3400, 5, q('#8a7a50')); for (let i = 0; i < 90; i++) { const x = -640 + i * 18, y = 226 + RN[i] * 66; limb([[x, y], [x - 2 + Math.sin(now + i) * 1.4, y - 9]], q(i % 2 ? '#7f8f4a' : '#bcb87a'), 2); } }); };
  const table = (n) => { box(104, 194, 170, 8, '#6b4530', 2); box(114, 200, 8, 44, '#54351f'); box(256, 200, 8, 44, '#54351f'); box(58, 220, 32, 24, '#54351f', 3); for (let i = 0; i < n; i++) for (const [x, h] of [[222, 7], [250, 9], [194, 4]]) if (i < h) box(x - 13 + RN[i + x] * 4, 188 - i * 6.4, 25, 6, i % 2 ? '#c98f5e' : '#b57a4c', 2.4); };

  return {
    home({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: 1.6, bed: 1, lamp: 0, dream: p.dream }); lens(v, 1, () => { glow(70, 180, 90, 0.16, '200,190,255'); Y.sleeper('danielold', 112, 202, { up: 0, now, light: 0.12 }); }); },
    bank({ now, p }) {
      const v = cam(p, now); susa(v, now, 0); lens(v, 1, () => {
        if (p.run > 0.02) for (let n = 0; n < 4; n++) put(60 - p.run * (150 + n * 60), 238 + (n % 2) * 12, 0.62, () => { limb([[-14, -20], [-22 + Math.sin(now * 12 + n) * 8, -2]], '#a06a3c', 5); limb([[14, -20], [24 - Math.sin(now * 12 + n) * 8, -2]], '#a06a3c', 5); oval(0, -28, 24, 10, '#b8783f'); limb([[-18, -32], [-32, -50]], '#b8783f', 8); oval(-36, -52, 8, 5.6, '#b8783f'); });
        if (p.dot > 0.02 && p.goat < 0.02) { oval(-196, 172, 4 + p.dot * 2.6, 3 + p.dot * 2.4, '#523629');  }
        if (p.ram > 0.02) { const b = p.butt > 0.02 ? Math.sin(now * 2.6) : 0, x = lerp(200, 170, p.butt) + b * 40 * p.butt, hit = p.hit > 0.6 ? 1 : 0; ram(x + p.hit * 14, 246, 1.12 * p.big, now, { face: p.butt > 0.02 && Math.cos(now * 2.6) > 0 ? 1 : -1, low: p.butt * 0.9 + p.hit * 0.3, hit, lie: p.down, go: p.butt > 0.3 ? 1 : 0 }); if (hit) { const u = ramp(p.hit, 0.6, 1); for (const s of [0, 1]) put(140 - s * 34 - u * 12, lerp(120, 250 + s * 8, u * u), 1, () => horn(0, 0, 42, '#e2cc98', '#a88c58', 7, -0.35), 1.4 + s + u); if (p.hit < 0.98) glow(128, 150, 70, 0.8, '255,236,190'); } }
        if (p.goat > 0.02) { const go = p.hit < 0.02 ? 1 : 0, y = 246 - 16 * (1 - p.down) * (go ? 1 : 0.4) - Math.abs(Math.sin(now * 5)) * 4 * go; oval(p.gx, 250, 46, 5, 'rgba(50,50,30,.28)'); goat(p.gx, y, 1.22, now, { go, low: p.hit * 0.8 * (1 - p.down) }); if (go) for (let n = 0; n < 6; n++) limb([[p.gx - 90 - n * 14 - (now * 90 + n * 30) % 40, 150 + n * 14], [p.gx - 60 - (now * 90 + n * 30) % 40, 150 + n * 14]], 'rgba(255,250,230,.5)', 2.4); }
        old(372, 248, { face: -1, nod: p.look * 0.3 - 0.02, h1: p.ram > 0.5 ? [22, -62] : null });
      });
    },
    horns({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a4a5c', '#5c3a4e'], y: 190 }); lens(v, 1, () => { flat(222, '#6b5a4a'); oval(180, 250, 110, 9, 'rgba(40,24,30,.35)'); goat(150, 250, 1.6, now, { great: p.great, four: p.four, small: p.small }); if (p.great < 0.9 && p.four < 0.5) { const u = 1 - p.great; put(lerp(250, 330, u), lerp(40, 244, u * u), 1.4, () => horn(0, 0, 66, '#f0d89c', '#b8964e', 9, 0.12), u * 2.2); } }); },
    /** 小角长到天上，星星落下来 */
    high({ now, p }) { const v = cam(p, now), G = p.grow; wash(p.dark > 0.5 ? ['#0b0a18', '#1a1528', '#3a2230'] : ['#0b0f2c', '#1d2552', '#5a3f66'], -200, 240); lens(v, 0.12, () => S.stars(1 - p.dark * 0.7, now)); lens(v, 1, () => {
      const h = lerp(60, 330, G); glow(200, 250 - h, 120, 0.4, '255,160,80'); horn(170, 262, h, '#c97a40', '#8a4c22', 38, 0.16); for (let n = 0; n < 22; n++) { const u = (((now * 0.12 + RN[n + 90]) % 1) + 1) % 1 * p.fall, x = -160 + n * 34 + RN[n] * 20, y = lerp(-120 + RN[n + 30] * 80, 246, u * u); if (Math.abs(x - 200) < 34) continue; limb([[x, y], [x + 7, y - 22 * u]], 'rgba(255,240,200,.4)', 1.8); put(x, y, 1, () => { poly([[0, -6], [1.8, -1.8], [6, 0], [1.8, 1.8], [0, 6], [-1.8, 1.8], [-6, 0], [-1.8, -1.8]], '#fff0c4'); }, u * 3); }
      flat(248, '#241a2c'); for (let n = 0; n < 26; n++) oval(-240 + n * 34, 256 + (n % 4) * 9, 3.4, 1.8, `rgba(255,236,190,${0.5 * p.fall * (1 - p.dark * 0.6)})`); if (p.dark > 0.02) fade(p.dark, () => put(286, 262, 1, () => { poly([[-40, 0], [36, -6], [42, 8], [-34, 14]], '#e6d6ac'); limb([[-41, 0], [-35, 15]], '#b98d4a', 8); limb([[36, -7], [43, 9]], '#b98d4a', 8); for (let n = 0; n < 3; n++) limb([[-24, 2 + n * 4], [22, -2 + n * 4]], 'rgba(90,60,40,.5)', 1.6); })); }); },
    altar({ now, p }) { const v = cam(p, now); wash(['#1a1430', '#4a3048', '#8a5a50']); lens(v, 0.7, () => { [40, 120, 280, 360].forEach((x, i) => { const q = ramp(p.down, 0.25 + i * 0.1, 0.5 + i * 0.1), h = lerp(170, [54, 88, 40, 70][i], q); poly([[x - 12, 230], [x - 12, 230 - h], [x - 3, 230 - h - 9 * q], [x + 5, 230 - h + 5 * q], [x + 12, 230 - h - 5 * q], [x + 12, 230]], '#7a6272'); if (q < 0.05) box(x - 17, 52, 34, 10, '#96788a', 2); }); put(-60, 34 + 260 * ramp(p.down, 0.4, 0.8) ** 2, 1, () => box(-540, 0, 1700, 20, '#6b5464'), 0.03 * ramp(p.down, 0.3, 0.7)); }); lens(v, 1, () => { flat(228, '#5a4450'); if (p.down > 0.3) [[66, 252, 0.1], [118, 262, -0.12], [292, 250, 0.14], [348, 264, -0.06]].forEach(([x, y, t], i) => { const q = ramp(p.down, 0.42 + i * 0.1, 0.62 + i * 0.1); if (q > 0.01) put(x, lerp(60, y, q * q), 1, () => { box(-32, -17, 64, 17, '#8a7082', 3); box(-32, -17, 12, 17, '#a48a9a', 3); limb([[-14, -11], [26, -11]], 'rgba(60,40,60,.3)', 1.6); }, lerp(1.2, t, q)); }); S.altar(200, 250, 1.6, now, 0); if (p.fire > 0.03) blaze(200, 194, 46, 62 * p.fire, now, 1); else glow(200, 194, 30, 0.2); for (let n = 0; n < 5; n++) { const u = (((now * 0.1 + n / 5) % 1) + 1) % 1; oval(200 + Math.sin(u * 6 + n) * 12, 186 - u * 110, 7 + u * 13, 6 + u * 9, `rgba(190,180,196,${0.3 * (1 - p.fire) * (1 - u)})`); } }); },
    river({ now, p }) {
      const v = cam(p, now), n = 1 - p.day; susa(v, now, n); if (p.voices > 0.02) lens(v, 0.8, () => { Y.shining(110, 190, 96, p.voices, now); Y.shining(236, 184, 84, p.voices * 0.9, now + 2); });
      lens(v, 1, () => { if (p.gab > 0.02) { oval(p.gx, 250, 70, 9, `rgba(255,240,200,${0.35 * p.gab})`); Y.shining(p.gx, 250, 132, p.gab, now); } Y.bowing('danielold', 310, 250, p.fall, { face: -1, nod: 0.05, h1: [20, -58], h2: [17, -56] }); });
    },
    after(q) { this.river(q); },
    /** 晚上，早晨，晚上，早晨 */
    count({ now, p }) { const v = cam(p, now), t = (now * 0.32) % 1, day = 0.5 - 0.5 * Math.cos(t * TAU), x = lerp(-60, 460, t); wash([Y.mix('#0b0f2c', '#4f8fc0', day), Y.mix('#1a2350', '#a9d0d4', day), Y.mix('#4a3f70', '#f3e3b8', day)]); lens(v, 0.12, () => S.stars(1 - day, now)); lens(v, 0.3, () => { const y = 150 - Math.sin(t * Math.PI) * 130; glow(x, y, 90, 0.7); oval(x, y, 16, 16, '#ffeebd'); const m = (t + 0.5) % 1, mx = lerp(-60, 460, m), my = 150 - Math.sin(m * Math.PI) * 110; if (day < 0.6) { glow(mx, my, 60, 0.4, '200,215,255'); oval(mx, my, 11, 11, '#f1ecd8'); } }); lens(v, 0.7, () => S.ridge(196, 20, Y.mix('#1c2450', '#a8a08c', day), 0.013, 2)); lens(v, 1, () => { flat(216, Y.mix('#1f2440', '#b9a26e', day)); box(150, 164, 100, 60, Y.mix('#2a2c50', '#d6bc90', day)); box(158, 150, 84, 16, Y.mix('#222444', '#c4a878', day)); poly([[150, 164], [178, 164], [170, 148], [158, 152]], Y.mix('#1b1d3a', '#a98c60', day)); box(190, 182, 22, 42, Y.mix('#14162e', '#6b4a36', day)); old(330, 250, { face: -1, nod: 0.02, h1: [18, -58], h2: [15, -56] }); }); },
    /** 羊是谁：羊站在前面，后面是王的影子 */
    two({ now, p, B }) { const v = cam(p, now), m = B.p.m; sky('dusk', v, now, { sun: [200, 120, 24], hills: ['#6a4460', '#4f3450'], y: 196 }); lens(v, 1, () => { flat(218, '#4a3a4e'); if (m === 0) { Y.shade(150, 232, 1.5, '#241c38', 1); Y.shade(262, 232, 1.75, '#1d162e', -1); ram(200, 258, 1.05, now, {}); } else { Y.shade(206, 232, 1.9, '#1d162e', 1); goat(180, 258, 1.05, now, {}); } }); },
    /** 一国变四国：一顶大冠裂开，四座城 */
    realm({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [200, 146, 22], hills: ['#6a4460', '#4f3450'], y: 196 }); lens(v, 1, () => { flat(214, '#4a3a4e'); if (p.one > 0.02) Y.shade(200, 232 + (1 - p.one) * 130, 1.7, '#1d162e', 1); for (let n = 0; n < 4; n++) { const u = ramp(p.four, n * 0.18, n * 0.18 + 0.4), x = 44 + n * 104; if (u > 0.01) Y.shade(x, lerp(360, 236, u), 1.02, ['#3a2a52', '#4a2c44', '#2c3454', '#3f3040'][n], n < 2 ? -1 : 1); } box(-1500, 236, 3400, 500, '#3a2c40'); for (let n = 0; n < 3; n++) limb([[96 + n * 104, 238], [90 + n * 104, 262], [102 + n * 104, 300]], '#241a2c', 3); }); },
    king({ now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#5a2630', '#3f1a26'], y: 196 }); if (p.light > 0.02) lens(v, 1, () => above(200, 220, p.light, now)); lens(v, 1, () => { flat(222, '#2c1a24'); for (let n = 0; n < 26; n++) { const x = -260 + n * 36; if (Math.abs(x - 200) < 50) continue; box(x - 5, 236 + (n % 3) * 8 - 26, 10, 26, n % 2 ? '#6b4a54' : '#5a4660', 5); oval(x, 236 + (n % 3) * 8 - 31, 5, 5.6, '#8a5a48'); }
      const q = p.gone; if (q < 0.99) g.save(), g.beginPath(), g.rect(-400, 246 - 230 * (1 - q) - 0.1, 1200, 230 * (1 - q) + 1), g.clip(), Y.shade(200, 246, p.k, '#140b14', 1), g.restore(); if (q > 0.02) { for (let n = 0; n < 26; n++) oval(200 + (RN[n] - 0.5) * 90 * p.k + Math.sin(now + n) * 3 + q * (RN[n + 20] - 0.5) * 60, 246 - 200 * RN[n + 40] * (1 - q * 0.96), 5 * (1 - q * 0.4), 4, '#140b14'); put(236, 252, 1.1, () => limb([[-30, 0], [4, 3]], '#140b14', 5)); put(262, 256, 1.1, () => limb([[0, 0], [34, -6]], '#140b14', 5)); } }); },
    stone({ now, p }) { const v = cam(p, now); wash(['#241a4a', '#4a3068', '#8a5278']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 1, () => { flat(236, '#3f2a4c'); poly([[270, 236], [340, 90], [400, 40], [620, 236]], '#5f4a72'); poly([[340, 90], [366, 68], [380, 104], [350, 124]], '#33244a'); const x = lerp(352, 170, p.x), y = lerp(100, 208, p.x * p.x); glow(x, y, 80, 0.6, '255,236,200'); put(x, y, 1.3, () => { poly([[-20, 12], [-24, -6], [-8, -22], [14, -18], [24, 0], [16, 18], [-6, 22]], '#a39cae'); poly([[4, 20], [10, -2], [14, -18], [24, 0], [16, 18]], '#7d7690'); }, -p.x * 5); person('daniel', 40, 254, { h1: [30, -72] }); }); },
    sick({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => { Y.sleeper('danielold', 112, 202, { up: p.up, now, light: 0.7, nod: 0.25 }); if (p.tray > 0.02) { person('servant', lerp(420, 262, ramp(p.tray, 0, 0.8)), 246, { face: -1, step: p.tray < 0.8 ? now * 5 : null, lean: 0.06, h1: [28, -56], h2: [24, -54] }); put(lerp(420, 262, ramp(p.tray, 0, 0.8)) - 32, 188, 1, () => { oval(0, 0, 20, 4, '#8a5c38'); poly([[-10, -9], [6, -9], [3, -1], [-7, -1]], '#c2713f'); oval(11, -4, 7, 4, '#d9a860'); }); } }); },
    work({ now, p }) { const v = cam(p, now); wash(['#c9a070', '#e6c894']); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#d3ae7c'); box(-1600, 170, 3600, 60, '#a87850'); for (let n = 0; n < 60; n++) box(-700 + RN[n] * 1700, -120 + RN[n + 60] * 280, 22, 5, 'rgba(120,80,50,.16)', 2); for (const x of [-420, 20, 470]) { box(x - 32, 60, 64, 172, '#7a4a34', 26); box(x - 25, 68, 50, 164, '#9ccad2', 22); } for (const x of [-220, 250, 700]) for (let r = 0; r < 3; r++) { box(x - 62, 42 + r * 34, 124, 5, '#7a4a30'); for (let n = 0; n < 8; n++) box(x - 58 + n * 15, 22 + r * 34 + (n % 3) * 3, 11, 20 - (n % 3) * 3, n % 2 ? '#b57a4c' : '#c98f5e', 2); } flat(226, '#8f6248');
      table(9); old(76, 244, { sit: 1, seat: 26, lean: 0.14, nod: p.hand > 0.3 ? 0.02 : 0.24, h1: [42, -56], h2: [38, -52] }); put(124, 186, 1, () => { box(-9, -12, 18, 24, '#c98f5e', 4); for (let n = 0; n < 4; n++) limb([[-5, -7 + n * 4.6], [5 - (n % 2) * 3, -7 + n * 4.6]], 'rgba(90,50,30,.4)', 1.4); }, 0.25); if (p.hand < 0.3) { person('man2', 330, 244, { face: -1, h1: [22, -56] }); person('servant', 372, 240, { face: -1 }); } }); },
    /** 巴比伦的大殿：伯沙撒还坐着；w 后来墙上的字（一道一道的光，不是可认的字） */
    wall({ now, p }) { const v = cam(p, now), W = p.w; Y.hall(v, now, { night: 0.75 }); lens(v, 1, () => { person('belshazzar', 322, 214, { face: -1, sit: 1, seat: 27, lean: W * 0.06, h1: W > 0.3 ? [16, -78] : [28, -58] }); if (W < 0.1) { person('cupbearer', 232, 238, { h1: [24, -58] }); Y.vessel('jug', 262, 186, 0.7); } if (W > 0.02) { glow(130, 100, 110, 0.6 * W, '255,240,190'); const N = 9, d = W * N; for (let n = 0; n < N; n++) if (d > n) { const x = 82 + n * 11 + Math.floor(n / 3) * 7, u = cl(d - n), P = []; for (let k = 0; k <= 8; k++) P.push([x + Math.sin(k * 0.9 + n) * 3, 78 + k * 5 * u]); limb(P, '#fff2c4', 3); } } }); },
    scroll({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => Y.scrollDesk(now, p.day, { wr: 0 })); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
