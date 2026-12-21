import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kagoshima-heikin-nenshu/" },
  title: "鹿児島県の平均年収は約452.9万円｜47都道府県中36位・九州では福岡・熊本・大分に次ぐ4番目、医療や電子部品の年収を比較【令和7年調査】",
  description:
    "鹿児島県の平均年収の目安は約452.9万円で、47都道府県中36位です（厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出）。年齢×企業規模、産業別、九州・沖縄8県の比較、最低賃金1,090円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "鹿児島県の平均年収は約452.9万円｜47都道府県中36位・九州で4番目",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、鹿児島県の年収を年齢・企業規模・産業別に算出しています。",
  },
};

const CHECKED = "2026年12月17日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 年収の目安 = きまって支給する現金給与額 × 12 + 年間賞与その他特別給与額（千円・当サイト算出）
const annual = (m: number, b: number) => m * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const TOTAL_N = 27883; // 鹿児島県・産業計の労働者数（十人）
const pct = (v: number, t: number) => `${((v / t) * 100).toFixed(1)}%`;

// 都道府県別第1表（鹿児島）産業大分類・男女計 [産業, 月給, 賞与, 超過労働時間, 労働者数（十人）]
const IND: [string, number, number, number, number][] = [
  ["電気・ガス・熱供給・水道業", 500.7, 853.8, 11, 163],
  ["金融業，保険業", 415.4, 1039.3, 6, 724],
  ["情報通信業", 337.9, 1119.4, 8, 385],
  ["教育，学習支援業", 325.5, 1094.4, 5, 1146],
  ["学術研究，専門・技術サービス業", 338.4, 840.0, 9, 567],
  ["製造業", 317.1, 945.1, 12, 4750],
  ["医療，福祉", 322.8, 693.2, 3, 8544],
  ["建設業", 297.7, 942.7, 7, 2413],
  ["運輸業，郵便業", 318.8, 652.6, 26, 1697],
  ["不動産業，物品賃貸業", 304.5, 789.8, 8, 308],
  ["卸売業，小売業", 293.2, 707.7, 8, 4108],
  ["複合サービス事業", 288.9, 761.5, 9, 358],
  ["サービス業（他に分類されないもの）", 272.6, 553.0, 13, 1378],
  ["生活関連サービス業，娯楽業", 264.3, 394.7, 5, 515],
  ["宿泊業，飲食サービス業", 253.9, 283.5, 10, 789],
];
// 産業中分類のうち、労働者数 約1万人以上の業種 [業種, 月給, 賞与, 労働者数（十人）]
const SUB: [string, number, number, number][] = [
  ["電子部品・デバイス・電子回路製造業", 414.1, 1476.2, 1249],
  ["医療業（病院・診療所など）", 359.3, 715.3, 5719],
  ["学校教育", 330.2, 1143.3, 1062],
  ["卸売業", 318.9, 935.8, 1598],
  ["小売業", 276.9, 562.5, 2510],
  ["食料品製造業", 262.6, 639.9, 1533],
];
const byAnnual = <T extends [string, number, number, ...number[]]>(a: T[]) => [...a].sort((x, y) => annual(y[1], y[2]) - annual(x[1], x[2]));

// 年齢階級×企業規模 [年齢, 計, 1,000人以上, 100〜999人, 10〜99人] 各 [月給, 賞与]
const AGE: [string, [number, number], [number, number], [number, number], [number, number]][] = [
  ["20〜24歳", [243.8, 454.4], [279.1, 610.3], [243.8, 410.8], [217.5, 430.1]],
  ["25〜29歳", [289.7, 603.0], [317.3, 815.5], [301.3, 589.8], [245.2, 462.7]],
  ["30〜34歳", [307.4, 716.5], [354.2, 995.4], [317.1, 683.1], [258.1, 577.3]],
  ["35〜39歳", [314.5, 856.2], [387.0, 1130.2], [298.1, 820.7], [285.5, 710.9]],
  ["40〜44歳", [315.7, 869.3], [389.7, 1143.9], [302.0, 845.9], [293.3, 761.2]],
  ["45〜49歳", [341.7, 974.6], [425.4, 1235.6], [340.2, 989.6], [297.2, 815.1]],
  ["50〜54歳", [339.0, 963.2], [441.4, 1358.5], [338.4, 989.9], [288.8, 747.5]],
  ["55〜59歳", [336.6, 960.2], [439.0, 1356.1], [324.5, 912.3], [285.0, 762.2]],
  ["60〜64歳", [319.0, 611.7], [348.2, 773.4], [355.6, 585.1], [275.5, 576.4]],
];
const a2 = (x: [number, number]) => annual(x[0], x[1]);
const ageMan = (k: string, i: 1 | 2 | 3 | 4) => man(a2(AGE.find((x) => x[0] === k)![i]));
const ageGap = (k: string) => {
  const r = AGE.find((x) => x[0] === k)!;
  return man(a2(r[2]) - a2(r[4]));
};

