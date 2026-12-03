import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jutaku-teate-ranking/" },
  title: "住宅手当の平均支給額 産業別ランキング｜1位は情報通信業の月2.63万円・支給企業は45.7%・企業規模別も【令和7年 就労条件総合調査】",
  description:
    "住宅手当の支給状況を厚生労働省「令和7年 就労条件総合調査」で確認しました。16産業の1人平均支給額と支給企業割合のランキング、企業規模別の差、令和2年との比較、社宅と住宅手当の税の違いを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "住宅手当の平均支給額 産業別ランキング【令和7年 就労条件総合調査】",
    description: "住宅手当の1人平均支給額と支給企業割合を、産業別・企業規模別に厚生労働省の統計で比較しています。",
  },
};

const CHECKED = "2026年12月4日";

// 厚生労働省「令和7年 就労条件総合調査」第26表（手当の種類別支給企業割合）・第27表（支給した労働者1人平均支給額）の「住宅手当など」列（令和6年11月分）
// rate＝諸手当を支給した企業に占める住宅手当などを支給した企業の割合（％）、amt＝住宅手当などを支給された労働者1人平均支給額（千円・月額）
const IND = [
  { k: "鉱業，採石業，砂利採取業", rate: 37.3, amt: 14.2 },
  { k: "建設業", rate: 49.2, amt: 21.0 },
  { k: "製造業", rate: 42.5, amt: 15.6 },
  { k: "電気・ガス・熱供給・水道業", rate: 57.4, amt: 17.5 },
  { k: "情報通信業", rate: 46.1, amt: 26.3 },
  { k: "運輸業，郵便業", rate: 29.2, amt: 14.2 },
  { k: "卸売業，小売業", rate: 46.8, amt: 18.0 },
  { k: "金融業，保険業", rate: 53.3, amt: 18.3 },
  { k: "不動産業，物品賃貸業", rate: 42.1, amt: 18.9 },
  { k: "学術研究，専門・技術サービス業", rate: 54.4, amt: 24.0 },
  { k: "宿泊業，飲食サービス業", rate: 39.7, amt: 15.7 },
  { k: "生活関連サービス業，娯楽業", rate: 35.2, amt: 19.1 },
  { k: "教育，学習支援業", rate: 66.5, amt: 19.9 },
  { k: "医療，福祉", rate: 57.6, amt: 18.9 },
  { k: "複合サービス事業", rate: 61.8, amt: 20.1 },
  { k: "サービス業（他に分類されないもの）", rate: 27.3, amt: 22.7 },
];
const ALL = { rate: 45.7, amt: 18.7, rateAll: 41.7 };
const BY_AMT = [...IND].sort((a, b) => b.amt - a.amt || b.rate - a.rate);
const BY_RATE = [...IND].sort((a, b) => b.rate - a.rate || b.amt - a.amt);
const man = (x: number) => `${(x / 10).toFixed(2)}万円`;

// 同 第26表・第27表 企業規模別（令和7年）と、令和2年調査 第36表・第37表（令和元年11月分）
const SIZE = [
  { k: "1,000人以上", rate: 60.8, amt: 21.1, rate2: 61.7, amt2: 21.3 },
  { k: "300〜999人", rate: 59.0, amt: 18.5, rate2: 60.9, amt2: 17.0 },
  { k: "100〜299人", rate: 52.1, amt: 16.4, rate2: 54.1, amt2: 16.4 },
  { k: "30〜99人", rate: 41.6, amt: 17.5, rate2: 43.0, amt2: 14.2 },
  { k: "調査産業計", rate: 45.7, amt: 18.7, rate2: 47.2, amt2: 17.8 },
];

// 同 第26表・第27表 製造業の企業規模別
const MFG = [
  { k: "1,000人以上", rate: 55.4, amt: 16.7 },
  { k: "300〜999人", rate: 65.0, amt: 17.0 },
  { k: "100〜299人", rate: 47.4, amt: 13.1 },
  { k: "30〜99人", rate: 37.6, amt: 14.6 },
];

