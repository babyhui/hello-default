/*
 * 「比一比」：同一件事，臺灣和泰國／日本／菲律賓，誰先做到？
 * 年份全部取自 data/timeline.js 裡已查證的事件（用 year + country + cat 對應來源）。
 * 每個主題有 tw / th / jp / ph 四邊：
 *   { year, cat, note }          已做到
 *   { year: null, status: "notyet", note }  還沒做到
 *   { year: null, status: "na", note }      沒有可以直接比較的全國性制度
 * note：給讀者看的補充說明；caveat：說法不一或需要注意的地方（可以依國家分開寫）。
 */
window.COMPARE = [
  {
    id: "vote",
    icon: "🗳️",
    title: "女性可以投票",
    tw: { year: 1946, cat: "vote", note: "戰後第一次村里長、鄉鎮民代表選舉" },
    th: { year: 1932, cat: "vote", note: "立憲後的國會選舉，一開始就男女都能投票" },
    jp: { year: 1946, cat: "vote", note: "1945 年底修法，1946 年眾議院大選第一次投票" },
    ph: { year: 1937, cat: "vote", note: "女性投票權公投通過" },
    caveat: {
      tw: "臺灣女性第一次投票的時間點說法不一（1946、1947、1950 年都有人主張），這裡採較多來源的 1946 年。"
    }
  },
  {
    id: "leader",
    icon: "👩‍💼",
    title: "第一位女性國家領導人",
    tw: { year: 2016, cat: "leader", note: "蔡英文當選總統" },
    th: { year: 2011, cat: "leader", note: "盈拉當選總理" },
    jp: { year: 2025, cat: "leader", note: "高市早苗就任首相" },
    ph: { year: 1986, cat: "leader", note: "柯拉蓉・艾奎諾就任總統，亞洲第一位女性總統" }
  },
  {
    id: "dv",
    icon: "🏠",
    title: "家庭暴力專法",
    tw: { year: 1998, cat: "law", note: "《家庭暴力防治法》公布" },
    th: { year: 2007, cat: "law", note: "《家庭暴力受害者保護法》制定" },
    jp: { year: 2001, cat: "law", note: "《配偶者暴力防止法》通過" },
    ph: { year: 2004, cat: "law", note: "《反暴力侵害婦女及兒童法》（RA 9262）" }
  },
  {
    id: "pride",
    icon: "🏳️‍🌈",
    title: "第一場同志驕傲活動",
    tw: { year: 2003, cat: "pride", note: "第一屆臺灣同志遊行（臺北）" },
    th: { year: 1999, cat: "pride", note: "曼谷 Bangkok Gay Festival" },
    jp: { year: 1994, cat: "pride", note: "東京 Tokyo Lesbian & Gay Parade" },
    ph: { year: 1996, cat: "pride", note: "第一屆 Metro Manila Pride 遊行" },
    caveat: {
      ph: "菲律賓「第一場」有爭議：1993 年的女同志遊行、1994 年的 Stonewall Manila 遊行也有人認為才是第一場。這裡採較常見的說法 1996 年。"
    }
  },
  {
    id: "hair",
    icon: "💇",
    title: "校園髮禁鬆綁",
    tw: { year: 2005, cat: "school", note: "教育部宣布解除髮禁" },
    th: { year: 2023, cat: "school", note: "教育部廢止髮式規定，交由各校與學生訂定" },
    jp: { year: null, status: "na", note: "沒有找到全國統一髮式規定的資料，先不比較。" },
    ph: { year: null, status: "na", note: "沒有找到全國統一髮式規定的資料，先不比較。" },
    caveat: {
      th: "泰國 2020 年先部分放寬；2025 年最高行政法院再判決撤銷 1975 年的髮式規定。"
    }
  },
  {
    id: "marriage",
    icon: "💍",
    title: "同性婚姻合法",
    tw: { year: 2019, cat: "marriage", note: "釋字第 748 號施行法施行，亞洲第一" },
    th: { year: 2025, cat: "marriage", note: "《婚姻平權法》生效，東南亞第一" },
    jp: { year: null, status: "notyet", note: "還沒合法。多個法院判違憲，但 2025 年東京高院判合憲；最高法院 15 位大法官一起審理，NHK 報導預計 2027 年初判決。" },
    ph: { year: null, status: "notyet", note: "還沒合法。《家庭法》規定婚姻是「一男一女」。菲律賓也常被稱為除了梵蒂岡以外，唯一沒有離婚制度的國家（依穆斯林法結婚的伴侶除外）。" }
  }
];

// 還沒做到的事：用文字說明，不做比較。
// 有寫到的國家＝還沒做到；臺灣和選到的國家都有寫，才會顯示。
window.NOT_YET = [
  {
    title: "不必手術就能變更法定性別",
    tw: "行政上仍要求手術證明（2008 年內政部函令），只有打贏行政訴訟的當事人能個別免術換證。",
    th: "至今沒有任何法定性別變更制度，動過手術也不能改證件上的性別。",
    jp: "2023 年最高法院判「絕育」要件違憲，但「身體外觀要接近另一性別」的要件發回高等法院重審；法律也仍要求未婚、沒有 18 歲以下子女。",
    ph: "不能變更法定性別（2007 年最高法院 Silverio 案確認）；只有雙性人曾在個案中獲准更改（Cagandahan 案）。"
  }
];
