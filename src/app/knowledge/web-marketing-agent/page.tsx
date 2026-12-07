import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/web-marketing-agent/" },
  title: "Webマーケティングの転職エージェント｜マーケティング職の求人を扱う5社の公開件数・許可番号を公式サイトで確認【2026年12月】",
  description:
    "Webマーケティング職への転職で使える転職エージェント5社（マスメディアン・Be Marketer Career・デジレカ・ギークリー・マイナビ転職クリエイターエージェント）を、公式サイトに表示されたマーケティング職の求人件数（2026年12月7日確認）と厚生労働省のデータで比較しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Webマーケティングの転職エージェント｜5社の公開件数と許可番号",
    description: "マーケティング職の求人を扱う転職エージェント5社を、公式サイトの求人件数と厚生労働省のデータで比較しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";

// 各社公式サイト（2026年12月7日確認）
const AGENTS = [
  {
    name: "マスメディアン",
    href: "/review/massmedian/",
    kind: "マーケティング・クリエイティブ職特化",
    count: "マーケティング担当 616件・デジタル広告運用 361件・Web・デジタル 476件（求人検索の「全 N 件」の表示）",
    note: "「マーケティング・クリエイティブ職種に強みを持つ転職エージェント」。宣伝会議グループ",
    permit: "13-ユ-040475",
  },
  {
    name: "Be Marketer Career",
    href: "/review/be-marketer-career/",
    kind: "マーケター特化",
    count: "マーケティング職の求人票 1,800件（事業会社・広告代理店・2026年10月現在の公式表記）",
    note: "「マーケターのための転職エージェント」。求人は「事業会社と広告代理店ほぼ半々」",
    permit: "13-ユ-320110",
  },
  {
    name: "デジレカ",
    href: "/review/digireka/",
    kind: "デジタルマーケティング領域特化",
    count: "求人件数の公表なし",
    note: "運営の株式会社マルニを「デジタルマーケティング領域専門の転職エージェント」と説明",
    permit: "13-ユ-312608",
  },
  {
    name: "ギークリー",
    href: "/review/geekly/",
    kind: "IT・Web・ゲーム業界特化",
    count: "職種「マーケティング・企画」1,709件（全体 36,273件・求人検索の表示）",
    note: "「マーケティング・企画」の下に「Webマーケティング・広告運用・企画」の区分あり",
    permit: "13-ユ-305272",
  },
  {
    name: "マイナビ転職クリエイターエージェント",
    href: "/review/mynavi-creator/",
    kind: "Web・ゲーム・IT業界特化",
    count: "Webマーケティング 公開1,349件・非公開279件／広告宣伝 公開607件・非公開174件（マイナビ転職エージェントの求人検索）",
    note: "公式サイトの名称は「マイナビ転職クリエイターエージェント」（旧マイナビクリエイター）",
    permit: "13-ユ-080554（株式会社マイナビ）",
  },
];

// 厚生労働省 人材サービス総合サイト（令和8年11月1日現在の掲載）就職者＝4か月以上の有期および無期・離職者＝無期雇用のうち6か月以内
const MHLW = [
  { name: "マスメディアン", y6: "1,150人（うち無期980人）", q6: "60人（離職が判明せず558人）", y7: "993人（うち無期871人）" },
  { name: "ギークリー", y6: "3,569人", q6: "99人", y7: "4,348人（6か月以内の離職133人）" },
];

