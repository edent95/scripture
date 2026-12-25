// 《雅各书》第 2 章的画面：会堂里的好位子和脚凳、被拣选的穷人、分成两半的饼、一条绊倒全都裂了、只说不给、发抖的鬼魔、亚伯拉罕上山、喇合的窗、空了的外衣。
// 光色与布景照第 1 章（kit）。富人 = 稍大的暖白光，穷人 = 小一点的蓝白光；两个人只看旁边放的东西分得出来：金戒指和鲜亮的长袍，破洞打补丁的袍子。
// 亚伯拉罕 = 金，以撒 = 蓝白加光圈（照创世记），喇合 = 淡粉。上帝的国 = 一扇敞开的门（照路加福音）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, JAMES, RED, RND, STONE, WOODEN, kit, strew } from './james-1.js';

export const BEATS = [
  { at: '难道还偏待人吗', set: 'lean', dur: 7, p: {} },
  { at: '戴着金戒指', set: 'hall', dur: 7, p: { come: 1 } },
  { at: '请你坐在这里', set: 'hall', dur: 7, p: { come: 1, seat: 1 } },
  { at: '成了心怀恶念的审判官', set: 'hall', dur: 6.5, p: { come: 1, seat: 1, split: 1, z: 1 } },
  { at: '拣选了世人眼里的穷人', set: 'door', dur: 7.5, p: {} },
  { at: '把你们拉上法庭', set: 'court', dur: 7.5, p: {} },
  { at: '加在你们身上的美名', set: 'name', dur: 7, p: {} },
  { at: '要爱你的邻舍如同你自己', set: 'share', dur: 7, p: { good: 1 } },
  { at: '但你们要是偏待人', set: 'share', dur: 7, p: { good: 1, bad: 1 } },
  { at: '却在一条上跌倒', set: 'slabs', dur: 7.5, p: {} },
  { at: '不可奸淫', set: 'two', dur: 7, p: {} },
  { at: '要按着使人自由的律法受审判', set: 'free', dur: 7.5, p: {} },
  { at: '怜悯胜过审判', set: 'mercy', dur: 7.5, p: {} },
  { at: '如果有人说自己有信', set: 'idle', dur: 7, p: { say: 1 } },
  { at: '没有衣服穿', set: 'cold', dur: 6.5, p: {} },
  { at: '平平安安地去吧', set: 'cold', dur: 7.5, p: { shut: 1 } },
  { at: '它本身就是死的', set: 'idle', dur: 7, p: { say: 1, dead: 1 } },
  { at: '把你那没有行为的信指给我看', set: 'show', dur: 8, p: {} },
  { at: '连鬼魔也信', set: 'shudder', dur: 7, p: {} },
  { at: '你这头脑空空的人', set: 'plough', dur: 7, p: {} },
  { at: '以撒献在祭坛上', set: 'mount', dur: 8, p: {} },
  { at: '信和他的行为一同做工', set: 'mount', dur: 7, p: { full: 1 } },
  { at: '他又被称为上帝的朋友', set: 'friend', dur: 7, p: {} },
  { at: '妓女喇合也是一样', set: 'rahab', dur: 8.5, p: {} },
  { at: '身体没有灵是死的', set: 'coat', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), hall: { come: 0, seat: 0, split: 0, z: 0 }, share: { good: 0, bad: 0 }, idle: { say: 0, dead: 0 }, cold: { shut: 0 }, mount: { full: 0 } };
const ROSE = '244,178,200';
const FOLK = strew(907, 26, L, R, 226, 256, 26), WIDE = FOLK.filter(([x]) => x < -10 || x > 410);

