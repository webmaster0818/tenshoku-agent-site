import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "SUMCOの年収は641万円（有価証券報告書）｜5年間の推移と業績・初任給・中途採用【2026年】",
  description:
    "SUMCO（証券コード3436）の平均年間給与は6,411,907円（2025年12月期・有価証券報告書／提出会社）です。2021年12月期からの5期分の平均年間給与・平均年齢・平均勤続年数を有価証券報告書の原本で並べ、経常利益の推移、新卒の基本給、経験者採用の募集職種とあわせて解説します。",
  alternates: { canonical: "/company/sumco/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SUMCOの年収は641万円（有価証券報告書）｜5年間の推移と業績【2026年】",
    description: "SUMCO（3436）の平均年間給与の5期推移・業績・初任給・経験者採用を有価証券報告書と公式採用サイトで整理しています。",
  },
};

const CHECKED = "2026年11月30日";
const EDINET = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/";

// 有価証券報告書「従業員の状況（提出会社の状況）」と「主要な経営指標等の推移（連結）」から転記（EDINET原本で2026年11月30日確認）
const HISTORY = [
  { term: "2021年12月期（第23期）", doc: "S100NPKM", filed: "2022年3月29日", yen: 6557425, age: 43.6, tenure: 17.2, emp: 4168, ordinary: 51107 },
  { term: "2022年12月期（第24期）", doc: "S100QENF", filed: "2023年3月29日", yen: 6786341, age: 42.8, tenure: 15.5, emp: 4622, ordinary: 111339 },
  { term: "2023年12月期（第25期）", doc: "S100T41C", filed: "2024年3月29日", yen: 6790956, age: 42.4, tenure: 14.2, emp: 4938, ordinary: 72627 },
  { term: "2024年12月期（第26期）", doc: "S100VFYA", filed: "2025年3月27日", yen: 6673384, age: 42.6, tenure: 13.6, emp: 4992, ordinary: 37457 },
  { term: "2025年12月期（第27期）", doc: "S100XRR5", filed: "2026年3月26日", yen: 6411907, age: 42.7, tenure: 14.0, emp: 5065, ordinary: -3886 },
];
const latest = HISTORY[HISTORY.length - 1];
const peak = HISTORY[2];
const chg = (a: number, b: number) => `${(((a - b) / b) * 100).toFixed(1)}%`;
const comma = (n: number) => n.toLocaleString("ja-JP");

const CAREER = [
  { job: "評価・分析エンジニア", place: "九州事業所（伊万里）", type: "正社員（総合職）" },
  { job: "品質保証エンジニア", place: "九州事業所（佐賀・長浜・久原）", type: "正社員（総合職）" },
  { job: "プロセスエンジニア", place: "九州事業所（佐賀・長浜・久原）", type: "正社員（総合職）" },
  { job: "プロセスエンジニア", place: "米沢工場、JSQ事業部（秋田）", type: "正社員（総合職）" },
  { job: "技術営業", place: "九州事業所（佐賀）", type: "正社員（総合職）" },
  { job: "設備技術エンジニア", place: "九州事業所（久原）", type: "正社員（総合職）" },
  { job: "システムエンジニア", place: "九州事業所（佐賀・長浜・久原）", type: "正社員（総合職）" },
  { job: "システムエンジニア", place: "東京本社、米沢工場", type: "正社員（総合職）" },
  { job: "システムエンジニア", place: "九州事業所（佐賀・長浜・久原）", type: "正社員（一般職）" },
];

