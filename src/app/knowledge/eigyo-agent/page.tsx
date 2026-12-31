import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/eigyo-agent/" },
  title: "営業職の転職エージェント｜マイナビ転職エージェントの営業求人39,690件を11分野で集計・営業の有効求人倍率は2.17倍【2027年1月】",
  description:
    "営業職の求人を扱う転職エージェント3社の求人数を、2027年1月1日に各社の公式サイトで確認しました。マイナビ転職エージェントの営業職の公開求人39,690件を、工業製品・不動産・IT営業など11分野別に集計しています。営業職の年収と求人倍率も厚生労働省の統計で掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "営業職の転職エージェント：3社の求人数と分野別の営業求人",
    description: "営業職の求人数を3社の公式サイトで確認し、分野別の件数と営業職の年収・求人倍率を公的統計で掲載しています。",
  },
};

const CHECKED = "2027年1月1日";
const STAT_CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const AGENTS = [
  { name: "マイナビ転職エージェント", company: "株式会社マイナビ", jobs: "39,690件", note: "職種「営業職」の公開求人数。別に非公開求人8,432件と表示", url: "https://mynavi-agent.jp/jobsearch/job1_03/result.php", review: "/review/mynavi/" },
  { name: "hape Agent", company: "株式会社hape", jobs: "25,000件超", note: "営業職特化。公式トップの表示（別の箇所に「常時16000件以上のアクティブな求人案件」との記載もあり）", url: "https://agent.hape.co.jp/", review: "/review/hape-agent/" },
  { name: "リクルートエージェント", company: "株式会社インディードリクルートパートナーズ", jobs: "1,000件以上", note: "職種「営業」の検索結果。検索画面の表示が「1000件以上」までのため、正確な件数は分かりません", url: "https://www.r-agent.com/job_search/oc-selling/", review: "/review/recruit-agent/" },
];

const MYNAVI_SUB = [
  { name: "工業製品営業", open: "10,802件", closed: "2,514件", code: "0332" },
  { name: "不動産営業・不動産仲介", open: "8,176件", closed: "1,996件", code: "0325" },
  { name: "コンシューマ向け製品営業", open: "7,074件", closed: "1,322件", code: "0333" },
  { name: "その他（営業職）", open: "6,746件", closed: "895件", code: "0328" },
  { name: "金融・保険営業", open: "6,163件", closed: "406件", code: "0331" },
  { name: "カスタマーサクセス・インサイドセールス", open: "5,914件", closed: "608件", code: "0336" },
  { name: "IT営業", open: "5,468件", closed: "1,152件", code: "0329" },
  { name: "人材営業", open: "2,786件", closed: "534件", code: "0334" },
  { name: "広告・メディア営業", open: "2,053件", closed: "539件", code: "0330" },
  { name: "医療系営業", open: "1,615件", closed: "272件", code: "0326" },
  { name: "海外営業", open: "841件", closed: "216件", code: "0335" },
];

