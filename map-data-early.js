export const earlyMaps = {
  'zheng-he': {
    places: [
      { id: 'changle', name: '福建長樂', lon: 119.64, lat: 25.96, description: '明朝船隊在福建集結和整備的地區，圖上標示閩江口一帶。' },
      { id: 'malacca', name: '馬六甲', lon: 102.24, lat: 2.19, description: '船隊曾到訪的海峽港口，也是印度洋與南海間的商貿樞紐。' },
      { id: 'calicut', name: '古里（今科澤科德）', lon: 75.76, lat: 11.25, description: '印度西南岸的商港，是早期航行的主要目的地。' },
      { id: 'aden', name: '亞丁', lon: 45.02, lat: 12.79, description: '第五次航行曾到訪的阿拉伯半島港口，鄰近紅海入口。' },
      { id: 'malindi', name: '馬林迪', lon: 40.13, lat: -3.22, description: '第五次航行到訪的東非港口，位於今天的肯尼亞。' },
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
          { placeId: 'changle', action: 'departure', description: '明朝船隊曾在長樂集結，等待合適的風向出海。' },
          { placeId: 'malacca', action: 'passing', description: '船隊曾停靠馬六甲。商船常經這一帶往來南海和印度洋。' },
          { placeId: 'calicut', action: 'arrival', description: '船隊到訪印度西南岸的古里。這座商港是早期遠航的主要目的地之一。' },
        ],
        description: '示意早期航行所到的中國沿海、東南亞和印度港口。船隊分多次出航，各次停靠地點有所不同。',
      },
      {
        name: '第五次航行的東非航段',
        kind: 'sea',
        points: [
          'aden', [45.34, 12.53], [48.4, 12.33], [51.1, 12.23], [52.39, 11.31],
          [51.22, 8.0], [48.76, 4.6], [45.55, 1.54], [43.9, -0.16], [42.1, -2.0], 'malindi',
        ],
        playbackStops: [
          { placeId: 'aden', action: 'departure', description: '第五次航行期間，船隊由亞丁一帶續往東非海岸。' },
          { placeId: 'malindi', action: 'arrival', description: '船隊到訪馬林迪。這座港口位於今天的肯尼亞，是圖示航段的終點。' },
        ],
        description: '船隊在 1417–1419 年間從亞丁一帶前往東非海岸，曾到摩加迪沙、布拉瓦和馬林迪。線條只示意這一段。',
      },
    ],
    sources: [
      { label: '哥倫比亞大學｜七次明朝遠航及停靠港', url: 'https://afe.easia.columbia.edu/special/china_1000ce_mingvoyages.htm' },
      { label: '澳門文化局《文化雜誌》｜鄭和船隊啟航地', url: 'https://www.icm.gov.mo/rc/viewer/pdfViewerParts/10058/3260#page=3' },
    ],
  },
  songhai: {
    places: [
      { id: 'taghaza', name: '塔加扎鹽礦附近', lon: -4.99, lat: 23.61, description: '撒哈拉沙漠的歷史鹽產區，礦址在今天馬里北部，圖上標示約略位置。' },
      { id: 'timbuktu', name: '廷巴克圖', lon: -3.0, lat: 16.77, description: '商隊在此買賣鹽、黃金和手稿的市場，也是學術中心。' },
      { id: 'gao', name: '加奧', lon: -0.05, lat: 16.27, description: '尼日爾河畔的桑海帝國中心，也是跨撒哈拉貿易的重鎮。' },
    ],
    routes: [
      {
        name: '從沙漠鹽礦到廷巴克圖',
        kind: 'land',
        points: ['taghaza', [-4.92, 22.18], [-4.54, 20.7], [-3.88, 19.43], [-3.38, 18.1], 'timbuktu'],
        playbackStops: [
          { placeId: 'taghaza', action: 'departure', description: '商隊從塔加扎鹽礦一帶出發，把鹽運過撒哈拉沙漠。' },
          { placeId: 'timbuktu', action: 'arrival', description: '商隊把鹽帶到廷巴克圖出售。這個市場也買賣黃金和手稿。' },
        ],
        description: '商隊由塔加扎一帶把鹽運到廷巴克圖出售。線條表示兩地之間的貿易方向，實際路線會隨水源和季節而變。',
      },
    ],
    sources: [
      { label: '聯合國教科文組織｜廷巴克圖市場與北方鹽礦', url: 'https://unispal.un.org/pdfs/WHC-1337COMINF7A.pdf#page=24' },
      { label: '大都會藝術博物館｜加奧與桑海帝國', url: 'https://www.metmuseum.org/exhibitions/sahel-art-empire-sahara/inside-the-exhibition' },
    ],
  },
  'caribbean-1492': {
    places: [
      { id: 'palos', name: '帕洛斯', lon: -6.90, lat: 37.23, description: '位於西班牙南部河口一帶，哥倫布船隊在 1492 年從這裏啟航。' },
      { id: 'gomera', name: '拉戈梅拉島', lon: -17.10, lat: 28.09, description: '加那利群島的一座島，是船隊橫渡大西洋前的停靠點。' },
      { id: 'guanahani', name: '瓜納哈尼（約略位置）', lon: -74.47, lat: 24.08, description: '船隊在加勒比海最先登陸的島嶼，確切位置仍有爭議。圖上採用巴哈馬聖薩爾瓦多島這一常見辨認。' },
      { id: 'hispaniola', name: '伊斯帕尼奧拉島北岸', lon: -72.11, lat: 19.78, description: '船隊其後到訪的島嶼，北岸一帶曾建有拉納維達據點。' },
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
          { placeId: 'palos', action: 'departure', description: '1492 年，哥倫布船隊由西班牙南部的帕洛斯啟航。' },
          { placeId: 'gomera', action: 'passing', description: '船隊先停靠加那利群島的拉戈梅拉島，其後向西橫渡大西洋。' },
          { placeId: 'guanahani', action: 'arrival', description: '船隊登上原住民稱為瓜納哈尼的島嶼。確切島址仍有爭議。' },
        ],
        description: '這條線由帕洛斯經加那利群島畫到加勒比海初次登陸地，依記載的主要站點示意。',
      },
    ],
    sources: [
      { label: '美國國會圖書館｜首次西航航海日誌的館藏說明', url: 'https://www.loc.gov/static/research-centers/rare-book-and-special-collections/documents/Henry%20Harrisse.pdf#page=12' },
      { label: '佛羅里達自然歷史博物館｜瓜納哈尼的地點辨認', url: 'https://www.floridamuseum.ufl.edu/caribarch/education/columbus/' },
    ],
  },
  'atlantic-slave-trade': {
    places: [
      { id: 'ouidah', name: '維達沿岸', lon: 2.10, lat: 6.29, description: '今天貝寧的沿海地區。有人被帶到這一帶，繼而被迫登上跨洋船隻。' },
      { id: 'jamaica', name: '牙買加金斯敦', lon: -76.80, lat: 17.95, description: '牙買加的港口。跨洋船隻運來的被奴役者在這一帶被出售，不少人被迫在種植園勞動。' },
      { id: 'luanda', name: '羅安達', lon: 13.23, lat: -8.80, description: '今天安哥拉的重要港口，許多被奴役者由此被運往巴西。' },
      { id: 'rio', name: '里約熱內盧', lon: -43.19, lat: -22.90, description: '巴西的重要抵達港。19 世紀的瓦隆古碼頭是其中一處強迫下船的地點。' },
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
          { placeId: 'ouidah', action: 'departure', description: '1714 年，非洲人在維達沿岸被迫登上莎拉號，被運往牙買加。' },
          { placeId: 'jamaica', action: 'arrival', description: '被販運的非洲人在金斯敦被迫下船，繼續受奴隸制度控制。' },
        ],
        description: '以 1714 年莎拉號從維達強迫運送被奴役者到金斯敦的航程為例，按記錄的出發及抵達地點示意跨洋航段。',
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
          { placeId: 'luanda', action: 'departure', description: '許多被奴役的非洲人在羅安達被迫登船，從安哥拉被運往巴西。' },
          { placeId: 'rio', action: 'arrival', description: '瓦隆古碼頭是 19 世紀被販運的非洲人在里約熱內盧被迫下船的地點之一。' },
        ],
        description: '羅安達和里約熱內盧之間有多次強迫跨洋運送。這條線展示其中一個常見方向，涵蓋的海域及停靠點會隨航次而變。',
      },
    ],
    sources: [
      { label: 'SlaveVoyages｜莎拉號由維達至金斯敦的航程記錄', url: 'https://www.slavevoyages.org/voyage/20640' },
      { label: '牙買加港口船隻紀錄（1702–1756 年）', url: 'https://www.academia.edu/99629244/Jamaica_slave_ship_arrivals_1702_1756' },
      { label: '劍橋大學出版社｜安哥拉與巴西的跨大西洋奴隸貿易', url: 'https://assets.cambridge.org/97805218/63308/excerpt/9780521863308_excerpt.pdf#page=8' },
    ],
  },
  malacca: {
    places: [
      { id: 'goa', name: '果阿', lon: 73.91, lat: 15.51, description: '葡萄牙在印度的據點之一，阿爾布克爾克從這一帶調動前往馬六甲的力量。' },
      { id: 'malacca-port', name: '馬六甲', lon: 102.24, lat: 2.19, description: '馬六甲蘇丹國的首都及商港，葡萄牙艦隊在 1511 年攻佔這裏。' },
    ],
    routes: [
      {
        name: '由印度西岸往馬六甲',
        kind: 'sea',
        points: [
          'goa', [73.84, 15.51], [73.59, 15.50], [74.0, 13.0], [75.25, 10.25], [76.71, 7.71],
          [79.4, 5.66], [82.81, 5.56], [88.0, 6.5], [95.0, 6.3], [98.16, 5.83],
          [100.52, 3.79], [100.85, 2.95], [101.36, 2.35], 'malacca-port',
        ],
        playbackStops: [
          { placeId: 'goa', action: 'departure', description: '葡萄牙艦隊由印度西岸的果阿一帶出發，前往馬六甲。' },
          { placeId: 'malacca-port', action: 'arrival', description: '1511 年，葡萄牙艦隊抵達並攻佔馬六甲港。' },
        ],
        description: '1511 年葡萄牙艦隊由印度一帶出發攻打馬六甲。線條示意經印度洋和海峽的航行方向，途中各站因史料而異。',
      },
    ],
    sources: [
      { label: '《印度統治者》｜阿爾布克爾克與馬六甲戰役', url: 'https://www.gutenberg.org/files/31226/31226-h/31226-h.htm#CHAPTER_V' },
      { label: '馬來西亞國家博物館｜參與戰役的葡萄牙船隻', url: 'https://www.muziumnegara.gov.my/index.php/ms/model-kapal-portugis-flor-de-la-mar' },
    ],
  },
  potosi: {
    places: [
      { id: 'cerro-rico', name: '波托西銀山', lon: -65.75, lat: -19.62, description: '波托西城旁的山，銀礦在 1545 年開始開採。' },
      { id: 'mint', name: '波托西鑄幣廠', lon: -65.75, lat: -19.59, description: '殖民政府在波托西以白銀鑄幣的地方，圖上標示現存鑄幣廠館址。' },
      { id: 'arica', name: '阿里卡港', lon: -70.32, lat: -18.47, description: '今天智利北部的港口，曾經轉運白銀及供礦場使用的水銀。' },
    ],
    routes: [
      {
        name: '波托西至阿里卡的白銀陸路',
        kind: 'land',
        points: ['mint', [-66.54, -19.0], [-67.51, -18.78], [-68.42, -18.55], [-69.03, -18.28], [-69.89, -18.45], 'arica'],
        playbackStops: [
          { placeId: 'mint', action: 'departure', description: '波托西出產的白銀從城內運往海岸。地圖以鑄幣廠標示波托西城。' },
          { placeId: 'arica', action: 'arrival', description: '白銀抵達阿里卡港，再由船隻沿海路轉運。' },
        ],
        description: '殖民時期，白銀從波托西越過安第斯山區運往阿里卡，港口另向礦區轉運水銀。圖線大致沿其中一條歷史道路。',
      },
    ],
    sources: [
      { label: '智利天主教大學《Historia》｜阿里卡與波托西之間的白銀大道', url: 'https://revistahistoria.uc.cl/index.php/rhis/article/view/7620' },
      { label: '秘魯中央儲備銀行｜礦業與帝國的水銀運輸', url: 'https://www.bcrp.gob.pe/docs/Publicaciones/libros/2024/Brown_mineria_e_imperio.pdf#page=18' },
      { label: '玻利維亞中央銀行｜波托西國家鑄幣廠', url: 'https://www.bcb.gob.bo/?q=node/237037' },
    ],
  },
  'manila-galleons': {
    places: [
      { id: 'manila', name: '馬尼拉灣', lon: 120.96, lat: 14.58, description: '亞洲商品在這一帶裝船；船隊亦曾使用馬尼拉灣內的甲米地港。' },
      { id: 'san-bernardino', name: '聖貝納迪諾海峽', lon: 124.27, lat: 12.62, description: '菲律賓群島通往太平洋的航道之一，帆船常由這裏進出。' },
      { id: 'guam', name: '關島', lon: 144.65, lat: 13.30, description: '由墨西哥向西駛往菲律賓時，可在馬里亞納群島一帶停靠或補給。' },
      { id: 'acapulco', name: '阿卡普爾科', lon: -99.88, lat: 16.84, description: '墨西哥西岸的港口，接收亞洲商品，也把美洲白銀裝上西行船隻。' },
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
          { placeId: 'manila', action: 'departure', description: '帆船可從馬尼拉灣內的甲米地港啟航，載着亞洲貨物出海。' },
          { placeId: 'san-bernardino', action: 'passing', description: '帆船穿過海峽，離開菲律賓群島，駛入太平洋。' },
          { placeId: 'acapulco', action: 'arrival', description: '帆船抵達墨西哥西岸，在港口卸下絲綢、瓷器等亞洲貨物。' },
        ],
        description: '帆船離開菲律賓後多向北尋找西風，再橫跨北太平洋，沿北美西岸南下到墨西哥。這是後來常用的航線示意。',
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
          { placeId: 'acapulco', action: 'departure', description: '帆船載着美洲白銀，從墨西哥西岸啟航。' },
          { placeId: 'guam', action: 'supplies', description: '西行帆船可在關島近岸向查莫羅人換取食水和水果。' },
          { placeId: 'san-bernardino', action: 'passing', description: '帆船由太平洋穿過海峽，駛入菲律賓群島水域。' },
          { placeId: 'manila', action: 'arrival', description: '帆船返回馬尼拉灣，美洲白銀由此進入亞洲貿易網。' },
        ],
        description: '西行主要借助較低緯度的信風，帆船可經關島一帶補給，再到菲律賓。海上天氣和不同年代的做法會改變行程。',
      },
    ],
    sources: [
      { label: 'Guampedia｜帆船東行與西行的停靠點', url: 'https://www.guampedia.com/stops-along-the-manila-galleon-trade-route/' },
      { label: 'UNESCO 世界遺產中心｜馬尼拉灣與甲米地港', url: 'https://whc.unesco.org/en/tentativelists/6718/' },
      { label: '西班牙海軍海事史研究所｜跨太平洋航線圖', url: 'https://armada.defensa.gob.es/archivo/mardigitalrevistas/cuadernosihcn/66cuaderno/CM66.pdf#page=41' },
      { label: '《海事考古學期刊》｜馬里亞納群島與馬尼拉帆船', url: 'https://link.springer.com/article/10.1007/s11457-026-09519-0' },
    ],
  },
  banda: {
    places: [
      { id: 'banda-neira', name: '班達奈拉島', lon: 129.90, lat: -4.52, description: '班達群島的港口之一。荷蘭東印度公司在島上建立據點。' },
      { id: 'lontor', name: '隆托爾（大班達島）', lon: 129.92, lat: -4.55, description: '當地栽種肉豆蔻，荷蘭東印度公司在 1621 年攻佔此島。' },
      { id: 'batavia', name: '巴達維亞（今雅加達）', lon: 106.81, lat: -6.12, description: '荷蘭東印度公司的據點。部分被俘的班達居民被強迫遷往這裏。' },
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
          { placeId: 'banda-neira', action: 'departure', description: '部分班達居民被俘後遭強迫登船。圖上以班達奈拉島示意出發一帶。' },
          { placeId: 'batavia', action: 'arrival', description: '被運到巴達維亞的居民，有些被強行安置在城外一帶，無法自由返回家園。' },
        ],
        description: '征服後，公司以船把部分被俘居民從班達群島送往巴達維亞。出發點取班達群島港口作示意，航線未必經過圖上的每處海域。',
      },
    ],
    sources: [
      { label: '西弗里斯博物館｜1621 年征服與被俘居民的去向', url: 'https://pala.westfriesmuseum.nl/1621-2/1621-article/?lang=en' },
      { label: '荷蘭國家海事博物館｜班達群島和肉豆蔻貿易', url: 'https://www.hetscheepvaartmuseum.com/whats-on/exhibitions/i-love-banda/history-banda-islands' },
    ],
  },
};
