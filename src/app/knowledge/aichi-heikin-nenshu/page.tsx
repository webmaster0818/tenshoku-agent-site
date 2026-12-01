import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/aichi-heikin-nenshu/" },
  title: "愛知県の平均年収は約570.4万円｜47都道府県中3位・賞与は全国2位・男女別・年齢別・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "愛知県の平均年収の目安は約570.4万円で、全国（約545.6万円）の104.5%、47都道府県中3位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。賞与は東京都に次ぐ2位です。男女別・年齢別・産業別の年収、最低賃金1,195円、有効求人倍率1.21倍も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "愛知県の平均年収は約570.4万円｜47都道府県中3位・男女別・年齢別・産業別",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、愛知県の年収を全国・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月1日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const AICHI_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421178&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const AICHI = { m: 380.4, b: 1138.9, s: 341.6, age: 43.2, yrs: 13.4 };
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
// 都道府県別第1表（愛知）男女別・企業規模別（千円）。全国（nm・nb）は参考表1
const sexRows = [
  { k: "男性", m: 415.6, b: 1311.5, nm: 410.0, nb: 1187.0, age: 44.1, yrs: 15.0 },
  { k: "女性", m: 301.3, b: 751.0, nm: 304.7, nb: 714.3, age: 41.4, yrs: 9.9 },
];
const sizeRows = [
  { k: "1,000人以上", m: 425.9, b: 1593.8 },
  { k: "100〜999人", m: 364.3, b: 993.0 },
  { k: "10〜99人", m: 327.8, b: 590.2 },
];

// 都道府県別第1表（愛知）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 275.5, b: 509.9 },
  { k: "25〜29歳", m: 317.8, b: 854.3 },
  { k: "30〜34歳", m: 347.3, b: 953.7 },
  { k: "35〜39歳", m: 395.5, b: 1212.2 },
  { k: "40〜44歳", m: 416.9, b: 1330.7 },
  { k: "45〜49歳", m: 426.3, b: 1408.3 },
  { k: "50〜54歳", m: 435.5, b: 1461.4 },
  { k: "55〜59歳", m: 453.1, b: 1592.3 },
  { k: "60〜64歳", m: 337.4, b: 870.8 },
];

