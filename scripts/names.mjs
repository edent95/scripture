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
以利沙|Elisha/Elishah
以赛亚|Isaiah
耶利米|Jeremiah
但以理|Daniel
约拿|Jonah
挪亚|Noah
亚当|Adam
亚伯|Abel
罗得|Lot
撒母耳|Samuel
扫罗|Saul/Shaul
基士|Kish
约书亚|Joshua
何西阿|Hosea/Hoshea
约珥|Joel
以扫|Esau
利百加|Rebecca/Rebekah
撒拉|Sarah
法老|Pharaoh
乃缦|Naaman
巴力|Baal
摩洛|Moloch/Molech
理番|Rephan
哈抹|Hamor
便雅悯|Benjamin
耶西|Jesse
法勒斯|Perez
谢拉|Zerah
他玛|Tamar
希斯仑|Hezron
亚兰|Aram/Arni/Aran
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
亚撒|Asaph/Asa
约沙法|Jehoshaphat
约兰|Joram/Jehoram
乌西亚|Uzziah
约坦|Jotham
亚哈斯|Ahaz
希西家|Hezekiah
玛拿西|Manasseh
亚们|Amos/Amon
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
亚摩斯|Amos/Amoz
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
该南|Cainan/Kenan
亚法撒|Arphaxad/Arpachshad
拉麦|Lamech
玛土撒拉|Methuselah
以诺|Enoch
雅列|Jared
玛勒列|Mahalaleel/Mahalalel
以挪士|Enos/Enosh
塞特|Seth/Sheth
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
西拉|Silas/Silvanus/Serah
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
巴兰|Balaam/Paran
巴勒|Balak
巴拉|Barak/Baalah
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
约伯|Job/Iob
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
拉玛|Ramah/Raamah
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
米所波大米|Mesopotamia/Aram-naharaim/Aram Naharaim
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

