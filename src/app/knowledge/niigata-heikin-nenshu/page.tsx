import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/niigata-heikin-nenshu/" },
  title: "新潟県の平均年収は約462.7万円｜47都道府県中31位・男女別・年齢別・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "新潟県の平均年収の目安は約462.7万円で、全国の84.8%、47都道府県中31位です（令和7年 賃金構造基本統計調査から当サイト算出）。隣接5県との比較、男女別・年齢別・産業別の年収、最低賃金1,108円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "新潟県の平均年収は約462.7万円｜47都道府県中31位・男女別・年齢別・産業別",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、新潟県の年収を全国・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月7日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const NGT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421174&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(Math.round(Math.round(k * 10) / 10) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const NGT = { m: 316.7, b: 826.1, s: 291.8, age: 45.3, yrs: 14.2 };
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
const jobRatio: Record<string, number> = { 山形: 1.49, 福島: 1.38, 群馬: 1.46, 新潟: 1.44, 富山: 1.68, 長野: 1.44 };

// 都道府県別第1表（新潟）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 349.8, b: 978.0, nm: 410.0, nb: 1187.0, age: 45.7, yrs: 15.3 },
  { k: "女性", m: 264.0, b: 583.4, nm: 304.7, nb: 714.3, age: 44.6, yrs: 12.4 },
];
const sizeRows = [
  { k: "1,000人以上", m: 371.8, b: 1036.6 },
  { k: "100〜999人", m: 312.5, b: 885.8 },
  { k: "10〜99人", m: 290.8, b: 649.6 },
];

// 都道府県別第1表（新潟）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 243.4, b: 445.1 },
  { k: "25〜29歳", m: 275.3, b: 668.0 },
  { k: "30〜34歳", m: 297.8, b: 739.7 },
  { k: "35〜39歳", m: 315.3, b: 849.2 },
  { k: "40〜44歳", m: 320.5, b: 878.5 },
  { k: "45〜49歳", m: 341.4, b: 982.9 },
  { k: "50〜54歳", m: 354.2, b: 1071.2 },
  { k: "55〜59歳", m: 343.1, b: 931.6 },
  { k: "60〜64歳", m: 304.9, b: 700.2 },
];

