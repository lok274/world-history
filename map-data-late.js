export const lateMaps = {
  'bengal-diwani': {
    places: [
      { id: 'allahabad', name: '阿拉哈巴德', lon: 81.88, lat: 25.43, description: '莫臥兒皇帝於 1765 年在這裏授予英國東印度公司徵稅權。' },
      { id: 'murshidabad', name: '穆爾希達巴德', lon: 88.27, lat: 24.18, description: '當時孟加拉納瓦卜（地方統治者）的首府。' },
      { id: 'patna-diwani', name: '巴特那', lon: 85.14, lat: 25.61, description: '比哈爾的主要城市，用來定位徵稅權涉及的地區。' },
    ],
    routes: [],
    sources: [
      { label: '印度國家教育研究及培訓委員會｜公司取得徵稅權', url: 'https://ncert.nic.in/textbook/pdf/hess203.pdf' },
      { label: '印度英迪拉・甘地國家藝術中心｜《阿拉哈巴德條約》歷史文件', url: 'https://ignca.gov.in/Asi_data/13961.pdf#page=101' },
      { label: '孟加拉國亞洲學會百科全書｜納瓦卜統治下的孟加拉', url: 'https://en.banglapedia.org/index.php?title=Naib_Nazim' },
    ],
  },
  tupaia: {
    places: [
      { id: 'matavai', name: '大溪地馬塔瓦伊灣', lon: -149.49, lat: -17.49, description: '奮進號在這裏停泊，圖帕伊亞在大溪地加入航程。' },
      { id: 'raiatea', name: '賴阿特阿島', lon: -151.45, lat: -16.72, description: '圖帕伊亞的家鄉。他曾帶領船員參觀島上的塔普塔普阿泰阿祭祀地。' },
      { id: 'rurutu', name: '魯魯圖島', lon: -151.38, lat: -22.45, description: '奮進號曾抵近這個島嶼，其後繼續南下。' },
      { id: 'turanganui', name: '圖朗阿努伊灣', lon: 178.02, lat: -38.72, description: '奮進號於 1769 年 10 月抵達新西蘭後，首先在這個海灣停泊。' },
      { id: 'uawa', name: '烏阿瓦（托拉加灣）', lon: 178.31, lat: -38.38, description: '奮進號其後到訪這裏，圖帕伊亞協助與毛利社群溝通。' },
    ],
    routes: [
      {
        name: '奮進號由大溪地到新西蘭', kind: 'sea',
        points: ['matavai', [-150.2, -17.15], [-150.96, -16.58], 'raiatea', [-152.03, -16.64], [-152.70, -19.68], 'rurutu', [-153.85, -30.3], [-147.7, -40.25], [-155.2, -39.7], [-170.4, -37.9], [-179.5, -38.1], [179.5, -38.3], 'turanganui'],
        description: '示意航程先經太平洋島嶼，再南下至約南緯 40 度，最後向西抵達新西蘭。',
        playbackStops: [
          { placeId: 'matavai', action: 'departure', description: '1769 年 7 月，圖帕伊亞和奮進號一起從大溪地出發。' },
          { placeId: 'raiatea', action: 'supplies', description: '奮進號在島上補充淡水。圖帕伊亞亦曾帶船員參觀家鄉的祭祀地。' },
          { placeId: 'rurutu', action: 'passing', description: '奮進號駛近魯魯圖島。小艇未有登岸，船隊之後繼續南下。' },
          { placeId: 'turanganui', action: 'arrival', description: '10 月，奮進號在這個海灣停泊。圖帕伊亞其後協助船員與當地毛利人溝通。' },
        ],
      },
    ],
    sources: [
      { label: '新南威爾士州立圖書館｜奮進號航海日誌', url: 'https://archival.sl.nsw.gov.au/Details/archive/110330179' },
      { label: '坎特伯雷大學｜奮進號往新西蘭航程圖（圖 2.4）', url: 'https://ir.canterbury.ac.nz/server/api/core/bitstreams/efbd90cf-59b1-4209-ab02-6ed51d724eb6/content#page=36' },
      { label: '新西蘭百科全書 Te Ara｜圖帕伊亞在各地的經歷', url: 'https://teara.govt.nz/en/biographies/6t2/tupaia/print' },
      { label: '庫克船長學會｜1769 年 7 至 9 月航海日誌節錄', url: 'https://www.captaincooksociety.com/cooks-voyages/first-pacific-voyage/july-september-1769' },
    ],
  },
  'haitian-revolution': {
    places: [
      { id: 'bois-caiman', name: '布瓦凱芒（海地北部）', lon: -72.273, lat: 19.723, description: '海地傳統將這一帶的集會視為 1791 年北部起義的前奏。' },
      { id: 'vertieres', name: '韋爾蒂耶爾（海地角附近）', lon: -72.221, lat: 19.736, description: '1803 年，海地革命軍在此擊敗法國遠征軍。' },
      { id: 'gonaives', name: '戈納伊夫', lon: -72.69, lat: 19.45, description: '德薩林於 1804 年在這裏宣告海地獨立。' },
    ],
    routes: [],
    sources: [
      { label: '海地角市政府｜布瓦凱芒的歷史與傳統', url: 'https://cap-haitien.ht/sites/bois-caiman/' },
      { label: '法國奴隸制度記憶基金會｜韋爾蒂耶爾紀念地', url: 'https://memoire-esclavage.org/monument-aux-heros-de-la-bataille-de-vertieres' },
      { label: '杜克大學｜海地革命和《獨立宣言》', url: 'https://sites.duke.edu/blackintranslation/the-haitian-revolution-and-its-declaration/' },
    ],
  },
  'first-opium-war': {
    places: [
      { id: 'ghazipur', name: '加濟布爾', lon: 83.58, lat: 25.58, description: '英國在印度設立鴉片加工廠的地點之一。' },
      { id: 'guangzhou', name: '廣州', lon: 113.25, lat: 23.12, description: '戰前外商在清朝指定的貿易制度下，主要經廣州與中國商人交易。' },
      { id: 'humen', name: '虎門', lon: 113.66, lat: 22.83, description: '1839 年，林則徐督令在此銷毀收繳的鴉片。' },
      { id: 'hong-kong-island', name: '香港島', lon: 114.16, lat: 22.26, description: '清朝在 1842 年簽訂的《南京條約》中把香港島割讓給英國。' },
      { id: 'nanjing', name: '南京', lon: 118.76, lat: 32.09, description: '清朝和英國在南京附近的長江江面上簽訂《南京條約》。' },
    ],
    routes: [],
    sources: [
      { label: '英國國家檔案館｜香港與鴉片戰爭', url: 'https://www.nationalarchives.gov.uk/education/teaching-resources/hong-kong-and-the-opium-wars/' },
      { label: '鴉片戰爭博物館｜虎門銷煙', url: 'https://artsandculture.google.com/story/wgVBx6zughcA8A' },
      { label: '印度財政部｜加濟布爾的鴉片工廠', url: 'https://www.goaf.gov.in/ghazipur/about-us/introduction-ghazipur' },
      { label: '香港中國文化研究院｜《南京條約》簽署', url: 'https://www.chiculture.org.hk/en/photo-story/112' },
    ],
  },
  waitangi: {
    places: [
      { id: 'waitangi-grounds', name: '懷唐伊', lon: 174.08, lat: -35.27, description: '1840 年 2 月 6 日，毛利領袖和英國王室代表首先在這裏簽署條約。' },
      { id: 'mangungu', name: '曼古恩古（霍基昂加）', lon: 173.57, lat: -35.355, description: '2 月 12 日，多名毛利領袖在這裏加入簽署。' },
      { id: 'tauranga', name: '陶朗加', lon: 176.17, lat: -37.68, description: '北島另一處簽署地點，有一份條約副本以此地命名。' },
      { id: 'akaroa', name: '阿卡羅阿', lon: 172.97, lat: -43.80, description: '5 月 30 日，有毛利領袖在南島的阿卡羅阿簽署另一份條約副本。' },
    ],
    routes: [],
    sources: [
      { label: '新西蘭歷史網站 NZ History｜條約簽署地點及日期', url: 'https://nzhistory.govt.nz/page/nga-wahi-treaty-signing-occasions' },
      { label: '新西蘭國家檔案館｜各份條約及簽署人', url: 'https://www.archives.govt.nz/discover-our-stories/the-treaty-of-waitangi/the-sheets-and-signatures-of-te-tiriti-o-waitangi' },
    ],
  },
  suez: {
    places: [
      { id: 'port-said', name: '塞得港', lon: 32.309, lat: 31.266, description: '運河的北端，船隻由此進出地中海。' },
      { id: 'ismailia', name: '提姆薩湖（伊斯梅利亞旁）', lon: 32.289, lat: 30.578, description: '運河途經這個湖泊，湖畔是伊斯梅利亞。' },
      { id: 'great-bitter-lake', name: '大苦湖', lon: 32.407, lat: 30.346, description: '在伊斯梅利亞與紅海之間，構成運河水道的一部分。' },
      { id: 'port-tawfiq', name: '蘇伊士（圖菲克港）', lon: 32.551, lat: 29.936, description: '運河的南端，經蘇伊士灣通往紅海。' },
    ],
    routes: [
      {
        name: '蘇伊士運河水道', kind: 'sea',
        points: ['port-said', [32.322, 31.043], [32.317, 30.848], [32.336, 30.668], [32.326, 30.605], 'ismailia', [32.340, 30.529], [32.359, 30.421], 'great-bitter-lake', [32.489, 30.257], [32.542, 30.153], [32.570, 30.022], 'port-tawfiq'],
        description: '這條水道穿過埃及，連接地中海和紅海。線條展示大致走向。',
        playbackStops: [
          { placeId: 'port-said', action: 'departure', description: '船隻從地中海一側駛進運河。1869 年的開幕儀式在塞得港舉行。' },
          { placeId: 'ismailia', action: 'passing', description: '航道經過提姆薩湖，伊斯梅利亞就在湖畔。' },
          { placeId: 'great-bitter-lake', action: 'passing', description: '船隻沿運河向南，駛過較開闊的大苦湖。' },
          { placeId: 'port-tawfiq', action: 'arrival', description: '到達運河南端後，船隻可沿蘇伊士灣繼續駛往紅海。' },
        ],
      },
    ],
    sources: [
      { label: '蘇伊士運河管理局｜運河歷史', url: 'https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/CanalHistory.aspx' },
      { label: '世界銀行｜運河兩端及航道位置', url: 'https://documents1.worldbank.org/curated/en/224121468913883905/pdf/multi-page.pdf#page=10' },
    ],
  },
  'berlin-conference': {
    places: [
      { id: 'berlin', name: '柏林', lon: 13.38, lat: 52.51, description: '與會代表在這裏議定非洲部分地區的貿易和殖民規則。' },
      { id: 'congo-mouth', name: '剛果河口', lon: 12.43, lat: -6.03, description: '剛果河通往大西洋。會議文件涉及整個流域的貿易和通航安排。' },
      { id: 'niger-delta', name: '尼日爾河三角洲', lon: 6.12, lat: 4.40, description: '尼日爾河在這裏流入幾內亞灣。總議定書亦涉及尼日爾河的通航。' },
    ],
    routes: [],
    sources: [
      { label: '德國外交部政治檔案館｜柏林會議總議定書及流域規則', url: 'https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414' },
    ],
  },
  adwa: {
    places: [
      { id: 'adwa-town', name: '阿杜瓦', lon: 38.90, lat: 14.16, description: '1896 年，埃塞俄比亞在城鎮附近擊敗意大利入侵軍。' },
      { id: 'addis-ababa', name: '亞的斯亞貝巴', lon: 38.76, lat: 9.03, description: '戰後和約在此簽署，意大利承認埃塞俄比亞獨立。' },
    ],
    routes: [],
    sources: [
      { label: '史密森尼國家非洲藝術博物館｜阿杜瓦戰役', url: 'https://www.si.edu/object/battle-adwa%3Anmafa_2003-19-1' },
      { label: '劍橋大學出版社｜1896 年意大利與埃塞俄比亞和平條約', url: 'https://www.cambridge.org/core/books/abs/process-of-international-legal-reproduction/sources/CCEFBCFE474AE21528AB2B885A15DF93' },
    ],
  },
};
