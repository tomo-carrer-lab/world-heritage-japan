// 既存の訪問スポットIDと対応。治定や参考地と、考古学上の推定を分けて記載。
const kofunProfiles = {
  "1757-29-10": {
    name: "蘇我馬子", reading: "そがのうまこ", status: "有力説",
    bio: "推古天皇のもとで聖徳太子とともに政治を担った大臣です。仏教を広めるため、日本で最初の本格的な寺院とされる飛鳥寺を建てました。",
    basis: "『日本書紀』には、馬子を「桃原墓」に葬ったとあります。この古墳がその墓だとする説が有力です。",
    aliases: "いしぶたい 石舞台 桃原墓",
    sources: [
      ["明日香村観光サイト", "https://asukamura.com/sightseeing/ishibutai-kofun/"],
      ["奈良県観光公式サイト「蘇我馬子」", "https://yamatoji.nara-kankou.or.jp/artifact/0000000063"]
    ]
  },
  "1757-29-11": {
    name: "蘇我蝦夷・蘇我入鹿", reading: "そがのえみし・そがのいるか", status: "諸説あり",
    bio: "蘇我馬子の子・蝦夷は父を継いで大臣となり、息子の入鹿とともに朝廷で権力を握りました。645年、中大兄皇子らが入鹿を討った「乙巳の変」で親子は政権を失いました。",
    basis: "石室には家形の石棺が二つ並び、近くの甘樫丘には蘇我氏の邸宅がありました。親子のほかに、入鹿を討つ側に立ち、のちに右大臣になった蘇我倉山田石川麻呂も候補です。",
    aliases: "しょうぶいけ 蘇我倉山田石川麻呂 蘇我石川麻呂 そがのくらやまだのいしかわまろ",
    sources: [
      ["奈良県「菖蒲池古墳」", "https://www.pref.nara.lg.jp/ikasu-nara/bunkashigen/main00501.html"],
      ["奈良県観光公式サイト「蘇我蝦夷」", "https://yamatoji.nara-kankou.or.jp/artifact/0000000064"],
      ["桜井市「山田寺跡の概要」PDF", "https://www.city.sakurai.lg.jp/material/files/group/54/yamadadera_hokatuyou2201.pdf#page=53"]
    ]
  },
  "1757-29-12": {
    name: "斉明天皇・間人皇女", reading: "さいめいてんのう・はしひとのひめみこ", status: "有力説",
    bio: "斉明天皇は皇極天皇として一度即位し、退位後、再び皇位に就きました。娘の間人皇女は中大兄皇子（のちの天智天皇）の妹で、孝徳天皇の皇后になりました。",
    basis: "一つの巨石をくり抜いて、二人を葬る部屋を左右に設けています。隣の越塚御門古墳との位置関係も、『日本書紀』が伝える母娘の墓の配置とよく合います。",
    aliases: "けんごしづか 皇極天皇 こうぎょくてんのう はしひとのひめみこ",
    sources: [
      ["明日香村「牽牛子塚古墳」", "https://www.asukamura.jp/gyosei_bunkazai_shitei_2.html"],
      ["橿原市「牽牛子塚古墳」", "https://www.city.kashihara.nara.jp/soshiki/1020/gyomu/1/3/3962.html"],
      ["万葉百科「斉明天皇」", "https://manyo-hyakka.pref.nara.jp/db/dicDetail?cls=d_utabito&dataId=316"],
      ["コトバンク「間人皇女」", "https://kotobank.jp/word/%E9%96%93%E4%BA%BA%E7%9A%87%E5%A5%B3-1100808"]
    ]
  },
  "1757-29-16": {
    name: "天武天皇・持統天皇", reading: "てんむてんのう・じとうてんのう", status: "記録に残る合葬",
    bio: "672年の壬申の乱に勝った天武天皇は、新しい都の建設に着手しました。妻の持統天皇は夫の死後に即位し、事業を引き継いで694年に都を藤原京へ移しました。",
    basis: "688年に天武天皇を葬り、703年に火葬した持統天皇の遺骨を同じ墓に納めました。鎌倉時代に盗掘を調べた記録も残り、二人の墓とほぼ確実に分かる古墳です。",
    aliases: "てんむじとうてんのうりょう 野口王墓古墳 大海人皇子 おおあまのみこ",
    sources: [
      ["奈良県「天武・持統天皇陵」", "https://www.pref.nara.lg.jp/ikasu-nara/bunkashigen/main10648.html"],
      ["橿原市「天武・持統の都づくり」", "https://www.city.kashihara.nara.jp/kanko_bunka_sports/rekishi_bunkazai/6/5/1/4/1/11182.html"]
    ]
  },
  "1757-29-17": {
    name: "文武天皇", reading: "もんむてんのう", status: "有力説",
    bio: "天武天皇と持統天皇の孫で、祖母の持統天皇から皇位を譲り受けました。701年、文武天皇のもとで、刑罰や役所の仕組みを定める「大宝律令」が完成しました。",
    basis: "当時の天皇の墓に特徴的な八角形の墳丘に、骨壺を納める小さな石室があります。これが文武天皇の墓とみる根拠です。宮内庁は別の塚穴古墳を文武天皇陵と定めています。",
    aliases: "なかおやま なかおやまこふん 軽皇子 かるのみこ",
    sources: [
      ["関西大学「中尾山古墳の発掘調査」", "https://www.ku-orcas.kansai-u.ac.jp/report/article/20210421_846/"],
      ["明日香村「檜隈安古陵」", "https://www.asukamura.jp/gyosei_bunkazai_joho_sonota_1.html"],
      ["万葉百科「大宝律令」", "https://manyo-hyakka.pref.nara.jp/db/detailLink?cls=db_yougo3&pkey=20"]
    ]
  },
  "1757-29-18": {
    name: "高市皇子、阿倍御主人など", reading: "たけちのみこ／あべのみうし", status: "諸説あり",
    bio: "天武天皇の子・高市皇子は、壬申の乱で父の軍を率い、のちに太政大臣になりました。もう一人の候補、阿倍御主人は文武天皇のもとで右大臣を務めました。",
    basis: "出土した人骨から、ここに葬られたのは熟年の男性一人とみられます。四神や天文図を描いた石室と、黒い漆を塗った棺が残りましたが、個人名は分かりません。",
    aliases: "きとら たけちのおうじ",
    sources: [
      ["明日香村「キトラ古墳」", "https://www.asukamura.jp/gyosei_bunkazai_shitei_48.html"],
      ["奈良県立橿原考古学研究所の解説 PDF", "https://www.kashikoken.jp/under_construction/wp-content/uploads/2017/07/kashitsu-vol3_web.pdf#page=12"],
      ["万葉百科「高市皇子」", "https://manyo-hyakka.pref.nara.jp/db/dicDetail?cls=d_utabito&dataId=422"],
      ["コトバンク「阿倍御主人」", "https://kotobank.jp/word/%E9%98%BF%E5%80%8D%E5%BE%A1%E4%B8%BB%E4%BA%BA-1050567"]
    ]
  },
  "1757-29-19": {
    name: "忍壁皇子など", reading: "おさかべのみこ", status: "諸説あり",
    bio: "候補の一人、忍壁皇子は天武天皇の子で、刑部親王とも呼ばれます。藤原不比等らとともに大宝律令の編さんを率い、国を治めるための法律を整えました。",
    basis: "「飛鳥美人」と呼ばれる女性たちを描いた壁画が有名ですが、出土した人骨は熟年の男性のものです。古墳が造られた時期は藤原京の時代まで絞れますが、人物の特定には至っていません。",
    aliases: "たかまつづか 刑部親王 おさかべしんのう",
    sources: [
      ["国営飛鳥歴史公園「高松塚古墳」", "https://www.asuka-park.jp/area/takamatsuzuka/tumulus/"],
      ["文化庁掲載資料「高松塚古墳」PDF", "https://www.bunka.go.jp/seisaku/bunka_gyosei/bunkakanko/pdf/92656701_32.pdf#page=44"],
      ["九州大学総合研究博物館研究報告 PDF", "https://www.museum.kyushu-u.ac.jp/publications/bulletin/022/022-5.pdf#page=32"],
      ["万葉百科「大宝律令」", "https://manyo-hyakka.pref.nara.jp/db/detailLink?cls=db_yougo3&pkey=20"]
    ]
  },
  "1593-27-1": {
    name: "仁徳天皇", reading: "にんとくてんのう", status: "宮内庁の治定",
    bio: "応神天皇の子で、第16代とされる天皇です。『古事記』には、民家のかまどから煙が上がらないのを見て人々の貧しさに気づき、3年間、税や労役を免じたという話があります。",
    basis: "宮内庁は日本最大のこの古墳を仁徳天皇陵として管理しています。一方、築造は息子の履中天皇陵とされる古墳より後で、父子の即位順とは逆です。実際に誰が眠るかは未確定です。",
    aliases: "だいせん だいせんりょう 大仙陵古墳 大仙古墳 大雀命",
    sources: [
      ["堺市「仁徳天皇陵古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/nintokutenno.html"],
      ["國學院大學「百舌鳥耳原中陵」", "https://kojiki.kokugakuin.ac.jp/ryobo/mozunomimiharanonakanomisasagi/"]
    ]
  },
  "1593-27-2": {
    name: "履中天皇", reading: "りちゅうてんのう", status: "宮内庁の治定",
    bio: "仁徳天皇の子で、第17代とされる天皇です。『古事記』は、父の死後に弟の反乱を逃れ、今の奈良県桜井市にあたる地の若桜宮で国を治めたと伝えます。",
    basis: "宮内庁は履中天皇陵として管理しています。出土した埴輪などを比べると、父の仁徳天皇陵とされる古墳より先に築かれたとみられ、墓の主をめぐって議論があります。",
    aliases: "石津ヶ丘古墳 ミサンザイ古墳 百舌鳥陵山古墳",
    sources: [
      ["堺市「履中天皇陵古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/richutenno.html"],
      ["國學院大學「百舌鳥耳原南陵」", "https://kojiki.kokugakuin.ac.jp/ryobo/mozunomimiharanominaminomisasagi/"]
    ]
  },
  "1593-27-3": {
    name: "5世紀前半の有力者", reading: "", status: "個人名は不明",
    bio: "全長約146メートルの前方後円墳を築くために、多くの人を動かせる立場にあったと考えられます。名前や役職は分かっていません。",
    basis: "古墳の丸い部分から、かぶとの形をした埴輪が出土しました。これだけで武人だったとは断定できません。この埴輪は今、堺市の文化財保護のシンボルになっています。",
    aliases: "いたすけ かぶと 冑",
    sources: [
      ["堺市「いたすけ古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/itasuke.html"],
      ["堺市「築造時期と埋葬施設」", "https://www.city.sakai.lg.jp/kanko/rekishi/bunkazai/bunkazai/shokai/bunya/shiseki/mozukofungun/itasuke.html"],
      ["堺市「古墳とは？」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/nazo/what-is-kofun.html"]
    ]
  },
  "1593-27-4": {
    name: "応神天皇が候補", reading: "おうじんてんのう", status: "陵墓参考地",
    bio: "応神天皇は仲哀天皇と神功皇后の子で、第15代とされる天皇です。『古事記』は、この時代に海を渡ってきた人々がさまざまな技術や書物を伝えたと語ります。",
    basis: "ここは宮内庁が「百舌鳥陵墓参考地」として管理する候補地で、埋葬施設の構造も分かっていません。応神天皇陵として宮内庁が定めているのは、羽曳野市の誉田御廟山古墳です。",
    aliases: "ごびょうやま もずりょうぼさんこうち",
    sources: [
      ["堺市「御廟山古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/gobyoyama.html"],
      ["國學院大學「恵我藻伏崗陵（参考地）」", "https://kojiki.kokugakuin.ac.jp/ryobo/eganomofushinookanomisasagi-1/"]
    ]
  },
  "1593-27-5": {
    name: "反正天皇の空墓", reading: "はんぜいてんのう", status: "陵墓参考地",
    bio: "仁徳天皇の子で、兄の履中天皇を継いだ第18代とされる天皇です。今の大阪府松原市にあたる丹比柴籬宮（たじひしばがきのみや）で即位したと伝わります。",
    basis: "宮内庁はここを反正天皇の「空墓」、つまり本人が葬られなかった墓として扱っています。実際の被葬者は不明で、反正天皇陵として管理されているのは堺市の田出井山古墳です。",
    aliases: "にさんざい 東百舌鳥陵墓参考地",
    sources: [
      ["堺市「ニサンザイ古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/nisanzai.html"],
      ["松原市「反正天皇と丹比柴籬宮」", "https://www.city.matsubara.lg.jp/docs/page4655.html"],
      ["堺市「反正天皇陵古墳」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/database/hanzeitenno.html"]
    ]
  },
  "1593-27-6": {
    name: "応神天皇", reading: "おうじんてんのう", status: "宮内庁の治定",
    bio: "仁徳天皇の父で、第15代とされる天皇です。『古事記』によると、その治世に百済（くだら）から王仁（わに）が渡ってきて、『論語』などの書物を伝えました。",
    basis: "宮内庁が応神天皇陵と定めるのは、羽曳野市のこの古墳です。墳丘の長さは約425メートルで、古市古墳群では最大。埋葬された人の名前は考古学的には確定していません。",
    aliases: "誉田御廟山古墳 こんだごびょうやま ほんだごびょうやま 品陀和気命",
    sources: [
      ["羽曳野市「応神天皇陵古墳」", "https://www.city.habikino.lg.jp/soshiki/shougaigakushu/bunka-sekai/bunkazainikansurukoto/bunkazai_shokai/kofun_chuki/2386.html"],
      ["國學院大學「恵我藻伏崗陵」", "https://kojiki.kokugakuin.ac.jp/ryobo/eganomofushinookanomisasagi/"],
      ["枚方市「伝王仁墓」", "https://www.city.hirakata.osaka.jp/0000051977.html"]
    ]
  },
  "1593-27-7": {
    name: "仲哀天皇", reading: "ちゅうあいてんのう", status: "宮内庁の治定",
    bio: "第14代とされる天皇で、日本武尊（やまとたける）の子、応神天皇の父です。『古事記』には、神功皇后と九州に赴き、熊襲（くまそ）を討とうとした話が残ります。",
    basis: "宮内庁は仲哀天皇陵と定めていますが、築造は5世紀末とみられ、息子の応神天皇陵とされる古墳よりも後です。中国の史書に「倭王武」として登場したとされる雄略天皇の墓という説もあります。",
    aliases: "岡ミサンザイ古墳 おかみさんざい 雄略天皇 ゆうりゃくてんのう 倭王武",
    sources: [
      ["國學院大學「恵我長野西陵」", "https://kojiki.kokugakuin.ac.jp/ryobo/eganonaganononishinomisasagi/"],
      ["藤井寺市「巨大古墳の築造年代」", "https://www.city.fujiidera.lg.jp/soshiki/kyoikuiinkai/bunkazaihogo/koramukodaikaranomemessezi/wanogoozidai/10290.html"],
      ["羽曳野市「応神天皇陵古墳」", "https://www.city.habikino.lg.jp/soshiki/shougaigakushu/bunka-sekai/bunkazainikansurukoto/bunkazai_shokai/kofun_chuki/2386.html"]
    ]
  },
  "1593-27-8": {
    name: "4世紀後半の有力者", reading: "", status: "個人名は不明",
    bio: "古市で大きな古墳が造られ始めた時期に、全長150メートルの墓を築けるほど高い地位にいた人物と考えられます。名前や具体的な役割は分かっていません。",
    basis: "三段に築いた塚の斜面に石を敷き、円筒形の埴輪を並べていました。家や盾、身分の高い人に差しかける大きな傘をかたどった埴輪も見つかっています。",
    aliases: "こむろやま",
    sources: [
      ["藤井寺市「古室山古墳」", "https://www.city.fujiidera.lg.jp/soshiki/kyoikuiinkai/bunkazaihogo/sekaiisan/siru/foreignlanguage/languages/japanese/furuichikofungun/1463378155478.html"],
      ["堺市「古墳とは？」", "https://www.city.sakai.lg.jp/kanko/rekishi/dkofun/nazo/what-is-kofun.html"]
    ]
  },
  "1593-27-9": {
    name: "允恭天皇が候補", reading: "いんぎょうてんのう", status: "陵墓参考地",
    bio: "履中天皇と反正天皇の弟で、第19代とされる天皇です。『古事記』は、家柄や地位を示す「氏（うじ）」と「姓（かばね）」の乱れを正したと伝えます。",
    basis: "古市古墳群で最初に現れた巨大古墳で、4世紀後半の築造です。宮内庁は古墳の一部を「藤井寺陵墓参考地」として管理しています。允恭天皇の埋葬を裏付ける決め手はありません。",
    aliases: "つどうしろやま 藤井寺陵墓参考地",
    sources: [
      ["國學院大學「恵我長野北陵（参考地）」", "https://kojiki.kokugakuin.ac.jp/ryobo/eganonaganonokitanomisasagi-1/"],
      ["藤井寺市「津堂城山古墳」", "https://www.city.fujiidera.lg.jp/soshiki/kyoikuiinkai/bunkazaihogo/sekaiisan/siru/foreignlanguage/languages/japanese/furuichikofungun/Tsudoshiroyamakofun.html"]
    ]
  },
  "1535-40-4": {
    name: "宗像氏の一族", reading: "むなかたし", status: "個人名は不明",
    bio: "宗像氏は航海の技術に長け、海を渡って朝鮮半島などと交流した古代の豪族です。沖ノ島で海の安全を祈る祭りを担い、宗像の信仰を代々受け継ぎました。",
    basis: "5〜6世紀に海を見渡せる台地に造られ、今も41基が残ります。7号墳からは沖ノ島の祭りに使われたものとよく似た鉄の斧が出土しました。個々の墓の主の名前は分かっていません。",
    aliases: "しんばるぬやま しんばる ぬやま むなかたうじ 胸形君 宗像一族",
    sources: [
      ["世界遺産「神宿る島」宗像・沖ノ島と関連遺産群", "https://www.okinoshima-heritage.jp/know/shimbaru.html"],
      ["福岡県文化財データベース", "https://www.fukuoka-bunkazai.jp/frmDetail.aspx?db=4&id=27"]
    ]
  },
};
