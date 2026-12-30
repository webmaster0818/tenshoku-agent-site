import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/obic/" },
  title: "オービックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "オービック（証券コード4684）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,129万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "オービックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "オービック（4684）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "オービックの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約1,129万円（2026年3月期・単体）です。平均年齢は約35.8歳、平均勤続年数は約12.9年です。当サイトのITコンサル・SIer年収一覧（10社）では3番目の金額です。"
  },
  {
    "q": "オービックは中途採用を行っていますか？",
    "a": "公式の新卒採用サイトは「オービックの人財採用は、新卒採用のみ」と明記し、全社員が新卒入社としています。ダイバーシティのページにも「すべての社員を新卒で採用し」とあります（2026年12月30日確認）。採用ページにある区分も、新卒採用とインターンシップだけです。"
  },
  {
    "q": "オービックの転職難易度は高いですか？",
    "a": "公式サイトで新卒採用のみと明記しているため、他社で働いている人が応募できる中途採用の枠は、2026年12月30日時点で確認できません。ERP・業務システムの経験を活かしたい場合は、中途採用を行う同業他社が候補になります。"
  },
  {
    "q": "なぜ平均年収が高いのですか？",
    "a": "同社は平均年収の理由を公表していないため、当サイトでは断定しません。業績の面では、2026年3月期の連結売上高は1,352億円、営業利益は888億円で、営業利益率は65.7%です（決算短信、2026年12月29日確認）。決算短信では、自社開発と直接販売を続けていると説明しています。"
  },
  {
    "q": "どんな事業をしていますか？",
    "a": "統合業務ソフトウェア「OBIC7」を自社開発し、直販でシステムの構築から運用サポートまで一貫して提供しています。"
  },
  {
    "q": "似た環境の会社を探すには？",
    "a": "自社プロダクトを持つSIer・ERPベンダーが近い環境です。転職エージェントに「自社開発×直販×業務システム」という軸で相談する方法があります。"
  }
];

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "オービック" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            オービックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/obic.jpg" alt="オービックの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">オービック 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            オービック（証券コード4684）は統合業務ソフト「OBIC7」を自社開発・直販するシステムインテグレーターで、平均年間給与は約1,129万円（2026年3月期・有価証券報告書）です。採用は新卒のみと公式に明記しており、中途採用の募集は確認できません（2026年12月30日時点）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・採用方針・新卒採用の選考・同業他社の探し方を整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">オービック転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">オービックの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">オービックの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">オービックで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">オービックの選考フロー（新卒採用）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">オービックの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">同業他社を探すときに使える転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">オービック転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">オービック転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,129万円（2026年3月期・有価証券報告書・単体2,030名）、平均年齢は約35.8歳です。</li>
            <li>2026年3月期の連結売上高は1,352億円、営業利益は888億円で、営業利益率は65.7%です（<a href="https://www.obic.co.jp/pressrelease/assets/pdf/594q.pdf" target="_blank" rel="noopener noreferrer" className="text-teal underline">2026年3月期 決算短信</a>、2026年12月29日確認）。同社は自社開発・直接販売の体制を続けています。</li>
            <li><strong className="text-navy">採用は新卒のみです。</strong>公式の<a href="https://www.obic.co.jp/recruit/newgraduate/about/attitude.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">新卒採用サイト</a>に「オービックの人財採用は、新卒採用のみ」と明記されています（2026年12月30日確認）。</li>
            <li>ERPや業務システムの経験を活かして転職する場合は、中途採用を行う同業他社（自社開発のSIer・ERP系）が候補になります。</li>
          </ul>
        </div>

        <h2 id="s2">オービックの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "オービック" },
                { label: "証券コード", value: "4684（東証プライム）" },
                { label: "本社", value: "東京都中央区京橋2-4-15" },
                { label: "事業内容", value: "統合業務ソフトウェア「OBIC7」の開発・販売・導入支援（自社一貫のシステムインテグレーション）" },
                { label: "平均年間給与", value: "約1,129万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約35.8歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約12.9年（同・提出会社）" },
                { label: "従業員数", value: "2,030名（同・提出会社単体）／連結2,256名（2026年3月末日現在）" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">オービックの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">オービックは中途採用を行わない方針を公式サイトで示しています。確認できた記載は次のとおりです（いずれも2026年12月30日確認）。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>「オービックの人財採用は、新卒採用のみ。理由は人財育成を重視する企業風土にあります」（<a href="https://www.obic.co.jp/recruit/newgraduate/about/attitude.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">オービックの考え方「新卒主義」</a>）</li>
            <li>「全社員が新卒入社」（<a href="https://www.obic.co.jp/recruit/newgraduate/about/number.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">数字で知るオービック</a>）</li>
            <li>「すべての社員を新卒で採用し、充実した教育・研修制度を通じて、多様な知識やスキルの向上に努めています」（<a href="https://www.obic.co.jp/sustainability/society/diversity.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ダイバーシティへの取り組み</a>）</li>
            <li><a href="https://www.obic.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">採用情報ページ</a>の区分は「新卒採用」と「インターンシップ」だけで、中途採用のページはありません。</li>
            <li>「私たちのキャリアレポート」（www.obic.co.jp/career/）は社員紹介のページで、中途採用の募集ページではありません。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※採用方針は変更される場合があります。最新の情報は公式の採用情報ページでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">オービックで求められる人材</h2>
        <p className="text-sm text-text-secondary mb-4">公式の<a href="https://www.obic.co.jp/recruit/newgraduate/about/jobs.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">職種紹介</a>と<a href="https://www.obic.co.jp/sustainability/society/humancapital.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">人的資本経営</a>のページなどに記載された内容です（2026年12月30日確認）。</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "新卒から継続的に育成する方針", desc: "経営課題の解決には高度なビジネススキルと、お客様と信頼関係を築く人間力が必要とし、新卒から継続的に育成すると説明しています。" },
            { title: "柔軟な発想とチャレンジ精神", desc: "人的資本経営のページでは、定性目標の一つに「柔軟な発想とチャレンジ精神を持った社員の採用」を挙げています。" },
            { title: "提案力とプロジェクト管理（SE）", desc: "職種紹介では、SEに専門知識と経営・業界の知識、顧客に提案する力が求められ、システム構築を完遂させるプロジェクトの管理も担うとしています。" },
            { title: "会計・統計の知見", desc: "同じく定性目標に、社員の会計的知見の向上と統計的知見の向上を挙げています。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">オービックの選考フロー（新卒採用）</h2>
        <p className="text-sm text-text-muted mb-4">中途採用の選考は案内されていないため、公式の<a href="https://www.obic.co.jp/recruit/newgraduate/information/guideline.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">新卒採用の募集要項</a>にある流れを掲載します（2026年12月30日確認）。応募資格は「2027年3月 大学卒業・大学院修了見込者」、採用予定人員は165名、初任給は関東地区で360,000円（2026年度・皆勤手当5,000円と職務手当5,000円を含む）です。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "エントリー・会社説明会", desc: "エントリーシートによる選考はなく、エントリー後に会社説明会へ参加するよう案内しています。" },
            { step: 2, title: "WEBテスト・履歴書のアップロード", desc: "WEBテストを受検し、履歴書をアップロードします。" },
            { step: 3, title: "面接", desc: "WEBテストと書類選考の合格者が対象です。" },
            { step: 4, title: "内定", desc: "面接の回数や内定までの期間は、募集要項に記載がありません。" },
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

        <h2 id="s6">オービックの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,129万円（2026年3月期）は単体2,030名の平均です。平均年齢は約35.8歳、平均勤続年数は約12.9年です。</li>
            <li>平均年間給与の対前事業年度増減率は、2025年3月期が4.3%、2026年3月期が5.5%です（公式「人的資本経営」）。</li>
            <li>1か月当たりの平均残業時間は25.0時間、有給休暇取得率は89.0%です（2026年3月期・同ページ）。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">中途採用の募集がないため、中途入社時の年収の目安は確認できません。同業他社の金額は<Link href="/company/it-consultant-salary/" className="text-teal hover:underline">ITコンサル・SIerの年収ランキング</Link>で比べられます。</p>
        </div>

        <h2 id="s7">同業他社を探すときに使える転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">オービックは新卒採用のみのため、以下は同業のSIerやERP関連企業の中途採用を探す場合の選択肢です。オービックの求人を紹介できることを示すものではありません。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手からニッチ企業まで幅広く、非公開求人の紹介を受けられる可能性があります。" },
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

        <h2 id="s8">オービック転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">近い分野の企業への転職を考える方へ</h2>
          <p className="text-white/70 text-sm mb-6">オービックは新卒採用のみです。中途採用を行う同業他社の求人は、転職エージェントなどで比べられます。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/company/cyberagent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">サイバーエージェント転職ガイド</Link>
            <Link href="/company/mercari/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メルカリ転職ガイド</Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">HOYA転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
