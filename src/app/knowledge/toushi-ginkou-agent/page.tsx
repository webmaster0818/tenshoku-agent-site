import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/toushi-ginkou-agent/" },
  title: "投資銀行の転職エージェント｜公開求人447件を集計、約半数は国内の銀行・信託・年収上限の中央値は1,100万円【2027年1月】",
  description:
    "投資銀行業務の求人を扱う転職エージェントの求人数を、2027年1月1日に公式サイトで確認しました。マイナビ転職エージェントの「投資銀行系業務」の公開求人447件を、募集企業の種類・年収・勤務地で集計し、金融特化型のコトラの件数と比べています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "投資銀行の転職エージェント：公開求人447件の募集企業と年収",
    description: "投資銀行系業務の公開求人447件を当サイトが集計し、募集企業の種類、年収の中央値、外資系企業の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";
const td = "p-3 text-right whitespace-nowrap";

const cards = [
  { v: "504件", l: "コトラの「投資銀行」の求人" },
  { v: "447件", l: "マイナビ転職エージェントの「投資銀行系業務」の公開求人" },
  { v: "47.4%", l: "447件のうち、国内の銀行・信託銀行・協同組織金融機関の求人" },
  { v: "550万〜1,100万円", l: "求人の年収の下限・上限の中央値（393件）" },
];

