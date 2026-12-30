import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/keiri-kara-eigyo-tenshoku/" },
  title: "経理から営業への転職｜求人倍率は経理0.53倍・営業2.17倍、年齢別の月給を経験年数で比較【厚労省の統計】",
  description:
    "経理から営業への転職を、厚生労働省の統計で比較しました。有効求人倍率は会計事務0.53倍、営業2.17倍です。同じ年齢で経理を続けた場合と営業を始めた場合の月給、経験の生かし方も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "経理から営業への転職：求人倍率と月給を比較",
    description: "会計事務と営業の求人倍率、経験年数別・年齢別の月給を公的統計で比べています。",
  },
};

const CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "経理から営業に転職できますか？",
    a: "できます。営業職は有効求人倍率が2.17倍（2026年10月・常用・パートを除く）で、会計事務の0.53倍より求人が多い職種です。未経験者を対象とする求人の割合は統計では分からないため、求人票の応募条件を確認してください。",
  },
  {
    q: "経理から営業に移ると給与は上がりますか？",
    a: "平均では、25〜39歳の営業の経験1年未満の月給は、同じ年齢で経理を5〜9年続けた人と同じか、やや高い水準です。ただし、初年度は賞与が少なくなる場合があり、歩合の割合によっても変わります。",
  },
  {
    q: "志望動機では何を伝えればよいですか？",
    a: "経理を離れたい理由だけでなく、数字の管理や取引先とのやり取りなどの経験を、応募先の営業でどう使うかを伝えます。経理の担当者が顧客になる商品であれば、利用者としての経験を具体的に説明できます。",
  },
  {
    q: "営業から経理に戻ることはできますか？",
    a: "可能ですが、会計事務は求人より求職者が多い職種です。担当した決算の範囲や使った会計ソフトを記録しておき、簿記などの資格で知識を示せるようにしておくと説明しやすくなります。",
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "経理から営業への転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            経理から営業への転職｜求人倍率と年齢別の月給を比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2.17倍", l: "営業の有効求人倍率（令和8年10月）" },
              { v: "0.53倍", l: "会計事務の有効求人倍率（同）" },
              { v: "28.0万円", l: "25〜29歳・営業の経験1年未満の月給" },
              { v: "26.3万円", l: "25〜29歳・経理の経験5〜9年の月給" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            経理から営業への転職は、<strong>求人の数では有利</strong>です。有効求人倍率は会計事務の0.53倍に対し、営業は2.17倍です。月給も、25〜39歳では営業の経験が1年未満の人が、経理を5〜9年続けた人と同じか、やや高い水準です。ただし、初年度は賞与が少なくなる場合があり、固定給と歩合の割合を確認したうえで判断することをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">統計は{CHECKED}に公表資料で確認しました。営業の月給と就職1件あたりの紹介件数は当サイトの計算です。体験談は掲載していません。</p>
        </div>

        <h2>求人倍率：営業は2.17倍、会計事務は0.53倍</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[400px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">営業職業従事者</th>
                <th className="p-3 text-right rounded-tr-lg">会計事務従事者</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人倍率</td><td className="p-3 text-right whitespace-nowrap">2.17倍</td><td className="p-3 text-right whitespace-nowrap">0.53倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">新規求人倍率</td><td className="p-3 text-right whitespace-nowrap">3.64倍</td><td className="p-3 text-right whitespace-nowrap">0.99倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求人</td><td className="p-3 text-right whitespace-nowrap">69,328人</td><td className="p-3 text-right whitespace-nowrap">12,303人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有効求職者</td><td className="p-3 text-right whitespace-nowrap">31,973人</td><td className="p-3 text-right whitespace-nowrap">23,423人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就職1件あたりの紹介</td><td className="p-3 text-right whitespace-nowrap">7.8件</td><td className="p-3 text-right whitespace-nowrap">8.7件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値、{CHECKED}確認）。ハローワークを通じた求人・求職の統計で、転職サイトや転職エージェントの求人は含みません。就職1件あたりの紹介は、紹介件数÷就職件数です。</p>
        <p className="mb-10">
          求職者1人あたりの求人は、営業が会計事務の約4倍です。一方、就職1件あたりの紹介件数は7.8件と8.7件で大きくは変わりません。営業は選べる求人が多い職種ですが、応募すれば採用されやすいとまではいえません。この統計は経験の有無を区別していない点にも注意が必要です。
        </p>
        <h2>月の給与：経理を続けた場合と、営業を始めた場合</h2>
        <p className="mb-4">
          経理を1〜4年または5〜9年続けている人と、営業の経験が1年未満・1〜4年の人の、月の所定内給与を同じ年齢で比べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[500px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">経理 1〜4年</th>
                <th className="p-3 text-right">経理 5〜9年</th>
                <th className="p-3 text-right">営業 1年未満</th>
                <th className="p-3 text-right rounded-tr-lg">営業 1〜4年</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">25〜29歳</td><td className="p-3 text-right whitespace-nowrap">26.3万円</td><td className="p-3 text-right whitespace-nowrap">26.3万円</td><td className="p-3 text-right whitespace-nowrap">28.0万円</td><td className="p-3 text-right whitespace-nowrap">30.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">28.6万円</td><td className="p-3 text-right whitespace-nowrap">30.3万円</td><td className="p-3 text-right whitespace-nowrap">30.9万円</td><td className="p-3 text-right whitespace-nowrap">32.6万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">31.3万円</td><td className="p-3 text-right whitespace-nowrap">33.0万円</td><td className="p-3 text-right whitespace-nowrap">33.5万円</td><td className="p-3 text-right whitespace-nowrap">35.1万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">31.1万円</td><td className="p-3 text-right whitespace-nowrap">31.3万円</td><td className="p-3 text-right whitespace-nowrap">36.7万円</td><td className="p-3 text-right whitespace-nowrap">35.5万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第10表（一般労働者・企業規模10人以上、{CHECKED}確認）。経理は会計事務従事者、営業は自動車・機械器具等・金融・保険・その他の営業5職種を労働者数で加重平均した当サイトの計算です。残業代と賞与は含みません。</p>
        <p className="mb-4">
          25〜39歳では、<strong>営業の経験が1年未満の人の月給は、経理を5〜9年続けた人と同じか、やや高い水準</strong>です。営業を1〜4年続けた人との差は、25〜29歳で月約4万円、35〜39歳で月約2万円になります。経理から営業へ移った人だけを集計したものではなく、同業他社から移った人や企業規模の違いも含む平均値です。
        </p>
        <p className="mb-10">
          入社した年は、賞与の対象期間が短いため年収が下がる場合があります。25〜29歳の営業では、年間の賞与の平均が経験1年未満で24.8万円、1〜4年で99.4万円です。初年度の賞与の扱いと、歩合の割合を応募前に確認してください。
        </p>
        <h2>経理の経験を営業で生かせる場面</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">経理での経験</th>
                <th className="p-3 text-left rounded-tr-lg">営業での使い方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">売掛金の管理・入金の確認</td><td className="p-3">取引先の支払い条件や、与信・回収を意識した提案</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月次決算・予算と実績の管理</td><td className="p-3">利益率を踏まえた見積もり、売上の見込みの管理</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">会計ソフト・経費精算の利用</td><td className="p-3">会計・経理部門向けのサービスを扱う営業で、利用者の立場から説明する</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">決算書の読み取り</td><td className="p-3">法人の顧客の業績や投資の時期を把握する</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          経理の業務と営業の業務を照らし合わせて当サイトが整理したものです。特に、会計ソフトや経費精算サービス、金融、会計事務所向けのサービスなど、<strong>経理の担当者が顧客になる商品の営業</strong>は、経験との関連を説明しやすい分野です。
        </p>
        <h2>応募前に確認すること</h2>
        <ul className="mb-10">
          <li><strong>営業の種類</strong>：個人向けか法人向けか、新規の開拓か既存の顧客の担当かで、働き方が大きく変わります。</li>
          <li><strong>賃金の内訳</strong>：固定給と歩合の割合、目標に届かなかった場合の給与、固定残業代の有無を確認します。営業の職種別の残業時間は<Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけと言われる理由</Link>に掲載しています。</li>
          <li><strong>経理に戻る可能性</strong>：経理の求人倍率は0.53倍のため、一度離れると戻る際に応募先が限られる場合があります。経理を続ける選択肢は<Link href="/knowledge/keiri-keiken-asai-tenshoku/" className={link}>経理の経験が浅い人の転職</Link>で確認できます。</li>
          <li><strong>社内の異動</strong>：現在の会社に営業部門があれば、転職の前に異動を希望する方法もあります。会社の商品と社内の事情を知っている点を生かせます。</li>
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
          <li><Link href="/knowledge/keiri-keiken-asai-tenshoku/" className={link}>経理の経験が浅い人の転職</Link></li>
          <li><Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className={link}>訪問営業のコツ</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/knowledge/busho-ido-shitai/" className={link}>部署異動をしたいとき</Link></li>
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
