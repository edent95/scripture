// 《使徒行传》「讲成故事」共用的布景：耶路撒冷楼上的屋子、街道、圣殿美门、圣殿的廊子、公会大厅、监狱、罗马式的城、罗马总督的大厅、海船（远看）、甲板（近看）。
// 用法：import { ACTS_FOLK, UPPER, STREET, GATE, PORTICO, COUNCIL, PRISON, CITY, AUDIENCE, DECK, actsStage } from './acts-stage.js'；
//   const S = bibleStage(K, { ...ACTS_FOLK, 自己的配角 }), A = actsStage(S, K)；（K 就是 sets 收到的那个，一定要传）
//   const v = S.cam(p, now); A.upper(v, now, {…}); S.lens(v, 1, () => { S.person('peter', 150, UPPER.floor, …) });
// 每个布景都画满整个背景（自己盖满，不用另画天）；人由你在 lens(v, 1, …) 里画，脚底 y 就是下面那些 floor。time：'dawn' | 'day' | 'noon' | 'dusk' | 'night'。
//   upper   楼上的屋子：窗在 x = 110、290，楼梯口的门在左边 x = UPPER.door。lit 灯多亮；wind 0–1 帘子被风吹起；shut 0–1 窗板关上；temple 窗外有没有耶路撒冷圣殿（外地的城传 0；street、skyline 的最后一项也一样）
//   street  耶路撒冷的街：右边是那座有楼的房子，门 x = STREET.door，门前台阶顶 y = STREET.step（x 262–426，讲话的人站这里），听的人站 x < 250
//   gate    圣殿的美门：门在 x = GATE.x，台阶顶 y = GATE.step（x 128–312），讨钱的人坐在 x = GATE.beg、y = GATE.floor。open 0–1 门开多少
//   portico 圣殿里「所罗门的廊子」：一排大柱子，外面是院子（3、5 章）
//   council 公会大厅：大祭司坐在右边 x = COUNCIL.seat、y = COUNCIL.dais 朝左，受审的站 x 90–210；seated 后面长凳上坐几个人（0–8）
//   prison  监牢：铁栅门在 x = PRISON.door（open 0–1 往外开），墙上铁环在 PRISON.rings；crack 0–1 墙裂开；torch 门外的火把
//   city    罗马式的城（安提阿、腓立比、雅典、以弗所、罗马都用）：两边柱廊，中间大街。temple 山上有没有神庙；sea 远处有海；stalls 摊子；statue 立像
//   audience 总督的大厅：座位 x = AUDIENCE.seat、y = AUDIENCE.dais 朝左，保罗站 x 90–200；guests 1 旁边再放两把椅子（25、26 章）
//   voyage  海上远看：storm 0–1，coast 0–1 右边有岸；船自己加：A.bigship(200, 206, 1, {…})，前面的浪用 A.swell(now, storm, time) 盖住船底
//   deck    甲板近看：人站 y = DECK.floor，桅杆 x = DECK.mast；storm 0–1；会自己跟着浪轻轻歪，人放进 A.deck(v, now, { …, crew: () => {…} }) 才跟着一起歪
// crowd 的小人是远处的人：放在大人后面、脚底 y 小一点（或 lens(v, 0.8, …) 里），不要和大人站在同一条线上，会像矮人。
// 零件：risen 耶稣（只有光，没有人形）、crowd 远处一群人、little 一个小人、chainOf 铁链、stocks 木狗、scroll 书卷、torch 火把、loaf 饼、table 矮桌、matt 草席、pebbles 落在地上的石头、dim 压暗、bowing 俯伏下拜、tone 按时辰压颜色、mix。
// 文件末尾还有四组：prisoner 戴锁链的保罗；barracks 一组（21–23 章的营房、台阶、公会、普通屋子、罗马兵）；caesarea 一组（24–26 章的海边屋子、港口、廊子、坐满人的大厅）；travels 一组（15–17 章的走位、房间、道路）。
import { cl, lerp, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { egyptStage } from './egypt-stage.js';
import { mix } from './exodus-stage.js';

export const UPPER = { floor: 240, door: -150, wins: [110, 290] };
export const STREET = { floor: 242, step: 214, door: 346 };
export const GATE = { floor: 244, step: 216, x: 220, beg: 92 };
export const PORTICO = { floor: 242 };
export const COUNCIL = { floor: 242, dais: 218, seat: 336, sitH: 27 };
export const PRISON = { floor: 242, door: 330, rings: [70, 160], ringY: 150 };
export const CITY = { floor: 242 };
export const AUDIENCE = { floor: 242, dais: 214, seat: 330, sitH: 27 };
export const DECK = { floor: 236, mast: 214 };

/**
 * 配角。使徒：james 雅各、andrew 安得烈、philipA 腓力（十二使徒那个，不是 8 章的 philip）、thomas 多马、matthew 马太、matthias 马提亚、justus 犹士都；mary 耶稣的母亲、jbrother 耶稣的兄弟雅各（15、21 章）；
 * lame 瘸腿的人；ananias、sapphira 5 章那对夫妻；gamaliel 迦玛列；councillor councillor2 公会的人；tguard 圣殿的差役；jailer 狱卒；rhoda 12 章的使女；ananiasd 大马士革的亚拿尼亚；
 * timothy、aquila、priscilla、silversmith；parthian、arab、egyptj、cretan、romanj、africanj 五旬节从各地来的人；citizen citizen2 citywoman 罗马城里的人；philosopher；felix、festus、agrippa、bernice、centurion 百夫长、seaman 水手；mark 马可、markmother 他母亲马利亚；
 * luke 写书的路加（16、20、21、27、28 章的「我们」）、aristarchus 亚里达古、paulgrey 20 章头发刚灰的保罗（21 章起用 paulold）；trib 千夫长吕西亚、cent 百夫长、legion 罗马兵、julius 27 章的百夫长（这四个用 barracks 的 roman 画，才有头盔）
 */
export const ACTS_FOLK = {
  james: FOLK.james,
  andrew: { ...FOLK.andrew, top: '#bfc4c4', cloth: '#bfc4c4', shade: '#979e9f', sash: '#8a4a38' },
  philipA: { ...FOLK.john, hair: '#1d1518', top: '#c7a04e', cloth: '#c7a04e', shade: '#a07e36', sash: '#5a4030' },
  thomas: FOLK.thomas,
  matthew: FOLK.levi,
  matthias: { ...FOLK.john, skin: '#a56b45', hair: '#3a2a22', beard: '#3a2a22', top: '#c0685a', cloth: '#c0685a', shade: '#984c42', sash: '#ecd9a8' },
  justus: { ...FOLK.peter, hair: '#5a4a40', beard: '#5a4a40', top: '#5f9a94', cloth: '#5f9a94', shade: '#457670', sash: '#e6d3a0' },
  mary: FOLK.mary,
  jbrother: { ...FOLK.peter, hair: '#5a4a40', beard: '#5a4a40', top: '#f0dc98', cloth: '#f0dc98', shade: '#c8b26c', sash: '#6a5a48' },
  lame: { ...FOLK.servant, top: '#b09a78', cloth: '#b09a78', shade: '#8d7a5c', sash: '#6a4a34', beard: '#3a2a22', hair: '#3a2a22' },
  ananias: { ...FOLK.man, top: '#5a4a3a', cloth: '#5a4a3a', shade: '#43372b', sash: '#f0c46a' }, sapphira: { ...FOLK.woman, top: '#c97f5a', cloth: '#c97f5a', shade: '#a36143', sash: '#f4dca0', wrap: '#f0cdb0', band: '#c97f5a' },
  gamaliel: { ...FOLK.elder, top: '#e6dcc2', cloth: '#e6dcc2', shade: '#c0b596', sash: '#3f5f8f', wrap: '#fbf5e6', band: '#3f5f8f' },
  councillor: { ...FOLK.elder, top: '#6c5a86', cloth: '#6c5a86', shade: '#514268', sash: '#e0c07a', wrap: '#e9e0cc', band: '#6c5a86', beard: '#8a8078' }, councillor2: { ...FOLK.elder, top: '#4f6f78', cloth: '#4f6f78', shade: '#3a545c', sash: '#e0c07a', wrap: '#e2d6bc', band: '#4f6f78' },
  tguard: { ...FOLK.soldier, top: '#3f5f7f', cloth: '#3f5f7f', shade: '#2e4660', sash: '#d9a24a', turban: '#e0cfa4', beard: '#1d1518' },
  jailer: { ...FOLK.roman, top: '#7a5a3c', cloth: '#7a5a3c', shade: '#5c422a', sash: '#c9a26a', armour: undefined, turban: undefined, beard: '#3a2a22', gown: 0 },
  rhoda: { ...FOLK.woman, top: '#d9a24a', cloth: '#d9a24a', shade: '#b07f33', sash: '#8a4a3a', wrap: '#f2dcae', band: '#b07f33' },
  ananiasd: { ...FOLK.man, top: '#5f8a6a', cloth: '#5f8a6a', shade: '#466a50', sash: '#e9dcc0', beard: '#8a8078', hair: '#8a8078', wrap: '#e6dcc4', band: '#466a50' },
  timothy: { ...FOLK.john, hair: '#3a241c', top: '#8fb8b0', cloth: '#8fb8b0', shade: '#6b938b', sash: '#a8543a' }, aquila: { ...FOLK.man, top: '#7a8a52', cloth: '#7a8a52', shade: '#5d6b3c', sash: '#e6d3a0' }, priscilla: { ...FOLK.woman, top: '#4f9088', cloth: '#4f9088', shade: '#3a6f68', sash: '#f0c46a', wrap: '#b9dcd4', band: '#3a6f68' },
  silversmith: { ...FOLK.man, top: '#9a4a4a', cloth: '#9a4a4a', shade: '#763535', sash: '#d8dce2', beard: '#1d1518' },
  parthian: { ...FOLK.man, top: '#8f3f5a', cloth: '#8f3f5a', shade: '#6d2d43', sash: '#f0b451', turban: '#e0a040' }, arab: { ...FOLK.man, skin: '#a0653f', top: '#e9dfc8', cloth: '#e9dfc8', shade: '#c4b898', sash: '#4a3a30', wrap: '#d9704a', band: '#4a3a30' },
  egyptj: { ...FOLK.pharaoh, wrap: undefined, top: '#f1e7cf', cloth: '#f1e7cf', shade: '#cdbf9f', sash: '#2f7f8a', skin: '#a0653f' }, cretan: { ...FOLK.sailor2, gown: 1, top: '#4f86a8', cloth: '#4f86a8', shade: '#3a6886', sash: '#f0d9a0' },
  romanj: { ...FOLK.governor, edge: '#b8433a', sash: '#b8433a' }, africanj: { ...FOLK.ethiopian, top: '#5f8f4f', cloth: '#5f8f4f', shade: '#466d39', sash: '#f0b451', turban: '#e6b84a' },
  citizen: { ...FOLK.governor, top: '#e4d6b8', cloth: '#e4d6b8', shade: '#bfae8a', sash: '#5f7f9f', edge: '#5f7f9f' }, citizen2: { ...FOLK.governor, skin: '#a56b45', hair: '#2a1c1a', top: '#b9805a', cloth: '#b9805a', shade: '#946040', sash: '#f0d9a0', edge: '#f0d9a0' }, citywoman: { ...FOLK.woman, wrap: undefined, top: '#c98a9a', cloth: '#c98a9a', shade: '#a36778', sash: '#f4e2b4', bun: 1 },
  philosopher: { ...FOLK.elder, wrap: undefined, top: '#d8d2c4', cloth: '#d8d2c4', shade: '#b0a998', sash: '#6f7f8f', beard: '#b8aea0', hair: '#b8aea0' },
  felix: { ...FOLK.governor, hair: '#8a8078' }, festus: { ...FOLK.governor, hair: '#3a2a22', sash: '#3f7f8f', edge: '#3f7f8f' }, agrippa: { ...FOLK.governor, skin: '#a86f48', hair: '#2a1c1a', beard: '#2a1c1a', top: '#6f3f8f', cloth: '#6f3f8f', shade: '#522d6c', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, bernice: { ...FOLK.woman, wrap: undefined, bun: 1, crown: 1, top: '#2f8a8f', cloth: '#2f8a8f', shade: '#22686c', sash: '#f4cf7d', edge: '#f4cf7d' },
  centurion: { ...FOLK.roman, turban: '#c9a24a', top: '#8c2f34', cloth: '#8c2f34', shade: '#6a2126' }, seaman: { ...FOLK.sailor2 },
  mark: { ...FOLK.john, hair: '#4a2f20', top: '#c9785a', cloth: '#c9785a', shade: '#a05a40', sash: '#f0dcae' },
  markmother: { ...FOLK.woman2, top: '#7a6a9a', cloth: '#7a6a9a', shade: '#5c4f78', sash: '#e9dcc0', wrap: '#d3cbe2', band: '#7a6a9a' },
  luke: { ...FOLK.man2, hair: '#5a4a40', beard: '#5a4a40', top: '#4f6f8f', cloth: '#4f6f8f', shade: '#3a546e', sash: '#e2c88f', wrap: 0 }, aristarchus: { ...FOLK.man, hair: '#2a1c1a', top: '#b8895a', cloth: '#b8895a', shade: '#8f6840', sash: '#4f6f8f' },
  saulp: { ...FOLK.saulp, hair: FOLK.paul.hair, beard: FOLK.paul.beard }, // 信主以前的扫罗：衣服不同，头发胡子和保罗同色
  paulgrey: { ...FOLK.paul, hair: '#857566', beard: '#857566' }, julius: { ...FOLK.roman, top: '#9a3530', cloth: '#a83f3a', shade: '#7d2a28', sash: '#e0b060', edge: '#f0c46a', robe: 1 },
  trib: { ...FOLK.roman, top: '#9a2f34', cloth: '#9a2f34', shade: '#742227', sash: '#f0b451', turban: '#d9ae4c', edge: '#f4cf7d', hair: '#5a4636' }, cent: { ...FOLK.roman, top: '#8c3a34', cloth: '#8c3a34', shade: '#6a2b27', sash: '#d8c79a', turban: '#b4b8c0' }, legion: { ...FOLK.roman, top: '#a83f3a', cloth: '#a83f3a', shade: '#842f2b', sash: '#e0b060', turban: '#9ea3ad' },
};

export function actsStage(S, K) {
  if (!K?.g) throw new Error('actsStage(S, K)：K 是 sets 收到的那个，要一起传');
  const { g } = K, E = egyptStage(S, K), { poly, limb, box, oval, glow, put, wash, lens, person, blaze, palm, sky, flat, sea, jar } = S;
  const GOLD = '#f0b451', wrapN = (n, m) => ((n % m) + m) % m;
  const tone = (c, time) => (time === 'night' ? mix(c, '#1c2148', 0.62) : time === 'dusk' ? mix(c, '#6e3450', 0.3) : time === 'dawn' ? mix(c, '#7a5070', 0.18) : c);
  const sunAt = (time, x = 320) => (time === 'night' ? [x, 18, 13] : time === 'dusk' || time === 'dawn' ? [x, 148, 20] : [x, 14, 15]);

  // ── 零件 ──
  /** 耶稣：一道立着的光，没有人形、没有轮廓。底在 (x, y)，h 高；a 浓淡；ground 0 = 不照地（在半空时） */
  const risen = (x, y, a, now, h = 104, ground = 1) => {
    if (a <= 0.01) return; const w = 1 + 0.04 * Math.sin(now * 0.9);
    glow(x, y - h * 0.5, h * 1.5, 0.5 * a, '255,236,186'); g.save(); g.translate(x, y - h * 0.52); g.scale(0.34 * w, 1); glow(0, 0, h * 0.78, 0.95 * a, '255,250,228'); glow(0, 0, h * 0.5, 0.8 * a, '255,255,246'); g.restore();
    g.save(); g.translate(x, y); g.scale(1, 0.14); glow(0, 0, h * 0.6, 0.6 * a * ground, '255,236,186'); g.restore();
    for (let n = 0; n < 12; n++) { const u = wrapN(RN[n + 3] + now * 0.06, 1); oval(x + (RN[n + 33] - 0.5) * 56, y - u * h * 1.25, 1.3, 1.3, `rgba(255,246,214,${0.8 * a * Math.sin(Math.PI * u)})`); }
  };
  /** 远处站着的一个小人（穿长袍），k 1 时约 30 高。arm 1 举手；sit 1 坐在地上 */
  const little = (x, y, k = 1, c = '#c9b48a', { face = 1, wrap: hd = null, skin = '#8f5c3c', arm = 0, sit = 0 } = {}) => put(x, y, k, () => { const h = sit ? 14 : 23; poly([[-3.6, -h], [3.6, -h], [sit ? 8 : 5, 0], [sit ? -7 : -5, 0]], c); limb([[-3, -h + 1], [3, -h + 1]], c, 3); if (arm > 0.05) limb([[2, -h + 2], [lerp(4, 6, arm), lerp(-h + 9, -h - 9, arm)]], skin, 2); oval(0.6, -h - 4.4, 3.3, 3.7, skin); oval(-0.6, -h - 5.4, 3.6, 3.3, hd ?? '#2a1c1a'); if (hd) poly([[-4, -h - 5], [-1.4, -h - 4], [-2, -h + 1], [-4.8, -h]], hd); }, 0, face);
  const ROBES = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#8a7a9a', '#d8c9a8', '#7a8f5a', '#a5653f'], WRAPS = [null, '#e6dcc4', '#d3bfa0', null, '#b4c8d0', '#d9b0a0', null];
  /** 一群人：x0–x1 之间 n 个，脚在 y 到 y + spread；face 0 = 各朝各的；arms 0–1 多少人举手；k 大小 */
  const crowd = (x0, x1, y, n, now, { k = 1, seed = 0, spread = 14, time = 'day', face = 0, arms = 0, sit = 0 } = {}) => { for (let q = 0; q < n; q++) { const r = RN[(q * 7 + seed) % 590], x = x0 + ((q * 0.618034 + r * 0.12) % 1) * (x1 - x0), f = face || (r > 0.5 ? 1 : -1), hd = WRAPS[(q + seed) % 7]; little(x, y + (q / n) * spread + Math.sin(now * 1.6 + q * 2.1) * 0.35, k * (0.92 + r * 0.16), tone(ROBES[(q * 4 + seed) % 9], time), { face: f, wrap: hd && tone(hd, time), skin: tone(q % 3 ? '#a26a44' : '#7f4f34', time), arm: RN[(q + seed + 200) % 590] < arms ? 0.8 + 0.2 * Math.sin(now * 3 + q) : 0, sit }); } };
  /** 铁链：从 (x0, y0) 到 (x1, y1)，sag 垂下多少 */
  const chainOf = (x0, y0, x1, y1, sag = 14, c = '#7d828c') => { const L = Math.max(3, Math.round((Math.hypot(x1 - x0, y1 - y0) + sag) / 6)); for (let n = 0; n < L; n++) { const u = (n + 0.5) / L; g.beginPath(); g.ellipse(lerp(x0, x1, u), lerp(y0, y1, u) + sag * 4 * u * (1 - u), n % 2 ? 3.6 : 2, 2.2, Math.atan2(y1 - y0 + sag * 4 * (1 - 2 * u), x1 - x0), 0, 6.283); g.strokeStyle = n % 2 ? c : mix('#4e525c', c.length === 7 ? c : '#7d828c', 0.3); g.lineWidth = 1.7; g.stroke(); } };
  /** 木狗：夹脚的两块木头，中点 (x, y)；open 0–1 上面那块掀起 */
  const stocks = (x, y, k = 1, open = 0) => put(x, y, k, () => { box(-44, -12, 88, 12, '#6b4a32', 2); put(-44, -12, 1, () => box(0, -12, 88, 12, '#83603f', 2), -0.7 * open); if (open < 0.5) for (const u of [-24, -8, 10, 26]) oval(u, -12, 4.4, 4.4, '#2a1e1a'); for (const u of [-42, 38]) box(u, -24, 5, 27, '#54382a', 1); });
  /** 书卷：open 0 卷着 1 摊开，中点 (x, y) */
  const scroll = (x, y, k = 1, open = 1, rot = 0) => put(x, y, k, () => { const w = 5 + 19 * open; box(-w, -8, w * 2, 16, '#f0e2bd'); if (open > 0.4) for (let n = 0; n < 4; n++) limb([[-w + 5, -4.6 + n * 3.2], [w - 5 - (n % 2) * 6, -4.6 + n * 3.2]], 'rgba(110,80,56,.4)', 0.9); for (const u of [-w, w]) { box(u - 3, -9.5, 6, 19, '#dcc694', 2); limb([[u, -12], [u, 12]], '#8a5a34', 2); } }, rot);
  /** 火把，插在墙上或拿在手里，握把底在 (x, y) */
  const torch = (x, y, k, now, on = 1) => { limb([[x, y], [x, y - 24 * k]], '#6b4a32', 4 * k); box(x - 4 * k, y - 30 * k, 8 * k, 9 * k, '#4a3428', 1); if (on > 0.05) blaze(x, y - 28 * k, 12 * k, 22 * k * on, now, on); };
  const loaf = (x, y, k = 1, half = 0) => put(x, y, k, () => { if (half) { for (const f of [-1, 1]) { g.beginPath(); g.ellipse(f * 5, -4, 10, 6, 0, f > 0 ? -1.57 : 1.57, f > 0 ? 1.57 : 4.71); g.closePath(); g.fillStyle = '#cf9550'; g.fill(); limb([[f * 5, -9], [f * 5 + f, -5], [f * 5 - f, 1]], '#f3dcae', 2.4); } } else { oval(0, -4, 13, 6, '#b97d3e'); oval(-0.6, -5.4, 11.4, 4.4, '#d9a35c'); limb([[-6, -8], [-3, -3]], '#a86c32', 1.3); limb([[2, -9], [5, -4]], '#a86c32', 1.3); } });
  /** 矮桌：w 宽，桌面在 y - 22 */
  const table = (x, y, w = 120, time = 'day') => { for (const u of [-w / 2 + 8, w / 2 - 12]) box(x + u, y - 18, 5, 18, tone('#6b4a32', time)); box(x - w / 2, y - 23, w, 6, tone('#9a6d47', time), 2); limb([[x - w / 2 + 2, y - 22], [x + w / 2 - 2, y - 22]], tone('#c4925f', time), 1.6); };
  const matt = (x, y, k = 1, roll = 0, time = 'day') => put(x, y, k, () => { if (roll > 0.6) { oval(0, -6, 8, 8, tone('#c4a166', time)); box(0, -14, 36, 16, tone('#c4a166', time), 3); oval(36, -6, 4, 8, tone('#9c7c49', time)); return; } poly([[-40, 0], [-30, -9], [42, -9], [36, 0]], tone('#c4a166', time)); for (let n = 0; n < 7; n++) limb([[-34 + n * 11, -1], [-26 + n * 11, -8]], tone('#a18150', time), 1.3); });
  /** 落在地上的石头 */
  const pebbles = (x, y, w, n = 12, c = '#9a8a78', seed = 0) => { for (let q = 0; q < n; q++) { const r = 3 + RN[q + 60 + seed] * 5, u = x + (RN[q + 80 + seed] - 0.5) * w, m = y + RN[q + 100 + seed] * 12; oval(u + 1, m + 1, r * 1.3, r * 0.4, 'rgba(40,24,30,.25)'); poly([[u - r, m], [u - r * 0.7, m - r * 0.9], [u + r * 0.3, m - r * 1.1], [u + r, m - r * 0.3], [u + r * 0.8, m]], mix(c, '#5a4a44', RN[q + 40] * 0.5)); } };
  /** 远处的圣殿：白石头，金边。底边中点 (x, y)；k 1 时约 110 高 */
  const holy = (x, y, k, time = 'day') => put(x, y, k, () => { const c = tone('#f1e6cc', time), d = tone('#cdbc98', time), au = tone('#e5b04c', time); box(-150, -26, 300, 26, tone('#dcc9a0', time)); for (let n = 0; n < 17; n++) box(-146 + n * 18, -20, 6, 20, tone('#b39c74', time)); box(-150, -30, 300, 5, d); box(-46, -108, 92, 82, c); box(24, -108, 22, 82, d); box(-60, -72, 14, 46, d); box(46, -72, 14, 46, d); box(-50, -114, 100, 7, au); for (let n = 0; n < 9; n++) poly([[-48 + n * 12, -114], [-45 + n * 12, -121], [-42 + n * 12, -114]], au); for (const u of [-34, -18, 14, 30]) box(u, -102, 5, 74, d); box(-9, -78, 18, 50, au); box(-6, -74, 12, 46, tone('#8a5a2c', time)); });
  /** 一座平顶石头房子（正面），底边左角 (x, y) */
  const block = (x, y, w, h, { c = '#dcc59c', time = 'day', lit = 0, door = 0, dome = 0, seed = 0 } = {}) => { const a = tone(c, time), d = tone(mix(c, '#7a5a48', 0.28), time), hole = mix(tone('#4a352e', time), '#ffcb78', lit); if (dome) { g.beginPath(); g.ellipse(x + w * 0.4, y - h, w * 0.26, h * 0.16 + 6, 0, Math.PI, 0); g.fillStyle = d; g.fill(); } box(x, y - h, w, h, a); box(x + w * 0.76, y - h, w * 0.24, h, d); box(x - 3, y - h - 5, w + 6, 7, d, 1); for (let q = 0; q < 5; q++) box(x + 5 + RN[q + seed + 11] * (w - 24), y - h + 10 + RN[q + seed + 31] * (h - 18), 9, 2, 'rgba(100,70,50,.2)'); if (door) box(x + w * 0.3, y - Math.min(44, h * 0.55), w * 0.2, Math.min(44, h * 0.55), mix(tone('#4a352e', time), '#a8683c', lit * 0.5), 3); const m = Math.max(1, Math.floor(w / 44)); for (let q = 0; q < m; q++) box(x + 9 + q * 36, y - h + 13, 8, 12, hole, 3); };
  /** 希腊罗马式的柱子，底在 (x, y) */
  const pillar = (x, y, h, w = 22, c = '#e9dfcb', time = 'day') => { const a = tone(c, time), d = tone(mix(c, '#6a5870', 0.3), time), t = y - h; box(x - w / 2, t, w, h, a); box(x + w * 0.16, t, w * 0.34, h, d); for (const u of [-0.28, -0.06]) limb([[x + w * u, t + 14], [x + w * u, y - 12]], tone('#c9baa0', time), 1.3); box(x - w * 0.74, t - 8, w * 1.48, 8, a, 1); poly([[x - w * 0.5, t + 10], [x - w * 0.7, t], [x + w * 0.7, t], [x + w * 0.5, t + 10]], d); box(x - w * 0.72, y - 8, w * 1.44, 8, d, 2); };
  /** 山墙神庙（正面），底边中点 (x, y)，k 1 时约 110 高 */
  const shrine = (x, y, k, time = 'day') => put(x, y, k, () => { const c = tone('#ece2cf', time), d = tone('#c2b49c', time); for (let n = 0; n < 3; n++) box(-88 + n * 5, -6 - n * 5, 176 - n * 10, 6, n % 2 ? c : d); box(-62, -76, 124, 60, tone('#8d7f80', time)); for (let n = 0; n < 6; n++) pillar(-65 + n * 26, -16, 58, 10, '#ece2cf', time); box(-80, -92, 160, 10, c); poly([[-86, -92], [0, -120], [86, -92]], c); poly([[-62, -95], [0, -114], [62, -95]], tone('#b8604a', time)); });
  const paving = (y, c, time, gap = 70) => { flat(y, tone(c, time)); box(-1600, y, 3600, 2.6, 'rgba(60,36,44,.3)'); for (let n = -20; n < 28; n++) limb([[n * gap, y + 3], [(n * gap - 200) * 1.8 + 200, y + 110]], 'rgba(80,50,50,.17)', 1.4); for (const u of [16, 40, 74]) limb([[-1600, y + u], [1900, y + u]], 'rgba(80,50,50,.17)', 1.4); };
  /** 耶路撒冷：远山、圣殿、层层房子 */
  const skyline = (v, now, time, lit = 0, tx = 90, temple = 1) => { sky(time, v, now, { sun: sunAt(time, 330), hills: time === 'night' ? ['#232a56', '#1c224a'] : [tone('#a89a8c', time), tone('#96826e', time)], y: 178 }); lens(v, 0.34, () => { box(-1500, 174, 3400, 500, tone('#bfa57c', time)); if (temple) holy(tx, 176, 0.86, time); for (let n = -14; n < 20; n++) block(n * 62, 196, 58, 26 + RN[n + 40] * 26, { time, lit: lit * (n % 3 ? 0.9 : 0.2), dome: n % 4 === 0, c: n % 2 ? '#d6bf97' : '#c9ad82', seed: n + 20 }); }); };

  // ── 整幅布景 ──
  function upper(v, now, { time = 'day', lit = 0, wind = 0, shut = 0, temple = 1 } = {}) {
    skyline(v, now, time, 0.7, 150, temple); const dk = time === 'night' ? lerp(0.62, 0.34, lit) : time === 'dusk' || time === 'dawn' ? 0.24 : 0, dm = (c) => mix(c, '#251c44', dk), W = [-430, 110, 290, 470, 650, 830].concat([-610, -790]);
    lens(v, 1, () => {
      g.beginPath(); g.rect(-1600, -900, 3600, 1130); for (const x of W) { g.moveTo(x - 27, 168); g.lineTo(x - 27, 92); g.arc(x, 92, 27, Math.PI, 0); g.lineTo(x + 27, 168); g.closePath(); } g.fillStyle = dm('#cda479'); g.fill('evenodd');
      box(-1600, 190, 3600, 40, dm('#a9764f')); limb([[-1600, 190], [1900, 190]], dm('#8a5a3c'), 2.4); for (let n = 0; n < 40; n++) box(-900 + n * 47, 30 + RN[n + 8] * 150, 16, 2.4, 'rgba(110,70,50,.16)', 1);
      for (const x of W) { for (const f of [-1, 1]) if (shut > 0.02) box(f < 0 ? x - 27 : x + 27 - 27 * shut, 66, 27 * shut, 102, dm('#7a5236')); box(x - 34, 167, 68, 7, dm('#e2c08f'), 1); g.beginPath(); g.moveTo(x - 30, 168); g.lineTo(x - 30, 92); g.arc(x, 92, 30, Math.PI, 0); g.lineTo(x + 30, 168); g.strokeStyle = dm('#e2c08f'); g.lineWidth = 6; g.stroke();
        limb([[x - 42, 58], [x + 42, 58]], dm('#6b452f'), 3); for (const f of [-1, 1]) { const b = wind * (30 + 9 * Math.sin(now * 7 + x)), q = Math.sin(now * (1 + wind * 5) + x + f) * (1.4 + 4 * wind); poly([[x + f * 40, 58], [x + f * 22, 58], [x + f * 27 - b * 0.6, 110 - b * 0.1 + q], [x + f * 29 - b * 1.5, 156 - b * 0.7 + q], [x + f * 43 - b * 1.3, 160 - b * 0.5 - q], [x + f * 42 - b * 0.5, 108]], dm(f < 0 ? '#b8563f' : '#a34936')); } }
      // 楼梯口的门
      const X = UPPER.door; box(X - 38, 96, 76, 134, dm('#e2c08f'), 2); box(X - 29, 104, 58, 126, dm('#4a332c')); for (let n = 0; n < 5; n++) box(X - 29 + n * 6, 230 - n * 13, 58 - n * 6, 4, dm('#8a664a'));
      // 屋梁
      box(-1600, -30, 3600, 40, dm('#8a5d3f')); for (let n = -16; n < 20; n++) { box(n * 92 - 8, -30, 15, 52, dm('#6b452f'), 2); }
      box(-1600, 228, 3600, 900, dm('#9a6a48')); for (let n = -14; n < 22; n++) limb([[n * 86, 231], [(n * 86 - 200) * 1.7 + 200, 340]], 'rgba(60,34,34,.2)', 1.5); for (const y of [252, 284]) limb([[-1600, y], [1900, y]], 'rgba(60,34,34,.18)', 1.5);
      poly([[-40, 236], [440, 236], [490, 272], [-90, 272]], dm('#a3473f')); limb([[-46, 240], [446, 240]], dm('#e8c07a'), 1.8); limb([[-84, 268], [484, 268]], dm('#e8c07a'), 1.8);
      if (time !== 'night' && shut < 0.5) for (const x of [110, 290]) poly([[x - 26, 230], [x + 26, 230], [x - 20, 300], [x - 96, 300]], `rgba(255,232,176,${time === 'day' || time === 'noon' ? 0.2 : 0.12})`);
      for (const x of [20, 200, 380]) { limb([[x, 14], [x, 58]], dm('#4a332c'), 1.4); S.oil(x, 66, 0.9, now, lit); }
      for (const [x, k] of [[-62, 1.1], [-88, 0.8], [418, 1]]) jar(x, 232, k, dm('#b8683c'));
    });
  }

  function street(v, now, { time = 'day', lit = 0, open = 0, temple = 1 } = {}) {
    skyline(v, now, time, lit, 20, temple);
    lens(v, 0.66, () => { box(-1500, 204, 3400, 900, tone('#c7a97c', time)); for (const [x, w, h] of [[-640, 100, 84], [-520, 84, 66], [-420, 96, 92], [-300, 80, 70], [-206, 92, 100], [-100, 74, 72], [160, 70, 78], [246, 100, 104], [360, 90, 76], [470, 100, 96], [590, 90, 70], [700, 110, 92]]) block(x, 212, w, h, { time, lit: lit * (w % 3 ? 1 : 0.3), door: 1, dome: h > 95, seed: Math.abs(x) % 90, c: h > 90 ? '#cfb385' : '#dcc59c' }); palm(100, 214, 0.8, now); palm(-120, 214, 0.7, now); });
    lens(v, 1, () => {
      paving(230, '#cbb088', time); block(-420, 236, 170, 150, { time, lit, door: 1, seed: 7 }); block(-226, 236, 120, 112, { time, lit, door: 1, seed: 20, c: '#cfae80' });
      // 有楼的房子
      const c = tone('#e2cca4', time), d = tone('#bd9f76', time), hole = mix(tone('#43302c', time), '#ffcb78', lit); box(250, 34, 300, 200, c); box(500, 34, 50, 200, d); box(242, 24, 316, 13, d, 2); box(250, 126, 300, 6, d); for (let n = 0; n < 7; n++) box(262 + n * 42, 12, 26, 14, c, 1); for (let n = 0; n < 16; n++) box(258 + RN[n + 14] * 230, 44 + RN[n + 44] * 160, 15, 2.2, 'rgba(110,80,56,.18)');
      for (const x of [288, 346, 404]) { g.beginPath(); g.moveTo(x - 13, 108); g.lineTo(x - 13, 74); g.arc(x, 74, 13, Math.PI, 0); g.lineTo(x + 13, 108); g.closePath(); g.fillStyle = hole; g.fill(); box(x - 17, 107, 34, 4, d); }
      const X = STREET.door; box(X - 33, 118, 66, 98, d, 2); box(X - 25, 126, 50, 90, mix(tone('#43302c', time), '#c07a44', lit * 0.6)); if (open < 0.98) box(X - 25, 126, 50 * (1 - open), 90, tone('#8a5c3c', time)); for (let n = 1; n < 4; n++) if (n / 4 < 1 - open) limb([[X - 25 + n * 12.5, 128], [X - 25 + n * 12.5, 214]], tone('#64402a', time), 1.5);
      for (let n = 0; n < 3; n++) { box(262 - n * 11, 214 + n * 9, 164 + n * 22, 30, tone(['#ead7b2', '#dbc59c', '#c9b087'][n], time)); limb([[262 - n * 11, 215 + n * 9], [426 + n * 11, 215 + n * 9]], tone('#f6e8ca', time), 1.6); } box(240, 240, 208, 8, tone('#b89b72', time)); poly([[230, 246], [458, 246], [470, 256], [220, 256]], tone('#cbb088', time));
      block(620, 238, 190, 170, { time, lit, door: 1, seed: 50 }); palm(236, 234, 0.9, now); jar(452, 240, 1.1, tone('#b8683c', time));
    });
  }

  function gate(v, now, { time = 'day', open = 1 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 350), hills: null }); const c = tone('#efe2c6', time), d = tone('#cbb692', time), dd = tone('#b09a76', time), au = tone('#d99a38', time), br = tone('#b06f2a', time);
    lens(v, 0.4, () => { box(-1500, 188, 3400, 400, d); holy(212, 150, 1.05, time); });
    lens(v, 0.8, () => { box(-1500, 104, 3400, 400, tone('#e2d1ac', time)); box(-1500, 96, 3400, 10, d); for (let n = -36; n < 46; n++) box(n * 42, 84, 24, 13, tone('#e2d1ac', time)); for (let r = 0; r < 6; r++) { limb([[-1500, 122 + r * 18], [1900, 122 + r * 18]], 'rgba(130,100,70,.2)', 1.3); for (let n = -30; n < 38; n++) limb([[n * 52 + (r % 2) * 26, 122 + r * 18], [n * 52 + (r % 2) * 26, 140 + r * 18]], 'rgba(130,100,70,.16)', 1.3); } });
    lens(v, 1, () => {
      const X = GATE.x; box(X - 96, -16, 192, 236, c); box(X + 66, -16, 30, 236, d); box(X - 108, -30, 216, 18, d, 2); limb([[X - 104, -13], [X + 104, -13]], au, 4); for (const f of [-1, 1]) { pillar(X + f * 78, 218, 214, 22, '#f3e8d0', time); }
      box(X - 56, 14, 112, 204, au, 2); box(X - 47, 24, 94, 194, tone('#6f5a58', time)); // 门里：院子、光
      g.save(); g.beginPath(); g.rect(X - 47, 24, 94, 194); g.clip(); box(X - 47, 24, 94, 120, tone('#cfe0dc', time)); box(X - 47, 140, 94, 90, tone('#e6d5b0', time)); for (let n = 0; n < 5; n++) box(X - 44 + n * 21, 96, 8, 60, tone('#f3e8d0', time)); box(X - 47, 86, 94, 12, d); glow(X, 130, 90, time === 'night' ? 0.1 : 0.5, '255,240,204'); g.restore();
      const w = lerp(47, 13, open); for (const f of [-1, 1]) { const x0 = f < 0 ? X - 47 : X + 47 - w; box(x0, 24, w, 194, br); for (let r = 0; r < 5; r++) { box(x0 + w * 0.16, 32 + r * 37, w * 0.68, 28, au, 2); if (w > 24) { const m = x0 + w / 2, y = 46 + r * 37; poly([[m - 11, y], [m, y - 9], [m + 11, y], [m, y + 9]], br); limb([[m - 11, y], [m, y - 9], [m + 11, y], [m, y + 9], [m - 11, y]], '#f7d88a', 1.3); } } }
      box(X - 60, 6, 120, 9, au, 2); { const q = 7; for (let n = 0; n < q; n++) { limb([[X - 48 + n * 16, 4], [X - 42 + n * 16, -3], [X - 36 + n * 16, 4]], au, 2.4); } }
      paving(238, '#d9c39a', time, 80); for (let n = 0; n < 3; n++) { box(128 - n * 13, 216 + n * 8, 184 + n * 26, 30, tone(['#f3e8ce', '#e6d6b2', '#d6c196'][n], time)); limb([[128 - n * 13, 217 + n * 8], [312 + n * 13, 217 + n * 8]], tone('#fffaf0', time), 1.5); } box(96, 240, 248, 7, dd); poly([[84, 246], [356, 246], [372, 258], [68, 258]], tone('#d9c39a', time));
    });
  }

  function portico(v, now, { time = 'day' } = {}) {
    sky(time, v, now, { sun: sunAt(time, 90), hills: [tone('#b5a48c', time), tone('#a08c70', time)], y: 150 });
    lens(v, 0.45, () => { box(-1500, 176, 3400, 500, tone('#e0cda4', time)); holy(300, 178, 1.15, time); crowd(-300, 800, 190, 14, now, { k: 0.5, time, seed: 30, spread: 8 }); });
    lens(v, 0.74, () => { box(-1500, 206, 3400, 900, tone('#d2bc90', time)); for (let n = -9; n < 14; n++) pillar(n * 122 + 40, 214, 250, 20, '#e8dabb', time); });
    lens(v, 1, () => { paving(228, '#c9ae84', time); box(-1600, -900, 3600, 890, tone('#7a5238', time)); box(-1600, -26, 3600, 22, tone('#a06f48', time)); for (let n = -22; n < 26; n++) box(n * 76, -26, 12, 30, tone('#5f3e2a', time)); limb([[-1600, -3], [1900, -3]], tone(GOLD, time), 3); for (let n = -6; n < 9; n++) { const x = n * 236 - 26; poly([[x - 16, 232], [x + 16, 232], [x + 130, 330], [x + 60, 330]], 'rgba(70,40,50,.14)'); pillar(x, 234, 236, 32, '#f1e6cc', time); } });
  }

  function council(v, now, { night = 0, lamps = 1, seated = 7, chair = true, fires = [-46, 252] } = {}) {
    wash([mix('#5a4a58', '#1d1836', night), mix('#8a7068', '#322846', night), mix('#a88a72', '#4a3850', night)], -120, 220); const dm = (c) => mix(c, '#1c1834', night * 0.45);
    lens(v, 0.8, () => {
      for (let r = 0; r < 11; r++) { limb([[-1500, -40 + r * 24], [1900, -40 + r * 24]], 'rgba(50,30,44,.18)', 1.4); for (let n = -24; n < 30; n++) limb([[n * 62 + (r % 2) * 31, -40 + r * 24], [n * 62 + (r % 2) * 31, -16 + r * 24]], 'rgba(50,30,44,.13)', 1.4); }
      for (let n = -7; n < 12; n++) { const x = n * 130 + 5; g.beginPath(); g.moveTo(x - 17, 88); g.lineTo(x - 17, 44); g.arc(x, 44, 17, Math.PI, 0); g.lineTo(x + 17, 88); g.closePath(); g.fillStyle = night > 0.5 ? '#26346a' : '#cfe0d8'; g.fill(); limb([[x - 21, 90], [x + 21, 90]], dm('#cdb08a'), 5); }
      for (let n = -7; n < 12; n++) pillar(n * 130 + 70, 214, 250, 24, dm('#d8c2a0'));
    });
    lens(v, 0.92, () => { // 后面半圈长凳，两层
      for (let r = 0; r < 2; r++) { box(-1500, 178 + r * 20, 3400, 60, dm(r ? '#b0906c' : '#9a7a5c')); limb([[-1500, 179 + r * 20], [1900, 179 + r * 20]], dm('#d9bd92'), 2.4); }
      for (let n = 0; n < Math.min(8, seated); n++) person(n % 2 ? 'councillor2' : 'councillor', -34 + n * 44 + (n % 2) * 4, 199 + (n % 2) * 4, { k: 0.72, face: n > 6 ? -1 : n % 3 === 1 ? 1 : n > 3 ? -1 : 1, sit: 1, seat: 24, breath: Math.sin(now * 1.2 + n) * 0.6, nod: 0.06 * (n % 3) });
    });
    lens(v, 1, () => {
      box(-1600, 224, 3600, 900, dm('#8a6654')); box(-1600, 224, 3600, 3, 'rgba(40,20,34,.4)'); for (let n = -14; n < 22; n++) limb([[n * 90, 227], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(50,26,40,.22)', 1.6); for (const y of [250, 284]) limb([[-1600, y], [1900, y]], 'rgba(50,26,40,.22)', 1.6);
      box(278, 226, 170, 14, dm('#a5825f'), 1); box(290, 218, 146, 10, dm('#caa67a'), 1); limb([[290, 219], [436, 219]], dm('#f0dcae'), 2); if (chair) E.chair(COUNCIL.seat, COUNCIL.dais, COUNCIL.sitH, 0);
      for (const x of fires) { limb([[x, 190], [x - 9, 236]], dm('#4a3a38'), 3.4); limb([[x, 190], [x + 9, 236]], dm('#4a3a38'), 3.4); poly([[x - 14, 180], [x + 14, 180], [x + 8, 192], [x - 8, 192]], dm('#8a6a44')); if (lamps > 0.03) blaze(x, 181, 17, 21 * lamps, now, lamps); }
    });
  }

  function prison(v, now, { torch: tq = 1, open = 0, crack = 0, day = 0 } = {}) {
    wash([mix('#241f38', '#4a4458', day), mix('#312a44', '#5f5668', day), mix('#3f3450', '#75687a', day)], -120, 220); const st = (n) => mix(['#4a4258', '#433b50', '#524a60'][n % 3], '#8a7c86', day * 0.7);
    lens(v, 1, () => {
      for (let r = 0; r < 12; r++) for (let n = -26; n < 34; n++) { const x = n * 58 + (r % 2) * 29; if (Math.abs(x - 200) < 1000) box(x, -50 + r * 24, 55, 21, st(wrapN(n * 5 + r * 3, 7)), 2); }
      // 拱顶、小窗
      for (const x of [-190, 210, 610]) { g.beginPath(); g.moveTo(x - 200, 60); g.quadraticCurveTo(x, -86, x + 200, 60); g.lineTo(x + 200, -900); g.lineTo(x - 200, -900); g.closePath(); g.fillStyle = mix('#1f1a30', '#3f384a', day); g.fill(); g.beginPath(); g.moveTo(x - 200, 60); g.quadraticCurveTo(x, -86, x + 200, 60); g.strokeStyle = mix('#5a5068', '#94868e', day); g.lineWidth = 9; g.stroke(); }
      box(206, 46, 36, 30, day > 0.5 ? '#cfe0e0' : '#2f4284', 2); if (day < 0.5) { oval(232, 56, 5, 5, '#f1ecd8'); } for (const u of [214, 224, 234]) limb([[u, 46], [u, 76]], '#1d1828', 2.4); poly([[206, 78], [242, 78], [176, 244], [96, 244]], day > 0.5 ? 'rgba(255,240,200,.14)' : 'rgba(150,180,255,.08)');
      for (const x of PRISON.rings) { box(x - 6, PRISON.ringY - 12, 12, 12, '#2f2a38', 2); g.beginPath(); g.arc(x, PRISON.ringY + 4, 6, 0, 6.283); g.strokeStyle = '#7d828c'; g.lineWidth = 2.4; g.stroke(); }
      // 门：外面是过道和火把
      const X = PRISON.door; box(X - 48, 74, 96, 156, mix('#5f566c', '#a39499', day), 3); box(X - 37, 86, 74, 144, '#1a1526'); if (tq > 0.03) { glow(X + 10, 130, 120, 0.55 * tq, '255,170,90'); torch(X + 12, 150, 0.9, now, tq); } for (let n = 0; n < 3; n++) box(X - 37, 218 - n * 11, 74 - n * 14, 12, mix('#3a3148', '#6a5e6a', day));
      g.save(); g.translate(X - 37, 0); g.transform(lerp(1, 0.24, open), lerp(0, 0.1, open), 0, 1, 0, 0); for (let n = 0; n < 8; n++) limb([[3 + n * 9.7, 88], [3 + n * 9.7, 230]], '#8a8590', 3.6); for (const y of [94, 158, 222]) limb([[0, y], [74, y]], '#6c6876', 5); box(58, 150, 14, 17, '#b08a4a', 2); g.restore();
      if (crack > 0.02) { const Q = [[150, 40], [142, 66], [156, 88], [146, 112], [160, 136], [150, 164], [158, 196], [150, 226]], R2 = [[270, 58], [262, 80], [274, 104], [268, 130]]; const m = Math.max(2, Math.round(Q.length * cl(crack))); limb(Q.slice(0, m), '#120e1c', 5 * crack + 1); if (crack > 0.5) limb(R2, '#120e1c', 4); }
      box(-1600, 230, 3600, 900, mix('#332b40', '#6a5c66', day)); box(-1600, 230, 3600, 3, 'rgba(10,6,20,.4)'); for (let n = 0; n < 30; n++) limb([[-500 + n * 48, 236 + RN[n] * 40], [-488 + n * 48 + RN[n + 9] * 14, 234 + RN[n] * 40]], '#a08a58', 1.7); if (tq > 0.03) poly([[X - 37, 232], [X + 37, 232], [X - 60, 330], [X - 250, 330]], `rgba(255,180,100,${0.12 * tq * (0.3 + 0.7 * open)})`);
    });
  }

  function city(v, now, { time = 'day', temple = 1, sea: hasSea = 0, stalls = 0, statue = 0, lit = 0, folk = 1 } = {}) {
    sky(time, v, now, { sun: sunAt(time, 60), hills: [tone('#8f9ab0', time), tone('#8a9678', time)], y: 176 });
    if (hasSea) lens(v, 0.3, () => { box(-1500, 160, 3400, 60, tone('#4f93b0', time)); for (let n = 0; n < 20; n++) limb([[-400 + n * 60, 168 + (n % 3) * 7], [-384 + n * 60, 168 + (n % 3) * 7]], 'rgba(230,244,246,.5)', 1.3); });
    lens(v, 0.4, () => { const roof = tone('#c06a48', time); box(-1500, 184, 3400, 400, tone('#c2b48c', time)); if (temple) { poly([[-20, 200], [60, 128], [330, 122], [420, 200]], tone('#a3946c', time)); poly([[240, 124], [330, 122], [420, 200], [290, 200]], tone('#877a58', time)); shrine(196, 130, 0.72, time); } for (let n = -12; n < 18; n++) { const x = n * 70, h = 20 + RN[n + 52] * 22; block(x, 200, 56, h, { time, lit: lit * (n % 3 ? 1 : 0.2), c: '#eadcc0', seed: n + 30 }); poly([[x - 5, 198 - h], [x + 28, 182 - h], [x + 61, 198 - h]], roof); } });
    lens(v, 0.72, () => { box(-1500, 206, 3400, 900, tone('#d6c6a6', time)); for (const [a, b] of [[-760, 40], [300, 1160]]) { box(a, 80, b - a, 134, tone('#c9b294', time)); for (let x = a + 40; x < b; x += 78) { box(x - 14, 160, 28, 54, mix(tone('#5a463e', time), '#ffcb78', lit * 0.8), 2); } poly([[a - 10, 82], [a + 12, 62], [b - 12, 62], [b + 10, 82]], tone('#c06a48', time)); for (let x = a + 4; x <= b; x += 39) pillar(x, 214, 124, 11, '#f0e6d2', time); } if (folk) crowd(44, 298, 212, 10, now, { k: 0.8, time, seed: 70, spread: 8 }); });
    lens(v, 1, () => {
      paving(228, '#d9cbb0', time, 84); if (statue) { box(352, 196, 44, 40, tone('#c9bba0', time)); box(346, 190, 56, 8, tone('#e6dac0', time)); box(346, 232, 56, 7, tone('#b0a184', time)); put(374, 190, 0.95, () => { const c = tone('#d9d4c8', time), d = tone('#b3ada0', time); poly([[-13, 0], [-10, -52], [-13, -78], [13, -78], [10, -50], [15, 0]], c); poly([[2, 0], [4, -78], [13, -78], [10, -50], [15, 0]], d); limb([[11, -74], [26, -92]], c, 7); limb([[-11, -74], [-17, -50], [-8, -40]], d, 7); oval(0, -90, 9, 11, c); }); }
      if (stalls) for (const [x, c] of [[-90, '#b8563f'], [420, '#3f7f8a']]) { for (const u of [-50, 50]) limb([[x + u, 236], [x + u, 150]], tone('#6b4a32', time), 4); poly([[x - 64, 158], [x - 50, 132], [x + 50, 132], [x + 64, 158]], tone(c, time)); for (let n = 0; n < 3; n++) poly([[x - 50 + n * 40, 158], [x - 41 + n * 36, 132], [x - 29 + n * 36, 132], [x - 34 + n * 40, 158]], tone('#ecdcb8', time)); box(x - 54, 204, 108, 32, tone('#9a7048', time), 2); box(x - 58, 199, 116, 7, tone('#c4925f', time), 1); for (let n = 0; n < 6; n++) jar(x - 44 + n * 17, 200, 0.42 + (n % 2) * 0.12, tone(['#b8683c', '#d9a35c'][n % 2], time)); }
      for (const x of [-250, 620]) pillar(x, 238, 230, 34, '#f3ead8', time);
    });
  }

  function audience(v, now, { night = 0, guests = 0, chair = true } = {}) {
    wash([mix('#7a4a4a', '#241a38', night), mix('#a3655a', '#3a2848', night), mix('#c08a72', '#54384e', night)], -120, 220); const dm = (c) => mix(c, '#1e1836', night * 0.5);
    lens(v, 0.66, () => { box(-1500, 30, 3400, 14, dm('#ecdfc6')); box(-1500, 44, 3400, 5, dm(GOLD)); for (let n = -8; n < 13; n++) { const x = n * 150 - 10; box(x - 34, 70, 68, 118, dm('#8f3f42')); g.strokeStyle = dm('#e0b070'); g.lineWidth = 2.4; g.strokeRect(x - 34, 70, 68, 118); if (n % 2) { box(x - 22, 84, 44, 104, night > 0.5 ? '#26346a' : '#bcd8dc'); box(x - 22, 158, 44, 30, night > 0.5 ? '#1f2752' : '#7fa9a0'); } } box(-1500, 196, 3400, 200, dm('#7a3a40')); for (let n = -8; n < 13; n++) pillar(n * 150 + 65, 226, 260, 28, dm('#efe5d2')); });
    lens(v, 1, () => {
      box(-1600, 224, 3600, 900, dm('#d9c8b0')); box(-1600, 224, 3600, 3, 'rgba(60,30,40,.35)'); for (let n = -22; n < 30; n++) for (let r = 0; r < 2; r++) if ((n + r) % 2) { const f = (u, y) => (u * 72 - 200) * (1 + (y - 226) / 130) + 200, y0 = 228 + r * 22, y1 = y0 + 22; poly([[f(n, y0), y0], [f(n + 1, y0), y0], [f(n + 1, y1), y1], [f(n, y1), y1]], dm('#b8998a')); }
      box(230, 230, 230, 12, dm('#c9b59a'), 1); box(244, 222, 204, 10, dm('#e2d2b8'), 1); box(258, 214, 180, 9, dm('#f3e8d4'), 1); limb([[258, 215], [438, 215]], dm(GOLD), 2);
      const q = Math.sin(now * 0.8) * 1.5; poly([[282, -40], [412, -40], [408, 30], [420 + q, 212], [274 + q, 212], [288, 30]], dm('#8c2f3a')); for (let n = 1; n < 7; n++) limb([[284 + n * 18, -30], [278 + n * 19.5 + q, 210]], dm('#6d222c'), 2.6); limb([[270, 14], [424, 14]], dm(GOLD), 5);
      if (chair) { const seat = (x, big) => { const c = dm('#f0e4cc'), d = dm('#c4b294'); box(x - 20, 186, 40, 8, c, 2); for (const u of [-1, 1]) { limb([[x + u * 14, 194], [x - u * 14, 213]], d, 4); } if (big) { box(x + 13, 150, 7, 40, c, 2); limb([[x - 18, 176], [x + 16, 174]], dm(GOLD), 3.4); } box(x - 19, 183, 36, 5, dm('#a83f3a'), 2); }; seat(AUDIENCE.seat, 1); if (guests) { seat(AUDIENCE.seat + 48, 1); seat(AUDIENCE.seat + 94, 1); } }
      for (const x of [236, 470]) { limb([[x, 226], [x, 160]], dm('#a5702c'), 4); limb([[x - 9, 228], [x + 9, 228]], dm('#a5702c'), 4); blaze(x, 158, 12, 17, now); }
    });
  }

  const SEA = { day: ['#4f9ab4', '#4189a6', '#357896', '#2b6786', '#225674'], night: ['#26345f', '#202c54', '#1a2448', '#151d3c', '#101730'], dusk: ['#8a5f7a', '#74506e', '#5d4262', '#493556', '#382a48'] };
  const seaC = (n, storm, time) => { const b = (SEA[time] ?? SEA.day)[n], s = ['#33495c', '#2a3d50', '#223344', '#1a2938', '#14202d'][n]; return mix(b, time === 'night' ? mix(s, '#0e1430', 0.45) : s, cl(storm * 1.4)); };
  const skyOver = (v, now, storm, time) => { if (storm > 0.4) { sky('storm', v, now, { hills: null }); lens(v, 0.2, () => { for (let n = 0; n < 9; n++) oval(-260 + wrapN(n * 150 + now * 9, 1200), -20 + RN[n] * 90, 110, 24, n % 2 ? 'rgba(22,28,42,.55)' : 'rgba(70,82,100,.35)'); }); } else sky(time, v, now, { hills: null, sun: sunAt(time, 90) }); if (time === 'night' && storm > 0.4) E.dim(0.16, '8,10,30'); };
  function voyage(v, now, { storm = 0, time = 'day', coast = 0 } = {}) {
    skyOver(v, now, storm, time);
    lens(v, 0.4, () => { if (coast > 0.01) { g.globalAlpha = cl(coast); poly([[150, 210], [210, 172], [290, 158], [380, 130], [500, 142], [640, 118], [1900, 110], [1900, 300], [150, 300]], tone('#a89a78', time)); poly([[230, 210], [330, 182], [470, 176], [1900, 160], [1900, 300], [230, 300]], tone('#c9b48a', time)); g.globalAlpha = 1; } sea(0, now, { storm: storm * 0.5, base: 186, c: seaC(0, storm, time) }); box(-1600, 220, 3600, 900, seaC(0, storm, time)); });
    lens(v, 0.75, () => { box(-1600, 236, 3600, 900, seaC(1, storm, time)); sea(1, now, { storm: storm * 0.8, base: 190, c: seaC(1, storm, time) }); });
    lens(v, 1, () => { box(-1600, 250, 3600, 900, seaC(2, storm, time)); sea(1.6, now, { storm, base: 196, c: seaC(2, storm, time) }); });
    if (storm > 0.4) S.rain(now, 0.3 * storm);
  }
  /** 船前面的浪：放进 lens(v, 1, …)，画在船后面 */
  const swell = (now, storm = 0, time = 'day') => { sea(3, now, { storm, base: 190, c: seaC(3, storm, time) }); box(-1600, 300, 3600, 900, seaC(4, storm, time)); sea(4, now, { storm, base: 206, c: seaC(4, storm, time) }); };
  /** 运粮的大海船：(x, y) 吃水线中点，船头朝右，k 1 时约 330 长。deck 甲板上画的人（原点甲板中点，人用 k 0.5）；sail 0–1；split 0–1 船尾散开（27 章） */
  const bigship = (x, y, k = 1, { sail = 1, rot = 0, now = 0, deck = null, split = 0, time = 'day', lamp = 0 } = {}) => put(x, y, k, () => {
    const w = (c) => tone(c, time), rope = w('#5a3d2c'), hull = [[-150, -62], [-128, -26], [-60, -20], [70, -20], [128, -30], [162, -58], [146, -14], [118, 16], [84, 32], [-92, 32], [-128, 10], [-146, -22]], sway = Math.sin(now * 1.7) * 2;
    for (const [mx, h, hw, sh] of [[-6, 176, 74, 104], [104, 104, 30, 46]]) { limb([[mx, -18], [mx + (mx > 50 ? 16 : 0), -h]], w('#6b4530'), mx > 50 ? 4 : 6); const px = mx + (mx > 50 ? 13 : 0), t = -h + 12, s = lerp(9, sh, sail), b = (13 + sway) * sail; limb([[px - hw - 4, t], [px + hw + 4, t]], w('#6b4530'), 4); g.beginPath(); g.moveTo(px - hw, t); g.lineTo(px + hw, t); g.quadraticCurveTo(px + hw + b, t + s / 2, px + hw - 5, t + s); g.quadraticCurveTo(px + b, t + s + 7 * sail, px - hw + 5, t + s); g.quadraticCurveTo(px - hw + b, t + s / 2, px - hw, t); g.fillStyle = w('#efe0bd'); g.fill(); if (sail > 0.3) { for (let n = 1; n < 4; n++) limb([[px - hw + 3, t + (s * n) / 4], [px + b * 0.8, t + (s * n) / 4 + 4], [px + hw + b * 0.4, t + (s * n) / 4]], w('#cdb88e'), 1.4); } }
    for (const u of [-122, 92]) limb([[u, -26], [-6, -174]], rope, 1.4); limb([[150, -50], [-6, -174]], rope, 1.2);
    if (split < 0.02) {poly([[-134, -28], [-134, -52], [-88, -52], [-84, -24]], w('#a5764a')); box(-138, -57, 56, 6, w('#c4925f'), 1); box(-120, -46, 11, 15, mix(w('#3a2620'), '#ffcb78', lamp)); if (lamp) glow(-114, -40, 60, 0.6 * lamp); }
    if (deck) put(0, -20, 1, deck);
    const col = w('#8a5436'), lo = w('#6d3f28'); if (split > 0.02) { const m = split; put(-90 - 24 * m, 8 + 18 * m, 1, () => { poly([[-60, -70], [-38, -34], [8, -28], [16, 0], [4, 20], [-38, 10], [-56, -26]], col); for (let n = 0; n < 6; n++) put(-40 + n * 20 - m * 30 * RN[n], 6 + RN[n + 5] * 16 * m, 1, () => box(-14, -3, 30, 5, n % 2 ? lo : w('#a5764a'), 1), (RN[n + 9] - 0.5) * 2 * m); }, -0.3 * m); poly([[-66, -20], [70, -20], [128, -30], [162, -58], [146, -14], [118, 16], [84, 32], [-60, 32], [-74, 12], [-58, 0], [-76, -10]], col); } else { poly(hull, col); g.beginPath(); g.moveTo(-148, -58); g.bezierCurveTo(-166, -86, -146, -100, -132, -88); g.strokeStyle = w('#e0b060'); g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); }
    limb(split > 0.02 ? [[-62, -19], [70, -20], [128, -30], [162, -58]] : [[-150, -62], [-128, -26], [-60, -20], [70, -20], [128, -30], [162, -58]], w('#e0b060'), 4); for (let n = 0; n < 3; n++) limb([[(split > 0.02 ? -58 : -138) + n * 8, -8 + n * 11], [140 - n * 11, -8 + n * 11]], lo, 2.2); if (split < 0.02) for (const u of [-126, -114]) { limb([[u, -36], [u - 22, 30]], w('#5a3a28'), 4); poly([[u - 18, 18], [u - 28, 36], [u - 18, 40], [u - 11, 22]], w('#5a3a28')); }
  }, rot);
  function deck(v, now, { storm = 0, time = 'day', sail = 1, crew = null, coast = 0, cargo = 1 } = {}) {
    const rot = Math.sin(now * (0.55 + storm * 0.7)) * (0.008 + 0.06 * storm), w = (c) => mix(tone(c, time), '#26344a', storm * 0.24);
    skyOver(v, now, storm, time); lens(v, 0.4, () => { if (coast > 0.01) { g.globalAlpha = cl(coast); poly([[60, 210], [180, 164], [330, 150], [520, 160], [1900, 130], [1900, 300], [60, 300]], w('#a89a78')); g.globalAlpha = 1; } box(-1600, 206, 3600, 900, seaC(0, storm, time)); sea(0, now, { storm: storm * 0.7, base: 176, c: seaC(0, storm, time) }); });
    lens(v, 0.8, () => { box(-1600, 240, 3600, 900, seaC(1, storm, time)); sea(1, now, { storm: storm * 0.9, base: 180, c: seaC(1, storm, time) }); });
    lens(v, 1, () => put(200, 240, 1, () => { g.translate(-200, -240);
      const X = DECK.mast; limb([[X, 236], [X, -300]], w('#6b4530'), 13); limb([[X + 4, 236], [X + 4, -300]], w('#54362a'), 4); for (let n = 0; n < 4; n++) limb([[X - 7, 196 + n * 4], [X + 7, 197 + n * 4]], w('#d9b878'), 2.6);
      const h = lerp(16, 116, sail), q = Math.sin(now * (2 + storm * 4)) * (3 + 7 * storm); limb([[X - 230, -30], [X + 230, -30]], w('#6b4530'), 9); g.beginPath(); g.moveTo(X - 214, -27); g.lineTo(X + 214, -27); g.quadraticCurveTo(X + 228 + q, -27 + h / 2, X + 200, -27 + h); g.quadraticCurveTo(X + q * 2, -17 + h, X - 200, -27 + h); g.quadraticCurveTo(X - 206 + q, -27 + h / 2, X - 214, -27); g.fillStyle = w('#efe0bd'); g.fill(); if (sail > 0.3) for (let n = -4; n <= 4; n++) limb([[X + n * 44, -26], [X + n * 43 + q * 0.5, -24 + h]], w('#d3c096'), 1.6);
      for (const u of [-250, 250]) limb([[X + u, 214], [X, -120]], w('#5a3d2c'), 2.4);
      for (let n = -9; n < 15; n++) limb([[n * 46, 196], [n * 46, 230]], w('#7a4d32'), 5); limb([[-420, 196], [700, 196]], w('#a5764a'), 7); limb([[-420, 212], [700, 212]], w('#8a5c3c'), 3.6);
      box(-1600, 226, 3600, 900, w('#a5764a')); limb([[-1600, 227], [1900, 227]], w('#c99a66'), 3); for (const y of [240, 257, 278, 304]) limb([[-1600, y], [1900, y]], w('#7f5735'), 1.7); for (let n = 0; n < 30; n++) limb([[-500 + n * 52, 227 + (n % 3) * 15], [-502 + n * 52, 240 + (n % 3) * 18]], w('#7f5735'), 1.4);
      if (cargo) { for (const [x, k] of [[338, 1.2], [362, 1], [-40, 1.1]]) jar(x, 234, k, w('#b8683c')); box(376, 200, 44, 34, w('#8a6440'), 2); limb([[376, 217], [420, 217]], w('#6b4a30'), 2); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(-84, 233 - n * 4, 20 - n, 6, 0, 0, 6.283); g.strokeStyle = w(n % 2 ? '#c4a468' : '#a98a52'); g.lineWidth = 4; g.stroke(); } }
      crew?.();
    }, rot)); if (storm > 0.4) S.rain(now, 0.34 * storm);
  }

  return { E, dim: E.dim, bowing: E.bowing, tone, mix, risen, little, crowd, chainOf, stocks, scroll, torch, loaf, table, matt, pebbles, holy, block, pillar, shrine, paving, skyline, upper, street, gate, portico, council, prison, city, audience, voyage, swell, bigship, deck };
}

