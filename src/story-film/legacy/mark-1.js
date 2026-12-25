// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马可福音》第 1 章故事版的画面：荒野里的声音、天裂开、湖边撒网的兄弟、会堂里的喊声、全城挤在一户人家门口、天亮以前。
// 光的说法照路加福音：耶稣 金，施洗约翰 橙，西门彼得 橙，别的门徒 稍大的蓝白，众人 蓝白，文士与法利赛人 淡紫，西门的岳母 淡粉，兵丁 红，祭司 米白。
// 病人是灰的光，带着斑；污灵与撒旦没有样子，只是一团红黑的影；圣灵照经文画成鸽子；天使是暖白的光；上帝只有光和声音。
// 马可写得快，一件接一件：这一章里人总在走，光总在动。markProps(K) 是后面几章共用的布景（会堂、网、湖、敞开的门……）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { props } from '../genesis-kit.js';
import { lukeProps as houses } from './luke-1.js';
import { FOE, HOLY, JOHN, KING, MARY, PHAR, PRIEST, RND, STONE, WOOD, lukeProps as wilds } from './luke-3.js';
import { DISC, gospel } from './luke-8.js';

export const SICK = '150,150,166', NET = '226,206,160', LEAF = '150,206,186', CLAY = '236,196,156';
const line = (a, b) => (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

export function markProps(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K;
  const X = props(K), G = gospel(K), B = wilds(K), A = houses(K), { box, curve, fade, haze, lamp, one, prints, quad, rings, shape } = A;
  const gold = (x, y, now, r = 8, n = 3, a = 1) => { one(x, y, GOLD, r, a, now); if (n) rings(x, y, 0.8 * a, GOLD, n, r + 6, now); };
  /** 沿着 P 走到 t：后面留脚印 */
  const walk = (P, t, c, r, now, { gap = 0.045, k = 1, up = 5, t0 = 0 } = {}) => { prints(P, t, c, k, gap, t0); const [x, y] = P(t); one(x, y - up, c, r, 1, now); return [x, y - up]; };
  /** 有病的人：灰的光，上面有斑。well 好了几成 */
  const ill = (x, y, r, now, well = 0) => { if (well > 0.02) one(x, y, LAMP, r, well, now); if (well < 0.98) fade(1 - well, () => { haze(x, y, r * 3.4, r * 3.4, 0.4, SICK); ell(x, y, r, r); fill('#8c8c9c'); ink('200,200,214', 0.8, 0.8); for (const [a, b] of [[-0.4, -0.3], [0.35, 0.1], [-0.1, 0.5]]) { ell(x + a * r, y + b * r, r * 0.24, r * 0.2); fill('#4c3f4e'); } }); };
  /** 岸：y0 以下是地 */
  const beach = (y0, c = '#1f2945') => { g.fillStyle = c; g.fillRect(L, y0, R - L, 600); seg(L, y0, R, y0, STONE, 0.8, 1.2); };
  /** 从旁边剖开看的湖：水面在 y */
  const deep = (y, now) => { const q = g.createLinearGradient(0, y, 0, y + 200); q.addColorStop(0, '#255087'); q.addColorStop(1, '#0a1428'); g.fillStyle = q; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y + n * 5 + Math.sin(x * 0.045 + now * 1.1 + n * 1.6) * 1.6]); path(pts); ink(LAMP, n ? 0.28 - n * 0.06 : 0.95, n ? 0.7 : 1.4); } };
  /** 圆的撒网，从上面斜着看：r 张开多大，sq 压扁多少，网边一圈坠子 */
  const castNet = (x, y, r, sq, rot = 0, a = 1) => { if (r < 2) return; at(x, y, rot, () => { for (let n = 1; n < 6; n++) { ell(0, 0, (r * n) / 5, (r * sq * n) / 5); ink(NET, a * (n === 5 ? 1 : 0.6), n === 5 ? 1.7 : 0.9); } for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; seg(0, 0, Math.cos(t) * r, Math.sin(t) * r * sq, NET, 0.6 * a, 0.8); if (n % 2) { ell(Math.cos(t) * r, Math.sin(t) * r * sq, 2, 2); fill('#7b8292'); ink(STONE, a, 0.8); } } }); };
  /** 堆在地上的网 */
  const pile = (x, y, w, a = 1) => fade(a, () => { const S = () => { shape([[x - w, y], [x - w * 0.8, y - w * 0.4, x - w * 0.1, y - w * 0.34], [x + w * 0.7, y - w * 0.42, x + w, y]]); g.closePath(); }; S(); fill('#3a3444'); ink(NET, 1, 1.1); g.save(); S(); g.clip(); for (let n = -8; n < 18; n++) { seg(x - w + n * 7, y, x - w + n * 7 + w * 0.5, y - w * 0.5, NET, 0.6, 0.8); seg(x - w + n * 7, y, x - w + n * 7 - w * 0.5, y - w * 0.5, NET, 0.6, 0.8); } g.restore(); });
  /** 会堂里面：靠墙三层石凳、柱子、灯，右边一扇开着的门。地面从 200 起 */
  const hall = (now, warm = 0.6, door = 1) => {
    g.fillStyle = '#1c2442'; g.fillRect(L, -400, R - L, 1100); for (let y = -86, m = 0; y < 150; y += 16, m++) { seg(L, y, R, y, STONE, 0.13, 0.6); for (let x = L + (m % 2) * 22; x < R; x += 44) seg(x, y, x, y + 16, STONE, 0.1, 0.6); }
    box(L, 24, R - L, 9, '#5a4430', WOOD, 0.9, 1.2); for (let x = L + 12; x < R; x += 58) box(x - 5, 34, 10, 9, '#4a3826', WOOD, 0.9, 1);
    for (const x of [-300, -190, 80, 230, 520, 640]) box(x, 58, 16, 32, '#0c1226', STONE, 0.9, 1.6);
    for (let n = 0; n < 3; n++) box(L, 150 + n * 17, R - L, 17, ['#39425f', '#323b57', '#2b344f'][n], STONE, 0.7, 1);
    g.fillStyle = '#262a44'; g.fillRect(L, 200, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 200 + n * (6 + n), R, 200 + n * (6 + n), STONE, n ? 0.16 : 0.8, n ? 0.7 : 1.2); for (let n = -14; n < 20; n++) seg(200 + n * 40, 200, 200 + n * 74, 300, STONE, 0.12, 0.7);
    if (door) { box(304, 92, 56, 110, '#1c2442', STONE, 1, 1.4); const q = g.createLinearGradient(0, 96, 0, 202); q.addColorStop(0, '#4b5a86'); q.addColorStop(1, '#c79a63'); box(309, 98, 46, 104, q, GOLD, 0.9, 1.2); g.save(); g.beginPath(); g.rect(309, 98, 46, 104); g.clip(); hills(176, 280, 390, 0.9); g.fillStyle = '#3a3a52'; g.fillRect(300, 176, 60, 30); g.restore(); box(298, 88, 68, 8, '#5a4430', WOOD, 1, 1.2); }
    for (const x of [-250, -110, 26, 150, 282, 384, 510, 650]) { box(x - 8, 33, 16, 176, '#46506e', STONE, 0.95, 1.2); box(x - 13, 33, 26, 9, '#59607c', STONE, 0.95, 1); box(x - 13, 202, 26, 10, '#59607c', STONE, 0.95, 1); for (const e of [-3, 3]) seg(x + e, 46, x + e, 198, STONE, 0.25, 0.7); }
    haze(180, 150, 260, 110, 0.5 * warm); for (const x of [58, 214]) lamp(x, 122, now, 0.6 + 0.4 * warm, 1);
  };
  /** 坐在石凳上的人：f(x, y, 第几个) */
  const pews = (f) => { for (let n = 0; n < 24; n++) { const [a] = RND[n + 80], x = 40 + ((n * 0.618 + a * 0.05) % 1) * 236; f(x, 144 + (n % 3) * 17, n); } for (let n = 0; n < 30; n++) { const [a] = RND[n + 120]; f(n % 2 ? -10 - a * 390 : 400 + a * 380, 144 + (n % 3) * 17, n + 24); } };
  /** 上帝的国：一扇敞开的大木门，里面是金色的田野（样子照路加第 6 章）。(x, y) 门槛中间 */
  const gate = (x, y, k, open, now) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -46, 200 * open, 130 * open, open); box(-62, -136, 124, 136, '#0b1020'); g.save(); g.beginPath(); g.rect(-62, -136, 124, 136); g.clip(); { const q = g.createLinearGradient(0, -136, 0, 0); q.addColorStop(0, `rgba(150,104,60,${open})`); q.addColorStop(1, `rgba(250,214,140,${open})`); g.fillStyle = q; g.fillRect(-70, -138, 140, 140); g.globalAlpha = open; shape([[-70, -40], [-30, -66, 4, -44], [40, -62, 70, -42], [70, 4], [-70, 4]]); g.closePath(); fill('#8a7044'); ink('255,240,204', 0.9, 1); for (let n = 0; n < 13; n++) G.stalk(-58 + n * 9.6, 0, 34 + RND[n][0] * 10, { now, w: 1.2, c: '255,236,176' }); K.palm(-34, -30, 40, 1); g.globalAlpha = 1; } g.restore();
    for (const e of [-1, 1]) box(e < 0 ? -74 : 62, -142, 12, 142, '#6a4a2c', '255,226,158', 1, 1.6); box(-80, -152, 160, 12, '#6a4a2c', '255,226,158', 1, 1.6);
    for (const e of [-1, 1]) { const w = lerp(60, 30, open), q = 12 * open; path([[e * 62, -136], [e * lerp(62 - w, 62 + w, open), -136 + q], [e * lerp(62 - w, 62 + w, open), q], [e * 62, 0]]); g.closePath(); fill('#4a3626'); ink(GOLD, 0.95, 1.3); for (let n = 1; n < 4; n++) { const u = lerp(62, lerp(62 - w, 62 + w, open), n / 4); seg(e * u, -136 + (q * n) / 4, e * u, (q * n) / 4, GOLD, 0.4, 0.8); } }
  });
  /** 从高处斜着看的加利利湖：像一张竖琴，(x, y) 是湖心 */
  const LAKE = [[-16, -86], [22, -92, 44, -58], [66, -22, 48, 18], [34, 64, 10, 84], [-10, 92, -20, 74], [-30, 44, -46, 22], [-70, -14, -54, -46], [-42, -72, -16, -86]];
  const harp = (x, y, k, now) => at(x, y, 0, () => { g.scale(k * 1.05, k * 0.84); const S = () => { shape(LAKE); g.closePath(); }; S(); const q = g.createLinearGradient(0, -90, 0, 90); q.addColorStop(0, '#2a5a94'); q.addColorStop(1, '#173460'); fill(q); ink(LAMP, 0.95, 1.5); g.save(); S(); g.clip(); for (let n = 0; n < 15; n++) { const yy = -80 + n * 11, w = 8 + RND[n][0] * 16, xx = -30 + RND[n][1] * 60 + Math.sin(now * 0.5 + n) * 4; seg(xx - w, yy, xx + w, yy, LAMP, 0.35, 0.9); } g.restore(); });
  /** 垫子（躺着的人的铺） */
  const pallet = (x, y, w, a = 1) => fade(a, () => { quad([[x - w, y], [x - w * 0.8, y - w * 0.34], [x + w, y - w * 0.34], [x + w * 0.84, y]], '#6a5238', '236,206,160', 1, 1.4); for (let n = 1; n < 8; n++) seg(x - w + n * w * 0.23, y, x - w * 0.8 + n * w * 0.226, y - w * 0.34, '236,206,160', 0.5, 0.8); });
  return { ...B, ...A, X, G, beach, castNet, deep, gate, gold, hall, harp, ill, pallet, pews, pile, walk };
}

