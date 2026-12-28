import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "MIXI（ミクシィ）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "MIXI（証券コード2121）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約847万円（2026年3月期・有価証券報告書／単体）で、3年連続で上昇しています。モンスト・家族アルバム みてね等を支える技術職の中途採用状況までまとめています。",
  alternates: { canonical: "/company/mixi/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "MIXI（ミクシィ）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "MIXI（2121）の平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "MIXIの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月19日提出、EDINETで2026年10月21日確認）によると、平均年間給与は8,470千円（約847万円・提出会社単体）です。2024年3月期746万円→2025年3月期791万円→2026年3月期847万円と3年連続で上昇しています（2023年3月期は738万円。各期の有価証券報告書の原本で確認・EDINETで2026年11月28日確認）。なお、2026年3月期から平均年間給与の算出方法が変更されており、有価証券報告書に記載された同じ算出方法による対前期増減率は2.0%です。提出会社の全社員平均であり、職種・等級により実際の年収は異なります。",
  },
  {
    q: "MIXIは中途採用を行っていますか？",
    a: "はい。採用情報はグループ採用サイト（mixigroup-recruit.mixi.co.jp）に集約されており、新卒・中途の両方の募集が掲載されています（2026年8月19日確認）。エンジニア・企画・デザイナー等の職種別に、事業部門ごとのポジションが公開されています。",
  },
  {
    q: "MIXIの主な事業は何ですか？",
    a: "モンスターストライクをはじめとするゲーム事業、「家族アルバム みてね」等のライフスタイル事業、スポーツ事業（プロチーム運営・公営競技等）を展開しています。プロダクトごとに技術スタックを選ぶ文化があり、モバイル・サーバーサイド・データ基盤まで技術職の活躍領域は広めです。",
  },
  {
    q: "MIXIの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均年齢は38.1歳、従業員数は1,316名（いずれも提出会社単体）です。長期運用タイトルと新規プロダクトの両方を抱える、年齢層に幅のある組織です。",
  },
  {
    q: "MIXIの本社はどこですか？",
    a: "日経会社情報（2026年8月19日確認）によると、本社は東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエアです。設立は2000年10月25日です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "MIXI（ミクシィ）への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/mixi/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "MIXI" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            MIXI（ミクシィ）への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/mixi.jpg" alt="MIXIの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">MIXI 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            MIXI（証券コード2121）は、モンスターストライク・家族アルバム みてね・スポーツ事業などを展開するエンタメ・ライフスタイル企業です。
            平均年収は3年連続で上昇しており、プロダクトごとに技術を選ぶ文化で技術職の活躍領域が広いのが特徴です。
            本記事では、有価証券報告書などの公開一次データをもとに客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">MIXI転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">MIXIの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">MIXIの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">MIXIで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">MIXIの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">MIXIの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">MIXI転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">MIXI転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">MIXI転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約847万円です（8,470千円、2026年3月期・有価証券報告書／単体、EDINETで2026年10月21日確認）。</li>
            <li>746万円→791万円→847万円と3年連続で上昇しています（有価証券報告書ベース・単体）。2026年3月期から平均年間給与の算出方法が変更されており、同じ算出方法による対前期増減率は2.0%と記載されています。</li>
            <li>採用情報はグループ採用サイト（mixigroup-recruit.mixi.co.jp）に集約されています（2026年8月19日確認）。</li>
            <li>ゲーム・ライフスタイル・スポーツと事業の柱が複数あり、モバイル・サーバー・データ基盤など技術職の募集領域が広い点が特徴です。</li>
            <li>平均年齢は38.1歳です。長期運用タイトルの改善経験・スケール経験を持つミドルエンジニアの強みが活きやすい環境です。</li>
          </ul>
        </div>

        <h2 id="s2">MIXIの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社MIXI" },
                { label: "証券コード", value: "2121" },
                { label: "本社", value: "東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエア" },
                { label: "設立", value: "2000年10月25日" },
                { label: "事業内容", value: "ゲーム（モンスターストライク等）・ライフスタイル（家族アルバム みてね等）・スポーツ事業" },
                { label: "平均年間給与", value: "約847万円（8,470千円、2026年3月期・有価証券報告書／提出会社単体）" },
                { label: "直近3年の推移", value: "746万円（2024年3月期）→791万円（2025年3月期）→847万円（2026年3月期）" },
                { label: "平均年齢", value: "38.1歳（同・提出会社）" },
                { label: "従業員数", value: "1,316名（提出会社単体）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE1D.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出、EDINETで2026年10月21日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W37Z.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第26期の有価証券報告書</a>（2025年6月27日提出・PDF 7ページ・7,918千円・1,259名・37.4歳・5.8年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TR2T.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第25期の有価証券報告書</a>（2024年6月27日提出・PDF 7ページ・7,464千円・1,245名・36.7歳・5.2年）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100QX1Y.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第24期の有価証券報告書</a>（2023年6月22日提出・PDF 7ページ・7,387千円）の「従業員の状況（提出会社の状況）」に基づく提出会社単体・全従業員の平均です（推移の各期はEDINETで2026年11月28日に確認）。万円表示は万円未満を切り捨てています。従業員数は就業人員で、臨時雇用者数（パートタイマー、契約社員を含む）は外数（2026年3月期は年間平均50名）と注記されています。有価証券報告書の注記により、平均年間給与は賞与及び基準外賃金を含みます。また、2026年3月期から算出方法を「男女の賃金の差異」と同一の方法（実績ベースの賃金総額÷人員数）に変更しており、対前事業年度増減率2.0%は変更後の算出方法による前期の数値との比較と記載されています。2025年3月期以前の推移は変更前の算出方法による値のため、直近期との差額は同じ基準の比較ではない点にご留意ください。職種・等級・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">MIXIの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>採用情報はグループ採用サイト（mixigroup-recruit.mixi.co.jp）に集約され、新卒・中途の募集が職種別に掲載されています（2026年8月19日確認）。</li>
            <li>エンジニアはサーバーサイド・モバイル（iOS/Android）・データ・SRE・ゲームクライアント等、プロダクト単位のポジションが中心です。</li>
            <li>プロダクトごとに最適な技術を選ぶ文化のため、応募ポジションの技術スタックとご自身の経験との対応を確認したうえで応募することをおすすめします。</li>
            <li>最新の募集状況は公式採用サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">MIXIで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "大規模・長期運用の経験", desc: "モンストのような長期運用タイトルでは、スケール対応・技術的負債との向き合い・安定運用の経験がそのまま強みになります。" },
            { title: "プロダクト志向", desc: "「友人や家族とのコミュニケーション」を軸にしたプロダクトづくりへの共感が、企画・開発の意思決定と噛み合います。" },
            { title: "技術選定の柔軟性", desc: "プロダクトごとに技術を選ぶ文化のため、特定言語に固執せず適切な技術を選び学べる姿勢が評価されやすい環境です。" },
            { title: "成長プロダクトを伸ばす力", desc: "みてね等の成長プロダクトでは、グロース施策・データ活用・品質改善を回した経験が直接活きます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">MIXIの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な流れの一例です。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用サイトから応募", desc: "グループ採用サイトでポジションを確認し、オンラインで応募します。" },
            { step: 2, title: "書類選考", desc: "職務経歴と応募ポジションの要件適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "配属予定チームによる面接が行われます。技術職は開発経験・設計思想の深掘りが中心です。" },
            { step: 4, title: "内定・条件提示", desc: "等級・職種に応じた条件が提示され、確認を経て入社となります。" },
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

        <h2 id="s6">MIXIの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約847万円（2026年3月期）は提出会社単体・全従業員1,316名の平均であり、職種・等級で実際の水準は異なります。</li>
            <li>3年連続の上昇傾向ですが、平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>エンジニア職限定の公式な提示レンジは非公表のため、提示額は個別求人やオファー面談で確認することをおすすめします。</li>
            <li>平均年齢は38.1歳、平均勤続年数は6.2年です。対前事業年度増減率は+2.0%ですが、当事業年度から算出方法が変更されています（有価証券報告書の注記）。</li>
          </ul>
        </div>

        <h2 id="s7">MIXI転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用サイトへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると、比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化した転職エージェントです。Web・ゲーム系ポジションの技術要件の読み解きに強みがあります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。エンタメ・ゲーム業界の同業比較がしやすい点が強みです。" },
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。Web・エンタメ系の求人も幅広く扱っています。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。専門職・マネジメント職の市場価値の把握に向いています。" },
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

        <h2 id="s8">MIXI転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">MIXI転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用サイトと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/dena/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">DeNA転職ガイド</Link>
            <Link href="/company/cyberagent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">サイバーエージェント転職ガイド</Link>
            <Link href="/company/zozo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ZOZO転職ガイド</Link>
            <Link href="/company/game-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ゲーム業界の年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
