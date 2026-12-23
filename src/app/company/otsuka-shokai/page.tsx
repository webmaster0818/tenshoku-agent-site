import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "大塚商会への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "大塚商会（証券コード4768）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,027万円（2025年12月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/otsuka-shokai/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "大塚商会への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "大塚商会（4768）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "大塚商会の平均年収はいくらですか？",
    a: "2025年12月期の有価証券報告書（2026年3月26日提出、EDINETで2026年10月22日確認）によると、平均年間給与は10,276,291円（約1,027万円・提出会社単体）です。937万円（2023年12月期）→992万円（2024年12月期）→1,027万円（2025年12月期）と推移しています（2024年12月期・2023年12月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月1日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "大塚商会は中途採用を行っていますか？",
    a: "はい。公式採用情報ページ（www.otsuka-shokai.co.jp/corporate/recruit/）でキャリア採用の情報を確認できます（2026年8月29日確認）。",
  },
  {
    q: "大塚商会はどんな会社ですか？",
    a: "オフィス向けIT機器・システムの販売とサポート（たのめーる・たよれーる等）を展開する独立系IT商社・SIerです。本社は東京都千代田区（飯田橋）にあります。",
  },
  {
    q: "大塚商会の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2025年12月期の有価証券報告書によると、平均勤続年数は17.6年、平均年齢は42.0歳（提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "大塚商会への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-08-29",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/otsuka-shokai/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "大塚商会" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            大塚商会への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/otsuka-shokai.jpg" alt="大塚商会の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">大塚商会 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            大塚商会（証券コード4768）は、オフィス向けIT機器・システムの販売とサポート（たのめーる・たよれーる等）を展開する独立系IT商社・SIerです。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">大塚商会転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">大塚商会の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">大塚商会の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">大塚商会で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">大塚商会の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">大塚商会の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">大塚商会転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">大塚商会転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">大塚商会転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,027万円（10,276,291円、2025年12月期・有価証券報告書、EDINETで2026年10月22日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>937万円（2023年12月期）→992万円（2024年12月期）→1,027万円（2025年12月期）と推移しています（3年連続で上昇し1,000万円台に到達）。</li>
            <li>キャリア採用は公式採用情報ページで確認できます（2026年8月29日確認）。</li>
            <li>12月決算のため最新値は2025年12月期です。全従業員平均で1,000万円超は当サイト収録企業でも上位水準です。</li>
          </ul>
        </div>

        <h2 id="s2">大塚商会の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社大塚商会" },
                { label: "証券コード", value: "4768" },
                { label: "本社", value: "東京都千代田区（飯田橋）" },
                { label: "事業内容", value: "オフィス向けIT機器・システムの販売とサポート（たのめーる・たよれーる等）を展開する独立系IT商社・SIer" },
                { label: "平均年間給与", value: "約1,027万円（10,276,291円、2025年12月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "937万円（2023年12月期）→992万円（2024年12月期）→1,027万円（2025年12月期）" },
                { label: "平均年齢", value: "42.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "17.6年（同・提出会社）" },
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
          ※2025年12月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XU0X.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月26日提出、EDINETで2026年10月22日確認）、2024年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VH1X.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第64期の有価証券報告書</a>（2025年3月27日提出・PDF 8ページ・9,926,819円・7,949名・41.4歳・17.2年）、2023年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100T4MW.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第63期の有価証券報告書</a>（2024年3月27日提出・PDF 8ページ・9,372,118円・7,713人・41.7歳・17.4年）の「提出会社の状況」の原本（EDINETで2026年12月1日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数は就業人員（当社から社外への出向者6名を除き、社外から当社への出向者15名を含む）で、平均年間給与は基準外賃金及び賞与を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">大塚商会の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年8月29日時点で、<a href="https://www.otsuka-shokai.co.jp/corporate/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報ページ</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトの採用情報ページから中途採用の案内を確認できます（2026年8月29日確認）。</li>
            <li>営業系・SE系・サポート系など職種別の採用区分があります。</li>
            <li>※募集状況は変動するため、最新情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">大塚商会で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "法人営業・提案力", desc: "中堅・中小企業向けのITソリューション営業が事業の柱で、法人営業の実績が最も直接的に評価されます。" },
            { title: "ITインフラ・オフィス環境の知識", desc: "複合機からネットワーク・セキュリティまで扱う総合提案型のため、幅広いIT知識が強みになります。" },
            { title: "顧客に寄り添うサポート志向", desc: "「たよれーる」等の継続サポートが強みで、既存顧客との長期関係を築ける人が適合します。" },
            { title: "成果に向き合う姿勢", desc: "平均1,027万円という水準は成果への期待の裏返しでもあり、目標達成志向が求められます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">大塚商会の選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">大塚商会の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,027万円（2025年12月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>12月決算のため最新値は2025年12月期です。全従業員平均で1,000万円超は当サイト収録企業でも上位水準です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">大塚商会転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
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

        <h2 id="s8">大塚商会転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">大塚商会転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル・SIer年収ランキング</Link>
            <Link href="/company/obic/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">オービック転職ガイド</Link>
            <Link href="/company/scsk/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">SCSK転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
