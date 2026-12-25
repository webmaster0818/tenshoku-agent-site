import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, man } from "@/data/take-home";
import { SHOKUSHU, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/20dai-nenshu-300man/" },
  title: "20代で年収300万円は低い？正社員の42.4％が300万円未満・25〜29歳では31.3％【就業構造基本調査から算出】",
  description:
    "20代で年収300万円が低いのかを、総務省の統計から算出しました。20代の正社員のうち年収300万円未満は42.4％、20〜24歳は61.5％、25〜29歳は31.3％です。企業規模別・男女別の割合、手取り、25〜29歳の平均年収が低い職種も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "20代で年収300万円は低い？正社員の42.4％が300万円未満",
    description: "総務省と厚生労働省の統計から、20代の年収300万円の位置を年齢・企業規模・職種別に算出しています。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省「令和7年 賃金構造基本統計調査」職種第5表の25〜29歳（所定内給与額×12＋年間賞与）
const low = SHOKUSHU.filter((x) => x.a2529 && x.a2529[2] >= 100)
  .map((x) => ({ k: x.k, a: shokushuAnnual(x.a2529![0], x.a2529![1]), w: x.a2529![2] }))
  .sort((p, q) => p.a - q.a)
  .slice(0, 12);
const th = calcTakeHome(3000000);

const faq = [
  { q: "20代で年収300万円は低いですか？", a: "20〜24歳では正社員の61.5％が300万円未満のため、低いとはいえません。25〜29歳では300万円未満は31.3％で、平均給与425万円（国税庁・令和7年分）を125万円下回るため、低めの水準です。" },
  { q: "20代で年収300万円未満の人はどのくらいいますか？", a: "総務省「令和4年 就業構造基本調査」から計算すると、20代の正規の職員・従業員677万4,000人のうち287万4,400人（42.4％）です。" },
  { q: "年収300万円の手取りは月いくらですか？", a: "東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、月約19.9万円、年約239.9万円です（令和8年分の税制・保険料率による当サイト試算）。" },
  { q: "30代で年収300万円未満の人はどのくらいいますか？", a: "同じ調査で、正規の職員・従業員のうち300万円未満の割合は30〜34歳が22.9％、35〜39歳が20.0％です。25〜29歳の31.3％から下がります。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "総務省「令和4年 就業構造基本調査」全国結果 第45表（男女、年齢、従業上の地位・雇用形態、所得、従業者規模別人口）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077306" },
  { label: "国税庁「令和7年分 民間給与実態統計調査」年齢階層別の平均給与", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（職種・年齢階級別）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "20代で年収300万円の割合" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">20代で年収300万円は低い？正社員の42.4％が300万円未満・25〜29歳では31.3％【就業構造基本調査から算出】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">42.4％</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">20代の正社員で年収300万円未満</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">61.5％</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">20〜24歳の正社員で300万円未満</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">31.3％</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">25〜29歳の正社員で300万円未満</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">18.8％</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">1,000人以上の企業の25〜29歳</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">総務省「令和4年 就業構造基本調査」では、20代の正社員のうち年収300万円未満の人は<strong>42.4％</strong>です。20〜24歳は61.5％が300万円未満のため、年収300万円は低い水準とはいえません。一方、25〜29歳で300万円未満の人は<strong>31.3％</strong>で、平均給与425万円（国税庁）との差も大きくなります。</p>
          <p className="text-xs text-text-muted mt-3">割合は総務省の統計表の人数から当サイトが計算した値です。就業構造基本調査は2022年10月時点、賃金構造基本統計調査は2025年の調査です。</p>
        </div>

<h2>20代の正社員で年収300万円未満の割合</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">年齢（正規の職員・従業員）</th>
<th className="p-3 text-right min-w-[6rem]">300万円未満</th>
<th className="p-3 text-right min-w-[6rem]">300万円台</th>
<th className="p-3 text-right min-w-[6rem]">400万円以上</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20〜24歳</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">61.5％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">27.9％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">9.5％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">25〜29歳</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">31.3％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">32.8％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">35.1％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20代の合計</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">42.4％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">31.0％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">25.6％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">（参考）30〜34歳</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">22.9％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">24.5％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">—</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">（参考）35〜39歳</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">20.0％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">20.1％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">—</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※総務省「令和4年 就業構造基本調査」第45表から当サイトで計算。主な仕事からの年間収入（税込み）です。収入が不明の人を分母に含むため、合計は100％になりません。</p>
<p className="mb-4">20代の正社員677万4,000人のうち、年収300万円未満は287万4,400人です。20〜24歳では300万円未満が多数派ですが、25〜29歳では300万円台が最も多く、300万円未満は約3人に1人になります。年収300万円は、<strong>20代前半では平均以上、20代後半では下から3分の1の境目に近い水準</strong>です。</p>
<p className="mb-10">この調査は2022年10月時点のものです。その後、初任給や最低賃金は上がっているため、現在の割合はこれより低くなっている可能性があります。</p>

<h2>企業規模・男女で割合は大きく違う</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">区分（25〜29歳・正規）</th>
<th className="p-3 text-right min-w-[6rem]">300万円未満の割合</th>
<th className="p-3 text-right min-w-[6rem]">300万円未満の人数</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業者10〜19人</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">53.0％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">9万5,000人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">30〜49人</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">49.7％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">8万6,600人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">100〜299人</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">36.6％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">17万3,600人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">500〜999人</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">25.2％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">7万1,500人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1,000人以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">18.8％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">20万6,800人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">官公庁など</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">14.4％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6万9,900人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">23.4％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">55万9,400人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">女性</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">41.2％</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">77万6,000人</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※同じ第45表から当サイトで計算しています。</p>
<p className="mb-10">従業者50人未満の企業では25〜29歳の約半数が年収300万円未満ですが、1,000人以上の企業では5人に1人より少なくなります。同じ年代でも、勤務先の規模によって「300万円」の位置づけは変わります。</p>

<h2>年収300万円の月収と手取り</h2>
<p className="mb-4">賞与がない場合、年収300万円の月収は25万円です。東京都・協会けんぽ・独身・40歳未満の前提で試算すると、<strong>手取りは年{man(th.net)}、月{man(th.netMonthly)}</strong>になります（令和8年分の税制・保険料率による当サイト試算）。賞与が年2か月分ある会社では、年収300万円は月給約21.4万円に相当します。</p>
<p className="mb-10">令和8年度の最低賃金（全国加重平均1,177円）で週40時間働いた場合の月給は204,574円、年収にすると約245万円です。年収300万円との差は約55万円で、賞与のない年収300万円は最低賃金の約1.2倍の時給にあたります。手取りの内訳は<Link href="/knowledge/tedori-300man/" className={link}>年収300万円の手取り</Link>で解説しています。</p>

<h2>25〜29歳の平均年収が低い職種</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[10rem]">職種（25〜29歳）</th>
<th className="p-3 text-right">年収（当サイト計算）</th>
<th className="p-3 text-right">300万円との差</th>
</tr>
</thead>
<tbody>
{low.map((x) => (
<tr key={x.k} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{x.k}</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">{x.a.toFixed(1)}万円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">{x.a >= 300 ? "＋" : "−"}{Math.abs(x.a - 300).toFixed(1)}万円</td></tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）別の25〜29歳から「所定内給与額×12＋年間賞与」で計算し、低い順に12職種を掲載しています。残業代は含みません。労働者数の推計が1,000人未満の職種は除いています。</p>
<p className="mb-10">25〜29歳の平均が300万円を下回るのは、144職種のうちクリーニング職、ビル・建物清掃員、紡織・衣服・繊維製品製造従事者、看護助手の4職種です。350万円未満まで広げると39職種になり、販売店員、介護職員、飲食物調理従事者などが含まれます。こうした職種では、年収300万円前後は本人の評価というより職種の賃金水準によるものと考えられます。</p>

<h2>20代で年収300万円から上げるには</h2>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li><strong>20〜24歳の人</strong>：同年代の6割が300万円未満のため、急いで判断する必要は大きくありません。勤務先の昇給の実績と、25歳以降の先輩の年収を確認してください。</li>
<li><strong>25〜29歳の人</strong>：国税庁の統計では25〜29歳の平均給与は425万円です。300万円に届いていない場合は、勤務先の規模と職種のどちらが原因かを切り分けると、次の行動を決めやすくなります。</li>
<li><strong>職種の水準が低い場合</strong>：同じ職種での転職では上がり幅が限られるため、未経験可の職種への転換を検討する方法があります。</li>
</ul>
<p className="mb-10">同年代の平均との差は<Link href="/knowledge/salary-25sai/" className={link}>25歳の平均年収</Link>、月給が低すぎるかどうかは<Link href="/knowledge/kyuryo-yasusugiru/" className={link}>給料が安すぎるかを確かめる基準</Link>で確認できます。転職の相談先は<Link href="/age/20s/" className={link}>20代におすすめの転職エージェント</Link>で比較しています。</p>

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
          <li><Link href="/knowledge/20dai-nenshu-500man/" className={link}>20代で年収500万円の水準</Link></li>
          <li><Link href="/knowledge/20dai-nenshu-700man/" className={link}>20代で年収700万円の割合</Link></li>
          <li><Link href="/knowledge/salary-25sai/" className={link}>25歳の平均年収</Link></li>
          <li><Link href="/knowledge/tedori-300man/" className={link}>年収300万円の手取り</Link></li>
          <li><Link href="/knowledge/josei-nenshu-300man/" className={link}>女性の年収300万円の割合</Link></li>
          <li><Link href="/knowledge/yuryo-kigyo-list/" className={link}>優良企業リスト</Link></li>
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
