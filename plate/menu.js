'use strict';
const days=["一","二","三","四","五","六","日"];
const storeItems={"pxgreen":["全聯小時達","揚振青花椰菜粒","全聯","免切菜","500 g／包",79,"https://shop.pxgo.com.tw/hourArrive/goods/611305-15050013-4711411400353","原料為青花菜。秤出需要的量煮軟，去掉硬梗再壓細。","每 30 g 約 5 元"],"pap":["全聯小時達","國產木瓜","全聯","水果","約 600 g／粒",69,"https://shop.pxgo.com.tw/hourArrive/goods/416807-110087-2611008714318","選已熟軟的果肉，去皮去籽，切軟薄片。","一餐取果肉 40 g"],"ban":["全聯小時達","產銷履歷香蕉","全聯","水果","約 1 kg／袋",109,"https://shop.pxgo.com.tw/hourArrive/goods/417449-112080-2611208014317","選熟軟香蕉，去皮、縱切壓薄，用餐前再處理。","一餐取果肉 40 g"],"bread":["全聯小時達","白吐司","全聯","主食","850 g／條",45,"https://shop.pxgo.com.tw/hourArrive/goods/419871-760548-2676054814313","含小麥、大豆，另核對包裝過敏原。去硬邊、輕烤切窄條。","每 60 g 約 3 元"],"bro":["綠邦生活＋","冷凍青花菜米","網購","免切菜","280 g／包",99,"https://www.greensday.com.tw/products/fv-br-d4-280g","全成分只有青花菜。每餐依菜單秤重，免退冰煮到一壓就散。算蔬菜，仍另外配飯。","每 30 g 約 11 元"],"bok":["QBEBE","有機小白菜丁","網購","免切菜","20 g × 5 包",109,"https://www.qbebe.tw/shop/015-45/","1 歲以上。單包鈉 10 mg。取一包補菜，依標示拆袋倒碗加熱，硬梗再剪細。","每小包約 22 元"],"burger":["無毒農","肉肉漢堡排","網購","主菜","豬 30 g、雞 40 g 各 3 片",260,"https://greenbox.tw/Products/ItemDetail/75608","1 歲以上。單片豬排蛋白質 3.7 g、鈉 25.8 mg，雞排 4.4 g、鈉 30 mg。雞排含蛋，有共線過敏原。拆袋充分加熱，肉、玉米與菇壓細。","每片約 43 元"],"qfish":["QBEBE","鮭魚腹碎","網購","主菜","20 g × 5 包",333,"https://www.qbebe.tw/shop/031-23/","7 個月以上。只有鮭魚與薑。每包蛋白質 4 g、鈉 9 mg。兩包分次盛，熱透後把魚撥開，再查細刺。含魚。","每兩包約 133 元"],"porkbag":["無毒農","香菇肉燥燴料","網購","燴料","不含飯 120 g × 2 包",180,"https://greenbox.tw/Products/ItemDetail/64825","1 歲以上。半包 60 g 約含蛋白質 5.1 g。選不含飯組，配白飯與碎蔬菜。顆粒偏大，剪細豬肉和菇再壓散。含柴魚、黑豆蔭油，留意魚與大豆。","每包 90 元"],"sauce":["無毒農","茄汁高湯燉牛肉拌醬","網購","燴料","120 g × 4 包",399,"https://greenbox.tw/Products/ItemDetail/62463","1 歲以上。含奶。只當小碟配醬，30 g 約含蛋白質 1 g、鈉 52 mg。加熱後挑掉筋膜，壓碎薯塊，可搭全熟蛋、白飯和軟菜。","每包約 100 元"],"nugget":["童食廚坊","寶寶時蔬小雞塊","網購","主菜","20 g × 5 顆",215,"https://www.baby-food.com.tw/?action=pro_detail&id=30","10 個月以上。含麩質、芝麻及大豆，鈉量未列。依包裝蒸熟，把彈韌外層去掉，雞肉及玉米壓碎加水潤口。仍咬不動就換雞肉泥。","每顆 43 元"],"qchick":["QBEBE","雞肉泥","網購","主菜","20 g × 5 包",280,"https://www.qbebe.tw/shop/078-23/","7 個月以上。雞胸與水。兩包合計 40 g、蛋白質 5.6 g、鈉 16 mg，復熱後單獨裝一小格。","每兩包 112 元"],"px":["全聯全電商","海陸管家鮮凍花椰菜米","全聯","免切菜","1 kg × 2 包",583,"https://pxbox.es.pxmart.com.tw/product/125799","家庭號，適合全家一起分。與菜單的青花菜米等重替換，保留白飯。徹底煮熟至軟，確認沒有硬梗。","每 30 g 約 9 元"],"am":["愛買線上購物直營店","冷凍青花菜","愛買","蔬菜","1 kg／包",89,"https://www.rakuten.com.tw/shop/amart/product/326700/","冷凍花朵適合全家一起蒸。取花穗去粗梗，蒸到手指輕壓可散，剪成末。","每 30 g 約 3 元"],"sun":["聖德科斯","食安先生鮮凍綠花椰菜","聖德科斯","蔬菜","500 g／包",99,"https://shop.santacruz.com.tw/products/61914","單一成分的綠花椰菜。蒸軟去粗梗剪細，想省切菜時間可改買青花菜米。","每 30 g 約 6 元"],"silk":["聖德科斯","茶月有機絹豆腐","聖德科斯","主菜","380 g／盒",58,"https://shop.santacruz.com.tw/products/61208","含大豆。取約 100 g 蒸熱壓散，搭配乾飯和兩色菜。其餘留給大人同餐吃。","每 100 g 約 15 元"],"roomy":["無毒農","潤米寶寶迷你饅頭","網購","主食","約 15 g × 18 顆",260,"https://greenbox.tw/Products/ItemDetail/66755","1 歲以上。六味綜合，優先選吃過的地瓜、紫地瓜或南瓜，含小麥，部分含大豆、芝麻。蛋奶及堅果共線，避開有硬粒的口味。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","每 60 g 約 58 元"],"plainBun":["自然味工坊","原味寶寶饅頭","網購","主食","420 g／約 40 顆",168,"https://www.naturalflavor.com.tw/naturalflavor/index.php?action=product_detail&prod_no=P0093100164362","無糖無鹽系列，含小麥。廠商未標明適用月齡，先確認口感。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","每 60 g 約 24 元"],"pumpBun":["自然味工坊","南瓜寶寶饅頭","網購","主食","420 g／約 40 顆",178,"https://www.naturalflavor.com.tw/naturalflavor/index.php?action=product_detail&prod_no=P0093100164383","無糖無鹽系列，含小麥。廠商未標明適用月齡，先確認口感。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","每 60 g 約 25 元"],"yamBun":["自然味工坊","黃金薯寶寶饅頭","網購","主食","420 g／約 40 顆",178,"https://www.naturalflavor.com.tw/naturalflavor/index.php?action=product_detail&prod_no=P0093100164384","無糖無鹽系列，含小麥。廠商未標明適用月齡，先確認口感。免退冰，依包裝用電鍋蒸透，趁柔軟撕成小薄片，放到不燙再逐片給。不要整顆餵或捏成球，黏口就換軟飯。","每 60 g 約 25 元"],"riceBread":["聖德科斯","裕毛屋熊掌米麵包","聖德科斯","主食","130 g／包",80,"https://shop.santacruz.com.tw/products/61690","手動備選。含小麥、牛奶及添加糖，質地偏 Q。依包裝解凍，確認容易撕碎、不黏口才給，太韌就換軟飯。","每 60 g 約 37 元"],"corn":["全聯小時達","金鑽甜玉米","全聯","主食","約 200 g／份",52,"https://shop.pxgo.com.tw/hourArrive/goods/719582-126396-2612639614312","甜玉米煮軟刮下，壓碎過篩去皮，確認無整粒，另盛在飯旁。只劃刀仍可能掉出整粒，先不直接拿玉米棒啃。 大人可做玉米排骨湯。","全家共買"],"pumpkin":["綠邦生活＋","冷凍南瓜丁","網購","主食","280 g／包",110,"https://www.greensday.com.tw/products/fv-sq-280g","免切，取出分量後煮到軟透，去硬皮壓散。大人可煮南瓜濃湯。","每 85 g 約 33 元"],"siu":["原味太太","寶寶迷你燒賣","網購","主菜","10 g × 8 份",210,"https://babyinfood.com/babyinfood/index.php?action=product_detail&prod_no=P0163900358483","12 個月以上，微調味，預購。含小麥、蛋、大豆、芝麻。每 40 g 蛋白質 5.2 g、鈉 76 mg。免退冰，電鍋蒸約 10 分鐘，剖開確認中心全熟。剪短餛飩皮，把肉餡、香菇和洋蔥壓成濕軟細末。切勿整顆餵。","每餐約 105 元"],"pearl":["原味太太","寶寶藜麥珍珠丸子","網購","主菜","20 g × 5 份",230,"https://babyinfood.com/babyinfood/index.php?action=product_detail&prod_no=P0163900347830","9 個月以上，無調味，預購。含蛋、芝麻。每 40 g 蛋白質 4.2 g、鈉 26 mg。免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。把外層白米、藜麥和豬肉全部壓散，再拌少許蒸汁。切勿整顆餵。","每餐約 92 元"],"lion":["原味太太","寶寶迷你獅子頭","網購","主菜","24 g × 4 份",230,"https://babyinfood.com/babyinfood/index.php?action=product_detail&prod_no=P0163900347510","9 個月以上，無調味。含蛋、奶。每 48 g 蛋白質 3.6 g、鈉 24 mg。免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。剪斷蘋果絲和洋蔥，肉丸加少量溫開水徹底壓成細末。切勿整顆餵。","每餐約 115 元"],"dumpling":["童食廚坊","高麗菜豬肉小水餃","網購","主菜","180 g／約 60 顆",275,"https://www.baby-food.com.tw/?action=pro_detail&id=7","12 個月以上。含小麥、芝麻、大豆。皮餡一起秤，另配嫩豆腐。煮透後皮剪短、肉餡壓碎，別整顆餵。","每 30 g 約 46 元"],"wonton":["原味太太","呱呱豬藜麥餛飩","網購","主菜","130 g／12 份",190,"https://babyinfood.com/babyinfood/index.php?action=product_detail&prod_no=P0163900310956","12 個月以上。微調味，含小麥、大豆、蛋及添加糖。煮至全熟，剪斷洋蔥纖維和麵皮、壓散肉餡。","每 32 g 約 47 元"],"zuc":["全聯小時達","櫛瓜","全聯","蔬菜","約 200 g／份",29,"https://shop.pxgo.com.tw/hourArrive/goods/416829-126287-2612628714313","去硬皮、挖掉粗籽，切薄片蒸軟後壓碎。 大人可做蒜煎櫛瓜。","全家共買"],"loof":["全聯小時達","絲瓜","全聯","蔬菜","約 450 g／份",58,"https://shop.pxgo.com.tw/hourArrive/goods/416864-110267-2611026714314","去皮去硬籽，切細末，加一匙水燜到軟爛，剪斷粗絲。 大人可做薑絲蛤蜊絲瓜。","全家共買"],"winter":["全聯小時達","大黃瓜","全聯","蔬菜","約 500 g／份",58,"https://shop.pxgo.com.tw/hourArrive/goods/410446-110253-2611025314317","削皮去籽，薄切燜軟，用匙背壓散。 大人可做大黃瓜排骨湯。","全家共買"],"napa":["全聯小時達","翠玉娃娃菜","全聯","蔬菜","約 200 g／份",49,"https://shop.pxgo.com.tw/hourArrive/goods/417368-126098-2612609814315","取嫩葉去厚梗，汆燙至軟，逆著葉脈剪細。 大人可做蒜炒娃娃菜。","全家共買"],"pak":["全聯小時達","極嫩青江菜","全聯","蔬菜","約 200 g／份",28,"https://shop.pxgo.com.tw/hourArrive/goods/665248-126810-2612681014313","取嫩葉，煮軟後橫切成細末，去掉長纖維。 大人可做蒜炒青江菜。","全家共買"],"kom":["全聯小時達","有機小松菜","全聯","蔬菜","約 250 g／份",32,"https://shop.pxgo.com.tw/hourArrive/goods/416510-984202-2698420214312","切去粗梗，嫩葉燙軟後瀝乾剪細。 大人可做小松菜炒蛋。","全家共買"],"ama":["全聯小時達","有機莧菜","全聯","蔬菜","約 250 g／份",39,"https://shop.pxgo.com.tw/hourArrive/goods/417400-110910-2611091014319","只取嫩葉煮至柔軟，瀝水、剪細。 大人可做蒜香莧菜。","全家共買"],"pep":["全聯小時達","彩色甜椒","全聯","蔬菜","約 300 g／份",98,"https://shop.pxgo.com.tw/hourArrive/goods/410454-110274-2611027414312","去籽去白膜，蒸透撕去外皮，剁成細末。 大人可做彩椒炒肉絲。","全家共買"],"bby":["全聯小時達","玉米筍","全聯","蔬菜","約 100 g／份",35,"https://shop.pxgo.com.tw/hourArrive/goods/416782-126084-2612608414318","切掉硬根，只取嫩段蒸透，逆纖維剁碎壓軟，粗硬部分留給大人。 大人可做清炒玉米筍。","全家共買"],"mush":["全聯小時達","鮮採秀珍菇","全聯","蔬菜","約 150 g／份",42,"https://shop.pxgo.com.tw/hourArrive/goods/417494-717090-2671709014315","只取嫩菇傘剁極細，和嫩高麗菜末一起燜透。挑掉有韌性的碎菇。 大人可做香煎秀珍菇。","全家共買"],"qleaf":["QBEBE","有機地瓜葉碎","網購","免切菜","20 g × 5 小包",120,"https://www.qbebe.tw/shop/004-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪斷纖維，用匙背壓細。餘量由大人同餐吃。","每小包約 24 元"],"qspin":["QBEBE","有機菠菜丁","網購","免切菜","20 g × 5 小包",120,"https://www.qbebe.tw/shop/008-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪細葉梗，用匙背壓細。餘量由大人同餐吃。","每小包約 24 元"],"qkom":["QBEBE","有機小松菜丁","網購","免切菜","20 g × 5 小包",120,"https://www.qbebe.tw/shop/016-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪斷長纖維，用匙背壓細。餘量由大人同餐吃。","每小包約 24 元"],"qpak":["QBEBE","有機青江菜丁","網購","免切菜","20 g × 5 小包",109,"https://www.qbebe.tw/shop/014-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後剪細菜梗，用匙背壓細。餘量由大人同餐吃。","每小包約 22 元"],"qcar":["QBEBE","有機紅蘿蔔丁","網購","免切菜","20 g × 5 小包",109,"https://www.qbebe.tw/shop/025-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後壓散硬角，用匙背壓細。餘量由大人同餐吃。","每小包約 22 元"],"qcuc":["QBEBE","有機小黃瓜丁","網購","免切菜","20 g × 5 小包",109,"https://www.qbebe.tw/shop/009-45/","1 歲以上。按包裝取出內袋，沖冷開水方便脫模。拆袋倒碗，蒸或微波熱透，拌勻後確認瓜皮柔軟，用匙背壓細。餘量由大人同餐吃。","每小包約 22 元"],"spin":["綠邦生活＋","冷凍菠菜段","網購","免切菜","280 g／包",99,"https://www.greensday.com.tw/products/fv-sp-280g","免退冰煮透，去掉硬梗，橫剪成濕軟細末。 大人可做菠菜炒蛋。","每 60 g 約 21 元"],"froz":["綠邦生活＋","冷凍綠櫛瓜","網購","免切菜","280 g／包",99,"https://www.greensday.com.tw/products/fv-gz-280g","免退冰蒸透，去粗皮，用匙背壓碎。 大人可做香煎櫛瓜。","每 60 g 約 21 元"]};
const sauces=[{"name":"番茄牛肉","meat":"beef","veg":"tom","detail":"番茄去皮去硬蒂、洋蔥切成末，用油燜軟。"},{"name":"洋蔥豬肉","meat":"pork","veg":"car","detail":"胡蘿蔔磨成泥、洋蔥切成末，用油加少許水燜軟。"},{"name":"紅蘿蔔牛肉","meat":"beef","veg":"car","detail":"胡蘿蔔磨成泥、洋蔥切成末，用油加少許水燜軟。"},{"name":"番茄豬肉","meat":"pork","veg":"tom","detail":"番茄去皮去硬蒂、洋蔥切成末，用油燜軟。"}];
const raw={"rice":["白米","主食與油"],"bread":["原味無籽吐司","主食與油","bread"],"oil":["植物油","主食與油"],"beef":["去筋瘦牛細絞肉","豆魚蛋肉"],"pork":["瘦豬後腿細絞肉","豆魚蛋肉"],"salmon":["去皮無鹽鮭魚","豆魚蛋肉"],"egg":["雞蛋","豆魚蛋肉"],"tofu":["嫩豆腐","豆魚蛋肉","silk"],"chicken":["雞胸細絞肉","豆魚蛋肉"],"tom":["番茄","蔬菜"],"onion":["洋蔥","蔬菜"],"car":["胡蘿蔔","蔬菜"],"bro":["青花菜米","蔬菜","bro"],"cab":["高麗菜嫩葉","蔬菜"],"bok":["小白菜丁","蔬菜","bok"],"pxgreen":["青花椰菜粒","蔬菜","pxgreen"],"px":["花椰菜米","蔬菜","px"],"am":["冷凍青花菜","蔬菜","am"],"sun":["鮮凍綠花椰菜","蔬菜","sun"],"ban":["熟香蕉","水果","ban"],"pap":["熟木瓜","水果","pap"],"ck":["雞肉漢堡排","冷凍主菜","burger"],"pk":["豬肉漢堡排","冷凍主菜","burger"],"qfish":["鮭魚腹碎","冷凍主菜","qfish"],"porkbag":["香菇肉燥","冷凍主菜","porkbag"],"qchick":["雞肉泥","冷凍主菜","qchick"],"roomy":["潤米寶寶迷你饅頭","主食與油","roomy"],"plainBun":["原味寶寶饅頭","主食與油","plainBun"],"pumpBun":["南瓜寶寶饅頭","主食與油","pumpBun"],"yamBun":["黃金薯寶寶饅頭","主食與油","yamBun"],"riceBread":["裕毛屋熊掌米麵包","主食與油","riceBread"],"corn":["金鑽甜玉米","主食與油","corn"],"pumpkin":["冷凍南瓜丁","主食與油","pumpkin"],"yam":["地瓜","主食與油",undefined],"potato":["馬鈴薯","主食與油",undefined],"siu":["寶寶迷你燒賣","冷凍主菜","siu"],"pearl":["寶寶藜麥珍珠丸子","冷凍主菜","pearl"],"lion":["寶寶迷你獅子頭","冷凍主菜","lion"],"nugget":["寶寶時蔬小雞塊","冷凍主菜","nugget"],"dumpling":["高麗菜豬肉小水餃","冷凍主菜","dumpling"],"wonton":["呱呱豬藜麥餛飩","冷凍主菜","wonton"],"sauce":["茄汁高湯燉牛肉拌醬","常溫配醬","sauce"],"zuc":["櫛瓜","蔬菜","zuc"],"loof":["絲瓜","蔬菜","loof"],"winter":["大黃瓜","蔬菜","winter"],"napa":["翠玉娃娃菜","蔬菜","napa"],"pak":["極嫩青江菜","蔬菜","pak"],"kom":["有機小松菜","蔬菜","kom"],"ama":["有機莧菜","蔬菜","ama"],"pep":["彩色甜椒","蔬菜","pep"],"bby":["玉米筍","蔬菜","bby"],"mush":["鮮採秀珍菇","蔬菜","mush"],"qleaf":["有機地瓜葉碎","蔬菜","qleaf"],"qspin":["有機菠菜丁","蔬菜","qspin"],"qkom":["有機小松菜丁","蔬菜","qkom"],"qpak":["有機青江菜丁","蔬菜","qpak"],"qcar":["有機紅蘿蔔丁","蔬菜","qcar"],"qcuc":["有機小黃瓜丁","蔬菜","qcuc"],"spin":["冷凍菠菜段","蔬菜","spin"],"froz":["冷凍綠櫛瓜","蔬菜","froz"]};
const modes=["混搭省時","自製為主","現成為主"];
const bases=["軟粒白飯","胡蘿蔔炒飯","輕烤吐司條","迷你米饅頭","原味小饅頭","南瓜小饅頭","黃金薯小饅頭","熊掌米麵包","軟飯佐甜玉米","軟飯佐南瓜","軟飯佐地瓜","軟飯佐馬鈴薯"];
const vegetables=["青花菜米","高麗菜末","雙色碎菜","小白菜佐青花菜","花椰菜米","青花菜花穗末","綠花椰菜碎","青花椰菜粒","蒸櫛瓜","清燜絲瓜","大黃瓜末","娃娃菜末","青江菜末","小松菜末","嫩莧菜末","去皮甜椒末","玉米筍末","秀珍菇佐高麗菜","地瓜葉碎","菠菜丁","小松菜丁","青江菜丁","紅蘿蔔丁","小黃瓜丁","冷凍菠菜段","冷凍綠櫛瓜"];
const frozenVeg={"bro":280,"pxgreen":500,"px":2000,"am":1000,"sun":500};
const marketVeg={"4":"px","5":"am","6":"sun","7":"pxgreen"};
const mains={"a":["燴料","燴料 1 盒",55,7,"",""],"ck":["雞肉漢堡排","1 片 40 g",50.9,4.4,"蛋","雞排連玉米與菇都壓細，加少量溫開水潤口。"],"pk":["豬肉漢堡排","1 片 30 g",38.6,3.7,"","去硬邊，肉和玉米一起壓成濕軟細末。"],"salmon":["清蒸鮭魚碎","生重 35 g",75,7,"魚","把魚肉逐層撥開檢查細刺，再壓碎。"],"egg":["嫩炒蛋","1 顆",75,7,"蛋","全蛋打散加少許水，小火炒到完全凝固仍柔嫩，切碎。"],"tofu":["嫩豆腐","100 g",53.6,5,"大豆","嫩豆腐取 100 g 蒸熱，壓散後另外盛，餘量大人同餐吃。"],"chicken":["蒸雞肉末","生重 30 g",55,7,"","雞肉末蒸熟後再壓散，拌一點蒸汁保濕。"],"porkbag":["香菇肉燥","半包 60 g",33.35,5.1,"魚、大豆","取半包，把豬肉和菇剪細壓散，另一半大人同餐吃。"],"qfish":["鮭魚腹碎","2 包 40 g",88.4,8,"魚","熱透後逐層撥開檢查細刺，再壓碎。"],"qchick":["雞肉泥","2 包 40 g",29,5.6,"","拌勻試溫，雞肉泥另盛，留乾飯給孩子自己舀。"],"siu":["迷你燒賣","40 g",76.4,5.2,"小麥、蛋、大豆、芝麻","免退冰，電鍋蒸約 10 分鐘，剖開確認中心全熟。剪短餛飩皮，把肉餡、香菇和洋蔥壓成濕軟細末。切勿整顆餵。"],"pearl":["藜麥珍珠丸子","40 g",86,4.2,"蛋、芝麻","免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。把外層白米、藜麥和豬肉全部壓散，再拌少許蒸汁。切勿整顆餵。"],"lion":["迷你獅子頭","48 g",107,3.6,"蛋、奶","免退冰，電鍋蒸約 12 分鐘，剖開確認中心全熟。剪斷蘋果絲和洋蔥，肉丸加少量溫開水徹底壓成細末。切勿整顆餵。"],"nugget":["時蔬小雞塊","40 g",null,null,"小麥、芝麻、大豆","取 2 顆，免退冰，依包裝電鍋蒸至中心 74°C。去韌皮，雞肉剁細，玉米逐粒壓碎，拌水潤口。咬不動就換雞肉泥。"],"dumpling":["小水餃佐豆腐","30＋50 g",null,null,"小麥、芝麻、大豆","免退冰，滾水煮約 5–8 分鐘，切開確認肉餡全熟。皮和纖維剪短，餡壓細，別整顆餵。另蒸嫩豆腐 50 g 壓散。"],"wonton":["小餛飩佐豆腐","32＋50 g",null,null,"小麥、大豆、蛋","免退冰，滾水煮約 5 分鐘，切開確認肉餡全熟。皮和纖維剪短，餡壓細，別整顆餵。另蒸嫩豆腐 50 g 壓散。"],"sauce":["番茄牛肉佐蛋","30 g＋蛋",94,8,"蛋、奶","雞蛋 1 顆打散炒至全熟嫩碎。拌醬倒入碗內依包裝熱透，取 30 g 去筋壓細，和蛋分開盛。餘醬大人同餐用。"]};
const mod=(a,n)=>((a%n)+n)%n;
function sauceQty(w){const inWeek=w.menu.filter(d=>d.m==='a').length;return {inWeek,amount:inWeek?Math.max(w.batch,inWeek):0}}
function sauceParts(w,n){const a=sauces[w.sauce];return {[a.meat]:35*n,[a.veg]:20*n,onion:10*n,oil:3*n}}
const add=(obj,k,v)=>obj[k]=(obj[k]||0)+v;
function meal(w,d){
 if(d.busy)return boxMeal(w,d);
 const {m,b,v,f}=d, a=sauces[w.sauce],isA=m==='a',type=mains[m],isPack=!!raw[m]?.[2]&&m!=='tofu';
 const main=isA?a.name+'燴料':type[0];
 const grain=extraGrains[b],mainExtra=extraMains[m],veg=extraSides[v];
 const title=grain?(isA?a.name:m==='sauce'?'番茄牛肉蛋':main.split('佐')[0])+'佐'+(grain.rice?bases[b].replace('軟飯佐','')+'飯':bases[b]):isA?a.name+(b===1?'佐炒飯':b===2?'佐吐司':v===1?'佐高麗菜':'燴飯'):(m==='salmon'&&b===0&&v===0?'鮭魚碎佐青花菜':type[0]+(b===2?'佐吐司':b===1?'配炒飯':'配飯'));
 const fruit=f?'ban':'pap';
 let items=grainItems(b);
 if(isA)Object.assign(items,sauceParts(w,1));
 else if(mainExtra){
  add(items,m,mainExtra.grams);
  if(mainExtra.tofu)add(items,'tofu',mainExtra.tofu);
  if(mainExtra.egg)add(items,'egg',1);
 }else add(items,m,{salmon:35,chicken:30,tofu:100,egg:1,ck:1,pk:1,porkbag:1,qfish:2,qchick:2}[m]);
 const freeOil=isA?2:5;
 add(items,'oil',freeOil);
 if(b===1)add(items,'car',10);
 const side=60-(isA?30:0)-(b===1?10:0);
 const mix=sideItems(v,side);
 for (const [k,x] of Object.entries(mix))add(items,k,x);
 if(w.fruit)add(items,fruit,40);
 const sideName=v===3&&side===20?'小白菜丁':vegetables[v];
 const components=Object.entries(mix).map(([k,x])=>raw[k][0]+' '+x+' g').join('、');
 const vegText=(v===5||v===6)?'取花穗蒸軟、去梗剪細':(v===2||v===3)?components:v===1?'去梗蒸軟剪末':'蒸到輕壓就散';
 const protein=isA?'生肉 35 g ＋ 菜 30 g':(m==='porkbag'?'取用量，剪細壓散':(isPack?'依包裝加熱後壓碎':m==='salmon'?'熟後再檢查魚刺':m==='egg'?'全熟、細碎':'蒸熟壓散'));
 const grainQty=grain?grain.rice?grain.rice*2+'＋'+grain.grams+' g':grain.grams+' g':b===2?'60 g':'80 g';
 const grainText=grain?grain.rice?'熟飯 '+grain.rice*2+' g，另盛'+raw[grain.key][0]+' '+grain.grams+' g':grain.key==='riceBread'?'先確認不黏口，撕小薄片':'原重，蒸透撕小薄片':b===2?'原重，去硬邊切窄條':b===1?'熟飯重，另加胡蘿蔔 10 g':'熟重，約半碗';
 const mainText=mainExtra?(mainExtra.tofu?'餃類另配嫩豆腐 50 g':mainExtra.egg?'配 1 顆全熟蛋':(mainExtra.grams/mainExtra.unit)+' 份，壓碎分次給'):protein;
 const vol=[['主食',bases[b],grainQty,grainText],['主菜',main,isA?'1 盒':type[1],mainText],['配菜',sideName,side+' g',veg?veg.method+'，'+(veg.adult?'全家分煮':'拆袋加熱'):vegText]];
 if(w.fruit)vol.push(['水果',raw[fruit][0],'40 g',f?'去皮，縱切壓薄':'去皮去籽，切軟薄片']);
 const allergens=new Set([type[4],b===2?'小麥、大豆':grain?.allergy?.split('，')[0]].filter(Boolean).flatMap(x=>x.split('、')));
 const allergen=[...allergens].join('、')+(b===2?'（另核對奶、蛋）':grain?.key==='roomy'?'（綜合包另有芝麻、大豆口味）':'');
 const kcal=type[2]===null?null:Math.round((140+15+45+type[2]+(w.fruit?60*40/(f?70:150):0))/5)*5;
 const prot=kcal===null?null:(4+0.6+type[3]).toFixed(1).replace(/\.0$/,'');
 const min=mainExtra||grain||veg?.adult?'10–20':b===1||m==='egg'?'8–10':b===2?'6–8':'5–8';
 const label=isA?'批次燴料':isPack?'現成主菜':m==='egg'||m==='tofu'?'當晚現做':'冷凍分裝';
 const pic=b===2||(grain&&!grain.rice)?2:b===1?1:['salmon','qfish'].includes(m)?3:isA||m==='porkbag'?0:1;
 const mainPrep=mainExtra?mainExtra.step:isA?`取 1 盒${main}，熱透後把肉末壓散，只放旁邊一格。`:isPack?`依包裝取出${type[0]}，拆袋倒碗充分加熱。`+type[5]:m==='egg'||m==='tofu'?type[5]:'先將解凍的熟'+(m==='salmon'?'魚':'雞肉')+'熱透。'+type[5];
 const grainPrep=grain?(grain.rice?'熟飯 '+grain.rice*2+' g 灑水熱透，撥鬆分格。':'')+grain.step:b===1?`用${m==='egg'||m==='sauce'?'部分油':freeOil+' g 油'}把熟胡蘿蔔末 10 g 和解凍冷飯一次炒熱透，保留柔軟飯粒。`:b===2?'吐司去硬邊，輕烤後切窄條，避免太硬或揉成黏球。':'白飯灑少量水，加蓋熱透後撥鬆，保留完整軟飯粒。';
 const steps=[grainPrep,mainPrep,(veg?components+'。'+veg.baby:`${components}${v===3?'，小白菜依包裝加熱，其他菜煮軟':v===5||v===6?'，取花穗去粗梗，煮到輕壓就散，剪成細末':'，煮到一壓就散，剪掉硬纖維'}。`)+`${w.fruit?'另切'+raw[fruit][0]+(f?'，縱切壓薄。':'，去籽切軟薄片。'):''}`];
 const oilText=isA?'燴料已有 3 g，另用 2 g '+(b===1?'炒飯':'拌菜'):m==='egg'||m==='sauce'?'炒蛋'+(b===1?'與炒飯':'')+'合計 5 g':b===1?'炒飯用 5 g':'拌菜用 5 g';
 return {grain,mainExtra,veg,main,title,items,sideName,vol,allergen,kcal,prot,min,label,pic,steps,oilText,isPack,components,mix,side,fruit,prod:isPack?raw[m][2]:null};
}
function totals(w){
 const total={};for(const d of w.menu) for(const [k,n] of Object.entries(meal(w,d).items))add(total,k,n);
 const {amount,inWeek}=sauceQty(w);
 if(amount>inWeek)for(const [k,n] of Object.entries(sauceParts(w,amount-inWeek)))add(total,k,n);
 return total;
}
function cart(w,choices={}) {
 const total=totals(w),lines=[];
 for(const [k,[name,group,link]] of Object.entries(raw)){
  const n=total[k];if(!n)continue;
  let qty=n+' g',tip='',product=link,boxes=0;
  if(k==='rice')tip=`約煮成 ${2*n} g 熟飯，分裝 ${riceBreakdown(w)}`;
  if(packs[k]){
   ({boxes,tip}=packLine(w,k,n));
   if(share[k]?.flexible&&['愛買','聖德科斯'].includes(choices[k])){product=undefined;boxes=0}
  }
  if(k==='bread'){boxes=Math.ceil(n/850);tip='選無顆粒的原味吐司，依實重分裝。全聯小時達參考款含小麥、大豆';}
  if(k==='oil')tip=`約 ${n/5} 茶匙，包含炒飯、燴料及拌菜`;
  if(k==='egg')qty=n+' 顆';
  if(k==='salmon')tip=`分 ${n/35} 份，生重每份 35 g，蒸後檢查魚刺`;
  if(k==='chicken')tip=`分 ${n/30} 份，生重每份 30 g，蒸熟再壓散`;
  if(['ban','pap'].includes(k)){boxes=Math.ceil(n/(k==='ban'?1000:600));tip='去皮去籽後用量，分次現切。依果實大小與熟度選購';}
  if(k==='bro'){boxes=Math.ceil(n/280);tip=`用碎粒免切，小包裝買 ${boxes} 包即可`;}
  if(k==='pxgreen'){boxes=Math.ceil(n/frozenVeg[k]);tip='全聯小時達 · 每包 500 g，買 '+boxes+' 包';}
  if(['px','am','sun'].includes(k)){
   boxes=Math.ceil(n/frozenVeg[k]);
   tip=storeItems[k][2]+' · '+(k==='px'?'全電商宅配，每組 2 包，共買 '+boxes+' 組':'取花穗去粗梗，買 '+boxes+' 包');
  }
  if(k==='tofu'){boxes=w.menu.filter(d=>d.m==='tofu'||extraMains[d.m]?.tofu).length;tip=`按每餐開一盒估價，餘量大人同餐吃`;}
  if(k==='ck'||k==='pk'){
    if(k==='pk'&&total.ck)continue;
    boxes=Math.ceil(Math.max(total.ck||0,total.pk||0)/3);
    lines.push({k:'burger',group,name:'肉肉漢堡排',qty:boxes+' 組',tip:`要用${[total.ck?'雞排 '+total.ck+' 片':'',total.pk?'豬排 '+total.pk+' 片':''].filter(Boolean).join('、')}。每組兩種各 3 片`,product,boxes});continue;
  }
  if(k==='porkbag'){boxes=Math.ceil(n/2);qty=n+' 包';tip=`買 ${boxes} 組不含飯版，每次開一包，寶寶吃半包，另一半大人配飯`;}
  if(['qchick','qfish','bok'].includes(k)){const units=k==='bok'?n/20:n;boxes=Math.ceil(units/5);qty=units+' 小包';tip=`每包 20 g，買 ${boxes} 組（每組 5 包）`;}
  lines.push({k,name,group,qty,tip,product,boxes});
 }
 return lines;
}
