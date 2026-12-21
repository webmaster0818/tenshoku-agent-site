import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/hyogo-heikin-nenshu/" },
  title: "兵庫県の平均年収は約545.5万円｜47都道府県中5位・大阪府との年齢別の差・産業別【令和7年 賃金構造基本統計調査】",
  description:
    "兵庫県の平均年収の目安は約545.5万円で、全国（約545.6万円）とほぼ同じ水準、47都道府県中5位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。大阪府との年齢別の差、近畿2府4県の比較、産業別・製造業の業種別の年収、最低賃金1,172円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "兵庫県の平均年収は約545.5万円｜47都道府県中5位・大阪府との年齢別の差",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、兵庫県の年収を全国・大阪府・男女・年齢・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月13日";
const PREF_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4";
const KNK_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421180&fileKind=4";
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const JOB_URL = "https://www.mhlw.go.jp/content/11602000/001771926.pdf";

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const pc = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

// 令和7年 賃金構造基本統計調査 参考表1（一般労働者・男女計・企業規模計10人以上）m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）
const NATION = { m: 370.5, b: 1009.6, s: 340.6, age: 44.4, yrs: 12.7 };
// 都道府県別第1表（兵庫）産業計・男女計・企業規模計
const HYG = { m: 369.1, b: 1026.0, s: 334.9, age: 44.9, yrs: 12.9 };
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
const prefName = (p: string) => (p === "東京" ? "東京都" : p === "大阪" || p === "京都" ? `${p}府` : p === "北海道" ? p : `${p}県`);

// 都道府県別第1表（兵庫・大阪）男女別（千円）。全国は同調査の男女別の値
const sexRows = [
  { k: "男性", m: 408.9, b: 1212.1, om: 413.2, ob: 1163.1, nm: 410.0, nb: 1187.0, age: 45.0, yrs: 14.2 },
  { k: "女性", m: 297.8, b: 692.3, om: 318.2, ob: 705.3, nm: 304.7, nb: 714.3, age: 44.8, yrs: 10.6 },
];
// 都道府県別第1表（兵庫・大阪）企業規模別・男女計（千円）
const sizeRows = [
  { k: "1,000人以上", m: 417.8, b: 1398.4, om: 412.3, ob: 1273.7 },
  { k: "100〜999人", m: 368.5, b: 970.3, om: 367.8, ob: 952.4 },
  { k: "10〜99人", m: 321.5, b: 735.2, om: 343.9, ob: 677.7 },
];
// 都道府県別第1表（兵庫・大阪）年齢階級別・男女計（千円）
const ageRows = [
  { k: "20〜24歳", m: 269.2, b: 421.5, om: 272.2, ob: 340.1 },
  { k: "25〜29歳", m: 306.6, b: 702.6, om: 316.7, ob: 663.1 },
  { k: "30〜34歳", m: 344.5, b: 918.5, om: 343.8, ob: 822.0 },
  { k: "35〜39歳", m: 377.4, b: 1118.6, om: 383.5, ob: 988.4 },
  { k: "40〜44歳", m: 398.8, b: 1185.6, om: 398.8, ob: 1139.9 },
  { k: "45〜49歳", m: 406.8, b: 1280.4, om: 417.5, ob: 1209.4 },
  { k: "50〜54歳", m: 409.8, b: 1263.8, om: 426.6, ob: 1310.6 },
  { k: "55〜59歳", m: 419.7, b: 1270.6, om: 437.4, ob: 1402.9 },
  { k: "60〜64歳", m: 338.8, b: 879.8, om: 371.6, ob: 953.5 },
].map((x) => ({ ...x, h: annual(x.m, x.b), o: annual(x.om, x.ob) }));
const hyogoHigher = ageRows.filter((x) => x.h > x.o);

