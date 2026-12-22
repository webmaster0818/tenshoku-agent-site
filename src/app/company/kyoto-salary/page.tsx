import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "京都の企業 年収ランキング【有価証券報告書】上場企業と中核子会社55社｜任天堂・島津製作所・オムロンほか",
  description:
    "京都府に本社がある上場企業62社の有価証券報告書を原本で確認し、従業員100人以上の55社を平均年間給与の順に並べました。任天堂は約982万円、島津製作所は約924万円です。全社の平均年齢・従業員数・書類番号も掲載しています。",
  alternates: { canonical: "/company/kyoto-salary/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "京都の企業 年収ランキング【有価証券報告書】55社",
    description: "京都府に本社がある上場企業と中核子会社の平均年間給与を、有価証券報告書の原本の値で比較しています。",
  },
};

const CHECKED = "2026年12月21日";
const PDF = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;
const link = "text-teal font-bold hover:underline";
const man = (y: number) => `約${Math.floor(y / 10000).toLocaleString("ja-JP")}万円`;

// align：列ごとの寄せ（l＝左・r＝右）
function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 有価証券報告書「従業員の状況」（EDINETの原本PDFで2026-12-21に確認）。従業員100人以上
// [会社, 持株会社（最大人員会社の値を使った場合）, 平均年間給与（円）, 平均年齢, 従業員数, 決算期, 書類番号, EDINETの業種, 企業ページ]
const MAIN: [string, string, number, string, number, string, string, string, string][] = [
  ["SCREENセミコンダクターソリューションズ", "SCREENホールディングス", 11394000, "43.4歳", 1373, "2026年3月期", "S100YK9N", "電気機器", "screen-hd"],
  ["任天堂", "", 9824708, "40.5歳", 3084, "2026年3月期", "S100Y9NX", "その他製品", "nintendo"],
  ["日本新薬", "", 9349000, "41.8歳", 1902, "2026年3月期", "S100YGRG", "医薬品", ""],
  ["島津製作所", "", 9240736, "43.9歳", 3779, "2026年3月期", "S100YGJF", "精密機器", ""],
  ["オムロン", "", 8882000, "44.5歳", 3855, "2026年3月期", "S100YG81", "電気機器", ""],
  ["村田製作所", "", 8382000, "40.5歳", 11174, "2026年3月期", "S100YHPY", "電気機器", "murata"],
  ["ニデック", "", 8225093, "43.7歳", 1786, "2026年3月期", "S100Z5CA", "電気機器", "nidec"],
  ["三洋化成工業", "", 8220000, "42.9歳", 1267, "2026年3月期", "S100YC0P", "化学", ""],
  ["堀場製作所", "", 8209409, "42.8歳", 1573, "2025年12月期", "S100XSIJ", "電気機器", "horiba"],
  ["GSユアサ", "ジーエス・ユアサ コーポレーション", 8142305, "42.2歳", 2623, "2026年3月期", "S100YH71", "電気機器", ""],
  ["松風", "", 8113619, "42.7歳", 536, "2026年3月期", "S100YGMA", "精密機器", ""],
  ["第一工業製薬", "", 8054710, "41.4歳", 611, "2026年3月期", "S100YCSC", "化学", ""],
  ["ローム", "", 8035000, "42.4歳", 4199, "2026年3月期", "S100YF41", "電気機器", "rohm"],
  ["たけびし", "", 7909000, "39.7歳", 449, "2026年3月期", "S100YHGY", "卸売業", ""],
  ["マクセル", "", 7696374, "44.6歳", 1286, "2026年3月期", "S100YJH7", "電気機器", ""],
  ["エスケーエレクトロニクス", "", 7476000, "42.8歳", 245, "2026年9月期", "S100ZNOU", "電気機器", ""],
  ["NISSHA", "", 7419000, "42.6歳", 724, "2025年12月期", "S100XS06", "その他製品", ""],
  ["京セラ", "", 7397108, "40.1歳", 19667, "2026年3月期", "S100YF47", "電気機器", ""],
  ["TOWA", "", 7386835, "39.2歳", 716, "2026年3月期", "S100YERT", "機械", ""],
  ["新日本理化", "", 7301000, "45.3歳", 283, "2026年3月期", "S100YGXD", "化学", ""],
  ["サムコ", "", 7195984, "41.1歳", 201, "2026年7月期", "S100Z9F4", "機械", ""],
  ["京都銀行", "京都フィナンシャルグループ", 7115000, "39.1歳", 3314, "2026年3月期", "S100YEHZ", "銀行業", ""],
  ["宝酒造", "宝ホールディングス", 6971000, "46.3歳", 1243, "2026年3月期", "S100YINV", "食料品", ""],
  ["ニチコン", "", 6913636, "45.5歳", 623, "2026年3月期", "S100YLMG", "電気機器", ""],
  ["王将フードサービス", "", 6620000, "37.1歳", 2439, "2026年3月期", "S100YHJQ", "小売業", ""],
  ["星和電機", "", 6565450, "44.1歳", 527, "2025年12月期", "S100XVH2", "電気機器", ""],
  ["グンゼ", "", 6522406, "42.8歳", 1299, "2026年3月期", "S100YGEM", "繊維製品", ""],
  ["YUSHIN", "", 6457402, "42.1歳", 474, "2026年3月期", "S100YJC5", "機械", ""],
  ["サンコール", "", 6447456, "42.5歳", 493, "2026年3月期", "S100YKOJ", "金属製品", ""],
  ["金下建設", "", 6182840, "48.5歳", 163, "2025年12月期", "S100XT0W", "建設業", ""],
  ["ダイニック", "", 6149442, "42.2歳", 611, "2026年3月期", "S100YFSH", "繊維製品", ""],
  ["不二電機工業", "", 6125810, "42歳5か月", 114, "2026年1月期", "S100XZWO", "電気機器", ""],
  ["ムーンバット", "", 6099110, "41.5歳", 127, "2026年3月期", "S100YDWL", "卸売業", ""],
  ["システム ディ", "", 5932000, "36.5歳", 281, "2025年10月期", "S100XHGC", "情報・通信業", ""],
  ["京都機械工具", "", 5815766, "40.6歳", 205, "2026年3月期", "S100YJPO", "金属製品", ""],
  ["ファーマフーズ", "", 5800000, "40.1歳", 144, "2026年7月期", "S100Z9MI", "食料品", ""],
  ["日東精工", "", 5774314, "42.3歳", 519, "2025年12月期", "S100XVV3", "金属製品", ""],
  ["中央倉庫", "", 5706726, "41.4歳", 258, "2026年3月期", "S100YF4M", "倉庫・運輸関連", ""],
  ["コタ", "", 5705000, "35.0歳", 395, "2026年3月期", "S100YYQN", "化学", ""],
  ["佐川急便", "SGホールディングス", 5641733, "44.2歳", 38920, "2026年3月期", "S100Y9P7", "陸運業", "sg-holdings"],
  ["ファルコバイオシステムズ", "ファルコホールディングス", 5625192, "42.7歳", 551, "2026年3月期", "S100YIIX", "サービス業", ""],
  ["ニチダイ", "", 5491901, "42.3歳", 344, "2026年3月期", "S100YGVK", "機械", ""],
  ["シライ電子工業", "", 5373000, "46.6歳", 359, "2026年3月期", "S100YEDB", "電気機器", ""],
  ["野崎印刷紙業", "", 5239000, "47.5歳", 377, "2026年3月期", "S100YEXP", "その他製品", ""],
  ["SAKIGAKEホールディングス", "", 5198000, "36.1歳", 382, "2025年12月期", "S100XTBZ", "小売業", ""],
  ["京写", "", 5084000, "42.5歳", 262, "2026年3月期", "S100YHX8", "電気機器", ""],
  ["長栄", "", 5051000, "35.5歳", 261, "2026年3月期", "S100YCXS", "不動産業", ""],
  ["ハウスドゥ・ジャパン", "And Doホールディングス", 4930000, "33.9歳", 180, "2026年6月期", "S100Z3PT", "不動産業", ""],
  ["トーセ", "", 4918000, "35.9歳", 550, "2026年8月期", "S100ZIUS", "情報・通信業", ""],
  ["京都ホテル", "", 4852434, "39.9歳", 364, "2026年3月期", "S100YIC1", "サービス業", ""],
  ["クラウディアコスチュームサービス", "クラウディアホールディングス", 4841000, "34.3歳", 402, "2026年8月期", "S100ZIVB", "繊維製品", ""],
  ["LADVIK", "ワイズホールディングス", 4755000, "44.0歳", 111, "2026年3月期", "S100YDSY", "金属製品", ""],
  ["T.S.I", "", 4442944, "45.5歳", 505, "2025年12月期", "S100XU5X", "サービス業", ""],
  ["エスユーエス", "", 4372000, "31.0歳", 2388, "2025年9月期", "S100XBSY", "サービス業", ""],
  ["ワコール", "ワコールホールディングス", 4129365, "45.5歳", 3336, "2026年3月期", "S100YKJC", "繊維製品", ""]
];
// 順位に入れていない会社 [会社, 平均年間給与（円）, 平均年齢, 従業員数, 決算期, 書類番号, 理由]
const OTHER: [string, number, string, number, string, string, string][] = [
  ["キング", 7392000, "43.7歳", 82, "2026年3月期", "S100YKP8", "従業員100人未満"],
  ["アミタホールディングス", 6167000, "37.9歳", 85, "2025年12月期", "S100XRZ8", "従業員100人未満"],
  ["京進", 5016954, "39.0歳", 783, "2026年2月期", "S100Y613", "決算期変更による9か月の事業年度"],
  ["京福電気鉄道", 4986000, "39.1歳", 96, "2026年3月期", "S100YEN3", "従業員100人未満"],
  ["フジックス", 4475512, "52.0歳", 99, "2026年3月期", "S100YHMW", "従業員100人未満"],
  ["白鳩", 4214898, "40.6歳", 80, "2025年11月期", "S100XN0D", "従業員100人未満"],
  ["エリッツホールディングス", 3933250, "38.5歳", 51, "2025年9月期", "S100XCQ3", "従業員100人未満"]
];
// 持株会社の本社と、最大人員会社の比較 [持株会社, 本社の給与, 本社の人数, 最大人員会社, 給与]
const HD: [string, number, number, string, number][] = [
  ["ワイズホールディングス", 8742000, 4, "LADVIK", 4755000],
  ["ジーエス・ユアサ コーポレーション", 10910113, 18, "GSユアサ", 8142305],
  ["SGホールディングス", 7864340, 242, "佐川急便", 5641733],
  ["ワコールホールディングス", 6204157, 103, "ワコール", 4129365],
  ["ファルコホールディングス", 7529698, 4, "ファルコバイオシステムズ", 5625192],
  ["京都フィナンシャルグループ", 8415000, 271, "京都銀行", 7115000],
  ["宝ホールディングス", 7640000, 193, "宝酒造", 6971000],
  ["クラウディアホールディングス", 5484000, 19, "クラウディアコスチュームサービス", 4841000],
  ["And Doホールディングス", 5290000, 115, "ハウスドゥ・ジャパン", 4930000],
  ["SCREENホールディングス", 10802000, 653, "SCREENセミコンダクターソリューションズ", 11394000]
];
const pay = MAIN.map((x) => x[2]);
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const h = Math.floor(s.length / 2);
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};
const over = (v: number) => pay.filter((x) => x >= v).length;
const INDUSTRY = [...new Set(MAIN.map((x) => x[7]))]
  .map((g) => ({ g, v: MAIN.filter((x) => x[7] === g) }))
  .filter((x) => x.v.length >= 4)
  .map((x) => ({ g: x.g, n: x.v.length, m: median(x.v.map((y) => y[2])), top: x.v[0] }))
  .sort((a, b) => b.m - a.m);
