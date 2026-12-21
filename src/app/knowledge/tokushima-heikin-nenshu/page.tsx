import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tokushima-heikin-nenshu/" },
  title: "徳島県の平均年収は約471.1万円｜47都道府県中29位・四国では香川県に次ぐ2番目、電気機械や電子部品の年収も比較【令和7年調査】",
  description:
    "徳島県の平均年収の目安は約471.1万円で、47都道府県中29位、四国では香川県に次ぐ2番目です（令和7年 賃金構造基本統計調査から当サイトが算出）。男女別・年齢別・産業別と製造業の業種別の年収、最低賃金1,103円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "徳島県の平均年収は約471.1万円｜47都道府県中29位・四国で2番目",
    description: "令和7年 賃金構造基本統計調査から、徳島県の年収を男女・年齢・企業規模・産業別に算出し、四国4県と比較しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "徳島県の平均年収はいくらですか？",
    a: "令和7年 賃金構造基本統計調査から当サイトが算出した目安は約471.1万円です（月給32.79万円×12か月＋年間賞与77.58万円）。47都道府県中29位で、四国では香川県の約498.2万円に次ぐ2番目です。",
  },
  {
    q: "この年収にパートや小規模な会社は含まれますか？",
    a: "含まれません。常用労働者10人以上の事業所などで働く一般労働者（短時間労働者を除く）の平均です。従業員9人以下の事業所で働く人は対象外です。",
  },
  {
    q: "徳島県で年収が高い業種は何ですか？",
    a: "産業別では電気・ガス・熱供給・水道業の約709.9万円が最も高く、情報通信業の約616.1万円が続きます。製造業の業種別では、電気機械器具製造業が約743.2万円、電子部品・デバイス・電子回路製造業が約687.5万円です。",
  },
  {
    q: "徳島県の30代の平均年収はいくらですか？",
    a: "30〜34歳は約445.9万円、35〜39歳は約474.3万円です（男女計・当サイト算出）。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4" },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 第1表（山口・徳島）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421184&fileKind=4" },
  { label: "厚生労働省 令和8年度 地域別最低賃金 全国一覧", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）」第6表", url: "https://www.mhlw.go.jp/content/11602000/001771926.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "徳島県の平均年収" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            徳島県の平均年収は約471.1万円｜47都道府県中29位・四国では香川県に次ぐ2番目【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">471.1万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">徳島県の年収の目安（当サイト算出）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">29位</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">47都道府県中の順位（四国4県中2番目）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">743.2万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">製造業で最も高い電気機械器具製造業</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1.29倍</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">有効求人倍率（令和8年10月・全国1.19倍）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">徳島県の一般労働者の<strong>年収の目安は約471.1万円</strong>です。全国の約545.6万円より約74.5万円低く、47都道府県中29位、四国では香川県に次ぐ2番目です。県内の産業では、働く人の約3分の1を占める医療，福祉が約435.8万円、次に多い製造業が約544.6万円で、<strong>製造業の中では電気機械と電子部品の年収が高い</strong>ことが特徴です。</p>
          <p className="text-xs text-text-muted mt-3">年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値で、調査の公表値ではありません。税金・社会保険料を引く前の額面です。2026年12月22日に統計表で確認しています。</p>
        </div>

        <h2>徳島県と全国・四国4県の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">地域</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">年収の目安</th>
                <th className="p-3 text-right">順位</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">全国</td><td className="p-3 text-right whitespace-nowrap">37.0万円</td><td className="p-3 text-right whitespace-nowrap">101.0万円</td><td className="p-3 text-right whitespace-nowrap">545.6万円</td><td className="p-3 text-right whitespace-nowrap">－</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">香川県</td><td className="p-3 text-right whitespace-nowrap">34.0万円</td><td className="p-3 text-right whitespace-nowrap">90.0万円</td><td className="p-3 text-right whitespace-nowrap">498.2万円</td><td className="p-3 text-right whitespace-nowrap">19位</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3 font-bold text-navy">徳島県</td><td className="p-3 text-right whitespace-nowrap">32.8万円</td><td className="p-3 text-right whitespace-nowrap">77.6万円</td><td className="p-3 text-right whitespace-nowrap">471.1万円</td><td className="p-3 text-right whitespace-nowrap">29位</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">愛媛県</td><td className="p-3 text-right whitespace-nowrap">31.7万円</td><td className="p-3 text-right whitespace-nowrap">80.7万円</td><td className="p-3 text-right whitespace-nowrap">460.9万円</td><td className="p-3 text-right whitespace-nowrap">32位</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">高知県</td><td className="p-3 text-right whitespace-nowrap">30.7万円</td><td className="p-3 text-right whitespace-nowrap">63.0万円</td><td className="p-3 text-right whitespace-nowrap">431.0万円</td><td className="p-3 text-right whitespace-nowrap">40位</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」都道府県別 参考表1（企業規模10人以上の一般労働者・男女計）。順位は年収の目安で当サイトが付けたものです。</p>
        <p className="mb-10">全国との差約74.5万円のうち、約23.4万円が賞与、残りの約51.1万円が月給の差です。47都道府県の中で月給は28位、賞与は34位で、賞与の順位のほうが低くなっています。平均年齢は45.9歳で、全国の44.4歳より1.5歳高く、平均勤続年数は13.7年です。</p>
        <h2>男女別・企業規模別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">区分</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性</td><td className="p-3 text-right whitespace-nowrap">36.9万円</td><td className="p-3 text-right whitespace-nowrap">93.9万円</td><td className="p-3 text-right whitespace-nowrap">536.2万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">女性</td><td className="p-3 text-right whitespace-nowrap">27.8万円</td><td className="p-3 text-right whitespace-nowrap">57.6万円</td><td className="p-3 text-right whitespace-nowrap">391.2万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業員1,000人以上</td><td className="p-3 text-right whitespace-nowrap">38.6万円</td><td className="p-3 text-right whitespace-nowrap">120.1万円</td><td className="p-3 text-right whitespace-nowrap">582.8万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業員100〜999人</td><td className="p-3 text-right whitespace-nowrap">31.2万円</td><td className="p-3 text-right whitespace-nowrap">69.5万円</td><td className="p-3 text-right whitespace-nowrap">443.6万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業員10〜99人</td><td className="p-3 text-right whitespace-nowrap">30.6万円</td><td className="p-3 text-right whitespace-nowrap">57.0万円</td><td className="p-3 text-right whitespace-nowrap">423.7万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同調査 都道府県別 第1表（徳島）産業計。</p>
        <p className="mb-10">女性の年収の目安は男性の73.0%で、全国（71.6%）より差がやや小さくなっています。全国の同性と比べると、男性は約74.5万円、女性は約45.9万円低い水準です。企業規模では、1,000人以上と10〜99人の差が約159.1万円あります。一方、100〜999人と10〜99人の差は約19.8万円にとどまり、年収の差は主に1,000人以上の企業かどうかで生じています。</p>
        <h2>年齢別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">年齢</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20〜24歳</td><td className="p-3 text-right whitespace-nowrap">24.5万円</td><td className="p-3 text-right whitespace-nowrap">36.8万円</td><td className="p-3 text-right whitespace-nowrap">331.1万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">25〜29歳</td><td className="p-3 text-right whitespace-nowrap">27.2万円</td><td className="p-3 text-right whitespace-nowrap">58.1万円</td><td className="p-3 text-right whitespace-nowrap">384.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">30.8万円</td><td className="p-3 text-right whitespace-nowrap">76.0万円</td><td className="p-3 text-right whitespace-nowrap">445.9万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">32.6万円</td><td className="p-3 text-right whitespace-nowrap">83.4万円</td><td className="p-3 text-right whitespace-nowrap">474.2万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">36.1万円</td><td className="p-3 text-right whitespace-nowrap">88.3万円</td><td className="p-3 text-right whitespace-nowrap">521.4万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">45〜49歳</td><td className="p-3 text-right whitespace-nowrap">35.6万円</td><td className="p-3 text-right whitespace-nowrap">93.2万円</td><td className="p-3 text-right whitespace-nowrap">520.0万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">50〜54歳</td><td className="p-3 text-right whitespace-nowrap">38.1万円</td><td className="p-3 text-right whitespace-nowrap">94.4万円</td><td className="p-3 text-right whitespace-nowrap">551.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">55〜59歳</td><td className="p-3 text-right whitespace-nowrap">36.7万円</td><td className="p-3 text-right whitespace-nowrap">102.8万円</td><td className="p-3 text-right whitespace-nowrap">543.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">60〜64歳</td><td className="p-3 text-right whitespace-nowrap">28.8万円</td><td className="p-3 text-right whitespace-nowrap">56.0万円</td><td className="p-3 text-right whitespace-nowrap">402.0万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同調査 都道府県別 第1表（徳島）産業計・男女計。</p>
        <p className="mb-10">最も高いのは50〜54歳の約551.5万円で、25〜29歳の約384.5万円の約1.4倍です。40〜44歳で520万円台に達した後は、50代前半まで大きくは上がりません。30代前半の約445.9万円が、県全体の平均に近い水準です。</p>
        <h2>産業別の年収（徳島県）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">産業</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">年収の目安</th>
                <th className="p-3 text-right">労働者の割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">電気・ガス・熱供給・水道業</td><td className="p-3 text-right whitespace-nowrap">46.2万円</td><td className="p-3 text-right whitespace-nowrap">155.3万円</td><td className="p-3 text-right whitespace-nowrap">709.9万円</td><td className="p-3 text-right whitespace-nowrap">0.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">情報通信業</td><td className="p-3 text-right whitespace-nowrap">42.0万円</td><td className="p-3 text-right whitespace-nowrap">111.9万円</td><td className="p-3 text-right whitespace-nowrap">616.1万円</td><td className="p-3 text-right whitespace-nowrap">1.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">学術研究，専門・技術サービス業</td><td className="p-3 text-right whitespace-nowrap">39.0万円</td><td className="p-3 text-right whitespace-nowrap">130.8万円</td><td className="p-3 text-right whitespace-nowrap">598.2万円</td><td className="p-3 text-right whitespace-nowrap">1.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">金融業，保険業</td><td className="p-3 text-right whitespace-nowrap">37.3万円</td><td className="p-3 text-right whitespace-nowrap">116.3万円</td><td className="p-3 text-right whitespace-nowrap">563.7万円</td><td className="p-3 text-right whitespace-nowrap">3.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">教育，学習支援業</td><td className="p-3 text-right whitespace-nowrap">36.9万円</td><td className="p-3 text-right whitespace-nowrap">110.7万円</td><td className="p-3 text-right whitespace-nowrap">553.8万円</td><td className="p-3 text-right whitespace-nowrap">3.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">製造業</td><td className="p-3 text-right whitespace-nowrap">35.7万円</td><td className="p-3 text-right whitespace-nowrap">116.5万円</td><td className="p-3 text-right whitespace-nowrap">544.6万円</td><td className="p-3 text-right whitespace-nowrap">22.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">複合サービス事業</td><td className="p-3 text-right whitespace-nowrap">33.9万円</td><td className="p-3 text-right whitespace-nowrap">90.8万円</td><td className="p-3 text-right whitespace-nowrap">497.2万円</td><td className="p-3 text-right whitespace-nowrap">1.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">建設業</td><td className="p-3 text-right whitespace-nowrap">33.3万円</td><td className="p-3 text-right whitespace-nowrap">80.8万円</td><td className="p-3 text-right whitespace-nowrap">480.2万円</td><td className="p-3 text-right whitespace-nowrap">6.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">運輸業，郵便業</td><td className="p-3 text-right whitespace-nowrap">35.6万円</td><td className="p-3 text-right whitespace-nowrap">47.6万円</td><td className="p-3 text-right whitespace-nowrap">475.4万円</td><td className="p-3 text-right whitespace-nowrap">5.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">医療，福祉</td><td className="p-3 text-right whitespace-nowrap">31.4万円</td><td className="p-3 text-right whitespace-nowrap">59.3万円</td><td className="p-3 text-right whitespace-nowrap">435.8万円</td><td className="p-3 text-right whitespace-nowrap">33.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卸売業，小売業</td><td className="p-3 text-right whitespace-nowrap">28.9万円</td><td className="p-3 text-right whitespace-nowrap">60.1万円</td><td className="p-3 text-right whitespace-nowrap">407.5万円</td><td className="p-3 text-right whitespace-nowrap">11.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">不動産業，物品賃貸業</td><td className="p-3 text-right whitespace-nowrap">28.2万円</td><td className="p-3 text-right whitespace-nowrap">53.4万円</td><td className="p-3 text-right whitespace-nowrap">391.8万円</td><td className="p-3 text-right whitespace-nowrap">1.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">宿泊業，飲食サービス業</td><td className="p-3 text-right whitespace-nowrap">27.9万円</td><td className="p-3 text-right whitespace-nowrap">35.5万円</td><td className="p-3 text-right whitespace-nowrap">370.2万円</td><td className="p-3 text-right whitespace-nowrap">1.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">生活関連サービス業，娯楽業</td><td className="p-3 text-right whitespace-nowrap">26.8万円</td><td className="p-3 text-right whitespace-nowrap">39.9万円</td><td className="p-3 text-right whitespace-nowrap">361.5万円</td><td className="p-3 text-right whitespace-nowrap">1.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">サービス業（他に分類されないもの）</td><td className="p-3 text-right whitespace-nowrap">25.8万円</td><td className="p-3 text-right whitespace-nowrap">37.5万円</td><td className="p-3 text-right whitespace-nowrap">346.7万円</td><td className="p-3 text-right whitespace-nowrap">4.9%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※労働者の割合は、産業計（約14.8万人）に占める各産業の割合を当サイトで計算したものです。鉱業，採石業，砂利採取業は徳島県の値が公表されていません。</p>
        <p className="mb-10">労働者の割合が最も高いのは医療，福祉の33.9%で、製造業の22.7%が続きます。この2つの産業で半数を超えています。医療，福祉のうち医療業に絞ると、年収の目安は約461.7万円です。電気・ガス・熱供給・水道業は年収が最も高いものの、労働者の割合は0.4%で、求人の数は限られると考えられます。</p>
        <h2>製造業の業種別の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">業種</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">年収の目安</th>
                <th className="p-3 text-right">残業時間（月）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">電気機械器具製造業</td><td className="p-3 text-right whitespace-nowrap">48.8万円</td><td className="p-3 text-right whitespace-nowrap">157.5万円</td><td className="p-3 text-right whitespace-nowrap">743.2万円</td><td className="p-3 text-right whitespace-nowrap">19時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">電子部品・デバイス・電子回路製造業</td><td className="p-3 text-right whitespace-nowrap">39.2万円</td><td className="p-3 text-right whitespace-nowrap">216.7万円</td><td className="p-3 text-right whitespace-nowrap">687.5万円</td><td className="p-3 text-right whitespace-nowrap">11時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">鉄鋼業</td><td className="p-3 text-right whitespace-nowrap">43.4万円</td><td className="p-3 text-right whitespace-nowrap">139.4万円</td><td className="p-3 text-right whitespace-nowrap">660.7万円</td><td className="p-3 text-right whitespace-nowrap">11時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">輸送用機械器具製造業</td><td className="p-3 text-right whitespace-nowrap">40.7万円</td><td className="p-3 text-right whitespace-nowrap">132.7万円</td><td className="p-3 text-right whitespace-nowrap">621.3万円</td><td className="p-3 text-right whitespace-nowrap">17時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">化学工業</td><td className="p-3 text-right whitespace-nowrap">38.6万円</td><td className="p-3 text-right whitespace-nowrap">156.9万円</td><td className="p-3 text-right whitespace-nowrap">620.0万円</td><td className="p-3 text-right whitespace-nowrap">7時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">パルプ・紙・紙加工品製造業</td><td className="p-3 text-right whitespace-nowrap">37.6万円</td><td className="p-3 text-right whitespace-nowrap">126.5万円</td><td className="p-3 text-right whitespace-nowrap">578.1万円</td><td className="p-3 text-right whitespace-nowrap">13時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">金属製品製造業</td><td className="p-3 text-right whitespace-nowrap">32.5万円</td><td className="p-3 text-right whitespace-nowrap">93.7万円</td><td className="p-3 text-right whitespace-nowrap">484.2万円</td><td className="p-3 text-right whitespace-nowrap">11時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">木材・木製品製造業</td><td className="p-3 text-right whitespace-nowrap">29.4万円</td><td className="p-3 text-right whitespace-nowrap">77.9万円</td><td className="p-3 text-right whitespace-nowrap">430.1万円</td><td className="p-3 text-right whitespace-nowrap">12時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">食料品製造業</td><td className="p-3 text-right whitespace-nowrap">24.9万円</td><td className="p-3 text-right whitespace-nowrap">23.7万円</td><td className="p-3 text-right whitespace-nowrap">323.1万円</td><td className="p-3 text-right whitespace-nowrap">12時間</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同調査 都道府県別 第1表（徳島）の製造業中分類から、主な9業種を掲載。残業時間は「超過実労働時間数」です。</p>
        <p className="mb-10">電気機械器具製造業は約743.2万円、電子部品・デバイス・電子回路製造業は約687.5万円で、県全体の平均を200万円以上上回ります。電子部品の年間賞与は216.7万円と、製造業全体の116.5万円の約1.9倍です。一方、食料品製造業は約323.1万円で、同じ製造業でも電気機械との差は約420万円あります。残業時間にも月7〜19時間の幅があるため、製造業を希望する場合は業種ごとに条件を比べてください。県内の業種別の値は調査対象となる人数が限られ、年によって変動しやすい点にもご注意ください。</p>
        <h2>最低賃金と求人の状況</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">最低賃金は時間額1,103円</h3>
            <p className="text-sm text-text-secondary leading-relaxed">令和8年11月1日から適用されています。前年度の1,046円から57円の引き上げで、全国加重平均の1,177円を下回ります。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">有効求人倍率は1.29倍</h3>
            <p className="text-sm text-text-secondary leading-relaxed">令和8年10月の就業地別・季節調整値です。全国の1.19倍を上回り、四国全体の1.40倍を下回っています。前月から0.02ポイント下がりました。</p>
          </div>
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
          <li><Link href="/knowledge/hyogo-heikin-nenshu/" className={link}>兵庫県の平均年収</Link></li>
          <li><Link href="/knowledge/kagoshima-heikin-nenshu/" className={link}>鹿児島県の平均年収</Link></li>
          <li><Link href="/knowledge/niigata-heikin-nenshu/" className={link}>新潟県の平均年収</Link></li>
          <li><Link href="/knowledge/salary-30sai/" className={link}>30歳の平均年収</Link></li>
          <li><Link href="/knowledge/tedori-480man/" className={link}>年収480万円の手取り</Link></li>
          <li><Link href="/company/maker-salary/" className={link}>メーカーの年収ランキング</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも2026年12月22日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
