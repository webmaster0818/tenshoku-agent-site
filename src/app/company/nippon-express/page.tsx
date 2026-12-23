import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "NIPPON EXPRESSホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "NIPPON EXPRESSホールディングス（証券コード9147）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約833万円（2025年12月期・有価証券報告書／提出会社）。キャリア採用の窓口と選考の考え方をまとめています。",
  alternates: { canonical: "/company/nippon-express/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "NIPPON EXPRESSホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "NIPPON EXPRESSホールディングス（9147）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "NIPPON EXPRESSホールディングスの平均年収はいくらですか？",
    a: "2025年12月期の有価証券報告書（2026年3月25日提出、EDINETで2026年10月19日確認）によると、平均年間給与は8,331千円（約833万円・提出会社単体）です。937万円（2023年12月期）→891万円（2024年12月期）→833万円（2025年12月期）と推移しています（2024年12月期の891万円は同期の有価証券報告書〔2025年3月28日提出、8,915千円〕でも確認しています。2023年12月期は同期の有価証券報告書〔2024年3月28日提出、9,377千円〕の原本で確認・EDINETで2026年12月9日確認）。提出会社の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "NIPPON EXPRESSホールディングスは中途採用を行っていますか？",
    a: "はい。公式サイトの採用ページ（https://www.nipponexpress-holdings.com/ja/recruit/）でキャリア採用の情報を確認できます（2026年9月22日確認）。",
  },
  {
    q: "NIPPON EXPRESSホールディングスはどんな会社ですか？",
    a: "日本通運を中核とする総合物流グループの持株会社です。本社所在地は、公式サイトの会社概要をご確認ください。",
  },
  {
    q: "NIPPON EXPRESSホールディングスの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2025年12月期の有価証券報告書によると、平均勤続年数は22.2年、平均年齢は47.5歳（提出会社）です。",
  },
  {
    q: "NIPPON EXPRESSホールディングスの平均年収はどう推移していますか？",
    a: "有価証券報告書の平均年間給与は賞与を含む値で、物流は取扱量や運賃水準の影響を受けるため賞与も変動します。実際、NIPPON EXPRESSホールディングスも937万円→891万円→833万円と年ごとに動いています。単年の水準だけで判断せず、複数年の推移を確認することをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "NIPPON EXPRESSホールディングスへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-09-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/nippon-express/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "NIPPON EXPRESSホールディングス" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NIPPON EXPRESSホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/nippon-express.jpg" alt="NIPPON EXPRESSホールディングスの採用サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">NIPPON EXPRESSホールディングス 採用サイトのスクリーンショット（2026年9月22日取得）。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            NIPPON EXPRESSホールディングス（証券コード9147）は、日本通運を中核とする総合物流グループの持株会社です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">NIPPON EXPRESSホールディングス転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">NIPPON EXPRESSホールディングスの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">NIPPON EXPRESSホールディングスの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">NIPPON EXPRESSホールディングスで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">NIPPON EXPRESSホールディングスの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">NIPPON EXPRESSホールディングスの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">NIPPON EXPRESSホールディングス転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">NIPPON EXPRESSホールディングス転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">NIPPON EXPRESSホールディングス転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約833万円（8,331千円、2025年12月期・有価証券報告書、EDINETで2026年10月19日確認）。提出会社単体の全従業員の平均値です。</li>
            <li>937万円（2023年12月期）→891万円（2024年12月期）→833万円（2025年12月期）と推移しています。当サイト収録の陸運・物流8社で唯一の減少です(937→891→833万円)。12月期決算のため他社と時点が異なり、平均年齢47.5歳・平均勤続年数22.2年と最も高い年齢構成です。</li>
            <li>キャリア採用の情報は公式採用ページで確認できます（2026年9月22日確認）。</li>
            <li>平均年齢は47.5歳、平均勤続年数は22.2年です。平均年間給与は賞与を含む値で、提出会社に在籍する従業員の構成によっても変わります。単年の平均額だけでなく、推移もあわせて確認することをおすすめします。</li>
          </ul>
        </div>

        <h2 id="s2">NIPPON EXPRESSホールディングスの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社NIPPON EXPRESSホールディングス" },
                { label: "証券コード", value: "9147" },
                { label: "本社", value: "公式サイトの会社概要をご確認ください" },
                { label: "事業内容", value: "日本通運を中核とする総合物流グループの持株会社" },
                { label: "平均年間給与", value: "約833万円（8,331千円、2025年12月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "937万円（2023年12月期）→891万円（2024年12月期）→833万円（2025年12月期）" },
                { label: "平均年齢", value: "47.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "22.2年（同・提出会社）" },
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
          ※2025年12月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XTG8.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月25日提出、EDINETで2026年10月19日確認）、2024年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VI6W.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2024年12月期の有価証券報告書</a>（2025年3月28日提出、8,915千円、EDINETで2026年10月19日確認）、2023年12月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100T5AK.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第2期の有価証券報告書</a>（2024年3月28日提出・PDF 9ページ・9,377千円・274名・47.7歳・22.5年、EDINETで2026年12月9日確認。2025年3月28日提出の同期の訂正報告書は従業員の状況を訂正していません）に基づく提出会社単体・全従業員の平均です。物流会社は総合職・ドライバー職・現業職など職種によって働き方も処遇体系も異なり、提出会社(とくに持株会社)に在籍する従業員の構成は会社ごとに大きく違います。職種・年代・役職により実際の年収は異なるため、比較には幅がある点にご留意ください。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">NIPPON EXPRESSホールディングスの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年9月22日時点で、<a href="https://www.nipponexpress-holdings.com/ja/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用ページ</a>でキャリア採用の案内を確認できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトの採用ページから新卒採用とキャリア採用の窓口が案内されています。</li>
            <li>※募集職種・募集状況は変動するため、最新の情報は公式採用ページでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でNIPPON EXPRESSホールディングスのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">NIPPON EXPRESSホールディングスで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "平均年収833万円の水準", desc: "当サイト収録の陸運・物流8社の中で、NIPPON EXPRESSホールディングスは4位です。" },
            { title: "直近3期の推移", desc: "937→891→833万円と2期続けて減少しています。当サイト収録の陸運・物流8社で、最新期に前期比で減少したのは同社のみです。" },
            { title: "グローバルな事業基盤", desc: "国際輸送や海外拠点を持つ会社では、英語を使う実務や海外勤務の機会があります。" },
            { title: "専門性の高い実務", desc: "営業・倉庫運営・国際輸送・IT・財務など、職種ごとの専門実務経験が評価されます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">NIPPON EXPRESSホールディングスの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "採用ページからエントリー", desc: "公式採用ページで募集職種を確認し、希望ポジションにエントリーします。" },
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

        <h2 id="s6">NIPPON EXPRESSホールディングスの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約833万円（2025年12月期）は提出会社単体・全従業員の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年間給与には賞与等の変動要素が含まれます。物流は取扱量・運賃水準の影響を受け、賞与もそれに連動します。</li>
            <li>平均年齢は47.5歳、平均勤続年数は22.2年です。平均年収は年齢構成の影響を受ける点にご注意ください。</li>
            <li>中途入社時の提示額はポジション・経験により個別に決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">NIPPON EXPRESSホールディングス転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページへの直接応募に加えて、エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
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

        <h2 id="s8">NIPPON EXPRESSホールディングス転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">NIPPON EXPRESSホールディングス転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/butsuryu-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">陸運・物流 年収ランキング</Link>
            <Link href="/company/yamato-hd/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ヤマトホールディングス転職ガイド</Link>
            <Link href="/company/mitsubishi-logistics/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">三菱倉庫転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
