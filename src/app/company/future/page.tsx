import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { FelmatTextLink } from "@/components/FelmatCta";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/future/" },
  title: 'フューチャーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
  description:
    'フューチャー（証券コード4722）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約794万円（2025年12月期・有価証券報告書／提出会社）。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: 'フューチャーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
    description: "フューチャーの平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": 'フューチャーの平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約794万円（2025年12月期・提出会社）です。平均年齢は36.5歳、平均勤続年数は6.0年です。等級・役職により実レンジは変わります。'
  },
  {
    "q": 'フューチャーは中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": 'フューチャーの転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": 'フューチャーの平均年齢・勤続年数は？',
    "a": '有価証券報告書では平均年齢約36.5歳・平均勤続約6.0年（2025年12月期）です。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: 'フューチャー' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            フューチャーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/future.jpg" alt="フューチャーの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">フューチャー 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            フューチャー（証券コード4722（東証プライム））は、「ITコンサルティング」を掲げ、戦略立案から実装・運用まで一気通貫で支援する独立系IT企業です。流通・製造・金融など幅広い産業を支援しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">フューチャー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">フューチャーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">フューチャーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">フューチャーで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">フューチャーの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">フューチャーの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">フューチャー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">フューチャー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">フューチャー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約794万円（2025年12月期・有価証券報告書／単体377名）。公的統計の平均と同程度からやや上の水準です。</li>
            <li>平均勤続年数は約6.0年、平均年齢は36.5歳です。</li>
            <li>ITコンサルタント・アーキテクト・エンジニアを通年で中途採用しています。</li>
            <li>上流から実装まで携わる文化のため、技術力と提案力の両方が評価されます。</li>
          </ul>
        </div>

        <h2 id="s2">フューチャーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: 'フューチャー' },
                { label: "証券コード", value: '4722（東証プライム）' },
                { label: "本社", value: '東京都品川区' },
                { label: "事業内容", value: 'ITコンサルティングとシステム開発を一体提供する独立系IT企業' },
                { label: "平均年間給与", value: "約794万円（2025年12月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約36.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約6.0年（同・提出会社）" },
                { label: "従業員数", value: "377名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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

        <h2 id="s3">フューチャーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            フューチャーは
            <a href="https://www.future.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用ページ</a>
            でキャリア採用の
            <a href="https://www.future.co.jp/recruit/recruit/rec-career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集要項</a>
            とエントリー導線を公開しています。エントリーは採用プラットフォーム（Talentio）経由で、職種はTalentio上の「募集職種一覧」で確認する構成です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary mb-4">
            <li>応募資格：「各募集職種に必要な経験、またはスキルを有する方」（募集要項記載）。公式ページ上での職種カテゴリの列挙は確認できませんでした。</li>
            <li>勤務地：「東京（プロジェクト都合により全国出張あり、転勤なし）」と募集要項に記載されています。</li>
            <li>面接は原則オンライン（状況に応じ柔軟に対応）で、原則平日10時〜18時開始。エントリー時に履歴書・職務経歴書をアップロードします。</li>
            <li>応募・選考・研修・待遇・働き方・入社後・人事制度について計20以上のQ&Aを掲載するキャリア採用FAQがあり、社員紹介採用の導線もあります。中途採用比率の数値記載は確認できませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted">※2026年7月31日に公式採用サイトで確認。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代でコンサル・大手企業への転職を検討する場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、職務経歴書の添削から始める方法もあります。</p>
        </div>

        <h2 id="s4">フューチャーで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: '上流〜実装の両方の経験', desc: '要件定義・設計から実装までを担うため、幅広い経験が活きます。',
          },
          {
            title: '技術的な引き出し', desc: 'アーキテクチャ設計や新技術の適用力が評価されます。',
          },
          {
            title: '課題解決志向', desc: '顧客の経営課題をITで解く姿勢が求められます。',
          },
          {
            title: '自走力', desc: '裁量が大きい分、自律的に動ける力が問われます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <A8Cta slug="myvision" heading="コンサル業界特化の転職支援(無料)" />

        <h2 id="s5">フューチャーの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "職務経歴書で、コンサル/IT/ドメインの経験と応募職種の適合性が確認されます。" },
            { step: 2, title: "一次面接・ケース", desc: "現場マネージャー等による面接が行われます。論理的思考や実務経験、ケース面接が課される場合もあります。" },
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

        <h2 id="s6">フューチャーの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約794万円（2025年12月期）は単体全社員の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">フューチャー転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">フューチャー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">フューチャー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/it-consultant-salary/" className="btn-outline px-8 py-3">ITコンサル年収ランキングを見る</Link>
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキング</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/dentsu-soken/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">電通総研転職ガイド</Link>
            <Link href="/company/shift/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">SHIFT転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
