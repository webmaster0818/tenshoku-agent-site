import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/yamagata-heikin-nenshu/" },
  title: "山形県の平均年収は約423.8万円｜47都道府県中44位・男女別・年齢別・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "山形県の平均年収の目安は約423.8万円で、全国の77.7%、47都道府県中44位です（令和7年 賃金構造基本統計調査から当サイト算出）。東北6県の比較、男女別・年齢別・産業別の年収、最低賃金1,092円、有効求人倍率1.49倍も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "山形県の平均年収は約423.8万円｜47都道府県中44位・男女別・年齢別・産業別",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、山形県の年収を全国・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月5日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const YMG_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421169&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const YMG = { m: 293.5, b: 715.8, s: 272.2, age: 44.8, yrs: 13.6 };
const prefs = [
  { p: "北海道", m: 322.8, b: 792 },
  { p: "青森", m: 282.4, b: 619 },
  { p: "岩手", m: 301.1, b: 651.8 },
  { p: "宮城", m: 342.3, b: 885.6 },
  { p: "秋田", m: 294.8, b: 726.2 },
  { p: "山形", m: 293.5, b: 715.8 },
  { p: "福島", m: 318.4, b: 731.3 },
  { p: "茨城", m: 362.3, b: 986.3 },
  { p: "栃木", m: 350.8, b: 963.9 },
  { p: "群馬", m: 338.6, b: 882 },
  { p: "埼玉", m: 357, b: 851.7 },
  { p: "千葉", m: 371.4, b: 892.5 },
  { p: "東京", m: 448.5, b: 1397.8 },
  { p: "神奈川", m: 402.9, b: 1086.3 },
  { p: "新潟", m: 316.7, b: 826.1 },
  { p: "富山", m: 329.7, b: 877.7 },
  { p: "石川", m: 331.7, b: 877.6 },
  { p: "福井", m: 326.4, b: 888.5 },
  { p: "山梨", m: 348.2, b: 924.2 },
  { p: "長野", m: 334.8, b: 899.3 },
  { p: "岐阜", m: 340.1, b: 879.9 },
  { p: "静岡", m: 345.8, b: 911.9 },
  { p: "愛知", m: 380.4, b: 1138.9 },
  { p: "三重", m: 356.9, b: 883 },
  { p: "滋賀", m: 362.1, b: 991.6 },
  { p: "京都", m: 366.8, b: 935 },
  { p: "大阪", m: 376.5, b: 986.4 },
  { p: "兵庫", m: 369.1, b: 1026 },
  { p: "奈良", m: 350.6, b: 803.2 },
  { p: "和歌山", m: 329.5, b: 814 },
  { p: "鳥取", m: 299.1, b: 706.4 },
  { p: "島根", m: 311.7, b: 724.7 },
  { p: "岡山", m: 332.2, b: 852.9 },
  { p: "広島", m: 351.9, b: 910.5 },
  { p: "山口", m: 338.9, b: 914.9 },
  { p: "徳島", m: 327.9, b: 775.8 },
  { p: "香川", m: 340.2, b: 899.7 },
  { p: "愛媛", m: 316.8, b: 806.9 },
  { p: "高知", m: 306.7, b: 629.8 },
  { p: "福岡", m: 342.7, b: 890.9 },
  { p: "佐賀", m: 305.8, b: 790.9 },
  { p: "長崎", m: 308.1, b: 770.8 },
  { p: "熊本", m: 317.1, b: 802.4 },
  { p: "大分", m: 318.5, b: 751.2 },
  { p: "宮崎", m: 287.6, b: 664.7 },
  { p: "鹿児島", m: 313.1, b: 771.7 },
  { p: "沖縄", m: 294.8, b: 576.8 },
];

// 令和8年10月 有効求人倍率（就業地別・季節調整値）一般職業紹介状況 第6表-1
const jobRatio: Record<string, number> = { 青森: 1.22, 岩手: 1.32, 宮城: 1.18, 秋田: 1.32, 山形: 1.49, 福島: 1.38 };

// 都道府県別第1表（山形）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 328.8, b: 842.1, nm: 410.0, nb: 1187.0, age: 45.4, yrs: 14.4 },
  { k: "女性", m: 247.9, b: 552.9, nm: 304.7, nb: 714.3, age: 44.2, yrs: 12.7 },
];
const sizeRows = [
  { k: "1,000人以上", m: 341.9, b: 917.8 },
  { k: "100〜999人", m: 294.3, b: 772.5 },
  { k: "10〜99人", m: 265.3, b: 546.0 },
];

