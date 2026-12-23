import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "JR東日本(東日本旅客鉄道)への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "JR東日本(東日本旅客鉄道)（証券コード9020）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約819万円（2026年3月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/jr-east/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "JR東日本(東日本旅客鉄道)への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "JR東日本(東日本旅客鉄道)（9020）の平均年収・中途採用・選考を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "JR東日本(東日本旅客鉄道)の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月17日提出、EDINETで2026年10月25日確認）によると、平均年間給与は8,191,696円（約819万円・提出会社単体）です。725万円（2024年3月期）→767万円（2025年3月期）→819万円（2026年3月期）と推移しています（2025年3月期・2024年3月期も各期の有価証券報告書の原本で確認・EDINETで2026年12月6日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "JR東日本(東日本旅客鉄道)は中途採用を行っていますか？",
    a: "はい。公式採用情報ページ（www.jreast.co.jp/recruit/）でキャリア採用の情報を確認できます（2026年9月10日確認）。",
  },
  {
    q: "JR東日本(東日本旅客鉄道)はどんな会社ですか？",
    a: "首都圏・東日本の在来線と東北・上越・北陸新幹線を運営する国内最大の鉄道会社です。Suica経済圏・駅ビル・不動産事業も展開しています。本社は東京都渋谷区(代々木)にあります。",
  },
  {
    q: "JR東日本(東日本旅客鉄道)の平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は17.1年、平均年齢は39.8歳（2026年3月期・提出会社）です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "JR東日本(東日本旅客鉄道)への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-09-06",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/jr-east/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "JR東日本" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            JR東日本(東日本旅客鉄道)への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/jr-east.jpg" alt="JR東日本の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">JR東日本 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            JR東日本(東日本旅客鉄道)（証券コード9020）は、首都圏・東日本の在来線と東北・上越・北陸新幹線を運営する国内最大の鉄道会社です。Suica経済圏・駅ビル・不動産事業も展開しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">JR東日本転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">JR東日本の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">JR東日本の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">JR東日本で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">JR東日本の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">JR東日本の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">JR東日本転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">JR東日本転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">JR東日本転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約819万円（8,191,696円、2026年3月期・有価証券報告書、EDINETで2026年10月25日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>725万円（2024年3月期）→767万円（2025年3月期）→819万円（2026年3月期）と推移しています（2年で計94万円上昇）。</li>
            <li>キャリア採用の情報は公式採用情報ページで確認できます（2026年9月10日確認）。</li>
            <li>2年で計94万円の上昇は全社的な賃上げの反映と考えられますが、有価証券報告書の記載からは内訳を特定できないため、当サイトでは断定を控えます。</li>
          </ul>
        </div>

        <h2 id="s2">JR東日本の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "東日本旅客鉄道株式会社" },
                { label: "証券コード", value: "9020" },
                { label: "本社", value: "東京都渋谷区(代々木)" },
                { label: "事業内容", value: "首都圏・東日本の在来線と東北・上越・北陸新幹線を運営する国内最大の鉄道会社。Suica経済圏・駅ビル・不動産事業も展開" },
                { label: "平均年間給与", value: "約819万円（8,191,696円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "725万円（2024年3月期）→767万円（2025年3月期）→819万円（2026年3月期）" },
                { label: "平均年齢", value: "39.8歳（同・提出会社）" },
                { label: "平均勤続年数", value: "17.1年（同・提出会社）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YC7N.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月17日提出、EDINETで2026年10月25日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYOS.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第38期の有価証券報告書</a>（2025年6月18日提出・PDF 15ページ・7,670,057円・39,660人・39.2歳・16.6年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TNNU.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第37期の有価証券報告書</a>（2024年6月20日提出・PDF 14ページ・7,251,825円・39,843人・38.6歳・16.0年）の「提出会社の状況」の原本（EDINETで2026年12月6日確認）に基づく提出会社単体の平均です。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数（39,598人）は就業人員数（他社への出向者等を除き、他社からの出向者を含む）で、平均年齢・平均勤続年数・平均年間給与は他社からの出向者を除いた値です。平均年間給与は賞与及び基準外賃金を含みます。対前事業年度増減率は6.8%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">JR東日本の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月10日時点で、<a href="https://www.jreast.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報ページ</a>を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトの採用情報から新卒・キャリア採用の窓口を確認できます。</li>
            <li>鉄道技術のほか、Suica・データマーケティング・不動産などの職種別採用があります。</li>
            <li>※募集状況は変動するため、最新情報は公式採用ページにてご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でJR東日本などの大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法が有効です。</p>
        </div>

        <h2 id="s4">JR東日本で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "国内最大の鉄道ネットワーク", desc: "首都圏輸送と新幹線を合わせた規模は国内随一で、技術職の活躍領域が広い会社です。" },
            { title: "Suica・デジタル事業", desc: "Suica経済圏の拡大でデータ・決済・デジタル人材の採用が活発です。" },
            { title: "まちづくり・不動産", desc: "高輪ゲートウェイなどの大規模開発を自社で手がけています。" },
            { title: "2年連続の賃上げ反映", desc: "平均年間給与は2年で+94万円と上昇基調にあります。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">JR東日本の選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">JR東日本の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約819万円（2026年3月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。</li>
            <li>2年で計94万円の上昇は全社的な賃上げの反映と考えられますが、有価証券報告書の記載からは内訳を特定できないため、当サイトでは断定を控えます。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">JR東日本転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">JR東日本転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">JR東日本転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/tetsudo-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">鉄道 年収ランキング</Link>
            <Link href="/company/jr-central/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">JR東海転職ガイド</Link>
            <Link href="/knowledge/jr-east-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">JR東日本の第二新卒採用</Link>
            <Link href="/company/tokyo-metro/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京メトロ転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
