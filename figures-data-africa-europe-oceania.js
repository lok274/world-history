export const figuresAfricaEuropeOceania = [
  {
    id: "askia-muhammad",
    name: "阿斯基亞・穆罕默德",
    years: "在位約 1493–1528 年",
    region: "africa",
    summary: "阿斯基亞・穆罕默德登上王位後，資助伊斯蘭學者，吸引更多人到貿易重鎮廷巴克圖求學。",
    sections: [
      {
        heading: "處境",
        text: "十五世紀，西非商人穿越撒哈拉沙漠，跟北方的商人交換黃金、鹽和其他貨物。尼日爾河沿岸的桑海帝國在桑尼・阿里統治時，已經控制了貿易重鎮廷巴克圖。\n\n阿斯基亞・穆罕默德原本是桑尼・阿里手下的將領。到他掌權時，城裏已經有商人、學者和地方領袖。這些人跟新國王一起影響着城市的發展。",
        evidence: [
          { excerpt: "尼日爾河沿岸的桑海帝國在桑尼・阿里統治時，已經控制了貿易重鎮廷巴克圖。", note: "大都會藝術博物館的展覽和年表指出，桑尼・阿里在阿斯基亞掌權前已控制廷巴克圖。", sourceIds: ["met-sahel", "met-chronology"] },
          { excerpt: "阿斯基亞・穆罕默德原本是桑尼・阿里手下的將領。", note: "博物館介紹了阿斯基亞怎樣從將領成為新王朝的建立者。", sourceIds: ["met-sahel"] },
        ],
      },
      {
        heading: "行動",
        text: "1493 年後，阿斯基亞擴大了桑海帝國的勢力，也出錢支持伊斯蘭學者。廷巴克圖吸引了撒哈拉和北非的學者，成為研究伊斯蘭教的重要城市。\n\n阿斯基亞曾到穆斯林的聖地麥加朝聖，也就是到聖地禮拜。在西非的加奧，今天仍能看到以他命名的泥土建築群。\n\n聯合國教科文組織把阿斯基亞墓的建造年份定為 1495 年。這座墓保留了西非薩赫勒地區用泥土建造大型建築的傳統。",
        evidence: [
          { excerpt: "1493 年後，阿斯基亞擴大了桑海帝國的勢力，也出錢支持伊斯蘭學者。", note: "博物館年表記載 1493 至 1528 年間的擴張，展覽也介紹阿斯基亞與伊斯蘭學者的關係。", sourceIds: ["met-chronology", "met-sahel"] },
          { excerpt: "聯合國教科文組織把阿斯基亞墓的建造年份定為 1495 年。", note: "世界遺產資料列明阿斯基亞墓的位置和建造年份。", sourceIds: ["unesco-tomb"], caveat: "墓葬資料與口傳的朝聖細節屬不同類型證據。" },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "廷巴克圖能夠傳下這麼多知識，除了有國王資助，還靠商人、學者和保存手抄書的人。\n\n阿斯基亞之後，桑海經歷了幾位統治者和內部紛爭。1591 年，摩洛哥軍隊入侵。這時距離阿斯基亞掌權已經接近一百年。\n\n那麼，阿斯基亞去麥加時如何展示財富？這些細節靠人們一代代口耳相傳，屬於口述歷史。墓葬遺址可以讓人研究當時的建築，卻無法用來核實他旅途上的每個故事。",
        evidence: [
          { excerpt: "阿斯基亞之後，桑海經歷了幾位統治者和內部紛爭。1591 年，摩洛哥軍隊入侵。", note: "博物館的年表和展覽把桑海內部分裂及摩洛哥入侵放在阿斯基亞統治之後。", sourceIds: ["met-chronology", "met-sahel"] },
          { excerpt: "這些細節靠人們一代代口耳相傳，屬於口述歷史。", note: "大都會藝術博物館說明展示財富的故事來自口述歷史。世界遺產資料則介紹墓葬建築。", sourceIds: ["unesco-tomb", "met-chronology"], caveat: "口述歷史是重要材料，但不宜把細節當作已獲獨立文字證實。" },
        ],
      },
    ],
    question: {
      prompt: "關於阿斯基亞去麥加時怎樣展示財富，博物館說這些細節來自哪裏？",
      options: ["刻在阿斯基亞墓上的旅行日記", "人們一代代傳下來的故事", "1591 年摩洛哥軍隊的記錄"],
      answerIndex: 1,
      explanation: "大都會藝術博物館把這些細節列為口述歷史。阿斯基亞墓的建造年份另有遺址資料可查，兩者要分開看。",
      sourceIds: ["unesco-tomb", "met-chronology"],
    },
    relatedEvents: [{ id: "songhai", relation: "direct" }],
    relatedMilestones: [{ id: "africa-songhai", relation: "direct" }],
    sources: [
      { id: "met-chronology", label: "大都會藝術博物館｜西非 1400–1600 年年表", url: "https://artistproject.metmuseum.org/toah/ht/08/afu.html", kind: "research", locator: "桑海 1465–1591，阿斯基亞 1493–1528" },
      { id: "met-sahel", label: "大都會藝術博物館｜薩赫勒藝術與帝國", url: "https://www.metmuseum.org/ko/exhibitions/sahel-art-empire-sahara/inside-the-exhibition", kind: "research", locator: "Songhay Empire 段落" },
      { id: "unesco-tomb", label: "聯合國教科文組織｜阿斯基亞墓", url: "https://whc.unesco.org/en/list/1139", kind: "research", locator: "Tomb of Askia 條目開首" },
    ],
  },
  {
    id: "taytu-betul",
    name: "泰圖皇后",
    years: "約 19 世紀中葉–1917/1918 年",
    region: "africa",
    summary: "泰圖皇后憑着在北方貴族中的影響力，與皇帝一起動員埃塞俄比亞各地抵抗意大利入侵。",
    sections: [
      {
        heading: "處境",
        text: "十九世紀末，埃塞俄比亞皇帝孟尼利克二世的勢力主要在南方。皇后泰圖・貝圖爾則跟北方的貴族關係密切。\n\n這些關係為何重要？當時，意大利企圖把埃塞俄比亞變成自己的殖民地。要抵抗入侵，皇帝和皇后需要爭取不同地區的支持，才能調集軍隊和物資。",
        evidence: [
          { excerpt: "皇后泰圖・貝圖爾則跟北方的貴族關係密切。", note: "英國開放大學的課程指出，泰圖在北方的人脈與孟尼利克在南方的勢力互相配合。", sourceIds: ["open-adwa"] },
          { excerpt: "意大利企圖把埃塞俄比亞變成自己的殖民地。", note: "開放大學介紹意大利征服埃塞俄比亞的企圖，以及歐洲國家在非洲的殖民擴張。", sourceIds: ["open-adwa"] },
        ],
      },
      {
        heading: "行動",
        text: "1895 至 1896 年間，泰圖隨軍北上，參與戰時政務和軍中工作。史密森尼收藏的阿杜瓦戰役畫作裏，泰圖出現在左下方。這能讓我們看出後人怎樣記住她，她曾經領軍，但是否親自持械作戰，仍然缺乏證據。\n\n1896 年 3 月 1 日，埃塞俄比亞軍隊在阿杜瓦擊敗意大利軍隊。參與這場勝仗的，還有來自各地的將領、士兵，以及負責運送糧食和其他物資的人。",
        evidence: [
          { excerpt: "史密森尼收藏的阿杜瓦戰役畫作裏，泰圖出現在左下方。", note: "史密森尼的藏品說明標出泰圖的位置。德國之聲訪問的歷史顧問指出，目前沒有證據證明泰圖親自作戰。", sourceIds: ["smithsonian-painting", "open-adwa", "dw-taytu"], caveat: "圖像是對戰役的呈現，不能直接等同戰場逐秒記錄。" },
          { excerpt: "1896 年 3 月 1 日，埃塞俄比亞軍隊在阿杜瓦擊敗意大利軍隊。", note: "開放大學列出戰役日期和結果，並介紹埃塞俄比亞各地如何合力抵抗。", sourceIds: ["open-adwa"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "戰後，意大利放棄了當時征服埃塞俄比亞內陸的計劃。更多國家承認埃塞俄比亞獨立，但意大利仍然控制着鄰近的厄立特里亞。\n\n泰圖戰後繼續參與政治。她在戰爭中到底提出過哪些建議、下過哪些命令？她的書信、外交官的記錄和口述故事各有不同的說法。\n\n就連她出生和去世的年份，各方記載也不一致。英國開放大學列出 1853 至 1918 年。德國之聲則說她約於 1840 或 1851 年出生，1917 年去世。",
        evidence: [
          { excerpt: "意大利仍然控制着鄰近的厄立特里亞。", note: "開放大學指出，意大利放棄征服內陸後仍然佔領厄立特里亞。", sourceIds: ["open-adwa"] },
          { excerpt: "她的書信、外交官的記錄和口述故事各有不同的說法。", note: "德國之聲比較了泰圖的書信、外國外交官的記錄和口述材料。", sourceIds: ["dw-taytu"], caveat: "她的具體戰場行動在史料中仍有不同說法。" },
          { excerpt: "就連她出生和去世的年份，各方記載也不一致。", note: "開放大學列出 1853 至 1918 年，德國之聲則列出約 1840 或 1851 年出生、1917 年去世。", sourceIds: ["open-adwa", "dw-taytu"], caveat: "來源年份有分歧，頁面只標約略年代。" },
        ],
      },
    ],
    question: {
      prompt: "史密森尼收藏的阿杜瓦戰役畫作，能直接告訴我們甚麼？",
      options: ["泰圖在戰場上親自作戰", "畫家在戰役場景的左下方畫了泰圖", "泰圖獨自指揮各地的軍隊"],
      answerIndex: 1,
      explanation: "畫家把泰圖放進戰役的場景，讓人看見後人怎樣記住她。她當天做過哪些事，還要查閱其他記錄。",
      sourceIds: ["smithsonian-painting", "open-adwa", "dw-taytu"],
    },
    relatedEvents: [{ id: "adwa", relation: "direct" }],
    relatedMilestones: [{ id: "africa-adwa", relation: "direct" }],
    sources: [
      { id: "open-adwa", label: "英國開放大學｜阿杜瓦戰役與反殖民抵抗", url: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=142149&section=2", kind: "research", locator: "Resisting colonisation 段落" },
      { id: "smithsonian-painting", label: "史密森尼學會｜阿杜瓦戰役畫作館藏", url: "https://www.si.edu/object/nmnhanthropology_8378154", kind: "research", locator: "館藏圖像" },
      { id: "dw-taytu", label: "德國之聲｜泰圖皇后與史料", url: "https://amp.dw.com/en/taytu-betul-ethiopias-strategic-empress-african-roots/a-57010781", kind: "reference", locator: "How do we know so much about Taytu Betul? 段落" },
    ],
  },
  {
    id: "columbus",
    name: "哥倫布",
    years: "約 1451–1506 年",
    region: "europe",
    summary: "哥倫布向西尋找亞洲航路，卻抵達了原住民世代生活的加勒比海島嶼。",
    sections: [
      {
        heading: "處境",
        text: "十五世紀末，歐洲的王室和商人都在尋找通往亞洲的海路。哥倫布想向西航行。他先向葡萄牙尋求資助，沒有成功，後來得到伊莎貝拉和斐迪南兩位君主支持。\n\n他以為自己可以向西航行到達亞洲。他的船隊抵達美洲的加勒比海島嶼時，原住民早已在這一帶生活和航行了許多代。從島民的角度來看，這是外來船隊抵達家園的故事。",
        evidence: [
          { excerpt: "他先向葡萄牙尋求資助，沒有成功，後來得到伊莎貝拉和斐迪南兩位君主支持。", note: "美國國會圖書館的展覽介紹哥倫布先在葡萄牙、後在西班牙尋求資助的經過。", sourceIds: ["loc-columbus"] },
          { excerpt: "原住民早已在這一帶生活和航行了許多代。", note: "國會圖書館的原住民展覽介紹了 1492 年前已在加勒比海生活的社群。", sourceIds: ["loc-americas", "loc-caribbean"], caveat: "哥倫布航行是歐洲與美洲長期接觸的轉折，不是美洲歷史的起點。" },
        ],
      },
      {
        heading: "行動",
        text: "1492 年，哥倫布率領船隊從西班牙出發，橫渡大西洋，抵達加勒比海。他在航海日誌裏寫了些甚麼？\n\n哥倫布回國後，伊莎貝拉女王留下日誌原稿，讓人抄了一份交還給他。這兩本後來都失傳了。今天讀到的版本主要來自拉斯卡薩斯。他多年後讀到一份抄本，節錄部分段落，把其餘內容寫成摘要。\n\n從留下來的文字可以看到，哥倫布記下了沿途的海岸和居民，仍以為自己到了亞洲一帶。他原先對亞洲的想像，也影響了他怎樣解釋眼前的事物。",
        evidence: [
          { excerpt: "今天讀到的版本主要來自拉斯卡薩斯。他多年後讀到一份抄本，節錄部分段落，把其餘內容寫成摘要。", note: "倫敦國王學院梳理原稿和抄本的去向。邁阿密大學刊載的選段附有節錄方法說明。", sourceIds: ["kcl-journal", "loc-journal"], caveat: "拉斯卡薩斯使用的是抄本，未能確定是否當年交還哥倫布的那一本。" },
          { excerpt: "哥倫布記下了沿途的海岸和居民，仍以為自己到了亞洲一帶。", note: "倫敦國王學院的導讀指出，哥倫布對目的地的預期影響了他對所見事物的描述。", sourceIds: ["kcl-journal"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "哥倫布的航行報告在歐洲廣泛流傳。此後，愈來愈多船隻往返大西洋兩岸，貿易和殖民活動隨之擴大。\n\n島民面對的改變卻很沉重。西班牙殖民者強迫加勒比海的原住民在礦場和種植園勞動。島民也受到暴力和疾病侵害。\n\n哥倫布的日誌節錄和後來的歐洲圖畫，多從歐洲人的角度講述相遇的經過。要了解不同島嶼的居民怎樣經歷這些變化，還要讀美洲原住民的歷史研究。",
        evidence: [
          { excerpt: "哥倫布的航行報告在歐洲廣泛流傳。", note: "美國國會圖書館記載航行報告出版後，哥倫布在歐洲成名，王室也繼續資助他。", sourceIds: ["loc-columbus"] },
          { excerpt: "西班牙殖民者強迫加勒比海的原住民在礦場和種植園勞動。島民也受到暴力和疾病侵害。", note: "史密森尼的泰諾人展覽手冊介紹殖民地的強迫勞動、暴力和疾病。", sourceIds: ["loc-americas", "si-taino"], caveat: "原住民社群各有不同經歷，不能由一份歐洲人記錄概括。" },
        ],
      },
    ],
    question: {
      prompt: "今天讀到的哥倫布首次航行日誌，主要是怎樣流傳下來的？",
      options: ["哥倫布的親筆原稿一直保存至今", "拉斯卡薩斯根據副本抄錄部分內容，另寫摘要", "加勒比海居民把哥倫布的口述逐字記下"],
      answerIndex: 1,
      explanation: "王室留下的原稿和交還哥倫布的抄本都已失傳。讀現存版本時，要分清楚哪些段落是拉斯卡薩斯抄下來的，哪些是他作的摘要。",
      sourceIds: ["kcl-journal", "loc-journal"],
    },
    relatedEvents: [{ id: "caribbean-1492", relation: "direct" }],
    relatedMilestones: [
      { id: "americas-caribbean-contact", relation: "direct" },
      { id: "europe-atlantic-expansion", relation: "direct" },
    ],
    sources: [
      { id: "loc-caribbean", label: "美國國會圖書館｜1492 年以前的加勒比海", url: "https://wwws.loc.gov/exhibits/1492/america.html", kind: "research", locator: "The Caribbean—Island Society" },
      { id: "si-taino", label: "史密森尼｜泰諾人的歷史與文化", url: "https://b.asp.si.edu/nk360/pdf/Taino-Gallery-Guide-English.pdf#page=2", kind: "research", locator: "Slavery 一節" },
      { id: "yale-columbus", label: "耶魯大學｜哥倫布首航報告", url: "https://pre1600ms.beinecke.library.yale.edu/docs/MS740.pdf#page=1", kind: "reference", locator: "MS 740 書目記錄，生卒年和拉丁文版" },
      { id: "loc-columbus", label: "美國國會圖書館｜哥倫布：人物與傳說", url: "https://wwws.loc.gov/exhibits/1492/columbus.html", kind: "research", locator: "Christopher Columbus: Man and Myth" },
      { id: "loc-americas", label: "美國國會圖書館｜1492 年的美洲與歐洲接觸", url: "https://wwws.loc.gov/exhibits/1492/", kind: "research", locator: "展覽概覽與美洲原住民章節" },
      { id: "kcl-journal", label: "倫敦國王學院｜首航日誌校勘導讀", url: "https://ems.kcl.ac.uk/print/b001.html", kind: "research", locator: "Las Casas's working methods；Verbatim transcription and summary" },
      { id: "loc-journal", label: "美國邁阿密大學｜哥倫布首航日誌選段", url: "https://sites.miamioh.edu/empire/files/2022/08/1492-Journal-of-Columbuss-first-voyage-to-the-Americas.pdf#page=1", kind: "reference", locator: "第一頁導言，日誌序言與拉斯卡薩斯摘要" },
    ],
  },
  {
    id: "ferdinand-de-lesseps",
    name: "斐迪南・德・雷賽布",
    years: "1805–1894 年",
    region: "europe",
    summary: "雷賽布替蘇伊士運河籌集資金，最初在烈日下動手挖河的卻是被迫服役的埃及農民。",
    sections: [
      {
        heading: "處境",
        text: "十九世紀，從歐洲到亞洲的船通常要繞過非洲南端。埃及的地中海岸和紅海之間有一條狹窄的陸地，叫蘇伊士地峽。要是把它挖通，船就能少走一大段路。\n\n早在法國外交官雷賽布推動工程之前，隨法軍到埃及的測量人員就曾研究這條路線。當時英國和奧斯曼帝國尚未支持這項工程，雷賽布卻跟埃及總督有私交。\n\n1854 年，雷賽布獲得總督特別許可，可以成立公司開鑿運河，並經營九十九年。",
        evidence: [
          { excerpt: "早在法國外交官雷賽布推動工程之前，隨法軍到埃及的測量人員就曾研究這條路線。", note: "法國國家圖書館和法國國家科學研究中心都介紹了早期構想和測量工作。", sourceIds: ["bnf-suez", "cnrs-suez"] },
          { excerpt: "1854 年，雷賽布獲得總督特別許可，可以成立公司開鑿運河，並經營九十九年。", note: "法國國家科學研究中心訪問的運河史學者列出許可年份和九十九年的經營期。", sourceIds: ["cnrs-suez"] },
        ],
      },
      {
        heading: "行動",
        text: "1859 年，工程開始。雷賽布負責籌集資金和推動公司運作。運河公司起初靠埃及農民服徭役來挖河。「徭役」是政府強制人民承擔的勞動。\n\n在缺水的地峽，農民得冒着烈日用雙手挖土。隨着批評和政治壓力增加，公司才改用更多外地工人和機械。工程師和來自各地的工人共同完成了這條運河。\n\n1869 年，蘇伊士運河通航，船隻可以從地中海直接駛入紅海。歐洲和亞洲之間的部分航程因此縮短。",
        evidence: [
          { excerpt: "運河公司起初靠埃及農民服徭役來挖河。", note: "歷史訪談介紹埃及農民服徭役的情況，以及公司後來改用其他勞工和機械的經過。", sourceIds: ["cnrs-suez"] },
          { excerpt: "1869 年，蘇伊士運河通航，船隻可以從地中海直接駛入紅海。", note: "法國國家圖書館記載運河在 1869 年 11 月 17 日開幕，連接地中海和紅海。", sourceIds: ["bnf-suez"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "運河雖然在埃及境內，誰有權決定怎樣經營它，卻一再改變。埃及投入大量資金，後來陷入財政危機，1875 年把持有的公司股份賣給英國。1882 年，英國佔領埃及。\n\n歐洲紀念雷賽布的作品常把目光集中在他一個人身上。從工人的經歷來看，這條運河還有另一筆代價。有多少人死於施工？研究者指出，現存檔案不足以核實確切的死亡總數。",
        evidence: [
          { excerpt: "埃及投入大量資金，後來陷入財政危機，1875 年把持有的公司股份賣給英國。1882 年，英國佔領埃及。", note: "法國國家圖書館和法國國家科學研究中心都記述埃及投資、賣出股份和英國佔領的經過。", sourceIds: ["bnf-suez", "cnrs-suez"] },
          { excerpt: "研究者指出，現存檔案不足以核實確切的死亡總數。", note: "法國國家科學研究中心訪問的學者指出，後來流傳的死亡總數缺少準確檔案支持。", sourceIds: ["cnrs-suez"], caveat: "可以確認勞動條件殘酷，卻不應把未核實的總數寫成定論。" },
        ],
      },
    ],
    question: {
      prompt: "有關開鑿蘇伊士運河的工人，哪些事已有記錄可查？",
      options: ["公司從開工第一天起就只用機械挖土", "埃及農民曾被迫挖河，後來也有外地工人參與", "檔案清楚列明施工期間的死亡總數"],
      answerIndex: 1,
      explanation: "歷史研究記載了農民服徭役，以及公司後來改用更多外地工人和機械的經過。至於有多少人死亡，現存檔案無法提供準確總數。",
      sourceIds: ["cnrs-suez", "bnf-suez"],
    },
    relatedEvents: [{ id: "suez", relation: "direct" }],
    relatedMilestones: [{ id: "africa-suez", relation: "direct" }],
    sources: [
      { id: "academie-lesseps", label: "法蘭西學術院｜雷賽布傳記", url: "https://www.academie-francaise.fr/les-immortels/ferdinand-de-lesseps", kind: "reference", locator: "生卒日期、外交工作和蘇伊士運河" },
      { id: "cnrs-suez", label: "法國國家科學研究中心｜蘇伊士運河歷史訪談", url: "https://news.cnrs.fr/articles/the-turbulent-history-of-the-suez-canal", kind: "research", locator: "1854 年特許、施工勞動與死亡數字、1875 年賣股" },
      { id: "bnf-suez", label: "法國國家圖書館｜蘇伊士運河專題", url: "https://heritage.bnf.fr/bibliothequesorient/canal-suez", kind: "research", locator: "工程前史、1869 年開幕、埃及財政與主權" },
    ],
  },
  {
    id: "tupaia",
    name: "圖帕伊亞",
    years: "約 1724–1770 年（出生年未確定）",
    region: "oceania",
    summary: "波利尼西亞領航員圖帕伊亞說出七十四座島嶼的名字，還幫庫克的船員跟毛利人交談。",
    sections: [
      {
        heading: "處境",
        text: "圖帕伊亞來自萊阿提阿島，受過祭司訓練，也懂得觀察星星來辨別航向。早在歐洲船隊到來前，波利尼西亞人已靠星象、海流和一代代傳下來的知識，在太平洋島嶼之間往返。\n\n圖帕伊亞後來移居大溪地。1769 年，庫克的「奮進號」來到這裏。英國船員正要測量海洋，卻很少接觸當地人累積的航海知識。\n\n圖帕伊亞當時多大了？根據同行者班克斯對他年齡的估計，傳記作者推算他約在 1724 年出生。確切年份仍然不詳。",
        evidence: [
          { excerpt: "圖帕伊亞來自萊阿提阿島，受過祭司訓練，也懂得觀察星星來辨別航向。", note: "《紐西蘭人物傳記》和澳洲國家海事博物館都提到他的祭司身分與觀星領航的本領。", sourceIds: ["teara-tupaia", "anmm-tupaia"] },
          { excerpt: "根據同行者班克斯對他年齡的估計，傳記作者推算他約在 1724 年出生。", note: "《紐西蘭人物傳記》根據班克斯在 1769 年的估計推算出生年，並說明年份未能確定。", sourceIds: ["teara-tupaia"], caveat: "出生年是由同行者的估計反推。" },
        ],
      },
      {
        heading: "行動",
        text: "圖帕伊亞跟年輕的泰亞塔一起登上「奮進號」。他為船員領航，介紹沿途的島嶼、語言和習俗。據《紐西蘭人物傳記》記載，繪製海圖時，圖帕伊亞口述了七十四座島嶼的名字。\n\n這張圖讓人看出圖帕伊亞熟悉多少地方。船實際走哪條路，卻要另看航行記錄。圖帕伊亞建議向西走，庫克後來仍聽從英國海軍的命令，轉向南方。\n\n到了紐西蘭，圖帕伊亞能跟當地毛利人交談。他在雙方關係緊張時幫忙傳話，雖然有些衝突還是無法避免。",
        evidence: [
          { excerpt: "據《紐西蘭人物傳記》記載，繪製海圖時，圖帕伊亞口述了七十四座島嶼的名字。", note: "《紐西蘭人物傳記》記載圖帕伊亞口述了海圖上七十四座島嶼的名字。", sourceIds: ["teara-tupaia", "teara-chart"] },
          { excerpt: "圖帕伊亞建議向西走，庫克後來仍聽從英國海軍的命令，轉向南方。", note: "傳記記下兩人對航向的不同看法。澳洲國家海事博物館列出英國海軍給庫克的南行命令。", sourceIds: ["teara-tupaia", "anmm-tupaia"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "1770 年，圖帕伊亞和泰亞塔在巴達維亞，也就是今天的雅加達一帶，相繼去世。兩人都沒有抵達英國。\n\n今天我們還能從庫克和班克斯的記錄中讀到圖帕伊亞的事蹟。不過，這些文字寫的是英國同行者眼中的圖帕伊亞。把記錄和海圖放在一起看，有助了解他的航海知識。至於他自己怎樣看這趟旅程，便很難說了。",
        evidence: [
          { excerpt: "1770 年，圖帕伊亞和泰亞塔在巴達維亞，也就是今天的雅加達一帶，相繼去世。", note: "《紐西蘭人物傳記》記載兩人在今天雅加達一帶去世的日期和安葬的地點。", sourceIds: ["teara-tupaia"] },
          { excerpt: "這些文字寫的是英國同行者眼中的圖帕伊亞。", note: "傳記引用了庫克和班克斯在船上的記錄。兩人都從英國航海者的角度寫下見聞。", sourceIds: ["teara-tupaia"], caveat: "可用地圖與圖像補充英國文字，但不能據此還原他未記錄的內心想法。" },
        ],
      },
    ],
    question: {
      prompt: "知道圖帕伊亞的海圖記下哪些島，能否推斷「奮進號」一定走他建議的路線？",
      options: ["不能，他建議向西，庫克後來奉命向南", "能，船隻一定依次到過圖上七十四座島", "能，船上所有航向都由圖帕伊亞決定"],
      answerIndex: 0,
      explanation: "海圖記下圖帕伊亞熟悉的島嶼。要知道船實際怎樣走，還要看航行記錄和海軍的命令，庫克後來按命令向南航行。",
      sourceIds: ["teara-tupaia", "anmm-tupaia"],
    },
    relatedEvents: [{ id: "tupaia", relation: "direct" }],
    relatedMilestones: [{ id: "oceania-tupaia", relation: "direct" }],
    sources: [
      { id: "teara-chart", label: "紐西蘭人物傳記｜圖帕伊亞海圖", url: "https://teara.govt.nz/en/map/46867/tupaias-chart", kind: "research", locator: "1769 年海圖，英國圖書館 ADD MS 21593c" },
      { id: "teara-tupaia", label: "紐西蘭人物傳記｜圖帕伊亞", url: "https://teara.govt.nz/en/biographies/6t2/tupaia", kind: "research", locator: "The Endeavour in the Pacific；Tupaia in New Zealand；Final days" },
      { id: "anmm-tupaia", label: "澳洲國家海事博物館｜庫克與圖帕伊亞航程", url: "https://www.sea.museum/en/learn/resource/navigators/james-cook-and-tupaia/where-did-they-go", kind: "research", locator: "Life in Tahiti；The two islands of Aotearoa" },
    ],
  },
  {
    id: "hone-heke",
    name: "霍內・赫凱",
    years: "約 1807/1808–1850 年",
    region: "oceania",
    summary: "霍內・赫凱率先簽了《懷唐伊條約》，幾年後為何又命人砍下懸掛英國國旗的旗杆？",
    sections: [
      {
        heading: "處境",
        text: "霍內・赫凱是紐西蘭北部納普希族的酋長，曾在 1835 年簽署《獨立宣言》。英國移民、商人和傳教士愈來愈活躍，毛利領袖要決定怎樣跟英國政府打交道。\n\n1840 年，傳教士向赫凱保證，毛利酋長的權力會受到保障。在懷唐伊的會議上，赫凱成為當天北方酋長中第一位簽署條約的人。\n\n翻開今天保存的文件，卻會看到赫凱的簽名排在第四位。原來幾位資歷較深的酋長後來把名字簽在他前面。",
        evidence: [
          { excerpt: "曾在 1835 年簽署《獨立宣言》。", note: "紐西蘭文化與遺產部列出赫凱在 1835 年的簽名及所屬族群。", sourceIds: ["nzh-heke-declaration"] },
          { excerpt: "赫凱的簽名排在第四位。", note: "文化與遺產部說明赫凱當天先簽，較資深的酋長後來才在他前面簽名。", sourceIds: ["nzh-heke"] },
        ],
      },
      {
        heading: "行動",
        text: "簽約後，赫凱看到英國政府愈來愈多地干預毛利人的事務，當地經濟也沒有如期改善。他命人砍下科羅拉雷卡的旗杆，向英國政府抗議。\n\n為何選中旗杆？赫凱贈出旗杆，原意是讓人掛起毛利部落聯合旗，後來掛的卻是英國國旗。對赫凱來說，掛哪一面旗，牽涉到誰有權作決定。\n\n旗杆一次次重新豎起，又一次次倒下。1845 年，最後一次砍旗杆引發戰爭。赫凱和特魯基・卡維蒂等人一起迎戰英軍，其他毛利領袖的立場則各有不同。",
        evidence: [
          { excerpt: "他命人砍下科羅拉雷卡的旗杆，向英國政府抗議。", note: "文化與遺產部的赫凱傳記說明，他藉着砍旗杆向英國政府抗議。", sourceIds: ["nzh-heke"] },
          { excerpt: "赫凱贈出旗杆，原意是讓人掛起毛利部落聯合旗，後來掛的卻是英國國旗。", note: "簽署者資料記載，赫凱贈出旗杆是為了懸掛部落聯合旗，看到英國國旗時深感失望。", sourceIds: ["nzh-heke-declaration"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "1849 年，赫凱寫信給維多利亞女王，要求恢復毛利人的旗幟，以及毛利人對土地的管治權。他在翌年去世。\n\n簽了條約，是否就把最高統治權，也就是「主權」，交給了英國王室？2014 年，負責調查條約爭議的懷唐伊審裁處發表報告。\n\n報告指出，1840 年二月在北部簽約的酋長同意分享部分權力，並沒有同意交出主權。這有助解釋赫凱為何簽約後仍然抗議。至於其他地區的毛利人怎樣理解條約，要另外考察。",
        evidence: [
          { excerpt: "1849 年，赫凱寫信給維多利亞女王，要求恢復毛利人的旗幟，以及毛利人對土地的管治權。", note: "簽署者資料引用赫凱 1849 年的書信，提及恢復旗幟和土地管治權的要求。", sourceIds: ["nzh-heke-declaration"], caveat: "網站提供書信摘錄，要了解全文可參閱頁下注明的檔案。" },
          { excerpt: "1840 年二月在北部簽約的酋長同意分享部分權力，並沒有同意交出主權。", note: "懷唐伊審裁處第一階段報告討論的是 1840 年二月在北部簽約的人如何理解條約。", sourceIds: ["waitangi-tribunal"], caveat: "結論不等於裁定英國今天如何取得主權，也不涵蓋每一位毛利人。" },
        ],
      },
    ],
    question: {
      prompt: "赫凱最先簽約，為何他的簽名在文件上排第四？",
      options: ["他後來撤回簽名，又重新簽了一次", "幾位資歷較深的酋長後來簽在他前面", "他簽的是《獨立宣言》，沒有簽過這份條約"],
      answerIndex: 1,
      explanation: "紐西蘭文化與遺產部記載，赫凱當天先簽字，其他酋長後來才把名字加在他前面。簽名的位置跟簽署的先後可以不同。",
      sourceIds: ["nzh-heke", "nzh-heke-declaration"],
    },
    relatedEvents: [{ id: "waitangi", relation: "direct" }],
    relatedMilestones: [{ id: "oceania-waitangi", relation: "direct" }],
    sources: [
      { id: "nzh-heke", label: "紐西蘭文化與遺產部｜霍內・赫凱", url: "https://nzhistory.govt.nz/people/hone-heke", kind: "research", locator: "簽署次序與砍旗杆" },
      { id: "nzh-heke-declaration", label: "紐西蘭文化與遺產部｜赫凱的獨立宣言簽名與書信", url: "https://nzhistory.govt.nz/politics/declaration/signatory/h%C5%8Dne-wiremu-heke-p%C5%8Dkai", kind: "research", locator: "1835 年簽名、1849 年書信摘錄" },
      { id: "waitangi-tribunal", label: "懷唐伊審裁處｜北部條約調查第一階段", url: "https://waitangitribunal.govt.nz/en/news/report-on-stage-1-of-the-te-paparahi-o-te-raki-inquiry-released", kind: "research", locator: "Treaty Signatories Did Not Cede Sovereignty in February 1840" },
    ],
  },
];