export const BEATS = [
  { at: '从这里开始', set: 'empty', dur: 6.5, p: {} },
  { at: '我派我的使者', set: 'scroll', dur: 6.5, p: { read: 1 } },
  { at: '他要走的小路修直', set: 'voice', dur: 7, p: {} },
  { at: '穿一身骆驼毛的衣服', set: 'garb', dur: 7, p: {} },
  { at: '要悔改，要受洗', set: 'turn', dur: 8, p: {} },
  { at: '都出来到他那里去', set: 'streams', dur: 7, p: {} },
  { at: '在约旦河里受他的洗', set: 'dip', dur: 7, p: {} },
  { at: '替他解鞋带都不配', set: 'strap', dur: 7, p: {} },
  { at: '我用水给你们施洗', set: 'two', dur: 7, p: {} },
  { at: '从北边加利利的拿撒勒来', set: 'south', dur: 7, p: {} },
  { at: '他也下到约旦河里', set: 'jordan', dur: 6, p: { down: 1 } },
  { at: '天裂开了', set: 'jordan', dur: 7, p: { torn: 1 } },
  { at: '你是我亲爱的儿子', set: 'jordan', dur: 6.5, p: { torn: 1, call: 1, near: 1 } },
  { at: '圣灵把他赶进了荒野', set: 'driven', dur: 6.5, p: {} },
  { at: '待了四十天', set: 'forty', dur: 8, p: {} },
  { at: '身边是野兽', set: 'beasts', dur: 7, p: {} },
  { at: '约翰被交出去', set: 'cell', dur: 7, p: {} },
  { at: '上帝的国近了', set: 'near', dur: 7, p: {} },
  { at: '正往水里撒网', set: 'cast', dur: 7, p: {} },
  { at: '得人的渔夫', set: 'fishers', dur: 7.5, p: {} },
  { at: '立刻丢下网', set: 'drop', dur: 7, p: {} },
  { at: '正在整理渔网', set: 'mend', dur: 6.5, p: {} },
  { at: '把父亲和雇工留在船上', set: 'mend', dur: 7, p: { go: 1 } },
  { at: '湖边的小镇迦百农', set: 'capern', dur: 7, p: {} },
  { at: '一个自己有权柄的人', set: 'hall', dur: 7, p: { teach: 1 } },
  { at: '会堂里有人喊叫起来', set: 'hall', dur: 6.5, p: { teach: 0, cry: 1 } },
  { at: '住口，从这人身上出来', set: 'hall', dur: 6, p: { cry: 1, hush: 1 } },
  { at: '污灵大叫一声', set: 'hall', dur: 6.5, p: { out: 1 } },
  { at: '是新的教导', set: 'hall', dur: 6, p: { out: 1, talk: 1, near: 1 } },
  { at: '传遍了加利利', set: 'spread', dur: 7.5, p: {} },
  { at: '岳母正发着烧', set: 'fever', dur: 6.5, p: {} },
  { at: '拉着她的手', set: 'fever', dur: 6, p: { hand: 1 } },
  { at: '她起身招待他们', set: 'fever', dur: 6.5, p: { up: 1 } },
  { at: '全城的人都聚在门口', set: 'door', dur: 8, p: {} },
  { at: '治好了许多患各种病的人', set: 'door', dur: 7, p: { heal: 1 } },
  { at: '他不许鬼说话', set: 'hush', dur: 6.5, p: {} },
  { at: '天还很黑', set: 'dark', dur: 8, p: {} },
  { at: '西门和同伴们追出去找他', set: 'hunt', dur: 7.5, p: {} },
  { at: '我们到别处去', set: 'onward', dur: 7, p: {} },
  { at: '于是他走遍加利利', set: 'tour', dur: 8, p: {} },
  { at: '只要你肯', set: 'leper', dur: 6.5, p: { bow: 1 } },
  { at: '耶稣动了怒', set: 'leper', dur: 6.5, p: { bow: 1, touch: 1 } },
  { at: '麻风立刻离开了那人', set: 'leper', dur: 6, p: { well: 1 } },
  { at: '让祭司检查你的身体', set: 'send', dur: 7, p: {} },
  { at: '到处讲', set: 'tell', dur: 7, p: {} },
  { at: '不能再公开进城', set: 'outside', dur: 8, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { scroll: { read: 0 }, jordan: { down: 0, torn: 0, call: 0, near: 0 }, mend: { go: 0 }, hall: { teach: 0, cry: 0, hush: 0, out: 0, talk: 0, near: 0 }, fever: { hand: 0, up: 0 }, door: { heal: 0 }, leper: { bow: 0, touch: 0, well: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, voice, wind } = K, M = markProps(K);
  const { G, X, angel, beach, box, castNet, curve, day, deep, descend, dove, fade, far, fire, folk, gate, gold, ground, hall, harp, haze, house, ill, jerusalem, lamp, loaf, mat, olive, one, pallet, pews, pile, prints, quad, reeds, rings, road, rolled, room, say, scroll, shade, shape, stone, stones, stream, temple, tufts, village, walk, wet, wild } = M;
  const { stalk, boat, chain } = G, { slim, lion, deer, lizard, bird, haze: glow } = X;
  /** 约旦河：两岸的芦苇，水在中间 */
  const jordanBank = (now, y0 = 150, y1 = 236) => { hills(y0 - 6, L - 200, R + 200, 0.8); g.fillStyle = '#1a2542'; g.fillRect(L, y0 - 7, R - L, 20); for (let n = 0; n < 24; n++) { const [a, , c] = RND[n + 200]; reeds(L + a * (R - L), y0 + 1, 0.55 + c * 0.35, now); } stream(y0, y1, now); };

  return {
    empty({ s, now }) {
      const k = ramp(s, 0.4, 6); sky(1 - k * 0.5); haze(290, 112, 330 * k + 1, 110 * k + 1, 1.5 * k); wild(168); haze(290, 176, 300 * k + 1, 40 * k + 1, 0.7 * k); stones(180, 96, 9, 34); tufts(196, 84, now, 18, '190,180,120');
      // 没有人，只有风把沙土吹过去
      for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 40], x = L + ((a * 1240 + now * (40 + c * 50)) % 1240), y = 186 + b * 70; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 6, x + 46 + c * 20, y - 1); ink(STONE, 0.5, 0.9); }
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 90], x = L + ((a * 1240 + now * (60 + c * 60)) % 1240); ell(x, 182 + b * 74 + Math.sin(now + n) * 3, 1.1, 0.8); fill(`rgba(${STONE},0.7)`); }
      olive(92, 214, 0.9, now); stone(284, 236, 2.2, 3); stone(318, 240, 1.4, 6);
    },
    scroll({ s, now, p }) {
      sky(0.9); far(196, 0.8); ground(200, '#1a2340'); scroll(200, 84, lerp(30, 236, p.read), 78, ramp(s, 0.8, 4.4), 1, 4);
      // 使者走在前面，后面跟着一道金光：走过的地方成了路
      const P = curve([-60, 240], [90, 214], [230, 262], [372, 208]), t = ramp(s, 0.2, 6.2) * 0.96, u = Math.max(0.02, t - 0.42); fade(0.9, () => { const pts = [], lo = []; for (let q = 0; q <= t; q += 0.04) { const [x, y] = P(q), w = lerp(12, 6, q); pts.push([x, y - w]); lo.push([x, y + w]); } if (pts.length > 1) { path([...pts, ...[...lo].reverse()]); g.closePath(); fill('#5b5058'); path(pts); ink(GOLD, 0.7, 1.1); path(lo); ink(GOLD, 0.8, 1.2); } });
      walk(P, t, JOHN, 6.4, now); const [x, y] = P(u); gold(x, y - 5, now, 8);
    },
    voice({ s, now }) {
      sky(0.9); wild(136, '#1b2546'); const k = ramp(s, 1, 5.6), P = (t) => [lerp(-30, 336, t) + Math.sin(t * 16) * 26 * (1 - k) * (1 - t * 0.5), lerp(268, 142, Math.pow(t, 0.8)) + Math.sin(t * 22 + 1) * 16 * (1 - k) * (1 - t * 0.6)];
      haze(336, 140, 130 * k + 1, 60 * k + 1, k); const U = [], D = []; for (let t = 0; t <= 1.001; t += 0.0125) { const [x, y] = P(t), w = lerp(17, 2.4, Math.pow(t, 0.7)); U.push([x - w * 0.4, y - w]); D.push([x + w * 0.4, y + w]); } path([...U, ...[...D].reverse()]); g.closePath(); fill(`rgb(${lerp(66, 128, k)},${lerp(60, 106, k)},${lerp(78, 74, k)})`); path(U); ink(GOLD, 0.6 + 0.4 * k, 1.4); path(D); ink(GOLD, 0.6 + 0.4 * k, 1.4);
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 90], t = 0.06 + (n / 16) * 0.8, [x, y] = P(t), e = n % 2 ? 1 : -1, w = lerp(17, 3, t); stone(x + lerp((a - 0.5) * w, e * 9, k), y + lerp(3, e * (w + 9 + b * 6), k), lerp(1, 0.34, t), n); }
      // 只有声音，看不见是谁：从荒野中间一波一波出去
      for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ell(120, 168, 12 + q * 190, 7 + q * 92); ink(JOHN, 0.85 * (1 - q), 1.5); }
    },
    garb({ s, now }) {
      day(0.4); wild(182); stones(196, 80, 60, 14, 0.8); const k = (n) => ramp(s, 0.3 + n * 1.2, 1.5 + n * 1.2);
      // 搭在枯枝上的骆驼毛长衣，腰上一条皮带
      seg(70, 236, 82, 70, STONE, 1, 5); seg(82, 78, 176, 70, STONE, 1, 4); seg(82, 96, 58, 74, STONE, 1, 3); seg(160, 71, 178, 56, STONE, 1, 2.4);
      fade(k(0), () => { const S = () => { shape([[90, 78], [128, 70, 168, 74], [176, 130, 172, 204], [130, 212, 88, 204], [84, 130, 90, 78]]); g.closePath(); }; S(); fill('#6e573c'); ink('232,204,156', 1, 1.8); g.save(); S(); g.clip(); for (let n = 0; n < 190; n++) { const [a, b, c] = RND[(n * 3) % 320], x = 86 + a * 90, y = 76 + ((b * 7 + n * 0.13) % 1) * 134; seg(x, y, x + (c - 0.5) * 5, y + 7 + c * 5, n % 3 ? '232,204,156' : '60,44,32', 0.65, 1); } g.restore(); for (let n = 0; n < 17; n++) seg(90 + n * 5, 205 + Math.sin((n / 16) * Math.PI) * 4, 89 + n * 5.1, 214 + Math.sin((n / 16) * Math.PI) * 4 + (n % 2) * 3, '232,204,156', 0.9, 1.1); shape([[116, 73], [128, 88, 142, 72]]); ink('30,22,22', 1, 2.6); });
      fade(k(1), () => { shape([[85, 140], [130, 150, 176, 140], [176, 150], [130, 160, 85, 150]]); g.closePath(); fill('#3c241a'); ink('214,140,90', 1, 1.4); path([[134, 154], [140, 178], [147, 176], [142, 153]]); g.closePath(); fill('#3c241a'); ink('214,140,90', 1, 1.2); ell(137, 151, 4, 6); ink(GOLD, 1, 1.6); });
      // 蝗虫
      fade(k(2), () => { for (const [x, y, z, d] of [[236, 206, 1.25, 1], [286, 222, 1.05, -1], [250, 236, 1, 1]]) at(x, y - Math.max(0, Math.sin(now * 1.3 + x) - 0.92) * 60, 0, () => { g.scale(z * d, z); const c = '196,206,130'; path([[-6, 0], [-14, -15], [-22, 1]]); ink(c, 1, 2.2); seg(-22, 1, -26, 1, c, 1, 1.4); for (const e of [2, 9]) path([[e, 1], [e + 4, 7], [e + 7, 7]]), ink(c, 1, 1.2); shape([[-22, -5], [-6, -11, 12, -9], [20, -8, 21, -1], [12, 4, -4, 2], [-14, 1, -22, -5]]); g.closePath(); fill('#5c6438'); ink(c, 1, 1.4); shape([[8, -8], [-10, -12, -26, -5], [-8, -3, 8, -8]]); g.closePath(); fill('#7a7a4a'); ink(c, 1, 1); for (let n = 0; n < 4; n++) seg(-2 - n * 4, -1, -1 - n * 4, 2, c, 0.8, 1); seg(20, -6, 32, -14, c, 1, 1); seg(20, -5, 33, -9, c, 1, 1); ell(17, -4.6, 1.5, 1.5); fill('#0a1022'); }); });
      // 石缝里的野蜂窝
      fade(k(3), () => { haze(316, 142, 70, 56, 0.8); shape([[262, 186], [266, 116, 300, 100], [340, 92, 372, 118], [388, 150, 384, 186]]); g.closePath(); fill('#333a56'); ink(STONE, 0.95, 1.5); shape([[288, 172], [286, 128, 318, 118], [350, 122, 348, 172]]); g.closePath(); fill('#0c1020'); ink(STONE, 0.9, 1.2); shape([[296, 122], [318, 116, 342, 124], [340, 152, 318, 162], [300, 152, 296, 122]]); g.closePath(); fill('#c08a34'); ink('255,226,158', 1, 1.4); for (let m = 0; m < 5; m++) for (let n = 0; n < 5; n++) { const x = 302 + n * 8 + (m % 2) * 4, y = 126 + m * 7; if (Math.abs(x - 318) > 19 - m * 2.4) continue; path(Array.from({ length: 6 }, (_, q) => [x + Math.cos(q * 1.047 + 0.52) * 3.6, y + Math.sin(q * 1.047 + 0.52) * 3.6])); g.closePath(); fill('#7a4a1c'); ink('255,226,158', 0.9, 0.8); } const q = (now * 0.35) % 1; ell(318, 164 + q * 10, 1.6, 2.8); fill(`rgba(255,206,110,${1 - q})`); for (let n = 0; n < 6; n++) { const t = now * (1.1 + n * 0.12) + n * 2; ell(318 + Math.cos(t) * (36 + n * 4), 138 + Math.sin(t * 1.7) * 22, 2, 1.4); fill(`rgb(${GOLD})`); } });
      one(206, 168, JOHN, 7, 1, now); rings(206, 168, 0.7, JOHN, 3, 13, now);
    },
    turn({ s, now }) {
      day(0.3); far(150, 0.8); ground(156, '#1c2643'); { const q = g.createLinearGradient(-40, 0, 170, 0); q.addColorStop(0, 'rgba(4,6,14,0.96)'); q.addColorStop(1, 'rgba(4,6,14,0)'); g.fillStyle = q; g.fillRect(L, -400, 600, 1100); } // 左边越走越黑
      const P = (t) => { if (t < 0.42) { const q = t / 0.42; return [lerp(330, 96, q), 184 + Math.sin(q * 4) * 3]; } if (t < 0.58) { const q = ((t - 0.42) / 0.16) * Math.PI; return [96 - Math.sin(q) * 32, 211 - Math.cos(q) * 27]; } const q = (t - 0.58) / 0.42; return [lerp(96, 330, q), 238 + Math.sin(q * 4) * 3]; };
      { const pts = []; for (let t = 0; t <= 1.001; t += 0.02) pts.push(P(t)); pts.unshift([R, 184]); pts.push([R, 238]); path(pts); ink('74,68,86', 0.45, 22); path(pts); ink('74,68,86', 0.5, 12); for (let n = 0; n < 60; n++) { const [a, b] = P(n / 60), [q, z] = RND[n + 40]; ell(a + (q - 0.5) * 6, b + (z - 0.5) * 17, 2.6, 1.3); fill('rgba(12,14,28,0.5)'); } }
      const x = 352, y = 206; g.save(); g.beginPath(); g.rect(332, 156, R, 400); g.restore(); one(x, y, JOHN, 8, 1, now); rings(x, y, 0.8, JOHN, 3, 14, now); say(x, y, Math.PI, now, JOHN, 1, 34, 14, 0.6);
      const T = ramp(s, 0, 7.4) * 0.6; for (let n = 0; n < 15; n++) { const t = cl(0.02 + n * 0.026 + T, 0, 0.985 - (14 - n) * 0.02), [a, b] = P(t), back = t > 0.5; if (n % 2) prints(P, t, back ? GOLD : PALE, 0.8, 0.02, Math.max(0, t - 0.12)); one(a, b - 4, LAMP, 4.4, back ? 1 : 0.7, now); if (back) ring(a, b - 4, 8.5, GOLD, 0.85, 1.1); }
    },
    streams({ s, now }) {
      day(0.5); far(112, 0.9); ground(118, '#1f2945'); jerusalem(96, 148, 0.4, now); village(300, 134, 0.34, 0.9, now, 1); village(372, 158, 0.36, 0.9, now, 4); tufts(150, 110, now, 40);
      const C = curve([246, 118], [170, 160], [330, 200], [180, 330]), A = [], B = []; for (let t = 0; t <= 1.001; t += 0.04) { const [x, y] = C(t), w = lerp(4, 52, t * t); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#1f4474'); path(A); ink(LAMP, 0.9, 1.3); path(B); ink(LAMP, 0.9, 1.3); for (let n = 1; n < 22; n++) { const t = n / 22, [x, y] = C(t), w = lerp(4, 52, t * t) * 0.7, q = Math.sin(now * 0.9 + n * 2) * 0.2; seg(x - w * (0.5 + q), y, x + w * (0.4 - q), y, LAMP, 0.4, 0.8); }
      const W = [curve([96, 150], [60, 200], [130, 214], [214, 226]), curve([-160, 210], [0, 230], [110, 262], [196, 254]), curve([372, 162], [396, 200], [340, 222], [276, 222]), curve([300, 138], [330, 160], [300, 176], [268, 190]), curve([560, 220], [450, 236], [360, 262], [278, 252])]; W.forEach((P) => { path(Array.from({ length: 21 }, (_, n) => P(n / 20))); ink('110,100,110', 0.6, 4); });
      for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 20], P = W[n % 5], t = cl(ramp(s, 0, 6.6) * 1.1 - Math.floor(n / 5) * 0.045 + 0.24), [x, y] = P(t); one(x + (a - 0.5) * 12, y - 4 + (b - 0.5) * 9, LAMP, 2.9 + c * 0.8, 1, now); }
      one(236, 204, JOHN, 7.4, 1, now); rings(236, 204, 0.8, JOHN, 3, 13, now); wet(236, 206, now, 1, JOHN);
    },
    dip({ s, now }) {
      day(0.5); far(86, 0.8); g.fillStyle = '#1a2542'; g.fillRect(L, 86, R - L, 30); for (let n = 0; n < 20; n++) reeds(L + n * 64 + RND[n][0] * 30, 114, 0.8, now); const S = 116; deep(S, now); const bed = [[L, 262], [60, 256], [200, 264], [330, 256], [R, 262]]; path(bed); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#262a40'); path(bed); ink(STONE, 0.7, 1.2); for (let n = 0; n < 14; n++) stone(-20 + n * 32, 262, 0.7, n);
      one(200, 104, JOHN, 8.4, 1, now); rings(200, 104, 0.7, JOHN, 3, 14, now);
      // 一个一个浸下去再起来：身上黑的那点东西脱下来，顺着水流走了
      [70, 118, 282, 330, -40, 440, 520, -130].forEach((x, n) => { const t = cl((s - 0.2 - (n % 4) * 0.7) / 3.6), d = Math.sin(t * Math.PI), y = lerp(104, 178, d), wash = cl((t - 0.42) * 2.4); if (y > S) for (let m = 0; m < 5; m++) { const q = (now * 0.6 + m / 5) % 1; ring(x + Math.sin(m * 3 + now) * 5, lerp(y - 8, S + 2, q), 1.8, LAMP, 0.9 * (1 - q), 0.9); } one(x, y, LAMP, 6.2, lerp(0.62, 1, wash), now); if (wash > 0.7) ring(x, y, 11, GOLD, (wash - 0.7) * 3, 1.3); for (let m = 0; m < 6; m++) { const [a, b, c] = RND[n * 6 + m], fx = x + (a - 0.5) * 9 + wash * (46 + c * 50) + (t >= 1 ? Math.sin(now * 0.6 + m) * 5 : 0), fy = y * (1 - wash) + wash * (176 + b * 44) + (b - 0.5) * 9 * (1 - wash); ell(fx, fy, 3.2 + c * 2, 2.4 + c); fill(`rgba(18,12,20,${0.95 - wash * 0.35})`); ink('150,110,120', 0.6, 0.7); } if (Math.abs(y - S) < 12) { ell(x, S, 16, 3); ink(LAMP, 0.9, 1.2); } });
      for (let n = 0; n < 7; n++) { const y = 140 + n * 16, x = ((now * 40 + n * 97) % 620) - 110; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 4, x + 50, y); ink(LAMP, 0.35, 1); }
    },
    strap({ s, now }) {
      day(0.35); far(178, 0.7); ground(184, '#1e2743'); const k = ramp(s, 0.3, 4.4), gx = 262, gy = lerp(100, 66, k); haze(gx, gy, 170 * k + 20, 120 * k + 20, 1);
      // 那一位的凉鞋：皮底、脚跟一圈皮、脚背上一条皮带打着结
      at(262, 232, 0, () => { g.scale(1.12, 1.12); shape([[-62, -3], [-66, 9, -48, 10], [40, 10], [62, 9, 58, -4], [30, -10, -6, -5], [-40, -9, -62, -3]]); g.closePath(); fill('#5e3f28'); ink('244,206,150', 1, 1.8); seg(-58, 5, 56, 5, '244,206,150', 0.6, 1); shape([[34, -7], [30, -34, 44, -40], [60, -36, 57, -6]]); ink('244,206,150', 1, 5); shape([[34, -7], [30, -34, 44, -40], [60, -36, 57, -6]]); ink('110,72,44', 1, 2.6); for (const [a, b, c, d, e] of [[-44, -5, -34, -30, -14], [-20, -5, -6, -40, 14]]) { shape([[a, b], [c, d, e, -6]]); ink('244,206,150', 1, 5.4); shape([[a, b], [c, d, e, -6]]); ink('110,72,44', 1, 3); } shape([[-8, -22], [14, -42, 40, -38]]); ink('244,206,150', 1, 2.4); const w = Math.sin(now) * 2; shape([[-8, -22], [-26, -36 + w, -22, -22], [-14, -16, -8, -22]]); ink('255,232,190', 1, 2); shape([[-8, -22], [-2, -40 - w, 6, -30], [4, -22, -8, -22]]); ink('255,232,190', 1, 2); shape([[-8, -22], [-20, -14, -30, -12 + w]]); ink('255,232,190', 1, 2); ell(-8, -22, 3, 3); fill('#ffe8be'); });
      gold(gx, gy, now, 11, 4); // 约翰走到跟前就低下去，低到地上，还是没有伸手
      const t = ramp(s, 1.2, 5.4), x = lerp(20, 146, t), y = lerp(196, 244, ramp(s, 3, 5.6)); prints((q) => [lerp(-30, 146, q), 254], ramp(s, 1.2, 5.4), JOHN, 1, 0.08); one(x, y, JOHN, lerp(8, 6, t), lerp(1, 0.75, t), now); ell(x, 254, 20, 4); ink(JOHN, 0.7 * t, 1.1);
    },
    two({ s, now }) {
      sky(0.8); far(170, 0.7); ground(176, '#1a2340'); const a = ramp(s, 0, 1.6), k = ramp(s, 2.2, 5.6);
      // 左边：约翰拿陶罐浇水；右边：看不见手，只有从上头来的气息
      at(112, 84, lerp(0.1, 1.9, a), () => jar(0, 30, 64, 1)); one(74, 92, JOHN, 7.4, 1, now); if (a > 0.6) { for (let n = 0; n < 5; n++) { path([[140 + n * 1.6, 98], [150 + n * 2, 118], [149 + n * 3 + Math.sin(now * 6 + n) * 1.4, 186]]); ink(n % 2 ? LAMP : '120,170,226', 0.9, 1.8); } for (let n = 0; n < 12; n++) { const q = (now * 1.1 + n / 12) % 1; ell(152 + (n - 6) * 5 * q, 184 - Math.sin(q * Math.PI) * 15, 1.6, 2); fill(`rgba(${LAMP},${1 - q})`); } }
      ell(120, 214, 86, 24); fill('#1f4474'); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(152, 208, 10 + q * 40, 3 + q * 11); ink(LAMP, 0.7 * (1 - q), 1); } for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; one(120 + Math.cos(t) * 60, 216 + Math.sin(t) * 13, LAMP, 4.4, 0.95, now); }
      for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.2, x = 304 + Math.cos(t) * 56, y = 212 + Math.sin(t) * 16; one(x, y, k > 0.6 ? '255,240,206' : LAMP, 4.4 + k * 1.2, 1, now); if (k > 0.5) ring(x, y, 10, HOLY, k * 0.8, 1.1); }
      haze(304, 200, 110 * k + 1, 70 * k + 1, k, HOLY); for (let n = 0; n < 9; n++) { const pts = []; for (let q = 0; q <= k + 0.001; q += 0.03) pts.push([304 + (n - 4) * lerp(5, 15, q) + Math.sin(q * 5 + n * 0.5 + now * 0.7) * 11, lerp(-30, 200, q)]); if (pts.length > 1) { path(pts); ink(n % 3 ? HOLY : GOLD, 0.55 * k, 1.3); } }
      dove(304, lerp(-30, 92, k), 0.62, now, k);
    },
    south({ s, now }) {
      day(0.55); far(84, 0.9); ground(90, '#1f2945'); tufts(120, 140, now, 60); village(82, 122, 0.52, 0.9, now, 2); const P = curve([92, 128], [240, 120], [60, 200], [300, 226]), t = ramp(s, 0, 6.4) * 0.95 + 0.03; road(P, 6, 22); for (const [x, y, k] of [[210, 112, 0.22], [330, 118, 0.26], [40, 196, 0.3]]) village(x, y, k, 0.6, now, 5); olive(246, 188, 0.8, now); olive(30, 240, 1.1, now); olive(180, 246, 0.9, now);
      g.fillStyle = '#1f4474'; shape([[348, 90], [330, 140, 366, 180], [392, 220, 352, 300], [470, 300], [440, 200, 400, 150], [380, 110, 362, 90]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 8; n++) reeds(342 + (n % 3) * 7 + n * 2, 150 + n * 14, 0.6, now); for (let n = 0; n < 7; n++) folk(326 + (n % 4) * 9, 208 + n * 4, 1, 3.2); one(362, 214, JOHN, 6.6, 1, now);
      const [x, y] = walk(P, t, GOLD, lerp(5, 8.4, t), now, { gap: 0.03 }); rings(x, y, 0.8, GOLD, 3, 13, now);
    },
    jordan({ s, now, p, B }) { g.save(); push(g, p.near, 1.6, 200, 188);
      const T = p.torn; day(0.3 + T * 0.2); jordanBank(now, 170, 262); beach(262); for (const x of [-120, -40, 24, 380, 440, 540]) reeds(x, 272, 1.2, now);
      if (T > 0.02) { // 天像一块布，从中间撕开一道口子，里面是金的
        const D = 122 * T, lf = [], rt = [], half = (q) => 150 * T * Math.pow(1 - q, 0.95); for (let n = 0; n <= 15; n++) { const q = n / 15, [a, b] = RND[n + 200], y = lerp(-150, D, q), m = 200 + Math.sin(q * 7) * 9 * q, w = half(q); lf.push([m - w - (n % 2 ? 9 : -6) * (0.5 + a) * (1 - q * 0.6), y]); rt.push([m + w + (n % 2 ? -5 : 10) * (0.5 + b) * (1 - q * 0.6), y + 4]); }
        haze(200, 10, 250 * T, 200 * T, 1); path([...lf, ...[...rt].reverse()]); g.closePath(); { const q = g.createLinearGradient(0, -100, 0, 122); q.addColorStop(0, '#ffeec2'); q.addColorStop(0.7, 'rgba(240,190,104,0.85)'); q.addColorStop(1, 'rgba(226,171,82,0.35)'); fill(q); for (let n = 0; n < 15; n++) { const u = n / 14 - 0.5, w = 0.5 + 0.5 * Math.sin(now * 0.9 + n * 2.3); seg(200 + u * 250 * T, -150, 200 + u * 30, D * 0.86, '255,252,238', 0.25 + 0.4 * w, 1.6); } }
        for (const [E, e] of [[lf, -1], [rt, 1]]) { path([...E, ...[...E].reverse().map(([x, y], n) => [x + e * (6 + (n % 3) * 5) * T, y - 5])]); g.closePath(); fill('#32446f'); ink(LAMP, 0.8 * T, 1); path(E); ink('255,250,230', T, 2.2); for (let n = 2; n < 14; n += 3) { const [x, y] = E[n]; path([[x + e * 14, y - 4], [x + e * 34, y + 5], [x + e * 46, y - 3], [x + e * 66, y + 8]]); ink(LAMP, 0.45 * T, 1); } } // 裂口两边翻起来，裂纹往外走
        for (let n = 0; n < 7; n++) { const x = 170 + n * 10; seg(200, D - 4, x, 178, GOLD, 0.35 * T, 1.2); }
      }
      for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 14], x = n % 2 ? 6 + a * 86 : 312 + a * 86, y = 188 + b * 60; wet(x, y, now, 0.8); folk(x, y, 1, 3.4); }
      const x = 200, d = p.down, y = lerp(206, 236, d); one(154, 200, JOHN, 7.4, 1, now); wet(154, 202, now, 1, JOHN); if (B.p.down) { const w = ramp(s, 1.6, 4); const X0 = lerp(300, x, ramp(s, 0, 2)), Y0 = lerp(188, y, w); one(X0, Y0, GOLD, 9, lerp(1, 0.55, w), now); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(X0, lerp(200, 214, w), 12 + q * 46, 4 + q * 14); ink(GOLD, (1 - q) * 0.9, 1.3); } if (w > 0.3) for (let n = 0; n < 6; n++) { const q = (now * 0.7 + n / 6) % 1; ring(X0 - 9 + n * 4, Y0 - 6 - q * 22, 2, LAMP, 1 - q, 1); } } else { gold(x, y, now, 9.4, 3); wet(x, y + 2, now, 1.4, GOLD); for (let n = 0; n < 8; n++) { const q = (now * 0.9 + n / 8) % 1; ell(x - 14 + n * 4, y + 6 + q * 14, 1.4, 2.4); fill(`rgba(${LAMP},${1 - q})`); } dove(x, lerp(62, 158, B.p.call ? 1 : ramp(s, 2, 5.6)), 0.86, now, T); }
      if (p.call > 0.02) for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; g.beginPath(); g.arc(200, 40, 24 + q * 172, Math.PI * 0.16, Math.PI * 0.84); ink('255,244,210', p.call * Math.sin(Math.PI * q), 2); } g.restore();
    },
    driven({ s, now }) {
      sky(0.95); const m = ramp(s, 0, 5.8), w = m * 120; g.save(); g.translate(-w, 0); wild(172); g.restore(); { const x0 = 40 - m * 330; shape([[x0 - 560, 172], [x0 + 40, 172], [x0 + 20, 220, x0 + 70, 300], [x0 - 560, 300]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 6; n++) reeds(x0 + 44 + n * 6, 190 + n * 18, 1, now); } for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 60]; stone(L + ((a * 1500 - w * 2.4 + 3000) % 1240), 186 + b * 76, 0.5 + b * 0.7 + c * 0.3, n); }
      const x = lerp(120, 258, m), y = 208 + Math.sin(s * 3) * 2; for (let n = 0; n < 17; n++) { const t = (now * 1.1 + n * 0.37) % 1, y0 = 120 + (n * 41) % 118, x1 = lerp(-60, 380, t); shape([[x1 - 74, y0 + 5], [x1 - 34, y0 - 9, x1, y0]]); ink(n % 3 ? PALE : HOLY, 0.75 * Math.sin(Math.PI * t), 1.3); }
      prints((q) => [lerp(-80, x, q), 220], 1, GOLD, 1.1, 0.06); at(x - 86, 158, 0.5, () => dove(0, 0, 0.9, now * 1.6)); gold(x, y, now, 9); for (let n = 0; n < 5; n++) seg(x - 16 - n * 3, y - 9 + n * 4, x - 38 - n * 5, y - 9 + n * 4, GOLD, 0.8 - n * 0.1, 1.5);
    },
    forty({ s, now }) {
      sky(1); wild(176); stones(190, 84, 5, 24); const N = 40, d = cl(s / 7.2) * N; // 四十个夜里的月亮，圆了又缺，缺了又圆
      for (let n = 0; n < N; n++) { if (n > d) break; const r = 7.2, x = 29 + (n % 20) * 18, y = 34 + Math.floor(n / 20) * 26, ph = ((n + 4) / 29.5) % 1, now1 = n + 1 > d && s < 7.2; ell(x, y, r, r); fill('#121a32'); ink(PALE, 0.7, 0.8); const w = Math.cos(ph * TAU) * r, right = ph < 0.5; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !right); g.ellipse(x, y, Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, right ? w > 0 : w > 0 ? false : true); if (Math.abs(w) > 0.05) fill(now1 ? '#ffe7ae' : '#d8c48e'); }
      const a = lerp(-0.4, 3.5, ramp(s, 0, 7.6)), x = 200, y = 218; prints((q) => [x + Math.cos(q * TAU) * 34, y + 8 + Math.sin(q * TAU) * 10], 1, GOLD, 0.8, 0.07); shade(x + Math.cos(a) * 104, y - 8 + Math.sin(a) * 30, 1.05, now); say(x + Math.cos(a) * 92, y - 8 + Math.sin(a) * 26, a + Math.PI, now, FOE, 1, 40, 14, 0.5); gold(x, y - 4, now, 8.6, 3);
    },
    beasts({ s, now }) {
      sky(1); wild(168); stones(184, 90, 70, 18); const k = ramp(s, 0.2, 3), q = ramp(s, 2, 5.4), x = 206, y = 216; lion(lerp(-60, 76, k), 246, 0.82, now); at(lerp(450, 326, k), 238, 0, () => { g.scale(-1, 1); deer(0, 0, 0.86, now * 0.3, 0.3 + 0.3 * Math.sin(now * 0.7)); }); lizard(246, 252, 0.5, now); bird(300, 158, 1.1, 0.6); for (const [a, b] of [[-190, 236], [560, 240]]) deer(a, b, 0.8, now * 0.3);
      for (const [a, b, n] of [[148, 118, 0], [264, 112, 1], [206, 76, 2]]) angel(a, lerp(-60, b, ramp(s, 1.6 + n * 0.5, 4.4 + n * 0.5)), now, 1, 0.62); fade(q, () => { loaf(184, 246, 9); loaf(170, 249, 8); jar(228, 254, 24, 1); }); haze(x, y, 110, 70, 0.7 * q); gold(x, y, now, 9, 3);
    },
    cell({ s, now }) {
      sky(0.7); g.fillStyle = '#1b2240'; g.fillRect(L, 30, R - L, 400); for (let y = 30, m = 0; y < 214; y += 19, m++) for (let x = L + (m % 2) * 25; x < R; x += 50) box(x, y, 50, 19, m % 3 ? '#1e2747' : '#222c50', STONE, 0.28, 0.8); box(L, 20, R - L, 11, '#333c5a', STONE, 0.9, 1.1); g.fillStyle = '#22273f'; g.fillRect(L, 214, R - L, 300); seg(L, 214, R, 214, STONE, 0.9, 1.3);
      box(236, 104, 84, 110, '#05070f', STONE, 1, 2.2); box(226, 94, 104, 11, '#46506e', STONE, 1, 1.2); box(152, 106, 34, 28, '#0c1226', STONE, 0.9, 1.4); lamp(166, 128, now, 1, 1); // 墙洞里的油灯
      const t = ramp(s, 0, 4), x = lerp(-30, 278, t), y = 196; one(x, y, JOHN, 7.6, 1, now); if (t < 0.99) for (const e of [-1, 1]) { const q = lerp(x, x + e * 40, 1); one(q, y + 6, FOE, 6.4, 1, now); chain(x, y + 4, q, y + 8, 7, 6, 0.62); seg(q + 9, y + 22, q + 9, y - 44, WOOD, 1, 2.4); path([[q + 5, y - 42], [q + 9, y - 58], [q + 13, y - 42]]); g.closePath(); fill('#8b98b8'); ink('236,242,255', 1, 1); } else for (const e of [-1, 1]) one(278 + e * 62, y + 8, FOE, 6.4, 1, now);
      const d = ramp(s, 4.2, 5.8); if (d > 0) { const w = 84 * d; g.save(); g.beginPath(); g.rect(236, 104, w, 110); g.clip(); for (let n = 0; n < 5; n++) box(236 + n * 16.8, 104, 16.8, 110, n % 2 ? '#4a3626' : '#553f2b', WOOD, 0.9, 1.1); for (const [x, y, h] of [[262, 118, 22], [290, 140, 16], [252, 186, 14]]) seg(x, y, x + 2, y + h, '30,20,16', 0.8, 1); box(262, 128, 32, 18, '#05070f', WOOD, 1, 1.4); light(278, 137, 4.4, JOHN, 1); g.restore(); if (d > 0.95) box(222, 164, 112, 11, '#6a4e34', WOOD, 1, 1.6); } // 木板门关上，横木闩住，只剩小窗里一点光
    },
    near({ s, now }) {
      day(0.6); far(142, 0.9); ground(148, '#1f2945'); tufts(160, 110, now, 60); village(48, 168, 0.34, 0.8, now, 3); village(352, 164, 0.32, 0.8, now, 6); const k = ramp(s, 0.4, 6); gate(216, lerp(150, 204, k), lerp(0.16, 1.02, k), lerp(0.3, 1, k), now); // 那扇门从远处一步步近了
      const gx = 88, gy = 220; gold(gx, gy, now, 9); say(gx, gy, 0.1, now, GOLD, 1, 60, 16, 0.6); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 30], x = n < 13 ? 130 + n * 20 : n % 2 ? 420 + a * 380 : -20 - a * 380, y = 232 + b * 24; one(x, y, LAMP, 3.8, 1, now); if (k > 0.5 && n < 13) { const t = Math.atan2(150 - y, 216 - x); seg(x + Math.cos(t) * 6, y + Math.sin(t) * 6, x + Math.cos(t) * 13, y + Math.sin(t) * 13, GOLD, (k - 0.5) * 2, 1.4); } }
    },
    cast({ s, now }) {
      day(0.6); far(98, 0.9); stream(104, 214, now); beach(214); for (let n = 0; n < 11; n++) stone(-160 + n * 72, 222 + (n % 3) * 10, 0.8, n + 20); boat(344, 132, 0.42, 0, { sail: 0 });
      const t = cl((s - 0.8) / 2.6), fly = Math.sin(t * Math.PI), land = ramp(s, 3.4, 6), x = lerp(150, 262, ramp(s, 0.8, 3.2)), y = lerp(150, 164, t) - fly * 72, r = lerp(8, 58, ramp(s, 0.8, 2.7)); if (land < 0.05) { castNet(x, y, r, lerp(0.9, 0.42, t), (1 - t) * 0.5); shape([[140, 168], [lerp(150, 200, t), y - 10, x, y]]); ink(NET, 0.9, 1.1); } else { for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; ell(262, 166, 58 + q * 34, 22 + q * 13); ink(LAMP, 0.85 * (1 - q), 1.3); } castNet(262, 166 + land * 5, 58, 0.38, 0, 1 - land * 0.35); shape([[140, 168], [200, 172, 262, 166 + land * 5]]); ink(NET, 0.9, 1.2); if (land < 0.5) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; ell(262 + Math.cos(a) * 58, 166 + Math.sin(a) * 22 - Math.sin(land * TAU) * 14, 1.6, 2.6); fill(`rgba(${LAMP},0.95)`); } }
      one(132, 164, JOHN, 7.6, 1, now); wet(132, 168, now, 1.1, JOHN); one(96, 176, LAMP, 6.4, 1, now); wet(96, 180, now, 1.1); const [a, b] = walk((q) => [lerp(-60, 60, q), 236], ramp(s, 0, 6.6), GOLD, 8.6, now, { gap: 0.08 }); rings(a, b, 0.8, GOLD, 3, 14, now);
    },
    fishers({ s, now }) {
      day(0.55); far(56, 0.8); const S = 66; deep(S, now); const k = ramp(s, 1.4, 6), W = 128, P = (u, v) => [200 + u * W * Math.sqrt(Math.max(0, 1 - v * v * 0.8)) + Math.sin(now * 0.8 + v * 3) * 2, S + 8 + v * 158 * (1 - 0.12 * u * u)];
      for (let i = -9; i <= 9; i++) for (const d of [-1, 1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.08) { const u = i / 9 + d * v * 0.6; if (Math.abs(u) <= 1.001) pts.push(P(u, v)); } if (pts.length > 1) { path(pts); ink(k > 0.5 ? GOLD : NET, 0.5, 1); } } for (const u of [-1, 1]) { path(Array.from({ length: 21 }, (_, n) => P(u, n / 20))); ink(k > 0.5 ? GOLD : NET, 1, 1.7); } path(Array.from({ length: 21 }, (_, n) => P(-1 + n / 10, 1))); ink(k > 0.5 ? GOLD : NET, 1, 1.7);
      // 网里的鱼一条一条变成一点一点的人
      for (let n = 0; n < 24; n++) { const [u, v] = DISC[n], q = ramp(s, 1 + (n % 8) * 0.4 + RND[n][1], 2.4 + (n % 8) * 0.4 + RND[n][1]), x = 200 + u * 88, y = 146 + v * 58 + Math.sin(now * 1.2 + n) * 2; if (q < 0.95) fade(1 - q, () => slim(x, y, 0.95, now + n, n % 3 ? LAMP : GOLD)); if (q > 0.05) { one(x, y, LAMP, 4.6, q, now); ring(x, y, 9.5, GOLD, 0.85 * q, 1.1); } }
      for (let n = 0; n < 12; n++) slim(L + ((n * 113 + now * 14) % 1240), 110 + (n * 37) % 120, 0.6, now + n); gold(200, 42, now, 9); say(200, 42, Math.PI / 2, now, GOLD, 1, 130, 16, 0.6); one(88, 56, JOHN, 7, 1, now); one(312, 56, LAMP, 6, 1, now);
    },
    drop({ s, now }) {
      day(0.6); far(108, 0.9); stream(114, 190, now); beach(190); castNet(lerp(118, 106, ramp(s, 0, 1.4)), 204, 52, 0.3); pile(150, 224, 30); for (let n = 0; n < 5; n++) slim(80 + n * 17, 214 + (n % 2) * 7, 0.6, n * 1.3 + now * 2); // 网就这样丢在水边
      const P = curve([96, 236], [180, 262], [270, 236], [432, 188]), t = ramp(s, 0, 6.6); road((q) => { const [x, y] = P(q); return [x, y + 5]; }, 16, 9, 0.5); const [x, y] = walk(P, 0.3 + t * 0.52, GOLD, 8.6, now, { gap: 0.04 }); rings(x, y, 0.8, GOLD, 3, 14, now); const u = ramp(s, 1, 5.4); walk((q) => { const [a, b] = P(q); return [a, b - 3]; }, 0.05 + u * 0.65, JOHN, 7.2, now, { t0: 0.04 }); walk((q) => { const [a, b] = P(q); return [a, b + 6]; }, 0.02 + u * 0.56, LAMP, 6.2, now, { t0: 0.02 }); for (let n = 0; n < 3; n++) { const [a, b] = P(0.05 + u * 0.56); seg(a - 14 - n * 6, b - 8 + n * 5, a - 30 - n * 6, b - 6 + n * 5, LAMP, 0.7 * (1 - Math.abs(u - 0.5) * 2), 1.4); }
    },
    mend({ s, now, p, B }) {
      day(0.6); far(96, 0.9); stream(102, 228, now); beach(228); const bx = 250, by = 194; boat(bx, by, 1.5, Math.sin(now * 0.8) * 0.01, { sail: 0, people: () => { one(-22, -24, WOOD, 5.4, 1, now); for (const a of [38, 52]) one(a, -22, LAMP, 3.4, 0.85, now); if (!B.p.go) { one(-2, -24, LAMP, 4.6, 1, now); one(20, -23, JOHN, 4.4, 1, now); } } });
      // 渔网挂在桅杆上补：破洞一个个合上
      const N = (u, v) => [lerp(188, 330, u) + Math.sin(v * 3 + now * 0.7) * 2, 98 + Math.sin(u * Math.PI) * 12 * (1 - v) + v * 58 + Math.sin(u * 9) * 3 * v], hole = [[0.24, 0.45, 0], [0.55, 0.62, 1], [0.8, 0.36, 2]], open = (n) => (B.p.go ? (n === 2 ? 1 : 0) : 1 - ramp(s, 0.8 + n * 1.9, 2.4 + n * 1.9)); g.save(); g.beginPath(); g.rect(L, -400, R - L, 1200); for (const [u, v, n] of hole) { const [x, y] = N(u, v); g.ellipse(x, y, 13 * open(n) + 0.01, 10 * open(n) + 0.01, 0, 0, TAU, true); } g.clip('evenodd'); for (let i = -6; i <= 18; i++) for (const d of [-1, 1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) { const u = i / 14 + d * v * 0.42; if (u >= -0.001 && u <= 1.001) pts.push(N(u, v)); } if (pts.length > 1) { path(pts); ink(NET, 0.85, 1.1); } } g.restore(); for (const v of [0, 1]) { path(Array.from({ length: 21 }, (_, n) => N(n / 20, v))); ink(NET, 1, 1.7); } for (const [u, v, n] of hole) if (open(n) > 0.05) { const [x, y] = N(u, v), r = open(n); for (let m = 0; m < 9; m++) { const a = m * 0.7; seg(x + Math.cos(a) * 13 * r, y + Math.sin(a) * 10 * r, x + Math.cos(a) * (17 + (m % 2) * 4) * r, y + Math.sin(a) * (14 + (m % 3) * 3) * r + 3, NET, 1, 1.3); } }
      if (!B.p.go) { const n = Math.min(2, Math.floor(Math.max(0, s - 0.6) / 1.9)), [u, v] = hole[n], [x, y] = N(u, v), t = now * 4; at(x + Math.cos(t) * 8, y + Math.sin(t) * 6, t, () => { seg(-9, 0, 9, 0, '255,232,190', 1, 2.4); }); shape([[x + Math.cos(t) * 8, y + Math.sin(t) * 6], [x + 10, y + 20, bx + 2, by - 38]]); ink(NET, 1, 1.1); } // 木梭子
      const P = line([28, 246], [lerp(28, 96, 1), 246]); if (!B.p.go) { const [x, y] = walk(line([-60, 246], [76, 246]), ramp(s, 1, 5.4), GOLD, 8.6, now, { gap: 0.1 }); rings(x, y, 0.8, GOLD, 3, 14, now); one(x - 26, y + 2, JOHN, 6, 1, now); one(x - 44, y - 2, LAMP, 5.4, 1, now); } else { const t = ramp(s, 1.2, 6.2), x = lerp(56, 16, ramp(s, 2.4, 6.6)), y = 241; if (s < 2.6) say(x + 20, y, -0.5, now, GOLD, 1, 60, 14, 0.5); gold(x + 20, y, now, 8.6); one(x - 6, y + 3, JOHN, 6, 1, now); one(x - 24, y - 2, LAMP, 5.4, 1, now); const Q = curve([246, 158], [170, 170], [160, 236], [74, 244]); for (const [q, c] of [[0, JOHN], [0.16, LAMP]]) { const u = cl(t * 1.14 - q), [a, b] = Q(u); if (u > 0.5) prints((z) => { const [m, n] = Q(z); return [m, n + 5]; }, u, c, 0.9, 0.05, 0.5); one(a, b, c, 6.4, 1, now); } }
    },
    capern({ s, now }) {
      day(0.5); far(100, 0.9); stream(106, 158, now); beach(158, '#1e2743'); boat(36, 138, 0.4, 0, { sail: 0 }); boat(88, 146, 0.44, 0, { sail: 0 }); for (const [x, y, k] of [[-120, 190, 0.8], [-10, 188, 0.72], [92, 184, 0.62], [330, 184, 0.66], [430, 190, 0.8], [560, 194, 0.9], [-260, 194, 0.9], [700, 194, 0.9]]) house(x, y, k, now, { lit: 0.7 });
      // 会堂：用黑石头盖的，比民房高，三扇方门
      box(150, 104, 124, 92, '#26314f', STONE, 1, 1.6); for (let y = 114, m = 0; y < 196; y += 9, m++) { seg(150, y, 274, y, STONE, 0.18, 0.6); for (let x = 150 + (m % 2) * 9; x < 274; x += 18) seg(x, y, x, Math.min(196, y + 9), STONE, 0.14, 0.5); } box(143, 96, 138, 9, '#46506e', STONE, 1, 1.4); for (const [x, w, h] of [[162, 20, 42], [199, 26, 56], [242, 20, 42]]) { const q = g.createLinearGradient(0, 196 - h, 0, 196); q.addColorStop(0, 'rgba(196,140,76,1)'); q.addColorStop(1, 'rgba(255,226,158,1)'); box(x, 196 - h, w, h, q, GOLD, 1, 1.5); box(x - 4, 190 - h, w + 8, 6, '#59607c', STONE, 1, 1); } for (let n = 0; n < 3; n++) box(144 - n * 5, 196 + n * 5, 136 + n * 10, 5, '#39425f', STONE, 0.8, 0.8); haze(212, 180, 120, 60, 0.7);
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 40], sx = n % 2 ? 420 + a * 300 : -20 - a * 300, t = ramp(s, c * 1.6, 3.6 + c * 3), x = lerp(sx, 212 + (a - 0.5) * 110, t), y = lerp(236 + b * 20, 214 + b * 26, t); one(x, y, LAMP, 3.5, 1, now); }
      const t = ramp(s, 0, 5.6), P = curve([20, 256], [90, 262], [180, 250], [212, 196]), [x, y] = P(t); [[0.1, JOHN, 5.6], [0.16, LAMP, 5], [0.22, JOHN, 5], [0.28, LAMP, 5]].forEach(([d, c, r]) => { const [a, b] = P(Math.max(0, t - d)); one(a, b, c, r, 1, now); }); gold(x, y - 5, now, 8.6);
    },
    hall({ s, now, p, B }) { g.save(); push(g, p.near, 1.75, 150, 160);
      const o = p.out, c = p.cry; hall(now, 0.4 + p.teach * 0.5 + o * 0.4 - c * 0.35); const gx = 118, gy = 190, mx = 222, my = 206;
      if (p.teach > 0.02) for (let n = 0; n < 6; n++) { const q = (now * 0.17 + n / 6) % 1; ell(gx, gy, 16 + q * 210, 9 + q * 110); ink(GOLD, 0.95 * (1 - q) * p.teach, 1.5); }
      pews((x, y, n) => { const j = c * Math.abs(Math.sin(now * 4 + n)) * 3 * (1 - p.hush), away = c * (x > 160 && x < 290 ? (x < mx ? -10 : 10) : 0); one(x + away + p.talk * (n % 2 ? 7 : -7) * Math.sin(now * 0.9 + n), y - j, LAMP, 3.8, 1, now); if (p.teach > 0.3) ring(x, y, 7, GOLD, p.teach * 0.75, 1); });
      // 议论：三道话在邻座之间来回，不碰到灯
      if (p.talk > 0.05) for (const [a, b] of [[94, 128], [166, 194], [238, 264]]) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([lerp(a, b, q), 135 + Math.sin(q * 11 - now * 2.4 + a) * 2.6 * Math.sin(Math.PI * q)]); path(pts); ink(LAMP, 0.85 * p.talk, 1.4); }
      // 靠边坐着的几位文士：念着卷上的字，声音只到自己跟前
      for (const [x, y] of [[254, 224], [280, 232]]) { one(x, y - 14, PHAR, 5, 1, now); rolled(x, y, 0.6); if (p.teach > 0.3) say(x, y - 14, Math.PI, now, PHAR, p.teach * 0.7, 12, 7, 0.5); }
      gold(gx, gy, now, 9.4); if (B.p.hush) { say(gx, gy, 0.12, now, GOLD, 1, 74, 16, 0.4); }
      const fy = lerp(my, my + 16, o); if (c > 0.02 && !B.p.out) { const h = p.hush; fade(c, () => { shade(mx, my - 22, lerp(1.45, 0.95, h), now); for (let n = 0; n < 4; n++) { const q = (now * 0.42 + n / 4) % 1, r = lerp(30 + q * 110, 34, h); g.beginPath(); for (let m = 0; m <= 60; m++) { const t = (m / 60) * TAU, w = r + (m % 2 ? 5 : -5) * (1 - h); g.lineTo(mx + Math.cos(t) * w, my - 22 + Math.sin(t) * w * 0.72); } ink(FOE, 0.9 * (h > 0.5 ? 0.25 : 1 - q), 1.4); } if (h > 0.05) { ell(mx, my - 22, 46, 36); ink(GOLD, h, 3); ell(mx, my - 22, 52, 41); ink(GOLD, 0.5 * h, 1.2); } }); }
      if (B.p.out) { const u = B.p.talk ? 1 : ramp(s, 0.8, 4.2); if (u < 0.99) { const [x, y] = curve([mx, my - 24], [226, 90], [290, 70], [334, 150])(u); shade(x, y, lerp(1.2, 0.35, u), now * 2, 1 - u * 0.5); for (let n = 0; n < 4; n++) { const q = (now * 0.6 + n / 4) % 1; ring(x, y, 14 + q * 60, FOE, 0.8 * (1 - q), 1.4); } } } if (B.p.cry || B.p.out) { const w = B.p.out ? o : 0, j = B.p.out && !B.p.talk ? Math.sin(s * 22) * 7 * (1 - ramp(s, 0.6, 2.4)) : 0; haze(mx, fy, 70 * w + 1, 44 * w + 1, w, LAMP); one(mx + j, fy, LAMP, lerp(4.6, 7, w), lerp(0.5, 1, w), now); if (w > 0.6) rings(mx, fy, w * 0.8, LAMP, 2, 13, now); } g.restore();
    },
    spread({ s, now }) {
      sky(0.35); g.fillStyle = '#1a2340'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 60], x = L + a * 1240, y = -90 + b * 370; shape([[x - 24 - c * 18, y], [x, y - 13 - c * 9, x + 24 + c * 18, y]]); ink(PALE, 0.3, 0.9); } harp(212, 142, 1.02, now); // 从高处看：整个加利利，湖在中间
      const C = [196, 58], T = [[150, 74], [262, 72], [116, 116], [300, 122], [88, 56], [334, 66], [58, 92], [112, 176], [66, 148], [160, 206], [30, 40], [36, 200], [286, 192], [350, 170], [98, 228], [240, 232], [-60, 90], [-110, 180], [430, 100], [470, 190], [-190, 60], [560, 80]]; T.forEach(([x, y], n) => { const d = Math.hypot(x - C[0], y - C[1]), k = ramp(s, 0.4 + d * 0.02, 1.8 + d * 0.02), P = (t) => [lerp(C[0], x, t) + Math.sin(t * Math.PI) * (n % 2 ? 9 : -9), lerp(C[1], y, t) - Math.sin(t * Math.PI) * 6]; if (k > 0.02) { path(Array.from({ length: 13 }, (_, q) => P((q / 12) * k))); ink(GOLD, 0.6, 1.2); for (let m = 0; m < 2; m++) { const q = (now * 0.22 + m / 2 + n * 0.13) % 1; if (q < k) { const [a, b] = P(q); ell(a, b, 2, 2); fill('rgb(255,236,190)'); } } } for (let m = 0; m < 4; m++) box(x - 12 + m * 6, y - 5 - (m % 2) * 3, 6, 6 + (m % 2) * 3, '#26345a', STONE, 0.8, 0.8); if (k > 0.6) { haze(x, y - 3, 26, 20, k); for (let m = 0; m < 4; m++) box(x - 10 + m * 6, y - 3, 2, 2.6, '#ffdc90'); } });
      for (let n = 0; n < 4; n++) { const q = (now * 0.16 + n / 4) % 1; ell(C[0], C[1], 10 + q * 220, 6 + q * 130); ink(GOLD, 0.6 * (1 - q), 1.2); } for (let m = 0; m < 6; m++) box(C[0] - 21 + m * 7, C[1] - 7 - (m % 2) * 4, 7, 9 + (m % 2) * 4, '#33436e', STONE, 1, 1); gold(C[0], C[1] - 2, now, 7, 2);
    },
    fever({ s, now, p, B }) {
      room(now, { FY: 206, door: 66, open: 0.9 }); lamp(222, 104, now, 1, 1.1); box(210, 110, 26, 4, '#5a4430', WOOD, 1, 1); jar(354, 214, 34, 1); jar(380, 216, 26, 1); const h = p.hand, u = p.up, bx = 266, by = 214, f = B.p.up ? 0 : 1 - (B.p.hand ? ramp(s, 1.4, 4) : 0); mat(bx, by + 6, 58); for (let n = 0; n < 3; n++) { path([[bx + 24, by + 3 - n * 5], [bx + 27, by - 2 - n * 5], [bx + 51, by - 2 - n * 5], [bx + 48, by + 3 - n * 5]]); g.closePath(); fill(n % 2 ? '#6d6488' : '#4a3f5e'); ink(PALE, 0.9, 1); } // 平铺的席，被子叠好放在一头
      if (f > 0.02) { haze(bx - 18, by - 24, 80, 60, f, FOE); for (let n = 0; n < 5; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.06) pts.push([bx - 44 + n * 13 + Math.sin(q * 8 - now * 2 + n) * 4, by - 34 - q * 46]); path(pts); ink(FOE, 0.75 * f, 1.5); } }
      const in1 = B.p.hand || B.p.up ? 1 : ramp(s, 0, 4), gx = B.p.up ? 160 : lerp(lerp(66, 128, in1), 196, h), gy = 200; if (!B.p.up) { const x = bx - 30 + (B.p.hand ? h * -6 : 0), y = lerp(by - 8, by - 46, B.p.hand ? ramp(s, 1.6, 4.4) : 0); one(x, y, f > 0.5 ? '240,132,120' : MARY, 6.6, 1, now); if (h > 0.05) { haze((gx + x) / 2, (gy + y) / 2, 40, 30, h); for (let m = 0; m < 9; m++) { const q = (now * 0.4 + m / 9) % 1; ell(lerp(gx + 10, x - 6, q), lerp(gy - 2, y + 2, q) + Math.sin(m * 2.1) * 3, 2, 2); fill(`rgba(${'255,236,190'},${(h) * Math.sin(Math.PI * q)})`); } } }
      gold(gx, gy, now, 9); const F = [[100, 226, JOHN, 6.6], [78, 236, LAMP, 5.6], [120, 240, JOHN, 5.4], [52, 226, LAMP, 5.6]]; F.forEach(([x, y, c, r], n) => one(lerp(66 - n * 14, x, in1), y, c, r, 1, now)); if (!B.p.hand && !B.p.up && s > 3) say(104, 224, -0.4, now, JOHN, ramp(s, 3, 4), 30, 10, 0.5);
      if (B.p.up) { mat(146, 246, 52); const t = cl(s / 5.6), P = curve([330, 206], [270, 236], [236, 232], [184, 226]), [x, y] = P(ramp(s, 0.4, 5)); prints((q) => { const [a, b] = P(q); return [a, b + 8]; }, ramp(s, 0.4, 5), MARY, 0.9, 0.06); one(x, y, MARY, 7, 1, now); rings(x, y, 0.6, MARY, 2, 12, now); loaf(x - 12, y + 12, 8); loaf(x + 5, y + 14, 8); [[128, 240], [146, 243], [164, 240]].forEach(([a, b], n) => { if (t > 0.5 + n * 0.12) loaf(a, b, 8.4); }); if (t > 0.86) jar(104, 246, 20, 1); }
    },
    door({ s, now, p, B }) {
      const k = B.p.heal ? 1 : ramp(s, 0, 3.4); sky(0.35 + 0.5 * k); K.dawn(0.75 * (1 - k)); X.sun(52, lerp(112, 172, k), 15, now, B.p.heal ? 0 : 1 - ramp(s, 2.6, 3.6)); far(146, 0.9); ground(150, '#1c2541'); for (const [x, y, z] of [[-150, 184, 0.9], [-40, 178, 0.74], [46, 174, 0.6], [392, 178, 0.74], [510, 184, 0.9], [650, 188, 1]]) house(x, y, z, now, { lit: 0.8 * k });
      house(228, 206, 1.62, now); haze(228, 190, 90, 60, 0.9); const h = p.heal; // 全城的人提着灯、抬着病人，都往这一扇门来
      for (let n = 0; n < 76; n++) { const [a, b, c] = RND[n + 60], e = n % 2 ? 1 : -1, t = B.p.heal ? 1 : ramp(s, 1.4 + c * 2.6, 4.2 + c * 3.4), r = 0.32 + b * 0.74, th = Math.PI * (0.03 + a * 0.94), x = lerp(228 + e * (260 + a * 330), 228 + Math.cos(th) * 178 * r, t), y = lerp(220 + b * 30, 214 + Math.sin(th) * 44 * r, t); if (n % 4 === 0) { pallet(x, y + 6, 12); ill(x, y, 4.6, now, B.p.heal ? cl(ramp(s, 0.3 + c * 3.6, 1.8 + c * 3.6)) : 0); } else one(x, y, LAMP, 3.5, 1, now); if (n % 9 === 1) { lamp(x + 6, y - 4, now, 1, 0.42); } }
      gold(228, 196, now, 9); if (h > 0.02) { for (let n = 0; n < 4; n++) { const q = (now * 0.22 + n / 4) % 1; ell(228, 208, 14 + q * 170, 8 + q * 46); ink(GOLD, h * (1 - q), 1.5); } [[92, 96], [160, 60], [316, 66], [372, 104]].forEach(([x, y], n) => { const t = ramp(s, 0.8 + n * 0.8, 3.6 + n * 0.8), sx = 150 + n * 50; if (t > 0.01) shade(lerp(sx, x, t), lerp(224, y, t) , lerp(0.7, 0.5, t), now + n, lerp(1, 0.8, t)); }); }
    },
    hush({ s, now }) {
      sky(1); far(176, 0.7); ground(182, '#161f3a'); const k = ramp(s, 1, 3.4), gx = 88, gy = 196; house(-40, 190, 1.3, now); gold(gx, gy, now, 10, 4);
      // 鬼张口要喊出他是谁，声音刚出来就断在一道光前面
      [[262, 118, 1.1], [330, 168, 1.2], [248, 204, 0.95], [380, 96, 0.9], [500, 150, 1.1], [620, 110, 1]].forEach(([x, y, z], n) => { shade(x, y, z * (1 - k * 0.22), now + n * 2); const t = Math.atan2(gy - y, gx - x); for (let m = 0; m < 4; m++) { const q = (now * 0.4 + m / 4) % 1, r = 28 + q * lerp(120, 12, k); g.beginPath(); for (let j = -8; j <= 8; j++) { const a = t + (j / 8) * 0.5, w = r + (j % 2 ? 3 : -3); g.lineTo(x + Math.cos(a) * w, y - 6 + Math.sin(a) * w); } ink(FOE, (1 - q) * lerp(1, 0.55, k), 1.6); } });
      if (k > 0.02) { g.beginPath(); g.arc(gx, gy, 122, -1.02 * k, 0.42 * k); ink(GOLD, 0.35 * k, 12); g.beginPath(); g.arc(gx, gy, 122, -1.02 * k, 0.42 * k); ink('255,240,200', k, 3); g.beginPath(); g.arc(gx, gy, 131, -0.96 * k, 0.38 * k); ink(GOLD, 0.6 * k, 1.2); for (let n = 0; n < 9; n++) { const a = -0.96 * k + n * 0.16 * k, q = (now * 0.8 + n * 0.3) % 1; for (const e of [-0.4, 0.4]) seg(gx + Math.cos(a) * 126, gy + Math.sin(a) * 126, gx + Math.cos(a + e * 0.1) * (132 + q * 14), gy + Math.sin(a + e * 0.1) * (132 + q * 14), FOE, (1 - q) * k, 1.2); } } for (const [x, y] of [[40, 230], [66, 240], [100, 238], [126, 226]]) one(x, y, LAMP, 5, 1, now);
    },
    dark({ s, now }) {
      sky(1); hills(166, L, R, 0.6); g.fillStyle = '#0f1730'; g.fillRect(L, 165, R - L, 500); seg(L, 166, R, 166, PALE, 0.4, 0.8); for (const [x, y, k] of [[34, 206, 0.62], [104, 196, 0.5], [-50, 212, 0.7], [-160, 216, 0.8]]) house(x, y, k, now, { lit: 0 }); // 镇上的人都还睡着
      shape([[196, 300], [214, 212, 264, 176], [310, 140, 352, 150], [420, 164, 480, 210], [R, 230], [R, 700], [196, 700]]); g.closePath(); fill('#151e3c'); ink(PALE, 0.7, 1.2); for (let n = 0; n < 12; n++) stone(236 + n * 20, 226 + (n % 4) * 9, 0.8, n); olive(392, 176, 1, now);
      const P = curve([108, 206], [160, 250], [230, 236], [316, 150]), t = ramp(s, 0, 5.4), [x, y] = walk(P, t, GOLD, 8, now, { gap: 0.035 }), k = ramp(s, 5, 7.6); for (let n = 0; n < 3; n++) { const q = (now * 0.12 + n / 3) % 1; shape([[x - 8 + n * 8, y - 14 - q * 92], [x - 4 + n * 8 + Math.sin(now + n) * 6, y - 26 - q * 92, x - 8 + n * 8, y - 38 - q * 92]]); ink(HOLY, k * 0.9 * Math.sin(Math.PI * q), 1.6); } haze(x, y - 30, 70 * k + 1, 90 * k + 1, 0.8 * k, HOLY); rings(x, y, 0.4 + 0.5 * k, GOLD, 3, 14, now); haze(430, 176, 180, 40, 0.25 + 0.35 * k); // 东边最底下刚有一点亮
    },
    hunt({ s, now }) {
      sky(0.8); haze(420, 150, 260, 70, 0.6); hills(150, L, R, 0.7); g.fillStyle = '#111a36'; g.fillRect(L, 149, R - L, 500); for (const [y0, h, f, c] of [[196, 26, 0.013, '#152042'], [236, 22, 0.017, '#1a2649']]) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y0 - h * Math.sin(x * f + y0)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(PALE, 0.6, 1.1); }
      const gx = 332, gy = 164; olive(364, 172, 0.9, now); prints(curve([-60, 262], [80, 236], [220, 250], [gx, gy + 6]), 1, GOLD, 0.9, 0.035); gold(gx, gy, now, 8.4); // 几盏火把分头找，最后都找到他
      const Q = [[JOHN, 7, curve([-40, 250], [90, 180], [140, 260], [288, 176]), 0], [LAMP, 5.8, curve([-60, 262], [60, 270], [230, 268], [300, 196]), 0.5], [LAMP, 5.8, curve([-30, 230], [30, 150], [220, 130], [304, 146]), 0.9], [JOHN, 5.4, curve([-80, 240], [160, 250], [200, 170], [284, 160]), 0.7]]; Q.forEach(([c, r, P, d], n) => { const t = ramp(s, d * 0.5, 5.6 + d), [x, y] = P(t); prints((q) => { const [a, b] = P(q); return [a, b + 7]; }, t, c, 0.8, 0.045); one(x, y, c, r, 1, now); seg(x - 9, y + 8, x - 11, y - 14, WOOD, 1, 2); fire(x - 11, y - 13, 3.4, 12, now + n); }); if (s > 5.4) say(284, 172, -0.1, now, JOHN, ramp(s, 5.4, 6.4), 26, 9, 0.6);
    },
    onward({ s, now }) {
      sky(0.6); const k = ramp(s, 0, 6); K.dawn(0.35 + 0.3 * k); X.sun(330, lerp(140, 104, k), 13, now, 1); far(140, 0.9); ground(146, '#1f2945'); [[150, 158, 0.26], [236, 166, 0.32], [330, 160, 0.3], [386, 190, 0.38], [286, 206, 0.44], [180, 200, 0.4], [520, 186, 0.44], [660, 200, 0.5]].forEach(([x, y, z], n) => village(x, y, z, ramp(s, 1 + n * 0.55, 2.4 + n * 0.55), now, n)); // 一个村镇接一个村镇亮起来
      shape([[L, 176], [-60, 182, 40, 190], [92, 196, 112, 224], [130, 262, 160, 300], [L, 300]]); g.closePath(); fill('#26304e'); ink(STONE, 0.95, 1.4); stone(20, 210, 1.2, 4); tufts(214, 60, now, 10); const P = curve([92, 206], [130, 268], [240, 250], [386, 196]); road(P, 16, 6, 0.8); const t = ramp(s, 2.6, 6.6) * 0.46; const [x, y] = walk(P, t, GOLD, 8.6, now, { gap: 0.04 }); rings(x, y, 0.8, GOLD, 3, 14, now); if (s < 3) say(x, y, -0.3, now, GOLD, 1, 70, 14, 0.4); [[0.09, JOHN, 6.4], [0.15, LAMP, 5.6], [0.21, JOHN, 5.4], [0.27, LAMP, 5.6]].forEach(([d, c, r], n) => { const u = t - d, [a, b] = u > 0 ? P(u) : [92 + u * 220, 198 + u * -20]; one(a, b - 5, c, r, 1, now); });
    },
    tour({ s, now }) {
      day(0.45); far(74, 0.9); ground(80, '#1d2743'); tufts(110, 150, now, 40); const T = [[60, 128], [168, 112], [294, 124], [352, 186], [228, 196], [98, 214]], P = (t) => { const u = cl(t) * 5, n = Math.min(4, Math.floor(u)), f = u - n, [a, b] = T[n], [c, d] = T[n + 1]; return [lerp(a, c, f), lerp(b, d, f) + Math.sin(f * Math.PI) * 12 + 14]; }; { const pts = Array.from({ length: 61 }, (_, n) => P(n / 60)); path(pts); ink(GOLD, 0.5, 9); path(pts); ink('78,72,88', 1, 7); }
      const t = ramp(s, 0, 7.4); T.forEach(([x, y], n) => { const k = ramp(t, n / 5 - 0.04, n / 5 + 0.05), z = 0.62 + (y > 160 ? 0.14 : 0); at(x, y, 0, () => { g.scale(z, z); haze(0, -20, 70 * k + 1, 46 * k + 1, k); box(-36, -50, 72, 50, '#26314f', STONE, 1, 1.5); box(-41, -56, 82, 7, '#46506e', STONE, 1, 1.2); for (const [a, w, h] of [[-28, 13, 24], [-8, 16, 32], [15, 13, 24]]) box(a, -h, w, h, k > 0.05 ? `rgba(255,218,146,${k})` : '#0a1022', GOLD, 0.9, 1.1); for (let m = 0; m < 5; m++) one(-32 + m * 16, 9 + (m % 2) * 4, LAMP, 3.6, 0.45 + 0.55 * k, now); }); if (k > 0.05 && k < 1.01 && n % 2 === 0) { const q = cl((t - n / 5) * 4); if (q > 0 && q < 1) shade(x + 10, y - 40 * z - q * 46, 0.5 * (1 - q * 0.5), now, 1 - q); } }); const [x, y] = P(t); prints(P, t, GOLD, 0.8, 0.012, Math.max(0, t - 0.5)); gold(x, y - 5, now, 8);
    },
    leper({ s, now, p, B }) {
      day(0.35); far(128, 0.8); ground(134, '#1f2743'); village(346, 154, 0.4, 0.8, now, 3); const x = 250, y = lerp(200, 226, p.bow), w = B.p.well ? ramp(s, 0.2, 2.4) : 0, gx = lerp(150, 186, p.touch), gy = 200; for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 110]; one(350 + a * 90, 176 + b * 44, LAMP, 3.6, 0.9, now); } { const pts = Array.from({ length: 13 }, (_, n) => [318 + Math.sin(n * 1.7) * 3, 166 + n * 8]); for (let n = 0; n < 9; n++) stone(320 + Math.sin(n * 2.1) * 4, 172 + n * 10, 0.62, n + 7); } // 一道石头隔开：别人都在那一边
      stones(170, 80, 70, 8, 0.6); if (p.bow > 0.05) { ell(x, y + 10, 24 * p.bow, 5 * p.bow); fill('rgba(6,8,18,0.6)'); } const rag = [[-14, 6], [-18, -10], [-6, -17], [10, -14], [17, 0], [12, 9]]; if (w < 0.95) fade(1 - w, () => at(x, y, 0, () => { for (const [a, b] of rag) seg(a * 0.7, b * 0.7, a * 1.15, b * 1.2 + 3, SICK, 0.75, 1.3); }));
      haze(x, y, 100 * w + 1, 70 * w + 1, w); ill(x, y, 9, now, w); if (w > 0.6) rings(x, y, w, LAMP, 3, 15, now); if (B.p.well) for (let n = 0; n < 24; n++) { const [a, , c] = RND[n + 5], q = ramp(s, 0.2 + c, 3.4 + c), t = a * TAU; if (q < 0.98) { ell(x + Math.cos(t) * (6 + q * 74), y + Math.sin(t) * (6 + q * 46) - q * 20, 2.8 * (1 - q * 0.6), 2 * (1 - q * 0.6), t); fill(`rgba(120,104,122,${1 - q})`); } }
      if (B.p.touch) { const f = (1 - ramp(s, 2, 4)) * 0.75 + 0.25; haze(gx, gy, 80, 60, f, '240,140,80'); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + 0.1, k = 25 + 15 * Math.abs(Math.sin(now * 3.4 + n * 1.7)) * f; path([[gx + Math.cos(t - 0.07) * 17, gy + Math.sin(t - 0.07) * 17], [gx + Math.cos(t) * k, gy + Math.sin(t) * k], [gx + Math.cos(t + 0.07) * 17, gy + Math.sin(t + 0.07) * 17]]); ink('255,166,92', f, 1.5); } } // 动了怒：金光外面一圈发红的焰
      gold(gx, gy, now, 9.6, B.p.touch ? 0 : 3); if (p.touch > 0.02) { const q = B.p.touch ? ramp(s, 1.4, 3.6) : p.touch; for (let m = 0; m < 9; m++) { const t = (now * 0.4 + m / 9) % 1; ell(lerp(gx + 10, x - 7, t), lerp(gy + 2, y - 4, t) + Math.sin(m * 2.1) * 3, 2.3, 2.3); fill(`rgba(255,236,190,${q * Math.sin(Math.PI * t)})`); } haze(x, y, 48 * q + 1, 36 * q + 1, q); } if (B.p.bow && !B.p.touch) say(x, y, Math.PI + 0.35, now, '200,200,214', p.bow, 60, 14, 0.5);
    },
    send({ s, now }) {
      day(0.45); far(126, 0.8); ground(132, '#1f2945'); temple(312, 176, 0.56, now, { glow: 0.8, smoke: 0.6 }); const P = curve([70, 230], [150, 262], [240, 246], [300, 196]), t = ramp(s, 1, 6.4) * 0.86; road(P, 24, 9); tufts(200, 70, now, 26); gold(46, 200, now, 9); if (s < 6.6) say(46, 200, 0.35, now, GOLD, 1, 50, 15, 0.5); const [x, y] = walk(P, t + 0.02, LAMP, 7, now, { gap: 0.04 }); one(334, 188, PRIEST, 6.6, 1, now); rings(334, 188, 0.6, PRIEST, 2, 11, now);
      // 带去献的两只鸟，装在枝条编的篮子里
      at(x + 20, y + 10, 0, () => { g.scale(0.62, 0.62); for (const e of [-1, 1]) at(e * 12, -13, 0, () => { g.scale(e, 1); shape([[-11, 2], [-6, -9, 3, -9], [5, -17, 11, -15], [16, -12, 13, -7], [11, 3, 2, 6], [-6, 6, -18, 1], [-11, 2]]); g.closePath(); fill('#a7b0c8'); ink('244,248,255', 1, 1.6); ell(11, -11, 1.2, 1.2); fill('#1a2442'); path([[14, -11], [20, -9], [14, -8.6]]); g.closePath(); fill('#d9a05a'); }); shape([[-30, -8], [-25, 9, 0, 9], [25, 9, 30, -8]]); g.closePath(); fill('#5a4430'); ink(WOOD, 1, 1.8); for (let n = -4; n <= 4; n++) seg(n * 6, -7, n * 4.6, 7, WOOD, 0.8, 1.2); });
     
    },
    tell({ s, now }) {
      day(0.55); far(122, 0.9); ground(128, '#1f2743'); for (const [x, y, z] of [[52, 178, 0.86], [160, 168, 0.7], [262, 170, 0.72], [360, 180, 0.88], [-80, 186, 0.95], [490, 188, 0.95], [-220, 190, 1], [630, 190, 1]]) house(x, y, z, now, { lit: ramp(s, Math.abs(x - 60) * 0.012, 1.4 + Math.abs(x - 60) * 0.012) }); road((q) => [lerp(L, R, q), 224], 40, 40, 0.8); const t = ramp(s, 0, 6.6), x = lerp(10, 330, t), y = 220; prints((q) => [lerp(-40, 330, q), 232], (x + 40) / 370, LAMP, 1, 0.035); haze(x, y, 80, 50, 0.8, LAMP); one(x, y, LAMP, 8, 1, now); for (let n = 0; n < 4; n++) { const q = (now * 0.32 + n / 4) % 1; ell(x, y, 14 + q * 120, 9 + q * 52); ink(LAMP, 0.95 * (1 - q), 1.5); }
      for (let n = 0; n < 36; n++) { const [a, b, c] = RND[n + 150], fx = n < 26 ? 6 + a * 390 : n % 2 ? 420 + a * 380 : -20 - a * 380, up = n % 2, fy = up ? 192 + b * 9 : 246 + b * 12, k = ramp(x - fx, -10, 26); one(fx, fy, k > 0.5 ? GOLD : LAMP, 3.6 + k, 0.6 + 0.4 * k, now); if (k > 0.6 && n % 3 === 0) say(fx, fy, n % 2 ? -0.4 : -2.6, now + n, GOLD, k, 18, 6, 0.6); }
    },
    outside({ s, now }) {
      day(0.4); wild(120); stones(150, 110, 20, 22, 0.8); at(44, 158, 0, () => { box(-190, -54, 190 + 34, 54, '#2f3a5a', STONE, 1, 1.5); for (let y = -45; y < 0; y += 9) seg(-190, y, 34, y, STONE, 0.18, 0.6); box(-194, -61, 232, 8, '#3a4666', STONE, 0.9, 1); box(-22, -40, 30, 40, '#0a1022', GOLD, 1, 1.4); }); // 城门在那边，他进不去了
      const gx = 226, gy = 198; for (let n = 0; n < 88; n++) { const [a, b, c] = RND[n + 40], W = [[37, 156], [-60, 280], [430, 150], [460, 250], [240, 330], [330, 116]][n % 6], th = a * TAU, r = 0.42 + b * 0.66, tx = gx + Math.cos(th) * 150 * r, ty = gy + 8 + Math.sin(th) * 52 * r, t = ramp(s, c * 2.8, 3.6 + c * 3.6), x = lerp(W[0], tx, t), y = lerp(W[1], ty, t); if (Math.hypot(tx - gx, (ty - gy) * 2) < 42) continue; if (n % 7 === 0) ill(x, y, 4.2, now); else one(x, y, LAMP, 3.3, 1, now); } gold(gx, gy, now, 9.4, 4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
