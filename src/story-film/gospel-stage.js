// 四福音「讲成故事」共用的布景与那团光。规矩在 docs/told-bible.md「四福音 · 共用规矩」：耶稣只画成一团人高的暖金色的光，不画人形、不画脸和手；使者也只画光。
// 用法：import { GOSPEL_FOLK, LAKE, HOUSE, …, gospelStage } from './gospel-stage.js'；
//   const S = bibleStage(K, { ...GOSPEL_FOLK, 自己的配角 }), X = gospelStage(S, K)；（K 就是 sets 收到的那个，一定要传）
//   const v = S.cam(p, now); X.lake(v, now, {…}); S.lens(v, 1, () => { X.jesus(150, LAKE.floor, now, {…}); S.person('peter', 230, LAKE.floor, { face: -1 }); });
//
// 名字要对：GOSPEL_FOLK 已经铺了 bible-stage 的 FOLK（peter、john、woman、elder、herod、centurion、highpriest、magdalene、mary、josephn…），直接写名字就行；要改长相写 { ...GOSPEL_FOLK.名字, … }。
//   用 actsStage 的 council（公会）布景时，要自己把 ACTS_FOLK 的 councillor、councillor2 加进 cast：bibleStage(K, { ...GOSPEL_FOLK, councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2 })，不加会报错。
//
// ── 那团光：X.jesus(x, y, now, {…}) ── (x, y) 是底边中点（人的脚底那一点），放在 lens(v, 1, …) 里，和人一起画。先画光再画人：人在光前面。
//   h       多高：LIGHT.stand 106 站着、LIGHT.sit 74 坐着（坐在席上 / 船里）、LIGHT.kneel 60 跪下祷告、弯到地上写字
//   lean    −1…1 上半截往左 / 往右倾：俯身看病人 0.5，走路时往前 0.2
//   bright  0–1.6 明暗：平常 1；变像 1.6；受难那几章慢慢降到 0.3。a 是整个的浓淡（淡入淡出、离开）
//   sleep   0 醒着 → 1 睡着：矮下去、摊开、暗下来，一呼一吸很慢。在 0–1 之间走就是睡下 / 醒来
//   to      [x, y] 从光里伸出一道柔光碰到那里（扶人、摸病人、牵小孩、拿饼、拿水罐、写字）；grip 0–1 伸出多少（0 收着）。to 是固定的点，慢慢变 grip；两样东西写 to2、grip2
//   人被照亮：person(…, { rim: 0.6, rimC: LIGHT.rim })。牵着东西走：东西画在 to 的位置，两个一起移动。
//   X.babe(x, y, now, { k, a }) 婴儿：一点小小的光，(x, y) 是中心（放进 X.manger 用 light: 1，抱在怀里就画在胸口）；X.angel(x, y, now, { a, h }) 使者：偏白、高、上面有一道光连着；X.dove(x, y, k, now) 光的鸽子。
//
// 人的小帮手：X.go(who, x0, x1, u, y, now, {…person 的写法}) 从 x0 走到 x1（u 0–1，走着才迈步，自己转脸）；X.lying(who, x, y, {…}) 平躺着，(x, y) 是身体中点、脸朝上，头在左（flip: 1 头在右）；X.kneel(who, x, y, {…}) 跪着。
//
// ── 布景 ── 每个都画满整个背景（不用另画天），人的脚底 y 是各自的 floor。time：'dawn' | 'day' | 'noon' | 'dusk' | 'night'。
//   lake      湖岸：floor；拖上岸的船在 x = LAKE.boat（boat: 0 不画）；nets 晾网架在 x = LAKE.nets；far 湖上远处几条船；lit 对岸灯火
//   afloat    湖上，船在中间：storm 0–1，sail、oars 0–1，coast 0–1 远岸；crew: () => {…} 画船上的人（原点吃水线中点；人站 y = BOAT.floor，用 k BOAT.k；船尾在左，BOAT.stern 是船尾睡觉的垫子，桅杆 x = BOAT.mast）。x、rot 可改；walk: () => {…} 画在船前面水上走的（原点是画布）
//   town      迦百农的街：一座黑石房子的大门 x = TOWN.door；open 0–1 门开；lit 窗里的灯；crowd 门外远处几个人；湖在左边（lake: 0 不画湖和帆船，不靠湖的地方用）
//   house     迦百农的屋子，剖开看：地 floor，屋顶上也能站人 y = HOUSE.roof；hole 0–1 屋顶拆开（x HOUSE.hole 中间）；门在 x = HOUSE.door，crowd 0–1 门口挤满；外面石阶在右边 x 450–560 上屋顶（HOUSE.step(x)）；lit
//   synagogue 会堂：讲台 x = SYN.stand，后面石凳上坐着人 seated 0–9；empty 不坐人写 seated: 0
//   hillside  山坡：脚底 y = HILL.y(x)，坡顶在右边 x > 270；crowd 坡下坐着多少小人（0–60）；lake 1 看得见湖（lake: 0 不画湖和帆船）
//   court     圣殿院子：stalls 0–1 兑钱的桌子和鸽笼；tipped 0–1 桌子翻了、钱滚一地；crowd
//   bethany   伯大尼的家：窗外橄榄树，右边炉灶 x = BETHANY.oven（fire 0–1），门在左 x = BETHANY.door（open）；lit
//   supper    楼上的晚饭（夜）：guests: () => {…} 画坐在桌子后面的人（脚底 SUPPER.seat，坐姿用 sit: 1, seat: 12），桌子盖在他们前面；光坐在 x = SUPPER.x；bread、cup 0–1；lit
//   garden    橄榄园的夜：祷告的石头 x = GARDEN.rock，睡着的人靠 x = GARDEN.trees；torches 0–1 左边远处一串火把走近；moon
//   praetorium 总督府外面：座位 x = PRAE.seat、y = PRAE.dais 朝左；台下 floor；crowd
//   skull     山头远景：三根木头的影子（没有人）；dark 0–1 天黑下来（太阳跟着整个淡下去，不画黑圆）；floor 是远远看着的人站的地方
//   tomb      园子里的墓：洞口 x = TOMB.door，石头 open 0 堵着 → 1 滚开；glow 0–1 里面的光；floor
//   vault     墓里面：石台 y = VAULT.ledge，linen 0–1 放着的细麻布；glow
//   jordan    约旦河：左岸 x < 110 站 y = JORDAN.bank；wade: () => {…} 画站在水里的人（脚底 y = JORDAN.bed，水盖到腰）；torn 0–1 天裂开
//   desert    荒野；road 路上（wheat 0–1 两边麦田，city 0–1 前面有城，sunX 太阳的左右，不写是 90）
// 零件：net 撒开的网、netHeap 一堆网、fish、basket（fish / loaf）、basin 水盆、towel、cup、olive 橄榄树、rooster 公鸡、coins、manger、boat、cloak 摊开的外衣、curtain 幔子（torn 0–1）、lampstand、couch 矮床；
//   以及 X.A（acts-stage 的 little、crowd、table、loaf、matt 垫子、scroll、torch、pillar、block、holy、dim、bowing、tone…）。
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { actsStage, ACTS_FOLK } from './acts-stage.js';
import { mix } from './exodus-stage.js';

export const LIGHT = { stand: 106, sit: 74, kneel: 60, rim: '255,214,130' };
export const LAKE = { floor: 246, boat: 372, nets: -70 };
export const BOAT = { floor: -4, k: 0.86, stern: [-100, -30], mast: 14 };
export const TOWN = { floor: 244, door: 236 };
export const HOUSE = { floor: 240, roof: 46, hole: 210, door: 30, step: (x) => (x < 450 ? 46 : x > 560 ? 240 : 46 + Math.ceil((x - 450) / 11) * 19.4) };
export const SYN = { floor: 242, stand: 300 };
export const HILL = { y: (x) => 250 - 52 * (() => { const k = cl((x - 90) / 210); return k * k * (3 - 2 * k); })() };
export const COURT = { floor: 244 };
export const BETHANY = { floor: 240, door: -20, oven: 368 };
export const SUPPER = { floor: 240, seat: 236, x: 200 };
export const GARDEN = { floor: 242, rock: 306, trees: 60 };
export const PRAE = { floor: 246, dais: 206, seat: 316, sitH: 27 };
export const SKULL = { floor: 246, hill: 250 };
export const TOMB = { floor: 242, door: 262 };
export const VAULT = { floor: 242, ledge: 196 };
export const JORDAN = { bank: 232, bed: 262, water: 222 };

const F = (from, cloth, shade, more = {}) => ({ ...FOLK[from], top: cloth, cloth, shade, ...more });
/**
 * 配角。十二个门徒：peter、andrew、james、john、philipg 腓力、bartholomew 巴多罗买、levi（就是马太）、thomas、jamesalph 亚勒腓的儿子雅各、thaddaeus 达太、simonz 奋锐党的西门、judas（次序见 TWELVE）。
 * zebedee 西庇太、hired 雇工、motherlaw 西门的岳母、leper 麻风病人（healed 之后换成 leperwell）、unclean 会堂里那个人、graveman 坟地里的人、paralytic 瘫子、bearer1–4 抬他的人、withered 手枯干的人、
 * scribe scribe2 文士、herodian、taxman taxman2、jbrother jbrother2 耶稣的兄弟、jairus、jairuswife、girl 睚鲁的女儿、bleeder 血漏的女人、foreign 外邦的母亲、deaf、blind 瞎子（巴底买）、fatherb 有病孩子的父亲、boy、
 * rich 财主、widowp 穷寡妇、maid 使女、arimathea 约瑟、cyrene 古利奈人西门、barabbas、gsoldier 罗马兵、tguard 圣殿的差役、shepherd shepherd2、magus1–3、farmer、mourner
 */
