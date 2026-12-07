import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/designer-agent/" },
  title: "デザイナーの転職エージェント｜デザイナー求人を扱う4社の公開件数を公式サイトで確認・有効求人倍率は0.15倍【2026年12月】",
  description:
    "デザイナーの転職で使える転職エージェント4社を、公式サイトに表示されたデザイナー職の求人件数（2026年12月7日確認）で比較しました。デザイナー等の有効求人倍率0.15倍と、賃金構造基本統計調査による年収の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デザイナーの転職エージェント｜4社の公開件数と年収の目安",
    description: "デザイナー求人を扱う転職エージェント4社の公式情報と、厚生労働省の統計によるデザイナーの年収・求人倍率を掲載しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";

const AGENTS = [
  {
    name: "マイナビ転職クリエイターエージェント",
    href: "/review/mynavi-creator/",
    kind: "Web・ゲーム・IT業界特化",
    count: "Webデザイナー 公開330件・非公開73件／UI・UXデザイナー 公開317件・非公開80件／グラフィックデザイナー・イラストレーター 公開190件・非公開65件（マイナビ転職エージェントの求人検索）",
    note: "公式サイトの名称は「マイナビ転職クリエイターエージェント」（旧マイナビクリエイター）。求人検索はマイナビ転職エージェントと共通",
    permit: "13-ユ-080554（株式会社マイナビ）",
  },
  {
    name: "マスメディアン",
    href: "/review/massmedian/",
    kind: "マーケティング・クリエイティブ職特化",
    count: "グラフィックデザイナー 210件・UIデザイナー・Webデザイナー 169件・インハウスデザイナー 156件（クリエイティブ全体 1,175件・求人検索の「全 N 件」の表示）",
    note: "「マーケティング・クリエイティブ職種に強みを持つ転職エージェント」。広告制作会社・事業会社のインハウスの求人を区分して検索できる",
    permit: "13-ユ-040475",
  },
  {
    name: "ギークリー",
    href: "/review/geekly/",
    kind: "IT・Web・ゲーム業界特化",
    count: "職種「Web・PdM・クリエイティブ」2,119件（Webデザイナーを含む区分・全体 36,273件・求人検索の表示）",
    note: "IT・Web・ゲーム業界の求人に特化。デザイナー単独の件数は表示されない",
    permit: "13-ユ-305272",
  },
  {
    name: "HIGH-FIVE（ハイファイブ）",
    href: "/review/highfive/",
    kind: "デザイナー・クリエイター特化",
    count: "求人一覧の該当求人 693件（デザイナー以外のクリエイター職を含む全職種の公開求人）",
    note: "「IT・Web・エンタメ業界のデザイナー・クリエイターに特化した転職エージェント」。運営は東証プライム上場の株式会社クリーク・アンド・リバー社",
    permit: "13-ユ-040294（株式会社クリーク・アンド・リバー社）",
  },
];

