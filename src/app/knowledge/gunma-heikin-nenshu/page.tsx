import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gunma-heikin-nenshu/" },
  title: "群馬県の平均年収は約494.5万円｜47都道府県中22位・男女別・年齢別・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "群馬県の平均年収の目安は約494.5万円で、全国（約545.6万円）の90.6%、47都道府県中22位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。北関東3県の比較、男女別・年齢別・産業別の年収、最低賃金1,120円、有効求人倍率1.46倍も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "群馬県の平均年収は約494.5万円｜47都道府県中22位・男女別・年齢別・産業別",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、群馬県の年収を全国・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月3日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const GNM_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421171&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const GNM = { m: 338.6, b: 882, s: 308.4, age: 44.7, yrs: 13.2 };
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

// 都道府県別第1表（群馬）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 370.6, b: 1008.3, nm: 410.0, nb: 1187.0, age: 45.1, yrs: 14.6 },
  { k: "女性", m: 278.2, b: 644.1, nm: 304.7, nb: 714.3, age: 44.0, yrs: 10.7 },
];
const sizeRows = [
  { k: "1,000人以上", m: 383.9, b: 1171.3 },
  { k: "100〜999人", m: 330.9, b: 882.0 },
  { k: "10〜99人", m: 309.9, b: 632.0 },
];

// 都道府県別第1表（群馬）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 262.0, b: 451.9 },
  { k: "25〜29歳", m: 301.4, b: 710.7 },
  { k: "30〜34歳", m: 319.2, b: 798.6 },
  { k: "35〜39歳", m: 331.1, b: 879.6 },
  { k: "40〜44歳", m: 355.6, b: 1019.9 },
  { k: "45〜49歳", m: 376.5, b: 1077.7 },
  { k: "50〜54歳", m: 371.7, b: 1038.3 },
  { k: "55〜59歳", m: 391.7, b: 1142.1 },
  { k: "60〜64歳", m: 303.7, b: 747.8 },
];

