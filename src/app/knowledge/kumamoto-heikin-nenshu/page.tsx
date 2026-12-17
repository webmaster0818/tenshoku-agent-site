import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kumamoto-heikin-nenshu/" },
  title: "熊本県の平均年収は約460.8万円｜47都道府県中33位・半導体に関わる製造業は約670万円【令和7年調査】",
  description:
    "熊本県の平均年収の目安は約460.8万円で、47都道府県中33位・九州では福岡県に次ぐ2番目です（厚生労働省の令和7年調査から当サイトが算出）。製造業の業種別、年齢×企業規模別の年収、最低賃金1,092円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "熊本県の平均年収は約460.8万円｜47都道府県中33位・九州で2番目",
    description: "令和7年 賃金構造基本統計調査の都道府県別の表から、熊本県の年収を製造業の業種・年齢・企業規模別に算出しています。",
  },
};

const CHECKED = "2026年12月18日";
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
const TOTAL_N = 30144; // 熊本県・産業計の労働者数（十人）
const pct = (v: number, t: number) => `${((v / t) * 100).toFixed(1)}%`;

// 都道府県別第1表（熊本）産業大分類・男女計 [産業, 月給, 賞与, 超過労働時間, 労働者数（十人）]
const IND: [string, number, number, number, number][] = [
  ["建設業", 314.1, 815, 9, 2466],
  ["製造業", 346.2, 1075.8, 16, 6869],
  ["電気・ガス・熱供給・水道業", 485.1, 1017.8, 10, 104],
  ["情報通信業", 372.1, 1128.5, 11, 452],
  ["運輸業，郵便業", 310.4, 511.3, 23, 2161],
  ["卸売業，小売業", 306.5, 831.4, 9, 4159],
  ["金融業，保険業", 389.9, 1246.8, 5, 905],
  ["不動産業，物品賃貸業", 292.7, 703.4, 6, 308],
  ["学術研究，専門・技術サービス業", 359.8, 1227.1, 8, 670],
  ["宿泊業，飲食サービス業", 256.9, 215.1, 9, 1003],
  ["生活関連サービス業，娯楽業", 266.6, 323.4, 5, 685],
  ["教育，学習支援業", 334.9, 1060.6, 4, 1063],
  ["医療，福祉", 306.2, 665.1, 5, 6523],
  ["複合サービス事業", 315.2, 1029.8, 7, 611],
  ["サービス業（他に分類されないもの）", 264.3, 419, 8, 2149],
];
// 製造業の中分類のうち、労働者数 約2,400人以上 [業種, 月給, 賞与, 労働者数（十人）]
const MFG: [string, number, number, number][] = [
  ["食料品製造業", 268.2, 521, 1163],
  ["化学工業", 401.4, 1141.1, 309],
  ["プラスチック製品製造業", 296.7, 796.5, 250],
  ["窯業・土石製品製造業", 297, 907.6, 374],
  ["金属製品製造業", 333.9, 776.1, 501],
  ["生産用機械器具製造業", 424, 1575.5, 867],
  ["電子部品・デバイス・電子回路製造業", 414.7, 1758.9, 702],
  ["電気機械器具製造業", 395, 985.1, 246],
  ["輸送用機械器具製造業", 380.1, 1284.2, 937],
];
const byAnnual = <T extends [string, number, number, ...number[]]>(a: T[]) => [...a].sort((x, y) => annual(y[1], y[2]) - annual(x[1], x[2]));

