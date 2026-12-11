// 人名、地名带英文(用户 2026-12-11 定):只做圣经各卷和古兰经的白话栏。
// 默认:每章第一次出现写成「约瑟（Joseph）」;读者点工具条上的「英文名」后,全部换成英文。
// 古兰经的名字用阿拉伯文读音(Musa),括号里再写对应圣经的谁(摩西 Moses)。
//
// 对照表一行一个:中文|英文[/英文2…][|说明]。
// - 一个中文名对应几个人(雅各 = James / Jacob,犹大 = Judas / Judah)时写几个英文,用这一节英文版里出现的那个。
// - 标注前逐节核对:英文版同一节里要有这个英文名,否则不标(防「多加」「高大」这类平常词被当成名字)。
//   三个字以上、只有一个英文的名字不容易撞词,英文版那一节用了代词也照标。
// - 长的先配(耶路撒冷 先于 撒冷,亚伯拉罕 先于 亚伯)。
// - 「犹太」后面跟着「人、教」时不是地名,不标。

const BIBLE = `
耶稣基督|Jesus Christ
基督耶稣|Christ Jesus
耶稣|Jesus
基督|Christ
加略人犹大|Judas Iscariot
加略人|Iscariot
抹大拉人|Magdalene
抹大拉|Magdala
叙利非尼基|Syrophoenicia
叙利腓尼基|Syrophoenicia
抹大拉的马利亚|Mary Magdalene
抹大拉人马利亚|Mary Magdalene
本丢彼拉多|Pontius Pilate
西门彼得|Simon Peter
士求保罗|Sergius Paulus
提多犹士都|Titius Justus
约翰|John
彼得|Peter
西门|Simon/Simeon
安得烈|Andrew
雅各|James/Jacob
腓力|Philip
腓利|Philip
巴多罗买|Bartholomew
多马|Thomas
马太|Matthew
亚勒腓|Alphaeus
达太|Thaddaeus
犹大|Judas/Judah/Joda
马利亚|Mary
约瑟|Joseph/Josech
约西|Joses
马大|Martha
拉撒路|Lazarus
撒罗米|Salome
西庇太|Zebedee
希律|Herod
希罗底|Herodias
彼拉多|Pilate
巴拉巴|Barabbas
该亚法|Caiaphas
亚那|Annas
尼哥底母|Nicodemus
拿但业|Nathanael
撒该|Zacchaeus
睚鲁|Jairus
巴底买|Bartimaeus
底买|Timaeus
利未|Levi
以利沙伯|Elizabeth
撒迦利亚|Zechariah
加百列|Gabriel
西面|Simeon
西缅|Simeon
法内力|Phanuel
亚设|Asher
凯撒|Caesar
该撒|Caesar
亚古士督|Augustus
提庇留|Tiberius
居里扭|Quirinius
吕撒聂|Lysanias
亚基老|Archelaus
革流巴|Cleopas
革罗罢|Clopas
苦撒|Chuza
约亚拿|Joanna/Joanan
苏撒拿|Susanna
马勒古|Malchus
低土马|Didymus
矶法|Cephas
半尼其|Boanerges
别西卜|Beelzebul
撒旦|Satan
以马内利|Emmanuel
巴拉加|Barachiah
亚比亚他|Abiathar
提阿非罗|Theophilus
亚伯拉罕|Abraham
以撒|Isaac
摩西|Moses
亚伦|Aaron
大卫|David
所罗门|Solomon
以利亚|Elijah
以利沙|Elisha
以赛亚|Isaiah
耶利米|Jeremiah
但以理|Daniel
约拿|Jonah
挪亚|Noah
亚当|Adam
亚伯|Abel
罗得|Lot
撒母耳|Samuel
扫罗|Saul
基士|Kish
约书亚|Joshua
何西阿|Hosea
约珥|Joel
以扫|Esau
利百加|Rebecca
撒拉|Sarah
法老|Pharaoh
乃缦|Naaman
巴力|Baal
摩洛|Moloch
理番|Rephan
哈抹|Hamor
便雅悯|Benjamin
耶西|Jesse
法勒斯|Perez
谢拉|Zerah
他玛|Tamar
希斯仑|Hezron
亚兰|Aram/Arni
亚米拿达|Amminadab
拿顺|Nahshon
撒门|Salmon/Sala
喇合|Rahab
波阿斯|Boaz
路得|Ruth
俄备得|Obed/Jobel
乌利亚|Uriah
罗波安|Rehoboam
亚比雅|Abijah
亚撒|Asaph
约沙法|Jehoshaphat
约兰|Joram
乌西亚|Uzziah
约坦|Jotham
亚哈斯|Ahaz
希西家|Hezekiah
玛拿西|Manasseh
亚们|Amos
约西亚|Josiah
耶哥尼雅|Jechoniah
撒拉铁|Shealtiel
所罗巴伯|Zerubbabel
亚比玉|Abiud
以利亚敬|Eliakim
亚所|Azor
撒督|Zadok
亚金|Achim
以律|Eliud
以利亚撒|Eleazar
马但|Matthan
希里|Heli
玛塔|Matthat
麦基|Melchi
雅拿|Jannai
玛他提亚|Mattathias
亚摩斯|Amos
拿鸿|Nahum
以斯利|Esli
拿该|Naggai
玛押|Maath
西美|Semein
利撒|Rhesa
尼利|Neri
亚底|Addi
哥桑|Cosam
以摩当|Elmadam
约细|Joshua
以利以谢|Eliezer
约令|Jorim
约南|Jonam
米利亚|Melea
买南|Menna
玛达他|Mattatha
拿单|Nathan
亚德民|Admin
亚珥尼|Arni
西鹿|Serug
拉吴|Reu
法勒|Peleg
希伯|Eber
沙拉|Shelah
该南|Cainan
亚法撒|Arphaxad
拉麦|Lamech
玛土撒拉|Methuselah
以诺|Enoch
雅列|Jared
玛勒列|Mahalaleel
以挪士|Enos
塞特|Seth
他拉|Terah
拿鹤|Nahor
保罗|Paul
巴拿巴|Barnabas
司提反|Stephen/Stephanas
伯罗哥罗|Prochorus
尼迦挪|Nicanor
提门|Timon
巴米拿|Parmenas
尼哥拉派|Nicolaitans
尼哥拉|Nicolaus
亚拿尼亚|Ananias
撒非喇|Sapphira
迦玛列|Gamaliel
丢大|Theudas
哥尼流|Cornelius
以尼雅|Aeneas
大比大|Tabitha
多加|Dorcas
亚迦布|Agabus
罗大|Rhoda
伯拉斯都|Blastus
马念|Manaen
路求|Lucius
尼结|Niger
巴耶稣|Bar-Jesus
以吕马|Elymas
西拉|Silas/Silvanus
提摩太|Timothy
吕底亚|Lydia
耶孙|Jason
丢尼修|Dionysius
大马哩|Damaris
亚居拉|Aquila
百基拉|Priscilla/Prisca
革老丢|Claudius
基利司布|Crispus
迦流|Gallio
所提尼|Sosthenes
亚波罗|Apollos
推喇奴|Tyrannus
士基瓦|Sceva
底米丢|Demetrius
亚底米|Artemis
该犹|Gaius
亚里达古|Aristarchus
亚力山大|Alexander
所巴特|Sopater
毕罗斯|Pyrrhus
西公都|Secundus
推基古|Tychicus
特罗非摩|Trophimus
犹推古|Eutychus
拿孙|Mnason
吕西亚|Lysias
腓力斯|Felix
帖土罗|Tertullus
土西拉|Drusilla
非斯都|Festus
亚基帕|Agrippa
百尼基|Bernice
犹流|Julius
部百流|Publius
干大基|Candace
马提亚|Matthias
巴撒巴|Barsabbas
犹士都|Justus
马可|Mark
宙斯|Zeus
赫耳墨斯|Hermes
非比|Phoebe
以拜尼土|Epaenetus
安多尼古|Andronicus
犹尼亚|Junia
暗伯利|Ampliatus
耳巴奴|Urbanus
士大古|Stachys
亚比利|Apelles
亚利多布|Aristobulus
希罗天|Herodion
拿其数|Narcissus
土非拿|Tryphaena
土富撒|Tryphosa
彼息|Persis
鲁孚|Rufus
亚逊其土|Asyncritus
弗勒干|Phlegon
黑米|Hermes
八罗巴|Patrobas
黑马|Hermas
非罗罗古|Philologus
犹利亚|Julia
尼利亚|Nereus
阿林巴|Olympas
所西巴德|Sosipater
德丢|Tertius
以拉都|Erastus
括土|Quartus
亚巴顿|Abaddon
亚玻伦|Apollyon
亚该古|Achaicus
安提帕|Antipas
亚腓亚|Apphia
亚拉伯|Arabia
亚基布|Archippus
亚哩达|Aretas
亚提马|Artemas
巴兰|Balaam
巴勒|Balak
巴拉|Barak
彼列|Beliar
波索|Bosor
该隐|Cain
加布|Carpus
革来氏|Chloe
革老底亚|Claudia
革利免|Clement
歌罗西|Colossae
革勒士|Crescens
挞马太|Dalmatia
底马|Demas
低米丢|Demetrius
丢特腓|Diotrephes
以巴弗提|Epaphroditus
以巴弗|Epaphras
友尼基|Eunice
友阿爹|Euodia
友布罗|Eubulus
伯拉大河|Euphrates River
夏娃|Eve
福徒拿都|Fortunatus
迦得|Gad
加拉太|Galatia
基甸|Gideon
歌革|Gog
玛各|Magog
夏甲|Hagar
哈米吉多顿|Harmagedon
黑摩其尼|Hermogenes
希拉波立|Hierapolis
许米乃|Hymenaeus
以萨迦|Issachar
佯庇|Jambres
雅尼|Jannes
耶弗他|Jephthah
耶洗别|Jezebel
约伯|Job
可拉|Korah
老底嘉|Laodicea
利奴|Linus
罗以|Lois
路加|Luke
麦基洗德|Melchizedek
米迦勒|Michael
尼哥波立|Nicopolis
宁法|Nympha
阿尼西母|Onesimus
阿尼色弗|Onesiphorus
拔摩|Patmos
别迦摩|Pergamum
非拉铁非|Philadelphia
腓利门|Philemon
腓理徒|Philetus
腓吉路|Phygelus
布田|Pudens
流便|Reuben
参孙|Samson
撒狄|Sardis
士每拿|Smyrna
循都基|Syntyche
提多|Titus
西纳|Zenas
摩押|Moab
法利赛人|Pharisee
撒都该人|Sadducee
撒玛利亚人|Samaritan
耶路撒冷|Jerusalem
加利利|Galilee
犹太|Judea
拿撒勒|Nazareth
伯利恒|Bethlehem
迦百农|Capernaum
伯大尼|Bethany
伯法其|Bethphage
伯赛大|Bethsaida
耶利哥|Jericho
撒玛利亚|Samaria
约旦河|Jordan River
推罗|Tyre
西顿|Sidon
低加波利|Decapolis
革尼撒勒|Gennesaret
客西马尼|Gethsemane
各各他|Golgotha
橄榄山|Mount of Olives
锡安|Zion
所多玛|Sodom
蛾摩拉|Gomorrah
尼尼微|Nineveh
巴比伦|Babylon
埃及|Egypt
拿因|Nain
以马忤斯|Emmaus
迦拿|Cana
叙加|Sychar
哀嫩|Aenon
撒冷|Salim/Salem
毕士大|Bethesda
西罗亚|Siloam
提比哩亚|Tiberias
汲沦|Kidron
以法莲|Ephraim
亚利马太|Arimathea
古利奈|Cyrene
大马努他|Dalmanutha
大玛努他|Dalmanutha
马加丹|Magadan
以土买|Idumea
拉玛|Ramah
撒勒法|Zarephath
亚比利尼|Abilene
以土利亚|Ituraea
特拉可尼|Trachonitis
西布伦|Zebulun
拿弗他利|Naphtali
迦南|Canaan
以色列|Israel
叙利亚|Syria
大马士革|Damascus
安提阿|Antioch
该撒利亚|Caesarea
约帕|Joppa
吕大|Lydda
沙仑|Sharon
迦萨|Gaza
亚锁都|Azotus
大数|Tarsus
基利家|Cilicia
塞浦路斯|Cyprus
撒拉米|Salamis
帕弗|Paphos
别加|Perga
旁非利亚|Pamphylia
彼西底|Pisidia
以哥念|Iconium
路司得|Lystra
特庇|Derbe
吕高尼|Lycaonia
亚大利|Attalia
腓尼基|Phoenicia
弗吕家|Phrygia
每西亚|Mysia
庇推尼|Bithynia
特罗亚|Troas
马其顿|Macedonia
撒摩特喇|Samothrace
尼亚波利|Neapolis
腓立比|Philippi
推雅推喇|Thyatira
暗妃波里|Amphipolis
亚波罗尼亚|Apollonia
帖撒罗尼迦|Thessalonica
庇哩亚|Berea
雅典|Athens
亚略巴古|Areopagus
哥林多|Corinth
坚革哩|Cenchreae
以弗所|Ephesus
亚该亚|Achaia
亚西亚|Asia
希腊|Greece
亚朔|Assos
米推利尼|Mitylene
基阿|Chios
撒摩|Samos
米利都|Miletus
哥士|Cos
罗底|Rhodes
帕大喇|Patara
多利买|Ptolemais
安提帕底|Antipatris
亚大米田|Adramyttium
吕家|Lycia
每拉|Myra
革尼土|Cnidus
克里特|Crete
撒摩尼|Salmone
拉西亚|Lasea
非尼基|Phoenix
高大|Cauda
赛耳底|Syrtis
亚底亚海|Adriatic Sea
马耳他|Malta
叙拉古|Syracuse
利基翁|Rhegium
部丢利|Puteoli
亚比乌|Appius
罗马|Rome
意大利|Italy
西班牙|Spain
以利哩古|Illyricum
米所波大米|Mesopotamia
哈兰|Haran
米甸|Midian
西奈山|Mount Sinai
示剑|Shechem
亚历山大|Alexandria
加帕多家|Cappadocia
本都|Pontus
吕彼亚|Libya
利比亚|Libya
西流基|Seleucia
亚革大马|Hakeldamach
`;

