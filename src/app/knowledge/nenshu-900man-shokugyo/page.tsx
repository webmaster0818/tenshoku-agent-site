import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { NTA_R7, shareAbove } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nenshu-900man-shokugyo/" },
  title: "年収900万円の職業は7職種【令和7年 賃金構造基本統計調査】大企業・50代で900万円に届く職種も算出",
  description:
    "厚生労働省「令和7年 賃金構造基本統計調査」職種第5表から、平均年収が900万円以上の職業を当サイトで算出しました。全年齢の平均では7職種、50〜54歳では11職種、55〜59歳では14職種です。従業員1,000人以上の企業に限った値と、900万円超の給与所得者の割合も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収900万円の職業は7職種【令和7年 賃金構造基本統計調査】",
    description: "賃金構造基本統計調査の職種・年齢階級・企業規模別のデータから、平均年収900万円以上の職業を算出しています。",
  },
};

const CHECKED = "2026年12月24日";
const LINE = 900;

// e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（stat_infid=000040421120・男女計・産業計）を2026年12月24日に取得し、当サイトで年収に換算
// 年収（万円）＝（所定内給与額×12＋年間賞与その他特別給与額）÷10。w＝労働者数（十人）
// [職種, 平均年齢, 労働者数, 年収(企業規模計・全年齢), 年収(1,000人以上・全年齢), 労働者数(1,000人以上), 年収(50〜54歳), 労働者数(50〜54歳), 年収(55〜59歳), 労働者数(55〜59歳), 年収(1,000人以上・50〜54歳), 労働者数(1,000人以上・50〜54歳)]
// いずれかの区分で900万円以上になる22職種（144職種中）を掲載
type Row = [string, number, number, number, number, number, number, number, number, number, number | null, number | null];
const DATA: Row[] = [
  ["航空機操縦士", 39.7, 835, 1575.8, 1618.2, 700, 2304.8, 69, 2658.8, 122, 2415.7, 59],
  ["医師", 45.7, 14517, 1349.7, 1195.6, 8967, 1640.6, 1598, 1741.4, 1760, 1613.1, 807],
  ["その他の経営・金融・保険専門職業従事者", 39.4, 6315, 1100.7, 1492.0, 2813, 1368.3, 511, 1746.9, 407, 3774.7, 90],
  ["大学教授（高専含む）", 57.5, 6937, 1079.2, 1140.3, 4383, 1125.1, 1405, 1117.0, 1599, 1171.4, 953],
  ["歯科医師", 39.6, 1124, 1031.9, 727.9, 285, 1106.2, 113, 1098.0, 41, 1169.3, 42],
  ["法務従事者", 46.5, 723, 964.0, 753.8, 72, 990.2, 108, 1357.1, 50, 1088.8, 24],
  ["管理的職業従事者", 51.5, 175830, 956.3, 1170.8, 69857, 1004.1, 47888, 1017.5, 38373, 1221.5, 19789],
  ["大学准教授（高専含む）", 49.3, 4145, 866.8, 912.4, 2583, 905.1, 819, 884.8, 463, 955.4, 520],
  ["システムコンサルタント・設計者", 38.3, 17414, 846.7, 961.0, 9749, 1060.8, 1337, 1119.7, 1334, 1123.1, 672],
  ["研究者", 42.5, 18162, 771.4, 807.2, 12988, 978.9, 1932, 1067.3, 1866, 1015.9, 1364],
  ["公認会計士，税理士", 42.2, 2664, 765.7, 741.9, 661, 879.7, 325, 1233.5, 201, 1061.6, 23],
  ["小・中学校教員", 42.2, 2514, 718.0, 793.4, 678, 877.0, 255, 978.6, 269, 1051.9, 53],
  ["企画事務員", 43.0, 49293, 696.0, 796.0, 26495, 879.2, 6766, 927.0, 5968, 990.0, 4058],
  ["高等学校教員", 43.9, 7905, 654.7, 787.7, 825, 789.3, 918, 851.4, 843, 972.0, 80],
  ["その他の営業職業従事者", 42.4, 90741, 628.2, 741.1, 34119, 804.0, 11435, 852.4, 9576, 1037.7, 4224],
  ["獣医師", 38.7, 450, 627.6, 651.6, 60, 891.2, 38, 969.7, 14, null, null],
  ["建築技術者", 43.4, 37332, 620.6, 772.6, 9416, 765.1, 4791, 840.2, 3688, 982.9, 1039],
  ["発電員，変電員", 42.3, 2103, 619.5, 677.0, 1399, 817.7, 285, 842.4, 193, 908.4, 195],
  ["著述家，記者，編集者", 41.5, 4377, 613.7, 832.4, 1169, 769.5, 538, 869.9, 377, 1042.0, 135],
  ["航空機客室乗務員", 32.7, 1130, 554.6, 570.8, 975, 942.6, 95, 1023.4, 38, 948.6, 93],
  ["クレーン・ウインチ運転従事者", 47.7, 1620, 522.0, 561.0, 190, 578.9, 242, 547.4, 245, 919.9, 21],
  ["美術家，写真家，映像撮影者", 39.8, 1695, 452.8, 668.8, 146, 610.9, 189, 550.9, 170, 1010.6, 40],
];