// 都道府県別第1表（山形）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 229.3, b: 427.0 },
  { k: "25〜29歳", m: 259.6, b: 664.1 },
  { k: "30〜34歳", m: 278.0, b: 700.7 },
  { k: "35〜39歳", m: 291.0, b: 725.1 },
  { k: "40〜44歳", m: 308.2, b: 810.5 },
  { k: "45〜49歳", m: 319.2, b: 896.8 },
  { k: "50〜54歳", m: 335.1, b: 890.5 },
  { k: "55〜59歳", m: 326.8, b: 832.1 },
  { k: "60〜64歳", m: 272.8, b: 497.0 },
];

// 都道府県別第1表（山形）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 421.8, b: 1205.7, age: 44.5, n: 107 },
  { k: "金融業，保険業", m: 362.0, b: 1129.4, age: 44.8, n: 650 },
  { k: "情報通信業", m: 361.0, b: 1135.4, age: 42.1, n: 236 },
  { k: "学術研究，専門・技術サービス業", m: 340.4, b: 855.1, age: 43.4, n: 323 },
  { k: "教育，学習支援業", m: 315.2, b: 972.5, age: 45.2, n: 656 },
  { k: "複合サービス事業", m: 298.5, b: 813.8, age: 44.3, n: 399 },
  { k: "医療，福祉", m: 301.7, b: 722.5, age: 42.9, n: 4174 },
  { k: "建設業", m: 308.9, b: 621.9, age: 47.5, n: 1517 },
  { k: "運輸業，郵便業", m: 309.4, b: 567.9, age: 47.8, n: 1143 },
  { k: "卸売業，小売業", m: 284.0, b: 789.5, age: 43.9, n: 3215 },
  { k: "製造業", m: 284.3, b: 750.8, age: 45.0, n: 6943 },
  { k: "不動産業，物品賃貸業", m: 282.0, b: 693.8, age: 45.8, n: 154 },
  { k: "生活関連サービス業，娯楽業", m: 267.7, b: 371.1, age: 44.0, n: 340 },
  { k: "サービス業（他に分類されないもの）", m: 255.7, b: 361.0, age: 47.9, n: 1427 },
  { k: "宿泊業，飲食サービス業", m: 251.3, b: 264.9, age: 43.9, n: 537 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 都道府県別第1表（山形）製造業の中分類（集計対象の労働者数が約3,000人以上の業種・千円）
const mfgRows = [
  { k: "食料品製造業", m: 255.6, b: 596.2, n: 1064 },
  { k: "生産用機械器具製造業", m: 279.6, b: 852.5, n: 766 },
  { k: "電子部品・デバイス・電子回路製造業", m: 304.8, b: 988.3, n: 607 },
  { k: "繊維工業", m: 199.8, b: 130.5, n: 576 },
  { k: "電気機械器具製造業", m: 273.0, b: 847.0, n: 390 },
  { k: "輸送用機械器具製造業", m: 296.4, b: 705.5, n: 385 },
  { k: "化学工業", m: 339.9, b: 1097.3, n: 360 },
  { k: "業務用機械器具製造業", m: 310.8, b: 918.0, n: 348 },
  { k: "金属製品製造業", m: 265.5, b: 637.8, n: 344 },
  { k: "プラスチック製品製造業", m: 307.0, b: 790.8, n: 337 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 21834;

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const ymgRank = ranked.findIndex((x) => x.p === "山形") + 1;
const YMG_A = annual(YMG.m, YMG.b);
const NATION_A = annual(NATION.m, NATION.b);
const tohoku = ["青森", "岩手", "宮城", "秋田", "山形", "福島"]
  .map((p) => {
    const i = ranked.findIndex((x) => x.p === p);
    return { ...ranked[i], rank: i + 1 };
  })
  .sort((a, z) => a.rank - z.rank);

const faqData = [
  {
    q: "山形県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約423.8万円です（きまって支給する現金給与額29.35万円×12か月＋年間賞与71.58万円）。全国の約545.6万円より約121.8万円低く、47都道府県中44位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。パートタイムの方や従業員9人以下の事業所の方は含まれていません。",
  },
  {
    q: "山形県は東北6県の中で年収が高いほうですか？",
    a: "同じ方法で算出すると、宮城県が約499.3万円（18位）、福島県が約455.2万円（35位）、岩手県が約426.5万円（42位）、秋田県が約426.4万円（43位）、山形県が約423.8万円（44位）、青森県が約400.8万円（47位）です。山形県は東北6県の中で5番目で、岩手県・秋田県とは3万円以内の差です。",
  },
  {
    q: "山形県で年収が高い産業はどこですか？",
    a: "同じ調査の山形県の産業別の値から算出すると、電気・ガス・熱供給・水道業（約626.7万円）、金融業，保険業（約547.3万円）、情報通信業（約546.7万円）、学術研究，専門・技術サービス業（約494.0万円）が上位です。集計対象の労働者が最も多い製造業は約416.2万円で、山形県全体（約423.8万円）をやや下回ります。",
  },
  {
    q: "山形県の最低賃金はいくらですか？",
    a: "令和8年度の山形県の最低賃金は時間額1,092円で、発効日は令和8年10月30日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,032円から60円の引上げで、全国加重平均の1,177円を下回っています。",
  },
  {
    q: "山形県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、山形県の有効求人倍率（就業地別・季節調整値）は1.49倍で、全国の1.19倍を上回り、東北6県で最も高い値です。受理地別（季節調整値）では1.37倍です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1（e-Stat・2026年3月24日公開）", url: PREF_URL },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（秋田・山形）", url: YMG_URL },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: MW_URL },
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）」第6表-1・第6表-2（2026年12月1日公表）", url: JOB_URL },
];

const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "山形県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            山形県の平均年収は約423.8万円｜47都道府県中44位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(YMG_A), l: "山形県の年収の目安（当サイト算出）" },
              { v: `${ymgRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((YMG_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.49倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、山形県の一般労働者のきまって支給する現金給与額は月29.35万円、年間賞与その他特別給与額は71.58万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約423.8万円</strong>で、全国より約121.8万円低く、47都道府県中44位です。東北6県では宮城県・福島県・岩手県・秋田県に次ぐ5番目です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方で、令和8年10月の有効求人倍率（就業地別・季節調整値）は1.49倍で、東北6県で最も高く、全国の1.19倍を上回っています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>山形県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>山形県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(YMG_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(YMG.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(YMG.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(YMG.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{YMG.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{YMG.yrs.toFixed(1)}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の79.2%、賞与は70.9%です（当サイト計算）。年収の差約121.8万円のうち、約29.4万円が賞与の差、残りの約92.4万円が月給の差によるものです。
          平均年齢は全国より0.4歳高く、平均勤続年数は0.9年長い結果です。
        </p>

        <h2>東北6県の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">県</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>年収の目安</th>
                <th className={thc}>47都道府県中の順位</th>
                <th className="p-3 text-right rounded-tr-lg">有効求人倍率</th>
              </tr>
            </thead>
            <tbody>
              {tohoku.map((x) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "山形" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.p}県</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(x.a)}</td>
                  <td className={thc}>{x.rank}位</td>
                  <td className={thc}>{jobRatio[x.p].toFixed(2)}倍</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※有効求人倍率は令和8年10月・就業地別・季節調整値（一般職業紹介状況 第6表-1）。年収の目安と順位は参考表1から当サイトが算出しています。</p>
        <p className="mb-10">
          山形県の年収の目安は、宮城県より約75.5万円、福島県より約31.4万円低く、岩手県（約426.5万円）・秋田県（約426.4万円）とはほぼ同じ水準です（当サイト計算）。
          一方、有効求人倍率は東北6県で最も高く、年収の順位と求人の多さの順位が一致しない点が特徴です。求人が多い地域では、条件の良い求人を比べて選べる余地が比較的大きいと考えられます。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>山形県の年収の目安</th>
                <th className={thc}>全国の年収の目安</th>
                <th className={thc}>平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">平均勤続年数</th>
              </tr>
            </thead>
            <tbody>
              {sexRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                  <td className={thc}>{man(annual(x.nm, x.nb))}</td>
                  <td className={thc}>{x.age}歳</td>
                  <td className={thc}>{x.yrs}年</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          山形県の女性の年収の目安は男性の73.7%です（当サイト計算）。全国との差は男性が約131.9万円、女性が約84.3万円で、男性のほうが全国との差が大きくなっています。
          山形県の集計対象の一般労働者のうち女性は約43.7%で、医療，福祉など女性の多い産業の年収が県全体の平均に近い水準であることも、男女差が全国並みにとどまる一因と考えられます。
        </p>

        <h2>年齢別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {ageRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          山形県（男女計）では、年収の目安は50〜54歳の約491.1万円が最も高く、25〜29歳の約377.9万円から約1.30倍になります。55〜59歳は約475.3万円、60〜64歳では約377.0万円に下がり、25〜29歳とほぼ同じ水準になります。
          全国の年齢別の水準は<Link href="/knowledge/salary-30sai/" className="text-teal underline">30歳の平均年収</Link>・<Link href="/knowledge/salary-40sai/" className="text-teal underline">40歳の平均年収</Link>のページで確認できます。
        </p>

        <h2>企業規模別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模（常用労働者数）</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          山形県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約129.1万円の差があります。差のうち約37.2万円は賞与の差です（当サイト計算）。
          1,000人以上の企業の年収の目安（約502.1万円）でも、全国の企業規模計（約545.6万円）を下回ります。集計対象の一般労働者のうち、10〜99人の企業で働く人は約39.4%です。
        </p>

        <h2>産業別の年収（山形県）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {indRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{x.age}歳</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、山形県の値が公表されている主な産業を掲載しています（集計対象の労働者が約120人の鉱業，採石業，砂利採取業は除いています）。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約1,070人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          山形県の一般労働者（集計対象）のうち、製造業で働く人は{((6943 / TOTAL_N) * 100).toFixed(1)}%、医療，福祉は{((4174 / TOTAL_N) * 100).toFixed(1)}%で、この2産業で約半数を占めます（当サイト計算）。
          製造業の年収の目安は約416.2万円、医療，福祉は約434.3万円で、いずれも県全体（約423.8万円）に近い水準です。医療，福祉のうち医療業は約534.9万円と高くなっています。
          低いのは宿泊業，飲食サービス業（約328.1万円）とサービス業（他に分類されないもの）（約342.9万円）で、賞与が26万〜36万円程度にとどまることが主な要因です。
        </p>

        <h3>製造業の業種別の年収</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>集計対象の労働者数</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {mfgRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{(x.n * 10).toLocaleString("ja-JP")}人</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約3,000人以上の業種を掲載しています。労働者数は調査の推計値（十人単位）を人に換算したものです。</p>
        <p className="mb-10">
          山形県で集計対象の労働者数が最も多い製造業の業種は食料品製造業（約10,640人）で、年収の目安は約366.3万円です。化学工業（約517.6万円）や業務用機械器具製造業（約464.8万円）、電子部品・デバイス・電子回路製造業（約464.6万円）は県全体を40万円以上上回ります。
          掲載基準に満たない業種では、情報通信機械器具製造業（約2,350人）が約540.7万円、非鉄金属製造業（約1,630人）が約542.0万円です。繊維工業（約252.8万円）は賞与が約13.1万円と少なく、同じ製造業でも業種による差が大きくなっています。
        </p>

        <h2>47都道府県の年収の目安と順位</h2>
        <p>参考表1の47都道府県の値から、同じ計算方法で当サイトが算出した順位です。</p>
        <div className="overflow-x-auto mb-4 max-h-[32rem] overflow-y-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0">
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">都道府県</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((x, i) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "山形" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{i + 1}位</td>
                  <td className="p-3">{x.p}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(x.a)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。山形県は43位の秋田県（約426.4万円）と45位の宮崎県（約411.6万円）の間に位置しています。
        </p>

        <h2>山形県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,092円（令和8年度・発効日 令和8年10月30日）", d: "前年度の1,032円から60円（5.8%）の引上げで、全国加重平均の1,177円を下回っています。山形県の一般労働者の平均の所定内実労働時間（月163時間）で働いた場合、月額は約17.8万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.49倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍を上回り、東北6県で最も高い値です。ハローワークの所在地で集計した受理地別（季節調整値）では1.37倍です。令和7年10月の1.40倍から、1年間で0.09ポイント上がっています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>山形県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、山形市・米沢市・鶴岡市・酒田市など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-400man/" className="text-teal underline">年収400万円の手取り</Link>・<Link href="/knowledge/tedori-420man/" className="text-teal underline">年収420万円の手取り</Link>のページで確認できます。全国平均に近い年収の手取りは<Link href="/knowledge/tedori-550man/" className="text-teal underline">年収550万円の手取り</Link>で試算しています。</li>
          <li>他の地域の水準は<Link href="/knowledge/hokkaido-heikin-nenshu/" className="text-teal underline">北海道の平均年収</Link>・<Link href="/knowledge/gunma-heikin-nenshu/" className="text-teal underline">群馬県の平均年収</Link>のページでも同じ方法で算出しています。</li>
        </ul>

        <h2>山形県の平均年収 よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          令和7年 賃金構造基本統計調査から算出した山形県の年収の目安は約423.8万円で、全国の77.7%、47都道府県中44位、東北6県では5番目の水準です。一方で、有効求人倍率は東北6県で最も高く、化学工業や情報通信業、金融業，保険業などでは県全体を大きく上回る水準があります。
          転職で年収を上げたい場合は、業種や企業規模による差を確認したうえで、<Link href="/review/" className="text-teal underline">転職エージェント</Link>に地域の求人の状況を相談する方法もあります。
        </p>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