// 古兰经:英文写阿拉伯文读音,第三栏是「对应圣经的谁」
const QURAN = `
穆萨|Musa|圣经的摩西 Moses
易卜拉欣|Ibrahim|圣经的亚伯拉罕 Abraham
法老|Fir‘awn|圣经的法老 Pharaoh
阿丹!|Adam|圣经的亚当 Adam
努哈!|Nuh|圣经的挪亚 Noah
伊斯玛仪|Isma‘il|圣经的以实玛利 Ishmael
伊斯哈格|Ishaq|圣经的以撒 Isaac
叶尔孤白|Ya‘qub|圣经的雅各 Jacob
优素福|Yusuf|圣经的约瑟 Joseph
哈伦!|Harun|圣经的亚伦 Aaron
达五德|Dawud|圣经的大卫 David
素莱曼|Sulayman|圣经的所罗门 Solomon
安优卜|Ayyub|圣经的约伯 Job
优努斯|Yunus|圣经的约拿 Jonah
宰凯里雅|Zakariyya|圣经的撒迦利亚 Zechariah
叶哈雅|Yahya|圣经的施洗约翰 John
麦尔彦|Maryam|圣经的马利亚 Mary
尔撒!|‘Isa|圣经的耶稣 Jesus
鲁特!|Lut|圣经的罗得 Lot
吉卜利勒|Jibril|圣经的加百列 Gabriel
米卡勒|Mikal|圣经的米迦勒 Michael
易勒雅斯|Ilyas|圣经的以利亚 Elijah
艾勒叶赛尔|al-Yasa‘|圣经的以利沙 Elisha
艾勒叶赛|al-Yasa‘|圣经的以利沙 Elisha
塔鲁特|Talut|圣经的扫罗 Saul
查鲁特|Jalut|圣经的歌利亚 Goliath
戈伦!|Qarun|圣经的可拉 Korah
麦德彦|Madyan|圣经的米甸 Midian
赛伯邑|Saba’|圣经的示巴 Sheba
欧宰尔|‘Uzayr|圣经的以斯拉 Ezra
雅朱者|Ya’juj|圣经的歌革 Gog
马朱者|Ma’juj|圣经的玛各 Magog
易卜劣厮|Iblis
穆罕默德|Muhammad
呼德!|Hud
撒立哈|Salih
舒阿卜|Shu‘ayb
鲁格曼|Luqman
伊德里斯|Idris
易德立斯|Idris
助勒基福勒|Dhul-Kifl
左勒盖尔奈英|Dhul-Qarnayn
哈曼!|Haman
撒米里|as-Samiri
哈鲁特|Harut
马鲁特|Marut
仪姆兰|‘Imran
阿宰尔|Azar
宰德!|Zayd
麦地那|Madinah
麦加!|Makkah
叶斯里卜|Yathrib
白德尔|Badr
伍侯德|Uhud
侯奈因|Hunayn
塔布克|Tabuk
克尔白|Ka‘bah
朱迪山|Mount Judi
阿德!|‘Ad
赛莫德|Thamud
艾布·赖海卜|Abu Lahab
古莱什|Quraysh
伊里云|‘Illiyyun
辛吉尼|Sijjin
太斯尼姆|Tasnim
西奈山|Mount Sinai
图瓦|Tuwa
`;

