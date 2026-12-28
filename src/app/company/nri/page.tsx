import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { FelmatTextLink } from "@/components/FelmatCta";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/nri/" },
  title: 'NRIへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
  description:
    '野村総合研究所（NRI）（証券コード4307）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,332万円（2026年3月期・有価証券報告書／提出会社）。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: 'NRIへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
    description: "NRIの平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": 'NRIの平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約1,332万円（2026年3月期・提出会社）です。対前事業年度増減率は+0.8%、平均年齢は39.7歳、平均勤続年数は13.7年です。等級・役職により実際のレンジは異なります。'
  },
  {
    "q": 'NRIは中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": 'NRIの転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": 'NRIの平均年齢・勤続年数はどのくらいですか？',
    "a": '有価証券報告書では平均年齢約39.7歳・平均勤続約13.7年（2026年3月期）です。'
  },
  {
    "q": '未経験から転職できますか？',
    "a": '職種によります。ポテンシャル採用や育成前提の枠がある場合もありますが、多くは実務経験者が中心です。想定年収のレンジや応募の可能性は、転職エージェントを通じて確認することをおすすめします。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: 'NRI' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NRIへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/nri.jpg" alt="野村総合研究所（NRI）の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">野村総合研究所（NRI） 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            野村総合研究所（NRI）（証券コード4307・東証プライム）は、コンサルティングとシステム開発（SI）を一体で提供する、シンクタンク／IT企業です。金融・流通・公共など幅広い産業のDXを担っています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">NRI転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">NRIの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">NRIの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">NRIで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">NRIの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">NRIの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">NRI転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">NRI転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">NRI転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,332万円（2026年3月期・有価証券報告書／単体7,982名）です。単体の母集団が大きく、代表性の高い数値で、水準も高いといえます。</li>
            <li>平均勤続約13.7年・平均年齢39.9歳で、コンサル業界では定着率が高い部類です。</li>
            <li>コンサルタント（経営・業務・IT）とアプリケーションエンジニアの双方で中途採用が活発です。</li>
            <li>論理的思考力と、金融・公共などのドメイン知識とITの掛け合わせが評価されやすい傾向にあります。</li>
          </ul>
        </div>

        <h2 id="s2">NRIの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: '野村総合研究所（NRI）' },
                { label: "証券コード", value: '4307（東証プライム）' },
                { label: "本社", value: '東京都千代田区' },
                { label: "事業内容", value: 'コンサルティングとITソリューションを両輪とするシンクタンク／SIer' },
                { label: "平均年間給与", value: "約1,332万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約39.7歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約13.7年（同・提出会社）" },
                { label: "従業員数", value: "7,982名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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

        <h2 id="s3">NRIの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            NRIはキャリア採用（Career Recruiting）を「随時募集中」としています。企業サイト内の
            <a href="https://www.nri.com/jp/career/mid" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用案内</a>
            と、
            <a href="https://career.nri.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用専用サイト</a>
            から求人の確認・応募ができます。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary mb-4">
            <li>募集職種（公式表記）：コンサルタント、システムエンジニア等。キャリア採用サイトでは「システムコンサルティング」「経営コンサルティング」「金融ITソリューション」「証券ITソリューション」「資産運用ITソリューション」「産業ITソリューション」「IT基盤サービス」の事業部門区分で求人が掲載されています。</li>
            <li>応募の導線：求人一覧のほか、採用イベント、キャリア登録、求人おすすめAI（β版）、リファラル採用、退職者向けの「カムバック採用」が公式サイトに用意されています。選考ステップの詳細記載は確認できませんでした。</li>
            <li>公式サイトには「転職者インタビュー」「Why NRI?」「NRI Leader&apos;s Voice」「カムバック採用」インタビューなど、中途入社者向けコンテンツが掲載されています。中途採用比率の数値記載は確認できませんでした。</li>
            <li>勤務地：キャリア採用サイトで「福岡開発センター」「札幌開発センター」の記載を確認しています（求人により異なるため、各求人でご確認ください）。</li>
          </ul>
          <p className="text-xs text-text-muted">※2026年7月31日に公式採用サイトで確認した情報です。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代でコンサル・大手企業への転職を検討する場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、職務経歴書の添削から始める方法もあります。</p>
        </div>

        <h2 id="s4">NRIで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: 'コンサル/SIの実務経験', desc: '戦略・業務・ITいずれかのコンサルティング、または大規模システム開発の経験が最も評価されます。',
          },
          {
            title: 'ドメイン知識', desc: '金融・流通・製造・公共など、特定業界の深い知見はNRIの強みと直結します。',
          },
          {
            title: '論理的思考・仮説構築力', desc: '課題の構造化と提案力が全職種で問われます。',
          },
          {
            title: 'プロジェクト推進力', desc: '顧客・開発・パートナーを束ねる推進力が求められます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <A8Cta slug="myvision" heading="コンサル業界特化の転職支援(無料)" />

        <h2 id="s5">NRIの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "職務経歴書で、コンサル/IT/ドメインの経験と応募職種の適合性が確認されます。" },
            { step: 2, title: "一次面接・ケース", desc: "現場マネージャー等による面接が行われます。論理的思考や実務経験が確認され、ケース面接が課される場合もあります。" },
            { step: 3, title: "二次・最終面接", desc: "部門責任者・役員クラスによる面接が行われます。カルチャーフィットとキャリアビジョンが確認されます。" },
            { step: 4, title: "内定・条件提示", desc: "等級とオファー年収が提示されます。条件確認を経て入社となります。" },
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

        <h2 id="s6">NRIの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,332万円（2026年3月期）は単体全社員の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">NRI転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: 'レバテックキャリア', href: '/review/levtech/', desc: 'ITエンジニアに特化したエージェントです。ITコンサル・SIの専門性を評価されやすく、非公開求人も多く扱っています。' },
            { name: 'リクルートエージェント', href: '/review/recruit-agent/', desc: '公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手IT・コンサルから幅広い求人を扱っています。' },
            { name: 'doda', href: '/review/doda/', desc: 'エージェントサービスと求人サイトの両方を利用できます。同業比較・年収レンジの把握がしやすい点が特長です。' },
            { name: 'ビズリーチ', href: '/review/bizreach/', desc: 'スカウト型のサービスです。ハイクラスのコンサル・IT求人が多く集まります。' },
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

        <h2 id="s8">NRI転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">NRI転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/it-consultant-salary/" className="btn-outline px-8 py-3">ITコンサル年収ランキングを見る</Link>
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキング</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/baycurrent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ベイカレント転職ガイド</Link>
            <Link href="/company/dentsu-soken/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">電通総研転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/knowledge/nri-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">野村総合研究所の第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