// 厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）第1表「デザイナー」（産業計）きまって支給する現金給与額・年間賞与その他特別給与額（千円）
const WAGE = [
  { k: "男女計・企業規模計（10人以上）", age: 39.1, kimatte: 375.6, bonus: 888.6 },
  { k: "男女計・1,000人以上", age: 39.4, kimatte: 473.0, bonus: 1631.7 },
  { k: "男女計・100〜999人", age: 38.8, kimatte: 381.2, bonus: 945.4 },
  { k: "男女計・10〜99人", age: 39.5, kimatte: 342.1, bonus: 617.8 },
  { k: "男性・企業規模計", age: 41.3, kimatte: 415.9, bonus: 1023.8 },
  { k: "女性・企業規模計", age: 37.6, kimatte: 346.4, bonus: 790.6 },
];
const annual = (k: number, b: number) => `約${((k * 12 + b) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "デザイナーの転職エージェントはどこがおすすめですか？",
    a: `当サイトでは、出典のない口コミや評価点による順位付けはしていません。${CHECKED}時点で、マイナビ転職エージェントの求人検索ではWebデザイナーが公開330件、マスメディアンではグラフィックデザイナーが210件表示されていました。Web・UIの求人を探すならIT・Web業界に強い会社、広告・グラフィックの求人を探すならクリエイティブ職に強い会社と、目指す分野で比べるとよいでしょう。`,
  },
  {
    q: "デザイナーの求人は少ないのですか？",
    a: "ハローワークの統計では、令和8年10月の「美術家，デザイナー，写真家，映像撮影者」の有効求人倍率は0.15倍（パートタイムを含む常用）で、職業計の1.09倍を大きく下回っています。ハローワークに出される求人の統計で、転職エージェントの求人は含まれませんが、求職者に対して求人が少ない職種であることがわかります。",
  },
  {
    q: "デザイナーの平均年収はどのくらいですか？",
    a: "令和7年 賃金構造基本統計調査の「デザイナー」（男女計・企業規模10人以上）は、平均年齢39.1歳、きまって支給する現金給与額375.6千円、年間賞与その他特別給与額888.6千円で、年収の目安は約539.6万円です（当サイト計算）。企業規模1,000人以上では約730.8万円、10〜99人では約472.3万円でした。",
  },
  {
    q: "ポートフォリオは必要ですか？",
    a: "デザイナー職の選考では、作品の提出を求める企業が多くあります。たとえば任天堂のキャリア採用では、職種により作品選考を行うと案内されています。転職エージェントに登録する際も、ポートフォリオの準備状況を担当者に伝え、応募先に合わせた見せ方の相談をするとよいでしょう。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "マイナビ転職エージェント 求人検索（Webデザイナー）", url: "https://mynavi-agent.jp/jobsearch/job3_0855113/result.php" },
  { label: "マイナビ転職エージェント 求人検索（UI・UXデザイナー）", url: "https://mynavi-agent.jp/jobsearch/job3_0855115/result.php" },
  { label: "マイナビ転職エージェント 求人検索（グラフィックデザイナー・イラストレーター）", url: "https://mynavi-agent.jp/jobsearch/job3_0856119/result.php" },
  { label: "マイナビ転職クリエイターエージェント 公式サイト・よくある質問", url: "https://mynavi-creator.jp/faq/" },
  { label: "株式会社マイナビ 会社概要（許可番号）", url: "https://www.mynavi.jp/company/overview/" },
  { label: "マスメディアン 求人検索（グラフィックデザイナー）", url: "https://www.massmedian.co.jp/search/o_2602/" },
  { label: "マスメディアン 求人検索（UIデザイナー・Webデザイナー）", url: "https://www.massmedian.co.jp/search/o_3306/" },
  { label: "マスメディアン 求人検索（インハウスデザイナー）", url: "https://www.massmedian.co.jp/search/o_9204/" },
  { label: "マスメディアン 会社概要（許可番号）", url: "https://www.massmedian.co.jp/company/" },
  { label: "ギークリー 公式サイト（求人検索の件数）", url: "https://www.geekly.co.jp/" },
  { label: "株式会社ギークリー 会社概要（許可番号）", url: "https://corp.geekly.co.jp/corporate/overview/" },
  { label: "HIGH-FIVE よくある質問", url: "https://high-five.careers/faq/" },
  { label: "HIGH-FIVE 求人一覧（該当求人数）", url: "https://high-five.careers/job-list/" },
  { label: "HIGH-FIVE 運営会社（許可番号）", url: "https://high-five.careers/company/" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 職種（小分類）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "e-Stat 一般職業紹介状況 長期時系列表21 職業別労働市場関係指標（令和8年10月分まで）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040533678" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "デザイナーの転職エージェント" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            デザイナーの転職エージェント｜デザイナー求人を扱う4社の公開件数を公式サイトで確認・有効求人倍率は0.15倍【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "4社", l: "デザイナー求人を扱う転職エージェント（このページで比較）" },
              { v: "0.15倍", l: "デザイナー等の有効求人倍率（令和8年10月・ハローワーク）" },
              { v: "約539.6万円", l: "デザイナーの年収の目安（令和7年 賃金構造・当サイト計算）" },
              { v: "無料", l: "4社とも求職者の利用料（各社公式サイト）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            デザイナーの求人は、<strong>IT・Web業界に特化した転職エージェント（マイナビ転職クリエイターエージェント・ギークリー）と、クリエイティブ職に特化した転職エージェント（マスメディアン・HIGH-FIVE）</strong>で扱われています。
            {CHECKED}時点で、マイナビ転職エージェントの求人検索ではWebデザイナーが公開330件・UI・UXデザイナーが公開317件、マスメディアンではグラフィックデザイナーが210件表示されていました。
            ハローワークの統計ではデザイナー等の有効求人倍率は0.15倍と、求職者に対して求人が少ない職種です。応募先の分野（Web・UI／広告・グラフィック／インハウス）に強い会社を選ぶことが大切です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の公式サイト・賃金構造基本統計調査・一般職業紹介状況は、いずれも{CHECKED}に確認しました。求人件数は日々変わります。当サイトでは口コミ・評価点の創作や順位付けはしていません。
          </p>
        </div>

        <h2>デザイナーの求人を扱う転職エージェント4社の比較</h2>
        <div className="space-y-4 mb-4">
          {AGENTS.map((x) => (
            <div key={x.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">
                <Link href={x.href} className={link}>{x.name}</Link>
                <span className="ml-2 text-xs font-normal text-text-muted">{x.kind}</span>
              </h3>
              <dl className="text-sm text-text-secondary space-y-1">
                <div><dt className="inline font-bold">デザイナーの求人：</dt><dd className="inline">{x.count}</dd></div>
                <div><dt className="inline font-bold">特徴（公式の説明）：</dt><dd className="inline">{x.note}</dd></div>
                <div><dt className="inline font-bold">有料職業紹介事業 許可番号：</dt><dd className="inline">{x.permit}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※各社の公式サイト・求人検索の表示（{CHECKED}確認）。件数の数え方は会社ごとに異なるため、単純な比較はできません。HIGH-FIVE の件数は求人一覧ページに表示された全職種の該当件数で、デザイナー職だけの件数ではありません。
        </p>

        <h2>デザイナーの年収の目安：企業規模・男女別</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">月の給与</th>
                <th className="p-3 text-right">年間賞与等</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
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
          ※厚生労働省「令和7年 賃金構造基本統計調査」一般労働者 職種（小分類）第1表「デザイナー」（産業計・{CHECKED}確認）。月の給与は「きまって支給する現金給与額」（残業代などを含む）。年収の目安は「月の給与×12＋年間賞与その他特別給与額」で当サイトが計算したものです。デザイナーの労働者数（推計）は男女計で約9.1万人です。
        </p>
        <p className="mb-10">
          デザイナーの年収の目安は、企業規模1,000人以上で約730.8万円、10〜99人で約472.3万円と、約258万円の差があります（当サイト計算）。差の大部分は賞与で、1,000人以上の年間賞与等は1,631.7千円、10〜99人は617.8千円でした。
          事業会社のインハウスデザイナーや大手の制作会社の求人では、賞与の水準も比較の対象になります。
        </p>

        <h2>デザイナー職の求人倍率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">有効求人倍率（パートを含む常用）</th>
                <th className="p-3 text-right rounded-tr-lg">有効求人倍率（パートを除く常用）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">美術家，デザイナー，写真家，映像撮影者</td><td className="p-3 text-right font-bold">0.15倍</td><td className="p-3 text-right">0.13倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職業計</td><td className="p-3 text-right">1.09倍</td><td className="p-3 text-right">1.20倍</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「一般職業紹介状況」長期時系列表21 職業別労働市場関係指標（令和8年10月・原数値・{CHECKED}確認）。ハローワークで受け付けた求人・求職の統計で、民間の転職エージェントの求人は含まれません。
        </p>
        <p className="mb-10">
          令和8年10月の「美術家，デザイナー，写真家，映像撮影者」の有効求人数は3,986人、有効求職者数は25,828人で、求職者約6.5人に対して求人が1件ほどです（当サイト計算）。
          ハローワークにはデザイナーの求人が出にくいことも考えられるため、転職エージェントや企業の採用ページもあわせて使い、求人の数を確保するのが現実的です。
        </p>

        <h2>デザイナーの転職でエージェントを選ぶときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "目指す分野の区分があるか", d: "Webデザイナー・UI/UXデザイナー・グラフィックデザイナー・インハウスデザイナーなど、求人検索の区分は会社ごとに異なります。希望の区分で件数を確認すると、その会社が得意とする分野が見えてきます。" },
            { t: "IT・Web業界に絞るか、広告・制作も含めるか", d: "ギークリーとマイナビ転職クリエイターエージェントはWeb・ゲーム・IT業界、マスメディアンは広告・マーケティングを含むクリエイティブ職を中心に扱っています。業界を決めていない場合は、両方のタイプに登録して求人を比べる方法もあります。" },
            { t: "ポートフォリオの相談ができるか", d: "デザイナーの選考では作品の提出が求められることが多いため、ポートフォリオの見せ方を相談できるかどうかも確認しておくとよいでしょう。" },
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
          <li><Link href="/knowledge/web-marketing-agent/" className={link}>Webマーケティングの転職エージェント</Link></li>
          <li><Link href="/review/mynavi-creator/" className={link}>マイナビクリエイターの評判</Link></li>
          <li><Link href="/review/highfive/" className={link}>HIGH-FIVEの特徴と公式データ</Link></li>
          <li><Link href="/review/massmedian/" className={link}>マスメディアンの評判</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/industry/it-engineer/" className={link}>ITエンジニアの転職エージェント</Link></li>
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