const faqData = [
  {
    q: "営業職の求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に各社の公式サイトで確認したところ、マイナビ転職エージェントの営業職の公開求人は39,690件、営業職特化のhape Agentは公式サイトで求人数25,000件超と表示していました。リクルートエージェントは検索結果の表示が「1000件以上」までのため、正確な件数は確認できませんでした。数え方が各社で異なるため、件数は目安です。",
  },
  {
    q: "営業職の転職は難しいですか？",
    a: "ハローワークの統計では、営業職業従事者の有効求人倍率は2.17倍（2026年10月・常用・パートを除く）で、職業計の1.20倍を上回ります。求職者に対して求人が多い職種です。ただし、就職1件までの紹介件数は7.8件と職業計の4.2件より多く、応募から採用までの件数は多めに見込む必要があります。",
  },
  {
    q: "営業職の平均年収はどのくらいですか？",
    a: "令和7年賃金構造基本統計調査では、最も人数の多い「その他の営業職業従事者」の年収は当サイトの計算で約661万円です。金融営業は約674万円、機械器具・通信・システム営業は約659万円、自動車営業は約586万円、保険営業は約541万円です。",
  },
  {
    q: "未経験から営業職を目指す場合もエージェントは使えますか？",
    a: "各社とも営業職の求人に未経験者向けの求人を含めていますが、営業職の求人全体に占める割合は公式サイトの表示からは分かりません。未経験からの営業職の注意点は、当サイトの「未経験で営業はやめとけ？」のページで統計をもとに整理しています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 営業職の求人", url: "https://mynavi-agent.jp/jobsearch/job1_03/result.php" },
  { label: "hape Agent 公式サイト", url: "https://agent.hape.co.jp/" },
  { label: "リクルートエージェント 営業の転職・求人・中途採用情報", url: "https://www.r-agent.com/job_search/oc-selling/" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表 職種（小分類）、性別（企業規模別）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表 職種（小分類）、年齢階級別", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）", url: "https://www.mhlw.go.jp/stf/newpage_77601.html" },
  { label: "同 参考統計表（参考統計表7-2 職業別・常用（除パート））", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "営業職の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            営業職の転職エージェント｜3社の営業求人数と、分野別の件数・営業職の年収
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "39,690件", l: "マイナビ転職エージェントの営業職の公開求人" },
              { v: "10,802件", l: "うち工業製品営業（11分野で最多）" },
              { v: "2.17倍", l: "営業職の有効求人倍率（令和8年10月）" },
              { v: "約661万円", l: "その他の営業職業従事者の年収（令和7年・当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            営業職の求人は、総合型の転職エージェントと営業職特化の転職エージェントの両方が扱っています。各社の公式サイトで確認したところ、<strong>マイナビ転職エージェントの営業職の公開求人は39,690件</strong>、営業職特化のhape Agentは求人数25,000件超と表示していました。営業職の有効求人倍率は2.17倍で、求人の多い職種です。ただし分野によって件数に差があり、マイナビ転職エージェントでは工業製品営業が10,802件、海外営業が841件でした。希望する分野の件数が多いサービスを選ぶことをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数は{CHECKED}に各社の公式サイトで確認しました。年収と就職1件あたりの紹介件数は当サイトの計算です。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>営業職の求人を扱う転職エージェント3社の求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス（運営会社）</th>
                <th className="p-3 text-right">求人数</th>
                <th className="p-3 text-left rounded-tr-lg">表示の内容</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a) => (
                <tr key={a.name} className="border-b border-gray-100">
                  <td className="p-3">
                    <Link href={a.review} className={link}>{a.name}</Link>
                    <br />
                    <span className="text-xs text-text-muted">{a.company}</span>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{a.jobs}</td>
                  <td className="p-3 text-xs">
                    {a.note}（<a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:underline">公式サイト</a>）
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}に各社の公式サイトで、勤務地などの条件を指定せずに確認した件数です。マイナビ転職エージェントとリクルートエージェントは職種で検索した結果、hape Agentは公式サイトのトップページの表示です。数え方や対象（営業職以外の求人を含むかどうか）は各社で異なるため、件数を単純には比べられません。求人数は日々変わります。</p>
        <p className="mb-10">
          dodaとJACリクルートメントも営業職の求人を扱っていますが、今回は当サイトから公式サイトの検索結果を確認できなかったため、表には載せていません。IT・通信製品の営業に絞って探す場合は、<Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link>で各社の件数を確認できます。
        </p>

        <h2>分野別の営業求人：工業製品営業が10,802件で最多</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[480px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">分野（マイナビ転職エージェントの区分）</th>
                <th className="p-3 text-right">公開求人</th>
                <th className="p-3 text-right rounded-tr-lg">非公開求人</th>
              </tr>
            </thead>
            <tbody>
              {MYNAVI_SUB.map((x) => (
                <tr key={x.code} className="border-b border-gray-100">
                  <td className="p-3">
                    <a href={`https://mynavi-agent.jp/jobsearch/job2_${x.code}/result.php`} target="_blank" rel="noopener noreferrer" className="hover:underline">{x.name}</a>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{x.open}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.closed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}にマイナビ転職エージェントの公式サイトで、営業職の11分野それぞれの検索結果を確認した件数です。並びは公開求人の多い順です。1つの求人が複数の分野に数えられるため、11分野の合計（公開求人57,638件）は営業職全体の39,690件と一致しません。</p>
        <p className="mb-10">
          公開求人は工業製品営業（10,802件）と不動産営業・不動産仲介（8,176件）が多く、この2分野で営業職全体の約半数に当たる件数があります。一方、海外営業は841件、医療系営業は1,615件で、<strong>分野によって件数に10倍以上の差</strong>があります。件数の少ない分野を希望する場合は、総合型1社に加えて、その分野に特化したサービスもあわせて確認すると応募先を確保しやすくなります。
        </p>

        <h2>求人倍率：営業職は2.17倍、就職1件までの紹介は7.8件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[400px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">営業職業従事者</th>
                <th className="p-3 text-right rounded-tr-lg">職業計</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人倍率</td><td className="p-3 text-right whitespace-nowrap">2.17倍</td><td className="p-3 text-right whitespace-nowrap">1.20倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人</td><td className="p-3 text-right whitespace-nowrap">69,328人</td><td className="p-3 text-right whitespace-nowrap">1,353,609人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求職者</td><td className="p-3 text-right whitespace-nowrap">31,973人</td><td className="p-3 text-right whitespace-nowrap">1,129,763人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">紹介件数</td><td className="p-3 text-right whitespace-nowrap">7,444件</td><td className="p-3 text-right whitespace-nowrap">172,189件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就職件数</td><td className="p-3 text-right whitespace-nowrap">957件</td><td className="p-3 text-right whitespace-nowrap">40,575件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就職1件あたりの紹介</td><td className="p-3 text-right whitespace-nowrap">7.8件</td><td className="p-3 text-right whitespace-nowrap">4.2件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値、{STAT_CHECKED}確認）。ハローワークを通じた求人・求職の統計で、転職エージェントの求人は含みません。就職1件あたりの紹介は、紹介件数÷就職件数で当サイトが計算しました。</p>
        <p className="mb-10">
          営業職業従事者の有効求人倍率は2.17倍で、求職者1人あたりの求人は職業計の約1.8倍です。一方で、就職1件までの紹介は7.8件と職業計の4.2件より多くなっています。求人は多いものの、紹介を受けても就職に至らない割合が高いことが読み取れます。この統計はハローワークの数値ですが、<strong>応募先の数を多めに見込んで、分野や条件を絞り込む</strong>ことが必要な職種といえます。
        </p>

        <h2>営業職の年収：分野で約130万円の差</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（統計の区分）</th>
                <th className="p-3 text-right">年収（企業規模計）</th>
                <th className="p-3 text-right">1,000人以上</th>
                <th className="p-3 text-right rounded-tr-lg">平均年齢</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">金融営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">約674万円</td><td className="p-3 text-right whitespace-nowrap">約694万円</td><td className="p-3 text-right whitespace-nowrap">37.1歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">その他の営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">約661万円</td><td className="p-3 text-right whitespace-nowrap">約783万円</td><td className="p-3 text-right whitespace-nowrap">42.4歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">機械器具・通信・システム営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">約659万円</td><td className="p-3 text-right whitespace-nowrap">約745万円</td><td className="p-3 text-right whitespace-nowrap">42.2歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">自動車営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">約586万円</td><td className="p-3 text-right whitespace-nowrap">約634万円</td><td className="p-3 text-right whitespace-nowrap">39.9歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">保険営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">約541万円</td><td className="p-3 text-right whitespace-nowrap">約534万円</td><td className="p-3 text-right whitespace-nowrap">46.8歳</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表（一般労働者・男女計、{STAT_CHECKED}確認）。年収は、きまって支給する現金給与額（残業代を含む月の給与）×12か月＋年間賞与その他特別給与額で当サイトが計算した目安です。「その他の営業職業従事者」は、金融・保険・自動車・機械器具などに当たらない営業職で、営業職の区分の中で最も人数が多い職種です（労働者数の推計90.7万人）。</p>
        <p className="mb-10">
          営業職の年収は、金融営業の約674万円から保険営業の約541万円まで、<strong>分野によって約130万円の差</strong>があります。企業規模による差も大きく、その他の営業職業従事者では1,000人以上が約783万円、10〜99人が約552万円です。転職エージェントで求人を比べる際は、分野と企業規模をあわせて確認してください。
        </p>

        <h2>年齢別の年収（その他の営業職業従事者）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[400px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">所定内給与（月）</th>
                <th className="p-3 text-right rounded-tr-lg">年収（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">25〜29歳</td><td className="p-3 text-right whitespace-nowrap">31.36万円</td><td className="p-3 text-right whitespace-nowrap">約513万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">35.24万円</td><td className="p-3 text-right whitespace-nowrap">約597万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">38.81万円</td><td className="p-3 text-right whitespace-nowrap">約647万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">43.38万円</td><td className="p-3 text-right whitespace-nowrap">約720万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">45〜49歳</td><td className="p-3 text-right whitespace-nowrap">46.06万円</td><td className="p-3 text-right whitespace-nowrap">約745万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">50〜54歳</td><td className="p-3 text-right whitespace-nowrap">48.51万円</td><td className="p-3 text-right whitespace-nowrap">約830万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表（一般労働者・男女計・企業規模10人以上、{STAT_CHECKED}確認）。所定内給与額は残業代と賞与を含みません。年収は上の表と同じ方法で当サイトが計算した目安です。</p>
        <p className="mb-10">
          その他の営業職業従事者の年収は、25〜29歳の約513万円から50〜54歳の約830万円まで、年齢とともに上がります。30代後半から40代前半にかけて約73万円上がっており、この年代での転職では、管理職候補や大手企業の求人かどうかで提示される年収が変わりやすいといえます。
        </p>

        <h2>営業職の転職でエージェントに伝えておくこと</h2>
        <ul className="mb-10">
          <li><strong>営業の分野と商材</strong>：上の表のとおり、分野によって求人数も年収も異なります。これまで扱った商材（工業製品・IT・不動産・金融など）と、次に希望する分野を具体的に伝えると、求人を絞り込みやすくなります。</li>
          <li><strong>法人営業か個人営業か</strong>：同じ分野でも、法人向けか個人向けかで営業の進め方が異なります。個人宅への訪問を含む営業を検討する場合は、<Link href="/knowledge/houmon-eigyo-kotsu/" className={link}>訪問営業のルール</Link>も確認しておくと安心です。</li>
          <li><strong>実績の数値</strong>：達成率・担当社数・売上などの数値を職務経歴書に書いておくと、エージェントが企業に推薦しやすくなります。</li>
          <li><strong>インサイドセールス・カスタマーサクセスも含めるか</strong>：マイナビ転職エージェントではこの分野だけで公開求人5,914件があります。訪問を伴わない営業職も検討する場合は、希望に含めるかどうかを伝えてください。</li>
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
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけ？</Link></li>
          <li><Link href="/knowledge/keiri-kara-eigyo-tenshoku/" className={link}>経理から営業への転職</Link></li>
          <li><Link href="/review/hape-agent/" className={link}>hape Agentはどんな転職エージェント？</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントはどんな転職エージェント？</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人数は{CHECKED}、統計は{STAT_CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
