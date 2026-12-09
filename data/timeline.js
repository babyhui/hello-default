/*
 * 臺灣 × 泰國・日本・菲律賓 性別平權時間軸
 * 每筆：year（數字）、date（可空）、country（"TW" / "TH" / "JP" / "PH"）、cat（分類）、
 *       zh（中文一句話）、en（英文一句話）、src（來源網址）
 * 只放已查證、有來源的事件。
 */
window.TIMELINE_CATEGORIES = {
  vote: "參政",
  law: "法律",
  marriage: "婚姻",
  body: "身體自主",
  school: "校園",
  leader: "女性領袖",
  pride: "遊行",
  intl: "國際公約"
};

window.TIMELINE = [
  {
    "year": 1932,
    "date": "",
    "country": "TH",
    "cat": "vote",
    "zh": "暹羅結束君主專制、實施立憲，國會選舉從一開始就男女都有投票權。",
    "en": "Siam's 1932 transition to constitutional monarchy brought parliamentary suffrage for both men and women from the outset.",
    "src": "https://www.britannica.com/place/Thailand/Government-and-society",
    "conf": "高"
  },
  {
    "year": 1935,
    "date": "11-22",
    "country": "TW",
    "cat": "vote",
    "zh": "日治時期臺灣首次舉辦地方選舉（市會、街庄協議會議員改選半數），只有年滿 25 歲、每年繳稅 5 圓以上的男性能投票，女性沒有選舉權。",
    "en": "Taiwan's first local elections under Japanese rule were held; only men aged 25+ paying at least 5 yen in annual taxes could vote, and women were excluded.",
    "src": "https://en.wikipedia.org/wiki/1935_Taiwanese_local_elections",
    "conf": "中（維基百科，建議再對照原始史料）"
  },
  {
    "year": 1946,
    "date": "2–3 月",
    "country": "TW",
    "cat": "vote",
    "zh": "戰後臺灣舉行第一屆村里長、鄉鎮市區民代表選舉，年滿 20 歲、完成公民宣誓的公民都能投票，沒有性別或納稅限制。一般認為這是臺灣女性第一次依法投票（說法不一）。",
    "en": "Taiwan held its first post-war village chief and township representative elections, open to sworn citizens aged 20+ regardless of sex or tax status, usually regarded as the first time Taiwanese women voted.",
    "src": "https://zh.wikipedia.org/zh-hant/%E6%9D%91%E9%87%8C%E9%95%B7",
    "conf": "待確認（見爭議第 1 點）"
  },
  {
    "year": 1946,
    "date": "03-15",
    "country": "TW",
    "cat": "vote",
    "zh": "謝娥當選臺北市參議員，是 26 席中唯一的女性。",
    "en": "Hsieh O was elected to the Taipei City Council as the only woman among its 26 members.",
    "src": "https://www.taipeitimes.com/News/feat/archives/2016/03/20/2003641987",
    "conf": "中（是哪一篇報導寫的，請再確認）"
  },
  {
    "year": 1947,
    "date": "01-01 公布；12-25 施行",
    "country": "TW",
    "cat": "law",
    "zh": "《中華民國憲法》施行。第 7 條規定人民「無分男女……在法律上一律平等」，第 134 條訂有婦女當選名額保障。",
    "en": "The ROC Constitution took effect; Article 7 guarantees equality before the law regardless of sex, and Article 134 reserves seats for women.",
    "src": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0000001",
    "conf": "高（條文）；施行日期為通說，請在該頁再核對"
  },
  {
    "year": 1947,
    "date": "11 月",
    "country": "TW",
    "cat": "vote",
    "zh": "臺灣人第一次參與全國性直接選舉（第一屆國民大會代表）。",
    "en": "Taiwanese took part in a nationwide direct election for the first time, electing First National Assembly delegates.",
    "src": "https://www.taipeitimes.com/News/feat/archives/2016/03/20/2003641987",
    "conf": "中"
  },
  {
    "year": 1984,
    "date": "07-09 公布；1985-01-01 施行",
    "country": "TW",
    "cat": "body",
    "zh": "《優生保健法》公布，有條件允許人工流產。但已婚者以「影響心理健康或家庭生活」為由流產時，仍須經配偶同意（第 9 條第 2 項，至今未改）。",
    "en": "Taiwan's Genetic Health Act legalized abortion under conditions, though married women citing mental-health or family-life grounds still need spousal consent.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=L0070001",
    "conf": "高"
  },
  {
    "year": 1985,
    "date": "08-09 加入；09-08 生效",
    "country": "TH",
    "cat": "intl",
    "zh": "泰國「加入」（accession，不是先簽署再批准）CEDAW，並對部分條文提出保留（後來部分撤回）。",
    "en": "Thailand acceded to CEDAW, with reservations, some of which were later withdrawn.",
    "src": "https://digitallibrary.un.org/record/4062171/files/CEDAW_C_THA_8-EN.pdf",
    "conf": "高"
  },
  {
    "year": 1993,
    "date": "10-27",
    "country": "TW",
    "cat": "law",
    "zh": "鄧如雯案：長期遭受家暴的鄧如雯殺死施暴的丈夫。案件引發社會關注，婦女團體開始推動家暴防治立法，最終催生 1998 年的《家庭暴力防治法》。",
    "en": "Deng Ru-wen, a long-term domestic violence victim, killed her abusive husband; the case spurred women's groups to campaign for Taiwan's Domestic Violence Prevention Act (1998).",
    "src": "https://www.thenewslens.com/article/181074",
    "conf": "高"
  },
  {
    "year": 1998,
    "date": "06-24",
    "country": "TW",
    "cat": "law",
    "zh": "《家庭暴力防治法》公布，是亞洲最早的家暴專法之一（第二至四章等規定在公布一年後施行）。",
    "en": "Taiwan promulgated the Domestic Violence Prevention Act, with core protection-order chapters taking effect one year later.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0050071",
    "conf": "高"
  },
  {
    "year": 1999,
    "date": "10-31",
    "country": "TH",
    "cat": "pride",
    "zh": "曼谷首次舉辦同志驕傲活動「Bangkok Gay Festival」。",
    "en": "Bangkok held its first Pride event, the \"Bangkok Gay Festival\".",
    "src": "https://en.wikipedia.org/wiki/Bangkok_Pride",
    "conf": "中"
  },
  {
    "year": 2000,
    "date": "06-14",
    "country": "TH",
    "cat": "intl",
    "zh": "泰國批准《CEDAW 任擇議定書》。",
    "en": "Thailand ratified the Optional Protocol to CEDAW.",
    "src": "https://asiapacific.unwomen.org/en/focus-areas/cedaw-human-rights/thailand",
    "conf": "高"
  },
  {
    "year": 2002,
    "date": "01-16 公布；03-08 施行",
    "country": "TW",
    "cat": "law",
    "zh": "《兩性工作平等法》公布施行。",
    "en": "Taiwan's Gender Equality in Employment Act (originally \"Two Sexes\") was promulgated and took effect.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=N0030014",
    "conf": "高"
  },
  {
    "year": 2003,
    "date": "11-01",
    "country": "TW",
    "cat": "pride",
    "zh": "第一屆臺灣同志遊行在臺北舉行，由台灣同志諮詢熱線協會主辦，從二二八和平公園走到西門紅樓。",
    "en": "Taiwan's first Pride parade was held in Taipei, organized by the Taiwan Tongzhi Hotline Association.",
    "src": "https://www.taipeitimes.com/News/feat/archives/2003/11/02/2003074355",
    "conf": "高"
  },
  {
    "year": 2004,
    "date": "06-23",
    "country": "TW",
    "cat": "law",
    "zh": "《性別平等教育法》公布，並自公布日施行。",
    "en": "Taiwan's Gender Equity Education Act was promulgated and took effect.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=H0080067",
    "conf": "高"
  },
  {
    "year": 2005,
    "date": "02-05 公布；2006-02-05 施行",
    "country": "TW",
    "cat": "law",
    "zh": "《性騷擾防治法》公布，一年後施行。",
    "en": "Taiwan's Sexual Harassment Prevention Act was promulgated and took effect one year later.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0050074",
    "conf": "高"
  },
  {
    "year": 2005,
    "date": "民國 94 年，教育部 Q&A 文件日期 08-21",
    "country": "TW",
    "cat": "school",
    "zh": "教育部長杜正勝宣布解除髮禁，認定髮式屬學生基本人權，學校不得用來檢查或懲處。",
    "en": "Education Minister Tu Cheng-sheng lifted school hair-length rules, deeming hairstyle a basic right not subject to inspection or punishment.",
    "src": "https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/57596",
    "conf": "中（確切宣布日期待確認）"
  },
  {
    "year": 2006,
    "date": "",
    "country": "TH",
    "cat": "pride",
    "zh": "曼谷 Pride 停辦，直到 2022 年才恢復。",
    "en": "Bangkok Pride went into a hiatus until 2022.",
    "src": "https://en.wikipedia.org/wiki/Bangkok_Pride",
    "conf": "中"
  },
  {
    "year": 2007,
    "date": "01-05 立法院議決；02-09 總統批准",
    "country": "TW",
    "cat": "intl",
    "zh": "立法院議決加入 CEDAW，總統批准並頒發加入書，但聯合國秘書長未接受存放，因此臺灣不是正式締約國。",
    "en": "Taiwan's legislature approved accession to CEDAW and the President signed the instrument, though the UN did not accept its deposit.",
    "src": "https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/040ff74f-e470-43cb-beb6-127f74255928",
    "conf": "高"
  },
  {
    "year": 2007,
    "date": "",
    "country": "TH",
    "cat": "law",
    "zh": "泰國制定《家庭暴力受害者保護法》（Protection of Domestic Violence Victims Act B.E. 2550），至今仍是現行家暴法。",
    "en": "Thailand enacted the Domestic Violence Victims Protection Act B.E. 2550, still the operative DV law.",
    "src": "https://www.fortifyrights.org/tha-inv-2025-03-20/",
    "conf": "中（生效日查無原文）"
  },
  {
    "year": 2007,
    "date": "民國 96 年",
    "country": "TW",
    "cat": "school",
    "zh": "教育部修正《學校訂定教師輔導與管教學生辦法注意事項》第 21 點：除為安全或防疫所必要，學校不得限制學生髮式或據以處罰。",
    "en": "The Ministry of Education amended guidelines barring schools from restricting or punishing students' hairstyles except for safety or health reasons.",
    "src": "https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/57596",
    "conf": "中"
  },
  {
    "year": 2008,
    "date": "01-16",
    "country": "TW",
    "cat": "law",
    "zh": "《兩性工作平等法》改名為《性別工作平等法》。",
    "en": "Taiwan renamed the act the Gender Equality in Employment Act.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=N0030014",
    "conf": "高"
  },
  {
    "year": 2008,
    "date": "11-03",
    "country": "TW",
    "cat": "law",
    "zh": "內政部以內授中戶字第0970066240號令，規定變更性別登記須附手術證明（至今仍是行政實務依據）。",
    "en": "The Interior Ministry issued an order requiring surgery for legal gender change, still applied administratively.",
    "src": "https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/71815",
    "conf": "高"
  },
  {
    "year": 2009,
    "date": "02-21",
    "country": "TH",
    "cat": "pride",
    "zh": "清邁 Pride 遊行遭反對群眾包圍阻擋，被迫取消。",
    "en": "Chiang Mai's Pride parade was blocked by hostile crowds and cancelled.",
    "src": "https://en.wikipedia.org/wiki/Sao_Saw_Et",
    "conf": "高"
  },
  {
    "year": 2011,
    "date": "06-08 公布；2012-01-01 施行",
    "country": "TW",
    "cat": "intl",
    "zh": "《消除對婦女一切形式歧視公約施行法》公布（同年 5-20 三讀），讓 CEDAW 具有國內法效力。",
    "en": "Taiwan promulgated the CEDAW Implementation Act, giving the Convention domestic legal effect.",
    "src": "https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/040ff74f-e470-43cb-beb6-127f74255928",
    "conf": "高"
  },
  {
    "year": 2011,
    "date": "08-05",
    "country": "TH",
    "cat": "leader",
    "zh": "國會以 296 票選出盈拉（Yingluck Shinawatra），她是泰國第一位女性總理。",
    "en": "Parliament elected Yingluck Shinawatra as Thailand's first female prime minister.",
    "src": "https://www.aljazeera.com/news/2011/8/5/yingluck-confirmed-as-first-female-thai-pm",
    "conf": "高"
  },
  {
    "year": 2015,
    "date": "03-13 公報刊登；09-09 生效",
    "country": "TH",
    "cat": "law",
    "zh": "泰國《性別平等法》（Gender Equality Act B.E. 2558）生效，禁止基於性別（含性別表現）的不公平歧視。",
    "en": "Thailand's Gender Equality Act B.E. 2558 entered into force, prohibiting unfair gender-based discrimination.",
    "src": "https://unaids-ap.org/2015/09/09/gender-equality-act-comes-into-effect-in-thailand/",
    "conf": "高"
  },
  {
    "year": 2016,
    "date": "01-16 當選；05-20 就職",
    "country": "TW",
    "cat": "leader",
    "zh": "蔡英文當選中華民國總統，是臺灣第一位女性總統。",
    "en": "Tsai Ing-wen was elected Taiwan's first female president and inaugurated on May 20.",
    "src": "https://www.npr.org/sections/thetwo-way/2016/05/20/478813167/taiwan-inaugurates-first-female-president",
    "conf": "高"
  },
  {
    "year": 2016,
    "date": "08-18",
    "country": "TW",
    "cat": "school",
    "zh": "教育部發布《高級中等學校訂定學生服裝儀容規定之原則》，規定學校不得限制髮式，違規者「不得加以處罰」。",
    "en": "The MOE issued senior-high dress-code principles banning hairstyle restrictions and punishment for dress-code violations.",
    "src": "https://edu.law.moe.gov.tw/LawContent.aspx?id=GL002011",
    "conf": "高"
  },
  {
    "year": 2017,
    "date": "05-24",
    "country": "TW",
    "cat": "marriage",
    "zh": "司法院公布釋字第 748 號解釋：民法不允許同性結婚違憲，要求兩年內修法。",
    "en": "Constitutional Interpretation No. 748 ruled the Civil Code's exclusion of same-sex marriage unconstitutional.",
    "src": "https://www.cna.com.tw/news/asoc/201705240371.aspx",
    "conf": "高"
  },
  {
    "year": 2019,
    "date": "02-21",
    "country": "TH",
    "cat": "pride",
    "zh": "清邁 Pride 睽違十年再次舉行，沿用 2009 年原訂路線，並舉辦燭光悼念。",
    "en": "Chiang Mai held its first Pride march in a decade, retracing the 2009 route.",
    "src": "https://globalvoices.org/2019/03/01/chiang-mai-thailand-celebrates-its-first-lgbt-pride-in-a-decade/",
    "conf": "高"
  },
  {
    "year": 2019,
    "date": "05-22 公布；05-24 施行",
    "country": "TW",
    "cat": "marriage",
    "zh": "《司法院釋字第七四八號解釋施行法》施行，臺灣成為亞洲第一個同性婚姻合法的國家。",
    "en": "Taiwan's Act for Implementation of J.Y. Interpretation No. 748 took effect, making Taiwan the first in Asia to legalize same-sex marriage.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=B0000008",
    "conf": "高"
  },
  {
    "year": 2020,
    "date": "",
    "country": "TH",
    "cat": "school",
    "zh": "學生團體 Bad Student 興起，反對髮禁與羞辱性剪髮。同年有 23 名學生向行政法院提告，要求撤銷 1975 年的髮式規定。",
    "en": "The Bad Student movement emerged against school hair rules; 23 students petitioned the Administrative Court.",
    "src": "https://www.nationthailand.com/thailand/general/40024563",
    "conf": "高"
  },
  {
    "year": 2020,
    "date": "",
    "country": "TH",
    "cat": "school",
    "zh": "泰國教育部發布 B.E. 2563 髮式規定，部分放寬（男生可留較長頭髮），但仍禁止燙髮、染髮。",
    "en": "Thailand's Education Ministry partially relaxed hair rules (B.E. 2563), still banning perms and dyes.",
    "src": "https://www.nationthailand.com/thailand/general/40024563",
    "conf": "中（確切發布日未查到）"
  },
  {
    "year": 2020,
    "date": "08-03",
    "country": "TW",
    "cat": "school",
    "zh": "教育部修正高中服儀原則，並發布國中、國小服儀原則，國中小同樣規定不得限制髮式、不得處罰。",
    "en": "The MOE revised senior-high and issued junior-high/elementary dress-code principles, all barring punishment and hairstyle restrictions.",
    "src": "https://edu.law.moe.gov.tw/LawContent.aspx?id=GL002011",
    "conf": "高"
  },
  {
    "year": 2021,
    "date": "02-07",
    "country": "TH",
    "cat": "body",
    "zh": "刑法修正生效，懷孕 12 週內可依請求合法墮胎（起因是 2020 年憲法法院判決舊法違憲）。",
    "en": "Thailand's Penal Code amendment took effect, legalizing abortion on request up to 12 weeks.",
    "src": "https://www.aljazeera.com/news/2021/2/9/thailand-legalises-early-abortions-pro-choice-groups-want-more",
    "conf": "高"
  },
  {
    "year": 2021,
    "date": "",
    "country": "TW",
    "cat": "law",
    "zh": "跨性別者小 E 在行政訴訟勝訴，戶政機關沒有上訴，她成為第一位未動手術就變更性別登記的案例。",
    "en": "A transgender woman (\"Xiao E\") won Taiwan's first court case to change legal gender without surgery.",
    "src": "https://news.pts.org.tw/article/697680",
    "conf": "中（判決日期待確認）"
  },
  {
    "year": 2021,
    "date": "12-01 公布；2022-06-01 施行",
    "country": "TW",
    "cat": "law",
    "zh": "《跟蹤騷擾防制法》公布，公布後六個月施行。",
    "en": "Taiwan promulgated the Stalking and Harassment Prevention Act, effective six months later.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0080211",
    "conf": "高（施行日依條文推算）"
  },
  {
    "year": 2022,
    "date": "06-05",
    "country": "TH",
    "cat": "pride",
    "zh": "由 Bangkok Naruemit Pride 主辦的曼谷 Pride 遊行，停辦約 16 年後恢復。",
    "en": "Bangkok Pride returned after about 16 years, organized by Bangkok Naruemit Pride.",
    "src": "https://globalvoices.org/2022/06/20/meet-the-team-behind-the-bangkok-pride-parade/",
    "conf": "高"
  },
  {
    "year": 2022,
    "date": "09-26 公報；10-26 生效",
    "country": "TH",
    "cat": "body",
    "zh": "衛生部公告生效，懷孕 12 至 20 週經諮詢後也可合法墮胎。",
    "en": "A Public Health Ministry notice extended legal abortion to 20 weeks after counseling.",
    "src": "https://www.nationthailand.com/news/30402351",
    "conf": "高"
  },
  {
    "year": 2023,
    "date": "01-16",
    "country": "TH",
    "cat": "school",
    "zh": "泰國教育部長簽令廢止 2020 年髮式規定，改由各校與學生共同訂定。",
    "en": "Thailand's Education Minister revoked the 2020 hair regulation, leaving rules to each school.",
    "src": "https://www.bangkokpost.com/thailand/general/2312050/education-ministry-leaves-hairstyles-to-schools-to-decide",
    "conf": "高"
  },
  {
    "year": 2023,
    "date": "01-19／01-20",
    "country": "TW",
    "cat": "marriage",
    "zh": "內政部函釋開放跨國同婚：伴侶母國即使不承認同婚，也能在臺登記（中國大陸人士除外）。",
    "en": "Taiwan allowed transnational same-sex marriages even when the foreign partner's country bans them, except for PRC nationals.",
    "src": "https://news.pts.org.tw/article/622717",
    "conf": "中（函釋日說法差一天）"
  },
  {
    "year": 2023,
    "date": "02-08",
    "country": "TW",
    "cat": "law",
    "zh": "刑法增訂第二十八章之一「妨害性隱私及不實性影像罪」（第 319-1 至 319-6 條），自公布日施行。",
    "en": "Taiwan added a Criminal Code chapter on offences against sexual privacy and fake sexual images (deepfakes).",
    "src": "https://laws.gov.taipei/Law/LawSearch/LawArticleAmend/FL001424?date=20230208",
    "conf": "高"
  },
  {
    "year": 2023,
    "date": "05-16 三讀；06-09 公布",
    "country": "TW",
    "cat": "marriage",
    "zh": "立法院修正 748 施行法第 20 條，同性配偶可以共同收養沒有血緣關係的子女。",
    "en": "Taiwan amended the 748 Act to let same-sex spouses jointly adopt children unrelated to either partner.",
    "src": "https://www.npr.org/2023/05/16/1176433353/taiwan-same-sex-adoption-rights",
    "conf": "高"
  },
  {
    "year": 2023,
    "date": "08-16 公布；部分條文 2024-03-08 施行",
    "country": "TW",
    "cat": "law",
    "zh": "性平三法大修（#MeToo 運動後）：《性別工作平等法》改名《性別平等工作法》，《性別平等教育法》《性騷擾防治法》全文修正。",
    "en": "Following Taiwan's #MeToo wave, all three gender-equality laws were overhauled and the employment act was renamed.",
    "src": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=N0030014",
    "conf": "高"
  },
  {
    "year": 2024,
    "date": "08-16",
    "country": "TH",
    "cat": "leader",
    "zh": "國會以 319 票選出佩通坦（Paetongtarn Shinawatra），她是泰國第二位女性總理，也是史上最年輕的總理。",
    "en": "Parliament elected Paetongtarn Shinawatra, Thailand's second female and youngest-ever prime minister.",
    "src": "https://www.pbs.org/newshour/world/paetongtarn-shinawatra-becomes-thailands-youngest-prime-minister-extends-divisive-dynasty",
    "conf": "高"
  },
  {
    "year": 2024,
    "date": "09-24 公報",
    "country": "TH",
    "cat": "marriage",
    "zh": "泰王簽署《婚姻平權法》（修正民商法典），刊登於政府公報，120 天後生效。",
    "en": "The King endorsed the Marriage Equality Act, published in the Royal Gazette to take effect after 120 days.",
    "src": "https://www.aljazeera.com/news/2024/9/25/thailand-to-allow-same-sex-couples-to-marry-in-january",
    "conf": "高"
  },
  {
    "year": 2025,
    "date": "01-23",
    "country": "TH",
    "cat": "marriage",
    "zh": "泰國《婚姻平權法》生效，泰國成為東南亞第一個、亞洲第三個同婚合法的國家。",
    "en": "Thailand's Marriage Equality Act took effect, making it the first in Southeast Asia and third in Asia.",
    "src": "https://www.aljazeera.com/news/2025/1/23/jubilation-as-thailands-marriage-equality-law-comes-into-effect",
    "conf": "高（見爭議第 5 點）"
  },
  {
    "year": 2025,
    "date": "03-05",
    "country": "TH",
    "cat": "school",
    "zh": "最高行政法院以違憲為由，撤銷 1975 年教育部學生髮式規定，此為終審判決。",
    "en": "The Supreme Administrative Court annulled the 1975 student hairstyle regulation as unconstitutional.",
    "src": "https://bangkokpost.com/thailand/general/2973636/court-annuls-50-year-old-regulation-on-student-hairstyles",
    "conf": "高"
  },
  {
    "year": 1945,
    "date": "12 月",
    "country": "JP",
    "cat": "vote",
    "zh": "修改選舉法，滿 20 歲的女性取得投票權、滿 25 歲可以參選。",
    "en": "Japan revised its election law in December 1945, letting women over 20 vote and women over 25 run for office.",
    "src": "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1946,
    "date": "04-10",
    "country": "JP",
    "cat": "vote",
    "zh": "戰後第一次眾議院大選，日本女性第一次投票，39 位女性當選，這個人數直到 2005 年才被超過。",
    "en": "In Japan's first post-war general election, women voted for the first time and 39 women were elected, a number not exceeded until 2005.",
    "src": "https://en.wikipedia.org/wiki/1946_Japanese_general_election",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1947,
    "date": "05-03",
    "country": "JP",
    "cat": "law",
    "zh": "《日本國憲法》施行。第 14 條規定不得因性別等受到歧視；第 24 條規定婚姻只需「兩性」雙方合意，夫妻權利平等。",
    "en": "The Constitution of Japan took effect. Article 14 bans discrimination because of sex; Article 24 bases marriage only on the mutual consent of both sexes.",
    "src": "https://en.wikisource.org/wiki/Constitution_of_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1985,
    "date": "05 月通過；1986-04 施行",
    "country": "JP",
    "cat": "law",
    "zh": "《男女雇用機會均等法》通過，規範職場上男女的平等機會。1997 年修法時，才進一步針對招募、錄用、升遷的歧視。",
    "en": "Japan passed the Equal Employment Opportunity Law (in force April 1986); 1997 revisions targeted discrimination in recruitment, hiring and promotion.",
    "src": "https://en.wikipedia.org/wiki/Equal_Employment_Opportunity_Law_(Japan)",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1985,
    "date": "06-25",
    "country": "JP",
    "cat": "intl",
    "zh": "日本批准 CEDAW。",
    "en": "Japan ratified CEDAW.",
    "src": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-8&chapter=4&clang=_en",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1994,
    "date": "08-28",
    "country": "JP",
    "cat": "pride",
    "zh": "東京舉辦「第 1 屆女同志・男同志遊行」，是日本第一場同志驕傲遊行。",
    "en": "Tokyo held the 1st Lesbian & Gay Parade, Japan's first pride parade.",
    "src": "https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E3%83%AC%E3%82%A4%E3%83%B3%E3%83%9C%E3%83%BC%E3%83%97%E3%83%A9%E3%82%A4%E3%83%89",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2001,
    "date": "",
    "country": "JP",
    "cat": "law",
    "zh": "《配偶者暴力防止及被害人保護法》通過，把家庭暴力定位為違反憲法兩性平等原則的行為。",
    "en": "Japan passed the Act on the Prevention of Spousal Violence and the Protection of Victims, calling domestic violence a violation of constitutional sex equality.",
    "src": "https://en.wikipedia.org/wiki/Domestic_violence_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2003,
    "date": "2003 通過；2004 施行",
    "country": "JP",
    "cat": "body",
    "zh": "通過允許跨性別者變更法定性別的法律，但必須動過性別重置手術並絕育。",
    "en": "Japan passed a law allowing legal gender change, but only after sex reassignment surgery and sterilization.",
    "src": "https://en.wikipedia.org/wiki/LGBT_rights_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2015,
    "date": "04-01 宣布",
    "country": "JP",
    "cat": "marriage",
    "zh": "東京澀谷區宣布發給同性伴侶證明，是日本第一個這樣做的地方。之後許多縣市跟進，但伴侶證明只提供部分權益，法律地位不等同婚姻。",
    "en": "Shibuya became the first Japanese jurisdiction to offer same-sex partnership certificates; they give some benefits but not equal legal recognition.",
    "src": "https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2021,
    "date": "03-17",
    "country": "JP",
    "cat": "marriage",
    "zh": "札幌地方法院判決：民法不讓同性伴侶結婚違憲。",
    "en": "The Sapporo District Court ruled that the Civil Code provisions barring same-sex marriage were unconstitutional.",
    "src": "https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2023,
    "date": "",
    "country": "JP",
    "cat": "law",
    "zh": "刑法修正：強制性交罪改成只要「未經同意」就成立，性同意年齡也從 13 歲提高到 16 歲。",
    "en": "Japan's 2023 penal code reform broadened rape to any non-consensual intercourse and raised the age of consent from 13 to 16.",
    "src": "https://en.wikipedia.org/wiki/Rape_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2023,
    "date": "10-25",
    "country": "JP",
    "cat": "body",
    "zh": "最高法院一致判決：變更法定性別必須先絕育的規定違憲。",
    "en": "Japan's Supreme Court unanimously ruled that requiring sterilization for legal gender change is unconstitutional.",
    "src": "https://www.pbs.org/newshour/world/japans-supreme-court-says-required-sterilization-surgery-to-officially-change-gender-is-unconstitutional",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2024,
    "date": "03 月",
    "country": "JP",
    "cat": "marriage",
    "zh": "札幌高等法院判決不承認同婚違憲，是第一個這樣判的高等法院。",
    "en": "The Sapporo High Court ruled the same-sex marriage ban unconstitutional, the first appellate court to do so.",
    "src": "https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Japan",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2025,
    "date": "10-21",
    "country": "JP",
    "cat": "leader",
    "zh": "高市早苗就任首相，是日本第一位女性首相。",
    "en": "Sanae Takaichi took office as Japan's first female prime minister.",
    "src": "https://www.washingtonblade.com/2026/03/27/japanese-supreme-court-to-consider-marriage-equality/",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2025,
    "date": "11 月",
    "country": "JP",
    "cat": "marriage",
    "zh": "東京高等法院判決不承認同婚「合憲」，和其他幾個判違憲的法院結論不同。",
    "en": "The Tokyo High Court upheld the ban on same-sex marriage, unlike several other courts that found it unconstitutional.",
    "src": "https://www.washingtonblade.com/2026/03/27/japanese-supreme-court-to-consider-marriage-equality/",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2026,
    "date": "03-25",
    "country": "JP",
    "cat": "marriage",
    "zh": "最高法院宣布 6 件同婚訴訟由 15 位大法官一起審理。日本公共電視 NHK 報導預計 2027 年初判決。",
    "en": "Japan's Supreme Court said all 15 justices will consider six marriage equality lawsuits; NHK expects a ruling in early 2027.",
    "src": "https://www.washingtonblade.com/2026/03/27/japanese-supreme-court-to-consider-marriage-equality/",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1937,
    "date": "04-30",
    "country": "PH",
    "cat": "vote",
    "zh": "女性投票權公投通過，菲律賓女性取得投票權。門檻是至少 30 萬名女性投贊成票，結果有 447,725 票贊成。",
    "en": "A women's suffrage plebiscite passed with 447,725 yes votes, above the 300,000 needed.",
    "src": "https://en.wikipedia.org/wiki/1937_Philippine_women%27s_suffrage_plebiscite",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1941,
    "date": "",
    "country": "PH",
    "cat": "vote",
    "zh": "Elisa Ochoa 當選眾議員，是菲律賓第一位女性國會議員。",
    "en": "Elisa Ochoa became the first woman elected to the Philippine Congress.",
    "src": "https://en.wikipedia.org/wiki/Elisa_Ochoa",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1981,
    "date": "08-05",
    "country": "PH",
    "cat": "intl",
    "zh": "菲律賓批准 CEDAW。",
    "en": "The Philippines ratified CEDAW.",
    "src": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-8&chapter=4&clang=_en",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1986,
    "date": "02-25",
    "country": "PH",
    "cat": "leader",
    "zh": "柯拉蓉・艾奎諾在人民力量革命後就任總統，一般認為是亞洲第一位女性總統。",
    "en": "Corazon Aquino was sworn in as president after the People Power Revolution; she is regarded as Asia's first female president.",
    "src": "https://en.wikipedia.org/wiki/Corazon_Aquino",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1995,
    "date": "02-14",
    "country": "PH",
    "cat": "law",
    "zh": "《反性騷擾法》（RA 7877）：職場、學校與訓練環境中的性騷擾一律違法。",
    "en": "The Anti-Sexual Harassment Act (RA 7877) made sexual harassment unlawful in employment, education and training.",
    "src": "https://lawphil.net/statutes/repacts/ra1995/ra_7877_1995.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1996,
    "date": "",
    "country": "PH",
    "cat": "pride",
    "zh": "第一屆 Metro Manila Pride 遊行，常被視為菲律賓第一場同志遊行，主辦單位稱它是「東南亞第一場同志驕傲遊行」。不過 1993 年的女同志遊行、1994 年的 Stonewall Manila 遊行，也有人認為才是第一場。",
    "en": "The first Metro Manila Pride (1996) is often regarded as the Philippines' first pride march; the 1993 Lesbian March and 1994 Stonewall Manila parade are also contenders.",
    "src": "https://en.wikipedia.org/wiki/Metro_Manila_Pride",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 1997,
    "date": "09-30",
    "country": "PH",
    "cat": "law",
    "zh": "《反強暴法》（RA 8353）：強暴從「妨害貞操罪」改列為「侵害人身罪」，條文也明確寫到丈夫是加害人的情況。",
    "en": "The Anti-Rape Law (RA 8353) reclassified rape as a crime against persons and addressed cases where the husband is the offender.",
    "src": "https://lawphil.net/statutes/repacts/ra1997/ra_8353_1997.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2004,
    "date": "03-08",
    "country": "PH",
    "cat": "law",
    "zh": "《反暴力侵害婦女及兒童法》（RA 9262）：親密關係中的身體、性、心理、經濟暴力都列入規範。",
    "en": "The Anti-Violence Against Women and Their Children Act (RA 9262) covers physical, sexual, psychological and economic abuse.",
    "src": "https://lawphil.net/statutes/repacts/ra2004/ra_9262_2004.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2009,
    "date": "08-14",
    "country": "PH",
    "cat": "law",
    "zh": "《婦女大憲章》（Magna Carta of Women，RA 9710）：依照 CEDAW 的精神，要求國家消除各種對女性的歧視。",
    "en": "The Magna Carta of Women (RA 9710) commits the state to eliminating discrimination against women in keeping with CEDAW.",
    "src": "https://lawphil.net/statutes/repacts/ra2009/ra_9710_2009.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2012,
    "date": "12-21",
    "country": "PH",
    "cat": "body",
    "zh": "《負責任的親職與生育健康法》（RA 10354）：把荷爾蒙避孕藥、子宮內避孕器等列入國家藥品目錄。",
    "en": "The Responsible Parenthood and Reproductive Health Act (RA 10354) added hormonal contraceptives and IUDs to the national drug formulary.",
    "src": "https://lawphil.net/statutes/repacts/ra2012/ra_10354_2012.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2019,
    "date": "04-17",
    "country": "PH",
    "cat": "law",
    "zh": "《安全空間法》（RA 11313）：街頭、公共場所、網路、職場、學校中的性別騷擾都列入處罰，包括針對性傾向、性別認同的嘲弄。",
    "en": "The Safe Spaces Act (RA 11313) penalizes gender-based sexual harassment in streets, public spaces, online, workplaces and schools, including ridicule based on SOGIE.",
    "src": "https://lawphil.net/statutes/repacts/ra2019/ra_11313_2019.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2022,
    "date": "03-04",
    "country": "PH",
    "cat": "law",
    "zh": "RA 11648：法定強制性交的年齡門檻提高到 16 歲。",
    "en": "RA 11648 raised the age threshold for statutory rape to 16.",
    "src": "https://lawphil.net/statutes/repacts/ra2022/ra_11648_2022.html",
    "conf": "已核對來源（2026-12-09）"
  },
  {
    "year": 2024,
    "date": "05-22",
    "country": "PH",
    "cat": "marriage",
    "zh": "眾議院通過離婚法案，但還沒通過參議院，所以還不是法律。",
    "en": "The House passed the Absolute Divorce Bill, but it has not passed the Senate and is not yet law.",
    "src": "https://www.rappler.com/newsbreak/fact-check/divorce-remains-illegal-philippines/",
    "conf": "已核對來源（2026-12-09）"
  }
];
