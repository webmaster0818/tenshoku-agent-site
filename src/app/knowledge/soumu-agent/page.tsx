import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/soumu-agent/" },
  title: "総務の転職エージェント｜3社の総務の公開求人数を公式サイトで確認・一般事務の有効求人倍率は0.29倍【2026年12月】",
  description:
    "総務の求人を扱う転職エージェント3社の公開求人数を、2026年12月31日に各社の公式サイトで確認しました。マイナビ転職エージェント1,298件、リクルートエージェント841件、MS Agent（人事・総務）2,563件です。総務の年収と求人倍率も厚生労働省の統計で掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "総務の転職エージェント：3社の公開求人数と総務の年収",
    description: "総務の公開求人数を3社の公式サイトで確認し、総務の年収・求人倍率を公的統計で掲載しています。",
  },
};

const CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const AGENTS = [
  { name: "MS Agent", company: "株式会社MS-Japan", jobs: "2,563件", note: "職種「人事・総務」の検索結果（総務だけの区分はありません）。ほかに非公開求人あり（件数の記載なし）", url: "https://www.jmsc.co.jp/entry/jinji_soumu/", review: "" },
  { name: "マイナビ転職エージェント", company: "株式会社マイナビ", jobs: "1,298件", note: "職種「総務」の公開求人数。別に非公開求人487件と表示", url: "https://mynavi-agent.jp/jobsearch/job3_0962140/result.php", review: "/review/mynavi/" },
  { name: "リクルートエージェント", company: "株式会社インディードリクルートパートナーズ", jobs: "841件", note: "職種「総務」の検索結果", url: "https://www.r-agent.com/job_search/oc-corporatestaff/omc-1033/", review: "/review/recruit-agent/" },
];

