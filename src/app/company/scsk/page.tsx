import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "SCSKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "SCSK（住友商事グループ。2026年3月12日に東証プライム市場の上場を廃止）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約796万円（2026年3月期・有価証券報告書／提出会社）です。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/scsk/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SCSKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "SCSKの平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "SCSKの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月23日提出、EDINETで2026年10月24日確認）によると、平均年間給与は7,969千円（約796万円・万円未満切り捨て・提出会社単体）です。764万円（2024年3月期）→787万円（2025年3月期）→796万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月16日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "SCSKは中途採用を行っていますか？",
    a: "はい。公式キャリア採用ページ（www.scsk.jp/recruit/career/）でキャリア採用の情報を確認できます（2026年8月29日確認）。",
  },
  {
    q: "SCSKはどんな会社ですか？",
    a: "住友商事グループのITサービス会社で、ITコンサルティング、システム開発、検証サービス、ITインフラ構築、ITマネジメント、IT機器・ソフトの販売、BPOなどを提供しています（有価証券報告書「事業の内容」）。本社は東京都江東区（豊洲）にあります。",
  },
  {
    q: "SCSKの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は16年8か月、平均年齢は42歳8か月（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SCSKへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/scsk/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "SCSK" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            SCSKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/scsk.jpg" alt="SCSKの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">SCSK 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            SCSKは、住友商事グループのITサービス会社で、ITコンサルティング、システム開発、ITインフラ構築、ITマネジメント、BPOなどを手がけています。住友商事の子会社による公開買付けと株式併合を経て、2026年3月12日に東京証券取引所プライム市場の上場を廃止しており、現在は非上場です（旧証券コード9719）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">SCSK転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">SCSKの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">SCSKの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">SCSKで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">SCSKの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">SCSKの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">SCSK転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">SCSK転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">SCSK転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約796万円（7,969千円、2026年3月期・有価証券報告書、EDINETで2026年10月24日確認）で、提出会社単体の全従業員の平均値です。</li>
            <li>764万円（2024年3月期）→787万円（2025年3月期）→796万円（2026年3月期）と推移しています（2023年3月期の7,467千円から3期連続で前期を上回っています）。</li>
            <li>キャリア採用の情報は公式キャリア採用ページで確認できます（2026年8月29日確認）。</li>
            <li>有価証券報告書は、顧客企業を「多くの上場企業を含む日本の産業構造を代表する大手及び中堅企業」とし、親会社の住友商事を大口得意先と記載しています。</li>
          </ul>
        </div>

        <h2 id="s2">SCSKの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "SCSK株式会社" },
                { label: "上場区分", value: "非上場（2026年3月12日に東証プライム市場の上場を廃止。旧証券コード9719）" },
                { label: "親会社", value: "住友商事株式会社（議決権の所有割合100.0%。うち37.5%は子会社のSCインベストメンツ・マネジメント株式会社を通じた間接所有。2026年3月31日現在）" },
                { label: "本社", value: "東京都江東区（豊洲）" },
                { label: "事業内容", value: "ITコンサルティング、システム開発、検証サービス、ITインフラ構築、ITマネジメント、ITハード・ソフト販売、BPO等（有価証券報告書「事業の内容」）" },
                { label: "平均年間給与", value: "約796万円（7,969千円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "764万円（7,642千円、2024年3月期）→787万円（7,877千円、2025年3月期）→796万円（7,969千円、2026年3月期）" },
                { label: "平均年齢", value: "42歳8か月（同・提出会社）" },
                { label: "平均勤続年数", value: "16年8か月（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHDD.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月23日提出、EDINETで2026年10月24日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W3BI.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2025年6月24日提出・PDF 11ページ・7,877千円・8,360名・42歳11か月・17年2か月）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TO9S.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2024年6月20日提出・PDF 11ページ・7,642千円・8,611名・43歳6か月・18年0か月）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R15F.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2023年6月22日提出・PDF 12ページ・7,467千円・8,470名）の「提出会社の状況」の原本（EDINETで2026年12月16日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数（8,493名）は就業人員で、平均年間給与は賞与及び基準外賃金を含みます。対前事業年度増減率は1.2%と記載されています。上場廃止日は<a href="https://www.jpx.co.jp/news/1023/20260209-11.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本取引所グループ「上場廃止等の決定：ＳＣＳＫ（株）」</a>（2026年2月9日公表、2026年10月24日確認）と同有価証券報告書の記載、親会社と議決権の所有割合は同有価証券報告書「関係会社の状況」に基づきます。上場廃止後も、同社は2026年3月期の有価証券報告書を提出しています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">SCSKの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年8月29日時点で、<a href="https://www.scsk.jp/recruit/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用ページ</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトにキャリア採用専用ページがあり、募集職種の確認とエントリー・キャリア登録ができます（2026年8月29日確認）。</li>
            <li>技術系・営業系など職種別の募集要項が公開されています。</li>
            <li>※募集状況は変動するため、最新情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">SCSKで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "SI・ITインフラの実務経験", desc: "大規模システムの開発・保守・インフラ構築の経験が中核事業に直結します。" },
            { title: "顧客業種の業務知識", desc: "有価証券報告書では、製造・通信・エネルギー・流通・サービス・メディア、銀行・保険・証券などを主な顧客業種に挙げています。担当したい業種の業務知識は、応募時に示せる材料になります。" },
            { title: "働きやすさ重視の環境", desc: "有価証券報告書では、働き方改革や健康経営を中心に働きやすい環境を培ってきたと記載しています。平均勤続年数は16年8か月です（2026年3月期）。" },
            { title: "上流工程・マネジメント経験", desc: "プロジェクトマネジメントや要件定義の経験が必要かどうかは職種により異なるため、募集要項の応募要件をご確認ください。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">SCSKの選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">SCSKの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約796万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>有価証券報告書は、顧客企業を「多くの上場企業を含む日本の産業構造を代表する大手及び中堅企業」とし、親会社の住友商事を大口得意先と記載しています。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">SCSK転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">SCSK転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">SCSK転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル・SIer年収ランキング</Link>
            <Link href="/company/nssol/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">日鉄ソリューションズ転職ガイド</Link>
            <Link href="/company/tis/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">TIS転職ガイド</Link>
            <Link href="/knowledge/scsk-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">SCSKの第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
