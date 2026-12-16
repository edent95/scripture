// 从 door-80-app src/film/ch1/beats.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
// 第一章：读到哪一段，上面的画面演到哪一刻。tests/film.test.mjs 查 at 在中英文里都只对上一段，而且顺序一样。
// at     那一段里的几个字（中英各一）
// from   从哪一刻开始，[哪一段戏, 第几秒]；不写就接着上一刻演
// until  演到这里停住，等读者往下读。别演到字还没讲到的事
// view   [x, y, 宽, 高]，390×780 画板上一定要看得见的那一块（会按手机大小自动放大缩小）
// hand   [开始, 结束]，全屏自己动手的那一段；wait：不替人动手；set：硬改几个状态
const ASKING = [30, 340, 345, 384], SINK = [40, 412, 340, 312], STREET = [0, 345, 390, 385], WALL = [0, 250, 390, 375], COUNTER = [30, 505, 350, 222], SHEET = [34, 222, 340, 356], BLACK = [40, 245, 310, 420];
const HOUSE = [0, 205, 390, 520], STEPS = [40, 470, 300, 255], HOME = [10, 505, 340, 225], PORCH = [70, 455, 320, 280];
export const BEATS1 = [
  { scene: 0, at: { zh: '「阿嬷现在在哪里？」', en: '“Where is Ah Ma now?”' }, from: ['in', 0.4], until: ['ask', 1.45], view: ASKING, hand: [['ask', 0], ['stop', 5]] },
  { scene: 0, at: { zh: '第一次，爸爸说', en: 'The first time, her father said' }, until: ['stop', 1.5], view: ASKING, hand: [['ask', 0], ['stop', 5]] },
  { scene: 0, at: { zh: '「你再问，」', en: '“Ask me once more,”' }, until: ['stop', 5], view: SINK, hand: [['ask', 0], ['stop', 5]] },
  { scene: 0, at: { zh: '林未十三岁', en: 'Wei was thirteen' }, until: ['leave', 4.2], view: SINK },

  { scene: 1, at: { zh: '这条街她从小走到大', en: 'She had known this street' }, from: ['run', 0.6], until: ['run', 7.4], view: STREET, hand: [['run', 0], ['enter', 0.1]] },
  { scene: 1, at: { zh: '雨大起来', en: 'The rain came down harder' }, until: ['enter', 1.6], view: [30, 375, 330, 350], hand: [['run', 0], ['enter', 0.1]] },
  { scene: 1, at: { zh: '店没有招牌', en: 'It had no sign' }, from: ['look', 0], until: ['look', 2.9], view: WALL, hand: [['look', 0], ['blank', 0.2]] },
  { scene: 1, at: { zh: '柜台后面', en: 'Behind the counter' }, from: ['hello', 0.4], until: ['hello', 4.6], view: COUNTER },
  { scene: 1, at: { zh: '最后那扇的牌子是空的', en: 'The last one’s blank' }, from: ['look', 1.8], until: ['blank', 0.9], view: [60, 215, 290, 290] },
  { scene: 1, at: { zh: '没有人再问它问题', en: 'People stopped asking it things' }, until: ['blank', 6.4], view: [75, 200, 260, 240] },
  { scene: 1, at: { zh: '她这才抬起头', en: 'Only now did she look up' }, from: ['hello', 1.2], until: ['hello', 1.4], view: COUNTER, set: { klook: 1, sew: 0 } },
  { scene: 1, at: { zh: '指了指店的最里面', en: 'pointed to the back of the shop' }, from: ['tell', 0], until: ['tell', 4.4], view: [40, 425, 310, 305] },

  { scene: 2, at: { zh: '女人推过来一张纸', en: 'slid a sheet of paper' }, from: ['offer', 0.5], until: ['write', 0.3], view: SHEET, hand: [['write', 0], ['sink', 4.9]] },
  { scene: 2, at: { zh: '爸爸不要我了。', en: 'My father doesn’t want me.' }, until: ['sink', 1.2], view: SHEET, hand: [['write', 0], ['sink', 4.9]] },
  { scene: 2, at: { zh: '那几个字慢慢沉下去', en: 'The words sank' }, until: ['sink', 4.9], view: SHEET, hand: [['write', 0], ['sink', 4.9]] },
  { scene: 2, at: { zh: '女人拉开那扇矮门', en: 'pulled open the little door' }, from: ['push', 0], until: ['push', 3.2], view: BLACK, hand: [['push', 0], ['push', 99]] },

  { scene: 3, at: { zh: '门后没有下雨', en: 'It wasn’t raining on the other side' }, from: ['in', 0.8], until: ['in', 1.2], view: HOUSE },
  { scene: 3, at: { zh: '台阶上坐着一个男孩', en: 'A boy was sitting on the steps' }, until: ['in', 4.2], view: STEPS },
  { scene: 3, at: { zh: '掏出半包苏打饼', en: 'half a packet of crackers' }, until: ['refuse', 4.6], view: STEPS, hand: [['give', 0], ['refuse', 4.6]] },
  { scene: 3, at: { zh: '是谁把你送来的', en: 'Who sent you here' }, until: ['refuse', 6.2], view: STEPS },
  { scene: 3, at: { zh: '这次是男孩自己的声音', en: 'This time the voice was the boy’s own' }, from: ['watch', 1], until: ['watch', 3.6], view: HOME, hand: [['watch', 0.6], ['rage', 2.8]] },
  { scene: 3, at: { zh: '她一句一句地试', en: 'She went on trying questions' }, from: ['watch', 1.2], until: ['watch', 1.3], view: [420, 560, 290, 170], wait: true },
  { scene: 3, at: { zh: '结果他生气了', en: 'And he lost his temper' }, from: ['rage', 0], until: ['rage', 2.8], view: [0, 262, 390, 470], hand: [['watch', 0.6], ['rage', 2.8]] },

  { scene: 4, at: { zh: '第一夜，没有人来开门', en: 'The first night, nobody came' }, from: ['in', 1.2], until: ['nights', 3.1], view: [0, 95, 390, 600], hand: [['nights', 0], ['nights', 99]] },
  { scene: 4, at: { zh: '第二夜，林未问他', en: 'The second night, she asked' }, until: ['nights', 5.3], view: [0, 95, 390, 600], hand: [['nights', 0], ['nights', 99]] },
  { scene: 4, at: { zh: '第三夜快过去的时候', en: 'The third night was almost over' }, until: ['arrive', 1.9], view: [0, 215, 390, 500] },
  { scene: 4, at: { zh: '路的尽头有一个人', en: 'Far down the road' }, until: ['arrive', 4.9], view: [20, 330, 390, 400] },
  { scene: 4, at: { zh: '先低下了头', en: 'was bow his head' }, until: ['arrive', 6.5], view: PORCH },
  { scene: 4, at: { zh: '你可以选三个愿望来补偿', en: 'So choose three wishes' }, until: ['three', 2.9], view: [0, 195, 400, 540] },
  { scene: 4, at: { zh: '是他爸爸。', en: 'It was his father.' }, from: ['granted', 0], until: ['granted', 4.2], view: [25, 205, 340, 310] },
  { scene: 4, at: { zh: '她想起洗碗池前面那个背影', en: 'She was thinking about a man at a sink' }, from: ['memory', 0.6], until: ['memory', 1.4], view: [60, 425, 310, 295], wait: true, hand: [['memory', 0.8], ['seen', 4.6]] },
  { scene: 4, at: { zh: '阿嬷也是爸爸的妈妈', en: 'Ah Ma was also his mum' }, until: ['seen', 4.6], view: [85, 440, 260, 235], hand: [['memory', 0.8], ['seen', 4.6]] },
  { scene: 4, at: { zh: '死神答应了', en: 'Death granted it' }, from: ['granted', 4.4], until: ['granted', 5.5], view: PORCH, set: { hope: 0 } },

  { scene: 5, at: { zh: '第二个愿望，那支凯多', en: 'For his second wish' }, from: ['second', 0.2], until: ['build', 6.5], view: [20, 455, 370, 300] },
  { scene: 5, at: { zh: '那支凯多没有马上开口', en: 'Nachiketas didn’t speak straight away' }, until: ['third', 1.4], view: [75, 465, 250, 215], wait: true },
  { scene: 5, at: { zh: '人死了以后，有这样一个疑问', en: 'When a man has died' }, until: ['cut', 4.2], view: [20, 400, 390, 330] },
  { scene: 5, at: { zh: '他的嘴还在动', en: 'His lips were still moving' }, until: ['cut', 8.3], view: [0, 250, 400, 490] },
  { scene: 5, at: { zh: '林未站起来。', en: 'Wei stood up.' }, until: ['ask', 0.2], view: [40, 400, 360, 340], hand: [['stand', 0], ['ask', 4.6]] },
  { scene: 5, at: { zh: '白色停住了', en: 'The white stopped' }, until: ['ask', 4.8], view: [60, 420, 330, 310], hand: [['stand', 0], ['ask', 4.6]] },
];