export const GOSPEL_FOLK = {
  ...FOLK, // 先铺底：man、woman2、john、james… 这些名字从这里也取得到，不会是 undefined（整块一个颜色）
  andrew: F('andrew', '#bfc4c4', '#979e9f', { sash: '#8a4a38' }), // 浅灰。原来是绿的，和约翰坐一起分不开
  pilate: F('governor', '#f1ead8', '#cfc6ae', { skin: '#b57c55', hair: '#6a5a4c', sash: '#7a2f5a', edge: '#a83f5f', gown: 1 }), // 彼拉多，四福音都用这一个
  philipg: ACTS_FOLK.philipA, bartholomew: F('peter', '#b9ad8f', '#94886b', { hair: '#3a2a22', beard: '#3a2a22', sash: '#4f7a6a' }), jamesalph: F('john', '#5f7a4f', '#485f3b', { hair: '#2a1c1a', sash: '#d9b060' }), thaddaeus: F('andrew', '#c98f6a', '#a36f4e', { hair: '#5a3a2a', beard: '#5a3a2a' }), simonz: F('thomas', '#2f6f68', '#235450', { hair: '#1d1518', beard: '#1d1518', wrap: '#d9cba6', band: '#4a3a30' }),
  zebedee: F('elder', '#7f8f8a', '#61706b', { wrap: '#d8cfb8', band: '#61706b' }), hired: F('servant', '#c2ab84', '#9f8a66', { top: '#af9a77' }), hired2: F('sailor2', '#8f9a7a', '#6e785c'), motherlaw: F('woman', '#8f8a9f', '#6e697d', { hair: '#cfc6ba', wrap: '#d6d2de', band: '#6e697d' }),
  leper: F('man', '#8a7f72', '#6a6056', { skin: '#b3917c', far: '#9c7c69', wrap: '#a89c8c', band: '#6a6056', sash: '#5a5048', edge: '#8a7f72', beard: '#4a3a34' }), leperwell: F('man', '#8a7f72', '#6a6056', { sash: '#5a5048', edge: '#8a7f72' }),
  unclean: F('man', '#7a6a62', '#5a4c46', { hair: '#1d1518', beard: '#1d1518', sash: '#4a3a34', edge: '#7a6a62' }), graveman: F('man', '#6f625c', '#524744', { top: null, hair: '#1d1518', beard: '#1d1518', gown: 0, sash: '#3f3432' }),
  paralytic: F('man', '#cdbf9f', '#a89a7b', { sash: '#8a7a60' }), bearer1: F('brother', '#b8763f', '#925a2c', { gown: 0 }), bearer2: F('brother2', '#4f7f86', '#3a6167', { gown: 0 }), bearer3: F('brother', '#8a9a55', '#697640', { gown: 0, hair: '#1d1518', beard: undefined }), bearer4: F('man2', '#9a5a6a', '#76424f', { gown: 0 }),
  withered: F('man', '#a8a07a', '#847d5c', { beard: '#5a4a40', hair: '#5a4a40' }), scribe: F('pharisee', '#5a4a6f', '#433654', { band: '#5a4a6f', beard: '#8a8078' }), scribe2: F('pharisee', '#4a6058', '#364840', { band: '#4a6058', beard: '#2a1c1a' }), herodian: F('man', '#a8503f', '#83392c', { sash: '#f0b451', edge: '#f4cf7d', beard: '#1d1518', turban: '#e0c07a' }),
  taxman: F('levi', '#c08a3f', '#986a2c', { hair: '#1d1518', beard: '#1d1518' }), taxman2: F('levi', '#5f8f86', '#477068', { beard: undefined }), jbrother: ACTS_FOLK.jbrother, jbrother2: F('josephn', '#a39a6f', '#7f7753', { sash: '#6a4a34' }),
  jairus: F('elder', '#8c4350', '#682f3a', { beard: '#5a4a40', hair: '#5a4a40', wrap: '#f1ead8', band: '#8c4350', sash: '#e9c27a' }), jairuswife: F('woman', '#7f8fb8', '#606f96', { wrap: '#d0d8ea', band: '#606f96' }), girl: F('child', '#d98f9a', '#b36d79', { sash: '#f0d9a0' }), bleeder: F('woman', '#8a6f7a', '#69535d', { wrap: '#b9a3ac', band: '#69535d', sash: '#8a7a70', edge: '#a89098' }),
  foreign: F('woman', '#c0603f', '#98482d', { wrap: '#e8b48f', band: '#98482d', sash: '#3f7f8a' }), deaf: F('man', '#7f8fa0', '#61707f', { beard: undefined }), blind: F('man', '#9a8a70', '#776a54', { wrap: '#c9bfa8', band: '#776a54', beard: '#8a8078' }), fatherb: F('man', '#5f7f5a', '#476143', { beard: '#5a4636', hair: '#5a4636' }), boy: F('child', '#8fae9f', '#6d8a7c'),
  rich: F('john', '#5f3f8f', '#482e6f', { sash: '#f0b451', edge: '#f4cf7d', turban: '#e6c77a' }), widowp: FOLK.widow, maid: { ...ACTS_FOLK.rhoda, top: '#b5566e', cloth: '#b5566e', shade: '#8c3d53', sash: '#e8c9a0', wrap: '#e3a3b0', band: '#8c3d53' }, arimathea: F('nicodemus', '#7a5a3f', '#5d432e', { wrap: '#efe4c8', band: '#5d432e', beard: '#8a8078' }), cyrene: F('man', '#a8783f', '#83592c', { skin: '#7a4c33', far: '#643c28', sash: '#3f6f5a' }), barabbas: F('man', '#5a4038', '#432e28', { gown: 0, hair: '#1d1518' }),
  gsoldier: FOLK.roman, tguard: ACTS_FOLK.tguard, shepherd: F('man', '#a88a5a', '#846a42', { gown: 0, wrap: '#d9cba6', band: '#6b4a30' }), shepherd2: F('brother2', '#7f7a5a', '#625e44', { gown: 0 }), magus1: F('elder', '#6f3f8f', '#532e6d', { turban: '#f0c46a', wrap: undefined, sash: '#f0b451', edge: '#f4cf7d' }), magus2: F('ethiopian', '#2f8f8a', '#226c68', {}), magus3: F('man', '#b8433a', '#8f322b', { turban: '#f1ead8', sash: '#f0b451', edge: '#f4cf7d' }),
  farmer: F('man', '#b89a5f', '#927845', { gown: 0, turban: '#e6d8b4' }), mourner: F('woman', '#5f5a6f', '#484456', { wrap: '#8f8a9f', band: '#484456' }),
};
export const TWELVE = ['peter', 'andrew', 'james', 'john', 'philipg', 'bartholomew', 'levi', 'thomas', 'jamesalph', 'thaddaeus', 'simonz', 'judas'];

