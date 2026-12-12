export const earlyMaps = {
  'zheng-he': {
    places: [
      {
        id: 'changle', name: '福建長樂', lon: 119.64, lat: 25.96,
        description: '長樂位於福建。明朝船隊曾在這裏集結，準備出海。圖上標示閩江口一帶。',
        evidence: [{ excerpt: '長樂位於福建。明朝船隊曾在這裏集結，準備出海。圖上標示閩江口一帶。', note: '研究以長樂太平港及閩江口一帶定位部分航次的候風與啟航地。', sourceIds: ['macao'], caveat: '各次航行的啟航地並非都有直接記載。地圖點為區域示意。' }],
      },
      {
        id: 'malacca', name: '馬六甲', lon: 102.24, lat: 2.19,
        description: '明朝船隊曾到訪馬六甲。往來印度洋和南海的商船常在這裏停靠。',
        evidence: [{ excerpt: '明朝船隊曾到訪馬六甲。往來印度洋和南海的商船常在這裏停靠。', note: '七次遠航的停靠地記錄包括馬六甲。其位置連接南海與印度洋商路。', sourceIds: ['columbia'] }],
      },
      {
        id: 'calicut', name: '古里（今科澤科德）', lon: 75.76, lat: 11.25,
        description: '古里是印度西南岸的商港，也是船隊早期遠航的主要目的地之一。',
        evidence: [{ excerpt: '古里是印度西南岸的商港，也是船隊早期遠航的主要目的地之一。', note: '哥倫比亞大學的航次表把古里列作早期遠航到達的印度港口。', sourceIds: ['columbia'] }],
      },
      {
        id: 'aden', name: '亞丁', lon: 45.02, lat: 12.79,
        description: '亞丁位於阿拉伯半島，靠近紅海入口。船隊第五次遠航時曾到訪這裏。',
        evidence: [{ excerpt: '亞丁位於阿拉伯半島，靠近紅海入口。船隊第五次遠航時曾到訪這裏。', note: '第五次遠航的記述列出亞丁，並指出船隊其後到達東非。', sourceIds: ['columbia'] }],
      },
      {
        id: 'malindi', name: '馬林迪', lon: 40.13, lat: -3.22,
        description: '馬林迪是東非港口，位於今天的肯尼亞。船隊第五次遠航曾到這裏。',
        evidence: [{ excerpt: '馬林迪是東非港口，位於今天的肯尼亞。船隊第五次遠航曾到這裏。', note: '第五次航行的停靠地名單包括今肯尼亞的馬林迪。', sourceIds: ['columbia'] }],
      },
    ],
    routes: [
      {
        name: '由中國沿海經馬六甲往古里',
        kind: 'sea',
        points: [
          'changle', [119.77, 25.76], [118.25, 23.5], [114.2, 19.5], [111.4, 14.4], [109.7, 8.6],
          [106.5, 5.2], [104.8, 1.65], [104.15, 1.19], [103.45, 1.14], [102.85, 1.56], 'malacca',
          [101.36, 2.35], [100.85, 2.95], [100.52, 3.79], [98.15, 5.83], [95.0, 6.28], [89, 8.0], [83.1, 6.7],
          [81.3, 5.2], [79.5, 6.0], [76.69, 7.83], [75.46, 11.06], 'calicut',
        ],
        playbackStops: [
          { placeId: 'changle', action: 'departure', description: '船隊曾在長樂集合，等風向合適才出海。', evidence: [{ excerpt: '船隊曾在長樂集合，等風向合適才出海。', note: '長樂太平港被研究為部分遠航的候風地。', sourceIds: ['macao'], caveat: '不同航次的出海地點有記載缺口。' }] },
          { placeId: 'malacca', action: 'passing', description: '船隊曾在馬六甲停靠。商船常經這裏往來南海和印度洋。', evidence: [{ excerpt: '船隊曾在馬六甲停靠。商船常經這裏往來南海和印度洋。', note: '遠航記錄列有馬六甲，並顯示船隊利用既有印度洋港口網絡。', sourceIds: ['columbia'] }] },
          { placeId: 'calicut', action: 'arrival', description: '船隊抵達古里。這座印度西南岸的商港，是早期遠航的主要目的地之一。', evidence: [{ excerpt: '船隊抵達古里。這座印度西南岸的商港，是早期遠航的主要目的地之一。', note: '古里見於早期遠航記載。', sourceIds: ['columbia'] }] },
        ],
        description: '圖中串起早期多次遠航的港口，每次停靠地點不同。鄭和有否親自帶領第二次遠航，資料的說法有別。',
        evidence: [{ excerpt: '圖中串起早期多次遠航的港口，每次停靠地點不同。鄭和有否親自帶領第二次遠航，資料的說法有別。', note: '航次表分列各次停靠港。圖線將不同早期航次串起來供比較。', sourceIds: ['columbia', 'macao', 'met-ming'], caveat: '圖線綜合多次行程。博物館概括七次由鄭和指揮，大學航次表則指第二次由他籌辦，沒有親自帶隊。' }],
      },
      {
        name: '第五次航行的東非航段',
        kind: 'sea',
        points: [
          'aden', [45.34, 12.53], [48.4, 12.33], [51.1, 12.23], [52.39, 11.31],
          [51.22, 8.0], [48.76, 4.6], [45.55, 1.54], [43.9, -0.16], [42.1, -2.0], 'malindi',
        ],
        playbackStops: [
          { placeId: 'aden', action: 'departure', description: '第五次遠航時，船隊從亞丁一帶繼續駛向東非海岸。', evidence: [{ excerpt: '第五次遠航時，船隊從亞丁一帶繼續駛向東非海岸。', note: '第五次航行記錄依序提及亞丁與東非港口。', sourceIds: ['columbia'] }] },
          { placeId: 'malindi', action: 'arrival', description: '船隊到訪馬林迪。這座港口位於今天的肯尼亞，圖中的航線畫到這裏為止。', evidence: [{ excerpt: '船隊到訪馬林迪。這座港口位於今天的肯尼亞，圖中的航線畫到這裏為止。', note: '馬林迪列於第五次航行的東非停靠地。', sourceIds: ['columbia'] }] },
        ],
        description: '1417–1419 年，船隊從亞丁一帶駛向東非，曾到摩加迪沙、布拉瓦和馬林迪。圖上只畫出這段航程的大致方向。',
        evidence: [{ excerpt: '1417–1419 年，船隊從亞丁一帶駛向東非，曾到摩加迪沙、布拉瓦和馬林迪。圖上只畫出這段航程的大致方向。', note: '第五次航行記錄列出亞丁、摩加迪沙、布拉瓦和馬林迪。', sourceIds: ['columbia'], caveat: '站點之間的曲線按地理位置繪製，不代表已知精確航跡。' }],
      },
    ],
    sources: [
      { id: 'columbia', kind: 'research', label: '哥倫比亞大學｜七次明朝遠航及停靠港', url: 'https://afe.easia.columbia.edu/special/china_1000ce_mingvoyages.htm' },
      { id: 'met-ming', kind: 'reference', label: '大都會藝術博物館｜鄭和與七次遠航', url: 'https://www.metmuseum.org/art/collection/search/51649', locator: '藏品說明中 1405–1433 年段落' },
      { id: 'macao', kind: 'research', label: '澳門文化局《文化雜誌》｜鄭和船隊啟航地', url: 'https://www.icm.gov.mo/rc/viewer/pdfViewerParts/10058/3260#page=3' },
    ],
  },
  songhai: {
    places: [
      { id: 'taghaza', name: '塔加扎鹽礦附近', lon: -4.99, lat: 23.61, description: '塔加扎曾出產鹽。礦址在今天馬里北部的撒哈拉沙漠，圖上標示大概位置。', evidence: [{ excerpt: '塔加扎曾出產鹽。礦址在今天馬里北部的撒哈拉沙漠，圖上標示大概位置。', note: '聯合國教科文組織記錄塔加扎的鹽循商隊運到廷巴克圖。', sourceIds: ['unesco'], caveat: '地圖點只代表塔加扎一帶，非歷史礦址的精確座標。' }] },
      { id: 'timbuktu', name: '廷巴克圖', lon: -3.0, lat: 16.77, description: '商隊在廷巴克圖買賣鹽、黃金和手稿。這座城市也是學術中心。', evidence: [{ excerpt: '商隊在廷巴克圖買賣鹽、黃金和手稿。這座城市也是學術中心。', note: '世界遺產介紹明列來自塔加扎的鹽、黃金和手稿交易，並記載廷巴克圖的學術地位。', sourceIds: ['unesco'] }] },
      { id: 'gao', name: '加奧', lon: -0.05, lat: 16.27, description: '加奧位於尼日爾河畔，是桑海帝國的中心。跨越撒哈拉沙漠的商隊也來這裏做生意。', evidence: [{ excerpt: '加奧位於尼日爾河畔，是桑海帝國的中心。跨越撒哈拉沙漠的商隊也來這裏做生意。', note: '大都會藝術博物館把加奧列於桑海帝國的尼日爾河地區及薩赫勒商路脈絡。', sourceIds: ['met'] }] },
    ],
    routes: [
      {
        name: '從沙漠鹽礦到廷巴克圖',
        kind: 'land',
        points: ['taghaza', [-4.92, 22.18], [-4.54, 20.7], [-3.88, 19.43], [-3.38, 18.1], 'timbuktu'],
        playbackStops: [
          { placeId: 'taghaza', action: 'departure', description: '商隊從塔加扎鹽礦一帶出發，載着鹽穿越撒哈拉沙漠。', evidence: [{ excerpt: '商隊從塔加扎鹽礦一帶出發，載着鹽穿越撒哈拉沙漠。', note: '聯合國教科文組織記錄廷巴克圖市場的鹽來自北方塔加扎。', sourceIds: ['unesco'], caveat: '這是貿易方向示意，非某一支商隊的行程。' }] },
          { placeId: 'timbuktu', action: 'arrival', description: '商隊在廷巴克圖出售鹽。市場上也有人買賣黃金和手稿。', evidence: [{ excerpt: '商隊在廷巴克圖出售鹽。市場上也有人買賣黃金和手稿。', note: '世界遺產介紹直接列出鹽、黃金及手稿在廷巴克圖交易。', sourceIds: ['unesco'] }] },
        ],
        description: '商隊從塔加扎一帶運鹽到廷巴克圖出售。地圖只顯示運鹽的方向，每支商隊的實際路線可能不同。',
        evidence: [{ excerpt: '商隊從塔加扎一帶運鹽到廷巴克圖出售。地圖只顯示運鹽的方向，每支商隊的實際路線可能不同。', note: '世界遺產介紹確認塔加扎鹽在廷巴克圖交易，未提供單次商隊路徑。', sourceIds: ['unesco'], caveat: '圖線上的中間轉折是示意位置。' }],
      },
    ],
    sources: [
      { id: 'unesco', kind: 'reference', label: '聯合國教科文組織｜廷巴克圖市場與北方鹽礦', url: 'https://whc.unesco.org/en/list/119' },
      { id: 'met', kind: 'research', label: '大都會藝術博物館｜加奧與桑海帝國', url: 'https://www.metmuseum.org/exhibitions/sahel-art-empire-sahara/inside-the-exhibition' },
    ],
  },
  'caribbean-1492': {
    places: [
      { id: 'palos', name: '帕洛斯', lon: -6.90, lat: 37.23, description: '帕洛斯在西班牙南部的河口一帶。1492 年，哥倫布的船隊從這裏出發。', evidence: [{ excerpt: '帕洛斯在西班牙南部的河口一帶。1492 年，哥倫布的船隊從這裏出發。', note: '拉斯卡薩斯節錄的日誌記載船隊於 1492 年 8 月由西班牙帕洛斯出發。', sourceIds: ['loc-palos'] }] },
      { id: 'gomera', name: '拉戈梅拉島', lon: -17.10, lat: 28.09, description: '拉戈梅拉島屬於加那利群島。船隊在橫渡大西洋前曾在這裏停靠。', evidence: [{ excerpt: '拉戈梅拉島屬於加那利群島。船隊在橫渡大西洋前曾在這裏停靠。', note: '日誌節錄記載船隊由拉戈梅拉島開始跨洋航程。', sourceIds: ['loc-gomera'] }] },
      { id: 'guanahani', name: '瓜納哈尼（約略位置）', lon: -74.47, lat: 24.08, description: '這是船隊在加勒比海最先登陸的島嶼。島址至今仍有爭議。地圖採用其中一個常見說法，標在巴哈馬的聖薩爾瓦多島。', evidence: [{ excerpt: '這是船隊在加勒比海最先登陸的島嶼。島址至今仍有爭議。地圖採用其中一個常見說法，標在巴哈馬的聖薩爾瓦多島。', note: '考古研究確認瓜納哈尼位於巴哈馬群島，現址有多個競爭假說。聖薩爾瓦多島是常見辨認。', sourceIds: ['florida'], caveat: '地圖點僅代表其中一種定位，不能當作確定登陸位置。' }] },
      { id: 'hispaniola', name: '伊斯帕尼奧拉島北岸', lon: -72.11, lat: 19.78, description: '船隊後來到訪這個島。島的北岸一帶曾建有拉納維達據點。', evidence: [{ excerpt: '船隊後來到訪這個島。島的北岸一帶曾建有拉納維達據點。', note: '佛羅里達博物館記述船隊沿海地北岸航行，以及 1492 年建立拉納維達據點。', sourceIds: ['florida-navidad'], caveat: '標記為北岸大概位置，不能視為已確認的遺址座標。' }] },
    ],
    routes: [
      {
        name: '1492 年首次西航的跨洋航段',
        kind: 'sea',
        points: [
          'palos', [-6.92, 37.15], [-7.1, 36.78], [-9.25, 34.8], [-12, 31.4], [-15, 29.2],
          [-15.31, 28.17], [-15.62, 27.68], [-16.7, 27.73], 'gomera', [-17.23, 27.96],
          [-25, 27.6], [-40, 26.9], [-55, 25.8], [-67, 25.5], [-72, 24.41], [-74.26, 24.21], 'guanahani',
        ],
        playbackStops: [
          { placeId: 'palos', action: 'departure', description: '1492 年，哥倫布率領船隊從西班牙南部的帕洛斯啟航。', evidence: [{ excerpt: '1492 年，哥倫布率領船隊從西班牙南部的帕洛斯啟航。', note: '日誌節錄記錄 1492 年 8 月 3 日由帕洛斯開航。', sourceIds: ['loc-palos'] }] },
          { placeId: 'gomera', action: 'passing', description: '船隊先停靠加那利群島的拉戈梅拉島，再向西橫渡大西洋。', evidence: [{ excerpt: '船隊先停靠加那利群島的拉戈梅拉島，再向西橫渡大西洋。', note: '日誌節錄記錄船隊由拉戈梅拉島起航，向西進入大西洋。', sourceIds: ['loc-gomera'] }] },
          { placeId: 'guanahani', action: 'arrival', description: '船隊登上當地原住民稱為瓜納哈尼的島嶼。島嶼的確切位置仍有爭議。', evidence: [{ excerpt: '船隊登上當地原住民稱為瓜納哈尼的島嶼。島嶼的確切位置仍有爭議。', note: '現存日誌節錄和考古研究均記錄瓜納哈尼，對應今天哪座島仍無定論。', sourceIds: ['loc-journal', 'florida'], caveat: '示意點採聖薩爾瓦多島假說。' }] },
        ],
        description: '船隊從帕洛斯出發，經加那利群島抵達加勒比海。地圖按記載的主要停靠點，畫到船隊首次登陸的島嶼。',
        evidence: [{ excerpt: '船隊從帕洛斯出發，經加那利群島抵達加勒比海。地圖按記載的主要停靠點，畫到船隊首次登陸的島嶼。', note: '現存日誌節錄支持帕洛斯、拉戈梅拉及瓜納哈尼的次序。', sourceIds: ['loc-palos', 'loc-gomera', 'loc-journal', 'florida'], caveat: '跨洋中間線段和瓜納哈尼島址都是示意，並非可重建的逐日航跡。' }],
      },
    ],
    sources: [
      { id: 'loc-journal', kind: 'research', label: '倫敦國王學院｜哥倫布日誌及拉斯卡薩斯的節錄', url: 'https://ems.kcl.ac.uk/print/b001.html', locator: '日誌流傳及編者的角色' },
      { id: 'florida-navidad', kind: 'research', label: '佛羅里達自然歷史博物館｜海地北岸與拉納維達', url: 'https://www.floridamuseum.ufl.edu/histarch/research/haiti/en-bas-saline/', locator: 'Columbus and La Navidad' },
      { id: 'loc-palos', kind: 'primary', label: '美國國會圖書館｜日誌節錄的帕洛斯啟航條目', url: 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/personalnarrativ00colu/personalnarrativ00colu.pdf#page=17' },
      { id: 'loc-gomera', kind: 'primary', label: '美國國會圖書館｜日誌節錄的拉戈梅拉啟航條目', url: 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/personalnarrativ00colu/personalnarrativ00colu.pdf#page=22' },
      { id: 'florida', kind: 'research', label: '佛羅里達自然歷史博物館｜瓜納哈尼的地點辨認', url: 'https://www.floridamuseum.ufl.edu/caribarch/education/columbus/' },
    ],
  },
  'atlantic-slave-trade': {
    places: [
      { id: 'ouidah', name: '維達沿岸', lon: 2.10, lat: 6.29, description: '維達位於今天的貝寧沿岸。奴隸商人在這裏買下被奴役的非洲人。Sarah Gally 號把他們強行運往牙買加，於 1714 年抵達。', evidence: [{ excerpt: '維達位於今天的貝寧沿岸。奴隸商人在這裏買下被奴役的非洲人。Sarah Gally 號把他們強行運往牙買加，於 1714 年抵達。', note: 'SlaveVoyages 的個別航次紀錄列出船名、維達的購入地及牙買加的抵達地。', sourceIds: ['slavevoyages'] }] },
      { id: 'jamaica', name: '牙買加金斯敦', lon: -76.80, lat: 17.95, description: '1714 年，Sarah Gally 號抵達牙買加的金斯敦。不同記錄所列的抵達人數有出入。', evidence: [{ excerpt: '1714 年，Sarah Gally 號抵達牙買加的金斯敦。不同記錄所列的抵達人數有出入。', note: 'SlaveVoyages 第 20640 號列明金斯敦。牙買加船舶抵達表也列出 1714 年 11 月 15 日的 Sarah Gally 號。', sourceIds: ['slavevoyages', 'jamaica-arrivals'], caveat: 'SlaveVoyages 航次索引列 370 人，抵達表轉錄列 350 人。兩者有出入，不能確定實數。' }] },
      { id: 'luanda', name: '羅安達', lon: 13.23, lat: -8.80, description: '羅安達是今天安哥拉的重要港口。許多非洲人被迫從這裏登船前往巴西。', evidence: [{ excerpt: '羅安達是今天安哥拉的重要港口。許多非洲人被迫從這裏登船前往巴西。', note: '劍橋大學出版社的研究記述羅安達在安哥拉與巴西之間的強迫跨洋販運中的地位。', sourceIds: ['cambridge'] }] },
      { id: 'rio', name: '里約熱內盧', lon: -43.19, lat: -22.90, description: '里約熱內盧是巴西的重要港口。19 世紀，被販運的非洲人曾被迫在瓦隆古碼頭下船。', evidence: [{ excerpt: '里約熱內盧是巴西的重要港口。19 世紀，被販運的非洲人曾被迫在瓦隆古碼頭下船。', note: '世界遺產委員會記錄瓦隆古碼頭於 1811 年開始建造，用來接收被販運的非洲人。', sourceIds: ['valongo'] }] },
    ],
    routes: [
      {
        name: '西非沿岸往牙買加',
        kind: 'sea',
        forced: true,
        points: [
          'ouidah', [2.10, 6.02], [-1, 3.6], [-15, 1], [-32, 4.7], [-49, 10.1], [-59, 15.2],
          [-62.4, 16.85], [-68.8, 16.0], [-74.7, 16.7], [-76.61, 17.58], [-76.89, 17.88],
          [-76.87, 17.93], [-76.83, 17.94], 'jamaica',
        ],
        playbackStops: [
          { placeId: 'ouidah', action: 'departure', description: '航次資料把維達列為販運者買入非洲人的港口。Sarah Gally 號在 1714 年抵達牙買加。', evidence: [{ excerpt: '航次資料把維達列為販運者買入非洲人的港口。Sarah Gally 號在 1714 年抵達牙買加。', note: '航次資料列出 Sarah Gally 號在維達購入被奴役者並駛往牙買加。', sourceIds: ['slavevoyages'], caveat: '資料記錄購入與航程，未重建每一人的登船位置和經歷。' }] },
          { placeId: 'jamaica', action: 'arrival', description: '被販運的非洲人在金斯敦被迫下船。抵達人數的記錄有出入。上岸後，他們仍然受奴役。', evidence: [{ excerpt: '被販運的非洲人在金斯敦被迫下船。抵達人數的記錄有出入。', note: '資料庫與牙買加抵達表都記錄這艘船到達牙買加，但兩者列出的人數不同。', sourceIds: ['slavevoyages', 'jamaica-arrivals'], caveat: 'SlaveVoyages 航次索引列 370 人，抵達表轉錄列 350 人。兩者有出入，不能確定實數。' }, { excerpt: '上岸後，他們仍然受奴役。', note: '航次資料把這些人記作被奴役者，抵達並不意味取得自由。', sourceIds: ['slavevoyages'] }] },
        ],
        description: '1714 年，Sarah Gally 號把被奴役的非洲人從維達強行運往金斯敦。地圖連起販運者買入和迫使被奴役者下船的兩個港口。',
        evidence: [{ excerpt: '1714 年，Sarah Gally 號把被奴役的非洲人從維達強行運往金斯敦。地圖連起販運者買入和迫使被奴役者下船的兩個港口。', note: 'SlaveVoyages 紀錄確認船名、年代、購入和下船港。', sourceIds: ['slavevoyages'], caveat: '中間曲線是地圖示意，不能當作 Sarah Gally 號的精確航跡。' }],
      },
      {
        name: '安哥拉往巴西',
        kind: 'sea',
        forced: true,
        points: [
          'luanda', [13.12, -8.69], [12.89, -8.72], [12.38, -9.6], [8, -12], [-3, -15], [-16, -18], [-32, -21.5],
          [-40.5, -23.6], [-43.05, -23.10], [-43.14, -22.96], [-43.15, -22.91], 'rio',
        ],
        playbackStops: [
          { placeId: 'luanda', action: 'departure', description: '許多非洲人被迫在羅安達登船，從安哥拉被運往巴西。', evidence: [{ excerpt: '許多非洲人被迫在羅安達登船，從安哥拉被運往巴西。', note: '安哥拉與巴西之間的強迫販運是研究記述的主要跨洋方向。', sourceIds: ['cambridge'], caveat: '此站概括多次航行，不代表某一艘具名船隻。' }] },
          { placeId: 'rio', action: 'arrival', description: '19 世紀，被販運到里約熱內盧的非洲人，有些被迫在瓦隆古碼頭下船。', evidence: [{ excerpt: '19 世紀，被販運到里約熱內盧的非洲人，有些被迫在瓦隆古碼頭下船。', note: '世界遺產介紹記錄瓦隆古碼頭於 19 世紀用於被奴役非洲人下船。', sourceIds: ['valongo'], caveat: '此碼頭史料不表示上方每次安哥拉航行都曾使用它。' }] },
        ],
        description: '奴隸商人多次把非洲人從羅安達強行運往里約熱內盧。地圖顯示從安哥拉到巴西的大致方向。每次航行經過的海域和停靠地點可能不同。',
        evidence: [{ excerpt: '奴隸商人多次把非洲人從羅安達強行運往里約熱內盧。地圖顯示從安哥拉到巴西的大致方向。每次航行經過的海域和停靠地點可能不同。', note: '安哥拉至巴西的強迫販運有長期研究。里約熱內盧的碼頭遺址確認當地的抵達史。', sourceIds: ['cambridge', 'rio-luanda', 'valongo'], caveat: '線條綜合代表跨洋方向，並非一艘船的逐段航海紀錄。' }],
      },
    ],
    sources: [
      { id: 'slavevoyages', kind: 'research', label: 'SlaveVoyages｜Sarah Gally 號由維達至金斯敦的航程記錄', url: 'https://www.slavevoyages.org/voyage/20640' },
      { id: 'jamaica-arrivals', kind: 'primary', label: '牙買加船舶抵達表轉錄（1702–1756）', url: 'https://www.academia.edu/99629244/Jamaica_slave_ship_arrivals_1702_1756', locator: '1714 年 11 月 15 日 Sarah Gally 一行' },
      { id: 'cambridge', kind: 'research', label: '劍橋大學出版社｜安哥拉與巴西的跨大西洋奴隸貿易', url: 'https://assets.cambridge.org/97805218/63308/excerpt/9780521863308_excerpt.pdf#page=1' },
      { id: 'rio-luanda', kind: 'research', label: '《全球奴隸制期刊》｜跨南大西洋的販運', url: 'https://brill.com/view/journals/jgs/2/3/article-p337_6.pdf#page=28', locator: '第 364–365 頁及表六' },
      { id: 'valongo', kind: 'reference', label: '聯合國教科文組織｜瓦隆古碼頭列入世界遺產的決議', url: 'https://whc.unesco.org/en/decisions/6907/', locator: 'Outstanding Universal Value' },
    ],
  },
  malacca: {
    places: [
      { id: 'goa', name: '果阿', lon: 73.91, lat: 15.51, description: '果阿是葡萄牙在印度的據點之一。阿爾布克爾克從這一帶調派船隊前往馬六甲。', evidence: [{ excerpt: '果阿是葡萄牙在印度的據點之一。阿爾布克爾克從這一帶調派船隊前往馬六甲。', note: '史學著作記載阿爾布克爾克在果阿集結，1511 年由此啟航。', sourceIds: ['stephens'] }] },
      { id: 'cochin', name: '科欽（今科契）', lon: 76.27, lat: 9.93, description: '1511 年，阿爾布克爾克從果阿出發，先到印度西南岸的科欽，再駛往馬六甲。', evidence: [{ excerpt: '1511 年，阿爾布克爾克從果阿出發，先到印度西南岸的科欽，再駛往馬六甲。', note: '史學著作明列這次航行先到科欽，再前往馬六甲。', sourceIds: ['stephens'] }] },
      { id: 'malacca-port', name: '馬六甲', lon: 102.24, lat: 2.19, description: '馬六甲是蘇丹國的首都和商港。1511 年，葡萄牙艦隊攻佔這裏。', evidence: [{ excerpt: '馬六甲是蘇丹國的首都和商港。1511 年，葡萄牙艦隊攻佔這裏。', note: '史學著作記述 1511 年葡萄牙艦隊攻下馬六甲。當地是蘇丹國港市。', sourceIds: ['stephens'] }] },
    ],
    routes: [
      {
        name: '由印度西岸往馬六甲',
        kind: 'sea',
        points: [
          'goa', [73.84, 15.51], [73.59, 15.50], [74.0, 13.0], [75.25, 10.25], 'cochin', [76.71, 7.71],
          [79.4, 5.66], [82.81, 5.56], [88.0, 6.5], [95.0, 6.3], [98.16, 5.83],
          [100.52, 3.79], [100.85, 2.95], [101.36, 2.35], 'malacca-port',
        ],
        playbackStops: [
          { placeId: 'goa', action: 'departure', description: '葡萄牙艦隊從印度西岸的果阿一帶出發，前往馬六甲。', evidence: [{ excerpt: '葡萄牙艦隊從印度西岸的果阿一帶出發，前往馬六甲。', note: '史學著作記述阿爾布克爾克由果阿率艦隊前往馬六甲。', sourceIds: ['stephens'] }] },
          { placeId: 'cochin', action: 'passing', description: '艦隊離開果阿後，先停靠科欽，再駛向馬六甲。', evidence: [{ excerpt: '艦隊離開果阿後，先停靠科欽，再駛向馬六甲。', note: '原文的行程次序為果阿、科欽、馬六甲。', sourceIds: ['stephens'] }] },
          { placeId: 'malacca-port', action: 'arrival', description: '1511 年，葡萄牙艦隊抵達馬六甲，攻佔了港口。', evidence: [{ excerpt: '1511 年，葡萄牙艦隊抵達馬六甲，攻佔了港口。', note: '史學著作將攻佔馬六甲記於 1511 年。', sourceIds: ['stephens'] }] },
        ],
        description: '1511 年，葡萄牙艦隊從果阿出發，經科欽前往馬六甲。史料沒有逐段記下海路，圖上只顯示航行方向。',
        evidence: [{ excerpt: '1511 年，葡萄牙艦隊從果阿出發，經科欽前往馬六甲。史料沒有逐段記下海路，圖上只顯示航行方向。', note: '史學著作確認三地次序，但所引段落沒有可逐點重建的航海位置。', sourceIds: ['stephens'], caveat: '中間座標是地理示意，不應當作精確航線。' }],
      },
    ],
    sources: [
      { id: 'stephens', kind: 'research', label: '《印度統治者》｜阿爾布克爾克與馬六甲戰役', url: 'https://www.gutenberg.org/files/31226/31226-h/31226-h.htm#CHAPTER_IV' },
    ],
  },
  potosi: {
    places: [
      { id: 'cerro-rico', name: '波托西銀山', lon: -65.75, lat: -19.62, description: '這座山在波托西城旁。1545 年，西班牙殖民時期的採銀業在這裏興起。', evidence: [{ excerpt: '這座山在波托西城旁。1545 年，西班牙殖民時期的採銀業在這裏興起。', note: '世界遺產資料記錄銀山與波托西城的關係，以及 1545 年開始的採礦史。', sourceIds: ['unesco', 'unesco-mine'] }] },
      { id: 'mint', name: '波托西鑄幣廠', lon: -65.75, lat: -19.59, description: '殖民政府在波托西用白銀鑄造錢幣。圖上標示現存鑄幣廠的位置。', evidence: [{ excerpt: '殖民政府在波托西用白銀鑄造錢幣。圖上標示現存鑄幣廠的位置。', note: '世界遺產介紹把皇家鑄幣廠列入波托西歷史建築，與銀礦經濟相連。', sourceIds: ['unesco'], caveat: '標記是現存建築的位置，並非所有殖民時期鑄幣活動的位置。' }] },
      { id: 'arica', name: '阿里卡港', lon: -70.32, lat: -18.47, description: '阿里卡是今天智利北部的港口，曾轉運白銀和礦場用的水銀。', evidence: [{ excerpt: '阿里卡是今天智利北部的港口，曾轉運白銀和礦場用的水銀。', note: '智利的歷史研究明述殖民時期白銀與水銀都經過阿里卡港。', sourceIds: ['historia'] }] },
    ],
    routes: [
      {
        name: '波托西至阿里卡的白銀陸路',
        kind: 'land',
        points: ['mint', [-66.54, -19.0], [-67.51, -18.78], [-68.42, -18.55], [-69.03, -18.28], [-69.89, -18.45], 'arica'],
        playbackStops: [
          { placeId: 'mint', action: 'departure', description: '白銀從波托西城運往海岸。地圖用鑄幣廠的位置代表波托西城。', evidence: [{ excerpt: '白銀從波托西城運往海岸。地圖用鑄幣廠的位置代表波托西城。', note: '研究記述波托西至阿里卡的白銀運輸。世界遺產資料確認鑄幣廠位於波托西城。', sourceIds: ['historia', 'unesco'], caveat: '鑄幣廠是城市標記，不能解讀為每批白銀的實際起運點。' }] },
          { placeId: 'arica', action: 'arrival', description: '白銀運抵阿里卡港，再裝船經海路轉運。', evidence: [{ excerpt: '白銀運抵阿里卡港，再裝船經海路轉運。', note: '研究以阿里卡作為連接波托西礦業與海上貨運的港口。', sourceIds: ['historia'] }] },
        ],
        description: '殖民時期，白銀從波托西經安第斯山區運到阿里卡港。礦場用的水銀也從港口運回礦區。地圖只顯示兩地之間的運輸方向。',
        evidence: [{ excerpt: '殖民時期，白銀從波托西經安第斯山區運到阿里卡港。礦場用的水銀也從港口運回礦區。地圖只顯示兩地之間的運輸方向。', note: '歷史研究記錄阿里卡港的白銀及水銀雙向交易，並指出使用既有安第斯道路。', sourceIds: ['historia'], caveat: '中間座標沒有逐點史料定位，不能視為某一條確定道路。' }],
      },
    ],
    sources: [
      { id: 'historia', kind: 'research', label: '智利天主教大學《Historia》｜阿里卡與波托西之間的白銀大道', url: 'https://revistahistoria.uc.cl/index.php/rhis/article/download/7620/7152/13856#page=2' },
      { id: 'unesco', kind: 'reference', label: '聯合國教科文組織｜波托西銀山與鑄幣廠', url: 'https://whc.unesco.org/en/list/420', locator: 'City of Potosí' },
      { id: 'unesco-mine', kind: 'reference', label: '聯合國教科文組織｜波托西銀山開採', url: 'https://whc.unesco.org/en/activities/747/' },
    ],
  },
  'manila-galleons': {
    places: [
      { id: 'manila', name: '馬尼拉灣', lon: 120.96, lat: 14.58, description: '商人在這一帶把亞洲商品裝上船。船隊也曾使用馬尼拉灣內的甲米地港。', evidence: [{ excerpt: '商人在這一帶把亞洲商品裝上船。船隊也曾使用馬尼拉灣內的甲米地港。', note: '甲米地省政府記載該港是馬尼拉至阿卡普爾科帆船的出入港。貨物研究記錄亞洲商品東運。', sourceIds: ['cavite', 'guampedia'], caveat: '地圖點標示馬尼拉灣區域，不是甲米地港碼頭的精確位置。' }] },
      { id: 'san-bernardino', name: '聖貝納迪諾海峽', lon: 124.27, lat: 12.62, description: '這條海峽連接菲律賓群島和太平洋。帆船常從這裏進出。', evidence: [{ excerpt: '這條海峽連接菲律賓群島和太平洋。帆船常從這裏進出。', note: '海事史研究記錄東行由此出海、西行由此進入群島的常見航法。', sourceIds: ['bankoff'], caveat: '常見航法不等於所有航次必經。' }] },
      { id: 'guam', name: '關島', lon: 144.65, lat: 13.30, description: '帆船從墨西哥向西駛往菲律賓，途中可以在馬里亞納群島一帶停靠，補充物資。', evidence: [{ excerpt: '帆船從墨西哥向西駛往菲律賓，途中可以在馬里亞納群島一帶停靠，補充物資。', note: 'Guampedia 記述西行帆船經馬里亞納群島，並於關島換取食物和水。', sourceIds: ['guampedia'], caveat: '1668 年才有必須停靠關島的王室命令。實際仍有帆船未停靠。' }] },
      { id: 'acapulco', name: '阿卡普爾科', lon: -99.88, lat: 16.84, description: '阿卡普爾科位於墨西哥西岸。船員在這裏卸下亞洲商品，把美洲白銀裝上西行的船。', evidence: [{ excerpt: '阿卡普爾科位於墨西哥西岸。船員在這裏卸下亞洲商品，把美洲白銀裝上西行的船。', note: 'Guampedia 記述東行貨物包括亞洲絲綢、瓷器，西行貨物包括美洲銀幣和銀錠。', sourceIds: ['guampedia'] }] },
    ],
    routes: [
      {
        name: '東行：北太平洋往墨西哥',
        kind: 'sea',
        points: [
          'manila', [120.65, 14.34], [120.49, 14.30], [120.33, 14.04], [120.46, 13.75],
          [120.67, 13.69], [121.08, 13.58], [121.48, 13.54], [121.71, 13.38], [121.81, 13.04],
          [122.43, 13.02], [122.87, 12.85], [123.29, 12.67], [123.57, 12.75], [123.71, 12.75],
          [123.83, 12.67], [123.90, 12.59], [124.02, 12.55], [124.09, 12.54], [124.136, 12.568], [124.151, 12.590],
          [124.204, 12.595], 'san-bernardino', [124.53, 12.66], [125.75, 13.62],
          [128, 21], [136, 30], [143, 34.6], [153, 38], [166, 39], [178, 40], [-170, 40],
          [-152, 38], [-136, 37], [-125.2, 38], [-122.3, 35.6], [-119.9, 32.1], [-117, 28.9],
          [-114.2, 25.8], [-110.6, 21.4], [-106.1, 18.5], [-103.2, 17.1], [-100.05, 16.49],
          [-99.91, 16.77], 'acapulco',
        ],
        playbackStops: [
          { placeId: 'manila', action: 'departure', description: '帆船可以從馬尼拉灣的甲米地港啟航，載着亞洲商品出海。', evidence: [{ excerpt: '帆船可以從馬尼拉灣的甲米地港啟航，載着亞洲商品出海。', note: '甲米地省政府確認該港為帆船出發港。Guampedia 列出東行亞洲貨物。', sourceIds: ['cavite', 'guampedia'] }] },
          { placeId: 'san-bernardino', action: 'passing', description: '帆船穿過聖貝納迪諾海峽，從菲律賓群島駛入太平洋。', evidence: [{ excerpt: '帆船穿過聖貝納迪諾海峽，從菲律賓群島駛入太平洋。', note: 'Guampedia 記錄東行船通過聖貝納迪諾海峽進入外海。', sourceIds: ['guampedia'] }] },
          { placeId: 'acapulco', action: 'arrival', description: '帆船抵達墨西哥西岸。船員在港口卸下絲綢、瓷器等亞洲商品。', evidence: [{ excerpt: '帆船抵達墨西哥西岸。船員在港口卸下絲綢、瓷器等亞洲商品。', note: 'Guampedia 記錄東行終點是阿卡普爾科，船載亞洲絲綢與瓷器等商品。', sourceIds: ['guampedia'] }] },
        ],
        description: '帆船離開菲律賓後，通常先北上尋找西風，再橫渡北太平洋，沿北美西岸南下墨西哥。地圖顯示後來常用的航線。',
        evidence: [{ excerpt: '帆船離開菲律賓後，通常先北上尋找西風，再橫渡北太平洋，沿北美西岸南下墨西哥。地圖顯示後來常用的航線。', note: 'Guampedia 記述東行經日本附近的西風帶、北美西岸及阿卡普爾科。', sourceIds: ['guampedia'], caveat: '曲線是常見方向概覽，各船實際航跡和靠岸情況不同。' }],
      },
      {
        name: '西行：經關島一帶往菲律賓',
        kind: 'sea',
        points: [
          'acapulco', [-99.91, 16.77], [-100.05, 16.49], [-104, 13.4], [-120, 12.8], [-145, 13],
          [-166, 13], [178, 13.4], [158, 13.7], [146.0, 13.6], [145.0, 13.4], [144.76, 13.16],
          [144.57, 13.25], 'guam', [144.54, 13.29], [136, 13.33], [128, 13.23], [125.75, 13.62],
          [124.53, 12.66], 'san-bernardino', [124.204, 12.595], [124.151, 12.590], [124.136, 12.568],
          [124.09, 12.54], [124.02, 12.55], [123.90, 12.59], [123.83, 12.67], [123.71, 12.75],
          [123.57, 12.75], [123.29, 12.67], [122.87, 12.85], [122.43, 13.02], [121.81, 13.04],
          [121.71, 13.38], [121.48, 13.54], [121.08, 13.58], [120.67, 13.69], [120.46, 13.75],
          [120.33, 14.04], [120.49, 14.30], [120.65, 14.34], 'manila',
        ],
        playbackStops: [
          { placeId: 'acapulco', action: 'departure', description: '帆船從墨西哥西岸出發，船上載着美洲白銀。', evidence: [{ excerpt: '帆船從墨西哥西岸出發，船上載着美洲白銀。', note: 'Guampedia 記述由阿卡普爾科出發的西行帆船載有銀幣和銀錠。', sourceIds: ['guampedia'] }] },
          { placeId: 'guam', action: 'supplies', description: '帆船向西航行，途中可以在關島近岸向查莫羅人換取食水和水果。', evidence: [{ excerpt: '帆船向西航行，途中可以在關島近岸向查莫羅人換取食水和水果。', note: 'Guampedia 記述船員在近岸與查莫羅人交換水、水果和其他補給。', sourceIds: ['guampedia'], caveat: '1668 年後關島才成為法定停靠點，且並非所有船都成功停靠。' }] },
          { placeId: 'san-bernardino', action: 'passing', description: '帆船從太平洋穿過聖貝納迪諾海峽，駛入菲律賓群島水域。', evidence: [{ excerpt: '帆船從太平洋穿過聖貝納迪諾海峽，駛入菲律賓群島水域。', note: '海事史研究記述西行帆船在這一緯度進入聖貝納迪諾海峽。', sourceIds: ['bankoff'], caveat: '這是典型航法的站點，並非每艘船的可核對停靠紀錄。' }] },
          { placeId: 'manila', action: 'arrival', description: '帆船回到馬尼拉灣。船上的美洲白銀從這裏流入亞洲各地的市場。', evidence: [{ excerpt: '帆船回到馬尼拉灣。船上的美洲白銀從這裏流入亞洲各地的市場。', note: 'Guampedia 記錄西行船以馬尼拉為終點並載有美洲白銀。', sourceIds: ['guampedia'] }] },
        ],
        description: '西行帆船主要靠較低緯度的信風前進。途中可以在關島一帶補充物資，再駛往菲律賓。天氣和各年代的航行習慣都會影響行程。',
        evidence: [{ excerpt: '西行帆船主要靠較低緯度的信風前進。途中可以在關島一帶補充物資，再駛往菲律賓。天氣和各年代的航行習慣都會影響行程。', note: 'Guampedia 描述 10–15 度緯度的西行航帶、馬里亞納補給及不同航次的差異。', sourceIds: ['guampedia'], caveat: '關島只在 1668 年後成為法定停靠點，且仍有船未停。圖線不是單次航跡。' }],
      },
    ],
    sources: [
      { id: 'guampedia', kind: 'research', label: 'Guampedia｜帆船東行與西行的停靠點', url: 'https://www.guampedia.com/stops-along-the-manila-galleon-trade-route/' },
      { id: 'cavite', kind: 'reference', label: '甲米地省政府｜甲米地港與馬尼拉帆船貿易', url: 'https://cavite.gov.ph/province/brief-history-of-cavite/' },
      { id: 'bankoff', kind: 'research', label: '《Environment and History》｜帆船航線與太平洋風帶', url: 'https://www.environmentandsociety.org/sites/default/files/key_docs/bankoff-12-1.pdf#page=9' },
    ],
  },
  banda: {
    places: [
      { id: 'banda-neira', name: '班達奈拉島', lon: 129.90, lat: -4.52, description: '班達群島的港口之一就在這裏。荷蘭東印度公司曾在島上建立據點。', evidence: [{ excerpt: '班達群島的港口之一就在這裏。荷蘭東印度公司曾在島上建立據點。', note: '博物館研究記述班達奈拉的港口與公司於 1609 年在島上完成的拿騷堡。', sourceIds: ['westfries'] }] },
      { id: 'lontor', name: '隆托爾（大班達島）', lon: 129.92, lat: -4.55, description: '島上居民種植肉豆蔻。1621 年，荷蘭東印度公司攻佔了這座島。', evidence: [{ excerpt: '島上居民種植肉豆蔻。1621 年，荷蘭東印度公司攻佔了這座島。', note: '荷蘭國家海事博物館記述隆托爾的肉豆蔻生產和 1621 年征服。', sourceIds: ['maritime'] }] },
      { id: 'batavia', name: '巴達維亞（今雅加達）', lon: 106.81, lat: -6.12, description: '巴達維亞是荷蘭東印度公司的據點。公司強迫部分被俘的班達居民遷到這裏。', evidence: [{ excerpt: '巴達維亞是荷蘭東印度公司的據點。公司強迫部分被俘的班達居民遷到這裏。', note: '西弗里斯博物館研究記述近 800 名被俘班達人遭遷往巴達維亞。', sourceIds: ['westfries'] }] },
    ],
    routes: [
      {
        name: '班達群島往巴達維亞的強迫遷徙',
        kind: 'sea',
        forced: true,
        points: [
          'banda-neira', [129.87, -4.53], [129.75, -4.75], [127.5, -4.96], [125.2, -5.76],
          [122.15, -6.92], [120.14, -6.90], [118.0, -6.6], [114.5, -5.6], [111.55, -5.75],
          [108.35, -5.6], [106.85, -5.9], 'batavia',
        ],
        playbackStops: [
          { placeId: 'banda-neira', action: 'departure', description: '部分班達居民被俘後，被迫登船。圖上用班達奈拉島代表出發地一帶。', evidence: [{ excerpt: '部分班達居民被俘後，被迫登船。圖上用班達奈拉島代表出發地一帶。', note: '博物館研究記述被俘班達人被裝船運離群島，但未指定單一出發碼頭。', sourceIds: ['westfries'], caveat: '班達奈拉標記只代表群島港口，不是有證據的實際登船點。' }] },
          { placeId: 'batavia', action: 'arrival', description: '部分被俘居民被迫住在巴達維亞城外。後來有婦女和兒童被送回班達，在種植園受奴役。', evidence: [{ excerpt: '部分被俘居民被迫住在巴達維亞城外。後來有婦女和兒童被送回班達，在種植園受奴役。', note: '研究記錄倖存者在城外被分配土地。其後部分男子被扣留，婦女與兒童被送回班達強迫勞動。', sourceIds: ['westfries'] }] },
        ],
        description: '征服群島後，公司用船把部分被俘居民強行送往巴達維亞。圖上用群島的一座港口代表出發地，船隻實際經過的海域可能不同。',
        evidence: [{ excerpt: '征服群島後，公司用船把部分被俘居民強行送往巴達維亞。圖上用群島的一座港口代表出發地，船隻實際經過的海域可能不同。', note: '博物館研究確認 1621 年征服後近 800 名被俘班達人遭船運至巴達維亞。', sourceIds: ['westfries'], caveat: '史料未在這個來源中交代逐段海路與確切登船港。' }],
      },
    ],
    sources: [
      { id: 'westfries', kind: 'research', label: '西弗里斯博物館｜1621 年征服與被俘居民的去向', url: 'https://pala.westfriesmuseum.nl/1621-2/1621-article/?lang=en' },
      { id: 'maritime', kind: 'reference', label: '荷蘭國家海事博物館｜班達群島和肉豆蔻貿易', url: 'https://www.hetscheepvaartmuseum.com/whats-on/exhibitions/i-love-banda/history-banda-islands' },
    ],
  },
};
