export const personConnections = [
  {
    from: "person-fu-hao", to: "china-shang", kind: "context",
    title: "卜辭留下婦好身兼多職的線索",
    explanation: "晚商王室在甲骨上刻下占卜記錄。關於婦好的卜辭，既有詢問生育的內容，也記下她參與軍事行動和主持祭祀的經歷。",
    caveat: "這些記錄反映王室關心的事，沒有記下婦好自己的感受。",
    sources: [
      ["person-fu-hao", "fu-uw"],
      ["person-fu-hao", "fu-oracle"],
      ["china-shang", "si-shang"],
    ],
  },
  {
    from: "person-zheng-he", to: "zheng-he", kind: "influence",
    title: "鄭和率船隊遠赴東非",
    explanation: "鄭和受命組織明朝遠航。第五次出使時，船隊先送各地使節回國，又沿着印度洋航路前往東非，停靠摩加迪沙和馬林迪等港口。",
    caveat: "明廷共派船隊遠航七次。各份資料對鄭和是否親自領航第二次的說法有別。",
    sources: [
      ["person-zheng-he", "zh-church"],
      ["zheng-he", "columbia-ming"],
      ["zheng-he", "met-ming"],
    ],
  },
  {
    from: "person-zheng-he", to: "china-ming", kind: "context",
    title: "永樂朝以遠航拓展外交",
    explanation: "永樂皇帝任命鄭和率領船隊出使。商人早已往來東南亞和印度洋，明廷利用這些航路與沿岸政權建立聯繫，外地使節也隨船來華。",
    caveat: "學者仍在討論朝貢、皇帝威望與貿易等因素在出航決策中各有多重要。",
    sources: [
      ["person-zheng-he", "zh-columbia"],
      ["person-zheng-he", "zh-church"],
      ["china-ming", "met-1400-1600"],
    ],
  },
  {
    from: "person-lin-zexu", to: "first-opium-war", kind: "influence",
    title: "廣州禁煙加劇中英衝突",
    explanation: "林則徐要求外商交出鴉片並承諾停賣。1839 年，收繳的鴉片在虎門銷毀。英國商人和政界人士也想擴大對華貿易，爭端終於演變成戰爭。",
    caveat: "禁煙是導火線之一，單憑林則徐的決定無法解釋整場戰爭。",
    sources: [
      ["person-lin-zexu", "lin-columbia"],
      ["first-opium-war", "nam-opium"],
      ["first-opium-war", "humen"],
    ],
  },
  {
    from: "person-lin-zexu", to: "china-qing", kind: "context",
    title: "清廷在鴉片貿易中轉向嚴禁",
    explanation: "清廷一度考慮把鴉片買賣交由官府專營，後來選擇嚴禁。1838 年，皇帝決定派林則徐到廣州禁煙。戰敗後，清廷被迫開放更多沿海口岸。",
    sources: [
      ["person-lin-zexu", "lin-columbia"],
      ["china-qing", "met-1800-1900"],
    ],
  },
  {
    from: "malacca", to: "person-mahmud-shah-malacca", kind: "influence",
    title: "馬六甲失守迫使蘇丹遷往海島",
    explanation: "1511 年，葡萄牙軍隊攻佔馬六甲，馬末沙離開都城。這位蘇丹隨後在廖內群島設立新據點，繼續抵抗佔領馬六甲港的葡萄牙人。",
    caveat: "馬六甲港失守後，馬末沙仍在別處統治到 1528 年。",
    sources: [
      ["person-mahmud-shah-malacca", "mah-openstax"],
      ["person-mahmud-shah-malacca", "mah-springer"],
      ["malacca", "museum-melaka"],
    ],
  },
  {
    from: "person-mahmud-shah-malacca", to: "southeast-asia-malacca-1511", kind: "context",
    title: "商人的反對改變蘇丹的決定",
    explanation: "馬六甲是各地商人交易的港口。馬末沙起初准許葡萄牙人設立商站，後來聽取印度和爪哇穆斯林商人的意見，轉而阻止葡萄牙人立足。",
    caveat: "港內各群體的利益不同，商人對葡萄牙人的態度也有分歧。",
    sources: [
      ["person-mahmud-shah-malacca", "mah-openstax"],
      ["southeast-asia-malacca-1511", "se-unesco-melaka-assessment"],
    ],
  },
  {
    from: "person-diponegoro", to: "southeast-asia-java-war", kind: "influence",
    title: "爪哇王子號召各界反抗殖民",
    explanation: "迪波內戈羅領導爪哇各階層民眾反抗荷蘭殖民統治，戰事延續五年。1830 年他在馬格朗被捕，流放期間寫下自傳，回憶起兵經過。",
    caveat: "他把修路穿過領地的爭議視為導火線，農民還面對關卡收費等壓力。",
    sources: [
      ["person-diponegoro", "dip-unesco"],
      ["southeast-asia-java-war", "se-unesco-java-war-dossier"],
    ],
  },
  {
    from: "person-shah-alam-ii", to: "bengal-diwani", kind: "influence",
    title: "皇帝把三地徵稅權授予公司",
    explanation: "莫臥兒皇帝沙阿・阿拉姆二世一方在布克薩爾戰敗。1765 年，他頒下敕令，讓英國東印度公司可以在孟加拉、比哈爾和奧里薩徵稅。",
    caveat: "敕令記錄正式授權，無法單憑它斷定皇帝在戰敗後是否自願。",
    sources: [
      ["person-shah-alam-ii", "shah-archive"],
      ["bengal-diwani", "banglapedia-colonial"],
    ],
  },
  {
    from: "person-shah-alam-ii", to: "south-asia-bengal-diwani", kind: "influence",
    title: "迪瓦尼授權改變地方管治",
    explanation: "沙阿・阿拉姆二世授予東印度公司的「迪瓦尼」，包括徵稅和處理民事案件。公司起初依靠本地代理人收稅，地方統治者仍保有名義上的地位。",
    caveat: "這次授權只涉及三個地區，公司的管治範圍其後才逐步擴大。",
    sources: [
      ["person-shah-alam-ii", "shah-archive"],
      ["person-shah-alam-ii", "shah-bl"],
      ["south-asia-bengal-diwani", "sa-banglapedia-colonial"],
    ],
  },
  {
    from: "south-asia-1857", to: "person-begum-hazrat-mahal", kind: "influence",
    title: "王室接管引來奧德攝政者質問",
    explanation: "1857 年起事期間，哈茲拉特・瑪哈爾代兒子管治奧德。翌年英國王室宣布接管東印度公司的統治，她發表宣言，追問英方為何不把奧德交還當地人民。",
    caveat: "她的宣言說明奧德的政治訴求，各地參與者的目標並不相同。",
    sources: [
      ["person-begum-hazrat-mahal", "beg-rct"],
      ["person-begum-hazrat-mahal", "beg-bodmin"],
      ["south-asia-1857", "sa-met-1800"],
    ],
  },
  {
    from: "person-suleiman-i", to: "west-asia-suleiman", kind: "influence",
    title: "蘇萊曼改革法律並支持建築",
    explanation: "蘇萊曼一世在位時，奧斯曼軍隊向匈牙利和伊拉克擴張。他在國內改革法律，也贊助建築工程，由宮廷建築師希南設計伊斯坦堡的蘇萊曼清真寺建築群。",
    sources: [
      ["person-suleiman-i", "sul-met-empire"],
      ["west-asia-suleiman", "wa-met-suleiman"],
    ],
  },
  {
    from: "person-askia-muhammad", to: "songhai", kind: "influence",
    title: "桑海加強控制南方黃金商路",
    explanation: "桑海在桑尼・阿里統治時已控制廷巴克圖。原為將領的阿斯基亞・穆罕默德掌權後進一步擴張領土，加強帝國對南方黃金貿易的控制。",
    sources: [
      ["person-askia-muhammad", "met-chronology"],
      ["songhai", "met-sahel"],
    ],
  },
  {
    from: "person-askia-muhammad", to: "africa-songhai", kind: "influence",
    title: "王室贊助吸引學者到廷巴克圖",
    explanation: "跨越撒哈拉的商路把廷巴克圖和北非連繫起來。阿斯基亞・穆罕默德資助伊斯蘭學者，吸引撒哈拉和北非的學者前來，城市也成為重要的求學之地。",
    sources: [
      ["person-askia-muhammad", "met-sahel"],
      ["africa-songhai", "af-songhai"],
      ["africa-songhai", "af-timbuktu"],
    ],
  },
  {
    from: "person-taytu-betul", to: "adwa", kind: "influence",
    title: "泰圖聯絡北方貴族共同抗敵",
    explanation: "意大利入侵時，孟尼利克二世的勢力主要在南方。泰圖皇后與北方貴族關係密切，協助皇帝集結各地軍隊，迎戰入侵的意大利軍。",
    caveat: "埃塞俄比亞在阿杜瓦的勝利有各地軍民的參與。",
    sources: [
      ["person-taytu-betul", "dw-taytu"],
      ["adwa", "openuni-adwa"],
    ],
  },
  {
    from: "person-taytu-betul", to: "africa-adwa", kind: "context",
    title: "戰役畫作留下泰圖皇后的身影",
    explanation: "1896 年，埃塞俄比亞在阿杜瓦擊退意大利軍隊。後來描繪這場戰役的畫家把皇帝畫在右上方，泰圖皇后則在左下方，兩人都出現在軍隊之中。",
    caveat: "泰圖曾隨軍並領導部隊，但單憑畫作不能證明她親自持械作戰。",
    sources: [
      ["person-taytu-betul", "smithsonian-painting"],
      ["person-taytu-betul", "dw-taytu"],
      ["africa-adwa", "af-adwa"],
    ],
  },
  {
    from: "person-columbus", to: "caribbean-1492", kind: "influence",
    title: "哥倫布西航抵達瓜納哈尼",
    explanation: "哥倫布得到西班牙王室支持，想向西航行到亞洲。1492 年船隊到達瓜納哈尼時，加勒比海早已有原住民往來各島，說着不同的語言。",
    caveat: "瓜納哈尼是哪一座現代島嶼，研究者仍有不同看法。",
    sources: [
      ["person-columbus", "loc-columbus"],
      ["caribbean-1492", "smithsonian-caribbean"],
      ["caribbean-1492", "loc-columbus"],
      ["caribbean-1492", "florida-landing"],
    ],
  },
  {
    from: "person-columbus", to: "americas-caribbean-contact", kind: "context",
    title: "西班牙殖民者強迫島民勞動",
    explanation: "哥倫布首航後又三度前往加勒比海。西班牙殖民者在當地建立據點，強迫原住民在礦場和種植園勞動，暴力和疾病也令許多島民喪生。",
    caveat: "加勒比海各島的經歷有別，泰諾人的後裔和文化延續至今。",
    sources: [
      ["person-columbus", "loc-columbus"],
      ["americas-caribbean-contact", "si-taino"],
    ],
  },
  {
    from: "person-columbus", to: "europe-atlantic-expansion", kind: "influence",
    title: "首航報告促成王室再度資助",
    explanation: "哥倫布的首航報告在歐洲廣泛流傳，幫他取得西班牙王室的進一步資助。西班牙人在伊斯帕尼奧拉島建立據點後，殖民活動逐步擴展到其他島嶼。",
    caveat: "後續的擴張涉及王室、殖民者與各地居民，遠航報告只是其中一環。",
    sources: [
      ["person-columbus", "loc-columbus"],
      ["person-columbus", "yale-columbus"],
      ["europe-atlantic-expansion", "eu-atlantic"],
    ],
  },
  {
    from: "person-ferdinand-de-lesseps", to: "suez", kind: "influence",
    title: "雷賽布取得開鑿運河的特許",
    explanation: "埃及總督在 1854 年准許法國外交官雷賽布籌辦公司，開鑿和經營蘇伊士運河。工程歷時十年，1869 年正式通航，船隻得以直接往來地中海和紅海。",
    sources: [
      ["person-ferdinand-de-lesseps", "cnrs-suez"],
      ["suez", "bnf-suez"],
    ],
  },
  {
    from: "person-ferdinand-de-lesseps", to: "africa-suez", kind: "context",
    title: "運河公司徵用埃及農民挖河",
    explanation: "雷賽布推動的運河工程在沙漠地區缺少人手。埃及總督建議公司徵用農民，迫使他們在烈日下挖土。後來公司才改用更多外地工人和機械。",
    caveat: "施工條件艱苦，但現存檔案不足以核實死亡總數。",
    sources: [
      ["person-ferdinand-de-lesseps", "academie-lesseps"],
      ["africa-suez", "af-suez"],
    ],
  },
  {
    from: "person-tupaia", to: "tupaia", kind: "influence",
    title: "圖帕伊亞為奮進號領航",
    explanation: "圖帕伊亞在大溪地加入庫克的「奮進號」，憑着波利尼西亞的航海知識，引領船隻前往胡阿希內和賴阿特阿，還向船員介紹島嶼的位置。",
    caveat: "他曾建議向西航行，庫克其後仍依照英國海軍命令向南走。",
    sources: [
      ["person-tupaia", "anmm-tupaia"],
      ["tupaia", "teara-tupaia"],
    ],
  },
  {
    from: "person-tupaia", to: "oceania-tupaia", kind: "exchange",
    title: "圖帕伊亞協助毛利人與船員交談",
    explanation: "「奮進號」抵達新西蘭後，圖帕伊亞用毛利人聽得懂的語言介紹船員來歷。當地人與他交談，雙方也用大溪地的樹皮布交換毛利人的物品和海產。",
    caveat: "他幫助雙方溝通，仍未能避免所有衝突。",
    sources: [
      ["person-tupaia", "anmm-tupaia"],
      ["oceania-tupaia", "oc-tupaia"],
    ],
  },
  {
    from: "person-hone-heke", to: "waitangi", kind: "context",
    title: "赫凱率先簽署懷唐伊條約",
    explanation: "1840 年二月，傳教士向霍內・赫凱保證，酋長的權力會得到保障。赫凱相信了這番話，成為當日在懷唐伊首先簽署條約的毛利酋長。",
    caveat: "資歷較深的酋長後來在他前面簽名，所以現存文件上他的名字排第四。",
    sources: [
      ["person-hone-heke", "nzh-heke"],
      ["waitangi", "tribunal-about-treaty"],
    ],
  },
  {
    from: "person-hone-heke", to: "oceania-waitangi", kind: "context",
    title: "條約的兩種文字與赫凱的抗議",
    explanation: "條約英文版寫明讓出主權，毛利文版則提到英方取得管治權。赫凱原以為酋長的權力會受保障，後來見英方加強干預毛利事務，便命人砍下旗杆抗議。",
    caveat: "審裁處對北部首批簽署者的調查結論，不能代表每位毛利領袖的理解。",
    sources: [
      ["person-hone-heke", "nzh-heke"],
      ["person-hone-heke", "waitangi-tribunal"],
      ["oceania-waitangi", "oc-waitangi"],
    ],
  },
  {
    from: "person-pakal", to: "americas-maya", kind: "context",
    title: "帕倫克的石刻記下王室興衰",
    explanation: "瑪雅人把文字刻在石頭等物件上，記下君王的統治。帕卡爾的墓室在銘文神廟下方，廟內的文字還追述了他登基前，帕倫克兩度遭到攻擊的往事。",
    caveat: "王室留下的銘文較少呈現建造神廟的工匠和普通居民的看法。",
    sources: [
      ["person-pakal", "pakal-met-essay"],
      ["person-pakal", "pakal-inah"],
      ["americas-maya", "loc-precontact"],
    ],
  },
  {
    from: "person-malintzin", to: "americas-conquest", kind: "influence",
    title: "瑪琳欽傳譯促成結盟",
    explanation: "1519 年，瑪琳欽為科爾特斯和特拉斯卡拉領袖傳譯，幫助雙方商議結盟。特拉斯卡拉人後來跟西班牙人一起圍攻墨西加首都特諾奇蒂特蘭。",
    caveat: "瑪琳欽當時受到奴役，難以從別人留下的記錄判斷她有多少選擇。",
    sources: [
      ["person-malintzin", "malintzin-aha"],
      ["person-malintzin", "malintzin-ut"],
      ["americas-conquest", "met-mexico"],
    ],
  },
  {
    from: "person-toussaint-louverture", to: "haitian-revolution", kind: "influence",
    title: "杜桑以憲法確立終身總督地位",
    explanation: "海地革命期間，杜桑・盧維杜爾掌握了聖多明戈的軍政大權。1801 年他公布憲法，確立終身總督地位。殖民地獲得更大自治權，當時仍屬法國。",
    caveat: "杜桑在 1803 年死於法國獄中，翌年由德薩林宣告海地獨立。",
    sources: [
      ["person-toussaint-louverture", "toussaint-smithsonian"],
      ["person-toussaint-louverture", "toussaint-duke"],
      ["haitian-revolution", "duke-declaration"],
    ],
  },
  {
    from: "person-toussaint-louverture", to: "americas-haiti", kind: "context",
    title: "法國廢奴與杜桑轉換陣營",
    explanation: "1791 年，聖多明戈北部受奴役的人發動起義。1794 年，法國宣布廢除殖民地的奴隸制。杜桑・盧維杜爾也在這一年從西班牙一方轉而支持法國共和政府。",
    caveat: "歷史學者對杜桑轉換陣營的確切時間和原因仍有爭論。",
    sources: [
      ["person-toussaint-louverture", "toussaint-smithsonian"],
      ["americas-haiti", "state-haiti"],
    ],
  },
  {
    from: "person-tupac-amaru-ii", to: "americas-andes-colonial", kind: "context",
    title: "安第斯起義者要求廢除強制勞役",
    explanation: "西班牙殖民政府強徵安第斯原住民到礦場工作。1780 年，圖帕克・阿馬魯二世與米凱拉等人發動起義，提出廢除輪派勞役和取消多項稅負的要求。",
    caveat: "起義者來自不同社群，對如何改變殖民統治並無一致主張。",
    sources: [
      ["person-tupac-amaru-ii", "tupac-bnp-micaela"],
      ["person-tupac-amaru-ii", "tupac-bnp-news"],
      ["americas-andes-colonial", "nmai-inka"],
    ],
  },
  {
    from: "person-harriet-tubman", to: "americas-us-civil-war", kind: "influence",
    title: "塔布曼協助數百人脫離奴役",
    explanation: "1863 年的《解放奴隸宣言》只適用於仍在叛亂的指定地區，落實還要看戰局。同年，塔布曼參與南卡羅來納州康巴希河的行動，幫助數百名受奴役者獲得自由。",
    sources: [
      ["person-harriet-tubman", "tubman-nara-bio"],
      ["americas-us-civil-war", "archives-emancipation"],
    ],
  },
];
