import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ホンダ(本田技研工業)への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ホンダ(本田技研工業)（証券コード7267）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約932万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/honda/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ホンダ(本田技研工業)への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ホンダ(本田技研工業)（7267）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "ホンダ(本田技研工業)の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月18日提出、EDINETで2026年10月29日確認）によると、平均年間給与は9,326千円（約932万円・提出会社単体）です。831万円（2024年3月期）→895万円（2025年3月期）→932万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月4日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "ホンダ(本田技研工業)は中途採用を行っていますか？",
    a: "はい。公式採用情報ページ(キャリア採用)（global.honda/jp/jobs/）でキャリア採用の情報を確認できます（2026年9月3日確認）。",
  },
  {
    q: "ホンダ(本田技研工業)はどんな会社ですか？",
    a: "二輪車・四輪車・パワープロダクツ・航空機(HondaJet)を手がけるモビリティメーカーです。2026年3月期の有価証券報告書では、Hondaグループの販売台数は二輪事業が2,210万1千台、四輪事業が338万7千台と記載されています（2026年12月27日確認）。本社は東京都港区(南青山)にあります。",
  },
  {
    q: "ホンダ(本田技研工業)の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は21.0年、平均年齢は43.9歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ホンダ(本田技研工業)への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-09-03",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/honda/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ホンダ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ホンダ(本田技研工業)への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/honda.jpg" alt="ホンダ(本田技研工業)の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ホンダ(本田技研工業) 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ホンダ(本田技研工業)（証券コード7267）は、二輪車・四輪車・パワープロダクツ・航空機(HondaJet)を手がけるモビリティメーカーです。2026年3月期の有価証券報告書では、Hondaグループの販売台数は二輪事業が2,210万1千台、四輪事業が338万7千台と記載されています（2026年12月27日確認）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ホンダ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ホンダの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ホンダの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ホンダで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ホンダの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ホンダの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ホンダ転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ホンダ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ホンダ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約932万円です（9,326千円、2026年3月期・有価証券報告書、EDINETで2026年10月29日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>831万円（2024年3月期）→895万円（2025年3月期）→932万円（2026年3月期）と推移しており、2年で計101万円上昇しています。</li>
            <li>キャリア採用は公式採用情報ページ(キャリア採用)で確認できます（2026年9月3日確認）。</li>
            <li>平均勤続年数は21.0年と収録企業の中でも最長クラスであり、長期就業者の多い構成での平均値です。</li>
          </ul>
        </div>

        <h2 id="s2">ホンダの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "本田技研工業株式会社" },
                { label: "証券コード", value: "7267" },
                { label: "本社", value: "東京都港区(南青山)" },
                { label: "事業内容", value: "二輪車・四輪車・パワープロダクツ・航空機(HondaJet)の開発・製造・販売、金融サービス" },
                { label: "平均年間給与", value: "約932万円（9,326千円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "831万円（2024年3月期）→895万円（2025年3月期）→932万円（2026年3月期）" },
                { label: "平均年齢", value: "43.9歳（同・提出会社）" },
                { label: "平均勤続年数", value: "21.0年（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YDD9.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月18日提出、EDINETで2026年10月29日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYOD.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第101期の有価証券報告書</a>（2025年6月18日提出・PDF 11ページ・8,955千円・32,088名・44.5歳・21.3年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TNE0.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第100期の有価証券報告書</a>（2024年6月19日提出・PDF 11ページ・8,311千円・32,443名・44.7歳・21.9年）の「提出会社の状況」の原本（EDINETで2026年12月4日確認）に基づく提出会社単体の平均です。万円表示は万円未満を切り捨てています。原本の平均年間給与は千円単位（9,326千円）です。有価証券報告書の注記により、従業員数（32,547名）は就業人員で、臨時従業員（平均2,865名）は含みません。平均年間給与は賞与および基準外賃金を含みます。対前事業年度増減率は4.1%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ホンダの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月3日時点で、<a href="https://global.honda/jp/jobs/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報ページ(キャリア採用)</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式採用情報ページにキャリア採用の区分があり、職種別の募集とエントリー導線を確認できます。</li>
            <li>四輪・二輪・パワープロダクツ・航空など事業領域別に募集が公開されています。</li>
            <li>※募集状況は変動するため、最新の情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でホンダ(本田技研工業)のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ホンダで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "電動化・ソフトウェア領域の経験", desc: "四輪の電動化・SDV(ソフトウェアデファインドビークル)への投資が続き、電動パワートレインや車載ソフトの経験の需要が高い局面です。" },
            { title: "二輪・パワープロダクツの技術", desc: "二輪事業の2026年3月期のグループ販売台数は2,210万1千台（有価証券報告書）です。エンジン・車体設計の実務経験を活かしやすい領域です。" },
            { title: "大規模開発のプロジェクト推進力", desc: "完成車メーカーとして部品メーカー・海外拠点をまたぐ開発調整力が評価されます。" },
            { title: "「三つの喜び」への共感", desc: "買う喜び・売る喜び・創る喜びを掲げる文化で、現場・現物・現実を重視する姿勢が適合します。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ホンダの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページからエントリー", desc: "公式採用ページで求人を確認し、希望ポジションにエントリーします。" },
            { step: 2, title: "書類選考", desc: "履歴書・職務経歴書を基に、応募求人の要件との適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "現場マネージャー・部門責任者等による面接が行われます。主に実務経験と応募職種との適合性が確認されます。" },
            { step: 4, title: "内定・条件提示", desc: "選考を通過すると内定となります。経験・能力を考慮した条件が提示されます。" },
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

        <h2 id="s6">ホンダの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約932万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>平均勤続年数は21.0年と収録企業の中でも最長クラスであり、長期就業者の多い構成での平均値です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ホンダ転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手からベンチャーまで幅広い求人を扱っています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。市場価値の把握や、管理職・専門職の情報収集に適しています。" },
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

        <h2 id="s8">ホンダ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ホンダ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/knowledge/honda-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ホンダに第二新卒で入れるか</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/nissan/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">日産自動車転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