// 参考表1 九州・沖縄 [名称, 順位, 月給, 賞与]
const NEAR: [string, number, number, number][] = [
  ["福岡県", 17, 342.7, 890.9],
  ["熊本県", 33, 317.1, 802.4],
  ["大分県", 34, 318.5, 751.2],
  ["鹿児島県", 36, 313.1, 771.7],
  ["長崎県", 37, 308.1, 770.8],
  ["佐賀県", 39, 305.8, 790.9],
  ["宮崎県", 45, 287.6, 664.7],
  ["沖縄県", 46, 294.8, 576.8],
];

const faq = [
  {
    q: "鹿児島県の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出した年収の目安は約452.9万円です（月給31.31万円×12か月＋年間賞与77.17万円）。47都道府県中36位で、全国の約545.6万円より約92.7万円低くなっています。",
  },
  {
    q: "鹿児島県の20代・30代の平均年収はいくらですか？",
    a: "同じ方法で算出すると、20〜24歳は約338.0万円、25〜29歳は約407.9万円、30〜34歳は約440.5万円、35〜39歳は約463.0万円です。残業代を含む額面の金額です。",
  },
  {
    q: "鹿児島県で年収が高い産業はどこですか？",
    a: "電気・ガス・熱供給・水道業（約686.2万円）、金融業，保険業（約602.4万円）、情報通信業（約517.4万円）の順です。製造業の中では、電子部品・デバイス・電子回路製造業が約644.5万円と高くなっています。",
  },
  {
    q: "鹿児島県の最低賃金はいくらですか？",
    a: "令和8年度の鹿児島県の最低賃金は時間額1,090円で、発効日は令和8年10月25日です。前年度の1,026円から64円の引上げで、全国加重平均の1,177円を87円下回っています。",
  },
  {
    q: "鹿児島市の平均年収は分かりますか？",
    a: "この調査には市町村別の表がないため、分かりません。鹿児島県の値は、県内の事業所で働く人の平均です。",
  },
];
const related: [string, string][] = [
  ["熊本県の平均年収", "/knowledge/kumamoto-heikin-nenshu/"],
  ["徳島県の平均年収", "/knowledge/tokushima-heikin-nenshu/"],
  ["静岡県の平均年収", "/knowledge/shizuoka-heikin-nenshu/"],
  ["千葉県の平均年収", "/knowledge/chiba-heikin-nenshu/"],
  ["福岡の転職エージェント", "/area/fukuoka/"],
  ["職業別の年収ランキング", "/knowledge/shokugyo-nenshu-ranking/"],
  ["転職で年収は上がるのか", "/knowledge/tenshoku-nenshu-agaru/"],
];
const sources: [string, string][] = [
  ["厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（宮崎・鹿児島）", "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421189&fileKind=4"],
  ["厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1", "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4"],
  ["厚生労働省 令和8年度 地域別最低賃金 全国一覧", "https://www.mhlw.go.jp/content/11200000/001753404.pdf"],
  ["厚生労働省「一般職業紹介状況（令和8年10月分）」第6表-1・第6表-2", "https://www.mhlw.go.jp/content/11602000/001771926.pdf"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "鹿児島県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            鹿児島県の平均年収は約452.9万円｜47都道府県中36位・九州で4番目【令和7年 賃金構造基本統計調査】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省の調査から当サイトが算出した鹿児島県の<strong>年収の目安は約452.9万円</strong>で、47都道府県中36位です。全国の約545.6万円を約92.7万円下回りますが、九州・沖縄の8県では福岡県・熊本県・大分県に次ぐ4番目です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            働く人の30.6%が医療，福祉に集まっているのが特徴です。また、<strong>1,000人以上の企業（約561.0万円）と10〜99人の企業（約396.2万円）の間に約165万円の差</strong>があり、勤め先の規模による違いが大きくなっています。
          </p>
          <p className="text-xs text-text-muted mt-3">年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。残業代を含み、税金と社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。</p>
        </div>

        <h2>鹿児島県と全国の比較</h2>
        <Table
          head={["項目", "鹿児島県", "全国"]}
          rows={[
            ["年収の目安（当サイト算出）", man(annual(313.1, 771.7)), man(annual(370.5, 1009.6))],
            ["月給（きまって支給する現金給与額）", "31.31万円", "37.05万円"],
            ["うち所定内給与額", "28.93万円", "34.06万円"],
            ["年間賞与その他特別給与額", "77.17万円", "100.96万円"],
            ["男性の年収の目安", man(annual(346.0, 901.5)), man(annual(410.0, 1187.0))],
            ["女性の年収の目安", man(annual(265.1, 582.7)), man(annual(304.7, 714.3))],
            ["平均年齢", "44.9歳", "44.4歳"],
            ["平均勤続年数", "12.3年", "12.7年"],
          ]}
        />
        <p className="mb-10">
          平均年齢と勤続年数は全国に近く、差の多くは月給の水準によるものです。女性の年収の目安は男性の74.5%で、全国の71.6%より男女の差は小さくなっています（当サイト計算）。
        </p>

        <h2>産業別の年収（鹿児島県）</h2>
        <Table
          head={["産業", "月給", "年間賞与", "残業（月）", "働く人の割合", "年収の目安"]}
          rows={byAnnual(IND).map((x) => [x[0], man(x[1]), man(x[2]), `${x[3]}時間`, pct(x[4], TOTAL_N), man(annual(x[1], x[2]))])}
        />
        <p className="text-xs text-text-muted mb-4">※集計対象が約400人の鉱業，採石業，砂利採取業は除いています。電気・ガス・熱供給・水道業は約1,600人と少なく、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          最も多くの人が働く医療，福祉は約456.7万円で、県の平均を約4万円上回ります。残業が月3時間と最も短い点も特徴です。
          運輸業，郵便業は約447.8万円ですが、残業が月26時間と長く、月給に残業代が多く含まれます。
        </p>

        <h2>働く人が多い業種の年収</h2>
        <Table
          head={["業種", "月給", "年間賞与", "働く人の割合", "年収の目安"]}
          rows={byAnnual(SUB).map((x) => [x[0], man(x[1]), man(x[2]), pct(x[3], TOTAL_N), man(annual(x[1], x[2]))])}
        />
        <p className="text-xs text-text-muted mb-4">※産業をさらに細かく分けた業種のうち、集計対象の労働者数が約1万人以上のものです。</p>
        <p className="mb-10">
          同じ製造業でも、電子部品・デバイス・電子回路製造業は約644.5万円、食料品製造業は約379.1万円で、約265万円の差があります。製造業で働く人の26.3%が電子部品、32.3%が食料品です（当サイト計算）。
          医療業は約502.7万円ですが、医師など年収の高い職種を含む平均のため、看護や介護の仕事の年収はこれとは異なります。
        </p>

        <h2>年齢×企業規模別の年収</h2>
        <Table
          head={["年齢", "企業規模計", "1,000人以上", "100〜999人", "10〜99人"]}
          rows={AGE.map((x) => [x[0], man(a2(x[1])), man(a2(x[2])), man(a2(x[3])), man(a2(x[4]))])}
        />
        <p className="mb-10">
          全体で最も高いのは45〜49歳の{ageMan("45〜49歳", 1)}です。1,000人以上の企業と10〜99人の企業の差は、20〜24歳の{ageGap("20〜24歳")}から、50〜54歳では{ageGap("50〜54歳")}に広がります（当サイト計算）。
          10〜99人の企業では35歳以降の伸びが緩やかなため、長く働くことを考える方は、求人票の初任給だけでなく、年齢ごとのモデル年収も確認してください。
        </p>

        <h2>九州・沖縄8県の比較</h2>
        <Table
          head={["県", "全国順位", "月給", "年間賞与", "年収の目安"]}
          rows={NEAR.map((x) => [x[0], `${x[1]}位`, man(x[2]), man(x[3]), man(annual(x[2], x[3]))])}
        />
        <p className="text-xs text-text-muted mb-4">※順位と年収の目安は当サイト算出です。</p>
        <p className="mb-10">
          熊本県とは約8万円、隣の宮崎県とは約41万円の差です。福岡県は約500.3万円で、鹿児島県より約47万円高くなっています。
          仕事の見つけやすさを示す有効求人倍率（令和8年10月・就業地別・季節調整値）は、鹿児島県が1.09倍で、全国の1.19倍、熊本県の1.34倍、宮崎県の1.23倍を下回り、福岡県の1.00倍を上回っています。
        </p>

        <h2>鹿児島県の最低賃金</h2>
        <p className="mb-10">
          令和8年度の最低賃金は時間額1,090円で、令和8年10月25日に発効しました。前年度の1,026円から64円（6.2%）の引上げです。鹿児島県の平均の所定内実労働時間（月164時間）で働いた場合、月額は約17.9万円になります（当サイト計算）。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