// 都道府県別第1表（兵庫）産業別・男女計（千円）。n=労働者数（十人）
const indRows = [
  { k: "学術研究，専門・技術サービス業", m: 454.4, b: 1577.9, age: 43.3, n: 3846 },
  { k: "情報通信業", m: 400.5, b: 1682.8, age: 39.3, n: 2221 },
  { k: "電気・ガス・熱供給・水道業", m: 406.1, b: 1710.2, age: 44.9, n: 230 },
  { k: "教育，学習支援業", m: 419.3, b: 1511.6, age: 44.8, n: 3190 },
  { k: "金融業，保険業", m: 409.5, b: 1350.2, age: 43.9, n: 2589 },
  { k: "製造業", m: 391.3, b: 1362.9, age: 43.7, n: 28191 },
  { k: "建設業", m: 415.7, b: 1112.2, age: 45.9, n: 5134 },
  { k: "不動産業，物品賃貸業", m: 364.7, b: 1155.9, age: 44.2, n: 1630 },
  { k: "卸売業，小売業", m: 347.2, b: 884.5, age: 45.1, n: 12541 },
  { k: "運輸業，郵便業", m: 383.9, b: 789.9, age: 47.5, n: 10297 },
  { k: "複合サービス事業", m: 329.9, b: 1170.2, age: 43.9, n: 787 },
  { k: "医療，福祉", m: 327.2, b: 703.0, age: 45.7, n: 17309 },
  { k: "サービス業（他に分類されないもの）", m: 324.3, b: 551.8, age: 47.0, n: 8464 },
  { k: "生活関連サービス業，娯楽業", m: 296.9, b: 385.3, age: 43.6, n: 1662 },
  { k: "宿泊業，飲食サービス業", m: 304.8, b: 381.7, age: 42.9, n: 2351 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));
const TOTAL_N = 100454;
const ind = (k: string) => indRows.find((x) => x.k === k)!;

// 都道府県別第1表（兵庫）製造業の中分類（集計対象の労働者数が約15,000人以上の業種・千円）
const mfgRows = [
  { k: "はん用機械器具製造業", m: 463.6, b: 1927.4, n: 3911 },
  { k: "食料品製造業", m: 309.2, b: 671.2, n: 3179 },
  { k: "輸送用機械器具製造業", m: 414.7, b: 1398.5, n: 3121 },
  { k: "電気機械器具製造業", m: 356.1, b: 1186.7, n: 2501 },
  { k: "生産用機械器具製造業", m: 466.0, b: 1803.8, n: 2083 },
  { k: "鉄鋼業", m: 440.3, b: 1732.8, n: 1881 },
  { k: "金属製品製造業", m: 303.7, b: 909.6, n: 1755 },
  { k: "化学工業", m: 413.2, b: 1550.8, n: 1671 },
].sort((a, z) => annual(z.m, z.b) - annual(a.m, a.b));

const ranked = prefs.map((x) => ({ ...x, a: annual(x.m, x.b) })).sort((a, z) => z.a - a.a);
const rankOf = (p: string) => ranked.findIndex((x) => x.p === p) + 1;
const HYG_A = annual(HYG.m, HYG.b);
const NATION_A = annual(NATION.m, NATION.b);
const OSK = ranked.find((x) => x.p === "大阪")!;
const kinki = ["大阪", "兵庫", "滋賀", "京都", "奈良", "和歌山"]
  .map((p) => ({ ...ranked.find((x) => x.p === p)!, rank: rankOf(p) }))
  .sort((a, z) => a.rank - z.rank);
const mfg = ind("製造業");
const a20 = ageRows[0];
const a55 = ageRows[7];

