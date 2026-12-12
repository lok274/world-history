export const figuresAfricaEuropeOceania = [
  {
    id: "askia-muhammad",
    name: "阿斯基亞・穆罕默德",
    years: "在位約 1493–1528 年",
    region: "africa",
    summary: "他在宋海帝國擴張時，把蓋奧、學者和跨撒哈拉商路連在一起。",
    sections: [
      {
        heading: "處境",
        text: "十五世紀的西非已有發達城市和貿易網絡。尼日河沿岸的宋海在桑尼・阿里統治下控制廷巴克圖，又與撒哈拉以北的商人交換黃金、鹽和其他貨物。阿斯基亞・穆罕默德原是軍事領袖，後來建立自己的統治。他接手的並非一片等待單人開創的空白土地，而是一個已有城市、商人、學者和地方政治力量的帝國。",
        evidence: [
          { excerpt: "尼日河沿岸的宋海在桑尼・阿里統治下控制廷巴克圖", note: "大都會藝術博物館的薩赫勒展覽及西非年表都把廷巴克圖的控制權放在桑尼・阿里時期，先於阿斯基亞的統治。", sourceIds: ["met-sahel", "met-chronology"] },
          { excerpt: "阿斯基亞・穆罕默德原是軍事領袖", note: "博物館的展覽將他列為桑尼・阿里的軍事指揮者，後來建立新王朝。", sourceIds: ["met-sahel"] },
        ],
      },
      {
        heading: "行動",
        text: "阿斯基亞在 1493 年後擴大宋海的勢力，資助伊斯蘭學者，讓廷巴克圖成為更重要的宗教與知識中心。他前往麥加朝聖；返國後，蓋奧出現與他相關的泥土建築群。聯合國教科文組織把阿斯基亞墓的建造年代定為 1495 年，並指出它反映當時西非薩赫勒的建築傳統。關於他在朝聖途中如何展示財富的細節，博物館明言來自口述歷史。",
        evidence: [
          { excerpt: "阿斯基亞在 1493 年後擴大宋海的勢力，資助伊斯蘭學者", note: "大都會藝術博物館的年表記載 1493–1528 年的擴張；展覽說明他與伊斯蘭學術社群的關係。", sourceIds: ["met-chronology", "met-sahel"] },
          { excerpt: "聯合國教科文組織把阿斯基亞墓的建造年代定為 1495 年", note: "世界遺產資料提供墓葬的地點和建造年代；它不是朝聖旅程每個情節的同時代文字記錄。", sourceIds: ["unesco-tomb"], caveat: "墓葬資料與口傳的朝聖細節屬不同類型證據。" },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "蓋奧的墓葬和廷巴克圖的學術活動，讓後人看到宋海統治與宗教、貿易的關係。廷巴克圖的商人、學者和手稿保存者也塑造了這段歷史，不能只談國王。帝國在他之後仍經歷不同統治者與內部衝突，直到 1591 年摩洛哥軍隊入侵；不能把整個帝國的興衰歸功或歸咎於一人。遺址、後世文字和口述傳承各自回答不同問題。讀故事時，可把有實物支持的建築年代，和難以逐節驗證的個人傳說分開。",
        evidence: [
          { excerpt: "帝國在他之後仍經歷不同統治者與內部衝突，直到 1591 年摩洛哥軍隊入侵", note: "博物館年表和展覽都把摩洛哥入侵記於阿斯基亞統治之後，並提及宋海的內部分裂。", sourceIds: ["met-chronology", "met-sahel"] },
          { excerpt: "遺址、後世文字和口述傳承各自回答不同問題", note: "世界遺產頁直接描述建築，博物館把朝聖時顯示財富的說法標作口述歷史；兩者的證明力不同。", sourceIds: ["unesco-tomb", "met-chronology"], caveat: "口述歷史是重要材料，但不宜把細節當作已獲獨立文字證實。" },
        ],
      },
    ],
    question: {
      prompt: "關於阿斯基亞，哪種判讀最符合來源的性質？",
      options: ["墓葬年代能證明朝聖的每一個傳說情節", "墓葬年代有遺址資料，朝聖財富的細節仍要辨認口述傳承", "廷巴克圖直到 1591 年才成為宋海城市"],
      answerIndex: 1,
      explanation: "聯合國教科文組織描述 1495 年墓葬；大都會藝術博物館則把朝聖展示財富的情節標明為口述歷史。",
      sourceIds: ["unesco-tomb", "met-chronology"],
    },
    relatedEvents: [{ id: "songhai", relation: "direct" }],
    relatedMilestones: [{ id: "africa-songhai", relation: "direct" }],
    sources: [
      { id: "met-chronology", label: "大都會藝術博物館｜西非 1400–1600 年年表", url: "https://artistproject.metmuseum.org/toah/ht/08/afu.html", kind: "research", locator: "宋海 1465–1591；阿斯基亞 1493–1528" },
      { id: "met-sahel", label: "大都會藝術博物館｜薩赫勒藝術與帝國", url: "https://www.metmuseum.org/ko/exhibitions/sahel-art-empire-sahara/inside-the-exhibition", kind: "research", locator: "Songhay Empire 段落" },
      { id: "unesco-tomb", label: "聯合國教科文組織｜阿斯基亞墓", url: "https://whc.unesco.org/en/list/1139/", kind: "research", locator: "Brief synthesis" },
    ],
  },
  {
    id: "taytu-betul",
    name: "泰圖皇后",
    years: "約 19 世紀中葉–1917/1918 年",
    region: "africa",
    summary: "面對意大利入侵，她的政治網絡與戰時行動是埃塞俄比亞抵抗的一部分。",
    sections: [
      {
        heading: "處境",
        text: "十九世紀末，意大利試圖把埃塞俄比亞納入殖民勢力範圍。皇帝孟尼利克二世要調集不同地區的軍隊、物資和政治支持；皇后泰圖・貝圖爾有自己在北方貴族間的關係網絡。這種力量不等同只在宮廷旁觀。她與孟尼利克共同面對外交和軍事危機，但不同來源對她的具體建議與命令記載不一，不能把所有決策都歸於她一人。",
        evidence: [
          { excerpt: "皇后泰圖・貝圖爾有自己在北方貴族間的關係網絡", note: "英國開放大學的課程引述歷史研究，指出她的政治基礎與孟尼利克在南方的力量互補。", sourceIds: ["open-adwa"] },
          { excerpt: "意大利試圖把埃塞俄比亞納入殖民勢力範圍", note: "開放大學將阿杜瓦戰役置於意大利征服企圖和非洲殖民擴張的背景。", sourceIds: ["open-adwa"] },
        ],
      },
      {
        heading: "行動",
        text: "1895 至 1896 年的戰爭期間，泰圖隨埃塞俄比亞軍隊北上，參與戰時政治與軍中工作。阿杜瓦戰役的畫作把她畫在軍隊之中，證實後人如何記憶她，卻不能單靠畫面斷言她親手持武器作戰。1896 年 3 月 1 日，埃塞俄比亞軍隊在阿杜瓦擊敗意大利軍。勝利依靠多支地方部隊及統帥、後勤人員和戰士；泰圖的重要性應放在這個集體行動中理解。",
        evidence: [
          { excerpt: "阿杜瓦戰役的畫作把她畫在軍隊之中，證實後人如何記憶她，卻不能單靠畫面斷言她親手持武器作戰", note: "史密森尼館藏有戰役畫作；英國開放大學解釋畫作的歷史用途。德國之聲訪問歷史顧問後指出，沒有證據證明她親自持械作戰。", sourceIds: ["smithsonian-painting", "open-adwa", "dw-taytu"], caveat: "圖像是對戰役的呈現，不能直接等同戰場逐秒記錄。" },
          { excerpt: "1896 年 3 月 1 日，埃塞俄比亞軍隊在阿杜瓦擊敗意大利軍", note: "開放大學列明戰役日期與結果，並強調埃塞俄比亞的集體軍事抵抗。", sourceIds: ["open-adwa"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "阿杜瓦勝利迫使意大利放棄當時征服埃塞俄比亞內陸的計劃，埃塞俄比亞的獨立地位獲得更廣泛承認。意大利仍控制厄立特里亞，因此勝利並非整個非洲殖民統治的終結。泰圖其後仍參與政治；關於她如何影響每一道命令，現存資料包括宮廷、外交官、口述與後來的研究，立場不盡相同。連生卒年份也有異說：開放大學列 1853 至 1918 年，德國之聲則記載約 1840 或 1851 年出生、1917 年去世。她的故事提醒讀者留意被畫在畫中的人，也要問畫外有哪些軍民。",
        evidence: [
          { excerpt: "意大利仍控制厄立特里亞，因此勝利並非整個非洲殖民統治的終結", note: "開放大學明言意大利放棄征服內陸，但仍佔領厄立特里亞。", sourceIds: ["open-adwa"] },
          { excerpt: "現存資料包括宮廷、外交官、口述與後來的研究，立場不盡相同", note: "德國之聲整理她本人書信、外國外交官記錄及口述材料，並提醒畫作與文字的證明力不同。", sourceIds: ["dw-taytu"], caveat: "她的具體戰場行動在史料中仍有不同說法。" },
          { excerpt: "連生卒年份也有異說", note: "開放大學列 1853–1918 年；德國之聲列約 1840 或 1851 年出生、1917 年去世。", sourceIds: ["open-adwa", "dw-taytu"], caveat: "來源年份有分歧，頁面只標約略年代。" },
        ],
      },
    ],
    question: {
      prompt: "一幅阿杜瓦戰役畫作把泰圖畫在軍隊旁，可以直接證明甚麼？",
      options: ["她必定親手持武器參戰", "後人曾把她描繪成戰役中的重要人物", "她單獨指揮所有埃塞俄比亞部隊"],
      answerIndex: 1,
      explanation: "畫作可反映人物如何被呈現；要判斷她的實際戰場行動，仍須對照其他記錄，不能只看畫面。",
      sourceIds: ["smithsonian-painting", "open-adwa", "dw-taytu"],
    },
    relatedEvents: [{ id: "adwa", relation: "direct" }],
    relatedMilestones: [{ id: "africa-adwa", relation: "direct" }],
    sources: [
      { id: "open-adwa", label: "英國開放大學｜阿杜瓦戰役與反殖民抵抗", url: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=142149&section=2", kind: "research", locator: "Resisting colonisation 段落" },
      { id: "smithsonian-painting", label: "史密森尼學會｜阿杜瓦戰役畫作館藏", url: "https://www.si.edu/object/nmnhanthropology_8378154", kind: "primary", locator: "館藏圖像" },
      { id: "dw-taytu", label: "德國之聲｜泰圖皇后與史料", url: "https://amp.dw.com/en/taytu-betul-ethiopias-strategic-empress-african-roots/a-57010781", kind: "reference", locator: "How do we know so much about Taytu Betul? 段落" },
    ],
  },
  {
    id: "columbus",
    name: "哥倫布",
    years: "約 1451–1506 年",
    region: "europe",
    summary: "他的 1492 年航行把兩岸長期連在一起，也帶來征服與殖民。",
    sections: [
      {
        heading: "處境",
        text: "十五世紀末，歐洲的王室與商人尋找通往亞洲的海路。哥倫布向葡萄牙求助不成，後來得到卡斯蒂利亞王室支持，計劃向西航行。他對海域大小和目的地的判斷有錯，卻把船隊帶到美洲島嶼。島上原住民此前已生活與航行多個世代；把他的到來寫成「發現無人之地」會抹去他們的歷史。",
        evidence: [
          { excerpt: "哥倫布向葡萄牙求助不成，後來得到卡斯蒂利亞王室支持", note: "美國國會圖書館的展覽記錄他先在葡萄牙尋求資助，再轉往西班牙。", sourceIds: ["loc-columbus"] },
          { excerpt: "島上原住民此前已生活與航行多個世代", note: "國會圖書館的美洲原住民展覽介紹 1492 年前加勒比社群與長期居住史。", sourceIds: ["loc-americas"], caveat: "哥倫布航行是歐洲與美洲長期接觸的轉折，不是美洲歷史的起點。" },
        ],
      },
      {
        heading: "行動",
        text: "1492 年，哥倫布率船隊由西班牙出發，經大西洋抵達加勒比海。他記下所見的海岸和居民，也一直把新到的土地放進自己對亞洲的想像。常被稱為「哥倫布航海日誌」的現存文本，並不是他留下的原稿：原本和王室收到的副本都已佚失；今天主要讀到的是拉斯卡薩斯多年後根據一份副本所作的節錄及抄錄。史家因此會分辨當中的第一人稱段落與後人的摘要。",
        evidence: [
          { excerpt: "今天主要讀到的是拉斯卡薩斯多年後根據一份副本所作的節錄及抄錄", note: "倫敦國王學院的校勘說明解釋原稿、副本均已佚失，現存材料為拉斯卡薩斯的節本；美國國會圖書館亦按節本著錄。", sourceIds: ["kcl-journal", "loc-journal"], caveat: "不能把整份現存日誌都當成哥倫布親筆逐字原稿。" },
          { excerpt: "他記下所見的海岸和居民，也一直把新到的土地放進自己對亞洲的想像", note: "國王學院的文本導讀指出記錄混合觀察與對「印度」的先入想像。", sourceIds: ["kcl-journal"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "航行報告在歐洲廣為傳播，帶來後續的跨大西洋航行、貿易和殖民。對加勒比原住民而言，長期後果包括被奪取土地、暴力、強迫勞動與疾病；故事不能只停在航海冒險。哥倫布記錄、拉斯卡薩斯節本和後來的歐洲圖像主要保存殖民者的視角，不能替代原住民族的經驗。船員和島民各有不同經歷，也不能全靠船長的文字概括。閱讀他的故事時，要同時比較這些文字與美洲原住民歷史研究。",
        evidence: [
          { excerpt: "航行報告在歐洲廣為傳播", note: "美國國會圖書館指出 1492 年航行的出版報告使哥倫布在歐洲成名，並促成後續王室資助。", sourceIds: ["loc-columbus"] },
          { excerpt: "對加勒比原住民而言，長期後果包括被奪取土地、暴力、強迫勞動與疾病", note: "國會圖書館的 1492 年展覽把接觸之後的征服與原住民經驗列作核心主題。", sourceIds: ["loc-americas"], caveat: "原住民社群各有不同經歷，不能由一份歐洲人記錄概括。" },
        ],
      },
    ],
    question: {
      prompt: "現存的「哥倫布首航日誌」應怎樣閱讀？",
      options: ["把它視作保存完好的哥倫布親筆原稿", "辨認拉斯卡薩斯節錄與較接近原文的段落", "把整份文本視作 1492 年加勒比原住民自己寫的記錄"],
      answerIndex: 1,
      explanation: "原稿與王室副本已佚失；現存的是拉斯卡薩斯根據副本所作的節錄和部分抄錄。",
      sourceIds: ["kcl-journal", "loc-journal"],
    },
    relatedEvents: [{ id: "caribbean-1492", relation: "direct" }],
    relatedMilestones: [
      { id: "americas-caribbean-contact", relation: "direct" },
      { id: "europe-atlantic-expansion", relation: "direct" },
    ],
    sources: [
      { id: "loc-columbus", label: "美國國會圖書館｜哥倫布：人物與傳說", url: "https://wwws.loc.gov/exhibits/1492/columbus.html", kind: "research", locator: "Christopher Columbus: Man and Myth" },
      { id: "loc-americas", label: "美國國會圖書館｜1492 年的美洲與歐洲接觸", url: "https://wwws.loc.gov/exhibits/1492/", kind: "research", locator: "展覽概覽與美洲原住民章節" },
      { id: "kcl-journal", label: "倫敦國王學院｜首航日誌校勘導讀", url: "https://ems.kcl.ac.uk/print/b001.html", kind: "research", locator: "Las Casas's working methods；Verbatim transcription and summary" },
      { id: "loc-journal", label: "美國國會圖書館｜拉斯卡薩斯節本館藏", url: "https://www.loc.gov/item/02008207/", kind: "reference", locator: "館藏書目說明；19 世紀譯本" },
    ],
  },
  {
    id: "ferdinand-de-lesseps",
    name: "斐迪南・德・雷賽布",
    years: "1805–1894 年",
    region: "europe",
    summary: "他促成蘇伊士運河公司，運河的開通卻同時牽涉埃及勞工、債務和主權。",
    sections: [
      {
        heading: "處境",
        text: "十九世紀，歐洲往亞洲的船隻通常要繞行非洲南端。橫過埃及蘇伊士地峽、連接地中海與紅海的構想早已有之，法國與埃及的工程研究也早於雷賽布。身為法國外交官，他與埃及總督有私人關係；在英國與奧斯曼帝國尚不支持工程時，他於 1854 年取得特許，建立開鑿及經營運河的公司，經營期訂為九十九年。這項決定涉及埃及土地、財政和勞力，並非一位歐洲人單獨「發明」了通道。",
        evidence: [
          { excerpt: "法國與埃及的工程研究也早於雷賽布", note: "法國國家圖書館與法國國家科學研究中心都追溯十九世紀之前的通道構想及早期測量。", sourceIds: ["bnf-suez", "cnrs-suez"] },
          { excerpt: "他於 1854 年取得特許，建立開鑿及經營運河的公司，經營期訂為九十九年", note: "法國國家科學研究中心訪問運河史研究者，明列 1854 年特許與九十九年經營期。", sourceIds: ["cnrs-suez"] },
        ],
      },
      {
        heading: "行動",
        text: "1859 年開始施工後，運河公司使用埃及農民的徭役勞動。工人在日曬和缺水的地峽手工挖掘，條件極為艱苦；其後迫於批評和政治壓力，工程改用更多外來工人及機械。雷賽布負責推動公司和資金，但實際開鑿依靠埃及工人、其他地方的勞工和工程師。1869 年運河通航，船隻可從地中海進入紅海，縮短歐亞間一些航線。開幕的盛大場面，不能抹去建造時付出的人命與勞動。",
        evidence: [
          { excerpt: "運河公司使用埃及農民的徭役勞動", note: "法國國家科學研究中心的歷史訪談說明埃及農民曾被動員開鑿，後來才轉用其他勞工和機械。", sourceIds: ["cnrs-suez"] },
          { excerpt: "1869 年運河通航，船隻可從地中海進入紅海", note: "法國國家圖書館記錄 1869 年 11 月 17 日運河開幕，以及它連接兩海的作用。", sourceIds: ["bnf-suez"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "運河讓世界航運重組，卻沒有讓埃及自動取得對通道的完全控制。埃及承擔龐大投資，財政危機後於 1875 年把公司股份售予英國；英國又在 1882 年佔領埃及。歐洲紀念雷賽布的文字常把工程寫成技術英雄故事，讀者還須追問誰出資、誰挖掘、誰失去決策權。研究者指出施工死亡數字沒有準確檔案，常見的固定死亡總數不能當作已核實事實。把代價說清楚，比重複無法證實的數字更可靠。",
        evidence: [
          { excerpt: "埃及承擔龐大投資，財政危機後於 1875 年把公司股份售予英國；英國又在 1882 年佔領埃及", note: "法國國家圖書館和法國國家科學研究中心均記述埃及的出資、賣股及英國佔領。", sourceIds: ["bnf-suez", "cnrs-suez"] },
          { excerpt: "研究者指出施工死亡數字沒有準確檔案", note: "法國國家科學研究中心訪問的歷史學者指出，後世流傳的特定總數缺乏準確檔案支持。", sourceIds: ["cnrs-suez"], caveat: "可以確認勞動條件殘酷，卻不應把未核實的總數寫成定論。" },
        ],
      },
    ],
    question: {
      prompt: "比較兩份蘇伊士運河史料，哪個說法較有根據？",
      options: ["雷賽布一人親手開鑿運河", "工程有埃及農民徭役和其他勞工參與，常見死亡總數仍缺準確檔案", "埃及在開幕後一直完整控制運河公司"],
      answerIndex: 1,
      explanation: "法國國家科學研究中心記錄徭役、轉用外來勞工與機械，也提醒死亡數字缺準確檔案；法國國家圖書館記述埃及後來賣股和英國佔領。",
      sourceIds: ["cnrs-suez", "bnf-suez"],
    },
    relatedEvents: [{ id: "suez", relation: "direct" }],
    relatedMilestones: [{ id: "africa-suez", relation: "direct" }],
    sources: [
      { id: "cnrs-suez", label: "法國國家科學研究中心｜蘇伊士運河歷史訪談", url: "https://news.cnrs.fr/articles/the-turbulent-history-of-the-suez-canal", kind: "research", locator: "1854 年特許、施工勞動與死亡數字、1875 年賣股" },
      { id: "bnf-suez", label: "法國國家圖書館｜蘇伊士運河專題", url: "https://heritage.bnf.fr/bibliothequesorient/canal-suez", kind: "research", locator: "工程前史、1869 年開幕、埃及財政與主權" },
    ],
  },
  {
    id: "tupaia",
    name: "圖帕伊亞",
    years: "約 1724–1770 年（出生年未確定）",
    region: "oceania",
    summary: "這位波利尼西亞領航者把海路知識帶上奮進號，並協助船員與毛利人對話。",
    sections: [
      {
        heading: "處境",
        text: "圖帕伊亞出身萊阿提阿島，受訓成為祭司和觀星辨路的領航者。歐洲船隊進入太平洋之前，波利尼西亞人已用星象、海流和口傳知識往來於島嶼之間。圖帕伊亞後來移居大溪地，1769 年在那裏遇上庫克的奮進號。英國船員要測量和記錄海洋，卻對當地已有的航海知識了解有限；因此，船上的地圖不應只寫成庫克一人的成果。圖帕伊亞的出生年亦只能推算，不能當成確定日期。",
        evidence: [
          { excerpt: "圖帕伊亞出身萊阿提阿島，受訓成為祭司和觀星辨路的領航者", note: "紐西蘭人物傳記介紹他的出身及訓練；澳洲國家海事博物館亦稱他為祭司和星象領航者。", sourceIds: ["teara-tupaia", "anmm-tupaia"] },
          { excerpt: "圖帕伊亞的出生年亦只能推算", note: "紐西蘭人物傳記以班克斯於 1769 年對年齡的估算，推定約 1724 年出生，並明言年份不確定。", sourceIds: ["teara-tupaia"], caveat: "出生年是由同行者的估計反推。" },
        ],
      },
      {
        heading: "行動",
        text: "圖帕伊亞和年輕的泰亞塔加入奮進號後，他在太平洋群島間引路，又向船員說明島嶼、語言和習俗。他繪製的海圖記下七十四座島嶼的名字，展示波利尼西亞領航者掌握的廣闊海域；這不是按今天衛星座標繪成的航線圖。庫克其後按英國海軍的指令向南航行，沒有完全採納圖帕伊亞建議的向西路線。到紐西蘭時，圖帕伊亞能與毛利人交談，成為船員與當地社群之間的重要中介。",
        evidence: [
          { excerpt: "他繪製的海圖記下七十四座島嶼的名字", note: "紐西蘭人物傳記指出圖帕伊亞在地圖中口述七十四座島嶼名稱。", sourceIds: ["teara-tupaia"] },
          { excerpt: "庫克其後按英國海軍的指令向南航行，沒有完全採納圖帕伊亞建議的向西路線", note: "紐西蘭人物傳記記述兩人的航向分歧；澳洲國家海事博物館列出庫克收到的南航指令。", sourceIds: ["teara-tupaia", "anmm-tupaia"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "奮進號的航海記錄保留了圖帕伊亞的名字，卻主要由英國船員寫成。他的知識使船員能辨認島嶼，也在一些與毛利人的緊張接觸中幫助溝通；不能因此假定每次衝突都由他化解。1770 年，他與泰亞塔在巴達維亞一帶相繼去世，沒有抵達英國。讀庫克和班克斯的文字時，還要留意他們如何評價圖帕伊亞：這些是同行者的觀點，不是圖帕伊亞留下的完整自述。今日的傳記和館藏讓人重新看見他的角色，仍不能代替失去的聲音。",
        evidence: [
          { excerpt: "1770 年，他與泰亞塔在巴達維亞一帶相繼去世，沒有抵達英國", note: "紐西蘭人物傳記記下兩人在今雅加達一帶的死亡日期及葬地。", sourceIds: ["teara-tupaia"] },
          { excerpt: "這些是同行者的觀點，不是圖帕伊亞留下的完整自述", note: "傳記引用庫克與班克斯的船上記錄；它們保留他的事蹟，也顯示觀察者的殖民視角。", sourceIds: ["teara-tupaia"], caveat: "可用地圖與圖像補充英國文字，但不能據此還原他未記錄的內心想法。" },
        ],
      },
    ],
    question: {
      prompt: "圖帕伊亞的海圖與奮進號實際航向有甚麼分別？",
      options: ["海圖記下多座波利尼西亞島嶼，庫克仍按英國指令向南航行", "海圖證明圖帕伊亞決定了奮進號的全部路線", "海圖由庫克按衛星定位獨自繪製"],
      answerIndex: 0,
      explanation: "紐西蘭人物傳記記載七十四座島嶼和圖帕伊亞建議的西行路線；澳洲國家海事博物館記錄庫克須依海軍命令向南尋找大陸。",
      sourceIds: ["teara-tupaia", "anmm-tupaia"],
    },
    relatedEvents: [{ id: "tupaia", relation: "direct" }],
    relatedMilestones: [{ id: "oceania-tupaia", relation: "direct" }],
    sources: [
      { id: "teara-tupaia", label: "紐西蘭人物傳記｜圖帕伊亞", url: "https://teara.govt.nz/en/biographies/6t2/tupaia", kind: "research", locator: "The Endeavour in the Pacific；Tupaia in New Zealand；Final days" },
      { id: "anmm-tupaia", label: "澳洲國家海事博物館｜庫克與圖帕伊亞航程", url: "https://www.sea.museum/en/learn/resource/navigators/james-cook-and-tupaia/where-did-they-go", kind: "research", locator: "Life in Tahiti；The two islands of Aotearoa" },
    ],
  },
  {
    id: "hone-heke",
    name: "霍內・赫凱",
    years: "約 1807/1808–1850 年",
    region: "oceania",
    summary: "他簽署《懷唐伊條約》，其後因毛利人的權力受損而反抗英國殖民統治。",
    sections: [
      {
        heading: "處境",
        text: "霍內・赫凱是紐西蘭北部納普希族的酋長，1835 年曾簽署《獨立宣言》。英國移民、商人和傳教士日漸活躍，毛利領袖要思考如何處理與英國政府的關係。1840 年《懷唐伊條約》會議上，赫凱在聽取傳教士保證毛利酋長權力會受保障後，成為北方首先簽署的酋長。後來較資深酋長的簽名被加在他的前面，所以他的簽名在現存文件上排第四。簽署的順序，和文件上的位置，是兩件不同的事。",
        evidence: [
          { excerpt: "1835 年曾簽署《獨立宣言》", note: "紐西蘭文化與遺產部的簽署者資料列出赫凱的 1835 年簽名及相關族群。", sourceIds: ["nzh-heke-declaration"] },
          { excerpt: "他的簽名在現存文件上排第四", note: "紐西蘭文化與遺產部說明他當日先簽，但較資深酋長的簽名後來插在前面。", sourceIds: ["nzh-heke"] },
        ],
      },
      {
        heading: "行動",
        text: "條約簽訂後，赫凱看到英國政府對毛利事務的控制增加，當地經濟亦沒有如預期改善。他命人砍下科羅拉雷卡的旗杆，藉此反對英國政府的權力。旗杆曾懸掛代表毛利部落聯合的旗幟，後來改掛英國旗幟；這個變化有清楚的政治象徵。旗杆被重新豎立又再砍下，1845 年的最後一次砍伐引發英軍與部分北方毛利人的戰爭。赫凱與特魯基・卡維蒂等人並肩作戰，但各族和領袖的立場並不相同。",
        evidence: [
          { excerpt: "他命人砍下科羅拉雷卡的旗杆，藉此反對英國政府的權力", note: "紐西蘭文化與遺產部的赫凱傳記把砍旗杆解釋為對英國政府的抗議。", sourceIds: ["nzh-heke"] },
          { excerpt: "旗杆曾懸掛代表毛利部落聯合的旗幟，後來改掛英國旗幟", note: "紐西蘭文化與遺產部的簽署者資料說明旗杆由赫凱贈出，原本展示聯合部落旗，後來改掛英國旗。", sourceIds: ["nzh-heke-declaration"] },
        ],
      },
      {
        heading: "影響與史料限制",
        text: "赫凱於 1849 年致函維多利亞女王，要求恢復毛利人的旗幟及對土地的權威；他在翌年去世。2014 年，懷唐伊審裁處就北部條約簽署者作出調查結論：他們在 1840 年二月並沒有把主權讓給英國王室，而是同意分享部分權力。這是對特定地區及當時條約含義的結論，不能簡化成所有毛利人都持相同看法。赫凱的簽署與反抗不矛盾：若把條約的不同語文版本、當時的解釋和後來的殖民政策放在一起看，便能理解爭議從何而來。",
        evidence: [
          { excerpt: "赫凱於 1849 年致函維多利亞女王，要求恢復毛利人的旗幟及對土地的權威", note: "簽署者資料引用赫凱 1849 年書信，要求恢復旗幟及土地上的權威。", sourceIds: ["nzh-heke-declaration"], caveat: "網站提供書信摘錄；完整書信仍須回到檔案版本核讀。" },
          { excerpt: "他們在 1840 年二月並沒有把主權讓給英國王室，而是同意分享部分權力", note: "懷唐伊審裁處第一階段報告針對北部二月簽署者的理解，明言沒有讓出主權，但同意分享權力。", sourceIds: ["waitangi-tribunal"], caveat: "結論不等於裁定英國今天如何取得主權，也不涵蓋每一位毛利人。" },
        ],
      },
    ],
    question: {
      prompt: "赫凱首先簽署條約，但現存文件上的簽名排第四；哪個解釋符合館藏研究？",
      options: ["來源互相矛盾，兩個說法不可能同時成立", "較資深酋長的簽名後來被加入他的前面", "赫凱只簽署了 1835 年宣言，沒有簽 1840 年條約"],
      answerIndex: 1,
      explanation: "紐西蘭文化與遺產部指出，他是北方當日首位簽署的酋長；文件上的第四位，是後來插入較資深酋長簽名的結果。",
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
