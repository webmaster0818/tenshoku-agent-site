import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nagano-heikin-nenshu/" },
  title: "長野県の平均年収は約491.7万円｜47都道府県中23位・男女別・年齢別・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "長野県の平均年収の目安は約491.7万円で、全国の90.1%、47都道府県中23位です（令和7年 賃金構造基本統計調査から当サイト算出）。隣接8県との比較、男女別・年齢別・産業別の年収、最低賃金1,117円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "長野県の平均年収は約491.7万円｜47都道府県中23位・男女別・年齢別・産業別",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、長野県の年収を全国・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月6日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const NGN_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421176&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const NGN = { m: 334.8, b: 899.3, s: 308.9, age: 45.7, yrs: 13.4 };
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
const jobRatio: Record<string, number> = { 新潟: 1.44, 富山: 1.68, 群馬: 1.46, 埼玉: 1.14, 山梨: 1.76, 長野: 1.44, 岐阜: 1.48, 静岡: 1.23, 愛知: 1.21 };

// 都道府県別第1表（長野）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 369.4, b: 1041.5, nm: 410.0, nb: 1187.0, age: 45.7, yrs: 14.7 },
  { k: "女性", m: 276.4, b: 658.7, nm: 304.7, nb: 714.3, age: 45.6, yrs: 11.3 },
];
const sizeRows = [
  { k: "1,000人以上", m: 384.2, b: 1174.7 },
  { k: "100〜999人", m: 324.1, b: 920.8 },
  { k: "10〜99人", m: 312.2, b: 673.0 },
];

// 都道府県別第1表（長野）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 254.7, b: 448.9 },
  { k: "25〜29歳", m: 292.4, b: 772.1 },
  { k: "30〜34歳", m: 310.2, b: 808.6 },
  { k: "35〜39歳", m: 336.2, b: 967.0 },
  { k: "40〜44歳", m: 363.6, b: 1056.1 },
  { k: "45〜49歳", m: 363.5, b: 1048.8 },
  { k: "50〜54歳", m: 374.8, b: 1116.1 },
  { k: "55〜59歳", m: 373.4, b: 1091.6 },
  { k: "60〜64歳", m: 308.9, b: 706.0 },
];