// 都道府県別第1表（愛知）産業別・男女計（千円）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 519.3, b: 1961.6, age: 41.2 },
  { k: "情報通信業", m: 429.2, b: 1727.7, age: 39.8 },
  { k: "金融業，保険業", m: 443.7, b: 1319.2, age: 42.0 },
  { k: "教育，学習支援業", m: 410.8, b: 1523.9, age: 43.5 },
  { k: "学術研究，専門・技術サービス業", m: 413.5, b: 1403.0, age: 42.6 },
  { k: "卸売業，小売業", m: 388.9, b: 1373.3, age: 42.4 },
  { k: "製造業", m: 388.9, b: 1344.3, age: 42.9 },
  { k: "建設業", m: 394.4, b: 1179.3, age: 44.3 },
  { k: "不動産業，物品賃貸業", m: 384.3, b: 1063.0, age: 44.5 },
  { k: "複合サービス事業", m: 360.3, b: 1267.1, age: 43.6 },
  { k: "運輸業，郵便業", m: 393.5, b: 821.8, age: 45.9 },
  { k: "医療，福祉", m: 347.8, b: 903.7, age: 42.9 },
  { k: "サービス業（他に分類されないもの）", m: 320.8, b: 394.3, age: 44.9 },
  { k: "生活関連サービス業，娯楽業", m: 312.8, b: 489.4, age: 40.3 },
  { k: "宿泊業，飲食サービス業", m: 296.0, b: 404.0, age: 44.0 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 同 製造業の中分類（主なもの）。ot=超過実労働時間数（月・時間）
const mfgRows = [
  { k: "情報通信機械器具製造業", m: 447.4, b: 1990.5, ot: 14 },
  { k: "電子部品・デバイス・電子回路製造業", m: 433.8, b: 1863.8, ot: 18 },
  { k: "鉄鋼業", m: 438.5, b: 1493.6, ot: 21 },
  { k: "輸送用機械器具製造業", m: 415.3, b: 1640.7, ot: 21 },
  { k: "化学工業", m: 413.2, b: 1579.7, ot: 9 },
  { k: "はん用機械器具製造業", m: 425.7, b: 1596.6, ot: 12 },
  { k: "生産用機械器具製造業", m: 388.0, b: 1179.5, ot: 13 },
  { k: "プラスチック製品製造業", m: 332.2, b: 985.2, ot: 15 },
  { k: "食料品製造業", m: 302.1, b: 952.8, ot: 13 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const aichiRank = ranked.findIndex((x) => x.p === "愛知") + 1;
const bonusRank = [...prefs].sort((a, z) => z.b - a.b).findIndex((x) => x.p === "愛知") + 1;
const AICHI_A = annual(AICHI.m, AICHI.b);
const NATION_A = annual(NATION.m, NATION.b);

const faqData = [
  {
    q: "愛知県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約570.4万円です（きまって支給する現金給与額38.04万円×12か月＋年間賞与113.89万円）。全国の約545.6万円より約24.8万円高く、47都道府県中、東京都・神奈川県に次ぐ3位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。パートタイムの方や従業員9人以下の事業所の方は含まれていません。",
  },
  {
    q: "愛知県の年収が高いのはなぜですか？",
    a: "全国との差が大きいのは賞与です。愛知県の年間賞与その他特別給与額は113.89万円で、東京都に次いで47都道府県中2位です。月給（きまって支給する現金給与額）は全国の102.7%にとどまる一方、賞与は全国の112.8%です（当サイト計算）。愛知県の製造業のうち輸送用機械器具製造業は賞与が164.07万円で、産業計を約50万円上回っています。",
  },
  {
    q: "愛知県の女性の平均年収は全国より高いですか？",
    a: "同じ調査から算出した愛知県の女性の年収の目安は約436.7万円で、全国の女性（約437.1万円）とほぼ同じ水準です。男性は約629.9万円で全国の男性（約610.7万円）より約19.2万円高いため、愛知県の年収の高さは主に男性の賃金によるものです。女性の年収の目安は男性の69.3%です（当サイト計算）。",
  },
  {
    q: "愛知県の最低賃金はいくらですか？",
    a: "令和8年10月1日から時間額1,195円です（厚生労働省 地域別最低賃金の全国一覧）。前年度の1,140円から55円の引上げで、全国加重平均の1,177円を上回っています。",
  },
  {
    q: "愛知県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、愛知県の有効求人倍率（就業地別・季節調整値）は1.21倍で、全国の1.19倍をやや上回っています。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（愛知）", url: AICHI_URL },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: MW_URL },
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）」第6表（2026年12月1日公表）", url: JOB_URL },
];

const thc = "p-3 text-right";

function Rows({ rows }: { rows: { k: string; m: number; b: number }[] }) {
  return (
    <>
      {rows.map((x) => (
        <tr key={x.k} className="border-b border-gray-100">
          <td className="p-3">{x.k}</td>
          <td className={thc}>{man(x.m)}</td>
          <td className={thc}>{man(x.b)}</td>
          <td className={thc}>{man(annual(x.m, x.b))}</td>
        </tr>
      ))}
    </>
  );
}

const head3 = (first: string) => (
  <thead>
    <tr className="bg-navy text-white">
      <th className="p-3 text-left rounded-tl-lg">{first}</th>
      <th className={thc}>月給（きまって支給）</th>
      <th className={thc}>年間賞与</th>
      <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
    </tr>
  </thead>
);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "愛知県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            愛知県の平均年収は約570.4万円｜47都道府県中3位・賞与は全国2位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(AICHI_A), l: "愛知県の年収の目安（当サイト算出）" },
              { v: `${aichiRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${bonusRank}位`, l: `年間賞与（${man(AICHI.b)}）の順位` },
              { v: "1.21倍", l: "有効求人倍率（令和8年10月・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、愛知県の一般労働者のきまって支給する現金給与額は月38.04万円、年間賞与その他特別給与額は113.89万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約570.4万円</strong>で、全国より約24.8万円高く、東京都・神奈川県に次ぐ47都道府県中3位です。
            全国との差は月給よりも賞与で大きく、賞与は東京都に次ぐ2位です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>愛知県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>愛知県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(AICHI_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(AICHI.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(AICHI.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(AICHI.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{AICHI.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{AICHI.yrs}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の102.7%、賞与は112.8%で、賞与の差のほうが大きくなっています（当サイト計算）。年収の差約24.8万円のうち、約12.9万円が賞与の差によるものです。
          所定内給与額（残業代などを除いた月給）は34.16万円で全国の34.06万円とほぼ同じため、月給の差の多くは残業代などの超過労働給与によるものと考えられます。平均年齢は全国より1.2歳低く、平均勤続年数は0.7年長い結果です。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>愛知県の年収の目安</th>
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
                  <td className={thc}>{x.yrs.toFixed(1)}年</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          愛知県の男性の年収の目安は全国の男性より約19.2万円高い一方、女性は全国の女性とほぼ同じ水準（約0.4万円低い）です。愛知県の女性の年収の目安は男性の69.3%で（当サイト計算）、男女の差は全国より大きくなっています。
        </p>

        <h2>年齢別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            {head3("年齢")}
            <tbody><Rows rows={ageRows} /></tbody>
          </table>
        </div>
        <p className="mb-10">
          愛知県（男女計）では、年収の目安は55〜59歳の約703万円が最も高く、25〜29歳の約466.8万円から約1.5倍になります。60〜64歳では約492万円に下がります。
          全国の年齢別の水準は<Link href="/knowledge/salary-30sai/" className="text-teal underline">30歳の平均年収</Link>・<Link href="/knowledge/salary-40sai/" className="text-teal underline">40歳の平均年収</Link>のページで確認できます。
        </p>

        <h2>企業規模別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            {head3("企業規模（常用労働者数）")}
            <tbody><Rows rows={sizeRows} /></tbody>
          </table>
        </div>
        <p className="mb-10">愛知県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約218.1万円の差があります。差のうち約100.4万円は賞与の差です（当サイト計算）。北海道（約89.1万円）と比べても、企業規模による差が大きい地域です。</p>

        <h2>産業別の年収（愛知県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、愛知県の値が公表されている主な産業を掲載しています（鉱業，採石業，砂利採取業は省略）。並び順は年収の目安の高い順です。</p>
        <p className="mb-10">
          最も高い電気・ガス・熱供給・水道業（約819.3万円）と、最も低い宿泊業，飲食サービス業（約395.6万円）では、年収の目安に約2.1倍の差があります。
          製造業は約601.1万円で、愛知県の産業計（約570.4万円）を上回っています。
        </p>

        <h2>製造業の業種別の年収（愛知県）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">製造業の業種（中分類）</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>残業時間（月）</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {mfgRows.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === "輸送用機械器具製造業" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{x.ot}時間</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※残業時間は同表の「超過実労働時間数」（月・時間）です。愛知県の産業計は13時間です。</p>
        <p className="mb-10">
          自動車産業を含む輸送用機械器具製造業の年収の目安は約662.4万円で、賞与は164.07万円と産業計（113.89万円）を約50.2万円上回っています。一方、残業時間は月21時間で、産業計の13時間より長い結果です。
          同じ製造業でも、食料品製造業（約457.8万円）とは約204.6万円の差があるため、製造業への転職では業種ごとの賞与と残業時間を比べて判断することをおすすめします。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "愛知" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約678.0万円）、2位は神奈川県（約592.1万円）です。東海地方の他の3県は、三重県（約516.6万円）、静岡県（約506.2万円）、岐阜県（約496.1万円）で、愛知県との差は約54〜74万円あります。
        </p>

        <h2>愛知県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,195円（令和8年10月1日から）", d: "前年度の1,140円から55円の引上げで、全国加重平均の1,177円を上回っています。愛知県の一般労働者の平均の所定内実労働時間（月163時間）で働いた場合、月額は約19.5万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.21倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍をやや上回っています。8月は1.18倍、9月は1.21倍で、令和7年10月（1.24倍）と比べると低い水準です。受理地別（求人を受け付けたハローワークの所在地別）では1.22倍です。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※出典：厚生労働省「一般職業紹介状況（令和8年10月分）」第6表-1・第6表-2（{CHECKED}公表）。</p>

        <h2>愛知県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、名古屋市と県内の他の地域の年収の差は、この調査からは分かりません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。愛知県では企業規模による差が大きいため、中小企業で働く方は企業規模別の値も参考にしてください。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-500man/" className="text-teal underline">年収500万円の手取り</Link>・<Link href="/knowledge/tedori-600man/" className="text-teal underline">年収600万円の手取り</Link>のページで確認できます。</li>
        </ul>

        <h2>愛知県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した愛知県の年収の目安は約570.4万円で、全国の104.5%、47都道府県中3位です。全国との差は賞与で大きく、製造業の中でも輸送用機械器具製造業は賞与の水準が高くなっています。一方、女性の年収の目安は全国とほぼ同じで、企業規模による差も大きい地域です。
          名古屋・東海エリアでの転職は<Link href="/area/nagoya/" className="text-teal underline">名古屋でおすすめの転職エージェント</Link>で解説しています。他の地域の水準は<Link href="/knowledge/hokkaido-heikin-nenshu/" className="text-teal underline">北海道の平均年収</Link>のページでも確認できます。若い世代の高年収の水準は<Link href="/knowledge/20dai-nenshu-700man/" className="text-teal underline">20代で年収700万円の人の割合</Link>で解説しています。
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
