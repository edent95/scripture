// 从个人面板书库导入：<面板>/client/public/books/local/sa-*.json（梵文）、pi-*.json（巴利文）、lzh-*.json（文言）、grc-*.json（希腊文）、he-*.json（希伯来文）、ar-*.json（阿拉伯文） -> content/<slug>.json
// 面板那边是 prose 格式（p 白话直译 → old 古译对照 → sa 梵文，一段一组），这里转成本站的 verses。
// 用法：node scripts/import-dashboard.mjs [面板书库目录]
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = process.argv[2] ?? '/Users/MacBookPro/Developer/Project/personal-dashboard/client/public/books/local';
const OUT = new URL('../content/', import.meta.url).pathname;

// 面板 id -> 本站 slug、分组、简介，以及原文 / 古译的底本来源（页面底部署名用）。顺序就是首页的排列顺序。
// 来源：orig = 原文电子录文，old = 古译电子本；license 照来源自己的授权写。老九部当时没记来源，不写。
const GRETIL = 'https://gretil.sub.uni-goettingen.de/';
const SC = { name: 'SuttaCentral（Mahāsaṅgīti）', en: 'SuttaCentral (Mahāsaṅgīti)', url: 'https://suttacentral.net/', license: 'CC0' };
const NC = 'CC BY-NC-SA 4.0';
const cbeta = (no) => ({ name: `CBETA ${no}`, en: `CBETA ${no.replace(/（.*）/, '')}`, url: 'https://cbetaonline.dila.edu.tw/', license: 'CBETA 非商业使用条款', licenseEn: 'CBETA non-commercial terms' });
const BOOKS = [
  ['sa-heart', 'heart-sutra', 'buddhism', '两百多字讲「空」：构成「我」的五类东西都没有不变的本质。看清这一点，心就不再被恐惧绑住。'],
  ['sa-vajra', 'diamond-sutra', 'buddhism', '须菩提问佛：想求觉悟的人，心该怎么放？佛的回答是：去帮助一切众生，但心里不抓着「我在帮人」。'],
  ['sa-nilakantha', 'great-compassion-mantra', 'buddhism', '华人最常念的观音咒，一句一句讲清每个音在梵文里是什么意思：先礼敬三宝和观自在，再呼唤「青颈」观音护佑、唤醒众生，最后是一串「愿某某吉祥」的祝祷。',
    { orig: { ...cbeta('T20n1113B（不空译悉昙本）') }, old: cbeta('T20n1060') }],
  ['sa-amitabha', 'amitabha-sutra', 'buddhism', '没有人发问，佛自己讲起西方极乐世界的样子，劝人一心念阿弥陀佛的名号，往生到那里。'],
  ['sa-bhaisajya', 'medicine-buddha-sutra', 'buddhism', '佛讲东方琉璃世界的药师佛：他从前发了十二个大愿，要治众生的病、让饿的人吃饱、冷的人穿暖；听到他的名字、供养他，能免横死、消灾延寿。',
    { orig: { name: 'GRETIL（DSBC 录入，Vaidya 1961 校本）', en: 'GRETIL (DSBC transcription of Vaidya’s 1961 edition)', url: GRETIL, license: NC }, old: cbeta('T14n0450') }],
  ['sa-bhadracari', 'samantabhadra-vows', 'buddhism', '《华严经》结尾的六十二颂愿文：礼佛、供养、忏悔、随喜、请佛说法、请佛住世、回向，再发愿生生世世修「贤善之行」，临终往生极乐。',
    { orig: { name: 'GRETIL（DSBC 录入，Vaidya 1960 校本 Gaṇḍavyūha）', en: 'GRETIL (DSBC transcription of Vaidya’s 1960 Gaṇḍavyūha)', url: GRETIL, license: NC }, old: cbeta('T10n0293') }],
  ['sa-sukhavati', 'infinite-life-sutra', 'buddhism', '法藏比丘发下大愿、修成阿弥陀佛、建成极乐世界的来龙去脉——净土信仰的源头故事。'],
  ['sa-lotus', 'lotus-sutra', 'buddhism', '佛说：以前讲的几种修行路都是因材施教的方便，最后只有一条路，人人都能成佛。'],
  ['sa-vimala', 'vimalakirti-sutra', 'buddhism', '在家居士维摩诘「病了」，佛的大弟子都不敢去探病，因为都被他问倒过；文殊菩萨去了，两人谈「不二」。'],
  ['sa-lanka', 'lankavatara-sutra', 'buddhism', '佛在楞伽山为大慧菩萨讲：我们看到的世界，都是心自己显现出来的。早期禅宗拿它来印心。'],
  // 稻秆经（2026-12-07，每日上新）：弥勒借稻子长成讲缘起；古译对照不空译《慈氏菩萨所说大乘缘生稻𦼮喻经》（T0710，段落和梵本最对得上）。
  ['sa-salistamba', 'rice-seedling-sutra', 'buddhism', '佛看着一根稻秆说：「看见缘起，就看见法；看见法，就看见佛。」弥勒菩萨借稻子从种子长到结出稻谷作比喻，讲清什么是缘起：人怎样由十二个环节一生接一生地来，而中间并没有一样东西从这一世搬到下一世。',
    { orig: { name: 'GRETIL（DSBC 录入，Vaidya 1961 校本）', en: 'GRETIL (DSBC transcription of Vaidya’s 1961 edition)', url: GRETIL, license: NC }, old: cbeta('T16n0710') }],
  ['sa-mmk', 'mulamadhyamakakarika', 'buddhism', '龙树用二十七品短偈，一样一样追问因缘、来去、自我、时间、如来、涅槃，指出什么都找不到独立不变的本质：依条件而有，就是空，也就是中道。',
    { orig: { name: 'GRETIL（Bachman 录入、Mahoney 修订，de Jong 1977 颂本）', en: 'GRETIL (input by Bachman, revised by Mahoney; de Jong 1977 verses)', url: GRETIL, license: NC }, old: cbeta('T30n1564') }],
  ['sa-trimsika', 'trimsika', 'buddhism', '世亲用三十首偈讲一件事：我们说的「我」和「世界」，都是识自己变现出来的；从阿赖耶识一路讲到怎样修到「转依」。',
    { orig: { name: 'GRETIL（DSBC 录入）', en: 'GRETIL (DSBC transcription)', url: GRETIL, license: NC }, old: cbeta('T31n1586') }],
  ['sa-vimsatika', 'vimsatika', 'buddhism', '世亲回应「只有识、没有外境」会招来的反驳：梦、饿鬼、地狱、极微、杀生、他心智，一路论证世界只是心的显现。',
    { orig: { name: 'GRETIL（Fukita 录入，Lévi 1925 校本）', en: 'GRETIL (input by Fukita; Lévi 1925 edition)', url: GRETIL, license: NC }, old: cbeta('T31n1590') }],
  ['sa-nyayapravesa', 'nyayapravesa', 'buddhism', '一本辩论和推理的入门手册：怎样立主张、给理由、举例子，哪些论证看着对其实不对，最后讲「亲见」和「推理」两种认识途径。',
    { orig: { name: 'Dhruva 校本（GOS 38，1930），本站据 OCR 校订', en: 'Dhruva edition (GOS 38, 1930), corrected by this site from OCR', url: 'https://jainqq.org/', license: '公有领域', licenseEn: 'public domain' }, old: cbeta('T32n1630') }],
  // 入菩萨行论（2026-12-12 起，每日上新，分 5 晚做完 10 品）：寂天造；GRETIL 上 Mahoney 录入的梵文本，每品带章号 no；古译对照天息灾《菩提行经》（T1662，题龙树造，缺梵本第 2 品后半和第 3、4 品）。
  ['sa-bodhicarya', 'bodhicaryavatara', 'buddhism', '八世纪印度僧人寂天写给自己的修行诗：怎样生起「菩提心」，也就是为了让一切众生离苦而立志成佛的心愿，又怎样守住它、照着它过日子。全书十品 913 颂都已收：菩提心的好处、供养与忏悔、正式发愿、不松懈、守住自己的心、忍耐、精进、禅定（含「自他交换」）、智慧（讲「空」的一场辩论）、回向（把福德送给一切众生的一长串愿望）。',
    { orig: { name: 'GRETIL（Richard Mahoney 录入）', en: 'GRETIL (input by Richard Mahoney)', url: GRETIL, license: NC }, old: cbeta('T32n1662') }],
  // 回诤论（2027-01-01，每日上新）：龙树回应对「一切皆空」的反驳；只收偈颂（底本 71 颂），古译对照 T1631 开头单列的偈颂 72 首。
  ['sa-vigraha', 'vigrahavyavartani', 'buddhism', '有人问龙树：你说一切都空，那你这句话空不空？空的话，它凭什么否定别的；不空的话，你就自相矛盾。龙树用七十来首偈回答：我的话也是空的，但空的话照样能让人知道事情本来的样子，就像说「那里没有水」，并不是把水弄没了。',
    { orig: { name: 'GRETIL（DSBC 录入，Vaidya 1960 校本的颂本）', en: 'GRETIL (DSBC transcription of the verses in Vaidya’s 1960 edition)', url: GRETIL, license: NC }, old: cbeta('T32n1631') }],
  ['sa-buddhacarita', 'buddhacarita', 'buddhism', '马鸣用宫廷长诗写佛陀的前半生：出生、宫中享乐、出城见老病死、夜里离家、访师苦行，直到菩提树下降魔、开始觉悟。梵文只存到这里。',
    { orig: { name: 'GRETIL（DSBC 录入，Johnston 1935 校本）', en: 'GRETIL (DSBC transcription of Johnston’s 1935 edition)', url: GRETIL, license: NC }, old: cbeta('T04n0192') }],
  ['pi-metta', 'metta-sutta', 'theravada', '十首偈：先说想求寂静的人该是什么样子——正直、知足、不贪恋，再教人像母亲护着独子那样，把善意毫无界限地给一切众生。',
    { orig: SC }],
  ['pi-mangala', 'mangala-sutta', 'theravada', '有人问什么才是最好的吉祥。佛不讲兆头和仪式，而是一条条列出做人的德行：亲近智者、孝养父母、布施、谦卑、知恩，直到心不被得失动摇。',
    { orig: SC, old: cbeta('T04n0210') }],
  // 宝经（2026-12-11，每日上新）：Snp 2.1（也收在《小诵》Kp 6），南传最常念的护卫经之一；没有古代汉译平行经，不放古译栏。
  ['pi-ratana', 'ratana-sutta', 'theravada', '对聚在这里的鬼神说：要善待人、守护人。接着一首一首说出佛、法、僧这三件宝的真实好处，每说一件就以这句真话祈愿：「愿大家平安。」南传佛教到今天还在念它求平安。',
    { orig: SC }],
  // 犀牛角经（2026-12-22，每日上新）：Snp 1.3；没有整部对应的古代汉译，不放古译栏（第 11、12 段的古译见法句经第 328、329 颂）。
  ['pi-khaggavisana', 'rhinoceros-sutta', 'theravada', '四十一首短偈，几乎每首都用同一句收尾：像犀牛那根独角一样，一个人走下去。说的是出家修行的人为什么要离开热闹：来往密了就有依恋，有依恋就有苦。但它也说，遇到聪明正直的同伴，就高高兴兴一起走；对整个世界，都不要有敌意。',
    { orig: SC }],
  ['pi-dhammacakka', 'dhammacakkappavattana-sutta', 'theravada', '佛成道后第一次说法：不走纵欲和苦行两个极端，讲苦、苦的起源、苦的止息、止息之路四个真理，以及他怎样三层地看清它们。',
    { orig: SC, old: cbeta('T02n0109') }],
  // 无我相经（2026-12-06，每日上新）：SN 22.59，佛对五比丘的第二次说法；古译对照《杂阿含经》第 34 经（SuttaCentral 列的平行经）。
  ['pi-anattalakkhana', 'anattalakkhana-sutta', 'theravada', '佛对五位比丘的第二次说法：身体、感受、认知、意志活动、意识，没有一样由得了自己做主，都会变、靠不住，所以都不该当成「我」。五个人听完，心就解脱了。',
    { orig: SC, old: cbeta('T02n0099（第 34 经）') }],
  // 燃烧经（2026-12-09，每日上新）：SN 35.28，佛在伽耶山对一千位比丘说「一切都在燃烧」；古译对照《杂阿含经》第 197 经（SuttaCentral 列的平行经）。
  ['pi-adittapariyaya', 'fire-sermon', 'theravada', '佛在伽耶山对一千位比丘说：一切都在燃烧——眼耳鼻舌身心、看到听到想到的东西、由此生出的感受，都被贪欲、怨恨、愚痴的火烧着。看清这一点的人不再着迷，于是解脱。一千人听完，心都解脱了。',
    { orig: SC, old: cbeta('T02n0099（第 197 经）') }],
  // 卡拉玛经（2026-12-14，每日上新）：AN 3.65（巴利文经名 Kesamuttisutta）；古译对照《中阿含经》第 16 经《伽蓝经》（SuttaCentral 列的平行经，「伽蓝」是卡拉玛的音译）。
  ['pi-kalama', 'kalama-sutta', 'theravada', '卡拉玛人听了各家互相批评的说法，不知道该信谁，来问佛。佛说：不要因为是传说、经典里有、推理讲得通、或者说的人是老师就接受；自己知道一件事照着做会带来害处，就放下，会带来好处，就去做。最后讲四种安心：有没有来世，心里没有敌意的人都不吃亏。',
    { orig: SC, old: cbeta('T01n0026（第 16 经）') }],
  // 善生经（2026-12-25，每日上新）：DN 31（巴利文经名 Siṅgālasutta）；古译对照《长阿含经》第 16 经《善生经》（SuttaCentral 列的平行经 DA 16）。
  ['pi-sigalovada', 'sigalovada-sutta', 'theravada', '一个年轻人照父亲的遗言，每天清早向东、南、西、北、下、上六个方向礼拜。佛告诉他，该礼拜的六方是六种人：父母、老师、妻子儿女、朋友、奴仆和雇工、修行人，并一组一组讲两边各该怎样对待对方。前面先讲四种不该做的事、六个让财产流失的口子、四种假朋友和四种真朋友，以及钱财怎样分成四份。',
    { orig: SC, old: cbeta('T01n0001（第 16 经）') }],
  // 蛇喻经（2026-12-31，每日上新）：MN 22（巴利文经名 Alagaddūpamasutta）；古译对照《中阿含经》第 200 经《阿梨吒经》（SuttaCentral 列的平行经 MA 200）。
  ['pi-alagaddupama', 'alagaddupama-sutta', 'theravada', '比丘阿梨吒认定佛说会障碍人的事其实不碍事，劝不回来。佛借这件事讲了两个比喻：学法像抓蛇，抓错了地方反被咬；法像筏子，是用来过河的，过了河就该放下，不是扛着走的。后半部讲人怎样把身体、感受、见解当成「我」和「我的」，看清它们不是，才不会焦虑不安；别人骂也好、敬也好，心都不动。',
    { orig: SC, old: cbeta('T01n0026（第 200 经）') }],
  // 安般念经（2026-12-17，每日上新）：MN 118；古译没有整部对应的，按 SuttaCentral 列的平行经，用《杂阿含经》第 815 经（场景）、第 803 经（十六步）、第 810 经（四念处、七觉支）三部拼起来对照。
  ['pi-anapanasati', 'anapanasati-sutta', 'theravada', '佛在舍卫城过完雨季，对聚在一起的比丘们讲怎样留意自己的呼吸：十六步，四步一组，从知道呼吸是长是短，一直到看着一切在变、学会放下；再讲这样修怎样带出四念处、七觉支，最后得到看清真相的智慧和解脱。',
    { orig: SC, old: cbeta('T02n0099（第 815、803、810 经）') }],
  ['pi-satipatthana', 'satipatthana-sutta', 'theravada', '讲正念最完整的一部经：时时看着自己的身体、感受、心和心里的种种现象，看清它们怎样生起、怎样消失，从而不再执取。',
    { orig: SC, old: cbeta('T01n0026（第 98 经）') }],
  ['pi-dhammapada', 'dhammapada', 'theravada', '423 首短偈，讲心怎样带出苦和乐、怎样不放逸、怎样对待怨恨和贪爱。一颂一个道理，是南传佛教最常背诵的经。',
    { orig: SC, old: cbeta('T04n0210') }],
  ['sa-gita', 'bhagavad-gita', 'hinduism', '大战开打前，阿周那不忍向亲人动手；黑天告诉他：尽你的本分去做，但别执着结果。'],
  ['sa-yoga', 'yoga-sutras', 'hinduism', '一百九十多句短句讲清楚：瑜伽就是让心的波动停下来，以及一步一步怎么做到。'],
  ['sa-samkhya', 'samkhya-karika', 'hinduism', '自在黑用七十来颂讲数论派的世界观：世界分成能变出万物的「原质」和只看不动的「原人」，认清两者的分别，就能脱离苦。',
    { orig: { name: 'GRETIL（Chowkhamba 1970 本；第 66 颂取 Ruzsa 校本）', en: 'GRETIL (Chowkhamba 1970; verse 66 from Ruzsa’s edition)', url: GRETIL, license: NC }, old: cbeta('T54n2137') }],
  ['sa-upanishads', 'upanishads', 'hinduism', '三部古印度奥义书，讲「自我」和宇宙根本「梵」的关系：伊莎篇讲舍弃与享用；蛙氏篇用「唵」的三个音讲醒、梦、熟睡和第四种状态；羯陀篇是少年那支凯多向死神追问人死后去哪里。',
    { orig: { name: 'GRETIL（伊莎：Kāṇva 本；蛙氏：Samuels 录入；羯陀：据 Olivelle 1998 校本）', en: 'GRETIL (Īśā: Kāṇva recension; Māṇḍūkya: input by Samuels; Kaṭha: after Olivelle 1998)', url: GRETIL, license: NC } }],
  ['lzh-daodejing', 'tao-te-ching', 'chinese', '老子五千字，八十一章：讲「道」是什么，人怎样顺着它过日子、治理国家：不争、处下、少一点干预。',
    { orig: { name: '维基文库《道德經 (王弼本)》', en: 'Chinese Wikisource, Daodejing (Wang Bi edition)', url: 'https://zh.wikisource.org/wiki/道德經_(王弼本)', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 大学（2026-12-04，每日上新）：照《礼记》古本，不用朱熹《大学章句》的改序和补传。单章书。
  ['lzh-daxue', 'great-learning', 'chinese', '一千七百多字讲一条路：从弄清事物的道理、让念头真诚做起，修养好自己，再推到管好家、治好国、让天下太平。照《礼记》里的古本，不用朱熹改过的次序。',
    { orig: { name: '维基文库《禮記·大學》（古本）', en: 'Chinese Wikisource, Book of Rites: The Great Learning (old text)', url: 'https://zh.wikisource.org/wiki/禮記/大學', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 中庸（2026-12-08，每日上新）：文字照《礼记》本，分章照朱熹《中庸章句》的 33 章（字序两本相同），朱注不收；引号按朱熹的分章调整过，字没改。
  ['lzh-zhongyong', 'doctrine-of-the-mean', 'chinese', '三千多字讲「中庸」和「诚」：前半讲做人要恰到好处、在平常日子里守住正道，多是孔子的话；后半讲真诚是天的道，人要靠学问思辨行做到真诚，最后能和天地相配。照《礼记》里的原文，按通行的 33 章分章。',
    { orig: { name: '维基文库《禮記·中庸》', en: 'Chinese Wikisource, Book of Rites: The Doctrine of the Mean', url: 'https://zh.wikisource.org/wiki/禮記/中庸', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 孝经（2026-12-19，每日上新）：今文本十八章；第三到第六章是孔子的话接着讲，录文没有开头的引号，只补引号没改字。
  ['lzh-xiaojing', 'classic-of-filial-piety', 'chinese', '一千八百字，十八章，孔子给学生曾子讲孝：从爱惜身体、敬爱父母讲起，讲到五等人各自怎样尽孝、君王怎样用孝治理天下、父母不对时要不要劝，最后讲怎样送别父母。用今文本。',
    { orig: { name: '维基文库《今文孝經》', en: 'Chinese Wikisource, Classic of Filial Piety (New Text)', url: 'https://zh.wikisource.org/wiki/今文孝經', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 论语（2026-12-24 起，每日上新，分 10 晚，每晚 2 篇）：每篇带章号 no，一章一段；录文标异文的地方取它显示的字。朱熹等人的注不收。
  ['lzh-lunyu', 'analects', 'chinese', '孔子和学生们说过的话，一段一段都很短：怎么学习，怎么待父母和朋友，说话怎么算数，治理国家的人为什么要先管好自己。全书二十篇，分批做，已收第一到第十二篇。',
    { orig: { name: '维基文库《論語》', en: 'Chinese Wikisource, The Analects', url: 'https://zh.wikisource.org/wiki/論語', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 庄子·内篇（2026-12-10 起，每日上新，分 4 晚）：郭象本，维基文库录文；每篇带章号 no（逍遥游 1、齐物论 2……），以后补外篇杂篇网址不变。郭象注、成玄英疏不收。
  ['lzh-zhuangzi', 'zhuangzi', 'chinese', '庄子用寓言讲人怎样活得自在：大鹏和笑它的小鸟、没用的大树、庄周梦蝶、刀用十九年不钝的厨子、对着死亡说笑的朋友；对和错、大和小、有用和没用，换个角度就翻过来。照郭象本，内篇七篇全。',
    { orig: { name: '维基文库《莊子》（郭象本）', en: 'Chinese Wikisource, Zhuangzi (Guo Xiang edition)', url: 'https://zh.wikisource.org/wiki/莊子', license: '公有领域；录文 CC BY-SA 4.0', licenseEn: 'public domain text; transcription CC BY-SA 4.0' } }],
  // 登记顺序要和首页分组的顺序一致（基督教经典排在伊斯兰经典前面）：封面的颜色和版式按这里的序号轮流取，
  // 顺序和首页不一致时，首页上相邻的两本序号会差很多，可能撞色或撞版式（2026-11-27 加到第 30 本时撞过）。
  // 圣经分卷做：2026-11-26 第一卷是马可福音（先做第 1 章当样板，用户看过口气后做完 16 章），章号写在每章的 no 上。
  // 原文是 SBLGNT（CC BY 4.0），只去掉校勘符号；对照栏是 1919 年的和合本（公有领域，维基文库录文，繁转简）。
  // 旧约（2026-12-11 起）：第一卷《创世记》，先做第 1 章当样板；2026-12-11 五经(创世记到申命记)187 章齐了;2026-12-12 历史书七卷(约书亚记到列王纪下,加路得记)齐了,2026-12-12 历代志上下、以斯拉记、尼希米记、以斯帖记、但以理书、约拿书七卷齐了,小模型译 + 复审。原文是列宁格勒抄本的电子版 UXLC（只带元音点的一档），
  // 对照栏同新约，是 1919 年的和合本。面板 id 用 he- 前缀，origLang 是 he（从右往左排，字体 Noto Serif Hebrew）。旧约各卷排在新约前面。
  ['he-genesis', 'genesis', 'christianity', '希伯来文圣经的第一卷，这部圣经是犹太教的经书，也是基督教的旧约。讲世界和人是怎么来的，再讲亚伯拉罕一家四代的故事，以色列人就出自这一家。共 50 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-exodus', 'exodus', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）的第二卷：以色列人在埃及做苦工，摩西带他们离开埃及、过海、走进旷野，在西奈山和上帝立约，领受十条诫命和律法，又造了敬拜上帝的会幕。共 40 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-leviticus', 'leviticus', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）的第三卷。以色列人在西奈山下造好了会幕，耶和华借着摩西交代：各种祭怎么献，祭司怎么立，什么是洁净和不洁净，一年一次的赎罪日，以及百姓怎样过圣洁的生活。共 27 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-numbers', 'numbers', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）第四卷。以色列人在西奈山下数点人口、安排营地，然后起行穿过旷野；他们不肯进应许的地方，在旷野里走了约四十年，到新的一代站在约旦河东岸。书里故事、名单和律法条文交替出现。共 36 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-deuteronomy', 'deuteronomy', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）第五卷，摩西五经的最后一卷。以色列人就要过约旦河进迦南，摩西在河东对他们讲了几篇话：回想旷野四十年，重述十条诫命和各样律法，把守约的福和背约的祸摆在他们面前，然后在能望见那地的山上去世。共 34 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-joshua', 'joshua', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）的第六卷：摩西死后，约书亚带以色列人过约旦河，进入迦南地。书里讲耶利哥等城的陷落，讲这片地怎样在十二个支派之间分配，最后是约书亚临终前对百姓的话和立约。共 24 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-judges', 'judges', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）的第七卷：约书亚死后，以色列人在迦南地定居，一次次去拜别的神、被邻族欺压，又由耶和华兴起的士师（领导百姓、带兵打仗的人）救出来，如底波拉、基甸、耶弗他和参孙；最后几章讲没有王的时候发生的两件乱事。共 21 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-ruth', 'ruth', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里的一个短篇故事：伯利恒闹饥荒，一家人逃到摩押，丈夫和儿子死后，寡妇拿俄米带着摩押儿媳路得回乡。路得靠捡麦穗养活婆婆，后来嫁给田主波阿斯，成了大卫的曾祖母。共 4 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-1samuel', '1samuel', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里讲以色列人怎样从没有王走到有了王的一卷：撒母耳的出生与被呼召、祭司以利一家的败落、百姓要求立王、扫罗作王又被弃，以及大卫的出场和扫罗对他的追杀。共 31 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-2samuel', '2samuel', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里讲大卫作王的一卷：扫罗死后，大卫先作犹大的王，再作全以色列的王，夺下耶路撒冷，把约柜抬进城里，上帝应许他的家永远稳固；后来他犯了大错，家里和国里祸事不断，儿子押沙龙造反。共 24 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-1kings', '1kings', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里《列王纪》的上卷：大卫去世、所罗门接位，所罗门求智慧、盖起耶路撒冷的殿，国家在他死后分成北边的以色列和南边的犹大，先知以利亚和亚哈王对着干。共 22 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-2kings', '2kings', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里《列王纪》的下卷：先知以利亚升天、以利沙行了许多事，北方的以色列和南方的犹大一个王接一个王，北国被亚述灭亡，南国的耶路撒冷被巴比伦攻破，百姓被掳走。共 25 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-1chronicles', '1chronicles', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里《历代志》的上卷，把以色列的历史从头再讲一遍：前九章是从亚当数起的家谱，第 10 章起讲大卫作王、迎约柜、上帝对他的应许，以及他为建殿所做的准备。共 29 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-2chronicles', '2chronicles', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里《历代志》的下卷：所罗门求智慧、建造耶路撒冷的殿；王国分裂后犹大的诸王一个接一个，一直讲到耶路撒冷被巴比伦攻破、百姓被掳，最后波斯王古列下令让人回去。共 36 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-ezra', 'ezra', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里讲被掳的人回乡的一卷：波斯王古列下诏，第一批犹大人回到耶路撒冷重建上帝的殿，几经阻挠才修成；后来祭司以斯拉带第二批人回去，百姓立约，把娶来的外族女子送走。书里有一部分是亚兰文。共 10 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点，含亚兰文段落）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only, with the Aramaic sections)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-nehemiah', 'nehemiah', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里的一卷：波斯王的近臣尼希米被派回耶路撒冷，在敌人的威胁下用五十二天修好城墙，又当了省长，整顿城里的生活和敬拜。大半是尼希米用「我」讲自己的事。共 13 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-esther', 'esther', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里的一个短篇故事：波斯王亚哈随鲁废了王后瓦实提，犹大女子以斯帖被选作王后。大臣哈曼定下日子要杀光全国的犹大人，以斯帖冒险去见王，局势翻转。这卷书的希伯来文里没有出现上帝的名字。共 10 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 约伯记（2026-12-25）：先收第 1 章当样板
  ['he-job', 'job', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里追问苦难的一卷：约伯为人正直，儿女多，家产大；天上有一场他不在场的对话，之后他在一天之内失去了一切。他和朋友一轮轮争论为什么，最后上帝从旋风里开口。共 42 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-daniel', 'daniel', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里的一卷：犹大的年轻人但以理和三个同伴被带到巴比伦，在几位王的宫里做官，经过王的梦、金像和烈火的炉子、墙上的字、狮子坑；后半是但以理看见的几个异象。其中一半是亚兰文。共 12 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点，含亚兰文段落）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only, with the Aramaic sections)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['he-jonah', 'jonah', 'christianity', '希伯来文圣经（犹太教的经书，也是基督教的旧约）里的一卷短书：耶和华差约拿去尼尼微，约拿却坐船逃往相反的方向，在海上被扔下船，被大鱼吞了，三天后吐出来，才去尼尼微宣告。全城回头，上帝没有降灾，约拿发怒，上帝问了他一个问题。共 4 章。',
    {
      orig: { name: 'Unicode/XML Leningrad Codex（UXLC 2.6，列宁格勒抄本电子版，只带元音点）', en: 'Unicode/XML Leningrad Codex (UXLC 2.6, vowel points only)', url: 'https://tanach.us/', license: '底本声明可以不受限制地查看和复制', licenseEn: 'the edition states it may be viewed and copied without restriction' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-mark', 'mark', 'christianity', '新约四卷福音书里最短的一卷，讲耶稣（基督徒相信他是上帝派来的救主）做了什么、说了什么、怎样被钉死又复活。故事讲得很快，一件接一件，共 16 章：从他在约旦河受洗，到加利利传道、治病、赶鬼，再到耶路撒冷的最后一个星期和空了的坟墓。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 圣经第二卷：马太福音 28 章（2026-11-27）。底本、对照栏、做法同马可福音。
  ['grc-matthew', 'matthew', 'christianity', '新约的第一卷，从耶稣（基督徒相信他是上帝派来的救主）的家谱和出生讲起，到他被钉死、复活为止，共 28 章。里面有大段的教导，最有名的是第 5–7 章的「登山宝训」；书里一再引旧约的话，说耶稣身上发生的事经上早就写了。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 圣经第三卷：路加福音 24 章（2026-11-27）。底本、对照栏、做法同前两卷。
  ['grc-luke', 'luke', 'christianity', '新约四卷福音书里最长的一卷，从施洗约翰和耶稣（基督徒相信他是上帝派来的救主）的出生讲起，到他被钉死、复活为止，共 24 章。很多故事只有这卷书里有，比如好心的撒玛利亚人、离家的小儿子；书里特别留意穷人、妇女和被人看不起的人。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 圣经第四卷：约翰福音 21 章（2026-11-27）。底本、对照栏、做法同前三卷；四卷福音书到这里齐了。
  ['grc-john', 'john', 'christianity', '新约第四卷福音书，和前三卷很不一样：故事少，长篇的对话多。耶稣（基督徒相信他是上帝派来的救主）在里面一再讲自己是谁、和上帝是什么关系。从开头那首讲「道」的诗，到他被钉死、复活，共 21 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 圣经第五卷：使徒行传 28 章（2026-11-27）。路加福音的下集；底本、对照栏、做法同前四卷。
  ['grc-acts', 'acts', 'christianity', '新约里接在四卷福音书后面的一卷，是《路加福音》的下集：耶稣离开以后，最早一批信他的人从耶路撒冷一路把这个信仰传到罗马。前半卷主要讲彼得，后半卷讲保罗三次出门传道、被捕、受审，最后在海上遇难、被押到罗马。共 28 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 圣经：罗马书 16 章（2026-11-27）。第一封书信：全篇是保罗一个人在说话，译文整篇不加引号。底本、对照栏同前几卷。
  ['grc-romans', 'romans', 'christianity', '新约里的第一封书信，也是保罗最长的一封信，写给他还没见过面的罗马信徒。它不讲故事，讲道理：人凭什么在上帝面前算为对（凭着信，不是凭着守律法），这对犹太人和外族人意味着什么，信的人又该怎样过日子。共 16 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-1corinthians', '1corinthians', 'christianity', '保罗写给哥林多教会的信。教会里分了派，出了淫乱和打官司的事，又来信问婚姻、祭过偶像的食物、聚会的规矩、恩赐和复活，保罗一件一件地回答；第 13 章讲爱，第 15 章讲复活。共 16 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-2corinthians', '2corinthians', 'christianity', '保罗写给哥林多教会的第二封信，写在双方闹僵又和好之后。他解释自己为什么没有来，讲他怎样在患难和软弱里做传福音的工作，劝他们办完为耶路撒冷信徒收的捐款，最后回应那些质疑他使徒身份的人。共 13 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-galatians', 'galatians', 'christianity', '保罗写给加拉太各教会的信，口气最急的一封。有人教导那里的外族信徒必须受割礼、守犹太人的律法，保罗写信反驳：人被上帝算为对是凭着信，不是靠行律法；信的人是自由的。共 6 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-ephesians', 'ephesians', 'christianity', '信里自称保罗写的一封信，讲上帝的计划：使万有都归在基督之下，使犹太人和外族人在基督里成为一个身体，就是教会；后半讲信的人该怎样生活，包括家里各人的本分。共 6 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-philippians', 'philippians', 'christianity', '保罗在监里写给腓立比信徒的一封短信：谢谢他们的接济，讲自己的处境，借一首讲基督的诗劝他们谦卑同心，又讲他为了认识基督丢下了什么。共 4 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-colossians', 'colossians', 'christianity', '以保罗的名义写给歌罗西信徒的一封信：讲基督是谁，万有借着他造、借着他和好；提醒他们不要被一套讲规条和异象的说法带走；再讲信的人在家里、在人前怎样生活。共 4 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-1thessalonians', '1thessalonians', 'christianity', '保罗写给帖撒罗尼迦教会的短信，约写于公元 50 年，是新约里最早写成的书之一。他回想在那里的日子，为他们在患难中站稳而高兴，劝他们怎样生活，并回答死了的信徒在主来临时怎么样。共 5 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-2thessalonians', '2thessalonians', 'christianity', '以保罗的名义写给帖撒罗尼迦教会的短信。信里鼓励受迫害的信徒，告诉他们不要因为有人说主的日子已经到了而惊慌，那日子以前「那不法的人」要先显露出来；又吩咐不肯做工的人安静做工、吃自己的饭。共 3 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-1timothy', '1timothy', 'christianity', '信里自称保罗，写给留在以弗所带领教会的学生提摩太：制止教别样东西的人，安排聚会的祷告，说明什么样的人可以作监督和执事，怎样对待寡妇、长老和奴隶，并提防贪财。共 6 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-2timothy', '2timothy', 'christianity', '信里自称保罗，在牢里、自知不久于世时写给学生提摩太：不要以福音为耻，要吃得起苦，守住所学的并传给可靠的人，躲开无谓的争辩，并催他在冬天以前赶来。共 4 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-titus', 'titus', 'christianity', '以保罗的名义写给同工提多的短信。提多被留在克里特岛整顿教会；信里告诉他该设立什么样的人作长老，怎样对待传错的人，各样的信徒该怎样生活，并说这一切的理由是上帝的恩典已经显明。共 3 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-philemon', 'philemon', 'christianity', '保罗在监里写给信徒腓利门的一封私人短信，为他的奴隶阿尼西母求情，请他接纳这个人，不再当作奴隶，而当作亲爱的弟兄。共 1 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-hebrews', 'hebrews', 'christianity', '新约里一篇没有署名的讲道式书信：引旧约论证耶稣是上帝的儿子，也是比天使、摩西和历代祭司都大的大祭司，他一次献上自己，代替了旧的献祭制度；并劝读者不要灰心放弃。共 13 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-james', 'james', 'christianity', '一封以雅各的名义写给散居各地信徒的短信，几乎全是具体的劝告：在试炼中忍耐，听了就要去行，不偏待有钱人，管住舌头，信要在行为上看得出来。共 5 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-1peter', '1peter', 'christianity', '一封以使徒彼得的名义写给今土耳其各地信徒的信。他们因为信耶稣被人毁谤、受苦；信里提醒他们已经得着的盼望，告诉他们在不信的人当中怎样生活、怎样面对苦难。共 5 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-2peter', '2peter', 'christianity', '一封以使徒彼得临别嘱咐的口气写的短信：劝信徒在敬虔的生活上不断长进，用很重的话警告假教师，并回答那些讥笑「主怎么还没有来」的人。共 3 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-1john', '1john', 'christianity', '新约里一封没有署名的短信，写给一群因为有人离开而不安的信徒。信里反复讲三件事：信耶稣是在肉身里来的基督，遵守上帝的命令，彼此相爱；因为上帝是光，上帝就是爱。共 5 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-2john', '2john', 'christianity', '新约里最短的书信之一。自称「长老」的人写给「蒙拣选的夫人和她的儿女」：要彼此相爱，守住起初听见的教导，不要接待那些不承认耶稣基督在肉身里来的人。共 1 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-3john', '3john', 'christianity', '新约里最短的一卷，「长老」写给朋友该犹的便信：称赞他接待了路过的弟兄，说到丢特腓喜欢居首位、不肯接待，又为低米丢作保。共 1 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-jude', 'jude', 'christianity', '新约里一封只有 25 节的短信。自称「雅各的弟兄」的犹大劝信徒为信仰争战，提防混进来的人；信里举了许多旧约和犹太古书（如《以诺书》）的例子，结尾是一段有名的颂赞。共 1 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  ['grc-revelation', 'revelation', 'christianity', '新约的最后一卷：一个叫约翰的人在拔摩岛上，把他看见的异象写给亚西亚的七个教会。他看见天上的宝座和羔羊，看见七印、七号、七碗的灾，龙和兽，大城倾倒，最后是新天新地。共 22 章。',
    {
      orig: { name: 'SBL Greek New Testament（SBLGNT 1.2，去掉校勘符号）', en: 'SBL Greek New Testament (SBLGNT 1.2, text-critical sigla removed)', url: 'https://sblgnt.com/', license: 'CC BY 4.0，© 2010 Society of Biblical Literature 与 Logos Bible Software', licenseEn: 'CC BY 4.0, © 2010 Society of Biblical Literature and Logos Bible Software' },
      old: { name: '维基文库《聖經 (和合本)》（1919 年官话和合译本，繁转简）', url: 'https://zh.wikisource.org/wiki/聖經_(和合本)', license: '公有领域；录文 CC BY-SA 4.0', label: '旧译' },
    }],
  // 古兰经分批做：2026-11-21 第一批是开端章 + 第 30 卷（第 78–114 章），章号写在每章的 no 上。
  // 2026-12-11 补齐第 2–77 章（21 路并行译），114 章全了。
  // 原文是 Tanzil 的 Uthmani 本（逐字照抄，授权不许改动）；王静斋译本只有维基文库录了第一、二章，别的章没有可靠录文，先不放。
  ['ar-quran', 'quran', 'islam', '伊斯兰教的经典，也叫可兰经，穆斯林相信是真主通过天使降给先知穆罕默德的话，114 章全部收了。排在前面的长章讲规矩、讲从前各位先知的故事和穆罕默德当时的事；排在后面的短章多是早期在麦加降下的，讲真主独一、末日清算、善待孤儿和穷人。',
    {
      orig: { name: 'Tanzil Project（Uthmani 本 1.1）', en: 'Tanzil Project (Uthmani text 1.1)', url: 'https://tanzil.net/', license: 'CC BY 3.0，原样转载、不得改动', licenseEn: 'CC BY 3.0, verbatim copies only' },
      old: { name: '维基文库《古蘭經譯解》（王静斋 1946 年丙种本，只录了前两章）', url: 'https://zh.wikisource.org/wiki/古蘭經譯解', license: '公有领域', label: '旧译' },
      notice: 'Tanzil Quran Text (Uthmani, Version 1.1). Copyright (C) 2007-2026 Tanzil Project. License: Creative Commons Attribution 3.0. Permission is granted to copy and distribute verbatim copies of this text, but changing it is not allowed. This Quran text can be used in any website or application, provided that its source (Tanzil Project) is clearly indicated, and a link is made to tanzil.net to enable users to keep track of changes. This copyright notice shall be included in all verbatim copies of the text, and shall be reproduced appropriately in all files derived from or containing substantial portion of this text.',
    }],
];

/** 面板 prose 格式 -> 本站的 chapters[]。导入和 check-dashboard-book.mjs 共用。 */
export function convertChapters(data, id) {
  return data.chapters.map((ch) => {
    const verses = [];
    for (const b of ch.blocks) {
      if (b.t === 'p') verses.push({ zh: b.text.trim() });
      else if (!verses.length) throw new Error(`${id} ${ch.title}: 开头不是白话段`);
      else if (b.t === 'sa') verses.at(-1).sa = { text: b.text.trim(), tr: (b.tr ?? '').trim() };
      else if (b.t === 'old') {
        const notes = (b.notes ?? []).filter((n) => n.w?.trim() && n.note?.trim());
        if (!b.text?.trim() && !notes.length) continue;
        verses.at(-1).old = {
          ...(b.who ? { who: b.who } : {}),
          ...(b.text?.trim() ? { text: b.text.trim() } : {}),
          ...(b.plain?.trim() ? { plain: b.plain.trim() } : {}),
          ...(notes.length ? { notes } : {}),
        };
      } else throw new Error(`${id}: 不认识的段落类型 ${b.t}`);
    }
    return { title: ch.title.trim(), ...(ch.no ? { no: ch.no } : {}), ...(ch.intro?.trim() ? { intro: ch.intro.trim() } : {}), ...(ch.points?.length ? { points: ch.points } : {}), verses };
  });
}

export const oldTranslatorOf = (data) => /·\s*(\S+?)本对照/.exec(data.parts?.[0]?.name ?? '')?.[1];

if (import.meta.url === `file://${process.argv[1]}`) {
const index = JSON.parse(readFileSync(join(SRC, 'index.json'), 'utf8'));
const entries = Array.isArray(index) ? index : (index.books ?? Object.values(index));

for (const f of readdirSync(OUT)) if (f.endsWith('.json')) rmSync(join(OUT, f));

let total = 0;
BOOKS.forEach(([id, slug, tradition, summary, source], order) => {
  const meta = entries.find((e) => e.id === id);
  if (!meta) throw new Error(`面板书库 index.json 里没有 ${id}`);
  const data = JSON.parse(readFileSync(join(SRC, `${id}.json`), 'utf8'));
  const oldTranslator = oldTranslatorOf(data);
  const chapters = convertChapters(data, id);
  total += chapters.reduce((n, ch) => n + ch.verses.length, 0);

  const book = {
    slug,
    order,
    tradition,
    ...(id.startsWith('pi-') ? { origLang: 'pi' } : id.startsWith('ar-') ? { origLang: 'ar' } : id.startsWith('lzh-') ? { origLang: 'lzh' } : id.startsWith('grc-') ? { origLang: 'grc' } : id.startsWith('he-') ? { origLang: 'he' } : {}),
    title: meta.title.replace(/^《(.+?)》.*$/, '$1'),
    sanskrit: meta.author.trim(),
    ...(oldTranslator ? { oldTranslator } : {}),
    summary,
    ...(source ? { source } : {}),
    chapters,
  };
  writeFileSync(join(OUT, `${slug}.json`), `${JSON.stringify(book, null, 1)}\n`);
  console.log(`${slug}: ${chapters.length} 章`);
});
console.log(`共 ${BOOKS.length} 部、${total} 段`);
}
