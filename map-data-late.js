export const lateMaps = {
  'bengal-diwani': {
    places: [
      { id: 'allahabad', name: '阿拉哈巴德', lon: 81.88, lat: 25.43, description: '1765 年，莫臥兒皇帝在這裏授予英國東印度公司徵稅權。', evidence: [
        { excerpt: '1765 年，莫臥兒皇帝在這裏授予英國東印度公司徵稅權。', note: '1765 年《阿拉哈巴德條約》將孟加拉、比哈爾及奧里薩的 Diwani 授予公司。', sourceIds: ['colonial-period', 'ncert'] },
      ] },
      { id: 'murshidabad', name: '穆爾希達巴德', lon: 88.27, lat: 24.18, description: '這裏是當時孟加拉的首府。地方統治者稱為納瓦卜。', evidence: [
        { excerpt: '這裏是當時孟加拉的首府。地方統治者稱為納瓦卜。', note: '孟加拉國亞洲學會百科全書明確記載，當時納瓦卜從穆爾希達巴德統治孟加拉。', sourceIds: ['murshidabad-capital'] },
      ] },
      { id: 'patna-diwani', name: '巴特那', lon: 85.14, lat: 25.61, description: '巴特那是比哈爾的主要城市。比哈爾是公司有權徵稅的地區之一。', evidence: [
        { excerpt: '巴特那是比哈爾的主要城市。', note: '研究介紹巴特那在恆河沿岸的商業地位。', sourceIds: ['patna-history'] },
        { excerpt: '比哈爾是公司有權徵稅的地區之一。', note: '1765 年授予的 Diwani 包括比哈爾。巴特那在圖上作地區定位，並非授權儀式所在地。', sourceIds: ['colonial-period'], caveat: '標記採用巴特那現今位置，並非條約簽署點。' },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'ncert', kind: 'reference', label: '印度國家教育研究及培訓委員會｜公司取得徵稅權', url: 'https://ncert.nic.in/textbook/pdf/hess203.pdf#page=1', locator: '第 1 頁' },
      { id: 'colonial-period', kind: 'research', label: '孟加拉國亞洲學會百科全書｜1765 年條約與徵稅權', url: 'https://en.banglapedia.org/index.php?title=Colonial_Period', locator: 'The Allahabad Treaty 段落' },
      { id: 'murshidabad-capital', kind: 'reference', label: '孟加拉國亞洲學會百科全書｜穆爾希達巴德的首府地位', url: 'https://en.banglapedia.org/index.php?title=Architecture', locator: 'Colonial period 段落' },
      { id: 'patna-history', kind: 'research', label: '加州大學出版社｜比哈爾的巴特那城市史', url: 'https://publishing.cdlib.org/ucpressebooks/public/book/bazaar-india-markets-society-and-the-colonial-state-in-bihar.html', locator: 'Patna 歷史導言' },
    ],
  },
  tupaia: {
    places: [
      { id: 'matavai', name: '大溪地馬塔瓦伊灣', lon: -149.49, lat: -17.49, description: '奮進號曾在這個海灣停泊。圖帕伊亞在大溪地登船。', evidence: [
        { excerpt: '奮進號曾在這個海灣停泊。', note: '庫克航海日誌館藏記錄奮進號於 1769 年 4 月抵達馬塔瓦伊灣。', sourceIds: ['endeavour-journal'] },
        { excerpt: '圖帕伊亞在大溪地登船。', note: '圖帕伊亞由大溪地加入奮進號，隨船於 7 月離開。', sourceIds: ['teara-tupaia'] },
      ] },
      { id: 'raiatea', name: '賴阿特阿島', lon: -151.45, lat: -16.72, description: '賴阿特阿島是圖帕伊亞的家鄉。他曾帶船員參觀島上的塔普塔普阿泰阿祭祀地。', evidence: [
        { excerpt: '賴阿特阿島是圖帕伊亞的家鄉。', note: '傳記記載圖帕伊亞出身賴阿特阿島。', sourceIds: ['teara-tupaia'] },
        { excerpt: '他曾帶船員參觀島上的塔普塔普阿泰阿祭祀地。', note: '傳記記載他帶庫克和班克斯等人到訪塔普塔普阿泰阿。', sourceIds: ['teara-tupaia'] },
      ] },
      { id: 'rurutu', name: '魯魯圖島', lon: -151.38, lat: -22.45, description: '奮進號曾駛近這座島，隨後繼續向南航行。', evidence: [
        { excerpt: '奮進號曾駛近這座島，隨後繼續向南航行。', note: '1769 年 8 月日誌記錄船隊看見魯魯圖島，派出小艇但未登岸，隨後向南航行。', sourceIds: ['cook-july-september'] },
      ] },
      { id: 'turanganui', name: '圖朗阿努伊灣', lon: 178.02, lat: -38.72, description: '1769 年 10 月，奮進號抵達新西蘭，首先在這個海灣停泊。', evidence: [
        { excerpt: '1769 年 10 月，奮進號抵達新西蘭，首先在這個海灣停泊。', note: '州立圖書館記錄奮進號抵達新西蘭東岸並在 Poverty Bay 停泊。Te Ara 記錄船員在當地登岸。', sourceIds: ['nz-geographic-board', 'endeavour-journal'] },
      ] },
      { id: 'uawa', name: '烏阿瓦（托拉加灣）', lon: 178.31, lat: -38.38, description: '奮進號後來到訪烏阿瓦。圖帕伊亞幫助船員與毛利人交談。', evidence: [
        { excerpt: '奮進號後來到訪烏阿瓦。', note: '奮進號於 1769 年 10 月停泊烏阿瓦／托拉加灣。', sourceIds: ['nz-geographic-board-uawa'] },
        { excerpt: '圖帕伊亞幫助船員與毛利人交談。', note: 'Te Ara 記述圖帕伊亞在烏阿瓦擔任口譯與溝通者。', sourceIds: ['teara-uawa'] },
      ] },
    ],
    routes: [
      {
        name: '奮進號由大溪地到新西蘭', kind: 'sea',
        points: ['matavai', [-150.2, -17.15], [-150.96, -16.58], 'raiatea', [-152.03, -16.64], [-152.70, -19.68], 'rurutu', [-153.85, -30.3], [-147.7, -40.25], [-155.2, -39.7], [-170.4, -37.9], [-179.5, -38.1], [179.5, -38.3], 'turanganui'],
        description: '圖中的航線先經過太平洋上的島嶼，再向南航行至南緯約 40 度，最後轉向西，抵達新西蘭。',
        evidence: [
          { excerpt: '圖中的航線先經過太平洋上的島嶼', note: '記錄顯示船隊先經胡阿希內及賴阿特阿等島嶼。', sourceIds: ['teara-tupaia', 'cook-july-september'] },
          { excerpt: '再向南航行至南緯約 40 度，最後轉向西，抵達新西蘭。', note: '航程研究圖 2.4 及附近正文說明向南及向西的走向。庫克日誌記錄船隻駛至南緯 40 度 22 分附近。', sourceIds: ['route-study', 'cook-july-september', 'endeavour-journal'], caveat: '圖中節點之間的線條是依史料編繪的概略航跡，不代表每日精確位置。' },
        ],
        playbackStops: [
          { placeId: 'matavai', action: 'departure', description: '1769 年 7 月，圖帕伊亞乘奮進號從大溪地出發。', evidence: [
            { excerpt: '1769 年 7 月，圖帕伊亞乘奮進號從大溪地出發。', note: '傳記與庫克日誌均記錄圖帕伊亞隨船於 7 月離開大溪地。', sourceIds: ['teara-tupaia', 'endeavour-journal'] },
          ] },
          { placeId: 'raiatea', action: 'supplies', description: '船員在島上補充淡水。圖帕伊亞還帶他們參觀家鄉的祭祀地。', evidence: [
            { excerpt: '船員在島上補充淡水。', note: '庫克日誌記錄船員在賴阿特阿島找到水源並搬運淡水。', sourceIds: ['cook-july-september'] },
            { excerpt: '圖帕伊亞還帶他們參觀家鄉的祭祀地。', note: '傳記記錄圖帕伊亞引領船員到塔普塔普阿泰阿。', sourceIds: ['teara-tupaia'] },
          ] },
          { placeId: 'rurutu', action: 'passing', description: '奮進號駛近魯魯圖島。小艇沒有登岸，奮進號繼續向南航行。', evidence: [
            { excerpt: '奮進號駛近魯魯圖島。小艇沒有登岸，奮進號繼續向南航行。', note: '庫克 8 月日誌記錄看見島嶼、派艇而未登岸，然後繼續向南。', sourceIds: ['cook-july-september'] },
          ] },
          { placeId: 'turanganui', action: 'arrival', description: '10 月，奮進號在這個海灣停泊。圖帕伊亞其後幫助船員和當地毛利人交談。', evidence: [
            { excerpt: '10 月，奮進號在這個海灣停泊。', note: 'Te Ara 記載 1769 年 10 月抵達。州立圖書館記錄船員在 Poverty Bay 停泊。', sourceIds: ['nz-geographic-board', 'endeavour-journal'] },
            { excerpt: '圖帕伊亞其後幫助船員和當地毛利人交談。', note: '傳記記載圖帕伊亞其後與當地毛利人用可互通的語言交流。', sourceIds: ['teara-tupaia'] },
          ] },
        ],
      },
    ],
    sources: [
      { id: 'endeavour-journal', kind: 'reference', label: '新南威爾士州立圖書館｜奮進號航海日誌館藏', url: 'https://archival.sl.nsw.gov.au/Details/archive/110330179', locator: 'Scope and Content' },
      { id: 'route-study', kind: 'research', label: '坎特伯雷大學碩士論文｜奮進號往新西蘭航程圖（圖 2.4）', url: 'https://ir.canterbury.ac.nz/server/api/core/bitstreams/efbd90cf-59b1-4209-ab02-6ed51d724eb6/content#page=36', locator: '圖 2.4' },
      { id: 'teara-tupaia', kind: 'research', label: '新西蘭百科全書 Te Ara｜圖帕伊亞在各地的經歷', url: 'https://teara.govt.nz/en/biographies/6t2/tupaia/print', locator: 'The Endeavour in the Pacific、Tupaia in New Zealand' },
      { id: 'cook-july-september', kind: 'primary', label: '庫克船長學會｜1769 年 7 至 9 月航海日誌節錄', url: 'https://www.captaincooksociety.com/cooks-voyages/first-pacific-voyage/july-september-1769', locator: 'Raiatea、Rurutu 段落' },
      { id: 'nz-geographic-board', kind: 'reference', label: '新西蘭百科全書 Te Ara｜新西蘭東岸的首次接觸', url: 'https://teara.govt.nz/en/east-coast-region/page-5', locator: 'European impact on Māori, 1769 to 1869' },
      { id: 'nz-geographic-board-uawa', kind: 'reference', label: '新西蘭自然保育部｜托拉加灣地區', url: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/east-coast/places/tolaga-bay-area/', locator: 'The Endeavour arrives in Cooks Cove' },
      { id: 'teara-uawa', kind: 'research', label: '新西蘭百科全書 Te Ara｜圖帕伊亞在烏阿瓦口譯', url: 'https://teara.govt.nz/en/te-reo-maori-the-maori-language/page-2', locator: 'Tupaia – the first translator' },
    ],
  },
  'haitian-revolution': {
    places: [
      { id: 'bois-caiman', name: '布瓦凱芒（海地北部）', lon: -72.273, lat: 19.723, description: '按海地的傳統說法，這一帶的集會為 1791 年北部起義揭開序幕。集會的確切日期、地點和經過仍有爭議。', evidence: [
        { excerpt: '按海地的傳統說法，這一帶的集會為 1791 年北部起義揭開序幕。集會的確切日期、地點和經過仍有爭議。', note: '海地角市政府介紹布瓦凱芒的集會傳統，並記述一週後北部爆發起義。', sourceIds: ['bois-caiman'], caveat: '集會確切日期、地點及經過仍有史學爭議。標記表示記憶地區。' },
      ] },
      { id: 'vertieres', name: '韋爾蒂耶爾（海地角附近）', lon: -72.221, lat: 19.736, description: '1803 年，海地革命軍在這裏擊敗法國遠征軍。', evidence: [
        { excerpt: '1803 年，海地革命軍在這裏擊敗法國遠征軍。', note: '1803 年 11 月 18 日，德薩林率領的軍隊在韋爾蒂耶爾擊敗法軍。', sourceIds: ['vertieres-foundation'] },
      ] },
      { id: 'gonaives', name: '戈納伊夫', lon: -72.69, lat: 19.45, description: '1804 年，德薩林在這裏宣告海地獨立。', evidence: [
        { excerpt: '1804 年，德薩林在這裏宣告海地獨立。', note: '德薩林於 1804 年 1 月 1 日在戈納伊夫宣告獨立。', sourceIds: ['duke-declaration'] },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'bois-caiman', kind: 'reference', label: '海地角市政府｜布瓦凱芒的歷史與傳統', url: 'https://cap-haitien.ht/sites/bois-caiman/', locator: '一個仍有爭議的歷史段落' },
      { id: 'vertieres-foundation', kind: 'reference', label: '法國奴隸制度記憶基金會｜韋爾蒂耶爾紀念地', url: 'https://memoire-esclavage.org/monument-aux-heros-de-la-bataille-de-vertieres', locator: '1803 年 11 月 18 日戰役段落' },
      { id: 'duke-declaration', kind: 'research', label: '杜克大學｜海地革命和《獨立宣言》', url: 'https://sites.duke.edu/blackintranslation/the-haitian-revolution-and-its-declaration/', locator: 'January 1, 1804 段落' },
    ],
  },
  'first-opium-war': {
    places: [
      { id: 'ghazipur', name: '加濟布爾', lon: 83.58, lat: 25.58, description: '加濟布爾有一座英國在印度設立的鴉片加工廠。', evidence: [
        { excerpt: '加濟布爾有一座英國在印度設立的鴉片加工廠。', note: '印度財政部記載加濟布爾的鴉片加工廠於 1820 年設立，當時仍屬英國東印度公司時期。', sourceIds: ['india-opium'] },
      ] },
      { id: 'guangzhou', name: '廣州', lon: 113.25, lat: 23.12, description: '戰前，按照清政府的規定，外商主要在廣州跟中國商人做生意。', evidence: [
        { excerpt: '戰前，按照清政府的規定，外商主要在廣州跟中國商人做生意。', note: '戰前的廣州貿易制度限制外商透過指定商行與中國商人交易。', sourceIds: ['humen-museum'] },
      ] },
      { id: 'humen', name: '虎門', lon: 113.66, lat: 22.83, description: '1839 年，林則徐下令在虎門銷毀收繳的鴉片。', evidence: [
        { excerpt: '1839 年，林則徐下令在虎門銷毀收繳的鴉片。', note: '鴉片戰爭博物館記載 1839 年 6 月在虎門銷毀鴉片。', sourceIds: ['humen-museum'] },
      ] },
      { id: 'hong-kong-island', name: '香港島', lon: 114.16, lat: 22.26, description: '1842 年，清朝簽訂《南京條約》，把香港島割讓給英國。', evidence: [
        { excerpt: '1842 年，清朝簽訂《南京條約》，把香港島割讓給英國。', note: '《南京條約》載明香港島割讓予英國。', sourceIds: ['nanjing-treaty'] },
      ] },
      { id: 'nanjing', name: '南京', lon: 118.76, lat: 32.09, description: '清朝和英國在南京附近簽訂《南京條約》，簽署地點在長江江面上。', evidence: [
        { excerpt: '清朝和英國在南京附近簽訂《南京條約》，簽署地點在長江江面上。', note: '1842 年 8 月 29 日，雙方在停泊於長江的英艦「皋華麗號」上簽約。', sourceIds: ['nanjing-treaty'], caveat: '地圖標記是南京市位置，並非江上軍艦的精確錨位。' },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'humen-museum', kind: 'reference', label: '鴉片戰爭博物館｜廣州貿易與虎門銷煙', url: 'https://artsandculture.google.com/story/the-burning-of-opium-at-humen-opium-war-museum/wgVBx6zughcA8A?hl=en-GB', locator: 'Thirteen Hongs、June 3–25, 1839' },
      { id: 'india-opium', kind: 'reference', label: '印度財政部｜加濟布爾的鴉片工廠', url: 'https://dor.gov.in/government-oipum-alkaloid-factories-chief-controller-factories', locator: 'Processing of opium in India 段落' },
      { id: 'nanjing-treaty', kind: 'reference', label: '香港中國文化研究院｜《南京條約》簽署', url: 'https://www.chiculture.org.hk/en/photo-story/112', locator: '1842 年 8 月 29 日及條約條文' },
    ],
  },
  waitangi: {
    places: [
      { id: 'waitangi-grounds', name: '懷唐伊', lon: 174.08, lat: -35.27, description: '1840 年 2 月 6 日，首批毛利領袖和英國王室代表在這裏簽署條約。', evidence: [
        { excerpt: '1840 年 2 月 6 日，首批毛利領袖和英國王室代表在這裏簽署條約。', note: 'NZ History 將 2 月 6 日的懷唐伊列為首個簽署場合。國家檔案館保存原件。', sourceIds: ['nz-signings', 'nz-treaty-sheets'] },
      ] },
      { id: 'mangungu', name: '曼古恩古（霍基昂加）', lon: 173.57, lat: -35.355, description: '2 月 12 日，多位毛利領袖在這裏簽署條約。', evidence: [
        { excerpt: '2 月 12 日，多位毛利領袖在這裏簽署條約。', note: 'NZ History 的簽署地名錄記載 1840 年 2 月 12 日曼古恩古簽署。', sourceIds: ['nz-signings'] },
      ] },
      { id: 'tauranga', name: '陶朗加', lon: 176.17, lat: -37.68, description: '陶朗加是北島另一處簽署地點。有一份條約副本就以這裏命名。', evidence: [
        { excerpt: '陶朗加是北島另一處簽署地點。有一份條約副本就以這裏命名。', note: '1840 年 4 至 5 月，陶朗加副本於陶朗加收集簽名。', sourceIds: ['nz-signings', 'tauranga-sheet'] },
      ] },
      { id: 'akaroa', name: '阿卡羅阿', lon: 172.97, lat: -43.80, description: '5 月 30 日，毛利領袖在南島的阿卡羅阿簽署了另一份條約副本。', evidence: [
        { excerpt: '5 月 30 日，毛利領袖在南島的阿卡羅阿簽署了另一份條約副本。', note: 'NZ History 記錄 1840 年 5 月 30 日阿卡羅阿的簽署場合。該副本稱 Herald Sheet。', sourceIds: ['nz-signings'] },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'nz-signings', kind: 'reference', label: '新西蘭歷史網站 NZ History｜條約簽署地點及日期', url: 'https://nzhistory.govt.nz/page/nga-wahi-treaty-signing-occasions', locator: '簽署場合列表' },
      { id: 'nz-treaty-sheets', kind: 'primary', label: '新西蘭國家檔案館｜條約原件及簽署人', url: 'https://www.archives.govt.nz/discover-our-stories/the-treaty-of-waitangi/the-sheets-and-signatures-of-te-tiriti-o-waitangi', locator: '各份條約原件' },
      { id: 'tauranga-sheet', kind: 'reference', label: '新西蘭歷史網站 NZ History｜陶朗加副本', url: 'https://nzhistory.govt.nz/media/interactive/tauranga-treaty-copy', locator: '1840 年 4 至 5 月簽署段落' },
    ],
  },
  suez: {
    places: [
      { id: 'port-said', name: '塞得港', lon: 32.309, lat: 31.266, description: '塞得港位於運河北端。船隻從這裏進出地中海。', evidence: [
        { excerpt: '塞得港位於運河北端。船隻從這裏進出地中海。', note: '1869 年的航行記錄從地中海一端的塞得港開始。', sourceIds: ['suez-1869-map', 'suez-captain-log'] },
      ] },
      { id: 'ismailia', name: '提姆薩湖（伊斯梅利亞旁）', lon: 32.289, lat: 30.578, description: '運河穿過提姆薩湖。伊斯梅利亞就在湖畔。', evidence: [
        { excerpt: '運河穿過提姆薩湖。伊斯梅利亞就在湖畔。', note: '1869 年船長記錄航道進入提姆薩湖，停泊於伊斯梅利亞。', sourceIds: ['suez-captain-log', 'suez-1869-map'] },
      ] },
      { id: 'great-bitter-lake', name: '大苦湖', lon: 32.407, lat: 30.346, description: '大苦湖位於伊斯梅利亞和紅海之間，是運河水道的一部分。', evidence: [
        { excerpt: '大苦湖位於伊斯梅利亞和紅海之間，是運河水道的一部分。', note: '1869 年船長記錄由伊斯梅利亞南下，經過苦湖，再到蘇伊士。', sourceIds: ['suez-captain-log', 'suez-1869-map'] },
      ] },
      { id: 'port-tawfiq', name: '蘇伊士（圖菲克港）', lon: 32.551, lat: 29.936, description: '這裏是運河南端的蘇伊士。今天的圖菲克港就在附近，船隻可以經蘇伊士灣駛往紅海。', evidence: [
        { excerpt: '這裏是運河南端的蘇伊士。今天的圖菲克港就在附近，船隻可以經蘇伊士灣駛往紅海。', note: '1869 年船長記錄船隊抵達蘇伊士及通往紅海的水道。現代運河規則列出圖菲克港。', sourceIds: ['suez-captain-log', 'suez-canal-authority'], caveat: '「圖菲克港」用於現今地點識別，1869 年的航海記錄多稱蘇伊士。' },
      ] },
    ],
    routes: [
      {
        name: '蘇伊士運河水道', kind: 'sea',
        points: ['port-said', [32.322, 31.043], [32.317, 30.848], [32.336, 30.668], [32.326, 30.605], 'ismailia', [32.340, 30.529], [32.359, 30.421], 'great-bitter-lake', [32.489, 30.257], [32.542, 30.153], [32.570, 30.022], 'port-tawfiq'],
        description: '蘇伊士運河穿過埃及，連接地中海和紅海。地圖顯示運河的大致走向。',
        evidence: [
          { excerpt: '蘇伊士運河穿過埃及，連接地中海和紅海。', note: '1869 年地圖及同年船長航海記錄展示兩海之間的通道。', sourceIds: ['suez-1869-map', 'suez-captain-log'] },
          { excerpt: '地圖顯示運河的大致走向。', note: '按 1869 年航行記錄的地點次序概繪。另列同年的地圖和現代航行規則供對照。', sourceIds: ['suez-1869-map', 'suez-captain-log', 'suez-canal-authority'], caveat: '圖上的折線不是 1869 年的精確測量線，亦不代表今天每一段的實際航道。' },
        ],
        playbackStops: [
          { placeId: 'port-said', action: 'departure', description: '船隻從地中海駛進運河。1869 年，運河開幕儀式在塞得港舉行。', evidence: [
            { excerpt: '船隻從地中海駛進運河。', note: '船長記錄 1869 年 11 月 17 日船隊由塞得港進入運河。', sourceIds: ['suez-captain-log'] },
            { excerpt: '1869 年，運河開幕儀式在塞得港舉行。', note: '當年的法國官方公報記載塞得港開幕儀式。', sourceIds: ['suez-official-journal'] },
          ] },
          { placeId: 'ismailia', action: 'passing', description: '船隻駛過提姆薩湖，湖畔就是伊斯梅利亞。', evidence: [
            { excerpt: '船隻駛過提姆薩湖，湖畔就是伊斯梅利亞。', note: '船長記錄航道進入提姆薩湖，在伊斯梅利亞停泊。', sourceIds: ['suez-captain-log'] },
          ] },
          { placeId: 'great-bitter-lake', action: 'passing', description: '船隻沿運河向南航行，駛過水面較開闊的大苦湖。', evidence: [
            { excerpt: '船隻沿運河向南航行，駛過水面較開闊的大苦湖。', note: '船長記錄 11 月 19 日由伊斯梅利亞進入苦湖，並描述大苦湖為較開闊水域。', sourceIds: ['suez-captain-log'] },
          ] },
          { placeId: 'port-tawfiq', action: 'arrival', description: '船隻到達運河南端，可以沿蘇伊士灣繼續駛往紅海。', evidence: [
            { excerpt: '船隻到達運河南端，可以沿蘇伊士灣繼續駛往紅海。', note: '船長記錄 11 月 20 日抵達蘇伊士，也描述了通往紅海的最後一段航道。', sourceIds: ['suez-captain-log', 'suez-1869-map'] },
          ] },
        ],
      },
    ],
    sources: [
      { id: 'suez-1869-map', kind: 'reference', label: '瑞士蘇黎世聯邦理工學院圖書館｜1869 年蘇伊士運河地圖', url: 'https://www.e-rara.ch/zut/content/titleinfo/30405727', locator: 'The Engineer 1869 年 11 月 26 日附圖' },
      { id: 'suez-captain-log', kind: 'primary', label: '拿破崙基金會｜1869 年船長航海記錄', url: 'https://www.napoleon.org/wp-content/themes/napoleon/annexes/hors-serie/suez/en/html-content/inauguration/voyage/enmer_26-11-69.html', locator: '11 月 17 至 20 日航程及航道描述' },
      { id: 'suez-official-journal', kind: 'primary', label: '法國帝國官方公報｜1869 年塞得港開幕儀式', url: 'https://www.napoleon.org/wp-content/themes/napoleon/annexes/hors-serie/suez/en/html-content/inauguration/ceremonie/ceremonie2.html', locator: '1869 年 11 月 29 日公報節錄' },
      { id: 'suez-canal-authority', kind: 'reference', label: '蘇伊士運河管理局｜航行規則', url: 'https://www.suezcanal.gov.eg/FlipPDFDocuments/Rules%20of%20Navigation.pdf#page=100', locator: 'Port Tewfik、Lake Timsah、Great Bitter Lakes' },
    ],
  },
  'berlin-conference': {
    places: [
      { id: 'berlin', name: '柏林', lon: 13.38, lat: 52.51, description: '各國代表在柏林開會，為非洲部分地區訂立貿易和殖民規則。', evidence: [
        { excerpt: '各國代表在柏林開會，為非洲部分地區訂立貿易和殖民規則。', note: '1884 至 1885 年的會議在柏林舉行，議定剛果流域貿易、河流航行及殖民佔領規則。', sourceIds: ['berlin-act'], caveat: '會議並沒有直接畫出非洲各殖民地的具體邊界。' },
      ] },
      { id: 'congo-mouth', name: '剛果河口', lon: 12.43, lat: -6.03, description: '剛果河在這裏流入大西洋。會議文件訂明剛果河流域的貿易和通航安排。', evidence: [
        { excerpt: '剛果河在這裏流入大西洋。', note: '聯合國環境規劃署的流域圖冊說明剛果河向西流入大西洋。', sourceIds: ['unep-congo'] },
        { excerpt: '會議文件訂明剛果河流域的貿易和通航安排。', note: '德國外交部檔案館列出剛果流域自由貿易和剛果河通航條款。', sourceIds: ['berlin-act'], caveat: '河口是議題的地理定位，並非會議所在地。' },
      ] },
      { id: 'niger-delta', name: '尼日爾河三角洲', lon: 6.12, lat: 4.40, description: '尼日爾河在這裏流入幾內亞灣。會議的總議定書也訂明船隻如何在尼日爾河通行。', evidence: [
        { excerpt: '尼日爾河在這裏流入幾內亞灣。', note: '聯合國環境規劃署的流域圖冊記載尼日爾河於三角洲流入幾內亞灣。', sourceIds: ['unep-niger'], caveat: '標記是流域議題的地理定位，並非 1885 年會議或簽署地點。' },
        { excerpt: '會議的總議定書也訂明船隻如何在尼日爾河通行。', note: '總議定書包括尼日爾河通航安排。', sourceIds: ['berlin-act'] },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'berlin-act', kind: 'reference', label: '德國外交部政治檔案館｜柏林會議總議定書及流域規則', url: 'https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414', locator: '會議目的及總議定書內容段落；頁末附原件影像' },
      { id: 'unep-congo', kind: 'research', label: '聯合國環境規劃署｜非洲水資源圖冊：剛果河', url: 'https://wedocs.unep.org/bitstream/handle/20.500.11822/7919/africa_water_atlas.pdf#page=53', locator: '第 53 頁剛果河流域' },
      { id: 'unep-niger', kind: 'research', label: '聯合國環境規劃署｜非洲水資源圖冊：尼日爾河', url: 'https://wedocs.unep.org/bitstream/handle/20.500.11822/7919/africa_water_atlas.pdf#page=80', locator: '第 80 頁尼日爾河三角洲' },
    ],
  },
  adwa: {
    places: [
      { id: 'adwa-town', name: '阿杜瓦', lon: 38.90, lat: 14.16, description: '1896 年，埃塞俄比亞軍隊在阿杜瓦附近擊敗入侵的意大利軍隊。', evidence: [
        { excerpt: '1896 年，埃塞俄比亞軍隊在阿杜瓦附近擊敗入侵的意大利軍隊。', note: '1896 年 3 月，埃塞俄比亞軍隊在阿杜瓦附近擊敗意大利軍。', sourceIds: ['smithsonian-adwa', 'ou-adwa'] },
      ] },
      { id: 'addis-ababa', name: '亞的斯亞貝巴', lon: 38.76, lat: 9.03, description: '兩國在這裏簽訂戰後和約。意大利承認埃塞俄比亞獨立。', evidence: [
        { excerpt: '兩國在這裏簽訂戰後和約。', note: '1896 年 10 月 26 日的意大利與埃塞俄比亞和平條約於亞的斯亞貝巴簽署。', sourceIds: ['cambridge-treaty-list'] },
        { excerpt: '意大利承認埃塞俄比亞獨立。', note: '國會圖書館所藏條約彙編的第三條摘要，記載意大利承認埃塞俄比亞為主權獨立國家。', sourceIds: ['loc-treaty-text'] },
      ] },
    ],
    routes: [],
    sources: [
      { id: 'smithsonian-adwa', kind: 'reference', label: '史密森尼國家自然歷史博物館｜阿杜瓦戰役畫作', url: 'https://www.si.edu/object/nmnhanthropology_8378154', locator: 'African Voices 展品說明' },
      { id: 'ou-adwa', kind: 'research', label: '英國開放大學｜阿杜瓦戰役', url: 'https://www.open.edu/openlearn/mod/oucontent/view.php?id=142149&section=2', locator: '1 Resisting colonisation' },
      { id: 'cambridge-treaty-list', kind: 'reference', label: '劍橋大學出版社｜1896 年和約書目', url: 'https://www.cambridge.org/core/books/abs/process-of-international-legal-reproduction/sources/CCEFBCFE474AE21528AB2B885A15DF93', locator: 'Treaty of Peace ... Addis Ababa, 26 October 1896' },
      { id: 'loc-treaty-text', kind: 'reference', label: '美國國會圖書館｜1896 年和約條文摘要', url: 'https://tile.loc.gov/storage-services/service/gdc/gdclccn/a2/20/00/98/6/a22000986/a22000986.pdf#page=113', locator: '第 95 頁第 III 條摘要' },
    ],
  },
};
