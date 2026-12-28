import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { FelmatTextLink } from "@/components/FelmatCta";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/dentsu-soken/" },
  title: '電通総研（旧 電通国際情報サービス/ISID）への転職は難しい？平均年収・選考【2026年】',
  description:
    '電通総研（証券コード4812）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,125万円（2025年12月期・有価証券報告書／提出会社）。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: '電通総研（旧 電通国際情報サービス/ISID）への転職は難しい？平均年収・選考【2026年】',
    description: "電通総研の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": '電通総研の平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約1,125万円（2025年12月期・提出会社）です。平均年齢は39.9歳、平均勤続年数は10.7年です。等級・役職により実レンジは変わります。'
  },
  {
    "q": '電通総研は中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": '電通総研の転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": '電通総研の平均年齢・勤続年数は？',
    "a": '有価証券報告書では平均年齢約39.9歳・平均勤続約10.7年（2025年12月期）です。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: '電通総研' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            電通総研への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/dentsu-soken.jpg" alt="電通総研の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">電通総研 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            電通総研（証券コード4812（東証プライム））は、旧・電通国際情報サービス（ISID）です。コンサルティングとシステム開発を軸に、製造・金融・通信などのDXを支援するIT企業で、電通グループの一員です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">電通総研転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">電通総研の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">電通総研の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">電通総研で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">電通総研の選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">電通総研の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">電通総研転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">電通総研転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">電通総研転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,125万円（2025年12月期・有価証券報告書／単体2,492名）です。平均年齢は39.9歳、平均勤続年数は10.7年です。</li>
            <li>平均勤続約10.7年・平均年齢39.9歳と、コンサル系の中では長期的に勤務する社員が多い構成です。</li>
            <li>ITコンサルタント・システムエンジニア・パッケージ導入など幅広い職種で中途採用を行っています。</li>
            <li>製造業向けPLMや金融ソリューション等の領域知見が活きやすい環境です。</li>
          </ul>
        </div>

        <h2 id="s2">電通総研の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: '電通総研' },
                { label: "証券コード", value: '4812（東証プライム）' },
                { label: "本社", value: '東京都港区' },
                { label: "事業内容", value: 'コンサルティングとシステム開発を提供するIT企業（旧・電通国際情報サービス）' },
                { label: "平均年間給与", value: "約1,125万円（2025年12月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約39.9歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約10.7年（同・提出会社）" },
                { label: "従業員数", value: "2,492名（同・提出会社単体）／連結は公式情報をご確認ください" },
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

        <h2 id="s3">電通総研の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            電通総研は中途採用を「キャリア採用」として実施しており、
            <a
              href="https://www.career.dentsusoken.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:underline"
            >
              公式キャリア採用サイト
            </a>
            を運営しています。募集職種は公式の職種分類で、営業／マーケティング／新規事業・製品企画／プロジェクトマネージャー・リーダー／ITアーキテクト・テックリード／プロダクトマネージャー／アプリケーションエンジニア／データサイエンティスト／クラウドエンジニア／コンサルタント／管理系（人事・経理・法務・広報など）の11分類です。勤務地の検索フィルタは東京・大阪・名古屋・豊田・広島です。アルムナイ（退職者再入社）の採用枠もあります。
          </p>
          <p className="text-sm text-text-secondary mb-4">
            応募方法は募集職種一覧からの応募のほか、キャリア登録（マッチした職種が見つかり次第連絡）の2通りです。公式FAQには、入社日は原則毎月1日付で希望調整が可能なこと、入社初日・2日目の入社オリエンテーションと研修に加えて配属後6ヶ月間のオンボーディングプログラムとOJTがあること、SIer・コンサル以外の事業会社出身の転職者も多数活躍していることが記載されています。
          </p>
          <p className="text-xs text-text-muted">
            ※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">20代でコンサル・大手企業への転職を検討する場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、職務経歴書の添削から始める方法もあります。</p>
        </div>

        <h2 id="s4">電通総研で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: 'IT/コンサルの実務経験', desc: 'システム開発・パッケージ導入・ITコンサルの経験が評価されます。',
          },
          {
            title: '特定領域の専門性', desc: '製造・金融・人事など、業種/業務ソリューションの知見が強みになります。',
          },
          {
            title: '顧客折衝力', desc: '上流の要件定義・提案に関わるため、対顧客のコミュニケーション力が問われます。',
          },
          {
            title: 'チーム開発の推進力', desc: '大規模プロジェクトを推進する調整力が求められます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <A8Cta slug="myvision" heading="コンサル業界特化の転職支援(無料)" />

        <h2 id="s5">電通総研の選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年7月31日確認）。職種・時期により異なる場合があります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "応募", desc: "公式キャリア採用サイトの募集職種一覧から応募するか、キャリア登録（マッチした職種が見つかり次第連絡）を利用します。" },
            { step: 2, title: "書類審査", desc: "公式FAQでは選考は「書類審査、面接2〜3回を標準」と記載されています。" },
            { step: 3, title: "面接（2〜3回を標準）", desc: "面接は2〜3回が標準です。最終面接の遠方交通費は会社規程により負担されるとの公式記載があります。" },
            { step: 4, title: "内定", desc: "応募から採用内定まで概ね1ヶ月が目安です（公式FAQ）。入社日は原則毎月1日付で、希望に応じた調整が可能です。" },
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

        <h2 id="s6">電通総研の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,125万円（2025年12月期）は単体全社員の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">電通総研転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">電通総研転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">電通総研転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/it-consultant-salary/" className="btn-outline px-8 py-3">ITコンサル年収ランキングを見る</Link>
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキング</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/nri/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">野村総研転職ガイド</Link>
            <Link href="/company/future/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">フューチャー転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