// 都道府県別第1表（長野）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "電気・ガス・熱供給・水道業", m: 493.3, b: 1324.5, age: 43.0, n: 207 },
  { k: "金融業，保険業", m: 394.4, b: 1300.3, age: 45.0, n: 1088 },
  { k: "学術研究，専門・技術サービス業", m: 383.9, b: 1309.3, age: 45.7, n: 1123 },
  { k: "建設業", m: 398.4, b: 1040.3, age: 45.8, n: 3004 },
  { k: "情報通信業", m: 367.3, b: 1177.1, age: 42.0, n: 860 },
  { k: "教育，学習支援業", m: 361.6, b: 977.8, age: 44.8, n: 771 },
  { k: "製造業", m: 327.0, b: 1013.4, age: 45.5, n: 14730 },
  { k: "卸売業，小売業", m: 323.3, b: 991.1, age: 45.5, n: 4869 },
  { k: "医療，福祉", m: 338.7, b: 760.6, age: 44.5, n: 6426 },
  { k: "複合サービス事業", m: 321.8, b: 946.6, age: 44.2, n: 700 },
  { k: "不動産業，物品賃貸業", m: 323.0, b: 892.5, age: 46.1, n: 291 },
  { k: "運輸業，郵便業", m: 341.4, b: 659.4, age: 49.7, n: 2287 },
  { k: "サービス業（他に分類されないもの）", m: 282.5, b: 477.3, age: 48.7, n: 2687 },
  { k: "宿泊業，飲食サービス業", m: 293.6, b: 311.1, age: 44.2, n: 1446 },
  { k: "生活関連サービス業，娯楽業", m: 280.2, b: 383.4, age: 45.3, n: 854 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

// 都道府県別第1表（長野）製造業の中分類（集計対象の労働者数が約5,000人以上の業種・千円）
const mfgRows = [
  { k: "食料品製造業", m: 263.3, b: 567.8, n: 1957 },
  { k: "生産用機械器具製造業", m: 331.3, b: 1040.0, n: 1629 },
  { k: "電子部品・デバイス・電子回路製造業", m: 341.3, b: 1153.0, n: 1473 },
  { k: "情報通信機械器具製造業", m: 390.3, b: 1493.3, n: 1391 },
  { k: "電気機械器具製造業", m: 342.8, b: 1185.8, n: 1318 },
  { k: "金属製品製造業", m: 326.1, b: 828.7, n: 1185 },
  { k: "はん用機械器具製造業", m: 357.7, b: 1383.2, n: 1109 },
  { k: "輸送用機械器具製造業", m: 306.7, b: 1177.9, n: 1078 },
  { k: "業務用機械器具製造業", m: 345.8, b: 1065.9, n: 738 },
  { k: "プラスチック製品製造業", m: 294.6, b: 651.3, n: 589 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 41360;

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const ngnRank = ranked.findIndex((x) => x.p === "長野") + 1;
const NGN_A = annual(NGN.m, NGN.b);
const NATION_A = annual(NATION.m, NATION.b);
const neighbors = ["新潟", "富山", "群馬", "埼玉", "山梨", "長野", "岐阜", "静岡", "愛知"]
  .map((p) => {
    const i = ranked.findIndex((x) => x.p === p);
    return { ...ranked[i], rank: i + 1 };
  })
  .sort((a, z) => a.rank - z.rank);

const faqData = [
  {
    q: "長野県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約491.7万円です（きまって支給する現金給与額33.48万円×12か月＋年間賞与89.93万円）。全国の約545.6万円より約53.9万円低く、47都道府県中23位です。",
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。パートタイムの方や従業員9人以下の事業所の方は含まれていません。",
  },
  {
    q: "長野県は周辺の県と比べて年収が高いほうですか？",
    a: "長野県と接する8県と同じ方法で比べると、愛知県（約570.4万円・3位）、埼玉県（約513.6万円・12位）、山梨県（約510.3万円・14位）、静岡県（約506.2万円・15位）、岐阜県（約496.1万円・21位）、群馬県（約494.5万円・22位）が長野県より高く、富山県（約483.4万円・26位）と新潟県（約462.7万円・31位）が低い結果です。長野県は9県の中で7番目ですが、岐阜県・群馬県との差は5万円以内です。",
  },
  {
    q: "長野県で年収が高い産業はどこですか？",
    a: "同じ調査の長野県の産業別の値から算出すると、電気・ガス・熱供給・水道業（約724.4万円）、金融業，保険業（約603.3万円）、学術研究，専門・技術サービス業（約591.6万円）、建設業（約582.1万円）が上位です。集計対象の労働者の約35.6%を占める製造業は約493.7万円で、県全体（約491.7万円）とほぼ同じ水準です。",
  },
  {
    q: "長野県の最低賃金はいくらですか？",
    a: "令和8年度の長野県の最低賃金は時間額1,117円で、発効日は令和8年10月2日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,061円から56円の引上げで、全国加重平均の1,177円を下回っています。",
  },
  {
    q: "長野県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、長野県の有効求人倍率（就業地別・季節調整値）は1.44倍で、全国の1.19倍を上回っています。受理地別（季節調整値）では1.31倍です。令和7年10月の1.38倍から、1年間で0.06ポイント上がっています。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（山梨・長野）", url: NGN_URL },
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "長野県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            長野県の平均年収は約491.7万円｜47都道府県中23位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(NGN_A), l: "長野県の年収の目安（当サイト算出）" },
              { v: `${ngnRank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((NGN_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.44倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、長野県の一般労働者のきまって支給する現金給与額は月33.48万円、年間賞与その他特別給与額は89.93万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約491.7万円</strong>で、全国より約53.9万円低く、47都道府県中23位とほぼ中位です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            集計対象の一般労働者の約35.6%が製造業で働いており、情報通信機械器具製造業（約617.7万円）やはん用機械器具製造業（約567.6万円）など、機械・電子系の業種は県全体を大きく上回ります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>長野県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>長野県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(NGN_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(NGN.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(NGN.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(NGN.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{NGN.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{NGN.yrs.toFixed(1)}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の90.4%、賞与は89.1%です（当サイト計算）。年収の差約53.9万円のうち、約11.0万円が賞与の差、残りの約42.8万円が月給の差によるものです。
          平均年齢は全国より1.3歳高く、平均勤続年数は0.7年長い結果です。
        </p>

        <h2>隣接8県との比較</h2>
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "長野" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
        <p className="text-xs text-text-muted mb-4">※長野県と県境を接する8県（新潟・富山・群馬・埼玉・山梨・岐阜・静岡・愛知）を掲載しています。有効求人倍率は令和8年10月・就業地別・季節調整値（一般職業紹介状況 第6表-1）。年収の目安と順位は参考表1から当サイトが算出しています。</p>
        <p className="mb-10">
          長野県の年収の目安は、愛知県より約78.7万円、山梨県より約18.6万円低く、岐阜県（約496.1万円）・群馬県（約494.5万円）とは5万円以内の差です。富山県より約8.3万円、新潟県より約29.0万円高い水準です（当サイト計算）。
          有効求人倍率は1.44倍で、山梨県（1.76倍）・富山県（1.68倍）・岐阜県（1.48倍）・群馬県（1.46倍）に次ぎ、新潟県と同じ値です。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>長野県の年収の目安</th>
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
          長野県の女性の年収の目安は男性の72.6%です（当サイト計算）。全国との差は男性が約63.3万円、女性が約39.5万円です。
          集計対象の一般労働者のうち女性は約37.2%で、女性の平均勤続年数（11.3年）は男性（14.7年）より3.4年短くなっています。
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
          長野県（男女計）では、年収の目安は50〜54歳の約561.4万円が最も高く、25〜29歳の約428.1万円から約1.31倍になります。40〜44歳（約541.9万円）と45〜49歳（約541.1万円）はほぼ同じで、60〜64歳では約441.3万円に下がります。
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
          長野県では、従業員1,000人以上の企業と10〜99人の企業で、年収の目安に約136.6万円の差があります。差のうち約50.2万円は賞与の差です（当サイト計算）。
          1,000人以上の企業の年収の目安（約578.5万円）は、全国の企業規模計（約545.6万円）を約32.9万円上回ります。集計対象の一般労働者のうち、1,000人以上の企業で働く人は約24.5%、10〜99人の企業で働く人は約33.8%です。
        </p>

        <h2>産業別の年収（長野県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、長野県の値が公表されている主な産業を掲載しています（集計対象の労働者が約160人の鉱業，採石業，砂利採取業は除いています）。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約2,070人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          長野県の一般労働者（集計対象）のうち、製造業で働く人は{((14730 / TOTAL_N) * 100).toFixed(1)}%、医療，福祉は{((6426 / TOTAL_N) * 100).toFixed(1)}%で、製造業の割合が特に高くなっています（当サイト計算）。
          製造業の年収の目安は約493.7万円、医療，福祉は約482.5万円で、いずれも県全体（約491.7万円）に近い水準です。医療，福祉のうち医療業は約548.3万円、情報通信業のうち情報サービス業は約575.7万円です。
          低いのは生活関連サービス業，娯楽業（約374.6万円）、宿泊業，飲食サービス業（約383.4万円）、サービス業（他に分類されないもの）（約386.7万円）で、賞与が31万〜48万円程度にとどまることが主な要因です。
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
          長野県で最も年収の目安が高い製造業の業種は情報通信機械器具製造業（約617.7万円）で、賞与が約149.3万円と全国平均（約101.0万円）を大きく上回ります。はん用機械器具製造業（約567.6万円）、電気機械器具製造業（約529.9万円）、電子部品・デバイス・電子回路製造業（約524.9万円）も県全体を30万円以上上回り、機械・電子系の業種が上位に並びます。
          集計対象の労働者数が最も多い食料品製造業（約19,570人）は約372.7万円で、同じ製造業でも業種による差は約245万円あります。掲載基準に満たない業種では、化学工業（約1,280人）が約569.5万円、鉄鋼業（約1,840人）が約506.3万円です。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "長野" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。長野県は22位の群馬県（約494.5万円）と24位の石川県（約485.8万円）の間に位置しています。
        </p>

        <h2>長野県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,117円（令和8年度・発効日 令和8年10月2日）", d: "前年度の1,061円から56円（5.3%）の引上げで、全国加重平均の1,177円を下回っています。長野県の一般労働者の平均の所定内実労働時間（月164時間）で働いた場合、月額は約18.3万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.44倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍を上回っています。ハローワークの所在地で集計した受理地別（季節調整値）では1.31倍です。令和7年10月の1.38倍から、1年間で0.06ポイント上がっています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>長野県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、長野市・松本市・上田市・諏訪地域など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-480man/" className="text-teal underline">年収480万円の手取り</Link>・<Link href="/knowledge/tedori-500man/" className="text-teal underline">年収500万円の手取り</Link>のページで確認できます。</li>
          <li>他の地域の水準は<Link href="/knowledge/gunma-heikin-nenshu/" className="text-teal underline">群馬県の平均年収</Link>・<Link href="/knowledge/aichi-heikin-nenshu/" className="text-teal underline">愛知県の平均年収</Link>・<Link href="/knowledge/yamagata-heikin-nenshu/" className="text-teal underline">山形県の平均年収</Link>のページでも同じ方法で算出しています。</li>
          <li>首都圏の企業に長野県から勤める働き方を検討する場合は、<Link href="/knowledge/telework-demerit/" className="text-teal underline">テレワークのデメリット</Link>も確認しておくと判断しやすくなります。</li>
        </ul>

        <h2>長野県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した長野県の年収の目安は約491.7万円で、全国の90.1%、47都道府県中23位です。製造業で働く人の割合が高く、情報通信機械器具製造業やはん用機械器具製造業など機械・電子系の業種、従業員1,000人以上の企業では全国平均を上回る水準があります。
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
