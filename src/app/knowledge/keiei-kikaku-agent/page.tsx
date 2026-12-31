import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/keiei-kikaku-agent/" },
  title: "経営企画の転職エージェント｜公開求人1,262件を集計、年収の中央値は580万〜903万円・約半数が下限600万円以上【2027年1月】",
  description:
    "経営企画の求人を扱う転職エージェントの求人数を、2027年1月1日に公式サイトで確認しました。マイナビ転職エージェントの経営企画の公開求人1,262件を、年収・兼務する職種・勤務地・働き方で集計し、企画職の年齢別・企業規模別の年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "経営企画の転職エージェント：公開求人1,262件の年収と業務の内訳",
    description: "経営企画の公開求人1,262件を当サイトが集計し、年収の分布、兼務する職種、勤務地の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "1,262件", l: "マイナビ転職エージェントの「経営企画」の公開求人" },
  { v: "689件", l: "MS Agentの経営企画の公開求人" },
  { v: "580万〜903万円", l: "求人の年収の下限・上限の中央値（948件）" },
  { v: "49.3%", l: "年収の下限が600万円以上の求人（948件中）" },
];

const faqData = [
  {
    q: "経営企画の求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に公式サイトで確認した公開求人数は、マイナビ転職エージェントが1,262件、MS Agentが689件でした。このほか、管理部門特化のBEET-AGENTでは、2026年12月28日の時点で経営企画・事業企画の募集中の求人が216件ありました。",
  },
  {
    q: "経営企画に転職すると年収はどのくらいですか？",
    a: "マイナビ転職エージェントの経営企画の求人のうち、年収の幅が表示されていた948件では、下限の中央値が580万円、上限の中央値が903万円でした。公的統計の「企画事務員」の年収は約737万円（平均43.0歳）です。",
  },
  {
    q: "未経験から経営企画に転職できますか？",
    a: "マイナビ転職エージェントの経営企画の公開求人1,262件のうち、求人名に「未経験」の語を含む求人は75件（5.9%）、第二新卒歓迎の求人は133件（10.5%）でした。割合は低いため、経理・財務や事業企画など、近い業務の経験を示すことが重要です。",
  },
  {
    q: "地方でも経営企画の求人はありますか？",
    a: "1,262件のうち東京都が870件（68.9%）を占めます。愛知県は92件、大阪府は58件、神奈川県は29件、静岡県と北海道は18件でした。東京都以外の求人の年収の中央値は、下限500万円・上限800万円です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 経営企画の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0958122/result.php" },
  { label: "マイナビ転職エージェント 経営企画／事業企画／事業統括の求人", url: "https://mynavi-agent.jp/jobsearch/job2_0958/result.php" },
  { label: "MS Agent 経営企画の求人・転職情報", url: "https://www.jmsc.co.jp/entry/keiei/" },
  { label: "BEET-AGENT 求人一覧", url: "https://beet-agent.com/joblist/" },
  { label: "厚生労働省 令和8年賃金構造基本統計調査 業種別主な職種早見表（PDF）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "同 第5表 年齢階級別", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "経営企画の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            経営企画の転職エージェント｜求人数の比較と、公開求人1,262件の年収・業務の内訳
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
            経営企画の公開求人は、<strong>マイナビ転職エージェントが1,262件、管理部門・士業特化のMS Agentが689件</strong>でした（2027年1月1日に公式サイトで確認）。マイナビ転職エージェントの求人を集計すると、提示された年収の中央値は下限580万円・上限903万円で、約半数の求人が下限600万円以上です。経営企画だけを担当する求人は37.0%で、事業企画や財務を兼ねる求人が多くなっています。
          </p>
          <p className="text-xs text-text-muted mt-3">求人の内訳は公式サイトの求人一覧を2027年1月1日に確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>経営企画の求人を扱う転職エージェントの求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-right">求人数</th>
                <th className="p-3 text-left rounded-tr-lg">数え方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">1,262件</td><td className="p-3">職種「経営企画」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job3_0958122/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人326件と表示。事業企画などを含む区分は公開4,041件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">MS Agent</td><td className="p-3 text-right whitespace-nowrap">689件</td><td className="p-3">管理部門・士業特化。経営企画の求人ページに表示された公開求人数（<a href="https://www.jmsc.co.jp/entry/keiei/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/beet-agent/" className={link}>BEET-AGENT</Link></td><td className="p-3 text-right whitespace-nowrap">216件</td><td className="p-3">管理部門特化。募集中の求人のうち、求人名の職種が経営企画・事業企画のもの（2026年12月28日に当サイトが集計）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントとMS Agentは2027年1月1日に、勤務地などを指定せず確認した件数です。事業企画を含むかどうかなど、数え方は各社で異なります。リクルートエージェントは、公式サイトの職種一覧で経営企画だけの区分を確認できなかったため、表に載せていません。</p>
        <p className="mb-10">経営企画の求人は、総合型のマイナビ転職エージェントが1,262件と最も多く、管理部門に特化したMS Agentも689件を公開しています。経理・財務などの管理部門から経営企画を目指す場合は、特化型もあわせて利用すると、これまでの経験を踏まえた紹介を受けやすくなります。</p>

        <h2>公開求人1,262件の内訳：財務や新規事業との兼務も多い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">同じ求人に付いている職種</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">経営企画のみ</td><td className="p-3 text-right whitespace-nowrap">467件</td><td className="p-3 text-right whitespace-nowrap">37.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">事業企画・事業統括</td><td className="p-3 text-right whitespace-nowrap">367件</td><td className="p-3 text-right whitespace-nowrap">29.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">財務・管理会計</td><td className="p-3 text-right whitespace-nowrap">132件</td><td className="p-3 text-right whitespace-nowrap">10.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">新規事業開発</td><td className="p-3 text-right whitespace-nowrap">119件</td><td className="p-3 text-right whitespace-nowrap">9.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">経理</td><td className="p-3 text-right whitespace-nowrap">74件</td><td className="p-3 text-right whitespace-nowrap">5.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">経営・戦略コンサルタント</td><td className="p-3 text-right whitespace-nowrap">60件</td><td className="p-3 text-right whitespace-nowrap">4.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">総務</td><td className="p-3 text-right whitespace-nowrap">49件</td><td className="p-3 text-right whitespace-nowrap">3.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">内部統制・内部監査・コンプライアンス</td><td className="p-3 text-right whitespace-nowrap">37件</td><td className="p-3 text-right whitespace-nowrap">2.9%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの職種「経営企画」の公開求人1,262件（691社）を、2027年1月1日に当サイトがすべて集計しました。1つの求人に複数の職種が付くため、「経営企画のみ」以外の件数は重複を含みます。</p>
        <p className="mb-10">経営企画の仕事は会社によって範囲が異なります。求人では、事業企画・事業統括を兼ねるものが29.1%、財務・管理会計を兼ねるものが10.5%ありました。求人名に「M&amp;A」を含む求人も91件（7.2%）あります。<strong>予算管理が中心か、事業の立ち上げが中心か、M&amp;Aが中心か</strong>を確認すると、これまでの経験を生かせる求人を選びやすくなります。</p>

        <h2>経営企画の求人の年収：中央値は580万〜903万円</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">対象の求人</th>
                <th className="p-3 text-right">年収の記載がある求人</th>
                <th className="p-3 text-right">下限の中央値</th>
                <th className="p-3 text-right rounded-tr-lg">上限の中央値</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">経営企画の公開求人すべて</td><td className="p-3 text-right whitespace-nowrap">948件</td><td className="p-3 text-right whitespace-nowrap">580万円</td><td className="p-3 text-right whitespace-nowrap">903万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち経営企画のみの求人</td><td className="p-3 text-right whitespace-nowrap">348件</td><td className="p-3 text-right whitespace-nowrap">600万円</td><td className="p-3 text-right whitespace-nowrap">900万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち第二新卒歓迎の求人</td><td className="p-3 text-right whitespace-nowrap">98件</td><td className="p-3 text-right whitespace-nowrap">502.5万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都</td><td className="p-3 text-right whitespace-nowrap">632件</td><td className="p-3 text-right whitespace-nowrap">600万円</td><td className="p-3 text-right whitespace-nowrap">1,000万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都以外</td><td className="p-3 text-right whitespace-nowrap">316件</td><td className="p-3 text-right whitespace-nowrap">500万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同じ1,262件のうち、年収の下限と上限が一覧に表示されていた948件の集計です。年収の記載がない求人や月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年収の下限</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">400万円未満</td><td className="p-3 text-right whitespace-nowrap">70件</td><td className="p-3 text-right whitespace-nowrap">7.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">400万円台</td><td className="p-3 text-right whitespace-nowrap">181件</td><td className="p-3 text-right whitespace-nowrap">19.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">500万円台</td><td className="p-3 text-right whitespace-nowrap">230件</td><td className="p-3 text-right whitespace-nowrap">24.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">600万円台</td><td className="p-3 text-right whitespace-nowrap">192件</td><td className="p-3 text-right whitespace-nowrap">20.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">700万円台</td><td className="p-3 text-right whitespace-nowrap">100件</td><td className="p-3 text-right whitespace-nowrap">10.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">800万円以上</td><td className="p-3 text-right whitespace-nowrap">175件</td><td className="p-3 text-right whitespace-nowrap">18.5%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">年収の下限が600万円以上の求人は467件で、948件の49.3%です。上限が1,000万円以上の求人も442件（46.6%）あり、同じ方法で当サイトが集計した広報の求人（中央値450万〜700万円）を上回ります。一方で、求人名に課長・マネージャー・責任者などの役職名を含む求人が283件（全体の22.4%）あり、年収の高い求人では管理職の経験を求められる場合があります。</p>

        <h2>勤務地と働き方：東京都が68.9%、在宅勤務の制度は47.9%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">勤務地が東京都</td><td className="p-3 text-right whitespace-nowrap">870件</td><td className="p-3 text-right whitespace-nowrap">68.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務地が愛知県</td><td className="p-3 text-right whitespace-nowrap">92件</td><td className="p-3 text-right whitespace-nowrap">7.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務地が大阪府</td><td className="p-3 text-right whitespace-nowrap">58件</td><td className="p-3 text-right whitespace-nowrap">4.6%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間休日120日以上</td><td className="p-3 text-right whitespace-nowrap">1,173件</td><td className="p-3 text-right whitespace-nowrap">92.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">在宅ワーク・リモートワーク（制度あり）</td><td className="p-3 text-right whitespace-nowrap">605件</td><td className="p-3 text-right whitespace-nowrap">47.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">社員数500名以上</td><td className="p-3 text-right whitespace-nowrap">640件</td><td className="p-3 text-right whitespace-nowrap">50.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">公開・上場企業</td><td className="p-3 text-right whitespace-nowrap">329件</td><td className="p-3 text-right whitespace-nowrap">26.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">業界未経験歓迎</td><td className="p-3 text-right whitespace-nowrap">481件</td><td className="p-3 text-right whitespace-nowrap">38.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">第二新卒歓迎</td><td className="p-3 text-right whitespace-nowrap">133件</td><td className="p-3 text-right whitespace-nowrap">10.5%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される勤務地と条件を、当サイトが1,262件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">勤務地は東京都に集中しており、愛知県と大阪府を合わせても150件です。「業界未経験歓迎」は別の業界からの応募を歓迎する表示で、経営企画の実務が未経験でもよいという意味とは限りません。第二新卒歓迎の求人は10.5%にとどまるため、<strong>経理・財務、営業企画、コンサルティングなど、数値を扱う業務の経験</strong>を示すことが重要です。</p>

        <h2>公的統計で見る企画職の年収：約737万円</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模・年齢</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">企画事務員（規模計・平均43.0歳）</td><td className="p-3 text-right whitespace-nowrap">約737万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　従業員1,000人以上</td><td className="p-3 text-right whitespace-nowrap">約843万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　従業員100〜999人</td><td className="p-3 text-right whitespace-nowrap">約631万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　従業員10〜99人</td><td className="p-3 text-right whitespace-nowrap">約576万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　25〜29歳</td><td className="p-3 text-right whitespace-nowrap">約530万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　30〜34歳</td><td className="p-3 text-right whitespace-nowrap">約644万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　35〜39歳</td><td className="p-3 text-right whitespace-nowrap">約710万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　40〜44歳</td><td className="p-3 text-right whitespace-nowrap">約746万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　50〜54歳</td><td className="p-3 text-right whitespace-nowrap">約922万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表・第5表（2026年12月31日確認）。年収は、きまって支給する現金給与額×12か月＋年間賞与その他特別給与額で当サイトが計算しました。年齢別は企業規模計の数値です。</p>
        <p className="mb-10">この統計には「経営企画」だけの区分がなく、企画係の事務員は「企画事務員」に分類されます。企画事務員にはマーケティング・リサーチャーや商品開発部員も含まれるため、経営企画の年収としては目安です。企業規模による差は大きく、1,000人以上と10〜99人では約267万円の開きがあります。</p>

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
          <li><Link href="/knowledge/kouhou-agent/" className={link}>広報の転職エージェント</Link></li>
          <li><Link href="/knowledge/cfo-tenshoku/" className={link}>CFOへの転職</Link></li>
          <li><Link href="/knowledge/consul-jigyo-kaisha-tenshoku/" className={link}>コンサルから事業会社への転職</Link></li>
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/beet-agent/" className={link}>BEET-AGENT（管理部門特化）の募集中求人の集計</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と早見表は2027年1月1日、BEET-AGENTの件数は2026年12月28日、賃金の統計は2026年12月31日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
