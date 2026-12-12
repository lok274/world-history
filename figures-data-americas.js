export const figuresAmericas = [
  {
    id: 'pakal',
    name: '帕卡爾',
    years: '約 603–683 年',
    region: 'americas',
    summary: '帕卡爾約十二歲登上王位，他在馬雅城邦帕倫克留下的神廟，後來成了他的陵墓。',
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
        text: '帕卡爾統治期間，帕倫克大興土木，宮殿也擴建了。王室把自己的歷史刻在石頭上，留給後人。這些刻在石頭等物件上的文字叫「銘文」。\n\n城裏有一座後來成為帕卡爾陵墓的銘文神廟。建造神廟需要石匠、其他工匠和居民一起出力。在留存下來的文字中，我們卻更常讀到國王的名字。',
        evidence: [
          {
            excerpt: '帕卡爾統治期間，帕倫克大興土木，宮殿也擴建了。',
            note: '博物館介紹帕卡爾統治時期的宮殿工程和其他建築計劃。',
            sourceIds: ['pakal-met-essay'],
          },
          {
            excerpt: '後來成為帕卡爾陵墓的銘文神廟。',
            note: '墨西哥國家人類學與歷史研究所介紹帕卡爾墓室及其考古發現。',
            sourceIds: ['pakal-inah'],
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
            sourceIds: ['pakal-inah'],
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
      explanation: '擴建宮殿和建造神廟都需要大量人手。現存的建築可以說明工程規模，至於居民對工程有甚麼看法，還需要其他證據。',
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
        text: '十六世紀初，西班牙人來到今天的墨西哥。這裏有很多由不同原住民群體管治的城市。各城跟當時勢力強大的墨西加政權有各自的利益和衝突。\n\n瑪琳欽當時受到奴役，有人把她交給了西班牙人埃爾南・科爾特斯一行。她後來又有了「多娜・瑪麗娜」這個名字。\n\n她小時候叫甚麼名字？現存記錄很難確定她的原名、童年經歷，以及出生和去世的年份。今天流傳的童年故事有多少出自她本人，也很難核實。',
        evidence: [
          {
            excerpt: '瑪琳欽當時受到奴役，有人把她交給了西班牙人埃爾南・科爾特斯一行。',
            note: '德州大學本森拉丁美洲館藏展覽記述瑪琳欽受到奴役，以及被交給西班牙人的經過。',
            sourceIds: ['malintzin-ut'],
          },
          {
            excerpt: '現存記錄很難確定她的原名、童年經歷，以及出生和去世的年份。',
            note: '美國歷史學會介紹了瑪琳欽的原名、早年經歷和去世時間有哪些疑問。',
            sourceIds: ['malintzin-aha'],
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
        text: '杜桑出生在法國殖民地聖多明各，一出生就受到奴役。他後來獲得自由，卻曾租地經營咖啡種植園，讓受奴役的人替他工作。\n\n1791 年，聖多明各北部受奴役的人發動大規模起義，反抗殖民統治和種植園制度。在這場革命中，杜桑的立場也有了變化。\n\n杜桑後來成為革命領袖之一，推動革命的還有許多起義者。法國、西班牙和英國先後捲入戰事。白人殖民者、已經自由的有色人種和起義者之間，也多次改變結盟關係。',
        evidence: [
          {
            excerpt: '杜桑出生在法國殖民地聖多明各，一出生就受到奴役。',
            note: '史密森尼非裔美國人歷史與文化國家博物館的人物介紹記載杜桑出生時受到奴役。',
            sourceIds: ['toussaint-smithsonian'],
          },
          {
            excerpt: '曾租地經營咖啡種植園，讓受奴役的人替他工作。',
            note: '博物館也記載杜桑獲得自由後，曾租地經營咖啡種植園，使用受奴役者的勞力。',
            sourceIds: ['toussaint-smithsonian'],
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
        text: '1801 年，杜桑推動制定憲法和法律。憲法訂明政府怎樣組成、有甚麼權力。美國國會圖書館至今還保存着聖多明各當時公布的法令。\n\n他怎會有權推動立法？在此前多方交戰的日子裏，杜桑建立自己的軍事力量，逐漸控制了聖多明各。掌權後，他既要反對奴隸制度，也要處理種植園的勞動問題。各地居民未必都同意他的做法。',
        evidence: [
          {
            excerpt: '1801 年，杜桑推動制定憲法和法律。',
            note: '美國國會圖書館保存了 1801 年的法律原件，目錄記載法令在杜桑掌權時公布。',
            sourceIds: ['toussaint-laws'],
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
        text: '1802 年，法國軍隊再次進攻聖多明各。杜桑被捕後押往法國，1803 年在獄中去世。其他革命者繼續抗爭，海地在 1804 年宣告獨立。\n\n想了解杜桑怎樣管治聖多明各，可以查閱當年的法令。美國的外交史則着重講述這場革命怎樣影響美國與其他地方的關係。\n\n兩種記錄裏，農民、士兵和受奴役者本人的聲音都有限。要知道他們怎樣看待杜桑的政策，還得找更多親歷者的記錄。',
        evidence: [
          {
            excerpt: '杜桑被捕後押往法國，1803 年在獄中去世。',
            note: '國會圖書館的目錄記載杜桑被押到法國，1803 年在獄中去世。',
            sourceIds: ['toussaint-laws'],
          },
          {
            excerpt: '海地在 1804 年宣告獨立。',
            note: '國會圖書館的研究指南記載海地在 1804 年宣告獨立，當時杜桑已經去世。',
            sourceIds: ['toussaint-laws', 'toussaint-loc-guide'],
          },
        ],
      },
    ],
    question: {
      prompt: '杜桑推動立法、在獄中去世和海地獨立，三件事的先後次序是甚麼？',
      options: ['推動立法，去世，海地獨立', '推動立法，海地獨立，去世', '海地獨立，推動立法，去世'],
      answerIndex: 0,
      explanation: '杜桑在 1801 年推動立法，1803 年在獄中去世。到 1804 年海地宣告獨立時，繼續革命的是其他人。',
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
    summary: '圖帕克・阿馬魯二世和妻子米凱拉如何組織起義，反抗西班牙殖民統治？',
    sections: [
      {
        heading: '處境',
        text: '十八世紀，西班牙統治着南美洲安第斯山區。當地的原住民要向殖民政府繳稅，還得服徭役，也就是被官員強迫去工作。這些負擔讓許多社群難以承受。\n\n何塞・加夫列爾・孔多爾坎基就生活在這裏。他為了紀念十六世紀的印加領袖圖帕克・阿馬魯，改用「圖帕克・阿馬魯二世」這個名字。兩人的名字相似，生活的年代卻相隔約兩百年。',
        evidence: [
          {
            excerpt: '要向殖民政府繳稅，還得服徭役，也就是被官員強迫去工作。',
            note: '秘魯國家圖書館的研究介紹了安第斯地區的徭役，以及殖民官員對居民造成的壓力。',
            sourceIds: ['tupac-bnp-micaela'],
          },
          {
            excerpt: '他為了紀念十六世紀的印加領袖圖帕克・阿馬魯，改用「圖帕克・阿馬魯二世」這個名字。',
            note: '秘魯文化部說明他改名是為了紀念較早的維爾卡班巴印加領袖。',
            sourceIds: ['tupac-minculture'],
          },
        ],
      },
      {
        heading: '行動',
        text: '1780 年 11 月，圖帕克・阿馬魯二世和妻子米凱拉・巴斯蒂達斯聯同其他支持者，起兵反抗西班牙殖民政府。參與者來自不同地方，遇到的困難和想爭取的事未必相同。\n\n起義的消息由誰傳達？人手和物資又由誰調配？從當時的書信可以看到，米凱拉負責傳遞命令，協調人手和物資。要了解起義怎樣組織起來，她的工作是重要線索。',
        evidence: [
          {
            excerpt: '1780 年 11 月，圖帕克・阿馬魯二世和妻子米凱拉・巴斯蒂達斯聯同其他支持者，起兵反抗西班牙殖民政府。',
            note: '秘魯國家圖書館記載起義在 1780 年 11 月爆發，參與者包括米凱拉和其他支持者。',
            sourceIds: ['tupac-bnp-news'],
          },
          {
            excerpt: '從當時的書信可以看到，米凱拉負責傳遞命令，協調人手和物資。',
            note: '秘魯國會的文獻集收錄米凱拉在起義期間的文書。國家圖書館的研究分析她負責的組織工作。',
            sourceIds: ['tupac-congress-letters', 'tupac-bnp-micaela'],
          },
        ],
      },
      {
        heading: '影響與史料限制',
        text: '1781 年，殖民政府逮捕並處決了圖帕克・阿馬魯二世和米凱拉。後來，安第斯地區有人把他們奉為民族英雄。這個稱呼能告訴我們後人怎樣記住他們。\n\n當年參與起義的人又是怎樣想的？審訊記錄留下不少細節，撰寫記錄的卻是鎮壓起義的殖民官員。官員用「叛亂」等罪名指控起義者。\n\n把這些指控跟米凱拉等人的書信放在一起，就能比較官員怎樣描述起義，以及起義者自己怎樣說明行動的理由。',
        evidence: [
          {
            excerpt: '1781 年，殖民政府逮捕並處決了圖帕克・阿馬魯二世和米凱拉。',
            note: '秘魯國家圖書館記載兩人在 1781 年被捕和遭處決的經過。',
            sourceIds: ['tupac-bnp-news'],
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
    summary: '塔布曼逃離奴役後，冒着再次被捕的危險，多次返回美國南方帶人逃走。',
    sections: [
      {
        heading: '處境',
        text: '哈麗雅特・塔布曼原名阿拉明塔・羅斯，出生在美國馬里蘭州，從小就受到奴役。人們通常把她的出生年份定在 1822 年左右，但確切日期仍有爭議。\n\n1849 年，塔布曼逃離了奴役。她仍可能被捕，再次失去自由。她的故事發生在十九世紀的美國境內，要跟橫渡大西洋的販奴航行分開來看。',
        evidence: [
          {
            excerpt: '原名阿拉明塔・羅斯，出生在美國馬里蘭州，從小就受到奴役。',
            note: '美國國家檔案館的人物介紹列出塔布曼的原名、出生地及受奴役的處境。',
            sourceIds: ['tubman-nara-bio'],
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
        text: '晚年，塔布曼希望聯邦政府承認她在戰時的工作，向她發放一筆補助，這筆錢叫「撫恤金」。美國國家檔案館保存的申請文件裏，還有人為她的工作作證。\n\n檔案顯示，政府以退伍軍人遺孀的身分批給她撫恤金。「遺孀」是指丈夫已去世的妻子。這筆撫恤金的依據是丈夫的軍人身分，她自己在戰時的貢獻卻沒有得到同等承認。\n\n塔布曼的出生年份仍是根據不同資料推算出來的。至於她幫了多少人逃離奴役，也要先看統計時把哪些人和哪些行動算在內。',
        evidence: [
          {
            excerpt: '檔案顯示，政府以退伍軍人遺孀的身分批給她撫恤金。',
            note: '美國國家檔案館介紹她的撫恤金申請過程，並列出她獲批的遺孀撫恤金。',
            sourceIds: ['tubman-nara-pension'],
          },
          {
            excerpt: '塔布曼的出生年份仍是根據不同資料推算出來的。',
            note: '美國國家公園管理局比較了不同記錄，說明常見的出生年份仍是估計。',
            sourceIds: ['tubman-nps-birth'],
            caveat: '不同資料對救助人數的統計口徑可能不同，此處不採單一數字。',
          },
        ],
      },
    ],
    question: {
      prompt: '塔布曼的撫恤金檔案留下了哪些記錄？',
      options: ['政府認為她沒有在戰時工作，拒絕批款', '政府只按她本人的職責批款，沒有人作證', '有人為她作證，政府按遺孀身分批款'],
      answerIndex: 2,
      explanation: '檔案裏的證詞說明塔布曼本人做過哪些工作。批准撫恤金的文件卻列出她是退伍軍人的遺孀。兩份記錄回答的是不同問題。',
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