const W3 = (n, m) => ((n % m) + m) % m;
/** 头在哪、手在哪：和 people.js 的骨架同一个算法，好把头盔、铁链、包袱挂准 */
export const headAt = (x, y, { k = 1, face = 1, lean = 0, nod = 0, sit = 0, seat = 14 } = {}) => { const hx = lerp(0, -4, sit) + Math.sin(lean) * 35, hy = lerp(-47, -seat, sit) - Math.cos(lean) * 35, n = lean * 0.55 + nod; return [x + face * k * (hx + Math.sin(n) * 15), y + k * (hy - Math.cos(n) * 15), n]; };
export const handAt = (x, y, h, { k = 1, face = 1, lean = 0, sit = 0, seat = 14, o = 5 } = {}) => { const sx = lerp(0, -4, sit) + Math.sin(lean) * 35 + o, sy = lerp(-47, -seat, sit) - Math.cos(lean) * 35 + 5, d = Math.hypot(h[0] - sx, h[1] - sy), q = d > 39.8 ? 39.8 / d : 1; return [x + face * k * (sx + (h[0] - sx) * q), y + k * (sy + (h[1] - sy) * q)]; };
/** 手腕上的铁铐，手在 (x, y) */
export const cuffs = (S) => (x, y, face = 1, k = 1) => { S.limb([[x - 3.6 * face * k, y - 3.4 * k], [x - 1.6 * face * k, y + 3.4 * k]], '#565b66', 4.4 * k); S.limb([[x - 3.4 * face * k, y - 2.6 * k], [x - 2 * face * k, y + k]], '#a9afb9', 1.4 * k); };
/** 戴锁链的人（不写 who 就是保罗）：两只手腕扣着铁铐，中间一条链子。h1 h2 手的位置（以脚底为原点）；sag 链子垂多少；free 1 没戴锁链。21–28 章都用这一个 */
export const prisoner = (S, A) => { const cuff = cuffs(S); return (x, y, { k = 1.02, face = 1, h1, h2, sag, free = 0, who = 'paulold', ...o } = {}) => {
  const sit = o.sit ?? 0, seat = o.seat ?? 14, p1 = h1 ?? (sit > 0.5 ? [22, -seat - 11] : [15, -45]), p2 = h2 ?? (sit > 0.5 ? [13, -seat - 9] : [4, -42]);
  S.person(who, x, y, { k, face, h1: p1, h2: p2, ...o }); if (free) return;
  const q = { lean: o.lean ?? 0, sit, seat }, a = handAt(0, 0, p1, q), b = handAt(0, 0, p2, { ...q, o: -4 });
  S.put(x, y, k, () => { A.chainOf(b[0], b[1] + 2, a[0], a[1] + 2, sag ?? Math.max(5, 11 - Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.12)); cuff(b[0], b[1]); cuff(a[0], a[1]); }, 0, face);
}; };