const ROWS = DATA.map((r) => ({ k: r[0], age: r[1], w: r[2], y: r[3], big: r[4], wBig: r[5], y5054: r[6], w5054: r[7], y5559: r[8], w5559: r[9], b5054: r[10], wb5054: r[11] }));
const OVER = ROWS.filter((x) => x.y >= LINE);
const OVER_BIG = ROWS.filter((x) => x.big >= LINE).sort((a, b) => b.big - a.big);
const OVER_5054 = ROWS.filter((x) => x.y5054 >= LINE);
const OVER_5559 = ROWS.filter((x) => x.y5559 >= LINE);
const OVER_B5054 = ROWS.filter((x) => x.b5054 !== null && x.b5054 >= LINE);
// 全年齢では900万円未満だが、50〜54歳または55〜59歳で900万円以上
const LATE = ROWS.filter((x) => x.y < LINE && (x.y5054 >= LINE || x.y5559 >= LINE)).sort((a, b) => Math.max(b.y5054, b.y5559) - Math.max(a.y5054, a.y5559));
// 企業規模計では900万円未満、1,000人以上では900万円以上
const BIG_ONLY = OVER_BIG.filter((x) => x.y < LINE);
// 企業規模計では900万円以上、1,000人以上では900万円未満
const SMALL_HIGHER = OVER.filter((x) => x.big < LINE);
const OVER900_THOUSAND = NTA_R7.bands.slice(9).reduce((s, b) => s + b.n, 0);
const BAND_800_900 = NTA_R7.bands[8].n;

