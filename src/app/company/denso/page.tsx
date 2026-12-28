import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/denso/" },
  title: "デンソーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "デンソー（証券コード6902）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約915万円（2026年3月期・有価証券報告書／提出会社）です。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デンソーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "デンソー（6902）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "デンソーの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約915万円（2026年3月期・提出会社単体）です。前期（2025年3月期）は約863万円でした。対前事業年度増減率は+6.1%、平均年齢は44.8歳、平均勤続年数は22.9年です。職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "デンソーは中途採用を行っていますか？",
    "a": "はい。技術系を中心にキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "デンソーの転職難易度は高いですか？",
    "a": "知名度の高い企業で、専門性を持つ経験者採用が中心です。自動車部品や近接領域での実務経験を持つ方が有利とみられます。"
  },
  {
    "q": "デンソーの平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は約22.9年（2026年3月期・提出会社）です。平均年齢は約44.8歳です。"
  },
  {
    "q": "デンソーの本社はどこですか？",
    "a": "本社は愛知県刈谷市です。事業所・工場勤務の職種もあり、応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "デンソーへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-07-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/denso/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "デンソー" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            デンソーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/denso.jpg" alt="デンソーの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">デンソー 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            デンソー（証券コード6902）は、熱マネジメント・パワトレイン・エレクトロニクスなど幅広い自動車部品を手がけるメーカーです。トヨタグループの中核企業として、電動化・先進安全領域にも注力しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">デンソー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">デンソーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">デンソーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">デンソーで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">デンソーの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">デンソーの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">デンソー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">デンソー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">デンソー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約915万円（2026年3月期・有価証券報告書・単体）です。対前事業年度増減率は+6.1%です。</li>
            <li>トヨタグループの自動車部品メーカーで、電動化・先進安全（ADAS）領域にも注力しています。</li>
            <li>平均年齢44.8歳・平均勤続22.9年と勤続期間が非常に長い安定雇用型です。単体4.4万名規模の大企業です。</li>
            <li>電子・ソフト・機械・生産技術など、幅広い技術職で大規模な採用を行っています。</li>
          </ul>
        </div>

        <h2 id="s2">デンソーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "デンソー" },
                { label: "証券コード", value: "6902（東証プライム）" },
                { label: "本社", value: "愛知県刈谷市" },
                { label: "事業内容", value: "自動車部品（熱・パワトレイン・エレクトロニクス等）の開発・製造・販売" },
                { label: "平均年間給与", value: "約915万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約44.8歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約22.9年（同・提出会社）" },
                { label: "従業員数", value: "43,889名（提出会社単体）" },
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

        <h2 id="s3">デンソーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">デンソーは専用の<a href="https://careers.denso.com/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用サイト</a>を運営しています。応募は、募集中の職種を検索してエントリーする「ジョブサーチ」と、簡易登録で適切なポジションの紹介を受ける「キャリア登録」の2ルートで、選考は原則WEB（WEBカメラ使用）での面談・面接です。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>キャリア採用サイトに記載の職種例（公式表記）：商品企画/マーケティング、ソフト・ハード開発、UXリサーチです。ソフトウェア職向けの専用採用サイトも別途あります。</li>
            <li>勤務地は国内・海外各拠点で、転勤や駐在の可能性があると記載されています。</li>
            <li>試用期間は3ヶ月です（勤務・賃金制度は変更なし）。</li>
            <li>※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でデンソーのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">デンソーで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "車載領域の技術力", desc: "車載ソフト・電子・機械など、応募領域に沿った技術力が中核職種で重視されます。" },
            { title: "電動化への対応力", desc: "電動化・先進安全など変化する領域に向き合う学習意欲・対応力が評価されます。" },
            { title: "品質・安全への責任感", desc: "人命に関わる自動車部品を扱うため、品質と安全への責任感が全職種で問われます。" },
            { title: "大組織での協働力", desc: "大規模組織で多くの部門と連携して進める協働力・調整力が求められます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">デンソーの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書（開発職はポートフォリオ等）を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 2, title: "一次面接", desc: "現場のマネージャー等による面接が行われます。実務経験・専門スキル・応募動機が主な確認事項です。" },
            { step: 3, title: "二次面接・最終面接", desc: "部門責任者・役員クラスによる面接が行われます。カルチャーフィットや中長期のキャリアビジョンが確認されます。" },
            { step: 4, title: "内定・条件提示", desc: "選考を通過すると内定となります。入社時期や条件面の確認を経て入社となります。" },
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

        <h2 id="s6">デンソーの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約915万円（2026年3月期）は単体全社員の平均です。職種・年代・役職により水準は異なります。</li>
            <li>平均勤続22.9年・平均年齢44.8歳の長期雇用型のため、平均値は上振れしやすい傾向があります。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">デンソー転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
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

        <h2 id="s8">デンソー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">デンソー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニー転職ガイド</Link>
            <Link href="/knowledge/denso-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">デンソーの第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