// 都道府県別第1表（新潟）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 498.8, b: 948.5, age: 40.3, n: 364 },
  { k: "学術研究，専門・技術サービス業", m: 361.0, b: 1309.0, age: 43.3, n: 1063 },
  { k: "金融業，保険業", m: 367.1, b: 1041.8, age: 44.5, n: 1059 },
  { k: "情報通信業", m: 355.2, b: 1117.7, age: 42.2, n: 982 },
  { k: "不動産業，物品賃貸業", m: 324.8, b: 1161.6, age: 45.0, n: 453 },
  { k: "建設業", m: 338.5, b: 980.5, age: 46.3, n: 5010 },
  { k: "教育，学習支援業", m: 331.8, b: 978.6, age: 44.3, n: 1488 },
  { k: "複合サービス事業", m: 330.8, b: 944.5, age: 44.9, n: 465 },
  { k: "運輸業，郵便業", m: 333.0, b: 822.5, age: 48.3, n: 3752 },
  { k: "製造業", m: 309.2, b: 954.3, age: 45.0, n: 12247 },
  { k: "医療，福祉", m: 325.3, b: 684.4, age: 44.2, n: 8249 },
  { k: "卸売業，小売業", m: 298.7, b: 727.1, age: 44.5, n: 6176 },
  { k: "生活関連サービス業，娯楽業", m: 273.4, b: 431.1, age: 45.1, n: 851 },
  { k: "サービス業（他に分類されないもの）", m: 263.4, b: 460.8, age: 47.9, n: 3291 },
  { k: "宿泊業，飲食サービス業", m: 266.8, b: 418.1, age: 45.6, n: 1364 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 都道府県別第1表（新潟）製造業の中分類（集計対象の労働者数が約5,000人以上の業種・千円）
const mfgRows = [
  { k: "食料品製造業", m: 284.9, b: 612.7, n: 2128 },
  { k: "生産用機械器具製造業", m: 295.2, b: 885.0, n: 1314 },
  { k: "金属製品製造業", m: 300.3, b: 1069.2, n: 1268 },
  { k: "電子部品・デバイス・電子回路製造業", m: 322.7, b: 848.1, n: 1057 },
  { k: "電気機械器具製造業", m: 345.5, b: 1202.6, n: 766 },
  { k: "化学工業", m: 423.5, b: 1960.0, n: 677 },
  { k: "輸送用機械器具製造業", m: 316.2, b: 1704.5, n: 667 },
  { k: "鉄鋼業", m: 355.3, b: 1364.5, n: 610 },
  { k: "はん用機械器具製造業", m: 323.6, b: 1013.6, n: 586 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 46895;

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const ngtRank = ranked.findIndex((x) => x.p === "新潟") + 1;
const NGT_A = annual(NGT.m, NGT.b);
const NATION_A = annual(NATION.m, NATION.b);
const neighbors = ["山形", "福島", "群馬", "新潟", "富山", "長野"]
  .map((p) => {
    const i = ranked.findIndex((x) => x.p === p);
    return { ...ranked[i], rank: i + 1 };
  })
  .sort((a, z) => a.rank - z.rank);

const faqData = [
  {
    q: "新潟県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約462.7万円です（きまって支給する現金給与額31.67万円×12か月＋年間賞与82.61万円）。全国の約545.6万円より約82.9万円低く、47都道府県中31位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。パートタイムの方や従業員9人以下の事業所の方は含まれていません。",
  },
  {
    q: "新潟県は周辺の県と比べて年収が高いほうですか？",
    a: "新潟県と県境を接する5県と同じ方法で比べると、群馬県（約494.5万円・22位）、長野県（約491.7万円・23位）、富山県（約483.4万円・26位）が新潟県より高く、福島県（約455.2万円・35位）と山形県（約423.8万円・44位）が低い結果です。新潟県は6県の中で4番目です。北陸4県（新潟・富山・石川・福井）の中では最も低くなっています。",
  },
  {
    q: "新潟県で年収が高い産業はどこですか？",
    a: "同じ調査の新潟県の産業別の値から算出すると、電気・ガス・熱供給・水道業（約693.4万円）、学術研究，専門・技術サービス業（約564.1万円）、金融業，保険業（約544.7万円）、情報通信業（約538.0万円）が上位です。集計対象の労働者の約26.1%を占める製造業は約466.5万円で、県全体（約462.7万円）とほぼ同じ水準です。製造業の中では化学工業が約704.2万円と高くなっています。",
  },
  {
    q: "新潟県の最低賃金はいくらですか？",
    a: "令和8年度の新潟県の最低賃金は時間額1,108円で、発効日は令和8年10月1日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,050円から58円の引上げで、全国加重平均の1,177円を下回っています。",
  },
  {
    q: "新潟県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、新潟県の有効求人倍率（就業地別・季節調整値）は1.44倍で、全国の1.19倍を上回っています。受理地別（季節調整値）では1.39倍です。令和7年10月の1.40倍から、1年間で0.04ポイント上がっています。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（新潟・富山）", url: NGT_URL },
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "新潟県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            新潟県の平均年収は約462.7万円｜47都道府県中31位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(NGT_A), l: "新潟県の年収の目安（当サイト算出）" },
              { v: `${ngtRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((NGT_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.44倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、新潟県の一般労働者のきまって支給する現金給与額は月31.67万円、年間賞与その他特別給与額は82.61万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約462.7万円</strong>で、全国より約82.9万円低く、47都道府県中31位です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方で、化学工業（約704.2万円）や鉄鋼業（約562.8万円）、輸送用機械器具製造業（約549.9万円）など、賞与の多い製造業の業種や、従業員1,000人以上の企業（約549.8万円）では全国平均を上回る水準があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>新潟県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>新潟県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(NGT_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(NGT.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(NGT.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(NGT.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{NGT.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{NGT.yrs.toFixed(1)}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の85.5%、賞与は81.8%です（当サイト計算）。年収の差約82.9万円のうち、約18.4万円が賞与の差、残りの約64.6万円が月給の差によるものです。
          平均年齢は全国より0.9歳高く、平均勤続年数は1.5年長い結果です。勤続年数が長いにもかかわらず月給・賞与とも全国を下回っている点が特徴です。
        </p>

        <h2>隣接5県との比較</h2>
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
              {neighbors.map((x) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "新潟" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
        <p className="text-xs text-text-muted mb-4">※新潟県と県境を接する5県（山形・福島・群馬・長野・富山）を掲載しています。有効求人倍率は令和8年10月・就業地別・季節調整値（一般職業紹介状況 第6表-1）。年収の目安と順位は参考表1から当サイトが算出しています。</p>
        <p className="mb-10">
          新潟県の年収の目安は、群馬県より約31.9万円、長野県より約29.0万円、富山県より約20.8万円低く、福島県より約7.4万円、山形県より約38.9万円高い水準です（当サイト計算）。
          北陸4県で比べると、石川県（約485.8万円・24位）、富山県（26位）、福井県（約480.5万円・27位）に対して新潟県は31位で、北陸の中では最も低くなっています。
          有効求人倍率は1.44倍で、富山県（1.68倍）・山形県（1.49倍）・群馬県（1.46倍）に次ぎ、長野県と同じ値です。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>新潟県の年収の目安</th>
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
          新潟県の女性の年収の目安は男性の72.5%です（当サイト計算）。全国との差は男性が約93.1万円、女性が約61.9万円で、男性のほうが全国との差が大きくなっています。
          集計対象の一般労働者のうち女性は約38.5%で、女性の平均勤続年数（12.4年）は男性（15.3年）より2.9年短くなっています。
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
          新潟県（男女計）では、年収の目安は50〜54歳の約532.2万円が最も高く、25〜29歳の約397.2万円から約1.34倍になります。35〜39歳（約463.3万円）が県全体の平均とほぼ同じで、60〜64歳では約435.9万円に下がります。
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
          新潟県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約135.9万円の差があります。差のうち約38.7万円は賞与の差です（当サイト計算）。
          1,000人以上の企業の年収の目安（約549.8万円）は、全国の企業規模計（約545.6万円）を約4.3万円上回ります。集計対象の一般労働者のうち、1,000人以上の企業で働く人は約21.4%、10〜99人の企業で働く人は約38.9%で、小規模な企業で働く人の割合が高いことが県全体の平均を押し下げる要因の一つです。
        </p>

        <h2>産業別の年収（新潟県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、新潟県の値が公表されている主な産業を掲載しています（集計対象の労働者が約820人の鉱業，採石業，砂利採取業は除いています）。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約3,640人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          新潟県の一般労働者（集計対象）のうち、製造業で働く人は{((12247 / TOTAL_N) * 100).toFixed(1)}%、医療，福祉は{((8249 / TOTAL_N) * 100).toFixed(1)}%、卸売業，小売業は{((6176 / TOTAL_N) * 100).toFixed(1)}%、建設業は{((5010 / TOTAL_N) * 100).toFixed(1)}%です（当サイト計算）。
          製造業の年収の目安は約466.5万円、医療，福祉は約458.8万円で、いずれも県全体（約462.7万円）に近い水準です。医療，福祉のうち医療業は約544.3万円、教育，学習支援業のうち学校教育は約547.5万円、情報通信業のうち情報サービス業は約500.0万円です。医療職のうち薬剤師の全国の年収と、転職サイトを選ぶときの確認項目は<Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className="text-teal underline">薬剤師の転職サイトの選び方</Link>で整理しています。
          低いのは宿泊業，飲食サービス業（約362.0万円）、サービス業（他に分類されないもの）（約362.2万円）、生活関連サービス業，娯楽業（約371.2万円）で、賞与が42万〜46万円程度にとどまることが主な要因です。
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
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約5,000人以上の業種を掲載しています。労働者数は調査の推計値（十人単位）を人に換算したものです。</p>
        <p className="mb-10">
          新潟県で最も年収の目安が高い製造業の業種は化学工業（約704.2万円）で、賞与が約196.0万円と全国平均（約101.0万円）の約1.9倍です。鉄鋼業（約562.8万円）、輸送用機械器具製造業（約549.9万円）、電気機械器具製造業（約534.9万円）も県全体を70万円以上上回ります。輸送用機械器具製造業は月給が約31.6万円と県全体と同程度ですが、賞与が約170.5万円と多いことで年収の目安が高くなっています。
          集計対象の労働者数が最も多い食料品製造業（約21,280人）は約403.1万円で、同じ製造業でも業種による差は約301万円あります。掲載基準に満たない業種では、繊維工業（約4,210人）が約265.8万円です。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "新潟" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。新潟県は30位の北海道（約466.6万円）と32位の愛媛県（約460.9万円）の間に位置しています。
        </p>

        <h2>新潟県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,108円（令和8年度・発効日 令和8年10月1日）", d: "前年度の1,050円から58円（5.5%）の引上げで、全国加重平均の1,177円を下回っています。新潟県の一般労働者の平均の所定内実労働時間（月163時間）で働いた場合、月額は約18.1万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.44倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍を上回っています。ハローワークの所在地で集計した受理地別（季節調整値）では1.39倍です。令和7年10月の1.40倍から、1年間で0.04ポイント上がっています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>新潟県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、新潟市・長岡市・上越市・燕三条地域など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-450man/" className="text-teal underline">年収450万円の手取り</Link>・<Link href="/knowledge/tedori-480man/" className="text-teal underline">年収480万円の手取り</Link>、月給からの手取りは<Link href="/knowledge/gesshu-48man-tedori/" className="text-teal underline">月収48万円の手取り</Link>のページで確認できます。</li>
          <li>他の地域の水準は<Link href="/knowledge/nagano-heikin-nenshu/" className="text-teal underline">長野県の平均年収</Link>・<Link href="/knowledge/gunma-heikin-nenshu/" className="text-teal underline">群馬県の平均年収</Link>・<Link href="/knowledge/yamagata-heikin-nenshu/" className="text-teal underline">山形県の平均年収</Link>のページでも同じ方法で算出しています。</li>
          <li>首都圏の企業に新潟県から勤める働き方を検討する場合は、<Link href="/knowledge/telework-demerit/" className="text-teal underline">テレワークのデメリット</Link>も確認しておくと判断しやすくなります。</li>
        </ul>

        <h2>新潟県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した新潟県の年収の目安は約462.7万円で、全国の84.8%、47都道府県中31位です。平均勤続年数は全国より長い一方、月給・賞与とも全国を下回り、従業員10〜99人の企業で働く人の割合（約38.9%）が高いことも特徴です。化学工業・鉄鋼業・輸送用機械器具製造業や、従業員1,000人以上の企業では全国平均を上回る水準があります。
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