const f1 = (v: number) => `約${v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const ppl = (w: number) => `${(w * 10).toLocaleString("ja-JP")}人`;
const mark = (v: number | null) => (v !== null && v >= LINE ? "font-bold text-navy" : "");

const faq = [
  {
    q: "平均年収が900万円以上の職業はいくつありますか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）144職種のうち、全年齢・企業規模計の平均年収が900万円以上の職業は${OVER.length}職種です（当サイト計算）。${OVER.map((x) => x.k).join("・")}が該当します。`,
  },
  {
    q: "50代になると年収900万円に届く職業は増えますか？",
    a: `増えます。50〜54歳の平均で900万円以上になる職種は${OVER_5054.length}職種、55〜59歳では${OVER_5559.length}職種です（全年齢の平均では${OVER.length}職種）。研究者・システムコンサルタント・設計者・企画事務員・公認会計士，税理士などが加わります。`,
  },
  {
    q: "大企業なら年収900万円の職業は多いですか？",
    a: `従業員1,000人以上の企業に限ると、全年齢の平均で900万円以上の職種は${OVER_BIG.length}職種で、企業規模計と同じ数です。ただし顔ぶれが異なり、${BIG_ONLY.map((x) => x.k).join("・")}が加わる一方、${SMALL_HIGHER.map((x) => x.k).join("・")}は1,000人以上の企業では900万円未満になります。1,000人以上の企業の50〜54歳に限ると${OVER_B5054.length}職種が900万円以上です。`,
  },
  {
    q: "年収900万円を超える会社員はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者${(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、年収900万円超の人は約${Math.round(OVER900_THOUSAND / 10).toLocaleString("ja-JP")}万人（${shareAbove(900)}）です。パート・アルバイトを含む全体の値です。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表「職種（小分類）、年齢階級別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
  { label: "国税庁 令和7年分 民間給与実態統計調査（第16表 給与階級別給与所得者数・構成割合）", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
];

const th = "p-3 text-right";
const link = "text-teal font-bold hover:underline";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "年収900万円の職業" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            年収900万円の職業は{OVER.length}職種【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${OVER.length}職種`, l: "平均年収900万円以上（144職種中）" },
              { v: `${OVER_5054.length}職種`, l: "50〜54歳の平均で900万円以上" },
              { v: `${OVER_5559.length}職種`, l: "55〜59歳の平均で900万円以上" },
              { v: shareAbove(900), l: "年収900万円超の給与所得者の割合" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）144職種のうち、平均年収が900万円以上の職業は<strong>{OVER.length}職種</strong>です（一般労働者・男女計・企業規模計・当サイト計算）。
            航空機操縦士・医師・歯科医師などの資格職、大学教授、法務従事者、管理的職業従事者が該当します。
            年齢を50〜54歳に絞ると<strong>{OVER_5054.length}職種</strong>、55〜59歳では<strong>{OVER_5559.length}職種</strong>に増え、研究者やシステムコンサルタント・設計者、企画事務員などが加わります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            算出方法：所定内給与額（令和7年6月分）×12か月＋年間賞与その他特別給与額（令和6年の1年間）。残業代などの超過労働給与は含みません。
            職種第5表（年齢階級別・企業規模別）を{CHECKED}にe-Statで取得し、年収は当サイトで計算しています。
          </p>
        </div>

        <h2>平均年収900万円以上の{OVER.length}職種</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left min-w-[10rem]">職種（統計上の名称）</th>
                <th className={th}>平均年齢</th>
                <th className={th}>労働者数</th>
                <th className="p-3 text-right rounded-tr-lg">年収（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {OVER.map((x, i) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{ppl(x.w)}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{f1(x.y)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査 職種 第5表（男女計・産業計・企業規模計（10人以上）・年齢計）。労働者数は十人単位の公表値を10倍した推計人数です。
        </p>
        <p className="mb-10">
          {OVER.length}職種で働く人の大半は管理的職業従事者（推計{ppl(ROWS.find((x) => x.k === "管理的職業従事者")?.w ?? 0)}）です。
          管理職以外では、医師・大学教授・法務従事者のように資格や学位が前提になる職種が中心で、未経験から転職で目指せる職種は限られます。
          800万円の基準で見た職種は<Link href="/knowledge/nenshu-800man-shokugyo/" className={link}>年収800万円の職業</Link>に掲載しています。
        </p>

        <h2>年齢・企業規模で見た900万円の到達状況（22職種）</h2>
        <p className="mb-4">
          144職種のうち、全年齢・50〜54歳・55〜59歳・従業員1,000人以上の企業のいずれかの区分で平均年収が900万円以上になる22職種です。900万円以上の値を太字にしています（当サイト計算）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg min-w-[10rem]">職種（統計上の名称）</th>
                <th className={th}>全年齢</th>
                <th className={th}>50〜54歳</th>
                <th className={th}>55〜59歳</th>
                <th className={th}>1,000人以上</th>
                <th className="p-3 text-right rounded-tr-lg">1,000人以上・50〜54歳</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${mark(x.y)}`}>{f1(x.y)}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${mark(x.y5054)}`}>{f1(x.y5054)}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${mark(x.y5559)}`}>{f1(x.y5559)}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${mark(x.big)}`}>{f1(x.big)}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${mark(x.b5054)}`}>{x.b5054 === null ? "—" : f1(x.b5054)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※職種 第5表（男女計・産業計）。「1,000人以上」は企業規模1,000人以上の値です。獣医師の1,000人以上・50〜54歳は公表値がありません（「—」）。年齢・規模で区切った値は人数が少ない区分ほど振れが大きく、
          たとえば航空機操縦士の50〜54歳（推計{ppl(ROWS[0].w5054)}）、その他の経営・金融・保険専門職業従事者の1,000人以上・50〜54歳（推計{ppl(ROWS[2].wb5054 ?? 0)}）は参考値として見てください。
        </p>

        <h2>50代で900万円に届く{LATE.length}職種</h2>
        <p className="mb-4">
          全年齢の平均では900万円未満でも、50〜54歳または55〜59歳の平均では900万円以上になる職種です（当サイト計算）。
        </p>
        <ul className="mb-4 space-y-1">
          {LATE.map((x) => (
            <li key={x.k}>
              {x.k}：全年齢{f1(x.y)} → 50〜54歳{f1(x.y5054)}・55〜59歳{f1(x.y5559)}
            </li>
          ))}
        </ul>
        <p className="mb-10">
          研究者・システムコンサルタント・設計者・企画事務員は、50〜54歳の推計労働者数がそれぞれ1万人を超える規模の大きい職種です。
          一方、公認会計士，税理士や小・中学校教員は55〜59歳で900万円を超えますが、50〜54歳では800万円台にとどまります。
          年収900万円は、多くの職種で50代の平均に相当する水準といえます。
        </p>

        <h2>従業員1,000人以上の企業で900万円以上になる職種</h2>
        <p className="mb-4">
          1,000人以上の企業に限った全年齢の平均で900万円以上の職種は{OVER_BIG.length}職種です。
          企業規模計では900万円未満の{BIG_ONLY.map((x) => `${x.k}（${f1(x.y)}→${f1(x.big)}）`).join("・")}が900万円以上になります。
        </p>
        <p className="mb-4">
          反対に、{SMALL_HIGHER.map((x) => `${x.k}（${f1(x.y)}→${f1(x.big)}）`).join("・")}は1,000人以上の企業のほうが低くなります。
          開業医や法律事務所など、従業員の少ない事業所で高い年収を得ている人が多いためと考えられます（統計から理由までは分かりません）。
        </p>
        <p className="mb-10">
          1,000人以上の企業の50〜54歳に限ると、900万円以上の職種は{OVER_B5054.length}職種まで増え、営業職（その他の営業職業従事者{f1(ROWS.find((x) => x.k === "その他の営業職業従事者")?.b5054 ?? 0)}）や建築技術者、著述家，記者，編集者も含まれます。
          大企業で長く勤めると、900万円は専門職以外でも届く水準です。
        </p>

        <h2>年収900万円を超える人の割合</h2>
        <p className="mb-4">
          国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者{(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、年収900万円超の人は約{Math.round(OVER900_THOUSAND / 10).toLocaleString("ja-JP")}万人で、{shareAbove(900)}です（当サイト集計）。
          800万円超900万円以下の階級には約{Math.round(BAND_800_900 / 10).toLocaleString("ja-JP")}万人がいます。この統計にはパート・アルバイトも含まれるため、正社員だけで見た割合はこれより高くなります。
        </p>
        <p className="mb-10">
          年収900万円の手取りは<Link href="/knowledge/tedori-900man/" className={link}>年収900万円の手取り</Link>で試算しています。144職種すべての順位は<Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link>に掲載しています。
        </p>

        <h2>統計を読むときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "職業の平均であり、個人の年収ではない", d: "同じ職種でも年齢・経験・勤務先で年収は大きく異なります。平均が900万円以上の職種でも、全員が900万円を超えるわけではありません。" },
            { t: "残業代は含まない", d: "所定内給与額と賞与から計算しているため、残業の多い職種では実際の年収がこの値より高くなります。" },
            { t: "賞与は前年1年間の支給額", d: "年間賞与は令和6年1年間の支給額です。常用労働者10人以上の事業所が対象で、個人事業主やフリーランス、役員は含まれません。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/tedori-900man/" className={link}>年収900万円の手取り</Link></li>
          <li><Link href="/knowledge/nenshu-800man-shokugyo/" className={link}>年収800万円の職業</Link></li>
          <li><Link href="/knowledge/nenshu-1000man-shokugyo/" className={link}>平均年収1000万円を超える職業</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