// 英文版里对应的写法(核对用):古兰经英文版写的是 Moses、Abraham、Pharaoh 这些圣经里的通行名
const QURAN_EN = {
  Musa: 'Moses', Ibrahim: 'Abraham', 'Fir‘awn': 'Pharaoh', Nuh: 'Noah', 'Isma‘il': 'Ishmael', Ishaq: 'Isaac', 'Ya‘qub': 'Jacob', Yusuf: 'Joseph',
  Harun: 'Aaron', Dawud: 'David', Sulayman: 'Solomon', Ayyub: 'Job', Yunus: 'Jonah', Zakariyya: 'Zechariah', Yahya: 'John', Maryam: 'Mary', '‘Isa': 'Jesus',
  Lut: 'Lot', Jibril: 'Gabriel', Mikal: 'Michael', Ilyas: 'Elijah', 'al-Yasa‘': 'Elisha', Talut: 'Saul', Jalut: 'Goliath', Qarun: 'Korah', Madyan: 'Midian',
  'Saba’': 'Sheba', '‘Uzayr': 'Ezra', 'Ya’juj': 'Gog', 'Ma’juj': 'Magog', Madinah: 'Medina', Makkah: 'Mecca', 'Ka‘bah': 'Kaaba', '‘Ad': 'Ad', '‘Illiyyun': 'Illiyyun',
  'Shu‘ayb': 'Shu', '‘Imran': 'Imran', 'as-Samiri': 'Samiri',
};

