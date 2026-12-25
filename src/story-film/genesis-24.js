// 《创世记》第 24 章，「讲成故事」的写法：主角是那个没有名字的老仆人。他起了誓，走一个月的路，在井边认出利百加，把她带回来；空了三年的帐篷又点起了灯。
// 方向全章一致：去拿鹤的城往右走，回南地往左走。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头，act 这类一格一格的参数直接读 B.p。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const WELL = { cx: 200, cy: 150, z: 1, sv: 176, pray: 0, crowd: 0, act: 0, reb: 0, down: 1, late: 0, lb: 0, drink: 0 };
const TENT = { cx: 200, cy: 165, z: 1.1, sv: 286, kneel: 0, hand: 0, talk: 0, no: 0, up: 0 };
const HOUSE = { cx: 200, cy: 165, z: 1.1, food: 0, tell: 0, bow: 0, gift: 0, eat: 0, reb: 0, speak: 0 };
const YARD = { cx: 200, cy: 155, z: 1.1, in: 0, look: 0, hold: 0, hug: 0, plead: 0 };
const MEET = { cx: 220, cy: 160, z: 1.1, near: 0, down: 0, veil: 0, tell: 0, off: 0 };
const START = {
  mother: { cx: 200, cy: 150, z: 1.3, son: 0, lit: 0, two: 0 }, motherLast: { cx: 170, cy: 160, z: 1.2, son: 0, lit: 0, two: 1 },
  rich: { cx: 200, cy: 150, z: 1.3 },
  tent: TENT,
  far: { cx: 200, cy: 150, z: 1.3 },
  road: { cx: 200, cy: 150, z: 1.5 }, rest: { cx: 200, cy: 165, z: 1.1 }, city: { cx: 160, cy: 150, z: 1.25 },
  well: WELL, wellNight: { ...WELL, act: 5, reb: 1, late: 0.45, drink: 2, sv: 196 }, wellWait: { ...WELL, act: 9, late: 0.8, drink: 2, sv: 176 },
  run: { cx: 200, cy: 160, z: 1.15 },
  house: HOUSE, houseAfter: { ...HOUSE, reb: 1, gift: 1, food: 1 },
  tale: { cx: 40, cy: 160, z: 1.3 },
  yard: YARD, ride: { cx: 230, cy: 155, z: 1.1, look: 0 },
  negev: { cx: 170, cy: 160, z: 1.35, far: 0 }, meet: MEET,
  inside: { cx: 200, cy: 170, z: 1.6 },
};
export const BEATS = chain(START, [
  ['撒拉去世三年了', 'mother', 7, { z: 1.02 }],
  ['亚伯拉罕很老了', 'rich', 7, { z: 0.98 }],
  ['只有一件事他放不下', 'mother', 7, { son: 1, z: 1.7, cx: 262, cy: 176 }],
  ['他把家里最老的仆人叫进帐篷', 'tent', 7, { sv: 252, z: 1.25, cx: 206 }],
  ['请把你的手放在我的大腿底下', 'tent', 6, { talk: 1, z: 1.9, cx: 168, cy: 178 }],
  ['不要从我住在他们中间的迦南人', 'tent', 7, { talk: 2, z: 1.35, cx: 200, cy: 168 }],
  ['老仆人没有马上答应', 'far', 7, { z: 0.96 }],
  ['万一那女子不肯跟我到这地方来', 'tent', 7, { talk: 0, up: 1, z: 1.9, cx: 236, cy: 164 }],
  ['你要当心，不可带我的儿子', 'tent', 7, { no: 1, up: 0, z: 1.6, cx: 178, cy: 168 }],
  ['他会差他的使者在你前面去', 'road', 8, { z: 1.05 }],
  ['起了誓', 'tent', 7, { no: 0, sv: 210, kneel: 1, hand: 1, z: 2, cx: 182, cy: 200 }],
  ['十匹骆驼，驮着主人', 'road', 7, { z: 0.92 }],
  ['白天走，夜里歇', 'rest', 8, { z: 1.4, cx: 224, cy: 178 }],
  ['一天傍晚，他看见了城墙', 'city', 7, { z: 0.95, cx: 210 }],
  ['他让骆驼在城外的水井旁边跪下', 'well', 6, { down: 1, z: 0.95, cx: 180 }],
  ['人影一个接一个', 'well', 6, { crowd: 1, z: 1.5, cx: 310, cy: 168 }],
  ['这么多人，他一个也不认识', 'well', 5, { z: 1.7, cx: 176, cy: 172 }],
  ['他小声祷告起来', 'well', 7, { pray: 1, z: 2, cx: 178, cy: 184 }],
  ['他求了一个记号', 'well', 7, { z: 1.2, cx: 190, cy: 160 }],
  ['能喝下几十升水', 'well', 6, { z: 1.35, cx: 60, cy: 176 }],
  ['城门口就出来了一个姑娘', 'well', 8, { pray: 0, act: 1, reb: 1, z: 1.4, cx: 276, cy: 172 }],
  ['老仆人跑上前去', 'well', 6, { act: 2, sv: 198, z: 1.5, cx: 226, cy: 170 }],
  ['她赶紧把水瓶放低', 'well', 6, { act: 3, z: 2, cx: 228, cy: 172 }],
  ['这句话，她才说了一半', 'well', 6, { act: 3, z: 2.7, cx: 218, cy: 164 }],
  ['她看了看他身后那十匹骆驼', 'well', 6, { act: 4, z: 1.0, cx: 150, cy: 158 }],
  ['直到它们喝足', 'well', 6, { act: 4, z: 1.9, cx: 236, cy: 166 }],
  ['倒进水槽，转身就跑', 'run', 6, { z: 1.7, cx: 164, cy: 188 }],
  ['一趟，又一趟', 'run', 9, { z: 1.0, cx: 176, cy: 160 }],
  ['老仆人一声不响', 'run', 6, { z: 2.1, cx: 296, cy: 166 }],
  ['太阳落到城墙后面去了', 'wellNight', 7, { z: 1.7, cx: 98, cy: 184 }],
  ['拿出一只金鼻环', 'wellNight', 7, { act: 6, z: 2.7, cx: 222, cy: 190 }],
  ['他要找的，得是亚伯拉罕', 'wellNight', 6, { z: 1.5, cx: 216, cy: 168 }],
  ['我是彼土利的女儿', 'wellNight', 6, { act: 7, z: 2.1, cx: 246, cy: 162 }],
  ['也有地方过夜', 'wellNight', 6, { act: 10, z: 1.15, cx: 250, cy: 156, late: 0.6 }],
  ['老仆人低下头，拜了下去', 'wellNight', 7, { act: 8, late: 0.75, z: 1.7, cx: 196, cy: 188 }],
  ['利百加抱起水瓶就往家里跑', 'wellNight', 6, { act: 11, z: 1.25, cx: 300, cy: 160 }],
  ['利百加有个哥哥', 'house', 7, { z: 1.7, cx: 300, cy: 172 }],
  ['那个人还站在水泉旁边', 'wellWait', 6, { z: 1.7, cx: 168, cy: 172 }],
  ['你这蒙耶和华赐福的人，请进来', 'wellWait', 6, { lb: 1, z: 1.4, cx: 210, cy: 166 }],
  ['屋子收拾好了', 'house', 7, { food: 1, z: 1.0, cx: 200, cy: 160 }],
  ['可是他没有伸手', 'house', 6, { food: 1, z: 2.1, cx: 140, cy: 196 }],
  ['屋里静了下来', 'house', 5, { z: 1.4, cx: 226, cy: 172, speak: 1 }],
  ['他从头讲起', 'tale', 9, { cx: 380, z: 1.05, cy: 160 }],
  ['我心里的话还没说完', 'house', 7, { speak: 0, food: 1, tell: 1, z: 1.7, cx: 152, cy: 180 }],
  ['利百加站在门边听着', 'house', 7, { reb: 1, tell: 0, z: 2, cx: 352, cy: 166 }],
  ['讲到最后，他问这一家人', 'house', 6, { tell: 1, z: 1.2, cx: 216, cy: 166 }],
  ['没有人出声', 'house', 6, { tell: 0, z: 2.6, cx: 206, cy: 208 }],
  ['拉班和父亲彼土利开口了', 'house', 6, { speak: 1, z: 1.7, cx: 278, cy: 176 }],
  ['你带她走吧', 'house', 6, { speak: 2, z: 1.3, cx: 270, cy: 166 }],
  ['老仆人俯伏在地', 'house', 7, { bow: 1, speak: 0, z: 1.6, cx: 160, cy: 196 }],
  ['他把银器、金器和衣服', 'houseAfter', 7, { z: 1.5, cx: 230, cy: 184, eat: 0 }],
  ['第二天一早，他就要动身', 'yard', 6, { z: 1.0, cx: 190 }],
  ['哥哥和母亲舍不得', 'yard', 6, { hold: 1, z: 1.6, cx: 296, cy: 170 }],
  ['不要耽搁我', 'yard', 6, { hold: 0, plead: 1, z: 1.7, cx: 124, cy: 168 }],
  ['利百加来了，站在他们中间', 'yard', 6, { in: 1, plead: 0, z: 1.25, cx: 210, cy: 164 }],
  ['老仆人不敢出声', 'yard', 5, { z: 2.4, cx: 120, cy: 158 }],
  ['她看了看母亲', 'yard', 7, { look: 1, z: 2, cx: 222, cy: 162 }],
  ['我去。', 'yard', 6, { look: 1, z: 3, cx: 206, cy: 158 }],
  ['一家人围着她', 'yard', 7, { hug: 1, look: 0, z: 1.5, cx: 236, cy: 172 }],
  ['她骑上骆驼', 'ride', 9, { look: 1, z: 1.0, cx: 200 }],
  ['以撒就住在那里', 'negev', 5, { z: 0.95, cx: 200, cy: 150 }],
  ['他一个人走到田野里', 'negev', 8, { far: 1, z: 1.35, cx: 214, cy: 162 }],
  ['利百加也抬起眼', 'meet', 8, { near: 0.5, down: 1, z: 1.3, cx: 282, cy: 168 }],
  ['她拿起面纱', 'meet', 7, { veil: 1, near: 0.7, z: 2.2, cx: 262, cy: 164 }],
  ['老仆人把一路上的事', 'meet', 7, { tell: 1, near: 1, z: 1.35, cx: 208, cy: 166 }],
  ['说完，他退到一边', 'meet', 7, { tell: 0, off: 1, z: 1.0, cx: 230, cy: 156 }],
  ['以撒领着利百加', 'motherLast', 7, { son: 1, z: 1.35, cx: 200, cy: 168 }],
  ['三年了，里面又点起了灯', 'motherLast', 7, { lit: 1, z: 1.0, cx: 200, cy: 150 }],
  ['他娶了她，他爱她', 'inside', 8, { z: 1.25 }],
]);