// ── 营房、台阶、公会（21–23 章） ──
export const V = (c, d, s, more) => ({ top: c, cloth: c, shade: d, sash: s, ...more });
export const BARRACKS_FOLK = {
  agabus: { ...FOLK.elder, ...V('#7d8a6a', '#5e6a4e', '#3a2a22', { wrap: '#cfc4a8', band: '#5e6a4e' }) },
  mate: { ...ACTS_FOLK.aristarchus },
  vow1: { ...FOLK.john, ...V('#8f9aa8', '#6c7684', '#d9c08a', { hair: '#2a1c1a', beard: '#2a1c1a' }) }, vow2: { ...FOLK.john, ...V('#b8926a', '#91704c', '#5f7f8a', { hair: '#4a3024', beard: '#4a3024' }) }, vow3: { ...FOLK.john, ...V('#7f8f6a', '#606e4e', '#e0c890', { hair: '#1d1518' }) }, vow4: { ...FOLK.john, ...V('#a87a72', '#835c55', '#e9dcc0', { hair: '#5a3a2a', beard: '#5a3a2a' }) },
  asian: { ...FOLK.man, ...V('#5a4a78', '#42355c', '#e0a040', { hair: '#17131a', beard: '#17131a', wrap: '#d9a24a', band: '#5a4a78' }) }, asian2: { ...FOLK.man, ...V('#8a4a3a', '#69372b', '#d9c08a', { wrap: '#e2d6bc', band: '#69372b' }) }, greek: { ...FOLK.governor, ...V('#5f9fb0', '#467a88', '#f3ead9', { edge: '#f3ead9', hair: '#8a5a34' }) }, nephew: { ...FOLK.john, ...V('#d9964a', '#b07432', '#4f6f8a', { hair: '#2a1c1a' }) },
};
/** go 走路的相位、roman 有头盔的罗马兵、kneel 跪、mob 镜头前的人群背影、veil 压暗、fist 近看的拳头 */
export const barracks = (S, A, K) => {
  const { g } = K, { poly, limb, box, oval, glow, put, lens, person } = S, { mix, tone } = A;
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  /** 罗马兵：斗篷、头盔的冠毛；shield 方盾，spear 长矛 */
  const roman = (who, x, y, o = {}, { shield = 0, spear = 0, cape = who === 'trib' ? '#6d1d26' : null, crest = who === 'legion' ? null : who === 'trib' ? '#c8343a' : '#b8433a' } = {}) => {
    const { k = 1, face = 1, lean = 0 } = o, sx = x + face * k * Math.sin(lean) * 35, sy = y - k * (47 + Math.cos(lean) * 35);
    if (cape) poly([[sx + face * 8 * k, sy], [sx - face * 11 * k, sy + 2 * k], [sx - face * 22 * k, y - 16 * k], [sx - face * 2 * k, y - 14 * k]], cape);
    if (spear) { const [a, b] = handAt(x, y, o.h1 ?? [22, -52], o); limb([[a, y], [a, b - 74 * k]], '#8a6238', 2.6 * k); poly([[a - 3.4 * k, b - 72 * k], [a, b - 88 * k], [a + 3.4 * k, b - 72 * k]], '#c9ced6'); }
    person(who, x, y, spear && !o.h1 ? { ...o, h1: [22, -52] } : o);
    const [hx, hy, n] = headAt(x, y, o); put(hx, hy, k, () => { const c = who === 'trib' ? '#d9ae4c' : who === 'cent' || who === 'julius' ? '#b4b8c0' : '#9ea3ad'; poly([[-12, 1], [-11, -9], [-4, -15], [5, -15], [12, -8], [12, -5], [-2, -5], [-6, 4]], c); poly([[-6, -4], [-1, -4], [1, 8], [-4, 8]], c); limb([[-11, -4], [12, -5.4]], mix(c, '#4a3a3a', 0.35), 1.6); if (crest) poly([[-14, -6], [-13, -17], [-4, -23], [7, -22], [12, -15], [4, -15], [-4, -15], [-10, -8]], crest); }, n * face, face);
    if (shield) put(x + face * 15 * k, y - 44 * k, k, () => { box(-13, -26, 26, 54, '#8f2f30', 5); box(-11, -24, 22, 50, '#a83a38', 4); limb([[0, -22], [0, 24]], '#e0b060', 2.4); limb([[-10, 1], [10, 1]], '#e0b060', 2.4); oval(0, 1, 5, 6, '#e6c47a'); });
  };
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1; limb([[x - 3 * f * k, y - 4 * k], [x - 21 * f * k, y - 3 * k]], ({ ...FOLK, ...ACTS_FOLK, ...BARRACKS_FOLK })[who].shade, 8 * k); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip(); person(who, x, y + 25 * k, o); g.restore(); };
  /** 从背后看的人群，站在镜头前面：up 0–1 多少拳头举着 */
  const COATS = ['#6f5a48', '#7f6a8a', '#8a5a4a', '#5a7478', '#9a8258', '#6a7a58', '#a07a5a'], CAPS = ['#2a1c1a', '#d8ccb0', '#3a2a22', '#c2a878', '#8a8078', '#241a1a', '#b4beb8'];
  const mob = (v, x0, x1, y, now, { up = 0, rows = 3, k = 1, seed = 0, step = 27 } = {}) => { const h = 500 / v.z; for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) {
    if (x < v.cx - h || x > v.cx + h) continue; const i = (n * 7 + r * 31 + seed) % 190, X = x + (RN[i] - 0.5) * 10, Y = y + r * 17 + RN[i + 7] * 9 + Math.sin(now * (1.2 + up * 4) + i) * (0.6 + up * 1.6), c = COATS[i % 7], arm = cl((up - RN[i + 200] * 0.62) * 3);
    put(X, Y, k, () => { if (arm > 0.03) { const s = i % 2 ? 1 : -1, w = Math.sin(now * 5 + i) * 3, e = [s * (15 + w * 0.3), lerp(16, -12, arm)], f = [s * (12 + w), lerp(30, -35, arm)]; limb([[s * 11, 8], e, f], '#a26a44', 6); limb([[s * 11, 8], e], c, 8.5); oval(f[0], f[1], 4.8, 5, '#a26a44'); }
      poly([[-17, 110], [-15, 10], [-8, 1], [8, 1], [15, 10], [17, 110]], c); poly([[3, 1], [8, 1], [15, 10], [17, 110], [6, 110]], mix(c, '#2a1c2a', 0.22)); oval(0, -8, 9, 10.6, CAPS[(i * 3 + r) % 7]); if (i % 3 === 0) poly([[-8.6, -7], [8.6, -7], [11, 12], [-11, 12]], CAPS[(i * 3 + r) % 7]); }); } };
  const veil = (a, c = '8,6,20') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1700, -1000, 3900, 2600); } };
  /** 一只近看的前臂和拳头：从 (x0, y0) 伸到 (x1, y1)，手在 (x1, y1) */
  const fist = (x0, y0, x1, y1, skin, sleeve, k = 1) => { const t = Math.atan2(y1 - y0, x1 - x0), dk = mix(skin, '#3a1c18', 0.24); limb([[x0, y0], [lerp(x0, x1, 0.45), lerp(y0, y1, 0.45)]], sleeve, 62 * k); limb([[x0, y0], [x1, y1]], skin, 33 * k); put(x1, y1, k, () => { oval(12, 0, 27, 22, skin); for (let n = 0; n < 4; n++) limb([[20, -14 + n * 9.4], [35, -13 + n * 8.6]], n % 2 ? mix(skin, '#3a1c18', 0.08) : skin, 10); for (let n = 1; n < 4; n++) limb([[24, -18.6 + n * 9.2], [37, -17 + n * 8.6]], dk, 1.3); limb([[2, -15], [18, -21], [30, -17]], skin, 10); limb([[8, -12], [20, -16]], dk, 1.2); }, t); };
  return { go, roman, kneel, mob, veil, fist };
};
/** 圣殿旁边的营房和台阶：平台 y = FORT.top（x 262 往右），门 x = FORT.door；人在台阶上脚底用 onStair(x) */
export const FORT = { floor: 240, top: 168, x0: 96, x1: 262, door: 396 }, onStair = (x) => lerp(FORT.floor, FORT.top, cl((x - FORT.x0) / (FORT.x1 - FORT.x0)));
export const fortress = (S, A, g) => (v, now, { time = 'day', open = 0.2 } = {}) => {
  const { box, limb, poly, lens, sky, glow } = S, { tone, mix, holy, pillar, paving, crowd } = A, c = tone('#b9a184', time), d = tone('#9a8268', time), lt = tone('#d8c3a0', time);
  sky(time, v, now, { sun: [40, 20, 15], hills: [tone('#a89a8c', time), tone('#96826e', time)], y: 176 });
  lens(v, 0.42, () => { box(-1500, 178, 3400, 600, tone('#d8c49c', time)); holy(70, 184, 1.35, time); });
  lens(v, 0.72, () => { box(-1500, 200, 1780, 700, tone('#d2bc90', time)); box(-1500, 118, 1760, 16, tone('#a5623f', time)); box(-1500, 132, 1760, 9, tone('#ecdcb8', time)); for (let n = -16; n < 5; n++) pillar(n * 58 - 10, 214, 76, 13, '#efe2c6', time); });
  lens(v, 1, () => {
    paving(230, '#cfb78e', time);
    box(236, -900, 1700, 1140, c); box(214, -160, 60, 400, mix(d, '#fff0d0', 0.08)); box(206, -168, 1700, 12, lt); for (let n = 0; n < 40; n++) box(206 + n * 42, -190, 25, 24, n % 2 ? c : lt);
    box(1900, 0, 10, 10, c); for (let r = 0; r < 26; r++) { const y = -150 + r * 15; limb([[236, y], [1900, y]], 'rgba(70,44,40,.14)', 1.3); for (let n = 0; n < 24; n++) limb([[246 + n * 46 + (r % 2) * 23, y], [246 + n * 46 + (r % 2) * 23, y + 15]], 'rgba(70,44,40,.12)', 1.3); }
    for (const x of [318, 486, 580, 680]) { box(x - 6, -8, 12, 32, tone('#4a352e', time), 2); box(x - 10, 24, 20, 4, lt); }
    const X = FORT.door; box(X - 44, 36, 88, 134, d, 3); g.beginPath(); g.moveTo(X - 34, 170); g.lineTo(X - 34, 76); g.arc(X, 76, 34, Math.PI, 0); g.lineTo(X + 34, 170); g.closePath(); g.fillStyle = '#2e2028'; g.fill(); if (open > 0.1) glow(X, 130, 60, 0.3 * open, '255,180,100');
    { const w = 34 * (1 - open * 0.75); for (const f of [-1, 1]) { const a = f < 0 ? X - 34 : X + 34 - w; box(a, 74, w, 96, tone('#6f4a34', time)); for (const y of [90, 124, 156]) limb([[a + 1, y], [a + w - 1, y]], tone('#3f3436', time), 3.4); } }
    // 台阶一级一级，平台在上面
    const m = 9, dx = (FORT.x1 - FORT.x0) / m, dy = 72 / m; for (let n = 0; n < m; n++) { const x = FORT.x0 + n * dx, y = FORT.floor - (n + 1) * dy; box(x, y, 1900 - x, 300, tone(n % 2 ? '#d9c6a2' : '#cdb891', time)); limb([[x, y + 1], [x + dx + 2, y + 1]], tone('#f2e4c6', time), 2.2); limb([[x, y + 2], [x, y + dy]], 'rgba(80,54,46,.28)', 1.6); }
    box(FORT.x1, 168, 1700, 400, tone('#c4ae88', time)); limb([[FORT.x1, 169], [1900, 169]], tone('#f2e4c6', time), 2.6); for (let r = 0; r < 5; r++) { limb([[FORT.x1, 184 + r * 15], [1900, 184 + r * 15]], 'rgba(80,54,46,.16)', 1.3); for (let n = 0; n < 30; n++) limb([[284 + n * 44 + (r % 2) * 22, 184 + r * 15], [284 + n * 44 + (r % 2) * 22, 199 + r * 15]], 'rgba(80,54,46,.13)', 1.3); }
  });
};
/** 台阶平台上：保罗两只手锁着，两边是兵，千夫长在右边，底下是人群。hand 举手，talk 说话，point 指着圣殿，up 多少拳头，dust 扬起的土，wonder 千夫长摸不着头脑 */
export const landing = (S, A, K, fort) => { const { oval, poly, lens, person, cam } = S, { roman, mob } = barracks(S, A, K); return ({ now, p }) => {
  const v = cam(p, now), D = p.dust ?? 0, br = (n) => Math.sin(now * 1.3 + n) * 0.6; fort(v, now, { open: 0.7 });
  lens(v, 1, () => {
    const T = FORT.top, f = p.face < 0 ? -1 : 1, X = 304, pt = p.point ?? 0, o = { face: f, nod: p.talk * -0.04, h1: pt > 0.05 ? [lerp(16, 42, pt), lerp(-50, -88, pt)] : p.hand > 0.05 ? [lerp(14, 27, p.hand), lerp(-44, -106, p.hand)] : p.talk > 0.4 ? [27, -52 + Math.sin(now * 2) * 2] : [13, -42], h2: [9, -41], breath: br(0) }, a = handAt(X, T, o.h1, o), b = handAt(X, T, o.h2, { ...o, o: -4 });
    roman('legion', 456, T, { face: -1 }, { shield: 1, spear: 1 });
    const s1 = { face: 1, h1: [24, -46] }, s2 = { face: -1, h1: [24, -46] }, L = handAt(258, onStair(258), s1.h1, s1), R = handAt(390, T, s2.h1, s2);
    roman('legion', 390, T, s2, {}); A.chainOf(b[0], b[1], R[0], R[1], 20);
    const w = p.wonder ?? 0; roman('trib', 352, T, { k: 1.04, face: -1, lean: p.talk * 0.06 - w * 0.08, nod: w * 0.12, h1: w > 0.4 ? [18, -92] : p.talk > 0.4 ? [16, -44] : null, breath: br(2) });
    roman('legion', 258, onStair(258), s1, {}); person('paulold', X, T, o);
    poly([[X - 4, T - 74], [X + 3, T - 72], [X - 2, T - 58]], '#a26a44'); for (const [u, h] of [[-9, 60], [6, 44], [-3, 30]]) oval(X + u, T - h, 3.4, 2, 'rgba(226,204,164,.75)', 0.4);
    A.chainOf(a[0], a[1], L[0], L[1], p.hand > 0.3 || pt > 0.3 ? 12 : 22); for (const q of [a, b]) cuffs(S)(q[0], q[1], f);
    if (D > 0.02) for (let n = 0; n < 7; n++) { const u = W3(now * 0.42 + n * 0.145, 1), x = -90 + n * 52 + u * 26, y = 226 - Math.sin(u * Math.PI) * (110 + RN[n] * 50); S.fade(D * Math.min(1, u * 8, (1 - u) * 8), () => S.put(x, y, 1, () => { poly([[-22, -8], [-4, -14], [18, -8], [26, 8], [6, 4], [-8, 14], [-26, 8]], ['#8a5a4a', '#5a7478', '#d8ccb0', '#7f6a8a', '#9a8258'][n % 5]); S.limb([[-14, -4], [2, -8], [16, -2]], 'rgba(40,24,30,.3)', 2); }, now * 2 + n)); }
    if (D > 0.02) for (let n = 0; n < 22; n++) { const u = W3(now * 0.16 + RN[n], 1); oval(-190 + RN[n + 30] * 470, 250 - u * 170, 22 + u * 38, 13 + u * 24, `rgba(222,190,138,${0.34 * D * Math.sin(Math.PI * u)})`); }
    mob(v, -520, 250, 232, now, { up: p.up, rows: 4 });
    if (D > 0.02) for (let n = 0; n < 16; n++) { const u = W3(now * 0.2 + RN[n + 60], 1); oval(-190 + RN[n + 80] * 470, 262 - u * 120, 20 + u * 34, 12 + u * 20, `rgba(228,200,150,${0.3 * D * Math.sin(Math.PI * u)})`); }
  });
}; };
/** 一间普通的屋子：win 窗外看得见什么（'sea' 'day' 'night' null），door 左边门开多少，dk 屋里多暗 */
export const roomSet = (S, A) => (v, now, { wall = '#d9b98c', low = '#b78f62', floor = '#a07850', win = 'day', wx = [120, 292], door = 0, dx = -40, dk = 0, dkC = '#1b1734', shelf = 1, rug = null } = {}) => {
  const { box, limb, poly, lens, wash, oval, glow, jar } = S, { mix } = A, dm = (c) => mix(c, dkC, dk); wash([dm(wall), dm(wall)]);
  lens(v, 0.92, () => {
    box(-1500, -900, 3400, 1140, dm(wall)); box(-1500, 176, 3400, 60, dm(low)); limb([[-1500, 176], [1900, 176]], dm(mix(low, '#3a2020', 0.3)), 2.2); for (let n = 0; n < 34; n++) box(-700 + n * 56, 20 + RN[n + 3] * 150, 17, 2.4, 'rgba(90,56,40,.15)', 1);
    if (win) for (const x of wx) { box(x - 30, 58, 60, 74, dm(mix(wall, '#fff4d8', 0.35)), 2); const nite = win === 'night'; box(x - 23, 65, 46, 60, nite ? '#1c2a5c' : '#a9d3dc', 1); if (win === 'sea') { box(x - 23, 98, 46, 27, '#3f8aa8'); for (let n = 0; n < 3; n++) limb([[x - 18 + n * 14, 105 + n * 5], [x - 10 + n * 14, 105 + n * 5]], '#cfe8ea', 1.3); poly([[x - 6, 98], [x - 6, 84], [x + 6, 94]], '#f3e6c4'); limb([[x - 10, 98], [x + 8, 98]], '#7a4d32', 3); } else if (nite) { for (let n = 0; n < 6; n++) oval(x - 18 + RN[n + x % 50] * 38, 70 + RN[n + 9] * 46, 1, 1, '#f3ecd4'); } else { box(x - 23, 104, 46, 21, '#cdb387'); box(x - 14, 94, 18, 12, '#e0c89c'); } limb([[x, 65], [x, 125]], dm('#8a5d3f'), 2.4); box(x - 34, 131, 68, 6, dm(mix(low, '#fff0d0', 0.3)), 1); }
    if (shelf) { box(188, 88, 46, 5, dm('#7a5236')); jar(200, 88, 0.55, dm('#b8683c')); jar(220, 88, 0.42, dm('#d9a35c')); }
    box(-1500, -30, 3400, 14, dm('#8a5d3f')); for (let n = -16; n < 20; n++) box(n * 92 - 8, -26, 15, 24, dm('#6b452f'), 2);
    if (door !== null) { box(dx - 38, 78, 76, 156, dm(mix(low, '#fff0d0', 0.25)), 2); box(dx - 30, 86, 60, 148, win === 'night' ? '#141c40' : '#f0dfb6'); if (door < 0.98) box(dx - 30, 86, 60 * (1 - door), 148, dm('#7a5236')); }
  });
  lens(v, 1, () => { box(-1600, 228, 3600, 900, dm(floor)); box(-1600, 228, 3600, 3, 'rgba(40,20,30,.3)'); for (let n = -14; n < 22; n++) limb([[n * 88, 231], [(n * 88 - 200) * 1.7 + 200, 340]], 'rgba(50,26,30,.16)', 1.5); if (rug) { poly([[60, 236], [352, 236], [390, 264], [24, 264]], dm(rug)); limb([[54, 240], [358, 240]], dm('#e8c07a'), 1.6); limb([[28, 260], [386, 260]], dm('#e8c07a'), 1.6); } });
};
/** 公会：大祭司坐在右边，后面长凳左五个是撒都该人（蓝白），右四个是法利赛人（褐黄）。riot 0–1 两边站起来对着喊 */
export const COUNCIL_FOLK = { sad: { ...FOLK.elder, ...V('#4f7396', '#39577a', '#f0c46a', { wrap: '#f3ead9', band: '#39577a', beard: '#6a5a50' }) }, sad2: { ...FOLK.elder, ...V('#7f9fb8', '#5f7f98', '#e0c07a', { wrap: '#e6dcc4', band: '#5f7f98' }) }, phar: { ...FOLK.elder, ...V('#8a5a3a', '#69422a', '#e9dcc0', { wrap: '#efe2c0', band: '#69422a', beard: '#4a3a30' }) }, phar2: { ...FOLK.elder, ...V('#b08a4a', '#8a6a36', '#e9dcc0', { wrap: '#d8c49a', band: '#69422a' }) } };
export const councilOf = (S, A, K) => { const { lens, person } = S, { go } = barracks(S, A, K); return ({ now, p, B }, extra) => {
  const v = S.cam(p, now), r = p.riot ?? 0; A.council(v, now, { seated: 0, fires: [-118, 470] }); // 火盆挪到两头，免得挡在长老身上
  lens(v, 0.92, () => { for (let n = 0; n < 9; n++) { const L = n < 5, w = ['sad', 'sad2', 'sad', 'sad2', 'sad', 'phar', 'phar2', 'phar', 'phar2'][n], x = -64 + n * 40 + (L ? r * 10 : -r * 10), up = r > 0.3; person(w, x, up ? 206 : 201 + (n % 2) * 3, { k: 0.76, face: L ? 1 : -1, sit: 1 - cl(r * 2), seat: 24, lean: r * 0.2, nod: 0.05, h1: up ? [lerp(20, 34, (n % 3) / 2), -84 - (n % 2) * 14 + Math.sin(now * 5 + n) * 6] : null, breath: Math.sin(now * 1.2 + n) * 0.6 }); } });
  lens(v, 1, () => { extra(v, r, go(p, B, 'px', now)); });
}; };