export function gospelStage(S, K) {
  if (!K?.g) throw new Error('gospelStage(S, K)：K 是 sets 收到的那个，要一起传');
  const { g } = K, A = actsStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, palm, sky, flat, jar, ridge, rock, bush, stars } = S, { tone, little, crowd, block, pillar, paving, holy, table, loaf, torch, matt } = A;
  const wrapN = (n, m) => ((n % m) + m) % m, GOLD = '#f0b451';
  const sunAt = (time, x) => (time === 'night' ? [x, 20, 13] : time === 'dusk' || time === 'dawn' ? [x, 146, 20] : [x, 12, 15]);

  // ── 光 ──
  const WARM = ['255,184,82', '255,204,112', '255,226,152', '255,244,206', '255,253,242'], COOL = ['196,214,255', '214,228,255', '232,240,255', '246,249,255', '255,255,255'];
  /** 一团立着的光。十几层由外到里、越里越亮，边是化开的；没有轮廓线，也没有像头和手的东西 */
  function light(x, y, now, { h = 104, lean = 0, bright = 1, a = 1, sleep = 0, to = null, grip = 1, to2 = null, grip2 = 1, c = WARM, w = 0.185 } = {}) {
    if (a <= 0.01 || h <= 1) return; const q = cl(sleep), br = Math.max(0, bright) * lerp(1, 0.6 + 0.1 * Math.sin(now * 1.1), q), H = h * lerp(1, 0.36, q) * (1 + 0.012 * Math.sin(now * 1.1)), W = h * lerp(w, 0.36, q);
    const ax = (u) => x + lean * h * 0.5 * Math.pow(cl(u), 1.5) + Math.sin(now * 0.75 + u * 2.4) * 0.018 * h * u * (1 - q);
    const wide = (u) => Math.pow(Math.max(0, 1 - Math.pow(u, 3.6)), 0.6) * lerp(1, 0.86, u) * (0.6 + 0.4 * Math.sin((Math.PI / 2) * Math.min(1, u * 2.6))); // 圆头、齐肩宽、往下略收
    fade(a, () => {
      glow(ax(0.5), y - H * 0.52, h * lerp(1.15, 0.8, q), 0.5 * br, c[1]);
      g.save(); g.translate(x, y); g.scale(1, 0.17); glow(0, 0, h * 0.72, 0.62 * br, c[2]); g.restore();
      for (let r = 0; r < 16; r++) { const k = r / 15, s = lerp(1.55, 0.3, k), hh = H * lerp(1.08, 0.78, k), y0 = y - H * 0.05 * k, L = [], R = []; for (let m = 0; m <= 16; m++) { const u = Math.sin((m / 16) * Math.PI / 2), e = wide(u) * W * s * (1 + 0.03 * Math.sin(now * 1.3 + u * 5 + r)); L.push([ax(u) - e, y0 - u * hh]); R.push([ax(u) + e, y0 - u * hh]); } poly([...L, ...R.reverse()], `rgba(${c[Math.min(4, Math.floor(k * 4.99))]},${cl(lerp(0.05, 0.27, k) * Math.min(1.25, br))})`); }
      for (const [u, m] of q > 0.5 ? [[0.45, 1.3]] : [[0.28, 0.6], [0.52, 0.7], [0.74, 0.55]]) { g.save(); g.translate(ax(u), y - H * u); g.scale(lerp(0.62, 1.7, q), 1); glow(0, 0, H * 0.3 * lerp(1, 1.4, q), m * cl(br), c[4]); g.restore(); }
      // 往上走的光点
      for (let n = 0; n < 9; n++) { const u = wrapN(RN[n + 3] + now * 0.05 * (1 - q * 0.6), 1); oval(ax(u) + (RN[n + 33] - 0.5) * W * 3.6, y - u * H * 1.25, 1.35, 1.35, `rgba(${c[3]},${0.85 * cl(br) * Math.sin(Math.PI * u)})`); }
      for (const [t, k] of [[to, cl(grip)], [to2, cl(grip2)]]) if (t && k > 0.02) {
        const sx = ax(0.62), sy = y - H * 0.62, ex = lerp(sx, t[0], k), ey = lerp(sy, t[1], k), mx = (sx + ex) / 2, my = Math.min(sy, ey) + Math.abs(ey - sy) * 0.3 - 5, P = Array.from({ length: 11 }, (_, i) => { const u = i / 10; return [(1 - u) ** 2 * sx + 2 * u * (1 - u) * mx + u * u * ex, (1 - u) ** 2 * sy + 2 * u * (1 - u) * my + u * u * ey]; }), dx = ex - sx, dy = ey - sy, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
        for (const [s, al, col] of [[1, 0.22, c[1]], [0.66, 0.34, c[2]], [0.34, 0.75, c[4]]]) { const e = (i) => h * 0.085 * s * lerp(1, 0.4, i / 10); poly([...P.map(([a0, b0], i) => [a0 + nx * e(i), b0 + ny * e(i)]), ...P.map(([a0, b0], i) => [a0 - nx * e(i), b0 - ny * e(i)]).reverse()], `rgba(${col},${al * cl(br)})`); }
        glow(ex, ey, h * 0.19, 0.95 * cl(br), c[3]);
      }
    });
  }
  const jesus = (x, y, now, o = {}) => light(x, y, now, o);
  const babe = (x, y, now, { k = 1, a = 1 } = {}) => fade(a, () => { const b = 1 + 0.05 * Math.sin(now * 1.5); glow(x, y, 62 * k * b, 0.7, WARM[1]); g.save(); g.translate(x, y); g.scale(1.45, 1); glow(0, 0, 15 * k * b, 1, WARM[3]); glow(0, 0, 10 * k * b, 1, WARM[4]); g.restore(); for (let n = 0; n < 6; n++) { const u = wrapN(RN[n + 13] + now * 0.07, 1); oval(x + (RN[n + 23] - 0.5) * 34 * k, y - u * 40 * k, 1.1, 1.1, `rgba(${WARM[3]},${0.9 * Math.sin(Math.PI * u)})`); } });
  const angel = (x, y, now, { a = 1, h = 118, bright = 1 } = {}) => { if (a <= 0.01) return; fade(a, () => { const q = g.createLinearGradient(0, y - h * 2.6, 0, y - h * 0.1), al = 0.12 * cl(bright); q.addColorStop(0, 'rgba(226,236,255,0)'); q.addColorStop(0.5, `rgba(236,242,255,${al})`); q.addColorStop(0.72, `rgba(236,242,255,${al * 0.7})`); q.addColorStop(1, 'rgba(236,242,255,0)'); for (const k of [1.25, 1, 0.75, 0.5]) poly([[x - 9 * k, y - h * 2.6], [x + 9 * k, y - h * 2.6], [x + h * 0.25 * k, y - h * 0.1], [x - h * 0.25 * k, y - h * 0.1]], q); }); light(x, y, now, { a, h, bright, c: COOL, w: 0.15 }); };
  /** 光的鸽子，头朝下落下来；(x, y) 是身子 */
  const dove = (x, y, k = 1, now = 0, a = 1) => fade(a, () => { glow(x, y, 54 * k, 0.75, '255,246,220'); put(x, y, k, () => { const f = Math.sin(now * 4) * 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 3, 0); g.quadraticCurveTo(s * 16, -20 - f, s * 33, -16 - f); g.quadraticCurveTo(s * 27, -8 - f * 0.6, s * 21, -5); g.quadraticCurveTo(s * 13, 3, s * 3, 7); g.closePath(); g.fillStyle = '#fffaf0'; g.fill(); } poly([[-4, -8], [-9, -22], [0, -18], [9, -22], [4, -8]], '#f3e8d0'); oval(0, 1, 6, 11, '#fffdf6'); oval(0, 13, 4.4, 4.8, '#fffdf6'); poly([[-1.6, 17], [1.6, 17], [0, 21]], '#e0a040'); }); });

  // ── 零件 ──
  /** 撒开的网：中点 (x, y)，半径 r；open 0 收成一条 → 1 张圆 */
  const net = (x, y, r, open = 1, now = 0, c = '#8a7458') => { const n = 11, w = r * lerp(0.25, 1, open), h = r * lerp(1, 0.42, open), at = (i, k) => { const t = (i / n) * 6.283; return [x + Math.cos(t) * w * k + Math.sin(now * 2 + i) * 1.4 * k, y + Math.sin(t) * h * k + (1 - k) * -r * 0.35]; }; for (let i = 0; i < n; i++) limb([at(i, 0.04), at(i, 0.5), at(i, 1)], c, 1); for (const k of [0.3, 0.55, 0.78, 1]) limb(Array.from({ length: n + 1 }, (_, i) => at(i, k)), c, k === 1 ? 2.2 : 1); for (let i = 0; i < n; i++) { const [u, m] = at(i, 1); oval(u, m, 2.4, 2.4, '#5a4a40'); } };
  const netHeap = (x, y, k = 1, time = 'day') => put(x, y, k, () => { const c = tone('#9a8462', time), d = tone('#6f5c44', time); poly([[-40, 0], [-30, -11], [-12, -17], [8, -14], [26, -18], [40, -6], [44, 0]], c); for (let n = 0; n < 9; n++) { limb([[-36 + n * 9, -1], [-26 + n * 8, -13 + (n % 3) * 2]], d, 1); limb([[-30 + n * 9, -12 + (n % 2) * 4], [-20 + n * 8, -1]], d, 1); } for (let n = 0; n < 5; n++) oval(-32 + n * 17, -1, 2.8, 2.8, tone('#e0b478', time)); });
  const fish = (x, y, k = 1, rot = 0, c = '#a9bcc4') => put(x, y, k, () => { poly([[-9, 0], [-18, -6], [-16, 0], [-18, 6]], '#7f97a2'); oval(0, 0, 12, 5, c); oval(1, 1.8, 9, 2.4, '#e6ecea'); limb([[-3, -4.6], [3, -7], [5, -4]], '#7f97a2', 1.6); oval(8, -1, 1.1, 1.1, '#2a2430'); }, rot);
  const basket = (x, y, k = 1, { fish: f = 0, loaf: l = 0, time = 'day' } = {}) => put(x, y, k, () => { for (let n = 0; n < f; n++) fish(-9 + (n % 4) * 6, -21 - (n % 3) * 3, 0.7, -0.6 + (n % 3) * 0.5); for (let n = 0; n < l; n++) loaf(-10 + (n % 3) * 10, -17 - Math.floor(n / 3) * 6, 0.72); poly([[-21, -20], [21, -20], [15, 0], [-15, 0]], tone('#b98a4e', time)); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) limb([[-15 + n * 5.4 + (r % 2) * 2.6, -16 + r * 6], [-12 + n * 5.4 + (r % 2) * 2.6, -13 + r * 6]], tone('#8a6234', time), 1.7); limb([[-21, -20], [21, -20]], tone('#d9ae6c', time), 3); });
  const basin = (x, y, k = 1, now = 0) => put(x, y, k, () => { poly([[-26, -13], [26, -13], [17, 0], [-17, 0]], '#b8743f'); oval(0, -13, 26, 6, '#8a4f2a'); oval(0, -12.6, 22, 4.4, '#7fb0bd'); limb([[-10 + Math.sin(now) * 3, -13], [4 + Math.sin(now) * 3, -13]], 'rgba(255,255,255,.7)', 1.2); });
  const towel = (x, y, k = 1) => put(x, y, k, () => { poly([[-14, 0], [-12, -9], [14, -9], [16, 0]], '#f4ecd9'); limb([[-13, -4.6], [15, -4.6]], '#d6cab0', 1.4); limb([[8, -9], [9, 0]], '#4f7ab0', 1.6); });
  const cup = (x, y, k = 1, wine = 1) => put(x, y, k, () => { poly([[-7, -17], [7, -17], [4.6, -8], [1.6, -6], [1.6, -2], [5, 0], [-5, 0], [-1.6, -2], [-1.6, -6], [-4.6, -8]], '#a8683c'); oval(0, -17, 7, 2, wine ? '#6d2234' : '#5a3a28'); limb([[-6, -13], [6, -13]], '#e0b478', 1.3); });
  /** 橄榄树：扭着的老树干，银绿的叶子 */
  const olive = (x, y, k = 1, now = 0, time = 'day') => put(x, y, k, () => { const t = tone('#6f5c50', time), d = tone('#54443c', time); poly([[-17, 0], [-9, -20], [-14, -44], [-30, -66], [-23, -70], [-6, -50], [0, -72], [7, -72], [5, -48], [24, -70], [30, -64], [12, -40], [10, -18], [18, 0]], t); limb([[-6, -2], [0, -24], [-5, -44]], d, 3); limb([[8, -3], [4, -22], [6, -40]], d, 2.4); for (const [u, w, r, c] of [[-34, -80, 24, '#5f7560'], [32, -80, 25, '#5f7560'], [-6, -98, 29, '#7d9378'], [-24, -92, 21, '#72886e'], [20, -95, 22, '#8aa084'], [2, -78, 21, '#6a8068']]) oval(u + Math.sin(now * 0.7 + u) * 1.2, w, r * 1.15, r * 0.8, tone(c, time)); for (let n = 0; n < 22; n++) { const u = -48 + RN[n + 5] * 96, w = -112 + RN[n + 45] * 44; limb([[u, w], [u + 6, w - 2.4]], tone('#a9bba0', time), 2); } });
  const rooster = (x, y, k = 1, now = 0, crow = 0) => put(x, y, k, () => { for (const u of [-2, 4]) limb([[u, -10], [u, 0], [u + 4, 0]], '#d9a03f', 1.8); for (const [u, w, c] of [[-24, -34, '#2f5f5a'], [-28, -27, '#3f7f6a'], [-26, -20, '#2a4a50']]) { g.beginPath(); g.moveTo(-8, -18); g.quadraticCurveTo(-18, w - 6, u, w); g.quadraticCurveTo(-16, w + 6, -7, -13); g.fillStyle = c; g.fill(); } oval(0, -17, 12, 9, '#a8502c'); const hx = lerp(13, 11, crow), hy = lerp(-32, -39, crow); poly([[2, -24], [hx - 4, hy], [hx + 4, hy + 2], [12, -14]], '#d98a3c'); oval(hx, hy, 5, 5, '#d98a3c'); poly(crow > 0.4 ? [[hx + 3, hy - 4], [hx + 11, hy - 9], [hx + 5, hy - 1], [hx + 11, hy - 3], [hx + 3, hy + 2]] : [[hx + 4, hy - 2], [hx + 11, hy + 1], [hx + 4, hy + 2]], '#f0c04a'); for (const u of [-4, 0, 4]) oval(hx + u, hy - 6 + Math.abs(u) * 0.3, 2.4, 3.2, '#c8362f'); oval(hx + 4, hy + 6, 2, 3.4, '#c8362f'); poly([[-8, -20], [6, -20], [-2, -10]], '#7a3420'); });
  const coins = (x, y, n = 6, k = 1, w = 40, seed = 0) => { for (let q = 0; q < n; q++) { const u = x + (RN[q + seed + 70] - 0.5) * w * k, m = y + RN[q + seed + 90] * 7 * k; oval(u, m + 0.8, 3.6 * k, 1.8 * k, '#8a6a34'); oval(u, m, 3.6 * k, 1.7 * k, q % 3 ? '#e3c069' : '#d5d9dc'); } };
  /** 木马槽，底边中点；light 0–1 里面那一点光 */
  const manger = (x, y, k = 1, now = 0, { light: q = 1 } = {}) => put(x, y, k, () => { for (const f of [-1, 1]) { limb([[f * 26, 0], [f * 10, -26]], '#6b4a32', 5); limb([[f * 12, 0], [f * 28, -26]], '#7d5a3c', 5); } for (let n = 0; n < 15; n++) limb([[-28 + n * 4, -30], [-33 + n * 4.8, -40 - RN[n] * 7]], n % 2 ? '#e2b95c' : '#c99a3e', 2); if (q > 0.02) babe(0, -40, now, { a: q }); poly([[-34, -34], [34, -34], [26, -16], [-26, -16]], '#8a6442'); limb([[-34, -34], [34, -34]], '#b98a5a', 3); limb([[-30, -25], [30, -25]], '#6b4a32', 1.6); });
  /** 摊开的一件外衣，平放在地上 */
  const cloak = (x, y, k = 1, c = '#a86a4a', d = '#834e34') => put(x, y, k, () => { poly([[-44, 0], [-34, -9], [-10, -12], [16, -11], [38, -8], [46, 0], [20, 4], [-20, 4]], c); poly([[4, -11], [16, -11], [38, -8], [46, 0], [20, 4]], d); limb([[-42, 1], [-20, 4], [20, 4], [45, 1]], '#e8cf9a', 1.6); });
  /** 圣殿里的大幔子，上边中点 (x, y)，宽 w 高 h；torn 0–1 从上到下裂开 */
  const curtain = (x, y, w, h, now, torn = 0) => { const q = cl(torn), gap = (u) => (u < q ? (q - u) * w * 0.34 : 0); if (q > 0.02) glow(x, y + h * q * 0.4, w * 0.8, 0.7 * q, '255,240,200'); for (const f of [-1, 1]) { const P = [[x + f * w / 2, y]]; P.push([x + f * w / 2 + Math.sin(now * 0.7) * 2, y + h]); for (let m = 12; m >= 0; m--) { const u = m / 12; P.push([x + f * gap(u) + (q > 0.02 ? (m % 2 ? 2 : -2) : 0), y + h * u]); } poly(P, '#5b3a86'); for (let n = 0; n < 4; n++) { const u0 = 0.18 + n * 0.22; limb([[x + f * w * 0.5 * u0 + f * gap(0) * (1 - u0), y + 3], [x + f * w * 0.5 * (u0 + 0.02), y + h - 4]], n % 2 ? '#2f5f9f' : '#a83a4a', w * 0.045); } } for (const u of [0.05, 0.93]) limb([[x - w / 2, y + h * u], [x - gap(u), y + h * u]], GOLD, 3); for (const u of [0.05, 0.93]) limb([[x + gap(u), y + h * u], [x + w / 2, y + h * u]], GOLD, 3); limb([[x - w / 2 - 8, y - 2], [x + w / 2 + 8, y - 2]], '#d9a03f', 5); };
  const lampstand = (x, y, h, now, on = 1) => { limb([[x, y], [x, y - h]], '#8a6a3c', 3.6); limb([[x - 9, y], [x + 9, y]], '#8a6a3c', 4); limb([[x - 8, y - h], [x + 8, y - h]], '#a8844c', 4); oil(x, y - h - 2, 0.9, now, on); };
  /** 矮床 / 躺椅，中点 (x, y)；躺着的人自己画在 y - 20 */
  const couch = (x, y, w = 110, time = 'day', c = '#a34f45') => { for (const u of [-w / 2 + 5, w / 2 - 9]) box(x + u, y - 14, 6, 14, tone('#5f4230', time)); box(x - w / 2, y - 18, w, 8, tone('#7d5a3e', time), 2); box(x - w / 2 + 2, y - 24, w - 4, 8, tone(c, time), 3); box(x - w / 2 + 2, y - 31, 24, 10, tone('#ecdcb8', time), 4); };
  /** 湖上的渔船：(x, y) 吃水线中点，船头朝右，长约 290。crew 画在船里（前面的船帮会盖住小腿） */
  const boat = (x, y, k = 1, { sail = 0, oars = 0, rot = 0, now = 0, crew = null, time = 'day', wet = 0 } = {}) => put(x, y, k, () => {
    const w = (c) => mix(tone(c, time), '#26344a', wet * 0.3), M = BOAT.mast; limb([[M, -8], [M, -178]], w('#6b4530'), 6); limb([[-126, -44], [M, -172], [130, -42]], w('#5a3d2c'), 1.4);
    const t = -164, hh = lerp(9, 88, sail), b = (12 + Math.sin(now * 2) * 3) * sail; g.beginPath(); g.moveTo(M - 66, t); g.lineTo(M + 66, t); g.quadraticCurveTo(M + 66 + b, t + hh / 2, M + 60, t + hh); g.quadraticCurveTo(M + b, t + hh + 7 * sail, M - 60, t + hh); g.quadraticCurveTo(M - 66 + b, t + hh / 2, M - 66, t); g.fillStyle = w('#ecdcb8'); g.fill(); if (sail > 0.3) for (const u of [-33, 0, 33]) { g.beginPath(); g.moveTo(M + u, t); g.quadraticCurveTo(M + u + b, t + hh / 2, M + u * 0.92, t + hh + 2); g.strokeStyle = w('#cbb488'); g.lineWidth = 1.8; g.stroke(); } limb([[M - 70, t], [M + 70, t]], w('#6b4530'), 4.6);
    poly([[-144, -46], [-120, -24], [120, -24], [146, -50], [118, 0], [-118, 0]], w('#5a3a2a')); box(-132, -31, 58, 10, w('#a5764a'), 1); for (const u of [-34, 60]) box(u, -20, 40, 6, w('#a5764a'), 1); // 里面：船尾的平台、横板
    crew?.();
    poly([[-148, -50], [-122, -22], [0, -17], [122, -23], [150, -56], [138, -18], [110, 12], [70, 22], [-72, 22], [-112, 12], [-140, -14]], w('#8f5c3c')); limb([[-148, -50], [-122, -22], [0, -17], [122, -23], [150, -56]], w('#d0a066'), 5); for (let n = 0; n < 3; n++) limb([[-130 + n * 9, -9 + n * 9], [0, -5 + n * 9], [130 - n * 10, -10 + n * 9]], w('#6f432b'), 2); for (let n = 0; n < 12; n++) oval(-112 + n * 20, -11 + (n % 2) * 2, 1.5, 1.5, w('#5a3626'));
    if (oars > 0.02) for (const u of [-46, 24, 78]) { const q = Math.sin(now * 2.2) * 15, l = 1 - Math.max(0, Math.cos(now * 2.2)) * 0.25; limb([[u, -21], [u - 26 + q, lerp(-10, 36 * l, oars)]], w('#b98a5a'), 3.4); limb([[u - 20 + q * 0.8, lerp(-12, 26 * l, oars)], [u - 27 + q, lerp(-10, 38 * l, oars)]], w('#b98a5a'), 7); }
    limb([[-134, -34], [-158, 26]], w('#6b4530'), 5); poly([[-153, 10], [-165, 30], [-155, 34], [-146, 13]], w('#6b4530'));
  }, rot);

  // ── 整幅布景 ──
  const ripples = (y0, y1, now, time, a = 0.45, n = 36) => { for (let q = 0; q < n; q++) { const u = RN[q + 11], y = lerp(y0, y1, u * u), x = -800 + RN[q + 61] * 2200 + Math.sin(now * 0.6 + q) * 9; limb([[x, y], [x + 14 + u * 26, y]], time === 'night' ? `rgba(170,190,235,${a * 0.6})` : time === 'dusk' || time === 'dawn' ? `rgba(255,222,176,${a})` : `rgba(236,248,248,${a})`, 1.2 + u); } };
  const WATER = { day: '#4f9ab4', noon: '#4f9ab4', dawn: '#8f8aa8', dusk: '#8a5f7a', night: '#26345f' };
  /** 天、对岸的山、湖水；湖水从 y 开始往下 */
  const lakeBack = (v, now, time, { y = 172, sunX = 300, sunY = null, lit = 0, far = 3 } = {}) => {
    sky(time, v, now, { sun: sunY == null ? sunAt(time, sunX) : [sunX, sunY, 17], hills: null }); const col = WATER[time] ?? WATER.day;
    lens(v, 0.26, () => { ridge(y, 30, tone('#a0909a', time), 0.009, 2); ridge(y + 3, 15, tone('#8c8272', time), 0.016, 5); if (lit) for (let n = 0; n < 16; n++) oval(-260 + n * 58 + RN[n] * 30, y - 3 - RN[n + 9] * 6, 1.5, 1.5, `rgba(255,206,130,${lit})`); });
    lens(v, 0.4, () => { box(-1600, y, 3600, 900, col); box(-1600, y + 22, 3600, 900, mix(col, '#1d4a6a', time === 'night' ? 0.1 : 0.22)); ripples(y + 3, y + 52, now, time, 0.4, 30); const sx = (sunX - 200) * 0.6 + 200; if (time !== 'day' && time !== 'noon') for (let n = 0; n < 9; n++) { const w = (6 + n * 2.6) * (0.7 + 0.3 * Math.sin(now * 1.6 + n * 2)); limb([[sx - w, y + 4 + n * 5.4], [sx + w, y + 4 + n * 5.4]], time === 'night' ? `rgba(236,232,210,${0.5 - n * 0.04})` : `rgba(255,232,180,${0.75 - n * 0.06})`, 2); }
      for (let n = 0; n < far; n++) { const x = [70, 250, -60, 380][n % 4] + Math.sin(now * 0.1 + n) * 14, yy = y + 9 + (n % 3) * 7; put(x, yy, 0.17 + (n % 3) * 0.04, () => boat(0, 0, 1, { sail: n % 2 ? 1 : 0.9, now, time })); } });
  };
  function lake(v, now, { time = 'day', boat: b = 1, nets = 1, far = 3, lit = 0, sunX = 300 } = {}) {
    lakeBack(v, now, time, { far, lit, sunX }); const sand = tone('#d9bd8c', time), wetS = tone('#b3946a', time), wash1 = Math.sin(now * 0.8) * 4;
    lens(v, 0.8, () => { box(-1600, 206, 3600, 900, mix(WATER[time] ?? WATER.day, '#2b6786', time === 'night' ? 0.1 : 0.3)); ripples(208, 236, now, time, 0.5, 26); });
    lens(v, 1, () => {
      const edge = (x) => 231 + Math.sin(x * 0.012 + 1) * 4 + Math.sin(x * 0.031) * 1.6, line = (o) => { const q = []; for (let x = -1500; x <= 1900; x += 25) q.push([x, edge(x) + o]); return q; };
      if (b) boat(LAKE.boat, 222, 1, { now, time, rot: -0.035 });
      poly([...line(-4 + wash1 * 0.6), [1900, 1300], [-1500, 1300]], wetS); limb(line(-4 + wash1 * 0.6), time === 'night' ? 'rgba(190,206,240,.5)' : 'rgba(255,250,236,.85)', 2.6); poly([...line(5), [1900, 1300], [-1500, 1300]], sand);
      for (let n = 0; n < 60; n++) { const x = -700 + RN[n] * 1800, y = 246 + RN[n + 70] * 60; oval(x, y, 3 + RN[n + 130] * 6, 1.8 + RN[n + 130] * 1.6, tone(['#b8996e', '#8f7f74', '#c9ae82'][n % 3], time)); }
      if (nets) { const x = LAKE.nets; for (const u of [-54, 0, 54]) limb([[x + u, 246], [x + u, 158]], tone('#6b4a32', time), 5); limb([[x - 60, 162], [x + 60, 162]], tone('#7d5a3e', time), 3.4); for (const f of [-54, 0]) { const c = tone('#8f7a5a', time), dn = (t) => 200 + Math.sin(t * Math.PI) * 16 + Math.sin(now + f) * 1; for (let n = 0; n <= 9; n++) { const t = n / 9; limb([[x + f + t * 54, 162], [x + f + t * 54, dn(t)]], c, 1); } for (let r = 1; r < 7; r++) limb(Array.from({ length: 10 }, (_, n) => [x + f + n * 6, lerp(162, dn(n / 9), r / 6)]), c, 1); } }
      if (b) limb([[232, 196], [214, 250]], tone('#8a6a48', time), 2.2);
    });
  }
  function afloat(v, now, { storm = 0, time = 'day', sail = 0, oars = 0, coast = 0, crew = null, walk = null, x = 200, rot = 0, bail = 0 } = {}) {
    A.voyage(v, now, { storm, time, coast }); const bob = Math.sin(now * (0.9 + storm)) * (2 + 9 * storm), r = rot + Math.sin(now * (0.7 + storm * 0.8)) * (0.012 + 0.12 * storm);
    lens(v, 1, () => { boat(x, 212 + bob, 1, { sail, oars, rot: r, now, time, crew, wet: storm }); walk?.(); A.swell(now, storm * 0.8, time); if (storm > 0.45) for (let n = 0; n < 12; n++) { const u = wrapN(now * 0.7 + n * 0.083, 1); oval(x - 150 + (n % 4) * 14 + u * 60, 200 - Math.sin(u * Math.PI) * (30 + (n % 5) * 14), 3.4 * (1 - u) + 0.6, 3.4 * (1 - u) + 0.6, `rgba(226,240,246,${0.8 * storm * (1 - u)})`); } });
  }
  const BAS = '#8f8580', BASD = '#6d6462';
  /** 黑石（玄武岩）墙，迦百农的房子 */
  const stones = (x, y, w, h, time, seed = 0) => { const a = tone(BAS, time); box(x, y, w, h, a); const cols = Math.max(1, Math.round(w / 27)), rows = Math.max(1, Math.round(h / 17)), cw = w / cols, rh = h / rows; for (let r = 0; r < rows; r++) for (let n = 0; n < cols; n++) { const q = RN[(n * 7 + r * 13 + seed) % 590]; if (q > 0.35) box(x + n * cw + 1.4 + (r % 2 ? 2 : 0), y + r * rh + 1.4, cw - 4.4, rh - 3, tone(q > 0.75 ? '#a0958e' : q > 0.55 ? '#837875' : '#988d86', time), 3); } };
  const townBack = (v, now, time, lit = 0, hasLake = 1) => { if (hasLake) lakeBack(v, now, time, { y: 164, sunX: 70, far: 2 }); else sky(time, v, now, { sun: sunAt(time, 70), hills: [tone('#a5a08c', time), tone('#94936a', time)], y: 180 }); lens(v, 0.55, () => { box(-1600, 200, 3600, 900, tone('#b59c78', time)); for (let n = -12; n < 20; n++) { if (n > -2 && n < 2) continue; const x = n * 66, h = 34 + RN[n + 40] * 24; box(x, 208 - h, 60, h, tone(n % 2 ? '#978b84' : '#857a76', time)); box(x + 44, 208 - h, 16, h, tone('#6d6462', time)); box(x - 3, 204 - h, 66, 6, tone('#b9a68a', time), 1); box(x + 14, 194 - h + 20, 9, 11, mix(tone('#3c3230', time), '#ffcb78', lit * (n % 3 ? 1 : 0.2)), 1); } for (const x of [-90, 150, 420]) palm(x, 210, 0.7, now); }); };
  function town(v, now, { time = 'day', open = 0, lit = 0, crowd: cr = 0, lake: hasLake = 1 } = {}) {
    townBack(v, now, time, lit, hasLake);
    lens(v, 0.8, () => { box(-1600, 216, 3600, 900, tone('#b8a07c', time)); if (cr) crowd(-160, 130, 220, Math.round(cr), now, { k: 0.95, time, seed: 12, spread: 8, face: 1 }); });
    lens(v, 1, () => {
      flat(230, tone('#c2a983', time)); for (let n = 0; n < 60; n++) oval(-800 + RN[n] * 2000, 236 + RN[n + 60] * 70, 9 + RN[n + 90] * 12, 2 + RN[n + 90] * 1.4, tone(n % 2 ? '#ab9270' : '#a08f80', time));
      const D = TOWN.door, hole = mix(tone('#3a2f2c', time), '#ffc874', lit); stones(118, 66, 330, 170, time, 5); box(110, 54, 346, 14, tone('#b9a68a', time), 2); for (let n = 0; n < 12; n++) limb([[126 + n * 29, 60], [126 + n * 29, 72]], tone('#6b4a32', time), 5);
      box(D - 40, 112, 80, 124, tone('#6d6462', time), 2); box(D - 46, 104, 92, 13, tone('#a89c92', time), 2); box(D - 29, 120, 58, 116, hole); if (lit) glow(D, 178, 120, 0.5 * lit * Math.max(0.3, open)); const dw = 58 * (1 - open) + 5; box(D - 29, 120, dw, 116, tone('#8a6040', time)); for (let n = 1; n < 4; n++) if (dw > 20) limb([[D - 29 + (dw * n) / 4, 122], [D - 29 + (dw * n) / 4, 234]], tone('#64432c', time), 1.6);
      for (const x of [150, 330, 392]) { box(x, 108, 22, 24, tone('#5a5150', time), 1); box(x + 3, 111, 16, 18, hole); if (lit) glow(x + 11, 120, 34, 0.4 * lit); } for (let n = 0; n < 3; n++) box(D - 44 - n * 5, 232 + n * 5, 88 + n * 10, 6, tone(['#a89c92', '#978b84', '#857a76'][n], time), 1);
      stones(-420, 96, 210, 140, time, 60); box(-428, 86, 226, 12, tone('#b9a68a', time), 2); box(-300, 150, 40, 86, hole); stones(620, 90, 260, 146, time, 90); box(612, 80, 276, 12, tone('#b9a68a', time), 2); jar(420, 238, 1.05, tone('#b8683c', time)); jar(440, 240, 0.8, tone('#a85c34', time)); limb([[146, 236], [172, 236]], tone('#6b4a32', time), 6); palm(-160, 236, 1, now);
      if (lit && open > 0.3) poly([[D - 27, 238], [D + 27, 238], [D + 90, 320], [D - 90, 320]], `rgba(255,206,130,${0.25 * lit * open})`);
    });
  }
  function house(v, now, { time = 'day', hole = 0, crowd: cr = 0, lit = 0 } = {}) {
    townBack(v, now, time, lit); const dk = time === 'night' ? lerp(0.6, 0.25, lit) : 0.06, dm = (c) => mix(c, '#251c44', dk), T = HOUSE.roof, X0 = -96, X1 = 450, q = cl(hole), HX = HOUSE.hole, hw = 47 * q;
    lens(v, 1, () => {
      flat(236, tone('#c2a983', time)); box(X0, T + 12, X1 - X0, 200, dm('#d2ad82')); box(X0, 196, X1 - X0, 44, dm('#b0835c')); for (let n = 0; n < 26; n++) box(X0 + 10 + RN[n + 8] * 510, 84 + RN[n + 48] * 104, 17, 2.4, 'rgba(110,70,50,.15)', 1);
      // 门：外面的街，挤满的人
      const D = HOUSE.door; box(D - 38, 112, 76, 128, dm('#a37a55')); g.save(); g.beginPath(); g.rect(D - 30, 120, 60, 120); g.clip(); box(D - 30, 120, 60, 120, tone('#a9cdd2', time)); box(D - 30, 196, 60, 44, tone('#c2a983', time)); box(D - 30, 160, 26, 40, tone(BAS, time)); if (cr > 0.02) for (let n = 0; n < 9; n++) little(D - 30 + (n % 4) * 18 + (n > 3 ? 8 : 0), 246 + (n > 3 ? 10 : 0) + (1 - cl(cr)) * 90, 2.2 + (n > 3 ? 0.3 : 0), tone(['#8a9a8f', '#a86a7a', '#c9b48a', '#5a8a94', '#b98a4a'][n % 5], time), { face: 1, wrap: n % 2 ? tone('#e6dcc4', time) : null, skin: tone('#94603d', time) }); g.restore(); if (time !== 'night') poly([[D - 28, 240], [D + 28, 240], [D + 120, 300], [D + 10, 300]], 'rgba(255,240,200,.16)');
      // 窗、壁龛、柜子
      box(352, 106, 34, 34, dm('#a37a55'), 2); box(357, 111, 24, 24, tone('#a9cdd2', time)); for (const u of [365, 373]) limb([[u, 111], [u, 135]], dm('#6b4a32'), 2); box(100, 116, 34, 26, dm('#8a6246'), 3); jar(110, 141, 0.55, dm('#b8683c')); jar(124, 141, 0.44, dm('#d9a35c')); oil(286, 128, 0.9, now, lit); box(272, 129, 28, 4, dm('#7d5a3e'), 1); jar(420, 240, 1.2, dm('#b8683c')); jar(398, 240, 0.9, dm('#a85c34'));
      box(X0, 240, X1 - X0, 60, dm('#a5805c')); limb([[X0, 240], [X1, 240]], dm('#c9a070'), 2); for (let n = 0; n < 8; n++) limb([[X0 + 30 + n * 70, 243], [X0 + (30 + n * 70) * 1.14 - 26, 298]], 'rgba(70,40,34,.16)', 1.4); poly([[96, 243], [330, 243], [352, 262], [78, 262]], dm('#a8604a')); limb([[90, 247], [336, 247]], dm('#e8c07a'), 1.5); limb([[80, 259], [350, 259]], dm('#e8c07a'), 1.5);
      if (q > 0.02 && time !== 'night') { poly([[HX - hw, T + 14], [HX + hw, T + 14], [HX + hw * 1.5, 262], [HX - hw * 1.5, 262]], `rgba(255,244,206,${0.34 * q})`); glow(HX, T + 20, 80 * q, 0.5 * q, '255,244,206'); }
      // 屋顶：梁、芦苇、泥
      for (const [a, b] of [[X0 - 14, HX - hw], [HX + hw, X1 + 14]]) if (b > a) { box(a, T, b - a, 9, tone('#c8aa80', time), 2); box(a, T + 7, b - a, 6, tone('#a58a50', time)); for (let x = a + 4; x < b - 2; x += 7) limb([[x, T + 8], [x + 3, T + 12]], tone('#7d6838', time), 1.2); }
      for (let n = 0; n < 13; n++) { const x = X0 + 14 + n * 42; if (Math.abs(x - HX) > hw - 2) { oval(x, T + 18, 6, 6, dm('#6b4a32')); oval(x - 1, T + 17, 4, 4, dm('#8a6442')); } } if (q > 0.05) { for (const f of [-1, 1]) for (let n = 0; n < 5; n++) limb([[HX + f * hw, T + 6 + n * 2], [HX + f * (hw - 6 - RN[n + 3] * 9), T + 11 + n * 3]], tone(n % 2 ? '#a58a50' : '#7d6838', time), 1.8); for (let n = 0; n < 7; n++) oval(HX - 66 - n * 7, T - 2 - RN[n] * 6, 8, 4, tone(n % 2 ? '#b8996e' : '#a58a50', time)); }
      for (const f of [X0 - 14, X1 - 2]) { stones(f, T + 12, 16, 190, time, 3); } box(X0 - 18, T - 12, 14, 24, tone('#a0958e', time), 2); box(X1 + 2, T - 2, 12, 14, tone('#a0958e', time), 2);
      for (let n = 0; n < 10; n++) { const x = X1 + 14 + n * 11, y = T + 2 + n * 19.4; box(x, y, 12, 240 - y, tone(n % 2 ? '#8f8580' : '#9a8f88', time)); box(x, y, 12, 3, tone('#bdb0a4', time)); }
    });
  }
  function synagogue(v, now, { time = 'day', seated = 7, lit = 0 } = {}) {
    const nt = time === 'night' ? 0.55 : time === 'dusk' ? 0.28 : 0, dm = (c) => mix(c, '#251c44', nt); wash([dm('#a08c84'), dm('#bfa793'), dm('#d3bb9d')], -120, 220);
    lens(v, 0.78, () => {
      for (let r = 0; r < 11; r++) { limb([[-1500, -40 + r * 24], [1900, -40 + r * 24]], 'rgba(90,60,54,.16)', 1.4); for (let n = -22; n < 30; n++) limb([[n * 66 + (r % 2) * 33, -40 + r * 24], [n * 66 + (r % 2) * 33, -16 + r * 24]], 'rgba(90,60,54,.12)', 1.4); }
      for (let n = -7; n < 12; n++) { const x = n * 138 + 62; box(x - 19, 32, 38, 52, dm('#8f7a70'), 2); box(x - 14, 37, 28, 42, time === 'night' ? '#26346a' : time === 'dusk' ? '#eaa36c' : '#d4e6e0'); limb([[x - 23, 86], [x + 23, 86]], dm('#e2cda8'), 5); }
      box(-1500, 104, 3400, 7, dm('#a88a6a')); for (let n = -30; n < 40; n++) poly([[n * 46, 104], [n * 46 + 11, 94], [n * 46 + 22, 104]], dm(n % 2 ? '#a5564a' : '#4f7f86'));
      // 放经卷的柜子，挂着幔子
      box(168, 72, 92, 128, dm('#8a6442'), 2); poly([[160, 74], [214, 44], [268, 74]], dm('#a87c50')); limb([[160, 74], [268, 74]], dm(GOLD), 3); box(178, 84, 72, 112, dm('#4f3d6f')); for (let n = 0; n < 7; n++) limb([[183 + n * 10.4, 86], [182 + n * 10.6, 194]], dm('#3b2d55'), 2.6); limb([[178, 186], [250, 186]], dm(GOLD), 3); oil(214, 66, 1, now, Math.max(0.6, lit));
    });
    lens(v, 0.92, () => { for (let r = 0; r < 2; r++) { box(-1500, 180 + r * 19, 3400, 60, dm(r ? '#a89484' : '#94827a')); limb([[-1500, 181 + r * 19], [1900, 181 + r * 19]], dm('#cdb9a4'), 2.4); } const Q = ['elder', 'man2', 'scribe', 'man', 'scribe2', 'zebedee', 'brother', 'elder', 'man2'], PX = [-62, -20, 24, 66, 108, 286, 330, 374, 416]; const order = [4, 5, 2, 6, 3, 7, 1, 8, 0]; for (const n of order.slice(0, Math.min(9, Math.round(seated)))) person(Q[n], PX[n], 200 + (n % 2) * 3, { k: 0.74, face: n > 4 ? -1 : 1, sit: 1, seat: 22, breath: Math.sin(now * 1.2 + n) * 0.6, nod: 0.05 * (n % 3) }); });
    lens(v, 1, () => { paving(226, mix('#b39c86', '#251c44', nt), 'day', 76); if (nt < 0.5) for (const x of [-60, 180, 420]) poly([[x, 232], [x + 40, 232], [x + 4, 310], [x - 60, 310]], 'rgba(255,240,206,.16)'); for (const x of [-150, 20, 384, 560, 740, -330]) pillar(x, 236, 260, 28, dm('#d8c4a8'));
      const x = SYN.stand + 44; box(x - 22, 198, 44, 42, dm('#8a6442'), 2); poly([[x - 28, 200], [x + 28, 192], [x + 28, 185], [x - 28, 193]], dm('#a87c50')); A.scroll(x, 184, 0.8, 1, -0.14); });
  }
  function hillside(v, now, { time = 'day', crowd: cr = 40, lake: hasLake = 1, sit = 1, flowers = 1, sunX = 90, sunY = null } = {}) {
    if (hasLake) lakeBack(v, now, time, { y: 160, sunX, sunY, far: 3 }); else sky(time, v, now, { sun: sunAt(time, sunX) });
    lens(v, 0.6, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 204 - 12 * Math.sin(x * 0.007 + 2) - Math.max(0, x - 320) * 0.12]); q.push([1900, 1100]); poly(q, tone('#a8a866', time)); for (let n = 0; n < 9; n++) bush(-560 + n * 140, 212, 0.6 + RN[n] * 0.3, tone('#7f9058', time)); });
    lens(v, 0.86, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 222 - (x > 60 ? Math.min(46, (x - 60) * 0.2) : 0) + Math.sin(x * 0.02) * 2]); q.push([1900, 1100]); poly(q, tone('#a3a95c', time)); if (cr > 0) crowd(-330, 190, 226, Math.round(cr), now, { k: 0.92, time, seed: 3, spread: 22, face: 1, sit }); });
    lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, HILL.y(x) + 2]); q.push([1900, 1300]); poly(q, tone('#b9b768', time)); for (let n = 0; n < 90; n++) { const x = -640 + RN[n] * 1640, y = HILL.y(x) + 5 + RN[n + 100] * 60, w = Math.sin(now * 1.2 + n) * 1.4; limb([[x, y], [x + w, y - 7 - RN[n + 50] * 5]], tone(n % 2 ? '#8f9a4c' : '#cfcb80', time), 1.8); if (flowers && n % 4 === 0) oval(x + 5 + w, y - 8, 2.3, 2.3, tone(n % 8 ? '#d9503f' : '#f3e6c0', time)); } rock(352, HILL.y(352) + 6, 1.1, tone('#b0a08a', time), tone('#8f806c', time)); rock(-40, 256, 0.9, tone('#b0a08a', time), tone('#8f806c', time)); });
  }
  function court(v, now, { time = 'day', stalls = 0, tipped = 0, crowd: cr = 14 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 60), hills: null });
    lens(v, 0.4, () => { box(-1500, 170, 3400, 400, tone('#dcc9a0', time)); holy(200, 176, 1.32, time); });
    lens(v, 0.66, () => { for (const [a, b] of [[-900, -80], [430, 1300]]) { box(a, 86, b - a, 14, tone('#cdbc98', time)); box(a, 76, b - a, 12, tone('#efe2c6', time)); box(a, 100, b - a, 108, tone('#a8957c', time)); for (let x = a + 14; x < b; x += 44) pillar(x, 210, 110, 13, '#f1e6cc', time); } box(-1500, 206, 3400, 900, tone('#dcc9a0', time)); if (cr) crowd(-220, 640, 208, Math.round(cr), now, { k: 0.72, time, seed: 51, spread: 10 }); });
    lens(v, 1, () => { paving(228, '#dfcca4', time, 82);
      if (stalls > 0.02) for (const [x, d] of [[60, 1], [330, -1], [-190, 1]]) { const t = cl(tipped) * 1.9 * d; put(x + d * 42 * cl(tipped), 238 - 10 * cl(tipped), 1, () => { box(-42, -36, 84, 7, tone('#a87c50', time), 2); for (const u of [-34, 30]) box(u, -30, 5, 30, tone('#6b4a32', time)); if (tipped < 0.15) { for (const u of [-26, -8, 14]) for (let n = 0; n < 4; n++) oval(u, -38 - n * 2.4, 5, 2, tone(n % 2 ? '#e3c069' : '#c49a44', time)); } }, t); if (tipped > 0.1) { coins(x + d * 40, 246, Math.round(16 * tipped), 1, 130, Math.abs(x) % 60); } }
      if (stalls > 0.02) for (const x of [138, 404]) { const o = cl(tipped); for (let r = 0; r < 2; r++) { box(x - 19, 240 - 25 * (r + 1), 38, 23, tone('#8a6a40', time), 2); box(x - 16, 243 - 25 * (r + 1), 32, 17, tone('#4a3828', time)); if (o < 0.5) for (const u of [-8, 7]) { oval(x + u, 254 - 25 * (r + 1), 5.6, 4, '#ece6da'); oval(x + u + 4, 250 - 25 * (r + 1), 2.6, 2.6, '#ece6da'); } for (let n = 0; n < 5; n++) limb([[x - 14 + n * 7, 243 - 25 * (r + 1)], [x - 14 + n * 7, 260 - 25 * (r + 1)]], tone('#c49a5c', time), 1.6); } if (o > 0.05) for (let n = 0; n < 5; n++) { const u = o * (0.6 + RN[n] * 0.5), f = Math.sin(now * 11 + n) * 5; put(x + (RN[n + 9] - 0.5) * 220 * u, 200 - 190 * u, 0.8, () => { oval(0, 0, 7, 3.4, '#f3eee2'); poly([[-2, 0], [2, -11 - f], [6, 0]], '#fffaf0'); }); } }
    });
  }
  function bethany(v, now, { time = 'day', lit = 0, fire = 0, open = 0 } = {}) {
    const nt = time === 'night' ? lerp(0.6, 0.3, lit) : time === 'dusk' ? 0.2 : 0, dm = (c) => mix(c, '#251c44', nt); sky(time, v, now, { sun: sunAt(time, 150), y: 180 }); lens(v, 0.6, () => { flat(196, tone('#a9a468', time)); for (const [x, k] of [[-120, 0.8], [70, 0.9], [170, 0.7], [280, 0.8]]) olive(x, 206, k, now, time); });
    lens(v, 1, () => {
      const W = [150], D = BETHANY.door; g.beginPath(); g.rect(-1600, -900, 3600, 1130); for (const x of W) { g.moveTo(x - 32, 158); g.lineTo(x - 32, 92); g.lineTo(x + 32, 92); g.lineTo(x + 32, 158); g.closePath(); } g.moveTo(D - 30, 230); g.lineTo(D - 30, 104); g.lineTo(D + 30, 104); g.lineTo(D + 30, 230); g.closePath(); g.fillStyle = dm('#e0bd90'); g.fill('evenodd');
      box(-1600, 200, D - 40 + 1600, 30, dm('#c08a62')); box(D + 40, 200, 1900, 30, dm('#c08a62')); for (let n = 0; n < 34; n++) box(-700 + n * 47, 20 + RN[n + 8] * 166, 16, 2.4, 'rgba(130,80,50,.13)', 1);
      box(-1600, -30, 3600, 34, dm('#8a5d3f')); for (let n = -16; n < 20; n++) box(n * 92 + 14, -30, 14, 46, dm('#6b452f'), 2);
      box(112, 156, 76, 7, dm('#f0d8ac'), 1); limb([[116, 90], [184, 90]], dm('#8a5d3f'), 6); for (const f of [-1, 1]) poly([[150 + f * 40, 92], [150 + f * 24, 92], [150 + f * 30 + Math.sin(now) * 1.4, 150], [150 + f * 41, 152]], dm('#6f9f8a')); box(D - 38, 96, 76, 9, dm('#8a5d3f'), 2); for (const f of [-1, 1]) box(D + f * 34 - 4, 100, 8, 130, dm('#8a5d3f')); if (open < 0.97) { const w = 60 * (1 - open); box(D - 30, 104, w, 126, dm('#9a6d47')); for (let n = 1; n < 4; n++) limb([[D - 30 + (w * n) / 4, 106], [D - 30 + (w * n) / 4, 228]], dm('#70492e'), 1.6); }
      box(232, 104, 76, 5, dm('#8a5d3f'), 1); for (let n = 0; n < 4; n++) jar(244 + n * 17, 104, 0.5 + (n % 2) * 0.12, dm(['#b8683c', '#d9a35c', '#8f5a4a'][n % 3])); for (let n = 0; n < 5; n++) { limb([[318 + n * 10, 16], [318 + n * 10, 40 + (n % 2) * 6]], dm('#8f7a4a'), 1.4); oval(318 + n * 10, 46 + (n % 2) * 6, 4, 6, dm(n % 2 ? '#d9cba6' : '#b8563f')); }
      box(-1600, 228, 3600, 900, dm('#b08a62')); limb([[-1600, 229], [1900, 229]], dm('#d2ab7c'), 2.6); for (let n = -14; n < 22; n++) limb([[n * 86, 232], [(n * 86 - 200) * 1.7 + 200, 340]], 'rgba(80,46,34,.15)', 1.5); poly([[70, 236], [318, 236], [342, 262], [46, 262]], dm('#4f7f7a')); for (const y of [241, 257]) limb([[66 - (y - 241), y], [322 + (y - 241), y]], dm('#f0d9a0'), 1.8);
      const o = BETHANY.oven; g.beginPath(); g.moveTo(o - 40, 232); g.quadraticCurveTo(o - 40, 160, o, 158); g.quadraticCurveTo(o + 40, 160, o + 40, 232); g.closePath(); g.fillStyle = dm('#c98a62'); g.fill(); g.beginPath(); g.moveTo(o - 19, 232); g.lineTo(o - 19, 212); g.arc(o, 212, 19, Math.PI, 0); g.lineTo(o + 19, 232); g.closePath(); g.fillStyle = '#3a2420'; g.fill(); if (fire > 0.02) blaze(o, 232, 28, 26 * fire, now, fire); jar(o + 54, 234, 1.1, dm('#b8683c')); jar(o + 74, 236, 0.8, dm('#a85c34'));
      for (const x of [212]) { limb([[x, 4], [x, 58]], dm('#4a332c'), 1.4); oil(x, 66, 1, now, lit); } if (time !== 'night') poly([[120, 232], [180, 232], [140, 300], [52, 300]], 'rgba(255,238,190,.16)');
    });
  }
  function supper(v, now, { lit = 1, wind = 0, guests = null, bread = 1, cup: cp = 1, time = 'night', table: tb = 1 } = {}) {
    A.upper(v, now, { time, lit, wind });
    lens(v, 1, () => { guests?.(); if (!tb) return; const y = 250; oval(200, y + 6, 196, 10, 'rgba(40,16,30,.28)'); for (const u of [34, 196, 356]) box(u, y - 18, 8, 22, '#5a3a2a'); poly([[22, y - 24], [378, y - 24], [392, y - 13], [8, y - 13]], '#a5764a'); box(8, y - 13, 384, 5, '#7d5436', 1); poly([[120, y - 24], [280, y - 24], [290, y - 10], [110, y - 10]], '#efe4cc'); limb([[111, y - 11], [289, y - 11]], '#5f7fa8', 1.6); if (bread > 0.02) fade(bread, () => { loaf(186, y - 16, 1.05); for (const u of [62, 92, 316, 344]) loaf(u, y - 16, 0.75); }); if (cp > 0.02) fade(cp, () => cup(222, y - 16, 1.1)); for (const u of [44, 118, 268, 300, 362]) cup(u, y - 17, 0.72); for (const u of [76, 140, 330]) { oval(u, y - 19, 12, 3, '#b8743f'); oval(u, y - 19.6, 9, 2, '#6f7f4a'); } oil(256, y - 18, 0.9, now, lit); });
  }
  function garden(v, now, { torches = 0, moon = 1, time = 'night' } = {}) {
    sky(time, v, now, { sun: moon ? [214, 22, 14] : null, hills: ['#262c5c', '#1f2450'], y: 176 });
    lens(v, 0.36, () => { box(-1500, 176, 3400, 600, '#1c2148'); box(-1500, 150, 1580, 40, '#343a6a'); for (let n = -34; n < 3; n++) box(n * 42, 142, 24, 10, '#343a6a'); holy(-30, 152, 0.62, 'night'); for (let n = 0; n < 7; n++) box(-250 + n * 46, 160, 5, 7, 'rgba(255,200,120,.6)'); });
    lens(v, 0.64, () => { box(-1500, 206, 3400, 900, '#232a4c'); for (const [x, k] of [[-250, 0.9], [-120, 0.75], [130, 0.8], [226, 0.7], [420, 0.9], [560, 0.8], [720, 0.9]]) olive(x, 214, k, now, 'night'); if (torches > 0.02) for (let n = 0; n < 8; n++) { const x = lerp(-420, 60, torches) + n * 24 - (n % 2) * 6, y = 214 + (n % 3) * 3; little(x, y, 1.3, '#2c2a4c', { face: 1, skin: '#6a4638', arm: 1, wrap: n % 2 ? '#4a4668' : null }); if (n % 2 === 0) torch(x + 9, y - 36, 0.6, now, 1); } });
    lens(v, 1, () => { flat(228, '#2a3152'); for (let n = 0; n < 70; n++) { const x = -640 + RN[n] * 1640, y = 232 + RN[n + 100] * 70; limb([[x, y], [x + Math.sin(now + n) * 1.2, y - 7]], n % 2 ? '#3d4a6a' : '#1f2644', 1.8); } if (moon) { oval(214, 246, 150, 12, 'rgba(190,206,255,.1)'); } olive(GARDEN.trees - 46, 236, 1.35, now, 'night'); olive(438, 234, 1.45, now, 'night'); const x = GARDEN.rock; poly([[x - 44, 242], [x - 38, 212], [x - 14, 198], [x + 20, 200], [x + 42, 218], [x + 50, 242]], '#575a80'); poly([[x + 6, 242], [x + 10, 200], [x + 20, 200], [x + 42, 218], [x + 50, 242]], '#43466a'); limb([[x - 36, 212], [x - 14, 199], [x + 18, 201]], '#8f94bd', 2.4); rock(-60, 250, 1, '#4d5076', '#3b3e60'); });
  }
  function praetorium(v, now, { time = 'dawn', crowd: cr = 26, chair = 1 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 40), hills: null });
    lens(v, 0.4, () => { box(-1500, 176, 3400, 500, tone('#c7a97c', time)); holy(20, 178, 0.7, time); for (let n = -14; n < 4; n++) block(n * 62 - 40, 200, 56, 24 + RN[n + 40] * 22, { time, seed: n + 30, dome: n % 4 === 0 }); });
    lens(v, 0.8, () => { const c = tone('#d8c6a6', time); box(150, -60, 1500, 280, c); box(140, -70, 1520, 14, tone('#efe2c8', time)); for (let n = 0; n < 9; n++) { const x = 250 + n * 118; g.beginPath(); g.moveTo(x - 24, 210); g.lineTo(x - 24, 92); g.arc(x, 92, 24, Math.PI, 0); g.lineTo(x + 24, 210); g.closePath(); g.fillStyle = tone('#6f5a58', time); g.fill(); } for (let n = 0; n < 9; n++) pillar(191 + n * 118, 214, 250, 26, '#f1e6cc', time); box(-1500, 210, 3400, 900, tone('#c9b189', time)); if (cr) crowd(-300, 120, 214, Math.round(cr), now, { k: 1.05, time, seed: 33, spread: 14, face: 1, arms: 0.2 }); });
    lens(v, 1, () => { paving(232, '#d2c0a0', time, 64); for (let n = 0; n < 4; n++) { box(208 - n * 12, PRAE.dais + n * 10, 1500, 40 - n * 10, tone(['#f0e4ca', '#e2d2b0', '#d2c09c', '#c2ae88'][n], time)); limb([[208 - n * 12, PRAE.dais + 1 + n * 10], [1700, PRAE.dais + 1 + n * 10]], tone('#fffaf0', time), 1.6); } if (chair) { const x = PRAE.seat, y = PRAE.dais, c = tone('#e9dcc2', time), d = tone('#c2ae88', time); box(x - 21, y - 29, 42, 8, c, 2); for (const u of [-1, 1]) limb([[x + u * 15, y - 22], [x - u * 15, y - 1]], d, 4.4); box(x + 14, y - 68, 7, 44, c, 2); limb([[x - 18, y - 44], [x + 17, y - 46]], tone(GOLD, time), 3.4); box(x - 20, y - 32, 38, 5, tone('#a83f3a', time), 2); } for (const x of [246, 398]) { limb([[x, PRAE.dais], [x, 74]], tone('#8a6a3c', time), 4); S.banner(x, 128, 48, tone('#a83f3a', time), now, 0.7); oval(x, 72, 6, 6, tone(GOLD, time)); } });
  }
  function skull(v, now, { dark = 0, time = 'day', posts = 1, crowd: cr = 10 } = {}) {
    const d = cl(dark), dm = (c) => mix(c, '#141330', d * 0.7); sky(time, v, now, { sun: d > 0.01 ? null : time === 'dusk' || time === 'dawn' ? [330, 146, 20] : [330, 20, 15], hills: null }); const low = time === 'dusk' || time === 'dawn', sy = low ? 146 : 20, sr = low ? 20 : 15; /* 天黑下来时太阳整个慢慢淡进天色里；不画黑圆，黑圆像眼睛 */ if (d > 0.01 && d < 0.98) lens(v, 0.14, () => { const a = 1 - d; glow(330, sy, 105, 0.6 * a * a, '255,226,160'); fade(a, () => oval(330, sy, sr, sr, mix('#ffeebd', '#c9946a', d))); }); A.dim(d * 0.74, '12,11,30'); if (d > 0.1) lens(v, 0.2, () => { for (let n = 0; n < 8; n++) oval(-240 + wrapN(n * 150 + now * 5, 1100), 6 + RN[n] * 70, 120, 17, `rgba(60,48,78,${0.34 * d})`); limb([[-1500, 176], [1900, 176]], `rgba(214,120,84,${0.4 * d})`, 5); });
    lens(v, 0.34, () => { box(-1500, 184, 3400, 600, dm('#b39a72')); box(-1500, 142, 1560, 50, dm('#d2b88c')); for (let n = -36; n < 2; n++) box(n * 42, 132, 25, 12, dm('#d2b88c')); box(36, 122, 34, 70, dm('#c2a679')); for (let n = 0; n < 3; n++) box(36 + n * 12, 114, 8, 10, dm('#c2a679')); });
    lens(v, 0.5, () => { const X = SKULL.hill; poly([[X - 260, 214], [X - 150, 178], [X - 74, 146], [X - 20, 136], [X + 46, 138], [X + 110, 158], [X + 190, 196], [X + 260, 214]], dm('#a08a68')); poly([[X + 20, 137], [X + 46, 138], [X + 110, 158], [X + 190, 196], [X + 260, 214], [X + 60, 214]], dm('#84714f')); if (posts > 0.02) fade(posts, () => { for (const [u, y, k] of [[-46, 142, 0.82], [8, 137, 1], [60, 142, 0.82]]) { const c = dm('#4a3830'); limb([[X + u, y + 4], [X + u, y - 46 * k]], c, 4 * k); limb([[X + u - 15 * k, y - 35 * k], [X + u + 15 * k, y - 35 * k]], c, 3.6 * k); } }); if (cr) crowd(X - 120, X + 130, 158, Math.round(cr), now, { k: 0.42, seed: 9, spread: 10, time: d > 0.5 ? 'night' : 'day' }); });
    lens(v, 0.76, () => { box(-1500, 212, 3400, 900, dm('#ad9468')); for (let n = 0; n < 12; n++) bush(-560 + n * 120, 216, 0.5 + RN[n] * 0.3, dm('#84854f')); });
    lens(v, 1, () => { flat(230, dm('#bfa577')); for (let n = 0; n < 46; n++) oval(-700 + RN[n] * 1800, 238 + RN[n + 60] * 66, 5 + RN[n + 90] * 13, 2 + RN[n + 90] * 2, dm(n % 2 ? '#a58b62' : '#d0b98d')); rock(-30, 248, 1.2, dm('#a08a72'), dm('#7f6c58')); rock(392, 250, 1.4, dm('#a08a72'), dm('#7f6c58')); });
  }
  const linenAt = (x, y, k = 1) => put(x, y, k, () => { poly([[-34, 0], [-31, -9], [28, -10], [33, 0]], '#f6efdf'); for (const u of [-20, -6, 9, 21]) limb([[u, -9], [u - 2, -1]], '#d3c8b0', 1.4); poly([[42, 0], [44, -9], [60, -9], [62, 0]], '#fbf6ea'); limb([[43, -4.4], [61, -4.4]], '#d3c8b0', 1.3); });
  function tomb(v, now, { time = 'dawn', open = 0, glow: q = 0, flowers = 1 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 60), hills: [tone('#a89a8c', time), tone('#96826e', time)], y: 184 });
    lens(v, 0.6, () => { flat(200, tone('#8f9a5f', time)); for (const [x, k] of [[-260, 0.9], [-130, 0.8], [-10, 0.95], [70, 0.7], [520, 0.9]]) olive(x, 210, k, now, time); });
    lens(v, 1, () => { const D = TOMB.door, st = tone('#c9b392', time), sd = tone('#a48e70', time); poly([[128, 236], [138, 150], [164, 96], [206, 60], [262, 40], [340, 34], [420, 14], [560, 20], [760, 60], [1000, 236]], st); poly([[340, 34], [420, 14], [560, 20], [760, 60], [1000, 236], [420, 236], [396, 120]], sd); for (let n = 0; n < 14; n++) limb([[160 + RN[n] * 330, 70 + RN[n + 20] * 100], [182 + RN[n] * 330, 76 + RN[n + 20] * 100]], 'rgba(100,76,56,.28)', 2); for (let n = 0; n < 6; n++) bush(200 + n * 62, 62 - (n % 3) * 12, 0.5, tone('#7f9058', time));
      box(D - 42, 138, 84, 98, tone('#8f7a60', time), 4); g.beginPath(); g.moveTo(D - 33, 236); g.lineTo(D - 33, 182); g.arc(D, 182, 33, Math.PI, 0); g.lineTo(D + 33, 236); g.closePath(); g.fillStyle = mix('#231b26', '#ffe9b4', q); g.fill(); if (q > 0.02) { glow(D, 186, 150, 0.75 * q, '255,240,200'); poly([[D - 33, 238], [D + 33, 238], [D + 60, 320], [D - 130, 320]], `rgba(255,240,200,${0.34 * q})`); }
      flat(234, tone('#a9a968', time)); box(D - 60, 234, 230, 7, tone('#8f7a60', time), 2); poly([[D - 50, 240], [D + 50, 240], [D + 6, 320], [D - 190, 320]], tone('#cdb68c', time)); for (let n = 0; n < 60; n++) { const x = -640 + RN[n] * 1640, y = 246 + RN[n + 100] * 60, u = Math.abs(x - (D - (y - 240) * 0.7)) > 80; if (!u) continue; limb([[x, y], [x + Math.sin(now + n) * 1.3, y - 8]], tone(n % 2 ? '#86904c' : '#c5c57a', time), 1.8); if (flowers && n % 3 === 0) oval(x + 4, y - 9, 2.4, 2.4, tone(['#d9503f', '#f3e6c0', '#a86aa8'][n % 9 / 3 | 0], time)); }
      const sx = D + 92 * cl(open); put(sx, 190, 1, () => { oval(2, 0, 47, 47, tone('#7f6c56', time)); oval(-1, 0, 45, 45, tone('#d6c3a2', time)); for (const [a, b] of [[-24, -18], [12, -26], [22, 8], [-14, 20], [-2, -2], [6, 28]]) limb([[a, b], [a + 9, b + 3]], tone('#a8926f', time), 2.2); limb([[-30, 26], [-12, 38]], tone('#a8926f', time), 2.4); }, cl(open) * 1.96);
    });
  }
  function vault(v, now, { glow: q = 1, linen = 1, night = 0 } = {}) {
    const dm = (c) => mix(c, '#17132a', cl(0.62 - q * 0.5 + night * 0.2)); wash([dm('#7a6a68'), dm('#94806f'), dm('#a89078')], -120, 220);
    lens(v, 1, () => { g.beginPath(); g.moveTo(-60, 240); g.quadraticCurveTo(-70, 20, 200, 6); g.quadraticCurveTo(470, 20, 460, 240); g.lineTo(1900, 240); g.lineTo(1900, -900); g.lineTo(-1600, -900); g.lineTo(-1600, 240); g.closePath(); g.fillStyle = dm('#5a4c4e'); g.fill(); for (let n = 0; n < 26; n++) limb([[-20 + RN[n] * 440, 40 + RN[n + 30] * 120], [RN[n] * 440, 46 + RN[n + 30] * 120]], 'rgba(60,44,44,.3)', 2);
      g.beginPath(); g.moveTo(84, VAULT.ledge); g.lineTo(84, 146); g.quadraticCurveTo(200, 84, 340, 146); g.lineTo(340, VAULT.ledge); g.closePath(); g.fillStyle = dm('#62524f'); g.fill(); box(70, VAULT.ledge, 286, 46, dm('#b39c82'), 2); box(70, VAULT.ledge, 286, 6, dm('#d8c4a6'), 2); if (linen > 0.02) fade(linen, () => linenAt(196, VAULT.ledge + 2, 1.15)); box(-1600, 240, 3600, 900, dm('#8a7566')); limb([[-1600, 241], [1900, 241]], dm('#b39c82'), 2.4); if (q > 0.02) { glow(212, 170, 200, 0.4 * q, '255,244,214'); poly([[-120, 60], [-120, 240], [170, 300], [40, 240]], `rgba(255,236,190,${0.16 * q})`); } });
  }
  function jordan(v, now, { time = 'day', torn = 0, wade = null, crowd: cr = 12, dove: dv = null } = {}) {
    sky(time, v, now, { sun: torn > 0.05 ? null : sunAt(time, 60), hills: [tone('#c2a58c', time), tone('#b08f6c', time)], y: 178 }); const q = cl(torn);
    if (q > 0.02) lens(v, 0.5, () => { const P = [[196, -150], [210, -96], [188, -58], [206, -18], [196, 14], [202, 44]], w = [70, 56, 44, 28, 14, 0]; glow(200, -40, 220 * q, 0.85 * q, '255,244,210'); for (const [s, c] of [[1.25, 'rgba(255,226,160,.6)'], [1, '#fff9e6']]) poly([...P.map(([x, y], i) => [x - w[i] * q * s, y * (y > 0 ? q : 1)]), ...P.map(([x, y], i) => [x + w[i] * q * s, y * (y > 0 ? q : 1) + 5]).reverse()], c); poly([[176, 0], [226, 0], [286, 230], [130, 230]], `rgba(255,246,214,${0.26 * q})`); });
    lens(v, 0.6, () => { box(-1500, 196, 3400, 900, tone('#c9a878', time)); for (let n = 0; n < 16; n++) bush(-520 + n * 78, 203, 0.62 + RN[n] * 0.4, tone(n % 2 ? '#7f9a58' : '#93a765', time)); if (cr) crowd(250, 620, 207, Math.round(cr), now, { k: 0.86, time, seed: 21, spread: 6, face: -1 }); });
    const w1 = tone('#6fa6a4', time), w2 = tone('#4f8890', time); lens(v, 1, () => { box(-1600, 212, 3600, 900, w1); ripples(214, 226, now, time, 0.5, 26); for (let n = 0; n < 8; n++) { const x = [330, 352, 372, 470, 560, 690, 780, 860][n]; for (let m = 0; m < 5; m++) limb([[x + m * 5, 216], [x + m * 6 + Math.sin(now + m + n) * 2, 176 - RN[n * 5 + m] * 20]], tone(m % 2 ? '#7f9a50' : '#5f7f48', time), 2.6); }
      if (dv) dove(dv[0], dv[1], dv[2] ?? 1, now); wade?.(); const fr = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 20) fr.push([x, JORDAN.water + Math.sin(x * 0.03 + now * 1.1) * 1.6]); fr.push([1900, 1300]); fade(0.93, () => poly(fr, w2)); ripples(228, 290, now, time, 0.5, 40);
      const c = tone('#d3b484', time); poly([[-1600, 230], [60, 230], [100, 237], [124, 250], [132, 270], [110, 1300], [-1600, 1300]], c); limb([[60, 230], [100, 237], [124, 250], [132, 270]], tone('#a88a5e', time), 3); for (let n = 0; n < 30; n++) oval(-560 + RN[n] * 640, 238 + RN[n + 40] * 56, 6 + RN[n + 80] * 9, 2.4, tone(n % 2 ? '#b8966a' : '#e3caa0', time)); for (const x of [-120, 84]) for (let m = 0; m < 6; m++) limb([[x + m * 5, 240 + m], [x - 6 + m * 7 + Math.sin(now * 0.9 + m) * 3, 186 - RN[m + 4] * 26]], tone(m % 2 ? '#8aa35a' : '#66824a', time), 3);
    });
  }
  function desert(v, now, { time = 'day', wind = 0 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 300), hills: [tone('#b89a86', time), tone('#a5805f', time)], y: 182 });
    lens(v, 0.5, () => { const c = tone('#c29a6c', time), d = tone('#a07a52', time); for (const [x, w, h] of [[-420, 200, 92], [-190, 150, 60], [330, 190, 104], [560, 170, 74], [820, 220, 96]]) { poly([[x - w, 206], [x - w * 0.6, 206 - h * 0.7], [x - w * 0.2, 206 - h], [x + w * 0.3, 206 - h * 0.9], [x + w * 0.7, 206 - h * 0.4], [x + w, 206]], c); poly([[x + w * 0.1, 206], [x + w * 0.1, 206 - h * 0.94], [x + w * 0.3, 206 - h * 0.9], [x + w * 0.7, 206 - h * 0.4], [x + w, 206]], d); } box(-1500, 200, 3400, 900, tone('#cfa876', time)); });
    lens(v, 1, () => { flat(228, tone('#d8b482', time)); for (let n = 0; n < 60; n++) oval(-760 + RN[n] * 1900, 234 + RN[n + 60] * 70, 5 + RN[n + 90] * 14, 1.8 + RN[n + 90] * 2, tone(n % 2 ? '#bd9666' : '#e6caa0', time)); for (const [x, k] of [[-30, 1.3], [16, 0.8], [386, 1.7], [-260, 1.6], [560, 1.2]]) rock(x, 244, k, tone('#b0906c', time), tone('#8d7052', time)); for (const x of [84, 344, -140]) for (let m = 0; m < 6; m++) limb([[x, 246], [x - 12 + m * 5, 230 - (m % 3) * 5]], tone('#94804c', time), 1.7); if (wind) S.dust(214, now, 0.2 * wind); });
  }
  function road(v, now, { time = 'day', wheat = 0, city = 0, sunX = 90 } = {}) {
    sky(time, v, now, { sun: sunAt(time, sunX), hills: [tone('#a5a08c', time), tone('#94936a', time)], y: 180 });
    lens(v, 0.5, () => { flat(196, tone('#b9b374', time)); if (city > 0.02) fade(city, () => { box(130, 150, 300, 50, tone('#d2b88c', time)); for (let n = 0; n < 7; n++) box(130 + n * 44, 142, 26, 10, tone('#d2b88c', time)); for (let n = 0; n < 6; n++) block(146 + n * 46, 154, 40, 20 + RN[n + 4] * 20, { time, seed: n, dome: n % 3 === 0 }); box(262, 164, 24, 36, tone('#5a463c', time), 8); }); for (const [x, k] of [[-240, 0.7], [-60, 0.8], [520, 0.7], [660, 0.8]]) olive(x, 206, k, now, time); });
    if (wheat > 0.02) lens(v, 0.8, () => { box(-1500, 212, 3400, 900, tone('#c9a04a', time)); fade(wheat, () => S.wheat(-560, 960, 226, 46, now)); });
    lens(v, 1, () => { flat(230, tone(wheat ? '#c9a558' : '#b3ae6a', time)); box(-1600, 234, 3600, 34, tone('#dcc294', time)); limb([[-1600, 234], [1900, 234]], tone('#a89660', time), 2.4); for (let n = 0; n < 60; n++) oval(-760 + RN[n] * 1900, 239 + RN[n + 60] * 26, 4 + RN[n + 90] * 9, 1.5 + RN[n + 90], tone(n % 2 ? '#c4a878' : '#ecd9b2', time)); if (!wheat) for (let n = 0; n < 50; n++) { const x = -640 + RN[n] * 1640; limb([[x, 274 + (n % 4) * 6], [x + Math.sin(now + n) * 1.5, 264 + (n % 4) * 6]], tone('#8f9450', time), 2); } });
  }
  /** 路边 / 前景的麦子：road(…, { wheat: 1 }) 之后画在人前面，盖到大腿 */
  const wheatFront = (now, y = 286) => S.wheat(-560, 960, y, 52, now);

  // ── 人的小帮手 ──
  const go = (who, x0, x1, u, y, now, o = {}) => { const k = cl(u), on = k > 0.015 && k < 0.985 && Math.abs(x1 - x0) > 3; person(who, lerp(x0, x1, k), y, { face: x1 >= x0 ? 1 : -1, breath: Math.sin(now * 1.3 + x0) * 0.5, ...o, step: on ? now * 6.4 + x0 : null }); };
  const lying = (who, x, y, { flip = 0, ...o } = {}) => put(x, y, 1, () => put(52, 0, 1, () => person(who, 0, 0, { h1: [7, -42], h2: [5, -46], ...o }), -Math.PI / 2), 0, flip ? -1 : 1);
  const kneel = (who, x, y, o = {}) => person(who, x, y, { sit: 1, seat: 22, legs: 'cross', lean: 0.12, h1: [22, -40], h2: [18, -36], ...o });

  return { go, lying, kneel, A, tone, mix, dim: A.dim, bowing: A.bowing, jesus, babe, angel, dove, light, net, netHeap, fish, basket, basin, towel, cup, olive, rooster, coins, manger, cloak, curtain, lampstand, couch, boat, stones, ripples, linen: linenAt, wheatFront, lake, afloat, town, house, synagogue, hillside, court, bethany, supper, garden, praetorium, skull, tomb, vault, jordan, desert, road };
}
