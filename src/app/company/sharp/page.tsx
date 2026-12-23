import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "シャープへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "シャープ（証券コード6753）への転職を有価証券報告書などの一次データで解説します。平均年間給与は7,818千円（約781万円・2026年3月期・有価証券報告書／単体）です。直近の年収推移・中途採用の状況・選考の考え方までまとめました。",
  alternates: { canonical: "/company/sharp/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "シャープへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "シャープ（6753）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "シャープの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月23日提出、EDINETで2026年12月16日確認）によると、平均年間給与は7,818千円（約781万円・万円未満切り捨て・提出会社単体）です。前事業年度からの増減率は3.8%と記載されています。従業員5,553名の全従業員平均であり、職種・等級・役職により実際の年収は異なります。",
  },
  {
    q: "シャープの年収は上がっていますか？",
    a: "各期の有価証券報告書によると、7,369千円（2022年3月期）→7,088千円（2023年3月期）→7,188千円（2024年3月期）→7,532千円（2025年3月期）→7,818千円（2026年3月期）と推移しています（EDINETで2026年12月16日確認）。2023年3月期に下がった後、3期連続で前期を上回っています。上昇の理由は有価証券報告書の従業員の状況に記載がないため、当サイトでは断定しません。平均年間給与には賞与等の変動要素が含まれ、中途入社時の提示額はポジション・等級により個別に決まります。",
  },
  {
    q: "シャープは中途採用を行っていますか？",
    a: "はい。公式採用サイト（corporate.jp.sharp/recruit/）にキャリア採用のページがあり、正規雇用労働者の中途採用比率（国内連結）は2025年度33%と公表されています(2026年12月16日確認)。最新の募集状況は公式採用ページでご確認ください。",
  },
  {
    q: "シャープの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書（EDINETで2026年12月16日確認）によると、平均年齢は44.5歳、平均勤続年数は20.1年、従業員数は5,553名（いずれも提出会社単体）です。",
  },
  {
    q: "シャープの本社はどこですか？",
    a: "公式採用サイトと有価証券報告書（いずれも2026年12月16日確認）によると、本社は大阪市中央区久太郎町2-1-25です。2026年3月に堺市から移転しました。勤務地はポジションにより異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "シャープへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/sharp/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "シャープ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            シャープへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/sharp.jpg" alt="シャープの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">シャープ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            シャープ（証券コード6753）は、鴻海精密工業を親会社とする電機メーカーです。家電などの「スマートライフ」、複合機・スマートフォン・パソコンなどの「スマートワークプレイス」、「ディスプレイデバイス」の3事業を報告セグメントとしています。平均年間給与は2024年3月期から3期連続で前期を上回っています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">シャープ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">シャープの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">シャープで求められる人材</a></li>
            <li><a href="#s4" className="text-teal hover:underline">シャープの選考フロー（公式公開）</a></li>
            <li><a href="#s5" className="text-teal hover:underline">シャープ転職で活用したい転職エージェント</a></li>
            <li><a href="#s6" className="text-teal hover:underline">シャープ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">シャープ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約781万円です（7,818千円、2026年3月期・有価証券報告書、EDINETで2026年12月16日確認）。提出会社単体5,553名の全従業員平均です。</li>
            <li>推移は718万円（2024年3月期）→753万円（2025年3月期）→781万円（2026年3月期）です（各期の有価証券報告書・万円未満切り捨て）。</li>
            <li>2023年3月期の7,088千円から3期連続で前期を上回っています。2022年3月期の7,369千円を、2025年3月期に上回りました。</li>
            <li>公式採用サイト（corporate.jp.sharp/recruit/）にキャリア採用のページがあり、選考プロセスも公開されています(2026年12月16日確認)。</li>
            <li>平均年齢は44.5歳、平均勤続年数は20.1年です。数値は全従業員の平均であり、提示額はポジション・等級により個別に決まります。</li>
          </ul>
        </div>

        <h2 id="s2">シャープの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "シャープ株式会社" },
                { label: "証券コード", value: "6753" },
                { label: "本社", value: "大阪市中央区久太郎町2-1-25" },
                { label: "事業内容", value: "電気通信機器・電気機器及び電子応用機器全般並びに電子部品の製造・販売（親会社は鴻海精密工業）" },
                { label: "平均年間給与", value: "約781万円（7,818千円、2026年3月期・有価証券報告書／提出会社単体）" },
                { label: "直近の推移", value: "718万円（7,188千円、2024年3月期）→753万円（7,532千円、2025年3月期）→781万円（7,818千円、2026年3月期）" },
                { label: "平均年齢", value: "44.5歳（同・提出会社単体）" },
                { label: "平均勤続年数", value: "20.1年（同・提出会社単体）" },
                { label: "従業員数", value: "5,553名（提出会社単体）" },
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
          ※数値は各期の有価証券報告書「提出会社の状況」の原本（EDINETで2026年12月16日確認）に基づく提出会社単体・全従業員の平均です。2026年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHZV.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2026年6月23日提出・PDF 74ページ・7,818千円・5,553名・44.5歳・20.1年）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W5F7.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2025年6月26日提出・PDF 11ページ・7,532千円・5,636名）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TXZ3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2024年6月28日提出・PDF 12ページ・7,188千円・5,029名）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R5CO.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2023年6月28日提出・PDF 13ページ・7,088千円・5,321名）、2022年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OEYJ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2022年6月24日提出・PDF 12ページ・7,369千円・5,674名）です。平均年間給与は賞与及び基準外賃金を含みます。万円表示は万円未満を切り捨てています。職種・等級・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">シャープで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "家電・組込の実務経験", desc: "冷蔵庫・エアコン・洗濯機・テレビなどの家電を扱う「スマートライフ」事業があり、組込ソフト・品質・生産技術の経験は事業内容と接点があります。" },
            { title: "ディスプレイ・デバイス技術", desc: "ディスプレイモジュールや車載カメラなどを扱う事業です。一方で、有価証券報告書ではデバイス事業の縮小方針に沿って、カメラモジュール事業・半導体事業の譲渡完了と亀山第2工場の生産停止の決定が記載されています。応募前に募集部門の事業方針をご確認ください。" },
            { title: "グローバル製造体制への適応", desc: "親会社は鴻海精密工業で、タイ・インドネシア・ベトナム・マレーシア・中国などに子会社があります（有価証券報告書）。海外工場やサプライヤーとの協働経験は接点になります。" },
            { title: "変化への耐性", desc: "事業ポートフォリオの見直しが続いてきた会社のため、変化を前提にキャリアを設計できることが重要です。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s4">シャープの選考フロー（公式公開）</h2>
        <p className="text-sm text-text-muted mb-4">※<a href="https://corporate.jp.sharp/recruit/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式のキャリア採用ページ</a>に掲載されている選考プロセスです（2026年12月16日確認）。変更となる場合があると案内されています。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページから応募", desc: "公式採用ページから応募します。郵送・FAX・メールでの応募は受け付けていないと案内されています。" },
            { step: 2, title: "書類選考", desc: "エントリー内容をもとに書類選考が行われます。" },
            { step: 3, title: "一次面接・Web適性テスト、最終面接", desc: "一次面接とWeb適性テストの後、最終面接が行われます。" },
            { step: 4, title: "内定・条件提示", desc: "最終面接を通過すると内定となります。条件を確認したうえで入社を判断してください。" },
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

        <h2 id="s5">シャープ転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-secondary mb-4">20代・第二新卒でシャープのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手IT・メーカーの求人も幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化したエージェントです。技術ポジションの要件読み解きと職務経歴書の添削に強みがあります。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。管理職・専門職クラスの市場価値の把握と情報収集に向いています。" },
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

        <h2 id="s6">シャープ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">シャープ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/panasonic/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">パナソニックHD転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/company/murata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
