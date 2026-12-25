// 《创世记》第 43 章，「讲成故事」的写法：粮食吃完了，父亲不得不放开便雅悯；约瑟隔了二十多年看见同母的弟弟，躲进里屋哭了，又出来吃饭，谁也没认出他。
// 镜头：p 里的 cx、cy、z。约瑟的大厅、麻袋、银包在 egypt-stage.js，人物长相在 bible-stage.js 的 FOLK，这里只加几个没有名字的哥哥。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage, robedLook } from './egypt-stage.js';
import { RN, chain } from './people.js';

/** 哥哥们，从大到小；44 章用同一排人 */
const MORE = { ...EGYPT_FOLK, ...BROTHERS };
const TEN = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun'], NINE = TEN.filter((w) => w !== 'simeon'), ELEVEN = [...TEN, 'benjamin'];

const START = {
  tent: { cx: 170, cy: 150, z: 1, scoop: 0, jx: 78, kneel: 0, hand: 1, talk: 0, pray: 0, nod: 0, up: 0, rise: 0 },
  drought: { cx: 60, cy: 150, z: 0.9 },
  sold: { cx: 120, cy: 150, z: 0.9, go: 0 },
  grave: { cx: 200, cy: 150, z: 1.1 },
  gift: { cx: 200, cy: 140, z: 1.2, n: 0, silver: 0, egypt: 0 },
  slope: { cx: 120, cy: 140, z: 1, go: 0 },
  hall: { cx: 230, cy: 150, z: 1, bow: 0, ben: 0, up: 0, rise: 0, jx: HALL.seat, face: -1, sit: 1, gone: 0, open: 0, steward: 0, crowd: 1, eleven: 1, gifts: 0, nod: 0, lean: 0 },
  camp: { cx: 200, cy: 150, z: 1 },
  street: { cx: 40, cy: 150, z: 0.9, x: 0, silver: 0, simeon: 0, turn: 0 },
  yard: { cx: 170, cy: 150, z: 1 },
  dreamstars: { cx: 200, cy: 150, z: 0.95, bow: 0 },
  young: { cx: 200, cy: 150, z: 1.1, coat: 0 },
  inner: { cx: 200, cy: 150, z: 1.1, wash: 0 },
  feast: { cx: 150, cy: 150, z: 0.8, night: 0, drink: 0, look: 0, serve: 0, cup: 0 },
};
export const BEATS = chain(START, [
  ['罐子见底了。勺子刮在陶底上', 'tent', 6, { cx: 312, cy: 196, z: 2.4, scoop: 1 }],
  ['外面的地裂着口子', 'drought', 7, { cx: 250, cy: 146, z: 1.05 }],
  ['上次从埃及驮回来的粮食', 'tent', 6, { cx: 232, cy: 164, z: 1.7, scoop: 0, talk: 1 }],
  ['九个大儿子站在那里', 'tent', 5, { cx: 96, cy: 148, z: 1.05, talk: 0 }],
  ['犹大先开了口', 'tent', 6, { cx: 146, cy: 150, z: 1.5, jx: 132, up: 1 }],
  ['他说的弟弟是便雅悯', 'tent', 6, { cx: 224, cy: 178, z: 2.5, up: 0 }],
  ['就是他们卖掉的约瑟', 'sold', 8, { cx: 262, cy: 150, z: 1.05, go: 1 }],
  ['你要是不肯打发他去', 'tent', 5, { cx: 160, cy: 152, z: 1.9, jx: 136, up: 1 }],
  ['父亲的手搭在便雅悯肩上', 'tent', 6, { cx: 220, cy: 182, z: 3.2, up: 0, nod: 0.1 }],
  ['是那个人问的，儿子们说', 'tent', 6, { cx: 70, cy: 138, z: 1.45, jx: 128, talk: 0 }],
  ['他最爱的妻子拉结', 'grave', 8, { cx: 206, cy: 158, z: 1.45 }],
  ['犹大走过去，在父亲面前跪下', 'tent', 7, { cx: 186, cy: 170, z: 1.7, jx: 158, kneel: 1, nod: 0 }],
  ['我来为他作保', 'tent', 6, { cx: 172, cy: 180, z: 2.7, up: 1 }],
  ['我要是不把他带回来', 'tent', 6, { cx: 150, cy: 144, z: 0.9, up: 0.4 }],
  ['犹大自己也没了两个儿子', 'tent', 5, { cx: 142, cy: 178, z: 2.1, up: 0 }],
  ['父亲望着那只空罐子', 'tent', 6, { cx: 270, cy: 178, z: 1.9, jx: 146, kneel: 1, up: 0, rise: 1, nod: 0.1 }],
  ['他叫他们把这地方最好的东西装起来', 'gift', 8, { cx: 204, cy: 186, z: 1.16, n: 6 }],
  ['还有一件怪事没有弄清楚', 'gift', 6, { cx: 424, cy: 196, z: 1.9, n: 6, silver: 1 }],
  ['最后一样，他停了停才说出来', 'tent', 6, { cx: 226, cy: 172, z: 2.2, rise: 0, hand: 1, nod: 0.3 }],
  ['他把手从便雅悯肩上拿开', 'tent', 7, { cx: 222, cy: 136, z: 1.5, hand: 0, pray: 1, nod: -0.25 }],
  ['至于我', 'tent', 6, { cx: 246, cy: 168, z: 2.6, pray: 0, nod: 0.35 }],
  ['十个人牵着驴走下坡去', 'slope', 9, { cx: 200, cy: 140, z: 0.85, go: 1 }],
  ['埃及。买粮的人一个跟着一个', 'hall', 7, { cx: 160, cy: 132, z: 0.8 }],
  ['约瑟抬起头。他的哥哥们又来了', 'hall', 6, { cx: -150, cy: 150, z: 1.25, ben: 1, eleven: 0 }],
  ['他被卖掉的那一年', 'young', 7, { cx: 206, cy: 166, z: 1.7 }],
  ['他转过脸，对管家说', 'hall', 7, { cx: 352, cy: 144, z: 1.8, steward: 1, face: 1, up: 0.6, ben: 1, eleven: 0 }],
  ['管家在前面走', 'street', 8, { cx: 190, cy: 130, z: 0.85, x: 150 }],
  ['别的买粮人都没有被带到这里来', 'street', 6, { cx: 140, cy: 158, z: 1.5, x: 168 }],
  ['到了门口，他们不肯再往里走', 'street', 6, { cx: 270, cy: 146, z: 1.25, x: 224, turn: 1 }],
  ['他们抢着讲那天晚上的事', 'camp', 7, { cx: 206, cy: 178, z: 1.7 }],
  ['一只只手伸到管家面前', 'street', 6, { cx: 268, cy: 176, z: 2.6, silver: 1, x: 236, turn: 1 }],
  ['管家没有接', 'street', 6, { cx: 300, cy: 150, z: 1.9, silver: 0.5 }],
  ['是西缅。上次他当着他们的面', 'street', 7, { cx: 322, cy: 154, z: 1.55, silver: 0, simeon: 1 }],
  ['有人端水来，给他们洗脚', 'yard', 7, { cx: 214, cy: 160, z: 1.2 }],
  ['他们听说要在这里吃饭', 'gift', 7, { cx: 204, cy: 178, z: 1.14, n: 6, egypt: 1 }],
  ['约瑟回来了。十一个人把礼物', 'hall', 7, { cx: 190, cy: 146, z: 0.95, bow: 1, gifts: 1, ben: 1, crowd: 0 }],
  ['约瑟梦见的星星', 'dreamstars', 8, { cx: 200, cy: 150, z: 1.1, bow: 1 }],
  ['约瑟问他们好', 'hall', 6, { cx: 306, cy: 150, z: 1.7, bow: 1, gifts: 1, ben: 1, crowd: 0, lean: 0.12 }],
  ['他还活着吗？」', 'hall', 5, { cx: 326, cy: 144, z: 2.6, lean: 0.28 }],
  ['你的仆人、我们的父亲平安', 'hall', 6, { cx: 96, cy: 176, z: 1.35, lean: 0.1 }],
  ['约瑟抬起眼，便雅悯就在他面前', 'hall', 7, { cx: 278, cy: 154, z: 1.55, rise: 1, lean: 0.1 }],
  ['这就是你们对我说起的最小的弟弟吗', 'hall', 5, { cx: 236, cy: 158, z: 2.2 }],
  ['我儿，愿上帝恩待你', 'hall', 6, { cx: 296, cy: 146, z: 2, up: 1, lean: 0.26 }],
  ['他心里发热，眼睛也热', 'hall', 5, { cx: 330, cy: 142, z: 3, up: 0, nod: 0.35, lean: 0.12 }],
  ['他转身就走，走得很急', 'hall', 6, { cx: 440, cy: 144, z: 1.25, jx: 488, face: 1, sit: 0, nod: 0.2, open: 1 }],
  ['他在那里哭了', 'inner', 8, { cx: 196, cy: 160, z: 1.75 }],
  ['帘子外面，十一个人还等在原地', 'hall', 6, { cx: 220, cy: 138, z: 0.85, gone: 1, open: 0, sit: 0, jx: 488, bow: 0, rise: 1, gifts: 1, ben: 1, crowd: 0 }],
  ['他用水洗了脸', 'inner', 7, { cx: 268, cy: 172, z: 2.2, wash: 1 }],
  ['饭摆了三处', 'feast', 8, { cx: 170, cy: 132, z: 0.66 }],
  ['兄弟们的座位是排好的', 'feast', 8, { cx: -60, cy: 164, z: 1.3 }],
  ['十一个人你看我，我看你', 'feast', 6, { cx: 100, cy: 168, z: 1.75, look: 1 }],
  ['便雅悯的那一份，堆得像一座小山', 'feast', 7, { cx: -204, cy: 180, z: 2.2, serve: 1, look: 0 }],
  ['从前家里也有一个弟弟', 'young', 8, { cx: 170, cy: 152, z: 1.15, coat: 1 }],
  ['约瑟看着他们的脸', 'feast', 5, { cx: 306, cy: 162, z: 2.2, serve: 1, night: 0.2 }],
  ['哥哥们照样吃', 'feast', 7, { cx: -20, cy: 158, z: 1.05, drink: 1, night: 0.5 }],
  ['天黑了，灯点起来了', 'feast', 8, { cx: 302, cy: 176, z: 3, night: 1, cup: 1, drink: 0.6 }],
]);

