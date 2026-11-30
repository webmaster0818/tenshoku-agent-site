import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/it-consul-yametoke/" },
  title: "ITコンサルはやめとけと言われる理由を統計で確認｜月の総労働時間184時間・年収889万円【令和7年 賃金構造基本統計調査】",
  description:
    "ITコンサルはやめとけと言われる理由を、厚生労働省の賃金構造基本統計調査で確認しています。システムコンサルタント・設計者の月の総労働時間は184時間で145職種中13番目（1職種と同数）に長く、年収は889万円で8番目に高い水準です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ITコンサルはやめとけと言われる理由を統計で確認",
    description: "システムコンサルタント・設計者の労働時間・年収・勤続年数を、145職種の平均と比べています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const CHINGIN_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const DOUKOU_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/25-2/dl/kekka_gaiyo-02.pdf";

// 令和7年 賃金構造基本統計調査（職種）第1表・一般労働者・男女計・企業規模10人以上
// 年収（当サイト計算）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
// 145職種の平均は、各職種の労働者数で加重した当サイト計算
const rows = [
  { k: "システムコンサルタント・設計者", age: 38.3, ten: 11.9, sch: 173, ot: 11, pay: 889.0, hl: true },
  { k: "ソフトウェア作成者", age: 37.1, ten: 9.9, sch: 159, ot: 12, pay: 578.5 },
  { k: "その他の情報処理・通信技術者", age: 42.2, ten: 12.1, sch: 160, ot: 12, pay: 609.8 },
  { k: "145職種の平均（労働者数で加重）", age: 44.4, ten: 12.7, sch: 161.6, ot: 11.0, pay: 545.5 },
];