// ── 该撒利亚（24–26 章） ──
const dye = (base, c, d, sash, more = {}) => ({ ...base, top: c, cloth: c, shade: d, sash, ...more });
export const CAESAREA_FOLK = {
  tertullus: dye(FOLK.governor, '#ece4cc', '#bdb08c', '#4f7a5a', { hair: '#1d1518', edge: '#4f7a5a', robe: 1 }), drusilla: dye(FOLK.woman, '#d0785a', '#a85a40', '#f4cf7d', { wrap: undefined, bun: 1, edge: '#f4cf7d', crown: 1 }),
  farmer2: dye(FOLK.sailor, '#d8c9a8', '#b5a582', '#a8543a', { top: '#a8543a', turban: '#d9a24a' }), friend: dye(FOLK.man, '#7fa08a', '#5f7f6b', '#e9dcc0', { beard: '#2a1c1a' }), fanner: dye(FOLK.servant, '#e6d6b2', '#c0ad86', '#2f8a8f', { skin: '#a0653f', gown: 1 }),
};
/** 24–26 章共用：paul 戴锁链的保罗、seaView 看得见海的窗、cell 海边的屋子、port 港口、terrace 海边的廊子、doorway 大厅通海的门、full 坐满人的大厅 */
/** 自己带演员的用 caesarea(K)；已经有 S、A 的章用 caesareaOn(S, A, K) */
export const caesarea = (K, MORE = {}) => { const S = bibleStage(K, { ...ACTS_FOLK, ...CAESAREA_FOLK, ...MORE }); return caesareaOn(S, actsStage(S, K), K); };
export const caesareaOn = (S, A, K) => {
  const { g } = K, { roman } = barracks(S, A, K), { poly, limb, box, oval, glow, put, wash, lens, person, sky, sea } = S, { mix, tone, pillar } = A;
  const going = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const paul = prisoner(S, A);
  const YEAR = [['#8fc4dc', '#e2ecd6', '#4189a6'], ['#58b0e0', '#fbe9b0', '#2f93b4'], ['#75869c', '#c3c8cf', '#4a6478'], ['#58b0e0', '#fbe9b0', '#2f93b4'], ['#75869c', '#c3c8cf', '#4a6478']];
  const sail = (x, y, k, c = '#f4e6c4') => put(x, y, k, () => { poly([[-13, -4], [13, -4], [9, 2], [-9, 2]], '#7a4a34'); limb([[0, -4], [0, -25]], '#5a3a28', 1.4); poly([[-9, -24], [9, -24], [11, -8], [-7, -8]], c); });
  /** 一个开口外面的海：夹在 (x, y, w, h) 里。year 0–4 夏冬轮流；night 0–1；ships 几条船，off 船走到哪 */
  const seaView = (x, y, w, h, now, { year = 0, night = 0, ships = 1, off = 0, big = 1 } = {}) => {
    const i = cl(Math.floor(year), 0, 3), f = cl(year - i), c = [0, 1, 2].map((n) => mix(mix(YEAR[i][n], YEAR[i + 1][n], f), ['#0f1638', '#39406e', '#1a2650'][n], night)), hz = y + h * 0.56;
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const q = g.createLinearGradient(0, y, 0, hz); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); g.fillStyle = q; g.fillRect(x, y, w, h);
    if (night > 0.5) { for (let n = 0; n < 8; n++) oval(x + RN[n + 5] * w, y + RN[n + 25] * h * 0.45, 0.9, 0.9, '#f1ecd8'); oval(x + w * 0.74, y + h * 0.2, 5, 5, '#f1ecd8'); }
    box(x, hz, w, h, c[2]); for (let n = 0; n < 9; n++) { const u = x + ((RN[n] * w + now * 2.4) % w), m = hz + 4 + (n % 4) * h * 0.1; limb([[u - 4, m], [u + 4, m]], 'rgba(240,248,246,.45)', 1.2); }
    for (let n = 0; n < ships; n++) { const u = ((((n * 0.43 + 0.3 + off + now * 0.006) % 1.3) + 1.3) % 1.3) - 0.15; sail(x + u * w, hz + 5 + n * 5 * big, (0.62 + n * 0.16) * big, mix('#f4e6c4', '#6a6a94', night)); } g.restore();
  };
  /** 大厅左边通海的门，画在 A.audience 之后、人之前 */
  const doorway = (now, night = 0) => { const X = -176; box(X - 62, 66, 124, 162, '#ecdfc6', 1); box(X - 70, 56, 140, 13, '#d3bd98', 1); seaView(X - 48, 78, 96, 150, now, { night, ships: 1 }); const w = Math.sin(now * 1.1) * 5; for (const e of [-1, 1]) { const a = X + e * 48; poly([[a, 78], [a - e * 19, 78], [a - e * (13 + w * 0.6), 150], [a - e * (17 + w), 222], [a, 222]], '#a83f4f'); limb([[a - e * 9, 80], [a - e * (8 + w * 0.5), 220]], '#7f2c3a', 2.4); } box(X - 52, 74, 104, 5, '#f0b451'); poly([[X - 48, 228], [X + 48, 228], [X + 150, 300], [X + 20, 300]], `rgba(255,244,208,${0.3 * (1 - night)})`); };
  /** 保罗的屋子：窗朝海（左），木门（右，open 0–1）；凳子在 x 176–236、离地 22 */
  const cell = (v, now, { night = 0, open = 0, year = 0, off = 0, ships = 2 } = {}) => {
    const st = (n) => mix(['#c7a988', '#bfa07e', '#cdb091'][n % 3], '#3c3660', night * 0.78); wash([mix('#a88a6c', '#2a2650', night), mix('#a88a6c', '#2a2650', night)]);
    lens(v, 1, () => {
      for (let r = 0; r < 14; r++) for (let n = -24; n < 32; n++) box(n * 56 + (r % 2) * 28, -90 + r * 24, 54, 22, st((((n * 5 + r * 3) % 7) + 7) % 7), 1.5);
      box(56, 54, 108, 98, mix('#8d7052', '#241f45', night), 2); seaView(64, 62, 92, 80, now, { night, year, off, ships }); limb([[110, 62], [110, 142]], mix('#6b5038', '#1d1838', night), 3.4); box(50, 144, 120, 9, mix('#dcc3a0', '#575080', night), 1);
      if (night < 0.6) poly([[64, 152], [156, 152], [236, 300], [104, 300]], `rgba(255,240,200,${0.2 * (1 - night)})`);
      const X = 340; box(X - 40, 84, 80, 150, mix('#8d7052', '#241f45', night), 2); box(X - 31, 94, 62, 140, mix('#e9cf9a', '#f0b065', night)); if (open > 0.03) { glow(X, 170, 110, 0.4 * open, '255,226,160'); poly([[X - 31, 236], [X + 31, 236], [X - 40, 310], [X - 170, 310]], `rgba(255,232,170,${0.24 * open})`); }
      const w = lerp(62, 13, open); poly([[X + 31, 94], [X + 31 - w, 94 + 5 * open], [X + 31 - w, 234 + 6 * open], [X + 31, 234]], mix('#74502f', '#3a2a40', night)); for (const y of [112, 164, 216]) limb([[X + 31, y], [X + 32 - w, y + 5 * open]], '#3f3a40', 4); for (let n = 1; n < 4; n++) limb([[X + 31 - (w * n) / 4, 97], [X + 31 - (w * n) / 4, 232]], 'rgba(40,20,16,.35)', 1.3); if (open < 0.2) box(X - 24, 158, 10, 15, '#c9a24a', 2);
      box(-1600, 234, 3600, 900, mix('#a5866a', '#2c2748', night)); limb([[-1600, 235], [1900, 235]], 'rgba(50,30,30,.4)', 2.4); for (let n = -14; n < 20; n++) limb([[n * 74, 238], [(n * 74 - 200) * 1.6 + 200, 330]], 'rgba(60,34,34,.2)', 1.4);
      box(170, 218, 76, 6, mix('#7a5436', '#3f3050', night), 1); for (const u of [176, 234]) box(u, 224, 6, 18, mix('#5f3f28', '#30254a', night)); S.jar(266, 240, 0.7, mix('#b8683c', '#503850', night));
      if (night > 0.3) { box(222, 104, 24, 5, '#5f4a60', 1); S.oil(233, 104, 1, now, night); }
    });
  };
  /** 该撒利亚的港口：灯塔、长堤、海边的王府（右）。ship 大船在 x 哪里 */
  const port = (v, now, { time = 'day', ship = 120, face = 1, k = 0.62, load = 0 } = {}) => {
    const T = (c) => tone(c, time); sky(time, v, now, { hills: null, sun: time === 'dusk' || time === 'dawn' ? [130, 150, 19] : time === 'night' ? [120, 20, 12] : [110, 16, 14] });
    lens(v, 0.3, () => { sea(0, now, { base: 158, c: T('#5a9fb8') }); box(-1600, 190, 3600, 900, T('#5a9fb8')); for (const [x, y, q] of [[-90, 166, 0.5], [40, 164, 0.42], [330, 167, 0.5]]) sail(x + ((now * 1.5) % 60), y, q, T('#f4e6c4')); });
    lens(v, 0.65, () => {
      box(-1600, 200, 1690, 12, T('#b9a688')); box(-1600, 196, 1690, 5, T('#d8c6a4')); box(40, 96, 34, 102, T('#e2d2b0')); box(58, 96, 16, 102, T('#bfac88')); box(34, 90, 46, 8, T('#c9b590')); box(46, 68, 22, 22, T('#e2d2b0')); poly([[42, 68], [72, 68], [57, 54]], T('#c06a48')); glow(57, 78, time === 'day' ? 14 : 70, 0.8); oval(57, 79, 4, 5, '#ffdf9a');
      poly([[236, 216], [252, 184], [300, 176], [1900, 170], [1900, 240], [236, 240]], T('#a08a6a')); for (let n = 0; n < 14; n++) box(268 + n * 74, 100 + (n % 3) * 8, 66, 78, T(n % 2 ? '#e2cda6' : '#d6bd94'));
      box(276, 88, 220, 92, T('#ecdcbc')); box(270, 80, 232, 9, T('#d3bd98')); poly([[270, 80], [300, 62], [474, 62], [502, 80]], T('#c06a48')); for (let n = 0; n < 9; n++) pillar(288 + n * 24.5, 176, 78, 8, '#f3e8d2', time); box(500, 60, 54, 118, T('#dfc9a0')); box(494, 52, 66, 9, T('#c9b08a')); box(518, 82, 16, 22, time === 'day' ? T('#5a463e') : '#ffcb78'); if (time !== 'day') glow(526, 92, 40, 0.6);
      sea(2, now, { base: 186, c: T('#3f86a4') }); box(-1600, 226, 3600, 900, T('#3f86a4'));
    });
    lens(v, 1, () => { A.bigship(ship, 218, k * (face < 0 ? 1 : 1), { now, time, sail: load ? 0 : 1, rot: Math.sin(now * 0.7) * 0.012 }); if (load) { box(ship + 96, 206, 900, 90, T('#b9a282')); box(ship + 96, 202, 900, 6, T('#dcc8a4')); poly([[ship + 44, 202], [ship + 48, 197], [ship + 130, 202], [ship + 130, 207]], T('#8a6440')); for (let n = 0; n < 5; n++) { const u = (((now * 0.09 + n / 5) % 1) + 1) % 1, x = ship + 250 - u * 190, y = 203; A.little(x, y, 1.05, T(['#c9a46a', '#a86a5a', '#7f9a8a'][n % 3]), { face: -1, arm: 0.9 }); oval(x - 1, y - 36, 9, 5, T('#d9c08a')); } for (const [u, q] of [[250, 0.7], [268, 0.8], [286, 0.7]]) S.jar(ship + u, 206, q, T('#b8683c')); } S.sea(3, now, { base: load ? 196 : 192, c: T('#2f7392') }); box(-1600, 270, 3600, 900, T('#2f7392')); });
  };
  /** 海边的廊子：柱子外面就是海 */
  const terrace = (v, now, { time = 'day', lamps = 0 } = {}) => {
    const T = (c) => tone(c, time); sky(time, v, now, { hills: null, sun: time === 'dusk' ? [210, 148, 19] : time === 'night' ? [250, 40, 13] : [150, 24, 14] });
    lens(v, 0.3, () => { sea(0, now, { base: 158, c: T('#4f9ab4') }); box(-1600, 184, 3600, 900, T('#4f9ab4')); const w = time === 'dusk' ? '255,214,150' : '255,255,240'; for (let n = 0; n < 16; n++) limb([[204 - 8 - n * 1.6 + Math.sin(now + n) * 5, 166 + n * 4], [212 + n * 1.6 + Math.sin(now + n) * 5, 166 + n * 4]], `rgba(${w},${0.6 - n * 0.03})`, 1.8); for (const [x, y, q] of [[60, 170, 0.6], [300, 172, 0.7], [470, 168, 0.5]]) sail(x + ((now * 2) % 50), y, q, T('#f4e6c4')); });
    lens(v, 0.92, () => { box(-1600, 196, 3600, 40, T('#c9b08c')); for (let n = -50; n < 70; n++) box(n * 22, 202, 9, 28, T('#efe2c8'), 3); box(-1600, 192, 3600, 9, T('#efe2c8')); box(-1600, -900, 3600, 890, T('#8f4a40')); box(-1600, -14, 3600, 16, T('#ecdfc6')); limb([[-1600, 4], [1900, 4]], T('#f0b451'), 3); for (let n = -7; n < 10; n++) pillar(n * 172 + 24, 232, 230, 24, '#f1e7d2', time); });
    lens(v, 1, () => { box(-1600, 230, 3600, 900, T('#d8c4a2')); limb([[-1600, 231], [1900, 231]], 'rgba(70,40,40,.35)', 2.4); for (let n = -14; n < 20; n++) limb([[n * 80, 233], [(n * 80 - 200) * 1.7 + 200, 330]], 'rgba(90,54,50,.2)', 1.4); if (lamps) for (const x of [24, 368]) { limb([[x, 234], [x, 134]], '#c98a2c', 4); limb([[x - 10, 236], [x + 10, 236]], '#c98a2c', 4); S.oil(x, 132, 1.4, now, 1); } });
  };
  const soldier = (x, y, o = {}) => { if (!o.who) return roman('legion', x, y, { h1: [16, -58], ...o }, { spear: 1 }); person(o.who ?? 'roman', x, y, { h1: [15, -60], ...o }); const f = (o.face ?? 1) * (o.k ?? 1); limb([[x + 15 * f, y], [x + 15 * f, y - 124]], '#8a5a34', 2.8); poly([[x + 15 * f - 4, y - 122], [x + 15 * f, y - 138], [x + 15 * f + 4, y - 122]], '#d7dee4'); };
  /** 大羽扇，柄底在 (x, y)，rot 摆 */
  const fan = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -96]], '#c98a2c', 3); for (let n = -3; n <= 3; n++) put(0, -92, 1, () => { oval(0, -20, 6.4, 22, n % 2 ? '#2f8a8f' : '#f4e6c4'); oval(0, -33, 3.4, 6, n % 2 ? '#f0b451' : '#a83f4f'); }, n * 0.36); oval(0, -92, 7, 7, '#f0b451'); }, rot);
  /** 一张空白的纸 */
  const sheet = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-13, -17], [13, -17], [13, 15], [9, 18], [-13, 17]], '#f8edd0'); limb([[-14, -17], [14, -17]], '#d9c393', 3); poly([[4, 17.6], [13, 15], [9, 18]], '#d9c393'); }, rot);
  /**
   * 坐满了人的大厅：亚基帕在正中的位子，旁边非斯都、百尼基，后面羽扇；保罗站在空地上，左边是军官和城里的人。
   * px pf hx hy gx gy 保罗；fx 非斯都站到地上来的位置（0 = 坐着）、fs 从座位上站起、fp 指着、sh 举着空白的纸；al 亚基帕前倾、ah 手抬起、as 站起、an 低头；hush 扇子停；drag 链子拖地；eyes 都看王；stand 全体站起
   */
  const full = (v, { s, now, p, B }, { people = 1 } = {}) => {
    A.audience(v, now, { guests: 1 }); const D = AUDIENCE.dais, F = AUDIENCE.floor;
    lens(v, 0.9, () => { box(-1500, 206, 1574, 40, '#8a4f48'); limb([[-1500, 207], [74, 207]], '#c98a6c', 2.4); if (people) ['citizen', 'citywoman', 'councillor2', 'citizen2', 'romanj', 'councillor', 'citywoman', 'citizen'].forEach((w, i) => person(w, -248 + i * 42, 226, { k: 0.76, sit: 1 - p.stand, seat: 26, face: p.eyes > 0.5 ? 1 : 1, nod: 0.05 * (i % 3), breath: Math.sin(now * 1.2 + i) * 0.6 })); });
    lens(v, 1, () => {
      doorway(now); const hs = 1 - p.hush, w = Math.sin(now * 1.6) * 0.16 * hs;
      if (people) { for (const [x, q] of [[356, 1], [452, -1]]) { person('fanner', x + 6 * q, D, { k: 0.96, face: -1, h1: [14, -58], h2: [10, -46] }); fan(x - 8 * q, D - 26, w * q, 1); }
        person('bernice', AUDIENCE.seat + 95, D, { face: -1, sit: 1 - p.stand, seat: 29, k: 0.98, breath: Math.sin(now * 1.1) * 0.5 });
        if (p.fx < 1) { const f = p.fs; person('festus', AUDIENCE.seat + 48 - 4 * f, D, { k: 1.03, face: -1, sit: 1 - Math.max(f, p.stand), seat: 29, lean: 0.12 * f, h1: f > 0.05 ? [lerp(17, 38, f), lerp(-40, -78 + Math.sin(now * 6) * 3, f)] : null, h2: f > 0.05 ? [lerp(12, 26, f), lerp(-37, -62, f)] : null, breath: Math.sin(now * 1.3) * 0.5 }); }
        const lv = B.p.leave ? ramp(s, 0.2, 6.4) : 0, a = p.ah, m = Math.max(p.as, p.stand); const king = () => person('agrippa', AUDIENCE.seat - lv * 440, lerp(D, 236, ramp(lv, 0.05, 0.2)), { step: lv > 0 && lv < 1 ? now * 7 : null, k: 1.06, face: -1, sit: 1 - m, seat: 29, lean: 0.2 * p.al, nod: 0.05 + 0.3 * p.an, h1: a > 0.05 ? [lerp(17, 34, a), lerp(-40, -66, a)] : m > 0.5 ? null : [18, -42], breath: Math.sin(now * 1.2) * 0.6 }); king(); full.king = king;
        [['citizen2', -112, 240], ['romanj', -74, 244], ['cent', -34, 240], ['cent', 8, 244]].forEach(([w2, x, y], i) => (w2 === 'cent' ? roman : person)(w2, x, y, { face: p.px < x && p.eyes < 0.5 ? -1 : 1, breath: Math.sin(now * 1.2 + i) * 0.5, k: 1 }));
      }
      if (people || p.px > -400) { const st = going(p, B, 'px', now), f = p.pf < 0 ? -1 : 1; if (p.guard) soldier(p.px - 50, 238, { k: 0.98, step: st }); if (p.drag > 0.5) { A.chainOf(p.px + 4, F - 40, p.px - 14, F + 1, 4); A.chainOf(p.px - 14, F + 2, p.px - 74, F + 5, 2); } paul(p.px, F, { face: f, step: st, nod: p.pn, h1: [p.hx, p.hy], h2: [p.gx, p.gy], breath: Math.sin(now * 1.3) * 0.6 }); }
      if (people && p.fx > 1) { const q = p.fp, z = p.sh; person('festus', p.fx, 240, { k: 1.03, face: p.ff < 0 ? -1 : 1, breath: Math.sin(now * 1.3) * 0.5, h1: z > 0.05 ? [lerp(8, 24, z), lerp(-40, -74, z)] : q > 0.05 ? [lerp(8, 39, q), lerp(-40, -70, q)] : null, h2: z > 0.05 ? [lerp(-5, 14, z), lerp(-40, -66, z)] : null }); if (z > 0.4) sheet(p.fx + 25 * (p.ff < 0 ? -1 : 1), 240 - 88, 1, 0.05); }
      if (p.lone > 0.01) { A.dim(0.8 * p.lone, '12,8,26'); S.above(AUDIENCE.seat, D + 6, 0.5 * p.lone, now); full.king(); }
    });
  };
  return { ...S, A, terrace, soldier, fan, sheet, full, mix, tone, pillar, going, paul, seaView, sail, doorway, cell, port };
};

