import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "DeNAへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "DeNA（ディー・エヌ・エー、証券コード2432）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,118万円（2026年3月期・有価証券報告書）で、前期883万円から大幅に増加しています。ゲーム・スポーツ・ヘルスケア等の事業領域と中途採用の状況をまとめました。",
  alternates: { canonical: "/company/dena/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "DeNAへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "DeNA（2432）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "DeNAの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月26日提出、EDINETで2026年11月26日確認）によると、平均年間給与は11,179千円（約1,118万円・提出会社単体）です。前期（2025年3月期）の約883万円から大きく増加しました。従業員1,400名の全従業員平均であり、職種・等級により実際の年収は異なります。",
  },
  {
    q: "DeNAの年収が大きく上がったのはなぜですか？",
    a: "2025年3月期8,829千円（約883万円）→2026年3月期11,179千円（約1,118万円）と1年で約235万円増加し、有価証券報告書には対前事業年度増減率26.6%と記載されています。同報告書の注記では、2025年3月期のゲーム等の事業成果を背景とした増収を受けて、成果に大きく寄与した従業員へ特別報奨金を支給したこと、大幅増の要因にこの2026年3月期の支給実績等が含まれることが説明されています。特別報奨金を含む単年の平均値であるため、翌期以降も同じ水準になるとは限りません。中途入社時の提示額はポジション・等級により個別に決まります。",
  },
  {
    q: "DeNAは中途採用を行っていますか？",
    a: "はい。採用情報は公式サイトの採用ページ（dena.com/jp/recruit/）に集約されており、エンジニア・ビジネス・デザイナー等の職種で中途採用が行われています（2026年8月19日確認）。最新の募集ポジションは同ページでご確認ください。",
  },
  {
    q: "DeNAの平均年齢・従業員数はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均年齢は38.6歳、平均勤続年数は7年1か月、従業員数は1,400名（いずれも2026年3月期・提出会社単体）です。メガベンチャーの中でも比較的コンパクトな単体規模です。",
  },
  {
    q: "DeNAの本社はどこですか？",
    a: "日経会社情報（2026年8月19日確認）によると、本社は東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエアです。設立は1999年8月1日です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "DeNAへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-11-26",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/dena/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "DeNA" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            DeNAへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/dena.jpg" alt="DeNAの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">DeNA 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            DeNA（株式会社ディー・エヌ・エー、証券コード2432）は、ゲームを軸にスポーツ・ライブストリーミング・ヘルスケアと多角的に事業を展開するインターネット企業です。
            2026年3月期は、平均年収が大きく変動した年でもあります。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">DeNA転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">DeNAの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">DeNAの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">DeNAで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">DeNAの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">DeNAの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">DeNA転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">DeNA転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">DeNA転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,118万円（11,179千円、2026年3月期・有価証券報告書、EDINETで2026年11月26日確認）で、提出会社単体1,400名の全従業員の平均です。</li>
            <li>前期約883万円から1年で約235万円（26.6%）の大幅増となりました。有価証券報告書の注記によると、事業成果に大きく寄与した従業員へ支給した特別報奨金が増加の要因に含まれます。</li>
            <li>応募は公式採用ページ（dena.com/jp/recruit/）から行います。エンジニア・ビジネス・デザイナー等の職種別採用です（2026年8月19日確認）。</li>
            <li>平均年齢38.6歳と比較的若い組織です。ゲーム・スポーツ・ヘルスケア等、事業の幅が広い点も特徴です。</li>
            <li>実力主義の評価で処遇が動きやすい環境のため、提示条件と評価制度は選考過程で個別に確認することをおすすめします。</li>
          </ul>
        </div>

        <h2 id="s2">DeNAの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社ディー・エヌ・エー（DeNA Co., Ltd.）" },
                { label: "証券コード", value: "2432" },
                { label: "本社", value: "東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエア" },
                { label: "設立", value: "1999年8月1日" },
                { label: "事業内容", value: "ゲーム・スポーツ・ライブストリーミング・ヘルスケア等のインターネットサービス" },
                { label: "平均年間給与", value: "約1,118万円（11,179千円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近の推移", value: "約883万円（2025年3月期）→約1,118万円（2026年3月期）" },
                { label: "平均年齢", value: "38.6歳（同・提出会社）" },
                { label: "平均勤続年数", value: "7年1か月（同・提出会社）" },
                { label: "従業員数", value: "1,400名（提出会社単体）" },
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
          ※数値は有価証券報告書の原本（EDINETで2026年11月26日確認）に基づく提出会社単体の平均です。2026年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YLDV.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第28期の有価証券報告書</a>（2026年6月26日提出、PDF 90ページ「従業員の状況」）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VZE0.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第27期の有価証券報告書</a>（2025年6月20日提出、PDF 11ページ・8,829千円）に基づきます。有価証券報告書の注記により、従業員数1,400名は当社から当社外への出向者を除き、当社外から当社への出向者を含む就業人員数（臨時従業員99名は外数）です。平均年間給与には賞与及び基準外賃金が含まれます。本社・設立は日経会社情報（2026年8月19日確認）によります。職種・等級・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">DeNAの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>採用情報は公式サイトの採用ページ（dena.com/jp/recruit/）に集約されています（2026年8月19日確認）。</li>
            <li>エンジニア・ビジネス・デザイナー等の職種区分で、事業部門ごとのポジション別採用が行われています。</li>
            <li>大規模サービスのサーバーサイド・クライアント開発、データ・AI、SREなど技術職の募集領域が広くなっています。</li>
            <li>エンジニア選考では技術力の確認（コーディングテスト等）が課される場合があるため、実務から離れている領域は事前に準備しておくことをおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">DeNAで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "大規模サービスの開発・運用力", desc: "ゲーム・ライブ配信等の大規模トラフィックを支える設計・運用・改善の実務経験は、多くのポジションで直接評価されます。" },
            { title: "事業を横断できる適応力", desc: "ゲームからヘルスケアまで事業の幅が広く、環境の変化や新規領域への挑戦を楽しめることが活躍の条件になります。" },
            { title: "成果で語れる実績", desc: "実力主義の評価文化のため、担当した施策の成果・数値・意思決定を自分の言葉で語れることが選考でも入社後でも重要です。" },
            { title: "専門領域の深さ", desc: "データ・AI・SRE・セキュリティなど、特定領域で深い専門性を持つスペシャリストの採用ニーズが継続しています。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">DeNAの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な流れの一例です。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページから応募", desc: "公式採用ページでポジションを確認し、オンラインで応募します。" },
            { step: 2, title: "書類選考", desc: "職務経歴と応募ポジションの要件適合性が確認されます。" },
            { step: 3, title: "面接（複数回）・技術選考", desc: "現場担当者との面接が中心です。エンジニア職はコーディングテスト等の技術確認が含まれる場合があります。" },
            { step: 4, title: "内定・条件提示", desc: "等級・役割に応じた条件が提示され、確認を経て入社となります。" },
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

        <h2 id="s6">DeNAの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,118万円（2026年3月期）は提出会社単体・全従業員1,400名の平均であり、職種・等級で実際の水準は異なります。</li>
            <li>前期から約235万円の大幅増ですが、有価証券報告書の注記のとおり、成果に大きく寄与した従業員への特別報奨金の支給実績が含まれています。特別報奨金を含む単年の平均値をそのまま自分の提示額の目安にしないことが大切です。</li>
            <li>実力主義の評価のため、入社後の処遇はパフォーマンスで動きます。評価制度・昇給の仕組みは面接で確認しておくことをおすすめします。</li>
            <li>中途入社時の提示額については、転職エージェント経由でポジション別の実勢を確認することをおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">DeNA転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化したエージェントです。Web系メガベンチャーの技術選考対策と職務経歴書の添削に強みがあります。" },
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。Web・ゲーム業界の求人も幅広く扱っています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めた比較検討がしやすい点が強みです。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。ハイクラス・専門職の市場価値の把握と情報収集に向いています。" },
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

        <h2 id="s8">DeNA転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">DeNA転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/mixi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">MIXI転職ガイド</Link>
            <Link href="/company/mercari/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メルカリ転職ガイド</Link>
            <Link href="/company/cyberagent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">サイバーエージェント転職ガイド</Link>
            <Link href="/company/game-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ゲーム業界の年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
