import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/murata/" },
  title: "村田製作所への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "村田製作所（証券コード6981）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約838万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "村田製作所への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "村田製作所（6981）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "村田製作所の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約838万円（2026年3月期・提出会社単体）です。前期（2025年3月期）は約803万円でした。対前事業年度増減率は+4.4%、平均年齢は40.5歳、平均勤続年数は14.4年です。職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "村田製作所は中途採用を行っていますか？",
    "a": "はい。技術系を中心にキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "村田製作所の転職難易度は高いですか？",
    "a": "知名度の高い企業で、専門性を持つ経験者採用が中心です。電子部品や近接領域での実務経験を持つ方が有利とみられます。"
  },
  {
    "q": "村田製作所の平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は約14.4年（2026年3月期・提出会社）です。平均年齢は約40.5歳です。"
  },
  {
    "q": "村田製作所の本社はどこですか？",
    "a": "本社は京都府長岡京市です。事業所・工場勤務の職種もあり、応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "村田製作所への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-07-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/murata/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "村田製作所" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            村田製作所への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/murata.jpg" alt="村田製作所の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">村田製作所 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            村田製作所（証券コード6981）は、積層セラミックコンデンサ（MLCC）を中心とした電子部品を手がける京都の大手メーカーです。2026年3月期の有価証券報告書では、MLCCを含むコンデンサの売上収益が9,364億円で、全体の51.1%を占めています（2026年12月27日確認）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">村田製作所転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">村田製作所の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">村田製作所の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">村田製作所で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">村田製作所の選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">村田製作所の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">村田製作所転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">村田製作所転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">村田製作所転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約838万円（2026年3月期・有価証券報告書・単体）で、電子部品大手として堅調な水準です。</li>
            <li>MLCC（積層セラミックコンデンサ）を含むコンデンサが売上収益の51.1%を占めます（2026年3月期・有価証券報告書）。同期のMLCCは、サーバー向けを中心に幅広い用途で増加したと記載されています。</li>
            <li>平均年齢は40.5歳、平均勤続年数は14.4年です。京都・長岡京を拠点とする技術志向の文化が特徴です。</li>
            <li>材料・プロセス・回路・生産技術など、電子部品の専門職の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">村田製作所の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "村田製作所" },
                { label: "証券コード", value: "6981（東証プライム）" },
                { label: "本社", value: "京都府長岡京市" },
                { label: "事業内容", value: "積層セラミックコンデンサ（MLCC）等の電子部品の開発・製造・販売" },
                { label: "平均年間給与", value: "約838万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約40.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約14.4年（同・提出会社）" },
                { label: "従業員数", value: "11,174名（提出会社単体）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHPY.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月24日提出）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W2ZR.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（8,031千円、いずれもEDINETで2026年12月17日確認）に基づく提出会社単体の平均です。2026年3月期の平均年間給与は8,382千円（従業員11,174人・対前事業年度増減率4.4%）です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">村田製作所の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">村田製作所は<a href="https://recruit.murata.com/ja-jp/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">専用のキャリア採用サイト</a>を常設しており、<a href="https://joblist.recruit.murata.com/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">求人一覧</a>からの募集職種エントリーと「キャリア登録」の2本立てで採用を行っています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種（求人一覧の公式表記例）：無線通信機能搭載製品開発 / 電源IC、パワーマネジメントIC開発 / 電源IC、電源モジュール開発 / IT基盤エンジニア/ネットワークシステム / DX推進 / 品質保証システムエンジニア / 営業/営業系エンジニア(FAE) / 経営管理（2026年7月31日確認時点）。区分として総合職・一般職（関東地区／京都・大阪地区）があります。</li>
            <li>応募方法（公式FAQ記載）：(1)公式応募サイトへ直接登録、(2)人材紹介会社（転職エージェント）経由の2つのルートがあります。面接は原則オンラインで実施されます。</li>
            <li>「キャリア登録」制度：すぐに応募しなくても登録しておくと、ポジション発生時に個別連絡を受けられる仕組みです。</li>
            <li>キャリア入社者向けコンテンツ：中堅社員座談会（キャリア採用）・管理職座談会（キャリア採用）・社員インタビュー・グローバルビジネス座談会・新規事業技術開発座談会などが公式サイトに掲載されています。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">※2026年7月31日に公式採用サイトで確認した情報です。募集状況は変動するため、最新情報は公式サイトにてご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で村田製作所などの大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法が有効です。</p>
        </div>

        <h2 id="s4">村田製作所で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "材料・部品の専門性", desc: "セラミックス材料や電子部品プロセスなど、応募領域の専門知識が中核職種で重視されます。" },
            { title: "微細化・高信頼への探究", desc: "小型化・高性能化が進む部品づくりに向き合う探究心・改善意欲が評価されます。" },
            { title: "品質への責任感", desc: "スマホ・車載を支える部品を扱うため、品質と信頼性への責任感が問われます。" },
            { title: "チームで作り込む力", desc: "材料・設計・生産が連携する開発のため、部門を跨ぐ協働力が求められます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">村田製作所の選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年7月31日確認）。公式FAQでは書類提出から内定通知までの期間は「おおよそ1〜2ヶ月」とされています。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "公式応募サイトへの直接登録、または人材紹介会社経由で応募し、書類選考が行われます。" },
            { step: 2, title: "適性検査", desc: "書類選考通過後、適性検査が実施されます。" },
            { step: 3, title: "一次面接", desc: "公式FAQには、面接は原則オンラインで実施すると記載されています。" },
            { step: 4, title: "二次面接（最終）", desc: "二次面接が最終面接となります。" },
            { step: 5, title: "内定通知・条件提示", desc: "選考通過後、内定通知・条件提示が行われます。" },
            { step: 6, title: "入社", desc: "条件面の確認を経て入社となります。" },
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

        <h2 id="s6">村田製作所の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約838万円（2026年3月期）は単体全社員の平均です。職種・年代・役職により水準は異なります。</li>
            <li>電子部品市況で業績が変動し、賞与など処遇に反映されやすい傾向があります。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">村田製作所転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">村田製作所転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">村田製作所転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体年収ランキング</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニー転職ガイド</Link>
            <Link href="/knowledge/murata-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所の第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
