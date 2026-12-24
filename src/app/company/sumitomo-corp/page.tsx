import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "住友商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "住友商事（証券コード8053）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,840万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/sumitomo-corp/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "住友商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "住友商事（8053）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "住友商事の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月12日提出、EDINETで2026年12月17日確認）によると、平均年間給与は18,402,971円（約1,840万円・提出会社単体）です。1,758万円（2024年3月期）→1,744万円（2025年3月期）→1,840万円（2026年3月期）と推移しています（いずれも各期の有価証券報告書の原本をEDINETで2026年12月17日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "住友商事は中途採用を行っていますか？",
    a: "はい。公式採用サイト(キャリア採用)（sumitomocorp-recruiting.com/recruit/career/）でキャリア採用の情報を確認できます（2026年9月5日確認）。",
  },
  {
    q: "住友商事はどんな会社ですか？",
    a: "金属・輸送機・インフラ・メディアデジタルなど6事業部門を展開する大手総合商社です。本社は東京都千代田区(大手町)にあります。",
  },
  {
    q: "住友商事の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は18年3ヶ月、平均年齢は43.3歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "住友商事への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-17",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/sumitomo-corp/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "住友商事" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            住友商事への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/sumitomo-corp.jpg" alt="住友商事の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">住友商事 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            住友商事（証券コード8053）は、金属・輸送機・インフラ・メディアデジタルなど6事業部門を展開する大手総合商社です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">住友商事転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">住友商事の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">住友商事の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">住友商事で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">住友商事の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">住友商事の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">住友商事転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">住友商事転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">住友商事転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,840万円（18,402,971円、2026年3月期・有価証券報告書、EDINETで2026年12月17日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>1,758万円（2024年3月期）→1,744万円（2025年3月期）→1,840万円（2026年3月期）と推移しており、最新期に約96万円上昇しています。</li>
            <li>キャリア採用の情報は公式採用サイト(キャリア採用)で確認できます（2026年9月5日確認）。</li>
            <li>平均勤続年数は18.3年で、5大商社の中でも長期就業型の構成です。全従業員平均であり、賞与等を含む値です。</li>
          </ul>
        </div>

        <h2 id="s2">住友商事の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "住友商事株式会社" },
                { label: "証券コード", value: "8053" },
                { label: "本社", value: "東京都千代田区(大手町)" },
                { label: "事業内容", value: "金属・輸送機・インフラ・メディアデジタルなど6事業部門を展開する大手総合商社" },
                { label: "平均年間給与", value: "約1,840万円（18,402,971円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "1,758万円（2024年3月期）→1,744万円（2025年3月期）→1,840万円（2026年3月期）" },
                { label: "平均年齢", value: "43.3歳（同・提出会社）" },
                { label: "平均勤続年数", value: "18年3ヶ月（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YARD.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月12日提出、EDINETで2026年12月17日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYV6.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TOTW.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（いずれもEDINETで2026年12月17日確認）に基づく提出会社単体の平均です。有価証券報告書の注記により、平均年間給与は賞与、時間外勤務手当及び在宅勤務手当を含みます。従業員数（4,938人）のうち他社への出向者は1,639人、嘱託は366人で、嘱託を除いた従業員の平均年間給与は18,906,975円（対前事業年度増減率5.6%）と併記されています。平均勤続年数は原本で18年3ヶ月と記載されています。全体の対前事業年度増減率は5.5%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h3 className="font-bold text-navy mb-3">住友商事（提出会社）の直近3期の推移</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">決算期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">従業員数</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年齢</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均勤続年数</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年間給与</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">原本</th>
              </tr>
            </thead>
            <tbody>
              {[
                { term: "2024年3月期", doc: "S100TOTW", emp: "5,020人", age: "43.1歳", tenure: "18年4ヶ月", pay: "17,587,787円" },
                { term: "2025年3月期", doc: "S100VYV6", emp: "4,963人", age: "43.2歳", tenure: "18年4ヶ月", pay: "17,443,137円" },
                { term: "2026年3月期", doc: "S100YARD", emp: "4,938人", age: "43.3歳", tenure: "18年3ヶ月", pay: "18,402,971円" },
              ].map((r) => (
                <tr key={r.term} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy whitespace-nowrap">{r.term}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.emp}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.age}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.tenure}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.pay}</td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.doc}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各期の有価証券報告書「従業員の状況」の記載値です（EDINETで2026年12月17日確認）。嘱託を除いた従業員の平均年間給与は、2024年3月期が18,057,318円、2025年3月期が17,902,172円、2026年3月期が18,906,975円です。
        </p>

        <h2 id="s3">住友商事の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月5日時点で、<a href="https://sumitomocorp-recruiting.com/recruit/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト(キャリア採用)</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式採用サイトにキャリア採用の案内と募集ポジションが公開されています。</li>
            <li>事業部門別のポジション採用が中心です。</li>
            <li>※募集状況は変動するため、最新の情報は公式採用サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で住友商事のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">住友商事で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "インフラ・輸送機事業の経験", desc: "電力インフラ・リース・自動車関連など息の長い事業が柱で、当該業界の実務が直結します。" },
            { title: "事業経営の実務", desc: "事業会社の経営管理・ガバナンス強化が全社テーマで、経営企画系の経験が評価されます。" },
            { title: "「信用確実」の企業文化への適合", desc: "住友の事業精神を重んじる堅実な組織文化です。" },
            { title: "メディア・デジタル領域", desc: "ケーブルテレビ・5G等のデジタル事業も大きく、IT・通信分野の経験を活かせるポジションもあります。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">住友商事の選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">住友商事の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,840万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>平均勤続年数は18.3年で、5大商社の中でも長期就業型の構成です。全従業員平均であり、賞与等を含む値です。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">住友商事転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">住友商事転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">住友商事転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/shosha-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">総合商社 年収ランキング</Link>
            <Link href="/knowledge/sumitomo-corp-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">住友商事の第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
            <Link href="/company/mitsubishi-corp/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">三菱商事転職ガイド</Link>
            <Link href="/company/mitsui-bussan/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">三井物産転職ガイド</Link>
            <Link href="/company/sojitz/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">双日転職ガイド</Link>
          </div>
        </div>
      </article>
    </>
  );
}
