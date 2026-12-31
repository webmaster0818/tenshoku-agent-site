import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kouhou-agent/" },
  title: "広報の転職エージェント｜公開求人382件を集計、広報専任は約4割・年収の中央値は450万〜700万円【2027年1月】",
  description:
    "広報の求人を扱う転職エージェントの求人数を、2027年1月1日に公式サイトで確認しました。マイナビ転職エージェントの広報の公開求人382件を、兼務する職種・年収・勤務地・働き方で集計し、広報に近い区分の公的統計も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "広報の転職エージェント：公開求人382件の年収と兼務の内訳",
    description: "広報の公開求人382件を当サイトが集計し、広報専任の割合、年収の中央値、在宅勤務の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "695件", l: "リクルートエージェントの「広報/IR」の公開求人" },
  { v: "382件", l: "マイナビ転職エージェントの「広報」の公開求人" },
  { v: "39.8%", l: "382件のうち、職種が広報のみの求人" },
  { v: "450万〜700万円", l: "求人の年収の下限・上限の中央値（292件）" },
];

const faqData = [
  {
    q: "広報の求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に公式サイトで確認した公開求人数は、リクルートエージェントの「広報/IR」が695件、マイナビ転職エージェントの「広報」が382件でした。リクルートエージェントの件数にはIRなどの求人が含まれるため、広報だけの件数では比べられません。",
  },
  {
    q: "未経験から広報に転職できますか？",
    a: "マイナビ転職エージェントの広報の公開求人382件のうち、求人名に「未経験」の語を含む求人は49件（12.8%）でした。求人はありますが多くはないため、SNS運用や社内報など、広報に近い業務の経験を示すことが必要です。",
  },
  {
    q: "広報の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの広報の求人のうち、年収の幅が表示されていた292件では、下限の中央値が450万円、上限の中央値が700万円でした。東京都以外の求人では、下限390万円・上限550万円です。",
  },
  {
    q: "広報の求人は地方にもありますか？",
    a: "382件のうち東京都が234件で61.3%を占めます。大阪府は30件、愛知県は24件、北海道は8件、福岡県は7件でした。地方で探す場合は、兼務の求人も対象に含めると選択肢が増えます。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 広報の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0963141/result.php" },
  { label: "マイナビ転職エージェント IR／広報の求人", url: "https://mynavi-agent.jp/jobsearch/job2_0963/result.php" },
  { label: "リクルートエージェント 広報/IRの求人", url: "https://www.r-agent.com/job_search/oc-corporatestaff/omc-1036/" },
  { label: "BEET-AGENT 求人一覧", url: "https://beet-agent.com/joblist/" },
  { label: "厚生労働省 令和8年賃金構造基本統計調査 業種別主な職種早見表（PDF）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）参考統計表（PDF）", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "広報の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            広報の転職エージェント｜求人数の比較と、公開求人382件の年収・兼務の内訳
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
            広報の求人数を公式サイトで確認したところ、<strong>リクルートエージェントは「広報/IR」で695件、マイナビ転職エージェントは「広報」で382件</strong>でした。マイナビ転職エージェントの382件を集計すると、広報だけを担当する求人は約4割で、ほかは広告宣伝や採用などとの兼務です。提示された年収の中央値は、下限450万円・上限700万円でした。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月1日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>広報の求人を扱う転職エージェントの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className="p-3 text-right whitespace-nowrap">695件</td><td className="p-3">職種「広報/IR」の公開求人（<a href="https://www.r-agent.com/job_search/oc-corporatestaff/omc-1036/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。広報だけの件数は表示なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">382件</td><td className="p-3">職種「広報」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job3_0963141/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人130件と表示。IRを含む「IR／広報」は公開513件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/beet-agent/" className={link}>BEET-AGENT</Link></td><td className="p-3 text-right whitespace-nowrap">15件</td><td className="p-3">管理部門特化。募集中の求人のうち、求人名の職種が広報・PRのもの（2026年12月28日に当サイトが集計）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※リクルートエージェントとマイナビ転職エージェントは2027年1月1日に、勤務地などを指定せず確認した件数です。IRや社会貢献の仕事を含むかどうかなど、数え方が各社で異なるため、件数を単純には比べられません。</p>
        <p className="mb-10">広報の公開求人は、総合型でも数百件です。求人を幅広く確認するには、件数の多い総合型を2社程度利用し、管理部門に特化したサービスを加える方法が現実的です。BEET-AGENTは管理部門の経験者を対象としているため、未経験から広報を目指す場合は総合型が中心になります。</p>

        <h2>公開求人382件の内訳：広報専任は約4割</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3">広報のみ</td><td className="p-3 text-right whitespace-nowrap">152件</td><td className="p-3 text-right whitespace-nowrap">39.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">広告宣伝</td><td className="p-3 text-right whitespace-nowrap">50件</td><td className="p-3 text-right whitespace-nowrap">13.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">Webマーケティング</td><td className="p-3 text-right whitespace-nowrap">39件</td><td className="p-3 text-right whitespace-nowrap">10.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">販売促進・プロモーション</td><td className="p-3 text-right whitespace-nowrap">37件</td><td className="p-3 text-right whitespace-nowrap">9.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">採用</td><td className="p-3 text-right whitespace-nowrap">32件</td><td className="p-3 text-right whitespace-nowrap">8.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">IR</td><td className="p-3 text-right whitespace-nowrap">31件</td><td className="p-3 text-right whitespace-nowrap">8.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">商品企画・サービス企画</td><td className="p-3 text-right whitespace-nowrap">30件</td><td className="p-3 text-right whitespace-nowrap">7.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">総務</td><td className="p-3 text-right whitespace-nowrap">23件</td><td className="p-3 text-right whitespace-nowrap">6.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの職種「広報」の公開求人382件（280社）を、2027年1月1日に当サイトがすべて集計しました。1つの求人に複数の職種が付くため、「広報のみ」以外の件数は重複を含みます。</p>
        <p className="mb-10">広報だけを職種とする求人は152件で、残りの約6割は、広告宣伝やWebマーケティング、採用などを兼ねる求人でした。「広報」と書かれていても、<strong>報道対応が中心の仕事と、集客や採用の発信が中心の仕事</strong>があります。担当業務の割合を、応募前にエージェントへ確認してください。</p>

        <h2>広報の求人の年収：中央値は450万〜700万円</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3">広報の公開求人すべて</td><td className="p-3 text-right whitespace-nowrap">292件</td><td className="p-3 text-right whitespace-nowrap">450万円</td><td className="p-3 text-right whitespace-nowrap">700万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち広報のみの求人</td><td className="p-3 text-right whitespace-nowrap">106件</td><td className="p-3 text-right whitespace-nowrap">500万円</td><td className="p-3 text-right whitespace-nowrap">750万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち第二新卒歓迎の求人</td><td className="p-3 text-right whitespace-nowrap">72件</td><td className="p-3 text-right whitespace-nowrap">396万円</td><td className="p-3 text-right whitespace-nowrap">525万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都</td><td className="p-3 text-right whitespace-nowrap">178件</td><td className="p-3 text-right whitespace-nowrap">500万円</td><td className="p-3 text-right whitespace-nowrap">750万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都以外</td><td className="p-3 text-right whitespace-nowrap">114件</td><td className="p-3 text-right whitespace-nowrap">390万円</td><td className="p-3 text-right whitespace-nowrap">550万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同じ382件のうち、年収の下限と上限が一覧に表示されていた292件の集計です。年収の記載がない求人や月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が600万円以上の求人は70件で、292件の24.0%です。上限が1,000万円以上の求人は54件（18.5%）でした。勤務地は東京都が234件と全体の61.3%を占め、次いで大阪府30件、愛知県24件です。東京都以外では求人数が少なく、提示される年収の中央値も東京都より低くなっていました。</p>

        <h2>広報の求人の働き方：在宅勤務の制度は34.3%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている条件</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">年間休日120日以上</td><td className="p-3 text-right whitespace-nowrap">327件</td><td className="p-3 text-right whitespace-nowrap">85.6%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">業界未経験歓迎</td><td className="p-3 text-right whitespace-nowrap">165件</td><td className="p-3 text-right whitespace-nowrap">43.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">在宅ワーク・リモートワーク（制度あり）</td><td className="p-3 text-right whitespace-nowrap">131件</td><td className="p-3 text-right whitespace-nowrap">34.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">フレックス・時差出勤（制度あり）</td><td className="p-3 text-right whitespace-nowrap">82件</td><td className="p-3 text-right whitespace-nowrap">21.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">第二新卒歓迎</td><td className="p-3 text-right whitespace-nowrap">81件</td><td className="p-3 text-right whitespace-nowrap">21.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">公開・上場企業</td><td className="p-3 text-right whitespace-nowrap">70件</td><td className="p-3 text-right whitespace-nowrap">18.3%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが382件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「業界未経験歓迎」は43.2%の求人に付いていますが、これは別の業界からの応募を歓迎する表示で、<strong>広報の実務が未経験でもよいという意味とは限りません</strong>。求人名に「未経験」の語を含む求人は49件（12.8%）でした。実務経験がない場合は、社内報・SNS運用・プレスリリース作成など、広報に近い業務の経験を整理して伝えると、紹介を受けやすくなります。</p>

        <h2>公的統計で見る広報の年収と求人倍率</h2>
        <p className="mb-4">厚生労働省の統計には「広報」だけの区分がなく、広報係の事務員は「その他の一般事務従事者」に含まれます。令和7年賃金構造基本統計調査では、この区分の年収は約529万円（平均44.0歳）、従業員1,000人以上の企業では約596万円です（当サイト計算）。法務係の事務員なども含む数値のため、広報の年収としては目安にとどまります。</p>
        <p className="mb-10">求人倍率も同様で、広報を含むとみられる「一般事務従事者」の有効求人倍率は0.29倍（令和8年10月・ハローワーク・常用・パートを除く）です。求職者が求人を大きく上回る区分で、希望する条件の求人が少ないことを前提に、早めに情報収集を始めることをおすすめします。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>担当してきた発信の種類</strong>：報道対応、プレスリリース、社内報、SNS、イベント、IRのうち、経験のあるものと件数を伝えます。</li>
          <li><strong>兼務の範囲</strong>：採用広報や広告宣伝を兼ねてもよいかを先に伝えると、紹介される求人の幅が変わります。</li>
          <li><strong>成果の示し方</strong>：掲載件数や問い合わせ数など、確認できる数値を職務経歴書に記載します。公開された記事やリリースは、応募書類に一覧として添える方法もあります。</li>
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
          <li><Link href="/knowledge/keiei-kikaku-agent/" className={link}>経営企画の転職エージェント</Link></li>
          <li><Link href="/knowledge/web-marketing-agent/" className={link}>Webマーケティングの転職エージェント</Link></li>
          <li><Link href="/knowledge/soumu-agent/" className={link}>総務の転職エージェント</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/beet-agent/" className={link}>BEET-AGENT（管理部門特化）の募集中求人の集計</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と早見表は2027年1月1日、BEET-AGENTの件数は2026年12月28日、統計は2026年12月31日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
