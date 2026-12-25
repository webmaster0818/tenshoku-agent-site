import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/yuryo-kigyo-list/" },
  title: "優良企業リスト56社｜プラチナくるみんとプラチナえるぼしの両方に認定された企業を残業時間つきで一覧【厚労省データ 2026年12月】",
  description:
    "優良企業のリストを、厚生労働省の公開データから作成しました。プラチナくるみんとプラチナえるぼしの両方に認定された56社を、規模別に月平均残業時間の短い順で掲載しています。ユースエールを含む3認定すべてを持つ3社と、認定基準の見方も説明します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "優良企業リスト56社｜国の2つの上位認定を両方持つ企業",
    description: "厚生労働省の公開データを当サイトで集計し、残業時間つきで一覧にしました。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "優良企業とはどのような企業ですか？", a: "法律上の定義はありません。このページでは、国が基準を設けて審査する「プラチナくるみん」と「プラチナえるぼし」の両方の認定を受けていることを条件に、厚生労働省の公開データから56社を抜き出しています。" },
  { q: "大企業の優良企業はどこですか？", a: "2つの認定を両方持つ企業のうち、従業員5,001人以上はりそな銀行・イオンファンタジー・アインファーマシーズの3社です。1,001〜5,000人では、千葉銀行・丸井グループ・MonotaRO・アフラック生命保険など21社が該当します。" },
  { q: "中小企業の優良企業はどう探せばよいですか？", a: "300人以下の企業を対象とする「ユースエール認定」が目安になります。離職率・残業・有給休暇の基準を満たした企業が認定され、厚生労働省の「若者雇用促進総合サイト」で検索できます。" },
  { q: "認定企業なら残業は少ないですか？", a: "認定企業でも差があります。56社のうち残業時間を公表している53社では、月10時間以下が25社ある一方、20時間を超える企業も4社ありました。応募前に実績値を確認してください。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月25日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
  { label: "厚生労働省 くるみんマーク・プラチナくるみんマーク・トライくるみんマークについて", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kodomo/shokuba_kosodate/kurumin/index.html" },
  { label: "厚生労働省 えるぼし認定、プラチナえるぼし認定の概要", url: "https://www.mhlw.go.jp/content/11900000/001677221.pdf" },
  { label: "厚生労働省 ユースエール認定制度（求職者向け）", url: "https://www.mhlw.go.jp/content/11800000/001243904.pdf" },
  { label: "厚生労働省 若者雇用促進総合サイト", url: "https://wakamono-koyou-sokushin.mhlw.go.jp/search/service/top.action" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "優良企業リスト" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">優良企業リスト56社｜プラチナくるみんとプラチナえるぼしの両方に認定された企業を残業時間つきで一覧【厚労省データ 2026年12月】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">56社</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2つの上位認定を両方持つ企業・法人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">24社</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">そのうち従業員1,001人以上</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">10.5時間</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">56社の月平均残業の中央値（公表53社）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">3社</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">ユースエールを含む3認定すべて</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">厚生労働省の「女性の活躍推進企業データベース」に登録された67,602件のうち、子育て支援の上位認定「プラチナくるみん」と、女性活躍の上位認定「プラチナえるぼし」の<strong>両方を持つ企業・法人は56社</strong>でした。千葉銀行・りそな銀行・MonotaRO・アフラック生命保険・丸井グループなどが含まれます。月平均残業の中央値は<strong>10.5時間</strong>です。</p>
          <p className="text-xs text-text-muted mt-3">データは2026年12月25日版で、2026年12月26日に当サイトで集計しました。並び順は残業時間の短い順で、企業の総合的な優劣を示すものではありません。</p>
        </div>

<h2>従業員1,001人以上の24社</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">企業・法人</th>
<th className="p-3 text-left min-w-[6rem]">本社</th>
<th className="p-3 text-left min-w-[6rem]">業種</th>
<th className="p-3 text-right min-w-[6rem]">平均残業（月）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">近畿労働金庫</td><td className="p-3 text-text-secondary">大阪府</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0.8時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社千葉銀行</td><td className="p-3 text-text-secondary">千葉県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4.8時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社イオンファンタジー</td><td className="p-3 text-text-secondary">千葉県</td><td className="p-3 text-text-secondary">生活関連サービス業、娯楽業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">5.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社丸井グループ</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社アインファーマシーズ</td><td className="p-3 text-text-secondary">北海道</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6.4時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社北洋銀行</td><td className="p-3 text-text-secondary">北海道</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6.8時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社山陰合同銀行</td><td className="p-3 text-text-secondary">島根県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">7.7時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">ジュピターショップチャンネル株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">8.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社第四北越銀行</td><td className="p-3 text-text-secondary">新潟県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">8.5時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社北海道銀行</td><td className="p-3 text-text-secondary">北海道</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">9.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">さくら情報システム株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">9.9時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">福井県民生活協同組合</td><td className="p-3 text-text-secondary">福井県</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">10.8時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">第一ライフテクノクロス株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">12.4時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社群馬銀行</td><td className="p-3 text-text-secondary">群馬県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">13.3時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">アフラック生命保険株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">13.4時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社りそな銀行</td><td className="p-3 text-text-secondary">大阪府</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">14.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社関西みらい銀行</td><td className="p-3 text-text-secondary">大阪府</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">15.7時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社MonotaRO</td><td className="p-3 text-text-secondary">大阪府</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">15.8時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">京セラコミュニケーションシステム株式会社</td><td className="p-3 text-text-secondary">京都府</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">16.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">独立行政法人 日本貿易振興機構</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">公務</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">16.6時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">コネクシオ株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">18.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ヨロズ</td><td className="p-3 text-text-secondary">神奈川県</td><td className="p-3 text-text-secondary">輸送用機械器具製造業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">23.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社新日本科学</td><td className="p-3 text-text-secondary">鹿児島県</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">27.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ポーラ</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">卸売業、小売業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">公表なし</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月25日版）から、プラチナくるみんとプラチナえるぼしの両方が「認定あり」の企業・法人を当サイトで抜き出し、月平均残業時間の短い順に並べたものです。残業時間の対象（正社員、全労働者など）と集計時点は企業によって異なります。丸井グループはグループ会社を含む値です。</p>
<p className="mb-10">24社のうち最も多い業種は金融業・保険業で、地方銀行が多く含まれます。残業時間は近畿労働金庫の月0.8時間から新日本科学の月27.0時間まで幅があります。認定があっても残業の長さは会社ごとに異なるため、認定の有無だけで判断せず、数値もあわせて確認してください。</p>

<h2>従業員1,000人以下の32社</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">企業・法人</th>
<th className="p-3 text-left min-w-[6rem]">本社</th>
<th className="p-3 text-left min-w-[6rem]">業種</th>
<th className="p-3 text-right min-w-[6rem]">平均残業（月）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ワーク・ライフバランス</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">専門・技術サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会福祉法人 青谷学園</td><td className="p-3 text-text-secondary">京都府</td><td className="p-3 text-text-secondary">医療、福祉</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社読売西部サービス</td><td className="p-3 text-text-secondary">福岡県</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0.6時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">学校法人 平成学園</td><td className="p-3 text-text-secondary">高知県</td><td className="p-3 text-text-secondary">教育、学習支援業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">1.4時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">小柳建設株式会社</td><td className="p-3 text-text-secondary">新潟県</td><td className="p-3 text-text-secondary">建設業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">3.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社千葉ステーションビル</td><td className="p-3 text-text-secondary">千葉県</td><td className="p-3 text-text-secondary">不動産業、物品賃貸業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">3.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社中外医科学研究所</td><td className="p-3 text-text-secondary">神奈川県</td><td className="p-3 text-text-secondary">専門・技術サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">3.4時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社中外臨床研究センター</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">オリックス・ビジネスセンター沖縄株式会社</td><td className="p-3 text-text-secondary">沖縄県</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4.3時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会福祉法人美芳会</td><td className="p-3 text-text-secondary">静岡県</td><td className="p-3 text-text-secondary">医療、福祉</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">5.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社文教コーポレーション</td><td className="p-3 text-text-secondary">福井県</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">5.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社読売アルスA（旧：株式会社読売エージェンシー）</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">専門・技術サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6.9時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ＩＣＣデータプラス</td><td className="p-3 text-text-secondary">石川県</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">7.6時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社世界文化ホールディングス</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">8.9時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ゼロイン</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">専門・技術サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">10.3時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">ちばぎん証券株式会社</td><td className="p-3 text-text-secondary">千葉県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">10.5時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社電通クリエイティブフォース</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">10.7時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">青森オリンパス株式会社</td><td className="p-3 text-text-secondary">青森県</td><td className="p-3 text-text-secondary">その他製造業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">10.9時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">田辺ファーマファクトリー株式会社</td><td className="p-3 text-text-secondary">大阪府</td><td className="p-3 text-text-secondary">化学工業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">12.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ヤマハコーポレートサービス</td><td className="p-3 text-text-secondary">静岡県</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">12.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社プラザ企画</td><td className="p-3 text-text-secondary">岩手県</td><td className="p-3 text-text-secondary">宿泊業、飲食サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">13.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">マルホ発條工業株式会社</td><td className="p-3 text-text-secondary">京都府</td><td className="p-3 text-text-secondary">その他製造業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">14.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ドコモＣＳ北陸</td><td className="p-3 text-text-secondary">石川県</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">15.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社高知銀行</td><td className="p-3 text-text-secondary">高知県</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">16.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社インテリックス</td><td className="p-3 text-text-secondary">和歌山県</td><td className="p-3 text-text-secondary">繊維工業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">17.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">芙蓉総合リース株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">不動産業、物品賃貸業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">18.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ファーストコネクト</td><td className="p-3 text-text-secondary">北海道</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">18.5時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ペンシル</td><td className="p-3 text-text-secondary">福岡県</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">19.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社環境総合リサーチ</td><td className="p-3 text-text-secondary">京都府</td><td className="p-3 text-text-secondary">専門・技術サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">22.3時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">日本マスタートラスト信託銀行株式会社</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">金融業、保険業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">29.6時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会福祉法人 正和会</td><td className="p-3 text-text-secondary">奈良県</td><td className="p-3 text-text-secondary">医療、福祉</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">公表なし</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社東京海上日動コミュニケーションズ</td><td className="p-3 text-text-secondary">東京都</td><td className="p-3 text-text-secondary">サービス業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">公表なし</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※同じデータから、企業規模が1,000人以下の企業・法人を抜き出したものです。</p>
<p className="mb-10">56社の残業時間は、公表している53社の中央値が月10.5時間です。同じデータベースで残業時間を公表している101人以上の企業（11,109社）の中央値は月12.0時間で、56社のほうが1.5時間短い結果でした。月10時間以下は25社、20時間を超えるのは4社です。</p>

<h2>3つの認定の意味と見方</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">認定</th>
<th className="p-3 text-left min-w-[6rem]">評価の対象</th>
<th className="p-3 text-left min-w-[6rem]">主な基準</th>
<th className="p-3 text-right min-w-[6rem]">DBで認定ありの数</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">プラチナくるみん</td><td className="p-3 text-text-secondary">子育てとの両立</td><td className="p-3 text-text-secondary">くるみん認定を受けた企業のうち、より高い水準の取り組みを行い、一定の基準を満たした企業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">898社</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">プラチナえるぼし</td><td className="p-3 text-text-secondary">女性の活躍</td><td className="p-3 text-text-secondary">えるぼし認定企業のうち、行動計画の目標を達成し、管理職比率や労働時間など5つの基準をすべて満たす企業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">126社</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">ユースエール</td><td className="p-3 text-text-secondary">若者の採用・育成</td><td className="p-3 text-text-secondary">300人以下の中小企業で、新卒者などの離職率20％以下、正社員の残業が月平均20時間以下、有給休暇の取得率70％以上または年10日以上などを満たす企業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">691社</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※基準は厚生労働省の資料から抜粋しています。社数は「女性の活躍推進企業データベース」に登録している67,602件のうち認定ありと表示された数で、データベースに登録していない認定企業は含みません。プラチナえるぼしは「プラス認定」4社を含みます。</p>
<p className="mb-4">「優良企業」という言葉に法律上の定義はありません。就職・転職で使える客観的な目安は、国が数値の基準を設けて審査する認定制度です。プラチナくるみんとプラチナえるぼしは、それぞれ通常の認定を受けた企業がさらに高い基準を満たした場合に受けられる上位の認定で、両方を持つ企業は登録企業の約0.08％にあたります。</p>
<p className="mb-10">中小企業を探している人には、ユースエール認定が役立ちます。離職率・残業・有給休暇の基準が数字で決まっており、該当企業は厚生労働省の「若者雇用促進総合サイト」で検索できます。同サイトに掲載されているユースエール認定企業は2,286社です。</p>

<h2>3つの認定をすべて持つ3社</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">企業・法人</th>
<th className="p-3 text-left min-w-[6rem]">本社</th>
<th className="p-3 text-left min-w-[6rem]">業種</th>
<th className="p-3 text-right min-w-[6rem]">平均残業（月）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会福祉法人美芳会</td><td className="p-3 text-text-secondary">静岡県</td><td className="p-3 text-text-secondary">医療、福祉</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">5.0時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">小柳建設株式会社</td><td className="p-3 text-text-secondary">新潟県</td><td className="p-3 text-text-secondary">建設業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">3.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式会社ICCデータプラス</td><td className="p-3 text-text-secondary">石川県</td><td className="p-3 text-text-secondary">情報通信業</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">7.6時間</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※プラチナくるみん・プラチナえるぼし・ユースエールの3つがすべて「認定あり」の企業・法人です。ユースエールは300人以下の事業主が対象のため、大企業は該当しません。</p>
<p className="mb-10">上場企業では、丸井グループ・新日本科学・山陰合同銀行の3社が、プラチナくるみんとプラチナえるぼしに加えて、女性活躍に優れた上場企業を選ぶ「なでしこ銘柄」（令和7年度）にも選ばれています。</p>

<h2>リストを転職活動で使う手順</h2>
<ol className="list-decimal pl-6 mb-4 space-y-2">
<li><strong>認定の時期を確認する</strong>：認定は取り消しや辞退によって失われることがあります。応募時点で認定が続いているかを、企業の採用ページやデータベースで確かめてください。</li>
<li><strong>残業・有給・離職率の実績を見る</strong>：データベースでは、残業時間や有給休暇の取得率などの実績値を企業ごとに確認できます。公表していない項目は、面接や転職エージェントを通じて確認する方法があります。</li>
<li><strong>自分の職種の働き方を確かめる</strong>：公表値は会社全体や正社員全体の平均です。営業・現場・本社などで働き方が異なるため、配属予定の部署の状況を聞くことをおすすめします。</li>
</ol>
<p className="mb-10">このリストは、認定を受けていない企業の働きやすさが劣ることを示すものではありません。認定は企業からの申請制のため、基準を満たしていても申請していない企業があります。女性管理職の割合や勤続年数で比べたい場合は、<Link href="/knowledge/josei-hatarakiyasui-ranking/" className={link}>女性が働きやすい会社ランキング</Link>もご覧ください。</p>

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
          <li><Link href="/knowledge/josei-hatarakiyasui-ranking/" className={link}>女性が働きやすい会社ランキング</Link></li>
          <li><Link href="/knowledge/kinzoku-nensu-ranking/" className={link}>平均勤続年数のランキング</Link></li>
          <li><Link href="/knowledge/jutaku-teate-ranking/" className={link}>住宅手当の平均支給額ランキング</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/ajinomoto-white/" className={link}>味の素の働きやすさ</Link></li>
          <li><Link href="/knowledge/20dai-nenshu-300man/" className={link}>20代で年収300万円の割合</Link></li>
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
