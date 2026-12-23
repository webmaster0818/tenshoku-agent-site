import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ソフトバンクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ソフトバンク（証券コード9434）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約871万円（2026年3月期・有価証券報告書／単体）。直近の年収推移・中途採用の状況・選考の考え方をまとめています。",
  alternates: { canonical: "/company/softbank/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ソフトバンクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ソフトバンク（9434）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "ソフトバンクの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月19日提出、EDINETで2026年10月24日確認）によると、平均年間給与は8,713千円（約871万円・提出会社単体）です。従業員19,150名の全従業員平均であり、職種・等級・役職により実際の年収は異なります。",
  },
  {
    q: "ソフトバンクの年収は上がっていますか？",
    a: "有価証券報告書ベースの推移は849万円（2025年3月期）→871万円（2026年3月期）です（2025年3月期は第39期の有価証券報告書の原本で確認・EDINETで2026年11月30日確認）。上昇傾向にあります(849→871万円)。AI投資に連動した人材獲得競争が続いている状況です。平均年間給与には賞与等の変動要素が含まれ、中途入社時の提示額はポジション・等級により個別に決まります。",
  },
  {
    q: "ソフトバンクは中途採用を行っていますか？",
    a: "はい。採用情報は公式サイトの採用ページ（softbank.jp/recruit/）に集約されています。キャリア採用はポジション単位で通年募集しています(2026年8月21日確認)。最新の募集状況は公式採用ページでご確認ください。",
  },
  {
    q: "ソフトバンクの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均年齢は42.0歳、従業員数は19,150名（いずれも2026年3月期・提出会社単体）です。",
  },
  {
    q: "ソフトバンクの本社はどこですか？",
    a: "日経会社情報（2026年8月21日確認）によると、本社は東京都港区海岸1-7-1です。勤務地はポジションにより異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ソフトバンクへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-08-21",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/softbank/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ソフトバンク" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ソフトバンクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/softbank.jpg" alt="ソフトバンクの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ソフトバンク 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ソフトバンク（証券コード9434・通信子会社）は、通信を基盤にAI・法人DX・金融まで事業を広げる通信大手です。生成AI関連への投資姿勢が鮮明で、AI人材の採用を強化しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ソフトバンク転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ソフトバンクの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ソフトバンクで求められる人材</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ソフトバンクの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ソフトバンク転職で活用したい転職エージェント</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ソフトバンク転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ソフトバンク転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約871万円（8,713千円、2026年3月期・有価証券報告書、EDINETで2026年10月24日確認）。提出会社単体19,150名の全従業員平均です。</li>
            <li>推移は849万円（2025年3月期）→871万円（2026年3月期）です（有価証券報告書ベース）。</li>
            <li>上昇傾向にあります(849→871万円)。AI投資に連動した人材獲得競争が続いている状況です。</li>
            <li>採用情報は公式サイトの採用ページ（softbank.jp/recruit/）に集約されています。キャリア採用はポジション単位で通年募集しています(2026年8月21日確認)。</li>
            <li>平均年齢は42.0歳です。数値は全従業員の平均であり、提示額はポジション・等級により個別に決まります。</li>
          </ul>
        </div>

        <h2 id="s2">ソフトバンクの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ソフトバンク株式会社" },
                { label: "証券コード", value: "9434" },
                { label: "本社", value: "東京都港区海岸1-7-1" },
                { label: "事業内容", value: "通信（ソフトバンク・ワイモバイル等）を軸にAI・法人ソリューション・金融へ展開する通信大手" },
                { label: "平均年間給与", value: "約871万円（8,713千円、2026年3月期・有価証券報告書／提出会社単体）" },
                { label: "直近の推移", value: "849万円（2025年3月期）→871万円（2026年3月期）" },
                { label: "平均年齢", value: "42.0歳（同・提出会社単体）" },
                { label: "従業員数", value: "19,150名（提出会社単体）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE76.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出、EDINETで2026年10月24日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W3P2.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第39期の有価証券報告書</a>（2025年6月25日提出・PDF 25ページ・8,491千円・18,895名・41.7歳・14.5年）の「提出会社の状況」の原本（EDINETで2026年11月30日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数（19,150名、臨時従業員5,250名は外数）は他社への出向者を除き、他社からの出向者を含む就業人員数で、平均年間給与は賞与および基準外賃金を含み、休職者・休業者を含みません。対前事業年度増減率は2.6%、平均勤続年数は14.8年と記載されています。職種・等級・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ソフトバンクで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "AI・データの専門性", desc: "生成AI・データ基盤・MLOpsは全社投資領域で、実務経験者の採用ニーズが最も強い分野です。" },
            { title: "通信インフラの運用経験", desc: "大規模ネットワークの設計・運用・信頼性向上の経験は基盤事業と直接適合します。" },
            { title: "スピード文化への適応", desc: "事業立ち上げ・撤退の判断が速い文化のため、変化を楽しみ素早く動けることが働きやすさに直結します。" },
            { title: "法人DXの提案力", desc: "法人ソリューションを拡大しているため、SI・クラウド提案の経験がビジネス職・SE職で活きます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s4">ソフトバンクの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページから応募", desc: "公式採用ページでポジションを確認し、オンラインで応募します。" },
            { step: 2, title: "書類選考", desc: "職務経歴と応募ポジションの要件適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "配属予定部門による面接が行われます。主に専門領域について詳しく確認されます。" },
            { step: 4, title: "内定・条件提示", desc: "職務・等級に応じた条件が提示され、確認を経て入社となります。" },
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

        <h2 id="s5">ソフトバンク転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-secondary mb-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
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

        <h2 id="s6">ソフトバンク転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ソフトバンク転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/kddi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">KDDI転職ガイド</Link>
            <Link href="/company/ntt/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">NTT転職ガイド</Link>
            <Link href="/company/line-yahoo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">LINEヤフー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
