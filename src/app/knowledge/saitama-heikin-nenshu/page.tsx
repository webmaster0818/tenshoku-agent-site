import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/saitama-heikin-nenshu/" },
  title: "埼玉県の平均年収は約513.6万円｜47都道府県中12位・東京都との年齢別の差・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "埼玉県の平均年収の目安は約513.6万円で、全国（約545.6万円）の94.1%、47都道府県中12位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。東京都との年齢別の差、南関東4都県の比較、産業別の年収、最低賃金1,196円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "埼玉県の平均年収は約513.6万円｜47都道府県中12位・東京都との年齢別の差",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、埼玉県の年収を全国・東京都・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月12日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const STM_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421172&fileKind=4";
const TKY_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421173&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const STM = { m: 357.0, b: 851.7, s: 325.4, age: 45.7, yrs: 12.8 };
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

// 都道府県別第1表（埼玉）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 392.0, b: 994.5, nm: 410.0, nb: 1187.0, age: 46.2, yrs: 14.2 },
  { k: "女性", m: 295.0, b: 598.7, nm: 304.7, nb: 714.3, age: 44.9, yrs: 10.4 },
];
const sizeRows = [
  { k: "1,000人以上", m: 378.5, b: 966.9 },
  { k: "100〜999人", m: 352.9, b: 924.4 },
  { k: "10〜99人", m: 336.7, b: 639.7 },
];

// 都道府県別第1表（埼玉・東京）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 263.0, b: 405.1, tm: 292.9, tb: 367.7 },
  { k: "25〜29歳", m: 307.5, b: 701.5, tm: 348.6, tb: 818.4 },
  { k: "30〜34歳", m: 337.1, b: 823.7, tm: 408.9, tb: 1146.2 },
  { k: "35〜39歳", m: 361.0, b: 918.2, tm: 454.7, tb: 1385.9 },
  { k: "40〜44歳", m: 379.2, b: 987.0, tm: 496.4, tb: 1637.9 },
  { k: "45〜49歳", m: 391.8, b: 1048.0, tm: 517.2, tb: 1735.3 },
  { k: "50〜54歳", m: 389.1, b: 1007.0, tm: 517.7, tb: 1993.7 },
  { k: "55〜59歳", m: 402.6, b: 977.8, tm: 526.1, tb: 1993.2 },
  { k: "60〜64歳", m: 343.2, b: 753.8, tm: 440.0, tb: 1303.8 },
];

