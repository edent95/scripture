// 《路加福音》第 1 章，「讲成故事」的写法：老祭司在香坛前没有信，从此说不出话；拿撒勒的女孩听见同一位使者，说「愿照你的话」；写字板上写下一句话，他的舌头松开了。
// 使者只画成一道白亮的光（herald）。圣殿里的香坛、圣殿正面、两间屋子都在本章里画；人物长相在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { gospelStage } from './gospel-stage.js';
import { mix } from './exodus-stage.js';
import { RN, chain } from './people.js';

const HOLY = { cx: 200, cy: 150, z: 1, smoke: 0.2, lit: 0, shake: 0, ask: 0, mute: 0, look: 0, pour: 0 };
const HOME = { cx: 200, cy: 160, z: 1.1, come: 0, up: 0, jump: 0, call: 0, sing: 0, listen: 0 };
const NAME = { cx: 200, cy: 160, z: 1.1, no: 0, turn: 0, tab: 0, write: 0, loose: 0, hold: 0, beard: 0 };
const NAZ = { cx: 200, cy: 160, z: 1.1, lit: 0, stop: 0, up: 0, ask: 0, bow: 0 };
const START = {
  desk: { cx: 200, cy: 160, z: 1 }, throne: { cx: 200, cy: 150, z: 1, down: 0, rise: 0 }, david: { cx: 200, cy: 150, z: 1, down: 2, rise: 0 },
  yard: { cx: 200, cy: 150, z: 1 }, lots: { cx: 200, cy: 150, z: 1, give: 0 }, enter: { cx: 200, cy: 130, z: 0.8, go: 0 }, holy: HOLY, holyTalk: { ...HOLY, lit: 1, smoke: 1, look: 1 }, holyMute: { ...HOLY, lit: 1, smoke: 1, look: 1 },
  ahead: { cx: 200, cy: 150, z: 1, turn: 0 }, wait: { cx: 200, cy: 150, z: 1, out: 0, sign: 0 }, waitOut: { cx: 200, cy: 150, z: 1, out: 1, sign: 0 }, homeward: { cx: 200, cy: 150, z: 1 },
  hid: { cx: 200, cy: 160, z: 1.1, talk: 0, ache: 0 }, nazTown: { cx: 200, cy: 140, z: 0.9 }, naz: NAZ, nazLit: { ...NAZ, lit: 1, stop: 1 }, nazAfter: { ...NAZ, lit: 0, stop: 1, up: 1 },
  maryroad: { cx: 200, cy: 150, z: 1 }, meet: HOME, meetIn: { ...HOME, come: 1, up: 1 }, meetSing: { ...HOME, come: 1, up: 1, sing: 0.3 }, bread: { cx: 200, cy: 160, z: 1 }, stars: { cx: 200, cy: 130, z: 1 },
  months: { cx: 200, cy: 160, z: 1.1 }, name: NAME, nameLate: { ...NAME, tab: 1, write: 1, turn: 1, no: 0 }, tablet: { cx: 200, cy: 150, z: 1, k: 0 }, rumor: { cx: 200, cy: 140, z: 0.9, on: 0 }, nameHold: { ...NAME, loose: 1, hold: 1, tab: 0, turn: 1 },
  valley: { cx: 200, cy: 150, z: 1, sun: 0 }, wild: { cx: 200, cy: 150, z: 1 }, rider: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['有一个人坐下来写一卷书', 'desk', 7, { cx: 214, z: 1.25, cy: 166 }],
  ['才落下第一笔', 'desk', 6, { cx: 236, cy: 190, z: 2.5 }],
  ['妻子叫以利沙伯', 'yard', 7, { cx: 268, cy: 170, z: 1.6 }],
  ['他们的院子里总是很安静', 'yard', 7, { cx: 190, cy: 150, z: 1 }],
  ['祭司们围成一圈抽签', 'lots', 6, { cx: 200, cy: 156, z: 1.1 }],
  ['签落在撒迦利亚手里', 'lots', 6, { give: 1, cx: 232, cy: 176, z: 2.5 }],
  ['他一个人往里面走', 'enter', 7, { go: 1, cy: 140, z: 1.05 }],
  ['殿里很暗，只有灯台上的火', 'holy', 7, { smoke: 1, pour: 1, cx: 170, cy: 158, z: 1.25 }],
  ['烟的右边，多了一道光', 'holy', 6, { lit: 1, pour: 0, cx: 262, cy: 150, z: 1.5 }],
  ['手里的香盘晃了一下', 'holy', 6, { lit: 1, look: 1, shake: 1, cx: 150, cy: 186, z: 2.2 }],
  ['因为你的祈求已经被听见了', 'holy', 6, { lit: 1, shake: 0.3, cx: 218, cy: 148, z: 1.15 }],
  ['祈求？他这一辈子祈求过很多次', 'holy', 5, { shake: 0, cx: 142, cy: 156, z: 2.7 }],
  ['还在母亲肚子里就要被圣灵充满', 'holy', 6, { cx: 286, cy: 140, z: 1.7 }],
  ['像古时候的大先知以利亚那样', 'ahead', 7, { turn: 1, cx: 214, cy: 160, z: 1.3 }],
  ['香盘还端在手里', 'holyTalk', 6, { ask: 0.4, cx: 150, cy: 184, z: 3 }],
  ['我凭什么知道这事是真的呢', 'holyTalk', 6, { ask: 1, cx: 190, cy: 160, z: 1.6 }],
  ['我是站在上帝面前的加百列', 'holyTalk', 6, { ask: 0.6, cx: 240, cy: 128, z: 1 }],
  ['撒迦利亚张开嘴，想再问一句', 'holyMute', 6, { mute: 1, cx: 144, cy: 158, z: 2.5 }],
  ['外面的人等着，等着', 'wait', 6, { cx: 200, cy: 160, z: 1.1 }],
  ['门开了', 'wait', 6, { out: 1, cx: 200, cy: 156, z: 1.5 }],
  ['举起手来比划', 'waitOut', 7, { sign: 1, cx: 214, cy: 164, z: 1.7 }],
  ['他走回山里的家', 'homeward', 7, { cx: 196, cy: 166, z: 1.35 }],
  ['她躲在家里，一躲就是五个月', 'hid', 6, { cx: 210, cy: 156, z: 1.1 }],
  ['要除掉我在人前的羞耻', 'hid', 6, { talk: 1, cx: 236, cy: 176, z: 2 }],
  ['撒迦利亚坐在她旁边', 'hid', 6, { ache: 1, cx: 292, cy: 170, z: 2.4 }],
  ['有个女孩在家里磨面', 'nazTown', 7, { cx: 210, cy: 156, z: 1.3 }],
  ['她叫马利亚', 'naz', 6, { cx: 168, cy: 182, z: 1.9 }],
  ['屋里忽然亮了', 'naz', 6, { lit: 1, cx: 220, cy: 150, z: 1.15 }],
  ['石磨停了', 'naz', 6, { stop: 1, cx: 172, cy: 196, z: 2.4 }],
  ['来的还是加百列', 'naz', 5, { cx: 262, cy: 140, z: 1.4 }],
  ['他的国没有穷尽', 'david', 7, { cx: 200, cy: 144, z: 1.3 }],
  ['王位。马利亚看了看这间屋子', 'nazLit', 6, { cx: 104, cy: 190, z: 1.7 }],
  ['她也问了一句', 'nazLit', 6, { up: 1, ask: 1, cx: 206, cy: 160, z: 1.6 }],
  ['使者说起她的一个亲戚', 'hid', 6, { cx: 226, cy: 184, z: 2.6 }],
  ['没有一件事是做不到的', 'nazLit', 6, { up: 1, cx: 240, cy: 140, z: 1.05 }],
  ['这件事，她要怎么对约瑟说', 'nazLit', 6, { ask: 0, cx: 168, cy: 156, z: 2.7 }],
  ['看，我是主的婢女', 'nazLit', 7, { bow: 1, cx: 214, cy: 168, z: 1.5 }],
  ['光走了。屋里还是那个水罐', 'nazAfter', 6, { cx: 160, cy: 166, z: 1.2 }],
  ['她包了一个小包袱', 'maryroad', 7, { cx: 200, cy: 166, z: 1.4 }],
  ['她走到一扇门前', 'meet', 6, { come: 0.5, cx: 150, cy: 162, z: 1.4 }],
  ['孩子在里面跳了一下', 'meet', 6, { come: 0.5, jump: 1, cx: 236, cy: 186, z: 2.8 }],
  ['她高声喊出来', 'meet', 6, { come: 1, up: 1, jump: 0, call: 1, cx: 190, cy: 164, z: 1.5 }],
  ['我哪里当得起呢', 'meetIn', 6, { call: 0.4, cx: 176, cy: 158, z: 2.2 }],
  ['撒迦利亚坐在屋角', 'meetIn', 6, { listen: 1, cx: 322, cy: 174, z: 2.4 }],
  ['开口了，像在唱一首歌', 'meetIn', 7, { listen: 0, call: 0, sing: 1, cx: 150, cy: 156, z: 1.9 }],
  ['她唱到坐得很高的人', 'throne', 8, { down: 1, rise: 1, cx: 220, cy: 156, z: 1.12 }],
  ['她也唱到饿着肚子的人', 'bread', 7, { cx: 216, cy: 170, z: 1.2 }],
  ['上帝答应过亚伯拉罕要施怜悯', 'stars', 7, { cx: 190, cy: 146, z: 1.2 }],
  ['两个女人一起住了大约三个月', 'months', 7, { cx: 214, cy: 176, z: 1.6 }],
  ['以利沙伯生了，是个儿子', 'name', 6, { cx: 190, cy: 160, z: 1.15 }],
  ['要叫他约翰', 'name', 6, { no: 1, cx: 150, cy: 178, z: 2.1 }],
  ['他们向撒迦利亚打手势', 'name', 6, { no: 0, turn: 1, cx: 270, cy: 164, z: 1.5 }],
  ['要一块写字板', 'name', 6, { tab: 1, cx: 296, cy: 176, z: 2.1 }],
  ['他只写了一句', 'tablet', 7, { k: 1, cx: 204, cy: 164, z: 1.25 }],
  ['他的舌头松开了', 'nameLate', 6, { loose: 1, cx: 296, cy: 156, z: 2.6 }],
  ['是称颂上帝', 'nameLate', 6, { cx: 226, cy: 150, z: 1.05 }],
  ['传遍了整个山区', 'rumor', 8, { on: 1, cx: 200, cy: 146, z: 1.1 }],
  ['撒迦利亚把孩子抱起来', 'nameHold', 6, { cx: 276, cy: 160, z: 1.5 }],
  ['对着怀里的婴儿说', 'nameHold', 6, { cx: 300, cy: 168, z: 2.4 }],
  ['他抓住了父亲的胡子', 'nameHold', 6, { beard: 1, cx: 304, cy: 162, z: 3.3 }],
  ['清晨的日光要从高天临到我们', 'valley', 9, { sun: 1, cx: 204, cy: 150, z: 1.15 }],
  ['他住在荒野里', 'wild', 7, { cx: 212, cy: 150, z: 1.15 }],
  ['现在轮到他等了', 'wild', 6, { cx: 214, cy: 176, z: 2.3 }],
  ['罗马来了一道命令', 'rider', 7, { cx: 204, cy: 160, z: 1.3 }],
]);

