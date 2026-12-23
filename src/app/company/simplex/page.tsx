import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/simplex/" },
  title: 'シンプレクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
  description:
    'シンプレクス・ホールディングス（証券コード4373）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約938万円（2026年3月期・有価証券報告書／提出会社）。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: 'シンプレクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
    description: "シンプレクスの平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": 'シンプレクスの平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約938万円（2026年3月期・提出会社単体（持株会社本体））です。持株会社単体の値のため、事業会社の技術者の水準とは異なります。'
  },
  {
    "q": 'シンプレクスは中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": 'シンプレクスの転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": 'シンプレクスの平均年齢・勤続年数は？',
    "a": '有価証券報告書では平均年齢約33.6歳・平均勤続約4.4年（2026年3月期）です。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: 'シンプレクス' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            シンプレクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/simplex.jpg" alt="シンプレクスHDの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">シンプレクスHD 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            シンプレクス・ホールディングス（証券コード4373（東証プライム））は、金融（証券・銀行・資産運用）領域のフロントシステムに強みを持つITコンサルティング／開発企業の持株会社です。最先端技術と金融ドメインの知見を組み合わせている点が特徴です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">シンプレクス転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">シンプレクスの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">シンプレクスの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">シンプレクスで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">シンプレクスの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">シンプレクスの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">シンプレクス転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">シンプレクス転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">シンプレクス転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約938万円（2026年3月期・有価証券報告書／持株会社単体146名）です。</li>
            <li>※持株会社単体（本社機能）の値です。開発の中核はシンプレクス株式会社等の事業会社が担っています。</li>
            <li>金融フロント領域のコンサルタント・エンジニアは、事業会社で中途採用を行っています。</li>
            <li>金融知識と技術力（低レイテンシ・トレーディング等）を兼ね備えた人材が高く評価されます。</li>
          </ul>
        </div>

        <h2 id="s2">シンプレクスの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: 'シンプレクス・ホールディングス' },
                { label: "証券コード", value: '4373（東証プライム）' },
                { label: "本社", value: '東京都港区' },
                { label: "事業内容", value: '金融領域に強いITコンサルティング／システム開発（持株会社）' },
                { label: "平均年間給与", value: "約938万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約33.6歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約4.4年（同・提出会社）" },
                { label: "従業員数", value: "146名（同・提出会社単体）／連結は公式情報をご確認ください" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。持株会社単体は本社機能中心の平均で、事業会社の水準とは異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">シンプレクスの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            シンプレクスは
            <a href="https://recruit.simplex.holdings/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト</a>
            内に
            <a href="https://recruit.simplex.holdings/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用ページ</a>
            を設けています。募集ポジションの確認・応募は、公式FAQで案内されている
            <a href="https://hrmos.co/pages/simplex/jobs" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">採用ポジション一覧</a>
            から行えます。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary mb-4">
            <li>募集職種（公式表記）：コンサルタント／セールス／プロジェクトマネジャー／UI/UX（UI/UXデザイナー、プロダクトエンジニア）／ソフトウェアエンジニア（テックリード、フロントエンドエンジニア、バックエンドエンジニア、モバイルアプリエンジニア）／インフラエンジニア（インフラエンジニア、クラウドエンジニア、SRE、セキュリティエンジニア）／コーポレート。</li>
            <li>カジュアル面談は職種別の3カテゴリで実施されています。選考期間は「通常2週間〜1か月程度」と公式FAQに記載されています。</li>
            <li>拠点：「虎ノ門ヒルズと麻布台ヒルズの二つの拠点」と採用サイトに記載されています。</li>
            <li>「中途入社者 対談」（Vol.1・Vol.2）や中途入社者の個別インタビューが複数掲載されています。中途採用比率の数値記載は確認できませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted">※2026年7月31日に公式採用サイトで確認した情報です。募集状況は変動するため、最新情報は公式サイトにてご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">シンプレクスで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: '金融×ITの専門性', desc: '証券・銀行・運用のフロント業務知識やトレーディングシステムの経験が強みになります。',
          },
          {
            title: '技術力の高さ', desc: '要件定義から実装まで担う文化のため、手を動かせる技術力が求められます。',
          },
          {
            title: '成果志向', desc: '裁量と成果を重視する文化との相性が問われます。',
          },
          {
            title: 'キャッチアップ力', desc: '最先端技術を取り入れるため、学習意欲が重視されます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">シンプレクスの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年7月31日確認）。職種により異なる場合があるため、最新情報は公式サイトにてご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "カジュアル面談（実施あり）", desc: "職種別の3カテゴリでカジュアル面談が実施されています（公式採用サイト記載）。" },
            { step: 2, title: "ポジション確認・応募", desc: "採用ポジションは hrmos.co/pages/simplex/jobs の一覧で確認・応募します（公式FAQ記載）。" },
            { step: 3, title: "選考", desc: "選考期間は「通常2週間〜1か月程度」と公式FAQに記載されています。" },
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

        <h2 id="s6">シンプレクスの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約938万円（2026年3月期）は持株会社単体（本社機能中心）の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">シンプレクス転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: 'レバテックキャリア', href: '/review/levtech/', desc: 'ITエンジニアに特化した転職エージェントです。ITコンサル・SIの専門性を評価されやすく、非公開求人も多く扱っています。' },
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

        <h2 id="s8">シンプレクス転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">シンプレクス転職を成功させるために</h2>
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
            <Link href="/company/future/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">フューチャー転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
