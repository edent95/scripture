// 哪些章的故事版配了「跟着字走的画面」。键是 <slug>-<章号>；构建时用它核对每一刻对得上正文，页面再按同一个键载入。
import { BEATS as jonah1 } from './jonah-1.js';
import { BEATS as jonah2 } from './jonah-2.js';
import { BEATS as jonah3 } from './jonah-3.js';
import { BEATS as jonah4 } from './jonah-4.js';
import { BEATS as ruth1 } from './ruth-1.js';
import { BEATS as ruth2 } from './ruth-2.js';
import { BEATS as ruth3 } from './ruth-3.js';
import { BEATS as ruth4 } from './ruth-4.js';
import { BEATS as lotus4 } from './lotus-sutra-4.js';
import { BEATS as exodus14 } from './exodus-14.js';
import { BEATS as tao11 } from './tao-te-ching-11.js';
import { BEATS as gita1 } from './bhagavad-gita-1.js';
import { BEATS as zhuangzi3 } from './zhuangzi-3.js';

export const FILMS = { 'jonah-1': jonah1, 'jonah-2': jonah2, 'jonah-3': jonah3, 'jonah-4': jonah4, 'ruth-1': ruth1, 'ruth-2': ruth2, 'ruth-3': ruth3, 'ruth-4': ruth4, 'lotus-sutra-4': lotus4, 'exodus-14': exodus14, 'bhagavad-gita-1': gita1, 'zhuangzi-3': zhuangzi3, 'tao-te-ching-11': tao11 };

// 首页「看故事」那一排卡（只有中文版首页）。href 点进去直接是故事版；pic 是卡上演的那一刻：[画面, 第几刻]。
// 加一个故事就加一行，排在前面的先看到；构建时会核对画面和章节都在。
export const STORIES = [
  { slug: 'exodus', no: 14, pic: ['exodus-14', 17], title: '海分开了', from: '出埃及记 · 第 14 章', line: '前面是海，后面是六百辆战车。' },
  { slug: 'jonah', no: 1, pic: ['jonah-1', 7], title: '往反方向逃的约拿', from: '约拿书 · 全 4 章', line: '叫他往东，他上了往西的船。' },
  { slug: 'lotus-sutra', no: 4, pic: ['lotus-sutra-4', 11], title: '着火的老房子', from: '法华经 · 譬喻品', line: '孩子还在里面玩，叫不出来。' },
  { slug: 'bhagavad-gita', no: 1, pic: ['bhagavad-gita-1', 11], title: '放下弓的阿周那', from: '薄伽梵歌 · 第一章', line: '对面全是他的亲人。' },
  { slug: 'zhuangzi', no: 3, pic: ['zhuangzi-3', 10], title: '庖丁解牛', from: '庄子 · 养生主', line: '一把刀用了十九年，还像新的。' },
  { slug: 'ruth', no: 1, pic: ['ruth-2', 5], title: '捡麦穗的路得', from: '路得记 · 全 4 章', line: '你到哪里去，我也到哪里去。' },
];