/** 第 2 章起用到的零件：挂在木架上的袍子、大金戒指、审判座、门 */
export const kit2 = (K) => {
  const J = kit(K), { at, ell, fill, g, ink, path, seg, box, poly, haze, fade, M } = J;
  /** 金戒指：一个粗金环，上面一颗石头 */
  J.gem = (x, y, r) => { ell(x, y, r, r); ink('96,66,30', 1, r * 0.55); ell(x, y, r, r); ink(GOLD, 1, r * 0.4); ell(x, y - r * 1.05, r * 0.78, r * 0.42); fill('#b98f46'); ink(FAIR, 1, 1.1); ell(x, y - r * 1.05, r * 0.46, r * 0.22); fill('#7e2a36'); };
  /** 王的束额带：一圈平的金带，后面垂两条 */
  J.diadem = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 14, 2); g.quadraticCurveTo(e * 24, 6, e * 21, 18); ink(GOLD, 1, 2); } ell(0, 0, 16, 6); ink('110,78,34', 1, 7); ell(0, 0, 16, 6); ink(GOLD, 1, 4.6); for (let n = -2; n <= 2; n++) { ell(n * 5.4, 5.6 - Math.abs(n) * 0.7, 1.2, 1.2); fill('#7e2a36'); } });
  /** 搭在木架上的袍子：fine 鲜亮、金边；不然是破洞加补丁 */
  J.robe = (x, y, k, fine, now) => at(x, y, 0, () => { g.scale(k, k); seg(-26, 0, -26, -66, WOODEN, 1, 2.8); seg(26, 0, 26, -66, WOODEN, 1, 2.8); M.cloak(0, -64, 50, 52, fine ? '#8a2c52' : '#463a34', fine ? GOLD : '150,130,112', now); if (fine) { for (const q of [-30, -24]) seg(-22, q, 16, q + 2, GOLD, 1, 1.8); } else { for (const [a, b, r] of [[-12, -44, 5], [10, -30, 6], [-4, -20, 4.4], [14, -50, 3.6]]) { ell(a, b, r, r * 0.8, a); fill('#0b1022'); ink('150,130,112', 0.9, 0.9); } poly([[-20, -34], [-8, -36], [-7, -25], [-19, -24]], '#5e5668', '190,180,190', 1, 0.9); for (let n = 0; n < 5; n++) seg(-20 + n * 3, -36, -19 + n * 3, -33, '220,210,200', 0.9, 0.8); } });
  /** 审判的座：石头台子，三级台阶，上面一张石椅。底边中间在 (x, y) */
  J.bema = (x, y, k = 1, c = STONE) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) box(-60 + n * 9, -(n + 1) * 14, 120 - n * 18, 14, n % 2 ? '#39425f' : '#323b58', c, 1, 1.3); box(-20, -66, 40, 24, '#424b69', c, 1, 1.3); box(-20, -100, 40, 36, '#39425f', c, 1, 1.3); for (const e of [-1, 1]) box(e * 23 - 4, -78, 8, 36, '#4a5472', c, 1, 1.2); });
  /** 敞开的木门：里面整个是金光。底边中间在 (x, y)，open 开多少 */
  J.gate = (x, y, w, h, open, now) => { haze(x, y - h * 0.5, w * 2 * open + 1, 0.8 * open); const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(170,120,66,${open})`); q.addColorStop(1, `rgba(255,226,158,${open})`); box(x - w / 2, y - h, w, h, '#0b1020'); box(x - w / 2, y - h, w, h, q); if (open > 0.3) fade(open, () => { for (let n = 0; n < 9; n++) J.wheat(x - w * 0.42 + n * w * 0.105, y - 2, 26, now, 1, '255,240,196'); K.palm(x + w * 0.2, y - 4, h * 0.5, 1); }); for (const e of [-1, 1]) { const x0 = x + e * w / 2, d = lerp(-e * w * 0.5, e * w * 0.3, open), o = 12 * Math.sin(Math.PI * Math.min(1, 0.2 + open * 0.6)); poly([[x0, y - h], [x0 + d, y - h + o], [x0 + d, y + o], [x0, y]], '#4a3626', GOLD, 0.95, 1.4); for (const t of [0.25, 0.75]) seg(x0, y - h * t, x0 + d, y - h * t + o, GOLD, 0.7, 1.4); box(x0 - 5, y - h - 4, 10, h + 4, '#6a4a2c', FAIR, 1, 1.3); } box(x - w / 2 - 11, y - h - 13, w + 22, 11, '#6a4a2c', FAIR, 1, 1.4); };
  return J;
};

const sets = (K0) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K0.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K0.g.scale(q, q); };
  const J = kit2(K0), { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky, haze, fade, poly, box, ground, scene, god, man, fall, hop, steps, N, M, V, D } = J;
  const P0 = [[110, 196], [140, 224], [178, 238], [222, 238], [262, 224], [290, 196], [160, 196], [240, 196], [200, 214]];
  return {
    lean({ s, now }) {
      const FY = 190; J.hall(now, { FY }); const k = ramp(s, 1.4, 5.6); haze(200, 120, 150, 0.7); fall(120, 280, 40, 190, now, 0.7 * (1 - k), 24);
      // 原来围着金光坐成一圈；来了一个穿得鲜亮的，大家都挪到他那边去，另一个旁边空了
      J.robe(376, 240, 0.95, 1, now); J.gem(318, 232, 8); J.robe(24, 240, 0.95, 0, now); man(330, 206, 9.5, 1, FAIR); man(76, 212, 6, 0.8);
      P0.forEach(([x, y], n) => { const X = lerp(x, 226 + (n % 4) * 22 + (n > 3 ? 8 : 0), k), Y = lerp(y, 198 + Math.floor(n / 3) * 15, k); if (k > 0.05) steps(x, y + 9, X, Y + 9, 1, LAMP, 0.35); man(X, Y + hop(now, k > 0 && k < 1, n), 5.8); });
    },
    hall({ s, now, p, B }) {
      push(p.z, 200, 212, 1.35); const FY = 190, st = B.p.split ? 2 : B.p.seat ? 1 : 0; J.hall(now, { door: 200, open: 0.85, FY });
      const a = st ? 1 : ramp(s, 0.2, 5.4), b = st === 0 ? 0 : st === 1 ? ramp(s, 0.8, 5) : 1, r = st === 2 ? ramp(s, 0.3, 4) : 0;
      // 右边：垫着软垫的高座；左边：一只脚凳，凳脚边的地上
      box(304, 176, 54, 26, '#4a5472', STONE, 1, 1.4); box(304, 122, 54, 56, '#39425f', STONE, 1, 1.4); for (const e of [298, 356]) box(e, 158, 8, 44, '#4a5472', STONE, 1, 1.3); g.beginPath(); g.roundRect(308, 170, 46, 9, 4); fill('#7a2a4a'); ink(GOLD, 1, 1.3); box(262, 200, 20, 8, '#5a4030', CLAY, 1, 1.1); 
      box(64, 216, 46, 8, '#5a4030', CLAY, 1, 1.4); for (const e of [68, 100]) box(e, 224, 6, 14, '#5a4030', CLAY, 1, 1.1); man(88, 196, 6.4);
      if (r > 0) { for (let n = 0; n < 12; n++) { const y = 196 + n * 6; seg(192 + (n % 2) * 9, y, 201 - (n % 2) * 9, y + 6, RED, r, 2.4); } haze(196, 230, 60, 0.5 * r, RED); }
      const X1 = lerp(lerp(186, 236, a), 330, b), Y1 = lerp(lerp(184, 224, a), 158, b), X2 = lerp(lerp(214, 158, a), 40, b), Y2 = lerp(lerp(184, 226, a), 236, b); if (st === 1) { steps(236, 234, 318, 206, b, FAIR); steps(158, 238, 54, 246, b); }
      J.robe(lerp(X1 + 54, 386, b), lerp(Y1 + 22, 238, b), 0.8, 1, now); J.gem(X1 - lerp(24, 26, b), Y1 + lerp(6, 6, b), 7); man(X1, Y1 + hop(now, (st === 0 && a < 1) || (st === 1 && b < 1)), 9.5, 1, FAIR);
      J.robe(lerp(X2 - 54, 18, b), lerp(Y2 + 14, 214, b), 0.8, 0, now); man(X2, Y2 + hop(now, (st === 0 && a < 1) || (st === 1 && b < 1), 1), 6, 0.85);
      // 屋里的人：先朝那边说好话；最后一个个心里发红
      [[134, 176, 0], [270, 176, 1], [256, 238, 1], [146, 244, 0]].forEach(([x, y, e], n) => { man(x, y, 6.2); if (r > 0) light(x, y, 0.1 + 6.6 * r, RED, r); if (st === 1) M.say(x, y, e ? -0.6 : 2.7, e ? '255,226,158' : LAMP, 0.9 * (1 - 0.4 * b), now, 40, 3); }); if (r > 0) light(88, 196, 0.1 + 6.8 * r, RED, r);
    },
    door({ s, now }) {
      sky(1); const H = 196, k = ramp(s, 0.6, 3.2), w = ramp(s, 3, 7); hills(H - 10, L, R, 0.7); god(270, -16, 40, now); ground(H - 8); J.gate(278, H + 6, 104, 118, k, now); poly([[228, H + 6], [328, H + 6], [286, 290], [40, 290]], `rgba(246,206,128,${0.3 * k})`);
      // 袍子破了洞、碗里空着的人，身上先亮起金来，一个接一个走进那扇门
      J.robe(48, 226, 0.95, 0, now); J.robe(118, 210, 0.8, 0, now); J.bowl(84, 246, 13, null); J.bowl(30, 256, 12, null);
      [[72, 232], [106, 246], [140, 228], [52, 254], [160, 252], [24, 236]].forEach(([x, y], n) => { const t = cl(w * 1.5 - n * 0.13), X = lerp(x, 262 + (n % 3) * 16, t), Y = lerp(y, 190 + (n % 2) * 8, t); haze(X, Y, 34, 0.8 * k); if (t > 0) steps(x, y + 10, X, Y + 10, 1, GOLD, 0.6); man(X, Y + hop(now, t > 0 && t < 1, n), 5.6, 1 - k); man(X, Y + hop(now, t > 0 && t < 1, n), 6.4, k, GOLD); });
    },
    court({ s, now }) {
      sky(0.6); const H = 214, k = ramp(s, 0.6, 5.6); hills(H - 12, L, R, 0.5); ground(H - 8); J.house(-120, H + 6, 96, 74, 0.6); J.house(520, H + 6, 96, 74, 0.6); J.bema(318, H + 18, 1.12); man(318, 128, 9, 1, '188,164,238');
      // 富人拽着绳子，把一串人往审判座跟前拖；地上拖出一道道痕
      const x = lerp(96, 214, k); J.robe(x + 54, H + 22, 0.7, 1, now); man(x, H + 6 + hop(now, k < 1), 10, 1, FAIR); J.gem(x + 4, H + 28, 6);
      [[-40, 4], [-68, -4], [-94, 8], [-122, 0]].forEach(([d, e], n) => { const X = x + d, Y = H + 16 + e; seg(X - 40, Y + 9, X, Y + 9, '120,104,104', 0.9, 4); path([[n ? x + [-40, -68, -94][n - 1] : x, n ? H + 16 + [4, -4, 8][n - 1] : H + 8], [X, Y]]); ink(CLAY, 1, 2.6); man(X, Y, 6); ring(X, Y, 9, CLAY, 1, 2); });
    },
    name({ s, now }) {
      sky(0.8); const H = 214, k = ramp(s, 0.2, 1.8), q = ramp(s, 2, 4); hills(H - 12, L, R, 0.7); ground(H - 8); 
      // 众人头上罩着同一片金光；旁边那几个阔人冲着它喊红的话，话到了跟前就暗了，金光还在
      haze(130, 120, 150, 0.95 * k); haze(130, 170, 120, 0.8 * k, FAIR); fall(50, 210, 90, 226, now, k, 30); [[60, 226], [86, 240], [112, 224], [138, 242], [166, 226], [192, 240], [126, 206]].forEach(([x, y]) => { haze(x, y, 24, 0.6 * k); man(x, y, 6); });
      J.robe(392, H + 26, 0.9, 1, now); [[322, 214, 9.5], [346, 234, 8], [300, 238, 8]].forEach(([x, y, r], n) => { man(x, y, r, 1, FAIR); for (let m = 0; m < 2; m++) N.strand(x - 10, y - 4, 236 + n * 3, 150 + n * 26 + m * 16, q, now * 1.4, RED, 0.95, 8, 0.2 + m * 0.04, 2.2, m); }); WIDE.forEach(([x, y]) => man(x, y, 4.6, 0.6));
    },
    share({ s, now, p, B }) {
      sky(0.8); const H = 212, bad = !!B.p.bad, k = bad ? 1 : ramp(s, 0.8, 4), b = bad ? ramp(s, 0.6, 4) : 0; hills(H - 12, L, R, 0.6); ground(H - 8); J.house(38, H + 6, 74, 66, 0.9); J.house(362, H + 6, 74, 66, 0.4 + 0.5 * k * (1 - b)); J.house(-90, H + 6, 80, 62, 0.7); J.house(490, H + 6, 80, 62, 0.7);
      haze(200, 84, 110, 0.7 * (1 - b)); haze(200, 84, 110, 0.7 * b, RED); J.scroll(200, 92, 116, 70); J.diadem(200, 42, 1.3);
      // 一块饼掰成一样大的两半，自己一半，邻舍一半。换了个阔人来，整块都推到他面前，邻舍的碗空着
      const half = (x, y, e) => { g.beginPath(); g.ellipse(x, y, 30, 17, 0, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); [9, 4, -2, -7, -12].forEach((q, m) => g.lineTo(x + (m % 2 ? 3 : -3), y + (e > 0 ? q : -q))); g.closePath(); fill('#9a6c3c'); ink('250,222,168', 1, 1.5); for (const [a, c] of [[8, -4], [13, 2], [6, 5]]) { ell(x + e * a, y + c, 1.5, 1); fill('#5a3a22'); } };
      if (!bad) { half(lerp(199, 140, k), 240, -1); half(lerp(201, 260, k), 240, 1); if (k < 1) { steps(150, 226, lerp(150, 122, k), 226, 1, GOLD); } man(104, 212, 8); man(296, 212, 8); if (k > 0.9) { J.whole(104, 212, 14, 1); J.whole(296, 212, 14, 1); } }
      else { const X = lerp(140, 226, b); man(104, 212, 8); J.robe(284, H + 30, 0.86, 1, now); man(238, 210, 10, 1, FAIR); J.gem(214, 212, 6); half(X - 1, 238, -1); half(lerp(260, 227, b), 238, 1); man(338, 226, 6.6, 1 - 0.5 * b); J.bowl(338, 250, 14, null); light(104, 212, 0.1 + 8.6 * b, RED, b); }
    },
    slabs({ s, now }) {
      sky(0.8); const H = 206; hills(H - 24, L, R, 0.7); ground(H - 20); const w = cl(s / 3.6), bad = ramp(s, 3.6, 6.4), Q = (n) => [16 + n * 41, 232 - Math.sin(n * 0.8) * 5];
      // 一块块刻了字的石板铺成路：前面都走稳了，在一块上绊倒，裂缝就从那一块爬到每一块
      for (let n = -9; n < 19; n++) { const [x, y] = Q(n), d = Math.abs(n - 6), c = cl(bad * 1.7 - d * 0.14); poly([[x - 17, y + 13], [x - 13, y - 13], [x + 17, y - 13], [x + 13, y + 13]], '#39425f', c > 0.5 ? RED : STONE, 1, 1.4); for (let m = 0; m < 3; m++) seg(x - 8 + m, y - 7 + m * 6, x + 8 - (m * 5) % 7, y - 7 + m * 6, STONE, 0.7, 1.2); if (c > 0) { const pts = [[-15, 6], [-6, -3], [0, 5], [6, -7], [15, -2]].map(([a, b]) => [x + a, y + b]); path(pts.slice(0, 1 + Math.ceil(4 * c))); ink('8,10,20', 1, 4); path(pts.slice(0, 1 + Math.ceil(4 * c))); ink(RED, 1, 1.8); } }
      const [x6, y6] = Q(6), t = w * 6, X = lerp(16, x6 - 10, w), fallen = ramp(s, 3.6, 4.4); if (w > 0) for (let n = 0; n <= Math.floor(t); n++) { const [x, y] = Q(n); if (n < 6 && bad < 0.1) ring(x, y - 20, 4, GOLD, 0.8, 1.4); } J.rock(x6 - 4, y6 - 10, 14, 10); haze(X, y6 - 26, 40, 0.6); man(lerp(X, x6 + 22, fallen), lerp(y6 - 26 - Math.abs(Math.sin(t * Math.PI)) * 9, y6 + 2, fallen) - Math.sin(Math.PI * fallen) * 26, 9); for (let n = 0; n < 6; n++) { const a = -2.6 + n * 0.4; seg(x6 + 22 + Math.cos(a) * 14, y6 + Math.sin(a) * 14, x6 + 22 + Math.cos(a) * 22, y6 + Math.sin(a) * 22, RED, fallen * (1 - bad * 0.4), 1.8); }
    },
    two({ s, now }) {
      sky(0.7); const H = 220, k = ramp(s, 3, 5.6); hills(H - 14, L, R, 0.6); god(200, -14, 44, now); ground(H - 10); const slab = (x, n) => { poly([[x - 42, H + 6], [x - 40, H - 52], [x - 37, H - 84], [x - 20, H - 91], [x + 6, H - 88], [x + 30, H - 94], [x + 39, H - 82], [x + 42, H - 30], [x + 40, H + 6]], '#39425f', k > 0.4 ? RED : STONE, 1, 1.8); for (let m = 0; m < 6; m++) for (let e = 0; e < 4; e++) { const q = RND[m * 4 + e + n * 30][0]; seg(x - 30 + e * 16, H - 74 + m * 12, x - 30 + e * 16 + 5 + q * 8, H - 74 + m * 12 - q * 3, FAIR, 0.8, 1.6); } }; 
      // 两块石板，同一个源头说的话。左边那条没有碰，右边那条拿刀犯了：裂缝一直裂到左边去
      for (const x of [130, 270]) for (let m = 0; m < 3; m++) { const t = (now * 0.25 + m / 3) % 1; g.beginPath(); g.arc(200, 0, 40 + t * 110, x < 200 ? Math.PI * 0.56 : Math.PI * 0.26, x < 200 ? Math.PI * 0.74 : Math.PI * 0.44); ink('255,226,158', 0.9 * Math.sin(Math.PI * t), 1.8); } slab(130, 0); slab(270, 1); box(170, H - 18, 60, 24, '#2f3855', STONE, 1, 1.4);
      const C0 = [[312, H - 44], [292, H - 60], [276, H - 38], [256, H - 56], [230, H - 12], [204, H - 4], [170, H - 14], [150, H - 52], [128, H - 36], [112, H - 62], [90, H - 50]], n = k * (C0.length - 1), i = Math.floor(n), pts = C0.slice(0, i + 1); if (i < C0.length - 1) pts.push([lerp(C0[i][0], C0[i + 1][0], n - i), lerp(C0[i][1], C0[i + 1][1], n - i)]); if (k > 0.02) { path(pts); ink('8,10,20', 1, 5); path(pts); ink(RED, 1, 1.6); C0.forEach(([x, y], m) => { if (m >= n) return; for (const e of [-1, 1]) { const d = 8 + RND[m + 60][0] * 12; path([[x, y], [x + e * d * 0.5, y + e * d * 0.4 - 3], [x + e * d * 0.4 + 5, y + e * d]]); ink('8,10,20', 1, 3); path([[x, y], [x + e * d * 0.5, y + e * d * 0.4 - 3], [x + e * d * 0.4 + 5, y + e * d]]); ink(RED, 0.9, 1); } }); }
      const a = ramp(s, 1, 3), x = lerp(376, 338, a); man(x, H + 4, 9); light(x, H + 4, 0.1 + 9.6 * a, RED, a); at(lerp(372, 326, a), H - 22, lerp(0.4, -1.1, a), () => { poly([[-2, 0], [-6, -14], [-1, -36], [3, -20], [2, 0]], '#aab6d6', '236,242,255', 1, 1.2); seg(0, 0, 0, 12, WOODEN, 1, 4); }); 
    },
    free({ s, now }) {
      sky(0.9); const H = 214, k = ramp(s, 1, 6); hills(H - 12, L, R, 0.7); ground(H - 8); J.bema(312, H + 16, 1.05); god(312, 104, 26, now);
      // 断了绳子的人朝审判座走去：一路上说出来的话是金的，手里的水给了路边的人
      seg(34, H + 22, 34, H - 4, WOODEN, 1, 4.6); for (const q of [0, 4, 8]) { ell(34, H + 2 + q, 5, 2); ink(CLAY, 1, 2.4); } g.beginPath(); g.moveTo(38, H + 8); g.quadraticCurveTo(46, H + 30, 62, H + 24); ink(CLAY, 1, 3.4); for (const q of [-3, 0, 3]) seg(62, H + 24, 68, H + 24 + q, CLAY, 1, 1.2); g.beginPath(); g.moveTo(74, H + 24); g.quadraticCurveTo(84, H + 18, 92, H + 26); ink(CLAY, 1, 2.8); const x = lerp(70, 214, k), y = H + 4 + hop(now, k > 0 && k < 1); steps(70, H + 18, x, H + 18, k, GOLD, 0.8); haze(x, y, 60, 0.8); man(x, y, 9.5); M.say(x, y, -0.2, '255,226,158', 1, now, 56, 4);
      [[126, 246, 0.3], [178, 250, 0.7]].forEach(([a, b, t]) => { const on = cl((k - t) * 6); haze(a, b, 34, 0.7 * on); man(a, b, 6, 0.55 + 0.45 * on); J.bowl(a + 18, b + 8, 11, '150,190,250', on); }); jar(x - 20, y + 14, 26, 1); WIDE.forEach(([a, b]) => man(a, b, 4.6, 0.6));
    },
    mercy({ s, now }) {
      sky(0.6); const H = 216, k = ramp(s, 2.4, 6.4), a = ramp(s, 0.2, 2.4), edge = lerp(lerp(400, 196, a), 330, k); hills(H - 12, L, R, 0.6); ground(H - 8);
      // 右边压过来的是没有怜悯的审判；左边一个人把倒在地上的扶起来，那里的金光把它推了回去
      { const q = g.createLinearGradient(edge - 40, 0, edge + 60, 0); q.addColorStop(0, 'rgba(70,10,18,0)'); q.addColorStop(1, 'rgba(60,8,16,0.94)'); g.fillStyle = q; g.fillRect(edge - 40, -400, R - edge + 40, 900); } for (const [d, y, q] of [[34, 40, 34], [10, 96, 30], [22, 150, 34], [0, 204, 28], [60, 80, 44], [70, 180, 44], [130, 120, 50], [150, 210, 46], [130, 20, 46]]) { haze(edge + d + 20, y, q * 2.2, 0.5, RED); M.cloud(edge + d + 34, y + Math.sin(now + y) * 3, q / 20, 1, 1); }
      J.bema(372, H + 14, 0.9, '226,130,110'); haze(116, H - 6, 60 + 150 * k, 0.4 + 0.6 * k); for (let n = 0; n < 5; n++) { const r = ((now * 0.24 + n / 5) % 1) * lerp(40, 200, k); g.beginPath(); g.arc(116, H, 14 + r, -1.1, 0.35); ink('255,226,158', 0.9 * k * (1 - r / 210), 2); }
      const up = ramp(s, 1.6, 4); at(140, H + 8, lerp(1.35, 0.1, up), () => { seg(0, 6, 0, -40, WOODEN, 1, 3); seg(-6, -40, 6, -40, WOODEN, 1, 3); }); man(96, H, 10); man(lerp(150, 122, up), lerp(H + 18, H - 2, up), 7.4, 0.5 + 0.5 * up); J.bowl(84, H + 28, 12, '255,226,158', up); J.loaf(110, H + 30, 1.3);
    },
    idle({ s, now, p, B }) {
      sky(0.8); const H = 212, dead = !!B.p.dead, d = dead ? ramp(s, 1.2, 5) : 0, k = dead ? 1 : ramp(s, 0.4, 2); hills(H - 14, L, R, 0.6); ground(H - 10);
      // 话说得很响，锄头靠着墙，水罐倒着，磨停着，什么也没动过。后来那点金的也灭了，只剩一圈
      J.house(60, H + 4, 84, 72, 0.5 * (1 - d)); at(116, H + 14, 0.24, () => { seg(0, 0, 0, -66, WOODEN, 1, 3.4); poly([[-3, -68], [3, -68], [6, -62], [-20, -44], [-27, -50]], '#7a86a8', LAMP, 1, 1.2); }); at(300, H + 22, 1.4, () => jar(0, 0, 38, 1)); ell(352, H + 18, 30, 9); fill('#3a4260'); ink(STONE, 1, 1.4); box(322, H + 4, 60, 14, '#3a4260', STONE, 0.9, 1.2); ell(352, H + 4, 30, 9); fill('#4a5472'); ink(STONE, 1, 1.4); ell(352, H + 3, 5, 2); fill('#0b1022'); seg(374, H + 2, 374, H - 14, WOODEN, 1, 3.4);
      if (d > 0) for (const [x, y, r] of [[330, H + 4, 16], [118, H - 36, 14]]) for (let n = 0; n < 5; n++) { seg(x, y, x + Math.cos(n * 0.4 + 3.4) * r, y + Math.sin(n * 0.4 + 3.4) * r, PALE, 0.6 * d, 0.7); if (n < 4) for (const q of [0.4, 0.7, 1]) seg(x + Math.cos(n * 0.4 + 3.4) * r * q, y + Math.sin(n * 0.4 + 3.4) * r * q, x + Math.cos(n * 0.4 + 3.8) * r * q, y + Math.sin(n * 0.4 + 3.8) * r * q, PALE, 0.5 * d, 0.7); }
      haze(204, H - 12, 70, 0.7 * (1 - d)); man(204, H - 12, 15, 1 - d); light(204, H - 12, 7 * (1 - d) + 0.1, GOLD, 1 - d); ring(204, H - 12, 15, PALE, 0.9 * d, 1.8); if (!dead) M.say(204, H - 16, -Math.PI / 2, '255,226,158', k, now, 104, 5); else for (let n = 0; n < 14; n++) { const t = cl(d * 1.4 - n * 0.03); if (t > 0 && t < 1) { ell(204 + Math.sin(n * 2.4) * (12 + t * 20), H - 14 + t * 34, 1.8, 1.8); fill(`rgba(255,226,158,${1 - t})`); } }
    },
    cold({ s, now, p, B }) {
      sky(1); const H = 214, shut = B.p.shut ? ramp(s, 3.4, 5.6) : 0, talk = B.p.shut ? ramp(s, 0.4, 1.4) * (1 - shut) : 0, open = B.p.shut ? 1 - shut : 0; hills(H - 12, L, R, 0.7); ground(H - 8); J.house(-150, H + 6, 90, 70, 0.3);
      // 夜里的墙根下，两个人挨着；空碗，一根光秃秃的衣架。门里有暖衣服有饼，话说得好听，门又关上了
      box(196, H - 128, 250, 136, '#1b2747', PALE, 1, 1.6); for (let y = H - 116; y < H; y += 12) seg(196, y, 446, y, PALE, 0.14, 0.6); seg(190, H - 128, 452, H - 128, STONE, 1, 3);
      box(262, H - 84, 78, 92, open > 0.02 ? '#7a5236' : '#0b1022', CLAY, 1, 2); if (open > 0.02) { haze(300, H - 30, 90, 0.8 * open, '244,176,96'); g.save(); g.beginPath(); g.rect(263, H - 83, 76, 90); g.clip(); M.cloak(300, H - 72, 48, 38, '#8a2c52', GOLD, now); J.table(300, H - 10, 56, 16); J.loaf(290, H - 13, 1.1); J.loaf(308, H - 13, 1.1); g.restore(); man(278, H - 14, 8, 1, FAIR); M.say(272, H - 14, Math.PI, '255,226,158', talk, now, 90, 4); }
      const w = 78 * (1 - open * 0.84); box(262 + 78 - w, H - 84, w, 92, '#5a4028', '214,164,104', 1, 1.6); for (let n = 1; n < 5; n++) seg(340 - w + (w * n) / 5, H - 84, 340 - w + (w * n) / 5, H + 8, '214,164,104', 0.6, 1); if (shut > 0.9) box(262, H - 40, 78, 7, '#6a4a2c', CLAY, 1, 1.2);
      const sh = Math.sin(now * 17) * 1.1; for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 50], t = (now * 0.3 + a) % 1, x = lerp(-60, 240, t), y = 90 + b * 130; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 5, x + 40, y + 2); ink(PALE, 0.6 * Math.sin(Math.PI * t), 1.1); } if (shut > 0.5) { for (let n = 0; n < 6; n++) seg(268 + n * 13, H - 82, 268 + n * 13, H + 6, '255,206,130', shut * 0.8, 1.2); haze(300, H - 30, 60, 0.35 * shut, '244,176,96'); } const dim = 1 - 0.55 * shut; man(112 + sh, H - 6, 7.8, 0.7 * dim); man(126 - sh, H + 11, 5.8, 0.7 * dim, ROSE); ring(112 + sh, H - 6, 7.8, LAMP, shut * 0.6, 1); ring(126 - sh, H + 11, 5.8, ROSE, shut * 0.6, 1); J.bowl(166, H + 26, 14, null); seg(54, H + 18, 54, H - 48, WOODEN, 1, 3); seg(86, H + 18, 86, H - 48, WOODEN, 1, 3); seg(46, H - 48, 94, H - 48, WOODEN, 1, 3); 
    },
    show({ s, now }) {
      sky(0.9); const H = 210; hills(H - 12, L, R, 0.7); ground(H - 8); seg(200, H - 6, 200, 290, PALE, 0.25, 1);
      // 左边的人两边空空，拿不出一样东西；右边的人做一件，就亮一件：挑来的水、分出去的饼、盖好的屋、给人的衣服
      man(92, H + 6, 10); M.say(92, H + 6, -Math.PI / 2, LAMP, 0.8, now, 50, 3); J.bowl(62, H + 34, 13, null); J.bowl(122, H + 34, 13, null); const on = (n) => ramp(s, 0.6 + n * 1.5, 1.9 + n * 1.5), glow = (x, y, k) => haze(x, y, 40, 0.8 * k);
      glow(236, H + 14, on(0)); fade(on(0), () => jar(236, H + 30, 42, 1)); glow(276, H + 28, on(1)); fade(on(1), () => { for (const [a, b] of [[266, 36], [286, 36], [276, 29]]) J.loaf(a, H + b, 1.3); }); glow(336, H - 30, on(2)); fade(on(2), () => J.house(330, H + 2, 66, 62, 1)); glow(372, H + 14, on(3)); fade(on(3), () => J.robe(380, H + 44, 0.8, 1, now));
      const all = ramp(s, 5.6, 7.4), t = Math.min(3, Math.max(0, (s - 0.6) / 1.5)), X = [[236, 176], [276, 212], [312, 230], [322, 232]], i = Math.min(2, Math.floor(t)), x = lerp(X[i][0], X[i + 1][0], t - i), y = lerp(X[i][1], X[i + 1][1], t - i); man(x, y, 9.5); light(x, y, 0.1 + 4.6 * all, GOLD, all); J.whole(x, y, 15, all);
    },
    shudder({ s, now }) {
      sky(0.7); const H = 214, k = ramp(s, 0.6, 3); god(200, -4, 56, now); hills(H - 12, L, R, 0.6); ground(H - 8); man(72, H + 8, 7.6); haze(72, H + 8, 36, 0.6); M.say(72, H + 6, -Math.PI / 2, LAMP, 0.7, now, 40, 3);
      // 一团团黑影缩成一堆，对着上头那一位抖个不停
      [[176, 214, 26], [226, 220, 30], [284, 212, 25], [332, 222, 22], [-90, 218, 26], [-190, 224, 30], [470, 218, 28], [570, 224, 24]].forEach(([x, y, r], n) => { const sh = Math.sin(now * 26 + n * 2) * 2.4 * k, z = r * lerp(1.25, 0.86, k); for (const e of [-1, 1]) { g.beginPath(); g.arc(x + e * 6, y - 4, z + 8, e > 0 ? -0.6 : Math.PI - 0.4, e > 0 ? 0.4 : Math.PI + 0.6); ink(RED, 0.8 * k, 1.4); } J.blob(x + sh, y + 8 * k, z, now, 1); });
    },
    plough({ s, now }) {
      sky(0.9); const H = 178, k = ramp(s, 0.8, 5.4); hills(H, L, R, 0.8); g.fillStyle = '#2b2630'; g.fillRect(L, H - 2, R - L, 500); seg(L, H - 2, R, H - 2, CLAY, 0.7, 1.2); 
      // 右边一块地有人犁过，长出麦子；左边的犁插在土里没人动，草都长高了，旁边的人中间是空的
      for (let n = 0; n < 7; n++) { const y = H + 12 + n * 12; g.beginPath(); g.moveTo(224 - n * 7, y); g.quadraticCurveTo(400, y - 4, R, y); ink(CLAY, 0.55, 1.6); for (let x = 236 - n * 7; x < R; x += 17) J.wheat(x + (n % 2) * 8, y, 28 * k + 2, now, 1, GOLD); }
      at(96, H + 48, 0, () => { g.scale(1.25, 1.25); seg(-4, -4, 70, -32, WOODEN, 1, 4); path([[-26, -44], [-8, -8], [14, 6]]); ink(WOODEN, 1, 5); poly([[8, -3], [28, 9], [4, 8]], '#a9b8dc', LAMP, 1, 1.3); seg(54, -34, 82, -22, WOODEN, 1, 4); }); for (const [p, q, r] of RND.slice(300, 390)) { const x = lerp(-420, 176, p), y = H + 12 + q * 84, h = (6 + r * 22) * k; for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.4 + Math.sin(now + x), y - h, '140,160,130', 0.8, 1.1); }
      const e = ramp(s, 2.6, 5); man(52, H + 14, 12); ell(52, H + 14, 9 * e, 9 * e); fill('#070b17'); ring(52, H + 14, 12, LAMP, e, 1.4); man(330, H + 6, 8); haze(330, H + 6, 40, 0.6);
    },
    mount({ s, now, p, B }) {
      sky(1); const full = B.p.full ? ramp(s, 0.6, 5.4) : 0, w = B.p.full ? 1 : ramp(s, 0.2, 5.2), Q = V.curve([-30, 250], [110, 246], [170, 190], [262, 122]); hills(206, L, R, 0.7);
      path([[L, 262], [-40, 250], [90, 236], [170, 178], [228, 128], [340, 122], [392, 166], [470, 232], [R, 262], [R, 700], [L, 700]]); g.closePath(); fill('#18213f'); ink(PALE, 0.9, 1.5); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 320], x = 130 + a * 260, y = 180 + b * 70; seg(x, y, x + 12, y + 9, PALE, 0.25, 0.9); } haze(296, 40, 150, 0.6); fall(270, 324, 10, 90, now, 0.8 * w, 16);
      // 父亲带着儿子一步步走上山，坛上摆好木柴，把他放在上头。再看一遍：每一个脚印都亮起来，合到他里面那点金光上
      J.altar(300, 126, 58, 40, now, 0); for (let n = 0; n < 4; n++) seg(278 + n * 6, 82 - (n % 2) * 4, 306 + n * 5, 80 - (n % 2) * 3, WOODEN, 1, 4.4); for (let q = 0.12, n = 0; q < w; q += 0.045, n++) { const [x, y] = Q(q), on = full > 0 ? cl(full * 1.5 - (n / 20)) : 0; haze(x, y + 10, 16, on); ell(x, y + 10 + (n % 2 ? 2.4 : -2.4), 3, 1.7); fill(on > 0.4 ? 'rgba(255,226,158,1)' : `rgba(${LAMP},0.6)`); }
      const [x, y] = Q(w), up = B.p.full ? 1 : ramp(s, 5.2, 7.4), [bx, by] = Q(Math.max(0, w - 0.09)); const X = lerp(bx, 300, up), Y = lerp(by - 4, 68, up) - Math.sin(Math.PI * up) * 20; man(X, Y, 6.6); ring(X, Y, 11, LAMP, 0.9, 1.3); light(x, y - 6, 7, GOLD, 1); haze(x, y - 6, 30 + 50 * full, 0.5 + 0.5 * full); light(x, y - 6, 7 + 4 * full, GOLD, 1); J.whole(x, y - 6, 18, full, FAIR); const [kx, ky] = [x + 4, y + 12]; seg(kx, ky, kx + 9, ky - 3, WOODEN, up, 3); seg(kx + 9, ky - 3, kx + 24, ky - 7, LAMP, up, 2.6);
    },
    friend({ s, now }) {
      sky(1); const H = 216, k = ramp(s, 0.4, 5); hills(H - 12, L, R, 0.8); ground(H - 8); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 80]; ell(L + a * (R - L), -60 + b * 210, 1 + c, 1 + c); fill(`rgba(236,242,255,${0.6 + 0.4 * Math.sin(now * 1.6 + n)})`); }
      // 夜里的帐篷门口：上头的光一直下来，落到和他一样高的地方，和他挨着；那一卷书上写着他的事
      poly([[24, H + 8], [48, H - 62], [96, H - 76], [142, H - 62], [168, H + 8]], '#3a2e34', CLAY, 1, 1.8); for (const x of [48, 96, 142]) { seg(x, H - 62 - (x === 96 ? 14 : 0), x, H - 76 - (x === 96 ? 12 : 0), WOODEN, 1, 3); } poly([[82, H + 8], [92, H - 44], [104, H - 44], [116, H + 8]], '#0b1022', CLAY, 1, 1.3); for (const x of [52, 66, 128, 144]) seg(x, H + 6, 48 + (x - 24) * 0.7, H - 60, CLAY, 0.35, 1); palm(-60, H + 6, 80, 0.8); palm(470, H + 6, 80, 0.8);
      const x = lerp(280, 282, k), y = lerp(-20, H - 14, k); god(x, y, lerp(44, 30, k), now); haze(236, H - 4, 60, 0.8 * k); light(216, H - 2, 9, GOLD, 1); J.whole(216, H - 2, 16, ramp(s, 4.4, 6.4), FAIR); steps(130, H + 14, 206, H + 14, 1, GOLD); J.scroll(110, 254, 70, 26, 1, k);
    },
    rahab({ s, now }) {
      sky(1); const H = 224, a = ramp(s, 0.2, 2.6), b = ramp(s, 3.4, 5), c = ramp(s, 5, 8.2); hills(H - 40, 236, R, 1); ground(H - 8);
      // 一堵厚城墙，墙上一间屋。两个使者从城里的门进来；夜里从另一边的窗户缒下去，往山里走了
      box(L, H - 116, 214 - L, 126, '#2f3a5a', STONE, 1, 1.8); for (let y = H - 104, m = 0; y < H; y += 13, m++) { seg(L, y, 214, y, STONE, 0.22, 0.7); for (let x = L + (m % 2) * 14; x < 214; x += 28) seg(x, y, x, y + 13, STONE, 0.16, 0.7); } for (let x = L; x < 200; x += 22) if (x < 70 || x > 206) box(x, H - 128, 13, 12, '#2f3a5a', STONE, 1, 1.1);
      box(78, H - 176, 130, 64, '#22304f', PALE, 1, 1.6); seg(72, H - 176, 214, H - 176, STONE, 1, 3); haze(146, H - 140, 90, 0.6, '244,176,96'); box(92, H - 158, 26, 46, '#7a5236', CLAY, 1, 1.5); box(170, H - 158, 24, 24, '#7a5236', CLAY, 1, 1.5); for (let n = 0; n < 5; n++) box(20 + n * 12, H - 116 - (n + 1) * 0, 1, 1); man(146, H - 128, 8, 1, ROSE); J.whole(146, H - 128, 14, ramp(s, 6.4, 8.2));
      const wy = H - 140; if (b > 0.02) { g.beginPath(); g.moveTo(194, wy); g.quadraticCurveTo(226, wy + 4, 226, lerp(wy, H - 2, b)); ink(CLAY, 1, 2.6); } for (const n of [0, 1]) { let x, y; const cc = cl(c * 1.25 - n * 0.2), bb = cl(b * 1.4 - n * 0.4); if (bb <= 0) { x = lerp(-30 - n * 26, 124 + n * 0 + (n ? -18 : 0), a); y = H - 124; } else if (cc <= 0) { x = lerp(182, 226, cl(bb * 3)); y = lerp(wy, H - 8, cl((bb - 0.3) / 0.7)); } else { x = lerp(226, 372 - n * 20, cc); y = lerp(H - 2, H - 40 + n * 6, cc) + hop(now, cc < 1, n); steps(230, H + 6, x, y + 8, 1, LAMP, 0.8); } man(x, y, 6.6); }
    },
    coat({ s, now }) {
      const FY = 206; V.room(now, { FY, win: 340, view: () => haze(340, 100, 60, 0.6) }); 
      // 席子平铺，薄被叠好放在席尾，席边一点光。光熄成一个空圈，旁边的灯同时灭了，冒一缕烟
      poly([[78, 224], [206, 224], [222, 246], [62, 246]], '#6a4a34', CLAY, 1, 1.6); for (let n = 1; n < 8; n++) seg(78 + n * 16, 225, 62 + n * 20, 245, CLAY, 0.5, 1); for (let n = 0; n < 3; n++) box(174, 232 - n * 5, 34, 5, n % 2 ? '#6b5a6c' : '#5a4a58', '226,204,210', 1, 1.1);
      const x = 134, y = 200, out = ramp(s, 2.4, 5); haze(x, y, 60, 0.9 * (1 - out), FAIR); man(x, y, 12, 1 - out, FAIR); ring(x, y, 12, PALE, out, 1.8); box(262, 224, 64, 14, '#39425f', STONE, 1, 1.3); J.lamp(296, 224, 1.5, now, 1 - out); if (out > 0.5) { const pts = []; for (let m = 0; m < 16; m++) pts.push([268 + Math.sin(m * 0.5 + now * 1.2) * (1 + m * 0.5), 206 - m * 6]); path(pts); ink('190,196,214', 0.9 * (out - 0.5) * 2, 1.8); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
