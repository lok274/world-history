// 人物故事：敘述為原創概述；每段可核對的主張均連到下列館藏、檔案或研究。
export const figuresAsia = [
  {
    id: 'fu-hao',
    name: '婦好',
    years: '約公元前13世紀',
    region: 'east-asia',
    summary: '商王武丁的妻子婦好曾領兵、主持祭祀，還掌管自己的領地。',
    sections: [
      {
        heading: '處境',
        text: '三千多年前，商王武丁的妻子婦好生育一事，為甚麼今天還有記錄可查？商代晚期的王室常用龜甲和獸骨占卜，向神靈詢問吉凶。刻在甲骨上的占卜記錄叫作「卜辭」。\n\n中央研究院展出的一片龜甲上，就刻有關於婦好生育的卜辭。展品說明沒有指明誰提出問題，卜辭也沒有記下婦好的感受。\n\n要了解婦好的一生，研究者還能把安陽出土的王室卜辭和婦好墓中的物品放在一起比對。',
        evidence: [
          { excerpt: '中央研究院展出的一片龜甲上，就刻有關於婦好生育的卜辭。', note: '中央研究院史語所展品「丙編247」記下武丁在位時有關婦好生育的占卜。', sourceIds: ['fu-oracle'], caveat: '展品說明沒有指明由誰提出問題。' },
          { excerpt: '研究者還能把安陽出土的王室卜辭和婦好墓中的物品放在一起比對。', note: '華盛頓大學教材把甲骨文字與婦好墓中的陪葬品放在一起研究。', sourceIds: ['fu-uw'] }
        ]
      },
      {
        heading: '行動',
        text: '王室遇上大事時，婦好會擔當甚麼角色？卜辭記載，婦好多次參與軍事行動，也主持重要的祭祀儀式，還掌管自己的領地。\n\n在商代，指揮軍隊、主持祭祀和管理土地都牽涉到商王的權力。卜辭讓我們知道婦好參與了哪些事，至於她每天如何下令、跟誰商量，記錄就很有限。',
        evidence: [
          { excerpt: '卜辭記載，婦好多次參與軍事行動，也主持重要的祭祀儀式，還掌管自己的領地。', note: '華盛頓大學教材列出婦好參與軍事、主持祭祀及管理領地的記錄。', sourceIds: ['fu-uw'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '婦好墓未遭盜掘，考古人員在墓中找到青銅器、玉器和武器。這些陪葬品反映了王室怎樣安葬婦好，卻無法證明每件武器她都用過。\n\n墓裏還有十六人的骨骸和六隻狗的遺骸。商代王室有用人作祭品的習俗。至於墓中這些人是誰、如何去世，單憑這份出土清單無法確定。\n\n卜辭記下王室關心的事，墓葬則留下王室葬禮的痕跡。若想知道商代一般百姓的日子怎樣過，還要找其他證據。',
        evidence: [
          { excerpt: '婦好墓未遭盜掘，考古人員在墓中找到青銅器、玉器和武器。', note: '華盛頓大學教材介紹古墓的保存狀況和出土器物。', sourceIds: ['fu-uw'] },
          { excerpt: '墓裏還有十六人的骨骸和六隻狗的遺骸。', note: '華盛頓大學教材記載，墓中有人和狗的遺骸。', sourceIds: ['fu-uw'], caveat: '出土清單列出骨骸數目，未交代每名死者的死因。' }
        ]
      }
    ],
    question: {
      prompt: '有關婦好的哪項說法，能從甲骨上的文字找到證據？',
      options: ['她參與軍事行動，也主持祭祀', '她親自用過墓中的每件武器', '她曾寫下自己對生育的感受'],
      answerIndex: 0,
      explanation: '卜辭提到婦好參與軍事和祭祀。關於生育，甲骨記下的是占卜的問題，其中沒有婦好自己的感受。',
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
    summary: '鄭和參與的明朝遠航沿着已有的貿易航路，最遠到達東非海岸。',
    sections: [
      {
        heading: '處境',
        text: '永樂年間，明朝皇帝派鄭和率領船隊出使「西洋」。當時所說的「西洋」，包括東南亞和印度洋一帶。\n\n皇帝為何要派這麼多船出海？學者提出幾種可能，包括吸引各地派人來朝貢、鞏固皇帝的威望，以及促進貿易。朝貢指外地使節到皇帝面前獻上禮物。哪一點最重要，學者仍有爭論。\n\n在鄭和出發前，中國、印度和穆斯林商人早已往來於東南亞和印度洋的港口。各地都有自己的統治者和生意往來。',
        evidence: [
          { excerpt: '永樂年間，明朝皇帝派鄭和率領船隊出使「西洋」。', note: '哥倫比亞大學和劍橋大學耶穌學院都記述了鄭和在永樂年間受命出海的經過。', sourceIds: ['zh-columbia', 'zh-church'] },
          { excerpt: '學者提出幾種可能，包括吸引各地派人來朝貢、鞏固皇帝的威望，以及促進貿易。', note: '劍橋大學耶穌學院記錄學者 Sally Church 的看法。吸引朝貢、鞏固皇帝威望和促進貿易都是可能的動機。', sourceIds: ['zh-church'], caveat: '研究者仍在討論遠航的動機。' },
          { excerpt: '中國、印度和穆斯林商人早已往來於東南亞和印度洋的港口。', note: '哥倫比亞大學教材「Preparing the Fleet」介紹了船隊出發前已有的海上貿易。', sourceIds: ['zh-columbia'] }
        ]
      },
      {
        heading: '行動',
        text: '1405 至 1433 年間，明朝先後派船隊遠航七次。大都會藝術博物館概稱鄭和統領七次遠航。哥倫比亞大學逐次介紹時則指出，第二次由他籌辦，沒有親自領航。\n\n船隊經過東南亞和印度西南岸，後來更到達波斯灣、紅海入口和東非海岸。除了駕船的人，船上還有醫護人員和負責外交的人員。\n\n地圖把幾次遠航的路線合在一起，方便比較各港口的位置。單看這條線，無法知道某一艘船在一次航行中到過哪些地方。',
        evidence: [
          { excerpt: '1405 至 1433 年間，明朝先後派船隊遠航七次。', note: '哥倫比亞大學教材列出七次航行的年份和到訪地區。', sourceIds: ['zh-columbia'] },
          { excerpt: '哥倫比亞大學逐次介紹時則指出，第二次由他籌辦，沒有親自領航。', note: '哥倫比亞大學教材對 1407 至 1409 年的記述區分了籌辦和親自領航。', sourceIds: ['zh-columbia', 'zh-met'], caveat: '博物館概述七次出使，教材逐次交代分工。未親自領航和沒有登船是兩件事，不能從教材推斷他有否隨船。' }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '明朝和印度洋沿岸多地建立了外交聯繫。船隊回航時，外地使節和貨物也隨船來到中國。雙方有時也會交戰，船隊在蘇門答臘和錫蘭都曾捲入軍事衝突。\n\n明朝的記錄多從朝廷的角度講述這些航行。要知道沿岸居民如何看待船隊，還得找當地的記錄和考古證據。\n\n後世的畫作也要看清年代。大都會藝術博物館收藏的一幅長頸鹿畫，畫的是明朝在 1414 年收到長頸鹿的故事，作品卻出自清代。兩者相隔幾百年。',
        evidence: [
          { excerpt: '船隊回航時，外地使節和貨物也隨船來到中國。', note: '哥倫比亞大學教材記述使節隨船來華，也列出雙方交換的貨物。', sourceIds: ['zh-columbia'] },
          { excerpt: '船隊在蘇門答臘和錫蘭都曾捲入軍事衝突。', note: '哥倫比亞大學教材記載了兩地的軍事衝突。', sourceIds: ['zh-columbia'] },
          { excerpt: '大都會藝術博物館收藏的一幅長頸鹿畫，畫的是明朝在 1414 年收到長頸鹿的故事，作品卻出自清代。', note: '博物館的藏品說明列出畫作的年代，也介紹了 1414 年進貢長頸鹿一事。', sourceIds: ['zh-met'], caveat: '畫作的製作年代晚於遠航，不能視作當年目擊圖像。' }
        ]
      }
    ],
    question: {
      prompt: '從 1405 至 1433 年，明朝七次遠航最遠到達哪個地區？',
      options: ['只到東南亞，沒有進入印度洋', '越過印度西岸，抵達東非海岸', '繞過非洲南端，抵達歐洲'],
      answerIndex: 1,
      explanation: '第五次遠航的記錄提到東非海岸的摩加迪沙和馬林迪。這些港口屬於多次遠航的行程，並非每次都會到訪。',
      sourceIds: ['zh-columbia']
    },
    relatedEvents: [{ id: 'zheng-he', relation: 'direct' }],
    relatedMilestones: [{ id: 'china-ming', relation: 'direct' }],
    sources: [
      { id: 'zh-columbia', label: '哥倫比亞大學 Asia for Educators：明代遠航', url: 'https://afe.easia.columbia.edu/special/china_1000ce_mingvoyages.htm', kind: 'research', locator: 'Preparing the Fleet；The Seven Voyages' },
      { id: 'zh-church', label: '劍橋耶穌學院：Sally Church 談鄭和遠航的證據與疑問', url: 'https://www.jesus.cam.ac.uk/articles/what-we-know-and-what-we-dont-know-about-zheng-hes-voyages', kind: 'research', locator: '講座摘要，關於出航動機的段落' },
      { id: 'zh-met', label: '大都會藝術博物館：清代長頸鹿畫與鄭和遠航', url: 'https://www.metmuseum.org/art/collection/search/51649', kind: 'research', locator: 'Giraffe with Two Keepers，館藏及策展說明' }
    ]
  },
  {
    id: 'lin-zexu',
    name: '林則徐',
    years: '1785–1850',
    region: 'east-asia',
    summary: '林則徐查禁鴉片時寫給英國女王的抗議信，究竟有沒有送到她手上？',
    sections: [
      {
        heading: '處境',
        text: '十九世紀初，英國商人把鴉片從印度運到中國。鴉片會令人上癮。官員還擔心走私日益嚴重，買鴉片用的白銀也大量流到海外。\n\n清朝官員一度爭論，應該嚴禁鴉片，還是准許買賣，改由官府專門經營？\n\n1838 年，皇帝決定派林則徐前往廣州查禁鴉片。清朝要執行禁令，外國商人想繼續做生意，英國政府也關注英商在中國享有哪些權利。',
        evidence: [
          { excerpt: '清朝官員一度爭論，應該嚴禁鴉片，還是准許買賣，改由官府專門經營？', note: '哥倫比亞大學教材記載，清廷曾考慮把鴉片買賣合法化及交由官府專賣。', sourceIds: ['lin-columbia'] },
          { excerpt: '1838 年，皇帝決定派林則徐前往廣州查禁鴉片。', note: '哥倫比亞大學教材列出皇帝派林則徐到廣州的年份。', sourceIds: ['lin-columbia'] }
        ]
      },
      {
        heading: '行動',
        text: '當時所說的「禁煙」，指查禁鴉片。林則徐要求外國商人交出存放在廣州的鴉片，並承諾以後不再販賣。商人交出的鴉片隨後遭到銷毀。\n\n林則徐還寫了一封信給英國維多利亞女王。他在信中批評鴉片商人為了賺錢而傷害中國人，請英方出面制止。今天讀這封信，仍能看出他如何向英國解釋清朝的立場。',
        evidence: [
          { excerpt: '林則徐要求外國商人交出存放在廣州的鴉片，並承諾以後不再販賣。', note: '哥倫比亞大學教材記下林則徐要求外商交出鴉片和承諾停賣。', sourceIds: ['lin-columbia'] },
          { excerpt: '他在信中批評鴉片商人為了賺錢而傷害中國人，請英方出面制止。', note: '加州大學洛杉磯分校刊出的信件節錄，保留了林則徐譴責商人靠走私牟利的文字。', sourceIds: ['lin-letter'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '銷毀鴉片引起爭端，兩國在貿易和外交上也有其他矛盾。把戰爭歸咎於林則徐一人的決定，會忽略這些因素。\n\n清朝在第一次鴉片戰爭中戰敗，1842 年中英雙方簽訂《南京條約》，戰爭結束。\n\n女王讀信後有甚麼反應？連她有沒有讀過這封信，我們也無法確定。加州大學洛杉磯分校介紹這封信時指出，多數學者認為信件沒有送到女王手上。',
        evidence: [
          { excerpt: '清朝在第一次鴉片戰爭中戰敗，1842 年中英雙方簽訂《南京條約》，戰爭結束。', note: '哥倫比亞大學教材介紹戰爭結果和《南京條約》。', sourceIds: ['lin-columbia'] },
          { excerpt: '多數學者認為信件沒有送到女王手上。', note: '加州大學洛杉磯分校刊出信件時，特別指出多數學者懷疑女王曾收到信。', sourceIds: ['lin-letter'], caveat: '有信件留存，仍要另找證據確認收信人有沒有收到。' }
        ]
      }
    ],
    question: {
      prompt: '讀林則徐寫給英國女王的信，可以確定甚麼？',
      options: ['女王讀過信後，親筆回信拒絕', '清朝已同意讓外商販賣鴉片', '林則徐要求英方制止鴉片貿易'],
      answerIndex: 2,
      explanation: '信中寫明了林則徐的要求。至於女王是否收到信，至今缺乏證據，更無法斷定她怎樣回應。',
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
    summary: '葡萄牙軍隊攻佔馬六甲港後，蘇丹馬末沙轉到海島上繼續統治。',
    sections: [
      {
        heading: '處境',
        text: '馬六甲扼守連接印度洋與南海的海峽，十五世紀已是繁忙的貿易港。港口裏，商人說着不同的語言，信奉不同的宗教。統治這裏的是馬末沙，他的頭銜「蘇丹」是當地對君主的稱呼。\n\n1509 年，葡萄牙人來到馬六甲，希望在港口設立貿易據點。不少古吉拉特商人反對跟葡萄牙人做生意，馬末沙起初卻准許葡萄牙人設立商站。即使同在一個港口，各方的利益也有分別。',
        evidence: [
          { excerpt: '馬六甲扼守連接印度洋與南海的海峽，十五世紀已是繁忙的貿易港。', note: 'OpenStax 教材介紹馬六甲在海峽的位置，以及當地的商貿活動。', sourceIds: ['mah-openstax'] },
          { excerpt: '不少古吉拉特商人反對跟葡萄牙人做生意，馬末沙起初卻准許葡萄牙人設立商站。', note: 'OpenStax 教材記載商人反對貿易。馬末沙起初准許設立商站，後來改變了立場。', sourceIds: ['mah-openstax'] }
        ]
      },
      {
        heading: '行動',
        text: '1511 年，阿方索・德・阿爾布克爾克率領葡萄牙軍隊攻打馬六甲。港口失守後，馬末沙離開都城，在廖內群島一帶設立新據點。\n\n馬末沙從島上繼續進攻葡萄牙人控制的港口。他去世後，兒子們又從柔佛和霹靂繼續對抗葡萄牙人。這場對抗從馬六甲港延伸到海峽周邊，跨了兩代人。',
        evidence: [
          { excerpt: '港口失守後，馬末沙離開都城，在廖內群島一帶設立新據點。', note: 'OpenStax 教材交代馬末沙在 1511 年後轉到廖內群島的經過。', sourceIds: ['mah-openstax'] },
          { excerpt: '他去世後，兒子們又從柔佛和霹靂繼續對抗葡萄牙人。', note: 'OpenStax 教材記載馬末沙去世後，兒子們繼續抵抗葡萄牙人。', sourceIds: ['mah-openstax'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '1511 年究竟改變了甚麼？葡萄牙人佔領了馬六甲港，馬末沙卻仍在其他地方統治，直到 1528 年。港口失守後，馬末沙的統治還延續了十多年。\n\n商人也有自己的選擇。部分商人避開葡萄牙人控制的港口，改到柔佛或亞齊做生意。各港口之間的生意因而有了變化。\n\n想知道當時誰支持哪一方，要把葡萄牙人的記錄和馬來人的記載放在一起讀，再跟後來的研究比較。',
        evidence: [
          { excerpt: '葡萄牙人佔領了馬六甲港，馬末沙卻仍在其他地方統治，直到 1528 年。', note: 'Springer 收錄的研究分別交代馬六甲港失守和馬末沙繼續統治的時間。', sourceIds: ['mah-springer'], caveat: '馬六甲作為港口失守，不等於馬來政權或其網絡在同年終結。' },
          { excerpt: '部分商人避開葡萄牙人控制的港口，改到柔佛或亞齊做生意。', note: 'OpenStax 教材記載部分穆斯林商人避開葡萄牙人控制的港口。', sourceIds: ['mah-openstax'] }
        ]
      }
    ],
    question: {
      prompt: '1511 年葡萄牙軍隊攻佔馬六甲港後，馬末沙怎樣做？',
      options: ['留在原來的港口，替葡萄牙人管理貿易', '轉到廖內群島一帶，繼續統治和抵抗', '當年就把統治權交給兒子，退出政壇'],
      answerIndex: 1,
      explanation: '馬末沙失去了都城，仍能從其他據點統治到 1528 年。要分清楚港口何時失守，以及他的統治何時結束。',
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
    summary: '爪哇王子迪波內戈羅在流放期間寫下自傳，講述自己為何起兵反抗荷蘭殖民統治。',
    sections: [
      {
        heading: '處境',
        text: '迪波內戈羅出身爪哇島的日惹王室。當時，荷蘭殖民勢力與當地宮廷的關係正在改變。普通人也感到壓力，農民對沿途關卡收取的費用十分不滿。\n\n王子自己又為何起兵？迪波內戈羅在自傳中說，有人計劃修路穿過他的土地，這場爭執引發了戰爭。這是他事後的解釋。要了解其他人為何響應，還要看當時的稅費、土地、政治和宗教問題。',
        evidence: [
          { excerpt: '農民對沿途關卡收取的費用十分不滿。', note: '聯合國教科文組織收錄的申報文件介紹收費關卡如何影響農民。', sourceIds: ['dip-nomination'] },
          { excerpt: '迪波內戈羅在自傳中說，有人計劃修路穿過他的土地，這場爭執引發了戰爭。', note: '申報文件指出，迪波內戈羅在自傳中把道路劃界的糾紛列為直接起因。', sourceIds: ['dip-nomination'], caveat: '這是當事人自傳中的因果敘述，需與其他史料對照。' }
        ]
      },
      {
        heading: '行動',
        text: '1825 至 1830 年，迪波內戈羅領導爪哇戰爭。來自不同階層的人加入他的行列，一起反抗荷蘭殖民政府。戰爭期間，荷蘭軍隊反擊，雙方也曾談判。\n\n1830 年，迪波內戈羅在馬格朗被捕，隨後遭到流放。流放就是強迫他離開家鄉，到指定的地方居住。爪哇戰爭也隨之結束。',
        evidence: [
          { excerpt: '1825 至 1830 年，迪波內戈羅領導爪哇戰爭。', note: '申報文件列出戰爭的起止年份，並記載迪波內戈羅是領袖。', sourceIds: ['dip-nomination'] },
          { excerpt: '1830 年，迪波內戈羅在馬格朗被捕，隨後遭到流放。', note: '申報文件記述了他被捕和遭流放的經過。', sourceIds: ['dip-nomination'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '1831 至 1832 年，迪波內戈羅在流放地北蘇拉威西寫下《迪波內戈羅編年史》。編年史按時間先後記事。這本書也是他的自傳。\n\n他用爪哇語寫下自己對家鄉、信仰和戰爭的看法。從書裏可以讀到親歷者的聲音，但他寫書時戰爭已經結束，哪些事值得記下，也由他自己選擇。\n\n迪波內戈羅後來成了印尼的民族英雄。把他的回憶和荷蘭檔案並排來讀，就能比較雙方怎樣描述同一場戰爭。',
        evidence: [
          { excerpt: '1831 至 1832 年，迪波內戈羅在流放地北蘇拉威西寫下《迪波內戈羅編年史》。', note: '聯合國教科文組織的《世界記憶名錄》列出他寫自傳的時間和流放地。', sourceIds: ['dip-unesco'] },
          { excerpt: '他用爪哇語寫下自己對家鄉、信仰和戰爭的看法。', note: '名錄和申報文件介紹了這份個人記錄的語言和內容。', sourceIds: ['dip-unesco', 'dip-nomination'], caveat: '自傳提供親歷者視角，仍需與別種檔案互相核對。' }
        ]
      }
    ],
    question: {
      prompt: '讀迪波內戈羅的自傳時，為何還要參考其他記錄？',
      options: ['自傳是荷蘭軍官替他寫的', '他在戰爭開始前已寫好全書', '他在戰後回憶往事，寫的是自己的看法'],
      answerIndex: 2,
      explanation: '迪波內戈羅親歷戰爭，流放後才把經歷寫下來。對照其他人的記錄，能看出不同人怎樣解釋同一件事。',
      sourceIds: ['dip-unesco', 'dip-nomination']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'southeast-asia-java-war', relation: 'direct' }],
    sources: [
      { id: 'dip-unesco', label: 'UNESCO 世界記憶名錄：《迪波內戈羅編年史》', url: 'https://www.unesco.org/en/memory-world/babad-diponegoro-or-autobiographical-chronicle-prince-diponegoro-1785-1855-javanese-nobleman', kind: 'reference', locator: '名錄頁，原稿說明及館藏位置' },
      { id: 'dip-nomination', label: 'UNESCO 世界記憶名錄申報文件', url: 'https://media.unesco.org/sites/default/files/webform/mow001/indonesia_netherlands_babad_diponegoro.pdf', kind: 'research', locator: '申報書第 1、2、6 頁，爪哇戰爭、被捕及徵費爭議' }
    ]
  },
  {
    id: 'shah-alam-ii',
    name: '沙阿・阿拉姆二世',
    years: '在位1759–1806',
    region: 'south-asia',
    summary: '戰敗後，莫臥兒皇帝沙阿・阿拉姆二世把三個地區的徵稅權交給了一家貿易公司。',
    sections: [
      {
        heading: '處境',
        text: '十八世紀，沙阿・阿拉姆二世雖是莫臥兒帝國的皇帝，卻已難以從德里直接管治各地。\n\n1764 年，沙阿・阿拉姆二世一方的聯軍在布克薩爾戰役中敗給了東印度公司。一家做生意的公司怎麼能打敗皇帝？\n\n當時，英國東印度公司已經有自己的軍隊和領地。戰敗後，皇帝要跟這個實力強大的對手商談條件。',
        evidence: [
          { excerpt: '1764 年，沙阿・阿拉姆二世一方的聯軍在布克薩爾戰役中敗給了東印度公司。', note: 'OpenStax《世界史》記載皇帝一方在布克薩爾戰敗，該節也說明戰後雙方的勢力範圍。', sourceIds: ['shah-openstax'] },
          { excerpt: '英國東印度公司已經有自己的軍隊和領地。', note: 'OpenStax 教材介紹東印度公司怎樣靠軍事勝利取得更多土地和稅收。', sourceIds: ['shah-openstax'] }
        ]
      },
      {
        heading: '行動',
        text: '印度國家檔案館保存了一份皇帝命令的英文抄本。這類命令叫「敕令」。抄本記載，1765 年 8 月 12 日，皇帝把孟加拉、比哈爾和奧里薩三地的「迪瓦尼」授予東印度公司。\n\n公司究竟得到了甚麼？有了「迪瓦尼」，公司可以徵收稅款，也能處理民事案件。這意味着居民繳稅或跟人發生財產糾紛，都可能要跟這家公司打交道。',
        evidence: [
          { excerpt: '1765 年 8 月 12 日，皇帝把孟加拉、比哈爾和奧里薩三地的「迪瓦尼」授予東印度公司。', note: '印度國家檔案館的目錄列出敕令英文抄本的日期和涉及的三個地區。', sourceIds: ['shah-archive'] },
          { excerpt: '有了「迪瓦尼」，公司可以徵收稅款，也能處理民事案件。', note: '英國圖書館的檔案目錄說明「迪瓦尼」包括徵收收入和管理民事司法。', sourceIds: ['shah-bl'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '東印度公司靠孟加拉的稅收取得大量資金，得以在南亞繼續擴張。不過，1765 年公司直接管治的地方只佔印度一部分。\n\n敕令的英文抄本經過翻譯和抄寫。它列明皇帝正式交出了哪些權力，卻沒有記下戰敗的皇帝私下是否情願。\n\n畫作也要仔細核對。英國圖書館指出，後人把授權儀式畫成在宮廷舉行，當天的地點其實是克萊夫的營帳。',
        evidence: [
          { excerpt: '東印度公司靠孟加拉的稅收取得大量資金，得以在南亞繼續擴張。', note: 'OpenStax 教材說明稅收如何幫助公司繼續擴張。', sourceIds: ['shah-openstax'] },
          { excerpt: '1765 年公司直接管治的地方只佔印度一部分。', note: 'OpenStax 教材的地圖標出公司在 1765 年控制的地區。', sourceIds: ['shah-openstax'], caveat: '1765 年敕令主要涉及孟加拉、比哈爾與奧里薩的迪瓦尼。' },
          { excerpt: '後人把授權儀式畫成在宮廷舉行，當天的地點其實是克萊夫的營帳。', note: '英國圖書館的畫作說明指出，畫家想像了宮廷場景，真正的儀式在帳篷內舉行。', sourceIds: ['shah-bl'], caveat: '畫作是後製紀念圖像，不是當日場景的直接記錄。' }
        ]
      }
    ],
    question: {
      prompt: '1765 年的敕令讓東印度公司取得哪些權力？',
      options: ['在孟加拉等三地徵稅和處理民事案件', '直接管治全印度，取代莫臥兒皇帝', '在孟加拉做生意，但不得向居民徵稅'],
      answerIndex: 0,
      explanation: '敕令點名孟加拉、比哈爾和奧里薩三地。「迪瓦尼」包括徵稅和處理民事案件，當時公司仍未直接管治全印度。',
      sourceIds: ['shah-archive', 'shah-bl', 'shah-openstax']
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
    summary: '英國王室宣布接管印度後，哈茲拉特・瑪哈爾公開追問，為何不把奧德歸還當地人民？',
    sections: [
      {
        heading: '處境',
        text: '1857 年，南亞各地有人起兵反抗英國東印度公司。奧德是主要戰場之一。當地人擁立比爾吉斯・卡德爾為君主，由他的母親哈茲拉特・瑪哈爾攝政。「攝政」就是代替君主處理政務。\n\n奧德為何會有新君主？此前，東印度公司吞併了奧德，原來的國王瓦吉德・阿里・沙失去了王位。如今，公司和攝政者都要爭取奧德的統治權。',
        evidence: [
          { excerpt: '當地人擁立比爾吉斯・卡德爾為君主，由他的母親哈茲拉特・瑪哈爾攝政。', note: '英國皇家收藏信託的畫作說明列出她和兒子在奧德的政治身分。', sourceIds: ['beg-rct'] },
          { excerpt: '原來的國王瓦吉德・阿里・沙失去了王位。', note: '畫作說明提到原來的國王被廢。博德明軍事博物館的展覽介紹了東印度公司如何吞併奧德。', sourceIds: ['beg-rct', 'beg-bodmin'] }
        ]
      },
      {
        heading: '行動',
        text: '1858 年，維多利亞女王宣布，英國王室將接手東印度公司在印度的統治。\n\n同年十二月，哈茲拉特・瑪哈爾發表宣言回應女王。她公開追問，既然英國王室要接管，為何不把奧德歸還當地人民？\n\n她還質疑英國新政府能否兌現宗教方面的承諾。在她看來，政府實行的政策跟公開的承諾有出入。',
        evidence: [
          { excerpt: '同年十二月，哈茲拉特・瑪哈爾發表宣言回應女王。', note: '英國皇家收藏信託記下她在 1858 年 12 月回應女王公告的經過。', sourceIds: ['beg-rct'] },
          { excerpt: '她還質疑英國新政府能否兌現宗教方面的承諾。', note: '劍橋大學出版社刊出的研究分析了她對英國宗教政策的批評。', sourceIds: ['beg-cambridge'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '哈茲拉特・瑪哈爾的宣言提出一個問題。到底誰有權統治奧德？\n\n畫像、印章、宣言和英國檔案各自留下了不同的線索。畫像讓我們認識她在宮廷的身分，宣言則讓我們讀到她本人對奧德前途的主張。\n\n英國皇家收藏信託的藏品說明引用了這份宣言。今天讀到的引文經過挑選、翻譯和解說，讀的時候也要留意哪些話來自她，哪些是後人的解讀。',
        evidence: [
          { excerpt: '畫像、印章、宣言和英國檔案各自留下了不同的線索。', note: '皇家收藏信託介紹宮廷畫像並引用宣言。博德明軍事博物館展出與她有關的印章。', sourceIds: ['beg-rct', 'beg-bodmin'] },
          { excerpt: '宣言則讓我們讀到她本人對奧德前途的主張。', note: '宣言中關於歸還奧德的提問，以及劍橋出版的研究，都讓人看到她的政治主張。', sourceIds: ['beg-rct', 'beg-cambridge'] }
        ]
      }
    ],
    question: {
      prompt: '哈茲拉特・瑪哈爾在 1858 年的宣言中，怎樣回應英國女王？',
      options: ['請女王讓東印度公司繼續管治奧德', '追問為何不把奧德還給當地人民', '要求英國王室直接管治奧德'],
      answerIndex: 1,
      explanation: '皇家收藏信託引用的宣言顯示，她關心的是奧德人民能否取回統治權，還質疑英國政府會否信守承諾。',
      sourceIds: ['beg-rct']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'south-asia-1857', relation: 'direct' }],
    sources: [
      { id: 'beg-rct', label: '英國皇家收藏信託：哈茲拉特・瑪哈爾畫像與 1858 年公告', url: 'https://www.rct.uk/collection/publications/eastern-encounters/wajid-ali-shah-receives-hazrat-mahal', kind: 'research', locator: 'Ishqnama 畫作 RCIN 1005035；附研究說明與宣言節錄' },
      { id: 'beg-cambridge', label: '劍橋大學出版社：維多利亞女王 1858 年公告研究', url: 'https://www.cambridge.org/core/journals/victorian-literature-and-culture/article/queens-urdu-translating-colonial-secularity-in-victorias-1858-proclamation/FEDAAA206FC297608EBD643A088C1022', kind: 'research', locator: 'The Queen’s Urdu，關於 Begum Hazrat Mahal 的段落' },
      { id: 'beg-bodmin', label: '博德明軍事博物館：勒克瑙與哈茲拉特・瑪哈爾印章', url: 'https://bodminkeep.org.uk/museum-history/exhibitions/1857-and-the-siege-of-lucknow/what-happened-at-lucknow', kind: 'research', locator: 'What happened at Lucknow?，館藏印章說明' }
    ]
  },
  {
    id: 'suleiman-i',
    name: '蘇萊曼一世',
    years: '在位1520–1566',
    region: 'west-asia',
    summary: '一個寫在公文頂端的精美署名，讓我們看見蘇萊曼一世怎樣把命令傳到帝國各地。',
    sections: [
      {
        heading: '處境',
        text: '蘇萊曼一世在 1520 至 1566 年間統治奧斯曼帝國。後人常稱他為「大帝」，土耳其人也稱他為「立法者」。為甚麼同一位君主有兩個這麼不同的稱號？\n\n他繼承的帝國橫跨安納托利亞、巴爾幹和阿拉伯地區。各地居民說不同的語言，有不同的信仰。怎樣訂立法律、管理稅收和處理地方事務，都是皇帝要面對的問題。',
        evidence: [
          { excerpt: '蘇萊曼一世在 1520 至 1566 年間統治奧斯曼帝國。後人常稱他為「大帝」，土耳其人也稱他為「立法者」。', note: '大都會藝術博物館的教材列出蘇萊曼在位的年份和兩種稱號。', sourceIds: ['sul-met-empire'] }
        ]
      },
      {
        heading: '行動',
        text: '蘇萊曼的軍隊向匈牙利和伊拉克等地擴張。帝國的海上勢力也伸展到地中海和北非。與此同時，朝廷整理法令，資助書法家、畫家和建築師。\n\n在一份公文上，就能同時看到法律和書法的關係。皇帝發布的正式命令叫「敕令」。宮廷官員會在敕令頂端加上皇帝的特別署名，稱為「花押」。\n\n大都會藝術博物館保存了蘇萊曼的一件花押。官員看到這個精美的書法圖案，就知道文件上的命令來自皇帝。',
        evidence: [
          { excerpt: '蘇萊曼的軍隊向匈牙利和伊拉克等地擴張。', note: '博物館的歷史文章記載奧斯曼軍隊向匈牙利和伊拉克進軍。', sourceIds: ['sul-met-age'] },
          { excerpt: '宮廷官員會在敕令頂端加上皇帝的特別署名，稱為「花押」。', note: '博物館介紹了花押原來在敕令上的位置，以及官員如何使用它。', sourceIds: ['sul-tughra'] }
        ]
      },
      {
        heading: '影響與史料限制',
        text: '蘇萊曼在位時，帝國擴張，貿易和藝術發展蓬勃。後人常把這段日子稱為「黃金時代」。\n\n伊斯坦堡的蘇萊曼尼耶建築群和流傳至今的宮廷書法，都能讓我們看出朝廷有多少資源投入藝術。\n\n可是，誰能享受到這些成果？帝國擴張也帶來戰爭。要了解各地居民過得怎樣、誰承擔了戰爭的代價，還得查閱地方記錄。',
        evidence: [
          { excerpt: '後人常把這段日子稱為「黃金時代」。', note: '博物館用「Golden Age」來評價這個時代，並介紹軍事擴張和宮廷藝術。', sourceIds: ['sul-met-age'], caveat: '「黃金時代」是歷史評價，不等於所有社會群體的生活經驗。' },
          { excerpt: '伊斯坦堡的蘇萊曼尼耶建築群', note: '博物館列出建築師錫南設計的蘇萊曼尼耶建築群。', sourceIds: ['sul-met-age'] }
        ]
      }
    ],
    question: {
      prompt: '從博物館收藏的蘇萊曼花押，可以看出甚麼？',
      options: ['皇帝親手寫了每一份公文', '帝國各地的居民都過得很富足', '正式命令上會加上皇帝的花押'],
      answerIndex: 2,
      explanation: '花押原本在敕令頂端，由宮廷官員加上去。它代表皇帝的權威，單憑花押無法斷定整份文件是誰寫的。',
      sourceIds: ['sul-tughra']
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'west-asia-suleiman', relation: 'direct' }],
    sources: [
      { id: 'sul-met-empire', label: '大都會藝術博物館：奧斯曼帝國教材', url: 'https://www.metmuseum.org/it/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-five/chapter-two/the-ottoman-empire', kind: 'research', locator: 'The Ottoman Empire，蘇萊曼一世段落' },
      { id: 'sul-met-age', label: '大都會藝術博物館：蘇萊曼的時代', url: 'https://www.metmuseum.org/fr/essays/the-age-of-suleyman-the-magnificent-r-1520-1566', kind: 'research', locator: 'The Age of Süleyman' },
      { id: 'sul-tughra', label: '大都會藝術博物館：蘇萊曼花押', url: 'https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/unit5.pdf#page=22', kind: 'research', locator: '教材第 128 頁（PDF 第 22 頁），物件 38.149.1' }
    ]
  }
];