// 年齢階級×企業規模 [年齢, 計, 1,000人以上, 100〜999人, 10〜99人] 各 [月給, 賞与]
const AGE: [string, [number, number], [number, number], [number, number], [number, number]][] = [
  ["20〜24歳", [243.4, 350.7], [264.3, 455.2], [243.7, 398], [225.9, 210.7]],
  ["25〜29歳", [279.2, 623.7], [327.1, 896], [264.6, 634.9], [259.3, 406.2]],
  ["30〜34歳", [293.2, 694.3], [342.2, 1060.9], [284.3, 679.6], [271.5, 478.9]],
  ["35〜39歳", [315.8, 826.7], [401.5, 1280], [300.5, 776.4], [272.4, 567.2]],
  ["40〜44歳", [334.7, 902.2], [424.1, 1426.1], [322.8, 871], [292.8, 617.5]],
  ["45〜49歳", [347.2, 969.6], [425.1, 1505], [341.1, 879.8], [304.4, 733.8]],
  ["50〜54歳", [372.9, 1068.2], [458.6, 1597.5], [368.7, 1028.9], [319.7, 756.7]],
  ["55〜59歳", [349.8, 995.8], [454.2, 1671.5], [329.8, 920.7], [307.1, 669.6]],
  ["60〜64歳", [296.3, 693.3], [333.7, 985.5], [284.9, 718.2], [291.1, 546.9]],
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
    q: "熊本県の平均年収はいくらですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出した年収の目安は約${man(annual(317.1, 802.4))}です（月給31.71万円×12か月＋年間賞与80.24万円）。47都道府県中33位で、九州・沖縄の8県では福岡県に次ぐ2番目です。`,
  },
  {
    q: "熊本県の20代・30代の平均年収はいくらですか？",
    a: `同じ方法で算出すると、20〜24歳は約${ageMan("20〜24歳", 1)}、25〜29歳は約${ageMan("25〜29歳", 1)}、30〜34歳は約${ageMan("30〜34歳", 1)}、35〜39歳は約${ageMan("35〜39歳", 1)}です。残業代を含む額面の金額です。`,
  },
  {
    q: "熊本県の半導体関連の仕事は年収が高いですか？",
    a: `統計に「半導体」だけの区分はありませんが、半導体などを作る「電子部品・デバイス・電子回路製造業」は約${man(annual(414.7, 1758.9))}、半導体製造装置を含む「生産用機械器具製造業」は約${man(annual(424, 1575.5))}で、県の平均を200万円以上上回ります。`,
  },
  {
    q: "熊本県の最低賃金はいくらですか？",
    a: "令和8年度の熊本県の最低賃金は時間額1,092円で、発効日は令和8年12月1日です。前年度の1,034円から58円の引上げで、全国加重平均の1,177円を85円下回っています。",
  },
  {
    q: "熊本市や菊陽町だけの平均年収は分かりますか？",
    a: "この調査には市町村別の表がないため、分かりません。熊本県の値は、県内の事業所で働く人の平均です。",
  },
];
const related: [string, string][] = [
  ["福岡の企業 年収ランキング", "/company/fukuoka-salary/"],
  ["鹿児島県の平均年収", "/knowledge/kagoshima-heikin-nenshu/"],
  ["半導体メーカーの年収ランキング", "/company/semiconductor-salary/"],
  ["福岡の転職エージェント", "/area/fukuoka/"],
  ["職業別の年収ランキング", "/knowledge/shokugyo-nenshu-ranking/"],
];
const sources: [string, string][] = [
  ["厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（熊本・大分）", "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421188&fileKind=4"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "熊本県の平均年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            熊本県の平均年収は約460.8万円｜47都道府県中33位・九州で2番目【令和7年 賃金構造基本統計調査】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省の調査から当サイトが算出した熊本県の<strong>年収の目安は約{man(annual(317.1, 802.4))}</strong>で、47都道府県中33位です。全国の約545.6万円を約84.8万円下回りますが、九州・沖縄の8県では福岡県に次ぐ2番目です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            年収を押し上げているのは製造業の一部です。<strong>半導体などを作る電子部品・デバイス・電子回路製造業は約{man(annual(414.7, 1758.9))}、半導体製造装置を含む生産用機械器具製造業は約{man(annual(424, 1575.5))}</strong>で、同じ製造業の食料品製造業（約{man(annual(268.2, 521))}）とは300万円近い差があります。
          </p>
          <p className="text-xs text-text-muted mt-3">年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。残業代を含み、税金と社会保険料を引く前の額面です。{CHECKED}に統計表で確認しています。</p>
        </div>

        <h2>熊本県の製造業の年収（業種別）</h2>
        <p className="mb-4">製造業で働く人は県全体の{pct(6869, TOTAL_N)}で、最も人数の多い産業です。そのうち、集計対象の労働者数が約2,400人以上の業種を並べました。</p>
        <Table
          head={["業種", "月給", "年間賞与", "製造業で働く人に占める割合", "年収の目安"]}
          rows={byAnnual(MFG).map((x) => [x[0], man(x[1]), man(x[2]), pct(x[3], 6869), man(annual(x[1], x[2]))])}
        />
        <p className="mb-10">
          電子部品・デバイス・電子回路製造業と生産用機械器具製造業の2業種で、製造業で働く人の{pct(702 + 867, 6869)}を占めます（当サイト計算）。どちらも年間賞与が150万円を超えており、月給だけでなく賞与の差が年収の差につながっています。
          賞与は業績によって変わるため、求人票では直近の支給実績と、基本給の何か月分かを確認してください。生産用機械器具製造業は残業が月22時間と長い点にも注意が必要です。
        </p>

        <h2>熊本県と全国の比較</h2>
        <Table
          head={["項目", "熊本県", "全国"]}
          rows={[
            ["年収の目安（当サイト算出）", man(annual(317.1, 802.4)), man(annual(370.5, 1009.6))],
            ["月給（きまって支給する現金給与額）", "31.71万円", "37.05万円"],
            ["うち所定内給与額", "29.10万円", "34.06万円"],
            ["年間賞与その他特別給与額", "80.24万円", "100.96万円"],
            ["男性の年収の目安", man(annual(352.0, 951.0)), man(annual(410.0, 1187.0))],
            ["女性の年収の目安", man(annual(263.9, 575.7)), man(annual(304.7, 714.3))],
            ["平均年齢", "44.8歳", "44.4歳"],
            ["平均勤続年数", "12.5年", "12.7年"],
          ]}
        />
        <p className="mb-10">女性の年収の目安は男性の{pct(annual(263.9, 575.7), annual(352.0, 951.0))}で、全国の{pct(annual(304.7, 714.3), annual(410.0, 1187.0))}に近い水準です（当サイト計算）。</p>

        <h2>産業別の年収（熊本県）</h2>
        <Table
          head={["産業", "月給", "年間賞与", "残業（月）", "働く人の割合", "年収の目安"]}
          rows={byAnnual(IND).map((x) => [x[0], man(x[1]), man(x[2]), `${x[3]}時間`, pct(x[4], TOTAL_N), man(annual(x[1], x[2]))])}
        />
        <p className="text-xs text-text-muted mb-4">※集計対象が約140人の鉱業，採石業，砂利採取業は除いています。電気・ガス・熱供給・水道業は約1,000人と少なく、値の変動が大きい点にご注意ください。</p>
        <p className="mb-10">
          製造業に次いで働く人が多い医療，福祉（{pct(6523, TOTAL_N)}）は約{man(annual(306.2, 665.1))}で、県の平均を下回ります。病院や診療所などの医療業に限ると約{man(annual(337.1, 696.8))}です。
          運輸業，郵便業は約{man(annual(310.4, 511.3))}ですが、残業が月23時間と長く、月給に残業代が多く含まれます。
        </p>

        <h2>年齢×企業規模別の年収</h2>
        <Table
          head={["年齢", "企業規模計", "1,000人以上", "100〜999人", "10〜99人"]}
          rows={AGE.map((x) => [x[0], man(a2(x[1])), man(a2(x[2])), man(a2(x[3])), man(a2(x[4]))])}
        />
        <p className="mb-10">
          全体で最も高いのは50〜54歳の{ageMan("50〜54歳", 1)}です。1,000人以上の企業と10〜99人の企業の差は、25〜29歳で{ageGap("25〜29歳")}、35〜39歳で{ageGap("35〜39歳")}、50〜54歳で{ageGap("50〜54歳")}と、年齢が上がるにつれて広がる傾向があります（当サイト計算）。
        </p>

        <h2>九州・沖縄8県の比較</h2>
        <Table
          head={["県", "全国順位", "月給", "年間賞与", "年収の目安"]}
          rows={NEAR.map((x) => [x[0], `${x[1]}位`, man(x[2]), man(x[3]), man(annual(x[2], x[3]))])}
        />
        <p className="text-xs text-text-muted mb-4">※順位と年収の目安は当サイト算出です。</p>
        <p className="mb-10">
          福岡県とは約39.6万円の差があり、3番目の大分県とは約3.4万円の差です。
          有効求人倍率（令和8年10月・就業地別・季節調整値）は熊本県が1.34倍で、全国の1.19倍と福岡県の1.00倍を上回っています。1年前の1.27倍からも上がっています。
        </p>

        <h2>熊本県の最低賃金</h2>
        <p className="mb-10">
          令和8年度の最低賃金は時間額1,092円で、令和8年12月1日に発効しました。前年度の1,034円から58円（5.6%）の引上げです。熊本県の平均の所定内実労働時間（月163時間）で働いた場合、月額は約17.8万円になります（当サイト計算）。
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
