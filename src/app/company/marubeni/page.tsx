import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "丸紅への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "丸紅（証券コード8002）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,784万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/marubeni/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "丸紅への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "丸紅（8002）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "丸紅の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月12日提出、EDINETで2026年10月27日確認）によると、平均年間給与は17,843,699円（約1,784万円・提出会社単体）です。1,654万円（2024年3月期）→1,708万円（2025年3月期）→1,784万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月13日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "丸紅は中途採用を行っていますか？",
    a: "はい。公式のキャリア採用情報では、キャリア採用を「通年・ポジション別」で実施しており、本社課長職に占めるキャリア採用者の割合は約2割と記載しています。求人一覧には、監査部・経理部・金属部門・企業投資部など8件と、キャリア登録1件が掲載されています（2026年12月22日確認）。",
  },
  {
    q: "丸紅はどんな会社ですか？",
    a: "食料・アグリ・電力など生活産業と資源のバランス型ポートフォリオを持つ大手総合商社です。本社は東京都中央区(日本橋)にあります。",
  },
  {
    q: "丸紅の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は17.8年、平均年齢は42.5歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "丸紅への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/marubeni/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "丸紅" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            丸紅への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/marubeni.jpg" alt="丸紅の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">丸紅 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            丸紅（証券コード8002）は、食料・アグリ・電力など生活産業と資源のバランス型ポートフォリオを持つ大手総合商社です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">丸紅転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">丸紅の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">丸紅の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">丸紅で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">丸紅の選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">丸紅の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">丸紅転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">丸紅転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">丸紅転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,784万円（17,843,699円、2026年3月期・有価証券報告書、EDINETで2026年10月27日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>1,654万円（2024年3月期）→1,708万円（2025年3月期）→1,784万円（2026年3月期）と推移しています（2023年3月期の15,939,292円から3期連続で上昇）。</li>
            <li>キャリア採用は通年・ポジション別で、公式の求人一覧に8件（ほかにキャリア登録1件）が掲載されています（2026年12月22日確認）。</li>
            <li>2023年3月期（15,939,292円）から3期連続の上昇です。全従業員平均であり、賞与等を含む値です。</li>
          </ul>
        </div>

        <h2 id="s2">丸紅の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "丸紅株式会社" },
                { label: "証券コード", value: "8002" },
                { label: "本社", value: "東京都中央区(日本橋)" },
                { label: "事業内容", value: "食料・アグリ・電力など生活産業と資源のバランス型ポートフォリオを持つ大手総合商社" },
                { label: "平均年間給与", value: "約1,784万円（17,843,699円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "1,654万円（2024年3月期）→1,708万円（2025年3月期）→1,784万円（2026年3月期）" },
                { label: "平均年齢", value: "42.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "17.8年（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YAY4.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月12日提出、EDINETで2026年10月27日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYGC.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第101期の有価証券報告書</a>（2025年6月17日提出・PDF 20ページ・17,087,936円・4,304人・42.5歳・17.9年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TP60.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第100期の有価証券報告書</a>（2024年6月21日提出・PDF 20ページ・16,546,676円・4,337人・42.4歳・17.9年）の「提出会社の状況」の原本（EDINETで2026年12月13日確認）に基づく提出会社単体の平均です。2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R2ES.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第99期の有価証券報告書</a>（2023年6月23日提出・PDF 18ページ）で15,939,292円で、2024年3月期から3期連続で前期を上回っています。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、平均年間給与は賞与及び基準外賃金を含みます。従業員数は4,225人で、海外事業所の現地社員・他社からの出向者を含め、他社への出向者1,349人を除いた人員数は3,279人です。対前事業年度増減率は4.4%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">丸紅の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年12月22日に、<a href="https://www.marubeni-recruit.com/mid-career/entry" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用情報</a>で確認した内容は次のとおりです。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>キャリア採用は通年・ポジション別です。募集部署ごとに応募条件が異なり、対象の部署は随時変更されます。</li>
            <li>求人一覧の掲載は、コーポレート側が監査部・経理部・営業経理部の3件、営業側が金属部門3件・企業投資部1件・エアロスペース・モビリティ部門1件です。</li>
            <li>中長期的に転職を検討する人向けに、希望に合う募集情報の案内を受けられるキャリア登録があります。</li>
            <li>本社課長職に占めるキャリア採用者の割合は約2割と記載されています。</li>
            <li>※募集状況は変動するため、最新情報は公式採用サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で丸紅のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">丸紅で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "食料・アグリ事業の知見", desc: "穀物取扱いや食品流通は丸紅の看板領域で、食品・農業関連の実務経験が直結します。" },
            { title: "電力・インフラの経験", desc: "IPP(独立系発電事業)など電力事業に強く、エネルギー業界経験が評価されます。" },
            { title: "挑戦を歓迎する文化", desc: "「正・新・和」の社是のもと、新領域への挑戦を重視する文化があります。" },
            { title: "財務・リスク管理の実務", desc: "2026年12月22日時点の公式の求人一覧には、監査部・経理部・営業経理部の募集が掲載されています。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">丸紅の選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式のキャリア採用情報に記載された選考ステップです（2026年12月22日確認）。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "エントリー", desc: "募集部署一覧から希望部署を選択して応募します。" },
            { step: 2, title: "書類選考", desc: "応募情報をもとに書類選考が行われ、合格者に適性検査が案内されます。" },
            { step: 3, title: "適性検査", desc: "WEB試験を受検し、合格者に面接が案内されます。" },
            { step: 4, title: "面接（複数回）", desc: "複数回の面接が実施されます。" },
            { step: 5, title: "内定", desc: "最終面接の合格者に、入社にあたっての面談が実施されます。" },
            { step: 6, title: "入社", desc: "選考状況や都合を踏まえて、入社日が個別に決まります。" },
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

        <h2 id="s6">丸紅の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,784万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>2023年3月期（15,939,292円）から3期連続の上昇です。全従業員平均であり、賞与等を含む値です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認ください。</p>
        </div>

        <h2 id="s7">丸紅転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">丸紅転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">丸紅転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/shosha-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">総合商社 年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
            <Link href="/company/itochu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">伊藤忠商事転職ガイド</Link>
            <Link href="/company/toyota-tsusho/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">豊田通商転職ガイド</Link>
            <Link href="/company/sojitz/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">双日転職ガイド</Link>
          </div>
        </div>
      </article>
    </>
  );
}
