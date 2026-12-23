import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ルネサスエレクトロニクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ルネサスエレクトロニクス（証券コード6723）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約749万円（2025年12月期・有価証券報告書／提出会社）。12月決算である点、直近3年の年収推移、グローバル採用サイト経由の中途採用の仕組みまでまとめました。",
  alternates: { canonical: "/company/renesas/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ルネサスエレクトロニクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ルネサスエレクトロニクス（6723）の平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "ルネサスエレクトロニクスの平均年収はいくらですか？",
    a: "2025年12月期の有価証券報告書（2026年3月19日提出、EDINETで2026年10月21日確認）によると、平均年間給与は7,495,552円（約749万円・提出会社単体）です。同社は12月末決算のため、これが本記事執筆時点の最新確定値です。従業員6,025名（提出会社）の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "ルネサスの平均年収は下がっているのですか？",
    a: "有価証券報告書ベースの推移では、2023年12月期889万円→2024年12月期809万円→2025年12月期749万円と直近3年は減少傾向です（いずれも各期の有価証券報告書の原本で確認・2024年12月期と2023年12月期はEDINETで2026年12月15日確認）。2023年12月期の8,892,470円から2025年12月期の7,495,552円まで、2期続けて前期を下回っています。平均年間給与には賞与等の変動要素が含まれ、事業環境により年度間の差が出やすい点にご留意ください。個別の中途入社時の提示額は、ポジション・経験により別途決まります。",
  },
  {
    q: "ルネサスエレクトロニクスは中途採用を行っていますか？",
    a: "はい。採用はグローバル共通の採用サイト（jobs.renesas.com・日本語版はcareer.renesas.com）に一本化されており、キーワード・勤務地で求人を検索して応募する仕組みです（2026年8月16日確認）。職種区分にはEngineering、Sales & Marketing、Corporate Rolesなどがあります。最新の募集状況は同サイトでご確認ください。",
  },
  {
    q: "ルネサスの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2025年12月期の有価証券報告書によると、平均勤続年数は23.4年、平均年齢は48.5歳（提出会社）です。平均勤続年数には日立製作所・三菱電機・日本電気およびこれらの関係会社からの勤続年数が通算されている（有価証券報告書の注記）ため、数値を読む際の前提としてご留意ください。",
  },
  {
    q: "ルネサスエレクトロニクスの本社はどこですか？",
    a: "公式サイトの会社概要によると、本社は東京都江東区豊洲三丁目2番24号（豊洲フォレシア）です。設立は2002年11月1日（営業開始日は2010年4月1日）です。応募ポジションにより勤務地は異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ルネサスエレクトロニクスへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-15",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/renesas/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ルネサスエレクトロニクス" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ルネサスエレクトロニクスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/renesas.jpg" alt="ルネサスエレクトロニクスの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ルネサスエレクトロニクス 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ルネサスエレクトロニクス（証券コード6723）は、マイコン（MCU）を中心に各種半導体の研究・開発・設計・製造・販売を手がける半導体大手です。
            採用はグローバル共通の採用サイトに一本化されており、職種・勤務地から検索して応募する方式です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ルネサスエレクトロニクス転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ルネサスエレクトロニクスの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ルネサスエレクトロニクスの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ルネサスエレクトロニクスで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ルネサスエレクトロニクスの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ルネサスエレクトロニクスの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ルネサス転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ルネサスエレクトロニクス転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ルネサスエレクトロニクス転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約749万円（7,495,552円、2025年12月期・有価証券報告書、EDINETで2026年10月21日確認）。提出会社単体6,025名の全従業員平均です。</li>
            <li>同社は12月末決算のため、2025年12月期が本記事執筆時点の最新確定値です。</li>
            <li>直近3年は889万円→809万円→749万円と減少傾向にあります（有価証券報告書ベース）。年度間の変動が大きい点にご留意ください。</li>
            <li>中途採用はグローバル採用サイト（jobs.renesas.com／日本語版career.renesas.com）経由で行われています。Engineering・Sales & Marketing・Corporateの職種区分で通年検索できます（2026年8月16日確認）。</li>
            <li>平均年齢は48.5歳、平均勤続年数は23.4年と、勤続の長い年齢構成での平均値です。</li>
          </ul>
        </div>

        <h2 id="s2">ルネサスエレクトロニクスの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ルネサス エレクトロニクス株式会社" },
                { label: "証券コード", value: "6723" },
                { label: "本社", value: "東京都江東区豊洲三丁目2番24号（豊洲フォレシア）" },
                { label: "設立", value: "2002年11月1日（営業開始日2010年4月1日）" },
                { label: "事業内容", value: "各種半導体に関する研究、開発、設計、製造、販売およびサービス" },
                { label: "平均年間給与", value: "約749万円（7,495,552円、2025年12月期・有価証券報告書／提出会社）" },
                { label: "決算期", value: "12月末決算（2025年12月期が執筆時点の最新確定値）" },
                { label: "直近3年の推移", value: "889万円（2023年12月期）→809万円（2024年12月期）→749万円（2025年12月期）" },
                { label: "平均年齢", value: "48.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "23.4年（同・提出会社）" },
                { label: "従業員数", value: "6,025名（提出会社単体）" },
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
          ※2025年12月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XR06.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月19日提出、EDINETで2026年10月21日確認）、2024年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VFR6.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2024年12月期の有価証券報告書</a>（2025年3月26日提出・PDF 11ページ・8,099,472円・6,482名・48.5歳・23.4年）、2023年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100T3W0.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2023年12月期の有価証券報告書</a>（2024年3月28日提出・PDF 11ページ・8,892,470円・6,296名・48.2歳・23.2年）の「提出会社の状況」の原本（EDINETで2026年12月15日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数は就業人員（当社から社外への出向者を除き、社外から当社への出向者を含む）で、平均勤続年数は日立製作所・三菱電機・日本電気およびこれらの関係会社からの勤続年数を通算しています。平均年間給与は賞与および基準外賃金を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ルネサスエレクトロニクスの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年8月16日時点で、採用は<a href="https://jobs.renesas.com/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">グローバル共通の採用サイト</a>（日本語版はcareer.renesas.com）に一本化されています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>キーワード・勤務地（Location/City）で求人を検索して応募する方式です。日本国内の拠点求人も同サイトで扱われています。</li>
            <li>職種区分はEngineering（設計・開発等）、Sales & Marketing、Corporate Roles、Interns & Graduatesの4カテゴリです。</li>
            <li>グローバル一体の採用システムのため、募集要項・応募画面が英語表記のポジションも多くあります。職務経歴書に加えて英文レジュメを用意しておくことをおすすめします。</li>
            <li>※2026年8月16日に採用サイトで確認した情報です。募集状況は変動するため、最新情報は同サイトにてご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でルネサスエレクトロニクスなどの大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法が有効です。</p>
        </div>

        <h2 id="s4">ルネサスエレクトロニクスで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "半導体分野の専門性", desc: "MCU・SoC・アナログ・パワーなど半導体の設計・開発・プロセス・品質関連の実務経験が、Engineeringカテゴリの求人との適合を示しやすい領域です。" },
            { title: "グローバル環境への適応力", desc: "採用サイト・社内コミュニケーションともグローバル一体運営で、英語での読み書きや海外拠点との協働に抵抗がないことが働きやすさに直結します。" },
            { title: "職種に対応した実務経験", desc: "Engineering・Sales & Marketing・Corporateの職種別採用のため、応募ポジションの要件と自分の経験の対応を職務経歴書で具体的に示すことが重視されます。" },
            { title: "変化の大きい事業環境への耐性", desc: "半導体市況により業績・処遇の年度間変動が大きい業界です。市況サイクルを前提にキャリアを設計できることが長期的な活躍につながります。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ルネサスエレクトロニクスの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用サイトから応募", desc: "jobs.renesas.com（日本語版career.renesas.com）で求人を検索し、オンラインで応募します。英文レジュメの提出を求められる場合があります。" },
            { step: 2, title: "書類選考", desc: "応募ポジションの要件と経験・スキルの適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "現場マネージャー・部門責任者等による面接が行われます。技術職は専門領域の深掘りが中心で、ポジションによっては英語面接が含まれます。" },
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

        <h2 id="s6">ルネサスエレクトロニクスの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約749万円（2025年12月期）は提出会社単体・全従業員6,025名の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>12月末決算のため、この数値は2025年12月31日現在のものです。2026年12月期の有価証券報告書の提出までは2025年12月期が最新確定値です。</li>
            <li>直近3年で889万円→809万円→749万円と推移しており、年度間の変動が大きい点にご留意ください（変動の内訳は有価証券報告書の記載範囲では特定できないため、当サイトでは理由の断定を控えます）。</li>
            <li>平均年齢48.5歳・平均勤続23.4年という長期勤続の構成での平均値である点にもご留意ください。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まるため、エージェント経由でポジション別レンジを確認することをおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">ルネサス転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用サイトへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。半導体・電機メーカーの求人も幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。外資系・グローバル企業の選考に慣れており、英文レジュメの相談もしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。半導体エンジニアの市場価値の把握や、管理職・専門職の情報収集に適しています。" },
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

        <h2 id="s8">ルネサスエレクトロニクス転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ルネサス転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">まずは情報収集をおすすめします。グローバル採用サイトの求人検索と転職エージェントの両方で、ポジションごとの実情をご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体業界の年収ランキング</Link>
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/disco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ディスコ転職ガイド</Link>
            <Link href="/company/tokyo-electron/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京エレクトロン転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
