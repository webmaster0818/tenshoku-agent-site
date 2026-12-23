import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "さくらインターネットへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "さくらインターネット（証券コード3778）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約741万円（2026年3月期・有価証券報告書）で、2年で120万円超上昇しています。国産クラウド・GPUインフラを支える技術職の中途採用状況についてもまとめています。",
  alternates: { canonical: "/company/sakura-internet/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "さくらインターネットへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "さくらインターネット（3778）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "さくらインターネットの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月15日提出、EDINETで2026年10月20日確認）によると、平均年間給与は7,413千円（約741万円・提出会社の全社員平均）です。2024年3月期614万円（6,143千円）→2025年3月期700万円（7,008千円）→2026年3月期741万円（7,413千円）と、2年間で1,270千円（約127万円）上昇しています（各期の有価証券報告書・2025年3月期以前はEDINETで2026年12月16日確認）。技術職に限らない全社員平均であり、職種・グレードにより実際の年収は異なります。",
  },
  {
    q: "さくらインターネットの年収はなぜ上がっているのですか？",
    a: "2024年3月期の6,143千円から2026年3月期の7,413千円まで、2年間で1,270千円の増加です（各期の有価証券報告書）。平均年間給与には賞与等の変動要素が含まれ、増加の内訳は有価証券報告書の記載範囲では特定できないため、当サイトでは理由を断定しません。従業員数も677名（2024年3月期）→817名（2025年3月期）→934名（2026年3月期）と増えており、有価証券報告書は主な理由を、エンジニア、営業・マーケティング人材の採用を強化したことと説明しています。",
  },
  {
    q: "さくらインターネットは中途採用を行っていますか？",
    a: "はい。採用情報は公式サイトの採用ページ（www.sakura.ad.jp/recruit/）に集約されており、経験者採用のページでエンジニア・セールス・管理系などの職種が募集されています（2026年12月16日確認）。最新の募集ポジションは同ページでご確認ください。",
  },
  {
    q: "さくらインターネットの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均年齢は40.33歳、従業員数は934名（いずれも提出会社）です。平均勤続年数は7.04年です。",
  },
  {
    q: "さくらインターネットの本社はどこですか？",
    a: "公式サイトの会社概要（2026年12月16日確認）によると、本社は大阪市北区大深町6-38 グラングリーン大阪 北館 JAM BASEです。設立は1999年8月17日です。東京支社・石狩データセンター（北海道）など拠点は複数あり、勤務地・働き方はポジションにより異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "さくらインターネットへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/sakura-internet/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "さくらインターネット" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            さくらインターネットへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/sakura-internet.jpg" alt="さくらインターネットの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">さくらインターネット 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            さくらインターネット（証券コード3778）は、自社データセンターと国産クラウド・GPUインフラを運営するインフラ企業です。
            生成AI向けのGPUサービスも提供しており、平均年間給与は2年間で1,270千円（約127万円）上昇しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">さくらインターネット転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">さくらインターネットの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">さくらインターネットの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">さくらインターネットで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">さくらインターネットの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">さくらインターネットの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">さくらインターネット転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">さくらインターネット転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">さくらインターネット転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約741万円（7,413千円、2026年3月期・有価証券報告書、EDINETで2026年10月20日確認）。提出会社の全社員934名の平均です。</li>
            <li>614万円（2024年3月期）→700万円（2025年3月期）→741万円（2026年3月期）と推移しており、2年で120万円超上昇しています。</li>
            <li>従業員数も677名→817名→934名と増えています。有価証券報告書は主な理由を、エンジニア、営業・マーケティング人材の採用を強化したことと説明しています。</li>
            <li>採用情報はwww.sakura.ad.jp/recruit/で確認できます（2026年12月16日確認）。</li>
            <li>本社は大阪（グラングリーン大阪）です。国内の自社グループ運営データセンターを活かしたクラウド・GPUサービスを提供しています。</li>
          </ul>
        </div>

        <h2 id="s2">さくらインターネットの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "さくらインターネット株式会社" },
                { label: "証券コード", value: "3778" },
                { label: "本社", value: "大阪市北区大深町6-38 グラングリーン大阪 北館 JAM BASE" },
                { label: "設立", value: "1999年8月17日" },
                { label: "事業内容", value: "データセンター運営、クラウドサービス（さくらのクラウド等）、GPUクラウド等のインターネットインフラ" },
                { label: "平均年間給与", value: "約741万円（7,413千円、2026年3月期・有価証券報告書・提出会社の全社員平均）" },
                { label: "直近3年の推移", value: "614万円（6,143千円、2024年3月期）→700万円（7,008千円、2025年3月期）→741万円（7,413千円、2026年3月期）" },
                { label: "平均年齢", value: "40.3歳" },
                { label: "従業員数", value: "934名（単体。2024年3月期677名から拡大）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBG6.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月15日提出、EDINETで2026年10月20日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VW98.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2025年6月16日提出・PDF 8ページ・7,008千円・817名・39.63歳・7.10年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TQOZ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2024年6月25日提出・PDF 8ページ・6,143千円・677名・39.49歳・7.70年）の「提出会社の状況」の原本（EDINETで2026年12月16日確認）に基づく提出会社の全社員平均です。平均年間給与は賞与及び基準外賃金を含みます。万円表示は万円未満を切り捨てています。職種・グレードにより実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">さくらインターネットの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>採用情報は公式サイトの採用ページ（www.sakura.ad.jp/recruit/）に集約されています（2026年12月16日確認）。</li>
            <li>経験者採用のページには、クラウド・GPU関連のエンジニア、PdM・PM、セールス、石狩のデータセンター設備管理、管理系職種などの募集が掲載されています。「フルリモート可」と表示された職種もあります（2026年12月16日確認）。</li>
            <li>単体の従業員数は2年間で257名（約38%）増えています（2024年3月期677名→2026年3月期934名・各期の有価証券報告書）。</li>
            <li>最新の募集職種・勤務条件（リモート可否等）は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">さくらインターネットで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "インフラ領域の専門性", desc: "データセンター運用・ネットワーク・仮想化・大規模クラウド基盤・SREの実務経験は、事業のコアと直接適合します。" },
            { title: "GPU・AI基盤への関心", desc: "生成AIの開発向けに「高火力PHY」「さくらONE」などのGPUサービスを提供しています（有価証券報告書）。GPU基盤・HPC・大規模計算資源の運用経験は、これらの事業との接点になります。" },
            { title: "長期運用への責任感", desc: "インフラは止めないことが価値のため、安定運用・障害対応・改善を粘り強く続けられることが適性につながります。" },
            { title: "自律的な働き方", desc: "拠点が分散した組織のため、リモート環境でも自律的にタスクを進め、テキストで的確にコミュニケーションできる力が活きます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">さくらインターネットの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な流れの一例です。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページから応募", desc: "公式採用ページでポジションを確認し、オンラインで応募します。" },
            { step: 2, title: "書類選考", desc: "職務経歴と応募ポジションの要件適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "配属予定チームによる面接が行われます。インフラ運用の実務経験・障害対応の考え方などの深掘りが中心です。" },
            { step: 4, title: "内定・条件提示", desc: "グレード・役割に応じた条件が提示され、確認を経て入社となります。" },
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

        <h2 id="s6">さくらインターネットの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約741万円（2026年3月期）は全社員934名の平均であり、技術職に限らない数値です。</li>
            <li>2年間で1,270千円（約127万円）上昇していますが、平均年間給与には賞与等の変動要素が含まれます（増加の内訳は有価証券報告書の記載範囲では特定できません）。</li>
            <li>専門性の高いインフラ・SRE・GPU基盤ポジションでは、全社平均と異なる水準が提示される場合があります。</li>
            <li>実額は個別求人・面談で確認することをおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">さくらインターネット転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化したエージェントです。インフラ・SRE系ポジションの要件読み解きと選考対策に強みがあります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。クラウド・インフラ系の同業比較がしやすい点が強みです。" },
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大阪・関西圏の勤務地条件でも求人を探しやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。インフラ専門職・マネジメント職の市場価値の把握に向いています。" },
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

        <h2 id="s8">さくらインターネット転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">さくらインターネット転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/fujitsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">富士通転職ガイド</Link>
            <Link href="/company/kddi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">KDDI転職ガイド</Link>
            <Link href="/company/line-yahoo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">LINEヤフー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
