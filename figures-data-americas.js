export const figuresAmericas = [
  {
    id: 'pakal',
    name: '帕卡爾',
    years: '約 603–683 年',
    region: 'americas',
    summary: '帕倫克年少即位的馬雅統治者；從他的建築與銘文，可以同時讀到王權和史料的限制。',
    sections: [
      {
        heading: '處境',
        text: '七世紀初，馬雅城邦帕倫克曾遭敵對勢力攻擊。帕卡爾在 615 年、約十二歲時登上王位，接手的並非一座平靜的城市。馬雅世界由多個城邦組成，各城有自己的統治家族，也會結盟或交戰。帕卡爾的生平因此要放在帕倫克與其他城邦競逐的背景下理解；若只把城市後來的成就歸於一個天才少年，便會看漏當時的政治壓力，以及支撐城市的居民。',
        evidence: [
          {
            excerpt: '帕卡爾在 615 年、約十二歲時登上王位',
            note: '大都會藝術博物館的馬雅年表列出其登基日期及約十二歲的年齡。',
            sourceIds: ['pakal-met-chronology'],
          },
          {
            excerpt: '帕倫克曾遭敵對勢力攻擊',
            note: '大都會藝術博物館的研究文章記述帕倫克在 599 年及 611 年遭卡拉克穆爾攻擊。',
            sourceIds: ['pakal-met-essay'],
          },
        ],
      },
      {
        heading: '行動',
        text: '在漫長的統治期間，帕倫克展開大規模建築工程，包括宮殿的擴建；後來成為他陵墓的銘文神廟，也與他的統治密切相關。這些建築讓統治家族的歷史刻在城市的公共空間。石匠、工匠與其他居民同樣參與建造，只是現存文字較常記下君王的名字。看神廟時，可以追問：眼前的石刻是在記錄事件，還是在向後人展示王室希望留下的形象？',
        evidence: [
          {
            excerpt: '帕倫克展開大規模建築工程，包括宮殿的擴建',
            note: '大都會藝術博物館將帕卡爾的統治與帕倫克的宮殿、建築計劃相連。',
            sourceIds: ['pakal-met-essay'],
          },
          {
            excerpt: '後來成為他陵墓的銘文神廟',
            note: '墨西哥國家人類學與歷史研究所介紹帕卡爾墓室及其考古發現。',
            sourceIds: ['pakal-inah'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '考古學家在 1952 年發現他的墓室，使帕倫克成為研究古典期馬雅政治、藝術與喪葬的重要地方。墓葬和銘文能支持「王室曾動員資源建造紀念建築」這類判斷，卻不能直接告訴我們帕卡爾私下的想法、所有居民對他的看法，或每位工匠的姓名。現存材料多出自王室工程，因此這個故事要同時看見帕卡爾與那些較少留名的人。',
        evidence: [
          {
            excerpt: '考古學家在 1952 年發現他的墓室',
            note: '墨西哥國家人類學與歷史研究所記載阿爾韋托・魯斯於 1952 年發現墓室。',
            sourceIds: ['pakal-inah'],
          },
          {
            excerpt: '卻不能直接告訴我們帕卡爾私下的想法',
            note: '這是對墓葬、王室銘文證據範圍的判斷；考古材料可顯示物件及公開宣稱，無法直接讀出私人心思。',
            sourceIds: ['pakal-inah', 'pakal-met-essay'],
            caveat: '史料限制，不是對其個人性格的斷言。',
          },
        ],
      },
    ],
    question: {
      prompt: '讀過墓葬和建築資料後，哪個說法最有史料支持？',
      options: ['帕卡爾親手建成整座宮殿', '他的統治與帕倫克大型建築工程有關', '所有居民都贊同他的統治'],
      answerIndex: 1,
      explanation: '建築與墓葬可支持王室工程的存在，卻不能證明他親手施工或所有居民的態度。',
      sourceIds: ['pakal-inah', 'pakal-met-essay'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-maya', relation: 'direct' }],
    sources: [
      { id: 'pakal-met-chronology', label: '大都會藝術博物館｜馬雅地區年表', url: 'https://www.metmuseum.org/pt/toah/ht/06/caa', kind: 'research', locator: '615 年帕倫克條目' },
      { id: 'pakal-met-essay', label: '大都會藝術博物館｜帕倫克與卡拉克穆爾', url: 'https://www.metmuseum.org/ja/perspectives/golden-kingdoms-calakmul-palenque-maya-game-of-thrones', kind: 'research', locator: '帕倫克受攻擊、帕卡爾登基與建築段落' },
      { id: 'pakal-inah', label: '墨西哥國家人類學與歷史研究所｜帕倫克遺址博物館', url: 'https://lugares.inah.gob.mx/en/node/4293', kind: 'reference', locator: '帕卡爾墓室與 1952 年發現段落' },
    ],
  },
  {
    id: 'malintzin',
    name: '瑪琳欽',
    years: '約 16 世紀初',
    region: 'americas',
    summary: '在征服墨西哥的衝突中擔任翻譯的原住民女性；她的故事要連同受奴役處境和殖民史料的偏向一起讀。',
    sections: [
      {
        heading: '處境',
        text: '十六世紀初，西班牙人到達今日墨西哥時，當地並非只有一個聲音：不同原住民城邦和墨西加政權之間有各自的利益與衝突。瑪琳欽在受奴役的處境下被交給埃爾南・科爾特斯一行，後來被稱為「多娜・瑪麗娜」。她原來的名字、童年經歷和確切生卒年都難以確認。這些空白提醒我們，不能把後來的傳說當成她自己留下的自述。',
        evidence: [
          {
            excerpt: '瑪琳欽在受奴役的處境下被交給埃爾南・科爾特斯一行',
            note: '德州大學本森拉丁美洲館藏展覽記述她被交予西班牙人及其被奴役的身分。',
            sourceIds: ['malintzin-ut'],
          },
          {
            excerpt: '她原來的名字、童年經歷和確切生卒年都難以確認',
            note: '美國歷史學會指出其出生名字、生平早期及死亡時間均存在史料空白。',
            sourceIds: ['malintzin-aha'],
          },
        ],
      },
      {
        heading: '行動',
        text: '瑪琳欽懂得多種語言，在西班牙人與中美洲原住民之間翻譯，讓談判、情報交流及結盟得以進行。翻譯不是只把字詞逐一換成另一種語言：在戰爭與政治談判中，誰能讓雙方互相理解，就會影響各方可以採取的行動。不過，西班牙軍隊、特拉斯卡拉及其他原住民盟友各有角色；征服過程不能化約成她一個人的決定。',
        evidence: [
          {
            excerpt: '在西班牙人與中美洲原住民之間翻譯',
            note: '美國歷史學會與德州大學展覽都確認她在征服過程中的翻譯角色。',
            sourceIds: ['malintzin-aha', 'malintzin-ut'],
          },
          {
            excerpt: '特拉斯卡拉及其他原住民盟友各有角色',
            note: '德州大學展覽列出特拉斯卡拉與特斯科科等原住民政治力量的參與。',
            sourceIds: ['malintzin-ut'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '瑪琳欽後來常被描繪成「叛徒」或「建國之母」，兩種稱號都把複雜的人生壓成單一象徵。科爾特斯的書信只很少提到她；貝納爾・迪亞斯雖寫得較多，仍是參戰的西班牙人，不能代替她發言。另有原住民畫卷可供對讀，但製作者也有自己的政治目的。我們知道她參與翻譯，卻沒有足夠證據斷定她內心如何理解每次選擇。尤其她自己的經驗，未必能從殖民者留下的文字中完整復原。',
        evidence: [
          {
            excerpt: '科爾特斯的書信只很少提到她',
            note: '美國歷史學會指出科爾特斯的書信只兩次提及她，提醒讀者材料高度不對稱。',
            sourceIds: ['malintzin-aha'],
          },
          {
            excerpt: '原住民畫卷可供對讀，但製作者也有自己的政治目的',
            note: '德州大學展覽介紹特拉斯卡拉畫卷及其向西班牙王室呈報功績的背景。',
            sourceIds: ['malintzin-ut'],
            caveat: '畫卷提供另一視角，並非完全中立的現場紀錄。',
          },
        ],
      },
    ],
    question: {
      prompt: '為何單憑殖民者的記述，不能斷定瑪琳欽「自願背叛」？',
      options: ['因為她完全沒有參與翻譯', '因為所有文獻都由她親自撰寫', '因為她身處受奴役狀態，而現存記述缺少她自己的聲音'],
      answerIndex: 2,
      explanation: '資料能證明她參與翻譯，卻多由他人記錄；受奴役的處境與史料空白都使私人動機難以斷定。',
      sourceIds: ['malintzin-aha', 'malintzin-ut'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-conquest', relation: 'direct' }],
    sources: [
      { id: 'malintzin-aha', label: '美國歷史學會｜瑪琳欽是誰？', url: 'https://www.historians.org/resource/who-was-malinche/', kind: 'research', locator: '姓名、翻譯角色及史料空白段落' },
      { id: 'malintzin-ut', label: '德州大學本森拉丁美洲館藏｜墨西哥的入侵', url: 'https://collections.lib.utexas.edu/exhibits/a-new-spain/invasion-of-mexico', kind: 'research', locator: '瑪琳欽、原住民盟友與特拉斯卡拉畫卷段落' },
      { id: 'malintzin-diaz', label: '美國歷史學會｜《多娜・瑪麗娜》史料節錄', url: 'https://www.historians.org/resource/dona-marina/', kind: 'primary', locator: '貝納爾・迪亞斯的回憶錄節錄；由參戰西班牙人撰寫' },
    ],
  },
  {
    id: 'toussaint-louverture',
    name: '杜桑・盧維杜爾',
    years: '約 1743–1803 年',
    region: 'americas',
    summary: '從受奴役者成為海地革命領袖；他的政治成就與革命的集體力量應一起理解。',
    sections: [
      {
        heading: '處境',
        text: '杜桑出生於法屬聖多明各的奴隸制度之下。他獲得自由後，曾經營使用受奴役者勞動的種植園；他的立場也隨革命改變。1791 年，當地受奴役者發動大規模起義，與殖民統治和種植園制度抗爭。他後來成為重要軍事與政治領袖，但革命不是由他一人發起，也不是單純兩軍對戰：法國、西班牙、英國、白人殖民者、自由有色人和起義者的關係多次轉變。理解他，先要看到數以萬計行動者共同推動的革命。',
        evidence: [
          {
            excerpt: '杜桑出生於法屬聖多明各的奴隸制度之下',
            note: '史密森尼非裔美國人歷史與文化國家博物館的人物介紹記載他出生時受奴役。',
            sourceIds: ['toussaint-smithsonian'],
          },
          {
            excerpt: '曾經營使用受奴役者勞動的種植園',
            note: '同一史密森尼人物介紹記述他獲得自由後租地經營咖啡種植園，並使用受奴役者勞動。',
            sourceIds: ['toussaint-smithsonian'],
          },
          {
            excerpt: '1791 年，當地受奴役者發動大規模起義',
            note: '美國國務院史料概述記載 1791 年聖多明各北部的奴隸起義。',
            sourceIds: ['toussaint-state'],
          },
          {
            excerpt: '革命不是由他一人發起',
            note: '國會圖書館研究指南也將海地革命呈現為多名領袖及廣泛參與者共同推動的過程。',
            sourceIds: ['toussaint-loc-guide'],
          },
        ],
      },
      {
        heading: '行動',
        text: '杜桑在多方戰爭中建立軍事力量，逐漸控制聖多明各，並在 1801 年推動憲法及法律。國會圖書館保存了當時公布的法令，讓我們可檢查統治者實際頒布了甚麼，而非只靠後人的英雄敘事。法律文件顯示革命領袖也要處理治理與勞動等問題；領導反奴隸制鬥爭，並不代表他在所有政策上都與所有居民意見一致。',
        evidence: [
          {
            excerpt: '在 1801 年推動憲法及法律',
            note: '美國國會圖書館保存 1801 年聖多明各法律原件，目錄說明其於杜桑時期公布。',
            sourceIds: ['toussaint-laws'],
          },
          {
            excerpt: '逐漸控制聖多明各',
            note: '美國國務院的海地革命概述交代杜桑在多方戰爭中的權力上升。',
            sourceIds: ['toussaint-state'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '法國軍隊在 1802 年重新進攻；杜桑被捕並押往法國，1803 年死於囚禁。海地於 1804 年宣告獨立時，他已不在人世，後續鬥爭仍由其他革命者繼續。保存下來的法令能顯示政府公開政策，卻不能代表每位農民或士兵的感受；美國外交敘述則以美國對外關係為重點。把兩類材料對讀，較能看清他的作用和革命中其他人的位置。普通受奴役者的經驗，仍須靠更多種類的材料重建，也須留意材料由誰保存。',
        evidence: [
          {
            excerpt: '1803 年死於囚禁',
            note: '國會圖書館的歷史目錄記述杜桑被押往法國及 1803 年在獄中去世。',
            sourceIds: ['toussaint-laws'],
          },
          {
            excerpt: '海地於 1804 年宣告獨立時，他已不在人世',
            note: '國會圖書館研究指南記錄海地於 1804 年宣告獨立；結合 1803 年死訊，可確認杜桑未親自宣布獨立。',
            sourceIds: ['toussaint-laws', 'toussaint-loc-guide'],
          },
        ],
      },
    ],
    question: {
      prompt: '把 1801 年法令與 1804 年獨立日期對讀，哪個結論成立？',
      options: ['杜桑參與革命治理，但在海地宣告獨立前已去世', '杜桑在 1804 年親自宣告獨立', '1801 年法令證明全體居民支持他的每項政策'],
      answerIndex: 0,
      explanation: '1801 年法令可證明他曾治理聖多明各；他於 1803 年去世，海地在 1804 年宣告獨立。',
      sourceIds: ['toussaint-laws', 'toussaint-loc-guide'],
    },
    relatedEvents: [{ id: 'haitian-revolution', relation: 'direct' }],
    relatedMilestones: [{ id: 'americas-haiti', relation: 'direct' }],
    sources: [
      { id: 'toussaint-smithsonian', label: '史密森尼非裔美國人歷史與文化國家博物館｜杜桑・盧維杜爾', url: 'https://nmaahc.si.edu/latinx/toussaint-louverture', kind: 'research', locator: '出生、革命與被捕段落' },
      { id: 'toussaint-state', label: '美國國務院歷史辦公室｜海地革命', url: 'https://history.state.gov/milestones/1784-1800/haitian-rev', kind: 'reference', locator: '1791 年起義與杜桑崛起段落；此頁標為已退役文章' },
      { id: 'toussaint-laws', label: '美國國會圖書館｜1801 年聖多明各法令', url: 'https://www.loc.gov/item/2021666967/', kind: 'primary', locator: '館藏說明及原件；法令反映政府公開政策' },
      { id: 'toussaint-loc-guide', label: '美國國會圖書館｜海地館藏研究指南', url: 'https://guides.loc.gov/francophone-caribbean-collections-library-of-congress/haiti', kind: 'research', locator: '革命領袖及 1804 年獨立段落' },
    ],
  },
  {
    id: 'tupac-amaru-ii',
    name: '圖帕克・阿馬魯二世',
    years: '1738–1781 年',
    region: 'americas',
    summary: '帶領 1780 年安第斯反殖民起義的領袖；他的故事亦是米凱拉・巴斯蒂達斯和眾多參與者的故事。',
    sections: [
      {
        heading: '處境',
        text: '圖帕克・阿馬魯二世原名何塞・加夫列爾・孔多爾坎基，生活在西班牙統治的安第斯地區。殖民徵稅、強制勞動及地方官員的權力，令不少原住民社群承受沉重壓力。他採用「圖帕克・阿馬魯二世」之名，連結較早的印加統治者記憶；名字中的「二世」也提醒我們，他與十六世紀的圖帕克・阿馬魯不是同一人。這場起義有其具體的殖民背景。',
        evidence: [
          {
            excerpt: '殖民徵稅、強制勞動及地方官員的權力',
            note: '秘魯國家圖書館的研究材料討論安第斯地區的徭役、殖民勞動與行政壓力。',
            sourceIds: ['tupac-bnp-micaela'],
          },
          {
            excerpt: '他與十六世紀的圖帕克・阿馬魯不是同一人',
            note: '秘魯文化部說明他為紀念較早的維爾卡班巴印加領袖而採用此名。',
            sourceIds: ['tupac-minculture'],
          },
        ],
      },
      {
        heading: '行動',
        text: '1780 年 11 月，孔多爾坎基與妻子米凱拉・巴斯蒂達斯及其他支持者發動起義，反抗殖民當局。米凱拉不只是陪伴領袖的人：保存下來的往來書信及研究材料顯示她參與傳遞命令、協調人員和物資。各地參與者的目標和處境未必完全相同，不能把龐大的安第斯反抗寫成一個人的單獨冒險。讀起義的經過，也要留意誰的名字被後世反覆記起。',
        evidence: [
          {
            excerpt: '1780 年 11 月，孔多爾坎基與妻子米凱拉・巴斯蒂達斯及其他支持者發動起義',
            note: '秘魯國家圖書館記載 1780 年 11 月的起義，並列出米凱拉與其他支持者。',
            sourceIds: ['tupac-bnp-news'],
          },
          {
            excerpt: '保存下來的往來書信及研究材料顯示她參與傳遞命令、協調人員和物資',
            note: '秘魯國會的文獻集收錄米凱拉在起義期間的文書；國家圖書館研究分析她的組織角色。',
            sourceIds: ['tupac-congress-letters', 'tupac-bnp-micaela'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '起義者在 1781 年被捕，圖帕克・阿馬魯二世與米凱拉遭殖民當局處決。這場反抗後來成為安第斯政治記憶的一部分，但後世的民族英雄敘述不能直接代替十八世紀參與者的想法。殖民審訊文書留下大量細節，卻由鎮壓起義的一方製作，會以「叛亂」和罪名描述對手。閱讀時須與起義者的書信及其他材料互相比較，不把敵對方的指控當成已證實的動機。',
        evidence: [
          {
            excerpt: '圖帕克・阿馬魯二世與米凱拉遭殖民當局處決',
            note: '秘魯國家圖書館的官方回顧記載兩人被捕與 1781 年處決。',
            sourceIds: ['tupac-bnp-news'],
          },
          {
            excerpt: '殖民審訊文書留下大量細節，卻由鎮壓起義的一方製作',
            note: '秘魯國會的文獻集收錄殖民審訊材料；其指控用語須視為當局立場。',
            sourceIds: ['tupac-congress-trial'],
            caveat: '殖民政府的罪名不是對起義者動機的中立結論。',
          },
        ],
      },
    ],
    question: {
      prompt: '對讀米凱拉的文書和殖民審訊記錄，哪種讀法最合理？',
      options: ['殖民審訊的指控都可當作客觀事實', '書信可見米凱拉參與組織，審訊中的罪名仍須辨認當局立場', '只有圖帕克・阿馬魯二世參與了起義'],
      answerIndex: 1,
      explanation: '米凱拉的文書支持她有組織角色；審訊材料來自鎮壓起義的殖民當局，需要辨認其立場。',
      sourceIds: ['tupac-congress-letters', 'tupac-congress-trial', 'tupac-bnp-micaela'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-andes-colonial', relation: 'direct' }],
    sources: [
      { id: 'tupac-bnp-news', label: '秘魯國家圖書館｜圖帕克・阿馬魯二世起義回顧', url: 'https://www.gob.pe/institucion/bnp/noticias/861957-bnp-recuerda-gesta-historica-de-tupac-amaru-ii', kind: 'reference', locator: '1780 年起義、米凱拉及 1781 年處決段落' },
      { id: 'tupac-bnp-micaela', label: '秘魯國家圖書館｜米凱拉・巴斯蒂達斯研究', url: 'https://repositoriodigital.bnp.gob.pe/bnp/recursos/2/html/micaela-bastidas/', kind: 'research', locator: '殖民徭役、1780 年起義與書信段落' },
      { id: 'tupac-congress-letters', label: '秘魯國會｜圖帕克・阿馬魯起義文獻集第六卷', url: 'https://www.congreso.gob.pe/Docs/FondoEditorial/bicentenario/Tupac_Amaru_6/Tupac-Amaru-volumen-6.pdf', kind: 'primary', locator: '1781 年米凱拉寄給圖帕克・阿馬魯的文書' },
      { id: 'tupac-congress-trial', label: '秘魯國會｜圖帕克・阿馬魯起義文獻集第四卷', url: 'https://www3.congreso.gob.pe/Docs/FondoEditorial/bicentenario/Tupac_Amaru_4/files/basic-html/page60.html', kind: 'primary', locator: '1781 年殖民審訊文書；須辨認當局立場' },
      { id: 'tupac-minculture', label: '秘魯文化部｜圖帕克・阿馬魯與米凱拉起義紀念', url: 'https://www.gob.pe/institucion/cultura/noticias/667015-ministra-de-cultura-participo-de-la-conmemoracion-del-242-aniversario-de-la-rebelion-de-tupac-amaru-y-micaela-bastidas', kind: 'reference', locator: '採用圖帕克・阿馬魯二世之名的說明' },
    ],
  },
  {
    id: 'harriet-tubman',
    name: '哈麗雅特・塔布曼',
    years: '約 1822–1913 年',
    region: 'americas',
    summary: '逃離美國奴隸制度後協助他人獲得自由，並在南北戰爭期間擔任多種工作。',
    sections: [
      {
        heading: '處境',
        text: '哈麗雅特・塔布曼出生於美國馬里蘭州的奴隸制度之下，原名阿拉明塔・羅斯；她的出生年份通常估計為 1822 年左右。這是十九世紀美國境內的奴隸制度歷史，不能把她說成親身參與跨大西洋販奴航線的人。1849 年，她逃離奴役，之後仍面對被捕與重新奴役的危險。認識她的故事，也要看到法律和暴力如何限制受奴役者與逃亡者的選擇。',
        evidence: [
          {
            excerpt: '原名阿拉明塔・羅斯',
            note: '美國國家檔案館的人物介紹載明其原名、馬里蘭州出身及奴役處境。',
            sourceIds: ['tubman-nara-bio'],
          },
          {
            excerpt: '1849 年，她逃離奴役',
            note: '美國國家檔案館明確記錄她於 1849 年逃離。',
            sourceIds: ['tubman-nara-bio'],
          },
        ],
      },
      {
        heading: '行動',
        text: '逃離後，塔布曼多次返回南方，協助家人和其他受奴役者前往較安全的地方。這些行動依靠路線、消息與可信任的人，不能理解成她單獨帶領所有逃亡者。美國南北戰爭期間，她又從事護理、煮食、偵察與情報工作；1863 年的康巴希河突襲行動與數百名受奴役者獲得自由有關。她的勇氣重要，同行者與其他黑人組織者的貢獻也同樣重要。',
        evidence: [
          {
            excerpt: '多次返回南方，協助家人和其他受奴役者',
            note: '美國國家檔案館概述她逃離後再返回協助其他人。',
            sourceIds: ['tubman-nara-bio'],
          },
          {
            excerpt: '從事護理、煮食、偵察與情報工作',
            note: '美國國家檔案館列出她在南北戰爭中的多種職責，並記述康巴希河行動。',
            sourceIds: ['tubman-nara-bio'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '塔布曼晚年為自己的戰時服務爭取聯邦撫恤金。國家檔案館保存的申請文件顯示，有人為她的服務作證；但政府最後批出的，是以退伍軍人遺孀身分領取的撫恤，而非按她本人戰時工作給予的同等承認。文件因此同時記下她做過甚麼，以及當時制度如何評價她的工作。至於出生年份、救助人數等常見數字，應留意來源與估算方式。',
        evidence: [
          {
            excerpt: '政府最後批出的，是以退伍軍人遺孀身分領取的撫恤',
            note: '美國國家檔案館的撫恤金檔案教學頁逐項列出申請與最後核准的遺孀撫恤。',
            sourceIds: ['tubman-nara-pension'],
          },
          {
            excerpt: '出生年份、救助人數等常見數字，應留意來源與估算方式',
            note: '國家公園管理局專文檢視塔布曼出生年份的不同證據，說明常用年份仍是推估。',
            sourceIds: ['tubman-nps-birth'],
            caveat: '不同資料對救助人數的統計口徑可能不同，此處不採單一數字。',
          },
        ],
      },
    ],
    question: {
      prompt: '塔布曼的撫恤金檔案最能支持哪個說法？',
      options: ['她沒有做過任何戰時工作', '她最終獲得與自己戰時工作完全相稱的軍人撫恤', '檔案有她戰時服務的證詞，但最後核准的是遺孀撫恤'],
      answerIndex: 2,
      explanation: '檔案保存了她爭取承認自身服務的證據，最後批准的款項卻以退伍軍人遺孀身分發放。',
      sourceIds: ['tubman-nara-pension'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-us-civil-war', relation: 'direct' }],
    sources: [
      { id: 'tubman-nara-bio', label: '美國國家檔案館｜哈麗雅特・塔布曼人物介紹', url: 'https://www.archives.gov/research/african-americans/individuals/harriet-tubman', kind: 'research', locator: '逃離奴役、救援與南北戰爭段落' },
      { id: 'tubman-nara-pension', label: '美國國家檔案館｜塔布曼的撫恤金申請文件', url: 'https://www.archives.gov/legislative/resources/education/tubman', kind: 'primary', locator: '戰時服務證詞與最後批准遺孀撫恤段落' },
      { id: 'tubman-nps-birth', label: '美國國家公園管理局｜考證塔布曼出生年份', url: 'https://home.nps.gov/articles/000/determining-harriet-tubman-s-birth-year.htm', kind: 'research', locator: '出生年證據比較' },
    ],
  },
];