function parse(src, enCheck = {}) {
  return src
    .trim()
    .split('\n')
    .map((line) => {
      // 中文名后面带「!」:不会撞平常词的两字名,英文版那一节没有对应的词(名字在补的括号里)也照标
      const [zhRaw, en, note] = line.split('|');
      const ens = en.split('/');
      const safe = zhRaw.endsWith('!');
      return { zh: safe ? zhRaw.slice(0, -1) : zhRaw, ens, note, safe, check: ens.map((e) => enCheck[e] ?? e) };
    })
    .sort((a, b) => b.zh.length - a.zh.length);
}

const TABLES = { christianity: parse(BIBLE), islam: parse(QURAN, QURAN_EN) };
const NOT_AFTER = { 犹太: /^(人|教|裔|会堂)/, 罗马: /^(人|书|公民|军|帝国|皇帝|士兵|官)/, 希腊: /^(人|文|话|语)/, 埃及: /^人/, 以色列: /^(人|民)/ };

export const hasNames = (book) => book.tradition in TABLES;

const hasWord = (text, w) => new RegExp(`(^|[^A-Za-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text);

/**
 * 把一节白话切成片段:字符串是普通文字,对象 { zh, en, note? } 是一个认出来的名字。
 * enText 是英文版同一节的译文,用来核对与挑同名的人。
 */
export function splitNames(book, zh, enText = '') {
  const table = TABLES[book.tradition];
  if (!table) return [zh];
  const out = [];
  let plain = '';
  const used = {};
  for (let i = 0; i < zh.length; ) {
    const e = table.find((x) => zh.startsWith(x.zh, i) && !(NOT_AFTER[x.zh]?.test(zh.slice(i + x.zh.length))));
    let en = null;
    if (e) {
      const found = e.ens.filter((_, k) => hasWord(enText, e.check[k].split(' ')[0]));
      if (found.length > 1) {
        // 同一节里同一个中文名对应几个人:按英文版里出现的先后依次配
        const seq = [];
        for (const m of enText.matchAll(/[A-Z‘][A-Za-z‘’-]+/g)) {
          const k = e.ens.findIndex((x, q) => e.check[q].split(' ')[0] === m[0]);
          if (k >= 0) seq.push(e.ens[k]);
        }
        const n = (used[e.zh] = (used[e.zh] ?? -1) + 1);
        en = seq[Math.min(n, seq.length - 1)] ?? found[0];
      } else if (found.length === 1) en = found[0];
      else if (e.ens.length === 1 && (e.zh.length >= 3 || e.safe)) en = e.ens[0];
    }
    if (en) {
      if (plain) out.push(plain);
      plain = '';
      out.push({ zh: e.zh, en, ...(e.note ? { note: e.note } : {}) });
      i += e.zh.length;
    } else {
      plain += zh[i];
      i += 1;
    }
  }
  if (plain) out.push(plain);
  return out;
}

/**
 * 一章的白话 → HTML。seen 记这一章已经出现过的名字;每个名字第一次出现时后面带括号里的英文(.nm-tip),
 * 名字后面本来就跟着一个括号说明时并进那个括号:彼得（Peter，门徒里带头的）,不叠两层括号。
 */
export function namesHtml(book, zh, enText, seen, esc) {
  const parts = splitNames(book, zh, enText);
  let html = '';
  let depth = 0; // 现在是不是在一个圆括号里面
  for (let k = 0; k < parts.length; k++) {
    const p = parts[k];
    if (typeof p === 'string') {
      html += esc(p);
      depth += (p.match(/（/g) ?? []).length - (p.match(/）/g) ?? []).length;
      continue;
    }
    const first = !seen.has(p.en);
    seen.add(p.en);
    const tip = p.note ? `${p.en}，${p.note}` : p.en;
    // 换成英文时,英文和汉字之间留一点空,和标点之间不留(「到了 Salamis，」)
    const han = (c) => c !== undefined && typeof c !== 'string' ? true : /[\u4e00-\u9fff]/.test(c ?? '');
    const prev = parts[k - 1];
    const next = parts[k + 1];
    const gap = `${han(typeof prev === 'string' ? prev.at(-1) : prev) ? ' gl' : ''}${han(typeof next === 'string' ? next[0] : next) ? ' gr' : ''}`;
    const name = `<span class="nm-zh">${esc(p.zh)}</span><span class="nm-en${gap}" lang="en">${esc(p.en)}</span>`;
    if (!first) html += `<span class="nm">${name}</span>`;
    // 名字本来就在一个括号里(你（穆罕默德）):不再套一层括号,英文直接跟在后面
    else if (depth > 0) html += `<span class="nm">${name}<span class="nm-tip"> ${esc(p.en)}</span></span>`;
    else if (typeof next === 'string' && next.startsWith('（')) {
      // 原有的括号只是写了对应的圣经名字(穆萨（摩西）)时,用带英文的说明换掉它,不重复
      // 原有的括号已经写了对应的圣经名字(穆萨（圣经里的摩西）、哈伦（摩西的哥哥亚伦）)时不重复:只在那个名字后面补上英文
      const close = next.indexOf('）');
      const inner = close > 0 ? next.slice(1, close) : '';
      const [, cn, enb] = /^圣经的(\S+) (.+)$/.exec(p.note ?? '') ?? [];
      html += cn && inner.includes(cn)
        ? `<span class="nm">${name}</span>（<span class="nm-tip">${esc(p.en)}，</span>${esc(inner.replace(cn, `${cn} ${enb}`))}${esc(next.slice(close))}`
        : `<span class="nm">${name}</span>（<span class="nm-tip">${esc(tip)}，</span>${esc(next.slice(1))}`;
      depth += (next.match(/（/g) ?? []).length - (next.match(/）/g) ?? []).length;
      k += 1;
    } else html += `<span class="nm">${name}<span class="nm-tip">（${esc(tip)}）</span></span>`;
  }
  return html;
}