const faqData = [
  {
    q: "総務の求人が多い転職エージェントはどこですか？",
    a: "2026年12月31日に各社の公式サイトで検索したところ、総務の公開求人数はマイナビ転職エージェント1,298件、リクルートエージェント841件でした。MS Agentは人事と総務を合わせた区分で2,563件です。区分や数え方が各社で異なるため、件数は目安です。",
  },
  {
    q: "総務の転職は難しいですか？",
    a: "ハローワークの統計では、総務を含む一般事務従事者の有効求人倍率は0.29倍（2026年10月・常用・パートを除く）で、職業計の1.20倍を下回ります。求職者に対して求人が少ない職種のため、複数のサービスを併用して応募先を確保することをおすすめします。",
  },
  {
    q: "総務の平均年収はどのくらいですか？",
    a: "令和7年賃金構造基本統計調査では、総合事務員の月の給与（きまって支給する現金給与額）は35.65万円、年間賞与などは113.59万円で、当サイトの計算で年収は約541万円です。庶務・人事事務員は約525万円です。企業規模1,000人以上では総合事務員が約650万円、10〜99人では約420万円です。",
  },
  {
    q: "総務の経験がなくても応募できますか？",
    a: "未経験者を対象とする求人の割合は、統計や各社の検索結果からは分かりません。求人票の応募条件を確認してください。一般事務・営業事務などで社内の調整や備品・契約の管理を担当した経験は、総務の業務と関連づけて説明しやすくなります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "MS Agent 人事・総務の求人・転職情報", url: "https://www.jmsc.co.jp/entry/jinji_soumu/" },
  { label: "マイナビ転職エージェント 総務の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0962140/result.php" },
  { label: "リクルートエージェント 総務の転職・求人・中途採用情報", url: "https://www.r-agent.com/job_search/oc-corporatestaff/omc-1033/" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表 職種（小分類）・企業規模別", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表 職種（小分類）・年齢階級別", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）", url: "https://www.mhlw.go.jp/stf/newpage_77601.html" },
  { label: "同 参考統計表（参考統計表7-2 職業別・常用（除パート））", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "総務の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            総務の転職エージェント｜3社の総務の公開求人数と、総務の年収・求人倍率
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1,298件", l: "マイナビ転職エージェントの総務の公開求人" },
              { v: "841件", l: "リクルートエージェントの総務の求人" },
              { v: "0.29倍", l: "一般事務の有効求人倍率（令和8年10月）" },
              { v: "約541万円", l: "総合事務員の年収（令和7年・当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            総務の求人は、総合型の転職エージェントと、管理部門に特化した転職エージェントの両方が扱っています。各社の公式サイトで総務の求人を検索したところ、<strong>マイナビ転職エージェント1,298件、リクルートエージェント841件</strong>、管理部門特化のMS Agentは人事・総務を合わせて2,563件でした。総務を含む一般事務の有効求人倍率は0.29倍と低く、1社だけでは応募先が限られるため、総合型と特化型を併用する方法が考えられます。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数は{CHECKED}に各社の公式サイトで確認しました。年収と就職1件あたりの紹介件数は当サイトの計算です。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>総務の求人を扱う転職エージェント3社の公開求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス（運営会社）</th>
                <th className="p-3 text-right">求人数</th>
                <th className="p-3 text-left rounded-tr-lg">検索の区分</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a) => (
                <tr key={a.name} className="border-b border-gray-100">
                  <td className="p-3">
                    {a.review ? <Link href={a.review} className={link}>{a.name}</Link> : <strong>{a.name}</strong>}
                    <br />
                    <span className="text-xs text-text-muted">{a.company}</span>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{a.jobs}</td>
                  <td className="p-3 text-xs">
                    {a.note}（<a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:underline">検索結果</a>）
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}に各社の公式サイトで、勤務地などの条件を指定せずに検索した件数です。並びは件数の多い順です。MS Agentは総務だけの区分がないため、人事の求人も含みます。区分の決め方や、1つの求人を複数の職種に数えるかどうかは各社で異なるため、件数を単純には比べられません。求人数は日々変わります。</p>
        <p className="mb-10">
          dodaとJACリクルートメントも総務の求人を扱っていますが、今回は当サイトから公式サイトの検索結果を確認できなかったため、表には載せていません。法務を兼ねる総務の求人を探す場合は、<Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link>の各社の件数もあわせて確認できます。
        </p>

        <h2>求人倍率：総務を含む一般事務は0.29倍</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[400px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">一般事務従事者</th>
                <th className="p-3 text-right rounded-tr-lg">職業計</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人倍率</td><td className="p-3 text-right whitespace-nowrap">0.29倍</td><td className="p-3 text-right whitespace-nowrap">1.20倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人</td><td className="p-3 text-right whitespace-nowrap">75,059人</td><td className="p-3 text-right whitespace-nowrap">1,353,609人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求職者</td><td className="p-3 text-right whitespace-nowrap">255,509人</td><td className="p-3 text-right whitespace-nowrap">1,129,763人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">紹介件数</td><td className="p-3 text-right whitespace-nowrap">46,319件</td><td className="p-3 text-right whitespace-nowrap">172,189件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就職件数</td><td className="p-3 text-right whitespace-nowrap">6,510件</td><td className="p-3 text-right whitespace-nowrap">40,575件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就職1件あたりの紹介</td><td className="p-3 text-right whitespace-nowrap">7.1件</td><td className="p-3 text-right whitespace-nowrap">4.2件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値、{CHECKED}確認）。総務だけの区分はなく、一般事務従事者に含まれます。ハローワークを通じた求人・求職の統計で、転職エージェントの求人は含みません。就職1件あたりの紹介は、紹介件数÷就職件数で当サイトが計算しました。</p>
        <p className="mb-10">
          一般事務従事者は、求職者1人あたりの求人が0.29件で、職業計の約4分の1です。就職1件までの紹介も7.1件と、職業計の4.2件より多くなっています。この統計は事務職全般の数値で、経験者を求める総務の求人だけの倍率ではありませんが、<strong>応募先を多めに確保する必要がある職種</strong>であることは読み取れます。
        </p>

        <h2>総務の年収：総合事務員は約541万円、企業規模で約230万円の差</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className="p-3 text-right">総合事務員</th>
                <th className="p-3 text-right rounded-tr-lg">庶務・人事事務員</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">企業規模計（10人以上）</td><td className="p-3 text-right whitespace-nowrap">約541万円</td><td className="p-3 text-right whitespace-nowrap">約525万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1,000人以上</td><td className="p-3 text-right whitespace-nowrap">約650万円</td><td className="p-3 text-right whitespace-nowrap">約603万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">100〜999人</td><td className="p-3 text-right whitespace-nowrap">約504万円</td><td className="p-3 text-right whitespace-nowrap">約510万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">10〜99人</td><td className="p-3 text-right whitespace-nowrap">約420万円</td><td className="p-3 text-right whitespace-nowrap">約435万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢（企業規模計）</td><td className="p-3 text-right whitespace-nowrap">44.6歳</td><td className="p-3 text-right whitespace-nowrap">44.9歳</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表（一般労働者・男女計、{CHECKED}確認）。年収は、きまって支給する現金給与額（残業代を含む月の給与）×12か月＋年間賞与その他特別給与額で当サイトが計算した目安です。総務の業務は、統計の職種では主に総合事務員・庶務・人事事務員に分類されます。</p>
        <p className="mb-10">
          総合事務員の年収は、企業規模1,000人以上で約650万円、10〜99人で約420万円と、<strong>約230万円の差</strong>があります。差の多くは賞与で、年間賞与などは1,000人以上が155.02万円、10〜99人が67.88万円です。転職エージェントで求人を比べる際は、月給だけでなく賞与の実績も確認してください。
        </p>

        <h2>年齢別の月給（所定内給与）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[400px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">総合事務員</th>
                <th className="p-3 text-right rounded-tr-lg">庶務・人事事務員</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">25〜29歳</td><td className="p-3 text-right whitespace-nowrap">27.96万円</td><td className="p-3 text-right whitespace-nowrap">27.47万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">31.19万円</td><td className="p-3 text-right whitespace-nowrap">30.87万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">33.75万円</td><td className="p-3 text-right whitespace-nowrap">32.69万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">35.26万円</td><td className="p-3 text-right whitespace-nowrap">33.99万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">45〜49歳</td><td className="p-3 text-right whitespace-nowrap">35.45万円</td><td className="p-3 text-right whitespace-nowrap">33.69万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">50〜54歳</td><td className="p-3 text-right whitespace-nowrap">36.09万円</td><td className="p-3 text-right whitespace-nowrap">36.39万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表（一般労働者・男女計・企業規模10人以上、{CHECKED}確認）。所定内給与額は残業代と賞与を含みません。</p>
        <p className="mb-10">
          総合事務員の所定内給与は、25〜29歳の27.96万円から40〜44歳の35.26万円まで上がり、その後は50〜54歳まで36万円前後で推移します。30代後半以降は年齢による上がり幅が小さくなるため、転職では企業規模や賞与の水準による差の方が大きくなりやすいといえます。
        </p>

        <h2>総務の転職でエージェントに伝えておくこと</h2>
        <ul className="mb-10">
          <li><strong>担当した業務の範囲</strong>：総務は会社によって、庶務・備品管理、株主総会や取締役会の運営、契約・文書管理、施設管理、安全衛生などの範囲が大きく異なります。担当した業務を具体的に伝えると、求人を絞り込みやすくなります。</li>
          <li><strong>人事・法務との兼務</strong>：MS Agentのように人事と総務を同じ区分で扱うサービスもあります。人事・労務の求人も検討する場合は、検索の区分を広げて件数を確認してください（マイナビ転職エージェントの「総務／人事」の区分は、2026年12月31日時点で公開求人3,158件）。</li>
          <li><strong>企業規模の希望</strong>：上の統計のとおり、企業規模による年収の差が大きい職種です。少人数の総務で幅広い業務を担当するか、大企業の総務で特定の業務を担当するかで、求められる経験も変わります。</li>
          <li><strong>併用するサービスの数</strong>：一般事務の求人倍率が低いため、総合型1社と管理部門特化型1社など、区分の異なるサービスを組み合わせると応募先を確保しやすくなります。</li>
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
          <li><Link href="/knowledge/kouhou-agent/" className={link}>広報の転職エージェント（公開求人382件の集計）</Link></li>
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link></li>
          <li><Link href="/knowledge/keiri-keiken-asai-tenshoku/" className={link}>経理の経験が浅い人の転職</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントはどんな転職エージェント？</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