const faqData = [
  {
    q: "SUMCOの平均年収はいくらですか？",
    a: `2025年12月期の有価証券報告書（2026年3月26日提出）によると、提出会社の平均年間給与は${comma(latest.yen)}円（約641万円）です。従業員${comma(latest.emp)}人・平均年齢${latest.age}歳・平均勤続年数${latest.tenure}年の平均で、賞与と基準外賃金を含みます（EDINETの原本で${CHECKED}確認）。`,
  },
  {
    q: "SUMCOの年収は下がっていますか？",
    a: `有価証券報告書の平均年間給与は、2023年12月期の${comma(peak.yen)}円から2期続けて下がり、2025年12月期は${comma(latest.yen)}円（${chg(latest.yen, peak.yen)}）です。同じ期間に連結の経常利益は${comma(peak.ordinary)}百万円から△${comma(-latest.ordinary)}百万円（経常損失）に減少しています。賞与を含む平均のため、業績が賞与に反映された可能性がありますが、内訳は公表されていません。`,
  },
  {
    q: "SUMCOの初任給はいくらですか？",
    a: "公式採用サイトの募集要項（総合職）では、基本給は高専（本科）卒271,360円、学部卒・高専（専攻科）卒276,500円、修士了321,700円、博士了337,170円です（いずれも2026年4月実績）。一般職は短大卒195,960円、学部卒204,480円です。",
  },
  {
    q: "SUMCOは中途採用をしていますか？",
    a: `公式採用サイトの「経験者採用情報」に、${CAREER.length}件の募集が掲載されています（${CHECKED}確認）。評価・分析、品質保証、プロセス、設備技術、システムエンジニア、技術営業で、勤務地は九州事業所・米沢工場・JSQ事業部（秋田）・東京本社です。`,
  },
  {
    q: "SUMCOの残業時間・年間休日はどのくらいですか？",
    a: "新卒の募集要項では、時間外労働は月平均12.4時間（2025年1月〜12月実績）、年間休日は120日です。有給休暇は入社年度15日、以降は毎年1月に20日付与と記載されています。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SUMCOの年収は641万円（有価証券報告書）｜5年間の推移と業績・初任給・中途採用",
  dateModified: "2026-11-30",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/sumco/" },
  inLanguage: "ja",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{children}</a>
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "SUMCO" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
          SUMCOの年収は641万円（有価証券報告書）｜5年間の推移と業績・初任給・中途採用【2026年】
        </h1>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            SUMCO（証券コード3436）の平均年間給与は、<strong>2025年12月期の有価証券報告書で{comma(latest.yen)}円（約641万円）</strong>です（提出会社・従業員{comma(latest.emp)}人の平均）。
            2023年12月期の{comma(peak.yen)}円をピークに2期続けて下がり、ピーク比{chg(latest.yen, peak.yen)}です。同じ期間に連結の経常利益は減少し、2025年12月期は経常損失となっています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            SUMCOは半導体用シリコンウェーハの製造・販売を主要事業とする会社で、本店は東京都港区芝浦、製造拠点は佐賀県・長崎県・山形県・北海道・秋田県などにあります（
            <A href="https://www.sumcosi.com/corporate/profile.html">公式サイト 会社概要</A>：{CHECKED}確認）。本ページの数値は、有価証券報告書の原本と公式採用サイトで確認したものです。
          </p>
        </div>

        <h2 id="s1">SUMCOの平均年間給与の推移（5期・有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">決算期</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right rounded-tr-lg">連結 経常利益</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY.map((h) => (
                <tr key={h.doc} className={`border-b border-gray-100 ${h === latest ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3"><A href={`${EDINET}${h.doc}.pdf`}>{h.term}</A></td>
                  <td className="p-3 text-right whitespace-nowrap">{comma(h.yen)}円</td>
                  <td className="p-3 text-right whitespace-nowrap">{h.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{h.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{comma(h.emp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{h.ordinary < 0 ? `△${comma(-h.ordinary)}` : comma(h.ordinary)}百万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：各期の有価証券報告書（EDINET原本・リンク先PDF、{CHECKED}確認）。平均年間給与・平均年齢・平均勤続年数・従業員数は「従業員の状況（提出会社の状況）」、経常利益は「主要な経営指標等の推移」の連結の値です。
          従業員数は就業人員（臨時雇用者を除く）です。平均年間給与には賞与及び基準外賃金を含みます（同注記）。
        </p>
        <p className="mb-4">
          2022年12月期は連結経常利益が{comma(111339)}百万円で5期のうち最も多く、平均年間給与は翌2023年12月期の{comma(peak.yen)}円が最も高くなっています。
          その後、経常利益が{comma(72627)}百万円→{comma(37457)}百万円→△{comma(3886)}百万円と減少し、平均年間給与も2024年12月期に{chg(6673384, peak.yen)}、2025年12月期に{chg(latest.yen, 6673384)}下がりました（当サイト計算）。
        </p>
        <p className="mb-10">
          平均年間給与は賞与を含むため、業績の変化が賞与を通じて反映された可能性があります。ただし、有価証券報告書には基本給と賞与の内訳がなく、平均年齢・人員構成の変化も影響するため、下落の理由は断定できません。
          なお、平均勤続年数は三菱マテリアルシリコンとの合併（2002年）や出資会社からの転籍者について、転籍前からの通算で算出されています（有価証券報告書の注記）。
        </p>

        <h2 id="s2">SUMCOの男女の賃金の差異・労働組合</h2>
        <p className="mb-10">
          2025年12月期の有価証券報告書によると、提出会社の労働者の男女の賃金の差異（男性を100とした女性の割合）は全労働者72.1%、正規雇用労働者72.8%です。管理職に占める女性労働者の割合は2.6%、男性労働者の育児休業取得率は100.0%です。
          SUMCO労働組合（組合員数4,183人）が組織されており、日本基幹産業労働組合連合会に属しています（<A href={`${EDINET}S100XRR5.pdf`}>2025年12月期 有価証券報告書</A>：{CHECKED}確認）。
        </p>

        <h2 id="s3">SUMCOの初任給・残業時間・年間休日（新卒の募集要項）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right rounded-tr-lg">基本給（2026年4月実績）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["総合職 高専（本科）卒", 271360],
                ["総合職 学部卒／高専（専攻科）卒", 276500],
                ["総合職 修士了", 321700],
                ["総合職 博士了", 337170],
                ["一般職 短大卒（専門学校2年制を含む）", 195960],
                ["一般職 学部卒", 204480],
              ].map(([k, v]) => (
                <tr key={k as string} className="border-b border-gray-100">
                  <td className="p-3">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{comma(v as number)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<A href="https://www.sumcosi.com/recruit/information/guideline/">SUMCO採用サイト「募集要項」</A>（2027年卒向け・{CHECKED}確認）。
        </p>
        <p className="mb-10">
          同じ募集要項では、昇給は年1回（4月）、賞与は年2回（夏・冬）、時間外労働は月平均12.4時間（2025年1月〜12月実績）、年間休日は120日です。
          総合職の募集職種は技術職（基礎研究・技術開発・生産技術・設備技術・システム開発・品質管理・技術営業など、30名程度）と事務職（海外営業・国内営業・経理財務・人事など、10名程度）です。
          初任給は月給の基本給で、平均年間給与（賞与・残業代を含む年額）とは比べられない点にご注意ください。
        </p>

        <h2 id="s4">SUMCOの中途採用（経験者採用）の募集職種</h2>
        <p className="mb-4">
          公式採用サイトの「経験者採用情報」には、{CHECKED}時点で次の{CAREER.length}件が掲載されていました。技術系のエンジニア職が中心で、勤務地の多くは九州事業所（佐賀県・長崎県）です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集職種</th>
                <th className="p-3 text-left">勤務地</th>
                <th className="p-3 text-left rounded-tr-lg">雇用形態</th>
              </tr>
            </thead>
            <tbody>
              {CAREER.map((c, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="p-3">{c.job}</td>
                  <td className="p-3">{c.place}</td>
                  <td className="p-3 whitespace-nowrap">{c.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<A href="https://www.sumcosi.com/recruit/career/">SUMCO採用サイト「経験者採用情報」</A>（{CHECKED}確認）。総合職の募集には「転勤有」と記載されています。募集は変わるため、最新の情報は公式サイトでご確認ください。
        </p>
        <p className="mb-10">
          長崎工場（SUMCO TECHXIV株式会社）の製造オペレーター・設備管理スタッフの募集は、同社の公式サイトで別に行われています。
          経験者採用の提示年収は公式に掲載されていないため、ポジションごとの年収レンジは応募時または転職エージェント経由で確認する必要があります。
          メーカーの技術職の転職では<Link href="/review/recruit-agent/" className="text-teal font-bold hover:underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal font-bold hover:underline">doda</Link>など求人数の多いエージェントの併用が考えられます。
        </p>

        <h2 id="s5">SUMCOの年収 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/disco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ディスコ転職ガイド</Link>
            <Link href="/company/advantest/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">アドバンテスト転職ガイド</Link>
            <Link href="/company/renesas/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ルネサスエレクトロニクス転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
