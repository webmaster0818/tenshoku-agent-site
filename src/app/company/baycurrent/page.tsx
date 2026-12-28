import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { FelmatTextLink } from "@/components/FelmatCta";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/baycurrent/" },
  title: 'ベイカレントへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
  description:
    'ベイカレント（証券コード6532）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,331万円（2026年2月期・有価証券報告書／提出会社）です。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: 'ベイカレントへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
    description: "ベイカレントの平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": 'ベイカレントの平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約1,331万円（2026年2月期・提出会社）です。平均年齢は31.3歳、平均勤続年数は3.8年です。等級・役職により実際の年収レンジは異なります。'
  },
  {
    "q": 'ベイカレントは中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": 'ベイカレントの転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": 'ベイカレントの平均年齢・平均勤続年数はどのくらいですか？',
    "a": '有価証券報告書では平均年齢約31.3歳・平均勤続約3.8年（2026年2月期）です。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: 'ベイカレント' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ベイカレントへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/baycurrent.jpg" alt="ベイカレントの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ベイカレント 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ベイカレント（証券コード6532・東証プライム）は、特定の業界・領域に縛られず、戦略からITまで一気通貫で支援する総合コンサルティングファームです。急成長を続け、若手でも高年収に到達しやすいのが特徴です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ベイカレント転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ベイカレントの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ベイカレントの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ベイカレントで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ベイカレントの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ベイカレントの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ベイカレント転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ベイカレント転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ベイカレント転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,331万円（2026年2月期・有価証券報告書／単体866名）です。平均年齢31.3歳でこの水準は、業界でも上位です。</li>
            <li>※持株会社化により単体の母集団が変動しており（過去に社員を事業会社へ移管）、単体平均は少数精鋭の値である点にご留意ください。</li>
            <li>戦略・DX・業務改革など幅広いテーマのコンサルタントを通年で中途採用しています。</li>
            <li>地頭・論理的思考・成長意欲が重視され、コンサル未経験からの転職事例もあります。</li>
          </ul>
        </div>

        <h2 id="s2">ベイカレントの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: 'ベイカレント' },
                { label: "証券コード", value: '6532（東証プライム）' },
                { label: "本社", value: '東京都港区' },
                { label: "事業内容", value: '業界・領域を横断する総合コンサルティングファーム' },
                { label: "平均年間給与", value: "約1,331万円（2026年2月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約31.3歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約3.8年（同・提出会社）" },
                { label: "従業員数", value: "866名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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

        <h2 id="s3">ベイカレントの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            ベイカレントは
            <a href="https://www.baycurrent.co.jp/careers/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用ページ</a>
            に「キャリア採用募集要項」「キャリア採用イベント」を掲載しています。応募は
            <a href="https://www.baycurrent.co.jp/careers/mid-career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用募集要項</a>
            の各職種「詳細・エントリー」から行う構成です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary mb-4">
            <li>募集職種（公式表記）：コンサルタント職／エキスパート職／システムコンサルタント職／スペシャリスト職／アカウントセールス職／リクルーター職です。</li>
            <li>勤務地は関東、関西、東海です（キャリア採用募集要項ページ記載）。関西・東海拠点説明会の開催案内もあります。</li>
            <li>キャリア採用イベントを毎月開催しており、「イベントへご参加いただいた方には、特別選考のご案内も可能」と公式に記載されています。</li>
            <li>「キャリアストーリー」ページに、大手広告代理店・外資系IT企業出身者など中途入社の事例が複数掲載されています。選考ステップの詳細や中途採用比率の数値は、募集要項ページ上では確認できませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted">※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代でコンサル・大手企業への転職を検討する場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、職務経歴書の添削から始める方法もあります。</p>
        </div>

        <h2 id="s4">ベイカレントで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: '論理的思考・地頭', desc: 'ケース面接で構造化・仮説思考が評価されます。コンサル未経験でもポテンシャルが見られます。',
          },
          {
            title: '成長意欲とタフさ', desc: '高稼働・高成長環境のため、学び続ける姿勢とストレス耐性が問われます。',
          },
          {
            title: 'プロジェクト遂行力', desc: '短期間で成果を出すデリバリー力が求められます。',
          },
          {
            title: '多様な業界への適応力', desc: '案件が業界横断のため、新しい領域を素早くキャッチアップする力が評価されます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <A8Cta slug="myvision" heading="コンサル業界特化の転職支援(無料)" />

        <h2 id="s5">ベイカレントの選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">ベイカレントの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,331万円（2026年2月期）は単体全社員の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">ベイカレント転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: 'ビズリーチ', href: '/review/bizreach/', desc: 'スカウト型のサービスです。総合コンサルのハイクラス求人を豊富に扱っています。' },
            { name: 'リクルートエージェント', href: '/review/recruit-agent/', desc: '公開求人と非公開求人の両方を扱う総合型の転職エージェントです。コンサル各社の求人を幅広く扱っています。' },
            { name: 'JACリクルートメント', href: '/review/jac/', desc: 'ミドル・ハイクラスや専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。' },
            { name: 'レバテックキャリア', href: '/review/levtech/', desc: 'IT・DXコンサル系の技術職に強みがあります。' },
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

        <h2 id="s8">ベイカレント転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ベイカレント転職を成功させるために</h2>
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
            <Link href="/company/simplex/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">シンプレクスHD転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
