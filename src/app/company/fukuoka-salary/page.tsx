import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "福岡の企業 年収ランキング【有価証券報告書】上場企業と中核子会社71社｜1位 若築建設・2位 安川電機・3位 九州電力",
  description:
    "福岡県に本社がある上場企業89社の有価証券報告書を原本で確認し、従業員100人以上の71社を平均年間給与の順に並べました。1位は若築建設の約877万円、2位は安川電機の約859万円です。全社の平均年齢・従業員数・書類番号も掲載しています。",
  alternates: { canonical: "/company/fukuoka-salary/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "福岡の企業 年収ランキング【有価証券報告書】71社",
    description: "福岡県に本社がある上場企業と中核子会社の平均年間給与を、有価証券報告書の原本の値で比較しています。",
  },
};

const CHECKED = "2026年12月18日";
const PDF = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;
const link = "text-teal font-bold hover:underline";
const man = (y: number) => `約${Math.floor(y / 10000).toLocaleString("ja-JP")}万円`;

// 有価証券報告書「従業員の状況」（EDINETの原本PDFで2026-12-18に確認）。従業員100人以上
// [会社, 持株会社（最大人員会社の値を使った場合）, 平均年間給与（円）, 平均年齢, 従業員数, 決算期, 書類番号, EDINETの業種, 企業ページ]
const MAIN: [string, string, number, string, number, string, string, string, string][] = [
  ["若築建設", "", 8776664, "44.0歳", 808, "2026年3月期", "S100YHAB", "建設業", ""],
  ["安川電機", "", 8599531, "42.7歳", 3114, "2026年2月期", "S100Y69H", "電気機器", "yaskawa"],
  ["九州電力", "キューデンHD", 8420008, "42.1歳", 4383, "2026年3月期", "S100YHHO", "電気・ガス業", "kyuden"],
  ["YE DIGITAL", "", 7980000, "42.5歳", 528, "2026年2月期", "S100Y56T", "情報・通信業", ""],
  ["富士ピー・エス", "", 7956439, "44.2歳", 434, "2026年3月期", "S100YG4M", "建設業", ""],
  ["TOTO", "", 7812740, "45.2歳", 7758, "2026年3月期", "S100YC72", "ガラス・土石製品", ""],
  ["ヌーラボ", "", 7762746, "38.5歳", 189, "2026年3月期", "S100YH55", "サービス業", ""],
  ["福岡銀行", "ふくおかフィナンシャルグループ", 7747000, "37.8歳", 3681, "2026年3月期", "S100YFNB", "銀行業", ""],
  ["リックス", "", 7726000, "37.4歳", 502, "2026年3月期", "S100YGQ4", "卸売業", ""],
  ["西部電機", "", 7702000, "39.4歳", 620, "2026年3月期", "S100YLBS", "機械", ""],
  ["クラフティア", "", 7620000, "38.9歳", 6886, "2026年3月期", "S100YI0L", "建設業", ""],
  ["山九", "", 7308000, "41.3歳", 12452, "2026年3月期", "S100YJRS", "陸運業", "sankyu"],
  ["九州リースサービス", "", 7140964, "42.4歳", 126, "2026年3月期", "S100YHO7", "その他金融業", ""],
  ["三井ハイテック", "", 7122727, "38.9歳", 2449, "2026年1月期", "S100XZDC", "電気機器", ""],
  ["スターフライヤー", "", 6967000, "38.7歳", 806, "2026年3月期", "S100YJFT", "空運業", "starflyer"],
  ["正興電機製作所", "", 6916000, "42.3歳", 629, "2025年12月期", "S100XU9B", "電気機器", ""],
  ["ヤマエ久野", "ヤマエグループHD", 6899000, "40.0歳", 1058, "2026年3月期", "S100YE2O", "卸売業", ""],
  ["西日本シティ銀行", "西日本フィナンシャルHD", 6878000, "39.3歳", 3267, "2026年3月期", "S100YEOV", "銀行業", ""],
  ["西部技研", "", 6789000, "40.8歳", 415, "2025年12月期", "S100XTV5", "機械", ""],
  ["南陽", "", 6635000, "41.3歳", 158, "2026年3月期", "S100YCGG", "卸売業", ""],
  ["西日本鉄道", "", 6519510, "46.3歳", 5009, "2026年3月期", "S100YAAB", "陸運業", ""],
  ["BCC", "RKB毎日HD", 6509000, "42.0歳", 337, "2026年3月期", "S100YJDD", "情報・通信業", ""],
  ["日本タングステン", "", 6432167, "40.0歳", 413, "2026年3月期", "S100YIQP", "電気機器", ""],
  ["Fusic", "", 6427000, "34.7歳", 146, "2026年6月期", "S100Z3D3", "情報・通信業", ""],
  ["九州旅客鉄道（JR九州）", "", 6399403, "42.5歳", 6483, "2026年3月期", "S100Y6HR", "陸運業", ""],
  ["明光商会", "三井松島HD", 6338000, "45.8歳", 270, "2026年3月期", "S100YBV8", "その他製品", ""],
  ["西部ガス", "西部ガスHD", 6284071, "42.0歳", 856, "2026年3月期", "S100YE54", "電気・ガス業", ""],
  ["プラッツ", "", 6274000, "40.0歳", 111, "2026年6月期", "S100YMFV", "その他製品", ""],
  ["ナフコ", "", 6134158, "41.7歳", 1227, "2026年3月期", "S100YJ0H", "小売業", ""],
  ["アイキューブドシステムズ", "", 6119000, "35.4歳", 153, "2026年6月期", "S100Z39X", "情報・通信業", ""],
  ["高田工業所", "", 6059872, "41.5歳", 1333, "2026年3月期", "S100YGU2", "建設業", ""],
  ["ゼンリン", "", 6013242, "47.1歳", 2441, "2026年3月期", "S100YD65", "情報・通信業", ""],
  ["昭和鉄工", "", 6002242, "40.0歳", 392, "2026年3月期", "S100YE8F", "金属製品", ""],
  ["日本乾溜工業", "", 5924104, "46歳1か月", 211, "2026年9月期", "S100ZOKN", "建設業", ""],
  ["大石産業", "", 5868000, "40.6歳", 372, "2026年3月期", "S100YE9U", "パルプ・紙", ""],
  ["協立エアテック", "", 5767000, "46.6歳", 311, "2025年12月期", "S100XUIL", "金属製品", ""],
  ["イフジ産業", "", 5747000, "38.5歳", 135, "2026年3月期", "S100Y9CI", "食料品", ""],
  ["ベガコーポレーション", "", 5709000, "35.8歳", 277, "2026年3月期", "S100YIJ8", "小売業", ""],
  ["山下医科器械", "ヤマシタヘルスケアHD", 5704852, "42.0歳", 524, "2026年5月期", "S100YXFY", "卸売業", ""],
  ["グリーンクロス", "グリーンクロスHD", 5578000, "39.4歳", 745, "2026年4月期", "S100YSCR", "卸売業", ""],
  ["レイヤード", "", 5506568, "35.6歳", 105, "2026年6月期", "S100Z4Z3", "情報・通信業", ""],
  ["筑邦銀行", "", 5499000, "37.7歳", 523, "2026年3月期", "S100YE9H", "銀行業", ""],
  ["室町ケミカル", "", 5434000, "40.2歳", 199, "2026年5月期", "S100YYBG", "医薬品", ""],
  ["はせがわ", "", 5389000, "45.7歳", 757, "2026年3月期", "S100YDVL", "小売業", ""],
  ["鳥越製粉", "", 5326849, "42.9歳", 223, "2025年12月期", "S100XTAP", "食料品", ""],
  ["ピエトロ", "", 5320000, "37歳3か月", 313, "2026年3月期", "S100YFQA", "食料品", ""],
  ["アプライド", "", 5268000, "34.5歳", 410, "2026年3月期", "S100YDKO", "小売業", ""],
  ["マルタイ", "", 5184034, "44.9歳", 179, "2026年3月期", "S100YG8L", "食料品", ""],
  ["小野建", "", 5140348, "39歳2か月", 994, "2026年3月期", "S100YK40", "卸売業", ""],
  ["第一交通産業", "", 5121604, "42.3歳", 296, "2026年3月期", "S100Y9O5", "陸運業", ""],
  ["コスモス薬品", "", 5100432, "32.1歳", 5977, "2026年5月期", "S100YYDI", "小売業", ""],
  ["ホープ", "", 5085000, "34.9歳", 209, "2026年3月期", "S100YMFF", "サービス業", ""],
  ["メディアファイブ", "", 5021000, "33.2歳", 230, "2026年5月期", "S100YYIA", "情報・通信業", ""],
  ["ヤマウ", "ヤマウHD", 5020651, "47.1歳", 447, "2026年3月期", "S100YG9T", "ガラス・土石製品", ""],
  ["大英産業", "", 5012259, "39.2歳", 215, "2025年9月期", "S100XC53", "不動産業", ""],
  ["サニックス", "サニックスHD", 5006000, "44.7歳", 1023, "2026年3月期", "S100YKAR", "サービス業", ""],
  ["丸東産業", "", 4986000, "41.1歳", 355, "2026年2月期", "S100Y5LD", "化学", ""],
  ["越智産業", "OCHI HD", 4919000, "46.0歳", 369, "2026年3月期", "S100YFNF", "卸売業", ""],
  ["ニッポンインシュア", "", 4817000, "37.0歳", 118, "2025年9月期", "S100XCA4", "その他金融業", ""],
  ["イオン九州", "", 4811193, "47歳2か月", 5316, "2026年2月期", "S100Y4YP", "小売業", ""],
  ["トライアルカンパニー", "トライアルHD", 4786000, "41.2歳", 4686, "2026年6月期", "S100Z3TN", "小売業", ""],
  ["ニッタイ工業", "日創グループ", 4735000, "44.6歳", 135, "2026年8月期", "S100ZJO1", "金属製品", ""],
  ["トランスジェニック", "トランスジェニックグループ", 4706000, "44.7歳", 117, "2026年3月期", "S100YCRI", "サービス業", ""],
  ["梅の花グループ", "", 4666718, "44.5歳", 134, "2026年4月期", "S100YSIF", "小売業", ""],
  ["シダー", "", 4567000, "46.5歳", 1158, "2026年3月期", "S100YJJS", "サービス業", ""],
  ["HYUGA PRIMARY CARE", "", 4536000, "38.0歳", 882, "2026年3月期", "S100YI10", "小売業", ""],
  ["力の源カンパニー", "力の源HD", 4451000, "33.2歳", 405, "2026年3月期", "S100YLK6", "小売業", ""],
  ["きょくとう", "", 4258775, "49.5歳", 141, "2026年2月期", "S100Y6G1", "サービス業", ""],
  ["マツモト", "", 4250000, "45歳5か月", 164, "2026年4月期", "S100YRR3", "その他製品", ""],
  ["井筒屋", "", 3848550, "51.4歳", 548, "2026年2月期", "S100Y6HY", "小売業", ""],
  ["さわやか倶楽部", "ウチヤマHD", 3392000, "45.3歳", 2284, "2026年3月期", "S100YJMS", "サービス業", ""]
];
// 順位に入れていない会社 [会社, 平均年間給与（円）, 平均年齢, 従業員数, 決算期, 書類番号, 理由]
const OTHER: [string, number, string, number, string, string, string][] = [
  ["ロイヤルHD", 7612000, "46.9歳", 106, "2025年12月期", "S100XSL6", "持株会社の本社のみ"],
  ["岡野バルブ製造", 7230740, "43.2歳", 179, "2025年9月期", "S100XBYD", "決算期変更による10か月の事業年度"],
  ["QPS研究所", 7229000, "43.2歳", 72, "2026年5月期", "S100YYOW", "QPSHDの最大人員会社"],
  ["ミスターマックス・HD", 6435706, "41.8歳", 95, "2026年2月期", "S100Y58I", "持株会社の本社のみ"],
  ["コーセーアールイー", 6151000, "41.5歳", 69, "2026年1月期", "S100XXPI", "従業員100人未満"],
  ["メディア総研", 6113000, "37.6歳", 51, "2026年7月期", "S100Z8T1", "従業員100人未満"],
  ["ピー・ビーシステムズ", 6112395, "42.8歳", 73, "2025年9月期", "S100XCY2", "従業員100人未満"],
  ["ワールドHD", 5998000, "46.0歳", 49, "2025年12月期", "S100XRUO", "持株会社の本社のみ"],
  ["ビジネス・ワンHD", 5872932, "56.2歳", 37, "2026年3月期", "S100YHAI", "持株会社の本社のみ"],
  ["CGSHD", 5609000, "42.8歳", 16, "2025年12月期", "S100XRYC", "持株会社の本社のみ"],
  ["テノ．HD", 5217000, "40.5歳", 37, "2025年12月期", "S100XRYQ", "持株会社の本社のみ"],
  ["トラストパーク", 5128000, "35.0歳", 90, "2026年6月期", "S100Z4N9", "トラストHDの最大人員会社"],
  ["GLC GROUP", 4834000, "36.5歳", 96, "2025年12月期", "S100XTGG", "従業員100人未満"],
  ["才田砕石工業", 4645180, "51.5歳", 51, "2026年6月期", "S100YZ8R", "サイタHDの最大人員会社"],
  ["リプライオリティ", 4611000, "38.1歳", 69, "2025年9月期", "S100XDDC", "従業員100人未満"],
  ["国際漢方研究所", 4521538, "51.3歳", 26, "2026年7月期", "S100Z9WP", "売れるネット広告社グループの最大人員会社"],
  ["フォーシーズHD", 3568000, "45.1歳", 88, "2025年9月期", "S100XCAO", "従業員100人未満"],
  ["フロンティア", 3414000, "42.0歳", 20, "2025年11月期", "S100XMWH", "従業員100人未満"]
];
// 持株会社の本社と、最大人員会社の比較 [グループ, 本社の給与, 本社の人数, 最大人員会社, 給与]
const HD: [string, number, number, string, number][] = [
  ["RKB毎日ホールディングス", 12305000, 22, "BCC", 6509000],
  ["トライアルホールディングス", 11379000, 113, "トライアルカンパニー", 4786000],
  ["三井松島ホールディングス", 10964000, 45, "明光商会", 6338000],
  ["西日本フィナンシャルホールディングス", 9742000, 7, "西日本シティ銀行", 6878000],
  ["ふくおかフィナンシャルグループ", 7789000, 328, "福岡銀行", 7747000],
  ["OCHIホールディングス", 7571000, 46, "越智産業", 4919000],
  ["ヤマエグループホールディングス", 6957000, 123, "ヤマエ久野", 6899000],
];
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const h = Math.floor(s.length / 2);
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};
const INDUSTRY = [...new Set(MAIN.map((x) => x[7]))]
  .map((g) => ({ g, v: MAIN.filter((x) => x[7] === g) }))
  .filter((x) => x.v.length >= 4)
  .map((x) => ({ g: x.g, n: x.v.length, m: median(x.v.map((y) => y[2])), top: x.v[0] }))
  .sort((a, b) => b.m - a.m);