// 都道府県別第1表（群馬）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 533.2, b: 457.3, age: 46.2, n: 150 },
  { k: "金融業，保険業", m: 383.1, b: 1248.9, age: 44.2, n: 1301 },
  { k: "建設業", m: 394.0, b: 1113.1, age: 46.0, n: 1818 },
  { k: "情報通信業", m: 377.9, b: 1286.3, age: 42.6, n: 641 },
  { k: "教育，学習支援業", m: 349.5, b: 1222.6, age: 43.4, n: 944 },
  { k: "製造業", m: 356.1, b: 1053.2, age: 44.1, n: 16124 },
  { k: "学術研究，専門・技術サービス業", m: 344.5, b: 940.4, age: 43.2, n: 996 },
  { k: "卸売業，小売業", m: 326.4, b: 1045.9, age: 42.9, n: 9121 },
  { k: "複合サービス事業", m: 327.9, b: 924.5, age: 45.5, n: 419 },
  { k: "医療，福祉", m: 315.8, b: 787.3, age: 45.5, n: 7054 },
  { k: "運輸業，郵便業", m: 344.9, b: 365.3, age: 50.5, n: 3759 },
  { k: "サービス業（他に分類されないもの）", m: 302.9, b: 381.1, age: 44.7, n: 3884 },
  { k: "生活関連サービス業，娯楽業", m: 280.4, b: 328.9, age: 44.5, n: 736 },
  { k: "宿泊業，飲食サービス業", m: 276.6, b: 295.2, age: 45.7, n: 1177 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 都道府県別第1表（群馬）製造業の中分類（労働者数が多い主な業種・千円）
const mfgRows = [
  { k: "輸送用機械器具製造業", m: 391.9, b: 1323.6, n: 4077 },
  { k: "食料品製造業", m: 289.3, b: 479.7, n: 1452 },
  { k: "金属製品製造業", m: 295.6, b: 603.9, n: 1298 },
  { k: "プラスチック製品製造業", m: 337.8, b: 948.5, n: 1233 },
  { k: "電気機械器具製造業", m: 353.0, b: 1282.0, n: 1037 },
  { k: "電子部品・デバイス・電子回路製造業", m: 407.4, b: 1447.2, n: 837 },
  { k: "化学工業", m: 408.9, b: 1527.4, n: 823 },
  { k: "はん用機械器具製造業", m: 357.0, b: 1029.8, n: 751 },
  { k: "生産用機械器具製造業", m: 330.7, b: 604.3, n: 695 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 48500;

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const gnmRank = ranked.findIndex((x) => x.p === "群馬") + 1;
const GNM_A = annual(GNM.m, GNM.b);
const NATION_A = annual(NATION.m, NATION.b);
const kitakanto = ["茨城", "栃木", "群馬"].map((p) => {
  const i = ranked.findIndex((x) => x.p === p);
  return { ...ranked[i], rank: i + 1 };
});

const faqData = [
  {
    q: "群馬県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約494.5万円です（きまって支給する現金給与額33.86万円×12か月＋年間賞与88.2万円）。全国の約545.6万円より約51.0万円低く、47都道府県中22位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。パートタイムの方や従業員9人以下の事業所の方は含まれていません。",
  },
  {
    q: "群馬県は北関東3県の中で年収が高いほうですか？",
    a: "同じ方法で算出すると、茨城県が約533.4万円（9位）、栃木県が約517.4万円（10位）、群馬県が約494.5万円（22位）で、群馬県は北関東3県の中で最も低い水準です。",
  },
  {
    q: "群馬県で年収が高い産業はどこですか？",
    a: "同じ調査の群馬県の産業別の値から算出すると、電気・ガス・熱供給・水道業（約685.6万円）、金融業，保険業（約584.6万円）、建設業（約584.1万円）、情報通信業（約582.1万円）が上位です。製造業の中では業務用機械器具（約683.4万円）、化学工業（約643.4万円）、電子部品・デバイス（約633.6万円）が高く、労働者数が最も多い輸送用機械器具は約602.6万円です。",
  },
  {
    q: "群馬県の最低賃金はいくらですか？",
    a: "令和8年度の群馬県の最低賃金は時間額1,120円で、発効日は令和8年10月3日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,063円から57円の引上げで、全国加重平均の1,177円を下回っています。",
  },
  {
    q: "群馬県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、群馬県の有効求人倍率（就業地別・季節調整値）は1.46倍で、全国の1.19倍を上回っています。受理地別（季節調整値）では1.33倍です。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（栃木・群馬）", url: GNM_URL },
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "群馬県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            群馬県の平均年収は約494.5万円｜47都道府県中22位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(GNM_A), l: "群馬県の年収の目安（当サイト算出）" },
              { v: `${gnmRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((GNM_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.46倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、群馬県の一般労働者のきまって支給する現金給与額は月33.86万円、年間賞与その他特別給与額は88.2万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約494.5万円</strong>で、全国より約51.0万円低く、47都道府県中22位です。北関東3県では茨城県（9位）・栃木県（10位）を下回ります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>群馬県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>群馬県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(GNM_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(GNM.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(GNM.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(GNM.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{GNM.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{GNM.yrs.toFixed(1)}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の91.4%、賞与は87.4%です（当サイト計算）。年収の差約51.0万円のうち、約12.8万円が賞与の差、残りが月給の差によるものです。
          平均年齢は全国より0.3歳高く、平均勤続年数は0.5年長い結果です。
        </p>

        <h2>北関東3県の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">県</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>年収の目安</th>
                <th className="p-3 text-right rounded-tr-lg">47都道府県中の順位</th>
              </tr>
            </thead>
            <tbody>
              {kitakanto.map((x) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "群馬" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.p}県</td>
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
          群馬県の年収の目安は、栃木県より約22.9万円、茨城県より約38.9万円低くなっています（当サイト計算）。賞与の差（栃木県と約8.2万円・茨城県と約10.4万円）より月給の差のほうが年収への影響が大きく、月給は栃木県より1.22万円、茨城県より2.37万円低い水準です。
          一方、有効求人倍率（令和8年10月・就業地別・季節調整値）は群馬県が1.46倍で、全国の1.19倍を上回っています。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>群馬県の年収の目安</th>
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
          群馬県の女性の年収の目安は男性の73.0%です（当サイト計算）。全国との差は男性が約65.2万円、女性が約38.8万円で、男性のほうが全国との差が大きくなっています。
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
          群馬県（男女計）では、年収の目安は55〜59歳の約584.3万円が最も高く、25〜29歳の約432.8万円から約1.35倍になります。45〜49歳（約559.6万円）は50〜54歳（約549.9万円）を上回っています。60〜64歳では約439.2万円に下がります。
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
        <p className="mb-10">群馬県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約142.7万円の差があります。差のうち約53.9万円は賞与の差です（当サイト計算）。1,000人以上の企業の年収の目安（約577.8万円）は、全国の企業規模計（約545.6万円）を上回ります。</p>

        <h2>産業別の年収（群馬県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、群馬県の値が公表されている主な産業を掲載しています。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約1,500人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          群馬県の一般労働者（集計対象）のうち、製造業で働く人は{((16124 / TOTAL_N) * 100).toFixed(1)}%で、産業別で最も多くなっています（当サイト計算）。製造業の年収の目安は約532.6万円で、群馬県全体（約494.5万円）を上回ります。
          低いのは宿泊業，飲食サービス業（約361.4万円）と生活関連サービス業，娯楽業（約369.4万円）で、賞与が30万円前後にとどまることが主な要因です。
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
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約7,000人以上の業種を掲載しています。労働者数は調査の推計値（十人単位）を人に換算したものです。</p>
        <p className="mb-10">
          群馬県で集計対象の労働者数が最も多い製造業の業種は輸送用機械器具製造業（約40,770人）で、年収の目安は約602.6万円です。同じ製造業でも、食料品製造業（約395.1万円）や金属製品製造業（約415.1万円）とは約190万〜200万円の差があり、差の大部分は賞与です。
          群馬県内で年収を上げる転職を考える場合は、業種ごとの賞与の水準を比べる方法が有効です。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "群馬" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。群馬県は21位の岐阜県（約496.1万円）と23位の長野県（約491.7万円）の間に位置しています。
        </p>

        <h2>群馬県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,120円（令和8年度・発効日 令和8年10月3日）", d: "前年度の1,063円から57円（5.4%）の引上げで、全国加重平均の1,177円を下回っています。群馬県の一般労働者の平均の所定内実労働時間（月163時間）で働いた場合、月額は約18.3万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.46倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍を上回っています。就業地別は求人の勤務地で集計した値で、ハローワークの所在地で集計した受理地別（季節調整値）では1.33倍です。就業地別には他県のハローワークで受理された群馬県内勤務の求人も含まれることが、差の一因と考えられます。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>群馬県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、前橋市・高崎市・太田市など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-480man/" className="text-teal underline">年収480万円の手取り</Link>・<Link href="/knowledge/tedori-500man/" className="text-teal underline">年収500万円の手取り</Link>のページで確認できます。</li>
          <li>他の地域の水準は<Link href="/knowledge/aichi-heikin-nenshu/" className="text-teal underline">愛知県の平均年収</Link>・<Link href="/knowledge/hokkaido-heikin-nenshu/" className="text-teal underline">北海道の平均年収</Link>のページでも同じ方法で算出しています。</li>
        </ul>

        <h2>群馬県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した群馬県の年収の目安は約494.5万円で、全国の90.6%、47都道府県中22位、北関東3県では最も低い水準です。一方で、輸送用機械や化学工業などの製造業、1,000人以上の企業では全国平均を上回る水準があり、有効求人倍率も全国を上回っています。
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
