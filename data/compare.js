/*
 * 「比一比」：臺灣 × 泰國 同一件事，誰先做到？
 * 年份全部取自 data/timeline.js 裡已查證的事件（用 year + country + cat 對應來源）。
 * note：給讀者看的補充說明；caveat：說法不一或需要注意的地方。
 */
window.COMPARE = [
  {
    id: "vote",
    icon: "🗳️",
    title: "女性可以投票",
    tw: { year: 1946, cat: "vote", note: "戰後第一次村里長、鄉鎮民代表選舉" },
    th: { year: 1932, cat: "vote", note: "立憲後的國會選舉，一開始就男女都能投票" },
    caveat: "臺灣女性第一次投票的時間點說法不一（1946、1947、1950 年都有人主張），這裡採較多來源的 1946 年。"
  },
  {
    id: "leader",
    icon: "👩‍💼",
    title: "第一位女性國家領導人",
    tw: { year: 2016, cat: "leader", note: "蔡英文當選總統" },
    th: { year: 2011, cat: "leader", note: "盈拉當選總理" }
  },
  {
    id: "dv",
    icon: "🏠",
    title: "家庭暴力專法",
    tw: { year: 1998, cat: "law", note: "《家庭暴力防治法》公布" },
    th: { year: 2007, cat: "law", note: "《家庭暴力受害者保護法》制定" }
  },
  {
    id: "pride",
    icon: "🏳️‍🌈",
    title: "第一場同志驕傲活動",
    tw: { year: 2003, cat: "pride", note: "第一屆臺灣同志遊行（臺北）" },
    th: { year: 1999, cat: "pride", note: "曼谷 Bangkok Gay Festival" }
  },
  {
    id: "hair",
    icon: "💇",
    title: "校園髮禁鬆綁",
    tw: { year: 2005, cat: "school", note: "教育部宣布解除髮禁" },
    th: { year: 2023, cat: "school", note: "教育部廢止髮式規定，交由各校與學生訂定" },
    caveat: "泰國 2020 年先部分放寬；2025 年最高行政法院再判決撤銷 1975 年的髮式規定。"
  },
  {
    id: "marriage",
    icon: "💍",
    title: "同性婚姻合法",
    tw: { year: 2019, cat: "marriage", note: "釋字第 748 號施行法施行，亞洲第一" },
    th: { year: 2025, cat: "marriage", note: "《婚姻平權法》生效，東南亞第一" }
  }
];

// 兩國都還沒做到的事：用文字說明，不做比較
window.NOT_YET = [
  {
    title: "不必手術就能變更法定性別",
    text: "臺灣：行政上仍要求手術證明（2008 年內政部函令），只有打贏行政訴訟的當事人能個別免術換證。泰國：至今沒有任何法定性別變更制度，動過手術也不能改證件上的性別。"
  }
];