const H = (skin, hair, cloth, shade, sash, more = {}) => ({ ...FOLK.man, skin, hair, top: cloth, cloth, shade, sash, beard: undefined, ...more });
const MORE = {
  // 老仆人：砖红的袍子、灰白短须、浅黄的包头，一眼和亚伯拉罕分得开
  steward: H('#a56b45', '#d8d2c8', '#a4573a', '#80412b', '#d9b36a', { beard: '#d8d2c8', turban: '#ecdcae' }),
  bethuel: H('#96603c', '#cfc6ba', '#4f7a6a', '#3b5f52', '#d9c08c', { beard: '#cfc6ba', wrap: '#c9d6c4', band: '#3b5f52' }),
  mother: H('#ad7449', '#8a7a70', '#8a6a9a', '#6b4f7a', '#e9dcc0', { wrap: '#cdb9d8', band: '#8a6a9a' }),
  nurse: H('#9a623f', '#b8aea4', '#7f7a5a', '#625e42', '#e0c07a', { wrap: '#d6d0b0', band: '#7f7a5a' }),
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, tent, tree, palm, bush, rock, jar, sheep, well, oil, ridge, stars, blaze, dust } = S;
  /** 骆驼：down 1 跪着，dip 1 低头喝水 */
  const camel = (x, y, k = 1, now = 0, { face = 1, load = 0, go = 0, down = 0, dip = 0, ride, c = '#c99a62', d = '#a87c48' } = {}) => put(x, y, k, () => {
    const b = lerp(-54, -23, down), sw = Math.sin(now * 1.1 + x) * 1.2;
    if (down > 0.5) { limb([[-18, b + 6], [-32, -5], [-6, -4]], d, 7); limb([[20, b + 6], [32, -5], [8, -4]], d, 7); } else for (const [us, q, o] of [[[-24, 19], d, 0], [[-18, 25], c, 0.6]]) us.forEach((u, i) => { const w = go ? Math.sin(now * 5 + o + i * 2.4) * 7 : 0; limb([[u, b + 6], [u + w * 0.4, -24 * (1 - down)], [u + w, -1]], q, 6); });
    oval(0, b, 32, 14, c); poly([[-17, b - 6], [-2, b - 30], [14, b - 6]], c); oval(-2, b - 16, 11, 13, c); limb([[-31, b - 2], [-37, b + 18]], d, 3);
    const hx = lerp(46, 60, dip), hy = lerp(b - 30, -20, dip) + sw; limb([[27, b - 2], [lerp(40, 46, dip), lerp(b - 4, b + 4, dip)], [hx, hy]], c, 9); limb([[hx - 1, hy - 2], [hx + 12, hy + lerp(1, 7, dip)]], c, 9); limb([[hx - 4, hy - 8], [hx - 3, hy - 4]], d, 3); limb([[hx + 5, hy - 5], [hx + 6, hy + 6]], '#b8433a', 2);
    if (load) { poly([[-22, b - 16], [18, b - 16], [24, b + 10], [-28, b + 10]], '#b8433a'); limb([[-28, b + 10], [24, b + 10]], '#f0c46a', 2.4); if (load < 2) { box(-26, b - 12, 15, 19, '#7a5a3a', 3); box(8, b - 12, 15, 19, '#8a6a44', 3); } }
    if (ride) ride(b);
  }, 0, face);
  const rider = (who, o = {}) => (b) => person(who, -4, b + 6, { sit: 1, seat: 20, k: 0.92, ...o });
  const drape = (n = 14, a = 0.05) => { for (let i = -7; i < n; i++) { const x = i * 54; poly([[x, -300], [x + 54, -300], [x + 50, 222], [x + 4, 222]], i % 2 ? `rgba(255,220,180,${a})` : 'rgba(20,10,18,.16)'); } };
  /** 扛在肩上的水瓶：x、y 是人的脚底 */
  const shoulderJar = (x, y, k, f) => put(x - f * 12 * k, y - 80 * k, 0.72 * k, () => jar(0, 0, 1), -0.16 * f);
  const gold = (x, y, r, k = 1) => { g.beginPath(); g.ellipse(x, y, r, r * 0.86, 0, 0, TAU); g.strokeStyle = '#f7cf5c'; g.lineWidth = 2.2 * k; g.stroke(); limb([[x - r * 0.4, y - r * 0.8], [x + r * 0.2, y - r * 0.86]], '#fff3c0', 1.1 * k); };
  /** 城墙，门在 (x, y) */
  const town = (x, y, k, lit = 0) => put(x, y, k, () => { for (const [u, q] of [[-70, 1], [-34, 0.86], [40, 1.05], [84, 0.9], [130, 0.8]]) house(u, -44, q, lit * (u % 4 ? 0 : 1)); box(-120, -56, 700, 60, '#c6a273'); for (let u = -118; u < 580; u += 17) box(u, -65, 10, 10, '#c6a273', 1); for (const u of [-34, 14]) { box(u, -86, 22, 90, '#b58f60'); box(u - 2, -92, 26, 8, '#a37e52', 1); } box(-12, -62, 26, 66, '#4a352c'); poly([[-9, 4], [-9, -46], [1, -56], [11, -46], [11, 4]], lit ? '#f6c878' : '#efd6a4'); for (let n = 0; n < 26; n++) box(-112 + RN[n] * 500, -48 + RN[n + 30] * 44, 13, 2, 'rgba(100,70,44,.25)', 1); });
  const trough = (x, y, full) => { poly([[x - 40, y - 18], [x + 40, y - 18], [x + 34, y], [x - 34, y]], '#a89078'); poly([[x - 40, y - 18], [x + 40, y - 18], [x + 37, y - 13], [x - 37, y - 13]], '#5c4c44'); if (full > 0.03) poly([[x - 37, y - 17 + 3 * (1 - full)], [x + 37, y - 17 + 3 * (1 - full)], [x + 36, y - 13], [x - 36, y - 13]], '#7fc0d4'); limb([[x - 40, y - 18], [x + 40, y - 18]], '#c4ad92', 2.4); };
  const duskWell = (v, now, late) => { sky('dusk', v, now, { sun: [336, lerp(120, 186, cl(late * 1.6)), 20], hills: ['#8a6480', '#73526c'] }); if (late > 0.01) { fade(late * 0.9, () => sky('night', v, now, { sun: [80, 46, 11], hills: ['#2f3364', '#282b52'] })); } };
  const wellGround = (late) => { flat(222, '#b07f5c'); if (late > 0.01) fade(late * 0.8, () => flat(222, '#4a4260')); for (let n = 0; n < 26; n++) oval(-260 + RN[n] * 980, 242 + RN[n + 40] * 66, 11, 2.6, 'rgba(50,30,40,.13)'); };
  /** 帐篷里：一盏灯，两个人 */
  const inTent = (v) => { S.wash(['#33262f', '#5c4038']); lens(v, 0.85, () => { drape(); limb([[-600, 58], [1000, 58]], '#7a5640', 5); limb([[330, -300], [330, 222]], '#7a5640', 6); }); };

  return {
    /** 撒拉的帐篷：没有人住，黑着；最后又亮起来 */
    mother({ now, p }) {
      const v = cam(p, now), two = p.two > 0.5; sky('dusk', v, now, { sun: [two ? 330 : 80, 138, 19], hills: ['#84607c', '#6d4d68'] });
      lens(v, 0.75, () => { flat(208, '#9a6a5a'); tent(-80, 216, 0.7, 0.8); tent(420, 216, 0.7, 0.8); });
      lens(v, 1, () => {
        flat(222, '#8d6050'); tree(-20, 236, 1.25, '#4a5e52', '#3b4d45'); glow(196, 214, 210, 0.45 * p.lit, '255,190,110'); tent(180, 242, 1.7, p.lit, '#443640', '#322834'); if (p.lit < 0.3) for (let n = 0; n < 5; n++) limb([[96 + n * 9, 244], [94 + n * 9 + Math.sin(now + n) * 2, 232 - (n % 3) * 4]], '#7a7a50', 2);
        if (two) { const a = p.son, x = lerp(330, 256, a), st = a < 0.96 && a > 0.03 ? now * 5 : null, gone = ramp(p.lit, 0.15, 0.7); if (gone < 0.95) { const q = gone * 34; person('rebekah', x + 34 - q, 254, { face: -1, step: st, k: 0.96, h1: [22, -50] }); veil(x + 34 - q, 254, 0.96, -1, 1); person('isaac', x - q, 254, { face: -1, step: st === null ? null : st + 1, h1: a > 0.7 ? [30, -84] : [14, -46] }); if (a > 0.7) poly([[193, 178], [212, 176], [x - q - 28, 172], [x - q - 24, 196], [214, 210]], '#5d4a50'); } } else { sheep(330, 240, 0.8, now, undefined, 1, 1); if (p.son > 0.02) { person('isaac', lerp(400, 290, p.son), 254, { face: -1, step: p.son < 0.96 ? now * 4.4 : null, nod: 0.22 }); } }
      });
    },
    get motherLast() { return this.mother; },
    /** 样样都有 */
    rich({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [320, 32, 17], hills: ['#b0a690', '#9c9274'] });
      lens(v, 0.8, () => { flat(208, '#c2a76a'); tent(300, 214, 0.7); tent(400, 216, 0.6); tent(-30, 216, 0.66); for (let n = 0; n < 14; n++) sheep(-60 + n * 40, 220 + (n % 3) * 6, 0.44, now, n % 4 ? undefined : '#c9b393', n % 2 ? 1 : -1, 1); });
      lens(v, 1, () => { flat(228, '#cba96c'); tent(120, 242, 1.4); camel(326, 246, 0.95, now, { load: 1, face: -1 }); camel(412, 252, 0.95, now, { face: -1, down: 1 }); sheep(250, 258, 0.95, now, undefined, -1, 1); sheep(290, 266, 1, now, '#cbb596', 1, 1); box(150, 236, 42, 14, '#8a5a3a', 3); person('abraham', 172, 250, { sit: 1, seat: 16, lean: 0.1, nod: 0.14, h1: [26, -46] }); limb([[197, 204], [201, 252]], '#8a5a34', 3); put(214, 252, 1, () => { box(-12, -16, 26, 16, '#7a5236', 2); limb([[-12, -11], [14, -11]], '#e0b060', 2); for (let n = 0; n < 5; n++) oval(-7 + n * 4.4, -18 - (n % 2) * 2, 3.4, 2.6, n % 2 ? '#f2cc62' : '#dfe5ea'); }); person('servant', 60, 254, { h1: [20, -46] }); });
    },
    /** 亚伯拉罕的帐篷里：起誓 */
    tent({ now, p, B }) {
      const v = cam(p, now); inTent(v);
      lens(v, 1, () => {
        flat(218, '#6a4538'); poly([[70, 230], [330, 230], [366, 270], [34, 270]], '#8a4240'); for (let n = 0; n < 7; n++) limb([[86 + n * 38, 232], [58 + n * 47, 268]], '#c08a5a', 1.8); glow(90, 190, 210, 0.55, '255,190,110');
        limb([[70, 214], [102, 214]], '#6b4530', 5); limb([[86, 214], [86, 250]], '#6b4530', 4); oil(85, 210, 1.3, now);
        box(126, 226, 52, 24, '#7a5236', 3); box(122, 218, 60, 10, '#c0653f', 4); limb([[126, 228], [178, 228]], '#e0b060', 2);
        const t = B.p.talk, k = p.kneel, w = Math.sin(now * 2) * 2; const sv = () => person('steward', p.sv, 252, { face: -1, step: Math.abs(p.sv - B.p.sv) > 3 ? now * 5 : null, sit: k, seat: 16, lean: 0.1 + 0.14 * k, nod: 0.16 + 0.14 * k, h1: p.hand > 0.05 ? [lerp(12, 34, p.hand), lerp(-46, -24, p.hand)] : p.up > 0.3 ? [lerp(10, 27, p.up), lerp(-44, -64 + w, p.up)] : [9, -45], h2: p.up > 0.3 && p.hand < 0.05 ? [lerp(6, 20, p.up), lerp(-42, -56 - w, p.up)] : [7, -43] });
        if (p.hand > 0.3) sv(); person('abraham', 150, 250, { sit: 1, seat: 32, lean: 0.12, nod: 0.12, h1: t === 1 ? [32, -46] : t === 2 ? [40, -72 + w] : p.no > 0.3 ? [33, -84 + w] : [22, -44] }); if (p.hand <= 0.3) sv(); limb([[116, 252], [106, 176]], '#8a5a34', 3);
      });
    },
    /** 他想着的那个地方：一条很长的路，那一头站着一个人影 */
    far({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [306, 100, 18], hills: ['#b08a92', '#9a7480'] });
      lens(v, 0.6, () => { flat(196, '#b48a72'); town(330, 204, 0.36); }); lens(v, 0.85, () => { poly([[-1500, 900], [-1500, 214], [60, 214], [300, 205], [1900, 206], [1900, 900]], '#b98f68'); poly([[60, 300], [150, 300], [196, 252], [150, 232], [230, 216], [306, 206], [298, 206], [214, 214], [122, 231], [150, 252]], '#e6c695'); person('woman', 318, 209, { k: 0.2, face: -1 }); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [40, 236], [150, 262], [1900, 330], [1900, 900]], '#8d6450'); person('steward', 92, 256, { nod: -0.02, h1: [9, -46] }); });
    },
    /** 往北走的队伍 */
    road({ now, p, B }) {
      const up = B.at.includes('使者'), v = cam(p, now), W = 1000, X = (x) => ((((x - now * 26) % W) + W) % W) - 330; sky(up ? 'dawn' : 'day', v, now, { sun: up ? null : [90, 34, 17], hills: up ? ['#b08a92', '#9a7480'] : ['#a99a8a', '#94836f'] });
      lens(v, 0.7, () => { for (let n = 0; n < 4; n++) bush(X(n * 250), 216, 0.8, '#8f8f62'); });
      lens(v, 1, () => { flat(218, up ? '#bb8d68' : '#cba674'); poly([[-1600, 238], [2000, 238], [2000, 262], [-1600, 262]], up ? '#dbb38a' : '#e3c594'); for (let n = 0; n < 8; n++) rock(X(n * 125 + 40), 276, 0.55); if (up) S.above(372, 238, 0.95, now);
        const n0 = up ? 3 : 10; for (let n = 0; n < n0; n++) camel(210 - n * 88, 250, 0.88, now + n * 0.7, { load: 1, go: 1, c: n % 3 === 1 ? '#b98a56' : undefined }); for (let n = 1; n < n0; n++) limb([[206 - n * 88 + 42, 178], [212 - (n - 1) * 88 - 32, 200]], '#7a5236', 1.4); limb([[258, 178], [292, 200]], '#7a5236', 1.6); person('steward', 306, 252, { step: now * 5.4, lean: 0.05, h1: [22, -54] }); limb([[329, 176], [331, 254]], '#8a5a34', 3); if (!up) person('servant', 116, 262, { step: now * 5.4 + 2 }); dust(258, now, 0.18, '250,226,186'); });
    },
    /** 夜里歇脚：骆驼跪着，他睡不着 */
    rest({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 46, 13], hills: ['#2c3160', '#222650'] });
      lens(v, 1, () => { flat(218, '#2f2d4a'); for (const [x, y, k, f] of [[-60, 236, 0.8, 1], [40, 232, 0.8, 1], [390, 238, 0.85, -1], [330, 230, 0.75, -1]]) camel(x, y, k, now, { down: 1, face: f, c: '#8a7078', d: '#6b5664' }); glow(196, 240, 190, 0.5, '255,170,90'); blaze(194, 254, 28, 32, now); limb([[176, 256], [212, 252]], '#6b4530', 5); limb([[180, 251], [210, 257]], '#7d5238', 5);
        oval(100, 254, 40, 9, '#8a7a5c'); oval(66, 247, 8, 8, '#94603d'); limb([[62, 258], [142, 258]], '#5a4636', 3); person('steward', 254, 256, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.2, nod: 0.24 + Math.sin(now * 0.6) * 0.05, h1: [16, -60], h2: [20, -26] }); });
    },
    /** 看见城墙 */
    city({ now, s, p }) {
      const v = cam(p, now), u = cl(s / 7); sky('dusk', v, now, { sun: [250, 134, 20], hills: ['#8a6480', '#73526c'] });
      lens(v, 0.8, () => { flat(206, '#a4765c'); town(300, 212, 0.95); palm(206, 216, 0.6, now); palm(192, 218, 0.45, now); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 216], [0, 220], [160, 246], [330, 262], [1900, 270], [1900, 900]], '#8a5c4a'); const Y = (x) => (x < 0 ? 220 : x < 160 ? 220 + x * 0.1625 : 246 + (x - 160) * 0.094), x0 = lerp(70, 128, u); for (let n = 0; n < 4; n++) camel(x0 - 62 - n * 74, Y(x0 - 62 - n * 74) + 5, 0.72, now + n, { load: 1, go: 1 }); person('steward', x0, Y(x0) + 5, { k: 0.82, step: now * 5, h1: [20, -88] }); });
    },
    /** 城外的井：左边骆驼，中间老仆人和水槽，右边井，远处城门。全章的戏在这里 */
    well({ now, p, s, B }) {
      const v = cam(p, now), act = B.p.act, L = p.late; duskWell(v, now, L);
      lens(v, 0.8, () => { flat(212, '#a4745a'); if (L > 0.01) fade(L * 0.8, () => flat(212, '#403a5a')); town(380, 220, 1.05, L > 0.4 ? 1 : 0); palm(262, 220, 0.7, now); });
      lens(v, 1, () => {
        wellGround(L); const dk = B.p.drink;
        for (const [x, y, k, n] of [[-250, 236, 0.8, 0], [-170, 234, 0.8, 1], [-92, 236, 0.8, 2], [-16, 234, 0.8, 3], [56, 236, 0.8, 4], [-290, 258, 0.95, 5], [-196, 260, 0.95, 6], [-104, 258, 0.95, 7], [-10, 262, 0.95, 8]]) camel(x, y, k, now + n, { down: 1, load: dk === 2 ? 0 : 1, c: n % 3 === 1 ? '#b98a56' : undefined });
        if (dk === 2) { const up = ramp(s, 1.2, 3); camel(78, 262, 0.98, now, { dip: B.at.includes('太阳落到') ? 1 - up : 0 }); if (B.at.includes('太阳落到')) for (let n = 0; n < 4; n++) { const u = (((now * 0.9 + n / 4) % 1) + 1) % 1; oval(78 + 58, lerp(262 - 78, 246, u), 1.4, 2.2, `rgba(190,226,238,${up * (1 - u)})`); } } else camel(74, 262, 0.98, now, { down: 1, load: 1 });
        if (dk !== 2 || B.set === 'wellNight') trough(150, 262, 0.35);
        // 打水的人从城门出来
        const cr = p.crowd; if (cr > 0.02 || act > 0) [['woman', 330, 0], ['woman2', 372, 1], ['nurse', 412, 2], ['woman', 448, 3]].forEach(([w, x, n]) => { const xx = act > 0 ? x + 34 : lerp(400 + n * 26, x, cr), k = 0.62 + n * 0.02; if (L > 0.5) return; person(w, xx, 236 + n * 2, { k, face: -1, step: act > 0 ? null : now * 4.4 + n, h2: [-15, -92] }); shoulderJar(xx, 236 + n * 2, k, -1); });
        well(292, 256, 1.05); const w = Math.sin(now * 2) * 1.5, sx = p.sv, moving = Math.abs(sx - B.p.sv) > 2;
        // 利百加
        const reb = () => {
          if (act === 1) { const a = ramp(s, 0.2, 3), f = ramp(s, 3.2, 4.4) * (1 - ramp(s, 5.4, 6.2)), x = lerp(390, 326, a), k = lerp(0.6, 0.98, a), y = lerp(236, 256, a), st = a < 0.98 ? now * 5.4 : null; person('rebekah', x, y, { k, face: -1, step: st, lean: 0.45 * f, nod: 0.16 * f, h1: f > 0.3 ? [32, -36 + 8 * f] : undefined, h2: f > 0.3 ? [27, -34 + 8 * f] : [-15, -92] }); if (f > 0.3) jar(x - 36, y - 18 + f * 6, 0.72); else shoulderJar(x, y, k, -1); return; }
          if (act === 2) { person('rebekah', 262, 257, { face: -1, h2: [-15, -92] }); shoulderJar(262, 257, 1, -1); return; }
          if (act === 3) { person('rebekah', 256, 257, { face: -1, lean: 0.12, nod: 0.16, h1: [24, -66 + w], h2: [18, -56 + w] }); return; }
          if (act === 4) { person('rebekah', 256, 257, { face: -1, nod: 0.02, h1: [16, -50] }); jar(238, 257 - 40, 0.72); return; }
          if (act === 5 || act === 6 || act === 7 || act === 10) { const tk = act === 10 ? -1 : 1; person('rebekah', 256, 257, { face: act === 10 ? 1 : -1, nod: 0.1, h1: act === 10 ? [32, -80] : act === 7 ? [24, -58 + w] : [10, -46], h2: act === 7 ? [18, -48 - w] : undefined }); jar(278, 259, 0.72); if (act > 6) { const wx = act === 10 ? 256 + 27 : 256 - 20, wy = act === 10 ? 257 - 77 : 257 - 57; glow(wx, wy, 14, 0.7, '255,222,120'); limb([[wx - 2 * tk, wy - 4], [wx + 2 * tk, wy + 4]], '#f7cf5c', 4); } return; }
          if (act === 11) { const a = ramp(s, 0.1, 5.6), x = lerp(262, 372, a), y = lerp(257, 236, a), k = lerp(1, 0.56, a); person('rebekah', x, y, { k, step: now * 8, lean: 0.16, h1: [18, -50], h2: [14, -46] }); put(x + 16 * k, y - 42 * k, 0.7 * k, () => jar(0, 0, 1), 0.2); glow(x + 14 * k, y - 48 * k, 14, 0.7, '255,222,120'); }
        };
        reb();
        // 老仆人
        if (act === 8) { const b = ramp(s, 0.3, 2.6); person('steward', sx, 258, { sit: b, seat: 15, lean: 0.9 * b, nod: 0.5 * b, h1: [lerp(12, 46, b), lerp(-46, -14, b)], h2: [lerp(8, 40, b), lerp(-44, -10, b)] }); }
        else if (act === 9) { person('steward', sx, 258, { nod: 0.04, h1: [22, -54] }); limb([[sx + 23, 180], [sx + 25, 260]], '#8a5a34', 3); }
        else { const drink = act === 3, pr = p.pray; person('steward', sx, 258, { step: moving && act === 2 ? now * 7 : null, lean: drink ? 0.2 : 0.05 + 0.1 * pr, nod: drink ? 0.16 : 0.06 + 0.3 * pr, h1: drink ? [27, -66 + w] : act === 2 ? [30, -62] : act === 6 ? [28, -50] : act === 7 ? [26, -56] : pr > 0.1 ? [lerp(9, 17, pr), lerp(-45, -64, pr)] : [9, -45], h2: act === 6 ? [22, -46] : pr > 0.1 ? [lerp(7, 14, pr), lerp(-43, -62, pr)] : act === 7 ? [18, -46] : undefined }); if (act === 6) { glow(sx + 30, 205, 34, 0.7, '255,214,110'); poly([[sx + 12, 209], [sx + 46, 207], [sx + 40, 216], [sx + 18, 218]], '#7a4a6a'); gold(sx + 21, 203, 5.6, 1.4); gold(sx + 32, 201, 5.6, 1.4); gold(sx + 40, 205, 2.8, 0.8); } }
        if (act === 3) { put(238, 257 - 50 + w, 0.86, () => jar(0, 0, 1), -0.8); oval(233, 257 - 62 + w, 4, 4, '#b57c55'); oval(240, 257 - 50 + w, 4, 4, '#b57c55'); }
        if (p.lb > 0.02) { const x = lerp(400, 252, p.lb); person('laban', x, lerp(238, 257, p.lb), { k: lerp(0.62, 1, p.lb), face: -1, step: p.lb < 0.96 ? now * 8 : null, h1: p.lb < 0.96 ? [20, -50] : [31, -58 + w], h2: p.lb < 0.96 ? undefined : [-26, -60] }); }
      });
    },
    get wellNight() { return this.well; }, get wellWait() { return this.well; },
    /** 一趟又一趟：她在井和水槽之间跑，他站着看 */
    run({ now, p, s }) {
      const v = cam(p, now); duskWell(v, now, 0.18); lens(v, 0.8, () => { flat(212, '#a4745a'); town(430, 220, 1.05); palm(330, 220, 0.7, now); });
      lens(v, 1, () => {
        wellGround(0.18); const t = (((s + 4.6) % 5) + 5) % 5, toWell = t < 2, a = toWell ? ramp(t, 0, 1.7) : 1 - ramp(t, 2.6, 4.2), pour = t > 4.2 || t < 0.12 ? 1 : 0, dipp = t > 1.8 && t < 2.6 ? 1 : 0, x = lerp(160, 232, a);
        for (const [cx, y, k, n] of [[-210, 236, 0.8, 0], [-130, 234, 0.8, 1], [-54, 236, 0.8, 2], [22, 234, 0.8, 3], [-190, 262, 0.95, 5], [-90, 260, 0.95, 6]]) camel(cx, y, k, now + n, { down: 1, c: n % 3 === 1 ? '#b98a56' : undefined });
        camel(84, 246, 0.95, now, { dip: 0.9 + 0.1 * Math.sin(now * 2) }); camel(38, 266, 1, now + 1, { dip: 0.9 + 0.1 * Math.sin(now * 2.2), c: '#b98a56' }); well(268, 256, 1.05); trough(122, 268, 0.45 + 0.4 * Math.sin(now * 1.2));
        const face = pour ? -1 : toWell || dipp ? 1 : -1; person('rebekah', x, 256, { face, step: pour || dipp ? null : now * 8, lean: pour ? 0.24 : dipp ? 0.4 : 0.14, nod: 0.08, h1: pour ? [28, -60] : dipp ? [28, -32] : toWell ? [18, -48] : undefined, h2: pour ? [22, -52] : !toWell && !dipp ? [-15, -92] : undefined });
        if (pour) { put(x - 30, 256 - 56, 0.8, () => jar(0, 0, 1), -1.7); limb([[x - 56, 200], [x - 60, 222], [x - 60, 250]], '#a6d8e6', 4.4); for (let n = 0; n < 5; n++) oval(x - 60 + (RN[n] - 0.5) * 20, 246 - Math.abs(Math.sin(now * 7 + n)) * 9, 1.5, 1.8, '#cdeaf2'); } else if (dipp) jar(x + 34, 236, 0.72); else if (toWell) put(x + 20, 256 - 42, 0.7, () => jar(0, 0, 1), 0.3); else { shoulderJar(x, 256, 1, -1); for (let n = 0; n < 3; n++) oval(x + 16 + n * 5, 190 + ((((now * 60 + n * 22) % 60) + 60) % 60), 1.3, 2, '#cdeaf2'); }
        person('steward', 322, 258, { face: -1, nod: 0.06, h1: [11, -62], h2: [9, -44] });
      });
    },
    /** 彼土利的家里：左边老仆人，中间饭和灯，右边一家人，门在最右 */
    house({ now, p, s, B }) {
      const v = cam(p, now); S.wash(['#6d4a3a', '#a87850']); lens(v, 0.85, () => { for (let n = 0; n < 30; n++) box(-400 + RN[n] * 1200, 0 + RN[n + 30] * 200, 26, 3, 'rgba(60,34,30,.16)', 1); limb([[-600, 46], [1100, 46]], '#5a3a2c', 9); box(330, 84, 66, 140, '#2c2a50', 4); limb([[330, 222], [330, 84], [396, 84], [396, 222]], '#5a3a2c', 5); for (const [q, r] of [[346, 104], [372, 122], [384, 98]]) oval(q, r, 1.2, 1.2, '#f1ecd8'); limb([[40, 104], [150, 104]], '#5a3a2c', 5); for (const q of [56, 88, 120]) jar(q, 102, 0.7, q === 88 ? '#a8623a' : undefined); box(214, 92, 34, 30, '#4a3028', 3); glow(231, 108, 80, 0.4, '255,200,120'); });
      lens(v, 1, () => {
        flat(216, '#8a5c42'); poly([[36, 228], [330, 228], [366, 274], [0, 274]], '#4f7a7a'); for (let n = 0; n < 8; n++) limb([[56 + n * 36, 230], [26 + n * 45, 272]], '#d9b878', 1.8); const fl = 0.8 + 0.2 * Math.sin(now * 9) * (B.at.includes('没有人出声') ? 1 : 0.2); glow(206, 210, 200, 0.5 * fl, '255,196,120');
        const w = Math.sin(now * 2) * 2, Q = B.p, news = B.at.includes('利百加有个哥哥'), run = news ? ramp(s, 3.4, 6.4) : 0;
        // 一家人
        const N = (n) => 0.1 + Math.sin(now * 1.1 + n) * 0.03; if (news) { person('mother', 236, 252, { h1: [12, -52], nod: N(1) }); person('rebekah', 336, 254, { face: -1, h1: [26, -62 + w], h2: [18, -56 - w] }); glow(312, 194, 15, 0.7, '255,222,120'); limb([[315, 190], [312, 198]], '#f7cf5c', 4); person('laban', lerp(286, 372, run), 256, { face: 1, step: run > 0.02 && run < 0.98 ? now * 8 : null, lean: run > 0.02 ? 0.12 : 0.2, h1: [18, -52] }); return; }
        const gift = p.gift > 0.5, sit = (who, x, f, o = {}) => person(who, x, 256, { sit: 1, seat: 11, legs: 'cross', face: f, nod: N(x), ...o });
        sit('mother', 316, -1, gift ? { h1: [28, -34] } : {}); sit('bethuel', 280, -1, { h1: Q.speak === 1 && B.at.includes('彼土利') ? [28, -46 + w] : Q.speak === 2 ? [-26, -48] : undefined }); sit('laban', 246, -1, { h1: Q.speak >= 1 ? [30, -44 - w] : undefined });
        if (p.reb > 0.02) person('rebekah', lerp(400, 356, p.reb), 254, { face: -1, step: p.reb < 0.95 ? now * 4 : null, nod: gift ? 0.2 : 0.12, h1: gift ? [22, -56] : [9, -62], h2: [7, -48] });
        // 灯和饭
        limb([[206, 254], [206, 226]], '#6b4530', 4); limb([[196, 256], [216, 256]], '#6b4530', 5); limb([[196, 226], [216, 226]], '#6b4530', 5); oil(205, 222, 1.25, now * (B.at.includes('没有人出声') ? 1.8 : 1));
        if (p.food > 0.05) fade(p.food, () => { oval(166, 262, 27, 6, '#7a5236'); oval(166, 259, 25, 5, '#a8794e'); for (const [q, r] of [[154, 256], [166, 254], [177, 257]]) { oval(q, r, 9, 4, '#c98f4a'); oval(q, r - 1.2, 7, 2.6, '#e8bd78'); } poly([[188, 258], [212, 258], [206, 268], [194, 268]], '#b06a40'); oval(200, 258, 12, 3, '#d9843c'); for (let n = 0; n < 3; n++) { const u = (((now * 0.35 + n / 3) % 1) + 1) % 1; limb([[196 + n * 5, 252 - u * 24], [199 + n * 5 + Math.sin(now * 2 + n) * 2, 244 - u * 24]], `rgba(255,244,226,${0.5 * Math.sin(Math.PI * u)})`, 2.4); } });
        const b = p.bow; if (gift) { put(214, 266, 1, () => { poly([[-34, -4], [34, -4], [40, 6], [-40, 6]], '#7a4a6a'); box(-28, -16, 24, 11, '#c9566a', 2); box(-26, -23, 20, 7, '#e9dcc0', 2); poly([[2, -5], [4, -16], [16, -16], [18, -5]], '#dfe5ea'); oval(10, -16, 6, 2, '#f7fbff'); }); gold(242, 254, 5, 1.2); gold(250, 256, 4, 1); glow(236, 252, 40, 0.5, '255,222,140'); }
        person('steward', lerp(112, 104, b), 258, { sit: 1, seat: 11, legs: b > 0.3 ? 'front' : 'cross', lean: lerp(gift ? 0.3 : 0.06, 1.25, b), nod: lerp(0.1, 0.35, b), h1: b > 0.1 ? [lerp(20, 54, b), lerp(-28, -4, b)] : gift ? [48, -26] : p.tell > 0.3 ? [30, -50 + w] : [18, -26], h2: b > 0.1 ? [lerp(14, 48, b), -6] : p.tell > 0.3 ? [24, -40 - w] : [14, -22] });
      });
    },
    get houseAfter() { return this.house; },
    /** 他讲的那些事，一样一样亮起来 */
    tale({ now, p, s }) {
      const v = { ...cam(p, now), cx: lerp(10, 410, ramp(s, 0.8, 6.4)), z: 1.3 }; S.wash(['#1b1838', '#3f2f58', '#80506a']); lens(v, 0.12, () => stars(0.8, now)); lens(v, 0.4, () => ridge(206, 20, '#3b2f56', 0.012, 2));
      const L = (n) => ramp(s, n * 1.2, n * 1.2 + 0.9), spot = (x, a) => glow(x, 196, 90, 0.5 * a, '255,206,140');
      lens(v, 1, () => { flat(226, '#4c3a58'); poly([[-1500, 244], [1900, 244], [1900, 262], [-1500, 262]], '#6d5470');
        fade(L(0), () => { spot(10, 1); tent(-40, 240, 0.9, 0.7); sheep(-104, 246, 0.8, now); person('sarah', 24, 252, { sit: 1, seat: 14, nod: 0.24, h1: [22, -36], h2: [18, -30] }); oval(42, 214, 14, 7.6, '#f2e8d0', -0.2); oval(52, 209, 5, 5, '#b57c55'); });
        fade(L(1.2), () => { spot(150, 1); box(110, 226, 40, 26, '#7a5236', 3); person('steward', 178, 254, { face: -1, sit: 1, seat: 15, lean: 0.24, nod: 0.3, h1: [32, -24] }); person('abraham', 126, 252, { sit: 1, seat: 32, nod: 0.14, h1: [22, -44] }); });
        fade(L(2.4), () => { spot(280, 1); for (let n = 0; n < 3; n++) camel(300 - n * 40, 248 + n * 5, 0.6, now + n, { load: 1, go: 1 }); });
        fade(L(3.6), () => { spot(420, 1); well(452, 254, 0.9); person('steward', 396, 254, { nod: 0.36, lean: 0.12, h1: [17, -64], h2: [14, -62] }); }); });
    },
    /** 清早，门口：左边是上路的骆驼，右边是一家人 */
    yard({ now, p, s, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [70, 120, 19], hills: ['#b08a92', '#9a7480'] }); lens(v, 0.85, () => { flat(214, '#c39a70'); house(352, 226, 2.1); house(470, 224, 1.7); palm(262, 224, 0.95, now); });
      lens(v, 1, () => {
        flat(224, '#cfa678'); poly([[-1600, 246], [250, 246], [300, 270], [-1600, 270]], '#e6c698'); camel(-6, 252, 0.95, now, { load: 1, face: -1 }); camel(-92, 248, 0.9, now + 1, { load: 1, face: -1 }); person('servant', 50, 252, { face: -1, h1: [22, -62] });
        const h = p.hug, w = Math.sin(now * 2) * 2, q = B.at, look = B.p.look > 0.5 && !(q.includes('她看了看母亲') && s < 2.8), pl = p.plead, hd = p.hold;
        person('steward', 112, 256, { nod: 0.08, lean: 0.05 * pl, h1: pl > 0.2 ? [lerp(12, 31, pl), -60 + w] : [9, -45], h2: pl > 0.2 ? [lerp(8, 24, pl), -50 - w] : [7, -43] });
        const ask = q.includes('站在他们中间'); person('bethuel', 344 - 20 * h, 254, { face: -1, nod: 0.1, h1: h > 0.3 ? [28, -78] : undefined }); person('laban', 312 - 40 * h, 256, { face: -1, nod: 0.08 + 0.1 * h, h1: h > 0.3 ? [26, -92] : hd > 0.2 ? [30, -62 + w] : ask ? [26, -58] : undefined, h2: hd > 0.2 ? [24, -54 - w] : undefined }); 
        const rx = lerp(372, 210, p.in); if (p.in > 0.03) person('rebekah', rx, 257, { face: look || p.in < 0.95 || h > 0.4 ? -1 : 1, step: p.in < 0.96 ? now * 5 : null, nod: 0.02 + 0.24 * h, h1: [9, -48], h2: [7, -46] });
        person('mother', lerp(276, 178, h), 257, { face: h > 0.5 ? 1 : -1, nod: 0.12 + 0.12 * h, lean: 0.08 * h, h1: h > 0.3 ? [28, -76] : hd > 0.2 ? [22, -62 - w] : [10, -60], h2: h > 0.3 ? [24, -58] : [8, -56] });
      });
    },
    /** 往南走，经过那口井 */
    ride({ now, p, s }) {
      const v = cam(p, now), u = cl(s / 9), dx = lerp(60, -64, u), back = s > 2.6 && s < 5.8; sky('day', v, now, { sun: [80, 34, 17], hills: ['#a99a8a', '#94836f'] }); lens(v, 0.8, () => { flat(212, '#c2a072'); town(382, 220, 0.9); palm(320, 222, 0.7, now); });
      lens(v, 1, () => { flat(224, '#cfa876'); well(316, 240, 0.9); trough(252, 240, 0.4); poly([[-1600, 250], [2000, 250], [2000, 272], [-1600, 272]], '#e6c698'); person('steward', 96 + dx, 262, { face: -1, step: now * 5, h1: [22, -54] }); limb([[73 + dx, 186], [71 + dx, 264]], '#8a5a34', 3);
        camel(180 + dx, 262, 1, now, { face: -1, load: 2, go: 1, ride: rider('rebekah', { face: back ? -1 : 1, h1: [20, -34], nod: back ? -0.02 : 0.05 }) }); camel(286 + dx, 262, 0.95, now + 1, { face: -1, load: 2, go: 1, c: '#b98a56', ride: rider('nurse') }); camel(388 + dx, 262, 0.95, now + 2, { face: -1, load: 2, go: 1, ride: rider('woman2') }); camel(486 + dx, 262, 0.95, now + 3, { face: -1, load: 1, go: 1 }); limb([[116 + dx, 208], [128 + dx, 180]], '#7a5236', 1.6); dust(266, now, 0.18, '250,226,186'); });
    },
    /** 南地的傍晚：以撒一个人在田野里，远处来了骆驼 */
    negev({ now, p, B, s }) {
      const v = cam(p, now), f = p.far; sky('dusk', v, now, { sun: [86, 140, 21], hills: ['#8f6480', '#7a5470'] });
      lens(v, 0.8, () => { flat(212, '#b57e5a'); if (f > 0.02) { const x = lerp(470, 332, f); for (let n = 0; n < 6; n++) camel(x + n * 25, 216, 0.25, now + n, { face: -1, load: 1, go: 1, c: '#8a5a48', d: '#744a3e' }); person('steward', x - 14, 216, { k: 0.26, face: -1, step: now * 5 }); dust(216, now, 0.12, '255,220,170'); } });
      lens(v, 1, () => { flat(228, '#a56e4c'); for (let n = 0; n < 60; n++) { const x = -260 + n * 16, y = 236 + RN[n] * 60, w = Math.sin(now * 1.4 + n) * 2; limb([[x, y], [x + w, y - 9]], '#cf9a5c', 2); limb([[x + 4, y], [x + 7 + w, y - 7]], '#cf9a5c', 2); } bush(300, 238, 0.7, '#7d7a52'); bush(20, 240, 0.8, '#7d7a52'); const x = f > 0.02 ? lerp(120, 156, f) : 120; person('isaac', x, 256, { step: f > 0.02 && f < 0.9 ? now * 4 : null, nod: lerp(0.32, -0.06, ramp(f, 0.7, 1)), h1: ramp(f, 0.7, 1) > 0.5 ? [15, -94] : [9, -45], h2: [7, -43] }); });
    },
    /** 田野里碰面：左边以撒，右边骆驼、利百加、老仆人 */
    meet({ now, p, s, B }) {
      const v = cam(p, now), o = p.off, w = Math.sin(now * 2) * 2; sky('dusk', v, now, { sun: [66, 146, 22], hills: ['#8a5f7a', '#74506a'] });
      lens(v, 1, () => { flat(222, '#a56e4c'); for (let n = 0; n < 60; n++) { const x = -260 + n * 16, y = 236 + RN[n] * 60; limb([[x, y], [x + Math.sin(now * 1.4 + n) * 2, y - 8]], '#c89058', 2); } camel(480, 248, 0.9, now + 1, { face: -1, load: 2, ride: rider('nurse') }); const dn = B.at.includes('抬起眼') ? ramp(s, 1.6, 3.6) : 1, off = B.at.includes('抬起眼') ? ramp(s, 3.4, 4.4) : 1;
        camel(398, 254, 1, now, { face: -1, load: 2, down: dn, ride: off < 0.5 ? rider('rebekah', { h1: [18, -34] }) : undefined }); if (off < 0.5 && dn > 0) fade(0, () => {});
        const ix = lerp(60, 150, p.near), rx = 268; person('isaac', ix, 256, { k: lerp(0.86, 1, p.near), step: Math.abs(p.near - B.p.near) > 0.02 ? now * 4.6 : null, nod: 0.05, h1: [9, -45] });
        if (off >= 0.5) { const vl = p.veil, ask = B.at.includes('抬起眼') && s > 4.6; person('rebekah', rx, 256, { face: -1, nod: 0.06 + 0.1 * vl, h1: ask ? [36, -72] : vl > 0.05 && vl < 0.9 ? [14, -92] : vl > 0.05 ? [12, -56] : [9, -46], h2: vl > 0.05 && vl < 0.9 ? [8, -96] : undefined }); veil(rx, 256, 1, -1, vl); }
        const sx = lerp(lerp(318, 206, ramp(p.tell + o, 0, 1)), 338, o); person('steward', sx, 258, { face: o > 0.5 ? -1 : -1, step: Math.min(o, 1 - o) > 0.04 || (p.tell > 0.04 && p.tell < 0.94 && o < 0.02) ? now * 5 : null, nod: 0.06 + 0.2 * o, lean: 0.04, h1: p.tell > 0.6 ? [30, -62 + w] : o > 0.6 ? [9, -46] : [18, -50], h2: p.tell > 0.6 ? [22, -50 - w] : o > 0.6 ? [7, -44] : undefined }); });
    },
    /** 帐篷里，灯亮了 */
    inside({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3038', '#8a5a40']); lens(v, 0.85, () => { drape(14, 0.07); limb([[-600, 58], [1000, 58]], '#8a6248', 5); limb([[110, -300], [110, 222]], '#8a6248', 6); limb([[296, -300], [296, 222]], '#8a6248', 6); });
      lens(v, 1, () => { flat(220, '#7a4e3e'); poly([[60, 232], [340, 232], [378, 272], [22, 272]], '#9a4a48'); for (let n = 0; n < 8; n++) limb([[76 + n * 36, 234], [46 + n * 44, 270]], '#d9a868', 1.8); glow(202, 206, 230, 0.7, '255,196,116'); jar(330, 250, 0.95); box(48, 224, 40, 24, '#7a5236', 3); poly([[44, 220], [92, 220], [90, 230], [46, 230]], '#7f9fb8'); limb([[45, 229], [91, 229]], '#e9dcc0', 2);
        limb([[202, 254], [202, 222]], '#6b4530', 4); limb([[190, 256], [214, 256]], '#6b4530', 5); limb([[190, 222], [214, 222]], '#6b4530', 5); oil(201, 218, 1.5, now); const b = Math.sin(now * 1.2) * 0.03; person('isaac', 150, 258, { sit: 1, seat: 11, legs: 'cross', nod: 0.1 + b, h1: [40, -20] }); person('rebekah', 252, 258, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.16 - b, h1: [40, -20] }); });
    },
  };
  /** 面纱：从头上放下来，盖住脸和肩 */
  function veil(x, y, k, face, a) { if (a < 0.02) return; put(x, y, k, () => { const q = 'rgba(250,226,220,.8)', y1 = lerp(-100, -56, a); oval(1, -98, 14, 13.4, q); poly([[-13, -97], [15, -97], [lerp(15, 17, a), y1 + 3], [2, y1 + 6], [lerp(-13, -18, a), y1]], q); limb([[lerp(15, 17, a), y1 + 3], [2, y1 + 6], [lerp(-13, -18, a), y1]], '#f0c46a', 1.8); limb([[-11, -104], [0, -109], [12, -104]], '#c9566a', 2.2); }, 0, face); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