const priest = (skin, hair, sash, more = {}) => ({ ...FOLK.zechariah, skin, hair, beard: hair, sash, ...more });
const MORE = {
  luke: { ...FOLK.man2, hair: '#5a4a40', beard: '#5a4a40', top: '#4f6f8f', cloth: '#4f6f8f', shade: '#3a546e', sash: '#e2c88f', wrap: 0 },
  priest1: priest('#a26a44', '#3a2a22', '#4f7a9f'), priest2: priest('#94603d', '#2a1c1a', '#a8543a'), priest3: priest('#ad7449', '#8a8078', '#5f7f4a'), priest4: priest('#b07850', '#5a4636', '#b8863f'),
  lowking: { ...FOLK.herod, crown: 0 }, poor: { ...FOLK.widow }, rich: { ...FOLK.man, top: '#8f4f7f', cloth: '#8f4f7f', shade: '#6d3a61', sash: '#f0b451', turban: '#d9a24a', edge: '#f4cf7d' }, boy: { ...FOLK.child, top: '#7f9f8a', cloth: '#7f9f8a', shade: '#617d6b' }, girl: { ...FOLK.child, top: '#c9707a', cloth: '#c9707a', shade: '#a3535d', bun: 1 },
  horseman: { ...FOLK.roman, turban: undefined },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, donkey, oil, ridge, staff, dust, tree } = S;
  const wrapN = (n, m) => ((n % m) + m) % m;
  const tone = (c, t) => (t === 'night' ? mix(c, '#1a1f48', 0.6) : t === 'dusk' ? mix(c, '#6e3450', 0.26) : t === 'dawn' ? mix(c, '#7a5070', 0.16) : c);
  /** 使者：只有光，偏白，上面有柔光照下来，没有人形。底在 (x, y) */
  const COOL = ['150,180,255', '190,212,255', '216,230,255', '236,243,255', '255,255,255'];
  const herald = (x, y, a, now) => X.angel(x, y, now, { a });
  /** 抱在怀里的婴儿，(x, y) 是大人的脚底，h 抱多高 */
  const baby = (x, y, f = 1, now = 0, h = 60) => { const q = Math.sin(now * 1.2) * 0.7; oval(x + f * 13, y - h + q, 14, 7.4, '#f1e6cc', f * -0.35); limb([[x + f * 6, y - h + q], [x + f * 17, y - h + 2 + q]], '#d3c19a', 2); oval(x + f * 24, y - h - 6 + q, 6, 6, '#b57c55'); oval(x + f * 25, y - h - 9 + q, 5, 3.2, '#2a1a18'); };
  const mat = (x, y, w, c = '#c4a166', d = '#a18150') => { poly([[x - w / 2, y + 9], [x - w / 2 + 12, y - 5], [x + w / 2 + 6, y - 5], [x + w / 2 - 4, y + 9]], c); for (let n = 1; n < w / 13; n++) limb([[x - w / 2 + n * 13 - 4, y + 7], [x - w / 2 + n * 13 + 6, y - 3]], d, 1.2); };
  const bench = (x, y, w, h, t) => { box(x - w / 2, y - h, w, 7, tone('#a97b52', t), 2); for (const u of [-w / 2 + 7, w / 2 - 13]) box(x + u, y - h + 6, 6, h - 6, tone('#7d5637', t)); };
  /** 一间屋子。door 门口的 x（看得见外面），wins 窗，t 时辰，lit 灯；地面 y = 232，人站 244 */
  function room(v, now, { door = null, wins = [], t = 'day', lit = 0, c = '#cda479', sun = null, shut = 0 } = {}) {
    sky(t, v, now, { sun, hills: t === 'night' ? ['#2c3160', '#232650'] : [tone('#a39c86', t), tone('#8c8a68', t)], y: 196 }); lens(v, 0.7, () => { flat(212, tone('#b7a26c', t)); tree((door ?? 0) + 14, 218, 0.62, tone('#7c9368', t), tone('#647b54', t)); });
    const W = tone(c, t), D = tone(mix(c, '#6a4634', 0.42), t);
    lens(v, 1, () => {
      g.beginPath(); g.rect(-1600, -900, 3600, 1134); if (door !== null) { g.moveTo(door - 30, 234); g.lineTo(door - 30, 122); g.quadraticCurveTo(door, 100, door + 30, 122); g.lineTo(door + 30, 234); g.closePath(); } for (const x of wins) g.rect(x - 15, 92, 30, 34); g.fillStyle = W; g.fill('evenodd');
      for (let n = 0; n < 44; n++) box(-900 + n * 45, 20 + RN[n + 8] * 176, 17, 2.6, 'rgba(110,70,50,.15)', 1); box(-1600, 206, 3600, 28, D);
      box(-1600, -40, 3600, 52, tone('#7a5038', t)); for (let n = -18; n < 22; n++) oval(n * 84, 14, 10, 10, tone('#5f3d2b', t));
      for (const x of wins) { box(x - 20, 124, 40, 6, tone('#e2c08f', t), 1); box(x - 20, 88, 40, 5, tone('#8a5d3f', t), 1); }
      if (door !== null) { g.beginPath(); g.moveTo(door - 33, 234); g.lineTo(door - 33, 121); g.quadraticCurveTo(door, 97, door + 33, 121); g.lineTo(door + 33, 234); g.strokeStyle = tone('#8a5d3f', t); g.lineWidth = 7; g.stroke(); if (shut > 0.02) { box(door - 30, 108, 60 * shut, 126, tone('#7a5236', t)); for (const u of [140, 176, 212]) box(door - 30, u, 60 * shut, 4, tone('#5f3d2b', t)); } }
      box(-1600, 232, 3600, 1100, tone('#b38a60', t)); box(-1600, 232, 3600, 3, 'rgba(60,34,34,.25)'); for (let n = -20; n < 26; n++) oval(n * 66 + RN[n + 60] * 40, 250 + RN[n + 90] * 40, 15, 2.4, 'rgba(90,56,40,.14)');
      if (door !== null && t !== 'night' && shut < 0.5) poly([[door - 28, 234], [door + 30, 234], [door + 96, 300], [door + 4, 300]], 'rgba(255,236,186,.3)');
      if (lit > 0.02) glow(200, 150, 330, 0.24 * lit, '255,190,110');
    });
  }
  /** 圣殿正面：白石头、金边、中间一道大门，门前台阶顶 y = 214（x 142–258）。open 门开多少，lit 门里的灯；d 是离镜头多近 */
  function front(v, now, { t = 'day', open = 0, lit = 0 } = {}) {
    sky(t, v, now, { sun: t === 'night' ? [330, 20, 12] : t === 'day' ? [336, 24, 16] : [352, 130, 19], hills: null });
    const c = tone('#f3e8ce', t), d = tone('#d6c49e', t), au = tone('#dfa544', t), dd = tone('#b8a27a', t);
    lens(v, 0.6, () => { box(-1500, 108, 3400, 500, tone('#dfcda4', t)); box(-1500, 102, 3400, 8, d); for (let n = -14; n < 19; n++) { box(n * 100 + 20, 124, 56, 92, tone('#a48d6c', t), 26); box(n * 100 - 10, 108, 20, 120, tone('#ecdcb8', t)); } });
    lens(v, 1, () => {
      box(90, -120, 220, 340, c); box(276, -120, 34, 340, d); box(80, -30, 240, 12, d, 2); box(84, -18, 232, 7, au); for (const x of [104, 296]) { box(x - 9, -10, 18, 226, tone('#fbf4e2', t)); box(x + 3, -10, 6, 226, d); box(x - 13, -14, 26, 9, au, 1); box(x - 12, 206, 24, 10, d, 1); }
      box(148, 26, 104, 192, au, 2); box(156, 34, 88, 184, mix(tone('#3c2a30', t), '#d99a4a', lit * 0.55)); if (lit > 0.02) glow(200, 130, 80, 0.5 * lit, '255,200,120');
      const w = lerp(44, 9, open); for (const f of [-1, 1]) { const x0 = f < 0 ? 156 : 244 - w; box(x0, 34, w, 184, tone('#a8702f', t)); for (let r = 0; r < 4; r++) { box(x0 + w * 0.16, 42 + r * 45, w * 0.68, 36, tone('#d99a38', t), 2); if (w > 24) oval(x0 + w / 2, 60 + r * 45, 9, 11, tone('#b8792f', t)); } }
      flat(230, tone('#d8c49a', t)); for (let n = -20; n < 28; n++) limb([[n * 74, 232], [(n * 74 - 200) * 1.8 + 200, 340]], 'rgba(80,50,50,.15)', 1.4); limb([[-1600, 256], [1900, 256]], 'rgba(80,50,50,.15)', 1.4);
      for (let n = 0; n < 4; n++) { box(136 - n * 13, 214 + n * 7, 128 + n * 26, 24, tone(['#fbf4e2', '#efe2c4', '#e0cfa8', '#d1bd92'][n], t)); limb([[136 - n * 13, 215 + n * 7], [264 + n * 13, 215 + n * 7]], tone('#fffaf0', t), 1.4); } box(97, 241, 206, 6, dd);
    });
  }
  /** 走路时往后退的山路。sp 多快，t 时辰 */
  const walkway = (now, sp, t, v, sun, hill = ['#a9a884', '#8f9668']) => { const X = (x, d) => wrapN(x - now * sp * d, 1300) - 450; sky(t, v, now, { sun, hills: hill.map((c) => tone(c, t)) }); lens(v, 0.45, () => { for (const [x, k] of [[120, 0.5], [420, 0.42], [900, 0.5]]) { const q = X(x, 0.25); house(q, 202, k, 0, tone('#d8bd92', t), tone('#b99b70', t)); house(q + 34, 205, k * 0.8, 0, tone('#cfae80', t), tone('#ab8b60', t)); } }); lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [330, 1], [640, 0.7], [980, 0.9]]) tree(X(x, 0.4), 218, k * 0.66, tone('#7f9468', t), tone('#687d54', t)); }); lens(v, 1, () => { flat(216, tone('#b7a46c', t)); box(-1600, 234, 3600, 34, tone('#dcc48c', t)); for (let n = 0; n < 18; n++) { const x = X(n * 72, 1); if (n % 4) oval(x, 276 + (n % 4) * 9, 13, 3, tone('#9f8a52', t)); else rock(x, 230, 0.5, tone('#a89478', t), tone('#8a765e', t)); } }); };
  const Y = 244;
  /** 香坛：四方的金台子，上面一盆炭；烟 smoke 0–1 */
  const incense = (x, y, now, smoke) => { box(x - 17, y - 54, 34, 54, '#c98a34', 2); box(x + 6, y - 54, 11, 54, '#a56c26'); box(x - 21, y - 60, 42, 8, '#f0c05c', 2); box(x - 20, y - 5, 40, 6, '#f0c05c', 1); for (const u of [-18, 18]) poly([[x + u - 4, y - 60], [x + u, y - 70], [x + u + 4, y - 60]], '#f0c05c'); oval(x, y - 61, 13, 4, '#5a2a24'); for (let n = 0; n < 5; n++) oval(x - 8 + n * 4, y - 62 - (n % 2), 2.6, 1.9, n % 2 ? '#ff9a4a' : '#e8602c'); glow(x, y - 64, 34, 0.6, '255,150,80'); if (smoke > 0.02) for (let n = 0; n < 26; n++) { const u = wrapN(n / 26 + now * 0.045, 1); oval(x + Math.sin(u * 9 + now * 0.7) * (2 + u * 13), y - 66 - u * 170 * smoke, 3 + u * 13, 5 + u * 9, `rgba(236,226,220,${0.2 * smoke * (1 - u) * Math.min(1, u * 8)})`); } };
  /** 七个灯的金灯台 */
  const lamps = (x, y, now) => { limb([[x, y], [x, y - 92]], '#e0a840', 5); poly([[x - 17, y], [x - 7, y - 11], [x + 7, y - 11], [x + 17, y]], '#c98a34'); for (const r of [14, 27, 40]) { g.beginPath(); g.moveTo(x - r, y - 92); g.quadraticCurveTo(x - r, y - 92 + r * 1.35, x, y - 92 + r * 1.35); g.quadraticCurveTo(x + r, y - 92 + r * 1.35, x + r, y - 92); g.strokeStyle = '#e0a840'; g.lineWidth = 4; g.stroke(); } glow(x, y - 104, 110, 0.5, '255,190,100'); for (let n = -3; n <= 3; n++) { const u = x + n * 13.4, f = Math.sin(now * 7 + n * 2) * 0.8; box(u - 4, y - 95, 8, 5, '#f7d27a', 1); poly([[u - 2.6, y - 95], [u + f, y - 107], [u + 2.6, y - 95]], '#ffe9ae'); } };
  /** 圣所里面：金板的墙，灯台在左，香坛在中间偏右，后面是幔子 */
  function holy({ s, now, p, B }) {
    const v = cam(p, now); S.wash(['#1a1018', '#2c1a20', '#3a221f']);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1134, '#4a2e24'); for (let n = -22; n < 26; n++) { box(n * 74, -300, 68, 528, '#6e4524'); box(n * 74 + 4, -300, 5, 528, '#8a5a2c'); } for (const y of [46, 150]) box(-1600, y, 3600, 6, '#a8722e');
      box(138, -300, 176, 530, '#4b2f63'); for (let n = 0; n < 9; n++) box(142 + n * 20, -300, 7, 530, n % 2 ? '#5f3f7c' : '#7a2f4a'); for (const y of [70, 190]) { limb([[138, y], [314, y]], '#d9a24a', 2.4); for (let n = 0; n < 8; n++) poly([[149 + n * 21, y - 11], [156 + n * 21, y - 4], [149 + n * 21, y + 3], [142 + n * 21, y - 4]], '#d9a24a'); }
      box(-1600, 230, 3600, 900, '#5c3a2a'); box(-1600, 230, 3600, 3, '#8a5a2c'); for (let n = -20; n < 28; n++) limb([[n * 60, 233], [(n * 60 - 200) * 1.8 + 200, 330]], 'rgba(20,10,16,.3)', 1.4);
      glow(230, 150, 260, 0.55 * p.lit, '244,240,255');
      lamps(34, 240, now); incense(226, 242, now, p.smoke); herald(300, 244, p.lit, now, 132);
      const sh = p.shake * Math.sin(now * 13), mu = p.mute, tr = p.mute * Math.sin(now * 5);
      const h1 = mu > 0.2 ? [lerp(24, 17, mu), lerp(-56, -93, mu) + tr] : p.ask > 0.2 ? (p.ask > 0.75 ? [32, -66 + Math.sin(now * 2) * 2] : [28, -58]) : p.pour > 0.3 ? [38, -70 + Math.sin(now * 3) * 2] : [27, -56 + sh * 2.4], h2 = mu > 0.2 ? [20, -52] : p.ask > 0.2 ? [24, -52] : [24, -52 + sh * 2];
      const x = lerp(174, 142, cl(p.look)); person('zechariah', x, Y, { lean: 0.04 - 0.14 * p.shake + 0.05 * p.pour, nod: 0.02 + (p.ask > 0.2 && p.ask < 0.5 ? 0.42 : 0) - 0.08 * p.look + mu * 0.05 * Math.sin(now * 3), h1, h2, rim: p.lit * 0.5, rimC: '236,242,255' });
      if (p.ask < 0.2 && mu < 0.2) { put(x + 28, Y - 57 + sh * 2.4, 1, () => { poly([[-11, -4], [11, -4], [7, 3], [-7, 3]], '#e8b450'); limb([[-11, -4], [11, -4]], '#fbe3a0', 1.6); }, sh * 0.16); if (p.pour > 0.3) for (let n = 0; n < 6; n++) { const u = wrapN(now * 1.1 + n / 6, 1); oval(lerp(x + 38, 226, u), lerp(Y - 68, Y - 60, u) - 12 * u * (1 - u), 1.3, 1.3, '#f1e0b4'); } if (p.shake > 0.2) for (let n = 0; n < 9; n++) { const u = wrapN(now * 0.8 + RN[n], 1); oval(x + 22 + (RN[n + 9] - 0.3) * 34, lerp(Y - 58, Y + 2, u * u), 1.4, 1.4, '#f1e0b4'); } }
      if (p.shake > 0.1 || p.look > 0.5) for (let n = 0; n < 14; n++) oval(x + 12 + RN[n + 40] * 44, Y + 3 + RN[n + 70] * 8, 1.7, 1, '#e6d3a4');
    });
  }
  /** 撒迦利亚家里：门口在左 x = 96，长凳在右边。人都在 lens 里另画 */
  const inside = (v, now, o = {}) => { room(v, now, { door: 96, wins: [236], ...o }); lens(v, 1, () => { const t = o.t ?? 'day'; box(268, 116, 84, 5, tone('#8a5d3f', t)); for (const [x, k] of [[284, 0.5], [308, 0.62], [334, 0.46]]) jar(x, 117, k, tone('#b8683c', t)); jar(384, 236, 1.1, tone('#b8683c', t)); jar(20, 236, 1, tone('#a8603a', t)); }); };
  /** 拿撒勒那间小屋：窗在左上，水罐、席子、石磨 */
  function naz({ now, p }) {
    const v = cam(p, now); room(v, now, { door: 14, wins: [130], c: '#c0956c', t: 'day' });
    lens(v, 1, () => {
      box(-1600, -900, 3600, 2200, `rgba(40,24,40,${0.3 * p.lit})`); jar(72, 238, 1.15); box(330, 120, 62, 5, '#8a5d3f'); jar(348, 121, 0.5); jar(374, 121, 0.42); mat(176, 250, 150);
      herald(290, 246, p.lit, now, 128);
      const gr = (1 - p.stop) * Math.sin(now * 3), up = p.up, bw = p.bow, sit = Math.max(1 - up, bw);
      // 石磨：下面一块大的，上面一块来回推
      const mx = 206; poly([[mx - 27, 252], [mx - 22, 241], [mx + 26, 237], [mx + 30, 252]], '#8f8478'); for (let n = 0; n < 12; n++) oval(mx - 12 + RN[n + 5] * 34, 239 - RN[n + 15] * 2, 1.8, 1.2, n % 2 ? '#e0b860' : '#f1e6cc'); if (up < 0.3) box(mx - 9 + gr * 9, 232, 18, 7, '#a89c8e', 3); else box(mx - 9, 232, 18, 7, '#a89c8e', 3);
      const x = lerp(166, 160, up);
      person('mary', x, 248, { sit, seat: 13, legs: sit > 0.5 ? 'cross' : 'front', lean: sit > 0.5 ? (bw > 0.3 ? 0.42 * bw : 0.3 + gr * 0.12 - 0.26 * p.stop) : 0, nod: bw > 0.3 ? 0.3 * bw : p.stop > 0.5 ? -0.08 : 0.26, h1: bw > 0.4 ? [20, -40] : up > 0.5 ? (p.ask > 0.3 ? [30, -62] : [12, -62]) : p.stop > 0.6 ? [14, -40] : [34 + gr * 9, -18], h2: bw > 0.4 ? [17, -36] : up > 0.5 ? (p.ask > 0.3 ? [24, -52] : [10, -56]) : p.stop > 0.6 ? [20, -22] : [30 + gr * 9, -16], rim: p.lit * 0.45, rimC: '236,242,255' });
    });
  }
  /** 马利亚到以利沙伯家 */
  function meet({ now, p }) {
    const v = cam(p, now); inside(v, now, { t: 'day' });
    lens(v, 1, () => {
      bench(334, 246, 72, 26, 'day'); bench(236, 246, 60, 26, 'day');
      person('zechariah', 338, 243, { face: -1, sit: 1, seat: 27, lean: 0.05 + 0.1 * p.listen, nod: 0.14 - 0.1 * p.listen, h1: p.listen > 0.3 ? [15, -58] : undefined });
      const up = p.up, j = p.jump, ex = lerp(236, 206, up);
      person('elizabeth', ex, 245, { face: -1, sit: 1 - up, seat: 27, lean: 0.04, nod: 0.05 + 0.2 * j, h1: p.call > 0.3 ? [lerp(12, 32, p.call), lerp(-48, -72, p.call)] : j > 0.2 ? [17, -38] : up > 0.5 ? [14, -50] : [17, -38], h2: j > 0.2 || up > 0.5 ? [10, -46] : undefined });
      oval(ex - 8, up > 0.5 ? 193 : 212, 9, 10 + 0.8 * j * Math.sin(now * 8), FOLK.elizabeth.cloth); if (j > 0.2) { glow(ex - 8, 212, 30, 0.5 * j); { const b = Math.sin(now * 8) * 0.8; limb([[ex + 6, 204], [ex - 10, 209 + b]], FOLK.elizabeth.skin, 7); limb([[ex - 1, 189], [ex + 6, 204]], FOLK.elizabeth.cloth, 9.5); limb([[ex - 4, 207 + b], [ex - 6, 208 + b]], '#e8cf9a', 7.6); oval(ex - 12, 209 + b, 4, 4, FOLK.elizabeth.skin); } }
      const c = p.come, x = c < 0.5 ? lerp(40, 98, c * 2) : lerp(98, 150, c * 2 - 1), sg = p.sing, mv = c > 0.02 && c < 0.49 || c > 0.52 && c < 0.98;
      glow(150, 160, 120, 0.45 * sg, '255,226,160'); person('mary', x, 246, { step: mv ? now * 5.4 : null, nod: -0.08 * sg, h1: sg > 0.5 ? [lerp(14, 30, sg), -74 + Math.sin(now * 1.6) * 3] : c < 0.7 ? [26, -66] : [12, -56], h2: sg > 0.5 ? [22, -66 - Math.sin(now * 1.6) * 3] : [-12, -44] });
      if (sg > 0.5) { put(128, 247, 0.9, () => bundle(0, 0)); } else bundle(x - 13, 206);
    });
  }
  const bundle = (x, y) => { oval(x, y - 7, 12, 10, '#c98a5a'); poly([[x - 5, y - 15], [x, y - 22], [x + 6, y - 15]], '#a86a40'); limb([[x - 9, y - 9], [x + 8, y - 4]], '#e9c79a', 1.8); };
  /** 起名字的那天：以利沙伯抱着孩子坐在左边，邻居在中间，撒迦利亚在右边 */
  function name({ now, p }) {
    const v = cam(p, now), f = (n) => Math.sin(now * 1.5 + n) * 0.04; inside(v, now, { t: 'day' });
    lens(v, 1, () => {
      bench(132, 246, 66, 26, 'day'); bench(320, 246, 72, 26, 'day'); const T = p.turn, L = p.loose, F = T > 0.5 ? 1 : -1;
      person('man2', 60, 242, { nod: f(1), k: 0.98 }); person('woman', 214, 238, { face: F, nod: f(2), h1: T > 0.5 && p.tab < 0.4 ? [28, -66 + Math.sin(now * 4) * 5] : [14, -58], k: 0.97 }); person('woman2', 182, 240, { face: -1 * (T > 0.6 ? -1 : 1), nod: 0.1 + f(3), k: 0.96 });
      const N = p.no; if (p.hold < 0.5) baby(132, 243, 1, now, 40); person('elizabeth', 132, 243, { sit: 1, seat: 27, nod: N > 0.3 ? 0.06 * Math.sin(now * 6) : 0.18 - 0.18 * T, h1: N > 0.3 ? [30, -76 + Math.sin(now * 5) * 3] : p.hold < 0.5 ? [26, -38] : [17, -34], h2: p.hold < 0.5 ? [22, -34] : undefined }); if (p.hold < 0.5 && N > 0.3) baby(132, 243, 1, now, 40);
      person('man', 250, 246, { face: F, nod: f(4) + 0.06, h1: T > 0.5 && p.tab < 0.4 ? [30, -70 + Math.sin(now * 5) * 6] : [12, -52], h2: T > 0.5 && p.tab < 0.4 ? [24, -56 - Math.sin(now * 5) * 5] : undefined });
      const stand = Math.max(p.hold, ramp(L, 0.5, 1)), zx = lerp(320, 304, stand), wr = p.write > 0.5 && L < 0.4;
      person('zechariah', zx, 243, { face: -1, sit: 1 - stand, seat: 27, lean: 0.06 * p.tab * (1 - stand), nod: p.hold > 0.5 ? 0.34 : L > 0.5 ? -0.12 : 0.1 + 0.22 * p.write, h1: p.hold > 0.5 ? [28, -56] : L > 0.4 ? [26, -84 + Math.sin(now * 2) * 2] : p.tab > 0.3 ? [28, -54 + (wr ? Math.sin(now * 6) * 1.6 : Math.sin(now * 5) * 3)] : undefined, h2: p.hold > 0.5 ? [22, -50] : L > 0.4 ? [18, -78] : p.tab > 0.3 ? [24, -40] : undefined, rim: 0.25 * L });
      if (p.hold > 0.5) { baby(zx + 1, 243, -1, now, 62); if (p.beard > 0.2) limb([[zx - 21, 179], [zx - 12, 166 + Math.sin(now * 3)]], '#b57c55', 3); limb([[zx - 8, 188], [zx - 24, 187]], FOLK.zechariah.cloth, 7); oval(zx - 27, 187, 4, 4, FOLK.zechariah.skin); }
      if (p.tab > 0.3 && L < 0.4) put(zx - 29, 200, 1, () => { box(-13, -10, 24, 17, '#7a5236', 2); box(-11, -8, 20, 13, '#e6d29a', 1); }, 0.1); else if (L > 0.4 && p.hold < 0.5) put(292, 250, 1, () => { box(-14, -4, 28, 6, '#7a5236', 2); box(-12, -4, 24, 3, '#e6d29a', 1); }, 0.04);
    });
  }
  /** 躲在家里的五个月：门关着，灯点着 */
  function hid({ now, p }) {
    const v = cam(p, now); inside(v, now, { t: 'dusk', shut: 1, lit: 1 });
    lens(v, 1, () => { bench(250, 246, 130, 26, 'dusk'); oil(178, 246, 1.2, now); glow(200, 200, 160, 0.3); person('elizabeth', 222, 243, { sit: 1, seat: 27, nod: 0.24 - 0.2 * p.talk, h2: [13, -40], h1: p.talk > 0.4 ? [28, -56] : [16, -42 + Math.sin(now * 1.2)] }); oval(231, 212, 8, 8, FOLK.elizabeth.cloth); if (p.talk < 0.4) limb([[224, 201], [236, 205 + Math.sin(now * 1.2)]], FOLK.elizabeth.skin, 6); const q = p.ache; person('zechariah', 296, 243, { face: -1, sit: 1, seat: 27, lean: 0.06, nod: 0.1 + 0.12 * Math.sin(now * 1.4) * q, h1: q > 0.3 ? [lerp(17, 27, q), -58 + Math.sin(now * 2.2) * 5] : undefined }); });
  }
  const terrace = (t, seed = 0) => { for (let r = 0; r < 3; r++) for (let n = -8; n < 14; n++) if (RN[n + 20 + r * 9 + seed] > 0.45) bush(n * 74 + r * 30, 196 + r * 13, 0.34 + r * 0.08, tone('#8a9a6a', t)); };

  return {
    /** 写书的人 */
    desk({ now, p }) {
      const v = cam(p, now); room(v, now, { wins: [96], t: 'dusk', lit: 1, c: '#b98c68' });
      lens(v, 1, () => { box(270, 60, 120, 116, tone('#7a5236', 'dusk'), 2); for (let r = 0; r < 3; r++) { box(276, 66 + r * 36, 108, 30, tone('#4a3028', 'dusk')); for (let n = 0; n < 8; n++) oval(284 + n * 13, 90 + r * 36 - (n % 3) * 4, 5.6, 5.6, n % 2 ? '#d9c08a' : '#c4a86e'); }
        bench(188, 246, 44, 24, 'dusk'); box(204, 206, 118, 7, '#9a6d47', 2); for (const x of [212, 306]) box(x, 212, 7, 36, '#6b4a32'); oil(300, 206, 1, now); glow(270, 180, 130, 0.35);
        const u = wrapN(now * 0.22, 1), hx = lerp(216, 238, u); poly([[208, 205], [268, 205], [264, 199], [214, 199]], '#f3e6c4'); oval(206, 202, 4, 4.4, '#dcc694'); oval(270, 202, 4, 4.4, '#dcc694'); for (let n = 0; n < 3; n++) limb([[216, 200.6 + n * 1.5], [n < 2 ? 260 : hx, 200.6 + n * 1.5]], 'rgba(90,60,50,.5)', 0.7);
        person('luke', 190, 245, { sit: 1, seat: 25, lean: 0.24, nod: 0.24, h1: [hx - 190, -47 + Math.sin(now * 9) * 0.8], h2: [36, -44] }); limb([[hx, 198], [hx + 8, 184]], '#6b4a32', 2); });
    },
    /** 撒迦利亚家的院子：墙外有孩子跑过去 */
    yard({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 34, 17], hills: ['#a9a884', '#8f9668'] }); lens(v, 0.6, () => { flat(208, '#b7a46c'); terrace('day'); });
      lens(v, 1, () => { flat(222, '#cdb27e'); for (let n = 0; n < 4; n++) { const x = wrapN(now * 40 + n * 52, 460) - 230; person(['boy', 'girl', 'child', 'boy'][n], x, 220 - (n % 2) * 2, { k: 0.52 + (n % 3) * 0.05, step: now * 9 + n, h1: [16, -92] }); }
        box(-1600, 196, 1800, 36, '#c4a87c'); for (let n = 0; n < 60; n++) box(-1300 + n * 25, 200 + (n % 3) * 10, 21, 8, n % 2 ? '#b3966c' : '#d3b98c', 2); box(-1600, 192, 1800, 6, '#dcc59a', 2);
        box(206, 92, 260, 146, '#d8bd92'); box(196, 84, 280, 11, '#b99b70', 2); box(356, 150, 44, 88, '#5a4034', 2); box(236, 122, 22, 24, '#4a352c', 1); for (let n = 0; n < 9; n++) box(214 + RN[n + 20] * 220, 104 + RN[n + 30] * 110, 13, 3, 'rgba(90,64,40,.2)', 1); poly([[190, 104], [330, 104], [318, 116], [176, 116]], '#8f9a5a'); limb([[182, 116], [182, 238]], '#7d5637', 5);
        flat(238, '#c4a672'); bench(276, 250, 130, 26, 'day'); person('zechariah', 246, 247, { sit: 1, seat: 27, nod: 0.12, face: -1 }); person('elizabeth', 306, 247, { sit: 1, seat: 27, face: -1, nod: 0.16, h1: [18, -30] }); jar(150, 246, 1); bush(116, 246, 0.9); });
    },
    /** 祭司们抽签 */
    lots({ now, p }) {
      const v = cam(p, now); front(v, now, { t: 'dawn' });
      lens(v, 1, () => { box(-1600, -900, 3600, 2400, 'rgba(90,50,70,.12)'); const gv = p.give, f = (n) => Math.sin(now * 1.4 + n) * 0.05; person('priest3', 112, 238, { k: 0.94, nod: 0.12 + f(1) }); person('priest4', 292, 238, { k: 0.94, face: -1, nod: 0.12 + f(2) }); person('priest2', 66, 246, { nod: 0.1 + f(3) }); person('priest1', 336, 246, { face: -1, nod: 0.12 + f(4), h1: [14, -56] });
        person('priest1', 176, 248, { nod: 0.2, h1: [lerp(28, 38, gv), -60 + (1 - gv) * Math.sin(now * 5) * 4], h2: [20, -48] }); if (gv < 0.5) put(206, 190, 1, () => { oval(0, 0, 11, 10, '#a8603a'); oval(0, -8, 8, 3, '#5a3428'); }, Math.sin(now * 5) * 0.2); person('zechariah', 254, 248, { face: -1, nod: 0.1 + 0.2 * gv, h1: [30, -54], h2: [24, -52] });
        if (gv > 0.3) { glow(222, 192, 26, 0.7 * gv); poly([[216, 193], [220, 185], [228, 187], [226, 195]], '#f6ecd2'); limb([[219, 190], [225, 191]], '#a8543a', 1.4); } });
    },
    /** 他一个人走上台阶，百姓在外面 */
    enter({ now, p }) {
      const v = cam(p, now); front(v, now, { t: 'dawn', open: 1, lit: 0.8 });
      lens(v, 1, () => { const u = p.go, k = lerp(0.92, 0.74, u); person('zechariah', lerp(150, 200, u), lerp(242, 214, u), { k, step: u < 0.98 ? now * 5 : null, nod: 0.14, h1: [22, -54], h2: [18, -50] }); for (const [w, x, f, k2] of [['woman', 40, 1, 1], ['man', 2, 1, 1.02], ['man2', 366, -1, 1], ['woman2', 402, -1, 1], ['elder', 440, -1, 1.02], ['woman2', -40, 1, 1], ['man', 480, -1, 1], ['man2', -82, 1, 1]]) person(w, x, 262, { k: k2, face: f, nod: 0.36, h1: [17, -72], h2: [14, -68] }); });
    },
    holy, get holyTalk() { return this.holy; }, get holyMute() { return this.holy; },
    /** 走在前面的人；背过身的父亲转向孩子 */
    ahead({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 20], hills: ['#8c6a80', '#75586c'] });
      lens(v, 1, () => { flat(214, '#b08a68'); poly([[60, 300], [180, 300], [330, 214], [318, 214]], '#e6c896'); poly([[-1600, 236], [1900, 236], [1900, 262], [-1600, 262]], '#dcc08c'); const t = p.turn; glow(330, 150, 150, 0.4);
        person('baptist', lerp(196, 268, t), 250, { step: now * 5, h1: [34, -66], h2: [-6, -44] }); limb([[lerp(230, 302, t), 186], [lerp(230, 302, t), 252]], '#8a5a34', 3);
        person('man', 92, 254, { face: t > 0.45 ? 1 : -1, nod: 0.1 + 0.16 * t, lean: 0.24 * ramp(t, 0.5, 1), h1: t > 0.6 ? [32, -46] : undefined, h2: t > 0.6 ? [26, -40] : undefined }); person('boy', lerp(166, 140, ramp(t, 0.5, 1)), 256, { face: -1, k: 0.6, nod: -0.15, h1: t > 0.6 ? [18, -76] : undefined, step: t > 0.5 && t < 0.98 ? now * 8 : null }); });
    },
    /** 百姓等着；门开了 */
    wait({ now, p }) {
      const v = cam(p, now), o = p.out; front(v, now, { t: 'day', open: o, lit: 0.6 * o });
      lens(v, 1, () => { const sg = p.sign, w = Math.sin(now * 4); if (o > 0.35) person('zechariah', 200, 215, { k: 0.86, nod: 0.05 + 0.05 * w * sg, h1: sg > 0.3 ? (Math.sin(now * 1.3) > 0 ? [18, -112 + w * 2] : [-20, -74 + w * 3]) : [20, -62], h2: sg > 0.3 ? [26, -66 - w * 4] : undefined, a: ramp(o, 0.35, 0.6) });
        const F = o > 0.4, f = (n) => Math.sin(now * 1.2 + n) * 0.06; for (const [w2, x, f2, n] of [['man', 104, 1, 1], ['woman', 70, F ? 1 : -1, 2], ['man2', 22, 1, 3], ['woman2', 306, F ? -1 : 1, 4], ['elder', 342, -1, 5], ['man', 392, F ? -1 : 1, 6], ['woman', 432, -1, 7], ['man2', -24, 1, 8]]) person(w2, x, 258 + (n % 2) * 5, { face: f2, nod: F ? -0.12 : f(n), h1: !F && n % 3 === 1 ? [24, -70] : F && sg > 0.3 && n % 3 === 2 ? [13, -80] : undefined }); });
    },
    get waitOut() { return this.wait; },
    /** 他走回山里 */
    homeward({ now, p }) { const v = cam(p, now); walkway(now, 15, 'dusk', v, [90, 128, 18]); lens(v, 1, () => { person('zechariah', 196, 250, { step: now * 3.8, nod: 0.2, h1: [18, -56], h2: [-10, -42] }); limb([[214, 184], [218, 250]], '#8a5a34', 3); }); },
    hid,
    /** 拿撒勒：山坡上几间房子 */
    nazTown({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 30, 16], hills: ['#94ad86', '#7c9a6c'] }); lens(v, 0.6, () => { ridge(206, 34, '#a5a873', 0.012, 2); for (const [x, y, k] of [[-120, 200, 0.6], [20, 190, 0.6], [74, 186, 0.52], [150, 182, 0.6], [330, 188, 0.62], [386, 194, 0.55], [520, 200, 0.6]]) house(x, y, k); });
      lens(v, 1, () => { flat(222, '#c2ad74'); box(118, 118, 180, 122, '#d8bd92'); box(108, 110, 200, 11, '#b99b70', 2); box(248, 118, 50, 122, '#c4a67a'); box(150, 154, 84, 86, '#4f382e', 3); for (let n = 0; n < 8; n++) box(122 + RN[n + 20] * 160, 126 + RN[n + 30] * 24, 13, 3, 'rgba(90,64,40,.2)', 1); flat(240, '#cbb37c'); const gr = Math.sin(now * 3); person('mary', 174, 246, { k: 0.92, sit: 1, seat: 13, legs: 'cross', lean: 0.3 + gr * 0.12, nod: 0.24, h1: [34 + gr * 9, -18], h2: [30 + gr * 9, -16] }); poly([[186, 250], [190, 240], [232, 237], [236, 250]], '#8f8478'); box(202 + gr * 8, 232, 17, 7, '#a89c8e', 3); jar(270, 246, 1.05); tree(356, 246, 0.95, '#7f9468', '#687d54'); person('woman2', 66, 250, { face: -1, k: 0.96, step: now * 4, h1: [6, -104] }); jar(62, 146, 0.7); for (let n = 0; n < 3; n++) { const x = 312 + n * 19, y = 252 + (n % 2) * 6; oval(x, y - 7, 7, 5, '#c98a4a'); oval(x + 7, y - 12, 3, 3, '#c98a4a'); poly([[x + 9, y - 12], [x + 13, y - 11], [x + 9, y - 10]], '#e0a030'); limb([[x, y - 3], [x, y]], '#8a5a34', 1.4); } });
    },
    naz, get nazLit() { return this.naz; }, get nazAfter() { return this.naz; },
    maryroad({ now, p }) { const v = cam(p, now); walkway(now, 27, 'day', v, [310, 34, 17]); lens(v, 1, () => { person('mary', 200, 250, { step: now * 6.4, lean: 0.08, h1: [16, -58], h2: [-14, -46] }); bundle(186, 206); dust(258, now, 0.12, '250,232,196'); }); },
    meet, get meetIn() { return this.meet; }, get meetSing() { return this.meet; },
    /** 宝座：down 0 王坐着 1 王走下来 2 没有人；rise 低着头的女人站起来 */
    throne({ now, p }) {
      const v = cam(p, now), d = p.down, e = d > 1.5; S.wash(['#3a2238', '#6a3a48', '#8c5a4a']);
      lens(v, 1, () => { for (let n = -9; n < 14; n++) { box(n * 110 + 20, -300, 26, 530, '#7d4a4c'); box(n * 110 + 38, -300, 8, 530, '#633a40'); box(n * 110 + 14, 14, 38, 8, '#d9a24a', 1); } box(-1600, 230, 3600, 900, '#5f3a3c'); box(-1600, 230, 3600, 3, '#8a5a4a'); const X = e ? 200 : 292; glow(X, 150, 190, 0.45, '255,214,140'); for (let n = 0; n < 3; n++) box(X - 62 + n * 9, 238 - n * 10, 124 - n * 18, 12, ['#8f5f4c', '#a8755a', '#c08d68'][n], 1); box(X - 26, 118, 52, 100, '#c98a34', 5); box(X - 20, 126, 40, 60, '#8f2f3f', 4); box(X - 32, 186, 64, 11, '#e6b450', 2); for (const f of [-1, 1]) { box(X + f * 30 - 4, 168, 8, 50, '#e6b450', 2); oval(X + f * 26, 117, 7, 7, '#f4cf7d'); }
        if (e) for (let n = 0; n < 10; n++) { const u = wrapN(now * 0.06 + RN[n], 1); oval(X - 50 + RN[n + 9] * 100, lerp(210, 70, u), 1.4, 1.4, `rgba(255,236,186,${0.8 * Math.sin(Math.PI * u)})`); }
        else { const u = ramp(d, 0.15, 1), r = p.rise; person(d > 0.5 ? 'lowking' : 'herod', lerp(292, 344, u), lerp(212, 252, u), { sit: 1 - ramp(d, 0, 0.3), seat: 27, face: d > 0.2 ? 1 : -1, nod: 0.36 * u, step: u > 0.02 && u < 0.98 ? now * 4 : null }); if (d > 0.5) put(262, 226, 0.95, () => { poly([[-11, 0], [11, -2], [12, -7], [6, -4], [1, -13], [-5, -4], [-12, -6]], '#f4cf7d'); }, 0.3); glow(120, 180, 90, 0.5 * r); person('poor', 120, 250, { sit: 1 - r, seat: 13, legs: r < 0.5 ? 'cross' : 'front', nod: 0.42 - 0.5 * r, lean: 0.16 * (1 - r), h1: r > 0.6 ? [18, -74] : [20, -20], h2: r > 0.6 ? [15, -68] : undefined }); } });
    },
    get david() { return this.throne; },
    /** 饿的人吃饱，富的人空着手走开 */
    bread({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 140, 18], hills: ['#8c5a70', '#754c62'] });
      lens(v, 1, () => { flat(222, '#a8785a'); mat(176, 256, 230, '#d9b27a', '#b98a56'); glow(180, 220, 160, 0.4); const e = (n) => Math.max(0, Math.sin(now * 1.6 + n)); for (const [w, x, k, f, n] of [['poor', 92, 1, 1, 0], ['girl', 136, 0.62, 1, 1.4], ['boy', 222, 0.64, -1, 2.6], ['man2', 262, 1, -1, 3.6]]) person(w, x, 256, { k, face: f, sit: 1, seat: 12, legs: 'cross', nod: 0.1 + 0.1 * e(n), h1: [lerp(26, 15, e(n)), lerp(-24, -58, e(n))] }); oval(180, 258, 40, 9, '#8a5a34'); oval(180, 255, 36, 7, '#b98a56'); for (const [x, y] of [[158, 252], [180, 248], [202, 252], [172, 256], [192, 257]]) { oval(x, y, 11, 6, '#c98a42'); oval(x, y - 1.6, 9, 4, '#e0ac66'); } person('rich', 326 + wrapN(now * 3, 26), 248, { step: now * 3.6, nod: 0.3, h1: [20, -42] }); const bx = 346 + wrapN(now * 3, 26); poly([[bx - 5, 206], [bx + 5, 206], [bx + 4, 236], [bx - 6, 233]], '#c9a878'); });
    },
    /** 从前的亚伯拉罕，夜里看星星 */
    stars({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c3160', '#232650'] }); lens(v, 0.12, () => { for (let n = 0; n < 60; n++) oval(-160 + RN[n + 200] * 720, -80 + RN[n + 300] * 210, 1 + RN[n + 400], 1 + RN[n + 400], `rgba(255,244,214,${0.6 + 0.4 * Math.sin(now * 1.8 + n)})`); });
      lens(v, 1, () => { flat(224, '#3a3a5c'); S.tent(306, 242, 1, 0.9); person('abraham', 172, 246, { nod: -0.36, lean: -0.05, h1: [22, -86], h2: [-10, -42] }); });
    },
    /** 两个女人一起做针线 */
    months({ now, p }) {
      const v = cam(p, now); inside(v, now, { t: 'day' }); lens(v, 1, () => { mat(216, 254, 190); const q = Math.sin(now * 2.4); person('elizabeth', 176, 252, { sit: 1, seat: 13, legs: 'cross', nod: 0.2, h1: [26, -30], h2: [20, -26] }); oval(186, 224, 12, 13, FOLK.elizabeth.cloth); limb([[188, 214], [203, 222]], FOLK.elizabeth.skin, 6); person('mary', 268, 252, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.24, h1: [27 + q * 4, -34 - q * 5], h2: [22, -26] }); poly([[204, 226], [242, 222], [250, 244], [198, 246]], '#f1e6cc'); limb([[204, 229], [243, 225]], '#c9707a', 2); person('zechariah', 352, 246, { k: 0.98, face: -1, nod: 0.1, h1: [16, -54] }); });
    },
    name, get nameLate() { return this.name; }, get nameHold() { return this.name; },
    /** 写字板近看：蜡面上划出一行（不写可认的字，只有笔划过的痕） */
    tablet({ now, p }) {
      const v = cam(p, now); S.wash(['#8a5d43', '#a9764f', '#b98a60']); lens(v, 1, () => { poly([[-1600, 236], [1900, 190], [1900, 900], [-1600, 900]], '#e9e2cf'); limb([[-200, 246], [600, 214]], '#c9c0a6', 5); put(200, 158, 1, () => { box(-104, -62, 208, 124, '#6b4530', 8); box(-92, -50, 184, 100, '#e2c987', 3); box(-92, -50, 184, 7, '#c9ab66', 2); const k = p.k * 9; for (let n = 0; n < 9; n++) { const a = cl(k - n); if (a < 0.05) continue; const x = 70 - n * 16; g.beginPath(); g.moveTo(x, -12); g.quadraticCurveTo(x - 9 * a, -14 + (n % 3) * 3, x - 8 * a, -2 + (n % 2) * 9); if (n % 2) g.lineTo(x - 8 + 10 * a, 9); g.strokeStyle = '#7a4a2e'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); } }, -0.05);
        const hx = 200 + 66 - p.k * 142, hy = 156 + Math.sin(now * 9) * (p.k < 0.98 ? 2.4 : 0); limb([[hx, hy], [hx + 28, hy - 46]], '#4a3428', 5); limb([[hx + 200, hy + 130], [hx + 74, hy + 40]], '#e9e2cf', 46); limb([[hx + 66, hy + 34], [hx + 36, hy + 10]], '#a56d47', 30); for (let n = 0; n < 3; n++) limb([[hx + 38 + n * 5, hy + 12 + n * 7], [hx + 12 + n * 5, hy - 6 + n * 7]], n % 2 ? '#9a623f' : '#a56d47', 10); limb([[hx + 30, hy - 2], [hx + 13, hy - 18]], '#a56d47', 10); });
    },
    /** 消息一家传一家：灯一盏盏亮 */
    rumor({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 30, 12], hills: ['#2c3160', '#262a58'] }); lens(v, 0.62, () => { ridge(196, 40, '#2a2e5a', 0.012, 2); }); lens(v, 0.8, () => { ridge(226, 34, '#34345c', 0.014, 5); });
      lens(v, 0.8, () => { [[178, 206], [214, 202], [146, 200], [252, 190], [112, 190], [292, 178], [74, 184], [334, 174], [30, 186], [380, 182], [-20, 196], [430, 190], [-80, 204], [490, 200]].forEach(([x, y], n) => house(x, y + 8, 0.5 + (n % 3) * 0.06, ramp(p.on, n * 0.065, n * 0.065 + 0.12), '#6a6284', '#544e70')); });
      lens(v, 1, () => { flat(244, '#2a2a4c'); person('woman', 182, 256, { k: 0.86, nod: 0.1, h1: [24, -66 + Math.sin(now * 3) * 4] }); person('man2', 226, 256, { k: 0.9, face: -1, nod: 0.12, h1: [13, -78] }); person('man', 92, 258, { k: 0.88, face: -1, step: now * 6, h1: [32, -62] }); glow(58, 200, 50, 0.7); S.oil(58, 208, 0.8, now); });
    },
    /** 黑暗的山谷里坐着的人，天亮了 */
    valley({ now, p }) {
      const v = cam(p, now), u = p.sun, sk = (a, b) => mix(a, b, u); S.wash([sk('#0b0f2c', '#4a4f86'), sk('#141a40', '#c0788a'), sk('#23284c', '#f7c27a'), sk('#2c3058', '#fde6b0')]); lens(v, 0.12, () => S.stars(1 - u, now)); lens(v, 0.16, () => { glow(206, lerp(230, 116, u), 220, 0.85 * u, '255,226,160'); oval(206, lerp(230, 116, u), 24, 24, '#fff0c4'); });
      lens(v, 0.4, () => { ridge(190, 44, sk('#1a1f45', '#a0687a'), 0.013, 1.2); }); lens(v, 0.7, () => { poly([[-1500, 40], [-60, 120], [110, 218], [-1500, 900]], sk('#12163a', '#7a4f64')); poly([[1900, 40], [470, 112], [292, 218], [1900, 900]], sk('#12163a', '#7a4f64')); });
      lens(v, 1, () => { flat(222, sk('#191c40', '#a8785a')); poly([[120, 330], [290, 330], [216, 222], [200, 222]], sk('#1f2348', '#ffe2a0')); glow(208, 240, 120, 0.5 * u); [['woman2', 78, 1, 0], ['elder', 122, 1, 1], ['man', 296, -1, 2], ['woman', 342, -1, 3], ['child', 150, 1, 4]].forEach(([w, x, f, n]) => { const r = ramp(u, 0.45 + n * 0.08, 0.7 + n * 0.08); person(w, x, 254 + (n % 2) * 5, { k: w === 'child' ? 0.6 : 0.96, face: f, sit: 1 - r, seat: 12, legs: r < 0.5 ? 'cross' : 'front', nod: 0.5 - 0.6 * r, lean: 0.26 * (1 - r), h1: r > 0.7 && n % 2 ? [22, -80] : undefined }); }); box(-1600, -900, 3600, 2400, `rgba(12,14,44,${0.5 * (1 - u)})`); });
    },
    /** 荒野里的约翰 */
    wild({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [96, 20, 18], hills: ['#d3a878', '#bd8d60'] }); lens(v, 0.6, () => { poly([[-1500, 60], [-120, 86], [40, 160], [70, 230], [-1500, 900]], '#c4915f'); poly([[1900, 40], [420, 70], [340, 130], [310, 230], [1900, 900]], '#b98656'); for (let n = 0; n < 5; n++) { limb([[-400, 110 + n * 22], [40 + n * 4, 172 + n * 11]], 'rgba(110,64,40,.25)', 3); limb([[332 - n * 3, 146 + n * 14], [800, 100 + n * 24]], 'rgba(110,64,40,.25)', 3); } });
      lens(v, 1, () => { flat(222, '#d9b27c'); rock(120, 240, 1.1); rock(302, 238, 1.4, '#b08a68', '#8f6c50'); rock(214, 252, 1.7, '#a88464', '#876650'); for (let n = 0; n < 6; n++) { const x = wrapN(now * 60 + n * 130, 780) - 190; limb([[x, 214 + (n % 3) * 18], [x + 40, 212 + (n % 3) * 18]], 'rgba(255,240,210,.5)', 1.6); } person('baptist', 214, 246, { sit: 1, seat: 31, nod: 0.05 + 0.03 * Math.sin(now), h1: [28, -46], h2: [18, -36] }); limb([[242, 160], [246, 252]], '#8a5a34', 3); dust(262, now, 0.2, '250,226,180'); });
    },
    /** 骑马的人带着命令 */
    rider({ now, p }) {
      const v = cam(p, now); walkway(now, 80, 'dusk', v, [330, 130, 19]); lens(v, 1, () => { const b = Math.abs(Math.sin(now * 6)) * 4; put(196, 250 - b, 1, () => { const q = Math.sin(now * 12); for (const [u, w] of [[-25, q], [-17, -q], [20, -q], [27, q]]) limb([[u, -34], [u + w * 9, -17], [u + w * 17, -2 - Math.max(0, w) * 7]], w === q ? '#6a4430' : '#855a3c', 6.4); limb([[-31, -44], [-46, -40], [-56, -32 + q * 3]], '#4a2e22', 6); oval(0, -42, 34, 14, '#855a3c'); poly([[14, -52], [36, -78], [47, -72], [34, -36]], '#855a3c'); limb([[40, -74], [57, -62]], '#855a3c', 12); poly([[12, -53], [30, -82], [36, -82], [26, -56]], '#4a2e22'); box(-14, -58, 26, 9, '#a83f3a', 2); poly([[-8, -84], [-22, -80], [-52, -66 + q * 4], [-46, -52 + q * 3], [-14, -58]], '#a83f3a'); person('horseman', 0, -26, { sit: 1, seat: 30, lean: 0.18, h1: [30, -44], h2: [22, -62] }); put(25, -92, 1, () => { box(-14, -5, 28, 10, '#f3e6c4', 2); box(-3, -5, 6, 10, '#a83f3a'); }, -0.3); }); dust(260, now * 3, 0.22, '244,206,160'); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