const faqData = [
  {
    q: "投資銀行の求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に公式サイトで確認した件数は、金融特化型のコトラの「投資銀行」が504件、マイナビ転職エージェントの「投資銀行系業務」が公開447件、リクルートエージェントの「インベストバンキング」が333件でした。分類の仕方が各社で異なるため、件数は目安です。",
  },
  {
    q: "外資系投資銀行の求人は総合型の転職エージェントにありますか？",
    a: "マイナビ転職エージェントの投資銀行系業務の公開求人447件のうち、「外資系企業」の条件が付いた求人は6件（1.3%）でした。外資系の金融機関を中心に探す場合は、金融に特化したサービスも利用する方法があります。コトラでは募集企業の種類「外資系金融機関」の求人が403件ありました（投資銀行以外の職種を含みます）。",
  },
  {
    q: "投資銀行業務の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの投資銀行系業務の公開求人のうち、年収の幅が表示されていた393件では、下限の中央値が550万円、上限の中央値が1,100万円でした。上限が1,000万円以上の求人は303件（77.1%）です。",
  },
  {
    q: "未経験から投資銀行業務に転職できますか？",
    a: "447件のうち、求人名に「未経験」の語を含む求人は25件（5.6%）、「業界未経験歓迎」の条件が付いた求人は76件（17.0%）でした。法人営業や財務・会計の経験を生かせる求人が中心で、まったくの未経験を対象とする求人は多くありません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 投資銀行系業務の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0643999/result.php" },
  { label: "リクルートエージェント インベストバンキングの求人", url: "https://www.r-agent.com/job_search/oc-financial/omc-1211/" },
  { label: "コトラ 投資銀行の求人", url: "https://www.kotora.jp/job/search.php?kw=1" },
  { label: "コトラ ブティック型投資銀行の求人", url: "https://www.kotora.jp/job/search.php?so=62" },
  { label: "コトラ 外資系金融機関の求人", url: "https://www.kotora.jp/job/search.php?so=60" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "投資銀行の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            投資銀行の転職エージェント｜求人数の比較と、公開求人447件の募集企業・年収の内訳
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {cards.map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            投資銀行業務の求人数を公式サイトで確認したところ、<strong>金融特化型のコトラは「投資銀行」で504件、マイナビ転職エージェントは「投資銀行系業務」で公開447件、リクルートエージェントは「インベストバンキング」で333件</strong>でした。マイナビ転職エージェントの447件を集計すると、約半数は国内の銀行・信託銀行などの求人で、「外資系企業」の条件が付いた求人は1.3%にとどまります。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月1日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>投資銀行業務の求人を扱う転職エージェントの求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className={th}>求人数</th>
                <th className="p-3 text-left rounded-tr-lg">数え方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/kotora/" className={link}>コトラ</Link></td><td className={td}>504件</td><td className="p-3">金融・コンサル特化。キーワード「投資銀行」の求人（<a href="https://www.kotora.jp/job/search.php?kw=1" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。募集企業の種類「ブティック型投資銀行」は54件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className={td}>447件</td><td className="p-3">職種「投資銀行系業務」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job3_0643999/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人50件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className={td}>333件</td><td className="p-3">職種「インベストバンキング」の公開求人（<a href="https://www.r-agent.com/job_search/oc-financial/omc-1211/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも2027年1月1日に、勤務地などを指定せずに確認した件数です。コトラはキーワードの分類、ほかの2社は職種の分類で数えているため、件数を単純には比べられません。</p>
        <p className="mb-10">3社とも数百件の規模で、大きな差はありません。違いが出るのは<strong>募集している企業の種類</strong>です。総合型の求人は国内の銀行が中心で、金融特化型のコトラでは外資系金融機関やブティック型投資銀行を種類別に絞り込めます。</p>

        <h2>公開求人447件の募集企業：約半数が国内の銀行・信託</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集企業の種類</th>
                <th className={th}>件数</th>
                <th className={th}>割合</th>
                <th className="p-3 text-right rounded-tr-lg">年収の中央値（下限〜上限）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">銀行・信託銀行・協同組織金融機関</td><td className={td}>212件</td><td className={td}>47.4%</td><td className={td}>600万〜1,100万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">企業名非公開</td><td className={td}>93件</td><td className={td}>20.8%</td><td className={td}>500万〜1,100万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">事業会社ほか</td><td className={td}>53件</td><td className={td}>11.9%</td><td className={td}>500万〜1,050万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">コンサルティング・アドバイザリー</td><td className={td}>31件</td><td className={td}>6.9%</td><td className={td}>600万〜1,030万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">リース・保険・ノンバンク</td><td className={td}>22件</td><td className={td}>4.9%</td><td className={td}>600万〜975.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">M&amp;A仲介</td><td className={td}>21件</td><td className={td}>4.7%</td><td className={td}>420万〜1,200万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">証券</td><td className={td}>15件</td><td className={td}>3.4%</td><td className={td}>550万〜1,000万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの職種「投資銀行系業務」の公開求人447件（115社）を、2027年1月1日に当サイトがすべて集計しました。募集企業の種類は、当サイトが社名から分類しています。年収の中央値は、年収の下限と上限が表示されていた求人だけで計算しています。</p>
        <p className="mb-10">最も多いのは国内の銀行・信託銀行・協同組織金融機関の212件で、社名別では三菱UFJ銀行28件、農林中央金庫16件、三井住友銀行14件が上位でした。求人名を見ると、「ストラクチャード」「ファイナンス」「融資」のいずれかを含む求人が132件（29.5%）、「M&amp;A」を含む求人が69件（15.4%）です。<strong>総合型で「投資銀行系業務」として紹介される求人は、銀行の法人向けファイナンスやM&amp;A助言が中心</strong>で、外資系投資銀行の投資銀行部門を想定している場合は、求人の内容を個別に確認する必要があります。</p>

        <h2>投資銀行業務の求人の条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている条件</th>
                <th className={th}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">社員数500名以上</td><td className={td}>339件</td><td className={td}>75.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">在宅ワーク／リモートワーク（制度あり）</td><td className={td}>197件</td><td className={td}>44.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年収1,000万円以上</td><td className={td}>112件</td><td className={td}>25.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">第二新卒歓迎</td><td className={td}>78件</td><td className={td}>17.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">業界未経験歓迎</td><td className={td}>76件</td><td className={td}>17.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">外資系企業</td><td className={td}>6件</td><td className={td}>1.3%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが447件すべてで数えました。条件が表示されていない求人にも、該当する場合があります。</p>
        <p className="mb-10">年収の幅が表示されていた393件では、下限の中央値が550万円、上限の中央値が1,100万円で、上限が1,000万円以上の求人は303件（77.1%）でした。勤務地は東京都が369件（82.6%）を占めます。求人名に「未経験」の語を含む求人は25件（5.6%）にとどまり、法人営業や財務分析など、近い業務の経験を前提とする求人が大半です。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>希望する業務</strong>：M&amp;A助言、ストラクチャードファイナンス、資本市場業務など、投資銀行業務のうちどの分野を希望するかを具体的に伝えます。</li>
          <li><strong>希望する企業の種類</strong>：外資系、国内の証券・銀行、ブティック型、M&amp;A仲介のどれを対象にするかで、利用するサービスが変わります。</li>
          <li><strong>示せる経験</strong>：担当した案件の規模や件数、財務モデリングの経験、語学力など、確認できる内容を職務経歴書に記載します。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/pe-fund-agent/" className={link}>PEファンドの転職エージェント</Link></li>
          <li><Link href="/knowledge/fudosan-fund-tenshoku/" className={link}>不動産ファンドへの転職</Link></li>
          <li><Link href="/knowledge/gaishi-agent/" className={link}>外資系の転職エージェント</Link></li>
          <li><Link href="/review/kotora/" className={link}>コトラはどんな転職エージェント？</Link></li>
          <li><Link href="/review/yamato-hc/" className={link}>ヤマトヒューマンキャピタル（M&amp;A・ファンド・コンサル転職）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳は2027年1月1日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
