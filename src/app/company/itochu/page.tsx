import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "伊藤忠商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "伊藤忠商事（証券コード8001）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約1,991万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/itochu/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "伊藤忠商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "伊藤忠商事（8001）の平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "伊藤忠商事の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月12日提出、EDINETで2026年10月27日確認）によると、平均年間給与は19,911,534円（約1,991万円・提出会社単体）です。1,753万円（2024年3月期）→1,804万円（2025年3月期）→1,991万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年11月29日確認）。提出会社の従業員の平均（休職者・定年後再雇用等の有期雇用従業員を除く）であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "伊藤忠商事は中途採用を行っていますか？",
    a: "はい。採用サイトの「キャリア採用」から、キャリア登録ページで氏名や経歴などを登録する方式です。登録すると、経験を活かせるポジションやイベントがある際に連絡が届くと案内されています。募集中のポジションの一覧は掲載されていません（2026年12月23日確認）。",
  },
  {
    q: "伊藤忠商事はどんな会社ですか？",
    a: "繊維・食料・住生活など非資源分野に強みを持つ大手総合商社です。「マーケットイン」の発想による生活消費関連事業を主力としています。本社は東京都港区(北青山)・大阪市にあります。",
  },
  {
    q: "伊藤忠商事の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は17年9か月、平均年齢は42.0歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "伊藤忠商事への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-23",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/itochu/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "伊藤忠" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            伊藤忠商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/itochu.jpg" alt="伊藤忠商事の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">伊藤忠商事 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            伊藤忠商事（証券コード8001）は、繊維・食料・住生活など非資源分野に強みを持つ大手総合商社です。「マーケットイン」の発想による生活消費関連事業を主力としています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">伊藤忠転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">伊藤忠の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">伊藤忠の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">伊藤忠で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">伊藤忠の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">伊藤忠の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">伊藤忠転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">伊藤忠転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">伊藤忠転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,991万円（19,911,534円、2026年3月期・有価証券報告書、EDINETで2026年10月27日確認）。提出会社単体の平均値で、休職者及び定年後再雇用等の有期雇用従業員は算定対象に含まれていません。</li>
            <li>1,753万円（2024年3月期）→1,804万円（2025年3月期）→1,991万円（2026年3月期）と推移しています（最新期に187万円の大幅上昇）。</li>
            <li>キャリア採用は登録制です。キャリア登録をすると、適したポジションがある際に連絡が届きます（2026年12月23日確認）。</li>
            <li>最新期に187万円の大幅な上昇となりました。賞与及び従業員持株会制度の特別奨励金を含む値です。</li>
          </ul>
        </div>

        <h2 id="s2">伊藤忠の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "伊藤忠商事株式会社" },
                { label: "証券コード", value: "8001" },
                { label: "本社", value: "東京都港区(北青山)・大阪市" },
                { label: "事業内容", value: "繊維・食料・住生活など非資源分野に強みを持つ大手総合商社。「マーケットイン」の発想による生活消費関連事業が主力" },
                { label: "平均年間給与", value: "約1,991万円（19,911,534円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "1,753万円（2024年3月期）→1,804万円（2025年3月期）→1,991万円（2026年3月期）" },
                { label: "平均年齢", value: "42.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "17年9か月（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YA6H.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月12日提出、EDINETで2026年10月27日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYN4.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第101期の有価証券報告書</a>（2025年6月18日提出・PDF 15ページ・18,045,578円・4,114人・42.2歳・18年0か月）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TP14.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第100期の有価証券報告書</a>（2024年6月21日提出・PDF 16ページ・17,536,469円・4,098人・42.3歳・18年2か月）の「提出会社の従業員の状況」の原本（EDINETで2026年11月29日確認）に基づく提出会社単体の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、平均年間給与は賞与及び従業員持株会制度の特別奨励金を含み、従業員数（4,125人）から休職者及び定年後再雇用等の有期雇用従業員を除いて算定されています。海外現地社員・受入出向者を加え、他社への出向者等を除いた就業人員数は3,078名です。平均勤続年数は原本で17年9か月と記載されています。対前事業年度増減率は10.3%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">伊藤忠の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年12月23日時点で、採用サイトの「キャリア採用」のリンク先は、<a href="https://career-user.blm.co.jp/registration/itochu" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア登録ページ</a>（株式会社Bloomの「Bloomキャリア登録」を利用）です。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集中のポジションの一覧は掲載されておらず、キャリア登録をした方に、経験を活かせるポジションやイベントがある際に連絡が届く仕組みです。</li>
            <li>キャリア採用の人数は、2025年度が26人で、採用全体の15%です（公式のESGデータ）。応募条件は<Link href="/knowledge/itochu-dai2-shinsotsu/" className="text-teal underline">伊藤忠商事に第二新卒で入れるか</Link>で整理しています。</li>
            <li>※募集状況は変動するため、最新情報は公式の採用サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で伊藤忠商事などの大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法が有効です。</p>
        </div>

        <h2 id="s4">伊藤忠で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "生活消費・非資源分野の知見", desc: "食料・繊維・住生活など消費者接点の事業が強みで、消費財・リテイル業界の経験を活かしやすい環境です。" },
            { title: "「稼ぐ・削る・防ぐ」の実践力", desc: "徹底した効率経営で知られ、数字への執着とスピード感が求められます。" },
            { title: "朝型勤務など独自文化への適合", desc: "朝型勤務制度に代表される独自の働き方改革を実践する組織です。" },
            { title: "中国・アジアビジネスの経験", desc: "中国・アジア圏との取引基盤が厚く、同地域のビジネス経験が評価されます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">伊藤忠の選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "キャリア登録", desc: "採用サイトの「キャリア採用」からキャリア登録ページに進み、経歴などを登録します。適したポジションがある際に連絡が届きます。" },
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

        <h2 id="s6">伊藤忠の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,991万円（2026年3月期）は提出会社単体の平均（休職者・有期雇用従業員を除く）であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>最新期に187万円の大幅な上昇となりました。賞与及び従業員持株会制度の特別奨励金を含む値です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">伊藤忠転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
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

        <h2 id="s8">伊藤忠転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">伊藤忠転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">募集中のポジションは公式サイトに一覧で掲載されていないため、キャリア登録と転職エージェントの両方で情報を集める方法があります。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/shosha-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">総合商社 年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
            <Link href="/company/mitsubishi-corp/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">三菱商事転職ガイド</Link>
            <Link href="/company/sumitomo-corp/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">住友商事転職ガイド</Link>
            <Link href="/company/marubeni/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">丸紅転職ガイド</Link>
            <Link href="/company/itochu-enex/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">伊藤忠エネクスの平均年収</Link>
            <Link href="/knowledge/itochu-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">伊藤忠商事に第二新卒で入れるか</Link>
          </div>
        </div>
      </article>
    </>
  );
}
