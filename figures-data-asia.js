// 人物故事：敘述為原創概述；每段可核對的主張均連到下列館藏、檔案或研究。
export const figuresAsia = [
  {
    id: 'fu-hao',
    name: '婦好',
    years: '約公元前13世紀',
    region: 'east-asia',
    summary: '從甲骨卜辭與殷墟墓葬，重建一位商代王室女性的軍事、祭祀與家族角色。',
    sections: [
      {
        heading: '處境',
        text: '商代晚期的安陽王都，留下大量用於占卜的龜甲和獸骨。婦好是武丁的配偶；我們今天認識她，不是因為一部完整傳記，而是因為王室占卜記錄與墓葬能互相參照。中央研究院展示的一片龜甲，記下武丁詢問婦好生育的卜問。這讓我們看見王室關注她的生活，卻不能由此推斷她當時的感受。',
        evidence: [
          { excerpt: '中央研究院展示的一片龜甲，記下武丁詢問婦好生育的卜問。', note: '史語所展品「丙編247」說明此卜問涉及武丁配偶婦好生育。', sourceIds: ['fu-oracle'] },
          { excerpt: '王室占卜記錄與墓葬能互相參照。', note: '華盛頓大學教材以甲骨文字和婦好墓隨葬品共同說明其生平。', sourceIds: ['fu-uw'] }
        ]
      },
      {
        heading: '行動',
        text: '甲骨卜辭提到婦好參與多次軍事行動，也主持重要祭祀，並掌管自己的領地。她的角色因此超出「王的妻子」這個單一稱呼。軍事指揮、宗教儀式和土地管理在當時都與王權相連；但記錄沒有逐日交代她如何下令、如何與其他人協作。讀這些材料時，可以確認她曾進入權力運作，不能把現代小說式的內心獨白當作史實。',
        evidence: [
          { excerpt: '甲骨卜辭提到婦好參與多次軍事行動，也主持重要祭祀，並掌管自己的領地。', note: '華盛頓大學中國文明教材列出軍事、祭祀與領地三項角色。', sourceIds: ['fu-uw'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '婦好墓未遭盜掘，出土青銅器、玉器與武器，使研究者能把文字中的人物放回物質世界。墓中也有人殉與動物遺骸，提醒我們王室權力伴隨暴力，不能只用「女將軍」的英雄形象概括商代社會。墓葬反映的是精英的葬儀安排；卜辭反映王室要問的問題。兩種資料都珍貴，卻不足以代表普通人的經驗，也不能證明每一件隨葬武器都由婦好親自使用。',
        evidence: [
          { excerpt: '婦好墓未遭盜掘，出土青銅器、玉器與武器', note: '華盛頓大學教材記錄完整墓葬及器物種類。', sourceIds: ['fu-uw'] },
          { excerpt: '墓中也有人殉與動物遺骸', note: '同一墓葬教材記載墓內人與犬遺骸；以此提醒讀者留意制度背景。', sourceIds: ['fu-uw'], caveat: '遺骸可證明葬儀中的死亡，不足以重建每名死者的身分與經歷。' }
        ]
      }
    ],
    question: {
      prompt: '從現存甲骨和墓葬，哪一個結論最有根據？',
      options: ['婦好同時與軍事、祭祀和王室生活有關', '墓中每件武器都由婦好在戰場使用', '卜辭完整記下婦好一生的想法'],
      answerIndex: 0,
      explanation: '甲骨記錄她參與軍事與祭祀，亦有關於生育的卜問；器物與卜辭都無法證明她每件兵器的用途或全部內心想法。',
      sourceIds: ['fu-uw', 'fu-oracle']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'china-shang', relation: 'direct' }],
    sources: [
      { id: 'fu-uw', label: '華盛頓大學《中國文明》：商代婦好墓', url: 'https://depts.washington.edu/chinaciv/tg/tarchae.pdf#page=13', kind: 'research', locator: 'Ancient Tombs，The Shang Tomb of Fu Hao' },
      { id: 'fu-oracle', label: '中央研究院史語所：婦好生育甲骨卜辭', url: 'https://museum.sinica.edu.tw/exhibitions/21/?item=21&lang=en', kind: 'primary', locator: 'Oracle Bone (Turtle Plastron) Ping-pien 247' }
    ]
  },
  {
    id: 'zheng-he',
    name: '鄭和',
    years: '遠航活動：1405–1433',
    region: 'east-asia',
    summary: '明代遠航的組織者與指揮者；他的航程也建立在既有印度洋貿易網絡之上。',
    sections: [
      {
        heading: '處境',
        text: '明初朝廷在永樂年間派鄭和主持往「西洋」的大規模出使。出航動機仍有爭論；展示明廷權力、招徠朝貢與促進貿易，都是研究者提出的解釋，不能當成已證實的單一目的。當時的東南亞與印度洋早有中國、印度和穆斯林商人往來，沿海港口並不是等船隊抵達才開始互通。這個背景很重要：鄭和的船隊帶著國家資源進入已有的航路與交易關係，所到之處也各有自己的政權、商人與利益。把航海故事寫成一個人「發現」全部港口，會抹去這些人的歷史。',
        evidence: [
          { excerpt: '明初朝廷在永樂年間派鄭和主持往「西洋」的大規模出使。', note: '哥倫比亞大學及劍橋耶穌學院資料均確認永樂年間鄭和受命主持航行。', sourceIds: ['zh-columbia', 'zh-church'] },
          { excerpt: '出航動機仍有爭論；展示明廷權力、招徠朝貢與促進貿易，都是研究者提出的解釋', note: '劍橋耶穌學院記錄歷史學者 Sally Church 的判斷：動機仍不清楚，招徠朝貢以鞏固皇帝形象及促進貿易只是可能的解釋。', sourceIds: ['zh-church'], caveat: '勿把明廷遠航的單一動機寫成已證實事實。' },
          { excerpt: '當時的東南亞與印度洋早有中國、印度和穆斯林商人往來', note: '哥倫比亞大學同頁「Preparing the Fleet」記述既有跨海貿易網。', sourceIds: ['zh-columbia'] }
        ]
      },
      {
        heading: '行動',
        text: '1405 至 1433 年，明廷先後派出七次大規模遠航。船隊經東南亞、印度西南岸，後來到達波斯灣、紅海入口及東非海岸；有人負責航行，也有醫療、外交和其他專業人員。鄭和親自指揮多次航程，但第二次是由他籌辦、未親自領航。航線播放把多次旅程合併成一條可看的路，適合認識方向，不能誤以為同一艘船在一次航行中到齊所有地點。',
        evidence: [
          { excerpt: '1405 至 1433 年，明廷先後派出七次大規模遠航。', note: '哥倫比亞大學逐次列出七次出使的年代與到訪區域。', sourceIds: ['zh-columbia'] },
          { excerpt: '第二次是由他籌辦、未親自領航。', note: '哥倫比亞大學「The Seven Voyages」明確區分第二次籌辦與親自指揮。', sourceIds: ['zh-columbia'], caveat: '「七次下西洋」指明廷系列遠航，不等於鄭和親自登上每次船隊。' }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '這些出使把明廷的外交接觸推向印度洋多個港口，也帶回使節和貨物。它顯示國家能暫時集中大量人力與船隻，卻不代表中國從此持續統治所訪各地。現存敘述以朝廷行動和著名指揮者為中心，沿途居民如何看待船隊，需要與當地文獻及考古證據對讀。航行中發生的衝突也不能從故事刪掉；它們提醒我們外交、貿易和武力可能同時出現。大都會藝術博物館的一幅長頸鹿畫屬清代作品，回望的是明廷在 1414 年收到長頸鹿的事；後世畫作並非當年的現場速寫。',
        evidence: [
          { excerpt: '也帶回使節和貨物。', note: '哥倫比亞大學記述多名使節隨船隊返明廷；同頁列出交換貨品。', sourceIds: ['zh-columbia'] },
          { excerpt: '航行中發生的衝突也不能從故事刪掉', note: '哥倫比亞大學記述蘇門答臘及錫蘭等地的軍事衝突。', sourceIds: ['zh-columbia'] },
          { excerpt: '大都會藝術博物館的一幅長頸鹿畫屬清代作品，回望的是明廷在 1414 年收到長頸鹿的事', note: '博物館館藏標明畫作屬清代，並說明 1414 年長頸鹿進貢的明代背景。', sourceIds: ['zh-met'], caveat: '畫作的製作年代晚於遠航，不能視作當年目擊圖像。' }
        ]
      }
    ],
    question: {
      prompt: '讀完七次遠航的資料，哪一項說法最準確？',
      options: ['七次遠航都是同一艘船完成', '鄭和籌辦了第二次遠航，但沒有親自領航', '鄭和的船隊首次建立印度洋航路'],
      answerIndex: 1,
      explanation: '哥倫比亞大學逐次記載遠航，特別指出第二次由鄭和籌辦而未親自帶隊；印度洋商路早已存在。',
      sourceIds: ['zh-columbia']
    },
    relatedEvents: [{ id: 'zheng-he', relation: 'direct' }],
    relatedMilestones: [{ id: 'china-ming', relation: 'direct' }],
    sources: [
      { id: 'zh-columbia', label: '哥倫比亞大學 Asia for Educators：明代遠航', url: 'https://afe.easia.columbia.edu/special/china_1000ce_mingvoyages.htm', kind: 'research', locator: 'Preparing the Fleet；The Seven Voyages' },
      { id: 'zh-church', label: '劍橋耶穌學院：Sally Church 談鄭和遠航的證據與疑問', url: 'https://www.jesus.cam.ac.uk/articles/what-we-know-and-what-we-dont-know-about-zheng-hes-voyages', kind: 'research', locator: '講座摘要，關於出航動機的段落' },
      { id: 'zh-met', label: '大都會藝術博物館：清代長頸鹿畫與鄭和遠航', url: 'https://www.metmuseum.org/art/collection/search/51649', kind: 'primary', locator: 'Giraffe with Two Keepers，館藏及策展說明' }
    ]
  },
  {
    id: 'lin-zexu',
    name: '林則徐',
    years: '1785–1850',
    region: 'east-asia',
    summary: '以禁煙行動與致英國君主的書信，理解清廷、鴉片貿易與戰爭前夕的衝突。',
    sections: [
      {
        heading: '處境',
        text: '十九世紀初，英國商人從印度輸入鴉片，中國官員面對走私、成癮與白銀外流等問題。清廷內部也曾討論如何處理，並非一開始便只有一種主張。1838 年，皇帝決定派林則徐到廣州處理鴉片貿易。這份任務把他放在兩套權力之間：清朝希望執行禁令，外國商人和英國政府則關注貿易與在華權利。理解這個局面，才能看清他的行動為何引發國際爭端。',
        evidence: [
          { excerpt: '清廷內部也曾討論如何處理，並非一開始便只有一種主張。', note: '哥倫比亞大學教材記載清廷曾討論合法化與專賣等方案。', sourceIds: ['lin-columbia'] },
          { excerpt: '1838 年，皇帝決定派林則徐到廣州處理鴉片貿易。', note: '哥倫比亞大學教材列出派遣決定與地點。', sourceIds: ['lin-columbia'] }
        ]
      },
      {
        heading: '行動',
        text: '林則徐在廣州推動禁煙，要求交出外商存放的鴉片，也要求商人承諾不再販賣。他給維多利亞女王的書信，批評鴉片商人為自身利潤傷害中國人，並請英方制止。這封信讓讀者直接看到清朝官員如何表述立場；它不是英國政府已接受要求的證據。外商交出的鴉片被銷毀，相關爭議與後續軍事衝突相連，但戰爭也涉及更廣的貿易和外交矛盾。',
        evidence: [
          { excerpt: '要求交出外商存放的鴉片，也要求商人承諾不再販賣。', note: '哥倫比亞大學教材敘述林則徐向外商提出的兩項要求。', sourceIds: ['lin-columbia'] },
          { excerpt: '他給維多利亞女王的書信，批評鴉片商人為自身利潤傷害中國人', note: 'UCLA 刊載書信節錄，明確保留了對走私與獲利的譴責。', sourceIds: ['lin-letter'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '第一次鴉片戰爭以清廷失利和 1842 年《南京條約》告終，不能把整場戰爭的責任簡化成林則徐一人的決定。更要小心一個流行畫面：女王讀完他的信，然後親自拒絕。UCLA 所載資料指出，多數研究者不認為書信曾送達女王。可以肯定的是信的內容與清方的抗議立場；收件人是否看到、看到後如何想，史料並未證實。',
        evidence: [
          { excerpt: '第一次鴉片戰爭以清廷失利和 1842 年《南京條約》告終', note: '哥倫比亞大學教材說明戰爭結局及南京條約。', sourceIds: ['lin-columbia'] },
          { excerpt: '多數研究者不認為書信曾送達女王。', note: 'UCLA 轉載書信時特別指出，多數學者不相信信曾送達。', sourceIds: ['lin-letter'], caveat: '書信存在與送達收信人是兩個不同的史實主張。' }
        ]
      }
    ],
    question: {
      prompt: '關於林則徐致維多利亞女王的信，哪項可以由史料支持？',
      options: ['女王收到後立即親筆拒絕禁煙要求', '信中表示清廷已准許外商販賣鴉片', '它表達清方對鴉片貿易的抗議，但未能證實女王收到'],
      answerIndex: 2,
      explanation: '信的內容可讀；UCLA 明確提示多數研究者不相信它送達女王，因此不能虛構女王的回應。',
      sourceIds: ['lin-letter', 'lin-columbia']
    },
    relatedEvents: [{ id: 'first-opium-war', relation: 'direct' }],
    relatedMilestones: [{ id: 'china-qing', relation: 'direct' }],
    sources: [
      { id: 'lin-columbia', label: '哥倫比亞大學 Asia for Educators：鴉片戰爭', url: 'https://afe.easia.columbia.edu/special/china_1750_opium.htm', kind: 'research', locator: 'Reading for Students；Lin Zexu' },
      { id: 'lin-letter', label: 'UCLA 國際學院：林則徐致維多利亞女王書信節錄', url: 'https://international.ucla.edu/institute/article/18422', kind: 'primary', locator: '書信節錄及編者導言；英文轉譯' }
    ]
  },
  {
    id: 'mahmud-shah-malacca',
    name: '馬末沙',
    years: '？–1528',
    region: 'southeast-asia',
    summary: '馬六甲港失守後仍延續抗爭的蘇丹；港口與政權的命運並非同一回事。',
    sections: [
      {
        heading: '處境',
        text: '馬六甲位於印度洋與南海之間的海峽，十五世紀已是商人往來的港口。當葡萄牙船隊來到時，馬末沙統治的是一個由不同語言、宗教和商業網絡交織的蘇丹國。1509 年起，葡萄牙人前來尋求建立貿易據點，當地商人與朝廷對此並非一致贊成。後來的人若只把衝突說成「東方對西方」，就會忽略港口內各群體的選擇和彼此競爭。',
        evidence: [
          { excerpt: '馬六甲位於印度洋與南海之間的海峽，十五世紀已是商人往來的港口。', note: 'OpenStax 說明海峽位置及馬六甲的商貿地位。', sourceIds: ['mah-openstax'] },
          { excerpt: '當地商人與朝廷對此並非一致贊成。', note: 'OpenStax 記述古吉拉特等商人反對與葡萄牙交易，宮廷內存在不同態度。', sourceIds: ['mah-openstax'] }
        ]
      },
      {
        heading: '行動',
        text: '1511 年，阿方索・德・阿爾布克爾克率葡萄牙軍隊進攻馬六甲。港口失守後，馬末沙離開都城；他沒有因此立即退出政治舞台，而是在廖內群島一帶建立新據點，繼續向葡萄牙控制的港口發動攻擊。他的兒子後來也從柔佛與霹靂延續對抗。這段經歷把「失去城池」與「整個國家即刻消失」分開，也讓我們看到海上政權可以轉移中心。',
        evidence: [
          { excerpt: '港口失守後，馬末沙離開都城；他沒有因此立即退出政治舞台，而是在廖內群島一帶建立新據點', note: 'OpenStax 敘述 1511 年失守後，馬末沙在廖內群島建立基地。', sourceIds: ['mah-openstax'] },
          { excerpt: '他的兒子後來也從柔佛與霹靂延續對抗。', note: 'OpenStax 記述馬末沙死後其子繼續攻擊葡萄牙人。', sourceIds: ['mah-openstax'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '葡萄牙掌握了馬六甲港與重要貿易通道，卻沒有在 1511 年消滅整個蘇丹國；研究者指出，馬末沙在別處繼續統治至 1528 年。部分商人改往柔佛或亞齊做生意，港口權力與航線因此重新分配。今天重述這段故事，既不能把他寫成毫無選擇的受害者，也不能只按葡萄牙勝利者的視角評價。關於誰支持哪一方，要對照葡萄牙記載、馬來史料與後來研究。',
        evidence: [
          { excerpt: '葡萄牙掌握了馬六甲港與重要貿易通道，卻沒有在 1511 年消滅整個蘇丹國', note: 'Springer 開放研究章節明確區分佔領港口與推翻蘇丹國。', sourceIds: ['mah-springer'], caveat: '馬六甲作為港口失守，不等於馬來政權或其網絡在同年終結。' },
          { excerpt: '部分商人改往柔佛或亞齊做生意', note: 'OpenStax 記錄一些穆斯林商人避開葡萄牙控制的港口。', sourceIds: ['mah-openstax'] }
        ]
      }
    ],
    question: {
      prompt: '1511 年馬六甲港失守後，哪一項最符合研究資料？',
      options: ['馬末沙當天去世，蘇丹國隨即消失', '馬末沙移到廖內群島一帶，蘇丹國仍延續', '葡萄牙從未控制馬六甲港'],
      answerIndex: 1,
      explanation: 'OpenStax 與研究章節都區分港口失守和蘇丹國的延續；馬末沙繼續從其他據點與葡萄牙對抗。',
      sourceIds: ['mah-openstax', 'mah-springer']
    },
    relatedEvents: [{ id: 'malacca', relation: 'direct' }],
    relatedMilestones: [{ id: 'southeast-asia-malacca-1511', relation: 'direct' }],
    sources: [
      { id: 'mah-openstax', label: 'OpenStax《世界史》：馬六甲蘇丹國', url: 'https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate', kind: 'research', locator: 'European Malacca' },
      { id: 'mah-springer', label: 'Springer：葡萄牙時期馬六甲的跨文化研究', url: 'https://link.springer.com/chapter/10.1007/978-981-96-3608-2_16', kind: 'research', locator: '第 16.3 節，關於港口與蘇丹國的區分' }
    ]
  },
  {
    id: 'diponegoro',
    name: '迪波內戈羅',
    years: '1785–1855',
    region: 'southeast-asia',
    summary: '爪哇戰爭領袖在失敗與流放中留下自傳，讓我們比較親歷者記憶與殖民檔案。',
    sections: [
      {
        heading: '處境',
        text: '迪波內戈羅出身日惹王室，經歷荷蘭殖民勢力與爪哇宮廷關係變動的年代。聯合國教科文組織保存的申報資料指出，戰前的關卡收費等措施造成農民不滿；他的自傳也把修築道路穿過自己土地的爭議寫成戰爭導火線。這些原因涉及政治、土地、經濟和宗教，不宜濃縮成一件私怨。從他的故事進入爪哇史，應同時看到宮廷人物與日常承受稅費的居民。',
        evidence: [
          { excerpt: '戰前的關卡收費等措施造成農民不滿', note: 'UNESCO《迪波內戈羅編年史》申報資料討論收費關卡及農民困境。', sourceIds: ['dip-nomination'] },
          { excerpt: '他的自傳也把修築道路穿過自己土地的爭議寫成戰爭導火線。', note: 'UNESCO 申報資料指出，自傳將道路劃界列為直接起因。', sourceIds: ['dip-nomination'], caveat: '這是當事人自傳中的因果敘述，需與其他史料對照。' }
        ]
      },
      {
        heading: '行動',
        text: '他領導的爪哇戰爭從 1825 年持續至 1830 年，動員社會不同群體反抗荷蘭殖民政權。1830 年，他在馬格朗被拘捕，之後遭流放；戰爭也隨之結束。這不是一條單線的勝利故事：軍事抵抗、地方支持、殖民軍反擊和談判都在其中。若只看荷蘭軍事記錄，容易把他簡化成「叛亂者」；若只看後來的民族英雄稱號，也會忽略戰爭對當時人的代價。',
        evidence: [
          { excerpt: '他領導的爪哇戰爭從 1825 年持續至 1830 年', note: 'UNESCO 申報文件列出戰爭年份並稱他為領袖。', sourceIds: ['dip-nomination'] },
          { excerpt: '1830 年，他在馬格朗被拘捕，之後遭流放', note: 'UNESCO 申報文件記錄拘捕及流放經過。', sourceIds: ['dip-nomination'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '被流放後，迪波內戈羅於 1831 至 1832 年在北蘇拉威西寫下《迪波內戈羅編年史》。這份以爪哇語寫成的自傳，保留了當事人對地方、信仰和戰爭的理解，是罕見的第一人稱材料。可是自傳是事後追述，也有作者自己的立場；不能把每句話當成毫無選擇的現場紀錄。與殖民檔案並讀，才能看清不同人如何描述同一場戰爭。',
        evidence: [
          { excerpt: '迪波內戈羅於 1831 至 1832 年在北蘇拉威西寫下《迪波內戈羅編年史》。', note: 'UNESCO 世界記憶名錄頁面載明自傳的寫作時間和流放地。', sourceIds: ['dip-unesco'] },
          { excerpt: '這份以爪哇語寫成的自傳，保留了當事人對地方、信仰和戰爭的理解', note: 'UNESCO 名錄稱其為個人記錄，申報文件討論爪哇語寫作及其內容。', sourceIds: ['dip-unesco', 'dip-nomination'], caveat: '自傳提供親歷者視角，仍需與別種檔案互相核對。' }
        ]
      }
    ],
    question: {
      prompt: '為甚麼《迪波內戈羅編年史》重要，但仍要與其他資料對讀？',
      options: ['它是荷蘭政府逐日記錄的唯一戰報', '它在戰爭開始前就預言了每場戰役', '它是流放中寫成的親歷者自傳，帶有事後回憶與個人視角'],
      answerIndex: 2,
      explanation: 'UNESCO 把它列為流放期間寫成的自傳；第一人稱材料珍貴，但並非不帶立場的即時全景紀錄。',
      sourceIds: ['dip-unesco', 'dip-nomination']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'southeast-asia-java-war', relation: 'direct' }],
    sources: [
      { id: 'dip-unesco', label: 'UNESCO 世界記憶名錄：《迪波內戈羅編年史》', url: 'https://www.unesco.org/en/memory-world/babad-diponegoro-or-autobiographical-chronicle-prince-diponegoro-1785-1855-javanese-nobleman', kind: 'reference', locator: '名錄頁，原稿說明及館藏位置' },
      { id: 'dip-nomination', label: 'UNESCO 世界記憶名錄申報文件', url: 'https://media.unesco.org/sites/default/files/webform/mow001/indonesia_netherlands_babad_diponegoro.pdf', kind: 'research', locator: '第 1–2、10–11 頁；由印尼與荷蘭機構提交' }
    ]
  },
  {
    id: 'shah-alam-ii',
    name: '沙阿・阿拉姆二世',
    years: '在位1759–1806',
    region: 'south-asia',
    summary: '從 1765 年的敕令看莫臥兒皇帝與東印度公司之間的財政權轉移。',
    sections: [
      {
        heading: '處境',
        text: '十八世紀的莫臥兒皇帝仍保有皇帝名號，但各地權力並不全由德里直接掌握。東印度公司已從貿易組織變成擁有軍隊與領地的勢力。1764 年布克薩爾戰役中，公司軍擊敗包括沙阿・阿拉姆二世在內的聯軍。戰後的政治談判，因此發生在軍事力量明顯不對等的局面下。理解這個背景，比把皇帝簡單說成「自願把印度送人」更接近資料能支持的範圍。',
        evidence: [
          { excerpt: '1764 年布克薩爾戰役中，公司軍擊敗包括沙阿・阿拉姆二世在內的聯軍。', note: 'OpenStax《世界史》記述皇帝一方在布克薩爾戰敗；此處不推定皇帝親自指揮。', sourceIds: ['shah-openstax'] },
          { excerpt: '東印度公司已從貿易組織變成擁有軍隊與領地的勢力。', note: 'OpenStax 說明公司軍事勝利後領地與稅收權擴張。', sourceIds: ['shah-openstax'] }
        ]
      },
      {
        heading: '行動',
        text: '印度國家檔案館保存一份英文抄本，標明沙阿・阿拉姆二世於 1765 年 8 月 12 日頒發敕令，把孟加拉、比哈爾和奧里薩的「迪瓦尼」授予東印度公司。迪瓦尼涉及徵收收入與民事司法權，是財政與治理的核心。這份文件比後世一句「英國征服印度」更具體：它指出權力轉移的形式、時間與涉及地區。可是它是英文抄本，讀者仍應留意轉錄與翻譯的層次。',
        evidence: [
          { excerpt: '1765 年 8 月 12 日頒發敕令，把孟加拉、比哈爾和奧里薩的「迪瓦尼」授予東印度公司。', note: '印度國家檔案館列出 1765 年敕令英文抄本及三個地區。', sourceIds: ['shah-archive'] },
          { excerpt: '迪瓦尼涉及徵收收入與民事司法權', note: '英國圖書館檔案目錄把該授權解釋為徵收收入與管理民事司法。', sourceIds: ['shah-bl'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '取得迪瓦尼後，公司可從孟加拉的稅收取得龐大財力，日後繼續擴張在南亞的力量。對沙阿・阿拉姆二世來說，皇帝名義仍在，實際控制卻受制於戰敗與公司軍力。文件能證明正式授權，不能單憑它讀出皇帝的私下意願，也不能說整個印度在 1765 年同時落入公司直接統治。英國圖書館還指出，後來的授權儀式畫作把場景畫成宮廷，實際事件卻在克萊夫的營帳發生。讀圖像與地圖時，應區分紀念畫、稅收權、軍事影響和直接行政統治。',
        evidence: [
          { excerpt: '公司可從孟加拉的稅收取得龐大財力，日後繼續擴張在南亞的力量。', note: 'OpenStax 記述稅收帶來的財富及公司其後擴張。', sourceIds: ['shah-openstax'] },
          { excerpt: '不能說整個印度在 1765 年同時落入公司直接統治。', note: 'OpenStax 的 1765 年控制範圍地圖顯示當時公司控制並未覆蓋全印度。', sourceIds: ['shah-openstax'], caveat: '1765 年敕令主要涉及孟加拉、比哈爾與奧里薩的迪瓦尼。' },
          { excerpt: '後來的授權儀式畫作把場景畫成宮廷，實際事件卻在克萊夫的營帳發生。', note: '英國圖書館畫作目錄說明此宮廷場景為後來的想像，授權實際發生在帳篷內。', sourceIds: ['shah-bl'], caveat: '畫作是後製紀念圖像，不是當日場景的直接記錄。' }
        ]
      }
    ],
    question: {
      prompt: '1765 年沙阿・阿拉姆二世的敕令，具體授予公司甚麼？',
      options: ['孟加拉、比哈爾和奧里薩的迪瓦尼權', '全印度所有地區的永久直接統治權', '荷蘭在印尼的全部商站'],
      answerIndex: 0,
      explanation: '印度國家檔案館的敕令目錄列出三個地區與迪瓦尼；不能把它擴大成全印度的即時統治。',
      sourceIds: ['shah-archive', 'shah-openstax']
    },
    relatedEvents: [{ id: 'bengal-diwani', relation: 'direct' }],
    relatedMilestones: [{ id: 'south-asia-bengal-diwani', relation: 'direct' }],
    sources: [
      { id: 'shah-archive', label: '印度國家檔案館：1765 年沙阿・阿拉姆敕令英文抄本目錄', url: 'https://nationalarchives.nic.in/sites/default/files/2026-01/34.%20Our%20Heritage.pdf#page=5', kind: 'reference', locator: 'Public Records，第 5 頁，Farman of Emperor Shah Alam' },
      { id: 'shah-bl', label: '英國圖書館：1765 年迪瓦尼授權紀念畫目錄', url: 'https://searcharchives.bl.uk/catalog/032-003264600', kind: 'reference', locator: 'Foster 29；目錄說明畫作並非事件真實場景' },
      { id: 'shah-openstax', label: 'OpenStax《世界史》：全球經濟興起', url: 'https://openstax.org/books/world-history-volume-2/pages/6-2-the-rise-of-a-global-economy', kind: 'research', locator: 'British Influence in India' }
    ]
  },
  {
    id: 'begum-hazrat-mahal',
    name: '貝古姆・哈茲拉特・瑪哈爾',
    years: '約1820–1879',
    region: 'south-asia',
    summary: '奧德攝政者在 1857 年起事與 1858 年宣言中發聲，留下可閱讀的政治主張。',
    sections: [
      {
        heading: '處境',
        text: '十九世紀中葉，東印度公司兼併奧德，原君主瓦吉德・阿里・沙被廢黜。1857 年南亞各地爆發反公司起事，奧德亦成為重要戰場。哈茲拉特・瑪哈爾不是旁觀者：她的兒子比爾吉斯・卡德爾被立為奧德的名義君主，她則作為攝政者參與統治。皇家收藏信託的畫作說明，讓我們先見到她在宮廷中的身分，再追看她如何在危機中公開行動。',
        evidence: [
          { excerpt: '她的兒子比爾吉斯・卡德爾被立為奧德的名義君主，她則作為攝政者參與統治。', note: '英國皇家收藏信託畫作館藏說明列出兩人的政治身分。', sourceIds: ['beg-rct'] },
          { excerpt: '原君主瓦吉德・阿里・沙被廢黜。', note: '同一館藏說明稱他為被廢黜的國王；奧德兼併背景可見博德明軍事博物館展覽。', sourceIds: ['beg-rct', 'beg-bodmin'] }
        ]
      },
      {
        heading: '行動',
        text: '1858 年，維多利亞女王宣布英國王室接收東印度公司的印度統治權。哈茲拉特・瑪哈爾在同年十二月發表正式回應，追問若新統治者自稱接管，為何不把奧德歸還當地人民。這句質問不是後人替她編的台詞，而是皇家收藏信託所引宣言中的政治主張。研究指出，她也批評新政權在宗教承諾與實際政策之間的矛盾。',
        evidence: [
          { excerpt: '哈茲拉特・瑪哈爾在同年十二月發表正式回應', note: '英國皇家收藏信託記錄她 1858 年 12 月回應女王公告。', sourceIds: ['beg-rct'] },
          { excerpt: '她也批評新政權在宗教承諾與實際政策之間的矛盾。', note: '劍橋大學出版社期刊研究分析其公告對宗教政策的批評。', sourceIds: ['beg-cambridge'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '這份回應把起事者的要求放在「誰有權統治奧德」的問題上，提醒我們不能只從殖民政府的軍事報告認識 1857 年。存世畫像、印章、公告和英國檔案能互相補充，卻各有來源與目的。畫像不是她所有政治活動的現場照片；英國館藏保存她的聲音，也經過收藏、翻譯和解說。讀者應把她作為有主張的政治人物，而不是只作為某位國王的妻子。',
        evidence: [
          { excerpt: '存世畫像、印章、公告和英國檔案能互相補充', note: '皇家收藏信託有宮廷畫像及宣言引文，博德明軍事博物館展示與她相關的印章。', sourceIds: ['beg-rct', 'beg-bodmin'] },
          { excerpt: '把她作為有主張的政治人物', note: '宣言的領土質問，以及劍橋研究對她政治批評的分析，均支持其主動發聲。', sourceIds: ['beg-rct', 'beg-cambridge'] }
        ]
      }
    ],
    question: {
      prompt: '她在 1858 年回應女王公告時，核心追問是甚麼？',
      options: ['英國何時把所有印度港口交給葡萄牙？', '英國若接管統治，為何不把奧德歸還當地人民？', '她是否可以放棄兒子的奧德身分？'],
      answerIndex: 1,
      explanation: '皇家收藏信託引錄她的正式回應，所問是奧德的統治權和歸還問題。',
      sourceIds: ['beg-rct']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'south-asia-1857', relation: 'direct' }],
    sources: [
      { id: 'beg-rct', label: '英國皇家收藏信託：哈茲拉特・瑪哈爾畫像與 1858 年公告', url: 'https://www.rct.uk/collection/publications/eastern-encounters/wajid-ali-shah-receives-hazrat-mahal', kind: 'primary', locator: 'Ishqnama 畫作 RCIN 1005035；附研究說明與宣言節錄' },
      { id: 'beg-cambridge', label: '劍橋大學出版社：維多利亞女王 1858 年公告研究', url: 'https://www.cambridge.org/core/journals/victorian-literature-and-culture/article/queens-urdu-translating-colonial-secularity-in-victorias-1858-proclamation/FEDAAA206FC297608EBD643A088C1022', kind: 'research', locator: 'The Queen’s Urdu，關於 Begum Hazrat Mahal 的段落' },
      { id: 'beg-bodmin', label: '博德明軍事博物館：勒克瑙與哈茲拉特・瑪哈爾印章', url: 'https://bodminkeep.org.uk/museum-history/exhibitions/1857-and-the-siege-of-lucknow/what-happened-at-lucknow', kind: 'primary', locator: 'What happened at Lucknow?，館藏印章說明' }
    ]
  },
  {
    id: 'suleiman-i',
    name: '蘇萊曼一世',
    years: '在位1520–1566',
    region: 'west-asia',
    summary: '從法令、軍事擴張與建築，看奧斯曼帝國一位君主如何運作龐大國家。',
    sections: [
      {
        heading: '處境',
        text: '蘇萊曼一世繼承的是跨越安納托利亞、巴爾幹和阿拉伯地區的奧斯曼帝國。不同地方的語言、信仰與商業活動，使統治不只是打仗，也牽涉法令、財政和地方行政。他在 1520 至 1566 年在位；後世常稱他為「大帝」，在土耳其則常以「立法者」稱之。這兩個稱號各自強調不同成果，不能代替對具體政策與其受影響者的研究。',
        evidence: [
          { excerpt: '他在 1520 至 1566 年在位；後世常稱他為「大帝」，在土耳其則常以「立法者」稱之。', note: '大都會藝術博物館奧斯曼帝國教材記載在位年代和兩種稱號。', sourceIds: ['sul-met-empire'] }
        ]
      },
      {
        heading: '行動',
        text: '他的軍隊向匈牙利、伊拉克等地擴張，海上勢力也伸向地中海與北非。同時，朝廷推動法令整理，贊助書法、繪畫與建築。大都會藝術博物館保存的一件蘇萊曼花押，原來位於一份皇帝敕令頂部；宮廷官員把這個複雜署名加到正式文書上。從這件小小的紙本文物，可以看到國家權威如何透過行政文書傳達，並不只靠戰場上的軍隊。',
        evidence: [
          { excerpt: '他的軍隊向匈牙利、伊拉克等地擴張', note: '大都會藝術博物館歷史短文列出匈牙利和伊拉克方向的軍事行動。', sourceIds: ['sul-met-age'] },
          { excerpt: '原來位於一份皇帝敕令頂部；宮廷官員把這個複雜署名加到正式文書上。', note: '大都會藝術博物館教材對花押及敕令的功能有專項說明。', sourceIds: ['sul-tughra'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '蘇萊曼時期的政治、貿易和藝術發展，令許多後來敘述稱其為「黃金時代」。伊斯坦堡的蘇萊曼尼耶建築群，與宮廷書法和器物，都是研究這個時代的實物線索。然而「黃金」是從某些角度作出的評價：帝國擴張也伴隨戰爭，宮廷精品較能反映統治者的資源，不能代表所有臣民生活同樣富足。把宮廷花押和建築與地方資料一起讀，才能問清楚權力到達了誰、代價由誰承擔。',
        evidence: [
          { excerpt: '令許多後來敘述稱其為「黃金時代」。', note: '大都會藝術博物館用「Golden Age」描述其時代，但亦列舉軍事擴張與宮廷藝術，故在文中標為後人評價。', sourceIds: ['sul-met-age'], caveat: '「黃金時代」是歷史評價，不等於所有社會群體的生活經驗。' },
          { excerpt: '伊斯坦堡的蘇萊曼尼耶建築群', note: '大都會藝術博物館列出建築師錫南的蘇萊曼尼耶工程。', sourceIds: ['sul-met-age'] }
        ]
      }
    ],
    question: {
      prompt: '大都會藝術博物館保存的蘇萊曼花押，最直接證明甚麼？',
      options: ['蘇萊曼親手寫下帝國每一份文書', '帝國各地居民都同樣富有', '皇帝權威以署名形式出現在正式敕令上'],
      answerIndex: 2,
      explanation: '館藏說明指出花押原在敕令頂部，由宮廷官員加於正式文件；它不能證明皇帝親筆書寫每份文書或各地經濟狀況。',
      sourceIds: ['sul-tughra']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'west-asia-suleiman', relation: 'direct' }],
    sources: [
      { id: 'sul-met-empire', label: '大都會藝術博物館：奧斯曼帝國教材', url: 'https://www.metmuseum.org/it/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-five/chapter-two/the-ottoman-empire', kind: 'research', locator: 'The Ottoman Empire，蘇萊曼一世段落' },
      { id: 'sul-met-age', label: '大都會藝術博物館：蘇萊曼的時代', url: 'https://www.metmuseum.org/fr/essays/the-age-of-suleyman-the-magnificent-r-1520-1566', kind: 'research', locator: 'The Age of Süleyman' },
      { id: 'sul-tughra', label: '大都會藝術博物館：蘇萊曼花押', url: 'https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/unit5.pdf#page=22', kind: 'primary', locator: '教材第 127–128 頁，物件 38.149.1' }
    ]
  }
];
