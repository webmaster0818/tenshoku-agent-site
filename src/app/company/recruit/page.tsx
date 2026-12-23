import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "リクルートホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "リクルートホールディングス（証券コード6098）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,162万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/recruit/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リクルートホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "リクルートホールディングス（6098）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "リクルートホールディングスの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月19日提出、EDINETで2026年11月26日確認）によると、平均年間給与は11,624,997円（約1,162万円・提出会社単体）です。1,119万円（2024年3月期）→1,145万円（2025年3月期）→1,162万円（2026年3月期）と推移しています。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "リクルートホールディングスは中途採用を行っていますか？",
    a: "はい。株式会社リクルートのキャリア採用ページ（www.recruit.co.jp/employment/mid-career/）でキャリア採用の情報を確認できます（2026年9月2日確認）。",
  },
  {
    q: "リクルートホールディングスはどんな会社ですか？",
    a: "Indeed等のHRテクノロジー、美容・旅行・住宅等のマーケティング・マッチング・テクノロジー、人材派遣を展開するグループの持株会社です。本社は東京都千代田区（丸の内）にあります。",
  },
  {
    q: "リクルートホールディングスの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は9.3年、平均年齢は40.2歳、従業員数は130名（2026年3月期・提出会社）です。同じ報告書に記載された主要な国内連結子会社の株式会社リクルートは、従業員数11,776名・平均年齢33.7歳・平均勤続年数6.6年・平均年間給与7,638,676円（約763万円）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "リクルートホールディングスへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-11-26",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/recruit/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "リクルートHD" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            リクルートホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/recruit.jpg" alt="リクルートHDの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">リクルートHD 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            リクルートホールディングス（証券コード6098）は、Indeed等のHRテクノロジー、美容・旅行・住宅等のマーケティング・マッチング・テクノロジー、人材派遣を展開するグループの持株会社です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">リクルートHD転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">リクルートHDの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">リクルートHDの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">リクルートHDで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">リクルートHDの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">リクルートHDの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">リクルートHD転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">リクルートHD転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">リクルートHD転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,162万円です（11,624,997円、2026年3月期・有価証券報告書、EDINETで2026年11月26日確認）。提出会社単体130名の平均値です。</li>
            <li>1,119万円（2024年3月期）→1,145万円（2025年3月期）→1,162万円（2026年3月期）と推移しています（2年連続で上昇）。</li>
            <li>キャリア採用の情報は株式会社リクルートのキャリア採用ページで確認できます（2026年9月2日確認）。</li>
            <li>提出会社は持株会社（リクルートホールディングス）単体であり、株式会社リクルートやIndeed等のグループ各社の平均とは別の数値です。平均勤続9.3年と流動性の高い構成での平均です。</li>
          </ul>
        </div>

        <h2 id="s2">リクルートHDの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社リクルートホールディングス" },
                { label: "証券コード", value: "6098" },
                { label: "本社", value: "東京都千代田区（丸の内）" },
                { label: "事業内容", value: "Indeed等のHRテクノロジー、美容・旅行・住宅等のマーケティング・マッチング・テクノロジー、人材派遣を展開するグループの持株会社" },
                { label: "平均年間給与", value: "約1,162万円（11,624,997円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "1,119万円（2024年3月期）→1,145万円（2025年3月期）→1,162万円（2026年3月期）" },
                { label: "平均年齢", value: "40.2歳（同・提出会社）" },
                { label: "平均勤続年数", value: "9.3年（同・提出会社）" },
                { label: "従業員数", value: "130名（提出会社単体）" },
                { label: "参考：株式会社リクルート", value: "平均年間給与 約763万円（7,638,676円）・平均年齢33.7歳・平均勤続年数6.6年・従業員数11,776名（2026年3月期・主要な国内連結子会社）" },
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
          ※数値は有価証券報告書の原本（EDINETで2026年11月26日確認）に基づく提出会社単体の平均です。2026年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YDHL.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第66期の有価証券報告書</a>（2026年6月19日提出、PDF 146ページ「従業員の状況」。株式会社リクルートの数値は同PDF 147ページ）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VZG5.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第65期の有価証券報告書</a>（2025年6月23日提出、PDF 19ページ・11,453,407円）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TNM6.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第64期の有価証券報告書</a>（2024年6月21日提出、PDF 19ページ・11,192,716円）に基づきます。有価証券報告書の注記により、従業員数は当社から他社への出向者を除き、他社から当社への出向者を含む就業人員で、臨時従業員（5名）は含みません。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">リクルートHDの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月2日時点で、<a href="https://www.recruit.co.jp/employment/mid-career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">株式会社リクルートのキャリア採用ページ</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>事業会社の株式会社リクルートが公式キャリア採用ページで募集職種一覧を公開しています。</li>
            <li>Indeedなど他のグループ会社は各社の採用ページで別途募集を行っています。</li>
            <li>※募集状況は変動するため、最新の情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">リクルートHDで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "事業を立ち上げ・伸ばす力", desc: "新規事業提案制度など「起案する文化」で知られ、主体的に事業へ関わった経験が評価されやすい環境です。" },
            { title: "データ・プロダクト志向", desc: "HRテクノロジー領域を中心に、データ活用・プロダクト開発の実務経験の需要が高い状況です。" },
            { title: "高い成果期待への適合", desc: "平均勤続9.3年と流動性の高い組織であり、在籍年数よりも成果で評価される働き方への適合が求められます。" },
            { title: "営業・カスタマーサクセスの実績", desc: "販促・人材の両領域でクライアント向け提案の実務経験が広く活きます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">リクルートHDの選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">リクルートHDの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,162万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>提出会社は持株会社（リクルートホールディングス）単体であり、株式会社リクルートやIndeed等のグループ各社の平均とは別の数値です。平均勤続9.3年と流動性の高い構成での平均です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">リクルートHD転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">リクルートHD転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">リクルートHD転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/jinzai-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">人材業界の年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
            <Link href="/company/line-yahoo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">LINEヤフー転職ガイド</Link>
            <Link href="/company/rakuten/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">楽天グループ転職ガイド</Link>
            <Link href="/company/dena/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">DeNA転職ガイド</Link>
          </div>
        </div>
      </article>
    </>
  );
}
