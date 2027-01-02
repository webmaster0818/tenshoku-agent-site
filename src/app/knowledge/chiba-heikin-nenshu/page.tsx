import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/chiba-heikin-nenshu/" },
  title: "千葉県の平均年収は約534.9万円｜47都道府県中6位・月給は全国並みで賞与が低め・企業規模と年齢別の差【令和7年 賃金構造基本統計調査】",
  description:
    "千葉県の平均年収の目安は約534.9万円で、全国（約545.6万円）の98.1%、47都道府県中6位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。年齢×企業規模別の差、産業別の年収、東京都へ通勤・通学する人の数、最低賃金1,195円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "千葉県の平均年収は約534.9万円｜47都道府県中6位・企業規模と年齢別の差",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、千葉県の年収を全国・年齢・企業規模・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月15日";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const thc = "p-3 text-right";
const td0 = "p-3";

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
const CHB = { m: 371.4, b: 892.5, s: 339.1, age: 45.1, yrs: 12.9 };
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

// 都道府県別第1表（千葉）男女別（千円）。全国は参考表1の男女別の値
const sexRows = [
  { k: "男性", m: 409.8, b: 1026.4, nm: 410.0, nb: 1187.0, age: 46.0, yrs: 14.3 },
  { k: "女性", m: 306.1, b: 664.6, nm: 304.7, nb: 714.3, age: 43.4, yrs: 10.4 },
];
const sizeRows = [
  { k: "1,000人以上", m: 409.4, b: 1143.2, n: 42205 },
  { k: "100〜999人", m: 345.5, b: 817.2, n: 35162 },
  { k: "10〜99人", m: 344.7, b: 587.8, n: 26040 },
];
// 都道府県別第1表（千葉）年齢階級×企業規模・男女計 [きまって支給する現金給与額, 年間賞与]（千円）
const ageRows: { k: string; a: [number, number]; l: [number, number]; m: [number, number]; s: [number, number] }[] = [
  { k: "20〜24歳", a: [272.7, 395.0], l: [287.9, 452.0], m: [260.9, 383.3], s: [254.3, 280.1] },
  { k: "25〜29歳", a: [320.5, 729.6], l: [350.3, 858.3], m: [293.2, 669.4], s: [292.3, 506.9] },
  { k: "30〜34歳", a: [346.9, 825.8], l: [394.6, 1055.4], m: [307.3, 748.5], s: [319.6, 552.0] },
  { k: "35〜39歳", a: [374.4, 931.7], l: [413.4, 1182.5], m: [342.8, 819.7], s: [352.2, 665.2] },
  { k: "40〜44歳", a: [388.0, 985.6], l: [421.9, 1288.1], m: [365.8, 876.4], s: [362.6, 617.0] },
  { k: "45〜49歳", a: [404.5, 1103.4], l: [449.6, 1368.8], m: [372.0, 1017.8], s: [366.6, 737.7] },
  { k: "50〜54歳", a: [409.6, 1087.7], l: [450.7, 1415.8], m: [391.1, 1012.1], s: [377.1, 726.5] },
  { k: "55〜59歳", a: [434.6, 1173.4], l: [505.8, 1705.2], m: [400.2, 1025.6], s: [378.7, 620.9] },
  { k: "60〜64歳", a: [356.2, 751.8], l: [370.9, 952.4], m: [340.3, 730.2], s: [355.9, 508.5] },
];
const av = (x: [number, number]) => annual(x[0], x[1]);