// 都道府県別第1表（埼玉）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 524.9, b: 849.0, age: 46.0, n: 223 },
  { k: "学術研究，専門・技術サービス業", m: 437.9, b: 1267.9, age: 42.9, n: 3439 },
  { k: "金融業，保険業", m: 428.0, b: 1332.0, age: 45.6, n: 3358 },
  { k: "情報通信業", m: 424.8, b: 1206.4, age: 44.1, n: 1546 },
  { k: "建設業", m: 406.5, b: 1160.7, age: 45.9, n: 10701 },
  { k: "不動産業，物品賃貸業", m: 387.2, b: 1243.0, age: 43.2, n: 1939 },
  { k: "教育，学習支援業", m: 378.1, b: 1127.4, age: 43.6, n: 3066 },
  { k: "複合サービス事業", m: 351.7, b: 1133.7, age: 45.6, n: 1031 },
  { k: "生活関連サービス業，娯楽業", m: 358.2, b: 908.1, age: 42.1, n: 2337 },
  { k: "卸売業，小売業", m: 355.9, b: 909.8, age: 44.3, n: 16405 },
  { k: "製造業", m: 349.2, b: 952.6, age: 46.1, n: 29566 },
  { k: "サービス業（他に分類されないもの）", m: 338.3, b: 628.1, age: 48.0, n: 8089 },
  { k: "医療，福祉", m: 333.6, b: 610.1, age: 44.4, n: 22606 },
  { k: "運輸業，郵便業", m: 339.8, b: 525.4, age: 50.2, n: 13482 },
  { k: "宿泊業，飲食サービス業", m: 292.6, b: 317.5, age: 44.3, n: 2252 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 都道府県別第1表（埼玉）製造業の中分類（集計対象の労働者数が約9,000人以上の業種・千円）
const mfgRows = [
  { k: "食料品製造業", m: 284.9, b: 496.3, n: 5965 },
  { k: "輸送用機械器具製造業", m: 386.8, b: 1539.7, n: 3622 },
  { k: "金属製品製造業", m: 416.0, b: 777.8, n: 2527 },
  { k: "印刷・同関連業", m: 367.9, b: 685.8, n: 2203 },
  { k: "プラスチック製品製造業", m: 369.5, b: 978.2, n: 2046 },
  { k: "化学工業", m: 348.6, b: 1033.2, n: 2007 },
  { k: "生産用機械器具製造業", m: 337.5, b: 1500.3, n: 1900 },
  { k: "電子部品・デバイス・電子回路製造業", m: 371.0, b: 1009.6, n: 1084 },
  { k: "はん用機械器具製造業", m: 376.1, b: 1511.4, n: 996 },
  { k: "電気機械器具製造業", m: 320.4, b: 789.1, n: 930 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 120074;

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const stmRank = ranked.findIndex((x) => x.p === "埼玉") + 1;
const STM_A = annual(STM.m, STM.b);
const NATION_A = annual(NATION.m, NATION.b);
const minamikanto = ["東京", "神奈川", "千葉", "埼玉"].map((p) => {
  const i = ranked.findIndex((x) => x.p === p);
  return { ...ranked[i], rank: i + 1 };
});

const faqData = [
  {
    q: "埼玉県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約513.6万円です（きまって支給する現金給与額35.70万円×12か月＋年間賞与85.17万円）。全国の約545.6万円より約32.0万円低く、47都道府県中12位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "埼玉県内の常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。都道府県別の値は事業所の所在地で集計されているため、埼玉県に住んで東京都の事業所に通勤している人は東京都の値に含まれます。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。",
  },
  {
    q: "埼玉県と東京都の年収はどのくらい違いますか？",
    a: "同じ方法で算出すると、東京都は約678.0万円、埼玉県は約513.6万円で、差は約164.4万円です。差のうち約54.6万円は賞与の差です。年齢別に見ると、20〜24歳では埼玉県が東京都の91.7%ですが、50〜54歳では69.2%まで下がり、年齢が上がるほど差が広がります。",
  },
  {
    q: "埼玉県で年収が高い産業はどこですか？",
    a: "同じ調査の埼玉県の産業別の値から算出すると、電気・ガス・熱供給・水道業（約714.8万円）、学術研究，専門・技術サービス業（約652.3万円）、金融業，保険業（約646.8万円）、情報通信業（約630.4万円）が上位です。労働者数が最も多い製造業は約514.3万円で、製造業の中では輸送用機械器具（約618.1万円）、はん用機械器具（約602.5万円）が高くなっています。",
  },
  {
    q: "埼玉県の最低賃金はいくらですか？",
    a: "令和8年度の埼玉県の最低賃金は時間額1,196円で、発効日は令和8年10月1日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,141円から55円の引上げで、全国加重平均の1,177円を上回っています。",
  },
  {
    q: "埼玉県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、埼玉県の有効求人倍率（就業地別・季節調整値）は1.14倍で、全国の1.19倍をやや下回っています。受理地別（季節調整値）では0.98倍です。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（埼玉・千葉）", url: STM_URL },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（東京・神奈川）", url: TKY_URL },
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "埼玉県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            埼玉県の平均年収は約513.6万円｜47都道府県中12位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(STM_A), l: "埼玉県の年収の目安（当サイト算出）" },
              { v: `${stmRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((STM_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.14倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、埼玉県の一般労働者のきまって支給する現金給与額は月35.70万円、年間賞与その他特別給与額は85.17万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約513.6万円</strong>で、全国より約32.0万円低く、47都道府県中12位です。南関東4都県では東京都（1位）・神奈川県（2位）・千葉県（6位）を下回ります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>埼玉県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>埼玉県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(STM_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(STM.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(STM.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(STM.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{STM.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{STM.yrs.toFixed(1)}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の96.4%ですが、賞与は84.4%にとどまります（当サイト計算）。年収の差約32.0万円のうち、約15.8万円が賞与の差で、月給より賞与の差のほうが大きい点が埼玉県の特徴です。
          平均年齢は全国より1.3歳高く、平均勤続年数は0.1年長い結果です。
        </p>

        <h2>南関東4都県の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">都県</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>年収の目安</th>
                <th className="p-3 text-right rounded-tr-lg">47都道府県中の順位</th>
              </tr>
            </thead>
            <tbody>
              {minamikanto.map((x) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "埼玉" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.p === "東京" ? "東京都" : `${x.p}県`}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(x.a)}</td>
                  <td className={thc}>{x.rank}位</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          埼玉県の年収の目安は、千葉県より約21.3万円、神奈川県より約78.5万円、東京都より約164.4万円低くなっています（当サイト計算）。月給は千葉県と0.44万円差でほぼ同じ水準ですが、賞与が約4.1万円少ないことが差につながっています。
          有効求人倍率（令和8年10月・季節調整値）は、就業地別で埼玉県1.14倍・千葉県1.29倍・東京都1.07倍・神奈川県1.02倍です。
        </p>

        <h2>東京都との年齢別の差</h2>
        <p>
          埼玉県は東京都と隣接しているため、県内で働くか都内で働くかで年収の水準が変わります。両都県の第1表（男女計・企業規模計）から、年齢階級ごとの年収の目安を比べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className={thc}>埼玉県</th>
                <th className={thc}>東京都</th>
                <th className={thc}>差</th>
                <th className="p-3 text-right rounded-tr-lg">埼玉県÷東京都</th>
              </tr>
            </thead>
            <tbody>
              {ageRows.map((x) => {
                const s = annual(x.m, x.b);
                const t = annual(x.tm, x.tb);
                return (
                  <tr key={x.k} className="border-b border-gray-100">
                    <td className="p-3">{x.k}</td>
                    <td className={thc}>{man(s)}</td>
                    <td className={thc}>{man(t)}</td>
                    <td className={thc}>{man(t - s)}</td>
                    <td className={thc}>{((s / t) * 100).toFixed(1)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも事業所の所在地による集計です。東京都の値は東京都内の事業所で働く人（埼玉県などから通勤する人を含む）の平均です。</p>
        <p className="mb-10">
          20〜24歳では埼玉県が東京都の91.7%（差 約32.1万円）ですが、30〜34歳で80.4%（差 約118.4万円）、50〜54歳で69.2%（差 約253.0万円）まで下がります（当サイト計算）。
          東京都は年齢とともに賞与が大きく伸び（50〜54歳で約199.4万円）、埼玉県（同 約100.7万円）との差が広がるためです。
          通勤時間や交通費、住居費などの条件は人によって異なるため、この差がそのまま手取りや生活水準の差になるわけではありません。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>埼玉県の年収の目安</th>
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
          埼玉県の女性の年収の目安は男性の72.6%です（当サイト計算）。全国との差は男性が約40.9万円、女性が約23.2万円で、男性のほうが全国との差が大きくなっています。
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
        <p className="mb-10">埼玉県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約82.9万円の差があり、そのうち約32.7万円が賞与の差です（当サイト計算）。100〜999人の企業の賞与（約92.4万円）は1,000人以上（約96.7万円）との差が約4.3万円と小さく、賞与の差は主に100人未満の企業との間で生じています。</p>

        <h2>産業別の年収（埼玉県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、埼玉県の値が公表されている主な産業を掲載しています（鉱業，採石業，砂利採取業は集計対象が約340人のため除外）。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約2,230人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          埼玉県の一般労働者（集計対象）のうち、製造業で働く人は{((29566 / TOTAL_N) * 100).toFixed(1)}%、医療，福祉は{((22606 / TOTAL_N) * 100).toFixed(1)}%、卸売業，小売業は{((16405 / TOTAL_N) * 100).toFixed(1)}%です（当サイト計算）。
          この3産業の年収の目安は約461.3万〜約518.1万円で、埼玉県全体（約513.6万円）と同程度かそれ以下です。年収の目安が600万円を超えるのは、学術研究，専門・技術サービス業、金融業，保険業、情報通信業、建設業などです。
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
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約9,000人以上の業種を掲載しています。労働者数は調査の推計値（十人単位）を人に換算したものです。</p>
        <p className="mb-10">
          埼玉県で集計対象の労働者数が最も多い製造業の業種は食料品製造業（約59,650人）で、年収の目安は約391.5万円です。輸送用機械器具製造業（約618.1万円）とは約226.6万円の差があり、そのうち約104.3万円が賞与の差です（当サイト計算）。
          金属製品製造業は月給が約41.6万円と高い一方で賞与は約77.8万円で、業種によって月給と賞与の配分が異なります。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "埼玉" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。埼玉県は11位の三重県（約516.6万円）と13位の広島県（約513.3万円）の間に位置しています。
        </p>

        <h2>埼玉県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,196円（令和8年度・発効日 令和8年10月1日）", d: "前年度の1,141円から55円（4.8%）の引上げで、全国加重平均の1,177円を上回っています。埼玉県の一般労働者の平均の所定内実労働時間（月163時間）で働いた場合、月額は約19.5万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.14倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍をやや下回っています。ハローワークの所在地で集計した受理地別（季節調整値）では0.98倍です。就業地別は求人の勤務地で集計した値で、他都県のハローワークで受理された埼玉県内勤務の求人も含まれることが、差の一因と考えられます。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>埼玉県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、さいたま市・川口市・川越市など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>都道府県別の値は事業所の所在地で集計されています。埼玉県に住み、東京都内の事業所で働く人の賃金は埼玉県の値には含まれません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>埼玉県の年齢計の月給（きまって支給する現金給与額）は約35.7万円です。この月給に近い額の手取りは<Link href="/knowledge/gesshu-36man-tedori/" className="text-teal underline">月収36万円の手取り</Link>のページで確認できます。転職で賃金が上がった人の割合は<Link href="/knowledge/tenshoku-nenshu-agaru/" className="text-teal underline">転職で年収は上がるのか</Link>にまとめています。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-500man/" className="text-teal underline">年収500万円の手取り</Link>・<Link href="/knowledge/tedori-550man/" className="text-teal underline">年収550万円の手取り</Link>のページで確認できます。</li>
          <li>近隣の県の水準は<Link href="/knowledge/chiba-heikin-nenshu/" className="text-teal underline">千葉県の平均年収</Link>・<Link href="/knowledge/gunma-heikin-nenshu/" className="text-teal underline">群馬県の平均年収</Link>・<Link href="/knowledge/nagano-heikin-nenshu/" className="text-teal underline">長野県の平均年収</Link>のページでも同じ方法で算出しています。</li>
        </ul>

        <h2>埼玉県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した埼玉県の年収の目安は約513.6万円で、全国の94.1%、47都道府県中12位、南関東4都県では最も低い水準です。月給は全国に近い一方で賞与が少なく、東京都との差は年齢が上がるほど広がります。
          転職で年収を上げたい場合は、県内の産業・企業規模による差に加えて都内の求人も比べ、<Link href="/review/" className="text-teal underline">転職エージェント</Link>に通勤圏の求人の状況を相談する方法もあります。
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
