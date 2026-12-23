import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "パナソニックHDへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "パナソニックHD（証券コード6752）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約988万円です（2026年3月期・有価証券報告書／持株会社単体）。直近の年収推移・中途採用の状況・選考の考え方までまとめています。",
  alternates: { canonical: "/company/panasonic/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "パナソニックHDへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "パナソニックHD（6752）の平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "パナソニックHDの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月19日提出、EDINETで2026年10月22日確認）によると、平均年間給与は9,880,585円（約988万円・提出会社持株会社単体）です。従業員1,431名の全従業員平均であり、職種・等級・役職により実際の年収は異なります。",
  },
  {
    q: "パナソニックHDの年収は上がっていますか？",
    a: "有価証券報告書ベースの推移は930万円（2024年3月期）→956万円（2025年3月期）→988万円（2026年3月期）です（いずれも各期の有価証券報告書の原本で確認・2024年3月期と2025年3月期はEDINETで2026年12月15日確認）。持株会社体制に移行した最初の期である2023年3月期の9,087,894円から3期連続で前期を上回っていますが（2026年3月期は算出方法が変更されており、同じ条件での対前事業年度増減率は3.0%と記載されています）、持株会社単体の数値である点にご留意ください。平均年間給与には賞与等の変動要素が含まれ、中途入社時の提示額はポジション・等級により個別に決まります。",
  },
  {
    q: "パナソニックHDは中途採用を行っていますか？",
    a: "はい。採用情報はグループ採用サイト（recruit.jpn.panasonic.com）に集約されており、事業会社横断でポジションを検索して応募する方式です（2026年8月21日確認）。最新の募集状況は公式採用ページでご確認ください。",
  },
  {
    q: "パナソニックHDの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均年齢は44.1歳、平均勤続年数は18.6年、従業員数は1,431名（いずれも提出会社持株会社単体）です。",
  },
  {
    q: "パナソニックHDの本社はどこですか？",
    a: "日経会社情報（2026年8月21日確認）によると、本社は大阪府門真市大字門真1006です。勤務地はポジションにより異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "パナソニックHDへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-15",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/panasonic/" },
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