// 旧约 · 摩西五经(2026-12-11)
拉班|Laban
拉结|Rachel
利亚|Leah
但|Dan
闪|Shem
含|Ham
示拉|Shelah
以东|Edom
西珥|Seir
亚扪|Ammon
亚玛力|Amalek/Amalekites
亚伯兰|Abram
撒莱|Sarai
以实玛利|Ishmael
以实玛利人|Ishmaelites
基拉耳|Gerar
别是巴|Beersheba
幔利|Mamre
以弗仑|Ephron
麦比拉|Machpelah
琐珥|Zoar
歌珊|Goshen
非利士|Philistia/Philistines
非利士人|Philistines/Philistine
何烈|Horeb
亚嫩|Arnon
希实本|Heshbon
希伯仑|Hebron
希伯伦|Hebron
伯特利|Bethel
底拿|Dinah
辟拉|Bilhah
悉帕|Zilpah
彼土利|Bethuel
西奈|Sinai
比逊|Pishon
基训|Gihon
底格里斯河|Tigris
幼发拉底河|Euphrates
尼罗河|Nile
红海|Sea of Reeds/Red Sea
芦苇海|Sea of Reeds
盐海|Salt Sea
伊甸|Eden
哈腓拉|Havilah
古实|Cush/Cushite
古实人|Cushites
挪得|Nod
以拿|Irad
米户雅利|Mehujael
玛土撒利|Methushael
亚大|Adah
洗拉|Zillah
雅八|Jabal
犹八|Jubal
土八该隐|Tubal-cain
拿玛|Naamah
拿非林人|Nephilim
亚拉腊|Ararat
歌篾|Gomer
玛代|Madai
雅完|Javan
土巴|Tubal
米设|Meshech
提拉|Tiras
亚实基拿|Ashkenaz
利法|Riphath
陀迦玛|Togarmah
基提|Kittim
基提人|Kittim
多单人|Dodanim
西巴|Seba/Zebah
撒弗他|Sabtah
撒弗提迦|Sabteca
示巴|Sheba/Shibah
底但|Dedan
宁录|Nimrod
巴别|Babel
以力|Erech
亚甲|Accad/Agag
甲尼|Calneh
示拿|Shinar
亚述|Assyria/Asshur
迦拉|Calah
利河伯城|Rehoboth-ir
利鲜|Resen
路低人|Ludim
亚拿米人|Anamim
利哈比人|Lehabim
拿弗土希人|Naphtuhim
帕斯鲁细人|Pathrusim
迦斯路希人|Casluhim
迦斐托人|Caphtorim
迦斐托|Caphtor
革迦撒人|Girgashites
亚基人|Arkites
西尼人|Sinites
亚瓦底人|Arvadites
洗玛利人|Zemarites
哈马人|Hamathites
拉沙|Lasha
以拦|Elam
路德|Lud
乌斯|Uz
户勒|Hul
基帖|Gether
玛施|Mash
约坍|Joktan
亚摩答|Almodad
沙列|Sheleph
哈萨玛非|Hazarmaveth
耶拉|Jerah
哈多兰|Hadoram
乌萨|Uzal
德拉|Diklah
俄巴路|Obal
亚比玛利|Abimael
阿斐|Ophir
约巴|Jobab
米沙|Mesha
西发|Sephar
吾珥|Ur
迦勒底人|Chaldeans
亦迦|Iscah
摩利|Moreh
暗拉非|Amraphel
亚略|Arioch
以拉撒|Ellasar
基大老玛|Chedorlaomer
提达|Tidal
戈印|Goiim
比拉|Bera/Bela
比沙|Birsha
示纳|Shinab
善以别|Shemeber
西订|Siddim
亚特律加宁|Ashteroth-karnaim
苏西人|Zuzim
利乏音人|Rephaim
以米人|Emim
沙微基列亭|Shaveh-kiriathaim
伊勒巴兰|El-paran
安密巴|En-mishpat
何巴|Hobab
亚乃|Aner
沙微|Shaveh
基尼人|Kenites/Kenite
基尼洗人|Kenizzites/Kenizzite
甲摩尼人|Kadmonites
何利人|Horites/Horite
庇耳拉海莱|Beer-lahai-roi
巴列|Bered
便亚米|Ben-ammi
非各|Phicol
摩利亚|Moriah
布斯|Buz
基母利|Kemuel
基薛|Chesed
哈琐|Hazo
必达|Pildash
益拉|Jidlaph
流玛|Reumah
提八|Tebah
迦含|Gaham
玛迦|Maacah
基列亚巴|Kiriath-arba
基土拉|Keturah
心兰|Zimran
约珊|Jokshan
伊施巴|Ishbak
书亚|Shuah/Shua
亚书利人|Asshurim
利乌米人|Leummim
以法|Ephah
以弗|Epher/Ephod
哈诺|Hanoch
亚比大|Abida/Abda
以勒大|Eldaah
尼拜约|Nebaioth
基达|Kedar
亚德别|Adbeel
米比衫|Mibsam
米施玛|Mishma
度玛|Dumah
玛撒|Massa/Massah
哈大|Hadad
提玛|Tema
伊突|Jetur
拿非施|Naphish
基底玛|Kedemah
埃色|Esek
西提拿|Sitnah
利河伯|Rehoboth
亚户撒|Ahuzzath
犹滴|Judith
比利|Beeri
玛哈拉|Mahalath
巴实抹|Basemath
路斯|Luz
迦累得|Galeed
米斯巴|Mizpah
玛哈念|Mahanaim
毗努伊勒|Peniel/Penuel
伊勒伯特利|El-bethel
底波拉|Deborah
亚伦巴古|Allon-bacuth
便俄尼|Ben-oni
以法他|Ephrath
以得台|Migdal-eder
希未人|Hivites/Hivite
亚杜兰|Adullam
希拉|Hirah
基悉|Chezib
亭纳|Timna
亭拿|Timnah
耶乌施|Jeush
雅兰|Jalam
提幔|Teman
阿抹|Omar
洗玻|Zepho
迦坦|Gatam
基纳斯|Kenaz
拿哈|Nahath
沙玛|Shammah
米撒|Mizzah
罗坍|Lotan
朔巴|Shobal
祭便|Zibeon
亚拿|Anah
底顺|Dishon
以察|Ezer
底珊|Dishan
何利|Hori
希幔|Hemam
亚勒文|Alvan
玛拿辖|Manahath
以巴录|Ebal
以巴路|Ebal
示玻|Shepho
阿南|Onam
亚雅|Aiah
辟罕|Bilhan
撒番|Zaavan
亚干|Akan/Achan
亭哈巴|Dinhabah
波斯拉|Bozrah
提幔人|Temanites
比达|Bedad
亚未得|Avith
玛士利加|Masrekah
桑拉|Samlah
亚革波|Achbor
巴勒哈南|Baal-hanan
巴乌|Pau
玛特列|Matred
米萨合|Me-zahab
亚勒瓦|Alvah
耶帖|Jetheth
以拉|Elah/Elath
比嫩|Pinon
米比萨|Mibzar
玛基叠|Magdiel
以兰|Iram/Eran
阿何利巴玛|Oholibamah
以利法|Eliphaz
流珥|Reuel
波提乏|Potiphar
多坍|Dothan
细罗|Shiloh
亚伯麦西|Abel-mizraim
比东|Pithom
兰塞|Raamses/Rameses
施弗拉|Shiphrah
普阿|Puah
西坡拉|Zipporah
革舜|Gershom
革顺|Gershon
波提非拉|Potiphera
亚西纳|Asenath
法路|Pallu
希斯伦|Hezron
迦米|Carmi
耶母利|Jemuel
雅悯|Jamin
阿辖|Ohad
雅斤|Jachin
琐辖|Zohar
哈母勒|Hamul
陀拉|Tola
普瓦|Puvah
伸仑|Shimron
西烈|Sered
以伦|Elon
雅利|Jahleel
洗非芸|Ziphion
哈基|Haggi
书尼|Shuni
以斯本|Ezbon
以利|Eri/Eli
亚罗底|Arodi
亚列利|Areli
音拿|Imnah
亦施瓦|Ishvah
亦施韦|Ishvi
比利亚|Beriah
希别|Heber
玛结|Malchiel
比结|Becher
亚实别|Ashbel
基拉|Gera
乃幔|Naaman
以希|Ehi
罗实|Rosh
母平|Muppim
户平|Huppim
亚勒|Ard
户伸|Hushim
雅薛|Jahzeel
沽尼|Guni
耶色|Jezer
示冷|Shillem
立尼|Libni
示每|Shimei
抹利|Mahli
母示|Mushi
米拉利|Merari
哥辖|Kohath
暗兰|Amram
约基别|Jochebed
以斯哈|Izhar
乌薛|Uzziel
米沙利|Mishael
以利撒反|Elzaphan/Elizaphan
以利撒番|Elizaphan
西提利|Sithri
以利沙巴|Elisheba
拿答|Nadab
亚比户|Abihu
尼斐|Nepheg
细基利|Zichri
亚惜|Assir
以利加拿|Elkanah
亚比亚撒|Abiasaph
普铁|Putiel
非尼哈|Phinehas
利非订|Rephidim
玛拉|Marah/Mahlah
以琳|Elim
汛|Sin
以倘|Etham
密夺|Migdol
比哈希录|Pi-hahiroth/Hahiroth
巴力洗分|Baal-zephon
米利巴|Meribah
亚笔|Abib/Aviv
乌利|Uri
户珥|Hur
比撒列|Bezalel
亚何利亚伯|Oholiab
亚希撒抹|Ahisamach
亚舍拉|Asherah/Asherim
土明|Thummim
乌陵|Urim
阿撒泻勒|Azazel
示罗密|Shelomith
底伯利|Dibri
拉伊勒|Lael
以利雅萨|Eliasaph
苏列|Zuriel
亚比亥|Abihail
他备拉|Taberah
伊利达|Eldad
米达|Medad
撒刻|Zaccur
沙母亚|Shammua
沙法|Shaphat
约色|Joseph
以迦|Igal
拉孚|Raphu
帕提|Palti
梭底|Sodi
迦叠|Gaddiel
稣西|Susi
迦底|Gaddi
基玛利|Gemalli
亚米利|Ammiel
西帖|Sethur
拿比|Nahbi
缚西|Vophsi
玛基|Machi
臼利|Geuel
利合|Rehob
亚希幔|Ahiman
示筛|Sheshai
挞买|Talmai
锁安|Zoan
亚衲|Anak/Anakim
亚衲人|Anakim
何珥玛|Hormah
比勒|Peleth
大坍|Dathan
亚比兰|Abiram
以利押|Eliab
亚拉得|Arad
亚他林|Atharim
以耶亚巴琳|Iye-abarim
撒烈|Zered
苏法|Suphah
哇哈伯|Waheb
比珥|Beor/Beer
玛他拿|Mattanah
拿哈列|Nahaliel
巴末|Bamoth
毗斯迦|Pisgah
雅杂|Jahaz
西宏|Sihon
噩|Og
巴珊|Bashan
基抹|Chemosh
底本|Dibon
挪法|Nophah
米底巴|Medeba
毗夺|Pethor
基列胡琐|Kiriath-huzoth
琐腓|Zophim
基尼|Kain
什亭|Shittim
毗珥|Peor
巴力毗珥|Baal-peor
伯毗珥|Beth-peor
心利|Zimri
撒路|Salu
哥斯比|Cozbi
苏珥|Zur
以未|Evi
利金|Rekem
利巴|Reba
阿斯尼|Ozni
亚律|Arod
书反|Shephupham
户反|Hupham
书含|Shuham
书提拉|Shuthelah
他罕|Tahan
亚希兰|Ahiram
玛吉|Machir
基列|Gilead
伊以谢|Iezer
希勒|Helek
亚斯烈|Asriel
示米大|Shemida
希弗|Hepher
挪阿|Noah
密迦|Milcah
曷拉|Hoglah
得撒|Tirzah
西罗非哈|Zelophehad
亚大录|Ataroth
雅谢|Jazer
宁拉|Nimrah
以利亚利|Elealeh
示班|Sebam
尼波|Nebo
比稳|Beon
耶孚尼|Jephunneh
迦勒|Caleb/Gaal
亚罗珥|Aroer
亚他录朔反|Atroth-shophan
约比哈|Jogbehah
伯宁拉|Beth-nimrah
伯哈兰|Beth-haran
基列亭|Kiriathaim
巴力免|Baal-meon
西比玛|Sibmah
睚珥|Jair
哈倭特睚珥|Havvoth-jair
挪巴|Nobah
基纳|Kenath
脱加|Dophkah
亚录|Alush
哈洗录|Hazeroth
利提玛|Rithmah
临门帕烈|Rimmon-perez
立拿|Libnah
勒撒|Rissah
基希拉他|Kehelathah
沙斐山|Mount Shepher
哈拉大|Haradah
玛吉希录|Makheloth
他哈|Tahath
密加|Mithkah
哈摩拿|Hashmonah
摩西录|Moseroth
比尼亚干|Bene-jaakan
曷哈及甲|Hor-haggidgad
约巴他|Jotbathah
阿博拿|Abronah
以旬迦别|Ezion-geber
加低斯|Kadesh
何珥山|Mount Hor
撒摩拿|Zalmonah
普嫩|Punon
阿伯|Oboth
以耶|Iyim
底本迦得|Dibon-gad
亚门低比拉太音|Almon-diblathaim
亚巴琳山|Mount Abarim
伯耶施末|Beth-jeshimoth
亚伯什亭|Abel-shittim
亚克拉滨|Akrabbim
寻|Zin
加低斯巴尼亚|Kadesh-barnea
哈萨亚达|Hazar-addar
押们|Azmon
西达达|Zedad
西斐仑|Ziphron
哈萨以难|Hazar-enan
示番|Shepham
利比拉|Riblah
亚延|Ain
基尼烈|Chinnereth/Chinneroth
哈马口|Lebo-hamath
示母利|Shemuel
亚米忽|Ammihud
基斯伦|Chislon
以利达|Elidad
约利|Jogli
布基|Bukki
汉聂|Hanniel
拾弗|Shiphtan
帕纳|Parnach
阿散|Azzan
帕铁|Paltiel
亚希忽|Ahihud
示罗米|Shelomi
比大黑|Pedahel
疏弗|Suph
陀弗|Tophel
底撒哈|Di-zahab
亚斯他录|Ashtaroth/Ashtoreth
基底莫|Kedemoth
亚珥|Ar
亚珥歌伯|Argob
黑门|Hermon
西云|Sion
示尼珥|Senir
西连|Sirion
撒迦|Salecah
拉巴|Rabbah
基述人|Geshurites
玛迦人|Maacathites
比悉|Bezer
拉末|Ramoth
哥兰|Golan
吉甲|Gilgal
基利心|Gerizim
耶书仑|Jeshurun
比罗|Beeroth
摩西拉|Moserah
谷歌大|Gudgodah
利巴嫩|Lebanon
亚摩利人|Amorites/Amorite
迦南人|Canaanites/Canaanite
赫人|Hittites/Hittite/Heth
比利洗人|Perizzites
耶布斯人|Jebusites/Jebusite
米甸人|Midianites/Midianite/Midian
亚玛力人|Amalekites/Amalekite/Amalek
摩押人|Moabites/Moabite/Moab
亚扪人|Ammonites/Ammonite/Ammon
以东人|Edomites/Edomite/Edom
亚兰人|Arameans/Aramean
利未人|Levites/Levite
哥辖人|Kohathites
革顺人|Gershonites
米拉利人|Merarites
流便人|Reubenites
迦得人|Gadites
玛拿西人|Manassites
西缅人|Simeonites
西布伦人|Zebulunites
书含人|Shuhamites
希伯来人|Hebrews/Hebrew
亚比米勒|Abimelech
嫩|Nun
以他玛|Ithamar
米利暗|Miriam
叶忒罗|Jethro
雅弗|Japheth
俄南|Onan
以实各|Eshcol
疏割|Succoth
巴旦亚兰|Paddan-aram
巴旦|Paddan
示丢珥|Shedeur
以利蓿|Elizur
苏利沙代|Zurishaddai
示路蔑|Shelumiel
苏押|Zuar
拿坦业|Nethanel
希伦|Helon
以利沙玛|Elishama
比大蓿|Pedahzur
基多尼|Gideoni
亚比但|Abidan
亚米沙代|Ammishaddai
亚希以谢|Ahiezer
俄兰|Ochran
帕结|Pagiel
丢珥|Deuel
以南|Enan
亚希拉|Ahira
基博罗哈他瓦|Kibroth-hattaavah
西拨|Zippor
押玛|Admah
洗扁|Zeboiim
书珥|Shur
雅博|Jabbok
以得来|Edrei
户珊|Husham
伊拿印|Enaim
亚达|Atad
他施|Tarshish
哈洗逊他玛|Hazazon-tamar
何把|Hobah
米但|Medan
利都是人|Letushim
伊迦尔撒哈杜他|Jegar-sahadutha
伊利伊罗伊以色列|El-Elohe-Israel
欣但|Hemdan
伊是班|Eshban
益兰|Ithran
基兰|Cheran
米希他别|Mehetabel
哈达|Hadad/Hadar
撒发那忒巴内亚|Zaphenath-paneah
尼母利|Nemuel
洗分|Zephon
雅述|Jashub
散送冥|Zamzummim
亚卫人|Avvim
麦西|Egypt/Mizraim
南地|Negev/Negeb
亚拉巴|Arabah
西顿人|Sidonians/Sidonian
迦勒底|Chaldeans
哈麦|Ham
// 旧约 · 历史书(2026-12-12)
约押|Joab
约旦|Jordan
约拿单|Jonathan
押沙龙|Absalom
耶罗波安|Jeroboam
亚哈|Ahab
押尼珥|Abner
耶户|Jehu
亚摩利|Amorites/Amorite
基比亚|Gibeah
艾城|Ai
耶斯列|Jezreel
示罗|Shiloh
约阿施|Joash/Jehoash
耶何耶大|Jehoiada
基遍|Gibeon
迦特|Gath
亚多尼雅|Adonijah
便哈达|Ben-hadad
尼八|Nebat
巴沙|Baasha
拿俄米|Naomi
亚吉|Achish
暗嫩|Amnon
亚哈谢|Ahaziah
米迦|Micah
亚比筛|Abishai
比拿雅|Benaiah
拿八|Nabal
洗鲁雅|Zeruiah
希兰|Hiram
哈薛|Hazael
拿伯|Naboth
伯示麦|Beth-shemesh
西西拉|Sisera
亚希雅|Ahijah
米甲|Michal
以革伦|Ekron
亚希多弗|Ahithophel
拉吉|Lachish
玛挪亚|Manoah
亚比该|Abigail
约哈斯|Jehoahaz/Joahaz
亚玛谢|Amaziah
夏琐|Hazor
迦密|Carmel
基伊拉|Keilah
伊施波设|Ish-bosheth
米非波设|Mephibosheth
洗巴|Ziba
伊矶伦|Eglon
耶路巴力|Jerubbaal
亚希玛斯|Ahimaaz
尼珥|Ner
亚希米勒|Ahimelech
户筛|Hushai
基哈西|Gehazi
底璧|Debir
但人|Danites
基列雅比|Jabesh-gilead
哈拿|Hannah
亚撒黑|Asahel
亚玛撒|Amasa
暗利|Omri
米该雅|Micaiah
基色|Gezer
亚实突|Ashdod
基低斯|Kedesh
临门|Rimmon
雅比|Jabesh
哈大底谢|Hadadezer
拔示巴|Bathsheba
亚撒利雅|Azariah
希勒家|Hilkiah
基列耶琳|Kiriath-jearim
伯和仑|Beth-horon
米吉多|Megiddo
迦巴|Geba
哈马|Hamath
比加|Pekah
利乏音|Rephaim
亚弗|Aphek
洗革拉|Ziklag
琐拉|Zorah
以笏|Ehud
撒慕拿|Zalmunna
琐巴|Zobah
巴西莱|Barzillai
比基利|Bichri
书念|Shunem/Shunammite
米拿现|Menahem
何细亚|Hoshea
拉伯沙基|Rab-shakeh
基述|Geshur
以实陶|Eshtaol
俄弗拉|Ophrah
基列人|Gileadites/Gileadite
亚比拿达|Abinadab
密抹|Michmash
基利提人|Cherethites
比利提人|Pelethites
以太|Ittai
亚劳拿|Araunah
西底家|Zedekiah
亚他利雅|Athaliah
沙番|Shaphan
约雅敬|Jehoiakim
约雅斤|Jehoiachin
耶末|Jarmuth
亚雅仑|Aijalon
耶宾|Jabin
他纳|Taanach
西弗|Ziph
他泊|Tabor
雅亿|Jael
大利拉|Delilah
大衮|Dagon
拉亿|Laish
以利米勒|Elimelech
拿辖|Nahash
亚希突|Ahitub
亚希暖|Ahinoam
多益|Doeg
基利波|Gilboa
利甲|Rechab
迦特人|Gittite/Gittites
汲沦溪|Kidron
提斯比人|Tishbite
俄巴底|Obadiah
尼布甲尼撒|Nebuchadnezzar
多珥|Dor
亚实基伦|Ashkelon
基比顿|Gibbethon
西布勒|Zebul
何弗尼|Hophni
歌利亚|Goliath
拿约|Naioth
迦密人|Carmelite
巴户琳|Bahurim
巴拿|Baanah
米罗|Millo
古示人|Cushite
基遍人|Gibeonites
亚比煞|Abishag
沙龙|Shallum
伯亚文|Beth-aven
亚西加|Azekah
他普亚|Tappuah
隐罗结|En-rogel
亚衲族人|Anakim
基列西弗|Kiriath-sepher
押撒|Achsah
俄陀聂|Othniel
梭哥|Socoh
玛云|Maon
基顺河|Kishon
希百|Heber
陀伯|Tob
玛伦|Mahlon
挪伯|Nob
哈及|Haggith
利斯巴|Rizpah
乌撒|Uzzah
哈嫩|Hanun
约拿达|Jonadab/Jehonadab
亚比央|Abijam
宁示|Nimshi
巴力西卜|Baal-zebub
撒迦利雅|Zechariah
乌西雅|Uzziah
利汛|Rezin
西法瓦音|Sepharvaim
西拿基立|Sennacherib
舍伯那|Shebna
尼哥|Neco
基大利|Gedaliah
撒拉但|Zarethan
撒底|Zabdi
亚割谷|Achor
比录|Beeroth
雅非亚|Japhia
押煞|Achshaph
巴力迦得|Baal-gad
约念|Jokneam
伯曷拉|Beth-hoglah
伯亚拉巴|Beth-arabah
欣嫩子谷|Hinnom
亚因|Ain
隐干宁|En-gannim
亚革悉|Achzib
沙密|Shamir
雅提珥|Jattir
加拿|Kanah
亚比以谢|Abiezer
以伯莲|Ibleam
迦特临门|Gath-rimmon
押顿|Abdon
迦实|Gaash
比色|Bezek
亚多尼比色|Adoni-bezek
夏罗设|Harosheth
亚伯米何拉|Abel-meholah
益帖|Jether
以法莲人|Ephraimite/Ephraimites
比拉顿人|Pirathonite
利希|Lehi
基连|Chilion
毗尼拿|Peninnah
以便以谢|Ebenezer
米拉|Merab
哈基拉|Hachilah
比梭溪|Besor
伯珊|Beth-shan
比录人|Beerothite
俄别以东|Obed-edom
西莱雅|Seraiah
罗底巴|Lo-debar
提哥亚|Tekoa
金罕|Chimham
尼陀法人|Netophathite
俄斐|Ophir
米勒公|Milcom
示罗人|Shilonite
比加辖|Pekahiah
提革拉毗列色|Tiglath-pileser
约亚|Joah
亚希甘|Ahikam
尼布撒拉旦|Nebuzaradan
黎巴嫩|Lebanon
亚比拉|Abel
伯善|Beth-shean
亚比以谢族|Abiezrites
以别|Ebed
利玛利|Remaliah
玛基大|Makkedah
亚比挪庵|Abinoam
拉法|Raphah
基列的拉末|Ramoth-gilead
亚希律|Ahilud
亚希亚|Ahijah
亚希幔|Ahiman
示筛|Sheshai
挞买|Talmai
以利亚大|Eliada
以利雅大|Eliada
以利法列|Eliphelet
以利书亚|Elishua
亚撒雅|Asaiah
迦巴勒|Gebal
以拉他|Elath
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
    .filter((line) => line.trim() && !line.startsWith('//'))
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
const NOT_AFTER = { 犹太: /^(人|教|裔|会堂)/, 罗马: /^(人|书|公民|军|帝国|皇帝|士兵|官)/, 希腊: /^(人|文|话|语)/, 埃及: /^人/, 以色列: /^(人|民)/,
  // 一个字的名字:只在后面跟着名字常见的接续时才认(「但是」「闪电」「寻找」「噩梦」不是名字)
  但: /^(?!支派|人|的|、|，|。|；|和|）|（|子孙|营|这一族|要|作|到别是巴)/, 闪: /^(?!、|的|生|也|和|，|。|：|；|活|死|）|是|给|在|所)/, 含: /^(?!、|的|和|，|。|：|；|生|看|也)/,
  嫩: /^(?!的儿子|的子孙)/, 希勒家: /^族/, 以利: /^[加何户书沙亚押雅法米拿乃勒伯俄珥]/, 寻: /^(?!的旷野|，|。|、|；|）)/, 噩: /^(梦|耗)/, 汛: /^(?!的旷野)/ };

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
