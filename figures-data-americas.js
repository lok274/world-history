export const figuresAmericas = [
  {
    id: 'pakal',
    name: '帕卡爾',
    years: '約 603–683 年',
    region: 'americas',
    summary: '帕卡爾約十二歲登上王位，在他統治的馬雅城邦帕倫克，神廟下藏着他的墓室。',
    sections: [
      {
        heading: '處境',
        text: '615 年，帕卡爾登上王位，當時他大約只有十二歲。他接手的帕倫克是馬雅的一個「城邦」，也就是一座城市和由它管治的周邊地區。\n\n馬雅世界有許多城邦，各有自己的統治家族。它們有時結盟，有時交戰。在帕卡爾登基前，帕倫克曾在 599 年和 611 年遭到另一個城邦卡拉克穆爾攻擊。距離上一次襲擊，才過了四年。',
        evidence: [
          {
            excerpt: '615 年，帕卡爾登上王位，當時他大約只有十二歲。',
            note: '大都會藝術博物館的馬雅年表列出帕卡爾登基的日期和大約年齡。',
            sourceIds: ['pakal-met-chronology'],
          },
          {
            excerpt: '在帕卡爾登基前，帕倫克曾在 599 年和 611 年遭到另一個城邦卡拉克穆爾攻擊。',
            note: '博物館的研究文章記載卡拉克穆爾在 599 年和 611 年兩次攻擊帕倫克。',
            sourceIds: ['pakal-met-essay'],
          },
        ],
      },
      {
        heading: '行動',
        text: '帕卡爾統治期間，帕倫克大興土木，宮殿是其中一項大工程。王室把自己的歷史刻在石頭上，留給後人。這些刻在石頭等物件上的文字叫「銘文」。\n\n帕卡爾的墓室就在城裏的銘文神廟下方。建造神廟需要石匠、其他工匠和居民一起出力。在留存下來的文字中，我們卻更常讀到國王的名字。',
        evidence: [
          {
            excerpt: '帕卡爾統治期間，帕倫克大興土木，宮殿是其中一項大工程。',
            note: '博物館介紹帕卡爾統治時期的宮殿工程和其他建築計劃。',
            sourceIds: ['pakal-met-essay'],
          },
          {
            excerpt: '帕卡爾的墓室就在城裏的銘文神廟下方。',
            note: '墨西哥國家人類學與歷史研究所介紹帕卡爾墓室及其考古發現。',
            sourceIds: ['pakal-inah', 'pakal-met-essay'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '1952 年，考古學家在銘文神廟裏發現了帕卡爾的墓室。墓室裏的物品和文字，給研究馬雅王室的政治、藝術和喪葬習俗帶來了新線索。\n\n要建起這樣的神廟，王室得調集大量人手和物資。至於居民是否都贊成這項工程，工匠又叫甚麼名字，留下的線索就少得多。\n\n石刻記下王室想讓人看見的事，卻很難讓我們知道帕卡爾私下在想甚麼。讀一段銘文時，也可以想想，王室為甚麼偏偏要把這件事刻下來？',
        evidence: [
          {
            excerpt: '1952 年，考古學家在銘文神廟裏發現了帕卡爾的墓室。',
            note: '研究所記載阿爾韋托・魯斯在 1952 年發現墓室。',
            sourceIds: ['pakal-inah', 'pakal-met-essay'],
          },
          {
            excerpt: '石刻記下王室想讓人看見的事，卻很難讓我們知道帕卡爾私下在想甚麼。',
            note: '王室透過銘文公開記述事件。要了解國王私下的想法，光靠這些文字仍然不夠。',
            sourceIds: ['pakal-inah', 'pakal-met-essay'],
            caveat: '史料限制，不是對其個人性格的斷言。',
          },
        ],
      },
    ],
    question: {
      prompt: '從帕倫克的宮殿和神廟，可以推斷甚麼？',
      options: ['帕卡爾親手完成了宮殿的石刻', '帕卡爾在位時，王室能動員人手興建大型建築', '全城居民都支持王室的建築計劃'],
      answerIndex: 1,
      explanation: '宮殿和神廟的工程都需要大量人手。現存的建築可以說明工程規模，至於居民對工程有甚麼看法，還需要其他證據。',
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
    summary: '遭受奴役的瑪琳欽精通多種語言，在西班牙人與原住民談判時擔任翻譯。',
    sections: [
      {
        heading: '處境',
        text: '十六世紀初，西班牙人來到今天的墨西哥。這裏有很多由不同原住民群體管治的城市。各城跟當時勢力強大的墨西加政權有各自的利益和衝突。\n\n1519 年，當地的瓊塔爾馬雅統治者把受到奴役的瑪琳欽交給西班牙人埃爾南・科爾特斯一行。她後來又有了「多娜・瑪麗娜」這個名字。\n\n她小時候叫甚麼名字？現存記錄很難確定她的原名、童年經歷和確切生卒年。西班牙人迪亞斯寫過她的家世，學者對這段回憶的可信程度仍有疑問。',
        evidence: [
          {
            excerpt: '1519 年，當地的瓊塔爾馬雅統治者把受到奴役的瑪琳欽交給西班牙人埃爾南・科爾特斯一行。',
            note: '德州大學本森拉丁美洲館藏展覽記述瑪琳欽受到奴役，以及被交給西班牙人的經過。',
            sourceIds: ['malintzin-ut'],
          },
          {
            excerpt: '現存記錄很難確定她的原名、童年經歷和確切生卒年。',
            note: '美國歷史學會比較了迪亞斯的回憶、書信和其他人對她身世的看法。',
            sourceIds: ['malintzin-aha', 'malintzin-diaz'],
            caveat: '迪亞斯有自己的判斷，沒有瑪琳欽的自述可以核對。',
          },
        ],
      },
      {
        heading: '行動',
        text: '談判桌上，各方說的語言不同，如何知道對方提出甚麼條件？瑪琳欽懂得多種語言，替西班牙人和中美洲原住民傳譯。透過她，雙方得以交換消息、談判和商議結盟。\n\n特拉斯卡拉、特斯科科等地的原住民也參與了結盟和戰爭。各方要自行決定跟誰合作、跟誰交戰。即使翻譯能影響談判，西班牙人征服當地的過程也牽涉許多人的決定。',
        evidence: [
          {
            excerpt: '瑪琳欽懂得多種語言，替西班牙人和中美洲原住民傳譯。',
            note: '美國歷史學會和德州大學的展覽都確認她擔任翻譯。',
            sourceIds: ['malintzin-aha', 'malintzin-ut'],
          },
          {
            excerpt: '特拉斯卡拉、特斯科科等地的原住民也參與了結盟和戰爭。',
            note: '德州大學展覽介紹特拉斯卡拉和特斯科科等地原住民的參與。',
            sourceIds: ['malintzin-ut'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '後來有人稱瑪琳欽為「叛徒」，也有人稱她為「建國之母」。要判斷這些評價，先得問一問，誰留下了她的故事？\n\n科爾特斯的書信只提到她兩次。另一位參戰的西班牙人貝納爾・迪亞斯寫得較多，說的仍是他所見的瑪琳欽。\n\n特拉斯卡拉人留下的畫卷，還有向西班牙王室報告功勞的目的。這些資料能幫我們了解瑪琳欽的翻譯工作。至於在受奴役的處境下，她有多少選擇、心裏怎樣想，仍然缺少她本人的說法。',
        evidence: [
          {
            excerpt: '科爾特斯的書信只提到她兩次。',
            note: '美國歷史學會統計，科爾特斯的書信中只有兩處提到她。',
            sourceIds: ['malintzin-aha'],
          },
          {
            excerpt: '特拉斯卡拉人留下的畫卷，還有向西班牙王室報告功勞的目的。',
            note: '德州大學展覽說明特拉斯卡拉人製作畫卷的目的，包括向西班牙王室呈報功勞。',
            sourceIds: ['malintzin-ut'],
            caveat: '畫卷提供另一視角，並非完全中立的現場紀錄。',
          },
        ],
      },
    ],
    question: {
      prompt: '為甚麼很難判斷瑪琳欽當翻譯時是否出於自願？',
      options: ['她的翻譯工作沒有留下任何記錄', '她的自傳對同一件事有兩種說法', '她當時受人奴役，留下記錄的多是別人'],
      answerIndex: 2,
      explanation: '西班牙人的記述和原住民畫卷都能幫我們了解她的工作。但她受到奴役，又很少有機會留下自己的說法，難以斷定她有多少選擇。',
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
    summary: '杜桑・盧維杜爾從受奴役者成為海地革命領袖，卻在海地獨立前一年死於獄中。',
    sections: [
      {
        heading: '處境',
        text: '杜桑出生在法國殖民地聖多明各，一出生就受到奴役。他後來獲得自由。公證文件顯示，他很可能曾租用一座靠受奴役者勞動的咖啡種植園。\n\n1791 年，聖多明各北部受奴役的人發動大規模起義，反抗殖民統治和種植園制度。在這場革命中，杜桑的立場也有了變化。\n\n杜桑後來成為革命領袖之一，推動革命的還有許多起義者。法國、西班牙和英國先後捲入戰事。白人殖民者、已經自由的有色人種和起義者之間，也多次改變結盟關係。',
        evidence: [
          {
            excerpt: '杜桑出生在法國殖民地聖多明各，一出生就受到奴役。',
            note: '格雷欣學院的歷史講座介紹杜桑在聖多明各的種植園出生時受到奴役。',
            sourceIds: ['toussaint-smithsonian'],
          },
          {
            excerpt: '公證文件顯示，他很可能曾租用一座靠受奴役者勞動的咖啡種植園。',
            note: '講座介紹了研究者從公證記錄找到的租用種植園線索。',
            sourceIds: ['toussaint-smithsonian'],
            caveat: '研究者根據公證記錄推斷租用情況，沒有據此推斷杜桑對奴隸制度的一貫立場。',
          },
          {
            excerpt: '1791 年，聖多明各北部受奴役的人發動大規模起義，反抗殖民統治和種植園制度。',
            note: '美國國務院的歷史文章記載 1791 年聖多明各北部的起義。',
            sourceIds: ['toussaint-state'],
          },
          {
            excerpt: '杜桑後來成為革命領袖之一，推動革命的還有許多起義者。',
            note: '美國國會圖書館的研究指南介紹多位領袖和參與者怎樣共同推動海地革命。',
            sourceIds: ['toussaint-loc-guide'],
          },
        ],
      },
      {
        heading: '行動',
        text: '1801 年，杜桑公布新憲法，成為聖多明各的終身總督。憲法訂明政府怎樣組成、有甚麼權力。當地爭取到更大的自治權，當時仍屬法國殖民地。\n\n他怎會有權公布憲法？在此前多方交戰的日子裏，杜桑建立自己的軍事力量，逐漸控制了聖多明各。掌權後，他既要反對奴隸制度，也要處理種植園的勞動問題。各地居民未必都同意他的做法。',
        evidence: [
          {
            excerpt: '1801 年，杜桑公布新憲法，成為聖多明各的終身總督。',
            note: '美國國會圖書館保存當年公布憲法的報道，杜克大學的導讀解釋總督職權和殖民地地位。',
            sourceIds: ['toussaint-laws', 'toussaint-duke', 'toussaint-smithsonian'],
          },
          {
            excerpt: '杜桑建立自己的軍事力量，逐漸控制了聖多明各。',
            note: '美國國務院的歷史文章介紹杜桑怎樣在多方交戰中掌權。',
            sourceIds: ['toussaint-state'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '1802 年，法國軍隊再次進攻聖多明各。杜桑被捕後押往法國，1803 年在獄中去世。其他革命者繼續抗爭，海地在 1804 年宣告獨立。\n\n想了解杜桑怎樣管治聖多明各，可以查閱當年公布憲法的報道。美國的外交史則着重講述這場革命怎樣影響美國與其他地方的關係。\n\n兩種記錄裏，農民、士兵和受奴役者本人的聲音都有限。要知道他們怎樣看待杜桑的政策，還得找更多親歷者的記錄。',
        evidence: [
          {
            excerpt: '杜桑被捕後押往法國，1803 年在獄中去世。',
            note: '格雷欣學院的講座記載杜桑被押到法國，1803 年在獄中去世。',
            sourceIds: ['toussaint-smithsonian'],
          },
          {
            excerpt: '海地在 1804 年宣告獨立。',
            note: '國會圖書館的研究指南記載海地在 1804 年宣告獨立，當時杜桑已經去世。',
            sourceIds: ['toussaint-smithsonian', 'toussaint-laws', 'toussaint-loc-guide'],
          },
        ],
      },
    ],
    question: {
      prompt: '杜桑公布憲法、在獄中去世和海地獨立，三件事的先後次序是甚麼？',
      options: ['公布憲法，去世，海地獨立', '公布憲法，海地獨立，去世', '海地獨立，公布憲法，去世'],
      answerIndex: 0,
      explanation: '杜桑在 1801 年公布憲法，1803 年在獄中去世。到 1804 年海地宣告獨立時，繼續革命的是其他人。',
      sourceIds: ['toussaint-smithsonian', 'toussaint-laws', 'toussaint-loc-guide'],
    },
    relatedEvents: [{ id: 'haitian-revolution', relation: 'direct' }],
    relatedMilestones: [{ id: 'americas-haiti', relation: 'direct' }],
    sources: [
      { id: 'toussaint-smithsonian', label: '格雷欣學院｜杜桑・盧維杜爾與海地革命', url: 'https://www.gresham.ac.uk/watch-now/toussaint-louverture', kind: 'research', locator: '講座開首及關於公證文書的段落' },
      { id: 'toussaint-state', label: '美國國務院歷史辦公室｜海地革命', url: 'https://history.state.gov/milestones/1784-1800/haitian-rev', kind: 'reference', locator: '1791 年起義與杜桑崛起段落；此頁標為已退役文章' },
      { id: 'toussaint-duke', label: '杜克大學海地數碼圖書館｜革命與憲法', url: 'https://sites.duke.edu/haitilab/english/haitian-revolution/', kind: 'research', locator: 'Louverture 的 1801 年憲法導讀' },
      { id: 'toussaint-laws', label: '美國國會圖書館｜1801 年公布聖多明各憲法的報道', url: 'https://tile.loc.gov/storage-services/service/sgp/sgpbatches/batch_dlc_forest_ver01/data/sn83045242/print/1801081001/0001.pdf#page=1', kind: 'primary', locator: '1801 年 8 月 10 日第一頁，Promulgation of the Colonial Constitution' },
      { id: 'toussaint-loc-guide', label: '美國國會圖書館｜海地館藏研究指南', url: 'https://guides.loc.gov/francophone-caribbean-collections-library-of-congress/haiti', kind: 'research', locator: '革命領袖及 1804 年獨立段落' },
    ],
  },
  {
    id: 'tupac-amaru-ii',
    name: '圖帕克・阿馬魯二世',
    years: '1738–1781 年',
    region: 'americas',
    summary: '圖帕克・阿馬魯二世和妻子米凱拉如何組織起義，反抗西班牙殖民統治？',
    sections: [
      {
        heading: '處境',
        text: '十八世紀，西班牙統治着南美洲安第斯山區。當地的原住民要向殖民政府繳稅，還得服徭役，也就是被官員強迫去工作。這些負擔讓許多社群難以承受。\n\n何塞・加夫列爾・孔多爾坎基就生活在這裏。他自稱是印加人的後裔，採用「圖帕克・阿馬魯二世」這個名字。讀到「二世」時，要留意還有一位生活在十六世紀的同名印加領袖。',
        evidence: [
          {
            excerpt: '要向殖民政府繳稅，還得服徭役，也就是被官員強迫去工作。',
            note: '秘魯國家圖書館的研究介紹了安第斯地區的徭役，以及殖民官員對居民造成的壓力。',
            sourceIds: ['tupac-bnp-micaela'],
          },
          {
            excerpt: '他自稱是印加人的後裔，採用「圖帕克・阿馬魯二世」這個名字。',
            note: '秘魯文化部圖錄列出他的原名。牛津的研究導讀說明他聲稱有印加血統，因而採用印加名字。',
            sourceIds: ['tupac-minculture', 'tupac-oxford', 'tupac-bnp-micaela'],
          },
        ],
      },
      {
        heading: '行動',
        text: '1780 年 11 月，圖帕克・阿馬魯二世和妻子米凱拉・巴斯蒂達斯聯同其他支持者，起兵反抗西班牙殖民政府。參與者來自不同地方，遇到的困難和想爭取的事未必相同。\n\n起義的消息由誰傳達？人手和物資又由誰調配？從當時的書信可以看到，米凱拉負責傳遞命令，協調人手和物資。要了解起義怎樣組織起來，她的工作是重要線索。',
        evidence: [
          {
            excerpt: '1780 年 11 月，圖帕克・阿馬魯二世和妻子米凱拉・巴斯蒂達斯聯同其他支持者，起兵反抗西班牙殖民政府。',
            note: '秘魯文化部圖錄記載 1780 年 11 月的起義。研究文章指出夫妻二人都是領袖。',
            sourceIds: ['tupac-bnp-news', 'tupac-minculture', 'tupac-oxford'],
          },
          {
            excerpt: '從當時的書信可以看到，米凱拉負責傳遞命令，協調人手和物資。',
            note: '秘魯國會的文獻集收錄米凱拉在起義期間的文書。國家圖書館的研究分析她負責的組織工作。',
            sourceIds: ['tupac-congress-letters', 'tupac-bnp-micaela', 'tupac-oxford'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '1781 年，殖民政府逮捕了圖帕克・阿馬魯二世和米凱拉，兩人在五月遭處決。資料對處決日期有一天的出入。兩人死後，其他起義者繼續反抗，直到 1783 年。\n\n當年參與起義的人又是怎樣想的？審訊記錄留下不少細節，撰寫記錄的卻是鎮壓起義的殖民官員。官員用「叛亂」等罪名指控起義者。\n\n把這些指控跟米凱拉等人的書信放在一起，就能比較官員怎樣描述起義，以及起義者自己怎樣說明行動的理由。',
        evidence: [
          {
            excerpt: '1781 年，殖民政府逮捕了圖帕克・阿馬魯二世和米凱拉，兩人在五月遭處決。',
            note: '柏克萊的文章和秘魯的紀念圖錄都把處決日期列在 1781 年五月。',
            sourceIds: ['tupac-bnp-news', 'tupac-minculture', 'tupac-oxford'],
            caveat: '秘魯圖錄和柏克萊文章列作 5 月 18 日，牛津書目導言則列為 17 日。正文保留共同確認的月份。',
          },
          {
            excerpt: '審訊記錄留下不少細節，撰寫記錄的卻是鎮壓起義的殖民官員。',
            note: '秘魯國會的文獻集收錄殖民政府的審訊記錄，當中的罪名反映當局的立場。',
            sourceIds: ['tupac-congress-trial'],
            caveat: '殖民政府的罪名不是對起義者動機的中立結論。',
          },
        ],
      },
    ],
    question: {
      prompt: '要了解米凱拉在起義中做過甚麼，怎樣查證較可靠？',
      options: ['只看殖民政府列出的罪名', '把她的書信跟殖民政府的審訊記錄比較', '只看後人給她丈夫的英雄稱號'],
      answerIndex: 1,
      explanation: '書信記下了米凱拉如何傳令和調配物資。審訊記錄則出自鎮壓起義的官員。比較兩者，能分清楚當事人的行動和官員的指控。',
      sourceIds: ['tupac-congress-letters', 'tupac-congress-trial', 'tupac-bnp-micaela'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-andes-colonial', relation: 'direct' }],
    sources: [
      { id: 'tupac-bnp-news', label: '加州大學柏克萊分校｜回顧圖帕克・阿馬魯起義', url: 'https://clacs.berkeley.edu/node/1340', kind: 'reference', locator: '起義領袖、1781 年處決和後世紀念' },
      { id: 'tupac-bnp-micaela', label: '秘魯國家圖書館｜米凱拉・巴斯蒂達斯研究', url: 'https://repositoriodigital.bnp.gob.pe/bnp/recursos/2/html/micaela-bastidas/', kind: 'research', locator: '殖民徭役、1780 年起義與書信段落' },
      { id: 'tupac-congress-letters', label: '秘魯國會｜圖帕克・阿馬魯起義文獻集第六卷', url: 'https://www.congreso.gob.pe/Docs/FondoEditorial/bicentenario/Tupac_Amaru_6/Tupac-Amaru-volumen-6.pdf', kind: 'primary', locator: '文書第 20 至 22 號，1780 年十二月往來書信' },
      { id: 'tupac-congress-trial', label: '秘魯國會｜圖帕克・阿馬魯起義文獻集第四卷', url: 'https://www3.congreso.gob.pe/Docs/FondoEditorial/bicentenario/Tupac_Amaru_4/files/basic-html/page60.html', kind: 'primary', locator: '1781 年殖民審訊文書；須辨認當局立場' },
      { id: 'tupac-oxford', label: '牛津研究書目｜圖帕克・阿馬魯起義', url: 'https://academic.oup.com/reference/62379/reference-article-abstract/554976832', kind: 'research', locator: '導言，印加家世、組織和領袖被捕' },
      { id: 'tupac-minculture', label: '秘魯文化部博物館｜起義 240 周年紀念圖錄', url: 'https://museos.cultura.pe/sites/default/files/publicaciones/pdf/240%20A%C3%91OS%20DE%20UNA%20GESTA%20LIBERTARIA.pdf#page=4', kind: 'reference', locator: 'José Gabriel Condorcanqui Noguera 生平段落' },
    ],
  },
  {
    id: 'harriet-tubman',
    name: '哈麗雅特・塔布曼',
    years: '約 1822–1913 年',
    region: 'americas',
    summary: '塔布曼逃離奴役後，冒着再次被捕的危險，多次返回美國南方帶人逃走。',
    sections: [
      {
        heading: '處境',
        text: '哈麗雅特・塔布曼原名阿拉明塔・羅斯，出生在美國馬里蘭州，從小就受到奴役。塔布曼的出生年份仍是根據不同資料推算出來的。研究者從一筆助產開支和一則尋人廣告推算，她約在 1822 年出生。\n\n1849 年，塔布曼逃離了奴役。她從馬里蘭州逃到費城。即使離開了種植園，她仍有被捕和再次失去自由的危險。',
        evidence: [
          {
            excerpt: '原名阿拉明塔・羅斯，出生在美國馬里蘭州，從小就受到奴役。',
            note: '美國國家檔案館列出她的原名和出生地，國家公園管理局解釋出生年份的推算方法。',
            sourceIds: ['tubman-nara-bio', 'tubman-nps-birth'],
            caveat: '1822 年的助產開支記錄沒有寫下嬰兒的姓名，出生年份仍是推算。',
          },
          {
            excerpt: '1849 年，塔布曼逃離了奴役。',
            note: '美國國家檔案館記載塔布曼在 1849 年逃離奴役。',
            sourceIds: ['tubman-nara-bio'],
          },
        ],
      },
      {
        heading: '行動',
        text: '即使有被捕的危險，塔布曼仍多次回到美國南方，幫助家人和其他受奴役的人逃往較安全的地方。她需要可靠的消息，也要靠沿途可信任的人和其他黑人組織者幫忙。\n\n美國南北戰爭期間，她照料傷病者、煮食，也負責偵察和收集情報。1863 年，她參與了康巴希河的行動，數百名受奴役的人因此重獲自由。',
        evidence: [
          {
            excerpt: '多次回到美國南方，幫助家人和其他受奴役的人逃往較安全的地方。',
            note: '美國國家檔案館記述她逃離後再回到南方幫助其他人的經過。',
            sourceIds: ['tubman-nara-bio'],
          },
          {
            excerpt: '美國南北戰爭期間，她照料傷病者、煮食，也負責偵察和收集情報。',
            note: '美國國家檔案館列出她在南北戰爭中擔任的工作，並介紹康巴希河行動。',
            sourceIds: ['tubman-nara-bio'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '丈夫去世後，塔布曼以退伍軍人遺孀的身分，每月領取八美元撫恤金。她向國會申請增加金額，希望政府承認她本人的戰時服務。有人為她的工作作證。\n\n1899 年，國會通過法案，把塔布曼每月的撫恤金提高到二十美元。參議院報告把她本人的服務列為增額理由，最後通過的法案仍列她為退伍軍人遺孀。\n\n有的介紹強調她的護理工作，有的強調遺孀身分。把兩份文件放在一起看，就能分清楚為何加錢，以及按甚麼身分發放。',
        evidence: [
          {
            excerpt: '1899 年，國會通過法案，把塔布曼每月的撫恤金提高到二十美元。',
            note: '參議院報告提到她的服務和原有八美元撫恤金。1899 年 2 月 28 日獲批的法案列明每月二十美元。',
            sourceIds: ['tubman-nara-pension', 'tubman-nara-act', 'tubman-nara-claim'],
            caveat: '國家檔案館兩頁介紹各有側重。參議院肯定她的服務，最後法案仍以軍人遺孀列名。',
          },
          {
            excerpt: '參議院報告把她本人的服務列為增額理由，最後通過的法案仍列她為退伍軍人遺孀。',
            note: '參議院報告及核准法案分別記載增額理由和法定名義。',
            sourceIds: ['tubman-nara-act', 'tubman-nara-claim'],
            caveat: '原本以護理人員身分領取二十五美元的提議沒有按原文通過。',
          },
        ],
      },
    ],
    question: {
      prompt: '塔布曼的撫恤金在 1899 年有甚麼改變？',
      options: ['政府取消了她原有的八美元撫恤金', '政府另發每月二十五美元的護理撫恤金', '政府把每月八美元提高到二十美元'],
      answerIndex: 2,
      explanation: '每月二十五美元是早期提案的數目。參議院肯定塔布曼本人的貢獻，最後通過的法案仍以軍人遺孀的名義，把她每月的撫恤金提高到二十美元。',
      sourceIds: ['tubman-nara-pension', 'tubman-nara-act'],
    },
    relatedEvents: [],
    relatedMilestones: [{ id: 'americas-us-civil-war', relation: 'direct' }],
    sources: [
      { id: 'tubman-nara-bio', label: '美國國家檔案館｜哈麗雅特・塔布曼人物介紹', url: 'https://www.archives.gov/research/african-americans/individuals/harriet-tubman', kind: 'research', locator: '逃離奴役、救援與南北戰爭段落' },
      { id: 'tubman-nara-act', label: '美國國家檔案館｜撫恤金案文件', url: 'https://www.archives.gov/files/legislative/resources/education/tubman/facsimiles.pdf#page=7', kind: 'primary', locator: '參議院報告及 1899 年 2 月 28 日第 188 號私人法案' },
      { id: 'tubman-nara-claim', label: '美國國家檔案館｜塔布曼的撫恤金申請經過', url: 'https://www.archives.gov/legislative/features/claim-of-harriet-tubman', kind: 'research', locator: '申請書、證詞和提高金額的原因' },
      { id: 'tubman-nara-pension', label: '美國國家檔案館｜塔布曼的撫恤金申請文件', url: 'https://www.archives.gov/legislative/resources/education/tubman', kind: 'research', locator: '撫恤金教學指南，文件索引和證人資料' },
      { id: 'tubman-nps-birth', label: '美國國家公園管理局｜考證塔布曼出生年份', url: 'https://home.nps.gov/articles/000/determining-harriet-tubman-s-birth-year.htm', kind: 'research', locator: '出生年證據比較' },
    ],
  },
];