// 都道府県別第1表（千葉）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "学術研究，専門・技術サービス業", m: 471.4, b: 1813.9, age: 42.7, n: 2587 },
  { k: "電気・ガス・熱供給・水道業", m: 483.2, b: 922.6, age: 45.2, n: 407 },
  { k: "建設業", m: 431.2, b: 1126.3, age: 44.6, n: 8179 },
  { k: "情報通信業", m: 403.6, b: 1377.3, age: 44.3, n: 1956 },
  { k: "金融業，保険業", m: 398.8, b: 1383.0, age: 44.0, n: 2534 },
  { k: "教育，学習支援業", m: 408.7, b: 1168.1, age: 44.1, n: 2901 },
  { k: "製造業", m: 372.6, b: 1030.6, age: 44.8, n: 17210 },
  { k: "医療，福祉", m: 383.5, b: 822.8, age: 43.0, n: 19451 },
  { k: "不動産業，物品賃貸業", m: 361.9, b: 1042.9, age: 44.2, n: 1571 },
  { k: "運輸業，郵便業", m: 387.3, b: 632.6, age: 49.7, n: 13880 },
  { k: "複合サービス事業", m: 345.5, b: 1013.5, age: 44.8, n: 701 },
  { k: "卸売業，小売業", m: 348.4, b: 935.6, age: 44.8, n: 15482 },
  { k: "生活関連サービス業，娯楽業", m: 308.9, b: 584.1, age: 39.9, n: 3773 },
  { k: "サービス業（他に分類されないもの）", m: 303.1, b: 579.9, age: 47.5, n: 9894 },
  { k: "宿泊業，飲食サービス業", m: 297.0, b: 369.5, age: 44.1, n: 2833 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 103406;
const share = (v: number) => `${((v / TOTAL_N) * 100).toFixed(1)}%`;

// 千葉県と埼玉県の産業別の比較（両県の第1表・千円）
const versus = [
  { k: "医療，福祉", m: 383.5, b: 822.8, sm: 333.6, sb: 610.1 },
  { k: "うち医療業", m: 444.9, b: 940.0, sm: 366.6, sb: 671.5 },
  { k: "運輸業，郵便業", m: 387.3, b: 632.6, sm: 339.8, sb: 525.4 },
  { k: "製造業", m: 372.6, b: 1030.6, sm: 349.2, sb: 952.6 },
  { k: "卸売業，小売業", m: 348.4, b: 935.6, sm: 355.9, sb: 909.8 },
];
const mfgRows = [
  { k: "食料品製造業", m: 293.1, b: 407.2, n: 3800 },
  { k: "鉄鋼業", m: 436.3, b: 1695.4, n: 2294 },
  { k: "化学工業", m: 439.0, b: 1179.9, n: 1806 },
  { k: "金属製品製造業", m: 371.5, b: 955.5, n: 1599 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const rank = ranked.findIndex((x) => x.p === "千葉") + 1;
const CHB_A = annual(CHB.m, CHB.b);
const NATION_A = annual(NATION.m, NATION.b);

const faqData = [
  {
    q: "千葉県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約534.9万円です（きまって支給する現金給与額37.14万円×12か月＋年間賞与89.25万円）。全国の約545.6万円より約10.6万円低く、47都道府県中6位です。",
  },
  {
    q: "千葉県に住んで東京都で働く人の年収も含まれますか？",
    a: "含まれません。都道府県別の値は事業所の所在地で集計されているため、千葉県に住んで東京都の事業所に通勤する人の賃金は東京都の値に入ります。令和2年国勢調査では、千葉県から東京都へ通勤・通学する人は842,450人です（不詳補完値・東京都の集計）。",
  },
  {
    q: "千葉県で年収が高い産業はどこですか？",
    a: "同じ調査の千葉県の産業別の値から算出すると、学術研究，専門・技術サービス業（約747.1万円）、電気・ガス・熱供給・水道業（約672.1万円）、建設業（約630.1万円）、情報通信業（約622.1万円）が上位です。製造業は約550.2万円で、業種別では鉄鋼業が約693.1万円、化学工業が約644.8万円です。",
  },
  {
    q: "千葉県の20代・30代の平均年収はいくらですか？",
    a: "同じ方法で算出すると、20〜24歳は約366.7万円、25〜29歳は約457.6万円、30〜34歳は約498.9万円、35〜39歳は約542.4万円です。25〜29歳では、従業員1,000人以上の企業（約506.2万円）と10〜99人の企業（約401.5万円）で約104.7万円の差があります。",
  },
  {
    q: "千葉県の最低賃金はいくらですか？",
    a: "令和8年度の千葉県の最低賃金は時間額1,195円で、発効日は令和8年10月1日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,140円から55円の引上げで、全国加重平均の1,177円を上回っています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};
const sources = [
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4" },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（埼玉・千葉）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421172&fileKind=4" },
  { label: "東京都「令和2年国勢調査 従業地・通学地による人口・就業状態等集計結果」概要 表19", url: "https://www.toukei.metro.tokyo.lg.jp/tyukanj/2020/tj20gaiyou.pdf" },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）」第6表-1・第6表-2", url: "https://www.mhlw.go.jp/content/11602000/001771926.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "千葉県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            千葉県の平均年収は約534.9万円｜47都道府県中6位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(CHB_A), l: "千葉県の年収の目安（当サイト算出）" },
              { v: `${rank}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: `${((CHB_A / NATION_A) * 100).toFixed(1)}%`, l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.29倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出した千葉県の<strong>年収の目安は約534.9万円</strong>で、47都道府県中6位です。
            月給（きまって支給する現金給与額）は37.14万円で全国の37.05万円とほぼ同じですが、年間賞与が89.25万円と全国より約11.7万円少なく、年収では全国を約10.6万円下回ります。
            県内では企業規模による差が大きく、従業員1,000人以上の企業は約605.6万円、10〜99人の企業は約472.4万円です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。残業代を含み、所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>千葉県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">千葉県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className={td0}>年収の目安（当サイト算出）</td><td className={thc}>{man(CHB_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className={td0}>月給（きまって支給する現金給与額）</td><td className={thc}>37.14万円</td><td className={thc}>37.05万円</td></tr>
              <tr className="border-b border-gray-100"><td className={td0}>うち所定内給与額</td><td className={thc}>33.91万円</td><td className={thc}>34.06万円</td></tr>
              <tr className="border-b border-gray-100"><td className={td0}>年間賞与その他特別給与額</td><td className={thc}>89.25万円</td><td className={thc}>100.96万円</td></tr>
              <tr className="border-b border-gray-100"><td className={td0}>平均年齢</td><td className={thc}>{CHB.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className={td0}>平均勤続年数</td><td className={thc}>{CHB.yrs}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          所定内給与額は全国よりわずかに低く、残業代などを含めた月給では全国をわずかに上回ります。全国との年収の差は、ほぼ賞与の差によるものです（賞与は全国の88.4%・当サイト計算）。
          千葉県の求人を比べるときは、月給だけでなく賞与の支給月数や前年の実績も確認すると、年収の差を見落としにくくなります。
        </p>

        <h2>年齢×企業規模別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">企業規模計</th>
                <th className="p-3 text-right">1,000人以上</th>
                <th className="p-3 text-right">100〜999人</th>
                <th className="p-3 text-right">10〜99人</th>
                <th className="p-3 text-right rounded-tr-lg">1,000人以上と10〜99人の差</th>
              </tr>
            </thead>
            <tbody>
              {ageRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(av(x.a))}</td>
                  <td className={thc}>{man(av(x.l))}</td>
                  <td className={thc}>{man(av(x.m))}</td>
                  <td className={thc}>{man(av(x.s))}</td>
                  <td className={thc}>{man(av(x.l) - av(x.s))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          企業規模による差は20〜24歳で約57.5万円ですが、30〜34歳で約140.3万円、55〜59歳では約261.0万円に広がります（当サイト計算）。
          10〜99人の企業では50〜54歳の約525.2万円が最も高く、35歳以降の伸びは緩やかです。1,000人以上の企業では55〜59歳の約777.5万円まで上がり続けます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模（常用労働者数）</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          100〜999人と10〜99人の企業では、月給はほぼ同じ（34万円台）で、年収の差約23.9万円のほとんどが賞与の差です。千葉県の一般労働者（集計対象）のうち、1,000人以上の企業で働く人は{share(42205)}、10〜99人の企業で働く人は{share(26040)}です（当サイト計算）。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">千葉県の年収の目安</th>
                <th className="p-3 text-right">全国の年収の目安</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">平均勤続年数</th>
              </tr>
            </thead>
            <tbody>
              {sexRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                  <td className={thc}>{man(annual(x.nm, x.nb))}</td>
                  <td className={thc}>{x.age.toFixed(1)}歳</td>
                  <td className={thc}>{x.yrs}年</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">千葉県の女性の年収の目安は男性の73.0%です（当サイト計算）。全国との差は男性が約16.3万円、女性が約3.3万円で、男性の賞与が全国より約16.1万円少ないことが主な要因です。</p>

        <h2>産業別の年収（千葉県）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {indRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{x.age.toFixed(1)}歳</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※産業大分類のうち、集計対象が約480人の鉱業，採石業，砂利採取業を除いて掲載しています。電気・ガス・熱供給・水道業は集計対象の労働者数が約4,070人と少ないため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          働く人が多いのは、医療，福祉（{share(19451)}）、製造業（{share(17210)}）、卸売業，小売業（{share(15482)}）、運輸業，郵便業（{share(13880)}）の順です。
          運輸業，郵便業は超過実労働時間が月24時間と、千葉県の産業計（月12時間）の2倍で、月給に占める残業代の割合が高い産業です。年収を比べる際は労働時間もあわせて確認してください。
        </p>

        <h3>千葉県と埼玉県の産業別の比較</h3>
        <p>年収の目安が近い<Link href="/knowledge/saitama-heikin-nenshu/" className="text-teal underline">埼玉県</Link>（約513.6万円）と、働く人の多い産業で比べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className="p-3 text-right">千葉県</th>
                <th className="p-3 text-right">埼玉県</th>
                <th className="p-3 text-right rounded-tr-lg">千葉県−埼玉県</th>
              </tr>
            </thead>
            <tbody>
              {versus.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                  <td className={thc}>{man(annual(x.sm, x.sb))}</td>
                  <td className={thc}>{man(annual(x.m, x.b) - annual(x.sm, x.sb))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          医療，福祉は千葉県が約81.2万円、運輸業，郵便業は約67.7万円高く、この2つの産業の差が、県全体の差につながっていると考えられます。一方、卸売業，小売業は埼玉県のほうが約6.4万円高くなっています（当サイト計算）。
        </p>

        <h3>製造業の主な業種の年収</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">集計対象の労働者数</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {mfgRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className={td0}>{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{(x.n * 10).toLocaleString("ja-JP")}人</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約15,000人以上の業種です。労働者数は調査の推計値（十人単位）を人に換算しています。</p>
        <p className="mb-10">鉄鋼業は賞与が約169.5万円と高く、年収の目安は約693.1万円です。製造業で最も人数の多い食料品製造業（約392.4万円）とは約300.7万円の差があり、同じ製造業でも業種によって水準が大きく異なります。</p>

        <h2>東京都へ通勤・通学する人は約84万人</h2>
        <p className="mb-10">
          令和2年国勢調査をもとにした東京都の集計では、千葉県から東京都へ通勤・通学する人は842,450人で、東京都への流入人口の25.1%を占めます。反対に、東京都から千葉県へ通勤・通学する人は113,931人です（いずれも不詳補完値）。
          東京都内の事業所の年収の目安は約678.0万円で、千葉県内の事業所より約143.1万円高くなっています。このページの千葉県の値は県内の事業所で働く人の平均で、都内に通勤する人の賃金は含まれないため、<strong>千葉県に住む人の平均年収とは異なります</strong>。
        </p>

        <h2>47都道府県の年収の目安と順位</h2>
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "千葉" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
        <p className="mb-10">1位は東京都（約678.0万円）、47位は青森県（約400.8万円）です。千葉県は5位の兵庫県（約545.5万円）と7位の滋賀県（約533.7万円）の間に位置しています。</p>

        <h2>千葉県の最低賃金と求人の状況</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>最低賃金は時間額1,195円（令和8年10月1日発効）で、前年度から55円（4.8%）の引上げです。千葉県の平均の所定内実労働時間（月162時間）で働いた場合、月額は約19.4万円です（当サイト計算）。</li>
          <li>有効求人倍率（令和8年10月・季節調整値）は、勤務地で集計した就業地別が1.29倍、ハローワークの所在地で集計した受理地別が1.00倍です。就業地別は埼玉県1.14倍・東京都1.07倍・神奈川県1.02倍を上回っています。</li>
          <li>賃金構造基本統計調査には市町村別の表がないため、千葉市・船橋市・柏市など地域ごとの差は、この調査からは分かりません。</li>
          <li>同じ方法で算出した<Link href="/knowledge/shizuoka-heikin-nenshu/" className="text-teal underline">静岡県の平均年収</Link>は約506.2万円です。</li>
          <li>手取りの目安は<Link href="/knowledge/tedori-550man/" className="text-teal underline">年収550万円の手取り</Link>・<Link href="/knowledge/gesshu-37man-tedori/" className="text-teal underline">月収37万円の手取り</Link>で確認できます。</li>
        </ul>

        <h2>千葉県の平均年収 よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          千葉県の年収の目安は約534.9万円で、月給は全国並み、賞与は全国より少なめです。県内では企業規模による差が年齢とともに広がり、東京都内の事業所との差もあります。
          転職で年収を上げたい場合は、企業規模・産業・勤務地の条件を分けて比べることが大切です。県内の求人の件数と年収は<Link href="/knowledge/chiba-agent/" className="text-teal underline">千葉の転職エージェント</Link>、通勤圏の求人は<Link href="/area/tokyo/" className="text-teal underline">東京の転職エージェント</Link>、賃金が上がった人の割合は<Link href="/knowledge/tenshoku-nenshu-agaru/" className="text-teal underline">転職で年収は上がるのか</Link>で確認できます。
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
