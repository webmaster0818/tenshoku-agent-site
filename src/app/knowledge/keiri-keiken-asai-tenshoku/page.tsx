import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/keiri-keiken-asai-tenshoku/" },
  title: "経理の経験が浅くても転職できる？会計事務の31.9%は経験5年未満・経験年数別の給与と求人倍率0.53倍【令和7年】",
  description:
    "経理の経験が浅い人の転職を、厚生労働省の統計で確認しました。会計事務従事者の31.9%は経験5年未満です。経験年数別・年齢別の給与、求人倍率、職務経歴書で伝える内容を整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "経理の経験が浅くても転職できる？経験年数別の給与と求人",
    description: "会計事務従事者の経験年数別の人数・給与と、2026年10月の求人倍率を比較しています。",
  },
};

const CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "経理の経験が1年や2年でも転職できますか？",
    a: "経験5年未満の会計事務従事者は全体の31.9%に当たる約14.9万人です（令和7年 賃金構造基本統計調査）。経験の浅い人も働いている職種ですが、転職で入社した人だけの割合は、この統計からは分かりません。求人票の応募条件にある経験年数と業務の範囲を確認してください。",
  },
  {
    q: "経理の経験が浅いと給与はどのくらい下がりますか？",
    a: "月の所定内給与は、経験1年未満が27.9万円、1〜4年が28.5万円、5〜9年が31.1万円です。年齢の構成が異なるため、同じ年齢で比べると20代の差は月1万円前後です。",
  },
  {
    q: "経理の求人は少ないですか？",
    a: "2026年10月の会計事務従事者の有効求人倍率は0.53倍（常用・パートを除く）で、職業計の1.20倍を下回ります。一般事務従事者の0.29倍よりは高い水準です。ハローワークの統計のため、転職サイトや転職エージェントの求人は含みません。",
  },
  {
    q: "日次業務の経験しかない場合は何を伝えればよいですか？",
    a: "件数、使った会計ソフト、確認の手順、締め日までの日数など、業務の量と正確さが分かる事実を伝えます。月次決算を担当した経験がない場合は、担当していないことも明記し、入社後に担当したい業務として説明します。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第10表 職種（小分類）・年齢階級・経験年数階級別", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421125" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）", url: "https://www.mhlw.go.jp/stf/newpage_77601.html" },
  { label: "同 参考統計表（参考統計表7-2 職業別・常用（除パート））", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "経理の経験が浅い人の転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            経理の経験が浅くても転職できる？経験年数別の人数・給与と求人の状況
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "31.9%", l: "会計事務従事者のうち経験5年未満" },
              { v: "28.5万円", l: "経験1〜4年の月の所定内給与" },
              { v: "0.53倍", l: "会計事務の有効求人倍率（令和8年10月）" },
              { v: "8.7件", l: "就職1件あたりの紹介件数（同）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            経理の経験が浅い段階でも転職は可能です。会計事務で働く人の<strong>31.9%は経験5年未満</strong>で、20代では経験年数による給与の差も月1万円前後に収まります。ただし、求人倍率は0.53倍と低く、就職1件につき紹介が8.7件あります。担当した業務を日次・月次・年次に分けて示し、応募先の数に余裕を持たせる必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">統計は{CHECKED}に公表資料で確認しました。割合・年収・就職1件あたりの紹介件数は当サイトの計算です。体験談は掲載していません。</p>
        </div>

        <h2>会計事務の約3割は経験5年未満</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[500px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">経験年数</th>
                <th className="p-3 text-right">人数</th>
                <th className="p-3 text-right">割合</th>
                <th className="p-3 text-right">月の所定内給与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">1年未満</td><td className="p-3 text-right whitespace-nowrap">45,590人</td><td className="p-3 text-right whitespace-nowrap">9.8%</td><td className="p-3 text-right whitespace-nowrap">27.9万円</td><td className="p-3 text-right whitespace-nowrap">約365.4万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1〜4年</td><td className="p-3 text-right whitespace-nowrap">103,010人</td><td className="p-3 text-right whitespace-nowrap">22.1%</td><td className="p-3 text-right whitespace-nowrap">28.5万円</td><td className="p-3 text-right whitespace-nowrap">約431.0万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">5〜9年</td><td className="p-3 text-right whitespace-nowrap">88,000人</td><td className="p-3 text-right whitespace-nowrap">18.9%</td><td className="p-3 text-right whitespace-nowrap">31.1万円</td><td className="p-3 text-right whitespace-nowrap">約476.9万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">10〜14年</td><td className="p-3 text-right whitespace-nowrap">60,760人</td><td className="p-3 text-right whitespace-nowrap">13.0%</td><td className="p-3 text-right whitespace-nowrap">32.3万円</td><td className="p-3 text-right whitespace-nowrap">約498.6万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">15年以上</td><td className="p-3 text-right whitespace-nowrap">168,670人</td><td className="p-3 text-right whitespace-nowrap">36.2%</td><td className="p-3 text-right whitespace-nowrap">35.9万円</td><td className="p-3 text-right whitespace-nowrap">約554.6万円</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">合計</td><td className="p-3 text-right whitespace-nowrap">466,030人</td><td className="p-3 text-right whitespace-nowrap">100%</td><td className="p-3 text-right whitespace-nowrap">32.1万円</td><td className="p-3 text-right whitespace-nowrap">約486.8万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第10表「会計事務従事者」（一般労働者・企業規模10人以上、{CHECKED}確認）。年収は、所定内給与額×12か月＋年間賞与その他特別給与額で当サイトが計算しました。残業代は含みません。経験1年未満の人の賞与は、働いた期間が短いため低く出ます。</p>
        <p className="mb-10">
          会計事務従事者466,030人のうち、経験5年未満は148,600人（31.9%）です。月の所定内給与は、1年未満と1〜4年の差が約0.7万円にとどまり、5〜9年で約31万円、15年以上で約36万円へ上がります。<strong>経験5年を超えるころから給与の差が広がる</strong>傾向ですが、経験の長い人ほど年齢も高いため、年齢の影響も含まれています。
        </p>
        <h2>同じ年齢で比べた、経験1年未満・1〜4年・5〜9年の給与</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">1年未満</th>
                <th className="p-3 text-right">1〜4年</th>
                <th className="p-3 text-right rounded-tr-lg">5〜9年</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">20〜24歳</td><td className="p-3 text-right whitespace-nowrap">23.8万円</td><td className="p-3 text-right whitespace-nowrap">24.2万円</td><td className="p-3 text-right whitespace-nowrap">23.0万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">25〜29歳</td><td className="p-3 text-right whitespace-nowrap">25.3万円</td><td className="p-3 text-right whitespace-nowrap">26.3万円</td><td className="p-3 text-right whitespace-nowrap">26.3万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">27.9万円</td><td className="p-3 text-right whitespace-nowrap">28.6万円</td><td className="p-3 text-right whitespace-nowrap">30.3万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">32.1万円</td><td className="p-3 text-right whitespace-nowrap">31.3万円</td><td className="p-3 text-right whitespace-nowrap">33.0万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">31.2万円</td><td className="p-3 text-right whitespace-nowrap">31.1万円</td><td className="p-3 text-right whitespace-nowrap">31.3万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同 第10表の所定内給与額（月額）。前職の業種や役職、企業規模の違いを含む平均値で、経験年数だけの効果を示すものではありません。</p>
        <p className="mb-10">
          20代では経験年数による差が月1万円前後に収まっています。30〜34歳になると、経験1年未満と5〜9年の差は月2.4万円です。40〜44歳では差がほとんどなく、経験年数以外の条件の影響が大きいと考えられます。
        </p>
        <h2>求人の状況：会計事務の有効求人倍率は0.53倍</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">有効求人倍率</th>
                <th className="p-3 text-right">新規求人倍率</th>
                <th className="p-3 text-right rounded-tr-lg">就職1件あたりの紹介</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">会計事務従事者</td><td className="p-3 text-right whitespace-nowrap">0.53倍</td><td className="p-3 text-right whitespace-nowrap">0.99倍</td><td className="p-3 text-right whitespace-nowrap">8.7件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">一般事務従事者</td><td className="p-3 text-right whitespace-nowrap">0.29倍</td><td className="p-3 text-right whitespace-nowrap">0.59倍</td><td className="p-3 text-right whitespace-nowrap">7.1件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">2.17倍</td><td className="p-3 text-right whitespace-nowrap">3.64倍</td><td className="p-3 text-right whitespace-nowrap">7.8件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職業計</td><td className="p-3 text-right whitespace-nowrap">1.20倍</td><td className="p-3 text-right whitespace-nowrap">2.21倍</td><td className="p-3 text-right whitespace-nowrap">4.2件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値、{CHECKED}確認）。ハローワークを通じた求人・求職の統計で、転職サイトや転職エージェントの求人は含みません。就職1件あたりの紹介は、紹介件数÷就職件数です（会計事務は7,892件÷906件）。</p>
        <p className="mb-10">
          会計事務は一般事務より求人が多いものの、有効求職者23,423人に対して有効求人は12,303人で、求職者のほうが多い職種です。就職1件につき紹介が8.7件あり、職業全体の約2倍に当たります。経験が浅い人は、1社ごとの結果に左右されないよう、応募先の数に余裕を持たせる必要があります。
        </p>
        <h2>経験が浅い人が職務経歴書で伝える内容</h2>
        <p className="mb-4">
          経理の業務は範囲が広いため、「経理経験2年」とだけ書くと、担当できる業務が伝わりません。次の3つに分けて、担当した業務と担当していない業務を整理します。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[480px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left">業務の例</th>
                <th className="p-3 text-left rounded-tr-lg">書き方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">日次</td><td className="p-3">仕訳の入力、経費の精算、入出金の管理</td><td className="p-3">月あたりの件数、使った会計ソフト</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月次</td><td className="p-3">売掛金・買掛金の管理、月次決算、残高の照合</td><td className="p-3">担当した勘定科目、締め日までの日数、確認者の有無</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年次</td><td className="p-3">決算の補助、税務申告の資料作成、監査への対応</td><td className="p-3">担当した範囲と、上司や税理士が行った範囲</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="mb-10">
          <li><strong>補助と主担当を分けて書く</strong>：決算の補助だけの場合は、そのとおりに書きます。面接での食い違いを防げます。</li>
          <li><strong>資格で基礎知識を示す</strong>：日商簿記などの資格は、経験年数の不足をすべて補うものではありませんが、知識の範囲を示せます。1級の扱いは<Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級は転職に有利か</Link>で確認できます。</li>
          <li><strong>次に広げたい業務を決める</strong>：月次決算まで経験した人は年次決算、日次業務だけの人は月次決算を担当できる求人を選ぶと、5年目以降の給与の伸びにつなげやすくなります。</li>
          <li><strong>応募先の体制を確認する</strong>：経理の人数、決算を担当する人、税理士への委託の範囲によって、入社後に担当できる業務が変わります。</li>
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
          <li><Link href="/knowledge/keiri-kara-eigyo-tenshoku/" className={link}>経理から営業への転職</Link></li>
          <li><Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級は転職に有利か</Link></li>
          <li><Link href="/knowledge/keiri-nenshu-1000man/" className={link}>経理で年収1000万円は可能か</Link></li>
          <li><Link href="/review/keiri-jobs/" className={link}>経理Jobsの特徴と公式データ</Link></li>
          <li><Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズ（会計・税務の転職支援）</Link></li>
          <li><Link href="/knowledge/resume/" className={link}>職務経歴書の書き方</Link></li>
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
