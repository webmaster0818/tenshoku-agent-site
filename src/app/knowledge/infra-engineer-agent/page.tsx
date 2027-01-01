import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/infra-engineer-agent/" },
  title: "インフラエンジニアの転職サイト・転職エージェント｜公開求人8,352件を集計、年収の中央値は500万〜800万円【2027年1月】",
  description:
    "インフラエンジニアの求人を扱う転職エージェントの求人数を、2027年1月2日に公式サイトで確認しました。マイナビ転職エージェントのインフラエンジニアの公開求人8,352件を、職種・年収・勤務地・働き方で集計し、求人倍率の公的統計も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "インフラエンジニアの転職エージェント：公開求人8,352件の年収と職種の内訳",
    description: "インフラエンジニアの公開求人8,352件を当サイトが集計し、職種別の件数、年収の中央値、在宅勤務の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "8,352件", l: "マイナビ転職エージェントの「インフラエンジニア」の公開求人" },
  { v: "1,656社", l: "8,352件を出している会社の数" },
  { v: "500万〜800万円", l: "求人の年収の下限・上限の中央値（6,754件）" },
  { v: "73.4%", l: "在宅ワーク・リモートワークの制度がある求人" },
];

const faqData = [
  {
    q: "インフラエンジニアの求人が多い転職エージェントはどこですか？",
    a: "2027年1月2日に公式サイトで確認したところ、マイナビ転職エージェントの「インフラエンジニア」は公開求人8,352件・非公開求人1,955件でした。リクルートエージェントは「インフラエンジニア」887件以上、「ネットワークエンジニア」870件以上、「保守/運用/サポートエンジニア」913件以上と表示されます。リクルートエージェントは件数を「〇件以上」と表示するため、2社の件数は単純には比べられません。",
  },
  {
    q: "未経験からインフラエンジニアに転職できますか？",
    a: "マイナビ転職エージェントの公開求人8,352件のうち、求人名に「未経験」の語を含む求人は464件（5.6%）でした。年収の幅が表示されていた348件では、下限の中央値が355万円、上限の中央値が520万円で、全体より低くなっています。未経験向けの求人はありますが、割合は多くありません。",
  },
  {
    q: "インフラエンジニアの求人の年収はどのくらいですか？",
    a: "年収の幅が表示されていた6,754件では、下限の中央値が500万円、上限の中央値が800万円でした。上限が1,000万円以上の求人は1,846件（27.3%）です。求人に提示された金額の幅であり、入社後の年収を示すものではありません。",
  },
  {
    q: "インフラエンジニアの求人は東京都以外にもありますか？",
    a: "8,352件のうち東京都は4,988件（59.7%）で、大阪府798件、愛知県548件、神奈川県427件、福岡県245件が続きます。東京都以外の求人でも、年収の上限の中央値は800万円で東京都と同じでした（下限の中央値は東京都500万円、東京都以外450万円）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント インフラエンジニアの求人", url: "https://mynavi-agent.jp/jobsearch/job2_0104/result.php" },
  { label: "リクルートエージェント インフラエンジニアの求人", url: "https://www.r-agent.com/job_search/oc-technology/omc-1297/" },
  { label: "リクルートエージェント ネットワークエンジニアの求人", url: "https://www.r-agent.com/job_search/oc-technology/omc-1113/" },
  { label: "リクルートエージェント セキュリティエンジニアの求人", url: "https://www.r-agent.com/job_search/oc-technology/omc-1114/" },
  { label: "リクルートエージェント データベースエンジニアの求人", url: "https://www.r-agent.com/job_search/oc-technology/omc-1112/" },
  { label: "リクルートエージェント 保守/運用/サポートエンジニアの求人", url: "https://www.r-agent.com/job_search/oc-technology/omc-1120/" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）参考統計表（PDF）", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

const subRows: [string, string, string, string, string][] = [
  ["サーバーエンジニア", "4,278件", "51.2%", "450万円", "750万円"],
  ["ネットワークエンジニア", "3,894件", "46.6%", "450万円", "741万円"],
  ["クラウドエンジニア", "3,204件", "38.4%", "500万円", "800万円"],
  ["プロジェクト・マネジメント（インフラ）", "1,914件", "22.9%", "520万円", "840万円"],
  ["セキュリティエンジニア", "1,644件", "19.7%", "500万円", "800万円"],
  ["データベースエンジニア", "943件", "11.3%", "456.5万円", "800万円"],
];

const tagRows: [string, string, string][] = [
  ["年間休日120日以上", "8,207件", "98.3%"],
  ["在宅ワーク・リモートワーク（制度あり）", "6,129件", "73.4%"],
  ["フレックス出勤・時差出勤（制度あり）", "3,462件", "41.5%"],
  ["残業月20時間以下", "3,062件", "36.7%"],
  ["第二新卒歓迎", "2,127件", "25.5%"],
  ["業界未経験歓迎", "1,722件", "20.6%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "インフラエンジニアの転職サイト・転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            インフラエンジニアの転職サイト・転職エージェント｜求人数の比較と、公開求人8,352件の年収・職種の内訳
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
            インフラエンジニアの求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントは公開求人8,352件（ほかに非公開求人1,955件）、リクルートエージェントは「インフラエンジニア」で887件以上</strong>でした。マイナビ転職エージェントの8,352件をすべて集計すると、年収の中央値は下限500万円・上限800万円で、在宅勤務の制度がある求人が73.4%を占めます。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月2日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>インフラエンジニアの求人を扱う転職エージェントの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">8,352件</td><td className="p-3">職種「インフラエンジニア」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job2_0104/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。サーバー・ネットワーク・クラウドなど6区分を含む。別に非公開求人1,955件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className="p-3 text-right whitespace-nowrap">887件以上</td><td className="p-3">職種「インフラエンジニア」の公開求人（<a href="https://www.r-agent.com/job_search/oc-technology/omc-1297/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。ネットワークエンジニア870件以上、セキュリティエンジニア887件以上、保守/運用/サポートエンジニア913件以上、データベースエンジニア218件は別の区分</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2027年1月2日に、勤務地などを指定せずに確認した件数です。リクルートエージェントは多くの区分で件数を「〇件以上」と表示するため、実際の件数はこれより多い場合があります。区分の分け方も2社で異なるため、件数は単純には比べられません。</p>
        <p className="mb-10">マイナビ転職エージェントは、サーバー・ネットワーク・クラウドなどを「インフラエンジニア」の1つの区分にまとめています。リクルートエージェントは同じ仕事を複数の区分に分けているため、探すときは<strong>インフラエンジニアに加えて、ネットワーク・セキュリティ・保守運用の区分も確認する</strong>と取りこぼしを減らせます。求人を幅広く比べるには、総合型を2社程度利用する方法が現実的です。なお、応募型の転職サイトの件数は、今回は確認できていません。</p>

        <h2>公開求人8,352件の内訳：サーバーが51.2%、ネットワークが46.6%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている職種</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right">割合</th>
                <th className="p-3 text-right">年収 下限の中央値</th>
                <th className="p-3 text-right rounded-tr-lg">年収 上限の中央値</th>
              </tr>
            </thead>
            <tbody>
              {subRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[3]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの職種「インフラエンジニア」の公開求人8,352件（1,656社）を、2027年1月2日に当サイトがすべて集計しました。1つの求人に複数の職種が付くため、件数は重複を含みます。年収の中央値は、その職種が付いた求人のうち年収の下限と上限が表示されていたものの集計です。</p>
        <p className="mb-10">サーバーエンジニアとネットワークエンジニアの両方が付いている求人は2,728件（32.7%）でした。インフラエンジニアの仕事は担当範囲が広いため、<strong>「サーバーだけ」「ネットワークだけ」と絞り込みすぎると、紹介される求人が大きく減ります</strong>。6区分以外では、運用保守・障害対応が1,078件、社内システムエンジニア（インフラ）が527件の求人に付いていました。求人名に「AWS」を含む求人は482件（5.8%）、「Azure」は168件、「社内SE」は313件です。</p>

        <h2>インフラエンジニアの求人の年収：中央値は500万〜800万円</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3">インフラエンジニアの公開求人すべて</td><td className="p-3 text-right whitespace-nowrap">6,754件</td><td className="p-3 text-right whitespace-nowrap">500万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち第二新卒歓迎の求人</td><td className="p-3 text-right whitespace-nowrap">1,691件</td><td className="p-3 text-right whitespace-nowrap">400万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち求人名に「未経験」を含む求人</td><td className="p-3 text-right whitespace-nowrap">348件</td><td className="p-3 text-right whitespace-nowrap">355万円</td><td className="p-3 text-right whitespace-nowrap">520万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都</td><td className="p-3 text-right whitespace-nowrap">3,956件</td><td className="p-3 text-right whitespace-nowrap">500万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち勤務地が東京都以外</td><td className="p-3 text-right whitespace-nowrap">2,798件</td><td className="p-3 text-right whitespace-nowrap">450万円</td><td className="p-3 text-right whitespace-nowrap">800万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同じ8,352件のうち、年収の下限と上限が一覧に表示されていた6,754件（80.9%）の集計です。「年齢、経験、能力を考慮のうえ」などと記載された求人や、月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が600万円以上の求人は1,677件で、6,754件の24.8%です。上限が1,000万円以上の求人は1,846件（27.3%）でした。勤務地は東京都が4,988件と全体の59.7%を占め、大阪府798件、愛知県548件、神奈川県427件、福岡県245件が続きます。東京都以外の求人でも、上限の中央値は東京都と同じ800万円でした。統計で見た平均年収は、<Link href="/knowledge/infra-engineer-nenshu/" className={link}>インフラエンジニアの平均年収</Link>で紹介しています。</p>

        <h2>インフラエンジニアの求人の働き方：在宅勤務の制度は73.4%</h2>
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
              {tagRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが8,352件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">在宅勤務の制度がある求人は73.4%ですが、インフラの仕事には、データセンターでの作業や障害時の出社が含まれることがあります。<strong>制度があることと、実際に在宅で働ける日数は別</strong>のため、応募前に出社の頻度と夜間・休日の対応の有無をエージェントへ確認してください。「業界未経験歓迎」は20.6%の求人に付いていますが、これは別の業界からの応募を歓迎する表示で、インフラの実務が未経験でもよいという意味とは限りません。</p>

        <h2>公的統計で見るインフラエンジニアの求人倍率</h2>
        <p className="mb-10">厚生労働省の統計には「インフラエンジニア」だけの区分がなく、インフラエンジニアはプログラマーなどと同じ「情報処理・通信技術者」に含まれます。この区分の有効求人倍率は1.49倍で、職業計の1.20倍を上回っています（令和8年10月・ハローワーク・常用・パートを除く）。ハローワークを通さない求人は含まれないため、転職エージェントの求人の状況とは一致しませんが、求職者1人あたりの求人が多い区分であることの目安になります。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>扱ってきた環境</strong>：オンプレミスかクラウドか、使ってきたOS・機器・クラウドサービスの名前と期間を伝えます。</li>
          <li><strong>担当した工程</strong>：設計・構築・運用保守のどこを担当したかで、紹介される求人と年収の幅が変わります。</li>
          <li><strong>働き方の条件</strong>：夜間・休日の対応、出社の頻度、客先常駐の可否など、譲れない条件を先に伝えると、紹介の精度が上がります。</li>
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
          <li><Link href="/knowledge/infra-engineer-nenshu/" className={link}>インフラエンジニアの平均年収</Link></li>
          <li><Link href="/industry/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントの評判と口コミの集計</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳は2027年1月2日、統計は同日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
