// Wikimedia Commons 上の写真の縮小版。各ファイルの作者と利用条件は PHOTOS.md にも掲載。
const photos = {
  "660": {
    "caption": "法隆寺の金堂と五重塔",
    "title": "Horyu-ji Kondo and Five-story Pagoda 2022.jpg",
    "who": "ONO Masanobu",
    "lic": "CC0 1.0"
  },
  "661": {
    "caption": "姫路城",
    "title": "姫路城 Himeji-jō.jpg",
    "who": "Ninja jp",
    "lic": "CC BY-SA 4.0"
  },
  "662": {
    "caption": "屋久島の縄文杉",
    "title": "Jomonsugi (52931651088).jpg",
    "who": "Raita Futo from Tokyo, Japan",
    "lic": "CC BY 2.0"
  },
  "663": {
    "caption": "二ツ森から望む白神山地",
    "title": "Sirakami santi.JPG",
    "who": "らんで",
    "lic": "CC BY-SA 3.0"
  },
  "688": {
    "caption": "鹿苑寺の金閣",
    "title": "Kyoto Kinkaku-ji3.JPG",
    "who": "Alexander Mirochnik",
    "lic": "CC BY-SA 3.0"
  },
  "734": {
    "caption": "冬の白川郷・荻町集落",
    "title": "Shirakawa-go 001.jpg",
    "who": "tsuda from Tsushima, Aichi, Japan",
    "lic": "CC BY-SA 2.0"
  },
  "775": {
    "caption": "広島の原爆ドーム",
    "title": "Atomic bomb dome Hiroshima 01.jpg",
    "who": "Raydann",
    "lic": "CC BY-SA 4.0"
  },
  "776": {
    "caption": "満潮の厳島神社",
    "title": "Itsukushima Shrine at high tide.jpg",
    "who": "JohnnyOneSpeed",
    "lic": "CC BY-SA 3.0"
  },
  "870": {
    "caption": "東大寺の大仏（盧舎那仏）",
    "title": "Great Buddha at Todaiji, Nara.jpg",
    "who": "Manishprabhune",
    "lic": "CC BY-SA 4.0"
  },
  "913": {
    "caption": "日光東照宮の陽明門",
    "title": "Nikko Toshogu Yomeimon Gate 2024.jpg",
    "who": "Jpatokal",
    "lic": "CC BY-SA 4.0"
  },
  "972": {
    "caption": "今帰仁城跡の石垣",
    "title": "Nakijin Okinawa Japan Nakikjin-Castle-01.jpg",
    "who": "© CEphoto, Uwe Aranas",
    "lic": "CC BY-SA 3.0"
  },
  "1142": {
    "caption": "熊野古道の大門坂",
    "title": "Kumano Kodo pilgrimage route Daimon-zaka World heritage 熊野古道 大門坂01.JPG",
    "who": "Nekosuki",
    "lic": "CC BY-SA 4.0"
  },
  "1193": {
    "caption": "知床五湖の五湖",
    "title": "Shiretoko Goko Lakes Goko01s3.jpg",
    "who": "663highland",
    "lic": "CC BY-SA 3.0"
  },
  "1246": {
    "caption": "石見銀山・龍源寺間歩の入口",
    "title": "Iwami Ginzan Silver Mine, Ryugenji Mabu Mine Shaft 001.JPG",
    "who": "Yama 1009",
    "lic": "CC BY-SA 3.0"
  },
  "1277": {
    "caption": "毛越寺庭園の大泉が池",
    "title": "Oizumi Pond Motsuji Hiraizumi 2007-01-27.jpg",
    "who": "Geomr",
    "lic": "CC BY-SA 3.0"
  },
  "1321": {
    "caption": "東京・上野の国立西洋美術館",
    "title": "Le Corbusier Tokio.jpg",
    "who": "Salvora",
    "lic": "Public domain"
  },
  "1362": {
    "caption": "父島のコペペ海岸",
    "title": "Copepe Coast.jpg",
    "who": "タクナワン",
    "lic": "CC0 1.0"
  },
  "1418": {
    "caption": "河口湖畔から望む富士山",
    "title": "Autumn leaf color and Mount Fuji from Lake Kawaguchi.jpg",
    "who": "Alpsdake",
    "lic": "CC BY-SA 4.0"
  },
  "1449": {
    "caption": "富岡製糸場の東置繭所",
    "title": "Tomioka Silk Mill East Warehouse01.jpg",
    "who": "Hasec",
    "lic": "Public domain"
  },
  "1484": {
    "caption": "長崎の端島（軍艦島）",
    "title": "Hashima Island 01.jpg",
    "who": "Σ64",
    "lic": "CC BY 3.0"
  },
  "1495": {
    "caption": "長崎の大浦天主堂",
    "title": "Oura Church Nagasaki Japan02s5.jpg",
    "who": "663highland",
    "lic": "CC BY-SA 3.0"
  },
  "1535": {
    "caption": "宗像大社・辺津宮の本殿",
    "title": "Honden of Munakata Grand Shrine (Hetsu Shrine).JPG",
    "who": "そらみみ (Soramimi)",
    "lic": "CC BY-SA 4.0"
  },
  "1574": {
    "caption": "西表島の仲間川",
    "title": "Nakama River Iriomote Okinawa Japan06s3.jpg",
    "who": "663highland",
    "lic": "CC BY-SA 3.0"
  },
  "1593": {
    "caption": "上空から見た仁徳天皇陵古墳",
    "title": "NintokuTomb Aerial photograph 2007.jpg",
    "who": "国土地理院",
    "lic": "国土交通省"
  },
  "1632": {
    "caption": "青森の三内丸山遺跡",
    "title": "140913 Sannai-Maruyama site Aomori Japan01bs6bs6.jpg",
    "who": "663highland",
    "lic": "CC BY-SA 3.0"
  },
  "1698": {
    "caption": "佐渡の道遊の割戸",
    "title": "Sadokinzan-doyunowareto 01.JPG",
    "who": "Muramasa",
    "lic": "CC BY-SA 3.0"
  },
  "1757": {
    "caption": "明日香村の石舞台古墳",
    "title": "Ishibutai-kofun Asuka Nara pref04n4592.jpg",
    "who": "663highland",
    "lic": "CC BY-SA 3.0"
  }
};