const faq = [
  {
    q: "ITコンサルは本当に激務ですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」で、システムコンサルタント・設計者の所定内実労働時間は月173時間、超過実労働時間は月11時間で、合計184時間です。145職種のうち13番目（1職種と同数）に長い水準です。一方、超過実労働時間（残業など）の11時間は145職種の平均（11.0時間）と同じで、長さの主な要因は所定内の労働時間です。統計は職種全体の平均のため、会社やプロジェクトによる差は大きいと考えられます。",
  },
  {
    q: "ITコンサルの年収はどのくらいですか？",
    a: "同じ調査で、システムコンサルタント・設計者の年収（きまって支給する現金給与額542.1千円×12＋年間賞与2,385.2千円、当サイト計算）は約889万円です。145職種のうち8番目に高く、145職種の平均（約546万円）を約344万円上回っています。平均年齢は38.3歳です。",
  },
  {
    q: "ITコンサルは離職が多いですか？",
    a: "職種別の離職率は公表されていないため、産業で確認しています。厚生労働省「令和6年 雇用動向調査」で、情報通信業の一般労働者の離職率は9.8%で、産業計の11.5%を下回っています。システムコンサルタント・設計者の平均勤続年数は11.9年で、145職種の平均（12.7年）とほぼ同じ水準です。",
  },
  {
    q: "統計の「システムコンサルタント・設計者」はITコンサルと同じですか？",
    a: "完全には一致しません。この職種区分には、ITコンサルタントのほか、システムの設計を行うシステムエンジニアも含まれます。コンサルティングファームのITコンサルタントだけの労働時間・年収を示す公的統計はないため、当サイトでは最も近い区分としてこの職種のデータを使っています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」", url: CHINGIN_URL },
  { label: "厚生労働省「令和6年 雇用動向調査結果の概況」2 産業別の入職と離職（表4-2）", url: DOUKOU_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ITコンサルはやめとけと言われる理由" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ITコンサルはやめとけと言われる理由を統計で確認｜労働時間は長め・年収は145職種中8番目
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "184時間", l: "月の総労働時間（145職種中13番目・同数あり）" },
              { v: "11時間", l: "月の超過実労働時間（平均と同じ）" },
              { v: "約889万円", l: "年収（145職種中8番目・当サイト計算）" },
              { v: "9.8%", l: "情報通信業の離職率（一般労働者・令和6年）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」で、ITコンサルを含む「システムコンサルタント・設計者」の月の総労働時間は<strong>184時間</strong>で、145職種の平均（約173時間）より約11時間長くなっています。
            ただし残業などの超過実労働時間は月11時間で平均と同じで、長さの主な要因は所定内の労働時間です。
            年収は<strong>約889万円</strong>（当サイト計算）で145職種中8番目に高く、「やめとけ」と言われる理由は、平均より長い労働時間と、高い年収に見合う成果を求められる働き方にあると考えられます。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}にe-Statと厚生労働省の公表資料で確認しています。統計は職種全体の平均で、会社・案件による差は含まれていません。
          </p>
        </div>

        <h2>IT系の職種と145職種の平均の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">勤続年数</th>
                <th className="p-3 text-right">所定内実労働時間（月）</th>
                <th className="p-3 text-right">超過実労働時間（月）</th>
                <th className="p-3 text-right rounded-tr-lg">年収（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.hl ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.age}歳</td>
                  <td className="p-3 text-right">{x.ten}年</td>
                  <td className="p-3 text-right">{x.sch}時間</td>
                  <td className="p-3 text-right">{x.ot}時間</td>
                  <td className="p-3 text-right whitespace-nowrap">約{x.pay.toFixed(1)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={CHINGIN_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第1表</a>（一般労働者・男女計・企業規模10人以上・令和7年6月分。賞与は令和6年1年間）。
          年収はきまって支給する現金給与額×12＋年間賞与その他特別給与額で当サイトが計算しています。145職種の平均は、各職種の労働者数で加重して当サイトが計算した値です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          システムコンサルタント・設計者は、所定内実労働時間が月173時間とIT系の他の職種（159〜160時間）より13〜14時間長くなっています。
          超過実労働時間はIT系の3職種とも月11〜12時間で大きな差はありません。年収はソフトウェア作成者より約311万円高く、平均年齢は38.3歳と145職種の平均（44.4歳）より6歳ほど若い職種です。
        </p>

        <h2>「やめとけ」と言われる理由と統計で確認できること</h2>
        <div className="space-y-4 mb-10">
          {[
            {
              t: "労働時間が長い",
              d: "月の総労働時間184時間は145職種中13番目（1職種と同数）で、統計でも長めであることを確認できます。ただし残業時間（超過実労働時間）は平均並みで、所定の労働時間が長い職場が多いことを示しています。プロジェクトの納期前など時期による繁閑は、月単位の平均には表れません。",
            },
            {
              t: "求められる成果の水準が高い",
              d: "年収約889万円は145職種中8番目で、医師・航空機操縦士などに次ぐ水準です。年収が高い分、提案や設計の品質・顧客対応に対する期待が高く、合わない人には負担が大きいと言われる背景になっています。この点は統計では測れないため、応募先の評価制度や働き方を個別に確認する必要があります。",
            },
            {
              t: "人の入れ替わりが激しい",
              d: "職種別の離職率は公表されていません。産業でみると、情報通信業の一般労働者の離職率は9.8%で、産業計（11.5%）より低くなっています（令和6年 雇用動向調査）。システムコンサルタント・設計者の勤続年数11.9年も145職種の平均（12.7年）とほぼ同じで、統計上は離職が特に多い職種とはいえません。",
            },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>情報通信業の入職率・離職率（令和6年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className="p-3 text-right">入職率（一般労働者）</th>
                <th className="p-3 text-right rounded-tr-lg">離職率（一般労働者）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">情報通信業</td><td className="p-3 text-right">11.0%</td><td className="p-3 text-right">9.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">学術研究，専門・技術サービス業</td><td className="p-3 text-right">11.1%</td><td className="p-3 text-right">10.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">産業計</td><td className="p-3 text-right">11.8%</td><td className="p-3 text-right">11.5%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={DOUKOU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和6年 雇用動向調査結果の概況」表4-2</a>。{CHECKED}確認。経営コンサルタント業は学術研究，専門・技術サービス業に分類されるため、あわせて掲載しています。
        </p>
        <p className="mb-10">
          情報通信業は、入職率が離職率を1.2ポイント上回っており、人が増えている産業です。IT人材の採用が続いているため、ITコンサルへの転職の求人は多い一方、入社後に合わないと感じて再度転職する人もいます。
          応募前に、担当する案件の種類（上流の構想策定か、設計・開発の管理か）と評価制度を面接で確認しておくことをおすすめします。
        </p>

        <h2>ITコンサルが向いているかを判断するときの確認事項</h2>
        <ul className="mb-10">
          <li>所定の労働時間と、裁量労働制・みなし残業の有無（求人票の「労働時間」欄）</li>
          <li>配属される案件の領域と、常駐・リモートの比率</li>
          <li>評価の基準（昇格の要件・在籍年数の目安）と、昇格しない場合の扱い</li>
          <li>前職の経験（業務知識・開発経験）がどの案件で評価されるか</li>
        </ul>
        <p className="mb-10">
          大手ITコンサル・SIerの年収は<Link href="/company/it-consultant-salary/" className={link}>ITコンサル・SIerの年収ランキング</Link>、
          コンサル業界の転職エージェントは<Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link>、
          第二新卒でのコンサル転職は<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>で解説しています。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/it-consultant-salary/" className={link}>ITコンサル・SIerの年収ランキング</Link></li>
          <li><Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/dougyo-tasha-tenshoku/" className={link}>同業他社への転職</Link></li>
          <li><Link href="/industry/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか（Re:Career採用）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
