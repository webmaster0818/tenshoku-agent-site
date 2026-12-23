import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "GMOインターネットグループへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "GMOインターネットグループ（証券コード9449）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約841万円（2025年12月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/gmo/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "GMOインターネットグループへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "GMOインターネットグループ（9449）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "GMOインターネットグループの平均年収はいくらですか？",
    a: "2025年12月期の有価証券報告書（2026年3月23日提出、EDINETで2026年10月24日確認）によると、平均年間給与は8,412千円（約841万円・提出会社単体）です。677万円（2023年12月期）→693万円（2024年12月期）→841万円（2025年12月期）と推移しています（各期の有価証券報告書の原本で確認・EDINETで2026年11月28日確認）。2025年1月1日にインターネットインフラ事業等をGMOインターネット株式会社に承継したため、2025年12月期の提出会社の従業員数は197名（前期723名）となっており、前期以前とは対象となる従業員の構成が異なります。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "GMOインターネットグループは中途採用を行っていますか？",
    a: "グループ採用サイトは新卒採用が中心の構成で、キャリア採用はグループ各社の採用情報ページで職種別に募集される形です（2026年8月29日確認）。希望する事業領域の会社の採用ページをご確認ください。",
  },
  {
    q: "GMOインターネットグループはどんな会社ですか？",
    a: "インターネットインフラ（ドメイン・サーバー・決済等）を中核とするインターネットグループの持株的な中核会社です。本社は東京都渋谷区にあります。",
  },
  {
    q: "GMOインターネットグループの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2025年12月期の有価証券報告書によると、平均勤続年数は6.4年、平均年齢は39.0歳（2025年12月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "GMOインターネットグループへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-08-29",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/gmo/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "GMO" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            GMOインターネットグループへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/gmo.jpg" alt="GMOインターネットグループの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">GMOインターネットグループ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            GMOインターネットグループ（証券コード9449）は、インターネットインフラ（ドメイン・サーバー・決済等）を中核とするインターネットグループの持株的な中核会社です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">GMO転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">GMOの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">GMOの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">GMOで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">GMOの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">GMOの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">GMO転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">GMO転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">GMO転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約841万円（8,412千円、2025年12月期・有価証券報告書、EDINETで2026年10月24日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>677万円（2023年12月期）→693万円（2024年12月期）→841万円（2025年12月期）と推移しています（直近1年で148万円の大幅上昇）。</li>
            <li>キャリア採用はグループ各社の採用ページで職種別に募集されています（グループ採用サイトは新卒中心・2026年8月29日確認）。</li>
            <li>12月決算のため最新値は2025年12月期です。提出会社単体の平均であり、グループ各社とは別の数値です。1年で148万円の大幅上昇ですが、上昇の内訳は有価証券報告書の記載範囲では特定できないため当サイトでは断定しません。</li>
          </ul>
        </div>

        <h2 id="s2">GMOの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "GMOインターネットグループ株式会社" },
                { label: "証券コード", value: "9449" },
                { label: "本社", value: "東京都渋谷区" },
                { label: "事業内容", value: "インターネットインフラ（ドメイン・サーバー・決済等）を中核とするインターネットグループの持株的な中核会社" },
                { label: "平均年間給与", value: "約841万円（8,412千円、2025年12月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "677万円（2023年12月期）→693万円（2024年12月期）→841万円（2025年12月期）" },
                { label: "平均年齢", value: "39.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "6.4年（同・提出会社）" },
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
          ※2025年12月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XSG3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月23日提出、EDINETで2026年10月24日確認）、2024年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VG8D.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第34期の有価証券報告書</a>（2025年3月24日提出・PDF 11ページ・6,935千円・723名・37.9歳・8.2年）、2023年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100T3H4.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第33期の有価証券報告書</a>（2024年3月22日提出・PDF 11ページ・6,771千円・737名・36.1歳・6.4年）の「従業員の状況（提出会社の状況）」に基づく提出会社単体・全従業員の平均です（推移の各期はEDINETで2026年11月28日に確認）。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数は197名（臨時従業員15名は外数）の就業人員で、平均年間給与は賞与及び基準外賃金を含みます。従業員数が前事業年度末から大幅に減少した主な理由は、2025年1月1日にインターネットインフラ事業及びインターネット広告・メディア事業をGMOインターネット株式会社に承継したことと記載されています。このため、2025年12月期の平均年間給与は2024年12月期以前と対象となる従業員の構成が大きく異なります。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">GMOの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年8月29日時点で、<a href="https://recruit.group.gmo/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">グループ採用サイト</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>グループ採用サイトは新卒採用が中心の構成です（2026年8月29日確認）。</li>
            <li>キャリア採用はグループ各社（GMOインターネットグループ株式会社を含む）の採用情報ページで職種別に募集される形のため、希望領域の会社の採用ページをご確認いただくことをおすすめします。</li>
            <li>※募集体制は変動するため、最新の情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">GMOで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "インターネットインフラ領域の実務", desc: "ドメイン・ホスティング・決済などのインフラサービスの開発・運用経験が中核領域に直結します。" },
            { title: "技術者比率の高い環境への適合", desc: "エンジニアが多数を占める技術志向の組織で、開発の実務力が重視されます。" },
            { title: "スピード感のある事業展開", desc: "AI活用など新領域への展開が速く、変化に前向きな姿勢が求められます。" },
            { title: "グループ横断のキャリア", desc: "グループ各社への広がりがあり、応募先の会社・職種を明確にして臨むことが重要です。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">GMOの選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">GMOの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約841万円（2025年12月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>12月決算のため最新値は2025年12月期です。提出会社単体の平均であり、グループ各社とは別の数値です。1年で148万円の大幅上昇ですが、上昇の内訳は有価証券報告書の記載範囲では特定できないため当サイトでは断定しません。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">GMO転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">GMO転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">GMO転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
            <Link href="/company/cybozu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">サイボウズ転職ガイド</Link>
            <Link href="/company/rakuten/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">楽天グループ転職ガイド</Link>
            <Link href="/company/line-yahoo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">LINEヤフー転職ガイド</Link>
          </div>
        </div>
      </article>
    </>
  );
}