// ── 走路、屋子、长桌（15–17 章） ──
/** beats 传那一章的 BEATS，LOOKS 传人物表（跪着的人要用衣服的暗色） */
export function travels(S, A, K, beats, LOOKS) {
  const { g } = K, { person, poly, limb, box, oval, glow, fade, put, lens, wash, sky, flat, oil, jar } = S, wrapN = (n, m) => ((n % m) + m) % m, mix = A.mix;
  const YOKE = '#8a5a34';
  const yoke = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-44, 0], [-22, -7], [0, -2], [22, -7], [44, 0]], '#5d3823', 11); limb([[-44, -1], [-22, -8], [0, -3], [22, -8], [44, -1]], YOKE, 8); for (const u of [-22, 22]) { g.beginPath(); g.moveTo(u - 12, -4); g.bezierCurveTo(u - 12, 28, u + 12, 28, u + 12, -4); g.strokeStyle = '#b98a54'; g.lineWidth = 4; g.stroke(); } limb([[-4, -10], [-4, 8]], '#d9b878', 3); limb([[3, -10], [3, 8]], '#d9b878', 3); }, rot);
  /** 手里拿的东西：(x, y) 是手，f 朝向 */
  const HOLD = {
    scroll: (x, y, f) => A.scroll(x + f * 3, y - 2, 0.62, 1, f * 0.06), roll: (x, y, f) => A.scroll(x, y - 1, 0.62, 0, f * 0.5), loaf: (x, y, f) => A.loaf(x + f * 3, y + 2, 0.95), lamp: (x, y, f, now) => oil(x + f * 3, y - 1, 0.95, now), torch: (x, y, f, now) => A.torch(x, y + 6, 0.8, now),
    sword: (x, y, f) => { limb([[x, y], [x + f * 7, y - 36]], '#dfe4ea', 4); limb([[x - 6, y - 2], [x + 7, y - 5]], '#d9a24a', 3.4); }, staff: (x, y) => limb([[x, y - 26], [x, y + 60]], '#8a5a34', 3.2), purse: (x, y) => { oval(x, y + 7, 8, 9, '#9a6a38'); limb([[x - 5, y - 1], [x + 5, y - 1]], '#e0b060', 2.6); },
    bag: (x, y) => { limb([[x, y], [x, y + 8]], '#8a6a44', 2.4); oval(x, y + 18, 13, 12, '#c9a970'); limb([[x - 9, y + 11], [x + 8, y + 24]], '#a08050', 2); }, sandal: (x, y, f) => { limb([[x - 9, y + 2], [x + 11, y + 2]], '#7a4a2a', 4); limb([[x - 6, y], [x, y - 8], [x + 6, y]], '#a56a3a', 2); }, flowers: (x, y) => { for (const [u, v, c] of [[-5, -8, '#e8736a'], [0, -12, '#f0c46a'], [5, -8, '#d98aa6']]) { limb([[x, y], [x + u, y + v]], '#5f8a5a', 1.6); oval(x + u, y + v, 3.4, 3.4, c); } },
    purple: (x, y, f) => { poly([[x - 9, y - 4], [x + 13, y - 6], [x + 15, y + 26], [x - 7, y + 30]], '#7a2f86'); for (const u of [-3, 4, 10]) limb([[x + u, y - 3], [x + u + 1, y + 27]], '#5e2168', 1.6); }, yoke: (x, y) => yoke(x, y - 4, 0.8), basin: (x, y) => { poly([[x - 16, y - 4], [x + 16, y - 4], [x + 10, y + 8], [x - 10, y + 8]], '#b8683c'); oval(x, y - 4, 16, 4, '#8fc0cf'); }, clothw: (x, y, f, now) => { const q = Math.sin(now * 3) * 2; poly([[x - 6, y - 5], [x + 8, y - 5 + q], [x + 6, y + 9], [x - 5, y + 8]], '#f3ead6'); }, tablet: (x, y) => box(x - 7, y - 12, 15, 19, '#a5764a', 2), chisel: (x, y, f, now) => { limb([[x, y], [x + f * 12, y - 2]], '#c9ced6', 3); }, hammer: (x, y, f) => { limb([[x, y], [x + f * 2, y - 14]], '#8a5a34', 3.4); box(x + f * 2 - 8, y - 21, 16, 9, '#7d828c', 2); },
  };
  const pack = (x, y, k, f) => { oval(x - f * 17 * k, y - 62 * k, 12 * k, 15 * k, '#c9a970', f * 0.2); limb([[x + f * 5 * k, y - 79 * k], [x - f * 10 * k, y - 62 * k]], '#8a6a44', 3 * k); limb([[x - f * 24 * k, y - 68 * k], [x - f * 10 * k, y - 56 * k]], '#a08050', 2 * k); };
  /** 演一批人。每个人：w 长相，x y 脚底，f 朝向，from 从哪里走进来（不写就从上一刻的位置走），pose 见下；上一刻也在场的人自己过渡 */
  const FLOOR = { sit: 1, seat: 11, legs: 'cross' }, KNEEL = { sit: 0.46, seat: 14, kn: 1 };
  const norm = (a) => { const o = { sit: 0, seat: 24, nod: 0, lean: 0, y: 242, k: 1, f: 1, ...(a.on === 'floor' ? FLOOR : a.on === 'knee' ? KNEEL : a.on === 'stool' ? { sit: 1, seat: 27 } : null), ...a }; o.h1 ??= o.sit > 0.5 ? [17, -o.seat - 11] : [6, -39.5]; o.h2 ??= o.sit > 0.5 ? [12, -o.seat - 8] : [-5, -39.5]; return o; };
  function play({ B, s, now }, list = B.p.cast ?? [], old) {
    const i = beats.indexOf(B), was = old ?? (i > 0 && beats[i - 1].set === B.set ? beats[i - 1].p.cast : null);
    list.forEach((raw, n) => {
      const a = norm(raw), q0 = was?.find((z) => (z.id ?? z.w) === (a.id ?? a.w)), q = q0 ? norm(q0) : a, x0 = a.from ?? q.x, far = Math.abs(a.x - x0) > 5, T = a.t ?? cl(Math.abs(a.x - x0) / 62, 0.9, 4.6), go = far && s < T, m = far ? lerp(cl(s / T), ramp(s, 0, T), 0.5) : 1, x = lerp(x0, a.x, m), y = lerp(a.from === undefined ? q.y : a.y, a.y, far ? m : ramp(s, 0, 1)), u = ramp(s, far ? T * 0.75 : (a.wait ?? 0), (far ? T * 0.75 : (a.wait ?? 0)) + 0.9), L = (z) => lerp(q[z], a[z], u), H = (z) => [lerp(q[z][0], a[z][0], u), lerp(q[z][1], a[z][1], u)];
      const f = go && !a.back ? Math.sign(a.x - x0) : a.f, h1 = H('h1'), h2 = H('h2'), sit = L('sit'), wv = a.talk ? Math.sin(now * 2.3 + n) : 0; if (a.talk) { h1[0] += wv * 2.2 * u; h1[1] += Math.sin(now * 3.1 + n * 2) * 3.4 * u; }
      if (a.on === 'stool' && sit > 0.6) { box(x - 14, y - 24, 26, 5, '#8a5f40', 2); for (const z of [-11, 8]) box(x + z, y - 20, 4, 20, '#6b4a32'); }
      if (a.kn) fade(q.kn || !q0 ? 1 : u, () => put(x, y, a.k, () => { limb([[4, -6], [-22, -5]], LOOKS[a.w]?.shade ?? '#6b5a4a', 11); oval(-30, -4, 5, 3.6, '#7a4c30'); }, 0, f));
      if (a.pack && f > 0) pack(x, y, a.k, f);
      const o = { k: a.k, face: f, sit, seat: L('seat'), lean: L('lean') + (go ? 0.05 : 0), nod: L('nod') + (a.talk ? wv * 0.03 : 0), h1, h2, legs: a.legs && sit > 0.5 ? a.legs : 'front', step: go || a.walk !== undefined ? now * (a.v ?? 6) + (a.walk ?? n) : null, breath: Math.sin(now * 1.3 + n * 1.7) * 0.5, rim: a.rim ?? 0 };
      if (go && !a.hold && !a.carry) { delete o.h1; delete o.h2; }
      if (a.bow) A.bowing(a.w, x, y, a.bow * (q0 && !q.bow ? u : 1), { k: a.k, face: f }); else person(a.w, x, y, o);
      if (a.pack && f < 0) pack(x, y, a.k, f);
      if (a.hold) HOLD[a.hold](x + f * h1[0] * a.k, y + h1[1] * a.k, f, now);
    });
  }
  /** 一间屋子（不在耶路撒冷的都用它）：左边拱门，右边窗。time 外面的天；lit 灯；shelf 架子上放什么 */
  function room(v, now, { time = 'day', lit = 0, wall = '#cfa67c', base = '#a5704a', door = -10, wins = [150, 330], shelf = 'jar', rug = '#a8493c' } = {}) {
    const dk = time === 'night' ? lerp(0.66, 0.36, lit) : time === 'dusk' || time === 'dawn' ? 0.2 : 0, dm = (c) => mix(c, '#251c44', dk);
    sky(time, v, now, { hills: [A.tone('#98a08c', time), A.tone('#7f8d74', time)], y: 150, sun: time === 'night' ? [330, 60, 11] : time === 'dusk' ? [330, 118, 15] : null });
    lens(v, 1, () => {
      g.beginPath(); g.rect(-1600, -900, 3600, 1130); const arch = (x, w, t, b) => { g.moveTo(x - w, b); g.lineTo(x - w, t); g.arc(x, t, w, Math.PI, 0); g.lineTo(x + w, b); g.closePath(); }; if (door !== null) arch(door, 34, 122, 230); for (const x of wins) arch(x, 24, 96, 150); g.fillStyle = dm(wall); g.fill('evenodd');
      const D = door ?? -9999; for (const [a, b] of [[-1600, D - 34], [D + 34, 2000]]) if (b > a) { box(a, 186, b - a, 44, dm(base)); limb([[a, 186], [b, 186]], dm(mix(base, '#4a2a22', 0.4)), 2.2); }
      for (let n = 0; n < 34; n++) { const x = -800 + n * 52, y = 26 + RN[n + 8] * 150; if (Math.abs(x + 8 - D) > 50 && !wins.some((w) => Math.abs(x + 8 - w) < 42)) box(x, y, 16, 2.4, 'rgba(90,56,44,.16)', 1); }
      const rim = (x, w, t, b) => { g.beginPath(); g.moveTo(x - w, b); g.lineTo(x - w, t); g.arc(x, t, w, Math.PI, 0); g.lineTo(x + w, b); g.strokeStyle = dm(mix(wall, '#fff1d0', 0.45)); g.lineWidth = 6; g.lineCap = 'butt'; g.stroke(); }; if (door !== null) rim(door, 36, 122, 230); for (const x of wins) { rim(x, 26, 96, 150); box(x - 33, 149, 66, 6, dm(mix(wall, '#fff1d0', 0.45)), 1); }
      box(-1600, -60, 3600, 62, dm('#8a5d3f')); for (let n = -16; n < 20; n++) box(n * 92 - 8, -30, 15, 44, dm('#6b452f'), 2);
      if (shelf) for (const X of [240, 430, -110]) { box(X - 36, 118, 72, 5, dm('#7a5236'), 1); for (let n = 0; n < 4; n++) if (shelf === 'jar') jar(X - 25 + n * 17, 118, 0.46 + (n % 2) * 0.14, dm(['#b8683c', '#d9a35c', '#9a5a3c'][n % 3])); else if (shelf === 'purple') { box(X - 32 + n * 17, 104 - (n % 2) * 4, 15, 14 + (n % 2) * 4, dm(['#7a2f86', '#a04a9a', '#5e2168', '#c46aa8'][n]), 2); } else { oval(X - 25 + n * 17, 111, 7, 7, dm('#ecdcb4')); oval(X - 25 + n * 17, 111, 3, 3, dm('#a5764a')); } }
      flat(228, dm('#a87a54')); box(-1600, 228, 3600, 2.4, 'rgba(60,30,30,.35)'); for (let n = -14; n < 22; n++) limb([[n * 70, 232], [(n * 70 - 200) * 1.7 + 200, 340]], 'rgba(70,40,34,.16)', 1.4); if (rug) { box(-60, 236, 520, 22, dm(rug)); limb([[-60, 239], [460, 239]], dm('#e8c27a'), 1.8); limb([[-60, 255], [460, 255]], dm('#e8c27a'), 1.8); }
      if (time !== 'night' && time !== 'dusk') for (const x of wins) poly([[x - 22, 236], [x + 22, 236], [x - 26, 320], [x - 86, 320]], 'rgba(255,236,180,.16)');
      for (const x of [75, 385, -190]) { limb([[x, 0], [x, 50]], dm('#4a332c'), 1.6); oil(x, 58, 0.9, now, time === 'night' || time === 'dusk' ? Math.max(0.2, lit) : 0); }
    });
  }
  /** 长桌：人坐在后面，桌子挡住腿。top 桌面高 */
  const board = (x0, x1, now, { top = 200, dk = 0, food = 1, cloth = '#ead9b4' } = {}) => { const d = (c) => mix(c, '#251c44', dk); for (const x of [x0 + 12, x1 - 20]) box(x, top + 6, 9, 46, d('#6b4a32')); box(x0, top, x1 - x0, 8, d('#9a6d47'), 2); poly([[x0 + 20, top - 1], [x1 - 20, top - 1], [x1 - 14, top + 20], [x0 + 14, top + 20]], d(cloth)); limb([[x0 + 15, top + 17], [x1 - 15, top + 17]], d('#b8563f'), 2); if (food) for (let x = x0 + 34, n = 0; x < x1 - 30; x += 46, n++) { if (n % 3 === 0) { oval(x, top - 1, 11, 3.4, d('#b8683c')); for (const u of [-5, 0, 5]) oval(x + u, top - 4, 3, 3, d('#6f7f3f')); } else if (n % 3 === 1) jar(x, top + 1, 0.5, d('#b8683c')); else { poly([[x - 6, top - 9], [x + 6, top - 9], [x + 3, top], [x - 3, top]], d('#c9824a')); } } };
  /** 走路：人在原地迈步，地和树往后退。go 1 往右走、-1 往左走；far 画远处的城 */
  function road(v, now, { time = 'day', go = 1, ground = '#cdb083', hills = ['#a89aa8', '#8f9a7c'], coast = 0, town = 0, tree = '#6f8a5a', sun = null } = {}) {
    const t = now * 26 * go, T = (c) => A.tone(c, time); sky(time, v, now, { sun: sun ?? (time === 'dusk' ? [70, 128, 17] : time === 'dawn' ? [330, 128, 17] : time === 'night' ? [320, 30, 12] : [310, 24, 14]), hills: hills.map(T), y: 186 });
    if (coast) lens(v, 0.4, () => { box(-1500, 182, 3400, 60, T('#4f93b0')); for (let n = 0; n < 24; n++) limb([[-460 + n * 60, 189 + (n % 3) * 7], [-442 + n * 60, 189 + (n % 3) * 7]], 'rgba(230,244,246,.5)', 1.4); });
    if (town) lens(v, 0.5, () => { const X = 318; poly([[X - 190, 216], [X - 80, 150], [X + 140, 146], [X + 260, 216]], T('#a8946a')); box(X - 74, 132, 196, 20, T('#b99a6e')); for (let n = 0; n < 6; n++) A.block(X - 66 + n * 31, 150 - (n % 3) * 3, 28, 28 + RN[n + 70] * 26, { time, lit: 0.6, seed: n + 60, door: n === 2 ? 1 : 0 }); });
    lens(v, 0.75, () => { flat(210, T(mix(ground, '#7f8d5a', 0.35))); for (let n = 0; n < 13; n++) { const x = wrapN(n * 140 + RN[n] * 60 - t * 0.7, 1820) - 760; if (n % 3) S.bush(x, 220, 0.8 + RN[n + 5] * 0.5, T(tree)); else S.tree(x, 222, 0.62, T('#5f7f52'), T('#4c6a44')); } });
    lens(v, 1, () => { flat(226, T(ground)); limb([[-1600, 227], [2000, 227]], T(mix(ground, '#fff1d0', 0.4)), 2); for (let n = 0; n < 30; n++) { const x = wrapN(n * 61 - t * 1.6, 1830) - 760; oval(x, 234 + RN[n + 40] * 70, 7 + RN[n] * 7, 2, T(mix(ground, '#6a4a3a', 0.35))); } });
  }
  /** 走路人的脚：close-up，(x) 小腿中点，ph 步子的相位 */
  const foot = (x, y, ph, now, skin, hem, dark) => { for (const [o, c, h] of [[Math.PI, dark, mix(hem, '#2a1a22', 0.25)], [0, skin, hem]]) { const w = Math.sin(now * 4.2 + ph + o), up = Math.max(0, Math.cos(now * 4.2 + ph + o)) * 15, fx = x + w * 38, fy = y - up; limb([[x + w * 12, y - 118], [x + w * 25 - 4, y - 62 - up * 0.4], [fx, fy - 9]], c, 17); put(fx, fy, 1, () => { oval(9, -6, 21, 7.4, c); limb([[-11, 1], [30, 1]], '#7a4a2a', 5); limb([[2, -13], [13, -1]], '#5d3823', 4); limb([[-9, -15], [6, -15]], '#5d3823', 4); }, -up * 0.02); poly([[x - 40, y - 420], [x + 42, y - 420], [x + 34 + w * 9, y - 66], [x - 30 + w * 9, y - 66]], h); limb([[x - 29 + w * 9, y - 68], [x + 33 + w * 9, y - 68]], '#e8cf9a', 4); } };
  return { play, room, board, road, foot, yoke, pack, wrapN, HOLD };
}