const BIG = MAIN.filter((x) => x[4] >= 3000);

const faqData = [
  {
    q: "京都で年収が一番高い企業はどこですか？",
    a: "従業員100人以上の会社では、SCREENホールディングスの子会社で半導体製造装置を手がけるSCREENセミコンダクターソリューションズの約1,139万円（1,373人・平均43.4歳）が最も高くなっています。上場している会社本体の値では、SCREENホールディングスが約1,080万円（653人）、任天堂が約982万円（3,084人）です。いずれも2026年3月期の有価証券報告書の値です。",
  },
  {
    q: "京都の大企業で年収が高いのはどこですか？",
    a: "従業員3,000人以上の会社に絞ると、任天堂（約982万円）、島津製作所（約924万円）、オムロン（約888万円）、村田製作所（約838万円）、ローム（約803万円）、京セラ（約739万円）、京都銀行（約711万円）の順です。",
  },
  {
    q: "ワコールの平均年間給与が低いのはなぜですか？",
    a: "有価証券報告書に理由は書かれていません。ワコール（3,336人）の値は約412万円で、注記には、全員が国内のワコール事業に所属していることと、賞与や基準外賃金を含むことが記載されています。職種や雇用区分ごとの内訳は載っていないため、応募する職種の給与は求人票で確認してください。",
  },
  {
    q: "イシダやオムロン ヘルスケアなどが入っていないのはなぜですか？",
    a: "有価証券報告書で会社単独の平均年間給与を確認できる会社だけを対象にしているためです。有価証券報告書を提出していない非上場の会社や、最大人員会社にあたらない子会社、府外に本社がある会社の京都拠点は含めていません。",
  },
  {
    q: "平均年間給与は手取りですか？",
    a: "手取りではなく、税金と社会保険料を引く前の額面です。賞与と残業代などの基準外賃金を含みます。年代や職種ごとの金額は有価証券報告書に書かれていないため、求人票と面接で確認してください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "京都の企業 年収ランキング【有価証券報告書】上場企業と中核子会社55社",
  dateModified: "2026-12-21",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/kyoto-salary/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "京都の企業 年収ランキング" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            京都の企業 年収ランキング【有価証券報告書】上場企業と中核子会社{MAIN.length}社
          </h1>
          <p className="text-text-secondary leading-relaxed">
            京都府に本社がある上場企業のグループで平均年間給与が高いのは、<strong>1位 SCREENセミコンダクターソリューションズ（{man(MAIN[0][2])}）、2位 任天堂（{man(MAIN[1][2])}）、3位 日本新薬（{man(MAIN[2][2])}）、4位 島津製作所（{man(MAIN[3][2])}）</strong>の順です。
            EDINETのコードリストで京都府に所在する上場63社を抽出し、有価証券報告書を確認できた62社の直近の値を原本で調べました（{CHECKED}確認）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-3">
            順位の対象は従業員100人以上の{MAIN.length}社です。中央に位置する会社（28位）の平均年間給与は{man(median(pay))}で、800万円以上は{over(8000000)}社、700万円以上は{over(7000000)}社、600万円以上は{over(6000000)}社あります。
          </p>
        </div>

        <h2>京都の企業 年収ランキング（従業員100人以上・{MAIN.length}社）</h2>
        <p className="mb-4">持株会社は本社の人数が少なく、実際に働く会社の水準を表しにくいため、有価証券報告書に「従業員数が最も多い会社（最大人員会社）」の値が載っている場合は、その会社の値で順位を付けています。</p>
        <Table
          head={["順位", "会社", "平均年間給与", "平均年齢", "従業員数", "決算期・出典"]}
          align="lLrrrl"
          rows={MAIN.map((x, i) => [
            i + 1,
            <span key="n">
              {x[8] ? <Link href={`/company/${x[8]}/`} className={link}>{x[0]}</Link> : x[0]}
              {x[1] && <span className="block text-xs text-text-muted">{x[1]}の子会社</span>}
            </span>,
            <strong key="p">{man(x[2])}</strong>,
            x[3],
            `${x[4].toLocaleString("ja-JP")}人`,
            <span key="s" className="text-xs">{x[5]}・<a href={PDF(x[6])} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x[6]}</a></span>,
          ])}
        />
        <p className="text-xs text-text-muted mb-10">
          ※各社の有価証券報告書「従業員の状況」の平均年間給与（賞与と基準外賃金を含む額面・万円未満切り捨て）。S100から始まる番号はEDINETの書類番号です。子会社の値は親会社の有価証券報告書に記載されたもので、子会社の本社や勤務地は京都府外の場合があります。決算期は会社によって異なります。
          ファーマフーズは百万円単位（5.8百万円）、ローム・オムロンなどは千円単位で記載された値です。
        </p>

        <h2>従業員3,000人以上の会社だけで比べた場合</h2>
        <p>従業員数が多い会社ほど、特定の部門や職種に偏らない平均に近づきます。3,000人以上の{BIG.length}社を並べました。</p>
        <Table
          head={["会社", "平均年間給与", "平均年齢", "従業員数"]}
          align="lrrr"
          rows={BIG.map((x) => [x[0], man(x[2]), x[3], `${x[4].toLocaleString("ja-JP")}人`])}
        />
        <p className="mb-10">
          電子部品・精密機器の大手が上位に並びます。最も人数の多い佐川急便（38,920人）は、親会社の有価証券報告書で全員がデリバリー事業に属すると記載されています。
        </p>

        <h2>業種別に見た京都の企業の年収</h2>
        <p>上の{MAIN.length}社を、EDINETのコードリストの業種（子会社は親会社の業種）で分け、4社以上ある業種の中央値を並べました。</p>
        <Table
          head={["業種", "社数", "中央値", "最も高い会社"]}
          align="lrrl"
          rows={INDUSTRY.map((x) => [x.g, `${x.n}社`, man(x.m), `${x.top[0]}（${man(x.top[2])}）`])}
        />
        <p className="mb-10">
          京都は電気機器の会社が15社と最も多く、中央値も高い水準です。一方、同じ電気機器でも、1位と最も低い会社では2倍以上の差があります。中央値は当サイトの計算です。
        </p>

        <h2>持株会社の本社と、従業員が最も多い会社の差</h2>
        <p>「平均年収1,000万円超の京都企業」として紹介される金額には、人数の少ない持株会社の本社だけの値が含まれることがあります。有価証券報告書に両方の値があるグループを比べました。</p>
        <Table
          head={["持株会社", "持株会社の本社", "従業員が最も多い会社", "差"]}
          align="lrlr"
          rows={HD.map((x) => [x[0], `${man(x[1])}（${x[2]}人）`, `${x[3]} ${man(x[4])}`, x[1] >= x[4] ? `${man(x[1] - x[4])}` : `${man(x[4] - x[1])}（子会社が高い）`])}
        />
        <p className="mb-10">
          ジーエス・ユアサ コーポレーションの本社は18人で{man(10910113)}ですが、実際に多くの社員が働くGSユアサ（2,623人）は{man(8142305)}です。
          反対に、SCREENホールディングスでは事業会社のSCREENセミコンダクターソリューションズが本社を上回ります。応募するときは、求人の雇用主がどの会社かを確認してください。
        </p>

        <h2>順位に入れていない会社（{OTHER.length}社）</h2>
        <p>従業員が100人未満の会社と、事業年度が12か月でない会社は、順位から外して掲載しています。</p>
        <Table
          head={["会社", "平均年間給与", "平均年齢", "従業員数", "外した理由", "決算期・出典"]}
          align="lrrrll"
          rows={OTHER.map((x) => [
            x[0], man(x[1]), x[2], `${x[3]}人`, x[6],
            <span key="s" className="text-xs">{x[4]}・<a href={PDF(x[5])} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x[5]}</a></span>,
          ])}
        />
        <p className="text-xs text-text-muted mb-10">
          ※上場63社のうちムニノバホールディングスは、2026年4月に始まる第1期の途中で、有価証券報告書をまだ提出していないため、どちらの表にも含めていません（{CHECKED}時点）。白鳩は9か月決算ですが、平均年間給与は12か月分で計算した値と注記されています。
        </p>

        <h2>京都で年収を上げる転職の進め方</h2>
        <ul className="mb-10">
          <li><strong>府の平均と比べる：</strong>厚生労働省「令和7年 賃金構造基本統計調査」から当サイトが算出した京都府の年収の目安は約533.7万円です（きまって支給する現金給与額×12＋年間賞与など）。集計の対象や平均年齢が違うため、有価証券報告書の平均年間給与とは単純に比較できませんが、求人の提示額を見るときの参考になります。</li>
          <li><strong>雇用主と雇用区分を確かめる：</strong>同じグループでも、持株会社と事業会社では給与の水準が異なります。</li>
          <li><strong>平均年齢も見る：</strong>エスユーエス（平均31.0歳）やコタ（平均35.0歳）のように若い社員が多い会社は、平均年間給与が低めに出やすくなります。自分の年代の金額は、面接や条件提示のときに確認してください。</li>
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
          <li><Link href="/company/osaka-salary/" className={link}>大阪の企業 年収ランキング</Link></li>
          <li><Link href="/company/fukuoka-salary/" className={link}>福岡の企業 年収ランキング</Link></li>
          <li><Link href="/area/osaka/" className={link}>大阪でおすすめの転職エージェント（関西の求人事情）</Link></li>
          <li><Link href="/company/maker-salary/" className={link}>メーカーの年収ランキング</Link></li>
          <li><Link href="/knowledge/keiri-nenshu-1000man/" className={link}>経理で年収1000万円は可能か</Link></li>
          <li><Link href="/company/" className={link}>企業別転職ガイド</Link></li>
        </ul>

        <h2>出典</h2>
        <ul className="text-xs text-text-muted space-y-1">
          <li>各社の有価証券報告書（EDINET・書類番号は表に記載）</li>
          <li><a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/codelist/Edinetcode.zip" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">金融庁 EDINETコードリスト（2026年12月21日現在）</a></li>
          <li><a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1</a></li>
        </ul>
      </article>
    </>
  );
}