// 厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）第1表（産業計・男女計）きまって支給する現金給与額・年間賞与その他特別給与額（千円）
const WAGE = [
  { k: "企画事務員", size: "企業規模計（10人以上）", age: 43.0, kimatte: 464.5, bonus: 1794.1 },
  { k: "企画事務員", size: "1,000人以上", age: 44.3, kimatte: 508.5, bonus: 2328.9 },
  { k: "企画事務員", size: "100〜999人", age: 41.3, kimatte: 425.7, bonus: 1199.5 },
  { k: "企画事務員", size: "10〜99人", age: 41.8, kimatte: 387.0, bonus: 1114.5 },
  { k: "その他の営業職業従事者", size: "企業規模計（10人以上）", age: 42.4, kimatte: 426.1, bonus: 1493.8 },
];
const annual = (k: number, b: number) => `約${((k * 12 + b) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "Webマーケティングの転職エージェントはどこがおすすめですか？",
    a: `当サイトでは、出典のない口コミや評価点による順位付けはしていません。${CHECKED}時点で公式サイトに件数が表示されていたのは、マスメディアン（マーケティング担当616件）、Be Marketer Career（マーケティング職の求人票1,800件・2026年10月現在）、ギークリー（マーケティング・企画1,709件）、マイナビ転職クリエイターエージェント（Webマーケティング公開1,349件）です。事業会社か広告代理店か、IT業界に絞るかで比べる会社が変わります。`,
  },
  {
    q: "未経験からWebマーケティング職を目指す場合も転職エージェントを使えますか？",
    a: "使えます。ただし求人ごとに必要な経験は異なり、経験者を対象とする求人が中心の会社もあります。デジレカの公式サイトは、デジタルマーケティング業界の未経験者にも向けた情報を発信していると説明しています。登録時に、未経験でも応募できる求人がどの程度あるかを担当者に確認するとよいでしょう。",
  },
  {
    q: "転職エージェントの利用は無料ですか？",
    a: "このページの5社はいずれも求職者の利用料を無料としています。マスメディアンのよくある質問では「転職支援サービスはすべて無料です」、ギークリーは「転職が決まるまでの一切のサービスはすべて無料です」と記載しています。転職エージェントは採用した企業から紹介手数料を受け取る仕組みです。",
  },
  {
    q: "求人件数はどのくらい信頼できますか？",
    a: "件数は各社の求人検索に表示された数で、数え方（公開求人だけか、非公開を含むか、職種の分け方）は会社ごとに異なります。同じ求人が複数の転職エージェントに掲載されることもあるため、件数は会社の得意分野を知る目安として使い、実際に紹介される求人は登録後に確認する必要があります。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "マスメディアン 公式サイト（トップ・よくある質問）", url: "https://www.massmedian.co.jp/" },
  { label: "マスメディアン 求人検索（マーケティング担当）", url: "https://www.massmedian.co.jp/search/o_9103/" },
  { label: "マスメディアン 求人検索（デジタル広告運用）", url: "https://www.massmedian.co.jp/search/o_3203/" },
  { label: "マスメディアン 会社概要（許可番号）", url: "https://www.massmedian.co.jp/company/" },
  { label: "Be Marketer Career 公式サイト（求人票数・登録者数）", url: "https://be-marketer.com/career" },
  { label: "リフリード株式会社 特定商取引法に基づく表記（許可番号）", url: "https://be-marketer.com/law" },
  { label: "デジレカ デジレカとは・運営会社", url: "https://digireka.jp/about/" },
  { label: "ギークリー 公式サイト（求人検索の件数）", url: "https://www.geekly.co.jp/" },
  { label: "株式会社ギークリー 会社概要（許可番号）", url: "https://corp.geekly.co.jp/corporate/overview/" },
  { label: "マイナビ転職エージェント 求人検索（Webマーケティング）", url: "https://mynavi-agent.jp/jobsearch/job3_0959130/result.php" },
  { label: "マイナビ転職クリエイターエージェント 公式サイト", url: "https://mynavi-creator.jp/" },
  { label: "株式会社マイナビ 会社概要（許可番号）", url: "https://www.mynavi.jp/company/overview/" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 職種（小分類）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "Webマーケティングの転職エージェント" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Webマーケティングの転職エージェント｜マーケティング職の求人を扱う5社の公開件数・許可番号を公式サイトで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "5社", l: "マーケティング職の求人を扱う転職エージェント（このページで比較）" },
              { v: "1,800件", l: "Be Marketer Career のマーケティング職の求人票（2026年10月現在）" },
              { v: "1,709件", l: "ギークリーの職種「マーケティング・企画」の求人" },
              { v: "無料", l: "5社とも求職者の利用料（各社公式サイト）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            Webマーケティング職の求人は、<strong>マーケティング職に特化した転職エージェント（マスメディアン・Be Marketer Career・デジレカ）と、IT・Web業界に特化した転職エージェント（ギークリー・マイナビ転職クリエイターエージェント）</strong>の両方で扱われています。
            {CHECKED}時点の公式サイトの表示では、マスメディアンの「マーケティング担当」が616件、ギークリーの「マーケティング・企画」が1,709件、マイナビ転職エージェントの「Webマーケティング」が公開1,349件でした。
            事業会社のマーケティング部門を目指すか、広告代理店・IT企業を目指すかで、比べる会社を選ぶとよいでしょう。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の公式サイト・厚生労働省の人材サービス総合サイト・賃金構造基本統計調査は、いずれも{CHECKED}に確認しました。求人件数は日々変わります。当サイトでは口コミ・評価点の創作や順位付けはしていません。
          </p>
        </div>

        <h2>Webマーケティングの求人を扱う転職エージェント5社の比較</h2>
        <div className="space-y-4 mb-4">
          {AGENTS.map((x) => (
            <div key={x.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">
                <Link href={x.href} className={link}>{x.name}</Link>
                <span className="ml-2 text-xs font-normal text-text-muted">{x.kind}</span>
              </h3>
              <dl className="text-sm text-text-secondary space-y-1">
                <div><dt className="inline font-bold">マーケティング職の求人：</dt><dd className="inline">{x.count}</dd></div>
                <div><dt className="inline font-bold">特徴（公式の説明）：</dt><dd className="inline">{x.note}</dd></div>
                <div><dt className="inline font-bold">有料職業紹介事業 許可番号：</dt><dd className="inline">{x.permit}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※各社の公式サイト・求人検索の表示（{CHECKED}確認）。Be Marketer Career の件数は公式サイトに記載された2026年10月現在の数です。件数の数え方は会社ごとに異なるため、単純な比較はできません。リクルートエージェントにも「Web/デジタルマーケティング」の区分がありますが、件数が「N件以上」の表示で上限があるように見えるため、このページでは比較に入れていません。
        </p>

        <h2>厚生労働省のデータで見る就職者数</h2>
        <p>
          有料職業紹介事業者は、紹介で就職した人の数と、そのうち無期雇用で6か月以内に離職した人の数を、厚生労働省の人材サービス総合サイトで公開しています。マーケティング職以外の就職者も含む会社全体の数です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">令和6年度 就職者数</th>
                <th className="p-3 text-left">令和6年度 6か月以内の離職者</th>
                <th className="p-3 text-left rounded-tr-lg">令和7年度 就職者数</th>
              </tr>
            </thead>
            <tbody>
              {MHLW.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.name}</td>
                  <td className="p-3">{x.y6}</td>
                  <td className="p-3">{x.q6}</td>
                  <td className="p-3">{x.y7}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※厚生労働省 人材サービス総合サイト（令和8年11月1日現在の掲載・{CHECKED}確認）。マスメディアンの令和7年度の離職者数は「-」の表示です。デジレカ（株式会社マルニ）は掲載が「-」、Be Marketer Career（リフリード株式会社）は許可日が令和8年10月1日のため実績の掲載がありません。マイナビは会社全体の数で、クリエイター向けサービスだけの数ではないため掲載していません。
        </p>

        <h2>Webマーケティング職の年収の目安</h2>
        <p className="mb-4">
          賃金構造基本統計調査には「Webマーケティング」だけを集計した職種はありません。マーケティングの仕事は、勤務先や仕事内容によって企画の事務職・営業職などに分類されるため、参考として「企画事務員」と「その他の営業職業従事者」の値を示します。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">企業規模</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">月の給与</th>
                <th className="p-3 text-right">年間賞与等</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k + x.size} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3">{x.size}</td>
                  <td className="p-3 text-right">{x.age}歳</td>
                  <td className="p-3 text-right">{x.kimatte.toFixed(1)}千円</td>
                  <td className="p-3 text-right">{x.bonus.toFixed(1)}千円</td>
                  <td className="p-3 text-right font-bold">{annual(x.kimatte, x.bonus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」一般労働者 職種（小分類）第1表（産業計・男女計・{CHECKED}確認）。月の給与は「きまって支給する現金給与額」（残業代などを含む）。年収の目安は「月の給与×12＋年間賞与その他特別給与額」で当サイトが計算したものです。
        </p>
        <p className="mb-10">
          企画事務員の年収の目安は約736.8万円で、企業規模1,000人以上では約843.1万円、10〜99人では約575.9万円と、企業規模による差が大きくなっています（当サイト計算）。
          事業会社のマーケティング職に応募する場合は、企業規模と賞与の水準も比べて、提示された年収が相場と比べてどの位置にあるかを確認するとよいでしょう。
        </p>

        <h2>Webマーケティングの転職でエージェントを選ぶときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "事業会社と広告代理店のどちらの求人が多いか", d: "Be Marketer Career は求人を「事業会社と広告代理店ほぼ半々」と説明しています。マスメディアンは宣伝会議グループで、広告・クリエイティブ領域の求人も扱っています。目指す働き方に合わせて、どちらの求人が多い会社かを確認します。" },
            { t: "職種の区分がどこまで細かいか", d: "広告運用・SEO・CRM・データ分析など、Webマーケティングの中でも仕事は分かれています。マスメディアンは「デジタル広告運用」、ギークリーは「Webマーケティング・広告運用・企画」の区分があり、希望の職種に絞って件数を確認できます。" },
            { t: "許可番号と厚生労働省の掲載", d: "有料職業紹介事業の許可番号は、厚生労働省の人材サービス総合サイトで検索できます。就職者数や6か月以内の離職者数も確認でき、会社の規模を知る手がかりになります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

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
          <li><Link href="/knowledge/designer-agent/" className={link}>デザイナーの転職エージェント</Link></li>
          <li><Link href="/review/massmedian/" className={link}>マスメディアンの評判</Link></li>
          <li><Link href="/review/be-marketer-career/" className={link}>Be Marketer Careerの評判</Link></li>
          <li><Link href="/review/digireka/" className={link}>デジレカの評判</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/knowledge/dentsu-dai2-shinsotsu/" className={link}>電通に第二新卒で入れるか</Link></li>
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
