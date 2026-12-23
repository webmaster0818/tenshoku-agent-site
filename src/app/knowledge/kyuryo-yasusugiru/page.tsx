import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kyuryo-yasusugiru/" },
  title: "給料が安すぎるかを確かめる3つの基準｜月給19.9万円以下は下位10%・最低賃金の月給換算と年齢別平均【厚労省 令和7年調査】",
  description:
    "給料が安すぎるかを、最低賃金、全国の賃金の分布、同年代の平均の3つで確かめる方法をまとめました。厚生労働省の令和7年調査では、月給の下位10%の境目は199,900円、真ん中は296,600円です。最低賃金の月給換算と企業規模別の平均も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "給料が安すぎるかを確かめる3つの基準｜最低賃金・分布・年齢別平均",
    description: "最低賃金の月給換算、賃金の分布、年齢・企業規模別の平均から、自分の給料の位置を確かめられます。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "月給いくら以下だと安すぎるといえますか？", a: "法律上の基準は最低賃金だけです。全国の分布では、残業代と賞与を除いた月給199,900円以下が下位10%、238,200円以下が下位25%にあたります（厚生労働省・令和7年調査）。年齢・企業規模・労働時間もあわせて判断してください。" },
  { q: "手取り15万円は安すぎますか？", a: "手取り15万円の額面は月約18.3万円が目安で（独身・40歳未満・賞与なし・当サイト試算）、全国の下位10%の境目199,900円を下回ります。週40時間で働いている場合は、令和8年度の最低賃金を下回る計算になるため、所定労働時間を確認してください。" },
  { q: "20代の給料の平均はいくらですか？", a: "残業代を除いた月給の平均は、20〜24歳が242,800円、25〜29歳が279,400円です。10〜99人の企業では、それぞれ226,300円、258,200円です（令和7年 賃金構造基本統計調査）。" },
  { q: "給料が最低賃金より低いときはどこに相談できますか？", a: "勤務先を管轄する労働基準監督署に相談できます。給与明細、雇用契約書または労働条件通知書、勤怠の記録を用意すると、所定労働時間と時給換算の確認が進みやすくなります。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 令和7年賃金構造基本統計調査の概況（付表3 賃金階級別の労働者割合と分位数）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/14.pdf" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 第1表（産業大分類・年齢階級別）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 第2表（年齢階級・勤続年数階級別）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420844&fileKind=4" },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
  { label: "厚生労働省 最低賃金の対象となる賃金", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/chingin/newpage_43898.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "給料が安すぎるかを確かめる方法" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">給料が安すぎるかを確かめる3つの基準｜月給19.9万円以下は下位10%・最低賃金の月給換算と年齢別平均【厚労省 令和7年調査】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">199,900円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">月給の下位10%の境目</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">238,200円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">月給の下位25%の境目</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">296,600円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">月給の真ん中（中位数）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">204,574円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">最低賃金（全国平均）の月給換算・週40時間</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">給料が安すぎるかは、<strong>①最低賃金を下回っていないか、②全国の賃金のどの位置か、③同じ年代・企業規模の平均との差</strong>の順に確かめると判断できます。残業代と賞与を除いた月給が<strong>199,900円以下なら全国の下位10%、238,200円以下なら下位25%</strong>にあたります。最低賃金を下回る場合は、平均との比較より先に、会社または労働基準監督署への確認が必要です。</p>
          <p className="text-xs text-text-muted mt-3">厚生労働省「令和7年 賃金構造基本統計調査」の一般労働者（短時間労働者を除く）の所定内給与額と、令和8年度の地域別最低賃金を使っています。金額は税金・社会保険料を引く前の額面です。</p>
        </div>

<h2>基準1：最低賃金を下回っていないか</h2>
<p className="mb-4">月給制の人にも最低賃金は適用されます。月給を1か月平均の所定労働時間で割り、都道府県の最低賃金と比べます。週40時間で働く場合に必要な月給は次のとおりです。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">地域</th>
<th className="p-3 text-right">最低賃金（時給）</th>
<th className="p-3 text-right">週40時間の月給</th>
<th className="p-3 text-right">1日8時間・年間休日120日の月給</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">東京都（最も高い）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,280円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">222,477円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">209,067円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">大阪府</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,231円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">213,960円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">201,064円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">愛知県</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,195円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">207,703円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">195,184円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">全国加重平均</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,177円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">204,574円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">192,244円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">福岡県</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,114円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">193,624円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">181,954円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">宮崎県（最も低い）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,085円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">188,584円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">177,217円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※令和8年度の地域別最低賃金をもとに当サイトで計算（1円未満切り上げ）。週40時間は月平均約173.8時間、年間休日120日は月平均約163.3時間です。</p>
<p className="mb-10">比べる月給からは、残業代・通勤手当・家族手当・精皆勤手当・賞与を除きます。固定残業代が含まれている場合は、その分も差し引いてください。最低賃金を下回る取り決めは法律上無効で、会社は差額を支払う必要があります。給与明細と所定労働時間を確認し、下回っていれば会社か労働基準監督署に相談してください。</p>
<h2>基準2：全国の賃金の分布でどの位置か</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">位置</th>
<th className="p-3 text-right">男女計</th>
<th className="p-3 text-right">男性</th>
<th className="p-3 text-right">女性</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">下位10%の境目</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">199,900円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">214,900円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">185,500円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">下位25%の境目</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">238,200円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">258,200円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">215,600円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">真ん中（中位数）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">296,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">325,800円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">260,300円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">上位25%の境目</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">389,800円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">433,100円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">320,800円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">上位10%の境目</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">527,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">582,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">405,300円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">340,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">373,400円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">285,900円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査の概況」付表3。所定内給与額（2025年6月分・残業代を除く・賞与を含まない）の分布です。</p>
<p className="mb-10">平均の340,600円は、給与の高い人に引き上げられた値です。真ん中の人は296,600円のため、「平均より低い」だけでは安すぎるとはいえません。同じ資料の割合を合計すると、月給20万円未満の人は10.1%、22万円未満は17.5%、24万円未満は25.9%、30万円未満は51.4%です（当サイト計算）。</p>
<p className="mb-10">この分布は2025年6月の賃金で、最低賃金はその後2回改定されています。下位10%の境目199,900円は、令和8年度の最低賃金（全国加重平均）を週40時間で換算した204,574円を下回っており、いまの下位10%の境目はこの表より高くなっている可能性があります。</p>
<h2>基準3：同じ年代・企業規模の平均との差</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">年齢</th>
<th className="p-3 text-right">全体</th>
<th className="p-3 text-right">1,000人以上</th>
<th className="p-3 text-right">100〜999人</th>
<th className="p-3 text-right">10〜99人</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20〜24歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">242,800円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">258,400円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">237,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">226,300円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">25〜29歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">279,400円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">301,700円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">270,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">258,200円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">30〜34歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">312,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">344,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">299,400円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">286,500円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">35〜39歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">340,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">386,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">322,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">305,300円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">40〜44歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">364,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">422,000円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">346,100円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">318,900円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">45〜49歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">377,900円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">439,300円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">362,100円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">330,000円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">50〜54歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">388,800円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">447,600円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">376,000円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">336,600円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">55〜59歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">396,200円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">465,900円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">376,700円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">335,100円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※同調査 第1表（産業計・学歴計・男女計）の所定内給与額。千円単位の公表値を円で表示しています。</p>
<p className="mb-10">20〜24歳では、1,000人以上の企業と10〜99人の企業の差は月32,100円です。50〜54歳では差が月111,000円に広がります。小規模の企業に勤めている人は、全体の平均ではなく同じ規模の列と比べると、会社の規模による差と自分の会社だけの差を分けて考えられます。</p>
<p className="mb-10">平均は学歴・業種・職種によっても変わります。業種ごとの差は<Link href="/knowledge/gyokai-nenshu-ranking/" className={link}>業界別の年収ランキング</Link>、職種ごとの差は<Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link>で確認できます。</p>
<h2>月給が低く見えても、安すぎるとは限らない場合</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>賞与の割合が大きい</strong>：同調査の年間賞与は、1,000人以上の企業で平均1,405,200円、10〜99人で653,300円です。月給だけでなく年収で比べてください。</li>
<li><strong>所定労働時間が短い</strong>：1日7時間の会社と8時間の会社では、同じ月給でも時給が約14%違います。時給に直すと比べやすくなります。</li>
<li><strong>住宅手当や社宅がある</strong>：家賃の補助は、手当でなく社宅の形で受けていると給与明細に表れません。</li>
<li><strong>勤続年数が短い</strong>：25〜29歳の所定内給与は、勤続0年が269,200円、3〜4年が284,800円、5〜9年が284,300円です。転職したばかりの人は、同じ年代の平均ではなく勤続年数の近い人の値と比べてください。</li>
</ul>
<h2>安すぎると分かったときの進め方</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">確認の結果</th>
<th className="p-3 text-left min-w-[7rem]">進め方</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">最低賃金を下回る</td><td className="p-3 text-text-secondary">給与明細・雇用契約書・勤怠の記録をそろえ、会社に確認する。解決しない場合は労働基準監督署に相談する</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">下位25%以下で、同じ規模の平均も下回る</td><td className="p-3 text-text-secondary">昇給の基準と時期を会社に確認し、並行して求人の月給を調べる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">同じ規模の平均並みで、全体の平均を下回る</td><td className="p-3 text-text-secondary">会社よりも企業規模や業種による差が大きい。業種や規模を変えた求人と比べる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均以上だが不満がある</td><td className="p-3 text-text-secondary">仕事量・残業時間・評価の問題を分けて考える</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※進め方の区分は当サイトの整理です。</p>
<p className="mb-10">転職しても必ず賃金が上がるわけではありません。厚生労働省の雇用動向調査（令和7年）では、転職で賃金が増えた人は40.8%、減った人は31.0%でした（<Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link>）。退職を決める前に、いまの経験で応募できる求人の月給を確認しておくと、判断を誤りにくくなります。</p>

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
          <li><Link href="/knowledge/tedori-gesshu-15man/" className={link}>手取り15万円の額面と年収</Link></li>
          <li><Link href="/knowledge/gyokai-nenshu-ranking/" className={link}>業界別の年収ランキング</Link></li>
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
          <li><Link href="/knowledge/nenshu-ageru-houhou/" className={link}>年収を上げる方法</Link></li>
          <li><Link href="/knowledge/bonus-sukunai/" className={link}>ボーナスが少ないと感じたとき</Link></li>
          <li><Link href="/knowledge/tenshoku-obosu/" className={link}>転職の応募数の目安</Link></li>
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