const faqData = [
  {
    q: "兵庫県の平均年収はいくらですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の都道府県別の結果から当サイトが算出した年収の目安は、約${man(HYG_A)}です（きまって支給する現金給与額36.91万円×12か月＋年間賞与102.60万円）。全国の約${man(NATION_A)}とほぼ同じ水準で、47都道府県中${rankOf("兵庫")}位です。`,
  },
  {
    q: "この年収はどのような人を対象にした値ですか？",
    a: "兵庫県内の常用労働者10人以上の民営事業所などで働く一般労働者（短時間労働者を除く）の平均です。都道府県別の値は事業所の所在地で集計されているため、兵庫県に住んで大阪府の事業所に通勤している人は大阪府の値に含まれます。きまって支給する現金給与額には残業代などの超過労働給与が含まれ、所得税・社会保険料を引く前の額面です。",
  },
  {
    q: "兵庫県と大阪府の年収はどのくらい違いますか？",
    a: `同じ方法で算出すると、大阪府は約${man(OSK.a)}、兵庫県は約${man(HYG_A)}で、差は約${man(OSK.a - HYG_A)}です。月給は大阪府が高い一方、年間賞与は兵庫県が約${man(HYG.b - OSK.b)}多くなっています。年齢別では、20〜24歳と30〜44歳で兵庫県が大阪府を上回り、45歳以上では大阪府が上回ります。`,
  },
  {
    q: "兵庫県で年収が高い産業はどこですか？",
    a: `同じ調査の兵庫県の産業別の値から算出すると、${indRows.slice(0, 3).map((x) => `${x.k}（約${man(annual(x.m, x.b))}）`).join("、")}が上位です。労働者数が最も多い製造業は約${man(annual(mfg.m, mfg.b))}で、県全体の平均を上回ります。製造業の中では、はん用機械器具・生産用機械器具・鉄鋼業が700万円を超えます。`,
  },
  {
    q: "兵庫県の最低賃金はいくらですか？",
    a: "令和8年度の兵庫県の最低賃金は時間額1,172円で、発効日は令和8年10月1日です（厚生労働省 令和8年度 地域別最低賃金 全国一覧）。前年度の1,116円から56円の引上げで、全国加重平均の1,177円をわずかに下回ります。大阪府は1,231円です。",
  },
  {
    q: "兵庫県の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、兵庫県の有効求人倍率（就業地別・季節調整値）は1.06倍で、全国の1.19倍を下回っています。受理地別（季節調整値）では0.92倍です。",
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
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（大阪・兵庫）", url: KNK_URL },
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "兵庫県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            兵庫県の平均年収は約545.5万円｜47都道府県中5位【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(HYG_A), l: "兵庫県の年収の目安（当サイト算出）" },
              { v: `${rankOf("兵庫")}位`, l: "47都道府県中の順位（当サイト算出）" },
              { v: pc(HYG_A, NATION_A), l: `全国（${man(NATION_A)}）に対する割合` },
              { v: "1.06倍", l: "有効求人倍率（令和8年10月・就業地別・全国1.19倍）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」によると、兵庫県の一般労働者のきまって支給する現金給与額は月36.91万円、年間賞与その他特別給与額は102.60万円です。
            これをもとに当サイトが算出した<strong>年収の目安は約{man(HYG_A)}</strong>で、全国（約{man(NATION_A)}）とほぼ同じ水準、47都道府県中{rankOf("兵庫")}位です。近畿2府4県では大阪府（{rankOf("大阪")}位）に次ぐ2番目で、年間賞与は大阪府を上回ります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。所得税・社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。
          </p>
        </div>

        <h2>兵庫県と全国の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>兵庫県</th>
                <th className="p-3 text-right rounded-tr-lg">全国</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年収の目安（当サイト算出）</td><td className={thc}>{man(HYG_A)}</td><td className={thc}>{man(NATION_A)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">きまって支給する現金給与額（月）</td><td className={thc}>{man(HYG.m)}</td><td className={thc}>{man(NATION.m)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">うち所定内給与額（月）</td><td className={thc}>{man(HYG.s)}</td><td className={thc}>{man(NATION.s)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間賞与その他特別給与額</td><td className={thc}>{man(HYG.b)}</td><td className={thc}>{man(NATION.b)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>{HYG.age}歳</td><td className={thc}>{NATION.age}歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>{HYG.yrs}年</td><td className={thc}>{NATION.yrs}年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          月給（きまって支給する現金給与額）は全国の{pc(HYG.m, NATION.m)}、賞与は全国の{pc(HYG.b, NATION.b)}です（当サイト計算）。月給は全国をわずかに下回る一方で賞与が上回り、年収の目安は全国との差が約0.1万円にとどまります。
          所定内給与額は全国より約{man(NATION.s - HYG.s)}低く、残業代などを含むきまって支給する現金給与額で差が縮まっています。
        </p>

        <h2>近畿2府4県の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">府県</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>年収の目安</th>
                <th className="p-3 text-right rounded-tr-lg">47都道府県中の順位</th>
              </tr>
            </thead>
            <tbody>
              {kinki.map((x) => (
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "兵庫" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{prefName(x.p)}</td>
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
          近畿2府4県で年間賞与が最も多いのは兵庫県（約{man(HYG.b)}）です。年収の目安は大阪府より約{man(OSK.a - HYG_A)}低いものの、滋賀県（約{man(ranked.find((x) => x.p === "滋賀")!.a)}）・京都府（約{man(ranked.find((x) => x.p === "京都")!.a)}）を約{man(HYG_A - ranked.find((x) => x.p === "滋賀")!.a)}上回ります（当サイト計算）。
          有効求人倍率（令和8年10月・季節調整値・就業地別）は兵庫県1.06倍、大阪府0.96倍で、大阪府は全国で最も低い値です。
        </p>

        <h2>大阪府との年齢別の差</h2>
        <p>
          兵庫県は大阪府と隣接し、県内で働くか大阪府内で働くかを選べる地域が多くあります。両府県の第1表（男女計・企業規模計）から、年齢階級ごとの年収の目安を比べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className={thc}>兵庫県</th>
                <th className={thc}>大阪府</th>
                <th className={thc}>兵庫県−大阪府</th>
                <th className="p-3 text-right rounded-tr-lg">うち賞与の差</th>
              </tr>
            </thead>
            <tbody>
              {ageRows.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.h > x.o ? "bg-teal/5" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.h)}</td>
                  <td className={thc}>{man(x.o)}</td>
                  <td className={thc}>{x.h >= x.o ? "+" : "−"}{man(Math.abs(x.h - x.o))}</td>
                  <td className={thc}>{x.b >= x.ob ? "+" : "−"}{man(Math.abs(x.b - x.ob))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも事業所の所在地による集計です。大阪府の値は大阪府内の事業所で働く人（兵庫県などから通勤する人を含む）の平均です。色付きの行は兵庫県が大阪府を上回る年齢階級です。</p>
        <p className="mb-10">
          兵庫県が大阪府を上回るのは{hyogoHigher.map((x) => x.k).join("・")}の{hyogoHigher.length}区分で、いずれも賞与が大阪府より多いことが理由です（当サイト計算）。
          45歳以上では大阪府が上回り、50歳以上は月給・賞与ともに大阪府が高くなります。55〜59歳では大阪府が約{man(a55.o - a55.h)}上回ります。20〜24歳は月給が大阪府より低い一方で賞与が多く、差は約{man(Math.abs(a20.h - a20.o))}です。
          通勤時間や交通費、住居費などの条件は人によって異なるため、この差がそのまま手取りや生活水準の差になるわけではありません。
        </p>

        <h2>男女別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>兵庫県</th>
                <th className={thc}>大阪府</th>
                <th className={thc}>全国</th>
                <th className="p-3 text-right rounded-tr-lg">兵庫県の平均年齢・勤続年数</th>
              </tr>
            </thead>
            <tbody>
              {sexRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                  <td className={thc}>{man(annual(x.om, x.ob))}</td>
                  <td className={thc}>{man(annual(x.nm, x.nb))}</td>
                  <td className={thc}>{x.age}歳・{x.yrs}年</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          兵庫県の女性の年収の目安は男性の{pc(annual(sexRows[1].m, sexRows[1].b), annual(sexRows[0].m, sexRows[0].b))}です（当サイト計算）。
          男性は全国を約{man(annual(sexRows[0].m, sexRows[0].b) - annual(sexRows[0].nm, sexRows[0].nb))}上回り、大阪府とはほぼ同じ水準（差 約{man(annual(sexRows[0].om, sexRows[0].ob) - annual(sexRows[0].m, sexRows[0].b))}）です。女性は全国より約{man(annual(sexRows[1].nm, sexRows[1].nb) - annual(sexRows[1].m, sexRows[1].b))}、大阪府より約{man(annual(sexRows[1].om, sexRows[1].ob) - annual(sexRows[1].m, sexRows[1].b))}低くなっています。
        </p>

        <h2>企業規模別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模（常用労働者数）</th>
                <th className={thc}>兵庫県の月給</th>
                <th className={thc}>兵庫県の年間賞与</th>
                <th className={thc}>兵庫県の年収の目安</th>
                <th className="p-3 text-right rounded-tr-lg">大阪府の年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                  <td className={thc}>{man(annual(x.om, x.ob))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          兵庫県では、従業員1,000人以上の企業と10〜99人の企業で年収の目安に約{man(annual(sizeRows[0].m, sizeRows[0].b) - annual(sizeRows[2].m, sizeRows[2].b))}の差があり、そのうち約{man(sizeRows[0].b - sizeRows[2].b)}が賞与の差です（当サイト計算）。
          1,000人以上の企業では兵庫県が大阪府を約{man(annual(sizeRows[0].m, sizeRows[0].b) - annual(sizeRows[0].om, sizeRows[0].ob))}上回る一方、10〜99人の企業では大阪府が約{man(annual(sizeRows[2].om, sizeRows[2].ob) - annual(sizeRows[2].m, sizeRows[2].b))}上回ります。
        </p>

        <h2>産業別の年収（兵庫県）</h2>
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
        <p className="text-xs text-text-muted mb-4">※調査の産業大分類のうち、兵庫県の値が公表されている主な産業を掲載しています（鉱業，採石業，砂利採取業は集計対象が約130人のため除外）。並び順は年収の目安の高い順です。電気・ガス・熱供給・水道業は集計対象の労働者数が少ない（約2,300人）ため、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          兵庫県の一般労働者（集計対象）のうち、製造業で働く人は{((mfg.n / TOTAL_N) * 100).toFixed(1)}%、医療，福祉は{((ind("医療，福祉").n / TOTAL_N) * 100).toFixed(1)}%、卸売業，小売業は{((ind("卸売業，小売業").n / TOTAL_N) * 100).toFixed(1)}%です（当サイト計算）。
          最も労働者数が多い製造業の年収の目安は約{man(annual(mfg.m, mfg.b))}で、県全体（約{man(HYG_A)}）を約{man(annual(mfg.m, mfg.b) - HYG_A)}上回ります。製造業の賞与（約{man(mfg.b)}）が大きいことが、県全体の賞与を全国より高くしている一因と考えられます。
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
        <p className="text-xs text-text-muted mb-4">※集計対象の労働者数が約15,000人以上の業種を掲載しています。労働者数は調査の推計値（十人単位）を人に換算したものです。</p>
        <p className="mb-10">
          兵庫県の製造業で集計対象の労働者数が最も多いのは、はん用機械器具製造業（約39,110人）で、年収の目安は約{man(annual(463.6, 1927.4))}です。
          食料品製造業（約{man(annual(309.2, 671.2))}）・金属製品製造業（約{man(annual(303.7, 909.6))}）とは300万円前後の差があり、同じ製造業でも業種による差が大きくなっています（当サイト計算）。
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
                <tr key={x.p} className={`border-b border-gray-100 ${x.p === "兵庫" ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
          1位は東京都（約{man(ranked[0].a)}）、47位は{ranked[46].p}県（約{man(ranked[46].a)}）です。兵庫県は{rankOf("兵庫") - 1}位の{prefName(ranked[rankOf("兵庫") - 2].p)}（約{man(ranked[rankOf("兵庫") - 2].a)}）と{rankOf("兵庫") + 1}位の{prefName(ranked[rankOf("兵庫")].p)}（約{man(ranked[rankOf("兵庫")].a)}）の間に位置しています。
        </p>

        <h2>兵庫県の最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "最低賃金は時間額1,172円（令和8年度・発効日 令和8年10月1日）", d: "前年度の1,116円から56円（5.0%）の引上げで、全国加重平均の1,177円をわずかに下回ります。隣接する大阪府は1,231円、京都府は1,180円です。兵庫県の一般労働者の平均の所定内実労働時間（月162時間）で働いた場合、月額は約19.0万円です（当サイト計算）。" },
            { t: "有効求人倍率は1.06倍（令和8年10月・就業地別・季節調整値）", d: "全国の1.19倍を下回っています。ハローワークの所在地で集計した受理地別（季節調整値）では0.92倍です。大阪府は就業地別0.96倍・受理地別1.12倍で、就業地別では兵庫県が大阪府を上回ります。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※有効求人倍率は新規学卒者を除き、パートタイムを含む値です。</p>

        <h2>兵庫県の年収を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>賃金構造基本統計調査には市町村別の表がないため、神戸市・姫路市・尼崎市など地域ごとの年収の差は、この調査からは分かりません。</li>
          <li>都道府県別の値は事業所の所在地で集計されています。兵庫県に住み、大阪府内の事業所で働く人の賃金は兵庫県の値には含まれません。</li>
          <li>平均値は一部の高い賃金に引き上げられるため、多くの人の実感より高めに出ることがあります。</li>
          <li>年収の目安は額面です。手取りの目安は<Link href="/knowledge/tedori-550man/" className="text-teal underline">年収550万円の手取り</Link>・<Link href="/knowledge/tedori-500man/" className="text-teal underline">年収500万円の手取り</Link>のページで確認できます。</li>
          <li>ほかの府県の水準は<Link href="/knowledge/aichi-heikin-nenshu/" className="text-teal underline">愛知県の平均年収</Link>・<Link href="/knowledge/tokushima-heikin-nenshu/" className="text-teal underline">徳島県の平均年収</Link>・<Link href="/knowledge/saitama-heikin-nenshu/" className="text-teal underline">埼玉県の平均年収</Link>のページでも同じ方法で算出しています。転職で賃金が上がった人の割合は<Link href="/knowledge/tenshoku-nenshu-agaru/" className="text-teal underline">転職で年収は上がるのか</Link>にまとめています。</li>
        </ul>

        <h2>兵庫県の平均年収 よくある質問</h2>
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
          令和7年 賃金構造基本統計調査から算出した兵庫県の年収の目安は約{man(HYG_A)}で、全国とほぼ同じ水準、47都道府県中{rankOf("兵庫")}位、近畿2府4県では大阪府に次ぐ2番目です。月給は大阪府より低い一方で賞与が多く、20〜24歳と30〜44歳では大阪府を上回ります。
          転職で年収を上げたい場合は、県内の産業・企業規模による差に加えて大阪府の求人も比べ、<Link href="/review/" className="text-teal underline">転職エージェント</Link>に通勤圏の求人の状況を相談する方法もあります。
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