const faqData = [
  {
    q: "福岡で年収が一番高い企業はどこですか？",
    a: "従業員100人以上の会社では、若築建設の約877万円（2026年3月期・808人・平均44.0歳）が最も高くなっています。2位は安川電機の約859万円、3位は九州電力の約842万円です。福岡県に本社がある上場企業と、その中核となる子会社を対象にした順位です。",
  },
  {
    q: "福岡の大企業で年収が高いのはどこですか？",
    a: "従業員3,000人以上の会社に絞ると、安川電機（約859万円）、九州電力（約842万円）、TOTO（約781万円）、福岡銀行（約774万円）、クラフティア（約762万円）、山九（約730万円）の順です。クラフティアは旧社名を九電工といいます。",
  },
  {
    q: "福岡のIT企業で年収が高いのはどこですか？",
    a: "YE DIGITALの約798万円（528人）と、プロジェクト管理ツールを提供するヌーラボの約776万円（189人）が上位です。Fusicは約642万円、アイキューブドシステムズは約611万円で、この2社は平均年齢が35歳前後です。",
  },
  {
    q: "トヨタ自動車九州やLINEヤフーなどが入っていないのはなぜですか？",
    a: "有価証券報告書で会社単独の平均年間給与を確認できる会社だけを対象にしているためです。県外に本社がある会社の福岡拠点や、有価証券報告書を提出していない非上場の会社は含めていません。",
  },
  {
    q: "平均年間給与は手取りですか？",
    a: "手取りではなく、税金と社会保険料を引く前の額面です。賞与と残業代などの基準外賃金を含みます。年代や職種ごとの金額は有価証券報告書に書かれていないため、求人票と面接で確認してください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "福岡の企業 年収ランキング【有価証券報告書】上場企業と中核子会社71社",
  dateModified: "2026-12-18",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/fukuoka-salary/" },
  inLanguage: "ja",
};
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "福岡の企業 年収ランキング" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            福岡の企業 年収ランキング【有価証券報告書】上場企業と中核子会社{MAIN.length}社
          </h1>
          <p className="text-text-secondary leading-relaxed">
            福岡県に本社がある会社の平均年間給与は、<strong>1位 若築建設（{man(8776664)}）、2位 安川電機（{man(8599531)}）、3位 九州電力（{man(8420008)}）</strong>の順です。
            EDINETのコードリストで福岡県に所在する上場90社を抽出し、有価証券報告書を確認できた89社の直近の値を原本で調べました（{CHECKED}確認）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-3">
            順位の対象は従業員100人以上の{MAIN.length}社です。中央に位置する会社（36位）の平均年間給与は{man(median(MAIN.map((x) => x[2])))}で、700万円以上は{MAIN.filter((x) => x[2] >= 7000000).length}社、600万円以上は{MAIN.filter((x) => x[2] >= 6000000).length}社あります。
          </p>
        </div>

        <h2>福岡の企業 年収ランキング（従業員100人以上・{MAIN.length}社）</h2>
        <p className="mb-4">持株会社は本社の人数が少なく、実際に働く会社の水準を表しにくいため、有価証券報告書に載っている「従業員数が最も多いグループ会社」の値で順位を付けています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">会社</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-left rounded-tr-lg">決算期・出典</th>
              </tr>
            </thead>
            <tbody>
              {MAIN.map((x, i) => (
                <tr key={x[0]} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{i + 1}</td>
                  <td className="p-3">
                    {x[8] ? <Link href={`/company/${x[8]}/`} className={link}>{x[0]}</Link> : x[0]}
                    {x[1] && <span className="block text-xs text-text-muted">{x[1]}の子会社</span>}
                  </td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">{man(x[2])}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x[3]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x[4].toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-xs whitespace-nowrap">{x[5]}・<a href={PDF(x[6])} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x[6]}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社の有価証券報告書「従業員の状況」の平均年間給与（賞与と基準外賃金を含む額面・万円未満切り捨て）。S100から始まる番号はEDINETの書類番号です。子会社の値は親会社の有価証券報告書に記載されたもので、子会社の本社や勤務地は福岡県外の場合があります。決算期は会社によって異なります。
          九州電力は、キューデンホールディングスが株式移転で上場会社となったため、同社の完全子会社として、九州電力が提出した2026年3月期の有価証券報告書の値を使用しています。
        </p>
        <p className="mb-10">
          平均年間給与は、平均年齢や雇用区分の範囲によって変わります。たとえば九州旅客鉄道（JR九州）は、勤務エリアなどが限定された社員を含む6,483人の平均が{man(6399403)}で、正社員5,621人に限ると{man(6794513)}です。
          ゼンリンも、全体の2,441人では{man(6013242)}、総合職・専門職の1,211人では{man(6814822)}と、有価証券報告書に両方の値を記載しています。
        </p>

        <h2>業種別に見た福岡の企業の年収</h2>
        <p>上の{MAIN.length}社を、EDINETのコードリストの業種（子会社は親会社の業種）で分け、4社以上ある業種の中央値を並べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className="p-3 text-right">社数</th>
                <th className="p-3 text-right">中央値</th>
                <th className="p-3 text-left rounded-tr-lg">最も高い会社</th>
              </tr>
            </thead>
            <tbody>
              {INDUSTRY.map((x) => (
                <tr key={x.g} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.g}</td>
                  <td className="p-3 text-right">{x.n}社</td>
                  <td className="p-3 text-right whitespace-nowrap">{man(x.m)}</td>
                  <td className="p-3">{x.top[0]}（{man(x.top[2])}）</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10 text-xs text-text-muted">※中央値は当サイトの計算です。小売業には、飲食店や調剤薬局を運営する会社も含まれます。</p>

        <h2>持株会社の本社と、従業員が最も多い会社の差</h2>
        <p>「年収1,000万円超の福岡企業」として紹介される金額には、人数の少ない持株会社の本社だけの値が含まれることがあります。有価証券報告書に両方の値がある主なグループを比べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">グループ</th>
                <th className="p-3 text-right">持株会社の本社</th>
                <th className="p-3 text-right">従業員が最も多い会社</th>
                <th className="p-3 text-right rounded-tr-lg">差</th>
              </tr>
            </thead>
            <tbody>
              {HD.map((x) => (
                <tr key={x[0]} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{man(x[1])}（{x[2]}人）</td>
                  <td className="p-3 text-right">{x[3]} {man(x[4])}</td>
                  <td className="p-3 text-right whitespace-nowrap">{man(x[1] - x[4])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          差が最も大きいのはトライアルホールディングスです。店舗を運営するトライアルカンパニー（4,686人）の平均は、本社113人の半分以下です。
          RKB毎日ホールディングスでは、放送局のRKB毎日放送（201人）は{man(11931000)}と高く、従業員が最も多いBCC（337人）と大きな開きがあります。応募するときは、求人の雇用主がどの会社かを確認してください。
        </p>

        <h2>順位に入れていない会社（{OTHER.length}社）</h2>
        <p>従業員が100人未満の会社、持株会社の本社の値しか確認できない会社、事業年度が12か月でない会社は、順位から外して掲載しています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-left">外した理由</th>
                <th className="p-3 text-left rounded-tr-lg">決算期・出典</th>
              </tr>
            </thead>
            <tbody>
              {OTHER.map((x) => (
                <tr key={x[0]} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{man(x[1])}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x[2]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x[3]}人</td>
                  <td className="p-3 text-xs">{x[6]}{x[3] < 100 && !x[6].includes("100人未満") ? "（100人未満）" : ""}</td>
                  <td className="p-3 text-xs whitespace-nowrap">{x[4]}・<a href={PDF(x[5])} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x[5]}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※上場90社のうち新日本製薬は、EDINETで直近1年以内に提出された有価証券報告書を確認できなかったため、どちらの表にも含めていません（{CHECKED}時点）。</p>

        <h2>福岡で年収を上げる転職の進め方</h2>
        <ul className="mb-10">
          <li><strong>県の平均と比べる：</strong>厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出した福岡県の年収の目安は約500.3万円です。集計の対象や平均年齢が違うため、有価証券報告書の平均年間給与とは単純に比較できませんが、求人の提示額を見るときの参考になります。</li>
          <li><strong>雇用主と雇用区分を確かめる：</strong>同じグループでも、持株会社、事業会社、地域限定の社員で給与の体系が異なります。</li>
          <li><strong>平均年齢も見る：</strong>平均年齢が高い会社ほど平均年間給与は高く出やすくなります。自分の年代の金額は、面接や条件提示のときに確認してください。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/area/fukuoka/" className={link}>福岡でおすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/kumamoto-heikin-nenshu/" className={link}>熊本県の平均年収</Link></li>
          <li><Link href="/company/osaka-salary/" className={link}>大阪の企業 年収ランキング</Link></li>
          <li><Link href="/company/kyoto-salary/" className={link}>京都の企業 年収ランキング</Link></li>
          <li><Link href="/company/tetsudo-salary/" className={link}>鉄道会社の年収ランキング</Link></li>
          <li><Link href="/company/denryoku-gas-salary/" className={link}>電力・ガス会社の年収ランキング</Link></li>
          <li><Link href="/company/" className={link}>企業別転職ガイド</Link></li>
        </ul>

        <h2>出典</h2>
        <ul className="text-xs text-text-muted space-y-1">
          <li>各社の有価証券報告書（EDINET・書類番号は表に記載）</li>
          <li><a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/codelist/Edinetcode.zip" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">金融庁 EDINETコードリスト（2026年12月17日現在）</a></li>
          <li><a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1</a></li>
        </ul>
      </article>
    </>
  );
}