export default function CompanyCareer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "パナソニックHD" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            パナソニックHDへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/panasonic.jpg" alt="パナソニックHDの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">パナソニックHD 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            パナソニック ホールディングス（証券コード6752）は、事業会社群を束ねる持株会社です。有価証券報告書の平均年収は持株会社単体（1,431名）の数値で、家電や電池など事業会社の給与水準とは別である点に特にご留意ください。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">パナソニックHD転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">パナソニックHDの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">パナソニックHDで求められる人材</a></li>
            <li><a href="#s4" className="text-teal hover:underline">パナソニックHDの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s5" className="text-teal hover:underline">パナソニックHD転職で活用したい転職エージェント</a></li>
            <li><a href="#s6" className="text-teal hover:underline">パナソニックHD転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">パナソニックHD転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約988万円です（9,880,585円、2026年3月期・有価証券報告書、EDINETで2026年10月22日確認）。提出会社（持株会社単体）1,431名の全従業員平均です。</li>
            <li>推移は930万円（2024年3月期）→956万円（2025年3月期）→988万円（2026年3月期）です（有価証券報告書ベース）。</li>
            <li>持株会社体制に移行した最初の期である2023年3月期（9,087,894円）から3期連続で前期を上回っています。ただし、持株会社単体の数値で、2026年3月期は算出方法が変更されています。</li>
            <li>採用情報はグループ採用サイト（recruit.jpn.panasonic.com）に集約されており、事業会社横断でポジションを検索して応募する方式です（2026年8月21日確認）。</li>
            <li>平均年齢は44.1歳です。数値は全従業員の平均であり、提示額はポジション・等級により個別に決まります。</li>
          </ul>
        </div>

        <h2 id="s2">パナソニックHDの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "パナソニック ホールディングス株式会社" },
                { label: "証券コード", value: "6752" },
                { label: "本社", value: "大阪府門真市大字門真1006" },
                { label: "事業内容", value: "くらし事業・車載・エナジー(電池)・コネクト(B2Bソリューション)等を傘下に持つ持株会社" },
                { label: "平均年間給与", value: "約988万円（9,880,585円、2026年3月期・有価証券報告書／提出会社持株会社単体）" },
                { label: "直近の推移", value: "930万円（2024年3月期）→956万円（2025年3月期）→988万円（2026年3月期）" },
                { label: "平均年齢", value: "44.1歳（同・提出会社持株会社単体）" },
                { label: "従業員数", value: "1,431名（提出会社持株会社単体）" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">{row.label}</th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YETA.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出、EDINETで2026年10月22日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W0F3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2024年度の有価証券報告書</a>（2025年6月20日提出・PDF 12ページ・9,561,871円・1,478名・44.0歳・17.9年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TQZC.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2023年度の有価証券報告書</a>（2024年6月25日提出・PDF 12ページ・9,304,992円・1,421名・43.7歳・17.9年）の「提出会社の状況」の原本（EDINETで2026年12月15日確認）に基づく提出会社持株会社単体・全従業員の平均です。2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R44M.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2022年度の有価証券報告書</a>（2023年6月27日提出・PDF 12ページ）で9,087,894円で、同報告書には2022年4月1日付の持株会社制への移行により従業員数が前事業年度末から53,741名減少したと記載されています。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、平均年齢・平均勤続年数（18.6年）・平均年間給与は、当社から他社への出向者を含め、他社から当社への出向者を除いた人数で算出されています。平均年間給与は賞与及び基準外賃金を含み、2025年度（2026年3月期）から所得税法上課税対象となる給与等の金額により算出されています。対前事業年度増減率3.0%は2024年度を同じ条件で算出した値との比較と記載されているため、2025年3月期の有価証券報告書の値からの推移（956万円→988万円）は算出基準が異なる比較である点にご留意ください。職種・等級・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">パナソニックHDで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "応募先事業会社の特定", desc: "くらし・車載・エナジー・コネクトなど事業会社ごとに技術も処遇も異なるため、どの会社のどの職種かを最初に特定することが最重要です。" },
            { title: "電池・車載の専門性", desc: "エナジー(電池)・車載領域は投資が続く成長領域で、電気化学・生産技術・組込の経験が活きます。" },
            { title: "B2Bソリューション経験", desc: "コネクト系ではSI・サプライチェーン・現場DXの実務経験が採用ニーズと合致します。" },
            { title: "持株数値の正しい理解", desc: "平均年収988万円は経営管理中心の持株会社の数値で、事業会社の提示水準とは異なるため、個別にご確認ください。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s4">パナソニックHDの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページから応募", desc: "公式採用ページでポジションを確認し、オンラインで応募します。" },
            { step: 2, title: "書類選考", desc: "職務経歴と応募ポジションの要件適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "配属予定部門による面接が行われます。専門領域の深掘りが中心です。" },
            { step: 4, title: "内定・条件提示", desc: "職務・等級に応じた条件が提示され、確認を経て入社となります。" },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <span className="step-number text-base w-10 h-10">{s.step}</span>
              <div>
                <h3 className="font-bold text-navy">{s.title}</h3>
                <p className="text-sm text-text-secondary mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 id="s5">パナソニックHD転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-secondary mb-4">20代・第二新卒でパナソニックHDのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると、比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手IT・メーカーの求人も幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。グローバル企業の選考に慣れており英文レジュメの相談もしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。管理職・専門職クラスの市場価値の把握と情報収集に向いています。" },
          ].map((agent) => (
            <div key={agent.name} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{agent.name}</h3>
                <Link href={agent.href} className="text-teal text-sm hover:underline">詳細を見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{agent.desc}</p>
            </div>
          ))}
        </div>

        <h2 id="s6">パナソニックHD転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">パナソニックHD転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/knowledge/panasonic-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">パナソニックの第二新卒採用</Link>
            <Link href="/company/sharp/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">シャープ転職ガイド</Link>
            <Link href="/company/denso/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">デンソー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