/** 离开一会儿又回到同一个布景：人和东西接着上次的样子演，不从头来；FLAG 是有或没有的，直接换 */
const FLAG = new Set(['crowd', 'eleven', 'steward', 'gone', 'coat', 'egypt', 'gifts', 'face', 'n']);
const keep = (o) => {
  const { B, s, p } = o, i = BEATS.indexOf(B); if (i < 1) return o; const q = { ...p }; for (const k of FLAG) if (k in q) q[k] = B.p[k];
  if (BEATS[i - 1].set !== B.set) { let j = i - 1; while (j >= 0 && BEATS[j].set !== B.set) j--; if (j >= 0) for (const k of Object.keys(q)) if (!FLAG.has(k) && !['cx', 'cy', 'z'].includes(k)) q[k] = lerp(BEATS[j].p[k], B.p[k], ramp(s, 0, Math.min(B.dur, 3.2))); }
  return { ...o, p: q };
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...MORE, robed: robedLook(g) }), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, stars, ridge, flat, sky, tent, bush, rock, camel, donkey, jar, dust, palm } = S;
  const dim = E.dim, br = (now, i = 0) => Math.sin(now * 1.2 + i * 1.7) * 0.5;
  /** 一小块礼物：0 香脂罐 1 蜜罐 2 香料包 3 没药 4 开心果 5 杏仁 */
  const present = (i, x, y, k = 1) => put(x, y, k, () => {
    if (i === 0) { S.jar(0, 0, 0.62, '#d9b98a'); oval(0, -19, 5, 3, '#7a3a26'); } else if (i === 1) { S.jar(0, 0, 0.7, '#c2713f'); oval(0, -21, 5, 2.4, '#f0b030'); limb([[4, -20], [8, -14], [7.6, -9]], '#f0b030', 2.6); }
    else if (i === 2) { oval(0, -8, 11, 8.4, '#a8543f'); poly([[-4, -15], [-7, -22], [0, -19], [7, -22], [4, -15]], '#c9705a'); limb([[-5, -15], [5, -15]], '#f0d9a0', 2); } else if (i === 3) { oval(0, -2, 15, 4.4, '#7a5a3a'); for (const [u, w, r] of [[-6, -5, 4], [3, -5, 4.4], [-1, -9, 3.8], [8, -4, 3]]) { oval(u, w, r, r * 0.86, '#a8481f'); oval(u - 1, w - 1, r * 0.4, r * 0.3, '#e59a5a'); } }
    else { const c = i === 4 ? ['#b9c98a', '#8fa35c', '#e0cfa0'] : ['#c98a4f', '#a86a34', '#dba468']; oval(0, -3, 16, 5, '#8a6440'); for (let n = 0; n < 15; n++) { const r = Math.floor(n / 6), u = ((n % 6) - 2.5 + (r % 2) * 0.5) * 4.2 * (1 - r * 0.22); oval(u, -5 - r * 3.4, 3.2, 2.1, c[n % 3], RN[n] * 2); } limb([[-16, -3], [-11, 1.4], [11, 1.4], [16, -3]], '#6d4a2c', 3); }
  });
  /** 一碗饭；big 1 是便雅悯那一份 */
  const dish = (x, y, big = 0) => { const h = lerp(5, 22, big), w = lerp(8, 16, big); if (big > 0.05) { g.beginPath(); g.moveTo(x - w, y - 5); g.quadraticCurveTo(x - w * 0.5, y - 5 - h * 1.1, x, y - 5 - h); g.quadraticCurveTo(x + w * 0.5, y - 5 - h * 1.1, x + w, y - 5); g.closePath(); g.fillStyle = '#d99a55'; g.fill(); for (let n = 0; n < 9; n++) { const u = RN[n + 11] * 2 - 1; oval(x + u * w * 0.7, y - 6 - (1 - Math.abs(u)) * h * 0.8 * RN[n + 31], 3.4, 2.4, ['#8a4a2a', '#f0c878', '#8fae5a'][n % 3], u); } } else for (const u of [-3.4, 0.4, 4]) oval(x + u, y - 6, 3.4, 2.6, u ? '#d99a55' : '#8a4a2a'); poly([[x - w - 2, y - 6], [x + w + 2, y - 6], [x + w * 0.5, y], [x - w * 0.5, y]], '#4f8f98'); limb([[x - w - 2, y - 6], [x + w + 2, y - 6]], '#cfe4e2', 1.6); };
  const beaker = (hx, hy, c = '#c98a5a') => poly([[hx - 4, hy - 9], [hx + 4.6, hy - 9], [hx + 3, hy + 2], [hx - 2.6, hy + 2]], c);
  const SETS = {
    /** 父亲的帐篷里：右边父亲坐着，便雅悯挨着他，九个哥哥站在左边，空罐子在最右 */
    tent({ now, p, B }) {
      const v = cam(p, now); wash(['#3a2c34', '#5d4440', '#7a5a48']);
      lens(v, 0.8, () => {
        for (let n = -12; n < 18; n++) { const x = n * 62 + 10; poly([[x, -400], [x + 34, -400], [x + 30, 224], [x - 2, 224]], n % 2 ? '#664a42' : '#573f3c'); limb([[x + 30, -300], [x + 28, 222]], 'rgba(30,18,24,.25)', 2); }
        for (let n = -12; n < 18; n++) { const x = n * 62; poly([[x, 40], [x + 62, 40], [x + 31, 62]], '#4a353a'); } box(-1500, 20, 3400, 22, '#4a353a'); limb([[-1500, 42], [1900, 42]], '#c98a5a', 2);
        poly([[-150, 226], [-120, 74], [-74, 60], [-40, 80], [-22, 226]], '#f3d9a0'); glow(-86, 150, 150, 0.6, '255,230,170');
      });
      lens(v, 1, () => {
        flat(222, '#8f6a4c'); poly([[-130, 222], [-20, 222], [120, 290], [-200, 290]], 'rgba(255,226,160,.22)'); limb([[178, -200], [178, 226]], '#4a3028', 7);
        box(188, 232, 116, 8, '#a8433f', 3); for (let n = 0; n < 9; n++) limb([[196 + n * 13, 233], [196 + n * 13, 239]], '#f0c46a', 2);
        const jx = p.jx, row = NINE.filter((w) => w !== 'judah');
        row.forEach((w, i) => { const back = i % 2; person(w, 96 - i * 22 - (i > 3 ? 8 : 0), 226 + (back ? 0 : 9), { k: back ? 0.95 : 1, face: 1, nod: 0.08 + (i % 3) * 0.05, breath: br(now, i), h1: i === 2 ? [15, -44] : null }); });
        // 父亲：坐着，手搭在便雅悯肩上；pray 1 双手举起来
        const pr = p.pray, lh = [lerp(16, lerp(24, 24, pr), Math.max(p.hand, pr)), lerp(-26, lerp(-42, -92, pr), Math.max(p.hand, pr))], tk = p.talk * Math.sin(now * 1.7) * 2;
        person('jacobold', 250, 236, { face: p.rise > 0.5 ? 1 : -1, sit: 1, seat: 24, lean: 0.1 - 0.06 * pr, nod: p.nod, breath: br(now), h1: p.rise > 0.5 ? [22, -36] : lh, h2: pr > 0.02 ? [lerp(12, 14, pr), lerp(-34, -92, pr)] : p.talk > 0.02 ? [lerp(14, 28, p.talk), lerp(-34, -54 + tk, p.talk)] : null });
        box(236, 212, 34, 24, '#6d4a3a', 6); limb([[238, 213], [268, 213]], '#c98a5a', 3);
        person('benjamin', 214, 238, { face: -1, sit: 1, seat: 13, legs: 'cross', k: 0.94, nod: 0.1, breath: br(now, 2) });
        if (p.rise < 0.5 && pr < 0.5 && p.hand > 0.5) { const hx = 250 - lh[0], hy = 236 + lh[1]; limb([[hx + 15, hy - 1], [hx + 1, hy]], FOLK.jacobold.skin, 6); oval(hx - 1, hy + 1, 5.4, 4, FOLK.jacobold.skin); for (const u of [-3, 0, 3]) limb([[hx + u, hy + 1], [hx + u - 1.6, hy + 5]], FOLK.jacobold.skin, 2.2); }
        // 犹大：从人堆里走出来，跪下
        const mv = Math.abs(p.jx - B.p.jx) > 2 && p.kneel < 0.6, kn = p.kneel;
        person('judah', jx, 238, { face: 1, sit: ramp(kn, 0.35, 1), seat: 15, legs: kn > 0.7 ? 'cross' : 'front', step: mv ? now * 6 : null, lean: 0.06 + 0.12 * kn, breath: br(now, 4), h1: p.up > 0.02 ? [lerp(12, 31, p.up), lerp(kn > 0.5 ? -26 : -40, kn > 0.5 ? -47 : -60, p.up)] : null, h2: p.up > 0.02 && kn > 0.5 ? [lerp(10, 26, p.up), lerp(-26, -43, p.up)] : null });
        // 空罐子：勺子刮着底
        const sc = p.scoop, q = Math.sin(now * 4) * 3; if (sc > 0.02) { person('woman2', 352, 240, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.24, nod: 0.2, h1: [33 + q * 0.4, -42], h2: [22, -30] }); }
        put(312, 242, 1.15, () => { oval(0, -33, 11, 3.4, '#3a2420'); if (sc > 0.02) { limb([[-1 + q * 0.6, -24], [6 + q * 0.3, -44]], '#c9975a', 3); } jar(0, 0, 1, '#b0653a'); oval(0, -31.4, 8, 2, '#2a1a1c'); });
        for (let n = 0; n < 5; n++) oval(290 + RN[n] * 46, 244 + RN[n + 9] * 5, 1.5, 1, '#e2b95c');
        jar(384, 240, 0.8, '#8f5236'); put(414, 238, 1, () => { oval(0, -5, 16, 5, '#7a4a30'); });
      });
    },
    /** 旱地 */
    drought({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 44, 20], hills: ['#c9ab84', '#b08c66'], y: 192 }); glow(300, 40, 260, 0.35, '255,240,190');
      lens(v, 1, () => { flat(210, '#c79a68');
        for (let r = 0; r < 6; r++) for (let n = -8; n < 16; n++) { const y = 218 + r * r * 4 + r * 8, w = 40 + r * 10, x = n * w + (r % 2) * w * 0.5 + RN[(n + 9) * 6 + r] * 10; limb([[x, y], [x + w * 0.4, y + 3 + r], [x + w * 0.52, y + 10 + r * 3]], '#8a5f3e', 1.4 + r * 0.5); limb([[x + w * 0.4, y + 3 + r], [x + w, y - 1]], '#8a5f3e', 1.2 + r * 0.5); }
        for (const [x, k] of [[96, 1], [360, 1.25]]) put(x, 226, k, () => { limb([[0, 0], [-2, -28], [4, -54]], '#6d4c38', 6); limb([[-2, -28], [-20, -48], [-32, -50]], '#6d4c38', 3.4); limb([[1, -38], [18, -56], [20, -68]], '#6d4c38', 3); limb([[-20, -48], [-22, -62]], '#6d4c38', 2.2); });
        tent(232, 224, 0.62); tent(286, 220, 0.5, 0, '#5a4650', '#43343f'); for (let n = 0; n < 26; n++) { const x = -240 + n * 34, h = 6 + RN[n] * 7; limb([[x, 232 + RN[n + 4] * 16], [x + 3, 232 + RN[n + 4] * 16 - h]], '#b98a4a', 1.8); } dust(214, now, 0.13); });
    },
    /** 二十多年前：商队带走约瑟，犹大手里接过银子 */
    sold({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#8a5a6e', '#73495e'], y: 200 });
      lens(v, 1, () => { flat(216, '#b98a62'); for (const [x, k] of [[-90, 1], [20, 0.7], [440, 0.9]]) rock(x, 226, k); const t = p.go * 40;
        // 坑：空了
        oval(-10, 252, 34, 8, '#8a6446'); oval(-10, 252, 27, 5.6, '#2c1c22');
        ['reuben', 'simeon', 'levi'].forEach((w, i) => w !== 'reuben' && person(w, -58 - i * 6 + (i - 1) * 32, 236, { face: 1, nod: 0.1, breath: br(now, i) })); person('naphtali', 34, 232, { face: 1, k: 0.96, breath: br(now, 3) });
        person('judah', 66, 240, { face: 1, h1: [30, -48], h2: [16, -44], breath: br(now) }); E.silver(98, 194, 0.95);
        person('man2', 128, 240, { face: -1, h1: [27, -50] });
        const w = now * 4.2; camel(262 + t, 236, 1, now, { load: 1, go: 1 }); camel(364 + t, 232, 0.95, now + 1, { load: 1, go: 1, c: '#b98a56', d: '#977045' });
        person('josephp', 196 + t, 240, { k: 0.88, face: 1, step: w, nod: 0.3, h1: [24, -46], h2: [22, -44] }); limb([[196 + t + 22, 198], [228 + t, 200], [240 + t, 190]], '#e8d2a0', 2); dust(238, now, 0.14); });
      dim(0.12);
    },
    /** 拉结的墓：一堆石头，老人抱着刚出生的孩子，旁边站着小约瑟 */
    grave({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6d4a6c', '#573a5a'], y: 200 });
      lens(v, 1, () => { flat(218, '#8a6a58'); poly([[-1500, 250], [1900, 236], [1900, 262], [-1500, 282]], '#a5836a'); for (const [x, k] of [[60, 1], [360, 1.2]]) bush(x, 228, k, '#4f5a4c');
        put(272, 232, 1, () => { for (const [u, w, a, b, c] of [[-26, -16, 26, 16, '#a08c86'], [0, -17, 28, 17, '#8f7c78'], [-20, -32, 40, 17, '#b09c94'], [-13, -72, 25, 42, '#c0aca2'], [4, -72, 8, 42, '#a08c86']]) box(u, w, a, b, c, 5); });
        person('jacobold', 206, 238, { face: 1, nod: 0.32, lean: 0.06, h1: [19, -52], h2: [16, -46], breath: br(now) }); put(222, 188, 1, () => { oval(0, 0, 12, 7, '#f0e6d0', -0.25); oval(8, -4, 4.6, 4.6, '#b57c55'); limb([[-8, 3], [6, 5]], '#c9b48a', 2); });
        person('josephp', 162, 242, { k: 0.66, face: 1, nod: 0.2, h1: [20, -50], breath: br(now, 2) }); });
      dim(0.1);
    },
    /** 近看礼物，一样一样摆上来；egypt 1 是在约瑟家的桌上 */
    gift({ s, now, p, B }) {
      const v = cam(p, now), eg = p.egypt > 0.5; wash(eg ? ['#4a466f', '#6a6284', '#8d7a90'] : ['#4a353a', '#6a4c44', '#86624c']);
      if (eg) lens(v, 0.6, () => { E.frieze(-900, 1300, 70, 1.3); for (let n = -4; n < 8; n++) E.column(n * 150 + 40, 260, 260, 34, '#b8926c', '#987656'); }); else lens(v, 0.6, () => { for (let n = -14; n < 24; n++) box(n * 58, -300, 28, 700, 'rgba(40,24,28,.16)'); });
      lens(v, 1, () => {
        if (eg) { box(-1500, 212, 3400, 14, '#d9b07a'); box(-1500, 226, 3400, 500, '#a8784c'); for (let n = -20; n < 40; n++) poly([[n * 36, 230], [n * 36 + 12, 244], [n * 36 + 24, 230]], n % 2 ? '#2f7f8a' : '#b8433a'); poly([[40, 212], [374, 212], [386, 225], [28, 225]], '#f1e6cc'); }
        else { box(-1500, 192, 3400, 500, '#8f6a4c'); poly([[30, 196], [540, 196], [590, 268], [-16, 268]], '#a8433f'); for (let n = 0; n < 19; n++) limb([[44 + n * 27, 200], [4 + n * 32, 264]], n % 2 ? '#c9705a' : '#8a3234', 3); limb([[30, 196], [540, 196]], '#f0c46a', 3); limb([[-1500, 74], [1900, 74]], '#4a3028', 6); for (const [x, k] of [[96, 1], [318, 1.15]]) put(x, 76, k, () => { limb([[-8, 0], [-3, 16]], '#c9a86c', 2); limb([[8, 0], [3, 16]], '#c9a86c', 2); poly([[-4, 14], [5, 14], [15, 36], [10, 56], [-9, 56], [-15, 36]], '#7a4a30'); poly([[2, 14], [5, 14], [15, 36], [10, 56], [2, 56]], '#643a26'); }); limb([[206, 74], [206, 112]], '#c9a86c', 2); oil(206, 120, 1.3, now); }
        const X = [70, 120, 172, 226, 284, 340], Q = eg ? 1.7 : 1.9, first = B.p.silver < 0.5; for (let i = 0; i < 6; i++) { const t = first ? ramp(s, 0.2 + i * 0.62, 0.9 + i * 0.62) : 1; if (t > 0.01) present(i, X[i], (eg ? 219 : 224) - (1 - t) * 46, Q); if (first && t > 0.02 && t < 1) { const hx = X[i], hy = 224 - (1 - t) * 46 - 34; limb([[hx + 40, hy - 96], [hx + 22, hy - 40], [hx + 6, hy - 4]], i % 2 ? FOLK.judah.skin : FOLK.brother2.skin, 9); limb([[hx + 40, hy - 96], [hx + 27, hy - 55]], i % 2 ? FOLK.judah.cloth : FOLK.brother2.cloth, 17); oval(hx + 5, hy - 2, 6.4, 5.6, i % 2 ? FOLK.judah.skin : FOLK.brother2.skin); } }
        if (p.silver > 0.02) for (let n = 0; n < 8; n++) { const t = ramp(p.silver, n * 0.09, n * 0.09 + 0.3), r = Math.floor(n / 4); if (t > 0.02) fade(t, () => E.silver(396 + (n % 4) * 32 - r * 12, 214 + r * 20 - (1 - t) * 30, 1.5, n === 6 ? 1 : 0, 0)); }
      });
    },
    /** 十个人牵着驴下坡，父亲站在帐篷门口 */
    slope({ now, p }) {
      const v = cam(p, now), Y = (x) => 196 + (x - 40) * 0.13; sky('dawn', v, now, { sun: [340, 150, 17], hills: ['#a87a86', '#8a6478'], y: 206 });
      lens(v, 1, () => { poly([[-1500, Y(-1500)], [1900, Y(1900)], [1900, 1300], [-1500, 1300]], '#b08a62'); poly([[70, Y(70) + 8], [1900, Y(1900) + 14], [1900, Y(1900) + 38], [60, Y(60) + 24]], '#d0aa7c'); for (const [x, k] of [[-120, 0.9], [150, 0.7], [440, 1]]) bush(x, Y(x) + 4, k, '#8a7f58');
        tent(-18, Y(-18) + 6, 1.15); person('jacobold', 44, Y(44) + 12, { face: 1, nod: 0.05, breath: br(now), h1: [15, -82] }); limb([[44, 0], [44, 0]], 'rgba(0,0,0,0)', 1);
        const o = 100 + p.go * 90; ELEVEN.filter((w) => w !== 'simeon').reverse().forEach((w, i) => { const x = o + i * 25 + (i % 2) * 5, y = Y(x) + 14 + (i % 2) * 8; person(w, x, y, { k: 0.76, face: 1, step: now * 5 + i * 1.9, h1: i % 3 === 1 ? [22, -46] : null, nod: 0.06 }); }); for (const d of [-40, 62, 158, 262]) donkey(o + d, Y(o + d) + (d < 0 ? 18 : 32), 0.74, now + d, { load: 1, go: 1 }); dust(236, now, 0.12); });
    },
    /** 约瑟的大厅 */
    hall({ s, now, p, B }) {
      const v = cam(p, now); E.hall(v, now, { curtain: p.open });
      lens(v, 1, () => {
        for (const [x, w] of [[436, 'guard']]) { person(w, x, 226, { k: 0.98, face: -1, h1: [17, -58], breath: br(now, x) }); limb([[x - 17, 226], [x - 17, 108]], '#8a5a34', 3); poly([[x - 21, 110], [x - 17, 94], [x - 13, 110]], '#d9a24a'); }
        // 平时来买粮的埃及人
        if (p.crowd > 0.5) { const C = [['egyptman', 206], ['woman', 168], ['man', 128], ['egyptman', 88], ['woman2', 50], ['man2', 10], ['egyptman', -30]]; C.forEach(([w, x], i) => person(w, x, 238, { face: 1, breath: br(now, i), h1: i === 0 ? [28, -52] : [18, -44], nod: i ? 0.06 : 0.16 })); for (const x of [186, 108, 30]) E.sack(x, 246, 0.8, { open: 1 }); person('scribe', 238, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', h1: [24, -30 + Math.sin(now * 5)], nod: 0.3 }); box(206, 215, 20, 4, '#f1e6cc', 1); }
        if (p.crowd < 0.5 || B.p.ben > 0.5) {
          const who = p.eleven > 0.5 ? ELEVEN : ELEVEN.filter((w) => w !== 'simeon'), N = who.length, bw = p.bow;
          if (p.gifts > 0.3) for (let i = 0; i < 6; i++) present(i, 214 + (i % 3) * 21, 238 + Math.floor(i / 3) * 11, 0.85);
          who.forEach((w, i) => {
            const ben = w === 'benjamin', r = i % 2, x = bw > 0.02 || p.gifts > 0.3 ? 136 - i * 26 : p.eleven < 0.5 ? -62 - i * 22 : 128 - i * 27, y = 236 + (r ? 0 : 13);
            if (ben) return; const b = bw * ramp(bw, 0.02 * i, 0.5 + 0.045 * i);
            if (b > 0.03) E.bowing(w, x, y, b, { face: 1 }); else person(w, x, y, { face: 1, nod: 0.1, breath: br(now, i), step: p.eleven < 0.5 && s < 1.6 && p.steward < 0.5 ? now * 5 + i : null });
          });
          // 便雅悯：最前面一点，rise 1 抬起身来
          const bx = p.eleven < 0.5 ? -136 : 186, b = bw * (1 - p.rise); if (p.eleven < 0.5) person('benjamin', -272, 250, { face: 1, k: 0.96, nod: 0.05, breath: br(now, 9) }); else if (bw > 0.5 && p.rise > 0.02) person('benjamin', bx, 248, { face: 1, sit: 1, seat: 15, legs: 'cross', k: 0.96, lean: lerp(1.3, 0.02, p.rise), nod: lerp(0.4, -0.12, p.rise), h1: [lerp(44, 15, p.rise), lerp(-4, -24, p.rise)], breath: br(now, 9) }); else E.bowing('benjamin', bx, 248, b, { face: 1, k: 0.96, breath: br(now, 9) });
        }
        if (p.steward > 0.5) person('steward', 392, 226, { face: -1, lean: 0.12, nod: 0.16, breath: br(now, 5), h1: [16, -42] });
        // 约瑟
        if (p.gone < 0.5) { const st = p.sit, wk = Math.abs(p.jx - B.p.jx) > 3, up = p.up, y = lerp(224, HALL.dais, cl((420 - p.jx) / 40)); E.lord(p.jx, y, { face: st > 0.95 && p.steward > 0.5 ? 1 : p.face < 0 ? -1 : 1, sit: st, seat: HALL.sitH, lean: p.lean + (wk ? 0.16 : 0), nod: p.nod, step: wk ? now * 8 : null, breath: br(now), h1: up > 0.02 ? [lerp(16, 32, up), lerp(-40, -62, up)] : p.nod > 0.3 && st > 0.5 ? [22, -60] : null }); }
      });
    },
    /** 过夜的地方：袋口上是银子 */
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c2f5c', '#24264c'], y: 200 });
      lens(v, 1, () => { flat(216, '#4a4358'); donkey(330, 226, 0.95, now, { face: -1 }); donkey(60, 222, 0.85, now, {}); for (const [x, k] of [[40, 0.8], [382, 1]]) rock(x, 232, k, '#5a5270', '#443e5a');
        glow(200, 200, 190, 0.45, '255,180,100'); person('naphtali', 262, 236, { face: -1, k: 0.96, nod: 0.25, h1: [18, -66], breath: br(now, 1) }); person('dan', 118, 238, { face: 1, nod: 0.3, lean: 0.12, h1: [20, -44], breath: br(now, 2) });
        E.sack(200, 246, 1.15, { open: 1 }); E.silver(200, 204, 0.95); person('judah', 160, 246, { face: 1, sit: 1, seat: 14, legs: 'cross', lean: 0.22, nod: 0.2, h1: [31, -46], h2: [24, -34], breath: br(now) }); person('reuben', 242, 248, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.1, nod: 0.25, h1: [22, -58], breath: br(now, 3) });
        oil(222, 250, 1, now); });
    },
    /** 约瑟家的大门外 */
    street({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 26, 15], hills: null }); E.skyline(v, now, 196, { river: 1 });
      lens(v, 1, () => {
        flat(218, '#dcbf8e'); poly([[-1500, 236], [1900, 236], [1900, 268], [-1500, 268]], '#e8d0a2');
        palm(210, 226, 1.1, now); palm(560, 226, 1.3, now);
        // 房子：白墙，大门
        box(262, 40, 700, 190, '#efe3c8'); box(262, 40, 700, 14, '#d9c39a'); E.frieze(262, 962, 58, 1); box(262, 218, 700, 12, '#b8433a'); poly([[256, 230], [264, 20], [292, 20], [296, 230]], '#e0c897'); poly([[384, 230], [388, 20], [416, 20], [424, 230]], '#e0c897'); box(256, 10, 170, 15, '#c9a86c', 2); box(292, 26, 96, 22, '#2f7f8a'); for (let n = 0; n < 6; n++) poly([[294 + n * 16, 46], [302 + n * 16, 30], [310 + n * 16, 46]], n % 2 ? '#b8433a' : '#f0b451');
        box(296, 78, 88, 152, '#3a2c44'); glow(340, 170, 70, 0.4, '255,206,130'); box(292, 70, 96, 9, '#8a5a34'); poly([[296, 79], [312, 88], [312, 230], [296, 230]], '#8a5a34'); poly([[384, 79], [368, 88], [368, 230], [384, 230]], '#7a4a2c'); for (const x of [470, 540, 610]) { box(x, 96, 26, 40, '#5a4660', 2); for (let n = 1; n < 4; n++) limb([[x + n * 6.5, 96], [x + n * 6.5, 136]], '#d9c39a', 2); }
        const wk = Math.abs(p.x - B.p.x) > 1.5, X = p.x, L = [['judah', 0], ['reuben', -24], ['levi', -46], ['benjamin', -72], ['naphtali', -96], ['dan', -120], ['gad', -146], ['asher', -172], ['issachar', -198], ['zebulun', -224]];
        // 西缅出来
        if (p.simeon > 0.02) person('simeon', lerp(344, 330, p.simeon), lerp(230, 240, p.simeon), { face: -1, step: p.simeon < 0.97 ? now * 5 : null, h1: [lerp(8, 27, p.simeon), lerp(-40, -56, p.simeon)], h2: [lerp(4, 23, p.simeon), lerp(-40, -48, p.simeon)] });
        const sx = p.turn > 0.02 ? lerp(X + 62, 292, p.turn) + p.simeon * 82 : X + 62; person('steward', sx, 240, { face: p.turn > 0.5 ? -1 : 1, step: wk && p.turn < 0.5 ? now * 5 : null, breath: br(now, 7), h1: p.turn > 0.5 ? (p.simeon > 0.5 ? null : [22, -56]) : null, nod: p.silver * 0.12 });
        [...L].reverse().forEach(([w, d], i) => { const r = i % 2, x = X + d; if (d === -96 || d === -172) donkey(x - 4, 236, 0.8, now + i, { go: wk, load: 1 }); const front = -d < 100, h = p.silver > 0.05 && front; person(w, x + (p.turn > 0.5 && front ? -d * 0.18 : 0), 242 + r * 8, { face: 1, step: wk ? now * (4.6 - i * 0.05) + i * 1.7 : null, nod: 0.08, lean: h ? 0.14 : 0, breath: br(now, i), h1: h ? [lerp(10, 33, p.silver), lerp(-40, -52 - (i % 3) * 6, p.silver)] : p.simeon > 0.4 && d === 0 ? [30, -56] : null }); if (h && p.silver > 0.5) { const f = p.turn > 0.5 ? -d * 0.18 : 0; put(x + f + 34, 242 + r * 8 - 53 - (i % 3) * 6, 1, () => E.silver(0, 0, 0.66, i % 2)); } });
      });
    },
    /** 院子里洗脚、喂驴 */
    yard({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 30, 14], hills: null });
      lens(v, 1, () => {
        box(-1500, 84, 3400, 150, '#ecdcb8'); box(-1500, 76, 3400, 12, '#cfb588'); E.frieze(-1500, 1900, 96, 0.9); flat(222, '#d3b17c'); box(-1500, 214, 3400, 10, '#b8433a'); palm(20, 228, 1.2, now); palm(420, 226, 1.35, now);
        box(76, 208, 156, 26, '#b9966a', 4); box(76, 206, 156, 7, '#d8bd92', 3);
        ['reuben', 'judah', 'simeon', 'benjamin'].forEach((w, i) => { const x = 92 + i * 38; person(w, x, 244, { face: 1, sit: 1, seat: 32, lean: i % 2 ? 0.24 : 0.04, nod: 0.12, breath: br(now, i), h1: i % 2 ? [27, -22] : null, h2: i % 2 ? [24, -24] : null }); oval(x + 26, 246, 15, 5, '#8a5a3c'); oval(x + 26, 245, 12.6, 3.4, '#8fd0dc'); oval(x + 24 + Math.sin(now * 2 + i) * 3, 244.6, 5, 1.2, '#d9f2f4'); });
        person('egyptman', 262, 246, { face: -1, lean: 0.2, h1: [22, -50], h2: [15, -44], breath: br(now, 5) }); put(236, 200, 1, () => { jar(0, 14, 0.7, '#c98a5a'); }, -0.75); for (let n = 0; n < 6; n++) { const u = (((now * 1.4 + n / 6) % 1) + 1) % 1; oval(225 - u * 2, 200 + u * 42, 1.6, 2.8, '#bfe6ee'); }
        box(312, 224, 128, 18, '#8a6440', 3); for (let n = 0; n < 24; n++) limb([[318 + n * 5, 226], [316 + n * 5 + RN[n] * 6, 214 - RN[n + 7] * 7]], n % 2 ? '#d8c060' : '#a8b050', 2); donkey(300, 236, 0.95, now, { load: 0 }); donkey(452, 238, 1, now, { face: -1 });
      });
    },
    /** 十七岁的梦 */
    dreamstars({ now, p }) {
      const v = cam(p, now), b = p.bow; wash(['#0c1034', '#2b2a66', '#6a4a86']); lens(v, 0.12, () => stars(0.4, now));
      lens(v, 1, () => { ridge(262, 22, '#2a2350', 0.012, 2.2); poly([[70, 300], [140, 246], [200, 236], [262, 247], [330, 300]], '#332a5e'); person('robed', 200, 240, { k: 0.92, nod: -0.25, h1: [22, -46], h2: [-20, -44], breath: br(now) }); });
      lens(v, 0.8, () => { for (let n = 0; n < 11; n++) { const d = n - 5, e = cl(b * 1.35 - Math.abs(d) * 0.06), x = lerp(10 + n * 38, 200 + d * 18 + Math.sign(d) * 14, e), y = lerp(22 - Math.sin((n / 10) * Math.PI) * 26, 258 - Math.abs(d) * 13, e) + Math.sin(now * 1.4 + n) * 1.6; glow(x, y, 35, 0.5, '255,240,190'); const q = []; for (let k = 0; k < 10; k++) { const a = -1.57 + (k * Math.PI) / 5, w = k % 2 ? 3.2 : 7; q.push([x + Math.cos(a) * w, y + Math.sin(a) * w]); } poly(q, '#ffeeb8'); } });
    },
    /** 家里从前：小小的便雅悯；coat 1 父亲给约瑟的彩衣，哥哥们背过身去 */
    young({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 14], hills: ['#9aa07e', '#83906a'], y: 200 });
      lens(v, 1, () => { flat(216, '#9aa668'); tent(340, 226, 1.1); for (const [x, q] of [[-60, 1], [430, -1], [470, 1]]) S.sheep(x, 236, 0.9, now, '#f2ead9', q, 1);
        for (let n = 0; n < 30; n++) { const x = -200 + RN[n] * 800, y = 226 + RN[n + 30] * 50; limb([[x, y], [x + 2, y - 6]], '#7d8a4e', 1.8); }
        if (p.coat < 0.5) { person('josephp', 188, 242, { face: 1, k: 0.95, lean: 0.12, nod: 0.18, h1: [26, -46], breath: br(now) }); person('child', 226, 243, { face: -1, k: 0.56, nod: -0.25, h1: [24, -66 + Math.sin(now * 2) * 2], breath: br(now, 2) }); }
        else { ['simeon', 'levi', 'reuben', 'naphtali'].forEach((w, i) => person(w, 24 + i * 32, 240 + (i % 2) * 7, { face: i === 2 ? 1 : -1, nod: 0.28, breath: br(now, i), h1: i === 2 ? null : [12, -52], h2: [16, -50] })); person('robed', 232, 242, { face: 1, k: 0.95, h1: [24, -64], h2: [-20, -52], breath: br(now) }); person('jacobold', 274, 242, { face: -1, h1: [27, -62], breath: br(now, 5) }); } });
      wash(['rgba(255,236,196,.16)', 'rgba(255,236,196,.1)']);
    },
    /** 里屋：一张床沿，一只水盆 */
    inner({ now, p, s }) {
      const v = cam(p, now); wash(['#28264e', '#3c3862', '#574c74']);
      lens(v, 1, () => {
        E.frieze(-1500, 1900, 60, 0.9); box(-1500, 224, 3400, 700, '#6d5a6c'); box(166, 78, 40, 40, '#f3dca0', 2); for (let n = 1; n < 4; n++) limb([[166 + n * 10, 78], [166 + n * 10, 118]], '#574c74', 3); poly([[166, 118], [206, 118], [262, 262], [150, 262]], 'rgba(255,230,170,.16)');
        E.sideDoor(20, 226, now, 0);
        box(108, 208, 116, 12, '#8a5a3a', 3); box(112, 198, 108, 12, '#d6cfbd', 5); for (const x of [114, 208]) box(x, 218, 8, 20, '#6d4530', 2); box(108, 184, 18, 16, '#2f7fa0', 4);
        const bx = 300; box(bx - 20, 206, 40, 6, '#8a5a3a', 2); limb([[bx - 14, 210], [bx - 18, 240]], '#6d4530', 4); limb([[bx + 14, 210], [bx + 18, 240]], '#6d4530', 4); poly([[bx - 25, 192], [bx + 25, 192], [bx + 13, 206], [bx - 13, 206]], '#c98a4a'); oval(bx, 192, 25, 5, '#e0a860'); oval(bx, 192, 21, 3.6, '#8fd0dc');
        if (p.wash < 0.5) { const sob = Math.sin(now * 2.6) * 1.2; E.lord(182, 236, { face: 1, sit: 1, seat: 30, lean: 0.62, nod: 0.5, breath: sob, h1: [35, -57 - sob * 0.4], h2: [31, -55 - sob * 0.4] }); }
        else { const t = ramp(s, 3.2, 4.6), dip = (1 - t) * (0.5 + 0.5 * Math.sin(now * 2.6)); E.lord(262, 238, { face: 1, lean: lerp(0.4, 0.05, t), nod: lerp(0.4, 0.1, t), breath: br(now), h1: t > 0.9 ? [12, -46] : [lerp(34, 26, dip), lerp(-50, -84, dip)], h2: t > 0.9 ? null : [lerp(30, 24, dip), lerp(-49, -80, dip)] }); for (let n = 0; n < 5; n++) { const u = (((now * 0.9 + n / 5) % 1) + 1) % 1; if (t < 0.9) oval(294 + n * 3, 160 + u * 30, 1.5, 2.6, '#bfe6ee'); } g.beginPath(); g.ellipse(bx, 192, 6 + 13 * (((now * 0.6) % 1 + 1) % 1), 1.2 + 2 * (((now * 0.6) % 1 + 1) % 1), 0, 0, TAU); g.strokeStyle = `rgba(230,248,250,${0.8 * (1 - t)})`; g.lineWidth = 1.2; g.stroke(); }
      });
    },
    /** 三席：右边约瑟一席，左边十一个兄弟一长排，最右埃及人一席 */
    feast({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { night: p.night });
      const lamps = p.night;
      lens(v, 1, () => {
        const T = 216;
        /** 一张矮桌 */
        const table = (x0, x1) => { box(x0, T, x1 - x0, 6, '#a8703f', 2); limb([[x0 + 2, T], [x1 - 2, T]], '#e0b478', 2); for (let x = x0 + 8; x < x1; x += Math.max(40, (x1 - x0) / 5)) box(x, T + 6, 6, 24, '#7a4a2c', 1); box(x1 - 14, T + 6, 6, 24, '#7a4a2c', 1); };
        for (const x of [-250, 40, 236, 400]) { limb([[x, 232], [x, 158]], '#8a5a34', 3); limb([[x - 9, 232], [x + 9, 232]], '#8a5a34', 3); oil(x, 158, 1, now, lamps); }
        // 兄弟们：流便离约瑟最近，便雅悯在最那头
        ELEVEN.forEach((w, i) => { const x = 184 - i * 38, turn = p.look > 0.5 && i % 2 === 1, dr = p.drink, q = dr * (0.5 + 0.5 * Math.sin(now * 1.5 + i * 2)), hh = [lerp(27, 22, q), lerp(-46, -66, q)];
          person(w, x, 240, { face: turn ? -1 : 1, sit: 1, seat: 26, lean: 0.05 - q * 0.08, nod: p.look > 0.5 ? (i % 3) * 0.04 : -q * 0.12, breath: br(now, i), h1: dr > 0.05 ? hh : [24, -36] }); if (dr > 0.05) beaker(x + (turn ? -1 : 1) * hh[0], 240 + hh[1]); });
        table(-222, 216); ELEVEN.forEach((w, i) => { const x = 184 - i * 38 + 17; if (i < 10) { if (p.serve > 0.3) dish(x, T); } else dish(x, T, p.serve); if (p.drink < 0.05 && i < 10) beaker(x + 16, T - 2, '#c98a5a'); });
        if (p.serve > 0.05 && p.serve < 0.98) person('egyptman', -170, 250, { face: -1, lean: 0.15, h1: [32, -50] });
        // 约瑟
        const cu = p.cup, ch = [lerp(24, 27, cu), lerp(-44, -52, cu)]; E.lord(HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.06, nod: cu * 0.3, breath: br(now), h1: ch }); box(270, 208, 32, 5, '#a8703f', 2); limb([[270, 208], [302, 208]], '#f0b451', 2); for (const x of [274, 294]) box(x, 212, 4, 14, '#7a4a2c'); if (cu > 0.05) { put(HALL.seat - ch[0], HALL.dais + ch[1] + 4, 1, () => E.cup(0, 2, 0.95)); limb([[HALL.seat - ch[0] + 7, HALL.dais + ch[1] + 1], [HALL.seat - ch[0] - 2, HALL.dais + ch[1] + 2]], FOLK.josephlord.skin, 5); } else E.cup(279, 208, 0.75); dish(292, 208);
        // 埃及人那一席
        for (const [w, x, i] of [['scribe', 476, 1], ['interp', 520, 2], ['steward', 564, 3]]) { person(w, x, 240, { face: -1, sit: 1, seat: 26, h1: [24, -36], breath: br(now, i) }); } table(440, 556); for (const x of [456, 498, 542]) dish(x, T);
      });
      if (lamps > 0.02) dim(0.26 * lamps, '20,16,50');
      lens(v, 1, () => { if (lamps > 0.02) for (const x of [-250, 40, 236, 400]) glow(x, 152, 110, 0.32 * lamps, '255,196,110'); });
    },
  };
  return Object.fromEntries(Object.entries(SETS).map(([k, f]) => [k, (o) => f(keep(o))]));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