const faq = [
  {
    q: "住宅手当の平均はいくらですか？",
    a: `厚生労働省「令和7年 就労条件総合調査」では、令和6年11月分として住宅手当などを支給された労働者1人平均の支給額は${ALL.amt}千円（月額）です。企業規模別では1,000人以上が21.1千円、30〜99人が17.5千円でした。単純に12か月分とすると年間約${(ALL.amt * 12).toFixed(1)}千円です（当サイト計算）。`,
  },
  {
    q: "住宅手当を支給している会社はどのくらいありますか？",
    a: `同調査では、諸手当を支給した企業のうち住宅手当などを支給した企業は${ALL.rate}%、全企業に対する割合では${ALL.rateAll}%です。企業規模が大きいほど割合が高く、1,000人以上は60.8%、30〜99人は41.6%でした。半数以上の企業は住宅手当を支給していないため、求人票で有無を確認する必要があります。`,
  },
  {
    q: "住宅手当が手厚い会社のランキングはありますか？",
    a: "個別企業の住宅手当の支給額を一覧にした公的統計は確認できませんでした。当ページでは、厚生労働省の就労条件総合調査にもとづき、産業別・企業規模別の平均支給額と支給企業割合を並べています。個別の会社については、求人票や面接で支給条件と金額を確認することをおすすめします。",
  },
  {
    q: "住宅手当には税金がかかりますか？",
    a: "国税庁タックスアンサーNo.2597では、現金で支給される住宅手当や、入居者が直接契約している場合の家賃負担は、社宅の貸与とは認められないため給与として課税されるとしています。一方、会社が社宅や寮を貸与し、使用人から賃貸料相当額の50%以上の家賃を受け取っている場合は、給与として課税されないとしています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年就労条件総合調査 第26表「産業・企業規模、手当の種類別支給企業割合（令和6年11月分）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425693&fileKind=4" },
  { label: "e-Stat 令和7年就労条件総合調査 第27表「産業・企業規模、手当の種類別支給した労働者１人平均支給額（令和6年11月分）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425694&fileKind=4" },
  { label: "e-Stat 令和7年就労条件総合調査 第25表「産業・企業規模、常用労働者１人平均所定内賃金額及び手当の種類別常用労働者１人平均賃金額構成比」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425692&fileKind=4" },
  { label: "e-Stat 令和2年就労条件総合調査 第36表「手当の種類別支給企業割合（令和元年11月分）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032034553&fileKind=4" },
  { label: "e-Stat 令和2年就労条件総合調査 第37表「手当の種類別支給した労働者１人平均支給額（令和元年11月分）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032034554&fileKind=4" },
  { label: "厚生労働省 令和7年就労条件総合調査の概況（調査の概要・主な用語の定義・第16〜18表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" },
  { label: "国税庁 タックスアンサー No.2597 使用人に社宅や寮などを貸したとき", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2597.htm" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "住宅手当の産業別ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            住宅手当の平均支給額 産業別ランキング｜1位は情報通信業の月2.63万円・支給企業は45.7%・企業規模別も【令和7年 就労条件総合調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${ALL.amt}千円`, l: "住宅手当などの1人平均支給額（月額・調査産業計）" },
              { v: `${ALL.rate}%`, l: "諸手当を支給した企業のうち住宅手当などを支給した割合" },
              { v: man(BY_AMT[0].amt), l: `平均支給額が最も高い産業（${BY_AMT[0].k}）` },
              { v: `${BY_RATE[0].rate}%`, l: `支給企業割合が最も高い産業（${BY_RATE[0].k}）` },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 就労条件総合調査」によると、令和6年11月分の住宅手当などの1人平均支給額は{ALL.amt}千円（月額）で、
            <strong>産業別では情報通信業（26.3千円）、学術研究・専門・技術サービス業（24.0千円）、サービス業（他に分類されないもの）（22.7千円）が上位</strong>でした。
            支給している企業の割合は、教育・学習支援業（66.5%）、複合サービス事業（61.8%）、医療・福祉（57.6%）が高く、企業規模別では1,000人以上が60.8%、30〜99人が41.6%です。
            個別企業の住宅手当を一覧にした公的統計は確認できなかったため、当ページでは産業別・企業規模別の平均を掲載しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            就労条件総合調査と国税庁タックスアンサーの内容は、いずれも{CHECKED}に公表元で確認しました。順位付けと年額換算は当サイトで行っています。
          </p>
        </div>

        <h2>産業別ランキング：住宅手当の1人平均支給額</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">産業</th>
                <th className={th}>1人平均支給額（月額）</th>
                <th className="p-3 text-right rounded-tr-lg">支給企業割合</th>
              </tr>
            </thead>
            <tbody>
              {BY_AMT.map((x, i) => (
                <tr key={x.k} className={`border-b border-gray-100 ${i < 3 ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3 whitespace-nowrap">{i + 1}位</td>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.amt.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate.toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold">
                <td className="p-3">－</td>
                <td className="p-3">調査産業計</td>
                <td className="p-3 text-right whitespace-nowrap">{ALL.amt.toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{ALL.rate.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 就労条件総合調査」第26表・第27表の「住宅手当など」（令和6年11月分）。常用労働者30人以上の民営企業が対象です。1人平均支給額は、住宅手当などを支給された労働者1人あたりの額です。支給企業割合は、諸手当を支給した企業に占める割合（複数回答）です。順位は当サイトが支給額の高い順に並べたもので、同額の場合は支給企業割合の高い順としています。
        </p>
        <p className="mb-4">
          1位の情報通信業は26.3千円で、調査産業計（{ALL.amt}千円）より7.6千円高くなっています。ただし、情報通信業で住宅手当などを支給している企業は46.1%で、産業計とほぼ同じ水準です。
          3位のサービス業（他に分類されないもの）は支給額が22.7千円と高い一方、支給企業割合は27.3%で16産業中最も低く、支給している企業が限られています。
        </p>
        <p className="mb-10">
          支給額が低いのは運輸業・郵便業と鉱業・採石業・砂利採取業（いずれも14.2千円）、製造業（15.6千円）でした。
          運輸業・郵便業は支給企業割合も29.2%と低く、住宅手当を重視する場合は不利な産業といえます。なお、この調査は標本調査の推計値であり、回答企業の少ない産業は値の変動が大きい点にご注意ください。
        </p>

        <h2>産業別ランキング：住宅手当を支給している企業の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">産業</th>
                <th className={th}>支給企業割合</th>
                <th className="p-3 text-right rounded-tr-lg">1人平均支給額（月額）</th>
              </tr>
            </thead>
            <tbody>
              {BY_RATE.map((x, i) => (
                <tr key={x.k} className={`border-b border-gray-100 ${i < 3 ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3 whitespace-nowrap">{i + 1}位</td>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.amt.toFixed(1)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典・定義は上の表と同じです。全企業に対する住宅手当などの支給企業割合は、調査産業計で{ALL.rateAll}%です（産業別の値は公表されていません）。
        </p>
        <p className="mb-10">
          支給企業割合が最も高いのは教育・学習支援業の66.5%で、支給額も19.9千円と産業計を上回ります。
          医療・福祉（57.6%・18.9千円）や電気・ガス・熱供給・水道業（57.4%・17.5千円）も、支給している企業の割合が高い産業です。
          支給額と支給企業割合の両方が産業計を上回るのは、学術研究・専門・技術サービス業、建設業、複合サービス事業、教育・学習支援業、医療・福祉、情報通信業の6産業でした（当サイト集計）。
        </p>

        <h2>企業規模別の住宅手当と令和2年との比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className={th}>支給企業割合（令和7年）</th>
                <th className={th}>1人平均支給額（令和7年）</th>
                <th className={th}>支給企業割合（令和2年）</th>
                <th className="p-3 text-right rounded-tr-lg">1人平均支給額（令和2年）</th>
              </tr>
            </thead>
            <tbody>
              {SIZE.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === "調査産業計" ? "font-bold" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.amt.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate2.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.amt2.toFixed(1)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※令和7年は令和6年11月分（第26表・第27表）、令和2年は令和元年11月分（令和2年調査 第36表・第37表）です。
        </p>
        <p className="mb-4">
          企業規模が大きいほど住宅手当を支給する企業の割合は高く、1,000人以上（60.8%）と30〜99人（41.6%）では19.2ポイントの差があります。
          一方、支給された人の平均額は1,000人以上が21.1千円で最も高いものの、30〜99人（17.5千円）が100〜299人（16.4千円）を上回っており、規模が小さいほど少ないとは限りません。
        </p>
        <p className="mb-4">
          令和2年調査と比べると、支給企業割合は全ての規模で0.9〜2.0ポイント低下し、調査産業計では47.2%から45.7%になりました。
          平均支給額は17.8千円から18.7千円に増え、特に30〜99人は14.2千円から17.5千円に上がっています。
        </p>
        <p className="mb-4">製造業は企業規模別の値も公表されています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">製造業の企業規模</th>
                <th className={th}>支給企業割合</th>
                <th className="p-3 text-right rounded-tr-lg">1人平均支給額（月額）</th>
              </tr>
            </thead>
            <tbody>
              {MFG.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.amt.toFixed(1)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          製造業では300〜999人の企業の65.0%が住宅手当などを支給しており、1,000人以上（55.4%）を上回ります。
          支給額はいずれの規模も産業計（{ALL.amt}千円）を下回っています。
        </p>

        <h2>給与に占める住宅手当の割合</h2>
        <p className="mb-10">
          同調査の第25表では、常用労働者1人平均の所定内賃金（341.8千円）のうち、住宅手当などが占める割合は1.1%です。
          これは住宅手当を受け取っていない労働者も含めた平均のため、受け取っている人の負担軽減の大きさを示すものではありません。
          この調査では、住宅手当は所定内賃金（基本給と諸手当の計）に含まれます。求人票の月給に住宅手当が含まれているかは求人ごとに異なるため、転職先の月給を比べる際は、住宅手当を除いた基本給の額も確認しておくことをおすすめします。
        </p>

        <h2>住宅手当と社宅の税金の違い</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "現金で支給される住宅手当は給与として課税", d: "国税庁タックスアンサーNo.2597では、現金で支給される住宅手当や、入居者が直接契約している場合の家賃負担は、社宅の貸与とは認められないため給与として課税されるとしています。月の支給額がそのまま手取りになるわけではありません。" },
            { t: "社宅・寮は家賃の水準によって非課税", d: "会社が社宅や寮を貸与し、使用人から1か月当たり賃貸料相当額の50%以上の家賃を受け取っていれば、給与として課税されないとされています。賃貸料相当額は、建物と敷地の固定資産税の課税標準額や床面積から計算します。" },
            { t: "無償や低い家賃の社宅は差額が課税", d: "社宅を無償で貸与する場合は賃貸料相当額が、賃貸料相当額の50%未満の家賃を受け取っている場合は差額が、給与として課税されます。国税庁の例では、賃貸料相当額10,000円の社宅で家賃6,000円を受け取る場合、差額4,000円は課税されません。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>転職先の住宅手当を確認するときのポイント</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "支給の有無を求人票で確認する", d: `諸手当を支給した企業のうち住宅手当などを支給した企業は${ALL.rate}%で、半数を下回ります。業界平均ではなく、応募先の求人票や募集要項で有無を確認する必要があります。` },
            { t: "支給条件と金額を確認する", d: "住宅手当は会社ごとに支給条件が定められています。持家・賃貸の別、世帯主であることの要否、年齢や勤続年数による上限など、自分が対象になるかを面接や内定時に確認することをおすすめします。" },
            { t: "社宅制度があるかも確認する", d: "社宅・借上げ社宅は、条件を満たせば給与として課税されないため、同じ金額の住宅手当より手取りへの効果が大きくなる場合があります。住宅手当がない会社でも、社宅制度の有無は確認しておくとよいでしょう。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <p className="mb-10">
          家賃と手取りの関係は<Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link>、
          一人暮らしの生活費は<Link href="/knowledge/tedori-16man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り16万円で一人暮らしはできるか</Link>でまとめています。
          同じ就労条件総合調査にもとづく年間休日の水準は<Link href="/knowledge/annual-holidays-120/" className="text-teal font-bold hover:underline">年間休日120日は多いか</Link>をご覧ください。
        </p>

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
          <li><Link href="/knowledge/hoikushi-igyoshu-tenshoku/" className="text-teal font-bold hover:underline">保育士から異業種への転職</Link></li>
          <li><Link href="/review/techcamp/" className="text-teal font-bold hover:underline">テックキャンプの評判</Link></li>
          <li><Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link></li>
          <li><Link href="/knowledge/tedori-16man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り16万円で一人暮らしはできるか</Link></li>
          <li><Link href="/knowledge/tedori-14man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り14万円で一人暮らしはできるか</Link></li>
          <li><Link href="/knowledge/annual-holidays-120/" className="text-teal font-bold hover:underline">年間休日120日の水準</Link></li>
          <li><Link href="/knowledge/bonus-sukunai/" className="text-teal font-bold hover:underline">ボーナスが少ないかを統計で確認</Link></li>
          <li><Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link></li>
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
