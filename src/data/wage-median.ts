// 年齢階級別の所定内給与額の中位数（中央値）・四分位数（千円／月）
// e-Stat 令和7年 賃金構造基本統計調査 一般労働者 産業大分類 第3表「学歴、年齢階級、所定内給与額階級別労働者数及び所定内給与額の分布特性値」
// 産業計・企業規模計（10人以上）・民営事業所・学歴計（statInfId 000040420874。2027-01-02 に xlsx を取得して転記）
// avg は同調査 第2表の所定内給与額の平均。below は第3表の階級別労働者数（十人）から当サイトで集計した「平均に近い階級の上限未満の人の割合」
export const WAGE_MEDIAN_CHECKED = "2027年1月2日";
export const WAGE_MEDIAN_SOURCE = {
  label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 産業大分類 第3表「学歴、年齢階級、所定内給与額階級別労働者数及び所定内給与額の分布特性値」（産業計・2027年1月2日確認）",
  url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420874",
};

export const WAGE_MEDIAN = [
  { age: "25〜29歳", t: 267.9, m: 274.3, f: 259.3, q1: 232.8, q3: 308.1, avg: 279.4 },
  { age: "30〜34歳", t: 291.4, m: 305.3, f: 268.5, q1: 245.3, q3: 348.0, avg: 312.3 },
  { age: "35〜39歳", t: 310.1, m: 334.1, f: 270.6, q1: 254.1, q3: 384.8, avg: 340.6 },
  { age: "40〜44歳", t: 325.5, m: 356.7, f: 275.2, q1: 259.5, q3: 416.6, avg: 364.3 },
  { age: "45〜49歳", t: 334.8, m: 375.2, f: 276.1, q1: 260.9, q3: 439.9, avg: 377.9 },
  { age: "50〜54歳", t: 345.9, m: 395.4, f: 274.6, q1: 261.8, q3: 462.9, avg: 388.8 },
] as const;

export type MedianAge = (typeof WAGE_MEDIAN)[number]["age"];

// 千円 → 「26.8万円」
export const manMonthly = (v: number) => `${(v / 10).toFixed(2)}万円`;
export const medianOf = (age: MedianAge) => WAGE_MEDIAN.find((x) => x.age === age)!;
