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
import { BEATS as tao11 } from './tao-te-ching-11.js';

export const FILMS = { 'jonah-1': jonah1, 'jonah-2': jonah2, 'jonah-3': jonah3, 'jonah-4': jonah4, 'ruth-1': ruth1, 'ruth-2': ruth2, 'ruth-3': ruth3, 'ruth-4': ruth4, 'lotus-sutra-4': lotus4, 'tao-te-ching-11': tao11 };
