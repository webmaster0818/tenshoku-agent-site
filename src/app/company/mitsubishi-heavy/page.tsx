import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "三菱重工業への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "三菱重工業（証券コード7011）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,072万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/mitsubishi-heavy/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三菱重工業への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "三菱重工業（7011）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "三菱重工業の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月24日提出、EDINETで2026年10月29日確認）によると、平均年間給与は10,724,514円（約1,072万円・提出会社単体）です。965万円（2024年3月期）→1,017万円（2025年3月期）→1,072万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月14日確認）。提出会社の執行役員・臨時従業員・社外からの出向者を除いた従業員の平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "三菱重工業は中途採用を行っていますか？",
    a: "はい。公式キャリア採用ページ（www.mhi.com/jp/recruit/career）でキャリア採用の情報を確認できます（2026年9月3日確認）。",
  },
  {
    q: "三菱重工業はどんな会社ですか？",
    a: "エナジー(ガスタービン・原子力)・防衛宇宙・プラント・物流冷熱まで手がける総合重工メーカーです。本社は東京都千代田区(丸の内)にあります。",
  },
  {
    q: "三菱重工業の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は18.5年、平均年齢は42.3歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "三菱重工業への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/mitsubishi-heavy/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "三菱重工" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            三菱重工業への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/mitsubishi-heavy.jpg" alt="三菱重工業の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">三菱重工業 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            三菱重工業（証券コード7011）は、エナジー(ガスタービン・原子力)・防衛宇宙・プラント・物流冷熱まで手がける総合重工メーカーです。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">三菱重工転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">三菱重工の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">三菱重工の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">三菱重工で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">三菱重工の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">三菱重工の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">三菱重工転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">三菱重工転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">三菱重工転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,072万円（10,724,514円、2026年3月期・有価証券報告書、EDINETで2026年10月29日確認）。提出会社単体の執行役員・臨時従業員・社外からの出向者を除いた従業員の平均値です（有価証券報告書の注記による）。</li>
            <li>965万円（2024年3月期）→1,017万円（2025年3月期）→1,072万円（2026年3月期）と推移しています（2023年3月期の9,186,262円から3期連続で上昇し、2025年3月期以降は1,000万円を超えています）。</li>
            <li>キャリア採用の情報は公式キャリア採用ページで確認できます（2026年9月3日確認）。</li>
            <li>平均1,072万円は、重工3社（三菱重工・川崎重工約910万円・IHI約1,000万円。いずれも2026年3月期の有価証券報告書の提出会社の値）の中で最も高い水準です。</li>
          </ul>
        </div>

        <h2 id="s2">三菱重工の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "三菱重工業株式会社" },
                { label: "証券コード", value: "7011" },
                { label: "本社", value: "東京都千代田区(丸の内)" },
                { label: "事業内容", value: "エナジー(ガスタービン・原子力)・防衛宇宙・プラント・物流冷熱まで手がける総合重工メーカー" },
                { label: "平均年間給与", value: "約1,072万円（10,724,514円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "965万円（2024年3月期）→1,017万円（2025年3月期）→1,072万円（2026年3月期）" },
                { label: "平均年齢", value: "42.3歳（同・提出会社）" },
                { label: "平均勤続年数", value: "18.5年（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHZG.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月24日提出、EDINETで2026年10月29日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W6XE.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2024年度の有価証券報告書</a>（2025年6月27日提出・PDF 11ページ・10,176,595円・22,347人・42.5歳・18.9年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TU2K.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2023年度の有価証券報告書</a>（2024年6月27日提出・PDF 11ページ・9,655,449円・22,538人・42.4歳・19.0年。従業員数はこの期から就業人員数に基づく記載）の「提出会社の状況」の原本（EDINETで2026年12月14日確認）に基づく提出会社単体の平均です。2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R7E9.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2022年度の有価証券報告書</a>（2023年6月29日提出・PDF 11ページ）で9,186,262円で、2024年3月期から3期連続で前期を上回っています。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数（23,373人）は就業人員数で、執行役員及び臨時従業員を含みません。平均年齢・平均勤続年数・平均年間給与は、就業人員から執行役員、臨時従業員及び社外からの出向者を除いて算出されています。平均年間給与は2025年4月から2026年3月までの税込金額で、基準外賃金及び賞与を含み、その他の臨時給与を含みません。対前事業年度増減率は5.4%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">三菱重工の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月3日時点で、<a href="https://www.mhi.com/jp/recruit/career" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用ページ</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトにキャリア採用ページがあり、募集ポジション一覧を確認できます(2026年4月にリニューアル)。</li>
            <li>データセンター&エネルギーマネジメント事業など注力領域の特設採用ページも公開されています。</li>
            <li>※募集状況は変動するため、最新の情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で三菱重工業のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">三菱重工で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "エネルギー・プラント系の専門性", desc: "ガスタービン・原子力・水素などエネルギー転換の中核を担っており、プラント・重電系の経験が直結します。" },
            { title: "防衛・宇宙の拡大領域", desc: "防衛予算の拡大を背景に防衛・宇宙セグメントの採用需要が高い局面です。" },
            { title: "大規模プロジェクトの遂行力", desc: "数年がかりの大型案件が中心で、プロジェクトマネジメント経験が広く評価されます。" },
            { title: "機械系エンジニアリングの実務", desc: "設計・生産技術・品質保証など、機械系の実務経験を活かせる職種が幅広い総合重工メーカーです。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">三菱重工の選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">三菱重工の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,072万円（2026年3月期）は提出会社単体・執行役員・臨時従業員・社外からの出向者を除いた従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>平均1,072万円は、重工3社（三菱重工・川崎重工約910万円・IHI約1,000万円。いずれも2026年3月期の有価証券報告書の提出会社の値）の中で最も高い水準です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">三菱重工転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">三菱重工転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">三菱重工転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/kawasaki-heavy/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">川崎重工業転職ガイド</Link>
            <Link href="/company/ihi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">IHI転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
